<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Zcash Wallet-Synchronisierung

> Bei der Synchronisierung findet eine Wallet ihre eigenen abgeschirmten Guthaben. Das dauert lange, weil Zcash einen Server nicht mit der Suche beauftragen kann. Deshalb muss jede Wallet einen Teil der Arbeit selbst erledigen.

## Kurzfassung

- Ein Server kann ein abgeschirmtes Guthaben nicht so abfragen wie bei Bitcoin, denn abgeschirmte Transaktionen verbergen ihre Details.
- Light-Wallets laden kleine, kompakte Blöcke von einem Server wie lightwalletd herunter und entschlüsseln die relevanten Daten lokal mit ihren Schlüsseln.
- Das Entschlüsseln und Verarbeiten dieser Blöcke braucht Zeit. Deshalb verwenden Wallets schnellere Verfahren, damit du früher Geld ausgeben kannst.
- Die meisten dieser Verfahren tauschen zusätzliche Speichernutzung oder Rechenleistung gegen Geschwindigkeit.

## Warum die Synchronisierung schwierig ist

Zcash verwendet Zero-Knowledge-Beweise, um Transaktionsdetails vor Außenstehenden zu verbergen. Stell dir die Blockchain als riesigen Postraum voller verschlossener Kisten vor. Bei einer transparenten Coin kann der Angestellte die Beschriftungen lesen und dir sagen, welche Kisten dir gehören. Bei Zcash sind die Beschriftungen verborgen, also muss deine Wallet ihre Schlüssel nehmen und selbst unauffällig jede Kiste ausprobieren.

Eine Light-Wallet speichert nicht die vollständige Blockchain. Sie verlässt sich auf einen Server, aber der Server kann die Transaktionsdetails nicht sehen und deshalb auch nicht die Frage „Wie hoch ist mein Guthaben?“ beantworten. Zcash löst das, indem die Arbeit aufgeteilt wird:

1. **Kompakte Blöcke.** Ein Server wie lightwalletd übernimmt Daten von einem vollständigen Knoten und behält nur, was eine Wallet benötigt, um ihre Transaktionen zu erkennen. Diese kompakten Blöcke sind viel kleiner als vollständige Blöcke.
2. **Lokale Entschlüsselung.** Die Wallet lädt die kompakten Blöcke herunter und versucht, jede abgeschirmte Ausgabe mit ihren eigenen Schlüsseln zu entschlüsseln. Die erfolgreich entschlüsselten Ausgaben sind ihre Zahlungen. Das nennt man Testentschlüsselung.
3. **Lokale Buchführung.** Um eine Note auszugeben, führt die Wallet auch einen Witness mit: einen Nachweis, dass sich die Note im Commitment-Baum befindet. Den Witness aktuell zu halten, gehört zur Synchronisierungsarbeit.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Ein Merkle-Baum: Acht Transaktionen werden einzeln gehasht, dann paarweise, bis ein einzelner Root-Hash übrig bleibt" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Auch kompakte Blöcke brauchen Zeit zur Verarbeitung, besonders wenn sie viele Transaktionen enthalten. Jede der folgenden Methoden verkürzt diese Wartezeit auf andere Weise. Weitere Informationen zur Serverseite findest du unter [Lightwallet-Knoten](/zcash-tech/lightwallet-nodes).

## Ansätze im Überblick

| Ansatz | Grundidee | Wo er vorkommt | Status |
|---|---|---|---|
| Nicht-lineares Scannen und Ausgeben vor der Synchronisierung | Zuerst die Bereiche scannen, in denen sich wahrscheinlich ausgebbare Notes befinden | Zcash Android SDK (instabiles Feature), Zingos [Pepper Sync](/zcash-tech/pepper-sync) | Pepper Sync ist veröffentlicht; das SDK-Feature befand sich laut README noch in Entwicklung |
| Slipstream | Paralleles Abrufen von Blöcken, ein dünn besetzter Commitment-Baum und verzögerte Persistierung | Veröffentlicht von Znewco, dem Unternehmen hinter Zodl (AGPL-3.0) | Veröffentlicht; Benchmarks stammen laut Eigenangabe |
| Warp Sync | Neu implementierte Testentschlüsselung, kostengünstigere Witness-Aktualisierungen und ein serverseitiger Spamfilter | Ywallet und Zkool („Warp Sync 2“) | Ywallet wird nicht mehr gewartet; die Angaben von Zkool stammen vom Projekt selbst |
| Blaze Sync | Rückwärts vom neuesten Block scannen und die Synchronisierungsschritte parallel ausführen | Zecwallet | Historisch: Der Maintainer zog sich 2022 zurück |
| DAGSync | Der Kette der Ausgaben von bekannten Notes zu aktuell nicht ausgegebenen Notes folgen | Vorschlag von Jack Grigg (str4d), Juli 2022 | Vorschlag; eine Veröffentlichung ist nicht bestätigt |
| Abruf mit verborgenem Zugriffsmuster | Nur die eigenen Daten abrufen und dabei verbergen, wonach gefragt wurde | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Forschung |

