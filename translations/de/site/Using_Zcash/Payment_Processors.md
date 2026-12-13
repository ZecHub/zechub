<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Zcash Payment-Zahlungsabwickler

Acht Möglichkeiten, als Händler ZEC zu akzeptieren, direkt miteinander verglichen. Jede wurde am **29. Juli 2026** anhand der Website und API des jeweiligen Anbieters geprüft. Die Unterstützung für Privacy Coins ändert sich häufig. Prüfe daher vor der Integration die Website des Anbieters.

## Welche Option ist die richtige?

Für möglichst viel Privatsphäre und Kontrolle verwende **BTCPay Server**, einen selbst gehosteten **CipherPay** oder **Zcash Payment Service**, wenn du etwas Code zu deiner Website hinzufügen kannst. Alle drei sind Shielded, quelloffen und verwahren keine Gelder für dich.

Wenn du Zahlungen in einem Geschäft statt online entgegennehmen möchtest, verwende **Flexa**.

Für ein gehostetes Gateway, bei dem transparente Zahlungen akzeptabel sind, verwende **NOWPayments**. **Plisio** hat Zahlungen ausgesetzt (siehe den datierten Hinweis im entsprechenden Abschnitt weiter unten). Wähle es daher vorerst nicht.

Ein wichtiger Vorbehalt: Ein Zahlungsabwickler, der nur transparente Zahlungen unterstützt, veröffentlicht jeden Zahlungsbetrag und jede Adresse auf der Blockchain. Bei jedem gehosteten, nicht verwahrenden Zahlungsabwickler gibst du außerdem deinen Viewing Key weiter. Das Unternehmen kann dadurch deine Zahlungen sehen, auch wenn es sie nicht ausgeben kann. Nur durch Selbsthosting lässt sich das vermeiden.

**ZGo-Dienstwarnung, 29. Juli 2026.** Das ZGo-Backend unter api.zgo.cash lieferte während der Prüfung dieser Seite bei jedem Endpunkt HTTP 503 zurück. Das Projekt ist nicht aufgegeben, und sein Maintainer war diesen Monat in der Community aktiv. Prüfe dennoch, ob der Dienst läuft, bevor du dich darauf verlässt.

## Optionen vergleichen

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### So sind die Karten zu lesen

- **Verwahrung** gibt an, ob der Zahlungsabwickler deine ZEC verwahrt. Nicht verwahrend bedeutet, dass sie in eine von dir kontrollierte Wallet gelangt.
- **Shielded ZEC** gibt an, ob du Zahlungen in den Shielded-Pool erhalten kannst. „Nur transparent“ bedeutet, dass Betrag und Adressen auf der Blockchain öffentlich sind.
- **Selbsthosting** gibt an, ob du die Software selbst ohne zwischengeschaltetes Unternehmen betreiben kannst.
- **Händlergebühr** beinhaltet keine Zcash-Netzwerkgebühren, die in jedem Fall jemand bezahlt.

Wenn ein Anbieter etwas nicht veröffentlicht, steht im Eintrag „nicht angegeben“ oder „nicht dokumentiert“, statt dass wir raten. Das ist nicht dasselbe wie „nein“.

## [CipherPay](https://www.cipherpay.app)

*Nimm Zcash in wenigen Minuten an, nicht verwahrend, keine Käuferdaten, kein Mittelsmann.*

Du gibst CipherPay einen Nur-Lese-Schlüssel. Zahlungen gehen direkt an deine eigene Wallet, und der Dienst verwahrt niemals Gelder. Für jede Rechnung wird eine neue Adresse verwendet.

Nur Orchard. Es gibt keine Unterstützung für Sapling oder transparente Zahlungen, obwohl die README des Repositorys Sapling erwähnt.

Die Gebühr beträgt 1 % pro Zahlung und entfällt vollständig, wenn du den Dienst selbst betreibst. Das Ganze ist quelloffen: als Rust-Binärdatei mit SQLite oder als Docker-Image. Es gibt keine KYC-Pflicht, und Käufer benötigen kein Konto.

Die Integrationen umfassen Shopify, WooCommerce, eine REST-API, gehosteten Checkout, Zahlungslinks und QR-Codes für Zahlungen vor Ort.

