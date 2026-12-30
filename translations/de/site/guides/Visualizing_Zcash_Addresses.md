[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_Zcash_Addresses.md)

# Zcash-Adressen visualisieren

## Kurzfassung

- Das Präfix zeigt den Adresstyp an: `t1` ist transparent, `zs` ist Sapling und `u1` ist vereinheitlicht.
- Eine vereinheitlichte Adresse (UA) enthält einen oder mehrere Empfänger. Je mehr Empfänger, desto länger die Adresse und desto dichter der QR-Code.
- Die fünf vereinheitlichten Adressen auf dieser Seite sehen nicht miteinander verwandt aus, verwenden aber unterschiedliche Kombinationen derselben drei Empfänger.
- An einer `u1`-Adresse lässt sich nicht erkennen, welche Empfänger sie enthält. Dazu muss eine Software sie decodieren.
- Es gibt keine separate Ironwood-Adresse. Wallets senden Zahlungen an einen Orchard-Empfänger jetzt an den Ironwood-Pool, und bestehende vereinheitlichte Adressen funktionieren weiterhin.
- Die Adressen hier sind Beispiele. Sende keine ZEC an sie.

## Grundlegende Erklärung

Zcash unterstützt transparente, abgeschirmte und gemischte [Transaktionen](/using-zcash/transactions). Bei einer vollständig abgeschirmten Transaktion innerhalb eines Pools bleiben Sender, Empfänger und Betrag verborgen. Transaktionen mit transparenten Adressen geben einige oder alle dieser Informationen preis; auch bei der Übertragung von Geldern zwischen abgeschirmten Pools wird der Betrag offengelegt.

