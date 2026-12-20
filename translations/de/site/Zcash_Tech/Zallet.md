<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet ist eine Full-Node-Zcash-Wallet, geschrieben in Rust. Sie ersetzt die Wallet, die früher in `zcashd` eingebettet war. Nachdem `zcashd` am 18. Juli 2026 bei Blockhöhe 3417100 das Ende des Supports erreicht hatte, wurden Konsens- und Wallet-Aufgaben getrennt: **Zebra** oder **Zakura** validieren die Chain, und **Zallet** verwaltet Schlüssel, scannt Notes und stellt die Wallet-JSON-RPC bereit.

Zallet befindet sich derzeit in der **Beta**. Es wurde noch nicht vollständig überprüft. Bei inkompatiblen Änderungen muss die Wallet möglicherweise gelöscht und neu erstellt werden. Verwende es nicht als produktive Verwahrung größerer Mengen ZEC, ohne zuvor die Sicherheitswarnungen im [The Zallet Book](https://zcash.github.io/zallet/) zu lesen.

---

## Kurzfassung

- Zallet ist eine **Full-Node-RPC-Wallet**, keine mobile Light-Wallet und kein Konsens-Knoten.
- Sie ersetzt den Wallet-Teil von `zcashd`. Der Knoten-Teil ist [Zebra](/zcash-tech/zebra-full-node) oder [Zakura](/zcash-tech/zakura-node).
- Geschrieben in **Rust**, dual lizenziert unter MIT / Apache-2.0, gepflegt in [zcash/zallet](https://github.com/zcash/zallet).
- Neueste veröffentlichte Version: **v0.1.0-beta.4** (2. November 2026). Sie folgt auf [NU7](NU7.md) und benötigt `zebrad` **7.0.0 oder neuer**.
- Liest Chain-Daten über ein Backend, **zebra**: `ReadStateService` greift auf das Statusverzeichnis eines `zebrad` auf demselben Host zu, außerdem auf die JSON-RPC von Zebra. Das Zaino-Backend wurde in v0.1.0-beta.4 entfernt.
- Stellt eine Teilmenge der **zcashd-kompatiblen JSON-RPC** bereit. Einige Methoden wurden geändert, andere absichtlich ausgelassen.
- Schlüsselmaterial wird immer mit **age** verschlüsselt. Transaktionsverlauf, Adressen und Viewing Keys liegen in `wallet.db` unverschlüsselt vor.
- Enthält zwei Binärdateien in einem signierten Archiv: `zallet` (Startprogramm) und `zallet-zebra`. Zum Synchronisieren einer Wallet ist **nur Linux** geeignet: Auf macOS oder Windows läuft derzeit kein Chain-Backend.
- `zallet backup` (neu in beta.4) erstellt einen konsistenten Snapshot einer laufenden oder gestoppten Wallet.
- Offizielle Dokumentation: [The Zallet Book](https://zcash.github.io/zallet/).

---

## Warum es Zallet gibt

`zcashd` bündelte einen von Bitcoin Core abgeleiteten Konsens-Knoten und eine Wallet in einem Prozess. Dieses Design gibt es nicht mehr.

| Rolle | Alter Stack | Aktueller Stack |
|------|-----------|---------------|
| Konsens / P2P | `zcashd` | Zebra (`zebrad`) oder Zakura |
| Wallet / Schlüssel / Guthaben | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Light-Client-Indexer | `lightwalletd` | Zaino oder `lightwalletd` |

Wenn die Wallet vom Knoten getrennt wird, bedeutet das:

- Die Knoten-Software kann ausgetauscht werden (Zebra oder Zakura), ohne Schlüssel zu verschieben.
- Wallet-Scanning und Ausgabeberechtigung liegen in einem Prozess, der separat abgesichert werden kann.
- Die RPC-Semantik kann sich in Richtung ZIP 32-Konten, Unified Addresses und PCZTs weiterentwickeln, statt bei den Eigenheiten von `zcashd` stehenzubleiben.

Zallet ist die Wallet für Betreiber, die zuvor `zcashd` als Hot Wallet, Exchange-Backend, Faucet oder Wallet für Mining-Auszahlungen verwendet haben.

---

## Status

Zallet befindet sich in der **Beta**. Zallet v0.1.0-beta.2 (28. Juli 2026) wird im Wallet-Tracker des Ironwood-fähigen [Zcash Community Forum](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557) aufgeführt. Weder dieser Tracker noch das Zallet Book erwähnen NU7.

Was das in der Praxis bedeutet:

- In jeder Beta können inkompatible Änderungen eingeführt werden. Möglicherweise musst du das Datenverzeichnis löschen und neu beginnen.
- Noch nicht alle Wallet-RPCs von `zcashd` wurden portiert.
- Die Semantik einiger portierter Methoden unterscheidet sich von `zcashd`. Integrationen müssen die Seite zu den [geänderten Semantiken](https://zcash.github.io/zallet/zcashd/json_rpc.html) lesen.
- Die Crates befinden sich in Entwicklung und wurden noch nicht vollständig überprüft.
- Zallet ist **keine** Rust-Bibliothek. Wenn du davon als Bibliothek abhängig bist, gibt es keine Garantien.

Feedback kannst du über [GitHub-Issues](https://github.com/zcash/zallet/issues/new) oder den `#wallet-dev`-Kanal auf dem [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) geben.

Eine spätere stabile Phase ist geplant, sobald die vorgesehene RPC-Oberfläche bereitsteht. Dann wird von Aufrufern erwartet, auf die Methoden von Zallet umzustellen, einschließlich der dokumentierten semantischen Unterschiede.

---

## Architektur

Zallet ist auf mehrere Cargo-Workspaces aufgeteilt, damit jedes Chain-Backend seinen eigenen Abhängigkeitsgraphen verwalten kann. Seit v0.1.0-beta.4 wird nur noch das zebra-Backend ausgeliefert.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Beide Binärdateien öffnen dieselbe `wallet.db`. Bis einschließlich v0.1.0-beta.3 gab es außerdem ein `zallet-zaino`-Backend. Wenn in deiner `zallet.toml` `backend = "zaino"` steht, ändere es zu `backend = "zebra"`. Die Wallet-Datenbank muss nicht migriert werden, und der alte Ordner `zaino` im Datenverzeichnis kann gelöscht werden.

Das zebra-Backend liest die Statusdatenbank von `zebrad` direkt. Daher benötigt es ein `zebrad`, das mit dem Feature `indexer` erstellt wurde, sowie dessen Statusverzeichnis **auf demselben Host**. Für ein Zallet in einem Container, das über das Netzwerk mit einem `zebrad` in einem anderen Container kommuniziert, gibt es keine unterstützte Konfiguration, bis ein reines Netzwerk-Backend verfügbar ist ([zallet#900](https://github.com/zcash/zallet/pull/900)).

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

Zallet ist eine **Full-Node-Wallet**: Sie setzt einen lokalen validierenden Knoten voraus. Sie ist kein Light Client. Informationen zu Light-Wallets und Compact-Block-Servern findest du unter [Zaino](/zcash-tech/zaino) und [Lightwallet-Knoten](/zcash-tech/lightwallet-nodes).

Der Compose-Stack Zcash Foundation’s [Z3](https://github.com/ZcashFoundation/z3) führt Zebra und Zallet gemeinsam aus. Optional kann Zaino separat für externe Light Clients gestartet werden. Die festgelegten Images stammen aus der Zeit vor NU7 und Zallet beta.4: Lies vor der Verwendung [Z3 Stack](Z3_Stack.md).

---

## Konten, Adressen und Schlüssel

Zallet basiert auf ZIP-32-Konten und nicht auf dem einzelnen impliziten Konto von `zcashd`.

- Eine Wallet kann **mehrere BIP-39-Mnemonics** enthalten. Jede Mnemonic ist eine unabhängige Ausgabewurzel und wird durch einen **Seed-Fingerabdruck** identifiziert (`zip32seedfp1…`).
- **Konten** werden anhand eines ZIP-32-Kontoindex aus einem Seed abgeleitet. Innerhalb derselben Zallet-Instanz haben sie außerdem eine lokale **UUID**. Die portable Identität eines Kontos ist `(seedfp, account index)`.
- Adressen sind **ZIP-316 Unified Addresses**, die mit `z_getaddressforaccount` erzeugt werden. Ein Konto kann viele diversifizierte Adressen haben; Shielded-Empfänger lassen sich on-chain nicht miteinander verknüpfen.
- Importierte Ausgabeschlüssel (`z_importkey`) und Adressen mit Beobachtungszugriff (`z_importaddress`) werden zu UUID-Konten, die keiner Mnemonic zugeordnet sind.
- Viewing Keys lassen sich exportieren und importieren (`z_exportviewingkey`, `z_importviewingkey`), einschließlich vollständiger Unified Viewing Keys und Incoming Viewing Keys.

`getnewaddress` ist nicht implementiert. Verwende `z_getnewaccount` und `z_getaddressforaccount`.

Wenn `keystore.require_backup` aktiviert ist (die migrierte Form von `zcashd`’s `walletrequirebackup`), weigert sich Zallet, neue Ausgabeberechtigung aus einer Mnemonic abzuleiten, deren Backup noch nicht bestätigt wurde.

---

## Verschlüsselung und Backups

Schlüsselmaterial ist **immer** verschlüsselt. Es gibt keinen unverschlüsselten Modus und keine `encryptwallet`-RPC — diese Methode `zcashd` wurde nie vollständig unterstützt.

- Bei der Einrichtung wird eine **age**-Identität erstellt; der Standardpfad ist `{datadir}/encryption-identity.txt`.
- Mnemonics und importierte Ausgabeschlüssel werden als age-Chiffretexte in `wallet.db` gespeichert.
- Der übrige Teil der Datenbank ist **nicht** verschlüsselt. Verlauf, Adressen und Viewing Keys sind lesbar, wenn jemand an die Datei gelangt.
- Die Identität kann mit einer Passphrase geschützt werden (`generate-encryption-identity -p`). Entsperre sie mit der `walletpassphrase`-RPC und sperre sie mit `walletlock`.
- Geht die Identitätsdatei oder ihre Passphrase verloren, lassen sich die Ausgabeschlüssel nicht wiederherstellen. Sichere die Identität und jede Mnemonic. Sichere außerdem separat und verschlüsselt jede `wallet.db`-Kopie, die du aufbewahrst.

`wallet.db` manuell zu kopieren, während Zallet läuft, ist kein sicheres Backup: SQLite kann dabei beschädigt werden. Seit v0.1.0-beta.4 kannst du stattdessen den Befehl [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md) verwenden:

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Er erstellt einen transaktionskonsistenten, auf Integrität geprüften Snapshot einer laufenden oder gestoppten Wallet. Wenn du ein Verzeichnis angibst, erhält die Datei den Namen `zallet-wallet-backup-<UTC time>.db`. Vorhandene Dateien werden nie überschrieben. Wenn fortlaufende Schreibvorgänge der Wallet (zum Beispiel während der ersten Synchronisierung) das Kopieren immer wieder neu starten, bricht der Vorgang nach zehn Minuten mit einer deutlichen Fehlermeldung ab. Versuche es später erneut oder stoppe zuerst die Wallet. Das Backup enthält **nicht** die age-Identitätsdatei. Sichere diese einmal und bewahre sie getrennt von Datenbank-Backups auf, denn wer beides besitzt, kann die Schlüssel entschlüsseln.

---

## JSON-RPC

Zallet implementiert eine Teilmenge der Wallet-RPCs von `zcashd` über HTTP mit Basic-Authentifizierung. Binde den Dienst an Loopback. Für den Fernzugriff sollte ein verschlüsselter Tunnel verwendet werden. `rpc.allow_insecure_remote_bind` ist vorhanden und unsicher.

Bemerkenswerte Unterschiede zu `zcashd`:

- Die Guthabenfelder auf `getwalletinfo` sind leer. Verwende `z_getbalances`, `z_getbalanceforaccount` und `z_gettotalbalance`.
- Gebühren richten sich nach **ZIP 317**. Ein `settxfee` existiert nicht.
- Die Konstruktion von Ausgaben wird auf **PCZTs** (Partially Created Zcash Transactions, ZIP 374) umgestellt. Die PCZT-RPCs wurden in der Beta-Reihe hinzugefügt.
- Eine globale **Synchronisierungssperre** blockiert Guthaben- und Ausgabe-RPCs, während die Wallet aufholt oder sich von einer Reorganisation erholt (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Absichtlich ausgelassene Methoden sind unter anderem `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` und `encryptwallet`. Ersatzmethoden sind im [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) aufgeführt.

---

## Anforderungen und bekannte Probleme

Laut der Buchseite [Zebra über Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Versionen müssen zusammenpassen.** Zallet 0.1.0-beta.3 liest Datenbankformat 28, das von Zebra 6.x geschrieben wird. Zebra 7.0.0 schreibt Format 29, daher kann das `zebra`-Backend von beta.3 dessen Status nicht lesen (laut dem Upgrade-Leitfaden von Zebra ist das `zaino`-Backend davon nicht betroffen). NU7 benötigt Zebra 7.0.0 oder neuer. Prüfe daher in den Versionshinweisen von Zallet, welche Zebra-Version unterstützt wird, bevor du eine der beiden aktualisierst.
- **Gleicher Rechner.** Zallet liest das Cache-Verzeichnis von zebrad direkt und muss deshalb auf demselben Rechner wie zebrad laufen. Ein entferntes Backend ist bislang nur ein Vorschlag ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Indexer-Build.** zebrad muss mit dem Feature `indexer` erstellt werden. Release-Binärdateien und die veröffentlichten Docker-Images enthalten es nicht. Ohne dieses Feature startet Zallet zwar, liest aber einen leeren Index für Ausgabetransaktionen.
- **Indexer privat halten.** Der gRPC-Dienst des Indexers hat keine Authentifizierung. Binde ihn an Loopback (im Buch wird 127.0.0.1:8230 verwendet, die JSON-RPC läuft auf 127.0.0.1:8232).
- **Backends.** Laut Buch ist Zebra ab der Veröffentlichung nach beta.3 das einzige Chain-Backend von Zallet. Das unten beschriebene Zaino-Backend gilt für beta.3 und ältere Versionen.

---

## Erste Schritte

Offizielle Installationswege (Debian-Pakete, Docker, Release-Binärdateien) findest du in der [Installationsanleitung](https://zcash.github.io/zallet/guide/installation/index.html). Die Release-Archive heißen `zallet-v<version>-linux-<amd64|arm64>.tar.gz` und enthalten `zallet` und `zallet-zebra`. Docker-Images werden als `zodlinc/zallet` veröffentlicht.

Minimaler Ablauf zum Erstellen einer Wallet:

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

Richte `[indexer]` mit `validator_address` auf den lokalen JSON-RPC-Endpunkt von `zebrad` aus. Diese Angabe ist erforderlich; localhost ist nicht der Standardwert. Das zebra-Backend benötigt außerdem `[indexer.read_state_service]` und ein `zebrad` 7.0.0 oder neuer, das mit dem Feature `indexer` erstellt wurde und dessen Statusverzeichnis sich auf demselben Host befindet. So kann Zallet direkt auf den Chain-Status zugreifen. `indexer.db_path` konfigurierte nur das entfernte Zaino-Backend; diese Einstellung wird jetzt ignoriert und löst eine Warnung aus.

Reproduzierbare Images lassen sich mit [StageX](https://codeberg.org/stagex/stagex/) erstellen (Docker 25+, containerd-Image-Store, GNU Make).

---

## Migration von zcashd

Lass das alte `zcashd`-Datenverzeichnis bestehen, bis du die Guthaben bestätigt und eine Wiederherstellung getestet hast.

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
| Was es ist | Full-Node-RPC-Wallet | Wallet-Server mit Fokus auf Shielded-Transaktionen | Wallets für Endnutzer | Konsens-Knoten | Indexer- / lightwalletd-Ersatz |
| Ersetzt | Wallet von `zcashd` | Kein direkter `zcashd`-Klon | Mobile/Desktop-Apps | `zcashd`-Knoten | `lightwalletd` |
| Benötigt einen lokalen Knoten | Ja | Ja (standardmäßig Zebra) | Nein (Light Client) | Ist selbst der Knoten | Ja |
| zcashd-RPC-Kompatibilität | Als kompatibler Pfad konzipiert | Nur eine kleine ausgewählte Teilmenge | Nicht zutreffend | Teilweise / Zakura-Kompatibilitätsmodus | Andere API |
| Verwahrungsmodell | Betreiber verwaltet Schlüssel in `wallet.db` | Server mit Seed-Wiederherstellung | Schlüssel auf dem Gerät des Nutzers | Keine Wallet | Keine Schlüssel |

Zallet und **zecd** können beide vor Zebra geschaltet werden. Wähle Zallet, wenn du die Wallet-Oberfläche von `z_*` und einen Migrationspfad von `wallet.dat` benötigst. Wähle zecd, wenn du einen Server mit Fokus auf Shielded-Transaktionen möchtest, der ausdrücklich kein `zcashd`-Klon ist.

Unter [zallet.io](https://www.zallet.io/) gibt es ein separates Produkt für Endnutzer, das denselben Namen verwendet. Diese App ist nicht dieses Projekt.

---

## Verwandte Seiten

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura und der außer Betrieb genommene `zcashd`-Knoten
- [Zebra Full Node](/zcash-tech/zebra-full-node) — den Standard-Backend liest der Knoten Zallet
- [Zakura-Knoten](/zcash-tech/zakura-node) — alternativer validierender Knoten
- [Zaino](/zcash-tech/zaino) — Indexer und Light-Client-Server (seit beta.4 kein Zallet-Backend mehr)
- [Z3 Stack](Z3_Stack.md) — Compose-Stack für Zebra und Zallet
- [zecd](/zcash-tech/zecd) — weiteres Wallet-Server-Design auf librustzcash
- [ZcashWallet-Synchronisierung](/zcash-tech/zcash-wallet-syncing) — wie Shielded-Wallets die Chain scannen
- [Viewing Keys](/zcash-tech/viewing-keys)

## Ressourcen

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet auf GitHub](https://github.com/zcash/zallet)
- [Releases](https://github.com/zcash/zallet/releases) · [Änderungsprotokoll für v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Geänderte Semantik der JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub Migrationsleitfaden](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry-Pi-Anleitung (Zebra und Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Compose-Stack für Zebra und Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
