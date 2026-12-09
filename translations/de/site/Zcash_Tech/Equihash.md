<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Equihash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Equihash

> Equihash ist das Proof-of-Work-Rätsel, das Zcash-Miner lösen, um Blöcke zu erzeugen. Zcash verwendet es seit dem Start der Chain im Oktober 2016 mit den Parametern n = 200 und k = 9.

Das nehmen Sie mit: Welches Rätsel ein Equihash-Miner tatsächlich löst, warum dessen Lösung viel Speicher benötigt, während die Prüfung fast keinen braucht, wo sich die Lösung in einem Block befindet, wie die Schwierigkeit alle 25 Sekunden neue Blöcke gewährleistet und wie die Debatte über Mining-Hardware von 2018 endete.

Equihash ist ein speicherintensiver Proof of Work, der von Alex Biryukov und Dmitry Khovratovich von der Universität Luxemburg entwickelt und im Februar 2016 auf dem NDSS-Symposium vorgestellt wurde. Er basiert auf dem verallgemeinerten Geburtstagsproblem: Aus einer langen Liste pseudorandomisierter Zeichenfolgen wird eine kleine Gruppe gesucht, deren XOR null ist. Die Entwickler von Zcash fügten ihn im April 2016 zum Testnet-Alpha hinzu und ersetzten damit den von Bitcoin verwendeten SHA-256d-Proof of Work. Die [Protokollspezifikation](https://zips.z.cash/protocol/protocol.pdf) fasst die Absicht zusammen: Zcash „versuchte, das Problem der Zentralisierung des Minings durch die Verwendung des speicherintensiven Equihash-Proof-of-Work-Algorithmus anzugehen.“

Warum das wichtig ist. Proof of Work macht das Umschreiben der Historie von Zcash kostspielig. Jeder Block muss eine gültige Equihash-Lösung enthalten, und Knoten folgen der gültigen Chain mit der größten angesammelten Arbeit. Die Wahl des Rätsels entscheidet auch darüber, welche Hardware minen kann. Deshalb stand Equihash im Mittelpunkt einer der größten Debatten der Community.

## Kurzfassung

- **Was es ist:** ein speicherintensiver Proof of Work, der auf dem verallgemeinerten Geburtstagsproblem basiert ([Biryukov und Khovratovich, 2016](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf)).
- **Die Version von Zcash:** n = 200 und k = 9 auf Mainnet und Testnet. Eine Lösung besteht aus 512 Positionen in einer Liste von 2.097.152 Zeichenfolgen mit jeweils 200 Bit, die mit BLAKE2b aus dem Block-Header erzeugt werden.
- **Absichtlich asymmetrisch:** Solver aus der Miner-Challenge von Zcash im Jahr 2016 benötigten mindestens 144 MiB RAM, um fast alle Lösungen zu finden, und ein Durchlauf findet durchschnittlich etwa 1,88 Lösungen. Ein Knoten prüft eine Lösung, indem er lediglich 512 Zeichenfolgen neu berechnet.
- **Die Blockprüfung:** Die 1.344 Byte große Lösung wird in den Block-Header eingefügt, und der SHA-256d-Hash des gesamten Headers muss höchstens dem in `nBits` kodierten Ziel entsprechen.
- **Schwierigkeit:** Sie wird nach jedem Block neu berechnet. Seit [NU7](./NU7.md) zielt sie auf einen Block alle 25 Sekunden und mittelt über die letzten 102 Blöcke.
- **ASICs:** Equihash-Mining-Hardware kam 2018 auf den Markt. Ein von der Zcash Foundation geleitetes Community-Panel stimmte anschließend dagegen, ASIC-Resistenz zu priorisieren, und Zcash änderte seinen Proof of Work nie.
- **Ausblick:** [Crosslink](./Crosslink_Protocol.md), ein Vorschlag von Shielded Labs, würde Proof-of-Stake-Finalität hinzufügen, aber Proof-of-Work-Mining beibehalten. Er ist auf Mainnet nicht aktiv.

## Anschaulicher Vergleich

Stellen Sie sich vor, Ihnen werden rund zwei Millionen Karten ausgeteilt, auf denen jeweils ein zufälliges Muster aus 200 Symbolen steht, das von dem Block abhängt, den Sie minen möchten. Ihre Aufgabe ist es, 512 Karten zu finden, deren Muster sich beim Übereinanderlegen vollständig aufheben. Praktisch arbeitet man in Runden: Zuerst werden Karten gepaart, deren erste 20 Symbole übereinstimmen, dann werden diese Paare anhand der nächsten 20 Symbole gepaart und so weiter, insgesamt neun Runden lang. Sie benötigen einen sehr großen Tisch, um die Karten auszubreiten, und dieser Tisch ist der Speicher. Die Person, die Ihre Antwort prüft, benötigt überhaupt keinen Tisch: Sie geben ihr die 512 Kartennummern, sie druckt nur diese Karten erneut aus und prüft, ob die Muster sich aufheben und die Paare in der richtigen Reihenfolge gebildet wurden.

## Wie ein Miner eine Lösung findet

Die Regeln stehen in den Abschnitten 7.7.1 und 5.4.1.11 der [Protokollspezifikation](https://zips.z.cash/protocol/protocol.pdf).

1. **Nehmen Sie den Header ohne die Lösung.** Die Eingabe besteht aus der Blockversion, dem Hash des vorherigen Blocks, der Merkle-Wurzel, dem Hash der Block-Commitments, der Zeit, `nBits` und einer 32-Byte-Nonce.
2. **Erzeugen Sie die Liste.** BLAKE2b, personalisiert mit `ZcashPoW` sowie den Werten von n und k, wird auf diese Eingabe plus einen Zähler angewendet. Jeder Aufruf liefert 50 Byte, also zwei 200-Bit-Zeichenfolgen; 1.048.576 Aufrufe erzeugen somit die gesamte Liste mit 2.097.152 Zeichenfolgen.
3. **Durchsuchen Sie sie.** Finden Sie 512 unterschiedliche Positionen in der Liste, deren Zeichenfolgen per XOR null ergeben. Equihash fügt Regeln namens Algorithmusbindung hinzu: Innerhalb der Lösung muss jede ausgerichtete Gruppe von 2, 4, 8 und so weiter bis zu 256 Zeichenfolgen bereits einen XOR-Wert ergeben, der mit 20, 40, 60 und so weiter bis zu 160 Nullbits beginnt, und die beiden Hälften jeder Gruppe müssen eine feste Reihenfolge haben. Die Entwickler fügten diese Regeln hinzu, damit andere Methoden nicht kostengünstig viele zusätzliche Lösungen aus derselben Liste erzeugen können und damit eine Positionsmenge nicht in einer anderen Reihenfolge erneut eingereicht werden kann.
4. **Packen Sie sie.** Jede Position wird als 21-Bit-Zahl geschrieben. 512 mal 21 Bit ergeben 1.344 Byte.
5. **Prüfen Sie die Schwierigkeit.** Fügen Sie die Lösung in den Header ein und hashen Sie den gesamten Header mit SHA-256d. Liegt das Ergebnis höchstens beim Zielwert, besteht der Block die Proof-of-Work-Prüfung. Andernfalls ändern Sie die Nonce und beginnen erneut. Jeder Durchlauf findet durchschnittlich etwa 1,88 gültige Lösungen ([Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis)), und jede erhält ihren eigenen Versuch gegen den Zielwert.

## Wo die Lösung in einem Block liegt

Ein Zcash-Block-Header folgt dem Layout von Bitcoin, mit einem zusätzlichen Commitment-Feld, einer größeren Nonce und der hinzugefügten Equihash-Lösung (Protokollspezifikation, Abschnitt 7.6).

| Feld | Bytes | Inhalt |
|---|---|---|
| `nVersion` | 4 | Blockversion, derzeit 4 |
| `hashPrevBlock` | 32 | SHA-256d-Hash des Headers des vorherigen Blocks |
| `hashMerkleRoot` | 32 | Merkle-Wurzel der Transaktionen des Blocks |
| `hashBlockCommitments` | 32 | Seit NU5 ein Hash der Chain-History-Wurzel und der Wurzel der Autorisierungsdaten der Transaktionen ([ZIP 244](https://zips.z.cash/zip-0244)); frühere Upgrades verwendeten das Feld für andere Wurzeln |
| `nTime` | 4 | Zeitstempel in Unix-Zeit |
| `nBits` | 4 | Der Zielwert in kompakter Form, dasselbe Format wie bei Bitcoin |
| `nNonce` | 32 | Freies Feld, das der Miner zwischen Versuchen ändert (4 Byte bei Bitcoin) |
| `solutionSize` | 3 | Immer 1.344 |
| `solution` | 1.344 | Die Equihash-Lösung |

Das sind 1.487 Byte pro Header. Das Größenfeld muss die kürzestmögliche Kodierung verwenden. Die Spezifikation erklärt warum: Andernfalls könnte ein Miner mehrere Kodierungen derselben Lösung gegen den Zielwert testen statt nur einer.

## Warum das Lösen Speicher braucht und das Prüfen nicht

- **Lösen.** Die Methode Runde für Runde (Wagners Algorithmus) hält die gesamte Liste und die daraus gebildeten Kombinationen im Speicher und sortiert sie in jeder Runde. Eine im November 2016 veröffentlichte [Analyse von Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis), finanziert durch das Unternehmen Zcash, ergab, dass die bei der Zcash-[Open-Source-Miner-Challenge](https://zodl.com/open-source-miner-winners/) eingereichten Solver mindestens 144 MiB benötigten, um fast alle Lösungen effizient zu finden, und dass eine auf 128 MiB begrenzte Version dennoch 97 % davon finden konnte.
- **Prüfen.** Ein Knoten berechnet nur die 512 in der Lösung genannten Zeichenfolgen neu und prüft die XOR- und Reihenfolgeregeln. Das Equihash-Paper nennt die Verifikation „sofort“, da sie nur einen Hash pro Zeichenfolge in der Lösung benötigt: 512 für Zcash.
- **Mehr Speicher bedeutet nicht mehr Geschwindigkeit.** Oberhalb des Minimums hilft zusätzlicher Speicher nur wenig, hauptsächlich indem eine Maschine mehrere Solver-Instanzen gleichzeitig ausführen kann (Openwall).
- **Eine Heuristik, kein Beweis.** Die Entwickler von Equihash argumentierten, dass die Verwendung von weniger Speicher deutlich mehr Rechenaufwand kostet. Eine [Notiz aus dem Jahr 2017](https://doi.org/10.1145/3140649.3140652) von Leo Alcock und Ling Ren wies darauf hin, dass keine Schranke für diesen Kompromiss bekannt ist, erklärte, die Erkenntnisse zeigten keine unmittelbare Bedrohung, und schloss daraus, dass Equihash als heuristisches Verfahren ohne formal bewiesene Sicherheitsgarantien behandelt werden sollte.

## Schwierigkeit und Block-Timing

Anders als Bitcoin berechnet Zcash den Zielwert und damit die Schwierigkeit nach jedem Block neu. Die Regel basiert auf DigiShield v3/v4 mit Vereinfachungen (Protokollspezifikation, Abschnitt 7.7.3):

1. Nehmen Sie den durchschnittlichen Zielwert der letzten 102 Blöcke (17 vor NU7).
2. Messen Sie, wie lange diese Blöcke benötigten, indem Sie den Median-Zeitstempel von 11 Blöcken an jedem Ende des Fensters statt einzelner Zeitstempel verwenden.
3. Dämpfen Sie die Abweichung von der erwarteten Zeit: Nur ein Viertel davon zählt.
4. Begrenzen Sie das Ergebnis auf 84 % bis 132 % der erwarteten Zeit. Der neue Zielwert kann daher höchstens 16 % unter oder 32 % über dem durchschnittlichen Zielwert liegen.
5. Skalieren Sie den durchschnittlichen Zielwert anhand der gemessenen Zeit im Verhältnis zur erwarteten Zeit, ohne jemals über den leichtesten von den Regeln erlaubten Zielwert hinauszugehen.

Die erwartete Zeit zwischen Blöcken hat sich zweimal geändert:

| Ab | Zielabstand | Mittelungsfenster |
|---|---|---|
| Start, Oktober 2016 | 150 Sekunden | 17 Blöcke (2.550 Sekunden) |
| [Blossom](./Blossom.md), Block 653.600, Dezember 2019 ([ZIP 208](https://zips.z.cash/zip-0208)) | 75 Sekunden | 17 Blöcke (1.275 Sekunden) |
| [NU7](./NU7.md), Block 3.543.405, November 2026 ([ZIP 218](https://zips.z.cash/zip-0218)) | 25 Sekunden | 102 Blöcke (2.550 Sekunden) |

[ZIP 218](https://zips.z.cash/zip-0218) erhöhte das Fenster auf 102 Blöcke, damit die Schwierigkeit wieder über 2.550 Sekunden Echtzeit geglättet wird, wie beim Start. Es nennt zwei Gründe: Angriffe zur Manipulation der Schwierigkeit nicht zu erleichtern und kurzfristige Schwankungen der Blockzeiten zu verringern.

Weitere für Miner relevante Regeln:

- **Zeitstempel:** Die Zeit eines Blocks muss später sein als die Medianzeit der vorherigen 11 Blöcke und darf höchstens 90 Minuten danach liegen. Knoten lehnen außerdem Blöcke ab, deren Datum mehr als zwei Stunden vor ihrer eigenen Uhr liegt.
- **Nur Testnet:** Ein Testnet-Block, dessen Zeit mehr als 450 Sekunden nach dem vorherigen Block liegt, kann mit minimaler Schwierigkeit gemined werden. Für Mainnet gibt es keine solche Regel.
- **Die beste Chain:** Jeder Block zählt als Arbeit im umgekehrten Verhältnis zu seinem Zielwert, und Knoten folgen der gültigen Chain mit der größten Gesamtarbeit.

## Mining in der Praxis

- **Pools** kommunizieren mit Minern über die Zcash-Version des Stratum-Protokolls, [ZIP 301](https://zips.z.cash/zip-0301). Der Pool legt für jede Verbindung den ersten Teil der 32-Byte-Nonce fest, damit Miner nicht die Arbeit der anderen wiederholen, und der Miner variiert den Rest. Der Pool sendet mit `mining.set_target` einen Zielwert, und der Miner reicht jede Lösung, die ihn erfüllt, mit `mining.submit` ein. Diese Einreichungen sind die Shares, die ein Pool bei der Auszahlung an Miner zählt.
- **Hashrate** wird in Lösungen pro Sekunde (Sol/s) und ihren Vielfachen wie kSol/s gemessen. Sie kann nicht mit den für SHA-256-Coins verwendeten Hashes pro Sekunde verglichen werden.
- **Hardware:** GPUs und CPUs können weiterhin Equihash-Solver ausführen, konkurrieren jedoch mit Equihash-ASICs im selben Netzwerk. Der [Zcash Mining Guide](/using-zcash/zcash-mining-guide) behandelt Hardware, Pools und Rentabilität.

## ASICs und die Debatte von 2018

- **April 2016:** Der Beitrag des Unternehmens Zcash [Warum Equihash?](https://zodl.com/why-equihash/) erklärte, dass kosteneffektive ASICs nach dessen Einschätzung „in absehbarer Zukunft“ unwahrscheinlich seien und dass es den Proof of Work erneut ändern könnte, falls es einen Fehler in Equihash fände.
- **November 2016:** Die [Openwall-Analyse](https://www.openwall.com/articles/Zcash-Equihash-Analysis) stellte fest, dass Equihash speicherintensiv, aber nicht sequenziell speicherintensiv ist, und erwartete das Erscheinen kundenspezifischer Mining-Hardware „wenn/sobald ein ausreichend wahrgenommener Anreiz besteht“.
- **Mai 2018:** Bitmain [kündigte](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash) den Antminer Z9 mini an, einen ASIC für Equihash, dessen Auslieferung im Juni beginnen sollte. Die [Zcash Foundation](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/) erklärte, sie werde ASIC-Resistenz untersuchen und ein ZIP vorbereiten, falls sie dies für notwendig halte. Das Unternehmen Zcash [erklärte](https://zodl.com/zcash-company-statement-on-asics/), es nehme keine technische Position ein, während es Overwinter und Sapling ausliefere, werde aber ein Upgrade erwägen, das den ZIP-Prozess durchlaufe.
- **Juni 2018:** Bei Zcon0 in Montreal stimmte ein von der Zcash Foundation geleitetes Community-Governance-Panel mit 45 zu 19 Stimmen dagegen, ASIC-Resistenz zu priorisieren, und mit 38 zu 26 Stimmen dafür, längerfristige Optionen zu erforschen ([CoinDesk](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)).
- **Das Ergebnis:** Keine Änderung. Die aktuelle Protokollspezifikation setzt weiterhin n = 200 und k = 9. Andere Coins, die die Parameter von Zcash wiederverwendet hatten, trafen eigene Entscheidungen: Bitcoin Gold beispielsweise [kündigte im Juni 2018 an](https://www.bitcoingold.org/equihash-btg-our-new-pow-algorithm/), zu Equihash mit n = 144 und k = 5 zu wechseln.

## Equihash und die Zukunft von Zcash

- **NU7 ließ das Rätsel unverändert.** Für Miner änderte es den Blockabstand, das Mittelungsfenster, die Blocksubvention und die Aufteilung der Gebühren. Die Equihash-Parameter blieben gleich.
- **Crosslink behält das Mining bei.** Die Shielded Labs-[Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) erklärt, dass Zcash nach seinem Entwurf „eine Proof-of-Work-Blockchain bleibt“: Miner erzeugen weiterhin Blöcke, und durch gestaktes ZEC abgesicherte Finalisierer fügen daneben eine Finalitätsschicht hinzu. Crosslink ist weiterhin ein Vorschlag. Es bräuchte ein ZIP sowie starke Unterstützung durch Community und Coinholder, bevor es Teil eines Netzwerk-Upgrades werden könnte.

## Häufige Fehler

- **„Equihash ist eine Hash-Funktion.“** Es ist ein Proof-of-Work-Rätsel. Es verwendet BLAKE2b zum Aufbau seiner Liste, und die abschließende Schwierigkeitsprüfung verwendet SHA-256d.
- **„Equihash kann nicht mit ASICs gemined werden.“** Doch. Equihash-ASICs werden seit 2018 verkauft.
- **„Mehr RAM bedeutet mehr Hashrate.“** Nur bis zu der Menge, die ein Solver benötigt. Danach ermöglicht zusätzlicher Speicher hauptsächlich die Ausführung weiterer Solver-Instanzen.
- **„Sol/s entspricht H/s.“** Nein. Sol/s zählt Equihash-Lösungen, und ein Solver-Durchlauf findet etwa zwei davon.
- **„NU7 änderte den Mining-Algorithmus.“** Nein. Die Schwierigkeitsanpassung senkte die Arbeit pro Block, um Blöcke im 25-Sekunden-Takt zu erreichen, aber Miner lösen dasselbe Rätsel.
- **„Crosslink wird Miner ersetzen.“** Laut seinen Entwicklern nicht. Es fügt Finalität zusätzlich zum Proof of Work hinzu.

## Glossar

| Begriff | Bedeutung in einfacher Sprache |
|---|---|
| Proof of work (PoW) | Ein Rätsel, das teuer zu lösen und günstig zu prüfen ist und bestimmt, wer den nächsten Block hinzufügt |
| Equihash | Der speicherintensive Proof of Work, den Zcash mit n = 200 und k = 9 verwendet |
| Generalized birthday problem | Mehrere Zeichenfolgen in einer Liste finden, deren XOR null ist; das mathematische Problem, auf dem Equihash basiert |
| Wagner's algorithm | Die Methode Runde für Runde zum Lösen des verallgemeinerten Geburtstagsproblems |
| Algorithm binding | Zusätzliche Equihash-Regeln, die nur Lösungen akzeptieren, die wie die Ausgabe der Methode Runde für Runde geformt sind |
| Nonce | Ein 32-Byte-Header-Feld, das der Miner zwischen Versuchen ändert |
| Target | Die Zahl, die der Header-Hash nicht überschreiten darf; ein niedrigerer Zielwert bedeutet höhere Schwierigkeit |
| `nBits` | Die kompakte Kodierung des in jedem Block-Header gespeicherten Zielwerts |
| Block target spacing | Die durchschnittliche Zeit zwischen Blöcken, auf die die Schwierigkeit zielt: seit NU7 25 Sekunden |
| Sol/s | Lösungen pro Sekunde, die Einheit für die Equihash-Hashrate |
| Stratum | Das Protokoll, das Pools und Miner zum Teilen von Arbeit verwenden ([ZIP 301](https://zips.z.cash/zip-0301)) |
| ASIC | Ein Chip, der für eine Aufgabe gebaut wurde, hier zum Lösen von Equihash |

## FAQ

**Hat Zcash seinen Proof of Work jemals geändert?** Nein. Die Parameter lauten seit dem Start n = 200 und k = 9. Blossom und NU7 änderten, wie oft Blöcke eintreffen, nicht das Rätsel.

**Warum ist ein Zcash-Block-Header so viel größer als der von Bitcoin?** Hauptsächlich wegen der 1.344 Byte großen Equihash-Lösung sowie einer 32-Byte-Nonce statt einer 4-Byte-Nonce.

**Warum werden Testnet-Blöcke manchmal mit fast keiner Arbeit gefunden?** Testnet akzeptiert einen Block mit minimaler Schwierigkeit, wenn seine Zeit mehr als 450 Sekunden nach der des vorherigen Blocks liegt. Mainnet nicht.

**Kann ich Zcash mit einer Grafikkarte minen?** Sie können einen GPU-Solver ausführen, konkurrieren jedoch mit ASICs im selben Netzwerk. Lesen Sie den [Zcash Mining Guide](/using-zcash/zcash-mining-guide) und prüfen Sie zuerst die Rentabilität.

**Beeinflusst Equihash meine Privatsphäre?** Nein. Proof of Work sichert die Blockerzeugung. Was eine Transaktion offenlegt, hängt von den verwendeten Shielded Pools und Adresstypen ab; siehe [Wer kann Ihre Zcash-Zahlung (Zcash payment) sehen](/start-here/who-can-see-your-zcash-payment).

## Testen Sie Ihr Verständnis

1. Wie viele Listenpositionen enthält eine Zcash-Equihash-Lösung, und warum benötigt sie 1.344 Byte?
2. Welche zwei Prüfungen muss der Proof of Work eines Blocks bestehen?
3. Warum erhöhte NU7 das Mittelungsfenster von 17 auf 102 Blöcke?
4. Was entschied das Community-Panel im Juni 2018 über ASIC-Resistenz?

Antworten: (1) 512 Positionen mit jeweils 21 Bit, und 512 × 21 Bit = 1.344 Byte; (2) die Lösung muss eine gültige Equihash-Lösung sein, und der SHA-256d-Hash des gesamten Headers muss höchstens dem Zielwert entsprechen; (3) um die Schwierigkeit bei einem Abstand von 25 Sekunden über 2.550 Sekunden Echtzeit zu glätten, sodass die Manipulation der Schwierigkeit nicht einfacher wird und die Blockzeiten weniger schwanken; (4) es stimmte mit 45 zu 19 Stimmen dagegen, ASIC-Resistenz zu priorisieren, und Zcash behielt Equihash bei.

### Ressourcen

[Equihash: Asymmetrischer Proof of Work auf Grundlage des verallgemeinerten Geburtstagsproblems (NDSS 2016)](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf), vollständige Version im [Cryptology ePrint Archive](https://eprint.iacr.org/2015/946)

[Zcash Protokollspezifikation, Abschnitte 7.6 und 7.7](https://zips.z.cash/protocol/protocol.pdf)

[ZIP 301: Zcash Stratum-Protokoll](https://zips.z.cash/zip-0301)

[ZIP 208: Kürzerer Block-Zielabstand](https://zips.z.cash/zip-0208)

[ZIP 218: 25-Sekunden-Block-Zielabstand](https://zips.z.cash/zip-0218)

[Neue Alpha-Version: Equihash und Founders' Reward (April 2016)](https://zodl.com/new-alpha-release-equihash-and-founders-reward/)

[Warum Equihash? (April 2016)](https://zodl.com/why-equihash/)

[Eine Analyse der Verwendung des Equihash-Proof-of-Work-Verfahrens durch Zcash (Openwall, November 2016)](https://www.openwall.com/articles/Zcash-Equihash-Analysis)

[Bekanntgabe der Gewinner der Open-Source-Miner-Challenge (Dezember 2016)](https://zodl.com/open-source-miner-winners/)

[Eine Anmerkung zur Sicherheit von Equihash (2017)](https://doi.org/10.1145/3140649.3140652)

[Der neueste Crypto-ASIC von Bitmain kann Zcash minen (CoinDesk, Mai 2018)](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash)

[Die Rolle der Zcash Foundation in der Zcash-Debatte über ASIC-Resistenz (Mai 2018, archiviert)](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/)

[Stellungnahme des Unternehmens Zcash zu ASICs (Mai 2018)](https://zodl.com/zcash-company-statement-on-asics/)

[Zcash stimmt gegen ASIC-Resistenz zum Vorteil großer Miner (CoinDesk, Juni 2018)](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)

[Crosslink FAQ (Shielded Labs)](https://shieldedlabs.net/crosslink-faq/)

## Verwandte Seiten

| Seite | Warum sie verwandt ist |
|---|---|
| [Zcash Mining Guide](/using-zcash/zcash-mining-guide) | wie Mining-Hardware auf einen Pool ausgerichtet wird |
| [Zcash Mining Pools](/using-zcash/zcash-mining-pools) | Pools, die Equihash-Miner akzeptieren |
| [NU7](./NU7.md) | das Upgrade, das Blöcke auf 25 Sekunden umstellte |
| [Blossom](./Blossom.md) | das Upgrade, das Blöcke von 150 auf 75 Sekunden umstellte |
| [Was 25-Sekunden-Blöcke tatsächlich ändern](/research/what-25-second-blocks-actually-change) | das Schwierigkeitsfenster und veraltete Blöcke nach NU7 |
| [Crosslink Protokoll](./Crosslink_Protocol.md) | die vorgeschlagene Finalitätsschicht, die neben Proof of Work liegen würde |
| [Hash-Funktionen](/zero-to-zero-knowledge/hash-functions) | BLAKE2b, SHA-256 und die anderen Hash-Funktionen hinter Zcash |

---
