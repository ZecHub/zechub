<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Thus Spoke Zakura (THS) — 本地 Regtest 开发

Thus Spoke Zakura (`ths`) 是一个一次性 Zcash **Regtest** 环境，可运行 Zakura、lightwalletd 和一个由钱包支持的仪表板。这是在自己的机器上测试钱包、应用和协议行为（包括 NU7）最快捷的方式。

**v0.5.0**（2026 年 11 月 25 日）将原生运行时设为默认选项，并新增灵活的挖矿控制、可配置的 NU7 激活高度、新 CLI 工具以及 Node.js 测试集成。

> **警告**：仅限 Regtest。测试币没有价值，开发密钥是公开的。切勿向此环境生成的地址发送真实资金。

---

## 快速开始

在 macOS 12+ 或使用 glibc 2.35+ 的 Linux 上（Intel 或 ARM）：

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

启动可能需要几分钟。当 `ths` 显示实例已就绪时，它会打开仪表板。使用期间请保持终端打开。

账户 1 初始有 5 Ironwood ZEC。使用仪表板或 CLI 为其他账户注资并发送支付。

---

## 挖矿控制

v0.5.0 新增了几种控制区块生成的方式：

| 模式 | 命令 | 用例 |
|------|---------|----------|
| 手动 | 默认或 `--no-auto-mine` | 精确控制区块生成时间 |
| 固定间隔 | `ths start --block-time <SECONDS>` | 模拟稳定的区块间隔 |
| 由内存池触发 | `ths start --mine-on-mempool` | 交易一出现就立即挖矿 |
| 禁用自动挖矿 | `--no-auto-mine` | 完全手动控制 |

10 秒区块间隔的示例：

```bash
ths start --block-time 10
```

---

## 可配置的 NU7 激活

你可以选择 NU7 激活时的区块高度：

```bash
ths start --nu7-height 100
```

所选高度会显示在仪表板的 Network 页面上。这有助于在私有链上测试 NU7 激活前后的钱包和协议行为。

---

## RPC 查询

直接查询 Zakura 节点：

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json`（或 `--env`）会打印运行中实例的本地 API、Zakura RPC 和 lightwalletd 地址。

---

## 其他实用 CLI 命令

- `ths completions` — 生成 shell 补全脚本
- `ths wallet send --to-address <ADDRESS>` — 向外部地址发送交易
- `ths wallet quote` — 获取支付报价
- `ths reorg --depth 3` / `ths rollback --depth 3` — 测试链重组

---

## Node.js 测试

`@zcashlabs/thsjs` 软件包（可从源码获取）可让你在 Node.js 测试中启动和停止隔离的 THS 网络。这适用于需要干净 Regtest 链的自动化集成测试。

用法详情请参阅代码仓库：[github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)。

---

## Docker 替代方案

原生运行时是 v0.5.0 的默认选项。若要改用 Docker：

```bash
ths start --docker
```

---

## 相关内容

- [Zakura 节点](/zcash-tech/zakura-node)
- [Thus Spoke Zakura 在 Akash](/guides/thus-spoke-zakura-akash) 上（云端部署）
- [Zcash 节点 RPC 与索引](/guides/zcash-node-rpc-and-indexing)
- 官方书籍和文档：[github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- 网站：[ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
