<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslink-Protokoll

Crosslink ist ein vorgeschlagener Entwurf für die nächste Stufe des Zcash-Konsenses: eine Kombination aus Proof-of-Work (PoW) und Proof-of-Stake (PoS). Miner erzeugen weiterhin Blöcke, und eine Gruppe von Validatoren mit Stake fügt eine zweite Ebene hinzu, die Blöcke finalisiert. Entwickelt wird es von Shielded Labs.

> **Status:** Crosslink ist ein Vorschlag. Es ist nicht auf dem Zcash-Mainnet aktiv und müsste zuerst das übliche Governance-Verfahren von Zcash durchlaufen. Heute läuft es auf Shielded Labs' Feature Net, einem öffentlichen Testnetz.

## Auf einen Blick

| | |
|---|---|
| **Was es ist** | Ein hybrider PoW/PoS-Entwurf, der PoW mit einem Byzantine-Fault-Tolerance-Protokoll (BFT) kombiniert |
| **Zentrale Garantie** | Garantierte Finalität, solange entweder PoW oder PoS sicher bleibt |
| **Zwei Ledger** | Ein finalisiertes Ledger (`LOG_fin`) und ein Ledger mit geringerer Latenz (`LOG_ba`) |
| **Sicherheitsmechanismus** | Der Sicherheitsmodus pausiert wirtschaftliche Aktivitäten, wenn die Finalität zu weit zurückfällt |
| **Aufteilung der Belohnungen (aktueller Vorschlag)** | 40 % Miner / 40 % PoS (36 % Staker, 4 % Finalizer) / 20 % Dev Fund |
| **Wer es entwickelt** | Shielded Labs, mit Partnern wie ZODL |
| **Wo es läuft** | Das Crosslink Feature Net (Testnetz) |

## Warum ein hybrider Entwurf

- **Geringere Abhängigkeit von Mining-Hardware.** Durch Staking können mehr Coin-Inhaber zur Sicherheit des Netzwerks beitragen, statt nur spezialisierte ASIC-Betreiber.
- **Stärkere Sicherheit.** Validatoren mit Stake schützen zusätzlich vor Reorganisationen der Chain und 51-%-Angriffen.
- **Geringerer Energieverbrauch.** Ein Teil der Sicherheit verlagert sich von Berechnungen auf den Stake.
- **Ein schrittweiser Weg.** Ein hybrider Ansatz ist ein erster Schritt hin zu reinem PoS. Er ermöglicht das Nebeneinander von Mining und Staking und begrenzt Risiken, während Stake und Vertrauen in die Validatoren wachsen. Ethereum hat einen ähnlichen Ansatz bereits im Produktivbetrieb umgesetzt.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## So funktioniert es

Crosslink bietet Zcash zwei Ansichten derselben Chain:

- **Finalisiertes Ledger (`LOG_fin`).** Sobald ein Block darin enthalten ist, wird er nicht zurückgesetzt, solange entweder das BFT-Protokoll oder die PoW-Chain sicher bleibt. Das Ledger bleibt auch bei Netzwerkpartitionen aktiv. Bei gleichwertigen Bestätigungen ist seine Latenz etwas mehr als doppelt so hoch wie bei der aktuellen Zcash-Blockchain.
- **Ledger mit geringerer Latenz (`LOG_ba`).** Die schnelle Ansicht. Es erweitert das finalisierte Ledger um höchstens *L* Blöcke; seine Sicherheit und Latenz sind nicht schlechter als heute bei Zcash. Im vereinfachten Entwurf Crosslink 2* ist es eine PoW-Chain.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizer.** Validatoren, sogenannte Finalizer, bestätigen Blöcke auf Grundlage des gestakten ZEC. Staker delegieren Coins an einen Finalizer, und die Finalizer mit dem meisten Stake stimmen über die Finalisierung von Blöcken ab. In älteren Dokumenten werden sie Notare genannt. In den frühen Phasen kommt eine feste Gruppe zum Einsatz, später werden die Finalizer anhand des Stakes gewählt.

**Crosslink 2.** Dieser vereinfachte Entwurf vereint die BFT-Vorschlagenden mit den Minern. Das bedeutet weniger strukturelle Änderungen und ermöglicht eine „Dummy“-BFT-Ebene, wodurch sich der Entwurf leichter prototypisieren und bereitstellen lässt.

