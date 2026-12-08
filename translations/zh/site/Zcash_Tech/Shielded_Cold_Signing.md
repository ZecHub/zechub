# 屏蔽冷签名

> **核心理念：**配套钱包只需查看构建和监控屏蔽交易所需的信息。只有硬件钱包持有批准花费的权限。这种分离正是屏蔽冷签名的核心。

## TL;DR

- 冷签名会将花费密钥保存在硬件钱包中，并让在线配套钱包处理其他所有事情。
- 配套钱包持有 viewing key（UFVK）。它可以查看你的屏蔽活动并准备交易，但不能签署花费。
- 交易会以 PCZT（部分创建的 Zcash交易）的形式在两者之间传递。设备会检查并签名，然后将其返回。
- 目前，屏蔽冷签名适用于 Ledger、Keystone 和 Hito，这三者都在适配 Ironwood。

## 各设备状态

| 设备 | 配套钱包 | 与配套钱包的连接方式 | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop；较旧的 Zondax 应用正在停止提供 | USB 或 Bluetooth | 仅 Ironwood |
| Keystone 3 Pro | Zodl、Vizor、Noir | 二维码（隔离网络） | 固件 3.0.2 或更新版本 |
| Hito | Hito 自带的 Android 钱包 | 二维码和 Bluetooth | 开发中 |

## 为什么要分开处理

屏蔽交易比透明交易更复杂。它涉及 note、nullifier、零知识证明和签名。硬件钱包的内存和计算能力有限，因此不应承担所有工作。冷签名会根据需要信任的内容来划分工作：

| 步骤 | 功能 | 运行位置 |
|---|---|---|
| 构建 | 选择要花费的 note，设置输入、输出和手续费，推导 nullifier | 配套钱包 |
| 生成证明 | 生成零知识证明（Halo 2 用于 Orchard 和 Ironwood，Groth16 用于 Sapling） | 配套钱包 |
| 签名 | 生成授权花费的签名 | 硬件钱包 |

生成证明和签名是两件不同的事。证明用于表明交易遵循协议规则。签名则表明所有者批准了这笔特定转账。生成证明计算开销很大，且不需要秘密权限。签名开销很小，但需要花费密钥，因此应该在设备上进行。

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## 密钥：配套钱包能持有哪些密钥，不能持有哪些密钥

每个屏蔽 pool 都会从一个根密钥派生出一棵密钥树。花费权限和查看能力是两个独立分支，而且派生只能单向进行：viewing key 无法反向转换为花费密钥。

- **花费密钥。**授权花费。冷签名时，它会保存在硬件钱包内，绝不会导出。
- **完整 viewing key（FVK），以统一 Full Viewing Key（UFVK）的形式共享。**由花费密钥派生而来。它让软件能够检测并解密钱包的屏蔽活动，包括支出款项，并计算余额。它不能授权花费。
- **多样化地址。**许多不可关联的地址共用一个 viewing key，因此生成更多地址不会增加扫描工作量。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Sapling 和 Orchard 中的密钥派生：花费密钥分支为授权花费的密钥和完整 viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash 已在协议层面将两者分开，因此硬件钱包制造商可以基于现有结构构建，而不必另行发明一套方案。

> **隐私注意事项。**持有 UFVK 的配套钱包无法窃取你的资金，但可以查看你的所有屏蔽活动。它拥有查看权限，而不只是访问"公开信息"。请安装你信任的配套软件。

## 密钥隔离

密钥隔离意味着能够授权花费的密钥绝不会离开硬件钱包。如果运行配套钱包的电脑或手机遭到入侵，攻击者或许能够监视你的操作，或在未签名的交易被签名之前加以篡改，但无法从设备中提取花费密钥。因此，设备必须向你展示即将签署的内容并自行验证，而不是对配套钱包发送的任何内容照单全签。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="密钥隔离：配套钱包准备交易，只有硬件钱包能够签署交易" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT：交接格式

PCZT 是 Partially Created Zcash Transaction（部分创建的交易）的缩写。它是一种标准容器，用于在构建交易的参与方之间传递交易，因此功能强大的电脑可以组装交易并生成证明，而受限设备只需检查并签名。

| # | 角色 | 功能 |
|---|---|---|
| 1 | 创建者 | 使用交易版本、共识分支 ID 和 pool 标志等全局数据启动 PCZT |
| 2 | 构建者 | 在透明、Sapling、Orchard 或 Ironwood pool 中添加预期的输入和输出 |
| 3 | IO 最终处理者 | 声明输入和输出已完成，计算绑定签名数据，并在需要时为虚拟花费签名 |
| 4 | 更新者 | 附加供后续角色使用的上下文，例如 viewing key、锚点和 Merkle 见证 |
| 5 | 证明生成者和签名者 | 生成证明和签名。在当前 PCZT 版本中，这两个角色相互独立，可以依次或并行执行 |
| 6 | 合并者 | 在不同设备处理同一笔交易时合并 PCZT |
| 7 | 花费最终处理者和提取者 | 检查所有必需内容是否齐全，剥离中间数据，并生成可供广播的最终交易 |

