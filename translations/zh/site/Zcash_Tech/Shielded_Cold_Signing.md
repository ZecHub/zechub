# 屏蔽[shielded]冷签名[cold signing]

> **核心要点：** 配套钱包只需查看构建和监控屏蔽交易[transaction]所需的信息。只有硬件钱包[hardware wallet]持有批准花费的权限。这种分工正是屏蔽冷签名的核心。

## 简而言之

- 冷签名会将花费密钥[spending key]保存在硬件钱包中，让联网的配套钱包处理其他所有事务。
- 配套钱包持有 viewing key（UFVK）。它可以查看你的屏蔽活动并准备交易，但不能签署花费。
- 交易会以 PCZT（部分创建的 Zcash 交易）的形式在两者之间传递。设备会检查并签署它，然后将其返回。
- 目前，Ledger、Keystone 和 Hito 支持屏蔽冷签名，而且这三种设备都在适配 Ironwood。

## 各设备状态

| 设备 | 配套钱包 | 与配套钱包的连接方式 | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop；旧版 Zondax 应用正在停止提供 | USB 或 Bluetooth | 仅限 Ironwood |
| Keystone 3 Pro | Zodl、Vizor、Noir | QR 码（隔离网络） | 固件 3.0.2 或更新版本 |
| Hito | Hito 自带的 Android 钱包 | QR 码和 Bluetooth | 开发中 |

## 为什么要分工

屏蔽交易比透明交易[transparent]更复杂。它涉及 note、nullifier、零知识[zero-knowledge]证明[proof]和签名[signature]。硬件钱包的内存和算力有限，因此不应承担所有工作。冷签名根据需要信任的部分来划分工作：

| 步骤 | 工作内容 | 运行位置 |
|---|---|---|
| 构造 | 选择要花费的 note，设置输入、输出和手续费[fee]，推导 nullifier | 配套钱包 |
| 证明 | 生成零知识证明（用于 Orchard 和 Ironwood 的 Halo 2；用于 Sapling 的 Groth16） | 配套钱包 |
| 签名 | 生成授权花费的签名 | 硬件钱包 |

生成证明和签名是两回事。证明表明交易遵循协议规则。签名表明所有者批准了这笔特定转账。生成证明的开销很大，而且不需要秘密权限。签名成本低，但需要花费密钥，所以应在设备上完成。

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## 密钥：配套钱包能持有什么，不能持有什么

每个屏蔽 pool 的密钥都从一个根密钥派生为一棵树。花费权限和查看能力是两个独立分支，而且派生只能单向进行：无法将 viewing key 反向转换为花费密钥。

- **花费密钥。** 授权花费。在冷签名过程中，它始终留在硬件钱包内，不会导出。
- **完整 viewing key（以统一 Full Viewing Key（UFVK）的形式共享）。** 从花费密钥派生而来。它让软件能够检测和解密钱包的屏蔽活动（包括转出支付），并计算余额。它不能授权花费。
- **多样化地址。** 多个不可关联的地址可以共用一个 viewing key，因此生成更多地址不会增加扫描工作量。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Key derivation in Sapling and Orchard: a spending key branches into a spend-authorizing key and a full viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash 已在协议层面将两者分开，因此硬件钱包制造商可以基于现有结构进行构建，而不必另行发明一套机制。

> **隐私[privacy]注意事项。** 持有 UFVK 的配套钱包无法窃取你的资金，但可以查看你的所有屏蔽活动。它拥有查看权限，而不只是能看到"公开信息"。请安装你信任的配套软件。

## 密钥隔离

密钥隔离意味着能够授权花费的密钥绝不会离开硬件钱包。如果运行配套钱包的电脑或手机遭到入侵，攻击者可能监视你的操作，或在未签名交易获得签名之前篡改它，但无法从设备中提取花费密钥。因此，设备必须向你显示它即将签署的内容，并自行验证，而不是对配套钱包发送的任何内容照单全签。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Key isolation: the companion wallet prepares the transaction, and only the hardware wallet can sign it" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT：交接格式

PCZT 代表部分创建的 Zcash 交易。它是一种标准容器，用于在构建交易的参与者之间传递交易，这样，性能强大的计算机就可以组装并证明交易，而资源受限的设备只需检查并签名。

| # | 角色 | 工作内容 |
|---|---|---|
| 1 | 创建者 | 使用交易版本、共识分支 ID 和 pool 标志等全局数据启动 PCZT |
| 2 | 构造者 | 在透明、Sapling、Orchard 或 Ironwood pool 中添加预定的输入和输出 |
| 3 | IO 定稿者 | 声明输入和输出已完整，计算绑定签名数据，并在需要时对虚拟花费进行签名 |
| 4 | 更新者 | 添加供后续角色使用的上下文，例如 viewing key、锚点和 Merkle witness |
| 5 | 证明者和签名者 | 生成证明和签名。在当前 PCZT 版本中，这两个角色相互独立，可以按顺序或并行运行 |
| 6 | 合并者 | 在不同设备处理同一笔交易时合并 PCZT |
| 7 | 花费定稿者和提取者 | 检查所需内容是否齐全，移除中间数据，并生成可供广播的最终交易 |

