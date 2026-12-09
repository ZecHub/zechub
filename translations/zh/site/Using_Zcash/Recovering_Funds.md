# Zcash钱包资金恢复

> **NU7已于 2026 年 11 月 6 日（UTC）在主网上激活，区块高度为 3,543,405。**该升级禁止使用版本 4 交易（[ZIP 2003](https://zips.z.cash/zip-2003)），而 Sprout资金只能通过版本 4 交易花费，因此，离开旧版 Sprout pool 的迁移路径已不再可行。
>
> **Sprout现在已被冻结。**现有工具无法再将 Sprout资金转入 Sapling、透明地址或任何其他目的地。ZIP 2003 不会销毁 Sprout资金，并保留了未来采用恢复方法的可能性，但目前尚无相关计划。如果你持有 Sprout密钥，请妥善保管。

可行的恢复路径取决于你还持有什么，以及资金存放在哪里。助记词、花费密钥、viewing key 和钱包文件并不能互相替代。助记词可以为许多钱包派生密钥，但不能替代所有旧版密钥或钱包文件。viewing key 可以显示屏蔽活动，但不能授权花费。

## 安全与责任

用户必须了解处理私钥所涉及的风险，并保护好这些密钥，避免遭到未授权访问。资金安全取决于用户是否尽责保管自己的私钥。恢复需要具备正确的花费权限，并且资金所在的 pool 有当前受支持的恢复路径。请将恢复材料妥善保密，切勿与任何你不信任的人分享助记词、花费密钥或钱包文件。

## 从你持有的材料开始

> **开始之前：**先确认**你要恢复什么，以及还持有哪些恢复材料**。当前钱包的助记词或受支持的非 Sprout 花费密钥，可能只需正常恢复即可。较旧的材料——例如 Zecwallet Lite 助记词、旧版 `wallet.dat`，或独立的 Sapling 或 Sprout 花费密钥——可能需要专门的恢复路径。
>
> 如果你认为资金在 **Sprout** 中，请先确认自己仍拥有花费权限，再投入时间进行恢复。仅有 `zc...` 地址或查看材料不足以转移资金。
>
> **YWallet在 Ironwood 之后不再支持 Zcash。**对于受支持的助记词和密钥进行常规非 Sprout 恢复，请使用 **Zkool**。对于 Zecwallet Lite 恢复、旧版钱包文件，以及独立的 Sapling/Sprout 花费密钥，请使用 **Argos**。对于 Sprout，应首先尝试 Argos；完整实用指南还介绍了旧版 sidecar 备用方案。
>
> 请根据**你实际持有的材料**选择下表中的方案，而不是根据你记得曾经使用过的恢复工具来选择。

| 你持有的材料 | 从这里开始 |
| --- | --- |
| 来自当前或近期仍在维护的钱包的助记词或受支持的**非 Sprout 花费密钥**，包括旧版 YWallet Zcash 材料 | [Zkool](#fund-recovery-with-zkool) |
| **仅有 viewing key** | Zkool可以导入受支持的 viewing key 以供只读访问，但 viewing key 不能授权恢复资金。请找到对应的助记词或花费密钥。 |
| 24 个词的 **Zecwallet Lite** 助记词 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite 或 zcashd `wallet.dat`，或独立的 Sapling / Sprout 花费密钥 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos)。截至 2026 年 9 月 18 日，当前首选版本为 v1.3.0；恢复 `wallet.dat` 和 Sprout 时请使用 v1.2.0 或更高版本。 |
| Sprout材料，而 Argos无法处理；或你希望由自己掌控旧版组件的恢复 | 请使用[完整实用指南](/research/zec-pool-migration/view)中的旧版 sidecar 路径。 |
| 没有可用的助记词或花费密钥，但有锁定的设备、忘记的密码或损坏的磁盘 | [专业恢复](#professional-recovery-when-you-do-not-have-the-seed)。切勿将可用的助记词或花费密钥发送给主动联系你的人。 |

## 旧版屏蔽资金：Sprout、Sapling和Orchard

恢复过程中可能需要迁移较旧的屏蔽 ZEC。具体路径取决于资金当前存放在哪个屏蔽 pool 中。

### 不同 pool 对应的路径

| 你的资金所在位置 | 迁移路径 | 操作说明 |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | 如果你有 `wallet.dat` 或独立的 Sprout 花费密钥，请先尝试当前的 Argos 恢复路径。如果 Argos 不适用，请使用完整实用指南中的旧版 sidecar 路径。Sprout必须先转入 Sapling，然后才能继续转入 Ironwood。自 NU7激活（区块高度 3,543,405）以来，Sprout资金无法在主网上转移；请参阅上方的说明。 |
| **Sapling** | **Sapling → Ironwood** | 无需 Sprout 恢复环境。请使用当前的钱包，它必须既能恢复或花费你特定的 Sapling 账户，也能构造 Ironwood 交易。仅支持 Ironwood 并不能证明该钱包支持恢复旧版 Sapling。 |
| **Orchard** | **Orchard → Ironwood** | Orchard只能转出。请使用当前兼容钱包内置的 Orchard 到 Ironwood 迁移流程。请参阅[已恢复资金与 Ironwood pool](#recovered-funds-and-the-ironwood-pool)。 |

### 五问决策流程

1. **资金是否在 Sprout 中？**仅有助记词，说明应采用较新的 Sapling/Orchard 时代的恢复路径，而不是 Sprout。`zc...` 地址或恢复后钱包显示有 Sprout余额，则说明资金在 Sprout 中。
2. **你持有哪些恢复材料？**查找 `wallet.dat`、旧电脑或 datadir、`z_exportwallet`备份，或导出的 Sprout 花费密钥。仅有 `zc...` 地址是不够的。
3. **使用 Argos 还是旧版 sidecar？**如果你有 `wallet.dat` 或独立的 Sprout 花费密钥，只是想转出资金，请先尝试 [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos)。如果 Argos 无法处理这些材料，或者你希望完全自行掌控恢复工具链，请使用完整实用指南中的旧版 sidecar 路径。
4. **你是否已有同步完成且未经修剪的 zcashd datadir？**这只与旧版 sidecar 路径有关。只有在正常关闭后，才能复制现有节点数据；否则，实用指南会介绍使用快照或从头开始的方案。
5. **资金最终会到哪里？****Ironwood。**Sprout 会先经过 Sapling，因为没有单笔交易能直接从 Sprout 转到 Ironwood。不要停留在 Sapling。

### 完整 ZEC pool 迁移实用指南

如需完整的迁移参考资料，包括详细的恢复路径、命令、手续费、硬件要求、隐私考量、故障排除和来源说明，请阅读完整指南。

**版本 1.1 · 更新于 2026 年 9 月 18 日**

[在ZecHub](/research/zec-pool-migration/view)阅读完整的 ZEC pool 迁移实用指南

## 使用 Zkool恢复资金

[Zkool](https://github.com/hhanh00/zkool2/releases)是同一位开发者维护的 YWallet 后继产品，可用于替代 Zcash。它支持透明和现代屏蔽恢复路径，包括旧版 Sapling 密钥，但**不支持 Sprout**。

这里介绍两种情况：

1. **恢复账户**：使用助记词、私钥或 viewing key
2. **归集资金**：从只支持透明地址的钱包中转出资金

### 1) 恢复账户

1. 从[发布页面](https://github.com/hhanh00/zkool2/releases)下载 Zkool 并打开
2. 在**账户管理器**（主页面）中，点击 **+** 按钮，进入**新建账户**页面
3. 输入**账户名称**以识别此账户
4. 开启 **恢复账户？**，以显示密钥和起始区块高度字段
5. 将密钥粘贴到**密钥（助记词、私钥或 Viewing Key）**字段中。Zkool支持助记词、Sapling私密密钥、透明扩展密钥和受支持的 viewing key。viewing key 只能用于只读访问，不能授权花费。
6. 对于旧账户，请输入**起始区块高度**。Zkool不会扫描此高度之前的区块，因此如果不确定，请选择早于钱包首次活动的高度。起始区块高度设置得太晚，可能会导致实际交易看起来像是丢失了。

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. 保存账户，然后同步账户

### 从其他钱包恢复助记词

如果助记词来自遵循 ZIP 316 的钱包——包括 ZODL（原名 Zashi）、Zingo 或 zcashd——请开启**高级选项**，并在保存前启用**使用内部找零地址**。

ZIP 316使用单独的内部/找零地址。恢复这些账户时如果未启用**使用内部找零地址**，找零输出可能会看起来像是丢失了，尽管资金仍然存在。

**高级选项**中还有另外两个字段：

- **额外密码短语（可选）**，仅当原钱包使用过此密码短语时才填写
- **账户索引**，如果原钱包在同一助记词下持有多个账户，请填写。资金可能在其他索引下

> **只有在“密钥”字段中输入有效助记词后，才会显示这两个选项。**如果字段为空，或者填入的是私钥或 viewing key，Zkool只会显示**使用内部找零地址**和**硬件钱包 Ledger**。请先粘贴助记词，再打开“高级选项”。

### 2) 从仅支持透明地址的钱包中归集资金

如果旧钱包或账户中只有**透明 ZEC**，请先恢复账户，找出所有已使用的透明地址，然后将资金转移到你掌控的当前屏蔽地址。不要假设某个旧钱包品牌始终只支持透明地址；有些产品在后续版本中增加了屏蔽支持。

1. 按照上述步骤恢复账户
2. 打开账户并进入**接收资金**页面
3. 点击顶部栏中的放大镜（**查找其他透明地址**）。像 Ledger 和 Exodus 这样的轮换地址钱包会根据一个助记词生成许多透明地址，此功能可以找出其中持有资金的地址
4. **之后重置并同步账户。**新找到的地址只有在下一次扫描时才会显示余额，因此跳过此步骤会让人误以为归集没有找到任何资金
5. 进入**发送**页面。在余额旁边可以看到 3 个图标按钮。它们没有文字标签，请将鼠标悬停或长按以查看名称：
   - **屏蔽单个地址**（轮廓盾牌图标）：一次转移一个透明地址中的资金
   - **屏蔽全部地址**（实心盾牌图标）：一次转移所有透明地址中的全部资金
   - **全部解除屏蔽**（打开的挂锁图标）：反向操作，将资金转入透明地址

> **逐个屏蔽是更注重隐私的选择。**在同一笔交易中屏蔽多个地址，会在公开信息中将这些地址关联为属于同一个人。Zkool在执行“屏蔽全部地址”之前也会对此发出警告。

6. 检查交易，然后发送

如果要提现到只接受透明地址的交易所，“全部解除屏蔽”会很有用。只有当账户拥有屏蔽地址时，屏蔽按钮才会显示；只有当账户拥有透明地址时，“全部解除屏蔽”才会显示。

## 使用 Argos恢复 Zecwallet Lite 及旧版钱包

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite)已停止维护，代码仓库也已归档。它的助记词派生方式不同于当前钱包所用的布局，因此将同一助记词导入现代钱包，可能会漏掉存放在 Zecwallet Lite 额外派生地址中的资金。来自 Sovright 的 [Argos](https://argos.sovright.com)是一款桌面恢复工作区，专为此类及其他旧版恢复情况而设计。

Argos可读取 Zecwallet Lite 助记词和钱包文件、zcashd `wallet.dat`、独立的 Sapling 扩展花费密钥，以及 Sprout 花费材料。对于 Sprout，仅有 Zecwallet Lite 助记词是不够的，因为这些密钥是单独生成的。Argos是一款恢复工具，而非日常使用的钱包：请在本地检查源材料、进行扫描，然后将资金归集到你掌控且仍在维护的钱包中。

Least Authority [已审计](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf)该工具。恢复本身免费。在归集过程中，你可以选择向 Sovright捐款。

> **切勿在网站上输入助记词。**Argos网站仅用于下载应用和查看[用户指南](https://argos.sovright.com/guide.html)。密钥只会保留在经过签名的桌面应用中。应用会在本地使用 BIP-39 校验和进行验证。扫描开始后，助记词字段会被清空。任何人联系你并索要助记词，声称可以“帮你恢复资金”，都是在诈骗。

### 打开 Argos之前

1. 从[官方网站 Argos](https://argos.sovright.com)或 [GitHub发布页面](https://github.com/sovright/argos/releases)下载桌面应用。如果有提供校验和或签名，请进行验证。
2. 使用当前的 Argos 版本。截至 2026 年 9 月 18 日，**v1.3.0** 是当前首选版本。恢复 `wallet.dat` 和 Sprout 时，请使用 **v1.2.0 或更高版本**。低于 1.1.0 的版本仍可扫描，但会构造网络不接受的 Ironwood 之前版本的归集交易；请更新后重试。
3. 使用你信任的设备。建议启用全盘加密。屏幕上显示助记词、密码短语或花费密钥时，不要共享屏幕。
4. 准备好来自你掌控且仍在维护的钱包的 Unified Address，例如 [ZODL](https://zodl.com/)。请先在该钱包中确认地址，再将其粘贴到 Argos 中。

### 助记词恢复

1. 打开 Argos，选择**我有 24 词助记词**。恢复助记词不需要钱包文件。
2. 粘贴助记词并点击**验证助记词**。如果系统提示助记词有效，请继续。
3. 输入**创建区块高度**，或尽可能估算钱包的创建时间。输入较早的高度会更慢，但比猜得太晚更安全。
4. 在服务器控制选项中，使用当前服务器预设，或输入 lightwalletd URL。多个 URL 以逗号分隔，并按顺序尝试。公开示例：

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. 粘贴目标 Unified Address。
6. 点击**开始扫描**。扫描可能需要几分钟到几天，具体取决于创建区块高度。你可以退出并重新打开同一工作区；扫描会从上次中断处继续。
7. 扫描完成后，检查余额、手续费估算和目标地址，然后点击**归集**。

广播归集交易后便无法撤销。在所有相关 pool 的资金都完成归集，且目标钱包显示预期资金之前，请保留原始钱包文件。恢复完成后，请停用旧密钥，不要继续用它们进行新的活动。

### 钱包文件和独立密钥

在欢迎页面中，选择**我有钱包文件**，可处理 Zecwallet Lite 文件、zcashd `wallet.dat`，或独立的 Sapling 扩展花费密钥。独立的 Sprout 花费密钥恢复则通过 Argos的 Sprout 恢复路径/CLI 完成。

Argos读取钱包文件时不会对其进行修改。如果钱包已加密，请按提示输入密码短语；密码短语只会在内存中使用，不会写入磁盘。开始扫描前，请检查透明、Sapling和 Sprout密钥的数量。

viewing key 不能授权花费，因此无法用于归集。

### Sprout说明

Zecwallet Lite助记词不会派生 Sprout 密钥。这些密钥是单独生成的。请从 zcashd `wallet.dat` 中恢复 Sprout，或通过 CLI 使用独立花费密钥恢复。

如果文件中已有可花费的 note 数据和缓存的见证，Argos可以在不扫描链的情况下提供**归集 Sprout资金**。否则，它可以通过 P2P 网络运行可续传的全区块扫描。此类扫描数据量大且速度慢。工具写入的检查点具备花费能力，因此请像保护原始钱包一样保护它。

Sprout资金只能转入 Sapling。确认 Sapling资金并且可以花费后，请使用支持已恢复 Sapling 账户的当前钱包，将资金继续转入 **Ironwood**。不要停留在 Sapling。

## 已恢复资金与 Ironwood pool

自 Ironwood（NU6.3）升级于 2026 年 7 月 28 日激活以来，Orchard pool 只能用于花费。不能再有新价值进入该 pool，现有资金则通过 turnstile 转入 Ironwood。

如果你恢复的资金在 Orchard 中，请使用**当前钱包内置的迁移流程**将其转入 Ironwood。Orchard在 NU6.3 之后只能转出。

截至 2026 年 11 月 12 日，Zkool 6.37.0 是当前版本，并支持 Ironwood。请使用 6.35.0 或更高版本：更早的版本不知道 NU7 在主网上的激活高度（区块高度 3,543,405），因此会根据 NU7 之前的规则构造交易（[zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)）。它的迁移设计注重隐私，但并不等同于符合 ZIP 318。其他当前钱包可能采用符合 ZIP 318 风格的分阶段迁移。请遵循已安装钱包当前的迁移界面和发行说明，不要自行编造金额或时间安排。

分阶段迁移可能需要多笔交易，因此总手续费可能高于一次性转账。

> **迁移金额是公开的。**当价值通过 turnstile 时，金额和区块高度会在链上公开显示，尽管发送方和接收方仍处于屏蔽状态。如果隐私很重要，请使用钱包内置的私密/分阶段迁移策略，并在适当情况下使用 Tor 或其他可信的隐私层等网络级隐私保护方式。网络隐私可以隐藏你的 IP 关联，但不能隐藏公开显示的跨 pool 转移金额。

## 使用 ZExCavator进行深度恢复

[ZExCavator](https://github.com/zingolabs/zexcavator)是一个**仍在开发中**的 Zingo Labs 恢复项目，目前主要面向 Zecwallet Lite 钱包文件和钱包格式迁移。它的 README 目前建议需要恢复资金的用户使用 **Zingolib** 导出选项，同时还在继续开发更完整的 ZeWIF 支持。

请将它视为高级/边缘情况工具，而不是默认恢复路径。对于常规 Zecwallet Lite 助记词、钱包文件、zcashd `wallet.dat` 和受支持的独立花费密钥，请先尝试 Argos。在依赖通过 ZExCavator恢复的任何内容之前，请先在仍在维护的钱包中进行验证。

## 没有助记词时的专业恢复

如果助记词或密钥已经丢失，就无法自行托管恢复。有些人在这种情况下会找专业恢复公司处理忘记的密码、硬件故障或无法读取的磁盘。

这与恢复你仍然持有的助记词不是一回事。不要把可用的助记词交给任何声称能帮你“恢复”它的人。这类服务中的诈骗很常见。

[Unciphered](https://unciphered.com)是一家在内部开展此类工作的公司，曾被 Wired 等媒体报道。它提供的是通用加密货币恢复服务，而非 Zcash 专用工具，并会收取费用。ZecHub不为任何恢复公司背书。如果你选择这条路，请自行确认官方网站域名，并假设任何先给你发私信的人都是骗子。

如果你仍有可用的助记词或花费密钥，请改为先在自己的设备上尝试自行托管的恢复路径，例如 Zkool 或 Argos。

## YWallet已停止维护

YWallet长期以来一直是本页面推荐的恢复工具，许多旧指南仍然会提到它。

其开发者现在表示，自 Ironwood更新以来，YWallet不再支持 Zcash，并建议 Zcash 用户改用仍在维护的后继产品 **Zkool**。请保留旧版 YWallet 助记词/密钥材料，但不要在 YWallet 中开始新的 Zcash 迁移。

如果你已经有来自 YWallet 的 Zcash 恢复材料，请按照上述受支持的助记词/密钥路径，在 Zkool 中恢复。

## 相关页面

- [钱包](/using-zcash/wallets) - 了解哪些钱包仍在维护，以及它们对 Ironwood 的支持情况，包括 Argos
- [Ironwood](/zcash-tech/ironwood) - 了解升级带来了哪些变化，以及资金为何需要迁移
- [备忘录](/using-zcash/memos) - 了解加密备忘录的工作原理
- [Viewing Keys](/zcash-tech/viewing-keys) - 无需花费权限的只读访问方式
- [轻钱包节点](/zcash-tech/lightwallet-nodes) - 公共 lightwalletd端点，供 Argos 使用
- [Argos 用户指南](https://argos.sovright.com/guide.html) - Sovright提供的官方操作指南
- [Naomi Brockwell 谈恢复工具](https://x.com/naomibrockwell/status/2079146521405333526) - Argos操作指南及关于专业恢复的说明
