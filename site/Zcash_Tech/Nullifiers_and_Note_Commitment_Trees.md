<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Nullifiers_and_Note_Commitment_Trees.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Nullifiers and Note Commitment Trees

A transparent transaction names the output it spends, so every node can see that the output is gone. A shielded transaction can't do that, because naming the note would link the spend to the transaction that created it. Each shielded pool keeps two public records instead:

* The **note commitment tree** holds a commitment to every note ever created in the pool, spent or not.
* The **nullifier set** holds one value, a **nullifier**, for every note that has been spent.

Nobody without the owner's keys can tell which commitment a nullifier belongs to. For a gentler introduction, start with [How a Shielded Zcash Transaction Actually Works](/research/zcash-foundations-series/article-0/article-0-shielded-transaction).

## TL;DR

* A spend proves in zero knowledge that its note is in the tree, and publishes the note's nullifier.
* Nodes reject a nullifier that was already used. That stops double spends.
* The tree root that a spend proves against is its **anchor**. Except in Sprout, it must come from an earlier block.
* Sprout, Sapling, Orchard and Ironwood each have their own tree and their own nullifier set.

## How a shielded spend is checked

1. The wallet picks an anchor and proves that the note's commitment is in the tree under that root. The proof doesn't say which commitment it is.
2. The same proof shows that the nullifier was computed correctly from that note and the owner's key.
3. Nodes check that the nullifier is new. The protocol specification says a nullifier "MUST NOT repeat either within a transaction, or across transactions in a valid block chain".
4. The nullifier joins the pool's set, and the commitments of any new notes are added to the tree.

The tree itself doesn't stop double spends. It is append-only, so a spent note's commitment stays in it.

Wallets also add dummy spends with zero value. The proof skips the tree check for them, but they publish nullifiers that look like any other. Counting nullifiers therefore doesn't count real spends.

## The pools compared

| | Sprout | Sapling | Orchard and Ironwood |
|---|---|---|---|
| Tree depth | 29 | 32 | 32, one tree per pool |
| Most notes the tree can hold | 2^29 (about 537 million) | 2^32 (about 4.3 billion) | 2^32 per pool |
| Key behind the nullifier | Spending key | Nullifier deriving key `nk` | Nullifier deriving key `nk` |
| Nullifier function | SHA-256 compression | BLAKE2s-256 | Poseidon, plus a Pallas curve point |
| What makes each note's ρ unique | A hash that includes the nullifiers spent in the same JoinSplit | The note's position in the tree | The nullifier spent in the same Action |

Orchard and Ironwood are two pools of the same protocol. [ZIP 229](https://zips.z.cash/zip-0229) gives Ironwood separate state.

## Why ρ must be unique

A nullifier is computed from a key and a value tied to the note, called ρ (rho). If a sender could give two notes the same ρ, both could look valid to the recipient but share one nullifier. After spending one, the recipient could never spend the other. The specification calls this the **Faerie Gold** attack. The last row of the table shows how each protocol prevents it.

## Who can see that a note was spent

| Key | Sees incoming notes | Recognises spends |
|---|---|---|
| Sapling, Orchard or Ironwood full viewing key | Yes | Yes, it contains `nk` |
| Incoming Viewing Key | Yes | No |

A balance worked out from an incoming viewing key alone is therefore too high once notes are spent. See [Viewing Keys](/zcash-tech/viewing-keys).

## Choosing an anchor

For Sapling, Orchard and Ironwood, the anchor must be the root of the pool's tree at the end of an earlier block. A transaction therefore can't spend a note that it creates itself.

If a reorganisation removes the anchor's block, the transaction becomes invalid, and its nullifiers may already be public. Draft [ZIP 315](https://zips.z.cash/zip-0315) tells wallets to anchor a few blocks back, with H−3 as its example when the tip is at height H. Going too far back would stop people spending notes they received recently.

In version 5 transactions the transaction ID covers the anchor. In version 6 ([ZIP 229](https://zips.z.cash/zip-0229)) and version 7 ([ZIP 248](https://zips.z.cash/zip-0248)) it doesn't, so a transaction can be re-anchored, with new proofs, and keep its ID.

## What wallets need to sync

To spend a note, a wallet needs its **Merkle path** (or witness): the 32 neighbouring hashes that lead from the note up to the anchor. The path changes as the tree grows. Light wallets get the commitments and nullifiers from [compact blocks](https://github.com/zcash/lightwallet-protocol/blob/main/walletrpc/compact_formats.proto). They can start from a recent tree state instead of from genesis by calling [`GetTreeState`](https://github.com/zcash/lightwallet-protocol/blob/main/walletrpc/service.proto). See [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing).

## What recent upgrades changed

* **NU6.3** added the [Ironwood](/zcash-tech/ironwood) pool with its own tree, anchor and nullifier set. Orchard notes can still be spent, so the Orchard records keep growing.
* **[NU7](/zcash-tech/nu7)** (6 November 2026) ended version 4 transactions. Sprout notes can't be spent without them ([ZIP 2003](https://zips.z.cash/zip-2003)), so the Sprout tree and nullifier set no longer change.
* **[NU8](/zcash-tech/nu8)** (17 December 2026) stopped new value entering Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). NU8 still lets existing Sapling notes be spent, including to new Sapling notes. A separate [proposal](https://forum.zcashcommunity.com/t/60414), not decided as of 30 December 2026, would pause all Sapling transactions from 12 January 2027.

## Sources

* [Zcash Protocol Specification](https://zips.z.cash/protocol/protocol.pdf): "Note Commitment Trees", "Nullifier Sets", "Computing ρ values and Nullifiers", "Merkle Path Validity" and "Faerie Gold attack and fix"
* [ZIP 229](https://zips.z.cash/zip-0229), [ZIP 248](https://zips.z.cash/zip-0248) and [ZIP 258](https://zips.z.cash/zip-0258): Ironwood state and anchors in version 6 and 7 transactions
* [The Orchard Book: Nullifiers](https://zcash.github.io/orchard/design/nullifiers.html)

## Related pages

* [Orchard](/zcash-tech/orchard)
* [Ironwood](/zcash-tech/ironwood)
* [Merkle Trees: How the Blockchain Remembers Every Note](/research/zcash-foundations-series/article-4/article-4-merkle-trees)
