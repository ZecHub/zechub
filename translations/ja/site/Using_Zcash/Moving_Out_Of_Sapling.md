<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Moving_Out_Of_Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# ZECをSaplingから移す

> 2027年1月12日から、Saplingのすべての支出を一時停止する提案が出ています。まだ決定していません。Sapling ZECを保有している場合は、それまでにIronwoodへ移してください。

## 要約

- **提案の内容:** 量子リカバリーが稼働するまで、2027年1月12日からすべてのSaplingトランザクション（transaction）を一時停止します。
- **決定済みですか？** いいえ。2つの諮問投票は2027年1月5日に締め切られ、マイナー（miner）が変更を採用する必要があります。
- **すべきこと:** ウォレット（wallet）を更新し、Sapling ZECをIronwoodへ移してください。ZODL、Zkool、Cake Wallet、Vizor、Nozyで移せます。
- **待つべきでない人:** zcashdからキーをエクスポートした人、または手元にシードフレーズ（seed phrase）がないキーを持つ人。
- **公開される情報:** Saplingから出る金額は公開されます。Ironwood内の送金先は公開されません。

_最終確認日: 2026年12月28日。_

## Sapling ZECを保有していますか？

Saplingは古いシールドされた（shielded）プール（pool）です。2026年12月17日に[NU8](/zcash-tech/nu8)が有効化されて以降、新しいZECをここに入れることはできませんが、すでに中にあるZECは引き続き支出できます。

次のいずれかに当てはまる場合は、確認してください。

- ZECを、`zs`で始まるアドレス（address）で受け取ったことがある
- ウォレットにSapling残高、またはSapling資金の移動を促すバナーが表示される
- 古いウォレット、`wallet.dat`ファイル、または何年も開いていないシードフレーズがある

統合アドレス（Unified Address、`u1...`）にはSapling受信先も含まれるため、統合アドレスを使っていても該当しないとは限りません。確実に確認するには、更新済みアプリでウォレットを開き、同期が完了するまで待ってください。

Ironwood、Orchard、または公開型（transparent）アドレスにあるZECは、この提案の対象ではありません。

## 提案の内容

2026年12月22日、10のZcash組織が[提案し](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414)、2027年1月12日からSaplingの引き出しを一時停止する案を示しました。SaplingはOrchardやIronwoodとは異なる種類の楕円曲線を使用しており、その種類に対する既知の最良の攻撃手法は11月以降、急速に進歩しています。Zcash Foundationによれば、現在進行中の攻撃は確認されておらず、既知の攻撃も現時点では実用的ではありません。そのため、この一時停止は予防措置です。量子耐性のあるリカバリー方法が稼働したら、Saplingを再開する予定です。

