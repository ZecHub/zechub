# Shielded Cold Signing

> **Kernidee:** Eine Begleit-Wallet sieht, was sie benötigt, um eine Shielded-Transaktion zu erstellen und zu überwachen. Nur die Hardware-Wallet verfügt über die Berechtigung, eine Ausgabe zu genehmigen. Genau darum geht es beim Shielded Cold Signing.

## Kurzfassung

- Beim Cold Signing bleibt der Spending Key auf einer Hardware-Wallet, während eine online verbundene Begleit-Wallet alles Weitere übernimmt.
- Die Begleit-Wallet verfügt über einen Viewing Key (UFVK). Damit kann sie deine Shielded-Aktivitäten sehen und Transaktionen vorbereiten, aber keine Ausgabe signieren.
- Transaktionen werden zwischen den beiden als PCZT (teilweise erstellte Zcash-Transaktion) übertragen. Das Gerät überprüft sie, signiert sie und sendet sie zurück.
- Shielded Cold Signing funktioniert heute mit Ledger, Keystone und Hito. Alle drei passen sich an Ironwood an.

## Status nach Gerät

| Gerät | Begleit-Wallet | Verbindung zur Begleit-Wallet | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; die ältere Zondax-App wird eingestellt | USB oder Bluetooth | nur Ironwood |
| Keystone 3 Pro | Zodl, Vizor, Noir | QR-Codes (air-gapped) | Firmware 3.0.2 oder neuer |
| Hito | die eigene Android-Wallet von Hito | QR-Codes und Bluetooth | In Entwicklung |

## Warum die Arbeit aufgeteilt wird

Eine Shielded-Transaktion ist aufwendiger als eine transparente Transaktion. Sie umfasst Notes, Nullifier, Zero-Knowledge-Proofs und Signaturen. Eine Hardware-Wallet hat wenig Speicher und Rechenleistung und sollte deshalb nicht alles allein erledigen. Beim Cold Signing wird die Arbeit danach aufgeteilt, was vertrauenswürdig sein muss:

| Schritt | Aufgabe | Ausführung |
|---|---|---|
| Erstellung | Wählt die auszugebenden Notes aus, legt Inputs, Outputs und Gebühren fest und leitet Nullifier ab | Begleit-Wallet |
| Proof-Erstellung | Erzeugt den Zero-Knowledge-Proof (Halo 2 für Orchard und Ironwood, Groth16 für Sapling) | Begleit-Wallet |
| Signierung | Erstellt die Signatur, die die Ausgabe autorisiert | Hardware-Wallet |

Proof-Erstellung und Signierung sind zwei verschiedene Dinge. Ein Proof belegt, dass die Transaktion den Protokollregeln entspricht. Eine Signatur zeigt, dass der Besitzer dieser konkreten Übertragung zustimmt. Die Proof-Erstellung ist aufwendig und erfordert keine geheime Berechtigung. Die Signierung ist einfach und benötigt den Spending Key. Deshalb gehört sie auf das Gerät.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Schlüssel: Was die Begleit-Wallet haben kann und was nicht

Jeder Shielded Pool leitet seine Schlüssel als Baum von einer gemeinsamen Wurzel ab. Die Ausgabeberechtigung und die Möglichkeit, Aktivitäten einzusehen, liegen in getrennten Zweigen. Die Ableitung funktioniert nur in eine Richtung: Ein Viewing Key lässt sich nicht wieder in einen Spending Key umwandeln.

- **Spending Key.** Autorisiert Ausgaben. Beim Cold Signing bleibt er in der Hardware-Wallet und wird niemals exportiert.
- **Full Viewing Key (FVK), geteilt als Unified Full Viewing Key (UFVK).** Wird vom Spending Key abgeleitet. Damit kann Software die Shielded-Aktivitäten der Wallet erkennen und entschlüsseln, einschließlich ausgehender Zahlungen, und Guthaben berechnen. Er kann keine Ausgabe autorisieren.
- **Diversifizierte Adressen.** Viele nicht verknüpfbare Adressen nutzen denselben Viewing Key. Weitere Adressen zu erzeugen, erhöht daher nicht den Scan-Aufwand.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Schlüsselableitung in Sapling und Orchard: Ein Spending Key verzweigt sich in einen ausgabeberechtigenden Schlüssel und einen Full Viewing Key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash trennt die beiden bereits auf Protokollebene. Hardware-Wallet-Hersteller können daher auf der bestehenden Struktur aufbauen, statt eine eigene zu erfinden.

