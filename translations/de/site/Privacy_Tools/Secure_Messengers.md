[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Sichere Messenger

## Kurzfassung

* Ende-zu-Ende-Verschlüsselung (E2EE) bedeutet, dass nur Absender und Empfänger eine Nachricht lesen können. Der App-Anbieter kann sie nicht lesen.
* E2EE schützt die Privatsphäre, sichert Daten bei der Übertragung und im Ruhezustand und gibt Nutzern die Kontrolle über ihre eigenen Informationen.
* Diese Seite behandelt Zcash verschlüsselte Memos, Signal, BisonRelay und Session. Sie alle verbergen unterschiedlich viele Metadaten.
* Signal und iMessage haben einen postquantenresistenten Schlüsselaustausch ergänzt, um sich gegen „Jetzt sammeln, später entschlüsseln“-Angriffe zu schützen.
* Ein Zcash Memo wird in einer abgeschirmten Zahlung übertragen: bis zu 512 Byte pro abgeschirmtem Output, zugestellt, sobald die Transaktion bestätigt wurde und das Wallet des Empfängers synchronisiert ist.

## Grundlegende Erklärung

### Ende-zu-Ende-Verschlüsselung

Bei sicheren Messengern dient die Ende-zu-Ende-Verschlüsselung als Sicherheitsmethode, die eine Unterhaltung schützt. Während Nachrichten von einem Gerät zum anderen übertragen werden, kann niemand – auch nicht die Kommunikations-App, über die du die Nachricht sendest, oder Dritte – geeignete Nachrichten lesen. Außerdem setzen viele wegweisende und bekannte Messaging-Dienste wie Facebook, WhatsApp und Zoom bereits Ende-zu-Ende-Verschlüsselung ein.

### Warum ist E2EE notwendig?

Ende-zu-Ende-Verschlüsselung bietet große Vorteile in Situationen, in denen Datensicherheit notwendig ist, unter anderem in der Finanz-, Kommunikations- und Gesundheitsbranche. Sie ermöglicht es Organisationen, Datenschutz- und Sicherheitsvorschriften sowie Gesetze nahtlos einzuhalten.

**Datenschutz**: Bei der Ende-zu-Ende-Verschlüsselung kann nur der vorgesehene Empfänger einer Nachricht oder von Daten darauf zugreifen und sie entschlüsseln. Das bedeutet, dass selbst der Messaging-Dienstleister, etwa Facebook und WhatsApp, den Inhalt nicht lesen kann. Dieses hohe Maß an Datenschutz ist für Nutzer und Organisationen wichtig, die verhindern möchten, dass sensible Informationen offengelegt werden. Dazu können Finanztransaktionen, geschäftliche Kommunikation oder private Chats gehören, die vor unbefugtem Zugriff geschützt werden müssen.

**Datensicherheit**: Diese leistungsstarke Technologie schützt Daten vor möglichen Sicherheitsverletzungen, sowohl während der Übertragung als auch im Ruhezustand.
Während Daten über Server oder das Internet übertragen werden, sind sie vielen Faktoren ausgesetzt, die sie anfällig für das Abfangen durch Unbefugte, etwa Hacker, machen. Mit Ende-zu-Ende-Verschlüsselung können übertragene Daten zwar abgefangen werden, bleiben aber unlesbar, solange Absender oder Empfänger nicht über den Entschlüsselungsschlüssel verfügen. Dadurch lässt sich das Ausmaß von Datenschutzverletzungen potenziell verringern und zugleich die Kommunikation von Einzelpersonen und Organisationen schützen.

**Vertrauen und Kontrolle durch Nutzer**: Dank Ende-zu-Ende-Verschlüsselung können Einzelpersonen und Organisationen unbesorgt kommunizieren, weil sie wissen, dass ihre Nachrichten, Dateien und andere sensible Informationen vor unbefugtem Zugriff geschützt sind. Die Technologie hilft außerdem, Einzelpersonen und Organisationen vor staatlicher Einflussnahme und Überwachung zu schützen.

### Postquantenresistenter Schutz

Ein ausreichend leistungsfähiger Quantencomputer könnte den Schlüsselaustausch knacken, den die meisten Messenger heute verwenden. Angreifer können verschlüsselte Nachrichten jetzt speichern und auf diesen Tag warten. Dieses Risiko wird als „Jetzt sammeln, später entschlüsseln“ bezeichnet.

Messenger-Teams ergänzen die klassischen Verfahren um Postquanten-Kryptografie. Signal führte den [PQXDH](https://signal.org/blog/pqxdh/)-Handshake in 2023 ein. Im Oktober 2025 kam das [Sparse Post Quantum Ratchet (SPQR)](https://signal.org/blog/spqr/) hinzu, das parallel zum bestehenden Double Ratchet läuft. Gemeinsam bilden sie das Triple Ratchet. So bleibt eine Nachricht geschützt, selbst wenn eine der beiden Ebenen geknackt wird. Apple ergänzte [PQ3](https://security.apple.com/blog/imessage-pq3/) in iOS 17.4 für iMessage.

Zcash Memos stehen vor derselben Frage. Verschlüsselte Shielded Notes sind öffentlich auf der Blockchain. Wer auch die Empfangsadresse kennt, könnte sie jetzt speichern und später versuchen, sie zu entschlüsseln. [Ist Zcash postquantenresistent?](/zcash-tech/is-zcash-post-quantum) erklärt, was heute geschützt ist und woran noch gearbeitet wird.

### Einige beliebte sichere Messenger

**Zcash Verschlüsselte Memos**

Zcash Wallets, die Shielded Memos unterstützen, ermöglichen es Nutzern, verschlüsselte Nachrichten an abgeschirmte Zahlungen anzuhängen. Jedes abgeschirmte Output hat ein eigenes Memo-Feld mit 512 Byte; für die gesamte Transaktion gilt also nicht ein einziges Limit von 512 Byte. Unter [Memos](/using-zcash/memos) findest du das Textformat und Informationen zur Wallet-Unterstützung. Transaktionsgebühren werden in ZEC bezahlt, und [ZIP 317](https://zips.z.cash/zip-0317) legt eine übliche Gebühr fest, die von der Komplexität der Transaktion abhängt. Die Kosten in US-Dollar ändern sich zudem mit dem Wechselkurs von ZEC. Eine Gebühr von weniger als 1 US-Cent ist daher nicht garantiert. Prüfe vor dem Senden die Gebührenangabe des Wallets. Die Zustellung einer Nachricht hängt von der Verbreitung der Transaktion, den Bestätigungsregeln und der Synchronisierung des Empfänger-Wallets ab; es handelt sich nicht um einen sofortigen Chat.

Probiere es aus: https://z.cash/wallets 

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

**Signal-App**

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

Der private Messenger Signal ist eine sichere Messaging-App mit einem Höchstmaß an Datenschutz. Die Signal-App ist kostenlos und einfach zu bedienen; Nutzer benötigen keine Vorkenntnisse. Ihre Ende-zu-Ende-Verschlüsselung sorgt dafür, dass deine Kommunikation vollständig privat bleibt. Wer private Nachrichten sicher versenden möchte, sollte den Signal-Messenger in Betracht ziehen, denn er verringert sowohl deine Cybersicherheitsrisiken als auch deinen digitalen Fußabdruck erheblich.

Probiere es aus: [https://signal.org/download/](https://signal.org/download/)

**BisonRelay**

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

Die App Bison Relay kam 2022 auf den Markt. Bison Relay setzt nicht voraus, dass Nutzer Konten haben – unglaublich! Hier wird jede gesendete und empfangene Nachricht einzeln über das Decred Lightning Network bezahlt. Die App soll Konten vollständig überflüssig machen und zugleich Metadaten minimieren. Außerdem hat Bison Relay der üblichen Art der Zensur ein Ende gesetzt.

Probiere es aus: [https://bisonrelay.org/download](https://bisonrelay.org/download)

**Session-App**

![Session App](/content-images/logo-black-9e799f2b06.webp)

Falls du noch nicht weißt, was die Session-App ist, keine Sorge! Hier ein kurzer Überblick: Session ist einer der Ende-zu-Ende-verschlüsselten Messenger im Wettbewerb. Die App wurde so entwickelt, dass sensible Metadaten minimiert werden. Sie richtet sich an Menschen, die absolute Privatsphäre und Freiheit von jeder Form der Überwachung wünschen. Mit der Session-App können Nutzer ohne Telefonnummer oder E-Mail-Adresse ein Konto erstellen und bleiben dadurch vollständig anonym. Nutzer können über das Netzwerk sicher und spurlos Nachrichten versenden – es gibt also nichts, was offengelegt werden könnte.

Probiere es aus: [https://getsession.org](https://getsession.org)

### Zusammenfassung

Ende-zu-Ende-Verschlüsselung ist wichtig, weil sie den Schutz der Privatsphäre stärkt, die Datensicherheit grundlegend verbessert und Nutzern die volle Kontrolle über ihre eigenen Informationen gibt, während diese über Netzwerke und Geräte übertragen werden. So begegnet sie wichtigen Herausforderungen des digitalen Zeitalters.

## Bildlicher Vergleich

Ein gewöhnlicher Messenger funktioniert wie eine Postkarte. Jedes Postamt auf dem Weg kann sie lesen. Ein Ende-zu-Ende-verschlüsselter Messenger funktioniert wie eine verschlossene Box, für die nur der Empfänger den Schlüssel hat. Das Postamt transportiert die Box, kann sie aber nicht öffnen.

Postquantenresistenter Schutz fügt ein zweites Schloss eines neuen Typs hinzu. Um die Box zu öffnen, muss ein Dieb beide Schlösser knacken.

Ein Zcash Memo ist eine Notiz in der verschlossenen Box einer abgeschirmten Zahlung.

## Häufige Fehler

- **E2EE mit vollständiger Anonymität gleichsetzen.** E2EE verbirgt den Inhalt einer Nachricht. Je nach App können Metadaten wie Gesprächspartner und Zeitpunkt sichtbar bleiben. Session und BisonRelay wurden entwickelt, um diese zu reduzieren.
- **Zcash Memos als Sofort-Chat verwenden.** Ein Memo kommt an, nachdem die Transaktion verbreitet und bestätigt wurde und das Empfänger-Wallet synchronisiert ist.
- **Von einem Memo pro Transaktion ausgehen.** Jedes abgeschirmte Output hat ein eigenes Memo-Feld mit 512 Byte.
- **Ein Memo bei einer transparenten Zahlung erwarten.** Memos werden mit abgeschirmten Outputs übertragen. Sende an eine abgeschirmte oder einheitliche Adresse.
- **„Postquantenresistent“ mit „fertig“ gleichsetzen.** Signals Postquanten-Ebenen schützen Nachrichtenschlüssel. Zcash verschlüsselte Shielded-Daten auf der Blockchain sind noch nicht postquantenresistent. Siehe [Ist Zcash postquantenresistent?](/zcash-tech/is-zcash-post-quantum).

## Verwandte Seiten

- [Memos](/using-zcash/memos): Textformat und Wallet-Unterstützung für Zcash Memos.
- [Ist Zcash postquantenresistent?](/zcash-tech/is-zcash-post-quantum): wovor Zcash heute bei Quantenangriffen schützt.
- [Postquanten-Sicherheit](/zcash-tech/post-quantum-security): wie das Quantenrisiko entsteht und wie Zcash sich darauf vorbereitet.
- [PGP-Verschlüsselung](/privacy-tools/pgp-encryption): verschlüsselte E-Mails mit deinen eigenen Schlüsseln.
- [Tor und I2P](/privacy-tools/tor-and-i2p): verbergen deine IP-Adresse und Netzwerkmetadaten.
- [Webbrowser](/privacy-tools/web-browsers): datenschutzorientierte Browser und postquantenresistentes HTTPS.
