<a href="https://github.com/zechub/zechub/edit/main/site/guides/Keystone_Zashi.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Keystone Zodl (ehemals Zashi) Benutzerhandbuch

> Bewahre deine abgeschirmten ZEC in Cold Storage auf: Verbinde eine Keystone Hardware-Wallet mit der Zodl-App (ehemals Zashi, im Februar 2026 umbenannt) und signiere Transaktionen per QR-Code.

## Kurzfassung

* Keystone 3 Pro (oder Keystone 3) mit der Cypherpunk-Firmware dient als Offline-Signer für Zodl, sodass abgeschirmte ZEC in Cold Storage bleiben können.
* Seit dem NU7-Upgrade (5. November 2026) benötigt die Keystone Firmware **3.2.2 oder höher**, um Zcash-Transaktionen zu signieren. Wenn du sie zuvor eingerichtet hast, aktualisiere das Gerät vor dem nächsten Senden.
* Bevor du beginnst: Akkuladung über 20 %, ein USB-Kabel (oder eine FAT32-MicroSD-Karte) für Firmware-Updates und die Zodl-App auf deinem Smartphone.
* Verifiziere das Gerät zuerst auf der Website von Keystone. So prüfst du, ob es während des Transports manipuliert wurde.
* Erstelle die Wallet auf der Keystone und notiere die 24 Wörter umfassende Seed-Phrase offline. Sie wird niemals in Zodl eingegeben.
* Verbinden: Tippe in Keystone auf „...“ > Software-Wallet verbinden > Zodl und tippe dann in Zodl auf Hardware-Wallet verbinden und scanne den QR-Code.
* Zodl erstellt jede Transaktion; du genehmigst und signierst sie auf dem Bildschirm der Keystone, indem du QR-Codes hin und her scannst.

## Grundlegende Erklärung

Eine Hardware-Wallet verwahrt deine Ausgabeschlüssel auf einem separaten Gerät, das niemals mit dem Internet verbunden ist. Keystone ist vollständig offline: Es kommuniziert mit deinem Smartphone ausschließlich über QR-Codes, nicht über Bluetooth oder USB.

Bei dieser Einrichtung übernimmt Zodl die Rolle der „Beobachter-Wallet“. Sie synchronisiert sich mit dem Zcash-Netzwerk, zeigt dein abgeschirmtes Guthaben an und bereitet Transaktionen vor. Die Keystone verwahrt die Seed-Phrase und signiert. Ein kompromittiertes Smartphone kann dein Guthaben sehen, aber ohne Genehmigung auf der Keystone keine Gelder bewegen.