Zwei Punkte solltest du abwägen. Der Dienst startete im Februar 2026 und es gibt kein veröffentlichtes Sicherheitsaudit. Beim gehosteten Tarif verwahrt der Betreiber außerdem deinen Viewing Key und kann deine Zahlungen daher sehen. Selbsthosting verhindert das. Shielded-Zahlungen sind außerdem endgültig. Für eine Rückerstattung muss der Käufer dir daher eine Adresse geben.

**Zuletzt verifiziert:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server ist ein quelloffener, selbst gehosteter Zahlungsabwickler für Kryptowährungen.*

Die sicherste Option in Sachen Verwahrung. Das Wallet-Backend ist Nur-Lese-fähig und enthält weder Seed noch geheimen Schlüssel. Selbst bei einem kompromittierten Server kann also niemand dein Geld ausgeben.

Nur Shielded; unterstützt werden Sapling, Orchard und Unified Addresses. Es gibt keine Ausweichmöglichkeit für transparente Zahlungen. Plane also nicht damit.

Für die Installation benötigst du den btcpay-zcash-Docker-Fork auf dem Branch feat/zec sowie einen Viewing Key, der aus einer Wallet wie Zkool oder Zingo exportiert wurde. Standardmäßig kommuniziert die Software mit einem entfernten lightwalletd. Du kannst Zebra und lightwalletd aber auch selbst betreiben.

Eine Einschränkung solltest du kennen: Das Plugin verwendet für jeden Shop einer Instanz dieselbe Zcash-Wallet. Betreibe es daher nicht auf einem gemeinsam genutzten Server. Wallets pro Shop sind in Arbeit.

Die Software selbst ist kostenlos. Du zahlst nur Zcash-Netzwerkgebühren und die Kosten für dein Hosting.

**Zuletzt verifiziert:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Ein kostenloser, selbst gehosteter Zcash payment-Zahlungsabwickler für Onlinehändler, der als Docker-Container läuft oder als Rust-Crate eingebunden wird.*

Ein kostenloser, quelloffener (MIT) Zahlungsabwickler von Andrew Arnott, der ihn bereits für echte Zahlungen in seiner eigenen App nutzt.

Er verwahrt ausschließlich einen eingehenden Viewing Key (einen UIVK). Damit kann er eingehende Zahlungen sehen, aber nicht ausgeben. Selbst bei einem kompromittierten Server kann niemand deine Gelder bewegen. Der Schlüssel bleibt auf deinem eigenen Server, sodass auch kein Unternehmen deine Zahlungen sieht.

Für jeden Checkout wird eine neue Unified Address mit Sapling- und Orchard-Empfängern erstellt, aber ohne transparenten Empfänger. Zahlungen gehen direkt an deine eigene Wallet.

Es gibt keine Gebühr, kein Konto und keine nutzungsabhängigen Kosten. Du zahlst Zcash-Netzwerkgebühren und deine Hostingkosten.

Der Dienst kann nur selbst gehostet werden: als einzelner Docker-Container oder als Rust-Crate innerhalb einer App, die du bereits betreibst. Er liest die Blockchain von einem lightwalletd-Server deiner Wahl. Du benötigst daher keinen vollständigen Knoten.

