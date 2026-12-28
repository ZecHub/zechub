# Arti: der Tor-Client in Rust

Arti ist die Neuentwicklung des Tor-Clients in Rust durch das Tor Project. Er ist modular, einbettbar und produktionsreif ausgelegt, verwendet dieselben Anonymitätsprotokolle wie die C-Implementierung und bietet Speichersicherheit durch die Sprache.

> **Status.** Die neueste Version ist Arti 2.6.0 (1. September 2026), laut der Ankündigung des [Tor Project](https://blog.torproject.org/arti_2_6_0_released/). Überlastungskontrolle und Counter-Galois-Onion-Verschlüsselung sind jetzt immer aktiviert. Arti als **Relay** zu betreiben, befindet sich noch in Entwicklung; derzeit ist es daher nur ein Client. Es gibt **keine offiziellen vorgefertigten Binärdateien**: Du erstellst sie wie unten beschrieben aus dem Quellcode.

## Arti installieren und als SOCKS-Proxy ausführen

<PointList>

<PointItem n="1" title="Rust installieren">

Installiere eine funktionsfähige Rust-Toolchain von der Website [Rust](https://www.rust-lang.org/) (unter Windows verwende [rustup](https://rustup.rs/) und die Visual Studio Build Tools) und überprüfe sie anschließend:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Das Arti-Repository klonen">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Die Binärdatei erstellen">

```sh
cargo build -p arti --release
```

Die Binärdatei wird unter `target/release/arti` erstellt.

</PointItem>

<PointItem n="4" title="Den SOCKS-Proxy starten">

```sh
./target/release/arti proxy -p 9150
```

Dadurch wird Arti als SOCKS5-Proxy auf Port 9150 gestartet, demselben Port, den der Tor Browser verwendet.

</PointItem>

<PointItem n="5" title="Deine Anwendungen damit verbinden">

Lege in den Proxy-Einstellungen deines Browsers oder einer anderen Anwendung `localhost:9150` als SOCKS5-Proxy fest. Der Datenverkehr dieser Anwendung läuft dann über das Tor-Netzwerk.

</PointItem>

</PointList>

## So funktioniert das Zusammenspiel

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Die Anwendung kommuniziert über SOCKS5 mit Arti, und Arti kommuniziert mit dem Tor-Netzwerk. So wird dein Datenverkehr auf dem Weg nach außen anonymisiert.

## Mitwirken

Der Code befindet sich im [Arti-Repository GitLab](https://gitlab.torproject.org/tpo/core/arti). Die Codebasis wird noch weiterentwickelt; rechne daher mit Umstrukturierungen, wenn neue Funktionen hinzukommen.

1. Erstelle auf GitLab einen Fork des Repositorys (du benötigst ein Konto).
2. Füge deinen Fork als Remote hinzu und ersetze `_name_` durch deinen GitLab-Benutzernamen:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Erstelle unter `https://gitlab.torproject.org/_name_/arti/-/merge_requests` einen Merge Request aus deinem Fork.

Füge während der Überprüfung neue Commits hinzu, statt ein Rebase mit anschließendem Squash durchzuführen. Verwende bei Bedarf `fixup!`- oder `squash!`-Commits, damit sie später automatisch zusammengeführt werden können.
