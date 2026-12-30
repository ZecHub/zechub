<a href="https://github.com/Zechub/zechub/edit/main/site/Using_Zcash/Recovering_Funds.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Wallet Fund Recovery

**Why keep your recovery material?**

Seeds, spending keys, viewing keys, and wallet files are not interchangeable. A seed phrase can derive wallet keys for many wallets, but it does not replace every legacy key or wallet file. A viewing key can reveal shielded activity but cannot authorize a spend.

Recovery depends on having the correct spending authority and a currently supported path for the pool that holds the funds. Keep recovery material private and never share seeds, spending keys, or wallet files with anyone you do not trust.

# Security and Responsibility

It is crucial for users to understand the risks involved in dealing with private keys and to keep these keys protected from unauthorized access. The security of funds depends on the user's responsibility to safeguard their private keys.

## Legacy shielded funds: Sprout, Sapling and Orchard

Older shielded ZEC may need to be migrated as part of recovery. The route depends on which shielded pool currently holds the funds.

> **NU7 activated on Mainnet on November 6, 2026 (UTC), at block 3,543,405.** It disallows version 4 transactions ([ZIP 2003](https://zips.z.cash/zip-2003)), and Sprout funds can only be spent in version 4 transactions, so the migration path out of the legacy Sprout pool no longer works.
>
> **Sprout is now frozen in ice.** Existing tools can no longer move Sprout funds into Sapling, transparent addresses, or any other destination. ZIP 2003 does not burn Sprout funds and leaves open the possibility of a future recovery method, but none is currently planned. If you hold Sprout keys, keep them safe.

## The answer in one page

| Your funds are in | Migration route | What to do |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (no longer possible) | Since NU7 activated (block 3,543,405), Sprout funds cannot be moved on Mainnet; see the note above. Keep your `wallet.dat` or Sprout spending key safe. Argos 2.0.0 removed Sprout scanning and spending, and the legacy sidecar route depends on the version 4 transactions that NU7 disallows. |
| **Sapling** | **Sapling → Ironwood** | No Sprout recovery environment is needed. Use a current wallet that can both recover or spend your specific Sapling account and construct Ironwood transactions. Ironwood support alone does not prove legacy-Sapling recovery support. |
| **Orchard** | **Orchard → Ironwood** | Orchard is exit-only. Use a current compatible wallet's built-in Orchard-to-Ironwood migration flow. See [Recovered funds and the Ironwood pool](#recovered-funds-and-the-ironwood-pool). |

### Five-question decision flow

1. **Is it Sprout?** A seed phrase alone points to a later Sapling/Orchard-era recovery path, not Sprout. A `zc...` address, or a restored wallet reporting a Sprout balance, points to Sprout.
2. **What recovery material do you have?** Look for `wallet.dat`, the old computer or datadir, a `z_exportwallet` backup, or an exported Sprout spending key. A `zc...` address alone is not enough.
3. **Argos or the legacy sidecar?** For Sprout, neither works since NU7: keep the keys and stop here. For transparent or Sapling funds in a `wallet.dat`, a Zecwallet Lite seed or file, or a standalone Sapling spending key, use [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.1.0 or later. If the funds are in Sapling, don't put this off: as of 30 December 2026, a pause of all Sapling transactions from 12 January 2027 is [proposed](https://forum.zcashcommunity.com/t/60414), not decided.
4. **Do you already have a synchronized, unpruned zcashd datadir?** This matters only for the legacy sidecar route. Copy existing node data only after a clean shutdown; otherwise the field guide covers the snapshot/from-scratch options.
5. **Where do the funds end up?** **Ironwood.** Sprout crosses through Sapling first because there is no single direct Sprout-to-Ironwood transaction. Do not stop at Sapling.

### Full ZEC Pool Migration Field Guide

For the complete migration reference, including detailed recovery routes, commands, fees, hardware requirements, privacy considerations, troubleshooting, and source notes, read the full guide.

**Version 1.1 · Updated September 18, 2026**

[Read the full ZEC Pool Migration Field Guide in ZecHub](/research/zec-pool-migration/view)

> **Before you start:** first establish **what you are recovering and what recovery material you still have**. A current wallet seed or supported non-Sprout spending key may only need a normal restore. Older material — such as a Zecwallet Lite seed, a legacy `wallet.dat`, or a standalone Sapling or Sprout spending key — may need a dedicated recovery path.
>
> If you think the funds are in **Sprout**, confirm that you still have spending authority before committing time to recovery. A `zc...` address or viewing material alone is not enough to move the funds.
>
> **YWallet no longer supports Zcash after Ironwood.** Use **Zkool** for ordinary non-Sprout restores from supported seeds and keys. Use **Argos** 2.1.0 or later for Zecwallet Lite recovery, legacy wallet files, and standalone Sapling spending keys. Sprout funds cannot be moved since NU7 (see the note above); Argos still identifies Sprout records in a wallet file but no longer scans or spends them.
>
> Use the table below based on **what you actually have**, not the recovery tool you remember using.

| You have | Start here |
| --- | --- |
| A seed phrase or supported **non-Sprout spending key** from a current or recently maintained wallet, including old YWallet Zcash material | [Zkool](#fund-recovery-with-zkool) |
| A **viewing key only** | Zkool can import supported viewing keys for read-only access, but a viewing key cannot authorize recovery spending. Find the corresponding seed or spending key. |
| A 24-word **Zecwallet Lite** seed | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| A Zecwallet Lite or zcashd `wallet.dat`, or a standalone Sapling spending key | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Use [v2.1.0](https://github.com/sovright/argos/releases/tag/v2.1.0) (December 20, 2026) or later: older versions can't sweep since NU8 activated on December 17, 2026. |
| Sprout material (a `zc...` balance in a `wallet.dat`, or a Sprout spending key) | No tool can move it since NU7; see the note at the top of this page. Keep it safe. The legacy sidecar route in the [full field guide](/research/zec-pool-migration/view) no longer works on Mainnet. |
| No working seed or spending key, but a locked device, forgotten password, or failed disk | [Professional recovery](#professional-recovery-when-you-do-not-have-the-seed). Never send a working seed or spending key to someone who contacts you unsolicited. |

## Fund Recovery with Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) is the maintained Zcash successor to YWallet from the same developer. It supports transparent and modern shielded recovery paths, including legacy Sapling keys, but **not Sprout**.

Two situations are covered here:

1. **Restoring an account** from a seed phrase, private key, or viewing key
2. **Sweeping funds** out of a wallet that only ever supported transparent addresses

### 1) Restoring an Account

1. Install Zkool 6.40.1 or later from the [releases page](https://github.com/hhanh00/zkool2/releases) and open it
2. On the **Account Manager** (the main page), tap the **+** button to reach the **New Account** screen
3. Enter an **Account Name** to identify this account
4. Turn on **Restore Account?**. This reveals the key and birth height fields
5. Paste your key into **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool accepts seed phrases, Sapling secret keys, transparent extended keys, and supported viewing keys. A viewing key is read-only and cannot authorize a spend.
6. Enter a **Birth Height** for an old account. Zkool does not scan blocks before this height, so choose a height earlier than the wallet's first activity if you are unsure. A birth height set too late can make real transactions appear to be missing.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Save the account, then sync it

### Restoring a seed from a different wallet

If the seed came from a wallet that follows ZIP 316 — including ZODL (formerly Zashi), Zingo, or zcashd — turn on **Advanced Options** and enable **Use Internal Change** before saving.

ZIP 316 uses a separate internal/change address. Restoring one of these accounts without **Use Internal Change** can make change outputs appear to be missing even though the funds still exist.

Two more fields live under **Advanced Options**:

- **Extra Passphrase (optional)**, only if the original wallet used one
- **Account Index**, if the original wallet held several accounts on one seed. The funds may be under a different index

> **These two only appear once a valid seed phrase is in the Key field.** With the field empty, or holding a private or viewing key, Zkool shows just **Use Internal Change** and **H/W Ledger**. Paste the seed first, then open Advanced Options.

### 2) Sweeping Funds from a Transparent-Only Wallet

If the old wallet or account held **transparent ZEC only**, restore the account first, find every used transparent address, then move the funds to a current shielded destination you control. Do not assume an old wallet brand was always transparent-only; some products added shielded support in later versions.

1. Restore the account using the steps above
2. Open the account and go to the **Receive Funds** page
3. Tap the magnifying glass in the top bar (**Find other transparent addresses**). Wallets that rotate addresses, such as Ledger and Exodus, generate many transparent addresses from one seed, and this finds the ones holding funds
4. **Reset and sync the account afterwards.** The newly found addresses only pick up their balances on the next scan, so skipping this makes it look like the sweep found nothing
5. Go to the **Send** page. Next to the balance you will find three icon buttons. They have no text labels, so hover or long press to see their names:
   - **Shield One** (outlined shield) moves one transparent address at a time
   - **Shield All** (solid shield) moves everything from every transparent address at once
   - **Unshield All** (open padlock) goes the other way, into a transparent address

> **Shield One is the more private choice.** Shielding several addresses in one transaction publicly links them as belonging to the same person. Zkool warns about this itself before running Shield All.

6. Review the transaction and send it

Unshield All is useful when withdrawing to an exchange that only accepts transparent addresses. The shielding buttons only appear if the account has a shielded address, and Unshield All only if it has a transparent one.

## Zecwallet Lite and legacy wallet recovery with Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) is no longer maintained and its repository is archived. Its seed derivation differs from the layout used by current wallets, so importing the same phrase into a modern wallet can miss funds held at Zecwallet Lite's additional derived addresses. [Argos](https://argos.sovright.com), from Sovright, is a desktop recovery workspace built for this and other legacy recovery cases.

Argos reads Zecwallet Lite seeds and wallet files, zcashd `wallet.dat`, and standalone Sapling extended spending keys. From a Zecwallet Lite seed it recovers transparent, Sapling, Orchard and Ironwood funds. From a zcashd `wallet.dat` it recovers Sapling funds, or transparent funds if the file has no Sapling keys. If it has both, [the transparent ZEC stays behind](#wallet-files-and-standalone-keys). It does not find the Orchard and Ironwood funds of zcashd's unified accounts (made with `z_getnewaccount`), so restore those accounts from the wallet's seed phrase with [Zkool](#restoring-a-seed-from-a-different-wallet), one **Account Index** at a time. Since 2.0.0 it no longer scans or spends Sprout: when a wallet file holds Sprout records, Argos identifies them, explains the NU7 restriction, and recovers the other keys. Argos is a recovery tool, not a day-to-day wallet: inspect the source material locally, scan, then sweep into a maintained wallet you control.

Least Authority [audited](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) the tool. Recovery itself is free. An optional donation to Sovright can appear during the sweep.

> **Never type a seed into a website.** The Argos site is only the download and the [user guide](https://argos.sovright.com/guide.html). Keys stay in the signed desktop app. Validation is local against the BIP-39 checksum. The seed field clears once the scan starts. Anyone who messages you asking for that seed "to help recover your funds" is scamming you.

### Before you open Argos

1. Download the desktop app from the [official Argos site](https://argos.sovright.com) or the [GitHub releases page](https://github.com/sovright/argos/releases). Verify checksums or signatures when they are published.
2. Use **Argos 2.1.0 or later**. Versions 2.0.0 and earlier can't sweep since NU8 activated on Mainnet (block 3,685,000, December 17, 2026), because they don't know the new rules. [2.1.0](https://github.com/sovright/argos/releases/tag/v2.1.0) (December 20, 2026) adds NU8. If a recovery was interrupted on an older build, keep the original wallet and the old recovery data: updating does not make old signed transactions valid. Check the saved transaction status, then run a fresh scan and review the proposal before sweeping again.
3. Work on a machine you trust. Prefer full-disk encryption. Do not screen-share while a seed, passphrase, or spending key is visible.
4. Have a destination Unified Address ready from a maintained wallet you control, such as [ZODL](https://zodl.com/). Confirm the address in that wallet before you paste it into Argos.

### Seed recovery

1. Open Argos, read and accept its Terms of Service (it won't scan or sweep without them), and choose **I have my seed phrase**. A seed recovery does not need a wallet file.
2. Paste the phrase and click **Validate seed**. If it says the seed is valid, continue.
3. Enter a [**birthday block height**](../using-zcash/wallet-birthday-height), or the closest estimate of when the wallet was created. An earlier height is slower but safer than guessing too late.
4. Leave the server on **Recommended**, or enter lightwalletd URLs. Comma-separated URLs are tried in order. Public examples:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Paste the destination Unified Address.
6. Click **start scan**. This can take minutes or days depending on the birthday height. You can quit and resume later, but you will need the seed again with the same settings, so keep it at hand.
7. When the scan finishes, click **Review & Sweep**. Check the destination, the fee and the net amount, tick the box, then click **Sweep Funds**.
8. **If an account holds transparent ZEC, you need a second sweep.** The first one only moves that ZEC into the shielded pool of your old seed, and leaves the account's other shielded funds there too. Wait until it is mined, click **Check transaction status**, then scan and sweep again. You are done when a new scan shows 0 and the full amount, less fees, is in your destination wallet.

Broadcasting a sweep is irreversible. Keep the original seed or wallet file until every relevant pool has been swept and the destination wallet shows the expected funds. Once recovery is complete, retire legacy secrets rather than continuing to use them for new activity.

### Wallet files and standalone keys

On the welcome screen, **I have a wallet file** covers a Zecwallet Lite file, a zcashd `wallet.dat`, or standalone Sapling extended spending keys. Standalone Sprout spending keys can no longer be swept (see [Sprout notes](#sprout-notes)).

Argos reads wallet files without modifying them. If the wallet is encrypted, enter the passphrase when asked; it is used in memory and is not written to disk. Review the transparent, Sapling, and Sprout key counts before you start a scan. For a file from a zcashd older than 5.0, Argos always warns that it was "only partly recovered", because it can't verify the old HD seed. It still reads every key stored in the file. In our tests with files from zcashd 2.1.2 and 4.4.1 it missed no funds, but compare the amounts with your own records and keep the file.

**If the file has Sapling keys, Argos 2.1.0 doesn't sweep its transparent ZEC.** The scan shows the amount, but the sweep leaves it at the old addresses, and a second sweep fails. Nothing is lost as long as you keep the file. After the Sapling sweep, move the rest:

- **Unified accounts:** restoring them in Zkool, as described above, brings their transparent ZEC along.
- **Other transparent addresses:** move their keys to a new `wallet.dat` without Sapling keys, and sweep that file. This needs zcashd 6.20.0, but not a synced node:
  1. Create two empty folders, here `/path/to/old` and `/path/to/new`. zcashd no longer starts in a data folder that has reached its end-of-support height (block 3,417,100), so don't use your old one. In both, create a `zcash.conf` with this line: `i-am-aware-zcashd-will-be-replaced-by-zebrad-and-zallet-in-2025=1`. Also create an empty folder for the exported keys, and add its full path to the `zcash.conf` in `/path/to/old`: `exportdir=/path/to/keys`
  2. Copy your `wallet.dat` into `/path/to/old` and start `zcashd -datadir=/path/to/old -connect=0 -listen=0`. If it stops with ``Assertion `pindexFork != nullptr' failed`` (this happens with a backup from an old node's first run), move your copy out of the folder, start and stop zcashd once, replace the `wallet.dat` it made with your copy, and start again.
  3. In a second terminal, run `zcash-cli -datadir=/path/to/old z_exportwallet keys`. If the wallet is encrypted, unlock it first with `walletpassphrase`. This writes all keys, including those of change addresses you may not know about, to `/path/to/keys/keys`. Then run `zcash-cli -datadir=/path/to/old stop`.
  4. Start zcashd the same way with `/path/to/new`. Run `zcash-cli -datadir=/path/to/new importwallet /path/to/keys/keys`, which imports only the transparent keys. Don't create any addresses in this wallet. Stop zcashd again.
  5. Sweep `/path/to/new/wallet.dat` with Argos.

The exported file holds all keys of the wallet and its recovery phrase, unencrypted. Do this on a computer you trust, and delete the file afterwards. Keep the original `wallet.dat` until the full amount, less fees, is in your destination wallet.

Viewing keys are not accepted for a sweep because they cannot authorize spending. Argos leaves view-only addresses in a `wallet.dat` out without naming them, so compare its address list with your own and keep the file.

### Sprout notes

Argos 1.x could scan for Sprout notes and sweep them into Sapling. NU7 disallows version 4 transactions, the only format that can spend Sprout funds, so [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) removed Sprout scanning and spending. Wallet import still identifies Sprout records and explains the restriction while it recovers the supported keys.

If you hold Sprout funds, keep the `wallet.dat`, the Sprout spending key and any spend-capable checkpoint an older Argos wrote. ZIP 2003 does not burn Sprout funds and leaves a future recovery method possible, though none is planned.

## Recovered funds and the Ironwood pool

Since the Ironwood (NU6.3) upgrade activated on 28 July 2026, the Orchard pool is spend-only. No new value can enter it, and existing value leaves through the turnstile into Ironwood.

If your recovered funds are in Orchard, move them to Ironwood using a **current wallet's built-in migration flow**. Orchard is exit-only after NU6.3.

Zkool 6.42.0 is current as of December 27, 2026 and supports Ironwood. Use [6.40.1](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.40.1) or later: earlier builds don't know NU8 (block 3,685,000, December 17, 2026), so the network rejects the transactions they build. Its migration design is privacy-focused but is not the same thing as claiming ZIP 318 conformance. Other current wallets may use ZIP 318-style staged migration. Follow the installed wallet's current migration screen and release notes rather than inventing a manual amount or schedule.

A staged migration can use multiple transactions, so the total fee can be higher than a one-shot transfer.

> **Migration amounts are public.** When value crosses the turnstile, the amount and block height are visible on chain even though the sender and receiver remain shielded. Use the wallet's built-in private/staged migration policy when privacy matters, and use network-level privacy such as Tor or another trusted privacy layer where appropriate. Network privacy can hide your IP link; it does not hide the public crossing amount.

## Deep Recovery with ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) is a **work-in-progress** Zingo Labs recovery project currently focused on Zecwallet Lite wallet files and wallet-format migration. Its README currently directs fund recovery users to the **Zingolib** export option while fuller ZeWIF support is still being developed.

Treat it as an advanced/edge-case tool rather than the default recovery path. For ordinary Zecwallet Lite seeds, wallet files, zcashd `wallet.dat`, and supported standalone spending keys, try Argos first. Verify anything recovered by ZExCavator in a maintained wallet before relying on it.

## Professional recovery when you do not have the seed

If the seed or key is gone, a self-hosted restore cannot start. Some people in that position use a professional recovery firm for forgotten passwords, hardware failures, or unreadable disks.

That path is not the same as restoring a seed you still have. Do not hand a working seed to anyone who offers to "recover" it for you. The scam version of this service is common.

[Unciphered](https://unciphered.com) is one firm that does this work in-house and has been covered in places such as Wired. They are a general crypto recovery service, not a Zcash-specific tool, and they charge for the work. ZecHub does not endorse any recovery firm. If you go this route, confirm the official domain yourself and assume anyone who DMs you first is a scammer.

If you still have a working seed or spending key, start with a self-hosted recovery path such as Zkool or Argos on your own machine instead.

## YWallet is no longer maintained

YWallet was the recommended recovery tool on this page for a long time, and many older guides still point at it.

Its developer now states that YWallet no longer supports Zcash since the Ironwood update and directs Zcash users to **Zkool**, the maintained successor. Preserve old YWallet seed/key material, but do not begin a new Zcash migration in YWallet.

If you already have Zcash recovery material from YWallet, restore it in Zkool using the supported seed/key path above.

## Related pages

- [Wallets](/using-zcash/wallets) - which wallets are maintained and their Ironwood readiness, including Argos
- [Ironwood](/zcash-tech/ironwood) - what the upgrade changed and why funds migrate
- [Memos](/using-zcash/memos) - how encrypted memos work
- [Viewing Keys](/zcash-tech/viewing-keys) - read only access without spending power
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - public lightwalletd endpoints Argos can use
- [Argos user guide](https://argos.sovright.com/guide.html) - official walkthrough from Sovright
- [Naomi Brockwell on recovery tools](https://x.com/naomibrockwell/status/2079146521405333526) - Argos walkthrough and a note on professional recovery
- [Where's My ZEC](https://cryppit.github.io/wheres-my-zec/) - trace a ZEC transaction through a THORChain swap or the NEAR Omni bridge (free, keyless, read-only)
- [Zcash Refund Helper](https://cryppit.github.io/zec-refund-helper/) - the NEAR Omni bridge's own refund steps for a ZEC deposit it never credited (free, keyless, read-only)
