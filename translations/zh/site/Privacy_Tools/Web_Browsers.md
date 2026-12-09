<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Web_Browsers.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>



# 网页浏览器[browser]

浏览器会看到你在网上做的一切，也是网站追踪你的最简单途径。本页比较 3 款注重隐私[privacy]的浏览器，列出选择浏览器时需要检查的事项，并说明 Zcash 的定位。

## 3 种选项对比

| 浏览器 | 最适合 | 功能 |
| --- | --- | --- |
| [Brave](https://brave.com/) | 日常使用 | 拦截侵犯隐私的广告、跟踪器和第三方数据存储。内置加密货币钱包[wallet]，支持 Zcash。 |
| [Mullvad 浏览器](https://mullvad.net/en/browser) | 减少跟踪和指纹识别 | 由 Mullvad VPN 与 Tor Project 共同开发。它采用 Tor Browser 的反指纹识别设计，但不使用 Tor 网络，因此需要搭配 VPN 使用。 |
| [Tor 浏览器](https://www.torproject.org/download/) | 匿名性 | 通过 Tor 网络发送流量，从而向你访问的网站隐藏你的 IP 地址[address]。 |

使用 Tor Browser 时，不要安装额外的扩展或插件。它们可能改变浏览器呈现给网站的样子，让你更容易被单独识别，其中一些还可能泄露你的真实 IP 地址。有关 Tor 的更多信息，请参阅 [Tor 和 I2P](/privacy-tools/tor-and-i2p)。手机上的浏览器随操作系统提供；请参阅 [GrapheneOS](/privacy-tools/grapheneos)。

## 选择浏览器时要注意什么

- **抵御指纹识别。** 网站可以通过你的软件、硬件和设置来识别你。优先选择能让用户看起来相似，或限制网站可读取信息的浏览器。
- **始终使用 HTTPS。** HTTPS 会加密连接，因此网络上的其他人无法读取内容，也无法看到你使用了哪些页面或 Cookie。选择能够强制使用 HTTPS，并在网站不支持 HTTPS 时发出警告的浏览器。
- **拦截跟踪器和 Cookie。** 许多网页都带有隐藏的第三方跟踪器，会读取和写入 Cookie，以便跨网站跟踪你。选择能够拦截这些跟踪器的浏览器。
- **防止跨网站跟踪。** 点击链接时，浏览器功能可能会告诉第二个网站你来自哪里。选择能够阻止网站以这种方式共享跟踪数据的浏览器。
- **谨慎使用扩展。** 扩展可能造成安全漏洞。只从可信来源安装扩展，并尽量减少扩展数量。
- **及时更新。** 浏览器漏洞经常被发现，因此请及时更新浏览器。

## Brave 和 Zcash

Brave Wallet 是 Brave 浏览器内置的钱包，支持屏蔽[shielded] Zcash。根据 Brave 的 [公告](https://brave.com/blog/shielded-zcash/)，屏蔽交易[transaction] 于 2025 年 4 月随 1.77 版登陆桌面端，并宣布 Android 和 iOS 版本将于之后推出。Brave Wallet 还支持包含 Zcash 的跨链[cross-chain]兑换[swap]，通过 NEAR Intents 实现。

2025 年 8 月，用户在 Zcash Community Forum 上报告了一些限制；这些限制之后可能已有变化：通过助记词[seed phrase]恢复钱包时，只能恢复透明[transparent]资金；只能使用一个屏蔽账户；而且无法从屏蔽地址向透明地址转账（[论坛帖子](https://forum.zcashcommunity.com/t/current-limitations-of-zcash-support-in-brave-wallet/51908)）。请阅读 [Brave Wallet 指南](/guides/brave-wallet-guide)，并在将资金存放于此之前确认当前情况。

## 相关页面

- [Tor 和 I2P](/privacy-tools/tor-and-i2p)
- [VPN 和 dVPN](/privacy-tools/vpn-and-dvpn)
- [GrapheneOS](/privacy-tools/grapheneos)
- [安全通讯工具](/privacy-tools/secure-messengers)
