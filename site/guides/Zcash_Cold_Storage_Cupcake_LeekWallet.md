# Zcash cold storage with Cupcake and LeekWallet

## TL;DR

- Use a dedicated offline phone with Cupcake and a second device with Cake Wallet for a QR-only setup.
- Build LeekWallet Zcash as a testnet project. The Android companion pairs by USB or Bluetooth and offers experimental QR signing.
- Back up recovery words offline and rehearse a restore before relying on either setup.

Cold storage keeps the keys that can spend your ZEC on a separate device. An online wallet checks your balance and prepares transactions. You review and approve each spend on the signer before the online wallet can broadcast it.

| Signer | Online companion | Which setup to use |
| --- | --- | --- |
| Cupcake on a dedicated Android phone or iPhone | Cake Wallet on Android, iPhone or iPad | A QR-only setup with a spare phone. Requires [Cupcake 1.2.1](https://github.com/cake-tech/cupcake/releases/tag/v1.2.1) and [Cake Wallet 6.7.0](https://github.com/cake-tech/cake_wallet/releases/tag/v6.7.0) or newer. |
| LeekWallet Zcash on an ESP32-S3 CAM board | The project's LeekWallet Zcash Android fork | An experimental build for learning and testnet. Its documented setup pairs over USB or Bluetooth before trying QR signing. |

The companion gets a viewing key so it can find your transactions and generate receive addresses. Anyone who obtains that key can learn about your wallet activity. Share a receive address with a payer. Keep the pairing QR and viewing key private. [Zcash unified viewing keys](https://zips.z.cash/zip-0316)

**Already using Cupcake?** An offline phone doesn't update itself. Sends fail with older versions since the NU8 network upgrade (block 3,685,000, December 17, 2026): Cupcake 1.2.0 can't sign NU8 transactions, and Cake Wallet 6.6.1 and older prepare transactions that the network rejects. Your ZEC is not lost. Check that you have your recovery words and any passphrase, update Cake Wallet, then bring the signer online only long enough to update Cupcake and turn airplane mode back on.

## Set up Cupcake

### Create the wallet on the offline phone

1. Install Cupcake from the official site on a dedicated phone with a working camera and a supported operating system. Install Cake Wallet on a different device. Once Cupcake is installed, remove the signer's SIM if it has one, turn on airplane mode and verify that Wi-Fi and Bluetooth are off. Keep the phone offline from this point. [Cupcake downloads](https://cupcakewallet.com/) · [Cake Wallet releases](https://github.com/cake-tech/cake_wallet/releases)
2. In Cupcake, select **Zcash (ZEC)** and choose **Create new wallet**. Set a PIN or password and write down the displayed 12 recovery words in order. Complete the app's backup check. Keep the words offline in a secure place. A photo, cloud note or chat copy puts your spending keys on an online system. [Cupcake setup](https://docs.cakewallet.com/cupcake/getting-started)
3. Keep the seed passphrase setting off unless you have a plan to back it up and recover it. If you enable it, recovery requires the exact passphrase, including capitalization, as well as the words. The device PIN unlocks the app. Write down the approximate creation date alongside the recovery information so you can set a useful scan date later. [Cupcake Zcash options](https://docs.cakewallet.com/cupcake/zcash)

### Link Cake Wallet and receive ZEC

1. In Cupcake's menu, open **Link to Cake Wallet**. On the online device, go to **Wallets → Restore Wallet → Cupcake App** and scan the pairing QR directly from the offline phone. This imports the viewing key. Enter recovery words only on the offline signer. [Cupcake pairing steps](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
2. Set the restore date a few days before you created the wallet. If you restored an existing wallet on Cupcake, use a date before its first transaction. A date set too late can skip older funds. Leaving the height at zero takes much longer. Let Cake Wallet sync. [Cupcake scan date](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
3. Open **Receive** in the paired Cupcake account on Cake Wallet. Use **Shielded** for an Ironwood-capable sender. Use **Unified** if the sender needs the compatible shielded option, and confirm their wallet can send to it. **Public** is a transparent address. Check the full destination in the sending app against the address from the paired account before sending. Start with a small deposit you can afford to spend on a test, and wait for confirmation. [Cupcake address types](https://docs.cakewallet.com/cupcake/zcash#receive-zec)

### Send a test amount

1. Once Cake Wallet finishes syncing, prepare a small send to an address you control. Check the address, amount and network fee. The send confirmation on Cake Wallet opens an animated QR for Cupcake to scan.
2. Use Cupcake's scanner to read the full animation. On Cupcake's confirmation screen, compare the destination to the address you intended to pay. Review the amount and fee before signing. Cancel if anything differs.
3. In Cake Wallet use **Scan QR Code** to read the signed animation from Cupcake. Cake Wallet broadcasts when it finishes scanning. Check for the confirmation in Cake Wallet and verify the funds arrived in the receiving wallet. [Cupcake send walkthrough](https://docs.cakewallet.com/cupcake/zcash#send-zec)

If you receive at a public address, Cake Wallet shows those funds separately. Open the unshielded funds notice and start shielding. Review the self-transfer and fee on Cupcake, sign it, then scan the response into Cake Wallet. Wait for confirmation before spending from the shielded balance. [Cupcake shielding walkthrough](https://docs.cakewallet.com/cupcake/zcash#shield-zec-that-arrives-at-a-public-address)

## Build a LeekWallet for testnet

LeekWallet is a DIY signer with no independent audit. Firmware `v0.1.0` leaves flash encryption and secure boot disabled. Physical access to the board can expose its flash, and its PIN provides limited protection in that scenario. Use a fresh test seed and keep savings off this build. The October companion builds predate the NU7 and NU8 network upgrades, and the October firmware [refuses NU8 transactions](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/firmware/components/zsign-c/zsign_c.c#L725). NU8 is active on testnet too, so these builds can't send there. No newer release was published as of December 26, 2026. Use the simulator until signed firmware and companion releases list NU8 support, and don't flash firmware from an unreleased branch. [Project status](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#status) · [NU7 compatibility notes](https://github.com/0xOucan/leekwallet-zcash/blob/zecathon/docs/zcash/MAINNET.md#nu7)

### Assemble, verify and initialize the signer

1. For the original OLED build, use the ESP32-S3-N16R8 CAM board with its OV5640 camera and a 1.5-inch SH1107 128 × 128 I²C OLED, EC11 rotary encoder and Cancel button. Follow the pin table for the exact board and power its modules at 3.3 V. Unplug the board before changing wiring. [OLED build wiring](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/firmware/docs/WIRING-S3CAM.md)
2. Verify the firmware for that board and display. Check the signature on the release checksum list, then compare your download to its signed hash. Connect the empty board by USB and follow the project's flasher instructions. The provisioning image erases saved wallets. For an existing board, confirm your recovery backup and follow the update instructions for that exact board. [Release verification guide](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#verifying-a-download) · [Provision and update images](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#what-a-release-contains)
3. Disconnect the board from the computer after flashing. Power it from a standalone source when using QR. Select **New Wallet** on the board, generate a fresh seed and record it offline. Set a PIN if you use the stored wallet option. Keep the board and companion on testnet throughout this exercise. [Firmware overview](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#what-works)

### Pair the testnet companion and review a send

1. Use the 64-bit Android **LeekWallet Zcash (testnet)** app from the project's ZODL fork. The `3.17.0-leek.2` prerelease fixes a pairing problem in `leek.1`. Verify the app against the companion's signed release information. [Android releases](https://github.com/0xOucan/leekwallet-zcash-android/releases) · [App verification guide](https://github.com/0xOucan/leekwallet-zcash-android/blob/v3.17.0-leek.2/LEEKWALLET-RELEASE.md)
2. Add **LeekWallet** as a hardware wallet in the companion. Choose a USB On-The-Go cable or Bluetooth for setup, check that the six digits match on both screens, then approve on the board. The companion imports a watch-only account with its scan start height. [Android pairing instructions](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#using-it-with-the-board)
3. In the linked wallet's Receive screen, use **Verify on device** while connected and compare the address displayed on the board with the one on the phone. For a test with a network-compatible build, use testnet coins (TAZ). Wait for the companion to finish syncing. [LeekWallet receive verification](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)
4. For experimental QR signing, disconnect USB data and leave Bluetooth off. From the paired LeekWallet account, prepare a test send and choose QR on the signing screen. Hold the phone steady for the board's camera to read the animated unsigned transaction. Review each output on the board before accepting. Scan the board's return QR into the phone. The companion applies the signatures, proves the transaction and broadcasts it. Check the receiving testnet wallet before trying another send. [LeekWallet signing flow](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#how-it-works) · [Android QR support](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)

If the releases available to you cannot send on testnet, explore the flow using the project's simulated board with its public test keys. Keep real recovery words out of simulators, companion apps and browsers. [LeekWallet simulator](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon/firmware/sim)

## Check recovery before relying on cold storage

Record which signer and network you used, the wallet creation date or block height, and the account if the signer uses several. On a spare offline signer, practice restoring from the words and optional passphrase. Confirm that it reproduces the same account before putting more funds on it. If you lose only the online device, recreate the companion by pairing it with the signer again and rescanning from the wallet's original date. Avoid wiping the only working signer to test recovery.

*The procedures in this guide are based on release notes, project documentation and source review.*

## Related pages

- [Zcash wallets](/using-zcash/wallets)
- [Shielded cold signing](/zcash-tech/shielded-cold-signing)
