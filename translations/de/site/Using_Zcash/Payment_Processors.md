<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Zcash Payment-Zahlungsdienstleister

Möglichkeiten, ZEC als Händler zu akzeptieren, im direkten Vergleich. Jeder Eintrag wurde am **29. Juli 2026** anhand der Website und API des Anbieters geprüft, außer Zcash Payment Service, hinzugefügt am **1. November 2026**, und PetraPay, hinzugefügt am **9. Dezember 2026**.

Die Unterstützung für Datenschutz-Assets ändert sich häufig, deshalb enthält jede Zeile ihr eigenes Prüfdatum. Wenn du diese Seite Monate später liest, prüfe vor der Integration die Website des Anbieters.

<div class="processor-table">

| Zahlungsdienstleister | Verwahrung | Abgeschirmtes ZEC | Selbst gehostet | Händlergebühr | Regionen / KYC | Geprüft |
|:--|:--|:--|:--|:--|:--|:--|
| [CipherPay](https://www.cipherpay.app) | Nicht verwahrend | Ja, Orchard über Unified Addresses | Ja, Open Source | 1 % pro Zahlung, kostenlos bei Selbst-Hosting | Kein KYC, Regionen nicht angegeben | 2026-07-29 |
| [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) | Nicht verwahrend, nur mit View Key | Ja, nur abgeschirmt (Sapling, Orchard, UA) | Ja, Open Source | Keine, du zahlst nur Netzwerkgebühren | Weltweit, kein KYC | 2026-07-29 |
| [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service) | Nicht verwahrend, nur mit eingehendem View Key | Ja, nur abgeschirmt (Sapling und Orchard) | Ja, nur selbst gehostet, Open Source | Keine, du zahlst nur Netzwerkgebühren | Kein Konto, kein KYC | 2026-11-01 |
| [PetraPay](https://www.petrapay.xyz) | Nicht verwahrend | Ja, nur Orchard, neue Adresse pro Zahlung | Ja, Open Source (MIT) | Keine Händlergebühr, der Kurs des Kunden enthält die Swap-Gebühren | Kein Konto, kein KYC | 2026-12-09 |
| [ZGo](https://zgo.cash/) | Nicht verwahrend | Ja, Sapling und Orchard | Nein, gehosteter Dienst | Vorausbezahlte Sitzung, Preis nicht veröffentlicht | Kein KYC angegeben, Regionen nicht angegeben | 2026-07-29 |
| [Flexa](https://flexa.co/) | Kunde verwahrt selbst, Händler rechnet in Fiat ab | Kunde gibt abgeschirmt aus, empfangende Seite nicht dokumentiert | Nein | 1 % pro Zahlung | USA und 37 SEPA Länder, ZEC in der EU nicht bestätigt | 2026-07-29 |
| [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) | Standardmäßig nicht verwahrend | Nein, nur transparente Adresse | Nein | 0,5 % oder 1 % mit Umrechnung | Weltweit, außer wo verboten, für den Start kein KYC | 2026-07-29 |
| Plisio — Zahlungen ausgesetzt, Website nicht erreichbar | Verwahrend, trotz gegenteiliger Werbung | Nicht dokumentiert | Nein | 0,5 % API, 1,5 % White Label | Für den Zahlungsempfang kein KYC | 2026-07-29 |
| [Binance Pay](https://pay.binance.com/en) | Verwahrend, Off-Chain | Nein, abgeschirmte Einzahlungen werden abgelehnt | Nein | Kostenlos von Wallet zu Wallet, 0,8 % für Auszahlungen | Geografisch eingeschränkt, ZEC in FR, ES, IT, PL delistet | 2026-07-29 |

</div>

### Bedeutung der Spalten

**Verwahrung** gibt an, ob der Zahlungsdienstleister deine ZEC verwahrt. Nicht verwahrend bedeutet, dass sie an ein Wallet geht, das du kontrollierst.

**Abgeschirmtes ZEC** gibt an, ob Zahlungen in den abgeschirmten Pool eingehen können. „Nur transparent“ bedeutet, dass Betrag und Adressen auf der Blockchain öffentlich sind.

**Selbst gehostet** gibt an, ob du die Software selbst ausführen kannst, ohne ein Unternehmen dazwischen.

**Händlergebühr** schließt die Zcash-Netzwerkgebühren aus, die in jedem Fall jemand zahlt.

Wenn ein Anbieter etwas nicht veröffentlicht, steht im Eintrag „nicht angegeben“ oder „nicht dokumentiert“, statt dass wir raten. Das ist nicht dasselbe wie „keine“.

### Welchen Anbieter solltest du wählen?

Für größtmögliche Privatsphäre und Kontrolle verwende **BTCPay Server**, einen selbst gehosteten **CipherPay** oder **Zcash Payment Service**, wenn du deiner Website etwas Code hinzufügen kannst. Alle drei unterstützen abgeschirmte Zahlungen, sind Open Source und verwahren keine Gelder für dich.

Für Zahlungen in einem Geschäft statt online verwende **Flexa**.

Für ein gehostetes Gateway, bei dem transparente Zahlungen akzeptabel sind, verwende **NOWPayments**. **Plisio** hat die Zahlungen ausgesetzt und seine Website lässt sich nicht mehr aufrufen (siehe den datierten Hinweis im entsprechenden Eintrag unten), also wähle diesen Anbieter nicht.

Ein wichtiger Vorbehalt: Ein Zahlungsdienstleister, der nur transparente Zahlungen unterstützt, veröffentlicht jeden Zahlungsbetrag und jede Adresse auf der Blockchain. Und bei jedem gehosteten, nicht verwahrenden Zahlungsdienstleister übergibst du deinen Viewing Key, sodass das Unternehmen deine Zahlungen sehen kann, auch wenn es sie nicht ausgeben kann. Selbst-Hosting ist der einzige Weg, das zu vermeiden.

<div class="processor-note">

**Warnung zum Dienst ZGo, 29. Juli 2026.** Das Backend von ZGo unter api.zgo.cash gab während der Prüfung dieser Seite bei jedem Endpunkt HTTP 503 zurück. Das Projekt wurde nicht aufgegeben und sein Maintainer war diesen Monat in der Community aktiv. Vergewissere dich aber, dass der Dienst läuft, bevor du dich darauf verlässt.

</div>

---

## [CipherPay](https://www.cipherpay.app) <img src="/content-images/cipherpay-mark.png" alt="CipherPay-Logo" class="processor-logo" />
- **Unterstützung**: Abgeschirmt (Orchard, über Unified Addresses)
- **Beschreibung**: Akzeptiere Zcash in wenigen Minuten: nicht verwahrend, keine Käuferdaten, kein Mittelsmann.
- **URL**: [CipherPay](https://www.cipherpay.app)
<img src="/content-images/cipherpay-mark.png" alt="CipherPay-Logo" width="200" hidden />

Du gibst CipherPay einen schreibgeschützten Schlüssel, sodass Zahlungen direkt an dein eigenes Wallet gehen und der Dienst niemals Gelder verwahrt. Für jede Rechnung wird eine neue Adresse verwendet.

Nur Orchard. Es gibt keine Unterstützung für Sapling oder transparente Adressen, auch wenn die README des Repositorys Sapling erwähnt.

Der Dienst kostet 1 % pro Zahlung und ist kostenlos, wenn du ihn selbst betreibst. Das Ganze ist Open Source, als Rust-Binärdatei mit SQLite oder als Docker-Image. Es gibt kein KYC, und Käufer benötigen kein Konto.

Zu den Integrationen gehören Shopify, WooCommerce, eine REST API, gehosteter Checkout, Zahlungslinks und QR-Codes für Zahlungen vor Ort.

Zwei Punkte solltest du abwägen. Der Dienst startete im Februar 2026 und es wurde kein Sicherheits-Audit veröffentlicht. Beim gehosteten Angebot verwaltet der Betreiber deinen Viewing Key und kann deine Zahlungen daher sehen. Selbst-Hosting verhindert das. Abgeschirmte Zahlungen sind außerdem endgültig. Für eine Rückerstattung muss dir der Käufer daher eine Adresse geben.

**Zuletzt geprüft:** 2026-07-29

---

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) <img src="/content-images/btcpay-mark.png" alt="BTCPay Server-Logo" class="processor-logo" />
- **Unterstützung**: Nur abgeschirmt (Sapling, Orchard, Unified Address)
- **Beschreibung**: BTCPay Server ist ein Open-Source-Zahlungsdienstleister für Kryptowährungen, der selbst gehostet wird.
- **URL**: [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)
<img src="/content-images/btcpay-mark.png" alt="BTCPay Server-Logo" width="200" hidden />

Die stärkste Option in Sachen Verwahrung. Das Wallet-Backend ist schreibgeschützt und enthält weder Seed noch geheimen Schlüssel. Selbst ein kompromittierter Server kann dein Geld also nicht ausgeben.

Nur abgeschirmte Adressen, einschließlich Sapling, Orchard und Unified Addresses. Es gibt keine transparente Alternative, plane also nicht damit.

Für die Installation brauchst du den btcpay-zcash-Fork Docker im Branch feat/zec sowie einen Viewing Key, der aus einem Wallet wie Zkool oder Zingo exportiert wurde. Standardmäßig verbindet sich der Dienst mit einem entfernten lightwalletd. Du kannst Zebra und lightwalletd aber auch selbst betreiben.

Eine Einschränkung solltest du kennen: Das Plugin verwendet für alle Shops einer Instanz dasselbe Zcash-Wallet. Betreibe es daher nicht auf einem gemeinsam genutzten Server. Wallets pro Shop sind in Arbeit.

Die Software selbst ist kostenlos. Du zahlst Zcash-Netzwerkgebühren und deine Hosting-Kosten.

**Zuletzt geprüft:** 2026-07-29

---

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)
- **Unterstützung**: Nur abgeschirmt (Sapling und Orchard)
- **Beschreibung**: Ein kostenloser, selbst gehosteter Zcash payment-Zahlungsdienstleister für Online-Händler, der als Docker-Container ausgeführt oder als Rust-Crate eingebettet wird.
- **URL**: [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

Ein kostenloser Open-Source- (MIT) Zahlungsdienstleister von Andrew Arnott, der ihn bereits für echte Zahlungen in seiner eigenen App verwendet.

Er verwahrt ausschließlich einen eingehenden Viewing Key (einen UIVK). Damit kann er eingehende Zahlungen sehen, aber nicht ausgeben. Selbst ein kompromittierter Server kann deine Gelder also nicht bewegen. Der Schlüssel bleibt auf deinem eigenen Server, sodass auch kein Unternehmen deine Zahlungen sieht.

Jeder Checkout erhält eine neue Unified Address mit Empfängern für Sapling und Orchard, aber ohne transparenten Empfänger. Zahlungen gehen direkt an dein eigenes Wallet.

Es gibt keine Gebühren, kein Konto und keine Nutzungsbeschränkung. Du zahlst Zcash-Netzwerkgebühren und deine Hosting-Kosten.

Der Dienst kann nur selbst gehostet werden: als einzelner Docker-Container oder als Rust-Crate in einer App, die du bereits betreibst. Er liest die Blockchain von einem lightwalletd-Server deiner Wahl, du brauchst also keinen vollständigen Knoten.

Die Einrichtung erfordert Code, kein Plugin. Deine Website fordert beim Checkout beim Dienst eine Zahlungsadresse und einen QR-Code an. Der Dienst benachrichtigt deine Website über signierte Webhooks, sobald das Geld eingegangen ist. Es gibt einen npm-Client für JavaScript- und TypeScript-Backends sowie einen Open-Source-[demo store](https://github.com/nerdcash/zcash-payment-demo-store) als Vorlage. Es gibt kein Shopify- oder WooCommerce-Plugin. Du brauchst also Zugriff auf den Code deiner Website oder einen Entwickler, der diesen Zugriff hat.

Diese Punkte solltest du abwägen. Der Dienst ist neu: Das Repository wurde im Juni 2026 gestartet, der npm-Client hat Version 0.1, es gibt noch keine markierten Releases und kein veröffentlichtes Sicherheits-Audit. Seine API hat keine eigene Anmeldung. Halte sie daher in einem privaten Netzwerk und öffne sie niemals für das Internet. Wie bei allen abgeschirmten Zahlungen muss dir der Käufer für eine Rückerstattung eine Adresse geben.

**Zuletzt geprüft:** 2026-11-01

---

## [PetraPay](https://www.petrapay.xyz)
- **Unterstützung**: Nur abgeschirmt (Orchard)
- **Beschreibung**: Ein nicht verwahrendes Zahlungsgateway, bei dem Kunden mit mehr als 190 verschiedenen Tokens zahlen und Händler abgeschirmtes ZEC erhalten können.
- **URL**: [PetraPay](https://www.petrapay.xyz)

Kunden zahlen mit USDC, ETH, SOL, BTC oder einem anderen Token. Ein NEAR Intents-Swap überweist abgeschirmtes ZEC an dein eigenes Wallet. Kunden können auch direkt abgeschirmtes ZEC mit einem ZIP-321-QR-Code bezahlen. Laut PetraPay verwahrt der Dienst weder Gelder noch Schlüssel. Die Dokumentation und der Open-Source-Code (MIT) bestätigen das.

Du gibst dem Dienst einen Pool von Unified Addresses aus deinem Wallet. Für jede Rechnung und jeden Checkout wird eine neue verwendet. Der Dienst fragt niemals nach einem Viewing Key. Er akzeptiert nur Adressen mit einem Orchard-Empfänger und lehnt Adressen ab, die nur Sapling-Empfänger oder transparente Empfänger enthalten.

Du kannst mit Rechnungen, wiederverwendbaren Zahlungslinks, einem gehosteten Checkout, einer npm-Schaltfläche „Mit PetraPay bezahlen“, einer REST API mit signierten Webhooks oder einer Android-Kassen-App mit Belegdruck verkaufen. Konten verwenden Schlüssel, die aus einer 12-Wörter-Phrase abgeleitet und im Browser gespeichert werden. Es gibt also weder E-Mail noch Passwort oder KYC. Du kannst auch eine eigene Instanz betreiben.

Der Händler erhält genau den Checkout-Betrag. Swap- und Netzwerkgebühren sind im angezeigten Kurs enthalten. Eine gehostete Instanz kann außerdem eine Plattformgebühr hinzufügen, die ebenfalls in diesem Kurs ausgewiesen wird.

Diese Punkte solltest du abwägen. Der Dienst ist neu: Das Repository wurde im September 2026 gestartet und das npm-Paket hat Version 0.1.0. Der Swap ist auf der Chain des Zahlenden und im NEAR Intents-Explorer öffentlich sichtbar. Der einmalig verwendete abgeschirmte Empfänger verhindert jedoch, dass Zahlungen miteinander verknüpft werden. In der README steht, dass die Orchard-Abwicklung anhand echter Kurse geprüft, aber noch nicht mit einer finanzierten Zahlung von Anfang bis Ende getestet wurde. Es gibt kein veröffentlichtes Sicherheits-Audit. Wie bei allen abgeschirmten Zahlungen muss dir der Käufer für eine Rückerstattung eine Adresse geben.

**Zuletzt geprüft:** 2026-12-09

---

## [ZGo](https://zgo.cash/) <img src="/content-images/zgo-prp2-497679039b.webp" alt="ZGo-Logo" class="processor-logo" />
- **Unterstützung**: Abgeschirmt (Sapling und Orchard)
- **Beschreibung**: ZGo ist eine elektronische Zahlungsplattform, über die dein Kunde direkt an dich zahlt, ohne Beteiligung Dritter.
- **URL**: [ZGo](https://zgo.cash/)
<img src="/content-images/zgo-prp2-497679039b.webp" alt="ZGo-Logo" width="200" hidden />

Eine Kasse, die du in einem Browser ausführst und die Laptop, Tablet oder Smartphone zum Checkout macht. Es gibt auch ein WooCommerce-Plugin und eine REST API. Entwickelt wurde sie von Vergara Technologies, finanziert wurde sie von Zcash Community Grants, einschließlich des Wechsels von zcashd zu Zebra.

Gelder gehen direkt vom Kunden an dein Wallet, ohne Zwischeninstanz.

Der Dienst unterstützt abgeschirmte Zahlungen mit Sapling und Orchard über Unified Addresses und folgt ZIP 321. Keine aktuelle Quelle bestätigt, dass transparente Adressen unterstützt werden. Deshalb behauptet diese Seite das nicht mehr.

Du kannst den Dienst nicht wirklich selbst hosten. ZGo betreibt die Zcash-Infrastruktur für dich und veröffentlicht keine Anleitung zur Bereitstellung. Der Quellcode ist auf dem eigenen Git-Server des Maintainers öffentlich. Die GitLab-Kopie, die die meisten finden, ist jedoch ein veralteter Spiegel aus dem Jahr 2022.

Kostenlos ist der Dienst ebenfalls nicht. ZGo verkauft vorausbezahlte Sitzungen und für WooCommerce wird eine Pro-Sitzung benötigt. Die Preisseite ist derzeit jedoch nicht erreichbar, deshalb wird hier kein Preis genannt.

**Zuletzt geprüft:** 2026-07-29

---

## [Flexa](https://flexa.co/) <img src="/content-images/flexa-mark.png" alt="Flexa-Logo" class="processor-logo" />
- **Unterstützung**: Kunde gibt abgeschirmt aus, empfangende Seite nicht dokumentiert
- **Beschreibung**: Flexa ist ein Zahlungsnetzwerk, mit dem Kunden digitale Assets wie Zcash an Verkaufsstellen mit einem Wallet in eigener Verwahrung ausgeben können.
- **URL**: [Flexa](https://flexa.co/)
<img src="/content-images/flexa-mark.png" alt="Flexa-Logo" width="200" hidden />

Flexa ist kein Checkout-Gateway und daher kein Ersatz für die anderen Anbieter hier. Der Kunde öffnet ein Flexa-fähiges Wallet wie Zodl, zeigt einen einmaligen Code vor und der Laden scannt ihn. Es gibt keine ZEC-Rechnung und kein E-Commerce-Plugin.

Der Kunde behält seine Coins bis zum Zeitpunkt der Zahlung. Als Händler erhältst du niemals ZEC. Flexa rechnet mit dir in der Währung deiner Wahl ab und übernimmt damit die Abwicklung der Kryptowährung.

In der eigenen Ankündigung von Flexa wird die Zcash-Integration als Möglichkeit beschrieben, mit abgeschirmtem ZEC zu bezahlen. An welche Art von Adresse Flexa die Zahlungen sendet, wurde nirgends veröffentlicht.

Die Gebühr beträgt 1 % pro Zahlung. Umrechnung und Verwahrung sind ohne Aufpreis enthalten.

Der Dienst ist in den Vereinigten Staaten und seit Juli 2026 in 37 SEPA Ländern und Gebieten verfügbar. Ob insbesondere ZEC in Europa ausgegeben werden kann, ist nicht angegeben.

**Zuletzt geprüft:** 2026-07-29

---

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) <img src="/content-images/nowpayments-wordmark.png" alt="NOWPayments-Logo" class="processor-logo processor-logo-wide" />
- **Unterstützung**: Nur transparent
- **Beschreibung**: NOWPayments ist ein Krypto-Zahlungsgateway, mit dem Händler einfach Zcash payments und Spenden akzeptieren können.
- **URL**: [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)
<img src="/content-images/nowpayments-wordmark.png" alt="NOWPayments-Logo" width="200" hidden />

Keine Unterstützung für abgeschirmte Zahlungen. Die Dokumentation empfiehlt, für Zcash eine transparente Adresse einzurichten. ZEC ist der einzige Coin, den der Anbieter auf diese Weise hervorhebt. Jede Zahlung, die du erhältst, ist auf der Blockchain öffentlich.

Standardmäßig nicht verwahrend. Laut FAQ verwahrt der Anbieter keine Gelder und hält niemals private Schlüssel. Es gibt ein optionales Verwahrungsguthaben. Prüfe daher deine Kontoeinstellungen, wenn du sicher sein musst.

Die Gebühren betragen 0,5 % für eine direkte Zahlung oder 1 % für Zahlungen mit mehreren Währungen, festem Wechselkurs oder vom Nutzer bezahlten Gebühren. Netzwerkgebühren kommen hinzu.

Weltweit verfügbar, außer dort, wo es gesetzlich verboten ist. Für den Start brauchst du kein KYC, um Kryptowährungen zu akzeptieren. KYC ist nur für Auszahlungen in Fiat erforderlich.

**Zuletzt geprüft:** 2026-07-29

---

## Plisio <img src="/content-images/plisio-wordmark.png" alt="Plisio-Logo" class="processor-logo processor-logo-wide" />

> **Website nicht erreichbar — geprüft am 16. Dezember 2026.** plisio.net lässt sich nicht mehr über DNS auflösen, daher wurden die Links dorthin von dieser Seite entfernt. Bei der letzten Prüfung am 12. November 2026 hieß es auf der Startseite, dass eingehende und ausgehende Zahlungen während laufender Wiederherstellungsarbeiten vorübergehend ausgesetzt seien. Sende keine Gelder an Plisio, außer der Anbieter ist wieder erreichbar und bestätigt, dass die Zahlungen wieder aufgenommen wurden. Die Angaben zu Gebühren, Verwahrung und unterstützten Adressen unten wurden zuletzt am 29. Juli 2026 geprüft und seitdem nicht erneut verifiziert.

- **Unterstützung**: Transparent (nicht dokumentiert)
- **Beschreibung**: Plisio ist ein Zahlungs-Gateway für Kryptowährungen, das Zcash unterstützt hat. Die Zahlungsabwicklung wurde ausgesetzt und die Website ist derzeit nicht erreichbar. Siehe den datierten Hinweis oben.
- **URL**: plisio.net (derzeit nicht erreichbar)
<img src="/content-images/plisio-wordmark.png" alt="Plisio-Logo" width="200" hidden />

Betrachte den Dienst als verwahrend. In der Werbung von Plisio wird er als nicht verwahrend bezeichnet. Die eigenen Hilfeseiten beschreiben jedoch Guthaben auf der Plattform, Cold Storage und einen Auszahlungsprozess. Die Behauptung, der Dienst sei nicht verwahrend, ließ sich nicht bestätigen.

Plisio gibt nie an, welche Zcash-Adressarten verwendet werden. Gehe daher von transparenten Adressen aus, bis etwas anderes bestätigt wird.

Das Wallet ist kostenlos. Das Gateway und die API kosten 0,5 %, White Label 1,5 %. White Label ist eine umbenannte Version des gehosteten Dienstes und kein Selbst-Hosting.

Für den Empfang von Zahlungen brauchst du kein KYC. Eine Liste eingeschränkter Länder wurde nicht veröffentlicht.

**Zuletzt geprüft:** 2026-07-29

---

## [Binance Pay](https://pay.binance.com/en) <img src="/content-images/binancepay-mark.png" alt="Binance-Pay-Logo" class="processor-logo" />
- **Unterstützung**: Nur transparent, abgeschirmte Einzahlungen werden abgelehnt
- **Beschreibung**: Binance Pay ist eine Zahlungsplattform für Kryptowährungen, die Zcash payments unterstützt.
- **URL**: [Binance Pay](https://pay.binance.com/en)
<img src="/content-images/binancepay-mark.png" alt="Binance-Pay-Logo" width="200" hidden />

Binance lehnt ZEC ab, die von abgeschirmten Adressen gesendet werden. Diese Ablehnung war der Grund, warum TEX-Adressen entwickelt wurden.

Der Dienst ist vollständig verwahrend. Zahlungen werden Off-Chain zwischen Binance-Pay-Wallets verschoben und du brauchst ein verifiziertes Binance-Konto.

Überweisungen von Wallet zu Wallet sind kostenlos. Auszahlungen an Händler kosten 0,8 %, höchstens 5 USD. Händler von Mini Program zahlen 1 %.

Prüfe die Verfügbarkeit an deinem Standort, bevor du dich darauf verlässt. Binance Pay ist in einigen Ländern und Branchen nicht verfügbar. ZEC wurde für Nutzer in Frankreich, Spanien, Italien und Polen seit 2023 aus dem Angebot genommen. Außerdem wurde der Dienst im EWR durch MiCA beeinträchtigt.

**Zuletzt geprüft:** 2026-07-29

---

### ZEC wird nicht mehr akzeptiert

Beide Anbieter waren früher hier aufgeführt. Die aktuelle Währungsliste jedes Anbieters wurde am 29. Juli 2026 geprüft, und Zcash ist bei beiden verschwunden.

**CoinPayments** führt ZEC weder in seiner v2-Coin-Liste noch in der alten Liste oder der Live-Währungs-API auf. Außerdem leitet der Zcash-Artikel nun auf die Startseite weiter.

**CoinGate** führt ZEC weder auf der Seite mit den unterstützten Währungen noch in seiner öffentlichen API auf. Eine Auslistung wurde nicht angekündigt, daher sind Grund und Datum unbekannt.

Falls einer der Anbieter Zcash wieder aufnimmt, füge ihn mit einem neuen Prüfdatum wieder hinzu.

### Diese Seite aktuell halten

Die Unterstützung für Privacy-Coins ändert sich laufend. Wie aktuell diese Seite ist, hängt daher davon ab, wann sie zuletzt geprüft wurde. Bei der Überprüfung:

1. Prüfe die eigene Währungsliste oder API des Anbieters. Die Listen Dritter waren bei beiden oben entfernten Zahlungsdienstleistern veraltet.
2. Prüfe, welche Zcash-Adressarten unterstützt werden. „Unterstützt Zcash“ bedeutet meist nur, dass transparente Adressen unterstützt werden.
3. Aktualisiere das Prüfdatum in der Tabelle und im Abschnitt des jeweiligen Anbieters.
