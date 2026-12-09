<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zaino.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zaino索引器

## 简而言之

* **Zebra** 验证 Zcash 链。
* **Zaino** 为 Zebra 的链数据建立索引，并提供面向客户端的 API。
* **Zallet** 是 Z3 技术栈中的钱包组件。在默认的 Z3 配置中，Zallet 直接连接到 Zebra，无需使用独立的 Zaino 服务。
* 当运营者需要兼容 lightwalletd 的 gRPC 端点、JSON-RPC 代理，或为轻钱包、浏览器、水龙头及类似服务提供基础设施时，独立的 Zaino 服务很有用。
* Zaino 在 0.6.0 版本中新增了对 Ironwood（NU6.3）的支持。其发行说明中没有提及 NU7，因此运行前请查看最新版本。

## 核心说明

Zaino 是一个用于 Zcash blockchain 的 Rust 索引器。它从 Zebra 全节点读取链数据，并提供钱包、浏览器、水龙头及其他服务所需的数据，而不必让 Zebra 承担为每个客户端建立索引的工作。

### Zaino 的功能

Zaino 位于 Zebra 与客户端软件之间。Zebra 是共识节点：它下载、验证并跟随 Zcash blockchain。Zaino 使用 Zebra 作为链数据来源，然后整理出索引视图，供客户端应用高效查询。

这种分工让各组件的职责一目了然：

| 组件 | 作用 |
|:--|:--|
| Zebra | 全节点和验证者 |
| Zaino | 索引器和面向客户端的 API 服务 |
| Zallet | 钱包服务 |
| lightwalletd | 较早期的轻钱包服务器，Zaino 旨在取代或补充它 |

Zaino 为轻客户端、全客户端或钱包，以及区块浏览器提供功能。它可访问已最终确定的链、尚未最终确定的最佳链，以及由 Zebra 持有的内存池数据。

### 它在当前 Zcash Stack 中的定位

当前的 Z3 技术栈以 Zebra、Zallet 和可选的 Zaino 为基础。

在默认的 Z3 部署中，Zebra 和 Zallet 会一起运行。Zallet 集成了 Zaino 的索引器库，并连接到 Zebra 的 JSON-RPC，因此，只运行本地钱包技术栈的运营者无需部署独立的 Zaino 服务。请参阅 [Z3 技术栈](/zcash-tech/z3-stack) 和 [Zallet](/zcash-tech/zallet)。

当运营者希望为外部客户端提供服务时，可以添加 Zaino。在 Z3 中，它通过 `indexer` Compose 配置文件运行，并提供：

* 兼容 lightwalletd 的 gRPC 端点，供轻钱包客户端使用
* JSON-RPC 代理，供浏览器、水龙头和服务后端使用
* 与 Zebra 链状态分离的索引器数据库

因此，对于钱包后端、公共基础设施运营者、浏览器、水龙头，以及正在测试需要索引 Zcash 链数据的服务的开发者来说，Zaino 尤其值得关注。

### 发行状态

