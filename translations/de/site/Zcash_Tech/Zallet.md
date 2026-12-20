<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet ist eine Full-Node-Wallet für Zcash, geschrieben in Rust. Sie ist der Ersatz für die Wallet, die früher in `zcashd` eingebettet war. Nachdem `zcashd` am 18. Juli 2026 bei Blockhöhe 3417100 das Support-Ende erreicht hatte, wurden Konsens- und Wallet-Aufgaben aufgeteilt: **Zebra** oder **Zakura** validieren die Blockchain, und **Zallet** verwaltet Schlüssel, scannt Notizen und stellt die Wallet-JSON-RPC-Schnittstelle bereit.

Zallet befindet sich derzeit in der **Beta**. Das Projekt wurde noch nicht vollständig geprüft. Bei inkompatiblen Änderungen kann es erforderlich sein, die Wallet zu löschen und neu zu erstellen. Verwende sie nicht als produktive Verwahrung größerer Beträge von ZEC, ohne zuvor die Sicherheitshinweise im [The Zallet Book](https://zcash.github.io/zallet/) gelesen zu haben.

---

## Kurzfassung

- Zallet ist eine **Full-Node-RPC-Wallet**, keine mobile Light-Wallet und kein Konsensknoten.
- Sie ersetzt den Wallet-Teil von `zcashd`. Der Knoten-Teil ist [Zebra](/zcash-tech/zebra-full-node) oder [Zakura](/zcash-tech/zakura-node).
- Geschrieben in **Rust**, dual lizenziert unter MIT / Apache-2.0, gepflegt unter [zcash/zallet](https://github.com/zcash/zallet).
- Neueste veröffentlichte Version: **v0.1.0-beta.4** (2. November 2026). Sie folgt auf [NU7](NU7.md) und benötigt `zebrad` **7.0.0 oder höher**.
- Liest Blockchain-Daten über ein Backend, **zebra**: `ReadStateService` greift auf das Statusverzeichnis eines `zebrad` auf demselben Host zu, außerdem auf die JSON-RPC-Schnittstelle von Zebra. Das Backend Zaino wurde in v0.1.0-beta.4 entfernt.
- Stellt eine **zcashd-kompatible JSON-RPC**-Teilmenge bereit. Einige Methoden wurden geändert, andere bewusst ausgelassen.
- Schlüsselmaterial wird immer mit **age** verschlüsselt. Transaktionsverlauf, Adressen und Viewing Keys liegen in `wallet.db` unverschlüsselt vor.
- Enthält zwei Binärdateien in einem signierten Archiv: `zallet` (Starter) und `zallet-zebra`. Zum Synchronisieren einer Wallet nur **Linux**: Auf macOS oder Windows läuft noch kein Blockchain-Backend.
- `zallet backup` (neu in beta.4) erstellt einen konsistenten Snapshot einer laufenden oder gestoppten Wallet.
- Offizielle Dokumentation: [The Zallet Book](https://zcash.github.io/zallet/).

---

## Warum es Zallet gibt

`zcashd` bündelte einen von Bitcoin Core abgeleiteten Konsensknoten und eine Wallet in einem Prozess. Dieses Design gibt es nicht mehr.

| Rolle | Alter Stack | Aktueller Stack |
|------|-----------|---------------|
| Konsens / P2P | `zcashd` | Zebra (`zebrad`) oder Zakura |
| Wallet / Schlüssel / Kontostände | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Light-Client-Indexer | `lightwalletd` | Zaino oder `lightwalletd` |

Wenn die Wallet vom Knoten getrennt wird, bedeutet das:

- Die Knotensoftware lässt sich austauschen (Zebra oder Zakura), ohne Schlüssel zu verschieben.
- Wallet-Scan und Ausgabeberechtigung befinden sich in einem Prozess, der separat abgesichert werden kann.
- Die RPC-Semantik kann sich in Richtung ZIP 32-Konten, Unified Addresses und PCZTs weiterentwickeln, statt bei den Eigenheiten von `zcashd` eingefroren zu bleiben.

Zallet ist die Wallet für Betreiber, die bisher `zcashd` als Hot Wallet, Exchange-Backend, Faucet oder Wallet für Mining-Auszahlungen betrieben haben.

---

## Status

Zallet befindet sich in der **Beta**. Zallet v0.1.0-beta.2 (28. Juli 2026) wird im Wallet-Tracker des Ironwood-fähigen [Zcash Community Forum](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557) aufgeführt. Weder dieser Tracker noch das Zallet Book erwähnen NU7.

Was das in der Praxis bedeutet:

- In jeder Beta können inkompatible Änderungen eingeführt werden. Möglicherweise musst du das Datenverzeichnis löschen und von vorn beginnen.
- Noch nicht alle `zcashd`-Wallet-RPCs wurden portiert.
- Die Semantik einiger portierter Methoden unterscheidet sich von `zcashd`. Integrationen müssen die Seite [altered-semantics](https://zcash.github.io/zallet/zcashd/json_rpc.html) lesen.
- Die Crates werden noch entwickelt und wurden nicht vollständig geprüft.
- Zallet ist **keine** Rust-Bibliothek. Wenn du davon als Bibliothek abhängig bist, gibt es keine Garantien.

Feedback kann über [GitHub issues](https://github.com/zcash/zallet/issues/new) oder den Kanal `#wallet-dev` im [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) eingereicht werden.

Eine spätere stabile Phase ist geplant, sobald die vorgesehene RPC-Schnittstelle verfügbar ist. Dann wird erwartet, dass Aufrufer zu den Methoden von Zallet wechseln und dabei auch die dokumentierten semantischen Unterschiede berücksichtigen.

---

## Architektur

Zallet ist auf mehrere Cargo-Workspaces aufgeteilt, damit jedes Blockchain-Backend seinen eigenen Abhängigkeitsgraphen verwalten kann. Seit v0.1.0-beta.4 wird nur noch das zebra-Backend ausgeliefert.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Beide Binärdateien öffnen dieselbe `wallet.db`. Bis v0.1.0-beta.3 gab es außerdem ein `zallet-zaino`-Backend. Falls in deiner `zallet.toml` `backend = "zaino"` steht, ändere den Wert in `backend = "zebra"`. Die Wallet-Datenbank muss nicht migriert werden; der alte Ordner `zaino` im Datenverzeichnis kann gelöscht werden.

Das zebra-Backend liest die Statusdatenbank von `zebrad` direkt. Deshalb benötigt es ein `zebrad`, das mit dem Feature `indexer` erstellt wurde, sowie dessen Statusverzeichnis **auf demselben Host**. Ein Zallet in einem Container, das über das Netzwerk mit einem `zebrad` in einem anderen Container kommuniziert, wird erst unterstützt, wenn ein reines Netzwerk-Backend verfügbar ist ([zallet#900](https://github.com/zcash/zallet/pull/900)).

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

Zallet ist eine **Full-Node-Wallet**: Sie setzt einen lokalen validierenden Knoten voraus. Sie ist kein Light Client. Informationen zu Light-Wallets und Kompaktblock-Servern findest du unter [Zaino](/zcash-tech/zaino) und [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

Der Compose-Stack Zcash Foundation’s [Z3](https://github.com/ZcashFoundation/z3) führt Zebra und Zallet gemeinsam aus; optional kann Zaino separat für externe Light Clients betrieben werden. Die festgelegten Images stammen aus einer Zeit vor NU7 und Zallet beta.4: Lies vor der Verwendung [Z3 Stack](Z3_Stack.md).

---

## Konten, Adressen und Schlüssel

Zallet basiert auf ZIP 32-Konten statt auf dem einzelnen impliziten Konto von `zcashd`.

- Eine Wallet kann **mehrere BIP-39-Mnemonics** enthalten. Jede Mnemonic ist eine unabhängige Ausgabewurzel, die durch einen **Seed-Fingerprint** identifiziert wird (`zip32seedfp1…`).
- **Konten** werden aus einem Seed mit einem ZIP-32-Kontoindex abgeleitet. Innerhalb einer Zallet-Instanz haben sie außerdem eine lokale **UUID**. Die portable Identität eines Kontos ist `(seedfp, account index)`.
- Adressen sind **ZIP-316 Unified Addresses**, die mit `z_getaddressforaccount` erzeugt werden. Ein Konto kann viele diversifizierte Adressen haben; Shielded-Empfänger sind on-chain nicht miteinander verknüpfbar.
- Importierte Ausgabeschlüssel (`z_importkey`) und Nur-Beobachten-Adressen (`z_importaddress`) werden zu UUID-Konten, die keiner Mnemonic zugeordnet sind.
- Viewing Keys können exportiert und importiert werden (`z_exportviewingkey`, `z_importviewingkey`), darunter Unified Full Viewing Keys und Incoming Viewing Keys.

`getnewaddress` ist nicht implementiert. Verwende `z_getnewaccount` und `z_getaddressforaccount`.

Wenn `keystore.require_backup` aktiviert ist (die migrierte Form von `zcashd`s `walletrequirebackup`), verweigert Zallet das Ableiten neuer Ausgabeberechtigungen aus einer Mnemonic, deren Sicherung noch nicht bestätigt wurde.

---

## Verschlüsselung und Sicherungen

Schlüsselmaterial wird **immer** verschlüsselt. Es gibt keinen unverschlüsselten Modus und keine `encryptwallet`-RPC – diese Methode `zcashd` wurde nie vollständig unterstützt.

- Bei der Einrichtung wird eine **age**-Identität erstellt; der Standardpfad lautet `{datadir}/encryption-identity.txt`.
- Mnemonics und importierte Ausgabeschlüssel werden als age-Chiffretexte in `wallet.db` gespeichert.
- Der übrige Teil der Datenbank ist **nicht** verschlüsselt. Verlauf, Adressen und Viewing Keys sind lesbar, wenn jemand Zugriff auf die Datei erhält.
- Die Identität kann mit einer Passphrase geschützt werden (`generate-encryption-identity -p`). Zum Entsperren dient die RPC `walletpassphrase`, zum Sperren `walletlock`.
- Wenn die Identitätsdatei oder ihre Passphrase verloren geht, lassen sich die Ausgabeschlüssel nicht wiederherstellen. Sichere die Identität, jede Mnemonic und separat auch alle Kopien von `wallet.db`, die du aufbewahrst, verschlüsselt.

`wallet.db` manuell zu kopieren, während Zallet läuft, ist keine sichere Sicherung: SQLite kann dabei beschädigt werden. Seit v0.1.0-beta.4 verwende den Befehl [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Er erstellt einen transaktionskonsistenten, auf Integrität geprüften Snapshot einer laufenden oder gestoppten Wallet. Wenn du ein Verzeichnis angibst, erhält die Datei den Namen `zallet-wallet-backup-<UTC time>.db`. Eine bereits vorhandene Datei wird niemals überschrieben. Bei fortlaufenden Wallet-Schreibvorgängen (zum Beispiel während der ersten Synchronisierung), die den Kopiervorgang immer wieder neu starten, bricht der Befehl nach zehn Minuten mit einer deutlichen Fehlermeldung ab. Versuche es später erneut oder stoppe zuerst die Wallet. Die Sicherung enthält **nicht** die age-Identitätsdatei. Sichere diese einmal separat und bewahre sie getrennt von Datenbanksicherungen auf, denn wer beides besitzt, kann die Schlüssel entschlüsseln.

---

## JSON-RPC

Zallet implementiert eine Teilmenge der `zcashd`-Wallet-RPCs über HTTP mit Basic-Authentifizierung. Binde die Schnittstelle an Loopback. Für den Fernzugriff sollte ein verschlüsselter Tunnel verwendet werden. `rpc.allow_insecure_remote_bind` ist vorhanden und unsicher.

Nennenswerte Unterschiede zu `zcashd`:

- Die Kontostandsfelder von `getwalletinfo` sind leer. Verwende `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Gebühren richten sich nach **ZIP 317**. Ein `settxfee` gibt es nicht.
- Die Konstruktion von Ausgaben wird auf **PCZTs** (Partially Created Zcash Transactions, ZIP 374) umgestellt. Die PCZT-RPCs wurden in der Beta-Reihe eingeführt.
- Eine globale **Synchronisierungssperre** blockiert RPCs für Kontostände und Ausgaben, während die Wallet aufholt oder sich von einer Reorganisation erholt (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Bewusst ausgelassene Methoden sind unter anderem `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` und `encryptwallet`. Ersatzmethoden sind im [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) aufgeführt.

---

## Anforderungen und bekannte Probleme

Von der Buchseite [Zebra zu Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Versionen aufeinander abstimmen.** Zallet 0.1.0-beta.3 liest das Datenbankformat 28, das Zebra 6.x schreibt. Zebra 7.0.0 schreibt das Format 29; daher kann das `zebra`-Backend von beta.3 dessen Statusdaten nicht lesen (laut Zebra-Upgrade-Anleitung ist das `zaino`-Backend davon nicht betroffen). NU7 benötigt Zebra 7.0.0 oder höher. Prüfe daher in den Versionshinweisen von Zallet, welche Version von Zebra unterstützt wird, bevor du eines der beiden Programme aktualisierst.
- **Gleicher Rechner.** Zallet liest das Cache-Verzeichnis von zebrad direkt und muss daher auf demselben Rechner wie zebrad laufen. Ein entferntes Backend ist nur als Vorschlag vorhanden ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Indexer-Build.** zebrad muss mit dem Feature `indexer` erstellt werden. Die Release-Binärdateien und die veröffentlichten Docker-Images enthalten es nicht. Ohne dieses Feature startet Zallet, liest aber einen leeren Ausgabetransaktionsindex.
- **Indexer privat halten.** Der gRPC-Dienst des Indexers hat keine Authentifizierung. Binde ihn an Loopback (das Buch verwendet 127.0.0.1:8230; JSON-RPC läuft auf 127.0.0.1:8232).
- **Backends.** Laut Buch ist Zebra ab der Veröffentlichung nach beta.3 das einzige Blockchain-Backend von Zallet. Das unten beschriebene Zaino-Backend gilt für beta.3 und frühere Versionen.

---

## Erste Schritte

Offizielle Installationswege (Debian-Pakete, Docker, Release-Binärdateien) findest du in der [Installationsanleitung](https://zcash.github.io/zallet/guide/installation/index.html). Release-Archive tragen den Namen `zallet-v<version>-linux-<amd64|arm64>.tar.gz` und enthalten `zallet` und `zallet-zebra`. Docker-Images werden unter `zodlinc/zallet` veröffentlicht.

Minimaler Ablauf zum Einrichten einer neuen Wallet:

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

Richte `[indexer]` mit `validator_address` auf den lokalen JSON-RPC-Endpunkt von `zebrad` aus. Diese Angabe ist erforderlich; standardmäßig wird nicht localhost verwendet. Das zebra-Backend benötigt außerdem `[indexer.read_state_service]` und ein `zebrad` ab Version 7.0.0, das mit dem Feature `indexer` erstellt wurde und dessen Statusverzeichnis sich auf demselben Host befindet, damit Zallet den Blockchain-Status direkt lesen kann. `indexer.db_path` konfigurierte nur das entfernte Zaino-Backend; diese Einstellung wird jetzt mit einer Warnung ignoriert.

Reproduzierbare Images lassen sich mit [StageX](https://codeberg.org/stagex/stagex/) erstellen (Docker 25+, Containerd-Image-Store, GNU Make).

---

## Migration von zcashd

Behalte das alte `zcashd`-Datenverzeichnis, bis du die Kontostände bestätigt und eine Wiederherstellung getestet hast.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` ist nur in Builds mit dem Feature `zcashd-import` enthalten. Zum Lesen von `wallet.dat` wird `db_dump` aus **Berkeley DB 6.2** benötigt, der von `zcashd` verwendeten Version.

Schrittweise Hinweise für Betreiber: [Migrationsanleitung: von zcashd zu Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Wie Zallet mit anderer Software zusammenhängt

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Was es ist | Full-Node-RPC-Wallet | Wallet-Server mit Fokus auf Shielded-Transaktionen | Wallets für Endnutzer | Konsensknoten | Ersatz für Indexer / lightwalletd |
| Ersetzt | Wallet von `zcashd` | Kein direkter `zcashd`-Klon | Mobile-/Desktop-Apps | `zcashd`-Knoten | `lightwalletd` |
| Benötigt einen lokalen Knoten | Ja | Ja (standardmäßig Zebra) | Nein (Light Client) | Ist selbst der Knoten | Ja |
| zcashd-RPC-Kompatibilität | Als Kompatibilitätspfad konzipiert | Nur eine kleine, ausgewählte Teilmenge | Nicht zutreffend | Teilweise / Zakura-Kompatibilitätsmodus | Andere API |
| Verwahrungsmodell | Betreiber verwaltet Schlüssel in `wallet.db` | Server mit Seed-Wiederherstellung | Schlüssel auf dem Gerät des Nutzers | Keine Wallet | Keine Schlüssel |

Zallet und **zecd** können beide vor Zebra eingesetzt werden. Wähle Zallet, wenn du die `z_*`-Wallet-Schnittstelle und einen Migrationspfad von `wallet.dat` brauchst. Wähle zecd, wenn du einen Server mit Fokus auf Shielded-Transaktionen möchtest, der ausdrücklich kein `zcashd`-Klon ist.

Unter [zallet.io](https://www.zallet.io/) gibt es ein separates Verbraucherprodukt, das denselben Namen verwendet. Diese App ist nicht dieses Projekt.

---

## Verwandte Seiten

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura und der eingestellte `zcashd`-Knoten
- [Zebra Full Node](/zcash-tech/zebra-full-node) — liest das Standard-Backend des Knotens Zallet
- [Zakura Node](/zcash-tech/zakura-node) — alternativer validierender Knoten
- [Zaino](/zcash-tech/zaino) — Indexer und Light-Client-Server (seit beta.4 kein Zallet-Backend mehr)
- [Z3 Stack](Z3_Stack.md) — Compose-Stack für Zebra + Zallet
- [zecd](/zcash-tech/zecd) — ein weiteres Wallet-Server-Design auf librustzcash
- [ZcashWallet-Synchronisierung](/zcash-tech/zcash-wallet-syncing) — wie Shielded-Wallets die Blockchain scannen
- [Viewing Keys](/zcash-tech/viewing-keys)

## Ressourcen

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet auf GitHub](https://github.com/zcash/zallet)
- [Versionen](https://github.com/zcash/zallet/releases) · [Änderungsprotokoll von v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Geänderte JSON-RPC-Semantik](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub-Migrationsanleitung](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry-Pi-Anleitung (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Compose-Stack für Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
