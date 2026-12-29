<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Moving_Out_Of_Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# 将 ZEC 迁出 Sapling

> 一项提案拟从 2027 年 1 月 12 日起暂停所有 Sapling 支出。目前尚未作出决定。如果你持有 Sapling ZEC，请在此之前将其转移到 Ironwood。

## 简要说明

- **提案内容：** 从 2027 年 1 月 12 日起，暂时暂停所有 Sapling 交易，直到量子恢复方案上线。
- **是否已经决定？** 尚未决定。两项咨询投票将于 2027 年 1 月 5 日结束，矿工还必须采用这项变更。
- **应该怎么做：** 更新你的钱包，并将 Sapling ZEC 转移到 Ironwood。ZODL、Zkool、Cake Wallet、Vizor 和 Nozy 都能执行此操作。
- **哪些人不应等待：** 从 zcashd 导出过密钥的人，或持有并非由自己仍保存的助记词生成的密钥的人。
- **这会暴露什么：** 转出 Sapling 的金额是公开的。资金在 Ironwood 内的去向则不会公开。

_最后检查时间：2026 年 12 月 28 日。_

## 你持有 Sapling ZEC 吗？

Sapling 是较早的一种屏蔽池。自 [NU8](/zcash-tech/nu8) 于 2026 年 12 月 17 日激活以来，不能再有新的 ZEC 进入其中，但其中已有的 ZEC 仍然可以支出。

如果符合以下任一情况，请检查是否持有：

- 你在以 `zs` 开头的地址收到了 ZEC
- 你的钱包显示 Sapling 余额，或显示要求你转移 Sapling 资金的横幅
- 你有旧钱包、`wallet.dat` 文件，或多年未打开过的助记词

统一地址（`u1...`）也可能包含 Sapling 接收方，因此使用统一地址并不能排除这种情况。最稳妥的检查方式是在更新后的应用中打开钱包并等待同步完成。

ZEC 位于 Ironwood、Orchard 或透明地址时，不属于此提案的范围。

## 提案内容

2026 年 12 月 22 日，10 家 Zcash 组织[提出](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414)从 2027 年 1 月 12 日起暂停 Sapling 提款。Sapling 使用的椭圆曲线类型不同于 Orchard 和 Ironwood，而针对该类型曲线的已知最佳攻击自 11 月以来迅速改进。Zcash Foundation 表示它不知道有任何正在进行的攻击，并称目前已知的攻击尚不切实际，因此这项暂停是一种预防措施。量子安全恢复方法上线后，Sapling 将重新开放。

