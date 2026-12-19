<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sprout

> Zcash wurde am 28. Oktober 2016 mit dem abgeschirmten Sprout-Pool gestartet.

> **Warnung:** NU7 wurde am 6. November 2026 (UTC) auf Mainnet-Höhe 3.543.405 aktiviert (siehe [ZIP 259](https://zips.z.cash/zip-0259)). Seitdem bleiben ZEC im Sprout-Pool nicht ausgebbar, da Transaktionen der Version 4 nicht mehr gültig sind (ZIP 2003). Hintergrund zu den Wiederherstellungsoptionen findest du unter [Wiederherstellung von Guthaben](../using-zcash/recovering-funds).

## Kurz gesagt

* Sprout startete Zcash, das seit dem Genesis-Block am 28. Oktober 2016 live ist.
* Es führte die ersten praxistauglichen abgeschirmten zk-SNARK-Transaktionen ein: Absender, Empfänger und Betrag bleiben verborgen, und das Netzwerk kann die Transaktion verifizieren.
* Seine öffentlichen Parameter stammen aus der Ceremony, einem Setup mit sechs Personen, das sicher bleibt, wenn nur ein Teilnehmer seinen geheimen Anteil zerstört.
* Sprout bildet die Grundlage für jedes spätere Upgrade. ZIP 200 bezeichnet seine Regeln als Consensus Branch ID 0.
* Seit NU7 sind ZEC, die im Sprout-Pool verbleiben, nicht ausgebbar. Die Coins wurden nicht verbrannt. Siehe [Wiederherstellung von Guthaben](/using-zcash/recovering-funds).

## Kernerklärung

Das Wichtigste vorweg: Sprout ist der Ursprung von Zcash, das erste Mal, dass privates, verifizierbares Geld auf einer live laufenden blockchain funktionierte.

Sprout ist der ursprüngliche Start des Zcash-Netzwerks, nicht ein späteres [Netzwerk-Upgrade](../start-here/network-upgrades). Es ging mit dem Genesis-Block am 28. Oktober 2016 live. Es gibt keine nummerierte ZIP, die Sprout definiert: Der ZIP-Prozess begann erst später mit Overwinter, daher wird Sprout durch die ursprüngliche Zcash Protocol Specification und die Zerocash-Konstruktion beschrieben, auf der es aufgebaut wurde. Die [Electric Coin Company](../zcash-organizations/electric-coin-company) (damals die Zerocoin Electric Coin Company), unter der Leitung von Zooko Wilcox, entwickelte und veröffentlichte es. Sprout führte die ersten praxistauglichen abgeschirmten zk-SNARK-Transaktionen und den ursprünglichen abgeschirmten Pool ein, sodass Menschen ZEC senden konnten, wobei Absender, Empfänger und Betrag verborgen blieben, während das Netzwerk weiterhin überprüfte, dass die Salden stimmten. Der Name sollte eine junge, sprießende Chain signalisieren, von der das Team erwartete, dass sie wachsen würde.

Warum das wichtig ist. Jede öffentliche blockchain vor Sprout stellte deine Zahlungen offen zur Schau: Jeder konnte sehen, wer wem wie viel bezahlt hat. Sprout war das erste live laufende, permissionless Netzwerk, das diese Details verbarg und dennoch bewies, dass niemand schummelte. Das ist wichtig für gewöhnliche finanzielle Privatsphäre, so wie man sie von Bargeld oder einem Kontoauszug erwartet, den sonst niemand lesen kann. Es bewies außerdem, dass starke On-Chain-Privatsphäre in der Praxis funktionieren konnte, also nicht nur auf dem Papier. Die Trusted-Setup-Ceremony, die das möglich machte, wurde zu einem Bezugspunkt für spätere kryptografische Arbeiten, und das langsame, speicherintensive Proving-System, mit dem Sprout ausgeliefert wurde, war genau der Anstoß dafür, dass das Team zwei Jahre später Sapling entwickelte.

### Erstes Shielded Pool

Sprout schuf zwei Arten von Adressen. Transparente Adressen (t-addresses) funktionieren wie bei Bitcoin, mit Details, die im öffentlichen Ledger sichtbar sind. Abgeschirmte Adressen (z-addresses) senden Mittel in den Sprout-[Shielded Pool](../using-zcash/shielded-pools), in dem Absender, Empfänger und Betrag verborgen bleiben. Der Trick sind [zk-SNARKs](../zcash-tech/zk-snarks), Zero-Knowledge-Beweise, die es einer Transaktion erlauben zu zeigen, dass sie gültig ist, ohne Doppelausgaben und mit korrekt aufaddierten Salden, ohne irgendeines der Details offenzulegen. Sprout war das erste Mal, dass dies in der Produktion auf einer live laufenden Kryptowährung funktionierte.

![Transparente Transaktionen legen Absender, Empfänger und Betrag offen, während abgeschirmte Sprout-Transaktionen alle drei verbergen und dennoch verifizierbar bleiben](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### Die Zeremonie

Die zk-SNARKs in Sprout benötigten einen Satz öffentlicher Parameter, und deren sichere Erzeugung erforderte ein einmaliges Setup namens Ceremony. Sechs Teilnehmer an getrennten, weit voneinander entfernten Orten erzeugten jeweils ein geheimes Teilstück, genannt toxic waste. Falls jemals alle Teilstücke wieder zusammengesetzt würden, könnte man ZEC aus dem Nichts fälschen. Das Design machte aus diesem Risiko eine einfache Regel: Solange mindestens ein Teilnehmer sein Teilstück zerstörte, konnte das vollständige Geheimnis niemals rekonstruiert werden, sodass Fälschungen unmöglich blieben. Zu den Teilnehmern, deren Namen öffentlich bekannt sind, gehören Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh, Peter Todd und Derek Hinch von NCC Group. Ein Teilnehmer entschied sich, anonym zu bleiben.

![Die Ceremony: sechs Teilnehmer erzeugen private Fragmente und zerstören dann den toxic waste, sodass nur die öffentlichen Sprout-Parameter übrig bleiben](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### Der Ursprung

Sprout bildet die Grundlage, auf der jede spätere Änderung aufbaut. Als mit Overwinter der Mechanismus für Netzwerk-Upgrades eingeführt wurde, bezeichnete er die ursprünglichen Regeln als Konsenszweig-ID 0, was einfach bedeutet, dass noch kein Upgrade angewendet wurde. Alles seither (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6 und weitere) baut auf der Kette auf, die Sprout begonnen hat. Der Start wurde im August 2016 für eine Genesis am 28. Oktober angekündigt; die Ceremony fand in den Wochen davor statt, und der fest einprogrammierte Zeitstempel des Genesis-Blocks lautet 28. Oktober 2016, 07:56 UTC.

![Zeitleiste von der Ankündigung im August 2016 über die Parameter-Ceremony bis zum Sprout-Start am 28. Oktober 2016](/content-images/sprout-timeline-348766352a.webp)

## Visual / Analogie

Sprout funktioniert wie das erste Postamt mit Glaswänden. Jeder kann beobachten, wie Briefe hineingehen und herauskommen, und jeder kann überprüfen, dass jede Briefmarke bezahlt wurde. Niemand kann die Namen auf den Umschlägen lesen oder sehen, was darin ist.

Die Ceremony funktioniert wie eine Meisterbriefmarkenform, die in sechs Teile geschnitten und sechs Personen in verschiedenen Städten übergeben wird. Jede Person schmilzt ihr Teil ein, wenn die Aufgabe erledigt ist. Ist auch nur ein Teil verschwunden, kann niemand die Form wiederherstellen und gefälschte Briefmarken drucken.

## Häufige Fehler

- **Sprout als Netzwerk-Upgrade zu bezeichnen.** Sprout ist der Launch selbst. Es ist seit Block 0 aktiv und hat daher keine Aktivierungshöhe.
- **Nach einem Sprout ZIP zu suchen.** Der ZIP-Prozess begann später mit Overwinter. Sprout wird durch die Zcash Protocol Specification und die Zerocash-Konstruktion beschrieben.
- **Zu denken, man müsse allen sechs Ceremony-Teilnehmern vertrauen.** Ein einziger ehrlicher Teilnehmer, der seinen Teil zerstört hat, genügt, um gefälschte ZEC auszuschließen.
- **Anzunehmen, dass deine Wallet heute den Sprout-Pool verwendet.** Die meisten Wallets verwenden neuere abgeschirmte Pools ab Sapling.
- **Zu erwarten, ZEC nach NU7 aus Sprout herausbewegen zu können.** Transaktionen der Version 4 sind nicht mehr gültig, daher können Sprout-Gelder im aktuellen Netzwerk nicht ausgegeben werden.

## Glossar

| Begriff | Bedeutung in einfachem Deutsch |
|---|---|
| zk-SNARK | Ein Zero-Knowledge-Beweis, der zeigt, dass eine Transaktion gültig ist, ohne Absender, Empfänger oder Betrag offenzulegen |
| Shielded pool | Der private Bereich von Zcash, in dem Beträge und Beteiligte verborgen sind. Der Sprout-Pool war der erste |
| z-address and t-address | Eine z-address ist abgeschirmt und hält Details privat. Eine t-address ist transparent und zeigt Details im öffentlichen Ledger |
| The Ceremony | Das Multi-Party-Setup von 2016, das die öffentlichen Parameter von Sprout erzeugte und danach den toxic waste verwarf |
| Toxic waste | Die geheimen Schlüsselteile aus der Ceremony, die zerstört werden mussten, damit ZEC nicht gefälscht werden konnte |
| Consensus branch id 0 | Die Bezeichnung für die Regeln von Sprout, also die Grundlage vor jedem Netzwerk-Upgrade |

## FAQ

Verändert Sprout heute mein ZEC oder meine Privatsphäre? Nein. Sprout ist Geschichte, der Start, mit dem die Chain begann, auf der dein ZEC existiert. Deine Coins und deine Privatsphäre hängen heute von der Wallet und dem abgeschirmten Pool ab, die du jetzt verwendest, nicht von irgendetwas, das du wegen Sprout tun müsstest.

Warum gibt es keine ZIP-Nummer für Sprout? Der ZIP-Prozess begann später mit dem Overwinter-Upgrade. Sprout ist der ursprüngliche Start, beschrieben durch die Zcash-Protokollspezifikation und die Zerocash-Konstruktion, auf der es basierte. ZIP 200 erwähnt Sprout nur rückblickend als Konsens-Branch-ID 0, die Grundlage vor jedem Upgrade.

Musste ich den sechs Personen in der Ceremony vertrauen? Das Setup wurde so aufgebaut, dass nur eine von ihnen ehrlich sein musste. Jede hielt einen geheimen Teil, und solange ein einzelner Teilnehmer seinen zerstörte, konnte das vollständige Geheimnis niemals wiederhergestellt werden, und niemand konnte ZEC fälschen. Fünf Teilnehmer wurden öffentlich benannt, und einer blieb anonym.

Ist der Sprout-Pool derjenige, den meine Wallet heute benutzt? Wahrscheinlich nicht. Sprout war der erste abgeschirmte Pool, aber spätere Upgrades wie Sapling führten ein schnelleres abgeschirmtes Design ein, und die meisten Wallets verwenden heute neuere Pools. Sprout bleibt trotzdem wichtig als die Arbeit, die bewies, dass private, verifizierbare Transaktionen in einem live laufenden Netzwerk funktionieren können.

Was unterschied Sprout von Bitcoin? Bitcoin stellt jede Zahlung in ein öffentliches Ledger, in dem Beträge und Adressen sichtbar sind. Sprout fügte abgeschirmte Transaktionen hinzu, die Absender, Empfänger und Betrag verbergen, während das Netzwerk trotzdem bestätigen kann, dass die Transaktion gültig ist. Transparente Adressen blieben ebenfalls erhalten, sodass beide Arten auf derselben Chain existieren.

## Teste dein Verständnis

Sprout wird oft als Netzwerk-Upgrade mit einer Aktivierungshöhe bezeichnet. Warum ist das nicht ganz richtig?

<details>
<summary>Antwort</summary>

Sprout ist der ursprüngliche Start von Zcash, kein späteres Upgrade. Es ist seit dem Genesis-Block (Block 0) am 28. Oktober 2016 aktiv, daher gibt es keine Aktivierungshöhe, auf die verwiesen werden könnte. Der Mechanismus für Netzwerk-Upgrades kam später und kennzeichnete die Regeln von Sprout als Konsens-Branch-ID 0, die Ausgangsbasis vor jedem Upgrade.
</details>

### Ressourcen

[ZIP 200: Netzwerk-Upgrade-Mechanismus](https://zips.z.cash/zip-0200)

[Zcash-Netzwerk-Upgrades](https://z.cash/upgrade/)

[Electric Coin Company: Zcash Sprout-Start](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: Das Design der Ceremony](https://electriccoin.co/blog/the-design-of-the-ceremony/)

### Siehe auch

[Shielded Pools](../using-zcash/shielded-pools)

[zk-SNARKs](../zcash-tech/zk-snarks)

[Zcash Netzwerk-Upgrades](../start-here/network-upgrades)

[Was sind ZEC und Zcash](../start-here/what-is-zec-and-zcash)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

## Verwandte Seiten

- [Overwinter](/zcash-tech/overwinter): das erste Netzwerk-Upgrade nach Sprout.
- [Sapling](/zcash-tech/sapling): das schnellere abgeschirmte Design, das auf Sprout folgte.
- [zk-SNARKs](/zcash-tech/zk-snarks): die Beweise, die Sprout-Transaktionen privat und überprüfbar machen.
- [Abgeschirmte Pools](/using-zcash/shielded-pools): wie sich der Sprout-Pool mit den heute genutzten Pools vergleichen lässt.
- [NU7](/zcash-tech/nu7): das Upgrade, das Ausgaben aus dem Sprout-Pool beendete.
- [Wiederherstellung von Guthaben](/using-zcash/recovering-funds): Hintergrundinformationen zu Optionen für alte Guthaben.

---

Serie: [Index der Netzwerk-Upgrades](../start-here/network-upgrades) · Nächstes: [Overwinter](../zcash-tech/overwinter)
