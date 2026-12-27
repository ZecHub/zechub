<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Zcash Wallet-Synchronisierung

> Durch die Synchronisierung findet eine Wallet ihre eigenen geschützten Guthaben. Sie ist langsam, weil Zcash einen Server nicht für sich suchen lassen kann und daher jede Wallet einen Teil der Arbeit selbst erledigen muss.

## Kurzfassung

- Ein Server kann ein geschütztes Guthaben nicht so abfragen wie bei Bitcoin, weil geschützte Transaktionen ihre Details verbergen.
- Light-Wallets laden kleine kompakte Blöcke von einem Server wie lightwalletd herunter und entschlüsseln die relevanten Daten lokal mit ihren Schlüsseln.
- Das Entschlüsseln und Verarbeiten dieser Blöcke dauert, deshalb nutzen Wallets schnellere Methoden, damit du früher Geld ausgeben kannst.
- Die meisten dieser Methoden tauschen zusätzlichen Speicher- oder Rechenaufwand gegen mehr Geschwindigkeit ein.

## Warum die Synchronisierung schwierig ist

Zcash verwendet Zero-Knowledge-Beweise, um Transaktionsdetails vor Außenstehenden zu verbergen. Stell dir die Blockchain als riesigen Postraum voller verschlossener Boxen vor. Bei einer transparenten Coin kann der Angestellte die Beschriftungen lesen und dir sagen, welche Boxen dir gehören. Bei Zcash sind die Beschriftungen verborgen, also muss deine Wallet ihre Schlüssel nehmen und die Boxen selbst unauffällig ausprobieren.

Eine Light-Wallet speichert nicht die gesamte Blockchain. Sie verlässt sich auf einen Server, aber der Server kann die Transaktionsdetails nicht sehen und daher nicht die Frage „Wie hoch ist mein Guthaben?“ beantworten. Zcash löst das, indem die Arbeit aufgeteilt wird:

1. **Kompakte Blöcke.** Ein Server wie lightwalletd übernimmt Daten von einem vollständigen Knoten und behält nur das, was eine Wallet braucht, um ihre Transaktionen zu erkennen. Diese kompakten Blöcke sind viel kleiner als vollständige Blöcke.
2. **Lokale Entschlüsselung.** Die Wallet lädt die kompakten Blöcke herunter und versucht, jede geschützte Ausgabe mit ihren eigenen Schlüsseln zu entschlüsseln. Die erfolgreich entschlüsselten Ausgaben sind ihre Zahlungen. Das nennt man versuchsweise Entschlüsselung.
3. **Lokale Buchführung.** Um eine Note auszugeben, bewahrt die Wallet außerdem einen Witness auf, einen Nachweis dafür, dass die Note im Commitment-Baum enthalten ist. Die Witnesses aktuell zu halten, gehört zur Synchronisierungsarbeit.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Ein Merkle-Baum: Acht Transaktionen werden einzeln gehasht, dann paarweise, bis ein einzelner Root-Hash entsteht" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Auch die Verarbeitung kompakter Blöcke braucht Zeit, besonders wenn die Blöcke viele Transaktionen enthalten. Jede der folgenden Methoden verkürzt diese Wartezeit auf andere Weise. Informationen zur Serverseite findest du unter [Lightwallet-Knoten](/zcash-tech/lightwallet-nodes).

## Methoden im Überblick

| Methode | Grundidee | Wo sie vorkommt | Status |
|---|---|---|---|
| Nichtlineares Scannen und Ausgeben vor Abschluss der Synchronisierung | Zuerst die Bereiche scannen, in denen wahrscheinlich ausgebbare Notes liegen | Zcash Android SDK (instabiles Feature), Zingos [Pepper Synchronisierung](/zcash-tech/pepper-sync) | Pepper Synchronisierung ist veröffentlicht; das SDK-Feature befand sich laut README noch in Entwicklung |
| Slipstream | Paralleles Abrufen von Blöcken, ein dünn besetzter Commitment-Baum und verzögerte Speicherung | Veröffentlicht von Znewco, dem Unternehmen hinter Zodl (AGPL-3.0) | Veröffentlicht, Benchmarks laut eigenen Angaben |
| Warp Sync | Neu implementierte versuchsweise Entschlüsselung, günstigere Witness-Aktualisierungen und ein serverseitiger Spam-Filter | Ywallet und Zkool („Warp Sync 2“) | Ywallet wird nicht mehr gewartet; die Angaben von Zkool stammen vom Anbieter selbst |
| Blaze Sync | Rückwärts vom neuesten Block scannen und die Synchronisierungsphasen parallel ausführen | Zecwallet | Historisch: Der Maintainer zog sich 2022 zurück |
| DAGSync | Der Kette der Ausgaben von bekannten Notes hin zu aktuell nicht ausgegebenen Notes folgen | Vorschlag von Jack Grigg (str4d), Juli 2022 | Vorschlag; Veröffentlichung nicht bestätigt |
| Abruf ohne Offenlegung | Nur die eigenen Daten abrufen und dabei verbergen, wonach gefragt wurde | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Forschung |

