# Zcash Library

A comprehensive glossary of key terms, concepts, and resources related to Zcash. This is the single library for looking up terms from release notes, forum threads, or wallet changelogs.

### Quick Navigation
[A](#a) | [B](#b) | [C](#c) | [D](#d) | [E](#e) | [F](#f) | [G](#g) | [H](#h) | [I](#i) | [J](#j) | [K](#k) | [L](#l) | [M](#m) | [N](#n) | [O](#o) | [P](#p) | [Q](#q) | [R](#r) | [S](#s) | [T](#t) | [U](#u) | [V](#v) | [W](#w) | [X](#x) | [Y](#y) | [Z](#z)

---

## A

| Term | Definition |
|------|-----------|
| Actions | Instead of creating several individual proofs for each Spend and Output, Orchard protocol merges them into a single Action. |
| Addresses | Zcash has Shielded (zaddr) and Transparent (taddr) addresses. Unified addresses (UA) bundle several receiver types so a sending wallet can pick the best one both sides support. Specified in [ZIP 316](https://zips.z.cash/zip-0316). [Unified addresses](/zcash-tech/unified-addresses) |
| Anonymity Set | The group a payment could belong to. The bigger the group, the less an observer can tell who paid. When you spend shielded ZEC, that group is every note created in the pool so far. |
| Arborist Call | A bi-weekly call covering Zcash protocol and research development updates. Hosted on the Zcash Community Forum and Discord. [Meeting Notes](https://github.com/ZcashCommunityGrants/arboretum-notes) / [Forum Announcements](https://forum.zcashcommunity.com) |
| Auto-shielding | Enables users (more specifically their wallets) to automatically move funds from a transparent address to the latest shielded ZEC pool. |

## B

| Term | Definition |
|------|-----------|
| Benchmarking | Miners are able to submit metrics on the efficiency of various hardware used to mine Zcash. [View here](https://zcashbenchmarks.info) |
| Birthday Height | The block from which a wallet starts looking for its own payments. Write it down next to your recovery phrase, because the phrase doesn't contain it. If the number is too high, a restored wallet shows too little ZEC. [Wallet birthday height](/using-zcash/wallet-birthday-height) |
| Block | A Block is a record in the Zcash blockchain that contains a set of transactions sent on the network. Roughly every 25 seconds, on average, a new block is appended to the blockchain (75 seconds before NU7 activated in November 2026). |
| Block Explorer | An online tool to view all transactions, past and current, on the blockchain. [Zcash Block Explorer](https://zcashexplorer.app/) |
| Block Height | The number of a block, counted from the first one. Network upgrades and expiring payments go by block height, not by date. |
| Block Reward | The new ZEC that each block creates: 0.52083333 ZEC since NU7. Since NU8, 80% goes to the miner and 20% to two funds for Zcash's development. [Monetary policy](/start-here/zcash-monetary-policy) |
| Blogs | [ZODL Blog (formerly Electric Coin Co)](https://zodl.com/blog/) / [Zcash Foundation Blog](https://zfnd.org/blog/) / [ZecHub Newsletter](https://zechub.substack.com/) |
| Blossom | The 3rd Major Network Upgrade for Zcash. [More Info](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#blossom) |
| Bonsai | The signature scheme behind the transparent addresses that NU8 added. It's built only from hash functions, so that a quantum computer shouldn't be able to forge a signature. Specified in [ZIP 274](https://zips.z.cash/zip-0274). [Bonsai](/zcash-tech/bonsai) |

## C

| Term | Definition |
|------|-----------|
| Canopy | The 5th Major Network Upgrade for Zcash. [More Info](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#canopy) |
| Circuit | The rules of a zero-knowledge proof, written so that a computer can check them. Zcash's circuits describe what makes a shielded payment valid. A mistake in the Orchard circuit was the reason for NU6.2 and Ironwood. |
| Coinholder Voting | Polls in which people vote with the ZEC they hold: more ZEC counts for more. In shielded voting, nobody sees how you voted or how much you own, and your ZEC never moves. [Shielded coinholder voting](/zcash-tech/shielded-coinholder-voting) |
| Commitment Scheme | Allows a committer to commit to a polynomial with a short string that can be used by a verifier to confirm claimed evaluations of the committed polynomial. Useful for reducing communication costs in the Zcash protocol. |
| Community | [The Official Zcash Community Forum](https://forum.zcashcommunity.com) / [Zcash Community Discord](https://discord.com/channels/669694001464737815/669694001921654794) / [Zcash R&D Discord](https://discord.com/invite/6AK7keWFaK) / [Reddit](https://www.reddit.com/r/zec/) / [Telegram](https://t.me/Zcash_Community) / [Twitter](https://x.com/zcash) |
| Compact Block | A shortened block that holds only what a wallet needs to find its own shielded payments. Light wallets download these instead of whole blocks. Specified in [ZIP 307](https://zips.z.cash/zip-0307). |
| Confirmation | Each block since your payment was mined, counting its own. The more there are, the harder it is to undo the payment. For wallets, the draft [ZIP 315](https://zips.z.cash/zip-0315) recommends 10 before you spend ZEC from somebody else, and 3 for your own change. [Transactions](/using-zcash/transactions) |
| Consensus Rules | The rules by which every full node decides whether a block or a payment is valid. Changing them takes a network upgrade. |
| Crosslink | A proposed hybrid consensus design that would run proof of stake alongside Zcash's existing proof of work. Shielded Labs leads the work and runs a test network, the Feature Net, from the `crosslink_monolith` repository. The earlier `zebra-crosslink` prototype repository was retired in November 2026. Crosslink is not part of Zcash today. [Crosslink protocol](/zcash-tech/crosslink-protocol) |
| CrossPay | A feature in the ZODL wallet that lets you spend shielded ZEC while the recipient is paid in the asset and chain they prefer, routed through NEAR Intents rather than a centralized exchange. |
| Cypherpunk Zero | A Creative Universe and collaborative effort between ECC, illustrator Stranger Wolf, Mighty Jaxx and select ecosystem partners. [Cypherpunk Zero Social](https://x.com/cypherpunkZero) / [OpenSea Collection](https://opensea.io/collection/cypherpunk-zero) |

## D

| Term | Definition |
|------|-----------|
| DeFi | Projects integrating ZEC with DeFi: [Maya Protocol](https://www.mayaprotocol.com/ecosystem#user-interfaces/) / [NEAR Intents](https://near-intents.org/) / [ZenRock](https://app.zenrocklabs.io/) / [ShapeShift](https://app.shapeshift.com/) / [LeoDex](https://leodex.io/) / [THORSwap](https://app.thorswap.finance/) |
| Deshielding | Refers to a transaction being sent from a zaddr (shielded address) to a taddr (transparent address). The origin of the transaction is not visible however the funds enter a publicly visible value pool. |
| Developer Resources | [Developer Resources](https://www.zcashcommunity.com/developers/) |
| Diversified Address | One of many addresses of the same account that nobody else can link to each other. Give every payer a new one, and all payments still arrive in one wallet. [Detecting shielded payments](/zcash-tech/detecting-shielded-payments) |
| Documentation | [Official Docs](https://zcash.readthedocs.io/en/latest/) |

## E

| Term | Definition |
|------|-----------|
| ECC | The Electric Coin Company, the team that launched the Zcash protocol, previously known as the Zcash Company. Its entire engineering team resigned in January 2026 following a governance dispute with the Bootstrap board, and went on to form ZODL. |
| ECDSA | Elliptic Curve Digital Signature Algorithm is a cryptographically secure digital signature scheme. The ECDSA sign/verify algorithm relies on elliptic curve point multiplication. |
| Education | Learning oriented videos explaining Zcash [here](https://www.zcashcommunity.com/zcash-education/) |
| Encrypted Memos | An additional field for transactions sent to shielded addresses that is visible to the recipient of a payment. The encrypted memo is visible only to the sender and recipient. |
| Equihash | The memory-oriented proof-of-work mining algorithm that is used on Zcash. |
| Events | The calendar of Zcash-related events can be viewed on [Luma](https://luma.com/zcash) and [Zcash Foundation](https://zfnd.org/zf-events/) |
| Exchanges | [List of Exchanges supporting Zcash](https://z.cash/exchanges/) |

## F

| Term | Definition |
|------|-----------|
| Fiat-Shamir | A technique for taking an interactive proof of knowledge and creating a digital signature based on it. This way, some fact (e.g. knowledge of a secret) can be publicly proven without revealing underlying information. |
| Formal Verification | Proving mathematically that a system behaves exactly as specified, rather than relying on testing alone. The Ironwood Action circuit was verified this way by contributors from zkSecurity and ZODL using the Lean theorem prover, to demonstrate the absence of soundness bugs. |
| Founders Reward | The Founder reward represents 20 percent of the total block reward and it is deducted from every block's value and transparently distributed to drive protocol development and growth. |
| Free2Z | A tool for anonymous content and private donations powered by Zcash. [Free2Z](https://free2z.com) |
| FROST | Flexible Round-Optimized Schnorr Threshold signature scheme. [Research Paper](https://eprint.iacr.org/2020/852) |
| Full Node | Software that checks every block and every payment itself, so you don't have to trust somebody else's server. Zebra and Zakura are the full nodes in use today. [Full nodes](/zcash-tech/full-nodes) |
| Full Viewing Key | A viewing key that shows what an account receives and what it sends, but can't spend anything. A unified full viewing key (UFVK) starts with `uview` and covers every pool of the account. [Viewing keys](/zcash-tech/viewing-keys) |

## G

| Term | Definition |
|------|-----------|
| Governance | Decisions from the ZIP process are written into the Zcash specification, as well as the software that runs the network. The changes are ratified on-chain when the majority of the network adopts the upgrade and does not break consensus. [Full Protocol History](https://zfnd.org/protocol-agreements-and-major-decisions/) |

## H

| Term | Definition |
|------|-----------|
| Halo | Enables circuit upgrades without the need for trusted setups, making the Zcash shielded protocol more agile for future improvements and extensions. [Technical Explainer](https://z.cash/learn/what-is-halo-for-zcash/) |
| Halving | The block from which the block reward is only half as big. It comes about every four years. The last one was in November 2024, and the next is expected in late November 2028. [Monetary policy](/start-here/zcash-monetary-policy) |
| Hardware Wallet | A separate device that keeps your spending key off your phone and computer. It signs a payment only after you confirm it on the device. [Wallets](/using-zcash/wallets) |
| Hash Function | Turns data of any length into a value of a fixed length. The same data always gives the same value, but nobody can work out the data from the value. [Hash functions](/zero-to-zero-knowledge/hash-functions) |
| HD Wallet | Hierarchical deterministic wallets generate a series of key pairs from one seed, providing convenience and manageability as well as high-level security. |
| Heartwood | The 4th Major Network Upgrade of Zcash. [More Info](https://z.cash/upgrade/heartwood/) |

## I

| Term | Definition |
|------|-----------|
| Incoming Viewing Key | A viewing key that shows only what an account receives. A unified incoming viewing key (UIVK) starts with `uivk`. It covers the whole account, not just one address. [Viewing keys](/zcash-tech/viewing-keys) |
| Index | CoinDesk's ZCX Index represents a real-time, USD-equivalent spot rate for Zcash. [Price Index](https://www.coindesk.com/indices/zcx/) |
| Indexer | Software that sorts the data of a full node, so that wallets and block explorers find things quickly. Zaino is one. [Light wallet servers](/zcash-tech/lightwallet-nodes) |
| Integrations | You can accept Zcash payments through a number of 3rd party providers. [Payment Processors](/using-zcash/payment-processors) |
| Interactive Proof System | An abstract machine that models computation as the exchange of messages between two parties: a Prover and a Verifier. |
| Investment | A number of Financial options are available for institutional investors or family offices who want to gain exposure to Zcash. [Full list](https://z.cash/investors/) |
| Ironwood | Network upgrade NU6.3, live on mainnet since block 3,428,143 on 28 July 2026. Ironwood adds a new shielded pool built on the corrected Orchard circuit and seals the original Orchard pool, so anyone can check that the circulating supply is honest. Its consensus rules are specified in [ZIP 258](https://zips.z.cash/zip-0258). [Ironwood](/zcash-tech/ironwood) |

## J

| Term | Definition |
|------|-----------|
| JubJub | An elliptic curve designed to be efficiently implementable in zk-SNARK circuits. |

## K

| Term | Definition |
|------|-----------|
| Keystone Wallet | An air-gapped hardware wallet with native Zcash (Orchard shielded) support, compatible with ZODL for cold signing. [Keystone](https://keyst.one) |
| KYC | Know your customer: the identity check that many exchanges ask for before you can buy, sell or withdraw. |

## L

| Term | Definition |
|------|-----------|
| Layer-1 | Refers to a base network and its underlying infrastructure. Layer-1 blockchains can validate and finalize transactions without the need for another network. Zcash is an L1 blockchain. |
| librustzcash | A Rust workspace containing all crates and dependencies for working with Zcash. [repo](https://github.com/zcash/librustzcash) |
| Light Wallet | A wallet that doesn't download the whole blockchain. It gets compact blocks from a server and finds your payments on your own device, so your keys never leave it. Most phone wallets work like this. [Light wallet servers](/zcash-tech/lightwallet-nodes) |
| lightwalletd | A stateless server that serves light clients with blockchain information. [lightwalletd](https://zcash.readthedocs.io/en/latest/rtd_pages/lightclient_support.html) |
| Lockbox | A reserve in the Zcash protocol that receives a share of every block reward. The first one came with NU6, and coin holders vote on how it's used. The second came with NU8 and has no rules for spending yet. [Development fund](/start-here/development-fund) |

## M

| Term | Definition |
|------|-----------|
| Mainnet | The real Zcash network, where ZEC has value. Testnet is its counterpart for trying things out. |
| Mempool | The waiting room for payments that have been sent but aren't in a block yet. Every node keeps its own. A payment leaves it when it's mined, when it expires, or when the node drops it. [Transactions](/using-zcash/transactions) |
| Metrics | Network metrics are available [here](https://tokenterminal.com/explorer/projects/zcash/metrics/all) |
| Metadata | Data that is generated alongside a user's Zcash transaction. This can include block height, transaction version or expiry height etc. |
| Mobile SDK | A lightweight SDK that connects Android to Zcash, allowing third-party Android apps to send and receive shielded transactions. [GitHub](https://github.com/zcash/zcash-android-wallet-sdk) |
| Mining | The process where for each block, nodes in the Zcash network compete by doing complex mathematical calculations to find a solution based on a self-adjusting difficulty. [Guide](https://z.cash/mining-zcash/) |
| Mixnet | A network that hides who is talking to whom. It sends your data through several computers and mixes it with that of other people. Some Zcash wallets send payments through the Nym mixnet, so that the server doesn't see your IP address. [Nym mixnet](/privacy-tools/nym-zcash-anonymity) |
| Multisignature | An address which requires multiple private key signatures in order to spend funds. Currently, multisig functionality is only supported by transparent addresses. |

## N

| Term | Definition |
|------|-----------|
| Network Sustainability Mechanism (NSM) | A proposal from Shielded Labs to burn a share of transaction fees so the protocol's long-term security budget does not rest entirely on issuance. Specified in ZIP 234, under review in 2026. |
| Network Upgrade | A change of the consensus rules that every node makes at the same block height. A node that wasn't updated can't follow the network any more. [All network upgrades](/start-here/network-upgrades) |
| Nighthawk | A former Zcash mobile wallet from Nighthawk Apps. Its Zcash wallets are no longer maintained, and Nighthawk Wallet 3.0 is built for DarkFi instead. To move funds from an old Nighthawk seed, see [Recovering Funds](/using-zcash/recovering-funds). |
| Noir Wallet | A Zcash browser extension wallet supported by Zcash Community Grants, built to connect shielded ZEC directly to browser applications instead of relying on QR codes and manual transfers. [zknoir.com](https://www.zknoir.com/) |
| Note | A single amount of shielded ZEC, a bit like a banknote in a sealed envelope. Your shielded balance is the sum of your unspent notes. |
| NU5 | The 6th Major Network Upgrade for Zcash, introducing the Orchard shielded pool and Unified Addresses. [More Info](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu5) |
| NU6 | The 7th Major Network Upgrade for Zcash, adjusting the block subsidy to fund the Zcash Community Grants program and the Deferred Dev Fund Lockbox. Activated in late 2024. [More Info](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu6) |
| NU6.1 | The network upgrade of 24 November 2025, at block 3,146,400. It gave coin holders control over 12% of every block reward. Specified in [ZIP 255](https://zips.z.cash/zip-0255). [NU6.1](/zcash-tech/nu6-1) |
| NU6.2 | The network upgrade of 3 June 2026, at block 3,364,600. It corrected a mistake in the Orchard circuit and switched Orchard back on after an emergency pause. Specified in [ZIP 257](https://zips.z.cash/zip-0257). [NU6.2](/zcash-tech/nu6-2) |
| NU7 | The network upgrade after Ironwood, activated on mainnet at height 3,543,405 on 6 November 2026 (UTC). Per [ZIP 259](https://zips.z.cash/zip-0259) it brings 25-second blocks (ZIP 218), the Network Sustainability Mechanism with fee recycling (ZIPs 235 and 237), and the end of version 4 transactions, which leaves Sprout funds unspendable (ZIP 2003). It adds no new transaction format; Tachyon and Zcash Shielded Assets are not part of it. |
| NU8 | The network upgrade of 17 December 2026, at block 3,685,000. It added transparent addresses that are meant to withstand quantum computers, and transaction format v7. Since then, no new ZEC can go into Sapling. Specified in [ZIP 280](https://zips.z.cash/zip-0280). [NU8](/zcash-tech/nu8) |

## O

| Term | Definition |
|------|-----------|
| Oblivious Synchronization | A method under development in Project Tachyon that lets a wallet request the data it needs from an untrusted server without revealing which notes it is asking about. The server never learns your nullifiers, because the protocol makes them evolve in an unlinkable way. [Write-up](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| Orchard | The shielded pool introduced in NU5. Ironwood sealed it after a soundness bug was found, so you can no longer send or receive inside Orchard. Funds leave only through the turnstile. [Shielded pools](/using-zcash/shielded-pools) |
| Overwinter | The 1st Network Upgrade for Zcash. [More Info](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#overwinter) |

## P

| Term | Definition |
|------|-----------|
| Payments | It is possible to use Zcash for everyday purchases through a number of different payment providers. [Payment Apps](https://z.cash/pay-with-zcash/) |
| PCD (Proof-Carrying Data) | A primitive where data travels alongside a proof of its own correctness, so combining data also combines the proofs. Project Tachyon rebuilds the shielded protocol around PCD, letting each wallet carry a recursive proof that its own balance is correct instead of rescanning the chain. The Zcash implementation is [Ragu](https://github.com/tachyon-zcash/ragu), which follows Halo and needs no trusted setup. |
| PCZT (Partially Created Zcash Transaction) | An unfinished payment in a standard format, so that several devices can each do their part. For example, a phone prepares it and a hardware wallet signs it. Specified in [ZIP 374](https://zips.z.cash/zip-0374). [Shielded cold signing](/zcash-tech/shielded-cold-signing) |
| Peer-to-Peer Network | P2P networks are based on the concept of decentralization. The foundational architecture of blockchain technology. |
| PIR (Private Information Retrieval) | Techniques that let you fetch a record from a server without the server learning which record you asked for. Under active research for Zcash as a way for light wallets to retrieve what they need without leaking what they are looking for. |
| Podcast | [Radiolab (Zcash Ceremony)](https://archive.org/details/radiolab_podcast17crypto_zcash_ceremony) / [RealVisionFinance](https://www.youtube.com/watch?v=ibA_4kwd_YI) / [EthDenver](https://www.youtube.com/watch?v=t62isi58XcQ) / [UpOnlyPodcast](https://www.youtube.com/watch?v=AjC9T938o3Q) / [Zcast en Español](https://www.youtube.com/@ZcastEsp) |
| Post-Quantum | Describes cryptography that should also hold up against quantum computers. [Road to quantum-safe ZEC](/zcash-tech/road-to-quantum-safe-zec) |
| Private Key | The secret that lets you spend your ZEC. Whoever knows it can spend it too. Most wallets create it from your recovery phrase, so never show either of them to anyone. |
| Proof of Work | How miners earn the right to add a block: they solve a puzzle that is hard to solve and easy to check. That makes it expensive to rewrite the history of the blockchain. Zcash's puzzle is [Equihash](/zcash-tech/equihash). |
| Public Key | The counterpart of a private key. Others use it to check your signature, but can't spend with it. The older transparent addresses show it on the blockchain once you spend from them. |

## Q

| Term | Definition |
|------|-----------|
| QR Code | A machine-readable code used to encode Zcash addresses for easy scanning. Unified Addresses (UAs) are typically shared via QR codes in modern Zcash wallets. |
| Quantum Recoverability | A property of Ironwood notes, specified in [ZIP 2005](https://zips.z.cash/zip-2005), that keeps a coin's on-chain record recoverable if a future quantum computer breaks the cryptography protecting it today. It is a recovery path rather than quantum resistance, and it applies to Ironwood notes, not to existing Sprout, Sapling or Orchard funds. |

## R

| Term | Definition |
|------|-----------|
| Receiver | One of the addresses packed into a unified address, for example a Sapling one and a transparent one. The sender's wallet picks the most private one it supports. Ironwood has none of its own: its payments use the Orchard receiver. [Unified addresses](/zcash-tech/unified-addresses) |
| Recovery Phrase | A sequence of 12 or 24 words used to back up and restore a wallet. In Zcash, this phrase regenerates spending and viewing keys, making it critical for fund recovery and security. |
| Reorg | Short for chain reorganization. Nodes replace the newest blocks with another version of the chain that has more work behind it. Your payment can disappear for a moment, and that's why you wait for confirmations. [Transactions](/using-zcash/transactions) |
| RPC | Remote procedure call: how programs ask a node or a wallet for something, for example the newest block or a balance. [Node RPC and indexing](/guides/zcash-node-rpc-and-indexing) |

## S

| Term | Definition |
|------|-----------|
| Sapling | A major network upgrade that introduced significant efficiency improvements for shielded transactions and paved the way for mobile adoption. Activated at block 419200. |
| Selective Disclosure | Allows the owner of a shielded address to selectively share viewing keys or payment disclosures with third parties while keeping data private from everyone else. |
| Self-Custody | You hold the keys to your ZEC yourself, with no exchange or company in between. If you lose them, nobody can replace them. [Self-custody, explained simply](/start-here/self-custody-explained-simply) |
| Shielded Address | Also called zaddr. Usually starts with u1, older ones with zs1. Hides sender, receiver, amount, and memo using zk-SNARKs. |
| Shielded Labs | An independent organization working on Zcash protocol economics and consensus. Currently leads Crosslink and the Network Sustainability Mechanism. [GitHub](https://github.com/ShieldedLabs) |
| Shielded Pool | The private side of Zcash. Payments inside a shielded pool don't show who paid, who was paid or how much. Ironwood is the current pool. Sprout, Sapling and Orchard are older and take in no new ZEC. [Shielded pools](/using-zcash/shielded-pools) |
| Shielded Transaction | A transaction exclusively between shielded addresses. Fully private on the blockchain. |
| Shielding | Moving ZEC from a transparent address into a shielded pool. Everyone can see the amount that goes in, but not what you do with it afterwards inside the pool. |
| Sol/s | Solutions per second - measures Equihash mining performance. |
| Soundness | The guarantee that nobody can prove something false with a zero-knowledge proof. A soundness bug could let somebody create ZEC out of nothing. The turnstile limits the damage, because it counts what goes in and out of every pool. |
| Spending Key | The private key that allows spending from a shielded address (also lets you view balance and history). |
| Sprout | The original shielded protocol version of Zcash (launched 2016). |

## T

| Term | Definition |
|------|-----------|
| Tachyon | Zcash's scaling programme. It is not part of NU7 ([ZIP 259](https://zips.z.cash/zip-0259)) and has no activation date. It moves wallets away from scanning every block toward proof-carrying wallet state, oblivious synchronization and prunable node state, aiming for shielded throughput in the thousands of transactions per second. [Project site](https://tachyon.z.cash/overview/) |
| TAZ | Testnet Zcash (valueless test currency). |
| Testnet | A separate blockchain for testing upgrades and features before mainnet. |
| TEX Address | A transparent address in another format, starting with `tex1`. It tells wallets to pay it only with transparent ZEC, because some exchanges need to see where a deposit comes from. [TEX addresses](/using-zcash/transparent-exchange-addresses) |
| Tor | A network that hides your IP address by passing your connection through several computers. Some Zcash wallets can use it, so that their server doesn't learn where you are. [Tor and I2P](/privacy-tools/tor-and-i2p) |
| Trailing Finality Layer (TFL) | Research into adding a finality layer behind Zcash's proof-of-work chain so recent blocks can be finalized without replacing mining. Crosslink is the design that came out of it. |
| Transaction | A payment between users, submitted to the network and eventually confirmed in a block. |
| Transaction Expiry | A block-height limit on when an unmined payment can be included. An ordinary payment with a nonzero expiry height N can be mined in block N or earlier, but not N+1. A height of 0 disables expiry. This is not an automatic refund timer. [ZIP 203](https://zips.z.cash/zip-0203) |
| Transaction Fee | Calculated by the wallet from the transaction's logical actions ([ZIP 317](https://zips.z.cash/zip-0317)). Since Mainnet block 3,590,000 (19 November 2026) it is 1,000 zatoshis per action, so at least 0.00002 ZEC ([ZIP 2009](https://zips.z.cash/zip-2009)); before that, 5,000 per action and at least 0.0001 ZEC. Nodes may refuse to relay a transaction that pays less. [More info](/using-zcash/transactions#zcash-fees) |
| Transparent Address | Also called taddr. Starts with t. Fully public (like Bitcoin). |
| Transparent Transaction | A transaction exclusively between transparent addresses - everything is publicly visible. |
| Trusted Setup | A one-time ceremony that creates the public numbers some zero-knowledge proofs need. If everybody who took part had kept their secret piece, they could forge proofs together. One honest person is enough to prevent it. Sprout and Sapling needed a ceremony. Orchard and Ironwood use Halo 2, which doesn't. |
| Turnstile | The accounting rule that tracks how much value enters and leaves each shielded pool, so no pool can release more than went into it. Used at every pool transition in Zcash's history, and currently guarding the migration from Orchard into Ironwood. [More info](/zcash-tech/the-turnstile) |

## U

| Term | Definition |
|------|-----------|
| Unified Address | Modern address format (introduced in NU5) that works for both transparent and shielded payments in one string. |
| Upgrade Activation | The specific block height where a network upgrade (e.g. NU5, NU6) automatically activates. |

## V

| Term | Definition |
|------|-----------|
| Viewing Key | A private key that lets you view the balance and transaction history of a shielded address without being able to spend the funds. |

## W

| Term | Definition |
|------|-----------|
| Wallet | Software or hardware that stores private keys and lets you send/receive ZEC. Active wallets include ZODL (iOS/Android), Zingo! (mobile/desktop), Zkool (mobile/desktop), Zallet (full-node wallet, in beta), and Keystone (hardware). For a full list, see [Zcash Ecosystem Wallets](https://z.cash/ecosystem/?wallets=#tag-wallets) |
| WebZjs | The first JavaScript SDK for Zcash, built by ChainSafe for browser environments. It underpins the Zcash Shielded Wallet snap that brought shielded ZEC to MetaMask. |

## X

| Term | Definition |
|------|-----------|
| XZC | An older ticker symbol for Zcash used on some legacy exchanges. The official ticker is ZEC. |

## Y

| Term | Definition |
|------|-----------|
| YWallet | A privacy-focused Zcash wallet supporting Orchard, Sapling and transparent addresses, known for fast sync. No longer maintained: its developer has confirmed it will not be updated for Ironwood, so it can no longer follow the network. Zkool, by the same developer, is the maintained successor. |

## Z

| Term | Definition |
|------|-----------|
| Zcash | Privacy-focused cryptocurrency using zk-SNARKs. Bridges transparent (Bitcoin-style) and fully shielded payments. |
| Zcash Foundation | Independent non-profit that supports the Zcash ecosystem, funds development, and promotes privacy. |
| Zcash Network | Peer-to-peer network of nodes that validates transactions and maintains the blockchain. |
| ZEC | The official currency code for Zcash (some exchanges still show XZC). |
| Z3 stack | The three programs that together replace zcashd: Zebra for the node, Zaino for indexing, Zallet for the wallet. [Z3 stack](/zcash-tech/z3-stack) |
| Zerocash | The academic protocol (2014) that Zcash is based on. |
| Zaino | An indexer that serves wallet data from a Zebra node, written in Rust by Zingo Labs. It takes over the indexing work zcashd used to do for light wallets. [Zaino](/zcash-tech/zaino) |
| Zakura | A separate Zcash full node built for scale, led by Sean Bowe and Dev Ojha. It syncs faster, prunes blocks natively, and can run zcashd on top of itself for software that still depends on it. [Zakura node](/zcash-tech/zakura-node) |
| Zallet | The wallet that replaces the zcashd wallet. Move an existing `wallet.dat` across rather than starting over. [Zallet](/zcash-tech/zallet) and the [Zallet quick reference](/using-zcash/zallet-quick-reference-guide) |
| Zatoshi | The smallest unit of ZEC. 1 ZEC is 100,000,000 zatoshis. |
| Zcash Community Grants (ZCG) | A committee that pays independent teams to build for Zcash. It received 8% of every block reward until NU8, and has worked from its remaining funds since. [Zcash Community Grants](/zcash-organizations/zcash-community-grants) |
| Zebra | The full node that replaces zcashd, maintained by the Zcash Foundation. Run it if you need a validating node. [Zebra full node](/zcash-tech/zebra-full-node) |
| zcashd | The original Zcash full node and wallet, now retired. Version 6.20.0 shut itself down at block 3417100 on 18 July 2026 and never supported NU6.3. Run the Z3 stack or Zakura instead. [Migration guide](/guides/migration-guide-zcashd-to-zebrad-zallet) |
| Zero-Knowledge Proof | A way to prove that something is true without showing anything else. With it, Zcash can check that a payment is valid without seeing who paid whom or how much. [ZKP and zk-SNARKs](/zcash-tech/zk-snarks) |
| ZIP | Zcash Improvement Proposal - the community governance process used to propose and ratify protocol changes. [ZIP Repository](https://github.com/zcash/zips) |
| ZODL | Zcash Open Development Lab. The independent organization founded in early 2026 by Josh Swihart and the former Electric Coin Company engineering team after they resigned over a governance dispute with Bootstrap. It raised over $25 million in seed funding in March 2026 and maintains the ZODL wallet, which was renamed from Zashi in February 2026. [zodl.com](https://zodl.com) |
| zk-SNARKs | Zero-Knowledge Succinct Non-Interactive Arguments of Knowledge — the cryptography powering Zcash shielded transactions. Allows proving a statement (e.g., valid spend) without revealing any secret information. |
| ZSA (Zcash Shielded Assets) | User-issued tokens that inherit Zcash's shielded privacy, letting assets other than ZEC move privately on the network. Specified in [ZIP 226](https://zips.z.cash/zip-0226). It is not part of NU7 ([ZIP 259](https://zips.z.cash/zip-0259)) and has no activation date. |

---

**Last updated:** December 2026
**Want to contribute?** [Edit this page on GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/Zcash_Library.md)
