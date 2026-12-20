# Zcash Testnet

## Kurz gesagt

- Das **Testnet** ist eine separate Zcash-Blockchain mit denselben Regeln wie Mainnet. Sie dient dazu, Software und Netzwerk-Upgrades auszuprobieren, ohne Geld zu riskieren.
- Die Coins heißen **TAZ**. Sie haben keinen Wert und können nicht gegen ZEC getauscht werden.
- Upgrades werden im Testnet getestet, bevor sie auf Mainnet aktiviert werden.
- Du brauchst eine Testnet-Wallet oder einen Knoten und einen Faucet, um TAZ zu erhalten. [Zkool](/using-zcash/wallets) und Zingo! führen auf der Wallets-Seite Testnet-Unterstützung auf.
- Sende keine echten ZEC an eine Testnet-Adresse. Die beiden Netzwerke sind getrennt.

## Was ist das Zcash-Testnet?

**Das Zcash-Testnet** ist eine parallele Blockchain zum echten Zcash-Hauptnetz (Mainnet). Sie bildet Protokoll, Regeln und Transaktionslogik exakt nach – mit zwei wichtigen Unterschieden:

1. **Coins haben keinen echten Geldwert** – sie heißen **TAZ**, nicht ZEC, und werden ausschließlich zum Testen verwendet.  
2. **Netzwerk-Upgrades, Tools und Software werden hier zuerst getestet**, bevor sie auf der echten Zcash-Blockchain eingeführt werden.  

Anders gesagt: Das Testnet ist wie eine **Sandbox oder Experimentierumgebung**, in der Entwickler, Prüfer und Entwicklerteams Ideen ausprobieren können, ohne echtes Geld zu riskieren.


## Warum gibt es das Testnet?

Das Testnet ist für die Blockchain-Entwicklung entscheidend, denn **echte Blockchains wie Zcash sind unveränderlich** – sobald Transaktionen im Hauptnetz bestätigt wurden, lassen sie sich nicht rückgängig machen. Das Testnet bietet eine **sichere Nachbildung**, um Funktionen auszuprobieren, zu testen und Fehler zu beheben, bevor sie auf Mainnet eingeführt werden.

### Einsatzbereiche des Testnets

#### 1. Softwareentwicklung und Integration

Entwickler, die Wallets, Börsen, Mining-Software oder Datenschutz-Tools entwickeln, können diese sicher im Testnet testen. Dazu gehören:

- Transaktionen senden und empfangen  
- Neue Blöcke mit wertlosen TAZ-Coins minen  
- Benutzeroberflächen und APIs entwickeln  
- Datenschutzfunktionen von Transaktionen testen (transparent oder abgeschirmt)  

**Beispiel:**  
Tools wie [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) verwenden das Testnet, um Transaktionen zu erstellen und Funktionen für abgeschirmte Zcash-Assets zu testen.  

**Praxisbeispiel:**  
Ein Wallet-Entwickler kann die Software mit einem Testnet-RPC-Endpunkt verbinden und den gesamten Ablauf simulieren – Adressen erstellen, abgeschirmte Transaktionen senden und Kontostände prüfen –, bevor die Wallet auf Mainnet bereitgestellt wird.

#### 2. Netzwerk-Upgrades testen

Zcash aktualisiert sein Kernprotokoll regelmäßig (zum Beispiel NU6.3, Ironwood und NU7). Neue Upgrades werden im Testnet **vor Mainnet** aktiviert. So können Entwickler und Community Fehler erkennen und beheben.

**Beispiel:**  
Eine neue Konsensregel oder ein neuer Transaktionstyp wird zuerst im Testnet eingeführt. Nach erfolgreichen Tests wird sie bei einer festgelegten Blockhöhe auf Mainnet aktiviert.

#### 3. Implementierungen von Knoten testen

