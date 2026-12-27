# Zero to Zero Knowledge: Mnemonische Seed-Phrasen

**Reihe:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Eine mnemonische Seed-Phrase, auch Wiederherstellungsphrase genannt, ist eine Wortliste, die das Geheimnis codiert, aus dem eine Wallet alle ihre Schlüssel ableitet. Wer die Phrase besitzt, kontrolliert die Guthaben. Deshalb bildet sie die Grundlage der Selbstverwahrung. Diese Seite erklärt, wie eine Phrase erzeugt wird, wie daraus Schlüssel und Adressen entstehen und wie man sicher mit ihr umgeht.

## Was eine Seed-Phrase ist

Die meisten Wallets folgen dem Standard **BIP-39**. Eine Phrase beginnt mit zufälligen Daten, der sogenannten Entropie. Je mehr Entropie, desto stärker die Phrase:

| Entropie | Prüfsumme | Wörter |
|---|---|---|
| 128 Bit | 4 Bit | 12 |
| 256 Bit | 8 Bit | 24 |

BIP-39 definiert auch Längen dazwischen. Viele Zcash-Wallets verwenden 24 Wörter. Prüfe in deiner Wallet, welche Länge sie erstellt hat.

## Wie eine 12-Wort-Phrase erzeugt wird

1. **Entropie erzeugen.** Die Wallet erzeugt mithilfe einer sicheren Zufallsquelle 128 Bit.
2. **Prüfsumme hinzufügen.** Sie hasht die Entropie mit SHA-256 und hängt die ersten 4 Bit des Hashes an. So kann eine Wallet beim Wiederherstellen die meisten Tippfehler erkennen.
3. **In 11-Bit-Gruppen aufteilen.** Die 132 Bit (128 + 4) werden in zwölf Gruppen zu je 11 Bit aufgeteilt.
4. **Wörtern zuordnen.** Jede Gruppe ist eine Zahl zwischen 0 und 2047, die ein Wort aus der BIP-39-Wortliste mit genau 2.048 Wörtern auswählt. Wortlisten gibt es in mehreren Sprachen.

Das Ergebnis ist eine menschenlesbare Phrase, die aufgeschrieben und später wieder eingegeben werden kann.

## Von der Phrase über den Seed zu den Adressen

1. **Phrase zum Seed.** BIP-39 erweitert die Phrase mithilfe von PBKDF2 (HMAC-SHA512, 2.048 Durchläufe) zu einem 64 Byte (512 Bit) großen Seed. Eine optionale Passphrase kann einbezogen werden; eine andere Passphrase erzeugt eine völlig andere Wallet.
2. **Vom Seed zum Master-Schlüssel.** Für Zcash leitet ZIP 32 mithilfe von BLAKE2b aus dem Seed einen Master-Schlüssel und einen Chain-Code ab. Der Chain-Code ermöglicht es der Wallet, hierarchisch untergeordnete Schlüssel abzuleiten.
3. **Von Schlüsseln zu Adressen.** Aus jedem Ausgabeschlüssel leitet eine Wallet die zugehörigen Ansichtsschlüssel und so viele Zahlungsadressen ab, wie sie benötigt.

Die Schlüsselgenerierung ist deterministisch: Dieselbe Phrase erzeugt immer dieselben Schlüssel in derselben Reihenfolge. Dadurch ist eine Wiederherstellung mit jeder kompatiblen Wallet möglich.

## Zcash-spezifische Funktionen

ZIP 32 legt die hierarchische Schlüsselableitung für die abgeschirmten Pools von Zcash fest. Da Schlüssel in einer Baumstruktur abgeleitet werden, können **Ansichts-** und **Ausgabeberechtigungen** für Teile des Baums getrennt delegiert werden, ohne den Master-Seed preiszugeben. Aus einem Ausgabeschlüssel leitet die Wallet Folgendes ab:

- einen **vollständigen Ansichtsschlüssel**, mit dem eingehende und ausgehende Transaktionen sichtbar sind,
- einen **eingehenden Ansichtsschlüssel**, mit dem nur eingehende Transaktionen sichtbar sind,
- eine Reihe von **Zahlungsadressen** für die Pools Sapling und Orchard.

Wallets leiten außerdem *interne* Adressen für eigene Vorgänge ab, etwa um Wechselgeld zu empfangen oder transparente Guthaben automatisch abzuschirmen. Diese sind von den Adressen getrennt, die du Absendern gibst.

## Wallet-Geburtstag

Eine Zcash-Wallet muss die Blockchain durchsuchen, um deine Notes zu finden. Die **Geburtstags-Höhe** ist der Block, bei dem die Wallet erstellt wurde. Bewahre sie zusammen mit der Phrase auf: Wird bei der Wiederherstellung der richtige Geburtstag angegeben, muss nicht die gesamte Chain durchsucht werden. Liegt der angegebene Geburtstag zu spät, können Guthaben übersehen werden.

## Eine Seed-Phrase sicher aufbewahren

- **Auf Papier oder Metall notieren** und offline an mehr als einem sicheren Ort aufbewahren.
- **Niemals weitergeben**, auf einer Website eingeben oder per Nachricht versenden. Kein Wallet-Team und kein Support-Mitarbeiter benötigt sie.
- **Niemals speichern** in einem Foto, einer Notiz-App oder einem Cloud-Speicher.
- **Die Sicherung testen**, indem du sie mit einem kleinen Betrag in einer neuen Wallet wiederherstellst, bevor du dich darauf verlässt.
- **Die Passphrase separat schützen**, falls du eine verwendest. Geht sie verloren, sind auch die Guthaben verloren.

## Weiterlesen

- [ZIP 32: Abgeschirmte hierarchische deterministische Wallets](https://zips.z.cash/zip-0032)
- [Zcash Protokollspezifikation](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Mnemonischer Code zur Erzeugung deterministischer Schlüssel](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Guthaben wiederherstellen](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): die gesamte Reihe
