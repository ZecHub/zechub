<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Road_To_Quantum_Safe_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Der Weg zu quantensicheren privaten ZEC, einfach erklärt

*Von neuen Schlössern zu einem neuen Haus*

> **Stand: 20. Dez.:** NU8 ging am 17. Dez. 2026 im Mainnet live (Block 3.685.000). Ironwood ist seit Juli 2026 live. Tachyon ist weiterhin ein Vorschlag. Die Arbeit an der Post-Quanten-Lösung läuft.

## Kurzfassung

- Quantencomputer könnten eines Tages die Kryptografie knacken, die unsere digitalen Vermögenswerte schützt. Zcash beschäftigt sich bereits damit.
- **Erledigt:** NU8 hat **Bonsai** (ein quantenresistentes Signaturschema) für transparente ZEC eingeführt. Sapling ist jetzt nur noch für Auszahlungen geöffnet. Ironwood (der neue private Pool) ermöglicht die Wiederherstellung von Geldern für den Fall, dass die Quantenkryptografie gebrochen wird.
- **Als Nächstes:** Post-Quanten-Datenschutz für abgeschirmte Zahlungen hinzufügen und einen neuen abgeschirmten Post-Quanten-Pool einführen. Die Roadmap von ZODL umfasst beide Schritte, und [ZIP 219](https://zips.z.cash/zip-0219) bezieht sich auf den neuen Pool.
- **Tachyon** soll Zcash besser skalierbar machen und vollständigen Post-Quanten-Datenschutz ermöglichen.

---

![Infographic: the road to quantum-safe private ZEC in three steps drawn as houses. Step one, Live now: a house with a bonsai lock on the glass shopfront (NU8, transparent ZEC), an exit-only Sapling door and the Ironwood safe, whose funds can be recovered later (ZIP 2005). A note says Ironwood alone does not make Zcash quantum-safe. Step two, Migration and preparation: the same house with a shield-marked lock, and planned post-quantum encryption inside the existing shielded protocol to protect newly created shielded transactions. Step three, Ultimate goal: a castle for a new shielded pool that protects both the security and the privacy of funds against quantum-capable attackers, with designs in progress including Tachyon, not yet activated. A corner box recommends moving Sapling funds to Ironwood with your wallet, in small steps. The bottom line reads: Status as of Dec 20, 2026: plans and drafts. Sources: ZIP 2005, ZIP 219, ZIP 280, Zcash Community Forum.](/content-images/quantum-safe-roadmap.webp)

## Für wen ist dieser Leitfaden gedacht?

Dieser Leitfaden richtet sich an ZEC-Inhaber, die von Ironwood, Tachyon, Bonsai und den Post-Quanten-Updates gehört haben, aber nicht genau wissen, wie alles zusammenhängt.

<br/>

## Das Problem in einem Bild

Zur Veranschaulichung: Stell dir deine Coins als Wertgegenstände in einem abgeschlossenen Haus vor (Elliptic-Curve-Kryptografie). Ein ausreichend leistungsstarker Quantencomputer könnte diese Schlösser knacken, deshalb müssen wir sie erneuern.

Die Hauptprobleme sind Diebstahl, Fälschung und die Offenlegung privater Zahlungen. Jedes dieser Probleme wird separat angegangen und erfordert mehrere Updates.

<br/>

## Wo wir heute stehen

### Transparente ZEC: Bonsai (live)

NU8 führte einen neuen Typ transparenter Adresse ein. An diese Adressen gesendete Coins werden durch **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)) geschützt, ein hashbasiertes Signaturschema. Die Verwendung von Bonsai ist optional. Ältere Adressen funktionieren weiterhin; zusätzlichen Schutz erhältst du, wenn du deine Coins auf eine Bonsai-Adresse überträgst und deine Wallet diese unterstützt. Weitere Informationen findest du in der Ankündigung von [Zcash Foundation](https://forum.zcashcommunity.com/t/60258).

### Sapling: nur noch Auszahlungen (live)

Seit NU8 kannst du dem Sapling-Pool keine neuen Coins mehr hinzufügen. Die vorhandenen Sapling-Coins kannst du aber weiterhin ausgeben und abheben ([ZIP 219](https://zips.z.cash/zip-0219)).

### Ironwood: der wiederherstellbare Pool (live)

Ironwood ist der vierte abgeschirmte Pool von Zcash und ermöglicht über ein Wiederherstellungsprotokoll die Rückgewinnung von Geldern für den Fall, dass die Quantenkryptografie gebrochen wird ([ZIP 2005](https://zips.z.cash/zip-2005)). Im Grunde ist es ein sicheres Backup.

Zwei Hinweise aus ZIP 2005:
- Ironwood allein macht das Protokoll nicht quantensicher. Es ist nur ein Schritt in diese Richtung.
- Die Spezifikationen sind noch sehr allgemein gehalten, und einige Designentscheidungen stehen noch aus.

Mit dieser Methode kannst du deine Gelder in Sprout, Sapling oder Orchard nicht zurückerhalten. Geplant ist, sie in Ironwood zu übertragen.

<br/>

## Was kommt als Nächstes?

### Die drei Phasen

ZODL beschreibt den Übergang als eine Reihe von Netzwerk-Upgrades ([Zcashs Übergang zu Post-Quanten-Sicherheit](https://forum.zcashcommunity.com/t/59915)):

1. **Absicherung.** Post-Quanten-Signaturen für transparente Transaktionen hinzufügen, die alten abgeschirmten Pools außer Betrieb nehmen und weitere Upgrades vorbereiten. NU8 ist Teil davon ([ZIP 280](https://zips.z.cash/zip-0280)).
2. **Datenschutz.** Post-Quanten-Verschlüsselung für neue abgeschirmte Transaktionen.
3. **Ein abgeschirmtes Post-Quanten-Protokoll.** Ein neuer abgeschirmter Pool, bei dem Sicherheit und Datenschutz im Mittelpunkt stehen. [ZIP 219](https://zips.z.cash/zip-0219) erwähnt Ironwood und anschließend Tachyon als Schritte in diese Richtung.

Die Einzelheiten und der Zeitplan müssen noch ausgearbeitet werden, daher gibt es derzeit keine Termine.

### Welche Rolle spielt Tachyon?

Tachyon (das Team von Sean Bowe) soll Zcash besser skalierbar machen. Dazu werden Transaktionsgrößen um den Faktor 100 reduziert und Validatoren müssen keinen immer größer werdenden Zustand mehr verwalten. Ein weiterer Vorteil ist vollständiger Post-Quanten-Datenschutz ([Projekt Tachyon](https://tachyon.z.cash/)). Außerdem wird eine neue Möglichkeit eingeführt, Wallets mit der Blockchain zu synchronisieren (unbeobachtbare Synchronisierung; siehe den Beitrag von [Sean Bowe](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)). Weitere Informationen zur Skalierung findest du auf der Seite [Projekt Tachyon](/zcash-tech/project-tachyon).

<br/>

## Was du tun musst

1. Wenn du Coins im Sapling-Pool hast, übertrage sie mithilfe des Wallet-Migrationstools zu Ironwood. Am besten machst du das nach und nach in kleinen Beträgen, da eine Übertragung aller Coins auf einmal möglicherweise mehr Informationen preisgibt.
2. Warte, bis deine Wallet die erforderlichen Funktionen für transparente Coins unterstützt. Prüfe immer, ob deine Wallet kompatibel ist, bevor du Änderungen vornimmst.

<br/>

## Häufige Missverständnisse

- **„NU8 hat alle privaten ZEC quantensicher gemacht.“** NU8 deckt nur den transparenten Teil ab. Der abgeschirmte Teil wird später angegangen.
- **„Ironwood und Tachyon sind dasselbe.“** Ironwood läuft seit Juli 2026. Tachyon ist ein separater Vorschlag zur Skalierbarkeit.
- **„Wiederherstellbar bedeutet quantensicher.“** Es bedeutet nur, dass du deine Gelder zurückerhalten kannst. In ZIP 2005 wird klargestellt, dass Ironwood allein nicht ausreicht.
- **„Ich muss jetzt alles übertragen.“** Du musst dich nicht beeilen und musst auch nicht alle deine Gelder auf einmal übertragen. Du kannst deine älteren Coins weiterhin ausgeben und sie jederzeit mit den Tools deiner Wallet übertragen.

<br/>

## Glossar

| Begriff | Bedeutung in einfachen Worten |
|---|---|
| Post-quantum | So entwickelt, dass es auch vor Quantencomputern sicher bleibt |
| Bonsai | Eine hashbasierte Signatur, die neue transparente Adressen schützt (ZIP 274) |
| Ironwood | Der neueste abgeschirmte Pool, dessen Notes nach einem Bruch der Quantenkryptografie wiederhergestellt werden können (ZIP 2005) |
| Sapling | Ein älterer abgeschirmter Pool, der jetzt nur noch für Auszahlungen geöffnet ist |
| Tachyon | Ein vorgeschlagenes Skalierungskonzept für Zcash, das nebenbei Post-Quanten-Datenschutz ermöglicht |
| Oblivious synchronization | Eine neue Möglichkeit für Wallets, mit der Blockchain zu synchronisieren, die von Tachyon verwendet wird |
| Recovery protocol | Ein künftiges Protokoll, mit dem Gelder aus Ironwood-Notes nach einem Bruch der Quantenkryptografie zurückgeholt werden können |

<br/>

## Ressourcen

- [ZIP 2005: Ironwood Quanten-Wiederherstellbarkeit](https://zips.z.cash/zip-2005)
- [ZIP 219: Hinzufügen neuer Werte zum Chain-Value-Pool von Sapling deaktivieren](https://zips.z.cash/zip-0219)
- [ZIP 280: Einführung des Netzwerk-Upgrades NU8](https://zips.z.cash/zip-0280)
- [ZIP 274: Bonsai, ein transparentes Post-Quanten-Signaturschema](https://zips.z.cash/zip-0274)
- [Zcash Community-Forum: Der Übergang von Zcash zu Post-Quanten-Sicherheit (ZODL, 4. Dez. 2026)](https://forum.zcashcommunity.com/t/59915)
- [Zcash Community-Forum: NU8 ist live (Zcash Foundation, 17. Dez. 2026)](https://forum.zcashcommunity.com/t/60258)
- [Zcash Community-Forum: Die Technik hinter Ironwood und darüber hinaus (17. Dez. 2026)](https://forum.zcashcommunity.com/t/60255)
- [Projekt Tachyon](https://tachyon.z.cash/)
- [Sean Bowe: Tachyon, Skalierung von Zcash mit unbeobachtbarer Synchronisierung (2. Apr. 2025)](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)

<br/>

## Verwandte Seiten

- [NU8, einfach erklärt](/zcash-tech/nu8)
- [Bonsai, einfach erklärt](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Projekt Tachyon](/zcash-tech/project-tachyon)
- [Sapling](/zcash-tech/sapling)
- [Ist Zcash Post-Quanten?](/zcash-tech/is-zcash-post-quantum)
- [Post-Quanten-Sicherheit](/zcash-tech/post-quantum-security)

_Geschrieben von [Olly Okeev](https://x.com/OllyOkeev) für ZecHub._
