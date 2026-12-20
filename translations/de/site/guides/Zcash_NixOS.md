<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Ausführen von Zcash-Diensten auf NixOS (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix) ist eine Sammlung von Nix-Paketen und NixOS-Modulen für den Zcash-Knoten-Stack, veröffentlicht von [Cypherpunk](https://cypherpunk.com/) unter der MIT-Lizenz. Jedes Paket wird aus einem festgelegten Upstream-Tag oder Commit gebaut, und jeder Dienst läuft als isolierte systemd-Unit. Unter NixOS ist ein vollständiger Knoten mit einem Indexer daneben nur wenige Konfigurationszeilen statt eines manuellen Builds, eines Benutzerkontos und einer handgeschriebenen Dienstdatei.

## Kurzfassung

* Ein Flake stellt `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer und zpay bereit, aus festgelegtem Quellcode für `x86_64-linux`, `aarch64-linux` und `aarch64-darwin` gebaut.
* Unter NixOS deklariert `services.zcash.<service>.<name>` eine Instanz: ihre eigene systemd-Unit `<service>-<name>`, ihr eigenes Zustandsverzeichnis `/var/lib/<service>-<name>` und ihren eigenen Benutzer. Ein Mainnet- und ein Testnet-Knoten können nebeneinander laufen.
* Die Units verwenden dieselbe Art von systemd-Isolierung wie der Leitfaden [Gehärteter Zebra vollständiger Knoten](/guides/hardened-zebrad), einmal für jeden Dienst geschrieben. RPC bleibt mit Cookie-Authentifizierung auf localhost, und `openFirewall` öffnet nur den Peer-to-Peer-Port.
* Ein Indexer kann einem Knoten auf demselben Host folgen: Er startet, nachdem der RPC des Knotens antwortet, und liest das Cookie des Knotens über systemd, sodass beide getrennte Benutzer behalten.
* Ein optionaler Binärcache spart Stunden beim Kompilieren. Seine Nutzung bedeutet, der CI des Projekts zu vertrauen. Ohne ihn wird alles aus dem Quellcode gebaut.

## Was enthalten ist

Versionen, die am 18. November 2026 auf `main` festgelegt waren. Das Projekt aktualisiert sie, sobald Upstream-Releases erscheinen (allein am 17. November: Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), prüfe also [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) auf die aktuellen Festlegungen.

| Paket | Was es ist | Festgelegt | Binärdateien |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node) vollständiger Knoten | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Der Zcash Foundation-Knoten von [Zebra](/zcash-tech/zebra-full-node) | 7.1.0 | `zebrad` |
| `zaino` | Indexer und Light-Wallet-Server von Zingo Labs ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | Der Alpha-Indexer von Zcash Foundation ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | Light-Wallet-Server mit eingebettetem Zakura-Knoten | instabiler Snapshot (17. November 2026) | `ztreamerd` |
| `lightwalletd` | Der Go-Light-Client-Server ([Lightwallet-Knoten](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Ein Rust-Light-Client-Server | 0.2.0 | `lightwalletd-rs` |
| `zallet` | Das RPC-Wallet, das das Wallet von zcashd ersetzt | 0.1.0-beta.3 | `zallet` |
| `zpay` | Zahlungsabwickler für x402 und MPP | instabiler Snapshot (21. Juli 2026) | `zpay-runtime`, `zspend-runtime` |

Es gibt kein zcashd-Paket: zcashd wurde eingestellt (siehe [Vollständige Knoten](/zcash-tech/full-nodes)).

## Eine Binärdatei ohne Installation ausprobieren

Mit installiertem Nix (Flakes aktiviert) kann jedes Paket direkt aus dem Repository ausgeführt werden:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## Einen Knoten auf NixOS ausführen

Füge den Flake als Eingabe hinzu und importiere sein Modul in deinen System-Flake:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

Ein Zebra-Mainnet-Knoten mit seinem RPC auf localhost:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

Dadurch wird die Unit `zebra-mainnet` mit ihrem Zustand in `/var/lib/zebra-mainnet` erstellt. `settings` wird als eigene TOML-Datei des Knotens ausgegeben, daher funktioniert dort jede Option aus dem [Zebra-Buch](https://zebra.zfnd.org). Zakura funktioniert unter `services.zcash.zakura.<name>` auf dieselbe Weise. Für einen daneben laufenden Testnet-Knoten füge eine zweite Instanz mit `settings.network.network = "Testnet"` und einem anderen RPC-Port hinzu.

`sudo systemctl status zebra-mainnet` und `journalctl -u zebra-mainnet -f` zeigen, was er tut.

## Einen Indexer für Light Wallets hinzufügen

Ein Knoten allein bedient keine Light Wallets (siehe [Lightwallet-Knoten](/zcash-tech/lightwallet-nodes)). Zaino kann dem obigen Knoten folgen:

```nix
services.zcash.zaino.mainnet = {
  enable = true;
  node = "zebra-mainnet";   # the node's unit name
  settings = {
    grpc_settings.listen_address = "127.0.0.1:8137";
    validator_settings.validator_jsonrpc_listen_address = "127.0.0.1:8232";
  };
};
```

Wenn `node` gesetzt ist, startet die Zaino-Unit, sobald der RPC des Knotens antwortet, startet neu, wenn der Knoten neu startet, und authentifiziert sich mit dem RPC-Cookie des Knotens, das systemd als Anmeldedaten übergibt. lightwalletd und lightwalletd-rs haben eigene Module (`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). Sie werden ohne TLS-Zertifikat und -Schlüssel nicht gebaut (`tls.certFile`, `tls.keyFile`). Der Schalter `insecureNoTLS` existiert, aber die eigene Dokumentation warnt, dass Wallets ihre Abfragemuster für Viewing Keys über diese Verbindung senden. Verwende ihn daher nur hinter einem TLS-terminierenden Reverse Proxy auf demselben Host oder in einem Test.

