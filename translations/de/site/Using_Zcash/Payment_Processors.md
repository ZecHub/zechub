<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Zcash Payment-Zahlungsabwickler

Acht Möglichkeiten, ZEC als Händler zu akzeptieren, direkt miteinander verglichen. Jede wurde anhand der eigenen Website und API des Anbieters geprüft, zuletzt am **29. Juli 2026**. Die Unterstützung für Privacy Coins ändert sich häufig. Prüfe daher vor der Integration die Website des Anbieters.

## Welche Option solltest du wählen?

Für möglichst viel Privatsphäre und Kontrolle verwende **BTCPay Server**, einen selbst gehosteten **CipherPay** oder **Zcash Payment Service**, wenn du deiner Website etwas Code hinzufügen kannst. Bei allen drei werden abgeschirmte Zahlungen unterstützt, sie sind Open Source und verwahren keine Gelder für dich.

Für Zahlungen im Geschäft statt online verwende **Flexa**.

Wenn du ein gehostetes Gateway möchtest und transparente Zahlungen akzeptabel sind, verwende **NOWPayments**. **Plisio** hat Zahlungen ausgesetzt (siehe den datierten Hinweis im entsprechenden Abschnitt weiter unten). Wähle es daher vorerst nicht.

Ein wichtiger Vorbehalt: Ein Zahlungsabwickler, der nur transparente Zahlungen unterstützt, veröffentlicht jeden Zahlungsbetrag und jede Adresse auf der Blockchain. Und bei jedem gehosteten, nicht verwahrenden Zahlungsabwickler gibst du deinen Viewing Key weiter. Das Unternehmen kann dadurch deine Zahlungen sehen, auch wenn es sie nicht ausgeben kann. Nur beim Selbstbetrieb lässt sich das vermeiden.

**ZGo-Diensthinweis, 29. Juli 2026.** Das ZGo-Backend unter api.zgo.cash gab während der Prüfung dieser Seite bei jedem Endpunkt den HTTP-Status 503 zurück. Das Projekt ist nicht aufgegeben, und der Maintainer war diesen Monat in der Community aktiv. Prüfe aber, ob der Dienst läuft, bevor du dich darauf verlässt.

## Optionen vergleichen

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Karten lesen

- **Verwahrung** gibt an, ob der Zahlungsabwickler deine ZEC verwahrt. Bei nicht verwahrenden Diensten gehen sie an eine Wallet, die du kontrollierst.
- **Abgeschirmte ZEC** gibt an, ob Zahlungen in den abgeschirmten Pool eingehen können. „Nur transparent“ bedeutet, dass Betrag und Adressen auf der Blockchain öffentlich sind.
- **Selbstbetrieb** gibt an, ob du die Software selbst ohne zwischengeschaltetes Unternehmen betreiben kannst.
- **Händlergebühr** beinhaltet keine Zcash-Netzwerkgebühren. Diese werden in jedem Fall von jemandem bezahlt.

Wenn ein Anbieter etwas nicht veröffentlicht, steht im Eintrag „nicht angegeben“ oder „nicht dokumentiert“, statt dass wir Vermutungen anstellen. Das bedeutet nicht dasselbe wie „nein“.

## [CipherPay](https://www.cipherpay.app)

*Zcash in wenigen Minuten akzeptieren, nicht verwahrend, keine Käuferdaten, keine Zwischenstelle.*

Du gibst CipherPay einen Nur-Lese-Schlüssel. So gehen Zahlungen direkt an deine eigene Wallet, und der Dienst verwahrt niemals Gelder. Für jede Rechnung wird eine neue Adresse verwendet.

Nur Orchard. Es gibt keine Unterstützung für Sapling oder transparente Zahlungen, obwohl in der README des Repositorys Sapling erwähnt wird.

Die Gebühr beträgt 1 % pro Zahlung und entfällt vollständig, wenn du den Dienst selbst betreibst. Alles ist Open Source, als Rust-Binärdatei mit SQLite oder als Docker-Image. Es gibt keine KYC-Prüfung, und Käufer benötigen kein Konto.

Zu den Integrationen gehören Shopify, WooCommerce, eine REST-API, gehosteter Checkout, Zahlungslinks und QR-Codes für Zahlungen vor Ort.

