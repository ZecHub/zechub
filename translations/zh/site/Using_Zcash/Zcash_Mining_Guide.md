<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash 挖矿 [Mining] 指南：使用个人硬件加入矿池

将你的 Equihash ASIC（或业余 GPU）连接到 pool，与其他矿工分担工作，并获得稳定的 ZEC 支付，而无需独自挖到一个区块苦等数年。

> **延伸阅读**  
> 如需涵盖家庭挖矿（包括 240 V 电力和热量再利用）、无需账户 / 无需 KYC 的 pool、屏蔽支付、托管挖矿及算力租赁的隐私导向实地指南，请参阅 [minezec.org](https://minezec.org/)。这是独立的社区资源。

## TL;DR

* Zcash 使用 [Equihash](/zcash-tech/equihash) 工作量证明 [proof of work]。ASIC 主导网络，因此 GPU 主要供爱好者和测试使用。
* 对于小型配置而言，单独挖矿很少能找到区块。pool 汇集算力，并向你支付其找到的每个区块奖励中的份额。
* 你需要三样东西：用于接收支付的 Zcash 钱包 [wallet] 地址、挖矿硬件，以及挖矿软件（或 ASIC 内置的仪表板 [dashboard]）。
* 当 pool 支持时，优先使用统一地址（`u1…`）接收屏蔽 [shielded] 支付。及时将透明 [transparent] 支付转入屏蔽池。
* 不同 pool 的手续费 [fee]（通常为 0–3%）、支付方式（PPLNS、PPS+、TIDES 等）、最低支付额、屏蔽支持和服务器位置各不相同。
* 先检查盈利能力：电价、硬件成本和 ZEC 价格共同决定挖矿是否值得。
* 高级方案：运行自己的 Zebra 或 [Zakura](/zcash-tech/zakura-node) 节点 [node]，并通过其 `getblocktemplate` RPC 挖矿。

## 核心说明

挖矿是生成新 Zcash 区块 [block] 的方式。矿工竞相解决 Equihash 谜题；第一个有效解会添加下一个区块并获得区块奖励。你贡献的算力越多，获胜的频率就越高；但面对如今的网络，一台家用矿机几乎不可能独自获胜。

挖矿 pool 解决了这个问题。pool 向每位矿工分配称为 shares 的较小工作片段。每个被接受的 share 都证明你贡献了算力。当 pool 中任何人找到区块时，奖励将按 shares 分配；一旦你的余额超过 pool 的最低门槛，你就会自动获得支付。

配置包含以下五个部分，下面将逐步介绍：

1. 用于接收支付的钱包地址。
2. 硬件：主要是 Equihash ASIC（GPU 仅用于业余用途/测试）。
3. 一个 pool（可选账户制或免账户制）。
4. 指向 pool stratum 服务器的挖矿软件，并以 `YOUR_ADDRESS.WORKER_NAME` 作为用户名。
5. 监控：已接受的 shares、算力、温度和未支付余额。

## 简介

Zcash（ZEC）是一种注重隐私 [privacy] 的加密货币，使用 Equihash 工作量证明算法进行挖矿。挖掘 Zcash 涉及使用计算能力解决复杂的数学问题、验证交易 [transaction] 并保护网络，以换取 ZEC 奖励。由于网络难度很高，不建议大多数用户单独挖矿。通过与他人合并算力加入挖矿 pool，是获取稳定奖励的最佳方式。

本指南重点介绍如何使用个人硬件挖掘 Zcash。ASIC 的效率远高于 GPU。请使用 [WhatToMine](https://whattomine.com/) 等工具，或 [minezec.org 计算器](https://minezec.org/calculator/)检查盈利能力，因为电费、硬件价格和 ZEC 价格都会改变结果。挖矿未必对所有人都有利可图；请研究当地法规和能源费率。

### 区块时间和奖励

NU7 启用了 ZIP 218，将目标区块时间从 75 秒缩短至 25 秒（每天 3,456 个区块），并将区块补贴设定为 0.52083333 ZEC。每份补贴中，80% 归矿工所有（约 0.4167 ZEC），12% 归由持币人控制的基金，8% 归 Zcash Community Grants。由于区块产生速度是 NU7 之前的三倍，每日发行量大致保持不变。减半 [halving] 间隔为 5,040,000 个区块。完整时间表请参阅 [Zcash 货币政策 ](/start-here/zcash-monetary-policy)。

这意味着，对矿工而言，区块和 pool shares 到来的频率更高，但每次奖励较小。你预期获得的每日奖励份额仍取决于你的算力相对于整个网络的比例。

## 要求

### 硬件

**ASIC 挖矿（推荐）：**

- 与 Equihash 兼容的 ASIC，例如 Bitmain Antminer Z15 Pro（约 840 kSol/s，约 2,780 W）或更早的 Z15 系列设备。
- 目前的全尺寸 Equihash ASIC 通常需要专用的 200–240 V 电路（类似烘干机插座）。请为持续负载和正确的电气安装做好规划。
- 这些设备噪声很大（约 75 dB），并会产生大量热量。适合放置在车库、工作间或室外等专用空间。在较凉月份，热量可以用于供暖。
- 请从信誉良好的渠道购买。新兴的小型/低功耗家用设备仍在开发中；购买前请验证规格。

**GPU 挖矿（仅限业余用途 / 测试）：**

- NVIDIA 或 AMD GPU，至少配备 4 GB VRAM（例如 RTX 3060 或类似产品）。
- 效率远低于 ASIC。多 GPU 矿机可实现适度算力，但在盈利能力方面不具竞争力。
- 需要合适的主板、足够的 PSU 和良好的散热。

**通用：**稳定的互联网连接以及一台用于配置/监控的电脑。ASIC 主导网络。

### 软件

- **操作系统：**Windows 10/11 或 Linux（建议使用 Ubuntu 以获得稳定性）。
- **挖矿软件：**
  - 对于 ASIC：使用制造商内置的固件/仪表板（例如 Bitmain 的网页界面）。
  - 对于 GPU：lolMiner（支持 AMD/NVIDIA）、GMiner 或 miniZ（专注于 NVIDIA）。请从官方 GitHub 仓库下载（例如 github.com/Lolliedieb/lolMiner-releases）。
- **钱包：**用于接收支付的 Zcash 钱包。推荐：
  - 屏蔽 / 统一：ZODL Wallet、Zingo（移动端/桌面端）、Zkool（移动端/桌面端）。
  - 当 pool 支持时，优先使用统一地址（`u1…`）接收屏蔽支付。
  - 透明地址（`t1…`）更简单，但隐私性较低——请及时转入屏蔽池。
  - 请从 [wallets](/using-zcash/wallets) 下载。安全备份你的助记词 [seed phrase]。

### 其他

- **电力：**仔细计算成本。一台 Z15 Pro 会持续消耗约 2.8 kW。
- **杀毒软件：**配置期间请禁用，因为其可能将矿工程序标记为威胁。
- **隐私说明：**新挖出的币在链上 [on-chain] 没有购买历史。链下信号（硬件购买记录、电费账单、连接 pool 的 IP 地址）仍可能存在。在可行时，优先选择免账户 pool 和屏蔽支付。

## 加入挖矿 Pool 的分步指南

### 第 1 步：设置你的 Zcash 钱包

1. 从官方 Zcash 网站 [wallets](/using-zcash/wallets) 下载并安装钱包。
2. 创建新钱包，并安全备份助记词。
3. 生成接收地址。如果 pool 支持，优先使用统一地址（`u1…`）接收屏蔽支付。请将其记下。
4. 如果使用透明地址（`t1…`），仅将其用于挖矿，并及时将资金转入屏蔽池。

### 第 2 步：准备硬件

**对于 ASIC：**

1. 将 ASIC 连接到合适的 200–240 V 电路和以太网。
2. 使用网络扫描器或制造商工具查找其 IP 地址。
3. 访问网页仪表板（默认凭据通常为 root/root——请修改）。

**对于 GPU（仅限业余用途）：**

1. 在 PC 中安装 GPU 并更新驱动程序（NVIDIA：GeForce Experience；AMD：Radeon Software）。
2. 如有经验可进行超频（使用 MSI Afterburner 保持稳定性；为提高效率，目标为核心时钟 +100-200、显存 -500）。

> **警告：**确保通风良好。挖矿会产生大量热量。请从小规模开始测试。

### 第 3 步：选择并加入挖矿 Pool

挖矿 pool 根据你贡献的算力分配工作和奖励。请选择时考虑手续费（通常为 0–3%）、支付方式、最低支付额、屏蔽/统一地址支持、服务器位置（低延迟）、可靠性，以及是否要求账户或 KYC。

**社区正在使用的 pool。**手续费、最低支付额和规则会变化——请在每个 pool 的网站上确认：

- **2Miners**（zec.2miners.com）：约 1% 手续费，PPLNS（提供单独挖矿选项），无需注册。
- **F2Pool**（zec.f2pool.com）：PPS+ 风格，支持多币种。
- **ViaBTC**（zec.viabtc.com）：PPS+/PPLNS 选项，全球服务器。
- **AntPool**（zec.antpool.com）：与 Bitmain 相关，对 ASIC 友好。
- **Foundry Zcash Pool**（foundrydigital.com/foundry-zcash-pool/）：由 Foundry Digital 提供的专业 Zcash 挖矿 pool。使用 PPLNS 支付，提供透明的奖励追踪和企业级支持。最适合机构和大规模 ASIC 矿工；需要账户验证。
- **Luxor**：成熟的 pool，提供 FPPS 选项。
- **Sovright**（mining.sovright.com）：基于 Stratum V2 构建的 Zcash pool，以公共测试网形式运行。尚无实时 ZEC 支付，因此应将其视为测试配置的方式，而非收入来源。详情请参阅下方专门章节。
- 其他：Kryptex Pool、Sluicey 以及规模较小的免账户选项。

如需优先列出免账户 / 无需 KYC pool（包括使用屏蔽 coinbase 或 `u1` 支付的选项）的隐私导向目录，请参阅 [minezec.org/pools](https://minezec.org/pools/)。在可行时优先使用较小的 pool，以支持去中心化 [decentralized]。始终在 pool 自己的网站上验证当前 stratum 端点、手续费和支付规则。

1. 访问 pool 网站（或记下免账户 pool 的 stratum 地址）。
2. 如果需要则创建账户，或直接使用你的钱包地址。
3. 添加你的 Zcash 钱包地址以接收支付。
4. 记下所在地区的 pool stratum 服务器和端口。

### 第 4 步：安装并配置挖矿软件

**对于 ASIC（示例：Bitmain Antminer）：**

1. 登录网页仪表板。
2. 前往矿工配置。
3. 添加 pool 详细信息：
   - URL：`stratum+tcp://zec.2miners.com:1010`（或 pool 推荐的端点）
   - 用户名：`YOUR_WALLET_ADDRESS.WORKER_NAME`
   - 密码：`x`（或按 pool 指定设置）
4. 保存并重启矿工设备。

**对于 GPU（示例：lolMiner）：**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

将 `YOUR_WALLET_ADDRESS` 替换为你的 ZEC 地址，并设置一个工作器名称。如可用，请使用区域服务器（例如 `eu.zec.2miners.com:1010`）。

**对于其他软件（例如 GMiner）：**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**测试：**运行 10–15 分钟；检查控制台中是否有已接受的 shares 和算力。

### 第 5 步：开始挖矿并监控

1. 启动矿工程序：它将连接到 pool 并开始提交 shares。
2. 通过以下方式监控：
   - Pool 仪表板（对于免账户 pool，可按钱包地址查询）：算力、未支付余额和统计数据。
   - 软件控制台或 ASIC 仪表板：错误、温度（保持在制造商规定范围内）。
   - 工具：使用 HiveOS 或 SimpleMining OS 进行远程矿机管理。
3. 支付：大多数 pool 会在你达到最低额度时自动支付（例如 0.05 ZEC）。请查看 pool 规则。

### 监控 Foundry Zcash Pool

对于 Foundry Zcash Pool 用户：

- 通过 Foundry pool 仪表板监控矿工表现。
- 检查：
  - 活跃工作器
  - 报告的算力
  - 已接受的 shares
  - 预估奖励
  - 支付状态

由于 Foundry 使用 PPLNS 奖励模型，挖矿奖励取决于 pool 奖励窗口内贡献的 shares，而非仅取决于即时算力。

推荐的监控做法：

- 对比 ASIC 仪表板算力与 Foundry 报告的算力。
- 调查被拒绝的 shares、过期 shares 或连接不稳定问题。
- 保持稳定的网络连接，因为停机会减少提交的 shares 和潜在奖励。

## 获取算力的其他方式

- **托管挖矿：**你拥有设备；设施负责电力、散热，通常也负责维修。你仍可选择 pool 和支付地址。参阅 [minezec.org 托管挖矿](https://minezec.org/hosting/)。
- **算力租赁：**在市场上租用 Equihash 算力并将其指向 pool。无需安置硬件，但成本可能超过收益，且价格会波动。参阅 [minezec.org 算力租赁](https://minezec.org/rental/)。

## Sovright：测试网 Pool 和中继网络

Sovright（sovright.com）运行一个 Stratum V2 挖矿 pool 以及独立的区块中继网络。它们承担不同职责，因此将在下文分别介绍。

### 挖矿 Pool（mining.sovright.com）

Sovright 的 pool 运行在公共 Zcash 测试网（NU6、Stratum V2）上，而非主网。测试网不会支付真实的 ZEC。请使用它测试矿工配置，而非赚取收益。

- 开始时无需账户。将 CPU 或 ASIC Equihash 矿工指向该 pool，你的 shares 将显示在实时仪表板上。
- Sovright 还发布了一个开源 Stratum V2 代理，供希望自行选择区块模板、而不只是接受 pool 任务的矿工使用：

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  请将矿工指向代理，而不是直接指向 pool：

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  并使用类似 `yourname.rig1` 的工作器名称。

- Sovright 的透明度页面声明其对屏蔽交易采取"全部包含"政策，这不同于某些会过滤此类交易的 pool。每个区块都会获得签名证明，使该政策能够被独立检查。
- 在 mining.sovright.com 创建账户（使用 Google 或电子邮件登录），以追踪自己的工作器，而非示例仪表板数据。

### 中继网络（relay.sovright.com）

Sovright 还在 Zcash 主网上运行一个公共区块中继网络。当 pool 找到区块时，该区块到达网络其余部分的速度决定了它被孤立的频率，也就是说，它在传播竞赛中落败，相关奖励也会丢失。该中继使用带前向纠错的紧凑区块中继，在四个地区之间转发区块。

公共仪表板会实时显示效果：连接中继的地区接收新区块所需时间远低于普通点对点传播所需时间的一半，仪表板还会追踪网络的实时孤立率。

这是为 pool 运营商提供的基础设施，而非面向个人矿工。Sovright 的开源 mining-infra 仓库记录了一个 submitblock 中继网关，可将找到的区块扇出至网格中的速度快于原生 P2P。若要连接，请直接联系 Sovright（support@sovright.com）以获取中继对等节点地址和认证密钥。

## 针对你自己的 Zebra 节点进行挖矿

以上所有内容都是将你的矿工指向他人的 pool。另一种方式是自行运行一个节点，并让你的挖矿软件向它请求工作。由于 zcashd 于 2026 年 7 月 18 日停止运行，这意味着使用 [Zebra](/zcash-tech/zebra-full-node)，即本节介绍的节点。

Zebra 的职责很小且明确：它构建区块模板，并通过其 RPC 接口接受已解出的区块。哈希计算由挖矿软件完成，而在多名矿工之间分配奖励则是 pool 软件的工作。单独挖矿能否找到区块取决于你占全网哈希率的份额，本节不尝试估算这一点。这也是本页开头不建议大多数用户进行单独挖矿的原因。

这些步骤遵循两篇 Zebra Book 页面，即 [使用 Zcash 和 Zebra](https://zebra.zfnd.org/user/mining.html) 挖矿，以及 [在 Zebra 中使用 Docker](https://zebra.zfnd.org/user/mining-docker.html) 挖矿，其内容截至 2026 年 10 月 8 日。密钥名称和默认值会在不同版本之间变化，因此在依赖某项设置前请查阅 Book。

### 设置接收奖励的地址

使用默认设置创建配置文件，然后编辑它：

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

需要一个矿工地址（[Book：矿工地址](https://zebra.zfnd.org/user/mining.html#miner-address)）：

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra 接受透明 P2PKH 或 P2SH 地址、Sapling 地址或统一地址。对于具有多个接收器的统一地址，Book 表示 Zebra 会向单个接收器支付，"优先选择 Orchard，然后是 Sapling，最后是透明接收器"。

两个可选密钥位于同一个 `[mining]` 部分：

| 密钥 | 功能 | 限制 |
|---|---|---|
| `extra_coinbase_data` | 在你挖出的每个区块的 coinbase 输入中，于 Zebra 自身标记之后添加公开标签，例如 pool 名称（[Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)） | 86 字节。超过此限制时，"Zebra 会拒绝启动" |
| `miner_memo` | 为奖励输出附加屏蔽备忘录。与 `extra_coinbase_data` 不同，它并不公开：只有持有接收地址 viewing key 的人能够读取它（[Book](https://zebra.zfnd.org/user/mining.html#miner-memo)） | 512 字节。仅当奖励发送至屏蔽接收器时有效。使用透明地址时，它会"静默地不产生任何效果" |

### 打开 RPC 端口

挖矿软件通过 JSON-RPC 与 Zebra 通信；在你为其指定监听地址之前，它会保持关闭状态（[Book：RPC 部分](https://zebra.zfnd.org/user/mining.html#rpc-section)）：

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 是主网的标准 RPC 端口。`127.0.0.1` 使该端口仅可从同一台机器访问。

自 Zebra 2.0.0 起，cookie 会保护 RPC 端口，采用与 zcashd 所使用方法类似的机制。Zebra 在 RPC 端点启动时写入 cookie，并在关闭时删除它。默认情况下，该文件位于 Zebra 的缓存目录中，例如在 Linux 上为 `/home/user/.cache/zebra/.cookie`，且包含一行内容：

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` 会移动该文件。`rpc.enable_cookie_auth = false` 会关闭检查，同时也关闭 RPC 端口唯一的认证机制：此后任何能够访问该端口的对象都可以调用它。

### 启动 Zebra 并等待其同步

```bash
zebrad
```

Zebra 从默认位置读取配置。传入 `-c /path/to/zebrad.toml` 以使用其他文件。等待同步完成。完成后，日志会显示 `sync_percent=100.000%`（[Book：运行 zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)）。[Zebra 全节点](/zcash-tech/zebra-full-node) 涵盖硬件和磁盘空间要求。

### 使用 getblocktemplate 检查

`getblocktemplate` 是挖矿软件用于获取工作的调用，因此也是最快的测试方式（[Book：测试设置](https://zebra.zfnd.org/user/mining.html#testing-the-setup)）。请将 cookie 文件的内容替换到 `__cookie__:PASSWORD` 的位置：

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

可正常工作的设置会返回一个 `result` 对象，其中包含矿工所需的字段，包括 `previousblockhash`、`coinbasetxn`、`target` 和 `height`。如果你设置了 `extra_coinbase_data`，Book 会说明如何在 `coinbasetxn.data` 中找到你的标签。

### 将挖矿软件指向它

向你的挖矿或 pool 软件提供 RPC 端点 `127.0.0.1:8232`，以及 cookie 中的用户名和密码。Book 表示，Zebra "支持运行大多数挖矿 pool 软件所需的 RPC 方法"（[Book：运行挖矿 pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)）。

在选择软件前，请注意 Book 中的两点：

- **s-nomp 仅用于测试。** Book 将其 s-nomp 设置称为"实验性"，并表示 s-nomp "与 NU5 不兼容，因此部分挖矿功能被禁用"。其 [测试网指南](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) 补充说，s-nomp "尚未针对 NU5 或后续网络升级进行官方更新"，并建议生产环境矿工使用支持当前升级的 pool 软件。
- **Zebra 提供现成的技术栈。** Zebra 仓库在 Docker[`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) 中提供了一个 Compose 设置，可启动 Zebra 及一个挖矿 pool；如有需要，还可启动 CPU 矿工。其中的 pool 是 s-nomp，除非你修改设置，否则它将在测试网上启动，因此请将其作为了解各组成部分的方式。

### Docker 路线

Book 中最简短的路径是使用 `zfnd/zebra` Docker 镜像，并通过环境变量传入地址和 RPC 端口（[Book：在 Zebra 中使用 Docker](https://zebra.zfnd.org/user/mining-docker.html) 挖矿）。以下命令与 Book 中的命令相比仅有一项改动：它只在主机的回环地址上发布 RPC 端口，因此其他机器无法访问它。

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

这会启动一个主网节点，在 Docker 主机上发布 P2P 端口（8233），并使 RPC 端口（8232）仅能从主机本身访问。使用以下命令打印 cookie：

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **将 `0.0.0.0` 保留在 `ZEBRA_RPC__LISTEN_ADDR` 中。** 这是 Zebra 在容器内部监听的地址。Docker 会将已发布的端口转发到容器自身的网络接口，因此即使来自主机，容器内监听 `127.0.0.1` 的 Zebra 也无法接收连接。`-p` 前面的 `127.0.0.1:` 才是使该端口不暴露于网络的部分。
- **Book 中的命令** 使用 `-p 8232:8232` 发布 RPC 端口，这会在主机的每个网络接口上开放该端口。
- **要在测试网上练习，** 添加 `-e ZEBRA_NETWORK__NETWORK="Testnet"`，设置 `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`，发布 `-p 18233:18233` 和 `-p 127.0.0.1:18232:18232`，并提供测试网地址。主网地址会阻止 Zebra 在测试网上启动，反之亦然。

向矿工付款和管理钱包不在本节范围内。有关钱包方面，请参阅 [Zallet](/zcash-tech/zallet)。

## 提示和最佳实践

- **盈利能力：** 使用计算器（WhatToMine、[minezec.org 计算器](https://minezec.org/calculator/)）。数字会随 ZEC 价格、网络哈希率和电费而变化。Z15 Pro 是当前用于估算的参考机器。
- **隐私 [Privacy]：** 优先使用统一地址（`u1…`）和无账户 pool。及时屏蔽透明付款。避免重复使用地址。
- **安全性：** 使用高强度密码；在 pool/钱包上启用 2FA。绝不分享私钥。更改默认 ASIC 凭证。
- **故障排除：** 如果没有份额，请检查防火墙、防病毒软件或错误配置。加入 [forum.zcashcommunity.com](https://forum.zcashcommunity.com) 或 Reddit r/zec 等论坛。
- **监控：** 将 ASIC 仪表板哈希率与 pool 报告的哈希率进行比较。调查被拒绝或过期的份额。保持稳定连接。
- **环境：** 挖矿会消耗能源；如有可能，请使用可再生能源。在较冷气候下，热量再利用可抵消部分成本。
- **更新：** Zcash 持续发展。请查看官方来源以了解网络变化。

## 相关页面

- [Zcash 挖矿 pool](/using-zcash/zcash-mining-pools) — pool 列表和比较
- [Zcash 货币政策](/start-here/zcash-monetary-policy) — 区块奖励和发行
- [钱包](/using-zcash/wallets) — 为付款选择钱包
- [Zebra 全节点](/zcash-tech/zebra-full-node) — 运行你自己的节点
- [minezec.org](https://minezec.org/) — 以隐私为重点的挖矿实用指南（家庭、托管、租赁、无账户 pool）
