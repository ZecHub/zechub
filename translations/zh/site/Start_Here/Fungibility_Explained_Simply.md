<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Fungibility_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# 可互换性，简单解释

## TL;DR

- 货币具有**可互换性**，是指每一个单位的价值都和任何其他单位完全相同。
- 一张 10 美元钞票就值 10 美元，不管它在进你口袋之前经历过什么。
- 在完全公开的区块链上，每枚币都带着自己的全部历史，黑名单可以沿着这条轨迹追踪。
- **屏蔽 ZEC** 把这段历史加密了。黑名单无迹可循，所以一枚屏蔽 ZEC 和任何另一枚屏蔽 ZEC 都等值。
- 透明 ZEC 和 Bitcoin 一样留下公开轨迹。可互换性来自屏蔽池。

---

![信息图：公开的币留下一条轨迹，通向一个被封锁的钱包；屏蔽 ZEC 的币待在盾牌里，放大镜找不到可追踪的轨迹；图底写着 1 ZEC = 1 ZEC，请屏蔽你的 ZEC](/content-images/blacklist-needs-a-trail.webp)

## 这篇写给谁

- 听过“隐私币”、想弄明白隐私为什么对日常货币重要的新手
- 遇到过“被污染的币”（tainted coins）这个说法的人
- 需要一个简短页面来贴链接的作者和版主

<br/>

## 一个来自 1758 年的想法

1758 年，一位名叫 Miller 的英国旅店老板收了一位客人付的钞票。那张钞票是从邮件里偷来的。Miller 把它拿到英格兰银行时，一位名叫 Race 的职员拒绝兑付。

案件到了王座法院的 Mansfield 勋爵那里，他判 Miller 胜诉。一个人在公平交易中诚实地收到钱，这笔钱就归他所有，原主人不能再把它要回去。

Mansfield 的理由很实际。如果任何一张钞票都可能因为它过去的某段经历被追回，就没人敢安心收钞票，贸易也会受损。货币之所以好用，是因为你永远不用去查它去过哪里。这就是可互换性，它进入法律已经 260 多年了。

<br/>

## 黑名单需要一条轨迹

Bitcoin 和 Ethereum 把每一笔转账都记在公开账本上。任何人都能顺着一枚币，追溯它经过的每一个钱包。交易所和数据分析公司用这条轨迹按过往给币打分。一枚曾经靠近过被标记地址的币，可能被冻结或拒收，而它现在的主人可能什么都没做错。

<br/>

## 陌生人也能弄脏你的钱包

2022 年 8 月，美国财政部制裁了 Ethereum 混币工具 Tornado Cash。第二天，一个匿名用户从 Tornado Cash 向 600 多个公开钱包各发送了 0.1 ETH，其中包括 Jimmy Fallon、Coinbase 首席执行官 Brian Armstrong 和 TRON 创始人 Justin Sun 的钱包。没有人想要这些币。

借贷应用 Aave 在自己网站上做钱包筛查，筛查标记了所有收到过 Tornado Cash 币款的钱包。Justin Sun 发现自己的地址在那里被封了。Aave 在几天内修正了设置。

2025 年 3 月，在美国上诉法院裁定财政部的制裁超出了其权限之后，财政部撤销了对 Tornado Cash 的制裁。教训留了下来：在公开账本上，陌生人可以不经你同意，就给你的钱安上一段历史。

<br/>

## 没有轨迹，就无从标记

当你从一个屏蔽地址向另一个屏蔽地址付款时，发送方、接收方和金额在区块链上都是加密的。网络用[零知识证明](/zcash-tech/zk-snarks)检查每一笔付款，确认账目对得上、没有币凭空出现。外人只知道发生了一笔有效的付款，永远看不到这些币从哪里来。

黑名单靠追踪一枚币的过往来运作。屏蔽 ZEC 没有公开的过往可追踪，所以没人能按历史给一枚币盖上“干净”或“脏”的章。像 2022 年那样的粉尘攻击也失去了意义，因为外人看不到有什么落进了你的钱包。每一枚屏蔽 ZEC 看起来都和任何另一枚屏蔽 ZEC 一样。这是 Mansfield 1758 年的规则，用数学重新实现了一遍。

这保护的是币本身。对人和企业的规则不变，交易所照样核查自己的客户是谁。

你也保留了在需要时展示自己历史的选择。[查看密钥（viewing key）](/zcash-tech/viewing-keys)可以让会计师或税务机关读取你的付款记录，但没有花掉这些币的权力。

<br/>

## 新手容易漏掉的一点

Zcash 有两种地址。透明（`t`）地址的运作方式和 Bitcoin 一样，发送到这种地址的每一枚币都留下公开轨迹。可互换性住在[屏蔽池](/using-zcash/shielded-pools)里。

在交易所买的 ZEC 往往先到达一个透明地址。先把它屏蔽起来，从那以后，它流转时就不再带着可见的过往。

<br/>

## 落到实处

1. 从[钱包列表](/using-zcash/wallets)里选一个支持屏蔽地址的钱包。
2. 用屏蔽（`z`）地址或统一（`u`）地址接收 ZEC。
3. 如果 ZEC 落到了透明 `t` 地址上，在花它之前先把它屏蔽起来。
4. 付款时付到对方的屏蔽地址，这样双方都保持隐私。

<br/>

## 资源

- [Miller v Race (1758) 1 Burr 452，判决书](https://vlex.co.uk/vid/miller-v-race-803121617)
- [CoinDesk：有人从 Tornado Cash 发送 ETH 恶搞名人（2022 年 8 月）](https://www.coindesk.com/policy/2022/08/09/someone-is-trolling-celebs-by-sending-eth-from-tornado-cash/)
- [The Block：Aave 表示链上钱包地址审查需要 DAO 共识（2022 年 8 月）](https://www.theblock.co/post/163586/aave-says-on-chain-wallet-address-censorship-will-require-dao-consensus)
- [美国财政部：Tornado Cash 除名（2025 年 3 月）](https://content.govdelivery.com/accounts/USTREAS/bulletins/3d80cdc)

<br/>

## 相关页面

- [谁能看到你的 Zcash 付款？](/start-here/who-can-see-your-zcash-payment)
- [屏蔽池](/using-zcash/shielded-pools)
- [查看密钥](/zcash-tech/viewing-keys)
- [zk-SNARKs](/zcash-tech/zk-snarks)
- [钱包](/using-zcash/wallets)
