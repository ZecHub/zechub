<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslink Protocol

## TL;DR

* The Crosslink protocol is a proposed design for Zcash's hybrid Proof-of-Work/Proof-of-Stake (PoW/PoS) stage. It integrates PoW with a Byzantine Fault Tolerance (BFT) protocol, enabling assured finality as long as either PoW or PoS remains secure.
* Hybrid PoS introduces notaries who validate blocks based on staked ZEC — initially static, later elected based on staked ZEC.
* Crosslink aims to provide two ledgers: a **finalized ledger (LOG_fin)** for rollback safety, and a **lower-latency ledger (LOG_ba)** that extends it by no more than *L* blocks.
* A **Safety Mode** activates if the finalized ledger falls behind by more than *L* blocks: PoW continues, but economic activities pause until the issue is resolved.
* Under the current proposal, each block reward would be split 40% to miners, 40% to proof-of-stake rewards (36% to stakers, 4% to finalizers) and 20% to the Dev Fund. No new coins are created.
* The protocol is being developed by Shielded Labs, with a roadmap for integrating Crosslink 2* into Zcash's Zebra client.
* Crosslink is not active on Zcash mainnet. It runs on Shielded Labs' Feature Net, a test network anyone can join. See "Where Crosslink stands" below.

## Core Explanation

### Introduction: Zcash Hybrid PoS and the Crosslink Protocol

The Crosslink Protocol is a landmark development in Zcash evolution, steering it towards a **Hybrid Proof-of-Stake (PoS)** and **Proof-of-Work (PoW)** model. Traditional PoW, while reliable for ensuring network security, faces criticism for energy consumption and centralization risks associated with industrial mining. Crosslink introduces a hybrid system, merging the proven robustness of PoW with the efficiency and governance advantages of PoS.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

This transition aligns with global trends in blockchain innovation, where projects are shifting to environmentally sustainable and decentralized mechanisms. Crosslinks' dual consensus model ensures Zcash maintains its strong cryptographic privacy guarantees while evolving to meet contemporary challenges.

The hybrid Proof-of-Stake (PoS) approach combines traditional Proof-of-Work (PoW) with PoS, aiming to address vulnerabilities like 51% attacks while maintaining decentralization and reducing energy consumption. Hybrid PoS introduces notaries who validate blocks based on staked ZEC. This mechanism is designed to improve chain security and checkpoint validation, offering a more robust alternative to pure PoW systems.

### Why Hybrid PoS/PoW as first test?

* It makes progress towards pure PoS.
* It enables concurrent mining and staking use cases and ecosystem crossover.
* It mitigates possible security issues with the PoS protocol until it has greater validator stake and confidence.
* The general approach has been demonstrated by Ethereum in Production.

### What Crosslink is

The Crosslink protocol is a proposed design for Zcash's hybrid Proof-of-Work/Proof-of-Stake (PoW/PoS) stage. It integrates PoW with a Byzantine Fault Tolerance (BFT) protocol, enabling assured finality as long as either PoW or PoS remains secure. The design aims to strengthen network security and decentralization by incorporating staked validation while maintaining miner participation. A key feature of the proposal, called Crosslink 2, simplifies the architecture by unifying BFT proposers and miners. This streamlined approach minimizes structural changes and allows the use of a "dummy" BFT layer, making it easier to prototype and deploy while maintaining high-security standards.

