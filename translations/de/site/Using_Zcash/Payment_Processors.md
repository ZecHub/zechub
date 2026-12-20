<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Zcash Payment Zahlungsabwickler

Acht Möglichkeiten, als Händler ZEC zu akzeptieren, direkt miteinander verglichen. Jede wurde anhand der Website und API des Anbieters am **29. Juli 2026** geprüft. Die Unterstützung für Privacy Coins ändert sich häufig. Prüfe daher vor der Integration die Website des Anbieters.

## Welche Option sollte man wählen?

Für größtmöglichen Datenschutz und Kontrolle nutze **BTCPay Server**, einen selbst gehosteten **CipherPay** oder **Zcash Payment Service**, wenn du etwas Code zu deiner Website hinzufügen kannst. Bei allen dreien sind Zahlungen abgeschirmt, der Quellcode ist offen und keiner verwahrt Guthaben für dich.

Wenn du Zahlungen in einem Geschäft statt online annehmen möchtest, nutze **Flexa**.

Für ein gehostetes Gateway, bei dem transparente Zahlungen akzeptabel sind, nutze **NOWPayments**. **Plisio** hat Zahlungen ausgesetzt (siehe den datierten Hinweis im Eintrag weiter unten). Wähle es daher vorerst nicht.

Ein wichtiger Hinweis zur Wiederholung: Ein ausschließlich transparent arbeitender Zahlungsabwickler veröffentlicht jeden Zahlungsbetrag und jede Adresse auf der Blockchain. Und bei jedem gehosteten, nicht verwahrenden Zahlungsabwickler gibst du deinen Viewing Key weiter, sodass das Unternehmen deine Zahlungen sehen kann, obwohl es sie nicht ausgeben kann. Nur beim Selbsthosting lässt sich das vermeiden.

**ZGo Servicewarnung, 29. Juli 2026.** Das ZGo-Backend unter api.zgo.cash gab bei der Prüfung dieser Seite auf jedem Endpunkt den HTTP-Status 503 zurück. Das Projekt wurde nicht aufgegeben und sein Betreuer war diesen Monat in der Community aktiv. Prüfe dennoch, ob der Dienst läuft, bevor du dich darauf verlässt.

## Optionen vergleichen

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### So liest man die Karten

- **Verwahrung** gibt an, ob der Zahlungsabwickler deine ZEC verwahrt. Nicht verwahrend bedeutet, dass sie in eine Wallet gelangen, die du kontrollierst.
- **Abgeschirmte ZEC** gibt an, ob du Zahlungen in den abgeschirmten Pool erhalten kannst. „Nur transparent“ bedeutet, dass Betrag und Adressen auf der Blockchain öffentlich sind.
- **Selbsthosting** gibt an, ob du die Software selbst und ohne zwischengeschaltetes Unternehmen ausführen kannst.
- **Händlergebühr** umfasst nicht die Zcash-Netzwerkgebühren, die in jedem Fall jemand bezahlt.

Wenn ein Anbieter etwas nicht veröffentlicht, steht im Eintrag „nicht angegeben“ oder „nicht dokumentiert“, statt dass wir raten. Das bedeutet nicht dasselbe wie „nein“.

## [CipherPay](https://www.cipherpay.app)

*Zcash in wenigen Minuten akzeptieren, keine Verwahrung, keine Käuferdaten, kein Mittelsmann.*

Du gibst CipherPay einen schreibgeschützten Schlüssel. Zahlungen gehen dadurch direkt an deine eigene Wallet und der Dienst verwahrt niemals Guthaben. Für jede Rechnung wird eine neue Adresse verwendet.

Nur Orchard. Es gibt weder Sapling noch Unterstützung für transparente Zahlungen, obwohl die README-Datei des Repositorys Sapling erwähnt.

Die Gebühr beträgt 1 % pro Zahlung, bei Selbsthosting gar nichts. Das Ganze ist Open Source, als Rust-Binärdatei mit SQLite oder als Docker-Image. Es ist kein KYC nötig, und Käufer brauchen kein Konto.

Zu den Integrationen gehören Shopify, WooCommerce, eine REST API, gehosteter Checkout, Zahlungslinks und QR-Codes für Zahlungen vor Ort.

