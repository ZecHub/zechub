# Zero to Zero Knowledge: Transparente und abgeschirmte Transaktionen und Unified Addresses

**Reihe:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash kennt zwei Arten von Transaktionen: transparente und abgeschirmte. Außerdem gibt es eine Möglichkeit, ihre Adressen zu kombinieren: die Unified Address. Diese Seite erklärt die Unterschiede, den Aufbau einer Unified Address und worauf du bei einer Wallet achten solltest.

## Transparente und abgeschirmte Transaktionen

| | Transparent | Abgeschirmt |
|---|---|---|
| Adressen | t-Adressen (Base58Check) | Adressen für einen abgeschirmten Pool (Sapling, Orchard und spätere Pools) |
| Was öffentlich ist | Absender, Empfänger und Betrag, wie bei Bitcoin | Nichts außer dem Nachweis, dass die Transaktion gültig ist |
| Funktionsweise des Datenschutzes | Keine | Zero-Knowledge-Beweise |

„Abgeschirmte Transaktion“ bezeichnet jede Transaktion, deren Adressen zu einem abgeschirmten Pool gehören. Eine Wertübertragung zwischen Pools kann den Betrag für Außenstehende sichtbar machen. Deshalb werden die Pool-Guthaben nachverfolgt (siehe [The turnstile](/zcash-tech/the-turnstile)).

## Adresstypen

| Typ | Kodierung | Hinweise |
|---|---|---|
| Transparent | Base58Check | Öffentlich, wie bei Bitcoin |
| Sapling | Bech32 | Abgeschirmt |
| Unified Address (UA) | Bech32m | Bündelt mehrere Empfänger in einer Adresse |

Jeder Typ ist länger als der vorherige, daher werden auch die QR-Codes größer.

## Funktionsweise einer Unified Address

Eine UA ist eine einzelne Adresse, die für jeden vom Besitzer unterstützten Pool einen Empfänger enthält. Die Wallet des Absenders wählt den besten verwendbaren Empfänger aus, sodass der Absender keinen Pool auswählen muss.

Im Hintergrund (ZIP 316):

- Jeder Empfänger wird als **typecode**, **Länge** und **Adressdaten** kodiert.
- Die typecodes lauten: `0x00` transparent (P2PKH), `0x01` transparent (P2SH), `0x02` Sapling, `0x03` Orchard.
- Die Empfänger werden miteinander verbunden und anschließend mit Bech32m kodiert.
- Eine UA muss mindestens einen abgeschirmten Empfänger enthalten, damit Datenschutz immer verfügbar ist. Sprout-Adressen können nicht Teil einer UA sein.

Vollständige Spezifikation: [ZIP 316: Unified Addresses](https://zips.z.cash/zip-0316). Siehe auch [Unified addresses](/zcash-tech/unified-addresses).

## Warum Unified Addresses wichtig sind

- **Einfacher für Börsen und Händler.** Eine Adresse kann sicher abgeschirmte Einzahlungen entgegennehmen, ohne separate Abläufe für jeden Pool.
- **Zukunftssicher.** Neue Pools können als neue Empfänger hinzugefügt werden, ohne bestehende Wallets zu beeinträchtigen oder bereits verwendete Adressen ungültig zu machen.
- **Standardmäßig abgeschirmt.** Da jede UA einen abgeschirmten Empfänger enthält, werden Werte bei ihrer Verwendung in Richtung der abgeschirmten Pools übertragen.

## Orchard und Actions

Der Orchard-Pool führte **Actions** ein. Eine Action fasst zusammen, was Sapling als separaten Spend und Output behandelte, und vereint beides in einem Value Commitment. Daraus ergeben sich zwei Vorteile:

- Alle Actions einer Transaktion teilen sich einen **einzigen Anchor**, wodurch weniger Metadaten offengelegt werden.
- Die zusammengeführte Struktur ermöglicht die Optimierung des Beweissystems Halo 2.

Daira-Emma Hopwood erklärt die Anchor-Positionen in [Explaining the Security of Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Seit dem Upgrade auf NU6.3 ist der Orchard-Pool für neue Zuflüsse geschlossen, und Wallets können Guthaben in den Ironwood-Pool verschieben. Den Status der einzelnen Pools findest du unter [Shielded pools](/using-zcash/shielded-pools).

## Wertbilanz und Datenschutz

In manchen Fällen, etwa bei einer Transaktion zwischen Pools, kann der Betrag für Außenstehende sichtbar sein. Jeder Pool verfügt über eine Wertbilanz, die auf homomorphen Commitments basiert. Sie weist den Gesamtwert des Pools nach und verhindert Fälschungen. Siehe [ZIP 209: Prohibit Out-of-Range Chain Value Pool Balances](https://zips.z.cash/zip-0209).

## Eine Wallet auswählen

Bevorzuge eine gepflegte Wallet, die vor dem Senden anzeigt, was eine Transaktion offenlegt. Der Wallet-Vergleich auf der Seite [Wallets](/wallets) führt auf, welche Wallets gepflegt werden und welche die neuesten Pools unterstützen. Wallets, die nicht mehr gepflegt werden, können Netzwerk-Upgrades nicht nachvollziehen und sollten nicht für neue Guthaben verwendet werden.

## Weiterführende Informationen

- [Unified addresses](/zcash-tech/unified-addresses)
- [Shielded pools](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): die gesamte Reihe
