<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>



# VPN 与 dVPN

VPN（虚拟专用网络）会将你的网络流量发送到由他人运营的服务器，从而向你的互联网服务提供商和网络隐藏流量。去中心化 VPN（dVPN）则将这项工作分散给许多独立节点 [node]。本页将说明两者的区别、选择时需要注意的事项，以及哪些服务支持使用 Zcash 付款。

> **付款前请确认。** 这里曾列出过的几项支持使用 Zcash 付款的服务，如今已不再接受。付款选项会发生变化，因此请在转账前查看服务提供商自己的结账页面确认。

## VPN 还是 dVPN？

| | 传统 VPN | 去中心化 VPN（dVPN） |
| --- | --- | --- |
| 工作方式 | 在你的设备与服务提供商运营的一台服务器之间建立加密隧道 | 流量经由由独立节点组成的网络路由，通常采用基于区块链的激励机制 |
| 隐藏内容 | 你的网络活动，避免黑客、互联网服务提供商和本地网络看到 | 同样的内容，而且任何单一实体都更难监视整个路径 |
| 主要信任风险 | 你必须信任服务提供商不会记录或分享你的流量 | 信任分散开来，但节点质量和激励机制各不相同 |
| 审查 | 服务器可能被封锁，或被要求遵守规定 | 抵抗能力更强，因为没有中央机构控制网络 |
| 常见用途 | 私密浏览、访问有地理限制的内容，以及在公共 Wi-Fi 上获得保护 | 同样的用途，此外还可抵抗审查 |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## 选择 VPN 时需要注意什么

1. **强加密。** 使用现代协议，例如 WireGuard 或 OpenVPN。
2. **无日志政策，** 最好经过独立审计。
3. **司法管辖区。** 查看服务提供商的注册地，以及适用哪些数据保留法律。
4. **终止开关，** VPN 连接中断时会切断你的网络连接，避免流量泄露。
5. **防泄漏保护，** 防止 DNS 和 WebRTC 泄漏。
6. **服务器位置，** 方便访问其他地区的内容并降低延迟。
7. **价格和功能，** 确保套餐适合你的使用方式。

## 使用 Zcash 付款

### NymVPN

[NymVPN](https://nym.com/) 是一种去中心化 VPN，可以通过 mixnet 路由流量。它不会要求提供个人信息，并支持在结账时使用屏蔽 [shielded] ZEC 付款，支付方式为 BTCPay（[如何付款](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)）。

- 使用**屏蔽地址**付款。使用透明地址付款可能也行，但地址和金额会公开在 blockchain 上。截至 Nym 的指南发布时，该服务尚不支持统一地址。
- 按显示的确切金额付款，然后等待 1 次确认，通常只需几分钟。你的订阅会记入账户，你便可以创建访问代码。
- 任何人都可以运行节点并获得奖励，这有助于保持网络的去中心化。

要通过 Nym 路由 Zcash 钱包 [wallet] 的流量，请参阅 [通过 Nym Mixnet 路由 Zcash 钱包流量](/guides/nym-mixnet-wallet-setup)。设置方法请参阅 [Nym VPN](/guides/nym-vpn)。

### Private Internet Access

[Private Internet Access（PIA）](https://www.privateinternetaccess.com/) 于 2018 年宣布支持使用 Zcash 屏蔽付款（[公告](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)）。我们无法确认这项服务目前是否仍可用，请查看其结账页面。

## 不接受 ZEC 的隐私 VPN

这些服务常被推荐用于保护隐私，但其付款页面并未列出 Zcash。

| 服务 | 接受的付款方式 |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero、Bitcoin、Bitcoin Cash、Lightning 和现金。账户使用随机号码，无需个人信息。 |
| [NordVPN](https://nordvpn.com/) | 通过 CoinGate 使用加密货币付款：Bitcoin、Ethereum、Litecoin、稳定币和 Dogecoin。 |
| [ExpressVPN](https://www.expressvpn.com/) | 通过 BitPay 使用 Bitcoin 付款。 |

如果你使用其中一项服务，可以先通过兑换服务使用 ZEC 购买它所接受的币。请参阅 [中心化兑换](/using-zcash/centralized-swaps)，并记住，这可能会将付款与你本人关联起来。