Zaino 团队会在 [Zcash 社区论坛](https://forum.zcashcommunity.com/t/zainod-release-announcements/55845) 发布版本公告。以下公告与网络升级相关：

| 版本 | 日期 | 相关变更 |
|---|---|---|
| 0.4.0 | 2026 年 6 月 18 日 | 宣布支持 NU6.2，并实现与 lightwalletd 完全一致 |
| 0.6.0 | 2026 年 7 月 13 日 | 完整支持 Ironwood（NU6.3），基于 Zebra 6.0.0 构建。运营者必须在区块 3,428,143 之前升级 |
| 0.8.0 | 2026 年 8 月 14 日 | 升级内存池并缓解漏洞 |

这些公告都没有提及 NU7。在网络升级期间运行 Zaino 前，请先查看 GitHub 上的最新版本。

## Zaino 与 lightwalletd

[lightwalletd](/zcash-tech/lightwallet-nodes) 是最初的轻钱包服务器。Zaino 是基于 Rust 的后继方案，用于承担这一角色。它的目标是尽可能提供兼容的 API，让钱包和服务能够逐步迁移，而不必一次性全面重写。

这并不意味着每个 lightwalletd 部署都已迁移到 Zaino。运营者应将 Zaino 视为当前 Zebra 技术栈的一部分，并在决定运行什么服务前，查看最新的项目文档、发行版本和服务仪表板。

## 视觉化说明 / 类比

把 Zcash blockchain 想象成一座存放着大量账本页的档案馆。

Zebra 是档案管理员。它接收每一张新页面，检查页面是否符合规则，然后将其归档到正确的位置。

Zaino 是档案馆前的咨询台。它读取 Zebra 归档的内容，建立目录以便快速查找，并迅速回答访客的问题。轻钱包、浏览器和水龙头会到咨询台询问诸如“这个区块里有什么？”或“哪些交易正在等待进入内存池？”之类的问题。咨询台从不判断哪些页面是真的，这项工作由档案管理员负责。

在默认的 Z3 配置中，Zallet 在同一栋楼里工作，可以直接找到档案管理员，因此不需要咨询台。

### 展示 Zaino 工作方式的一些示意图

#### Zaino 内部架构

![Zaino Internal Architecture](/content-images/image-2025-01-02-190143429-3f3cc78fa5.webp)

#### Zaino 实时服务架构

![Zebra Live Service Architecture](/content-images/image-2025-01-02-190349017-892cb409ea.webp)

#### Zaino 系统架构

![Zaino System Architecture](/content-images/image-2025-01-02-190448037-1e4e675ccb.webp)

## 深入了解

### 运营者须知

最简单且权威的部署方式是使用 Z3 仓库。Z3 将 Zaino 作为可选服务：

```bash
docker compose --env-file .env.<network> --profile indexer up -d
```

先按常规方式完成 Z3 配置，并等待 Zebra 在主网或测试网上完成同步，再启动依赖服务。

Zaino 提供两类网络服务。gRPC 服务是面向轻钱包的 API。JSON-RPC 服务适用于环回接口或可信的专用网络，除非有外部层提供保护。不要将未经身份验证或未加密的 JSON-RPC 端点暴露到公共互联网。

## 常见错误

**将 Zaino 当作全节点。** Zaino 不是验证者。Zebra 验证链；Zaino 为 Zebra 的数据建立索引。

**认为每个 Z3 部署都需要独立的 Zaino。** 在默认的 Z3 技术栈中，Zallet 可以直接连接到 Zebra。只有在需要为外部客户端提供独立索引器服务时，才启动 Zaino。

**把计划中的功能说成已部署功能。** Zaino README 将 gRPC 和 JSON-RPC 支持列为其目标范围。描述某项功能已可用前，请先查看当前的发行说明和文档。

**不谨慎地暴露 JSON-RPC。** Zaino 的 JSON-RPC 接口适用于环回接口或可信的专用网络，除非受到其他层的保护。

## 相关页面

- [轻钱包节点](/zcash-tech/lightwallet-nodes)：轻钱包连接的服务器，lightwalletd 和 Zaino，以及如何在它们之间切换。
- [Zinder](/zcash-tech/zinder)，来自 Zcash Foundation 的另一个 Rust 索引器（alpha 版）
- [Zebra 全节点](/zcash-tech/zebra-full-node)：Zaino 读取链数据的节点。
- [Zallet](/zcash-tech/zallet)：Z3 技术栈中的全节点钱包。
- [Z3 技术栈](/zcash-tech/z3-stack)：将 Zebra、Zallet 和可选的 Zaino 索引器打包在一起。
- [索引器基准测试：Zaino 与 Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer)：对两种轻钱包索引器进行的可复现比较。
- [全节点](/zcash-tech/full-nodes)：Zcash 全节点软件概览。
- [Zcash 钱包同步](/zcash-tech/zcash-wallet-syncing)：为什么屏蔽钱包需要同步流程。

### 资源

* [Zaino GitHub 仓库](https://github.com/zingolabs/zaino)
* [Zaino 发行版本](https://github.com/zingolabs/zaino/releases)
* [Zaino 生成的文档](https://zingolabs.github.io/zaino/)
* [Z3 部署仓库](https://github.com/ZcashFoundation/z3)
* [Zebra 文档](https://zebra.zfnd.org/)
* [Zaino 拨款和项目讨论](https://forum.zcashcommunity.com/t/zingo-labs-accelerates-zcashd-deprecation-with-zaino/48545)

**最后更新：** 2026 年 11 月
