<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# NU8 einfach erklärt

*Neue Schlösser für das Zcash-Haus*

> **Stand: 11. Dezember 2026:** NU8 ist noch ein Entwurf. [ZIP 280](https://zips.z.cash/zip-0280) hat den Status „Entwurf“. Darin ist für Testnet die Aktivierungshöhe von Block 4.726.000 festgelegt, während die Aktivierungshöhe für Mainnet noch offen ist. Einzelheiten können sich vor der Veröffentlichung des Upgrades noch ändern.

## Kurzfassung

- NU8 ist das nächste Zcash-[Netzwerk-Upgrade](/start-here/network-upgrades). Damit wird Zcash auf Quantencomputer vorbereitet.
- ZEC erhält eine neue Art von Adresse. Coins, die dorthin gesendet werden, können nur mit **Bonsai** ausgegeben werden, einer Signatur, die auf Hashfunktionen basiert.
- Der **Sapling**-Pool wird nur noch Ausgänge erlauben. Du kannst Sapling-Coins weiterhin ausgeben und verschieben, aber neue Coins können nicht mehr hineingelangen.
- Transaktionen erhalten ein neues Format: **v7**. Die älteren Formate funktionieren weiterhin.
- Die Blockzeit bleibt bei 25 Sekunden. Ein Aktivierungsdatum für Mainnet steht noch nicht fest.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, and draft specifications with no Mainnet date as of December 11, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Für wen ist das gedacht?

- Für Neueinsteiger, die in den Nachrichten „NU8“ oder „quantenresistentes Zcash“ gelesen haben und eine kurze Erklärung möchten
- Für alle, die ZEC auf einer transparenten Adresse, einer Sapling-Adresse oder in einer Hardware-Wallet halten
- Für Autoren und Moderatoren, die eine Seite zum Verlinken brauchen

<br/>

## Das Zcash-Haus

Stell dir Zcash als ein Haus mit drei Türen vor.

- **Der gläserne Laden** ist die transparente Seite. Transparente (`t`) Adressen funktionieren wie bei Bitcoin, und jeder kann hineinschauen. Presseberichte schätzen, dass dort rund 7,45 Millionen ZEC liegen, deren öffentliche Schlüssel bereits offengelegt sind ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **Die Seitentür** ist [Sapling](/zcash-tech/sapling), der ältere abgeschirmte Pool.
- **Der Tresor** ist [Ironwood](/zcash-tech/ironwood), der neuere abgeschirmte Pool. Seine Notes können in ein künftiges Post-Quanten-Protokoll übertragen werden.

Ein großer Quantencomputer könnte eines Tages die alten Schlösser knacken, weil sie auf elliptischer Kurvenmathematik beruhen. Heute gibt es noch keine solche Maschine. Zcash-Entwickler ziehen es vor, die Schlösser frühzeitig auszutauschen, solange noch niemand versucht, die Tür zu öffnen.

<br/>

## Was NU8 ändert

### Ein neues Schloss für den Laden

Heute werden transparente Coins mit einer ECDSA-Signatur ausgegeben. Ein Quantencomputer könnte sie fälschen. NU8 fügt eine neue Art von Adresse hinzu, deren Coins mit **Bonsai** ausgegeben werden ([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai basiert ausschließlich auf Hashfunktionen, und Forschern ist kein schneller Quantenangriff auf eine gute Hashfunktion bekannt. Eine Hardware-Wallet kann damit innerhalb von Sekunden signieren. Die Regeln für die Aufnahme in Zcash stehen in [ZIP 273](https://zips.z.cash/zip-0273).

Alte transparente Coins funktionieren weiterhin und werden wie bisher ausgegeben. Nur Coins, die an die neue Art von Adresse gesendet werden, erhalten den neuen Schutz. Daher müssen Nutzer ihre Coins verschieben, sobald Wallets diese Funktion unterstützen.

Der Entwurf für Bonsai wird noch geprüft und wurde bisher nicht unabhängig sicherheitsüberprüft.

### Sapling wird nur noch Ausgänge erlauben

Nach NU8 können keine neuen Coins mehr in den Sapling-Pool gelangen ([ZIP 219](https://zips.z.cash/zip-0219)). Du kannst Sapling-Coins weiterhin ausgeben, zwischen Sapling-Adressen senden und zu Ironwood oder an einen anderen Ort übertragen. Miner können keine Blockbelohnungen mehr in Sapling erhalten.

Der Grund dafür ist, dass Sapling-Notes nach einem Quantenbruch nicht wiederhergestellt werden können. Wenn der Zugang geschlossen wird, kann der Pool nicht weiter wachsen, und Entwickler können sich auf Ironwood konzentrieren. Zcash hat das schon früher getan. Sprout wurde bei Canopy für neue Coins geschlossen, Orchard bei NU6.3.

Deine Sapling-Coins sind nicht eingefroren.

### Ein neues Transaktionsformat: v7

Eine Transaktion ist wie ein Versandkarton mit verschiedenen Fächern. Das v7-Format ([ZIP 248](https://zips.z.cash/zip-0248)) enthält eine vereinbarte Liste von Fächern. Entwickler können später neue hinzufügen, ohne den Karton neu entwerfen zu müssen. Die Formate v5 und v6 bleiben gültig, und Knoten akzeptieren alle drei.

### Weitere kleinere Punkte

- ZIP 280 führt außerdem die Regeln zur Abschaffung des Network Sustainability Mechanism ([ZIP 233](https://zips.z.cash/zip-0233)), explizite Gebühren ([ZIP 2002](https://zips.z.cash/zip-2002)) und eine Änderung der Finanzierung auf ([ZIP 1018](https://zips.z.cash/zip-1018)). Damit wird eine neue Sperrbox für einen künftigen Entwicklungs- und Rechtsschutzfonds eingerichtet und es werden 50.000 ZEC an Mitteln von Zcash Community Grants in den Network Sustainability Mechanism verschoben.
- Entwickler identifizieren das Upgrade anhand seiner Konsens-Branch-ID: `0x42E13092`.

<br/>

## Was NU8 nicht bewirkt

- Es macht die abgeschirmten Pools nicht vollständig post-quanten-sicher. Dieser Pool kommt in einem späteren Schritt, und NU8 bereitet den Weg dafür.
- Die Blockzeit bleibt bei 25 Sekunden, wie von [NU7](/zcash-tech/nu7) am 6. November 2026 festgelegt. Die Idee mit 20-Sekunden-Blöcken wurde verworfen.
- Es gibt kein Mainnet-Datum. Die Aktivierungshöhe wird in ZIP 280 festgelegt, sobald die Spezifikationen fertig sind.

<br/>

## Was du tun musst

### Wenn du ZEC hältst

Im Moment nichts. Sobald ein Wallet-Update mit NU8-Unterstützung verfügbar ist und die Aktivierungshöhe feststeht:

1. Aktualisiere deine Wallet.
2. Verschiebe transparente Coins auf deine neue Post-Quanten-Adresse.
3. Verschiebe Sapling-Coins mit dem Migrationstool deiner Wallet zu Ironwood.

Alte Coins bleiben ausgebbar, du musst dich also nicht beeilen.

### Wenn du eine Wallet entwickelst

Erster Schritt: Füge die NU8-Branch-ID hinzu und ermittle die Aktivierungshöhe aus mehreren unabhängigen Quellen, zum Beispiel aus zwei von drei Quellen. Zweiter Schritt, sobald die endgültigen Spezifikationen vorliegen: Empfang an den neuen Adressen, Kontostände, Signieren, Firmware für Ledger und Keystone, Migrationstools und Schutz vor der Wiederverwendung von Einmalschlüsseln.

### Wenn du eine Börse oder einen Mining-Pool betreibst

Blockbelohnungen können nicht mehr an Sapling ausgezahlt werden, und das Abschirmen neuer Coins in Sapling funktioniert nicht mehr. Plane Ironwood- oder transparente Auszahlungsadressen sowie den neuen Adresstyp ein, sobald die Spezifikationen endgültig sind.

<br/>

## Die Umfrage unter Coinholdern

Vom 5. Dezember bis zum 8. Dezember 2026 um 8 Uhr EST lief eine unabhängige Umfrage unter Coinholdern (die [Ankündigung](https://x.com/ZakuraZcash/status/2129364079995478024) kam von Zakura). Sie stellte drei Fragen: zu hashbasierten Signaturen für transparente Transaktionen, zu einer vorübergehenden Ironwood-Pause, falls eine Schwachstelle nachgewiesen wird, und zum Abschalten von Einzahlungen in Sapling. Rund 1,63 Millionen ZEC nahmen teil, und jede Antwort erhielt mehr als 99,5 % Zustimmung („Ja“) ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Die Umfrage ist nicht bindend. ZODL unterstützte die Ziele aller drei Maßnahmen, sprach sich aber nicht für die Umfrage selbst aus. Außerdem weist die Organisation darauf hin, dass Einzahlungen in Sapling bereits im Entwurf für NU8 vorgesehen sind ([ZODLs Position im Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Entwickler koordinieren das Upgrade über ZIPs. Die Ironwood-Pause war lediglich eine Umfragefrage für den Notfall, und NU8 verfügt über keinen solchen Schalter. Siehe [Abstimmungen abgeschirmter Coinholder](/zcash-tech/shielded-coinholder-voting).

<br/>

## Häufige Irrtümer

- **„NU8 macht ganz Zcash quantensicher.“** Es schützt die transparente Seite und beginnt, Sapling zu schließen. Ein vollständig post-quanten-sicherer abgeschirmter Pool kommt erst später.
- **„Meine alte t-Adresse wird von selbst sicher.“** Nur Coins, die auf eine neue Post-Quanten-Adresse verschoben werden, erhalten den Schutz.
- **„Meine Sapling-Coins werden eingefroren.“** Ausgeben und Migrieren funktioniert auch nach NU8 weiterhin.
- **„Die Umfrage hat NU8 entschieden.“** Die Umfrage war nicht bindend. Die ZIPs und Entwickler legen das Upgrade fest.
- **„Bonsai ist ZIP 248.“** Bonsai ist ZIP 274. ZIP 248 ist das Transaktionsformat.
- **„Die Blöcke werden wieder schneller.“** Die Blockzeit bleibt bei 25 Sekunden.

<br/>

## Glossar

| Begriff | Bedeutung in einfachen Worten |
|---|---|
| NU8 | Das nächste Zcash-Netzwerk-Upgrade, definiert in ZIP 280 |
| Post-quantum | So entwickelt, dass es Angriffen durch einen großen Quantencomputer widersteht |
| Bonsai | Ein Signaturverfahren auf Basis von Hashfunktionen für transparente Coins (ZIP 274) |
| Transparent address | Eine öffentliche Adresse, die mit `t` beginnt und wie eine Bitcoin-Adresse funktioniert |
| Sapling | Der ältere abgeschirmte Pool, der künftig nur noch Ausgänge erlaubt |
| Ironwood | Der neuere abgeschirmte Pool, der Platz für private ZEC bietet |
| v7 transaction | Das neue Transaktionsformat aus ZIP 248 |
| Consensus branch ID | Die Nummer, die eine Gruppe von Netzwerkregeln kennzeichnet |

<br/>

## Ressourcen

- [ZIP 280: Bereitstellung des NU8-Netzwerk-Upgrades](https://zips.z.cash/zip-0280)
- [ZIP 273: Transparentes Post-Quanten-Protokoll](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, ein Post-Quanten-Signaturverfahren für transparente Transaktionen](https://zips.z.cash/zip-0274)
- [ZIP 219: Hinzufügen neuer Werte zum Sapling-Chain-Value-Pool deaktivieren](https://zips.z.cash/zip-0219)
- [ZIP 248: Erweiterbares Transaktionsformat](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: ZODLs Position zur unabhängigen Umfrage unter Coinholdern](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: Ankündigung der Umfrage unter Coinholdern auf X (5. Dez. 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Zcash-Holder unterstützen Post-Quanten-Upgrades mit nahezu einstimmigem Votum (8. Dez. 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Zcash-Holder unterstützen drei Quanten-Sicherheitsmaßnahmen](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Zcash-Entwickler stellen Bonsai vor (Dez. 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Verwandte Seiten

- [NU7](/zcash-tech/nu7)
- [Bonsai, einfach erklärt](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Ist Zcash post-quanten-sicher?](/zcash-tech/is-zcash-post-quantum)
- [Post-Quanten-Sicherheit](/zcash-tech/post-quantum-security)
- [Abstimmungen abgeschirmter Coinholder](/zcash-tech/shielded-coinholder-voting)
- [Zcash Netzwerk-Upgrades](/start-here/network-upgrades)

_Geschrieben von [Olly Okeev](https://x.com/OllyOkeev) für ZecHub._
