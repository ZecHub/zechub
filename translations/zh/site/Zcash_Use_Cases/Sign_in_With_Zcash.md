# <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" alt="lock icon"/> 使用 Zcash 登录

<span className="inline-flex items-center gap-[6px]"><span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>中级 - 7 分钟</span>

通过证明 [proof] 你控制着一个 Zcash 地址 [address]，即可登录，而无需使用密码。屏蔽 [shielded] 地址会隐藏余额和历史记录，因此证明你拥有该地址并不会暴露你的财务状况。目前有两种设计方案：签署质询，或发送一笔附带代码的屏蔽支付 [payment]，并将代码写入备忘录 [memo]。这种模式仍处于早期阶段，尚无正式批准的标准，各实现之间也无法互通。

本指南面向希望实现无密码登录且不收集个人数据的开发者 [developer]，也适用于不愿向每个网站提供电子邮件地址的用户。

## <img src="/content-images/warning-error-svgrepo-com-b7ea8a50da.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> 问题

大多数登录选项都会泄露一些信息：

- **密码和电子邮件**会创建与你的身份绑定的账户，而且两者最终都会出现在数据泄露记录中
- **社交账号登录**会让身份提供商知道你登录过哪些地方，以及登录时间
- **在透明 [transparent] 链 [chain] 上通过钱包 [wallet] 登录**比看起来更糟。连接钱包可能会把你的全部余额和交易 [transaction] 历史记录永久交给网站

你通常只能在便利性和信息披露之间做选择。

<br/>

## <img src="/content-images/celebration-spark-svgrepo-com-bc98dec7c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="spark icon"/> 为什么选择 Zcash？

Zcash 将*证明控制权*与*披露财务状况*分开：

- **屏蔽地址**会保护余额和交易历史记录的隐私，因此证明你持有一个地址，并不会透露你持有什么
- **加密 [encryption] 备忘录**可以在交易中私下传递一次性登录代码
- **Viewing keys**支持选择性披露 [selective disclosure]，因此你可以只向应用授予其所需内容的读取权限，不多也不少

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> 工作原理

目前已经出现两种方案。两者最终都会让应用持有一个与你对应的稳定标识符，且无需密码。

### 方案 1：签署质询

1. 应用生成一个随机的一次性质询
2. 你的钱包使用与地址关联的密钥签署该质询
3. 应用验证签名 [signature] 并让你登录

整个过程不会广播，因此无需支付手续费 [fee]，也无需等待区块 [block]。相关规范是 [ZIP 304，即 Sapling地址签名](https://zips.z.cash/zip-0304)。该规范仍是草案，因此各钱包对消息签名的支持情况不一。

### 方案 2：通过屏蔽支付证明身份

1. 应用生成一个一次性代码并显示支付请求
2. 你发送一笔附带该代码的少量屏蔽交易，并将代码写入备忘录
3. 应用监测备忘录、匹配代码，然后让你登录

如今大多数支持备忘录的钱包都能使用这种方式。代价是需要支付网络手续费，并等待确认。

### 保护地址隐私

应用无需存储你的地址也能识别你。一些实现会将地址与应用专属值一起进行哈希处理，因此同一用户在不同网站上会有不同但稳定的标识符。这样可以避免网站通过交换信息来关联你的账户。

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> 权衡

在基于此方案构建应用或依赖它之前，值得了解以下内容。

| | 签署质询 | 屏蔽支付 |
|---|---|---|
| 成本 | 免费 | 每次登录都需支付网络手续费 |
| 速度 | 即时 | 需要等待确认 |
| 钱包支持 | 有限，ZIP 304 仍是草案 | 广泛，只需支持备忘录 |
| 是否留下链上记录 | 否 | 是，会产生一笔交易 |

共同的局限性：

- **默认情况下无法恢复账户。**如果应用没有设计恢复途径，丢失密钥就意味着失去账户
- **重复使用地址可能会暴露你的关联信息。**在许多网站上使用同一个地址会重现跟踪问题，因此应用专属标识符很重要
- **没有正式批准的标准。**每个项目都有自己的方案，因此为一个项目构建的登录方式无法用于另一个项目
- **这种方式本身并不提供匿名性。**它会对应用隐藏你的财务状况，但应用仍可以在你登录后分析你的行为

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> 应避免的常见错误

- 重复使用质询代码。每个代码都应只能使用一次并快速过期，否则被捕获的代码可能会遭到重放
- 要求用户发送一笔金额可观的款项来登录。支付只是用来证明身份，因此金额应微不足道
- 在应用专属标识符足以满足需求时，仍存储原始地址
- 假设消息签名处处可用。请检查你的用户实际使用的钱包
- 事后仍将备忘录视为机密。备忘录能证明发送者采取了行动，但它不是密码

<br/>

## <img src="/content-images/checked-checkbox-svgrepo-com-7ea19022da.svg" width="28" height="28" className="inline-block align-middle mr-1 p-[2px]" alt="done icon"/> 探索中的项目

这些项目是为 [ZecHub Hackathon 3.0](https://zechub.wiki/hackathon) 的 **Zcash登录**赛道构建的。它们仍是实验项目，而非成熟产品，展现了同一个想法可以有多种不同实现方式。

- **ZecAuth** - 一个面向 Zcash的钱包连接协议，理念类似于 WalletConnect在其他领域提供的方案。应用会显示二维码或 `zecauth://`链接，其中包含质询以及应用请求的权限，例如登录、支付请求或查看权限。无需交易、无需手续费，也无需与链交互。该项目还随代码提供了书面的协议规范
- **ZShield** - 将屏蔽地址转换为 W3C DID 和 OpenID Connect 身份。浏览器会生成一对密钥，服务器通过 ZIP 304 风格的接口发出 nonce，钱包对其签名，随后服务器返回 JWT。由于生成的结果兼容 OIDC，现有应用无需定制集成即可使用
- **ZecPass** - 通过签名备忘录证明所有权，并且设计上确保应用完全无法获知用户的地址。它会生成应用范围内的哈希值作为稳定标识符，确保质询只能使用一次且有时间限制，并提供一个可直接集成的 React 按钮和 Node 验证库
- **Portal** - 通过发送一笔在备忘录中附带一次性代码的屏蔽交易来登录，目前运行于主网。同一流程还可用于解锁付费内容，以及通过链接收发资金
- **ZcashMe** - 使用屏蔽支付作为身份凭证，并专注于解决桌面端与移动端之间的衔接问题，让用户无需浏览器扩展也能在笔记本电脑上登录
- **ZBooks** - 一款会将使用 Zcash 登录视为可复用的身份验证基础组件，而非产品本身的会计与付款工具，并通过 Unified Full Viewing Key读取金库数据

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> 相关页面

- [备忘录](/using-zcash/memos) - 了解加密备忘录的工作原理，以及登录代码如何通过备忘录传递
- [Viewing Keys](/zcash-tech/viewing-keys) - 授予只读权限，而无需交出资金支出权限
- [使用屏蔽 ZEC](/zcash-use-cases/keeping-records-with-shielded-zec)保存记录 - 同一种选择性披露理念在会计领域的应用
- [在不关联身份的情况下转账](/zcash-use-cases/send-money-without-linking-identity) - 了解重复使用地址为何会损害隐私 [privacy]

<br/>
