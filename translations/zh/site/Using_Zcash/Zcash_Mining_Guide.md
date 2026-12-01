<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Zcash 挖矿指南：使用个人硬件加入矿池

将你的 Equihash ASIC（或业余 GPU）连接到矿池，与其他矿工共享算力，并稳定获得 ZEC 收益，无需为了挖到一个单独区块而等待数年。

> **延伸阅读**  
> 如需了解更多以隐私为重点的实用指南，涵盖家庭挖矿（包括 240 V 电力和热能再利用）、无需账户 / 无需 KYC 的矿池、屏蔽收益、托管挖矿和算力租赁，请参阅 [minezec.org](https://minezec.org/)。这是一个独立的社区资源。

## TL;DR

* Zcash 使用 [Equihash](/zcash-tech/equihash) 工作量证明。ASIC 主导着网络，因此 GPU 主要用于业余挖矿和测试。
* 小型设备单独挖矿很少能挖到区块。矿池汇集算力，并按其挖到的每个区块向你支付相应份额。
* 你需要 3 样东西：用于收取收益的 Zcash 钱包地址、挖矿硬件和挖矿软件（或 ASIC 内置的仪表板）。
* 在矿池支持的情况下，屏蔽收益优先使用统一（`u1…`）地址。收到透明地址收益后，请及时屏蔽。
* 矿池在手续费（通常为 0–3%）、支付方式（PPLNS、PPS+、TIDES 等）、最低支付额、屏蔽支持情况和服务器位置方面各不相同。
* 先检查盈利能力：电价、硬件成本和 ZEC 价格共同决定挖矿是否能盈利。
* 进阶方案：运行自己的 Zebra 节点，并通过其 `getblocktemplate` RPC 进行挖矿。

## 核心说明

挖矿是生成新的 Zcash 区块的方式。矿工竞相解出 Equihash 谜题；第一个找到有效解的人会添加下一个区块并获得区块奖励。你贡献的算力越多，获胜的频率就越高，但以如今的网络规模，单台家用设备几乎不可能独自获胜。

矿池可以解决这个问题。矿池会将较小的工作任务分配给每位矿工，这些任务称为份额。每个被接受的份额都能证明你贡献了算力。当矿池中的任何人挖到区块时，奖励会按份额分配；余额达到矿池的最低支付额后，你就会自动收到款项。

下面将逐步介绍设置过程的 5 个部分：

1. 用于收取收益的钱包地址。
2. 硬件：主要使用 Equihash ASIC（GPU 仅用于业余挖矿 / 测试）。
3. 矿池（可选择需要账户或无需账户的矿池）。
4. 指向矿池 Stratum 服务器的挖矿软件，用户名使用 `YOUR_ADDRESS.WORKER_NAME`。
5. 监控：已接受的份额、算力、温度和未支付余额。

## 简介

Zcash（ZEC）是一种注重隐私的加密货币，挖矿采用 Equihash 工作量证明算法。挖 Zcash 需要使用计算能力解答复杂的数学问题、验证交易并保护网络，以换取 ZEC 奖励。由于网络难度较高，大多数用户不适合单独挖矿。加入矿池，将你的算力与他人汇集起来，是获得稳定奖励的最佳方式。

本指南介绍如何使用个人硬件挖 Zcash。ASIC 的效率远高于 GPU。请使用 [WhatToMine](https://whattomine.com/) 等工具或 [minezec.org 计算器](https://minezec.org/calculator/)检查盈利能力，因为电费、硬件价格和 ZEC 价格都会影响结果。挖矿未必对每个人都有利可图；请了解当地法规和电价。

### 区块时间和奖励

NU7 激活了 ZIP 218，将目标区块时间从 75 秒缩短至 25 秒（每天 3,456 个区块），并将区块补贴设为 0.52083333 ZEC。每笔补贴中，80% 分给矿工（约 0.4167 ZEC），12% 分给由 coinholder 控制的基金，8% 分给 Zcash Community Grants。由于区块生成频率提高到原来的 3 倍，每日发行量与 NU7 之前大致相同。减半间隔为 5,040,000 个区块。完整时间表请参阅 [Zcash 货币政策](/zcash-tech/zcash-monetary-policy)。

对矿工来说，这意味着区块和矿池份额的生成频率更高，但每次奖励更少。你预期获得的每日奖励份额仍取决于你的算力与整个网络算力的对比。

## 要求

### 硬件

**ASIC 挖矿（推荐）：**

- 与 Equihash 兼容的 ASIC，例如 Bitmain Antminer Z15 Pro（约 840 kSol/s，约 2,780 W）或更早的 Z15 系列设备。
- 当前全尺寸 Equihash ASIC 通常需要专用的 200–240 V 电路（类似烘干机插座）。请规划持续负载，并确保正确安装电路。
- 这些机器噪音很大（约 75 dB），会产生大量热量。适合放在车库、工作间或户外等专用场所。天气较冷时，可以回收热量用于供暖。
- 请从信誉良好的来源购买。面向家庭使用的新型小型 / 低功耗设备正在开发中；购买前请核实规格。

**GPU 挖矿（仅供业余使用 / 测试）：**

- NVIDIA 或 AMD GPU，至少配备 4 GB VRAM（例如 RTX 3060 或类似型号）。
- 效率远低于 ASIC。多 GPU 设备可以达到一般算力，但在盈利能力方面不具竞争力。
- 需要合适的主板、足够的电源容量和良好的散热。

**通用要求：**稳定的互联网连接，以及一台用于设置 / 监控的电脑。ASIC 主导着网络。

### 软件

- **操作系统：**Windows 10/11 或 Linux（推荐使用 Ubuntu 以获得稳定性）。
- **挖矿软件：**
  - 对于 ASIC：使用制造商内置的固件 / 仪表板（例如 Bitmain 的网页界面）。
  - 对于 GPU：lolMiner（支持 AMD/NVIDIA）、GMiner 或 miniZ（专为 NVIDIA 设计）。请从官方 GitHub 代码仓库下载（例如 github.com/Lolliedieb/lolMiner-releases）。
- **钱包：**用于收取收益的 Zcash 钱包。推荐：
  - 屏蔽 / 统一：ZODL Wallet、Zingo（手机 / 桌面版）、Zkool（手机 / 桌面版）。
  - 在矿池支持的情况下，屏蔽收益优先使用统一地址（`u1…`）。
  - 透明（`t1…`）地址更简单，但隐私性较低——请及时屏蔽。
  - 请从 [wallets](/using-zcash/wallets) 下载。请安全备份你的助记词。

### 其他

- **电力：**仔细计算成本。Z15 Pro 持续耗电约 2.8 kW。
- **防病毒软件：**设置期间请禁用，因为防病毒软件可能会将挖矿程序标记为威胁。
- **隐私提示：**新挖出的币在链上没有购买记录。硬件购买记录、电费账单、向矿池公开的 IP 地址等链下信号仍可能存在。在条件允许时，优先选择无需账户的矿池并使用屏蔽收益。

## 加入矿池的分步指南

### 第 1 步：设置你的 Zcash 钱包

1. 从 Zcash 官方网站 [wallets](/using-zcash/wallets) 下载并安装钱包。
2. 创建新钱包，并安全备份助记词。
3. 生成收款地址。如果矿池支持，请优先使用统一（`u1…`）地址接收屏蔽收益。记下该地址。
4. 如果使用透明地址（`t1…`），请仅将其用于挖矿，并及时屏蔽资金。

### 第 2 步：准备硬件

**对于 ASIC：**

1. 将 ASIC 接入合适的 200–240 V 电路和以太网。
2. 使用网络扫描工具或制造商提供的工具查找其 IP 地址。
3. 访问网页仪表板（默认凭据通常为 root/root——请修改）。

**对于 GPU（仅供业余使用）：**

1. 在电脑中安装 GPU 并更新驱动程序（NVIDIA：GeForce Experience；AMD：Radeon Software）。
2. 如果你有经验，可以超频（使用 MSI Afterburner 确保稳定；可尝试将核心频率提高 +100-200，将显存频率降低 -500 以提升效率）。

> **警告：**确保通风良好。挖矿会产生大量热量。请从小规模开始测试。

### 第 3 步：选择并加入矿池

矿池会分配工作，并根据你贡献的算力分享奖励。选择矿池时，请考虑手续费（通常为 0–3%）、支付方式、最低支付额、屏蔽 / 统一地址支持、服务器位置（低延迟）、可靠性，以及是否要求账户或 KYC。

**社区使用的矿池。**手续费、最低支付额和规则可能会变化——请在各矿池网站上确认：

- **2Miners**（zec.2miners.com）：手续费约 1%，PPLNS（提供单独挖矿选项），无需注册。
- **F2Pool**（zec.f2pool.com）：PPS+ 模式，支持多种币。
- **ViaBTC**（zec.viabtc.com）：提供 PPS+/PPLNS 选项，设有全球服务器。
- **AntPool**（zec.antpool.com）：与 Bitmain 相关联，适合 ASIC。
- **Foundry Zcash Pool**（foundrydigital.com/foundry-zcash-pool/）：由 Foundry Digital 运营的专业 Zcash 矿池。采用 PPLNS 收益支付方式，提供透明的奖励跟踪和企业级支持。最适合机构和大型 ASIC 矿工；需要进行账户验证。
- **Luxor**：成熟的矿池，提供 FPPS 选项。
- **Sovright**（mining.sovright.com）：基于 Stratum V2 构建的 Zcash 矿池，目前作为公共测试网运行。尚未发放真实的 ZEC 收益，因此请将其视为测试设置的方式，而非收入来源。详情请参阅下方专门章节。
- 其他：Kryptex Pool、Sluicey 以及规模较小的无需账户选项。

如需查看以隐私为重点的目录，其中优先列出无需账户 / 无需 KYC 的矿池（包括支持屏蔽 coinbase 或 `u1` 支付的选项），请参阅 [minezec.org/pools](https://minezec.org/pools/)。条件允许时，优先选择规模较小的矿池，以支持去中心化。请务必在矿池官网核实当前的 Stratum 接入点、手续费和支付规则。

1. 访问矿池网站（或记下无需账户矿池的 Stratum 地址）。
2. 如果矿池要求账户，请创建账户；否则直接使用你的钱包地址。
3. 添加用于收取收益的 Zcash 钱包地址。
4. 记下适用于你所在地区的矿池 Stratum 服务器和端口。

### 第 4 步：安装并配置挖矿软件

**对于 ASIC（示例：Bitmain Antminer）：**

1. 登录网页仪表板。
2. 前往 Miner Configuration。
3. 添加矿池信息：
   - URL：`stratum+tcp://zec.2miners.com:1010`（或矿池推荐的接入点）
   - 用户名：`YOUR_WALLET_ADDRESS.WORKER_NAME`
   - 密码：`x`（或按矿池说明填写）
4. 保存并重启矿机。

**对于 GPU（示例：lolMiner）：**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

将 `YOUR_WALLET_ADDRESS` 替换为你的 ZEC 地址，并设置一个工作者名称。如果有可用的区域服务器，请使用这些服务器（例如 `eu.zec.2miners.com:1010`）。

**对于其他软件（例如 GMiner）：**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**测试：**运行 10–15 分钟；检查控制台中的已接受份额和算力。

### 第 5 步：开始挖矿并监控

1. 启动矿机：它会连接到矿池并开始提交份额。
2. 通过以下方式进行监控：
   - 矿池仪表板（无需账户的矿池可通过钱包地址查询）：算力、未支付余额和统计数据。
   - 软件控制台或 ASIC 仪表板：错误、温度（请保持在制造商规定的限值内）。
   - 工具：使用 HiveOS 或 SimpleMining OS 远程管理设备。
3. 收益支付：大多数矿池会在你达到最低支付额时自动付款（例如 0.05 ZEC）。请查看矿池规则。

### 监控 Foundry Zcash 矿池

对于 Foundry Zcash 矿池用户：

- 通过 Foundry 矿池仪表板监控矿机性能。
- 检查：
  - 活跃工作者
  - 报告的算力
  - 已接受的份额
  - 预估奖励
  - 支付状态

由于 Foundry 使用 PPLNS 奖励模式，挖矿奖励取决于矿池奖励时间窗口内贡献的份额，而非仅取决于即时算力。

建议的监控做法：

- 比较 ASIC 仪表板算力和 Foundry 报告的算力。
- 调查被拒绝的份额、过期份额或连接不稳定等问题。
- 保持网络连接稳定，因为停机会减少提交的份额和潜在奖励。

## 获取算力的其他方式

- **托管挖矿：**机器归你所有；由托管设施负责供电、散热，通常也负责维修。你仍可自行选择矿池和收款地址。请参阅 [minezec.org 托管挖矿](https://minezec.org/hosting/)。
- **算力租赁：**在市场上租用 Equihash 算力，并将其连接到矿池。无需安置硬件，但成本可能超过收益，价格也会波动。请参阅 [minezec.org 算力租赁](https://minezec.org/rental/)。

## Sovright：测试网矿池和中继网络

Sovright（sovright.com）运行着一个 Stratum V2 矿池和一个独立的区块中继网络。它们承担不同的任务，因此下文将分别介绍。

### 矿池（mining.sovright.com）

Sovright 的矿池运行在公共 Zcash 测试网（NU6，Stratum V2）上，而非主网。测试网不支付真实的 ZEC。请用它测试矿机配置，而不是赚取收益。

- 无需账户即可开始。将 CPU 或 ASIC Equihash 矿机连接到矿池，你的份额就会显示在实时仪表板上。
- Sovright 还发布了一个开源 Stratum V2 代理，供希望自行选择区块模板、而不是直接使用矿池任务的矿工使用：

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  将矿机连接到代理，而不是直接连接矿池：

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  并使用类似 `yourname.rig1` 的工作者名称。

- Sovright 的透明度页面声明，其对屏蔽交易采用"全部纳入"政策，不同于一些会过滤掉屏蔽交易的矿池。每个区块都会附带一份签名证明，以便独立核查该政策。
- 在 mining.sovright.com 创建账户（通过 Google 或电子邮件登录），即可跟踪你自己的工作者，而不是查看示例仪表板数据。

### 中继网络（relay.sovright.com）

Sovright 还在 Zcash 主网上独立运行公共区块中继网络。矿池挖到区块后，该区块传遍网络的速度决定了它被孤立的概率；孤立区块意味着它在传播竞争中落败，区块奖励也随之损失。该中继网络使用带前向纠错的紧凑区块中继，在 4 个区域之间转发区块。

公共仪表板实时显示其效果：通过中继连接的区域接收新区块所需的时间不到普通点对点 gossip 传播时间的一半，仪表板还会跟踪网络实时孤立率。

这是供矿池运营者使用的基础设施，不面向个人矿工。Sovright 的开源 mining-infra 代码仓库介绍了一个 submitblock 中继网关，可将挖出的区块更快地发送到网状网络，而不必依赖原生 P2P。要接入，请直接联系 Sovright（support@sovright.com），获取中继节点地址和认证密钥。

## 自行挖矿并连接自己的 Zebra 节点

以上所有内容都让矿工连接到别人的 pool。另一种方式是自己运行节点，让挖矿软件向它请求工作。由于 zcashd 已于 2026 年 7 月 18 日停止运行，这里介绍的是 [Zebra](/zcash-tech/zebra-full-node)。

Zebra 的作用范围很小且明确：它会构建区块模板，并通过 RPC 接口接收已求解的区块。哈希计算由挖矿软件完成，而在多名矿工之间分配奖励则是 pool 软件的工作。独自挖矿能否找到区块，取决于你占全网算力的比例；本节不会尝试估算这一点。因此，本页面的介绍不建议大多数用户进行单人挖矿。

这些步骤依据 Zebra Book 中的两个页面：[Mining Zcash（使用 Zebra](https://zebra.zfnd.org/user/mining.html)）和 [Mining with Zebra（使用 Docker](https://zebra.zfnd.org/user/mining-docker.html)），内容截至 2026 年 10 月 8 日。不同版本的键名和默认值会变化，因此在依赖某项设置前，请先查看 Book。

### 设置接收奖励的地址

使用默认设置创建配置文件，然后编辑它：

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

必须指定矿工地址（[Book：矿工地址](https://zebra.zfnd.org/user/mining.html#miner-address)）：

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra 接受透明 P2PKH 或 P2SH 地址、Sapling 地址，或 Unified Address。对于包含多个接收方的 Unified Address，Book 说明 Zebra 只会向一个接收方付款，"优先选择 Orchard，其次是 Sapling，然后是透明接收方"。

同一个 `[mining]` 部分还可以加入两个可选键：

| 键 | 作用 | 限制 |
|---|---|---|
| `extra_coinbase_data` | 在你挖出的每个区块的 coinbase 输入中添加公开标签（例如 pool 名称），并放在 Zebra 自带标记之后（[Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)） | 86 字节。超过此限制时，"Zebra 会拒绝启动" |
| `miner_memo` | 为奖励输出附加屏蔽备忘录。与 `extra_coinbase_data` 不同，它不是公开的：只有持有接收地址 viewing key 的人才能读取（[Book](https://zebra.zfnd.org/user/mining.html#miner-memo)） | 512 字节。只有奖励发给屏蔽接收方时才有效。使用透明地址时，它"会静默地不起作用" |

### 开放 RPC 端口

挖矿软件通过 JSON-RPC 与 Zebra 通信；只有设置监听地址后，该功能才会启用（[Book：RPC 部分](https://zebra.zfnd.org/user/mining.html#rpc-section)）：

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 是 Mainnet 的标准 RPC 端口。`127.0.0.1` 会将端口限制为只能从同一台机器访问。

从 Zebra 2.0.0 版开始，RPC 端口由 cookie 保护，采用的方法与 zcashd 使用的方法类似。RPC 端点启动时，Zebra 会写入 cookie；关闭时则会将其删除。默认情况下，该文件位于 Zebra 的缓存目录中，例如在 Linux 上的 `/home/user/.cache/zebra/.cookie`，文件中包含一行内容：

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` 可以更改文件位置。`rpc.enable_cookie_auth = false` 会关闭这项检查，也会关闭 RPC 端口唯一的身份验证方式：此后，任何能连接到该端口的对象都可以调用它。

### 启动 Zebra 并等待同步

```bash
zebrad
```

Zebra 会从默认位置读取配置。使用 `-c /path/to/zebrad.toml` 指定其他文件。等待同步完成。同步完成后，日志会显示 `sync_percent=100.000%`（[Book：运行 zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)）。[Zebra Full Node](/zcash-tech/zebra-full-node)介绍了硬件和磁盘空间要求。

### 使用 getblocktemplate 检查设置

挖矿软件通过 `getblocktemplate` 调用来获取工作，因此它也是最快的测试方法（[Book：测试设置](https://zebra.zfnd.org/user/mining.html#testing-the-setup)）。将 cookie 文件的内容替换 `__cookie__:PASSWORD`：

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

正常运行的设置会返回一个 `result` 对象，其中包含矿工所需的字段，包括 `previousblockhash`、`coinbasetxn`、`target` 和 `height`。如果设置了 `extra_coinbase_data`，Book 会说明如何在 `coinbasetxn.data` 中找到你的标签。

### 将挖矿软件连接到节点

向挖矿软件或 pool 软件提供 RPC 端点 `127.0.0.1:8232`，以及 cookie 中的用户名和密码。Book 表示，Zebra"支持运行大多数挖矿 pool 软件所需的 RPC 方法"（[Book：运行挖矿 pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)）。

选择软件前，请留意 Book 中的两点说明：

- **s-nomp 仅用于测试。** Book 将 s-nomp 设置称为"实验性"，并指出 s-nomp"与 NU5 不兼容，因此部分挖矿功能已禁用"。其 [Testnet 指南](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html)还指出，s-nomp"尚未针对 NU5 或之后的网络升级进行官方更新"，并建议生产环境的矿工使用支持当前升级的软件。
- **Zebra 提供了现成的软件栈。** Zebra 仓库在 [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) 中提供了 Docker Compose 设置，可启动 Zebra，并同时运行挖矿 pool；如有需要，还可运行 CPU 矿工。该设置使用的 pool 是 s-nomp，默认在 Testnet 上启动，除非你更改设置，因此可将它作为了解各个组件如何协同工作的方式。

### Docker 方案

《Book》最简单的路径是 `zfnd/zebra` Docker 镜像，并通过环境变量传入地址和 RPC 端口（[Book：使用 Zebra 在 Docker](https://zebra.zfnd.org/user/mining-docker.html) 中挖矿）。下面的命令与《Book》中的命令相同，只做了一处改动：它仅在主机的环回地址上发布 RPC 端口，因此其他机器无法访问该端口。

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

这会启动一个 Mainnet 节点，在 Docker 主机上发布 P2P 端口（8233），并将 RPC 端口（8232）限制为只能由主机本身访问。使用以下命令显示 cookie：

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **在 `ZEBRA_RPC__LISTEN_ADDR` 中保留 `0.0.0.0`。** 这是 Zebra 在容器内部监听的地址。Docker 会将已发布的端口转发到容器自己的网络接口，因此，即使连接来自主机，容器内监听 `127.0.0.1` 的 Zebra 也无法收到连接。`127.0.0.1:` 位于 `-p` 前面，正是它让端口不会暴露到网络上。
- **Book 中的命令**使用 `-p 8232:8232` 发布 RPC 端口，这会在主机的每个网络接口上开放该端口。
- **要在 Testnet 上练习，**请添加 `-e ZEBRA_NETWORK__NETWORK="Testnet"`，设置 `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`，发布 `-p 18233:18233` 和 `-p 127.0.0.1:18232:18232`，并提供一个 Testnet 地址。Mainnet 地址会阻止 Zebra 在 Testnet 上启动，反之亦然。

向矿工付款以及处理钱包不在本节范围内。钱包相关内容请参阅 [Zallet](/zcash-tech/zallet)。

## 提示与最佳实践

- **盈利能力：**使用计算器（WhatToMine、[minezec.org 计算器](https://minezec.org/calculator/)）。估算数字会随 ZEC 价格、全网算力和电费变化。目前估算时可参考的机器是 Z15 Pro。
- **隐私：**优先使用统一地址（`u1…`）和无需账户的 pool。收到透明地址付款后，应尽快将资金转入屏蔽地址。避免重复使用地址。
- **安全：**使用强密码；在 pool 和钱包上启用 2FA。切勿分享私钥。更改 ASIC 的默认凭据。
- **故障排查：**如果没有份额，请检查防火墙、杀毒软件或配置是否错误。可加入 [forum.zcashcommunity.com](https://forum.zcashcommunity.com) 或 Reddit r/zec 等论坛。
- **监控：**比较 ASIC 仪表板显示的算力与 pool 报告的算力。调查被拒绝或过期的份额。保持连接稳定。
- **环境：**挖矿会消耗能源；条件允许时请使用可再生能源。在气候较冷的地区，回收利用热量可以抵消部分成本。
- **更新：**Zcash 仍在持续演进。请查看官方来源了解网络变化。

## 相关页面

- [Zcash 挖矿 Pools](/using-zcash/zcash-mining-pools) — pool 列表和比较
- [Zcash 货币政策](/zcash-tech/zcash-monetary-policy) — 区块奖励和发行量
- [钱包](/using-zcash/wallets) — 选择用于收款的钱包
- [Zebra 全节点](/zcash-tech/zebra-full-node) — 运行自己的节点
- [minezec.org](https://minezec.org/) — 注重隐私的挖矿指南（自建、托管、租赁、无需账户的 pool）
