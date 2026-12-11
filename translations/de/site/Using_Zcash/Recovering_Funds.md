# Zcash Wallet-Wiederherstellung von Geldern

> **NU7 wurde am 6. November 2026 (UTC) bei Block 3.543.405 auf Mainnet aktiviert.** Dadurch sind Transaktionen der Version 4 nicht mehr zulässig ([ZIP 2003](https://zips.z.cash/zip-2003)). Da Sprout-Gelder nur in Transaktionen der Version 4 ausgegeben werden können, funktioniert der Migrationsweg aus dem älteren Sprout-Pool nicht mehr.
>
> **Sprout ist nun eingefroren.** Mit den vorhandenen Tools lassen sich Sprout-Gelder nicht mehr in Sapling, transparente Adressen oder ein anderes Ziel verschieben. ZIP 2003 vernichtet keine Sprout-Gelder und lässt die Möglichkeit einer künftigen Wiederherstellung offen, derzeit ist jedoch keine geplant. Wenn du Sprout-Schlüssel besitzt, bewahre sie sicher auf.

Welcher Wiederherstellungsweg funktioniert, hängt davon ab, was du noch hast und wo sich die Gelder befinden. Seeds, Ausgabeschlüssel, Ansichts-Schlüssel und Wallet-Dateien sind nicht austauschbar. Aus einer Seed-Phrase lassen sich Wallet-Schlüssel für viele Wallets ableiten, sie ersetzt jedoch nicht jeden älteren Schlüssel oder jede Wallet-Datei. Mit einem Ansichts-Schlüssel lassen sich abgeschirmte Aktivitäten einsehen, aber keine Ausgaben autorisieren.

## Sicherheit und Verantwortung

Es ist entscheidend, dass Nutzer die Risiken im Umgang mit privaten Schlüsseln verstehen und diese vor unbefugtem Zugriff schützen. Die Sicherheit der Gelder hängt davon ab, dass Nutzer ihre privaten Schlüssel sorgfältig verwahren. Für die Wiederherstellung brauchst du die passende Ausgabeberechtigung und einen derzeit unterstützten Weg für den Pool, in dem die Gelder liegen. Halte Wiederherstellungsmaterial geheim und teile Seeds, Ausgabeschlüssel oder Wallet-Dateien niemals mit Personen, denen du nicht vertraust.

## Beginne mit dem, was du hast

> **Bevor du beginnst:** Stelle zunächst fest, **was du wiederherstellen möchtest und welches Wiederherstellungsmaterial dir noch vorliegt**. Für einen aktuellen Wallet-Seed oder einen unterstützten Ausgabeschlüssel, der nicht zu Sprout gehört, ist möglicherweise nur eine normale Wiederherstellung nötig. Für älteres Material – etwa einen Zecwallet Lite-Seed, eine ältere `wallet.dat` oder einen alleinstehenden Sapling- oder Sprout-Ausgabeschlüssel – kann ein spezieller Wiederherstellungsweg erforderlich sein.
>
> Wenn du vermutest, dass sich die Gelder in **Sprout** befinden, vergewissere dich, dass du noch ausgabeberechtigt bist, bevor du Zeit in die Wiederherstellung investierst. Eine `zc...`-Adresse oder Ansichts-Material allein reicht nicht aus, um die Gelder zu verschieben.
>
> **YWallet unterstützt Zcash seit Ironwood nicht mehr.** Verwende **Zkool** für gewöhnliche Wiederherstellungen aus unterstützten Seeds und Schlüsseln, die nicht zu Sprout gehören. Verwende **Argos** für die Wiederherstellung von Zecwallet Lite, ältere Wallet-Dateien und alleinstehende Ausgabeschlüssel für Sapling/Sprout. Bei Sprout ist Argos der erste Weg, den du versuchen solltest; im vollständigen Leitfaden wird auch die Ausweichmöglichkeit mit dem älteren Sidecar beschrieben.
>
> Richte dich bei der folgenden Tabelle danach, **was du tatsächlich hast**, und nicht danach, welches Wiederherstellungstool du noch in Erinnerung hast.

| Du hast | Hier beginnen |
| --- | --- |
| Eine Seed-Phrase oder einen unterstützten **Ausgabeschlüssel, der nicht zu Sprout gehört**, aus einer aktuellen oder kürzlich gepflegten Wallet, einschließlich älterem YWallet-Zcash-Material | [Zkool](#fund-recovery-with-zkool) |
| **Nur einen Ansichts-Schlüssel** | Zkool kann unterstützte Ansichts-Schlüssel für den Nur-Lese-Zugriff importieren. Ein Ansichts-Schlüssel kann jedoch keine Ausgaben bei der Wiederherstellung autorisieren. Suche den zugehörigen Seed oder Ausgabeschlüssel. |
| Einen 24 Wörter langen **Zecwallet Lite-Seed** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Eine Zecwallet Lite oder zcashd `wallet.dat` oder einen alleinstehenden Sapling- / Sprout-Ausgabeschlüssel | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Seit dem 18. September 2026 ist v1.3.0 die aktuelle und empfohlene Version. Verwende v1.2.0 oder neuer für die Wiederherstellung von `wallet.dat` und Sprout. |
| Sprout-Material, mit dem Argos nicht umgehen kann, oder eine Wiederherstellung, bei der du die älteren Komponenten selbst kontrollieren möchtest | Verwende den Sidecar-Weg für ältere Systeme im [vollständigen Leitfaden](/research/zec-pool-migration/view). |
| Keinen funktionierenden Seed oder Ausgabeschlüssel, aber ein gesperrtes Gerät, ein vergessenes Passwort oder einen defekten Datenträger | [Professionelle Wiederherstellung](#professional-recovery-when-you-do-not-have-the-seed). Sende niemals jemandem, der sich unaufgefordert bei dir meldet, einen funktionierenden Seed oder Ausgabeschlüssel. |

## Ältere abgeschirmte Gelder: Sprout, Sapling und Orchard

Ältere abgeschirmte ZEC müssen möglicherweise im Zuge der Wiederherstellung migriert werden. Der Weg hängt davon ab, in welchem abgeschirmten Pool sich die Gelder derzeit befinden.

### Welcher Weg für welchen Pool

| Deine Gelder befinden sich in | Migrationsweg | Was zu tun ist |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Wenn du `wallet.dat` oder einen alleinstehenden Sprout-Ausgabeschlüssel hast, versuche zuerst den aktuellen Wiederherstellungsweg für Argos. Wenn Argos nicht geeignet ist, verwende den Sidecar-Weg für ältere Systeme im vollständigen Leitfaden. Sprout muss zuerst in Sapling ankommen und kann anschließend zu Ironwood weitergeleitet werden. Seit der Aktivierung von NU7 (Block 3.543.405) können Sprout-Gelder auf Mainnet nicht mehr verschoben werden; siehe den Hinweis oben. |
| **Sapling** | **Sapling → Ironwood** | Eine Wiederherstellungsumgebung für Sprout ist nicht nötig. Verwende eine aktuelle Wallet, die sowohl dein bestimmtes Sapling-Konto wiederherstellen oder ausgeben als auch Transaktionen für Ironwood erstellen kann. Die Unterstützung von Ironwood allein belegt keine Unterstützung für die Wiederherstellung älterer Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard erlaubt nur noch das Ausgeben bestehender Gelder. Verwende den integrierten Migrationsablauf einer aktuellen kompatiblen Wallet von Orchard zu Ironwood. Siehe [Wiederhergestellte Gelder und der Ironwood-Pool](#recovered-funds-and-the-ironwood-pool). |

### Entscheidungsablauf mit fünf Fragen

1. **Ist es Sprout?** Eine Seed-Phrase allein deutet auf einen späteren Wiederherstellungsweg aus der Sapling/Orchard-Ära hin, nicht auf Sprout. Eine `zc...`-Adresse oder ein wiederhergestelltes Wallet, das ein Sprout-Guthaben meldet, deutet auf Sprout hin.
2. **Welches Wiederherstellungsmaterial hast du?** Suche nach `wallet.dat`, dem alten Computer oder Datenverzeichnis, einer `z_exportwallet`-Sicherung oder einem exportierten Sprout-Ausgabeschlüssel. Eine `zc...`-Adresse allein reicht nicht aus.
3. **Argos oder der ältere Sidecar?** Wenn du `wallet.dat` oder einen alleinstehenden Sprout-Ausgabeschlüssel hast und die Gelder einfach nur herausholen möchtest, versuche zuerst [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Verwende den Sidecar-Weg für ältere Systeme im vollständigen Leitfaden, wenn Argos mit dem Material nicht umgehen kann oder du den gesamten Wiederherstellungsstapel selbst kontrollieren möchtest.
4. **Hast du bereits ein synchronisiertes, nicht beschnittenes zcashd-Datenverzeichnis?** Das ist nur für den Sidecar-Weg für ältere Systeme wichtig. Kopiere vorhandene Knotendaten erst nach einem sauberen Herunterfahren; andernfalls beschreibt der Leitfaden Möglichkeiten mit einem Schnappschuss oder einem Neuaufbau.
5. **Wohin gelangen die Gelder?** **Ironwood.** Sprout führt zunächst über Sapling, da es keine einzelne direkte Transaktion von Sprout nach Ironwood gibt. Höre nicht bei Sapling auf.

### Vollständiger Migrationsleitfaden für den ZEC-Pool

Den vollständigen Migrationsleitfaden mit detaillierten Wiederherstellungswegen, Befehlen, Gebühren, Hardware-Anforderungen, Datenschutzüberlegungen, Fehlerbehebung und Quellenhinweisen findest du hier.

**Version 1.1 · Aktualisiert am 18. September 2026**

[Den vollständigen Migrationsleitfaden für den ZEC-Pool in ZecHub](/research/zec-pool-migration/view) lesen

## Wiederherstellung von Geldern mit Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) ist der gepflegte Zcash-Nachfolger von YWallet desselben Entwicklers. Die Wallet unterstützt transparente und moderne Wiederherstellungswege für abgeschirmte Gelder, einschließlich älterer Sapling-Schlüssel, aber **nicht Sprout**.

Hier werden zwei Fälle behandelt:

1. **Wiederherstellen eines Kontos** aus einer Seed-Phrase, einem privaten Schlüssel oder einem Ansichts-Schlüssel
2. **Abschöpfen von Geldern** aus einer Wallet, die ausschließlich transparente Adressen unterstützt hat

### 1) Konto wiederherstellen

1. Installiere Zkool von der [Veröffentlichungsseite](https://github.com/hhanh00/zkool2/releases) und öffne die App
2. Tippe in der **Kontoverwaltung** (der Hauptseite) auf die Schaltfläche **+**, um zum Bildschirm **Neues Konto** zu gelangen
3. Gib einen **Kontonamen** ein, um das Konto zu kennzeichnen
4. Aktiviere **Konto wiederherstellen?**. Dadurch werden die Felder für Schlüssel und Anfangshöhe eingeblendet
5. Füge deinen Schlüssel in **Schlüssel (Seed-Phrase, privater Schlüssel oder Viewing Key)** ein. Zkool akzeptiert Seed-Phrasen, geheime Sapling-Schlüssel, erweiterte transparente Schlüssel und unterstützte Ansichts-Schlüssel. Ein Ansichts-Schlüssel ist schreibgeschützt und kann keine Ausgaben autorisieren.
6. Gib für ein älteres Konto eine **Anfangshöhe** ein. Zkool scannt keine Blöcke vor dieser Höhe. Wähle daher eine Höhe vor der ersten Aktivität der Wallet, wenn du unsicher bist. Eine zu spät angesetzte Anfangshöhe kann dazu führen, dass echte Transaktionen scheinbar fehlen.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Speichere das Konto und synchronisiere es anschließend

### Einen Seed aus einer anderen Wallet wiederherstellen

Wenn der Seed aus einer Wallet stammt, die ZIP 316 folgt – darunter ZODL (ehemals Zashi), Zingo oder zcashd –, aktiviere vor dem Speichern **Erweiterte Optionen** und schalte **Interne Änderung verwenden** ein.

ZIP 316 verwendet eine separate interne Wechseladresse. Wenn du eines dieser Konten ohne **Interne Änderung verwenden** wiederherstellst, können Wechselgeld-Ausgaben scheinbar fehlen, obwohl die Gelder noch vorhanden sind.

Unter **Erweiterte Optionen** gibt es zwei weitere Felder:

- **Zusätzliche Passphrase (optional)**, nur wenn die ursprüngliche Wallet eine verwendet hat
- **Kontoindex**, wenn die ursprüngliche Wallet mehrere Konten mit einem Seed enthielt. Die Gelder könnten sich unter einem anderen Index befinden

> **Diese beiden Felder werden erst angezeigt, wenn ein gültiger Seed im Feld „Schlüssel“ steht.** Wenn das Feld leer ist oder einen privaten Schlüssel beziehungsweise Ansichts-Schlüssel enthält, zeigt Zkool nur **Interne Änderung verwenden** und **H/W Ledger** an. Füge zuerst den Seed ein und öffne dann die erweiterten Optionen.

### 2) Gelder aus einer Wallet mit ausschließlich transparenten Adressen abschöpfen

Wenn die alte Wallet oder das alte Konto **nur transparente ZEC** enthielt, stelle zuerst das Konto wieder her, suche alle verwendeten transparenten Adressen und verschiebe die Gelder dann an ein aktuelles abgeschirmtes Ziel, das du kontrollierst. Gehe nicht davon aus, dass eine ältere Wallet-Marke immer nur transparente Adressen unterstützt hat; einige Produkte ergänzten die Unterstützung abgeschirmter Adressen erst in späteren Versionen.

1. Stelle das Konto anhand der obigen Schritte wieder her
2. Öffne das Konto und rufe die Seite **Gelder empfangen** auf
3. Tippe in der oberen Leiste auf die Lupe (**Weitere transparente Adressen finden**). Wallets, die Adressen wechseln, etwa Ledger und Exodus, erzeugen aus einem Seed viele transparente Adressen. Damit werden diejenigen gefunden, auf denen Gelder liegen
4. **Setze das Konto anschließend zurück und synchronisiere es.** Die neu gefundenen Adressen erhalten ihre Guthaben erst beim nächsten Scan. Wenn du diesen Schritt überspringst, sieht es so aus, als hätte die Abschöpfung nichts gefunden
5. Öffne die Seite **Senden**. Neben dem Guthaben findest du drei Schaltflächen mit Symbolen. Sie sind nicht beschriftet; fahre mit dem Mauszeiger darüber oder drücke lange darauf, um ihre Namen zu sehen:
   - **Einzeln abschirmen** (umrandetes Schild) verschiebt jeweils eine transparente Adresse
   - **Alle abschirmen** (ausgefülltes Schild) verschiebt alles von allen transparenten Adressen auf einmal
   - **Alle entsperren** (offenes Vorhängeschloss) macht das Gegenteil und verschiebt Gelder an eine transparente Adresse

> **Einzeln abschirmen ist die datenschutzfreundlichere Option.** Wenn mehrere Adressen in einer Transaktion abgeschirmt werden, werden sie öffentlich als Adressen derselben Person verknüpft. Zkool weist vor dem Ausführen von „Alle abschirmen“ selbst darauf hin.

6. Überprüfe die Transaktion und sende sie

„Alle entsperren“ ist nützlich, wenn du Gelder an eine Börse abhebst, die nur transparente Adressen akzeptiert. Die Schaltflächen zum Abschirmen werden nur angezeigt, wenn das Konto eine abgeschirmte Adresse hat. „Alle entsperren“ wird nur angezeigt, wenn es eine transparente Adresse hat.

## Zecwallet Lite und Wiederherstellung älterer Wallets mit Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) wird nicht mehr gepflegt und das Repository ist archiviert. Die Ableitung der Seeds unterscheidet sich vom Aufbau aktueller Wallets. Daher kann beim Import derselben Phrase in eine moderne Wallet ein Teil der Gelder fehlen, wenn sie sich auf zusätzlichen, von Zecwallet Lite abgeleiteten Adressen befinden. [Argos](https://argos.sovright.com) von Sovright ist eine Desktop-Umgebung zur Wiederherstellung, die für diesen und andere ältere Wiederherstellungsfälle entwickelt wurde.

Argos liest Zecwallet Lite-Seeds und Wallet-Dateien, zcashd `wallet.dat`, alleinstehende erweiterte Ausgabeschlüssel für Sapling sowie Ausgabematerial für Sprout. Für Sprout reicht ein Zecwallet Lite-Seed allein nicht aus, weil diese Schlüssel separat erzeugt wurden. Argos ist ein Wiederherstellungstool und keine Wallet für den täglichen Gebrauch: Prüfe das Quellmaterial lokal, führe einen Scan durch und schöpfe die Gelder dann in eine gepflegte Wallet ab, die du kontrollierst.

Least Authority hat das Tool [geprüft](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf). Die Wiederherstellung selbst ist kostenlos. Beim Abschöpfen kann eine optionale Spende an Sovright angezeigt werden.

> **Gib niemals einen Seed auf einer Website ein.** Die Argos-Website dient nur zum Herunterladen und enthält den [Benutzerleitfaden](https://argos.sovright.com/guide.html). Die Schlüssel bleiben in der signierten Desktop-App. Die Überprüfung erfolgt lokal anhand der BIP-39-Prüfsumme. Das Seed-Feld wird geleert, sobald der Scan beginnt. Wer dich anschreibt und nach dem Seed fragt, um dir bei der „Wiederherstellung deiner Gelder“ zu helfen, ist ein Betrüger.

### Bevor du Argos öffnest

1. Lade die Desktop-App von der [offiziellen Argos-Website](https://argos.sovright.com) oder der [GitHub-Veröffentlichungsseite](https://github.com/sovright/argos/releases) herunter. Überprüfe Prüfsummen oder Signaturen, sofern sie veröffentlicht wurden.
2. Verwende die aktuelle Argos-Version. Seit dem 18. September 2026 ist **v1.3.0** die aktuelle und empfohlene Version. Verwende **v1.2.0 oder neuer zur Wiederherstellung von `wallet.dat` und Sprout**. Ältere Versionen als 1.1.0 können weiterhin scannen, erstellen aber Transaktionen zum Abschöpfen nach den Regeln vor Ironwood, die das Netzwerk ablehnt. Aktualisiere die Version und versuche es erneut.
3. Arbeite auf einem Computer, dem du vertraust. Verwende vorzugsweise eine vollständige Festplattenverschlüsselung. Teile deinen Bildschirm nicht, solange ein Seed, eine Passphrase oder ein Ausgabeschlüssel sichtbar ist.
4. Halte eine Unified Address als Ziel bereit, die aus einer gepflegten Wallet stammt, die du kontrollierst, zum Beispiel [ZODL](https://zodl.com/). Überprüfe die Adresse in dieser Wallet, bevor du sie in Argos einfügst.

### Seed wiederherstellen

1. Öffne Argos und wähle **Ich habe meine 24 Wörter lange Seed-Phrase**. Für die Wiederherstellung eines Seeds ist keine Wallet-Datei erforderlich.
2. Füge die Phrase ein und klicke auf **Seed überprüfen**. Wenn der Seed als gültig erkannt wird, fahre fort.
3. Gib eine **Geburtstags-Blockhöhe** oder eine möglichst genaue Schätzung ein, wann die Wallet erstellt wurde. Eine frühere Höhe dauert länger, ist aber sicherer als eine zu späte Schätzung.
4. Verwende in den Servereinstellungen die Voreinstellung für den aktuellen Server oder gib lightwalletd-URLs ein. Kommagetrennte URLs werden der Reihe nach ausprobiert. Öffentliche Beispiele:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Füge die Unified Address als Ziel ein.
6. Klicke auf **Scan starten**. Je nach Geburtstags-Blockhöhe kann der Scan Minuten oder Tage dauern. Du kannst die Umgebung schließen und erneut öffnen; der Scan wird fortgesetzt.
7. Wenn der Scan abgeschlossen ist, überprüfe die Guthaben, die geschätzte Gebühr und das Ziel. Klicke anschließend auf **Abschöpfen**.

Das Übertragen einer Abschöpfung ist unumkehrbar. Bewahre die ursprüngliche Wallet-Datei auf, bis jeder relevante Pool abgeschöpft wurde und die Ziel-Wallet die erwarteten Gelder anzeigt. Wenn die Wiederherstellung abgeschlossen ist, verwende ältere Geheimnisse nicht weiter für neue Aktivitäten.

### Wallet-Dateien und alleinstehende Schlüssel

Auf dem Willkommensbildschirm umfasst **Ich habe eine Wallet-Datei** eine Zecwallet Lite-Datei, eine zcashd `wallet.dat` oder alleinstehende erweiterte Ausgabeschlüssel für Sapling. Die Wiederherstellung mit einem alleinstehenden Ausgabeschlüssel für Sprout wird über den Wiederherstellungsweg beziehungsweise die CLI von Argos Sprout abgewickelt.

Argos liest Wallet-Dateien, ohne sie zu verändern. Wenn die Wallet verschlüsselt ist, gib bei Aufforderung die Passphrase ein. Sie wird im Arbeitsspeicher verwendet und nicht auf dem Datenträger gespeichert. Überprüfe die Anzahl transparenter, Sapling- und Sprout-Schlüssel, bevor du einen Scan startest.

Ansichts-Schlüssel werden für eine Abschöpfung nicht akzeptiert, da sie keine Ausgaben autorisieren können.

### Hinweise zu Sprout

Ein Zecwallet Lite-Seed leitet keine Sprout-Schlüssel ab. Diese Schlüssel wurden separat erzeugt. Stelle Sprout mit einem zcashd `wallet.dat` oder mit einem alleinstehenden Ausgabeschlüssel in der CLI wieder her.

Wenn die Datei bereits ausgabefähige Notizdaten und einen zwischengespeicherten Witness enthält, kann Argos **Sprout-Gelder abschöpfen** anbieten, ohne die Blockchain zu scannen. Andernfalls kann das Programm einen fortsetzbaren Scan sämtlicher Blöcke über das P2P-Netzwerk ausführen. Dieser Scan ist umfangreich und langsam. Der dabei gespeicherte Kontrollpunkt ermöglicht Ausgaben; schütze ihn daher wie die ursprüngliche Wallet.

Sprout-Werte können nur in Sapling ankommen. Sobald die Sapling-Gelder bestätigt und ausgabefähig sind, verschiebe sie mit einer aktuellen Wallet, die das wiederhergestellte Sapling-Konto unterstützt, weiter zu **Ironwood**. Höre nicht bei Sapling auf.

## Wiederhergestellte Gelder und der Ironwood-Pool

Seit der Aktivierung des Upgrades Ironwood (NU6.3) am 28. Juli 2026 können Gelder im Orchard-Pool nur noch ausgegeben werden. Es können keine neuen Werte mehr in den Pool gelangen. Bestehende Werte verlassen ihn über die Drehscheibe nach Ironwood.

Wenn sich deine wiederhergestellten Gelder in Orchard befinden, verschiebe sie mit dem **integrierten Migrationsablauf einer aktuellen Wallet** nach Ironwood. Nach NU6.3 können Gelder aus Orchard nur noch herausgeleitet werden.

Zkool 6.37.0 ist seit dem 12. November 2026 aktuell und unterstützt Ironwood. Verwende Version 6.35.0 oder neuer: Ältere Versionen kennen die Aktivierungshöhe von NU7 auf Mainnet nicht (Block 3.543.405) und erstellen deshalb Transaktionen nach den Regeln vor NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Das Migrationsdesign legt den Schwerpunkt auf Datenschutz, entspricht jedoch nicht der Behauptung einer Konformität mit ZIP 318. Andere aktuelle Wallets können eine gestaffelte Migration nach Art von ZIP 318 verwenden. Richte dich nach dem aktuellen Migrationsbildschirm und den Versionshinweisen der installierten Wallet, statt einen Betrag oder Zeitplan zu erfinden.

Bei einer gestaffelten Migration können mehrere Transaktionen erforderlich sein. Dadurch können die Gesamtgebühren höher ausfallen als bei einer einzelnen Überweisung.

> **Migrationsbeträge sind öffentlich.** Wenn Werte die Drehscheibe passieren, sind Betrag und Blockhöhe auf der Blockchain sichtbar, obwohl Sender und Empfänger abgeschirmt bleiben. Verwende bei Bedarf aus Datenschutzgründen die integrierte Richtlinie der Wallet für eine private, gestaffelte Migration und nutze gegebenenfalls Schutz auf Netzwerkebene wie Tor oder eine andere vertrauenswürdige Datenschutzschicht. Datenschutz auf Netzwerkebene kann deine IP-Verknüpfung verbergen, nicht jedoch den öffentlich sichtbaren Betrag beim Übergang.

## Umfassende Wiederherstellung mit ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) ist ein Zingo Labs-Wiederherstellungsprojekt in der Entwicklung, das sich derzeit auf Zecwallet Lite-Wallet-Dateien und die Migration von Wallet-Formaten konzentriert. In der README wird Nutzern, die Gelder wiederherstellen möchten, derzeit die Exportoption **Zingolib** empfohlen, während die umfassendere Unterstützung für ZeWIF noch entwickelt wird.

Betrachte das Tool als Lösung für fortgeschrittene Sonderfälle und nicht als Standardweg zur Wiederherstellung. Bei gewöhnlichen Zecwallet Lite-Seeds, Wallet-Dateien, zcashd `wallet.dat` und unterstützten alleinstehenden Ausgabeschlüsseln solltest du zuerst Argos versuchen. Überprüfe alles, was du mit ZExCavator wiederherstellst, in einer gepflegten Wallet, bevor du dich darauf verlässt.

## Professionelle Wiederherstellung ohne Seed

Wenn der Seed oder Schlüssel verloren ist, kann eine selbst gehostete Wiederherstellung nicht beginnen. Manche wenden sich in dieser Lage bei vergessenen Passwörtern, Hardware-Ausfällen oder unlesbaren Datenträgern an einen professionellen Wiederherstellungsdienst.

Das ist nicht dasselbe, wie einen Seed wiederherzustellen, den du noch besitzt. Gib niemals jemandem einen funktionierenden Seed, der anbietet, ihn für dich „wiederherzustellen“. Betrugsversuche mit dieser Art von Dienst sind weit verbreitet.

[Unciphered](https://unciphered.com) ist ein Unternehmen, das diese Arbeit intern ausführt und unter anderem in Wired vorgestellt wurde. Es bietet allgemeine Wiederherstellungsdienste für Kryptowährungen und ist kein speziell für Zcash entwickeltes Tool. Für die Arbeit wird eine Gebühr erhoben. ZecHub empfiehlt keinen bestimmten Wiederherstellungsdienst. Wenn du diesen Weg wählst, überprüfe selbst die offizielle Domain und gehe davon aus, dass jede Person, die dich zuerst per Direktnachricht kontaktiert, ein Betrüger ist.

Wenn du noch einen funktionierenden Seed oder Ausgabeschlüssel hast, beginne stattdessen auf deinem eigenen Computer mit einem selbst gehosteten Wiederherstellungsweg wie Zkool oder Argos.

## YWallet wird nicht mehr gepflegt

YWallet war lange das auf dieser Seite empfohlene Wiederherstellungstool, und viele ältere Anleitungen verweisen noch darauf.

Der Entwickler gibt inzwischen an, dass YWallet Zcash seit dem Update Ironwood nicht mehr unterstützt und Zcash-Nutzern den gepflegten Nachfolger **Zkool** empfiehlt. Bewahre ältere YWallet-Seed- und Schlüsselmaterialien auf, beginne aber keine neue Migration von Zcash in YWallet.

Wenn du bereits Wiederherstellungsmaterial für Zcash aus YWallet hast, stelle es mit dem oben beschriebenen unterstützten Seed- und Schlüsselweg in Zkool wieder her.

## Verwandte Seiten

- [Wallets](/using-zcash/wallets) – welche Wallets gepflegt werden und wie weit sie für Ironwood bereit sind, einschließlich Argos
- [Ironwood](/zcash-tech/ironwood) – was sich durch das Upgrade geändert hat und warum Gelder migriert werden
- [Memos](/using-zcash/memos) – Funktionsweise verschlüsselter Memos
- [Ansichts-Schlüssel](/zcash-tech/viewing-keys) – Nur-Lese-Zugriff ohne Ausgabeberechtigung
- [Lightwallet-Knoten](/zcash-tech/lightwallet-nodes) – öffentliche lightwalletd-Endpunkte, die Argos verwenden können
- [Argos-Benutzerleitfaden](https://argos.sovright.com/guide.html) – offizielle Schritt-für-Schritt-Anleitung von Sovright
- [Naomi Brockwell über Wiederherstellungstools](https://x.com/naomibrockwell/status/2079146521405333526) – Argos-Anleitung und ein Hinweis zur professionellen Wiederherstellung
