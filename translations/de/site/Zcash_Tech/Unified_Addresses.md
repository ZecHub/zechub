# Unified Addresses

> Eine Adresse, über die du auf verschiedene Arten Zahlungen empfangen kannst. Dein Wallet und das Wallet des Absenders wählen automatisch die beste Möglichkeit.

## Kurzfassung

- Eine Unified Address (UA) bündelt mehrere Empfangsadressen, etwa geschützte und transparente, in einer einzigen Zeichenfolge.
- Das Wallet des Absenders wählt die privateste Empfangsadresse, die es unterstützt. Die Reihenfolge ist Orchard, dann Sapling, dann transparent.
- Eine UA muss mindestens eine geschützte Empfangsadresse enthalten (ZIP 316, Revision 0).
- UAs im Mainnet beginnen mit `u1`. Ein Entwurf für eine Revision von ZIP würde das ändern. Wenn du dich auf Präfixe verlässt, prüfe daher ZIP.

## Warum es Unified Addresses gibt

Vor UAs musste man zwischen transparenten, Sapling- und Orchard-Adressen wählen, und Absender mussten wissen, welchen Pool der Empfänger nutzte. Eine UA macht diese Entscheidung überflüssig: Du gibst eine einzige Adresse weiter, und neue Empfangsadresstypen können später hinzukommen, ohne dass du eine Adresse in einem neuen Format weitergeben musst.

## Status von ZIP 316

| Revision | Status | Mainnet-Adresspräfix |
|---|---|---|
| Revision 0 | Aktiv | `u1` (HRP `u`) |
| Revision 1 | Zurückgezogen | Nicht in Verwendung |
| Revision 2 | Entwurf | `zu` für Adressen mit ausschließlich geschützten Empfangsadressen, `tu` für Adressen mit einer transparenten Empfangsadresse |

Revision 2 wurde nicht übernommen. Im Entwurf darf eine `zu`-Adresse keine transparenten Empfangsadressen enthalten. So lässt sich der Adresse ansehen, ob bei ihrer Verwendung Informationen on-chain preisgegeben werden könnten. Außerdem ändert der Entwurf die Viewing-Key-Präfixe in `uvf` und `uvi`. Bis er übernommen wird, beschreibt alles Folgende Revision 0.

## Was ist mit Ironwood?

