<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Zcash Payment-Zahlungsabwickler

Acht Möglichkeiten, als Händler ZEC zu akzeptieren, direkt miteinander verglichen. Jede wurde anhand der Website und API des Anbieters am **29. Juli 2026** überprüft. Die Unterstützung für Privacy Coins ändert sich häufig. Prüfe daher vor der Integration die Website des Anbieters.

## Welche Option ist die richtige?

Für möglichst viel Privatsphäre und Kontrolle verwende **BTCPay Server**, einen selbst gehosteten **CipherPay** oder **Zcash Payment Service**, wenn du etwas Code zu deiner Website hinzufügen kannst. Alle drei sind shielded, Open Source und verwahren keine Gelder für dich.

Wenn du Zahlungen in einem Geschäft statt online annehmen möchtest, verwende **Flexa**.

Für ein gehostetes Gateway, bei dem transparente Zahlungen akzeptabel sind, verwende **NOWPayments**. **Plisio** hat Zahlungen ausgesetzt (siehe den datierten Hinweis im Eintrag weiter unten). Wähle es daher vorerst nicht.

Ein wichtiger Hinweis zur Wiederholung: Ein Zahlungsabwickler, der nur transparente Zahlungen unterstützt, veröffentlicht jeden Zahlungsbetrag und jede Adresse auf der Blockchain. Und bei jedem gehosteten, nicht verwahrenden Zahlungsabwickler gibst du deinen Viewing Key weiter. Das Unternehmen kann dadurch deine Zahlungen sehen, auch wenn es sie nicht ausgeben kann. Nur beim Selbst-Hosting lässt sich das vermeiden.

**ZGo-Diensthinweis, 29. Juli 2026.** Das ZGo-Backend unter api.zgo.cash lieferte bei der Überprüfung dieser Seite an jedem Endpunkt HTTP 503 zurück. Das Projekt ist nicht aufgegeben, und sein Maintainer war diesen Monat in der Community aktiv. Vergewissere dich dennoch, dass der Dienst läuft, bevor du dich darauf verlässt.

## Optionen vergleichen

