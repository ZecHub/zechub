<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zodl_Wallet_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Getting Started with Zodl

## TL;DR

- **Zodl** (formerly Zashi) is a free, self-custodial Zcash wallet for iOS and Android, made by [ZODL](/zcash-organizations/zodl).
- Create a wallet, then **back up your recovery phrase and birthday height** before you receive anything.
- To receive privately, share your **shielded address** (`u1…`). Zodl also shows a transparent and a post-quantum transparent address, but those are public.
- **Send** supports encrypted messages (memos) to shielded addresses. **Pay** and **Swap** connect your ZEC to other coins and services.
- Turn on **Tor Protection** in Advanced Settings for extra network privacy.

*Written for Zodl version 3.23 (December 2026). Screens may change in later versions.*

---

## Who is this for

- New Zcash users setting up their first wallet
- People switching to Zodl from another wallet
- Anyone who wants to know what each Zodl screen and setting does

<br/>

## 1. Create or restore a wallet

![Zodl welcome screen with two buttons: Restore Existing Wallet brings back a wallet with your 24-word recovery phrase, and Create New Wallet makes a brand-new wallet and recovery phrase](/content-images/zodl-01-welcome.webp)

When you first open Zodl, you'll see two buttons:

- **Create New Wallet** makes a brand-new wallet with a new recovery phrase.
- **Restore Existing Wallet** brings back a wallet you already have, using its 24-word recovery phrase.

When you restore, Zodl asks for your wallet's **birthday height**, the block height when the wallet was created. It tells Zodl where to start scanning. If you don't know it, use **Estimate block height** and pick the month you started using the wallet. Earlier is slower but safe; too late and you can miss funds. See [Wallet Birthday Height](/using-zcash/wallet-birthday-height).

## 2. Back up your recovery phrase first

Your **recovery phrase** is your wallet. Anyone who has it can take your ZEC, and nobody can recover it for you if you lose it.

To see it at any time:

**⋯ menu (top right) → More… → Advanced Settings → Zodl Recovery Phrase**

Zodl shows your **birthday height** on the same screen. Write down both, by hand, and keep them offline. Zodl blocks screenshots on this screen to protect you, so don't try to work around that with another phone's camera or a cloud note.

For how to store a backup safely, see [Self-Custody, Explained Simply](/start-here/self-custody-explained-simply).

## 3. The home screen

![Zodl home screen with labels: your ZEC balance, the main actions Receive, Send, Pay and Swap, Currency Conversion to show local currency, the eye icon to hide your balance, and the menu for Flexa, gift cards and settings](/content-images/zodl-02-home.webp)

- **Balance** in ZEC. Tap the **eye icon** to hide it, which is handy in public.
- Four buttons: **Receive**, **Send**, **Pay** and **Swap**.
- **Currency Conversion**: tap **Start** if you want balances shown in your local currency as well.
- Your transactions appear below. A new wallet shows "There's nothing here, yet."

## 4. Receiving ZEC

Tap **Receive**. Zodl shows three addresses:

![Zodl Receive screen with labels: the shielded u1 address is private and the one to share; Copy, QR Code and Request; the transparent t1 address is public like Bitcoin; the PQ transparent tu1 address is public and post-quantum, new with NU8; and the reminder to always use the shielded address](/content-images/zodl-03-receive.webp)

| Address | Starts with | Private? | Use it for |
|---|---|---|---|
| **Zcash Shielded Address** | `u1` | Yes | Almost everything. Share this one |
| **Zcash Transparent Address** | `t1` | No, it's public like Bitcoin | Exchanges or services that can't send to shielded addresses |
| **Zcash PQ Transparent Address** | `tu1` | No, it's public | The new post-quantum transparent address added in [NU8](/zcash-tech/nu8) |

Under the shielded address you'll find:

- **Copy** to paste it into a message or an exchange
- **QR Code** for someone to scan
- **Request** to create a payment request for a set amount

Zodl's own reminder is the rule to follow: *for privacy, always use the shielded address.* If ZEC does land on a transparent address, shield it into your shielded balance before you spend it. See [Shielded Zcash, Explained Simply](/start-here/shielded-zcash-explained-simply).

## 5. Sending ZEC

![Zodl Send screen with labels: Send to accepts a pasted address, the Address Book or a QR code; Max sends everything; the encrypted message holds up to 512 characters for shielded addresses only; Review lets you check before confirming](/content-images/zodl-04-send.webp)