签名者不能接收任意数据块后直接签名。它需要足够的数据来确认签署的内容与您打算批准的内容一致，例如金额和收款方地址，同时还必须遵守严格的内存和固件大小限制。委托生成证明也意味着证明生成者能够看到 note 金额、收款方和 commitment，但它永远不会获得花费权限。

有两项提案从不同角度针对同一限制：一项是为开源硬件钱包开发恒定时间证明生成流水线的研究拨款（[Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)），另一项是拟议的 [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381)，这是一个开源隔离网络签名器，可通过隔离网络传递 PCZT。两者都只是提案，尚未推出产品。

一项于 2026 年 6 月提出的共享 PCZT 互操作性测试套件提案未获得 Zcash Community Grants 拨款，因此目前各实现之间还没有通用测试套件（[论坛讨论串](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)）。

## Ledger

Ledger 设备配备安全元件，可将密钥材料与主机隔离。Ledger 设备需要为每种货币安装一个应用，而 Zcash 曾有两个应用。

**旧版应用：Zondax"Zcash Shielded"。**由第三方开发者 Zondax 构建，并与 Zkool 等配套钱包搭配使用。Ledger 宣布将于 2026 年 11 月 5 日起停止提供该应用，并告知用户在此之前转移资金。请查看 Ledger 的支持页面，了解当前状态。

**原生支持：Ledger Wallet Desktop。**自 2026 年 9 月起，Ledger Wallet Desktop 可直接支持屏蔽 Zcash，每笔转账都由 Ledger 设备批准。它只支持存放在 Ironwood 中的 ZEC。它不会显示或管理 Orchard 或 Sapling 资金。根据原始页面，它需要 Ledger Wallet Desktop 4.21 或更新版本，以及 Zcash 设备应用 3.9.4 或更新版本，并支持私密到私密转账、屏蔽、取消屏蔽和备忘录。ZEC 屏蔽支持尚未加入 Ledger 的移动应用。

**哪些内容会离开设备。**Ledger Zcash 应用可以导出 viewing key，可以是 UFVK，也可以是 Orchard FVK。它没有任何可返回花费密钥的功能。电脑会存储 UFVK，以同步和跟踪余额。设备会生成花费授权签名，而主机只会收到该签名。主机负责生成证明、生成绑定签名并完成最终组装。

**账户兼容性。**旧版应用使用了不同的屏蔽账户派生方案，因此其 Sapling 账户无法直接通过新应用重新生成。这就是为什么对使用过旧版应用的用户而言，旧版应用的停用很重要。

**Zkool。** Zkool 是 Ywallet 的后继者，后者已停止接收更新；它依靠 Zondax 应用与 Ledger 设备通信。我能查阅到的资料没有说明，在旧版应用停用后，Zkool 将如何连接 Ledger 设备。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger、Keystone 和 Hito：配套钱包接收哪些内容，哪些内容留在设备上" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone 是一款隔离网络硬件钱包：它只通过二维码与配套钱包交换数据，在签名期间绝不使用线缆或无线连接。

当你将 Keystone 连接到 Zodl 等配套钱包（原名 Zashi）时，UFVK 会从 Keystone 传输到应用。应用会使用它来查找收到的屏蔽交易、计算余额并读取屏蔽活动。助记词和花费密钥会保留在 Keystone 中，任何离开设备的内容都不足以转移资金。这就是为什么这种配对方式属于屏蔽冷存储。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone 通过二维码将 viewing key 发送到配套应用" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

要进行花费，配套钱包会构建交易并显示未签名的二维码。Keystone 扫描并解析二维码，在屏幕上显示详细信息供你核对，然后签名，并将签名后的结果作为二维码返回给应用进行广播。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystone 花费流程：未签名二维码发送到设备，签名后的二维码返回应用" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

对于 Ironwood，Keystone 的迁移指南要求 Keystone 3 Pro 使用 3.0.2 或更新版本的固件，即 Cypherpunk 固件。迁移到该固件后，无法再切换回多币种固件或仅支持 Bitcoin 的固件。固件 3.0.2 为 Zcash 添加了批量 PCZT 签名。指南列出了 Zodl 3.9.0 或更新版本、Vizor 0.0.39 或更新版本，以及 Noir 作为配套钱包，并说明 Orchard 资金不会过期，也没有迁移期限。请参阅 Keystone 的 [Ironwood 迁移指南](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)。