Zwei Punkte solltest du abwägen. Der Dienst wurde im Februar 2026 gestartet und es gibt kein veröffentlichtes Sicherheitsaudit. Beim gehosteten Tarif verwahrt der Betreiber außerdem deinen Viewing Key und kann daher deine Zahlungen sehen. Beim Selbstbetrieb entfällt das. Abgeschirmte Zahlungen sind zudem endgültig. Für eine Rückerstattung muss der Käufer dir daher eine Adresse mitteilen.

**Zuletzt geprüft:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server ist ein Open-Source-Zahlungsabwickler für Kryptowährungen, den du selbst betreibst.*

Die stärkste Option in Sachen Verwahrung. Das Backend seiner Wallet ist nur zum Lesen eingerichtet und verwahrt weder Seed noch geheimen Schlüssel. Selbst ein kompromittierter Server kann dein Geld daher nicht ausgeben.

Nur abgeschirmte Zahlungen, und zwar über Sapling, Orchard und Unified Addresses. Es gibt keine transparente Alternative. Plane daher nicht damit.

Für die Installation benötigst du den btcpay-zcash-Docker-Fork im Branch feat/zec sowie einen aus einer Wallet wie Zkool oder Zingo exportierten Viewing Key. Standardmäßig stellt die Software eine Verbindung zu einem entfernten lightwalletd her. Alternativ kannst du Zebra und lightwalletd selbst betreiben.

Eine Einschränkung solltest du kennen: Das Plugin verwendet für jeden Shop einer Instanz dieselbe Zcash-Wallet. Betreibe es daher nicht auf einem gemeinsam genutzten Server. Wallets pro Shop sind in Arbeit.

Für die Software selbst fällt keine Gebühr an. Du zahlst lediglich Zcash-Netzwerkgebühren und deine Hostingkosten.

**Zuletzt geprüft:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Ein kostenloser, selbst gehosteter Zcash payment-Zahlungsabwickler für Onlinehändler, der als Docker-Container oder als Rust-Crate in eine Anwendung eingebettet werden kann.*

Ein kostenloser Open-Source- (MIT) Zahlungsabwickler von Andrew Arnott, der ihn bereits für echte Zahlungen in seiner eigenen App einsetzt.

Der Dienst verwahrt ausschließlich einen eingehenden Viewing Key (einen UIVK). Damit kann er eingehende Zahlungen sehen, aber nicht ausgeben. Selbst ein kompromittierter Server kann dein Geld daher nicht bewegen. Der Schlüssel bleibt auf deinem eigenen Server. So kann auch kein Unternehmen deine Zahlungen sehen.

Jeder Bezahlvorgang erhält eine neue Unified Address mit Sapling- und Orchard-Empfängern, aber ohne transparenten Empfänger. Zahlungen gehen direkt an deine eigene Wallet.

Es gibt keine Gebühr, kein Konto und keine Nutzungsgrenze. Du zahlst Zcash-Netzwerkgebühren und deine Hostingkosten.

Der Dienst kann nur selbst gehostet werden: als einzelner Docker-Container oder als Rust-Crate in einer Anwendung, die du bereits betreibst. Er liest die Blockchain von einem lightwalletd-Server deiner Wahl aus. Du brauchst daher keinen vollständigen Knoten.

