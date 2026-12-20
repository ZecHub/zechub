<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>


# Zcash-Lightwallet-Knoten

## TL;DR

* Die meisten Menschen nutzen Zcash über eine Light Wallet, die nicht die gesamte Blockchain herunterlädt. Stattdessen kommuniziert sie mit einem Server, der diese Arbeit bereits erledigt hat.
* Mehrere Open-Source-Server implementieren das Light-Wallet-Protokoll (`CompactTxStreamer` / ZIP-307):
  - **lightwalletd** (ursprünglich, in Go) — längste Betriebsgeschichte; v0.7.0 (Dezember 2026) ergänzt Unterstützung für transparente Adressen mit NU8 / Post-Quanten-Kryptografie.
  - **Zaino** (`zainod`, Rust) — ein Indexer für die Post-zcashd-Welt; ein direkter Ersatz für lightwalletd, inzwischen betreut von Umbriel Systems Ltd.
  - **ztreamer** (Rust, Zcash Labs) — ein Hochleistungs-Indexer, der das öffentliche [fastz.cash](https://fastz.cash)-Netzwerk betreibt; unterstützt eingebettetes oder entferntes Zakura.
  - **zingod** (Zingo Labs) — ein produktionsreifer Indexer mit hohem Durchsatz; öffentlicher Endpunkt unter `zec.global`.
  - **Zinder** (Zcash Foundation, Alpha) — ein selbst gehosteter Indexer mit einem lightwalletd-kompatiblen Adapter und einer eigenen, umfangreicheren API.
  - **zero-indexer** (Shielded Labs) — ein spezialisierter, attestierter Front-End-Dienst, der Transaktionen an Pool-Grenzen (Turnstile) bündelt und mischt, um zusätzlichen Datenschutz zu bieten.
  - Weitere (experimentelle oder in frühem Entwicklungsstadium): das native CompactTxStreamer von zebrad, lightwalletd-rs.
* Ihre Schlüssel verlassen niemals Ihr Gerät, und der Server kann weder Ihre Mittel ausgeben noch die Beträge und Memos in vollständig abgeschirmten Transaktionen lesen.
* Was der Server gut ermitteln kann, sind Ihre IP-Adresse und der Zeitpunkt Ihrer Aktivitäten — abgeschirmte Transaktionen schützen, was auf der Blockchain geschieht, nicht Ihre Verbindung zum Server.
* Tor entfernt den IP-Identifier; es ist in Wallets verfügbar, die auf `zcash_client_backend` basieren, und in ZODL ist es eine Einstellung unter Erweiterte Einstellungen.
* ZODL für Android (3.20.0 und höher) verbirgt Ihre IP standardmäßig ebenfalls durch eine private Verbindung über [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http): Ein Relay sieht Ihre IP, aber nicht Ihre Anfragen, und das Gateway von ZODL sieht Ihre Anfragen, aber nicht Ihre IP.
* Sie können den Server wechseln, den Ihre Wallet verwendet, oder einen eigenen betreiben. Alle oben genannten Server sind Open Source und lesen Daten von einem vollständigen Knoten (Zebra oder Zakura).

## Grundlegende Erklärung

Die meisten Menschen nutzen Zcash über eine Light Wallet, die nicht die gesamte blockchain herunterlädt. Stattdessen kommuniziert sie mit einem Server, der diese Arbeit bereits erledigt hat. Diese Seite erklärt, was diese Server sind, was sie über Sie sehen können und was nicht, wie Sie Ihre Verbindung über Tor leiten und wie Sie den von Ihrer Wallet verwendeten Server wechseln.

Mehrere Softwareprogramme bedienen heute üblicherweise Light Wallets. **lightwalletd** ist der ursprüngliche Dienst, geschrieben in Go. **Zaino** ist ein neuerer Indexer, geschrieben in Rust und entwickelt im Rahmen der Arbeiten zur Ablösung von zcashd. **ztreamer** ist ein leistungsstarker Rust-Indexer von Zcash Labs, der das öffentliche fastz.cash-Netzwerk antreibt. **zingod** ist ein produktionsreifer Indexer von Zingo Labs. **Zinder** ist der selbst gehostete Indexer von Zcash Foundation (Alpha). **zero-indexer** ist ein spezialisierter Datenschutz-Frontend von Shielded Labs für Transaktionen an Pool-Grenzen. Es gibt auch experimentelle und frühe Optionen (zebrad natives CompactTxStreamer, lightwalletd-rs).

### Was ein Light-Wallet-Server tut

Ein Light-Wallet-Server sitzt zwischen Ihrer Wallet und der Zcash-blockchain und bietet ihr eine bandbreiteneffiziente Sicht auf die Chain. Er übernimmt drei Aufgaben für Sie.

Er stellt kompakte Blöcke bereit. Anstelle ganzer Blöcke sendet er eine kompakte Form, die nur das enthält, was eine Wallet benötigt, um eine Zahlung an ihre abgeschirmte Adresse zu erkennen, eine Ausgabe ihrer Notes zu erkennen und ihre Witnesses zu aktualisieren.

Er leitet Ihre Transaktionen weiter. Wenn Sie senden, übergibt Ihre Wallet die fertige Transaktion an den Server, der sie an das Netzwerk überträgt.

Er beantwortet Chain-Abfragen, etwa zur aktuellen Höhe und zu den Gebühreninformationen, die Ihre Wallet benötigt.

Ihre Wallet erledigt die privaten Aufgaben weiterhin lokal. Sie verwahrt Ihre Schlüssel, entschlüsselt Blöcke probeweise, um Ihre Notes zu finden, und erstellt und signiert Transaktionen auf Ihrem Gerät.

### Was der Server sehen kann und was nicht

Dieser Teil wird leicht missverstanden. Ihre Schlüssel verlassen niemals Ihr Gerät, aber das bedeutet nicht, dass der Server nichts über Sie erfährt.

Die Referenz hierfür ist das [Bedrohungsmodell der Zcash-Wallet-App](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html), das Sie vollständig lesen sollten, wenn Ihnen dieses Thema wichtig ist. Es beschreibt verschiedene Arten von Angreifern. Für diese Seite relevant ist ein Angreifer, der den Datenverkehr zwischen Ihrer Wallet und dem Internet sowie zwischen dem Server und dem Internet beobachten kann. Wer den Server betreibt, befindet sich zwangsläufig teilweise in dieser Position, weil Ihre Wallet sich direkt mit ihm verbindet.

Beginnen wir mit dem, was geschützt ist. Gegen jeden Angreifer im Modell, einschließlich eines Angreifers, der den Server kompromittiert hat, kann dieser "keines der kryptografischen Schlüsselmaterialien des Nutzers erfahren (Ausgabeschlüssel, Viewing Keys, Seed Phrase usw.)", Ihre Mittel nicht stehlen und Sie nicht dazu bringen, Mittel zu senden, die Sie nicht senden wollten. Die Beträge und Memos in vollständig abgeschirmten Transaktionen bleiben verschlüsselt.

Dann gibt es, was nicht geschützt ist. Das Bedrohungsmodell führt diese bekannten Schwächen gegenüber einem datenverkehrsbeobachtenden Angreifer auf:

| Schwäche | Wie |
|:--|:--|
| Herausfinden, wer Sie sind | "Der Angreifer kennt die IP-Adresse des Nutzers, was zu dessen echter Identität führen könnte" |
| Ungefähr herausfinden, wo Sie sind | Ihre IP-Adresse "in einer Geolokalisierungsdatenbank nachschlagen, um ihren Standort anzunähern" |
| Feststellen, dass und wann Sie eine abgeschirmte Transaktion gesendet oder erhalten haben | Beim Senden wird "mehr Bandbreite verwendet, was sichtbar ist, obwohl die Verbindung verschlüsselt ist". Das Modell weist darauf hin, dass das Senden und Empfangen selbst für den Server sichtbar ist |
| Zählen, wie viele Transaktionen Sie im Laufe der Zeit durchgeführt haben | Dieselben Bandbreitenmuster, über einen längeren Zeitraum beobachtet |
| Wiederkehrende Zahlungsmuster erkennen | Beobachten, wann Aktivitäten stattfinden |
| Herausfinden, ob eine Adresse Ihnen gehört | Ein Angreifer, der eine Adresse bereits kennt, "könnte Mittel an diese Adresse senden und beobachten, ob es Bandbreitenspitzen gibt", weil Ihre Wallet sie abruft |

Das Modell weist außerdem darauf hin, dass der Normalfall "eine Vertrauensbeziehung zwischen dem Nutzer und dem Betreiber des lightwalletd-Servers" voraussetzt.

Die ehrliche Zusammenfassung lautet also: Ein Light-Wallet-Server kann Ihr Geld nicht ausgeben und weder die Beträge noch die Memos in Ihren abgeschirmten Transaktionen lesen. Was er gut ermitteln kann, sind Ihre IP-Adresse und der Zeitpunkt Ihrer Aktivitäten, und diese beiden Informationen zusammen können viel über eine Person verraten. Abgeschirmte Transaktionen schützen, was auf der blockchain geschieht. Sie verbergen nicht automatisch Ihre Verbindung zum Server.

## Visualisierung / Analogie

Stellen Sie sich eine öffentliche Bibliothek vor, die jede jemals gedruckte Zeitung aufbewahrt. Ein vollständiger Knoten ist ein Leser, der das gesamte Archiv mit nach Hause nimmt. Eine Light Wallet ist ein Leser, der die Bibliothekarin stattdessen um eine tägliche Zusammenfassung bittet — ein dünnes Blatt, das gerade genug enthält, um zu erkennen, ob etwas davon ihn betrifft.

Die Zusammenfassung ist versiegelt: Die Bibliothekarin stellt sie zusammen, ohne lesen zu können, welche Artikel für Sie wichtig sind, und Sie öffnen sie zu Hause mit Ihrem eigenen Schlüssel. Das ist der kompakte Block, und das Öffnen entspricht der probeweisen Entschlüsselung auf Ihrem Gerät.

Aber die Bibliothekarin sieht weiterhin, welcher Leser hereinkam, zu welcher Zeit und wie dick das Bündel war, das er mitnahm. Das sind die IP-Adresse und der Zeitpunkt — vom Schreibtisch aus sichtbar, ganz gleich, wie gut der Umschlag versiegelt ist. Tor entspricht dem Versand durch einen anonymen Kurier: Die Bibliothekarin übergibt weiterhin dasselbe Bündel, weiß aber nicht mehr, zu wessen Haus es geht.

## Vertiefung

### Routing über Tor

Tor trennt die Verbindung zwischen Ihrer IP-Adresse und dem Datenverkehr Ihrer Wallet, wodurch der stärkste Identifier in der obigen Tabelle entfernt wird.

Unterstützung besteht in den Rust-Bibliotheken, auf denen viele Zcash-Wallets aufbauen. zcash_client_backend enthält ein Tor-Modul auf Basis von [Arti](https://tpo.pages.torproject.net/core/arti/), der Rust-Implementierung von Tor, sodass eine Wallet Synchronisierung, Transaktionsübertragung und Preisabfragen über Tor leiten kann, ohne einen separaten Tor-Client mitzuliefern.

Die Zaino-Entwickler vertreten dieselbe Auffassung und zitieren das Bedrohungsmodell direkt: Es bestehe "die Notwendigkeit, anonyme Transportprotokolle (wie Nym oder Tor) zu verwenden, um die Identitäten von Clients gegenüber den Indexierungsservern von Zcash zu verschleiern".

In **ZODL** ist Tor eine Einstellung unter Erweiterte Einstellungen. Die Release Notes der Wallet verweisen Nutzer auf den manuellen Verbindungsmodus "plus Aktivierung von Tor in den Erweiterten Einstellungen", falls sie "die Offenlegung von Metadaten verringern möchten"; außerdem bietet die App an, Tor einzuschalten, bevor Sie eine Wallet wiederherstellen. Das ist der Moment, in dem eine neue IP-Adresse ansonsten mit einer gesamten Wallet-Historie verknüpft würde.

Zwei Vorbehalte: Tor verbirgt Ihre IP-Adresse vor dem Server, ändert aber nicht, was der Server aus Ihren Anfragen erfährt. Und Onion Routing erhöht die Latenz, sodass die Synchronisierung länger dauert. Das Betreiben eines eigenen Servers vermeidet die Vertrauensfrage auf andere Weise, da Sie dann selbst der Betreiber sind.

### Private Verbindung über OHTTP

Seit Version 3.20.0 (November 2026) verbindet sich ZODL für Android standardmäßig über [Oblivious HTTP](/zcash-tech/oblivious-http) mit seinen Servern. Die Wallet verschlüsselt jede Anfrage für das OHTTP-Gateway von ZODL und sendet sie über ein Relay, das von einem unabhängigen Betreiber betrieben wird. Das Relay sieht deine IP-Adresse, aber nicht die Anfrage; das Gateway und der dahinterliegende lightwalletd sehen die Anfrage, aber nur die Adresse des Relays. Das schützt dich nur, solange die Betreiber des Relays und des Gateways ihre Aufzeichnungen nicht zusammenführen, und gilt für die eigenen Server von ZODL, nicht für einen selbst ausgewählten benutzerdefinierten Server.

### Aktuelle Light-Wallet-Server

Alle diese Systeme implementieren denselben gRPC-Dienst, der im Repository [lightwallet-protocol](https://github.com/zcash/lightwallet-protocol) definiert ist, oder sollen ihn implementieren oder sitzen davor. Eine Wallet, die mit einem davon funktioniert, funktioniert im Allgemeinen auch mit den anderen; die Unterschiede liegen bei Leistung, Funktionen, Reifegrad, zusätzlichen Datenschutzfunktionen und der Art, wie sie Chain-Daten beziehen.

| Server | Status (Dez. 2026) | Backend | Hinweise |
|:--|:--|:--|:--|
| **lightwalletd** | Produktion | JSON-RPC → Zebra / Zakura | Ursprüngliche Go-Implementierung. v0.7.0 (Dezember 2026) ergänzt Unterstützung für NU8 (PQ-transparente Adressen, ZIP-248-Parsing von v7). Standardport `:9067`. |
| **Zaino** (`zainod`) | Produktionsreif | JSON-RPC oder Zebra-Zustand auf demselben Host | Rust-Indexer des Zingo-Teams. Neuere Versionen liegen bei etwa 0.11.0. NU7-Unterstützung ist im `feat/nu7`-Branch verfügbar. TLS ist standardmäßig erzwungen. Austauschbarer Ersatz für lightwalletd. |
| **ztreamer** | Produktion (fastz.cash) | Eingebettet oder entferntes Zakura | Hochleistungsfähiger Rust-Indexer von Zcash Labs. v0.2+ ergänzt den Remote-Modus (Synchronisierung aus einem Snapshot, von einem Peer oder von einem entfernten Zakura) und P2P-CompactTxStreamer. Betreibt das regionale [fastz.cash](https://fastz.cash)-Netzwerk. |
| **zingod** | Produktion | Validatoren + lokale Indizes | Zingo Labs-Indexer. Hoher Durchsatz, NU7-bereit. Öffentlicher Endpunkt `zec.global`. Dasselbe Protokoll wie lightwalletd. |
| **Zinder** | Frühe Phase / Alpha | Eigener Index + Adapter | Selbst gehosteter Zcash Foundation-Indexer. Verwendet CompactTxStreamer über einen Kompatibilitätsadapter (und bietet eine eigene umfangreichere WalletQuery-API). Liest von Zebra oder Zakura. Öffentliche TLS-Endpunkte verfügbar. |
| **zero-indexer** | Spezialisierter Produktionseinsatz | Shim vor einem vorhandenen Light-Wallet-Server | Attestiertes Shielded Labs-Frontend. Bündelt und mischt Transaktionen an Poolgrenzen (Turnstiles) (Migrationen von Orchard und Sapling), sodass der Betreiber eine IP-Adresse nicht ohne Weiteres mit einem offengelegten Betrag verknüpfen kann. Austauschbare Serveradresse für Wallets, die dies unterstützen. |
| **zebrad nativ** | Experimentell | Im Prozess | CompactTxStreamer direkt in Zebra (Mitte 2026 integriert). Nur Klartext, kein TLS. Geeignet für Loopback / Entwicklung, nicht für öffentliche Bereitstellung. |
| **lightwalletd-rs** | Beta | zebrad-JSON-RPC oder gemeinsam gehosteter Zustand | Rust-Neufassung. TLS standardmäßig aktiviert. Nicht auditiert; begrenztes öffentliches Hosting. |

**NU8-Hinweis (aktiviert am 17. Dezember 2026 bei Block 3.685.000):** Server und Wallets müssen aktualisiert werden, um quantensichere transparente Adressen und das neue Transaktionsformat zu unterstützen. lightwalletd 0.7.0 ist das Referenz-Upgrade; andere Server richten sich danach.

### Zaino, der Rust-Indexer

[Zaino](/zcash-tech/zaino) ist ein in Rust vom Zingo-Team entwickelter Indexer, der im Rahmen der Ablösung von lightwalletd als Teil der Deprecation-Arbeiten für zcashd geschaffen wurde. Er bedient Light-Clients, vollständige Clients und Block-Explorer und liest die von einem vollständigen Validator mit Zebra oder Zakura gespeicherten Blockchain-Daten.

Das Projekt wird aktiv weiterentwickelt. Neuere Versionen (etwa 0.11.0) verbessern die Parallelverarbeitung und ergänzen Funktionen wie `GetStandardFee`. Die Unterstützung für NU7 ist im Branch `feat/nu7` verfügbar. Wo möglich, soll die Rückwärtskompatibilität mit lightwalletd erhalten bleiben, damit Wallets darauf verweisen können, ohne neu geschrieben werden zu müssen. TLS ist standardmäßig aktiviert, sofern es nicht ausdrücklich deaktiviert wird.

Zaino verfügt über eine eigene Seite mit Architekturdiagrammen, daher behandelt diese Seite nur seine Rolle als Light-Wallet-Server.

### ztreamer und fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer) ist ein leistungsstarker Zcash-Indexer und Light-Wallet-Server, geschrieben in Rust von Zcash Labs. Er ist auf geringe Latenz und hohen Durchsatz ausgelegt und betreibt das öffentliche [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478)-Indexernetzwerk (angekündigt am 19. November 2026).

fastz.cash betreibt regionale Edge-Server (derzeit in Frankfurt, London, Virginia, Oregon, São Paulo, Singapur und Osaka). Jede Region verfügt über einen eigenen vollständigen Knoten und einen lokalen ztreamer-Index. TLS wird am Knoten beendet. Die gemessene mediane Zeit bis zur ersten Antwort für einen GetLatestBlock-Aufruf betrug weltweit etwa 35 ms. Die Synchronisierung von Blockbereichen ist Berichten zufolge bis zu ~3× schneller als mit aktuellen lightwalletd, bei einem geringen Indexumfang (~18 GB), der zusätzliche Edge-Standorte praktikabel macht.

Status und nächstgelegener Endpunkt: [status.fastz.cash](https://status.fastz.cash).

**Datenschutzhinweis:** fastz.cash betreibt auch den Wallet-PIR-Dienst von Valar Group. Nutzer von Vizor können ihn heute für private Sync-Abfragen nutzen, die die Metadaten reduzieren, anhand derer der Server erfährt, welche Notes oder Bereiche abgefragt werden. Dies ist eine zusätzliche Datenschicht über dem oben beschriebenen üblichen Bedrohungsmodell für Light-Wallets; sie ersetzt weder Tor noch die Wahl des Betreibers.

ztreamer ist quelloffen und kann unabhängig betrieben werden (als eingebetteter Zakura Knoten oder im Remote-Modus – Synchronisierung von einem Snapshot, einem anderen ztreamer-Peer oder einem entfernten Zakura Knoten). Wie lightwalletd und Zaino stellt es das Light-Wallet-Protokoll über gRPC bereit. Es wird aktiv weiterentwickelt und dient sowohl als Infrastruktur für den Produktivbetrieb als auch als Erprobungsumgebung für künftige Verbesserungen des Light-Wallet-Protokolls. Ab v0.2 gibt es den Remote-Modus und P2P-Unterstützung für CompactTxStreamer.

### zingod

[zingod](https://zingolabs.org/zingod/) ist ein Produktionsindexer von Zingo Labs. Er folgt einem oder mehreren vertrauenswürdigen Validatoren (Zebra oder Zakura), erstellt eigene Indizes und stellt den standardmäßigen CompactTxStreamer-gRPC-Dienst bereit. Er bietet einen hohen Durchsatz und ist NU7-bereit. Der öffentliche Endpunkt ist `zec.global` (Status unter [status.zec.global](https://status.zec.global)).

### Zinder

[Zinder](/zcash-tech/zinder) ist ein selbst gehosteter Zcash-Indexer, der in Rust geschrieben und von Zcash Foundation veröffentlicht wird. Er liest die Chain einmalig von einem vollständigen Zebra- oder Zakura-Knoten ein, speichert eine konsistente Ansicht davon (gebunden an eine „Epoch“) und stellt diese Ansicht mehreren Wallets, Anwendungen und Explorern gleichzeitig zur Verfügung.

Zwei Möglichkeiten, eine Verbindung herzustellen:

- Ein mit lightwalletd kompatibler Adapter, der `CompactTxStreamer` spricht, sodass bestehende Light Wallets ohne Codeänderungen darauf verweisen können.
- Die umfangreichere `WalletQuery`-gRPC-API von Zinder für Clients, die mehr Funktionen benötigen.

Es befindet sich derzeit in der Alpha-Phase. Die native API, das Speicherlayout und die Bereitstellungstopologie entwickeln sich noch weiter. Die Foundation betreibt öffentliche TLS-Endpunkte sowohl für den Adapter als auch für die native API. Schlüssel und das Shielded Scanning bleiben in der Wallet.

Siehe die spezielle [Zinder-Seite](/zcash-tech/zinder) zu Architektur, Anforderungen (Archivknoten, bestimmte Zebra/Zakura-Versionen) und Einrichtung.

### zero-indexer

[zero-indexer](https://github.com/ShieldedLabs/zero-indexer) ist ein spezialisiertes, attestiertes Frontend, das von [Shielded Labs](https://shieldedlabs.net) entwickelt wurde. Es ist kein allgemeiner Ersatz für einen Light-Wallet-Server. Es wird einem bestehenden Light-Wallet-Server vorgeschaltet und wurde für das spezifische Datenschutzproblem von Transaktionen an Pool-Grenzen („Drehkreuz“) entwickelt.

Wenn eine geschützte Note eine Pool-Grenze überschreitet (zum Beispiel beim Wechsel aus Orchard oder Sapling), wird der Betrag absichtlich auf der Blockchain sichtbar, damit das Drehkreuz überprüft werden kann. Der Betreiber eines gewöhnlichen Light-Wallet-Servers kann daher die IP-Adresse, von der die Transaktion gesendet wurde, mit diesem offengelegten Betrag verknüpfen. zero-indexer verringert diese Verknüpfbarkeit:

- Ein kleiner **Shim** (der in einer attestierten Enklave läuft) sitzt vor einem normalen Light-Wallet-Server.
- Der Shim leitet Transaktionen an Pool-Grenzen an einen **Hub** weiter.
- Alle ~60 Blöcke (~25 Minuten) verifiziert der Hub den Batch und veröffentlicht ihn in zufälliger Reihenfolge.
- Auch Transaktionsabfragen laufen über den Hub, sodass der Betreiber nicht ohne Weiteres beobachten kann, wie eine Wallet die gerade gesendete Transaktion abruft.

Ein Shim ohne Indexer implementiert dasselbe Light-Wallet-Protokoll (ZIP-307), sodass sich für Wallets, die es unterstützen, lediglich die Serveradresse ändert. Öffentliche Beispiele sind `zero.zec.rocks:443` und `shield.fastz.cash:443`. Der Attestierungsstatus wird auf [ZecBlock](https://zecblock.com/network/attestations) veröffentlicht.

Dies ist besonders relevant, wenn Sie Guthaben zwischen Pools verschieben und zusätzlichen Schutz davor wünschen, dass der Betreiber Ihre IP-Adresse mit dem offengelegten Betrag verknüpft. Für die normale Shielded-Synchronisierung und das Senden ist es optional.

### Eigenen Server betreiben

Die beste Option ist, den Betrieb selbst zu übernehmen. Damit entfällt die Vertrauensfrage vollständig. Die wichtigsten Open-Source-Server sind:

- [lightwalletd](https://github.com/zcash/lightwalletd) (Go)
- [Zaino](https://github.com/zingolabs/zaino) (Rust)
- [ztreamer](https://github.com/zcashlabs/ztreamer) (Rust)
- [zingod](https://zingolabs.org/zingod/) (Zingo Labs)
- [Zinder](/zcash-tech/zinder) (Zcash Foundation, Alpha)
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) (Shielded Labs, spezialisierte Frontend-Implementierung)

Sie lesen von einem vollständigen Validator, daher benötigen Sie außerdem [Zebra](/zcash-tech/zebra-full-node) oder Zakura. Typische Stacks:

- Zebra oder Zakura + lightwalletd
- Zebra oder Zakura + Zaino
- Zakura (eingebettet oder remote) + ztreamer
- Zebra oder Zakura + zingod
- Zebra oder Zakura + Zinder (mit seinem lightwalletd-Adapter)
- Vorhandener Light-Wallet-Server + Zero-Indexer-Shim (für Turnstile-Datenschutz)

Die zec.rocks-Server werden mit [Zcash Stack](/guides/zcash-stack) bereitgestellt, einem Open-Source-Helm-Chart und Docker-Compose-Kit, das Zebra und lightwalletd (oder Zaino) gemeinsam ausführt.

## Praktische Auswirkungen

### Serverliste

Das Dashboard von [hosh.zec.rocks](https://hosh.zec.rocks/zec) überwacht öffentliche Server und deren Zustand und zeigt, was tatsächlich erreichbar ist. [status.zec.rocks](https://status.zec.rocks/) zeigt den Dienststatus. Für das fastz.cash-Netzwerk siehe [status.fastz.cash](https://status.fastz.cash). Für zingod siehe [status.zec.global](https://status.zec.global).

Server, die zum Zeitpunkt der Erstellung auf öffentlichen Dashboards aufgeführt sind:

| Server | Hinweise |
|:--|:--|
| zec.rocks:443 | Regionale Endpunkte sind daneben unter na.zec.rocks, eu.zec.rocks, ap.zec.rocks und sa.zec.rocks aufgeführt |
| zec-node.cakewallet.com:443 | Unter der Domain von Cake Wallet |
| zec.0xrpc.io:443 | Betrieben von 0xRPC, das kostenlose öffentliche Endpunkte für mehrere Chains anbietet und um Spenden zur Deckung der Kapazitätskosten bittet |
| zaino.unsafe.zec.rocks:443 | Eine Zaino-Instanz. Beachte den Hostnamen und behandle sie als experimentell |
| testnet.zec.rocks:443 | Testnet, mit einer Zaino-Testnet-Instanz unter zaino.testnet.unsafe.zec.rocks |
<<<<<<< Updated upstream
| rpc.fastz.cash | Öffentliches ztreamer-Netzwerk von Zcash Labs. Prüfe status.fastz.cash auf regionale Endpunkte und den Status. |
| zec.global | Öffentlicher zingod-Endpunkt von Zingo Labs. Prüfe status.zec.global. |
| zero.zec.rocks:443 | zero-indexer (Shielded Labs). Synchronisiere wie gewohnt; Orchard/Sapling-Turnstile-Transaktionen gehen an einen gemeinsamen Hub, der sie gebündelt und gemischt veröffentlicht. Attestierungsstatus unter [ZecBlock](https://zecblock.com/network/attestations). |
| shield.fastz.cash:443 | zero-indexer-Server von Zcash Labs, mit demselben Aufbau wie zero.zec.rocks. |
=======
| rpc.fastz.cash | Öffentliches ztreamer-Netzwerk von Zcash Labs. Unter status.fastz.cash finden Sie regionale Endpunkte und den Status. |
| zero.zec.rocks:443 | Betreibt [zero-indexer](https://github.com/ShieldedLabs/zero-indexer): Synchronisierung wie gewohnt; Orchard-Transaktionen gehen an einen gemeinsamen Hub, der sie veröffentlicht. Attestierungsstatus unter [ZecBlock](https://zecblock.com/network/attestations) |
| shield.fastz.cash:443 | Der zero-indexer-Server von Zcash Labs, mit demselben Aufbau wie zero.zec.rocks |
>>>>>>> Stashed changes

Prüfe die Dashboards, statt dieser Liste zu vertrauen. Betreiber kommen und gehen, und eine Seite wie diese veraltet.

### Server in Ihrer Wallet wechseln

Das lohnt sich, wenn Sie einen Betreiber auswählen möchten, dem Sie vertrauen, Aktivitäten auf verschiedene Betreiber verteilen oder auf Ihren eigenen Server verweisen möchten.

Die untenstehenden Menüpfade waren bei der Aktualisierung dieser Seite korrekt, aber Wallet-Oberflächen ändern sich; verstehen Sie sie daher als Hinweis und nicht als exakten Weg. Suchen Sie nach Erweiterte Einstellungen oder einer Serveroption.

#### ZODL

Früher Zashi. Tippen Sie auf das Zahnrad oben rechts und dann auf Erweiterte Einstellungen. Tor befindet sich im selben Bildschirm. ZODL bietet außerdem die Verknüpfung Server wechseln, wenn ein Synchronisierungsfehler dadurch verursacht wird, dass der Server nicht aktuell ist.

Auf Android seit 3.20.0 bietet der Serverbildschirm drei Verbindungsmodi: **Privat** (Server von ZODL über OHTTP, die Standardeinstellung), **Öffentlich** (der schnellste öffentliche Server, wird automatisch gewechselt) und **Manuell** (ein Server deiner Wahl, einschließlich eines benutzerdefinierten Servers). Ein vor dem Update eingestellter benutzerdefinierter Server bleibt unverändert.

#### Zkool

Der Nachfolger von Ywallet vom selben Entwickler (Ywallet selbst wird nicht mehr gewartet und kann dem Netzwerk nach Ironwood nicht mehr folgen). Das Zahnradsymbol (Einstellungen öffnen) oben auf dem Kontobildschirm, dann das Feld „Light Node Server“. Über die Listen-Schaltfläche daneben lassen sich bekannte Server auswählen, und mit dem Schalter „Direct / Tor / Nym / Proxy“ darunter wird festgelegt, wie die Wallet eine Verbindung herstellt.

#### Zingo

Öffnen Sie das Hamburger-Menü oben links, dann Einstellungen, und scrollen Sie nach unten.

![Zingo server settings](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

Öffnen Sie das Hamburger-Menü oben links, dann Einstellungen und anschließend Erweitert.

![eZcash server settings](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

Diese Screenshots wurden im März 2025 aufgenommen. Die Apps haben seitdem neue Versionen veröffentlicht, daher könnten Schaltflächen verschoben worden sein.

## Häufige Fehler

**Zu denken, dass der Server Ihre Transaktionen lesen kann**. Das kann er nicht. Ihre Schlüssel bleiben auf Ihrem Gerät, und die Beträge und Memos in vollständig abgeschirmten Transaktionen bleiben verschlüsselt — selbst gegenüber einem Angreifer, der den Server kompromittiert hat.

**„Abgeschirmt“ als „anonyme Verbindung“ zu verstehen**. Abgeschirmte Transaktionen schützen, was auf der blockchain geschieht. Ihre IP-Adresse und der Zeitpunkt Ihrer Aktivitäten sind eine separate Ebene, und genau diese Ebene sieht der Server.

**Anzunehmen, Tor entferne jede Spur**. Tor verbirgt Ihre IP-Adresse vor dem Server, ändert aber nicht, was der Server aus Ihren Anfragen erfährt, und erhöht die Latenz bei der Synchronisierung.

**Einer Serverliste auf einer Wiki-Seite vertrauen**. Betreiber kommen und gehen. Prüfe auf [hosh.zec.rocks](https://hosh.zec.rocks/zec) und [status.fastz.cash](https://status.fastz.cash), was tatsächlich läuft, bevor du deine Wallet mit irgendetwas verbindest.

## Zusammenfassung

Light Wallets ermöglichen Ihnen den abgeschirmten Pool ohne den Speicherplatzbedarf, was ein guter Tausch ist. Seien Sie sich nur darüber im Klaren, was Sie eintauschen. Der Server kann Ihre Mittel nicht nehmen und Ihre abgeschirmten Beträge nicht lesen, kann aber gut erkennen, welche IP-Adresse Sie haben und wann Sie Transaktionen durchführen. Leiten Sie Ihre Verbindung über Tor, wählen Sie Ihren Betreiber bewusst oder betreiben Sie einen eigenen.

## Verwandte Seiten

- [Wer kann deine Zcash Payment](/start-here/who-can-see-your-zcash-payment) sehen — die Einführung für Einsteiger in dieselbe Frage.
- [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) — wie die private Verbindung von ZODL deine IP-Adresse vor dessen Servern verbirgt und wie sie sich mit Tor vergleichen lässt.
- [Was ein Block-Explorer sehen kann](/zcash-tech/what-a-block-explorer-can-see) — was auf der Blockchain sichtbar ist, im Gegensatz zu dem, was auf dem Server sichtbar ist.
- [Zaino](/zcash-tech/zaino) — Architekturdiagramme und die umfassendere Rolle des Rust-Indexierers.
- [Zinder](/zcash-tech/zinder) — der Alpha-Indexierer von Zcash Foundation, der Light Wallets über einen lightwalletd-kompatiblen Adapter versorgt.
- [Zebra vollständiger Knoten](/zcash-tech/zebra-full-node) — der Validator, von dem ein Light-Wallet-Server Daten liest.
- [Zakura Knoten](/zcash-tech/zakura-node) — alternativer vollständiger Knoten (abgeleitet von Zebra, mit Pruning und Snapshots).
- [Zcash Wallet-Synchronisierung](/zcash-tech/zcash-wallet-syncing) — wie deine Wallet die kompakten Blöcke verarbeitet, die ein Server sendet.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — leistungsstarker Rust-Indexierer, der vom fastz.cash-Netzwerk verwendet wird.
- [zingod](https://zingolabs.org/zingod/) — Zingo Labs-Produktionsindexierer.
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) — Shielded Labs-attestiertes Frontend für Migrationen an privaten Pool-Grenzen.

**Zuletzt aktualisiert:** Dezember 2026
