# 屏蔽冷签名

> **核心要点：** companion wallet 会看到构建和监控屏蔽交易所需的信息。只有硬件钱包持有批准花费的权限。这种分离正是屏蔽冷签名的意义所在。

## 简要说明

- 冷签名让花费密钥留在硬件钱包中，由在线 companion wallet 处理其他所有事务。
- companion 持有 viewing key（UFVK）。它可以查看你的屏蔽活动并准备交易，但不能为花费签名。
- 交易通过 PCZT（部分创建的 Zcash 交易）在两者之间传递。设备会检查并签名，然后将其返回。
- 目前，屏蔽冷签名可用于 Ledger、Keystone 和 Hito，这三者都在适配 Ironwood。

## 各设备的状态

| 设备 | companion | 与 companion 的连接方式 | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop；较早的 Zondax app 正在停止提供 | USB 或 Bluetooth | 仅 Ironwood |
| Keystone 3 Pro | Zodl、Vizor、Noir | QR 码（气隙隔离） | 固件 3.0.2 或更新版本 |
| Hito | Hito 自带的 Android 钱包 | QR 码和 Bluetooth | 开发中 |

## 为什么要分工

屏蔽交易比透明交易复杂。它涉及 note、nullifier、零知识证明和签名。硬件钱包的内存和计算能力有限，因此不应由它完成所有工作。冷签名根据需要信任的环节来分配工作：

| 步骤 | 作用 | 运行位置 |
|---|---|---|
| 构建 | 选择要花费的 note，设置输入、输出和手续费，推导 nullifier | companion wallet |
| 证明 | 生成零知识证明（Halo 2 用于 Orchard 和 Ironwood，Groth16 用于 Sapling） | companion wallet |
| 签名 | 生成授权花费的签名 | 硬件钱包 |

证明和签名是两回事。证明表明交易遵循协议规则。签名表明所有者批准这笔特定转账。生成证明计算量很大，而且不需要秘密权限。签名计算量小，但需要花费密钥，因此应在设备上完成。

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## 密钥：companion 能持有什么，不能持有什么

每个屏蔽池都会从一个根密钥派生出一棵密钥树。花费权限和查看能力是两条独立分支，而且派生只有一个方向：无法从 viewing key 反向得到花费密钥。

- **花费密钥。** 授权花费。使用冷签名时，它会留在硬件钱包内，绝不会导出。
- **完整查看密钥（FVK），以统一 Full Viewing Key（UFVK）的形式共享。** 从花费密钥派生而来。它允许软件检测并解密钱包的屏蔽活动，包括转出支付，并计算余额。它不能授权花费。
- **多样化地址。** 许多不可关联的地址共用一个 viewing key，因此生成更多此类地址不会增加扫描工作量。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Sapling 和 Orchard 中的密钥派生：花费密钥分支为花费授权密钥和完整查看密钥" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash 已在协议层面将两者分开，因此硬件钱包制造商可以基于现有结构构建，而不必另创一套方案。

> **隐私提示。** 持有 UFVK 的 companion wallet 无法盗走你的资金，但可以查看你的所有屏蔽活动。它拥有查看权限，而不仅仅是"公开信息"。请安装你信任的 companion 软件。

## 密钥隔离

密钥隔离意味着能够授权花费的密钥绝不会离开硬件钱包。如果运行 companion wallet 的电脑或手机遭到入侵，攻击者可能能够监视你的操作，或在交易签名前篡改未签名交易，但无法从设备中提取花费密钥。因此，设备必须向你显示即将签署的内容并自行核验，而不是对 companion 发来的任何内容直接签名。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="密钥隔离：companion wallet 准备交易，只有硬件钱包能够签名" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT：交接格式

PCZT代表部分创建的Zcash交易。它是一种标准容器，用于在构建交易的参与者之间传递交易，因此性能强大的计算机可以组装并证明交易，而资源受限的设备只需检查并签名。

| # | 角色 | 作用 |
|---|---|---|
| 1 | 创建者 | 使用交易版本、共识分支 ID 和 pool 标志等全局数据启动 PCZT |
| 2 | 构建者 | 在透明、Sapling、Orchard 或 Ironwood pool 中添加预定的输入和输出 |
| 3 | IO 最终处理者 | 声明输入和输出已完成，计算 binding signature 数据，并在需要时为虚拟花费签名 |
| 4 | 更新者 | 附加供后续角色使用的上下文，例如 viewing key、锚点和 Merkle 见证 |
| 5 | 证明者和签名者 | 生成证明和签名。在当前的 PCZT 版本中，这两个角色彼此独立，可以按顺序运行，也可以并行运行 |
| 6 | 合并者 | 在不同设备处理同一笔交易时合并 PCZT |
| 7 | 花费最终处理者和提取者 | 检查所需内容是否齐全，移除中间数据，并生成可供广播的最终交易 |

