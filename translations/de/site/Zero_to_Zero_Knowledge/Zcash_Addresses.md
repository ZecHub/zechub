# Zero to Zero Knowledge: Transparente vs. Shielded-Transaktionen & Unified Addresses

**Serie:** Zero to Zero Knowledge

Wenn du Zcash zum ersten Mal kennenlernst, wirst du feststellen, dass es zwei Arten von Transaktionen gibt: **Transparent** und **Shielded**.  

Heute lernen wir sie kennen und behandeln eines der neuen Features im #Zcash-Ökosystem: **Unified Addresses**.

---

## Transparente vs. Shielded-Transaktionen

- **Transparente Transaktionen** verwenden **t-addresses** (Base58-kodiert). Alles ist öffentlich sichtbar – genau wie bei Bitcoin.  
- **Shielded-Transaktionen** verwenden Adressen, die für die **Sapling**- oder **Orchard**-Pools kodiert sind. Diese verbergen Absender, Empfänger und Betrag mithilfe von Zero-Knowledge-Beweisen.

**Shielded-Transaktion** bezieht sich auf jede Transaktion mit Adressen, die für Sapling/Orchard-Pools kodiert sind.

![Einführung in Transparente vs. Shielded](/content-images/FpmW00HWIAIZpQD-a244cfd85d.webp)

**Unified Addresses (UAs)** wurden entwickelt, um shielded oder transparente Transaktionen in einer einzigen Adresse zu **vereinheitlichen**.

---

## Adresstypen in Zcash

Es gibt 3 Adresstypen, die verwendet werden:

1. **(T) Transparent** – Base58  
2. **(Z) Sapling** – Bech32  
3. **(UA) Unified Address** – Bech32m  

Die Anzahl der Zeichen (und damit die Größe des QR-Codes) nimmt mit jedem Typ zu.

![Vergleich der Adresstypen](/content-images/FpmXe5bXsAEFeLY-704048927f.webp)

![Vergleich der QR-Code-Größe](/content-images/FpmXmDwXoAIWxov-dfc8346ffc.webp)

---

## So funktionieren Unified Addresses

Adressen und Schlüssel werden als Byte-Sequenz kodiert (**Raw Encoding**).  
Eine **Receiver Encoding** enthält alle notwendigen Informationen, um einen Vermögenswert mit einem bestimmten Protokoll zu übertragen.

Die Raw Encoding einer Unified Address ist eine Kombination aus Kodierungen (typecode, length, addr) von Receivern:

- UA: `0x03`  
- Sapling: `0x02`  
- Transparent: `0x01`  

**Wichtig**: In jeder UA muss es **mindestens eine shielded Zahlungsadresse** geben. (Sprout-Adressen werden nach dem Canopy-Upgrade nicht mehr unterstützt.)

![UA-Kodierungsstruktur](/content-images/FpmYW1ZXgAAvALT-70903e29c6.webp)

Vollständige Spezifikation: **[ZIP-316: Unified Addresses](https://zips.z.cash/zip-0316)**

---

## Vorteile von Unified Addresses

- **Einfacher für Börsen** - Sie können nun shielded Ein- und Auszahlungen sicherer unterstützen.  
- **Zukunftssicher** - Neue shielded Pools können hinzugefügt werden, ohne Wallets zu beeinträchtigen.  
- **Shielded-by-Default** - Jede UA enthält mindestens eine shielded Adresse, daher ist Privatsphäre immer verfügbar.

Das ist ein grundlegender Wandel, der bereits dazu beiträgt, dass mehr ZEC in den shielded Pool fließt.

---

## Orchard-Transaktionen & Actions

Orchard führte ein neues Konzept namens **Actions** ein:

- Sie verringern das Durchsickern von Metadaten, indem sie einen **einzigen Anchor** für alle Actions in einer Transaktion verwenden.  
- Sie führen die Felder von (V4) Spend + Output in einem einzigen Value Commitment zusammen.  
- Dies ermöglicht Performance-Optimierungen des Halo2-Proof-Systems.

Daira erklärt Anchor-Positionen (zcon3):

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/f6UToqiIdeY"
    title="Zcon3"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

## Value Balance & Privatsphäre

In einigen Fällen (z. B. bei Cross-Pool-Transaktionen) können Beträge für einen externen Beobachter sichtbar sein. `valueBalanceSapling` und `valueBalanceOrchard` verwenden jedoch **homomorphe Commitments**, um die gesamte ZEC in shielded Pools nachzuweisen und Fälschung zu verhindern.

Mehr dazu: [ZIP 209: Salden des Chain Value Pool außerhalb des zulässigen Bereichs verbieten](https://zips.z.cash/zip-0209)

---

## Vorschau dessen, was eine Transaktion offenlegt

Als dieser Thread verfasst wurde, plante das damalige ECC-Team (heute ZODL, das Zcash Open Development Lab, dessen Zashi-Wallet heute Zodl ist) neue `zcashd`-RPC-Methoden, mit denen Nutzer eine vorgeschlagene Transaktion vorab ansehen und sie anhand ihrer Privatsphäre-Eigenschaften annehmen oder ablehnen könnten. In der Praxis erhielt `zcashd` ein `privacyPolicy`-Argument bei [`z_sendmany`](https://zcash.github.io/rpc/z_sendmany.html), das jede Sendung verweigert, die mehr offenlegen würde, als die Richtlinie erlaubt (standardmäßig ist dies `FullPrivacy`). `zcashd` selbst erreichte am 18. Juli 2026 sein [Ende der Lebensdauer](https://zcash.github.io/zcash/user/end-of-life.html) und läuft nicht mehr.

Seine Ersatz-Wallet, [Zallet](https://github.com/zcash/zallet) (in Beta), behält dieselben Richtlinienwerte bei. Seine [RPC-Referenz](https://github.com/zcash/zallet/blob/main/book/src/rpc/methods.md) beschreibt auch `pczt_create`, das eine Transaktion erstellt und die minimale benötigte Datenschutzrichtlinie meldet, und `pczt_sign`, das erst signiert, sobald der Aufrufer diese Richtlinie bestätigt hat. Zusammen ermöglichen sie den im Thread beschriebenen Ablauf „Vorschau, dann Akzeptanz“.

---

## Empfehlung

Dieser Thread verwies ursprünglich auf **YWallet** wegen des Transaktionsplans, den es vor dem Absenden anzeigte. YWallet wird nicht mehr gepflegt und nicht für Ironwood aktualisiert, sodass es der Kette nicht mehr folgen kann. Wähle stattdessen auf der Seite [Wallets](https://zechub.wiki/wallets) eine gepflegte Wallet und bevorzuge eine, die dir mitteilt, was eine Transaktion preisgeben wird, bevor sie gesendet wird.

Großartiger Artikel über die Privatsphäre von Transaktionen: https://medium.com/@hanh.huynh/

---

**Original-Thread von ZecHub (@ZecHub)**  
https://x.com/ZecHub/status/1628498645627666432

---

*Diese Seite wurde aus dem ursprünglichen Zero to Zero Knowledge-Thread für das ZecHub-Wiki zusammengestellt.*
