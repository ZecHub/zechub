# Zero to Zero Knowledge: Transparente vs. Shielded-Transaktionen & Unified Addresses

**Serie:** Zero to Zero Knowledge

Wenn du dich zum ersten Mal mit Zcash beschäftigst, wirst du feststellen, dass es zwei Arten von Transaktionen gibt: **Transparent** und **Shielded**.  

Heute lernen wir sie kennen und behandeln eine der neuen Funktionen im #Zcash-Ökosystem, **Unified Addresses**.

---

## Transparente vs. Shielded-Transaktionen

- **Transparente Transaktionen** verwenden **t-Adressen** (Base58-kodiert). Alles ist öffentlich sichtbar – genau wie bei Bitcoin.  
- **Shielded-Transaktionen** verwenden Adressen, die für die Pools **Sapling** oder **Orchard** kodiert sind. Diese verbergen Sender, Empfänger und Betrag mithilfe von Zero-Knowledge-Proofs.

**Shielded-Transaktion** bezeichnet jede Transaktion mit Adressen, die für Sapling/Orchard-Pools kodiert sind.

![Transparent vs Shielded intro](/content-images/FpmW00HWIAIZpQD-a244cfd85d.webp)

**Unified Addresses (UAs)** wurden entwickelt, um Shielded- oder transparente Transaktionen in einer einzigen Adresse zu **vereinen**.

---

## Adresstypen in Zcash

Es gibt 3 verwendete Adresstypen:

1. **(T) Transparent** – Base58  
2. **(Z) Sapling** – Bech32  
3. **(UA) Unified Address** – Bech32m  

Die Anzahl der Zeichen (und damit die Größe des QR-Codes) nimmt mit jedem Typ zu.

![Address types comparison](/content-images/FpmXe5bXsAEFeLY-704048927f.webp)

![QR code size comparison](/content-images/FpmXmDwXoAIWxov-dfc8346ffc.webp)

---

## Funktionsweise von Unified Addresses

Adressen und Schlüssel werden als Byte-Sequenz kodiert (**Raw Encoding**).  
Eine **Receiver Encoding** enthält alle notwendigen Informationen, um ein Asset mithilfe eines bestimmten Protokolls zu übertragen.

Die Raw Encoding einer Unified Address ist eine Kombination aus Kodierungen (Typcode, Länge, Adresse) von Empfängern:

- UA: `0x03`  
- Sapling: `0x02`  
- Transparent: `0x01`  

**Wichtig**: Jede UA muss **mindestens eine Shielded-Zahlungsadresse** enthalten. (Sprout-Adressen werden nach dem Canopy-Upgrade nicht mehr unterstützt.)

![UA encoding structure](/content-images/FpmYW1ZXgAAvALT-70903e29c6.webp)

Vollständige Spezifikation: **[ZIP-316: Unified Addresses](https://zips.z.cash/zip-0316)**

---

## Vorteile von Unified Addresses

- **Einfacher für Börsen** – Sie können Shielded-Einzahlungen/-Auszahlungen nun sicherer unterstützen.  
- **Zukunftssicher** – Neue Shielded-Pools können hinzugefügt werden, ohne Wallets zu beeinträchtigen.  
- **Shielded-by-Default** – Jede UA enthält mindestens eine Shielded-Adresse, sodass Privatsphäre immer verfügbar ist.

Dies ist ein grundlegender Wandel, der bereits dazu beiträgt, dass mehr ZEC in den Shielded-Pool gelangen.

---

## Orchard-Transaktionen & Aktionen

Orchard führte ein neues Konzept namens **Actions** ein:

- Sie reduzieren den Verlust von Metadaten, indem sie einen **einzigen Anchor** für alle Actions in einer Transaktion verwenden.  
- Sie führen die Felder von (V4) Spend + Output zu einem einzigen Value Commitment zusammen.  
- Dies ermöglicht Leistungsoptimierungen des Halo2-Proof-Systems.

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

In einigen Fällen (z. B. bei poolübergreifenden Transaktionen) können Beträge für externe Beobachter sichtbar sein. `valueBalanceSapling` und `valueBalanceOrchard` verwenden jedoch **homomorphe Commitments**, um den gesamten ZEC in Shielded-Pools nachzuweisen und Fälschungen zu verhindern.

Mehr erfahren: [ZIP 209: Guthaben von Chain Value Pools außerhalb des zulässigen Bereichs verbieten](https://zips.z.cash/zip-0209)

---

## Vorschau dessen, was eine Transaktion preisgibt

Als dieser Thread verfasst wurde, plante das damalige ECC-Team (heute ZODL, das Zcash Open Development Lab, dessen Zashi-Wallet heute Zodl ist) neue `zcashd`-RPC-Methoden, mit denen Nutzer eine vorgeschlagene Transaktion vorab prüfen und anhand ihrer Privatsphäre-Eigenschaften annehmen oder ablehnen könnten. In der Praxis erhielt `zcashd` ein `privacyPolicy`-Argument für [`z_sendmany`](https://zcash.github.io/rpc/z_sendmany.html), das jeden Versand ablehnt, der mehr preisgeben würde, als die Richtlinie erlaubt (der Standardwert ist `FullPrivacy`). `zcashd` selbst erreichte am 18. Juli 2026 sein [Ende der Lebensdauer](https://zcash.github.io/zcash/user/end-of-life.html) und läuft nicht mehr.

Sein Ersatz-Wallet, [Zallet](https://github.com/zcash/zallet) (in Beta), behält dieselben Richtlinienwerte bei. Seine [RPC-Referenz](https://github.com/zcash/zallet/blob/main/book/src/rpc/methods.md) beschreibt außerdem `pczt_create`, das eine Transaktion erstellt und die dafür erforderliche Mindest-Privatsphäre-Richtlinie meldet, sowie `pczt_sign`, das erst signiert, wenn der Aufrufer diese Richtlinie bestätigt hat. Zusammen ermöglichen sie den im Thread beschriebenen Ablauf „Vorschau, dann annehmen“.

---

## Empfehlung

Dieser Thread verwies ursprünglich auf **YWallet**, wegen des Transaktionsplans, den es vor dem Absenden zeigte. YWallet wird nicht mehr gepflegt und nicht für Ironwood aktualisiert, sodass es der Chain nicht mehr folgen kann. Wähle stattdessen ein gepflegtes Wallet von der Seite [Wallets](https://zechub.wiki/wallets) und bevorzuge eines, das dir mitteilt, was eine Transaktion preisgeben wird, bevor sie gesendet wird.

Ausgezeichneter Artikel über Transaktionsprivatsphäre: https://medium.com/@hanh.huynh/

---

**Original-Thread von ZecHub (@ZecHub)**  
https://x.com/ZecHub/status/1628498645627666432

---

*Diese Seite wurde aus dem ursprünglichen Zero to Zero Knowledge-Thread für das ZecHub-Wiki zusammengestellt.*
