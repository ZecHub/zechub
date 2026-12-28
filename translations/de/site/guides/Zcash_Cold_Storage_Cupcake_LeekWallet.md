# Zcash Cold Storage mit Cupcake und LeekWallet

## Kurzfassung

- Verwende ein dediziertes Offline-Telefon mit Cupcake und ein zweites Gerät mit Cake Wallet für eine reine QR-Einrichtung.
- Richte LeekWallet Zcash als Testnet-Projekt ein. Die Begleit-App Android wird per USB oder Bluetooth gekoppelt und bietet experimentelles Signieren per QR.
- Sichere die Wiederherstellungswörter offline und übe eine Wiederherstellung, bevor du dich auf eine der beiden Einrichtungen verlässt.

Cold Storage verwahrt die Schlüssel, mit denen du deine ZEC ausgeben kannst, auf einem separaten Gerät. Eine Online-Wallet prüft deinen Kontostand und bereitet Transaktionen vor. Du prüfst jede Ausgabe auf dem Signiergerät und genehmigst sie dort, bevor die Online-Wallet sie übertragen kann.

| Signiergerät | Online-Begleit-App | Welche Einrichtung verwenden |
| --- | --- | --- |
| Cupcake auf einem dedizierten Android-Telefon oder iPhone | Cake Wallet auf Android, iPhone oder iPad | Eine reine QR-Einrichtung mit einem Ersatztelefon. Erfordert Cupcake 1.2.0 und Cake Wallet 6.5.4 oder neuer. [Unterstützte Versionen](https://docs.cakewallet.com/cupcake/zcash) |
| LeekWallet Zcash auf einem ESP32-S3-CAM-Board | Der LeekWallet Zcash-Android-Fork des Projekts | Ein experimenteller Build zum Lernen und für das Testnet. Die dokumentierte Einrichtung koppelt die Geräte zunächst per USB oder Bluetooth, bevor das Signieren per QR ausprobiert wird. |

Die Begleit-App erhält einen View Key, damit sie deine Transaktionen finden und Empfangsadressen erzeugen kann. Jede Person, die diesen Schlüssel erhält, kann Einblick in die Aktivitäten deiner Wallet bekommen. Teile für Zahlungen eine Empfangsadresse. Halte den Kopplungs-QR-Code und den View Key geheim. [Zcash vereinheitlichte View Keys](https://zips.z.cash/zip-0316)

## Cupcake einrichten

### Wallet auf dem Offline-Telefon erstellen

1. Installiere Cupcake von der offiziellen Website auf einem dedizierten Telefon mit funktionierender Kamera und einem unterstützten Betriebssystem. Installiere Cake Wallet auf einem anderen Gerät. Sobald Cupcake installiert ist, entferne die SIM-Karte des Signiergeräts, sofern vorhanden, aktiviere den Flugmodus und vergewissere dich, dass WLAN und Bluetooth ausgeschaltet sind. Lass das Telefon von nun an offline. [Cupcake-Downloads](https://cupcakewallet.com/) · [Cake Wallet-Versionen](https://github.com/cake-tech/cake_wallet/releases)
2. Wähle in Cupcake **Zcash (ZEC)** und dann **Neue Wallet erstellen**. Lege eine PIN oder ein Passwort fest und schreibe die angezeigten 12 Wiederherstellungswörter in der richtigen Reihenfolge auf. Führe die Sicherungsprüfung der App durch. Bewahre die Wörter offline an einem sicheren Ort auf. Ein Foto, eine Notiz in der Cloud oder eine Kopie in einem Chat speichert deine Ausgabeschlüssel auf einem Online-System. [Cupcake-Einrichtung](https://docs.cakewallet.com/cupcake/getting-started)
3. Lass die Seed-Passphrase deaktiviert, sofern du keinen Plan hast, sie zu sichern und wiederherzustellen. Wenn du sie aktivierst, brauchst du für die Wiederherstellung neben den Wörtern auch genau dieselbe Passphrase, einschließlich Groß- und Kleinschreibung. Mit der Geräte-PIN entsperrst du die App. Notiere zusammen mit den Wiederherstellungsinformationen das ungefähre Erstellungsdatum, damit du später ein sinnvolles Scan-Datum festlegen kannst. [Cupcake Zcash-Optionen](https://docs.cakewallet.com/cupcake/zcash)

### Cake Wallet verknüpfen und ZEC empfangen

1. Öffne im Menü von Cupcake **Mit Cake Wallet verknüpfen**. Öffne auf dem Online-Gerät **Wallets → Wallet wiederherstellen → Cupcake App** und scanne den Kopplungs-QR-Code direkt vom Offline-Telefon. Dadurch wird der View Key importiert. Gib Wiederherstellungswörter nur auf dem Offline-Signiergerät ein. [Cupcake Kopplungsschritte](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
2. Lege das Wiederherstellungsdatum auf einige Tage vor der Wallet-Erstellung. Wenn du eine bestehende Wallet auf Cupcake wiederhergestellt hast, wähle ein Datum vor ihrer ersten Transaktion. Ein zu spät gewähltes Datum kann dazu führen, dass ältere Guthaben übersprungen werden. Wenn du die Höhe auf null belässt, dauert es deutlich länger. Lass Cake Wallet synchronisieren. [Cupcake Scan-Datum](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
3. Öffne **Empfangen** im verknüpften Cupcake-Konto auf Cake Wallet. Verwende **Shielded** für einen Sender, der Ironwood unterstützt. Verwende **Unified**, wenn der Sender die kompatible Shielded-Option benötigt, und vergewissere dich, dass dessen Wallet dorthin senden kann. **Public** ist eine transparente Adresse. Vergleiche vor dem Senden die vollständige Zieladresse in der Sender-App mit der Adresse des verknüpften Kontos. Beginne mit einer kleinen Einzahlung, deren Verlust du dir für einen Test leisten kannst, und warte auf die Bestätigung. [Cupcake Adresstypen](https://docs.cakewallet.com/cupcake/zcash#receive-zec)

### Einen Testbetrag senden

1. Sobald Cake Wallet die Synchronisierung abgeschlossen hat, bereite eine kleine Überweisung an eine Adresse vor, die du kontrollierst. Prüfe die Adresse, den Betrag und die Netzwerkgebühr. Nach der Sendebestätigung auf Cake Wallet wird ein animierter QR-Code angezeigt, den Cupcake scannen kann.
2. Lies mit dem Scanner von Cupcake die gesamte Animation ein. Vergleiche auf dem Bestätigungsbildschirm von Cupcake die Zieladresse mit der Adresse, an die du senden wolltest. Prüfe Betrag und Gebühr vor dem Signieren. Brich ab, wenn etwas abweicht.
3. Wähle in Cake Wallet **QR-Code scannen**, um die signierte Animation von Cupcake einzulesen. Cake Wallet überträgt die Transaktion nach Abschluss des Scanvorgangs. Prüfe die Bestätigung in Cake Wallet und vergewissere dich, dass das Guthaben in der empfangenden Wallet angekommen ist. [Cupcake Anleitung zum Senden](https://docs.cakewallet.com/cupcake/zcash#send-zec)

Wenn du an einer öffentlichen Adresse empfängst, zeigt Cake Wallet dieses Guthaben separat an. Öffne den Hinweis zu nicht abgeschirmtem Guthaben und starte den Shielding-Vorgang. Prüfe die Selbstüberweisung und die Gebühr auf Cupcake, signiere sie und scanne anschließend die Antwort in Cake Wallet ein. Warte auf die Bestätigung, bevor du Guthaben vom abgeschirmten Kontostand ausgibst. [Cupcake Anleitung zum Shielding](https://docs.cakewallet.com/cupcake/zcash#shield-zec-that-arrives-at-a-public-address)

## Ein LeekWallet für das Testnet bauen

LeekWallet ist ein DIY-Signiergerät ohne unabhängiges Audit. Die Firmware `v0.1.0` lässt Flash-Verschlüsselung und Secure Boot deaktiviert. Wer physischen Zugriff auf das Board hat, kann auf dessen Flash-Speicher zugreifen; in diesem Szenario bietet die PIN nur begrenzten Schutz. Verwende einen neuen Test-Seed und bewahre keine Ersparnisse auf diesem Build auf. Die Begleit-App-Builds vom Oktober sind älter als das Netzwerk-Upgrade NU7. Prüfe die Kompatibilitätshinweise auf eine aktualisierte Begleit-App, bevor du eine On-Chain-Transaktion ausprobierst. Wenn du nur die Begleit-App vom Oktober hast, beginne mit dem Simulator. [Projektstatus](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#status) · [NU7 Kompatibilitätshinweise](https://github.com/0xOucan/leekwallet-zcash/blob/zecathon/docs/zcash/MAINNET.md#nu7)

### Signiergerät zusammenbauen, überprüfen und initialisieren

1. Für den ursprünglichen OLED-Build verwende das CAM-Board ESP32-S3-N16R8 mit OV5640-Kamera und einem 1.5-Zoll-SH1107-128 × 128-I²C-OLED, einem EC11-Drehgeber und einer Abbrechen-Taste. Beachte die Pin-Tabelle für das genaue Board und versorge dessen Module mit 3.3 V. Trenne das Board von der Stromversorgung, bevor du die Verkabelung änderst. [OLED Verkabelung des Builds](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/firmware/docs/WIRING-S3CAM.md)
2. Überprüfe die Firmware für dieses Board und Display. Prüfe die Signatur in der Liste der Release-Prüfsummen und vergleiche anschließend deinen Download mit dem signierten Hash. Verbinde das unbeschriebene Board per USB und befolge die Anweisungen des Projekts zum Flashen. Das Provisioning-Image löscht gespeicherte Wallets. Vergewissere dich bei einem bereits verwendeten Board, dass deine Wiederherstellung gesichert ist, und befolge die Update-Anweisungen für genau dieses Board. [Anleitung zur Release-Verifizierung](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#verifying-a-download) · [Provisioning- und Update-Images](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#what-a-release-contains)
3. Trenne das Board nach dem Flashen vom Computer. Verwende beim Einsatz von QR eine eigenständige Stromquelle. Wähle auf dem Board **Neue Wallet**, erzeuge einen neuen Seed und notiere ihn offline. Lege eine PIN fest, wenn du die Wallet auf dem Gerät speicherst. Verwende während dieser Übung durchgehend das Testnet auf dem Board und in der Begleit-App. [Firmware-Übersicht](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#what-works)

### Testnet-Begleit-App koppeln und eine Überweisung prüfen

1. Verwende die 64-Bit-App Android **LeekWallet Zcash (Testnet)** aus dem ZODL-Fork des Projekts. Die Vorabversion `3.17.0-leek.2` behebt ein Kopplungsproblem in `leek.1`. Überprüfe die App anhand der signierten Release-Informationen der Begleit-App. [Android-Versionen](https://github.com/0xOucan/leekwallet-zcash-android/releases) · [Anleitung zur App-Verifizierung](https://github.com/0xOucan/leekwallet-zcash-android/blob/v3.17.0-leek.2/LEEKWALLET-RELEASE.md)
2. Füge **LeekWallet** in der Begleit-App als Hardware-Wallet hinzu. Verwende für die Einrichtung ein USB-On-The-Go-Kabel oder Bluetooth, prüfe, ob die sechs Ziffern auf beiden Bildschirmen übereinstimmen, und bestätige dann auf dem Board. Die Begleit-App importiert ein Nur-Lese-Konto samt Startblockhöhe für den Scan. [Android Kopplungsanleitung](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#using-it-with-the-board)
3. Wähle auf dem Empfangsbildschirm der verknüpften Wallet **Auf Gerät verifizieren**, während die Verbindung besteht, und vergleiche die auf dem Board angezeigte Adresse mit der auf dem Telefon. Für einen Test mit einem netzwerkkompatiblen Build verwendest du Testnet-Coins (TAZ). Warte, bis die Begleit-App die Synchronisierung abgeschlossen hat. [LeekWallet Empfangsverifizierung](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)
4. Trenne für experimentelles Signieren per QR die USB-Datenverbindung und lass Bluetooth ausgeschaltet. Bereite im verknüpften LeekWallet-Konto eine Testüberweisung vor und wähle auf dem Signierbildschirm QR aus. Halte das Telefon ruhig, damit die Kamera des Boards die animierte, unsignierte Transaktion einlesen kann. Prüfe jede Ausgabe auf dem Board, bevor du sie bestätigst. Scanne den zurückgesendeten QR-Code des Boards mit dem Telefon. Die Begleit-App wendet die Signaturen an, erstellt den Transaktionsnachweis und überträgt die Transaktion. Prüfe die empfangende Testnet-Wallet, bevor du eine weitere Überweisung ausprobierst. [LeekWallet Signiervorgang](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#how-it-works) · [Android QR-Unterstützung](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)

Wenn die verfügbaren Versionen keine Überweisungen im Testnet ermöglichen, kannst du den Ablauf mit dem simulierten Board des Projekts und dessen öffentlichen Testschlüsseln erkunden. Gib echte Wiederherstellungswörter niemals in Simulatoren, Begleit-Apps oder Browser ein. [LeekWallet Simulator](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon/firmware/sim)

## Wiederherstellung prüfen, bevor du dich auf Cold Storage verlässt

Notiere, welches Signiergerät und Netzwerk du verwendet hast, das Erstellungsdatum der Wallet oder die Blockhöhe und das Konto, falls das Signiergerät mehrere verwendet. Übe auf einem zusätzlichen Offline-Signiergerät die Wiederherstellung anhand der Wörter und der optionalen Passphrase. Vergewissere dich, dass dasselbe Konto wiederhergestellt wird, bevor du mehr Guthaben darauf überträgst. Wenn du nur das Online-Gerät verlierst, kannst du die Begleit-App erneut erstellen, indem du sie wieder mit dem Signiergerät koppelst und den Scan ab dem ursprünglichen Wallet-Datum erneut durchführst. Lösche nicht das einzige funktionierende Signiergerät, um die Wiederherstellung zu testen.

*Die Vorgehensweisen in diesem Leitfaden basieren auf Release-Hinweisen, Projektdokumentation und der Prüfung des Quellcodes.*

## Verwandte Seiten

- [Zcash Wallets](/using-zcash/wallets)
- [Abgeschirmtes Cold Signing](/zcash-tech/shielded-cold-signing)
