[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Unified_Addresses.md)

# Validierung einheitlicher Adressen (ZIP 316)

## Kurzfassung

- Eine einheitliche Adresse (UA) ist eine Zeichenfolge, die einen oder mehrere Empfänger enthält: transparent, Sapling oder Orchard.
- Das Decodieren umfasst vier Schritte: Bech32m, inverse F4Jumble-Transformation, eine Padding-Prüfung und das Parsen der Empfänger.
- Eine Zeichenfolge kann sich decodieren lassen und trotzdem ungültig sein. ZIP 316 enthält Regeln, die jede Software, die Adressen verarbeitet, durchsetzen muss.
- Adressen, die mit `u1` beginnen, folgen Revision 0 von ZIP 316, das den Status „Active“ hat. Revision 2 fügt die Präfixe `zu` und `tu` hinzu und ist im Dezember 2026 weiterhin ein Draft.
- Es gibt keinen Empfängertyp für Ironwood. Seit NU6.3 senden Wallets Zahlungen an einen Orchard-Empfänger an den Ironwood-Pool.

## Grundlagen

Dies ist ein Lernleitfaden. Er enthält weder einen Decoder noch eine Zahlungslibrary. Wenn reale Gelder verarbeitet werden, folge [ZIP 316](https://zips.z.cash/zip-0316) und verwende die unten verlinkten, gepflegten Implementierungen.

### Warum das Decodieren von Bech32m nicht ausreicht

Eine UA wird in Bech32m geschrieben, aber die darin enthaltenen Bytes sind durcheinandergebracht. Vor der Kodierung wendet ZIP 316 auf die gesamte Nutzlast eine umkehrbare Transformation namens **F4Jumble** an. Jede Änderung an der Nutzlast wirkt sich auf die gesamte Nutzlast aus.

Dies schützt vor zwei Angriffen. Beim ersten erstellt ein Angreifer eine Adresse, deren erste und letzte Zeichen mit deinen übereinstimmen. Beim zweiten verändert ein Angreifer deine Adresse so, dass sie sich weiterhin decodieren lässt, aber ihren abgeschirmten Empfänger verliert. F4Jumble macht beide Angriffe erheblich aufwendiger.

Der Schutz funktioniert nur, wenn deine Software jeden Decodierschritt und jede Prüfung ausführt.

### Schritt 1: Bech32m decodieren und das Netzwerk prüfen

- Lies den Human-Readable Part (HRP), den Text vor dem letzten `1`. Für Revision 0 lautet er im Mainnet `u` und im Testnet `utest`. Mainnet-Adressen beginnen mit `u1`.
- Prüfe die Bech32m-Prüfsumme. Lehne Zeichenfolgen ab, deren Prüfsumme nur als Bech32 gültig ist.
- Lehne Zeichenfolgen ab, die Groß- und Kleinbuchstaben mischen.
- Deaktiviere die 90-Zeichen-Grenze des ursprünglichen Bech32-Standards, da UAs üblicherweise länger sind.
- Wandle die 5-Bit-Werte in 8-Bit-Bytes um. Übrig gebliebene Bits müssen null sein, und es dürfen höchstens vier sein.

### Schritt 2: F4Jumble rückgängig machen

F4Jumble ist eine Feistel-Konstruktion mit 4 Runden, die auf der Hashfunktion BLAKE2b basiert.

- **Eingabelänge:** ZIP 316 akzeptiert 38 bis 4.194.368 Bytes. Revision 0 setzte die Mindestlänge ursprünglich auf 48 Bytes; beide Mindestlängen sind für eine Adresse nach Revision 0 zulässig.
- **Aufteilung:** Der linke Teil umfasst `min(64, floor(length / 2))` Bytes; der rechte Teil besteht aus dem Rest.
- **Hashfunktionen:** G und H verwenden die Personalisierungspräfixe `UA_F4Jumble_G` und `UA_F4Jumble_H`, gefolgt von der Rundennummer und bei G zusätzlich einem Blockzähler.
- **Reihenfolge:** Bei der Kodierung werden G(0), H(0), G(1), H(1) ausgeführt. Bei der Decodierung werden H(1), G(1), H(0), G(0) ausgeführt.

### Schritt 3: Das Padding prüfen und entfernen

Vor dem Durcheinanderbringen fügt der Encoder am Ende 16 Bytes hinzu: den HRP in kleingeschriebenem ASCII, aufgefüllt mit Nullbytes.

- Vergleiche die letzten 16 Bytes mit dem Padding, das du für den HRP aus Schritt 1 erwartest.
- Wenn sie nicht übereinstimmen, lehne die Adresse ab; stimmen sie überein, entferne sie.

### Schritt 4: Die Elemente parsen

Die verbleibenden Bytes sind eine Liste von `(typecode, length, content)`-Elementen. Typecode und Länge sind compactSize-Ganzzahlen, die bei kleinen Werten jeweils ein Byte belegen. Beide dürfen höchstens `0x2000000` betragen. Lehne größere Werte ab.

| Typecode | Empfänger | Inhaltliche Länge |
|---|---|---|
| `0x00` | Transparent (P2PKH) | 20 Bytes |
| `0x01` | Transparent (P2SH) | 20 Bytes |
| `0x02` | Sapling | 43 Bytes |
| `0x03` | Orchard | 43 Bytes |

Prüfe, ob die Länge jedes bekannten Empfängers mit der Tabelle übereinstimmt. Lehne abgeschnittene Elemente und zusätzliche Bytes am Ende ab.

### An welchen Empfänger soll gezahlt werden?

Der Sender muss den am meisten bevorzugten Empfängertyp verwenden, den er unterstützt: Orchard, dann Sapling, dann transparent. ZIP 316 erlaubt es Benutzern nicht, diese Reihenfolge zu ändern, außer bei Experimenten, für die sie sich ausdrücklich entschieden haben.

Zwei Netzwerk-Upgrades beeinflussen die weiteren Schritte:

- **NU6.3 (28. Juli 2026).** Eine Zahlung an einen externen Orchard-Empfänger muss an den Ironwood-Pool gehen ([ZIP 326](https://zips.z.cash/zip-0326)). Das Adressformat hat sich nicht geändert.
- **NU8 (17. Dezember 2026).** Es können keine neuen Werte mehr in den Sapling-Pool gelangen. Daher können Wallets ein Sapling-Output nur aus Sapling-Notes finanzieren. Wallets sollten außerdem keine Sapling-Empfänger mehr in neue UAs aufnehmen ([ZIP 219](https://zips.z.cash/zip-0219)).

### Regeln zum Ablehnen von `u1`-Adressen

Lehne die gesamte Adresse ab, wenn eine der folgenden Bedingungen zutrifft:

- **Kein abgeschirmter Empfänger.** Eine Adresse nach Revision 0 benötigt mindestens einen Sapling- oder Orchard-Empfänger. Ein unbekanntes Element zählt nicht.
- **Doppelte Typecodes.** Jeder Typecode darf nur einmal vorkommen.
- **Falsche Reihenfolge.** Die Elemente müssen in aufsteigender Typecode-Reihenfolge angeordnet sein.
- **Zwei transparente Empfänger.** Eine Adresse kann P2PKH oder P2SH enthalten, aber nicht beides.
- **Ungültiger Inhalt.** Jeder erkannte Empfänger muss gemäß seinen eigenen Kodierungsregeln gültig sein.
- **Fehlerhafte Struktur.** Dazu gehören falsches Padding, falsche Länge, abgeschnittene Elemente und nachfolgende Bytes.
- **Ein Typecode, der verstanden werden MUSS.** Elemente von `0xE0` bis `0xFC` sind in einer Adresse nach Revision 0 nicht zulässig, selbst wenn deine Software ihre Bedeutung kennt.

Ignoriere andere Elemente, die du nicht erkennst. So können ältere Wallets Adressen mit neueren Empfängertypen lesen.

### Metadatenelemente

Typecodes von `0xC0` bis `0xFC` sind Metadaten vorbehalten, also Informationen, die keine Empfänger darstellen. Ein Sender darf niemals ein Metadatenelement als Zahlungsziel auswählen.

| Typecode | Bedeutung | Vorgehen bei einer Adresse |
|---|---|---|
| `0xC0` | Geburtstagshöhe, nur für Viewing Keys | Ignorieren |
| `0xC1`, `0xC2` | Schlüsselableitungsdaten, nur für vollständige Viewing Keys | Ignorieren |
| `0xC3` bis `0xDF` | Nicht zugewiesen | Ignorieren |
| `0xE0` | Ablaufhöhe der Adresse | Nur bei Revision 2: anwenden oder Adresse ablehnen |
| `0xE1` | Ablaufzeit der Adresse | Nur bei Revision 2: anwenden oder Adresse ablehnen |
| `0xE2` | Post-Quanten-Indexzuordnung, nur für Viewing Keys | In Adressen nicht zulässig |
| `0xE3` bis `0xFC` | Nicht zugewiesen | Adresse ablehnen |

### Was sich mit Revision 2 ändert

Revision 2 von ZIP 316 ist ein Draft, daher können sich Details noch ändern. Revision 1 wurde zurückgezogen.

| | Revision 0 | Revision 2 `zu` | Revision 2 `tu` |
|---|---|---|---|
| Mainnet-Präfix | `u1` | `zu1` | `tu1` |
| Transparente Empfänger | Optional | Nicht zulässig | Zulässig |
| Abgeschirmter Empfänger erforderlich | Ja | In der Praxis ja | Nein |
| Ablaufmetadaten | Nicht zulässig | Zulässig | Zulässig |

An den neuen Präfixen lässt sich bereits an den ersten Buchstaben erkennen, ob eine Adresse transparente Gelder empfangen kann.

NU8 führte außerdem transparente Outputs ein, die durch Post-Quanten-Signaturen (PQ) geschützt sind. [ZIP 273](https://zips.z.cash/zip-0273), ebenfalls ein Draft, weist ihnen vorläufig den Empfänger-Typecode `0x04` mit einem Inhalt von 33 Bytes zu. Ersteller dürfen ihn nur in einer Adresse nach `tu` platzieren, entweder allein oder zusammen mit einem Orchard-Empfänger. Bei Adressen nach ZIP 48 mit Schwellenwert (Multisignatur) muss der PQ-Empfänger der einzige Empfänger sein.

### Empfehlungen für Entwickler

- **Verwende für reale Gelder gepflegte Libraries.** Für eine Web-App kannst du in Erwägung ziehen, den Crate Rust `zcash_address` zu WebAssembly zu kompilieren, statt einen Decoder in JavaScript zu schreiben.
- **Vergleiche die decodierten Empfänger.** Zwei unterschiedliche UA-Zeichenfolgen können denselben Empfänger enthalten. Ein Vergleich nur der Zeichenfolgen kann daher eine Übereinstimmung übersehen.
- **Zeige genügend von der Adresse an.** Wenn du eine UA auf dem Bildschirm kürzt, verlangt ZIP 316, dass mindestens die ersten 20 Zeichen angezeigt werden.
- **Teste mit den offiziellen Testvektoren.** Betrachte einen selbst geschriebenen Parser als Lernprojekt, bis er diese Tests besteht.

### Glossar

| Begriff | Bedeutung |
|---|---|
| Unified address (UA) | Eine Adresszeichenfolge, die einen oder mehrere Empfänger enthält |
| Receiver | Die Daten, die erforderlich sind, um jemandem über ein bestimmtes Protokoll Geld zu senden |
| Item | Ein Eintrag in einer UA: ein Empfänger oder ein Metadatenbestandteil |
| Typecode | Die Nummer, die den Typ eines Elements angibt |
| Consumer | Software, die eine Adresse liest, zum Beispiel eine Wallet, die Geld sendet |
| Producer | Software, die eine Adresse erstellt |
| HRP | Human-Readable Part, das Präfix, das Adresstyp und Netzwerk angibt |
| Bech32m | Die Textkodierung für UA-Zeichenfolgen |
| F4Jumble | Der umkehrbare Verschleierungsschritt, der eine UA vor Manipulation schützt |
| Malleability | Die Möglichkeit, eine Adresse ohne die Schlüssel ihres Besitzers in eine andere gültige Adresse umzuwandeln |

## Visualisierung / Analogie

Stell dir eine UA als versiegelten Umschlag mit mehreren beschrifteten Karten darin vor. Jede Karte ist eine andere Möglichkeit, derselben Person Geld zu senden.

Um sie zu verwenden, öffnest du den Umschlag (Bech32m), bringst den durcheinandergebrachten Inhalt wieder in die richtige Reihenfolge (F4Jumble), prüfst das Siegel (das Padding) und liest die Karten (die Empfänger). Wenn das Siegel beschädigt ist oder eine Karte doppelt vorkommt, lehne den ganzen Umschlag ab.

## Häufige Fehler

- **Nach Bech32m aufhören.** Eine gültige Prüfsumme sagt nichts über die darin enthaltenen Empfänger aus.
- **Die Typecode-Reihenfolge mit der Zahlungsreihenfolge verwechseln.** Die Elemente werden in aufsteigender Typecode-Reihenfolge gespeichert. Die Zahlungspräferenz ist eine separate Liste, die mit Orchard beginnt.
- **Nach einem Ironwood-Empfänger suchen.** Der Orchard-Empfänger (`0x03`) deckt beide Pools ab, da ein Empfänger zum Protokoll gehört.
- **Die Regeln von Revision 2 auf eine Adresse nach `u1` anwenden.** Ablaufmetadaten sind nur mit den Präfixen `zu` und `tu` gültig.

## Ressourcen

- [ZIP 316: Einheitliche Adressen und einheitliche Viewing Keys](https://zips.z.cash/zip-0316)
- Crate [`zcash_address`](https://github.com/zcash/librustzcash/tree/main/components/zcash_address) und seine [Testvektoren für einheitliche Adressen](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)
- Crate [`f4jumble`](https://github.com/zcash/librustzcash/tree/main/components/f4jumble) und seine [Testvektoren](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
- [ZIP 326: Folgen von NU6.3 für Wallets](https://zips.z.cash/zip-0326) (Draft)
- [ZIP 219: Deaktivierung des Hinzufügens neuer Werte zum Sapling-Chain-Value-Pool](https://zips.z.cash/zip-0219) (Draft-Status, seit NU8 im Mainnet aktiv)
- [ZIP 273: Post-Quanten-Protokoll für transparente Transaktionen](https://zips.z.cash/zip-0273) (Draft-Status, seit NU8 im Mainnet aktiv)

## Verwandte Seiten

- [Einheitliche Adressen](/using-zcash/unified-addresses): der Benutzerleitfaden ohne die Details zur Kodierung.
- [Zcash Adressen](/zero-to-zero-knowledge/zcash-addresses): eine Einführung in Adresstypen für Einsteiger.
- [Visualisierung von Zcash-Adressen](/guides/visualizing-zcash-addresses): Beispiele für UAs mit unterschiedlichen Empfängern.
- [Viewing Keys](/zcash-tech/viewing-keys): die Schlüssel, die dieselbe Kodierung nach ZIP 316 verwenden.
- [Orchard](/zcash-tech/orchard): das Protokoll hinter dem Empfänger `0x03`.
- [Ironwood](/zcash-tech/ironwood): der Pool, der diese Zahlungen nun empfängt.
- [NU8](/zcash-tech/nu8): das Upgrade, durch das Sapling für neue Werte geschlossen wurde.
