# Zinder 索引器 [Indexer]

Zinder 是由 Zcash Foundation 发布、使用 Rust 编写的自托管 Zcash 索引器。它从 Zebra 或 Zakura 全节点 [full node] 读取一次链 [chain] 数据，存储一份一致的链视图，并同时向多个钱包 [wallet]、应用程序和区块浏览器提供该视图。现有的轻钱包可以通过兼容 lightwalletd 的适配器连接它。2026 年 12 月 1 日，Zcash Foundation 推出了公开的主网和测试网端点，让钱包和应用程序无需自行托管即可连接 Zinder。

> **Zinder 仍处于 Alpha 阶段。** 其 README 明确指出，原生 API、lightwalletd 兼容接口、存储布局和部署架构都会变化，带标签的版本也不代表稳定。请固定使用确切版本，并做好升级时出现不兼容变更的准备。

## 要点速览

* **Zebra** 或 **Zakura** 验证链。**Zinder** 为节点已有的数据建立索引，并向客户端提供这些数据。
* 有 2 种接入方式：Zinder 自有的 `WalletQuery` gRPC API，以及一个使用 lightwalletd 的 `CompactTxStreamer` 协议的独立适配器。因此，为 lightwalletd 构建的钱包无需修改代码即可连接它。
* 每次读取都固定在同一个链状态（即“纪元”）上，因此一次同步批次不会混用来自 2 个相互竞争的链尖端的数据。密钥和屏蔽 [shielded] 扫描仍由钱包负责。
* 它适合由一个运营者运行一个节点，为多个使用方提供服务。公开端点需要置于你自己的 TLS、身份验证和速率限制之后。基金会也为 lightwalletd 协议和原生 API 运行公开的 TLS 端点。
* 版本发布很快（2026 年 11 月 10 日至 14 日之间从 0.7.0 升至 0.12.0），其中多个版本包含不兼容变更。每次升级前都要阅读变更日志。
* 在基金会的主网基准测试中，Zinder 的并发恢复吞吐量约为 Go lightwalletd 的 8 倍，并在 42 分钟内建成索引（速度约为 Go lightwalletd 的 6 倍）。

## Zinder 的定位

轻钱包不会直接与全节点通信。它们向索引器请求紧凑区块 [block]、树状态和交易 [transaction] 数据（参见 [轻钱包节点](/zcash-tech/lightwallet-nodes)）。Zcash 生态系统现在有多个能够完成这项工作的索引器：

