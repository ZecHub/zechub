## Method 1: Using the Cupcake App (Spare Phone Air-Gapped Signer)

**Best for:** Users who want zero-cost cold storage using an old iOS or Android phone with no cables, Bluetooth, or soldering required.

### What You Need
* **Signer Device:** A spare iOS or Android smartphone (factory-reset recommended).
* **Companion Device:** Your everyday smartphone running Cake Wallet.
* **Backup Material:** Pen and paper (or a metal seed plate).

### Step-by-Step Setup

1. **Install Cupcake & Isolate the Signer Phone**
   * Download Cupcake from the [Apple App Store](https://apps.apple.com/us/app/cupcake-by-cake-wallet/id6737430272), [Google Play Store](https://play.google.com/store/apps/details?id=com.cakewallet.cupcake&hl=en-US&pli=1), or the official Cake Wallet [GitHub releases](https://github.com/cake-tech/cupcake/releases) onto your spare phone.
   > Remove any SIM card, enable Airplane Mode, and confirm Wi-Fi, Bluetooth, and NFC are completely turned off. Keep this device permanently offline from this point forward.

2. **Create Your Zcash Cold Wallet**
   * Open Cupcake on the offline phone and select **Zcash (ZEC)**.
   * Tap **Create new wallet**, set a strong PIN/passphrase, and give the wallet a name.
   * Tap **Show me the seed** and write down all recovery words in exact order on paper. Never take a screenshot or store the words on an internet-connected device.
   > Complete the on-screen seed verification prompt until Cupcake confirms the seed is verified.

3. **Link Cupcake to Cake Wallet (View-Only Mode)**
   * On the offline Cupcake phone, open the menu (`☰`) and select **Link to Cake Wallet**. Cupcake will display a QR code containing your public viewing key (UFVK) — not your spending keys.
   * On your online phone, open Cake Wallet, go to **Wallets → Restore Wallet → Cupcake App**, and scan the QR code displayed on the Cupcake screen.
   > Cake Wallet will sync your shielded/transparent balances and generate receive addresses in view-only mode.

4. **Sign and Broadcast Transactions Air-Gapped**
   * **To Receive:** Copy your Zcash address from Cake Wallet (or verify it directly on Cupcake's screen) and send funds to it.
   * **To Send or Shield Funds:** Initiate the send or shielding transaction inside Cake Wallet. Cake Wallet builds the transaction and displays an unsigned QR code (PCZT).
   * Scan that QR code using the camera in Cupcake. Verify the recipient address, amount, and fee on the offline phone's screen, then approve it.
   > Cupcake generates a signed QR code. Scan it back into Cake Wallet to broadcast the transaction to the Zcash network.

---

## Method 2: Using LeekWallet Zcash (DIY ESP32-S3 Hardware Wallet)

**Best for:** Technical users who want a dedicated hardware signer with physical button confirmation and PCZT verification.

> **⚠️ Important Security Notice:** LeekWallet Zcash is experimental, unaudited open-source firmware. By default, ESP32-S3 flash encryption and secure boot eFuses are not burned so the board stays re-flashable. Anyone with physical possession of the board can dump its flash memory. If physical theft is in your threat model, use **Stateless Mode** (typing your seed at boot so nothing is saved to flash) or store the seed in an encrypted file on a microSD card protected by a strong passphrase. Test with small amounts first.

### What You Need
* **Microcontroller:** An ESP32-S3 development board (e.g., ESP32-S3 Mini or compatible board listed at [zcash.leekwallet.xyz/docs](https://zcash.leekwallet.xyz/docs)).
* **Display & Controls:** Either a 128×128 I2C OLED display + rotary encoder knob + Cancel button, or the 240×240 color screen kit with built-in rotary knob and Cancel button.
* **Wiring & Storage:** Dupont jumper wires (no soldering required for basic assembly) and an optional microSD card.

### Step-by-Step Setup

1. **Assemble the Hardware**
   * Follow the wiring diagram in the official documentation ([zcash.leekwallet.xyz/docs](https://zcash.leekwallet.xyz/docs) / [github.com/0xOucan/leekwallet-zcash](https://github.com/0xOucan/leekwallet-zcash)) to connect the display, rotary knob, and Cancel button to the ESP32-S3 GPIO pins using Dupont jumper wires.

2. **Verify and Flash the Firmware**
   * Download the latest release binary along with `SHA256SUMS` and `SHA256SUMS.sig` from the official `0xOucan/leekwallet-zcash` GitHub releases.
   * Verify the release signature against the developer's SSH key and check the SHA-256 hash (or build reproducibly from source).
   * Connect the ESP32-S3 via USB and flash the firmware using `esptool` or the verified web flasher at [zcash.leekwallet.xyz](https://zcash.leekwallet.xyz) (see [Board Firmware](https://github.com/0xOucan/leekwallet-zcash/blob/main/firmware/README.md)).

3. **Initialize Seed & PIN on the Board**
   * Power on the board and use the rotary knob to configure your device PIN and generate a new recovery seed (supports dice-roll entropy and optional BIP-39 passphrases).
   > **Note:** Testnet is enabled by default—switch the network setting on the board to **Mainnet** only after testing.

4. **Pair with a Supported Companion App**
   * Download the LeekWallet [Desktop app](https://github.com/0xOucan/leekwallet-zcash/blob/main/app/README.md), [Android app](https://github.com/0xOucan/leekwallet-zcash-android#readme), [Chrome extension](https://github.com/0xOucan/leekwallet-zcash/blob/main/chrome/README.md), or the LeekWallet Zodl fork.
   * Connect your ESP32-S3 via USB, Bluetooth LE, or microSD.
   * Verify that the 6-digit pairing code shown on the ESP32-S3 screen matches the code in your companion app, then press the knob to approve sharing your Unified Full Viewing Key (UFVK).

5. **Review and Sign Transactions**
   * Build and prove your Zcash transaction (supports Orchard, Ironwood / NU6.3, and transparent shielding inputs) on your phone or PC.
   * The companion app sends a compact PCZT (~1.4 KB) to the ESP32-S3.
   * Inspect the recipient address, amount, fee, and decrypted memo directly on the ESP32-S3 screen. Press the rotary knob to sign and return the ~110-byte signature to the app for broadcast.
