<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Note_Commitment_Trees_and_Anchors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Note Commitment Trees and Anchors

> Every shielded pool keeps an append-only Merkle tree of all the note commitments ever created in it. A spend proves its note is somewhere in that tree by pointing at a past root of the tree, called the anchor, without revealing which leaf it used.

What you'll take away: what a note commitment tree stores, how Sprout, Sapling and the Orchard protocol build theirs, what an anchor is and which anchors a transaction may use, and why wallets have to keep a Merkle path for every note they hold.

Transparent Zcash keeps a set of unspent outputs, like Bitcoin. Shielded Zcash can't, because a list of unspent notes would show which notes are spent. The [Zcash Protocol Specification](https://zips.z.cash/protocol/protocol.pdf) splits the job between two structures instead. The **note commitment tree** records every note that was ever created, spent or not. The **nullifier set** records which notes have been spent, without saying which commitments they belong to (see [Nullifiers](../zcash-tech/nullifiers)). This page is about the first of the two.

Why this matters. A shielded spend has to prove that the note it spends really exists, or anyone could spend money they made up. The tree makes that proof possible without pointing at the note. It is also why a fresh wallet needs the tree's state before it can spend, why light wallets download note commitments during sync, and why every transaction that spends shielded notes carries a 32-byte anchor.

## TL;DR

- Each shielded pool has one global note commitment tree. Every new shielded output adds its note commitment as the next leaf, in block order, and leaves are never removed.
- The tree is append-only, so it does not stop double spends. That is the nullifier set's job.
- An **anchor** is a root of a note commitment tree. A spend proves, in zero knowledge, that its note's commitment is a leaf under that root.
- The anchor must be the root at the end of some earlier block. Wallets usually pick one a few blocks back so a short reorganisation can't invalidate the transaction.
- To build that proof, a wallet needs the note's **Merkle path** (often called a witness), and it has to keep the path up to date as the tree grows.

## Visual analogy

Picture a sports tournament bracket with billions of starting slots. Each new note takes the next empty slot on the left. Every pair of slots is combined into one fingerprint, every pair of fingerprints into another, and so on, until one fingerprint is left at the top: the root.

To prove your note is in the bracket, you show the fingerprints of the opponents along your path to the top. Anyone can recompute the root from them. In Zcash you show them inside a zero-knowledge proof, so the verifier learns that *some* slot leads to the root, not which one. The root you choose to prove against is the anchor.

## What the tree is

The specification ("Note Commitment Trees") defines a note commitment tree as an incremental Merkle tree of fixed depth that stores the note commitments created by JoinSplit, Spend/Output and Action transfers. It describes the tree as playing the role of Bitcoin's UTXO set in expressing "the existence of value and the capability to spend it", with one key difference: it is "not the job of this tree to protect against double-spending, as it is append-only."

How it is built:

1. **Leaves.** When a note commitment is added, it takes the next unused leaf. The leaf's index is the note's **position**. Sapling uses this position when it computes a note's nullifier.
2. **Empty leaves.** Leaves not yet used hold a fixed "uncommitted" value that can never be a real note commitment.
3. **Internal nodes.** Each internal node is a hash of its two children. In Sapling and Orchard the hash also takes the node's layer as input, so nodes at different heights can't be confused.
4. **Root.** The single node at the top summarises the whole tree. Change any leaf and the root changes.
5. **Capacity.** A block must not add commitments that would push a tree past its fixed number of leaves.

| | Sprout | Sapling | Orchard protocol (Orchard and Ironwood pools) |
|---|---|---|---|
| Depth | 29 | 32 | 32 |
| Capacity | 2^29 (about 537 million) notes | 2^32 (about 4.3 billion) notes | 2^32 (about 4.3 billion) notes per pool |
| Leaf | Note commitment | `cmu`, the u-coordinate of the note commitment | `cmx`, the x-coordinate of the note commitment |
| Node hash | SHA-256 compression | Pedersen hash (personalization `Zcash_PH`) with a 6-bit layer prefix | Sinsemilla hash (`z.cash:Orchard-MerkleCRH`) with a 10-bit layer prefix |
| Uncommitted leaf value | All zero bits | 1, which is not the u-coordinate of any Jubjub point | 2, which is not the x-coordinate of any Pallas point |