Die vollständige Liste der Optionen steht in [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md).

## Wissenswerte Optionen

* **`services.zcash.binaryCache.enable`** fügt `cypherpunktech.cachix.org` als Substituter hinzu. Ohne ihn kann allein das Kompilieren von Zebra eine halbe Stunde oder länger dauern. Das Modul fügt ihn über `nix.settings` hinzu, weil der eigene `nixConfig` des Flakes für Benutzer, denen Nix nicht vertraut, stillschweigend ignoriert wird. Standardmäßig ist er ausgeschaltet, sodass das Importieren des Moduls niemals selbstständig eine Vertrauenswurzel hinzufügt.
* **`zakura.<name>.snapshot.enable`** stellt einen veröffentlichten Snapshot des Chain-Zustands wieder her, statt ab Genesis zu synchronisieren. Ein auf diese Weise wiederhergestellter Knoten vertraut dem Herausgeber des Snapshots für die darin enthaltene Historie; ein Knoten, der aus dem Netzwerk synchronisiert, prüft sie. Der Download liegt vor dem Entpacken neben dem Zustand, daher benötigt der Datenträger einmalig Platz für beides.
* **`zakura.<name>.watchdog.enable`** startet einen laufenden Knoten neu, der der Chain nicht mehr folgt. Es fragt den Gesundheitsendpunkt `/ready` ab, daher muss `settings.health.listen_addr` gesetzt sein, und es wird erst aktiv, nachdem der Knoten einmal bereit war, sodass ein ab Genesis synchronisierender Knoten nicht in einer Schleife neu gestartet wird. `watchdog.stallAfter` (standardmäßig 1800 Sekunden) legt fest, wie lange `/ready` zuerst fehlschlagen muss.
* **`services.zcash.zallet.acceptBetaRisk`** muss auf `true` gesetzt werden, bevor das Zallet-Modul überhaupt gebaut wird. Zallet ist Beta-Software, die Spending Keys verwahrt, und Upstream rät von ihrer Nutzung für bedeutende Beträge ab.
* **`user`**: Standardmäßig läuft jede Instanz als ein systemd-`DynamicUser`. Setze einen festen Benutzer nur, wenn ein anderer Dienst die Dateien der Instanz lesen muss.
* Wenn du die Cookie-Authentifizierung ausschaltest, während RPC auf einer Nicht-Loopback-Adresse lauscht, warnt der Build, dass RPC nicht authentifiziert und aus dem Netzwerk erreichbar ist.

## Was die Härtung abdeckt

Jeder Dienst teilt einen Härtungsblock ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)), mit einem Kommentar, der jede Zeile erklärt. Kurz gesagt: Der Dienst kann nur in sein eigenes Zustandsverzeichnis schreiben, `/home` und `/root` sind unsichtbar, er startet ohne Capabilities und kann keine erlangen, Kernel-Parameter, -Module und -Logs sind tabu, und er kann nur IPv4- und IPv6-Sockets öffnen. Jedes Modul wird zudem in CI in einem VM-Test gebootet.

## Worauf du vertraust

