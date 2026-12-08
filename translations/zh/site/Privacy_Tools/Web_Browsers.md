<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Web_Browsers.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>


# 网页浏览器

## 简要说明

* Brave、Mullvad 浏览器和 Tor 浏览器是本页介绍的注重隐私的浏览器。
* 选择浏览器时，请检查其指纹追踪防护、HTTPS、跟踪 Cookie 防护和链接跟踪防护。
* Chrome、Firefox、Edge 和 Brave 默认使用混合后量子密钥交换（ML-KEM）保护 HTTPS 连接。
* Brave Wallet 自版本 1.77（2025 年 4 月）起，已在桌面端支持屏蔽 ZEC 交易。

## 核心说明

### 注重隐私的浏览器

1。**Brave：**如今市场上最知名、最安全的浏览器之一。它会拦截侵犯隐私的广告和跟踪器，也会阻止第三方存储数据。

2。**Mullvad：**这是一款注重隐私的网页浏览器，由 Mullvad VPN 与 Tor Project 合作开发，旨在尽量减少跟踪和指纹识别。

3。**Tor：**这款浏览器会屏蔽 Flash、RealPlayer、QuickTime 等插件，因为这些插件可能被利用来泄露你的 IP 地址。我们不建议在 Tor 浏览器中安装其他扩展或插件。


### 选择网页浏览器时有哪些安全注意事项？

选择网页浏览器时，有几件事需要牢记：安全漏洞和攻击利用通常会定期被发现。有些浏览器在某种程度上可以追踪，但也有浏览器允许用户匿名浏览，例如 [Tor 浏览器](https://download.torproject.org/)。

**指纹识别：**如果你希望对设备上安装的软件、硬件配置等信息保密，可以考虑选择支持指纹追踪防护功能的网页浏览器。

**HTTPS 测试：**选择网页浏览器时，另一个需要关注的安全因素是 HTTPS 测试协议。它有助于加密网站连接，并隐藏 Cookie、URL 和其他类型的敏感元数据。使用 HTTPS 时，连接经过加密，网络上的第三方无法读取服务器与浏览器之间传输的内容。

**跟踪 Cookie 防护：**此外，万维网上很大一部分网页都藏有第三方跟踪器；这些跟踪器会读取并写入浏览器中的 Cookie。这些 Cookie 可能带来恶意威胁，因为它们可用于跟踪你在不同网站上的浏览活动。要防止这种跟踪，请选择会阻止未知浏览 Cookie 的网页浏览器。

**导航测试：**从一个网页浏览到另一个网页时，你会遇到许多链接（有些是内部链接，有些会指向其他网站）。点击这些链接时，某些浏览器 API 会允许第一个网站与第二个网站通信。要解决这个问题，请选择能阻止网站在你点击链接时共享跟踪数据的网页浏览器。选择你认为适合自己需求的浏览器时，请确保它具备强大的隐私功能，以及内置广告拦截器等基本功能。此外，许多这类网页浏览器支持扩展和插件，而这些扩展有时会带来安全风险；请务必从安全的生态系统或可信来源安装。

### 浏览器中的后量子加密

每个 HTTPS 连接都始于一次密钥交换。足够强大的量子计算机可以破解传统密钥交换，因此今天记录的流量可能会在将来被解密。

如今，主流浏览器已在此步骤中加入一种名为 ML-KEM 的后量子算法。它们将 ML-KEM 与传统的 X25519 密钥交换结合使用，因此攻击者必须同时破解两者。Chrome 在 2024 中发布的 131 版本起默认启用了混合 ML-KEM。Firefox、Edge 和 Brave 的当前版本也默认使用它。

你可以在 [Cloudflare Radar](https://radar.cloudflare.com/post-quantum) 检查自己的浏览器。该页面会显示你的连接使用了哪种密钥交换方式。

这项保护覆盖的是浏览器与网站之间的连接。如今网站证书仍使用传统签名。后量子证书正在测试中，Chrome 和 Cloudflare 正在开发 Merkle 树证书。
 
### Brave 浏览器 Zcash 钱包集成

> **更新：**Brave Wallet 在桌面端新增了屏蔽 ZEC 交易，功能随 1.77 版本于 2 2025 4 月发布（[Brave 公告](https://brave.com/blog/shielded-zcash/)）。当前功能列表请参阅 [钱包](/using-zcash/wallets)。

Brave 浏览器正在为 Web3 生态系统铺路。如何实现？如今，超过 2 百万个不可审查的域名可用于显示去中心化网站。借助 Brave 浏览器强大的安全功能，人们可以在不被跟踪的情况下探索互联网。Brave 和 Zcash 正携手为 Web3 生态系统带来新的隐私工具。为带来更大益处，Brave 将通过 Brave 内置的加密货币钱包，快速集成 Zcash 协议，从而革新加密货币交易。这项集成将让用户轻松安全地存储、发送和接收 ZEC，以及其他加密货币。Brave 网页浏览器与 Zcash 的合作将真正改变局面，让用户更好地掌控自己的 Web3 活动。

Brave 浏览器与 Zcash 集成的另一个有趣之处，是其私密、去中心化的消息功能；Brave、ECC 和 Filecoin Foundation 团队正携手为 Brave 浏览器打造一项注重隐私的功能。这项合作旨在通过 Zcash 协议传送私密消息和媒体内容。在此过程中，InterPlanetary 文件系统（IPFS）将在为加密内容提供安全存储能力方面发挥关键作用。

## 视觉类比

浏览网页就像在购物中心里走动。跟踪器就像跟着你从一家店逛到另一家店、记下你看过什么的店员。注重隐私的浏览器会让你戴上兜帽，融入人群。店员只看得到有人走进来，却无法认出那是你。

HTTPS 就像连接你和每家商店的一根密封管道。后量子 HTTPS 又增加了一道新式密封，这样未来的量子计算机就必须破解两道密封。

## 常见误区

- **把隐私模式或无痕模式当作匿名浏览。**隐私模式会清除本地历史记录。你的网站和网络仍能看到你的 IP 地址。Tor 浏览器会隐藏它。
- **向 Tor 浏览器添加扩展。**额外的扩展和插件可能泄露你的 IP 地址，并让浏览器更容易被识别出指纹。
- **从未知来源安装扩展。**请使用官方商店和可信的开发者提供的扩展。
- **以为 HTTPS 能隐藏一切。**HTTPS 会加密网页内容。Cookie 和指纹识别在 HTTPS 连接中同样有效。
- **以为后量子 HTTPS 能保护你的 ZEC。**它保护的是浏览器连接。Zcash 交易依赖 Zcash 自身的密码学技术。请参阅 [Zcash 是否具备后量子能力？](/zcash-tech/is-zcash-post-quantum)。
- **把 Brave 和 Zcash 部分理解成未来计划。**Brave Wallet 中的屏蔽 ZEC 已于 2025 推出。当前功能请查看 [钱包](/using-zcash/wallets)。

## 相关页面

- [Tor 和 I2P](/privacy-tools/tor-and-i2p)：隐藏你的 IP 地址和网络元数据。
- [VPN 和 dVPN](/privacy-tools/vpn-and-dvpn)：加密设备与网络之间的流量。
- [安全消息应用](/privacy-tools/secure-messengers)：提供端到端加密聊天和 Zcash 备忘录。
- [钱包](/using-zcash/wallets)：支持 ZEC 的 Brave Wallet 及其他钱包。
- [Zcash 是否具备后量子能力？](/zcash-tech/is-zcash-post-quantum)：了解 Zcash 目前如何抵御量子攻击。
