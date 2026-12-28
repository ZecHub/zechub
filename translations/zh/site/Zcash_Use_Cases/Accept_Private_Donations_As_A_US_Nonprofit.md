# <img src="/content-images/money-business-and-finance-svgrepo-com-eac0e054bd.svg" width="24" height="24" alt="finance icon"/> 接受私人 ZEC捐赠的美国非营利组织

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  中级 - 10 分钟
</span>

> 本页面提供一般信息，不构成法律或税务建议。美国税务规则会发生变化，因此请向会计师或税务顾问核实每个步骤。以下每条规则都链接到其 IRS来源；这些来源于 2026 年 10 月依据 Publication 526（适用于 2025 年的纳税申报）和 Form 8283（2025 年 12 月修订版）进行了核查。IRS虚拟货币常见问题解答针对 2025 年以前的交易编写，因此请对照当前指南进行核实。

美国慈善机构可以接受 ZEC，同时保护捐赠者和余额的隐私。将捐赠存入由机构控制的屏蔽 (shielded) 钱包 (wallet)，向捐赠者提供所需的收据和 IRS表格，并保留会计师可以核查的记录。

本指南适用于 501(c)(3) 慈善机构、教会和社区团体的财务主管、簿记员和董事会成员，也适用于想了解非营利组织需要捐赠者提供哪些信息的捐赠者。个人和创作者请参阅 [以私密方式接收捐赠](/zcash-use-cases/receive-donations-privately)。

## <img src="/content-images/warning-error-svgrepo-com-b7ea8a50da.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> 问题所在

大多数面向美国慈善机构的加密货币捐赠服务都会提供透明 (transparent) 地址，或代你兑换捐赠。在透明地址上，任何人都能看到每笔捐赠、金额和余额。捐赠者有意私下捐赠，但捐赠一到账，这份隐私就不复存在。

非营利组织还需要处理个人不必面对的文书工作：捐赠收据、大额捐赠所需的 IRS表格，以及年度申报。只要在收到第一笔捐赠前做好规划，隐私保护和文书工作就能兼顾。

<br/>

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> 哪些信息会保密，哪些不会

| | 捐入你的屏蔽地址的屏蔽捐赠 |
|---|---|
| 公众 | 无法看到捐赠者、你的地址或金额 |
| 你的机构 | 可以看到金额和任何备忘录 (memo)；只有在捐赠者告知的情况下才能知道其身份 |
| 你的会计师 | 可以查看你分享的信息，例如通过 [viewing key](/zcash-tech/viewing-keys) |
| 出售时 | 如果你的交易所只接受透明存款，那么你从屏蔽 pool 转出的金额就会公开（参见 [turnstile](/zcash-tech/the-turnstile)） |

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> 所需准备

- 一份经董事会批准、涵盖加密货币的捐赠接受政策
- 一个带有屏蔽地址、由机构控制的 [钱包](/using-zcash/wallets)
- 如果计划将 ZEC兑换成美元，则需要一个以机构名义开设的交易所账户
- 一位处理过非现金捐赠的会计师

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> 分步指南

### 第 1 步：制定政策

写下以下内容，并请董事会批准：
- 谁可以转移资金，以及每次转移是否必须由两人批准
- 是否立即出售每笔捐赠，还是留存部分 ZEC
- 是否接受匿名捐赠，以及接受的最高金额

### 第 2 步：设置由机构控制的钱包

- 在机构设备上创建钱包，而不是使用个人手机
- 离线保存助记词，由两名负责人分别保管并能够取用
- 如需共同控制，请参阅 [运营私密社区金库](/zcash-use-cases/private-community-treasury)

### 第 3 步：公布屏蔽地址

- 在捐赠页面上分享仅支持屏蔽功能的地址。[统一地址](/using-zcash/unified-addresses)以 `u1` 开头，但也可能包含透明接收方，因此，只支持透明地址的钱包发出的捐赠会公开到账。如果你的钱包提供仅支持屏蔽功能的地址，请使用该地址。
- 不要公布透明地址（以 `t1` 或 `t3` 开头）
- 请希望收到收据的捐赠者将电子邮箱填写在 [备忘录](/using-zcash/memos)中。备忘录经过加密，只有你的机构可以读取。

### 第 4 步：记录每笔捐赠

每笔捐赠都要记录：
- 收到日期和时间
- ZEC的金额
- 收到时的美元价值，以及所用的价格来源
- 交易 ID 和备忘录