Tap **Send**:

1. **Send to:** paste a Zcash address, pick one from your **Address Book** (person icon), or scan a **QR code**.
2. **Amount:** type it in ZEC, or tap **Max** to send everything.
3. **Message:** add an optional encrypted memo, up to 512 characters. Memos only reach **shielded** addresses; a transparent address can't receive them. See [Memos](/using-zcash/memos).
4. Tap **Review**, check the address and amount carefully, then confirm.

Zodl sets the fee for you. See [Zcash Fees](/using-zcash/transactions#zcash-fees).

## 6. Paying and swapping

![Zodl menu with labels: Pay with Flexa to spend ZEC at retail stores, noting Flexa can see your IP; Redeem Gift Card; and More, which opens Settings](/content-images/zodl-05-menu.webp)

These features connect your ZEC to other coins and businesses through outside services. Zodl notes that *information shared with Zodl integrations is subject to their privacy policies.*

- **Pay:** pay someone who wants a different coin. Zodl's CrossPay feature lets you spend shielded ZEC while the recipient is paid in the asset they asked for, routed through NEAR Intents. The payment on the other chain is public; the Zcash side stays private.
- **Swap:** swap between ZEC and other cryptocurrencies without a centralized exchange.
- **Pay with Flexa** (⋯ menu): spend ZEC at retail stores that accept Flexa. Zodl warns that Flexa can see your IP address when it shows merchants; Zodl can't.
- **Redeem Gift Card** (⋯ menu): scan or paste a Zcash gift card to add its funds to your wallet.

## 7. Settings worth knowing

![Zodl Settings screen with labels: Address Book saves addresses you pay often, Coinholder Polling lets you vote in Zcash polls, and Advanced Settings holds backup, Tor, exports and reset](/content-images/zodl-06-settings.webp)

Open them from **⋯ → More…**:

| Setting | What it does |
|---|---|
| **Address Book** | Save addresses you pay often, so you don't paste the wrong one |
| **Currency Conversion** | Show balances in your local currency |
| **Beta: Coinholder Polling** | Take part in Zcash coinholder polls from your wallet |
| **App Theme** | Light or dark mode |

Under **Advanced Settings**:

![Zodl Advanced Settings with labels: Recovery Phrase shows your 24 words and birthday height; Export Viewing Key can't be taken back, so share carefully; Tor Protection hides your IP from servers; Reset Zodl deletes the wallet from this phone, so back up first](/content-images/zodl-07-advanced.webp)

| Setting | What it does |
|---|---|
| **Zodl Recovery Phrase** | Shows your recovery phrase and birthday height |
| **Export Private Data** | Exports wallet data. Keep the file private |
| **Export Viewing Key** | Lets someone see your shielded history without being able to spend. A viewing key can't be taken back, so share it carefully. See [Viewing Keys](/zcash-tech/viewing-keys) |
| **Export Tax File** | Exports your transaction history for taxes |
| **Choose a Server** | Picks which server your wallet syncs from |
| **Tor Protection** | Routes wallet traffic through Tor so servers can't easily see your IP address |
| **Crash Reporting** | Controls whether crash reports are sent |
| **Reset Zodl** | Deletes the wallet from this phone. **Back up your recovery phrase first**, or your funds are gone |

<br/>

## Common mistakes

- **Skipping the backup.** If your phone is lost or broken and you have no recovery phrase, your ZEC is gone.
- **Sharing the transparent address by habit.** Use the shielded `u1` address unless a service can't send to it.
- **Spending straight from a transparent balance.** Shield it first.
- **Resetting before backing up.** Reset Zodl only after you've confirmed your recovery phrase and birthday height are written down.
- **Restoring with a birthday height that's too late.** Older payments won't show up. When in doubt, go earlier.

<br/>

## Related pages

- [ZODL](/zcash-organizations/zodl), the team behind the wallet
- [Wallets](/using-zcash/wallets), the full list, including Zodl's supported pools and features
- [Wallet Birthday Height](/using-zcash/wallet-birthday-height)
- [Self-Custody, Explained Simply](/start-here/self-custody-explained-simply)
- [Shielded Zcash, Explained Simply](/start-here/shielded-zcash-explained-simply)
- [Keystone with Zodl](/guides/keystone-zashi), for hardware wallet users
- [NU8](/zcash-tech/nu8)
