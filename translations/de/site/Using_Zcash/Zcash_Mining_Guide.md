<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Zcash Mining-Leitfaden: Mit eigener Hardware einem Mining-Pool beitreten

Richte deinen Equihash ASIC (oder deine Hobby-GPU) auf einen Pool aus, teile die Arbeit mit anderen Minern und erhalte regelmäßige ZEC Auszahlungen, statt jahrelang auf einen Solo-Block zu warten.

> **Weiterführende Lektüre**  
> Einen ergänzenden, auf Privatsphäre ausgerichteten Praxisleitfaden zum Mining zu Hause (einschließlich 240-V-Stromversorgung und Wärmenutzung), zu Pools ohne Konto- oder KYC-Pflicht, abgeschirmten Auszahlungen, gehostetem Mining und Hashrate-Miete findest du auf [minezec.org](https://minezec.org/). Es handelt sich um eine unabhängige Community-Ressource.

## Kurz zusammengefasst

* Zcash verwendet [Equihash](/zcash-tech/equihash) Proof of Work. ASICs dominieren das Netzwerk, daher eignen sich GPUs hauptsächlich für Hobby-Miner und Tests.
* Beim Solo-Mining findet ein kleines Setup nur selten einen Block. Ein Pool bündelt die Hashrate und zahlt dir einen Anteil an jedem gefundenen Block aus.
* Du brauchst drei Dinge: eine Zcash Wallet-Adresse für Auszahlungen, Mining-Hardware und Mining-Software (oder das integrierte Dashboard des ASICs).
* Bevorzuge einheitliche (`u1…`) Adressen für abgeschirmte Auszahlungen, sofern der Pool sie unterstützt. Schirme transparente Auszahlungen umgehend ab.
* Pools unterscheiden sich durch Gebühren (typischerweise 0–3 %), Auszahlungsmethode (PPLNS, PPS+, TIDES usw.), Mindestauszahlung, Unterstützung abgeschirmter Auszahlungen und Serverstandort.
* Prüfe zuerst die Rentabilität: Strompreis, Hardwarekosten und der ZEC-Preis entscheiden darüber, ob sich Mining überhaupt lohnt.
* Fortgeschrittene Möglichkeit: Betreibe deinen eigenen Zebra Knoten und mine über dessen `getblocktemplate` RPC.

## Grundlegende Erklärung

Beim Mining werden neue Zcash Blöcke erzeugt. Miner versuchen, ein Equihash-Rätsel zu lösen. Die erste gültige Lösung fügt den nächsten Block hinzu und bringt die Blockbelohnung ein. Je mehr Hashrate du beiträgst, desto häufiger gewinnst du. Gegen das heutige Netzwerk würde ein einzelnes Heimgerät jedoch fast nie allein gewinnen.

Ein Mining-Pool löst dieses Problem. Der Pool teilt jedem Miner kleinere Arbeitseinheiten, sogenannte Shares, zu. Jeder akzeptierte Share belegt, dass du Hashrate beigetragen hast. Findet jemand im Pool einen Block, wird die Belohnung entsprechend den Shares aufgeteilt. Du erhältst deine Auszahlung automatisch, sobald dein Guthaben den Mindestbetrag des Pools erreicht.

Der Aufbau besteht aus fünf Teilen, die im Folgenden Schritt für Schritt behandelt werden:

1. Eine Wallet-Adresse, an die Auszahlungen gesendet werden.
2. Hardware: hauptsächlich ein Equihash ASIC (GPUs nur für Hobby und Tests).
3. Ein Pool (es gibt Optionen mit und ohne Konto).
4. Mining-Software, die auf den Stratum-Server des Pools ausgerichtet ist, mit `YOUR_ADDRESS.WORKER_NAME` als Benutzernamen.
5. Überwachung von akzeptierten Shares, Hashrate, Temperatur und nicht ausgezahltem Guthaben.

## Einführung

Zcash (ZEC) ist eine auf Privatsphäre ausgerichtete Kryptowährung, die beim Mining den Proof-of-Work-Algorithmus Equihash verwendet. Beim Mining von Zcash wird Rechenleistung eingesetzt, um komplexe mathematische Probleme zu lösen, Transaktionen zu validieren und das Netzwerk zu sichern. Dafür erhält man ZEC-Belohnungen. Aufgrund der hohen Schwierigkeit des Netzwerks ist Solo-Mining für die meisten Nutzer nicht empfehlenswert. Am besten kannst du regelmäßige Belohnungen erzielen, indem du einem Mining-Pool beitrittst und deine Hashrate mit der anderer bündelst.

Dieser Leitfaden behandelt das Mining von Zcash mit eigener Hardware. ASICs sind wesentlich effizienter als GPUs. Prüfe die Rentabilität mit einem Tool wie [WhatToMine](https://whattomine.com/) oder mit dem Rechner auf [minezec.org](https://minezec.org/calculator/), denn Stromkosten, Hardwarepreise und der ZEC-Preis beeinflussen das Ergebnis. Mining ist nicht für alle rentabel. Informiere dich über die örtlichen Vorschriften und Stromtarife.

### Blockzeit und Belohnungen

NU7 aktivierte ZIP 218. Dadurch verkürzt sich die angestrebte Blockzeit von 75 auf 25 Sekunden (3.456 Blöcke pro Tag), und die Blocksubvention wird auf 0.52083333 ZEC festgelegt. Von jeder Subvention gehen 80 % an den Miner (~0.4167 ZEC), 12 % an einen von Coinholdern kontrollierten Fonds und 8 % an Zcash Community Grants. Die tägliche Ausgabe bleibt ungefähr so hoch wie vor NU7, da die Blöcke dreimal so häufig eintreffen. Das Halbierungsintervall beträgt 5.040.000 Blöcke. Den vollständigen Zeitplan findest du unter [Zcash Geldpolitik](/zcash-tech/zcash-monetary-policy).

Für Miner bedeutet das, dass Blöcke und Pool-Shares häufiger eintreffen, die jeweilige Belohnung aber kleiner ist. Welchen Anteil an der täglichen Belohnung du erwartungsgemäß erhältst, hängt weiterhin von deiner Hashrate im Verhältnis zum gesamten Netzwerk ab.

## Voraussetzungen

### Hardware

**ASIC-Mining (empfohlen):**

- Mit Equihash kompatible ASICs wie der Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) oder ältere Geräte der Z15-Serie.
- Aktuelle Equihash-ASICs in voller Größe benötigen üblicherweise einen eigenen 200–240-V-Stromkreis (ähnlich einem Trockneranschluss). Plane Dauerlast und eine fachgerechte Elektroinstallation ein.
- Diese Geräte sind laut (~75 dB) und erzeugen viel Wärme. Sie eignen sich für separate Räume wie eine Garage, Werkstatt oder einen Außenbereich. In kühleren Monaten kann die Wärme zum Heizen wiederverwendet werden.
- Kaufe bei seriösen Anbietern. Kleinere Geräte mit geringerem Stromverbrauch für zu Hause befinden sich in der Entwicklung. Prüfe vor dem Kauf die technischen Daten.

**GPU-Mining (nur für Hobby und Tests):**

- NVIDIA- oder AMD-GPUs mit mindestens 4 GB VRAM (z. B. RTX 3060 oder vergleichbar).
- Wesentlich weniger effizient als ASICs. Rigs mit mehreren GPUs können eine mäßige Hashrate erreichen, sind aber für profitables Mining nicht konkurrenzfähig.
- Erfordert ein geeignetes Mainboard, ein ausreichend dimensioniertes Netzteil und gute Kühlung.

**Allgemein:** Stabile Internetverbindung und ein Computer zum Einrichten und Überwachen. ASICs dominieren das Netzwerk.

### Software

- **Betriebssystem:** Windows 10/11 oder Linux (Ubuntu wird wegen seiner Stabilität empfohlen).
- **Mining-Software:**
  - Für ASICs: Verwende die integrierte Firmware bzw. das Dashboard des Herstellers (z. B. die Weboberfläche von Bitmain).
  - Für GPUs: lolMiner (unterstützt AMD/NVIDIA), GMiner oder miniZ (auf NVIDIA ausgerichtet). Lade die Software aus offiziellen GitHub-Repos herunter (z. B. github.com/Lolliedieb/lolMiner-releases).
- **Wallet:** Eine Zcash Wallet für den Empfang von Auszahlungen. Empfohlen:
  - Abgeschirmt / einheitlich: ZODL Wallet, Zingo (Mobilgerät/Desktop), Zkool (Mobilgerät/Desktop).
  - Bevorzuge eine einheitliche Adresse (`u1…`) für abgeschirmte Auszahlungen, sofern der Pool sie unterstützt.
  - Transparente (`t1…`) Adressen sind einfacher, aber weniger privat – schirme die Beträge umgehend ab.
  - Wallets findest du unter [wallets](/using-zcash/wallets). Sichere deine Seed-Phrase sorgfältig.

### Sonstiges

- **Strom:** Berechne die Kosten sorgfältig. Ein Z15 Pro verbraucht kontinuierlich etwa 2,8 kW.
- **Antivirus:** Deaktiviere es während der Einrichtung, da es Miner möglicherweise als Bedrohung erkennt.
- **Hinweise zum Datenschutz:** Neu geminte Coins haben keine Kaufhistorie auf der Blockchain. Außerhalb der Blockchain können dennoch Hinweise bestehen, etwa Kaufbelege für Hardware, Stromrechnungen oder die IP-Adresse, die du für die Verbindung zum Pool verwendest. Bevorzuge nach Möglichkeit Pools ohne Konto und abgeschirmte Auszahlungen.

## Schritt-für-Schritt-Anleitung zum Beitritt zu einem Mining-Pool

### Schritt 1: Richte deine Zcash Wallet ein

1. Lade eine Wallet von der offiziellen Zcash-Website [wallets](/using-zcash/wallets) herunter und installiere sie.
2. Erstelle eine neue Wallet und sichere deine Seed-Phrase sorgfältig.
3. Erzeuge eine Empfangsadresse. Bevorzuge eine einheitliche (`u1…`) Adresse für abgeschirmte Auszahlungen, sofern der Pool sie unterstützt. Notiere sie.
4. Wenn du eine transparente Adresse (`t1…`) verwendest, nutze sie nur fürs Mining und schirme die Beträge umgehend ab.

### Schritt 2: Bereite deine Hardware vor

**Für ASICs:**

1. Schließe den ASIC an einen geeigneten 200–240-V-Stromkreis und an Ethernet an.
2. Ermittle seine IP-Adresse mit einem Netzwerkscanner oder dem Tool des Herstellers.
3. Öffne das Web-Dashboard (die Standard-Zugangsdaten lauten häufig root/root – ändere sie).

**Für GPUs (nur für Hobby):**

1. Installiere die GPUs in deinem PC und aktualisiere die Treiber (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Übertakte, falls du Erfahrung damit hast (verwende MSI Afterburner für Stabilität; peile für mehr Effizienz +100–200 Kerntakt und -500 Speichertakt an).

> **Warnung:** Sorge für ausreichende Belüftung. Beim Mining entsteht viel Wärme. Beginne mit einem kleinen Setup und teste es.

### Schritt 3: Wähle einen Mining-Pool und tritt ihm bei

Mining-Pools verteilen die Arbeit und teilen die Belohnungen entsprechend der von dir beigetragenen Hashrate auf. Wähle einen Pool anhand seiner Gebühren (typischerweise 0–3 %), Auszahlungsmethode, Mindestauszahlung, Unterstützung abgeschirmter/einheitlicher Auszahlungen, Serverstandort (geringe Latenz), Zuverlässigkeit und der Frage, ob ein Konto oder KYC erforderlich ist.

**Von der Community genutzte Pools.** Gebühren, Mindestauszahlungen und Regeln können sich ändern – prüfe sie auf der Website des jeweiligen Pools:

- **2Miners** (zec.2miners.com): etwa 1 % Gebühr, PPLNS (Solo-Option verfügbar), keine Registrierung erforderlich.
- **F2Pool** (zec.f2pool.com): Auszahlung nach PPS+-Modell, Unterstützung mehrerer Coins.
- **ViaBTC** (zec.viabtc.com): Optionen für PPS+/PPLNS, Server weltweit.
- **AntPool** (zec.antpool.com): mit Bitmain verbunden, ASIC-freundlich.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): professioneller Zcash-Mining-Pool von Foundry Digital. Verwendet PPLNS-Auszahlungen und bietet transparente Belohnungsübersicht und Support auf Unternehmensniveau. Eignet sich am besten für institutionelle und große ASIC-Miner; eine Kontoverifizierung ist erforderlich.
- **Luxor**: etablierter Pool mit FPPS-Optionen.
- **Sovright** (mining.sovright.com): ein Zcash-Pool auf Basis von Stratum V2, der als öffentliches Testnetz betrieben wird. Noch keine echten ZEC-Auszahlungen. Betrachte ihn daher als Möglichkeit, dein Setup zu testen, nicht als Einnahmequelle. Weitere Einzelheiten findest du im entsprechenden Abschnitt weiter unten.
- Weitere: Kryptex Pool, Sluicey und kleinere Optionen ohne Konto.

Ein datenschutzorientiertes Verzeichnis, in dem Pools ohne Konto- bzw. KYC-Pflicht zuerst aufgeführt sind (einschließlich Optionen mit abgeschirmter Coinbase oder `u1`-Auszahlungen), findest du unter [minezec.org/pools](https://minezec.org/pools/). Bevorzuge nach Möglichkeit kleinere Pools, um die Dezentralisierung zu unterstützen. Prüfe die aktuellen Stratum-Endpunkte, Gebühren und Auszahlungsregeln immer auf der Website des Pools.

1. Besuche die Website des Pools (oder notiere dir bei Pools ohne Konto die Stratum-Adresse).
2. Erstelle bei Bedarf ein Konto oder verwende einfach deine Wallet-Adresse.
3. Hinterlege deine Zcash Wallet-Adresse für Auszahlungen.
4. Notiere dir den Stratum-Server und den Port für deine Region.

### Schritt 4: Installiere und konfiguriere die Mining-Software

**Für ASICs (Beispiel: Bitmain Antminer):**

1. Melde dich beim Web-Dashboard an.
2. Öffne „Miner Configuration“.
3. Füge die Pool-Angaben hinzu:
   - URL: `stratum+tcp://zec.2miners.com:1010` (oder den vom Pool empfohlenen Endpunkt)
   - Benutzername: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Passwort: `x` (oder gemäß den Angaben des Pools)
4. Speichere die Einstellungen und starte den Miner neu.

**Für GPUs (Beispiel: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Ersetze `YOUR_WALLET_ADDRESS` durch deine ZEC-Adresse und lege einen Workernamen fest. Verwende nach Möglichkeit regionale Server (z. B. `eu.zec.2miners.com:1010`).

**Für andere Software (z. B. GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Test:** Lass den Miner 10–15 Minuten laufen und prüfe in der Konsole, ob Shares akzeptiert werden und welche Hashrate erreicht wird.

### Schritt 5: Starte das Mining und überwache es

1. Starte den Miner: Er verbindet sich mit dem Pool und beginnt, Shares einzureichen.
2. Überwache den Betrieb über:
   - Das Pool-Dashboard (bei Pools ohne Konto kannst du über die Wallet-Adresse nachsehen): Hashrate, nicht ausgezahltes Guthaben und Statistiken.
   - Die Softwarekonsole oder das ASIC-Dashboard: Fehler und Temperatur (innerhalb der Herstellergrenzwerte halten).
   - Tools: Verwende HiveOS oder ein SimpleMining-Betriebssystem für die Fernverwaltung deiner Rigs.
3. Auszahlungen: Die meisten Pools zahlen automatisch aus, sobald du den Mindestbetrag erreichst (z. B. 0.05 ZEC). Prüfe die Pool-Regeln.

### Überwachung des Foundry Zcash Pools

Für Nutzer des Foundry Zcash Pools:

- Überwache die Leistung deiner Miner über das Foundry-Pool-Dashboard.
- Prüfe:
  - Aktive Worker
  - Gemeldete Hashrate
  - Akzeptierte Shares
  - Geschätzte Belohnungen
  - Auszahlungsstatus

Da Foundry ein PPLNS-Belohnungsmodell verwendet, hängen die Mining-Belohnungen von den während des Belohnungszeitraums beigetragenen Shares ab und nicht allein von der momentanen Hashrate.

Empfohlene Vorgehensweisen zur Überwachung:

- Vergleiche die im ASIC-Dashboard angezeigte Hashrate mit der von Foundry gemeldeten Hashrate.
- Untersuche abgelehnte oder veraltete Shares sowie Verbindungsprobleme.
- Sorge für eine stabile Netzwerkverbindung, da Ausfallzeiten die Zahl eingereichter Shares und damit mögliche Belohnungen verringern.

## Weitere Möglichkeiten, Hashrate zu erhalten

- **Gehostetes Mining:** Du besitzt das Gerät; ein Anbieter kümmert sich um Strom, Kühlung und häufig auch Reparaturen. Den Pool und die Auszahlungsadresse wählst weiterhin du. Siehe [gehostetes Mining auf minezec.org](https://minezec.org/hosting/).
- **Hashrate-Miete:** Miete Equihash Hashrate auf einem Marktplatz und richte sie auf einen Pool aus. Du brauchst keine eigene Hardware unterzubringen, aber die Kosten können die Einnahmen übersteigen und die Preise schwanken. Siehe [Hashrate-Miete auf minezec.org](https://minezec.org/rental/).

## Sovright: Testnetz-Pool und Relay-Netzwerk

Sovright (sovright.com) betreibt einen Stratum V2-Mining-Pool sowie ein separates Block-Relay-Netzwerk. Beide erfüllen unterschiedliche Aufgaben und werden daher im Folgenden getrennt behandelt.

### Mining-Pool (mining.sovright.com)

Der Pool von Sovright läuft auf einem öffentlichen Zcash-Testnetz (NU6, Stratum V2), nicht auf dem Mainnet. Im Testnetz werden keine echten ZEC ausgezahlt. Nutze es, um deine Miner-Konfiguration zu testen, nicht um Geld zu verdienen.

- Zum Einstieg ist kein Konto erforderlich. Richte einen CPU- oder ASIC-Equihash-Miner auf den Pool aus. Deine Shares erscheinen dann auf einem Live-Dashboard.
- Sovright stellt außerdem einen Open-Source-Proxy für Stratum V2 bereit. Damit können Miner ihre eigenen Blockvorlagen auswählen, statt nur die Aufträge des Pools zu übernehmen:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Richte deinen Miner direkt auf den Proxy statt auf den Pool aus:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  und verwende einen Workernamen wie `yourname.rig1`.

- Auf der Transparenzseite von Sovright steht, dass abgeschirmte Transaktionen nach dem Grundsatz „alle einbeziehen“ behandelt werden – anders als bei manchen Pools, die sie herausfiltern. Für jeden Block wird eine signierte Bestätigung erstellt, sodass sich die Richtlinie unabhängig überprüfen lässt.
- Erstelle ein Konto auf mining.sovright.com (Google oder Anmeldung per E-Mail), um deine eigenen Worker statt der Beispieldaten im Dashboard zu verfolgen.

### Relay-Netzwerk (relay.sovright.com)

Sovright betreibt außerdem ein öffentliches Block-Relay-Netzwerk auf dem Zcash-Mainnet. Wenn ein Pool einen Block findet, entscheidet die Geschwindigkeit, mit der dieser Block den Rest des Netzwerks erreicht, darüber, wie oft er verwaist. Das bedeutet, dass er das Rennen um die Verbreitung verliert und die Belohnung entfällt. Das Relay leitet Blöcke über vier Regionen weiter und nutzt dabei kompakte Blockweiterleitung mit Fehlerkorrektur.

Das öffentliche Dashboard zeigt die Wirkung live: In den mit dem Relay verbundenen Regionen erreichen neue Blöcke das Netzwerk deutlich schneller als über die reine Peer-to-Peer-Weiterleitung. Außerdem zeigt das Dashboard die aktuelle Verwaisungsrate im Netzwerk.

Diese Infrastruktur ist für Pool-Betreiber gedacht, nicht für einzelne Miner. Das Open-Source-Repository mining-infra von Sovright dokumentiert ein Submitblock-Relay-Gateway, das gefundene Blöcke schneller als die native P2P-Weiterleitung in das Netzwerk einspeist. Um eine Verbindung herzustellen, wende dich direkt an Sovright (support@sovright.com), um Relay-Peer-Adressen und einen Authentifizierungsschlüssel zu erhalten.

## Mining mit dem eigenen Zebra Knoten

Alles oben verweist deinen Miner auf den Pool einer anderen Person. Die andere Möglichkeit besteht darin, selbst einen Knoten zu betreiben und deine Mining-Software dort nach Arbeit fragen zu lassen. Seit zcashd am 18. Juli 2026 eingestellt wurde, bedeutet das [Zebra](/zcash-tech/zebra-full-node), den Knoten, um den es in diesem Abschnitt geht.

Die Aufgabe von Zebra ist klein und klar umrissen: Es erstellt Blockvorlagen und nimmt gelöste Blöcke über seine RPC-Schnittstelle entgegen. Das Hashing übernimmt die Mining-Software; die Verteilung der Belohnungen unter mehreren Minern ist Aufgabe der Pool-Software. Ob Mining allein jemals einen Block findet, hängt vom Anteil an der Hashrate des Netzwerks ab. Dieser Abschnitt versucht nicht, diesen Anteil einzuschätzen. Deshalb empfiehlt die Einführung dieser Seite den meisten Nutzern kein Solo-Mining.

Die Schritte folgen zwei Seiten aus dem Zebra Book: [Mining Zcash mit Zebra](https://zebra.zfnd.org/user/mining.html) und [Mining mit Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html), wie sie am 8. Oktober 2026 vorlagen. Schlüsselnamen und Standardwerte ändern sich zwischen Releases. Prüfe daher das Book, bevor du dich darauf verlässt.

### Die Adresse für den Erhalt der Belohnung festlegen

Erstelle eine Konfigurationsdatei mit den Standardeinstellungen und bearbeite sie anschließend:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Eine Miner-Adresse ist erforderlich ([Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra akzeptiert eine transparente P2PKH- oder P2SH-Adresse, eine Sapling-Adresse oder eine Unified Address. Bei einer Unified Address mit mehreren Receivern zahlt Zebra laut Book an einen einzelnen Receiver aus: „bevorzugt Orchard, dann Sapling, dann transparent“.

Zwei optionale Schlüssel gehören in denselben Abschnitt `[mining]`:

| Schlüssel | Funktion | Grenze |
|---|---|---|
| `extra_coinbase_data` | Fügt dem Coinbase-Input jedes von dir geminten Blocks ein öffentliches Tag hinzu, etwa einen Poolnamen, und zwar nach der eigenen Markierung von Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 Byte. Darüber hinaus „verweigert Zebra den Start“ |
| `miner_memo` | Fügt dem Belohnungs-Output eine Shielded Memo hinzu. Anders als `extra_coinbase_data` ist sie nicht öffentlich: Nur wer einen Viewing Key für die Empfangsadresse hat, kann sie lesen ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 Byte. Funktioniert nur, wenn die Belohnung an einen Shielded Receiver geht. Bei einer transparenten Adresse „hat sie stillschweigend keine Wirkung“ |

### Den RPC-Port öffnen

Mining-Software kommuniziert über JSON-RPC mit Zebra. Diese Schnittstelle bleibt deaktiviert, bis du eine Adresse angibst, an der sie auf Verbindungen lauschen soll ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ist der Standard-RPC-Port im Mainnet. `127.0.0.1` sorgt dafür, dass der Port nur von derselben Maschine aus erreichbar ist.

Seit Zebra 2.0.0 schützt ein Cookie den RPC-Port. Das ist ähnlich wie bei zcashd. Zebra schreibt das Cookie, wenn der RPC-Endpunkt startet, und löscht es beim Herunterfahren. Standardmäßig liegt die Datei im Cache-Verzeichnis von Zebra, zum Beispiel unter `/home/user/.cache/zebra/.cookie` auf Linux, und enthält eine Zeile:

```text
__cookie__:PASSWORD
```

Mit `rpc.cookie_dir` lässt sich die Datei verschieben. `rpc.enable_cookie_auth = false` deaktiviert die Prüfung und damit auch die einzige Authentifizierung des RPC-Ports: Alles, was den Port erreichen kann, kann dann RPC-Aufrufe ausführen.

### Zebra starten und synchronisieren lassen

```bash
zebrad
```

Zebra liest die Konfiguration am Standardspeicherort. Mit `-c /path/to/zebrad.toml` kannst du eine andere Datei angeben. Warte, bis die Synchronisierung abgeschlossen ist. Im Log erscheint dann `sync_percent=100.000%` ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) enthält Informationen zu Hardware und Speicherplatz.

### Mit getblocktemplate prüfen

`getblocktemplate` ist der Aufruf, mit dem Mining-Software Arbeit anfordert, und damit auch der schnellste Test ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Ersetze `__cookie__:PASSWORD` durch den Inhalt deiner Cookie-Datei:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Bei einer funktionierenden Konfiguration wird ein `result`-Objekt mit den erforderlichen Feldern für den Miner zurückgegeben, darunter `previousblockhash`, `coinbasetxn`, `target` und `height`. Wenn du `extra_coinbase_data` festgelegt hast, erklärt das Book, wie du dein Tag in `coinbasetxn.data` findest.

### Die Mining-Software darauf verweisen

Gib deiner Mining- oder Pool-Software den RPC-Endpunkt `127.0.0.1:8232` sowie den Benutzernamen und das Passwort aus dem Cookie. Laut Book „unterstützt Zebra die RPC-Methoden, die für die meisten Mining-Pool-Softwares erforderlich sind“ ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Bevor du Software auswählst, solltest du zwei Hinweise aus dem Book beachten:

- **s-nomp ist nur zum Testen gedacht.** Das Book bezeichnet die s-nomp-Konfiguration als „experimentell“ und erklärt, s-nomp sei „nicht mit NU5 kompatibel, daher sind einige Mining-Funktionen deaktiviert“. Auch der [Testnet-Leitfaden](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) weist darauf hin, dass s-nomp „nicht offiziell für NU5 oder spätere Netzwerk-Upgrades aktualisiert wurde“, und empfiehlt für den produktiven Einsatz Pool-Software, die die aktuellen Upgrades unterstützt.
- **Zebra liefert einen fertigen Stack mit.** Das Repository Zebra enthält eine Compose-Konfiguration unter Docker in [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining). Sie startet Zebra zusammen mit einem Mining-Pool und, wenn du es anforderst, einem CPU-Miner. Der darin enthaltene Pool ist s-nomp und läuft standardmäßig im Testnet. Betrachte ihn daher als Möglichkeit, die einzelnen Komponenten kennenzulernen.

### Der Weg mit Docker

Der kürzeste Weg im Book führt über das `zfnd/zebra`-Image Docker. Adresse und RPC-Port werden dabei als Umgebungsvariablen übergeben ([Book: Mining mit Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Der folgende Befehl stammt aus dem Book und wurde nur in einem Punkt geändert: Er veröffentlicht den RPC-Port ausschließlich auf der Loopback-Adresse des Hosts, sodass andere Maschinen ihn nicht erreichen können.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Damit wird ein Mainnet-Knoten gestartet, der P2P-Port (8233) auf dem Host Docker veröffentlicht und den RPC-Port (8232) nur vom Host selbst erreichbar macht. Gib das Cookie mit folgendem Befehl aus:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Lass `0.0.0.0` auf `ZEBRA_RPC__LISTEN_ADDR`.** Das ist die Adresse, an der Zebra innerhalb des Containers lauscht. Docker leitet einen veröffentlichten Port an die eigene Netzwerkschnittstelle des Containers weiter. Ein Zebra, der innerhalb des Containers auf `127.0.0.1` lauscht, würde die Verbindung deshalb nicht empfangen, auch nicht vom Host aus. Das `127.0.0.1:` vor `-p` hält den Port vom Netzwerk fern.
- **Der Befehl im Book** veröffentlicht den RPC-Port mit `-p 8232:8232`. Dadurch wird er auf jeder Netzwerkschnittstelle des Hosts geöffnet.
- **Zum Üben im Testnet** füge `-e ZEBRA_NETWORK__NETWORK="Testnet"` hinzu, setze `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, veröffentliche `-p 18233:18233` und `-p 127.0.0.1:18232:18232` und gib eine Testnet-Adresse an. Eine Mainnet-Adresse verhindert, dass Zebra im Testnet startet, und umgekehrt.

Die Auszahlung an Miner und die Verwaltung der Wallet sind nicht Teil dieses Abschnitts. Informationen zur Wallet findest du unter [Zallet](/zcash-tech/zallet).

## Tipps und bewährte Vorgehensweisen

- **Rentabilität:** Verwende Rechner (WhatToMine, [minezec.org-Rechner](https://minezec.org/calculator/)). Die Zahlen ändern sich mit dem ZEC-Preis, der Netzwerk-Hashrate und den Stromkosten. Ein Z15 Pro ist derzeit das Referenzgerät für Schätzungen.
- **Datenschutz:** Bevorzuge Unified Addresses (`u1…`) und Pools ohne Konto. Schirme transparente Auszahlungen zeitnah ab. Verwende Adressen nicht wieder.
- **Sicherheit:** Verwende starke Passwörter und aktiviere 2FA für Pools und Wallets. Gib niemals private Schlüssel weiter. Ändere die Standard-Zugangsdaten von ASICs.
- **Fehlerbehebung:** Wenn keine Shares eingehen, prüfe die Firewall, das Antivirenprogramm und die Konfiguration. Tritt Foren wie [forum.zcashcommunity.com](https://forum.zcashcommunity.com) oder Reddit r/zec bei.
- **Überwachung:** Vergleiche die Hashrate im ASIC-Dashboard mit der vom Pool gemeldeten Hashrate. Untersuche abgelehnte oder veraltete Shares. Sorge für eine stabile Verbindung.
- **Umwelt:** Mining verbraucht Energie; nutze nach Möglichkeit erneuerbare Energiequellen. In kälteren Regionen können sich Kosten durch die Nutzung der Abwärme senken lassen.
- **Updates:** Zcash entwickelt sich ständig weiter. Prüfe offizielle Quellen auf Änderungen am Netzwerk.

## Verwandte Seiten

- [Zcash Mining-Pools](/using-zcash/zcash-mining-pools) — Pool-Listen und Vergleiche
- [Zcash Geldpolitik](/zcash-tech/zcash-monetary-policy) — Blockbelohnungen und Ausgabe
- [Wallets](/using-zcash/wallets) — Eine Wallet für Auszahlungen auswählen
- [Zebra Full Node](/zcash-tech/zebra-full-node) — Einen eigenen Knoten betreiben
- [minezec.org](https://minezec.org/) — Datenschutzorientierter Leitfaden zum Mining (zu Hause, gehostet, gemietet, Pools ohne Konto)
