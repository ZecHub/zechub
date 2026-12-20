<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Security.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Post-Quanten-Sicherheit in Zcash

## Kurzfassung

- Quantencomputer stellen ein Risiko für die Zukunft dar, da sie einige der heute von Blockchains verwendeten Public-Key-Kryptografieverfahren brechen könnten.
- „Post-Quanten“ bezeichnet Kryptografie, die auf gewöhnlichen Computern läuft, aber so ausgelegt ist, dass sie Angriffen künftiger Quantencomputer standhält.
- Zcash ist heute noch nicht vollständig post-quanten-sicher.
- Shielded Zcash verringert die Menge öffentlich verfügbarer Transaktionsdaten, die künftige Angreifer untersuchen können. Shielded-Nutzung ist jedoch nicht dasselbe wie vollständige Quantenresistenz.
- Zcash bereitet sich mit Forschung, ZIPs und Upgrade-Vorschlägen vor, etwa ZIP 2005, Project Tachyon, dem kurzfristigen Signaturvorschlag **Bonsai** für den transparenten Pool und dem längerfristigen Projekt **Epoch** für shielded Post-Quanten-Kryptografie.
- Eine sichere Post-Quanten-Migration muss gleichzeitig Gelder, Privatsphäre, Wallets, Börsen und Konsensregeln schützen.

Was Ironwood geändert hat und den datierten Status der einzelnen Maßnahmen findest du unter [Ist Zcash Post-Quanten-sicher?](/zcash-tech/is-zcash-post-quantum).

## Was ist Quantencomputing?

Ein gewöhnlicher Computer speichert Informationen als Bits. Jedes Bit ist entweder `0` oder `1`.

Ein Quantencomputer verwendet Quantenbits, sogenannte Qubits. Spezielle Algorithmen können Qubits nutzen, um manche mathematischen Probleme viel schneller zu lösen als gewöhnliche Computer.

Das bedeutet nicht, dass ein Quantencomputer bei allem schneller ist. Das Risiko ist spezifisch: Manche Kryptografie beruht auf mathematischen Problemen, die für gewöhnliche Computer sehr schwierig, für einen ausreichend leistungsfähigen Quantencomputer aber viel leichter zu lösen sind.

Für Blockchains ist Public-Key-Kryptografie das wichtigste Beispiel. Öffentliche Schlüssel und Signaturen dienen als Nachweis, dass ein Nutzer Coins ausgeben darf.

## Warum Blockchains davon betroffen sind

Blockchains verwenden Kryptografie für verschiedene Aufgaben:

| Kryptografisches Werkzeug | Aufgabe | Auswirkungen von Quantencomputern |
| --- | --- | --- |
| Digitale Signaturen | Beweisen, dass der Eigentümer eine Ausgabe autorisiert hat | Hohes Risiko für gängige elliptische-Kurven-Systeme |
| Hashfunktionen | Erstellen Adressen, Commitments, Merkle-Bäume und Herausforderungen | Geringeres Risiko, aber Sicherheitsmargen sind wichtig |
| Zero-Knowledge-Beweise | Beweisen, dass shielded Transaktionen gültig sind, ohne Details offenzulegen | Abhängig vom Beweissystem und seinen Annahmen |
| Schlüsselaustausch | Hilft Wallets, Notizdaten für Empfänger zu verschlüsseln | Muss unter einem Quanten-Bedrohungsmodell sorgfältig geprüft werden |

Ein ausreichend leistungsfähiger Quantencomputer könnte viele heute verwendete Signaturverfahren gefährden, darunter elliptische-Kurven-Signaturen. Das ist wichtig, weil eine Signatur dem Netzwerk zeigt, dass eine Transaktion mit dem richtigen Schlüssel autorisiert wurde.

Bei Hashfunktionen ist es anders. Grovers Algorithmus kann die Brute-Force-Suche beschleunigen, bricht Hashfunktionen aber nicht auf dieselbe direkte Weise. Größere Sicherheitsmargen können helfen.

## Was ist Post-Quanten-Kryptografie?

Post-Quanten-Kryptografie ist so konzipiert, dass sie sowohl gegen gewöhnliche als auch gegen künftige Quantencomputer sicher bleibt.

