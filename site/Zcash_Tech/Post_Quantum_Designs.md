<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Designs.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Post-Quantum Designs

## TL;DR

- The [Post-Quantum Zcash](https://zcash.github.io/pqzcash/) site is a public research clearinghouse for candidate designs that would make Zcash shielded protocols post-quantum secure.
- It documents and compares proof systems and commitment schemes (including work related to Ragu and Project Tachyon).
- Leading candidates include the lattice-based **Kishu** and the hash-based **Hinoki** and **Tanuki**. Hinoki has a prototype; the others are currently performance models.
- No adoption decision has been made. Any change would require community consensus, a ZIP, and a network upgrade.
- This work is complementary to steps already in progress: quantum-recoverable notes in Ironwood (ZIP 2005) and post-quantum transparent signatures via Bonsai (NU8).

## What it is

[Post-Quantum Zcash](https://zcash.github.io/pqzcash/) started as documentation of a proposal by Daira-Emma Hopwood and has grown into a cross-organizational clearinghouse. The primary document is the book published from the repository. Supporting models, data, and notes live alongside it.

The site is explicit that it is research and analysis. Not every candidate is practically deployable, and trade-offs may shift as knowledge about discrete-logarithm vulnerabilities evolves. Formal verification of claims about the designs is planned for future inclusion.

Source repository: [github.com/zcash/pqzcash](https://github.com/zcash/pqzcash)

## Leading candidates

Three proof-system variants are currently highlighted:

- **Kishu** — lattice-based
- **Hinoki** — hash-based (prototype implementation exists)
- **Tanuki** — hash-based (performance models only)

The book also examines commitment schemes suitable for constructions such as Ragu (the proof-carrying-data scheme associated with Project Tachyon), comparing lattice-based and hash-based options against the current pre-quantum baseline.

## How it fits the roadmap

Zcash’s post-quantum transition is staged:

1. **Already live** — Ironwood (NU6.3) introduced quantum-recoverable notes (ZIP 2005). These give holders of notes in the Ironwood pool a recovery path if elliptic-curve assumptions become unsafe. This is recoverability, not full post-quantum security.
2. **Live since NU8** — Bonsai provides post-quantum (hash-based) signatures for transparent addresses. It activated with NU8 at block 3,685,000 (December 17, 2026).
3. **Longer-term** — Full post-quantum shielded constructions (proofs, signatures, and commitments that resist quantum adversaries). The designs documented at Post-Quantum Zcash address this stage.

Related efforts include Project Tachyon (scaling with post-quantum privacy as a side effect) and Epoch (high-assurance post-quantum cryptography research at Shielded Labs).

## Related pages

- [Post-Quantum Security in Zcash](/zcash-tech/post-quantum-security)
- [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum)
- [Bonsai](/zcash-tech/bonsai)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Ironwood](/zcash-tech/ironwood)
- [Halo](/zcash-tech/halo)

## External links

- [Post-Quantum Zcash book](https://zcash.github.io/pqzcash/)
- [pqzcash repository](https://github.com/zcash/pqzcash)
- [ZIP 2005](https://zips.z.cash/zip-2005) (quantum recoverability)
- [Bonsai](https://bonsai.zakura.com/)
- [Project Tachyon](https://tachyon.z.cash/)