> **Hinweis zum Datenschutz.** Eine Begleit-Wallet mit dem UFVK kann deine Gelder nicht stehlen, aber sie kann all deine Shielded-Aktivitäten sehen. Sie hat Einsichtsberechtigung und erhält nicht bloß „öffentliche Informationen“. Installiere nur Begleit-Software, der du vertraust.

## Schlüsselisolierung

Schlüsselisolierung bedeutet, dass die Schlüssel, mit denen Ausgaben autorisiert werden können, die Hardware-Wallet niemals verlassen. Wird der Computer oder das Smartphone mit der Begleit-Wallet kompromittiert, kann ein Angreifer möglicherweise deine Aktivitäten beobachten oder eine unsignierte Transaktion vor der Signierung verändern. Den Spending Key kann er jedoch nicht aus dem Gerät auslesen. Deshalb muss das Gerät anzeigen, was es signieren soll, und die Transaktion selbst überprüfen, statt alles zu signieren, was die Begleit-Wallet sendet.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Schlüsselisolierung: Die Begleit-Wallet bereitet die Transaktion vor, und nur die Hardware-Wallet kann sie signieren" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: das Übergabeformat

PCZT steht für Partially Created Zcash Transaction. Es handelt sich um einen standardisierten Container, der eine Transaktion zwischen den Beteiligten überträgt, die sie erstellen. So kann ein leistungsstarker Computer die Transaktion zusammenstellen und den Proof erstellen, während ein Gerät mit begrenzten Ressourcen sie nur überprüft und signiert.

| # | Rolle | Aufgabe |
|---|---|---|
| 1 | Ersteller | Beginnt die PCZT mit globalen Daten wie Transaktionsversion, Consensus-Branch-ID und Pool-Flags |
| 2 | Konstrukteur | Fügt die vorgesehenen Inputs und Outputs für die transparenten, Sapling-, Orchard- oder Ironwood-Pools hinzu |
| 3 | IO-Abschließender | Erklärt Inputs und Outputs für vollständig, berechnet die Daten für die Binding-Signatur und signiert bei Bedarf Dummy-Spends |
| 4 | Aktualisierer | Fügt Kontext für spätere Rollen hinzu, etwa Viewing Keys, Anchors und Merkle-Witnesses |
| 5 | Proof-Ersteller und Signierer | Erzeugen den Proof und die Signaturen. In aktuellen PCZT-Versionen sind diese beiden Rollen unabhängig und können nacheinander oder parallel ausgeführt werden |
| 6 | Kombinierer | Führt PCZTs zusammen, wenn verschiedene Geräte an derselben Transaktion arbeiten |
| 7 | Spend-Abschließender und Extraktor | Prüft, ob alle erforderlichen Daten vorhanden sind, entfernt Zwischendaten und erstellt die endgültige, zum Veröffentlichen bereite Transaktion |

Ein Signierer kann nicht einfach einen beliebigen Datenblock annehmen und signieren. Er benötigt genügend Daten, um zu bestätigen, dass das, was er signiert, dem entspricht, was du genehmigen willst, etwa Beträgen und Empfängeradressen. Gleichzeitig muss er strenge Grenzen bei Speicher und Firmware-Größe einhalten. Wenn die Proof-Erstellung ausgelagert wird, sieht der Proof-Ersteller außerdem Note-Werte, Empfänger und Commitments, erhält jedoch niemals die Berechtigung, Ausgaben vorzunehmen.

