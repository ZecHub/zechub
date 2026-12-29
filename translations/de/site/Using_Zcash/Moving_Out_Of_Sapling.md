<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Moving_Out_Of_Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# ZEC aus Sapling verschieben

> Ein Vorschlag sieht vor, alle Sapling-Ausgaben ab dem 12. Januar 2027 auszusetzen. Noch ist nichts entschieden. Wenn du Sapling ZEC hältst, verschiebe sie vorher zu Ironwood.

## Kurzfassung

- **Was vorgeschlagen wird:** eine vorübergehende Pause aller Sapling-Transaktionen ab dem 12. Januar 2027, bis die Quantenwiederherstellung verfügbar ist.
- **Ist es beschlossen?** Nein. Zwei beratende Umfragen enden am 5. Januar 2027, und die Miner müssen die Änderung übernehmen.
- **Was du tun solltest:** Aktualisiere deine Wallet und verschiebe Sapling ZEC zu Ironwood. ZODL, Zkool, Cake Wallet, Vizor und Nozy können das erledigen.
- **Wer nicht warten sollte:** alle mit Schlüsseln, die aus zcashd exportiert wurden, oder mit Schlüsseln, die nicht aus einer Seed-Phrase stammen, die sie noch besitzen.
- **Was dadurch sichtbar wird:** Der Betrag, der Sapling verlässt, ist öffentlich. Wohin er innerhalb von Ironwood gelangt, ist nicht öffentlich.

_Zuletzt geprüft: 28. Dezember 2026._

## Hältst du Sapling ZEC?

Sapling ist ein älterer abgeschirmter Pool. Seit der Aktivierung von [NU8](/zcash-tech/nu8) am 17. Dezember 2026 kann kein neues ZEC mehr in ihn gelangen, aber ZEC, das sich bereits darin befindet, kann weiterhin ausgegeben werden.

Prüfe, ob das auf dich zutrifft:

- Du hast ZEC an einer Adresse erhalten, die mit `zs` beginnt
- Deine Wallet zeigt ein Sapling-Guthaben oder ein Banner, das dich auffordert, Sapling-Guthaben zu verschieben
- Du hast eine alte Wallet, eine `wallet.dat`-Datei oder eine Seed-Phrase, die du seit Jahren nicht geöffnet hast

Eine Unified Address (`u1...`) kann auch einen Sapling-Empfänger enthalten. Ihre Verwendung schließt das also nicht aus. Am sichersten findest du es heraus, indem du die Wallet in einer aktualisierten App öffnest und sie synchronisieren lässt.

ZEC in Ironwood, Orchard oder an einer transparenten Adresse ist von diesem Vorschlag nicht betroffen.

## Was vorgeschlagen wird

Am 22. Dezember 2026 schlugen zehn Zcash-Organisationen [vor](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414), Sapling-Auszahlungen ab dem 12. Januar 2027 auszusetzen. Sapling verwendet eine andere Art elliptischer Kurve als Orchard und Ironwood, und die besten bekannten Angriffe auf diese Art haben sich seit November rasch verbessert. Die Zcash Foundation sagt, dass ihr kein aktiver Angriff bekannt ist und die bekannten Angriffe derzeit nicht praktikabel sind. Die Pause ist daher eine Vorsichtsmaßnahme. Sapling würde wieder geöffnet, sobald eine quantensichere Wiederherstellungsmethode verfügbar ist.

