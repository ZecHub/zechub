<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Escrow.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# FROST 2-of-3 托管

托管让彼此不信任的两个人也能进行交易：买家的资金会被锁定，直到交易达成；中立的第三方负责解决纠纷。借助 [FROST](FROST.md)，这可以在 Zcash 上作为普通的屏蔽交易实现。

## 设置

买家、卖家和仲裁者创建一个阈值为 2-of-3 的 FROST 群组。每个人持有一份支出授权密钥份额；没有人持有完整密钥。群组地址是普通的屏蔽地址，发送到该地址的新资金会进入 [Ironwood](Ironwood.md) pool，该 pool 自 NU6.3 起已上线。Orchard pool 不再接受新资金（[ZIP 258](https://zips.z.cash/zip-0258)）。买家从支持 Ironwood 的钱包向该地址付款。

FROST 只拆分支出授权密钥（[ZIP 312](https://zips.z.cash/zip-0312)）。该地址背后的其他密钥部分，即 `nk` 和 `rivk`，不会被拆分。[ZIP 2005](https://zips.z.cash/zip-2005) 让群组成员私下协商一个秘密 `sk`，并由此派生这些密钥，这也保留了 Ironwood 的量子恢复路径。因此，包括仲裁者在内的每个成员都持有托管的完整 viewing key。

每笔交易都使用新的群组和地址，这样一个密钥份额及其 viewing key 只会泄露或转移一笔交易的信息。

## 3 种付款方式

| 情况 | 谁签名 | 结果 |
|---|---|---|
| 交易顺利完成 | 买家 + 卖家 | 卖家收到付款；仲裁者无需签名 |
| 发生纠纷，卖家未交付 | 买家 + 仲裁者 | 买家获得退款 |
| 发生纠纷，已证明交付 | 卖家 + 仲裁者 | 卖家收到付款 |

任何一方都无法独自转移资金，包括仲裁者。

## 各方能看到什么

- **买家和卖家：**借助托管的完整 viewing key，可以看到存款、其中的任何备忘录、余额和转出的支付，以及要求他们签名的交易（PCZT）。
- **仲裁者：**能看到相同的信息。即使没有纠纷，其 viewing key 也能显示存款、任何备忘录、余额和转出的支付。发生纠纷时，还能看到双方选择发送的证据。由于托管地址是新建的，且仅用于一笔交易，因此看不到双方其他资金的信息。
- **链：**一笔屏蔽存款和一笔屏蔽支付。FROST 签名会被验证为普通的单签名支出授权签名，因此链上不会显示这是托管交易，也不会显示是否发生纠纷。如果买家使用 Orchard 资金付款，转入 Ironwood 的金额就是公开的（[ZIP 318](https://zips.z.cash/zip-0318)，草案；[ZecHub：Ironwood](Ironwood.md)）。

## 仲裁者何时签名

只有发生纠纷后，且只为仲裁者决定的那笔支付签名。释放自己的密钥份额前，谨慎的签名者会检查交易本身，而不只是被要求签名的哈希：

1. 根据 PCZT 重新计算 sighash，并且只对该哈希签名。ZIP 312 要求签名者检查哈希是否与交易相符。
2. 约定的地址收到的金额必须恰好等于约定金额。
3. 手续费必须是此交易的 [ZIP 317](https://zips.z.cash/zip-0317) 常规手续费。
4. 每个被花费的 note 都属于托管地址。
5. 不得有其他输出，找零返回托管地址的情况除外。
6. 交易设有到期高度，因此未被挖出的已签名交易会失效。

其他情况一律拒绝。Zcash Foundation 的 `frost-client` 只会向签名者显示待批准的十六进制编码消息（[source](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/frost-client/src/participant/comms/http.rs#L313-L327)），因此需要使用能读取 PCZT 的工具来进行这些检查。

作为一种选择，仲裁者可以为自己的决定（谁获得付款、金额多少、原因）签名，并且只发送给买家和卖家。如果支付备忘录中包含该决定的哈希，获胜方之后就能将决定与交易关联起来。默认情况下不会公开决定，因为公开决定会暴露发生过纠纷。

## 需要了解的限制

- **串通：**任意两名签名者都能将资金发送到任何地方。仲裁者与其中一方串通就能坑害另一方。选择一个有所顾忌的仲裁者，并将交易金额控制在与这种信任程度相称的范围内。
- **密钥生成：**尽可能使用分布式密钥生成（DKG）。如果使用受信任的经销方，经销方可以看到所有份额。
- **活性：**如果两方失联，资金就会被困住。屏蔽 note 没有脚本，因此无法通过时间锁退款，例如"区块 N 之后买家可以独自支出"。交易的到期高度（[ZIP 203](https://zips.z.cash/zip-0203)）只会让未被挖出的交易在该高度之后失效；它不会将资金退回。锁定时间也没有帮助：它只通过透明输入的序列号生效，因此没有透明输入的交易无论锁定时间如何都会立即生效（参见 `IsFinalTx` 中的 [zcashd](https://github.com/zcash/zcash/blob/558f686599586f55def3db86955d74d3be44605e/src/main.cpp#L770-L780)，以及 `Transaction::lock_time` 中的 [Zebra](https://github.com/ZcashFoundation/zebra/blob/58c61ad3d97d9a3f31a6201a848ec58e3e9cf1d9/zebra-chain/src/transaction.rs#L133-L152)）。
- **备份：**每一方都要备份自己的密钥份额、群组公钥包和 viewing key 材料：`sk`（遵循 ZIP 2005），或者至少备份完整 viewing key（`ak`、`nk`、`rivk`）。公钥包只包含群组密钥和签名者的验证份额。无法从中重建 `nk` 和 `rivk`；没有它们，任何人都无法找到或花费托管的 note。完整 viewing key 足以在今天找到并花费这些 note，但无法保留 ZIP 2005 量子恢复路径，该路径需要 `sk`（或 `qsk`）。如果 viewing key 来自 `zcash-sign`（如下面的 predgeAI 演示所示），则无法根据群组密钥重新计算，因此要做好备份。份额修复是 Zcash Foundation 的 FROST 库提供的功能，不属于命令行工具：`frost-core` 提供了 [repair protocol](https://docs.rs/frost-core/latest/frost_core/keys/repairable/index.html)，由两名签名者协助第三人重建丢失的份额；工具使用的 `reddsa` 中的 RedPallas 密码套件也提供该功能（[`repairable`](https://github.com/ZcashFoundation/reddsa/blob/ed49e9ca0699a6450f6d4a9fe62ff168f5ea1ead/src/frost/redpallas/keys/repairable.rs)）。`frost-client` 和 `zcash-sign` 没有对应命令。丢失两个份额就会失去资金。

## 实现

- **[Zcash Foundation FROST 工具](https://github.com/ZcashFoundation/frost-tools)**（MIT 或 Apache-2.0）：演示用命令行工具：`frost-client` 用于生成密钥和签名，`frostd` 用于在参与者之间转发消息，`zcash-sign` 用于向 Orchard 或 Ironwood PCZT 添加 FROST 签名。Ironwood（v6）签名是在 [frost-tools#593](https://github.com/ZcashFoundation/frost-tools/pull/593) 中加入的。在 NU7 已激活的网络上，例如当前的测试网，来自 `main` 的 `zcash-sign`（[53df99c](https://github.com/ZcashFoundation/frost-tools/commit/53df99c2bd61f7cb60a0d1f634822a76be3799cf)）无法签名：其固定版本依赖项不认识 NU7 共识分支 ID（[frost-tools#614](https://github.com/ZcashFoundation/frost-tools/issues/614)）。下面的 predgeAI 演示在测试网上使用该提交版本和一个 [local patch](https://github.com/predgeAI/zcash-escrow/blob/21584577a61b7a23377f4e744059e265f69bcb43/scripts/zcash-sign-nu7.patch) 签名；该补丁将其依赖项更新到 librustzcash 使用的修订版 `zcash-devtool`（`eb38d7a`）。该构建中只有 `sign` 可用，因此其密钥仍由未打补丁的 `zcash-sign` 生成。注意：`zcash-sign` 当前的密钥生成不会生成 ZIP 2005（`use_qsk`）密钥，因此用这些密钥接收的 note 会失去量子恢复路径：它使用 Orchard 的 [`from_sk_ak_incompatible_with_quantum_recoverability_and_will_be_removed`](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/zcash-sign/src/generate.rs#L22) 构造器生成 viewing key（参见 [frost-tools#591](https://github.com/ZcashFoundation/frost-tools/issues/591)）。
- **[frost-zec](https://github.com/OpenPGP-Wallet/frost-zec)**（MIT）：一款面向 Ironwood 的原型 FROST 2-of-3 签名工具，使用 ZIP 2005 密钥，并配有会检查 PCZT 本身的共同签名者。它包含一个 [draft QR protocol spec](https://github.com/OpenPGP-Wallet/frost-zec/blob/master/docs/spec.md)（始于 [58eb440](https://github.com/OpenPGP-Wallet/frost-zec/commit/58eb44051cdf367f3368cb43642cb71aebcecfd7)）和 [tamper cases](https://github.com/OpenPGP-Wallet/frost-zec/tree/master/vectors/tamper)（加入于 [8365924](https://github.com/OpenPGP-Wallet/frost-zec/commit/8365924fc23074f2aa8b05f60dde5b1af04fb9e9)）：一种草案格式，其他共同签名者可以采用它来测试自己是否会拒绝经过篡改的 PCZT。目前只合并了 frost-zec 自己的测试用例。原型：密钥份额和 `sk` 都以未加密形式存储，因此只适用于小额资金。披露：frost-zec 由 Khadim（OpenPGP-Wallet）编写和维护。运行下方 predgeAI 演示的 Predge 并非其作者；其作者将 Predge 列为篡改测试用例的维护者（[frost-zec#7](https://github.com/OpenPGP-Wallet/frost-zec/issues/7)），而 Predge 正在为他们准备一个测试用例。
- **[predgeAI/zcash-escrow](https://github.com/predgeAI/zcash-escrow)**（MIT）：一个使用受信任经销方的测试网演示，展示这种 2-of-3 托管，并包含经签名的仲裁决定和模拟消息传输。演示中的仲裁者由 Predge 运行。不适用于真实资金。

## 延伸阅读

- [ZecHub：FROST](FROST.md)
- [ZecHub：FROST & Threshold Custody](FROST_Threshold_Custody.md)
- [ZecHub：Ironwood](Ironwood.md)
- [ZIP 312：FROST for Spend Authorization Multisignatures](https://zips.z.cash/zip-0312)
- [ZIP 2005：Ironwood Quantum Recoverability](https://zips.z.cash/zip-2005)（章节"Usage with FROST"）
- [Zcash Foundation FROST book：Zcash technical details](https://frost.zfnd.org/zcash/technical-details.html) (key derivation and backups)