### Sicherheitsmodus

Wenn das finalisierte Ledger mehr als *L* Blöcke hinter dem Ledger mit geringerer Latenz zurückliegt, wechselt Crosslink in den **Sicherheitsmodus**. Die PoW-Blockproduktion läuft weiter, sodass die grundlegende Sicherheit erhalten bleibt. Wirtschaftliche Aktivitäten pausieren jedoch, bis die Finalität aufgeholt hat. So wird verhindert, dass das schnelle Ledger dem tatsächlich finalisierten Stand weit vorausläuft. Außerdem unterstützt dies die Wiederherstellung nach außergewöhnlichen Ereignissen wie einem größeren Angriff.

## Ein Vergleich

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Ein Paketdienst stellt für eine Lieferung zwei Dokumente aus. Der **Sendungsverfolgungsscan** erscheint schnell und wird gelegentlich korrigiert. Der **unterschriebene Zustellbeleg** trifft später ein, ist dann aber unstrittig. Das Ledger mit geringerer Latenz entspricht dem Scan, das finalisierte Ledger dem Beleg. Im Sicherheitsmodus zahlt das Depot nicht allein auf Grundlage von Scans aus, solange keine unterschriebenen Belege eintreffen.

## Stand von Crosslink

Crosslink ist weiterhin ein Vorschlag. Die Shielded Labs' [Crosslink-FAQ](https://shieldedlabs.net/crosslink-faq/) sagt, dass es „das übliche Governance-Verfahren von Zcash durchlaufen müsste“, bevor es auf dem Mainnet aktiviert werden könnte.

Was es heute gibt, ist das **Feature Net**: ein von Shielded Labs betriebenes Testnetz mit einer eigenen Test-Coin, cTAZ, auf dem alle minen, staken und einen Finalizer betreiben können. [Version 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), veröffentlicht am 1. Oktober 2026, startete als reines Proof-of-Work-Netzwerk und schaltete Crosslink schrittweise ein: Staking ab Block 20.736, die erste Gruppe von Finalizern wurde bei Block 34.560 festgelegt und die BFT-Finalität begann bei Block 36.288. Spätere Versionen aktualisieren dasselbe Netzwerk: [Version 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) bei PoW-Höhe 55.296, [Version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5. November 2026) bei Höhe 165.000 und [Version 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17. November 2026) bei Block 189.000. Die Versionen [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24. November), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2. Dezember), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8. Dezember) und [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17. Dezember 2026) folgten im selben Netzwerk ohne neue Upgrade-Höhen. Jede Version kann mit Knoten der Vorgängerversion kommunizieren. Version 22 aktualisiert beim ersten Start die Datenbank des Knotens. Erstelle daher vor dem Update ein Backup. Sie stoppt bei Block 342.376, etwa am 7. Januar 2027. Ab [Version 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16) läuft jede Version zwei Wochen nach ihrer Veröffentlichung nicht mehr. Verwende daher stets die [neueste Version](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest).

Seit der Erstellung dieser Seite haben sich einige Dinge geändert:

