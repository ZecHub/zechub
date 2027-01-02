<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Stablecoins_Bitcoin_and_Zcash_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Stablecoins, Bitcoin and Zcash, Explained Simply

## TL;DR

- Pay in USDT, USDC or Bitcoin and anyone can look up both addresses and the amount. **Shielded ZEC** encrypts all of that.
- Tether and Circle can freeze their stablecoins even in a wallet you control. Bitcoin and ZEC have no issuer.
- Public balances and payments help the thief to select their targets and build their scams.
- A large quantum computer would threaten all three of them and Zcash is **not** quantum safe yet.
- Stablecoins are designed to be at $1. Bitcoin and ZEC obviously go up and down.

*Facts checked on 2nd January 2027.*

## Core Explanation

### A $50 million copy and paste

In December 2025, a trader moving money to their own wallet first sent a 50 USDT test payment. A scammer's program was watching. It created an address with the same first and last characters and sent the trader a tiny payment, so the fake address showed up in the wallet's history. About 26 minutes later, the trader copied the wrong line and sent almost $50 million to the scammer.

The program only needed what the blockchain has to show to everyone. If it had been a shielded ZEC payment then there would have been no recipient address to copy.

### Paying for dinner

Now take something smaller. You owe a friend $20 for dinner and can pay them in a stablecoin, Bitcoin or ZEC.

| | Stablecoins (USDT, USDC) | Bitcoin | Shielded ZEC |
|---|---|---|---|
| **Visible to everyone** | Both addresses, amount, time | Both addresses, amount, time | Time and network fee |
| **Issuer can freeze it** | Yes | No issuer | No issuer |
| **Stolen coins** | Sometimes frozen in time | Can't be called back | Can't be called back |
| **Quantum-proof today** | No | No | No |
| **Price** | Aims for $1 | Moves | Moves |

This page covers USDT and USDC on the public networks (Ethereum and TRON for instance) and ZEC sent between two shielded addresses. Zcash does have transparent addresses and payments between those are as public as they are on Bitcoin.

### Following the money

A blockchain address has no name on it. An exchange that's checked your ID can give it one, and so can a shop that sent you a parcel. Once you've got a name on it, anyone who can link it can see that address's past transactions and watch for any new ones.

Police use this. In February 2026 US prosecutors in North Carolina announced the seizure of over $61m in USDT linked to investment scams. Agents had started with a tip from one victim and worked through the trail from wallet to wallet. Your employer or your ex can follow the same trail and they don't need a warrant.

Shielded ZEC leaves outsiders with neither an address nor an amount to trace on the blockchain. Your friend will still know you paid and an exchange will know what it sold you and can be compelled to say so. You still have any tax due. For an accountant a [viewing key](/zcash-tech/viewing-keys) will give them access to your history without giving them the power to spend.

### The freeze button

Tether issues USDT and Circle issues USDC. Both can put an address on a blocklist baked into the coin's own code and the coins at that address cease to move. Tether's Ethereum contract can also destroy them.

By Tether's own count in December 2026 it had frozen over 10,100 wallets worth over $7.2bn in support of law enforcement and approximately $1.2bn had been returned to victims and authorities.

Sometimes the wrong people get caught. In March 2026 Circle froze 16 business wallets in the course of a sealed civil case in New York. The investigator ZachXBT found no apparent link between those businesses and the case and at least five of the wallets were subsequently unfrozen. A US law, the GENIUS Act, comes into force in January 2027 and requires licensed issuers to carry out any lawful freeze orders.

No-one can do this to a single Bitcoin or ZEC wallet. An exchange can still lock your account regardless of what coin is in it. A network can also change its rules for everyone. Zcash did pause its Orchard pool for around a day in June 2026 to fix a bug and there is still a proposal being polled which would pause the older Sapling pool from 12th January 2027. [Ironwood](/zcash-tech/ironwood) (the current main pool) is not part of that proposal.

### Flagged at the exchange

Exchanges will check the incoming coins against lists of suspect addresses. A deposit associated with one of those may be held or rejected. KuCoin in August 2026 issued a warning that this could happen to a customer who never dealt directly with the platform in question. Stablecoins, Bitcoin and transparent ZEC all have the public history that these checks are based upon.

