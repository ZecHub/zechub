<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Tor_and_I2P.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>



# Tor 和 I2P

Tor 和 I2P 是两个可以隐藏流量来源的网络。本页介绍它们的区别、如何通过 Tor 路由 Zcash 钱包 [wallet]，以及目前 Zcash 节点 [nodes] 无法实现的功能。

> **简短回答。** Tor 是钱包连接或浏览网页匿名化的实用选择。目前没有 Zcash 节点支持 I2P。现在不支持通过 Tor 运行节点：zcashd 已于 2026 年 7 月 18 日停止支持，而 Zebra 的 Tor 功能在上游仍处于禁用状态。Tor 隐藏的是 *你在哪里*，而不是 *你在链上 [on-chain] 做什么*，因此透明 [transparent] 交易 [transaction] 仍然是公开的。

## Tor 和 I2P 对比

| | Tor | I2P |
| --- | --- | --- |
| 它是什么 | 一个通过 3 个中继路由流量的网络 | 一个完全加密的点对点覆盖网络 |
| 能否访问普通网络 | 可以，也能访问 onion 服务 | 不可以，它专为 I2P 内部的服务（电子邮件、聊天、种子下载）打造 |
| Zcash 支持 | 钱包可以通过它连接；见下文 | 目前没有 Zcash 节点支持它 |
| 最适合的用途 | 钱包连接和浏览网页匿名化 | 访问网站和服务而不透露你的地址 [address] |

