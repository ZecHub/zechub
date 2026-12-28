<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Wallet_Birthday_Height.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Wallet-Geburtstagshöhe

> Der Block, ab dem dein Wallet bei einem Neuaufbau deines Kontostands mit der Suche beginnt. Notiere ihn neben deiner Wiederherstellungsphrase.

Was du mitnimmst: was eine Geburtstagshöhe ist, warum abgeschirmte Wallets eine benötigen, was schiefgeht, wenn sie zu spät oder zu früh angesetzt ist, und wie du sie in ZODL, Zkool, zingo-cli und Zallet findest, schätzt oder korrigierst.

Die Geburtstagshöhe eines Wallets ist eine Blocknummer: der Punkt in der Chain, ab dem das Wallet nach seinen eigenen Transaktionen sucht. [ZIP 326](https://zips.z.cash/zip-0326) definiert sie als eine dem Wallet bekannte Untergrenze für den ersten Block, in dem das Konto Geld erhalten haben könnte. Wenn du ein Wallet erstellst, speichert die App den Geburtstag für dich. Wenn du es anhand einer Wiederherstellungsphrase oder eines Viewing Keys wiederherstellst, musst du ihn normalerweise erneut angeben, da die Phrase ihn nicht enthält.

Warum das wichtig ist: Ist die Geburtstagshöhe zu spät angesetzt, zeigt ein wiederhergestelltes Wallet einen zu niedrigen oder gar keinen Kontostand an, obwohl das Guthaben auf der Chain sicher ist. Ist sie viel zu früh angesetzt, kann eine Wiederherstellung, die Minuten dauern könnte, Stunden in Anspruch nehmen. Die Zahl beim Sichern deiner Phrase aufzuschreiben dauert nur wenige Sekunden und vermeidet beide Probleme.

## Kurzfassung

- Die Geburtstagshöhe ist der Block, ab dem dein Wallet mit dem Scannen beginnt. Sie sollte auf oder vor dem Block der ersten Transaktion des Wallets liegen.
- Zu spät: Zahlungen, die vorher eingegangen sind, werden nicht gefunden und der Kontostand sieht falsch aus. Das Guthaben ist noch da; stelle das Wallet mit einer früheren Höhe wieder her oder scanne es erneut.
- Zu früh: Es wird nichts übersehen, aber die erste Synchronisierung dauert länger.
- Deine Wiederherstellungsphrase enthält sie nicht. ZODL zeigt sie auf dem Bildschirm für die Wiederherstellungsphrase an, Zkool nennt sie „Birth Height“, zingo-cli benötigt `--birthday` und Zallet braucht einen `birthday_height`, um Konten wiederherzustellen.
- Wenn du sie nicht kennst, wähle eine Höhe, von der du sicher bist, dass sie früher liegt: die monatsbasierte Schätzung von ZODL, das Tool [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) im Wiki oder die Höhe eines Netzwerk-Upgrades, das vor deinem Einstieg stattgefunden hat.

## Veranschaulichung

Stell dir vor, du bittest eine Poststelle, jeden Brief zu finden, der jemals an dich geschickt wurde. Auf den Umschlägen stehen außen keine Namen, also muss der Angestellte deinen Schlüssel an jedem Umschlag im Protokoll ausprobieren. Sagst du „Beginne ab dem Tag, an dem ich eingezogen bin“, geht die Suche schnell und vollständig. Sagst du „Beginne ab dem letzten Monat“, werden die älteren Briefe nie geprüft. Sagst du „Beginne ab dem Tag, an dem das Gebäude eröffnet wurde“, wird nichts übersehen, aber die Suche dauert viel länger.

## Warum abgeschirmte Wallets einen Startpunkt benötigen

Abgeschirmte Zahlungen sind für den Empfänger verschlüsselt, und auf der Chain steht nicht, wem welche Outputs gehören. Ein Wallet findet sein Guthaben durch probeweise Entschlüsselung: Es versucht, jeden abgeschirmten Output mit seinen Viewing Keys zu entschlüsseln, und behält die, bei denen es gelingt ([ZIP 307](https://zips.z.cash/zip-0307)). Ein Light Wallet muss diese Daten außerdem für jeden gescannten Block von einem Light-Wallet-Server herunterladen. Das Scannen kostet also sowohl Bandbreite als auch Zeit.

Der Geburtstag gibt dem Wallet an, wo es sicher starten kann. Die Dokumentation von Zkool erklärt, dass es die Blöcke vor der Geburtstagshöhe überspringt, weil davor möglicherweise Millionen von Transaktionen geprüft werden müssten. Das Wallet bewahrt außerdem den Zustand des Note Commitment Tree zum Block direkt vor dem Geburtstag auf, damit es die Merkle-Pfade erstellen kann, die es benötigt, um später gefundene Notes auszugeben. In den Wallet-Bibliotheken von Zcash ist dieser Baumzustand Teil des Geburtstagseintrags ([`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html)).

Eine Wiederherstellungsphrase kann den Geburtstag nicht enthalten. Eine [BIP 39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)-Phrase kodiert nur zufällige Entropie und eine Prüfsumme, daher muss der Geburtstag separat gespeichert werden. ZODL beschreibt die Sicherung als die 24 Wörter zusammen mit einer optionalen Blockhöhe, dem Wallet-Geburtstag ([ZODL-Support](https://support.zodl.com/article/12-backing-up-zodl)).

## Zu spät oder zu früh

| Eingegebener Geburtstag | Was passiert | Was zu tun ist |
|---|---|---|
| Auf oder kurz vor der ersten Transaktion | Alles wird gefunden und die Synchronisierung ist so kurz wie möglich | Nichts |
| Weit vor der ersten Transaktion | Alles wird gefunden, aber die erste Synchronisierung dauert länger und verbraucht mehr Daten | Nichts oder abwarten |
| Nach der ersten Transaktion | Guthaben, das vor dem Geburtstag eingegangen ist, wird nicht gefunden, daher sind Kontostand und Verlauf falsch | Mit einer früheren Höhe wiederherstellen oder erneut scannen (siehe unten) |

ZIP 326 hält fest, dass es traditionell sicher war, für ein Wallet eine vorsichtig früh angesetzte Geburtstagshöhe zu verwenden. Der Leitfaden von Zkool sagt aus Sicht der Nutzer dasselbe: Der Wert muss nicht exakt sein, aber niedriger als die tatsächliche Geburtshöhe.

Guthaben, das wegen eines zu spät angesetzten Geburtstags verborgen ist, ist nicht verloren. Es befindet sich weiterhin auf der Chain und wird nach wie vor von deinen Schlüsseln kontrolliert; das Wallet hat diese Blöcke einfach nie durchsucht.

Wallets nutzen den Geburtstag auch, um zu entscheiden, welche Pools gescannt werden. ZIP 326, das noch ein Entwurf ist, weist Wallets an, den Orchard-Pool für ein Konto gar nicht zu scannen, dessen Geburtstag nach dem Ironwood-Upgrade liegt (NU6.3, Block 3,428,143), da ein nach diesem Upgrade erstelltes Konto keine Möglichkeit hat, Guthaben im Orchard-Pool zu erhalten.

## Geburtstagshöhe finden

- **ZODL.** Die Geburtstagshöhe wird auf dem Bildschirm zur Sicherung der Wiederherstellungsphrase angezeigt ([ZODL-Support](https://support.zodl.com/article/13-recovering-your-zodl-wallet)). Du kannst diesen Bildschirm jederzeit über das Menü „...“ öffnen: Mehr > Erweiterte Einstellungen > Zodl Wiederherstellungsphrase ([ZODL-Support](https://support.zodl.com/article/12-backing-up-zodl)).
- **Zkool.** Jedes Konto hat eine Geburtshöhe, die du auf der Bearbeitungsseite des Kontos sehen und ändern kannst ([Zkool-Dokumentation](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** Der Befehl `birthday` gibt sie aus, und `recovery_info` gibt die Seed-Phrase zusammen mit dem Geburtstag und der Anzahl der Konten aus ([zingo-cli-Befehle](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/src/commands.rs)).
- **Zallet.** Der Sicherungsleitfaden fordert dich auf, für jedes Konto den Seed-Fingerabdruck, den ZIP-Kontoindex 32, den Kontonamen und die Geburtstagshöhe zu notieren ([Zallet-Buch](https://zcash.github.io/zallet/guide/backup.html)).
- **Andere Wallets.** Suche auf den Sicherungs- oder Einstellungsbildschirmen nach „birthday“, „birth height“ oder einer Blockhöhe. Wenn dein Wallet nichts davon anzeigt, notiere das Erstellungsdatum.
- **Wiki-Tool.** Das Tool [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) schätzt anhand eines von dir eingegebenen Datums eine Höhe.

## Wenn du sie nicht kennst

1. Finde das früheste Datum, an dem das Wallet ZEC hätte erhalten können: deine erste Auszahlung von einer Börse, eine ältere Zahlung oder den Tag, an dem du die App installiert hast.
2. Verwende das Tool [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) im Wiki: Gib das ungefähre Datum ein, und es liefert eine Blockhöhe zurück.
3. Wähle in ZODL bei der Wiederherstellung **Blockhöhe schätzen** und gib das Jahr und den Monat an, in dem du mit der Nutzung des Wallets begonnen hast ([ZODL-Support](https://support.zodl.com/article/13-recovering-your-zodl-wallet)).
4. Verwende andernfalls die Höhe eines Netzwerk-Upgrades, das vor diesem Datum stattfand. Jeder Block vor deiner ersten Transaktion funktioniert, und diese Höhen sind leicht nachzuschlagen:

| Upgrade | Blockhöhe | Datum (UTC) |
|---|---|---|
| Sapling | 419,200 | 29. Oktober 2018 |
| Canopy | 1,046,400 | 18. November 2020 |
| NU5 | 1,687,104 | 31. Mai 2022 |
| NU6 | 2,726,400 | 23. November 2024 |
| NU6.1 | 3,146,400 | 24. November 2025 |
| Ironwood (NU6.3) | 3,428,143 | 28. Juli 2026 |
| NU7 | 3,543,405 | 6. November 2026 |

Die Höhen stammen aus dem ZIP des jeweiligen Upgrades, und auf der Seite [Network Upgrades](../start-here/network-upgrades) sind alle aufgeführt. Um eine genauere Schätzung zu erhalten, rechne von einer bekannten Höhe zurück: Seit Blossom im Dezember 2019 beträgt der vorgesehene Abstand 75 Sekunden pro Block, also etwa 1.152 Blöcke am Tag ([ZIP 208](https://zips.z.cash/zip-0208)), und seit NU7 sind es 25 Sekunden, also etwa 3.456 am Tag ([ZIP 218](https://zips.z.cash/zip-0218)). Die tatsächlichen Blockzeiten variieren, also runde großzügig in Richtung früherer Blöcke.

5. Wenn du überhaupt keine Ahnung hast, liegt die Aktivierungshöhe von Sapling, 419,200, früh genug für die abgeschirmten Guthaben jedes Wallets, das anhand einer Wiederherstellungsphrase wiederhergestellt wird. Abgeschirmte Schlüssel, die aus einem Seed abgeleitet werden ([ZIP 32](https://zips.z.cash/zip-0032)), beginnen mit Sapling, da die einst für Sprout festgelegte Seed-Ableitung nie verwendet wurde. Das Scannen ab diesem Punkt dauert auf einem Smartphone allerdings lange. zingo-cli akzeptiert auch `--birthday 0`, um ab dem Beginn der Chain zu scannen; laut README ist das langsam. Transparente Adressen gibt es seit dem Start, und ein zcashd-Wallet kann auch älter als Sapling sein; das Zallet-Buch erwähnt dies bei der Erklärung, wie seine zcashd-Migration einen Geburtstag auswählt.

## Eine zu spät angesetzte Geburtstagshöhe korrigieren

- **ZODL.** Stelle das Wallet mit einem früheren Geburtstag erneut wieder her. Vergewissere dich, dass deine Wiederherstellungsphrase gesichert ist, setze die App über das Menü „...“ zurück (Mehr > Erweiterte Einstellungen > Zodl zurücksetzen) und stelle sie dann mit der früheren Höhe wieder her. Der Supportartikel von ZODL zum erneuten Scannen eines Keystone-Kontos beschreibt diese Schritte ([ZODL-Support](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)).
- **Keystone mit ZODL.** Wenn du ein Keystone, das bereits ZEC enthält, mit einer neuen Installation von ZODL koppelst, zeigt ZODL nur das Guthaben des Keystone ab dem Zeitpunkt der Kopplung an. Der Workaround im selben Artikel: Setze die App zurück, stelle das Wallet mit einem Geburtstag wieder her, der früh genug für den Beginn deiner Einzahlungen in das Keystone liegt, schalte das Smartphone sofort in den Flugmodus, kopple das Keystone und schalte dann den Flugmodus aus, damit die Synchronisierung beginnen kann.
- **Zkool.** Ändere die Geburtshöhe auf der Bearbeitungsseite des Kontos. Zkool löscht dann die Synchronisierungsdaten des Kontos und synchronisiert ab der neuen Höhe erneut; dein Guthaben geht dabei nicht verloren ([Zkool-Dokumentation](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** `rescan` löscht die Chain-Daten und synchronisiert erneut ab dem gespeicherten Geburtstag. Um einen früheren Geburtstag zu verwenden, stelle das Wallet in einem neuen `--data-dir` mit einem niedrigeren `--birthday` wieder her, da die Wiederherstellung in einem Verzeichnis, das bereits ein Wallet enthält, fehlschlägt ([zingo-cli-README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)).

## Ein zcashd-Wallet nach Zallet migrieren

Wenn Zallet ein zcashd-Wallet migriert, schätzt es den Geburtstag anhand der eigenen Transaktionen des Wallets. Das Zallet-Buch warnt davor, dass die Migration in manchen Fällen einen Geburtstag nach dem Verlauf des Wallets auswählen kann, ohne einen Fehler zu melden, wenn zebrad nicht über die Blöcke hinaus synchronisiert wurde, in denen sich diese Transaktionen befinden, zum Beispiel wenn die frühesten Aktivitäten vor Overwinter liegen. Warte mit der Migration, bis zebrad die Chain-Spitze erreicht hat ([Zallet-Buch](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)). Der [Migrationsleitfaden](../guides/migration-guide-zcashd-to-zebrad-zallet) beschreibt die übrigen Schritte.

## Zusammen mit dem Backup aufbewahren

- Notiere die Geburtstagshöhe neben deiner Wiederherstellungsphrase und auch den Namen der Wallet-App. ZODL betrachtet die 24 Wörter und die Blockhöhe als ein gemeinsames Backup.
- Wenn du später Konten hinzufügst, notiere für jedes einen Geburtstag. Zallet speichert einen pro Konto, und Zkool bewahrt ebenfalls einen pro Konto auf.
- Der Geburtstag ist nur eine Blocknummer. Er kann nichts ausgeben oder offenlegen, außer einen Hinweis darauf geben, wann das Wallet erstellt wurde. Für eine Wiederherstellung wird er aber benötigt, also bewahre ihn zusammen mit der Phrase auf.

## Häufige Fehler

- Ein altes Wallet wiederherstellen, ohne einen Geburtstag einzugeben. Zkool verwendet beispielsweise bei der Wiederherstellung die aktuelle Höhe, wenn du das Feld leer lässt (du musst das zuvor bestätigen). Alles Ältere würde daher übersprungen.
- Einen Geburtstag anhand eines Datums schätzen und in die falsche Richtung runden. Runde immer auf einen früheren Block, niemals auf einen späteren.
- Annehmen, dass ein Kontostand von null nach einer Wiederherstellung bedeutet, dass das Guthaben verloren ist. Prüfe zuerst den Geburtstag.
- Auf einem Smartphone ab Block 0 oder ab Sapling zu starten, obwohl du ungefähr weißt, wann du angefangen hast. Das funktioniert, aber die Synchronisierung kann viel länger dauern als nötig.
- Die Wiederherstellungsphrase aufschreiben, aber nicht den Geburtstag.

## Glossar

| Begriff | Bedeutung in einfachen Worten |
|---|---|
| Birthday height | Der Block, ab dem ein Wallet mit dem Scannen beginnt; er sollte auf oder vor der ersten Transaktion des Wallets liegen |
| Block height | Die Nummer eines Blocks in der Chain, gezählt ab dem Genesis-Block mit der Nummer 0 |
| Trial decryption | Jeden abgeschirmten Output mit deinen Schlüsseln zu entschlüsseln, um herauszufinden, welche dir gehören |
| Rescan | Die synchronisierten Daten eines Wallets löschen und die Chain ab einer gewählten Höhe erneut scannen |
| Note commitment tree | Der On-Chain-Datensatz abgeschirmter Notes; ein Wallet benötigt dessen Zustand, um beim Ausgeben zu beweisen, dass eine Note existiert |

## FAQ

Ist der Geburtstag Teil meiner Wiederherstellungsphrase? Nein. Eine BIP-39-Phrase kodiert nur zufällige Daten und eine Prüfsumme. Notiere den Geburtstag separat.

Ich habe mein Wallet wiederhergestellt und der Kontostand ist null. Ist mein Guthaben verloren? Nicht unbedingt. Wenn der eingegebene Geburtstag nach den Zahlungen liegt, die du erhalten hast, hat das Wallet diese Blöcke nie gescannt. Stelle das Wallet wie oben beschrieben mit einer früheren Höhe wieder her oder scanne es erneut.

Benötigt auch ein Watch-only-Wallet einen Geburtstag? Ja. Zkool verlangt bei der Wiederherstellung eines Kontos anhand eines Schlüssels eine Geburtshöhe, und zingo-cli benötigt `--birthday` mit `--viewkey`. Siehe [Viewing Keys](../zcash-tech/viewing-keys).

Ist es ein Problem, wenn mein Geburtstag viel zu früh liegt? Nur in Bezug auf Zeit und Daten. Es wird nichts übersehen.

Kann jemand meine Geburtstagshöhe gegen mich verwenden? Für sich genommen ist sie nur eine Blocknummer. Sie ermöglicht keinen Zugriff auf Guthaben oder Transaktionen; allenfalls gibt sie einen Hinweis darauf, wann du mit der Nutzung des Wallets begonnen hast.

## Teste dein Verständnis

Du stellst ein Wallet wieder her, das du erstmals im März 2024 verwendet hast, und gibst die Höhe von NU6, 2,726,400, als Geburtstag ein. Was wirst du sehen?

<details>
<summary>Antwort</summary>

NU6 wurde im November 2024 aktiviert, also nach deinen ersten Zahlungen. Daher fehlen alle vor Block 2,726,400 erhaltenen Beträge im Kontostand und Verlauf. Die Höhe von NU5, 1,687,104 (Mai 2022), wäre eine sichere Wahl gewesen. Stelle das Wallet mit dieser Höhe oder einer anderen Höhe von vor März 2024 erneut wieder her.
</details>

### Ressourcen

- [ZIP 326: NU6.3 Konsequenzen für Wallets](https://zips.z.cash/zip-0326), die Definition der Geburtstagshöhe und die Scanregeln für die Orchard- und Ironwood-Pools (Entwurf)
- [ZIP 307: Light-Client-Protokoll zur Zahlungserkennung](https://zips.z.cash/zip-0307)
- [ZIP 32: Abgeschirmte hierarchisch deterministische Wallets](https://zips.z.cash/zip-0032)
- [BIP 39: Mnemonic-Code zur Erzeugung deterministischer Schlüssel](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [ZODL Support: Deine ZodlWiederherstellungsphrase sichern](https://support.zodl.com/article/12-backing-up-zodl)
- [ZODL Support: Dein Zodl-Wallet wiederherstellen](https://support.zodl.com/article/13-recovering-your-zodl-wallet)
- [ZODL Support: Ein bestehendes Keystone-Wallet erneut scannen](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)
- [Zkool Dokumentation: Kontoverwaltung](https://hhanh00.github.io/zkool2/guide/accounts.html) und [Ein Konto bearbeiten](https://hhanh00.github.io/zkool2/recipe/account.html)
- [zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)
- [Zallet Buch: Backup](https://zcash.github.io/zallet/guide/backup.html) und [Ein zcashd-Wallet migrieren](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)
- [`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html) in zcash_client_backend
- Aktivierungshöhen: [ZIP 205](https://zips.z.cash/zip-0205), [ZIP 251](https://zips.z.cash/zip-0251), [ZIP 252](https://zips.z.cash/zip-0252), [ZIP 253](https://zips.z.cash/zip-0253), [ZIP 255](https://zips.z.cash/zip-0255), [ZIP 258](https://zips.z.cash/zip-0258), [ZIP 259](https://zips.z.cash/zip-0259)
- [Wallet Birthday tool](https://zechub.wiki/tools?tool=wallet-birthday) im ZecHub-Wiki

### Siehe auch

[Zcash Wallet-Synchronisierung](../zcash-tech/zcash-wallet-syncing)

[Guthaben wiederherstellen](../using-zcash/recovering-funds)

[Mnemonic-Seed-Phrasen](../zero-to-zero-knowledge/mnemonic-seed-phrases)

[Viewing Keys](../zcash-tech/viewing-keys)

[Network Upgrades](../start-here/network-upgrades)

[Wallets](../using-zcash/wallets)

[Wallet Birthday tool](https://zechub.wiki/tools?tool=wallet-birthday)