| 質問 | 回答 |
| --- | --- |
| 最終決定ですか？ | いいえ。Zcashコミュニティ諮問パネルとコイン保有者による投票は[諮問的なもの](https://zfnd.org/the-sapling-pause-poll)で、2027年1月5日に締め切られます。マイナーも変更を採用する必要があります。 |
| 期限に間に合わなかったらどうなりますか？ | 一時停止が実施された場合、プールが再開するまでSapling ZECを支出できません。再開日は決まっていません。 |
| リカバリーで資金を回収できますか？ | シードフレーズを使う標準的なソフトウェアウォレットの資金は、回収可能になる見込みです。たとえば`z_exportkey`を使ってzcashdからエクスポートした一部のキーは、回収できない可能性があります。 |

## 現在移動に対応しているウォレット

| ウォレット | Ironwoodへの移動Sapling | 方法 |
| --- | --- | --- |
| [ZODL](https://zodl.com) 3.24以降（iPhoneおよびAndroid） | はい、1回の送金で移動できます | 同期してから、ホーム画面に表示される案内に従ってください。ソフトウェアウォレットのみ対応しています。 |
| [Zkool](https://github.com/hhanh00/zkool2/releases) 6.40.1以降 | はい、少額ずつ移動できます | Note Migrationを開きます。送信元にSapling、送信先にIronwoodを選択してください。 |
| [Cake Wallet](https://cakewallet.com) 6.7.0以降 | 自動 | アプリを最新の状態に保ち、同期してください。ボタンを押す必要はありません。 |
| [Vizor](https://vizor.cash/) 0.0.73以降 | はい、1ステップで移動できます | ホーム画面のバナーに従ってください。KeystoneまたはLedgerアカウントには対応していません。 |
| [Nozy](https://www.nozywallet.com/) デスクトップ版 beta.13 | はい、ノートを1つずつ移動できます | Saplingタブを開き、「Shield Sapling」を押します。空になるまで繰り返してください。Zebraノード（node）が必要なため、上級者向けです。 |
| Zingo | まだ対応していません | Zingo PC 3.1.2およびZingoモバイル版3.1.1はOrchard資金の移動にのみ対応しています。 |
| YWallet | いいえ | Zcashに対応しなくなりました。代わりにZkoolでシードフレーズを復元してください。 |

Edge、Unstoppable、Noirについては、Saplingへの対応が確認されていません。利用を前提とする前に、ウォレットのチームに確認してください。

## 手順に沿って移動する

1. **まずバックアップしてください。** シードフレーズを書き留めてあることを確認します。
2. **ウォレットを更新してください。** 公式サイトまたはアプリストアから更新します。NU8より前のバージョンでは送信できません。
3. **同期が完全に終わるまで待ってください。** 古いウォレットは時間がかかることがあります。残高が少なすぎるように見える場合は、[ウォレットの誕生時ブロック高](/using-zcash/wallet-birthday-height)を確認してください。
4. **上の表を使って移動を開始してください。** 確定する前に、金額と手数料（fee）を確認します。
5. **確定するまで待ってください。** その後、Saplingの残高がゼロか、ほぼゼロであることを確認します。手数料より価値が低いごく少額の残高は、移動後も残ることがあります。
6. **新しいアドレスを共有してください。** `zs`アドレスを人に伝えるのはやめてください。SaplingにすでにあるZECだけが、そのアドレスに支払いできます。

1月11日まで先延ばしにしないでください。大きなウォレットや古いウォレットでは、複数回のトランザクションが必要になることがあります。

## プライバシーを守る

Saplingから移動するたびに、金額が公開型ブロックチェーン上に表示されます。あなたのアドレスや、Ironwood内でZECがどこに移るかは表示されません。

- **1回で移動する**と最も速いですが、金額全体が一度に表示されます
- **数日かけて少額ずつ移動する**と、公開される情報を減らせます。Zkoolを使えば、移動を分割できます
- **公開型アドレスへの送金は避けてください。** 金額と新しい残高の両方が公開されます

期限が迫っている場合は、完璧に分割することより、期限内に移動することが大切です。

## 古いウォレットファイルとエクスポート済みキー

次に当てはまる場合、リカバリーでこれらのキーを回収できない可能性があるため、まずここから始めてください。

- **zcashd `wallet.dat`、Zecwallet Lite、または単独のSaplingキー:** [Argos](https://argos.sovright.com/) 2.1.0以降を使ってください。ファイルまたはキーをスキャンし、見つかった資金を指定したアドレスへ送金します。更新済みウォレットで新しく取得した統合アドレスを使ってください
- **古いウォレットのシードフレーズ:** Zkoolで復元してから、Note Migrationを使ってください

詳しい手順は[資金の回収](/using-zcash/recovering-funds)をご覧ください。

## 安全を守る

期限があると、詐欺師が現れます。

- 移動は自分のウォレット内で行います。手助けのためにシードフレーズを求める人はいません
- シードフレーズやキーをウェブサイトに入力しないでください。また、移動を代行すると持ちかける人にZECを送らないでください
- ウォレットは公式ページからのみダウンロードしてください

## 参考資料

- [1月12日にSaplingの引き出しを無効化する提案（Zcashコミュニティフォーラム）](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414)
- [Sapling一時停止に関する投票（Zcash Foundation）](https://zfnd.org/the-sapling-pause-poll)
- [ZIP 219: Saplingチェーンバリュープールへの新規価値の追加を無効化](https://zips.z.cash/zip-0219)
- [ZODL 3.24.0（Android向け）: 変更履歴](https://github.com/zodl-inc/zodl-android/blob/3.24.0-4530/CHANGELOG.md)
- [ZODL（iPhone向け）: App Storeのバージョン履歴](https://apps.apple.com/us/app/zodl-zcash-wallet/id1672392439)
- [Zkoolの変更履歴](https://github.com/hhanh00/zkool2/blob/main/CHANGELOG.md)
- [Cake Wallet: Ironwoodの移行](https://docs.cakewallet.com/cryptos/zcash/ironwood-migration)
- [Vizor: Saplingの移行](https://github.com/chainapsis/vizor-wallet/blob/release/v0.0.74/docs/sapling-migration.md)
- [Nozy: SaplingからIronwoodへのソースコード](https://github.com/LEONINE-DAO/Nozy-wallet/blob/v2.4.10/src/sapling_tx.rs)
- [Zingo PC 3.1.1のリリースノート](https://github.com/zingolabs/zingo-pc/releases/tag/zingo-pc-3.1.1-210)
- [シールドできますか: 出典付きウォレットごとのノート](https://canishield.app/sapling)（このページの著者が管理）

## 関連ページ

- [NU8](/zcash-tech/nu8)
- [Ironwood](/zcash-tech/ironwood)
- [シールドされたプール](/using-zcash/shielded-pools)
- [資金の回収](/using-zcash/recovering-funds)
- [ウォレット](/using-zcash/wallets)
