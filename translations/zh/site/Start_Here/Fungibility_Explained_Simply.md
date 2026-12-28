<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Fungibility_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# 用简单的方式解释可互换性

## TL;DR

- 当每个单位的价值都与其他单位完全相同时，货币就是**可互换的**。
- 一张 10 美元钞票价值 10 美元，无论它在到你手里之前经历过什么。
- 在完全公开的 blockchain 上，每枚币都带有完整的历史记录，黑名单可以沿着这条记录追踪。
- **屏蔽 ZEC**会将这段历史加密。黑名单无迹可循，因此一枚屏蔽 ZEC与其他任何一枚都相同。
- 透明 ZEC像 Bitcoin 一样留下公开记录。可互换性来自屏蔽池。

---

![Infographic: public coins leave a trail that leads to a blocked wallet; shielded ZEC coins sit inside a shield with no trail for a magnifying glass to follow; bottom line reads 1 ZEC = 1 ZEC, shield your ZEC](/content-images/blacklist-needs-a-trail.webp)

## 适合哪些人阅读

- 听到"隐私币"，想知道隐私对日常货币为何重要的新手
- 遇到过"受污染的币"这个说法的人
- 需要一个简短页面以便分享链接的作者和版主

<br/>

## 一个源自 1758 年的理念

1758 年，一位名叫 Miller 的英国客栈老板收下一位客人的钞票作为付款。这张钞票是从邮寄物品中偷来的。当 Miller 把钞票拿到英格兰银行时，一位名叫 Race 的职员拒绝兑付。

此案提交至王座法院，由 Lord Mansfield 审理，他判 Miller 胜诉。一个人通过诚实、公平的交易收到钱，就拥有这笔钱。原所有者不能再把钱拿回去。

Mansfield的理由很实际。如果任何钞票都可能因为过去发生的事而被追回，那么没人能安心收下钞票，交易也会受影响。货币之所以能运作，是因为你不必查清它曾流转到哪里。这就是可互换性，它已成为法律的一部分超过 260 年。

<br/>

## 黑名单需要追踪记录

Bitcoin 和 Ethereum 会在公开账本上记录每一笔转账。任何人都能沿着一枚币的记录，追溯它曾经经过的每个钱包。交易所和分析公司会利用这些记录，根据币的过往给它们评分。一枚曾经接近过被标记地址的币可能被冻结或遭拒收，而它现在的持有人可能并没有做错任何事。

<br/>

## 陌生人也能污染你的钱包

2022 年 8 月，美国财政部制裁了 Tornado Cash，这是一款 Ethereum 混币工具。第二天，一名匿名用户从 Tornado Cash 向 600 多个公开钱包发送了 0.1 ETH，其中包括 Jimmy Fallon、Coinbase 的 CEO Brian Armstrong 以及 TRON 创始人 Justin Sun 的钱包。没人要求收到这些币。

借贷应用 Aave 在其网站上运行了钱包筛查，并标记了所有收到过来自 Tornado Cash 币款的钱包。Justin Sun 发现自己的地址在那里被屏蔽了。Aave 在几天内修正了设置。

2025 年 3 月，美国上诉法院裁定美国财政部超越了职权范围，财政部随后撤销了对 Tornado Cash 的制裁。教训依然存在：在公开账本上，陌生人可以未经你许可，就给你的钱附上一段历史。

<br/>

## 无迹可寻，也就无从标记

当你从一个屏蔽地址向另一个屏蔽地址付款时，发送方、接收方和金额都会在 blockchain 上加密。网络会用 [零知识证明](/zcash-tech/zk-snarks)验证每笔支付。它会确认数值计算无误，也没有凭空出现的币。外界只能知道发生了一笔有效支付，却永远看不到这些币来自哪里。

黑名单通过追踪一枚币的过往来运作。屏蔽 ZEC没有公开的过往可供追踪，因此没人能根据历史给币盖上"干净"或"肮脏"的戳记。像 2022 年那样的 dusting 手法也失去了意义，因为外界看不到什么进了你的钱包。每枚屏蔽 ZEC看起来都和其他屏蔽 ZEC一样。这是用数学重建的 Mansfield在 1758 年确立的规则。

这保护的是币。对个人和企业的规定保持不变，交易所也会继续核实客户身份。

你也可以选择在需要时展示自己的历史记录。[viewing key](/zcash-tech/viewing-keys)允许会计师或税务机关查看你的支付记录，但不能动用你的币。

<br/>

## 新手容易忽略的部分

Zcash有两种地址。透明地址（`t`）的运作方式与 Bitcoin 相同，因此发送到该地址的每枚币都会留下公开记录。可互换性存在于 [屏蔽池](/using-zcash/shielded-pools)中。

ZEC从交易所购买后，通常会到达一个透明地址。先将它转入屏蔽状态，此后它的流转就不会留下可见的历史。

<br/>

## 实际操作

1. 从[钱包列表](/using-zcash/wallets)中选择一个支持屏蔽地址的钱包。
2. 将 ZEC接收到屏蔽（`z`）或统一（`u`）地址。
3. 如果 ZEC到达透明 `t`地址，请在花费前将它转入屏蔽状态。
4. 向他人的屏蔽地址付款，让双方都能保持隐私。

<br/>

## 资源

- [Miller v Race（1758）1 Burr 452，判决](https://vlex.co.uk/vid/miller-v-race-803121617)
- [CoinDesk：有人通过从 Tornado Cash 发送 ETH 来恶搞名人（2022 年 8 月）](https://www.coindesk.com/policy/2022/08/09/someone-is-trolling-celebs-by-sending-eth-from-tornado-cash/)
- [The Block：Aave称，链上钱包地址审查需要 DAO 共识（2022 年 8 月）](https://www.theblock.co/post/163586/aave-says-on-chain-wallet-address-censorship-will-require-dao-consensus)
- [美国财政部：Tornado Cash 除名（2025 年 3 月）](https://content.govdelivery.com/accounts/USTREAS/bulletins/3d80cdc)

<br/>

## 相关页面

- [谁能看到你的 Zcash payment？](/start-here/who-can-see-your-zcash-payment)
- [屏蔽池](/using-zcash/shielded-pools)
- [Viewing keys](/zcash-tech/viewing-keys)
- [zk-SNARKs](/zcash-tech/zk-snarks)
- [钱包](/using-zcash/wallets)