Nach einem Netzwerk-Upgrade reicht es nicht, nur die Smartphone-App zu aktualisieren: Auch die Keystone muss für das jeweilige Upgrade signieren können. Nachdem NU7 am 5. November 2026 aktiviert wurde, berichteten Nutzer, dass ihre Keystone keine Zcash-Transaktionen mehr signieren konnte ([keystone3-firmware#2325](https://github.com/KeystoneHQ/keystone3-firmware/issues/2325)). Firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11. November 2026, Web3 und Cypherpunk) behob das Problem, indem sie den Zcash-Code des Geräts auf die Release-Bibliotheken von NU7 umstellte. Seit Version 3.1.4 (Oktober 2026) unterstützt die Cypherpunk-Firmware außerdem die Verifizierung abgeschirmter Adressen mit Zcash: Das Gerät prüft, ob eine Unified Address zur eigenen Wallet gehört.

Die folgenden Schritte behandeln die Vorbereitung des Geräts, seine Verifizierung, das Firmware-Update, die Erstellung der Wallet und die Verbindung mit Zodl.

## Überblick

Twitter-Leitfaden:  => [Zodl (ehemals Zashi) x Keystone-Hardware-Wallet-Integration Twitter-Leitfaden](https://x.com/zashi_app/status/1869793574880973144) 

Diese Integration ist ein wichtiger Schritt für die Benutzerfreundlichkeit von Zcash, da sie die Cold Storage von abgeschirmten ZEC ermöglicht. Die Zcash-Community hatte in der Vergangenheit Rückschläge mit anderen Hardware-Wallet-Plattformen erlebt, doch Keystone erwies sich als kooperativer Partner, der bereit war, Grenzen zu verschieben und gemeinsam mit der Electric Coin Company neue Wege zu gehen. Das Team von Keystone erhielt einen ZCG-Zuschuss, um seinen Teil der Arbeit voranzutreiben.

## Keystone-Tutorial zu X Zodl

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/ktYf7josJKM"
    title="Keystone X Zodl Tutorial"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

## Vorbereitung
[Bestelle deine Keystone 3 Pro oder Keystone 3](https://keyst.one) 

Akkuladestand: Stelle sicher, dass dein Keystone-Gerät einen Akkuladestand von über 20 % hat.

USB-Kabel oder SD-Karte:

- USB-Kabel für Firmware-Updates (im Lieferumfang enthalten).
- MicroSD-Karte (unter 1 TB) für Upgrades (separat erhältlich).

Zugriff auf die offizielle Keystone-Website zur Verifizierung und für Firmware-Updates.

Zodl-App auf deinem Mobilgerät eingerichtet.

## [Schritt-für-Schritt-Anleitung (Keystone Gerät)](https://keyst.one/get-started) 


**Sprache auswählen**

- **Geräteverifizierung (per QR-Code):** Die Geräteverifizierung ist entscheidend, um mögliche Manipulationen während des Transports zu erkennen, Angriffe auf die Lieferkette zu verhindern und die Sicherheit der installierten Firmware zu gewährleisten.
  - Rufe auf der Keystone-Website die Seite zur Geräteverifizierung auf.
  - Klicke auf der offiziellen Website auf „QR-Code scannen“.
  - Scanne mit der Kamera deines Keystone den auf der Website angezeigten QR-Code.
  - Auf dem Bildschirm deines Keystone wird ein Verifizierungscode angezeigt.
  - Gib diesen Code auf der Website ein, um die Verifizierung abzuschließen.

- **Firmware-Update:**
  - Für Zcash installiere Version 3.2.2 oder höher. Ältere Firmware kann seit NU7 keine Transaktionen mehr signieren (siehe oben).
  - Update per MicroSD-Karte
    - Stelle sicher, dass der Akku deiner Keystone-Wallet mindestens zu 20 % geladen ist.
    - Lege die SD-Karte in deinen Computer ein und formatiere sie als FAT32.
    - Lade die neueste Version der Cypherpunk-Firmware von der Seite für [Keystone-Firmware-Updates](https://keyst.one/firmware) herunter und speichere die Datei keystone3.bin im Stammverzeichnis deiner MicroSD-Karte.
    - Lege die SD-Karte mit der Firmware in deine Keystone-Wallet ein.
    - Öffne auf deiner Keystone-Wallet die Option „Upgrade“ und folge den Bildschirmanweisungen, um das Update zu starten.
  - **Update per USB-Kabel**
    - Wenn deine Firmware-Version älter als 1.0.4 ist, musst du zunächst per MicroSD-Karte aktualisieren, bevor du USB-Updates durchführen kannst.
    - Stelle sicher, dass der Akku deiner Keystone-Wallet mindestens zu 20 % geladen ist.
    - Tippe auf „Per USB“ und verbinde deine Keystone-Wallet mit dem USB-Kabel mit deinem Computer. Tippe auf [Genehmigen], um deiner Keystone-Wallet USB-Zugriff zu gewähren, da sie andernfalls möglicherweise nur geladen werden kann.
    - Öffne einen Webbrowser auf deinem Computer und rufe die Seite für [Keystone-Firmware-Updates](https://keyst.one/firmware) auf.
    - Klicke auf der Update-Seite auf „Update installieren“ und folge den Anweisungen, um die neueste Firmware zu installieren.
- **Wallet erstellen:**
    - Sicheres Passwort: Wähle eine starke PIN oder ein sicheres Passwort, um deine Wallet zu schützen.
    - Wallet benennen (optional): Du kannst deiner Wallet einen Namen geben, damit du sie leicht wiedererkennst, oder diesen Schritt überspringen.
    - Wähle „Neue Wallet erstellen“, wenn du zum ersten Mal eine Wallet einrichtest.
    - Dein Gerät generiert eine Seed-Phrase aus 24 Wörtern.
    - Schreibe diese Seed-Phrase auf und bewahre sie sicher auf.
    - Bestätige die Seed-Phrase, indem du die Wörter in der richtigen Reihenfolge überprüfst, wie sie auf dem Bildschirm angezeigt werden.
- **Zodl + Keystone-Wallet verbinden:**
    - Auf dem Keystone-Gerät: Tippe auf der Hauptseite auf …
    - Tippe auf „Software-Wallet verbinden“ und wähle Zodl. Der QR-Code zum Verbinden mit Zodl wird angezeigt.
    - In der Zodl-App: Tippe auf das Dropdown-Menü Zodl (oben links auf dem Bildschirm).
    - Tippe auf „Hardware-Wallet verbinden“.
    - Tippe auf „Bereit zum Scannen“.
    - Scanne den QR-Code, der auf dem Keystone-Gerät angezeigt wird.
    - In der Zodl-App: Bestätige das Keystone-Wallet-Konto, indem du auf das angezeigte Konto tippst.
    - Tippe unten auf dem Bildschirm auf „Verbinden“.


## Weitere Hilfe

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Jr6LqtD1W0s"
    title="Connect Keystone Hardware Wallet to Zodl"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/t_OHb1KqrRg"
    title="Sign an Outgoing Transaction with Keystone"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
