<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Wallet_Birthday_Height.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# 钱包生日高度

> 钱包重建余额时开始搜索的区块。请把它记在恢复助记词旁边。

你将了解：什么是生日高度，为什么屏蔽钱包需要它，设置得太晚或太早会出现什么问题，以及如何在 ZODL、Zkool、zingo-cli 和 Zallet 中查找、估算或更正它。

钱包的生日高度是一个区块编号：钱包从链上的这个位置开始查找自己的交易。[ZIP 326](https://zips.z.cash/zip-0326) 将其定义为钱包已知的下限，即账户可能收到资金的第一个区块。当你创建钱包时，应用会为你记录生日。通过助记词或 viewing key 恢复钱包时，通常必须重新提供这个高度，因为助记词不包含它。

这很重要。如果生日设置得太晚，恢复的钱包显示的余额会偏低，甚至为零，尽管资金仍安全地留在链上。如果设置得太早，原本只需几分钟的恢复过程可能会耗费数小时。备份助记词时花几秒钟记下这个数字，就能避免这两种问题。

## 简而言之

- 生日高度是钱包开始扫描的区块。它应当小于或等于钱包第一笔交易所在的区块。
- 太晚：找不到在此高度之前收到的支付，余额看起来不正确。资金仍然存在；请使用更早的高度恢复或重新扫描。
- 太早：不会遗漏任何内容，只是首次同步耗时更长。
- 恢复助记词不包含这个高度。ZODL会在恢复助记词界面显示它，Zkool称其为“Birth Height”，zingo-cli需要 `--birthday`，而 Zallet需要 `birthday_height` 才能恢复账户。
- 如果不知道这个高度，请选择一个确定更早的高度：使用 ZODL 按月份估算、使用 wiki 上的 [Wallet Birthday tool](https://zechub.wiki/tools?tool=wallet-birthday)，或选择开始使用钱包之前某次网络升级的高度。

## 直观类比

想象你请邮件室找出寄给你的所有信件。信封外面没有姓名，所以职员必须用你的钥匙逐一尝试日志中的每个信封。如果你说“从我搬进来的那天开始”，搜索就会又快又完整。如果你说“从上个月开始”，更早的信件就不会被检查。如果你说“从这栋楼启用的那天开始”，虽然不会遗漏任何信件，但搜索会耗时久得多。

## 为什么屏蔽钱包需要一个起始点

屏蔽支付会加密给收款人，链上没有任何信息表明哪些输出属于谁。钱包通过试解密来查找自己的资金：它用自己的 viewing key 尝试解密每个屏蔽输出，并保留解密成功的输出（[ZIP 307](https://zips.z.cash/zip-0307)）。轻钱包还必须从轻钱包服务器下载所扫描的每个区块的数据，因此扫描既耗费带宽，也耗费时间。

生日会告诉钱包从哪里开始扫描才安全。Zkool的文档解释说，钱包会跳过出生高度之前的区块，因为此前可能有数百万笔交易需要检查。钱包还会保存生日之前一个区块的 note commitment tree 状态，以便构建之后找到的 note 所需的 Merkle 路径，从而花费这些 note。在 Zcash 钱包库中，这种树状态是生日记录的一部分（[`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html)）。

恢复助记词无法包含生日。[BIP 39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki) 助记词只编码随机熵和校验和，因此必须单独记录生日。ZODL说明，其备份内容是 24 个单词，以及可选的区块高度，也就是钱包生日（[ZODL 支持](https://support.zodl.com/article/12-backing-up-zodl)）。

## 太晚或太早

| 输入的生日 | 会发生什么 | 应采取的措施 |
|---|---|---|
| 位于第一笔交易所在区块或略早 | 能找到所有内容，同步时间也尽可能短 | 无需操作 |
| 远早于第一笔交易 | 能找到所有内容，但首次同步耗时更长、使用的数据更多 | 无需操作，或耐心等待 |
| 晚于第一笔交易 | 找不到生日之前收到的资金，因此余额和历史记录不正确 | 使用更早的高度恢复或重新扫描（见下文） |

ZIP 326 指出，按照惯例，钱包使用一个较早且保守的生日高度是安全的。Zkool的指南从用户角度说明了同一点：数值不必完全精确，但必须低于真实出生高度。

因生日设置太晚而未显示的资金并没有丢失。它们仍在链上，仍由你的密钥控制；只是钱包从未查看过那些区块。

钱包还会根据生日决定扫描哪些 pool。ZIP 326 目前仍是草案，其中要求：对于生日晚于 Ironwood 升级（NU6.3，区块 3,428,143）的账户，钱包完全不要扫描 Orchard pool，因为在该升级之后创建的账户无法在 Orchard pool 中收到资金。

## 查找你的生日高度

- **ZODL。** 恢复助记词备份界面会显示生日高度（[ZODL 支持](https://support.zodl.com/article/13-recovering-your-zodl-wallet)）。你随时可以从“...”菜单打开该界面：更多 > 高级设置 > Zodl恢复助记词（[ZODL 支持](https://support.zodl.com/article/12-backing-up-zodl)）。
- **Zkool。** 每个账户都有一个出生高度，你可以在账户的编辑页面查看和更改它（[Zkool 文档](https://hhanh00.github.io/zkool2/recipe/account.html)）。
- **zingo-cli。** `birthday` 命令会打印该高度，`recovery_info` 会打印助记词、生日和账户数量（[zingo-cli 命令](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/src/commands.rs)）。
- **Zallet。** 备份指南要求你为每个账户记录助记词指纹、ZIP 32 账户索引、账户名称和生日高度（[Zallet 手册](https://zcash.github.io/zallet/guide/backup.html)）。
- **其他钱包。** 在备份或设置界面中查找“birthday”、“birth height”或区块高度。如果钱包没有显示这些信息，请记下创建钱包的日期。
- **Wiki 工具。** [Wallet Birthday tool](https://zechub.wiki/tools?tool=wallet-birthday) 会根据你输入的日期估算高度。

## 如果不知道生日高度

1. 找出钱包最早可能收到 ZEC 的日期：你首次从交易所提现的日期、较早的一笔支付，或安装应用的日期。
2. 使用 wiki 上的 [Wallet Birthday tool](https://zechub.wiki/tools?tool=wallet-birthday)：输入大致日期，工具会返回区块高度。
3. 在 ZODL 中，恢复时使用 **估算区块高度**，并选择你开始使用钱包的年份和月份（[ZODL 支持](https://support.zodl.com/article/13-recovering-your-zodl-wallet)）。
4. 也可以使用发生在该日期之前的网络升级高度。任何早于第一笔交易的区块都可使用，而且这些高度很容易查到：

| 升级 | 区块高度 | 日期（UTC） |
|---|---|---|
| Sapling | 419,200 | 2018 年 10 月 29 日 |
| Canopy | 1,046,400 | 2020 年 11 月 18 日 |
| NU5 | 1,687,104 | 2022 年 5 月 31 日 |
| NU6 | 2,726,400 | 2024 年 11 月 23 日 |
| NU6.1 | 3,146,400 | 2025 年 11 月 24 日 |
| Ironwood（NU6.3） | 3,428,143 | 2026 年 7 月 28 日 |
| NU7 | 3,543,405 | 2026 年 11 月 6 日 |

这些高度来自各次升级的 ZIP，[网络升级](../start-here/network-upgrades)页面列出了所有高度。若要更精确，可以从一个已知高度往前推算：自 2019 年 12 月的 Blossom 起，目标区块间隔一直是每个区块 75 秒，每天约 1,152 个区块（[ZIP 208](https://zips.z.cash/zip-0208)）；自 NU7 起，每个区块为 25 秒，每天约 3,456 个区块（[ZIP 218](https://zips.z.cash/zip-0218)）。实际区块时间会有变化，因此应宽裕地向更早的区块取整。

5. 如果完全没有头绪，Sapling的激活高度 419,200 足够早，可以涵盖通过恢复助记词恢复的任何钱包中的屏蔽资金。由种子派生的屏蔽密钥（[ZIP 32](https://zips.z.cash/zip-0032)）从 Sapling 开始，因为曾为 Sprout 指定的种子派生方式从未投入使用。不过，在手机上从这里开始扫描会很耗时。zingo-cli 也接受 `--birthday 0`，从链的起点开始扫描，其 README 说明这种方式速度较慢。透明地址从网络启动时就已存在，因此 zcashd 钱包也可能早于 Sapling；Zallet 手册在说明其 zcashd 迁移如何选择生日时提到了这一点。

## 修正设置过晚的生日

- **ZODL。** 使用更早的生日重新恢复。确认已备份恢复助记词，然后从“...”菜单重置应用（更多 > 高级设置 > 重置 Zodl），再使用更早的高度恢复。ZODL关于重新扫描 Keystone 账户的支持文章采用了这些步骤（[ZODL 支持](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)）。
- **Keystone与 ZODL。** 如果你将已存有 ZEC 的 Keystone 与新安装的 ZODL 配对，ZODL 只会显示该 Keystone 从配对时起的资金。同一篇文章给出了应对方法：重置，用一个足够早的生日恢复，确保涵盖你开始向 Keystone 存入资金的时间；然后立即将手机切换到飞行模式，配对 Keystone，再关闭飞行模式并等待同步完成。
- **Zkool。** 在账户的编辑页面更改出生高度。Zkool 随后会清除该账户的同步数据，并从新高度重新同步；你的资金不会丢失（[Zkool 文档](https://hhanh00.github.io/zkool2/recipe/account.html)）。
- **zingo-cli。** `rescan` 会清除链数据，并从已保存的生日重新同步。要使用更早的生日，请将钱包恢复到一个新的 `--data-dir`，并使用较低的 `--birthday`，因为恢复到已有钱包的目录会失败（[zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)）。

## 将 zcashd 钱包迁移到 Zallet

当 Zallet 迁移 zcashd 钱包时，会根据钱包自身的交易估算生日。Zallet 手册提醒，如果 zebrad 尚未同步到包含这些交易的区块，迁移有时会在没有报错的情况下，为钱包选择一个晚于其历史记录的生日；例如，最早的活动早于 Overwinter 时就可能发生这种情况。迁移前请让 zebrad 同步到链的最新区块（[Zallet 手册](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)）。其余迁移步骤见 [迁移指南](../guides/migration-guide-zcashd-to-zebrad-zallet)。

## 将生日与备份一起保存

- 将生日高度和钱包应用名称记在恢复助记词旁边。ZODL 将 24 个单词和区块高度视为一份完整备份。
- 之后如果添加账户，请为每个账户记下生日。Zallet 会为每个账户记录一个生日，Zkool 也会为每个账户保存一个生日。
- 生日只是一个区块编号。它不能用于花费资金或揭示任何信息，最多只能暗示钱包的创建时间；但恢复钱包需要它，因此请与助记词一同保存。

## 常见错误

- 恢复旧钱包时没有输入生日。例如，Zkool 在恢复时如果留空该字段（会先要求你确认），就会使用当前高度，因此所有更早的内容都会被跳过。
- 根据日期估算生日时取整方向错误。始终向更早的区块取整，不要向更晚的区块取整。
- 以为恢复后余额为零就代表资金已经丢失。先检查生日。
- 大致知道何时开始使用钱包，却在手机上从区块 0 或 Sapling 开始扫描。这样可以运行，但同步时间会远超所需。
- 只记下恢复助记词，没有记下生日。

## 术语表

| 术语 | 通俗解释 |
|---|---|
| Birthday height | 钱包开始扫描的区块；它应当小于或等于钱包的第一笔交易所在区块 |
| Block height | 链上区块的编号，从创世区块开始计数；创世区块的编号是 0 |
| Trial decryption | 使用你的密钥尝试解密每个屏蔽输出，以确认哪些输出属于你 |
| Rescan | 清除钱包已同步的数据，并从指定高度重新扫描链 |
| Note commitment tree | 链上屏蔽 note 的记录；钱包需要其状态，以便在花费时证明某个 note 确实存在 |

## 常见问题

生日属于我的恢复助记词吗？不属于。BIP 39 助记词只编码随机数据和校验和。请单独记下生日。

我恢复了钱包，但余额为零。我的资金丢失了吗？不一定。如果你输入的生日晚于收到支付的时间，钱包就从未扫描过那些区块。请按上文所述，使用更早的高度恢复或重新扫描。

只观察钱包也需要生日吗？需要。Zkool 会在你通过密钥恢复账户时要求提供出生高度，zingo-cli 需要 `--birthday` 和 `--viewkey`。另请参阅 [查看密钥](../zcash-tech/viewing-keys)。

生日设得太早会有问题吗？只会多花时间和数据，不会遗漏任何内容。

有人能利用我的生日高度对付我吗？它本身只是一个区块编号。它不会让人访问资金或交易；最多只能暗示你何时开始使用钱包。

## 检验你的理解

你恢复一个在 2024 年 3 月首次使用的钱包，并将 NU6 高度 2,726,400 设为生日。你会看到什么？

<details>
<summary>答案</summary>

NU6 于 2024 年 11 月激活，晚于你首次收到支付的时间，因此在区块 2,726,400 之前收到的所有资金都不会显示在余额和历史记录中。选择 NU5 高度 1,687,104（2022 年 5 月）就安全得多。请使用该高度或 2024 年 3 月之前的其他高度重新恢复。
</details>

### 资源

- [ZIP 326：NU6.3 钱包的影响](https://zips.z.cash/zip-0326)，其中定义了生日高度，并说明了 Orchard 和 Ironwood pool 的扫描规则（草案）
- [ZIP 307：用于支付检测的轻客户端协议](https://zips.z.cash/zip-0307)
- [ZIP 32：屏蔽分层确定性钱包](https://zips.z.cash/zip-0032)
- [BIP 39：用于生成确定性密钥的助记码](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [ZODL 支持：备份你的 Zodl 恢复助记词](https://support.zodl.com/article/12-backing-up-zodl)
- [ZODL 支持：恢复你的 Zodl 钱包](https://support.zodl.com/article/13-recovering-your-zodl-wallet)
- [ZODL 支持：重新扫描现有的 Keystone 钱包](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)
- [Zkool 文档：账户管理器](https://hhanh00.github.io/zkool2/guide/accounts.html)和[编辑账户](https://hhanh00.github.io/zkool2/recipe/account.html)
- [zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)
- [Zallet 手册：备份](https://zcash.github.io/zallet/guide/backup.html)和[迁移 zcashd 钱包](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)
- [`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html)，位于 zcash_client_backend 中
- 激活高度：[ZIP 205](https://zips.z.cash/zip-0205)、[ZIP 251](https://zips.z.cash/zip-0251)、[ZIP 252](https://zips.z.cash/zip-0252)、[ZIP 253](https://zips.z.cash/zip-0253)、[ZIP 255](https://zips.z.cash/zip-0255)、[ZIP 258](https://zips.z.cash/zip-0258)、[ZIP 259](https://zips.z.cash/zip-0259)
- [Wallet Birthday tool](https://zechub.wiki/tools?tool=wallet-birthday)，位于 ZecHub wiki

### 另请参阅

[Zcash 钱包同步](../zcash-tech/zcash-wallet-syncing)

[恢复资金](../using-zcash/recovering-funds)

[助记词](../zero-to-zero-knowledge/mnemonic-seed-phrases)

[查看密钥](../zcash-tech/viewing-keys)

[网络升级](../start-here/network-upgrades)

[钱包](../using-zcash/wallets)

[Wallet Birthday tool](https://zechub.wiki/tools?tool=wallet-birthday)
