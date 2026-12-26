# Zcash Netzwerk-Upgrades

Zcash entwickelt sich durch Netzwerk-Upgrades weiter: koordinierte Änderungen an den Regeln, auf die sich alle Knoten einigen und die jeweils bei einer festgelegten Blockhöhe aktiviert werden. Die meisten der folgenden Upgrades haben eine eigene Seite, auf der in einfacher Sprache erklärt wird, was geändert wurde und warum. Neu bei Zcash? Lies die Seiten der Reihe nach, von Sprout bis NU8.

Die visuelle Darstellung der Entwicklung des Datenschutzes von Zcash im Zuge dieser Upgrades findest du unter [Die Entwicklung des Datenschutzes](https://zechub.wiki/zcash-evolution). Diese Seite ist das Verzeichnis. Dort findest du den Zeitstrahl.

<div className="hidden md:block">

| Upgrade | Aktivierung (UTC) | Block | Branch-ID | Änderungen |
|---|---|---|---|---|
| [Sprout](../zcash-tech/sprout) | 28. Oktober 2016 | Genesis | 00000000 | Der Start: der erste geschützte Pool und zk-SNARK private Transaktionen |
| [Overwinter](../zcash-tech/overwinter) | 26. Juni 2018 | 347,500 | 5ba81b19 | Replay-Schutz, Transaktionsversionierung und Ablaufdatum, wodurch sichere Upgrades möglich wurden |
| [Sapling](../zcash-tech/sapling) | 29. Oktober 2018 | 419,200 | 76b809bb | Effiziente geschützte Transaktionen, schnell genug für Smartphones und Hardware-Wallets |
| [Blossom](../zcash-tech/blossom) | 11. Dezember 2019 | 653,600 | 2bb40e60 | Schnellere Blöcke von etwa 75 Sekunden und höherer Durchsatz |
| [Heartwood](../zcash-tech/heartwood) | 16. Juli 2020 | 903,000 | f5b9230b | Geschützte Mining-Belohnungen und schlankere Clients (FlyClient) |
| [Canopy](../zcash-tech/canopy) | 18. November 2020 | 1,046,400 | e9ff75a6 | Der Entwicklungsfonds, das erste Halving und das Auslaufen des Sprout-Pools |
| [NU5](../zcash-tech/nu5) | 31. Mai 2022 | 1,687,104 | c2d6d0b4 | Der Orchard-Pool mit Halo 2 (ohne vertrauenswürdige Einrichtung), vereinheitlichte Adressen und v5-Transaktionen |
| [NU6](../zcash-tech/nu6) | 23. November 2024 | 2,726,400 | c8e71055 | Die Deferred Dev Fund Lockbox und eine neue Aufteilung der Entwicklungsfinanzierung |
| [NU6.1](../zcash-tech/nu6-1) | 24. November 2025 | 3,146,400 | 4dec4df0 | Governance durch die Community und Coin-Inhaber über diese Finanzierung |
| [NU6.2](../zcash-tech/nu6-2) | 3. Juni 2026 | 3,364,600 | 5437f330 | Eine dringende Fehlerbehebung korrigierte die Orchard-Schaltung |
| [Ironwood (NU6.3)](../zcash-tech/ironwood) | 28. Juli 2026 | 3,428,143 | 37a5165b | Der Ironwood-Pool und ein öffentliches Drehkreuz, mit dem jeder den Bestand prüfen kann |
| [NU7](../zcash-tech/nu7) | 6. November 2026 | 3,543,405 | 77190ad9 | 25-Sekunden-Blöcke (ZIP 218), Wiederverwertung von NSM-Gebühren (ZIP 235+237), Auslaufen von Sprout (ZIP 2003) |
| [NU8](../zcash-tech/nu8) | 17. Dezember 2026 | 3,685,000 | 42e13092 | Postquanten-transparente Adressen mit Bonsai-Signaturen (ZIP 273+274), keine neuen Einzahlungen in Sapling (ZIP 219), v7-Transaktionen (ZIP 248) |

</div>

<div className="md:hidden">

| Upgrade | Aktivierung (UTC) |
|---|---|
| [Sprout](../zcash-tech/sprout)<br />Der Start: der erste geschützte Pool und zk-SNARK private Transaktionen | 28. Oktober 2016<br />Block Genesis |
| [Overwinter](../zcash-tech/overwinter)<br />Replay-Schutz, Transaktionsversionierung und Ablaufdatum, wodurch sichere Upgrades möglich wurden | 26. Juni 2018<br />Block 347,500 |
| [Sapling](../zcash-tech/sapling)<br />Effiziente geschützte Transaktionen, schnell genug für Smartphones und Hardware-Wallets | 29. Oktober 2018<br />Block 419,200 |
| [Blossom](../zcash-tech/blossom)<br />Schnellere Blöcke von etwa 75 Sekunden und höherer Durchsatz | 11. Dezember 2019<br />Block 653,600 |
| [Heartwood](../zcash-tech/heartwood)<br />Geschützte Mining-Belohnungen und schlankere Clients (FlyClient) | 16. Juli 2020<br />Block 903,000 |
| [Canopy](../zcash-tech/canopy)<br />Der Entwicklungsfonds, das erste Halving und das Auslaufen des Sprout-Pools | 18. November 2020<br />Block 1,046,400 |
| [NU5](../zcash-tech/nu5)<br />Der Orchard-Pool mit Halo 2 (ohne vertrauenswürdige Einrichtung), vereinheitlichte Adressen und v5-Transaktionen | 31. Mai 2022<br />Block 1,687,104 |
| [NU6](../zcash-tech/nu6)<br />Die Deferred Dev Fund Lockbox und eine neue Aufteilung der Entwicklungsfinanzierung | 23. November 2024<br />Block 2,726,400 |
| [NU6.1](../zcash-tech/nu6-1)<br />Governance durch die Community und Coin-Inhaber über diese Finanzierung | 24. November 2025<br />Block 3,146,400 |
| [NU6.2](../zcash-tech/nu6-2)<br />Eine dringende Fehlerbehebung korrigierte die Orchard-Schaltung | 3. Juni 2026<br />Block 3,364,600 |
| [Ironwood (NU6.3)](../zcash-tech/ironwood)<br />Der Ironwood-Pool und ein öffentliches Drehkreuz, mit dem jeder den Bestand prüfen kann | 28. Juli 2026<br />Block 3,428,143 |
| [NU7](../zcash-tech/nu7)<br />25-Sekunden-Blöcke (ZIP 218), Wiederverwertung von NSM-Gebühren (ZIP 235+237), Auslaufen von Sprout (ZIP 2003) | 6. November 2026<br />Block 3,543,405 |
| [NU8](../zcash-tech/nu8)<br />Postquanten-transparente Adressen mit Bonsai-Signaturen (ZIP 273+274), keine neuen Einzahlungen in Sapling (ZIP 219), v7-Transaktionen (ZIP 248) | 17. Dezember 2026<br />Block 3,685,000 |

</div>

Die Datumsangaben sind in UTC. Manche Dashboards zeigen die Ortszeit an; gemeint sind derselbe Block und derselbe Zeitpunkt. Der feste Auslöser jedes Upgrades ist die Aktivierungs-Blockhöhe, nicht das Kalenderdatum.

### Status von NU8

NU8 wurde im Mainnet bei Höhe **3,685,000** aktiviert ([ZIP 280](https://zips.z.cash/zip-0280), noch als Entwurf) am **17. Dezember 2026** (03:33 UTC; in US-Zeitzonen am Abend des 16. Dezember). Zuvor wurde es im öffentlichen Testnet bei Höhe **4,726,000** aktiviert. Veröffentlichungen für Knoten ohne Mainnet-Unterstützung für NU8 wurden vor der Aktivierungshöhe eingestellt; auf der Seite [NU8 findest du](../zcash-tech/nu8) Informationen zu den Änderungen und zum erforderlichen Upgrade. Consensus-Branch-ID: `0x42E13092`.

## So funktioniert ein Netzwerk-Upgrade

- **Aktivierungshöhe.** Jedes Upgrade wird bei einer bestimmten Blockhöhe aktiviert, sodass alle Knoten ihre Regeln beim selben Block ändern. Das Kalenderdatum ist lediglich eine Schätzung, wann dieser Block erreicht wird.
- **Branch-ID.** Jedes Upgrade hat eine Consensus-Branch-ID, gegen die Transaktionen signiert werden. Eine für ein Upgrade erstellte Transaktion ist daher unter einem anderen Upgrade nicht gültig ([ZIP 200](https://zips.z.cash/zip-0200)).
- **Betreiber von Knoten müssen ein Upgrade durchführen.** Ein Knoten, der vor der Aktivierung nicht aktualisiert wird, folgt weiterhin den alten Regeln und fällt aus dem Netzwerk. Siehe [Vollständige Knoten](/zcash-tech/full-nodes).
- **Die meisten Nutzer müssen nur ihre Wallet aktualisieren.** Wallet-Apps berücksichtigen die neuen Transaktionsregeln. Deine Guthaben und Adressen bleiben unverändert.
## NU7

NU7 wurde im Mainnet bei Block **3,543,405** am 6. November 2026 aktiviert ([ZIP 259](https://zips.z.cash/zip-0259)). Die Consensus-Branch-ID lautet `0x77190ad9`. Um der Chain nach der Aktivierung zu folgen, benötigt ein Knoten Zebra 7.0.0 oder höher oder Zakura 1.7.0 oder höher.

Was NU7 einführt (ZIP 259):

- **25-Sekunden-Blöcke** ([ZIP 218](https://zips.z.cash/zip-0218)): alle 25 statt 75 Sekunden ein Block, mit einem Drittel der Belohnung pro Block. Die tägliche Ausgabe bleibt etwa gleich.
- **Gebührenentfernung und der Network Sustainability Mechanism** ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)): 60 % der Transaktionsgebühren jedes Blocks verlassen den Umlauf und werden in einem Guthaben erfasst, das ab Block 8,939,664 durch Blockbelohnungen wieder ausgegeben wird.
- **Keine Transaktionen der Version 4 mehr** ([ZIP 2003](https://zips.z.cash/zip-2003)). Blöcke akzeptieren außerdem keine Sprout JoinSplits mehr (ZIP 218).
- **Finanzierungsströme** ([ZIP 214](https://zips.z.cash/zip-0214) Revision 3, [ZIP 2008](https://zips.z.cash/zip-2008)): Die beiden Finanzierungsströme für die Entwicklung werden bis nach dem dritten Halving nach NU7 verlängert, und dem Zcash Community Grants-Strom wird ein neuer Empfänger hinzugefügt.
- Begrenzungen für geschützte Aktionen pro Block und ein größeres Zeitfenster für die Schwierigkeitsberechnung (17 statt 102 Blöcke).

NU7 umfasst nicht [Zcash Shielded Assets](/zcash-tech/zcash-shielded-assets): ZIP 259 führt weder ZIP 226 noch ZIP 227 auf. Die Zahlen hinter dem neuen Blockzeitplan findest du unter [Zcash Geldpolitik](/start-here/zcash-monetary-policy).
## NU8

NU8 wurde im Mainnet bei Block **3,685,000** am 17. Dezember 2026 aktiviert ([ZIP 280](https://zips.z.cash/zip-0280)). Die Consensus-Branch-ID lautet `0x42E13092`. Zuvor wurde es im öffentlichen Testnet bei Höhe **4,726,000** aktiviert (11. Dezember 2026).

Was NU8 einführt (ZIP 280):

- **Bonsai transparente Adressen** ([ZIP 273](https://zips.z.cash/zip-0273), [ZIP 274](https://zips.z.cash/zip-0274)): Transparente Coins, die an die neue Adressart gesendet werden, werden mit hashbasierten Signaturen ausgegeben, die bekannten Quantenangriffen standhalten. Alte transparente Adressen funktionieren weiterhin wie bisher.
- **Keine neuen Werte in Sapling** ([ZIP 219](https://zips.z.cash/zip-0219)): Der Pool kann nur noch verlassen werden. Vorhandene Sapling-Coins bleiben ausgebbar.
- **Erweiterbares Transaktionsformat v7** ([ZIP 248](https://zips.z.cash/zip-0248)) mit expliziten Gebühren ([ZIP 2002](https://zips.z.cash/zip-2002)); die Formate v5 und v6 bleiben gültig.
- **Finanzierung** ([ZIP 1018](https://zips.z.cash/zip-1018)): Der Zcash Community Grants-Strom wird in eine Lockbox für einen künftigen Entwicklungs- und Rechtsverteidigungsfonds verschoben.

Die vollständige Erläuterung findest du unter [NU8, einfach erklärt](/zcash-tech/nu8).
Den Zeitstrahl [Entwicklung des Datenschutzes](https://zechub.wiki/zcash-evolution) und [ZIP 259](https://zips.z.cash/zip-0259) mit allen Details findest du hier. Zeitstrahl im Forum: [NU7 Zeitstrahl](https://forum.zcashcommunity.com/t/nu7-timeline/57655).

## Verwandte Seiten

- [Zcash Verbesserungsvorschläge](/guides/zcash-improvement-proposals): die ZIPs, die jedes Upgrade definieren
- [Zcash Geldpolitik](/start-here/zcash-monetary-policy): Blockzeitplan, Ausgabe und Änderungen an NU7
- [Vollständige Knoten](/zcash-tech/full-nodes): einen Knoten betreiben und aktuell halten
- [Zcash Governance](/zcash-community/zcash-governance): wie Upgrades vorgeschlagen und beschlossen werden