ZIP 316 definiert keine separate Ironwood-Empfangsadresse. Laut dem [ZODL-Leitfaden zu Ironwood](https://support.zodl.com/article/56-what-is-the-ironwood-shielded-pool) bleiben deine vorhandenen geschützten Guthaben in Orchard, bis du sie verschiebst; deine Adressen ändern sich nicht. Siehe [Ironwood](/zcash-tech/ironwood).

## Für Entwickler: der Aufbau einer UA
*Dies ist eine Einführung, kein fertiger Decoder und keine Payment-Bibliothek zum Kopieren. Sie erklärt den Aufbau einer Unified Address, damit du verstehst, was gepflegte Bibliotheken im Hintergrund tun. Bei allem, was mit echten Guthaben arbeitet, halte dich an die [ZIP-316-Spezifikation](https://zips.z.cash/zip-0316) und die unten verlinkten offiziellen Implementierungen.*

### Das Grundprinzip

Eine Unified Address (UA) ist eine einzelne Adresszeichenfolge, die eine oder mehrere Empfangsadressen enthält: **transparent**, **Sapling** oder **Orchard**. Das zahlende Wallet wählt die beste unterstützte Empfangsadresse aus.

Stell dir eine UA als versiegelten Umschlag mit mehreren beschrifteten Karten vor. Jede Karte steht für eine andere Möglichkeit, dich zu erreichen. Um eine Adresse zu prüfen, muss eine Anwendung:

1. **Den Umschlag öffnen:** Die Textzeichenfolge decodieren.
2. **Den Inhalt entscramblen:** Die schützende Durchmischung (**F4Jumble**) rückgängig machen.
3. **Jede Karte lesen:** Die einzelnen Empfangsadressen extrahieren.
4. **Die Protokollregeln durchsetzen:** Einträge entsprechend dem Bereich ihres Typcodes ignorieren oder zurückweisen.

---

### Warum es nicht reicht, „einfach Bech32m zu decodieren“

Eine UA verwendet die Bech32m-Textcodierung. Das bloße Decodieren von Bech32m legt die verwendbaren Empfangsadressen jedoch nicht offen.

ZIP-316 durchmischt die Nutzdaten vor dem Codieren absichtlich mit **F4Jumble**. ZIP nennt dafür zwei Ziele: eine annähernde Resistenz gegen Second-Preimage-Angriffe und Nichtveränderbarkeit. In der Praxis wird es dadurch unpraktikabel, einen Teil einer Adresse zu verändern und dabei Präfix und Suffix gültig aussehen zu lassen.

> **Wichtige Regel:** Der Schutz vor unbemerkten Veränderungen funktioniert nur, wenn deine Anwendung den vollständigen Decodierungs- und Validierungsablauf ausführt. Eine nur teilweise Decodierung beseitigt den Schutz, während sämtliche Risiken bestehen bleiben.

---

### Der Decodierungsablauf, Schritt für Schritt

### Schritt 1: Bech32m decodieren und das Netzwerk prüfen
- **Lesbarer Teil (HRP):** `u` kennzeichnet das Mainnet; `utest` kennzeichnet das Testnet. *(Mainnet-UAs beginnen mit `u1`, wobei `1` das Bech32-Trennzeichen ist. Dies ist Revision 0 von ZIP; der Entwurf für Revision 2 verwendet andere Präfixe.)*
- **Längenbegrenzung:** Standard-Bech32m setzt eine Grenze von 90 Zeichen durch. UAs überschreiten diese Grenze üblicherweise. Deshalb müssen die standardmäßigen Längenprüfungen im Decoder deaktiviert werden.
- Die 5-Bit-Bech32m-Wörter wieder in standardmäßige 8-Bit-Bytes umwandeln.

### Schritt 2: F4Jumble umkehren
F4Jumble ist ein Feistel-Netzwerk mit vier Runden, das auf BLAKE2b basiert:
- **Länge der linken Hälfte:** `min(64, floor(length / 2))` Bytes. Die Obergrenze von 64 Bytes entspricht der maximalen Ausgabegröße von BLAKE2b. Die rechte Hälfte enthält die übrigen Nutzdaten.
- **Hashfunktionen:** G und H wechseln sich ab und verwenden feste Personalisierungskennungen (`UA_F4Jumble_G` und `UA_F4Jumble_H`).
- **Reihenfolge der Runden:** Beim Codieren lautet die Reihenfolge G(0) → H(0) → G(1) → H(1). Beim Umkehren der Durchmischung lautet sie H(1) → G(1) → H(0) → G(0).
- **Bereichsprüfung:** Eingaben zurückweisen, die außerhalb der Größenbeschränkungen für Nutzdaten von ZIP-316 liegen.

### Schritt 3: Padding entfernen und den HRP prüfen
Vor der Durchmischung hängt der Encoder 16 Bytes an, die den HRP enthalten und mit Nullen aufgefüllt sind.
- Nach dem Rückgängigmachen der Durchmischung die letzten 16 Bytes entfernen.
- Prüfen, ob der eingebettete HRP dem erwarteten Netzwerk entspricht (`u` oder `utest`). So wird verhindert, dass Testnet-Adressen versehentlich im Mainnet akzeptiert werden.

### Schritt 4: Empfangsadressen extrahieren
Die verbleibenden Nutzdaten bestehen aus `(typecode, length, content)`-Einträgen. Typcode und Länge werden darin als Compact-Size-Ganzzahlen gespeichert (bei kleinen Werten in einem einzigen Byte). Bekannte Typcodes für Empfangsadressen:

| Typcode | Empfangsadresstyp  | Inhaltslänge  |
| :------- | :------------------ | :------------- |
| `0x00`   | Transparent (P2PKH) | 20 Bytes       |
| `0x01`   | Transparent (P2SH)  | 20 Bytes       |
| `0x02`   | Sapling             | 43 Bytes       |
| `0x03`   | Orchard             | 43 Bytes       |

Darüber hinaus reserviert ZIP-316 zwei weitere Bereiche für die Vorwärtskompatibilität:

- **`0xC0`–`0xDF` (Metadaten, deren Verständnis nicht zwingend ist):** Anwendungen müssen Metadateneinträge in diesem Bereich ignorieren, wenn sie sie nicht kennen.
- **`0xE0` und `0xE1` (zugewiesene Ablauf-Metadaten, deren Verständnis zwingend ist):** Das aktuelle Register von ZIP-316 weist diese Typcodes der Ablaufhöhe und dem Ablaufzeitpunkt einer Adresse zu. Anwendungen müssen diese Einträge verstehen oder die Adresse zurückweisen.
- **`0xE2`–`0xFC` (nicht zugewiesene Metadaten, deren Verständnis zwingend ist):** Anwendungen müssen die Adresse zurückweisen, wenn sie auf einen unbekannten Eintrag in diesem Bereich stoßen.

Bei bekannten Empfangsadresstypen muss geprüft werden, ob die codierte Länge der für den Typ festgelegten Inhaltslänge entspricht. Bei Metadateneinträgen bestimmt ihre codierte Compact-Size-Länge die Inhaltslänge. Unvollständige Einträge oder zusätzliche Bytes am Ende müssen zur Zurückweisung führen.

**Bevorzugte Reihenfolge der Empfangsadressen.** Sobald eine Adresse erfolgreich geparst wurde, sollte ein Wallet oder Zahlungstool die beste Empfangsadresse in dieser Reihenfolge wählen: Orchard, dann Sapling, dann transparent.

---

### Zwingende Zurückweisungsregeln von ZIP-316

**Eine erfolgreich decodierte Adresse ist nicht automatisch gültig.** Offizielle Zcash-Wallets weisen Adressen, die gegen die folgenden Regeln verstoßen, strikt zurück. Web-Tools müssen sie ebenfalls zurückweisen, um fehlgeschlagene Zahlungen zu verhindern:

- **Fehlende geschützte Empfangsadressen:** Die Adresse **muss** mindestens eine Sapling- oder Orchard-Empfangsadresse enthalten. Eine UA mit ausschließlich transparenten Empfangsadressen ist gemäß ZIP-316 ungültig.
- **Doppelte Typcodes:** Jeder Empfangsadresstyp darf höchstens einmal vorkommen.
- **Unsortierte Typcodes:** Empfangsadressen müssen in streng aufsteigender Typcode-Reihenfolge erscheinen.
- **Widersprüchliche transparente Empfangsadressen:** Eine UA darf entweder P2PKH oder P2SH enthalten, aber **niemals beides**.
- **Fehlerhafte Einträge oder fehlerhaftes Padding:** Nicht übereinstimmende Netzwerkpräfixe, unvollständige Nutzdaten oder abweichende Längen müssen zur sofortigen Zurückweisung führen.
- **Unbekannte Typcodes:** Anwendungen müssen unbekannte Einträge ignorieren, außer Einträgen im Bereich der Metadaten, deren Verständnis zwingend ist (`0xE0`–`0xFC`). Diese müssen sie zurückweisen, wenn sie sie nicht kennen. Im aktuellen Register sind `0xE0` und `0xE1` als Ablauftypen zugewiesen, während `0xE2`–`0xFC` nicht zugewiesen sind. Unabhängig davon muss jede Adresse zurückgewiesen werden, die eine der oben genannten zwingenden Gültigkeitsregeln nicht erfüllt, einschließlich der Anforderung, eine Sapling- oder Orchard-Empfangsadresse zu enthalten.

---

### Bewährte Vorgehensweisen für Entwickler

- **Vergleiche geparste Empfangsadressen, nicht rohe Zeichenfolgen.** Decodiere Adressen, bevor du sie auf Gleichheit prüfst.
- **Verwende für alles, was mit Guthaben arbeitet, gepflegte Bibliotheken.** Kompiliere offizielle Rust-Crates (wie `zcash_address`) nach WebAssembly, statt eigene JavaScript-Decoder einzusetzen.
- **Sei bei selbst geschriebenen Parsern vorsichtig.** Wenn du zum Lernen einen Parser schreibst, betrachte ihn als Lernprojekt und teste ihn anhand der offiziellen Testvektoren unten, bevor du ihm irgendetwas anvertraust.

---

### Offizielle Spezifikationen und Referenzimplementierungen

- **[ZIP-316: Unified Addresses und Viewing Keys](https://zips.z.cash/zip-0316)**
- **[zcash_address-Crate (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/zcash_address)**
- **[f4jumble-Crate (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/f4jumble)**
- **Offizielle Testvektoren:**
  - [F4Jumble-Testvektoren](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
  - [Unified-Address-Testvektoren](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)

---

## Häufige Fragen

<FaqItem q="Do I need a new address after Ironwood?">

Nein. ZODL besagt, dass sich bestehende Adressen nicht ändern.

</FaqItem>

<FaqItem q="Can a UA contain only a transparent receiver?">

Nicht unter Revision 0. Sie muss mindestens eine Sapling- oder Orchard-Empfangsadresse enthalten; eine UA mit ausschließlich transparenten Empfangsadressen ist ungültig.

</FaqItem>

<FaqItem q="Will my u1 address stop working if revision 2 is adopted?">

Dazu macht ZIP keine Aussage. Revision 2 ist ein Entwurf, bisher hat sich also nichts geändert. Beachte ZIP und die Versionshinweise deines Wallets.

</FaqItem>

<FaqItem q="Can I decode a UA with a plain Bech32m decoder?">

Nein. Die Nutzdaten werden vor dem Codieren mit F4Jumble durchmischt. Du brauchst daher den vollständigen Ablauf nach ZIP 316. Verwende für alles, was mit Guthaben arbeitet, eine gepflegte Bibliothek.

</FaqItem>

---

## Glossar

| Begriff | Bedeutung |
| :----------------------- | :-------------------------------------------------------------------- |
| **Unified Address (UA)** | Einzelne Adresszeichenfolge, die Empfangsadressen aus mehreren Pools bündelt. |
| **Empfangsadresse** | Bestimmter Typ eines Zahlungsziels (transparent, Sapling oder Orchard). |
| **Bech32m** | Textcodierungsschema für UA-Zeichenfolgen. |
| **HRP** | Lesbarer Teil oder Netzwerkpräfix (`u` oder `utest`). |
| **F4Jumble** | Umkehrbarer Verschleierungsalgorithmus, der die Integrität der Adresse gewährleistet. |
| **Typcode** | Zahl in jedem Eintrag, die den Empfangsadresstyp in den Nutzdaten festlegt. |
| **Veränderbarkeit** | Unbemerkte, unbefugte Änderung von Adressbytes. |

Siehe auch: [Viewing Keys](/zcash-tech/viewing-keys) · [Ironwood](/zcash-tech/ironwood) · [Was ein Block-Explorer auf Zcash sehen kann](/zcash-tech/what-a-block-explorer-can-see)