## Hito

Hito 采用类似的模式，但自带 Android 钱包。添加硬件账户时，应用会收到 UFVK、统一地址、ZIP-32 助记词指纹和网络信息。助记词指纹只用于识别不同账户，不具备任何花费能力。应用绝不会收到助记词或花费密钥。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hito 初始设置：Android 应用会收到 viewing key、地址、助记词指纹和网络信息" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

根据 Hito 已公布的开发里程碑，创建未签名 PCZT、导出、离线签名，再将签名后的 PCZT 导回的工作流程已经可用，并支持 Bluetooth 传输以及通过 BBQr 二维码导出签名后的 PCZT。本页面上次审核时，稳定版固件和更广泛的发布仍在开发中。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hito 签名流程：应用创建 PCZT，Hito 离线签名，应用导入签名后的 PCZT" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ironwood 对签名者带来的变化

Ironwood（NU6.3）于 2026 年 7 月 28 日在区块 3,428,143 激活。它是基于 Orchard 协议构建的新屏蔽 pool，拥有自己的 commitment 树、nullifier 集合和值 pool。Orchard 变为仅可花费，因此新的屏蔽资金会进入 Ironwood。请参阅 [Ironwood](/zcash-tech/ironwood) 了解原因。

对于硬件钱包，这意味着：

- **Viewing key 仍然有效。**[ZIP 326](https://zips.z.cash/zip-0326) 将接收者及其 incoming viewing key 的作用范围设为 Orchard 协议，而不是某个单独的 pool，因此同一密钥可以解密 Orchard 和 Ironwood 中的 note。钱包和设备仍需更新，以便处理新的 pool。
- **新增 PCZT 版本。**根据原始页面，Ironwood 添加了 PCZT v2，并采用独立的 Ironwood 组件、版本 6 交易和新的 sighash。在该 sighash 中，Orchard 和 Ironwood 锚点会被排除，因此设备必须自行重新计算 sighash，而不能相信配套钱包所声称将要批准的内容。隔离模式没有变化：设备仍然只返回花费授权签名。
- **迁移需要许多次签名。**跨 pool 转移的金额是公开的，因此钱包可以随着时间推移将迁移拆分成多笔交易。这就是批量 PCZT 签名对硬件钱包很重要的原因。Keystone 的指南介绍了 Zodl 的"通过隐私进行迁移"选项，该选项会将余额拆分为标准金额并分批广播，同时指出，在一笔交易中迁移全部余额会暴露总金额。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="硬件钱包支持如何从 Sapling 发展到 Orchard，再到 Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## 常见问题

<FaqItem q="Can the companion wallet spend my funds?">

不能。它持有 viewing key，可以查看活动，但无法生成花费授权签名。只有硬件钱包可以。

</FaqItem>

<FaqItem q="Can the companion wallet see my balance and transactions?">

可以。UFVK 会公开其涵盖的 pool 中所有屏蔽活动，包括支出款项。冷签名保护的是你的资金，而不是你对配套应用的隐私。

</FaqItem>

<FaqItem q="What if my computer has malware?">

攻击者可能会监视你的操作，或篡改未签名的交易。设备屏幕可以提供保护：请在设备上核对金额和收款方，因为设备会自行验证并签名。

</FaqItem>

<FaqItem q="Why can't the hardware wallet do everything?">

屏蔽证明所需的内存和计算能力超过签名设备所能提供的水平。生成证明不需要秘密权限，因此由配套钱包完成，设备只负责签名。

</FaqItem>

<FaqItem q="Do I need to do anything about the Ledger app change?">

如果你使用过旧版 Zondax "Zcash Shielded" 应用，Ledger 表示将于 2026 年 11 月 5 日停止提供该应用，并建议用户在此之前转移资金。Ledger Wallet Desktop 仅支持 Ironwood ZEC，因此在转移 Sapling 或 Orchard 资金之前，请查看 Ledger 的支持页面。

</FaqItem>

## 资源

- [Keystone：Zcash Ironwood 迁移指南](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger：如何在 Ledger Wallet Desktop 中使用你的私密 ZEC 余额](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Ledger 和 Zcash 的前进之路（论坛）](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood：更新的钱包和库（论坛）](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito 硬件钱包拨款申请（论坛）](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## 相关页面

- [查看密钥](/zcash-tech/viewing-keys) - viewing key 能做什么、不能做什么
- [Ironwood](/zcash-tech/ironwood) - adoption 改变硬件钱包支持情况的 pool
- [Halo](/zcash-tech/halo) - Orchard 和 Ironwood 背后的证明系统
- [Zcash 钱包同步](/zcash-tech/zcash-wallet-syncing) - 配套钱包如何找到你的 note
