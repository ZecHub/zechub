# Zinder Indexer

Zinder ist ein selbst gehosteter Zcash-Indexer, der in Rust geschrieben und von der Zcash Foundation veröffentlicht wird. Er liest die Chain einmal von einem Zebra- oder Zakura-Vollknoten ein, speichert eine konsistente Ansicht davon und stellt diese Ansicht mehreren Wallets, Anwendungen und Explorern gleichzeitig bereit. Bestehende Light Wallets können über einen mit lightwalletd kompatiblen Adapter darauf zugreifen. Am 1. Dezember 2026 startete die Zcash Foundation öffentliche Mainnet- und Testnet-Endpunkte, sodass Wallets und Anwendungen auf Zinder verweisen können, ohne den Dienst selbst zu hosten.

> **Zinder ist Alpha-Software.** In der eigenen README steht, dass sich die native API, die lightwalletd-Kompatibilitätsschnittstelle, die Speicherlayouts und die Deployment-Topologie ändern werden und dass ein getaggtes Release keine Stabilitätsgarantie ist. Fixiere genaue Versionen und rechne mit inkompatiblen Upgrades.

## Kurzfassung

* **Zebra** oder **Zakura** validiert die Chain. **Zinder** indexiert die Daten des Knotens und stellt sie Clients bereit.
* Zwei Zugriffsmöglichkeiten: die eigene `WalletQuery`-gRPC-API von Zinder und ein separater Adapter, der das Protokoll `CompactTxStreamer` von lightwalletd spricht. So können für lightwalletd entwickelte Wallets ohne Codeänderungen darauf zugreifen.
* Jeder Lesezugriff ist an einen Chain-Zustand (eine „Epoche“) gebunden, damit ein Synchronisierungsdurchlauf keine Daten von zwei konkurrierenden Chain-Spitzen vermischt. Schlüssel und das Scannen abgeschirmter Transaktionen bleiben in der Wallet.
* Der Dienst ist für einen Betreiber mit einem Knoten ausgelegt, der viele Verbraucher bedient. Öffentliche Endpunkte sollten hinter eigenen TLS-, Authentifizierungs- und Ratenbegrenzungsmaßnahmen liegen. Die Foundation betreibt außerdem öffentliche TLS-Endpunkte sowohl für das Protokoll lightwalletd als auch für die native API.
* Neue Versionen erscheinen schnell (von 0.7.0 bis 0.12.0 zwischen dem 10. und 14. November 2026), und mehrere davon waren inkompatibel. Lies vor jedem Upgrade das Änderungsprotokoll.
* In den Mainnet-Benchmarks der Foundation erzielte Zinder beim gleichzeitigen Wiederherstellen etwa den 8-fachen Durchsatz von Go lightwalletd und erstellte seinen Index in 42 Minuten (etwa 6-mal schneller als Go lightwalletd).

## Wo Zinder einzuordnen ist

Light Wallets kommunizieren nie direkt mit einem Vollknoten. Sie fragen einen Indexer nach kompakten Blöcken, Baumzuständen und Transaktionsdaten (siehe [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)). Im Zcash-Ökosystem gibt es inzwischen mehrere Indexer, die das übernehmen können:

