<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Zallet

Zallet ist eine Zcash-Wallet mit vollständigem Knoten, geschrieben in Rust. Sie ersetzt die Wallet, die früher in `zcashd` eingebettet war. Nachdem `zcashd` am 18. Juli 2026 bei Blockhöhe 3417100 mit dem Ende des Supports angehalten wurde, wurden Konsens- und Wallet-Aufgaben getrennt: **Zebra** oder **Zakura** validieren die Chain, und **Zallet** verwaltet Schlüssel, scannt Notes und stellt die Wallet-JSON-RPC-Schnittstelle bereit.

Zallet befindet sich derzeit in der **Beta**. Sie wurde noch nicht vollständig überprüft. Inkompatible Änderungen können das Löschen und Neuerstellen der Wallet erforderlich machen. Verwende sie nicht zur produktiven Verwahrung großer Mengen ZEC, ohne zuvor die Sicherheitswarnungen im [The Zallet Book](https://zcash.github.io/zallet/) gelesen zu haben.

---

## Kurzfassung

- Zallet ist eine **RPC-Wallet mit vollständigem Knoten**, keine mobile Light-Wallet und kein Konsensknoten.
- Sie ersetzt die Wallet-Hälfte von `zcashd`. Die Knoten-Hälfte ist [Zebra](/zcash-tech/zebra-full-node) oder [Zakura](/zcash-tech/zakura-node).
- Geschrieben in **Rust**, dual lizenziert unter MIT / Apache-2.0, gepflegt in [zcash/zallet](https://github.com/zcash/zallet).
- Neueste veröffentlichte Version: **v0.1.0-beta.4** (2. November 2026). Sie folgt auf [NU7](NU7.md) und benötigt `zebrad` **7.0.0 oder höher**.
- Liest Chain-Daten über ein Backend, **zebra**: `ReadStateService` auf das Statusverzeichnis eines `zebrad` auf demselben Host sowie auf die JSON-RPC-Schnittstelle von Zebra. Das Backend Zaino wurde in v0.1.0-beta.4 entfernt.
- Stellt eine Teilmenge der **zcashd-kompatiblen JSON-RPC** bereit. Einige Methoden wurden geändert, andere absichtlich weggelassen.
- Schlüsselmaterial ist immer mit **age** verschlüsselt. Transaktionsverlauf, Adressen und Viewing Keys liegen in `wallet.db` unverschlüsselt vor.
- Enthält zwei Binärdateien in einem signierten Archiv: `zallet` (Starter) und `zallet-zebra`. Zum Synchronisieren einer Wallet ist **nur Linux** verfügbar: Auf macOS oder Windows läuft bisher kein Chain-Backend.
- `zallet backup` (neu in beta.4) erstellt einen konsistenten Snapshot einer laufenden oder angehaltenen Wallet.
- Offizielle Dokumentation: [The Zallet Book](https://zcash.github.io/zallet/).

---

## Warum es Zallet gibt

`zcashd` bündelte einen von Bitcoin Core abgeleiteten Konsensknoten und eine Wallet in einem Prozess. Dieses Design gibt es nicht mehr.

| Rolle | Alter Stack | Aktueller Stack |
|------|-----------|---------------|
| Konsens / P2P | `zcashd` | Zebra (`zebrad`) oder Zakura |
| Wallet / Schlüssel / Guthaben | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Light-Client-Indexer | `lightwalletd` | Zaino oder `lightwalletd` |

Wenn die Wallet vom Knoten getrennt wird, bedeutet das:

- Die Knotensoftware kann ausgetauscht werden (Zebra oder Zakura), ohne Schlüssel zu verschieben.
- Wallet-Scan und Ausgabeberechtigung laufen in einem Prozess, der separat abgesichert werden kann.
- Die RPC-Semantik kann sich in Richtung ZIP-32-Konten, Unified Addresses und PCZTs weiterentwickeln, statt bei den Eigenheiten von `zcashd` eingefroren zu bleiben.

Zallet ist die Wallet für Betreiber, die zuvor `zcashd` als Hot Wallet, Exchange-Backend, Faucet oder Wallet für Mining-Auszahlungen betrieben haben.

---

## Status

Zallet befindet sich in der **Beta**.

Das bedeutet in der Praxis:

- In jeder Beta-Version können inkompatible Änderungen hinzukommen. Möglicherweise musst du das Datenverzeichnis löschen und von vorn beginnen.
- Noch nicht alle Wallet-RPCs von `zcashd` wurden portiert.
- Die Semantik einiger portierter Methoden unterscheidet sich von `zcashd`. Integrationen müssen die Seite zu [geänderter Semantik](https://zcash.github.io/zallet/zcashd/json_rpc.html) lesen.
- Die Crates befinden sich in Entwicklung und wurden noch nicht vollständig überprüft.
- Zallet ist **keine** Rust-Bibliothek. Wenn du davon als Bibliothek abhängig bist, gibt es keine Garantien.

Feedback kannst du über [GitHub issues](https://github.com/zcash/zallet/issues/new) oder den Kanal `#wallet-dev` im Bereich [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) geben.

Eine spätere stabile Phase ist geplant, sobald die vorgesehene RPC-Schnittstelle verfügbar ist. Aufrufende Anwendungen müssen dann auf die Methoden von Zallet umsteigen, einschließlich der dokumentierten semantischen Unterschiede.

---

## Architektur

Zallet ist auf mehrere Cargo-Workspaces verteilt, damit jedes Chain-Backend seinen eigenen Abhängigkeitsgraphen verfolgen kann. Seit v0.1.0-beta.4 wird nur noch das zebra-Backend mitgeliefert.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Beide Binärdateien öffnen dieselbe `wallet.db`. Bis v0.1.0-beta.3 gab es außerdem ein `zallet-zaino`-Backend. Wenn in deiner `zallet.toml` `backend = "zaino"` steht, ändere es zu `backend = "zebra"`. Für die Wallet-Datenbank ist keine Migration erforderlich; der alte Ordner `zaino` im Datenverzeichnis kann gelöscht werden.

Das zebra-Backend liest die Statusdatenbank von `zebrad` direkt aus. Daher muss ein mit dem Feature `indexer` erstelltes `zebrad` samt Statusverzeichnis **auf demselben Host** laufen. Eine unterstützte Konfiguration, bei der ein Zallet in einem Container über das Netzwerk mit einem `zebrad` in einem anderen Container kommuniziert, gibt es erst, wenn ein reines Netzwerk-Backend verfügbar ist ([zallet#900](https://github.com/zcash/zallet/pull/900)).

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

Zallet ist eine **Wallet mit vollständigem Knoten**: Sie benötigt einen lokalen validierenden Knoten. Sie ist kein Light Client. Informationen zu Light-Wallets und Compact-Block-Servern findest du unter [Zaino](/zcash-tech/zaino) und [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

Der Compose-Stack [Z3](https://github.com/ZcashFoundation/z3) von Zcash Foundation führt Zebra und Zallet gemeinsam aus, optional ergänzt um ein eigenständiges Zaino für externe Light Clients. Die festgelegten Images stammen aus der Zeit vor NU7 und Zallet beta.4: Lies vor der Verwendung [Z3 Stack](Z3_Stack.md).

---

## Konten, Adressen und Schlüssel

Zallet basiert auf Konten nach ZIP 32 statt auf dem einzigen impliziten Konto von `zcashd`.

- Eine Wallet kann **mehrere BIP-39-Mnemonics** enthalten. Jede Mnemonic ist eine unabhängige Ausgabewurzel, die anhand eines **Seed-Fingerabdrucks** identifiziert wird (`zip32seedfp1…`).
- **Konten** werden aus einem Seed und einem ZIP-32-Kontenindex abgeleitet. Innerhalb einer Zallet-Instanz haben sie zusätzlich eine lokale **UUID**. Die portable Identität eines Kontos ist `(seedfp, account index)`.
- Adressen sind **ZIP 316 Unified Addresses**, die mit `z_getaddressforaccount` erzeugt werden. Ein Konto kann viele diversifizierte Adressen haben; Shielded-Empfänger sind on-chain nicht verknüpfbar.
- Importierte Ausgabeschlüssel (`z_importkey`) und Nur-Beobachten-Adressen (`z_importaddress`) werden zu UUID-Konten, die nicht von einer Mnemonic abgedeckt sind.
- Viewing Keys können exportiert und importiert werden (`z_exportviewingkey`, `z_importviewingkey`), darunter Unified Full Viewing Keys und Incoming Viewing Keys.

`getnewaddress` ist nicht implementiert. Verwende `z_getnewaccount` und `z_getaddressforaccount`.

Wenn `keystore.require_backup` aktiviert ist (die migrierte Form von `walletrequirebackup` aus `zcashd`), verweigert Zallet das Ableiten neuer Ausgabeberechtigungen aus einer Mnemonic, deren Backup noch nicht bestätigt wurde.

---

## Verschlüsselung und Backups

Schlüsselmaterial ist **immer** verschlüsselt. Es gibt keinen unverschlüsselten Modus und keine `encryptwallet`-RPC – diese Methode `zcashd` wurde nie vollständig unterstützt.

- Bei der Einrichtung wird eine **age**-Identität erstellt. Der Standardpfad lautet `{datadir}/encryption-identity.txt`.
- Mnemonics und importierte Ausgabeschlüssel werden als age-Chiffretexte in `wallet.db` gespeichert.
- Der Rest der Datenbank ist **nicht** verschlüsselt. Verlauf, Adressen und Viewing Keys sind lesbar, falls jemand die Datei erhält.
- Die Identität kann mit einer Passphrase geschützt werden (`generate-encryption-identity -p`). Entsperre sie mit der RPC `walletpassphrase` und sperre sie mit `walletlock`.
- Geht die Identitätsdatei oder ihre Passphrase verloren, lassen sich die Ausgabeschlüssel nicht wiederherstellen. Sichere die Identität und jede Mnemonic sowie separat alle (verschlüsselten) `wallet.db`-Kopien, die du aufbewahrst.

Das manuelle Kopieren von `wallet.db` während Zallet läuft, ist keine sichere Sicherung: SQLite kann beschädigt werden. Seit v0.1.0-beta.4 solltest du den Befehl [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md) verwenden:

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Er erstellt einen transaktionskonsistenten, auf Integrität geprüften Snapshot einer laufenden oder angehaltenen Wallet. Wenn du ein Verzeichnis angibst, erhält die Datei den Namen `zallet-wallet-backup-<UTC time>.db`; vorhandene Dateien werden niemals überschrieben. Falls ständige Schreibvorgänge der Wallet (etwa während der Erstsynchronisierung) den Kopiervorgang wiederholt zurücksetzen, bricht er nach zehn Minuten mit einer deutlichen Fehlermeldung ab. Versuche es später erneut oder halte die Wallet vorher an. Das Backup enthält **nicht** die age-Identitätsdatei. Sichere diese separat und bewahre sie getrennt von Datenbank-Backups auf, denn wer beides besitzt, kann die Schlüssel entschlüsseln.

---

## JSON-RPC

Zallet implementiert eine Teilmenge der Wallet-RPCs von `zcashd` über HTTP mit Basic-Authentifizierung. Binde die Schnittstelle an Loopback. Der Fernzugriff sollte über einen verschlüsselten Tunnel erfolgen. `rpc.allow_insecure_remote_bind` ist vorhanden und unsicher.

Beachtenswerte Unterschiede gegenüber `zcashd`:

- Die Guthabenfelder von `getwalletinfo` sind leer. Verwende `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Gebühren richten sich nach **ZIP 317**. Ein `settxfee` gibt es nicht.
- Die Erstellung von Ausgaben wird auf **PCZTs** (Partially Created Zcash Transactions, ZIP 374) umgestellt. Die RPCs PCZT kamen in der Beta-Reihe hinzu.
- Eine globale **Synchronisierungssperre** blockiert Guthaben- und Ausgaben-RPCs, während die Wallet aufholt oder sich von einer Reorganisation erholt (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Absichtlich ausgelassene Methoden sind unter anderem `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` und `encryptwallet`. Ersatzmethoden sind im [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) aufgeführt.

---

## Voraussetzungen und bekannte Probleme

Aus der Buchseite [Zebra zu Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Versionen aufeinander abstimmen.** Zallet 0.1.0-beta.4 folgt auf NU7; das Backend `zebra` benötigt zebrad 7.0.0 oder höher ([Versionshinweise](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4)). Frühere Betas (0.1.0-beta.3) lesen das Datenbankformat 28, das von Zebra 6.x geschrieben wird. Das Format 29, das Zebra 7.0.0 schreibt, können sie nicht lesen.
- **Gleicher Rechner.** Zallet liest das Cache-Verzeichnis von zebrad direkt aus und muss daher auf demselben Rechner wie zebrad laufen. Ein entferntes Backend ist bisher nur ein Vorschlag ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Indexer-Build.** zebrad muss mit dem Feature `indexer` erstellt werden. Release-Binärdateien und veröffentlichte Docker-Images enthalten es nicht. Ohne dieses Feature startet Zallet, liest aber einen leeren Index der Ausgabetransaktionen.
- **Indexer privat halten.** Der gRPC-Dienst des Indexers hat keine Authentifizierung. Binde ihn an Loopback (im Handbuch wird 127.0.0.1:8230 verwendet, mit JSON-RPC auf 127.0.0.1:8232).
- **Backends.** Seit 0.1.0-beta.4 ist Zebra das einzige Chain-Backend von Zallet. Das Zaino-Backend wurde entfernt.

---

## Erste Schritte

Offizielle Installationswege (Debian-Pakete, Docker, Release-Binärdateien) findest du in der [Installationsanleitung](https://zcash.github.io/zallet/guide/installation/index.html). Release-Archive heißen `zallet-v<version>-linux-<amd64|arm64>.tar.gz` und enthalten `zallet` und `zallet-zebra`. Docker-Images werden unter `zodlinc/zallet` veröffentlicht.

Minimaler Ablauf für eine neue Wallet:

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

Richte `[indexer]` mit `validator_address` auf den lokalen JSON-RPC-Endpunkt von `zebrad` aus. Diese Angabe ist erforderlich; standardmäßig wird nicht localhost verwendet. Das zebra-Backend benötigt außerdem `[indexer.read_state_service]` und ein `zebrad` ab Version 7.0.0, erstellt mit dem Feature `indexer`. Dessen Statusverzeichnis muss auf demselben Host liegen, damit Zallet den Chain-Status direkt lesen kann. `indexer.db_path` konfigurierte nur das entfernte Backend Zaino; diese Einstellung wird jetzt mit einer Warnung ignoriert.

Mit [StageX](https://codeberg.org/stagex/stagex/) lassen sich reproduzierbare Images erstellen (Docker 25+, Containerd-Image-Store, GNU Make).

---

## Migration von zcashd

Bewahre das alte `zcashd`-Datenverzeichnis auf, bis du die Guthaben bestätigt und eine Wiederherstellung erfolgreich getestet hast.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` ist nur in Builds mit dem Feature `zcashd-import` enthalten. Zum Lesen von `wallet.dat` wird `db_dump` aus **Berkeley DB 6.2** benötigt, der Version, die `zcashd` verwendet hat.

Schrittweise Hinweise für Betreiber: [Migrationsleitfaden: zcashd zu Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Wie Zallet mit anderer Software zusammenhängt

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Was es ist | RPC-Wallet mit vollständigem Knoten | Wallet-Server mit Vorrang für Shielded | Wallets für Endnutzer | Konsensknoten | Ersatz für Indexer / lightwalletd |
| Ersetzt | Wallet von `zcashd` | Kein direkter `zcashd`-Klon | Mobile/Desktop-Apps | `zcashd`-Knoten | `lightwalletd` |
| Benötigt einen lokalen Knoten | Ja | Ja (standardmäßig Zebra) | Nein (Light Client) | Ist selbst der Knoten | Ja |
| zcashd-RPC-Kompatibilität | Als Kompatibilitätspfad konzipiert | Nur eine kleine ausgewählte Teilmenge | Nicht zutreffend | Partiell / Zakura-Kompatibilitätsmodus | Andere API |
| Verwahrungsmodell | Betreiber verwaltet Schlüssel in `wallet.db` | Server mit Seed-Wiederherstellung | Schlüssel auf dem Gerät des Nutzers | Keine Wallet | Keine Schlüssel |

Zallet und **zecd** können beide vor Zebra eingesetzt werden. Wähle Zallet, wenn du die `z_*`-Wallet-Schnittstelle und einen Migrationspfad von `wallet.dat` benötigst. Wähle zecd, wenn du einen Server mit Vorrang für Shielded-Funktionen möchtest, der ausdrücklich kein `zcashd`-Klon ist.

---

## Verwandte Seiten

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura und der stillgelegte `zcashd`-Knoten
- [Zebra Full Node](/zcash-tech/zebra-full-node) — das Standard-Backend, das der Knoten von Zallet ausliest
- [Zakura Node](/zcash-tech/zakura-node) — alternativer validierender Knoten
- [Zaino](/zcash-tech/zaino) — Indexer und Light-Client-Server (seit beta.4 kein Zallet-Backend mehr)
- [Z3 Stack](Z3_Stack.md) — Compose-Stack für Zebra und Zallet
- [zecd](/zcash-tech/zecd) — ein weiteres Design für Wallet-Server auf librustzcash
- [ZcashWallet-Synchronisierung](/zcash-tech/zcash-wallet-syncing) — wie Shielded-Wallets die Chain scannen
- [Viewing Keys](/zcash-tech/viewing-keys)

## Ressourcen

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet auf GitHub](https://github.com/zcash/zallet)
- [Releases](https://github.com/zcash/zallet/releases) · [Änderungsprotokoll v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Geänderte JSON-RPC-Semantik](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub Migrationsleitfaden](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi-Leitfaden (Zebra und Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Compose-Stack für Zebra und Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
