# Zcash Wiederherstellung von Wallet-Geldern

> **NU7 wurde am 6. November 2026 (UTC) bei Block 3.543.405 auf Mainnet aktiviert.** Dadurch sind Transaktionen der Version 4 ([ZIP 2003](https://zips.z.cash/zip-2003)) nicht mehr zulässig. Sprout-Gelder können nur in Transaktionen der Version 4 ausgegeben werden, daher funktioniert der Migrationsweg aus dem alten Sprout-Pool nicht mehr.
>
> **Sprout ist nun eingefroren.** Vorhandene Tools können Sprout-Gelder nicht mehr in Sapling, transparente Adressen oder ein anderes Ziel verschieben. ZIP 2003 vernichtet keine Sprout-Gelder und lässt die Möglichkeit einer künftigen Wiederherstellungsmethode offen, derzeit ist jedoch keine geplant. Wenn du Sprout-Schlüssel besitzt, bewahre sie sicher auf.

Welcher Wiederherstellungsweg funktioniert, hängt davon ab, was du noch hast und wo sich die Gelder befinden. Seeds, Ausgabeschlüssel, Viewing Keys und Wallet-Dateien sind nicht austauschbar. Eine Seed-Phrase kann Wallet-Schlüssel für viele Wallets ableiten, ersetzt aber nicht jeden alten Schlüssel oder jede Wallet-Datei. Mit einem Viewing Key lassen sich abgeschirmte Aktivitäten einsehen, aber keine Ausgaben autorisieren.

## Sicherheit und Verantwortung

Es ist entscheidend, dass Nutzer die Risiken beim Umgang mit privaten Schlüsseln verstehen und diese vor unbefugtem Zugriff schützen. Die Sicherheit der Gelder hängt davon ab, dass Nutzer ihre privaten Schlüssel sorgfältig sichern. Für die Wiederherstellung brauchst du die richtige Ausgabeberechtigung und einen derzeit unterstützten Weg für den Pool, in dem sich die Gelder befinden. Halte Wiederherstellungsmaterial geheim und teile Seeds, Ausgabeschlüssel oder Wallet-Dateien niemals mit Personen, denen du nicht vertraust.

## Beginne mit dem, was du hast

> **Bevor du beginnst:** Stelle zuerst fest, **was du wiederherstellen möchtest und welches Wiederherstellungsmaterial du noch hast**. Für einen aktuellen Wallet-Seed oder einen unterstützten Ausgabeschlüssel, der nicht zu Sprout gehört, ist möglicherweise nur eine normale Wiederherstellung nötig. Älteres Material – etwa ein Zecwallet Lite-Seed, ein altes `wallet.dat` oder ein eigenständiger Ausgabeschlüssel für Sapling oder Sprout – benötigt möglicherweise einen speziellen Wiederherstellungsweg.
>
> Wenn du vermutest, dass sich die Gelder in **Sprout** befinden, vergewissere dich, dass du noch ausgabeberechtigt bist, bevor du Zeit in die Wiederherstellung investierst. Eine `zc...`-Adresse oder Viewing-Material allein reicht nicht aus, um die Gelder zu verschieben.
>
> **YWallet unterstützt Zcash seit Ironwood nicht mehr.** Verwende **Zkool** für normale Wiederherstellungen ohne Sprout mit unterstützten Seeds und Schlüsseln. Verwende **Argos** 2.0.0 oder höher für die Wiederherstellung von Zecwallet Lite, alten Wallet-Dateien und eigenständigen Ausgabeschlüsseln für Sapling. Sprout-Gelder können seit NU7 nicht mehr verschoben werden (siehe Hinweis oben); Argos erkennt Sprout-Einträge in einer Wallet-Datei weiterhin, durchsucht sie aber nicht mehr und gibt sie nicht aus.
>
> Orientiere dich an der Tabelle unten anhand dessen, **was du tatsächlich hast**, nicht anhand des Wiederherstellungstools, an dessen Verwendung du dich erinnerst.

| Du hast | Hier beginnen |
| --- | --- |
| Eine Seed-Phrase oder einen unterstützten **Ausgabeschlüssel ohne Sprout** aus einer aktuellen oder kürzlich gepflegten Wallet, einschließlich älteren YWallet-Zcash-Materials | [Zkool](#fund-recovery-with-zkool) |
| Nur einen **Viewing Key** | Zkool kann unterstützte Viewing Keys für den Lesezugriff importieren, aber ein Viewing Key kann keine Ausgaben zur Wiederherstellung autorisieren. Suche den zugehörigen Seed oder Ausgabeschlüssel. |
| Einen 24-Wörter-Seed für **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Ein Zecwallet Lite oder zcashd `wallet.dat` oder einen eigenständigen Ausgabeschlüssel für Sapling | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Verwende [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13. November 2026) oder höher: Es ist die NU7-Version, und das Argos-Team bittet Nutzer von Version 1.6.1 und älter, vor einem neuen Sweep ein Upgrade durchzuführen. |
| Sprout-Material (ein `zc...`-Guthaben in einem `wallet.dat` oder ein Ausgabeschlüssel für Sprout) | Seit NU7 kann kein Tool die Gelder verschieben; siehe Hinweis oben auf dieser Seite. Bewahre das Material sicher auf. Der alte Sidecar-Weg im [vollständigen Leitfaden](/research/zec-pool-migration/view) funktioniert auf Mainnet nicht mehr. |
| Kein funktionierender Seed oder Ausgabeschlüssel, aber ein gesperrtes Gerät, ein vergessenes Passwort oder ein defekter Datenträger | [Professionelle Wiederherstellung](#professional-recovery-when-you-do-not-have-the-seed). Sende niemals einen funktionierenden Seed oder Ausgabeschlüssel an jemanden, der dich unaufgefordert kontaktiert. |

## Alte abgeschirmte Gelder: Sprout, Sapling und Orchard

Ältere abgeschirmte ZEC müssen möglicherweise im Rahmen der Wiederherstellung migriert werden. Der Weg hängt davon ab, in welchem abgeschirmten Pool sich die Gelder derzeit befinden.

### Welcher Weg für welchen Pool

| Deine Gelder befinden sich in | Migrationsweg | Was zu tun ist |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (nicht mehr möglich) | Seit der Aktivierung von NU7 (Block 3.543.405) können Sprout-Gelder auf Mainnet nicht mehr verschoben werden; siehe Hinweis oben. Bewahre deinen Ausgabeschlüssel für `wallet.dat` oder Sprout sicher auf. Argos 2.0.0 hat das Durchsuchen und Ausgeben von Sprout entfernt. Der alte Sidecar-Weg hängt von Transaktionen der Version 4 ab, die durch NU7 unzulässig sind. |
| **Sapling** | **Sapling → Ironwood** | Eine Wiederherstellungsumgebung für Sprout ist nicht erforderlich. Verwende eine aktuelle Wallet, die sowohl dein bestimmtes Sapling-Konto wiederherstellen oder daraus ausgeben als auch Ironwood-Transaktionen erstellen kann. Die Unterstützung von Ironwood allein belegt keine Unterstützung für die Wiederherstellung alter Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard erlaubt nur Auszahlungen. Verwende den integrierten Migrationsablauf von einer aktuellen, kompatiblen Wallet von Orchard zu Ironwood. Siehe [Wiederhergestellte Gelder und den Ironwood-Pool](#recovered-funds-and-the-ironwood-pool). |

### Entscheidungsablauf mit fünf Fragen

1. **Ist es Sprout?** Eine Seed-Phrase allein weist auf einen späteren Wiederherstellungsweg aus der Ära von Sapling/Orchard hin, nicht auf Sprout. Eine `zc...`-Adresse oder eine wiederhergestellte Wallet, die ein Sprout-Guthaben meldet, weist auf Sprout hin.
2. **Welches Wiederherstellungsmaterial hast du?** Suche nach `wallet.dat`, dem alten Computer oder Datenverzeichnis, einem `z_exportwallet`-Backup oder einem exportierten Ausgabeschlüssel für Sprout. Eine `zc...`-Adresse allein reicht nicht aus.
3. **Argos oder der alte Sidecar-Weg?** Für Sprout funktioniert seit NU7 keines von beiden: Bewahre die Schlüssel auf und brich hier ab. Für transparente, Sapling- oder Orchard-Gelder in einem `wallet.dat`, einen Zecwallet Lite-Seed oder eine entsprechende Datei oder einen eigenständigen Ausgabeschlüssel für Sapling verwende [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 oder höher.
4. **Hast du bereits ein synchronisiertes, nicht bereinigtes Datenverzeichnis für zcashd?** Das ist nur für den alten Sidecar-Weg wichtig. Kopiere vorhandene Knotendaten erst nach einem sauberen Herunterfahren; andernfalls beschreibt der Leitfaden die Möglichkeiten mit einem Snapshot oder einem vollständigen Neuaufbau.
5. **Wohin gelangen die Gelder?** **Ironwood.** Sprout führt zunächst über Sapling, da es keine einzelne direkte Transaktion von Sprout zu Ironwood gibt. Beende den Vorgang nicht bei Sapling.

### Vollständiger Leitfaden zur Migration des ZEC-Pools

Den vollständigen Migrationsleitfaden mit detaillierten Wiederherstellungswegen, Befehlen, Gebühren, Hardwareanforderungen, Datenschutzhinweisen, Fehlerbehebung und Quellenangaben findest du hier.

**Version 1.1 · Aktualisiert am 18. September 2026**

[Den vollständigen Leitfaden zur Migration des ZEC-Pools in ZecHub](/research/zec-pool-migration/view) lesen

## Gelder mit Zkool wiederherstellen

[Zkool](https://github.com/hhanh00/zkool2/releases) ist der gepflegte Nachfolger von YWallet desselben Entwicklers für Zcash. Es unterstützt Wiederherstellungswege für transparente und moderne abgeschirmte Gelder, darunter alte Sapling-Schlüssel, aber **nicht Sprout**.

Hier werden zwei Situationen behandelt:

1. **Ein Konto wiederherstellen** – aus einer Seed-Phrase, einem privaten Schlüssel oder einem Viewing Key
2. **Gelder abschöpfen** – aus einer Wallet, die ausschließlich transparente Adressen unterstützt hat

### 1) Ein Konto wiederherstellen

1. Installiere Zkool von der [Veröffentlichungsseite](https://github.com/hhanh00/zkool2/releases) und öffne es
2. Tippe im **Account Manager** (der Hauptseite) auf die Schaltfläche **+**, um zum Bildschirm **New Account** zu gelangen
3. Gib unter **Account Name** einen Namen zur Kennzeichnung dieses Kontos ein
4. Aktiviere **Restore Account?**. Dadurch werden die Felder für Schlüssel und Geburtsblockhöhe eingeblendet
5. Füge deinen Schlüssel unter **Key (Seed Phrase, Private Key, or Viewing Key)** ein. Zkool akzeptiert Seed-Phrasen, geheime Sapling-Schlüssel, transparente erweiterte Schlüssel und unterstützte Viewing Keys. Ein Viewing Key ermöglicht nur Lesezugriff und kann keine Ausgaben autorisieren.
6. Gib für ein altes Konto eine **Birth Height** ein. Zkool durchsucht keine Blöcke vor dieser Höhe. Wähle deshalb eine Höhe vor der ersten Aktivität der Wallet, wenn du unsicher bist. Ist die Geburtsblockhöhe zu spät angesetzt, können tatsächlich vorhandene Transaktionen scheinbar fehlen.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Speichere das Konto und synchronisiere es anschließend

### Einen Seed aus einer anderen Wallet wiederherstellen

Wenn der Seed aus einer Wallet stammt, die ZIP 316 folgt – darunter ZODL (früher Zashi), Zingo oder zcashd –, aktiviere **Advanced Options** und dann **Use Internal Change**, bevor du speicherst.

ZIP 316 verwendet eine separate interne Wechselgeldadresse. Wird eines dieser Konten ohne **Use Internal Change** wiederhergestellt, können Wechselgeldausgaben scheinbar fehlen, obwohl die Gelder noch vorhanden sind.

Unter **Advanced Options** gibt es zwei weitere Felder:

- **Extra Passphrase (optional)**, nur falls die ursprüngliche Wallet eine verwendet hat
- **Account Index**, falls die ursprüngliche Wallet mehrere Konten mit einem Seed enthielt. Die Gelder könnten unter einem anderen Index liegen

> **Diese beiden Felder werden erst angezeigt, wenn im Feld Key eine gültige Seed-Phrase steht.** Ist das Feld leer oder enthält es einen privaten Schlüssel oder Viewing Key, zeigt Zkool nur **Use Internal Change** und **H/W Ledger** an. Füge zuerst den Seed ein und öffne dann Advanced Options.

### 2) Gelder aus einer Wallet mit ausschließlich transparenten Adressen abschöpfen

Wenn die alte Wallet oder das alte Konto **nur transparente ZEC** enthielt, stelle zuerst das Konto wieder her, ermittle alle verwendeten transparenten Adressen und verschiebe die Gelder dann an ein aktuelles abgeschirmtes Ziel, das du kontrollierst. Gehe nicht davon aus, dass eine alte Wallet-Marke immer ausschließlich transparente Adressen unterstützt hat; manche Produkte erhielten erst in späteren Versionen Unterstützung für abgeschirmte Adressen.

1. Stelle das Konto anhand der obigen Schritte wieder her
2. Öffne das Konto und gehe zur Seite **Receive Funds**
3. Tippe in der oberen Leiste auf die Lupe (**Find other transparent addresses**). Wallets, die Adressen rotieren, etwa Ledger und Exodus, erzeugen aus einem Seed zahlreiche transparente Adressen. Damit findest du die Adressen, auf denen sich Gelder befinden
4. **Setze das Konto anschließend zurück und synchronisiere es erneut.** Die neu gefundenen Adressen erhalten ihr Guthaben erst beim nächsten Scan. Wenn du diesen Schritt überspringst, sieht es so aus, als hätte der Sweep nichts gefunden
5. Öffne die Seite **Send**. Neben dem Guthaben findest du drei Schaltflächen mit Symbolen. Sie haben keine Textbeschriftungen. Fahre mit dem Mauszeiger darüber oder halte sie gedrückt, um ihre Namen zu sehen:
   - **Shield One** (umrandetes Schild) verschiebt jeweils eine transparente Adresse
   - **Shield All** (ausgefülltes Schild) verschiebt alle Gelder von sämtlichen transparenten Adressen auf einmal
   - **Unshield All** (offenes Vorhängeschloss) verschiebt Gelder in die andere Richtung, zu einer transparenten Adresse

> **Shield One ist die datenschutzfreundlichere Wahl.** Werden mehrere Adressen in einer Transaktion abgeschirmt, werden sie öffentlich als Eigentum derselben Person verknüpft. Zkool warnt davor selbst, bevor Shield All ausgeführt wird.

6. Prüfe die Transaktion und sende sie ab

Unshield All ist nützlich, wenn du an eine Börse auszahlst, die nur transparente Adressen akzeptiert. Die Schaltflächen zum Abschirmen werden nur angezeigt, wenn das Konto eine abgeschirmte Adresse hat, und Unshield All nur, wenn es eine transparente Adresse enthält.

## Zecwallet Lite und Wiederherstellung alter Wallets mit Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) wird nicht mehr gepflegt und sein Repository ist archiviert. Die Seed-Ableitung unterscheidet sich von der in aktuellen Wallets verwendeten Struktur. Wird dieselbe Phrase in eine moderne Wallet importiert, können Gelder übersehen werden, die an zusätzlichen abgeleiteten Adressen von Zecwallet Lite liegen. [Argos](https://argos.sovright.com) von Sovright ist eine Desktop-Umgebung zur Wiederherstellung, die für diesen und andere Fälle mit alten Wallets entwickelt wurde.

Argos liest Zecwallet Lite-Seeds und Wallet-Dateien, zcashd `wallet.dat` sowie eigenständige erweiterte Ausgabeschlüssel für Sapling und stellt daraus transparente, Sapling- und Orchard-Gelder wieder her. Seit Version 2.0.0 durchsucht Sprout die Daten nicht mehr und gibt daraus keine Gelder aus: Enthält eine Wallet-Datei Sprout-Einträge, erkennt Argos sie, erklärt die Einschränkung durch NU7 und stellt die übrigen Schlüssel wieder her. Argos ist ein Wiederherstellungstool und keine Wallet für den täglichen Gebrauch: Prüfe das Quellmaterial lokal, führe einen Scan durch und schütze die Gelder anschließend durch einen Sweep in eine gepflegte Wallet, die du kontrollierst.

Least Authority [hat das Tool geprüft](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf). Die Wiederherstellung selbst ist kostenlos. Während des Sweeps kann eine optionale Spende an Sovright angezeigt werden.

> **Gib einen Seed niemals auf einer Website ein.** Die Argos-Website dient nur zum Herunterladen und enthält den [Benutzerleitfaden](https://argos.sovright.com/guide.html). Die Schlüssel bleiben in der signierten Desktop-App. Die Gültigkeit wird lokal anhand der BIP-39-Prüfsumme überprüft. Sobald der Scan beginnt, wird das Seed-Feld geleert. Wer dich anschreibt und nach dem Seed fragt, um „dir bei der Wiederherstellung deiner Gelder zu helfen“, will dich betrügen.

### Bevor du Argos öffnest

1. Lade die Desktop-App von der [offiziellen Argos-Website](https://argos.sovright.com) oder von der [GitHub-Veröffentlichungsseite](https://github.com/sovright/argos/releases) herunter. Überprüfe Prüfsummen oder Signaturen, sofern sie veröffentlicht werden.
2. Verwende **Argos 2.0.0 oder höher**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13. November 2026) aktualisiert den Konsenszeitplan für NU7, einschließlich der Auswahl des Transaktionszweigs, des Ablaufs und der Grenzen für abgeschirmte Aktionen. Außerdem teilt es große Sweeps in mehrere Stapel auf. Nutzer von Version 1.6.1 und älter sollten vor einem neuen Sweep ein Upgrade durchführen. Wurde eine Wiederherstellung mit einer älteren Version unterbrochen, bewahre die ursprüngliche Wallet und die alten Wiederherstellungsdaten auf: Ein Update macht alte signierte Transaktionen nicht gültig. Prüfe den Status der gespeicherten Transaktion, führe dann einen neuen Scan durch und überprüfe den Vorschlag, bevor du erneut einen Sweep ausführst.
3. Arbeite an einem Computer, dem du vertraust. Verwende möglichst eine vollständige Festplattenverschlüsselung. Teile deinen Bildschirm nicht, während ein Seed, eine Passphrase oder ein Ausgabeschlüssel sichtbar ist.
4. Halte eine Unified Address als Ziel bereit, die du aus einer gepflegten Wallet unter deiner Kontrolle hast, etwa [ZODL](https://zodl.com/). Überprüfe die Adresse in dieser Wallet, bevor du sie in Argos einfügst.

### Seed wiederherstellen

1. Öffne Argos und wähle **I have my 24-word seed phrase**. Für die Wiederherstellung eines Seeds ist keine Wallet-Datei erforderlich.
2. Füge die Phrase ein und klicke auf **Validate seed**. Wenn die Meldung besagt, dass der Seed gültig ist, fahre fort.
3. Gib eine [**Geburtsblockhöhe**](../using-zcash/wallet-birthday-height) ein oder schätze möglichst genau, wann die Wallet erstellt wurde. Eine frühere Höhe verlangsamt den Vorgang, ist aber sicherer, als eine zu späte Höhe zu schätzen.
4. Verwende unter den Servereinstellungen die Voreinstellung für den aktuellen Server oder gib lightwalletd-URLs ein. Durch Kommas getrennte URLs werden der Reihe nach ausprobiert. Öffentliche Beispiele:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Füge die Unified Address als Ziel ein.
6. Klicke auf **start scan**. Je nach Geburtsblockhöhe kann der Vorgang Minuten oder Tage dauern. Du kannst den Vorgang beenden und denselben Arbeitsbereich erneut öffnen; der Scan wird fortgesetzt.
7. Wenn der Scan abgeschlossen ist, überprüfe die Guthaben, die geschätzte Gebühr und das Ziel und klicke anschließend auf **sweep**.

Das Übertragen eines Sweeps ist unumkehrbar. Bewahre die ursprüngliche Wallet-Datei auf, bis alle relevanten Pools abgeschöpft wurden und die Ziel-Wallet das erwartete Guthaben anzeigt. Wenn die Wiederherstellung abgeschlossen ist, verwende alte Geheimnisse nicht weiter für neue Aktivitäten.

### Wallet-Dateien und eigenständige Schlüssel

Auf dem Begrüßungsbildschirm umfasst **I have a wallet file** eine Zecwallet Lite-Datei, eine zcashd `wallet.dat` oder eigenständige erweiterte Ausgabeschlüssel für Sapling. Eigenständige Ausgabeschlüssel für Sprout können nicht mehr abgeschöpft werden (siehe [Sprout-Hinweise](#sprout-notes)).

Argos liest Wallet-Dateien, ohne sie zu verändern. Ist die Wallet verschlüsselt, gib bei Aufforderung die Passphrase ein. Sie wird im Arbeitsspeicher verwendet und nicht auf dem Datenträger gespeichert. Prüfe vor dem Start des Scans die Anzahlen der transparenten, Sapling- und Sprout-Schlüssel.

Viewing Keys werden für einen Sweep nicht akzeptiert, da sie keine Ausgaben autorisieren können.

### Sprout-Notizen

Argos 1.x konnte nach Sprout-Notizen suchen und sie in Sapling abschöpfen. NU7 lässt keine Transaktionen der Version 4 zu. Sie sind das einzige Format, mit dem Sprout-Gelder ausgegeben werden können. Daher hat [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) das Durchsuchen und Ausgeben von Sprout entfernt. Beim Import einer Wallet werden Sprout-Einträge weiterhin erkannt und die Einschränkung wird erklärt, während die unterstützten Schlüssel wiederhergestellt werden.

Wenn du Sprout-Gelder besitzt, bewahre das `wallet.dat`, den Ausgabeschlüssel für Sprout und jeden ausgabefähigen Prüfpunkt auf, den eine ältere Version von Argos geschrieben hat. ZIP 2003 vernichtet keine Sprout-Gelder und lässt eine künftige Wiederherstellungsmethode möglich erscheinen, auch wenn derzeit keine geplant ist.

## Wiederhergestellte Gelder und der Ironwood-Pool

Seit dem Upgrade Ironwood (NU6.3), das am 28. Juli 2026 aktiviert wurde, können aus dem Orchard-Pool nur noch Gelder ausgegeben werden. Es kann kein neuer Wert mehr hineingelangen, und der vorhandene Wert verlässt ihn durch das Drehkreuz in Richtung Ironwood.

Wenn sich deine wiederhergestellten Gelder in Orchard befinden, verschiebe sie mit dem **integrierten Migrationsablauf einer aktuellen Wallet** zu Ironwood. Orchard dient nach NU6.3 nur noch zum Ausstieg.

Zkool 6.37.0 ist mit Stand vom 12. November 2026 aktuell und unterstützt Ironwood. Verwende Version 6.35.0 oder höher: Frühere Versionen kennen die Aktivierungshöhe von NU7 im Mainnet (Block 3.543.405) nicht und erstellen daher Transaktionen nach den Regeln vor NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Das Migrationsdesign legt den Schwerpunkt auf Datenschutz, ist aber nicht gleichbedeutend mit einer Konformität nach ZIP 318. Andere aktuelle Wallets verwenden möglicherweise eine gestaffelte Migration nach dem Vorbild von ZIP 318. Folge dem aktuellen Migrationsbildschirm und den Versionshinweisen der installierten Wallet, statt manuell einen Betrag oder Zeitplan festzulegen.

Bei einer gestaffelten Migration können mehrere Transaktionen nötig sein, wodurch die Gesamtgebühr höher ausfallen kann als bei einer einmaligen Übertragung.

> **Migrationsbeträge sind öffentlich.** Wenn Werte das Drehkreuz passieren, sind der Betrag und die Blockhöhe auf der Blockchain sichtbar, obwohl Sender und Empfänger weiterhin abgeschirmt bleiben. Wenn der Datenschutz wichtig ist, verwende die integrierte Richtlinie der Wallet für private oder gestaffelte Migrationen und gegebenenfalls Netzwerkdatenschutz wie Tor oder eine andere vertrauenswürdige Datenschicht. Netzwerkdatenschutz kann die Verbindung zu deiner IP-Adresse verbergen, nicht jedoch den öffentlich sichtbaren Durchgangsbetrag.

## Tiefgreifende Wiederherstellung mit ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) ist ein **in Arbeit befindliches** Zingo Labs-Wiederherstellungsprojekt, das sich derzeit auf Zecwallet Lite-Wallet-Dateien und die Migration von Wallet-Formaten konzentriert. Die README verweist Nutzer, die Gelder wiederherstellen möchten, derzeit auf die Exportoption **Zingolib**, während die umfassendere ZeWIF-Unterstützung noch entwickelt wird.

Betrachte es als Werkzeug für fortgeschrittene Anwendungsfälle und Sonderfälle, nicht als Standardweg zur Wiederherstellung. Bei gewöhnlichen Zecwallet Lite-Seeds, Wallet-Dateien, zcashd `wallet.dat` und unterstützten eigenständigen Ausgabeschlüsseln solltest du zuerst Argos ausprobieren. Überprüfe alles, was du mit ZExCavator wiederhergestellt hast, in einer gepflegten Wallet, bevor du dich darauf verlässt.

## Professionelle Wiederherstellung, wenn du den Seed nicht hast

Wenn der Seed oder Schlüssel verloren ist, kann keine selbst gehostete Wiederherstellung beginnen. Manche wenden sich in dieser Lage an ein professionelles Wiederherstellungsunternehmen, etwa bei vergessenen Passwörtern, Hardwareausfällen oder unlesbaren Datenträgern.

Das ist nicht dasselbe wie die Wiederherstellung mit einem Seed, den du noch besitzt. Gib niemandem einen funktionierenden Seed, der anbietet, ihn für dich „wiederherzustellen“. Diese betrügerische Variante des Dienstes ist weit verbreitet.

[Unciphered](https://unciphered.com) ist ein Unternehmen, das diese Arbeit intern durchführt und unter anderem in Medien wie Wired vorgestellt wurde. Es bietet allgemeine Wiederherstellungsdienste für Kryptowährungen an und ist kein speziell für Zcash entwickeltes Werkzeug; die Arbeit ist kostenpflichtig. ZecHub empfiehlt kein Wiederherstellungsunternehmen. Wenn du diesen Weg einschlägst, überprüfe die offizielle Domain selbst und gehe davon aus, dass jeder, der dich zuerst per Direktnachricht kontaktiert, ein Betrüger ist.

Wenn du noch einen funktionierenden Seed oder Ausgabeschlüssel hast, beginne stattdessen auf deinem eigenen Rechner mit einem selbst gehosteten Wiederherstellungsweg wie Zkool oder Argos.

## YWallet wird nicht mehr gepflegt

YWallet war lange das auf dieser Seite empfohlene Wiederherstellungswerkzeug, und viele ältere Anleitungen verweisen noch darauf.

Der Entwickler erklärt inzwischen, dass YWallet Zcash seit dem Update Ironwood nicht mehr unterstützt und Nutzer von Zcash an **Zkool** verweist, den gepflegten Nachfolger. Bewahre alte YWallet-Seed- und Schlüsselmaterialien auf, beginne aber keine neue Zcash-Migration in YWallet.

Wenn du bereits Wiederherstellungsmaterial für Zcash aus YWallet hast, stelle es in Zkool mit dem oben beschriebenen unterstützten Seed- oder Schlüsselverfahren wieder her.

## Verwandte Seiten

- [Wallets](/using-zcash/wallets) – welche Wallets gepflegt werden und wie bereit sie für Ironwood sind, einschließlich Argos
- [Ironwood](/zcash-tech/ironwood) – was sich durch das Upgrade geändert hat und warum Gelder migriert werden
- [Memos](/using-zcash/memos) – so funktionieren verschlüsselte Memos
- [Anzeigeschlüssel](/zcash-tech/viewing-keys) – Lesezugriff ohne Ausgabeberechtigung
- [Leichte Wallet-Knoten](/zcash-tech/lightwallet-nodes) – öffentliche lightwalletd-Endpunkte, die Argos verwenden können
- [Argos Benutzerhandbuch](https://argos.sovright.com/guide.html) – offizielle Schritt-für-Schritt-Anleitung von Sovright
- [Naomi Brockwell zu Wiederherstellungswerkzeugen](https://x.com/naomibrockwell/status/2079146521405333526) – Argos-Anleitung und ein Hinweis zur professionellen Wiederherstellung
- [Where's My ZEC](https://cryppit.github.io/wheres-my-zec/) – eine ZEC-Transaktion über einen THORChain-Swap oder die NEAR Omni-Bridge nachverfolgen (kostenlos, ohne Schlüssel, schreibgeschützt)
- [Zcash Refund Helper](https://cryppit.github.io/zec-refund-helper/) – die eigenen Rückerstattungsschritte der NEAR Omni-Bridge für eine ZEC-Einzahlung, die nicht gutgeschrieben wurde (kostenlos, ohne Schlüssel, schreibgeschützt)
