<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/What_is_ZEC_and_Zcash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash 基础知识

## 什么是 ZEC？

<iframe width="640" height="360" src="https://www.youtube.com/embed/J1Nr1VL5dGU" frameBorder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>

ZEC 是 Zcash blockchain 的数字货币。和 Bitcoin 一样，它可以在没有银行或其他中间方的情况下持有和发送。与 Bitcoin 不同，支付 [payment] 不一定要公开：网络可以验证支付，而无需知道谁向谁支付，或支付了多少。

#### 为什么隐私货币很重要？

在 Bitcoin 这样的公有 blockchain 上，每笔支付都对所有人可见，而且地址 [address] 往往可以与现实中的人关联起来。任何知道你地址的人都能查看你的余额和交易记录。分析 blockchain 的公司会大规模地做这类分析。

现金不是这样运作的。Zcash 让你可以选择何时披露财务信息，以及向谁披露。

#### 资源

- [支持 Zcash 与隐私的理由](https://www.zcashzeal.org/blog/the-case-for-zcash-amp-privacy)
- [屏蔽生态系统](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Zcash 隐私建议](https://z.cash/support/security/privacy-security-recommendations/)

## 什么是 Zcash？

Zcash 是一种开源 blockchain，实现了 Zerocash 协议，使用零知识 [zero-knowledge] 证明 [proof]（zk-SNARKs）来保护[交易 [transaction]元数据](https://nym.com/blog/what-is-metadata)。它最初的节点 [node] 软件源自 Bitcoin 的代码库，网络至今仍使用工作量证明机制，且总量上限为 2100 万枚。隐私 [privacy] 是两者的主要区别。

#### 资源

- [基础知识](https://z.cash/the-basics/)
- [运作方式](https://z.cash/technology/)

## 屏蔽与透明

Zcash 有两种地址，二者的区别决定了支付会透露多少信息。

| | 透明 | 屏蔽 |
|--|--|--|
| 发送方 | 公开 | 隐藏 |
| 接收方 | 公开 | 隐藏 |
| 金额 | 公开 | 隐藏 |
| 备忘录 | 无 | 最多 512 字节的加密 note |
| 运作方式 | Bitcoin | 现金 |

资金分别存放在不同的 pool 中：透明池和屏蔽池（Sprout、Sapling、Orchard 和 Ironwood）。在透明池与屏蔽池之间转移资金是公开的，转移金额也会公开。只有完全在屏蔽池内进行的转账才是完全私密的。[屏蔽池](/using-zcash/shielded-pools)页面会逐一介绍这些池，而[统一地址](/zcash-tech/unified-addresses)则说明一个地址如何涵盖多个池。

## 按你的意愿披露

Zcash 上的隐私并不等同于保密。如果会计师、审计师或交易对手需要查看你的活动，你可以分享[viewing key](/zcash-tech/viewing-keys)。它只能只读访问一个账户，不能用于支出。分享之后就无法收回，因此请分享能够回答问题的最小范围密钥。

## Zcash 不能做到什么

- 它不会默认让你匿名。使用透明地址，或以容易识别的金额、在容易识别的时间转入和转出屏蔽池，都可能留下踪迹。
- 它不会隐藏交易的发生，只会隐藏交易中的内容。
- 它无法保护已遭入侵的设备。请将助记词 [seed phrase] 离线保存并妥善保密。

---

## 相关页面

- [新用户指南](/start-here/new-user-guide) - 为新的 ZEC 持有者提供逐步入门指南
- [钱包](/using-zcash/wallets) [wallet] - 选择屏蔽钱包来持有你的 ZEC
- [购买 ZEC](/using-zcash/buying-zec) - 了解在哪里以及如何获取 ZEC
- [屏蔽池](/using-zcash/shielded-pools) - 了解 Zcash 池如何保护交易隐私
- [统一地址](/zcash-tech/unified-addresses) - 一个地址对应多个池
- [viewing key](/zcash-tech/viewing-keys) - 无需放弃支出控制权即可进行选择性披露 [selective disclosure]
- [zk-SNARKs](/zcash-tech/zk-snarks) - Zcash 隐私背后的密码学。
