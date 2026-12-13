<a href="https://github.com/ZecHub/zechub/edit/main/site/Privacy_Tools/Nym_Zcash_Anonymity.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>


# Nym Mixnet 为 Zcash 提供匿名性

Zcash 屏蔽池（shielded pools）会在链上隐藏金额、发送方和接收方，但不会隐藏钱包（wallet）与轻钱包服务器之间的网络路径。Nym 的 mixnet 增添了这层缺失的网络保护。根据 Nym 的公告，该集成已在生产环境中的钱包上线（Zingo、Zkool）。

> **来源：**[How Nym 为 Zcash 钱包增添匿名性](https://nym.com/blog/zcash-mixnet-anonymity)（Nym，2026 年 10 月 13 日）。

## 受到保护的内容

Nym 会将交易（transaction）数据包（通常包含 7–15 KB 的支出数据和 ZK 证明（proof））拆分为 Sphinx 数据包，并通过 mixnet 路由。这将：

- 对轻钱包服务器隐藏发送方的 IP 地址
- 将流量与其他 Nym 流量混合
- 在默认设置下提供约 17 比特的熵，据称匿名集超过 100,000 名用户

Zingo v7 中的支付（payment）和价格请求默认采用此路径。

## 未受到保护的内容

链同步、nullifier 查询、交易获取和内存池流量目前使用常规索引器连接。混合数据包之外的设备级或应用级元数据也不在 Nym 的保护范围内。

如果你的威胁模型要求隐藏同步流量，请将原生 mixnet 钱包与系统级 NymVPN 配合使用。请参阅 [Nym VPN](/guides/nym-vpn)。

## 钱包

| 钱包 | 状态 | 备注 |
| --- | --- | --- |
| Zingo v7 | 已上线，默认启用 | `makers run-cli` 集成了 `nym-proxy`。会话离线启动；`--online`、`--remember-online` 或 `--server` 会授予同意。 |
| Zkool | 已上线 | 原生 mixnet 集成。 |
| 其他 | 通过 NymVPN | 通过系统级 Mixnet 模式路由钱包流量。 |

钱包级路径的设置详情请参阅 [通过 Zcash Mixnet 路由钱包流量Nym](/guides/nym-mixnet-wallet-setup)。

## 速度权衡

| 路由 | 相对延迟 | 混合 | 备注 |
| --- | --- | --- | --- |
| 明网 | 1× | 无 | 基准 |
| Tor | 约 3.7× | 无（FIFO 流） | 全局攻击者仍可关联流量 |
| Nym mixnet | 约 12.5×（每次广播约 3.4 秒） | 有 | 最慢，但保护最强 |

扩大共享的 Nym 用户群，比增加额外延迟更能有效提高匿名性。

## 应用层卫生：nym-swizzle-zcash

仅有网络层保护还不够。即使使用完美的 mixnet 或 VPN，轻钱包服务器仍可通过观察应用层模式关联会话：

- 恢复点串联：客户端总是从恰好 `previous end + 1` 的位置恢复同步，因此服务器仅凭区块（block）高度就能串联会话。
- 先同步后发送：钱包在广播前立即同步，使服务器能够将交易归因于之前的同步会话。

[`nym-swizzle-zcash`](https://nym.com/docs/developers/swizzle/zcash) crate 实现了一套特定于 Zcash 的卫生策略，用于解决上述两种问题。它将通用的 `nym-swizzle` 基元封装为一套面向链的轻客户端（light client）策略。

### 量化同步范围

请求会扩展到全网统一的网格，网格单元以天为单位。起点向下取整，终点向上取整。范围具有确定性、按升序排列且互不重叠。重组检查会限制在扩展后的范围内，因此不会泄露确切的恢复点。匿名性来自碰撞（许多钱包发出相同边界），而非噪声。

### 解耦广播

交易发送会按照指数分布延迟（平均 144 个区块，约 3 小时；上限 576 个区块，约 12 小时），与 ZIP 318 的转账调度相匹配。延迟超过了典型进程的生命周期，因此调度会持久化保存。只有在触发发送时，才会根据最新链尖构建交易。同步和广播应使用不同的服务器。

该 crate 提供 `BlockSource` 和 `TxBroadcaster` trait，可编译为 `wasm32-unknown-unknown`，且不自带网络栈。完整 API 和示例请参阅 [Nym 文档](https://nym.com/docs/developers/swizzle/zcash)。

## 来源

- [如何 Nym 为 Zcash 钱包](https://nym.com/blog/zcash-mixnet-anonymity) 增添匿名性 — Nym，2026年10月13日
- [nym-swizzle-zcash：轻客户端Zcash卫生策略](https://nym.com/docs/developers/swizzle/zcash) — Nym 文档
- [Zingo + Nym](https://zingolabs.org/zingo/blog/zingo-nym/) — Zingo Labs
- [通过 Zcash 钱包流量经由 Nym Mixnet](/guides/nym-mixnet-wallet-setup) 路由 — ZecHub
- [Nym VPN](/guides/nym-vpn) — ZecHub