Zwei Vorschläge gehen diese Einschränkung von unterschiedlichen Seiten an: ein Forschungsstipendium für eine Proving-Pipeline mit konstanter Laufzeit für Open-Source-Hardware-Wallets ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) und der vorgeschlagene [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), ein air-gapped Signierer mit offenem Quellcode, der ein PCZT über eine Air Gap überträgt. Beides sind Vorschläge und keine veröffentlichten Produkte.

Ein Vorschlag vom Juni 2026 für eine gemeinsame PCZT-Interoperabilitätstestsuite erhielt keine Finanzierung von Zcash Community Grants. Daher gibt es derzeit keine gemeinsame Testsuite für die verschiedenen Implementierungen ([Forenbeitrag](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Ledger-Geräte verfügen über ein Secure Element, das Schlüsselmaterial vom Host isoliert. Für ein Ledger-Gerät wird eine App für jede Währung benötigt, und für Zcash gab es bisher zwei.

**Alte App: Zondax „Zcash Shielded“.** Entwickelt von Zondax, einem Drittanbieter, und mit Begleit-Wallets wie Zkool verwendet. Ledger kündigte an, die App ab dem 5. November 2026 nicht mehr anzubieten, und forderte Nutzer auf, ihre Gelder vorher zu verschieben. Auf den Support-Seiten von Ledger findest du den aktuellen Status.

**Native Unterstützung: Ledger Wallet Desktop.** Seit September 2026 unterstützt Ledger Wallet Desktop Shielded-Zcash direkt. Jede Übertragung wird auf dem Gerät Ledger genehmigt. Unterstützt wird nur ZEC, das in Ironwood gehalten wird. Orchard- oder Sapling-Guthaben werden weder angezeigt noch verwaltet. Laut der Originalseite werden mindestens Ledger Wallet Desktop 4.21 und die Geräte-App Zcash 3.9.4 benötigt. Unterstützt werden private Übertragungen zwischen zwei privaten Adressen, Shielding, Unshielding und Memos. Shielded-ZEC ist in der mobilen App von Ledger noch nicht verfügbar.

**Was das Gerät verlässt.** Die Ledger-Zcash-App kann einen Viewing Key exportieren, entweder einen UFVK oder einen Orchard FVK. Eine Funktion zum Zurückgeben des Spending Keys gibt es nicht. Der Computer speichert den UFVK, um die Wallet zu synchronisieren und das Guthaben zu verfolgen. Das Gerät erzeugt die Spend-Autorisierungssignatur, und der Host erhält nur diese Signatur. Der Host übernimmt die Proof-Erstellung, die Binding-Signatur und das abschließende Zusammenstellen.

**Kontokompatibilität.** Die alte App verwendete ein anderes Ableitungsschema für Shielded-Konten. Daher lassen sich ihre Sapling-Konten nicht einfach mit der neuen App wiederherstellen. Deshalb ist die Einstellung der alten App für alle relevant, die sie genutzt haben.

**Zkool.** Zkool ist der Nachfolger von Ywallet, für das keine Aktualisierungen mehr veröffentlicht wurden. Es verwendete die Zondax-App, um mit Ledger-Geräten zu kommunizieren. Aus den Quellen, auf die ich zugreifen konnte, geht nicht hervor, wie Zkool nach dem Wegfall der alten App eine Verbindung zu Ledger-Geräten herstellen wird.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone und Hito: Was die Begleit-Wallet erhält und was auf dem Gerät bleibt" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone ist eine air-gapped Hardware-Wallet: Während des Signierens tauscht sie Daten mit der Begleit-Wallet ausschließlich über QR-Codes aus, niemals über ein Kabel oder eine drahtlose Verbindung.

Wenn du Keystone mit einer Begleit-Wallet wie Zodl (früher Zashi) verbindest, wird der UFVK von Keystone an die App übertragen. Die App nutzt ihn, um eingehende Shielded-Transaktionen zu finden, Guthaben zu berechnen und Shielded-Aktivitäten auszulesen. Seed und Spending Keys bleiben in Keystone. Nichts, was das Gerät verlässt, reicht aus, um Gelder zu bewegen. Deshalb gilt diese Kombination als Shielded Cold Storage.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone sendet seinen Viewing Key als QR-Code an die Begleit-App" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Für eine Ausgabe erstellt die Begleit-Wallet die Transaktion und zeigt einen unsignierten QR-Code an. Keystone scannt und analysiert ihn, zeigt die Details zur Überprüfung auf dem Bildschirm an, signiert die Transaktion und sendet das signierte Ergebnis als QR-Code zurück, damit die App es veröffentlichen kann.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Ausgabe mit Keystone: unsignierter QR-Code zum Gerät, signierter QR-Code zurück zur App" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Für Ironwood verlangt der Migrationsleitfaden von Keystone Firmware 3.0.2 oder neuer auf dem Keystone 3 Pro, also die Firmware für Cypherpunk. Nach dem Wechsel kannst du nicht wieder zur Multi-Coin- oder Bitcoin-Only-Firmware zurückkehren. Firmware 3.0.2 ergänzt Batch-PCZT-Signierung für Zcash. Im Leitfaden werden Zodl 3.9.0 oder neuer, Vizor 0.0.39 oder neuer und Noir als Begleit-Wallets aufgeführt. Außerdem steht dort, dass Orchard-Gelder nicht verfallen und es keine Migrationsfrist gibt. Siehe den [IronwoodMigrationsleitfaden](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07) von Keystone.

## Hito

Hito folgt einem ähnlichen Modell, wird jedoch mit einer eigenen Android-Wallet ausgeliefert. Beim Einrichten des Hardware-Kontos erhält die App den UFVK, die Unified Address, den ZIP-32-Seed-Fingerprint und das Netzwerk. Der Seed-Fingerprint identifiziert lediglich, um welches Konto es sich handelt, und ermöglicht keine Ausgaben. Seed und Spending Keys werden der App nicht übermittelt.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Einrichtung von Hito: Die Android-App erhält den Viewing Key, die Adresse, den Seed-Fingerprint und das Netzwerk" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Laut den veröffentlichten Entwicklungsmeilensteinen von Hito funktioniert der Ablauf zum Erstellen der unsignierten PCZT, Exportieren, Offline-Signieren und anschließenden Importieren der signierten PCZT. Dazu kommen Bluetooth-Übertragung und der BBQr-QR-Export der signierten PCZT. Als diese Seite zuletzt geprüft wurde, waren stabile Firmware und eine breitere Veröffentlichung noch in Arbeit.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Signierung mit Hito: Die App erstellt die PCZT, Hito signiert offline, und die App importiert die signierte PCZT" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Was Ironwood für Signierer änderte

Ironwood (NU6.3) wurde am 28. Juli 2026 bei Block 3.428.143 aktiviert. Dabei handelt es sich um einen neuen Shielded Pool, der auf dem Orchard-Protokoll basiert und über einen eigenen Commitment Tree, einen eigenen Nullifier-Satz und einen eigenen Value Pool verfügt. Orchard wurde auf Ausgaben beschränkt. Neue Shielded-Gelder fließen daher an Ironwood. Unter [Ironwood](/zcash-tech/ironwood) erfährst du warum.

Für Hardware-Wallets bedeutet das:

- **Viewing Keys funktionieren weiterhin.** [ZIP 326](https://zips.z.cash/zip-0326) ordnet einen Receiver und seinen Incoming Viewing Key dem Orchard-Protokoll statt einem einzelnen Pool zu. Mit demselben Schlüssel lassen sich daher sowohl Orchard- als auch Ironwood-Notes entschlüsseln. Wallets und Geräte mussten trotzdem aktualisiert werden, um den neuen Pool zu unterstützen.
- **Eine neue PCZT-Version.** Laut der Originalseite ergänzte Ironwood PCZT v2 mit einem separaten Ironwood-Bundle, Transaktionen der Version 6 und einem neuen Sighash. Bei diesem Sighash werden die Orchard- und Ironwood-Anchors ausgeschlossen. Daher muss das Gerät den Sighash selbst neu berechnen, statt der Begleit-Wallet zu vertrauen, was es angeblich genehmigt. Das Isolierungsmodell bleibt unverändert: Das Gerät gibt weiterhin nur die Spend-Autorisierungssignatur zurück.
- **Migrationen erfordern viele Signaturen.** Der Betrag, der zwischen Pools übertragen wird, ist öffentlich. Wallets können eine Migration daher über mehrere Transaktionen verteilen. Deshalb ist Batch-PCZT-Signierung für Hardware-Wallets wichtig. Im Leitfaden von Keystone wird die Option „Mit Datenschutz migrieren“ von Zodl beschrieben. Sie teilt das Guthaben in Standardbeträge auf und verteilt die Veröffentlichungen über einen längeren Zeitraum. Außerdem weist der Leitfaden darauf hin, dass eine Migration des gesamten Guthabens in einer einzigen Transaktion den Gesamtbetrag offenlegt.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="So entwickelte sich die Unterstützung für Hardware-Wallets von Sapling über Orchard zu Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Häufige Fragen

<FaqItem q="Kann die Begleit-Wallet meine Gelder ausgeben?">

Nein. Sie verfügt über einen Viewing Key, mit dem sie Aktivitäten einsehen, aber keine Spend-Autorisierungssignatur erstellen kann. Das kann nur die Hardware-Wallet.

</FaqItem>

<FaqItem q="Kann die Begleit-Wallet mein Guthaben und meine Transaktionen sehen?">

Ja. Ein UFVK gibt alle Shielded-Aktivitäten in den von ihm abgedeckten Pools preis, einschließlich ausgehender Zahlungen. Cold Signing schützt deine Gelder, aber nicht deine Privatsphäre gegenüber der Begleit-App.

</FaqItem>

<FaqItem q="Was passiert, wenn mein Computer Malware enthält?">

Ein Angreifer könnte deine Aktivitäten beobachten oder eine unsignierte Transaktion verändern. Der Schutz ist der Gerätebildschirm: Überprüfe dort Betrag und Empfänger, denn das Gerät prüft und signiert die Transaktion selbst.

</FaqItem>

<FaqItem q="Warum kann die Hardware-Wallet nicht alles erledigen?">

Für Shielded-Proofs sind mehr Speicher und Rechenleistung erforderlich, als ein Signiergerät hat. Die Proof-Erstellung erfordert keine geheime Berechtigung. Deshalb übernimmt sie die Begleit-Wallet, während das Gerät nur signiert.

</FaqItem>

<FaqItem q="Muss ich wegen der Änderung an der Ledger-App etwas tun?">

Wenn du die alte App Zondax „Zcash Shielded“ verwendet hast, kündigte Ledger an, sie ab dem 5. November 2026 nicht mehr anzubieten, und empfahl, die Gelder vorher zu verschieben. Ledger Wallet Desktop unterstützt nur Ironwood ZEC. Lies daher die Support-Seiten von Ledger, bevor du Sapling- oder Orchard-Gelder verschiebst.

</FaqItem>

## Ressourcen

- [Keystone: Migrationsleitfaden von Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: So verwendest du dein privates ZEC-Guthaben in Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Ein Weg nach vorn für Ledger und Zcash (Forum)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: aktualisierte Wallets und Bibliotheken (Forum)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito: Antrag auf Förderung einer Hardware-Wallet (Forum)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Verwandte Seiten

- [Viewing Keys](/zcash-tech/viewing-keys) - Was ein Viewing Key kann und was nicht
- [Ironwood](/zcash-tech/ironwood) - der Pool, dessen Verbreitung die Unterstützung für Hardware-Wallets verändert hat
- [Halo](/zcash-tech/halo) - das Proof-System hinter Orchard und Ironwood
- [Zcash Wallet-Synchronisierung](/zcash-tech/zcash-wallet-syncing) - wie eine Begleit-Wallet deine Notes findet
