<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sprout

> Zcash launched on October 28, 2016, with the Sprout shielded pool.

> **Warning:** NU7 activated on mainnet at height 3,543,405 on 6 November 2026 (UTC; see [ZIP 259](https://zips.z.cash/zip-0259)). Since then, ZEC in the Sprout pool remains unspendable because version 4 transactions are no longer valid (ZIP 2003). For background on recovery options, read [Recovering funds](../using-zcash/recovering-funds).

## TL;DR

* Sprout launched Zcash, live since the genesis block on October 28, 2016.
* It shipped the first practical zk-SNARK shielded transactions: sender, receiver, and amount stay hidden, and the network can verify the transaction.
* Its public parameters came from the Ceremony, a six-person setup that stays safe if any one participant destroys their secret piece.
* Sprout is the baseline for every later upgrade. ZIP 200 labels its rules as consensus branch ID 0.
* Since NU7, ZEC left in the Sprout pool is unspendable. The coins were not burned. See [Recovering funds](/using-zcash/recovering-funds).

## Core Explanation

What you'll take away: Sprout is where Zcash began, the first time private, verifiable money ran on a live blockchain.

Sprout is the original launch of the Zcash network, not a later [network upgrade](../start-here/network-upgrades). It went live at the genesis block on October 28, 2016. No numbered ZIP defines Sprout: the ZIP process started later with Overwinter, so Sprout is described by the original Zcash Protocol Specification and the Zerocash construction it was built on. The [Electric Coin Company](../zcash-organizations/electric-coin-company) (then the Zerocoin Electric Coin Company), led by Zooko Wilcox, built and shipped it. Sprout introduced the first practical zk-SNARK shielded transactions and the original shielded pool, so people could send ZEC with the sender, receiver, and amount hidden while the network still checked that the balances added up. The name signaled a young, budding chain that the team expected to grow.

Why this matters. Every public blockchain before Sprout put your payments on display: anyone could see who paid whom and how much. Sprout was the first live, permissionless network to hide those details and still prove no one was cheating. That matters for ordinary financial privacy, the kind you expect from cash or a bank statement no one else can read. It also proved that strong on-chain privacy could work in practice, beyond a paper design. The trusted-setup Ceremony that made it possible became a reference point for later cryptography work, and the slow, memory-heavy proving system Sprout shipped with is exactly what pushed the team to build Sapling two years later.

### First shielded pool

Sprout created two kinds of addresses. Transparent addresses (t-addresses) work like Bitcoin, with the details visible on the public ledger. Shielded addresses (z-addresses) send funds into the Sprout [shielded pool](../using-zcash/shielded-pools), where the sender, the receiver, and the amount stay hidden. The trick is [zk-SNARKs](../zcash-tech/zk-snarks), zero-knowledge proofs that let a transaction show it is valid, with no double spend and balances that add up, without revealing any of the details. Sprout was the first time this ran in production on a live cryptocurrency.

![Transparent transactions expose sender, receiver, and amount, while Sprout shielded transactions hide all three yet stay verifiable](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### The Ceremony

The zk-SNARKs in Sprout needed a set of public parameters, and generating them safely required a one-time setup called the Ceremony. Six participants in separate, distant locations each generated a secret piece, called toxic waste. If anyone ever reassembled all the pieces, they could forge ZEC out of nothing. The design turned that risk into a simple rule: as long as at least one participant destroyed their piece, the full secret could never be rebuilt, so counterfeiting stayed impossible. The participants who have been named publicly include Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh, Peter Todd, and Derek Hinch of NCC Group. One participant chose to stay anonymous.

The ceremony's published transcript later turned out to matter. In 2018 a flaw was found in the setup procedure of BCTV14, the proving system Sprout used: the transcript held extra values that could have been used to forge proofs. The Sapling upgrade fixed it, it was disclosed in 2019, and no sign of counterfeiting was found. See [Sprout Counterfeiting Vulnerability](../zcash-tech/sprout-counterfeiting-vulnerability).

![The Ceremony: six participants generate private shards, then destroy the toxic waste, leaving only the public Sprout parameters](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### The origin

Sprout is the baseline that every later change builds on. When the network-upgrade mechanism arrived with Overwinter, it labeled the original rules as consensus branch ID 0, which simply means no upgrade has been applied yet. Everything since then (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6, and onward) sits on the chain Sprout started. The launch was announced in August 2016 for an October 28 genesis; the Ceremony ran in the weeks before, and the genesis block's hardcoded timestamp reads October 28, 2016, at 07:56 UTC.

![Timeline from the August 2016 announcement through the parameter Ceremony to the October 28, 2016 Sprout launch](/content-images/sprout-timeline-348766352a.webp)

## Visual / Analogy

Sprout works like the first post office with glass walls. Everyone can watch letters go in and come out, and everyone can check that each stamp was paid for. Nobody can read the names on the envelopes or see what is inside.

The Ceremony works like a master stamp mold cut into six pieces and handed to six people in different cities. Each person melts their piece when the job is done. If even one piece is gone, nobody can rebuild the mold and print fake stamps.

## Common Mistakes

- **Calling Sprout a network upgrade.** Sprout is the launch itself. It has been active since block 0, so it has no activation height.
- **Looking for a Sprout ZIP.** The ZIP process started later with Overwinter. Sprout is described by the Zcash Protocol Specification and the Zerocash construction.
- **Thinking you had to trust all six Ceremony participants.** One honest participant who destroyed their piece is enough to rule out forged ZEC.
- **Assuming your wallet uses the Sprout pool today.** Most wallets use newer shielded pools from Sapling onward.
- **Expecting to move ZEC out of Sprout after NU7.** Version 4 transactions are no longer valid, so Sprout funds cannot be spent on the current network.

## Glossary

| Term | Plain-English meaning |
|---|---|
| zk-SNARK | A zero-knowledge proof that shows a transaction is valid without revealing the sender, receiver, or amount |
| Shielded pool | The private side of Zcash where amounts and parties are hidden. The Sprout pool was the first one |
| z-address and t-address | A z-address is shielded and keeps details private. A t-address is transparent and shows details on the public ledger |
| The Ceremony | The 2016 multi-party setup that generated Sprout's public parameters and then discarded the toxic waste |
| Toxic waste | The secret key pieces from the Ceremony that had to be destroyed so ZEC could not be forged |
| Consensus branch id 0 | The label for Sprout's rules, meaning the baseline before any network upgrade |

## FAQ

Does Sprout change my ZEC or my privacy today? No. Sprout is history, the launch that started the chain your ZEC lives on. Your coins and your privacy today depend on the wallet and shielded pool you use now, not on anything you need to do about Sprout.

Why is there no ZIP number for Sprout? The ZIP process began later, with the Overwinter upgrade. Sprout is the original launch, described by the Zcash Protocol Specification and the Zerocash construction it was based on. ZIP 200 only mentions Sprout in hindsight, as consensus branch ID 0, the baseline before any upgrade.

Did I need to trust the six people in the Ceremony? The setup was built so you only needed one of them to be honest. Each held a secret piece, and as long as a single participant destroyed theirs, the full secret could never be rebuilt, and no one could forge ZEC. Five participants have been named publicly, and one stayed anonymous.

Is the Sprout pool the one my wallet uses now? Probably not. Sprout was the first shielded pool, but later upgrades such as Sapling introduced a faster shielded design, and most wallets use newer pools today. Sprout still matters as the work that proved private, verifiable transactions could run on a live network.

What made Sprout different from Bitcoin? Bitcoin puts every payment on a public ledger where amounts and addresses are visible. Sprout added shielded transactions that hide the sender, receiver, and amount while still letting the network confirm the transaction is valid. It kept transparent addresses too, so both styles live on the same chain.

## Test your understanding

Sprout is often called a network upgrade with an activation height. Why is that not quite right?

<details>
<summary>Answer</summary>

Sprout is the original launch of Zcash, not a later upgrade. It has been active since the genesis block (block 0) on October 28, 2016, so there is no activation height to point to. The network-upgrade mechanism came later and labeled Sprout's rules as consensus branch ID 0, the baseline before any upgrade.
</details>

### Resources

[ZIP 200: Network Upgrade Mechanism](https://zips.z.cash/zip-0200)

[Zcash network upgrades](https://z.cash/upgrade/)

[Electric Coin Company: Zcash Sprout launch](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: The Design of the Ceremony](https://electriccoin.co/blog/the-design-of-the-ceremony/)

### See also

[Shielded Pools](../using-zcash/shielded-pools)

[zk-SNARKs](../zcash-tech/zk-snarks)

[Sprout Counterfeiting Vulnerability](../zcash-tech/sprout-counterfeiting-vulnerability)

[Zcash Network Upgrades](../start-here/network-upgrades)

[What is ZEC and Zcash](../start-here/what-is-zec-and-zcash)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

## Related Pages

- [Overwinter](/zcash-tech/overwinter): the first network upgrade after Sprout.
- [Sapling](/zcash-tech/sapling): the faster shielded design that followed Sprout.
- [zk-SNARKs](/zcash-tech/zk-snarks): the proofs that make Sprout transactions private and verifiable.
- [Shielded Pools](/using-zcash/shielded-pools): how the Sprout pool compares with the pools in use today.
- [NU7](/zcash-tech/nu7): the upgrade that ended spending from the Sprout pool.
- [Recovering Funds](/using-zcash/recovering-funds): background on options for old balances.

---

Series: [Network Upgrades index](../start-here/network-upgrades) · Next: [Overwinter](../zcash-tech/overwinter)
