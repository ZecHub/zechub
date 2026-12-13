<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Escrow.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# FROST Treuhand mit 2-von-3

Ein Treuhandgeschäft ermöglicht zwei Personen, die einander nicht vertrauen, miteinander zu handeln: Das Geld des Käufers bleibt gesperrt, bis das Geschäft abgewickelt ist, und eine neutrale dritte Partei schlichtet Streitigkeiten. Mit [FROST](FROST.md) funktioniert das auf Zcash wie eine gewöhnliche Shielded-Transaktion.

## Die Einrichtung

Der Käufer, der Verkäufer und ein Schiedsrichter erstellen eine FROST Gruppe mit einem Schwellenwert von 2 von 3. Jeder hält einen Anteil am ausgabeberechtigenden Schlüssel; niemand besitzt den vollständigen Schlüssel. Die Adresse der Gruppe ist eine normale Shielded-Adresse, und neu eingehende Gelder landen im [Ironwood](Ironwood.md)-Pool, der seit NU6.3 live ist. Der Orchard-Pool nimmt keine neuen Werte mehr an ([ZIP 258](https://zips.z.cash/zip-0258)). Der Käufer zahlt von einer Wallet, die Ironwood unterstützt, an die Adresse.

FROST teilt nur den ausgabeberechtigenden Schlüssel ([ZIP 312](https://zips.z.cash/zip-0312)). Die anderen Schlüsselbestandteile hinter der Adresse, `nk` und `rivk`, werden nicht aufgeteilt. [ZIP 2005](https://zips.z.cash/zip-2005) lässt die Gruppe ein Geheimnis `sk` privat vereinbaren und leitet sie daraus ab. So bleibt auch Ironwoods quantensicherer Wiederherstellungspfad erhalten. Daher besitzt jedes Gruppenmitglied, auch der Schiedsrichter, den vollständigen Viewing Key des Treuhandkontos.

Verwendet für jedes Geschäft eine neue Gruppe und Adresse, damit ein Schlüsselanteil und der zugehörige Viewing Key immer nur ein Geschäft offenlegen oder bewegen können.

## Drei Möglichkeiten zur Auszahlung

| Fall | Wer signiert | Ergebnis |
|---|---|---|
| Das Geschäft läuft glatt | Käufer + Verkäufer | Der Verkäufer wird bezahlt; der Schiedsrichter muss nicht signieren |
| Streitfall, Verkäufer hat nicht geliefert | Käufer + Schiedsrichter | Der Käufer erhält sein Geld zurück |
| Streitfall, Lieferung nachgewiesen | Verkäufer + Schiedsrichter | Der Verkäufer wird bezahlt |

Keine einzelne Partei kann die Gelder allein bewegen, auch der Schiedsrichter nicht.

## Was jede Partei sieht

- **Käufer und Verkäufer:** Mit dem vollständigen Viewing Key des Treuhandkontos sehen sie die Einzahlung, eine etwaige Memo dazu, den Kontostand und die Auszahlung. Außerdem sehen sie die Transaktion (PCZT), die sie signieren sollen.
- **Schiedsrichter:** Dasselbe. Sein Viewing Key zeigt die Einzahlung, eine etwaige Memo, den Kontostand und die Auszahlung, auch wenn es keinen Streitfall gibt. Bei einem Streitfall sieht er außerdem die Beweise, die die Parteien senden möchten. Über die übrigen Gelder der Parteien erfährt er nichts, da die Treuhandadresse neu ist und nur für ein Geschäft verwendet wird.
- **Die Blockchain:** eine Shielded-Einzahlung und eine Shielded-Auszahlung. Eine FROST-Signatur wird wie eine gewöhnliche Ausgabeberechtigungssignatur eines einzelnen Unterzeichners verifiziert. Die Blockchain zeigt also weder, dass es sich um ein Treuhandgeschäft handelte, noch dass es einen Streitfall gab. Zahlt der Käufer mit Orchard-Geldern, ist der Betrag, der in Ironwood übergeht, öffentlich ([ZIP 318](https://zips.z.cash/zip-0318), Entwurf; [ZecHub: Ironwood](Ironwood.md)).

## Wann der Schiedsrichter signiert

Erst nach einem Streitfall und nur die von ihm beschlossene Auszahlung. Bevor ein sorgfältiger Unterzeichner seinen Anteil freigibt, prüft er die Transaktion selbst und nicht nur den Hash, den er signieren soll:

1. Er berechnet den Sighash aus dem PCZT neu und signiert nur diesen Hash. ZIP 312 verlangt von Unterzeichnern zu prüfen, ob der Hash mit der Transaktion übereinstimmt.
2. Der vereinbarten Adresse wird genau der vereinbarte Betrag gutgeschrieben.
3. Die Gebühr entspricht der üblichen Gebühr von [ZIP 317](https://zips.z.cash/zip-0317) für diese Transaktion.
4. Jeder ausgegebene Note gehört zur Treuhandadresse.
5. Es gibt keine weiteren Ausgaben, außer Wechselgeld zurück an die Treuhandadresse.
6. Die Transaktion hat eine Ablaufhöhe. So wird eine signierte Transaktion, die nie gemint wird, ungültig.

Alles andere wird abgelehnt. Das Zcash Foundation-`frost-client` zeigt dem Unterzeichner nur die hexadezimal codierte Nachricht, die er genehmigen soll ([source](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/frost-client/src/participant/comms/http.rs#L313-L327)). Für diese Prüfungen braucht es daher ein Werkzeug, das das PCZT ausliest.

Optional kann der Schiedsrichter seine Entscheidung (wer wie viel und warum erhält) signieren und sie nur an Käufer und Verkäufer senden. Enthält die Memo der Auszahlung den Hash der Entscheidung, kann der Gewinner die Entscheidung später mit der Transaktion verknüpfen. Die Entscheidung wird standardmäßig nicht veröffentlicht, denn eine öffentliche Entscheidung würde zeigen, dass es einen Streitfall gab.

## Zu beachtende Einschränkungen

- **Kollusion:** Beliebige zwei Unterzeichner können die Gelder an eine beliebige Adresse senden. Der Schiedsrichter kann gemeinsam mit einer Partei die andere betrügen. Wählt einen Schiedsrichter, der etwas zu verlieren hat, und haltet die Geschäfte klein genug, dass das Vertrauen vertretbar bleibt.
- **Schlüsselerzeugung:** Verwendet nach Möglichkeit eine verteilte Schlüsselerzeugung (DKG). Bei einem vertrauenswürdigen Dealer sieht dieser alle Anteile.
- **Verfügbarkeit:** Wenn zwei Parteien verschwinden, sind die Gelder eingefroren. Shielded Notes haben keine Skripte, daher gibt es keine Rückerstattung mit Zeitsperre, etwa „nach Block N kann nur noch der Käufer ausgeben“. Die Ablaufhöhe einer Transaktion ([ZIP 203](https://zips.z.cash/zip-0203)) macht eine nicht geminte Transaktion nach dieser Höhe lediglich ungültig; sie sendet niemals Gelder zurück. Auch eine Sperrzeit hilft nicht: Sie wird nur über die Sequenznummern transparenter Inputs wirksam. Eine Transaktion ohne transparente Inputs ist daher unabhängig von ihrer Sperrzeit endgültig (siehe `IsFinalTx` in [zcashd](https://github.com/zcash/zcash/blob/558f686599586f55def3db86955d74d3be44605e/src/main.cpp#L770-L780) und `Transaction::lock_time` in [Zebra](https://github.com/ZcashFoundation/zebra/blob/58c61ad3d97d9a3f31a6201a848ec58e3e9cf1d9/zebra-chain/src/transaction.rs#L133-L152)).
- **Sicherungen:** Jede Partei sichert ihren Schlüsselanteil, das öffentliche Schlüsselpaket der Gruppe und das Material des Viewing Keys: `sk` unter ZIP 2005 oder zumindest den vollständigen Viewing Key (`ak`, `nk`, `rivk`). Das öffentliche Schlüsselpaket enthält nur den Gruppenschlüssel und die Verifizierungsschlüsselanteile der Unterzeichner. `nk` und `rivk` lassen sich daraus nicht wiederherstellen. Ohne sie kann niemand die Notes des Treuhandkontos finden oder ausgeben. Der vollständige Viewing Key reicht heute aus, um die Notes zu finden und auszugeben, erhält aber nicht den quantensicheren Wiederherstellungspfad von ZIP 2005, für den `sk` (oder `qsk`) erforderlich ist. Stammt der Viewing Key von `zcash-sign` (wie in der predgeAI-Demo unten), kann er nicht aus dem Gruppenschlüssel neu berechnet werden und muss daher gesichert werden. Die Reparatur von Anteilen ist eine Funktion der Bibliotheken von Zcash Foundations FROST, nicht der Kommandozeilenwerkzeuge: `frost-core` bietet ein [repair protocol](https://docs.rs/frost-core/latest/frost_core/keys/repairable/index.html), bei dem zwei Unterzeichner einem dritten helfen, einen verlorenen Anteil wiederherzustellen. Die RedPallas-Ciphersuite in `reddsa`, die von den Werkzeugen verwendet wird, stellt diese Funktion bereit ([`repairable`](https://github.com/ZcashFoundation/reddsa/blob/ed49e9ca0699a6450f6d4a9fe62ff168f5ea1ead/src/frost/redpallas/keys/repairable.rs)). `frost-client` und `zcash-sign` bieten dafür keinen Befehl. Gehen zwei Anteile verloren, sind auch die Gelder verloren.

## Implementierungen

- **[Zcash Foundation FROST tools](https://github.com/ZcashFoundation/frost-tools)** (MIT oder Apache-2.0): Kommandozeilenwerkzeuge für Demos: `frost-client` zur Schlüsselerzeugung und zum Signieren, `frostd` zum Weiterleiten von Nachrichten zwischen Teilnehmern und `zcash-sign` zum Hinzufügen einer FROST-Signatur zu einer Orchard oder Ironwood PCZT. Das Signieren von Ironwood (v6) wurde in [frost-tools#593](https://github.com/ZcashFoundation/frost-tools/pull/593) ergänzt. In einem Netzwerk, in dem NU7 aktiv ist, etwa im heutigen Testnet, kann `zcash-sign` aus `main` ([53df99c](https://github.com/ZcashFoundation/frost-tools/commit/53df99c2bd61f7cb60a0d1f634822a76be3799cf)) nicht signieren: Die festgelegten Abhängigkeiten kennen die NU7-Konsens-Branch-ID nicht ([frost-tools#614](https://github.com/ZcashFoundation/frost-tools/issues/614)). Die predgeAI-Demo unten signiert im Testnet mit diesem Commit und einem [local patch](https://github.com/predgeAI/zcash-escrow/blob/21584577a61b7a23377f4e744059e265f69bcb43/scripts/zcash-sign-nu7.patch), der auf dieselbe Revision von librustzcash wechselt, die `zcash-devtool` verwendet (`eb38d7a`). In diesem Build funktioniert nur `sign`, daher stammen die Schlüssel weiterhin aus dem ungepatchten `zcash-sign`. Hinweis: Die aktuelle Schlüsselerzeugung von `zcash-sign` erzeugt keine Schlüssel für ZIP 2005 (`use_qsk`). Bei mit diesen Schlüsseln empfangenen Notes geht daher der quantensichere Wiederherstellungspfad verloren: Der Viewing Key wird mit dem Orchard-Konstruktor [`from_sk_ak_incompatible_with_quantum_recoverability_and_will_be_removed`](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/zcash-sign/src/generate.rs#L22) erstellt (siehe [frost-tools#591](https://github.com/ZcashFoundation/frost-tools/issues/591)).
- **[frost-zec](https://github.com/OpenPGP-Wallet/frost-zec)** (MIT): ein Prototyp für einen FROST-Unterzeichner mit 2-von-3-Schwelle für Ironwood, mit Schlüsseln nach ZIP 2005 und einem Mitunterzeichner, der das PCZT selbst prüft. Enthalten sind eine [draft QR protocol spec](https://github.com/OpenPGP-Wallet/frost-zec/blob/master/docs/spec.md) (begonnen in [58eb440](https://github.com/OpenPGP-Wallet/frost-zec/commit/58eb44051cdf367f3368cb43642cb71aebcecfd7)) und [tamper cases](https://github.com/OpenPGP-Wallet/frost-zec/tree/master/vectors/tamper) (ergänzt in [8365924](https://github.com/OpenPGP-Wallet/frost-zec/commit/8365924fc23074f2aa8b05f60dde5b1af04fb9e9)): ein Entwurfsformat, das andere Mitunterzeichner übernehmen können, um zu prüfen, ob sie manipulierte PCZTs ablehnen. Bisher wurden nur die eigenen Testfälle von frost-zec zusammengeführt. Prototyp: Schlüsselanteile und `sk` werden unverschlüsselt gespeichert, daher nur für kleine Beträge geeignet. Offenlegung: frost-zec wird von Khadim (OpenPGP-Wallet) geschrieben und gepflegt. Predge, das die predgeAI-Demo unten ausführt, ist nicht dessen Autor; der Autor führte Predge als Betreuer der Manipulationstests auf ([frost-zec#7](https://github.com/OpenPGP-Wallet/frost-zec/issues/7)), und Predge bereitet einen Testfall für sie vor.
- **[predgeAI/zcash-escrow](https://github.com/predgeAI/zcash-escrow)** (MIT): eine Testnet-Demo dieses Treuhandgeschäfts mit 2-von-3-Schwelle, bei der ein vertrauenswürdiger Dealer eingesetzt wird. Sie umfasst signierte Entscheidungen des Schiedsrichters und einen provisorischen Nachrichtentransport. Der Schiedsrichter in der Demo wird von Predge betrieben. Nicht für echtes Geld geeignet.

## Weiterführende Lektüre

- [ZecHub: FROST](FROST.md)
- [ZecHub: FROST und Threshold Custody](FROST_Threshold_Custody.md)
- [ZecHub: Ironwood](Ironwood.md)
- [ZIP 312: FROST für Multisignaturen zur Ausgabeberechtigung](https://zips.z.cash/zip-0312)
- [ZIP 2005: Ironwood zur Quanten-Wiederherstellbarkeit](https://zips.z.cash/zip-2005) (Abschnitt „Verwendung mit FROST“)
- [Zcash Foundation FROST-Buch: Zcash technische Details](https://frost.zfnd.org/zcash/technical-details.html) (Schlüsselableitung und Sicherungen)