签名者不能接收任意数据块就直接签名。它需要足够的数据来确认签名内容符合你的批准意图，例如金额和收款人地址，同时还要严格控制内存占用和固件大小。委托生成证明也意味着证明者会看到 note 数值、收款人和 commitment，但它始终无法获得花费权限。

两项提案从不同方面应对同一限制：一项研究拨款用于为开源硬件钱包开发恒定时间证明流水线（[拨款 #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)），另一项提案是 [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381)，这是一种开源气隙隔离签名器，可通过气隙传递 PCZT。两者都只是提案，尚未发布为产品。

一项于 2026 年 6 月提出的共享 PCZT 互操作性测试套件提案未获 Zcash Community Grants 拨款，因此目前各实现之间没有通用测试套件（[论坛帖子](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)）。

## Ledger

Ledger 设备配有安全元件，可将密钥材料与主机隔离。Ledger 设备需要为每种货币安装一个 app，而 Zcash 曾提供过两个 app。

**旧版 app：Zondax "Zcash Shielded"。** 由第三方开发者 Zondax 开发，并与 Zkool 等 companion wallet 配合使用。Ledger 宣布将于 2026 年 11 月 5 日停止提供该 app，并提醒用户在此之前转移资金。请查看 Ledger 的支持页面，了解当前状态。

**原生支持：Ledger Wallet Desktop。** 自 2026 年 9 月起，Ledger Wallet Desktop 可直接支持屏蔽 Zcash，每笔转账都由 Ledger 设备批准。它仅支持存放在 Ironwood 中的 ZEC。它无法显示或管理 Orchard 或 Sapling 资金。根据原页面说明，它需要 Ledger Wallet Desktop 4.21 或更新版本，以及 Zcash 设备 app 3.9.4 或更新版本，并支持隐私到隐私转账、屏蔽、解除屏蔽和备忘录。ZEC 屏蔽功能尚未登陆 Ledger 移动 app。

**离开设备的内容。** Ledger Zcash app 可以导出 viewing key，即 UFVK 或 Orchard FVK。它没有任何可以返回花费密钥的功能。电脑会存储 UFVK 来同步并追踪余额。设备生成花费授权签名，主机只会收到该签名。主机负责生成证明、生成 binding signature 并完成最终组装。

**账户兼容性。** 旧版 app 使用了不同的屏蔽账户派生方案，因此无法直接用新版 app 重现其中的 Sapling 账户。这就是为什么对使用过旧版 app 的人来说，旧版 app 停止服务一事很重要。

**Zkool。** Zkool 是 Ywallet 的后继版本，后者已停止接收更新；它依赖 Zondax 应用与 Ledger 设备通信。我能查阅的资料没有说明，旧版应用停用后，Zkool 将如何连接 Ledger 设备。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger、Keystone 和 Hito：companion 收到的内容以及留在设备上的内容" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone 是一款气隙隔离硬件钱包：它只通过 QR 码与 companion 交换数据，签名期间绝不使用线缆或无线连接。

将 Keystone 连接到 Zodl（原名 Zashi）等 companion wallet 时，UFVK 会从 Keystone 传到 app。app 用它查找收到的屏蔽交易、计算余额并读取屏蔽活动。助记词和花费密钥会留在 Keystone 中，离开设备的任何内容都不足以转移资金。因此，这种配对方式属于屏蔽冷存储。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone 通过 QR 码将 viewing key 发送到 companion app" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

要进行支付，companion 会构建交易并显示未签名的 QR 码。Keystone 扫描并解析该码，在屏幕上显示详情供你核对，然后进行签名，并以 QR 码形式返回签名结果，由 app 广播。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystone 花费流程：未签名 QR 码发送到设备，签名后的 QR 码返回 app" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

对于 Ironwood，Keystone 的迁移指南要求 Keystone 3 Pro 使用 3.0.2 或更新版本的固件，该固件是 Cypherpunk 固件。切换到该固件后，无法再退回多币种固件或仅支持 Bitcoin 的固件。固件 3.0.2 为 Zcash 增加了批量 PCZT 签名。指南列出了 Zodl 3.9.0 或更高版本、Vizor 0.0.39 或更高版本，以及 Noir 作为 companion，并说明 Orchard 资金不会过期，也没有迁移期限。请参阅 Keystone 的 [Ironwood 迁移指南](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)。

## Hito

Hito 采用相似模式，但随附自己的 Android 钱包。在设置硬件账户时，app 会收到 UFVK、统一地址、ZIP-32 助记词指纹以及网络信息。助记词指纹只用于识别不同账户，不具备任何花费能力。app 永远不会收到助记词或花费密钥。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hito 设置流程：Android app 会收到 viewing key、地址、助记词指纹和网络信息" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

根据 Hito 发布的开发里程碑，创建未签名 PCZT、将其导出、离线签名，再将已签名的 PCZT 导回的工作流程已经可用，并支持 Bluetooth 传输和使用 BBQr QR 码导出已签名的 PCZT。本页上次审核时，稳定版固件和更广泛的发布仍在进行中。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hito 签名流程：app 创建 PCZT，Hito 离线签名，app 导入已签名的 PCZT" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ironwood 对签名者的影响

Ironwood（NU6.3）于 2026 年 7 月 28 日在区块 3,428,143 激活。它是一个基于 Orchard 协议构建的新屏蔽池，拥有自己的 commitment 树、nullifier 集合和值池。Orchard 已变为仅可花费，因此新的屏蔽资金会进入 Ironwood。关于原因，请参阅 [Ironwood](/zcash-tech/ironwood)。

对硬件钱包而言，这意味着：

- **查看密钥仍然有效。** [ZIP 326](https://zips.z.cash/zip-0326) 将接收方及其 incoming viewing key 绑定到 Orchard 协议，而非某一个 pool，因此同一密钥可以解密 Orchard 和 Ironwood 的 note。钱包和设备仍需更新，才能处理新的 pool。
- **新增 PCZT 版本。** 根据原页面说明，Ironwood 增加了 PCZT v2，并采用独立的 Ironwood 数据包、版本 6 交易和新的 sighash。在该 sighash 中，Orchard 和 Ironwood 锚点会被排除，因此设备必须自行重新计算 sighash，而不能相信 companion 对其批准内容的说法。隔离模型保持不变：设备仍只返回花费授权签名。
- **迁移需要许多签名。** 跨 pool 转移的金额是公开的，因此钱包可以将迁移拆分为多笔交易，分散在一段时间内完成。这就是批量 PCZT 签名对硬件钱包很重要的原因。Keystone 的指南介绍了 Zodl 的"以隐私方式迁移"选项，该选项会将余额拆成标准金额并分批广播；指南还指出，在一笔交易中迁移全部余额会暴露总金额。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="硬件钱包支持如何从 Sapling 发展到 Orchard 再到 Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## 常见问题

<FaqItem q="companion wallet 能花费我的资金吗？">

不能。它持有 viewing key，可以查看活动，但无法生成花费授权签名。只有硬件钱包可以。

</FaqItem>

<FaqItem q="companion wallet 能看到我的余额和交易吗？">

可以。UFVK 会暴露其涵盖的 pool 中所有屏蔽活动，包括转出支付。冷签名保护的是你的资金，而不是你的隐私不受 companion app 窥探。

</FaqItem>

<FaqItem q="如果我的电脑感染了恶意软件，会怎样？">

攻击者可能会监视你的操作或篡改未签名交易。设备屏幕能提供保护：请在设备上核对金额和收款人，因为设备会自行验证并签名。

</FaqItem>

<FaqItem q="为什么硬件钱包不能完成所有工作？">

生成屏蔽证明所需的内存和计算能力超过签名设备的能力。生成证明不需要秘密权限，因此由 companion 负责，设备只负责签名。

</FaqItem>

<FaqItem q="Ledger app 更改后，我需要做些什么吗？">

如果你用过旧版 Zondax "Zcash Shielded" app，Ledger 表示会在 2026 年 11 月 5 日停止提供该 app，并建议用户在此之前转移资金。Ledger Wallet Desktop 仅支持 Ironwood ZEC，因此在转移 Sapling 或 Orchard 资金前，请先查看 Ledger 的支持页面。

</FaqItem>

## 资源

- [Keystone：Zcash Ironwood 迁移指南](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger：如何在 Ledger Wallet Desktop 中使用你的隐私 ZEC 余额](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Ledger 和 Zcash 的前进之路（论坛）](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood：更新后的钱包和库（论坛）](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito 硬件钱包拨款申请（论坛）](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## 相关页面

- [查看密钥](/zcash-tech/viewing-keys) - viewing key 能做什么，不能做什么
- [Ironwood](/zcash-tech/ironwood) - 其采用情况改变了硬件钱包支持的 pool
- [Halo](/zcash-tech/halo) - Orchard 和 Ironwood 背后的证明系统
- [Zcash 钱包同步](/zcash-tech/zcash-wallet-syncing) - companion wallet 如何找到你的 note
