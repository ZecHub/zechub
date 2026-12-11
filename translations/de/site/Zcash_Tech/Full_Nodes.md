<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Vollständige Knoten

Ein vollständiger Knoten speichert eine komplette Kopie der Zcash-Blockchain und prüft jeden neuen Block und jede neue Transaktion anhand der Konsensregeln. Wenn du einen eigenen betreibst, überprüfst du die Blockchain selbst, statt dem Server einer anderen Person zu vertrauen.

## Auf einen Blick

<FaqGlance items='[{"label":"Zebra · Empfohlen","text":"Zcash Foundation, in Rust geschrieben. Unabhängige Implementierung. Wallet separat (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Alternative","text":"Valar Group mit Project Tachyon. Konsenskompatibler Fork von Zebra, Wallet separat.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Eingestellt","text":"Electric Coin Company. Ursprüngliche Implementierung mit integriertem Wallet. Am 18. Juli 2026 angehalten.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Welche solltest du verwenden:** Installiere jetzt Zebra (`zebrad`). zcashd ist nicht mehr verfügbar: Das Ende des Supports wurde am 18. Juli 2026 bei Blockhöhe 3417100 erreicht, und diese Knoten starten nicht mehr. Knoten und Wallet sind jetzt separate Programme, und Zallet wird mit einem Knoten verbunden und verwaltet die Schlüssel.

## Synchronisierung und Anforderungen

