<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Overwinter.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Overwinter

> Overwinter wurde auf dem Zcash-Mainnet bei Block 347.500 (26. Juni 2018 UTC) aktiviert.

## Kurz gesagt

* Overwinter war das erste Zcash-Netzwerk-Upgrade und wurde bei Block 347.500 am 26. Juni 2018 (UTC) aktiviert.
* Es fügte keine Shielded-Funktionen hinzu. Seine Aufgabe war es, die Bereitstellung jedes späteren Upgrades sicher zu machen.
* Der Network Upgrade Mechanism (ZIP 200) gibt jedem Upgrade eine Konsens-Branch-ID und eine Aktivierungshöhe.
* Der bidirektionale Replay-Schutz (ZIP 143) bindet jede Signatur an einen Branch, sodass eine Transaktion nicht in einem anderen wiederverwendet werden kann.
* Der Ablauf von Transaktionen (ZIP 203) entfernt eine Transaktion aus dem Mempool, wenn sie nicht bis zu einer festgelegten Höhe geschürft wird.

## Kernerklärung

Was du mitnimmst: wie Zcash gelernt hat, seine eigenen Regeln sicher zu ändern, und warum diese Grundlage jedes spätere Upgrade, beginnend mit Sapling, überhaupt erst möglich gemacht hat.