Zwei Punkte solltest du abwägen. Der Dienst wurde im Februar 2026 gestartet und es gibt kein veröffentlichtes Sicherheitsaudit. Beim gehosteten Tarif hält der Betreiber außerdem deinen Viewing Key und kann daher deine Zahlungen sehen. Durch Selbsthosting lässt sich das vermeiden. Abgeschirmte Zahlungen sind zudem endgültig. Für eine Rückerstattung muss der Käufer dir also eine Adresse geben.

**Zuletzt geprüft:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server ist ein Open-Source-Zahlungsabwickler für Kryptowährungen, den du selbst hostest.*

Die stärkste Option in Sachen Verwahrung. Das Wallet-Backend ist schreibgeschützt und enthält weder einen Seed noch einen geheimen Schlüssel. Selbst ein kompromittierter Server kann dein Geld daher nicht ausgeben.

Nur abgeschirmte Zahlungen, einschließlich Sapling, Orchard und Unified Addresses. Es gibt keine transparente Ausweichmöglichkeit. Plane also nicht damit.

Für die Installation brauchst du den btcpay-zcash-Docker-Fork auf dem feat/zec-Branch sowie einen aus einer Wallet wie Zkool oder Zingo exportierten Viewing Key. Standardmäßig kommuniziert die Software mit einem entfernten lightwalletd. Du kannst Zebra und lightwalletd aber auch selbst ausführen.

Eine Einschränkung solltest du kennen: Das Plugin nutzt eine einzige Zcash-Wallet für alle Shops einer Instanz. Führe es daher nicht auf einem gemeinsam genutzten Server aus. An Wallets pro Shop wird gearbeitet.

Die Software selbst ist kostenlos. Du zahlst Zcash-Netzwerkgebühren und deine Hostingkosten.

**Zuletzt geprüft:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Ein kostenloser, selbst gehosteter Zcash payment-Zahlungsabwickler für Onlinehändler, als Docker-Container ausgeführt oder als Rust-Crate eingebunden.*

Ein kostenloser Open-Source-Zahlungsabwickler (MIT) von Andrew Arnott, der ihn bereits für echte Zahlungen in seiner eigenen App einsetzt.

Er verwahrt ausschließlich einen Incoming Viewing Key (einen UIVK). Damit kann er eingehende Zahlungen sehen, aber nicht ausgeben. Selbst ein kompromittierter Server kann dein Guthaben also nicht bewegen. Der Schlüssel bleibt auf deinem eigenen Server, sodass auch kein Unternehmen deine Zahlungen sehen kann.

Jeder Checkout erhält eine neue Unified Address mit Sapling- und Orchard-Empfängern und ohne transparenten Empfänger. Zahlungen gehen direkt an deine eigene Wallet.

Es gibt keine Gebühr, kein Konto und keine Nutzungslimits. Du zahlst Zcash-Netzwerkgebühren und deine Hostingkosten.

Nur selbst gehostet verfügbar: als Docker-Container oder als Rust-Crate in einer App, die du bereits ausführst. Die Blockchain-Daten liest der Dienst von einem lightwalletd-Server deiner Wahl. Du brauchst also keinen vollständigen Knoten.

