<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Zcash Payment Prozessoren

Acht Möglichkeiten, ZEC als Händler zu akzeptieren, direkt miteinander verglichen. Jede wurde am **29. Juli 2026** anhand der Website und API des Anbieters geprüft. Die Unterstützung für Privacy Coins ändert sich häufig. Bestätigen Sie daher die Angaben auf der Website des Anbieters, bevor Sie die Integration vornehmen.

## Welchen sollte man wählen?

Für größtmögliche Privatsphäre und Kontrolle verwenden Sie **BTCPay Server**, einen selbst gehosteten **CipherPay** oder **Zcash Payment Service**, wenn Sie etwas Code zu Ihrer Website hinzufügen können. Alle drei sind abgeschirmt, Open Source und verwahren keine Gelder für Sie.

Für Zahlungen im Geschäft statt online verwenden Sie **Flexa**.

Wenn Sie ein gehostetes Gateway nutzen möchten und transparente Zahlungen akzeptabel sind, verwenden Sie **NOWPayments**. **Plisio** hat Zahlungen ausgesetzt (siehe den datierten Hinweis im entsprechenden Eintrag unten). Wählen Sie es daher vorerst nicht.

Ein wichtiger Hinweis zur Wiederholung: Ein Prozessor, der nur transparente Zahlungen unterstützt, veröffentlicht jeden Zahlungsbetrag und jede Adresse auf der Blockchain. Und bei jedem gehosteten, nicht verwahrenden Prozessor geben Sie Ihren Viewing Key weiter. Das Unternehmen kann dadurch Ihre Zahlungen sehen, auch wenn es sie nicht ausgeben kann. Nur beim Selbsthosting lässt sich das vermeiden.

**ZGo Service-Warnung, 29. Juli 2026.** Das ZGo-Backend unter api.zgo.cash gab während der Prüfung dieser Seite bei jedem Endpunkt den HTTP-Status 503 zurück. Das Projekt ist nicht aufgegeben, und sein Maintainer war diesen Monat in der Community aktiv. Prüfen Sie dennoch, ob der Dienst läuft, bevor Sie sich darauf verlassen.

## Optionen im Vergleich

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### So liest man die Karten

- **Verwahrung** gibt an, ob der Prozessor Ihre ZEC verwahrt. Bei nicht verwahrenden Diensten gehen sie in eine Wallet, die Sie kontrollieren.
- **Abgeschirmte ZEC** gibt an, ob Zahlungen in den abgeschirmten Pool eingehen können. „Nur transparent“ bedeutet, dass Betrag und Adressen auf der Blockchain öffentlich sind.
- **Selbsthosting** gibt an, ob Sie die Software selbst ohne zwischengeschaltetes Unternehmen betreiben können.
- **Händlergebühr** umfasst keine Zcash-Netzwerkgebühren, die in jedem Fall jemand bezahlt.

Wenn ein Anbieter etwas nicht veröffentlicht, steht im Eintrag „nicht angegeben“ oder „nicht dokumentiert“, statt dass wir raten. Das bedeutet nicht dasselbe wie „keine“.

## [CipherPay](https://www.cipherpay.app)

*Zcash in wenigen Minuten akzeptieren, nicht verwahrend, keine Käuferdaten, kein Mittelsmann.*

Sie geben CipherPay einen Nur-Lese-Schlüssel, sodass Zahlungen direkt in Ihre eigene Wallet gehen und der Dienst niemals Gelder verwahrt. Für jede Rechnung wird eine neue Adresse verwendet.

Nur Orchard. Es gibt weder Sapling noch Unterstützung für transparente Zahlungen, obwohl die README des Repositorys Sapling erwähnt.

Die Gebühr beträgt 1 % pro Zahlung und entfällt vollständig, wenn Sie den Dienst selbst betreiben. Das Ganze ist Open Source, als Rust-Binärdatei mit SQLite oder als Docker-Image. Es gibt keine KYC-Pflicht, und Käufer benötigen kein Konto.

Zu den Integrationen gehören Shopify, WooCommerce, eine REST API, gehosteter Checkout, Zahlungslinks und QR-Codes für Zahlungen vor Ort.