The implementation plan includes a roadmap with estimated engineering costs for integrating Crosslink 2* into Zcash's Zebra client. This phased deployment focuses on balancing stakeholder incentives, reducing disruption, and aligning with Zcash goals for scalability, usability, and decentralization. Growing confidence in the protocol's robust security properties further solidifies its potential as a key step in Zcash evolution. By addressing energy efficiency and enhancing consensus mechanisms, Crosslink offers a forward-looking solution to evolving blockchain challenges. For more details, refer to the [GitHub repository](https://github.com/ShieldedLabs/zebra-crosslink) and the [Zcash Community Forum](https://forum.zcashcommunity.com).

### Aims and Objectives of Crosslink

The Crosslink Protocol is designed to address several strategic goals crucial for the future of Zcash:

1. **Decentralization**:
   * By incorporating PoS, Zcash reduces reliance on specialized PoW hardware (ASICs), which often concentrates mining power among a few large operators.
   * PoS allows participation from a broader community, where coinholders stake their assets to secure the network, ensuring a more distributed consensus.
   * By introducing staked validation, the protocol ensures that economic participants play an active role in consensus, reducing reliance on mining alone.
2. **Enhanced Governance**:
   * Coinholders gain voting rights through staking, enabling them to influence decisions about network upgrades, funding allocations, and ecosystem priorities. This democratic mechanism aligns the protocol's evolution with community interests.
3. **Energy Efficiency**:
   * Transitioning partially to PoS significantly lowers energy demands, aligning Zcash with global sustainability initiatives. PoS is inherently less resource-intensive compared to the computationally heavy PoW. Hybrid systems aim to lower energy use compared to PoW-only systems while maintaining high security.
4. **Economic Security and Sustainability**:
   * Combining PoW and PoS diversifies the economic incentives for network participants, ensuring robust security without over-reliance on a single mechanism.
   * Staking also introduces a predictable reward model for participants, creating an attractive proposition for long-term investors.
5. **Increased Security**: Crosslink aims to enhance the resilience of the network against chain reorganization attacks by integrating PoS alongside PoW.

## Visual / Analogy

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Think of a parcel service that issues two different documents for the same delivery. The first is a tracking scan: it appears quickly, tells you where the parcel most likely is, and is occasionally corrected. The second is a signed delivery receipt: it arrives later, but once it exists nobody disputes it.

The lower-latency ledger is the tracking scan, and the finalized ledger is the signed receipt. Both describe the same chain of events; they differ in how quickly they appear and how firmly they hold.

Safety Mode is what the depot does when signed receipts stop arriving while scans keep piling up. Parcels still move through the building — but the office stops paying out against scans alone until the signatures catch up.

## Deep Dive

### Security and Performance Goals of Crosslink

The Crosslink protocol aims to provide two types of ledgers for Zcash: a **finalized ledger (LOG_fin)** and a **lower-latency ledger (LOG_ba)**. The finalized ledger ensures rollback safety under reasonable assumptions about either the Byzantine Fault Tolerance (BFT) or blockchain (BC) protocol. It is designed to remain live and secure even under network partitions, with a latency slightly more than double that of the current Zcash blockchain for equivalent block confirmations.

The lower-latency ledger extends the finalized ledger by no more than *L* blocks. It ensures rollback safety under the blockchain protocol alone and maintains latency and security no worse than the existing Zcash model. In the streamlined Crosslink 2* design, the lower latency ledger simplifies development and adoption by functioning as a PoW chain.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

### Bounded Availability and Safety Mode

Crosslink incorporates a **Safety Mode** to address risks associated with the lower-latency ledger running far ahead of the finalized ledger. This prevents discrepancies, such as imbalanced account states or unverified security gaps in temporary solutions by service providers. Safety Mode is activated if the finalized ledger falls behind by more than a constant *L* blocks. During this state, the blockchain continues PoW operations (ensuring basic security), but economic activities are paused until the issue is resolved. This mechanism is designed to recover from exceptional conditions like major attacks while supporting governance-based rollback policies.

### Technical Details and Deployment

The Crosslink Protocol is being actively developed and deployed by Shielded Labs in collaboration with key ecosystem partners such as ZODL. The protocol's implementation includes:

* Establishing secure staking mechanisms for PoS participants.
* Modifying the reward structure to balance incentives between miners and stakers.
* Ensuring backward compatibility and a seamless user experience during the transition.
* Notary System: The protocol incorporates notaries who sign off on blocks. Initially, static notaries are used, transitioning to a dynamic system where notaries are elected based on staked ZEC.
* Activation Logic: The introduction of Crosslink requires changes to the Zcash consensus rules, including defining the stake distribution process and updating network protocol rules to support hybrid consensus.
* Phased Deployment: The protocol will roll out in stages to ensure network stability and community adaptation. Initial phases focus on technical implementation, followed by governance integration for selecting notaries.

The earlier prototype and its documentation are in the [zebra-crosslink repository on GitHub](https://github.com/ShieldedLabs/zebra-crosslink), retired on 12 November 2026, and [The zebra-crosslink Book](https://shieldedlabs.github.io/zebra-crosslink/). Current work is described in the next section.

### Where Crosslink stands

Crosslink is still a proposal. Shielded Labs' [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) says it "would need to go through the standard Zcash governance process" before it could activate on mainnet.

What exists today is the **Feature Net**: a test network run by Shielded Labs, with its own test coin, cTAZ, where anyone can mine, stake and run a finalizer. [Version 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), released on 1 October 2026, started as plain proof-of-work and switched Crosslink on in stages: staking from block 20,736, the first roster of finalizers taken at block 34,560, and BFT finality from block 36,288 ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/librustzcash/zcash_primitives/src/bft.rs#L546-L555)). Later releases upgrade the same network: [version 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) at PoW height 55,296, [version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 November 2026) at height 165,000, and [version 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 November 2026) at block 189,000. Versions [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 November), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 December), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 December) and [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 December 2026) followed on the same network with no new upgrade heights, each able to talk to nodes on the version before it. Version 22 upgrades the node's database the first time it starts, so take a backup before updating. It stops at block 342,376, around 7 January 2027. Starting with [version 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), each version stops running two weeks after it ships, so always run the [latest release](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest).

A few things on this page have moved since it was written:

* **The role called a notary here is called a finalizer** in Shielded Labs' software and release notes. Stakers delegate coins to a finalizer, and the finalizers with the most stake vote to finalize blocks.
* **The code has moved.** The zebra-crosslink repository above was retired on 12 November 2026, and its README now points to [Shielded Labs' Crosslink page](https://shieldedlabs.net/crosslink). Feature Net releases come from [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), and the design is written up in the [Crosslink book](https://shieldedlabs.github.io/crosslink_book/).
* **Staking uses the Ironwood pool.** The [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) still says holders stake from Orchard, but Orchard has been spend-only since [Ironwood](/zcash-tech/ironwood) activated, and Shielded Labs has confirmed that staking now happens from Ironwood. Stakers disclose only their stake size, rounded to powers of 10.
* **The reward split is fixed in the current proposal,** not phased in over time: 40% to miners, 40% to proof-of-stake rewards (split 90/10 between stakers and finalizers, so 36% and 4%), and 20% to the Dev Fund.
* **Finality timing isn't decided.** Something like 10 blocks is a reasonable example, but Shielded Labs hasn't committed to a number. Crosslink is built as a safety mechanism first; faster finality is welcome but secondary.
* **Misbehaving finalizers are handled by users.** The design relies on user-activated slashing: users can coordinate a hard fork that burns all stake delegated to a misbehaving finalizer, so stakers share responsibility for the finalizer they choose. Shielded Labs has drafted a feature in its software to make that coordination easy.

These points were checked with Shielded Labs in December 2026 and are also covered in [a forum explainer reviewed by Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102).

To try it yourself, follow the [Crosslink Feature Net](/guides/crosslink-feature-net) guide. To watch the network without running anything, open the Crosslink tab on [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink).

## Practical Implications

### Impact on PoW Miners' Revenue

Crosslink keeps PoW miners in place and changes how the block reward is shared:

* **Reduced Block Rewards**:
  * Under the current proposal, miners would receive 40% of each block reward, with another 40% going to proof-of-stake rewards (36% to stakers, 4% to finalizers) and 20% to the Dev Fund. Rewards come from the existing issuance, so the 21 million cap is unchanged.
* **New Roles**:
  * Miners keep producing blocks. Anyone, miners included, can also stake ZEC or run a finalizer.
* **Mitigating Centralization Risks**:
  * PoS staking pools are designed to prevent concentration of power, offering smaller players a chance to participate on equal footing. This inclusive approach counters the current concentration seen in ASIC-based mining.
* PoW miners would earn a smaller share of the block reward, because part of it is reallocated to stakers and finalizers. This balances incentives between the two groups securing the network.

This dual-consensus mechanism reinforces Zcash's commitment to privacy, sustainability, and decentralization, positioning it as a forward-looking leader in the blockchain space.

## Common Mistakes

**Reading Crosslink as an active consensus rule**. This page describes a proposed design with a phased deployment plan. Introducing it requires changes to the Zcash consensus rules, which is what the roadmap and the Zebra integration work are for.

**Assuming PoS replaces mining**. Crosslink is a hybrid design: PoW block production continues alongside staked validation. Even in Safety Mode, the blockchain continues PoW operations while economic activities are paused.

**Treating "finality" as faster confirmation**. The finalized ledger is designed for a latency slightly more than double that of the current Zcash blockchain for equivalent block confirmations. What it adds is rollback safety, not speed — the lower-latency ledger is the fast view.

**Confusing the two ledgers**. LOG_ba is not a separate chain: it extends the finalized ledger by no more than *L* blocks, and in the Crosslink 2* design it functions as a PoW chain.

## Related Pages

- [Crosslink Feature Net](/guides/crosslink-feature-net) — install the Feature Net desktop app, stake to a finalizer and check your position.
- [Zebra Full Node](/zcash-tech/zebra-full-node) — the client Crosslink 2* is planned to be integrated into.
- [Full Nodes](/zcash-tech/full-nodes) — how nodes validate consensus rules today, before any hybrid consensus change.
- [Network Upgrades](/start-here/network-upgrades) — how consensus rule changes reach the Zcash network.
- [Zcash Monetary Policy](/start-here/zcash-monetary-policy) — the block reward structure that Crosslink would redistribute.

## Additional Resources

- Community discussion: [Crosslink: Incentivized Feature Net, on the Zcash Community Forum](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- Official updates: [Crosslink at Shielded Labs](https://shieldedlabs.net/crosslink/) and the [Feature Net releases](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- Design reference: [The Crosslink book](https://shieldedlabs.github.io/crosslink_book/)

  Reference:

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
     <iframe
       className="w-full h-full"
       src="https://www.youtube.com/embed/O4wQi_i7k0I"
       title="Crosslink"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       allowFullScreen
       loading="lazy"
     />
</div>