IRS将 ZEC视为财产（[Notice 2014-21](https://www.irs.gov/pub/irs-drop/n-14-21.pdf)），因此在账簿中应将其记作非现金捐赠。如需为会计师提供只读访问权限，请参阅 [使用屏蔽 ZEC](/zcash-use-cases/keeping-records-with-shielded-zec)保存记录。

### 第 5 步：为金额达到 $250 的捐赠出具确认函

没有你的书面确认函，捐赠者就不能抵扣单笔金额达到 $250 的捐赠（[Publication 1771](https://www.irs.gov/pub/irs-pdf/p1771.pdf)）。对于 ZEC捐赠，请写明：
- 你的机构名称
- 收到捐赠的日期
- 捐赠内容，例如 "1.5 ZEC"。不要填写美元价值：捐赠估值应由捐赠者负责。
- 你是否提供了任何回报，例如 "未因这笔捐赠提供任何商品或服务。"

捐赠者必须在提交纳税申报前收到确认函（[Publication 526](https://www.irs.gov/pub/irs-pdf/p526.pdf)）。机构通常会在次年 1 月 31 日前寄出；收到捐赠后立即寄出最为简单。

### 第 6 步：为超过 $5,000 的捐赠签署 Form 8283

如果捐赠者申报的金额超过 $5,000，就需要合格评估。加密货币不属于公开交易证券，因此也需要对其进行评估（[Publication 526](https://www.irs.gov/pub/irs-pdf/p526.pdf)、[CCA 202302012](https://www.irs.gov/pub/irs-wd/202302012.pdf)）。捐赠者会将 [Form 8283](https://www.irs.gov/pub/irs-pdf/f8283.pdf)交给你，你需要在 B 部分的受赠方栏签名。你的签名确认你在该日期收到了 ZEC；但不代表你确认了捐赠者申报的价值（[IRS常见问题解答，Q36](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)）。

### 第 7 步：如有需要，将其兑换成美元

- 请在 [托管交易所](/using-zcash/custodial-exchanges)中查看哪些交易所接受屏蔽存款。许多交易所只接受透明存款。
- 如果你的交易所只接受透明存款，请在出售时一次性将 ZEC从屏蔽钱包转入交易所。该金额会公开，但其他捐赠和余额仍然保密。
- 如果你在收到 ZEC后三年内出售，并且签署了捐赠者 Form 8283 的 B 部分，则须在出售后 125 天内提交 [Form 8282](https://www.irs.gov/pub/irs-pdf/f8282.pdf)，并向捐赠者寄送副本（[IRS常见问题解答，Q37](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)）。

### 第 8 步：在年度申报中报告

在 Form 990 系列申报表中，将 ZEC捐赠作为非现金捐赠申报；如果适用于你的机构，还要填写 [Schedule M](https://www.irs.gov/forms-pubs/about-schedule-m-form-990)。请咨询会计师，了解如何列报匿名捐赠。

<br/>

## <img src="/content-images/user-svgrepo-com-21adf62b7c.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="user icon"/> 匿名捐赠者：可以和不可以申报什么

- 对公众保密不等于对你匿名。捐赠者可以私下捐赠，同时在备忘录中留下电子邮箱以便收到收据。
- 对你保持匿名的捐赠者无法获得确认函，因此不能抵扣单笔金额达到 $250 的捐赠。
- 金额超过 $5,000 时，捐赠者还需要评估报告，以及你在 Form 8283 上的签名，这意味着他们必须告知你自己的身份。
- 对捐赠者而言，持有超过 1 年的 ZEC捐赠通常可以按公平市价抵扣，且该捐赠无需缴纳资本利得税（[IRS常见问题解答，Q34–Q35](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)）。

请在捐赠页面上说明这一点，让捐赠者在捐赠前作出选择。

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> 常见错误

- 将捐赠存放在工作人员的个人钱包中
- 将透明地址或交易所存款地址公布为捐赠地址
- 在确认函中填写美元价值
- 在 3 年内出售后忘记提交 Form 8282
- 向匿名捐赠者承诺可以享受税务抵扣

<br/>

## 来源

- [IRS：虚拟货币交易常见问题解答](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)（Q34–Q37 涉及慈善机构）
- [IRS Notice 2014-21](https://www.irs.gov/pub/irs-drop/n-14-21.pdf)
- [IRS Publication 1771：慈善捐赠、证明文件和信息披露](https://www.irs.gov/pub/irs-pdf/p1771.pdf)
- [IRS Publication 526：慈善捐赠](https://www.irs.gov/pub/irs-pdf/p526.pdf)
- [IRS Publication 561：确定捐赠财产的价值](https://www.irs.gov/pub/irs-pdf/p561.pdf)
- [IRS Chief Counsel Advice 202302012：加密货币捐赠的评估](https://www.irs.gov/pub/irs-wd/202302012.pdf)
- [Form 8283](https://www.irs.gov/pub/irs-pdf/f8283.pdf) 和 [Form 8282](https://www.irs.gov/pub/irs-pdf/f8282.pdf)

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> 相关

- [以私密方式接收捐赠](/zcash-use-cases/receive-donations-privately) - 面向个人的同类指南
- [使用屏蔽 ZEC](/zcash-use-cases/keeping-records-with-shielded-zec)保存记录 - 用备忘录和 viewing key 管理账簿
- [Viewing Keys](/zcash-tech/viewing-keys) - 为会计师或审计师提供只读访问权限
- [Turnstile](/zcash-tech/the-turnstile) - ZEC离开屏蔽 pool 时，哪些信息会公开

<br/>

## 下一步

- [捐赠去向 ZEC](/zcash-use-cases/where-to-donate-zec)

<br/>
