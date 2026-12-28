# Zcash Testnet

## Kurzfassung

- Das **Testnet** ist eine separate Zcash-Blockchain mit denselben Regeln wie Mainnet. Es dient dazu, Software und Netzwerk-Upgrades auszuprobieren, ohne Geld zu riskieren.
- Seine Coins heißen **TAZ**. Sie haben keinen Wert und können nicht gegen ZEC eingetauscht werden.
- Upgrades werden im Testnet getestet, bevor sie auf Mainnet aktiviert werden.
- Du benötigst ein Testnet-Wallet oder einen Knoten und einen Faucet, um TAZ zu erhalten. [Zkool](/using-zcash/wallets) und Zingo! führen auf der Wallets-Seite ihre Testnet-Unterstützung auf.
- Sende keine echten ZEC an eine Testnet-Adresse. Die beiden Netzwerke sind getrennt.

## Was ist das Zcash Testnet?

Das **Zcash Testnet** ist eine parallele Blockchain zum echten Zcash-Hauptnetz (Mainnet). Es bildet Protokoll, Regeln und Transaktionslogik exakt nach – mit zwei wichtigen Unterschieden:

1. **Coins haben keinen echten Geldwert** – sie heißen **TAZ**, nicht ZEC, und werden nur zum Testen verwendet.  
2. **Netzwerk-Upgrades, Tools und Software werden hier zuerst getestet**, bevor sie auf der echten Zcash-Blockchain bereitgestellt werden.  

Das Testnet ist also wie eine **Sandbox oder Experimentierumgebung**, in der Entwickler, Prüfer und Erbauer Ideen ausprobieren können, ohne echtes Geld zu riskieren.


## Warum gibt es das Testnet?

Das Testnet ist für die Blockchain-Entwicklung entscheidend, denn **echte Blockchains wie Zcash sind unveränderlich** – sobald Transaktionen im Hauptnetz bestätigt wurden, können sie nicht rückgängig gemacht werden. Das Testnet bietet eine **sichere Nachbildung**, um Funktionen zu erproben, zu testen und Fehler zu beheben, bevor sie auf Mainnet bereitgestellt werden.

### Einsatzmöglichkeiten des Testnets

#### 1. Softwareentwicklung und Integration

Entwickler, die Wallets, Börsen, Mining-Software oder Datenschutz-Tools entwickeln, können diese sicher im Testnet testen. Zu den Möglichkeiten gehören:

- Transaktionen senden und empfangen  
- Neue Blöcke mit Coins TAZ ohne Wert minen  
- Benutzeroberflächen und APIs erstellen  
- Datenschutzfunktionen von Transaktionen testen (transparent oder abgeschirmt)  

**Beispiel:**  
Tools wie [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) verwenden das Testnet, um Transaktionen zu erzeugen und die Funktionen für abgeschirmte Assets von Zcash zu testen.  

**Praxisbeispiel:**  
Ein Wallet-Entwickler kann die Software mit einem Testnet-RPC-Endpunkt verbinden und den gesamten Ablauf simulieren – Adressen erstellen, abgeschirmte Transaktionen senden und Kontostände überprüfen –, bevor das Wallet auf Mainnet in Betrieb geht.

#### 2. Netzwerk-Upgrades testen

Zcash aktualisiert sein Kernprotokoll regelmäßig (zum Beispiel NU6.3, Ironwood und NU7). Im Testnet werden neue Upgrades **vor Mainnet** aktiviert, damit Entwickler und Community Fehler erkennen und beheben können.

**Beispiel:**  
Eine neue Konsensregel oder ein neuer Transaktionstyp wird zuerst im Testnet eingeführt. Nach erfolgreichen Tests wird sie bei einer festgelegten Blockhöhe auf Mainnet aktiviert.

#### 3. Implementierungen von Knoten testen

