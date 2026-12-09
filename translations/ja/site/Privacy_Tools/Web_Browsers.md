<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Web_Browsers.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# ウェブブラウザー

ブラウザー（browser）ではオンライン上での行動がすべて見られており、サイトに追跡される最も簡単な場所でもあります。このページでは、プライバシー（privacy）を重視した3つのブラウザーを比較し、選ぶ際に確認すべき点を挙げ、Zcashがどのような位置づけなのかを説明します。

## 3つの選択肢を比較

| ブラウザー | 最適な用途 | 機能 |
| --- | --- | --- |
| [Brave](https://brave.com/) | 日常的な利用 | プライバシーを侵害する広告やトラッカー、サードパーティによるデータ保存をブロックします。Zcashに対応した暗号資産ウォレット（wallet）を内蔵しています。 |
| [Mullvad Browser](https://mullvad.net/en/browser) | 追跡やフィンガープリンティング（fingerprinting）の低減 | Mullvad VPNとTor Projectが共同で開発しています。Tor Browserのフィンガープリンティング対策設計を採用していますが、Torネットワークは使用しないため、VPNと組み合わせて使うことを想定しています。 |
| [Tor Browser](https://www.torproject.org/download/) | 匿名性 | 通信をTorネットワーク経由で送信し、訪問先のサイトからIPアドレス（address）を隠します。 |

Tor Browserでは、追加のアドオンやプラグインをインストールしないでください。ブラウザーの見え方がサイトごとに変わると、ユーザーを特定されやすくなり、実際のIPアドレスが漏れるものもあります。Torの詳細については、[TorとI2P](/privacy-tools/tor-and-i2p)をご覧ください。スマートフォンではブラウザーはオペレーティングシステムに付属しています。[GrapheneOS](/privacy-tools/grapheneos)をご覧ください。

## ブラウザーを選ぶ際の確認事項

- **フィンガープリンティングへの耐性。** サイトは、ソフトウェア、ハードウェア、設定からユーザーを識別できます。ユーザーが同じように見えるようにする、またはサイトが読み取れる情報を制限するブラウザーを選びましょう。
- **あらゆるサイトでHTTPSを使用。** HTTPSは接続を暗号化するため、ネットワーク上の第三者がコンテンツを読んだり、利用しているページやクッキーを確認したりできません。HTTPSを強制でき、サイトが対応していない場合に警告するブラウザーを選びましょう。
- **トラッカーとクッキーのブロック。** 多くのページには、サイトをまたいでユーザーを追跡するためにクッキーを読み書きする、隠れたサードパーティ製トラッカーが含まれています。それらをブロックするブラウザーを選びましょう。
- **サイト間追跡の防止。** リンクをクリックすると、ブラウザーの機能によって、移動先のサイトにどこから来たのかが伝わる場合があります。この方法でサイト間の追跡データ共有を防ぐブラウザーを選びましょう。
- **拡張機能は慎重に。** 拡張機能はセキュリティ上の弱点を生むことがあります。信頼できる提供元からのみインストールし、数を最小限に抑えましょう。
- **アップデート。** ブラウザーの脆弱性は定期的に発見されるため、常に最新の状態に保ちましょう。

## BraveとZcash

Brave WalletはBraveブラウザーに組み込まれたウォレットで、シールドされた（shielded）Zcashに対応しています。Braveの[発表](https://brave.com/blog/shielded-zcash/)によると、シールドされたトランザクション（transaction）は2025年4月にバージョン1.77でデスクトップ版に導入され、AndroidとiOSへの対応は後日予定と発表されました。Brave Walletは、NEAR Intentsを通じてZcashを含むクロスチェーン（cross-chain）スワップ（swap）にも対応しています。

2025年8月にZcash Community Forumのユーザーからいくつかの制限が報告されており、その後変更されている可能性があります。シードフレーズ（seed phrase）からウォレットを復元しても公開型の資金しか復元されないこと、シールドされたアカウントは1つしか使えないこと、シールドされたアドレスから公開型アドレスへ送金できないことが報告されました（[フォーラム投稿](https://forum.zcashcommunity.com/t/current-limitations-of-zcash-support-in-brave-wallet/51908)）。資金を保管する前に、[Brave Walletガイド](/guides/brave-wallet-guide)を読み、現在の状況を確認してください。

## 関連ページ

- [TorとI2P](/privacy-tools/tor-and-i2p)
- [VPNと分散型VPN（dVPN）](/privacy-tools/vpn-and-dvpn)
- [GrapheneOS](/privacy-tools/grapheneos)
- [安全なメッセンジャー](/privacy-tools/secure-messengers)
