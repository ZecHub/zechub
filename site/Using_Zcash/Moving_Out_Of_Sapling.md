<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Moving_Out_Of_Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Moving ZEC Out of Sapling

> A proposal would pause all Sapling spending from January 12, 2027. It is not decided yet. If you hold Sapling ZEC, move it to Ironwood before then.

## TL;DR

- **What is proposed:** a temporary pause on every Sapling transaction from January 12, 2027, until quantum recovery is live.
- **Is it decided?** No. Two advisory polls close on January 5, 2027, and miners have to adopt the change.
- **What to do:** update your wallet and move Sapling ZEC to Ironwood. ZODL, Zkool, Cake Wallet, Vizor and Nozy can do it.
- **Who should not wait:** anyone with keys exported from zcashd, or keys that do not come from a seed phrase they still have.
- **What it reveals:** the amount leaving Sapling is public. Where it lands inside Ironwood is not.

_Last checked: December 28, 2026._

## Do you hold Sapling ZEC?

Sapling is an older shielded pool. Since [NU8](/zcash-tech/nu8) activated on December 17, 2026, no new ZEC can enter it, but ZEC already inside can still be spent.

Check for it if any of these is true:

- You received ZEC at an address that starts with `zs`
- Your wallet shows a Sapling balance, or a banner that asks you to move Sapling funds
- You have an old wallet, a `wallet.dat` file or a seed phrase you have not opened in years

A Unified Address (`u1...`) can include a Sapling receiver too, so using one does not rule it out. The surest check is to open the wallet in an updated app and let it sync.

ZEC in Ironwood, Orchard or a transparent address is not part of this proposal.

If your ZEC is not in a wallet app:

