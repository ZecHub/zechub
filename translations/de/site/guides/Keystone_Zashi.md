<a href="https://github.com/zechub/zechub/edit/main/site/guides/Keystone_Zashi.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Keystone Zodl (ehemals Zashi) Benutzerhandbuch

> Bewahre geschützte ZEC in Cold Storage auf: Kombiniere eine Keystone Hardware-Wallet mit der Zodl App (ehemals Zashi, im Februar 2026 umbenannt) und signiere Transaktionen per QR-Code.

## Kurzfassung

* Keystone 3 Pro (oder Keystone 3) mit der Cypherpunk-Firmware funktioniert als Offline-Signer für Zodl, sodass geschützte ZEC im Cold Storage bleiben können.
* Seit dem NU7-Upgrade (5. November 2026) benötigt Keystone die Firmware **3.2.2 oder neuer**, um Zcash-Transaktionen zu signieren. Wenn du es davor eingerichtet hast, aktualisiere das Gerät vor deiner nächsten Überweisung.
* Vor dem Start: Akku-Ladestand über 20 %, das USB-Kabel (oder eine FAT32 MicroSD-Karte) für Firmware-Updates und die Zodl App auf deinem Smartphone.
* Überprüfe das Gerät zuerst auf der Website von Keystone. So stellst du sicher, dass es während des Transports nicht manipuliert wurde.
* Erstelle die Wallet auf dem Keystone und notiere die Seed-Phrase mit 24 Wörtern offline. Sie wird niemals in Zodl eingegeben.
* Verbinden: Tippe in Keystone auf „...“ > Software-Wallet verbinden > Zodl und tippe dann in Zodl auf Hardware-Wallet verbinden und scanne den QR-Code.
* Zodl erstellt jede Transaktion; du genehmigst und signierst sie auf dem Bildschirm des Keystone, indem du QR-Codes hin und her scannst.

## Grundlegende Erklärung

Eine Hardware-Wallet bewahrt deine Ausgabeschlüssel auf einem separaten Gerät auf, das nie mit dem Internet verbunden ist. Keystone ist offline: Die Kommunikation mit deinem Smartphone erfolgt ausschließlich über QR-Codes, nicht über Bluetooth oder USB.

In dieser Konfiguration übernimmt Zodl die Rolle der „Watch“-Wallet. Sie synchronisiert sich mit dem Zcash-Netzwerk, zeigt dein geschütztes Guthaben an und bereitet Transaktionen vor. Das Keystone verwahrt die Seed-Phrase und signiert. Ein kompromittiertes Smartphone kann dein Guthaben sehen, aber ohne Genehmigung auf dem Keystone keine Gelder bewegen.