Das bedeutet nicht, dass die Kryptografie einen Quantencomputer verwendet. Vielmehr beruht das System auf anderen schwierigen mathematischen Problemen.

2024 veröffentlichte NIST die ersten endgültigen Post-Quanten-Standards:

- **ML-KEM** für den Schlüsselaustausch
- **ML-DSA** für digitale Signaturen
- **SLH-DSA** für hashbasierte digitale Signaturen

Diese Standards sind ein wichtiger Meilenstein. Eine Blockchain kann jedoch nicht einfach über Nacht einen Algorithmus durch einen anderen ersetzen. Konsensregeln, Wallets, Hardware-Wallets, Transaktionsgrößen, Gebühren und Privatsphäre müssen alle berücksichtigt werden.

## Wie sich das Quantenrisiko On-Chain zeigt

Eine einfache Möglichkeit, das Risiko zu verstehen:

1. Ein Nutzer erstellt ein Schlüsselpaar.
2. Der öffentliche Schlüssel oder Signaturdaten können On-Chain erscheinen.
3. Ein künftiger Quantenangreifer kann möglicherweise diese öffentlichen Daten verwenden, um den privaten Schlüssel herauszufinden.
4. Werden die Gelder weiterhin von diesem Schlüssel kontrolliert, könnten sie gefährdet sein.

Transparente Blockchains legen konstruktionsbedingt viele Informationen offen. Adressen, Beträge und Transaktionsverknüpfungen sind öffentlich. Auch Informationen zu öffentlichen Schlüsseln können sichtbar werden, wenn Coins ausgegeben werden.

Das ist ein Grund, warum die Wiederverwendung von Adressen schädlich ist. Sie liefert Beobachtern heute mehr Daten, die sie miteinander verknüpfen können, und künftigen Angreifern mehr historisches Material zur Analyse.

## Was ist an Zcash anders?

Zcash unterstützt sowohl transparente als auch shielded Transaktionen.

Transparentes Zcash ähnelt der öffentlichen Blockchain-Nutzung bei Bitcoin. Adressen, Beträge und Transaktionsbeziehungen sind sichtbar.

Shielded Zcash funktioniert anders. Shielded Transaktionen verwenden Zero-Knowledge-Beweise, damit das Netzwerk die Regelkonformität einer Transaktion überprüfen kann, ohne Absender, Empfänger oder Betrag offenzulegen.

Das verschafft Zcash einen wichtigen Privatsphäre-Vorteil:

- Weniger Transaktionsdaten werden für alle sichtbar veröffentlicht.
- Nutzer vermeiden ein öffentliches Zahlungsdiagramm, wenn sie shielded bleiben.
- Künftige Beobachter haben weniger öffentliche Finanzhistorie zu analysieren.
- Eine selektive Offenlegung kann über Viewing Keys erfolgen statt über standardmäßig öffentliche Aufzeichnungen.

Shielded Zcash ist aber nicht automatisch post-quanten-sicher. Shielded-Pools beruhen weiterhin auf kryptografischen Annahmen. Ausgabeberechtigungen, Notiz-Commitments, Nullifier, Beweissysteme, Verschlüsselung und Wallet-Schlüssel müssen alle sorgfältig geprüft werden.

Kurz gesagt:

> Shielded-Nutzung verringert die öffentliche Offenlegung, aber Zcash braucht weiterhin gezielte Post-Quanten-Upgrades.

## Zcash: Risikokarte

| Bereich | Erklärung für Einsteiger | Post-Quanten-Bedenken |
| --- | --- | --- |
| Transparente Adressen | Öffentliche Adressen und öffentliches Transaktionsdiagramm | Ähnliche Risiken wie bei anderen transparenten Blockchains |
| Ausgabeberechtigung | Der Nachweis, dass ein Nutzer ausgeben darf | Signaturverfahren müssen möglicherweise ersetzt oder migriert werden |
| Shielded-Notizen | Private Wertaufzeichnungen in Shielded-Pools | Für einige Komponenten könnten neue Annahmen oder Wiederherstellungswerkzeuge nötig sein |
| zk-SNARKs | Beweise, dass shielded Transaktionen gültig sind | Die Annahmen des Beweissystems müssen geprüft werden |
| Wallet-Scanning | Wie Wallets empfangene Notizen finden und entschlüsseln | Schlüsselaustausch und Notizverschlüsselung müssen geprüft werden |
| Migration | Verschieben von Geldern zu sichererer Kryptografie | Muss sowohl den Verlust von Geldern als auch Datenlecks zur Privatsphäre verhindern |

