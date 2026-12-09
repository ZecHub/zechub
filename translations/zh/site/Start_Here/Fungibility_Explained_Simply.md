<!-- protected-term: Mansfield -->
<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Fungibility_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# 简明讲解可互换性

## 要点速览

- 当每个单位的价值都与其他单位完全相同时，货币就是**可互换的**。
- 一张 10 美元钞票价值 10 美元，无论它在到你手上之前经历过什么。
- 在完全公开的区块链上，每枚币都带有完整的历史记录，黑名单可以沿着这条线索追踪。
- **屏蔽 ZEC**会将这些历史记录加密。黑名单无迹可循，因此一枚屏蔽的 ZEC 与任何其他一枚都等价。
- 透明 ZEC会像 Bitcoin 一样留下公开记录。可互换性来自屏蔽池。

---

![Infographic: public coins leave a trail that leads to a blocked wallet; shielded ZEC coins sit inside a shield with no trail for a magnifying glass to follow; bottom line reads 1 ZEC = 1 ZEC, shield your ZEC](/content-images/blacklist-needs-a-trail.webp)

## 适合哪些读者

- 听说过“隐私币”，想知道隐私为何对日常货币很重要的新手
- 遇到过“受污染的币”这一说法的人
- 需要一个简短页面来引用的作者和版主

<br/>

## 一个源自 1758 年的理念

1758 年，一位名叫 Miller 的英国客栈老板收下一位客人的钞票作为支付。那张钞票是从邮件中偷来的。当 Miller 将钞票带到英格兰银行时，一位名叫 Race 的职员拒绝兑付。

案件被提交至国王座法院的曼斯菲尔德勋爵审理，他裁定 Miller 胜诉。一个人通过诚实、公平的交易收到钱，就拥有了这笔钱。原主人不能再把钱要回去。 (Lord Mansfield)

曼斯菲尔德的理由很实际。如果任何钞票都可能因为过往发生的事情而被追回，那么没人能安心收下钞票，交易也会受影响。货币之所以能运作，是因为你不必调查它曾经流通过哪里。这就是可互换性，它已成为法律的一部分超过 260 年。

<br/>

## 黑名单需要追踪线索

Bitcoin 和 Ethereum 会在公开账本上记录每笔转账。任何人都可以沿着一枚币的轨迹，追溯它曾经经过的每一个钱包。交易所和分析公司会利用这条线索，根据币的过往给它们评分。一枚曾经经过被标记地址附近的币可能被冻结或遭到拒收，而它现在的持有人也许完全没有做错任何事。

<br/>

## 陌生人也能污染你的钱包

2022 年 8 月，美国财政部制裁了 Tornado Cash，这是一款 Ethereum 混币工具。第二天，一名匿名用户从 Tornado Cash 向 600 多个公开钱包发送了 0.1 ETH，其中包括 Jimmy Fallon、Coinbase 首席执行官 Brian Armstrong 和 TRON 创始人 Justin Sun 的钱包。没人要求收到这些币。

借贷应用 Aave 在其网站上进行钱包筛查，所有收到过来自 Tornado Cash 币的钱包都被标记了。Justin Sun 发现自己的地址在那里遭到封锁。Aave 在几天内修正了设置。

美国上诉法院认定财政部越权后，财政部于 2025 年 3 月撤销了对 Tornado Cash 的制裁。教训依然存在：在公开账本上，陌生人可以未经你允许，就给你的钱附上历史记录。

<br/>

## 无迹可循，无法标记

当你从一个屏蔽地址向另一个屏蔽地址支付时，发送方、接收方和金额都会在 blockchain 上加密。网络会用 [零知识证明](/zcash-tech/zk-snarks)验证每笔支付。它会确认数字相加无误，也确认没有凭空出现的币。外界只能得知发生了一笔有效支付，永远看不到这些币来自哪里。

黑名单通过追踪币的过往来发挥作用。屏蔽 ZEC没有公开的历史记录可供追踪，因此没人能依据历史给某枚币盖上“干净”或“脏”的标签。像 2022 年那样的 dusting 手法也就失去了意义，因为外界看不到什么币进入了你的钱包。每一枚屏蔽的 ZEC看起来都和其他每一枚屏蔽的 ZEC一样。这是用数学重现曼斯菲尔德 1758 年规则。

这保护的是币。人和企业适用的规则保持不变，交易所也会继续核查客户身份。

你也可以选择在需要时展示自己的历史记录。[viewing key](/zcash-tech/viewing-keys)可以让会计师或税务机关查看你的支付记录，但不能让他们动用这些币。

<br/>

## 新手容易忽略的部分

Zcash有两种地址。透明（`t`）地址的运作方式与 Bitcoin 类似，因此发送到其中的每枚币都会留下公开记录。可互换性存在于[屏蔽池](/using-zcash/shielded-pools)中。

在交易所购买的 ZEC通常会到达一个透明地址。先将它屏蔽，此后它就能在没有可见历史记录的情况下流通。

<br/>

## 实际操作

1. 从[钱包列表](/using-zcash/wallets)中选择一个支持屏蔽地址的钱包。
2. 将 ZEC接收到屏蔽（`z`）或统一（`u`）地址。
3. 如果 ZEC到达了透明 `t` 地址，请在花费之前将它屏蔽。
4. 向他人的屏蔽地址付款，让双方都能保护隐私。

<br/>

## 资源

- [Miller v Race (1758) 1 Burr 452，案件摘要](https://swarb.co.uk/miller-v-race-1758/)
- [CoinDesk：有人向名人发送来自 Tornado Cash 的 ETH，进行恶搞（2022 年 8 月）](https://www.coindesk.com/policy/2022/08/09/someone-is-trolling-celebs-by-sending-eth-from-tornado-cash/)
- [The Block：Aave称，在链上审查钱包地址需要 DAO 共识（2022 年 8 月）](https://www.theblock.co/post/163586/aave-says-on-chain-wallet-address-censorship-will-require-dao-consensus)
- [美国财政部：Tornado Cash 除名（2025 年 3 月）](https://content.govdelivery.com/accounts/USTREAS/bulletins/3d80cdc)

<br/>

## 相关页面

- [谁能看到你的 Zcash 支付？ (Zcash payment)](/start-here/who-can-see-your-zcash-payment)
- [屏蔽池](/using-zcash/shielded-pools)
- [Viewing key](/zcash-tech/viewing-keys)
- [zk-SNARKs](/zcash-tech/zk-snarks)
- [钱包](/using-zcash/wallets)
