<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Crosslink-Protokoll

Crosslink ist ein vorgeschlagener Entwurf für die nächste Phase des Zcash-Konsenses: eine Kombination aus Proof-of-Work (PoW) und Proof-of-Stake (PoS). Miner produzieren weiterhin Blöcke, und eine Gruppe gestakter Validatoren fügt eine zweite Ebene hinzu, die Blöcke finalisiert. Entwickelt wird das Protokoll von Shielded Labs.

> **Status:** Crosslink ist ein Vorschlag. Es ist im Zcash-Mainnet nicht aktiv und müsste zunächst das standardmäßige Governance-Verfahren von Zcash durchlaufen. Heute läuft es auf Shielded Labs' Feature Net, einem öffentlichen Testnetz.

## Auf einen Blick

| | |
|---|---|
| **Was es ist** | Ein hybrider PoW/PoS-Entwurf, der PoW mit einem Byzantine-Fault-Tolerance-Protokoll (BFT) kombiniert |
| **Hauptgarantie** | Garantierte Finalität, solange entweder PoW oder PoS sicher bleibt |
| **Zwei Ledger** | Ein finalisiertes Ledger (`LOG_fin`) und ein Ledger mit geringerer Latenz (`LOG_ba`) |
| **Sicherheitsmechanismus** | Der Sicherheitsmodus pausiert die wirtschaftliche Aktivität, wenn die Finalität zu weit zurückliegt |
| **Wer entwickelt es?** | Shielded Labs, zusammen mit Partnern wie ZODL |
| **Wo läuft es?** | Das Crosslink-Feature Net (Testnetz) |

## Warum ein hybrider Entwurf

- **Geringere Abhängigkeit von Mining-Hardware.** Durch Staking können mehr Coin-Inhaber zur Sicherheit des Netzwerks beitragen, statt ausschließlich spezialisierte ASIC-Betreiber.
- **Stärkere Sicherheit.** Gestakte Validatoren bieten zusätzlichen Schutz vor Reorganisationen der Chain und 51-%-Angriffen.
- **Geringerer Energieverbrauch.** Ein Teil der Sicherheitsarbeit verlagert sich von Berechnungen auf den Stake.
- **Ein schrittweiser Weg.** Ein hybrider Ansatz ist ein erster Schritt hin zu reinem PoS. Er ermöglicht das Nebeneinander von Mining und Staking und begrenzt Risiken, während der Validator-Stake und das Vertrauen wachsen. Ethereum hat einen ähnlichen Ansatz bereits im Produktivbetrieb eingesetzt.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## So funktioniert es

Crosslink bietet Zcash zwei Ansichten derselben Chain:

- **Finalisiertes Ledger (`LOG_fin`).** Sobald ein Block darin enthalten ist, wird er nicht zurückgesetzt, solange entweder das BFT-Protokoll oder die PoW-Chain sicher bleibt. Es bleibt auch bei Netzwerkpartitionen verfügbar, bei einer Latenz, die etwas mehr als doppelt so hoch ist wie bei der aktuellen Zcash-Blockchain für gleichwertige Bestätigungen.
- **Ledger mit geringerer Latenz (`LOG_ba`).** Die schnelle Ansicht. Es erweitert das finalisierte Ledger um höchstens *L* Blöcke. Seine Sicherheit und Latenz sind nicht schlechter als die von Zcash heute. Im vereinfachten Entwurf Crosslink 2* ist es eine PoW-Chain.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalisierer.** Validatoren, sogenannte Finalisierer, stimmen Blöcken auf Grundlage des gestakten ZEC zu. Staker delegieren Coins an einen Finalisierer, und die Finalisierer mit dem größten Stake stimmen über die Finalisierung von Blöcken ab. In älteren Dokumenten werden sie Notare genannt. In den ersten Phasen wird eine feste Gruppe verwendet; in späteren Phasen werden die Finalisierer anhand des Stakes gewählt.

**Crosslink 2.** Dieser vereinfachte Entwurf vereint die BFT-Proposer mit den Minern. Das bedeutet weniger strukturelle Änderungen und ermöglicht eine „Dummy“-BFT-Ebene, wodurch Prototypentwicklung und Bereitstellung einfacher werden.

### Sicherheitsmodus

Wenn das finalisierte Ledger dem Ledger mit geringerer Latenz um mehr als *L* Blöcke hinterherhinkt, wechselt Crosslink in den **Sicherheitsmodus**. Die PoW-Blockproduktion läuft weiter, sodass die grundlegende Sicherheit erhalten bleibt. Die wirtschaftliche Aktivität wird jedoch pausiert, bis die Finalität aufgeholt hat. So wird verhindert, dass das schnelle Ledger dem tatsächlich finalisierten Stand zu weit vorausläuft. Außerdem unterstützt der Sicherheitsmodus die Erholung von außergewöhnlichen Ereignissen wie einem schweren Angriff.

