<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Bonsai.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Bonsai, Explained Simply

## TL;DR

- **Bonsai** is a post-quantum signature scheme deployed in [NU8](/zcash-tech/nu8) for Zcash **transparent** addresses, the public side of Zcash that works like Bitcoin.
- It is built only from SHA-2 hash functions. Researchers know no quantum method that breaks a good hash quickly.
- On a Ledger Nano S Plus it signs in about 24 seconds, and each signature takes 7,812 bytes.
- The Zakura team published it on December 3, 2026; it activated on Mainnet in NU8 at block **3,685,000** on December 17, 2026 (Testnet block 4,726,000, [ZIP 280](https://zips.z.cash/zip-0280)).
- Shielded ZEC has its own plan: the Ironwood pool creates notes that can move into a future post-quantum protocol.

---

![Infographic: on the left, a padlock and a quantum computer show that spending from a transparent address reveals the public key; in the center, a bonsai tree built from hash nodes reads "One-Way Hash Blender, built on SHA-2 hashes"; on the right, Bonsai signatures are 7,812 bytes against 16,224 for SLH-DSA SHA2-192s, sign in about 24 seconds against about 11 minutes on a Ledger Nano S Plus, and allow 2.9 million signatures per key, or 462 million for high-volume users; the bottom strip says Bonsai covers transparent t-addresses, shielded ZEC follows the Ironwood path, and the status is proposed on December 3, 2026 by Zakura with no activation date yet](/content-images/bonsai-explained.webp)

## Who is this for

- Newcomers who saw "quantum-safe Zcash" in the news and want the short version
- Anyone who keeps ZEC on transparent addresses or on a hardware wallet
- Writers and moderators who need one page to link to

<br/>

## A lock with a visible keyhole

Every crypto payment carries a digital signature. It proves that the owner of the coins approved the payment.

A transparent Zcash address stores a hash of your public key. The public key itself stays hidden until you spend from the address. At that moment it goes on the blockchain for everyone to see.

Transparent signatures today use elliptic-curve math. A normal computer would need an impossibly long time to work backwards from a public key to the private key. A large quantum computer could do it much faster with a method called Shor's algorithm. No such machine exists today. If one ever appears, addresses that have already revealed their public key would be the first target.

<br/>

## A one-way blender

Bonsai uses a hash function as its only building block. A hash works like a blender. Fruit goes in and a smoothie comes out in a second. Nobody can turn the smoothie back into the same fruit.

Hash-based signatures are a well-studied idea. In August 2024, NIST, the U.S. standards agency, approved one called SLH-DSA (FIPS 205). It belongs to a family of designs called SPHINCS, and Bonsai is a member of the same family. Inside, a Bonsai signature is a set of small trees made of hashes, which fits the name.

<br/>

## Small tree, strong roots

On a hardware wallet, the standard SLH-DSA settings are either slow or heavy. Zakura tuned the parameters for blockchain use: a 160-bit security level that stays safe for decades, small signatures, signing that a hardware wallet can handle, and cheap checks for every node.

| | Bonsai | SLH-DSA SHA2-192s |
|---|---|---|
| Signature size | 7,812 bytes | 16,224 bytes |
| Signing on a Ledger Nano S Plus (9 tries out of 10) | about 24 seconds | nearly 11 minutes |
| Work for nodes to verify | 4 times less | baseline |

### Two profiles, one format

- Regular is for phones and hardware wallets. One key handles about 2.9 million signatures.
- High-volume is for exchanges, mining pools and other busy servers. One key handles about 462 million signatures, and a server signs in about 0.14 seconds.

Both profiles produce the same 7,812-byte signature. Each key comes with a signature budget, and every signature under that budget keeps the full 160-bit security level. For one person, 2.9 million signatures is more than a lifetime of payments.

<br/>

## What about shielded ZEC?

Bonsai covers transparent addresses only. Shielded ZEC follows a separate path.

The [Ironwood](/zcash-tech/ironwood) upgrade activated on July 28, 2026. New funds in the Ironwood pool are created as quantum-recoverable notes. If the current elliptic-curve protocol ever has to be switched off, these notes can be moved into a future post-quantum protocol.

<br/>

## Why now

Bonsai was published one day after the U.S. National Security Agency urged a faster move to post-quantum cryptography. It activated on Mainnet two weeks later in NU8 (block 3,685,000 on December 17, 2026), giving transparent users a quantum-safe option long before a large quantum computer exists.

<br/>

## Common mistakes

- **"Bonsai makes all of Zcash post-quantum."** It covers transparent addresses. Shielded ZEC has its own plan through Ironwood.
- **"Quantum computers can steal ZEC today."** No machine that can do this exists yet. Bonsai is preparation.
- **"Existing transparent addresses are protected automatically."** Bonsai activated with NU8 on December 17, 2026 (block 3,685,000), but existing transparent coins still use legacy ECDSA signatures until moved to a post-quantum transparent address in a wallet that supports NU8.
- **"This is the Bonsai paper from Commonware."** A 2026 research paper called "Bonsai: Scalable Private Payments" shares the name and describes a different system.
- **"A signature budget means weak keys."** The budget is part of the design. Every signature under it keeps 160-bit security.

<br/>

## Put it into practice

1. Keep long-term savings [shielded](/using-zcash/shielded-pools). New funds in the Ironwood pool already use the quantum-recoverable format.
2. If you use transparent addresses, pick a wallet that sends your change to a fresh address after each spend. An address that has never spent keeps its public key hidden.
3. Update your wallet and hardware wallet firmware as NU8 and Bonsai support rolls out, and follow your wallet's migration steps if you hold transparent ZEC.

<br/>

## Resources

- [ZIP 273: Post-Quantum Transparent Protocol](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai: A Post-Quantum Transparent Signature Scheme](https://zips.z.cash/zip-0274)
- [ZIP 280: Deployment of the NU8 Network Upgrade](https://zips.z.cash/zip-0280)
- [Zakura: Bonsai, a post-quantum signature for Zcash transparent](https://bonsai.zakura.com/)
- [CoinDesk: Zcash developers line up quantum-resistant Bonsai upgrade (Dec 2026)](https://www.coindesk.com/tech/2026/12/03/zcash-developers-line-up-quantum-resistant-upgrades-as-nsa-urges-faster-shift)
- [Crypto Briefing: Zcash developers unveil Bonsai (Dec 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)
- [Ironwood book: Quantum Recoverability](https://zcash.github.io/ironwood/concepts/quantum-recoverability.html)
- [NIST FIPS 205: Stateless Hash-Based Digital Signature Standard (Aug 2024)](https://csrc.nist.gov/pubs/fips/205/final)

<br/>

## Related pages

- [NU8](/zcash-tech/nu8)
- [Post-Quantum Security in Zcash](/zcash-tech/post-quantum-security)
- [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum)
- [Ironwood](/zcash-tech/ironwood)
- [Zakura Node](/zcash-tech/zakura-node)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Shielded Pools](/using-zcash/shielded-pools)
