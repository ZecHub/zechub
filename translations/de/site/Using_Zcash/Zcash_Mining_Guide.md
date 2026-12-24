<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Mining-Leitfaden: Einem Mining-Pool mit eigener Hardware beitreten

<<<<<<< HEAD
Richte deinen Equihash ASIC (oder eine Hobby-GPU) auf einen Pool aus, teile die Arbeit mit anderen Minern und erhalte regelmäßige ZEC Auszahlungen, statt jahrelang auf einen Solo-Block zu warten.

> **Weiterführende Lektüre**  
> Einen ergänzenden, datenschutzorientierten Praxisleitfaden zum Mining zu Hause (einschließlich 240-V-Stromversorgung und Wärmenutzung), zu Pools ohne Konto und KYC, abgeschirmten Auszahlungen, Hosted Mining und Hashrate-Miete findest du unter [minezec.org](https://minezec.org/). Es handelt sich um eine unabhängige Community-Ressource.

## Kurzfassung

* Zcash verwendet [Equihash](/zcash-tech/equihash) Proof of Work. ASICs dominieren das Netzwerk, daher sind GPUs hauptsächlich für Hobby-Miner und zum Testen geeignet.
* Beim Solo-Mining findet ein kleines Setup nur selten einen Block. Ein Pool bündelt die Hashrate und zahlt dir einen Anteil an jedem gefundenen Block aus.
* Du brauchst drei Dinge: eine Zcash Wallet-Adresse für Auszahlungen, Mining-Hardware und Mining-Software (oder das integrierte Dashboard des ASICs).
* Bevorzuge vereinheitlichte (`u1…`) Adressen für abgeschirmte Auszahlungen, sofern der Pool sie unterstützt. Schirme transparente Auszahlungen zeitnah ab.
* Pools unterscheiden sich durch Gebühren (üblicherweise 0–3 %), Auszahlungsmethode (PPLNS, PPS+, TIDES usw.), Mindestauszahlung, Unterstützung abgeschirmter Auszahlungen und Serverstandort.
* Prüfe zuerst die Rentabilität: Strompreis, Hardwarekosten und der ZEC-Preis entscheiden, ob sich Mining überhaupt lohnt.
* Fortgeschrittene Option: Betreibe deinen eigenen Zebra oder [Zakura](/zcash-tech/zakura-node) Knoten und mine über dessen `getblocktemplate` RPC.

## Grundlegende Erklärung

Beim Mining entstehen neue Zcash Blöcke. Miner wetteifern darum, ein Equihash-Rätsel zu lösen. Die erste gültige Lösung fügt den nächsten Block hinzu und bringt die Blockbelohnung ein. Je mehr Hashrate du beisteuerst, desto häufiger gewinnst du. Angesichts des heutigen Netzwerks würde ein einzelnes Gerät zu Hause aber fast nie selbst einen Block finden.

Ein Mining-Pool löst dieses Problem. Der Pool teilt jedem Miner kleinere Arbeitseinheiten zu, sogenannte Shares. Jeder akzeptierte Share belegt, dass du Hashrate beigetragen hast. Findet jemand im Pool einen Block, wird die Belohnung entsprechend den Shares aufgeteilt. Du wirst automatisch bezahlt, sobald dein Guthaben das Mindestguthaben des Pools überschreitet.

Der Ablauf besteht aus fünf Teilen, die weiter unten Schritt für Schritt behandelt werden:

1. Eine Wallet-Adresse, an die Auszahlungen gesendet werden.
2. Hardware: in erster Linie ein Equihash ASIC (GPUs nur für Hobby-Mining und Tests).
3. Ein Pool (es gibt Optionen mit und ohne Konto).
=======
Richte deinen Equihash ASIC (oder Hobby-GPU) auf einen Pool aus, teile die Arbeit mit anderen Minern und erhalte regelmäßige ZEC-Auszahlungen, statt jahrelang auf einen Solo-Block zu warten.

> **Weiterführende Lektüre**  
> Einen ergänzenden, auf Privatsphäre ausgerichteten Praxisleitfaden zum Mining zu Hause (einschließlich 240-V-Stromversorgung und Wärmerückgewinnung), Pools ohne Konto bzw. ohne KYC, Shielded-Auszahlungen, Hosted Mining und Hashrate-Miete findest du unter [minezec.org](https://minezec.org/). Es handelt sich um eine unabhängige Community-Ressource.

## Kurzfassung

* Zcash verwendet [Equihash](/zcash-tech/equihash) Proof of Work. ASICs dominieren das Netzwerk, daher sind GPUs hauptsächlich für Hobbyisten und Tests geeignet.
* Solo-Mining findet bei kleinen Setups nur selten einen Block. Ein Pool bündelt Hashrate und zahlt dir einen Anteil jedes gefundenen Blocks aus.
* Du brauchst drei Dinge: eine Zcash-Wallet-Adresse für Auszahlungen, Mining-Hardware und Mining-Software (oder das integrierte Dashboard des ASIC).
* Bevorzuge einheitliche (`u1…`) Adressen für Shielded-Auszahlungen, wenn der Pool sie unterstützt. Schirme transparente Auszahlungen zeitnah ab.
* Pools unterscheiden sich hinsichtlich Gebühr (typischerweise 0–3 %), Auszahlungsmethode (PPLNS, PPS+, TIDES usw.), Mindestauszahlung, Shielded-Unterstützung und Serverstandort.
* Prüfe zuerst die Rentabilität: Strompreis, Hardwarekosten und der ZEC-Preis entscheiden darüber, ob sich Mining überhaupt lohnt.
* Erweiterte Option: Betreibe deinen eigenen Zebra- oder [Zakura](/zcash-tech/zakura-node)-Knoten und mine über dessen `getblocktemplate` RPC.

## Grundlegende Erklärung

Mining ist der Prozess, durch den neue Zcash-Blöcke erstellt werden. Miner wetteifern darum, ein Equihash-Rätsel zu lösen; die erste gültige Lösung fügt den nächsten Block hinzu und erhält die Blockbelohnung. Je mehr Hashrate du beiträgst, desto häufiger gewinnst du, doch gegen das heutige Netzwerk würde ein einzelnes Heim-Rig fast nie allein gewinnen.

Ein Mining-Pool löst dieses Problem. Der Pool gibt jedem Miner kleinere Arbeitseinheiten, die Shares genannt werden. Jeder akzeptierte Share beweist, dass du Hashrate beigetragen hast. Wenn jemand im Pool einen Block findet, wird die Belohnung gemäß den Shares aufgeteilt, und du wirst automatisch ausgezahlt, sobald dein Guthaben das Pool-Minimum überschreitet.

Das Setup besteht aus fünf Teilen, die unten Schritt für Schritt behandelt werden:

1. Einer Wallet-Adresse zum Empfang von Auszahlungen.
2. Hardware: hauptsächlich ein Equihash ASIC (GPUs nur für Hobby/Tests).
3. Einem Pool (es gibt Optionen mit und ohne Konto).
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)
4. Mining-Software, die auf den Stratum-Server des Pools ausgerichtet ist, mit `YOUR_ADDRESS.WORKER_NAME` als Benutzernamen.
5. Überwachung: akzeptierte Shares, Hashrate, Temperatur und nicht ausgezahltes Guthaben.

## Einführung

<<<<<<< HEAD
Zcash (ZEC) ist eine datenschutzorientierte Kryptowährung, die beim Mining den Proof-of-Work-Algorithmus Equihash verwendet. Beim Mining von Zcash wird Rechenleistung eingesetzt, um komplexe mathematische Probleme zu lösen, Transaktionen zu validieren und das Netzwerk zu sichern. Im Gegenzug erhält man ZEC-Belohnungen. Aufgrund der hohen Schwierigkeit des Netzwerks ist Solo-Mining für die meisten Nutzer nicht empfehlenswert. Am besten lassen sich regelmäßige Belohnungen erzielen, indem du einem Mining-Pool beitrittst und deine Hashrate mit der anderer bündelst.

Dieser Leitfaden behandelt das Mining von Zcash mit eigener Hardware. ASICs sind wesentlich effizienter als GPUs. Prüfe die Rentabilität mit einem Tool wie [WhatToMine](https://whattomine.com/) oder dem Rechner auf [minezec.org](https://minezec.org/calculator/), denn Stromkosten, Hardwarepreise und der ZEC-Preis beeinflussen das Ergebnis. Mining ist möglicherweise nicht für alle rentabel. Informiere dich über lokale Vorschriften und Stromtarife.

### Blockzeit und Belohnungen

NU7 aktivierte ZIP 218. Dadurch verkürzt sich die angestrebte Blockzeit von 75 auf 25 Sekunden (3.456 Blöcke pro Tag), und die Blocksubvention wird auf 0.52083333 ZEC festgelegt. Von jeder Subvention gehen 80 % an den Miner (~0.4167 ZEC), 12 % an einen von Coinholdern kontrollierten Fonds und 8 % an Zcash Community Grants. Die tägliche Ausgabe bleibt ungefähr so hoch wie vor NU7, da dreimal so viele Blöcke gefunden werden. Das Halving-Intervall beträgt 5.040.000 Blöcke. Den vollständigen Zeitplan findest du unter [Zcash Geldpolitik](/start-here/zcash-monetary-policy).

Für Miner bedeutet das, dass Blöcke und Pool-Shares häufiger eintreffen, die jeweilige Belohnung aber kleiner ist. Dein erwarteter Anteil an der täglichen Belohnung hängt weiterhin von deiner Hashrate im Vergleich zum gesamten Netzwerk ab.
=======
Zcash (ZEC) ist eine datenschutzorientierte Kryptowährung, die für Mining den Equihash-Proof-of-Work-Algorithmus verwendet. Das Mining von Zcash umfasst den Einsatz von Rechenleistung zur Lösung komplexer mathematischer Probleme, die Validierung von Transaktionen und die Absicherung des Netzwerks im Austausch gegen ZEC-Belohnungen. Aufgrund der hohen Schwierigkeit des Netzwerks wird Solo-Mining für die meisten Nutzer nicht empfohlen. Der Beitritt zu einem Mining-Pool ist die beste Möglichkeit, durch die Bündelung deiner Hashleistung mit anderen regelmäßige Belohnungen zu erzielen.

Dieser Leitfaden konzentriert sich auf das Mining von Zcash mit eigener Hardware. ASICs sind weitaus effizienter als GPUs. Prüfe die Rentabilität mit einem Tool wie [WhatToMine](https://whattomine.com/) oder dem Rechner von [minezec.org](https://minezec.org/calculator/), da Stromkosten, Hardwarepreise und der ZEC-Preis das Ergebnis verändern. Mining ist möglicherweise nicht für jeden rentabel; informiere dich über lokale Vorschriften und Energietarife.

### Blockzeit und Belohnungen

NU7 aktivierte ZIP 218, wodurch die angestrebte Blockzeit von 75 Sekunden auf 25 Sekunden verkürzt wird (3.456 Blöcke pro Tag) und die Blocksubvention auf 0,52083333 ZEC festgelegt wird. Von jeder Subvention gehen 80 % an den Miner (~0,4167 ZEC), 12 % an einen von Coin-Inhabern kontrollierten Fonds und 8 % an Zcash Community Grants. Die tägliche Emission bleibt ungefähr gleich wie vor NU7, da Blöcke dreimal so häufig eintreffen. Das Halving-Intervall beträgt 5.040.000 Blöcke. Den vollständigen Zeitplan findest du unter [Zcash Geldpolitik](/start-here/zcash-monetary-policy).

Für einen Miner bedeutet dies, dass Blöcke und Pool-Shares häufiger eintreffen, jeweils mit einer geringeren Belohnung. Dein erwarteter Anteil an der täglichen Belohnung hängt weiterhin von deiner Hashrate im Vergleich zum gesamten Netzwerk ab.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Anforderungen

### Hardware

**ASIC-Mining (empfohlen):**

<<<<<<< HEAD
- Mit Equihash kompatible ASICs wie der Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) oder ältere Geräte der Z15-Serie.
- Aktuelle Equihash ASICs in voller Größe benötigen in der Regel einen eigenen Stromkreis mit 200–240 V (ähnlich einem Trockneranschluss). Plane eine dauerhafte Belastung und eine fachgerechte Elektroinstallation ein.
- Diese Geräte sind laut (~75 dB) und erzeugen erhebliche Wärme. Sie eignen sich für separate Räume wie eine Garage, Werkstatt oder den Außenbereich. In den kühleren Monaten kann die Wärme zum Beheizen von Räumen genutzt werden.
- Kaufe bei seriösen Anbietern. Kleinere Geräte mit geringerem Stromverbrauch für den Heimgebrauch sind in Entwicklung. Überprüfe vor dem Kauf die technischen Daten.
=======
- Equihash-kompatible ASICs wie der Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) oder frühere Geräte der Z15-Serie.
- Aktuelle Equihash-ASICs in voller Größe benötigen typischerweise einen eigenen 200–240-V-Stromkreis (ähnlich einer Trocknersteckdose). Plane für Dauerlast und eine ordnungsgemäße Elektroinstallation.
- Diese Geräte sind laut (~75 dB) und erzeugen erhebliche Wärme. Sie eignen sich für eigene Bereiche wie eine Garage, Werkstatt oder den Außenbereich. Die Wärme kann in kühleren Monaten zum Heizen wiederverwendet werden.
- Kaufe bei seriösen Quellen. Kleinere Heimgeräte mit geringerem Stromverbrauch befinden sich in Entwicklung; überprüfe die Spezifikationen vor dem Kauf.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

**GPU-Mining (nur Hobby / Tests):**

<<<<<<< HEAD
- NVIDIA- oder AMD-GPUs mit mindestens 4 GB VRAM (z. B. RTX 3060 oder ähnlich).
- Weitaus weniger effizient als ASICs. Rigs mit mehreren GPUs können eine moderate Hashrate erreichen, sind aber wirtschaftlich nicht konkurrenzfähig.
- Erfordert ein geeignetes Mainboard, ein ausreichend dimensioniertes Netzteil und gute Kühlung.

**Allgemein:** Stabile Internetverbindung und ein Computer für Einrichtung und Überwachung. ASICs dominieren das Netzwerk.
=======
- NVIDIA- oder AMD-GPUs mit mindestens 4 GB VRAM (z. B. RTX 3060 oder vergleichbar).
- Weitaus weniger effizient als ASICs. Multi-GPU-Rigs können bescheidene Hashraten erreichen, sind aber hinsichtlich der Rentabilität nicht konkurrenzfähig.
- Erfordert ein geeignetes Mainboard, ein ausreichendes Netzteil und gute Kühlung.

**Allgemein:** Stabiles Internet und einen Computer für Einrichtung/Überwachung. ASICs dominieren das Netzwerk.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Software

- **Betriebssystem:** Windows 10/11 oder Linux (Ubuntu wird für Stabilität empfohlen).
- **Mining-Software:**
<<<<<<< HEAD
  - Für ASICs: Verwende die integrierte Firmware bzw. das Dashboard des Herstellers (z. B. die Weboberfläche von Bitmain).
  - Für GPUs: lolMiner (unterstützt AMD/NVIDIA), GMiner oder miniZ (auf NVIDIA spezialisiert). Lade die Software aus offiziellen GitHub-Repos herunter (z. B. github.com/Lolliedieb/lolMiner-releases).
- **Wallet:** Eine Zcash Wallet für den Empfang von Auszahlungen. Empfohlen:
  - Abgeschirmt / vereinheitlicht: ZODL Wallet, Zingo (Mobilgerät/Desktop), Zkool (Mobilgerät/Desktop).
  - Bevorzuge eine vereinheitlichte Adresse (`u1…`) für abgeschirmte Auszahlungen, sofern der Pool sie unterstützt.
  - Transparente (`t1…`) Adressen sind einfacher, bieten aber weniger Datenschutz — schirme die Beträge zeitnah ab.
  - Lade die Wallet unter [wallets](/using-zcash/wallets) herunter. Sichere deine Seed-Phrase an einem sicheren Ort.

### Sonstiges

- **Strom:** Berechne die Kosten sorgfältig. Ein Z15 Pro verbraucht kontinuierlich etwa 2,8 kW.
- **Antivirus:** Deaktiviere es während der Einrichtung, da Mining-Software als Bedrohung eingestuft werden kann.
- **Datenschutzhinweise:** Neu geminte Coins haben keine Kaufhistorie auf der Blockchain. Außerhalb der Blockchain können dennoch Informationen anfallen, etwa Hardware-Kaufbelege, Stromrechnungen und die IP-Adresse, über die du dich mit dem Pool verbindest. Bevorzuge nach Möglichkeit Pools ohne Konto und abgeschirmte Auszahlungen.
=======
  - Für ASICs: Verwende die integrierte Firmware/das Dashboard des Herstellers (z. B. die Weboberfläche von Bitmain).
  - Für GPUs: lolMiner (unterstützt AMD/NVIDIA), GMiner oder miniZ (mit Fokus auf NVIDIA). Lade sie aus offiziellen GitHub-Repos herunter (z. B. github.com/Lolliedieb/lolMiner-releases).
- **Wallet:** Eine Zcash-Wallet zum Empfang von Auszahlungen. Empfohlen:
  - Shielded / einheitlich: ZODL Wallet, Zingo (Mobil/Desktop), Zkool (Mobil/Desktop).
  - Bevorzuge eine einheitliche Adresse (`u1…`) für Shielded-Auszahlungen, wenn der Pool sie unterstützt.
  - Transparente (`t1…`) Adressen sind einfacher, aber weniger privat — schirme sie zeitnah ab.
  - Lade sie von [wallets](/using-zcash/wallets) herunter. Sichere deine Seed-Phrase sicher.

### Sonstiges

- **Strom:** Berechne die Kosten sorgfältig. Ein Z15 Pro zieht kontinuierlich ~2,8 kW.
- **Antivirus:** Während der Einrichtung deaktivieren, da es Miner möglicherweise als Bedrohung kennzeichnet.
- **Hinweise zur Privatsphäre:** Neu geminte Coins haben keine Kaufhistorie on-chain. Off-chain-Signale (Kaufbelege für Hardware, Stromrechnungen, IP-Adresse beim Pool) können dennoch vorhanden sein. Bevorzuge, wenn praktikabel, Pools ohne Konto und Shielded-Auszahlungen.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Schritt-für-Schritt-Anleitung zum Beitritt zu einem Mining-Pool

### Schritt 1: Richte deine Zcash-Wallet ein

<<<<<<< HEAD
1. Lade eine Wallet von der offiziellen Zcash-Website herunter und installiere sie: [wallets](/using-zcash/wallets).
2. Erstelle eine neue Wallet und sichere deine Seed-Phrase an einem sicheren Ort.
3. Erzeuge eine Empfangsadresse. Bevorzuge eine vereinheitlichte (`u1…`) Adresse für abgeschirmte Auszahlungen, sofern der Pool sie unterstützt. Notiere sie.
4. Wenn du eine transparente Adresse (`t1…`) verwendest, nutze sie nur fürs Mining und schirme die Beträge zeitnah ab.
=======
1. Lade eine Wallet von der offiziellen Zcash-Website [wallets](/using-zcash/wallets) herunter und installiere sie.
2. Erstelle eine neue Wallet und sichere deine Seed-Phrase sicher.
3. Erstelle eine Empfangsadresse. Bevorzuge für Shielded-Auszahlungen eine einheitliche (`u1…`) Adresse, falls der Pool sie unterstützt. Notiere sie.
4. Wenn du eine transparente Adresse (`t1…`) verwendest, nutze sie nur für Mining und schirme die Mittel zeitnah ab.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Schritt 2: Bereite deine Hardware vor

**Für ASICs:**

<<<<<<< HEAD
1. Schließe den ASIC an einen geeigneten 200–240-V-Stromkreis und per Ethernet an.
2. Ermittle seine IP-Adresse mithilfe eines Netzwerkscanners oder des Hersteller-Tools.
3. Öffne das Web-Dashboard (die Standard-Zugangsdaten lauten häufig root/root — ändere sie).

**Für GPUs (nur für Hobby-Mining):**

1. Baue die GPUs in deinen PC ein und aktualisiere die Treiber (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Übertakte die GPUs, falls du damit Erfahrung hast (verwende MSI Afterburner für mehr Stabilität; als Richtwert: +100–200 beim Kerntakt und -500 beim Speichertakt für eine höhere Effizienz).

> **Warnung:** Achte auf ausreichende Belüftung. Mining erzeugt viel Wärme. Beginne mit einem kleinen Setup und teste es.
=======
1. Schließe den ASIC an einen geeigneten 200–240-V-Stromkreis und Ethernet an.
2. Ermittle seine IP-Adresse mit einem Netzwerkscanner oder dem Tool des Herstellers.
3. Öffne das Web-Dashboard (die Standard-Zugangsdaten sind oft root/root — ändere sie).

**Für GPUs (nur Hobby):**

1. Installiere GPUs in deinem PC und aktualisiere die Treiber (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Übertakte bei Erfahrung (verwende MSI Afterburner für Stabilität; strebe für Effizienz +100–200 Core Clock und -500 Speicher an).

> **Warnung:** Sorge für eine angemessene Belüftung. Mining erzeugt erhebliche Wärme. Beginne klein, um zu testen.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Schritt 3: Wähle einen Mining-Pool aus und tritt ihm bei

<<<<<<< HEAD
Mining-Pools verteilen die Arbeit und teilen die Belohnungen entsprechend deiner beigetragenen Hashrate. Wähle einen Pool anhand der Gebühren (üblicherweise 0–3 %), Auszahlungsmethode, Mindestauszahlung, Unterstützung abgeschirmter bzw. vereinheitlichter Adressen, Serverstandort (geringe Latenz), Zuverlässigkeit und der Frage, ob ein Konto oder KYC erforderlich ist.

**Von der Community genutzte Pools.** Gebühren, Mindestauszahlungen und Regeln ändern sich — prüfe die Angaben auf der Website des jeweiligen Pools:

- **2Miners** (zec.2miners.com): ~1 % Gebühr, PPLNS (Solo-Option verfügbar), keine Registrierung erforderlich.
- **F2Pool** (zec.f2pool.com): PPS+-ähnliches Modell, Unterstützung mehrerer Coins.
- **ViaBTC** (zec.viabtc.com): Optionen für PPS+/PPLNS, globale Server.
- **AntPool** (zec.antpool.com): mit Bitmain verbunden, ASIC-freundlich.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Professioneller Zcash-Mining-Pool von Foundry Digital. Verwendet PPLNS-Auszahlungen und bietet transparente Nachverfolgung der Belohnungen sowie Support auf Unternehmensniveau. Eignet sich am besten für institutionelle Miner und große ASIC-Setups; eine Kontoverifizierung ist erforderlich.
- **Luxor**: Etablierter Pool mit FPPS-Optionen.
- **Sovright** (mining.sovright.com): Ein Zcash-Pool auf Basis von Stratum V2, der als öffentlicher Testnet-Pool betrieben wird. Es gibt noch keine echten ZEC-Auszahlungen. Sieh ihn daher als Möglichkeit, dein Setup zu testen, nicht als Einnahmequelle. Weitere Informationen findest du im entsprechenden Abschnitt weiter unten.
- Weitere: Kryptex Pool, Sluicey und kleinere Optionen ohne Konto.

Ein datenschutzorientiertes Verzeichnis, das Pools ohne Konto und KYC zuerst aufführt (einschließlich Optionen mit abgeschirmter Coinbase oder `u1`-Auszahlungen), findest du unter [minezec.org/pools](https://minezec.org/pools/). Bevorzuge nach Möglichkeit kleinere Pools, um die Dezentralisierung zu unterstützen. Überprüfe die aktuellen Stratum-Endpunkte, Gebühren und Auszahlungsregeln immer auf der Website des jeweiligen Pools.
=======
Mining-Pools verteilen Arbeit und teilen Belohnungen anhand deiner beigetragenen Hashrate. Wähle anhand von Gebühren (typischerweise 0–3 %), Auszahlungsmethode, Mindestauszahlung, Shielded-/Einheitlich-Unterstützung, Serverstandort (geringe Latenz), Zuverlässigkeit und der Frage, ob ein Konto oder KYC erforderlich ist.

**Pools, die von der Community genutzt werden.** Gebühren, Auszahlungsmindestbeträge und Regeln ändern sich — bestätige sie auf der Website jedes Pools:

- **2Miners** (zec.2miners.com): ~1 % Gebühr, PPLNS (Solo-Option verfügbar), keine Registrierung erforderlich.
- **F2Pool** (zec.f2pool.com): PPS+-Stil, Multi-Coin-Unterstützung.
- **ViaBTC** (zec.viabtc.com): PPS+/PPLNS-Optionen, globale Server.
- **AntPool** (zec.antpool.com): mit Bitmain verbunden, ASIC-freundlich.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Professioneller Zcash-Mining-Pool von Foundry Digital. Verwendet PPLNS-Auszahlungen, bietet transparente Nachverfolgung von Belohnungen und Support auf Enterprise-Niveau. Am besten geeignet für institutionelle und großskalige ASIC-Miner; erfordert eine Kontoverifizierung.
- **Luxor**: Etablierter Pool mit FPPS-Optionen.
- **Sovright** (mining.sovright.com): Ein Zcash-Pool, der auf Stratum V2 basiert und als öffentliches Testnet betrieben wird. Es gibt noch keine echten ZEC-Auszahlungen, behandle ihn daher als Möglichkeit, dein Setup zu testen, nicht als Einnahmequelle. Details findest du im entsprechenden Abschnitt unten.
- Andere: Kryptex Pool, Sluicey und kleinere Optionen ohne Konto.

Ein datenschutzorientiertes Verzeichnis, das Pools ohne Konto bzw. ohne KYC zuerst aufführt (einschließlich Optionen mit Shielded-Coinbase oder `u1`-Auszahlungen), findest du unter [minezec.org/pools](https://minezec.org/pools/). Bevorzuge kleinere Pools, wenn praktikabel, um die Dezentralisierung zu unterstützen. Überprüfe aktuelle Stratum-Endpunkte, Gebühren und Auszahlungsregeln stets auf der Website des jeweiligen Pools.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

1. Besuche die Website des Pools (oder notiere die Stratum-Adresse für Pools ohne Konto).
2. Erstelle bei Bedarf ein Konto oder verwende einfach deine Wallet-Adresse.
<<<<<<< HEAD
3. Hinterlege deine Zcash Wallet-Adresse für Auszahlungen.
=======
3. Füge deine Zcash-Wallet-Adresse für Auszahlungen hinzu.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)
4. Notiere dir den Stratum-Server und Port des Pools für deine Region.

### Schritt 4: Installiere und konfiguriere Mining-Software

**Für ASICs (Beispiel: Bitmain Antminer):**

1. Melde dich beim Web-Dashboard an.
<<<<<<< HEAD
2. Öffne die Miner-Konfiguration.
3. Füge die Pool-Details hinzu:
   - URL: `stratum+tcp://zec.2miners.com:1010` (oder den empfohlenen Endpunkt des Pools)
   - Benutzername: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Passwort: `x` (oder wie vom Pool angegeben)
4. Speichere die Einstellungen und starte den Miner neu.
=======
2. Gehe zu Miner Configuration.
3. Füge Pool-Details hinzu:
   - URL: `stratum+tcp://zec.2miners.com:1010` (oder den vom Pool empfohlenen Endpunkt)
   - Benutzername: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Passwort: `x` (oder wie vom Pool angegeben)
4. Speichere und starte den Miner neu.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

**Für GPUs (Beispiel: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

<<<<<<< HEAD
Ersetze `YOUR_WALLET_ADDRESS` durch deine ZEC-Adresse und lege einen Worker-Namen fest. Verwende nach Möglichkeit regionale Server (z. B. `eu.zec.2miners.com:1010`).
=======
Ersetze `YOUR_WALLET_ADDRESS` durch deine ZEC-Adresse und lege einen Worker-Namen fest. Verwende regionale Server, falls verfügbar (z. B. `eu.zec.2miners.com:1010`).
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

**Für andere Software (z. B. GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

<<<<<<< HEAD
**Test:** Lass den Miner 10–15 Minuten laufen. Prüfe in der Konsole, ob Shares akzeptiert werden und welche Hashrate erreicht wird.
=======
**Test:** Lass sie 10–15 Minuten laufen; prüfe die Konsole auf akzeptierte Shares und Hashrate.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Schritt 5: Starte das Mining und überwache den Betrieb

1. Starte den Miner: Er verbindet sich mit dem Pool und beginnt, Shares einzureichen.
<<<<<<< HEAD
2. Überwache den Betrieb über:
   - Das Pool-Dashboard (bei Pools ohne Konto kannst du nach der Wallet-Adresse suchen): Hashrate, nicht ausgezahltes Guthaben und Statistiken.
   - Die Software-Konsole oder das ASIC-Dashboard: Fehler und Temperatur (innerhalb der Herstellergrenzen halten).
   - Tools: Verwende HiveOS oder SimpleMining OS zur Fernverwaltung des Mining-Rigs.
3. Auszahlungen: Die meisten Pools zahlen automatisch aus, sobald du den Mindestbetrag erreichst (z. B. 0,05 ZEC). Prüfe die Pool-Regeln.
=======
2. Überwache über:
   - Pool-Dashboard (bei Pools ohne Konto per Wallet-Adresse aufrufen): Hashrate, nicht ausgezahltes Guthaben und Statistiken.
   - Software-Konsole oder ASIC-Dashboard: Fehler, Temperatur (innerhalb der Herstellergrenzen halten).
   - Tools: Verwende HiveOS oder SimpleMining OS für die Fernverwaltung von Rigs.
3. Auszahlungen: Die meisten Pools zahlen automatisch aus, wenn du das Minimum erreichst (z. B. 0,05 ZEC). Prüfe die Pool-Regeln.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Überwachung des Foundry Zcash Pools

Für Nutzer des Foundry Zcash Pools:

<<<<<<< HEAD
- Überwache die Leistung der Miner über das Foundry-Pool-Dashboard.
=======
- Überwache die Miner-Leistung über das Foundry-Pool-Dashboard.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)
- Prüfe:
  - Aktive Worker
  - Gemeldete Hashrate
  - Akzeptierte Shares
  - Geschätzte Belohnungen
  - Auszahlungsstatus

<<<<<<< HEAD
Da Foundry ein PPLNS-Belohnungsmodell verwendet, hängen die Mining-Belohnungen von den beigetragenen Shares innerhalb des Belohnungszeitraums des Pools ab, nicht allein von der momentanen Hashrate.
=======
Da Foundry ein PPLNS-Belohnungsmodell verwendet, hängen Mining-Belohnungen von den beigetragenen Shares über das Belohnungsfenster des Pools ab und nicht allein von der momentanen Hashrate.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

Empfohlene Überwachungspraktiken:

<<<<<<< HEAD
- Vergleiche die im ASIC-Dashboard angezeigte Hashrate mit der von Foundry gemeldeten Hashrate.
- Untersuche abgelehnte oder veraltete Shares sowie Verbindungsprobleme.
- Sorge für eine stabile Netzwerkverbindung, da Ausfallzeiten die Zahl der eingereichten Shares und damit die möglichen Belohnungen verringern.

## Weitere Möglichkeiten, Hashrate zu nutzen

- **Hosted Mining:** Du besitzt das Gerät, während sich eine Anlage um Stromversorgung, Kühlung und häufig auch Reparaturen kümmert. Den Pool und die Auszahlungsadresse wählst weiterhin du aus. Siehe [minezec.org Hosted Mining](https://minezec.org/hosting/).
- **Hashrate-Miete:** Miete Equihash-Hashrate auf einem Marktplatz und richte sie auf einen Pool aus. Du brauchst keine eigene Hardware unterzubringen, aber die Kosten können die Einnahmen übersteigen und die Preise schwanken. Siehe [minezec.org Hashrate-Miete](https://minezec.org/rental/).

## Sovright: Testnet-Pool und Relay-Netzwerk

Sovright (sovright.com) betreibt einen Stratum-V2-Mining-Pool und ein separates Block-Relay-Netzwerk. Beide erfüllen unterschiedliche Aufgaben und werden daher weiter unten getrennt behandelt.

### Mining-Pool (mining.sovright.com)

Der Pool von Sovright läuft auf einem öffentlichen Zcash-Testnet (NU6, Stratum V2), nicht auf dem Mainnet. Auf dem Testnet werden keine echten ZEC ausgezahlt. Nutze es, um deine Miner-Konfiguration zu testen, nicht um Einnahmen zu erzielen.

- Für den Einstieg ist kein Konto erforderlich. Richte einen CPU- oder ASIC-Equihash-Miner auf den Pool aus. Deine Shares werden dann auf einem Live-Dashboard angezeigt.
- Sovright veröffentlicht außerdem einen quelloffenen Stratum-V2-Proxy für Miner, die eigene Blockvorlagen auswählen möchten, statt einfach die Aufträge des Pools zu übernehmen:
=======
- Vergleiche die Hashrate des ASIC-Dashboards mit der von Foundry gemeldeten Hashrate.
- Untersuche abgelehnte Shares, veraltete Shares oder instabile Verbindungen.
- Sorge für eine stabile Netzwerkverbindung, da Ausfallzeiten eingereichte Shares und potenzielle Belohnungen verringern.

## Andere Möglichkeiten, Hashrate zu erhalten

- **Hosted Mining:** Du besitzt die Maschine; eine Einrichtung übernimmt Strom, Kühlung und oft auch Reparaturen. Du wählst weiterhin den Pool und die Auszahlungsadresse. Siehe [minezec.org Hosted Mining](https://minezec.org/hosting/).
- **Hashrate-Miete:** Miete Equihash-Hashrate auf einem Marktplatz und richte sie auf einen Pool aus. Es muss keine Hardware untergebracht werden, aber die Kosten können die Einnahmen übersteigen und Preise schwanken. Siehe [minezec.org Hashrate-Miete](https://minezec.org/rental/).

## Sovright: Testnet-Pool und Relay-Netzwerk

Sovright (sovright.com) betreibt einen Stratum V2-Mining-Pool und ein separates Block-Relay-Netzwerk. Sie erfüllen unterschiedliche Aufgaben und werden daher unten getrennt behandelt.

### Mining-Pool (mining.sovright.com)

Der Pool von Sovright läuft auf einem öffentlichen Zcash-Testnet (NU6, Stratum V2), nicht auf dem Mainnet. Das Testnet zahlt keine echten ZEC aus. Nutze es, um deine Miner-Konfiguration zu testen, nicht um Geld zu verdienen.

- Zum Start ist kein Konto erforderlich. Richte einen CPU- oder ASIC-Equihash-Miner auf den Pool aus, und deine Shares erscheinen auf einem Live-Dashboard.
- Sovright veröffentlicht außerdem einen Open-Source-Stratum-V2-Proxy für Miner, die ihre eigenen Blockvorlagen wählen möchten, statt nur die Jobs des Pools zu übernehmen:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Richte deinen Miner auf den Proxy statt direkt auf den Pool aus:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  und verwende einen Worker-Namen wie `yourname.rig1`.

<<<<<<< HEAD
- Auf der Transparenzseite von Sovright steht, dass abgeschirmte Transaktionen nach dem Prinzip „alles einschließen“ behandelt werden, anders als bei manchen Pools, die sie herausfiltern. Für jeden Block wird eine signierte Bestätigung erstellt, damit sich die Richtlinie unabhängig überprüfen lässt.
- Erstelle unter mining.sovright.com ein Konto (Google oder Anmeldung per E-Mail), um deine eigenen Worker statt der Beispieldaten im Dashboard zu verfolgen.

### Relay-Netzwerk (relay.sovright.com)

Sovright betreibt außerdem ein öffentliches Block-Relay-Netzwerk auf dem Zcash-Mainnet. Wenn ein Pool einen Block findet, entscheidet die Geschwindigkeit, mit der dieser Block den Rest des Netzwerks erreicht, wie oft er verwaist. Das bedeutet, dass er das Rennen um die Verbreitung verliert und die Belohnung für ihn entfällt. Das Relay leitet Blöcke mithilfe kompakter Blockweiterleitung mit Vorwärtsfehlerkorrektur über vier Regionen weiter.

Das öffentliche Dashboard zeigt die Auswirkungen in Echtzeit: In Regionen mit Relay-Verbindung treffen neue Blöcke deutlich weniger als halb so spät ein wie beim einfachen Peer-to-Peer-Gossip. Außerdem erfasst das Dashboard die aktuelle Verwaisungsrate des Netzwerks.

Diese Infrastruktur ist für Pool-Betreiber gedacht, nicht für einzelne Miner. Das quelloffene Mining-Infrastruktur-Repository von Sovright dokumentiert ein submitblock-Relay-Gateway, das gefundene Blöcke schneller als über natives P2P in das Netzwerk einspeist. Um eine Verbindung herzustellen, wende dich direkt an Sovright (support@sovright.com), um Relay-Peer-Adressen und einen Authentifizierungsschlüssel zu erhalten.

## Mining mit deinem eigenen Zebra Knoten

Alles oben richtet deinen Miner auf den Pool einer anderen Person aus. Die andere Möglichkeit ist, selbst einen Knoten zu betreiben und deine Mining-Software dort nach Arbeit fragen zu lassen. Seit zcashd am 18. Juli 2026 eingestellt wurde, bedeutet das [Zebra](/zcash-tech/zebra-full-node), den Knoten, um den es in diesem Abschnitt geht.

Der Aufgabenbereich von Zebra ist klein und klar umrissen: Es erstellt Blockvorlagen und nimmt gelöste Blöcke über seine RPC-Schnittstelle an. Das Hashing übernimmt die Mining-Software, und die Verteilung der Belohnungen unter mehreren Minern ist Aufgabe der Pool-Software. Ob Solo-Mining jemals einen Block findet, hängt von deinem Anteil an der Hashrate des Netzwerks ab; dieser Abschnitt versucht nicht, ihn einzuschätzen. Deshalb empfiehlt die Einführung dieser Seite Solo-Mining den meisten Nutzern nicht.

Die Schritte folgen zwei Seiten im Zebra-Book: [Mining Zcash mit Zebra](https://zebra.zfnd.org/user/mining.html) und [Mining mit Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html), und zwar in dem Stand vom 8. Oktober 2026. Schlüsselbezeichnungen und Standardwerte ändern sich zwischen Versionen. Prüfe daher das Book, bevor du dich darauf verlässt.

### Adresse für den Erhalt der Belohnung festlegen
=======
- Die Transparenzseite von Sovright beschreibt eine „Include-all“-Richtlinie für Shielded-Transaktionen, anders als einige Pools, die sie herausfiltern. Jeder Block erhält eine signierte Bescheinigung, damit die Richtlinie unabhängig überprüft werden kann.
- Erstelle ein Konto auf mining.sovright.com (Google- oder E-Mail-Anmeldung), um deine eigenen Worker statt der Beispiel-Dashboard-Daten nachzuverfolgen.

### Relay-Netzwerk (relay.sovright.com)

Sovright betreibt separat ein öffentliches Block-Relay-Netzwerk auf dem Zcash-Mainnet. Wenn ein Pool einen Block findet, bestimmt die Geschwindigkeit, mit der dieser Block den Rest des Netzwerks erreicht, wie oft er verwaist — also das Rennen um die Weiterleitung verliert und seine Belohnung verloren geht. Das Relay leitet Blöcke über vier Regionen hinweg mit kompaktem Block-Relay und Vorwärtsfehlerkorrektur weiter.

Das öffentliche Dashboard zeigt den Effekt live: Mit dem Relay verbundene Regionen sehen neue Blöcke in deutlich weniger als der Hälfte der Zeit, die einfaches Peer-to-Peer-Gossip benötigt, und das Dashboard verfolgt die aktuelle Verwaisungsrate des Netzwerks.

Dies ist Infrastruktur für Pool-Betreiber, nicht für einzelne Miner. Das Open-Source-Repository mining-infra von Sovright dokumentiert ein Submitblock-Relay-Gateway, um gefundene Blöcke schneller als über natives P2P in das Mesh einzuspeisen. Um dich zu verbinden, kontaktiere Sovright direkt (support@sovright.com), um Relay-Peer-Adressen und einen Auth-Key zu erhalten.

## Mining gegen deinen eigenen Zebra-Knoten

Alles oben richtet deinen Miner auf den Pool einer anderen Person aus. Die andere Möglichkeit besteht darin, selbst einen Knoten zu betreiben und deine Mining-Software ihn nach Arbeit fragen zu lassen. Seit zcashd am 18. Juli 2026 eingestellt wurde, bedeutet das [Zebra](/zcash-tech/zebra-full-node), den Knoten, den dieser Abschnitt behandelt.

Der Anteil von Zebra ist klein und spezifisch: Es erstellt Blockvorlagen und akzeptiert gelöste Blöcke über seine RPC-Schnittstelle. Das Hashing übernimmt Mining-Software, und die Verteilung von Belohnungen zwischen mehreren Minern ist Aufgabe von Pool-Software. Ob Mining allein jemals einen Block findet, hängt von deinem Anteil an der Hashrate des Netzwerks ab, den dieser Abschnitt nicht zu schätzen versucht. Deshalb empfiehlt die Einleitung dieser Seite Solo-Mining nicht für die meisten Nutzer.

Die Schritte folgen zwei Seiten des Zebra Book, [Mining Zcash with Zebra](https://zebra.zfnd.org/user/mining.html) und [Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html), in ihrem Stand vom 8. Oktober 2026. Schlüsselnamen und Standardwerte ändern sich zwischen Versionen, prüfe daher das Book, bevor du dich auf einen davon verlässt.

### Lege die Adresse fest, die die Belohnung erhält
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

Erstelle eine Konfigurationsdatei mit den Standardeinstellungen und bearbeite sie dann:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Eine Miner-Adresse ist erforderlich ([Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

<<<<<<< HEAD
Zebra akzeptiert eine transparente P2PKH- oder P2SH-Adresse, eine Sapling-Adresse oder eine Unified Address. Bei einer Unified Address mit mehreren Empfängern zahlt Zebra laut Book an einen einzelnen Empfänger aus, „bevorzugt Orchard, dann Sapling und schließlich transparent“.
=======
Zebra akzeptiert eine transparente P2PKH- oder P2SH-Adresse, eine Sapling-Adresse oder eine Unified Address. Bei einer Unified Address mit mehr als einem Receiver sagt das Book, dass Zebra an einen einzelnen Receiver zahlt und dabei „Orchard, dann Sapling, dann transparent“ bevorzugt.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

Zwei optionale Schlüssel kommen in denselben Abschnitt `[mining]`:

| Schlüssel | Funktion | Begrenzung |
|---|---|---|
<<<<<<< HEAD
| `extra_coinbase_data` | Fügt nach der eigenen Markierung von Zebra jedem von dir geschürften Block im Coinbase-Eingang eine öffentliche Kennzeichnung hinzu, etwa einen Poolnamen ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 Byte. Darüber hinaus „verweigert Zebra den Start“ |
| `miner_memo` | Fügt der Belohnungsausgabe eine Shielded Memo hinzu. Anders als `extra_coinbase_data` ist sie nicht öffentlich: Nur Personen mit einem Viewing Key für die Empfangsadresse können sie lesen ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 Byte. Funktioniert nur, wenn die Belohnung an einen Shielded-Empfänger geht. Bei einer transparenten Adresse „hat sie stillschweigend keine Wirkung“ |

### RPC-Port öffnen

Mining-Software kommuniziert über JSON-RPC mit Zebra. Dieser Dienst bleibt deaktiviert, bis du eine Adresse angibst, an der er lauschen soll ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):
=======
| `extra_coinbase_data` | Fügt der Coinbase-Eingabe jedes von dir geminten Blocks nach dem eigenen Marker von Zebra einen öffentlichen Tag hinzu, etwa einen Pool-Namen ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 Byte. Darüber hinaus „Zebra refuses to start“ |
| `miner_memo` | Fügt dem Belohnungs-Output ein abgeschirmtes Memo hinzu. Anders als `extra_coinbase_data` ist es nicht öffentlich: Nur jemand mit einem Viewing Key für die empfangende Adresse kann es lesen ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 Byte. Es funktioniert nur, wenn die Belohnung an einen abgeschirmten Receiver geht. Bei einer transparenten Adresse hat es „silently has no effect“ |

### Öffne den RPC-Port

Mining-Software kommuniziert mit Zebra über JSON-RPC, das deaktiviert bleibt, bis du ihm eine Adresse zum Lauschen gibst ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

<<<<<<< HEAD
8232 ist der Standard-RPC-Port im Mainnet. `127.0.0.1` sorgt dafür, dass der Port nur vom selben Rechner aus erreichbar ist.

Seit Zebra 2.0.0 schützt ein Cookie den RPC-Port – eine Methode, die auch zcashd verwendet hat. Zebra schreibt das Cookie, wenn der RPC-Endpunkt startet, und löscht es beim Herunterfahren. Standardmäßig liegt die Datei im Cache-Verzeichnis von Zebra, zum Beispiel unter `/home/user/.cache/zebra/.cookie` auf Linux, und enthält eine Zeile:
=======
8232 ist der Standard-RPC-Port im Mainnet. `127.0.0.1` hält den Port nur vom selben Rechner aus erreichbar.

Seit Zebra 2.0.0 schützt ein Cookie den RPC-Port, ähnlich der Methode, die zcashd verwendet hat. Zebra schreibt das Cookie beim Start des RPC-Endpunkts und löscht es beim Herunterfahren. Standardmäßig liegt die Datei im Cache-Verzeichnis von Zebra, zum Beispiel `/home/user/.cache/zebra/.cookie` unter Linux, und enthält eine Zeile:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```text
__cookie__:PASSWORD
```

<<<<<<< HEAD
Mit `rpc.cookie_dir` kannst du die Datei verschieben. `rpc.enable_cookie_auth = false` deaktiviert die Prüfung und damit die einzige Authentifizierung des RPC-Ports: Danach kann alles, was den Port erreicht, darauf zugreifen.
=======
`rpc.cookie_dir` verschiebt die Datei. `rpc.enable_cookie_auth = false` schaltet die Prüfung aus – und damit die einzige Authentifizierung des RPC-Ports: Alles, was den Port erreichen kann, kann ihn dann aufrufen.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Starte Zebra und lasse ihn synchronisieren

```bash
zebrad
```

<<<<<<< HEAD
Zebra liest die Konfiguration am Standardspeicherort. Mit `-c /path/to/zebrad.toml` verwendest du eine andere Datei. Warte, bis die Synchronisierung abgeschlossen ist. Im Protokoll erscheint dann `sync_percent=100.000%` ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). Der Abschnitt [Zebra Full Node](/zcash-tech/zebra-full-node) behandelt Hardware und Speicherplatz.
=======
Zebra liest die Konfiguration vom Standardpfad. Übergebe `-c /path/to/zebrad.toml`, um eine andere Datei zu verwenden. Warte, bis die Synchronisierung abgeschlossen ist. Das Log zeigt `sync_percent=100.000%`, wenn dies geschehen ist ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) behandelt Hardware und Speicherplatz.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Prüfe ihn mit getblocktemplate

<<<<<<< HEAD
`getblocktemplate` ist der Aufruf, mit dem Mining-Software Arbeit abruft, und daher auch der schnellste Test ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Ersetze `__cookie__:PASSWORD` durch den Inhalt deiner Cookie-Datei:
=======
`getblocktemplate` ist der Aufruf, mit dem Mining-Software Arbeit abruft, daher ist er auch der schnellste Test ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Setze den Inhalt deiner Cookie-Datei an die Stelle von `__cookie__:PASSWORD`:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

<<<<<<< HEAD
Bei einer funktionierenden Einrichtung gibt der Aufruf ein `result`-Objekt mit den benötigten Feldern zurück, darunter `previousblockhash`, `coinbasetxn`, `target` und `height`. Wenn du `extra_coinbase_data` festgelegt hast, erklärt das Book, wie du deine Kennzeichnung in `coinbasetxn.data` findest.

### Mining-Software darauf ausrichten

Gib deiner Mining- oder Pool-Software den RPC-Endpunkt, `127.0.0.1:8232` sowie Benutzernamen und Passwort aus dem Cookie. Laut Book „unterstützt Zebra die RPC-Methoden, die für die meisten Mining-Pool-Softwarelösungen benötigt werden“ ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Beachte vor der Auswahl einer Software zwei Hinweise aus dem Book:

- **s-nomp ist nur zum Testen gedacht.** Das Book bezeichnet die Einrichtung von s-nomp als „experimentell“ und sagt, s-nomp „ist nicht mit NU5 kompatibel, daher sind einige Mining-Funktionen deaktiviert“. Der [Testnet guide](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ergänzt, dass s-nomp „nicht offiziell für NU5 oder spätere Netzwerk-Upgrades aktualisiert wurde“, und verweist Miner im Produktivbetrieb auf Pool-Software, die die aktuellen Upgrades unterstützt.
- **Zebra liefert einen fertig zusammengestellten Stack.** Das Zebra-Repository enthält eine Docker-Compose-Konfiguration unter [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining). Sie startet Zebra zusammen mit einem Mining-Pool und auf Wunsch auch einem CPU-Miner. Der darin enthaltene Pool ist s-nomp und startet standardmäßig im Testnet. Betrachte ihn daher als Möglichkeit, die einzelnen Komponenten kennenzulernen.

### Der Docker-Weg

Der kürzeste Weg im Book verwendet das `zfnd/zebra`-Docker-Image. Adresse und RPC-Port werden als Umgebungsvariablen übergeben ([Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Der folgende Befehl stammt aus dem Book, mit einer Änderung: Er veröffentlicht den RPC-Port nur an der Loopback-Adresse des Hosts, sodass andere Rechner ihn nicht erreichen können.
=======
Eine funktionierende Einrichtung gibt ein `result`-Objekt mit den Feldern zurück, die ein Miner benötigt, darunter `previousblockhash`, `coinbasetxn`, `target` und `height`. Falls du `extra_coinbase_data` festlegst, erklärt das Book, wie du deinen Tag in `coinbasetxn.data` findest.

### Richte deine Mining-Software darauf aus

Gib deiner Mining- oder Pool-Software den RPC-Endpunkt, `127.0.0.1:8232`, sowie den Benutzernamen und das Passwort aus dem Cookie. Das Book sagt, Zebra „supports the RPC methods needed to run most mining pool software“ ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Zwei Hinweise aus dem Book, bevor du Software auswählst:

- **s-nomp ist nur zum Testen gedacht.** Das Book bezeichnet seine s-nomp-Einrichtung als „experimental“ und sagt, s-nomp „is not compatible with NU5, so some mining functions are disabled“. Sein [Testnet guide](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ergänzt, dass s-nomp „has not been officially updated for NU5 or later network upgrades“ und verweist Produktions-Miner auf Pool-Software, die die aktuellen Upgrades unterstützt.
- **Zebra liefert einen fertigen Stack.** Das Repository Zebra enthält eine Docker-Compose-Einrichtung in [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining), die Zebra zusammen mit einem Mining-Pool und, falls gewünscht, einem CPU-Miner startet. Der darin enthaltene Pool ist s-nomp und startet auf Testnet, sofern du dies nicht änderst; betrachte ihn daher als Möglichkeit, die einzelnen Komponenten kennenzulernen.

### Der Weg über Docker

Der kürzeste Weg im Book ist das `zfnd/zebra`-Docker-Image, bei dem Adresse und RPC-Port als Umgebungsvariablen übergeben werden ([Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Der folgende Befehl entspricht dem des Book mit einer Änderung: Er veröffentlicht den RPC-Port nur auf der Loopback-Adresse des Hosts, sodass andere Rechner ihn nicht erreichen können.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

<<<<<<< HEAD
Damit wird ein Mainnet-Knoten gestartet, der P2P-Port (8233) auf dem Host Docker veröffentlicht und den RPC-Port (8232) nur vom Host aus erreichbar macht. Gib das Cookie mit diesem Befehl aus:
=======
Dies startet einen Mainnet-Knoten, veröffentlicht den P2P-Port (8233) auf dem Docker-Host und macht den RPC-Port (8232) nur vom Host selbst aus erreichbar. Gib das Cookie aus mit:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

<<<<<<< HEAD
- **Lass `0.0.0.0` in `ZEBRA_RPC__LISTEN_ADDR`.** Das ist die Adresse, an der Zebra innerhalb des Containers lauscht. Docker leitet einen veröffentlichten Port an die Netzwerkschnittstelle des Containers weiter. Ein Zebra, das innerhalb des Containers an `127.0.0.1` lauscht, würde die Verbindung daher nicht empfangen, auch nicht vom Host aus. Das `127.0.0.1:` vor `-p` sorgt dafür, dass der Port nicht im Netzwerk erreichbar ist.
- **Der Befehl im Book** veröffentlicht den RPC-Port mit `-p 8232:8232`, wodurch er an jeder Netzwerkschnittstelle des Hosts geöffnet wird.
- **Zum Üben auf Testnet** füge `-e ZEBRA_NETWORK__NETWORK="Testnet"` hinzu, setze `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, veröffentliche `-p 18233:18233` und `-p 127.0.0.1:18232:18232` und gib eine Testnet-Adresse an. Eine Mainnet-Adresse verhindert, dass Zebra auf Testnet startet, und umgekehrt.

Auszahlungen an Miner und die Verwaltung der Wallet sind nicht Teil dieses Abschnitts. Informationen zur Wallet findest du unter [Zallet](/zcash-tech/zallet).
=======
- **Behalte `0.0.0.0` in `ZEBRA_RPC__LISTEN_ADDR`.** Das ist die Adresse, auf der Zebra innerhalb des Containers lauscht. Docker leitet einen veröffentlichten Port an die eigene Netzwerkschnittstelle des Containers weiter, daher würde ein Zebra, der innerhalb des Containers auf `127.0.0.1` lauscht, die Verbindung nicht erhalten – auch nicht vom Host. Das `127.0.0.1:` vor `-p` hält den Port vom Netzwerk fern.
- **Der Befehl des Book** veröffentlicht den RPC-Port mit `-p 8232:8232`, wodurch er auf jeder Netzwerkschnittstelle des Hosts geöffnet wird.
- **Zum Üben auf Testnet** füge `-e ZEBRA_NETWORK__NETWORK="Testnet"` hinzu, setze `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, veröffentliche `-p 18233:18233` und `-p 127.0.0.1:18232:18232` und gib eine Testnet-Adresse an. Eine Mainnet-Adresse verhindert, dass Zebra auf Testnet startet, und umgekehrt.

Die Auszahlung an Miner und die Verwaltung des Wallets liegen außerhalb dieses Abschnitts. Für die Wallet-Seite siehe [Zallet](/zcash-tech/zallet).
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Tipps und bewährte Praktiken

<<<<<<< HEAD
- **Rentabilität:** Nutze Rechner (WhatToMine, [minezec.org calculator](https://minezec.org/calculator/)). Die Zahlen ändern sich mit dem ZEC-Preis, der Hashrate des Netzwerks und den Stromtarifen. Ein Z15 Pro ist die aktuelle Referenzmaschine für Schätzungen.
- **Datenschutz:** Bevorzuge Unified Addresses (`u1…`) und Pools ohne Konto. Schirme transparente Auszahlungen zeitnah ab. Vermeide die Wiederverwendung von Adressen.
- **Sicherheit:** Verwende starke Passwörter und aktiviere 2FA für Pools und Wallets. Gib niemals private Schlüssel weiter. Ändere die Standardzugangsdaten von ASICs.
- **Fehlerbehebung:** Wenn keine Shares eingehen, prüfe die Firewall, das Antivirenprogramm und die Konfiguration. Tausche dich in Foren wie [forum.zcashcommunity.com](https://forum.zcashcommunity.com) oder Reddit r/zec aus.
- **Überwachung:** Vergleiche die Hashrate im ASIC-Dashboard mit der vom Pool gemeldeten Hashrate. Untersuche abgelehnte oder veraltete Shares. Sorge für eine stabile Verbindung.
- **Umwelt:** Mining verbraucht Energie. Nutze nach Möglichkeit erneuerbare Energiequellen. In kälteren Klimazonen kann die Wiederverwendung der Abwärme einen Teil der Kosten ausgleichen.
- **Updates:** Zcash entwickelt sich ständig weiter. Prüfe offizielle Quellen auf Änderungen am Netzwerk.
=======
- **Rentabilität:** Nutze Rechner (WhatToMine, [minezec.org calculator](https://minezec.org/calculator/)). Die Werte ändern sich mit dem ZEC-Preis, der Netzwerk-Hashrate und den Stromtarifen. Eine Z15 Pro ist die aktuelle Referenzmaschine für Schätzungen.
- **Privatsphäre:** Bevorzuge Unified (`u1…`)-Adressen und Pools ohne Konto. Schirme transparente Auszahlungen umgehend ab. Vermeide die Wiederverwendung von Adressen.
- **Sicherheit:** Verwende starke Passwörter; aktiviere 2FA bei Pools/Wallets. Teile niemals private Schlüssel. Ändere die Standard-Anmeldedaten von ASICs.
- **Fehlerbehebung:** Wenn keine Shares eingehen, prüfe Firewall, Antivirus oder eine falsche Konfiguration. Tritt Foren wie [forum.zcashcommunity.com](https://forum.zcashcommunity.com) oder Reddit r/zec bei.
- **Überwachung:** Vergleiche die Hashrate im ASIC-Dashboard mit der vom Pool gemeldeten Hashrate. Untersuche abgelehnte oder veraltete Shares. Sorge für eine stabile Verbindung.
- **Umwelt:** Mining verbraucht Energie; nutze nach Möglichkeit erneuerbare Quellen. Die Wiederverwendung von Wärme kann in kälteren Klimazonen einen Teil der Kosten ausgleichen.
- **Updates:** Zcash entwickelt sich weiter. Prüfe offizielle Quellen auf Änderungen im Netzwerk.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Verwandte Seiten

- [Zcash Mining Pools](/using-zcash/zcash-mining-pools) — Pool-Listen und Vergleiche
- [Zcash Monetary Policy](/start-here/zcash-monetary-policy) — Blockbelohnungen und Ausgabe
<<<<<<< HEAD
- [Wallets](/using-zcash/wallets) — Wallet für Auszahlungen auswählen
- [Zebra Full Node](/zcash-tech/zebra-full-node) — eigenen Knoten betreiben
- [minezec.org](https://minezec.org/) — datenschutzorientierter Leitfaden zum Mining (zu Hause, gehostet, gemietet, Pools ohne Konto)
=======
- [Wallets](/using-zcash/wallets) — wähle ein Wallet für Auszahlungen
- [Zebra Full Node](/zcash-tech/zebra-full-node) — betreibe deinen eigenen Knoten
- [minezec.org](https://minezec.org/) — auf Privatsphäre ausgerichteter Mining-Leitfaden (zu Hause, gehostet, gemietet, Pools ohne Konto)
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)
