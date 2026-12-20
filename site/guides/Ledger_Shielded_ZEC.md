<a href="https://github.com/zechub/zechub/edit/main/site/guides/Ledger_Shielded_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ledger Shielded ZEC User Guide

> Hold, receive and send private (shielded) ZEC with your Ledger hardware wallet in Ledger Wallet Desktop.

## TL;DR

* Since 23 September 2026, Ledger Wallet Desktop supports shielded ZEC. One Zcash account has a transparent balance and a private balance in the Ironwood pool.
* Desktop only for now. Mobile support is announced as "coming soon".
* You need a Nano S Plus, Nano X, Stax or Flex (not the original Nano S), the latest Ledger Wallet Desktop (at least 4.25.0) and Zcash app 3.12.0+. Older versions can't sign Zcash transactions since NU7 (6 November 2026), and app versions before 3.12.0 do not accept the NU8 branch ID (NU8 activates at block 3,685,000, 17 December 2026).
* Click **Enable shielded** once: your Ledger exports a viewing key so the desktop app can find your private funds. Spending keys never leave the device.
* Receive to the private address (u1...) when you can. Moving ZEC from your transparent balance to private works, but links the two.
* Every send is reviewed and signed on the Ledger screen. Check addresses there, character by character.

## Core Explanation

Zcash has two kinds of balance. Transparent ZEC (t1 addresses) works like Bitcoin: amounts and addresses are public. Shielded ZEC lives in a shielded pool, where the sender, receiver and amount are encrypted on-chain.

Ledger keeps your spending keys on the hardware device. To show a private balance, Ledger Wallet Desktop needs a Unified Full Viewing Key (UFVK). The device exports it once, and the desktop app uses it to scan the blockchain for your shielded notes. A viewing key can see your shielded history but cannot spend, so treat it as private information.

The steps below cover installing the Zcash app, adding an account, enabling the private balance, receiving, shielding transparent ZEC and sending from the private balance.

## Overview

On 23 September 2026 Ledger added native shielded ZEC to Ledger Wallet Desktop. One Zcash account now holds a transparent balance and a private balance in Zcash's Ironwood pool. Your private keys stay on your Ledger, and every transaction is reviewed and signed on the device.

**Desktop only.** Ledger's announcement says shielded ZEC is "available on Ledger Wallet Desktop only. Mobile support is not available at this time, but is coming soon." The desktop app shows the same notice. Checked on 15 October 2026.

## Preparation

