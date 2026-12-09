<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Pepper_Sync.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zingo 2.0 - Pepper Sync

Pepper Syncは、Zingo Labsが開発し、pepper-sync Rustクレートとして公開しているZingoウォレット（wallet）の同期エンジンです。ブロック（block）をスキャンしてシールドされた（shielded）資金やトランザクション（transaction）を見つけますが、チェーン（chain）を最初から最後まで読み取るわけではありません。優先順位の高い順にスキャンするため、支出に関係するものから先に処理されます。

<FaqGlance items='[{"label":"Scanning","text":"Non-linear: block ranges carry a priority, highest first"},{"label":"Spend before sync","text":"Yes, for notes that have already been scanned"},{"label":"Pause and resume","text":"Yes. Sync can be paused, resumed or stopped"},{"label":"Crate","text":"pepper-sync on docs.rs, MIT license","href":"https://docs.rs/pepper-sync"}]' />

> **要約:** Pepper Syncは重要なブロックを先にスキャンし、すでに見つかったノートは支出できるようにし、途中で一時停止して再開することもできます。クレートのドキュメントにもこのページにも、速度の数値は記載されていません。最終確認日：2026年11月。

## 仕組み

ウォレットは、アドレス（address）への支払い（payment）がないか、すべてのブロックを確認する必要があります。Pepper Syncは、クレートのドキュメントに記載されている次の6つの手順でこれを行います。

1. **範囲を設定します。** ウォレットはブロックの範囲を追跡します。最後に確認した高さに1を加えた値からチェーンの高さまでを1つの範囲として開始し、処理を進めながら範囲を分割・統合します。
2. **再編成を確認します。** エンジンは最後にスキャンした高さの後にある最初の10ブロックを再検証します。連続性が確認できない場合は、さらに前のブロックを確認し、チェーン上に存在しなくなったウォレットデータを削除します。
3. **優先順位に基づいて選びます。** 範囲には、チェーン先端、検証、ノートの発見、過去分、スキャン済みの順に優先順位が付けられます。最も優先順位の高い範囲が常に最初にスキャンされます。
4. **取得して復号します。** ローダーは、出力予算で上限を定めたバッチ単位でコンパクトブロックをストリーミングします。これにより、メモリ使用量が一定に保たれます。ワーカースレッドはノートの試行復号とトランザクションの構築を並行して行います。
5. **シャード単位でスキャンします。** サーバーから取得したサブツリーのデータを使って、ウォレットのノートツリーを初期化します。スキャンはシャード単位で行われるため、復号された出力をより早く支出できるようになります。
6. **支出を検出します。** ヌリファイア（nullifier）とアウトポイントのマップにより、ノートが支出されたことを検出します。支出が見つかると、その周辺のブロックの優先順位が「ノートの発見」に引き上げられます。

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/9b612cbd-f24d-4472-9b87-0f2c908bb368-eb34a722a2.webp" alt="Simplified flow of Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

<details>
<summary>Show the detailed flow</summary>

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/119c13ec-76be-42bd-b558-762d09275a1b-8ba7a18302.webp" alt="Detailed flow of Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

</details>

従来の線形同期は、長い本を1ページ目から読み終えるまで、何も言えないようなものです。Pepper Syncは、どのページを読んだかを記録し、支出できるものを決める章から先に読みます。そのため、最後のページまで読み終える前に操作できます。

## 設定

- **パフォーマンスレベル。** 低、Medium、高、または最大です。一度に読み込む出力数と、ヌリファイアのマップの最大サイズを設定します。低とMediumでは、マップにはチェーン先端だけが保持されます。
- **公開型アドレスの検出。** ギャップ制限とアドレスの範囲（外部、内部、返金用または一時用）によって、エンジンが公開型（transparent）アドレスをどこまで探すかを制御します。

## プライバシー

試行復号はお使いのデバイス上で行われるため、鍵はお手元に留まります。ただし、同期中はライトウォレットサーバーと通信するため、シールドされた金額やメモ（memo）を読み取られることはなくても、IPアドレスやアクティビティのタイミングはサーバーに把握される可能性があります。[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)では、この点とリスクを減らす方法について説明しています。

## よくある質問

<FaqItem q="Can I spend before the sync finishes?">

はい。すでにスキャンされたノートは支出できます。まだスキャンされていない範囲にある資金は、現時点では利用できません。

</FaqItem>

<FaqItem q="What happens if I close the app or lose my connection?">

同期は最初からやり直しにはなりません。エンジンは一時停止して再開できます。また、ウォレットはスキャン済みのブロック範囲を記録します。

</FaqItem>

<FaqItem q="How long does the first sync take?">

お使いのデバイスや接続環境、サーバー、ウォレットの使用開始時期によって異なります。クレートのドキュメントに処理速度の数値はなく、このページにもベンチマークは掲載されていないため、具体的な時間は示せません。

</FaqItem>

<FaqItem q="Is Pepper Sync a wallet?">

いいえ。これはZingoの内部で動作するエンジンです。Zingoをインストールすると、Pepper Syncがその下で動作します。

</FaqItem>

<FaqItem q="Does faster scanning change what the server can see?">

いいえ。Pepper Syncはブロックをスキャンする順序を変えるだけで、サーバーが接続について把握できる情報は変わりません。

</FaqItem>

## はじめに

1. 公式の[Zingo Labs](https://github.com/zingolabs)チャンネルからZingoを入手します。
2. ウォレットを作成するか、シードフレーズ（seed phrase）から復元します。Zingo Labsには[Zingo 2.0の動画](https://www.youtube.com/watch?v=FREwMzf_LlM)があります。
3. 初回同期を実行します。アプリで進行状況を確認できます。こちらの[Zingo Labs投稿](https://x.com/ZingoLabs/status/1961871338441724191)をご覧ください。
4. ノートのスキャンが完了したら、シールドされたZECを送受信します。

## 関連ページ

- [Zcashウォレットの同期](/zcash-tech/zcash-wallet-syncing)：Zcashエコシステム全体でウォレットの同期がどのように機能するか
- [ライトウォレットノード](/zcash-tech/lightwallet-nodes)：Zingoなどのライトウォレットが同期に使用するサーバー
- [Zaino](/zcash-tech/zaino)：Zingoチームが開発したインデクサー
- [ウォレット](/using-zcash/wallets)：Zcashウォレットの一覧

## さらに学ぶ

- [pepper-syncクレートのドキュメント](https://docs.rs/pepper-sync)
- [Zingo Labsコードリポジトリ](https://github.com/zingolabs)
- [XのZingo Labs](https://twitter.com/ZingoLabs)
- [Zcashコミュニティフォーラム](https://forum.zcashcommunity.com/)
