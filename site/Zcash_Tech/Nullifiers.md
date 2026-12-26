<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Nullifiers.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Nullifiers

> A nullifier is the 32-byte value a shielded transaction publishes for every note it spends. Nodes refuse any transaction that repeats a nullifier, which stops double spends, and nobody without the owner's keys can tell which note a nullifier belongs to.

What you'll take away: why shielded Zcash needs nullifiers at all, how Sprout, Sapling and Orchard each compute them, which keys can recognise them, and why the "Faerie Gold" attack shaped their design.

Transparent Zcash works like Bitcoin. A transaction names the earlier output it spends, and every node can see that the output is now gone. Shielded Zcash can't do that, because naming the note being spent would show who paid whom. So the [Zcash Protocol Specification](https://zips.z.cash/protocol/protocol.pdf) splits the job in two. When a note is created, only its **note commitment** goes on chain, and it is added to the pool's [note commitment tree](../zcash-tech/note-commitment-trees-and-anchors). When the note is spent, the transaction reveals its **nullifier** instead, a value derived from the note and the owner's key that can't be linked back to the commitment.

Why this matters. Every shielded spend in Zcash, in every pool, relies on two facts about nullifiers: each note has exactly one, and each one can appear on chain only once. The first is what makes a double spend detectable. The second is a consensus rule every full node enforces. Together they let Zcash keep a public, checkable rule against spending the same money twice while hiding which money was spent.

## TL;DR

- Every spent shielded note reveals one nullifier. Full nodes keep a **nullifier set** for each shielded pool and reject any transaction whose nullifier is already in it, or that repeats one within itself.
- A nullifier can't be linked to the note commitment it belongs to. Observers see that *some* note was spent, not which one.
- Sprout derives it from the spending key, Sapling from the nullifier deriving key `nk` with BLAKE2s, and the Orchard protocol (used by both the Orchard and Ironwood pools) from `nk` with Poseidon plus an elliptic curve point.
- A full viewing key contains `nk`, so its holder can see when your notes are spent. An incoming viewing key does not, so it shows payments received but not spends.
- Dummy spends, which wallets add to hide a transaction's shape, publish nullifiers too, and they look the same as real ones.

## Visual analogy

Think of a cloakroom where every coat gets a sealed ticket. The attendant files a fingerprint of each ticket when the coat goes in, but can't read whose it is. To take a coat out, you show a stamp that only your ticket can produce, and the attendant pins the stamp to a board. If the same stamp ever turns up twice, the second claim is refused. The board shows how many coats have left, but nobody can match a stamp on the board to a fingerprint in the file.

The fingerprint is the note commitment, the stamp is the nullifier, and the board is the nullifier set.

## How a nullifier stops a double spend

The specification defines the rule in its *Nullifiers* and *Nullifier Sets* sections:

1. When you spend a note, your wallet computes the note's nullifier and puts it in the transaction: one per JoinSplit input in Sprout, one per Spend description in Sapling, and one per Action in the Orchard protocol.
2. The zero-knowledge proof shows that this nullifier was computed correctly from a note whose commitment is in the tree (at the anchor the transaction uses), and from keys the spender holds. The proof does not say which commitment.
3. Each full node keeps a nullifier set for every shielded pool. A nullifier "MUST NOT repeat either within a transaction, or across transactions in a valid block chain."
4. Because a note has only one possible nullifier, a second spend of the same note would have to publish the same nullifier again, and nodes would reject it.

