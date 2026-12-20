<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash 挖矿指南：使用个人硬件加入矿池

将你的 Equihash ASIC（或用于爱好的 GPU）连接到矿池，与其他矿工共同分担工作并获得稳定的 ZEC收益，而不必为了独自挖出一个区块等待数年。

> **延伸阅读**  
> 如需了解面向隐私的补充指南，内容涵盖家庭挖矿（包括 240 V 供电和热量再利用）、无需账户 / 无需 KYC 的矿池、屏蔽收益、托管挖矿和算力租赁，请参阅 [minezec.org](https://minezec.org/)。这是一个独立的社区资源。

## TL;DR

* Zcash 使用 [Equihash](/zcash-tech/equihash)工作量证明。ASIC 主导着网络，因此 GPU 主要用于爱好者挖矿和测试。
* 小型设备独自挖矿几乎找不到区块。矿池会汇集算力，并按比例分配其挖出的每个区块的收益。
* 你需要 3 样东西：用于接收收益的 Zcash钱包地址、挖矿硬件，以及挖矿软件（或 ASIC 内置的仪表板）。
* 如果矿池支持，请优先使用统一（`u1…`）地址接收屏蔽收益。收到透明收益后应尽快将其屏蔽。
* 各矿池在手续费（通常为 0–3%）、收益分配方式（PPLNS、PPS+、TIDES等）、最低支付额、是否支持屏蔽交易以及服务器位置方面各不相同。
* 先检查盈利能力：电价、硬件成本和 ZEC价格决定挖矿是否有收益。
* 进阶方案：运行自己的 Zebra全节点，并通过它的 `getblocktemplate` RPC 挖矿。

## 核心说明

挖矿是 Zcash新区块的生成方式。矿工竞相解决 Equihash难题；第一个找到有效解的矿工会添加下一个区块并获得区块奖励。你贡献的算力越多，获胜的机会就越高，但以当前网络的算力来看，单台家用设备几乎不可能独自获胜。

矿池解决了这个问题。矿池会把较小的工作任务（称为 shares）分配给每个矿工。每个被接受的 share 都能证明你贡献了算力。当矿池中的任何人挖出一个区块时，奖励会根据 shares 进行分配；当你的余额达到矿池的最低支付额后，收益就会自动支付给你。

以下按步骤介绍设置过程中的 5 个部分：

1. 用于接收收益的钱包地址。
2. 硬件：主要是 Equihash ASIC（GPU 仅用于爱好或测试）。
3. 矿池（可以选择需要账户或无需账户的矿池）。
4. 连接到矿池 stratum 服务器的挖矿软件，用户名使用 `YOUR_ADDRESS.WORKER_NAME`。
5. 监控项目：已接受的 shares、算力、温度和未支付余额。

## 简介

Zcash（ZEC）是一种注重隐私的加密货币，挖矿时使用 Equihash工作量证明算法。挖矿 Zcash需要使用计算能力解决复杂的数学问题、验证交易并保障网络安全，以此获得 ZEC奖励。由于网络难度很高，不建议大多数用户独自挖矿。加入矿池，将你的算力与其他人汇集起来，是稳定获得奖励的最佳方式。

本指南介绍使用个人硬件挖矿 Zcash。ASIC 的效率远高于 GPU。请使用 [WhatToMine](https://whattomine.com/)等工具或 [minezec.org calculator](https://minezec.org/calculator/)检查盈利能力，因为电费、硬件价格和 ZEC价格都会影响结果。挖矿并非对所有人都有利可图；请了解当地法规和电价。

### 区块时间和奖励

NU7激活了 ZIP 218，将目标区块时间从 75 秒缩短至 25 秒（每天 3,456 个区块），并将区块补贴设为 0.52083333 ZEC。每笔补贴中，80% 分配给矿工（约 0.4167 ZEC），12% 分配给由 coinholder 控制的基金，8% 分配给 Zcash Community Grants。每日发行量与 NU7之前大致相同，因为区块生成频率提高了 3 倍。减半间隔为 5,040,000 个区块。完整时间表请参阅 [Zcash货币政策](/zcash-tech/zcash-monetary-policy)。

对矿工来说，这意味着区块和矿池 shares 会更频繁地到来，但每次奖励更少。你预计获得的每日奖励份额仍取决于你的算力与整个网络算力的对比。

## 要求

### 硬件

**ASIC 挖矿（推荐）：**

- 支持 Equihash 的 ASIC，例如 Bitmain Antminer Z15 Pro（约 840 kSol/s，约 2,780 W）或更早期的 Z15 系列设备。
- 目前的全尺寸 Equihash ASIC 通常需要专用的 200–240 V 电路（类似烘干机的电源插座）。请为持续负载和规范的电气安装做好准备。
- 这些机器噪声很大（约 75 dB），并会产生大量热量。适合放在车库、工作间或室外等专用空间。在较冷的月份，可以将热量再利用于空间供暖。
- 请从信誉良好的来源购买。新型小尺寸 / 低功耗家用设备正在开发中；购买前请核实规格。

**GPU 挖矿（仅供爱好 / 测试）：**

- NVIDIA 或 AMD GPU，至少配备 4 GB VRAM（例如 RTX 3060 或类似型号）。
- 效率远低于 ASIC。多 GPU 设备可以达到一定算力，但在盈利能力方面缺乏竞争力。
- 需要合适的主板、足够的电源和良好的散热。

**通用要求：**稳定的互联网连接，以及用于设置和监控的电脑。ASIC 主导着网络。

### 软件

- **操作系统：**Windows 10/11 或 Linux（推荐 Ubuntu，稳定性更好）。
- **挖矿软件：**
  - ASIC：使用制造商内置的固件 / 仪表板（例如 Bitmain 的网页界面）。
  - GPU：lolMiner（支持 AMD/NVIDIA）、GMiner 或 miniZ（专为 NVIDIA 设计）。请从官方 GitHub代码仓库下载（例如 github.com/Lolliedieb/lolMiner-releases）。
- **钱包：**用于接收收益的 Zcash钱包。推荐：
  - 屏蔽 / 统一：ZODL Wallet、Zingo（移动端 / 桌面端）、Zkool（移动端 / 桌面端）。
  - 如果矿池支持，请优先使用统一地址（`u1…`）接收屏蔽收益。
  - 透明（`t1…`）地址更简单，但隐私性较低——收到资金后应尽快将其屏蔽。
  - 请从 [wallets](/using-zcash/wallets) 下载。妥善备份你的助记词。

### 其他

- **电力：**请仔细计算成本。Z15 Pro 持续运行时的功耗约为 2.8 kW。
- **防病毒软件：**设置期间请禁用，因为它可能会将挖矿软件识别为威胁。
- **隐私提示：**新挖出的币没有链上购买记录。但链下信号（硬件购买记录、电费账单、连接矿池时使用的 IP 地址）仍可能存在。在实际可行的情况下，请优先选择无需账户的矿池和屏蔽收益。

## 加入矿池的分步指南

### 第 1 步：设置你的 Zcash钱包

1. 从 Zcash 官方网站 [wallets](/using-zcash/wallets) 下载并安装钱包。
2. 创建新钱包并妥善备份助记词。
3. 生成一个收款地址。如果矿池支持，请优先选择统一（`u1…`）地址来接收屏蔽收益。记下该地址。
4. 如果使用透明地址（`t1…`），请仅将其用于挖矿，并尽快将资金屏蔽。

### 第 2 步：准备硬件

**对于 ASIC：**

1. 将 ASIC 连接到合适的 200–240 V 电路和以太网。
2. 使用网络扫描器或制造商提供的工具查找其 IP 地址。
3. 打开网页仪表板（默认凭据通常为 root/root——请修改）。

**对于 GPU（仅供爱好）：**

1. 在电脑中安装 GPU 并更新驱动程序（NVIDIA：GeForce Experience；AMD：Radeon Software）。
2. 如果有经验，可以超频（使用 MSI Afterburner 保持稳定；建议将核心频率提高 +100-200，并将显存频率降低 -500，以提高能效）。

> **警告：**确保通风良好。挖矿会产生大量热量。请从小规模开始测试。

### 第 3 步：选择并加入矿池

矿池会分配工作，并根据你贡献的算力分享奖励。选择时请考虑手续费（通常为 0–3%）、收益分配方式、最低支付额、是否支持屏蔽 / 统一地址、服务器位置（低延迟）、可靠性，以及是否要求账户或 KYC。

**社区使用的矿池。**手续费、最低支付额和规则可能会变化——请在各矿池网站上确认：

- **2Miners**（zec.2miners.com）：手续费约 1%，PPLNS（提供 solo 选项），无需注册。
- **F2Pool**（zec.f2pool.com）：采用 PPS+ 类型的方式，支持多种币。
- **ViaBTC**（zec.viabtc.com）：提供 PPS+/PPLNS 选项，设有全球服务器。
- **AntPool**（zec.antpool.com）：与 Bitmain 有关联，适合 ASIC。
- **Foundry Zcash Pool**（foundrydigital.com/foundry-zcash-pool/）：由 Foundry Digital 运营的专业 Zcash矿池。采用 PPLNS收益分配方式，提供透明的奖励追踪和企业级支持。最适合机构和大型 ASIC 矿工；需要验证账户。
- **Luxor**：成熟的矿池，提供 FPPS 选项。
- **Sovright**（mining.sovright.com）：基于 Stratum V2 构建的 Zcash矿池，以公开测试网形式运行。目前尚无真实的 ZEC收益支付，因此请将它用于测试设置，而不是获取收益。详情请参阅下方专门章节。
- 其他矿池：Kryptex Pool、Sluicey，以及规模较小的无需账户选项。

如需查看优先列出无需账户 / 无需 KYC 矿池的隐私导向目录（包括支持屏蔽 coinbase 或 `u1`收益的选项），请参阅 [minezec.org/pools](https://minezec.org/pools/)。在实际可行的情况下，请优先选择规模较小的矿池，以支持去中心化。请务必在矿池官网核实当前的 stratum 端点、手续费和收益支付规则。

1. 访问矿池网站（如果选择无需账户的矿池，请记下 stratum 地址）。
2. 如果需要，请创建账户；否则直接使用你的钱包地址。
3. 添加你的 Zcash钱包地址以接收收益。
4. 记下适用于你所在地区的矿池 stratum 服务器和端口。

### 第 4 步：安装并配置挖矿软件

**对于 ASIC（示例：Bitmain Antminer）：**

1. 登录网页仪表板。
2. 前往 Miner Configuration。
3. 添加矿池信息：
   - URL：`stratum+tcp://zec.2miners.com:1010`（或矿池推荐的端点）
   - 用户名：`YOUR_WALLET_ADDRESS.WORKER_NAME`
   - 密码：`x`（或按矿池的说明填写）
4. 保存并重启矿机。

**对于 GPU（示例：lolMiner）：**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

将 `YOUR_WALLET_ADDRESS` 替换为你的 ZEC地址，并设置一个 worker 名称。如果有可用的区域服务器，请使用它们（例如 `eu.zec.2miners.com:1010`）。

**对于其他软件（例如 GMiner）：**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**测试：**运行 10–15 分钟；检查控制台中是否有已接受的 shares 以及算力信息。

### 第 5 步：开始挖矿并监控

1. 启动矿机：它会连接到矿池并开始提交 shares。
2. 通过以下方式监控：
   - 矿池仪表板（无需账户的矿池可通过钱包地址查询）：查看算力、未支付余额和统计信息。
   - 软件控制台或 ASIC 仪表板：查看错误和温度（请保持在制造商规定的限制内）。
   - 工具：使用 HiveOS 或 SimpleMining OS 远程管理矿机。
3. 收益支付：大多数矿池会在余额达到最低支付额时自动付款（例如 0.05 ZEC）。请查看矿池规则。

### 监控 Foundry Zcash Pool

对于 Foundry Zcash Pool 用户：

- 通过 Foundry矿池仪表板监控矿机表现。
- 查看：
  - 活跃的 workers
  - 报告的算力
  - 已接受的 shares
  - 预估收益
  - 收益支付状态

由于 Foundry 使用 PPLNS奖励模型，挖矿收益取决于奖励周期内贡献的 shares，而非仅取决于即时算力。

建议的监控做法：

- 将 ASIC 仪表板上的算力与 Foundry 报告的算力进行比较。
- 排查被拒绝的 shares、过期的 shares 或连接不稳定的问题。
- 保持网络连接稳定，因为停机会减少提交的 shares 和潜在收益。

## 获取算力的其他方式

- **托管挖矿：**你拥有机器，由托管设施负责供电、散热，通常也负责维修。你仍然可以自行选择矿池和收益地址。请参阅 [minezec.org hosted mining](https://minezec.org/hosting/)。
- **算力租赁：**在市场上租用 Equihash算力，并将其连接到矿池。无需安置硬件，但成本可能超过收益，价格也会变动。请参阅 [minezec.org hashrate rental](https://minezec.org/rental/)。

## Sovright：测试网矿池和中继网络

Sovright（sovright.com）运营一个 Stratum V2 挖矿矿池，以及一个独立的区块中继网络。两者的作用不同，因此下文会分别介绍。

### 挖矿矿池（mining.sovright.com）

Sovright的矿池运行在公开的 Zcash测试网（NU6、Stratum V2）上，而非主网。该测试网不会支付真实的 ZEC。请用它测试矿机配置，而不是赚取收益。

- 无需账户即可开始。将 CPU 或 ASIC Equihash矿机连接到矿池，你提交的 shares 就会显示在实时仪表板上。
- Sovright还为希望自行选择区块模板、而非直接使用矿池任务的矿工提供开源 Stratum V2 代理：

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

  worker 名称可以使用 `yourname.rig1`。

- Sovright的透明度页面说明，该矿池对屏蔽交易采用 "全部纳入" 政策，与一些会过滤掉这类交易的矿池不同。每个区块都会附带签名证明，供他人独立核实该政策。
- 在 mining.sovright.com 创建账户（Google 或通过电子邮件登录），即可追踪你自己的 workers，而不是查看示例仪表板数据。

### 中继网络（relay.sovright.com）

Sovright还单独在 Zcash主网上运行公开的区块中继网络。矿池找到一个区块后，该区块到达网络其余部分的速度决定了它成为孤块的概率。孤块意味着区块传播竞赛失败，因此该区块的奖励会损失。中继网络使用带前向纠错的紧凑区块中继，在 4 个地区之间转发区块。

公开仪表板会实时显示其效果：通过中继连接的地区接收新区块所需的时间远低于普通点对点 gossip 所需时间的一半，仪表板还会追踪网络的实时孤块率。

这项基础设施面向矿池运营方，而非个人矿工。Sovright的开源 mining-infra 代码仓库介绍了一个 submitblock 中继网关，可让找到的区块比原生 P2P 更快地传播到网状网络中。如需连接，请直接联系 Sovright（support@sovright.com），以获取中继节点地址和授权密钥。

## 使用自己的 Zebra 节点挖矿

以上内容都是让你的矿工连接到别人的 pool。另一种方式是自己运行节点，并让挖矿软件向它请求工作。由于 zcashd 已于 2026 年 7 月 18 日停止运行，这意味着使用 [Zebra](/zcash-tech/zebra-full-node)，本节介绍的就是这个节点。

Zebra 的作用很有限且明确：它构建区块模板，并通过 RPC 接口接受已求解的区块。哈希计算由挖矿软件完成，而在多名矿工之间分配奖励则由 pool 软件负责。单独挖矿是否能找到区块，取决于你占全网哈希率的比例；本节不会尝试估算这一点。因此，本页的介绍不建议大多数用户进行单人挖矿。

以下步骤参考了 Zebra Book 的两个页面：[Mining Zcash with Zebra](https://zebra.zfnd.org/user/mining.html) 和 [Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)，内容以 2026 年 10 月 8 日为准。不同版本之间的键名和默认值会变化，因此依赖这些信息前，请先查看 Book。

### 设置接收奖励的地址

使用默认设置创建配置文件，然后编辑它：

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

必须设置矿工地址（[Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)）：

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra 接受透明 P2PKH 或 P2SH 地址、Sapling 地址，或统一地址。如果统一地址包含多个接收方，Book 说明 Zebra 只会向其中一个接收方付款，"优先选择 Orchard，然后是 Sapling，最后是透明接收方"。

同一个 `[mining]` 部分中还可以添加两个可选键：

| 键 | 作用 | 限制 |
|---|---|---|
| `extra_coinbase_data` | 在你挖出的每个区块的 coinbase 输入中，在 Zebra 自带标记之后添加一个公开标签，例如 pool 名称（[Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)） | 86 字节。超过此限制时，"Zebra 会拒绝启动" |
| `miner_memo` | 在奖励输出中附加屏蔽备忘录。与 `extra_coinbase_data` 不同，它不是公开的：只有持有接收地址 viewing key 的人才能读取（[Book](https://zebra.zfnd.org/user/mining.html#miner-memo)） | 512 字节。只有奖励发送到屏蔽接收方时才有效。使用透明地址时，它"不会生效，也不会提示" |

### 打开 RPC 端口

挖矿软件通过 JSON-RPC 与 Zebra 通信。只有设置监听地址后，RPC 才会启用（[Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)）：

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 是 Mainnet 上的标准 RPC 端口。`127.0.0.1` 默认只允许同一台机器访问该端口。

从 Zebra 2.0.0 开始，RPC 端口由 cookie 保护，采用了与 zcashd 类似的方法。Zebra 会在 RPC 端点启动时写入 cookie，并在关闭时删除。默认情况下，该文件位于 Zebra 的缓存目录中，例如在 Linux 上的 `/home/user/.cache/zebra/.cookie`，文件包含一行内容：

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` 可以移动该文件。`rpc.enable_cookie_auth = false` 会关闭检查；这样一来，RPC 端口唯一的身份验证也会被关闭：任何能连接到该端口的对象都可以调用它。

### 启动 Zebra 并等待同步

```bash
zebrad
```

Zebra 会从默认位置读取配置。使用 `-c /path/to/zebrad.toml` 指定其他文件。等待同步完成。同步完成后，日志会显示 `sync_percent=100.000%`（[Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)）。[Zebra Full Node](/zcash-tech/zebra-full-node) 介绍了硬件和磁盘空间要求。

### 使用 getblocktemplate 检查设置

`getblocktemplate` 是挖矿软件用来获取工作任务的调用，因此也是最快的测试方法（[Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)）。将 cookie 文件的内容填入 `__cookie__:PASSWORD` 的位置：

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

正常工作的设置会返回一个 `result` 对象，其中包含矿工所需的字段，包括 `previousblockhash`、`coinbasetxn`、`target` 和 `height`。如果设置了 `extra_coinbase_data`，Book 会说明如何在 `coinbasetxn.data` 中找到你的标签。

### 将挖矿软件连接到节点

向挖矿软件或 pool 软件提供 RPC 端点 `127.0.0.1:8232`，以及 cookie 中的用户名和密码。Book 说明，Zebra"支持运行大多数挖矿 pool 软件所需的 RPC 方法"（[Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)）。

选择软件前，请留意 Book 中的两点说明：

- **s-nomp 仅用于测试。** Book 将 s-nomp 的设置称为"实验性"，并指出 s-nomp"与 NU5 不兼容，因此部分挖矿功能已禁用"。其 [Testnet guide](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) 还补充说，s-nomp"尚未正式更新以支持 NU5 或之后的网络升级"，并建议生产环境中的矿工使用支持当前升级的 pool 软件。
- **Zebra 提供现成的软件栈。** Zebra 仓库在 [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) 中提供了一个 Docker Compose 配置，可启动 Zebra 和一个挖矿 pool；如果需要，也可以启动 CPU 矿工。该 pool 使用 s-nomp，默认在 Testnet 上启动，除非你修改设置，因此适合用来了解各个组件如何配合。

### Docker 方案

Book 中最简便的做法是使用 `zfnd/zebra` Docker 镜像，并通过环境变量传入地址和 RPC 端口（[Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)）。下面的命令基于 Book 中的命令作了一处改动：它只在主机的回环地址上发布 RPC 端口，因此其他机器无法访问该端口。

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

这会启动一个 Mainnet 节点，在 Docker 主机上发布 P2P 端口（8233），并且只允许主机自身访问 RPC 端口（8232）。使用以下命令打印 cookie：

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **在 `ZEBRA_RPC__LISTEN_ADDR` 中保留 `0.0.0.0`。** 这是 Zebra 在容器内监听的地址。Docker 会将已发布的端口转发到容器自己的网络接口，因此，即使连接来自主机，在容器内监听 `127.0.0.1` 的 Zebra 也无法收到连接。`-p` 前面的 `127.0.0.1:` 才能让端口不暴露在网络上。
- **Book 中的命令**使用 `-p 8232:8232` 发布 RPC 端口，这会在主机的每个网络接口上开放该端口。
- **要在 Testnet 上练习，**添加 `-e ZEBRA_NETWORK__NETWORK="Testnet"`，设置 `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`，发布 `-p 18233:18233` 和 `-p 127.0.0.1:18232:18232`，并提供一个 Testnet 地址。Mainnet 地址会阻止 Zebra 在 Testnet 上启动，反过来也一样。

本节不涉及向矿工付款和处理钱包。有关钱包部分，请参阅 [Zallet](/zcash-tech/zallet)。

## 提示和最佳实践

- **盈利能力：** 使用计算器（WhatToMine、[minezec.org calculator](https://minezec.org/calculator/)）。估算数值会随 ZEC 价格、全网哈希率和电价变化。Z15 Pro 是当前估算时使用的参考设备。
- **隐私：** 优先选择统一地址（`u1…`）和无需账户的 pool。尽快将透明支付转入屏蔽地址。避免重复使用地址。
- **安全：** 使用强密码；在 pool 和钱包上启用 2FA。切勿分享私钥。更改 ASIC 的默认凭据。
- **故障排除：** 如果没有份额，请检查防火墙、防病毒软件或配置是否有误。加入 [forum.zcashcommunity.com](https://forum.zcashcommunity.com) 或 Reddit r/zec 等论坛。
- **监控：** 对比 ASIC 仪表板上的哈希率与 pool 报告的哈希率。调查被拒绝或过期的份额。保持网络连接稳定。
- **环境：** 挖矿会消耗能源；条件允许时使用可再生能源。在寒冷地区，回收热量可以抵消部分成本。
- **更新：** Zcash 持续发展。请关注官方渠道了解网络变更。

## 相关页面

- [Zcash Mining Pools](/using-zcash/zcash-mining-pools) — pool 列表和比较
- [Zcash Monetary Policy](/zcash-tech/zcash-monetary-policy) — 区块奖励和发行
- [Wallets](/using-zcash/wallets) — 选择用于收取奖励的钱包
- [Zebra Full Node](/zcash-tech/zebra-full-node) — 运行自己的节点
- [minezec.org](https://minezec.org/) — 注重隐私的挖矿指南（本地、托管、租用、无需账户的 pool）
