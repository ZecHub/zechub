<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Bonsai.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Bonsai, einfach erklärt

## Kurz gesagt

- **Bonsai** ist ein neues Signaturverfahren, das für **transparente** Adressen von Zcash vorgeschlagen wurde, also für die öffentliche Seite von Zcash, die wie Bitcoin funktioniert.
- Es basiert ausschließlich auf SHA-2-Hashfunktionen. Forschern ist keine Quantenmethode bekannt, mit der sich eine gute Hashfunktion schnell knacken lässt.
- Auf einem Ledger Nano S Plus dauert das Signieren etwa 24 Sekunden; jede Signatur ist 7,812 Byte groß.
- Das Team von Zakura veröffentlichte es am 3. Dezember 2026 mit dem Ziel, es innerhalb weniger Wochen bereitzustellen. Ein Aktivierungsdatum steht noch nicht fest.
- Für Shielded ZEC gibt es einen eigenen Plan: Der Ironwood-Pool erzeugt Notes, die in ein künftiges Post-Quanten-Protokoll übertragen werden können.

---

![Infographic: on the left, a padlock and a quantum computer show that spending from a transparent address reveals the public key; in the center, a bonsai tree built from hash nodes reads "One-Way Hash Blender, built on SHA-2 hashes"; on the right, Bonsai signatures are 7,812 bytes against 16,224 for SLH-DSA SHA2-192s, sign in about 24 seconds against about 11 minutes on a Ledger Nano S Plus, and allow 2.9 million signatures per key, or 462 million for high-volume users; the bottom strip says Bonsai covers transparent t-addresses, shielded ZEC follows the Ironwood path, and the status is proposed on December 3, 2026 by Zakura with no activation date yet](/content-images/bonsai-explained.webp)

## Für wen ist das gedacht?

- Neulinge, die in den Nachrichten „quantenresistentes Zcash“ gesehen haben und eine kurze Erklärung möchten
- Alle, die ZEC auf transparenten Adressen oder in einer Hardware-Wallet aufbewahren
- Autoren und Moderatoren, die eine Seite zum Verlinken brauchen

<br/>

## Ein Schloss mit sichtbarem Schlüsselloch

Jede Kryptozahlung enthält eine digitale Signatur. Sie beweist, dass der Eigentümer der Coins die Zahlung genehmigt hat.

Eine transparente Zcash-Adresse speichert einen Hash deines öffentlichen Schlüssels. Der öffentliche Schlüssel selbst bleibt verborgen, bis du von der Adresse ausgibst. In diesem Moment wird er für alle sichtbar in der Blockchain veröffentlicht.

Transparente Signaturen verwenden heute elliptische Kurvenmathematik. Ein gewöhnlicher Computer würde unvorstellbar lange brauchen, um ausgehend von einem öffentlichen Schlüssel rückwärts den privaten Schlüssel zu berechnen. Ein großer Quantencomputer könnte das mit einem Verfahren namens Shors Algorithmus viel schneller schaffen. Eine solche Maschine gibt es heute nicht. Sollte jemals eine auftauchen, wären Adressen, deren öffentlicher Schlüssel bereits offengelegt wurde, das erste Ziel.

<br/>

## Ein Mixer mit Einbahnstraße

Bonsai verwendet eine Hashfunktion als einzigen Baustein. Ein Hash funktioniert wie ein Mixer. Obst kommt hinein und eine Sekunde später kommt ein Smoothie heraus. Niemand kann den Smoothie wieder in dasselbe Obst zurückverwandeln.

Hashbasierte Signaturen sind eine gut erforschte Idee. Im August 2024 hat NIST, die US-amerikanische Normungsbehörde, ein Verfahren namens SLH-DSA (FIPS 205) zugelassen. Es gehört zu einer Designfamilie namens SPHINCS, zu der auch Bonsai gehört. Eine Bonsai-Signatur besteht aus mehreren kleinen Bäumen aus Hashes – daher der Name.

<br/>

## Kleiner Baum, starke Wurzeln

Auf einer Hardware-Wallet sind die standardmäßigen SLH-DSA-Einstellungen entweder langsam oder ressourcenintensiv. Zakura hat die Parameter für den Einsatz in der Blockchain abgestimmt: ein Sicherheitsniveau von 160 Bit, das jahrzehntelang sicher bleibt, kleine Signaturen, ein auch auf einer Hardware-Wallet praktikables Signieren und kostengünstige Prüfungen für jeden Knoten.

| | Bonsai | SLH-DSA SHA2-192s |
|---|---|---|
| Signaturgröße | 7,812 Byte | 16,224 Byte |
| Signieren auf einem Ledger Nano S Plus (9 Versuche von 10) | etwa 24 Sekunden | fast 11 Minuten |
| Prüfaufwand für Knoten | 4-mal geringer | Referenzwert |