Die Einrichtung erfordert Code statt eines Plugins. Beim Checkout fordert deine Website beim Dienst eine Zahlungsadresse und einen QR-Code an. Sobald das Geld eingeht, benachrichtigt der Dienst deine Website über signierte Webhooks. Es gibt einen npm-Client für JavaScript- und TypeScript-Backends sowie einen Open-Source-[-](https://github.com/nerdcash/zcash-payment-demo-store)-Demoladen, von dem du eine Kopie erstellen kannst. Es gibt kein Shopify- oder WooCommerce-Plugin. Du musst daher den Code deiner Website kontrollieren oder mit einer Entwicklerin oder einem Entwickler zusammenarbeiten, die oder der darauf zugreifen kann.

Das solltest du abwägen: Der Dienst ist neu. Das Repository wurde im Juni 2026 gestartet, der npm-Client hat die Version 0.1, es gibt noch keine getaggten Releases und kein veröffentlichtes Sicherheitsaudit. Die API hat keine eigene Anmeldung. Betreibe sie daher in einem privaten Netzwerk und öffne sie niemals für das Internet. Wie bei jeder abgeschirmten Zahlung muss der Käufer dir für eine Rückerstattung eine Adresse mitteilen.

**Zuletzt geprüft:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo ist eine elektronische Zahlungsplattform, über die Zahlungen direkt vom Kunden an dich gehen, ohne Beteiligung Dritter.*

Ein Kassensystem, das du in einem Browser betreibst. So wird ein Laptop, Tablet oder Smartphone zur Kasse. Es gibt außerdem ein WooCommerce-Plugin und eine REST-API. Entwickelt wurde der Dienst von Vergara Technologies und finanziert von Zcash Community Grants, unter anderem für den Wechsel von zcashd zu Zebra.

Das Geld geht direkt vom Kunden an deine Wallet, ohne Zwischenstelle.

Abgeschirmte Zahlungen über Sapling und Orchard mittels Unified Addresses; der Dienst entspricht außerdem ZIP 321. In keiner aktuellen Quelle steht, dass transparente Adressen unterstützt werden. Daher wird das auf dieser Seite nicht länger behauptet.

Du kannst den Dienst nicht wirklich selbst hosten. ZGo betreibt die Zcash-Infrastruktur für dich und veröffentlicht keine Bereitstellungsanleitung. Der Quellcode ist auf dem eigenen Git-Server des Maintainers öffentlich zugänglich. Die GitLab-Kopie, auf die die meisten stoßen, ist allerdings ein veralteter Spiegel von 2022.

Der Dienst ist auch nicht kostenlos. ZGo verkauft vorausbezahlte Sitzungen. Für WooCommerce wird eine Pro-Sitzung benötigt. Die Preisseite ist derzeit jedoch nicht erreichbar, daher wird hier kein Preis genannt.

**Zuletzt geprüft:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa ist ein Zahlungsnetzwerk, über das Kunden digitale Vermögenswerte, darunter Zcash, an Verkaufsstellen mit einer selbstverwalteten Wallet ausgeben können.*

Flexa ist kein Checkout-Gateway und daher kein Ersatz für die anderen hier aufgeführten Dienste. Der Kunde öffnet eine Wallet mit Flexa-Unterstützung, etwa Zodl, zeigt einen einmaligen Code vor und das Geschäft scannt ihn. Es gibt keine ZEC-Rechnung und kein E-Commerce-Plugin.

Der Kunde behält seine Coins bis zum Zeitpunkt der Zahlung selbst. Als Händler erhältst du niemals ZEC. Flexa rechnet mit dir in der von dir gewählten Währung ab. Die Krypto-Zahlungsseite wird also von diesem Dienst abgewickelt.

In der eigenen Ankündigung von Flexa wird die Zcash-Integration als Möglichkeit beschrieben, mit abgeschirmtem ZEC zu bezahlen. Welche Adresstypen Flexa empfängt, ist nirgends veröffentlicht.

Die Gebühr beträgt 1 % pro Zahlung. Umrechnung und Verwahrung sind darin ohne Aufpreis enthalten.

Der Dienst ist in den USA sowie seit Juli 2026 in 37 SEPA-Ländern und -Gebieten verfügbar. Ob insbesondere ZEC in Europa ausgegeben werden kann, ist nicht angegeben.

**Zuletzt geprüft:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments ist ein Krypto-Zahlungsgateway, mit dem Händler einfach Zcash payments und Spenden annehmen können.*

Keine Unterstützung für abgeschirmte Zahlungen. Laut Dokumentation musst du für Zcash eine transparente Adresse festlegen. ZEC ist die einzige Coin, die dort ausdrücklich auf diese Weise genannt wird. Jede Zahlung, die du erhältst, ist auf der Blockchain öffentlich.

Standardmäßig nicht verwahrend. Laut FAQ verwahren sie keine Gelder und halten niemals private Schlüssel. Es gibt optional ein Verwahrungsguthaben. Prüfe daher deine Kontoeinstellungen, wenn du sicher sein möchtest.

Die Gebühr beträgt 0,5 % für eine einfache Zahlung oder 1 % für Zahlungen mit mehreren Währungen, festem Wechselkurs oder der Option „Gebühr vom Nutzer bezahlt“. Netzwerkgebühren kommen hinzu.

Der Dienst ist weltweit verfügbar, außer dort, wo das Gesetz es verbietet. Für den Empfang von Kryptowährungen brauchst du keine KYC-Prüfung, sondern erst für die Auszahlung in Fiatwährungen.

**Zuletzt geprüft:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio ist ein Zahlungsgateway für Kryptowährungen, das Zcash-Unterstützung aufgeführt hat. Die Zahlungsabwicklung ist derzeit ausgesetzt; siehe den datierten Hinweis oben.*

> **Zahlungen ausgesetzt — geprüft am 12. November 2026.** Auf der Plisio-[](https://plisio.net/)-Startseite steht, dass eingehende und ausgehende Zahlungen vorübergehend ausgesetzt sind, während an ihrer Wiederherstellung gearbeitet wird. Erkundige dich beim Anbieter, bevor du Geld sendest. Die Seite zu Zcash gibt derzeit den Status 404 zurück. Das belegt nicht, dass ZEC von der Liste genommen wurde. Die folgenden Angaben zu Gebühren, Verwahrung und unterstützten Adresstypen wurden zuletzt am 29. Juli 2026 geprüft und nicht erneut verifiziert.

Gehe davon aus, dass der Dienst verwahrend ist. Im Marketing von Plisio wird er als nicht verwahrend bezeichnet. Auf den eigenen Hilfeseiten ist jedoch von Guthaben auf der Plattform, Cold Storage und einem Auszahlungsprozess die Rede. Die Behauptung, der Dienst sei nicht verwahrend, ließ sich nicht bestätigen.

Plisio gibt nie an, welche Zcash-Adresstypen verwendet werden. Gehe daher von transparenten Adressen aus, solange nichts anderes bestätigt wurde.

Die Wallet ist kostenlos, Gateway und API kosten 0,5 % und White Label kostet 1,5 %. White Label ist eine Umbenennung des gehosteten Dienstes, kein Selbstbetrieb.

Für den Empfang von Zahlungen ist keine KYC-Prüfung erforderlich. Eine Liste eingeschränkter Länder wird nicht veröffentlicht.

**Zuletzt geprüft:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay ist eine Zahlungsplattform für Kryptowährungen, die Zcash payments unterstützt.*

Binance weist ZEC-Zahlungen von abgeschirmten Adressen zurück. Dieser Grund führte zur Entwicklung von TEX-Adressen.

Der Dienst verwahrt alle Gelder. Zahlungen werden Off-Chain zwischen Binance-Pay-Wallets verschoben. Du brauchst ein verifiziertes Binance-Konto.

Überweisungen zwischen Wallets sind kostenlos. Auszahlungen an Händler kosten 0,8 %, höchstens jedoch 5 USD. Für Händler in Mini Programs beträgt die Gebühr 1 %.

Prüfe die Verfügbarkeit an deinem Standort, bevor du dich darauf verlässt. Binance Pay wird in einigen Ländern und Branchen nicht angeboten. ZEC wurde 2023 für Nutzer in Frankreich, Spanien, Italien und Polen von der Liste genommen. Außerdem kam es unter MiCA zu Dienstunterbrechungen im EWR.

**Zuletzt geprüft:** 2026-07-29

## ZEC wird nicht mehr akzeptiert

Beide Dienste wurden zuvor hier aufgeführt. Die aktuellen Währungslisten beider Anbieter wurden am 29. Juli 2026 geprüft. Zcash ist bei beiden verschwunden.

**CoinPayments** führt ZEC weder in der v2-Coin-Liste noch in der Legacy-Liste oder der Live-Währungs-API auf. Außerdem leitet der Zcash-Artikel inzwischen auf die Startseite weiter.

**CoinGate** führt ZEC weder auf der Seite mit den unterstützten Währungen noch in der öffentlichen API auf. Eine Abkündigung wurde nicht angekündigt. Grund und Zeitpunkt sind daher unbekannt.

Falls einer der Dienste Zcash wieder aufnimmt, füge ihn mit einem neuen Prüfdatum wieder hinzu.

## Diese Seite aktuell halten

Die Unterstützung für Privacy Coins ändert sich laufend. Die Angaben auf dieser Seite sind daher nur so aktuell wie die letzte Prüfung. Bei einer Überprüfung:

1. Prüfe die Währungsliste oder API des Anbieters. Die Listen Dritter waren für beide oben entfernten Zahlungsabwickler veraltet.
2. Prüfe, welche Zcash-Adresstypen unterstützt werden. „Unterstützt Zcash“ bedeutet in der Regel, dass nur transparente Adressen unterstützt werden.
3. Aktualisiere das Prüfdatum in der Tabelle und im Abschnitt des jeweiligen Anbieters.
