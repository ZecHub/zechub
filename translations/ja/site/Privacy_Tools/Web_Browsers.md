<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Web_Browsers.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# ウェブブラウザー（Web Browsers）

ブラウザー（Browser）は、オンラインでのあらゆる行動を把握できます。また、サイトがあなたを追跡するうえで最も簡単な場所でもあります。このページでは、プライバシー（privacy）を重視した3つのブラウザーを比較し、選ぶ際に確認すべき点を挙げ、Zcashがどのような位置づけなのかを説明します。

## 3つの選択肢を比較

| ブラウザー | 最適な用途 | 特徴 |
| --- | --- | --- |
| [Brave](https://brave.com/) | 日常的な利用 | プライバシーを侵害する広告やトラッカー、サードパーティーによるデータ保存をブロックします。Zcashに対応した暗号資産ウォレット（Wallet）を内蔵しています。 |
| [Mullvadブラウザー](https://mullvad.net/en/browser) | トラッキングやフィンガープリンティングの軽減 | Mullvad VPNがTor Projectと共同で開発しました。Tor Browserのフィンガープリンティング対策設計を採用していますが、Torネットワークは使用しないため、VPNと組み合わせて使うことを想定しています。 |
| [Torブラウザー](https://www.torproject.org/download/) | 匿名性 | 通信をTorネットワーク経由で送信し、訪問先のサイトからIPアドレスを隠します。 |

Tor Browserでは、追加のアドオンやプラグインをインストールしないでください。サイトから見えるブラウザーの外観が変わり、個人を特定されやすくなることがあります。また、実際のIPアドレスを漏らすものもあります。Torについて詳しくは、[TorとI2P](/privacy-tools/tor-and-i2p)をご覧ください。スマートフォンでは、ブラウザーはオペレーティングシステムに付属しています。[GrapheneOS](/privacy-tools/grapheneos)をご覧ください。

## ブラウザーを選ぶ際の確認点

- **フィンガープリンティングへの耐性。** サイトは、ソフトウェア、ハードウェア、設定からあなたを識別できます。ユーザー間の見分けがつきにくくなるようにするか、サイトが読み取れる情報を制限するブラウザーを選びましょう。
- **あらゆる場面でのHTTPS。** HTTPSは接続を暗号化するため、ネットワーク上の第三者はコンテンツを読んだり、利用しているページやクッキーを確認したりできません。HTTPSを強制でき、サイトが対応していない場合に警告するブラウザーを選びましょう。
- **トラッカーとクッキーのブロック。** 多くのページには、サイトをまたいでユーザーを追跡するためにクッキーを読み書きする、隠れたサードパーティーのトラッカーが含まれています。それらをブロックするブラウザーを選びましょう。
- **サイト間トラッキングの保護。** リンクをクリックすると、ブラウザーの機能によって、移動先のサイトにどこから来たのかが伝わることがあります。この方法でサイトが追跡データを共有できないようにするブラウザーを選びましょう。
- **拡張機能は慎重に。** 拡張機能はセキュリティ上の穴を生むことがあります。信頼できる提供元からのみインストールし、数を最小限に抑えましょう。
- **アップデート。** ブラウザーの脆弱性は定期的に発見されるため、常に最新の状態に保ちましょう。

## BraveとZcash

Brave WalletはBraveブラウザーに組み込まれたウォレットで、シールドされた（shielded）Zcashに対応しています。Braveの[発表](https://brave.com/blog/shielded-zcash/)によると、シールドされたトランザクション（transaction）は2025年4月にバージョン1.77でデスクトップ版に導入され、AndroidとiOSへの対応は後日提供予定と発表されました。Brave Walletは、NEAR Intentsを通じてZcashを含むクロスチェーン（cross-chain）スワップ（swap）にも対応しています。

2025年8月、Zcash Community Forumでは、ユーザーからいくつかの制限が報告されました。その後変更されている可能性があります。シードフレーズ（seed phrase）からウォレットを復元しても公開型の資金しか復元されないこと、シールドされたアカウントは1つしか使用できないこと、シールドされたアドレスから公開型アドレスへの送金ができないことが挙げられています（[フォーラム投稿](https://forum.zcashcommunity.com/t/current-limitations-of-zcash-support-in-brave-wallet/51908)）。[Brave Walletガイド](/guides/brave-wallet-guide)を読み、資金を保管する前に最新の状況を確認してください。

## 関連ページ

- [TorとI2P](/privacy-tools/tor-and-i2p)
- [VPNとdVPN](/privacy-tools/vpn-and-dvpn)
- [GrapheneOS](/privacy-tools/grapheneos)
- [セキュアメッセンジャー](/privacy-tools/secure-messengers)