Sapling and Orchard hashes are 255-bit field elements and Sprout hashes are 256 bits. All of them are encoded as 32 bytes on chain. The Pedersen and [Sinsemilla](https://zcash.github.io/halo2/design/gadgets/sinsemilla.html) hashes were chosen because they can be computed efficiently inside the zero-knowledge circuit that checks the Merkle path. See [Halo](../zcash-tech/halo) for the proof system behind the Orchard protocol.

[ZIP 229](https://zips.z.cash/zip-0229) gives the [Ironwood](../zcash-tech/ironwood) pool, which activated with NU6.3, its own note commitment tree and anchor, separate from the Orchard pool's, even though both pools use the Orchard protocol. The specification applies the same 2^32 capacity rule to the Ironwood tree.

## What an anchor is

The specification ("Transactions and Treestates") defines an anchor as "a Merkle tree root of one of these note commitment trees." For each pool, the state that a block or transaction leaves behind, the note commitment tree plus the nullifier set, is called a **treestate**. Each block starts from the previous block's final treestate and each transaction updates it in turn.

A spend proves two things about the anchor inside its zero-knowledge proof:

- the note's commitment is a leaf of the tree whose root is the anchor, and
- the Merkle path from that leaf to the root is valid.

The proof does not reveal the leaf's position, so the verifier can't tell which note is being spent. For Sapling and the Orchard protocol, the path check is skipped when the spent note's value is zero, which is what lets wallets add dummy spends that are not in the tree.

## Which anchors are valid

The consensus rules ("JoinSplit Transfers", "Spend Transfers" and "Action Transfers" in the specification) set what a transaction may use:

| Pool | Where the anchor is | Allowed anchor |
|---|---|---|
| Sprout | One per JoinSplit description | The final Sprout treestate of an earlier block, or the interstitial treestate left by an earlier JoinSplit in the same transaction |
| Sapling | One per Spend description in v4, one shared field `anchorSapling` from v5 on | The final Sapling treestate of an earlier block |
| Orchard | One field `anchorOrchard` per transaction, present when there are Orchard Actions | The final Orchard treestate of an earlier block |
| Ironwood | One field `anchorIronwood` per transaction, present when there are Ironwood Actions | The final Ironwood treestate of an earlier block |

The Sprout and v4 entries describe the rules while those transactions were valid. [NU7](../zcash-tech/nu7) made version 4 transactions invalid ([ZIP 2003](https://zips.z.cash/zip-2003)), so Sprout notes can't be spent any more. Version 7 transactions, valid since [NU8](../zcash-tech/nu8) ([ZIP 248](https://zips.z.cash/zip-0248)), also carry one anchor for each pool they spend from.

Two consequences are worth knowing:

- **No spending of same-transaction outputs (except Sprout).** Sapling and Orchard-protocol anchors must be roots at the end of an earlier block, so a transaction can't spend a note it creates itself. Sprout needed interstitial treestates because each JoinSplit had to balance on its own, so value was chained from one JoinSplit to the next. Sapling and the Orchard protocol only need the whole transaction to balance, so they don't.
- **No maximum age.** The rule says "some earlier block", not a recent one. An old anchor is still valid, but it can only prove notes that existed by then, so newer notes can't be spent against it. Double spends are still caught, because a nullifier is checked against the nullifier set of the chain the transaction lands in, not the one at the anchor.

## Choosing an anchor

Wallets don't anchor at the newest block. If the chain reorganises past the anchor's block, the anchor no longer exists on the new chain and the transaction becomes invalid. Draft [ZIP 315](https://zips.z.cash/zip-0315) (wallet best practices) recommends anchoring at the trusted confirmation depth, giving the example of height H−3 when the chain tip is at height H. Its rationale weighs three things:

- a deeper anchor survives more reorganisations,
- a shallower anchor lets the wallet spend notes it received more recently, and
- a fixed depth avoids leaking whether the notes being spent were trusted.

A failed transaction does more harm than a delay. Its nullifiers have already been broadcast, which can link it to a later transaction that spends the same notes.

The anchor also says something about the spend: the note being spent existed by the anchor's block. With a fixed anchor depth, the anchor mostly reveals roughly when the transaction was built.

[ZIP 229](https://zips.z.cash/zip-0229) changed where anchors are committed in v6 transactions. In v5 the anchors were part of the data that the transaction ID commits to. In v6 they are part of the authorizing data, alongside the proofs and signatures. ZIP 229 says this lets a transaction be re-anchored to a newer tree root "without changing the transaction ID", and lets a transaction be pre-authorized with spending keys before an anchor is chosen and the proofs are computed. Version 7 works the same way.

## Witnesses: what wallets have to keep

To prove a note is in the tree, a wallet needs the note's **Merkle path**: one sibling hash for each layer, 32 hashes for Sapling and the Orchard protocol. The specification ("Merkle Path Validity") defines how it is checked. The path changes every time new commitments land next to the note's branch, so a wallet must update the path of each unspent note as the chain grows.

This shapes how wallets sync:

- **Compact blocks** from lightwallet servers carry each output's `cmu` (Sapling) or `cmx` (Orchard protocol), plus the size of each pool's tree at the end of the block ([`compact_formats.proto`](https://github.com/zcash/lightwallet-protocol/blob/main/walletrpc/compact_formats.proto)). A light wallet adds the commitments to its own copy of the tree, so the server never learns which notes belong to the wallet.
- **`GetTreeState`** returns the Sapling, Orchard and Ironwood tree state at a block, so a new wallet can start from its birthday height instead of from genesis. **`GetSubtreeRoots`** returns the roots of completed subtrees, which lets a wallet fill in the parts of the tree it doesn't care about without downloading every commitment ([`service.proto`](https://github.com/zcash/lightwallet-protocol/blob/main/walletrpc/service.proto)).
- The [`shardtree`](https://github.com/zcash/incrementalmerkletree/tree/main/shardtree) Rust crate, used by Zcash wallets, keeps only the nodes needed for the wallet's own notes, and can accept parts of the tree out of order and roll back to a checkpoint after a reorganisation.

See [Zcash Wallet Syncing](../zcash-tech/zcash-wallet-syncing) for the whole sync process.

## Tree roots in block headers

Tree roots are also committed in block headers, so a light client can check what a server tells it:

- From Sapling until Heartwood, the header field `hashFinalSaplingRoot` was the root of the Sapling tree at the end of the block.
- [ZIP 221](https://zips.z.cash/zip-0221) (Heartwood) replaced it with the root of a chain history tree. Each node of that tree records the earliest and latest Sapling roots of the blocks it covers, and since NU5 the Orchard roots too. [ZIP 258](https://zips.z.cash/zip-0258) adds the Ironwood roots from NU6.3.
- [ZIP 244](https://zips.z.cash/zip-0244) (NU5) renamed the field `hashBlockCommitments`, a hash of that history root together with a commitment to the block's authorizing data.

## Common mistakes

- **Thinking the note commitment tree only holds unspent notes.** It holds every note ever created in the pool. Spent notes stay in the tree, and only the nullifier set shows that they are spent.
- **Thinking the anchor shows which note is spent.** The anchor is a public root shared by every note in the pool at that height. The proof hides the position.
- **Using one anchor for all pools.** Each pool has its own tree and its own anchor field. A transaction that spends from both the Orchard and Ironwood pools carries two anchors.
- **Anchoring at the chain tip.** A one-block reorganisation can then invalidate the transaction after its nullifiers are already public.
- **Restoring a wallet without its tree state.** A wallet can find its notes with viewing keys alone, but it can't spend them until it has rebuilt their Merkle paths.

## FAQ

**Does the tree ever shrink or get pruned?**
Not at the consensus level. It is append-only, and leaf positions never change. Software can store less of it, which is what `shardtree` does for wallets.

**What happens when a tree is full?**
A block that would add commitments past the tree's capacity is invalid. With 2^32 leaves, the Sapling and Orchard-protocol trees each have room for about 4.3 billion notes.

**Why do dummy spends work if they are not in the tree?**
In Sapling and the Orchard protocol the proof only checks the Merkle path when the spent note's value is nonzero. A zero-value dummy spend still publishes a nullifier and a proof, so it looks like a real spend.

## Sources

- [Zcash Protocol Specification](https://zips.z.cash/protocol/protocol.pdf): sections "Transactions and Treestates", "JoinSplit Transfers and Descriptions", "Spend Transfers, Output Transfers, and their Descriptions", "Action Transfers and their Descriptions", "Note Commitment Trees", "Merkle Path Validity", "Constants", "Merkle Tree Hash Function" and "Block Header Encoding and Consensus"
- [ZIP 221: FlyClient - Consensus-Layer Changes](https://zips.z.cash/zip-0221)
- [ZIP 229: Version 6 Transaction Format](https://zips.z.cash/zip-0229), "Separate state" and "Anchor commitment (version 6)"
- [ZIP 248: Extensible Transaction Format](https://zips.z.cash/zip-0248) (version 7)
- [ZIP 2003: Disallow version 4 transactions](https://zips.z.cash/zip-2003)
- [ZIP 244: Transaction Identifier Non-Malleability](https://zips.z.cash/zip-0244), "Block Header Changes"
- [ZIP 258: Deployment of the NU6.3 Network Upgrade](https://zips.z.cash/zip-0258)
- [ZIP 315: Best Practices for Wallet Implementations](https://zips.z.cash/zip-0315) (draft), "Anchor selection"
- [lightwallet-protocol: compact_formats.proto](https://github.com/zcash/lightwallet-protocol/blob/main/walletrpc/compact_formats.proto) and [service.proto](https://github.com/zcash/lightwallet-protocol/blob/main/walletrpc/service.proto)
- [The Orchard Book: Commitment tree](https://zcash.github.io/orchard/design/commitment-tree.html)
- [The halo2 Book: Sinsemilla](https://zcash.github.io/halo2/design/gadgets/sinsemilla.html)
- [incrementalmerkletree: shardtree](https://github.com/zcash/incrementalmerkletree/tree/main/shardtree)

---

## Related Pages

- [Nullifiers](./Nullifiers.md) — the other half of a shielded spend: how Zcash marks a note as spent
- [Sapling](./Sapling.md) — the protocol that introduced the depth-32 tree and shared anchors
- [Orchard](./Orchard.md) — the protocol behind the Orchard and Ironwood pools
- [Ironwood](./Ironwood.md) — the pool with its own note commitment tree since NU6.3
- [Zcash Wallet Syncing](./Zcash_Wallet_Syncing.md) — how wallets download commitments and keep their witnesses current