## Wie sich Zcash vorbereitet

### Zcash hat einen Netzwerk-Upgrade-Prozess

Zcash hat seine Kryptografie bereits früher geändert. Sapling hat shielded Transaktionen einfacher nutzbar gemacht. NU5 führte Orchard, Unified Addresses und Halo 2 ein.

Das ist wichtig, denn die Post-Quanten-Bereitschaft lässt sich nicht mit einer einzelnen Softwareänderung erreichen. Sie erfordert koordinierte Netzwerk-Upgrades, Wallet-Änderungen, Audits und Zeit für die Migration der Nutzer.

Frühere Zcash-Upgrades zeigen, dass das Ökosystem Erfahrung mit dem Wechsel von älterer Kryptografie zu neueren Designs hat.

### Halo und Orchard verringerten die Abhängigkeit von älteren Annahmen

Halo 2 wird von Orchard, dem modernen Shielded-Pool von Zcash, verwendet. Eine wichtige Verbesserung ist, dass Halo die Notwendigkeit eines Trusted Setups für das Beweissystem Orchard beseitigte.

Das ist nicht dasselbe wie Post-Quanten-Sicherheit. Es ist trotzdem relevant, denn es zeigt, dass Zcash wichtige kryptografische Bausteine ersetzen kann, wenn bessere Designs verfügbar sind.

### ZIP 2005 konzentriert sich auf Quanten-Wiederherstellbarkeit

ZIP 2005 trägt den Titel „Orchard Quanten-Wiederherstellbarkeit“. Es schlägt Änderungen vor, die Orchard-Nutzern helfen sollen, Gelder wiederherzustellen oder zu migrieren, falls Quantenangriffe auf ältere Annahmen praktisch durchführbar werden.

Wiederherstellbarkeit ist nicht dasselbe wie vollständige Post-Quanten-Sicherheit. Sie ist enger gefasst, aber dennoch nützlich:

- Vollständige Post-Quanten-Sicherheit soll verhindern, dass Quantenangriffe funktionieren.
- Wiederherstellbarkeit bietet ehrlichen Nutzern einen besseren Weg, falls ältere Kryptografie unsicher wird.

Für Einsteiger lässt sich das als Notausgang verstehen. Er ersetzt nicht das ganze Gebäude, hilft den Menschen aber, den alten Raum sicher zu verlassen, falls das alte Schloss schwach wird.

Ironwood (NU6.3) brachte quantenwiederherstellbare Notizen als Übergangslösung auf den Markt. Dadurch erhalten die Inhaber der meisten shielded ZEC einen Wiederherstellungsweg, falls die Annahmen zu elliptischen Kurven unsicher werden, während längerfristige Post-Quanten-Designs entwickelt werden.

### Bonsai: NEAR-Termin-Post-Quanten-Signaturen für den transparenten Pool

Anfang Dezember 2026 stellte Zakura (das Full-Node-Projekt Zcash, entwickelt von Project Tachyon und Valar Group) **Bonsai** vor, ein vorgeschlagenes Post-Quanten-Signaturverfahren speziell für den transparenten Pool von Zcash.

Bonsai ist eine Variante der Familie hashbasierter Signaturen SPHINCS mit 160 Bit Sicherheit (technische Kennung ZPQ-SHA2-160). Das Verfahren orientiert sich an den Ideen des NIST-Standards SLH-DSA (FIPS 205), verwendet aber für den Blockchain-Einsatz abgestimmte Parameter. Zu den wichtigsten Eigenschaften gehören:

- Größe des öffentlichen Schlüssels: 40 Byte
- Signaturgröße: 7.812 Byte (etwa halb so groß wie manche vergleichbaren standardisierten Parametersätze)
- Praktische Signaturerstellung auf Hardware-Wallets und Mobilgeräten
- Zwei Profile: ein reguläres Profil für den Alltag und Hardware-Wallets (mit ungefähr Millionen Signaturen pro Schlüssel) sowie ein Profil für hohes Volumen bei Börsen, Mining-Pools und ähnlichen Diensten

