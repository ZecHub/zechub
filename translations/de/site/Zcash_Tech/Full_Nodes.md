<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Vollständige Knoten

## Kurzfassung

- Ein vollständiger Knoten speichert eine vollständige Kopie der Zcash-Blockchain und prüft jeden neuen Block und jede Transaktion anhand der Konsensregeln.
- Zebra (`zebrad`) ist die Version, die du heute installieren solltest. Zakura ist eine zweite Implementierung, die von Zebra geforkt wurde.
- zcashd wird nicht mehr unterstützt. Der automatische Support-Stopp wurde am 18. Juli 2026 bei Blockhöhe 3417100 erreicht, und diese Knoten starten nicht mehr.
- Knoten und Wallet sind jetzt getrennte Programme. [Zallet](https://github.com/zcash/zallet) läuft mit einem Knoten und verwaltet die Schlüssel.
- Wenn du einen eigenen Knoten betreibst, kannst du unabhängig prüfen und musst keinem fremden Server vertrauen.


## Versionen und Netzwerk-Upgrades

Installiere immer die **neueste Version** von der Release-Seite des Projekts: GitHub. Zebra- und Zakura-Versionen werden im Mainnet ab einer fest eingebauten Blockhöhe nicht mehr ausgeführt (oft nur wenige Wochen nach der Veröffentlichung). Eine Versionsnummer aus einer Anleitung ist daher schnell veraltet.

- [Zebra-Versionen](https://github.com/ZcashFoundation/zebra/releases)
- [Zakura-Versionen](https://github.com/zakura-core/zakura/releases)

> **Upgrade auf NU8**  
> NU8 wird im Mainnet bei Block **3,685,000** aktiviert (etwa um 03:22 UTC am 17. Dezember 2026).  
> - Zebra 8.0.0 und spätere Versionen unterstützen es. Mainnet-Knoten müssen eine Version ausführen, die NU8 unterstützt, um der Konsens-Blockchain nach dieser Höhe zu folgen.  
> - Zakura 1.10.0 und spätere Versionen unterstützen es.  
>  
> NU8 führt V7-Transaktionen und transparente Zahlungen nach dem Quantenzeitalter ein (Bonsai-Signaturen). Guthaben, das sich bereits im Sapling befindet, kann weiterhin ausgegeben werden, aber es kann kein neuer Wert mehr in den Sapling-Pool gelangen.  
>  
> **Datenbank (Zebra):** Zebra 8.0.0 stellt die Zustandsdatenbank beim ersten Start vom Format v29 auf v30 um (eine erneute Synchronisierung ist nicht erforderlich). Die Umstellung ist einseitig – frühere Versionen können v30 nicht lesen. Sichere `state/v29` (außerhalb des Cache-Verzeichnisses), bevor du das Upgrade durchführst. Ein direktes Upgrade von Zebra 6.x erfordert eine vollständige erneute Synchronisierung.  
>  
> Die aktuellen Versionen und etwaige spätere Support-Enddaten findest du auf den oben verlinkten Release-Seiten.

## Erklärung

Ein vollständiger Knoten ist eine Software, die eine vollständige Kopie der Blockchain einer Kryptowährung ausführt und dir Zugriff auf die Funktionen des Protokolls gibt.

Er enthält eine vollständige Aufzeichnung aller Transaktionen seit dem Genesis-Block und kann deshalb die Gültigkeit neuer Transaktionen und Blöcke prüfen, die der Blockchain hinzugefügt werden.

## Knoten-Implementierungen

### Zebra

Zebra ist eine unabhängige, produktionsreife Implementierung eines vollständigen Knotens für das Zcash-Protokoll. Sie wurde von Zcash Foundation entwickelt und ist in Rust geschrieben. Da zcashd nicht mehr unterstützt wird, ist Zebra (`zebrad`) der empfohlene vollständige Knoten für neue Bereitstellungen.

Zebra validiert Blöcke und Transaktionen, nimmt am Peer-to-Peer-Netzwerk teil und stellt Anwendungen eine RPC-Schnittstelle bereit. Das Wallet ist eine separate Komponente: [Zallet](https://github.com/zcash/zallet) läuft mit einem Zebra-Knoten und verwaltet Schlüssel und Kontostände. Damit wird zcashd abgelöst, das Knoten und Wallet in einem einzigen Prozess vereinte.

Um Shielded-Light-Wallets zu bedienen, läuft neben dem Knoten ein Indexer: entweder der etablierte [lightwalletd](https://github.com/zcash/lightwalletd) oder der neuere [Zaino](/zcash-tech/zaino).

[GitHub](https://github.com/ZcashFoundation/zebra/)  
[Das Zebra-Buch](https://zebra.zfnd.org)  
[Zebra Vollständiger Knoten](/zcash-tech/zebra-full-node) — Installationsschritte, Konfiguration und Hardwareanforderungen

### Zakura

Zakura ist ein zweiter konsenskompatibler vollständiger Knoten, der von Zebra geforkt wurde und von Valar Group gemeinsam mit Project Tachyon entwickelt wird. Er folgt denselben Protokollregeln und bietet schnellere Synchronisierung, Block-Pruning und eine zcashd-RPC-Kompatibilitätsschicht. Siehe [Zakura-Knoten](/zcash-tech/zakura-node).

### zcashd (eingestellt)

> **Hinweis:** zcashd wird nicht mehr unterstützt. Die Electric Coin Company [kündigte die Einstellung an](https://z.cash/support/zcashd-deprecation/), und der automatische Support-Stopp wurde am 18. Juli 2026 bei Blockhöhe 3417100 erreicht. Jeder unveränderte zcashd-Knoten der Version 6.20.0 fuhr bei dieser Höhe herunter und lässt sich nicht mehr starten. Die Software unterstützt NU6.3 nicht. Verwende Zebra. Wenn du ein zcashd-`wallet.dat` hast, folge dem [Migrationsleitfaden: zcashd zu zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd war die ursprüngliche Implementierung eines vollständigen Knotens für Zcash, entwickelt und gepflegt von Electric Coin Company. Sie kann im Mainnet nicht mehr verwendet werden.

[Das zcashd-Buch](https://zcash.github.io/zcash/) (historisch)  
[RPC-Dokumentation](https://zcash.github.io/rpc/) (historisch)

## Praktische Auswirkungen

### Das Netzwerk

Wenn du einen vollständigen Knoten betreibst, stärkst du das Zcash-Netzwerk, indem du seine Dezentralisierung unterstützt. Das erschwert feindliche Kontrolle und macht das Netzwerk widerstandsfähiger gegen bestimmte Störungen.

DNS-Seeder stellen eine Liste anderer zuverlässiger Knoten bereit. Die Seeder von Zcash Foundation betreiben [Zeeder](https://github.com/ZcashFoundation/zeeder), einen in Rust geschriebenen DNS-Seeder, der den auf CoreDNS basierenden dnsseeder ersetzt hat. Die Images werden als `zfnd/zeeder` veröffentlicht; der ältere Name `zfnd/dnsseeder` wird ausgemustert.

### Netzwerkstatistiken

Beispiele für Plattformen, die Zugriff auf Netzwerkdaten von Zcash bieten:

- [ZecHub-Dashboard](https://zechub.wiki/dashboard)
- [ZecHub-Chain-Statistiken](https://zechub.wiki/chain-stats)
- [ZEC Stats](https://zecstats.com/)
- [Coin Metrics-Netzwerkdaten](https://docs.coinmetrics.io/network-data/network-data-overview)

Du kannst auch mitwirken, indem du Tests ausführst, Verbesserungen vorschlägst oder Messwerte bereitstellst.

### Mining

Miner benötigen einen vollständigen Knoten, um auf Mining-bezogene RPCs wie `getblocktemplate` und `getmininginfo` zuzugreifen.

Lies [den Mining-Leitfaden](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) oder beteilige dich im Forenbereich [Zcash-Miner](https://forum.zcashcommunity.com/c/mining/13).

### Datenschutz

Mit einem vollständigen Knoten kannst du alle Transaktionen und Blöcke im Zcash-Netzwerk unabhängig prüfen und einige Datenschutzrisiken vermeiden, die mit Diensten Dritter verbunden sind.

Du kannst dich auch über [Tor](https://zcash.github.io/zcash/user/tor.html) mit dem Netzwerk verbinden. So können andere Nutzer deinen Knoten unter seiner `.onion`-Adresse erreichen.

## Häufige Fehler

- zcashd nach veralteten Anweisungen zu erstellen und einen funktionierenden Knoten zu erwarten. Diese Binärdateien halten bei der Einstellungshöhe an.
- Einen Knoten zu betreiben und anzunehmen, dass dein mobiles Wallet ihn jetzt verwendet. Ein Light-Wallet kommuniziert weiterhin mit dem Server, für den es konfiguriert ist, bis du es auf deinen eigenen verweist. Siehe [Lightwallet-Knoten](/zcash-tech/lightwallet-nodes).
- Nur `zebrad` auszuführen und zu erwarten, dass sich Light-Wallets verbinden können. Neben dem Knoten wird ein Indexer benötigt: entweder lightwalletd oder [Zaino](/zcash-tech/zaino).
- Wallet-RPCs auf dem Knoten zu suchen. Schlüssel und Kontostände werden jetzt von Zallet verwaltet.

## Verwandte Anleitungen

**Einrichtung und Varianten**
- [Zebra Vollständiger Knoten](/zcash-tech/zebra-full-node) — den empfohlenen Knoten installieren, konfigurieren und ausführen
- [Einen vollständigen Knoten auf einem Raspberry Pi 4 ausführen (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Abgesicherter Zebra-Knoten](/guides/hardened-zebrad) — systemd-Sandboxing
- [Z3-Stack](/zcash-tech/z3-stack) — gebündeltes Zebra + Zallet (+ optional Zaino)
- [Zcash-Dienste auf NixOS ausführen](/guides/zcash-nixos)
- [Zakura-Knoten](/zcash-tech/zakura-node)

**Migration und Betrieb**
- [Migrationsleitfaden: zcashd zu zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Praktischer Leitfaden: Zcash-Knoten-RPC und Blockchain-Indizierung](/guides/zcash-node-rpc-and-indexing)
- [Zcash Stack](/guides/zcash-stack) — Kubernetes- / Docker-Compose-Bereitstellungen

**Verwandte Komponenten**
- [Lightwallet-Knoten](/zcash-tech/lightwallet-nodes)
- [Zaino](/zcash-tech/zaino)
- [Zinder](/zcash-tech/zinder)
- [Zallet](/zcash-tech/zallet)
- [Zcash Wallet-Synchronisierung](/zcash-tech/zcash-wallet-syncing)
- [Zcash Mining-Leitfaden](/using-zcash/zcash-mining-guide)

## Weitere Informationen

- [Support-Dokumentation](https://zcash.readthedocs.io/en/latest/)
- [Discord-Server](https://discord.gg/zcash)
- [X](https://x.com/ZecHub)