| Frage | Antwort |
| --- | --- |
| Ist das endgültig? | Nein. Die Umfragen des Zcash Community Advisory Panel und der Coinholder sind [beratend](https://zfnd.org/the-sapling-pause-poll) und enden am 5. Januar 2027. Auch die Miner müssen die Änderung übernehmen. |
| Was passiert, wenn ich die Frist verpasse? | Falls die Pause kommt, kannst du Sapling ZEC erst wieder ausgeben, wenn der Pool erneut geöffnet wird. Ein Datum für die Wiedereröffnung steht noch nicht fest. |
| Wird die Wiederherstellung meine Guthaben abdecken? | Es wird erwartet, dass Guthaben aus herkömmlichen Software-Wallets mit Seed-Phrase wiederhergestellt werden können. Bei manchen aus zcashd exportierten Schlüsseln, zum Beispiel mit `z_exportkey`, ist das möglicherweise nicht der Fall. |

## Welche Wallets können das bereits

| Wallet | Sapling zu Ironwood | So geht's |
| --- | --- | --- |
| [ZODL](https://zodl.com) 3.24 oder neuer (iPhone und Android) | Ja, in einer Übertragung | Lass die Wallet synchronisieren und folge dann dem Angebot auf dem Startbildschirm. Nur Software-Wallets. |
| [Zkool](https://github.com/hhanh00/zkool2/releases) 6.40.1 oder neuer | Ja, in kleineren Beträgen | Öffne Note Migration. Wähle Sapling als Quelle und Ironwood als Ziel. |
| [Cake Wallet](https://cakewallet.com) 6.7.0 oder neuer | Automatisch | Halte die App aktuell und synchronisiert. Es gibt keine Taste, die du drücken musst. |
| [Vizor](https://vizor.cash/) 0.0.73 oder neuer | Ja, in einem Schritt | Folge dem Banner auf dem Startbildschirm. Nicht für Keystone- oder Ledger-Konten. |
| [Nozy](https://www.nozywallet.com/) Desktop-Beta.13 | Ja, eine Note nach der anderen | Öffne den Tab Sapling, klicke auf Shield Sapling und wiederhole den Vorgang, bis der Pool leer ist. Dafür ist ein Zebra-Knoten erforderlich; die Wallet eignet sich daher für erfahrene Nutzer. |
| Zingo | Noch nicht | Zingo PC 3.1.2 und Zingo Mobile 3.1.1 verschieben nur Orchard-Guthaben. |
| YWallet | Nein | Diese Wallet unterstützt Zcash nicht mehr. Stelle deine Seed-Phrase stattdessen in Zkool wieder her. |

Die Unterstützung für Sapling ist bei Edge, Unstoppable und Noir nicht bestätigt. Frage beim Team der Wallet nach, bevor du dich darauf verlässt.

## Schritt für Schritt verschieben

1. **Erstelle zuerst eine Sicherung.** Vergewissere dich, dass du deine Seed-Phrase aufgeschrieben hast.
2. **Aktualisiere deine Wallet** über die offizielle Website oder den App-Store. Versionen vor NU8 können keine Übertragung senden.
3. **Lass sie vollständig synchronisieren.** Bei einer alten Wallet kann das eine Weile dauern. Wenn das Guthaben zu niedrig erscheint, überprüfe deine [wallet birthday height](/using-zcash/wallet-birthday-height).
4. **Starte die Verschiebung** mithilfe der obigen Tabelle. Lies den Betrag und die Gebühr, bevor du bestätigst.
5. **Warte, bis die Übertragung bestätigt ist.** Prüfe dann, ob dein Sapling-Guthaben null oder fast null ist. Sehr kleine Beträge können zurückbleiben, wenn sie weniger wert sind als die Gebühr.
6. **Gib eine neue Adresse weiter.** Gib deine `zs`-Adresse nicht mehr weiter: Nur ZEC, das sich bereits in Sapling befindet, kann noch dorthin gesendet werden.

Warte nicht bis zum 11. Januar. Bei einer großen oder alten Wallet kann mehr als eine Transaktion nötig sein.

## Deine Privatsphäre schützen

Bei jeder Verschiebung aus Sapling wird der Betrag auf der öffentlichen Blockchain angezeigt. Deine Adresse oder wohin das ZEC innerhalb von Ironwood gelangt, wird nicht angezeigt.

- **Eine Übertragung** geht am schnellsten, zeigt aber den gesamten Betrag auf einmal
- **Kleinere Beträge über mehrere Tage** geben weniger preis. Zkool kann die Verschiebung für dich aufteilen
- **Sende nichts an eine transparente Adresse.** Sowohl der Betrag als auch dein neues Guthaben wären öffentlich

Wenn die Frist näher rückt, ist es wichtiger, rechtzeitig zu verschieben, als die Beträge perfekt aufzuteilen.

## Alte Wallet-Dateien und exportierte Schlüssel

Wenn das auf dich zutrifft, lies zuerst diesen Abschnitt, denn diese Schlüssel sind möglicherweise nicht durch die Wiederherstellung abgedeckt.

- **zcashd `wallet.dat`, Zecwallet Lite oder ein einzelner Sapling-Schlüssel:** Verwende [Argos](https://argos.sovright.com/) 2.1.0 oder neuer. Das Programm durchsucht die Datei oder den Schlüssel und sendet alles, was es findet, an eine Adresse deiner Wahl. Verwende eine neue Unified Address aus einer aktualisierten Wallet
- **Eine Seed-Phrase aus einer älteren Wallet:** Stelle sie in Zkool wieder her und verwende dann Note Migration

Folge der vollständigen Anleitung unter [Guthaben wiederherstellen](/using-zcash/recovering-funds).

## Sicher bleiben

Fristen ziehen Betrüger an.

- Die Verschiebung findet in deiner eigenen Wallet statt. Niemand braucht deine Seed-Phrase, um dir zu helfen
- Gib eine Seed-Phrase oder einen Schlüssel niemals auf einer Website ein und sende ZEC niemals an jemanden, der anbietet, es für dich zu migrieren
- Lade Wallets nur von ihren offiziellen Seiten herunter

## Quellen

- [Vorschlag zur Deaktivierung von Sapling-Auszahlungen am 12. Januar (Zcash Community Forum)](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414)
- [Die Sapling-Umfrage zur Pause (Zcash Foundation)](https://zfnd.org/the-sapling-pause-poll)
- [ZIP 219: Hinzufügen neuer Werte zum Sapling-Chain-Wertpool deaktivieren](https://zips.z.cash/zip-0219)
- [ZODL 3.24.0 für Android: Änderungsprotokoll](https://github.com/zodl-inc/zodl-android/blob/3.24.0-4530/CHANGELOG.md)
- [ZODL für iPhone: Versionsverlauf im App Store](https://apps.apple.com/us/app/zodl-zcash-wallet/id1672392439)
- [Zkool Änderungsprotokoll](https://github.com/hhanh00/zkool2/blob/main/CHANGELOG.md)
- [Cake Wallet: Ironwood-Migration](https://docs.cakewallet.com/cryptos/zcash/ironwood-migration)
- [Vizor: Sapling-Migration](https://github.com/chainapsis/vizor-wallet/blob/release/v0.0.74/docs/sapling-migration.md)
- [Nozy: Quellcode für Sapling nach Ironwood](https://github.com/LEONINE-DAO/Nozy-wallet/blob/v2.4.10/src/sapling_tx.rs)
- [Zingo PC 3.1.1: Versionshinweise](https://github.com/zingolabs/zingo-pc/releases/tag/zingo-pc-3.1.1-210)
- [Kann ich Shield: Notes pro Wallet mit Quellen](https://canishield.app/sapling), gepflegt vom Autor dieser Seite

## Verwandte Seiten

- [NU8](/zcash-tech/nu8)
- [Ironwood](/zcash-tech/ironwood)
- [Abgeschirmte Pools](/using-zcash/shielded-pools)
- [Guthaben wiederherstellen](/using-zcash/recovering-funds)
- [Wallets](/using-zcash/wallets)