Shielded ZEC has no such history to check, and that can be a problem. [ZIP 320](https://zips.z.cash/zip-0320) describes a Binance rule that deposits must come from identifiable, transparent addresses, so you need to check what your exchange will accept before sending. [Fungibility, Explained Simply](/start-here/fungibility-explained-simply) has a more in-depth look at blocklists.

### When thieves read the ledger

Violent attacks on crypto owners cost victims a record $58m in 2025 (Chainalysis). The attackers will typically go looking for people via leaked data, social media or through an insider. A wallet that's linked to a real name is also going to attract attention.

In 2025, Coinbase said hackers had obtained the personal details of at least 69,461 customers (home addresses and account balances). Add a public wallet, and a criminal can keep checking how much is in it.

Shielding keeps your balance hidden from strangers. It's of no use if you go around installing a fake wallet or giving someone your seed phrase and that applies to all three coins.

### The quantum question

Bitcoin, Zcash and the networks underpinning the stablecoins all use elliptic-curve cryptography. A sufficiently large quantum computer could break it. No one is known to have built one and there's no firm timeline. US security agencies called for a faster move to new cryptography in December 2026 (following private reports from AI companies of research findings), with the agencies stating that these "do not present an immediate and widespread threat".

- **Bitcoin:** a future quantum thief would need your public key. The oldest type of Bitcoin output (P2PK) makes it obvious from the outset and so too does the newer Taproot type (`bc1p`). Other common address types will reveal it on their very first spend. To date no such theft has been confirmed. BIP 360 and BIP 361 are both proposals for change. Both are drafts at this stage with no activation date.
- **Stablecoins:** it all depends on the safety of the network underneath. Ethereum and TRON are still in the process of testing quantum-resistant signatures.
- **Shielded ZEC:** an attacker could steal from the shielded pools or be able to forge coins within them. Ironwood coins are designed to be recoverable at a later date, though the recovery protocol is not yet live. [NU8](/zcash-tech/nu8) added quantum resistant signatures in December 2026 for a new type of transparent address where the payments are public.

Privacy is a distinct issue. Bitcoin and stablecoin payments are public as it is. Shielded payments remain on the blockchain in encrypted form so an attacker who knows your shielded address could in principle go on to decrypt what was sent to it (including old payments). Without the address researchers still consider them private. See [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum).

### Twenty dollars next week

If your friend needs that $20 for rent then a stablecoin is the way to go as it should still be worth approximately $20 next week. It's not guaranteed though. USDC dropped as low as 86 cents in March 2023 when Silicon Valley Bank collapsed with a chunk of its reserves inside and it bounced back within the week. Bitcoin and ZEC can obviously move that much without any bank failing.

## Visual / Analogy

![Infographic titled Shielded ZEC Keeps Payments Private, with three columns. Stablecoins: an eye and a person with a magnifying glass watch coins in a glass jar, labeled public surveillance, and a second picture shows coins locked in ice, because issuers may freeze funds. Bitcoin: people look into a glass jar, because addresses and amounts are public, and an open chest under a quantum chip shows that old address types reveal public keys, a future quantum risk. Shielded ZEC: a closed safe hides addresses and amounts, and its owner holds the key, because no issuer can freeze the ZEC. The bottom row, Flagged wallets, says that exchanges may hold or reject stablecoin and Bitcoin deposits linked to illicit funds, and shielded ZEC has no public history to flag](/content-images/three-payments-compared.webp)

Stablecoins are money in a glass jar really. You can all see how much is in there and the issuer can just freeze the entire jar in a block of ice. Bitcoin is in a glass jar as well and no company can freeze it.

Shielded ZEC is in a closed safe and you pick who gets to look inside. A sufficiently powerful quantum computer could crack the safe and the jars. Someone could even go and copy the safe today and then open it years down the track.

## Practical Implications

- Use a stablecoin when you need the dollar value to be stable, and use shielded ZEC when the payment is just between you and the other party.
- Keep any money you don't need on an exchange in [a wallet that you control](/start-here/self-custody-explained-simply).
- ZEC from an exchange will often arrive at a transparent address. Shield it before you spend it and pay to a shielded address.
- Move your Sapling and Orchard coins to Ironwood via the wallet migration tool. They don't currently have Ironwood's recovery design.
- Give your shielded address only to people who will pay you.

## Common Mistakes

- **"Crypto is anonymous."** On most blockchains every transaction is public, just without the name.
- **"Nobody can freeze stablecoins in my own wallet."** The issuer can.
- **"All ZEC is private."** Transparent payments are as traceable as Bitcoin.
- **Copying an address from your payment history.** Ask the recipient for it, and check the middle characters too.

## Resources

**Tracing and theft**

- [US Department of Justice: seizure of more than $61 million in USDT (February 2026)](https://www.justice.gov/usao-ednc/pr/us-attorneys-office-ednc-announces-seizure-61-million-dollars-worth-cryptocurrency)
- [Chainalysis: violent attacks on crypto holders (August 2026)](https://www.chainalysis.com/blog/violent-crypto-wrench-attacks-2026/)
- [TechCrunch: Coinbase data breach (May 2025)](https://techcrunch.com/2025/05/21/coinbase-says-its-data-breach-affects-at-least-69000-customers)
- [The Block: $50 million lost to address poisoning (December 2025)](https://www.theblock.co/news/ecosystems/2025-12-20-crypto-trader-loses-50-million-in-address-poisoning-attack-offers-1-million-bounty-for-return-383423)

**Freezing and price**

- [Tether token contract: source code](https://github.com/tethercoin/USDT/blob/master/TetherToken.sol)
- [Circle stablecoin contract: blacklist code](https://github.com/circlefin/stablecoin-evm/blob/master/contracts/v1/Blacklistable.sol)
- [The Block: Tether's freeze totals (December 2026)](https://www.theblock.co/news/regulation/2026-12-14-tether-froze-3800-wallets-2026-7-2-billion-usdt-455309)
- [Bitcoin.com News: Circle's freeze of 16 wallets (April 2026)](https://news.bitcoin.com/usdc-freeze-controversy-zachxbt-says-circle-froze-16-legitimate-wallets-missed-real-hacks/)
- [CryptoSlate: KuCoin's notice on held and rejected transactions (August 2026)](https://cryptoslate.com/kucoin-can-block-your-crypto-transactions-even-if-you-never-sent-it-to-these-17-sanctioned-platforms/)
- [ZIP 320: addresses that accept only transparent deposits](https://zips.z.cash/zip-0320)
- [GENIUS Act, Public Law 119-27](https://www.congress.gov/119/plaws/publ27/PLAW-119publ27.htm)
- [CoinDesk: USDC regains its dollar peg (March 2023)](https://www.coindesk.com/business/2023/03/13/usdc-stablecoin-regains-dollar-peg-after-silicon-valley-bank-induced-chaos)
- [Zcash forum: proposal to pause Sapling withdrawals](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414)

**Quantum risk**

- [ZIP 2005: Ironwood Quantum Recoverability](https://zips.z.cash/zip-2005)
- [ZIP 280: Deployment of the NU8 Network Upgrade](https://zips.z.cash/zip-0280)
- [BIP 360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki) and [BIP 361](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki)
- [CoinDesk: which Bitcoin addresses reveal their keys (December 2026)](https://www.coindesk.com/tech/2026/12/04/could-someone-steal-your-bitcoin-without-your-keys-the-math-behind-the-nsa-warning)
- [DefiLlama: quantum readiness by blockchain](https://defillama.com/quantum-readiness)
- [The Hacker News: US agencies on post-quantum migration (December 2026)](https://thehackernews.com/2026/12/nsa-urges-immediate-post-quantum.html)

## Related Pages

- [Who can see your Zcash payment?](/start-here/who-can-see-your-zcash-payment)
- [Fungibility, Explained Simply](/start-here/fungibility-explained-simply)
- [Shielded Zcash, Explained Simply](/start-here/shielded-zcash-explained-simply)
- [Self-Custody, Explained Simply](/start-here/self-custody-explained-simply)
- [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum)
- [Wallets](/using-zcash/wallets)
