# Zcash Wallet-Wiederherstellung

> **NU7 wurde am 6. November 2026 (UTC) bei Block 3,543,405 auf Mainnet aktiviert.** Damit sind Transaktionen der Version 4 ([ZIP 2003](https://zips.z.cash/zip-2003)) unzulässig. Sprout-Guthaben können nur in Transaktionen der Version 4 ausgegeben werden. Daher funktioniert der Migrationspfad aus dem alten Sprout-Pool nicht mehr.
>
> **Sprout ist nun eingefroren.** Mit den vorhandenen Tools lassen sich Sprout-Guthaben nicht mehr zu Sapling, transparenten Adressen oder einem anderen Ziel verschieben. ZIP 2003 vernichtet keine Sprout-Guthaben und lässt die Möglichkeit einer künftigen Wiederherstellungsmethode offen; derzeit ist jedoch keine geplant. Wenn du Sprout-Schlüssel besitzt, bewahre sie sicher auf.

Welcher Wiederherstellungspfad funktioniert, hängt davon ab, was du noch hast und wo sich die Guthaben befinden. Seeds, Ausgabeschlüssel, Viewing Keys und Wallet-Dateien sind nicht austauschbar. Aus einer Seed-Phrase lassen sich Wallet-Schlüssel für viele Wallets ableiten, sie ersetzt aber nicht jeden alten Schlüssel oder jede Wallet-Datei. Ein Viewing Key kann abgeschirmte Aktivitäten sichtbar machen, aber keine Ausgabe autorisieren.

## Sicherheit und Verantwortung

Es ist wichtig, dass Nutzer die Risiken im Umgang mit privaten Schlüsseln verstehen und diese vor unbefugtem Zugriff schützen. Die Sicherheit der Guthaben hängt davon ab, dass Nutzer ihre privaten Schlüssel sorgfältig sichern. Für die Wiederherstellung brauchst du die richtige Ausgabeberechtigung und einen aktuell unterstützten Pfad für den Pool, in dem sich die Guthaben befinden. Halte Wiederherstellungsmaterial geheim und teile Seeds, Ausgabeschlüssel oder Wallet-Dateien niemals mit Personen, denen du nicht vertraust.

## Beginne mit dem, was du hast

> **Bevor du beginnst:** Kläre zuerst, **was du wiederherstellst und welches Wiederherstellungsmaterial du noch hast**. Für einen aktuellen Wallet-Seed oder einen unterstützten Ausgabeschlüssel ohne Sprout ist möglicherweise nur eine normale Wiederherstellung nötig. Älteres Material – etwa ein Zecwallet Lite-Seed, ein altes `wallet.dat` oder ein eigenständiger Ausgabeschlüssel für Sapling oder Sprout – erfordert möglicherweise einen speziellen Wiederherstellungspfad.
>
> Wenn du vermutest, dass sich die Guthaben in **Sprout** befinden, vergewissere dich, dass du noch ausgabeberechtigt bist, bevor du Zeit in die Wiederherstellung investierst. Eine `zc...`-Adresse oder Viewing-Material allein reicht nicht aus, um die Guthaben zu verschieben.
>
> **YWallet unterstützt Zcash seit Ironwood nicht mehr.** Verwende **Zkool** für gewöhnliche Wiederherstellungen ohne Sprout mit unterstützten Seeds und Schlüsseln. Verwende Argos 2.0.0 oder neuer für die Wiederherstellung von Zecwallet Lite, alten Wallet-Dateien und eigenständigen Ausgabeschlüsseln für Sapling. Sprout-Guthaben können seit NU7 nicht mehr verschoben werden (siehe den Hinweis oben); Argos erkennt weiterhin Sprout-Einträge in einer Wallet-Datei, scannt oder gibt sie aber nicht mehr aus.
>
> Orientiere dich an der folgenden Tabelle, je nachdem, **was du tatsächlich hast**, nicht daran, welches Wiederherstellungstool du früher verwendet hast.

| Du hast | Hier beginnen |
| --- | --- |
| Eine Seed-Phrase oder einen unterstützten **Ausgabeschlüssel ohne Sprout** aus einer aktuellen oder kürzlich gepflegten Wallet, einschließlich älterem YWallet Zcash-Material | [Zkool](#fund-recovery-with-zkool) |
| **Nur einen Viewing Key** | Zkool kann unterstützte Viewing Keys für den Nur-Lese-Zugriff importieren, aber ein Viewing Key kann keine Wiederherstellungsausgabe autorisieren. Suche den zugehörigen Seed oder Ausgabeschlüssel. |
| Einen 24-Wort-Seed für **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Eine Zecwallet Lite- oder zcashd-`wallet.dat` oder einen eigenständigen Ausgabeschlüssel für Sapling | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Verwende [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13. November 2026) oder neuer: Es ist die NU7-Version, und das Argos-Team bittet Nutzer von Version 1.6.1 und älter, vor einem neuen Sweep zu aktualisieren. |
| Sprout-Material (ein `wallet.dat`-Guthaben in einem `zc...` oder ein Sprout-Ausgabeschlüssel) | Seit NU7 kann kein Tool die Guthaben verschieben; siehe den Hinweis oben auf dieser Seite. Bewahre das Material sicher auf. Der alte Sidecar-Pfad im [vollständigen Leitfaden](/research/zec-pool-migration/view) funktioniert auf Mainnet nicht mehr. |
| Keinen funktionierenden Seed oder Ausgabeschlüssel, aber ein gesperrtes Gerät, ein vergessenes Passwort oder eine defekte Festplatte | [Professionelle Wiederherstellung](#professional-recovery-when-you-do-not-have-the-seed). Sende niemals einen funktionierenden Seed oder Ausgabeschlüssel an jemanden, der dich unaufgefordert kontaktiert. |

## Alte abgeschirmte Guthaben: Sprout, Sapling und Orchard

Ältere abgeschirmte ZEC müssen im Rahmen der Wiederherstellung möglicherweise migriert werden. Der Weg hängt davon ab, in welchem abgeschirmten Pool sich die Guthaben derzeit befinden.

### Welcher Pfad für welchen Pool

| Deine Guthaben befinden sich in | Migrationspfad | Was zu tun ist |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (nicht mehr möglich) | Seit der Aktivierung von NU7 (Block 3,543,405) können Sprout-Guthaben auf Mainnet nicht mehr verschoben werden; siehe den Hinweis oben. Bewahre deinen `wallet.dat`- oder Sprout-Ausgabeschlüssel sicher auf. Argos 2.0.0 hat das Scannen und Ausgeben von Sprout entfernt. Der alte Sidecar-Pfad hängt von Transaktionen der Version 4 ab, die durch NU7 unzulässig sind. |
| **Sapling** | **Sapling → Ironwood** | Es ist keine Wiederherstellungsumgebung für Sprout erforderlich. Verwende eine aktuelle Wallet, die dein spezifisches Sapling-Konto wiederherstellen oder daraus ausgeben und Ironwood-Transaktionen erstellen kann. Die Unterstützung von Ironwood allein belegt keine Unterstützung für die Wiederherstellung alter Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard ist nur noch zum Ausstieg vorgesehen. Verwende den integrierten Migrationsablauf von Orchard zu Ironwood in einer aktuellen kompatiblen Wallet. Siehe [Wiederhergestellte Guthaben und der Ironwood-Pool](#recovered-funds-and-the-ironwood-pool). |

### Entscheidungsablauf mit fünf Fragen

1. **Ist es Sprout?** Eine Seed-Phrase allein weist auf einen späteren Wiederherstellungspfad aus der Sapling/Orchard-Ära hin, nicht auf Sprout. Eine `zc...`-Adresse oder eine wiederhergestellte Wallet, die ein Sprout-Guthaben anzeigt, weist auf Sprout hin.
2. **Welches Wiederherstellungsmaterial hast du?** Suche nach `wallet.dat`, dem alten Computer oder Datadir, einem `z_exportwallet`-Backup oder einem exportierten Sprout-Ausgabeschlüssel. Eine `zc...`-Adresse allein reicht nicht aus.
3. **Argos oder der alte Sidecar?** Für Sprout funktioniert seit NU7 keines von beiden: Bewahre die Schlüssel auf und brich hier ab. Bei transparenten, Sapling- oder Orchard-Guthaben in einem `wallet.dat`, bei einem Zecwallet Lite-Seed oder einer entsprechenden Datei oder bei einem eigenständigen Sapling-Ausgabeschlüssel verwendest du [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 oder neuer.
4. **Hast du bereits ein synchronisiertes, nicht gekürztes zcashd-Datadir?** Das ist nur für den alten Sidecar-Pfad wichtig. Kopiere vorhandene Knotendaten erst nach einem ordnungsgemäßen Herunterfahren. Andernfalls beschreibt der Leitfaden die Optionen mit Snapshot oder Neueinrichtung.
5. **Wohin gelangen die Guthaben?** **Ironwood.** Sprout führt zunächst über Sapling, da es keine einzelne direkte Transaktion von Sprout zu Ironwood gibt. Beende den Vorgang nicht bei Sapling.

### Vollständiger Leitfaden zur Migration des ZEC-Pools

Die vollständige Migrationsreferenz mit detaillierten Wiederherstellungspfaden, Befehlen, Gebühren, Hardwareanforderungen, Datenschutzaspekten, Fehlerbehebung und Quellenhinweisen findest du im vollständigen Leitfaden.

**Version 1.1 · Aktualisiert am 18. September 2026**

[Den vollständigen Leitfaden zur Migration des ZEC-Pools in ZecHub](/research/zec-pool-migration/view) lesen

## Wiederherstellung von Guthaben mit Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) ist der gepflegte Nachfolger von YWallet desselben Entwicklers für Zcash. Es unterstützt Wiederherstellungspfade für transparente und moderne abgeschirmte Guthaben, einschließlich alter Sapling-Schlüssel, aber **nicht Sprout**.

Hier werden zwei Situationen behandelt:

1. **Wiederherstellen eines Kontos** anhand einer Seed-Phrase, eines privaten Schlüssels oder eines Viewing Keys
2. **Zusammenführen von Guthaben** aus einer Wallet, die ausschließlich transparente Adressen unterstützt hat

### 1) Ein Konto wiederherstellen

1. Installiere Zkool von der [Versionsseite](https://github.com/hhanh00/zkool2/releases) und öffne es
2. Tippe im **Account Manager** (der Hauptseite) auf die Schaltfläche **+**, um zum Bildschirm **New Account** zu gelangen
3. Gib unter **Account Name** einen Namen für dieses Konto ein
4. Aktiviere **Restore Account?**. Dadurch werden die Felder für Schlüssel und Anfangsblockhöhe eingeblendet
5. Füge deinen Schlüssel in **Key (Seed Phrase, Private Key, or Viewing Key)** ein. Zkool akzeptiert Seed-Phrasen, geheime Schlüssel für Sapling, transparente erweiterte Schlüssel und unterstützte Viewing Keys. Ein Viewing Key ist nur lesbar und kann keine Ausgabe autorisieren.
6. Gib für ein altes Konto eine **Birth Height** ein. Zkool scannt keine Blöcke vor dieser Höhe. Wähle daher eine Höhe vor der ersten Aktivität der Wallet, wenn du unsicher bist. Eine zu spät angesetzte Anfangsblockhöhe kann den Eindruck erwecken, dass tatsächliche Transaktionen fehlen.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Speichere das Konto und synchronisiere es anschließend

### Einen Seed aus einer anderen Wallet wiederherstellen

Wenn der Seed von einer Wallet stammt, die ZIP 316 folgt – darunter ZODL (früher Zashi), Zingo oder zcashd –, aktiviere unter **Advanced Options** die Option **Use Internal Change**, bevor du speicherst.

ZIP 316 verwendet eine separate interne Wechseladresse. Wenn du eines dieser Konten ohne **Use Internal Change** wiederherstellst, können Wechselgeld-Ausgaben fehlen, obwohl die Guthaben weiterhin vorhanden sind.

Unter **Advanced Options** gibt es zwei weitere Felder:

- **Extra Passphrase (optional)**, nur wenn die ursprüngliche Wallet eine solche verwendet hat
- **Account Index**, wenn die ursprüngliche Wallet mehrere Konten auf einem Seed enthielt. Die Guthaben können unter einem anderen Index liegen

> **Diese beiden Optionen werden erst angezeigt, wenn das Feld Key eine gültige Seed-Phrase enthält.** Ist das Feld leer oder enthält es einen privaten Schlüssel oder Viewing Key, zeigt Zkool nur **Use Internal Change** und **H/W Ledger** an. Füge zuerst den Seed ein und öffne dann Advanced Options.

### 2) Guthaben aus einer Wallet mit ausschließlich transparenten Adressen zusammenführen

Wenn die alte Wallet oder das alte Konto **nur transparente ZEC** enthielt, stelle zuerst das Konto wieder her, finde alle verwendeten transparenten Adressen und verschiebe die Guthaben anschließend an ein aktuelles abgeschirmtes Ziel, das du kontrollierst. Gehe nicht davon aus, dass eine ältere Wallet-Marke immer nur transparente Adressen unterstützt hat; manche Produkte erhielten erst in späteren Versionen Unterstützung für abgeschirmte Adressen.

1. Stelle das Konto mithilfe der obigen Schritte wieder her
2. Öffne das Konto und gehe zur Seite **Receive Funds**
3. Tippe in der oberen Leiste auf die Lupe (**Find other transparent addresses**). Wallets, die Adressen wechseln, etwa Ledger und Exodus, leiten aus einem Seed viele transparente Adressen ab. Mit dieser Funktion findest du die Adressen, auf denen sich Guthaben befinden
4. **Setze das Konto anschließend zurück und synchronisiere es.** Die neu gefundenen Adressen erhalten ihr Guthaben erst beim nächsten Scan. Wenn du diesen Schritt überspringst, scheint es, als hätte der Sweep nichts gefunden
5. Öffne die Seite **Send**. Neben dem Guthaben findest du drei Schaltflächen mit Symbolen. Sie sind nicht beschriftet; bewege den Mauszeiger darüber oder halte sie gedrückt, um ihre Namen zu sehen:
   - **Shield One** (umrandetes Schild) verschiebt eine transparente Adresse auf einmal
   - **Shield All** (ausgefülltes Schild) verschiebt alles von allen transparenten Adressen auf einmal
   - **Unshield All** (offenes Vorhängeschloss) führt in die Gegenrichtung, zu einer transparenten Adresse

> **Shield One ist die datenschutzfreundlichere Wahl.** Wenn mehrere Adressen in einer Transaktion abgeschirmt werden, werden sie öffentlich als derselben Person zugehörig verknüpft. Zkool weist selbst darauf hin, bevor Shield All ausgeführt wird.

6. Überprüfe die Transaktion und sende sie ab

Unshield All ist nützlich, wenn du Guthaben an eine Börse abhebst, die nur transparente Adressen akzeptiert. Die Abschirmungsschaltflächen erscheinen nur, wenn das Konto eine abgeschirmte Adresse hat. Unshield All wird nur angezeigt, wenn es eine transparente Adresse hat.

## Zecwallet Lite und Wiederherstellung alter Wallets mit Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) wird nicht mehr gepflegt und sein Repository ist archiviert. Die Seed-Ableitung unterscheidet sich von der Struktur aktueller Wallets. Wenn du dieselbe Phrase in eine moderne Wallet importierst, können Guthaben über zusätzliche abgeleitete Adressen von Zecwallet Lite fehlen. [Argos](https://argos.sovright.com) von Sovright ist eine Desktop-Wiederherstellungsumgebung, die dafür und für andere Fälle mit alten Wallets entwickelt wurde.

Argos liest Zecwallet Lite Seeds und Wallet-Dateien, zcashd `wallet.dat` sowie eigenständige erweiterte Spending Keys von Sapling und stellt daraus transparente, Sapling und Orchard Guthaben wieder her. Seit Version 2.0.0 scannt oder verwendet es Sprout nicht mehr: Wenn eine Wallet-Datei Sprout Einträge enthält, erkennt Argos diese, erklärt die Einschränkung von NU7 und stellt die anderen Schlüssel wieder her. Argos ist ein Wiederherstellungstool und keine Wallet für den täglichen Gebrauch: Prüfe das Ausgangsmaterial lokal, scanne und übertrage die Guthaben anschließend in eine gepflegte Wallet, die du kontrollierst.

Least Authority [hat die Prüfung des Tools durchgeführt](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf). Die Wiederherstellung selbst ist kostenlos. Während des Sweeps kann eine optionale Spende an Sovright angeboten werden.

> **Gib niemals einen Seed auf einer Website ein.** Die Argos-Website dient nur zum Herunterladen der App und zum Aufrufen des [Benutzerhandbuchs](https://argos.sovright.com/guide.html). Die Schlüssel bleiben in der signierten Desktop-App. Die Gültigkeit wird lokal anhand der BIP-39-Prüfsumme überprüft. Sobald der Scan beginnt, wird das Seed-Feld geleert. Wer dich anschreibt und um den Seed bittet, um dir „bei der Wiederherstellung deiner Guthaben zu helfen“, will dich betrügen.

### Bevor du Argos öffnest

1. Lade die Desktop-App von der [offiziellen ArgosWebsite](https://argos.sovright.com) oder der Veröffentlichungsseite von [GitHub herunter](https://github.com/sovright/argos/releases). Überprüfe veröffentlichte Prüfsummen oder Signaturen.
2. Verwende **Argos 2.0.0 oder neuer**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13. November 2026) aktualisiert den Konsenszeitplan für NU7, einschließlich der Auswahl des Transaktionszweigs, des Ablaufs und der Beschränkungen für abgeschirmte Aktionen, und teilt große Sweeps in mehrere Stapel auf. Nutzer von Version 1.6.1 und älter sollten vor einem neuen Sweep aktualisieren. Wurde eine Wiederherstellung mit einer älteren Version unterbrochen, behalte die ursprüngliche Wallet und die alten Wiederherstellungsdaten: Ein Update macht alte signierte Transaktionen nicht gültig. Prüfe den Status der gespeicherten Transaktion und führe dann einen neuen Scan durch. Überprüfe den Vorschlag, bevor du erneut einen Sweep ausführst.
3. Arbeite an einem Gerät, dem du vertraust. Eine vollständige Festplattenverschlüsselung wird empfohlen. Teile deinen Bildschirm nicht, wenn ein Seed, eine Passphrase oder ein Ausgabeschlüssel sichtbar ist.
4. Halte eine Unified Address aus einer gepflegten Wallet bereit, die du kontrollierst, zum Beispiel [ZODL](https://zodl.com/). Überprüfe die Adresse in dieser Wallet, bevor du sie in Argos einfügst.

### Seed-Wiederherstellung

1. Öffne Argos und wähle **I have my 24-word seed phrase**. Für die Wiederherstellung eines Seeds ist keine Wallet-Datei nötig.
2. Füge die Phrase ein und klicke auf **Validate seed**. Wenn sie als gültig angezeigt wird, fahre fort.
3. Gib die **Geburtstags-Blockhöhe** oder eine möglichst genaue Schätzung ein, wann die Wallet erstellt wurde. Eine frühere Höhe ist langsamer, aber sicherer als eine zu späte Schätzung.
4. Verwende unter den Servereinstellungen die Voreinstellung für aktuelle Server oder gib lightwalletd-URLs ein. Durch Kommas getrennte URLs werden der Reihe nach ausprobiert. Beispiele für öffentliche Server:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Füge die Unified Address als Ziel ein.
6. Klicke auf **start scan**. Je nach Geburtstags-Blockhöhe kann der Scan Minuten oder Tage dauern. Du kannst die Arbeitsumgebung schließen und erneut öffnen; der Scan wird fortgesetzt.
7. Überprüfe nach Abschluss des Scans die Guthaben, die geschätzte Gebühr und das Ziel. Klicke dann auf **sweep**.

Das Senden eines Sweeps ist unumkehrbar. Bewahre die ursprüngliche Wallet-Datei auf, bis jeder relevante Pool vollständig übertragen wurde und die Ziel-Wallet die erwarteten Guthaben anzeigt. Wenn die Wiederherstellung abgeschlossen ist, verwende alte Geheimnisse nicht weiter für neue Aktivitäten.

### Wallet-Dateien und eigenständige Schlüssel

Auf dem Begrüßungsbildschirm umfasst **I have a wallet file** eine Zecwallet Lite-Datei, eine zcashd `wallet.dat` oder eigenständige erweiterte Ausgabeschlüssel für Sapling. Eigenständige Ausgabeschlüssel für Sprout können nicht mehr für einen Sweep verwendet werden (siehe die Hinweise zu [Sprout](#sprout-notes)).

Argos liest Wallet-Dateien, ohne sie zu verändern. Wenn die Wallet verschlüsselt ist, gib auf Nachfrage die Passphrase ein. Sie wird nur im Arbeitsspeicher verwendet und nicht auf der Festplatte gespeichert. Überprüfe die Anzahl der transparenten, Sapling- und Sprout-Schlüssel, bevor du einen Scan startest.

Viewing Keys werden für einen Sweep nicht akzeptiert, da sie keine Ausgaben autorisieren können.

### Hinweise zu Sprout

Argos 1.x konnte nach Sprout-Noten suchen und sie in Sapling übertragen. Da NU7 Transaktionen der Version 4 unzulässig macht – dem einzigen Format, mit dem sich Sprout-Guthaben ausgeben lassen –, hat [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) das Scannen und Ausgeben von Sprout entfernt. Beim Import einer Wallet werden Sprout-Einträge weiterhin erkannt und die Einschränkung erklärt, während die unterstützten Schlüssel wiederhergestellt werden.

Wenn du über Sprout-Guthaben verfügst, bewahre `wallet.dat`, den Sprout-Ausgabeschlüssel und jeden ausgabefähigen Checkpoint auf, den eine ältere Version von Argos erstellt hat. ZIP 2003 vernichtet keine Sprout-Guthaben. Eine künftige Wiederherstellungsmethode bleibt möglich, ist derzeit aber nicht geplant.

## Zurückgeholte Gelder und der Ironwood-Pool

Seit dem Upgrade Ironwood (NU6.3), das am 28. Juli 2026 aktiviert wurde, können aus dem Orchard-Pool nur noch Gelder ausgegeben werden. Es können keine neuen Werte hineingelangen, und vorhandene Werte verlassen ihn über die Schleuse in Ironwood.

Wenn sich deine zurückgeholten Gelder in Orchard befinden, verschiebe sie mit dem **integrierten Migrationsablauf einer aktuellen Wallet** nach Ironwood. Nach NU6.3 dient Orchard nur noch zum Auszahlen.

Zkool 6.37.0 ist mit Stand vom 12. November 2026 aktuell und unterstützt Ironwood. Verwende Version 6.35.0 oder höher: Frühere Builds kennen die Mainnet-Aktivierungshöhe von NU7 nicht (Block 3.543.405) und erstellen daher Transaktionen nach den Regeln vor NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Das Migrationsdesign ist auf Privatsphäre ausgerichtet, entspricht aber nicht automatisch der Konformität mit ZIP 318. Andere aktuelle Wallets verwenden möglicherweise eine gestaffelte Migration nach dem Muster von ZIP 318. Halte dich an den aktuellen Migrationsbildschirm und die Versionshinweise der installierten Wallet, statt manuell einen Betrag oder Zeitplan festzulegen.

Bei einer gestaffelten Migration können mehrere Transaktionen anfallen, sodass die Gesamtgebühr höher sein kann als bei einer Überweisung in einem Schritt.

> **Migrationsbeträge sind öffentlich.** Wenn Werte die Schleuse passieren, sind Betrag und Blockhöhe auf der Blockchain sichtbar, auch wenn Sender und Empfänger abgeschirmt bleiben. Wenn Privatsphäre wichtig ist, nutze die integrierte private/gestaffelte Migrationsrichtlinie der Wallet sowie gegebenenfalls Privatsphäre auf Netzwerkebene wie Tor oder eine andere vertrauenswürdige Datenschutzebene. Netzwerkprivatsphäre kann deine IP-Verbindung verbergen, nicht aber den öffentlich sichtbaren Betrag, der die Schleuse passiert.

## Tiefgehende Wiederherstellung mit ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) ist ein **laufendes** Zingo Labs-Wiederherstellungsprojekt, das sich derzeit auf Zecwallet Lite-Wallet-Dateien und die Migration von Wallet-Formaten konzentriert. Die README verweist Nutzer, die Gelder wiederherstellen möchten, derzeit auf die Exportoption **Zingolib**, während die umfassendere ZeWIF-Unterstützung noch entwickelt wird.

Betrachte es als fortgeschrittenes Werkzeug für Sonderfälle und nicht als standardmäßigen Wiederherstellungsweg. Bei gewöhnlichen Zecwallet Lite-Seeds, Wallet-Dateien, zcashd `wallet.dat` und unterstützten eigenständigen Ausgabeschlüsseln solltest du zuerst Argos ausprobieren. Überprüfe alles, was du mit ZExCavator wiederhergestellt hast, in einer gepflegten Wallet, bevor du dich darauf verlässt.

## Professionelle Wiederherstellung ohne Seed

Wenn Seed oder Schlüssel verloren sind, kann keine selbst gehostete Wiederherstellung beginnen. Manche wenden sich in dieser Lage an ein professionelles Wiederherstellungsunternehmen, etwa bei vergessenen Passwörtern, Hardwareausfällen oder unlesbaren Datenträgern.

Das ist nicht dasselbe, wie einen Seed wiederherzustellen, den du noch hast. Gib niemandem einen funktionierenden Seed, der anbietet, ihn für dich wiederherzustellen. Betrug mit solchen Diensten ist weit verbreitet.

[Unciphered](https://unciphered.com) ist ein Unternehmen, das diese Arbeit intern erledigt und unter anderem in Wired vorgestellt wurde. Es bietet allgemeine Wiederherstellungsdienste für Kryptowährungen an, kein speziell für Zcash entwickeltes Werkzeug, und berechnet die Arbeit. ZecHub empfiehlt kein Wiederherstellungsunternehmen. Wenn du diesen Weg einschlägst, überprüfe die offizielle Domain selbst und gehe davon aus, dass jeder, der dich zuerst per Direktnachricht kontaktiert, ein Betrüger ist.

Wenn du noch einen funktionierenden Seed oder Ausgabeschlüssel hast, beginne stattdessen mit einem selbst gehosteten Wiederherstellungsweg wie Zkool oder Argos auf deinem eigenen Rechner.

## YWallet wird nicht mehr gepflegt

YWallet war lange das auf dieser Seite empfohlene Wiederherstellungswerkzeug, und viele ältere Anleitungen verweisen noch immer darauf.

Der Entwickler erklärt inzwischen, dass YWallet Zcash seit dem Update Ironwood nicht mehr unterstützt und Zcash-Nutzern den gepflegten Nachfolger **Zkool** empfiehlt. Bewahre alte YWallet-Seed- und Schlüsselmaterialien auf, beginne aber keine neue Zcash-Migration in YWallet.

Wenn du bereits Wiederherstellungsmaterial für Zcash aus YWallet hast, stelle es in Zkool über den oben beschriebenen unterstützten Seed-/Schlüsselweg wieder her.

## Verwandte Seiten

- [Wallets](/using-zcash/wallets) – welche Wallets gepflegt werden und wie bereit sie für Ironwood sind, einschließlich Argos
- [Ironwood](/zcash-tech/ironwood) – was das Upgrade geändert hat und warum Gelder migriert werden
- [Memos](/using-zcash/memos) – wie verschlüsselte Memos funktionieren
- [Viewing Keys](/zcash-tech/viewing-keys) – Nur-Lese-Zugriff ohne Ausgabeberechtigung
- [Lightwallet-Knoten](/zcash-tech/lightwallet-nodes) – öffentliche lightwalletd Endpunkte, die Argos verwenden kann
- [Argos Benutzerhandbuch](https://argos.sovright.com/guide.html) – offizielle Anleitung von Sovright
- [Naomi Brockwell zu Wiederherstellungstools](https://x.com/naomibrockwell/status/2079146521405333526) – Argos Anleitung und ein Hinweis zur professionellen Wiederherstellung
