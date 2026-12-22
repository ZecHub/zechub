# Zero to Zero Knowledge: Mnemonische Seed-Phrasen

**Reihe:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Eine mnemonische Seed-Phrase, auch Wiederherstellungsphrase genannt, ist eine Wortliste, die das Geheimnis codiert, aus dem eine Wallet alle ihre Schlüssel ableitet. Wer die Phrase besitzt, kontrolliert die Guthaben. Deshalb bildet sie die Grundlage für die eigenständige Verwahrung. Diese Seite erklärt, wie eine Phrase erzeugt wird, wie daraus Schlüssel und Adressen entstehen und wie man sie sicher aufbewahrt.

## Was eine Seed-Phrase ist

Die meisten Wallets folgen dem Standard **BIP-39**. Eine Phrase beginnt mit zufälligen Daten, der sogenannten Entropie. Je mehr Entropie, desto sicherer die Phrase:

| Entropie | Prüfsumme | Wörter |
|---|---|---|
| 128 Bit | 4 Bit | 12 |
| 256 Bit | 8 Bit | 24 |

BIP-39 definiert auch Zwischenlängen. Viele Zcash Wallets verwenden 24 Wörter. Prüfe in deiner Wallet, welche Länge sie erstellt hat.

## Wie eine 12-Wort-Phrase erzeugt wird

1. **Entropie erzeugen.** Die Wallet generiert 128 Bit aus einer sicheren Zufallsquelle.
2. **Prüfsumme hinzufügen.** Sie hasht die Entropie mit SHA-256 und hängt die ersten 4 Bit des Hashes an. Anhand der Prüfsumme kann eine Wallet beim Wiederherstellen die meisten Tippfehler erkennen.
3. **In 11-Bit-Gruppen aufteilen.** Die 132 Bit (128 + 4) werden in zwölf Gruppen zu je 11 Bit aufgeteilt.
4. **Wörtern zuordnen.** Jede Gruppe ist eine Zahl zwischen 0 und 2047, die ein Wort aus der BIP-39-Wortliste mit genau 2.048 Wörtern auswählt. Wortlisten gibt es in mehreren Sprachen.

Das Ergebnis ist eine für Menschen lesbare Phrase, die man aufschreiben und später wieder eingeben kann.

## Von der Phrase über den Seed zu den Adressen

1. **Phrase zum Seed.** BIP-39 dehnt die Phrase mithilfe von PBKDF2 (HMAC-SHA512, 2.048 Runden) zu einem 64-Byte-Seed (512 Bit) aus. Optional kann eine Passphrase hinzugefügt werden; eine andere Passphrase erzeugt eine völlig andere Wallet.
2. **Vom Seed zum Hauptschlüssel.** Für Zcash leitet ZIP 32 mithilfe von BLAKE2b aus dem Seed einen Hauptschlüssel und einen Chaincode ab. Mit dem Chaincode kann die Wallet hierarchisch untergeordnete Schlüssel ableiten.
3. **Von Schlüsseln zu Adressen.** Aus jedem Ausgabeschlüssel leitet eine Wallet die zugehörigen Viewing Keys und so viele Zahlungsadressen ab, wie sie benötigt.

Die Schlüsselgenerierung ist deterministisch: Dieselbe Phrase erzeugt immer dieselben Schlüssel in derselben Reihenfolge. Dadurch ist eine Wiederherstellung mit jeder kompatiblen Wallet möglich.

## Zcash-spezifische Funktionen

ZIP 32 definiert die hierarchische Schlüsselableitung für die abgeschirmten Pools von Zcash. Da Schlüssel in einem Baum abgeleitet werden, können **Viewing-** und **Ausgabeberechtigungen** für Teile des Baums getrennt delegiert werden, ohne den Haupt-Seed offenzulegen. Aus einem Ausgabeschlüssel leitet die Wallet Folgendes ab:

- einen **vollständigen Viewing Key**, der eingehende und ausgehende Transaktionen einsehen kann,
- einen **eingehenden Viewing Key**, der nur eingehende Transaktionen einsehen kann,
- mehrere **Zahlungsadressen** für die Pools Sapling und Orchard.

Wallets leiten außerdem *interne* Adressen für eigene Vorgänge ab, etwa um Wechselgeld zu empfangen oder transparente Guthaben automatisch abzuschirmen. Diese sind von den Adressen getrennt, die du an Absender weitergibst.

## Wallet-Geburtsdatum

Eine Zcash Wallet muss die Blockchain durchsuchen, um deine Notes zu finden. Die **Geburtshöhe** ist der Block, zu dem die Wallet erstellt wurde. Bewahre sie zusammen mit der Phrase auf: Mit dem korrekten Geburtsdatum muss bei der Wiederherstellung nicht die gesamte Chain durchsucht werden. Ein zu spätes Geburtsdatum kann dazu führen, dass Guthaben übersehen werden.

## Seed-Phrase sicher aufbewahren

- **Auf Papier oder Metall notieren** und offline an mehr als einem sicheren Ort aufbewahren.
- **Niemals weitergeben**, auf einer Website eingeben oder in einer Nachricht verschicken. Kein Wallet-Team und kein Support-Mitarbeiter benötigt sie.
- **Niemals** als Foto, in einer Notizen-App oder im Cloud-Speicher aufbewahren.
- **Die Sicherung testen**, indem du sie mit einem kleinen Betrag in einer neuen Wallet wiederherstellst, bevor du dich darauf verlässt.
- **Die Passphrase separat schützen**, falls du eine verwendest. Geht sie verloren, sind auch die Guthaben verloren.

## Weiterlesen

- [ZIP 32: Abgeschirmte hierarchisch deterministische Wallets](https://zips.z.cash/zip-0032)
- [Zcash Protokollspezifikation](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Mnemonischer Code zur Erzeugung deterministischer Schlüssel](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Guthaben wiederherstellen](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): die gesamte Reihe