### Zwei Profile, ein Format

- Regular ist für Smartphones und Hardware-Wallets gedacht. Ein Schlüssel bewältigt etwa 2.9 Millionen Signaturen.
- High-volume ist für Börsen, Mining-Pools und andere stark ausgelastete Server gedacht. Ein Schlüssel bewältigt etwa 462 Millionen Signaturen, und ein Server signiert in etwa 0.14 Sekunden.

Beide Profile erzeugen dieselbe Signatur mit 7,812 Byte. Zu jedem Schlüssel gehört ein Signaturbudget, und jede Signatur innerhalb dieses Budgets behält das volle Sicherheitsniveau von 160 Bit. Für eine Person sind 2.9 Millionen Signaturen mehr als genug für ein ganzes Leben an Zahlungen.

<br/>

## Was ist mit Shielded ZEC?

Bonsai gilt nur für transparente Adressen. Shielded ZEC folgt einem separaten Weg.

Das Upgrade [Ironwood](/zcash-tech/ironwood) wurde am 28. Juli 2026 aktiviert. Neue Mittel im Ironwood-Pool werden als quantenrückgewinnbare Notes erzeugt. Falls das aktuelle elliptische-Kurven-Protokoll jemals abgeschaltet werden muss, können diese Notes in ein künftiges Post-Quanten-Protokoll übertragen werden.

<br/>

## Warum jetzt?

Bonsai wurde einen Tag veröffentlicht, nachdem die US-amerikanische National Security Agency zu einem schnelleren Übergang zur Post-Quanten-Kryptografie aufgerufen hatte. Zakura plant, es innerhalb weniger Wochen bereitzustellen, damit Nutzer transparenter Adressen lange vor der Entstehung eines großen Quantencomputers eine quantensichere Option erhalten.

<br/>

## Häufige Irrtümer

- **„Bonsai macht ganz Zcash postquantensicher.“** Es gilt für transparente Adressen. Für Shielded ZEC gibt es über Ironwood einen eigenen Plan.
- **„Quantencomputer können heute ZEC stehlen.“** Eine Maschine, die das kann, gibt es noch nicht. Bonsai ist eine Vorsichtsmaßnahme.
- **„Bonsai ist bereits live.“** Es wurde am 3. Dezember 2026 vorgeschlagen. Achte auf ein Aktivierungsdatum und Unterstützung durch Wallets.
- **„Das ist das Bonsai-Paper von Commonware.“** Ein 2026-Forschungspapier namens „Bonsai: Scalable Private Payments“ trägt denselben Namen und beschreibt ein anderes System.
- **„Ein Signaturbudget bedeutet schwache Schlüssel.“** Das Budget ist Teil des Designs. Jede Signatur innerhalb des Budgets behält ein Sicherheitsniveau von 160 Bit.

<br/>

## So setzt du es um

1. Bewahre langfristige Ersparnisse [shielded](/using-zcash/shielded-pools) auf. Neue Mittel im Ironwood-Pool verwenden bereits das quantenrückgewinnbare Format.
2. Wenn du transparente Adressen verwendest, wähle eine Wallet, die dein Wechselgeld nach jeder Ausgabe an eine neue Adresse sendet. Bei einer Adresse, von der noch nie etwas ausgegeben wurde, bleibt der öffentliche Schlüssel verborgen.
3. Wenn Bonsai aktiviert wird, aktualisiere deine Wallet und die Firmware deiner Hardware-Wallet und befolge die Upgrade-Schritte deiner Wallet.

<br/>

## Ressourcen

- [Zakura: Bonsai, eine quantenresistente Signatur für Zcash transparent](https://bonsai.zakura.com/)
- [CoinDesk: Zcash Entwickler bereiten das quantenresistente Bonsai-Upgrade vor (Dez. 2026)](https://www.coindesk.com/tech/2026/12/03/zcash-developers-line-up-quantum-resistant-upgrades-as-nsa-urges-faster-shift)
- [Crypto Briefing: Zcash Entwickler stellen Bonsai vor (Dez. 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)
- [Ironwood-Buch: Quantenwiederherstellbarkeit](https://zcash.github.io/ironwood/concepts/quantum-recoverability.html)
- [NIST FIPS 205: Standard für zustandslose, hashbasierte digitale Signaturen (Aug. 2024)](https://csrc.nist.gov/pubs/fips/205/final)

<br/>

## Verwandte Seiten

- [Post-Quanten-Sicherheit in Zcash](/zcash-tech/post-quantum-security)
- [Ist Zcash postquantensicher?](/zcash-tech/is-zcash-post-quantum)
- [Ironwood](/zcash-tech/ironwood)
- [Zakura-Knoten](/zcash-tech/zakura-node)
- [Projekt Tachyon](/zcash-tech/project-tachyon)
- [Shielded-Pools](/using-zcash/shielded-pools)