| | Zebra | Zakura |
|---|---|---|
| **Neueste Version** | 7.0.0 (30. Okt. 2026) | 1.8.3 (5. Nov. 2026) |
| **Erste Synchronisierung** | Vom Genesis-Block an, laut eigenem Vergleich von Zakura etwa 20 Stunden | Laut Zakura etwa 5-mal schneller |
| **Schnellstart** | Keiner | Blockchain-Snapshots: Archiv in etwa 37 Minuten, beschnitten in unter 2 Minuten |
| **Speicherplatz (Mainnet)** | Etwa 300 GB und zunehmend | Mit beschnittenem Snapshot etwa 11 GB |
| **Hardware** | 4 Kerne, 16 GB RAM empfohlen (mindestens 2 Kerne, 4 GB) | Siehe [Download-Anleitung](https://zakura.com/download/) |
| **Ports** | 8233 Mainnet, 18233 Testnet | Dieselben Protokoll-Ports |
| **Mehr** | [Zebra Vollständiger Knoten](/zcash-tech/zebra-full-node) | [Zakura Knoten](/zcash-tech/zakura-node) |

Die Synchronisierungs- und Snapshot-Zeiten für Zakura stammen vom Projekt selbst und nicht aus unabhängigen Tests.

> **NU7-Upgrade:** NU7 wurde am 6. November 2026 bei Blockhöhe 3,543,405 im Mainnet aktiviert, und Zebra 7.0.0 unterstützt es. Mainnet-Knoten müssen eine Version ausführen, die NU7 unterstützt, damit sie der Konsenskette folgen können. Zebra 7 stellt beim ersten Start außerdem die Datenbank von Format v28 auf v29 um, ohne eine erneute Synchronisierung. Zebra 6.x kann v29 jedoch nicht lesen, daher erfordert ein Downgrade eine vollständige Synchronisierung. Sichere vor dem Upgrade das Verzeichnis `state/v28`. Die aktuelle Version findest du in den [Zebra-Versionen](https://github.com/ZcashFoundation/zebra/releases).

## Was ein vollständiger Knoten macht

Ein vollständiger Knoten führt eine vollständige Kopie einer Blockchain aus und ermöglicht dir den Zugriff auf die Funktionen des Protokolls. Er enthält einen vollständigen Datensatz aller Transaktionen seit dem Genesis-Block und kann daher die Gültigkeit neuer Transaktionen und Blöcke überprüfen, sobald diese hinzugefügt werden.

## Die Implementierungen

### Zebra

Zebra ist ein unabhängiger, produktionsreifer vollständiger Knoten, der von der Zcash Foundation entwickelt und in Rust geschrieben wurde. Er validiert Blöcke und Transaktionen, nimmt am Peer-to-Peer-Netzwerk teil und stellt Anwendungen eine RPC-Schnittstelle bereit.

Das Wallet ist eine separate Komponente: [Zallet](https://github.com/zcash/zallet) wird mit einem Zebra-Knoten verbunden und verwaltet Schlüssel und Kontostände. Damit wird zcashd abgelöst, bei dem Knoten und Wallet in einem Prozess gebündelt waren.

Um abgeschirmte Light-Wallets zu bedienen, läuft der Knoten neben einem Indexer: dem etablierten [lightwalletd](https://github.com/zcash/lightwalletd) oder dem neueren [Zaino](/zcash-tech/zaino).

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [Das Zebra-Buch](https://zebra.zfnd.org) mit Anleitungen zur Einrichtung
- [Zebra Vollständiger Knoten](/zcash-tech/zebra-full-node): Installationsschritte, Konfiguration und Hardwareanforderungen

### Zakura

Zakura ist ein zweiter konsenskompatibler vollständiger Knoten, der von Zebra geforkt und von Valar Group gemeinsam mit Project Tachyon entwickelt wurde. Er folgt denselben Protokollregeln und bietet eine schnellere Synchronisierung, das Beschneiden von Blöcken und eine zcashd-RPC-Kompatibilitätsschicht. Siehe [Zakura Knoten](/zcash-tech/zakura-node).

### zcashd (eingestellt)

> **zcashd wurde eingestellt.** Die Electric Coin Company [kündigte die Einstellung an](https://z.cash/support/zcashd-deprecation/). Das automatische Ende des Supports wurde am 18. Juli 2026 bei Blockhöhe 3417100 erreicht: Alle unveränderten zcashd-Knoten mit Version 6.20.0 wurden bei dieser Höhe heruntergefahren und lassen sich nicht erneut starten; außerdem unterstützt die Software NU6.3 nicht. Verwende Zebra. Wenn du eine zcashd `wallet.dat` besitzt, folge dem [Migrationsleitfaden: zcashd zu zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd war der ursprüngliche vollständige Knoten für Zcash. Er wurde von der Electric Coin Company entwickelt und gepflegt und stellte Anwendungen seine Funktionen über eine RPC-Schnittstelle bereit. [lightwalletd](https://github.com/zcash/lightwalletd) ist ein Beispiel für eine Anwendung, die auf einem vollständigen Knoten aufbaut, damit Entwickler mobilfreundliche, abgeschirmte Light-Wallets anbieten können, ohne direkt mit dem Knoten kommunizieren zu müssen. Referenz: [Das zcashd-Buch](https://zcash.github.io/zcash/).

## Warum du einen eigenen Knoten betreiben solltest

- **Netzwerkgesundheit.** Jeder Knoten unterstützt die Dezentralisierung, trägt dazu bei, feindliche Kontrolle zu verhindern, und hält das Netzwerk gegenüber bestimmten Störungen widerstandsfähig. DNS-Seeder stellen eine Liste zuverlässiger Knoten bereit, damit Transaktionen weitergeleitet werden können.
- **Unabhängige Überprüfung.** Du überprüfst jede Transaktion und jeden Block selbst. So vermeidest du einige Datenschutzrisiken, die entstehen, wenn du einen Drittanbieter mit der Überprüfung beauftragst.
- **Private Verbindungen.** Dein eigener Knoten kann sich über [Tor](https://zcash.github.io/zcash/user/tor.html) mit dem Netzwerk verbinden. Andere Nutzer können deinen Knoten dann über seine .onion-Adresse privat erreichen.
- **Mining.** Miner benötigen einen vollständigen Knoten für Mining-RPCs wie `getblocktemplate` und `getmininginfo`. Siehe [Mining-Leitfaden](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) oder die Forumseite der Community für [Zcash Miner](https://forum.zcashcommunity.com/c/mining/13).
- **Netzwerkdaten.** Beispiele für Plattformen: [Zcash Block-Explorer](https://mainnet.zcashexplorer.app) und [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). Du kannst ebenfalls helfen, indem du Tests ausführst, Verbesserungen vorschlägst und Messwerte bereitstellst.

## Häufige Fehler

- zcashd zu erstellen oder zu installieren und einen funktionierenden Knoten zu erwarten. zcashd wurde bei der Einstellungshöhe angehalten und startet nicht erneut.
- Einen Knoten zu betreiben und davon auszugehen, dass dein mobiles Wallet ihn jetzt verwendet. Ein Light-Wallet kommuniziert weiterhin mit dem Server, für den es konfiguriert wurde, bis du es auf deinen eigenen umstellst. Siehe [Light-Wallet-Knoten](/zcash-tech/lightwallet-nodes).
- Nur `zebrad` zu betreiben und zu erwarten, dass sich Light-Wallets verbinden können. Neben dem Knoten wird ein Indexer benötigt, entweder lightwalletd oder [Zaino](/zcash-tech/zaino).
- Wallet-RPCs auf dem Knoten zu suchen. Schlüssel und Kontostände wurden zu Zallet verlagert.

## Verwandte Seiten

- [Zebra Vollständiger Knoten](/zcash-tech/zebra-full-node) – den empfohlenen Knoten installieren, konfigurieren und ausführen
- [Zakura Knoten](/zcash-tech/zakura-node) – die zweite Knotenimplementierung, geforkt von Zebra
- [Light-Wallet-Knoten](/zcash-tech/lightwallet-nodes) – die Server, die von Light-Wallets abgefragt werden
- [Zaino](/zcash-tech/zaino) – der Rust-Indexer für Light-Wallets
- [Zinder](/zcash-tech/zinder) – der Alpha-Indexer von Zcash Foundation für Zebra und Zakura
- [Zcash-Dienste unter NixOS ausführen](/guides/zcash-nixos) – Zebra, Zakura und die Indexer als isolierte NixOS-Dienste mit zcash.nix
- [Zcash Wallet-Synchronisierung](/zcash-tech/zcash-wallet-syncing) – warum die Synchronisierung so funktioniert

## Weiterführende Informationen

- [Support-Dokumentation](https://zcash.readthedocs.io/en/latest/)
- [Discord-Server](https://discord.gg/zcash) oder melde dich über [X](https://X.com/ZecHub)
