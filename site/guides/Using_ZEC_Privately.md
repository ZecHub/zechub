<a href="https://github.com/zechub/zechub/edit/main/site/guides/Using_ZEC_Privately.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Using ZEC, privately

## TL;DR

- Shielded ZEC keeps your balance and payments private. Transparent ZEC is public (just like Bitcoin).
- Keep your ZEC in a wallet that you control and make sure the balance is marked as shielded.
- To get ZEC you share a Unified Address (starting with `u1`). Since December 17, 2026, no more ZEC can enter the old Sapling pool, so an address starting with `zs` can no longer receive a withdrawal from an exchange.
- If your exchange only sends to transparent addresses then just withdraw to your `t` address and then shield the funds.
- Pay from shielded to shielded when you can. Any step that hits a transparent address is public.

## Core Explanation

### Shielded and transparent ZEC

You can hold ZEC in two ways. Transparent ZEC works like Bitcoin: anyone who knows your address can look up your balance and all your transactions. There's also shielded ZEC, which is encrypted on the blockchain so your balance isn't visible to the public and outsiders can't see who paid whom.

People new to ZEC often don't know what kind they have because the exchange decides for them. Coinbase, for instance, only sends ZEC to transparent addresses. If you buy from them, you get transparent ZEC and must shield it in a wallet like [Zodl](https://zodl.com/).

### How to tell what you have

Look at how your wallet labels the balance. The address helps too, with one exception:

| Address starts with | What it means |
|---|---|
| `t` | Transparent. Balance and history are public. |
| `u1` | Unified Address. It usually contains a shielded receiver, and it may contain a transparent one as well. |
| `zs` | Sapling, an older shielded pool. You can still spend from it, but new ZEC cannot enter. |

A payment to a `u1` address can still be transparent ZEC if the sender doesn't support shielded payments. Your wallet will show those funds as transparent or awaiting shielding.

### Withdraw to your wallet

Move your ZEC off the exchange into a wallet you control. The [Custodial Exchanges](/using-zcash/custodial-exchanges) page lists which withdrawal types each exchange supports.

**If the exchange supports shielded withdrawals:**

1. Buy ZEC on the exchange.
2. Open your shielded wallet and copy your Unified Address (`u1`).
3. Initiate the withdrawal, paste in the address and check that it matches the one in your wallet.
4. Confirm the withdrawal. The ZEC should show up in your shielded balance.

**If the exchange only supports transparent withdrawals:**

1. Buy ZEC on the exchange.
2. Open a wallet that can shield funds and copy its transparent address (`t`).
3. Withdraw to that address.
4. Wait until your wallet shows the funds as ready. [ZIP 315](https://zips.z.cash/zip-0315) (draft guide for wallets) recommends 10 confirmations for incoming funds, about 4 minutes with 25-second blocks.
5. Shield the funds. Some wallets will do this automatically, others will ask you to press a button.

The withdrawal to your `t` address and the amount you shield will be visible on the blockchain. What you do with the ZEC inside the shielded pool afterward is private.

### Video tutorials

How to withdraw ZEC from an exchange. This one is a shielded withdrawal from Gemini.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/REUbkLzK7J4"
    title="Buy and withdraw ZEC to a shielded wallet from Gemini"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

How to shield ZEC that's on a transparent address.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/W2msuzrxr3s"
    title="Shield your ZEC from a transparent to shielded address"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

How to buy ZEC on Coinbase and send it to Zodl. The video refers to the wallet by its previous name (Zashi).

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Avweu5V9QRc"
    title="Coinbase + Zashi: Buy Zcash & Shield Instantly"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

The videos were recorded before the 2026 network upgrades, so some screens may appear different.

### What each payment reveals

Once your ZEC is shielded you can send it to either type of address. The choice of which you send it to will determine what the public can see.

| From | To | What is public |
|---|---|---|
| Shielded | Shielded | The transaction exists and its fee. Sender, recipient and amount are hidden. |
| Shielded | Transparent | The recipient's address and the amount |
| Transparent | Shielded | Your transparent address and the amount |
| Transparent | Transparent | Everything, as with Bitcoin |

Shielded ZEC that moves between two pools also reveals the amount that crosses (even though both sides are shielded). This occurs when a wallet moves older Orchard or Sapling funds into Ironwood (the current pool).

## Practical Implications

- **If you have ZEC in Sapling,** see [Moving ZEC Out of Sapling](/using-zcash/moving-out-of-sapling). There is a proposal to suspend Sapling spending from January 12, 2027. As of January 2, 2027, it has not been decided.
- **Leave time between shielding and spending.** A study of early Zcash use ([Kappos and others, 2018](https://arxiv.org/abs/1805.03180)) showed that simple patterns, such as the same amount going in and out, can link transactions.
- **Keep only what you need on transparent addresses.** ZIP 315 recommends holding your funds shielded in the long term.

## Common Mistakes

- **Giving an exchange your `zs` address.** The Sapling pool is closed to new ZEC, so use a Unified Address.
- **Assuming a `u1` address always means a shielded balance.** Check the balance in your wallet.
- **Using the shielded pool as a quick pass-through.** Sending ZEC from one `t` address through the pool to another fairly shortly afterward and in the same amount makes the two very easy to connect.
- **Shielding several transparent addresses in a single transaction.** That way the public can see they all belong to the same person.
- **Linking your name to your payments in the public domain.** If you post your address alongside your identity or tell people where and when you spend, then you're effectively revealing what the blockchain is designed to hide. No one can read your shielded balance from the address alone.

## Resources

- [ZIP 219: Disabling Addition of New Value to the Sapling Chain Value Pool](https://zips.z.cash/zip-0219)
- [ZIP 315: Best Practices for Wallet Implementations](https://zips.z.cash/zip-0315) (Draft)
- [ZIP 316: Unified Addresses and Unified Viewing Keys](https://zips.z.cash/zip-0316)
- [An Empirical Analysis of Anonymity in Zcash](https://arxiv.org/abs/1805.03180)

## Related Pages

- [Transactions](/using-zcash/transactions): how Zcash payments work
- [Who Can See Your Zcash Payment?](/start-here/who-can-see-your-zcash-payment): the four payment paths in a picture
- [Buying ZEC](/using-zcash/buying-zec): exchanges and what they support
- [Wallets](/using-zcash/wallets): find a wallet that supports shielded ZEC
- [Shielded Pools](/using-zcash/shielded-pools): Sapling, Orchard and Ironwood compared
