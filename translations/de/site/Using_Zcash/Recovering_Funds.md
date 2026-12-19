# Zcash Wallet-Wiederherstellung von Geldern

> **NU7 wurde am 6. November 2026 (UTC) bei Block 3,543,405 auf Mainnet aktiviert.** Sie untersagt Transaktionen der Version 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), und Sprout-Gelder können nur in Transaktionen der Version 4 ausgegeben werden. Daher funktioniert der Migrationspfad aus dem alten Sprout-Pool nicht mehr.
>
> **Sprout ist nun in Eis eingefroren.** Bestehende Tools können Sprout-Gelder nicht mehr nach Sapling, an transparente Adressen oder an ein anderes Ziel verschieben. ZIP 2003 vernichtet keine Sprout-Gelder und lässt die Möglichkeit einer künftigen Wiederherstellungsmethode offen, aber derzeit ist keine geplant. Wenn du Sprout-Schlüssel besitzt, bewahre sie sicher auf.

Welcher Wiederherstellungspfad funktioniert, hängt davon ab, was du noch hast und wo sich die Gelder befinden. Seeds, Ausgabeschlüssel, Ansichtsschlüssel und Wallet-Dateien sind nicht austauschbar. Aus einer Seed-Phrase lassen sich Wallet-Schlüssel für viele Wallets ableiten, sie ersetzt jedoch nicht jeden alten Schlüssel oder jede Wallet-Datei. Mit einem Ansichtsschlüssel lassen sich abgeschirmte Aktivitäten einsehen, aber keine Ausgaben autorisieren.

## Sicherheit und Verantwortung

Es ist entscheidend, dass Nutzer die Risiken im Umgang mit privaten Schlüsseln verstehen und diese vor unbefugtem Zugriff schützen. Die Sicherheit der Gelder hängt davon ab, dass Nutzer ihre privaten Schlüssel sorgfältig verwahren. Für die Wiederherstellung braucht man die passende Ausgabeberechtigung und einen derzeit unterstützten Pfad für den Pool, in dem die Gelder liegen. Bewahre Wiederherstellungsdaten vertraulich auf und gib Seeds, Ausgabeschlüssel oder Wallet-Dateien niemals an Personen weiter, denen du nicht vertraust.

## Beginne mit dem, was du hast

> **Bevor du beginnst:** Stelle zuerst fest, **was du wiederherstellst und welche Wiederherstellungsdaten dir noch vorliegen**. Für einen aktuellen Wallet-Seed oder einen unterstützten Ausgabeschlüssel außerhalb von Sprout reicht möglicherweise eine normale Wiederherstellung. Ältere Daten – etwa ein Zecwallet Lite-Seed, ein altes `wallet.dat` oder ein eigenständiger Sapling- oder Sprout-Ausgabeschlüssel – benötigen möglicherweise einen speziellen Wiederherstellungspfad.
>
> Wenn du vermutest, dass sich die Gelder in **Sprout** befinden, vergewissere dich, dass du noch ausgabeberechtigt bist, bevor du Zeit in die Wiederherstellung investierst. Eine `zc...`-Adresse oder Ansichtsmaterial allein reichen nicht aus, um die Gelder zu verschieben.
>
> **YWallet unterstützt Zcash seit Ironwood nicht mehr.** Verwende **Zkool** für normale Wiederherstellungen außerhalb von Sprout mit unterstützten Seeds und Schlüsseln. Verwende **Argos** 2.0.0 oder neuer für die Wiederherstellung von Zecwallet Lite, alten Wallet-Dateien und eigenständigen Sapling-Ausgabeschlüsseln. Sprout-Gelder lassen sich seit NU7 nicht mehr verschieben (siehe Hinweis oben); Argos erkennt Sprout-Einträge in einer Wallet-Datei weiterhin, scannt und gibt sie aber nicht mehr aus.
>
> Orientiere dich an der Tabelle unten anhand dessen, **was du tatsächlich hast**, und nicht anhand des Wiederherstellungstools, an dessen Nutzung du dich erinnerst.