## Ausgeben vor Abschluss der Synchronisierung und nichtlineares Scannen

Ausgeben vor Abschluss der Synchronisierung ermöglicht es, kurz nach dem Öffnen der Wallet Geld auszugeben, ohne auf eine vollständige Synchronisierung zu warten. Dazu werden Blöcke in einer nichtlinearen Reihenfolge gescannt. Statt die Kette vom ältesten zum neuesten Block zu verarbeiten, scannt die Wallet mehrere Bereiche und sucht üblicherweise nach aktuellen Transaktionen, während ältere Blöcke noch heruntergeladen werden. Findet sie eine aktuelle, nicht ausgegebene Note, kann diese sofort ausgegeben werden. Dafür braucht sie etwas mehr Speicher und Rechenleistung.

Die README des Zcash Android SDK führt unter den instabilen Features einen „Spend-before-Sync“-Algorithmus auf. Darin steht, dass der Compact-Block-Prozessor Blöcke vom Server lightwalletd in nichtlinearer Reihenfolge verarbeitet und dass sich das Feature noch in Entwicklung befindet. Dieselbe README enthält einen Hinweis zum Supportende: Version 4.0.0 ist die letzte SDK-Version. Prüfe daher, welches SDK deine Wallet verwendet.

Zingos [Pepper Synchronisierung](/zcash-tech/pepper-sync) ist eine veröffentlichte Umsetzung dieser Idee. Der Crate weist Blockbereichen Prioritäten zu und scannt zuerst den Bereich mit der höchsten Priorität. Der Vorgang kann pausiert und fortgesetzt werden.

## Slipstream

Slipstream ist eine quelloffene Synchronisierungs-Engine für Zcash Light-Wallets, geschrieben in Rust und von Znewco, Inc. (Zcash Open Development Lab) unter der Organisation zodl-inc auf GitHub gepflegt. Die Kryptografie und Wallet-Logik überlässt sie den unveränderten librustzcash Crates und übernimmt die Ablaufsteuerung: paralleles Abrufen von Blöcken, einen dünn besetzten Commitment-Baum, verzögerte Speicherung, das Folgen der aktuellen Blockspitze und Tor-Transportregeln. Laut README erzeugt sie dieselbe Wallet-Datenbank wie der Referenzpfad.

Die README enthält Benchmarks einer Wallet auf vier Geräten. Für ein MacBook Pro mit M4-Chip wird eine Synchronisierung in etwa 20 Sekunden angegeben, verglichen mit 22 Minuten und 30 Sekunden beim Referenz-SDK. Auf einem iPad von 2016 waren es 4 Minuten und 43 Sekunden gegenüber 1 Stunde. Das sind projektinterne Messungen, keine unabhängigen Tests, und die Ergebnisse hängen von Wallet und Gerät ab. Das Projekt ist ausschließlich unter AGPL-3.0 lizenziert; kommerzielle Lizenzen sind ebenfalls erhältlich.

Unabhängig davon berichtete ein ZecHub-Newsletter vom 25. Juni 2026, dass Zodl 3.6.0 neue Wallets ab der aktuellen Blockspitze synchronisiert und unnötiges Scannen überspringt.

## Warp Sync

Warp ist eine Synchronisierungs-Engine des Entwicklers von Ywallet, Hanh. Sie wurde am 6. September 2024 im Early Access im Zcash Community Forum angekündigt, als Ersatz für die Engine in Ywallet. Den Beiträgen zufolge wurde die versuchsweise Entschlüsselung neu implementiert. Außerdem werden Spam-Note-Commitments nicht mehr gesendet und gehasht, nur um Witnesses zu aktualisieren. Ein serverseitiger Spam-Filter verwirft Transaktionen mit mehr als 32 Ausgaben. Auch werden große Blockbereiche in kleinere Abschnitte unterteilt.