Nach einem Netzwerk-Upgrade reicht es nicht aus, die Telefon-App zu aktualisieren: Die Keystone signiert ebenfalls für ein bestimmtes Upgrade. Nachdem NU7 am 5. November 2026 aktiviert wurde, berichteten Nutzer, dass ihre Keystone keine Zcash-Transaktionen mehr signieren konnte ([keystone3-firmware#2325](https://github.com/KeystoneHQ/keystone3-firmware/issues/2325)). Firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11. November 2026, Web3 und Cypherpunk) behob dies, indem der Zcash-Code des Geräts in die Release-Bibliotheken von NU7 verschoben wurde. Die Cypherpunk-Firmware unterstützt seit 3.1.4 (Oktober 2026) auch die Verifizierung von abgeschirmten Zcash-Adressen: Das Gerät prüft, ob eine einheitliche Adresse zu seiner eigenen Wallet gehört.

Die folgenden Schritte behandeln die Vorbereitung des Geräts, seine Überprüfung, das Firmware-Update, die Erstellung der Wallet und ihre Verbindung mit Zodl.

## Überblick

Twitter Guide:  => [Zodl (ehemals Zashi) x Keystone Hardware-Wallet-Integration Twitter Guide](https://x.com/zashi_app/status/1869793574880973144) 

Diese Integration ist eine bedeutende Weiterentwicklung für die Benutzerfreundlichkeit von Zcash, da sie Cold Storage für geschützte ZEC ermöglicht. Die Zcash-Community hatte in der Vergangenheit Rückschläge mit anderen Hardware-Wallet-Plattformen hinnehmen müssen. Doch Keystone erwies sich als kooperativer Partner, der bereit war, Grenzen zu verschieben und gemeinsam mit Electric Coin Company Neues zu entwickeln. Das Team von Keystone erhielt einen ZCG-Grant, um seinen Teil der Arbeit voranzutreiben.

## Keystone X Zodl Tutorial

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
[Bestelle und erhalte deine Keystone 3 Pro oder Keystone 3](https://keyst.one) 

Akkuladestand: Stelle sicher, dass der Akku deines Keystone-Geräts über 20 % geladen ist.

USB-Kabel oder SD-Karte:

- USB-Kabel für Firmware-Updates (im Lieferumfang enthalten).
- MicroSD-Karte (unter 1 TB) für Upgrades (separat erhältlich).

Zugriff auf die offizielle Keystone-Website zur Überprüfung und für Firmware-Updates.

Richte die Zodl App auf deinem Mobilgerät ein.

## [Schritt-für-Schritt-Anleitung (Keystone Gerät)](https://keyst.one/get-started) 


**Sprache auswählen**

- **Geräteüberprüfung (per QR-Code):** Die Geräteüberprüfung ist entscheidend, um mögliche Manipulationen während des Transports zu erkennen, Angriffe auf die Lieferkette zu verhindern und die Sicherheit der installierten Firmware zu gewährleisten.
  - Rufe die Seite zur Geräteüberprüfung auf der Keystone-Website auf.
  - Klicke auf der offiziellen Website auf „QR-Code scannen“.
  - Scanne mit der Kamera deines Keystone den auf der Website angezeigten QR-Code.
  - Auf dem Bildschirm deines Keystone wird ein Prüfcode angezeigt.
  - Gib diesen Code auf der Website ein, um die Überprüfung abzuschließen.

- **Firmware-Update:**
  - Installieren Sie für Zcash Version 3.2.2 oder höher. Ältere Firmware kann seit NU7 keine Transaktionen signieren (siehe oben).
  - Update über MicroSD-Karte
    - Stellen Sie sicher, dass Ihr Keystone Wallet mindestens zu 20 % aufgeladen ist.
    - Legen Sie die SD-Karte in Ihren Computer ein und formatieren Sie sie als FAT32.
    - Laden Sie die neueste Cypherpunk Firmware-Version von der [Keystone Firmware-Update-Seite](https://keyst.one/firmware) herunter und speichern Sie die Datei keystone3.bin im Stammverzeichnis Ihrer MicroSD-Karte.
    - Legen Sie die SD-Karte mit der Firmware in Ihr Keystone Wallet ein.
    - Rufen Sie auf Ihrem Keystone Wallet die Option „Upgrade“ auf und folgen Sie anschließend den Anweisungen auf dem Bildschirm, um den Updatevorgang zu starten.
  - **Update über USB-Kabel**
    - Wenn Ihre Firmware-Version niedriger als 1.0.4 ist, müssen Sie das erste Update über eine MicroSD-Karte durchführen, bevor Sie mit USB-Updates fortfahren können.
    - Stellen Sie sicher, dass Ihr Keystone Wallet mindestens zu 20 % aufgeladen ist.
    - Tippen Sie auf „via USB“ und verbinden Sie Ihr Keystone Wallet über das USB-Kabel mit Ihrem Computer. Tippen Sie auf [Approve], um Ihrem Keystone Wallet USB-Zugriff zu gewähren, da es andernfalls möglicherweise nur das Aufladen zulässt.
    - Öffnen Sie den Webbrowser Ihres Computers und rufen Sie die [Keystone Firmware-Update-Seite](https://keyst.one/firmware) auf.
    - Klicken Sie auf der Update-Seite auf die Schaltfläche „Install Update“ und folgen Sie den Anweisungen, um die neueste Firmware zu installieren.
- **Wallet erstellen:**
    - Sicheres Passwort: Wählen Sie eine starke PIN oder ein Passwort, um Ihr Wallet zu schützen.
    - Benennen Sie Ihr Wallet (optional): Geben Sie Ihrem Wallet optional einen Namen zur leichteren Identifizierung oder überspringen Sie diesen Schritt.
    - Wählen Sie „Create New Wallet“, wenn Sie zum ersten Mal ein Wallet einrichten.
    - Ihr Gerät erstellt eine Seed-Phrase mit 24 Wörtern.
    - Schreiben Sie diese Seed-Phrase auf und bewahren Sie sie sicher auf.
    - Bestätigen Sie die Seed-Phrase, indem Sie die Wörter in der auf dem Bildschirm angezeigten richtigen Reihenfolge überprüfen.
- **Zodl + Keystone Wallet verbinden:**
    - Auf dem Keystone Gerät: Tippen Sie auf der Hauptseite auf …
    - Tippen Sie auf „Connect Software Wallet“ und wählen Sie Zodl. Der QR-Code für die Verbindung mit Zodl wird angezeigt.
    - In der Zodl App: Tippen Sie auf das Zodl Dropdown-Menü (oben links auf dem Bildschirm).
    - Tippen Sie auf „Connect Hardware Wallet“.
    - Tippen Sie auf „Ready to Scan“.
    - Scannen Sie den auf dem Keystone Gerät angezeigten QR-Code.
    - In der Zodl App: Bestätigen Sie das Keystone Wallet-Konto, indem Sie auf das angezeigte Konto tippen.
    - Tippen Sie unten auf dem Bildschirm auf „Connect“.

## Weitere Hilfe

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Jr6LqtD1W0s"
    title="Keystone Hardware-Wallet mit Zodl verbinden"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/t_OHb1KqrRg"
    title="Ausgehende Transaktion mit Keystone signieren"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
