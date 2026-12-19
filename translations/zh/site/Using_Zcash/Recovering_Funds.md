# Zcash 钱包资金恢复

> **NU7 于 2026 年 11 月 6 日（UTC）在 Mainnet 激活，区块高度为 3,543,405。**它禁止版本 4 交易（[ZIP 2003](https://zips.z.cash/zip-2003)），而 Sprout 资金只能通过版本 4 交易花费，因此，迁出旧版 Sprout pool 的路径已不再可用。
>
> **Sprout 现在已被冻结。**现有工具已无法将 Sprout 资金转入 Sapling、透明地址或任何其他目的地。ZIP 2003 不会销毁 Sprout 资金，并保留了未来采用恢复方法的可能性，但目前没有相关计划。如果你持有 Sprout 密钥，请妥善保管。

可用的恢复路径取决于你还拥有什么，以及资金存放在哪里。助记词、花费密钥、viewing key 和钱包文件不能互换。助记词可以为许多钱包派生钱包密钥，但不能替代所有旧版密钥或钱包文件。viewing key 可以显示屏蔽活动，但不能授权花费。

## 安全与责任

用户必须了解处理私钥所涉及的风险，并妥善保护这些密钥，防止未经授权的访问。资金安全取决于用户是否履行保护私钥的责任。恢复取决于你是否拥有正确的花费权限，以及持有资金的 pool 是否有当前受支持的恢复路径。请对恢复材料保密，切勿将助记词、花费密钥或钱包文件分享给任何你不信任的人。

## 从你拥有的材料开始

> **开始之前：**先确认**你要恢复什么，以及手头还剩哪些恢复材料**。当前钱包的助记词或受支持的非 Sprout 花费密钥可能只需正常恢复。较旧的材料——例如 Zecwallet Lite 助记词、旧版 `wallet.dat`，或单独的 Sapling 或 Sprout 花费密钥——可能需要专门的恢复路径。
>
> 如果你认为资金在 **Sprout** 中，请先确认自己仍拥有花费权限，再投入时间进行恢复。仅有 `zc...` 地址或查看材料不足以转移资金。
>
> **YWallet 在 Ironwood 之后不再支持 Zcash。**普通的非 Sprout 恢复（使用受支持的助记词和密钥）请使用 **Zkool**。恢复 Zecwallet Lite、旧版钱包文件和单独的 Sapling 花费密钥，请使用 **Argos** 2.0.0 或更高版本。自 NU7 起，Sprout 资金无法转移（见上方说明）；Argos 仍会识别钱包文件中的 Sprout 记录，但不再扫描或花费这些资金。
>
> 请根据**你实际拥有的材料**查阅下表，而不是根据你记得自己用过的恢复工具来判断。

| 你拥有的材料 | 从这里开始 |
| --- | --- |
| 当前或近期维护的钱包中的助记词或受支持的**非 Sprout 花费密钥**，包括旧的 YWallet Zcash 材料 | [Zkool](#fund-recovery-with-zkool) |
| **只有 viewing key** | Zkool 可以导入受支持的 viewing key 以进行只读访问，但 viewing key 不能授权恢复花费。请找到对应的助记词或花费密钥。 |
| 24 个单词的 **Zecwallet Lite** 助记词 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite 或 zcashd `wallet.dat`，或单独的 Sapling 花费密钥 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos)。请使用 [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0)（2026 年 11 月 13 日）或更高版本：这是 NU7 版本，Argos 团队建议 1.6.1 及更早版本的用户在进行任何新的归集前升级。 |
| Sprout 材料（`wallet.dat` 中的 `zc...` 余额，或 Sprout 花费密钥） | 自 NU7 起，没有任何工具能够转移这些资金；请参阅本页顶部的说明。妥善保管。[full field guide](/research/zec-pool-migration/view) 中的旧版 sidecar 路径在 Mainnet 上已不再可用。 |
| 没有可用的助记词或花费密钥，但有锁定的设备、忘记的密码或故障的磁盘 | [专业恢复](#professional-recovery-when-you-do-not-have-the-seed)。切勿将可用的助记词或花费密钥发送给主动联系你的人。 |

## 旧版屏蔽资金：Sprout、Sapling 和 Orchard

恢复过程中可能需要迁移较旧的屏蔽 ZEC。迁移路径取决于资金当前所在的屏蔽 pool。

### 各 pool 对应的迁移路径

| 你的资金所在位置 | 迁移路径 | 操作说明 |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood**（已无法进行） | 自 NU7 激活（区块高度 3,543,405）以来，Mainnet 上的 Sprout 资金无法转移；请参阅上方说明。妥善保管你的 `wallet.dat` 或 Sprout 花费密钥。Argos 2.0.0 已移除 Sprout 扫描和花费功能，旧版 sidecar 路径依赖 NU7 禁止的版本 4 交易。 |
| **Sapling** | **Sapling → Ironwood** | 无需 Sprout 恢复环境。请使用当前钱包，确保它既能恢复或花费你的特定 Sapling 账户，也能构造 Ironwood 交易。仅支持 Ironwood 并不能证明其支持旧版 Sapling 恢复。 |
| **Orchard** | **Orchard → Ironwood** | Orchard 仅支持转出。请使用当前兼容钱包内置的 Orchard 到 Ironwood 迁移流程。请参阅[恢复的资金与 Ironwood pool](#recovered-funds-and-the-ironwood-pool)。 |

### 五个问题的判断流程

1. **是 Sprout 吗？**只有助记词，通常对应较新的 Sapling/Orchard 时代恢复路径，而不是 Sprout。`zc...` 地址，或恢复的钱包显示有 Sprout 余额，则说明资金在 Sprout。
2. **你拥有哪些恢复材料？**找找 `wallet.dat`、旧电脑或 datadir、`z_exportwallet` 备份，或导出的 Sprout 花费密钥。仅有 `zc...` 地址是不够的。
3. **Argos 还是旧版 sidecar？**对于 Sprout，自 NU7 起两种方式都无法使用：保管好密钥，到此为止。对于透明资金、Sapling 或 Orchard 资金（在 `wallet.dat` 中），Zecwallet Lite 助记词或文件，或单独的 Sapling 花费密钥，请使用 [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 或更高版本。
4. **你是否已有一个已同步且未修剪的 zcashd datadir？**这只与旧版 sidecar 路径有关。请仅在正常关闭后复制现有节点数据；否则，完整指南介绍了快照和从头开始的选项。
5. **资金最终会到哪里？****Ironwood。**Sprout 会先经过 Sapling，因为不存在一笔直接从 Sprout 到 Ironwood 的交易。不要停在 Sapling。

### 完整 ZEC pool 迁移指南

如需完整的迁移参考资料，包括详细的恢复路径、命令、手续费、硬件要求、隐私注意事项、故障排查和来源说明，请阅读完整指南。

**版本 1.1 · 更新于 2026 年 9 月 18 日**

[阅读 ZecHub](/research/zec-pool-migration/view) 中的完整 ZEC pool 迁移指南

## 使用 Zkool 恢复资金

[Zkool](https://github.com/hhanh00/zkool2/releases) 是由同一位开发者维护的 YWallet 后继工具 Zcash。它支持透明资金和现代屏蔽资金的恢复路径，包括旧版 Sapling 密钥，但**不支持 Sprout**。

这里介绍两种情况：

1. **恢复账户**：使用助记词、私钥或 viewing key
2. **归集资金**：从仅支持透明地址的钱包中转出资金

### 1) 恢复账户

1. 从 [releases page](https://github.com/hhanh00/zkool2/releases) 安装 Zkool 并打开
2. 在 **Account Manager**（主页面）点击 **+** 按钮，进入 **New Account** 页面
3. 输入 **Account Name**，以便识别此账户
4. 开启 **Restore Account?**。这会显示密钥和诞生高度字段
5. 将密钥粘贴到 **Key (Seed Phrase, Private Key, or Viewing Key)**。Zkool 接受助记词、Sapling 秘密密钥、透明扩展密钥以及受支持的 viewing key。viewing key 只能读取，不能授权花费。
6. 对于旧账户，请输入 **Birth Height**。Zkool 不会扫描此高度之前的区块，因此如果不确定，请选择早于钱包首次活动的高度。诞生高度设置得太晚，可能会导致真实交易看起来像是缺失。

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. 保存账户，然后同步

### 从其他钱包恢复助记词

如果助记词来自遵循 ZIP 316 的钱包——包括 ZODL（原名 Zashi）、Zingo 或 zcashd——请开启 **Advanced Options**，并在保存前启用 **Use Internal Change**。

ZIP 316 使用单独的内部/找零地址。恢复这些账户时未启用 **Use Internal Change**，可能会导致找零输出看起来像是缺失，尽管资金仍然存在。

**Advanced Options** 下还有另外两个字段：

- **Extra Passphrase (optional)**，仅当原钱包使用了额外密码时填写
- **Account Index**，仅当原钱包在同一个助记词下持有多个账户时填写。资金可能位于其他索引下

> **只有在 Key 字段中输入有效助记词后，才会显示这两个选项。**如果字段为空，或其中填写的是私钥或 viewing key，Zkool 只会显示 **Use Internal Change** 和 **H/W Ledger**。请先粘贴助记词，再打开 Advanced Options。

### 2) 从仅支持透明地址的钱包中归集资金

如果旧钱包或账户中**只有透明 ZEC**，请先恢复账户，找到所有已使用的透明地址，然后将资金转至你控制的当前屏蔽地址。不要假设某个旧钱包品牌始终只支持透明地址；有些产品在后续版本中加入了屏蔽功能。

1. 按照上述步骤恢复账户
2. 打开账户，进入 **Receive Funds** 页面
3. 点击顶栏中的放大镜（**Find other transparent addresses**）。Ledger 和 Exodus 等会轮换地址的钱包，能从一个助记词生成许多透明地址；此功能可以找到其中持有资金的地址
4. **之后重置并同步账户。**新找到的地址只有在下一次扫描时才会显示余额，因此跳过这一步会让人误以为归集没有找到任何资金
5. 进入 **Send** 页面。余额旁有 3 个图标按钮。它们没有文字标签，请将鼠标悬停或长按查看名称：
   - **Shield One**（轮廓盾牌）一次转移一个透明地址中的资金
   - **Shield All**（实心盾牌）一次转移所有透明地址中的全部资金
   - **Unshield All**（打开的挂锁）反向转移到透明地址

> **Shield One 是更注重隐私的选择。**在一笔交易中屏蔽多个地址，会在公开信息中将这些地址关联为同一人的地址。Zkool 在执行 Shield All 前也会对此发出警告。

6. 检查交易并发送

如果要提现到只接受透明地址的交易所，Unshield All 会很有用。只有账户有屏蔽地址时才会显示屏蔽按钮；只有账户有透明地址时才会显示 Unshield All。

## 使用 Argos 恢复 Zecwallet Lite 和旧版钱包

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) 已停止维护，其代码仓库已归档。它的助记词派生方式与当前钱包所用布局不同，因此将同一助记词导入现代钱包，可能会遗漏存放在 Zecwallet Lite 额外派生地址中的资金。来自 Sovright 的 [Argos](https://argos.sovright.com) 是一款桌面恢复工作区，专为此类及其他旧版恢复情况而打造。

Argos 可读取 Zecwallet Lite 助记词和钱包文件、zcashd `wallet.dat` 以及单独的 Sapling 扩展花费密钥，并从中恢复透明、Sapling 和 Orchard 资金。自 2.0.0 起，它不再扫描或花费 Sprout：如果钱包文件中有 Sprout 记录，Argos 会识别这些记录、解释 NU7 限制，并恢复其他密钥。Argos 是恢复工具，不适合日常使用的钱包：请在本地检查源材料，执行扫描，然后将资金归集到你控制的受维护钱包中。

Least Authority [审计了](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf)该工具。恢复本身免费。归集过程中可能会显示向 Sovright 捐款的选项。

> **切勿在网站上输入助记词。**Argos 网站仅用于下载和查看[用户指南](https://argos.sovright.com/guide.html)。密钥保存在经过签名的桌面应用中。系统会在本地根据 BIP-39 校验和验证助记词。扫描开始后，助记词字段会被清空。任何人若发消息索要你的助记词，声称要“帮你恢复资金”，都是在诈骗。

### 打开 Argos 之前

1. 从 [official Argos site](https://argos.sovright.com) 或 [GitHub releases page](https://github.com/sovright/argos/releases) 下载桌面应用。若已发布校验和或签名，请进行验证。
2. 使用 **Argos 2.0.0 或更高版本**。[2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0)（2026 年 11 月 13 日）更新了 NU7 的共识计划，包括交易分支选择、过期时间和屏蔽操作限制，并将大型归集拆分为多个批次。1.6.1 及更早版本的用户应在进行任何新的归集前升级。如果旧版构建中的恢复过程被中断，请保留原钱包和旧恢复数据：更新不会使旧的已签名交易变为有效。检查已保存交易的状态，然后重新扫描并检查提议方案，再次归集。
3. 在你信任的设备上操作。建议使用全盘加密。屏幕上显示助记词、额外密码或花费密钥时，请勿共享屏幕。
4. 准备好来自你控制的受维护钱包的 Unified Address，例如 [ZODL](https://zodl.com/)。在粘贴到 Argos 前，请先在该钱包中确认地址。

### 助记词恢复

1. 打开 Argos，选择 **I have my 24-word seed phrase**。恢复助记词不需要钱包文件。
2. 粘贴助记词并点击 **Validate seed**。如果显示助记词有效，请继续。
3. 输入**钱包创建时的区块高度**，或尽可能准确地估计创建时间。选择较早的高度会更慢，但比猜测得太晚更安全。
4. 在服务器设置中使用当前服务器预设，或输入 lightwalletd URL。系统会按顺序尝试以逗号分隔的 URL。公开示例：

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. 粘贴目的地 Unified Address。
6. 点击 **start scan**。根据诞生高度，扫描可能需要几分钟或几天。你可以退出并重新打开同一工作区；扫描会继续进行。
7. 扫描完成后，检查余额、手续费估算和目的地，然后点击 **sweep**。

广播归集交易后无法撤销。在所有相关 pool 的资金都已归集，且目的地钱包显示预期资金之前，请保留原钱包文件。恢复完成后，请停用旧密钥，不要继续用它们进行新的活动。

### 钱包文件和单独的密钥

在欢迎页面上，**I have a wallet file** 适用于 Zecwallet Lite 文件、zcashd `wallet.dat`，或单独的 Sapling 扩展花费密钥。单独的 Sprout 花费密钥已无法用于归集（见 [Sprout 说明](#sprout-notes)）。

Argos 读取钱包文件时不会修改文件。如果钱包已加密，请在提示时输入密码；密码只在内存中使用，不会写入磁盘。开始扫描前，请检查透明、Sapling 和 Sprout 密钥的数量。

viewing key 不能用于归集，因为它无法授权花费。

### Sprout 备注

Argos 1.x 可以扫描 Sprout note，并将其归集到 Sapling。NU7 禁止版本 4 交易，这是唯一能够花费 Sprout 资金的格式，因此 [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) 移除了 Sprout 扫描和花费功能。导入钱包时仍会识别 Sprout 记录，并在恢复受支持密钥的同时解释相关限制。

如果你持有 Sprout 资金，请保管好 `wallet.dat`、Sprout 花费密钥，以及旧版 Argos 写入的任何可用于花费的检查点。ZIP 2003 不会销毁 Sprout 资金，未来仍可能出现恢复方法，但目前没有相关计划。

## 恢复的资金与 Ironwood pool

自 2026 年 7 月 28 日激活 Ironwood (NU6.3) 升级以来，Orchard pool 仅可用于花费。没有新的价值可以进入其中，现有价值则通过 turnstile 流出到 Ironwood。

如果你恢复的资金位于 Orchard，请使用**当前钱包内置的迁移流程**将其转移到 Ironwood。Orchard 在 NU6.3 之后只能用于转出。

Zkool 6.37.0 是截至 2026 年 11 月 12 日的当前版本，并支持 Ironwood。请使用 6.35.0 或更高版本：更早的版本不知道 NU7 的 Mainnet 激活高度（区块 3,543,405），因此会按照 NU7 之前的规则构建交易（[zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)）。它的迁移设计注重隐私，但不等同于声称符合 ZIP 318。其他当前钱包可能采用 ZIP 318 风格的分阶段迁移。请按照已安装钱包当前的迁移界面和发行说明操作，不要自行设定手动金额或时间表。

分阶段迁移可能需要多笔交易，因此总手续费可能高于一次性转账。

> **迁移金额是公开的。** 当价值通过 turnstile 时，金额和区块高度会在链上可见，即使发送方和接收方仍处于屏蔽状态。若隐私很重要，请使用钱包内置的私密／分阶段迁移策略，并在适当情况下使用 Tor 或其他可信的隐私层等网络层隐私保护。网络隐私可以隐藏与你 IP 的关联；它不会隐藏公开的转移金额。

## 使用 ZExCavator 进行深度恢复

[ZExCavator](https://github.com/zingolabs/zexcavator) 是一个**正在开发中**的 Zingo Labs 恢复项目，目前专注于 Zecwallet Lite 钱包文件和钱包格式迁移。它的 README 目前指引需要恢复资金的用户使用 **Zingolib** 导出选项，同时更完整的 ZeWIF 支持仍在开发中。

请将其视为高级／特殊情况工具，而非默认恢复方式。对于普通的 Zecwallet Lite 助记词、钱包文件、zcashd `wallet.dat` 以及受支持的独立花费密钥，请先尝试使用 Argos。在依赖通过 ZExCavator 恢复的任何内容之前，请先在维护中的钱包里验证。

## 没有助记词时的专业恢复

如果助记词或密钥已丢失，就无法开始自行托管恢复。有些处于这种情况的人会找专业恢复公司处理遗忘密码、硬件故障或无法读取的磁盘。

这种方式不同于恢复你仍持有的助记词。不要把可用的助记词交给任何声称能替你"恢复"它的人。这类服务中的诈骗很常见。

[Unciphered](https://unciphered.com) 是一家自行完成这类工作的公司，也曾被 Wired 等媒体报道。他们提供的是通用加密货币恢复服务，并非 Zcash 专用工具，而且会收取费用。ZecHub 不为任何恢复公司背书。如果你选择这条途径，请自行核实官方网站域名，并假设任何主动私信你的人都是骗子。

如果你仍持有可用的助记词或花费密钥，请改为先在自己的设备上尝试自行托管恢复方式，例如 Zkool 或 Argos。

## YWallet 已不再维护

YWallet 曾长期是本页面推荐的恢复工具，许多旧指南仍然推荐它。

其开发者现已说明，自 Ironwood 更新以来，YWallet 不再支持 Zcash，并指引 Zcash 用户使用仍在维护的后继工具 **Zkool**。请保留旧的 YWallet 助记词／密钥材料，但不要在 YWallet 中开始新的 Zcash 迁移。

如果你已经有来自 YWallet 的 Zcash 恢复材料，请使用上文支持的助记词／密钥方式在 Zkool 中恢复。

## 相关页面

- [钱包](/using-zcash/wallets) - 哪些钱包正在维护，以及它们的 Ironwood 就绪情况，包括 Argos
- [Ironwood](/zcash-tech/ironwood) - 升级改动了什么，以及资金为何要迁移
- [备注](/using-zcash/memos) - 加密备忘录的工作方式
- [Viewing Keys](/zcash-tech/viewing-keys) - 只读访问权限，不具备花费能力
- [轻钱包节点](/zcash-tech/lightwallet-nodes) - lightwalletd可供 Argos 使用的公共端点
- [Argos 用户指南](https://argos.sovright.com/guide.html) - 来自 Sovright 的官方操作指南
- [Naomi Brockwell 的恢复工具介绍](https://x.com/naomibrockwell/status/2079146521405333526) - Argos操作指南及有关专业恢复的说明