## Ausgeben vor der Synchronisierung und nicht-lineares Scannen

Mit „Ausgeben vor der Synchronisierung“ kannst du kurz nach dem Öffnen der Wallet Geld ausgeben, ohne auf eine vollständige Synchronisierung zu warten. Dafür werden Blöcke in nicht-linearer Reihenfolge gescannt. Statt die Blockchain vom ältesten bis zum neuesten Block zu verarbeiten, scannt die Wallet mehrere Bereiche und sucht meist nach neueren Transaktionen, während ältere Blöcke noch heruntergeladen werden. Findet sie eine kürzlich erhaltene und nicht ausgegebene Note, kann diese sofort ausgegeben werden. Dafür braucht es etwas mehr Speicher und Rechenleistung.

In der Zcash Android SDK-README wird unter den instabilen Features ein Algorithmus namens „Spend-before-Sync“ aufgeführt. Dort steht, dass der Prozessor für kompakte Blöcke Blöcke vom lightwalletd-Server in nicht-linearer Reihenfolge verarbeitet und dass sich das Feature noch in Entwicklung befindet. Dieselbe README enthält einen Hinweis zum Supportende: Version 4.0.0 sei die letzte SDK-Version. Prüfe deshalb, welches SDK deine Wallet verwendet.

Zingos [Pepper Sync](/zcash-tech/pepper-sync) ist eine veröffentlichte Umsetzung dieser Idee. Die zugehörige Crate weist Blockbereichen Prioritäten zu und scannt zuerst die Bereiche mit der höchsten Priorität. Außerdem lässt sich der Vorgang pausieren und fortsetzen.

## Slipstream

Slipstream ist eine quelloffene Synchronisierungs-Engine für Zcash-Light-Wallets, geschrieben in Rust und gewartet von Znewco, Inc. (Zcash Open Development Lab) innerhalb der Organisation zodl-inc auf GitHub. Die Kryptografie und Wallet-Logik überlässt sie unveränderten librustzcash-Crates und kümmert sich um die Ablaufsteuerung: paralleles Abrufen von Blöcken, einen dünn besetzten Commitment-Baum, verzögerte Persistierung, das Folgen der Blockchain-Spitze und Tor-Transportrichtlinien. Laut README erzeugt sie dieselbe Wallet-Datenbank wie der Referenzpfad.

Die README enthält Benchmarks einer Wallet auf vier Geräten. Für ein MacBook Pro mit M4-Chip gibt sie eine Synchronisierungszeit von etwa 20 Sekunden an, verglichen mit 22 Minuten und 30 Sekunden beim Referenz-SDK. Auf einem iPad von 2016 waren es 4 Minuten und 43 Sekunden gegenüber 1 Stunde. Das sind die eigenen Messungen des Projekts, keine unabhängigen Tests, und die Ergebnisse hängen von der Wallet und dem Gerät ab. Das Projekt ist unter AGPL-3.0-only lizenziert; kommerzielle Lizenzen sind verfügbar.

Separat berichtete ein ZecHub-Newsletter vom 25. Juni 2026, dass Zodl 3.6.0 neue Wallets ab der aktuellen Blockchain-Spitze synchronisiert und unnötiges Scannen überspringt.

## Warp Sync

Warp ist eine Synchronisierungs-Engine des Entwicklers von Ywallet, Hanh. Sie wurde am 6. September 2024 im Community-Forum von Zcash als Vorabzugang angekündigt und sollte die Engine in Ywallet ersetzen. Laut diesen Beiträgen wurde die Testentschlüsselung neu implementiert. Außerdem werden Spam-Note-Commitments nicht mehr übertragen und gehasht, nur um Witnesses zu aktualisieren. Ein serverseitiger Spamfilter verwirft Transaktionen mit mehr als 32 Ausgaben. Große Blockbereiche werden außerdem in kleinere Abschnitte aufgeteilt.

