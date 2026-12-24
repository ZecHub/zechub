<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Crosslink-Protokoll

Crosslink ist ein vorgeschlagenes Design für die nächste Stufe des Zcash-Konsenses: eine Mischung aus Proof-of-Work (PoW) und Proof-of-Stake (PoS). Miner produzieren weiterhin Blöcke, und eine Gruppe von Validatoren mit hinterlegtem Stake fügt eine zweite Schicht hinzu, die Blöcke finalisiert. Es wird von Shielded Labs entwickelt.

> **Status:** Crosslink ist ein Vorschlag. Es ist nicht im Zcash-Mainnet aktiv und müsste zunächst den Standard-Governance-Prozess von Zcash durchlaufen. Es läuft heute auf Shielded Labs' Feature Net, einem öffentlichen Testnetzwerk.

## Auf einen Blick

| | |
|---|---|
| **Was es ist** | Ein hybrides PoW/PoS-Design, das PoW mit einem Byzantine-Fault-Tolerance-(BFT)-Protokoll kombiniert |
| **Wichtigste Garantie** | Garantierte Finalität, solange entweder PoW oder PoS sicher bleibt |
| **Zwei Ledger** | Ein finalisierter Ledger (`LOG_fin`) und ein Ledger mit geringerer Latenz (`LOG_ba`) |
| **Ausfallsicherung** | Safety Mode pausiert wirtschaftliche Aktivitäten, wenn die Finalität zu weit zurückliegt |
| **Aufteilung der Belohnungen (aktueller Vorschlag)** | 40 % Miner / 40 % PoS (36 % Staker, 4 % Finalisierer) / 20 % Dev Fund |
| **Wer es entwickelt** | Shielded Labs, mit Partnern wie ZODL |
| **Wo es läuft** | Das Crosslink Feature Net (Testnetzwerk) |

## Warum ein hybrides Design

- **Weniger Abhängigkeit von Mining-Hardware.** Staking ermöglicht mehr Coin-Inhabern, das Netzwerk abzusichern, statt nur spezialisierten ASIC-Betreibern.
- **Stärkere Sicherheit.** Validatoren mit hinterlegtem Stake bieten zusätzlichen Schutz gegen Chain-Reorganisationen und 51%-Angriffe.
- **Geringerer Energieverbrauch.** Ein Teil der Sicherheit verlagert sich von Berechnung auf Stake.
- **Ein schrittweiser Weg.** Ein Hybrid ist ein erster Schritt hin zu reinem PoS. Er ermöglicht das Nebeneinander von Mining und Staking und begrenzt Risiken, während Validator-Stake und Vertrauen wachsen. Ethereum hat einen ähnlichen Ansatz bereits produktiv eingesetzt.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Funktionsweise

Crosslink gibt Zcash zwei Ansichten derselben Chain:

- **Finalisierter Ledger (`LOG_fin`).** Sobald sich ein Block darin befindet, wird er nicht zurückgesetzt, solange entweder das BFT-Protokoll oder die PoW-Chain sicher bleibt. Er bleibt selbst bei Netzwerkpartitionen aktiv, bei einer Latenz, die für gleichwertige Bestätigungen etwas mehr als doppelt so hoch ist wie bei der aktuellen Zcash-Blockchain.
- **Ledger mit geringerer Latenz (`LOG_ba`).** Die schnelle Ansicht. Er erweitert den finalisierten Ledger um höchstens *L* Blöcke, und seine Sicherheit und Latenz sind nicht schlechter als die von Zcash heute. Im vereinfachten Design Crosslink 2* ist er eine PoW-Chain.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalisierer.** Validatoren, die als Finalisierer bezeichnet werden, zeichnen Blöcke auf Grundlage des hinterlegten ZEC ab. Staker delegieren Coins an einen Finalisierer, und die Finalisierer mit dem meisten Stake stimmen über die Finalisierung von Blöcken ab. In älteren Dokumenten werden sie Notare genannt. Frühe Phasen verwenden eine feste Gruppe, spätere Phasen wählen sie nach Stake.