Im eigenen Test des Autors wurde eine Wallet ab der Aktivierung von Sapling auf einem Mac Air M1 mit lokalem Server in etwa 5 Minuten synchronisiert. Ohne Spam-Filter dauerte es 1 Stunde und 26 Minuten. Ein Forum-Nutzer berichtete von etwa 8 Minuten auf einem Intel i7 mit einem entfernten Server. Bei diesem Test verwarf der Filter auch fälschlicherweise 7 Transaktionen. Das zeigt den Nachteil des Filterns. Diese Zahlen stammen vom Entwickler und einem Nutzer, nicht aus einem unabhängigen Benchmark. Siehe den [Forenthread](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) und [Warp Sync](https://ywallet.app/warp/).

> Ywallet wird nicht mehr gewartet und nicht für Ironwood aktualisiert. Daher solltest du die Wallet heute nicht mehr installieren. Der Nachfolger ist Zkool, das sich selbst als Nachfolger von Ywallet bezeichnet und angibt, mit „Warp Sync 2“ zu synchronisieren. Diese Geschwindigkeitsangabe stammt von den Entwicklern selbst.

## Blaze Sync

Blaze Sync wurde vom Zecwallet-Team entwickelt und scannte die Blockchain rückwärts, beginnend beim neuesten Block. So konnte die Wallet ausgegebene Notes vor empfangenen Notes finden und nicht ausgegebene Notes verfügbar machen, ohne auf die vollständige Synchronisierung zu warten. Außerdem entkoppelte sie die Synchronisierungsphasen (Blöcke herunterladen, versuchsweise entschlüsseln und Witnesses aktualisieren) und führte sie parallel aus. Das kostete mehr Speicher und CPU-Leistung, brachte aber mehr Geschwindigkeit. Das ist Geschichte: Im Mai 2022 kündigte der Maintainer von Zecwallet an, sich zurückzuziehen. Ohne neues Team sollte die Wallet in den folgenden sechs Monaten eingestellt werden ([Forenthread](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Im Juni 2022 entstand ein Community-Fork unter der Organisation zingolabs.

## DAGSync

DAGSync ist ein Synchronisierungsalgorithmus für Wallets, den Jack Grigg (str4d) am 20. Juli 2022 vorschlug. Die Transaktionen einer Wallet bilden einen gerichteten azyklischen Graphen (DAG): Geld fließt von Quelltransaktionen über Ausgaben zu nicht ausgegebenen Notes. Statt die Kette linear zu scannen, folgt DAGSync mit gezielter Entschlüsselung dieser Ausgabenkette von bekannten Notes zu den aktuell nicht ausgegebenen Notes der Wallet. Das Ziel ist, früher eine ausgebbare Untergrenze des Guthabens anzugeben und das vollständige Guthaben später zu ermitteln. Bei der Veröffentlichung hieß es im Beitrag, das ECC-Core-Team arbeite an der Implementierung in den Zcash Rust Crates. Im Beitrag steht nicht, ob die Funktion veröffentlicht wurde, und diese Seite konnte das nicht bestätigen. Siehe den [Originalbeitrag](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Ein gerichteter azyklischer Graph mit fünf Knoten von a bis e, bei dem Pfeile nur vorwärts und nie zurück zu einem Knoten zeigen" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Verlangsamen 25-Sekunden-Blöcke die Synchronisierung?

NU7 senkte die angestrebte Blockzeit von 75 auf 25 Sekunden, wodurch Wallets dreimal so viele Blöcke sehen. Ein Community-Benchmark, der für den 25-Sekunden-Vorschlag veröffentlicht wurde, maß die Scanzeit im Swift-SDK von Zodl (v0.18.1-beta) auf einem iPhone-17-Simulator mit einem simulierten lightwalletd, das echte Mainnet-Transaktionen enthielt. Bei gleicher Anzahl an Orchard-Aktionen verlängerte die verdreifachte Blockanzahl die Scanzeit um etwa 18 Millisekunden (etwa 2 %). Der Autor folgerte daraus, dass die Scan-Kosten eher von der Anzahl der Aktionen als von der Anzahl der Blöcke abhängen. Der Autor war Mitverfasser des Vorschlags, testete auf einem Simulator statt auf echter Hardware und maß nicht die Downloadzeit. Daher ist das Ergebnis begrenzt aussagekräftig ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Über schnelleres Scannen hinaus

Schnelleres Scannen bedeutet weiterhin, dass die Wallet viele Daten verarbeiten muss. Zwei Forschungsrichtungen versuchen, das zu vermeiden.

- **Abruf ohne Offenlegung.** Das Zcash Foundation hat [Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) untersucht, um herauszufinden, ob sich damit die jüngsten Leistungsprobleme von Wallet-Nutzern lösen lassen. Mit [Privater Informationsabfrage](/zcash-tech/private-information-retrieval) kann eine Wallet einen Eintrag abrufen, ohne dass der Server erfährt, um welchen es sich handelt.
- **Zahlungsdetails aus der Blockchain heraus verlagern.** [Project Tachyon](/zcash-tech/project-tachyon) ist ein Vorschlag, Zahlungsgeheimnisse nicht mehr über die Blockchain zu übertragen. Dadurch müssten Wallets gar keine versuchsweise Entschlüsselung mehr durchführen. Das Projekt ist noch nicht live.

Der Beitrag von Zcash Security über [skalierbare private Nachrichtenübermittlung](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) beschreibt dasselbe Problem. Manche Wallets laden außerdem alle Memo-Daten herunter, mit Ausnahme der Daten, die zu einer Adresse gehören. Das verbessert den Datenschutz, kostet aber zusätzliche Ressourcen.

## Häufige Fehler

- **Annehmen, dass der Server dein Guthaben kennt.** Er liefert nur kompakte Blöcke. Deine Wallet entschlüsselt und interpretiert sie lokal mit deinen eigenen Schlüsseln.
- **Die Synchronisierung zu früh abbrechen.** Manche Methoden machen aktuelle ausgebbare Guthaben verfügbar, bevor die Synchronisierung abgeschlossen ist. Ältere Historie und Notes werden möglicherweise noch verarbeitet.
- **Zcash-Synchronisierung mit der Synchronisierung einer transparenten Blockchain vergleichen.** Ein langsamerer Ablauf kann der Preis für den Erhalt der Privatsphäre sein. Die Wallet erledigt Arbeit, die ein Server für öffentliche Coins durch das offene Auslesen deines Kontos übernehmen würde.

## Häufige Fragen

<FaqItem q="Warum dauert die Synchronisierung meiner Wallet so lange?">

Die Wallet muss geschützte Ausgaben selbst zu entschlüsseln versuchen. Der Aufwand hängt von der Größe der Blockchain ab, nicht davon, wie viele Zahlungen du erhalten hast. Eine Wallet, die eine Weile geschlossen war, muss mehr aufholen.

</FaqItem>

<FaqItem q="Erfährt der Server bei der Synchronisierung mein Guthaben?">

Nein. Der Server sendet kompakte Blöcke und sieht nicht, welche Ausgaben sich für dich entschlüsseln lassen. Was ein Light-Wallet-Server trotzdem beobachten kann, wird auf der Seite [Lightwallet-Knoten](/zcash-tech/lightwallet-nodes) behandelt.

</FaqItem>

<FaqItem q="Kann ich Geld ausgeben, bevor die Synchronisierung abgeschlossen ist?">

Bei Wallets, die nichtlinear scannen, ja: mit Notes, die die Wallet bereits gefunden hat. Ältere Historie wird möglicherweise noch geladen.

</FaqItem>

<FaqItem q="Wird die Synchronisierung schneller werden?">

Mehrere Teams arbeiten daran und veröffentlichen teilweise Benchmarks. Diese Zahlen stammen jedoch von den Projekten selbst. Methoden, die das Scannen ganz vermeiden, etwa Abruf ohne Offenlegung und Tachyon, sind Forschungsarbeiten oder Vorschläge und noch nicht live.

</FaqItem>

## Verwandte Seiten

- [Lightwallet-Knoten](/zcash-tech/lightwallet-nodes) – die lightwalletd-Infrastruktur, auf die Light-Wallets angewiesen sind
- [Viewing Keys](/zcash-tech/viewing-keys) – die Schlüssel, mit denen Wallets ihre eigenen Notes erkennen und entschlüsseln
- [Pepper Synchronisierung](/zcash-tech/pepper-sync) – die Synchronisierungs-Engine von Zingo mit nichtlinearem Scannen
- [Private Informationsabfrage](/zcash-tech/private-information-retrieval) – Daten abrufen, ohne offenzulegen, wonach gefragt wurde
- [Project Tachyon](/zcash-tech/project-tachyon) – ein Vorschlag, versuchsweise Entschlüsselung überflüssig zu machen
- [Wallet Birthday Height](/using-zcash/wallet-birthday-height) – der Block, ab dem eine Wallet nach einer Wiederherstellung zu scannen beginnt
- [FROST](/zcash-tech/frost) – verteilte Signaturberechtigung für geschützte ZEC

## Ressourcen

- [Slipstream zu GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: Graphbewusste Zcash-Wallets](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Oblivious Message Retrieval](https://zfnd.org/oblivious-message-retrieval/)
- [Skalierbares privates Geld braucht skalierbare private Nachrichtenübermittlung](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
