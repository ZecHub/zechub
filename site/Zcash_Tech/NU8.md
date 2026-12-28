<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8, Explained Simply

*New locks for the Zcash house*

> **Status as of December 19, 2026:** NU8 activated on Mainnet at block **3,685,000** on December 17, 2026 at 03:33 UTC (the evening of December 16 in US time zones). [ZIP 280](https://zips.z.cash/zip-0280) set this height on December 13, 2026; it still has Draft status. NU8 activated on Testnet at block 4,726,000.

## TL;DR

- NU8 is the latest Zcash [network upgrade](/start-here/network-upgrades). Its job is to prepare Zcash for quantum computers.
- Transparent ZEC gets a new kind of address. Coins sent there can only be spent with **Bonsai**, a signature built from hash functions.
- The **Sapling** pool becomes exit-only. You can still spend and move Sapling coins, and new coins can no longer enter.
- Transactions get a new format, **v7**. The older formats keep working.
- Blocks stay at 25 seconds. NU8 activated on Mainnet at block 3,685,000 on December 17, 2026.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Who is this for

- Newcomers who saw "NU8" or "quantum-safe Zcash" in the news and want the short version
- Anyone who keeps ZEC on a transparent address, a Sapling address or a hardware wallet
- Writers and moderators who need one page to link to

<br/>

## The Zcash house

Picture Zcash as a house with three doors.

- **The glass shopfront** is the transparent side. Transparent `t` addresses work like Bitcoin, and everyone can look inside. Press estimates count roughly 7.45 million ZEC there whose public keys are already exposed ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **The side door** is [Sapling](/zcash-tech/sapling), the older shielded pool.
- **The safe** is [Ironwood](/zcash-tech/ironwood), the newer shielded pool. Its notes can move into a future post-quantum protocol.

A large quantum computer could one day pick the old locks, because they rely on elliptic-curve math. No such machine exists today. Zcash developers prefer to change the locks early, while nobody is trying the handle.

<br/>

## What NU8 changes

### A new lock for the shopfront

Today a transparent coin is spent with an ECDSA signature. A quantum computer could forge it. NU8 adds a new kind of address whose coins are spent with **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai is built only from hash functions, and researchers know of no quick quantum attack on a good hash. A hardware wallet signs with it in seconds. The rules for putting it into Zcash are in [ZIP 273](https://zips.z.cash/zip-0273).

Old transparent coins keep working and are spent as they are today. Only coins sent to the new kind of address get the new protection, so people will need to move their coins once wallets support it.

The Bonsai design is still under review and has not had an independent security audit yet.

### Sapling becomes exit-only

After NU8 nothing new can enter the Sapling pool ([ZIP 219](https://zips.z.cash/zip-0219)). You can still spend Sapling coins, send them between Sapling addresses and move them out to Ironwood or elsewhere. Miners can no longer receive block rewards in Sapling.

The reason is that Sapling notes cannot be recovered after a quantum break. Closing the entrance stops the pool from growing and lets developers focus on Ironwood. Zcash has done this before. Sprout was closed to new coins at Canopy, and Orchard at NU6.3.

Your Sapling coins are not frozen by NU8. A separate proposal would pause all Sapling spending from January 12, 2027. It is not decided yet. See [Moving ZEC Out of Sapling](/using-zcash/moving-out-of-sapling) for what to do before then.

### A new transaction format, v7

A transaction is like a shipping box with compartments. The v7 format ([ZIP 248](https://zips.z.cash/zip-0248)) comes with an agreed list of compartments, and developers can add new ones later without redesigning the box. Formats v5 and v6 stay valid, and nodes accept all three.

### Smaller items

- ZIP 280 also lists the Network Sustainability Mechanism removal rules ([ZIP 233](https://zips.z.cash/zip-0233)), explicit fees ([ZIP 2002](https://zips.z.cash/zip-2002)) and a funding change ([ZIP 1018](https://zips.z.cash/zip-1018)) that creates a new lockbox for a future development and legal defense fund and moves 50,000 ZEC of Zcash Community Grants funds into the Network Sustainability Mechanism.
- Developers identify the upgrade by its consensus branch ID, `0x42E13092`.

<br/>

## What NU8 does not do

- It does not make the shielded pools fully post-quantum. That pool comes in a later step, and NU8 prepares the ground for it.
- It keeps blocks at 25 seconds, the speed set by [NU7](/zcash-tech/nu7) on November 6, 2026. The idea of 20-second blocks was dropped.

<br/>

## What you need to do

### If you hold ZEC

Right now, nothing. When your wallet releases an update with NU8 support:

1. Update your wallet.
2. Move transparent coins to your new post-quantum address.
3. Move Sapling coins to Ironwood with the migration tool your wallet offers.

Old transparent coins stay spendable, so there is no need to rush those. Sapling is different: a pause is proposed for January 12, 2027, so [move Sapling coins](/using-zcash/moving-out-of-sapling) before then.

### If you build a wallet

NU8 is active on Mainnet, so the branch ID and the activation height are fixed. Add support for receiving on the new addresses, balances, signing, Ledger and Keystone firmware, migration tools and protection against reusing one-time keys.

### If you run a node

NU8 has been active since block 3,685,000. Node releases without NU8 Mainnet support stopped before that height and are cut off from the network, so upgrade if you have not yet.

- **Zebra**: Prefer [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (or 8.0.0). Both follow NU8. Supported until block 3,777,123 (~12 January 2027).
- **Zakura**: Prefer [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (or 1.10.1 / 1.10.0). All support Mainnet NU8. Support window ends around block 3,728,739 (late December 2026).
- **lightwalletd**: Upgrade to [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). v0.6.3 and earlier cannot parse V7 transactions and stop syncing at block 3,685,000.

### If you run an exchange or a mining pool

Block rewards can no longer be paid to Sapling, and shielding new coins into Sapling stops working. Plan for Ironwood or transparent payout addresses and for the new address type.

<br/>

## The coinholder poll

An independent coinholder poll ran from December 5 until 8 a.m. EST on December 8, 2026 (the [announcement](https://x.com/ZakuraZcash/status/2129364079995478024) came from Zakura). It asked three questions: hash-based signatures for transparent transactions, a temporary Ironwood pause if a vulnerability is proven, and turning off deposits into Sapling. About 1.63 million ZEC took part, and each answer got more than 99.5% "yes" ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

The poll is non-binding. ZODL backed the aims of all three measures and did not endorse the poll itself, and it notes that Sapling deposits are already in the draft NU8 scope ([ZODL's position on the Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Developers coordinate the upgrade through ZIPs. The Ironwood pause was only a poll question for an emergency, and NU8 has no such switch. See [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting).

<br/>

## Common mistakes

- **"NU8 makes all of Zcash quantum-proof."** It covers the transparent side and starts closing Sapling. A fully post-quantum shielded pool is a later step.
- **"My old t-address becomes safe by itself."** Only coins moved to a new post-quantum address get the protection.
- **"NU8 froze my Sapling coins."** Spending and migration keep working after NU8. A pause from January 12, 2027 is proposed separately and is not decided yet.
- **"The poll decided NU8."** The poll was non-binding. ZIPs and the developers set the upgrade.
- **"Bonsai is ZIP 248."** Bonsai is ZIP 274. ZIP 248 is the transaction format.
- **"Blocks get faster again."** Blocks stay at 25 seconds.

<br/>

## Glossary

| Term | Plain-English meaning |
|---|---|
| NU8 | The latest Zcash network upgrade (activated on Mainnet at block 3,685,000), defined in ZIP 280 |
| Post-quantum | Designed to resist attacks by a large quantum computer |
| Bonsai | A signature scheme built from hash functions, for transparent coins (ZIP 274) |
| Transparent address | A public address, starting with `t`, that works like a Bitcoin address |
| Sapling | The older shielded pool, becoming exit-only |
| Ironwood | The newer shielded pool, the home for private ZEC |
| v7 transaction | The new transaction format from ZIP 248 |
| Consensus branch ID | The number that identifies a set of network rules |

<br/>

## Resources

- [ZIP 280: Deployment of the NU8 Network Upgrade](https://zips.z.cash/zip-0280)
- [ZIP 273: Post-Quantum Transparent Protocol](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, a Post-Quantum Transparent Signature Scheme](https://zips.z.cash/zip-0274)
- [ZIP 219: Disabling Addition of New Value to the Sapling Chain Value Pool](https://zips.z.cash/zip-0219)
- [ZIP 248: Extensible Transaction Format](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: ZODL's Position on the Independent Coinholder Poll](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: coinholder poll announcement on X (Dec 5, 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Zcash holders back post-quantum upgrades in near-unanimous vote (Dec 8, 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Zcash holders back three quantum security measures](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Zcash developers unveil Bonsai (Dec 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Related pages

- [NU7](/zcash-tech/nu7)
- [Bonsai, Explained Simply](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Moving ZEC Out of Sapling](/using-zcash/moving-out-of-sapling)
- [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum)
- [Post-Quantum Security](/zcash-tech/post-quantum-security)
- [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting)
- [Zcash Network Upgrades](/start-here/network-upgrades)

_Written by [Olly Okeev](https://x.com/OllyOkeev) for ZecHub._