The sets are kept per pool. The specification treats Sprout and Sapling nullifiers as disjoint even if they had the same bits, and [ZIP 229](https://zips.z.cash/zip-0229) gives the [Ironwood](../zcash-tech/ironwood) pool its own nullifier set, separate from the Orchard pool's, even though both use the Orchard protocol.

Each nullifier is 32 bytes on chain. In an Orchard-protocol Action it is the `nf` field, next to the value commitment and the new note's commitment ([ZIP 225](https://zips.z.cash/zip-0225), [ZIP 229](https://zips.z.cash/zip-0229)).

## How each protocol computes it

All three protocols feed a note-specific value called **ρ** (rho) and a secret key into a pseudorandom function. They differ in which key, which function, and where ρ comes from.

Sprout is here as history. [NU7](../zcash-tech/nu7) made version 4 transactions invalid on 6 November 2026 ([ZIP 2003](https://zips.z.cash/zip-2003)), and Sprout notes can only be spent with version 4 transactions, so no new Sprout nullifiers can appear.

| | Sprout | Sapling | Orchard protocol (Orchard and Ironwood pools) |
|---|---|---|---|
| Key used | Spending key `a_sk` | Nullifier deriving key `nk` | Nullifier deriving key `nk` |
| Function | SHA-256 compression | BLAKE2s-256, personalization `Zcash_nf` | Poseidon, then a Pallas curve point added to the note commitment |
| Where ρ comes from | Derived in the JoinSplit from a random seed and `h_sig`, a hash that includes the JoinSplit's input nullifiers | Computed from the note commitment and the note's position in the tree | Set to the nullifier of the note spent in the same Action |
| Formula (protocol spec) | `nf = PRF^nfSprout_a_sk(ρ)` | `nf = BLAKE2s-256("Zcash_nf", nk ‖ ρ)` | `nf = Extract_P([(Poseidon(nk, ρ) + ψ) mod q] K + cm)` |

In the Orchard formula, `ψ` is a per-note random value, `cm` is the note commitment, `K` is a fixed generator ("z.cash:Orchard", "K") and `Extract_P` keeps the x-coordinate of the resulting Pallas point. [ZIP 224](https://zips.z.cash/zip-0224) writes the same construction with φ for ψ. The [Orchard Book](https://zcash.github.io/orchard/design/nullifiers.html) explains why it mixes a hash and a curve point: privacy then holds if either Poseidon or the discrete logarithm problem stays hard.

The protocol specification has the exact encodings: "Computing ρ values and Nullifiers" for the formulas and "Concrete Pseudo Random Functions" for each function.

## The Faerie Gold attack

Why does ρ come from somewhere different in each protocol? Because of an attack the specification calls **Faerie Gold**, after the legends of fairy gold that turns into leaves.

In the original Zerocash design the sender picked ρ freely. A dishonest sender could then create two notes for you with the same ρ but different amounts. Both decrypt correctly and both look valid in your wallet. Since the nullifier depends only on your key and ρ, both notes have the same nullifier, so once you spend one, the other can never be spent. Your wallet showed you money that was never really there.

Each protocol closes this by making it impossible for two notes to share a ρ, or a nullifier:

- **Sprout** derives each new note's ρ from a seed and `h_sig`. Because `h_sig` hashes the transaction's input nullifiers, which are unique on chain, ρ is unique too.
- **Sapling** derives ρ from the note commitment *and* the note's position in the commitment tree. No two notes ever share a position, so no two share a ρ.
- **Orchard** sets each new note's ρ to the nullifier of the note spent in the same Action. That nullifier is unique on chain, so ρ is unique without any cryptographic assumption. Uniqueness of the resulting nullifiers then rests on the discrete logarithm problem. Because an Action always pairs one spend with one output, every new note has a spent note, real or dummy, to take its ρ from.

The specification notes a simpler fix that Zcash deliberately did not use: making wallets remember every ρ they have ever received. That would break a key property, that a spending key alone is enough to recover and spend all your funds.

## Who can recognise a nullifier

To match a nullifier on chain to one of your notes, you need the note and the key the nullifier was derived from.

| Key | Can see incoming notes | Can recognise spends |
|---|---|---|
| Spending key | Yes | Yes |
| Full Viewing Key (Sapling, Orchard, or a unified full viewing key) | Yes | Yes, because it contains `nk` |
| Incoming Viewing Key | Yes | No |
| Sprout viewing key | Yes | No, Sprout nullifiers need the spending key itself |

This is why an exchange can load an [incoming viewing key](../zcash-tech/viewing-keys) to detect deposits without learning when the funds move on, and why an auditor who should see the full balance needs a full viewing key. A balance is the notes received minus the notes spent, and only nullifiers tell you which ones were spent.

Wallets use the same fact when they sync. The compact blocks served by lightwallet servers ([`compact_formats.proto`](https://github.com/zcash/lightwallet-protocol/blob/main/walletrpc/compact_formats.proto)) include the nullifier of every Sapling spend and Orchard Action, so a light wallet can mark its own notes as spent by comparing them with nullifiers it computes locally, without telling the server which notes are its own. See [Zcash Wallet Syncing](../zcash-tech/zcash-wallet-syncing).

## What nullifiers do and don't hide

- **Hidden:** which note was spent, its value, its owner, and the transaction that created it.
- **Visible:** that a spend happened in a given pool. A Sapling transaction shows its number of Spend descriptions, and an Orchard-protocol transaction its number of Actions, each with one nullifier. Wallets pad transactions with dummy spends and outputs so these counts reveal less about the real number of notes spent.
- **Not a secret to keep.** A nullifier is public once it is on chain. Revealing a nullifier *before* spending, for example to prove you hold an unspent note, would link that proof to your later spend. That is why [shielded coinholder voting](../zcash-tech/shielded-coinholder-voting) proves a note's nullifier is *not* in the spent set without revealing it, and why research on [Private Information Retrieval](../zcash-tech/private-information-retrieval) looks at checking nullifiers privately.

## Common mistakes

- **Thinking a nullifier points to the note it spends.** It doesn't. Linking a nullifier to a commitment needs the owner's `nk` (or Sprout spending key).
- **Assuming one nullifier set for all of Zcash.** Each shielded pool has its own, and Ironwood's is separate from Orchard's.
- **Expecting an incoming viewing key to show a full balance.** It sees incoming notes but not spends, so it can overstate what is left.
- **Treating a dummy spend as harmless padding with no data.** Dummy spends publish nullifiers and proofs like real ones, which is what makes them indistinguishable.

## FAQ

**Can two different notes have the same nullifier?**
Not in a valid chain. The Faerie Gold fixes make each note's ρ unique, and the nullifier functions are required to be collision resistant. A transaction that tried to reuse a nullifier would be rejected anyway.

**Does the nullifier set ever shrink?**
No. A nullifier stays in its pool's set for good, because removing it would allow the note to be spent again. Full nodes keep every nullifier ever revealed.

## Sources

- [Zcash Protocol Specification](https://zips.z.cash/protocol/protocol.pdf): sections "Nullifiers", "Nullifier Sets", "Computing ρ values and Nullifiers", "Concrete Pseudo Random Functions" and "Faerie Gold attack and fix"
- [ZIP 224: Orchard Shielded Protocol](https://zips.z.cash/zip-0224), "Notes" and "Nullifiers"
- [ZIP 225: Version 5 Transaction Format](https://zips.z.cash/zip-0225)
- [ZIP 229: Version 6 Transaction Format](https://zips.z.cash/zip-0229), "Separate state"
- [The Orchard Book: Nullifiers](https://zcash.github.io/orchard/design/nullifiers.html)
- [lightwallet-protocol: compact_formats.proto](https://github.com/zcash/lightwallet-protocol/blob/main/walletrpc/compact_formats.proto)

---

## Related Pages

- [Note Commitment Trees and Anchors](./Note_Commitment_Trees_and_Anchors.md) — the tree that records every note, and the anchors spends prove against
- [Orchard](./Orchard.md) — the shielded protocol behind the Orchard and Ironwood pools
- [Sapling](./Sapling.md) — the protocol that tied ρ to a note's position
- [Sprout](./Sprout.md) — Zcash's first shielded protocol
- [Viewing Keys](./Viewing_Keys.md) — which keys can see incoming notes and spends
- [Ironwood](./Ironwood.md) — the pool with its own nullifier set since NU6.3