Im eigenen Test des Autors wurde eine Wallet ab der Aktivierung von Sapling auf einem Mac Air M1 mit einem lokalen Server in etwa 5 Minuten synchronisiert. Ohne Spamfilter dauerte es 1 Stunde und 26 Minuten. Ein Forumsnutzer berichtete von etwa 8 Minuten auf einem Intel i7 mit einem Remote-Server. Der Filter verwarf in diesem Test auch fälschlich 7 Transaktionen. Das zeigt den Zielkonflikt beim Filtern. Diese Zahlen stammen vom Entwickler und einem Nutzer, nicht aus einem unabhängigen Benchmark. Siehe den [Forumsbeitrag](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) und [Warp Sync](https://ywallet.app/warp/).

> Ywallet wird nicht mehr gewartet und nicht für Ironwood aktualisiert. Es ist daher keine Wallet, die du heute installieren solltest. Der Nachfolger ist Zkool. Das Projekt bezeichnet sich selbst als Nachfolger von Ywallet und gibt an, mit „Warp Sync 2“ zu synchronisieren. Diese Geschwindigkeitsangabe stammt von den Entwicklern selbst.

## Blaze Sync

Blaze Sync wurde vom Zecwallet-Team entwickelt und scannte die Blockchain rückwärts, beginnend mit dem neuesten Block. So konnte die Wallet ausgegebene Notes vor den empfangenen finden und nicht ausgegebene Notes verfügbar machen, ohne auf die vollständige Synchronisierung zu warten. Außerdem wurden die Synchronisierungsschritte (Blöcke herunterladen, Testentschlüsselung und Witnesses aktualisieren) voneinander entkoppelt und parallel ausgeführt. Das kostete mehr Speicher und CPU, brachte aber mehr Geschwindigkeit. Dieser Ansatz ist historisch: Im Mai 2022 kündigte der Maintainer von Zecwallet seinen Rückzug an und sagte, die Wallet werde innerhalb der folgenden sechs Monate eingestellt, falls sich kein neues Team finde ([Forumsbeitrag](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Im Juni 2022 entstand unter der Organisation zingolabs ein Community-Fork.

## DAGSync

DAGSync ist ein Wallet-Synchronisierungsalgorithmus, den Jack Grigg (str4d) am 20. Juli 2022 vorschlug. Die Transaktionen einer Wallet bilden einen gerichteten azyklischen Graphen (DAG): Geld fließt von Ursprungstransaktionen über Ausgaben zu nicht ausgegebenen Notes. Statt die Blockchain linear zu scannen, folgt DAGSync mithilfe gezielter Entschlüsselung dieser Ausgabenkette von bekannten Notes zu den aktuell nicht ausgegebenen Notes der Wallet. Ziel ist, früher eine Untergrenze des ausgebbaren Guthabens anzuzeigen und das vollständige Guthaben später zu ermitteln. Zum Zeitpunkt der Veröffentlichung hieß es in dem Beitrag, das ECC-Kernteam arbeite an der Implementierung in den Zcash Rust-Crates. Im Beitrag steht nicht, ob die Implementierung veröffentlicht wurde; diese Seite konnte das nicht bestätigen. Siehe den [Originalbeitrag](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Ein gerichteter azyklischer Graph mit fünf Knoten, a bis e; die Pfeile zeigen nur vorwärts und nie zurück zu einem Knoten" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Verlangsamen 25-Sekunden-Blöcke die Synchronisierung?

NU7 senkte die angestrebte Blockzeit von 75 auf 25 Sekunden, wodurch Wallets dreimal so viele Blöcke sehen. Ein veröffentlichter Community-Benchmark für den Vorschlag zu den 25-Sekunden-Blöcken maß die Scanzeit im Swift SDK von Zodl (v0.18.1-beta) auf einem iPhone-17-Simulator. Verwendet wurde ein simuliertes lightwalletd mit echten Mainnet-Transaktionen. Bei derselben Anzahl von Orchard-Aktionen verlängerte die Verdreifachung der Blockanzahl die Scanzeit um etwa 18 Millisekunden (rund 2 %). Der Autor folgerte daraus, dass die Scan-Kosten von der Anzahl der Aktionen abhängen und nicht von der Anzahl der Blöcke. Der Autor war Mitverfasser des Vorschlags, testete auf einem Simulator statt auf echter Hardware und maß nicht die Downloadzeit. Daher ist das Ergebnis begrenzt aussagekräftig ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Über schnelleres Scannen hinaus

Auch schnelleres Scannen bedeutet, dass die Wallet viele Daten verarbeiten muss. Zwei Forschungsrichtungen versuchen, das zu vermeiden.

- **Abruf mit verborgenem Zugriffsmuster.** Das Zcash Foundation hat [Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) untersucht, um herauszufinden, ob es die jüngsten Leistungsprobleme von Wallet-Nutzern lösen könnte. Mit [Private Information Retrieval](/zcash-tech/private-information-retrieval) kann eine Wallet einen Eintrag abrufen, ohne dass der Server erfährt, um welchen es sich handelt.
- **Zahlungsdetails aus der Blockchain auslagern.** [Das Projekt Tachyon](/zcash-tech/project-tachyon) soll die Übermittlung von Zahlungsgeheimnissen über die Blockchain beenden, sodass Wallets keine Testentschlüsselung mehr durchführen müssten. Es ist noch nicht in Betrieb.

Der Beitrag von Zcash Security über [skalierbare private Nachrichtenübermittlung](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) beschreibt dasselbe Problem. Einige Wallets laden außerdem sämtliche Memo-Daten herunter, außer den Daten, die zu einer Adresse gehören. Das verbessert die Privatsphäre, benötigt aber zusätzliche Ressourcen.

## Häufige Fehler

- **Annehmen, dass der Server dein Guthaben kennt.** Er liefert nur kompakte Blöcke. Deine Wallet entschlüsselt und interpretiert sie lokal mit deinen eigenen Schlüsseln.
- **Die Synchronisierung zu früh beenden.** Manche Verfahren machen kürzlich empfangene, ausgebbare Beträge verfügbar, bevor die Synchronisierung abgeschlossen ist. Ältere Verläufe und Notes können aber noch verarbeitet werden.
- **Zcash-Synchronisierung mit der Synchronisierung einer transparenten Blockchain vergleichen.** Ein langsamerer Ablauf kann der Preis für den Schutz der Privatsphäre sein. Die Wallet erledigt Arbeit, die ein Server für öffentliche Coins durch offenes Auslesen deines Kontos übernehmen würde.

## Häufige Fragen

<FaqItem q="Warum dauert die Synchronisierung meiner Wallet so lange?">

Die Wallet muss versuchen, abgeschirmte Ausgaben selbst zu entschlüsseln. Der Aufwand hängt vom Umfang der Blockchain ab, nicht davon, wie viele Zahlungen du erhalten hast. Wenn deine Wallet eine Weile geschlossen war, muss sie mehr nachholen.

</FaqItem>

<FaqItem q="Erfährt der Server während der Synchronisierung mein Guthaben?">

Nein. Der Server sendet kompakte Blöcke und sieht nicht, welche Ausgaben sich für dich entschlüsseln lassen. Was ein Light-Wallet-Server dennoch beobachten kann, wird auf der Seite [Lightwallet-Knoten](/zcash-tech/lightwallet-nodes) behandelt.

</FaqItem>

<FaqItem q="Kann ich Geld ausgeben, bevor die Synchronisierung abgeschlossen ist?">

Bei Wallets, die nicht-linear scannen: ja, für Notes, die die Wallet bereits gefunden hat. Ältere Verläufe werden möglicherweise noch geladen.

</FaqItem>

<FaqItem q="Wird die Synchronisierung schneller werden?">

Mehrere Teams arbeiten daran und veröffentlichen teilweise Benchmarks. Diese Zahlen stammen jedoch von den jeweiligen Projekten selbst. Ansätze, die das Scannen ganz vermeiden sollen, etwa der Abruf mit verborgenem Zugriffsmuster und Tachyon, befinden sich noch in der Forschung oder sind Vorschläge und noch nicht in Betrieb.

</FaqItem>

## Verwandte Seiten

- [Lightwallet-Knoten](/zcash-tech/lightwallet-nodes) – die lightwalletd-Infrastruktur, auf die Light-Wallets angewiesen sind
- [Viewing Keys](/zcash-tech/viewing-keys) – die Schlüssel, mit denen Wallets ihre eigenen Notes erkennen und entschlüsseln
- [Pepper Sync](/zcash-tech/pepper-sync) – die Synchronisierungs-Engine von Zingo mit nicht-linearem Scannen
- [Private Information Retrieval](/zcash-tech/private-information-retrieval) – Daten abrufen, ohne offenzulegen, wonach du gefragt hast
- [Das Projekt Tachyon](/zcash-tech/project-tachyon) – ein Vorschlag, um die Testentschlüsselung abzuschaffen
- [FROST](/zcash-tech/frost) – verteilte Signaturberechtigung für abgeschirmte ZEC

## Ressourcen

- [Slipstream zu GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: Graphbewusste Zcash-Wallets](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Oblivious Message Retrieval](https://zfnd.org/oblivious-message-retrieval/)
- [Skalierbares privates Geld braucht skalierbare private Nachrichtenübermittlung](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
