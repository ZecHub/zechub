<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# NU7

NU7 wurde am 6. November 2026 (02:34 UTC; am Abend des 5. November in US-Zeitzonen) bei Block 3.543.405 auf Zcash Mainnet aktiviert und ist seitdem in Betrieb.

> **Historischer Stand.** Diese Seite beschreibt NU7 so, wie es bei der Aktivierung am 6. November 2026 galt. Spätere Netzwerk-Upgrades können diese Regeln geändert haben. Den aktuellen Stand findest du unter [Netzwerk-Upgrades](/start-here/network-upgrades).

NU7 ist ein Zcash [Netzwerk-Upgrade](../start-here/network-upgrades), das mit [ZIP 259](https://zips.z.cash/zip-0259) bereitgestellt wurde. Es verkürzte die Zeit zwischen Blöcken von 75 auf 25 Sekunden, begrenzte die Zahl der Shielded-Aktionen pro Block, begann 60 % der Transaktionsgebühren aus dem Umlauf zu nehmen, damit sie später an Miner neu ausgegeben werden können, und erklärte Transaktionen der Version 4 für ungültig, wodurch der alte Sprout-Pool stillgelegt wurde. Ein neues Transaktionsformat wurde nicht eingeführt. Die ID seines Konsenszweigs lautet `0x77190ad9`.

## Auf einen Blick

| | |
|---|---|
| **Aktivierung** | Mainnet-Block 3.543.405, 6. November 2026, 02:34 UTC. Testnet: Block 4.465.026, 4. Oktober 2026 |
| **Bereitgestellt mit** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **ID des Konsenszweigs** | 77190ad9 |
| **Wichtigste Änderungen** | 25-Sekunden-Blöcke ([ZIP 218](https://zips.z.cash/zip-0218)), Shielded-Aktionslimits, der Network Sustainability Mechanism ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), Transaktionen der Version 4 nicht mehr zulässig ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Blocksubvention** | 0.52083333 ZEC pro Block, zuvor 1.5625. Pro Tag werden weiterhin etwa 1.800 ZEC ausgegeben |
| **Gebühren** | 60 % der Gebühren jedes Blocks verlassen den Umlauf und werden ab Block 8.939.664 (voraussichtlich um Februar 2031) an Miner neu ausgegeben |
| **Sprout** | Nicht ausgebbar, da nur Transaktionen der Version 4 dafür ausgegeben werden können |
| **Software** | Zebra 7.0.0 oder neuer. Es gibt keine zcashd-Version mit NU7-Unterstützung |

## Warum das wichtig ist

Vor NU7 wartete man im Durchschnitt 75 Sekunden auf eine erste Bestätigung – zu lange für eine Ladenkasse, eine Börseneinzahlung oder einen Cross-Chain-Swap. NU7 verkürzte diese Zeit auf etwa 25 Sekunden, ohne mehr ZEC auszugeben: Die Belohnung pro Block wurde auf ein Drittel gesenkt, sodass die tägliche Ausgabe gleich blieb. Außerdem ist es das erste Upgrade, das einen Mechanismus einführt, der die Netzwerksicherheit finanzieren soll, wenn die Blockbelohnungen sinken.

Neu bei Zcash? Beginne mit [Was ist ZEC und Zcash](../start-here/what-is-zec-and-zcash) und [Shielded-Pools](../using-zcash/shielded-pools) und kehre dann hierher zurück.

## Veranschaulichung

Stell dir die Chain als Zugstrecke vor. Vor NU7 fuhr alle 75 Sekunden ein Zug ab und konnte so viele Fahrgäste mitnehmen, wie in 2 MB passten. NU7 lässt alle 25 Sekunden einen Zug fahren, bezahlt jeden Lokführer mit einem Drittel des bisherigen Fahrpreises, sodass die Tagessumme gleich bleibt, und begrenzt die Zahl der schwersten Fahrgäste (Shielded-Aktionen), die in einen Zug einsteigen dürfen. So kann die Prüfung eines einzelnen Zuges nie zu lange dauern.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## Was NU7 geändert hat

### Zielabstand von 25 Sekunden zwischen Blöcken (ZIP 218)

- Die Schwierigkeitsanpassung zielt nun auf einen Block alle **25 Sekunden** statt alle 75 Sekunden. Ein Block kommt also dreimal so häufig.
- Die Blocksubvention wurde durch drei geteilt: **0.52083333 ZEC** pro Block in der aktuellen Halbierungsperiode (zuvor 1.5625 ZEC). Die tägliche Ausgabe bleibt bei etwa 1.800 ZEC (3.456 statt 1.152 Blöcke pro Tag).
- Halbierungen finden weiterhin alle vier Jahre statt. Da die Blöcke schneller kommen, wurde die nächste Halbierung auf Block **6.132.390** vorverlegt. Bei einem Abstand von 25 Sekunden wird sie voraussichtlich gegen Ende November 2028 stattfinden (ZIP 259).
- Das Fenster für den Schwierigkeitsdurchschnitt wurde von 17 auf **102 Blöcke** vergrößert. Die Anpassung betrachtet damit weiterhin einen ähnlichen Zeitraum.
- Der standardmäßige Transaktionsablauf wurde von 40 auf **120 Blöcke** erhöht. So bleibt er bei etwa 50 Minuten.

### Shielded-Aktionslimits (ZIP 218)

Jeder Block hat nun ein gemeinsames Budget und Limits pro Pool:

| Limit | Pro Block |
|---|---|
| Alle Shielded-Aktionen über alle Pools hinweg | 330 |
| Orchard-Aktionen | 330 |
| Ironwood-Aktionen | 330 |
| Sapling-Eingaben + -Ausgaben | 300 |
| Sprout JoinSplits | nicht zulässig |

Vor NU7 konnte ein voller 2-MB-Block etwa 617 Orchard- oder Ironwood-Aktionen oder etwa 2.107 Sapling-Ausgaben enthalten, ohne Limits pro Pool. ZIP 218 legt die neuen Obergrenzen fest. Selbst bei dreimal so vielen Blöcken ist dadurch der schlimmste Fall für Knoten und Wallet-Synchronisierungen geringer als zuvor (zum Beispiel sinkt die maximale Bandbreite für Shielded-Synchronisierungen von Light-Clients von etwa 271 auf 169 MB pro Tag), während der Durchsatz auf Protokollebene von Orchard sich mehr als verdoppelt (bei Transaktionen mit 2 Aktionen etwa 2,9 auf 6,6 Transaktionen pro Sekunde).

### Network Sustainability Mechanism (ZIP 235 + ZIP 237)

- **Gebührenentnahme (ZIP 235):** 60 % der Transaktionsgebühren jedes Blocks werden aus dem Umlauf genommen; die übrigen 40 % gehen wie bisher an den Miner. Anders als bei einem Burn werden die entnommenen ZEC nachverfolgt, damit sie später wieder ausgegeben werden können.
- **Neuausgabe (ZIP 237):** Die entnommenen ZEC werden in einem öffentlichen Konsenszustand namens NSM Value Balance gehalten. Dieser wurde bei NU7 mit Werten aufgefüllt, die Miner in der Vergangenheit nicht beansprucht hatten. Ab Block **8.939.664** (voraussichtlich um Februar 2031) wird pro Block ein fester Anteil dieses Guthabens zusätzlich zum normalen Halbierungsplan ausgegeben.
- Die Angebotsobergrenze steigt nicht. Wenn das Guthaben null beträgt, entspricht die Ausgabe genau dem bisherigen Halbierungsplan.
- NU7 hat weder [ZIP 233](https://zips.z.cash/zip-0233) (freiwillige Entnahme durch Nutzer) noch [ZIP 234](https://zips.z.cash/zip-0234) (Ersetzen der Halbierungen durch eine gleichmäßige Kurve) eingeführt. In ZIP 237 entschieden sich die Abstimmenden mit Coins für das Design, das die Halbierungen beibehält.
- Die Zahlen (das Startguthaben von 368.58 ZEC, der Anteil der Neuausgabe pro Block und der Grund für den Start bei Block 8.939.664) findest du auf der Seite [Network Sustainability Mechanism](./Network_Sustainability_Mechanism.md).

### Transaktionen der Version 4 nicht mehr zulässig (ZIP 2003)

- Ab NU7 ist jede Transaktion der Version 4 ungültig: nicht nur Sprout-Transfers, sondern auch reine Transparent- und Sapling-Transaktionen im v4-Format. Transaktionen der Version 5 (NU5) und Version 6 ([Ironwood](../zcash-tech/ironwood)) bleiben unverändert.
- Sprout-Transfers gibt es nur im v4-Format. Daher kann aus dem [Sprout](../zcash-tech/sprout)-Pool nichts mehr ausgegeben werden. Siehe [Guthaben wiederherstellen](../using-zcash/recovering-funds).

### Kleinere Punkte

- Überarbeitungen der Regeln zum Entwicklungsfonds, damit die Finanzierungsströme mit 25-Sekunden-Blöcken funktionieren ([ZIP 207](https://zips.z.cash/zip-0207) Revision 2, [ZIP 214](https://zips.z.cash/zip-0214) Revision 3) sowie eine Aktualisierung der Adressliste für Finanzierungsströme ([ZIP 2008](https://zips.z.cash/zip-2008)).
- NU7-Knoten geben im Mainnet die Netzwerkprotokollversion **170190** bekannt und trennen nach der Aktivierung ältere Peers.

## Was NU7 nicht getan hat

- **Kein neues Transaktionsformat.** NU7 vermied bewusst eine weitere Migration von Wallets und Parsern direkt nachdem Ironwood Transaktionen der Version 6 eingeführt hatte.
- **Keine Änderung der Angebotsobergrenze oder des vierjährigen Halbierungsrhythmus.**
- **Keine Änderung der Coinbase-Reifezeit.** Geschürfte Coins benötigen weiterhin 100 Blöcke, bevor sie ausgegeben werden können (nun etwa 42 Minuten statt etwa 2 Stunden).
- **Kein neuer Shielded-Pool.** Ironwood (NU6.3) bleibt der neueste Pool; Orchard ist weiterhin nur ausgebbar, wie schon seit Ironwood.

## Was die einzelnen Gruppen tun mussten

- **Knotenbetreiber:** [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) oder neuer verwenden. Zebra 7 stellt seine Datenbank beim ersten Start von Format v28 auf v29 um, und Zebra 6.x kann v29 nicht lesen. Sichern Sie daher vor dem Upgrade `state/v28`. Für `zcashd` gibt es keine NU7-Version (die neueste Version ist 6.20.0 vom Juni 2026); der Zebra-Leitfaden zur [zcashd-API-Migration](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) ordnet jedem `zcashd`-RPC Zebra, [Zallet](../zcash-tech/zallet) oder dessen Ersatz zu. Siehe [Full Nodes](../zcash-tech/full-nodes) und den Leitfaden [Hardened Zebra](../guides/hardened-zebrad).
- **Wallets:** Keine v4-Transaktionen mehr erstellen, das standardmäßige Ablaufintervall von 120 Blöcken verwenden, die Ankertiefe von 3 Blöcken beibehalten (jetzt etwa 1,25 Minuten) und die Aktionslimits pro Block einhalten. Eine Transaktion, die allein ein Limit überschreitet, kann niemals geschürft werden.
- **Hardware-Wallet-Nutzer:** Auch das Signiergerät benötigt Unterstützung für NU7, nicht nur die Smartphone- oder Desktop-App. Keystone konnte nach der Aktivierung bis zur Firmware-Version [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11. November 2026) keine Zcash-Transaktionen signieren; siehe den [Keystone-Leitfaden](../guides/keystone-zashi).
- **Börsen und Zahlungsdienste:** Eine Bestätigung dauert jetzt 25 Sekunden, daher deckt dieselbe Anzahl an Bestätigungen ein Drittel der bisherigen Zeit ab. Prüfen Sie die Anzahl der erforderlichen Einzahlungsbestätigungen erneut anhand der gewünschten Dauer und Sicherheit, statt aus Gewohnheit die alte Anzahl beizubehalten.
- **Miner und Pools:** Mining-Software und Vorlagen müssen den neuen Subventionsbetrag, die Gebührenaufteilung und die Aktionslimits verwenden; nach den alten Regeln erstellte Blöcke werden abgelehnt.

## Häufige Irrtümer

- **„Mein alter Knoten läuft noch, also ist alles in Ordnung.“** Nur für NU7 hat ZIP 259 auf die übliche Regel verzichtet, nach der Software vor dem Upgrade sich vor der Aktivierung selbst herunterfährt. Ein Zebra 6.x oder ein `zcashd`-Knoten kann nach den alten Regeln online bleiben und unbemerkt aus der echten Chain herausfallen. Prüfe, ob dein Knoten eine Höhe über 3.543.405 meldet und mit einem Block-Explorer übereinstimmt.
- **„Schnellere Blöcke bedeuten, dass mehr ZEC ausgegeben wird.“** Nein. Die Subvention pro Block sank auf ein Drittel, daher bleibt die tägliche Ausgabe unverändert.
- **„60 % der Gebühren werden für immer verbrannt.“** Nein. Sie werden aus dem Umlauf genommen und später durch den NSM an Miner neu ausgegeben. Die Angebotsobergrenze bleibt unverändert.
- **„Von der v4-Änderung sind nur Sprout-Nutzer betroffen.“** Jede Wallet und jedes Skript, die weiterhin v4-Transaktionen erstellten, funktionierten nicht mehr, auch bei reinen Transparent- und Sapling-Transaktionen. Ausstehende v4-Transaktionen wurden bei der Aktivierung ungültig. Sie erneut zu signieren, macht sie nicht gültig.
- **„Einstellungen in Blockzahlen gelten weiterhin.“** Alles, was in Blöcken gemessen wird (Bestätigungen, Ablauf, Sperrzeiten, Zeitlimits), vergeht nun in Echtzeit dreimal so schnell.

## Glossar

| Begriff | Bedeutung in einfachen Worten |
|---|---|
| Zielabstand zwischen Blöcken | Die durchschnittliche Zeit zwischen Blöcken, auf die die Schwierigkeitsanpassung abzielt: seit NU7 25 Sekunden |
| Blocksubvention | Die neuen ZEC, die in jedem Block entstehen und zwischen dem Miner und den Finanzierungsströmen des Entwicklungsfonds aufgeteilt werden |
| Shielded-Aktion | Eine Einheit Shielded-Arbeit in einer Transaktion (eine Orchard- oder Ironwood-Aktion oder eine Sapling-Eingabe oder -Ausgabe) |
| Network Sustainability Mechanism (NSM) | Die Regeln, nach denen ein Teil der Gebühren aus dem Umlauf genommen und an künftige Miner neu ausgegeben wird |
| NSM Value Balance | Die öffentliche laufende Summe der ZEC, die aus dem Umlauf genommen wurden und auf ihre Neuausgabe warten |
| Transaktion der Version 4 | Das Transaktionsformat aus Sapling, das durch NU7 ungültig wurde; v5 und v6 bleiben gültig |
| ID des Konsenszweigs | Die Zahl, die einen Satz von Konsensregeln kennzeichnet. Signaturen legen sich auf diese Zahl fest; deshalb ist eine nach alten Regeln signierte Transaktion unter neuen Regeln ungültig |

## Häufige Fragen

<FaqItem q="Wann wurde NU7 aktiviert?">

Bei Mainnet-Block 3.543.405 am 6. November 2026 um 02:34 UTC. Das Testnet wurde früher aktiviert, bei Block 4.465.026 am 4. Oktober 2026.

</FaqItem>

<FaqItem q="Hat sich die Blockbelohnung geändert?">

Pro Block ja: 0.52083333 ZEC statt 1.5625 ZEC. Pro Tag nein: in beiden Fällen etwa 1.800 ZEC.

</FaqItem>

<FaqItem q="Sind meine Sprout ZEC verloren?">

Sie können nicht mehr bewegt werden, weil Ausgaben aus Sprout v4-Transaktionen benötigen und diese nun ungültig sind. Unter [Guthaben wiederherstellen](../using-zcash/recovering-funds) erfährst du, was das praktisch bedeutet.

</FaqItem>

<FaqItem q="Brauche ich eine neue Wallet?">

Du benötigst eine Wallet-Version, die NU7 unterstützt. Auf der Seite [Wallets](../using-zcash/wallets) von ZecHub siehst du, welche Wallets mit NU7 kompatibel sind.

</FaqItem>

<FaqItem q="Wann beginnt die Neuausgabe der Gebühren?">

Bei Mainnet-Block 8.939.664, voraussichtlich um Februar 2031, sofern die Blöcke im Durchschnitt weiterhin alle 25 Sekunden kommen.

</FaqItem>

<FaqItem q="Warum hat NU7 auf ein neues Transaktionsformat verzichtet?">

Um Wallets und Parsern eine zweite Migration direkt nach dem v6-Format von Ironwood zu ersparen. Außerdem wird die Gebührenaufteilung pro Block berechnet, sodass kein neues Transaktionsfeld nötig war.

</FaqItem>

## Überprüfe dein Verständnis

1. Warum bleibt die tägliche Ausgabe von ZEC nach NU7 gleich?
2. Was geschieht mit den 60 % der Gebühren, die aus dem Umlauf genommen werden?
3. Warum können Sprout-Guthaben nach NU7 nicht ausgegeben werden?
4. Warum ist ein Knoten, der nie aktualisiert wurde, bei diesem Upgrade besonders riskant?

**Antworten:** (1) Die Subvention pro Block wurde auf ein Drittel gekürzt, während die Blöcke dreimal so häufig kommen; (2) Sie fließen in die NSM Value Balance und werden ab Block 8.939.664 an Miner neu ausgegeben; (3) Ausgaben von Sprout gibt es nur im v4-Format, das NU7 für ungültig erklärt hat; (4) ZIP 259 setzte die automatische Abschaltung aus. Ein alter Knoten kann daher auf der falschen Chain weiterlaufen.

## Ressourcen

- [ZIP 259: Bereitstellung des NU7 Netzwerk-Upgrades](https://zips.z.cash/zip-0259)
- [ZIP 218: Zielabstand von 25 Sekunden zwischen Blöcken](https://zips.z.cash/zip-0218)
- [ZIP 235: 60 % der Transaktionsgebühren aus dem Umlauf nehmen](https://zips.z.cash/zip-0235)
- [ZIP 237: Network Sustainability Mechanism: Ausgabe unter Beibehaltung der Halbierungen](https://zips.z.cash/zip-0237)
- [ZIP 2003: Transaktionen der Version 4 für unzulässig erklären](https://zips.z.cash/zip-2003)
- [Zebra Versionshinweise zu 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash Community-Forum: NU7 Zeitplan](https://forum.zcashcommunity.com/t/nu7-timeline/57655)

## Verwandte Seiten

| Seite | Warum es zusammenhängt |
|---|---|
| [Ironwood](./Ironwood.md) | das vorherige Upgrade der Reihe, das v6-Transaktionen einführte |
| [Was 25-Sekunden-Blöcke tatsächlich ändern](../research/what-25-second-blocks-actually-change) | ein genauerer Blick auf die kürzere Blockzeit |
| [Netzwerknachhaltigkeitsmechanismus](./Network_Sustainability_Mechanism.md) | wie die Gebührenabschaffung und die erneute Ausgabe NU7 aktiviert wurden – mit Zahlen |
| [Sprout](./Sprout.md) | der Pool, den NU7 außer Betrieb nahm |
| [Gelder wiederherstellen](../using-zcash/recovering-funds) | was das Einfrieren von Sprout für alte Gelder bedeutet |
| [Transaktionen](../using-zcash/transactions) | Ablauf und Bestätigungen nach NU7 |

---

---

Reihe: [Index der Netzwerk-Upgrades](../start-here/network-upgrades) · Zurück: [Ironwood](../zcash-tech/ironwood)