签名者不能接收任意数据块就直接签名。它需要足够的数据来确认待签内容与用户打算批准的内容一致，例如金额和收款地址，同时还必须严格控制内存和固件大小。将生成证明的工作委托出去，也意味着证明者能够看到 note 的金额、收款方和 commitment，但它始终无法获得花费权限。

有两项提案从不同方面着手解决同一限制：一项是为开源硬件钱包开发恒定时间证明流水线的研究拨款（[Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)）；另一项是拟议中的 [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381)，这是一个开源的隔离网络签名器，可通过隔离网络传递 PCZT。两者都只是提案，并非已发布的产品。

2026 年 6 月，关于建立共享 PCZT 互操作性测试套件的提案未获 Zcash Community Grants 拨款，因此目前各实现之间还没有通用测试套件（[forum thread](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)）。

## Ledger

Ledger 设备配有 Secure Element，可将密钥材料与主机隔离。Ledger 设备需要为每种货币安装一个应用，而 Zcash 曾有两个此类应用。

**旧版应用：Zondax "Zcash Shielded"。** 该应用由第三方开发者 Zondax 构建，可与 Zkool 等配套钱包配合使用。Ledger 宣布将于 2026 年 11 月 5 日停止提供该应用，并告知用户应在此之前转移资金。请查看 Ledger 的支持页面，了解当前状态。

**原生支持：Ledger Wallet Desktop。** 自 2026 年 9 月起，Ledger Wallet Desktop 可直接支持屏蔽 Zcash，每笔转账都须在 Ledger 设备上批准。它仅支持存放在 Ironwood 中的 ZEC。它不会显示或管理 Orchard 或 Sapling 资金。根据原页面，该功能需要 Ledger Wallet Desktop 4.21 或更新版本，以及 Zcash 设备应用 3.9.4 或更新版本，并支持私密转私密转账、屏蔽、解除屏蔽和备忘录[memo]。ZEC 屏蔽功能尚未在 Ledger 的移动应用中推出。

**哪些内容会离开设备。** Ledger Zcash 应用可以导出 viewing key，可以是 UFVK，也可以是 Orchard FVK。它没有任何导出花费密钥的功能。电脑会存储 UFVK，以同步并追踪余额。设备生成花费授权签名，主机只会收到该签名。证明生成、绑定签名和最终组装都由主机处理。

**账户兼容性。** 旧版应用为屏蔽账户使用了不同的派生方案，因此其 Sapling 账户无法直接通过新应用重新生成。这就是旧版应用退役会影响使用过它的用户的原因。

**Zkool。** Zkool 是 Ywallet 的继任者；后者已停止接收更新，并依赖 Zondax 应用与 Ledger 设备通信。我能查阅到的资料没有说明旧版应用停用后，Zkool 将如何连接 Ledger 设备。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone and Hito: what the companion receives and what stays on the device" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone 是一款隔离网络硬件钱包：它只通过 QR 码与配套钱包交换数据，在签名过程中绝不会使用线缆或无线连接。

将 Keystone 连接到 Zodl（原名为 Zashi）等配套钱包时，UFVK 会从 Keystone 传输到应用。应用会用它查找收到的屏蔽交易、计算余额并读取屏蔽活动。种子和花费密钥会留在 Keystone 中；任何离开设备的信息都不足以转移资金。这就是这种配对方式被称为屏蔽冷存储的原因。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone sends its viewing key to the companion app as a QR code" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

要进行花费时，配套钱包会构建交易并显示未签名的 QR 码。Keystone 会扫描并解析该 QR 码，在屏幕上显示详细信息供你核对，然后签名，并将签名后的结果以 QR 码形式返回，让应用广播。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystone spending flow: unsigned QR to the device, signed QR back to the app" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

对于 Ironwood，Keystone 的迁移指南要求 Keystone 3 Pro 使用 3.0.2 或更新版本的固件；这是 Cypherpunk 固件。一旦切换到该固件，就无法再切回 Multi-Coin 或 Bitcoin-Only 固件。固件 3.0.2 为 Zcash 增加了批量 PCZT 签名。指南将 Zodl 3.9.0 或更新版本、Vizor 0.0.39 或更新版本，以及 Noir 列为配套钱包，并说明 Orchard 资金不会过期，也没有迁移截止日期。请参阅 Keystone 的 [Ironwood 迁移指南](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)。

