<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Self_Custody_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Self-Custody, Explained Simply

## TL;DR

- **Self-custody** means you hold the keys to your ZEC, with no exchange or company in between.
- Your **seed phrase**, usually 24 words, *is* your wallet. Your phone is just a window into it.
- Write down two things: the **seed phrase** and the wallet's **birthday height**. Keep both offline.
- Nobody can reset your seed. If you lose it and the device too, the funds are gone. If someone else gets it, the funds are theirs.
- Self-custody alone doesn't make ZEC private. Pick a wallet that **supports shielded ZEC**.

---

## Who is this for

- Anyone moving ZEC off an exchange for the first time
- New wallet users who have just been shown 24 words and told to "back them up"
- Anyone choosing between a phone wallet, a hardware wallet and leaving funds on an exchange

<br/>

## Whose keys?

In early 2019, 115,000 people discovered that their crypto wasn't really theirs.

Gerald Cotten, the founder of QuadrigaCX, had died in India. He was reportedly the only person with access to the exchange's cold wallets. When customers tried to withdraw their money, there was a problem: nobody else could get in.

Roughly C$250 million was owed. The wallets were eventually found to be empty, with funds already drained months before his death.

The uncomfortable part wasn't just that an exchange had collapsed. It was that thousands of people had trusted someone else to hold the keys to their money.

Zcash spent ten years making sure nobody can see your money. None of that matters if someone else controls it.

<br/>

## What self-custody means

When your ZEC sits on an exchange, the exchange holds the keys. You have an account balance and a promise. If the exchange freezes withdrawals, gets hacked or shuts down, your access depends on them.

With self-custody, the keys live in a wallet you control. Nobody can freeze your funds or block a payment.

It also matters for privacy. Exchange balances are usually transparent and tied to your identity, so shielded privacy only begins once your ZEC is in a shielded wallet that you control. See [Shielded Zcash, Explained Simply](/start-here/shielded-zcash-explained-simply).

The trade-off is responsibility. With no company in the middle, there is no "forgot password" button.

<br/>

## Pick your trade-off

Every way of holding ZEC can fail. Know how each one fails before you choose.

| Option | Pros | Cons |
|---|---|---|
| **Exchange** (custodial) | Easy to buy and sell. Password resets and support | Not self-custody. The exchange can freeze, lose or misuse funds. Usually transparent and tied to your identity |
| **Hot wallet** (phone or computer app) | Free and quick to set up. Good for everyday shielded payments | Only as safe as the device. Malware, theft or a lost phone without a backup can cost you everything |
| **Hardware wallet** (cold) | Keys never touch an internet-connected device. Good for larger savings | Costs money. Adds setup steps. Many models only support transparent ZEC |

With self-custody, the most common failures are a lost seed phrase, a stolen seed phrase and a phishing site that asks you to "verify" your words. Everything below is about avoiding those three.

<br/>

## Your seed phrase is your wallet

When you create a wallet, it shows you a **seed phrase**, also called a recovery phrase. In most Zcash wallets this is 24 words, and some use 12. Every key and address in your wallet comes from those words.

That's why your phone isn't really the wallet. If the phone breaks, you install a wallet on a new device, enter the same words, and your funds come back. If someone else enters your words, they get your funds instead.

To see how the words turn into keys, read [Mnemonic Seed Phrases](/zero-to-zero-knowledge/mnemonic-seed-phrases).

<br/>

## What to write down

| Write down | Why |
|---|---|
| **Seed phrase**, in order, spelled exactly | Restores your funds on any compatible wallet |
| **Birthday height**, the block height when the wallet was created | Tells a restored wallet where to start scanning. Without it, the restore can take far longer |
| **Which wallet app you used** | Helps if you need to restore in the same app, or if the wallet ever needs a special recovery path |

Zcash wallets have to scan the blockchain to find your shielded payments, which is why the birthday height matters. Many wallets show it next to the seed phrase. If you don't have it, an earlier estimate is slower but safer than guessing too late.

<br/>

## How to back it up

**Do:**

- Write it on paper, or stamp it into metal, by hand.
- Keep copies in **two separate safe places**, so one fire, flood or move can't take both.
- Check every word when the wallet asks you to confirm it.
- If you want to test your backup, restore it on a device you already trust, and only while the wallet holds a small amount.

**Don't:**

- Take a photo or screenshot of it.
- Save it in cloud notes, email, chat apps or a document on your computer.
- Type it into any website, form or "wallet validator."
- Share it with anyone. Real support staff, moderators and developers will **never** ask for it. Every request for your seed phrase is a scam.
- Skip the birthday height. The restore still works but can take far longer.

<br/>

## Which shielded wallets work with hardware

Not every wallet can hold shielded ZEC, and that matters most for hardware wallets. As of December 2026, the ZecHub [wallet list](/using-zcash/wallets) shows Trezor and SafePal, and multi-coin apps such as Trust Wallet, Exodus and Coinomi, supporting transparent ZEC only. Keystone supports shielded ZEC when paired with a shielded wallet such as Zodl, and Ledger supports it through Ledger Wallet Desktop. Support changes, so check the **Pools** line on the wallet list before you choose, and look for **Ironwood**.

For hardware setups, see [Keystone with Zodl](/guides/keystone-zashi), [Ledger shielded ZEC](/guides/ledger-shielded-zec) and [Shielded cold signing](/zcash-tech/shielded-cold-signing).

<br/>

## What a backup does not cover

- **A viewing key is not a backup.** It can show your balance and history but can't spend anything. See [Viewing Keys](/zcash-tech/viewing-keys).
- **Older wallets may need a special recovery path.** This includes `wallet.dat` files and old Sprout or Sapling setups. See [Recovering Funds](/using-zcash/recovering-funds).

<br/>

## If something goes wrong

- **Lost or broken phone:** install a wallet on a new device, restore from your seed phrase, and enter the birthday height. If anyone could get into the old phone, move your funds to a brand-new wallet with a new seed.
- **Seed may have been seen or copied:** treat it as stolen. Create a new wallet with a new seed right away and move everything to it.
- **Lost the seed but still have the phone:** open the wallet and write the seed down again now, while you still can. If the app won't show it, create a new wallet, back it up properly, and move your funds there.
- **Lost both:** the funds can't be recovered by anyone.

<br/>

## Put it into practice

1. Pick a wallet from the [wallet list](/using-zcash/wallets) that is self-custodial and supports Ironwood.
2. Write down the seed phrase and birthday height by hand, and store two copies in separate places.
3. Send a small amount first, then move the rest of your ZEC off the exchange to your shielded address.

<br/>

## Resources

- [NPR: Crypto Mystery: Quadriga's Wallets Are Empty, Putting Fate Of $137 Million In Doubt (Mar 2019)](https://www.npr.org/2019/03/06/700651500/crypto-mystery-quadrigas-wallets-are-empty-putting-fate-of-137-million-in-doubt)
- [CBC News: QuadrigaCX founder's death and the missing funds (Feb 2019)](https://www.cbc.ca/1.5002955)
- [Wikipedia: QuadrigaCX](https://en.wikipedia.org/wiki/QuadrigaCX)

<br/>

## Related pages

- [Shielded Zcash, Explained Simply](/start-here/shielded-zcash-explained-simply)
- [Wallets](/using-zcash/wallets)
- [Mnemonic Seed Phrases](/zero-to-zero-knowledge/mnemonic-seed-phrases)
- [Recovering Funds](/using-zcash/recovering-funds)
- [Viewing Keys](/zcash-tech/viewing-keys)
- [Shielded cold signing](/zcash-tech/shielded-cold-signing)