Eine vereinheitlichte Adresse, definiert in [ZIP 316](https://zips.z.cash/zip-0316), kann sowohl transparente als auch abgeschirmte Empfänger enthalten. Ein Empfänger ist der Teil einer Adresse, der einem Wallet mitteilt, wie es dich über ein bestimmtes Protokoll bezahlen kann.

### Drei Haupttypen von Adressen

#### Transparent

![QR code of a transparent address that starts with t1](/content-images/219261771-a9957ec3-2841-4073-9cfd-1db9d6-574fc930f0.webp)

35 Zeichen:

`t1goiSyw2JinFCmUnfiwwp72LEZzD42TyYu`

#### Sapling

![QR code of a Sapling address that starts with zs1](/content-images/219261784-1a617e70-f588-4eed-96bf-f0789d-e10ebfc543.webp)

78 Zeichen:

`zs1cpf4prtmnqpg6x2ngcrwelu9a39z9l9lqukq9fwagnaqrknk34a7n3szwxpjuxfjdxkuzykel53`

#### Vereinheitlicht, mit allen drei Empfängern

![QR code of a unified address with transparent, Sapling, and Orchard receivers](/content-images/219261794-bcc79db6-4dc6-4c6a-867b-3717b8-a3650f8968.webp)

213 Zeichen:

`u1ckeydud0996ftppqrnpdsqyeq4e57qcyjr4raht4dc8j3njuyj3gmm9yk7hq9k88cdkqfuqusgpcpjfhwu3plm2vrd32g8du78kzkm5un357r4vkhz4vhxd4yfl8zvszk99cmsc89qv4trd7jzkcs8h6lukzgy25j8cv76p0g603nrrg6yt6cxsh2v8rmkasskd69ylfyphhjyv0cxs`

Ein QR-Code benötigt mehr Module (die kleinen Quadrate), um eine längere Adresse zu speichern. Bei gleicher Druckgröße wird jedes Quadrat kleiner.

Orchard und Ironwood haben keine eigenen Adressformate. Ein Orchard-Empfänger befindet sich immer innerhalb einer vereinheitlichten Adresse, und Zahlungen an ihn kommen jetzt im Ironwood-Pool an.

### Dieselben Empfänger in verschiedenen Kombinationen

Ein Wallet kann auswählen, welche Empfänger enthalten sein sollen. Die vier folgenden Adressen verwenden Empfänger aus der oben gezeigten 213-Zeichen-Adresse wieder.

#### Transparent und Sapling

![QR code of a unified address with transparent and Sapling receivers](/content-images/219267475-38ad1419-0aac-4205-b18e-687328-46b8f12f80.webp)

141 Zeichen:

`u13qutpuktq026dwczvxmnh8mxdacsjx3kg2rrhzgns8zsty53t9y0hqp5d440zc9w7z7zkkjqw8dq0uuc0mkt883464mq8mkys7l4xjnhylh7u3u02ukknurm5yxerqlf500y2atq28e`

#### Transparent und Orchard

![QR code of a unified address with transparent and Orchard receivers](/content-images/219267496-90db21ff-f4e1-4a50-8f2a-1a71d9-7423486eb5.webp)

141 Zeichen:

`u1yvwppp7ann6n3pgkysdu0spvr50w4jf4jwgme3c8x8fp4av59rupgvdd3fddc3f2cwrk3ghs5lxt87ggj8cvjuzcrf4jkejwlu9pc83gk2vtx03ucqcc3ed0furcuypqs6d6swu3nws`

#### Sapling und Orchard

![QR code of a unified address with Sapling and Orchard receivers](/content-images/219267520-6b731ec2-e911-4469-acc5-c39d4a-a89ba01b88.webp)

178 Zeichen:

`u1dq8kg78fgpjsc7dn2ynpdzc8xu99wra0jec4jy30rjqk5frsj62qtgqcu9nn0j8g352phlwprshancgxcuhdcclx0wxtvqylhmuegas7ul8hwnwggy727l05pyujuywtnn4nkfznctaelpkcrqcm9cxhkgv3t9jtrvgym7la5varrmzc`

#### Nur Orchard

![QR code of a unified address with only an Orchard receiver](/content-images/219267538-1a748fff-4034-4559-96ac-182723-3d69e23dac.webp)

106 Zeichen:

`u1cysntkxwt0h4sahp7rhj7u27pgc2ga7685ekf65g0d5ht5glkfm4zkumhvkd2zg2pdrgv3mrwq2x3vw2yl5u7zef3cr2nqwrzu7v2dsa`

### Alle sieben im Vergleich

| Adresstyp | Transparent | Sapling | Orchard | Zeichen |
|---|---|---|---|---|
| Transparent | Ja | Nein | Nein | 35 |
| Sapling | Nein | Ja | Nein | 78 |
| Vereinheitlicht | Ja | Ja | Ja | 213 |
| Vereinheitlicht | Ja | Ja | Nein | 141 |
| Vereinheitlicht | Ja | Nein | Ja | 141 |
| Vereinheitlicht | Nein | Ja | Ja | 178 |
| Vereinheitlicht | Nein | Nein | Ja | 106 |

Zwei der vereinheitlichten Adressen sind gleich lang, weil Sapling- und Orchard-Empfänger jeweils 43 Byte groß sind. Ein transparenter Empfänger benötigt 20 Byte.

Auch die einzelnen Adressen stimmen überein. Decodiert man die 213-Zeichen-Adresse, findet man dieselben transparenten und Sapling-Empfänger, die auch in den Adressen `t1` und `zs1` codiert sind.

### Wo die Zahlung seit Ironwood ankommt

Das Wallet des Senders verwendet den besten von ihm unterstützten Empfänger: zuerst Orchard, dann Sapling, danach transparent. Zwei Upgrades im Jahr 2026 haben geändert, in welchem Pool die Gelder ankommen:

| Empfänger | Wo eine neue Zahlung ankommt |
|---|---|
| Orchard | Im Ironwood-Pool, seit NU6.3 am 28. Juli 2026 ([ZIP 326](https://zips.z.cash/zip-0326)) |
| Sapling | Im Sapling-Pool, aber nur aus bereits darin befindlichen Geldern, seit NU8 am 17. Dezember 2026 ([ZIP 219](https://zips.z.cash/zip-0219)) |
| Transparent | Im transparenten Pool, wo die Zahlung öffentlich ist |

[Ironwood](/zcash-tech/ironwood) ist der derzeit wichtigste abgeschirmte Pool. Die Adressformate wurden nicht geändert ([ZIP 229](https://zips.z.cash/zip-0229)), daher sind die Beispiele auf dieser Seite, die vor dem Upgrade erstellt wurden, weiterhin gültig.

- **Wenn deine vereinheitlichte Adresse einen Orchard-Empfänger hat,** kannst du sie weiterhin verwenden. Halte dein Wallet auf dem neuesten Stand, damit es Zahlungen finden kann, die in Ironwood ankommen.
- **Wenn sie nur transparente und Sapling-Empfänger enthält,** kann sie keine abgeschirmte Zahlung aus Ironwood-Geldern empfangen. Erstelle mit einem aktuellen Wallet eine neue Adresse mit einem Orchard-Empfänger. ZIP 219 empfiehlt Wallets außerdem, Sapling-Empfänger aus neuen vereinheitlichten Adressen herauszulassen.

Der ältere Orchard-Pool kann nur noch zum Ausgeben verwendet werden. Wenn dein Wallet dort noch Gelder anzeigt, verwende die Migrationsoption, um sie nach Ironwood zu verschieben. Der verschobene Betrag ist öffentlich.

### Warum ähnlich aussehende Adressen so verschieden wirken

Bevor eine vereinheitlichte Adresse als Text dargestellt wird, durchlaufen ihre Inhalte einen Verschleierungsschritt namens F4Jumble. Eine kleine Änderung der Inhalte verändert die gesamte Zeichenfolge. Deshalb haben die fünf Beispiele nach `u1` nichts gemeinsam, obwohl sie Empfänger teilen.

Die Verschleierung verbirgt nichts. Jede Person kann eine vereinheitlichte Adresse decodieren und ihre Empfänger auslesen. Wenn du zwei Personen Adressen gibst, die einen Empfänger gemeinsam haben, können sie diese vergleichen und herausfinden, dass beide zu dir gehören. Bitte dein Wallet, für jede Person eine frische Adresse mit neuen Empfängern zu erstellen.

Die Decodierungsschritte findest du unter [Vereinheitlichte Adresse (ZIP 316) – Validierung](/zcash-tech/unified-addresses).

## Bild / Analogie

Stell dir einen Schlüsselring mit bis zu drei Schlüsseln vor, der in einer undurchsichtigen Schachtel versiegelt ist. Anhand der Größe der Schachtel kannst du vermuten, wie viele Schlüssel darin liegen, aber du kannst nicht sehen, welche es sind. Zwei Schachteln können völlig unterschiedlich aussehen und trotzdem eine Kopie desselben Schlüssels enthalten.

Die Schachtel ist die vereinheitlichte Adresse, und die Schlüssel sind ihre Empfänger.

## Häufige Irrtümer

- **Die Privatsphäre am Präfix `u1` festmachen.** Die Adresse kann einen transparenten Empfänger enthalten, und eine Zahlung an diesen Empfänger ist öffentlich.
- **Annehmen, dass unterschiedliche Zeichenfolgen unterschiedliche Wallets bedeuten.** Vereinheitlichte Adressen, die nicht miteinander verwandt aussehen, können dieselben Empfänger enthalten.
- **Nach einer Ironwood-Adresse suchen.** Ironwood verwendet den Orchard-Empfänger innerhalb einer vereinheitlichten Adresse. Eine `u1`-Adresse sieht genauso aus wie vor dem Upgrade.

## Ressourcen

- [ZIP 316: Vereinheitlichte Adressen und vereinheitlichte Viewing Keys](https://zips.z.cash/zip-0316)
- [ZIP 229: Transaktionsformat Version 6](https://zips.z.cash/zip-0229) zu Ironwood und Adressformaten
- [ZIP 326: Folgen von NU6.3 für Wallets](https://zips.z.cash/zip-0326) (Entwurf)
- [ZIP 219: Hinzufügen neuer Werte zum Sapling-Chain-Value-Pool deaktivieren](https://zips.z.cash/zip-0219) (Entwurfsstatus, seit NU8 im Mainnet aktiv)
- [Orchard-Entwurfsnotizen: Schlüssel und Adressen](https://zcash.github.io/orchard/design/keys.html)
- [Transaktionsprivatsphäre](https://medium.com/@hanh425/transaction-privacy-78f80f9f175e) von Hanh Huynh Huu, 2022

## Verwandte Seiten

- [Vereinheitlichte Adressen](/using-zcash/unified-addresses): Verwendung vereinheitlichter Adressen im Alltag.
- [Vereinheitlichte Adressen (technisch)](/zcash-tech/unified-addresses): Codierung und Prüfung des Formats.
- [Zcash Adressen](/zero-to-zero-knowledge/zcash-addresses): eine Einführung in Adresstypen für Einsteiger.
- [Ironwood](/zcash-tech/ironwood): der derzeit wichtigste abgeschirmte Pool und warum er geschaffen wurde.
- [Abgeschirmte Pools](/using-zcash/shielded-pools): wozu die einzelnen Pools dienen und ihr aktueller Status.
- [Orchard](/zcash-tech/orchard): das Protokoll hinter dem Orchard-Empfänger.
