<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Mining-Leitfaden: Mit eigener Hardware einem Mining-Pool beitreten

Richte deinen Equihash-ASIC (oder eine Hobby-GPU) auf einen Pool aus, teile die Arbeit mit anderen Minern und erhalte regelmäßige ZEC-Auszahlungen, statt jahrelang auf einen Solo-Block zu warten.

> **Weiterführende Lektüre**  
> Einen ergänzenden, datenschutzorientierten Praxisleitfaden zum Mining zu Hause (einschließlich 240-V-Stromversorgung und Wärmenutzung), zu Pools ohne Konto und KYC, Shielded-Auszahlungen, Hosting-Mining und Hashrate-Miete findest du unter [minezec.org](https://minezec.org/). Es handelt sich um eine unabhängige Community-Ressource.

## Kurzfassung

* Zcash verwendet [Equihash](/zcash-tech/equihash) Proof of Work. ASICs dominieren das Netzwerk, daher sind GPUs hauptsächlich für Hobby-Miner und Tests geeignet.
* Beim Solo-Mining finden kleine Setups nur selten einen Block. Ein Pool bündelt die Hashrate und zahlt dir einen Anteil an jedem gefundenen Block aus.
* Du brauchst drei Dinge: eine Zcash Wallet-Adresse für Auszahlungen, Mining-Hardware und Mining-Software (oder das integrierte Dashboard des ASICs).
* Bevorzuge Unified-Adressen (`u1…`) für Shielded-Auszahlungen, sofern der Pool sie unterstützt. Schirme transparente Auszahlungen zeitnah ab.
* Pools unterscheiden sich durch Gebühren (typischerweise 0–3 %), Auszahlungsmodell (PPLNS, PPS+, TIDES usw.), Mindestauszahlung, Unterstützung von Shielded-Auszahlungen und Serverstandort.
* Prüfe zuerst die Rentabilität: Strompreis, Hardwarekosten und der ZEC-Preis entscheiden, ob sich Mining überhaupt lohnt.
* Fortgeschrittene Option: Betreibe deinen eigenen Zebra-Knoten und mine über dessen `getblocktemplate`-RPC.

## Grundlagen

Beim Mining entstehen neue Zcash-Blöcke. Miner wetteifern darum, ein Equihash-Rätsel zu lösen. Die erste gültige Lösung fügt den nächsten Block hinzu und bringt die Blockbelohnung ein. Je mehr Hashrate du beiträgst, desto häufiger gewinnst du. Im heutigen Netzwerk würde ein einzelnes Heim-Mining-Gerät jedoch fast nie allein gewinnen.

Ein Mining-Pool schafft Abhilfe. Der Pool weist jedem Miner kleinere Arbeitseinheiten zu, die Shares genannt werden. Jeder akzeptierte Share belegt, dass du Hashrate beigetragen hast. Wenn jemand im Pool einen Block findet, wird die Belohnung entsprechend den Shares aufgeteilt. Du erhältst deine Auszahlung automatisch, sobald dein Guthaben das Mindestlimit des Pools erreicht.

Der Einrichtungsvorgang besteht aus fünf Teilen, die im Folgenden Schritt für Schritt erklärt werden:

1. Eine Wallet-Adresse für den Empfang von Auszahlungen.
2. Hardware: hauptsächlich ein Equihash-ASIC (GPUs nur für Hobby und Tests).
3. Ein Pool (es gibt Optionen mit und ohne Konto).
4. Mining-Software, die auf den Stratum-Server des Pools ausgerichtet ist, mit `YOUR_ADDRESS.WORKER_NAME` als Benutzernamen.
5. Überwachung: akzeptierte Shares, Hashrate, Temperatur und nicht ausgezahltes Guthaben.

## Einleitung

Zcash (ZEC) ist eine datenschutzorientierte Kryptowährung, die für das Mining den Proof-of-Work-Algorithmus Equihash verwendet. Beim Mining von Zcash wird Rechenleistung eingesetzt, um komplexe mathematische Probleme zu lösen, Transaktionen zu validieren und das Netzwerk zu sichern. Als Gegenleistung erhält man ZEC-Belohnungen. Aufgrund der hohen Schwierigkeit des Netzwerks wird Solo-Mining den meisten Nutzern nicht empfohlen. Ein Mining-Pool ist die beste Möglichkeit, regelmäßige Belohnungen zu erzielen, indem du deine Hashrate mit der anderer bündelst.

Dieser Leitfaden behandelt das Mining von Zcash mit eigener Hardware. ASICs sind deutlich effizienter als GPUs. Prüfe die Rentabilität mit einem Tool wie [WhatToMine](https://whattomine.com/) oder dem [minezec.org-Kalkulator](https://minezec.org/calculator/), da sich Stromkosten, Hardwarepreise und der ZEC-Preis auf das Ergebnis auswirken. Mining lohnt sich möglicherweise nicht für alle. Informiere dich über örtliche Vorschriften und Stromtarife.

### Blockzeit und Belohnungen

NU7 aktivierte ZIP 218. Dadurch verkürzt sich die angestrebte Blockzeit von 75 auf 25 Sekunden (3.456 Blöcke pro Tag), und die Blocksubvention wird auf 0.52083333 ZEC festgelegt. Von jeder Subvention gehen 80 % an den Miner (~0.4167 ZEC), 12 % an einen von Coinholdern kontrollierten Fonds und 8 % an Zcash Community Grants. Die tägliche Ausgabe bleibt ungefähr so hoch wie vor NU7, da die Blöcke dreimal so häufig eintreffen. Das Halving-Intervall beträgt 5.040.000 Blöcke. Den vollständigen Zeitplan findest du unter [Zcash Geldpolitik](/zcash-tech/zcash-monetary-policy).

Für Miner bedeutet das, dass Blöcke und Pool-Shares häufiger eintreffen, die jeweilige Belohnung aber kleiner ist. Dein erwarteter Anteil an der täglichen Belohnung hängt weiterhin von deiner Hashrate im Vergleich zum gesamten Netzwerk ab.

## Voraussetzungen

### Hardware

**ASIC-Mining (empfohlen):**

- Mit Equihash kompatible ASICs wie der Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) oder frühere Geräte der Z15-Serie.
- Aktuelle Equihash-ASICs in voller Größe benötigen üblicherweise einen eigenen 200–240-V-Stromkreis (ähnlich einem Anschluss für einen Wäschetrockner). Plane eine dauerhafte Stromlast und eine fachgerechte elektrische Installation ein.
- Diese Geräte sind laut (~75 dB) und erzeugen erhebliche Wärme. Sie eignen sich für separate Räume wie eine Garage, eine Werkstatt oder einen Platz im Freien. In den kühleren Monaten kann die Abwärme zum Heizen genutzt werden.
- Kaufe bei seriösen Anbietern. Kleinere Geräte mit geringerem Stromverbrauch für den Heimgebrauch sind in Entwicklung. Prüfe vor dem Kauf die technischen Daten.

**GPU-Mining (nur für Hobby und Tests):**

- NVIDIA- oder AMD-GPUs mit mindestens 4 GB VRAM (z. B. RTX 3060 oder vergleichbar).
- Deutlich weniger effizient als ASICs. Systeme mit mehreren GPUs erreichen zwar eine mäßige Hashrate, sind für profitables Mining aber nicht konkurrenzfähig.
- Erfordert ein geeignetes Mainboard, ein ausreichend dimensioniertes Netzteil und gute Kühlung.

**Allgemein:** Stabile Internetverbindung und ein Computer für die Einrichtung und Überwachung. ASICs dominieren das Netzwerk.

### Software

- **Betriebssystem:** Windows 10/11 oder Linux (Ubuntu wird wegen seiner Stabilität empfohlen).
- **Mining-Software:**
  - Für ASICs: Verwende die integrierte Firmware bzw. das Dashboard des Herstellers (z. B. die Weboberfläche von Bitmain).
  - Für GPUs: lolMiner (unterstützt AMD/NVIDIA), GMiner oder miniZ (auf NVIDIA spezialisiert). Lade die Software aus offiziellen GitHub-Repositories herunter (z. B. github.com/Lolliedieb/lolMiner-releases).
- **Wallet:** Eine Zcash-Wallet, um Auszahlungen zu empfangen. Empfohlen:
  - Shielded / Unified: ZODL Wallet, Zingo (Mobil/Desktop), Zkool (Mobil/Desktop).
  - Bevorzuge eine Unified-Adresse (`u1…`) für Shielded-Auszahlungen, sofern der Pool sie unterstützt.
  - Transparente Adressen (`t1…`) sind einfacher, bieten aber weniger Datenschutz – schirme die Mittel zeitnah ab.
  - Lade die Wallet unter [wallets](/using-zcash/wallets) herunter. Sichere deine Seed-Phrase an einem sicheren Ort.

### Sonstiges

- **Strom:** Berechne die Kosten sorgfältig. Ein Z15 Pro verbraucht dauerhaft etwa 2,8 kW.
- **Virenschutz:** Deaktiviere ihn während der Einrichtung, da er Miner als Bedrohungen einstufen könnte.
- **Datenschutzhinweise:** Neu geminte Coins haben keine Kaufhistorie auf der Blockchain. Außerhalb der Blockchain können dennoch Hinweise bestehen (Hardware-Kaufbelege, Stromrechnungen, IP-Adresse beim Pool). Bevorzuge nach Möglichkeit Pools ohne Konto und Shielded-Auszahlungen.

## Schritt-für-Schritt-Anleitung zum Beitritt zu einem Mining-Pool

### Schritt 1: Richte deine Zcash-Wallet ein

1. Lade eine Wallet von der offiziellen Zcash-Website herunter und installiere sie: [wallets](/using-zcash/wallets).
2. Erstelle eine neue Wallet und sichere deine Seed-Phrase an einem sicheren Ort.
3. Erzeuge eine Empfangsadresse. Bevorzuge für Shielded-Auszahlungen eine Unified-Adresse (`u1…`), sofern der Pool sie unterstützt. Notiere sie.
4. Wenn du eine transparente Adresse (`t1…`) verwendest, nutze sie nur für das Mining und schirme die Mittel zeitnah ab.

### Schritt 2: Bereite deine Hardware vor

**Für ASICs:**

1. Schließe den ASIC an einen geeigneten 200–240-V-Stromkreis und per Ethernet an.
2. Ermittle seine IP-Adresse mit einem Netzwerkscanner oder dem Tool des Herstellers.
3. Öffne das Web-Dashboard (die Standard-Anmeldedaten lauten häufig root/root – ändere sie).

**Für GPUs (nur für Hobbyzwecke):**

1. Installiere GPUs in deinem PC und aktualisiere die Treiber (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Übertakte nur, wenn du damit Erfahrung hast (verwende MSI Afterburner für Stabilität; strebe zur Effizienz +100–200 beim Kerntakt und -500 beim Speichertakt an).

> **Warnung:** Sorge für ausreichende Belüftung. Mining erzeugt viel Wärme. Beginne mit einem kleinen Setup zum Testen.

### Schritt 3: Wähle einen Mining-Pool und tritt ihm bei

Mining-Pools verteilen die Arbeit und teilen Belohnungen entsprechend der von dir beigetragenen Hashrate auf. Wähle anhand von Gebühren (typischerweise 0–3 %), Auszahlungsmodell, Mindestauszahlung, Unterstützung von Shielded- bzw. Unified-Adressen, Serverstandort (geringe Latenz), Zuverlässigkeit und der Frage, ob ein Konto oder KYC erforderlich ist.

**Von der Community genutzte Pools.** Gebühren, Mindestauszahlungen und Regeln ändern sich – prüfe sie auf der Website des jeweiligen Pools:

- **2Miners** (zec.2miners.com): etwa 1 % Gebühr, PPLNS (Solo-Option verfügbar), keine Registrierung erforderlich.
- **F2Pool** (zec.f2pool.com): PPS+-Modell, Unterstützung mehrerer Coins.
- **ViaBTC** (zec.viabtc.com): Optionen für PPS+/PPLNS, globale Server.
- **AntPool** (zec.antpool.com): mit Bitmain verbunden, ASIC-freundlich.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): professioneller Zcash-Mining-Pool von Foundry Digital. Verwendet PPLNS-Auszahlungen und bietet eine transparente Nachverfolgung der Belohnungen sowie Support auf Enterprise-Niveau. Am besten geeignet für institutionelle Miner und große ASIC-Mining-Betriebe; eine Kontoverifizierung ist erforderlich.
- **Luxor**: Etablierter Pool mit FPPS-Optionen.
- **Sovright** (mining.sovright.com): Ein Zcash-Pool auf Basis von Stratum V2, der derzeit als öffentliches Testnetz läuft. Noch keine Live-ZEC-Auszahlungen, daher eignet er sich zum Testen deiner Einrichtung und nicht als Einnahmequelle. Weitere Informationen findest du im entsprechenden Abschnitt weiter unten.
- Weitere: Kryptex Pool, Sluicey und kleinere Optionen ohne Konto.

Ein datenschutzorientiertes Verzeichnis, das Pools ohne Konto und KYC zuerst aufführt (einschließlich Optionen mit Shielded-Coinbase oder `u1`-Auszahlungen), findest du unter [minezec.org/pools](https://minezec.org/pools/). Bevorzuge nach Möglichkeit kleinere Pools, um die Dezentralisierung zu unterstützen. Prüfe die aktuellen Stratum-Endpunkte, Gebühren und Auszahlungsregeln stets auf der Website des jeweiligen Pools.

1. Besuche die Website des Pools (oder notiere bei Pools ohne Konto die Stratum-Adresse).
2. Erstelle ein Konto, falls erforderlich, oder verwende einfach deine Wallet-Adresse.
3. Hinterlege deine Zcash-Wallet-Adresse für Auszahlungen.
4. Notiere den Stratum-Server und den Port des Pools für deine Region.

### Schritt 4: Installiere und konfiguriere die Mining-Software

**Für ASICs (Beispiel: Bitmain Antminer):**

1. Melde dich beim Web-Dashboard an.
2. Gehe zu Miner Configuration.
3. Füge die Pool-Daten hinzu:
   - URL: `stratum+tcp://zec.2miners.com:1010` (oder den vom Pool empfohlenen Endpunkt)
   - Benutzername: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Passwort: `x` (oder wie vom Pool angegeben)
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

**Test:** Lass den Miner 10–15 Minuten laufen und prüfe in der Konsole die akzeptierten Shares und die Hashrate.

### Schritt 5: Starte das Mining und überwache den Betrieb

1. Starte den Miner: Er verbindet sich mit dem Pool und beginnt, Shares zu übermitteln.
2. Überwache den Betrieb über:
   - Pool-Dashboard (bei Pools ohne Konto über die Wallet-Adresse aufrufen): Hashrate, nicht ausgezahltes Guthaben und Statistiken.
   - Softwarekonsole oder ASIC-Dashboard: Fehler und Temperatur (innerhalb der Herstellergrenzwerte halten).
   - Tools: Verwende HiveOS oder SimpleMining OS zur Fernverwaltung von Mining-Systemen.
3. Auszahlungen: Die meisten Pools zahlen automatisch aus, sobald du das Mindestlimit erreichst (z. B. 0,05 ZEC). Prüfe die Pool-Regeln.

### Foundry Zcash Pool überwachen

Für Nutzer des Foundry Zcash Pools:

- Überwache die Miner-Leistung über das Foundry-Pool-Dashboard.
- Prüfe:
  - Aktive Worker
  - Gemeldete Hashrate
  - Akzeptierte Shares
  - Geschätzte Belohnungen
  - Auszahlungsstatus

Da Foundry ein PPLNS-Belohnungsmodell verwendet, hängen Mining-Belohnungen von den beigetragenen Shares während des Belohnungszeitraums des Pools ab und nicht allein von der momentanen Hashrate.

Empfohlene Vorgehensweisen zur Überwachung:

- Vergleiche die im ASIC-Dashboard angezeigte Hashrate mit der von Foundry gemeldeten Hashrate.
- Prüfe abgelehnte oder veraltete Shares sowie Verbindungsprobleme.
- Sorge für eine stabile Netzwerkverbindung, da Ausfallzeiten die Zahl der übermittelten Shares und die möglichen Belohnungen verringern.

## Weitere Möglichkeiten, Hashrate zu erhalten

- **Hosting-Mining:** Du besitzt das Gerät; eine Einrichtung übernimmt Stromversorgung, Kühlung und oft auch Reparaturen. Pool und Auszahlungsadresse wählst du weiterhin selbst. Siehe [minezec.org Hosting-Mining](https://minezec.org/hosting/).
- **Hashrate-Miete:** Miete Equihash-Hashrate auf einem Marktplatz und richte sie auf einen Pool aus. Du brauchst keine eigene Hardware unterzubringen, aber die Kosten können die Einnahmen übersteigen und die Preise schwanken. Siehe [minezec.org Hashrate-Miete](https://minezec.org/rental/).

## Sovright: Testnet-Pool und Relay-Netzwerk

Sovright (sovright.com) betreibt einen Stratum-V2-Mining-Pool und ein separates Block-Relay-Netzwerk. Sie erfüllen unterschiedliche Aufgaben und werden deshalb im Folgenden getrennt behandelt.

### Mining-Pool (mining.sovright.com)

Der Pool von Sovright läuft in einem öffentlichen Zcash-Testnetz (NU6, Stratum V2), nicht im Mainnet. Im Testnetz werden keine echten ZEC ausgezahlt. Nutze es, um deine Miner-Konfiguration zu testen, nicht zum Verdienen.

- Für den Start ist kein Konto erforderlich. Richte einen CPU- oder ASIC-Equihash-Miner auf den Pool aus. Deine Shares erscheinen dann auf einem Live-Dashboard.
- Sovright veröffentlicht außerdem einen quelloffenen Stratum-V2-Proxy für Miner, die ihre eigenen Blockvorlagen auswählen möchten, statt einfach die Aufträge des Pools zu übernehmen:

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

- Auf der Transparenzseite von Sovright wird eine Richtlinie „include all“ für Shielded-Transaktionen angegeben. Das unterscheidet den Pool von manchen anderen Pools, die sie herausfiltern. Jeder Block erhält eine signierte Bestätigung, sodass sich die Richtlinie unabhängig überprüfen lässt.
- Erstelle ein Konto bei mining.sovright.com (Anmeldung mit Google oder E-Mail), um deine eigenen Worker statt der Beispieldaten im Dashboard nachzuverfolgen.

### Relay-Netzwerk (relay.sovright.com)

Sovright betreibt separat ein öffentliches Block-Relay-Netzwerk im Zcash-Mainnet. Wenn ein Pool einen Block findet, entscheidet die Geschwindigkeit, mit der dieser Block den Rest des Netzwerks erreicht, wie oft er verwaist. Das bedeutet, dass er das Rennen um die Verbreitung verliert und die Belohnung dafür verloren geht. Das Relay leitet Blöcke mithilfe kompakter Blockweiterleitung mit Vorwärtsfehlerkorrektur über vier Regionen weiter.

Das öffentliche Dashboard zeigt den Effekt live: In Relay-verbundenen Regionen treffen neue Blöcke in deutlich weniger als der halben Zeit ein, die die gewöhnliche Peer-to-Peer-Weitergabe per Gossip benötigt. Außerdem erfasst das Dashboard die aktuelle Verwaisungsrate des Netzwerks.

Diese Infrastruktur ist für Pool-Betreiber gedacht, nicht für einzelne Miner. Das quelloffene Mining-Infrastruktur-Repository von Sovright dokumentiert ein submitblock-Relay-Gateway, das gefundene Blöcke schneller als das native P2P-Protokoll in das Netzwerk weiterleitet. Um eine Verbindung herzustellen, kontaktiere Sovright direkt (support@sovright.com), um Relay-Peer-Adressen und einen Authentifizierungsschlüssel zu erhalten.

## Mining mit deinem eigenen Zebra Knoten

Alles oben richtet deinen Miner auf den Pool einer anderen Person aus. Die andere Möglichkeit ist, selbst einen Knoten zu betreiben und deine Mining-Software dort Arbeit anfordern zu lassen. Da zcashd am 18. Juli 2026 eingestellt wurde, bedeutet das [Zebra](/zcash-tech/zebra-full-node), den Knoten, um den es in diesem Abschnitt geht.

Der Beitrag von Zebra ist klein und klar umrissen: Es erstellt Blockvorlagen und nimmt gelöste Blöcke über seine RPC-Schnittstelle an. Das Hashing übernimmt die Mining-Software; die Belohnungen auf mehrere Miner aufzuteilen, ist Aufgabe der Pool-Software. Ob beim Solo-Mining jemals ein Block gefunden wird, hängt von deinem Anteil an der Hashrate des Netzwerks ab. Dieser Abschnitt versucht nicht, ihn zu schätzen. Deshalb empfiehlt die Einleitung dieser Seite Solo-Mining den meisten Nutzern nicht.

Die Schritte folgen zwei Seiten im Zebra-Book: [Mining Zcash mit Zebra](https://zebra.zfnd.org/user/mining.html) und [Mining mit Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html), wie sie am 8. Oktober 2026 vorlagen. Schlüsselbezeichnungen und Standardwerte ändern sich zwischen Releases. Prüfe daher das Book, bevor du dich darauf verlässt.

### Lege die Adresse fest, die die Belohnung erhält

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

Zebra akzeptiert eine transparente P2PKH- oder P2SH-Adresse, eine Sapling-Adresse oder eine Unified Address. Bei einer Unified Address mit mehreren Empfängern heißt es im Book, dass Zebra an einen einzelnen Empfänger zahlt, „wobei Orchard bevorzugt wird, dann Sapling und danach transparent“.

Zwei optionale Schlüssel gehören in denselben Abschnitt `[mining]`:

| Schlüssel | Funktion | Begrenzung |
|---|---|---|
| `extra_coinbase_data` | Fügt nach der eigenen Markierung von Zebra jedem Block, den du minest, ein öffentliches Tag hinzu, etwa den Namen eines Pools ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 Bytes. Darüber hinaus „verweigert Zebra den Start“ |
| `miner_memo` | Fügt der Belohnungsausgabe eine abgeschirmte Memo hinzu. Anders als `extra_coinbase_data` ist sie nicht öffentlich: Nur Personen mit einem Viewing Key für die Empfangsadresse können sie lesen ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 Bytes. Funktioniert nur, wenn die Belohnung an einen abgeschirmten Empfänger geht. Bei einer transparenten Adresse „hat sie stillschweigend keine Wirkung“ |

### Öffne den RPC-Port

Mining-Software kommuniziert über JSON-RPC mit Zebra. Der RPC-Port bleibt geschlossen, bis du eine Adresse angibst, an der er auf Verbindungen wartet ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ist der standardmäßige RPC-Port im Mainnet. `127.0.0.1` lässt den Port nur von derselben Maschine aus erreichbar sein.

Seit Zebra 2.0.0 schützt ein Cookie den RPC-Port – ähnlich wie bei zcashd. Zebra schreibt das Cookie, sobald der RPC-Endpunkt startet, und löscht es beim Herunterfahren. Standardmäßig liegt die Datei im Cache-Verzeichnis von Zebra, zum Beispiel unter `/home/user/.cache/zebra/.cookie` auf Linux, und enthält eine Zeile:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` verschiebt die Datei. `rpc.enable_cookie_auth = false` schaltet die Prüfung aus und damit auch die einzige Authentifizierung des RPC-Ports: Alles, was den Port erreichen kann, kann dann RPC-Aufrufe ausführen.

### Starte Zebra und lass den Knoten synchronisieren

```bash
zebrad
```

Zebra liest die Konfiguration vom Standardpfad. Verwende `-c /path/to/zebrad.toml`, um eine andere Datei anzugeben. Warte, bis die Synchronisierung abgeschlossen ist. Im Protokoll erscheint dann `sync_percent=100.000%` ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) behandelt Hardware und Speicherplatz.

### Prüfe die Einrichtung mit getblocktemplate

`getblocktemplate` ist der Aufruf, mit dem Mining-Software Arbeit anfordert, und damit auch der schnellste Test ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Ersetze `__cookie__:PASSWORD` durch den Inhalt deiner Cookie-Datei:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Bei einer funktionierenden Einrichtung wird ein `result`-Objekt mit den Feldern zurückgegeben, die ein Miner benötigt, darunter `previousblockhash`, `coinbasetxn`, `target` und `height`. Wenn du `extra_coinbase_data` festgelegt hast, erklärt das Book, wie du dein Tag in `coinbasetxn.data` findest.

### Richte deine Mining-Software darauf aus

Gib deiner Mining- oder Pool-Software den RPC-Endpunkt `127.0.0.1:8232` sowie den Benutzernamen und das Passwort aus dem Cookie. Laut Book „unterstützt Zebra die RPC-Methoden, die für die meisten Mining-Pool-Softwares nötig sind“ ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Beachte vor der Wahl einer Software diese beiden Hinweise aus dem Book:

- **s-nomp ist nur zum Testen gedacht.** Das Book bezeichnet die Einrichtung von s-nomp als „experimentell“ und sagt, s-nomp „ist nicht mit NU5 kompatibel, daher sind einige Mining-Funktionen deaktiviert“. Im [Testnet-Leitfaden](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) steht außerdem, dass s-nomp „nicht offiziell für NU5 oder spätere Netzwerk-Upgrades aktualisiert wurde“. Für den produktiven Betrieb verweist er auf Pool-Software, die die aktuellen Upgrades unterstützt.
- **Zebra enthält einen sofort einsatzbereiten Stack.** Das Repository Zebra enthält eine Docker-Compose-Einrichtung unter [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining). Sie startet Zebra zusammen mit einem Mining-Pool und auf Wunsch auch einem CPU-Miner. Der darin enthaltene Pool ist s-nomp und startet standardmäßig im Testnet. Betrachte ihn daher als Möglichkeit, die einzelnen Komponenten kennenzulernen.

### Der Weg über Docker

Der kürzeste Weg im Book führt über das `zfnd/zebra`-Image Docker, wobei Adresse und RPC-Port als Umgebungsvariablen übergeben werden ([Book: Mining mit Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Der folgende Befehl entspricht dem im Book, mit einer Änderung: Er veröffentlicht den RPC-Port nur auf der Loopback-Adresse des Hosts, sodass andere Maschinen ihn nicht erreichen können.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Damit wird ein Mainnet-Knoten gestartet, der P2P-Port (8233) auf dem Docker-Host veröffentlicht und den RPC-Port (8232) nur vom Host selbst aus erreichbar macht. Gib das Cookie mit folgendem Befehl aus:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **`0.0.0.0` in `ZEBRA_RPC__LISTEN_ADDR` beibehalten.** Das ist die Adresse, auf der Zebra innerhalb des Containers lauscht. Docker leitet einen veröffentlichten Port an die eigene Netzwerkschnittstelle des Containers weiter. Deshalb würde ein Zebra, das innerhalb des Containers auf `127.0.0.1` lauscht, die Verbindung nicht empfangen, auch nicht vom Host aus. Das `127.0.0.1:` vor `-p` sorgt dafür, dass der Port nicht im Netzwerk verfügbar ist.
- **Der Befehl im Buch** veröffentlicht den RPC-Port mit `-p 8232:8232`, wodurch er auf jeder Netzwerkschnittstelle des Hosts geöffnet wird.
- **Zum Üben im Testnet** `-e ZEBRA_NETWORK__NETWORK="Testnet"` hinzufügen, `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232` festlegen, `-p 18233:18233` und `-p 127.0.0.1:18232:18232` veröffentlichen und eine Testnet-Adresse angeben. Eine Mainnet-Adresse verhindert, dass Zebra im Testnet startet, und umgekehrt.

Die Auszahlung an Miner und die Verwaltung der Wallet sind nicht Teil dieses Abschnitts. Informationen zur Wallet findest du unter [Zallet](/zcash-tech/zallet).

## Tipps und bewährte Vorgehensweisen

- **Rentabilität:** Verwende Rechner (WhatToMine, [minezec.org-Rechner](https://minezec.org/calculator/)). Die Zahlen ändern sich mit dem ZEC-Kurs, der Hashrate des Netzwerks und den Stromkosten. Ein Z15 Pro ist die aktuelle Referenzmaschine für Schätzungen.
- **Datenschutz:** Bevorzuge Unified Addresses (`u1…`) und Pools ohne Konto. Schirme transparente Auszahlungen zeitnah ab. Vermeide es, Adressen wiederzuverwenden.
- **Sicherheit:** Verwende starke Passwörter und aktiviere 2FA bei Pools und Wallets. Gib niemals private Schlüssel weiter. Ändere die Standard-Zugangsdaten deines ASIC.
- **Fehlerbehebung:** Wenn keine Shares eingehen, prüfe die Firewall, das Antivirenprogramm und die Konfiguration. Tausche dich in Foren wie [forum.zcashcommunity.com](https://forum.zcashcommunity.com) oder Reddit r/zec aus.
- **Überwachung:** Vergleiche die Hashrate im ASIC-Dashboard mit der vom Pool gemeldeten Hashrate. Untersuche abgelehnte oder veraltete Shares. Sorge für eine stabile Verbindung.
- **Umwelt:** Mining verbraucht Energie. Nutze nach Möglichkeit erneuerbare Energiequellen. In kälteren Regionen kann die Wiederverwendung der Wärme einen Teil der Kosten ausgleichen.
- **Updates:** Zcash entwickelt sich ständig weiter. Informiere dich in offiziellen Quellen über Änderungen am Netzwerk.

## Verwandte Seiten

- [Zcash Mining-Pools](/using-zcash/zcash-mining-pools) — Pool-Listen und Vergleiche
- [Zcash Geldpolitik](/zcash-tech/zcash-monetary-policy) — Blockbelohnungen und Ausgabe
- [Wallets](/using-zcash/wallets) — Wähle eine Wallet für Auszahlungen
- [Zebra Full Node](/zcash-tech/zebra-full-node) — Betreibe deinen eigenen Knoten
- [minezec.org](https://minezec.org/) — datenschutzorientierter Leitfaden für Mining (zu Hause, gehostet, gemietet, Pools ohne Konto)