**Crosslink 2.** Dieses vereinfachte Design vereint die BFT-Proposer mit den Minern. Das bedeutet weniger strukturelle Änderungen und ermöglicht eine „Dummy“-BFT-Schicht, wodurch Prototyping und Bereitstellung einfacher werden.

### Safety Mode

Wenn der finalisierte Ledger mehr als *L* Blöcke hinter dem Ledger mit geringerer Latenz zurückliegt, wechselt Crosslink in den **Safety Mode**. Die PoW-Blockproduktion wird fortgesetzt, sodass die grundlegende Sicherheit erhalten bleibt, aber wirtschaftliche Aktivitäten pausieren, bis die Finalität aufgeholt hat. Dies schützt davor, dass der schnelle Ledger dem finalen Stand weit vorausläuft, und unterstützt die Wiederherstellung nach außergewöhnlichen Ereignissen wie einem größeren Angriff.

## Eine Analogie

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Ein Paketdienst stellt für eine Lieferung zwei Dokumente aus. Der **Tracking-Scan** erscheint schnell und wird gelegentlich korrigiert. Der **unterschriebene Zustellnachweis** trifft später ein, doch sobald er vorliegt, bestreitet ihn niemand. Der Ledger mit geringerer Latenz ist der Scan, und der finalisierte Ledger ist der Nachweis. Safety Mode entspricht einem Depot, das Auszahlungen nicht allein auf Grundlage von Scans vornimmt, während unterschriebene Zustellnachweise nicht mehr eintreffen.

## Stand von Crosslink

Crosslink ist weiterhin ein Vorschlag. Die Shielded Labs' [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) besagt, dass es „den Standard-Governance-Prozess von Zcash durchlaufen müsste“, bevor es im Mainnet aktiviert werden könnte.

Was heute existiert, ist das **Feature Net**: ein von Shielded Labs betriebenes Testnetzwerk mit einem eigenen Test-Coin, cTAZ, auf dem jeder minen, staken und einen Finalisierer betreiben kann. [Version 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), veröffentlicht am 1. Oktober 2026, begann als reines Proof-of-Work und aktivierte Crosslink schrittweise: Staking ab Block 20.736, die erste Gruppe von Finalisierern ab Block 34.560 und BFT-Finalität ab Block 36.288. Spätere Releases aktualisieren dasselbe Netzwerk: [version 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) bei PoW-Höhe 55.296, [version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5. November 2026) bei Höhe 165.000 und [version 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17. November 2026) bei Block 189.000. Die Versionen [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24. November), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2. Dezember), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8. Dezember) und [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17. Dezember 2026) folgten im selben Netzwerk ohne neue Upgrade-Höhen; jede kann mit Knoten der vorherigen Version kommunizieren. Version 22 aktualisiert die Datenbank des Knotens beim ersten Start; erstellen Sie daher vor dem Update ein Backup. Sie stoppt bei Block 342.376, etwa am 7. Januar 2027. Beginnend mit [version 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16) stoppt jede Version zwei Wochen nach ihrer Veröffentlichung, daher sollte immer das [neueste Release](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest) verwendet werden.

Einige Punkte auf dieser Seite haben sich seit ihrer Erstellung geändert:

