<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) ist ein kryptografisches Softwarepaket, das sichere Kommunikation über unsichere Kanäle ermöglicht. PGP verwendet eine Kombination aus Verschlüsselung und digitalen Signaturen, damit nur der vorgesehene Empfänger eine Nachricht lesen kann und der Absender tatsächlich derjenige ist, für den er sich ausgibt.

> **Kenne die Grenzen.** PGP verschlüsselt den Nachrichtentext und alle Anhänge. Es verbirgt nicht, wer wem schreibt, oder die Betreffzeile, und bietet keine Forward Secrecy: Wer später an deinen privaten Schlüssel gelangt, kann alte, auf einem Datenträger gespeicherte Nachrichten lesen. Für Live-Chats siehe [Sichere Messenger](/privacy-tools/secure-messengers).

## Tools

| Tool | Plattform | Hinweise |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | Die kostenlose Open-Source-Referenzimplementierung. Unter Windows ist sie in [Gpg4win](https://www.gpg4win.org/) enthalten, unter macOS in [GPG Suite](https://gpgtools.org/). |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | OpenPGP Unterstützung ist seit Version 78 integriert, zusätzliche Software ist daher nicht erforderlich. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Kostenlose Open-Source-Browsererweiterung, die PGP zu Webmail-Diensten wie Gmail hinzufügt. |

Weitere Optionen sind unter [openpgp.org/software](https://www.openpgp.org/software/) aufgeführt.

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## Schlüssel generieren

PGP verwendet ein Schlüsselpaar: einen **öffentlichen Schlüssel**, den du weitergibst, und einen **privaten Schlüssel**, den du geheim hältst.

<PointList>

<PointItem n="1" title="PGP-Software öffnen">

Verwende eines der oben genannten Tools.

</PointItem>

<PointItem n="2" title="Neuen Schlüssel erstellen">

Klicke auf **Generate Key** und gib deinen Namen und deine E-Mail-Adresse ein.

</PointItem>

<PointItem n="3" title="Schlüsseltyp auswählen">

Übernimm den modernen Standard (Curve25519), falls deine Software ihn anbietet. Wenn du RSA wählst, verwende mindestens 3072 Bit; 4096 Bit sind üblich. Ein längerer Schlüssel ist stärker, aber nur bis zu einem gewissen Punkt.

</PointItem>

<PointItem n="4" title="Mit einer Passphrase schützen">

Klicke auf **Generate**. Die Passphrase, die du festlegst, verschlüsselt deinen privaten Schlüssel auf dem Datenträger. Wähle daher eine lange, einzigartige Passphrase.

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## PGP für E-Mails verwenden

Um jemandem zu schreiben, brauchst du dessen **öffentlichen Schlüssel**. Dein PGP-Tool verwendet ihn, um die Nachricht zu verschlüsseln. Das Ergebnis ist für alle unlesbar, die nicht über den **privaten Schlüssel** des Empfängers verfügen. Der Empfänger entschlüsselt die Nachricht mit seinem eigenen privaten Schlüssel.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### E-Mail verschlüsseln

1. Öffne deine PGP-Software und die E-Mail, die du verschlüsseln möchtest.
2. Wähle den öffentlichen Schlüssel des Empfängers aus.
3. Klicke auf **Encrypt**.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### E-Mail entschlüsseln

1. Öffne deine PGP-Software und die verschlüsselte E-Mail.
2. Klicke auf **Decrypt**.
3. Gib deine Passphrase ein. Dein privater Schlüssel bleibt in deinem Schlüsselbund; du fügst ihn nirgendwo ein.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## Bewährte Vorgehensweisen

- **Bewahre deinen privaten Schlüssel sicher auf.** Er ist der wichtigste Teil des Schlüsselpaars. Wer ihn erhält, kann alle Nachrichten lesen, die mit deinem öffentlichen Schlüssel verschlüsselt wurden.
- **Schütze ihn mit einer starken Passphrase.** Sie verhindert, dass jemand, der deine Schlüsseldatei kopiert, sie verwenden kann.
- **Teile deinen öffentlichen Schlüssel mit Personen, denen du vertraust**, direkt oder über einen PGP-Schlüsselserver, und überprüfe seinen Fingerabdruck mit dem Eigentümer über einen anderen Kanal, bevor du dich darauf verlässt.
- **Erstelle beim Anlegen des Schlüssels ein Widerrufszertifikat** und bewahre es offline auf, damit du den Schlüssel außer Kraft setzen kannst, falls er verloren geht oder gestohlen wird.
- **Halte deine Software auf dem neuesten Stand.** Updates beheben Fehler und Sicherheitsprobleme.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## Wo PGP in Zcash zum Einsatz kommt

PGP wird auch verwendet, um einige Zcash-Softwareveröffentlichungen zu signieren. Die [Anleitung zur Überprüfung](/guides/verifying-zcash-releases) zeigt, wie du eine GPG-Signatur überprüfst, bevor du einen Download ausführst.