| 索引器 | 语言 | 维护者 | 连接对象 | 备注 |
|:--|:--|:--|:--|:--|
| lightwalletd | Go | ECC / Zcash 社区 | Zebra 或 zcashd | 最初的轻钱包服务器 |
| [Zaino](/zcash-tech/zaino) | Rust | Zingo Labs | Zebra 或 zcashd | Z3 技术栈中的可选索引器配置 |
| [Ztreamer](https://github.com/zcashlabs/ztreamer) | Rust | zcashlabs | 内嵌的 Zakura 节点 | 参见 [Zaino 与 Ztreamer 的基准测试](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer) |
| **Zinder** | Rust | Zcash Foundation | Zebra 7.1.0 或 Zakura 1.9.0（归档节点） | Alpha 阶段。提供原生 API、lightwalletd 适配器和可选的区块浏览器读取功能。公开端点已上线。 |

Zinder 的文档直截了当地说明了它适用的场景：当链访问需要独立于某个钱包进程长期运行、服务多个独立使用方，或与任何一个钱包的代码保持分离时，它最能发挥优势。对于单个紧密集成的钱包，内嵌索引器可能更简单；如果使用方只需要节点本身已有的数据，也可以直接使用 Zebra 的 RPC。

## 架构

Zinder 采用核心加插件的架构。核心从节点读取一次链数据，构建规范索引，并在新区块到达时维持索引的正确性，包括处理链重组。与钱包、区块浏览器或其他应用程序通信的组件都是读取同一索引的插件：lightwalletd 插件使用 `CompactTxStreamer` 协议，原生 `WalletQuery` API 提供更丰富的功能，可选的区块浏览器 / CipherScan 插件提供其他接口。任意数量的插件都可以共享同一个索引。

Zinder 将工作拆分为多个进程，每个进程只负责一项任务：

| 运行组件 | 职责 |
|:--|:--|
| `zinder-ingest` | 规范链存储（RocksDB）的唯一写入方。跟踪节点、处理链重组，并维护实时交易池状态 |
| `zinder-projector` | 钱包存储的唯一写入方。构建并持续更新面向钱包的链视图 |
| `zinder-query` | 提供原生 `WalletQuery` gRPC API |
| `zinder-compat-lightwalletd` | 基于同一份数据提供 lightwalletd 的 `CompactTxStreamer` API |

可选的区块浏览器服务层（`zinder-explorer` 与 `ExplorerQuery`）提供区块摘要、交易详情、交易池视图和搜索功能；另一个可选适配器提供 CipherScan 区块浏览器的 REST 和 WebSocket API。两者都不包含在发布的镜像中。

每个运行组件都暴露 `/healthz`、`/readyz` 和 `/metrics`。只有当读取组件持有的链存储和钱包存储副本指向完全相同的链状态时，它们才会报告就绪。

浏览器钱包可以直接连接：每个 gRPC API 默认接受 gRPC-Web 请求，设置 `cors_origins` 后即可为浏览器提供服务。节点停机期间，索引器仍可回答基于已存储数据的查询，并支持在经过认证的节点之间切换数据摄取和广播。首次使用归档节点完成构建后，它可以改为跟踪裁剪节点；使用完整区块保留模式构建的存储仍能提供全部历史数据。

## 连接方式

### 基金会公开端点

Zcash Foundation 运行公开的 TLS 端点，无需部署即可使用：

| 你正在构建的产品 | 主网 | 测试网 |
|:--|:--|:--|
| 使用 lightwalletd 协议的钱包 | https://lwd.zfnd.org:443 | https://testnet.lwd.zfnd.org:443 |
| 使用 Zinder 原生 API 的应用程序 | https://zinder.zfnd.org:443 | https://testnet.zinder.zfnd.org:443 |

如果你的钱包允许选择服务器，输入 lightwalletd URL，之后照常使用即可。

* **现有轻钱包**可以保留其 lightwalletd 集成，并将其指向 `zinder-compat-lightwalletd`。Zinder 的文档将协议兼容性与支持状态分开：只有某款钱包的当前版本通过端到端认证，才会将它列为受支持的钱包。0.10.0 版修复了 `GetLightdInfo` 协议版本字段，使 Zingo 能够同步。
* **原生客户端**调用 `zinder-query`，获取固定在特定链状态上的读取结果、紧凑区块、链与交易池事件流，以及带有明确拒绝原因类型的广播结果。
* **Rust 应用程序**使用 `zinder-client` crate。这个优先使用远程连接的 SDK 无需链接存储技术栈，即可连接 `zinder-query`。
* **区块浏览器和后端**将钱包读取功能与可选的 `ExplorerQuery` 服务层结合使用。

## 运行方式

上游快速入门指南先通过 [Z3 技术栈](/zcash-tech/z3-stack) 启动节点，然后从 Zinder 的检出目录使用 Docker Compose 启动 Zinder：

```bash
# In the Z3 checkout
Z3_NETWORK=testnet docker compose up -d

# In the Zinder checkout
docker compose --env-file deploy/.env.testnet \
  -f deploy/docker-compose.yml up -d --build
```

主网及 Zakura 节点的环境变量文件（`deploy/.env.zakura-mainnet`、`deploy/.env.zakura-testnet`）位于同一目录。从 0.11.0 版开始，Compose 文件不再默认使用 Z3：环境变量文件必须指定节点的网络、cookie 卷和 RPC 地址 [address]。

默认主机端口（测试网端口在对应主网端口上加 10000）：

| 服务 | 主网 | 测试网 |
|:--|:--|:--|
| 原生 `WalletQuery` gRPC | 9102 | 19102 |
| 兼容 lightwalletd 的 gRPC | 9067 | 19067 |
| 就绪状态：摄取 / 投影 / 查询 / 兼容接口 | 9105 / 9110 / 9106 / 9107 | 19105 / 19110 / 19106 / 19107 |

两个钱包服务端口都绑定到本机回环地址。使用以下命令检查：

```bash
grpcurl -plaintext -d '{}' 127.0.0.1:19102 zinder.v1.wallet.WalletQuery/ServerInfo
grpcurl -plaintext -d '{}' 127.0.0.1:19067 cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLightdInfo
```

其他部署方式：

* **`ghcr.io/zcashfoundation/` 上的发布镜像**：包括 4 个运行组件，以及 `zinder-wallet-serving`（在一个容器中运行摄取、投影和原生查询，适用于一个卷只能挂载到一个容器的主机；不含 lightwalletd 适配器）和 `zinder-canonical-runtime`（仅运行摄取）。
* **Linux 二进制文件**：提供适用于 x86-64（需要 x86-64-v3 CPU）和 AArch64 的版本，要求 glibc 2.34 或更新版本。Debian 12 是经过认证的基准环境。每个版本都附带 SBOM 和已签名的 SLSA 来源证明。

### 节点必须提供的条件

* 一个**归档节点**。从 0.11.0 版开始，`zinder-ingest` 会拒绝连接裁剪节点并停止启动。首次构建完成后，Zinder 可以跟踪裁剪节点；只有使用完整区块保留模式构建的存储，才能提供节点后来裁剪掉的交易主体。
* Zebra **7.1.0** 或 Zakura **1.9.0**。发布流程对这 2 个节点版本进行了认证。
* 对于 `zinder-wallet-serving` 镜像，节点必须提供**索引器 gRPC 端点**（`ZINDER_NODE__INDEXER_GRPC_ADDR`，Zebra 的 `indexer_listen_addr`；主网端口为 8155）。如果 Zakura 索引器使用非回环地址，则必须启用双向 TLS；Zinder 从 0.11.0 版开始支持该功能。
* 支持节点故障切换：节点停机期间，索引器仍可回答基于已存储数据的查询，并可在经过认证的节点之间切换数据摄取和广播。

### 主网资源需求

根据钱包服务运行手册：

* 至少需要 **8 GB 内存**。实测峰值：摄取约 2.6 GiB、构建期间投影约 2.7 GiB、查询最高约 1.4 GiB。
* 构建主网钱包存储时，卷上应保留约 **130 GB 可用空间**。
* 一次从创世区块开始的主网构建实测耗时：链存储约 **4 小时**（暂存空间接近 310 GB），钱包存储**超过 2 小时**。随附的构建时限只适合测试网：主网至少应分别提高到 24 小时和 12 小时，否则构建会不断重启，永远无法完成。基金会后来的基准测试测得，完整索引可在 42 分钟内建成并开始提供服务。

## 值得了解的版本说明

| 版本 | 日期 | 对运营者的影响 |
|:--|:--|:--|
| 0.7.0 | 2026-11-10 | 默认链重组窗口提高到 1000 个区块，这是 Zebra 7 和 Zakura 最终确认区块的深度。此变更不可逆：较旧版本无法打开提高窗口后的存储 |
| 0.9.0 | 2026-11-12 | 新增 `zinder-wallet-serving` 和 `zinder-canonical-runtime` 镜像 |
| 0.10.0 | 2026-11-13 | **首个能够解码 NU7 区块的版本。** 0.9.0 及更早版本会停在第一个 NU7 区块。原生协议修订版为 8：请一起升级摄取和查询组件，并同步升级原生客户端 |
| 0.11.1 | 2026-11-14 | Zakura 1.8.6 与 Zebra 7.0.0 一同通过认证；支持与节点索引器之间的双向 TLS；拒绝裁剪节点。0.11.0 仅以 crate 形式发布，因此部署时应使用 0.11.1 |
| 0.12.0 | 2026-11-14 | 修复就绪状态和关停问题；加快区块浏览器数据重放速度，并在磁盘剩余空间不足时暂停重放 |

后续版本（约在 2026 年 12 月 1 日主网上线前后）增加了公开端点的就绪状态检查、节点故障切换、浏览器/gRPC-Web 支持，以及基准测试所体现的性能特性。升级前务必阅读变更日志。

## 常见错误

**把它当作生产级软件。** 项目自称处于 Alpha 阶段。用项目自己的话说，本地 Compose 部署显示为绿色，“本身并不等于通过生产环境认证”。

**将它连接到裁剪节点。** 摄取组件会在启动时退出。首次构建请使用归档 Zebra 或 Zakura 节点。

**直接暴露 gRPC 端口。** 两个钱包服务端口绑定到本机回环地址是有原因的。向互联网开放之前，应在你控制的代理中配置 TLS、身份验证、速率限制和配额。如果基金会的公开端点能满足需求，优先使用它们。

**逐个升级运行组件。** 多个版本改变了原生协议修订版或存储格式。请一起升级 Zinder 服务，并在同一次切换中更新原生客户端。

**认为协议兼容就代表某款钱包受到支持。** lightwalletd 适配器使用该协议，但只有在某款钱包的当前版本通过端到端认证后，Zinder 才会声明支持该钱包。

## 相关页面

* [轻钱包节点](/zcash-tech/lightwallet-nodes) — 轻钱包服务器的作用及其能看到的数据
* [Zaino](/zcash-tech/zaino) — Zingo Labs 的 Rust 索引器
* [索引器基准测试：Zaino 与 Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer)
* [Z3 技术栈](/zcash-tech/z3-stack) — Zebra + Zallet，即 Zinder 快速入门指南所用的节点配置
* [Zebra 全节点](/zcash-tech/zebra-full-node) 和 [Zakura 节点](/zcash-tech/zakura-node) — Zinder 认证的 2 种节点

## 从哪里了解更多？

* [Zinder GitHub 代码仓库](https://github.com/ZcashFoundation/zinder)
* [Zinder 发布版本](https://github.com/ZcashFoundation/zinder/releases)和[变更日志](https://github.com/ZcashFoundation/zinder/blob/main/CHANGELOG.md)
* [Zinder 的工作原理](https://github.com/ZcashFoundation/zinder/blob/main/docs/architecture/overview.md)
* [部署 Zinder](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying.md)和[在虚拟机上部署](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying-on-a-vm.md)
* [基金会公告（2026 年 12 月 1 日）](https://zfnd.org/zinder-one-index-for-every-wallet-explorer-and-operator/)
* [公开的性能测试结果](https://perf.zinder.zfnd.org/)

**最后更新：** 2026 年 12 月