| Du hast | Hier beginnen |
| --- | --- |
| Eine Seed-Phrase oder einen unterstützten **Ausgabeschlüssel außerhalb von Sprout** aus einer aktuellen oder kürzlich gepflegten Wallet, einschließlich älterem YWallet Zcash-Material | [Zkool](#fund-recovery-with-zkool) |
| Nur einen **Ansichtsschlüssel** | Zkool kann unterstützte Ansichtsschlüssel für den Nur-Lese-Zugriff importieren, aber ein Ansichtsschlüssel kann keine Ausgaben bei der Wiederherstellung autorisieren. Finde den zugehörigen Seed oder Ausgabeschlüssel. |
| Einen 24 Wörter langen **Zecwallet Lite-Seed** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Ein Zecwallet Lite oder zcashd `wallet.dat` oder einen eigenständigen Sapling-Ausgabeschlüssel | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Verwende [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13. November 2026) oder neuer: Dies ist die NU7-Version, und das Argos-Team bittet Nutzer von Version 1.6.1 oder älter, vor jeder neuen Übertragung ein Upgrade durchzuführen. |
| Sprout-Material (ein `zc...`-Guthaben in einem `wallet.dat` oder ein Sprout-Ausgabeschlüssel) | Seit NU7 kann kein Tool diese Gelder verschieben; siehe Hinweis oben auf dieser Seite. Bewahre es sicher auf. Der alte Sidecar-Pfad im [vollständigen Leitfaden](/research/zec-pool-migration/view) funktioniert auf Mainnet nicht mehr. |
| Kein funktionierender Seed oder Ausgabeschlüssel, aber ein gesperrtes Gerät, ein vergessenes Passwort oder ein defekter Datenträger | [Professionelle Wiederherstellung](#professional-recovery-when-you-do-not-have-the-seed). Sende niemals einen funktionierenden Seed oder Ausgabeschlüssel an jemanden, der dich unaufgefordert kontaktiert. |

## Alte abgeschirmte Gelder: Sprout, Sapling und Orchard

Ältere abgeschirmte ZEC müssen im Rahmen der Wiederherstellung möglicherweise migriert werden. Der Pfad hängt davon ab, in welchem abgeschirmten Pool sich die Gelder derzeit befinden.

### Welcher Pfad für welchen Pool

| Deine Gelder befinden sich in | Migrationspfad | Was zu tun ist |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (nicht mehr möglich) | Seit der Aktivierung von NU7 (Block 3,543,405) lassen sich Sprout-Gelder auf Mainnet nicht mehr verschieben; siehe Hinweis oben. Bewahre deinen `wallet.dat`- oder Sprout-Ausgabeschlüssel sicher auf. Argos 2.0.0 hat das Scannen und Ausgeben von Sprout entfernt, und der alte Sidecar-Pfad hängt von den Transaktionen der Version 4 ab, die NU7 untersagt. |
| **Sapling** | **Sapling → Ironwood** | Eine Wiederherstellungsumgebung für Sprout ist nicht erforderlich. Verwende eine aktuelle Wallet, die dein konkretes Sapling-Konto wiederherstellen oder Gelder daraus ausgeben und Ironwood-Transaktionen erstellen kann. Die Unterstützung von Ironwood allein belegt keine Unterstützung für die Wiederherstellung alter Sapling-Gelder. |
| **Orchard** | **Orchard → Ironwood** | Orchard dient nur noch zum Ausstieg. Verwende den integrierten Migrationsablauf einer aktuellen, kompatiblen Wallet von Orchard nach Ironwood. Siehe [Wiederhergestellte Gelder und der Ironwood-Pool](#recovered-funds-and-the-ironwood-pool). |

### Entscheidungsablauf mit fünf Fragen

1. **Ist es Sprout?** Eine Seed-Phrase allein weist auf einen Wiederherstellungspfad aus der späteren Sapling/Orchard-Ära hin, nicht auf Sprout. Eine `zc...`-Adresse oder ein wiederhergestelltes Wallet, das einen Sprout-Kontostand meldet, weist auf Sprout hin.
2. **Über welches Wiederherstellungsmaterial verfügst du?** Suche nach `wallet.dat`, dem alten Computer oder Datadir, einem `z_exportwallet`-Backup oder einem exportierten Sprout-Ausgabeschlüssel. Eine `zc...`-Adresse allein reicht nicht aus.
3. **Argos oder der Legacy-Sidecar?** Für Sprout funktioniert keines von beiden, da NU7: Bewahre die Schlüssel auf und halte hier an. Für transparente, Sapling- oder Orchard-Guthaben in einem `wallet.dat`, eine Zecwallet Lite-Seed-Phrase oder -Datei oder einen eigenständigen Sapling-Ausgabeschlüssel verwende [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 oder höher.
4. **Hast du bereits ein synchronisiertes, nicht bereinigtes zcashd-Datadir?** Das ist nur für den Legacy-Sidecar-Weg relevant. Kopiere vorhandene Knotendaten erst nach einem ordnungsgemäßen Herunterfahren; andernfalls beschreibt der Leitfaden die Optionen mit Snapshot und von Grund auf.
5. **Wohin gelangen die Guthaben?** **Ironwood.** Sprout führt zunächst über Sapling, da es keine einzelne direkte Transaktion von Sprout zu Ironwood gibt. Halte nicht bei Sapling an.

### Vollständiger Leitfaden zur Migration des ZEC-Pools

Den vollständigen Migrationsleitfaden mit detaillierten Wiederherstellungspfaden, Befehlen, Gebühren, Hardwareanforderungen, Hinweisen zum Schutz der Privatsphäre, Fehlerbehebung und Quellenangaben findest du hier.

**Version 1.1 · Aktualisiert am 18. September 2026**

[Vollständigen Leitfaden zur Migration des ZEC-Pools in ZecHub](/research/zec-pool-migration/view) lesen

## Wiederherstellung von Geldern mit Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) ist der gepflegte Zcash-Nachfolger von YWallet desselben Entwicklers. Es unterstützt Wiederherstellungspfade für transparente und moderne abgeschirmte Gelder, einschließlich alter Sapling-Schlüssel, aber **nicht Sprout**.

Hier werden zwei Situationen behandelt:

1. **Ein Konto wiederherstellen** anhand einer Seed-Phrase, eines privaten Schlüssels oder eines Ansichtsschlüssels
2. **Gelder übertragen** aus einer Wallet, die ausschließlich transparente Adressen unterstützt hat

### 1) Ein Konto wiederherstellen

1. Installiere Zkool über die [Veröffentlichungsseite](https://github.com/hhanh00/zkool2/releases) und öffne es
2. Tippe im **Kontomanager** (der Hauptseite) auf die **+**-Schaltfläche, um zum Bildschirm **Neues Konto** zu gelangen
3. Gib einen **Kontonamen** ein, um dieses Konto zu kennzeichnen
4. Aktiviere **Konto wiederherstellen?**. Dadurch werden die Felder für Schlüssel und Geburtshöhe angezeigt
5. Füge deinen Schlüssel unter **Schlüssel (Seed-Phrase, privater Schlüssel oder Viewing Key)** ein. Zkool akzeptiert Seed-Phrasen, geheime Sapling-Schlüssel, erweiterte transparente Schlüssel und unterstützte Ansichtsschlüssel. Ein Ansichtsschlüssel ermöglicht nur Lesezugriff und kann keine Ausgaben autorisieren.
6. Gib für ein altes Konto eine **Geburtshöhe** ein. Zkool scannt keine Blöcke vor dieser Höhe. Wähle daher eine Höhe vor der ersten Aktivität der Wallet, wenn du unsicher bist. Eine zu spät angesetzte Geburtshöhe kann dazu führen, dass echte Transaktionen scheinbar fehlen.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Speichere das Konto und synchronisiere es anschließend

### Einen Seed aus einer anderen Wallet wiederherstellen

Wenn der Seed aus einer Wallet stammt, die ZIP 316 verwendet – einschließlich ZODL (früher Zashi), Zingo oder zcashd –, aktiviere **Erweiterte Optionen** und schalte **Interne Wechseladresse verwenden** ein, bevor du speicherst.

ZIP 316 verwendet eine separate interne Wechseladresse. Wenn du eines dieser Konten ohne **Interne Wechseladresse verwenden** wiederherstellst, können Wechselgeld-Ausgaben scheinbar fehlen, obwohl die Gelder noch vorhanden sind.

Unter **Erweiterte Optionen** gibt es zwei weitere Felder:

- **Zusätzliche Passphrase (optional)**, nur wenn die ursprüngliche Wallet eine verwendet hat
- **Kontoindex**, wenn die ursprüngliche Wallet mehrere Konten mit einem Seed enthielt. Die Gelder befinden sich möglicherweise unter einem anderen Index

> **Diese beiden Felder werden erst angezeigt, wenn im Feld „Schlüssel“ eine gültige Seed-Phrase steht.** Ist das Feld leer oder enthält es einen privaten Schlüssel oder Ansichtsschlüssel, zeigt Zkool nur **Interne Wechseladresse verwenden** und **H/W Ledger** an. Füge zuerst den Seed ein und öffne dann die erweiterten Optionen.

### 2) Gelder aus einer Wallet mit ausschließlich transparenten Adressen übertragen

Wenn in der alten Wallet oder im alten Konto **nur transparente ZEC** lagen, stelle zuerst das Konto wieder her, ermittle jede verwendete transparente Adresse und verschiebe dann die Gelder an ein aktuelles abgeschirmtes Ziel, das du kontrollierst. Gehe nicht davon aus, dass eine alte Wallet-Marke immer nur transparente Adressen unterstützt hat; manche Produkte haben die Unterstützung abgeschirmter Adressen erst in späteren Versionen hinzugefügt.

1. Stelle das Konto anhand der obigen Schritte wieder her
2. Öffne das Konto und gehe zur Seite **Gelder empfangen**
3. Tippe in der oberen Leiste auf die Lupe (**Weitere transparente Adressen finden**). Wallets, die Adressen wechseln, wie Ledger und Exodus, leiten aus einem Seed viele transparente Adressen ab. Diese Funktion findet diejenigen, auf denen Gelder liegen
4. **Setze das Konto anschließend zurück und synchronisiere es.** Die neu gefundenen Adressen erhalten ihre Guthaben erst beim nächsten Scan. Wenn du diesen Schritt überspringst, sieht es so aus, als hätte die Übertragung nichts gefunden
5. Gehe zur Seite **Senden**. Neben dem Guthaben findest du drei Symbolschaltflächen. Sie haben keine Textbeschriftungen; fahre mit dem Mauszeiger darüber oder halte sie gedrückt, um ihre Namen zu sehen:
   - **Einzelne abschirmen** (Umriss eines Schildes) verschiebt jeweils eine transparente Adresse
   - **Alle abschirmen** (ausgefülltes Schild) verschiebt gleichzeitig alles von allen transparenten Adressen
   - **Alle entschirmen** (offenes Vorhängeschloss) bewirkt das Gegenteil und verschiebt Gelder an eine transparente Adresse

> **„Einzelne abschirmen“ ist die privatere Wahl.** Wenn mehrere Adressen in einer Transaktion abgeschirmt werden, werden sie öffentlich als Adressen derselben Person verknüpft. Zkool warnt davor selbst, bevor „Alle abschirmen“ ausgeführt wird.

6. Überprüfe die Transaktion und sende sie

„Alle entschirmen“ ist nützlich, wenn du Gelder an eine Börse abheben möchtest, die nur transparente Adressen akzeptiert. Die Schaltflächen zum Abschirmen erscheinen nur, wenn das Konto eine abgeschirmte Adresse hat. „Alle entschirmen“ erscheint nur, wenn es eine transparente Adresse hat.

## Zecwallet Lite und die Wiederherstellung alter Wallets mit Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) wird nicht mehr gepflegt und das zugehörige Repository ist archiviert. Die Seed-Ableitung unterscheidet sich von der Struktur aktueller Wallets. Daher kann es beim Import derselben Phrase in eine moderne Wallet passieren, dass Gelder über die zusätzlich abgeleiteten Adressen von Zecwallet Lite nicht gefunden werden. [Argos](https://argos.sovright.com) von Sovright ist ein Arbeitsbereich für die Wiederherstellung auf Desktop-Computern, der dafür und für weitere Fälle mit alten Wallets entwickelt wurde.

Argos liest Zecwallet Lite-Seeds und Wallet-Dateien, zcashd `wallet.dat` sowie eigenständige erweiterte Sapling-Ausgabeschlüssel und stellt daraus transparente, Sapling- und Orchard-Gelder wieder her. Seit Version 2.0.0 scannt Sprout nicht mehr und gibt diese Gelder nicht mehr aus: Wenn eine Wallet-Datei Sprout-Einträge enthält, erkennt Argos diese, erklärt die Einschränkung von NU7 und stellt die übrigen Schlüssel wieder her. Argos ist ein Wiederherstellungstool und keine Wallet für den täglichen Gebrauch: Prüfe die Quelldaten lokal, scanne und übertrage die Gelder dann in eine gepflegte Wallet, die du kontrollierst.

Least Authority [hat den Prüfbericht für](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) das Tool erstellt. Die Wiederherstellung selbst ist kostenlos. Während der Übertragung kann eine optionale Spende an Sovright angezeigt werden.

> **Gib einen Seed niemals auf einer Website ein.** Die Website Argos dient ausschließlich zum Herunterladen und enthält den [Benutzerleitfaden](https://argos.sovright.com/guide.html). Die Schlüssel bleiben in der signierten Desktop-App. Die Validierung erfolgt lokal anhand der BIP-39-Prüfsumme. Das Seed-Feld wird geleert, sobald der Scan beginnt. Wer dich anschreibt und dich um den Seed bittet, „um dir bei der Wiederherstellung deiner Gelder zu helfen“, will dich betrügen.

### Bevor du Argos öffnest

1. Lade die Desktop-App von der [offiziellen Website von Argos](https://argos.sovright.com) oder von der Veröffentlichungsseite [GitHub](https://github.com/sovright/argos/releases) herunter. Überprüfe veröffentlichte Prüfsummen oder Signaturen.
2. Verwende **Argos 2.0.0 oder neuer**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13. November 2026) aktualisiert den Konsenszeitplan für NU7, einschließlich der Auswahl des Transaktionszweigs, des Ablaufs und der Grenzwerte für abgeschirmte Aktionen, und teilt große Übertragungen in mehrere Stapel auf. Nutzer von Version 1.6.1 oder älter sollten vor jeder neuen Übertragung ein Upgrade durchführen. Wenn eine Wiederherstellung mit einer älteren Version unterbrochen wurde, bewahre die ursprüngliche Wallet und die alten Wiederherstellungsdaten auf: Ein Update macht alte signierte Transaktionen nicht gültig. Prüfe den Status der gespeicherten Transaktion, führe dann einen neuen Scan aus und überprüfe den Vorschlag, bevor du die Übertragung erneut startest.
3. Arbeite an einem Computer, dem du vertraust. Verwende nach Möglichkeit eine vollständige Festplattenverschlüsselung. Teile deinen Bildschirm nicht, wenn ein Seed, eine Passphrase oder ein Ausgabeschlüssel zu sehen ist.
4. Halte eine Zieladresse bereit, die eine Unified Address aus einer gepflegten Wallet ist, die du kontrollierst, zum Beispiel [ZODL](https://zodl.com/). Überprüfe die Adresse in dieser Wallet, bevor du sie in Argos einfügst.

### Seed-Wiederherstellung

1. Öffne Argos und wähle **Ich habe meine 24 Wörter lange Seed-Phrase**. Für die Wiederherstellung eines Seeds wird keine Wallet-Datei benötigt.
2. Füge die Phrase ein und klicke auf **Seed validieren**. Wenn angezeigt wird, dass der Seed gültig ist, fahre fort.
3. Gib die **Geburtshöhe des Blocks** oder eine möglichst genaue Schätzung ein, wann die Wallet erstellt wurde. Eine frühere Höhe ist langsamer, aber sicherer, als eine zu späte zu schätzen.
4. Verwende in den Servereinstellungen die Voreinstellung für aktuelle Server oder gib lightwalletd-URLs ein. Kommagetrennte URLs werden der Reihe nach ausprobiert. Öffentliche Beispiele:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Füge die Zieladresse ein, die eine Unified Address ist.
6. Klicke auf **Scan starten**. Je nach Geburtshöhe kann der Vorgang Minuten oder Tage dauern. Du kannst den Arbeitsbereich schließen und erneut öffnen; der Scan wird fortgesetzt.
7. Wenn der Scan abgeschlossen ist, überprüfe die Guthaben, die geschätzte Gebühr und das Ziel und klicke dann auf **Übertragen**.

Das Übertragen einer Transaktion ist unumkehrbar. Bewahre die ursprüngliche Wallet-Datei auf, bis alle relevanten Pools übertragen wurden und die Ziel-Wallet die erwarteten Gelder anzeigt. Wenn die Wiederherstellung abgeschlossen ist, verwende alte Geheimnisse nicht mehr für neue Aktivitäten.

### Wallet-Dateien und eigenständige Schlüssel

Auf dem Begrüßungsbildschirm umfasst **Ich habe eine Wallet-Datei** eine Zecwallet Lite-Datei, eine zcashd `wallet.dat` oder eigenständige erweiterte Sapling-Ausgabeschlüssel. Eigenständige Sprout-Ausgabeschlüssel lassen sich nicht mehr übertragen (siehe [Sprout Hinweise](#sprout-notes)).

Argos liest Wallet-Dateien, ohne sie zu verändern. Wenn die Wallet verschlüsselt ist, gib auf Aufforderung die Passphrase ein. Sie wird im Arbeitsspeicher verwendet und nicht auf dem Datenträger gespeichert. Prüfe die Anzahl der transparenten, Sapling- und Sprout-Schlüssel, bevor du einen Scan startest.

Ansichtsschlüssel werden für eine Übertragung nicht akzeptiert, da sie keine Ausgaben autorisieren können.

### Hinweise zu Sprout

Argos 1.x konnte nach Sprout-Noten suchen und sie nach Sapling übertragen. NU7 untersagt Transaktionen der Version 4, dem einzigen Format, mit dem sich Sprout-Gelder ausgeben lassen. Daher hat [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) das Scannen und Ausgeben von Sprout entfernt. Beim Import einer Wallet werden Sprout-Einträge weiterhin erkannt, und die Einschränkung wird erklärt, während die unterstützten Schlüssel wiederhergestellt werden.

Wenn du Sprout-Gelder besitzt, bewahre das `wallet.dat`, den Sprout-Ausgabeschlüssel und alle ausgabefähigen Prüfpunkte auf, die eine ältere Argos-Version geschrieben hat. ZIP 2003 vernichtet keine Sprout-Gelder und lässt eine künftige Wiederherstellungsmethode offen, auch wenn keine geplant ist.

## Wiederhergestellte Gelder und der Ironwood-Pool

Seit dem Upgrade Ironwood (NU6.3), das am 28. Juli 2026 aktiviert wurde, kann aus dem Orchard-Pool nur noch ausgegeben werden. Es können keine neuen Werte mehr hineingelangen, und vorhandene Werte verlassen ihn über die Schleuse in Richtung Ironwood.

Wenn sich deine wiederhergestellten Gelder in Orchard befinden, verschiebe sie mit dem **integrierten Migrationsablauf eines aktuellen Wallets** zu Ironwood. Nach NU6.3 dient Orchard nur noch zum Auszahlen.

Zkool 6.37.0 ist seit dem 12. November 2026 aktuell und unterstützt Ironwood. Verwende Version 6.35.0 oder höher: Frühere Builds kennen die Aktivierungshöhe von NU7 im Mainnet (Block 3.543.405) nicht und erstellen daher Transaktionen nach den Regeln vor NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Das Migrationsdesign legt den Schwerpunkt auf Datenschutz, entspricht aber nicht automatisch den Anforderungen von ZIP 318. Andere aktuelle Wallets verwenden möglicherweise eine gestaffelte Migration nach dem Muster von ZIP 318. Richte dich nach dem aktuellen Migrationsbildschirm und den Versionshinweisen des installierten Wallets, statt einen manuellen Betrag oder Zeitplan festzulegen.

Eine gestaffelte Migration kann mehrere Transaktionen erfordern, sodass die Gesamtgebühr höher ausfallen kann als bei einer einmaligen Übertragung.

> **Migrationsbeträge sind öffentlich.** Wenn Werte die Schleuse passieren, sind Betrag und Blockhöhe auf der Blockchain sichtbar, auch wenn Absender und Empfänger weiterhin abgeschirmt bleiben. Wenn der Datenschutz wichtig ist, verwende die integrierte private oder gestaffelte Migrationsrichtlinie des Wallets sowie gegebenenfalls den Datenschutz auf Netzwerkebene, etwa Tor oder eine andere vertrauenswürdige Datenschutzebene. Datenschutz auf Netzwerkebene kann den Zusammenhang mit deiner IP-Adresse verbergen; den öffentlich sichtbaren Betrag beim Übergang verbirgt er nicht.

## Tiefgehende Wiederherstellung mit ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) ist ein **unfertiges** Zingo Labs-Wiederherstellungsprojekt, das sich derzeit auf Zecwallet Lite-Walletdateien und die Migration zwischen Walletformaten konzentriert. In der README wird Nutzerinnen und Nutzern, die Gelder wiederherstellen möchten, derzeit die Exportoption **Zingolib** empfohlen, während die umfassendere ZeWIF-Unterstützung noch entwickelt wird.

Betrachte es als fortgeschrittenes Werkzeug für Sonderfälle, nicht als Standardweg zur Wiederherstellung. Versuche es bei gewöhnlichen Zecwallet Lite-Seeds, Walletdateien, zcashd `wallet.dat` und unterstützten eigenständigen Ausgabeschlüsseln zuerst mit Argos. Überprüfe alles, was mit ZExCavator wiederhergestellt wurde, in einem gepflegten Wallet, bevor du dich darauf verlässt.

## Professionelle Wiederherstellung, wenn du den Seed nicht hast

Wenn der Seed oder Schlüssel verloren ist, kann keine selbst gehostete Wiederherstellung beginnen. Manche wenden sich in dieser Situation an einen professionellen Wiederherstellungsdienst, etwa bei vergessenen Passwörtern, Hardwareausfällen oder unlesbaren Datenträgern.

Das ist nicht dasselbe wie die Wiederherstellung mit einem Seed, den du noch hast. Gib niemals jemandem einen funktionierenden Seed, der anbietet, ihn für dich „wiederherzustellen“. Betrügerische Angebote dieser Art sind weit verbreitet.

[Unciphered](https://unciphered.com) ist ein Dienstleister, der diese Arbeit intern erledigt und unter anderem von Wired vorgestellt wurde. Das Unternehmen bietet allgemeine Wiederherstellungsdienste für Kryptowährungen an, kein speziell auf Zcash zugeschnittenes Werkzeug, und berechnet die Arbeit. ZecHub empfiehlt keinen Wiederherstellungsdienst. Wenn du diesen Weg gehst, überprüfe die offizielle Domain selbst und gehe davon aus, dass jeder, der dich zuerst per Direktnachricht kontaktiert, ein Betrüger ist.

Wenn du noch einen funktionierenden Seed oder Ausgabeschlüssel hast, beginne stattdessen auf deinem eigenen Rechner mit einem selbst gehosteten Wiederherstellungsweg wie Zkool oder Argos.

## YWallet wird nicht mehr gepflegt

YWallet war lange das auf dieser Seite empfohlene Wiederherstellungswerkzeug, und viele ältere Anleitungen verweisen noch immer darauf.

Der Entwickler erklärt nun, dass YWallet Zcash seit dem Ironwood-Update nicht mehr unterstützt, und verweist Zcash-Nutzer auf **Zkool**, den gepflegten Nachfolger. Bewahre altes YWallet-Seed-/Schlüsselmaterial auf, beginne aber keine neue Zcash-Migration in YWallet.

Wenn du bereits Wiederherstellungsmaterial für Zcash aus YWallet hast, stelle es in Zkool über den oben beschriebenen unterstützten Seed- oder Schlüsselweg wieder her.

## Verwandte Seiten

- [Wallets](/using-zcash/wallets) – welche Wallets gepflegt werden und wie es um ihre Ironwood-Bereitschaft steht, einschließlich Argos
- [Ironwood](/zcash-tech/ironwood) – was sich durch das Upgrade geändert hat und warum Gelder migriert werden
- [Memos](/using-zcash/memos) – wie verschlüsselte Memos funktionieren
- [Ansichtsschlüssel](/zcash-tech/viewing-keys) – Lesezugriff ohne Ausgabeberechtigung
- [Leichte Wallet-Knoten](/zcash-tech/lightwallet-nodes) – öffentliche lightwalletd-Endpunkte, die Argos verwenden können
- [Argos-Benutzerhandbuch](https://argos.sovright.com/guide.html) – offizielle Anleitung von Sovright
- [Naomi Brockwell zu Wiederherstellungswerkzeugen](https://x.com/naomibrockwell/status/2079146521405333526) – Anleitung zu Argos und ein Hinweis zur professionellen Wiederherstellung