Zwei Punkte sollten Sie abwägen. Der Dienst startete im Februar 2026 und es gibt kein veröffentlichtes Sicherheitsaudit. Beim gehosteten Tarif verwahrt der Betreiber außerdem Ihren Viewing Key und kann dadurch Ihre Zahlungen sehen. Beim Selbsthosting entfällt das. Abgeschirmte Zahlungen sind zudem endgültig. Für eine Rückerstattung muss der Käufer Ihnen daher eine Adresse geben.

**Zuletzt überprüft:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server ist ein Open-Source-Zahlungsprozessor für Kryptowährungen, der selbst gehostet wird.*

Die beste Option in puncto Verwahrung. Sein Wallet-Backend ist Nur-Lese und verwahrt weder Seed noch geheimen Schlüssel. Selbst ein kompromittierter Server kann Ihr Geld daher nicht ausgeben.

Nur abgeschirmte Zahlungen, mit Unterstützung für Sapling, Orchard und Unified Addresses. Es gibt keine transparente Ausweichmöglichkeit. Planen Sie daher nicht damit.

Für die Installation benötigen Sie den btcpay-zcash-Docker-Fork im Branch feat/zec sowie einen Viewing Key, den Sie aus einer Wallet wie Zkool oder Zingo exportieren. Standardmäßig kommuniziert die Software mit einem entfernten lightwalletd. Sie können Zebra und lightwalletd aber auch selbst betreiben.

Eine Einschränkung sollten Sie kennen: Das Plugin verwendet eine einzelne Zcash-Wallet für alle Shops einer Instanz. Betreiben Sie es daher nicht auf einem gemeinsam genutzten Server. An Wallets pro Shop wird gearbeitet.

Die Software selbst ist kostenlos. Sie zahlen Zcash-Netzwerkgebühren und Ihre Hostingkosten.

**Zuletzt überprüft:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Ein kostenloser, selbst gehosteter Zcash payment-Prozessor für Online-Händler, der als Docker-Container oder als eingebundene Rust-Crate läuft.*

Ein kostenloser Open-Source-Prozessor (MIT), entwickelt von Andrew Arnott, der ihn bereits für echte Zahlungen in seiner eigenen App einsetzt.

Er verwahrt ausschließlich einen Incoming Viewing Key (UIVK). Damit kann er eingehende Zahlungen sehen, sie aber nicht ausgeben. Selbst ein kompromittierter Server kann Ihre Gelder also nicht bewegen. Der Schlüssel bleibt auf Ihrem eigenen Server, sodass auch kein Unternehmen Ihre Zahlungen sehen kann.

Jeder Checkout erhält eine neue Unified Address mit Sapling- und Orchard-Empfängern und ohne transparenten Empfänger. Zahlungen gehen direkt in Ihre eigene Wallet.

Es fallen keine Gebühren an, ein Konto ist nicht erforderlich, und die Nutzung wird nicht gemessen. Sie zahlen Zcash-Netzwerkgebühren und Ihre Hostingkosten.

Der Dienst kann nur selbst gehostet werden: als einzelner Docker-Container oder als Rust-Crate in einer App, die Sie bereits betreiben. Er liest die Blockchain von einem lightwalletd-Server Ihrer Wahl. Sie benötigen also keinen vollständigen Knoten.