[[

### So liest du die Karten

- **Verwahrung** gibt an, ob der Zahlungsabwickler deine ZEC verwahrt. Nicht verwahrend bedeutet, dass sie an eine von dir kontrollierte Wallet geht.
- **Shielded ZEC** gibt an, ob Zahlungen in den shielded Pool eingehen können. „Nur transparent“ bedeutet, dass Betrag und Adressen öffentlich auf der Blockchain stehen.
- **Selbst-Hosting** gibt an, ob du die Software selbst ohne zwischengeschaltetes Unternehmen betreiben kannst.
- **Händlergebühr** schließt die Zcash-Netzwerkgebühren aus, die in jedem Fall jemand bezahlt.

Wenn ein Anbieter etwas nicht veröffentlicht, steht im Eintrag „nicht angegeben“ oder „nicht dokumentiert“, statt dass wir raten. Das ist nicht dasselbe wie „keine“.

## [CipherPay](https://www.cipherpay.app)

*Zcash in wenigen Minuten akzeptieren, nicht verwahrend, keine Käuferdaten, kein Mittelsmann.*

Du gibst CipherPay einen schreibgeschützten Schlüssel. Zahlungen gehen also direkt an deine eigene Wallet, und der Dienst verwahrt niemals Gelder. Für jede Rechnung wird eine neue Adresse verwendet.

Nur Orchard. Es gibt keine Unterstützung für Sapling oder transparente Zahlungen, obwohl die README des Repositorys Sapling erwähnt.

Die Gebühr beträgt 1 % pro Zahlung und entfällt vollständig, wenn du den Dienst selbst betreibst. Das Ganze ist Open Source, entweder als Rust-Binärdatei mit SQLite oder als Docker-Image. Es gibt keine KYC-Prüfung, und Käufer benötigen kein Konto.

Die Integrationen umfassen Shopify, WooCommerce, eine REST-API, gehosteten Checkout, Zahlungslinks und QR-Codes für Zahlungen vor Ort.

Zwei Punkte solltest du abwägen. Der Dienst startete im Februar 2026 und hat kein veröffentlichtes Sicherheitsaudit. Beim gehosteten Angebot verwahrt der Betreiber deinen Viewing Key und kann dadurch deine Zahlungen sehen. Beim Selbst-Hosting entfällt das. Shielded-Zahlungen sind außerdem endgültig. Für eine Rückerstattung muss dir der Käufer daher eine Adresse nennen.

**Zuletzt überprüft:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server ist ein Open-Source-Zahlungsabwickler für Kryptowährungen, den du selbst hostest.*

Die stärkste Option in Sachen Verwahrung. Das Wallet-Backend ist schreibgeschützt und enthält weder Seed noch geheimen Schlüssel. Selbst ein kompromittierter Server kann dein Geld also nicht ausgeben.

Nur shielded, mit Unterstützung für Sapling, Orchard und Unified Addresses. Es gibt keine transparente Ausweichmöglichkeit. Plane also nicht damit.

Für die Installation brauchst du den btcpay-zcash-Docker-Fork auf dem feat/zec-Branch sowie einen Viewing Key, den du aus einer Wallet wie Zkool oder Zingo exportiert hast. Standardmäßig verbindet sich die Software mit einem entfernten lightwalletd. Du kannst Zebra und lightwalletd aber auch selbst betreiben.

Eine Einschränkung solltest du kennen: Das Plugin verwendet eine einzige Zcash-Wallet für alle Shops einer Instanz. Betreibe es daher nicht auf einem gemeinsam genutzten Server. Wallets pro Shop sind in Arbeit.

Für die Software selbst fällt keine Gebühr an. Du zahlst nur Zcash-Netzwerkgebühren und deine Hosting-Kosten.

**Zuletzt überprüft:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Ein kostenloser, selbst gehosteter Zcash payment-Zahlungsabwickler für Online-Händler, betrieben als Docker-Container oder eingebettet als Rust-Crate.*

Ein kostenloser Open-Source- (MIT) Zahlungsabwickler von Andrew Arnott, der ihn bereits für echte Zahlungen in seiner eigenen App verwendet.

Er speichert ausschließlich einen Incoming Viewing Key (einen UIVK). Damit kann er eingehende Zahlungen sehen, sie aber nicht ausgeben. Selbst ein kompromittierter Server kann dein Geld also nicht bewegen. Der Schlüssel bleibt auf deinem eigenen Server. Somit kann auch kein Unternehmen deine Zahlungen sehen.

Bei jedem Checkout wird eine neue Unified Address mit Sapling- und Orchard-Receivern erstellt, ohne transparenten Receiver. Zahlungen gehen direkt an deine eigene Wallet.

Es gibt keine Gebühr, kein Konto und keine nutzungsabhängige Abrechnung. Du zahlst Zcash-Netzwerkgebühren und deine Hosting-Kosten.

Der Dienst muss selbst gehostet werden: als einzelner Docker-Container oder als Rust-Crate in einer App, die du bereits betreibst. Er liest die Blockchain von einem lightwalletd-Server deiner Wahl. Du brauchst also keinen vollständigen Knoten.

Die Einrichtung erfordert Code, kein Plugin. Deine Website fragt den Dienst beim Checkout nach einer Zahlungsadresse und einem QR-Code. Der Dienst benachrichtigt deine Website über signierte Webhooks, sobald das Geld eingeht. Es gibt einen npm-Client für JavaScript- und TypeScript-Backends sowie einen Open-Source-[Demo-Shop](https://github.com/nerdcash/zcash-payment-demo-store) als Vorlage. Es gibt kein Shopify- oder WooCommerce-Plugin. Du musst also den Code deiner Website kontrollieren oder eine Entwicklerin oder einen Entwickler damit beauftragen.

Das solltest du abwägen: Das Projekt ist neu. Das Repository wurde im Juni 2026 gestartet, der npm-Client hat Version 0.1, es gibt noch keine getaggten Releases und kein veröffentlichtes Sicherheitsaudit. Die API hat keine eigene Anmeldung. Betreibe sie daher in einem privaten Netzwerk und mache sie niemals über das Internet zugänglich. Wie bei allen shielded-Zahlungen muss dir der Käufer für eine Rückerstattung eine Adresse nennen.

**Zuletzt überprüft:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo ist eine elektronische Zahlungsplattform, über die Zahlungen direkt von deinen Kunden an dich gehen, ohne Beteiligung Dritter.*

Ein Kassensystem, das du im Browser betreibst: Laptop, Tablet oder Smartphone werden so zur Kasse. Außerdem gibt es ein WooCommerce-Plugin und eine REST-API. Entwickelt wurde es von Vergara Technologies und finanziert von Zcash Community Grants, auch der Wechsel von zcashd zu Zebra.

Das Geld geht direkt vom Kunden an deine Wallet, ohne Zwischenstation.

Shielded, mit Unterstützung für Sapling und Orchard über Unified Addresses, und es folgt ZIP 321. Keine aktuelle Quelle belegt die Unterstützung transparenter Adressen. Daher behauptet diese Seite das nicht mehr.

Du kannst den Dienst praktisch nicht selbst hosten. ZGo betreibt die Zcash-Infrastruktur für dich und veröffentlicht keine Bereitstellungsanleitung. Der Quellcode ist auf dem Git-Server des Maintainers öffentlich. Die GitLab-Kopie, die die meisten finden, ist jedoch ein veralteter Mirror aus dem Jahr 2022.

Der Dienst ist auch nicht kostenlos. ZGo verkauft vorausbezahlte Sitzungen. Für WooCommerce ist eine Pro-Sitzung erforderlich. Die Preisseite ist derzeit jedoch nicht erreichbar, daher wird hier kein Betrag genannt.

**Zuletzt überprüft:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa ist ein Zahlungsnetzwerk, über das Kunden digitale Vermögenswerte, darunter Zcash, an Verkaufsstellen aus einer Wallet mit Selbstverwahrung ausgeben können.*

Flexa ist kein Checkout-Gateway und daher kein Ersatz für die anderen hier aufgeführten Dienste. Der Kunde öffnet eine Wallet mit Flexa-Unterstützung, etwa Zodl, zeigt einen einmaligen Code vor, und das Geschäft scannt ihn. Es gibt keine ZEC-Rechnung und kein E-Commerce-Plugin.

Der Kunde behält seine Coins bis zum Zeitpunkt der Zahlung selbst. Du als Händler erhältst niemals ZEC. Flexa rechnet mit dir in der von dir gewählten Währung ab. Die Abwicklung mit Kryptowährungen übernimmt also der Dienst.

In der eigenen Ankündigung von Flexa wird die Zcash-Integration als Zahlung mit shielded ZEC beschrieben. Welche Adresstypen Flexa als Empfänger verwendet, wird nirgends veröffentlicht.

Die Gebühr beträgt 1 % pro Zahlung. Umtausch und Verwahrung sind ohne Aufpreis enthalten.

Der Dienst ist in den Vereinigten Staaten verfügbar und seit Juli 2026 auch in 37 SEPA-Ländern und -Gebieten. Ob sich ZEC insbesondere in Europa ausgeben lässt, ist nicht angegeben.

**Zuletzt überprüft:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments ist ein Krypto-Zahlungsgateway, mit dem Händler einfach Zcash payments und Spenden annehmen können.*

Keine Unterstützung für shielded-Zahlungen. Die Dokumentation weist dich an, für Zcash eine transparente Adresse festzulegen. ZEC ist der einzige Coin, für den sie das ausdrücklich angeben. Jede Zahlung, die du erhältst, ist öffentlich auf der Blockchain.

Standardmäßig nicht verwahrend. Laut FAQ speichert der Anbieter keine Gelder und verwahrt niemals private Schlüssel. Es gibt ein optionales Verwahrungsguthaben. Prüfe daher deine Kontoeinstellungen, wenn du sichergehen musst.

Die Gebühren betragen 0,5 % für eine direkte Zahlung oder 1 % für Zahlungen mit mehreren Währungen, festem Wechselkurs oder der Option „Gebühr vom Nutzer bezahlt“, zuzüglich Netzwerkgebühren.

Der Dienst ist weltweit verfügbar, außer dort, wo ihn das Gesetz verbietet. Für den Beginn der Annahme von Kryptowährungen ist keine KYC-Prüfung erforderlich, sondern nur für die Auszahlung in Fiatgeld.

**Zuletzt überprüft:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio ist ein Zahlungsgateway für Kryptowährungen, das Zcash-Unterstützung aufgeführt hat. Die Zahlungsabwicklung ist derzeit ausgesetzt. Siehe den datierten Hinweis oben.*

> **Zahlungen ausgesetzt — überprüft am 12. November 2026.** Auf der Plisio[Startseite](https://plisio.net/) steht, dass ein- und ausgehende Zahlungen während laufender Wiederherstellungsarbeiten vorübergehend ausgesetzt sind. Erkundige dich beim Anbieter, bevor du Geld sendest. Die Zcash-spezifische Seite liefert derzeit 404 zurück. Das belegt nicht, dass ZEC von der Liste genommen wurde. Die folgenden Angaben zu Gebühren, Verwahrung und unterstützten Adresstypen wurden zuletzt am 29. Juli 2026 überprüft und seitdem nicht erneut verifiziert.

Gehe davon aus, dass der Dienst verwahrend ist. Plisio bezeichnet sich in seiner Werbung als nicht verwahrend. Die eigenen Hilfeseiten beschreiben jedoch Guthaben auf der Plattform, Cold Storage und ein Auszahlungsverfahren. Die Behauptung, der Dienst sei nicht verwahrend, ließ sich nicht bestätigen.

Plisio gibt nie an, welche Zcash-Adresstypen verwendet werden. Gehe daher von transparenten Adressen aus, bis jemand etwas anderes bestätigt.

Die Wallet ist kostenlos. Gateway und API kosten 0,5 %, White Label 1,5 %. White Label ist eine umbenannte Version des gehosteten Dienstes und kein Selbst-Hosting.

Für den Empfang von Zahlungen brauchst du keine KYC-Prüfung. Eine Liste eingeschränkter Länder wird nicht veröffentlicht.

**Zuletzt überprüft:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay ist eine Zahlungsplattform für Kryptowährungen, die Zcash payments unterstützt.*

Binance weist ZEC zurück, das von shielded Adressen gesendet wird. Wegen dieser Zurückweisung wurden TEX-Adressen geschaffen.

Der Dienst ist vollständig verwahrend. Zahlungen werden off-chain zwischen Binance-Pay-Wallets übertragen. Du brauchst außerdem ein verifiziertes Binance-Konto.

Überweisungen zwischen Wallets sind kostenlos. Händlerauszahlungen kosten 0,8 %, höchstens 5 USD. Händler in Mini Programs zahlen 1 %.

Prüfe die Verfügbarkeit an deinem Standort, bevor du dich darauf verlässt. Binance Pay wird in einigen Ländern und Branchen nicht angeboten, ZEC wurde seit 2023 für Nutzer in Frankreich, Spanien, Italien und Polen von der Liste genommen, und der Dienst im EWR wurde durch MiCA beeinträchtigt.

**Zuletzt überprüft:** 2026-07-29

## Nimmt keine ZEC mehr an

Beide Anbieter waren zuvor hier aufgeführt. Die aktuellen Währungslisten der Anbieter wurden am 29. Juli 2026 geprüft. Zcash wird bei keinem der beiden mehr aufgeführt.

**CoinPayments** führt ZEC weder in der v2-Coin-Liste noch in der Legacy-Liste oder der Live-Währungs-API auf. Der Zcash-Artikel leitet inzwischen auf die Startseite weiter.

**CoinGate** führt ZEC weder auf der Seite mit unterstützten Währungen noch in der öffentlichen API auf. Eine Streichung wurde nicht angekündigt. Grund und Datum sind daher unbekannt.

Falls einer der Anbieter Zcash wieder aufnimmt, füge ihn mit einem neu überprüften Datum wieder hinzu.

## Diese Seite aktuell halten

Die Unterstützung für Privacy Coins ändert sich immer wieder. Diese Seite ist daher nur so zuverlässig wie ihre letzte Überprüfung. Wenn du sie aktualisierst:

1. Prüfe die eigene Währungsliste oder API des Anbieters. Die Listen von Drittanbietern waren für beide oben entfernten Zahlungsabwickler veraltet.
2. Prüfe, welche Zcash-Adresstypen unterstützt werden. „Unterstützt Zcash“ bedeutet meist, dass nur transparente Adressen unterstützt werden.
3. Aktualisiere das Prüfdatum in der Tabelle und im Abschnitt des jeweiligen Anbieters.
