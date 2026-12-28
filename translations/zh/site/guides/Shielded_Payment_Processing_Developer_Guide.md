<a href="https://github.com/zechub/zechub/edit/main/site/guides/Shielded_Payment_Processing_Developer_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# 可靠的屏蔽（shielded）Zcash payment处理：开发者（developer）的实现指南

## TL;DR

- 为每张发票从同一个账户生成一个专用的 Orchard 地址，并根据该地址匹配支付（payment）。不要根据备忘录（memo）匹配。
- 将金额保存为整数 zatoshi。每次同步时，根据发票收到的支付计算发票状态，而不是手动设置状态。
- 轮询 Zallet 的 `z_listtransactions`，而不是 `z_listunspent`；并且只有在钱包（wallet）报告自身已同步时才采取行动。
- 普通订单等待约 30 个确认（12.5 分钟），这与区块加速之前钱包采用的等待时间相同。检查较新的支付所处区块的哈希，并与自己的节点（node）核对，避免链重组导致某笔支付不再位于链上，却仍被计入。
- 做好应对部分支付、重复支付、迟到支付和未到账支付的准备。屏蔽支付不携带发送方地址，因此退款需要客户提供地址。
- Zallet 目前还不能导入 Orchard viewing key。[设置收款账户](#set-up-a-receiving-account)介绍了替代做法。

本指南涵盖商店或应用中将"客户发送了 ZEC"转变为"这笔订单已支付"的部分：发票、检测、确认、链重组，以及真实客户会带来的棘手情况。本指南面向运行自己的 [Zebra](/zcash-tech/zebra-full-node) 节点和 [Zallet](/zcash-tech/zallet) 钱包的开发者。如果你不想自行运行这些服务，[BTCPay Server 的 Zcash插件](/guides/btcpayserver-zcash-plugin)或某个[支付处理服务](/using-zcash/payment-processors)可以代劳。

以下每条规则都附有一个小型 Node.js 支付引擎中的可运行代码。它没有依赖项，并附带测试套件，涵盖本页中的每一种情况：[配套代码和测试](https://github.com/pearl-max468/zec-shielded-payments-example)。

[检测屏蔽支付](/zcash-tech/detecting-shielded-payments)解释了钱包如何在无法按地址建立索引的链上查找支付，以及这样做的代价。本页从那篇内容结束的地方开始。

## 你要构建的内容

```text
customer wallet ──pays──▶ Zcash network
                               │
                        zebrad (node)   ◀── tip and block hashes, for reorg checks
                               │
                        zallet (wallet) ◀── invoice addresses, received payments
                               │  JSON-RPC over localhost
                        payment service ──  database: invoices, payments, events
                               │  signed webhooks
                           your shop
```

以下 3 条规则共同构成了整个设计：

1. **每张发票使用一个地址。** 支付到某张发票的地址，就属于该发票。不解析备忘录，也不根据金额匹配。
2. **状态由数据推导，绝不手动指定。** 每次同步都会根据记录在每张未结发票上的支付重新计算其状态。相同的同步运行两次，或崩溃后重新运行，都会得到相同的结果。
3. **由你的节点判断哪些内容位于链上。** 钱包会告诉你它找到了哪些支付。你自己的 Zebra 节点会告诉你这些支付所在的区块是否仍属于这条链。

## 开始之前

- **版本。** 本文所有内容均已使用 Zallet v0.1.0-beta.5（2026 年 12 月 17 日）和 Zebra v8.0.1 验证。Zallet beta.5 需要 `zebrad` 8.0.0 或更高版本，而不是不会在 Mainnet 上激活 NU8 的 8.0.0 候选发布版。使用 `indexer` 功能构建 `zebrad`，设置 `indexer_listen_addr`，并按照 [Zallet 手册](https://zcash.github.io/zallet/)中的说明，在与 Zallet 相同的机器上运行。Zallet 链后端仅能在 Linux 上运行。
- **Zallet 仍处于 beta 阶段。** 不同版本间的 RPC 名称和字段会发生变化。在信任本页中的字段名称之前，请按照 [Zallet 快速参考](/using-zcash/zallet-quick-reference-guide)的建议，针对你自己的二进制文件运行 `zallet rpc help`。
- **保持 Zebra 为最新版本。** Zebra 发布版会在固定高度停止运行，以确保没有人继续使用过时的共识规则。v8.0.1 发布说明指出，8.0.x 会在区块 3,752,931 后发出警告，并在区块 3,777,123 后停止运行，时间约为 2027 年 1 月 12 日。支付服务器所用节点一旦停止运行，就无法继续看到支付，因此请对节点高度设置告警。
- **确保所有端口都保持私有。** Zallet 和 Zebra 的 JSON-RPC 使用普通 HTTP，并采用 Basic 身份验证。Zebra 的索引器端口（`indexer_listen_addr`）没有任何身份验证，Zallet 会通过该端口读取链状态。将它们全部绑定到 `127.0.0.1`。除非设置 `allow_insecure_remote_bind`，否则 Zallet 会拒绝非回环的 `bind`。使用 `zallet add-rpc-user <name>` 创建 Zallet 凭据。
- **启用 Zebra 的 JSON-RPC。** 在设置 `listen_addr` 之前，该功能默认关闭；Mainnet 上建议使用的值为 `127.0.0.1:8232`。默认情况下，Zebra 会写入用于身份验证的 cookie 文件；或者你也可以设置 `rpc_user` 和 `rpc_password`。Zallet 会使用它来处理内存池和发送交易，而你的服务则会用它获取区块哈希。

## 设置收款账户

支付服务器需要看到收到的支付并分发地址，但不应能够花费资金。如何实现这一点，取决于 Zallet 当前存在的一项限制。

**Zallet 目前还不能导入 Orchard viewing key。** 在 v0.1.0-beta.5 中，`z_importviewingkey` 只接受 Sapling 扩展全 viewing key（`zxviews…`）。统一全 viewing key 或 incoming viewing key 都会报错"Invalid viewing key"。仅包含 Sapling 的查看账户无法看到 Orchard 或 Ironwood 支付。由于 NU8，Sapling pool 中不能再有新的价值进入，因此只有仍持有 Sapling 资金的客户才能向 Sapling 地址支付。仅包含 Sapling 的账户几乎会漏掉所有支付。[Zallet 页面](/zcash-tech/zallet)称可以导入统一 viewing key，但 beta.5 的源代码并不支持这一点。

因此，有两种可行的设置方式。

### 方案 1：使用带独立收款账户的锁定 Zallet

Zallet 始终会将助记词和花费密钥加密到一个 [`age`](https://age-encryption.org) 身份中，而且可以用密码短语保护该身份。即使从未解锁身份，Zallet 仍会启动、扫描区块和内存池，并响应本指南使用的所有调用：`z_getaddressforaccount`、`z_listtransactions`、`z_listunifiedreceivers` 和 `getwalletstatus`。扫描只需要 viewing key，而 Zallet 会将它们以未加密形式保存在 `wallet.db` 中。所有可能花费资金的调用，例如 `z_sendmany` 或 `z_sendfromaccount`，都会失败并返回错误 -13："Wallet is locked"。

在服务器开始处理任何流量之前完成以下设置：

1. 停止 Zallet，然后创建受密码短语保护的身份和助记词。选择一个足够长的密码短语，不要将其保存在服务器上。

   ```bash
   zallet generate-encryption-identity -p
   zallet init-wallet-encryption
   zallet generate-mnemonic
   ```

2. 备份助记词。Zallet 不会显示助记词，因此请将其导出，使用 `age` 工具解密导出文件，然后离线抄下这些单词，不要保留解密后的副本。接着确认备份，此时仍需保持 Zallet 已停止。在完成确认之前，`z_getnewaccount` 和 `z_getaddressforaccount` 都会返回错误 -18。

   ```bash
   zallet export-mnemonic --armor --seedfp <seed fingerprint> > mnemonic.age
   age -d -i ~/.zallet/encryption-identity.txt mnemonic.age
   zallet confirm-backup
   ```

3. 启动 Zallet 并等待其完成同步。解锁 1 分钟，创建一个仅用于接收客户支付的账户，然后再次锁定。`@-` 会让 `zallet rpc` 提示输入密码短语，同时不回显输入内容，从而避免密码短语出现在 shell 历史记录中。

   ```bash
   zallet rpc walletpassphrase @- 60
   zallet rpc z_getnewaccount '"shop-payments"'
   zallet rpc walletlock
   ```

此后，绝不要在支付服务器上解锁这个钱包。服务器重启后，钱包会再次处于锁定状态，因为 Zallet 启动时不会请求密码短语。

要转移资金，请在其他地方签名：

- 在另一台机器的钱包中恢复助记词，并将资金全部转入冷存储，或者
- 在服务器上使用 `pczt_create` 和 `pczt_prove` 构建交易，它们不需要密钥。然后在持有种子的钱包中使用 `pczt_sign` 签名。再在服务器上运行 `pczt_extract`，让钱包记录这笔支出，并使用 Zebra 的 `sendrawtransaction` 广播交易。

经常归集资金，以免收款账户中积累太多资金。归集不会删除任何依赖的数据：`z_listtransactions` 仍会列出已花费的支付。

了解在这种设置下，服务器被盗会泄露哪些内容：

- 该账户已经收到和将来会收到的所有支付，因为 viewing key 和历史记录都以未加密形式保存在 `wallet.db` 中。
- 加密后的助记词。只有在密码短语仍然安全时，资金才是安全的。

### 方案 2：使用支持统一 viewing key 的扫描器

如果服务器绝不能接触任何花费材料，即使是加密后的材料也不行，请使用支持统一 viewing key 的扫描器。[BTCPay Server Zcash插件](/guides/btcpayserver-zcash-plugin)通过 Zkool 后端和 UFVK 实现了这一功能。本指南中的引擎只需要调用钱包的 3 个接口：`addressForIndex`、`status` 和 `listReceived`，因此你可以用其他扫描器替换 Zallet 适配器，其余部分保持不变。等到 Zallet 能够导入统一 viewing key 后，使用 incoming viewing key 创建账户就会成为最简单的设置方式。

无论使用什么扫描器，都必须确保它理解 Ironwood。Ironwood note 使用的明文前导字节与 Orchard note 不同（[ZIP 2005](https://zips.z.cash/zip-2005)），因此扫描器必须了解 Ironwood 才能读取它们。在依赖某个扫描器之前，请先确认这一点。[Viewing key](/zcash-tech/viewing-keys) 指出，Zkool 在 6.24.0 版本中添加了 Ironwood 支持。密钥本身没有问题：在 NU6.3 之前创建的 viewing key 仍能找到 Ironwood 支付（[ZIP 326](https://zips.z.cash/zip-0326)）。

## 创建发票

### 将金额固定为 zatoshi

创建发票时，将价格转换为 ZEC 一次，并以整数 zatoshi 存储（1 ZEC = 100,000,000 zatoshi）。绝不要将 ZEC 作为浮点数相加或比较：在 JavaScript `0.1 + 0.2 !== 0.3` 中。

为发票设置较短的有效期，默认 15 分钟，以免你报价时使用的汇率波动太大。钱包支付 ZIP 321 请求时，会在金额之外另加网络手续费，因此全额都会到账。交易所如果从支付金额中扣除提现手续费，就会导致少付，发票会显示为 `underpaid`。

```js
function zecToZats(input) {
  const m = /^(\d+)(?:\.(\d{1,8}))?$/.exec(String(input).trim());
  if (!m) throw new Error(`invalid ZEC amount: ${input}`);
  return BigInt(m[1]) * 100_000_000n + BigInt((m[2] || "").padEnd(8, "0"));
}
```

### 分配一个新地址

一个账户可以生成实际上无限数量的多样化地址。不知道 viewing key 的人无法判断这些地址属于同一个钱包，而且扫描所有这些地址的成本与扫描一个地址相同。使用发票编号对应的位置，也就是 diversifier 索引，为每张发票派生一个新地址：

```bash
zallet rpc z_getaddressforaccount '"<account_uuid>"' '["orchard"]' 1042
```

只要求使用 `["orchard"]`，不要要求其他内容：

- **Ironwood 支付会发送到 Orchard 接收方。** 不存在单独的 Ironwood 接收方类型。接收方属于 Orchard 协议，而不是某个 pool；自 NU6.3 起，发送方钱包必须将支付发送到 Ironwood pool（[ZIP 326](https://zips.z.cash/zip-0326)）。
- **Sapling 不再接受新资金。** 自 [NU8](/zcash-tech/nu8) 于 2026 年 12 月激活以来，Sapling pool 不再接受任何新价值，而且钱包不应再创建包含 Sapling 接收方的统一地址（[ZIP 219](https://zips.z.cash/zip-0219)）。
- **透明接收方会公开支付信息。** 将 `receiver_types` 留空也会添加一个接收方，这会让 Zallet 纳入透明地址的间隔限制，最终导致无法生成新地址。

对于相同的接收方类型，同一个索引无论请求多少次都会返回相同地址。因此，即使重试调用也很安全。将索引与发票一起存储，绝不要将同一个索引分配给两张发票。

不要根据你显示出来的确切字符串匹配支付。`z_listtransactions` 会报告钱包为每个 note 存储的地址，但不能保证它与显示的字符串相同。请改为匹配 `z_listunifiedreceivers` 针对该地址返回的 `orchard` 值，即只包含这一个接收方的统一地址：

```js
async addressForIndex(index) {
  const res = await this.rpc.call("z_getaddressforaccount", [this.accountUuid, ["orchard"], index]);
  const { orchard } = await this.rpc.call("z_listunifiedreceivers", [res.address]);
  return { address: res.address, receiver: orchard }; // show `address`, match on `receiver`
}
```

用户双击"支付"按钮时，不得创建两张发票。在数据库中为订单 ID 设置唯一约束，并在该订单的发票已存在时返回现有发票。

### 同时按时间和区块设置到期时间

记录 2 个到期值：

- `expires_at`：墙上时钟时间，用于结账页面。
- `expiry_height`：当前高度加上有效期除以 25 秒。这会提供一个基于链的截止时间，以便在客户支付时后端恰好停机的情况下使用。

如果你在 `expires_at` 之前看到了某笔支付，或者该支付是在 `expiry_height` 高度或更低高度的区块中挖出的，那么这笔支付就计入该发票。[边缘情况](#edge-cases)一节说明了为什么两者都不可或缺。

### 显示支付请求

将地址和金额放入 [ZIP 321](https://zips.z.cash/zip-0321) URI 中，并将其显示为二维码和链接，这样客户的钱包就能自动填入所有信息，客户只需确认即可。[支付请求 URI](/using-zcash/payment-request-uris)介绍了用户使用的格式。

```text
zcash:u1…?amount=0.25&message=Order%2042
```

金额使用普通十进制 ZEC 格式，最多保留 8 位小数。如果添加备忘录，则必须使用不带填充的 base64url 编码，且最多为 512 字节。在透明地址上添加备忘录会导致整个 URI 无效。配套代码会按此方式构建 URI，并根据 ZIP 321 本身的示例进行校验。

你不需要备忘录。地址已经可以识别发票，而且备忘录由客户的钱包控制，因此不能信任。如果你希望客户用备忘录记录自己的信息，请只填写订单参考编号，绝不要在其中放入个人数据。

## 检测支付

### 使用较短的定时轮询

Zallet 有一个 `external.notify` 设置，其效果相当于 `walletnotify`，但目前尚未实现：Zallet 会记录一条警告，说明该选项未被使用。它也没有订阅 API，因此需要轮询。Zallet 本身每秒都会检查一次节点的 mempool，所以每隔 5 到 10 秒轮询一次就足够了。确保同一个进程中的两次轮询绝不会重叠。

### 读取 `z_listtransactions`，而不是 `z_listunspent`

`z_listunspent` 看起来是显而易见的调用方式，但在 beta.5 中，它并不适合用于检测支付：

- 即使将 `minconf` 设为 0，它也不会列出 mempool 中的支付。
- 它会隐藏 1,000 zatoshis 或更少的 note。自 ZIP 2009 年将边际手续费从 5,000 降至 317 以来，ZIP 就是这个数值。
- 一旦你创建了一笔花费该笔支付的交易，这笔支付就会从列表中消失，因此转出资金会抹去你的支付历史。
- 传入多个地址后，它的 `addresses` 过滤器就不会匹配任何内容。

`z_listtransactions`（在源代码中标记为实验性功能）会列出已挖矿和未挖矿的交易，以及每个输出的地址和以 zatoshis 计价的金额。不要传入 `end_height`，因为只有省略它时，Zallet 才会包含未挖矿的交易。然后只保留确实属于客户支付的输出：

```js
for (const tx of page) {
  for (const o of tx.outputs) {
    if (o.to_account !== accountUuid) continue;    // outputs are listed per transaction, not per account
    if (o.is_change || !o.to_address) continue;     // change and internal outputs
    if (o.from_account === accountUuid) continue;   // your own transfers
    rows.push({
      txid: tx.txid, pool: o.pool, outputIndex: o.output_index,
      receiver: await orchardReceiver(o.to_address),
      valueZats: BigInt(o.value),                   // zatoshis (z_listunspent's `value` is ZEC)
      minedHeight: tx.mined_height,                 // null while unmined
      expired: tx.expired_unmined,
    });
  }
}
```

`from_account` 和 `is_change` 检查也能避免把你自己的内部整理操作记入账目。如果某个账户仍持有 Orchard 资金，且这些资金是在 NU6.3 之前收到的，那么通过 [the turnstile](/zcash-tech/the-turnstile) 转移这些资金时，可能会产生看起来像是客户使用 Orchard 资金付款的交易（[ZIP 318](https://zips.z.cash/zip-0318)）。区别在于资金的去向：迁移输出会发送到你的内部找零接收地址，而你从不会把这些地址提供给别人。因此，应按支付到哪个接收地址来分类，而不要根据交易看起来像什么来分类。在 NU6.3 之后创建的接收账户不会持有 Orchard 资金，因此不会遇到这些情况。

将每笔支付存储在键 `(txid, pool, output_index)` 下。这个键能确保对账具有幂等性：重新扫描、重复行和重放的同步都不会让同一个输出被重复计数。一笔交易用两个输出支付同一张账单，就对应两行，且两行都要计入。

### 仅对已同步的钱包进行对账

当 Zallet 正在追赶进度或从链重组中恢复时，它会持有同步锁。`getwalletstatus` 会报告这一状态：

```json
{
  "node_tip":   { "blockhash": "…", "height": 3700120 },
  "wallet_tip": { "blockhash": "…", "height": 3700120 },
  "fully_synced_height": 3700120,
  "locked": false
}
```

此处的 `locked` 表示"尚未同步"，而不是钱包加密。如果出现以下任一情况，就跳过整个同步：

- `locked` 为 true，或者缺少 `wallet_tip` 或 `fully_synced_height`。
- `fully_synced_height` 比你的节点落后了不止几个区块。
- 你的节点在该高度没有 `wallet_tip.blockhash`，这意味着钱包所在的分支已被节点丢弃。

不要在跳过的同步中让账单过期。你还没有扫描到的支付，可能就在钱包尚未追上的区块中。

## 选择确认数

[ZIP 218](https://zips.z.cash/zip-0218) 在 NU7 于 2026 年 11 月激活时，将区块间隔缩短到了 25 秒。区块出得越快，变成陈旧区块的区块就越多。ZIP 218 给出的理论陈旧率约为 3.3%；而 NU7 之前观测到的陈旧率为 0.4%，在一个由 99 个节点组成的开发网测试中测得的陈旧率则为 4.9%。因此，一次确认的支付比过去更容易被撤销。

商家没有官方的确认数建议。最接近的参考意见如下：

- [ZIP 315](https://zips.z.cash/zip-0315) 建议钱包在将他人转来的资金视为可花费资金前，等待 10 次确认。这一数字是在区块间隔为 25 秒之前提出的，当时 10 个区块需要 12.5 分钟。
- ZIP 218 说明了如何换算。根据基于算力的模型，要达到相同的防回滚保护，现在所需的时间略多于原来的三分之一。根据经济模型，所需时间则大致相同。等待过去的 12.5 分钟，相当于等待约 30 个区块。
- [ZIP 203](https://zips.z.cash/zip-0203)："Zcash 中的界面和服务绝不能依赖零确认交易。"

| 确认数 | 按每 25 秒一个区块计算的时间 | 合理的用途 |
|:--|:--|:--|
| 0（已看到，尚未挖矿） | 几秒 | 显示"已收到支付，正在确认"。绝不要据此发货 |
| 10 | 约 4 分钟 | 小额支付，偶尔发生撤销也可以接受 |
| 30 | 12.5 分钟 | 普通订单：等待时间与 NU7 之前的 10 个区块相同 |
| 60 或更多 | 25 分钟或更久 | 高价值或不可逆的交付 |

[NU7 页面](/zcash-tech/nu7)也表达了同样的观点：应根据所需的时间和安全性选择确认数，而不要墨守成规。无论你选择多少，都应以 `fully_synced_height` 为基准计算确认数，而不是以节点的链尖为基准，这样就不会把钱包尚未扫描的区块计入。

## 处理链重组

链重组会用一组不同的区块替换最近的区块。被替换区块中的支付要么会重新出现在新区块中（这种情况很常见），要么会因为一笔冲突交易获胜而消失（这种情况很少见）。

Zallet 负责处理钱包端的情况。每当链尖发生变化，它都会找到分叉点，回退并重新扫描。回退点之后的交易会被标记为未挖矿，而不是删除；在它们再次被挖矿或过期之前，仍会与 `mined_height: null` 一起列出。

链重组可能有多深，会影响你需要持续监控多久。Zebra 最多会保留 1,000 个可回滚的区块，约 7 小时；这是本地节点策略。在负载较高时，它可能只保留 100 个区块。ZIP 218 指出，实现应支持回滚至少 600 个区块。目前 Mainnet 上没有任何机制能提供最终性：Crosslink 只在 Shielded Labs 的 Feature Net 上运行。

你的服务仍应自行检查，因为它保存着钱包告知它的信息。引擎会记录每笔已挖矿支付所在区块的哈希，并在每次同步时执行两项开销很低的检查：

1. 上次同步时的链尖是否仍在相同高度的链上？如果是，那么它下面的内容就没有变化，也就没有已存储的支付会因链重组而被移除。这只需要一次 RPC 调用。
2. 如果不是，就将每笔较新的支付所存储的区块哈希与节点在该高度的哈希进行比较。凡是所在区块已消失的支付，都会恢复为未挖矿状态，并重新开始计算确认数。

```js
// Simplified from src/engine.js
const ancestryIntact = lastTipHash && (await chain.getBlockHash(lastTipHeight)) === lastTipHash;
if (!ancestryIntact) {
  for (const b of minedPaymentBlocksWithin(reorgWindow)) {
    if ((await chain.getBlockHash(b.mined_height)) !== b.block_hash) orphaned.push(b);
  }
}
```

`z_listtransactions` 不提供区块哈希，因此要通过 `getblockhash <height>` 从 Zebra 获取。

如果链重组移除了一笔你已经标记为已支付的账单所对应的支付，应发出警报，而不是悄悄更改状态。等待 30 次确认后，这种情况几乎不应该发生；但如果货物已经发出，就必须让相关人员知道。

## Edge 情况

| 发生的情况 | 引擎的处理方式 | 你的处理方式 |
|:--|:--|:--|
| 客户支付了正确金额 | `confirming`，达到所需确认数后再 `paid` | 发货 |
| 客户只支付了部分金额 | `underpaid`，并等待其余金额到账，直到过期 | 显示剩余金额并继续使用同一个地址 |
| 部分支付后，账单过期 | `expired`，部分金额记为 `refund_due` | 退款，或请客户支付一张新账单 |
| 客户重复支付，或支付了过多金额 | `paid`，多出的金额记为 `refund_due` | 退还差额 |
| 过期后才收到支付 | 不计入。记录为 `refund_due` | 退款，或手动确认接受这笔支付 |
| 过期前已看到支付，但之后才挖矿 | 计入：支付是在时限内被看到的 | 无需处理 |
| 客户支付时你的后端宕机 | 如果在 `expiry_height` 前已挖矿，则计入 | 无需处理 |
| 交易从未被挖矿（已过期，或冲突交易获胜） | 当 Zallet 报告 `expired_unmined`，或在未挖矿 240 个区块后停止计数，并发出 `payment.stuck` 事件 | 调查情况。如果之后被挖矿，则重新计入 |
| 一笔交易中有多个输出支付给同一张账单 | 合并求和 | 无需处理 |
| 找零或 turnstile 迁移输出 | 忽略 | 无需处理 |
| 链重组撤销了已结算的支付 | 恢复为 `confirming` 或 `awaiting_payment`，并发出 `payment_reversed` 事件 | 在继续发货前进行调查 |

以下是对不太直观的几行的背景说明：

- **从未被挖矿的交易。** 未挖矿交易会在过期高度失效。对于 NU7，ZIP 218 建议钱包将默认过期增量从 40 个区块提高到 120 个区块，仍约为 50 分钟（[ZIP 203](https://zips.z.cash/zip-0203)）。Zallet 会继续列出未挖矿交易，直到该高度经过，然后设置 `expired_unmined`。过期高度为 0 表示交易永不过期，因此 Zallet 永远不会将其标记为过期。你应为未挖矿支付设置自己的截止时间：引擎会在 240 个区块后停止计入，并发出 `payment.stuck` 事件供相关人员审核。
- **缺失的行。** Zallet 不会删除未挖矿交易，因此某次列表中缺失一笔支付属于异常，通常是因为新交易到来时某一行在分页间发生了移动。引擎会等到第二次未找到该支付后才停止计数，这也适用于会漏掉行的扫描器。
- **基于时间的截止期限。** 对迟到或按时的判断，必须结合你的时钟和链来进行，绝不能只看你的时钟。服务器宕机期间，不能因此拒绝按时支付的客户。

### 退款

屏蔽支付不会透露资金来源，因此你无法将钱退回原处。需要退款时，请向客户索要退款地址，或在结账时收集一个可选地址。有些钱包会在备忘录中填入回复地址，但没有任何标准能保证这一点，而且该地址由发送方控制。向该地址汇款前，请通过你自己的账户系统与客户确认退款地址。

## 通知你的商店

不要在同步过程中调用商店的 API。应在同一个交易中更新状态并将事件写入发件箱表，然后单独发送这些事件：

- **至少一次投递。** 如果进程在成功发送后、标记事件已投递前崩溃，事件就会再次发送。接收方必须忽略已处理过的事件 ID。
- **使用退避机制重试。** 商店宕机一小时，不应导致支付丢失。
- **为每个请求签名。** 根据时间戳和确切的请求正文计算 HMAC，并让接收方拒绝过期的时间戳。这样可以阻止伪造和重放的 webhook。

```js
function signWebhook(secret, timestamp, body) {
  return crypto.createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}
```

引擎会发出 `invoice.created`、`payment.detected`、`invoice.underpaid`、`invoice.confirming`、`invoice.paid`、`invoice.expired`、`invoice.refund_due`、`invoice.payment_reversed` 和 `payment.stuck`。每个事件都会将账单金额以字符串形式用 zatoshis 表示。

## 处理 viewing key 和钱包文件

viewing key 无法转移资金，但它可以永久显示到达某个账户的所有内容。应像处理客户数据一样保护它。

- **使用权限范围最窄的密钥。** incoming viewing key（UIVK）可以查看发送到你地址的支付。Full Viewing Key（UFVK）还可以显示你的找零和所有支出（[ZIP 316](https://zips.z.cash/zip-0316)）。检测只需要 incoming viewing key。[Viewing keys](/zcash-tech/viewing-keys)介绍了每种密钥能揭示哪些信息。
- **保护 `wallet.db`。** Zallet 会以未加密形式保存 viewing key、地址和交易历史。限制其文件权限、加密磁盘，并通过 `zallet backup` 进行备份，而不要在 Zallet 运行时直接复制文件。备份也要加密。
- **不要让密钥出现在其他任何地方。** 绝不要将 viewing key 发送到浏览器，也不要将它写入日志、错误跟踪系统、分析工具或支持工单。支付记录也应受到同等保护：将地址与订单 ID 放在一起，就能确切知道是谁支付了什么。
- **有意划定账户边界。** 持有某个账户的 viewing key 的人，可以看到该账户下所有地址的每笔支付。如果审计员或合作伙伴只能查看一家商店，就为该商店单独建立一个账户。[检测屏蔽支付](/zcash-tech/detecting-shielded-payments)介绍了每种设计的代价。
- **为密钥泄露做好准备。** viewing key 无法撤销。如果密钥泄露，应创建新账户、使用新账户开具账单，并将旧账户中的资金转出。旧账户收到的所有内容，对持有密钥的人仍然可见。
- **了解还有谁持有密钥。** 持有你 viewing key 的托管处理服务也能看到你的支付。这就是不自行运行节点所要付出的代价。

## 生产环境检查清单

- [ ] 在受支持的版本上运行 Zebra 和 Zallet，并在 Zebra 支持结束时的停机高度之前发出警报
- [ ] RPC 绑定到 localhost 或专用网络，凭据来自 `zallet add-rpc-user`
- [ ] 每张发票使用一个仅限 Orchard 的地址，保存索引，并确保订单 ID 唯一
- [ ] 所有金额均以整数 zatoshi 存储，包括 webhook 中的金额
- [ ] 通过 `z_listtransactions` 检测，并以 `getwalletstatus` 为门槛
- [ ] 根据订单金额选择确认数。零确认时不得发货
- [ ] 保存区块哈希，并与自己的节点进行核对
- [ ] 为部分支付、重复支付、逾期支付和过期支付制定退款流程
- [ ] 对 webhook 签名、重试，并按事件 ID 去重
- [ ] 将花费密钥保存在支付服务器之外，并保护钱包数据库及其备份
- [ ] 为一直未被挖矿的支付设定截止时间
- [ ] 针对以下情况发出警报：同步跳过超过几分钟、节点停机或落后、`payment_reversed`、`payment.stuck`、应退款项
- [ ] 在接收真实订单之前，先在测试网上进行一笔测试支付，再在主网上进行一笔小额支付

## 测试

配套代码可在 Node.js 24 上运行，且没有依赖项：`npm test`。测试套件使用一条可以挖出区块并发生重组的模拟链，以及一个模拟钱包；该钱包以 Zallet 的方式读取链上数据。它会重放边缘情况表中的每一行，以及浅层和深层重组、滞后或位于另一条分支上的钱包、不稳定的列表、一直未被挖矿的支付、重复的 RPC 行、并发结账和 webhook 重试。为了检查测试本身，我们逐一禁用了引擎中的每项保护措施，而每次更改都至少会导致一项测试失败。

Zallet 适配器通过本地 HTTP 服务器进行测试，该服务器会按照 Zallet v0.1.0-beta.5 源代码中的响应格式返回数据。这验证的是解析和筛选，而不是实时钱包。正式上线前，请在测试网上针对 Zallet 运行服务并发送真实支付：一笔全额支付、一笔部分支付、一笔重复支付和一笔逾期支付。

## 相关页面

- [检测屏蔽支付](/zcash-tech/detecting-shielded-payments)：试解密如何运作、扫描的成本，以及如何选择账户设计
- [Zallet](/zcash-tech/zallet)和[Zallet速查表](/using-zcash/zallet-quick-reference-guide)
- [迁移指南：从 zcashd迁移到Zebrad和Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [查看密钥](/zcash-tech/viewing-keys)
- [支付请求 URI](/using-zcash/payment-request-uris)
- [Ironwood](/zcash-tech/ironwood)、[turnstile](/zcash-tech/the-turnstile)和[NU8](/zcash-tech/nu8)
- [BTCPay ServerZcash插件](/guides/btcpayserver-zcash-plugin)和[支付处理器](/using-zcash/payment-processors)，如果你不想自己构建

## 参考资料

- [ZIP 203：交易过期](https://zips.z.cash/zip-0203)
- [ZIP 218：25 秒的区块目标间隔](https://zips.z.cash/zip-0218)
- [ZIP 219：禁止向 Sapling 链价值 pool 添加新价值](https://zips.z.cash/zip-0219)
- [ZIP 315：钱包实现的最佳实践](https://zips.z.cash/zip-0315)
- [ZIP 302：标准化备忘录字段格式](https://zips.z.cash/zip-0302)
- [ZIP 316：统一地址和统一 viewing key](https://zips.z.cash/zip-0316)
- [ZIP 317：按比例收取转账手续费的机制](https://zips.z.cash/zip-0317)
- [ZIP 318：从 Orchard迁移到Ironwood](https://zips.z.cash/zip-0318)
- [ZIP 321：支付请求 URI](https://zips.z.cash/zip-0321)
- [ZIP 326：NU6.3 对钱包的影响](https://zips.z.cash/zip-0326)
- [ZIP 2005：Ironwood量子可恢复性](https://zips.z.cash/zip-2005)
- [Zallet源代码](https://github.com/zcash/zallet)和[Zallet书籍](https://zcash.github.io/zallet/)
- [Zebra v8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)