Die [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) des Projekts ist diesbezüglich ungewöhnlich direkt und vor dem Ausführen eines Knotens daraus lesenswert:

* **Festgelegt, nicht auditiert.** Jedes Paket legt einen Tag oder Commit und den Hash seines Quellbaums sowie den Hash seiner vendorten Abhängigkeiten fest, sodass ein verschobener Tag oder ein geändertes Tarball den Build fehlschlagen lässt, statt etwas anderes zu bauen. Die Paketierung prüft keinen Upstream-Code.
* **Signierte Upstream-Tags werden geprüft, sofern sie existieren.** Derzeit gilt das für Zinder und lightwalletd-rs; die anderen Upstreams signieren Binärdateien oder nichts, daher beweist die Festlegung bei ihnen, dass sich der Quellcode nach seiner Festlegung nie geändert hat, nicht dass er vom Maintainer stammt.
* **Bekannte verwundbare Abhängigkeiten werden aufgeführt, nicht gepatcht.** Tägliche Durchläufe von `cargo-audit` und `govulncheck` melden Hinweise in der jeweiligen Lockdatei jedes Upstreams. Die akzeptierten, mit Begründungen und Prüfungsdaten, stehen in [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt).
* **Upstream-Test-Suites werden nicht ausgeführt** (sie benötigen aktive Peers und Chain-Zustand). Jede Binärdatei wird einmal ausgeführt und jedes Modul in einer VM gebootet.
* **Der Binärcache liefert, was CI gebaut hat.** Nur CI bei Pushes auf `main` kann darin schreiben; Pull Requests und Forks können es nicht. Eine zwischengespeicherte Binärdatei hat nicht zwingend ihren Smoke-Test bestanden. Um eine ohne Vertrauen in den Cache zu prüfen, baue sie lokal neu (`nix build --rebuild`) und vergleiche.
* **Wo gemeldet werden soll.** Ein Paketierungsproblem gehört in einen Sicherheitsbericht im zcash.nix-Repository. Eine Schwachstelle in Zebra, Zallet, Zaino oder einem anderen paketierten Projekt gehört zu Upstream, nicht zu zcash.nix.

## Häufige Fehler

* **Zu erwarten, dass `nixConfig` den Cache aktiviert.** Für einen nicht vertrauenswürdigen Nix-Benutzer wird `--accept-flake-config` stillschweigend ignoriert, und das erste Anzeichen ist ein sehr langer Kompiliervorgang. Verwende stattdessen `services.zcash.binaryCache.enable` (oder dein eigenes `nix.settings`).
* **Nur einen Knoten auszuführen und zu erwarten, dass Light Wallets sich verbinden.** Füge Zaino, den lightwalletd-Adapter von Zinder oder lightwalletd daneben hinzu.
* **RPC offenzulegen, um ein Verbindungsproblem zu beheben.** Behalte RPC auf `127.0.0.1` und führe Indexer mit gesetztem `node` auf demselben Host aus. `openFirewall` öffnet den RPC-Port absichtlich niemals.
* **Den Watchdog ohne Gesundheitsadresse einzuschalten.** Das Modul beendet sich mit einem Fehler, bis `settings.health.listen_addr` gesetzt ist.
* **Eine festgelegte Version als Empfehlung zu behandeln.** Zinder ist Alpha, Zallet ist Beta und Ztreamer ist ein unveröffentlichter Snapshot. Die Festlegung macht sie reproduzierbar, nicht stabil.

## Verwandte Seiten

* [Vollständige Knoten](/zcash-tech/full-nodes) - was ein vollständiger Knoten tut und welche Implementierungen es gibt
* [Gehärteter Zebra vollständiger Knoten](/guides/hardened-zebrad) - dieselbe Art von systemd-Isolierung, manuell auf Ubuntu eingerichtet
* [Zakura-Knoten](/zcash-tech/zakura-node) - die zweite Knotenimplementierung, von Zebra geforkt
* [Zaino](/zcash-tech/zaino) und [Zinder](/zcash-tech/zinder) - die Indexer, die zcash.nix neben einem Knoten ausführen kann
* [Lightwallet-Knoten](/zcash-tech/lightwallet-nodes) - die Server, die Light Wallets abfragen
* [Migrationsanleitung: zcashd zu zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - Umstieg vom eingestellten zcashd

## Wo kann ich mehr erfahren?

* [zcash.nix auf GitHub](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING und SECURITY
* [Alle NixOS-Optionen](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOS-Handbuch: Flakes und Module](https://nixos.org/manual/nixos/stable/)