Die Einrichtung erfordert Code statt eines Plugins. Beim Checkout fragt Ihre Website den Dienst nach einer Zahlungsadresse und einem QR-Code. Wenn das Geld eingeht, benachrichtigt der Dienst Ihre Website über signierte Webhooks. Es gibt einen npm-Client für Backends mit JavaScript und TypeScript sowie einen Open-Source-[demo store](https://github.com/nerdcash/zcash-payment-demo-store) als Vorlage. Es gibt kein Shopify- oder WooCommerce-Plugin. Sie benötigen also Zugriff auf den Code Ihrer Website oder die Unterstützung einer Entwicklerin oder eines Entwicklers, die bzw. der diesen Zugriff hat.

Was Sie abwägen sollten: Der Dienst ist neu. Das Repository wurde im Juni 2026 gestartet, der npm-Client hat Version 0.1, es gibt noch keine getaggten Releases und kein veröffentlichtes Sicherheitsaudit. Die API hat keine eigene Anmeldung. Halten Sie sie daher in einem privaten Netzwerk und öffnen Sie sie niemals für das Internet. Und wie bei jeder abgeschirmten Zahlung muss der Käufer Ihnen für eine Rückerstattung eine Adresse geben.

**Zuletzt überprüft:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo ist eine elektronische Zahlungsplattform, über die Zahlungen ohne Beteiligung Dritter direkt vom Kunden an Sie gehen.*

Ein Kassensystem, das Sie im Browser betreiben: Ein Laptop, Tablet oder Smartphone wird so zur Kasse. Es gibt außerdem ein WooCommerce-Plugin und eine REST API. Die Plattform wurde von Vergara Technologies entwickelt und von Zcash Community Grants finanziert, auch beim Wechsel von zcashd zu Zebra.

Die Gelder gehen direkt vom Kunden in Ihre Wallet, ohne Zwischenstation.

Abgeschirmte Zahlungen mit Unterstützung für Sapling und Orchard über Unified Addresses; außerdem folgt der Dienst ZIP 321. Keine aktuelle Quelle besagt, dass transparente Adressen unterstützt werden. Diese Seite behauptet das daher nicht mehr.

Sie können den Dienst nicht wirklich selbst hosten. ZGo betreibt die Zcash-Infrastruktur für Sie und veröffentlicht keine Bereitstellungsanleitung. Der Quellcode ist auf dem eigenen Git-Server des Maintainers öffentlich, auch wenn die GitLab-Kopie, auf die man üblicherweise stößt, ein veralteter Spiegel von 2022 ist.

Der Dienst ist auch nicht kostenlos. ZGo verkauft vorausbezahlte Sitzungen und für WooCommerce ist eine Pro-Sitzung erforderlich. Die Preisseite ist derzeit jedoch nicht erreichbar, daher wird hier kein Betrag genannt.

**Zuletzt überprüft:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa ist ein Zahlungsnetzwerk, über das Kunden digitale Vermögenswerte, darunter Zcash, an Verkaufsstellen mit einer selbstverwalteten Wallet ausgeben können.*

Flexa ist kein Checkout-Gateway und daher kein Ersatz für die anderen hier aufgeführten Dienste. Der Kunde öffnet eine Wallet mit Flexa-Unterstützung, etwa Zodl, zeigt einen einmaligen Code vor, und das Geschäft scannt ihn. Es gibt keine ZEC-Rechnung und kein E-Commerce-Plugin.

Der Kunde behält seine eigenen Coins bis zum Zeitpunkt der Zahlung. Sie als Händler erhalten niemals ZEC. Flexa rechnet mit Ihnen in der Währung Ihrer Wahl ab und übernimmt damit die Abwicklung der Krypto-Zahlung.

Die eigene Ankündigung von Flexa beschreibt die Integration von Zcash als Zahlung mit abgeschirmtem ZEC. Welche Adresstypen Flexa als Empfangsadressen verwendet, ist nirgends veröffentlicht.

Die Gebühr beträgt 1 % pro Zahlung, einschließlich Umtausch und Verwahrung ohne zusätzliche Kosten.

Der Dienst funktioniert in den Vereinigten Staaten und seit Juli 2026 auch in 37 SEPA-Ländern und -Gebieten. Ob sich ZEC speziell in Europa ausgeben lässt, ist nicht angegeben.

**Zuletzt überprüft:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments ist ein Krypto-Zahlungsgateway, mit dem Händler einfach Zcash payments und Spenden akzeptieren können.*

Keine Unterstützung für abgeschirmte Zahlungen. In der Dokumentation wird empfohlen, für Zcash eine transparente Adresse einzurichten. ZEC ist der einzige Coin, für den dies ausdrücklich erwähnt wird. Jede Zahlung, die Sie erhalten, ist auf der Blockchain öffentlich.

Standardmäßig nicht verwahrend. Laut FAQ werden keine Gelder gespeichert und niemals private Schlüssel verwahrt. Es gibt ein optionales Verwahrungsguthaben. Prüfen Sie daher Ihre Kontoeinstellungen, wenn Sie sicher sein möchten.

Die Gebühren betragen 0,5 % für eine direkte Zahlung oder 1 % bei Zahlungen mit mehreren Währungen, festem Wechselkurs oder der Option „Gebühr vom Nutzer bezahlt“. Netzwerkgebühren kommen hinzu.

Weltweit verfügbar, außer dort, wo es gesetzlich verboten ist. Für den Empfang von Kryptozahlungen ist keine KYC erforderlich, nur für Auszahlungen in Fiatwährungen.

**Zuletzt überprüft:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio ist ein Gateway für Kryptowährungszahlungen, das Zcash-Unterstützung aufführt. Die Zahlungsabwicklung ist derzeit ausgesetzt; siehe den datierten Hinweis oben.*

> **Zahlungen ausgesetzt – geprüft am 12. November 2026.** Auf der Plisio[homepage](https://plisio.net/) steht, dass ein- und ausgehende Zahlungen während der laufenden Wiederherstellungsarbeiten vorübergehend ausgesetzt sind. Erkundigen Sie sich beim Anbieter, bevor Sie Gelder senden. Die Zcash-spezifische Seite gibt derzeit den Fehler 404 zurück. Daraus lässt sich nicht schließen, dass ZEC delistet wurde. Die folgenden Angaben zu Gebühren, Verwahrung und unterstützten Adressen wurden zuletzt am 29. Juli 2026 überprüft und nicht erneut verifiziert.

Gehen Sie davon aus, dass der Dienst verwahrend ist. Das Marketing von Plisio bezeichnet ihn als nicht verwahrend, doch die eigenen Hilfeseiten beschreiben Guthaben auf der Plattform, Cold Storage und einen Auszahlungsprozess. Die Behauptung, der Dienst sei nicht verwahrend, ließ sich nicht bestätigen.

Plisio gibt nie an, welche Zcash-Adresstypen verwendet werden. Gehen Sie daher von transparenten Adressen aus, bis jemand etwas anderes bestätigt.

Die Wallet ist kostenlos, Gateway und API kosten 0,5 %, und White Label kostet 1,5 %. White Label ist eine umbenannte Version des gehosteten Dienstes und kein Selbsthosting.

Für den Empfang von Zahlungen benötigen Sie keine KYC-Prüfung. Eine Liste eingeschränkter Länder ist nicht veröffentlicht.

**Zuletzt überprüft:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay ist eine Kryptowährungs-Zahlungsplattform, die Zcash payments unterstützt.*

Binance weist ZEC zurück, die von abgeschirmten Adressen gesendet werden. Diese Ablehnung war der Grund für die Entwicklung von TEX-Adressen.

Der Dienst ist vollständig verwahrend. Zahlungen werden off-chain zwischen Wallets von Binance Pay verschoben. Außerdem benötigen Sie ein verifiziertes Binance-Konto.

Überweisungen zwischen Wallets sind kostenlos. Auszahlungen an Händler kosten 0,8 %, begrenzt auf 5 USD. Händler mit Mini Program zahlen 1 %.

Prüfen Sie die Verfügbarkeit an Ihrem Standort, bevor Sie sich darauf verlassen. Binance Pay wird in einigen Ländern und Branchen nicht angeboten, ZEC wurde seit 2023 für Nutzer in Frankreich, Spanien, Italien und Polen delistet, und der Dienst im EWR wurde durch MiCA beeinträchtigt.

**Zuletzt überprüft:** 2026-07-29

## Akzeptiert ZEC nicht mehr

Beide Anbieter waren zuvor hier aufgeführt. Die aktuelle Währungsliste jedes Anbieters wurde am 29. Juli 2026 geprüft. Zcash ist bei beiden verschwunden.

**CoinPayments** führt ZEC weder in seiner v2-Coin-Liste noch in der Legacy-Liste oder seiner Live-Währungs-API auf. Außerdem leitet der Artikel zu Zcash jetzt auf die Homepage weiter.

**CoinGate** führt ZEC weder auf der Seite mit den unterstützten Währungen noch in seiner öffentlichen API auf. Eine Delistung wurde nicht angekündigt, daher sind Grund und Zeitpunkt unbekannt.

Falls einer der Anbieter Zcash wieder aufnimmt, fügen Sie ihn mit einem neu verifizierten Datum wieder hinzu.

## Diese Seite aktuell halten

Die Unterstützung für Privacy Coins ändert sich. Wie aktuell diese Seite ist, hängt daher von der letzten Prüfung ab. Bei einer Überprüfung:

1. Prüfen Sie die Währungsliste oder API des Anbieters. Die Listen von Drittanbietern waren für beide oben entfernten Prozessoren veraltet.
2. Prüfen Sie, welche Zcash-Adresstypen unterstützt werden. „Unterstützt Zcash“ bedeutet meist, dass nur transparente Adressen unterstützt werden.
3. Aktualisieren Sie das Verifizierungsdatum in der Tabelle und im Abschnitt des jeweiligen Anbieters.
