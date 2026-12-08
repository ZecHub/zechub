<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Pepper_Sync.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zingo 2.0 - Pepper Sync

Pepper Syncは、Zingo Labsが開発し、pepper-sync Rustクレートとして公開しているZingoウォレット（Wallet）の同期エンジンです。ブロックをスキャンしてシールドされた資金やトランザクション（transaction）を見つけますが、チェーンの最初から最後まで読み取るわけではありません。優先順位に従ってスキャンするため、支払いに必要なものから先に処理されます。

<FaqGlance items='[{"label":"Scanning","text":"Non-linear: block ranges carry a priority, highest first"},{"label":"Spend before sync","text":"Yes, for notes that have already been scanned"},{"label":"Pause and resume","text":"Yes. Sync can be paused, resumed or stopped"},{"label":"Crate","text":"pepper-sync on docs.rs, MIT license","href":"https://docs.rs/pepper-sync"}]' />

> **要約:** Pepper Syncは重要なブロックから先にスキャンし、すでに見つかったノートを使った支払いを可能にし、一時停止と再開にも対応しています。クレートのドキュメントにもこのページにも、速度の数値は記載されていません。最終確認日: 2026年11月。

## 仕組み

ウォレットは、自分のアドレス宛ての支払いがないか、すべてのブロックを確認する必要があります。クレートのドキュメントによると、Pepper Syncは次の6つの手順で処理します。

1. **範囲を設定する。** ウォレットはブロックの範囲を管理します。最後に確認した高さの次からチェーンの高さまでを最初の範囲とし、処理を進めながら範囲を分割・統合します。
2. **再編成を確認する。** エンジンは最後にスキャンした高さより後の10ブロックを再検証します。連続性が保たれていない場合は、さらに前のブロックを確認し、チェーン上に存在しなくなったウォレットデータを削除します。
3. **優先順位で選ぶ。** 範囲には、チェーン先端、検証、ノート発見、履歴、スキャン済みの順で優先順位が付けられます。常に最も優先順位の高い範囲からスキャンします。
4. **取得して復号する。** ローダーは、出力予算に基づいて上限を設けたバッチ単位でコンパクトブロックをストリーミングし、メモリ使用量を一定に保ちます。ワーカースレッドはノートの試行復号を行い、トランザクションを並行して構築します。
5. **シャード単位でスキャンする。** サーバーから取得したサブツリーのデータを使って、ウォレットのノートツリーを初期化します。スキャンはシャード単位で行われるため、復号された出力をより早く支払いに使えるようになります。
6. **支払い済みか検出する。** ヌリファイアとアウトポイントのマップから、ノートが使用されたかどうかを判定します。使用済みのノートが見つかると、その前後のブロックの優先順位がノート発見に引き上げられます。

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/9b612cbd-f24d-4472-9b87-0f2c908bb368-eb34a722a2.webp" alt="Simplified flow of Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

<details>
<summary>詳細な処理の流れを表示</summary>

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/119c13ec-76be-42bd-b558-762d09275a1b-8ba7a18302.webp" alt="Detailed flow of Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

</details>

従来の線形同期は、何かについて話す前に、長い本を1ページ目から読むようなものです。Pepper Syncは読んだページを記録し、何を支払いに使えるかを決める章から先に読みます。そのため、最後のページまで読み終える前でも操作できます。

## 設定

- **パフォーマンスレベル。** 低、Medium、高、または最大です。一度に読み込む出力数と、ヌリファイアのマップがどこまで大きくなるかを設定します。低とMediumでは、マップにはチェーン先端のみが保持されます。
- **公開型アドレスの検出。** ギャップ制限とアドレスのスコープ（外部、内部、返金用または一時的）が、エンジンが公開型アドレスをどこまで探すかを制御します。

## プライバシー

試行復号はデバイス上で行われるため、鍵は手元にとどまります。ただし、同期ではライトウォレットサーバーと通信するため、シールドされた金額やメモを読み取ることはできなくても、サーバーにはIPアドレスや操作のタイミングが見える可能性があります。[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)では、この点とリスクを軽減する方法について説明しています。

## よくある質問

<FaqItem q="Can I spend before the sync finishes?">

はい。すでにスキャンされたノートであれば支払いに使えます。まだスキャンされていない範囲の資金は、利用できません。

</FaqItem>

<FaqItem q="What happens if I close the app or lose my connection?">

同期は最初からやり直しにはなりません。エンジンは一時停止と再開が可能で、ウォレットはスキャン済みのブロック範囲を記録しています。

</FaqItem>

<FaqItem q="How long does the first sync take?">

デバイス、接続、サーバー、ウォレットの利用期間によって異なります。クレートのドキュメントには処理速度の数値がなく、このページにもベンチマークはないため、具体的な時間は示せません。

</FaqItem>

<FaqItem q="Is Pepper Sync a wallet?">

いいえ。これはZingoの内部で動作するエンジンです。Zingoをインストールすると、Pepper Syncがその内部で動作します。

</FaqItem>

<FaqItem q="Does faster scanning change what the server can see?">

いいえ。Pepper Syncが変えるのはブロックをスキャンする順序であり、サーバーが接続について把握できる情報ではありません。

</FaqItem>

## はじめ方

1. 公式の[Zingo Labs](https://github.com/zingolabs)チャンネルからZingoを入手します。
2. ウォレットを作成するか、シードフレーズ（seed phrase）から復元します。Zingo Labsには[Zingo 2.0の動画](https://www.youtube.com/watch?v=FREwMzf_LlM)があります。
3. 最初の同期を実行します。この[Zingo Labsの投稿](https://x.com/ZingoLabs/status/1961871338441724191)のように、アプリで進行状況を確認できます。
4. ノートがスキャンされたら、シールドされたZECを送受信します。

## 関連ページ

- [Zcashウォレットの同期](/zcash-tech/zcash-wallet-syncing): Zcashエコシステム全体におけるウォレット同期の仕組み
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes): Zingoのようなライトウォレットが同期に使用するサーバー
- [Zaino](/zcash-tech/zaino): Zingoチームが開発したインデクサー
- [ウォレット](/using-zcash/wallets): Zcashウォレットの一覧

## さらに学ぶ

- [pepper-syncクレートのドキュメント](https://docs.rs/pepper-sync)
- [Zingo Labsコードリポジトリ](https://github.com/zingolabs)
- [Zingo LabsのXアカウント](https://twitter.com/ZingoLabs)
- [Zcashコミュニティフォーラム](https://forum.zcashcommunity.com/)
