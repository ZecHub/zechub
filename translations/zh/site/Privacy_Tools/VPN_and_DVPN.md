<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# VPN 与 dVPN

VPN 会将你的流量发送到由他人运营的服务器，从而对互联网服务提供商和网络隐藏你的流量。去中心化 [decentralized] VPN（dVPN）则将这项工作分散到许多独立节点 [node] 上。本页将说明两者的区别、选择时需要关注的方面，以及哪些服务接受使用 Zcash 支付。

> **付款前请确认。** 曾经在此列为接受 Zcash 的几项服务，如今已不再接受。支付 [payment] 选项可能会变动，因此请在汇款前通过服务提供商自己的结账页面确认。

## VPN 还是 dVPN？

| | 传统 VPN | 去中心化 VPN（dVPN） |
| --- | --- | --- |
| 工作方式 | 在你的设备与由服务提供商运营的一台服务器之间建立加密 [encryption] 隧道 | 流量通过由独立节点组成的网络进行路由，通常采用基于 blockchain 的激励机制 |
| 隐藏的内容 | 你的活动，使其不被黑客、互联网服务提供商和本地网络看到 | 同样的内容，而且任何单一实体都更难监视整个路径 |
| 主要信任风险 | 你必须信任服务提供商不会记录或分享你的流量 | 信任分散在多方，但节点质量和激励机制各不相同 |
| 审查 | 服务器可能遭到封锁或被勒令配合 | 抗审查能力更强，因为没有中央机构控制网络 |
| 常见用途 | 隐私浏览、访问受地理限制的内容、在公共 Wi-Fi 上获得保护 | 同上，另加抗审查能力 |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## 选择 VPN 时需要关注的方面

1. **强大的加密。** 使用 WireGuard 或 OpenVPN 等现代协议。
2. **无日志政策，** 最好经过独立审计。
3. **司法管辖区。** 了解服务提供商的所在地，以及适用的数据保留法律。
4. **终止开关，** 如果 VPN 断开，该功能会切断你的连接，防止信息泄露。
5. **防泄漏保护，** 防止 DNS 和 WebRTC 泄漏。
6. **服务器位置，** 便于访问其他地区的内容并降低延迟。
7. **价格和功能，** 确保套餐符合你的使用方式。

## 使用 Zcash 支付

### NymVPN

[NymVPN](https://nym.com/) 是一款去中心化 VPN，可以通过 mixnet 路由流量。它不要求提供个人信息，并且支持在结账时通过 BTCPay 使用屏蔽 [shielded] ZEC 支付（[如何支付](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)）。

- 使用**屏蔽地址 [address]**发送。从透明 [transparent] 地址发送也可能可行，但地址和金额会公开显示在 blockchain 上。根据 Nym 的指南，当时尚不支持统一地址。
- 按显示的准确金额发送，然后等待 1 次确认，通常只需几分钟。你的订阅会到账，你便可以创建访问代码。
- 任何人都可以运行节点并获得奖励，从而维持网络的去中心化。

如需通过 Nym 路由 Zcash 钱包 [wallet] 的流量，请参阅 [通过 Nym Mixnet](/guides/nym-mixnet-wallet-setup) 路由 Zcash 钱包流量。设置方法请参阅 [Nym VPN](/guides/nym-vpn)。

### Private Internet Access

[Private Internet Access（PIA）](https://www.privateinternetaccess.com/) 于 2018 年宣布支持 Zcash 屏蔽支付（[公告](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)）。我们无法确认目前是否仍提供此选项，因此请查看其结账页面。

## 不接受 ZEC 的隐私 [privacy] VPN

这些服务通常因隐私保护而受到推荐，但其支付页面没有列出 Zcash。

| 服务 | 接受的支付方式 |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero、Bitcoin、Bitcoin Cash、Lightning 和现金。账户使用随机编号，不包含个人信息。 |
| [NordVPN](https://nordvpn.com/) | 通过 CoinGate 使用加密货币支付：Bitcoin、Ethereum、Litecoin、稳定币和 Dogecoin。 |
| [ExpressVPN](https://www.expressvpn.com/) | 通过 BitPay 使用 Bitcoin 支付。 |

如果你使用其中一项服务，可以先通过兑换 [swap] 服务购买对方接受的币种，再使用 ZEC。请参阅 [中心化兑换](/using-zcash/centralized-swaps)，并注意这可能会将这笔支付与你本人关联起来。
