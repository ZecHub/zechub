<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Zcash Wertpools 

## Kurzfassung

- Zcash hat **fünf Wertpools**: Transparent, Sprout, Sapling, Orchard und Ironwood.
- **Ironwood** ist der neueste Shielded-Pool. Er wurde am 28. Juli 2026 mit NU6.3 bei Block 3.428.143 aktiviert; neue Shielded-Werte fließen in ihn.
- **Orchard** ist **nur zum Ausgeben**: Es können keine neuen Werte hineinfließen, aber vorhandene Guthaben können ausgegeben und in Ironwood migriert werden.
- **Sapling** (Adressen, die mit `zs` beginnen) wird weiterhin akzeptiert und breit unterstützt.
- **Sprout** ist der ursprüngliche Shielded-Pool aus dem Jahr 2016. Neuere Wallets konzentrieren sich auf Sapling und Ironwood.
- **Transparent**-Adressen (`t...`) funktionieren wie bei Bitcoin: Alles ist öffentlich.
- Das Verschieben von Werten zwischen Pools ist öffentlich und wird vom Drehkreuz erfasst. Die privatesten Zahlungen bleiben innerhalb eines Shielded-Pools.

## Was ist ein Wertpool?

Zcash verwaltet Guthaben in getrennten Buchhaltungssystemen, den sogenannten **Wertpools**. Jeder Pool hat eigene kryptografische Regeln und Datenschutzeigenschaften. Das Protokoll erfasst, wie viel Wert sich in jedem Pool befindet, und prüft jede Verschiebung zwischen ihnen. So kann ein Fehler in einem Pool keine Coins in einem anderen erzeugen.

| Pool | Datenschutz | Hinweise |
| --- | --- | --- |
| Transparent | Keiner | Öffentlich wie bei Bitcoin. Adressen beginnen mit `t`. |
| Sprout | Shielded | Der ursprüngliche Pool, gestartet am 28. Oktober 2016. |
| Sapling | Shielded | Eingeführt am 28. Oktober 2018. Adressen beginnen mit `zs`. |
| Orchard | Shielded | Aktiviert am 31. Mai 2022 mit NU5. Seit Ironwood nur zum Ausgeben. |
| Ironwood | Shielded | Aktiviert am 28. Juli 2026 mit NU6.3. Hier fließen neue Shielded-Werte hin. |

In der Regel wählst du den Pool nicht selbst aus. Eine **Unified Address** (`u1...`) bündelt mehrere Empfänger, und deine Wallet wählt für jede Zahlung den passenden Pool.

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Abb. 1: Die drei Shielded-Pools (Sprout, Sapling und Orchard) bis zum 29. Oktober 2025, bevor Ironwood aktiviert wurde

## Die Pools

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood wurde am 28. Juli 2026 bei Block 3.428.143 als Teil des Netzwerk-Upgrades NU6.3 aktiviert.

Der Grund dafür war eine Schwachstelle, die im Mai 2026 im Beweissystem von Orchard gefunden wurde. Es gibt keine Hinweise darauf, dass sie jemals ausgenutzt wurde. Der Fehler bedeutete jedoch, dass die Beweise allein nicht belegen konnten, dass der Shielded-Bestand korrekt war. Statt den Fehler direkt zu beheben, schuf das Netzwerk einen neuen Pool mit einer korrigierten Schaltung und verschob Werte über ein Drehkreuz, das jeden Coin öffentlich erfasst. Diese Buchführung stellt wieder sicher, dass der Shielded-Bestand vollständig gedeckt ist.

Ironwood verwendet erneut das Action-Modell von Orchard und Halo-2-Beweise und verhält sich daher im Alltag genauso. Zwei Dinge sind neu:

- Transaktionen verwenden das v6-Format.
- Ironwood-Notes sind gemäß [ZIP 2005](https://zips.z.cash/zip-2005) **quantenwiederherstellbar**: Der On-Chain-Datensatz eines Coins bleibt wiederherstellbar, falls ein künftiger Quantencomputer die heutige Kryptografie bricht. Das ist ein Wiederherstellungsweg, kein Schutz vor Quantencomputern, und gilt nicht für ältere Pools.

Du brauchst keine neue Adresse. Unter [Ironwood](/zcash-tech/ironwood) findest du Informationen zum Upgrade selbst.

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Abb. 2: Der Pool Orchard bis zum 29. Oktober 2025, bevor Ironwood aktiviert wurde

Orchard wurde am 31. Mai 2022 mit dem Netzwerk-Upgrade NU5 aktiviert. Es führte ein [Shielded-Protokoll](/zcash-tech/orchard) ohne Trusted Setup ein, das auf **Actions** statt auf getrennten Shielded-Eingaben und -Ausgaben basiert. Außerdem wurde es zum wichtigsten Pool für Unified Addresses.

Seit der Aktivierung von Ironwood ist **Orchard nur noch zum Ausgeben** verfügbar. Es können keine neuen Werte hineinfließen. Bereits vorhandene Guthaben können weiterhin ausgegeben werden und fließen über das Drehkreuz in Ironwood. Wallets übernehmen die Verschiebung, und bei den meisten kannst du das Tempo steuern. Jeder Abfluss aus Orchard zeigt seinen Betrag auf der Blockchain. Daher ist es für den Datenschutz wichtig, wie eine Wallet die Beträge aufteilt und zeitlich verteilt.

Wenn du Guthaben in Orchard hast, findest du unter [Ironwood](/zcash-tech/ironwood) Informationen dazu, was die Migration praktisch bedeutet.

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Abb. 3: Der Pool Sapling bis zum 29. Oktober 2025, bevor Ironwood aktiviert wurde

[Sapling](https://z.cash/upgrade/sapling) wurde am 28. Oktober 2018 eingeführt. Damit wurden Shielded-Transaktionen schnell genug für den normalen Gebrauch. Zuvor waren Sprout-Transaktionen langsam und aufwendig zu erstellen.

Was Sapling mit sich brachte:

- Eine deutlich schnellere Erstellung von Shielded-Transaktionen.
- Viewing Keys, mit denen du eingehende und ausgehende Aktivitäten zeigen kannst, ohne deinen Spending Key offenzulegen.
- Separate Schlüssel, mit denen Hardware-Wallets Shielded-Transaktionen signieren können.

Sapling-Adressen beginnen mit `zs`. Sapling ist davon, dass Orchard nur noch zum Ausgeben verfügbar ist, nicht betroffen: Der Pool nimmt weiterhin Guthaben an und wird von Shielded-Wallets unterstützt.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Abb. 4: Der Pool Sprout bis zum 29. Oktober 2025, bevor Ironwood aktiviert wurde

Sprout war das erste offene, erlaubnisfreie Zero-Knowledge-Datenschutzprotokoll. Es startete am 28. Oktober 2016; seine Adressen beginnen mit `zc`. Der Name sollte verdeutlichen, dass die Software noch jung war und weiterentwickelt wurde.

Sprout war auch der Pool, der während der [Mining-Phase mit langsamem Start](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/) verwendet wurde. Diese prägte die Verteilung von ZEC in der Anfangszeit.

Mit der zunehmenden Nutzung von Shielded-Transaktionen erwies sich Sprout als langsam und in puncto Datenschutz und Skalierbarkeit eingeschränkt. Das führte zum Upgrade Sapling. Falls du noch Guthaben in Sprout hast, verschiebe es mit einer kompatiblen Wallet in einen neueren Pool.

<h3 id="transparent" class="text-3xl font-bold my-4">Transparent</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Abb. 5: Der Transparent-Pool bis zum 29. Oktober 2025, bevor Ironwood aktiviert wurde

Der Transparent-Pool bietet keinen Datenschutz. Seine Adressen beginnen mit `t`, und Transaktionen funktionieren wie bei Bitcoin: Es gibt Multisignatur-Unterstützung und öffentliche Adressen, und Absender, Empfänger sowie Betrag sind auf der Blockchain sichtbar.

Viele zentralisierte Börsen verwenden für ZEC-Ein- und Auszahlungen transparente Adressen. Eine Zahlung, die eine dieser Adressen berührt, ist auf dieser Seite öffentlich. Shielded-Transaktionen erfordern bei der Erstellung mehr Rechenaufwand als transparente. Deshalb entscheiden sich manche Dienste weiterhin für transparente Adressen.

## Werte zwischen Pools verschieben

| Verschiebung | Bezeichnung | Datenschutz |
| --- | --- | --- |
| Shielded zu Shielded | z zu z | Am privatesten. Absender, Empfänger und Betrag bleiben verborgen. |
| Shielded zu Transparent | Deshielding | Betrag und transparenter Empfänger sind On-Chain sichtbar. |
| Transparent zu Shielded | Shielding | Die transparente Seite und der verschobene Betrag sind sichtbar. |
| Transparent zu Transparent | t zu t | Vollständig öffentlich. |

Für starken Datenschutz solltest du Guthaben in einem Shielded-Pool behalten und wann immer möglich Shielded-zu-Shielded-Zahlungen senden.

## Migration von Orchard zu Ironwood

Orchard nimmt keine neuen Einzahlungen mehr an. Bereits vorhandene Werte fließen über das Drehkreuz in Ironwood. Die Summen kannst du unter [ironwood.live](https://ironwood.live/) verfolgen.

Was das für dich bedeutet:

1. **Neue Shielded-Aktivitäten** fließen automatisch in Ironwood. Du musst nichts tun.
2. **Vorhandenes Guthaben in Orchard** muss migriert werden. Wallets, die Ironwood unterstützen, übernehmen das für dich, in der Regel schrittweise.
3. **Sapling ist davon nicht betroffen.** Nur Orchard wurde geschlossen.
4. **Das Drehkreuz erfasst jede Überquerung** und zeigt so, dass auf dem Weg keine Coins erzeugt wurden.

> **Ein Hinweis zum Datenschutz.** Das Drehkreuz veröffentlicht den *Betrag*, der zwischen den Pools verschoben wird, sowie die Blockhöhe. Absender und Empfänger bleiben verborgen, aber ein auffälliger Betrag kann mit dir in Verbindung gebracht werden. Deshalb migrieren Wallets schrittweise und verwenden übliche Stückelungen, statt den gesamten Kontostand in einem erkennbaren Betrag zu verschieben. Überlasse deiner Wallet die Wahl des Tempos und erwäge Tor oder ein VPN, damit deine IP-Adresse nicht mit den verschobenen Beträgen verknüpft wird.

Unter [The Turnstile](/zcash-tech/the-turnstile) erfährst du, wie die Buchführung funktioniert.

## Häufige Fehler

- **Von einer t-Adresse an eine t-Adresse senden.** Das ist vollständig öffentlich. Schirme das Guthaben zuerst ab.
- **Annehmen, dass Orchard weiterhin Guthaben annimmt.** Seit dem 28. Juli 2026 ist der Pool nur noch zum Ausgeben verfügbar. Werte können ihn verlassen, aber keine neuen hineinfließen.
- **Sapling mit Unified Addresses verwechseln.** Sapling-Adressen beginnen mit `zs`. Unified Addresses beginnen mit `u1` und bündeln mehrere Empfänger. Daher hängt es davon ab, welche Empfänger die Adresse enthält, in welchem Pool deine Zahlung ankommt.
- **Guthaben in Sprout lassen.** Verschiebe es in einen neueren Pool.
- **Erwarten, dass eine Migration unsichtbar ist.** Der Betrag, der das Drehkreuz passiert, ist öffentlich, auch wenn Absender und Empfänger verborgen bleiben.
- **Annehmen, dass Shielding vollständigen Datenschutz bietet.** Das Abschirmen ist On-Chain sichtbar. Was danach innerhalb des Shielded-Pools geschieht, ist es nicht.

## Verwandte Seiten

- [Ironwood](/zcash-tech/ironwood): das Upgrade, mit dem der neueste Pool geschaffen wurde
- [The Turnstile](/zcash-tech/the-turnstile): so werden Wertverschiebungen zwischen Pools geprüft
- [Wallets](/using-zcash/wallets): welche Wallets welche Pools unterstützen
- [Transactions](/using-zcash/transactions): so sendest du Shielded-Transaktionen
- [Buying ZEC](/using-zcash/buying-zec): ZEC erwerben, bevor du es in Pools verwendest
- [zk-SNARKs](/zcash-tech/zk-snarks): die Kryptografie hinter Shielded-Pools
- [Zcash Grundlagen](/start-here/what-is-zec-and-zcash): Hintergrundinformationen zum Datenschutz von Zcash
