<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Road_To_Quantum_Safe_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# The Road to Quantum-Safe Private ZEC, Explained Simply

*From new locks to a new house*

> **As of Dec 20:** NU8 went live on Mainnet on Dec 17, 2026 (block 3,685,000). Ironwood has been live since July 2026. Tachyon is still a proposal. Work is ongoing on the post-quantum solution.

## TL;DR

- Quantum computers could one day break the crypto that's protecting our digital assets. Zcash is already looking at that.
- **Done:** NU8 has introduced **Bonsai** (a quantum resistant signature scheme) for transparent ZEC. Sapling is now exit only. Ironwood (the new private pool) enables fund recovery in the event of a quantum break.
- **Next:** adding post-quantum privacy to shielded payments and launching a new post-quantum shielded pool. ZODL's roadmap covers both of these steps and [ZIP 219](https://zips.z.cash/zip-0219) refers to the new pool.
- **Tachyon** is all about making Zcash more scalable and providing full post-quantum privacy.

---

![Infographic: the road to quantum-safe private ZEC in three steps drawn as houses. Step one, Live now: a house with a bonsai lock on the glass shopfront (NU8, transparent ZEC), an exit-only Sapling door and the Ironwood safe, whose funds can be recovered later (ZIP 2005). A note says Ironwood alone does not make Zcash quantum-safe. Step two, Migration and preparation: the same house with a shield-marked lock, and planned post-quantum encryption inside the existing shielded protocol to protect newly created shielded transactions. Step three, Ultimate goal: a castle for a new shielded pool that protects both the security and the privacy of funds against quantum-capable attackers, with designs in progress including Tachyon, not yet activated. A corner box recommends moving Sapling funds to Ironwood with your wallet, in small steps. The bottom line reads: Status as of Dec 20, 2026: plans and drafts. Sources: ZIP 2005, ZIP 219, ZIP 280, Zcash Community Forum.](/content-images/quantum-safe-roadmap.webp)

## Who is this for

This is a guide for ZEC holders who have heard of Ironwood, Tachyon, Bonsai and the post-quantum updates but aren't quite sure how they all fit together.

<br/>

## The problem in one picture

To illustrate: think of your coins as valuables in a house which is locked up (elliptic curve crypto). A sufficiently powerful quantum computer could crack those locks so we need to upgrade.

The main issues are theft, forgery and the exposure of private payments. Each of those is dealt with in its own right and requires a number of updates.

<br/>

## Where we are today

### Transparent ZEC: Bonsai (live)

