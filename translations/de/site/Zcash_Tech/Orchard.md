<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Orchard.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Orchard

> Orchard ist das abgeschirmte Zahlungsprotokoll, das NU5 bei Block 1.687.104 (31. Mai 2022 UTC) einführte. Der Orchard-Pool war bis zu NU6.3 (Ironwood) am 28. Juli 2026, als er auf ausschließlich Ausgaben umgestellt wurde, Zcashs primärer abgeschirmter Pool.

Das nehmen Sie mit: wie eine Orchard-Transaktion aufgebaut ist, was sich gegenüber Sapling geändert hat und warum „Orchard“ heute sowohl ein weiterhin verwendetes Protokoll als auch einen Pool bezeichnet, aus dem Guthaben nur noch abfließen können.

Orchard ist Zcashs drittes abgeschirmtes Protokoll, nach [Sprout](../zcash-tech/sprout) und [Sapling](../zcash-tech/sapling). Es ist in [ZIP 224](https://zips.z.cash/zip-0224) und ausführlich in der [Zcash-Protokollspezifikation](https://zips.z.cash/protocol/protocol.pdf) definiert. Es wurde mit [NU5](../zcash-tech/nu5) aktiviert, zusammen mit dem Transaktionsformat Version 5 ([ZIP 225](https://zips.z.cash/zip-0225)) und Unified Addresses ([ZIP 316](https://zips.z.cash/zip-0316)). ZIP 224 nennt Ying Tong Lai als ursprünglichen Autor sowie Daira-Emma Hopwood, Jack Grigg, Sean Bowe und Kris Nuttycombe als Verantwortliche. Die Referenzimplementierung ist das [`orchard`](https://github.com/zcash/orchard)-Rust-Crate, und seine Beweise werden mit [Halo](../zcash-tech/halo) 2 erstellt.

Warum das wichtig ist. ZIP 224 nennt zwei Gründe, weshalb Zcash ein neues abgeschirmtes Protokoll benötigte. Sprout- und Sapling-Beweise beruhen auf Parametern aus Zeremonien für vertrauenswürdige Setups, und jeder, der das Geheimnis hinter diesen Parametern erlangt hätte, könnte gefälschte Beweise erstellen und ZEC fälschen. Keines der beiden Protokolle funktioniert zudem mit den bekannten effizienten Methoden zum Erstellen rekursiver Beweise, die Zcash später zur Skalierung nutzen wollte. Orchard beantwortet beides: Halo 2 benötigt kein vertrauenswürdiges Setup, und die Kurven von Orchard wurden so ausgewählt, dass Rekursion in einem künftigen Upgrade möglich ist. Darüber hinaus verrät eine Orchard-Transaktion weniger über ihre eigene Form als eine Sapling-Transaktion. Der Orchard-Pool nimmt keine neuen Einzahlungen mehr an, doch das Protokoll besteht fort: Der [Ironwood](../zcash-tech/ironwood)-Pool verwendet es mit einem korrigierten Circuit.

## Kurzfassung

- Orchard wurde mit NU5 bei Block 1.687.104 (31. Mai 2022 UTC) aktiviert. ZIP 224 führt auf, was sich gegenüber Sapling ändert.
- Eine Orchard-Transaktion enthält ein Bündel von **Aktionen**. Jede Aktion gibt eine Note aus und erzeugt eine Note, wobei jede Seite ein Dummy mit dem Wert null sein kann. Ein Halo-2-Beweis deckt das gesamte Bündel ab.
- Es ersetzt die Groth16-Beweise und BLS12-381/Jubjub-Kurven von Sapling durch Halo 2 und den Pallas/Vesta-Kurvenzyklus, sodass kein vertrauenswürdiges Setup erforderlich ist.
- Es gibt keine eigenständige Orchard-Adresse. Orchard-Receiver befinden sich innerhalb von Unified Addresses (`u1…`).
- Seit NU6.3 (28. Juli 2026) ist der Orchard-Pool ausschließlich für Ausgaben vorgesehen. Das Orchard-Protokoll wird im Ironwood-Pool fortgeführt, und eine aktuelle Wallet, die einen Orchard-Receiver bezahlt, sendet die Gelder an Ironwood.

## Visuelle Analogie

Eine Sapling-Transaktion ist wie ein Postamt mit zwei Schaltern: einem für ausgehende und einem für eingehende Pakete. Niemand kann in die Pakete schauen, aber jede Person in der Warteschlange kann zählen, wie viele Menschen jeden Schalter genutzt haben. Orchard ersetzt die Schalter durch eine Reihe identischer Kabinen. In jeder Kabine geben Sie ein versiegeltes Paket ab und nehmen eines mit, und einige der Pakete sind absichtlich leer. Von außen kann man die Kabinen zählen, aber nicht erkennen, wie viele der Pakete echt waren.

## Das Protokoll und der Pool

Seit NU6.3 verwenden die ZIPs denselben Namen für zwei verschiedene Dinge ([ZIP 229](https://zips.z.cash/zip-0229)):

| Begriff | Bedeutung |
|---|---|
| Orchard protocol | Das kryptografische Design: die Pallas- und Vesta-Kurven, der Sinsemilla-Hash, der Action-Circuit sowie die Funktionsweise von Notes, Note Commitments, Nullifiers, Schlüsseln und Note-Verschlüsselung |
| Orchard pool | Der von NU5 erstellte Wert-Pool mit eigenem Note-Commitment-Baum, Anchors und Chain-Value-Pool-Bilanz. Seit NU6.3 ausschließlich für Ausgaben |
| Ironwood pool | Ein zweiter Pool des Orchard-Protokolls, der durch NU6.3 erstellt wurde und über einen eigenen Baum und eine eigene Bilanz verfügt |

Diese Seite behandelt das Protokoll. Informationen zum Zustand des Pools und zum Wechsel zu Ironwood finden Sie unter [Ironwood](../zcash-tech/ironwood) und [Abgeschirmte Pools](../using-zcash/shielded-pools).

## So funktioniert Orchard

Orchard-Transaktionen werden aus **Aktionsbeschreibungen** aufgebaut. Jede Aktion besteht aus einer Ausgabe, die mit einem Output gekoppelt ist: Sie verbraucht eine Note und erzeugt eine. Jede Hälfte kann ein Dummy sein, also eine Note mit dem Wert null, die lediglich den Platz füllt. Alle Aktionen einer Transaktion zusammen bilden ihr Orchard-Bündel.

Sapling funktioniert anders. Es verfügt über getrennte Spend- und Output-Beschreibungen, sodass jeder die Ausgaben und Outputs einer Transaktion zählen kann. Die [Orchard-Designnotizen](https://zcash.github.io/orchard/design/actions.html) erläutern diesen Kompromiss. Die Sprout von JoinSplits verbargen einen Teil der Form einer Transaktion, waren jedoch umfangreich. Die Aufteilung von Sapling machte Outputs wesentlich günstiger zu erstellen, legte aber die Form offen; daher füllt sein Transaktionsgenerator Transaktionen auf mindestens eine Ausgabe und zwei Outputs auf. Aktionen verbergen die Form wieder und gleichen Werte weiterhin mit Sapling-artigen Value Commitments aus. Eine Wallet füllt ungenutzte Hälften mit Dummies und kann ganze Dummy-Aktionen hinzufügen, sodass die Anzahl der Aktionen nicht verrät, wie viele echte Ausgaben und Outputs eine Transaktion hat.

Ein Orchard-Bündel enthält **einen Halo-2-Beweis, der jede Aktion im Bündel abdeckt**, und Knoten prüfen ihn anhand des Orchard-Verifizierungsschlüssels. Unter anderem zeigt der Beweis, dass sich jede tatsächlich ausgegebene Note im Note-Commitment-Baum befindet. Der Merkle-Pfad, der dies belegt, ist eine private Eingabe des Beweises und wird nie veröffentlicht. Jede Aktion in einem Bündel verwendet denselben **Anchor**, eine Wurzel des Orchard-Note-Commitment-Baums aus einem früheren Block.

Jede Aktion schreibt diese Felder in die Blockchain ([ZIP 225](https://zips.z.cash/zip-0225)):

| Feld | Größe | Funktion |
|---|---|---|
| Value commitment (`cv`) | 32 Bytes | Bindet den Wert der ausgegebenen Note minus den Wert der neuen Note, sodass das Bündel ausgeglichen werden kann, ohne Beträge offenzulegen |
| Nullifier (`nf`) | 32 Bytes | Kennzeichnet die ausgegebene Note als verwendet, ohne zu zeigen, um welche Note es sich handelt |
| Randomized verification key (`rk`) | 32 Bytes | Der Schlüssel, anhand dessen die Spend-Authorization-Signatur der Aktion geprüft wird |
| Note commitment (`cmx`) | 32 Bytes | Commitment an die neue Note, das dem Note-Commitment-Baum hinzugefügt wird |
| Ephemeral key | 32 Bytes | Ein einmaliger öffentlicher Pallas-Schlüssel zur Verschlüsselung der neuen Note |
| Note ciphertext (`encCiphertext`) | 580 Bytes | Die neue Note und ihr Memo-Feld, für den Empfänger verschlüsselt |
| Outgoing ciphertext (`outCiphertext`) | 80 Bytes | Ermöglicht es dem Sender, später mit seinem [ausgehenden Viewing Key](../zcash-tech/outgoing-view-keys) zu entschlüsseln, was er gesendet hat |

Außerhalb der Aktionen enthält das Bündel ein Flags-Byte, das Ausgaben und Outputs für das gesamte Bündel ein- oder ausschaltet, den Nettowert, der in den Pool hinein- oder aus ihm herausfließt (`valueBalanceOrchard`), den Anchor, den Beweis, eine 64-Byte-Spend-Authorization-Signatur pro Aktion und eine Binding Signature, die die Value Commitments an `valueBalanceOrchard` bindet. Jede Aktion benötigt 820 Bytes, und der Beweis benötigt 2.720 Bytes zuzüglich 2.272 Bytes pro Aktion. ZIP 225 und der Abschnitt Action Descriptions der Protokollspezifikation enthalten das exakte Layout.

## Was sich gegenüber Sapling geändert hat

ZIP 224 beschreibt Orchard als eng an das Design von Sapling angelehnt, mit folgenden Unterschieden:

| | Sapling | Orchard |
|---|---|---|
| Beweissystem | Groth16 mit Parametern aus einer Mehrparteienzeremonie | Halo 2 mit PLONKish-Arithmetisierung, kein vertrauenswürdiges Setup |
| Kurven | BLS12-381, mit darin eingebettetem Jubjub | Pallas und Vesta, die einen Zyklus bilden |
| Transaktionsteile | Getrennte Spend- und Output-Beschreibungen | Aktionen, jeweils eine Ausgabe plus ein Output |
| Beweise | Einer pro Ausgabe und einer pro Output | Einer pro Bündel |
| Hash für Note Commitments und den Baum | Bowe–Hopwood-Pedersen-Hash | Sinsemilla |
| Nullifier-Funktion | BLAKE2s | Poseidon plus ein Kurvenpunkt |
| Signaturen | RedJubjub | RedPallas |
| Diversifiers | Nur einige Diversifiers ergeben eine gültige Adresse | Jeder Diversifier ergibt eine gültige Adresse |
| Adressformat | `zs…`-Sapling-Adressen | Keine eigenständige Adresszeichenfolge; Orchard-Receiver befinden sich in Unified Addresses (`u1…`) |
| ZIP-32-Schlüsselableitung | Gehärtet und nicht gehärtet | Nur gehärtet |

Einige davon benötigen eine kurze Erläuterung:

- **Pallas und Vesta.** Die Anzahl der Punkte auf jeder Kurve entspricht der Größe des Basisfelds der jeweils anderen Kurve; dadurch wird das Paar zu einem Zyklus. Pallas ist die „Anwendungskurve“, die Schlüssel, Notes und Signaturen von Orchard verwenden. Vesta ist die „Circuit-Kurve“, über der Halo-2-Beweise berechnet werden. ZIP 224 verwendet nur die Hälfte des Zyklus. Der vollständige Zyklus wurde, ebenso wie die Unterstützung rekursiver Beweise durch Halo 2, für künftige Upgrades vorgesehen; Orchard-Beweise sind nicht rekursiv.
- **Sinsemilla.** Ein Hash, der für Halo-2-Circuits günstig ausgelegt ist. Orchard verwendet ihn für Note Commitments, für den Incoming Viewing Key und für den Note-Commitment-Baum.
- **Ein unfehlbarer Gruppen-Hash.** Sapling leitete Adresspunkte mit einem Hash ab, der fehlschlagen konnte; deshalb funktionierten nur einige Diversifiers. Orchard hasht mit der Methode „simplified SWU“ auf die Kurve, die immer erfolgreich ist, sodass jeder Diversifier eine gültige Adresse ergibt.

## Schlüssel und Adressen

Der Schlüsselbaum von Orchard ähnelt stark dem von Sapling, mit den in ZIP 224 und den [Orchard-Designnotizen zu Schlüsseln](https://zcash.github.io/orchard/design/keys.html) aufgeführten Vereinfachungen:

- Ein Spending Key liefert einen **Spend Authorizing Key** (zum Signieren), einen **Nullifier Deriving Key** (`nk`) und einen Randomizer namens `rivk`. Der **Full Viewing Key** besteht aus dem Spend Validating Key `ak`, `nk` und `rivk`.
- Der **Incoming Viewing Key** ist ein Sinsemilla-Commitment an `ak` und `nk`, und der **Outgoing Viewing Key** wird vom Full Viewing Key abgeleitet, anstatt neben ihm zu stehen.
- Das zusätzliche Nullifier-Geheimnis von Sapling, `nsk`, wurde entfernt. Es war eine Absicherung für den Fall, dass das Signaturschema jemals gebrochen würde, doch die Designer weisen darauf hin, dass Sapling-Beweise auf demselben Gerät erstellt werden mussten, das die Transaktion erzeugt, und nicht auf etwas Kleinem wie einer Hardware Wallet; daher wurde `nsk` in der Praxis ungefähr so sicher verwahrt wie ein Full Viewing Key.
- Jeder Diversifier ergibt eine gültige Adresse, sodass ein Konto beliebig viele nicht verknüpfbare [diversifizierte Adressen](../zcash-tech/detecting-shielded-payments) ausgeben kann.

ZIP 224 definiert keine Bech32-Kodierung für eine einzelne Orchard-Adresse, einen Incoming Viewing Key oder einen Full Viewing Key. Sie erscheinen ausschließlich innerhalb der Unified Encodings von ZIP 316, in denen der Orchard-Receiver den Typecode `0x03` hat. Orchard-Spending Keys sind die Ausnahme und besitzen eine eigene Bech32m-Kodierung. Wie die Teile einer Unified Address zusammenpassen, zeigt [Visualisierung von Zcash-Adressen](../guides/visualizing-zcash-addresses).

[ZIP 32](https://zips.z.cash/zip-0032) leitet Orchard-Schlüssel aus einem Seed ausschließlich mit gehärteten Schritten entlang des Pfads `m_Orchard / 32' / coin_type' / account'` ab. Der Coin Type ist der in SLIP 44 registrierte, also 133 für Zcash; jedes Testnet verwendet 1. ZIP 32 definiert außerdem einen internen Schlüssel für jedes Konto, damit Wechselgeld an eine Adresse geht, die die Wallet niemals ausgibt.

## Notes, Nullifiers und der Commitment-Baum

Eine Orchard-Note zeichnet die Adresse des Empfängers, den Wert, einen Wert namens Rho, etwas Zufälligkeit sowie die Zufälligkeit für ihr Commitment auf. Wie bei Sapling-Notes nach [ZIP 212](https://zips.z.cash/zip-0212) wird die Zufälligkeit aus einem zufälligen Seed abgeleitet.

Rho wird auf den Nullifier der in derselben Aktion ausgegebenen Note gesetzt. Nullifiers wiederholen sich nie, daher erhält jede neue Note ein eindeutiges Rho. Das funktioniert, weil jeder Output seine Aktion mit einer Ausgabe teilt, selbst wenn diese Ausgabe ein Dummy ist. Die [Orchard-Designnotizen zu Nullifiers](https://zcash.github.io/orchard/design/nullifiers.html) führen Widerstandsfähigkeit gegen Angriffe, die nicht ausgebbare Notes akzeptieren lassen, unter den Eigenschaften auf, die das Design anstrebt.

Der Nullifier wird aus `nk`, Rho, der Zufälligkeit der Note und ihrem Commitment mithilfe des Poseidon-Hashs und eines festen Kurvenpunkts berechnet. Ohne `nk` kann niemand einen Nullifier mit der von ihm ausgegebenen Note verknüpfen. Da `nk` Teil des Full Viewing Key, aber nicht des Incoming Viewing Key ist, kann ein Incoming Viewing Key eingehende Zahlungen sehen, aber nicht erkennen, wann sie ausgegeben werden.

Orchard behält die Baumform von Sapling bei: einen globalen Note-Commitment-Baum mit fester Tiefe 32, dessen Commitments in Blockreihenfolge angehängt werden. Ein gültiger Anchor ist die Wurzel des Baums an einer Blockgrenze. Der Unterschied besteht darin, dass der Baum mit Sinsemilla gehasht wird ([Orchard-Designnotizen zum Commitment-Baum](https://zcash.github.io/orchard/design/commitment-tree.html)).

## Das Drehkreuz am Rand des Pools

Werte gelangen nur über das Feld `valueBalanceOrchard` in den Orchard-Pool oder aus ihm heraus. Zusammen mit der Konsensregel, dass der Saldo eines Pools nicht negativ werden darf ([ZIP 209](https://zips.z.cash/zip-0209)), bildet dies ein Drehkreuz. ZIP 224 erläutert die Wirkung: Ein Fälschungsfehler in Orchard bleibt innerhalb des Orchard-Pools, und ein Fälschungsfehler in einem älteren Pool kann Orchard nicht aufblähen. Der Preis dafür ist, dass beim Senden von Werten aus Orchard an etwas, das nicht Orchard ist, der Betrag on-chain sichtbar wird, und ZIP 224 Wallets dazu auffordert, dies ihren Nutzern deutlich zu machen. Siehe [Das Drehkreuz](../zcash-tech/the-turnstile), um zu erfahren, wie Poolsalden überprüft werden.

## Orchard heute

Der Orchard-Schaltkreis wurde im Juni 2026 durch [NU6.2](../zcash-tech/nu6-2) korrigiert ([ZIP 257](https://zips.z.cash/zip-0257)). Bei NU6.3, Block 3.428.143 am 28. Juli 2026, wurde der Orchard-Pool zu einem Nur-Ausgaben-Pool ([ZIP 258](https://zips.z.cash/zip-0258), [ZIP 2006](https://zips.z.cash/zip-2006)):

- Keine Transaktion kann den Saldo des Orchard-Pools erhöhen.
- Jede Aktion im Orchard-Pool muss ihre Ausgabe an denselben Empfänger senden wie die Note, die sie ausgibt. Du kannst deine eigenen Mittel verschieben oder neu verteilen, aber niemanden anderen innerhalb des Pools bezahlen.
- Coinbase-Transaktionen können keine Aktionen im Orchard-Pool enthalten.

Der [Ironwood](../zcash-tech/ironwood)-Pool verwendet das Orchard-Protokoll mit dem korrigierten Schaltkreis, Version-6-Transaktionen und quantenwiederherstellbaren Notes ([ZIP 2005](https://zips.z.cash/zip-2005)). Unified Addresses funktionieren weiterhin: Ein Empfänger gehört zum Orchard-Protokoll, nicht zu einem Pool, und derselbe Incoming Viewing Key findet Notes in beiden Pools. Eine Wallet, die NU6.3 unterstützt, sendet jede Zahlung für einen Orchard-Empfänger in den Ironwood-Pool ([ZIP 326](https://zips.z.cash/zip-0326)).

Es gibt keine öffentlichen Belege dafür, dass der Schaltkreisfehler zur Erstellung von ZEC verwendet wurde, doch dies lässt sich nicht innerhalb des Orchard-Pools beweisen. Deshalb verlässt Orchard-Wert den Pool nun durch [das Drehkreuz](../zcash-tech/the-turnstile), wo seine Gesamtsumme gezählt wird.

## Was Orchard nicht tut

- **Rekursion.** Halo 2 und der Pallas/Vesta-Zyklus unterstützen rekursive Beweise, aber Orchard verwendet sie nicht. ZIP 224 hat die Rekursion bewusst auf später verschoben, anstatt ein vollständiges Skalierungsdesign in einem Upgrade einzuführen.
- **Andere Assets.** [Zcash Shielded Assets](../zcash-tech/zcash-shielded-assets) sind als OrchardZSA spezifiziert, eine Erweiterung des Orchard-Protokolls ([ZIP 226](https://zips.z.cash/zip-0226) und ZIP 227), deren Notes ebenfalls eine Asset-Basis speichern. Beide ZIPs sind weiterhin Entwürfe, und gewöhnliche Orchard-Notes enthalten nur ZEC.
- **Verbergen von Poolübertritten.** Das Verschieben von Werten aus Orchard in Ironwood, Sapling oder an eine transparente Adresse zeigt den Betrag, wie oben beschrieben.

## Häufige Fehler

- **„Orchard ist verschwunden.“** Der Orchard-Pool ist nur für Ausgaben verfügbar, aber das Orchard-Protokoll läuft im Ironwood-Pool weiter.
- **„Jede Aktion hat ihren eigenen Beweis.“** Ein Halo-2-Beweis deckt das gesamte Bündel ab.
- **„Vier Aktionen bedeuten vier Zahlungen.“** Bündel werden mit Dummy-Ausgaben und -Outputs aufgefüllt, sodass die Anzahl nicht verrät, wie viele echte vorhanden sind.
- **„Orchard hat ein eigenes Adressformat.“** Das stimmt nicht. Orchard-Empfänger erscheinen nur innerhalb von Unified Addresses.
- **„Kein Trusted Setup bedeutet keine Fehler.“** Halo 2 macht die Zeremonie überflüssig, aber ein Beweis ist nur so zuverlässig wie der Schaltkreis dahinter. Die Schwachstelle von 2026 lag in der Implementierung des Orchard-Schaltkreises.
- **„Eine Zahlung an meine alte Unified Address legt Mittel im geschlossenen Pool ab.“** Eine aktuelle Wallet sendet eine Zahlung für einen Orchard-Empfänger in den Ironwood-Pool.

## Glossar

| Begriff | Bedeutung in einfacher Sprache |
|---|---|
| Action | Eine Ausgabe und ein Output, die als eine Einheit behandelt werden; jede Seite kann ein Dummy sein |
| Bundle | Alle Orchard-Aktionen in einer Transaktion, mit einem Beweis und einer Binding Signature |
| Dummy note | Eine Note mit Wert null, die eine Hälfte einer Aktion auffüllt, damit die tatsächliche Form der Transaktion verborgen bleibt |
| Nullifier | Eine eindeutige Kennzeichnung, die veröffentlicht wird, wenn eine Note ausgegeben wird, damit dieselbe Note nicht zweimal ausgegeben werden kann |
| Anchor | Eine Wurzel des Note-Commitment-Baums, auf die sich der Beweis eines Bündels bezieht |
| Pallas and Vesta | Das Kurvenpaar hinter Orchard: Pallas für Schlüssel und Notes, Vesta für Beweise |
| Sinsemilla | Eine Hash-Funktion, die innerhalb von Halo-2-Schaltkreisen kostengünstig berechnet werden kann |
| Spend-only | Ein Pool, den Mittel verlassen, aber nicht betreten können |

## FAQ

Können Menschen weiterhin an meine Unified Address zahlen? Ja. Empfänger gehören zum Orchard-Protokoll, daher sendet eine Wallet, die NU6.3 unterstützt, eine Zahlung für deinen Orchard-Empfänger in den Ironwood-Pool, und deine Wallet findet sie mit demselben Incoming Viewing Key. Halte deine Wallet auf dem neuesten Stand.

Wird die Privatsphäre beeinträchtigt, wenn Mittel Orchard verlassen? Jede Bewegung aus Orchard zeigt ihren Betrag on-chain, unabhängig davon, wohin die Mittel gehen. Dieser öffentliche Betrag wird vom Drehkreuz gezählt. Wallets, die [ZIP 318](https://zips.z.cash/zip-0318) folgen, teilen eine Migration in Notes fester Stückelungen auf und senden sie im Laufe der Zeit in getrennten Transaktionen hinüber, wodurch ein gesamter Saldo schwerer zu erkennen ist. Sender und Empfänger bleiben verborgen. Siehe [Das Drehkreuz](../zcash-tech/the-turnstile) und [Viewing Keys](../zcash-tech/viewing-keys).

Warum benötigt Orchard kein Trusted Setup? Groth16, das Sapling verwendet, benötigt einen strukturierten Referenzstring: einen Parametersatz mit einem verborgenen Geheimnis, das durch eine Zeremonie zerstört werden muss. Halo 2 verwendet keinen solchen, daher gibt es kein derartiges Geheimnis.

Ist Orchard dasselbe wie Halo 2? Nein. Orchard ist das abgeschirmte Protokoll: Notes, Schlüssel, Adressen und die Regeln für ihre Ausgabe. Halo 2 ist das Beweissystem, das Orchard verwendet, um zu zeigen, dass eine Transaktion diesen Regeln folgt.

Hat Orchard Sapling ersetzt? Nicht vollständig. Sapling ist ein separater Pool, der weiterhin funktioniert und weiterhin Mittel annimmt. ZIP 224 forderte Wallets dazu auf, die Mittel ihrer Nutzer nach Orchard zu verschieben; seit NU6.3 übernimmt Ironwood diese Rolle.

## Teste dein Verständnis

Ein Block Explorer zeigt eine Transaktion, deren Orchard-Bündel vier Aktionen enthält. Hat der Absender vier Personen bezahlt?

<details>
<summary>Antwort</summary>

Nicht unbedingt. Jede Aktion verbindet eine möglicherweise Dummy-Ausgabe mit einem möglicherweise Dummy-Output, und Wallets füllen Bündel mit Dummy-Notes auf. Vier Aktionen könnten eine einzelne Zahlung plus Wechselgeld sein, während der Rest Auffüllung ist. Ein Halo-2-Beweis deckt alle vier Aktionen ab, und Beträge sowie Empfänger bleiben verschlüsselt.
</details>

### Ressourcen

- [ZIP 224: Orchard Shielded Protocol](https://zips.z.cash/zip-0224)
- [ZIP 225: Version 5 Transaction Format](https://zips.z.cash/zip-0225)
- [ZIP 316: Unified Addresses and Unified Viewing Keys](https://zips.z.cash/zip-0316)
- [ZIP 32: Shielded Hierarchical Deterministic Wallets](https://zips.z.cash/zip-0032)
- [ZIP 229: Version 6 Transaction Format](https://zips.z.cash/zip-0229), das „Orchard-Protokoll“, den „Orchard-Pool“ und den „Ironwood-Pool“ definiert
- [ZIP 2006: Restricting Transfers into the Orchard Pool](https://zips.z.cash/zip-2006)
- [ZIP 326: NU6.3 Consequences for Wallets](https://zips.z.cash/zip-0326)
- [Zcash Protocol Specification](https://zips.z.cash/protocol/protocol.pdf)
- [Das Orchard-Buch (Designnotizen)](https://zcash.github.io/orchard/)
- [Das Halo-2-Buch](https://zcash.github.io/halo2/)

### Siehe auch

- [Abgeschirmte Pools](../using-zcash/shielded-pools)
- [NU5](../zcash-tech/nu5)
- [Halo](../zcash-tech/halo)
- [Sapling](../zcash-tech/sapling)
- [NU6.2](../zcash-tech/nu6-2)
- [Ironwood](../zcash-tech/ironwood)
- [Das Drehkreuz](../zcash-tech/the-turnstile)
- [Viewing Keys](../zcash-tech/viewing-keys)
- [Visualisierung von Zcash-Adressen](../guides/visualizing-zcash-addresses)

---

## Verwandte Seiten

- [Sapling](./Sapling.md) — das abgeschirmte Protokoll, an dem sich Orchard orientierte
- [NU5](./NU5.md) — das Upgrade, das Orchard aktivierte
- [Halo](./Halo.md) — das Beweissystem hinter Orchard-Beweisen
- [Ironwood](./Ironwood.md) — der Pool, der nun das Orchard-Protokoll ausführt
- [Erkennen abgeschirmter Zahlungen](./Detecting_Shielded_Payments.md) — Trial Decryption und diversifizierte Adressen in der Praxis
