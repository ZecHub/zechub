<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Shielded_Zcash_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Shielded Zcash, Explained Simply

## TL;DR

- On a transparent blockchain, anyone can look up an address, see its balance and follow its money. Shielded Zcash hides the **sender, recipient and amount**, and the network can still check that every payment is valid.
- Your address tells you which side you are on: `t` is public, `u1` and `zs` are shielded.
- Shielded ZEC lives in **pools**. Today the main one is **Ironwood**. Orchard is spend-only, and its funds are moving into Ironwood.
- You don't have to pick a pool. Share a unified address (`u1...`), and your wallet takes care of the rest.
- ZEC from an exchange often arrives transparent. **Shield it before you spend it.**
- Fees are small, set per action, and visible to everyone, even in a fully shielded payment.

---

## Who is this for

- New ZEC holders who want to know whether their funds are private
- Anyone who has withdrawn ZEC from an exchange and isn't sure what happened to their privacy
- Writers and moderators who need one page to link to before sending people on to the deeper pages

<br/>

## What "shielded" means

Every transaction on a transparent blockchain leaves a public record. Anyone can look up an address, see how much it holds, and trace where its funds came from and where they go next. That record stays public long after the payment is done.

Zcash gives you a choice. **Transparent** ZEC works like Bitcoin, and anyone with a block explorer can follow it. **Shielded** ZEC hides the sender, the recipient and the amount from public view.

The network still needs to know two things: the sender really has the funds, and those funds aren't being spent twice. Zcash checks this with [zero-knowledge proofs](/zcash-tech/zk-snarks). Each shielded payment carries a proof that it follows the rules, and the network verifies that proof without seeing what is inside the payment. This privacy doesn't come from a mixer or a third-party service. It is built into the protocol.

<br/>

## Your address tells you which side you are on

| Address starts with | What it is | Private? |
|---|---|---|
| `u1` | Unified address. One address that can hold several receivers, including shielded ones | Yes, when paid from a shielded balance |
| `zs` | Sapling shielded address, from an older pool | Yes, but since NU8 only funds already in Sapling can pay it |
| `t` | Transparent address | No. Works like Bitcoin |
| `tex1` | Transparent exchange (TEX) address, used by some exchanges for deposits | No. Payments to it are public |

Share your unified address whenever you can. A wallet that pays it chooses the best receiver it supports, so you never have to think about pools.

For more, see [Unified Addresses](/using-zcash/unified-addresses), [TEX addresses](/using-zcash/transparent-exchange-addresses) and [Who can see your Zcash payment?](/start-here/who-can-see-your-zcash-payment).

<br/>

## Where shielded ZEC lives: the pools

Zcash keeps funds in separate **value pools**. Each pool has its own cryptography, and the network tracks how much value sits in each one.

| Pool | Status | What it means for you |
|---|---|---|
| **Ironwood** | Current main shielded pool, live since 28 July 2026 (NU6.3) | Where new shielded ZEC goes. Current wallets use it automatically |
| **Orchard** | Spend-only since Ironwood | Funds can leave but nothing new can enter. Move them to Ironwood with your wallet's migration flow |
| **Sapling** | Exit-only since NU8 (17 December 2026) | Funds can be spent, but no new value can enter ([ZIP 219](https://zips.z.cash/zip-0219)). Move them to Ironwood when your wallet offers it |
| **Sprout** | Retired | The original 2016 pool. Since NU7, Sprout funds can no longer be moved on Mainnet |
| **Transparent** | Active | Public, like Bitcoin |

Why a new pool? In May 2026, a researcher found a flaw in Orchard's proof system. There is no evidence it was ever used, but the network built Ironwood on a corrected circuit anyway. Every coin moving into Ironwood passes through a public checkpoint called the turnstile, so anyone can confirm that no ZEC was forged.

For the full picture, see [Zcash Value Pools](/using-zcash/shielded-pools) and [Ironwood](/zcash-tech/ironwood).

<br/>

## How to get your ZEC shielded

**If your exchange supports shielded withdrawals:** withdraw straight to the `u1` address in your wallet. Your ZEC arrives shielded.

**If your exchange only sends to transparent addresses:** withdraw to your wallet's transparent address, then shield the funds. Wallets such as [ZODL](https://zodl.com) and [Zingo!](https://www.zingolabs.org/) can shield incoming transparent funds, some of them automatically. Do this before you spend anything.

**If you still hold funds in Orchard:** use your wallet's built-in migration to move them to Ironwood.

To check which exchanges support which address types, see [Custodial Exchanges](/using-zcash/custodial-exchanges). For step-by-step videos, see [Using ZEC privately](/guides/using-zec-privately). If you are restoring an old wallet, see [Recovering Funds](/using-zcash/recovering-funds).

<br/>

## Fees, simply

Zcash fees don't depend on how much you send. They depend on how many pieces, called **logical actions**, a transaction has. The rule comes from [ZIP 317](https://zips.z.cash/zip-0317).

Since block 3,590,000 (19 November 2026), the fee is **1,000 zatoshis per action** under [ZIP 2009](https://zips.z.cash/zip-2009). A simple payment costs 2,000 zatoshis, or 0.00002 ZEC. A transaction with more pieces costs more. For example, a wallet that combines many small incoming payments pays for each one.

Let your wallet set the fee, and keep the wallet up to date. A fee you set by hand can hint at which wallet software you use. For the details, see [Zcash Fees](/using-zcash/transactions#zcash-fees).

<br/>

## Common mistakes that leak privacy

- **Spending straight from a transparent balance.** Exchange withdrawals often land at a `t` address. Anything you spend from there is public. Shield it first.
- **Expecting every payment to your unified address to be private.** If the sender can only send transparent ZEC, it lands in your transparent receiver, and that payment is public. Shield it afterwards.
- **Shielding and then unshielding the same amount.** When ZEC moves into or out of a shielded pool, the amount is visible. If 3.17 ZEC goes in and 3.17 ZEC comes out an hour later, an observer can link the two.
- **Moving Orchard funds in one obvious chunk.** Each move out of Orchard shows its amount. Let your wallet split and pace the migration.
- **Giving the same address to everyone.** Two people who paid you can compare notes. Give each sender a fresh unified address from your wallet.
- **Sharing a viewing key casually.** A viewing key can't be taken back. Anyone who has it can read that address for as long as it exists.
- **Posting screenshots.** Balances, full addresses, memos and QR codes in a screenshot undo what shielding protects.
- **Forgetting that public is permanent.** You can't make a payment private after you've sent it.

<br/>

## Put it into practice

1. Pick a wallet from the [wallet list](/using-zcash/wallets) that supports Ironwood and shields by default.
2. Receive ZEC at a unified (`u1`) address.
3. If ZEC lands on a transparent address, shield it before you spend it.
4. Pay other people at their shielded or unified addresses whenever they have one.
5. Move any Orchard balance to Ironwood with your wallet's migration flow.

<br/>

## Related pages

- [Who can see your Zcash payment?](/start-here/who-can-see-your-zcash-payment)
- [Zcash Value Pools](/using-zcash/shielded-pools)
- [Ironwood](/zcash-tech/ironwood)
- [Unified Addresses](/using-zcash/unified-addresses)
- [Transactions and fees](/using-zcash/transactions)
- [Using ZEC privately](/guides/using-zec-privately)
- [Fungibility, Explained Simply](/start-here/fungibility-explained-simply)
- [Wallets](/using-zcash/wallets)