Die Einrichtung erfordert Code, kein Plugin. Deine Website fordert beim Checkout beim Dienst eine Zahlungsadresse und einen QR-Code an. Der Dienst benachrichtigt deine Website über signierte Webhooks, sobald das Geld eingeht. Es gibt einen npm-Client für JavaScript- und TypeScript-Backends sowie einen Open-Source-[Demo-Shop](https://github.com/nerdcash/zcash-payment-demo-store), den du als Vorlage verwenden kannst. Es gibt kein Shopify- oder WooCommerce-Plugin. Du brauchst also Zugriff auf den Code deiner Website oder einen Entwickler, der ihn hat.

Das solltest du abwägen: Das Projekt ist neu. Das Repository wurde im Juni 2026 gestartet, der npm-Client hat die Version 0.1, es gibt noch keine markierten Releases und kein veröffentlichtes Sicherheitsaudit. Die API hat keine eigene Anmeldung. Halte sie daher in einem privaten Netzwerk und öffne sie niemals für das Internet. Wie bei jeder abgeschirmten Zahlung muss der Käufer für eine Rückerstattung eine Adresse angeben.

**Zuletzt geprüft:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo ist eine elektronische Zahlungsplattform, über die Zahlungen direkt von deinen Kunden an dich gehen, ohne Beteiligung Dritter.*

Ein Kassensystem, das du in einem Browser ausführst und mit dem ein Laptop, Tablet oder Smartphone zur Kasse wird. Es gibt auch ein WooCommerce-Plugin und eine REST API. Entwickelt wurde es von Vergara Technologies und finanziert von Zcash Community Grants, einschließlich des Wechsels von zcashd zu Zebra.

Das Geld geht direkt vom Kunden an deine Wallet, ohne Zwischenstation.

Abgeschirmte Zahlungen mit Sapling und Orchard über Unified Addresses. Außerdem folgt der Dienst ZIP 321. Keine aktuelle Quelle besagt, dass transparente Adressen unterstützt werden. Daher behauptet diese Seite das nicht mehr.

Du kannst den Dienst praktisch nicht selbst hosten. ZGo betreibt die Zcash-Infrastruktur für dich und veröffentlicht keine Anleitung zur Bereitstellung. Der Quellcode ist auf dem Git-Server des Betreuers öffentlich verfügbar. Die GitLab-Kopie, auf die die meisten stoßen, ist allerdings ein veralteter Spiegel von 2022.

Kostenlos ist der Dienst ebenfalls nicht. ZGo verkauft vorausbezahlte Sitzungen und für WooCommerce ist eine Pro-Sitzung erforderlich. Die Preisseite ist derzeit jedoch nicht erreichbar, daher wird hier kein Betrag genannt.

**Zuletzt geprüft:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa ist ein Zahlungsnetzwerk, über das Kunden digitale Vermögenswerte, einschließlich Zcash, an Verkaufsstellen aus einer selbstverwalteten Wallet ausgeben können.*

Flexa ist kein Checkout-Gateway und daher kein Ersatz für die anderen Optionen hier. Der Kunde öffnet eine Flexa-fähige Wallet wie Zodl, zeigt einen einmaligen Code vor und das Geschäft scannt ihn. Es gibt weder eine ZEC-Rechnung noch ein E-Commerce-Plugin.

Der Kunde behält seine Coins bis zum Zahlungszeitpunkt. Als Händler erhältst du niemals ZEC. Flexa rechnet mit dir in der Währung deiner Wahl ab. Die Krypto-Seite wird also von dort abgewickelt.

Die eigene Ankündigung von Flexa beschreibt die Zcash-Integration als Bezahlung mit abgeschirmtem ZEC. Welchen Adresstyp Flexa als Empfänger verwendet, ist nirgends veröffentlicht.

Die Gebühr beträgt 1 % pro Zahlung. Umrechnung und Verwahrung sind ohne Aufpreis enthalten.

Der Dienst ist in den Vereinigten Staaten sowie seit Juli 2026 in 37 SEPA-Ländern und -Gebieten verfügbar. Ob ZEC insbesondere in Europa ausgegeben werden kann, ist nicht angegeben.

**Zuletzt geprüft:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments ist ein Krypto-Zahlungs-Gateway, mit dem Händler einfach Zcash payments und Spenden annehmen können.*

Keine Unterstützung für abgeschirmte Zahlungen. Laut Dokumentation musst du für Zcash eine transparente Adresse angeben. ZEC ist die einzige Coin, die auf diese Weise ausdrücklich erwähnt wird. Jede Zahlung, die du erhältst, ist auf der Blockchain öffentlich.

Standardmäßig nicht verwahrend. Laut FAQ verwahren sie keine Guthaben und halten niemals private Schlüssel. Es gibt ein optionales Verwahrungsguthaben. Prüfe daher deine Kontoeinstellungen, wenn du sicher sein musst.

Die Gebühr beträgt 0,5 % für eine direkte Zahlung oder 1 % bei Zahlungen mit mehreren Währungen, festem Wechselkurs oder der Option „Gebühr vom Nutzer bezahlt“. Netzwerkgebühren kommen hinzu.

Weltweit verfügbar, außer dort, wo es gesetzlich verboten ist. Um mit der Annahme von Kryptowährungen zu beginnen, brauchst du kein KYC. KYC ist nur für Auszahlungen in Fiatwährungen nötig.

**Zuletzt geprüft:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio ist ein Gateway für Kryptowährungszahlungen, das Unterstützung für Zcash aufgelistet hat. Die Zahlungsabwicklung ist derzeit ausgesetzt. Siehe den datierten Hinweis oben.*

> **Zahlungen ausgesetzt — geprüft am 12. November 2026.** Auf der Plisio-[Homepage](https://plisio.net/) steht, dass ein- und ausgehende Zahlungen während laufender Wiederherstellungsarbeiten vorübergehend ausgesetzt sind. Frage beim Anbieter nach, bevor du Geld sendest. Die Zcash-spezifische Seite gibt derzeit einen 404-Fehler zurück. Das belegt nicht, dass ZEC delistet wurde. Die Gebühren-, Verwahrungs- und Adressunterstützungsdetails weiter unten wurden zuletzt am 29. Juli 2026 geprüft und nicht erneut verifiziert.

Gehe davon aus, dass der Dienst verwahrend ist. Das Marketing von Plisio nennt ihn nicht verwahrend. Die eigenen Hilfeseiten beschreiben jedoch Guthaben, die auf der Plattform gehalten werden, Cold Storage und ein Auszahlungsverfahren. Die Behauptung, der Dienst sei nicht verwahrend, ließ sich nicht bestätigen.

Plisio gibt nie an, welche Zcash-Adresstypen verwendet werden. Gehe daher von transparenten Adressen aus, bis jemand etwas anderes bestätigt.

Die Wallet ist kostenlos. Gateway und API kosten 0,5 %, White Label kostet 1,5 %. White Label ist ein Rebranding des gehosteten Dienstes, kein Selbsthosting.

Für den Zahlungsempfang brauchst du kein KYC. Eine Liste eingeschränkter Länder ist nicht veröffentlicht.

**Zuletzt geprüft:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay ist eine Zahlungsplattform für Kryptowährungen, die Zcash payments unterstützt.*

Binance weist ZEC ab, die von abgeschirmten Adressen gesendet werden. Wegen dieser Ablehnung wurden TEX-Adressen geschaffen.

Der Dienst ist vollständig verwahrend. Zahlungen werden Off-Chain zwischen Binance-Pay-Wallets verschoben und du brauchst ein verifiziertes Binance-Konto.

Überweisungen von Wallet zu Wallet sind kostenlos. Auszahlungen an Händler kosten 0,8 %, höchstens jedoch 5 USD. Händler in Mini Programs zahlen 1 %.

Prüfe die Verfügbarkeit an deinem Standort, bevor du dich darauf verlässt. Binance Pay wird in einigen Ländern und Branchen nicht angeboten. ZEC wurde Nutzern in Frankreich, Spanien, Italien und Polen seit 2023 nicht mehr angeboten. Außerdem kam es unter MiCA zu Unterbrechungen des Dienstes im EWR.

**Zuletzt geprüft:** 2026-07-29

## Nimmt ZEC nicht mehr an

Beide waren zuvor hier aufgeführt. Die aktuelle Währungsliste jedes Anbieters wurde am 29. Juli 2026 geprüft. Zcash ist bei beiden verschwunden.

**CoinPayments** führt ZEC weder in der v2-Coin-Liste noch in der Legacy-Liste oder der API für aktuelle Währungen auf. Außerdem leitet der Zcash-Artikel jetzt auf die Homepage weiter.

**CoinGate** führt ZEC weder auf der Seite mit den unterstützten Währungen noch in der öffentlichen API auf. Eine Delistung wurde nicht angekündigt. Grund und Zeitpunkt sind daher unbekannt.

Falls einer der beiden Anbieter Zcash wieder aufnimmt, füge ihn mit einem aktuellen Prüfdatum erneut hinzu.

## Diese Seite aktuell halten

Die Unterstützung für Privacy Coins ändert sich laufend. Wie genau diese Seite ist, hängt also davon ab, wann sie zuletzt geprüft wurde. Bei einer Überprüfung:

1. Prüfe die eigene Währungsliste oder API des Anbieters. Drittanbieterlisten waren bei beiden oben entfernten Zahlungsabwicklern veraltet.
2. Prüfe, welche Zcash-Adresstypen unterstützt werden. „Unterstützt Zcash“ bedeutet meist, dass nur transparente Adressen unterstützt werden.
3. Aktualisiere das Prüfdatum in der Tabelle und im Abschnitt des jeweiligen Anbieters.