Zakura erklärte, Bonsai innerhalb weniger Wochen an Zcash ausliefern zu wollen. Am Tag der Ankündigung wurde berichtet, dass sich Ingenieure und Kryptografen im gesamten Ökosystem weitgehend einig waren, im Dezember 2026 ein Verfahren im Stil von SPHINCS wie Bonsai einzuführen.

**Wichtige Statushinweise**: Bonsai ist derzeit ein Forschungsvorschlag. Anfang Dezember 2026 gab es dafür noch keinen formellen Sicherheitsnachweis, keine unabhängige externe Prüfung, kein ZIP und keine Aktivierungshöhe. Auch nach der Einführung müssten Inhaber transparenter Coins ihre Gelder selbst auf neue, mit Bonsai gesicherte Adressen verschieben. Das Upgrade schützt bestehende transparente Coins nicht automatisch.

Bonsai behandelt das Risiko für den transparenten Pool (Signaturen auf Basis elliptischer Kurven) in einem vergleichsweise kurzen Zeitrahmen. Shielded Transaktionen deckt es nicht ab.

### Epoch: Längerfristige Post-Quanten-Kryptografie für shielded Zcash

Im Oktober 2026 kündigte Shielded Labs **Epoch** an, ein eigenes Forschungs- und Entwicklungsprojekt für produktionsreife, hochsichere Post-Quanten-Kryptografie für Zcash.

Epoch soll Zcash gegen Quantencomputing, immer leistungsfähigere KI, versierte Hacker und feindlich gesinnte Regierungen zukunftssicher machen. Bis Ende 2027 soll eine produktionsreife kryptografische Implementierung entstehen, die für Vertraulichkeit und Korrektheit mindestens 128 Bit Sicherheit bietet, auf möglichst wenigen und gut verstandenen Annahmen beruht und formale Verifikation umfasst. Das Projekt soll andere Arbeiten ergänzen (darunter Project Tachyon) und die Unsicherheit über den Zeitrahmen für Quantencomputer für die Gelder und Privatsphäre der Zcash-Nutzer weitgehend bedeutungslos machen.

Das Kryptografie-Team von Epoch besteht aus Ulrich Haböck (Chef-Kryptograf), Luke Edwards und Suyash Bagad.

### Project Tachyon zielt auf umfassendere Protokollverbesserungen

Project Tachyon ist ein vorgeschlagenes Zcash-Upgrade mit Schwerpunkt auf Skalierung, Synchronisierung und Zustandswachstum. Laut der öffentlichen Website soll der Vorschlag Transaktionen verkleinern, das Zustandswachstum der Validatoren verringern und als Nebeneffekt vollständige Post-Quanten-Privatsphäre erreichen.

Da Tachyon ein Vorschlag ist, hängt es vor der Aktivierung weiterhin von Entwicklungsarbeit, Prüfung und Zustimmung der Community ab. Es ist am besten als Teil der aktiven Forschung und Upgrade-Planung von Zcash zu verstehen, nicht als Funktion, die Nutzer heute bereits haben.

### Forschung und Standards entwickeln sich weiter

Auch in der Kryptografiewelt geht es voran. Die Post-Quanten-Standards von NIST geben Entwicklern bessere Bausteine für Signaturen und den Schlüsselaustausch. Forschende im Bereich Zero Knowledge untersuchen weiterhin Beweissysteme, die auch unter Quantenannahmen Bestand haben.

Zcash kann von dieser Arbeit profitieren, muss sie aber an eine Blockchain anpassen, die die Privatsphäre schützt.

## Mögliche Ansätze für künftige Upgrades

### Post-Quanten-Ausgabeberechtigung

Zcash benötigt möglicherweise irgendwann eine Ausgabeberechtigung, die nicht auf quantenverwundbaren Signaturverfahren beruht.

Dazu könnten Post-Quanten-Signaturen, hybride Signaturen oder ein anderes Design eingesetzt werden. Ein hybrides Design verwendet während einer Übergangszeit sowohl klassische als auch Post-Quanten-Prüfungen, damit das System nicht von nur einer Annahme abhängt.

