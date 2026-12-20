<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Mining-Leitfaden: Mit persönlicher Hardware einem Mining-Pool beitreten

Richte deinen Equihash-ASIC (oder eine Hobby-GPU) auf einen Pool aus, teile die Arbeit mit anderen Minern und erhalte regelmäßige ZEC-Auszahlungen, statt jahrelang auf einen Solo-Block zu warten.

> **Weiterführende Lektüre**  
> Einen ergänzenden, datenschutzorientierten Praxisleitfaden zum Mining zu Hause (einschließlich 240-V-Stromversorgung und Wärmenutzung), zu Pools ohne Konto und KYC, abgeschirmten Auszahlungen, gehostetem Mining und Hashrate-Vermietung findest du unter [minezec.org](https://minezec.org/). Es handelt sich um eine unabhängige Community-Ressource.

## TL;DR

* Zcash verwendet [Equihash](/zcash-tech/equihash) als Proof of Work. ASICs dominieren das Netzwerk, daher sind GPUs hauptsächlich für Hobby-Miner und Tests geeignet.
* Solo-Mining findet bei kleinen Setups nur selten einen Block. Ein Pool bündelt die Hashrate und zahlt dir einen Anteil an jedem gefundenen Block aus.
* Du brauchst drei Dinge: eine Zcash-Wallet-Adresse für Auszahlungen, Mining-Hardware und Mining-Software (oder das integrierte Dashboard des ASICs).
* Bevorzuge für abgeschirmte Auszahlungen Unified-Adressen (`u1…`), sofern der Pool sie unterstützt. Schirme transparente Auszahlungen zeitnah ab.
* Pools unterscheiden sich durch Gebühren (typischerweise 0–3 %), Auszahlungsmethode (PPLNS, PPS+, TIDES usw.), Mindestauszahlung, Unterstützung abgeschirmter Auszahlungen und Serverstandort.
* Prüfe zuerst die Rentabilität: Strompreis, Hardwarekosten und der ZEC-Preis entscheiden darüber, ob sich Mining überhaupt lohnt.
* Fortgeschrittene Option: Betreibe deinen eigenen Zebra-Knoten und mine über dessen `getblocktemplate`-RPC.

## Kernerklärung

Beim Mining werden neue Zcash-Blöcke erzeugt. Miner versuchen, ein Equihash-Rätsel zu lösen. Die erste gültige Lösung fügt den nächsten Block hinzu und bringt die Blockbelohnung ein. Je mehr Hashrate du beisteuerst, desto häufiger gewinnst du. Beim heutigen Netzwerk würde ein einzelnes Heim-Mining-System jedoch fast nie allein gewinnen.

Ein Mining-Pool löst dieses Problem. Der Pool teilt jedem Miner kleinere Arbeitseinheiten zu, die Shares genannt werden. Jeder angenommene Share belegt, dass du Hashrate beigesteuert hast. Wenn jemand im Pool einen Block findet, wird die Belohnung entsprechend den Shares aufgeteilt. Du erhältst automatisch eine Auszahlung, sobald dein Guthaben den Mindestbetrag des Pools überschreitet.

Das Setup umfasst fünf Teile, die weiter unten Schritt für Schritt erklärt werden:

1. Eine Wallet-Adresse für den Empfang von Auszahlungen.
2. Hardware: in erster Linie ein Equihash-ASIC (GPUs nur für Hobby und Tests).
3. Einen Pool (Optionen mit und ohne Konto sind verfügbar).
4. Mining-Software, die auf den Stratum-Server des Pools ausgerichtet ist, mit `YOUR_ADDRESS.WORKER_NAME` als Benutzernamen.
5. Überwachung: angenommene Shares, Hashrate, Temperatur und nicht ausgezahltes Guthaben.

## Einleitung

Zcash (ZEC) ist eine datenschutzorientierte Kryptowährung, die beim Mining den Proof-of-Work-Algorithmus Equihash verwendet. Beim Mining von Zcash wird Rechenleistung eingesetzt, um komplexe mathematische Probleme zu lösen, Transaktionen zu validieren und das Netzwerk zu sichern. Dafür erhält man ZEC-Belohnungen. Aufgrund der hohen Schwierigkeit des Netzwerks wird Solo-Mining den meisten Nutzern nicht empfohlen. Einem Mining-Pool beizutreten ist der beste Weg, regelmäßige Belohnungen zu erzielen, indem du deine Hash-Leistung mit der anderer bündelst.

Dieser Leitfaden behandelt das Mining von Zcash mit persönlicher Hardware. ASICs sind deutlich effizienter als GPUs. Prüfe die Rentabilität mit einem Tool wie [WhatToMine](https://whattomine.com/) oder dem Rechner auf [minezec.org](https://minezec.org/calculator/), denn Stromkosten, Hardwarepreise und der ZEC-Preis beeinflussen das Ergebnis. Mining ist möglicherweise nicht für alle rentabel. Informiere dich über die örtlichen Vorschriften und Stromtarife.

### Blockzeit und Belohnungen

NU7 aktivierte ZIP 218. Dadurch verkürzt sich die Ziel-Blockzeit von 75 auf 25 Sekunden (3.456 Blöcke pro Tag), und die Blocksubvention beträgt 0,52083333 ZEC. Von jeder Subvention gehen 80 % an den Miner (~0,4167 ZEC), 12 % an einen von Coinholdern kontrollierten Fonds und 8 % an Zcash Community Grants. Die tägliche Ausgabe bleibt ungefähr so hoch wie vor NU7, da dreimal so viele Blöcke gefunden werden. Das Halving-Intervall beträgt 5.040.000 Blöcke. Den vollständigen Zeitplan findest du unter [Zcash Geldpolitik](/zcash-tech/zcash-monetary-policy).

Für Miner bedeutet das, dass Blöcke und Pool-Shares häufiger eintreffen und die jeweilige Belohnung kleiner ist. Dein erwarteter Anteil an der täglichen Belohnung hängt weiterhin von deiner Hashrate im Vergleich zum gesamten Netzwerk ab.

## Voraussetzungen

### Hardware

**ASIC-Mining (empfohlen):**

- Equihash-kompatible ASICs wie der Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) oder ältere Geräte der Z15-Serie.
- Aktuelle Equihash-ASICs in voller Größe benötigen normalerweise einen eigenen 200–240-V-Stromkreis (ähnlich einem Anschluss für einen Wäschetrockner). Plane eine Dauerlast und eine fachgerechte Elektroinstallation ein.
- Diese Geräte sind laut (~75 dB) und erzeugen erhebliche Wärme. Sie eignen sich für separate Bereiche wie eine Garage, Werkstatt oder den Außenbereich. In den kühleren Monaten kann die Wärme zum Heizen von Räumen genutzt werden.
- Kaufe bei seriösen Anbietern. Kleinere Geräte mit geringerem Stromverbrauch für den Heimgebrauch befinden sich in der Entwicklung. Prüfe vor dem Kauf die technischen Daten.

**GPU-Mining (nur für Hobby und Tests):**

- NVIDIA- oder AMD-GPUs mit mindestens 4 GB VRAM (z. B. RTX 3060 oder vergleichbar).
- Deutlich weniger effizient als ASICs. Systeme mit mehreren GPUs erreichen eine mäßige Hashrate, sind aber hinsichtlich der Rentabilität nicht wettbewerbsfähig.
- Erfordert ein geeignetes Motherboard, ein ausreichend dimensioniertes Netzteil und gute Kühlung.

**Allgemein:** Stabile Internetverbindung und ein Computer für Einrichtung und Überwachung. ASICs dominieren das Netzwerk.

### Software

- **Betriebssystem:** Windows 10/11 oder Linux (Ubuntu wird wegen seiner Stabilität empfohlen).
- **Mining-Software:**
  - Für ASICs: Verwende die integrierte Firmware bzw. das Dashboard des Herstellers (z. B. die Weboberfläche von Bitmain).
  - Für GPUs: lolMiner (unterstützt AMD/NVIDIA), GMiner oder miniZ (auf NVIDIA spezialisiert). Lade die Software aus offiziellen GitHub-Repos herunter (z. B. github.com/Lolliedieb/lolMiner-releases).
- **Wallet:** Eine Zcash-Wallet für den Empfang von Auszahlungen. Empfohlen:
  - Abgeschirmt / Unified: ZODL Wallet, Zingo (Mobil/Desktop), Zkool (Mobil/Desktop).
  - Bevorzuge für abgeschirmte Auszahlungen eine Unified-Adresse (`u1…`), sofern der Pool sie unterstützt.
  - Transparente Adressen (`t1…`) sind einfacher, aber weniger privat — schirme die Beträge zeitnah ab.
  - Lade Wallets von [wallets](/using-zcash/wallets) herunter. Sichere deine Seed-Phrase zuverlässig.

### Sonstiges

- **Strom:** Berechne die Kosten sorgfältig. Ein Z15 Pro verbraucht kontinuierlich etwa 2,8 kW.
- **Antivirus:** Deaktiviere es während der Einrichtung, da es Miner möglicherweise als Bedrohung einstuft.
- **Datenschutzhinweise:** Neu geschürfte Coins haben keine Kaufhistorie auf der Blockchain. Off-Chain-Daten wie Hardware-Kaufbelege, Stromrechnungen und die IP-Adresse, über die du dich mit dem Pool verbindest, können dennoch existieren. Bevorzuge nach Möglichkeit Pools ohne Konto und abgeschirmte Auszahlungen.

## Schritt-für-Schritt-Anleitung für den Beitritt zu einem Mining-Pool

### Schritt 1: Richte deine Zcash-Wallet ein

1. Lade eine Wallet von der offiziellen Zcash-Website [wallets](/using-zcash/wallets) herunter und installiere sie.
2. Erstelle eine neue Wallet und sichere deine Seed-Phrase zuverlässig.
3. Erzeuge eine Empfangsadresse. Bevorzuge für abgeschirmte Auszahlungen eine Unified-Adresse (`u1…`), sofern der Pool sie unterstützt. Notiere sie.
4. Wenn du eine transparente Adresse (`t1…`) verwendest, nutze sie nur für das Mining und schirme die Beträge zeitnah ab.

### Schritt 2: Bereite deine Hardware vor

**Für ASICs:**

1. Schließe den ASIC an einen geeigneten 200–240-V-Stromkreis und an Ethernet an.
2. Ermittle seine IP-Adresse mit einem Netzwerkscanner oder dem Tool des Herstellers.
3. Öffne das Web-Dashboard (die Standard-Zugangsdaten lauten oft root/root — ändere sie).

**Für GPUs (nur für Hobby):**

1. Baue GPUs in deinen PC ein und aktualisiere die Treiber (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Übertakte, wenn du Erfahrung damit hast (verwende MSI Afterburner für Stabilität; strebe für mehr Effizienz +100–200 beim Kerntakt und -500 beim Speichertakt an).

> **Warnung:** Achte auf ausreichende Belüftung. Beim Mining entsteht viel Wärme. Beginne mit einem kleinen Setup, um es zu testen.

### Schritt 3: Wähle einen Mining-Pool und tritt ihm bei

Mining-Pools verteilen die Arbeit und teilen die Belohnungen entsprechend der von dir beigesteuerten Hashrate auf. Wähle anhand der Gebühren (typischerweise 0–3 %), Auszahlungsmethode, Mindestauszahlung, Unterstützung abgeschirmter bzw. Unified-Adressen, Serverstandort (geringe Latenz), Zuverlässigkeit sowie der Frage, ob ein Konto oder KYC erforderlich ist.

**Pools, die von der Community genutzt werden.** Gebühren, Mindestauszahlungen und Regeln ändern sich — prüfe sie auf der jeweiligen Pool-Website:

- **2Miners** (zec.2miners.com): etwa 1 % Gebühr, PPLNS (Solo-Option verfügbar), keine Registrierung erforderlich.
- **F2Pool** (zec.f2pool.com): Auszahlung nach PPS+-Modell, Unterstützung mehrerer Coins.
- **ViaBTC** (zec.viabtc.com): PPS+/PPLNS-Optionen, weltweite Server.
- **AntPool** (zec.antpool.com): mit Bitmain verbunden, ASIC-freundlich.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): professioneller Zcash-Mining-Pool von Foundry Digital. Verwendet PPLNS-Auszahlungen und bietet transparente Belohnungsnachverfolgung sowie Support auf Unternehmensniveau. Besonders geeignet für institutionelle und große ASIC-Miner; eine Kontoverifizierung ist erforderlich.
- **Luxor**: etablierter Pool mit FPPS-Optionen.
- **Sovright** (mining.sovright.com): ein Zcash-Pool auf Basis von Stratum V2, der als öffentliches Testnetz betrieben wird. Noch keine echten ZEC-Auszahlungen. Betrachte ihn daher als Möglichkeit, dein Setup zu testen, nicht als Einnahmequelle. Weitere Informationen findest du im eigenen Abschnitt weiter unten.
- Weitere: Kryptex Pool, Sluicey und kleinere Optionen ohne Konto.

Ein datenschutzorientiertes Verzeichnis, das Pools ohne Konto bzw. KYC-freie Pools zuerst auflistet (darunter Optionen mit abgeschirmter Coinbase oder `u1`-Auszahlungen), findest du unter [minezec.org/pools](https://minezec.org/pools/). Bevorzuge nach Möglichkeit kleinere Pools, um die Dezentralisierung zu unterstützen. Prüfe die aktuellen Stratum-Endpunkte, Gebühren und Auszahlungsregeln immer auf der Website des jeweiligen Pools.

1. Besuche die Website des Pools (oder notiere dir bei Pools ohne Konto die Stratum-Adresse).
2. Erstelle ein Konto, falls erforderlich, oder verwende einfach deine Wallet-Adresse.
3. Gib deine Zcash-Wallet-Adresse für Auszahlungen an.
4. Notiere dir den Stratum-Server und den Port für deine Region.

### Schritt 4: Installiere und konfiguriere die Mining-Software

**Für ASICs (Beispiel: Bitmain Antminer):**

1. Melde dich beim Web-Dashboard an.
2. Öffne „Miner Configuration“.
3. Füge die Pool-Daten hinzu:
   - URL: `stratum+tcp://zec.2miners.com:1010` (oder den empfohlenen Endpunkt des Pools)
   - Benutzername: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Passwort: `x` (oder wie vom Pool angegeben)
4. Speichere die Änderungen und starte den Miner neu.

**Für GPUs (Beispiel: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Ersetze `YOUR_WALLET_ADDRESS` durch deine ZEC-Adresse und lege einen Workernamen fest. Verwende nach Möglichkeit Server in deiner Region (z. B. `eu.zec.2miners.com:1010`).

**Für andere Software (z. B. GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Test:** Lass den Miner 10–15 Minuten laufen und prüfe in der Konsole die angenommenen Shares und die Hashrate.

### Schritt 5: Starte das Mining und überwache es

1. Starte den Miner: Er verbindet sich mit dem Pool und beginnt, Shares einzureichen.
2. Überwache den Betrieb über:
   - Das Pool-Dashboard (bei Pools ohne Konto kannst du anhand der Wallet-Adresse suchen): Hashrate, nicht ausgezahltes Guthaben und Statistiken.
   - Die Softwarekonsole oder das ASIC-Dashboard: Fehler und Temperatur (innerhalb der vom Hersteller vorgegebenen Grenzwerte halten).
   - Tools: Verwende HiveOS oder SimpleMining OS zur Fernverwaltung von Mining-Systemen.
3. Auszahlungen: Die meisten Pools zahlen automatisch aus, sobald du den Mindestbetrag erreicht hast (z. B. 0,05 ZEC). Prüfe die Regeln des Pools.

### Überwachung des Foundry Zcash Pools

Für Nutzer des Foundry Zcash Pools:

- Überwache die Leistung der Miner über das Pool-Dashboard von Foundry.
- Prüfe:
  - Aktive Worker
  - Gemeldete Hashrate
  - Angenommene Shares
  - Geschätzte Belohnungen
  - Auszahlungsstatus

Da Foundry ein PPLNS-Belohnungsmodell verwendet, hängen die Mining-Belohnungen von den im Auswertungszeitraum des Pools beigesteuerten Shares ab und nicht allein von der momentanen Hashrate.

Empfohlene Vorgehensweisen zur Überwachung:

- Vergleiche die im ASIC-Dashboard angezeigte Hashrate mit der von Foundry gemeldeten Hashrate.
- Untersuche abgelehnte oder veraltete Shares sowie instabile Verbindungen.
- Sorge für eine stabile Netzwerkverbindung, denn Ausfallzeiten verringern die eingereichten Shares und potenziellen Belohnungen.

## Weitere Möglichkeiten, Hashrate zu nutzen

- **Gehostetes Mining:** Du besitzt die Maschine; eine Einrichtung kümmert sich um Strom, Kühlung und häufig auch Reparaturen. Den Pool und die Auszahlungsadresse wählst weiterhin du. Siehe [minezec.org gehostetes Mining](https://minezec.org/hosting/).
- **Hashrate-Vermietung:** Miete Equihash-Hashrate auf einem Marktplatz und richte sie auf einen Pool aus. Du brauchst keine eigene Hardware unterzubringen, aber die Kosten können die Einnahmen übersteigen und die Preise schwanken. Siehe [minezec.org Hashrate-Vermietung](https://minezec.org/rental/).

## Sovright: Testnetz-Pool und Relay-Netzwerk

Sovright (sovright.com) betreibt einen Stratum-Mining-Pool auf V2-Basis und ein separates Block-Relay-Netzwerk. Sie erfüllen unterschiedliche Aufgaben und werden daher in getrennten Abschnitten behandelt.

### Mining-Pool (mining.sovright.com)

Der Pool von Sovright läuft in einem öffentlichen Zcash-Testnetz (NU6, Stratum V2), nicht im Mainnet. Im Testnetz werden keine echten ZEC ausgezahlt. Verwende es zum Testen deiner Miner-Konfiguration, nicht zum Geldverdienen.

- Ein Konto ist für den Start nicht erforderlich. Richte einen CPU- oder ASIC-Equihash-Miner auf den Pool aus; deine Shares werden dann in einem Live-Dashboard angezeigt.
- Sovright veröffentlicht außerdem einen Open-Source-Stratum-V2-Proxy für Miner, die eigene Blockvorlagen auswählen möchten, statt nur die Aufträge des Pools anzunehmen:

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

- Auf der Transparenzseite von Sovright wird eine Richtlinie „alles einbeziehen“ für abgeschirmte Transaktionen angegeben. Einige Pools filtern solche Transaktionen heraus. Jeder Block erhält eine signierte Bestätigung, sodass sich die Richtlinie unabhängig überprüfen lässt.
- Erstelle ein Konto auf mining.sovright.com (Google oder Anmeldung per E-Mail), um deine eigenen Worker statt der Beispieldaten im Dashboard zu verfolgen.

### Relay-Netzwerk (relay.sovright.com)

Sovright betreibt außerdem ein öffentliches Block-Relay-Netzwerk im Zcash-Mainnet. Wenn ein Pool einen Block findet, entscheidet die Geschwindigkeit, mit der dieser Block den Rest des Netzwerks erreicht, darüber, wie oft er verwaist. Das bedeutet, dass er das Rennen um die Verbreitung verliert und die Belohnung dafür verfällt. Das Relay leitet Blöcke über vier Regionen weiter und verwendet dabei ein kompaktes Block-Relay mit Vorwärtsfehlerkorrektur.

Das öffentliche Dashboard zeigt die Auswirkungen live: In relayverbundenen Regionen treffen neue Blöcke deutlich schneller ein als über einfaches Peer-to-Peer-Gossip, das mindestens doppelt so lange braucht. Außerdem erfasst das Dashboard die aktuelle Verwaisungsrate des Netzwerks.

Diese Infrastruktur ist für Pool-Betreiber gedacht, nicht für einzelne Miner. Das Open-Source-Repository mining-infra von Sovright dokumentiert ein submitblock-Relay-Gateway, das gefundene Blöcke schneller als über das native P2P-Netzwerk in das Mesh einspeist. Um eine Verbindung herzustellen, wende dich direkt an Sovright (support@sovright.com), um Relay-Peer-Adressen und einen Authentifizierungsschlüssel zu erhalten.

## Mining mit deinem eigenen Zebra Knoten

Alles oben richtet deinen Miner auf den Pool einer anderen Person aus. Der andere Weg ist, selbst einen Knoten zu betreiben und deine Mining-Software dort nach Arbeit fragen zu lassen. Seit zcashd am 18. Juli 2026 eingestellt wurde, bedeutet das [Zebra](/zcash-tech/zebra-full-node), den Knoten, um den es in diesem Abschnitt geht.

Die Aufgabe von Zebra ist klein und klar umrissen: Es erstellt Blockvorlagen und nimmt gelöste Blöcke über seine RPC-Schnittstelle entgegen. Das Hashing übernimmt die Mining-Software, und die Aufteilung der Belohnungen unter mehreren Minern ist Aufgabe der Pool-Software. Ob Solo-Mining jemals einen Block findet, hängt davon ab, welchen Anteil an der Hashrate des Netzwerks du hast. Dieser Abschnitt versucht nicht, das einzuschätzen. Deshalb empfiehlt die Einführung auf dieser Seite den meisten Nutzern kein Solo-Mining.

Die Schritte folgen zwei Seiten im Zebra Book: [Mining Zcash mit Zebra](https://zebra.zfnd.org/user/mining.html) und [Mining mit Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html), wie sie am 8. Oktober 2026 vorlagen. Schlüsselnamen und Standardwerte ändern sich zwischen Versionen. Sieh deshalb im Book nach, bevor du dich darauf verlässt.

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

Zebra akzeptiert eine transparente P2PKH- oder P2SH-Adresse, eine Sapling-Adresse oder eine Unified Address. Bei einer Unified Address mit mehreren Empfängern heißt es im Book, Zebra zahle an einen einzelnen Empfänger: „mit Vorrang für Orchard, dann Sapling, dann transparent“.

Zwei optionale Schlüssel kommen in denselben Abschnitt `[mining]`:

| Schlüssel | Funktion | Begrenzung |
|---|---|---|
| `extra_coinbase_data` | Fügt nach der eigenen Markierung von Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) jedem von dir geminten Block einen öffentlichen Tag, etwa einen Poolnamen, zur Coinbase-Eingabe hinzu | 86 Bytes. Bei mehr „verweigert Zebra den Start“ |
| `miner_memo` | Fügt der Shielded-Ausgabe der Belohnung eine Shielded-Memo hinzu. Anders als `extra_coinbase_data` ist sie nicht öffentlich: Nur jemand mit einem Viewing Key für die Empfangsadresse kann sie lesen ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 Bytes. Funktioniert nur, wenn die Belohnung an einen Shielded-Empfänger geht. Bei einer transparenten Adresse „bleibt sie stillschweigend wirkungslos“ |

### Öffne den RPC-Port

Mining-Software kommuniziert über JSON-RPC mit Zebra. Das bleibt deaktiviert, bis du eine Adresse angibst, an der es Anfragen entgegennimmt ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ist der standardmäßige RPC-Port im Mainnet. `127.0.0.1` sorgt dafür, dass der Port nur vom selben Rechner aus erreichbar ist.

Seit Zebra 2.0.0 schützt ein Cookie den RPC-Port. Das Verfahren ähnelt dem von zcashd. Zebra schreibt das Cookie, wenn der RPC-Endpunkt startet, und löscht es beim Herunterfahren. Standardmäßig liegt die Datei im Cache-Verzeichnis von Zebra, zum Beispiel unter `/home/user/.cache/zebra/.cookie` auf Linux, und enthält eine Zeile:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` verschiebt die Datei. `rpc.enable_cookie_auth = false` deaktiviert die Prüfung und damit die einzige Authentifizierung des RPC-Ports: Alles, was den Port erreichen kann, kann dann RPC-Aufrufe senden.

### Starte Zebra und lass es synchronisieren

```bash
zebrad
```

Zebra liest die Konfiguration vom Standardspeicherort. Übergib `-c /path/to/zebrad.toml`, um eine andere Datei zu verwenden. Warte, bis die Synchronisierung abgeschlossen ist. Im Protokoll erscheint dann `sync_percent=100.000%` ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) behandelt Hardware und Speicherplatz.

### Teste es mit getblocktemplate

`getblocktemplate` ist der Aufruf, mit dem Mining-Software Arbeit abruft, und damit auch der schnellste Test ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Ersetze `__cookie__:PASSWORD` durch den Inhalt deiner Cookie-Datei:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Eine funktionierende Einrichtung gibt ein Objekt `result` mit den Feldern zurück, die ein Miner benötigt, darunter `previousblockhash`, `coinbasetxn`, `target` und `height`. Wenn du `extra_coinbase_data` festgelegt hast, erklärt das Book, wie du deinen Tag in `coinbasetxn.data` findest.

### Richte deine Mining-Software darauf aus

Gib deiner Mining- oder Pool-Software den RPC-Endpunkt `127.0.0.1:8232` sowie den Benutzernamen und das Passwort aus dem Cookie. Laut Book „unterstützt Zebra die RPC-Methoden, die zum Betrieb der meisten Mining-Pool-Software benötigt werden“ ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Beachte vor der Wahl einer Software diese zwei Hinweise aus dem Book:

- **s-nomp ist nur zum Testen gedacht.** Das Book bezeichnet die s-nomp-Einrichtung als „experimentell“ und sagt, s-nomp sei „nicht mit NU5 kompatibel, weshalb einige Mining-Funktionen deaktiviert sind“. Im [Testnet guide](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) steht außerdem, s-nomp sei „für NU5 und spätere Netzwerk-Upgrades nicht offiziell aktualisiert worden“. Für den produktiven Betrieb verweist das Book auf Pool-Software, die die aktuellen Upgrades unterstützt.
- **Zebra liefert einen fertig eingerichteten Software-Stack.** Das Repository Zebra enthält eine Compose-Konfiguration Docker unter [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining), die Zebra zusammen mit einem Mining-Pool und auf Wunsch einem CPU-Miner startet. Der Pool darin ist s-nomp und startet standardmäßig im Testnet. Betrachte ihn daher als Möglichkeit, die einzelnen Komponenten kennenzulernen.

### Der Weg über Docker

Der kürzeste Weg im Book ist das `zfnd/zebra`-Image Docker. Dabei werden die Adresse und der RPC-Port als Umgebungsvariablen übergeben ([Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Der folgende Befehl entspricht dem im Book, mit einer Änderung: Er veröffentlicht den RPC-Port nur an der Loopback-Adresse des Hosts, sodass andere Rechner ihn nicht erreichen können.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Damit wird ein Mainnet-Knoten gestartet, der P2P-Port (8233) auf dem Host Docker veröffentlicht und den RPC-Port (8232) nur vom Host selbst aus erreichbar macht. Gib das Cookie mit diesem Befehl aus:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **`0.0.0.0` in `ZEBRA_RPC__LISTEN_ADDR` behalten.** Das ist die Adresse, auf der Zebra im Container lauscht. Docker leitet einen veröffentlichten Port an die eigene Netzwerkschnittstelle des Containers weiter. Daher würde ein Zebra, das im Container auf `127.0.0.1` lauscht, die Verbindung nicht empfangen, auch nicht vom Host aus. Das `127.0.0.1:` vor `-p` sorgt dafür, dass der Port nicht im Netzwerk erreichbar ist.
- **Der Befehl im Buch** veröffentlicht den RPC-Port mit `-p 8232:8232`, wodurch er auf jeder Netzwerkschnittstelle des Hosts geöffnet wird.
- **Zum Üben auf Testnet** füge `-e ZEBRA_NETWORK__NETWORK="Testnet"` hinzu, setze `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, veröffentliche `-p 18233:18233` und `-p 127.0.0.1:18232:18232` und gib eine Testnet-Adresse an. Eine Mainnet-Adresse verhindert, dass Zebra auf Testnet startet, und umgekehrt.

Auszahlungen an Miner und die Wallet-Verwaltung sind nicht Teil dieses Abschnitts. Informationen zur Wallet findest du unter [Zallet](/zcash-tech/zallet).

## Tipps und bewährte Vorgehensweisen

- **Rentabilität:** Verwende Rechner (WhatToMine, [minezec.org calculator](https://minezec.org/calculator/)). Die Werte ändern sich mit dem Preis von ZEC, der Netzwerk-Hashrate und den Stromtarifen. Für Schätzungen dient ein Z15 Pro als aktuelle Referenzmaschine.
- **Datenschutz:** Bevorzuge Unified Addresses (`u1…`) und Pools ohne Konto. Schirme transparente Auszahlungen zeitnah ab. Vermeide die Wiederverwendung von Adressen.
- **Sicherheit:** Verwende starke Passwörter und aktiviere 2FA für Pools und Wallets. Gib niemals private Schlüssel weiter. Ändere die Standard-Zugangsdaten des ASIC.
- **Fehlerbehebung:** Wenn keine Shares eingehen, prüfe die Firewall, den Virenschutz und die Konfiguration. Tritt Foren bei, etwa [forum.zcashcommunity.com](https://forum.zcashcommunity.com) oder Reddit r/zec.
- **Überwachung:** Vergleiche die Hashrate im ASIC-Dashboard mit der vom Pool gemeldeten Hashrate. Untersuche abgelehnte oder veraltete Shares. Sorge für eine stabile Verbindung.
- **Umwelt:** Mining verbraucht Energie. Verwende nach Möglichkeit erneuerbare Energiequellen. In kälteren Regionen kann die Wiederverwendung der Wärme einen Teil der Kosten ausgleichen.
- **Aktualisierungen:** Zcash entwickelt sich ständig weiter. Prüfe offizielle Quellen auf Änderungen am Netzwerk.

## Verwandte Seiten

- [Zcash Mining-Pools](/using-zcash/zcash-mining-pools) — Pool-Listen und Vergleiche
- [Zcash Geldpolitik](/zcash-tech/zcash-monetary-policy) — Blockbelohnungen und Ausgabe
- [Wallets](/using-zcash/wallets) — Wähle eine Wallet für Auszahlungen
- [Zebra Full Node](/zcash-tech/zebra-full-node) — Betreibe deinen eigenen Knoten
- [minezec.org](https://minezec.org/) — Datenschutzorientierter Leitfaden zum Mining (zu Hause, gehostet, gemietet, Pools ohne Konto)
