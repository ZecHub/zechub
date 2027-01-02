<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zero-Knowledge_vs_Decoys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zero Knowledge vs Decoy based Systems

## TL;DR

- Zcash and Monero both hide payments on the blockchain, but they hide the sender in different ways.
- A shielded Zcash payment uses a zero-knowledge proof. It shows that the coin being spent is one of all the coins ever created in that shielded pool, without saying which.
- A Monero payment names 16 possible coins: the real one and 15 decoys. The network knows that one of the 16 was spent.
- Decoys can be weakened. Someone who owns many of the coins used as decoys can rule them out.
- Monero payments are private by default. In Zcash, privacy depends on using shielded addresses.
- Monero developers are working on a replacement for decoys called FCMP++. As of January 2, 2027, Monero's released software does not schedule it for the main network.

## Core Explanation

"Cryptocurrency exposes all your spending activities to the public since it's just like a Twitter to your Bank account and this is a great issue that must be solved by adopting on chain privacy." - Ian Miers at [Devcon4](https://youtube.com/watch?v=9s3EbSKDA3o&feature=share9).

<img src="/content-images/257773807-af8ae27d-0805-4a60-a5ba-749e2f-cafd67320f.webp" alt="Title card: Understanding the concept, ZK proofs vs decoy system" width="400" height="300"/>

### How Zcash hides a payment

A zero-knowledge proof lets one party (the prover) convince another (the verifier) that a statement is true without revealing anything else about it. In a shielded Zcash transaction, the proof shows that the sender is allowed to spend the funds and is not creating money from nothing. Each spend also publishes a one-time code called a nullifier, which lets the network reject a second spend of the same coin. The sender is not revealed, and the recipient and amount are encrypted.

Shielded coins are called notes. Every note ever created in a pool is recorded in one structure, the note commitment tree. When you spend a note, you prove that it is somewhere in that tree. The blockchain does not show a shortlist of candidates.

### How a decoy system hides a payment

Monero combines three techniques:

| What is hidden | Technique |
|---|---|
| Sender | A [ring signature](https://www.getmonero.org/resources/moneropedia/ringsignatures.html) mixes the coin being spent with decoys taken from the blockchain |
| Recipient | A [stealth address](https://www.getmonero.org/resources/moneropedia/stealthaddress.html) gives every payment its own one-time address |
| Amount | [RingCT](https://www.getmonero.org/resources/moneropedia/ringCT.html) replaces the amount with a cryptographic commitment |

The [ring size](https://www.getmonero.org/resources/moneropedia/ring-size.html) is fixed at 16, so each spend lists 15 decoys next to the real coin. An observer cannot tell from the signature which one is real. The list itself is public, though, and it can be compared with other transactions.

### Anonymity set

The [anonymity set](https://docs.wasabiwallet.io/FAQ/FAQ-UseWasabi.html#what-is-the-difference-between-anonymity-set-and-anonymity-score) is the group of coins that yours could be confused with. This is the main technical difference between the two designs.

- **Zcash:** all notes created so far in the same shielded pool. Notes in Sapling, Orchard and Ironwood are counted separately.
- **Monero:** the 16 coins listed for each spend.

Both numbers are upper limits. In Zcash, the set shrinks in practice if you move the same amount in and out of the pool or spend right after shielding ([Kappos and others, 2018](https://arxiv.org/abs/1805.03180)). In Monero, it shrinks when some decoys can be ruled out.

### How decoys can be weakened

- **Flooding.** An attacker who creates a large share of all transactions knows that those coins are not yours. In March 2024, Monero's transaction volume almost tripled. A researcher [estimated](https://librejo.monerodevs.org/Ecosystem/misc-research/raw/branch/main/Monero-Black-Marble-Flood/pdf/monero-black-marble-flood.pdf) that if one attacker was behind it, the effective ring size fell from 16 to about 5.5. Who sent the transactions was not established.
- **Decoy selection bugs.** In July 2021, Monero developers disclosed a bug that made the real coin easier to pick out when funds were spent within about 20 minutes of arriving. It did not expose addresses or amounts ([CoinDesk](https://coindesk.com/markets/2021/07/27/bug-found-in-decoy-algorithm-for-privacy-coin-monero)).

### Selective disclosure

<img src="/content-images/257793324-2dcc6047-300e-4fa7-a28d-2e6cbb-7242c98ea4.webp" alt="Selective disclosure: a spending key kept offline and a viewing key that can go online" width="400" height="80"/>

Both networks let you show your activity to someone you choose. They differ in how much the key shows.

- **Zcash** has an incoming viewing key, which shows payments received, and a full viewing key, which shows outgoing payments too. An auditor with a full viewing key can check a balance without being able to spend. See [Viewing Keys](/zcash-tech/viewing-keys).
- **Monero** has a private view key that shows incoming payments. Monero's own documentation says that it does not reliably show outgoing ones, so the balance it displays [should not be relied upon](https://www.getmonero.org/resources/moneropedia/viewkey.html). A sender can also [prove a single payment](https://www.getmonero.org/resources/user-guides/prove-payment.html) with that transaction's key.

A standard way to prove a single Zcash payment, [ZIP 311](https://zips.z.cash/zip-0311), is still a draft.

### Optional and default privacy

Zcash has transparent and shielded addresses. An organization can publish its accounts on a transparent address and pay salaries from a shielded one. The cost of this choice is that a user can end up with public transactions by accident. Monero hides the sender, recipient and amount in every transaction, so its users do not have to choose.

### Trusted setup and proof bugs

Zcash's first two shielded pools, Sprout and Sapling, needed a [trusted setup](/zcash-tech/sapling): a ceremony in which several people created the parameters and destroyed the secrets behind them. Orchard, which launched with NU5 in May 2022, removed that requirement by using [Halo 2](/zcash-tech/halo). Ironwood, the current pool, uses Halo 2 as well. Monero's ring signatures and RingCT do not need a trusted setup either.

A proof system still depends on correct code. In May 2026, a researcher found a bug in the Orchard circuit that could have allowed counterfeit ZEC inside the pool. There is no evidence that it was used. The circuit was fixed in June, and funds now move to [Ironwood](/zcash-tech/ironwood) through a public checkpoint that counts them.

### Side by side

| | Zcash (shielded) | Monero |
|---|---|---|
| Hides the sender with | Zero-knowledge proof | Ring signature with decoys |
| Anonymity set for a spend | All notes in the pool so far | 16 coins |
| Recipient and amount | Encrypted | One-time address and hidden amount |
| Private by default | No, transparent addresses also exist | Yes |
| Viewing Key | Incoming only, or incoming and outgoing | Incoming only |
| Trusted setup | None for Orchard and Ironwood | None |

### What FCMP++ would change

[FCMP++](https://www.getmonero.org/2024/04/27/fcmps.html) (full-chain membership proofs) would let a Monero spend prove that its coin is somewhere among all coins on the chain. That is the same idea as Zcash's note commitment tree, and it would remove the 16-coin limit. The code is in development. The latest release, 0.18.5.5 from December 2026, still follows the rules from Monero's August 2022 upgrade, with a ring size of 16.

## Visual / Analogy

Imagine someone pays from a safe deposit box, and you want to know which box was opened.

With decoys, the bank gives you a list of 16 box numbers and says that one of them was opened. You can start crossing numbers off, especially if some of the boxes are yours.

With a zero-knowledge proof, the bank confirms that a valid box in the building was opened and gives you no list at all.

## Practical Implications

<img src="/content-images/257788813-509f1139-7daa-4f95-bbb4-c53564-f815d11477.webp" alt="Keyboard key with a padlock and the words Data privacy" width="400" height="200"/>

Neither system hides your IP address, what you tell an exchange, or what you post online. Zooko talks about limiting leaks of user data in this [Orchid (priv8) AMA live session](https://youtube.com/watch?v=XpRzKqEfpP4&feature=share9).

With Zcash, the most useful habit is to keep funds shielded and pay from shielded to shielded. [Using ZEC, privately](/guides/using-zec-privately) explains how.

## Common Mistakes

- **"All ZEC is private."** Only shielded ZEC is. A transparent address is as public as a Bitcoin address.
- **"Monero has no way to share transaction data."** It has view keys and payment proofs, with the limits described above.
- **"A ring signature proves who paid."** It shows that one of 16 coins was spent. Any narrowing comes from outside information.
- **"No trusted setup means no bugs."** The Orchard bug of 2026 was in a system without a trusted setup.
- **"Monero already uses FCMP++."** Check the current release before repeating this, because the plan can change.

## Resources

- [What is the difference between shielded and transparent Zcash?](https://z.cash/learn/what-is-the-difference-between-shielded-and-transparent-zcash/)
- [Zcash Protocol Specification](https://zips.z.cash/protocol/protocol.pdf)
- [What is Monero?](https://www.getmonero.org/get-started/what-is-monero/)
- [Monero network upgrade history](https://github.com/monero-project/monero#scheduled-softwarenetwork-upgrades)
- [ECC on viewing keys and selective disclosure](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ECC on NU5 and the end of trusted setup](https://electriccoin.co/blog/nu5-activates-on-mainnet-eliminating-trusted-setup-and-launching-a-new-era-for-zcash/)
- [ZecHub thread on RingCT](https://twitter.com/ZecHub/status/1636473585781948416)

## Related Pages

- [zk-SNARKs](/zcash-tech/zk-snarks): the proofs behind shielded ZEC
- [CryptoNote](/zero-to-zero-knowledge/cryptonote): the protocol family Monero comes from
- [Shielded Pools](/using-zcash/shielded-pools): Sapling, Orchard and Ironwood
- [Viewing Keys](/zcash-tech/viewing-keys): share read access without spending access
- [Using ZEC, privately](/guides/using-zec-privately): practical steps