- **Die hier als Notar bezeichnete Rolle heißt in der Software und den Versionshinweisen von Shielded Labs Finalizer.** Staker delegieren Coins an einen Finalizer, und die Finalizer mit dem meisten Stake stimmen über die Finalisierung von Blöcken ab.
- **Der Code ist umgezogen.** Das zebra-crosslink-Repository wurde am 12. November 2026 eingestellt. Die Versionen von Feature Net kommen aus [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), und der Entwurf ist im [Crosslink-Buch](https://shieldedlabs.github.io/crosslink_book/) dokumentiert.
- **Beim Staking kommt der Ironwood-Pool zum Einsatz.** In der [Crosslink-FAQ](https://shieldedlabs.net/crosslink-faq/) steht weiterhin, dass Inhaber von Orchard aus staken. Orchard ist jedoch seit der Aktivierung von [Ironwood](/zcash-tech/ironwood) nur noch zum Ausgeben vorgesehen, und Shielded Labs hat bestätigt, dass das Staking jetzt von Ironwood aus erfolgt. Staker legen lediglich die Größe ihres Stakes offen, gerundet auf Zehnerpotenzen.
- **Die Aufteilung der Belohnungen ist im aktuellen Vorschlag festgelegt** und wird nicht schrittweise eingeführt: 40 % gehen an Miner, 40 % an PoS-Belohnungen (im Verhältnis 90/10 an Staker und Finalizer, also 36 % und 4 %) und 20 % an den Dev Fund. Es werden keine neuen Coins geschaffen.
- **Der Zeitpunkt der Finalität ist noch nicht festgelegt.** Etwa 10 Blöcke wären ein vernünftiges Beispiel, aber Shielded Labs hat sich noch nicht auf eine Zahl festgelegt. Crosslink wurde zunächst als Sicherheitsmechanismus entwickelt; schnellere Finalität ist willkommen, aber zweitrangig.
- **Fehlverhalten von Finalizern wird von Nutzern behandelt.** Der Entwurf setzt auf Slashing, das von Nutzern aktiviert wird: Sie können sich auf einen Hard Fork verständigen, der den gesamten Stake verbrennt, der an einen Finalizer mit Fehlverhalten delegiert wurde. So tragen Staker gemeinsam Verantwortung für den von ihnen gewählten Finalizer. Shielded Labs hat in seiner Software eine Funktion entworfen, die diese Koordination erleichtert.

Diese Punkte wurden im Dezember 2026 mit Shielded Labs überprüft und werden auch in [einer von Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102) geprüften Forumserklärung erläutert.

Um es auszuprobieren, folge der Anleitung [Crosslink Feature Net](/guides/crosslink-feature-net). Um das Netzwerk ohne eigenen Betrieb zu beobachten, öffne den Tab Crosslink in [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink).

## Was es für Miner bedeutet

Im aktuellen Vorschlag würden Miner 40 % jeder Blockbelohnung erhalten. Weitere 40 % gingen an PoS-Belohnungen (36 % an Staker, 4 % an Finalizer) und 20 % an den Dev Fund. Die Belohnungen stammen aus der bestehenden Ausgabe, daher bleibt die Obergrenze von 21 Millionen unverändert. Miner erzeugen weiterhin Blöcke. Alle, auch Miner, können außerdem ZEC staken oder einen Finalizer betreiben. PoW fällt nicht weg: Auch im Sicherheitsmodus wird weiter gemint.

## Häufige Missverständnisse

- **Annahme, dass es bereits aktiv ist.** Es handelt sich um einen Vorschlag mit einem Testnetz, nicht um eine Mainnet-Regel.
- **Annahme, dass PoS das Mining ersetzt.** Es ist ein hybrider Ansatz. Die PoW-Blockproduktion läuft neben der Validierung durch Staker weiter.
- **Finalität als schnellere Bestätigung verstehen.** Finalität bietet Schutz vor Zurücksetzungen, nicht mehr Geschwindigkeit. Das Ledger mit geringerer Latenz ist die schnelle Ansicht.
- **Die beiden Ledger verwechseln.** `LOG_ba` ist keine separate Chain: Es erweitert das finalisierte Ledger um höchstens *L* Blöcke.

## Verwandte Seiten

- [Crosslink Feature Net](/guides/crosslink-feature-net): Installiere die Desktop-App, stake bei einem Finalizer und prüfe deine Position.
- [Zebra Full Node](/zcash-tech/zebra-full-node): Der Client, in den Crosslink 2* integriert werden soll.
- [Full Nodes](/zcash-tech/full-nodes): So validieren Knoten heute Konsensregeln.
- [Netzwerk-Upgrades](/start-here/network-upgrades): So gelangen Änderungen an Konsensregeln ins Netzwerk.
- [Zcash Geldpolitik](/start-here/zcash-monetary-policy): Die Struktur der Blockbelohnungen, die Crosslink neu verteilen würde.

## Ressourcen

- [Crosslink: Incentivized Feature Net (Zcash Community-Forum)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink auf Shielded Labs](https://shieldedlabs.net/crosslink/) und die [Feature Net-Versionen](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Das Crosslink-Buch](https://shieldedlabs.github.io/crosslink_book/)

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
     <iframe
       className="w-full h-full"
       src="https://www.youtube.com/embed/O4wQi_i7k0I"
       title="Crosslink"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       allowFullScreen
       loading="lazy"
     />
</div>
