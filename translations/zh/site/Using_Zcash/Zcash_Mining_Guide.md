<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Zcash 挖矿指南：使用个人硬件加入矿池

将你的 Equihash ASIC（或业余用途的 GPU）连接到矿池，与其他矿工共享算力，并稳定获得 ZEC 收益，而不用等上好几年才挖到一个独立区块。

> **延伸阅读**  
> 如需了解家庭挖矿（包括 240 V 电源和热量再利用）、无需账户或 KYC 的矿池、屏蔽收益、托管挖矿和算力租赁，请参阅 [minezec.org](https://minezec.org/) 上这份以隐私为重点的配套实用指南。它是一项独立的社区资源。

## 简而言之

* Zcash 使用 [Equihash](/zcash-tech/equihash) 工作量证明。ASIC 主导着网络，因此 GPU 主要用于业余爱好和测试。
* 小规模设备很少能通过独立挖矿找到区块。矿池会汇集算力，并按比例向你分配其挖到的每个区块的奖励。
* 你需要 3 样东西：用于接收收益的 Zcash 钱包地址、挖矿硬件和挖矿软件（或 ASIC 内置的仪表板）。
* 如果矿池支持，请优先使用统一（`u1…`）地址接收屏蔽收益。收到透明收益后，应尽快将其屏蔽。
* 矿池在手续费（通常为 0–3%）、收益分配方式（PPLNS、PPS+、TIDES 等）、最低支付金额、屏蔽支持和服务器位置方面各不相同。
* 先检查盈利能力：电价、硬件成本和 ZEC 价格决定挖矿是否能带来收益。
* 进阶方案：运行自己的 Zebra 或 [Zakura](/zcash-tech/zakura-node) 节点，通过其 `getblocktemplate` RPC 挖矿。

## 核心说明

挖矿是生成新的 Zcash 区块的方式。矿工竞相解开 Equihash 谜题；第一个找到有效解的人会添加下一个区块并获得区块奖励。你贡献的算力越多，获胜的机会就越大，但以当前网络的规模来看，单台家用矿机几乎不可能独自获胜。

矿池解决了这个问题。矿池会把较小的工作任务（称为份额）分配给每位矿工。每份被接受的份额都证明你贡献了算力。矿池中任何人找到区块后，奖励会按照份额进行分配；当你的余额达到矿池的最低支付金额后，收益就会自动支付给你。

以下 5 个部分将分步介绍如何设置：

1. 用于接收收益的钱包地址。
2. 硬件：主要使用 Equihash ASIC（GPU 仅适用于业余爱好或测试）。
3. 矿池（可选择需要账户或无需账户的矿池）。
4. 将挖矿软件连接到矿池的 Stratum 服务器，并将 `YOUR_ADDRESS.WORKER_NAME` 设为用户名。
5. 监控：已接受的份额、算力、温度和未支付余额。

## 简介

Zcash（ZEC）是一种注重隐私的加密货币，挖矿使用 Equihash 工作量证明算法。挖掘 Zcash 需要使用计算能力解决复杂的数学问题、验证交易并保护网络，以此换取 ZEC 奖励。由于网络难度很高，大多数用户不适合独立挖矿。加入矿池，将你的算力与他人汇集起来，是稳定获得奖励的最佳方式。

本指南重点介绍使用个人硬件挖掘 Zcash。ASIC 的效率远高于 GPU。请使用 [WhatToMine](https://whattomine.com/) 等工具或 [minezec.org 计算器](https://minezec.org/calculator/)检查盈利能力，因为电费、硬件价格和 ZEC 价格都会影响结果。挖矿对某些人来说可能无利可图；请了解当地法规和电价。

### 区块时间和奖励

NU7 激活了 ZIP 218，将目标区块时间从 75 秒缩短至 25 秒（每天 3,456 个区块），并将区块补贴设为 0.52083333 ZEC。每笔补贴中，80% 分配给矿工（约 0.4167 ZEC），12% 分配给由持币者控制的基金，8% 分配给 Zcash Community Grants。由于区块生成频率提高了 3 倍，每日发行量与 NU7 之前大致相同。减半间隔为 5,040,000 个区块。完整时间表请参阅 [Zcash 货币政策](/start-here/zcash-monetary-policy)。

对矿工而言，这意味着区块和矿池份额会更频繁地到来，但每次奖励会更少。你预计能获得的每日奖励份额仍取决于你的算力占整个网络算力的比例。

## 要求

### 硬件

**ASIC 挖矿（推荐）：**

- 兼容 Equihash 的 ASIC，例如 Bitmain Antminer Z15 Pro（约 840 kSol/s，约 2,780 W）或更早的 Z15 系列设备。
- 目前的全尺寸 Equihash ASIC 通常需要专用的 200–240 V 电路（类似烘干机的电源插座）。请为持续负载和规范的电气安装做好规划。
- 这些机器噪音很大（约 75 dB），会产生大量热量。适合放在车库、工作间或室外等专用场所。在较冷的月份，可以将热量用于空间供暖。
- 请从信誉良好的渠道购买。较小、功耗较低的新型家用设备正在研发中；购买前请核实规格。

**GPU 挖矿（仅适合业余爱好或测试）：**

- NVIDIA 或 AMD GPU，显存至少为 4 GB VRAM（例如 RTX 3060 或类似型号）。
- 效率远低于 ASIC。多 GPU 矿机可以达到一般的算力，但从盈利角度看并不具备竞争力。
- 需要配备合适的主板、足够的电源和良好的散热。

**通用要求：**稳定的互联网连接，以及用于设置和监控的计算机。ASIC 主导着网络。

### 软件

- **操作系统：**Windows 10/11 或 Linux（建议使用 Ubuntu，稳定性较好）。
- **挖矿软件：**
  - 对于 ASIC：使用制造商内置的固件/仪表板（例如 Bitmain 的网页界面）。
  - 对于 GPU：lolMiner（支持 AMD/NVIDIA）、GMiner 或 miniZ（专注于 NVIDIA）。请从官方 GitHub 代码仓库下载（例如 github.com/Lolliedieb/lolMiner-releases）。
- **钱包：**用于接收收益的 Zcash 钱包。推荐：
  - 屏蔽/统一地址：ZODL Wallet、Zingo（手机/桌面版）、Zkool（手机/桌面版）。
  - 如果矿池支持，请优先使用统一地址（`u1…`）接收屏蔽收益。
  - 透明（`t1…`）地址更简单，但隐私性较差 — 请尽快将资金屏蔽。
  - 请从 [wallets](/using-zcash/wallets) 下载。请妥善备份助记词。

### 其他

- **电力：**仔细计算成本。一台 Z15 Pro 的持续功耗约为 2.8 kW。
- **杀毒软件：**设置期间请关闭杀毒软件，因为它可能会将矿工程序误报为威胁。
- **隐私提示：**新挖出的币在链上没有购买记录。但链下仍可能留下信息（硬件购买记录、电费账单、矿池获取的 IP 地址）。实际可行时，请优先选择无需账户的矿池并使用屏蔽收益。

## 加入矿池的分步指南

### 第 1 步：设置你的 Zcash 钱包

1. 从 Zcash 官方网站 [wallets](/using-zcash/wallets) 下载并安装钱包。
2. 创建新钱包并妥善备份助记词。
3. 生成一个收款地址。如果矿池支持，请优先使用统一（`u1…`）地址接收屏蔽收益。记下该地址。
4. 如果使用透明地址（`t1…`），请仅用于挖矿，并尽快将资金屏蔽。

### 第 2 步：准备硬件

**对于 ASIC：**

1. 将 ASIC 连接到合适的 200–240 V 电路和以太网。
2. 使用网络扫描器或制造商提供的工具查找其 IP 地址。
3. 访问网页仪表板（默认凭据通常是 root/root — 请更改）。

**对于 GPU（仅适合业余用途）：**

1. 在电脑中安装 GPU 并更新驱动程序（NVIDIA：GeForce Experience；AMD：Radeon Software）。
2. 如果熟悉超频，可进行超频（使用 MSI Afterburner 保持稳定；建议将核心频率提高 100–200，显存频率降低 500，以提高效率）。

> **警告：**确保通风良好。挖矿会产生大量热量。请从小规模开始测试。

### 第 3 步：选择并加入矿池

矿池会分配工作，并根据你贡献的算力分享奖励。选择时，请考虑手续费（通常为 0–3%）、收益分配方式、最低支付金额、屏蔽/统一地址支持、服务器位置（低延迟）、可靠性，以及是否要求账户或 KYC。

**社区使用的矿池。**手续费、最低支付金额和规则都可能变化 — 请在各矿池网站上确认：

- **2Miners**（zec.2miners.com）：手续费约 1%，PPLNS（提供独立挖矿选项），无需注册。
- **F2Pool**（zec.f2pool.com）：PPS+ 类收益分配方式，支持多种币种。
- **ViaBTC**（zec.viabtc.com）：提供 PPS+/PPLNS 选项，服务器遍布全球。
- **AntPool**（zec.antpool.com）：与 Bitmain 相关，适合 ASIC。
- **Foundry Zcash Pool**（foundrydigital.com/foundry-zcash-pool/）：由 Foundry Digital 运营的专业 Zcash 挖矿池。采用 PPLNS 收益分配方式，提供透明的奖励追踪和企业级支持。最适合机构和大规模 ASIC 矿工；需要进行账户验证。
- **Luxor**：成熟的矿池，提供 FPPS 选项。
- **Sovright**（mining.sovright.com）：基于 Stratum V2 构建的 Zcash 矿池，以公共测试网形式运行。目前尚无真实的 ZEC 收益，因此请将其用于测试你的设置，而非获取收入。详情请参阅下方专门章节。
- 其他：Kryptex Pool、Sluicey，以及规模较小的无需账户矿池。

如需查找以无需账户或免 KYC 矿池为主的隐私导向目录（包括提供屏蔽 coinbase 或 `u1` 收益的选项），请参阅 [minezec.org/pools](https://minezec.org/pools/)。实际可行时，请优先选择规模较小的矿池，以支持去中心化。请务必在矿池官网核实当前的 Stratum 端点、手续费和收益规则。

1. 访问矿池网站（对于无需账户的矿池，请记下 Stratum 地址）。
2. 如果需要，请创建账户；否则直接使用你的钱包地址。
3. 添加你的 Zcash 钱包地址以接收收益。
4. 记下你所在地区对应的矿池 Stratum 服务器和端口。

### 第 4 步：安装并配置挖矿软件

**对于 ASIC（示例：Bitmain Antminer）：**

1. 登录网页仪表板。
2. 前往 Miner Configuration。
3. 添加矿池信息：
   - URL：`stratum+tcp://zec.2miners.com:1010`（或矿池推荐的端点）
   - 用户名：`YOUR_WALLET_ADDRESS.WORKER_NAME`
   - 密码：`x`（或按矿池要求填写）
4. 保存并重启矿机。

**对于 GPU（示例：lolMiner）：**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

将 `YOUR_WALLET_ADDRESS` 替换为你的 ZEC 地址，并设置矿工名称。有可用的区域服务器时，请使用区域服务器（例如 `eu.zec.2miners.com:1010`）。

**对于其他软件（例如 GMiner）：**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**测试：**运行 10–15 分钟；检查控制台中的已接受份额和算力。

### 第 5 步：开始挖矿并监控

1. 启动矿工程序：它会连接到矿池并开始提交份额。
2. 通过以下方式监控：
   - 矿池仪表板（无需账户的矿池可通过钱包地址查询）：算力、未支付余额和统计数据。
   - 软件控制台或 ASIC 仪表板：查看错误和温度（确保温度处于制造商规定的范围内）。
   - 工具：使用 HiveOS 或 SimpleMining OS 进行远程矿机管理。
3. 收益支付：大多数矿池会在余额达到最低支付金额（例如 0.05 ZEC）时自动付款。请查看矿池规则。

### 监控 Foundry Zcash Pool

对于 Foundry Zcash Pool 用户：

- 通过 Foundry 矿池仪表板监控矿工的运行情况。
- 检查：
  - 活跃矿工
  - 报告的算力
  - 已接受的份额
  - 预估奖励
  - 收益支付状态

由于 Foundry 使用 PPLNS 奖励模型，挖矿收益取决于矿池奖励时间窗口内贡献的份额，而非仅取决于即时算力。

建议的监控做法：

- 将 ASIC 仪表板上的算力与 Foundry 报告的算力进行比较。
- 调查被拒绝的份额、过期份额或连接不稳定的问题。
- 保持网络连接稳定，因为停机会减少提交的份额和潜在收益。

## 获取算力的其他方式

- **托管挖矿：**你拥有矿机；由设施负责供电、散热，通常也负责维修。你仍可自行选择矿池和收款地址。请参阅 [minezec.org 托管挖矿](https://minezec.org/hosting/)。
- **算力租赁：**在市场上租用 Equihash 算力，并将其连接到矿池。无需安置硬件，但成本可能高于收益，价格也会波动。请参阅 [minezec.org 算力租赁](https://minezec.org/rental/)。

## Sovright：测试网矿池和中继网络

Sovright（sovright.com）运营 Stratum V2 挖矿池和一个独立的区块中继网络。两者的用途不同，因此下文分别介绍。

### 挖矿池（mining.sovright.com）

Sovright 的矿池运行在公共 Zcash 测试网（NU6、Stratum V2）上，而非主网。测试网不会支付真实的 ZEC。请用它测试矿工配置，而非赚取收益。

- 开始使用无需账户。将 CPU 或 ASIC Equihash 矿工连接到矿池，你的份额就会显示在实时仪表板上。
- Sovright 还发布了开源的 Stratum V2 代理，供希望自行选择区块模板、而非直接使用矿池任务的矿工使用：

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  将矿工连接到代理，而不是直接连接到矿池：

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  并使用类似 `yourname.rig1` 的矿工名称。

- Sovright 的透明度页面声明了对屏蔽交易实行 "全部纳入" 政策，这与一些会过滤屏蔽交易的矿池不同。每个区块都有一份签名证明，供他人独立核查该政策。
- 在 mining.sovright.com 创建账户（Google 或使用电子邮件登录），即可追踪自己的矿工，而不是查看示例仪表板数据。

### 中继网络（relay.sovright.com）

Sovright 还在 Zcash 主网上独立运营公共区块中继网络。当矿池找到区块后，该区块多快传到网络的其他部分，决定了它成为孤块的概率。成为孤块意味着它在传播竞争中落败，无法获得相应奖励。该中继通过紧凑区块中继和前向纠错，在 4 个地区之间转发区块。

公共仪表板会实时显示其效果：接入中继的地区收到新区块的时间远低于普通点对点 gossip 所需时间，仪表板也会追踪网络的实时孤块率。

这是供矿池运营者使用的基础设施，而非面向个人矿工。Sovright 的开源 mining-infra 代码仓库介绍了 submitblock 中继网关，可将找到的区块更快地传入网状网络，速度超过原生 P2P。要接入，请直接联系 Sovright（support@sovright.com），获取中继节点地址和认证密钥。

## 针对自己的 Zebra 节点挖矿

以上内容都是让你的矿工连接到别人的 pool。另一种方式是自己运行节点，并让挖矿软件向它请求工作。由于 zcashd 于 2026 年 7 月 18 日停止运行，这意味着要运行 [Zebra](/zcash-tech/zebra-full-node)，也就是本节介绍的节点。

Zebra 的职责范围很小且明确：它构建区块模板，并通过 RPC 接口接收已解出的区块。哈希计算由挖矿软件完成，而在多名矿工之间分配奖励则由 pool 软件负责。独自挖矿能否找到区块，取决于你占全网算力的比例；本节不尝试估算这一点。因此，本页的介绍不建议大多数用户进行单人挖矿。

以下步骤依据 Zebra Book 的两个页面：[Mining Zcash with Zebra](https://zebra.zfnd.org/user/mining.html) 和 [Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)，内容以 2026 年 10 月 8 日为准。不同版本的键名和默认值可能会变化，因此依赖这些内容前请先查看 Book。

### 设置接收奖励的地址

使用默认设置创建配置文件，然后进行编辑：

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

必须设置矿工地址（[Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)）：

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra 接受透明 P2PKH 或 P2SH 地址、Sapling 地址或统一地址。对于包含多个接收方的统一地址，Book 说明 Zebra 只会支付给一个接收方，"优先选择 Orchard，其次是 Sapling，然后是透明接收方"。

同一个 `[mining]` 部分中还可以设置两个可选键：

| 键 | 作用 | 限制 |
|---|---|---|
| `extra_coinbase_data` | 在你挖出的每个区块的 coinbase 输入中添加公开标签，例如 pool 名称，位置在 Zebra 自带的标记之后（[Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)） | 86 字节。超过限制时，"Zebra 会拒绝启动" |
| `miner_memo` | 为奖励输出附加屏蔽备忘录。与 `extra_coinbase_data` 不同，它不是公开的：只有持有接收地址 viewing key 的人才能读取（[Book](https://zebra.zfnd.org/user/mining.html#miner-memo)） | 512 字节。仅当奖励发往屏蔽接收方时才有效。使用透明地址时，它"会静默地不起作用" |

### 开启 RPC 端口

挖矿软件通过 JSON-RPC 与 Zebra 通信；只有设置监听地址后，该功能才会开启（[Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)）：

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 是 Mainnet 上的标准 RPC 端口。`127.0.0.1` 会将端口限制为只能从同一台机器访问。

从 Zebra 2.0.0 开始，RPC 端口由 cookie 保护，采用了与 zcashd 类似的方法。Zebra 会在 RPC 端点启动时写入 cookie，并在关闭时删除它。默认情况下，该文件位于 Zebra 的缓存目录中，例如在 Linux 上的 `/home/user/.cache/zebra/.cookie`，内容为一行：

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` 可更改文件位置。`rpc.enable_cookie_auth = false` 会关闭检查；这样一来，RPC 端口唯一的身份验证也被关闭：任何能够访问该端口的对象都可以调用它。

### 启动 Zebra 并等待同步完成

```bash
zebrad
```

Zebra 会从默认位置读取配置。传入 `-c /path/to/zebrad.toml` 可使用其他文件。等待同步完成。完成后，日志会显示 `sync_percent=100.000%`（[Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)）。[Zebra Full Node](/zcash-tech/zebra-full-node) 介绍了硬件和磁盘空间要求。

### 使用 getblocktemplate 检查

`getblocktemplate` 是挖矿软件获取工作任务时调用的方法，因此也是最快的测试方式（[Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)）。将 cookie 文件的内容填入 `__cookie__:PASSWORD` 所在位置：

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

配置正常时会返回一个 `result` 对象，其中包含矿工所需的字段，包括 `previousblockhash`、`coinbasetxn`、`target` 和 `height`。如果设置了 `extra_coinbase_data`，Book 说明了如何在 `coinbasetxn.data` 中找到你的标签。

### 将挖矿软件连接到节点

向挖矿软件或 pool 软件提供 RPC 端点 `127.0.0.1:8232`，以及 cookie 中的用户名和密码。Book 表示，Zebra "支持运行大多数挖矿 pool 软件所需的 RPC 方法"（[Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)）。

选择软件前，请留意 Book 中的两点说明：

- **s-nomp 仅用于测试。** Book 将 s-nomp 设置称为"实验性"，并指出 s-nomp "与 NU5 不兼容，因此部分挖矿功能已禁用"。其 [Testnet guide](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) 还补充说，s-nomp "尚未针对 NU5 或之后的网络升级进行官方更新"，并建议生产环境中的矿工使用支持当前升级的 pool 软件。
- **Zebra 提供现成的软件栈。** Zebra 仓库包含一个 Docker Compose 配置，位于 [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining)，可启动 Zebra，并同时运行挖矿 pool；如果你提出要求，还会启动 CPU 矿工。其中的 pool 使用 s-nomp，默认在 Testnet 上启动，除非你更改设置，因此可将它作为了解各个组件如何协同工作的方式。

### Docker 路线

Book 中最简便的方式是使用 `zfnd/zebra` Docker 镜像，并通过环境变量传入地址和 RPC 端口（[Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)）。下面的命令与 Book 中的命令只有一处不同：它仅在主机的 loopback 地址上发布 RPC 端口，因此其他机器无法访问。

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

该命令会启动一个 Mainnet 节点，在 Docker 主机上发布 P2P 端口（8233），并将 RPC 端口（8232）限制为只能从主机本身访问。使用以下命令查看 cookie：

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **在 `ZEBRA_RPC__LISTEN_ADDR` 中保留 `0.0.0.0`。** 这是 Zebra 在容器内监听的地址。Docker 会将已发布的端口转发到容器自己的网络接口，因此即使从主机连接，在容器内监听 `127.0.0.1` 的 Zebra 也无法收到连接。`-p` 前面的 `127.0.0.1:` 会让端口不对网络开放。
- **Book 中的命令**使用 `-p 8232:8232` 发布 RPC 端口，这会在主机的每个网络接口上开放该端口。
- **要在 Testnet 上练习，**添加 `-e ZEBRA_NETWORK__NETWORK="Testnet"`，设置 `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`，发布 `-p 18233:18233` 和 `-p 127.0.0.1:18232:18232`，并提供一个 Testnet 地址。Mainnet 地址会阻止 Zebra 在 Testnet 上启动，反之亦然。

向矿工支付奖励以及处理钱包不在本节范围内。钱包相关内容请参见 [Zallet](/zcash-tech/zallet)。

## 提示和最佳实践

- **盈利能力：**使用计算器（WhatToMine、[minezec.org calculator](https://minezec.org/calculator/)）。数值会随 ZEC 价格、全网算力和电价而变化。Z15 Pro 是当前用于估算的参考机器。
- **隐私：**优先使用统一（`u1…`）地址和无需账户的 pool。及时将透明支付转入屏蔽地址。避免重复使用地址。
- **安全：**使用强密码；在 pool 和钱包上启用 2FA。切勿分享私钥。更改 ASIC 的默认凭据。
- **故障排查：**如果没有提交份额，请检查防火墙、杀毒软件或配置是否错误。加入 [forum.zcashcommunity.com](https://forum.zcashcommunity.com) 或 Reddit r/zec 等论坛。
- **监控：**比较 ASIC 仪表板上的算力与 pool 报告的算力。调查被拒绝或过期的份额。保持网络连接稳定。
- **环境：**挖矿会消耗能源；尽可能使用可再生能源。在较冷的地区，回收热量可以抵消部分成本。
- **更新：**Zcash 持续演进。请查看官方来源，了解网络变更。

## 相关页面

- [Zcash 挖矿池](/using-zcash/zcash-mining-pools) — pool 列表和比较
- [Zcash 货币政策](/start-here/zcash-monetary-policy) — 区块奖励和发行
- [钱包](/using-zcash/wallets) — 选择用于接收支付的钱包
- [Zebra 全节点](/zcash-tech/zebra-full-node) — 运行自己的节点
- [minezec.org](https://minezec.org/) — 注重隐私的挖矿指南（家庭挖矿、托管、租赁、无需账户的 pool）