Die Herausforderung liegt bei Größe und Kosten. Post-Quanten-Signaturen können größer sein als heutige Signaturen. Das wirkt sich auf Transaktionsgröße, Bandbreite, Gebühren, mobile Wallets und Hardware-Wallets aus.

Bonsai ist ein konkretes kurzfristiges Beispiel für diesen Ansatz im transparenten Pool: ein hashbasiertes Signaturverfahren, das für die praktische Signaturerstellung auf Hardware-Wallets und angemessene Signaturgrößen On-Chain entwickelt wurde.

### Neue Adress- und Schlüsselformate

Neue Kryptografie erfordert häufig neue Schlüssel und Adressen. Nutzer brauchen einen klaren Migrationspfad von alten zu sichereren Formaten.

Die Migration sollte in Wallets einfach sein. Die meisten Nutzer sollten nicht jedes kryptografische Detail verstehen müssen, um sicher zu bleiben.

### Migration unter Wahrung der Privatsphäre

Die Migration ist für Zcash besonders heikel. Wenn viele Nutzer Gelder nach erkennbaren Mustern von alten in neue Pools verschieben, könnte die Migration selbst Informationen preisgeben.

Ein guter Migrationsplan muss Folgendes schützen:

- Nutzergelder
- Privatsphäre der Nutzer
- Wallet-Kompatibilität
- Unterstützung durch Börsen
- Unterstützung für Hardware-Wallets
- Sicherheit des Netzwerkkonsenses

### Prüfung von Post-Quanten-Beweissystemen

Signaturen zu ersetzen reicht nicht aus. Das Shielded-Design von Zcash beruht auch auf Zero-Knowledge-Beweisen und Commitments.

Künftige Arbeiten müssen möglicherweise Folgendes überprüfen oder ersetzen:

- zk-SNARK-Annahmen
- Polynomiale Commitments
- Herausforderungshashes von Fiat-Shamir
- Notiz-Commitments
- Erstellung von Nullifiern
- Merkle-Baumannahmen
- Notizverschlüsselung und Verhalten von Viewing Keys

Manche Komponenten lassen sich möglicherweise mit angepassten Parametern weiterverwenden. Andere benötigen womöglich neue Designs. Projekte wie Epoch befassen sich mit diesen längerfristigen Herausforderungen für Shielded-Systeme.

## Beispiele für Einsteiger

### Beispiel 1: Das alte Schloss

Stell dir einen Tresor mit einem Schloss vor, das heute sicher ist. Ein künftig erfundenes Werkzeug könnte dieses alte Schloss schnell öffnen.

Post-Quanten-Kryptografie ist, als würde man das Schloss durch ein Design ersetzen, das dieses neue Werkzeug voraussichtlich nicht knacken kann.

Bei einer Blockchain ist das schwierig, denn jede Wallet, jeder Knoten, jede Börse und jedes Hardware-Gerät muss das neue Design verstehen.

### Beispiel 2: Der öffentliche Belegkasten

Öffentliche Blockchain-Daten sind, als würden alle Belege für immer in einen öffentlichen Kasten gelegt. Auch wenn heute niemand alle Muster erkennen kann, könnten künftige Werkzeuge mehr daraus lernen.

Shielded Zcash versucht, diese Belege gar nicht erst zu veröffentlichen. Das hilft der langfristigen Privatsphäre, aber das Schloss, das das Shielded-System schützt, muss dennoch mit Blick auf eine Quanten-Zukunft geprüft werden.

### Beispiel 3: Der Fluchtplan

Wiederherstellbarkeit ist, als würde man einen Fluchtweg planen, bevor es brennt. Man hofft, ihn nicht zu brauchen, aber es ist viel sicherer, ihn frühzeitig zu entwerfen als während eines Notfalls.

ZIP 2005 entspricht dieser Idee für Orchard-Notizen.

## Was Nutzer heute tun können

Nutzer müssen nicht in Panik geraten. Große öffentliche Quantencomputer, die eingesetzte Blockchain-Kryptografie brechen können, gibt es heute nicht.

Gute Gewohnheiten helfen trotzdem:

