# Zcash 钱包[Wallet]资金恢复

> **NU7于 2026 年 11 月 6 日（UTC）在主网上激活，区块高度为 3,543,405。**它禁止使用版本 4 交易（[ZIP 2003](https://zips.z.cash/zip-2003)），而 Sprout资金只能通过版本 4 交易支出，因此，退出旧版 Sprout pool 的迁移路径已不再可行。
>
> **Sprout如今已被冰封。**现有工具无法再将 Sprout资金转入 Sapling、透明地址或任何其他目的地。ZIP 2003 不会销毁 Sprout资金，未来仍有可能出现恢复方法，但目前没有相关计划。如果你持有 Sprout密钥，请妥善保管。

可行的恢复路径取决于你还保有什么，以及资金存放在哪里。种子、花费密钥、viewing key 和钱包文件不能互换。助记词可以为许多钱包推导出钱包密钥，但不能替代所有旧版密钥或钱包文件。viewing key 可以揭示屏蔽交易活动，但不能授权支出。

## 安全与责任

用户务必了解处理私钥所涉及的风险，并保护这些密钥，防止未经授权的访问。资金安全取决于用户是否尽责保管自己的私钥。能否恢复资金，取决于你是否拥有正确的花费权限，以及当前是否有适用于持有资金的 pool 的支持路径。请妥善保管恢复材料，不要与任何你不信任的人分享助记词、花费密钥或钱包文件。

## 从你现有的材料开始

> **开始前：**先确认**你要恢复什么，以及还保有哪些恢复材料**。当前钱包的种子或受支持的非 Sprout 花费密钥可能只需正常恢复。较旧的材料——例如 Zecwallet Lite 种子、旧版 `wallet.dat`，或独立的 Sapling 或 Sprout 花费密钥——可能需要专门的恢复路径。
>
> 如果你认为资金位于 **Sprout**，请先确认自己仍有花费权限，再投入时间尝试恢复。仅有 `zc...` 地址或查看材料不足以转移资金。
>
> **YWallet在 Ironwood之后不再支持 Zcash。**普通的非 Sprout 恢复，请使用 **Zkool**，并使用受支持的种子和密钥。恢复 Zecwallet Lite、旧版钱包文件和独立的 Sapling 花费密钥，请使用 Argos 2.0.0 或更高版本。自 NU7 起，Sprout资金无法转移（见上方说明）；Argos仍会在钱包文件中识别 Sprout记录，但不再扫描或支出这些资金。
>
> 请根据**你实际持有什么**使用下表，而不是根据你记得用过的恢复工具来选择。

| 你持有的材料 | 从这里开始 |
| --- | --- |
| 当前或近期仍在维护的钱包的助记词或受支持的**非 Sprout 花费密钥**，包括旧的 YWallet Zcash 材料 | [Zkool](#fund-recovery-with-zkool) |
| **只有 viewing key** | Zkool可以导入受支持的 viewing key，以便只读访问，但 viewing key 不能授权恢复资金支出。请找到对应的种子或花费密钥。 |
| 24 个单词的 **Zecwallet Lite** 种子 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite 或 zcashd `wallet.dat`，或独立的 Sapling 花费密钥 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos)。请使用 [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0)（2026 年 11 月 13 日）或更高版本：这是 NU7版本，Argos团队建议使用 1.6.1 及更早版本的用户在进行任何新的归集前升级。 |
| Sprout材料（`wallet.dat`中有 `zc...`余额，或持有 Sprout花费密钥） | 自 NU7 起，没有工具能转移这些资金；请参阅本页顶部的说明。请妥善保管。[完整指南](/research/zec-pool-migration/view)中的旧版 sidecar 路径已无法在主网上使用。 |
| 没有可用的种子或花费密钥，但有被锁定的设备、忘记的密码或故障磁盘 | [专业恢复](#professional-recovery-when-you-do-not-have-the-seed)。切勿将可用的助记词或花费密钥发送给主动联系你的人。 |

## 旧版屏蔽资金：Sprout、Sapling和Orchard

恢复过程中可能需要迁移较旧的屏蔽 ZEC。具体路径取决于资金当前存放在哪个屏蔽 pool 中。

### 不同 pool 对应的迁移路径

| 你的资金所在位置 | 迁移路径 | 操作说明 |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood**（现已无法执行） | 自 NU7激活以来（区块高度 3,543,405），Sprout资金无法在主网上转移；请参阅上方说明。请妥善保管你的 `wallet.dat` 或 Sprout 花费密钥。Argos 2.0.0 移除了对 Sprout的扫描和支出功能，而旧版 sidecar 路径依赖 NU7所禁止的版本 4 交易。 |
| **Sapling** | **Sapling → Ironwood** | 无需 Sprout恢复环境。请使用当前钱包，该钱包必须能够恢复或支出你特定的 Sapling账户，并构建 Ironwood交易。仅支持 Ironwood 并不能证明它支持恢复旧版 Sapling。 |
| **Orchard** | **Orchard → Ironwood** | Orchard仅支持转出。请使用当前兼容钱包内置的 Orchard到Ironwood迁移流程。参见[恢复后的资金与 Ironwood pool](#recovered-funds-and-the-ironwood-pool)。 |

### 五问决策流程

1. **是 Sprout吗？**只有助记词，说明应采用较新的 Sapling/Orchard时代的恢复路径，而不是 Sprout。如果你有 `zc...` 地址，或恢复的钱包显示有 Sprout余额，则说明资金位于 Sprout。
2. **你有哪些恢复材料？**寻找 `wallet.dat`、旧电脑或 datadir、`z_exportwallet`备份，或导出的 Sprout 花费密钥。仅有 `zc...` 地址还不够。
3. **Argos还是旧版 sidecar？**如果是 Sprout，自 NU7 起两种方式都不可用：保留密钥并到此为止。如果是透明资金，或资金在 `wallet.dat`中的 Sapling 或 Orchard，以及你有 Zecwallet Lite 种子或文件，或独立的 Sapling 花费密钥，请使用 [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 或更高版本。
4. **你是否已有已同步且未经修剪的 zcashd datadir？**这只对旧版 sidecar 路径有影响。只有在正常关闭节点后，才能复制现有节点数据；否则，请参阅完整指南中的快照或从头开始的选项。
5. **资金最终会到哪里？****Ironwood。**Sprout必须先经过 Sapling，因为不存在单笔直接从 Sprout到 Ironwood的交易。不要停在 Sapling。

### 完整ZEC池迁移指南

如需完整迁移参考资料，包括详细的恢复路径、命令、手续费、硬件要求、隐私注意事项、故障排除和来源说明，请阅读完整指南。

**版本 1.1 · 更新于 2026 年 9 月 18 日**

[阅读ZecHub中的完整ZEC池迁移指南](/research/zec-pool-migration/view)

## 使用Zkool恢复资金

[Zkool](https://github.com/hhanh00/zkool2/releases)是由同一开发者维护的 YWallet 后继项目Zcash。它支持透明和现代屏蔽资金恢复路径，包括旧版 Sapling 密钥，但**不支持 Sprout**。

这里介绍两种情况：

1. **恢复账户**：使用助记词、私钥或 viewing key 恢复
2. **归集资金**：从只支持过透明地址的钱包中转出资金

### 1) 恢复账户

1. 从 [发布页面](https://github.com/hhanh00/zkool2/releases)下载 Zkool 并打开
2. 在**账户管理器**（主页面）中，点击 **+** 按钮，进入**新建账户**页面
3. 输入**账户名称**以标识此账户
4. 开启**恢复账户？**，此时会显示密钥和起始区块高度字段
5. 将密钥粘贴到**密钥（助记词、私钥或 Viewing Key）**字段中。Zkool接受助记词、Sapling秘密密钥、透明扩展密钥和受支持的 viewing key。viewing key 只能用于只读访问，不能授权支出。
6. 为旧账户输入**起始区块高度**。Zkool不会扫描此高度之前的区块；如果不确定，请选择早于钱包首次活动的高度。起始区块高度设得太晚，可能会导致实际交易看起来像是缺失了。

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. 保存账户，然后同步账户

### 从其他钱包恢复种子

如果种子来自遵循 ZIP 316 的钱包——包括 ZODL（原名 Zashi）、Zingo或 zcashd——请开启**高级选项**，并在保存前启用**使用内部找零地址**。

ZIP 316 使用单独的内部/找零地址。如果恢复这些账户时没有启用**使用内部找零地址**，找零输出可能会显示为缺失，即使资金仍然存在。

**高级选项**下还有另外两个字段：

- **额外密码短语（可选）**，仅当原钱包使用了额外密码短语时填写
- **账户索引**，如果原钱包在一个种子下持有多个账户，则填写。资金可能位于其他索引下

> **只有在密钥字段中输入有效助记词后，这两个选项才会显示。**如果该字段为空，或其中输入的是私钥或 viewing key，Zkool只会显示**使用内部找零地址**和**硬件钱包 Ledger**。请先粘贴助记词，再打开高级选项。

### 2) 从仅支持透明地址的钱包中归集资金

如果旧钱包或账户中**只有透明 ZEC**，请先恢复账户，找到所有已用过的透明地址，然后将资金转移到你控制的当前屏蔽目的地址。不要假设某个旧钱包品牌一直只支持透明地址；有些产品在后续版本中加入了屏蔽支持。

1. 按照上述步骤恢复账户
2. 打开账户并进入**接收资金**页面
3. 点击顶部栏中的放大镜（**查找其他透明地址**）。像 Ledger 和 Exodus 这样会轮换地址的钱包，可以通过一个种子生成许多透明地址；此功能会找出持有资金的地址
4. **之后重置并同步账户。**新找到的地址只有在下一次扫描时才会显示余额，因此跳过这一步会让人以为归集没有找到任何资金
5. 前往**发送**页面。余额旁边有 3 个图标按钮，没有文字标签；将鼠标悬停或长按即可查看名称：
   - **屏蔽一笔**（轮廓盾牌）每次转移一个透明地址中的资金
   - **全部屏蔽**（实心盾牌）一次转移所有透明地址中的全部资金
   - **全部取消屏蔽**（打开的挂锁）则反向操作，将资金转入透明地址

> **屏蔽一笔的隐私性更好。**在一笔交易中屏蔽多个地址，会公开关联这些地址，并表明它们属于同一个人。Zkool在运行“全部屏蔽”前也会对此发出警告。

6. 检查交易并发送

如果你要提现到只接受透明地址的交易所，可以使用“全部取消屏蔽”。只有当账户有屏蔽地址时，屏蔽按钮才会显示；只有当账户有透明地址时，“全部取消屏蔽”才会显示。

## Zecwallet Lite与使用 Argos 恢复旧版钱包

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite)已停止维护，其代码库也已归档。它的种子推导方式与当前钱包使用的布局不同，因此将同一助记词导入现代钱包时，可能会漏掉存放在 Zecwallet Lite额外推导地址中的资金。由 Sovright开发的 [Argos](https://argos.sovright.com)是一款桌面恢复工作区，专为此类及其他旧版恢复场景打造。

Argos可以读取 Zecwallet Lite 种子和钱包文件、zcashd `wallet.dat`以及独立的 Sapling 扩展花费密钥，并据此恢复透明、Sapling和 Orchard资金。自 2.0.0 起，它不再扫描或支出 Sprout：如果钱包文件中有 Sprout记录，Argos会识别这些记录、说明 NU7限制，并恢复其他密钥。Argos是恢复工具，不是日常使用的钱包：请在本地检查源材料，进行扫描，然后将资金归集到你控制的受维护钱包中。

Least Authority [审计](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf)了该工具。恢复本身免费。在归集过程中可以选择向 Sovright捐款。

> **切勿在网站上输入助记词。**Argos网站仅提供下载和[用户指南](https://argos.sovright.com/guide.html)。密钥只会保留在经过签名的桌面应用中。应用会在本地根据 BIP-39 校验和进行验证。扫描开始后，助记词字段会被清空。任何人如果发消息要求你提供助记词，声称要“帮你恢复资金”，都是在诈骗你。

### 打开Argos之前

1. 从 [官方 Argos网站](https://argos.sovright.com)或 [GitHub发布页面](https://github.com/sovright/argos/releases)下载桌面应用。发布校验和或签名时，请验证它们。
2. 使用 **Argos 2.0.0 或更高版本**。[2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0)（2026 年 11 月 13 日）更新了 NU7的共识时间表，包括交易分支选择、到期时间和屏蔽操作数量限制，并将大型归集拆分为多个批次。使用 1.6.1 及更早版本的用户应在进行任何新的归集前升级。如果在旧版本上恢复过程被中断，请保留原钱包和旧恢复数据：更新不会使旧的已签名交易变为有效。检查已保存交易的状态，然后重新扫描并检查提案，再次归集。
3. 请在你信任的设备上操作。建议使用全盘加密。助记词、密码短语或花费密钥显示时，不要共享屏幕。
4. 准备好来自你控制的受维护钱包的目的地统一地址，例如 [ZODL](https://zodl.com/)。粘贴地址到 Argos 前，请在该钱包中确认地址。

### 恢复种子

1. 打开 Argos 并选择**我有 24 个单词的助记词**。恢复种子不需要钱包文件。
2. 粘贴助记词并点击**验证种子**。如果提示种子有效，请继续。
3. 输入**生日区块高度**，或输入钱包创建时间的最接近估计值。选择较早的高度会更慢，但比猜测一个过晚的高度更安全。
4. 在服务器控制选项下，使用当前服务器预设，或输入 lightwalletd URL。多个 URL 请用逗号分隔，系统会按顺序尝试。公共示例：

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. 粘贴目的地统一地址。
6. 点击**开始扫描**。扫描可能需要几分钟到几天，具体取决于生日区块高度。你可以退出并重新打开同一个工作区；扫描会继续。
7. 扫描完成后，检查余额、手续费估算和目的地，然后点击**归集**。

广播归集交易后无法撤销。在所有相关 pool 都已归集且目的地钱包显示预期资金之前，请保留原钱包文件。恢复完成后，请停用旧版密钥，不要继续用它们进行新的活动。

### 钱包文件和独立密钥

在欢迎页面中，选择**我有钱包文件**即可使用 Zecwallet Lite 文件、zcashd `wallet.dat`，或独立的 Sapling 扩展花费密钥。独立的 Sprout 花费密钥已无法用于归集（参见 [Sprout说明](#sprout-notes)）。

Argos读取钱包文件时不会修改文件。如果钱包已加密，请在提示时输入密码短语；密码短语只在内存中使用，不会写入磁盘。开始扫描前，请检查透明、Sapling和 Sprout密钥的数量。

viewing key 不被接受用于归集，因为它不能授权支出。

### Sprout说明

Argos 1.x 可以扫描 Sprout notes，并将它们归集到 Sapling。NU7禁止版本 4 交易，这也是唯一可以支出 Sprout资金的交易格式，因此 [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0)移除了 Sprout扫描和支出功能。导入钱包时仍会识别 Sprout记录，并在恢复受支持密钥的同时说明相关限制。

如果你持有 Sprout资金，请保留 `wallet.dat`、Sprout花费密钥，以及旧版 Argos写入的任何可用于支出的检查点。ZIP 2003 不会销毁 Sprout资金，未来仍有可能出现恢复方法，但目前没有相关计划。

## 恢复资金与 Ironwood pool

自 Ironwood（NU6.3）升级于 2026 年 7 月 28 日激活以来，Orchard pool 只能用于花费。没有新价值可以进入其中，现有价值会通过 turnstile 转入 Ironwood。

如果你恢复的资金在 Orchard 中，请使用**当前钱包内置的迁移流程**将其转移到 Ironwood。Orchard 在 NU6.3 之后只能用于退出。

Zkool 6.37.0 是截至 2026 年 11 月 12 日的当前版本，支持 Ironwood。请使用 6.35.0 或更高版本：更早的版本不知道 NU7 的主网激活高度（区块 3,543,405），因此会按照 NU7 之前的规则构建交易（[zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)）。其迁移设计注重隐私，但不等同于符合 ZIP 318。其他当前钱包可能会采用 ZIP 318 风格的分阶段迁移。请遵循已安装钱包当前的迁移界面和发行说明，不要自行设定金额或时间表。

分阶段迁移可能需要多笔交易，因此总手续费可能高于一次性转账。

> **迁移金额是公开的。** 当价值跨过 turnstile 时，即使发送方和接收方仍处于屏蔽状态，金额和区块高度仍会在链上可见。需要保护隐私时，请使用钱包内置的私密/分阶段迁移策略，并在适当情况下使用 Tor 等网络级隐私保护或其他可信的隐私层。网络隐私可以隐藏你的 IP 关联，但无法隐藏公开的跨越金额。

## 使用 ZExCavator 进行深度恢复

[ZExCavator](https://github.com/zingolabs/zexcavator) 是一个**正在开发中**的 Zingo Labs 恢复项目，目前重点处理 Zecwallet Lite 钱包文件和钱包格式迁移。其 README 目前建议需要恢复资金的用户使用 **Zingolib** 导出选项，同时继续开发更全面的 ZeWIF 支持。

请将其视为高级/特殊情况工具，而非默认恢复方式。对于常见的 Zecwallet Lite 助记词、钱包文件、zcashd `wallet.dat` 以及受支持的独立花费密钥，请先尝试 Argos。依赖 ZExCavator 恢复的任何内容，都应先在维护中的钱包里验证，再用于重要操作。

## 没有助记词时的专业恢复

如果助记词或密钥已经丢失，就无法开始自行托管恢复。有些人在这种情况下会找专业恢复公司处理遗忘密码、硬件故障或无法读取的磁盘。

这与恢复你仍然持有的助记词不是一回事。不要把可用的助记词交给任何声称能替你“恢复”的人。这类服务中常见诈骗。

[Unciphered](https://unciphered.com) 是一家自行处理这类业务的公司，也曾被 Wired 等媒体报道。他们提供通用加密货币恢复服务，并非专门针对 Zcash 的工具，而且会收取服务费。ZecHub 不为任何恢复公司背书。如果你选择这条途径，请自行确认其官方网站域名，并假定任何主动私信你的人都是骗子。

如果你仍持有可用的助记词或花费密钥，请改为在自己的设备上使用 Zkool 或 Argos 等自行托管恢复方式。

## YWallet 已不再维护

YWallet 长期以来一直是本页推荐的恢复工具，许多旧指南仍然提及它。

其开发者现已说明，自 Ironwood 更新以来，YWallet 不再支持 Zcash，并建议 Zcash 用户改用仍在维护的后继工具 **Zkool**。请保留旧的 YWallet 助记词/密钥材料，但不要在 YWallet 中开始新的 Zcash 迁移。

如果你已经有来自 YWallet 的 Zcash 恢复材料，请使用上文支持的助记词/密钥方式在 Zkool 中恢复。

## 相关页面

- [钱包](/using-zcash/wallets) - 了解哪些钱包仍在维护及其 Ironwood 就绪情况，包括 Argos
- [Ironwood](/zcash-tech/ironwood) - 了解此次升级的变更内容以及资金迁移的原因
- [备忘录](/using-zcash/memos) - 了解加密备忘录的工作方式
- [查看密钥](/zcash-tech/viewing-keys) - 了解如何在没有花费权限的情况下读取信息
- [轻钱包节点](/zcash-tech/lightwallet-nodes) - 公共 lightwalletd 端点可供 Argos 使用
- [Argos 用户指南](https://argos.sovright.com/guide.html) - 来自 Sovright 的官方操作指南
- [Naomi Brockwell 谈恢复工具](https://x.com/naomibrockwell/status/2079146521405333526) - Argos 操作指南及关于专业恢复的说明