## Ein Vergleich

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Ein Paketdienst stellt für eine Lieferung zwei Dokumente aus. Der **Sendungsscan** ist schnell verfügbar und wird gelegentlich korrigiert. Der **unterschriebene Ablieferungsbeleg** kommt später, wird aber, sobald er vorliegt, von niemandem angefochten. Das Ledger mit geringerer Latenz entspricht dem Scan, das finalisierte Ledger dem Beleg. Im Sicherheitsmodus zahlt das Depot nichts mehr allein auf Grundlage von Scans aus, solange keine unterschriebenen Belege eintreffen.

## Stand von Crosslink

Crosslink ist weiterhin ein Vorschlag. Die FAQ von Shielded Labs' [Crosslink](https://shieldedlabs.net/crosslink-faq/) besagt, dass es vor einer Aktivierung im Mainnet „das standardmäßige Governance-Verfahren von Zcash durchlaufen müsste“.

Was es heute gibt, ist das **Feature Net**: ein von Shielded Labs betriebenes Testnetz mit einer eigenen Test-Coin, cTAZ, auf dem jeder minen, staken und einen Finalisierer betreiben kann. Es basiert auf [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), und alle paar Wochen erscheinen neue nummerierte Versionen. Version 16 war am 2. November 2026 die neueste stabile Version. Version 17 befand sich am 5. November in der Vorabveröffentlichung; ein Feature Net-Netzwerk-Upgrade war dafür angesetzt.

Jede Version beginnt als reines Proof-of-Work und schaltet Crosslink schrittweise frei: zuerst Staking, dann die erste Gruppe von Finalisierern und anschließend die BFT-Finalität. Die genauen Blockhöhen ändern sich von Version zu Version. Lies daher die Versionshinweise, bevor du mitmachst.

Eine Aktivierung von Crosslink im Mainnet würde außerdem Konsensänderungen erfordern (Festlegung der Stake-Verteilung und Aktualisierung der Netzwerkregeln für hybriden Konsens), eine überarbeitete Belohnungsstruktur und eine schrittweise Einführung. Der frühere Prototyp befindet sich im Repository [zebra-crosslink repository](https://github.com/ShieldedLabs/zebra-crosslink) und in [its book](https://shieldedlabs.github.io/zebra-crosslink/). Der aktuelle Entwurf ist im [Crosslink-Buch](https://shieldedlabs.github.io/crosslink_book/) beschrieben.

Wenn du es ausprobieren möchtest, folge der Anleitung [Crosslink Feature Net](/guides/crosslink-feature-net). Um das Netzwerk zu beobachten, ohne etwas auszuführen, öffne den Tab Crosslink in [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink).

## Was es für Miner bedeutet

Mit der Zeit würde ein wachsender Anteil der Blockbelohnung an Staker gehen, sodass PoW-Miner weniger verdienen würden. Der Entwurf führt dies schrittweise ein, damit Miner Zeit haben, sich anzupassen, zum Beispiel indem sie staken oder andere Aufgaben im Netzwerk übernehmen. PoW verschwindet nicht: Auch im Sicherheitsmodus wird weiter gemint.

## Häufige Missverständnisse

- **Annahme, dass es bereits aktiv ist.** Es gibt einen Vorschlag und ein Testnetz, aber keine Mainnet-Regel.
- **Annahme, dass PoS das Mining ersetzt.** Es ist ein hybrider Ansatz. Die PoW-Blockproduktion läuft neben der gestakten Validierung weiter.
- **Finalität mit schnelleren Bestätigungen gleichsetzen.** Finalität bietet Schutz vor Zurücksetzungen, keine höhere Geschwindigkeit. Das Ledger mit geringerer Latenz ist die schnelle Ansicht.
- **Die beiden Ledger verwechseln.** `LOG_ba` ist keine separate Chain: Sie erweitert das finalisierte Ledger um höchstens *L* Blöcke.

## Verwandte Seiten

- [Crosslink Feature Net](/guides/crosslink-feature-net): Installiere die Desktop-App, stake bei einem Finalisierer und überprüfe deine Position.
- [Zebra Full Node](/zcash-tech/zebra-full-node): In diesen Client soll Crosslink 2* integriert werden.
- [Full Nodes](/zcash-tech/full-nodes): So validieren Knoten heute Konsensregeln.
- [Network Upgrades](/start-here/network-upgrades): So gelangen Änderungen an Konsensregeln ins Netzwerk.
- [Zcash Monetary Policy](/start-here/zcash-monetary-policy): Die Blockbelohnungsstruktur, die Crosslink neu verteilen würde.

## Ressourcen

- [Crosslink: Incentivized Feature Net (Zcash Community Forum)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink bei Shielded Labs](https://shieldedlabs.net/crosslink/) und die [Feature Net-Versionen](https://github.com/ShieldedLabs/crosslink_monolith/releases)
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