- Wenn möglich, shielded Zcash verwenden.
- Adressen nicht wiederverwenden.
- Wallets aktuell halten.
- Die Ankündigungen zu Netzwerk-Upgrades von Zcash verfolgen.
- Auf ZIPs und Wallet-Empfehlungen zu Wiederherstellbarkeit oder Migration achten.
- Nicht davon ausgehen, dass transparente Aktivitäten privat sind.
- Gelder nicht aufgrund von Gerüchten verschieben; klare Empfehlungen von vertrauenswürdigen Zcash-Entwicklern und Wallet-Teams abwarten.

## Herausforderungen

Post-Quanten-Upgrades sind für jede Blockchain schwierig.

Zu den üblichen Herausforderungen gehören:

- Größere Schlüssel und Signaturen
- Größere Transaktionen
- Höhere Verifizierungskosten
- Höherer Bandbreitenverbrauch
- Neue Sicherheitsaudits
- Unterstützung für Hardware-Wallets
- Leistung mobiler Wallets
- Integration mit Börsen und Verwahrdiensten
- Datenlecks zur Privatsphäre während der Migration
- Zustimmung der Community zu Konsensänderungen

Bei Zcash ist es am schwierigsten, Coins nicht nur ausgebbar zu halten. Die Herausforderung besteht darin, Coins ausgebbar zu halten und zugleich die Privatsphäre zu bewahren, die Zcash auszeichnet.

## Zusammenfassung

Quantencomputer könnten irgendwann einige der von Blockchains verwendeten kryptografischen Verfahren gefährden. Post-Quanten-Kryptografie ist die langfristige Antwort, muss aber sorgfältig eingeführt werden.

Zcash ist heute noch nicht vollständig post-quanten-sicher. Zcash hat jedoch nützliche Stärken: Shielded Transaktionen verringern die öffentliche Offenlegung, das Netzwerk blickt auf eine Geschichte kryptografischer Upgrades zurück, und aktuelle Forschung sowie Vorschläge – darunter ZIP 2005 / die Wiederherstellbarkeit von Ironwood, der Signaturvorschlag für den transparenten Pool Bonsai, Project Tachyon und das Projekt Epoch – richten sich bereits gegen künftige Quantenrisiken.

Für Einsteiger ist die wichtigste Idee einfach: Privatsphäre heute verringert die künftige Offenlegung von Daten, und sorgfältige Upgrades können Zcash dabei helfen, stärkere Sicherheit im Quantenzeitalter zu erreichen, ohne die Benutzerfreundlichkeit zu opfern.

## Verwandte Seiten

- [Ist Zcash Post-Quanten-sicher?](/zcash-tech/is-zcash-post-quantum) - Was Ironwood geändert hat, was weiterhin offengelegt wird und eine datierte Statustabelle
- [Shielded-Pools](/using-zcash/shielded-pools) - Wie shielded Transaktionen von Zcash Transaktionsdetails schützen
- [Halo](/zcash-tech/halo) - Das Beweissystem von Zcash ohne Trusted Setup
- [ZKP und zk-SNARKs](/zcash-tech/zk-snarks) - Wie Zero-Knowledge-Beweise in Zcash funktionieren
- [Viewing Keys](/zcash-tech/viewing-keys) - Wie selektive Offenlegung bei shielded Zcash funktioniert
- [Zcash Shielded Assets](/zcash-tech/zcash-shielded-assets) - Künftige shielded Assets und Unterstützung für private Assets

## Quellen

- [NIST: Erste endgültige Post-Quanten-Verschlüsselungsstandards](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)
- [NIST-Post-Quanten-Kryptografie-Projekt](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [ZIP 2005: Orchard Quanten-Wiederherstellbarkeit](https://zips.z.cash/zip-2005)
- [Project Tachyon](https://tachyon.z.cash/)
- [Bonsai (Vorschlag Zakura)](https://bonsai.zakura.com/)
- [Epoch: Zukunftssichere Kryptografie für Zcash (Shielded Labs)](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/)
- [Zcash-Protokollspezifikation](https://zips.z.cash/protocol/protocol.pdf)
- [Halo 2 – Buch](https://zcash.github.io/halo2/)
