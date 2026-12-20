<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Zcash Payment-Zahlungsabwickler

Acht Möglichkeiten, als Händler ZEC zu akzeptieren, direkt miteinander verglichen. Jede wurde anhand der eigenen Website und API des Anbieters am **29. Juli 2026** überprüft. Die Unterstützung für Privacy Coins ändert sich häufig. Prüfe daher vor der Integration die Website des Anbieters.

## Welchen Anbieter sollte man wählen?

Für größtmögliche Privatsphäre und Kontrolle verwende **BTCPay Server**, einen selbst gehosteten **CipherPay** oder **Zcash Payment Service**, wenn du deiner Website etwas Code hinzufügen kannst. Alle drei sind shielded, quelloffen und verwahren keine Gelder für dich.

Wenn du Zahlungen in einem Geschäft statt online annehmen möchtest, verwende **Flexa**.

Für ein gehostetes Gateway, bei dem transparente Zahlungen akzeptabel sind, verwende **NOWPayments**. **Plisio** hat Zahlungen ausgesetzt (siehe den datierten Hinweis im entsprechenden Eintrag unten). Wähle es daher vorerst nicht.

Ein wichtiger Vorbehalt: Ein Zahlungsabwickler, der nur transparente Zahlungen unterstützt, veröffentlicht jeden Zahlungsbetrag und jede Adresse auf der Blockchain. Bei jedem gehosteten, nicht verwahrenden Zahlungsabwickler gibst du außerdem deinen Viewing Key weiter. Das Unternehmen kann deine Zahlungen dadurch sehen, auch wenn es sie nicht ausgeben kann. Nur beim Self-Hosting lässt sich das vermeiden.

**ZGo-Dienstwarnung, 29. Juli 2026.** Das ZGo-Backend unter api.zgo.cash gab während der Überprüfung dieser Seite bei jedem Endpunkt HTTP 503 zurück. Das Projekt ist nicht aufgegeben, und der Maintainer war diesen Monat in der Community aktiv. Prüfe trotzdem, ob der Dienst läuft, bevor du dich darauf verlässt.

## Optionen im Vergleich