- **Die hier als Notar bezeichnete Rolle wird** in der Software und den Release Notes von Shielded Labs **Finalisierer genannt.** Staker delegieren Coins an einen Finalisierer, und die Finalisierer mit dem meisten Stake stimmen über die Finalisierung von Blöcken ab.
- **Der Code ist umgezogen.** Das Repository zebra-crosslink wurde am 12. November 2026 eingestellt. Feature Net-Releases stammen aus [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), und das Design ist im [Crosslink-Buch](https://shieldedlabs.github.io/crosslink_book/) dokumentiert.
- **Staking verwendet den Ironwood-Pool.** Die [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) besagt weiterhin, dass Inhaber von Orchard aus staken, doch Orchard ist seit der Aktivierung von [Ironwood](/zcash-tech/ironwood) nur noch zum Ausgeben verfügbar, und Shielded Labs hat bestätigt, dass Staking nun von Ironwood erfolgt. Staker legen nur ihre Stake-Größe offen, gerundet auf Zehnerpotenzen.
- **Die Aufteilung der Belohnungen ist im aktuellen Vorschlag festgelegt,** nicht schrittweise im Laufe der Zeit eingeführt: 40 % für Miner, 40 % für Proof-of-Stake-Belohnungen (im Verhältnis 90/10 zwischen Stakern und Finalisierern aufgeteilt, also 36 % und 4 %) sowie 20 % für den Dev Fund. Es werden keine neuen Coins erzeugt.
- **Der Zeitpunkt der Finalität ist nicht entschieden.** Etwa 10 Blöcke sind ein vernünftiges Beispiel, aber Shielded Labs hat sich nicht auf eine Zahl festgelegt. Crosslink ist zunächst als Sicherheitsmechanismus konzipiert; schnellere Finalität ist willkommen, aber zweitrangig.
- **Fehlverhaltende Finalisierer werden von Nutzern behandelt.** Das Design stützt sich auf nutzeraktiviertes Slashing: Nutzer können einen Hard Fork koordinieren, der den gesamten an einen fehlverhaltenden Finalisierer delegierten Stake verbrennt, sodass Staker Verantwortung für den von ihnen gewählten Finalisierer mittragen. Shielded Labs hat in seiner Software eine Funktion entworfen, um diese Koordination zu erleichtern.

Diese Punkte wurden im Dezember 2026 mit Shielded Labs überprüft und werden außerdem in [einer von Shielded Labs geprüften Forumserklärung](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102) behandelt.

Um es auszuprobieren, folgen Sie der Anleitung [Crosslink Feature Net](/guides/crosslink-feature-net). Um das Netzwerk zu beobachten, ohne etwas auszuführen, öffnen Sie den Tab Crosslink in [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink).

## Was es für Miner bedeutet

Nach dem aktuellen Vorschlag würden Miner 40 % jeder Blockbelohnung erhalten, während weitere 40 % an Proof-of-Stake-Belohnungen gehen würden (36 % an Staker, 4 % an Finalisierer) und 20 % an den Dev Fund. Die Belohnungen stammen aus der bestehenden Ausgabe, sodass das Limit von 21 Millionen unverändert bleibt. Miner produzieren weiterhin Blöcke. Jeder, einschließlich Miner, kann außerdem ZEC staken oder einen Finalisierer betreiben. PoW selbst verschwindet nicht: Selbst im Safety Mode wird weiter gemined.

## Häufige Fehler

- **Es als aktiv zu behandeln.** Es ist ein Vorschlag mit einem Testnetzwerk, keine Mainnet-Regel.
- **Anzunehmen, dass PoS Mining ersetzt.** Es ist ein Hybrid. Die PoW-Blockproduktion läuft neben der Validierung durch hinterlegten Stake weiter.
- **Finalität als schnellere Bestätigung zu verstehen.** Finalität bietet Schutz vor Rückabwicklungen, nicht Geschwindigkeit. Der Ledger mit geringerer Latenz ist die schnelle Ansicht.
- **Die beiden Ledger zu verwechseln.** `LOG_ba` ist keine separate Chain: Es erweitert den finalisierten Ledger um höchstens *L* Blöcke.

## Verwandte Seiten

- [Crosslink Feature Net](/guides/crosslink-feature-net): Installieren Sie die Desktop-App, staken Sie bei einem Finalisierer und prüfen Sie Ihre Position.
- [Zebra Full Node](/zcash-tech/zebra-full-node): der Client, in den Crosslink 2* integriert werden soll.
- [Full Nodes](/zcash-tech/full-nodes): wie Knoten heute Konsensregeln validieren.
- [Network Upgrades](/start-here/network-upgrades): wie Änderungen der Konsensregeln das Netzwerk erreichen.
- [Zcash Geldpolitik](/start-here/zcash-monetary-policy): die Struktur der Blockbelohnung, die Crosslink neu verteilen würde.

## Ressourcen

- [Crosslink: Incentivized Feature Net (Zcash Community Forum)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink bei Shielded Labs](https://shieldedlabs.net/crosslink/) und die [Feature Net-Releases](https://github.com/ShieldedLabs/crosslink_monolith/releases)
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