| Indexer | Sprache | Betreuer | Kommuniziert mit | Hinweise |
|:--|:--|:--|:--|:--|
| lightwalletd | Go | ECC / Zcash-Community | Zebra oder zcashd | Der ursprüngliche Light-Wallet-Server |
| [Zaino](/zcash-tech/zaino) | Rust | Zingo Labs | Zebra oder zcashd | Optionales Indexer-Profil im Z3-Stack |
| [Ztreamer](https://github.com/zcashlabs/ztreamer) | Rust | zcashlabs | Eingebetteter Zakura-Knoten | Siehe den Benchmark [Zaino gegenüber Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer) |
| **Zinder** | Rust | Zcash Foundation | Zebra 7.1.0 oder Zakura 1.9.0 (Archivknoten) | Alpha. Native API sowie ein lightwalletd-Adapter und optionale Explorer-Abfragen. Öffentliche Endpunkte verfügbar. |

Die Dokumentation von Zinder beschreibt klar, wann der Dienst die richtige Wahl ist: Besonders geeignet ist er, wenn der Chain-Zugriff länger bestehen soll als ein einzelner Wallet-Prozess, mehrere unabhängige Verbraucher bedient werden oder von der Implementierung einer bestimmten Wallet getrennt bleiben soll. Für eine einzelne, eng gekoppelte Wallet kann ein eingebetteter Indexer einfacher sein. Verbraucher, die nur Daten benötigen, über die der Knoten bereits verfügt, können direkt die RPC-Schnittstelle von Zebra verwenden.

## Aufbau

Zinder ist als Kern mit Plugins konzipiert. Der Kern liest die Chain einmal von einem Knoten ein, erstellt den kanonischen Index und hält ihn bei neuen Blöcken aktuell (auch bei Reorgs). Alles, was mit einer Wallet, einem Explorer oder einer anderen Anwendung kommuniziert, ist ein Plugin, das denselben Index liest: Das lightwalletd-Plugin spricht `CompactTxStreamer`, die native `WalletQuery`-API bietet umfangreichere Funktionen, und optionale Explorer- / CipherScan-Plugins bedienen zusätzliche Schnittstellen. Beliebig viele Plugins können denselben Index nutzen.

Zinder teilt die Arbeit auf separate Prozesse auf, von denen jeder eine Aufgabe hat:

| Laufzeit | Aufgabe |
|:--|:--|
| `zinder-ingest` | Einziger Schreiber in den kanonischen Chain-Speicher (RocksDB). Folgt dem Knoten, behandelt Reorgs und hält den aktuellen Mempool-Zustand vor |
| `zinder-projector` | Einziger Schreiber in den Wallet-Speicher. Erstellt und verfolgt die für Wallets aufbereitete Ansicht der Chain |
| `zinder-query` | Stellt die native `WalletQuery`-gRPC-API bereit |
| `zinder-compat-lightwalletd` | Stellt die `CompactTxStreamer`-API von lightwalletd auf Grundlage derselben Daten bereit |

Eine optionale Explorer-Ebene (`zinder-explorer` mit `ExplorerQuery`) stellt Blockzusammenfassungen, Transaktionsdetails, Mempool-Ansichten und Suchfunktionen bereit. Ein optionaler Adapter bietet die REST- und WebSocket-API des Explorers CipherScan. Keiner von beiden ist in den Release-Images enthalten.

Jede Laufzeit stellt `/healthz`, `/readyz` und `/metrics` bereit. Die lesenden Prozesse melden erst dann „bereit“, wenn ihre Kopien des Chain- und Wallet-Speichers exakt auf denselben Chain-Zustand verweisen.

Browser-Wallets können sich direkt verbinden: Jede gRPC-API akzeptiert standardmäßig gRPC-Web und stellt Browsern den Dienst bereit, sobald `cors_origins` gesetzt ist. Der Indexer beantwortet gespeicherte Abfragen weiter, wenn ein Knoten ausfällt, und unterstützt Failover bei der Verarbeitung und Übertragung von Transaktionen über zertifizierte Knoten hinweg. Nach dem anfänglichen Aufbau mit einem Archivknoten kann er einem gekürzten Knoten folgen; ein Speicher, der mit vollständiger Blockaufbewahrung erstellt wurde, stellt weiterhin die gesamte Historie bereit.

## Verbindungsmöglichkeiten

### Öffentliche Foundation-Endpunkte

Die Zcash Foundation betreibt öffentliche TLS-Endpunkte, die ohne eigene Bereitstellung genutzt werden können:

| Was du entwickelst | Mainnet | Testnet |
|:--|:--|:--|
| Eine Wallet, die lightwalletd spricht | https://lwd.zfnd.org:443 | https://testnet.lwd.zfnd.org:443 |
| Eine Anwendung auf Basis der nativen API von Zinder | https://zinder.zfnd.org:443 | https://testnet.zinder.zfnd.org:443 |

Wenn deine Wallet die Auswahl eines Servers ermöglicht, gib die lightwalletd-URL ein und verwende sie wie gewohnt.

* **Bestehende Light Wallets** behalten ihre lightwalletd-Integration bei und richten sie auf `zinder-compat-lightwalletd` aus. In der Dokumentation von Zinder wird zwischen Protokollkompatibilität und Support unterschieden: Eine bestimmte Wallet gilt erst dann als unterstützt, wenn ihre aktuelle Version die End-to-End-Zertifizierung bestanden hat. In Release 0.10.0 wurde das Protokollversionsfeld von `GetLightdInfo` korrigiert, damit Zingo synchronisieren kann.
* **Native Clients** rufen `zinder-query` für zustandsgebundene Abfragen, kompakte Blöcke, Chain- und Mempool-Ereignisströme sowie Übertragungsergebnisse mit typisierten Ablehnungsgründen auf.
* **Rust-Anwendungen** verwenden den `zinder-client`-Crate, ein SDK mit Remote-Zugriff als Standard, das sich mit `zinder-query` verbindet, ohne den Speicher-Stack einzubinden.
* **Explorer und Backends** kombinieren Wallet-Abfragen mit der optionalen `ExplorerQuery`-Ebene.

## Betrieb

Die Schnellstartanleitung des Upstream-Projekts startet einen Knoten mit dem [Z3-Stack](/zcash-tech/z3-stack) und führt dann Zinder mit Docker Compose aus dem Checkout von Zinder aus:

```bash
# In the Z3 checkout
Z3_NETWORK=testnet docker compose up -d

# In the Zinder checkout
docker compose --env-file deploy/.env.testnet \
  -f deploy/docker-compose.yml up -d --build
```

Daneben liegen Umgebungsdateien für Mainnet und für einen Zakura-Knoten (`deploy/.env.zakura-mainnet`, `deploy/.env.zakura-testnet`). Seit Version 0.11.0 setzt die Compose-Datei Z3 nicht mehr voraus: In der Umgebungsdatei müssen das Netzwerk des Knotens, das Cookie-Volume und die RPC-Adresse angegeben werden.

Standardmäßige Host-Ports (beim Testnet jeweils 10000 höher):

| Dienst | Mainnet | Testnet |
|:--|:--|:--|
| Native `WalletQuery`-gRPC | 9102 | 19102 |
| Mit lightwalletd kompatibles gRPC | 9067 | 19067 |
| Bereitschaft: ingest / projector / query / compat | 9105 / 9110 / 9106 / 9107 | 19105 / 19110 / 19106 / 19107 |

Beide Wallet-Ports sind an die Loopback-Schnittstelle gebunden. Prüfe sie mit:

```bash
grpcurl -plaintext -d '{}' 127.0.0.1:19102 zinder.v1.wallet.WalletQuery/ServerInfo
grpcurl -plaintext -d '{}' 127.0.0.1:19067 cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLightdInfo
```

Weitere Bereitstellungsoptionen:

* **Release-Images** auf `ghcr.io/zcashfoundation/`: die vier Laufzeiten sowie `zinder-wallet-serving` (ingest, projector und native query in einem Container für Hosts, die ein Volume an einen einzelnen Container anhängen können; ohne lightwalletd-Adapter) und `zinder-canonical-runtime` (nur ingest).
* **Linux-Binärdateien** für x86-64 (erfordern eine x86-64-v3-CPU) und AArch64 mit glibc 2.34 oder neuer. Debian 12 ist die zertifizierte Basis. Jedes Release enthält ein SBOM und eine signierte SLSA-Herkunftsbescheinigung.

### Anforderungen an den Knoten

* Einen **Archivknoten**. Seit Version 0.11.0 verweigert `zinder-ingest` den Start mit einem gekürzten Knoten. Nach dem anfänglichen Aufbau kann Zinder einem gekürzten Knoten folgen. Nur ein Speicher, der mit vollständiger Blockaufbewahrung erstellt wurde, kann Transaktionsinhalte bereitstellen, die der Knoten später gekürzt hat.
* Zebra **7.1.0** oder Zakura **1.9.0**. Dies sind die beiden Knotenversionen, die von den Release-Zweigen zertifiziert sind.
* Für das Image `zinder-wallet-serving` den **Indexer-gRPC-Endpunkt** des Knotens (`ZINDER_NODE__INDEXER_GRPC_ADDR`, `indexer_listen_addr` von Zebra, Port 8155 im Mainnet). Ein Zakura-Indexer an einer Nicht-Loopback-Adresse erfordert gegenseitiges TLS, das Zinder seit Version 0.11.0 unterstützt.
* Failover bei Knotenausfällen wird unterstützt: Der Indexer beantwortet gespeicherte Abfragen weiter, wenn ein Knoten ausfällt, und kann die Verarbeitung und Übertragung von Transaktionen über zertifizierte Knoten hinweg übernehmen.

### Dimensionierung für Mainnet

Aus dem Runbook für den Wallet-Betrieb:

* Mindestens **8 GB Arbeitsspeicher**. Gemessene Spitzenwerte: ingest etwa 2,6 GiB, projector während des Aufbaus etwa 2,7 GiB, query bis zu etwa 1,4 GiB.
* Halte etwa **130 GB freien Speicherplatz** auf dem Volume vor, wenn der Wallet-Speicher für Mainnet erstellt wird.
* Ein gemessener Mainnet-Aufbau ab dem Genesis-Block dauerte etwa **vier Stunden** für den Chain-Speicher (Staging mit knapp 310 GB) und **mehr als zwei Stunden** für den Wallet-Speicher. Die mitgelieferten Zeitlimits für den Aufbau reichen nur für Testnet: Erhöhe sie für Mainnet auf mindestens 24 Stunden und 12 Stunden, sonst wird der Aufbau neu gestartet und nie abgeschlossen. Spätere Benchmarks der Foundation ergaben 42 Minuten bis ein vollständiger Index einsatzbereit war.

## Wissenswerte Versionshinweise

| Version | Datum | Änderungen für Betreiber |
|:--|:--|:--|
| 0.7.0 | 2026-11-10 | Standardfenster für Reorgs auf 1000 Blöcke erhöht, die Tiefe, ab der Zebra 7 und Zakura Blöcke finalisieren. Irreversibel: Ältere Releases können die vergrößerten Speicher nicht öffnen |
| 0.9.0 | 2026-11-12 | Neue Images für `zinder-wallet-serving` und `zinder-canonical-runtime` |
| 0.10.0 | 2026-11-13 | **Erstes Release, das NU7-Blöcke dekodiert.** Version 0.9.0 und frühere Versionen stoppen beim ersten NU7-Block. Revision 8 des nativen Protokolls: ingest und query gemeinsam aktualisieren, ebenso die nativen Clients |
| 0.11.1 | 2026-11-14 | Zakura 1.8.6 neben Zebra 7.0.0 zertifiziert; gegenseitiges TLS zum Indexer des Knotens; gekürzte Knoten werden abgelehnt. Version 0.11.0 wurde nur als Crate veröffentlicht, daher 0.11.1 bereitstellen |
| 0.12.0 | 2026-11-14 | Korrekturen an Bereitschaft und Shutdown; Explorer-Replay beschleunigt und pausiert bei niedrigem Speicherplatz |

Spätere Releases (um den Mainnet-Start am 1. Dezember 2026) ergänzten Bereitschaftsprüfungen für öffentliche Endpunkte, Knotenausfall-Failover, Browser-/gRPC-Web-Unterstützung und die gemessenen Leistungswerte. Lies vor einem Upgrade immer das Änderungsprotokoll.

## Häufige Fehler

**Den Dienst als produktionsreif behandeln.** Das Projekt bezeichnet sich selbst als Alpha. Eine erfolgreiche lokale Compose-Bereitstellung ist laut Projekt „für sich genommen keine Produktionszertifizierung“.

**Auf einen gekürzten Knoten verweisen.** ingest wird beim Start beendet. Verwende für den anfänglichen Aufbau einen Archiv-Zebra- oder Zakura-Knoten.

**Die gRPC-Ports direkt zugänglich machen.** Beide Wallet-Ports sind aus gutem Grund an die Loopback-Schnittstelle gebunden. Schalte TLS, Authentifizierung, Ratenbegrenzungen und Kontingente über einen von dir kontrollierten Proxy, bevor du die Ports im Internet öffnest. Wenn sie deinen Anforderungen entsprechen, verwende vorzugsweise die öffentlichen Endpunkte der Foundation.

**Laufzeiten einzeln aktualisieren.** Mehrere Releases ändern die Revision des nativen Protokolls oder das Speicherformat. Aktualisiere die Zinder-Dienste gemeinsam und stelle native Clients im selben Umstellungszeitraum ebenfalls um.

**Davon ausgehen, dass eine Wallet unterstützt wird, weil ihr Protokoll unterstützt wird.** Der lightwalletd-Adapter spricht das Protokoll, doch Zinder erklärt eine bestimmte Wallet erst dann für unterstützt, wenn ihre aktuelle Version durchgängig zertifiziert wurde.

## Verwandte Seiten

* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) — was ein Light-Wallet-Server macht und welche Daten er sehen kann
* [Zaino](/zcash-tech/zaino) — der Zingo Labs-Indexer von Rust
* [Indexer-Benchmark: Zaino gegenüber Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer)
* [Z3 Stack](/zcash-tech/z3-stack) — Zebra + Zallet, die in der Schnellstartanleitung von Zinder verwendete Knotenkonfiguration
* [Zebra Vollknoten](/zcash-tech/zebra-full-node) und [Zakura-Knoten](/zcash-tech/zakura-node) — die beiden Knoten, die Zinder zertifiziert

## Wo kann ich mehr erfahren?

* [Zinder GitHub Repository](https://github.com/ZcashFoundation/zinder)
* [Zinder Versionen](https://github.com/ZcashFoundation/zinder/releases) und [Änderungsprotokoll](https://github.com/ZcashFoundation/zinder/blob/main/CHANGELOG.md)
* [So funktioniert Zinder](https://github.com/ZcashFoundation/zinder/blob/main/docs/architecture/overview.md)
* [Zinder](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying.md) bereitstellen und [auf einer VM bereitstellen](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying-on-a-vm.md)
* [Ankündigung der Foundation (1. Dezember 2026)](https://zfnd.org/zinder-one-index-for-every-wallet-explorer-and-operator/)
* [Öffentliche Leistungswerte](https://perf.zinder.zfnd.org/)

**Zuletzt aktualisiert:** Dezember 2026
