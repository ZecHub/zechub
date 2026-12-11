# Zcash 钱包资金恢复

> **NU7 于 2026 年 11 月 6 日（UTC）在主网上激活，区块高度为 3,543,405。**它禁止使用版本 4 交易（[ZIP 2003](https://zips.z.cash/zip-2003)），而 Sprout 资金只能通过版本 4 交易花费，因此迁出旧版 Sprout pool 的路径已不再可用。
>
> **Sprout 现在已被冻结。**现有工具无法再将 Sprout 资金转入 Sapling、透明地址或任何其他目的地。ZIP 2003 不会销毁 Sprout 资金，并保留了未来采用恢复方法的可能性，但目前没有相关计划。如果你持有 Sprout 密钥，请妥善保管。

适用哪种恢复路径，取决于你还保有什么，以及资金存放在哪里。助记词、花费密钥、viewing key 和钱包文件不能互相替代。助记词可以为许多钱包派生密钥，但不能替代所有旧版密钥或钱包文件。viewing key 可以查看屏蔽活动，但不能授权花费。

## 安全与责任

用户必须了解处理私钥所涉及的风险，并保护好私钥，防止未经授权的访问。资金安全取决于用户是否尽责保管自己的私钥。恢复资金需要正确的花费权限，以及适用于资金所在 pool 且当前仍受支持的路径。请将恢复材料保密，切勿与任何你不信任的人分享助记词、花费密钥或钱包文件。

## 从你现有的材料开始

> **开始之前：**先确认**你要恢复什么，以及手头还剩哪些恢复材料**。当前钱包的种子或受支持的非 Sprout 花费密钥可能只需正常恢复。较旧的材料——例如 Zecwallet Lite 种子、旧版 `wallet.dat`，或独立的 Sapling 或 Sprout 花费密钥——可能需要专用恢复路径。
>
> 如果你认为资金在 **Sprout** 中，请先确认自己仍有花费权限，再投入时间恢复。仅有 `zc...` 地址或查看材料不足以转移资金。
>
> **YWallet 在 Ironwood 之后不再支持 Zcash。**普通的非 Sprout 恢复，请使用 **Zkool**，适用于受支持的种子和密钥。恢复 Zecwallet Lite、旧版钱包文件，以及独立的 Sapling/Sprout 花费密钥，请使用 **Argos**。对于 Sprout，应先尝试 Argos；完整实战指南介绍了旧版 sidecar 备用方案。
>
> 请根据**你实际持有什么**来查看下表，而不是根据你记得使用过哪种恢复工具。

| 你持有的材料 | 从这里开始 |
| --- | --- |
| 当前或近期仍在维护的钱包所用的助记词或受支持的**非 Sprout 花费密钥**，包括旧版 YWallet Zcash 材料 | [Zkool](#fund-recovery-with-zkool) |
| **只有 viewing key** | Zkool 可以导入受支持的 viewing key，以便只读访问，但 viewing key 不能授权恢复资金的花费。请找到对应的种子或花费密钥。 |
| 24 个词的 **Zecwallet Lite** 种子 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite 或 zcashd `wallet.dat`，或独立的 Sapling / Sprout 花费密钥 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos)。截至 2026 年 9 月 18 日，当前推荐版本为 v1.3.0；恢复 `wallet.dat` 和 Sprout 请使用 v1.2.0 或更高版本。 |
| Argos 无法处理的 Sprout 材料，或你希望由自己掌控旧版组件的恢复情形 | 使用 [完整实战指南](/research/zec-pool-migration/view)中的旧版 sidecar 路径。 |
| 没有可用的种子或花费密钥，但有锁定的设备、忘记的密码或故障磁盘 | [专业恢复](#professional-recovery-when-you-do-not-have-the-seed)。切勿将可用的种子或花费密钥交给主动联系你的陌生人。 |

## 旧版屏蔽资金：Sprout、Sapling和Orchard

恢复旧版屏蔽 ZEC 时，可能需要迁移资金。适用的路径取决于资金目前所在的屏蔽 pool。

### 不同 pool 对应的路径

| 你的资金所在位置 | 迁移路径 | 操作方法 |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | 如果你有 `wallet.dat` 或独立的 Sprout 花费密钥，请先尝试当前的 Argos 恢复路径。如果 Argos 不适用，请使用完整实战指南中的旧版 sidecar 路径。Sprout 必须先进入 Sapling，之后才能继续转入 Ironwood。自 NU7 激活（区块高度 3,543,405）以来，Sprout 资金无法在主网上转移；请参阅上面的说明。 |
| **Sapling** | **Sapling → Ironwood** | 不需要 Sprout 恢复环境。请使用当前钱包，它必须既能恢复或花费你的特定 Sapling 账户，也能构建 Ironwood 交易。仅支持 Ironwood 并不能证明它支持旧版 Sapling 恢复。 |
| **Orchard** | **Orchard → Ironwood** | Orchard 仅支持迁出。请使用当前兼容钱包内置的 Orchard 到 Ironwood 迁移流程。参见[恢复资金与 Ironwood pool](#recovered-funds-and-the-ironwood-pool)。 |

### 五问决策流程

1. **是 Sprout 吗？**只有助记词，意味着应采用较新的 Sapling/Orchard 时代的恢复路径，而不是 Sprout。如果有 `zc...` 地址，或恢复的钱包显示 Sprout 余额，则指向 Sprout。
2. **你有哪些恢复材料？**找找 `wallet.dat`、旧电脑或 datadir、`z_exportwallet` 备份，或导出的 Sprout 花费密钥。仅有 `zc...` 地址是不够的。
3. **使用 Argos 还是旧版 sidecar？**如果你有 `wallet.dat` 或独立的 Sprout 花费密钥，只是想转出资金，请先尝试 [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos)。如果 Argos 无法处理这些材料，或你希望完全掌控恢复组件，请使用完整实战指南中的旧版 sidecar 路径。
4. **你是否已有同步完成且未修剪的 zcashd datadir？**这只与旧版 sidecar 路径有关。只有在正常关闭后才能复制现有节点数据；否则，实战指南会介绍快照和从头开始的选项。
5. **资金最终会到哪里？****Ironwood。**Sprout 会先经过 Sapling，因为没有单笔直接的 Sprout 到 Ironwood 交易。不要停在 Sapling。

### 完整的 ZEC Pool 迁移实战指南

如需完整的迁移参考，包括详细恢复路径、命令、手续费、硬件要求、隐私注意事项、故障排查和来源说明，请阅读完整指南。

**版本 1.1 · 更新于 2026 年 9 月 18 日**

[阅读 ZecHub](/research/zec-pool-migration/view)中的完整ZEC Pool 迁移实战指南

## 使用 Zkool恢复资金

[Zkool](https://github.com/hhanh00/zkool2/releases) 是由同一位开发者维护的 YWallet 后继产品 Zcash。它支持透明资金和现代屏蔽资金的恢复路径，包括旧版 Sapling 密钥，但**不支持 Sprout**。

本文介绍两种情况：

1. 从助记词、私钥或 viewing key **恢复账户**
2. 从只支持透明地址的钱包中**转出资金**

### 1) 恢复账户

1. 从[发布页面](https://github.com/hhanh00/zkool2/releases)安装 Zkool 并打开
2. 在**账户管理器**（主页）上点击 **+** 按钮，进入**新建账户**页面
3. 输入**账户名称**以标识此账户
4. 开启**恢复账户？**。此时会显示密钥和起始区块高度字段
5. 将密钥粘贴到**密钥（助记词、私钥或 Viewing Key）**字段中。Zkool 接受助记词、Sapling 秘密密钥、透明扩展密钥和受支持的 viewing key。viewing key 只能只读访问，不能授权花费。
6. 对于旧账户，请输入**起始区块高度**。Zkool 不会扫描此高度之前的区块，因此如果不确定，请选择早于钱包首次活动的高度。起始区块高度设得太晚，可能会让实际交易看起来像是丢失了。

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. 保存账户，然后同步

### 从其他钱包恢复种子

如果种子来自遵循 ZIP 316 的钱包——包括 ZODL（原名 Zashi）、Zingo 或 zcashd——请开启**高级选项**，并在保存前启用**使用内部找零**。

ZIP 316 使用单独的内部/找零地址。如果恢复这些账户时没有启用**使用内部找零**，找零输出可能会看起来像是丢失了，尽管资金仍然存在。

**高级选项**下还有两个字段：

- **额外口令（可选）**，仅当原钱包使用过额外口令时填写
- **账户索引**，如果原钱包在同一个种子下有多个账户则填写。资金可能位于其他索引下

> **只有在密钥字段中输入有效助记词后，才会显示这两个选项。**如果字段为空，或填入的是私钥或 viewing key，Zkool 只会显示**使用内部找零**和**硬件钱包 Ledger**。请先粘贴助记词，然后打开高级选项。

### 2) 从仅支持透明地址的钱包转出资金

如果旧钱包或账户中**只有透明 ZEC**，请先恢复账户，找出所有已使用的透明地址，然后将资金转到你掌控的当前屏蔽地址。不要认为某个旧钱包品牌始终只支持透明地址；有些产品在后续版本中加入了屏蔽功能。

1. 按照上述步骤恢复账户
2. 打开账户并进入**接收资金**页面
3. 点击顶部栏中的放大镜（**查找其他透明地址**）。Ledger 和 Exodus 等会轮换地址的钱包，会从一个种子生成许多透明地址；此功能会找出其中持有资金的地址
4. **之后重置并同步账户。**新找到的地址要等到下一次扫描才会显示余额；跳过这一步会让人误以为转出操作什么也没找到
5. 进入**发送**页面。余额旁边有 3 个图标按钮。按钮没有文字标签，请将鼠标悬停或长按查看名称：
   - **屏蔽单个地址**（轮廓盾牌），每次转移一个透明地址的资金
   - **屏蔽全部地址**（实心盾牌），一次转移所有透明地址中的资金
   - **解除全部屏蔽**（打开的挂锁），将资金反向转入透明地址

> **逐个屏蔽更有利于隐私。**在一笔交易中屏蔽多个地址，会公开关联这些地址属于同一个人。Zkool 在运行“屏蔽全部地址”前也会对此发出警告。

6. 检查交易并发送

如果要将资金提取到只接受透明地址的交易所，解除全部屏蔽会很有用。只有当账户有屏蔽地址时，屏蔽按钮才会出现；只有当账户有透明地址时，解除全部屏蔽按钮才会出现。

## 使用 Argos恢复 Zecwallet Lite和旧版钱包

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) 已停止维护，其代码仓库也已归档。它的种子派生方式与当前钱包使用的布局不同，因此将同一助记词导入现代钱包，可能会漏掉存放在 Zecwallet Lite 额外派生地址中的资金。来自 Sovright 的 [Argos](https://argos.sovright.com) 是一款桌面恢复工作区，专为这类及其他旧版恢复情形打造。

Argos 可以读取 Zecwallet Lite 种子和钱包文件、zcashd `wallet.dat`、独立的 Sapling 扩展花费密钥，以及 Sprout 花费材料。对于 Sprout，仅有 Zecwallet Lite 种子是不够的，因为这些密钥是单独生成的。Argos 是恢复工具，不是日常使用的钱包：请在本地检查源材料，进行扫描，然后将资金转入你掌控的维护中钱包。

Least Authority [审计了](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf)这款工具。恢复本身免费。转出资金时可能会显示向 Sovright 捐款的可选提示。

> **切勿在网站上输入助记词。**Argos 网站只提供下载和[用户指南](https://argos.sovright.com/guide.html)。密钥只会留在经过签名的桌面应用中。应用会在本地根据 BIP-39 校验和验证助记词。扫描开始后，助记词字段会被清空。任何人发消息向你索要助记词并声称“帮你恢复资金”，都是在诈骗。

### 打开 Argos之前

1. 从[Argos 官方网站](https://argos.sovright.com)或 [GitHub 发布页面](https://github.com/sovright/argos/releases)下载桌面应用。发布校验和或签名时，请进行验证。
2. 使用当前的 Argos 版本。截至 2026 年 9 月 18 日，当前推荐版本为 **v1.3.0**。恢复 `wallet.dat` 和 Sprout 请使用 **v1.2.0 或更高版本**。低于 1.1.0 的版本仍可扫描，但会构建网络不接受的 Ironwood 之前版本的转出交易；请更新后重试。
3. 使用你信任的计算机。建议启用全盘加密。助记词、口令或花费密钥显示在屏幕上时，不要共享屏幕。
4. 准备好来自你掌控的维护中钱包的统一地址，例如 [ZODL](https://zodl.com/)。粘贴地址到 Argos 之前，请先在该钱包中确认地址。

### 助记词恢复

1. 打开 Argos，选择**我有 24 词助记词**。使用助记词恢复不需要钱包文件。
2. 粘贴助记词并点击**验证助记词**。如果系统提示助记词有效，请继续。
3. 输入**出生区块高度**，或估算钱包创建的时间。较早的高度扫描较慢，但比猜得太晚更安全。
4. 在服务器设置中使用当前服务器预设，或输入 lightwalletd URL。系统会按顺序尝试以逗号分隔的 URL。公开示例：

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. 粘贴目标统一地址。
6. 点击**开始扫描**。扫描可能需要几分钟到几天，具体取决于出生区块高度。你可以退出并重新打开同一工作区；扫描会继续。
7. 扫描完成后，检查余额、手续费估算和目标地址，然后点击**转出**。

广播转出交易后无法撤销。在所有相关 pool 的资金都已转出、且目标钱包显示预期资金之前，请保留原钱包文件。恢复完成后，请停用旧版密钥材料，不要再将其用于新的活动。

### 钱包文件和独立密钥

在欢迎页面中，选择**我有钱包文件**可处理 Zecwallet Lite 文件、zcashd `wallet.dat` 或独立的 Sapling 扩展花费密钥。独立的 Sprout 花费密钥恢复由 Argos 的 Sprout 恢复路径/CLI 处理。

Argos 读取钱包文件时不会修改文件。如果钱包已加密，请在系统提示时输入口令；口令只在内存中使用，不会写入磁盘。开始扫描前，请检查透明、Sapling 和 Sprout 密钥的数量。

转出时不接受 viewing key，因为它不能授权花费。

### Sprout 说明

Zecwallet Lite 种子不会派生 Sprout 密钥。这些密钥是单独生成的。请从 zcashd `wallet.dat` 中恢复 Sprout，或在 CLI 中使用独立花费密钥恢复。

如果文件中已有可花费的 note 数据和缓存的见证，Argos 可以提供**转出 Sprout 资金**的选项，无需扫描链。否则，它可以通过 P2P 网络运行可恢复进度的全区块扫描。此类扫描数据量大且速度慢。它写入的检查点具备花费能力，因此应像保护原钱包一样妥善保护。

Sprout 资金只能进入 Sapling。Sapling 资金确认且可花费后，请使用支持恢复所得 Sapling 账户的当前钱包，将资金继续转入 **Ironwood**。不要停在 Sapling。

## 恢复资金与 Ironwood pool

自 Ironwood（NU6.3）升级于 2026 年 7 月 28 日激活以来，Orchard pool 仅支持花费。没有新资金可以进入其中，已有资金则通过 turnstile 转入 Ironwood。

如果你恢复的资金位于 Orchard，请使用**当前钱包内置的迁移流程**将其转入 Ironwood。Orchard 在 NU6.3 之后仅支持迁出。

截至 2026 年 11 月 12 日，Zkool 6.37.0 是当前版本，并支持 Ironwood。请使用 6.35.0 或更高版本：更早的版本不知道 NU7 在主网的激活高度（区块高度 3,543,405），因此会按照 NU7 之前的规则构建交易（[zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)）。它的迁移设计注重隐私，但不等同于声称符合 ZIP 318。其他当前钱包可能采用 ZIP 318 风格的分阶段迁移。请遵循已安装钱包当前的迁移界面和发行说明，不要自行编造金额或时间安排。

分阶段迁移可能需要多笔交易，因此总手续费可能高于一次性转账。

> **迁移金额是公开的。**资金通过 turnstile 时，金额和区块高度会在链上公开可见，即使发送方和接收方仍受屏蔽。注重隐私时，请使用钱包内置的私密/分阶段迁移策略，并在适当情况下使用 Tor 或其他可信隐私层等网络级隐私保护措施。网络隐私可以隐藏与你 IP 地址的关联，但无法隐藏公开的跨池金额。

## 使用 ZExCavator深入恢复

[ZExCavator](https://github.com/zingolabs/zexcavator) 是一项**仍在开发中的** Zingo Labs 恢复项目，目前重点在于处理 Zecwallet Lite 钱包文件和钱包格式迁移。其 README 目前建议需要恢复资金的用户使用 **Zingolib** 导出选项，同时继续开发更完整的 ZeWIF 支持。

请将其视为适用于高级或特殊情况的工具，而不是默认恢复路径。对于常规的 Zecwallet Lite 种子、钱包文件、zcashd `wallet.dat` 和受支持的独立花费密钥，请先尝试 Argos。在依赖资金之前，请先在维护中的钱包中核实通过 ZExCavator 恢复的任何内容。

## 没有助记词时的专业恢复

如果助记词或密钥已丢失，就无法开始自行托管恢复。有些人在这种情况下会请专业恢复公司处理遗忘的密码、硬件故障或无法读取的磁盘。

这与恢复你仍然持有的助记词不是一回事。不要把可用的助记词交给任何声称能帮你“恢复”它的人。这类服务中的诈骗很常见。

[Unciphered](https://unciphered.com) 是一家自行处理这类工作的公司，曾获 Wired 等媒体报道。该公司提供通用加密货币恢复服务，并非 Zcash 专用工具，而且会收取费用。ZecHub 不为任何恢复公司背书。如果选择这条路，请自行核实官方网站域名，并假设任何主动私信你的人都是骗子。

如果你仍有可用的助记词或花费密钥，请先在自己的计算机上尝试自行托管的恢复路径，例如 Zkool 或 Argos。

## YWallet已停止维护

YWallet 长期以来一直是本页面推荐的恢复工具，许多旧指南仍然指向它。

其开发者现在表示，自 Ironwood 更新以来，YWallet 不再支持 Zcash，并建议 Zcash 用户改用维护中的后继产品 **Zkool**。请保留旧版 YWallet 种子/密钥材料，但不要在 YWallet 中开始新的 Zcash 迁移。

如果你已经有来自 YWallet 的 Zcash 恢复材料，请使用上面受支持的种子/密钥路径，在 Zkool 中恢复。

## 相关页面

- [钱包](/using-zcash/wallets) - 了解哪些钱包仍在维护、它们对 Ironwood 的支持情况，包括 Argos
- [Ironwood](/zcash-tech/ironwood) - 了解升级带来的变化以及资金迁移的原因
- [备忘录](/using-zcash/memos) - 了解加密备忘录的工作方式
- [Viewing Keys](/zcash-tech/viewing-keys) - 只读访问，不具备花费权限
- [轻钱包节点](/zcash-tech/lightwallet-nodes) - 可供 Argos 使用的公共 lightwalletd 端点
- [Argos 用户指南](https://argos.sovright.com/guide.html) - Sovright 的官方操作指南
- [Naomi Brockwell 谈恢复工具](https://x.com/naomibrockwell/status/2079146521405333526) - Argos 操作指南及专业恢复说明
