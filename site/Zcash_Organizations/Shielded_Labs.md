<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Organizations/Shielded_Labs.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# <img src="/content-images/Shielded-labs-shield-white-2-27aef199ae.webp" alt="Shielded Labs logo" width="50"/> Shielded Labs

[Shielded Labs](https://shieldedlabs.net/) is an independent, donation-funded Zcash support organization based in Switzerland. Its mission is to build unstoppable private money that empowers human freedom and self-sovereignty, with a focus on work that advances the sustainability, security, and scalability of the Zcash network.

Shielded Labs adds independent engineering capacity to the Zcash ecosystem. It is not part of the Electric Coin Company, the Zcash Foundation, or Zcash Community Grants, and it describes itself as the first Zcash ecosystem organization that has not received direct or indirect funding from the Development Fund or block rewards.

## Mission and Role

Shielded Labs focuses on protocol and infrastructure work that can make Zcash more resilient over the long term. Its public materials emphasize:

- Human freedom and financial privacy
- Independent funding outside the Development Fund
- Respect for ZEC holders and coinholder input
- User autonomy and self-sovereignty
- Technical innovation for sustainability, security, and scalability
- Collaboration with other Zcash contributors

The organization contributes through direct engineering, public research, infrastructure support, and ecosystem coordination. It also maintains public resources for governance polling and coinholder-directed funding, helping Zcash community members understand when and how they can participate in governance signals.

## Current Projects

Shielded Labs publicly lists several active project areas:

- [Network Sustainability Mechanism](https://shieldedlabs.net/nsm/) - A set of proposed changes intended to support Zcash's long-term security budget while preserving the 21 million ZEC supply cap. The NSM work includes voluntary ZEC burns, issuance smoothing, and fee-burning proposals described in ZIPs 233, 234, and 235.
- [Crosslink](https://shieldedlabs.net/crosslink-faq/) - A proposed hybrid consensus upgrade that would combine Zcash's proof-of-work block production with proof-of-stake finality, so ZEC holders could help secure the network while miners continue producing blocks.
- [Dynamic Fees](https://shieldedlabs.net/fees/) - Research and tooling for more predictable, user-friendly, and resilient Zcash transaction fees as the network evolves.
- [Zero](https://shieldedlabs.net/zero/) - A supported suite of open-source Zcash infrastructure software for exchanges, mining pools, wallet providers, and other organizations that rely on Zcash infrastructure.
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) - An attested front end for light-wallet indexers that diverts Orchard-to-Ironwood migrations away from the server a wallet connects to and publishes them in batches (v0.1.0, November 2026; v0.3.0 with NU8 support, December 2026). See [zero-indexer](/zcash-tech/zero-indexer).
- [Ironwood](https://shieldedlabs.net/ironwood/) - A Zcash network upgrade and shielded pool created in response to the Orchard counterfeiting vulnerability, designed to restore independently verifiable soundness of Zcash's circulating supply.
- [Epoch](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/) - A research and engineering project announced in October 2026 to develop production-ready, high-assurance post-quantum cryptography for Zcash and expand formal verification of critical cryptographic components. The project targets a production-ready implementation by the end of 2027 that could form the basis of a future network upgrade. It complements Project Tachyon and other post-quantum efforts across the ecosystem.

## Epoch and cryptography team

In October 2026 Shielded Labs launched Epoch, a dedicated effort to future-proof Zcash against quantum computing, AI-assisted attacks, and other advanced threats. The project aims to replace quantum-vulnerable cryptographic components and to apply formal verification to critical parts of the protocol.

Epoch is led by a three-person cryptography team:

- **Ulrich Haböck** – Chief Cryptographer (formerly at StarkWare; earlier at Polygon Zero). Expert in zero-knowledge proofs and post-quantum cryptography; author of the logUp lookup argument and co-author of the Circle STARKs paper.
- **Luke Edwards** – Cryptography Engineer (formerly technical lead of the cryptography engineering team at Aztec). Holds a PhD in Applied Mathematics from the University of Arizona.
- **Suyash Bagad** – Cryptography Engineer (formerly at Aztec, working on the Barretenberg library and the PLONK family of proof systems). Holds BTech and MTech degrees from IIT Bombay; graduate research focused on privacy-preserving proofs of reserves.

Phase 1 focuses on surveying existing research, evaluating candidate constructions against Zcash security and performance requirements, and producing a concrete post-quantum proposal. A production-ready implementation is targeted for the end of 2027.

## Ironwood Contribution

In 2026, Shielded Labs played an important role in the ecosystem response to the Orchard counterfeiting vulnerability. The vulnerability was discovered by Shielded Labs security researcher Taylor Hornby and disclosed to Zcash Open Development Lab (ZODL), which coordinated an emergency remediation with other Zcash contributors.

After the emergency fix, the community still needed a way to restore independent confidence in Zcash's circulating supply. Ironwood addressed that by creating a new shielded pool using the corrected Orchard circuit and by sealing the original Orchard pool so funds could leave only through the turnstile. Shielded Labs worked alongside Project Tachyon, Valar Group, ZODL, and the Zcash Foundation on the design, review, and ecosystem preparation for Ironwood.

This work demonstrated one of Shielded Labs' core roles in Zcash: adding independent protocol-development and security capacity outside the original Zcash development organizations.

## Governance Work

Shielded Labs also publishes governance information for Zcash community members. Its governance page tracks protocol governance polls, ZCAP participation, coinholder-directed funding, and supported voting wallets. This helps make Zcash decision-making easier to follow for coinholders, ZCAP members, and broader community participants.

Zcash does not use automatic on-chain governance for protocol changes. Polls and community input are advisory signals that feed into the broader rough-consensus process. Shielded Labs' governance work helps make those signals more accessible and easier to verify.

## Resources

- [Shielded Labs website](https://shieldedlabs.net/)
- [Shielded Labs projects](https://shieldedlabs.net/projects/)
- [Network Sustainability Mechanism](https://shieldedlabs.net/nsm/)
- [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/)
- [Dynamic Fees](https://shieldedlabs.net/fees/)
- [Zero](https://shieldedlabs.net/zero/)
- [Ironwood](https://shieldedlabs.net/ironwood/)
- [Epoch: Future-Proof Cryptography for Zcash](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/)
- [Team](https://shieldedlabs.net/team/)
- [Governance and polling](https://shieldedlabs.net/governance/)
- [Shielded Labs GitHub](https://github.com/ShieldedLabs)
