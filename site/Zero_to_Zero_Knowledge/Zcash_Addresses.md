[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Zero_to_Zero_Knowledge/Zcash_Addresses.md)

# Zero to Zero Knowledge: Transparent vs Shielded Transactions & Unified Addresses

**Series:** Zero to Zero Knowledge

## TL;DR

- Zcash has two types of transactions. Transparent transactions are public, just like Bitcoin. Shielded transactions hide the sender, receiver, and amount using zero-knowledge proofs.
- Three address formats are in use: transparent (T, Base58), Sapling (Z, Bech32) and Unified (UA, Bech32m).
- A Unified Address bundles several receivers into a single string and must contain at least one shielded receiver ([ZIP 316](https://zips.z.cash/zip-0316)).
- Amounts can become visible when funds move between pools, so check what a transaction reveals before sending.
- Use a maintained wallet from the [Wallets](/using-zcash/wallets) page.

## Core Explanation

If you're learning about Zcash for the first time, you'll come across two types of transaction: **transparent** and **shielded**.

Today we're looking at them and covering a new feature in the #Zcash ecosystem: **Unified Addresses**.

### Transparent vs Shielded Transactions

- **Transparent transactions** use **t-addresses** (Base58 encoded). Everything is fully transparent and public, just like Bitcoin.
- **Shielded transactions** use addresses encoded for the **Sapling** or **Orchard** pools. They use zero-knowledge proofs to hide the sender, the receiver, and the amount.

**Unified Addresses (UAs)** combine shielded and transparent transactions into a single address.

![Transparent vs Shielded intro](/content-images/FpmW00HWIAIZpQD-a244cfd85d.webp)

### Address Types in Zcash

There are 3 types of address in use:

1. **(T) Transparent**: Base58
2. **(Z) Sapling**: Bech32
3. **(UA) Unified Address**: Bech32m

The number of characters (and hence the size of the QR code) increases with each type.

![Address types comparison](/content-images/FpmXe5bXsAEFeLY-704048927f.webp)

![QR code size comparison](/content-images/FpmXmDwXoAIWxov-dfc8346ffc.webp)

### How Unified Addresses Work

Addresses and keys are encoded as a byte sequence (**raw encoding**). A **Receiver Encoding** contains all the information required to transfer an asset via a particular protocol.

The raw encoding of a Unified Address is a combination of encodings (typecode, length, address) of receivers:

- Transparent P2PKH: `0x00`
- Transparent P2SH: `0x01`
- Sapling: `0x02`
- Orchard: `0x03`

**Important**: Every UA must contain at least one shielded receiver ([ZIP 316](https://zips.z.cash/zip-0316)). Sprout addresses are not part of UAs.

![UA encoding structure](/content-images/FpmYW1ZXgAAvALT-70903e29c6.webp)

Full specification: **[ZIP-316: Unified Addresses](https://zips.z.cash/zip-0316)**

### Benefits of Unified Addresses

- **Easier for exchanges**: they can now support shielded deposits and withdrawals in a much safer way.
- **Future-proof**: new shielded pools can be added without breaking wallets.
- **Shielded by default**: every UA has at least one shielded address, so privacy is always available.

### Orchard Transactions & Actions

Orchard introduced a new concept called **Actions**:

- They reduce metadata leakage by using a **single anchor** for all Actions within a transaction.
- They merge the (V4) Spend + Output fields into a single **value commitment**.
- This allows for performance optimization of the Halo2 proof system.

Ironwood (the new shielded pool) doesn't alter the address formats ([ZIP 229](https://zips.z.cash/zip-0229)). The same key material can spend and view notes in both pools, and payments between users are intended to create notes in Ironwood.

Daira explains Anchor positions (zcon3):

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

### Value Balance & Privacy

In some cases (e.g., cross-pool transactions), the amounts can be visible to an outside observer. However, `valueBalanceSapling` and `valueBalanceOrchard` use **homomorphic commitments** to prove the total ZEC in the shielded pools and prevent counterfeiting.

Read more: [ZIP 209: Prohibit Out-of-Range Chain Value Pool Balances](https://zips.z.cash/zip-0209)

### Previewing What a Transaction Reveals

When this thread was posted, the then-ECC team (now ZODL, the Zcash Open Development Lab, whose Zashi wallet is now Zodl) was defining a set of new `zcashd` RPC methods that would let users preview a proposed transaction and then accept or reject it based on its privacy characteristics. In practice, `zcashd` added a `privacyPolicy` argument to [`z_sendmany`](https://zcash.github.io/rpc/z_sendmany.html) that refuses any send that would reveal more than the policy permits (the default is `FullPrivacy`). `zcashd` itself reached its [end of life](https://zcash.github.io/zcash/user/end-of-life.html) on 18 July 2026 and no longer runs.

Its replacement wallet, [Zallet](https://github.com/zcash/zallet) (in beta), follows the same policy rules. The [RPC reference](https://github.com/zcash/zallet/blob/main/book/src/rpc/methods.md) also includes `pczt_create`, which builds a transaction and returns the minimum policy it requires, and `pczt_sign`, which only signs once the caller has accepted that policy. Together, they enable the preview-then-accept flow the thread described.

### Recommendation

This thread originally linked to **YWallet**, for the transaction plan it showed before you hit send. YWallet is no longer maintained and will not be updated for Ironwood, so it can no longer follow the chain. Pick a maintained wallet from the [Wallets](https://zechub.wiki/wallets) page instead, ideally one that lets you see what a transaction will reveal before it goes out.

Great article on transaction privacy: https://medium.com/@hanh.huynh/

## Visual / Analogy

A transparent address is like a postcard: anyone who handles it can read it. A shielded address is like a sealed envelope. A Unified Address is like a business card with several mailboxes. The sender's wallet selects one it can use.

## Common Mistakes

- **Thinking every Zcash address is private.** T-addresses are public, just like Bitcoin addresses.
- **Treating a Unified Address as a new pool.** It is a format that combines receivers. The pools stay separate.
- **Expecting Ironwood to need new addresses.** Address formats remain the same ([ZIP 229](https://zips.z.cash/zip-0229)).
- **Ignoring cross-pool leaks.** Moving funds between pools can make the amounts visible.
- **Following old wallet advice.** YWallet is no longer maintained. Select a wallet from the Wallets page.

## Related Pages

- [Unified Addresses](/zcash-tech/unified-addresses): how UAs are built and used
- [Wallets](/using-zcash/wallets): maintained wallets
- [Memos](/using-zcash/memos): private notes inside shielded payments
- [Sapling](/zcash-tech/sapling): the older shielded pool
- [Ironwood](/zcash-tech/ironwood): the newer shielded pool
- [Viewing Keys](/zcash-tech/viewing-keys): share view access without spend access
- [Mnemonic Seed Phrases](/zero-to-zero-knowledge/mnemonic-seed-phrases): where your keys come from

---

**Original Thread by ZecHub (@ZecHub)**  
https://x.com/ZecHub/status/1628498645627666432

---

*This page was compiled from the original Zero to Zero Knowledge thread for the ZecHub wiki.*