Die Einrichtung erfordert Code statt eines Plugins. Deine Website fordert beim Checkout beim Dienst eine Zahlungsadresse und einen QR-Code an. Sobald das Geld eingeht, benachrichtigt der Dienst deine Website über signierte Webhooks. Es gibt einen npm-Client für JavaScript- und TypeScript-Backends sowie einen quelloffenen [Beispielshop](https://github.com/nerdcash/zcash-payment-demo-store) zum Kopieren. Es gibt kein Shopify- oder WooCommerce-Plugin. Du musst also den Code deiner Website kontrollieren oder einen Entwickler haben, der das kann.

Was du abwägen solltest: Der Dienst ist neu. Das Repository wurde im Juni 2026 gestartet, der npm-Client hat Version 0.1, es gibt noch keine markierten Releases und kein veröffentlichtes Sicherheitsaudit. Die API hat keine eigene Anmeldung. Halte sie daher in einem privaten Netzwerk und öffne sie niemals für das Internet. Wie bei jeder Shielded-Zahlung muss der Käufer dir für eine Rückerstattung eine Adresse geben.

**Zuletzt verifiziert:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo ist eine elektronische Zahlungsplattform, über die Zahlungen ohne Beteiligung Dritter direkt vom Kunden an dich gehen.*

Ein Kassensystem, das im Browser läuft und einen Laptop, ein Tablet oder ein Telefon zur Kasse macht. Es gibt auch ein WooCommerce-Plugin und eine REST-API. Entwickelt wurde es von Vergara Technologies und finanziert von Zcash Community Grants, auch für den Wechsel von zcashd zu Zebra.

Das Geld geht direkt vom Kunden an deine Wallet, ohne Zwischenstation.

Shielded. Unterstützt werden Sapling und Orchard über Unified Addresses; der Dienst folgt ZIP 321. Keine aktuelle Quelle besagt, dass transparente Adressen unterstützt werden. Daher behauptet diese Seite das nicht mehr.

Du kannst den Dienst nicht wirklich selbst hosten. ZGo betreibt die Zcash-Infrastruktur für dich und veröffentlicht keine Bereitstellungsanleitung. Der Quellcode ist auf dem Git-Server des Maintainers öffentlich zugänglich. Die GitLab-Kopie, die man üblicherweise findet, ist allerdings ein veralteter Mirror von 2022.

Der Dienst ist auch nicht kostenlos. ZGo verkauft vorausbezahlte Sitzungen und für WooCommerce ist eine Pro-Sitzung erforderlich. Die Preisseite ist derzeit jedoch nicht erreichbar, daher wird hier kein Betrag genannt.

**Zuletzt verifiziert:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa ist ein Zahlungsnetzwerk, mit dem Kunden digitale Vermögenswerte, darunter Zcash, an Einzelhandelsstandorten aus einer Wallet in eigener Verwahrung ausgeben können.*

Flexa ist kein Checkout-Gateway und ersetzt daher nicht die anderen Optionen hier. Der Kunde öffnet eine Wallet mit Flexa, etwa Zodl, zeigt einen einmalig verwendbaren Code vor und das Geschäft scannt ihn. Es gibt keine ZEC-Rechnung und kein E-Commerce-Plugin.

Der Kunde behält seine Coins bis zum Bezahlen selbst. Als Händler erhältst du niemals ZEC. Flexa rechnet mit dir in der von dir gewählten Währung ab und kümmert sich damit um die Krypto-Seite.

Die eigene Ankündigung von Flexa beschreibt die Zcash-Integration als Bezahlen mit Shielded ZEC. An welchen Adresstyp Flexa die Zahlung erhält, wird nirgends veröffentlicht.

Die Gebühr beträgt 1 % pro Zahlung, einschließlich Umtausch und Verwahrung ohne zusätzliche Kosten.

Der Dienst funktioniert in den Vereinigten Staaten und seit Juli 2026 auch in 37 SEPA-Ländern und -Gebieten. Ob ZEC speziell in Europa ausgegeben werden kann, ist nicht angegeben.

**Zuletzt verifiziert:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments ist ein Krypto-Zahlungsgateway, mit dem Händler einfach Zcash payments und Spenden annehmen können.*

Keine Unterstützung für Shielded-Zahlungen. Die Dokumentation weist an, für Zcash eine transparente Adresse festzulegen. ZEC ist die einzige Coin, die dabei ausdrücklich genannt wird. Jede Zahlung, die du erhältst, ist auf der Blockchain öffentlich.

Standardmäßig nicht verwahrend. Laut FAQ speichert der Anbieter keine Gelder und verwahrt niemals private Schlüssel. Es gibt ein optionales Verwahrungsguthaben. Prüfe daher deine Kontoeinstellungen, wenn du sicher sein möchtest.

Die Gebühren betragen 0,5 % für eine einfache Zahlung oder 1 % für Zahlungen mit mehreren Währungen, festem Wechselkurs oder „Gebühr vom Nutzer bezahlt“, zuzüglich Netzwerkgebühren.

Weltweit verfügbar, außer dort, wo es gesetzlich verboten ist. Für den Beginn der Krypto-Zahlungsannahme ist keine KYC-Prüfung erforderlich, für Auszahlungen in Fiat-Währung jedoch schon.

**Zuletzt verifiziert:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio ist ein Gateway für Kryptowährungszahlungen, das Unterstützung für Zcash aufgeführt hat. Die Zahlungsabwicklung ist derzeit ausgesetzt. Siehe den datierten Hinweis oben.*

> **Zahlungen ausgesetzt — geprüft am 12. November 2026.** Die Plisio-[Startseite](https://plisio.net/) besagt, dass eingehende und ausgehende Zahlungen vorübergehend ausgesetzt sind, während die Wiederherstellung läuft. Erkundige dich beim Anbieter, bevor du Gelder sendest. Die Zcash-spezifische Seite liefert derzeit 404; daraus lässt sich nicht schließen, dass ZEC von der Liste genommen wurde. Gebühren, Verwahrung und unterstützte Adresstypen wurden zuletzt am 29. Juli 2026 geprüft und seitdem nicht erneut verifiziert.

Gehe davon aus, dass die Verwahrung erfolgt. Das Marketing von Plisio bezeichnet den Dienst als nicht verwahrend, doch die eigenen Hilfeseiten beschreiben Guthaben auf der Plattform, Cold Storage und einen Auszahlungsprozess. Die Behauptung, der Dienst sei nicht verwahrend, ließ sich nicht bestätigen.

Plisio gibt nie an, welche Adresstypen für Zcash verwendet werden. Gehe daher von transparenten Adressen aus, bis jemand etwas anderes bestätigt.

Die Wallet ist kostenlos, Gateway und API kosten 0,5 % und White Label kostet 1,5 %. White Label ist ein umbenanntes Angebot des gehosteten Dienstes, kein Selbsthosting.

Für den Empfang von Zahlungen benötigst du keine KYC-Prüfung. Eine Liste eingeschränkter Länder wird nicht veröffentlicht.

**Zuletzt verifiziert:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay ist eine Plattform für Kryptowährungszahlungen mit Unterstützung für Zcash payments.*

Binance weist ZEC zurück, wenn sie von Shielded-Adressen gesendet werden. Diese Ablehnung ist der Grund, aus dem TEX-Adressen entwickelt wurden.

Der Dienst verwahrt vollständig. Zahlungen werden off-chain zwischen Binance-Pay-Wallets übertragen, und du benötigst ein verifiziertes Binance-Konto.

Wallet-zu-Wallet-Überweisungen sind kostenlos. Händlerauszahlungen kosten 0,8 %, maximal 5 USD. Händler im Mini Program zahlen 1 %.

Prüfe die Verfügbarkeit an deinem Standort, bevor du dich darauf verlässt. Binance Pay wird in einigen Ländern und Branchen nicht angeboten, ZEC ist seit 2023 für Nutzer in Frankreich, Spanien, Italien und Polen von der Liste genommen, und der Dienst im EWR wurde durch MiCA beeinträchtigt.

**Zuletzt verifiziert:** 2026-07-29

## ZEC werden nicht mehr akzeptiert

Beide waren zuvor hier aufgeführt. Die aktuellen Währungslisten der Anbieter wurden am 29. Juli 2026 geprüft. Zcash ist bei beiden nicht mehr aufgeführt.

**CoinPayments** führt ZEC weder in der v2-Coin-Liste noch in der Legacy-Liste oder der aktuellen Währungs-API auf. Der Zcash-Artikel leitet inzwischen auf die Startseite weiter.

**CoinGate** führt ZEC weder auf der Seite mit unterstützten Währungen noch in der öffentlichen API auf. Eine Auslistung wurde nicht angekündigt. Grund und Datum sind daher unbekannt.

Wenn einer der beiden Anbieter Zcash wieder aufnimmt, füge ihn mit einem neu geprüften Datum wieder hinzu.

## Diese Seite aktuell halten

Die Unterstützung für Privacy Coins ändert sich. Diese Seite ist daher nur so zuverlässig wie ihre letzte Prüfung. Bei einer Überprüfung:

1. Prüfe die Währungsliste oder API des Anbieters. Die Listen Dritter waren für beide oben entfernten Zahlungsabwickler veraltet.
2. Prüfe, welche Zcash-Adresstypen unterstützt werden. „Unterstützt Zcash“ bedeutet üblicherweise, dass nur transparente Adressen unterstützt werden.
3. Aktualisiere das Verifizierungsdatum in der Tabelle und im Abschnitt des jeweiligen Anbieters.
