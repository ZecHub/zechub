<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Zcash 挖矿指南：使用个人硬件加入矿池

将你的 Equihash ASIC（或用于爱好的 GPU）连接到矿池，与其他矿工共同贡献算力，并稳定获得 ZEC 奖励，而不用独自等待数年才挖出一个区块。

> **延伸阅读**  
> 如需了解互补的、以隐私为重点的家庭挖矿实用指南（包括 240 V 供电和热量再利用）、无需账户 / 无需 KYC 的矿池、屏蔽奖励、托管挖矿和算力租赁，请参阅 [minezec.org](https://minezec.org/)。这是一个独立的社区资源。

## 简要说明

* Zcash 使用 [Equihash](/zcash-tech/equihash) 工作量证明 (proof of work)。ASIC 主导着网络，因此 GPU 主要供爱好者和测试使用。
* 小型设备独自挖矿很少能挖出区块。矿池会汇集算力，并按比例向你支付其挖出的每个区块的奖励。
* 你需要 3 样东西：用于收取奖励的 Zcash 钱包 (wallet) 地址、挖矿硬件和挖矿软件（或 ASIC 内置的仪表板）。
* 如果矿池支持，请优先使用统一 (`u1…`) 地址来收取屏蔽 (shielded) 奖励。收到透明奖励后，应及时将其屏蔽。
* 矿池在手续费 (fee)（通常为 0–3%）、支付方式（PPLNS、PPS+、TIDES 等）、最低支付额、是否支持屏蔽支付以及服务器位置方面各不相同。
* 先检查盈利能力：电价、硬件成本和 ZEC 价格决定挖矿是否能带来收益。
* 进阶方案：运行自己的 Zebra 节点 (node)，并通过其 `getblocktemplate` RPC 进行挖矿。

## 核心说明

挖矿是生成新的 Zcash 区块的方式。矿工竞相解答 Equihash 谜题；第一个找到有效解的矿工会添加下一个区块并获得区块奖励。你贡献的算力越多，获胜的概率就越高，但面对如今的网络，单台家庭矿机几乎不可能独自获胜。

矿池解决了这个问题。矿池会把较小的工作单元（称为份额）分配给每位矿工。每个被接受的份额都能证明 (proof) 你贡献了算力。当矿池中的任何矿工挖出区块时，奖励会按份额分配；你的余额达到矿池的最低额度后，就会自动收到付款。

以下将分步骤介绍设置所需的 5 个部分：

1. 用于接收奖励的钱包地址。
2. 硬件：主要使用 Equihash ASIC（GPU 仅用于爱好 / 测试）。
3. 矿池（可选择需要账户或无需账户的矿池）。
4. 将挖矿软件连接到矿池的 Stratum 服务器，并将 `YOUR_ADDRESS.WORKER_NAME` 设为用户名。
5. 监控：已接受的份额、算力、温度和未支付余额。

## 简介

Zcash（ZEC）是一种注重隐私 (privacy) 的加密货币，挖矿使用 Equihash 工作量证明算法。挖矿 Zcash 需要使用计算能力来解答复杂的数学问题、验证交易 (transaction) 并保护网络，以此换取 ZEC 奖励。由于网络难度很高，不建议大多数用户独自挖矿。加入矿池是通过与他人汇集算力来稳定获得奖励的最佳方式。

本指南重点介绍使用个人硬件挖矿 Zcash。ASIC 的效率远高于 GPU。请使用 [WhatToMine](https://whattomine.com/) 或 [minezec.org 计算器](https://minezec.org/calculator/)等工具检查盈利能力，因为电费、硬件价格和 ZEC 价格都会影响结果。挖矿未必对所有人都有利可图；请查询当地法规和电价。

### 出块时间和奖励

NU7 激活了 ZIP 218，将目标出块时间从 75 秒缩短至 25 秒（每天 3,456 个区块），并将区块补贴设为 0.52083333 ZEC。每笔补贴中，80% 分配给矿工（约为 0.4167 ZEC），12% 分配给由持币者控制的基金，8% 分配给 Zcash Community Grants。由于出块频率变为原来的 3 倍，每日发行量仍大致与 NU7 之前相同。减半 (halving) 间隔为 5,040,000 个区块。完整时间表请参阅 [Zcash 货币政策](/zcash-tech/zcash-monetary-policy)。

对矿工而言，这意味着区块和矿池份额出现得更频繁，但每次奖励更少。你预期能获得的每日奖励份额，仍取决于你的算力与整个网络算力的对比。

## 要求

### 硬件

**ASIC 挖矿（推荐）：**

- 兼容 Equihash 的 ASIC，例如 Bitmain Antminer Z15 Pro（约 840 kSol/s，约 2,780 W）或更早的 Z15 系列设备。
- 当前全尺寸 Equihash ASIC 通常需要专用的 200–240 V 电路（类似烘干机电源插座）。请为持续负载和规范的电气安装做好规划。
- 这些机器噪音很大（约 75 dB），且会产生大量热量。适合放置在车库、工作间或室外等专用空间。在较冷的月份，可以回收热量用于室内供暖。
- 请从信誉良好的渠道购买。新一代小型 / 低功耗家用设备仍在开发中；购买前请核实规格。

**GPU 挖矿（仅供爱好 / 测试）：**

- NVIDIA 或 AMD GPU，至少配备 4 GB VRAM（例如 RTX 3060 或同等型号）。
- 效率远低于 ASIC。多 GPU 矿机可以达到一定算力，但在盈利能力方面没有竞争力。
- 需要配备合适的主板、足够的电源和良好的散热。

**通用要求：**稳定的互联网连接，以及用于设置 / 监控的电脑。ASIC 主导着网络。

### 软件

- **操作系统：**Windows 10/11 或 Linux（推荐使用 Ubuntu，稳定性更好）。
- **挖矿软件：**
  - 对于 ASIC：使用制造商内置的固件 / 仪表板（例如 Bitmain 的网页界面）。
  - 对于 GPU：lolMiner（支持 AMD/NVIDIA）、GMiner 或 miniZ（专注于 NVIDIA）。请从官方 GitHub 代码库下载（例如 github.com/Lolliedieb/lolMiner-releases）。
- **钱包：**用于接收奖励的 Zcash 钱包。推荐：
  - 屏蔽 / 统一地址：ZODL Wallet、Zingo（移动版 / 桌面版）、Zkool（移动版 / 桌面版）。
  - 如果矿池支持，请优先使用统一地址（`u1…`）来收取屏蔽奖励。
  - 透明（`t1…`）地址较简单，但隐私性较差——请及时将资金屏蔽。
  - 请从 [wallets](/using-zcash/wallets) 下载。请妥善备份你的助记词 (seed phrase)。

### 其他

- **电力：**仔细计算成本。一台 Z15 Pro 的持续功耗约为 2.8 kW。
- **防病毒软件：**设置期间请将其禁用，因为它可能会把矿工程序标记为威胁。
- **隐私提示：**新挖出的币在链上没有购买记录。不过，链下信号（硬件购买记录、电费账单、矿池记录的 IP 地址）仍可能存在。在可行的情况下，优先选择无需账户的矿池和屏蔽支付。

## 加入矿池的分步指南

### 第 1 步：设置你的 Zcash 钱包

1. 从官方 Zcash 网站 [wallets](/using-zcash/wallets) 下载并安装钱包。
2. 创建新钱包，并妥善备份你的助记词。
3. 生成收款地址。如果矿池支持，请优先使用统一（`u1…`）地址来收取屏蔽奖励。记下该地址。
4. 如果使用透明地址（`t1…`），请仅将其用于挖矿，并及时将资金屏蔽。

### 第 2 步：准备硬件

**对于 ASIC：**

1. 将 ASIC 连接到合适的 200–240 V 电源电路和以太网。
2. 使用网络扫描器或制造商提供的工具查找其 IP 地址。
3. 登录网页仪表板（默认凭据通常为 root/root，请修改）。

**对于 GPU（仅供爱好）：**

1. 在电脑中安装 GPU 并更新驱动程序（NVIDIA：GeForce Experience；AMD：Radeon Software）。
2. 如果熟悉超频，可以进行超频（使用 MSI Afterburner 保持稳定；建议将核心频率调高 +100-200，将显存频率调低 -500，以提高效率）。

> **警告：**确保通风良好。挖矿会产生大量热量。请从小规模开始测试。

### 第 3 步：选择并加入矿池

矿池会分配工作，并根据你贡献的算力分享奖励。选择时应考虑手续费（通常为 0–3%）、支付方式、最低支付额、是否支持屏蔽 / 统一地址、服务器位置（延迟较低）、可靠性，以及是否需要账户或 KYC。

**社区常用的矿池。**手续费、最低支付额和规则都可能变化——请在各矿池的网站上确认：

- **2Miners**（zec.2miners.com）：手续费约 1%，PPLNS（提供单人挖矿选项），无需注册。
- **F2Pool**（zec.f2pool.com）：PPS+ 模式，支持多种币种。
- **ViaBTC**（zec.viabtc.com）：提供 PPS+/PPLNS 选项，设有全球服务器。
- **AntPool**（zec.antpool.com）：与 Bitmain 相关，适合 ASIC。
- **Foundry Zcash Pool**（foundrydigital.com/foundry-zcash-pool/）：由 Foundry Digital 运营的专业 Zcash 矿池。使用 PPLNS 支付方式，提供透明的奖励跟踪和企业级支持。最适合机构和大规模 ASIC 矿工；需要验证账户。
- **Luxor**：历史悠久的矿池，提供 FPPS 选项。
- **Sovright**（mining.sovright.com）：基于 Stratum V2 构建的 Zcash 矿池，以公开测试网方式运行。目前尚无真实的 ZEC 支付，因此应将其视为测试设置的方式，而非收益来源。详情请参阅下方专门介绍的章节。
- 其他：Kryptex Pool、Sluicey 和一些较小的免账户矿池。

如需查看以隐私为重点的矿池目录，该目录优先列出无需账户 / 无需 KYC 的矿池（包括支持屏蔽 coinbase 或 `u1` 支付的选项），请参阅 [minezec.org/pools](https://minezec.org/pools/)。在可行的情况下，优先选择较小的矿池，以支持去中心化。请务必在矿池官方网站上核实当前的 Stratum 连接地址、手续费和支付规则。

1. 访问矿池网站（对于无需账户的矿池，请记下 Stratum 地址）。
2. 如果需要，请创建账户；否则直接使用你的钱包地址。
3. 添加用于收取奖励的 Zcash 钱包地址。
4. 记下适用于你所在地区的矿池 Stratum 服务器和端口。

### 第 4 步：安装并配置挖矿软件

**对于 ASIC（示例：Bitmain Antminer）：**

1. 登录网页仪表板。
2. 前往 Miner Configuration。
3. 添加矿池信息：
   - URL：`stratum+tcp://zec.2miners.com:1010`（或矿池推荐的连接地址）
   - 用户名：`YOUR_WALLET_ADDRESS.WORKER_NAME`
   - 密码：`x`（或按矿池说明填写）
4. 保存并重启矿机。

**对于 GPU（示例：lolMiner）：**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

将 `YOUR_WALLET_ADDRESS` 替换为你的 ZEC 地址，并设置一个矿工名称。如果有区域服务器可用，请使用区域服务器（例如 `eu.zec.2miners.com:1010`）。

**对于其他软件（例如 GMiner）：**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**测试：**运行 10–15 分钟；检查控制台中已接受的份额和算力。

### 第 5 步：开始挖矿并监控

1. 启动矿工程序：它会连接到矿池并开始提交份额。
2. 通过以下方式监控：
   - 矿池仪表板（无需账户的矿池可通过钱包地址查询）：算力、未支付余额和统计数据。
   - 软件控制台或 ASIC 仪表板：错误、温度（保持在制造商规定的限值内）。
   - 工具：使用 HiveOS 或 SimpleMining OS 远程管理矿机。
3. 支付：大多数矿池会在你达到最低额度后自动付款（例如 0.05 ZEC）。请查看矿池规则。

### 监控 Foundry Zcash Pool

对于 Foundry Zcash Pool 用户：

- 通过 Foundry 矿池仪表板监控矿机性能。
- 查看：
  - 活跃矿工
  - 报告的算力
  - 已接受的份额
  - 预估奖励
  - 支付状态

由于 Foundry 使用 PPLNS 奖励模式，挖矿奖励取决于奖励统计周期内贡献的份额，而不仅仅是即时算力。

建议的监控做法：

- 将 ASIC 仪表板显示的算力与 Foundry 报告的算力进行比较。
- 排查被拒绝的份额、过期份额或连接不稳定的问题。
- 保持网络连接稳定，因为停机会减少提交的份额和潜在奖励。

## 其他获取算力的方式

- **托管挖矿：**机器归你所有；由托管设施负责电力、散热，通常也负责维修。你仍可自行选择矿池和收款地址。参阅 [minezec.org 托管挖矿](https://minezec.org/hosting/)。
- **算力租赁：**在市场上租用 Equihash 算力并将其连接到矿池。无需安置硬件，但成本可能超过收益，而且价格会波动。参阅 [minezec.org 算力租赁](https://minezec.org/rental/)。

## Sovright：测试网矿池和中继网络

Sovright（sovright.com）运营着一个 Stratum V2 挖矿矿池和一个独立的区块中继网络。两者作用不同，因此下文将分别介绍。

### 挖矿矿池（mining.sovright.com）

Sovright 的矿池运行在公开的 Zcash 测试网（NU6、Stratum V2）上，而非主网上。测试网不会支付真实的 ZEC。请用它测试矿机配置，而不是赚取收益。

- 开始挖矿无需账户。将 CPU 或 ASIC Equihash 矿工连接到矿池，你提交的份额就会显示在实时仪表板上。
- Sovright 还发布了一个开源的 Stratum V2 代理，供希望自行选择区块模板，而不是直接使用矿池任务的矿工使用：

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  将矿机连接到代理，而不是直接连接到矿池：

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  并使用类似 `yourname.rig1` 的矿工名称。

- Sovright 的透明度页面声明采用"全部纳入"政策，将屏蔽交易纳入其中，不像一些会过滤掉此类交易的矿池。每个区块都会附上签名证明，以便独立核查该政策。
- 在 mining.sovright.com 创建账户（Google 或通过电子邮件登录），即可跟踪自己的矿工，而不是查看示例仪表板数据。

### 中继网络（relay.sovright.com）

Sovright 还在 Zcash 主网上独立运营一个公开的区块中继网络。矿池找到区块后，该区块传送到网络其余部分的速度决定了它被孤立的概率；所谓区块被孤立，就是它在传播竞赛中落败，因而无法获得奖励。该中继通过紧凑区块中继和前向纠错，在 4 个地区之间转发区块。

公开仪表板会实时显示其效果：与中继相连的地区接收新区块的时间远少于普通点对点传播所需时间的一半，仪表板还会跟踪网络的实时孤块率。

这套基础设施是为矿池运营者准备的，而非个人矿工。Sovright 的开源 mining-infra 代码库介绍了一个 submitblock 中继网关，能够将挖出的区块更快地发送到网状网络中，而非使用原生 P2P。要连接，请直接联系 Sovright（support@sovright.com），以获取中继节点地址和授权密钥。

## 使用自己的 Zebra 节点进行挖矿

以上所有内容都是让你的矿工连接到别人的 pool。另一种方式是自己运行一个节点，并让挖矿软件向它请求工作。由于 zcashd 于 2026 年 7 月 18 日停止运行，这意味着要使用 [Zebra](/zcash-tech/zebra-full-node)，本节介绍的就是这个节点。

Zebra 的职责很小且具体：它构建区块模板，并通过 RPC 接口接收已解出的区块。哈希计算由挖矿软件完成，而在多名矿工之间分配奖励则是 pool 软件的工作。独自挖矿能否找到区块，取决于你在全网算力中所占的份额；本节不会试图估算这一点。因此，本页的引言并不建议大多数用户进行单人挖矿。

以下步骤参考了 Zebra Book 中的两个页面：[挖矿 Zcash，使用 Zebra](https://zebra.zfnd.org/user/mining.html)，以及 [在 Docker](https://zebra.zfnd.org/user/mining-docker.html) 中使用 Zebra 挖矿；这些页面的内容截至 2026 年 10 月 8 日。不同版本之间的键名和默认值会发生变化，因此在依赖某项设置之前，请先查看 Book。

### 设置接收奖励的地址

使用默认设置创建配置文件，然后进行编辑：

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

必须设置矿工地址（[Book：矿工地址](https://zebra.zfnd.org/user/mining.html#miner-address)）：

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra 接受透明 P2PKH 或 P2SH 地址、Sapling 地址，或统一地址。对于包含多个接收方的统一地址，Book 表示，Zebra 会向单个接收方付款，“优先选择 Orchard，其次是 Sapling，最后是透明接收方”。

还有两个可选键可以放在同一个 `[mining]` 部分中：

| 键 | 作用 | 限制 |
|---|---|---|
| `extra_coinbase_data` | 在你挖出的每个区块的 coinbase 输入中添加一个公开标签（例如 pool 名称），并放在 Zebra 自身标记之后（[Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)） | 86 字节。超过该长度时，“Zebra 将拒绝启动” |
| `miner_memo` | 在奖励输出中附加一条屏蔽备忘录。与 `extra_coinbase_data` 不同，它不是公开信息：只有持有接收地址 viewing key 的人才能读取（[Book](https://zebra.zfnd.org/user/mining.html#miner-memo)） | 512 字节。只有奖励发送给屏蔽接收方时才有效。如果使用透明地址，它“不会产生任何效果，也不会显示提示” |

### 打开 RPC 端口

挖矿软件通过 JSON-RPC 与 Zebra 通信；只有设置了监听地址后，这项功能才会启用（[Book：RPC 部分](https://zebra.zfnd.org/user/mining.html#rpc-section)）：

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 是 Mainnet 上的标准 RPC 端口。`127.0.0.1` 会将该端口限制为仅可从同一台机器访问。

从 Zebra 2.0.0 开始，RPC 端口受到 cookie 保护，采用的方法类似于 zcashd 使用的方法。RPC 端点启动时，Zebra 会写入 cookie；关闭时则会将其删除。默认情况下，该文件位于 Zebra 的缓存目录中，例如 Linux 上的 `/home/user/.cache/zebra/.cookie`，文件内容为一行：

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` 可以更改该文件的位置。`rpc.enable_cookie_auth = false` 会关闭检查，而这也会关闭 RPC 端口唯一的身份验证机制：任何能够访问该端口的对象都可以调用它。

### 启动 Zebra 并等待同步

```bash
zebrad
```

Zebra 会从默认位置读取配置文件。传入 `-c /path/to/zebrad.toml` 可使用其他文件。等待同步完成。同步完成后，日志中会显示 `sync_percent=100.000%`（[Book：运行 Zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)）。[Zebra 全节点](/zcash-tech/zebra-full-node) 介绍了硬件和磁盘空间要求。

### 使用 getblocktemplate 进行检查

`getblocktemplate` 是挖矿软件用来获取工作内容的调用，因此也是最快捷的测试方式（[Book：测试设置](https://zebra.zfnd.org/user/mining.html#testing-the-setup)）。将 cookie 文件的内容填入 `__cookie__:PASSWORD` 所在位置：

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

如果设置正常，会返回一个包含矿工所需字段的 `result` 对象，其中包括 `previousblockhash`、`coinbasetxn`、`target` 和 `height`。如果设置了 `extra_coinbase_data`，Book 会说明如何在 `coinbasetxn.data` 中找到你的标签。

### 将挖矿软件连接到该节点

为挖矿软件或 pool 软件提供 RPC 端点 `127.0.0.1:8232`，以及 cookie 中的用户名和密码。Book 表示，Zebra“支持运行大多数挖矿池软件所需的 RPC 方法”（[Book：运行挖矿池](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)）。

选择软件之前，请留意 Book 中的两点说明：

- **S-nomp 仅用于测试。** Book 将其 s-nomp 设置称为“实验性”，并指出 s-nomp“与 NU5 不兼容，因此部分挖矿功能已禁用”。其 [Testnet 指南](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) 还补充说，s-nomp“尚未针对 NU5 或之后的网络升级进行官方更新”，并建议生产环境的矿工使用支持当前网络升级的 pool 软件。
- **Zebra 提供了现成的软件栈。** Zebra 代码仓库在 [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) 中提供了 Docker Compose 设置，可启动 Zebra，并同时运行一个挖矿池；如果你提出要求，还会启动 CPU 矿工。其中的 pool 是 s-nomp，默认在 Testnet 上启动，除非你更改设置，因此可以把它当作了解各个组件如何协同工作的工具。

### Docker 方式

Book 中最简短的操作路径是使用 `zfnd/zebra` Docker 镜像，并通过环境变量传入地址和 RPC 端口（[Book：在 Docker](https://zebra.zfnd.org/user/mining-docker.html) 中使用 Zebra 挖矿）。下面的命令基于 Book 中的命令，只做了一处改动：它只在主机的环回地址上发布 RPC 端口，因此其他机器无法访问该端口。

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

这会启动一个 Mainnet 节点，在 Docker 主机上发布 P2P 端口（8233），并将 RPC 端口（8232）限制为仅可从主机本身访问。使用以下命令打印 cookie：

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **在 `ZEBRA_RPC__LISTEN_ADDR` 中保留 `0.0.0.0`。** 这是 Zebra 在容器内部监听的地址。Docker 会将已发布的端口转发到容器自己的网络接口，因此，即使来自主机，连接也无法到达在容器内 `127.0.0.1` 上监听的 Zebra。`-p` 前面的 `127.0.0.1:` 可以防止该端口暴露在网络上。
- **Book 中的命令**使用 `-p 8232:8232` 发布 RPC 端口，这会在主机的所有网络接口上开放该端口。
- **若要在 Testnet 上练习，**请添加 `-e ZEBRA_NETWORK__NETWORK="Testnet"`，设置 `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`，发布 `-p 18233:18233` 和 `-p 127.0.0.1:18232:18232`，并提供一个 Testnet 地址。Mainnet 地址会阻止 Zebra 在 Testnet 上启动，反过来也一样。

向矿工付款以及管理钱包不属于本节的内容。有关钱包部分，请参阅 [Zallet](/zcash-tech/zallet)。

## 提示与最佳实践

- **盈利能力：**使用计算器（WhatToMine、[minezec.org 计算器](https://minezec.org/calculator/)）。计算结果会随 ZEC 价格、网络算力和电价而变化。目前可将 Z15 Pro 作为估算时的参考设备。
- **隐私：**优先使用统一地址（`u1…`）和无需账户的 pool。收到透明付款后应尽快将其屏蔽。避免重复使用地址。
- **安全：**使用强密码；在 pool 和钱包上启用 2FA。切勿分享私钥。更改 ASIC 的默认凭据。
- **故障排查：**如果没有份额，请检查防火墙、杀毒软件或配置是否错误。可加入 [forum.zcashcommunity.com](https://forum.zcashcommunity.com) 等论坛，或访问 Reddit r/zec。
- **监控：**将 ASIC 仪表板上的算力与 pool 报告的算力进行比较。排查被拒绝或过期的份额。保持连接稳定。
- **环境：**挖矿会消耗能源；如果可能，请使用可再生能源。在较寒冷的地区，可以通过重复利用热量抵消部分成本。
- **更新：**Zcash 仍在持续发展。请查看官方来源，了解网络变化。

## 相关页面

- [Zcash 挖矿池](/using-zcash/zcash-mining-pools) — pool 列表与比较
- [Zcash 货币政策](/zcash-tech/zcash-monetary-policy) — 区块奖励与发行
- [钱包](/using-zcash/wallets) — 选择用于收款的钱包
- [Zebra 全节点](/zcash-tech/zebra-full-node) — 运行自己的节点
- [minezec.org](https://minezec.org/) — 注重隐私的挖矿实用指南（自建、托管、租赁、无需账户的 pool）