- **On an exchange:** the exchange has to take care of it, not you. If you withdraw, use a `u1` or `t1` address, because new ZEC cannot go to a `zs` address anymore
- **On a Ledger, Trezor or Keystone:** these do not hold Sapling ZEC, unless you used the old Zondax app on a Ledger
- **On a Ledger with the old Zondax app:** Zkool can still move it if you type in the Ledger's seed phrase and turn on "Zondax Ledger Seed (Sapling)" under Advanced Options. That ends the Ledger's protection for every coin on it, so move your other coins to a new seed phrase first ([details](https://canishield.app/sapling))
- **In a FROST multisig:** the Zcash Foundation [asks you to move it out now](https://forum.zcashcommunity.com/t/frost-on-zcash-stop-new-deployments-and-move-funds-out-of-frost-multisigs-updated/60479), whichever pool it is in. Use the wallet version you have if it can still send, because an update may remove FROST
- **Only a seed phrase left:** see "Find your ZEC with only a seed phrase" further down

## What is proposed

On December 22, 2026, ten Zcash organizations [proposed](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414) pausing Sapling withdrawals from January 12, 2027. Sapling uses a different kind of elliptic curve from Orchard and Ironwood, and the best known attacks on that kind have improved quickly since November. The Zcash Foundation says it knows of no active attack and that the known ones are impractical today, so the pause is a precaution. Sapling would reopen once a quantum-safe recovery method is live.

| Question | Answer |
| --- | --- |
| Is it final? | No. The Zcash Community Advisory Panel and coinholder polls are [advisory](https://zfnd.org/the-sapling-pause-poll) and close on January 5, 2027. Miners also have to adopt the change. |
| What if I miss the date? | If the pause goes ahead, you could not spend Sapling ZEC until the pool reopens. No reopening date is set. |
| Will recovery cover me? | Funds from standard software wallets with a seed phrase are expected to be recoverable. Some keys exported from zcashd, for example with `z_exportkey`, may not be. |

## Which wallets can do it today

| Wallet | Sapling to Ironwood | How |
| --- | --- | --- |
| [ZODL](https://zodl.com) 3.24 or later (iPhone and Android) | Yes, in one transfer | Let it sync, then follow the offer on the Home screen. Software wallets only. |
| [Zkool](https://github.com/hhanh00/zkool2/releases) 6.40.1 or later | Yes, in smaller amounts | Open Note Migration. Choose Sapling as the source and Ironwood as the destination. |
| [Cake Wallet](https://cakewallet.com) 6.7.0 or later | Automatic | Keep the app updated and synced. There is no button to press. |
| [Vizor](https://vizor.cash/) 0.0.73 or later | Yes, in one step | Follow the banner on the Home screen. Not for Keystone or Ledger accounts. |
| [Nozy](https://www.nozywallet.com/) desktop beta.13 | Yes, one note at a time | Open the Sapling tab, press Shield Sapling and repeat until it is empty. It needs a Zebra node, so it suits advanced users. |
| Zingo | Not yet | Zingo PC 3.1.2 and Zingo mobile 3.1.1 move Orchard funds only. |
| YWallet | No | It no longer supports Zcash. Restore your seed phrase in Zkool instead. |

Sapling support is not confirmed for Edge, Unstoppable and Noir. Ask the wallet's team before you rely on them.

## Move it step by step

1. **Back up first.** Check that you have your seed phrase written down.
2. **Update your wallet** from its official site or app store. Versions from before NU8 cannot send.
3. **Let it sync fully.** An old wallet can take a while. If the balance looks too low, check your [wallet birthday height](/using-zcash/wallet-birthday-height).
4. **Start the move** using the table above. Read the amount and the fee before you confirm.
5. **Wait for it to confirm.** Then check that your Sapling balance is zero or close to it. Very small amounts can stay behind when they are worth less than the fee.
6. **Share a new address.** Stop giving out your `zs` address: only ZEC that is already in Sapling can still pay it.

Do not leave it until January 11. A large or old wallet can need more than one transaction.

## Keep it private

Every move out of Sapling shows the amount on the public chain. It does not show your address or where the ZEC goes inside Ironwood.

- **One transfer** is the fastest, but it shows the full amount at once
- **Smaller amounts over several days** reveal less. Zkool can split the move for you
- **Avoid sending to a transparent address.** Both the amount and your new balance would be public

If the deadline is close, moving in time matters more than splitting perfectly.

## Old wallet files and exported keys

Start here first if this is you, because recovery may not cover these keys.

- **zcashd `wallet.dat`, Zecwallet Lite, or a single Sapling key:** use [Argos](https://argos.sovright.com/) 2.1.0 or later. It scans the file or key and sends what it finds to an address you choose. Use a fresh Unified Address from an updated wallet
- **A seed phrase from an older wallet:** restore it in Zkool, then use Note Migration

Follow the full steps in [Recovering Funds](/using-zcash/recovering-funds).

## Find your ZEC with only a seed phrase

A seed phrase does not say where your ZEC is. An app has to search for it, and it can show zero while the ZEC is still there.

1. **Pick an app that takes your phrase.** ZODL 3.25 or later takes 12, 18 or 24 words. For 15 or 21 words, use Zkool or Argos.
2. **Enter an early [birthday height](/using-zcash/wallet-birthday-height).** The app skips every block before it. If you leave the field empty in Zkool, it starts from today and finds nothing old. Block 419,200 covers everything that was ever in Sapling, but it takes the longest.
3. **Let it sync, then look for Sapling.** In ZODL, tap your balance. In Zkool, look under Pool Balances. If there is ZEC in Sapling, move it as described above.

Still zero? Check these before you give up:

- **A phrase from zcashd:** it does not bring back zcashd's `zs` addresses in ZODL, Zkool or Argos. Look for the `wallet.dat` file and open that in Argos
- **A phrase from Zecwallet Lite:** use Argos, because other apps can miss some of its addresses
- **A phrase with more than one account:** restore it again in Zkool with [another Account Index](/using-zcash/recovering-funds#restoring-a-seed-from-a-different-wallet)

## Stay safe

Deadlines attract scammers.

- The move happens inside your own wallet. Nobody needs your seed phrase to help you
- Never type a seed phrase or key into a website, and never send ZEC to someone who offers to migrate it for you
- Download wallets only from their official pages

## Sources

- [Proposal to disable Sapling withdrawals on January 12 (Zcash Community Forum)](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414)
- [The Sapling pause poll (Zcash Foundation)](https://zfnd.org/the-sapling-pause-poll)
- [ZIP 219: Disabling Addition of New Value to the Sapling Chain Value Pool](https://zips.z.cash/zip-0219)
- [ZODL 3.24.0 for Android: changelog](https://github.com/zodl-inc/zodl-android/blob/3.24.0-4530/CHANGELOG.md)
- [ZODL 3.25.0 for Android: changelog](https://github.com/zodl-inc/zodl-android/blob/3.25.0-4637/CHANGELOG.md)
- [ZODL for iPhone: App Store version history](https://apps.apple.com/us/app/zodl-zcash-wallet/id1672392439)
- [Zkool changelog](https://github.com/hhanh00/zkool2/blob/main/CHANGELOG.md)
- [Cake Wallet: Ironwood migration](https://docs.cakewallet.com/cryptos/zcash/ironwood-migration)
- [Vizor: Sapling migration](https://github.com/chainapsis/vizor-wallet/blob/release/v0.0.74/docs/sapling-migration.md)
- [Nozy: Sapling to Ironwood source code](https://github.com/LEONINE-DAO/Nozy-wallet/blob/v2.4.10/src/sapling_tx.rs)
- [Zingo PC 3.1.1 release notes](https://github.com/zingolabs/zingo-pc/releases/tag/zingo-pc-3.1.1-210)
- [Can I Shield: per-wallet notes with sources](https://canishield.app/sapling), kept by the author of this page
- [FROST on Zcash: stop new deployments and move funds out (Zcash Foundation)](https://forum.zcashcommunity.com/t/frost-on-zcash-stop-new-deployments-and-move-funds-out-of-frost-multisigs-updated/60479)
- [zcashd: how it makes `zs` addresses (source code)](https://github.com/zcash/zcash/blob/v6.20.0/src/wallet/wallet.cpp#L118-L183)

## Related pages

- [NU8](/zcash-tech/nu8)
- [Ironwood](/zcash-tech/ironwood)
- [Shielded Pools](/using-zcash/shielded-pools)
- [Recovering Funds](/using-zcash/recovering-funds)
- [Wallets](/using-zcash/wallets)
