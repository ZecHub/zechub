<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>


# Transaktionen

ZEC ist ein weit verbreiteter digitaler Vermögenswert für Zahlungen. Dank seiner starken Datenschutzfunktionen eignet er sich für verschiedene Transaktionen, etwa um Freunden Geld zu senden, Einkäufe zu tätigen oder zu spenden. Um Datenschutz und Sicherheit zu maximieren, ist es wichtig zu verstehen, wie die verschiedenen Transaktionsarten innerhalb von Zcash funktionieren.

## Kurzfassung

- Zcash unterstützt zwei Arten von Transaktionen: **abgeschirmte**, bei denen die Details privat bleiben, und **transparente**, bei denen sie öffentlich aufgezeichnet werden.
- Abgeschirmte Adressen beginnen mit `u` oder `z`. Transparente Adressen beginnen mit `t` und funktionieren ähnlich wie eine Bitcoin-Adresse.
- Bei jeder Zahlung entscheidest du selbst. Datenschutz ist eine Option, die dir Zcash bietet, keine Einstellung, über die jemand anderes für dich entscheidet.
- Beim Abheben von einer Börse geht der Datenschutz am häufigsten verloren. Wenn die Börse nur transparente Auszahlungen unterstützt, schirme die Gelder selbst ab, sobald sie eingegangen sind.
- Die Gebühren richten sich nach [ZIP 317](https://zips.z.cash/zip-0317) und steigen mit dem Umfang der Transaktion. Wallets, die noch die alte Pauschalgebühr verwenden, können verzögerte Transaktionen erleben.
- Die meisten Zcash-Transaktionen haben eine Ablaufhöhe unter [ZIP 203](https://zips.z.cash/zip-0203). Läuft eine Transaktion ab, bevor sie gemined wird, kann sie nach dieser Ablaufhöhe nicht mehr bestätigt werden und muss möglicherweise erneut gesendet werden.

## Vier Arten von Zahlungen

Jede Zcash payment gehört zu einem von vier Typen. Was alle beobachten können, die die Blockchain verfolgen, hängt davon ab, welchen Typ du sendest.

| Typ | Weg | On-Chain sichtbar |
| --- | --- | --- |
| Abgeschirmt | Abgeschirmt zu abgeschirmt | Nichts über Sender, Empfänger oder Betrag |
| Abschirmung | Transparent zu abgeschirmt | Sender und Betrag |
| Entschirmung | Abgeschirmt zu transparent | Empfänger und Betrag |
| Transparent | Transparent zu transparent | Sender, Empfänger und Betrag |

Der Betrag ist immer dann sichtbar, wenn Gelder zwischen der transparenten und der abgeschirmten Seite wechseln, da das Netzwerk den Wert erfassen muss, der in den abgeschirmten Pool ein- oder aus ihm ausgeht. Memos gibt es nur bei Zahlungen, die eine abgeschirmte Adresse erreichen; sie sind verschlüsselt.

## Abgeschirmte Transaktionen

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash erklärt: abgeschirmte Zcash-Transaktionen"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Eine abgeschirmte Transaktion überträgt ZEC zwischen abgeschirmten Adressen. Abgeschirmte Adressen beginnen mit `u` (vereinheitlicht) oder `z` (Sapling). Wenn du abgeschirmte Transaktionen sendest, kannst du gemeinsam mit den Personen, mit denen du Geschäfte machst, ein Maß an Datenschutz wahren, das bei standardmäßig öffentlichen Zahlungsnetzwerken nicht möglich ist.

Am einfachsten sendest du eine abgeschirmte Transaktion mit einem Wallet, das die abgeschirmten Pools unterstützt, die du verwenden möchtest. Bevor du dich für den Datenschutz auf ein Wallet verlässt, prüfe, ob es abgeschirmtes Senden und Empfangen sowie den gewünschten Pool unterstützt. Prüfe beim Abheben von ZEC von einer Börse, ob die Börse abgeschirmte oder transparente Auszahlungen unterstützt. Unterstützt sie nur transparente Auszahlungen, verschiebe die Gelder nach ihrem Eingang in ein Wallet, das abgeschirmte Transaktionen unterstützt.

Abgeschirmte Transaktionen zum Senden und Empfangen von Geldern sind der beste Weg, den Datenschutz zu wahren und das Risiko zu verringern, Zahlungsdaten preiszugeben.

## Transparente Transaktionen

Transparente Transaktionen funktionieren ähnlich wie Bitcoin-Transaktionen. Transaktionsdetails sind auf der Blockchain öffentlich sichtbar, darunter transparente Adressen und Beträge. Wenn Datenschutz wichtig ist, solltest du transparente Transaktionen vermeiden.

Transparente Adressen sind in manchen Situationen weiterhin nützlich, besonders wenn eine Börse oder ein Dienst keine abgeschirmten Adressen unterstützt. Wenn du ZEC an eine transparente Adresse erhältst, solltest du die Gelder abschirmen, bevor du weitere Zahlungen tätigst.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Lerne Zcash-Wallets kennen!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Eine einfache Vorstellung

Eine transparente Transaktion ist wie eine Postkarte. Der Briefträger liefert sie aus, aber alle, die sie unterwegs in die Hand bekommen, können die Nachricht lesen, sehen, wer sie gesendet hat, und erkennen, wer sie erhält.

Eine abgeschirmte Transaktion ist wie ein verschlossener Briefumschlag. Der Postdienst bestätigt weiterhin, dass ein echter Brief mit echtem Porto das System durchlaufen hat, und niemand kann einen solchen Brief fälschen oder denselben Brief zweimal versenden. Was im Umschlag steht, bleibt zwischen Sender und Empfänger.

Wichtig ist, dass Zcash dir bei jeder Zahlung die Entscheidung überlässt, welche Art du sendest.

## Eine abgeschirmte Zahlung senden

Die genauen Bildschirme unterscheiden sich je nach Wallet, aber die Schritte sind dieselben:

1. **Prüfe, ob dein Wallet synchronisiert und auf dem neuesten Stand ist.**
2. **Füge die Adresse des Empfängers ein oder scanne sie.** Eine vereinheitlichte oder abgeschirmte Adresse hält die Zahlung privat. Eine transparente Adresse macht sie zu einer Entschirmungszahlung.
3. **Gib den Betrag ein** und, falls gewünscht, ein verschlüsseltes Memo.
4. **Prüfe die Gebühr.** Das Wallet wählt sie für dich aus.
5. **Sende die Zahlung** und verfolge dann ihren Status, bis die Transaktion bestätigt ist.

Sende bei der ersten Zahlung einen kleinen Betrag und prüfe, ob er angekommen ist, bevor du mehr sendest.

## Zcash-Gebühren

Lass dein Wallet die Netzwerkgebühr berechnen und prüfe sie vor dem Senden. Gebühren werden in ZEC bezahlt: **1 ZEC = 100.000.000 Zatoshis**. Die Gebühr in US-Dollar hängt außerdem vom Wechselkurs von ZEC ab.

### Warum zwei Zahlungen unterschiedliche Gebühren haben können

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) berechnet die herkömmliche Gebühr anhand **logischer Aktionen** und nicht als Prozentsatz des gesendeten Betrags:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Logische Aktionen messen die Bestandteile einer Transaktion. Bei einer reinen Orchard-Transaktion entspricht die Anzahl der Aktionen beispielsweise der Zahl ihrer Orchard-Aktionen; bei einer reinen Sapling-Transaktion wird der größere Wert aus der Anzahl der Ausgaben und Ausgänge herangezogen. Beiträge aus verschiedenen Pools werden addiert. Transparente Bestandteile werden anhand ihrer Größe berechnet. Die vollständige Formel, einschließlich Ironwood und älteren Sprout, findest du unter ZIP 317.

Wenn du viele kleine empfangene Notes ausgibst oder mehrere Pools verwendest, kann das deshalb mehr kosten als eine einfachere Zahlung desselben Werts. Die Anzahl der Empfänger allein reicht zur Berechnung der Gebühr nicht aus: Auch Wechselgeld und Padding spielen eine Rolle.

Diese Beispiele gehen von einer bereits berechneten Anzahl logischer Aktionen aus:

| Logische Aktionen | Bei 5.000 Zatoshis pro Aktion | Bei 1.000 Zatoshis pro Aktion |
| --- | --- | --- |
| 2 | 10.000 Zatoshis / 0,0001 ZEC | 2.000 Zatoshis / 0,00002 ZEC |
| 3 | 15.000 Zatoshis / 0,00015 ZEC | 3.000 Zatoshis / 0,00003 ZEC |
| 10 | 50.000 Zatoshis / 0,0005 ZEC | 10.000 Zatoshis / 0,0001 ZEC |

### Welche Grenzgebühr gilt

**Stand: 11. November 2026:** ZIP 317 führt Revision 2 und [ZIP 2009](https://zips.z.cash/zip-2009) als vorgeschlagen auf. Vor Revision 2 beträgt die Grenzgebühr 5.000 Zatoshis. Revision 2 legt 1.000 fest, wodurch sich ein Mindestbetrag von 2.000 Zatoshis statt 10.000 ergibt.

Der Vorschlag legt für Mainnet die Höhe **3.590.000** fest, voraussichtlich um den 19. November 2026, und für Testnet die Höhe **4.465.026**. Eine Kalenderschätzung ist keine Aktivierungsbedingung. Für Wallets ist die Höhe des Blocks maßgeblich, in dem die Transaktion voraussichtlich gemined wird; Knoten verwenden die Höhe des nächsten Blocks. Prüfe die verlinkten Spezifikationen und die Versionshinweise deines Wallets erneut, wenn sich die Bereitstellung ändert.

Erzwinge die niedrigere Gebühr nicht manuell, nur weil sie in einem Vorschlag oder einer Softwareversion erwähnt wird. ZIP 2009 verlangt, dass Knoten die neue Relay-Richtlinie bereitstellen, bevor Wallets die Gebühr übernehmen. Knoten mit den alten Parametern können die Weiterleitung einer Transaktion mit niedrigerer Gebühr ablehnen. Außerdem gelten für Testnet und Mainnet unterschiedliche Aktivierungshöhen.

### Wenn die Schätzung falsch aussieht

Prüfe, ob dein Wallet auf dem neuesten Stand und synchronisiert ist. Vergleiche die Netzwerkgebühr separat mit der Auszahlungsgebühr des sendenden Dienstes: Der Preis, den ein Dienst nennt, ist nicht die ZIP 317-Formel. Wenn eine Zahlung noch aussteht, befolge die [Schritte zur Fehlerbehebung weiter unten](#troubleshooting-stuck-transactions), bevor du erneut sendest.

ZIP 317 ist eine Wallet- und Knotenrichtlinie, keine Konsensregel, die genau diese Gebühr vorschreibt. Die herkömmliche Gebühr zu zahlen verbessert die Kompatibilität bei der Weiterleitung, garantiert aber keinen bestimmten Bestätigungszeitpunkt.

## Fehlerbehebung bei feststeckenden Transaktionen

Eine Zcash-Transaktion ist nicht endgültig, nur weil sie in deinem Wallet erscheint. Für den normalen Gebrauch gilt sie als endgültig, nachdem sie in einen Block gemined wurde und genügend Bestätigungen für deine Situation erhalten hat. Börsen und Dienste können mehr Bestätigungen verlangen, als ein Wallet standardmäßig anzeigt.

Der Ablauf bezieht sich auf eine **Blockhöhe**, nicht auf einen festen Countdown. Bei einer gewöhnlichen Zahlung mit einer Ablaufhöhe ungleich null ist diese Höhe der letzte Block, in den sie gemined werden kann. Eine Zahlung mit Ablaufhöhe 3539 kann beispielsweise in Block 3539 aufgenommen werden; Block 3540 kommt zu spät. Eine Ablaufhöhe von 0 bedeutet, dass eine gewöhnliche Zahlung nicht abläuft. Siehe [ZIP 203](https://zips.z.cash/zip-0203).

Standardwerte sind keine allgemeingültigen Fristen. ZIP 203 legte 40 Blöcke nach Blossom fest, was bei einer angestrebten Blockzeit von 75 Sekunden ungefähr 50 Minuten entspricht. Seit der Aktivierung von NU7 am 6. November 2026 (Block 3.543.405) beträgt die angestrebte Blockzeit 25 Sekunden, und ZIP 218 empfiehlt einen Standardwert von 120 Blöcken, was weiterhin ungefähr 50 Minuten entspricht ([ZIP 218](https://zips.z.cash/zip-0218)). Wallet-Einstellungen und Implementierungen können abweichen, und die tatsächlichen Blockintervalle schwanken. Prüfe die Ablaufhöhe der jeweiligen Transaktion, statt eine erneute Übermittlung nach einer bestimmten Zeit zu planen.

Der Ablauf macht eine bereits geminte Zahlung nicht rückgängig und erstellt auch keine Rückerstattungstransaktion. Wenn die ursprüngliche Transaktion abgelaufen ist, ohne gemined worden zu sein, wurde sie On-Chain nie abgewickelt. Dein Wallet muss möglicherweise erst synchronisiert werden, bevor es die zugehörigen Gelder wieder als ausgebbar anzeigt.

Gehe vor dem erneuten Senden diesen Entscheidungsbaum durch:

1. **Zeigt dein Wallet eine Transaktions-ID an?**
   - Falls nicht, hat das Wallet die Transaktion möglicherweise noch nicht erstellt oder gesendet. Prüfe den Synchronisierungsstatus, die Internetverbindung, die Wallet-Version und etwaige Fehlermeldungen.
   - Falls ja, kopiere die Transaktions-ID und fahre fort.
2. **Ist die Transaktion in einem Block bestätigt?**
   - Falls ja, warte die Anzahl der Bestätigungen ab, die dein Wallet, deine Börse, dein Händler oder der Dienst verlangt.
   - Falls nicht, fahre fort.
3. **Ist die Ablaufhöhe der noch nicht geminten Transaktion bereits überschritten, sofern sie ungleich null ist?**
   - Falls nicht, sende dieselbe Zahlung noch nicht manuell erneut. Die ursprüngliche Transaktion kann noch bestätigt werden.
   - Falls ja, lasse das Wallet synchronisieren und prüfe, dass die ursprüngliche Transaktion nicht bei oder vor dieser Höhe gemined wurde. Befolge dann die Hinweise des Wallets, um bei Bedarf einen Ersatz zu erstellen.
4. **Wird die Transaktion auf einem Server oder Explorer angezeigt, auf einem anderen aber nicht?**
   - Behandle dies als Problem mit der Netzwerksichtbarkeit und nicht als Beweis, dass die Transaktion fehlgeschlagen ist. Verschiedene Knoten können unterschiedliche Mempool-Ansichten haben.
   - Warte, synchronisiere dein Wallet erneut oder wechsle zu einem anderen vertrauenswürdigen Server, falls dein Wallet das unterstützt.
5. **Ist die Transaktion verschwunden, nachdem sie als bestätigt angezeigt wurde?**
   - Eine kurze Reorganisation der Blockchain kann eine Transaktion vorübergehend aus der besten Chain entfernen.
   - Warte auf weitere Blöcke. Wird die Transaktion wieder aufgenommen, warte weiter auf Bestätigungen. Wird sie nicht wieder aufgenommen und läuft später ab, erstelle eine neue Transaktion.
6. **Fordert dich das Wallet auf, die Transaktion erneut zu senden?**
   - Befolge die aktuellen Hinweise des Wallets erst, nachdem du geprüft hast, dass die vorherige Transaktion abgelaufen, fehlgeschlagen oder nicht mehr gültig ist.
   - Wenn du unsicher bist, frage den Support, bevor du erneut sendest.

## Ausstehend, abgelaufen, verworfen und durch Reorganisation entfernt

- **Ausstehend** bedeutet, dass die Transaktion erstellt oder gesendet, aber noch nicht in einen Block gemined wurde.
- **Abgelaufen** bedeutet, dass die Ablaufhöhe der Transaktion überschritten wurde. Gemäß ZIP 203 kann eine Transaktion mit Ablaufhöhe nach dieser Höhe nicht mehr gemined werden.
- **Verworfen** bedeutet, dass ein oder mehrere Knoten die Transaktion nicht mehr in ihrem Mempool behalten. Das kann durch Ablauf, niedrige Gebühren, Mempool-Richtlinien, Neustarts oder Unterschiede bei der Weiterleitung geschehen.
- **Durch Reorganisation entfernt** bedeutet, dass ein Block, der die Transaktion zuvor enthielt, nicht mehr Teil der besten Chain ist. Die Transaktion kann später erneut gemined werden oder wieder ausstehend sein, sofern sie noch gültig ist.

## Wann du nicht erneut senden solltest

Sende eine Transaktion nicht sofort erneut, nur weil sie aussteht, langsam ist oder in einem Explorer fehlt. Zu frühes erneutes Senden kann zu Verwirrung führen und je nachdem, wie das Wallet die neue Zahlung erstellt, das Risiko einer doppelten Zahlung mit sich bringen.

Warte zunächst oder wende dich an den Support, wenn:

- Die Transaktion eine Transaktions-ID hat und noch nicht abgelaufen ist.
- Ein Server sie anzeigt, ein anderer aber nicht.
- Sie vor Kurzem gemined wurde, nach einer möglichen Reorganisation aber Bestätigungen verloren hat.
- Der empfangende Dienst die Bestätigungen noch zählt.
- Dein Wallet noch synchronisiert wird.

In der Regel ist es sicherer, erst dann erneut zu senden, wenn das Wallet die Transaktion eindeutig als abgelaufen oder fehlgeschlagen markiert oder der Support bestätigt hat, dass die ursprüngliche Transaktion nicht mehr bestätigt werden kann.

## Datenschutzfreundliche Prüfungen

Du kannst den grundlegenden Transaktionsstatus prüfen, ohne mehr Informationen als nötig preiszugeben:

- Prüfe, ob dein Wallet vollständig synchronisiert ist.
- Prüfe, ob die Wallet-App auf dem neuesten Stand ist.
- Prüfe, ob die Transaktion eine Transaktions-ID hat.
- Prüfe, ob die Transaktion bestätigt ist, aussteht, abgelaufen oder fehlgeschlagen ist.
- Prüfe die aktuelle Blockhöhe und vergleiche sie mit der Ablaufhöhe der Transaktion, sofern dein Wallet diese anzeigt.
- Bei transparenten Transaktionen kann ein Blockchain-Explorer die öffentliche Transaktion, Adressen, Beträge und Bestätigungen anzeigen.
- Bei abgeschirmten Transaktionen kann ein Blockchain-Explorer anzeigen, dass eine Transaktion existiert, aber weder Absender, Empfänger, Betrag noch Memo der abgeschirmten Transaktion offenlegen.

## Was du nicht öffentlich teilen solltest

Veröffentliche Folgendes niemals in öffentlichen Chats, sozialen Medien oder einem Issue-Tracker:

- Seed-Phrase oder Wiederherstellungsphrase
- Ausgabeschlüssel, privater Schlüssel oder Wallet-Backup
- Full Viewing Key
- Screenshots mit Kontoständen, vollständigen Adressen, Memos, QR-Codes oder Details zu Börsenkonten
- Persönliche Ausweisdokumente oder Unterlagen zur Kontowiederherstellung

Eine Transaktions-ID ist auf der Blockchain öffentlich, kann deine Supportanfrage aber dennoch mit deiner Identität verknüpfen. Wenn dir Datenschutz wichtig ist, teile sie nur über einen vertrauenswürdigen Supportkanal.

## Welche Informationen Supportteams benötigen

Wenn du den Support eines Wallets, einer Börse oder eines Dienstes um Hilfe bittest, teile nur die unbedingt nötigen Informationen:

- Name des Wallets oder Dienstes
- App-Version und Betriebssystem
- Ob die Transaktion abgeschirmt, transparent oder zwischen abgeschirmten und transparenten Adressen erfolgt
- Transaktions-ID, falls du sie teilen möchtest
- Ungefähre Sendezeit
- Ob das Wallet vollständig synchronisiert ist
- Der vom Wallet angezeigte aktuelle Status
- Genaue Fehlermeldung, nachdem private Daten entfernt wurden
- Screenshot, auf dem Kontostände, Adressen, Memos und Kontodetails verborgen sind

Supportteams benötigen weder deine Seed-Phrase noch deinen Ausgabeschlüssel, privaten Schlüssel oder vollständigen Viewing Key.

## Häufige Fehler

- **Anzunehmen, dass jedes Wallet, das ZEC aufführt, es privat senden kann.** Einige Multi-Coin-Wallets unterstützen nur die transparente Seite von Zcash. Prüfe, welche Pools das Wallet unterstützt, bevor du dich beim Datenschutz darauf verlässt. Auf der Seite [Wallets](https://zechub.wiki/using-zcash/wallets) ist dies für jede Option aufgeführt.
- **Gelder an eine transparente Adresse auszuzahlen und dort liegen zu lassen.** Die Auszahlung ist öffentlich, und jede spätere Bewegung von dieser Adresse bleibt ebenfalls öffentlich. Schirme die Gelder ab, sobald sie eingegangen sind.
- **Datenschutz als einmalige Einstellung zu behandeln.** Jede Transaktion ist eine separate Entscheidung. Eine heute abgeschirmte Zahlung macht eine transparente Zahlung von letzter Woche nicht rückgängig.
- **Für alles dieselbe transparente Adresse zu verwenden.** Da transparente Aktivitäten dauerhaft sichtbar sind, verknüpft eine wiederverwendete Adresse nach und nach Zahlungen, die nichts miteinander zu tun haben.
- **Mit einer veralteten Standardgebühr zu senden.** Wallets, die ZIP 317 noch nicht übernommen haben, senden möglicherweise weiterhin die alte Pauschalgebühr, sodass eine Transaktion unbestätigt liegen bleibt.
- **Vor dem Ablauf erneut zu senden.** Eine ausstehende Transaktion kann bis zu ihrem Ablauf weiterhin bestätigt werden. Prüfe den Ablaufstatus, bevor du eine weitere Zahlung erstellst.

## Hinweis

Beachte, dass du ZEC am sichersten verwendest, wenn du abgeschirmte Transaktionen nutzt, sofern Sender, Empfänger, Wallet und Dienst sie alle unterstützen. Manche Wallets und Börsen unterstützen [vereinheitlichte Adressen](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20ist,within%20the%20broader%20Zcash%20ecosystem.), die mehrere Zcash-Empfängertypen in einer Adresse bündeln können.

## Ressourcen

- [ZIP 203: Ablauf von Transaktionen](https://zips.z.cash/zip-0203)
- [ZIP 317: Proportionaler Mechanismus für Transfergebühren](https://zips.z.cash/zip-0317)
- [Zcash ZIPs](https://zips.z.cash/)

## Verwandte Seiten

- [Wallets](/using-zcash/wallets) - welche Wallets abgeschirmtes Senden unterstützen und welche nur transparent sind
- [Zahlungsoffenlegungen](/zcash-tech/payment-disclosures) - wie ein Sender ausgewählte Details einer einzelnen abgeschirmten Zahlung nachweisen kann
- [Abgeschirmte Pools](/using-zcash/shielded-pools) - Sapling und Orchard, die Pools, in denen deine abgeschirmten Gelder liegen
- [Memos](/using-zcash/memos) - verschlüsselte Nachrichten, die eine abgeschirmte Transaktion begleiten können
- [Transparente Börsenadressen](/using-zcash/transparent-exchange-addresses) - TEX-Adressen und warum Börsen sie verwenden
- [Verwahrbörsen](/using-zcash/custodial-exchanges) - welche Börsen abgeschirmte Auszahlungen unterstützen

## ZEC-zu-ZAT-Umrechner
