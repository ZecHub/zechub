<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>


# Transaktionen

ZEC ist ein weit verbreiteter digitaler Vermögenswert für Zahlungen und bietet starke Datenschutzfunktionen, die ihn für verschiedene Transaktionen wie Zahlungen an Freunde, Einkäufe oder Spenden geeignet machen. Um Datenschutz und Sicherheit zu maximieren, ist es wichtig zu verstehen, wie die verschiedenen Transaktionsarten innerhalb von Zcash funktionieren.

## Kurzfassung

- Zcash unterstützt zwei Arten von Transaktionen: **abgeschirmte**, bei denen die Details privat bleiben, und **transparente**, bei denen sie öffentlich aufgezeichnet werden.
- Abgeschirmte Adressen beginnen mit `u` oder `z`. Transparente Adressen beginnen mit `t` und funktionieren ähnlich wie eine Bitcoin-Adresse.
- Bei jeder Zahlung entscheidest du selbst. Datenschutz ist eine Option, die dir Zcash bietet, keine Einstellung, über die jemand anderes entscheidet.
- Beim Abheben von einer Börse verlieren die meisten Menschen ihre Privatsphäre. Unterstützt die Börse nur transparente Auszahlungen, schirme die Beträge nach ihrem Eingang selbst ab.
- Die Gebühren richten sich nach [ZIP 317](https://zips.z.cash/zip-0317) und steigen mit der Größe der Transaktion. Wallets, die noch die alte Pauschalgebühr verwenden, können verzögerte Transaktionen erleben.
- Die meisten Zcash-Transaktionen haben eine Ablaufhöhe unter [ZIP 203](https://zips.z.cash/zip-0203). Läuft eine Transaktion ab, bevor sie gemint wird, kann sie nach dieser Ablaufhöhe nicht mehr bestätigt werden und muss möglicherweise erneut gesendet werden.

## Vier Arten von Zahlungen

Jede Zcash payment fällt in einen von vier Typen. Was alle, die die Chain beobachten, sehen können, hängt davon ab, welchen Typ du sendest.

| Typ | Weg | On-Chain sichtbar |
| --- | --- | --- |
| Abgeschirmt | Abgeschirmt zu abgeschirmt | Nichts über Sender, Empfänger oder Betrag |
| Abschirmung | Transparent zu abgeschirmt | Sender und Betrag |
| Entschirmung | Abgeschirmt zu transparent | Empfänger und Betrag |
| Transparent | Transparent zu transparent | Sender, Empfänger und Betrag |

Der Betrag ist immer dann sichtbar, wenn Gelder zwischen der transparenten und der abgeschirmten Seite wechseln, denn das Netzwerk muss den Wert erfassen, der in den abgeschirmten Pool hinein- oder aus ihm herausfließt. Memos gibt es nur bei Zahlungen, die eine abgeschirmte Adresse erreichen, und sie sind verschlüsselt.

## Abgeschirmte Transaktionen

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash erklärt: Abgeschirmte Transaktionen mit Zcash"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Eine abgeschirmte Transaktion überträgt ZEC zwischen abgeschirmten Adressen. Abgeschirmte Adressen beginnen mit `u` (vereinheitlicht) oder `z` (Sapling). Wenn du abgeschirmte Transaktionen sendest, kannst du gemeinsam mit den Personen, mit denen du Transaktionen durchführst, ein Maß an Privatsphäre wahren, das bei Zahlungsnetzwerken, die standardmäßig öffentlich sind, nicht möglich ist.

Eine abgeschirmte Transaktion sendest du am einfachsten mit einem Wallet, das die abgeschirmten Pools unterstützt, die du verwenden möchtest. Bevor du dich für den Datenschutz auf ein Wallet verlässt, prüfe, ob es abgeschirmtes Senden und Empfangen sowie den Pool unterstützt, den du nutzen willst. Wenn du ZEC von einer Börse abhebst, prüfe, ob die Börse abgeschirmte oder transparente Auszahlungen unterstützt. Unterstützt sie nur transparente Auszahlungen, verschiebe die Gelder nach ihrem Eingang in ein Wallet, das abgeschirmte Transaktionen unterstützt.

Abgeschirmte Transaktionen zum Senden und Empfangen von Geldern sind der beste Weg, die Privatsphäre zu wahren und das Risiko zu verringern, Zahlungsdaten preiszugeben.

## Transparente Transaktionen

Transparente Transaktionen funktionieren ähnlich wie Bitcoin-Transaktionen. Transaktionsdetails sind auf der Blockchain öffentlich sichtbar, einschließlich transparenter Adressen und Beträge. Transparente Transaktionen solltest du vermeiden, wenn Privatsphäre wichtig ist.

Transparente Adressen sind in manchen Situationen dennoch nützlich, vor allem wenn eine Börse oder ein Dienst keine abgeschirmten Adressen unterstützt. Wenn du ZEC an eine transparente Adresse erhältst, solltest du sie abschirmen, bevor du später damit zahlst.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Lerne abgeschirmte Wallets mit Zcash kennen!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Eine einfache Veranschaulichung

Eine transparente Transaktion ist wie eine Postkarte. Der Postbote stellt sie zu, aber alle, die sie unterwegs in die Hand nehmen, können die Nachricht lesen, sehen, wer sie gesendet hat, und sehen, wer sie erhält.

Eine abgeschirmte Transaktion ist wie ein versiegelter Briefumschlag. Der Postdienst bestätigt weiterhin, dass ein echter Brief mit echtem Porto durch das System gegangen ist, und niemand kann einen solchen Brief fälschen oder denselben Brief zweimal senden. Der Inhalt des Umschlags bleibt zwischen Sender und Empfänger.

Wichtig ist, dass du mit Zcash bei jeder Zahlung selbst entscheidest, welche Art du senden möchtest.

## Eine abgeschirmte Zahlung senden

Die genauen Bildschirme unterscheiden sich je nach Wallet, aber die Schritte sind dieselben:

1. **Prüfe, ob dein Wallet synchronisiert und aktuell ist.**
2. **Füge die Adresse des Empfängers ein oder scanne sie.** Eine vereinheitlichte oder abgeschirmte Adresse hält die Zahlung privat. Eine transparente Adresse macht daraus eine Entschirmungszahlung.
3. **Gib den Betrag ein** und, wenn du möchtest, ein verschlüsseltes Memo.
4. **Prüfe die Gebühr.** Das Wallet wählt sie für dich aus.
5. **Sende die Zahlung** und beobachte den Status, bis die Transaktion bestätigt ist.

Sende bei deiner ersten Zahlung zunächst einen kleinen Betrag und bestätige, dass er angekommen ist, bevor du mehr sendest.

## Zcash-Gebühren

Lass dein Wallet die Netzwerkgebühr berechnen und prüfe sie vor dem Senden. Gebühren werden in ZEC bezahlt: **1 ZEC = 100.000.000 Zatoshis**. Die Gebühr in US-Dollar hängt außerdem vom Wechselkurs von ZEC ab.

### Warum zwei Zahlungen unterschiedliche Gebühren haben können

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) berechnet die übliche Gebühr anhand von **logischen Aktionen** und nicht als Prozentsatz des gesendeten Betrags:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Logische Aktionen messen die Bestandteile einer Transaktion. Eine reine Orchard-Transaktion verwendet beispielsweise die Anzahl ihrer Orchard-Aktionen; eine reine Sapling-Transaktion verwendet den größeren Wert aus der Anzahl ihrer Ausgaben und Outputs. Beiträge aus verschiedenen Pools werden addiert. Transparente Bestandteile werden anhand ihrer Größe berechnet. Die vollständige Formel einschließlich Ironwood und älterer Sprout findest du unter ZIP 317.

Das Ausgeben vieler kleiner empfangener Noten oder die Verwendung mehrerer Pools kann daher mehr kosten als eine einfachere Zahlung mit demselben Wert. Die Anzahl der Empfänger allein reicht nicht zur Berechnung der Gebühr: Auch Wechselgeld und Auffüllung spielen eine Rolle.

Diese Beispiele gehen von einer bereits berechneten Anzahl logischer Aktionen aus:

| Logische Aktionen | Bei 5.000 Zatoshis pro Aktion | Bei 1.000 Zatoshis pro Aktion |
| --- | --- | --- |
| 2 | 10.000 Zatoshis / 0,0001 ZEC | 2.000 Zatoshis / 0,00002 ZEC |
| 3 | 15.000 Zatoshis / 0,00015 ZEC | 3.000 Zatoshis / 0,00003 ZEC |
| 10 | 50.000 Zatoshis / 0,0005 ZEC | 10.000 Zatoshis / 0,0001 ZEC |

### Welche Grenzgebühr gilt

**Stand: 19. November 2026:** Im Mainnet gilt Revision 2 von ZIP 317 ([ZIP 2009](https://zips.z.cash/zip-2009)) ab Block **3.590.000**, der am 19. November 2026 gemint wurde. Die Grenzgebühr beträgt jetzt **1.000 Zatoshis** pro logischer Aktion, sodass eine minimale Transaktion 2.000 Zatoshis (0,00002 ZEC) statt 10.000 (0,0001 ZEC) kostet. Im Testnet gilt sie seit Block 4.465.026, der NU7-Höhe des Testnets.

Für Wallets zählt die Höhe des Blocks, in dem die Transaktion voraussichtlich gemint wird; Knoten verwenden die Höhe des nächsten Blocks. Knoten haben die neue Relay-Richtlinie zuerst ausgeliefert, wie ZIP 2009 es verlangt: Der Mempool von Zebra akzeptiert ab [v6.4.0](https://github.com/ZcashFoundation/zebra/releases/tag/v6.4.0) 1.000 Zatoshis pro Aktion, und ab [v7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) meldet sein `getstandardfee`-RPC 1.000, sobald der nächste Block die Höhe 3.590.000 erreicht. [v7.2.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.2.0) (1. Dezember 2026) senkt den Mempool-Mindestwert von Zebra weiter auf 400 Zatoshis pro logischer Aktion, mindestens jedoch 800 pro Transaktion. Die Empfehlung des `getstandardfee` bleibt allerdings bei 1.000, daher sollten Wallets weiterhin 1.000 zahlen. Das `getstandardfee` von Zakura empfiehlt ab [v1.8.4](https://github.com/zakura-core/zakura/releases/tag/v1.8.4) mindestens 1.000. lightwalletd [v0.6.1](https://github.com/zcash/lightwalletd/releases/tag/v0.6.1) gibt den Wert des Backends über einen neuen `GetStandardFee`-Aufruf an Light Wallets weiter.

Wallets stellen nach ihren eigenen Veröffentlichungsplänen um. [Zkool 6.37.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.37.0) folgt ZIP 2009; in den Einstellungen gibt es eine Option zum Überschreiben. Ein Wallet, das weiterhin 5.000 Zatoshis pro Aktion zahlt, zahlt zu viel, seine Transaktionen werden aber weiterhin weitergeleitet. Bis alle Wallets umgestellt haben, kann die Gebühr darauf hindeuten, mit welcher Wallet-Software eine Transaktion erstellt wurde. Aktualisiere daher dein Wallet, statt die Gebühr von Hand einzustellen.

### Wenn die Schätzung falsch aussieht

Prüfe, ob dein Wallet aktuell und synchronisiert ist. Vergleiche seine Netzwerkgebühr getrennt von der Auszahlungsgebühr des Dienstes, von dem du sendest: Der Kostenvoranschlag eines Dienstes entspricht nicht der ZIP 317-Formel. Bei einer ausstehenden Zahlung befolge die [Schritte zur Fehlerbehebung weiter unten](#troubleshooting-stuck-transactions), bevor du erneut sendest.

ZIP 317 ist eine Wallet- und Knotenrichtlinie, keine Konsensregel, die genau diese Gebühr verlangt. Die übliche Gebühr verbessert die Kompatibilität bei der Weiterleitung, garantiert aber keinen bestimmten Bestätigungszeitpunkt.

## Fehlerbehebung bei feststeckenden Transaktionen

Eine Zcash-Transaktion ist nicht endgültig, nur weil sie in deinem Wallet angezeigt wird. Für den normalen Gebrauch wird sie endgültig, nachdem sie in einen Block gemint wurde und ausreichend viele Bestätigungen für deinen Anwendungsfall erhalten hat. Börsen und Dienste können mehr Bestätigungen verlangen, als ein Wallet standardmäßig anzeigt.

Der Ablauf ist eine **Blockhöhe**, kein fester Countdown. Bei einer gewöhnlichen Zahlung mit einer Ablaufhöhe ungleich null ist diese Höhe der letzte Block, in den sie gemint werden kann. Eine Zahlung mit Ablaufhöhe 3539 kann beispielsweise in Block 3539 aufgenommen werden; Block 3540 kommt zu spät. Eine Ablaufhöhe von 0 bedeutet, dass eine gewöhnliche Zahlung nicht abläuft. Siehe [ZIP 203](https://zips.z.cash/zip-0203).

Standardwerte sind keine allgemeingültigen Fristen. ZIP 203 legte 40 Blöcke nach Blossom fest, was bei einem angestrebten Blockabstand von 75 Sekunden ungefähr 50 Minuten entspricht. Seit der Aktivierung von NU7 am 6. November 2026 (Block 3.543.405) beträgt der angestrebte Blockabstand 25 Sekunden, und ZIP 218 empfiehlt einen Standardwert von 120 Blöcken. Das sind weiterhin ungefähr 50 Minuten ([ZIP 218](https://zips.z.cash/zip-0218)). Einstellungen und Implementierungen von Wallets können abweichen, und die tatsächlichen Blockintervalle schwanken. Prüfe die Ablaufhöhe der jeweiligen Transaktion, statt einen erneuten Sendeversuch zeitlich zu planen.

Der Ablauf macht eine bereits geminte Zahlung nicht rückgängig und erstellt keine Rückerstattungstransaktion. Wurde die ursprüngliche Transaktion vor ihrem Ablauf nicht gemint, wurde sie On-Chain nie abgewickelt. Dein Wallet muss sich möglicherweise synchronisieren, bevor es die zugehörigen Gelder wieder als ausgebbar anzeigt.

Nutze vor dem erneuten Senden diesen Entscheidungsbaum:

1. **Zeigt dein Wallet eine Transaktions-ID an?**
   - Wenn nein, hat das Wallet die Transaktion möglicherweise noch nicht erstellt oder übertragen. Prüfe den Synchronisierungsstatus, die Internetverbindung, die Wallet-Version und etwaige Fehlermeldungen des Wallets.
   - Wenn ja, kopiere die Transaktions-ID und fahre fort.
2. **Ist die Transaktion in einem Block bestätigt?**
   - Wenn ja, warte auf die Anzahl der Bestätigungen, die dein Wallet, deine Börse, dein Händler oder dein Dienst verlangt.
   - Wenn nein, fahre fort.
3. **Ist die Ablaufhöhe der ungeminten Transaktion überschritten?**
   - Wenn nein, sende dieselbe Zahlung noch nicht manuell erneut. Die ursprüngliche Transaktion kann noch bestätigt werden.
   - Wenn ja, lass das Wallet synchronisieren und prüfe, ob die ursprüngliche Transaktion nicht bei oder vor dieser Höhe gemint wurde. Befolge dann bei Bedarf die Anleitung des Wallets zum Erstellen einer Ersatztransaktion.
4. **Wird die Transaktion auf einem Server oder Explorer angezeigt, auf einem anderen jedoch nicht?**
   - Behandle dies als Problem mit der Netzwerksichtbarkeit, nicht als Beweis, dass die Transaktion fehlgeschlagen ist. Verschiedene Knoten können unterschiedliche Mempool-Ansichten haben.
   - Warte, synchronisiere dein Wallet erneut oder wechsle zu einem anderen vertrauenswürdigen Server, falls dein Wallet dies unterstützt.
5. **Ist die Transaktion verschwunden, nachdem sie als bestätigt angezeigt wurde?**
   - Eine kurze Chain-Reorganisation kann eine Transaktion vorübergehend aus der besten Chain entfernen.
   - Warte auf weitere Blöcke. Kehrt die Transaktion zurück, warte weiter auf Bestätigungen. Kehrt sie nicht zurück und läuft später ab, erstelle eine neue Transaktion.
6. **Fordert dich das Wallet auf, die Transaktion erneut zu senden?**
   - Befolge die aktuelle Anleitung des Wallets erst, nachdem du geprüft hast, dass die vorherige Transaktion abgelaufen, fehlgeschlagen oder nicht mehr gültig ist.
   - Wenn du unsicher bist, frage den Support, bevor du erneut sendest.

## Ausstehend, abgelaufen, verworfen und reorganisiert

- **Ausstehend** bedeutet, dass die Transaktion erstellt oder übertragen wurde, aber noch nicht in einen Block gemint ist.
- **Abgelaufen** bedeutet, dass die Ablaufhöhe der Transaktion überschritten wurde. Nach ZIP 203 kann eine Transaktion mit Ablaufhöhe nach dieser Höhe nicht mehr gemint werden.
- **Verworfen** bedeutet, dass ein oder mehrere Knoten die Transaktion nicht mehr in ihrem Mempool behalten. Das kann durch Ablauf, niedrige Gebühren, Mempool-Richtlinien, Neustartverhalten oder Unterschiede bei der Weiterleitung geschehen.
- **Reorganisiert** bedeutet, dass ein Block, der die Transaktion zuvor enthielt, nicht mehr Teil der besten Chain ist. Die Transaktion kann später erneut gemint werden oder, sofern sie noch gültig ist, wieder ausstehend sein.

## Wann du die Transaktion nicht erneut senden solltest

Sende nicht sofort erneut, nur weil eine Transaktion aussteht, langsam ist oder in einem Explorer fehlt. Zu frühes erneutes Senden kann für Verwirrung sorgen und könnte je nach Aufbau der neuen Zahlung durch das Wallet das Risiko einer doppelten Zahlung mit sich bringen.

Warte zunächst oder wende dich an den Support, wenn:

- Die Transaktion eine Transaktions-ID hat und noch nicht abgelaufen ist.
- Sie auf einem Server angezeigt wird, auf einem anderen jedoch nicht.
- Sie vor Kurzem gemint wurde, aber nach einer möglichen Reorganisation Bestätigungen verloren hat.
- Der empfangende Dienst noch nicht alle Bestätigungen gezählt hat.
- Dein Wallet noch synchronisiert wird.

Normalerweise ist es sicherer, erst dann erneut zu senden, wenn das Wallet die Transaktion eindeutig als abgelaufen oder fehlgeschlagen kennzeichnet oder der Support bestätigt, dass die ursprüngliche Transaktion nicht mehr bestätigt werden kann.

## Datenschutzfreundliche Prüfungen

Du kannst den grundlegenden Transaktionsstatus prüfen, ohne mehr Informationen als nötig preiszugeben:

- Prüfe, ob dein Wallet vollständig synchronisiert ist.
- Prüfe, ob die Wallet-App aktuell ist.
- Prüfe, ob die Transaktion eine Transaktions-ID hat.
- Prüfe, ob die Transaktion bestätigt ist, aussteht, abgelaufen oder fehlgeschlagen ist.
- Prüfe die aktuelle Blockhöhe und vergleiche sie mit der Ablaufhöhe der Transaktion, falls dein Wallet diese anzeigt.
- Bei transparenten Transaktionen kann ein Block-Explorer die öffentliche Transaktion, Adressen, Beträge und Bestätigungen anzeigen.
- Bei abgeschirmten Transaktionen kann ein Block-Explorer anzeigen, dass eine Transaktion existiert. Absender, Empfänger, Betrag und Memo der abgeschirmten Transaktion kann er jedoch nicht anzeigen.

## Was du nicht öffentlich teilen solltest

Veröffentliche niemals Folgendes in öffentlichen Chats, sozialen Medien oder einem Issue-Tracker:

- Seed-Phrase oder Wiederherstellungsphrase
- Ausgabeschlüssel, privater Schlüssel oder Wallet-Backup
- Full Viewing Key
- Screenshots mit Kontoständen, vollständigen Adressen, Memos, QR-Codes oder Börsenkontodetails
- Persönliche Ausweisdokumente oder Unterlagen zur Kontowiederherstellung

Eine Transaktions-ID ist auf der Chain öffentlich, kann deine Supportanfrage aber trotzdem mit deiner Identität verbinden. Wenn dir Privatsphäre wichtig ist, teile sie nur mit einem vertrauenswürdigen Supportkanal.

## Welche Informationen Supportteams benötigen

Wenn du den Support eines Wallets, einer Börse oder eines Dienstes um Hilfe bittest, teile nur die nötigsten hilfreichen Angaben mit:

- Name des Wallets oder Dienstes
- App-Version und Betriebssystem
- Ob die Transaktion abgeschirmt, transparent oder zwischen abgeschirmten und transparenten Adressen erfolgt
- Transaktions-ID, falls du sie teilen möchtest
- Ungefähre Sendezeit
- Ob das Wallet vollständig synchronisiert ist
- Aktueller, vom Wallet angezeigter Status
- Genaue Fehlermeldung, nachdem private Daten entfernt wurden
- Screenshot mit ausgeblendeten Kontoständen, Adressen, Memos und Kontodetails

Supportteams benötigen weder deine Seed-Phrase noch deinen Ausgabeschlüssel, privaten Schlüssel oder vollständigen Viewing Key.

## Häufige Fehler

- **Anzunehmen, dass jedes Wallet, das ZEC aufführt, es auch privat senden kann.** Einige Multi-Coin-Wallets unterstützen nur die transparente Seite von Zcash. Prüfe die unterstützten Pools des Wallets, bevor du dich für den Datenschutz darauf verlässt. Auf der Seite [Wallets](https://zechub.wiki/using-zcash/wallets) sind die Angaben zu den einzelnen Optionen aufgeführt.
- **An eine transparente Adresse auszuzahlen und die Gelder dort zu lassen.** Die Auszahlung selbst ist öffentlich, und auch jede spätere Bewegung von dieser Adresse bleibt öffentlich. Schirme die Gelder ab, sobald sie angekommen sind.
- **Datenschutz als etwas zu behandeln, das man einmal einschaltet.** Jede Transaktion ist eine eigene Entscheidung. Eine heute abgeschirmt gesendete Zahlung macht eine transparente Zahlung von letzter Woche nicht rückgängig.
- **Eine transparente Adresse für alles wiederzuverwenden.** Da transparente Aktivitäten dauerhaft sichtbar sind, verknüpft eine wiederverwendete Adresse nach und nach Zahlungen, die nichts miteinander zu tun haben müssten.
- **Mit einer veralteten Standardgebühr zu senden.** Wallets, die ZIP 317 noch nicht übernommen haben, verwenden möglicherweise weiterhin die ältere Pauschalgebühr, wodurch eine Transaktion unbestätigt liegen bleiben kann.
- **Vor Ablauf erneut zu senden.** Eine ausstehende Transaktion kann bis zu ihrem Ablauf noch bestätigt werden. Prüfe den Ablaufstatus, bevor du eine weitere Zahlung erstellst.

## Hinweis

Bitte beachte, dass du ZEC am sichersten mit abgeschirmten Transaktionen verwendest, sofern Sender, Empfänger, Wallet und Dienst sie alle unterstützen. Einige Wallets und Börsen unterstützen [vereinheitlichte Adressen](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), die mehrere Zcash-Empfängertypen in einer Adresse vereinen können.

## Ressourcen

- [ZIP 203: Ablauf von Transaktionen](https://zips.z.cash/zip-0203)
- [ZIP 317: Mechanismus für proportionale Übertragungsgebühren](https://zips.z.cash/zip-0317)
- [Zcash ZIPs](https://zips.z.cash/)

## Verwandte Seiten

- [Wallets](/using-zcash/wallets) – welche Wallets abgeschirmtes Senden unterstützen und welche nur transparent sind
- [Zahlungsoffenlegungen](/zcash-tech/payment-disclosures) – wie ein Sender ausgewählte Details einer einzelnen abgeschirmten Zahlung nachweisen kann
- [Abgeschirmte Pools](/using-zcash/shielded-pools) – Sapling und Orchard, die Pools, in denen deine abgeschirmten Gelder liegen
- [Memos](/using-zcash/memos) – verschlüsselte Nachrichten, die eine abgeschirmte Transaktion begleiten können
- [Transparente Börsenadressen](/using-zcash/transparent-exchange-addresses) – TEX-Adressen und warum Börsen sie verwenden
- [Verwahrende Börsen](/using-zcash/custodial-exchanges) – welche Börsen abgeschirmte Auszahlungen unterstützen

## ZEC zu ZAT-Konverter