- A Ledger device that runs the Zcash app: Nano S Plus, Nano X, Stax or Flex. The current Zcash app is not built for the original Nano S.
- The latest Ledger Wallet Desktop, at least 4.25.0, downloaded only from [ledger.com](https://www.ledger.com). Shielded ZEC arrived in 4.21, but 4.25.0 is the first release that signs under NU7's consensus branch ID ([ledger-live#23671](https://github.com/LedgerHQ/ledger-live/pull/23671)). NU7 activated at block 3,543,405 on 6 November 2026. 4.33.0 is the first release whose Zcash signer ([device-signer-kit-zcash 0.12.0](https://github.com/LedgerHQ/device-sdk-ts/blob/main/packages/signer/signer-zcash/CHANGELOG.md)) has NU8 branch ID support. Ledger has not published a Desktop minimum for NU8, so update to the newest release. The screenshots in this guide were taken with 4.24.0.
- Zcash app 3.12.0 or later on your Ledger. 3.10.0 was the first version that accepted NU7's consensus branch ID, and 3.12.0 is the first that accepts NU8's ([app changelog](https://github.com/LedgerHQ/app-zcash/blob/main/CHANGELOG.md)). This guide was written with 3.9.4.
- A small amount of ZEC to test with. Every step below was done on mainnet with 0.001 ZEC. Each transaction costs a small network fee (0.00015 ZEC in our test).
- Your 24-word recovery phrase stays on paper. Never type it into a computer or share it.

## Step by Step Guide (Ledger Wallet Desktop)

**1. Install or update the Zcash app**
- Open Ledger Wallet, connect and unlock your Ledger, and open **My Ledger**. Allow the connection on the device.
- Search for **Zcash** in the app catalog, then click **Install**, or **Update** if it is already installed.
- Open the Zcash app on your Ledger. The screen reads "Zcash app is ready". Scroll right to **App info** to check the version.

**2. Add a Zcash account**
- In Ledger Wallet, choose **Add account**. In **Select asset**, search for Zcash and pick **Zcash (ZEC)**, not a wrapped token such as Binance-Peg Zcash Token.
- With the Zcash app open on your Ledger, Ledger Wallet finds your account. Tick it under **Select the accounts you want to add** and click **Confirm**.
- The account page shows **Available balance**, **Transparent balance** and **Private balance**, plus an **Enable shielded** button.

![Zcash account in Ledger Wallet Desktop showing the desktop-only notice, transparent and private balances, and the Enable shielded button](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-01-account-desktop-only.png)

**3. Enable the private balance**
- Click **Enable shielded**. The **Enable Zcash private balance** window has four steps: Birthday, UFVK, Device and Confirmation.
- **Birthday:** for a new account, keep the birthday height on today's date. Only tick "This account received shielded ZEC in the past" if you know it did, because scanning from block 0 can take a long time.
- **UFVK and Device:** Ledger Wallet asks your Ledger to export your Unified Full Viewing Key (UFVK). Read the screens on the device and approve. If you see "Device connection lost", make sure the Zcash app is open, approve promptly and click **Retry**.
- When you see **UFVK successfully imported**, click **Start sync**. When syncing finishes, the button changes to **Update balance** with a "Last sync" time.
- The viewing key stays on your computer. It can find your shielded funds but cannot spend them.

![Enable Zcash private balance window showing UFVK successfully imported and the Start sync button](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-02-ufvk-imported.png)

**4. Receive ZEC and verify both addresses on your Ledger**
- Click **Receive** and pick your Zcash account. Ledger Wallet shows an **Address for Zcash 1** (transparent, starting with t1) and a **Private address for Zcash 1** (starting with u1). Earlier addresses stay valid.
- Your Ledger shows "Verify Zcash addresses", the **Private address** across two pages, then the **Public Address**. Compare every character with the screen before you share either address, then confirm on the device.
- Prefer the private address; use the transparent one only when the sender supports nothing else.

![Ledger Wallet Receive window showing the transparent address and the private address for Zcash 1](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-03-receive-addresses.png)

![Ledger device screens: Verify Zcash addresses, Private address in two pages, then Public Address](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-04-device-verify-addresses.png)

**5. Move transparent ZEC into your private balance**
- Click **Send**. Under **Self transfer**, choose **Send to private balance**.
- Enter an amount or use 25%, 50%, 75% or **Max**. Check the network fee, then click **Review**.
- On your Ledger, step through: "Review transaction to send ZEC", "Transfer from public to private address", the amount, the output address in two pages, the fee and the expiry height. Check that the output address matches your private address from step 4, then press both buttons on **Sign transaction**.
- Ledger Wallet shows **Transaction sent**. In the transaction details, the type reads **Private (Ironwood)**.
- Ledger Wallet notes that a self transfer links your shielded funds to your public address. Receiving straight to your private address keeps them unlinked.

![Send ZEC window in Ledger Wallet with the Self transfer option Send to private balance](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-05-send-to-private-balance.png)

![Ledger device review screens for moving ZEC from the transparent balance to the private address, ending with Sign transaction and Transaction signed](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-06-device-review-shielding.png)

- After the transaction confirms, the transparent balance goes down and the private balance goes up. New shielded funds show as "maturing" until they have enough confirmations to spend.

![Zcash account after shielding: transparent balance reduced, private balance increased and shown as maturing](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-07-balances-after-shielding.png)

**6. Send ZEC from your private balance**
- Once the private balance is spendable, click **Send** and set **Transfer from** to **Private balance**.
- Paste the recipient's address and enter the amount. You can add an encrypted **Memo (optional)** of up to 512 bytes, which only the recipient can read.
- Review the recipient, amount and fee on your Ledger, then press both buttons on **Sign transaction**.

![Sent transaction from the private balance in Ledger Wallet transaction details](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-08-private-send.png)

## Good to Know

- Shielded ZEC on Ledger is desktop only for now (checked 15 October 2026).
- Ledger Wallet's private balance uses the Ironwood pool.
- Ledger says you can share read-only access to your transaction history with a tax advisor. Anyone with your viewing key can see your shielded history, so share it only on purpose.
- The device screens in this guide were captured with Ledger's Speculos emulator (Nano S Plus) running Zcash app 3.9.4, connected to Ledger Wallet Desktop 4.24.0 on Zcash mainnet. A physical Ledger runs the same app and shows the same screens. Both versions predate NU7, so install the versions listed under Preparation.

## Extra Help

- [New in Ledger Wallet: Native Shielded Zcash Support](https://www.ledger.com/blog-native-shielded-zcash-support) (Ledger's announcement)
- [Ledger Help Center](https://support.ledger.com)
- [ZecHub Wallets page](/using-zcash/wallets)
- [Shielded Pools](/using-zcash/shielded-pools) and [Viewing Keys](/zcash-tech/viewing-keys) on ZecHub
- Another hardware wallet option: the [Keystone Zashi User Guide](/guides/keystone-zashi)