[[

### So liest du die Karten

- **Verwahrung** gibt an, ob der Zahlungsabwickler deine ZEC verwahrt. Nicht verwahrend bedeutet, dass sie in eine Wallet fließen, die du kontrollierst.
- **Shielded ZEC** gibt an, ob Zahlungen in den shielded Pool eingehen können. „Nur transparent“ bedeutet, dass Betrag und Adressen auf der Blockchain öffentlich sind.
- **Self-Hosting** gibt an, ob du die Software selbst ohne zwischengeschaltetes Unternehmen betreiben kannst.
- **Händlergebühr** beinhaltet keine Zcash-Netzwerkgebühren, die in jedem Fall jemand bezahlt.

Wenn ein Anbieter etwas nicht veröffentlicht, steht im Eintrag „nicht angegeben“ oder „nicht dokumentiert“, statt dass wir raten. Das bedeutet nicht dasselbe wie „keine“.

## [CipherPay](https://www.cipherpay.app)

*Zcash in wenigen Minuten akzeptieren, nicht verwahrend, keine Käuferdaten, kein Mittelsmann.*

Du gibst CipherPay einen Nur-Lese-Schlüssel. Zahlungen gehen dadurch direkt an deine eigene Wallet, und der Dienst verwahrt niemals Gelder. Für jede Rechnung wird eine neue Adresse verwendet.

Nur Orchard. Es gibt keine Unterstützung für Sapling oder transparente Zahlungen, obwohl die README des Repositorys Sapling erwähnt.

Die Gebühr beträgt 1 % pro Zahlung und entfällt vollständig, wenn du den Dienst selbst betreibst. Das Ganze ist quelloffen – als Rust-Binärdatei mit SQLite oder als Docker-Image. Es gibt keine KYC-Prüfung, und Käufer benötigen kein Konto.

Zu den Integrationen gehören Shopify, WooCommerce, eine REST API, ein gehosteter Checkout, Zahlungslinks und QR-Codes für Zahlungen vor Ort.

Zwei Punkte solltest du abwägen. Der Dienst startete im Februar 2026, und es wurde kein Sicherheitsaudit veröffentlicht. Beim gehosteten Tarif hat der Betreiber außerdem deinen Viewing Key und kann deine Zahlungen sehen. Beim Self-Hosting entfällt das. Shielded-Zahlungen sind zudem endgültig. Für eine Rückerstattung muss dir der Käufer daher eine Adresse geben.

**Zuletzt überprüft:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server ist ein quelloffener, selbst gehosteter Zahlungsabwickler für Kryptowährungen.*

Die stärkste Option in Sachen Verwahrung. Sein Wallet-Backend ist schreibgeschützt und verwahrt weder Seed noch geheimen Schlüssel. Selbst ein kompromittierter Server kann dein Geld also nicht ausgeben.

Nur shielded-Zahlungen: Sapling, Orchard und Unified Addresses. Es gibt keine transparente Alternative. Plane daher nicht damit.

Für die Installation benötigst du den btcpay-zcash-Docker-Fork im feat/zec-Branch sowie einen aus einer Wallet wie Zkool oder Zingo exportierten Viewing Key. Standardmäßig kommuniziert der Dienst mit einem entfernten lightwalletd. Du kannst Zebra und lightwalletd aber auch selbst betreiben.

Eine Einschränkung solltest du kennen: Das Plugin verwendet für alle Shops einer Instanz dieselbe Zcash-Wallet. Betreibe es daher nicht auf einem gemeinsam genutzten Server. An Unterstützung für einzelne Wallets pro Shop wird gearbeitet.

Die Software selbst ist kostenlos. Du zahlst Zcash-Netzwerkgebühren und die Kosten für dein Hosting.

**Zuletzt überprüft:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Ein kostenloser, selbst gehosteter Zcash payment-Zahlungsabwickler für Online-Händler, der als Docker-Container ausgeführt oder als Rust-Crate eingebunden werden kann.*

Ein kostenloser, quelloffener (MIT) Zahlungsabwickler von Andrew Arnott, der ihn bereits für echte Zahlungen in seiner eigenen App verwendet.

Er verwahrt ausschließlich einen eingehenden Viewing Key (einen UIVK). Damit kann er eingehende Zahlungen sehen, aber nicht ausgeben. Selbst ein kompromittierter Server kann deine Gelder also nicht bewegen. Der Schlüssel bleibt auf deinem eigenen Server, sodass auch kein Unternehmen deine Zahlungen sehen kann.

Bei jedem Checkout wird eine neue Unified Address mit Sapling- und Orchard-Empfängern verwendet, aber ohne transparente Adresse. Zahlungen gehen direkt an deine eigene Wallet.

Es gibt keine Gebühr, kein Konto und keine Nutzungsgrenze. Du zahlst Zcash-Netzwerkgebühren und deine Hostingkosten.

Der Dienst kann nur selbst gehostet werden: als einzelner Docker-Container oder als Rust-Crate innerhalb einer bereits von dir betriebenen App. Er liest die Blockchain von einem lightwalletd-Server deiner Wahl. Du benötigst also keinen vollständigen Knoten.

Die Einrichtung erfordert Programmierung, kein Plugin. Deine Website fragt den Dienst beim Checkout nach einer Zahlungsadresse und einem QR-Code. Der Dienst benachrichtigt deine Website über signierte Webhooks, sobald das Geld eingeht. Es gibt einen npm-Client für JavaScript- und TypeScript-Backends sowie einen quelloffenen [Demo-Shop](https://github.com/nerdcash/zcash-payment-demo-store) als Vorlage. Es gibt kein Shopify- oder WooCommerce-Plugin. Du benötigst daher Zugriff auf den Code deiner Website oder einen Entwickler, der diesen Zugriff hat.

Punkte zum Abwägen: Der Dienst ist neu. Das Repository wurde im Juni 2026 angelegt, der npm-Client ist bei Version 0.1, es gibt noch keine getaggten Releases und es wurde kein Sicherheitsaudit veröffentlicht. Die API hat keine eigene Anmeldung. Betreibe sie daher in einem privaten Netzwerk und öffne sie niemals für das Internet. Wie bei allen shielded-Zahlungen muss der Käufer dir für eine Rückerstattung eine Adresse geben.

**Zuletzt überprüft:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo ist eine elektronische Zahlungsplattform, über die Zahlungen ohne Beteiligung Dritter direkt von deinem Kunden an dich gehen.*

Eine Kasse, die du in einem Browser betreibst. Damit wird ein Laptop, Tablet oder Smartphone zum Checkout-Terminal. Außerdem gibt es ein WooCommerce-Plugin und eine REST API. Entwickelt wurde der Dienst von Vergara Technologies; finanziert wurde er von Zcash Community Grants, auch beim Wechsel von zcashd zu Zebra.

Die Gelder gehen direkt vom Kunden an deine Wallet, ohne Zwischenstation.

Shielded-Zahlungen über Sapling und Orchard via Unified Addresses. Der Dienst folgt außerdem ZIP 321. Keine aktuelle Quelle bestätigt die Unterstützung transparenter Adressen. Diese Seite behauptet das daher nicht mehr.

Du kannst den Dienst praktisch nicht selbst hosten. ZGo betreibt die Zcash-Infrastruktur für dich und veröffentlicht keine Installationsanleitung. Der Quellcode ist auf dem eigenen Git-Server des Maintainers öffentlich verfügbar. Die GitLab-Kopie, die die meisten finden, ist jedoch eine veraltete Spiegelung aus dem Jahr 2022.

Der Dienst ist auch nicht kostenlos. ZGo verkauft vorausbezahlte Sitzungen und benötigt für WooCommerce eine Pro-Sitzung. Die Preisseite ist derzeit jedoch nicht erreichbar, daher wird hier kein Preis genannt.

**Zuletzt überprüft:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa ist ein Zahlungsnetzwerk, über das Kunden digitale Vermögenswerte wie Zcash an Verkaufsstellen direkt aus einer Wallet mit Selbstverwahrung ausgeben können.*

Flexa ist kein Checkout-Gateway und daher kein Ersatz für die anderen Anbieter hier. Der Kunde öffnet eine Flexa-fähige Wallet wie Zodl, zeigt einen einmaligen Code vor, und das Geschäft scannt ihn. Es gibt keine ZEC-Rechnung und kein E-Commerce-Plugin.

Bis zum Zeitpunkt der Zahlung behält der Kunde seine Coins selbst. Du als Händler erhältst niemals ZEC. Flexa rechnet mit dir in der von dir gewählten Währung ab. Die Abwicklung mit Kryptowährungen übernimmt also das Unternehmen.

Die eigene Ankündigung von Flexa beschreibt die Integration mit Zcash als Möglichkeit, shielded ZEC zu bezahlen. An welchen Adresstyp Flexa die Zahlungen sendet, wird nirgendwo veröffentlicht.

Die Gebühr beträgt 1 % pro Zahlung. Währungsumrechnung und Verwahrung sind ohne zusätzliche Kosten enthalten.

Der Dienst ist in den Vereinigten Staaten und seit Juli 2026 auch in 37 SEPA-Ländern und -Gebieten verfügbar. Ob sich ZEC speziell in Europa ausgeben lässt, ist nicht angegeben.

**Zuletzt überprüft:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments ist ein Gateway für Kryptozahlungen, über das Händler einfach Zcash payments und Spenden annehmen können.*

Keine Unterstützung für shielded-Zahlungen. Laut Dokumentation muss für Zcash eine transparente Adresse eingerichtet werden. ZEC ist der einzige Coin, den sie ausdrücklich dafür nennen. Jede Zahlung, die du erhältst, ist auf der Blockchain öffentlich.

Standardmäßig nicht verwahrend. Laut FAQ speichern sie keine Gelder und verwahren niemals private Schlüssel. Es gibt ein optionales Verwahrungsguthaben. Prüfe also deine Kontoeinstellungen, wenn du sicher sein musst.

Die Gebühren betragen 0,5 % für eine direkte Zahlung oder 1 % für Zahlungen mit mehreren Währungen, festem Wechselkurs oder Gebührenzahlung durch den Nutzer. Netzwerkgebühren kommen hinzu.

Weltweit verfügbar, außer dort, wo es gesetzlich verboten ist. Für die Annahme von Kryptozahlungen ist keine KYC-Prüfung nötig; sie wird nur für Auszahlungen in Fiatwährungen verlangt.

**Zuletzt überprüft:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio ist ein Gateway für Kryptowährungszahlungen, das Unterstützung für Zcash aufgeführt hat. Die Zahlungsabwicklung ist derzeit ausgesetzt; siehe den datierten Hinweis oben.*

> **Zahlungen ausgesetzt — überprüft am 12. November 2026.** Auf der Plisio[-Startseite](https://plisio.net/) steht, dass ein- und ausgehende Zahlungen während der laufenden Wiederherstellungsarbeiten vorübergehend ausgesetzt sind. Erkundige dich beim Anbieter, bevor du Gelder sendest. Die Zcash-spezifische Seite gibt derzeit einen 404-Fehler zurück. Das belegt nicht, dass ZEC von der Liste gestrichen wurde. Die Angaben zu Gebühren, Verwahrung und unterstützten Adressen unten wurden zuletzt am 29. Juli 2026 überprüft und seitdem nicht erneut bestätigt.

Gehe von Verwahrung aus. Plisio bezeichnet den Dienst in seiner Werbung als nicht verwahrend. Die eigenen Hilfeseiten beschreiben jedoch auf der Plattform verwahrte Guthaben, Cold Storage und einen Auszahlungsprozess. Die Behauptung, der Dienst sei nicht verwahrend, ließ sich nicht bestätigen.

Plisio gibt nie an, welche Zcash-Adresstypen verwendet werden. Gehe daher von transparenten Adressen aus, bis jemand etwas anderes bestätigt.

Die Wallet ist kostenlos, das Gateway und die API kosten 0,5 %, White Label 1,5 %. White Label ist ein Rebranding des gehosteten Dienstes und kein Self-Hosting.

Für den Empfang von Zahlungen benötigst du keine KYC-Prüfung. Eine Liste gesperrter Länder wurde nicht veröffentlicht.

**Zuletzt überprüft:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay ist eine Zahlungsplattform für Kryptowährungen, die Zcash payments unterstützt.*

Binance weist ZEC ab, wenn sie von shielded-Adressen gesendet werden. Diese Ablehnung war der Grund für die Entwicklung von TEX-Adressen.

Der Dienst ist vollständig verwahrend. Zahlungen werden off-chain zwischen Binance-Pay-Wallets übertragen. Du benötigst ein verifiziertes Binance-Konto.

Überweisungen zwischen Wallets sind kostenlos. Auszahlungen an Händler kosten 0,8 %, höchstens jedoch 5 USD. Händler im Mini Program zahlen 1 %.

Prüfe vorab, ob der Dienst an deinem Standort verfügbar ist. Binance Pay wird in einigen Ländern und Branchen nicht angeboten. ZEC ist für Nutzer in Frankreich, Spanien, Italien und Polen seit 2023 nicht mehr verfügbar, und der Dienst im EWR wurde durch MiCA beeinträchtigt.

**Zuletzt überprüft:** 2026-07-29

## ZEC wird nicht mehr akzeptiert

Beide Anbieter waren zuvor hier aufgeführt. Die aktuelle Währungsliste jedes Anbieters wurde am 29. Juli 2026 überprüft. Zcash wird von keinem der beiden mehr unterstützt.

**CoinPayments** führt ZEC weder in der Coin-Liste von v2 noch in der Legacy-Liste oder der Live-Währungs-API auf. Der Zcash-Artikel leitet inzwischen auf die Startseite weiter.

**CoinGate** führt ZEC weder auf der Seite mit unterstützten Währungen noch in der öffentlichen API auf. Eine Streichung wurde nicht angekündigt. Grund und Datum sind daher unbekannt.

Wenn einer der Anbieter Zcash wieder aufnimmt, füge ihn mit einem aktuellen Prüfdatum wieder hinzu.

## Diese Seite aktuell halten

Die Unterstützung für Privacy Coins ändert sich laufend. Wie aktuell diese Seite ist, hängt daher davon ab, wann sie zuletzt überprüft wurde. Bei einer Überprüfung:

1. Prüfe die Währungsliste oder API des Anbieters. Die Listen von Drittanbietern waren bei beiden oben entfernten Zahlungsabwicklern veraltet.
2. Prüfe, welche Zcash-Adresstypen unterstützt werden. „Unterstützt Zcash“ bedeutet in der Regel, dass nur transparente Adressen unterstützt werden.
3. Aktualisiere das Prüfdatum in der Tabelle und im Abschnitt des jeweiligen Anbieters.
