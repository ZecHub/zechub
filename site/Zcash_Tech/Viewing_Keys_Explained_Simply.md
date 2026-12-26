<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Viewing_Keys_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Viewing Keys, Explained Simply

## TL;DR

- A **viewing key** allows someone to view your shielded Zcash payments, but they cannot spend any of your funds.
- An **incoming** viewing key shows when funds are received. A **full** viewing key also shows when funds are sent.
- The viewing key covers your entire **account**, including past and future transactions. Creating a new address within the same account does not prevent the key holder from seeing payments to that address.
- Once you share a viewing key, you cannot revoke access. The only option is to move your ZEC to a different account.
- A viewing key provides insight into a single account. However, it does not prove you have no other accounts.

---

[![Infographic: compares a spending key and a viewing key, and illustrates three ways to visualize read-only access: a glass safe, a one-way mirror and a keyhole. It also highlights two uses: tax audits and payment verification.](/content-images/viewing-keys-explained-simply.webp)](https://zechub.wiki/content-images/viewing-keys-explained-simply.webp)

In 1993, Eric Hughes, one of the founders of the cypherpunk movement, opened a short manifesto by separating two words people tend to mix up. A secret is something you want nobody to know. A private matter is something you don't want the whole world to know. "Privacy," he wrote, "is the power to selectively reveal oneself to the world."

Shielded Zcash hides your payments from the public. A viewing key allows you to selectively reveal payment information to someone.

<br/>

## Maya's accountant

Maya runs a yoga studio and takes shielded ZEC. The public can't see who pays her or how much. In April, neither can her accountant, which creates a challenge.

She could send screenshots, but these can be edited. Alternatively, she could provide her seed phrase, but then the accountant could access and empty the wallet. A viewing key avoids both risks. The accountant loads it into a wallet app on their own computer and reads the payments from the blockchain, with no way to move a coin.

This example has a real source. Zcash's developers used a yoga studio owner and an accountant to explain viewing keys in a blog post in January 2018.

<br/>

## One family of keys

The keys in a Zcash account are related, and the relationship is one-way. A spending key can produce the full viewing key. The full viewing key can generate the incoming viewing key, and the incoming viewing key can generate addresses. No one can reverse this process. Your accountant cannot convert a viewing key into a spending key.

| What you share | What the holder can do | Usually starts with |
|---|---|---|
| Address | Pay you | `u1` |
| Incoming Viewing Key | See payments arriving, with amounts and memos | `uivk` |
| Full Viewing Key | See payments arriving and leaving, with amounts and memos | `uview` |
| Spending key or seed phrase | Take everything | Never share it |

The incoming viewing key has a blind spot that surprises users: it cannot show when funds have been spent. For example, if Maya receives 10 ZEC and spends 9, a wallet using only her incoming viewing key will still show 10. It is a good tool for checking that customers have paid and a poor one for checking a balance.

<br/>

## A viewing key reveals more than you may expect

**It covers the entire account.** A Zcash wallet can create many addresses for one account, and outsiders can't tell that they belong together, but someone with the viewing key can. If Maya gives one address to her students and another to her sister, her accountant will see both.

**The viewing key provides access to both past and future transactions.** The key reveals payments made before you shared it, and will also show future payments you receive. There is no option to limit access to a specific year.

**It also reveals memos attached to shielded payments.** These are private notes included with transactions. For example, a student who writes "sorry I'm late, I was in hospital" is writing to Maya, and her accountant can also read it.

**The viewing key can be copied.** Your accountant's laptop, email, and backups now become part of your privacy considerations.

<br/>

## What the accountant still can't see

Zcash's developers wrote a document, [ZIP 310](https://zips.z.cash/zip-0310), about exactly what a full viewing key proves. It was written for Sapling, an older shielded pool.

- **Who paid.** A shielded payment doesn't carry the sender's address.
- **Whether a payment was really a sale.** Maya moving ZEC from another account of her own can look absolutely identical to a customer paying her.
- **Whether there is another account.** The key opens one account and says nothing about the rest. An auditor who needs the full picture still has to ask.
- **The exact balance in every situation.** The total the auditor calculates is a minimum. Two people who deliberately bypass the normal way of sending funds can leave a payment out of view. In everyday use the total is exact.

A viewing key is strong evidence about the payments it shows. For everything outside the account, the accountant is back to trusting Maya.

<br/>

## You cannot revoke access

A viewing key is a piece of information, and no one can be forced to forget it. There is no button that cancels it.

If you want to end someone's access, create a **new account** and move your ZEC there. A new address in the old account does not change anything, because the old key still provides access to that account. The holder of a full viewing key will see the funds leave. The holder of an incoming viewing key won't. Neither will see what you do with the funds afterwards, but both will keep the old transaction history they could already read.

Planning ahead is easier. Maya could open a separate account for the studio before the first student pays. Her accountant gets the key to that account, and her rent, her sister and her holiday fund were never included.

<br/>

## When a viewing key provides too much access

Sometimes the question is small: did you pay this one invoice? A viewing key answers it by revealing the entire account.

There is a proposal for something narrower, called a **payment disclosure**, that would prove a single payment and reveal nothing else in the account. It is described in [ZIP 311](https://zips.z.cash/zip-0311). As of December 2026, it is still a draft, and we found no current wallet that offers this feature. For now, begin by asking the person you paid to check their own wallet.

<br/>

## How to put this into practice

1. Ask what information the other person needs. If it is only "did the money arrive?", an incoming key is enough.
2. Keep business and personal ZEC in separate accounts from the start.
3. Check the [wallet list](/using-zcash/wallets) for a wallet that supports viewing keys, and carefully review what you copy. A key starting with `uivk` or `uview` is for read-only access. Never send 12 or 24 words.
4. Send the viewing key through an encrypted channel.
5. Ask the recipient to load it into a wallet they control. Pasting it into a website gives the site your history.
6. Write down who has which key.

<br/>

## Resources

- [Eric Hughes: A Cypherpunk's Manifesto (1993)](https://libcom.org/article/cypherpunks-manifesto)
- [Electric Coin Company: Selective Disclosure and Shielded Viewing Keys (January 2018)](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [Electric Coin Company: Explaining Viewing Keys (May 2020)](https://electriccoin.co/blog/explaining-viewing-keys/)
- [ZIP 310: Security Properties of Sapling Viewing Keys (draft)](https://zips.z.cash/zip-0310)
- [ZIP 311: Zcash Payment Disclosures (draft)](https://zips.z.cash/zip-0311)
- [ZIP 316: Unified Addresses and Unified Viewing Keys](https://zips.z.cash/zip-0316)

<br/>

## Related pages

- [Who can see your Zcash payment?](/start-here/who-can-see-your-zcash-payment)
- [Shielded Zcash, Explained Simply](/start-here/shielded-zcash-explained-simply)
- [Viewing keys](/zcash-tech/viewing-keys), the full technical page with export steps
- [Payment disclosures](/zcash-tech/payment-disclosures)
- [Keeping records with shielded ZEC](/zcash-use-cases/keeping-records-with-shielded-zec)
