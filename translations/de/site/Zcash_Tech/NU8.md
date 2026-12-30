<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8, einfach erklärt

*Neue Schlösser für das Zcash-Haus*

> **Stand vom 19. Dezember 2026:** NU8 wurde am 17. Dezember 2026 um 03:33 UTC (am Abend des 16. Dezember in US-Zeitzonen) bei Block **3.685.000** im Mainnet aktiviert. [ZIP 280](https://zips.z.cash/zip-0280) legte diese Höhe am 13. Dezember 2026 fest; der Vorschlag hat weiterhin den Status „Entwurf“. NU8 wurde im Testnet bei Block 4.726.000 aktiviert.

## Kurzfassung

- NU8 ist das neueste Zcash [Netzwerk-Upgrade](/start-here/network-upgrades). Es soll Zcash auf Quantencomputer vorbereiten.
- Der transparente ZEC erhält eine neue Art von Adresse. An diese gesendete Coins können nur mit **Bonsai** ausgegeben werden, einer Signatur, die auf Hashfunktionen basiert.
- Der **Sapling**-Pool wird zum Pool, aus dem nur noch Coins abfließen können. Du kannst Sapling-Coins weiterhin ausgeben und verschieben, aber neue Coins können nicht mehr hineingelangen.
- Transaktionen erhalten ein neues Format: **v7**. Die älteren Formate funktionieren weiterhin.
- Die Blockzeit bleibt bei 25 Sekunden. NU8 wurde am 17. Dezember 2026 bei Block 3.685.000 im Mainnet aktiviert.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Für wen ist diese Seite gedacht?

- Neulinge, die in den Nachrichten „NU8“ oder „quantenresistentes Zcash“ gesehen haben und eine kurze Erklärung suchen
- Alle, die ZEC auf einer transparenten Adresse, einer Sapling-Adresse oder einer Hardware-Wallet halten
- Autorinnen und Autoren sowie Moderatorinnen und Moderatoren, die eine Seite zum Verlinken brauchen

<br/>

## Das Zcash-Haus

Stell dir Zcash als ein Haus mit drei Türen vor.

- **Das Schaufenster** ist die transparente Seite. Transparente `t`-Adressen funktionieren wie Bitcoin-Adressen, und alle können hineinsehen. Schätzungen aus der Presse zufolge liegen dort etwa 7,45 Millionen ZEC, deren öffentliche Schlüssel bereits offengelegt wurden ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **Die Seitentür** ist [Sapling](/zcash-tech/sapling), der ältere abgeschirmte Pool.
- **Der Tresor** ist [Ironwood](/zcash-tech/ironwood), der neuere abgeschirmte Pool. Seine Notes können in ein zukünftiges Post-Quanten-Protokoll übertragen werden.

Ein großer Quantencomputer könnte eines Tages die alten Schlösser knacken, weil sie auf elliptischen Kurven beruhen. Ein solcher Computer existiert heute nicht. Zcash-Entwickler ziehen es vor, die Schlösser frühzeitig auszutauschen, solange niemand versucht, die Tür zu öffnen.

<br/>

## Was NU8 ändert

### Ein neues Schloss fürs Schaufenster

Heute wird ein transparenter Coin mit einer ECDSA-Signatur ausgegeben. Ein Quantencomputer könnte sie fälschen. NU8 fügt eine neue Art von Adresse hinzu, deren Coins mit **Bonsai** ausgegeben werden ([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai basiert ausschließlich auf Hashfunktionen, und Forschende kennen keinen schnellen Quantenangriff auf eine gute Hashfunktion. Eine Hardware-Wallet kann damit in Sekunden signieren. Die Regeln für die Aufnahme in Zcash stehen in [ZIP 273](https://zips.z.cash/zip-0273).

Alte transparente Coins funktionieren weiterhin und werden wie bisher ausgegeben. Nur Coins, die an die neue Art von Adresse gesendet werden, erhalten den neuen Schutz. Daher müssen Nutzer ihre Coins einmal verschieben, sobald Wallets die Funktion unterstützen.

Der Entwurf von Bonsai wird noch geprüft und wurde bisher noch keiner unabhängigen Sicherheitsprüfung unterzogen.

### Sapling wird zum Pool, aus dem nur noch Coins abfließen können

Nach NU8 können keine neuen Coins mehr in den Sapling-Pool gelangen ([ZIP 219](https://zips.z.cash/zip-0219)). Du kannst Sapling-Coins weiterhin ausgeben, zwischen Sapling-Adressen senden und nach Ironwood oder anderswohin verschieben. Miner können keine Blockbelohnungen mehr in Sapling erhalten.

Der Grund ist, dass Sapling-Notes nach einem Quantenbruch nicht wiederhergestellt werden können. Wird der Zugang geschlossen, wächst der Pool nicht weiter und Entwickler können sich auf Ironwood konzentrieren. Zcash hat das bereits getan. Sprout wurde bei Canopy für neue Coins geschlossen und Orchard bei NU6.3.

Deine Sapling-Coins werden nicht durch NU8 eingefroren. Ein separater Vorschlag würde ab dem 12. Januar 2027 alle Sapling-Ausgaben pausieren. Darüber ist noch nicht entschieden. Siehe [Moving ZEC Out of Sapling](/using-zcash/moving-out-of-sapling), um zu erfahren, was du bis dahin tun solltest.

### Ein neues Transaktionsformat: v7

Eine Transaktion ist wie ein Versandkarton mit Fächern. Das v7-Format ([ZIP 248](https://zips.z.cash/zip-0248)) enthält eine vereinbarte Liste von Fächern. Entwickler können später neue hinzufügen, ohne den Karton neu entwerfen zu müssen. Die Formate v5 und v6 bleiben gültig, und Knoten akzeptieren alle drei.

### Kleinere Punkte

- ZIP 280 führt außerdem die Regeln zur Abschaffung des Network Sustainability Mechanism ([ZIP 233](https://zips.z.cash/zip-0233)), explizite Gebühren ([ZIP 2002](https://zips.z.cash/zip-2002)) und eine Änderung der Finanzierung ([ZIP 1018](https://zips.z.cash/zip-1018)) auf. Damit wird eine neue Sperrkasse für einen künftigen Entwicklungs- und Rechtsverteidigungsfonds eingerichtet und es werden 50.000 ZEC an Zcash Community Grants-Mitteln in den Network Sustainability Mechanism verschoben.
- Entwickler erkennen das Upgrade an seiner Consensus-Branch-ID: `0x42E13092`.

<br/>

## Was NU8 nicht bewirkt

- Die abgeschirmten Pools werden dadurch nicht vollständig postquantensicher. Dieser Pool kommt in einem späteren Schritt; NU8 bereitet den Weg dafür.
- Die Blockzeit bleibt bei 25 Sekunden, wie von [NU7](/zcash-tech/nu7) am 6. November 2026 festgelegt. Die Idee von 20-Sekunden-Blöcken wurde verworfen.

<br/>

## Was du tun musst

### Wenn du ZEC hältst

Im Moment nichts. Sobald deine Wallet ein Update mit NU8-Unterstützung veröffentlicht:

1. Aktualisiere deine Wallet.
2. Verschiebe transparente Coins auf deine neue Post-Quanten-Adresse.
3. Verschiebe Sapling-Coins mit dem Migrationstool deiner Wallet nach Ironwood.

Alte transparente Coins bleiben ausgebbar, du musst dich also nicht beeilen, sie auszugeben. Sapling ist anders: Für den 12. Januar 2027 wird eine Pause vorgeschlagen, also [verschiebe Sapling Coins](/using-zcash/moving-out-of-sapling) vorher.

### Wenn du eine Wallet entwickelst

NU8 ist im Mainnet aktiv, daher stehen Branch-ID und Aktivierungshöhe fest. Füge Unterstützung für den Empfang an den neuen Adressen, Kontostände, Signaturen, Ledger- und Keystone-Firmware, Migrationstools und den Schutz vor der Wiederverwendung einmaliger Schlüssel hinzu.

### Wenn du einen Knoten betreibst

NU8 ist seit Block 3.685.000 aktiv. Knotenversionen ohne NU8-Mainnet-Unterstützung wurden vor Erreichen dieser Höhe eingestellt und vom Netzwerk abgeschnitten. Führe also ein Upgrade durch, falls du das noch nicht getan hast.

- **Zebra**: Verwende nach Möglichkeit [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (oder 8.0.0). Beide folgen NU8. Unterstützt bis Block 3.777.123 (etwa 12. Januar 2027).
- **Zakura**: Verwende nach Möglichkeit [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (oder 1.10.1 / 1.10.0). Alle unterstützen NU8 im Mainnet. Der Support endet etwa bei Block 3.728.739 (Ende Dezember 2026).
- **lightwalletd**: Führe ein Upgrade auf [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0) durch. v0.6.3 und ältere Versionen können V7-Transaktionen nicht verarbeiten und hören bei Block 3.685.000 auf, die Blockchain zu synchronisieren.

### Wenn du eine Börse oder einen Mining-Pool betreibst

Blockbelohnungen können nicht mehr an Sapling ausgezahlt werden, und das Abschirmen neuer Coins in Sapling funktioniert nicht mehr. Plane mit Ironwood- oder transparenten Auszahlungsadressen sowie mit dem neuen Adresstyp.

<br/>

## Die Umfrage unter Coinholdern

Vom 5. Dezember bis zum 8. Dezember 2026 um 8 Uhr EST lief eine unabhängige Umfrage unter Coinholdern (die [Ankündigung](https://x.com/ZakuraZcash/status/2129364079995478024) kam von Zakura). Sie stellte drei Fragen: zu hashbasierten Signaturen für transparente Transaktionen, zu einer vorübergehenden Ironwood-Pause, falls eine Schwachstelle nachgewiesen wird, und zur Abschaltung von Einzahlungen in Sapling. Etwa 1,63 Millionen ZEC nahmen teil, und jede Frage erhielt mehr als 99,5 % Zustimmung ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Die Umfrage ist nicht bindend. ZODL unterstützte die Ziele aller drei Maßnahmen, befürwortete jedoch nicht die Umfrage selbst. Außerdem weist die Organisation darauf hin, dass Einzahlungen in Sapling bereits im Entwurf des NU8-Umfangs enthalten sind (die Position von [ZODL im Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Entwickler koordinieren das Upgrade über ZIPs. Die Ironwood-Pause war lediglich eine Umfragefrage für einen Notfall, und NU8 verfügt über keinen solchen Schalter. Siehe [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting).

<br/>

## Häufige Missverständnisse

- **„NU8 macht ganz Zcash quantensicher.“** Es betrifft die transparente Seite und beginnt, Sapling zu schließen. Ein vollständig postquantensicherer abgeschirmter Pool kommt erst in einem späteren Schritt.
- **„Meine alte t-Adresse wird von selbst sicher.“** Den Schutz erhalten nur Coins, die auf eine neue Post-Quanten-Adresse verschoben werden.
- **„NU8 hat meine Sapling-Coins eingefroren.“** Ausgeben und Migrieren funktioniert auch nach NU8 weiterhin. Eine Pause ab dem 12. Januar 2027 wird separat vorgeschlagen und ist noch nicht beschlossen.
- **„Die Umfrage hat NU8 beschlossen.“** Die Umfrage war nicht bindend. Die ZIPs und Entwickler legen das Upgrade fest.
- **„Bonsai ist ZIP 248.“** Bonsai ist ZIP 274. ZIP 248 bezeichnet das Transaktionsformat.
- **„Die Blöcke werden wieder schneller.“** Die Blockzeit bleibt bei 25 Sekunden.

<br/>

## Glossar

| Begriff | Einfache Erklärung |
|---|---|
| NU8 | Das neueste Zcash-Netzwerk-Upgrade (aktiviert im Mainnet bei Block 3.685.000), definiert in ZIP 280 |
| Post-quantum | So entworfen, dass es Angriffen eines großen Quantencomputers standhält |
| Bonsai | Ein Signaturverfahren auf Basis von Hashfunktionen für transparente Coins (ZIP 274) |
| Transparent address | Eine öffentliche Adresse, die mit `t` beginnt und wie eine Bitcoin-Adresse funktioniert |
| Sapling | Der ältere abgeschirmte Pool, aus dem nur noch Coins abfließen können |
| Ironwood | Der neuere abgeschirmte Pool, Heimat privater ZEC |
| v7 transaction | Das neue Transaktionsformat aus ZIP 248 |
| Consensus branch ID | Die Nummer, die einen Satz von Netzwerkregeln kennzeichnet |

<br/>

## Ressourcen

- [ZIP 280: Bereitstellung des NU8-Netzwerk-Upgrades](https://zips.z.cash/zip-0280)
- [ZIP 273: Post-Quanten-Protokoll für transparente Transaktionen](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, ein postquantenbasiertes Signaturverfahren für transparente Transaktionen](https://zips.z.cash/zip-0274)
- [ZIP 219: Das Hinzufügen neuer Werte zum Chain-Value-Pool von Sapling deaktivieren](https://zips.z.cash/zip-0219)
- [ZIP 248: Erweiterbares Transaktionsformat](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: Die Position von ZODL zur unabhängigen Umfrage unter Coinholdern](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: Ankündigung der Umfrage unter Coinholdern auf X (5. Dez. 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Zcash-Holder unterstützen Post-Quanten-Upgrades in nahezu einstimmiger Abstimmung (8. Dez. 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Zcash-Holder unterstützen drei Maßnahmen zur Quantensicherheit](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Zcash-Entwickler stellen Bonsai vor (Dez. 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Verwandte Seiten

- [NU7](/zcash-tech/nu7)
- [Bonsai, einfach erklärt](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Ist Zcash postquantenresistent?](/zcash-tech/is-zcash-post-quantum)
- [Post-Quanten-Sicherheit](/zcash-tech/post-quantum-security)
- [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting)
- [Zcash Netzwerk-Upgrades](/start-here/network-upgrades)

_Geschrieben von [Olly Okeev](https://x.com/OllyOkeev) für ZecHub._
