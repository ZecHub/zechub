[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Namada_Protocol.md)

# Namadaプロトコル

Namadaは、インターチェーンに対応し、資産の種類を問わないプライバシーを実現するために構築された、プルーフ・オブ・ステーク（proof-of-stake）方式のレイヤー1ブロックチェーン（blockchain）です。Namadaに到達した資産は、代替可能かどうかを問わず、ZcashのSapling設計を強化したバージョンを採用する、共有のシールドされたプール（shielded pool）を通じて移動できます。

> **ステータス。** Namadaのメインネットは2024年12月にローンチしました。以下で説明するZcashとの提携は、2023年の提案として始まりました。ZEC–NAMのシールドされたエアドロップは、2025年と2026年にZcashコミュニティフォーラムで交わされたスレッドでも、まだ仕様策定中でした。また、Zcash–Namadaブリッジが稼働中であることは確認されていません。どちらかをあてにする前に、[フォーラム](https://forum.zcashcommunity.com)と[namada.net](https://namada.net/blog)を確認してください。

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Wg_WtPdBig0"
    title="Zcash Explained: Namada-Zcash Strategic Alliance"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## プライバシーの仕組み

Namadaは、Zcash Sapling回路を強化した、**マルチアセット・シールド・プール（Multi-Asset Shielded Pool、MASP）**を採用しています。ETHブリッジ経由のNFT、ATOM、NAMを含む、サポートされているすべての資産が同じシールドされたセットを共有するため、シールドされた送金は、どの資産を移動させる場合も同じように見えます。

![Shielded Assets Transaction Diagram](/content-images/image-1-512c639d56.webp)

- **共有のセット。** プライバシーは資産ごとに分断されません。取引量の少ないトークンも、活発に利用されているトークンと同じ保護を受けられます。また、利用者が増えるほど、全員にとってセットの保護が強化されます。
- **すべてのトークンにzk-SNARKs。** Namadaは、ネイティブか非ネイティブか、代替可能か非代替可能かを問わず、トークンをzk-SNARKsでプライベートに送金します。ZcashがZECに対して実現しているのと同様です。
- **シールドされたセットへの報酬。** 更新されたMASP回路には、シールドされた資産を保有する人に報酬を与えるコンバート回路（Convert Circuit）が含まれています。Namadaは、シールドされたセットを、排他的ではなく、他者の利用によって価値が損なわれない公共財として扱い、プライバシーそのものに報酬を支払います。

詳しくは、Namadaによる[プロトコルの紹介](https://namada.net/blog/what-is-namada)をご覧ください。

## 他のチェーンとの接続

- **IBC。** Namadaは、インターブロックチェーン通信プロトコルに対応する、ファイナリティの速いあらゆるチェーンに接続します。
- **イーサリアムブリッジ。** トラストレスな双方向ブリッジは、独立したシステムではなく、プロトコル自体の一部です。Namadaのバリデーターはコアソフトウェアとともにブリッジを実行し、Namadaへの送金を中継します。イーサリアムへの送金には外部のリレイヤーが使われますが、リレイヤーはブリッジの検証やセキュリティ確保に責任を負いません。
- **安全性。** ブリッジはすべての接続にフロー制御を適用します。また、不正なイーサリアム送金は違反として扱われ、スラッシングにつながる可能性があります。

![Ethereum Bridge Diagram](/content-images/image-0fd8f754ba.webp)

## 速度と手数料

Namadaは、高速なプルーフ生成と最新のビザンチン・フォールト・トレラント（BFT）コンセンサス（consensus）を組み合わせています。低コストのプルーフによりシールドされた送金を素早く検証でき、BFTコンセンサスによってファイナリティが得られます。トランザクション（transaction）が確定すると取り消せないため、二重支払いやロールバックのリスクがなくなります。プロジェクトによると、これにより手数料（fee）が低く、確認も速くなります。

## NamadaとZcash

戦略的提携に関する[RFC](https://namada.net/blog/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash)で、Namadaのチームは、2つの資産、チェーン、コミュニティの間で、次の3つを提案しました。

1. **助成金プール**：ZcashとNamadaの両方に役立つプロジェクトに資金を提供します。
2. **NAMのエアドロップ**：ZEC保有者に配布します。
3. **トラストを最小限に抑えたブリッジ**：ZcashとNamadaを接続します。これにより、ZEC保有者（ゾルダー）はNamada上でZECを利用し、さらにこのブリッジを通じて、より広範なCosmosおよびイーサリアムのエコシステムにアクセスできます。

![Namada-Zcash Strategic Alliance Diagram](/content-images/image-2-68804c60f3.webp)

議論は[Zcashコミュニティフォーラム](https://forum.zcashcommunity.com/t/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash/44372)で続いています。

## リンク

- [Namadaウェブサイト](https://namada.net/)
- [Namadaブログ](https://namada.net/blog)
- [Namadaドキュメント](https://docs.namada.net/)
- [公式動画：Namada–Zcash戦略的提携](https://www.youtube.com/watch?v=Wg_WtPdBig0)