Overwinter ist ein Zcash [Netzwerk-Upgrade](../start-here/network-upgrades), das erste nach dem Start des Netzwerks. Es wird durch mehrere Zcash Improvement Proposals definiert: [ZIP 200](https://zips.z.cash/zip-0200), [ZIP 201](https://zips.z.cash/zip-0201), [ZIP 202](https://zips.z.cash/zip-0202), [ZIP 203](https://zips.z.cash/zip-0203) und [ZIP 143](https://zips.z.cash/zip-0143). Overwinter fügte keine neuen abgeschirmten Funktionen hinzu. Stattdessen härtete es das Protokoll, sodass zukünftige Upgrades sicher ausgeliefert werden konnten. Das Upgrade ist durch die [Electric Coin Company](../zcash-organizations/electric-coin-company) auf der offiziellen Zcash-Upgrade-Seite dokumentiert.

Warum das wichtig ist. Die Regeln einer laufenden blockchain zu ändern, ist gefährlich. Wenn es schiefgeht, können zwei Versionen des Netzwerks uneins sein, oder eine für eine Chain bestimmte Transaktion kann auf eine andere kopiert werden. Vor Overwinter hatte Zcash keine standardisierte, replay-sichere Methode, um eine Regeländerung zu koordinieren. Overwinter hat das behoben. Es gab Zcash einen formalen Prozess für Upgrades und, ebenso wichtig, beidseitigen Replay-Schutz, sodass eine Transaktion, die unter einem Regelwerk gültig ist, nicht unter einem anderen erneut ausgeführt werden kann. Diese Grundlage machte es möglich, Sapling und jedes darauf folgende Upgrade reibungslos zu aktivieren.

![Vor und nach Overwinter: davor kein standardisierter Upgrade-Pfad und kein Replay-Schutz. Danach ein Netzwerk-Upgrade-Mechanismus mit beidseitigem Replay-Schutz und sicheren zukünftigen Upgrades](/content-images/overwinter-before-after-acf4f5d283.webp)

### Der Upgrade-Mechanismus

Overwinter führte den Netzwerk-Upgrade-Mechanismus ein, der in [ZIP 200](https://zips.z.cash/zip-0200) definiert ist. Jedes Upgrade definiert nun zwei Dinge: eine Konsens-Branch-ID, die den aktuellen Regelsatz benennt, und eine Aktivierungshöhe, den Block, ab dem die neuen Regeln gelten. Dadurch erhalten alle, die Zcash-Software ausführen, ein klares Zeitfenster für die Aktualisierung vor der Umstellung.

Overwinter selbst wurde im Mainnet bei Block 347.500 aktiviert.

[ZIP 201](https://zips.z.cash/zip-0201) regelt, wie Knoten rund um ein Upgrade miteinander umgehen. Vor der Aktivierung verbinden sich Knoten bevorzugt mit Peers, die dieselbe Version ausführen. Bei der Aktivierung trennt ein Knoten die Verbindung zu Peers, die sich auf einem anderen Consensus Branch befinden, sodass sich das Netzwerk sauber entlang der neuen Regeln aufteilt, statt durcheinanderzugeraten.

### Replay-Schutz

Ein Replay liegt vor, wenn jemand eine Transaktion, die auf einer Chain gültig war, nimmt und sie auf einer anderen erneut sendet. Overwinter schließt diese Tür mit einem neuen Signaturschema, das in [ZIP 143](https://zips.z.cash/zip-0143) definiert ist. Wenn ein Wallet eine Transaktion signiert, bindet die Signatur jetzt die Konsens-Branch-ID der aktuellen Chain ein. Eine für einen Branch signierte Transaktion ist auf keinem anderen Branch gültig – in keine der beiden Richtungen. Das bedeutet beidseitiger Replay-Schutz.

Dies arbeitet Hand in Hand mit dem neuen Transaktionsformat der Version 3 aus [ZIP 202](https://zips.z.cash/zip-0202), das manchmal Overwintered-Format genannt wird. Es fügt ein fOverwintered-Flag und eine Versionsgruppen-ID hinzu, die deutlich machen, zu welchem Satz von Konsensregeln eine Transaktion gehört. Als Nebeneffekt verbesserte das neue Signaturschema auch die Geschwindigkeit, mit der transparente Transaktionen validiert werden.

![So funktioniert Replay-Schutz: Ein Wallet signiert eine Transaktion, die sich auf die aktuelle Consensus Branch ID festlegt, sodass die Transaktion auf keinem anderen Branch erneut abgespielt werden kann](/content-images/overwinter-replay-flow-754ec8578a.webp)

### Transaktionsablauf

[ZIP 203](https://zips.z.cash/zip-0203) führte ein Ablaufdatum für Transaktionen ein. Eine Transaktion kann nun eine Ablauf-Blockhöhe festlegen. Wurde sie bis zu dieser Höhe nicht gemined, entfernen Knoten sie aus dem Mempool, dem Warteraum für unbestätigte Transaktionen. Davor konnte eine Transaktion lange unbestätigt liegen bleiben. Das Ablaufdatum bedeutet, dass eine festhängende Transaktion sich letztlich von selbst erledigt, was die Unsicherheit für dich verringert und verhindert, dass sich der Mempool mit alten, nicht geminten Transaktionen füllt.

### Wo es einzuordnen ist

Overwinter war das erste Zcash-Netzwerk-Upgrade nach dem Mainnet-Start im Oktober 2016 und wurde bewusst vor Sapling ausgeliefert. Seine Aufgabe war Infrastruktur, nicht Features. Indem es zuerst den Upgrade-Mechanismus und die Replay-Schutz-Mechanik einführte, gab es jedem späteren Upgrade (Sapling, Blossom, Heartwood, Canopy, NU5 und den darauffolgenden) einen sicheren Aktivierungspfad.

![Zeitleiste vom Sprout-Start im Oktober 2016 über die Phase von 2016 bis 2018 ohne Upgrade-Framework bis zu Overwinter im Juni 2018](/content-images/overwinter-timeline-689d9bcf20.webp)

## Visual / Analogie

Overwinter funktioniert wie eine Eisenbahn, die auf einen neuen Fahrplan umstellt. Alle erfahren im Voraus das Datum der Umstellung (die Aktivierungshöhe) und den Namen des neuen Fahrplans (die Consensus Branch ID).

Jedes Ticket wird mit dem Fahrplan versehen, für den es gekauft wurde. Ein Ticket für den alten Fahrplan ist im neuen nutzlos, und ein Ticket für den neuen Fahrplan ist im alten nutzlos (beidseitiger Replay-Schutz). Jedes Ticket trägt außerdem einen letzten Gültigkeitstag, sodass ein ungenutztes Ticket nicht ewig bestehen bleibt (Ablauf von Transaktionen).

## Häufige Fehler

- **Anzunehmen, dass Overwinter Sapling oder abgeschirmte Adressen eingeführt hat.** Es hat keine abgeschirmten Funktionen hinzugefügt. Sapling kam vier Monate später zusätzlich dazu.
- **Anzunehmen, dass Replay-Schutz nur in eine Richtung funktioniert.** Eine Signatur legt sich auf die aktuelle Konsenszweig-ID fest und ist daher auf jedem anderen Zweig in beide Richtungen ungültig.
- **Den 25. und den 26. Juni als zwei verschiedene Ereignisse zu behandeln.** Die Aktivierung erfolgte am 26. Juni 2018 um 01:37 UTC, was in vielen westlichen Zeitzonen nach Ortszeit noch der 25. Juni war.
- **Zu erwarten, dass eine festhängende Transaktion für immer im Mempool wartet.** Nach ihrer Ablaufhöhe verwerfen Knoten sie.
- **Zu denken, dass du heute etwas wegen Overwinter tun musst.** Jede aktuelle Zcash-Wallet und jeder aktuelle Knoten folgt bereits seinen Regeln.

## Glossar

| Begriff | Einfache Bedeutung |
|---|---|
| Network upgrade (NU) | Eine koordinierte Änderung der Konsensregeln von Zcash, aktiviert bei einer festgelegten Blockhöhe |
| Consensus branch id | Eine kurze Kennung, die das aktuelle Set von Konsensregeln bezeichnet |
| Activation height | Der Block, ab dem die neuen Regeln eines Netzwerk-Upgrades gelten |
| Replay protection | Eine Regel, die verhindert, dass eine auf einer Chain gültige Transaktion auf einer anderen wiederverwendet wird |
| Mempool | Der Pool von Transaktionen, die gesendet, aber noch nicht in einen Block gemined wurden |
| Transaction expiry | Eine Ablauf-Blockhöhe, nach der eine nicht geminte Transaktion verworfen wird |

## FAQ

Hat Overwinter mein ZEC oder meine Privatsphäre verändert? Nein. Overwinter fügte keine neuen Features hinzu und griff nicht in Shielded-Transaktionen ein. Es war die technische Grundlage für sichere zukünftige Upgrades. Deine Mittel und deine Privatsphäre blieben unverändert.

Hat Overwinter Sapling oder Shielded-Adressen hinzugefügt? Nein. Overwinter fügte keine Shielded-Features hinzu. Es bereitete den Boden dafür, dass Sapling später sicher aktiviert werden konnte.

Was ist eine Konsenszweig-ID? Sie ist eine kurze Bezeichnung für den aktuellen Regelsatz. Transaktionen verpflichten sich dazu, wenn sie signiert werden, wodurch Zcash seinen Schutz vor Wiederholungsangriffen erhält.

Warum nennen manche Quellen den 25. Juni und andere den 26. Juni? Overwinter wurde am 26. Juni 2018 um 01:37 UTC aktiviert. Das ist kurz nach Mitternacht UTC, daher zeigte die lokale Uhr in vielen westlichen Zeitzonen noch den 25. Juni an. Es ist derselbe Block und derselbe Zeitpunkt.

Wofür ist das Ablaufdatum von Transaktionen gut? Es bedeutet, dass eine Transaktion, die nie gemined wird, nicht ewig hängen bleibt. Nach ihrer Ablaufhöhe verwerfen Knoten sie, sodass du bei einer festhängenden Zahlung nicht im Unklaren bleibst.

Muss ich etwas tun? Nein. Overwinter wurde 2018 aktiviert. Jede aktuelle Zcash-Wallet oder jeder Knoten befolgt diese Regeln bereits.

## Teste dein Verständnis

Overwinter fügte keine neuen Shielded-Features hinzu. Warum gilt es trotzdem als eines der wichtigsten Upgrades in der Geschichte von Zcash?

<details>
<summary>Antwort</summary>

Weil es die Mechanik aufgebaut hat, von der jedes spätere Upgrade abhängt. Overwinter führte den Network Upgrade Mechanism und den beidseitigen Replay-Schutz ein und gab Zcash damit einen standardisierten, sicheren Weg, seine Konsensregeln zu ändern. Ohne diese Grundlage hätten Sapling und die darauffolgenden Upgrades nicht sauber aktiviert werden können.
</details>

### Ressourcen

[ZIP 200: Network Upgrade Mechanism](https://zips.z.cash/zip-0200)

[ZIP 201: Network Peer Management for Overwinter](https://zips.z.cash/zip-0201)

[ZIP 202: Version 3 Transaction Format for Overwinter](https://zips.z.cash/zip-0202)

[ZIP 203: Transaction Expiry](https://zips.z.cash/zip-0203)

[ZIP 143: Transaction Signature Validation for Overwinter](https://zips.z.cash/zip-0143)

[Overwinter Network Upgrade](https://z.cash/upgrade/overwinter/)

### Siehe auch

[Zcash Netzwerk-Upgrades](../start-here/network-upgrades)

[Shielded Pools](../using-zcash/shielded-pools)

[Vollständige Knoten](../zcash-tech/full-nodes)

[NU6.1](../zcash-tech/nu6-1)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

[Was sind ZEC und Zcash](../start-here/what-is-zec-and-zcash)

## Verwandte Seiten

- [Sprout](/zcash-tech/sprout): der ursprüngliche Start, auf dem Overwinter aufbaute.
- [Sapling](/zcash-tech/sapling): das erste Upgrade, das den von Overwinter eröffneten Weg nutzte.
- [Zcash Netzwerk-Upgrades](/start-here/network-upgrades): die vollständige Liste der Upgrades in Reihenfolge.
- [Transaktionen](/using-zcash/transactions): wie Zcash-Transaktionen für Nutzer funktionieren.
- [Vollständige Knoten](/zcash-tech/full-nodes): die Software, die die Upgrade-Regeln durchsetzt.

---

Reihe: [Index der Netzwerk-Upgrades](../start-here/network-upgrades) · Vorherige: [Sprout](../zcash-tech/sprout) · Nächste: [Sapling](../zcash-tech/sapling)