| 问题 | 答案 |
| --- | --- |
| 这是最终决定吗？ | 不是。Zcash 社区顾问小组和币持有者投票属于[咨询性质](https://zfnd.org/the-sapling-pause-poll)，并将于 2027 年 1 月 5 日结束。矿工也必须采用这项变更。 |
| 如果我错过截止日期会怎样？ | 如果暂停实施，在 pool 重新开放之前，你将无法支出 Sapling ZEC。目前尚未确定重新开放日期。 |
| 我能通过恢复方案找回资金吗？ | 预计使用标准软件钱包并持有助记词的资金可以恢复。从 zcashd 导出的一些密钥可能无法恢复，例如使用 `z_exportkey` 导出的密钥。 |

## 目前哪些钱包可以执行此操作

| 钱包 | Sapling 至 Ironwood | 如何操作 |
| --- | --- | --- |
| [ZODL](https://zodl.com) 3.24 或更高版本（iPhone 和 Android） | 可以，一次转账完成 | 等待同步，然后按照主屏幕上的提示操作。仅适用于软件钱包。 |
| [Zkool](https://github.com/hhanh00/zkool2/releases) 6.40.1 或更高版本 | 可以，分小额转移 | 打开 Note Migration。选择 Sapling 作为来源，选择 Ironwood 作为目的地。 |
| [Cake Wallet](https://cakewallet.com) 6.7.0 或更高版本 | 自动完成 | 保持应用更新并同步。无需按任何按钮。 |
| [Vizor](https://vizor.cash/) 0.0.73 或更高版本 | 可以，一步完成 | 按照主屏幕上的横幅提示操作。不适用于 Keystone 或 Ledger 账户。 |
| [Nozy](https://www.nozywallet.com/) 桌面测试版.13 | 可以，一次迁移一个 note | 打开 Sapling 标签页，按下 Shield Sapling，重复操作直到内容为空。它需要 Zebra 节点，因此适合高级用户。 |
| Zingo | 暂不支持 | Zingo PC 3.1.2 和 Zingo 移动版 3.1.1 仅迁移 Orchard 资金。 |
| YWallet | 不支持 | 它已不再支持 Zcash。请改为在 Zkool 中恢复助记词。 |

尚未确认 Sapling 是否支持 Edge、Unstoppable 和 Noir。在依赖这些钱包之前，请先向钱包团队确认。

## 逐步转移

1. **先备份。** 确认你已抄下助记词。
2. **更新钱包**，请通过其官方网站或应用商店更新。早于 NU8 的版本无法发送。
3. **等待完全同步。** 旧钱包可能需要一些时间。如果余额看起来偏低，请检查你的[钱包生日区块高度](/using-zcash/wallet-birthday-height)。
4. **开始转移**，按照上表操作。确认之前，请查看金额和手续费。
5. **等待交易确认。** 然后检查 Sapling 余额是否为 0 或接近 0。价值低于手续费的极小金额可能会留在原处。
6. **提供新地址。** 不要再提供你的 `zs` 地址：只有已经位于 Sapling 中的 ZEC 才能继续向该地址付款。

不要等到 1 月 11 日才开始。大型或较旧的钱包可能需要进行多笔交易。

## 保持隐私

每次从 Sapling 转出资金，金额都会显示在公开链上。你的地址以及 ZEC 在 Ironwood 内的去向不会公开。

- **一次转账**最快，但会一次性显示全部金额
- **在几天内分多笔小额转账**可以减少暴露的信息。Zkool 可以帮你拆分转移金额
- **避免转到透明地址。** 金额和你的新余额都会公开

如果截止日期临近，及时转移比完美拆分更重要。

## 旧钱包文件和导出的密钥

如果你属于以下情况，请先从这里开始，因为恢复方案可能不涵盖这些密钥。

- **zcashd `wallet.dat`、Zecwallet Lite 或单个 Sapling 密钥：** 使用 [Argos](https://argos.sovright.com/) 2.1.0 或更高版本。它会扫描文件或密钥，并将找到的资金发送到你选择的地址。请使用从更新后的钱包获取的新统一地址
- **较旧钱包的助记词：** 在 Zkool 中恢复，然后使用 Note Migration

请按照[恢复资金](/using-zcash/recovering-funds)中的完整步骤操作。

## 注意安全

截止日期往往会吸引诈骗者。

- 请在你自己的钱包中完成转移。没有人需要你的助记词来帮你操作
- 切勿在网站上输入助记词或密钥，也不要把 ZEC 发给声称可以代你转移资金的人
- 只从官方页面下载钱包

## 来源

- [1月12日禁用 Sapling 提款的提案（Zcash 社区论坛）](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414)
- [Sapling 暂停投票（Zcash Foundation）](https://zfnd.org/the-sapling-pause-poll)
- [ZIP 219：禁止向 Sapling 链 Value Pool 添加新价值](https://zips.z.cash/zip-0219)
- [ZODL 3.24.0：Android 更新日志](https://github.com/zodl-inc/zodl-android/blob/3.24.0-4530/CHANGELOG.md)
- [适用于 iPhone 的 ZODL：App Store 版本历史](https://apps.apple.com/us/app/zodl-zcash-wallet/id1672392439)
- [Zkool 更新日志](https://github.com/hhanh00/zkool2/blob/main/CHANGELOG.md)
- [Cake Wallet：Ironwood 迁移](https://docs.cakewallet.com/cryptos/zcash/ironwood-migration)
- [Vizor：Sapling 迁移](https://github.com/chainapsis/vizor-wallet/blob/release/v0.0.74/docs/sapling-migration.md)
- [Nozy：Sapling 至 Ironwood 源代码](https://github.com/LEONINE-DAO/Nozy-wallet/blob/v2.4.10/src/sapling_tx.rs)
- [Zingo PC 3.1.1 发行说明](https://github.com/zingolabs/zingo-pc/releases/tag/zingo-pc-3.1.1-210)
- [Can I Shield：每个钱包的参考来源笔记](https://canishield.app/sapling)，由本页作者保存

## 相关页面

- [NU8](/zcash-tech/nu8)
- [Ironwood](/zcash-tech/ironwood)
- [屏蔽池](/using-zcash/shielded-pools)
- [恢复资金](/using-zcash/recovering-funds)
- [钱包](/using-zcash/wallets)