Der gepflegte Knoten von Zcash ist **Zebra** (der auf Rust basierende, von Zcash Foundation gepflegte Knoten), und das gepflegte Wallet ist [Zallet](https://github.com/zcash/zallet). `zcashd`, die ursprüngliche Knoten-Implementierung, erreichte am 18. Juli 2026 das automatische Ende des Supports und wird nicht mehr gepflegt – siehe den Migrationsleitfaden [zcashd zu Zebra und Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Das Testnet ermöglicht es, Knoten unter realen Bedingungen ohne finanzielles Risiko zu testen.

Entwickler von Knoten können:

- Die Verbreitung von Blöcken überprüfen  
- RPC-Schnittstellen testen  
- Das Verhalten von Knoten unter Last beobachten  
- Die Interaktion mit Mining-Software testen  

#### 4. Lernen und Bildung

Einsteiger können Funktionen von Zcash wie Mining, das Erstellen abgeschirmter Transaktionen und die Verwendung einheitlicher Adressen kennenlernen.  
Tutorials und Dokumentation aus der Community bieten Zugang zu **Testnet-Faucets, Explorern und Anleitungen**.


## Anwendungsfälle für das Testnet

### 1. Entwicklertests (Wallet / App)

- Mit dem Zcash Testnet verbinden  
- TAZ über einen Faucet anfordern  
- Abgeschirmte Transaktionen senden  
- Datenschutz und Stabilität der Benutzeroberfläche überprüfen  

Auch bei Fehlern gehen keine echten ZEC verloren.

### 2. Integrationstests für Börsen

- Einen Testnet-Knoten betreiben  
- Zebrad-JSON-RPC-Endpunkte zur Verarbeitung von Transaktionen verwenden  
- Die automatisierte Ein- und Auszahlungslogik testen  

Das sorgt für sicheren Produktionscode und verhindert finanzielle Verluste.

### 3. Mining ausprobieren

- Mining-Vorlagen verwenden  
- Die Blockvalidierung testen  
- Mining-Belohnungen beobachten (nur TAZ)  
- Die Mining-Leistung abstimmen  

So lassen sich Ausfälle und entgangene Einnahmen beim Wechsel zu Mainnet vermeiden.

### 4. Akademische Forschung und Protokollforschung

Forscher können mit dem Testnet Innovationen wie **zustandslose Verifizierung**, **Optimierung von Zero-Knowledge-Beweisen** und andere Protokollexperimente testen.  
Erfahrene Nutzer können für spezielle Experimente auch **eigene Testnets oder Regtest-Umgebungen** betreiben.


## Wichtige Unterschiede zwischen Mainnet und Testnet

| Merkmal               | Mainnet           | Testnet                  |
|-----------------------|-----------------|--------------------------|
| Wert der Coins        | Echtes ZEC         | TAZ (ohne Geldwert)  |
| Risiko                  | Finanzielles Risiko   | Sicher zum Testen         |
| Protokoll-Upgrades     | Produktivbetrieb       | Frühzeitige Aktivierung         |
| Mining-Belohnungen        | Echte Ausgabe    | Nur Testbelohnungen         |
| Nutzen des Netzwerks       | Live-Transaktionen| Tests und Entwicklung  |

## Häufige Missverständnisse

- **Testnet-Coins sind etwas wert** -> Falsch, TAZ haben keinen Wert.  
- **Der Verlust von Testnet-Coins ist bedeutsam** -> Falsch, es geht kein echter Wert verloren.  
- **Testnet und Mainnet sind identisch** -> Falsch. Das Testnet kann zurückgesetzt werden und ist nicht wie Mainnet wirtschaftlich abgesichert.

---

## Was ist TAZ?

**TAZ** ist die Testnet-Version der Zcash-Coins:  

- Kein echtes Geld; kann nicht gegen ZEC oder Fiatgeld eingetauscht werden  
- Wird zum Testen, Entwickeln und Lernen verwendet  
- Hält sich an alle Zcash-Regeln: kann gesendet, gemint und in abgeschirmten Adressen verwendet werden  

**Beispiel:**  
Ein Entwickler kann 100 TAZ von einer Testnet-Adresse an eine andere senden, um eine Wallet-Funktion zu testen, ohne echte ZEC zu riskieren.  

Betrachte TAZ als **„Spielgeld“ für das Zcash Testnet**.


## Was sind Faucets?

Ein **Faucet** ist ein Dienst, der kostenlose TAZ-Coins zum Testen bereitstellt:

- Meistens Websites oder APIs  
- Nutzer geben eine Testnet-Adresse an; der Faucet sendet einen kleinen Betrag TAZ  
- Macht es unnötig, TAZ manuell zu minen  

**Beispiel:**  
1. Einen Testnet-Faucet aufrufen (z. B. [fauzec.com](https://fauzec.com/))  
2. Deine Testnet-Adresse eingeben  
3. TAZ anfordern  
4. Nach Bestätigung der Transaktion TAZ erhalten und mit dem Testen beginnen  

Faucets kommen und gehen. Auf der Seite [Faucets](/using-zcash/faucets) sind die dem Wiki bekannten Faucets aufgeführt.

**Warum das wichtig ist:**  
- Sicheres Testen ohne ZEC zu riskieren  
- Zugang für Einsteiger und Entwickler  
- Schnelles Prototyping von Wallets, Börsen und Apps



## Wallets von Zkool und Zingo!

### Zkool

- Wallet mit mehreren Konten für erfahrene Zcash-Nutzer  
- Unterstützt Seed-Phrasen, Viewing Keys sowie transparente und abgeschirmte Adressen  
- Kann sich über vollständige Knoten oder Lightwallet-Server mit Mainnet, Testnet oder Regtest verbinden

### Zingo!

- Mobiles Wallet mit Fokus auf Datenschutz und Einfachheit  
- Unterstützt abgeschirmte und einheitliche Adressen  
- Führt die Testnet-Unterstützung auf der Seite [Wallets](/using-zcash/wallets) auf

## Testnet in Wallets aktivieren

### Wallet Zkool

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/XCGwwqLZILg"
    title="Zkool Testnet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

**Tipps:**  
- Beim Wechsel des Netzwerks wird das Wallet möglicherweise neu gestartet  
- Mainnet-ZEC-Konten sind davon nicht betroffen  
- Verwende bei entsprechender Aufforderung einen Testnet-Lightwallet-Server

### Wallet Zingo!

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/To7WAkiBldA"
    title="Zingo Testnet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


Nach der Aktivierung können Wallets TAZ senden und empfangen, abgeschirmte Transaktionen testen und sicher experimentieren.


## Nach der Aktivierung des Testnets

- Transaktionen verhalten sich wie auf Mainnet, aber mit **TAZ ohne Wert**  
- Abgeschirmte Transaktionen, mehrere Adressen und Datenschutzfunktionen können getestet werden  
- Entwickler können Funktionen debuggen und testen, ohne echte ZEC zu riskieren


## Kurz zusammengefasst

- Das **Zcash Testnet** ist eine sichere Sandbox zum Entwickeln, Testen und Experimentieren  
- Anwendungsfälle: Entwicklertests, Knotentests, Börsenintegration, Forschung und Bildung  
- **TAZ-Coins** werden anstelle von ZEC verwendet und haben keinen echten Wert  
- Das Testnet ist unerlässlich, bevor Funktionen auf Mainnet live geschaltet werden

## Verwandte Seiten

- [Faucets](/using-zcash/faucets): Hier findest du TAZ
- [Wallets](/using-zcash/wallets): Wallets mit Testnet-Unterstützung
- [Zebra Vollständiger Knoten](/zcash-tech/zebra-full-node): der Knoten, den du für das Testnet betreibst
- [Zcash Netzwerk-Upgrades](/start-here/network-upgrades): Was vor Mainnet getestet wird
