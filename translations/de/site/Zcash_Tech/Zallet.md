<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Zallet

Zallet ist eine Full-Node-Zcash-Wallet, die in Rust geschrieben ist. Sie ersetzt die Wallet, die früher in `zcashd` eingebettet war. Nachdem `zcashd` am 18. Juli 2026 bei Blockhöhe 3417100 mit dem Ende des Supports eingestellt wurde, wurden Konsens- und Wallet-Aufgaben aufgeteilt: **Zebra** oder **Zakura** validieren die Chain, und **Zallet** verwahrt Schlüssel, durchsucht Notes und stellt die Wallet-JSON-RPC-Schnittstelle bereit.

Zallet befindet sich derzeit in der **Beta**. Sie wurde noch nicht vollständig geprüft. Bei inkompatiblen Änderungen muss die Wallet möglicherweise gelöscht und neu erstellt werden. Verwende sie nicht zur Verwahrung großer Beträge von ZEC im Produktivbetrieb, ohne die Sicherheitswarnungen im [The Zallet Book](https://zcash.github.io/zallet/) zu lesen.

---

## Kurzfassung

- Zallet ist eine **RPC-Wallet für vollständige Knoten**, keine mobile Light-Wallet und kein Konsens-Knoten.
- Sie ersetzt den Wallet-Teil von `zcashd`. Der Knoten-Teil ist [Zebra](/zcash-tech/zebra-full-node) oder [Zakura](/zcash-tech/zakura-node).
- Geschrieben in **Rust**, doppelt lizenziert unter MIT / Apache-2.0 und gepflegt in [zcash/zallet](https://github.com/zcash/zallet).
- Neueste veröffentlichte Version: **v0.1.0-beta.4** (2. November 2026). Sie folgt auf [NU7](NU7.md) und benötigt `zebrad` **7.0.0 oder höher**.
- Liest Chain-Daten über ein Backend, **zebra**: `ReadStateService` gegen das Zustandsverzeichnis eines `zebrad` auf demselben Host sowie über die JSON-RPC von Zebra. Das Zaino-Backend wurde in v0.1.0-beta.4 entfernt.
- Stellt eine **mit zcashd kompatible JSON-RPC**-Teilmenge bereit. Einige Methoden wurden geändert, andere bewusst ausgelassen.
- Schlüsselmaterial ist stets mit **age** verschlüsselt. Transaktionsverlauf, Adressen und Viewing Keys liegen in `wallet.db` im Klartext vor.
- Enthält zwei Binärdateien in einem signierten Archiv: `zallet` (Starter) und `zallet-zebra`. Zum Synchronisieren einer Wallet ist **nur Linux** geeignet: Auf macOS oder Windows läuft derzeit kein Chain-Backend.
- `zallet backup` (neu in beta.4) erstellt einen konsistenten Schnappschuss einer laufenden oder angehaltenen Wallet.
- Offizielle Dokumentation: [The Zallet Book](https://zcash.github.io/zallet/).

---

## Warum es Zallet gibt

`zcashd` bündelte einen vom Bitcoin Core abgeleiteten Konsens-Knoten und eine Wallet in einem Prozess. Dieses Design gibt es nicht mehr.

| Aufgabe | Früherer Stack | Aktueller Stack |
|------|-----------|---------------|
| Konsens / P2P | `zcashd` | Zebra (`zebrad`) oder Zakura |
| Wallet / Schlüssel / Guthaben | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Light-Client-Indexer | `lightwalletd` | Zaino oder `lightwalletd` |

Wenn die Wallet vom Knoten getrennt wird, bedeutet das:

- Die Knoten-Software kann ausgetauscht werden (Zebra oder Zakura), ohne Schlüssel zu verschieben.
- Wallet-Scan und Ausgabeberechtigung liegen in einem Prozess, der separat abgesichert werden kann.
- Die RPC-Semantik kann sich in Richtung ZIP-32-Konten, Unified Addresses und PCZTs weiterentwickeln, statt bei den Eigenheiten von `zcashd` stehenzubleiben.

Zallet ist die Wallet für Betreiber, die zuvor `zcashd` als Hot Wallet, Exchange-Backend, Faucet oder Wallet für Mining-Auszahlungen betrieben haben.

---

## Status

Zallet befindet sich in der **Beta**. Zallet v0.1.0-beta.2 (28. Juli 2026) ist im Wallet-Tracker des [Zcash Community Forum](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557) als mit Ironwood kompatibel aufgeführt. Weder dieser Tracker noch das Zallet Book erwähnen NU7.

Was das in der Praxis bedeutet:

- In jeder Beta kann es inkompatible Änderungen geben. Möglicherweise musst du das Datenverzeichnis löschen und von vorn beginnen.
- Nicht alle `zcashd`-Wallet-RPCs wurden portiert.
- Die Semantik einiger portierter Methoden unterscheidet sich von `zcashd`. Integrationen müssen die Seite [altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html) lesen.
- Die Crates sind in Entwicklung und wurden noch nicht vollständig geprüft.
- Zallet ist **keine** Rust-Bibliothek. Wenn du davon als Bibliothek abhängig bist, gibt es keine Garantien.

Feedback kannst du über [GitHub issues](https://github.com/zcash/zallet/issues/new) oder den Kanal `#wallet-dev` im [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) geben.

Eine spätere stabile Phase ist geplant, sobald die vorgesehene RPC-Oberfläche verfügbar ist. Aufrufer sollen dann auf die Methoden von Zallet umsteigen, einschließlich der dokumentierten semantischen Unterschiede.

---

## Architektur

Zallet ist auf mehrere Cargo-Workspaces aufgeteilt, damit jedes Chain-Backend seinen eigenen Abhängigkeitsgraphen verwalten kann. Seit v0.1.0-beta.4 wird nur noch das zebra-Backend ausgeliefert.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Beide Binärdateien öffnen dieselbe `wallet.db`. Bis einschließlich v0.1.0-beta.3 gab es außerdem ein `zallet-zaino`-Backend. Wenn deine `zallet.toml` `backend = "zaino"` enthält, ändere den Wert in `backend = "zebra"`. Die Wallet-Datenbank muss nicht migriert werden; der alte Ordner `zaino` im Datenverzeichnis kann gelöscht werden.

Das zebra-Backend liest die Zustandsdatenbank von `zebrad` direkt. Es benötigt daher ein `zebrad`, das mit dem Feature `indexer` erstellt wurde, sowie dessen Zustandsverzeichnis **auf demselben Host**. Eine unterstützte Konfiguration, bei der ein Zallet in einem Container über das Netzwerk mit einem `zebrad` in einem anderen Container kommuniziert, gibt es erst, wenn ein reines Netzwerk-Backend verfügbar ist ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Typische Bereitstellung:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet ist eine **Wallet für vollständige Knoten**: Sie setzt einen lokalen validierenden Knoten voraus. Sie ist kein Light-Client. Informationen zu Light-Wallets und Servern für kompakte Blöcke findest du unter [Zaino](/zcash-tech/zaino) und [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

Der Compose-Stack Zcash Foundation’s [Z3](https://github.com/ZcashFoundation/z3) führt Zebra und Zallet gemeinsam aus, optional auch ein eigenständiges Zaino für externe Light-Clients. Die festgelegten Images stammen aus der Zeit vor NU7 und Zallet beta.4. Lies vor der Verwendung [Z3 Stack](Z3_Stack.md).

---

## Konten, Adressen und Schlüssel

Zallet basiert auf ZIP-32-Konten und nicht auf dem einzigen impliziten Konto von `zcashd`.

- Eine Wallet kann **mehrere BIP-39-Mnemonics** enthalten. Jede Mnemonic ist eine unabhängige Ausgabewurzel und wird durch einen **Seed-Fingerabdruck** identifiziert (`zip32seedfp1…`).
- **Konten** werden aus einem Seed mit einem ZIP-32-Kontoindex abgeleitet. Innerhalb einer Zallet-Instanz haben sie außerdem eine lokale **UUID**. Die portable Identität eines Kontos ist `(seedfp, account index)`.
- Adressen sind **ZIP-316-Unified-Adressen**, die mit `z_getaddressforaccount` erzeugt werden. Ein Konto kann viele diversifizierte Adressen haben; Shielded-Receiver lassen sich on-chain nicht miteinander verknüpfen.
- Importierte Ausgabeschlüssel (`z_importkey`) und Watch-only-Adressen (`z_importaddress`) werden zu UUID-Konten, die keiner Mnemonic zugeordnet sind.
- Viewing Keys können exportiert und importiert werden (`z_exportviewingkey`, `z_importviewingkey`), darunter Unified Full Viewing Keys und Incoming Viewing Keys.

`getnewaddress` ist nicht implementiert. Verwende `z_getnewaccount` und `z_getaddressforaccount`.

Wenn `keystore.require_backup` aktiviert ist (die migrierte Form von `walletrequirebackup` aus `zcashd`), verweigert Zallet das Ableiten neuer Ausgabeberechtigung aus einer Mnemonic, deren Sicherung noch nicht bestätigt wurde.

---

## Verschlüsselung und Sicherungen

Schlüsselmaterial ist **immer** verschlüsselt. Es gibt keinen unverschlüsselten Modus und keine `encryptwallet`-RPC – diese Methode `zcashd` wurde nie vollständig unterstützt.

- Bei der Einrichtung wird eine **age**-Identität erstellt. Der Standardpfad ist `{datadir}/encryption-identity.txt`.
- Mnemonics und importierte Ausgabeschlüssel werden als age-Chiffretexte in `wallet.db` gespeichert.
- Der Rest der Datenbank ist **nicht** verschlüsselt. Verlauf, Adressen und Viewing Keys sind lesbar, wenn jemand Zugriff auf die Datei erhält.
- Die Identität kann mit einer Passphrase geschützt werden (`generate-encryption-identity -p`). Entsperre sie mit der `walletpassphrase`-RPC und sperre sie mit `walletlock`.
- Geht die Identitätsdatei oder ihre Passphrase verloren, lassen sich die Ausgabeschlüssel nicht wiederherstellen. Sichere die Identität und jede Mnemonic; sichere außerdem separat und verschlüsselt jede `wallet.db`-Kopie, die du aufbewahrst.

`wallet.db` während des Betriebs von Zallet manuell zu kopieren, ist keine sichere Sicherungsmethode: SQLite kann dabei beschädigt werden. Seit v0.1.0-beta.4 kannst du den Befehl [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md) verwenden:

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Er erstellt einen transaktionskonsistenten, auf Integrität geprüften Schnappschuss einer laufenden oder angehaltenen Wallet. Bei Angabe eines Verzeichnisses erhält die Datei den Namen `zallet-wallet-backup-<UTC time>.db`. Vorhandene Dateien werden niemals überschrieben. Wenn ständige Schreibvorgänge der Wallet, etwa während der ersten Synchronisierung, den Kopiervorgang wiederholt neu starten, bricht der Befehl nach zehn Minuten mit einer deutlichen Fehlermeldung ab. Versuche es später erneut oder halte zuerst die Wallet an. Die Sicherung enthält **nicht** die age-Identitätsdatei. Sichere diese einmal und bewahre sie getrennt von den Datenbanksicherungen auf, denn wer beides besitzt, kann die Schlüssel entschlüsseln.

---

## JSON-RPC

Zallet implementiert eine Teilmenge der `zcashd`-Wallet-RPCs über HTTP mit Basic-Authentifizierung. Binde den Dienst an die Loopback-Adresse. Für den Fernzugriff solltest du einen verschlüsselten Tunnel verwenden. `rpc.allow_insecure_remote_bind` ist verfügbar und unsicher.

Bemerkenswerte Unterschiede gegenüber `zcashd`:

- Die Guthabenfelder von `getwalletinfo` sind leer. Verwende `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Gebühren richten sich nach **ZIP 317**. Ein `settxfee` gibt es nicht.
- Die Erstellung von Ausgaben wird auf **PCZTs** (teilweise erstellte Zcash-Transaktionen, ZIP 374) umgestellt. Die PCZT-RPCs kamen in der Beta-Reihe hinzu.
- Eine globale **Synchronisierungssperre** blockiert Guthaben- und Ausgabe-RPCs, während die Wallet aufholt oder sich von einer Reorganisation erholt (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Bewusst ausgelassene Methoden sind unter anderem `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` und `encryptwallet`. Ersatzmethoden sind im [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) aufgeführt.

---

## Anforderungen und bekannte Probleme

Laut der Buchseite [Zebra zu Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Achte auf zusammenpassende Versionen.** Zallet 0.1.0-beta.3 liest das Datenbankformat 28, das von Zebra 6.x geschrieben wird. Zebra 7.0.0 schreibt Format 29. Daher kann das `zebra`-Backend von beta.3 dessen Zustand nicht lesen (laut Aktualisierungsanleitung für Zebra ist das `zaino`-Backend nicht betroffen). NU7 benötigt Zebra 7.0.0 oder höher. Prüfe daher vor einem Upgrade in den Versionshinweisen zu Zallet, welche Zebra-Version unterstützt wird.
- **Gleicher Rechner.** Zallet liest das Cache-Verzeichnis von zebrad direkt und muss daher auf demselben Rechner wie zebrad laufen. Ein entferntes Backend ist bisher nur ein Vorschlag ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Indexer-Build.** zebrad muss mit dem Feature `indexer` erstellt werden. Die Release-Binärdateien und veröffentlichten Docker-Images enthalten es nicht. Ohne dieses Feature startet Zallet, liest aber einen leeren Index für Ausgabetransaktionen.
- **Indexer nicht öffentlich zugänglich machen.** Der gRPC-Dienst des Indexers hat keine Authentifizierung. Binde ihn an die Loopback-Adresse (das Buch verwendet 127.0.0.1:8230; die JSON-RPC läuft auf 127.0.0.1:8232).
- **Backends.** Laut Buch ist Zebra ab der Version nach beta.3 das einzige Chain-Backend von Zallet. Das weiter unten beschriebene Zaino-Backend gilt für beta.3 und frühere Versionen.

---

## Erste Schritte

Offizielle Installationswege (Debian-Pakete, Docker, Release-Binärdateien) findest du in der [installation guide](https://zcash.github.io/zallet/guide/installation/index.html). Release-Archive tragen den Namen `zallet-v<version>-linux-<amd64|arm64>.tar.gz` und enthalten `zallet` und `zallet-zebra`. Docker-Images werden als `zodlinc/zallet` veröffentlicht.

Minimaler Ablauf zum Erstellen einer neuen Wallet:

```bash
# data directory; default is $HOME/.zallet
zallet -d /path/to/zallet/datadir example-config > /path/to/zallet/datadir/zallet.toml
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

Richte `[indexer]` mit `validator_address` auf den lokalen JSON-RPC-Endpunkt von `zebrad` aus. Diese Angabe ist erforderlich und verweist nicht standardmäßig auf localhost. Das zebra-Backend benötigt außerdem `[indexer.read_state_service]` und ein `zebrad` ab Version 7.0.0, erstellt mit dem Feature `indexer`. Dessen Zustandsverzeichnis muss sich auf demselben Host befinden, damit Zallet den Chain-Zustand direkt lesen kann. `indexer.db_path` konfigurierte nur das entfernte Zaino-Backend. Diese Einstellung wird jetzt mit einer Warnung ignoriert.

Reproduzierbare Images lassen sich mit [StageX](https://codeberg.org/stagex/stagex/) erstellen (Docker 25+, Containerd-Image-Store, GNU Make).

---

## Migration von zcashd

Behalte das alte `zcashd`-Datenverzeichnis, bis du die Guthaben bestätigt und eine Wiederherstellung erfolgreich getestet hast.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` ist nur in Builds mit dem Feature `zcashd-import` enthalten. Zum Lesen von `wallet.dat` benötigst du `db_dump` aus **Berkeley DB 6.2**, der von `zcashd` verwendeten Version.

Schrittweise Hinweise für Betreiber: [Migration Guide: zcashd nach Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Wie Zallet mit anderer Software zusammenhängt

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Was es ist | RPC-Wallet für vollständige Knoten | Wallet-Server mit Fokus auf Shielded-Funktionen | Wallets für Endnutzer | Konsens-Knoten | Indexer / Ersatz für lightwalletd |
| Ersetzt | Wallet von `zcashd` | Kein direkter `zcashd`-Ersatz | Mobile-/Desktop-Apps | `zcashd`-Knoten | `lightwalletd` |
| Benötigt einen lokalen Knoten | Ja | Ja (standardmäßig Zebra) | Nein (Light-Client) | Ist selbst der Knoten | Ja |
| Kompatibilität mit der zcashd-RPC | Als Kompatibilitätspfad vorgesehen | Nur eine kleine, gezielt ausgewählte Teilmenge | Nicht zutreffend | Teilweise / Kompatibilitätsmodus für Zakura | Andere API |
| Verwahrungsmodell | Betreiber verwaltet Schlüssel in `wallet.db` | Server mit Seed-Wiederherstellung | Schlüssel auf dem Gerät des Nutzers | Keine Wallet | Keine Schlüssel |

Zallet und **zecd** können beide vor Zebra eingesetzt werden. Wähle Zallet, wenn du die Wallet-Oberfläche von `z_*` und einen Migrationspfad von `wallet.dat` brauchst. Wähle zecd, wenn du einen Server mit Fokus auf Shielded-Funktionen möchtest, der ausdrücklich kein `zcashd`-Ersatz ist.

Unter [zallet.io](https://www.zallet.io/) gibt es ein separates Verbraucherprodukt, das denselben Namen verwendet. Diese App ist nicht dieses Projekt.

---

## Verwandte Seiten

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura und der eingestellte `zcashd`-Knoten
- [Zebra Full Node](/zcash-tech/zebra-full-node) — der Knoten, aus dessen Daten Zallet’s Standard-Backend liest
- [Zakura Node](/zcash-tech/zakura-node) — alternativer validierender Knoten
- [Zaino](/zcash-tech/zaino) — Indexer und Light-Client-Server (seit beta.4 kein Zallet-Backend mehr)
- [Z3 Stack](Z3_Stack.md) — Compose-Stack mit Zebra und Zallet
- [zecd](/zcash-tech/zecd) — ein weiteres Design für Wallet-Server auf librustzcash
- [Zcash](/zcash-tech/zcash-wallet-syncing) — so scannen Shielded-Wallets die Chain
- [Viewing Keys](/zcash-tech/viewing-keys)

## Ressourcen

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet auf GitHub](https://github.com/zcash/zallet)
- [Releases](https://github.com/zcash/zallet/releases) · [Änderungsprotokoll für v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Geänderte Semantik der JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub Migrationsanleitung](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry-Pi-Anleitung (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Compose-Stack mit Zebra und Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
