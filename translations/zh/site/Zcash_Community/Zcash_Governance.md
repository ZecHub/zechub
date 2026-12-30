# Zcash 资金与治理概览

Zcash的链上资金模型、区块奖励机制，以及主要组织的职责

## 1. Zcash区块奖励如何运作

Zcash是一种工作量证明加密货币。每个挖出的区块都会按照网络升级设定的固定协议规则，分配其**区块补贴**（新创建的ZEC）以及交易手续费。

### 当前模型（自NU8起，2026年12月17日，区块高度3,685,000）

每个区块新产生的ZEC按以下方式分配：

| 接收方 | 占比 | 资金用途 |
|--|--|--|
| 矿工 | 80% | 直接作为区块奖励发给矿工 |
| 未来开发与法律辩护基金锁箱 | 8% | 为未来开发与法律辩护累积资金。目前尚未定义拨付机制（[ZIP 1018](https://zips.z.cash/zip-1018)）。 |
| 持币者控制基金 | 12% | 按照ZIP 1016的规则拨付生态系统拨款。持续至第三次减半。 |

**NU6之前（2020年至2024年11月）：**每笔区块补贴的20%拨给开发组织。

- 7% → Electric Coin Company（ECC）/ Bootstrap项目
- 5% → Zcash Foundation（ZF）
- 8% → 主要拨款（现为Zcash Community Grants）

### 资金模型的演变

- **NU6（2024年11月，[ZIP 1015](https://zips.z.cash/zip-1015)）：**结束原有基金，并设立8%的ZCG资金流和12%的递延锁箱资金流。
- **NU6.1（2025年11月，[ZIP 1016](https://zips.z.cash/zip-1016)）：**将12%的资金流转为持币者控制基金，初始资金来自锁箱。
- **NU7（2026年11月，[ZIP 214](https://zips.z.cash/zip-0214) rev 3）：**将两个终止高度都调整为区块高度6,132,390，以适应25秒区块，并更新ZCG地址列表（[ZIP 2008](https://zips.z.cash/zip-2008)）。
- **NU8（2026年12月17日，区块高度3,685,000，[ZIP 1018](https://zips.z.cash/zip-1018)）：**结束ZCG的8%资金流。从该高度起至第三次减半，相同的8%将累积至未来开发与法律辩护基金锁箱。还指示一次性将50,000 ZEC从ZCG转入网络可持续性机制。

12%的持币者控制基金将根据ZIP 1016持续运作至区块高度6,132,390。新锁箱的拨付方式尚未明确；当前ZIP 1018的状态请见[zips.z.cash](https://zips.z.cash)。

## 2. 核心组织及其资金来源

**Electric Coin Company（ECC）/ Bootstrap项目**  
![ECC](/content-images/image-2024-02-03-164918723-f59419848a.webp)  
- Zcash的最初创建者（2016年）。
- 历史上，在2024年11月之前获得开发基金约7%的资金。
- 2026年1月，核心团队辞职并成立了ZODL。ECC/Bootstrap不再获得协议资金，也不再聘用主要开发团队。
-> [Electric Coin Company](https://zechub.wiki/zcash-organizations/electric-coin-company)

**Zcash开放开发实验室（ZODL）**  
![ZODL](/content-images/198608b2-9059-4cb7-aeb8-9354971376fd-d67c2d46f5.webp)  
- 由ECC前工程与产品团队于2026年1月成立。
- 从包括a16z Crypto和Coinbase Ventures在内的投资者处筹集了超过2,500万美元。
- 继续进行核心协议开发，并维护Zodl钱包（原为Zashi）。没有直接的链上协议资金。
-> [ZODL](https://zechub.wiki/zcash-organizations/zodl) · [zodl.com](https://zodl.com/)

**Zcash Foundation（ZF）**  
![ZF](/content-images/image-2024-02-03-165803028-2532c6c3ac.webp)  
- 独立的501(c)(3)非营利组织。维护Zebra并运营ZCAP。
- 历史上获得开发基金的5%。在NU6之后不再获得直接的协议资金。
- 根据ZIP 1016担任密钥持有组织。
-> [Zcash Foundation](https://zechub.wiki/zcash-organizations/zcash-foundation) · [zfnd.org](https://zfnd.org/)

**Zcash Community Grants（ZCG）**
- 由社区选举产生的委员会，为独立团队和项目提供资金。
- 在NU8（2026年12月17日）之前获得8%的区块补贴资金流。NU8之后，该资金流结束；根据ZIP 1018，相同的8%将累积至未来开发与法律辩护基金锁箱。
-> [Zcash Community Grants](https://zechub.wiki/zcash-organizations/zcash-community-grants)

**金融隐私基金会（FPF）**
- 在ZCG管理8%的资金流的开曼群岛非营利组织。
- NU8之后，该组织不再接收这笔协议拨款。
-> [Financial Privacy Foundation](https://zechub.wiki/zcash-organizations/financial-privacy-foundation)

**Shielded Labs**
- 位于瑞士、依靠捐款的独立组织。从未获得开发基金或区块奖励资金。
- 根据ZIP 1016担任密钥持有组织。
-> [Shielded Labs](https://zechub.wiki/zcash-organizations/shielded-labs) · [shieldedlabs.net](https://shieldedlabs.net/)

**Valar Group**  
![Valar Group](/content-images/valar-group.webp)  
- 由Dev Ojha领导的独立工程团队。
- 重点领域：私人持币者治理（屏蔽投票）、全节点软件（Zakura，与项目Tachyon共同领导）、PIR和协议扩容。
- Ironwood架构与形式化验证的重要贡献者。没有直接的开发基金资金。
-> [Valar Group](https://zechub.wiki/zcash-organizations/valar-group)

**项目Tachyon**
![Project Tachyon](/content-images/project-tachyon.webp)  
- 由Sean Bowe领导的扩容与密码学项目。
- 提出无感知同步和重新设计的屏蔽协议，以实现高吞吐量，并为后量子隐私提供发展路径。与Valar Group共同领导Zakura。
- 尚未推出为实际功能；不属于NU7。没有直接的开发基金资金。
-> [项目Tachyon](https://zechub.wiki/zcash-tech/project-tachyon) · [tachyon.z.cash](https://tachyon.z.cash/)

## 3. 治理 - 如何作出决策

Zcash治理结合了"链上协议规则"与"链下社会共识"：

1. **ZIP流程（Zcash改进提案）**
   - 任何人都可以提交ZIP。
   - 在论坛、Discord、GitHub上公开讨论。
   - 当前的ZIP编辑为Jack Grigg、Daira-Emma Hopwood和Kris Nuttycombe（个人身份）；Arya和Marek（Zcash Foundation）；Mark Henderson和Sam H. Smith（Shielded Labs）；Sean Bowe和Tal Derei（项目Tachyon）；以及Dev Ojha（Valar Group）。
   - ZIP获批并不会自动安排将其纳入下一次网络升级。共识类ZIP需要部署计划和实现，其规则会在指定的网络升级高度激活。

2. **商标协议（2019-2024）**
   - ECC于2019年将Zcash商标捐赠给ZF。
   - 协议最初要求ECC和ZF双方共同同意任何会创建新共识协议的网络升级。
   - 2024年4月，ECC宣布有意终止协议；正式终止通知于2024年8月发出。
   - 截至2025年，ZF是Zcash商标的唯一管理方，并采用了反映生态系统去中心化的新宽松商标政策。该商标不再发挥治理否决机制的作用。

3. **Zcash社区咨询小组（ZCAP）**
   - 由生态系统专家组成的志愿团体。
   - 用于就重大决策进行无约束力的社区投票。

4. **链上批准**
   - 网络升级在预先确定的区块高度激活。从该高度起，运行兼容软件的节点会执行新的共识规则。未升级的节点可能继续遵循升级前的共识分支，进而导致链分裂。

### 持币者控制基金与新锁箱

- 每个区块新产生的12% ZEC将根据[ZIP 1016](https://zips.z.cash/zip-1016)继续拨给持币者控制基金。该基金以原递延锁箱为初始资金，并持续至第三次减半（区块高度6,132,390）。
- 从NU8（区块高度3,685,000）起，原先的8% ZCG资金流将累积至未来开发与法律辩护基金锁箱（[ZIP 1018](https://zips.z.cash/zip-1018)）。目前尚未定义该锁箱的拨付机制。
- zips.z.cash上的ZIP文本是当前规则的权威来源。

### 速查表 - 资金演变

| 时期 | 矿工 | ECC/Bootstrap | ZF | ZCG / 锁箱 | 持币者基金 | 备注 |
|--|--|--|--|--|--|--|
| 2020年至2024年11月 | 80% | 7% | 5% | 8%（主要拨款） | - | 原开发基金（ZIP 1014） |
| 2024年11月至2025年11月 | 80% | 0% | 0% | 8%（ZCG） | 12%（递延锁箱） | NU6，ZIP 1015 |
| 2025年11月至2026年12月17日 | 80% | 0% | 0% | 8%（ZCG） | 12%（持币者控制基金） | NU6.1，ZIP 1016。根据NU7，终止高度调整为6,132,390。 |
| 2026年12月17日至第三次减半 | 80% | 0% | 0% | 8%（未来开发与法律辩护基金锁箱） | 12%（持币者控制基金） | NU8，ZIP 1018。ZCG资金流结束；8%进入新锁箱。 |

## 5. 相关资源

- 官方资金说明 -> [Zcash NU6.1资金模型](https://z.cash/upgrade/nu6-1/)
- ZIP 1015（NU6资金变更）-> [zips.z.cash/zip-1015](https://zips.z.cash/zip-1015)
- ZIP 1016（持币者模型，自NU6.1起生效）-> [zips.z.cash/zip-1016](https://zips.z.cash/zip-1016)
- ZIP 1018（NU8资金变更）-> [zips.z.cash/zip-1018](https://zips.z.cash/zip-1018)
- Zcash改进提案 -> [zips.z.cash](https://zips.z.cash)
- Zcash Community Grants门户 -> [zcashcommunitygrants.org](https://zcashcommunitygrants.org)

## 6. 锁箱仪表板

ZecHub仪表板ZEC锁箱及持币者基金中的当前金额，可在[此处](https://zechub.wiki/dashboard?tab=lockbox)查看。