NU8 introduced a new type of transparent address. Coins sent to these addresses are protected by **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)), a hash-based signature scheme. Using Bonsai is optional. Legacy addresses still work, you just get the extra protection if you move your coins to a Bonsai address and your wallet supports it. For more info see the [Zcash Foundation announcement](https://forum.zcashcommunity.com/t/60258).

### Sapling: exit-only (live)

After NU8 you can't add any new coins to the Sapling pool, though you can still spend and withdraw the existing Sapling coins ([ZIP 219](https://zips.z.cash/zip-0219)).

### Ironwood: the recoverable pool (live)

Ironwood is Zcash's 4th shielded pool and enables fund recovery in the event of a quantum break via a recovery protocol ([ZIP 2005](https://zips.z.cash/zip-2005)). It's essentially a secure backup.

Two notes from ZIP 2005:
- Ironwood by itself doesn't make the protocol quantum secure. It's just one step in that direction.
- Specifications are still very broad and a number of the design decisions are yet to be finalised.

You can't get your funds back in Sprout, Sapling or Orchard via that method. The plan is to move them into Ironwood.

<br/>

## What comes next

### The three stages

ZODL outlines the transition as a series of network upgrades ([Zcash's Transition to Post-Quantum Security](https://forum.zcashcommunity.com/t/59915)):

1. **Hardening.** Adding post-quantum signatures to transparent transactions, retiring the old shielded pools and getting ready for further upgrades. NU8 is part of that ([ZIP 280](https://zips.z.cash/zip-0280)).
2. **Privacy.** Post-quantum encryption for new shielded transactions.
3. **A post-quantum shielded protocol.** A new shielded pool being launched with security and privacy at its heart. [ZIP 219](https://zips.z.cash/zip-0219) mentions Ironwood and then Tachyon as steps in that direction.

Details and the timeline are still to be worked out, so no dates are available at this stage.

### Where Tachyon fits

Tachyon (Sean Bowe's team) is all about making Zcash more scalable. It does this by reducing transaction sizes by a factor of 100 and preventing validators from having to deal with state that grows ever larger. Full post-quantum privacy is another benefit ([Project Tachyon](https://tachyon.z.cash/)). It also introduces a new way for wallets to sync with the blockchain (oblivious sync; see [Sean Bowe's post](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)). There's more info on the scaling aspect on the [Project Tachyon page](/zcash-tech/project-tachyon).

<br/>

## What you need to do

1. If you've got coins in the Sapling pool then move them over to Ironwood using the wallet migration tool. It's best to do this in small chunks over time as moving everything at once could potentially reveal more information.
2. Wait until your wallet supports the required features for transparent coins. Always check that your wallet is compatible before you make any changes.

<br/>

## Common mistakes

- **"NU8 has made all the private ZEC quantum safe."** NU8 only covers the transparent portion. The shielded portion will be dealt with later.
- **"Ironwood and Tachyon are the same thing."** Ironwood has been running since July 2026. Tachyon is a separate proposal about scalability.
- **"Recoverable means quantum safe."** It only means you can recover your funds. ZIP 2005 makes it clear that Ironwood on its own is not sufficient.
- **"I must move everything now."** You don't need to rush and you don't need to move all your funds at once. You can keep spending your legacy coins and move them whenever you like using your wallet tools.

<br/>

## Glossary

| Term | Plain-English meaning |
|---|---|
| Post-quantum | Built to stay safe even against quantum computers |
| Bonsai | A hash-based signature that protects new transparent addresses (ZIP 274) |
| Ironwood | The newest shielded pool, with notes that can be recovered after a quantum break (ZIP 2005) |
| Sapling | An older shielded pool, now exit-only |
| Tachyon | A proposed scaling design for Zcash with post-quantum privacy as a side effect |
| Oblivious synchronization | A new way for wallets to sync with the chain, used by Tachyon |
| Recovery protocol | A future protocol for getting funds back from Ironwood notes after a quantum break |

<br/>

## Resources

- [ZIP 2005: Ironwood Quantum Recoverability](https://zips.z.cash/zip-2005)
- [ZIP 219: Disabling Addition of New Value to the Sapling Chain Value Pool](https://zips.z.cash/zip-0219)
- [ZIP 280: Deployment of the NU8 Network Upgrade](https://zips.z.cash/zip-0280)
- [ZIP 274: Bonsai, a Post-Quantum Transparent Signature Scheme](https://zips.z.cash/zip-0274)
- [Zcash Community Forum: Zcash's Transition to Post-Quantum Security (ZODL, Dec 4, 2026)](https://forum.zcashcommunity.com/t/59915)
- [Zcash Community Forum: NU8 is live (Zcash Foundation, Dec 17, 2026)](https://forum.zcashcommunity.com/t/60258)
- [Zcash Community Forum: Engineering Behind Ironwood and Beyond (Dec 17, 2026)](https://forum.zcashcommunity.com/t/60255)
- [Project Tachyon](https://tachyon.z.cash/)
- [Sean Bowe: Tachyon, Scaling Zcash with Oblivious Synchronization (Apr 2, 2025)](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)

<br/>

## Related pages

- [NU8, Explained Simply](/zcash-tech/nu8)
- [Bonsai, Explained Simply](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Sapling](/zcash-tech/sapling)
- [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum)
- [Post-Quantum Security](/zcash-tech/post-quantum-security)

_Written by [Olly Okeev](https://x.com/OllyOkeev) for ZecHub._
