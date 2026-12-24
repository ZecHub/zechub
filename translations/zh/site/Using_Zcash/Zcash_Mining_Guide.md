<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Zcash 挖矿指南：使用个人硬件加入挖矿池

将你的 Equihash ASIC（或业余爱好者使用的 GPU）连接到 pool，与其他矿工共同分担工作，并获得稳定的 ZEC 收益，而不是等待多年才挖到一个单人区块。

> **延伸阅读**  
> 如需了解一份补充性的隐私导向实地指南，内容涵盖家庭挖矿（包括 240 V 电源和热量再利用）、无需账户 / 无需 KYC 的 pool、屏蔽收益、托管挖矿和算力租赁，请参阅 [minezec.org](https://minezec.org/)。这是一份独立的社区资源。

## TL;DR

* Zcash 使用 [Equihash](/zcash-tech/equihash) 工作量证明。ASIC 主导着网络，因此 GPU 主要供爱好者使用和测试。
* 小型设备很少能通过单独挖矿找到区块。pool 汇集算力，并按比例支付其找到的每个区块的收益。
* 你需要 3 样东西：用于收取收益的 Zcash 钱包地址、挖矿硬件，以及挖矿软件（或 ASIC 内置的仪表板）。
* 如果 pool 支持，请优先使用统一（`u1…`）地址来接收屏蔽收益。若收到透明收益，请尽快将其屏蔽。
* 各个 pool 在手续费（通常为 0–3%）、支付方式（PPLNS、PPS+、TIDES 等）、最低支付额、屏蔽支持和服务器位置方面有所不同。
* 先检查盈利能力：电价、硬件成本和 ZEC 价格共同决定挖矿是否有收益。
* 进阶方案：运行自己的 Zebra 或 [Zakura](/zcash-tech/zakura-node) 节点，并通过其 `getblocktemplate` RPC 挖矿。

## 核心说明

挖矿是生成新的 Zcash 区块的方式。矿工竞相解答 Equihash 谜题；第一个找到有效解的人会添加下一个区块并获得区块奖励。你贡献的算力越多，获胜的机会就越大，但在当今的网络上，单台家用设备几乎不可能独自获胜。

挖矿 pool 可以解决这个问题。pool 会把较小的工作任务分配给每位矿工，这些任务称为 shares。每个被接受的 share 都能证明你贡献了算力。当 pool 中有人找到区块时，奖励会按 shares 分配；你的余额达到 pool 的最低支付额后，系统就会自动向你付款。

下方将逐步介绍这套方案的 5 个组成部分：

1. 用于接收收益的钱包地址。
2. 硬件：主要是 Equihash ASIC（GPU 仅用于爱好或测试）。
3. 一个 pool（可选择需要账户或无需账户的方案）。
4. 指向 pool 的 stratum 服务器的挖矿软件，用户名使用 `YOUR_ADDRESS.WORKER_NAME`。
5. 监控项目：已接受的 shares、算力、温度和未支付余额。

## 简介

Zcash（ZEC）是一种注重隐私的加密货币，挖矿使用 Equihash 工作量证明算法。挖掘 Zcash 需要使用计算能力来解决复杂的数学问题、验证交易并保障网络安全，以此换取 ZEC 奖励。由于网络难度很高，不建议大多数用户单独挖矿。加入挖矿 pool 是通过与他人汇集算力来稳定获得奖励的最佳方式。

本指南介绍如何使用个人硬件挖掘 Zcash。ASIC 的效率远高于 GPU。请使用例如 [WhatToMine](https://whattomine.com/) 或 [minezec.org calculator](https://minezec.org/calculator/) 之类的工具检查盈利能力，因为电费、硬件价格和 ZEC 价格都会影响结果。挖矿未必对所有人都有利可图；请了解当地法规和能源费率。

### 区块时间和奖励

NU7 激活了 ZIP 218，将目标区块时间从 75 秒缩短至 25 秒（每天 3,456 个区块），并将区块补贴设为 0.52083333 ZEC。每笔补贴中，80% 归矿工所有（约 0.4167 ZEC），12% 进入由 coinholder 控制的基金，8% 归 Zcash Community Grants。由于区块生成速度提高了 3 倍，每日发行量与 NU7 之前大致相同。减半间隔为 5,040,000 个区块。完整安排请参阅 [Zcash货币政策](/start-here/zcash-monetary-policy)。

对矿工来说，这意味着区块和 pool shares 会更频繁地到来，但每次奖励较少。你预期获得的每日奖励份额仍取决于你的算力相对于整个网络算力的比例。

## 要求

### 硬件

**ASIC 挖矿（推荐）：**

- 兼容 Equihash 的 ASIC，例如 Bitmain Antminer Z15 Pro（约 840 kSol/s，约 2,780 W）或较早的 Z15 系列设备。
- 当前的全尺寸 Equihash ASIC 通常需要专用的 200–240 V 电路（类似烘干机插座）。请为持续负载和规范的电气安装做好规划。
- 这些设备噪音很大（约 75 dB），会产生大量热量。适合放在车库、工作间或室外等专用空间。在较冷的月份，可以将热量用于室内供暖。
- 从信誉良好的来源购买。面向家庭的小型 / 低功耗新设备正在开发中；购买前请核实规格。

**GPU 挖矿（仅供爱好 / 测试）：**

- NVIDIA 或 AMD GPU，至少配备 4 GB VRAM（例如 RTX 3060 或类似型号）。
- 效率远低于 ASIC。多 GPU 设备可以达到一定算力，但在盈利能力上不具竞争力。
- 需要合适的主板、足够的电源和良好的散热。

**通用要求：** 稳定的互联网连接，以及一台用于设置 / 监控的电脑。ASIC 主导着网络。

### 软件

- **操作系统：** Windows 10/11 或 Linux（推荐 Ubuntu，稳定性更好）。
- **挖矿软件：**
  - 对于 ASIC：使用制造商内置的固件 / 仪表板（例如 Bitmain 的网页界面）。
  - 对于 GPU：lolMiner（支持 AMD/NVIDIA）、GMiner 或 miniZ（专注于 NVIDIA）。请从官方 GitHub 代码仓库下载（例如 github.com/Lolliedieb/lolMiner-releases）。
- **钱包：** 用于接收收益的 Zcash 钱包。推荐：
  - 屏蔽 / 统一：ZODL Wallet、Zingo（手机 / 桌面）、Zkool（手机 / 桌面）。
  - 如果 pool 支持，请优先使用统一地址（`u1…`）接收屏蔽收益。
  - 透明（`t1…`）地址更简单，但隐私性较差——请尽快将资金屏蔽。
  - 从 [wallets](/using-zcash/wallets) 下载。请妥善备份你的助记词。

### 其他

- **电力：** 仔细计算成本。一台 Z15 Pro 持续耗电约 2.8 kW。
- **防病毒软件：** 设置期间将其停用，因为它可能会将矿工程序识别为威胁。
- **隐私说明：** 新挖出的币在链上没有购买记录。链下信号（硬件购买记录、电费账单、发往 pool 的 IP 地址）仍可能存在。条件允许时，优先选择无需账户的 pool 和屏蔽收益。

## 加入挖矿池的分步指南

### 第 1 步：设置你的 Zcash 钱包

1. 从 Zcash 官方网站 [wallets](/using-zcash/wallets) 下载并安装钱包。
2. 创建新钱包并妥善备份助记词。
3. 生成一个收款地址。如果 pool 支持屏蔽收益，请优先使用统一（`u1…`）地址。记下该地址。
4. 如果使用透明地址（`t1…`），请仅将其用于挖矿，并尽快将资金屏蔽。

### 第 2 步：准备硬件

**对于 ASIC：**

1. 将 ASIC 连接到合适的 200–240 V 电源电路和以太网。
2. 使用网络扫描器或制造商提供的工具查找其 IP 地址。
3. 访问网页仪表板（默认凭据通常为 root/root——请更改）。

**对于 GPU（仅供爱好）：**

1. 在电脑中安装 GPU 并更新驱动程序（NVIDIA：GeForce Experience；AMD：Radeon Software）。
2. 如果有经验，可进行超频（使用 MSI Afterburner 来保持稳定；可尝试核心频率 +100-200、显存 -500，以提高效率）。

> **警告：** 确保通风良好。挖矿会产生大量热量。请从小规模开始测试。

### 第 3 步：选择并加入挖矿池

挖矿 pool 会分配工作，并根据你贡献的算力共享奖励。选择时应考虑手续费（通常为 0–3%）、支付方式、最低支付额、屏蔽 / 统一地址支持、服务器位置（低延迟）、可靠性，以及是否要求账户或 KYC。

**社区使用的 pool。** 手续费、最低支付额和规则会发生变化——请在各个 pool 的网站上确认：

- **2Miners**（zec.2miners.com）：手续费约 1%，PPLNS（提供单人挖矿选项），无需注册。
- **F2Pool**（zec.f2pool.com）：PPS+ 风格，支持多种币。
- **ViaBTC**（zec.viabtc.com）：提供 PPS+/PPLNS 选项，设有全球服务器。
- **AntPool**（zec.antpool.com）：与 Bitmain 相关，适合 ASIC。
- **Foundry Zcash Pool**（foundrydigital.com/foundry-zcash-pool/）：由 Foundry Digital 提供的专业 Zcash 挖矿 pool。使用 PPLNS 支付方式，提供透明的奖励追踪和企业级支持。最适合机构和大型 ASIC 矿工；需要进行账户验证。
- **Luxor**：成熟的 pool，提供 FPPS 选项。
- **Sovright**（mining.sovright.com）：基于 Stratum V2 构建的 Zcash pool，以公共测试网形式运行。目前尚无真实的 ZEC 支付，因此应将其视为测试设置的方式，而非收益来源。详情请参阅下方专门章节。
- 其他：Kryptex Pool、Sluicey，以及规模较小的无需账户选项。

如需查阅以无需账户 / 无需 KYC 的 pool 为首的隐私导向目录（包括支持屏蔽 coinbase 或 `u1` 支付的选项），请参阅 [minezec.org/pools](https://minezec.org/pools/)。条件允许时，优先选择规模较小的 pool，以支持去中心化。请务必在 pool 自己的网站上核实当前的 stratum 端点、手续费和支付规则。

1. 访问 pool 网站（如果是无需账户的 pool，则记下 stratum 地址）。
2. 如果需要，请创建账户；否则直接使用你的钱包地址。
3. 添加你的 Zcash 钱包地址以接收收益。
4. 记下适用于你所在地区的 pool stratum 服务器和端口。

### 第 4 步：安装并配置挖矿软件

**对于 ASIC（示例：Bitmain Antminer）：**

1. 登录网页仪表板。
2. 前往 Miner Configuration。
3. 添加 pool 详细信息：
   - URL：`stratum+tcp://zec.2miners.com:1010`（或 pool 推荐的端点）
   - 用户名：`YOUR_WALLET_ADDRESS.WORKER_NAME`
   - 密码：`x`（或按 pool 的说明填写）
4. 保存并重启矿机。

**对于 GPU（示例：lolMiner）：**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

将 `YOUR_WALLET_ADDRESS` 替换为你的 ZEC 地址，并设置一个工作器名称。如果有区域服务器可用，请使用区域服务器（例如 `eu.zec.2miners.com:1010`）。

**对于其他软件（例如 GMiner）：**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**测试：** 运行 10–15 分钟；检查控制台中已接受的 shares 和算力。

### 第 5 步：开始挖矿并监控

1. 启动矿工程序：它会连接到 pool 并开始提交 shares。
2. 通过以下方式监控：
   - Pool 仪表板（无需账户的 pool 可通过钱包地址查询）：算力、未支付余额和统计数据。
   - 软件控制台或 ASIC 仪表板：错误、温度（保持在制造商规定的范围内）。
   - 工具：使用 HiveOS 或 SimpleMining OS 远程管理矿机。
3. 支付：达到最低支付额后，大多数 pool 会自动付款（例如 0.05 ZEC）。请查看 pool 规则。

### 监控 Foundry Zcash Pool

对于 Foundry Zcash Pool 用户：

- 通过 Foundry pool 仪表板监控矿机性能。
- 查看：
  - 活跃工作器
  - 上报的算力
  - 已接受的 shares
  - 预计奖励
  - 支付状态

由于 Foundry 使用 PPLNS 奖励模型，挖矿奖励取决于奖励时间窗口内贡献的 shares，而不是仅取决于即时算力。

建议采用以下监控做法：

- 将 ASIC 仪表板显示的算力与 Foundry 上报的算力进行比较。
- 调查被拒绝的 shares、过期的 shares 或连接不稳定问题。
- 保持网络连接稳定，因为停机会减少提交的 shares 和潜在奖励。

## 获取算力的其他方式

- **托管挖矿：** 你拥有设备；托管设施负责供电、散热，通常也负责维修。你仍然可以选择 pool 和收款地址。请参阅 [minezec.org hosted mining](https://minezec.org/hosting/)。
- **算力租赁：** 在市场上租用 Equihash 算力，并将其连接到 pool。无需安置硬件，但成本可能超过收益，而且价格会波动。请参阅 [minezec.org hashrate rental](https://minezec.org/rental/)。

## Sovright：测试网 pool 和中继网络

Sovright（sovright.com）运行一个 Stratum V2 挖矿 pool 和一个独立的区块中继网络。两者用途不同，所以下文将分别介绍。

### 挖矿池（mining.sovright.com）

Sovright 的 pool 运行于公共 Zcash 测试网（NU6、Stratum V2），而非主网。测试网不支付真实的 ZEC。请用它测试矿机配置，而不是用于赚钱。

- 开始挖矿无需账户。将 CPU 或 ASIC Equihash 矿工连接到 pool，即可在实时仪表板上查看你的 shares。
- Sovright 还发布了一个开源 Stratum V2 代理，供希望自行选择区块模板、而不只是使用 pool 任务的矿工使用：

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  将矿机连接到代理，而不是直接连接到 pool：

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  并使用类似 `yourname.rig1` 的工作器名称。

- Sovright 的透明度页面说明其采用屏蔽交易"全部纳入"政策，与一些会过滤掉这类交易的 pool 不同。每个区块都会附带签名证明，可供独立核验该政策。
- 在 mining.sovright.com 创建账户（Google 或通过电子邮件登录），即可追踪自己的工作器，而不是查看示例仪表板数据。

### 中继网络（relay.sovright.com）

Sovright 还在 Zcash 主网上单独运行公共区块中继网络。当 pool 找到区块时，该区块到达网络其余部分的速度决定了它成为孤块的频率；孤块意味着它在传播竞赛中落败，无法获得该区块的奖励。中继网络使用带有前向纠错功能的紧凑区块中继，通过 4 个区域转发区块。

公共仪表板会实时显示其效果：连接中继的区域接收新区块所需的时间远少于普通点对点 gossip 的一半，仪表板还会追踪网络的实时孤块率。

这是面向 pool 运营者的基础设施，而非面向个人矿工。Sovright 的开源挖矿基础设施代码仓库记录了 submitblock 中继网关，帮助将找到的区块更快地传入网状网络，而不是依赖原生 P2P。要连接，请直接联系 Sovright（support@sovright.com），获取中继节点地址和授权密钥。

## 使用自己的 Zebra 节点挖矿

以上所有内容都让你的矿工连接到别人的 pool。另一种方式是自己运行节点，并让挖矿软件向它请求工作。由于 zcashd 已于 2026 年 7 月 18 日停止运行，这意味着使用 [Zebra](/zcash-tech/zebra-full-node)，这是本节介绍的节点。

Zebra 的职责范围小而明确：它构建区块模板，并通过 RPC 接口接收已求解的区块。哈希计算由挖矿软件完成，而在多名矿工之间分配奖励则是 pool 软件的工作。独自挖矿能否找到区块取决于你占全网算力的比例，本节不尝试估算这一点。因此，本页的介绍不会向大多数用户推荐单独挖矿。

以下步骤参考 Zebra Book 上的两个页面：[挖矿 Zcash与 Zebra](https://zebra.zfnd.org/user/mining.html)[挖矿，使用 Zebra，位于 Docker](https://zebra.zfnd.org/user/mining-docker.html)；内容截至 2026 年 10 月 8 日。不同版本之间，键名和默认值会发生变化，因此在依赖某项设置前，请先查阅 Book。

### 设置接收奖励的地址

创建一个使用默认设置的配置文件，然后编辑它：

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

必须指定矿工地址（[Book：矿工地址](https://zebra.zfnd.org/user/mining.html#miner-address)）：

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra 接受透明 P2PKH 或 P2SH 地址、Sapling 地址，或统一地址。对于包含多个接收方的统一地址，Book 说明 Zebra 只会向一个接收方付款，"优先选择 Orchard，然后是 Sapling，最后是透明接收方"。

两个可选键也放在同一个 `[mining]` 部分中：

| 键 | 功能 | 限制 |
|---|---|---|
| `extra_coinbase_data` | 在你挖出的每个区块的 coinbase 输入中，添加一个公开标签（例如 pool 名称），位置在 Zebra 自带标记之后（[Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)） | 86 字节。超过限制时，"Zebra 会拒绝启动" |
| `miner_memo` | 在奖励输出中附加一条屏蔽备忘录。与 `extra_coinbase_data` 不同，它不是公开信息：只有持有接收地址 viewing key 的人才能读取（[Book](https://zebra.zfnd.org/user/mining.html#miner-memo)） | 512 字节。只有奖励发送给屏蔽接收方时才有效。若使用透明地址，则"不会生效，也不会提示" |

### 打开 RPC 端口

挖矿软件通过 JSON-RPC 与 Zebra 通信；只有设置监听地址后，该接口才会启用（[Book：RPC 部分](https://zebra.zfnd.org/user/mining.html#rpc-section)）：

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 是 Mainnet 上的标准 RPC 端口。`127.0.0.1` 会将该端口限制为仅能从同一台机器访问。

从 Zebra 2.0.0 开始，RPC 端口由 cookie 保护，方式与 zcashd 使用的方法类似。Zebra 会在 RPC 端点启动时写入 cookie，并在关闭时删除它。默认情况下，该文件位于 Zebra 的缓存目录中，例如 Linux 上的 `/home/user/.cache/zebra/.cookie`，内容为一行：

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` 可以移动该文件。`rpc.enable_cookie_auth = false` 会关闭验证；这样一来，RPC 端口唯一的身份验证也被关闭：任何能够访问该端口的对象都可以调用它。

### 启动 Zebra 并等待同步

```bash
zebrad
```

Zebra 会从默认位置读取配置。传入 `-c /path/to/zebrad.toml` 可使用其他文件。等待同步完成。同步完成后，日志会显示 `sync_percent=100.000%`（[Book：运行 zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)）。[Zebra 全节点](/zcash-tech/zebra-full-node) 介绍硬件和磁盘空间要求。

### 使用 getblocktemplate 检查

`getblocktemplate` 是挖矿软件用来获取工作的调用，因此也是最快的测试方法（[Book：测试设置](https://zebra.zfnd.org/user/mining.html#testing-the-setup)）。将 cookie 文件的内容填入 `__cookie__:PASSWORD` 的位置：

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

正常工作的设置会返回一个 `result` 对象，其中包含矿工所需的字段，包括 `previousblockhash`、`coinbasetxn`、`target` 和 `height`。如果设置了 `extra_coinbase_data`，Book 会说明如何在 `coinbasetxn.data` 中找到你的标签。

### 将挖矿软件连接到节点

向你的挖矿软件或 pool 软件提供 RPC 端点 `127.0.0.1:8232`，以及 cookie 中的用户名和密码。Book 指出，Zebra "支持运行大多数挖矿 pool 软件所需的 RPC 方法"（[Book：运行挖矿 pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)）。

选择软件前，请留意 Book 中的两条说明：

- **s-nomp 仅供测试。** Book 将其 s-nomp 设置称为"实验性"，并指出 s-nomp"与 NU5 不兼容，因此部分挖矿功能已禁用"。其 [Testnet 指南](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) 还补充说，s-nomp"尚未针对 NU5 或之后的网络升级进行官方更新"，并建议生产环境的矿工使用支持当前升级的 pool 软件。
- **Zebra 提供现成的技术栈。** Zebra 仓库在 [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) 中提供了 Docker Compose 设置，可启动 Zebra，以及一个挖矿 pool；如果你选择启用，还可以启动 CPU 矿工。其中的 pool 是 s-nomp，默认在 Testnet 上启动，除非你更改设置，因此应将它视为了解各组件如何协同工作的方式。

### Docker 方式

Book 中最简便的路径是 `zfnd/zebra` Docker 镜像，并将地址和 RPC 端口作为环境变量传入（[Book：使用 Zebra 在 Docker](https://zebra.zfnd.org/user/mining-docker.html) 挖矿）。下面的命令与 Book 中的命令相同，只做了一处改动：它仅在主机的 loopback 地址上发布 RPC 端口，因此其他机器无法访问。

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

这会启动一个 Mainnet 节点，在 Docker 主机上发布 P2P 端口（8233），并使 RPC 端口（8232）仅能从主机本身访问。使用以下命令打印 cookie：

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **将 `0.0.0.0` 保留在 `ZEBRA_RPC__LISTEN_ADDR` 中。** 这是 Zebra 在容器内监听的地址。Docker 会将已发布的端口转发到容器自己的网络接口，因此，即使来自主机，在容器内监听 `127.0.0.1` 的 Zebra 也无法接收到连接。`127.0.0.1:` 前面的 `-p` 才是让该端口不暴露在网络上的关键。
- **Book 中的命令**使用 `-p 8232:8232` 发布 RPC 端口，这会在主机的每个网络接口上开放该端口。
- **要在 Testnet 上练习**，添加 `-e ZEBRA_NETWORK__NETWORK="Testnet"`，设置 `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`，发布 `-p 18233:18233` 和 `-p 127.0.0.1:18232:18232`，并提供一个 Testnet 地址。Mainnet 地址会阻止 Zebra 在 Testnet 上启动，反过来也一样。

本节不涉及向矿工付款和处理钱包。有关钱包部分，请参阅 [Zallet](/zcash-tech/zallet)。

## 提示与最佳实践

- **盈利能力：**使用计算器（WhatToMine、[minezec.org 计算器](https://minezec.org/calculator/)）。数字会随 ZEC 价格、全网算力和电价变化。估算时，Z15 Pro 是当前的参考矿机。
- **隐私：**优先使用统一地址（`u1…`）和无需账户的 pool。收到透明付款后，尽快将其转入屏蔽地址。避免重复使用地址。
- **安全：**使用强密码；在 pool 和钱包上启用 2FA。切勿分享私钥。更改 ASIC 的默认凭据。
- **故障排除：**如果没有份额，请检查防火墙、杀毒软件或配置是否错误。加入 [forum.zcashcommunity.com](https://forum.zcashcommunity.com) 等论坛，或访问 Reddit r/zec。
- **监控：**比较 ASIC 仪表板显示的算力与 pool 报告的算力。调查被拒绝或过期的份额。保持连接稳定。
- **环境：**挖矿会消耗能源；条件允许时请使用可再生能源。在气候较冷的地区，回收利用热量可以抵消部分成本。
- **更新：**Zcash 持续演进。请查阅官方来源，了解网络变化。

## 相关页面

- [Zcash 挖矿 Pools](/using-zcash/zcash-mining-pools) — pool 列表与比较
- [Zcash 货币政策](/start-here/zcash-monetary-policy) — 区块奖励与发行
- [钱包](/using-zcash/wallets) — 选择用于接收付款的钱包
- [Zebra 全节点](/zcash-tech/zebra-full-node) — 运行自己的节点
- [minezec.org](https://minezec.org/) — 注重隐私的挖矿指南（本地、托管、租赁、无需账户的 pool）
