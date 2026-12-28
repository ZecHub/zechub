# Zero to Zero Knowledge: Transparente und abgeschirmte Transaktionen und Unified Addresses

**Reihe:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash kennt zwei Arten von Transaktionen: transparente und abgeschirmte. Außerdem gibt es eine Möglichkeit, ihre Adressen zu kombinieren: die Unified Address. Diese Seite erläutert die Unterschiede, den Aufbau einer Unified Address und worauf du bei einer Wallet achten solltest.

## Transparente und abgeschirmte Transaktionen

| | Transparent | Abgeschirmt |
|---|---|---|
| Adressen | t-Adressen (Base58Check) | Adressen für einen abgeschirmten Pool (Sapling, Orchard und spätere Pools) |
| Was öffentlich ist | Absender, Empfänger und Betrag, wie bei Bitcoin | Nichts außer dem Nachweis, dass die Transaktion gültig ist |
| Funktionsweise des Datenschutzes | Keine | Zero-Knowledge-Beweise |

„Abgeschirmte Transaktion“ bezeichnet jede Transaktion, deren Adressen zu einem abgeschirmten Pool gehören. Bei einer Wertübertragung zwischen Pools kann der Betrag für Außenstehende sichtbar werden. Deshalb werden die Pool-Guthaben erfasst (siehe [Die Drehscheibe](/zcash-tech/the-turnstile)).

## Adresstypen

| Typ | Kodierung | Hinweise |
|---|---|---|
| Transparent | Base58Check | Öffentlich, wie bei Bitcoin |
| Sapling | Bech32 | Abgeschirmt |
| Unified Address (UA) | Bech32m | Bündelt mehrere Empfänger in einer Adresse |

Jeder Typ ist länger als der vorherige, daher werden auch die QR-Codes größer.

## Funktionsweise einer Unified Address

Eine UA ist eine einzelne Adresse, die für jeden vom Besitzer unterstützten Pool einen Empfänger enthält. Die Wallet des Absenders wählt den besten verwendbaren Empfänger aus. Der Absender muss daher keinen Pool auswählen.

Unter der Haube (ZIP 316):

- Jeder Empfänger wird als **Typcode**, **Länge** und **Adressdaten** kodiert.
- Die Typcodes sind: `0x00` transparent (P2PKH), `0x01` transparent (P2SH), `0x02` Sapling, `0x03` Orchard.
- Die Empfänger werden zusammengefügt und anschließend mit Bech32m kodiert.
- Eine UA muss mindestens einen abgeschirmten Empfänger enthalten, damit Datenschutz immer verfügbar ist. Sprout-Adressen können nicht Teil einer UA sein.

Vollständige Spezifikation: [ZIP 316: Unified Addresses](https://zips.z.cash/zip-0316). Siehe auch [Einheitliche Adressen](/zcash-tech/unified-addresses).

## Warum Unified Addresses wichtig sind

- **Einfacher für Börsen und Händler.** Eine Adresse kann sicher abgeschirmte Einzahlungen annehmen, ohne separate Abläufe für jeden Pool.
- **Zukunftssicher.** Neue Pools lassen sich als neue Empfänger hinzufügen, ohne bestehende Wallets zu beeinträchtigen oder bereits verwendete Adressen ungültig zu machen.
- **Standardmäßig abgeschirmt.** Da jede UA einen abgeschirmten Empfänger enthält, werden bei ihrer Verwendung Werte in Richtung der abgeschirmten Pools übertragen.

## Orchard und Actions

Der Orchard-Pool führte **Actions** ein. Eine Action fasst zusammen, was Sapling als separaten Spend und Output behandelte, und bündelt beides in einer Wertbindung. Das hat zwei Vorteile:

- Alle Actions einer Transaktion verwenden einen **gemeinsamen Anchor**, wodurch weniger Metadaten durchsickern.
- Die zusammengeführte Struktur ermöglicht die Optimierung des Beweissystems Halo 2.

Daira-Emma Hopwood erläutert Anchor-Positionen in [Erklärung der Sicherheit von Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Seit dem Upgrade NU6.3 ist der Orchard-Pool für neue Zuflüsse geschlossen, und Wallets können Guthaben in den Ironwood-Pool verschieben. Den Status der einzelnen Pools findest du unter [Abgeschirmte Pools](/using-zcash/shielded-pools).

## Wertbilanz und Datenschutz

In manchen Fällen, etwa bei einer Transaktion zwischen Pools, kann der Betrag für Außenstehende sichtbar sein. Jeder Pool hat eine Wertbilanz auf Basis homomorpher Bindungen. Sie weist den Gesamtwert im Pool nach und verhindert Fälschungen. Siehe [ZIP 209: Unzulässige Werte außerhalb des Bereichs in Pool-Guthaben der Chain verhindern](https://zips.z.cash/zip-0209).

## Eine Wallet auswählen

Bevorzuge eine gepflegte Wallet, die dir vor dem Senden zeigt, welche Informationen eine Transaktion offenlegt. Der Wallet-Vergleich auf der Seite [Wallets](/wallets) führt auf, welche Wallets gepflegt werden und welche die neuesten Pools unterstützen. Wallets, die nicht mehr gepflegt werden, können Netzwerk-Upgrades nicht nachvollziehen und sollten nicht für neue Guthaben verwendet werden.

## Weiterlesen

- [Einheitliche Adressen](/zcash-tech/unified-addresses)
- [Abgeschirmte Pools](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): die vollständige Reihe
