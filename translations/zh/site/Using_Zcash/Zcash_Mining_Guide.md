<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash 挖矿（Mining）指南：使用个人硬件加入矿池

将你的 Equihash ASIC（或用于业余爱好的 GPU）连接到矿池（mining pool），与其他矿工（miners）分担工作，获得稳定的 ZEC 收益，而不必等待数年才能独自挖出一个区块（block）。

> **延伸阅读**  
> 如需了解另一份侧重隐私（privacy）的实用指南，涵盖家庭挖矿（包括 240 V 电源和余热利用）、无需账户 / 无需 KYC 的矿池、屏蔽（shielded）收益发放、托管挖矿和算力租赁，请参阅 [minezec.org](https://minezec.org/)。这是一个独立的社区资源。

## 要点速览

* Zcash 使用 [Equihash](/zcash-tech/equihash) 工作量证明（proof of work）。ASIC 在网络中占主导地位，因此 GPU 主要用于业余爱好和测试。
* 小型设备单独挖矿很少能找到区块。矿池汇集算力，并在每次找到区块时向你支付一份收益。
* 你需要 3 样东西：用于接收收益的 Zcash 钱包（wallet）地址（address）、挖矿硬件和挖矿软件（或 ASIC 内置的仪表板（dashboard））。
* 如果矿池支持屏蔽收益发放，优先使用统一（`u1…`）地址。收到透明（transparent）收益后，应及时将其屏蔽。
* 矿池在手续费（fee，通常为 0–3%）、收益发放方式（PPLNS、PPS+、TIDES 等）、最低发放金额、屏蔽功能支持以及服务器位置方面各不相同。
* 首先检查盈利能力：电价、硬件成本和 ZEC 价格决定了挖矿是否能盈利。
* 进阶方式：运行自己的 Zebra 或 [Zakura](/zcash-tech/zakura-node) 节点（node），并通过其 `getblocktemplate` RPC 挖矿。

## 核心说明

挖矿是生成新 Zcash 区块的方式。矿工竞相求解 Equihash 难题；第一个有效解会添加下一个区块并获得区块奖励。你贡献的算力越多，获胜的频率就越高，但面对当今的网络，单台家用矿机几乎不可能独自获胜。

矿池解决了这个问题。矿池将较小的工作任务分配给每个矿工，这些任务称为份额（shares）。每个被接受的份额都能证明你贡献了算力。当矿池中的任何人找到区块时，奖励会根据份额分配；一旦你的余额超过矿池的最低发放金额，就会自动收到款项。

整个设置分为 5 个部分，下文将逐步介绍：

1. 用于接收收益的钱包地址。
2. 硬件：主要是 Equihash ASIC（GPU 仅用于业余爱好或测试）。
3. 矿池（有需要账户和无需账户的选择）。
4. 指向矿池 stratum 服务器的挖矿软件，以 `YOUR_ADDRESS.WORKER_NAME` 作为用户名。
5. 监控：已接受的份额、算力、温度和未支付余额。

## 简介

Zcash（ZEC）是一种注重隐私的加密货币，使用 Equihash 工作量证明算法进行挖矿。挖掘 Zcash 需要利用算力解决复杂的数学问题、验证交易（transactions）并保护网络，以换取 ZEC 奖励。由于网络难度较高，不建议大多数用户单独挖矿。加入矿池，与他人汇集算力，是持续获得奖励的最佳方式。

本指南侧重于使用个人硬件挖掘 Zcash。ASIC 的效率远高于 GPU。请使用 [WhatToMine](https://whattomine.com/) 或 [minezec.org 计算器](https://minezec.org/calculator/)等工具（tool）检查盈利能力，因为电费、硬件价格和 ZEC 价格都会影响结果。挖矿并非对所有人都有利可图；请了解当地法规和电价。

### 区块时间和奖励

NU7 激活了 ZIP 218，将目标区块时间从 75 秒缩短至 25 秒（每天 3,456 个区块），并将区块补贴设为 0.52083333 ZEC。每笔补贴中，80% 分配给矿工（约 0.4167 ZEC），12% 分配给由代币持有者控制的基金，8% 分配给 Zcash Community Grants。由于区块生成频率变为原来的 3 倍，每日发行量与 NU7 之前大致相同。减半（halving）间隔为 5,040,000 个区块。完整时间表请参阅 [Zcash 货币政策](/start-here/zcash-monetary-policy)。

对矿工来说，这意味着区块和矿池份额出现得更加频繁，但每次的奖励更少。你在每日奖励中预期获得的份额仍取决于你的算力相对于全网算力的比例。

## 准备条件

### 硬件

**ASIC 挖矿（推荐）：**

- 与 Equihash 兼容的 ASIC，例如 Bitmain Antminer Z15 Pro（约 840 kSol/s、约 2,780 W）或较早的 Z15 系列设备。
- 目前的全尺寸 Equihash ASIC 通常需要专用的 200–240 V 电路（类似烘干机插座）。请为持续负载和规范的电气安装做好规划。
- 这些机器噪声很大（约 75 dB），并会产生大量热量。适合放在车库、工作间或室外等专用空间。寒冷月份可将余热用于室内供暖。
- 请从信誉良好的渠道购买。体积更小、功耗更低的家用设备正在开发中；购买前请核实规格。

**GPU 挖矿（仅限业余爱好 / 测试）：**

- 至少配备 4 GB VRAM 的 NVIDIA 或 AMD GPU（例如 RTX 3060 或同类型号）。
- 效率远低于 ASIC。多 GPU 矿机可以达到一定算力，但在盈利方面不具备竞争力。
- 需要合适的主板、功率充足的电源和良好的散热。

**通用要求：** 稳定的互联网连接，以及用于设置和监控的计算机。ASIC 在网络中占主导地位。

### 软件

- **操作系统：** Windows 10/11 或 Linux（建议使用 Ubuntu 以获得稳定性）。
- **挖矿软件：**
  - 对于 ASIC：使用制造商内置的固件 / 仪表板（例如 Bitmain 的网页界面）。
  - 对于 GPU：使用 lolMiner（支持 AMD/NVIDIA）、GMiner 或 miniZ（侧重 NVIDIA）。请从官方 GitHub 仓库下载（例如 github.com/Lolliedieb/lolMiner-releases）。
- **钱包：** 用于接收收益的 Zcash 钱包。推荐：
  - 屏蔽 / 统一：ZODL Wallet、Zingo（移动端 / 桌面端）、Zkool（移动端 / 桌面端）。
  - 如果矿池支持屏蔽收益发放，优先使用统一地址（`u1…`）。
  - 透明（`t1…`）地址更简单，但隐私性较低——请及时屏蔽资金。
  - 从 [钱包页面](/using-zcash/wallets)下载。安全备份你的助记词（seed phrase）。

### 其他

- **电力：** 仔细计算成本。一台 Z15 Pro 的持续功耗约为 2.8 kW。
- **杀毒软件：** 设置期间将其禁用，因为它可能会将挖矿程序标记为威胁。
- **隐私说明：** 新挖出的币在链上（on-chain）没有购买记录。链下信号（硬件购买记录、电费账单、连接矿池的 IP 地址）仍可能存在。在可行的情况下，优先选择无需账户的矿池和屏蔽收益发放。

## 加入矿池的分步指南

### 第 1 步：设置你的 Zcash 钱包

1. 从 Zcash 官方网站的[钱包页面](/using-zcash/wallets)下载并安装钱包。
2. 创建新钱包并安全备份助记词。
3. 生成一个接收地址。如果矿池支持屏蔽收益发放，优先使用统一（`u1…`）地址。将地址记下来。
4. 如果使用透明地址（`t1…`），请仅将其用于挖矿，并及时屏蔽资金。

### 第 2 步：准备硬件

**对于 ASIC：**

1. 将 ASIC 连接到合适的 200–240 V 电路和以太网。
2. 使用网络扫描工具或制造商的工具查找其 IP 地址。
3. 访问网页仪表板（默认凭据通常为 root/root——请修改）。

**对于 GPU（仅限业余爱好）：**

1. 将 GPU 安装到你的 PC 中并更新驱动程序（NVIDIA：GeForce Experience；AMD：Radeon Software）。
2. 如果有经验，可以超频（使用 MSI Afterburner 以保持稳定；为提高效率，目标是核心频率 +100-200、显存频率 -500）。

> **警告：** 确保通风良好。挖矿会产生大量热量。先从小规模测试开始。

### 第 3 步：选择并加入矿池

矿池根据你贡献的算力分配工作和奖励。选择时应考虑手续费（通常为 0–3%）、收益发放方式、最低发放金额、对屏蔽 / 统一地址的支持、服务器位置（低延迟）、可靠性，以及是否需要账户或 KYC。

**社区使用的矿池。** 手续费、最低发放金额和规则可能会变化——请在各矿池网站上确认：

- **2Miners**（zec.2miners.com）：手续费约 1%，PPLNS（提供单独挖矿选项），无需注册。
- **F2Pool**（zec.f2pool.com）：PPS+ 模式，支持多种币。
- **ViaBTC**（zec.viabtc.com）：提供 PPS+/PPLNS 选项，全球服务器。
- **AntPool**（zec.antpool.com）：与 Bitmain 相关联，对 ASIC 友好。
- **Foundry Zcash Pool**（foundrydigital.com/foundry-zcash-pool/）：由 Foundry Digital 运营的专业 Zcash 矿池。使用 PPLNS 方式发放收益，提供透明的奖励追踪和企业级支持。最适合机构和大规模 ASIC 矿工；需要账户验证。
- **Luxor**：运营成熟的矿池，提供 FPPS 选项。
- **Sovright**（mining.sovright.com）：基于 Stratum V2 构建的 Zcash 矿池，作为公共测试网运行。目前尚不发放真实的 ZEC 收益，因此应将其视为测试设置的方式，而不是收入来源。详情请参阅下方专门章节。
- 其他：Kryptex Pool、Sluicey，以及规模较小的无需账户选项。

如需查看优先列出无需账户 / 无需 KYC 矿池的隐私导向目录（包括支持屏蔽 coinbase 或 `u1` 收益发放的选项），请参阅 [minezec.org/pools](https://minezec.org/pools/)。在可行的情况下，优先选择较小的矿池，以支持去中心化（decentralization）。务必在矿池自己的网站上核实当前的 stratum 端点、手续费和收益发放规则。

1. 访问矿池网站（对于无需账户的矿池，记下 stratum 地址即可）。
2. 如果需要，创建账户；否则直接使用你的钱包地址。
3. 添加用于接收收益的 Zcash 钱包地址。
4. 记下适用于你所在地区的矿池 stratum 服务器和端口。

### 第 4 步：安装并配置挖矿软件

**对于 ASIC（示例：Bitmain Antminer）：**

1. 登录网页仪表板。
2. 进入 Miner Configuration。
3. 添加矿池信息：
   - URL：`stratum+tcp://zec.2miners.com:1010`（或矿池推荐的端点）
   - 用户名：`YOUR_WALLET_ADDRESS.WORKER_NAME`
   - 密码：`x`（或矿池指定的密码）
4. 保存并重启矿机。

**对于 GPU（示例：lolMiner）：**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

将 `YOUR_WALLET_ADDRESS` 替换为你的 ZEC 地址，并设置矿工名称。如果有区域服务器，请使用区域服务器（例如 `eu.zec.2miners.com:1010`）。

**对于其他软件（例如 GMiner）：**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**测试：** 运行 10–15 分钟；检查控制台中的已接受份额和算力。

### 第 5 步：开始挖矿并监控

1. 启动挖矿程序：它会连接矿池并开始提交份额。
2. 通过以下方式监控：
   - 矿池仪表板（无需账户的矿池可通过钱包地址查询）：算力、未支付余额和统计数据。
   - 软件控制台或 ASIC 仪表板：错误和温度（保持在制造商规定的范围内）。
   - 工具：使用 HiveOS 或 SimpleMining OS 远程管理矿机。
3. 收益发放：大多数矿池会在达到最低金额时自动支付（例如 0.05 ZEC）。请查看矿池规则。

### 监控 Foundry Zcash Pool

对于 Foundry Zcash Pool 用户：

- 通过 Foundry 矿池仪表板监控矿机性能。
- 检查：
  - 活跃矿工
  - 报告的算力
  - 已接受的份额
  - 预计奖励
  - 收益发放状态

由于 Foundry 使用 PPLNS 奖励模式，挖矿奖励取决于矿池奖励窗口内贡献的份额，而不只是即时算力。

推荐的监控做法：

- 将 ASIC 仪表板显示的算力与 Foundry 报告的算力进行比较。
- 排查被拒绝的份额、过期份额或连接不稳定的问题。
- 保持网络连接稳定，因为停机会减少提交的份额和潜在奖励。

## 获取算力的其他方式

- **托管挖矿：** 机器归你所有；托管设施负责电力、散热，通常也负责维修。你仍可自行选择矿池和收益接收地址。参见 [minezec.org 托管挖矿](https://minezec.org/hosting/)。
- **算力租赁：** 在市场上租用 Equihash 算力并将其连接到矿池。无需存放硬件，但成本可能超过收益，而且价格会波动。参见 [minezec.org 算力租赁](https://minezec.org/rental/)。

## Sovright：测试网矿池和中继网络

Sovright（sovright.com）运营一个 Stratum V2 矿池和一个独立的区块中继网络。两者的作用不同，因此下文分别介绍。

### 矿池（mining.sovright.com）

Sovright 的矿池运行在公共 Zcash 测试网（NU6、Stratum V2）上，而不是主网。测试网不会发放真实的 ZEC。请用它测试矿机配置，而不是赚取收益。

- 开始使用无需账户。将 CPU 或 ASIC Equihash 挖矿程序连接到矿池，你的份额就会显示在实时仪表板上。
- Sovright 还发布了一个开源 Stratum V2 代理，供希望自行选择区块模板而不是只接受矿池任务的矿工使用：

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  将挖矿程序连接到代理，而不是直接连接矿池：

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  使用类似 `yourname.rig1` 的矿工名称。

- Sovright 的透明度页面声明，对屏蔽交易采取 "全部纳入" 政策，这与一些会过滤此类交易的矿池不同。每个区块都会附带一份签名证明，以便独立核查该政策。
- 在 mining.sovright.com 创建账户（通过 Google 或电子邮件登录），即可追踪自己的矿工，而不是查看仪表板上的示例数据。

### 中继网络（relay.sovright.com）

Sovright 还在 Zcash 主网上独立运营一个公共区块中继网络。当矿池找到一个区块时，该区块传达到网络其余部分的速度决定了它成为孤块的频率；成为孤块意味着它在传播竞赛中落后，其奖励也会因此损失。该中继网络使用带前向纠错的紧凑区块中继，在 4 个区域之间转发区块。

公共仪表板实时显示效果：连接中继的区域收到新区块所需的时间远不到普通点对点消息传播时间的一半，仪表板还会追踪网络的实时孤块率。

这是面向矿池运营者而非个人矿工的基础设施。Sovright 的开源 mining-infra 仓库记录了一个 submitblock 中继网关，可将找到的区块比原生 P2P 更快地分发到网状网络。要连接，请直接联系 Sovright（support@sovright.com）获取中继对等节点地址和认证密钥。

## 使用自己的 Zebra 节点 (node) 挖矿 (mining)

以上方法都将你的矿工 (miner) 指向其他人运营的 pool。另一种方法是自己运行一个节点，让挖矿软件向它请求工作。由于 zcashd 已于 2026 年 7 月 18 日停止运行，这意味着你需要使用 [Zebra](/zcash-tech/zebra-full-node)，也就是本节介绍的节点。

Zebra 的职责很少且明确：它构建区块 (block) 模板，并通过其 RPC 接口接收已求解的区块。哈希计算由挖矿软件完成，而在多个矿工之间分配奖励则是矿池软件的工作。独自挖矿能否找到区块取决于你的算力占全网算力的比例，本节不尝试估算这一比例。这就是本页的介绍部分不建议大多数用户独自挖矿的原因。

以下步骤依据的是 2026 年 10 月 8 日时的两篇 Zebra Book 页面：[使用 Zebra](https://zebra.zfnd.org/user/mining.html) 挖掘 Zcash，以及 [在 Docker](https://zebra.zfnd.org/user/mining-docker.html) 中使用 Zebra 挖矿。配置键名和默认值会随版本变化，因此在使用前请查阅 Book。

### 设置接收奖励的地址 (address)

创建一个包含默认设置的配置文件，然后编辑它：

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

必须设置矿工地址 ([Book：矿工地址](https://zebra.zfnd.org/user/mining.html#miner-address))：

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra 接受透明 (transparent) P2PKH 或 P2SH 地址、Sapling 地址或统一地址 (Unified Address)。对于包含多个接收器的统一地址，Book 说明 Zebra 只向其中一个接收器支付，"优先选择 Orchard，其次是 Sapling，最后是透明接收器"。

同一个 `[mining]` 配置段中还有 2 个可选配置键：

| 键 | 作用 | 限制 |
|---|---|---|
| `extra_coinbase_data` | 在你挖出的每个区块的 coinbase 输入中，在 Zebra 自带的标记之后添加一个公开标签，例如矿池名称 ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 字节。超过此限制时，"Zebra 会拒绝启动" |
| `miner_memo` | 为奖励输出附加屏蔽 (shielded) 备忘录 (memo)。与 `extra_coinbase_data` 不同，它不是公开的：只有拥有接收地址 viewing key 的人才能读取 ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 字节。仅当奖励发送给屏蔽接收器时才有效。使用透明地址时，它会"静默地不起作用" |

### 打开 RPC 端口

挖矿软件通过 JSON-RPC 与 Zebra 通信。你需要先为它指定监听地址，JSON-RPC 才会启用 ([Book：RPC 配置段](https://zebra.zfnd.org/user/mining.html#rpc-section))：

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 是 Mainnet 上的标准 RPC 端口。`127.0.0.1` 使该端口只能从同一台机器访问。

从 Zebra 2.0.0 开始，RPC 端口由 cookie 保护，这与 zcashd 使用的方法类似。Zebra 在 RPC 端点启动时写入 cookie，并在关闭时将其删除。默认情况下，该文件位于 Zebra 的缓存目录中，例如在 Linux 上为 `/home/user/.cache/zebra/.cookie`，其中包含一行：

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` 用于更改文件位置。`rpc.enable_cookie_auth = false` 会关闭该检查，同时关闭 RPC 端口唯一的身份验证：届时，任何能够访问该端口的程序都可以调用它。

### 启动 Zebra 并等待其同步

```bash
zebrad
```

Zebra 从默认位置读取配置。传入 `-c /path/to/zebrad.toml` 可使用其他文件。等待同步完成。完成后，日志会显示 `sync_percent=100.000%` ([Book：运行 zebra](https://zebra.zfnd.org/user/mining.html#running-zebra))。[Zebra 全节点 (full node)](/zcash-tech/zebra-full-node)介绍了硬件和磁盘空间要求。

### 使用 getblocktemplate 检查

`getblocktemplate` 是挖矿软件用来获取工作的调用，因此也是最快的测试方法 ([Book：测试设置](https://zebra.zfnd.org/user/mining.html#testing-the-setup))。将 `__cookie__:PASSWORD` 替换为 cookie 文件的内容：

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

设置正常时会返回一个 `result` 对象，其中包含矿工所需的字段，包括 `previousblockhash`、`coinbasetxn`、`target` 和 `height`。如果你设置了 `extra_coinbase_data`，Book 会说明如何在 `coinbasetxn.data` 中找到你的标签。

### 将挖矿软件指向该节点

向挖矿软件或矿池软件提供 RPC 端点 `127.0.0.1:8232`，以及 cookie 中的用户名和密码。Book 说明 Zebra "支持运行大多数矿池软件所需的 RPC 方法" ([Book：运行矿池](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool))。

选择软件前，请注意 Book 中的 2 点说明：

- **S-nomp 仅供测试。** Book 将其 s-nomp 设置称为"实验性"设置，并说明 s-nomp "与 NU5 不兼容，因此部分挖矿功能已禁用"。其 [Testnet 指南](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html)还补充说，s-nomp "尚未针对 NU5 或之后的网络升级 (network upgrade) 进行官方更新"，并建议生产环境中的矿工使用支持当前升级的矿池软件。
- **Zebra 提供现成的软件栈。** Zebra 仓库在 [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) 中提供了一个 Docker Compose 配置，可启动 Zebra 和一个矿池，还可根据需要启动一个 CPU 矿工。其中的矿池使用 s-nomp，除非你更改配置，否则它会在 Testnet 上启动，因此可将其视为了解各组件如何运作的一种方式。

### Docker 方案

Book 中最简便的方法是使用 `zfnd/zebra` Docker 镜像，并通过环境变量传入地址和 RPC 端口 ([Book：在 Docker](https://zebra.zfnd.org/user/mining-docker.html) 中使用 Zebra 挖矿)。下面的命令与 Book 中的命令只有一处不同：它仅在主机的回环地址上发布 RPC 端口，因此其他机器无法访问该端口。

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

这会启动一个 Mainnet 节点，在 Docker 主机上发布 P2P 端口 (8233)，并使 RPC 端口 (8232) 只能从主机本身访问。使用以下命令打印 cookie：

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **在 `ZEBRA_RPC__LISTEN_ADDR` 中保留 `0.0.0.0`。** 这是 Zebra 在容器内部监听的地址。Docker 将发布的端口转发到容器自身的网络接口，因此在容器内监听 `127.0.0.1` 的 Zebra 无法接收连接，即使连接来自主机也不行。`-p` 前面的 `127.0.0.1:` 才能防止该端口向网络开放。
- **Book 中的命令**使用 `-p 8232:8232` 发布 RPC 端口，这会在主机的所有网络接口上开放该端口。
- **要在 Testnet 上练习**，请添加 `-e ZEBRA_NETWORK__NETWORK="Testnet"`，设置 `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`，发布 `-p 18233:18233` 和 `-p 127.0.0.1:18232:18232`，并提供一个 Testnet 地址。Mainnet 地址会阻止 Zebra 在 Testnet 上启动，反之亦然。

向矿工支付奖励和管理钱包 (wallet) 不在本节范围内。有关钱包方面的内容，请参阅 [Zallet](/zcash-tech/zallet)。

## 提示和最佳实践

- **盈利能力：** 使用计算器 (WhatToMine、[minezec.org 计算器](https://minezec.org/calculator/))。数值会随 ZEC 价格、全网算力和电价变化。Z15 Pro 是目前用于估算的参考机器。
- **隐私 (privacy)：** 优先使用统一 (`u1…`) 地址和无需账户的矿池。及时屏蔽透明支付款项。避免重复使用地址。
- **安全：** 使用强密码；在矿池和钱包上启用 2FA。切勿分享私钥。更改 ASIC 的默认凭据。
- **故障排除：** 如果没有提交份额，请检查防火墙、杀毒软件或配置是否有误。加入 [forum.zcashcommunity.com](https://forum.zcashcommunity.com) 或 Reddit r/zec 等论坛。
- **监控：** 将 ASIC 仪表板 (dashboard) 上的算力与矿池报告的算力进行比较。调查被拒绝或过期的份额。保持连接稳定。
- **环境：** 挖矿会消耗能源；如果可能，请使用可再生能源。在较寒冷的地区，回收利用热量可以抵消部分成本。
- **更新：** Zcash 仍在不断发展。请查看官方信息来源，了解网络变化。

## 相关页面

- [Zcash 矿池](/using-zcash/zcash-mining-pools) — 矿池列表和比较
- [Zcash 货币政策](/start-here/zcash-monetary-policy) — 区块奖励和发行
- [钱包](/using-zcash/wallets) — 选择用于接收付款的钱包
- [Zebra 全节点](/zcash-tech/zebra-full-node) — 运行自己的节点
- [minezec.org](https://minezec.org/) — 注重隐私的挖矿实用指南 (家庭挖矿、托管、租赁、无需账户的矿池)
