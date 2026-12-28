# Zero to Zero Knowledge: Hashfunktionen

**Reihe:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Diese Reihe behandelt die Bausteine, auf denen datenschutzwahrende Protokolle beruhen. Teil 1 geht um die Hashfunktion, ein grundlegendes Werkzeug der Kryptografie, das Blockchains verwenden, um Blöcke miteinander zu verknüpfen, Daten festzuschreiben und Schlüssel abzuleiten. Die späteren Seiten der Reihe bauen auf den hier beschriebenen Eigenschaften auf.

## Was eine Hashfunktion tut

Eine Hashfunktion nimmt eine Eingabe beliebiger Länge entgegen und erzeugt eine Ausgabe fester Länge.

| Begriff | Bedeutung |
|---|---|
| Nachricht | Die zu hashende Eingabe |
| Hashfunktion | Der Algorithmus, der die Eingabe verarbeitet |
| Hashwert (Digest) | Die Ausgabe fester Länge |

Ändert man ein Zeichen der Eingabe, ändert sich die Ausgabe vollständig. Mit einem [Online-Hash-Tool](https://cryptii.com/pipes/hash-function) kannst du das ausprobieren: Gib einen beliebigen Text ein und vergleiche die Ausgaben verschiedener Algorithmen.

## Eigenschaften einer kryptografischen Hashfunktion

| Eigenschaft | Bedeutung |
|---|---|
| Deterministisch | Dieselbe Eingabe ergibt immer dieselbe Ausgabe |
| Urbildresistent (Einwegfunktion) | Es ist praktisch unmöglich, aus einem Hashwert eine Eingabe zu finden, die diesen erzeugt |
| Zweites Urbild resistent | Zu einer Eingabe eine andere Eingabe mit demselben Hash zu finden, ist praktisch unmöglich |
| Kollisionsresistent | Es ist praktisch unmöglich, zwei beliebige verschiedene Eingaben mit demselben Hash zu finden |

Reale Hashfunktionen werden anhand dieser Eigenschaften beurteilt. Wenn eine Funktion in der Praxis eine davon einbüßt, sollte sie nicht für Sicherheitszwecke verwendet werden.

## Gängige Hashfunktionen

| Funktion | Hinweise |
|---|---|
| SHA-256 (SHA-2-Familie) | Wird von Bitcoin verwendet; weit verbreitet |
| SHA-3 (Keccak) | Der neueste NIST-Standard, anders aufgebaut als SHA-2 |
| BLAKE2b | Schnell und sicher. Zcash verwendet sie, zum Beispiel bei der Schlüsselableitung von [ZIP 32](https://zips.z.cash/zip-0032) und den Transaktionskennungen von [ZIP 244](https://zips.z.cash/zip-0244). Siehe [blake2.net](https://www.blake2.net) |
| MD5 | **Gebrochen.** Praktische Kollisionen sind möglich, daher darf MD5 nicht für Sicherheitszwecke verwendet werden. Es wird nur noch als schnelle Prüfsumme ohne Sicherheitsanspruch verwendet |

## Einsatzgebiete von Hashfunktionen

### Integritätsprüfungen

Mit einer Prüfsumme kannst du bestätigen, dass eine Datei nicht verändert oder beschädigt wurde. Wenn du Wallet-Software herunterlädst, kannst du prüfen, ob der veröffentlichte Hash mit dem Hash deiner Datei übereinstimmt.

### Merkle-Bäume

Ein Merkle- (Hash-)Baum versieht jedes Blatt mit dem Hash eines Datenblocks und jeden Ast mit dem Hash seiner Kindknoten. Die Wurzel ist eine kurze Festlegung auf alle Daten: Mit einem kurzen Pfad aus Hashes lässt sich beweisen, dass ein beliebiges Blatt dazugehört. Merkle-Bäume ermöglichen es Peers in einem Netzwerk zu prüfen, ob die empfangenen Daten unverändert sind.

### Der Zcash-Notizfestlegungsbaum

Shielded-Pools speichern ihre Notizfestlegungen in einem Merkle-Baum. Ein Ausgebender beweist mit einem Zero-Knowledge-Beweis, dass seine Notiz ein Blatt des Baums ist, ohne zu verraten, welches. Der Baum wird aus Hashes aufgebaut, die sich innerhalb von Beweisen effizient prüfen lassen: Pedersen-Hashes in Sapling und Sinsemilla in Orchard. Der Datenschutz ergibt sich aus den Festlegungen und dem Beweis; der Baum dient als Grundlage, gegen die der Beweis geprüft wird.

### Block-Hashes

Bei Chains im Bitcoin-Stil enthält jeder Block-Header den Hash des vorherigen Blocks, die Merkle-Wurzel der Transaktionen des Blocks, einen Zeitstempel, das Schwierigkeitsziel und eine Nonce. Der Header wird mit doppeltem SHA-256 gehasht. Eine Änderung an einem früheren Block würde alle nachfolgenden Hashes verändern. Dadurch ist die Chain in der Praxis unveränderlich.

### Proof of Work: Equihash

Beim Zcash-Mining kommt Equihash zum Einsatz, ein speicherintensiver Proof-of-Work-Algorithmus, der auf dem verallgemeinerten Geburtstagsproblem beruht. Unter [Equihash](/zcash-tech/equihash) erfährst du, wie das Rätsel funktioniert und wie Zcash es verwendet. Siehe [Equihash: Asymmetric Proof-of-Work Based on the Generalized Birthday Problem](https://eprint.iacr.org/2015/946).

## Weiterlesen

- [Hashfunktion (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): die gesamte Reihe
