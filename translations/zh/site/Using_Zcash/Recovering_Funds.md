# Zcash 钱包资金恢复

> **NU7 于 2026 年 11 月 6 日（UTC）在主网激活，区块高度为 3,543,405。** 它禁止第 4 版交易（[ZIP 2003](https://zips.z.cash/zip-2003)），而 Sprout 资金只能通过第 4 版交易花费，因此，迁出旧版 Sprout pool 的路径已不再可行。
>
> **Sprout 现在已被冻结。** 现有工具已无法将 Sprout 资金转入 Sapling、透明地址或任何其他目的地。ZIP 2003 不会销毁 Sprout 资金，也保留了未来采用某种恢复方式的可能性，但目前没有相关计划。如果你持有 Sprout 密钥，请妥善保管。

可用的恢复路径取决于你还持有什么，以及资金所在的位置。助记词、花费密钥、viewing key 和钱包文件不能互相替代。助记词可以为许多钱包派生钱包密钥，但不能替代所有旧版密钥或钱包文件。viewing key 可以揭示屏蔽活动，但不能授权花费。

## 安全与责任

用户必须了解处理私钥所涉及的风险，并保护这些密钥，避免未经授权的访问。资金安全取决于用户是否尽责保管自己的私钥。能否恢复取决于你是否拥有正确的花费授权，以及持有资金的 pool 是否有当前受支持的恢复路径。请对恢复材料保密，切勿与任何你不信任的人分享助记词、花费密钥或钱包文件。

## 从你拥有的材料开始

> **开始前：** 首先确认**你要恢复什么，以及你还持有哪些恢复材料**。当前钱包的助记词或受支持的非 Sprout 花费密钥，可能只需正常恢复。较旧的材料——例如 Zecwallet Lite 助记词、旧版 `wallet.dat`，或独立的 Sapling 或 Sprout 花费密钥——可能需要专门的恢复路径。
>
> 如果你认为资金在 **Sprout** 中，请先确认自己仍有花费授权，再投入时间恢复。仅有 `zc...` 地址或查看材料不足以转移资金。
>
> **YWallet 在 Ironwood 之后不再支持 Zcash。** 对受支持的助记词和密钥进行普通非 Sprout 恢复，请使用 **Zkool**。对于 Zecwallet Lite 恢复、旧版钱包文件和独立的 Sapling 花费密钥，请使用 Argos 2.0.0 或更高版本。自 NU7 起，Sprout 资金已无法转移（见上方说明）；Argos 仍会识别钱包文件中的 Sprout 记录，但不再扫描或花费这些资金。
>
> 请根据**你实际拥有的材料**使用下表，而不是根据你记得曾用过的恢复工具来选择。

| 你拥有的材料 | 从这里开始 |
| --- | --- |
| 当前或近期维护的钱包提供的助记词或受支持的**非 Sprout 花费密钥**，包括旧版 YWallet Zcash 材料 | [Zkool](#fund-recovery-with-zkool) |
| **仅有 viewing key** | Zkool 可以导入受支持的 viewing key 以进行只读访问，但 viewing key 不能授权恢复花费。请找到对应的助记词或花费密钥。 |
| 24 个单词的 **Zecwallet Lite** 助记词 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite 或 zcashd `wallet.dat`，或独立的 Sapling 花费密钥 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos)。请使用 [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0)（2026 年 11 月 13 日）或更高版本：这是 NU7 版本，Argos 团队要求使用 1.6.1 或更早版本的用户在进行任何新的归集前升级。 |
| Sprout 材料（`wallet.dat` 中的 `zc...` 余额，或 Sprout 花费密钥） | 自 NU7 起，没有工具可以转移这些资金；请参阅本页顶部的说明。请妥善保管。[full field guide](/research/zec-pool-migration/view) 中的旧版 sidecar 路径已无法在主网上使用。 |
| 没有可用的助记词或花费密钥，但有锁定的设备、忘记的密码或故障磁盘 | [专业恢复](#professional-recovery-when-you-do-not-have-the-seed)。切勿将可用的助记词或花费密钥发送给主动联系你的人。 |

## 旧版屏蔽资金：Sprout、Sapling 和 Orchard

恢复过程中可能需要迁移较旧的屏蔽 ZEC。迁移路径取决于资金当前所在的屏蔽 pool。

### 各 pool 对应的迁移路径

| 你的资金所在位置 | 迁移路径 | 操作说明 |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood**（已无法进行） | 自 NU7 激活（区块高度 3,543,405）以来，Sprout 资金已无法在主网上转移；请参阅上方说明。请妥善保管你的 `wallet.dat` 或 Sprout 花费密钥。Argos 2.0.0 移除了 Sprout 扫描和花费功能，而旧版 sidecar 路径依赖 NU7 禁止的第 4 版交易。 |
| **Sapling** | **Sapling → Ironwood** | 无需 Sprout 恢复环境。请使用当前钱包，确保它既能恢复或花费你特定的 Sapling 账户，也能构建 Ironwood 交易。仅支持 Ironwood 并不能证明它支持旧版 Sapling 恢复。 |
| **Orchard** | **Orchard → Ironwood** | Orchard 仅支持转出。请使用当前兼容钱包内置的 Orchard 到 Ironwood 迁移流程。请参阅 [已恢复资金与 Ironwood pool](#recovered-funds-and-the-ironwood-pool)。 |

### 五问决策流程

1. **是 Sprout 吗？** 仅有助记词意味着应采用较新的 Sapling/Orchard 时代恢复路径，而不是 Sprout。`zc...` 地址，或恢复后显示 Sprout 余额的钱包，意味着资金在 Sprout。
2. **你有哪些恢复材料？** 找找 `wallet.dat`、旧电脑或 datadir、`z_exportwallet` 备份，或导出的 Sprout 花费密钥。仅有 `zc...` 地址是不够的。
3. **Argos 还是旧版 sidecar？** 对于 Sprout，自 NU7 起两者都无法使用：请保留密钥并在此停止。对于透明资金，若 Sapling 或 Orchard 资金在 `wallet.dat` 中，或你有 Zecwallet Lite 助记词或文件，或独立的 Sapling 花费密钥，请使用 [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 或更高版本。
4. **你是否已有已同步且未裁剪的 zcashd datadir？** 这只与旧版 sidecar 路径有关。只有在正常关闭后，才能复制现有节点数据；否则，完整指南会介绍快照和从头开始的选项。
5. **资金最终会到哪里？** **Ironwood。** Sprout 会先经过 Sapling，因为不存在单笔直接的 Sprout 到 Ironwood 交易。不要停在 Sapling。

### 完整的 ZEC Pool 迁移指南

如需完整的迁移参考资料，包括详细恢复路径、命令、手续费、硬件要求、隐私注意事项、故障排查和来源说明，请阅读完整指南。

**版本 1.1 · 更新于 2026 年 9 月 18 日**

[在 ZecHub](/research/zec-pool-migration/view)阅读完整的 ZEC Pool 迁移指南

## 使用 Zkool 恢复资金

[Zkool](https://github.com/hhanh00/zkool2/releases) 是由同一位开发者维护的 YWallet 后继产品 Zcash。它支持透明资金和现代屏蔽资金的恢复路径，包括旧版 Sapling 密钥，但**不支持 Sprout**。

这里介绍两种情况：

1. **恢复账户**：使用助记词、私钥或 viewing key 恢复
2. **归集资金**：从仅支持透明地址的钱包中转出资金

### 1) 恢复账户

1. 从 [releases page](https://github.com/hhanh00/zkool2/releases) 安装 Zkool 并打开
2. 在 **账户管理器**（主页）上，点击 **+** 按钮进入 **新建账户** 屏幕
3. 输入 **账户名称**，以识别此账户
4. 开启 **恢复账户？**。这会显示密钥和起始高度字段
5. 将密钥粘贴到 **密钥（助记词、私钥或 Viewing Key）** 中。Zkool 接受助记词、Sapling 秘密密钥、透明扩展密钥以及受支持的 viewing key。viewing key 仅供只读使用，不能授权花费。
6. 对于旧账户，请输入 **起始高度**。Zkool 不会扫描此高度之前的区块，因此如果不确定，请选择早于钱包首次活动的高度。起始高度设置得太晚，可能会导致真实交易看起来像是丢失了。

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. 保存账户，然后进行同步

### 从其他钱包恢复助记词

如果助记词来自遵循 ZIP 316 的钱包——包括 ZODL（以前称为 Zashi）、Zingo 或 zcashd——请开启 **高级选项**，并在保存前启用 **使用内部找零**。

ZIP 316 使用单独的内部/找零地址。恢复这些账户时，如果没有启用 **使用内部找零**，找零输出可能会看起来像是丢失了，尽管资金仍然存在。

**高级选项**下还有两个字段：

- **额外口令（可选）**，仅在原钱包使用过口令时填写
- **账户索引**，如果原钱包在同一助记词上持有多个账户，则需填写。资金可能位于其他索引下

> **只有在密钥字段中输入有效助记词后，才会显示这两个选项。** 如果该字段为空，或其中是私钥或 viewing key，Zkool 只会显示 **使用内部找零** 和 **硬件钱包 Ledger**。请先粘贴助记词，再打开高级选项。

### 2) 从仅支持透明地址的钱包中归集资金

如果旧钱包或账户中只有**透明 ZEC**，请先恢复账户，找出所有使用过的透明地址，然后将资金转入你控制的当前屏蔽地址。不要假定某个旧钱包品牌始终只支持透明地址；有些产品在后续版本中增加了屏蔽功能。

1. 按照上述步骤恢复账户
2. 打开账户并进入 **接收资金** 页面
3. 点击顶部栏中的放大镜（**查找其他透明地址**）。像 Ledger 和 Exodus 这样会轮换地址的钱包，可从一个助记词生成许多透明地址，此功能会找出其中持有资金的地址
4. **之后重置并同步账户。** 新找到的地址要等到下次扫描时才会显示余额，因此跳过这一步会让人误以为归集没有找到任何资金
5. 进入 **发送** 页面。在余额旁边会看到三个图标按钮。它们没有文字标签，因此请将鼠标悬停或长按来查看名称：
   - **屏蔽一个**（线框盾牌）每次转移一个透明地址中的资金
   - **全部屏蔽**（实心盾牌）一次性转移所有透明地址中的全部资金
   - **全部解除屏蔽**（打开的挂锁）反向转移到透明地址

> **屏蔽一个是更注重隐私的选择。** 在一笔交易中屏蔽多个地址，会在公开记录中将这些地址关联起来，表明它们属于同一人。Zkool 在运行全部屏蔽前也会对此发出警告。

6. 检查交易并发送

如果要将资金提取到只接受透明地址的交易所，全部解除屏蔽会很有用。只有账户拥有屏蔽地址时才会显示屏蔽按钮；只有账户拥有透明地址时才会显示全部解除屏蔽。

## Zecwallet Lite 与使用 Argos 恢复旧版钱包

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) 已停止维护，且其代码仓库已归档。它的助记词派生方式与当前钱包使用的结构不同，因此将相同的助记词导入现代钱包，可能无法找到存放在 Zecwallet Lite 额外派生地址中的资金。[Argos](https://argos.sovright.com) 由 Sovright 开发，是一个桌面恢复工作区，专为此类及其他旧版恢复情况打造。

Argos 可以读取 Zecwallet Lite 助记词和钱包文件、zcashd `wallet.dat`，以及独立的 Sapling 扩展花费密钥，并从中恢复透明、Sapling 和 Orchard 资金。自 2.0.0 起，它不再扫描或花费 Sprout：当钱包文件中包含 Sprout 记录时，Argos 会识别这些记录、说明 NU7 限制，并恢复其他密钥。Argos 是恢复工具，不是日常使用的钱包：请在本地检查源材料，进行扫描，然后将资金归集到你控制的受维护钱包中。

Least Authority [已审计](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) 此工具。恢复本身免费。归集过程中可能会出现向 Sovright 捐款的可选提示。

> **切勿在网站上输入助记词。** Argos 网站仅用于下载和提供[用户指南](https://argos.sovright.com/guide.html)。密钥会保留在经过签名的桌面应用中。系统会在本地根据 BIP-39 校验和进行验证。扫描开始后，助记词字段会被清空。任何人若发消息向你索要助记词，并声称"要帮你恢复资金"，都是在诈骗。

### 打开 Argos 之前

1. 从 [官方 Argos 网站](https://argos.sovright.com) 或 [GitHub releases page](https://github.com/sovright/argos/releases) 下载桌面应用。发布校验和或签名时，请进行验证。
2. 使用 **Argos 2.0.0 或更高版本**。[2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0)（2026 年 11 月 13 日）更新了 NU7 的共识计划，包括交易分支选择、过期时间和屏蔽操作限制，并将大型归集拆分为多个批次。使用 1.6.1 或更早版本的用户应在进行任何新的归集前升级。如果在旧版本中断了恢复，请保留原钱包和旧恢复数据：更新不会让旧的已签名交易变得有效。检查已保存的交易状态，然后重新扫描并在再次归集前检查方案。
3. 请在你信任的机器上操作。最好使用全盘加密。当助记词、口令或花费密钥可见时，不要共享屏幕。
4. 准备好来自你控制的受维护钱包的 Unified Address，例如 [ZODL](https://zodl.com/)。在将地址粘贴到 Argos 之前，请先在该钱包中确认地址。

### 助记词恢复

1. 打开 Argos 并选择 **我有 24 个单词的助记词**。助记词恢复不需要钱包文件。
2. 粘贴助记词并点击 **验证助记词**。如果提示助记词有效，请继续。
3. 输入 [**生日区块高度**](../using-zcash/wallet-birthday-height)，或钱包创建时间的最接近估计值。选择较早的高度虽然会更慢，但比猜得太晚更安全。
4. 在服务器控制项下，使用当前服务器预设，或输入 lightwalletd URLs。系统会按顺序尝试以逗号分隔的 URLs。公开示例：

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. 粘贴目标 Unified Address。
6. 点击 **开始扫描**。扫描可能需要几分钟或几天，具体取决于生日高度。你可以退出后重新打开同一工作区；扫描会继续进行。
7. 扫描完成后，检查余额、手续费估算和目标地址，然后点击 **归集**。

广播归集交易不可撤销。在所有相关 pool 都已归集且目标钱包显示预期资金之前，请保留原钱包文件。恢复完成后，请弃用旧密钥，不要继续将它们用于新活动。

### 钱包文件和独立密钥

在欢迎屏幕上，**我有一个钱包文件**适用于 Zecwallet Lite 文件、zcashd `wallet.dat`，或独立的 Sapling 扩展花费密钥。独立的 Sprout 花费密钥已无法用于归集（请参阅 [Sprout 说明](#sprout-notes)）。

Argos 读取钱包文件时不会修改文件。如果钱包已加密，请在提示时输入口令；口令只在内存中使用，不会写入磁盘。开始扫描前，请检查透明、Sapling 和 Sprout 密钥的数量。

viewing key 不能授权花费，因此不接受使用 viewing key 进行归集。

### Sprout 备注

Argos 1.x 可以扫描 Sprout notes 并将其归集到 Sapling。NU7 禁止第 4 版交易，而第 4 版交易是唯一可以花费 Sprout 资金的格式，因此 [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) 移除了 Sprout 扫描和花费功能。导入钱包时仍会识别 Sprout 记录，并在恢复受支持的密钥时说明相关限制。

如果你持有 Sprout 资金，请保留 `wallet.dat`、Sprout 花费密钥，以及旧版 Argos 写入的任何可花费检查点。ZIP 2003 不会销毁 Sprout 资金，未来仍有可能采用某种恢复方式，但目前没有相关计划。

## 已恢复资金与 Ironwood pool

自 Ironwood（NU6.3）升级于 2026 年 7 月 28 日激活以来，Orchard pool 只能用于花费。没有新价值可以进入其中，现有价值则通过 turnstile 流出至 Ironwood。

如果你恢复的资金在 Orchard 中，请使用**当前钱包内置的迁移流程**将其转移到 Ironwood。Orchard 在 NU6.3 之后只能用于退出。

Zkool 6.37.0 截至 2026 年 11 月 12 日为当前版本，并支持 Ironwood。请使用 6.35.0 或更高版本：更早的版本不知道 NU7 的 Mainnet 激活高度（区块 3,543,405），因此会按照 NU7 之前的规则构建交易（[zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)）。其迁移设计侧重隐私，但并不等同于符合 ZIP 318 标准。其他当前钱包可能采用 ZIP 318 风格的分阶段迁移。请遵循已安装钱包当前的迁移界面和发行说明，不要自行设定金额或时间安排。

分阶段迁移可能需要多笔交易，因此手续费总额可能高于一次性转账。

> **迁移金额是公开的。** 价值经过 turnstile 时，金额和区块高度会在链上公开，即使发送方和接收方仍处于屏蔽状态。重视隐私时，请使用钱包内置的私密/分阶段迁移策略，并在适当情况下使用 Tor 或其他可信的隐私层等网络级隐私保护。网络隐私可以隐藏你的 IP 关联，但无法隐藏公开的跨越金额。

## 使用 ZExCavator 进行深度恢复

[ZExCavator](https://github.com/zingolabs/zexcavator) 是一个**正在开发中**的 Zingo Labs 恢复项目，目前主要处理 Zecwallet Lite 钱包文件和钱包格式迁移。其 README 目前建议需要恢复资金的用户使用 **Zingolib** 导出选项，同时更全面的 ZeWIF 支持仍在开发中。

请将其视为高级或特殊情况工具，而非默认恢复方式。对于常规 Zecwallet Lite 种子、钱包文件、zcashd `wallet.dat` 以及受支持的独立花费密钥，请先尝试使用 Argos。在依赖通过 ZExCavator 恢复的任何内容之前，请先在维护中的钱包里验证。

## 没有助记词时的专业恢复

如果助记词或密钥已丢失，就无法自行托管恢复。有些人在这种情况下会使用专业恢复公司的服务，以处理忘记密码、硬件故障或无法读取的磁盘。

这与恢复你仍然持有的助记词不是一回事。不要把可用的助记词交给任何声称能替你"恢复"它的人。这类服务的诈骗版本很常见。

[Unciphered](https://unciphered.com) 是一家自行处理这类工作的公司，Wired 等媒体曾报道过它。他们提供通用加密货币恢复服务，并非 Zcash 专用工具，而且会收取服务费。ZecHub 不为任何恢复公司背书。如果你选择这条途径，请自行确认官方网站域名，并假定任何主动给你发私信的人都是骗子。

如果你仍有可用的助记词或花费密钥，请改为在自己的设备上使用 Zkool 或 Argos 等自行托管的恢复方式。

## YWallet 已停止维护

YWallet 长期以来一直是本页推荐的恢复工具，许多旧指南仍然会提到它。

其开发者目前表示，自 Ironwood 更新以来，YWallet 不再支持 Zcash，并指引 Zcash 用户使用维护中的继任工具 **Zkool**。请保留旧的 YWallet 种子/密钥材料，但不要在 YWallet 中启动新的 Zcash 迁移。

如果你已经有来自 YWallet 的 Zcash 恢复材料，请使用上文支持的助记词/密钥方式在 Zkool 中恢复。

## 相关页面

- [钱包](/using-zcash/wallets) - 了解哪些钱包仍在维护及其 Ironwood 就绪情况，包括 Argos
- [Ironwood](/zcash-tech/ironwood) - 升级改变了什么，以及资金为何需要迁移
- [备注](/using-zcash/memos) - 了解加密备忘录的工作方式
- [查看密钥](/zcash-tech/viewing-keys) - 只读访问，无花费权限
- [轻钱包节点](/zcash-tech/lightwallet-nodes) - lightwalletd 可使用的公共端点 Argos
- [Argos 用户指南](https://argos.sovright.com/guide.html) - 来自 Sovright 的官方操作指南
- [Naomi Brockwell 谈恢复工具](https://x.com/naomibrockwell/status/2079146521405333526) - Argos 操作指南及专业恢复说明
- [Where's My ZEC](https://cryppit.github.io/wheres-my-zec/) - 追踪一笔 ZEC 交易经过 THORChain 兑换或 NEAR Omni 桥的过程（免费、无需密钥、只读）
- [Zcash Refund Helper](https://cryppit.github.io/zec-refund-helper/) - NEAR Omni 桥针对未入账 ZEC 存款的退款步骤（免费、无需密钥、只读）