## Hito

Hito 采用类似的模式，但自带 Android 钱包。在设置硬件账户时，应用会收到 UFVK、统一地址、ZIP-32 种子指纹和网络信息。种子指纹只用于识别不同账户，不具备花费能力。应用永远不会收到种子或花费密钥。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hito onboarding: the Android app receives the viewing key, address, seed fingerprint and network" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

根据 Hito 发布的开发里程碑，创建未签名 PCZT、导出、离线签名，再将签名后的 PCZT 导入的工作流程已可运行，并支持通过 Bluetooth 传输，以及以 BBQr QR 码形式导出签名后的 PCZT。本页面上次审阅时，稳定版固件和更广泛的发布仍在开发中。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hito signing flow: the app creates the PCZT, Hito signs offline, the app imports the signed PCZT" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ironwood 对签名者带来的变化

Ironwood（NU6.3）于 2026 年 7 月 28 日在区块[block] 3,428,143 激活。这是一个基于 Orchard 协议构建的新屏蔽 pool，拥有自己的 commitment 树、nullifier 集合和值 pool。Orchard 变为仅可花费，因此新的屏蔽资金会进入 Ironwood。有关原因，请参阅 [Ironwood](/zcash-tech/ironwood)。

这对硬件钱包意味着：

- **Viewing key 仍然有效。** [ZIP 326](https://zips.z.cash/zip-0326) 将接收方及其传入 viewing key 限定在 Orchard 协议，而不是某个特定 pool，因此同一个密钥可以解密 Orchard 和 Ironwood 中的 note。钱包和设备仍须更新，才能处理新的 pool。
- **新的 PCZT 版本。** 根据原页面，Ironwood 添加了带独立 Ironwood bundle 的 PCZT v2、版本 6 交易和新的 sighash。在该 sighash 中，Orchard 和 Ironwood 锚点会被排除，因此设备必须自行重新计算 sighash，而不能相信配套钱包所声称要批准的内容。隔离模型没有变化：设备仍然只返回花费授权签名。
- **迁移意味着需要多次签名。** 跨 pool 转移的金额是公开的，因此钱包可以随着时间推移将迁移拆分为多笔交易。这就是批量 PCZT 签名对硬件钱包很重要的原因。Keystone 的指南介绍了 Zodl 的"Migrate with Privacy"选项，该选项会将余额拆分为标准金额，并错开广播时间；指南还指出，在一笔交易中迁移全部余额会暴露总金额。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="How hardware wallet support moved from Sapling to Orchard to Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## 常见问题

<FaqItem q="Can the companion wallet spend my funds?">

不能。它持有 viewing key，可以查看活动，但无法生成花费授权签名。只有硬件钱包可以。

</FaqItem>

<FaqItem q="Can the companion wallet see my balance and transactions?">

可以。UFVK 会暴露其涵盖的 pool 中的所有屏蔽活动，包括转出支付。冷签名保护的是你的资金，而不是防止配套应用窥探你的隐私。

</FaqItem>

<FaqItem q="What if my computer has malware?">

攻击者可能监视你的操作，或篡改未签名交易。设备屏幕是你的保护措施：请在屏幕上核对金额和收款方，因为设备会自行验证并签名。

</FaqItem>

<FaqItem q="Why can't the hardware wallet do everything?">

生成屏蔽证明所需的内存和算力超出了签名设备的能力。生成证明不需要秘密权限，因此由配套钱包完成，设备只负责签名。

</FaqItem>

<FaqItem q="Do I need to do anything about the Ledger app change?">

如果你使用过旧版 Zondax "Zcash Shielded" 应用，Ledger 表示将于 2026 年 11 月 5 日停止提供该应用，并建议用户在此之前转移资金。Ledger Wallet Desktop 仅支持 Ironwood ZEC，因此在转移 Sapling 或 Orchard 资金之前，请查看 Ledger 的支持页面。

</FaqItem>

## 资源

- [Keystone：Zcash Ironwood 迁移指南](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger：如何在 Ledger Wallet Desktop 中使用你的私密 ZEC 余额](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Ledger 和 Zcash 的前进之路（论坛）](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood：更新后的钱包和库（论坛）](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito 硬件钱包拨款申请（论坛）](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## 相关页面

- [查看密钥](/zcash-tech/viewing-keys) - 了解 viewing key 能做什么、不能做什么
- [Ironwood](/zcash-tech/ironwood) - 其采用情况改变了硬件钱包支持的 pool
- [Halo](/zcash-tech/halo) - Orchard 和 Ironwood 背后的证明系统
- [Zcash 钱包同步](/zcash-tech/zcash-wallet-syncing) - 了解配套钱包如何找到你的 note
