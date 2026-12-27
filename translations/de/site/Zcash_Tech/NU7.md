<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# NU7

NU7 wurde am 6. November 2026 (02:34 UTC; am Abend des 5. November in US-Zeitzonen) bei Block 3,543,405 auf Zcash Mainnet aktiviert und ist seitdem in Betrieb.

> **Historischer Eintrag.** Diese Seite beschreibt NU7 in dem Zustand, in dem es bei der Aktivierung am 6. November 2026 war. Spätere Netzwerk-Upgrades können diese Regeln geändert haben. Den aktuellen Stand findest du unter [Network Upgrades](/start-here/network-upgrades).

NU7 ist ein Zcash [Netzwerk-Upgrade](../start-here/network-upgrades), das mit [ZIP 259](https://zips.z.cash/zip-0259) umgesetzt wurde. Es verkürzte die Zeit zwischen Blöcken von 75 auf 25 Sekunden, begrenzte die Anzahl geschützter Aktionen pro Block, begann damit, 60 % der Transaktionsgebühren aus dem Umlauf zu nehmen, damit sie später an Miner ausgegeben werden können, und erklärte Transaktionen der Version 4 für ungültig. Damit wurde der alte Sprout-Pool stillgelegt. Ein neues Transaktionsformat wurde nicht eingeführt. Die Branch-ID des Konsenses lautet `0x77190ad9`.

## Auf einen Blick

| | |
|---|---|
| **Aktivierung** | Mainnet-Block 3,543,405, 6. November 2026, 02:34 UTC. Testnet: Block 4,465,026, 4. Oktober 2026 |
| **Umgesetzt durch** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **Branch-ID des Konsenses** | 77190ad9 |
| **Wichtigste Änderungen** | 25-Sekunden-Blöcke ([ZIP 218](https://zips.z.cash/zip-0218)), Limits für geschützte Aktionen, der Network Sustainability Mechanism ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), Transaktionen der Version 4 nicht mehr zulässig ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Blocksubvention** | 0.52083333 ZEC pro Block statt 1.5625. Pro Tag werden weiterhin etwa 1,800 ZEC ausgegeben |
| **Gebühren** | 60 % der Gebühren jedes Blocks verlassen den Umlauf und werden ab Block 8,939,664 (voraussichtlich um Februar 2031) erneut an Miner ausgegeben |
| **Sprout** | Nicht ausgebbar, da nur Transaktionen der Version 4 dafür verwendet werden können |
| **Software** | Zebra 7.0.0 oder höher. Es gibt keine zcashd-Version mit NU7-Unterstützung |

## Warum das wichtig ist

Vor NU7 wartete man durchschnittlich 75 Sekunden auf eine erste Bestätigung – zu lange für eine Ladenkasse, eine Einzahlung bei einer Börse oder einen Cross-Chain-Swap. NU7 verkürzte die Wartezeit auf etwa 25 Sekunden, ohne mehr ZEC auszugeben: Die Belohnung pro Block wurde auf ein Drittel gesenkt, sodass die tägliche Ausgabe gleich blieb. Außerdem ist dies das erste Upgrade mit einem Mechanismus, der die Netzwerksicherheit finanzieren soll, wenn die Blockbelohnungen sinken.

Neu bei Zcash? Beginne mit [Was ist ZEC und Zcash](../start-here/what-is-zec-and-zcash) und [Shielded Pools](../using-zcash/shielded-pools) und kehre dann hierher zurück.

## Veranschaulichung

Stell dir die Blockchain als Zugstrecke vor. Vor NU7 fuhr alle 75 Sekunden ein Zug ab und konnte so viele Fahrgäste mitnehmen, wie in 2 MB Platz fanden. NU7 lässt alle 25 Sekunden einen Zug fahren, zahlt jedem Lokführer ein Drittel des bisherigen Fahrpreises, sodass die Tagessumme gleich bleibt, und begrenzt die Zahl der schwersten Fahrgäste (geschützte Aktionen), die in einen Zug einsteigen können. So kann die Prüfung eines einzelnen Zuges nicht zu lange dauern.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## Was NU7 geändert hat

### Zielabstand von 25 Sekunden zwischen Blöcken (ZIP 218)

- Die Schwierigkeitsanpassung zielt jetzt auf einen Block alle **25 Sekunden** statt alle 75 Sekunden ab. Ein Block kommt damit dreimal so häufig.
- Die Blocksubvention wurde durch drei geteilt: **0.52083333 ZEC** pro Block in der aktuellen Halbierungsperiode (zuvor 1.5625 ZEC). Die tägliche Ausgabe bleibt bei etwa 1,800 ZEC (3,456 statt 1,152 Blöcken pro Tag).
- Halbierungen finden weiterhin alle vier Jahre statt. Da die Blöcke schneller erzeugt werden, wurde die nächste Halbierung auf Block **6,132,390** vorgezogen. Bei einem Abstand von 25 Sekunden wird sie voraussichtlich Ende November 2028 stattfinden (ZIP 259).
- Das Fenster für die Berechnung des Schwierigkeitsdurchschnitts wurde von 17 auf **102 Blöcke** vergrößert. So betrachtet die Anpassung weiterhin einen ähnlich langen Zeitraum.
- Der Standardablauf von Transaktionen wurde von 40 auf **120 Blöcke** verlängert. Das entspricht weiterhin etwa 50 Minuten.

### Limits für geschützte Aktionen (ZIP 218)

Jeder Block hat jetzt ein gemeinsames Budget und Limits pro Pool:

| Limit | Pro Block |
|---|---|
| Alle geschützten Aktionen über alle Pools hinweg | 330 |
| Orchard-Aktionen | 330 |
| Ironwood-Aktionen | 330 |
| Sapling-Eingaben + Ausgaben | 300 |
| Sprout JoinSplits | nicht zulässig |

Vor NU7 konnte ein voller 2-MB-Block etwa 617 Orchard- oder Ironwood-Aktionen oder etwa 2,107 Sapling-Ausgaben enthalten, ohne Limits pro Pool. ZIP 218 legt die neuen Obergrenzen so fest, dass im ungünstigsten Fall die Belastung für Knoten und synchronisierte Wallets trotz dreimal so vieler Blöcke geringer ausfällt als zuvor (beispielsweise sinkt die maximale Bandbreite für den geschützten Light-Client-Sync von etwa 271 auf 169 MB pro Tag). Gleichzeitig steigt der Durchsatz des Orchard-Protokolls auf mehr als das Doppelte (bei Transaktionen mit 2 Aktionen etwa 2.9 statt 6.6 Transaktionen pro Sekunde).

### Network Sustainability Mechanism (ZIP 235 + ZIP 237)

- **Gebührenentnahme (ZIP 235):** 60 % der Transaktionsgebühren jedes Blocks werden aus dem Umlauf genommen; die übrigen 40 % gehen wie bisher an den Miner. Anders als bei einem Burn werden die entnommenen ZEC erfasst, damit sie später erneut ausgegeben werden können.
- **Erneute Ausgabe (ZIP 237):** Die entnommenen ZEC werden im öffentlichen Konsenszustand unter dem Namen NSM Value Balance gespeichert. Bei NU7 wurde dieser Wert mit Beträgen aufgefüllt, die Miner in der Vergangenheit nicht beansprucht hatten. Ab Block **8,939,664** (voraussichtlich um Februar 2031) wird pro Block zusätzlich zum regulären Halbierungsplan ein fester Anteil dieses Guthabens ausgegeben.
- Die maximale Geldmenge steigt nicht. Wenn das Guthaben null erreicht, entspricht die Ausgabe genau dem bisherigen Halbierungsplan.
- NU7 hat [ZIP 233](https://zips.z.cash/zip-0233) (freiwillige Entnahme durch Nutzer) und [ZIP 234](https://zips.z.cash/zip-0234) (Ersetzen der Halbierungen durch eine glatte Kurve) **nicht** umgesetzt. In der Abstimmung der Coinholder wurde in ZIP 237 das Design gewählt, das die Halbierungen beibehält.
- Die Zahlen (das Startguthaben von 368.58 ZEC, der Anteil der erneuten Ausgabe pro Block und der Grund für den Start bei Block 8,939,664) findest du auf der Seite [Network Sustainability Mechanism](./Network_Sustainability_Mechanism.md).

### Transaktionen der Version 4 nicht mehr zulässig (ZIP 2003)

- Ab NU7 ist jede Transaktion der Version 4 ungültig: nicht nur Sprout-Transfers, sondern auch reine transparente Transaktionen und Sapling-Transaktionen im v4-Format. Transaktionen der Version 5 (NU5) und Version 6 ([Ironwood](../zcash-tech/ironwood)) bleiben unverändert.
- Sprout-Transfers gibt es nur im v4-Format. Daher kann der [Sprout](../zcash-tech/sprout)-Pool nicht mehr ausgegeben werden. Siehe [Recovering Funds](../using-zcash/recovering-funds).

### Kleinere Änderungen

- Überarbeitungen der Regeln für den Entwicklungsfonds, damit Förderströme mit 25-Sekunden-Blöcken funktionieren ([ZIP 207](https://zips.z.cash/zip-0207) Revision 2, [ZIP 214](https://zips.z.cash/zip-0214) Revision 3) sowie eine Aktualisierung der Adressliste für Förderströme ([ZIP 2008](https://zips.z.cash/zip-2008)).
- NU7-Knoten geben im Mainnet die Netzwerkprotokollversion **170190** bekannt und trennen nach der Aktivierung ältere Peers.

## Was NU7 nicht getan hat

- **Kein neues Transaktionsformat.** NU7 vermied bewusst eine weitere Migration von Wallets und Parsern, direkt nachdem Ironwood Transaktionen der Version 6 eingeführt hatte.
- **Keine Änderung der maximalen Geldmenge oder des vierjährigen Halbierungsrhythmus.**
- **Keine Änderung der Reifezeit für Coinbase-Transaktionen.** Geminte Coins müssen weiterhin 100 Blöcke warten, bevor sie ausgegeben werden können (jetzt etwa 42 Minuten statt ungefähr 2 Stunden).
- **Kein neuer geschützter Pool.** Ironwood (NU6.3) ist weiterhin der neueste Pool; Orchard ist seit Ironwood nur zum Ausgeben verfügbar.

## Was die einzelnen Gruppen tun mussten

- **Betreiber von Knoten:** [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) oder höher ausführen. Zebra 7 aktualisiert die Datenbank beim ersten Start vom Format v28 auf v29. Zebra 6.x kann v29 nicht lesen. Erstelle daher vor dem Upgrade eine Sicherung von `state/v28`. Für `zcashd` gibt es keine NU7-Version (die neueste Version ist 6.20.0 vom Juni 2026). Der Zebra-Leitfaden zur [zcashd-API-Migration](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) ordnet jeden `zcashd`-RPC Zebra, [Zallet](../zcash-tech/zallet) oder seinem Ersatz zu. Siehe [Full Nodes](../zcash-tech/full-nodes) und den Leitfaden [Hardened Zebra](../guides/hardened-zebrad).
- **Wallets:** Keine v4-Transaktionen mehr erstellen, den Standardablauf von 120 Blöcken verwenden, die Anker-Tiefe von 3 Blöcken beibehalten (jetzt etwa 1.25 Minuten) und die Limits pro Block für Aktionen einhalten. Eine Transaktion, die für sich allein ein Limit überschreitet, kann nie gemint werden.
- **Nutzer von Hardware-Wallets:** Auch das Signiergerät braucht NU7-Unterstützung, nicht nur die Handy- oder Desktop-App. Keystone konnte nach der Aktivierung keine Zcash-Transaktionen signieren, bis die Firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11. November 2026) erschien. Siehe den [Keystone-Leitfaden](../guides/keystone-zashi).
- **Börsen und Zahlungsdienste:** Eine Bestätigung dauert jetzt 25 Sekunden. Dieselbe Anzahl von Bestätigungen deckt daher ein Drittel der bisherigen Zeit ab. Prüfe die Anzahl der Bestätigungen für Einzahlungen anhand der gewünschten Zeit und Sicherheit, statt aus Gewohnheit an der alten Zahl festzuhalten.
- **Miner und Pools:** Mining-Software und Vorlagen müssen die neue Subvention, die Aufteilung der Gebühren und die Aktionslimits verwenden. Nach den alten Regeln erstellte Blöcke werden abgelehnt.

## Häufige Fehler

- **„Mein alter Knoten läuft noch, also ist alles in Ordnung.“** Nur für NU7 setzte ZIP 259 die übliche Regel außer Kraft, nach der Software vor dem Upgrade sich vor der Aktivierung selbst abschaltet. Ein Zebra 6.x oder ein `zcashd`-Knoten kann nach den alten Regeln online bleiben und unbemerkt die echte Blockchain verlassen. Prüfe, ob dein Knoten eine Höhe über 3,543,405 meldet und mit einem Block-Explorer übereinstimmt.
- **„Schnellere Blöcke bedeuten, dass mehr ZEC ausgegeben wird.“** Nein. Die Subvention pro Block wurde auf ein Drittel gesenkt, daher bleibt die tägliche Ausgabe unverändert.
- **„60 % der Gebühren werden für immer verbrannt.“** Nein. Sie werden durch den NSM aus dem Umlauf genommen und später erneut an Miner ausgegeben; die maximale Geldmenge bleibt unverändert.
- **„Nur Nutzer von Sprout sind von der Änderung an v4 betroffen.“** Jede Wallet und jedes Skript, das weiterhin v4-Transaktionen erzeugt, einschließlich rein transparenter und Sapling-Transaktionen, funktioniert nicht mehr. Ausstehende v4-Transaktionen wurden bei der Aktivierung ungültig. Eine erneute Signatur allein kann sie nicht gültig machen.
- **„Einstellungen, die in Blöcken gemessen werden, bleiben gleich.“** Alles, was in Blöcken gemessen wird (Bestätigungen, Ablauf, Sperrzeiten, Zeitüberschreitungen), vergeht in Echtzeit jetzt dreimal so schnell.

## Glossar

| Begriff | Bedeutung in einfachen Worten |
|---|---|
| Zielabstand zwischen Blöcken | Die durchschnittliche Zeit zwischen Blöcken, auf die die Schwierigkeitsanpassung abzielt: seit NU7 25 Sekunden |
| Blocksubvention | Die neuen ZEC, die in jedem Block erzeugt und zwischen dem Miner und den Förderströmen des Entwicklungsfonds aufgeteilt werden |
| Geschützte Aktion | Eine Einheit geschützter Arbeit in einer Transaktion (eine Orchard- oder Ironwood-Aktion oder eine Sapling-Eingabe oder -Ausgabe) |
| Network Sustainability Mechanism (NSM) | Die Regeln, nach denen ein Teil der Gebühren aus dem Umlauf genommen und später an Miner ausgegeben wird |
| NSM Value Balance | Die fortlaufende öffentliche Summe der ZEC, die aus dem Umlauf genommen wurden und auf ihre erneute Ausgabe warten |
| Transaktion der Version 4 | Das Transaktionsformat von Sapling, das durch NU7 ungültig wurde; v5 und v6 bleiben gültig |
| Branch-ID des Konsenses | Die Kennung eines Satzes von Konsensregeln. Signaturen beziehen sich darauf, daher ist eine für alte Regeln signierte Transaktion unter neuen Regeln ungültig |

## Häufige Fragen

<FaqItem q="Wann wurde NU7 aktiviert?">

Bei Mainnet-Block 3,543,405 am 6. November 2026 um 02:34 UTC. Testnet wurde früher aktiviert, bei Block 4,465,026 am 4. Oktober 2026.

</FaqItem>

<FaqItem q="Hat sich die Blockbelohnung geändert?">

Pro Block ja: 0.52083333 ZEC statt 1.5625 ZEC. Pro Tag nein: In beiden Fällen etwa 1,800 ZEC.

</FaqItem>

<FaqItem q="Sind meine Sprout ZEC verloren?">

Sie können nicht mehr bewegt werden, da zum Ausgeben von Sprout-Werten v4-Transaktionen nötig sind, die jetzt ungültig sind. Unter [Recovering Funds](../using-zcash/recovering-funds) erfährst du, was das praktisch bedeutet.

</FaqItem>

<FaqItem q="Brauche ich eine neue Wallet?">

Du brauchst eine Wallet-Version, die NU7 unterstützt. Die Seite ZecHub[Wallets](../using-zcash/wallets) zeigt, welche Wallets mit NU7 kompatibel sind.

</FaqItem>

<FaqItem q="Wann beginnt die erneute Ausgabe der Gebühren?">

Bei Mainnet-Block 8,939,664, voraussichtlich um Februar 2031, wenn die Blöcke weiterhin durchschnittlich alle 25 Sekunden erzeugt werden.

</FaqItem>

<FaqItem q="Warum hat NU7 auf ein neues Transaktionsformat verzichtet?">

Damit Wallets und Parser nicht direkt nach dem v6-Format von Ironwood eine zweite Migration durchlaufen müssen. Außerdem wird die Aufteilung der Gebühren pro Block berechnet, sodass kein neues Transaktionsfeld nötig war.

</FaqItem>

## Überprüfe dein Verständnis

1. Warum bleibt die tägliche Ausgabe von ZEC nach NU7 gleich?
2. Was geschieht mit den 60 % der Gebühren, die aus dem Umlauf genommen werden?
3. Warum können Sprout-Werte nach NU7 nicht mehr ausgegeben werden?
4. Warum ist ein Knoten, der nie aktualisiert wurde, bei diesem Upgrade besonders riskant?

**Antworten:** (1) Die Subvention pro Block wurde auf ein Drittel gesenkt, während die Blöcke dreimal so häufig kommen; (2) sie fließen in die NSM Value Balance und werden ab Block 8,939,664 erneut an Miner ausgegeben; (3) Sprout-Werte können nur im v4-Format ausgegeben werden, das durch NU7 ungültig wurde; (4) ZIP 259 setzte die automatische Abschaltung außer Kraft. Ein alter Knoten kann daher auf der falschen Blockchain weiterlaufen.

## Ressourcen

- [ZIP 259: Bereitstellung des NU7-Netzwerk-Upgrades](https://zips.z.cash/zip-0259)
- [ZIP 218: Zielabstand von 25 Sekunden zwischen Blöcken](https://zips.z.cash/zip-0218)
- [ZIP 235: 60 % der Transaktionsgebühren aus dem Umlauf nehmen](https://zips.z.cash/zip-0235)
- [ZIP 237: Network Sustainability Mechanism: Ausgabe bei gleichbleibenden Halbierungen](https://zips.z.cash/zip-0237)
- [ZIP 2003: Transaktionen der Version 4 nicht zulassen](https://zips.z.cash/zip-2003)
- [Zebra Versionshinweise zu 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash Community-Forum: NU7 Zeitplan](https://forum.zcashcommunity.com/t/nu7-timeline/57655)
- [NU7 Bereitschaftsübersicht](https://cryppit.github.io/nu7-readiness/): Welche Wallets, Bibliotheken, Bridges und Swaps nach NU7 senden können, basierend auf öffentlichen Nachweisen (Cryppit; kostenlos, ohne Schlüssel, schreibgeschützt)

## Verwandte Seiten

| Seite | Zusammenhang |
|---|---|
| [Ironwood](./Ironwood.md) | Das vorherige Upgrade der Reihe, mit dem v6-Transaktionen eingeführt wurden |
| [Was 25-Sekunden-Blöcke tatsächlich ändern](../research/what-25-second-blocks-actually-change) | Ein genauerer Blick auf die kürzere Blockzeit |
| [Network Sustainability Mechanism](./Network_Sustainability_Mechanism.md) | Wie die Gebührenentnahme und erneute Ausgabe NU7 aktiviert ablaufen, einschließlich der Zahlen |
| [Sprout](./Sprout.md) | Der stillgelegte NU7-Pool |
| [Recovering Funds](../using-zcash/recovering-funds) | Was die Sperrung von Sprout für alte Werte bedeutet |
| [Transaktionen](../using-zcash/transactions) | Ablauf und Bestätigungen nach NU7 |

---

---

Reihe: Index der [Network Upgrades](../start-here/network-upgrades) · Zuvor: [Ironwood](../zcash-tech/ironwood)
