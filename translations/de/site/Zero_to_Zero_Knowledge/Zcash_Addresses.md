# Zero to Zero Knowledge: Transparente und abgeschirmte Transaktionen und Unified Addresses

**Serie:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash kennt zwei Arten von Transaktionen: transparente und abgeschirmte. Außerdem gibt es eine Möglichkeit, ihre Adressen zu kombinieren: die Unified Address. Diese Seite erklärt den Unterschied, wie eine Unified Address aufgebaut ist und worauf du bei einer Wallet achten solltest.

## Transparente und abgeschirmte Transaktionen

| | Transparent | Abgeschirmt |
|---|---|---|
| Adressen | t-Adressen (Base58Check) | Adressen eines abgeschirmten Pools (Sapling, Orchard und spätere Pools) |
| Was öffentlich ist | Absender, Empfänger und Betrag, wie bei Bitcoin | Nichts außer dem Nachweis, dass die Transaktion gültig ist |
| Funktionsweise des Datenschutzes | Keine | Zero-Knowledge-Beweise |

„Abgeschirmte Transaktion“ bezeichnet jede Transaktion, deren Adressen zu einem abgeschirmten Pool gehören. Wenn Werte zwischen Pools verschoben werden, kann ein außenstehender Beobachter den Betrag erkennen. Deshalb werden die Pool-Guthaben nachverfolgt (siehe [The turnstile](/zcash-tech/the-turnstile)).

## Adresstypen

| Typ | Kodierung | Hinweise |
|---|---|---|
| Transparent | Base58Check | Öffentlich, wie bei Bitcoin |
| Sapling | Bech32 | Abgeschirmt |
| Unified Address (UA) | Bech32m | Bündelt mehrere Empfänger in einer Adresse |

Jeder Typ ist länger als der vorherige, daher werden auch die QR-Codes größer.

## So funktioniert eine Unified Address

Eine UA ist eine einzelne Adresse, die für jeden vom Besitzer unterstützten Pool einen Empfänger enthält. Die Wallet des Absenders wählt den besten Empfänger, den sie verwenden kann. Der Absender muss daher keinen Pool auswählen.

Im Hintergrund (ZIP 316):

- Jeder Empfänger wird als **Typcode**, **Länge** und **Adressdaten** kodiert.
- Die Typcodes sind: `0x00` transparent (P2PKH), `0x01` transparent (P2SH), `0x02` Sapling, `0x03` Orchard.
- Die Empfänger werden aneinandergehängt und anschließend mit Bech32m kodiert.
- Eine UA muss mindestens einen abgeschirmten Empfänger enthalten, damit Datenschutz immer verfügbar ist. Sprout-Adressen können nicht Teil einer UA sein.

Vollständige Spezifikation: [ZIP 316: Unified Addresses](https://zips.z.cash/zip-0316). Siehe auch [Unified addresses](/zcash-tech/unified-addresses).

## Warum Unified Addresses wichtig sind

- **Einfacher für Börsen und Händler.** Eine Adresse kann sicher abgeschirmte Einzahlungen annehmen, ohne separate Abläufe für jeden Pool einzurichten.
- **Zukunftssicher.** Neue Pools lassen sich als neue Empfänger hinzufügen, ohne bestehende Wallets zu beeinträchtigen oder bereits verwendete Adressen ungültig zu machen.
- **Standardmäßig abgeschirmt.** Da jede UA einen abgeschirmten Empfänger enthält, werden Werte bei ihrer Verwendung in Richtung der abgeschirmten Pools verschoben.

## Orchard und Actions

Der Orchard-Pool führte **Actions** ein. Eine Action fasst zusammen, was Sapling als separaten Spend und Output behandelte, und vereint es in einem Wert-Commitment. Das hat zwei Vorteile:

- Alle Actions einer Transaktion verwenden einen **einzigen Anchor**, wodurch weniger Metadaten offengelegt werden.
- Die zusammengeführte Struktur ermöglicht eine Optimierung des Beweissystems Halo 2.

Daira-Emma Hopwood erklärt die Anchor-Positionen in [Explaining the Security of Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Seit dem Upgrade NU6.3 nimmt der Orchard-Pool keine neuen Zuflüsse mehr an. Wallets können Guthaben in den Ironwood-Pool verschieben. Den Status der einzelnen Pools findest du unter [Shielded pools](/using-zcash/shielded-pools).

## Wertbilanz und Datenschutz

In manchen Fällen, etwa bei einer Transaktion zwischen Pools, kann ein außenstehender Beobachter den Betrag sehen. Jeder Pool hat eine Wertbilanz, die aus homomorphen Commitments gebildet wird. Sie weist den Gesamtwert im Pool nach und verhindert Fälschungen. Siehe [ZIP 209: Prohibit Out-of-Range Chain Value Pool Balances](https://zips.z.cash/zip-0209).

## Eine Wallet auswählen

Verwende am besten eine gepflegte Wallet, die dir vor dem Senden zeigt, was eine Transaktion offenlegt. Der Wallet-Vergleich auf der Seite [Wallets](/wallets) führt auf, welche Wallets gepflegt werden und welche die neuesten Pools unterstützen. Wallets, die nicht mehr gepflegt werden, können Netzwerk-Upgrades nicht mitmachen und sollten nicht für neue Guthaben verwendet werden.

## Weiterführende Informationen

- [Unified addresses](/zcash-tech/unified-addresses)
- [Shielded pools](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): die vollständige Serie