如需详细对比，请参阅 [I2P 项目关于 Tor](https://geti2p.net/en/comparison/tor) 的对比，以及 [Privacy Guides 关于 Tor](https://www.privacyguides.org/en/tor/) 的页面。

## Tor

[Tor](https://www.torproject.org/) 是一个代理网络。应用通过它连接，流量则经由 Tor 网络路由，从而向用户所访问的网站和服务器隐藏用户的 IP 地址。

### 使用 Orbot 通过 Tor 路由移动钱包

Orbot 是一款免费的虚拟专用网络（VPN），专为智能手机设计，可将设备上所有应用的流量通过 Tor 网络路由。

按照以下说明，通过 Tor 路由 Zcash 钱包。请注意，本指南早期版本曾使用 YWallet，但它已停止维护，且在 Ironwood 之后不会跟随网络更新，因此请从 [钱包](/using-zcash/wallets) 页面中选择仍在维护的钱包。

<PointList>

<PointItem n="1" title="安装 Orbot">

从应用商店下载并安装*Orbot*。

</PointItem>

<PointItem n="2" title="打开启用 Tor 的应用">

安装完成后会显示欢迎消息。继续进入 *Orbot* 主页，然后点击 *“Tor 启用的应用”。*

</PointItem>

<PointItem n="3" title="选择你的钱包">

屏幕上会显示与 Tor 兼容的应用页面。在列表中找到你的 Zcash 钱包，并确保已选中。

</PointItem>

<PointItem n="4" title="批准 VPN 请求">

屏幕上会出现 VPN 设置连接请求，允许 *Orbot* 监控网络流量。批准此权限后，*Orbot* 将初始化。

</PointItem>

<PointItem n="5" title="检查连接">

查看任务栏或 Orbot 主页，确认 Tor 正在运行；当你看到“已连接到 Tor 网络”时，即表示连接成功。

</PointItem>

</PointList>

*注意：如果你的移动网络屏蔽了 Tor，可以使用桥接服务器作为替代连接方式。*

### 在电脑上安装 Tor

* Tor 浏览器可从官方网站下载，你可以点击[此处](https://download.torproject.org/)访问链接。

 安装 Tor 最方便的方式是使用 Tor Browser Bundle。如果你更倾向于无头安装，也可以单独安装 Tor 守护进程。

*注意：默认情况下，Tor Browser Bundle 会在 tcp/9150 上开放 SOCKS 监听器，而 Tor 守护进程会在 tcp/9050 上开放 SOCKS 监听器。*

* 请参阅 Tor Project 提供的、适用于你操作系统的安装[说明](https://support.torproject.org/little-t-tor/getting-started/installing/)。

## I2P

[Invisible Internet Project](https://geti2p.net/en/about/intro) 会向观察者隐藏消息的内容、来源和目的地。

### 安装 I2P

I2P 有 2 种实现。原版 [Java I2P](https://geti2p.net/en/download) 可在 Windows、macOS、Linux 和 Android 上运行。[i2pd](https://i2pd.website/) 使用 C++ 编写，更轻量，通常适用于服务器或低功耗设备。

运行后，I2P 会在 `127.0.0.1:7657` 上提供本地控制台，并在 `127.0.0.1:4444`（HTTP）和 `127.0.0.1:4447`（SOCKS）上提供代理。首次启动时，请预留几分钟：I2P 必须先通过网络建立隧道，之后才能正常工作；在线时间越长，运行速度就越快。

### I2P 和 Zcash

请注意，**目前没有 Zcash 节点原生支持 I2P。** Zebra 不支持 I2P，zcashd 也不支持。如果你看到某个指南声称可以通过 I2P 运行 Zcash 节点，那它描述的功能并不存在于该软件中。

在这里，I2P 真正有用的地方是钱包周边的一切：访问网站、论坛或服务时不透露你的地址。如今，若要将钱包连接本身匿名化，实用的选择是 Tor，下文将对此进行介绍。

## 通过 Tor 运行节点

这部分的变化最大，坦率地说，现在比过去更难实现。

**zcashd 已不复存在。** 它已停止支持，并于 2026 年 7 月 18 日在区块 [block] 3,417,100 停止运行。它不会重新启动，下载页面会返回 404，apt 软件源也已停止提供服务。任何指导你运行 `zcashd -proxy=127.0.0.1:9050` 的说明现在都不再适用。

**Zebra 目前也无法实现这一点。** Zebra 是仍在维护的节点，其网络 crate 确实包含用于 Tor 的隔离连接代码，但该功能在 `zebra-network/Cargo.toml` 中已被注释掉：

```
# tor = ["arti-client", "tor-rtcompat"]
```

crate 文档也明确说明了这一点：“在 `arti-client` 的依赖项 `x25519-dalek v1.2.0` 更新之前，Tor 连接目前处于禁用状态。”`connect_isolated_tor` 函数也一并被注释掉了。因此，目前没有受支持的方法可以通过 Tor 运行 Zcash 节点。

如果你现在需要节点级匿名性，可行的做法是在操作系统层面将整台机器接入 Tor 或 VPN，而不是配置节点本身。这样可以保护你的网络位置，而不必依赖尚未构建的节点功能。

## 你现在仍然可以做什么

- **使用 Orbot 通过 Tor 路由钱包**，适用于移动设备，如上文所述。这对大多数人来说是实用的选择，并且可以向钱包连接的 lightwalletd 服务器隐藏你的 IP
- **使用 Tor Browser** 浏览区块浏览器、论坛和其他你不希望因地址而被关联的内容
- **记住 Tor 无法隐藏的内容。** 它可以匿名化你的网络位置，但不能匿名化你的链上活动。从透明地址发送仍然是公开的，而资金在屏蔽池 [shielded pools] 之间转移时，金额仍会公开。关于哪些内容仍然可见，请参阅[屏蔽池](/using-zcash/shielded-pools)

## 相关页面

- [VPN 和 DVPN](/privacy-tools/vpn-and-dvpn)：VPN 替代方案及其对比
- [Web Browsers](/privacy-tools/web-browsers)：提升日常隐私 [privacy] 的浏览器安全性
- [Arti](/privacy-tools/arti-tor)：Tor Project 的 Rust 客户端
- [Secure Messengers](/privacy-tools/secure-messengers)：私密通信工具 [tools]
- [区块浏览器能看到什么](/zcash-tech/what-a-block-explorer-can-see)：网络层隐私能保护和不能保护的内容
- [屏蔽池](/using-zcash/shielded-pools)：即使采用网络层匿名化，链上仍有哪些内容可见