Der gepflegte Knoten von Zcash ist **Zebra** (der auf Rust basierende Knoten, der von Zcash Foundation gepflegt wird), und die gepflegte Wallet ist [Zallet](https://github.com/zcash/zallet). `zcashd`, die ursprüngliche Knotenimplementierung, erreichte am 18. Juli 2026 das Ende ihres automatischen Supports und wird nicht mehr gepflegt – siehe den Migrationsleitfaden [zcashd zu Zebra und Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Im Testnet lassen sich Knoten unter realen Bedingungen ohne finanzielles Risiko testen.

Knoten-Entwickler können:

- Die Verbreitung von Blöcken überprüfen  
- RPC-Schnittstellen testen  
- Das Verhalten von Knoten unter Last beobachten  
- Die Interaktion mit Mining-Software testen  

#### 4. Lernen und Bildung

Einsteiger können Zcash-Funktionen wie Mining, das Erstellen abgeschirmter Transaktionen und die Verwendung von Unified Addresses kennenlernen.  
Tutorials und Dokumentation der Community bieten Zugang zu **Testnet-Faucets, Explorern und Anleitungen**.


## Anwendungsfälle für das Testnet

### 1. Tests durch Entwickler (Wallet/App)

- Mit dem Zcash-Testnet verbinden  
- TAZ über einen Faucet anfordern  
- Abgeschirmte Transaktionen senden  
- Datenschutz und Stabilität der Benutzeroberfläche überprüfen  

Auch bei Fehlern gehen keine echten ZEC verloren.

### 2. Integrationstests für Börsen

- Einen Testnet-Knoten betreiben  
- Zebrad-JSON-RPC-Endpunkte zur Verarbeitung von Transaktionen verwenden  
- Automatisierte Ein- und Auszahlungsabläufe testen  

So wird sicherer Code für den Produktivbetrieb gewährleistet und finanzieller Verlust verhindert.

### 3. Mining-Einrichtung testen

- Mining-Vorlagen verwenden  
- Die Blockvalidierung testen  
- Mining-Belohnungen beobachten (nur TAZ)  
- Die Mining-Leistung optimieren  

So werden Ausfallzeiten oder entgangene Einnahmen beim Wechsel zu Mainnet vermieden.

### 4. Wissenschaftliche Forschung und Protokollforschung

Forscher können mit dem Testnet Innovationen wie **zustandslose Verifizierung**, **Optimierung von Zero-Knowledge-Beweisen** oder andere Protokoll-Experimente testen.  
Fortgeschrittene Benutzer können für spezielle Experimente auch **eigene Testnets oder Regtest-Umgebungen** betreiben.


## Die wichtigsten Unterschiede zwischen Mainnet und Testnet

| Merkmal               | Mainnet           | Testnet                  |
|-----------------------|-----------------|--------------------------|
| Wert der Coins        | Echtes ZEC         | TAZ (ohne Geldwert)  |
| Risiko                  | Finanzielles Risiko   | Sicher zum Testen         |
| Protokoll-Upgrades     | Produktivbetrieb       | Frühzeitige Aktivierung         |
| Mining-Belohnungen        | Echte Ausgabe    | Nur Test-Belohnungen         |
| Nutzen des Netzwerks       | Live-Transaktionen| Tests und Entwicklung  |

## Häufige Missverständnisse

- **Testnet-Coins sind etwas wert** -> Falsch, TAZ haben keinen Wert.  
- **Der Verlust von Testnet-Coins ist von Bedeutung** -> Falsch, es geht kein echter Wert verloren.  
- **Testnet und Mainnet sind identisch** -> Falsch. Das Testnet kann zurückgesetzt werden und ist wirtschaftlich nicht wie Mainnet abgesichert.

---

## Was ist TAZ?

**TAZ** ist die Testnet-Version der Zcash-Coins:  

- Kein echtes Geld; kann nicht gegen ZEC oder Fiatgeld getauscht werden  
- Wird zum Testen, Entwickeln und Lernen verwendet  
- Folgt allen Zcash-Regeln: kann gesendet, gemint und in abgeschirmten Adressen verwendet werden  

**Beispiel:**  
Ein Entwickler kann 100 TAZ von einer Testnet-Adresse an eine andere senden, um eine Wallet-Funktion zu testen, ohne echte ZEC zu riskieren.  

Stell dir TAZ als **„Spielgeld für das Zcash-Testnet“** vor.


## Was sind Faucets?

Ein **Faucet** ist ein Dienst, der kostenlose TAZ-Coins zum Testen bereitstellt:

- Meist Websites oder APIs  
- Benutzer geben eine Testnet-Adresse an; der Faucet sendet einen kleinen Betrag TAZ  
- Macht es unnötig, TAZ manuell zu minen  

**Beispiel:**  
1. Besuche einen Testnet-Faucet (z. B. [fauzec.com](https://fauzec.com/) | [zcashfaucet.jinolabs.xyz](https://zcashfaucet.jinolabs.xyz/))  
2. Gib deine Testnet-Adresse ein  
3. Fordere TAZ an  
4. Erhalte TAZ, sobald die Transaktion bestätigt ist, und beginne dann mit dem Testen  

Faucets kommen und gehen. Auf der Seite [Faucets](/using-zcash/faucets) sind die Faucets aufgeführt, die dem Wiki bekannt sind.

**Warum das wichtig ist:**  
- Sicheres Testen ohne ZEC zu riskieren  
- Zugang für Einsteiger und Entwickler  
- Schnelles Prototyping von Wallets, Börsen und Apps



## Zkool- und Zingo!-Wallets

### Zkool

- Wallet mit mehreren Konten für fortgeschrittene Zcash-Benutzer  
- Unterstützt Seed-Phrasen, Viewing Keys sowie transparente und abgeschirmte Adressen  
- Kann sich über Full Nodes oder Lightwallet-Server mit Mainnet, Testnet oder Regtest verbinden

### Zingo!

- Mobile Wallet mit Fokus auf Datenschutz und Einfachheit  
- Unterstützt abgeschirmte und einheitliche Adressen  
- Führt die Testnet-Unterstützung auf der Seite [Wallets](/using-zcash/wallets) auf

## Testnet in Wallets aktivieren

### Zkool-Wallet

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
- Beim Wechsel des Netzwerks startet die Wallet möglicherweise neu  
- Mainnet-ZEC-Konten sind nicht betroffen  
- Verwende bei entsprechender Aufforderung einen Testnet-Lightwallet-Server

### Zingo!-Wallet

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

- Transaktionen verhalten sich wie auf Mainnet, verwenden aber **wertlose TAZ**  
- Abgeschirmte Transaktionen, mehrere Adressen und Datenschutzfunktionen lassen sich testen  
- Entwickler können Funktionen debuggen und testen, ohne echte ZEC zu riskieren


## Kurzfassung

- Das **Zcash-Testnet** ist eine sichere Sandbox zum Entwickeln, Testen und Experimentieren  
- Anwendungsfälle: Entwicklertests, Knotentests, Börsenintegration, Forschung und Bildung  
- **TAZ-Coins** werden anstelle von ZEC verwendet und haben keinen echten Wert  
- Das Testnet ist unverzichtbar, bevor Funktionen live auf Mainnet bereitgestellt werden

## Verwandte Seiten

- [Faucets](/using-zcash/faucets): wo du TAZ bekommst
- [Wallets](/using-zcash/wallets): Wallets mit Testnet-Unterstützung
- [Zebra Full Node](/zcash-tech/zebra-full-node): der Knoten, den du für das Testnet betreibst
- [Zcash Netzwerk-Upgrades](/start-here/network-upgrades): was vor Mainnet getestet wird
