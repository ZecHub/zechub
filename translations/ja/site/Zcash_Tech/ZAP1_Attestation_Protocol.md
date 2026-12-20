# ZAP1 アテステーションプロトコル（Attestation Protocol）

ZAP1を使うと、アプリケーション（application）は、デプロイメント（deployment）、支払い（payment）、資産移転（transfer）などの出来事が発生したことを、詳細を公開せずに証明できます。イベント（event）はハッシュ化されてMerkleツリー（tree）に追加され、ツリーのルート（root）だけが、シールドされた（shielded）メモ（memo）の中にZcashへ書き込まれます。プルーフ（proof）を持つ人は誰でも、チェーン（chain）に照らしてそれを検証できます。イベントデータは非公開のままです。

> **ステータス:** ZAP1はオープンソースのサードパーティプロジェクトであり、承認済みのZcash標準ではありません。ZIPのドラフトである[PR #1243](https://github.com/zcash/zips/pull/1243)は、2026年11月時点で引き続きレビュー中でした。

## 仕組み

1. **イベントタイプを登録する。** オペレーター（operator）は、対象とするイベント（デプロイメント、支払い、資産移転）を定義し、自身のZAP1インスタンスに送信します。
2. **各イベントをハッシュ化する。** 各イベントは、ドメイン分離された（domain-separated）BLAKE2b-256でハッシュ化されたリーフとなり、リーフがMerkleツリーに追加されます。
3. **ルートをアンカーする。** しきい値に達すると、ルートが`ZAP1:09`メモとしてエンコードされ、シールドされたOrchardトランザクション（transaction）で送信されます。
4. **検証する。** リーフハッシュを持つ人は誰でも、オペレーターを信頼することなく、リーフからルートを経てオンチェーン（on-chain）アンカーまでの経路をたどれます。

```
Your app  -->  ZAP1 API  -->  Merkle tree  -->  Zcash anchor
                  |                                    |
             event types                         shielded memo
          (DEPLOYMENT, etc)                    (ZAP1:09:{root})
```

各オペレーターは、それぞれ独自の鍵、ツリー、アンカーを持つインスタンスを実行します。オペレーター間で共有されるものはありません。

## 主な特性

- **アプリケーションに依存しない:** Zcashのオペレーターは誰でも、独自のイベントタイプとパーソナライゼーション文字列を定義できます。
- **プライバシー（privacy）を保護:** イベントのペイロードは先にハッシュ化されるため、チェーンに届くのはハッシュだけです。
- **独立して検証可能:** プルーフの検証に必要なのは、プルーフ一式とチェーンへのアクセスだけで、オペレーターからの情報は不要です。
- **ZIP 302を目指す:** 現在の`ZAP1:09`メモは暫定形式です。明示された目標は、ZIPが最終決定された後、アテステーションを[ZIP 302](https://zips.z.cash/zip-0302)のペイロードタイプとして登録することです。

## 現在あるもの

| 項目 | 詳細 |
|---|---|
| リファレンス実装 | Rust、MITライセンス |
| 検証SDK | crates.io上のRustクレート。WASMビルドも利用可能 |
| JavaScript SDK | npmで公開 |
| メモデコーダー | ZAP1、ZIP 302 TVLV、テキスト、バイナリ、空のメモを識別 |
| 適合性キット | APIチェック29項目、プロトコルチェック14項目 |
| マルチパーティ・アンカリング | アンカー配信用のFROST 2-of-3しきい値署名設計 |

2026年3月時点で、このプロジェクトには14個のリーフをカバーするメインネットアンカーが4つ掲載されていました。これらの数値はその時点のものです。最新の数値はプロジェクトのリポジトリで確認してください。

## リソース

- [ソースコード](https://github.com/Frontier-Compute/zap1)
- [プロトコル仕様](https://github.com/Frontier-Compute/zap1/blob/main/ONCHAIN_PROTOCOL.md)
- [オペレーターガイド](https://github.com/Frontier-Compute/zap1/blob/main/OPERATOR_GUIDE.md)
- [検証SDK（`zap1-verify`）](https://crates.io/crates/zap1-verify)
- [メモデコーダー（`zcash-memo-decode`）](https://crates.io/crates/zcash-memo-decode)
- [ZIPドラフト、PR #1243](https://github.com/zcash/zips/pull/1243)
