# Cold Storage Guide for Cupcake and LeekWallet

Cold storage keeps your Zcash spending keys on a device that never connects to the internet. A separate online application allows you to monitor your balance, prepare transactions and broadcast them without exposing your spending keys.

This guide covers two approaches to Zcash cold storage: using the Cupcake app alongside Cake Wallet, and setting up the LeekWallet hardware wallet.

# Cupcake

Cake Wallet launched Cupcake on 11 September 2025. It is a free, open-source app that lets you turn an old or unused phone or tablet into an offline cold-storage wallet. This provides an additional layer of security without the expense of purchasing a hardware wallet, the hassle of waiting for delivery or the need to share personal information.

## How Cupcake Promotes Privacy

Cupcake incorporates several features designed to protect users' privacy:

- **Your keys stay offline;** Your seed phrase is stored exclusively on the offline signing device. Cake Wallet never has access to it, and the pairing QR code contains only the wallet name and viewing key.

- **Shielded transactions by default;** Cupcake's Zcash wallets use the Shielded (Ironwood) address by default, and all outgoing transactions spend shielded funds, helping keep transaction details private.

- **No personal information required;** Since you can use a spare phone or tablet, there is no hardware wallet to purchase or ship. This eliminates the need for purchase records or shipping details that could link your identity to your cold-storage setup.

- **The signing device stays disconnected;** Cupcake does not require internet access on the offline signer, reducing the risk of exposing your wallet activity or address to online servers.

- **Open-source transparency;** Its source code is publicly available for inspection. This allows developers and security researchers to examine how the app works, an important part of building trust in a signing tool.

## Privacy Limitations to Keep in Mind

Although Cupcake introduces several privacy benefits, there are a few limitations worth understanding before using it:

- **Viewing Key access;** Cake Wallet can see your full balance and transaction history through the viewing key. This means you should also take precautions to protect the phone running Cake Wallet, not just the offline signer.

- **Transparent transactions;** Funds sent to a Public (transparent) address remain visible on the blockchain until they are shielded. With Cupcake, shielding is a manual process because every shielding transaction requires your signature.

- **Your phone's security matters;** Unlike dedicated hardware wallets, a phone is a general-purpose device. Its privacy and security depend largely on how you use and maintain it. For better protection, keep the signing device offline and dedicate it exclusively to wallet signing.

## Setting Up and Using Cupcake with Cake Wallet

This setup requires two phones, each running a different application. Understanding their separate roles is essential to keeping your spending keys offline.

### Understanding the Two-Phone Setup

The **signer phone** runs Cupcake, which you can find in your app store by searching for "Cupcake by Cake Wallet". It stays offline after installation and holds your seed phrase, the secret that controls your funds. Its primary responsibility is to review, approve and sign every payment.

The **online phone** runs Cake Wallet and remains connected to the internet. It holds only your viewing key, which allows it to display your balance and transaction history but cannot authorise spending. It also handles payment creation and broadcasts signed transactions to the network.

This separation keeps your spending keys away from internet-connected devices while allowing you to manage and use your wallet normally.

### Step 1: Install the Applications

1. On the online phone, install Cake Wallet version 6.5.4 or later from your app store.
2. On the signer phone, install Cupcake version 1.2.0 or later from the App Store, Google Play or GitHub releases. Complete the installation while the signer phone is still connected to the internet, as this is the only time it needs an internet connection.
3. Take the signer phone permanently offline. Turn off Wi-Fi, mobile data and Bluetooth, or enable airplane mode and remove the SIM card. Cake Wallet's guide requires the signer to remain offline; these additional steps are general good practice for maintaining that separation.

### Step 2: Create a Wallet on the Signer Phone

Complete all the following steps on the signer phone using Cupcake.

1. Tap **Continue** on the welcome screen and follow the introduction, or tap **Skip**.
2. Select **ZEC** as the currency and tap **Confirm**.
3. Tap **Create New Wallet**. If you already have a seed phrase, select **Restore Wallet** instead.
4. Set a strong PIN, or select **Switch to Password**. Enter your PIN or password twice to confirm.
5. Give your wallet a name and tap **Continue**. Leave the **Add Passphrase** option unchecked. Adding a passphrase creates a completely different wallet, meaning your seed phrase alone will not be sufficient to restore it.
6. Tap **Show Me the Seed**. Write down the 12 words on paper, making sure to preserve their exact order. Never photograph or screenshot your seed phrase.
7. Tap **Verify Seed** and answer the questions until you see **Seed Verified**. Then tap **Continue**.

Store your written seed phrase somewhere safe and offline. Anyone with access to these words can take your funds. If you lose the seed phrase and the signer phone, you will not be able to recover your wallet.

### Step 3: Connect the Online Phone to Your Wallet

This step links the two phones by sharing a viewing key. Your seed phrase never leaves the signer phone.

1. On the signer phone, open Cupcake and tap **Link to Cake Wallet**. This option appears immediately after wallet creation and is also available in the home screen menu. A QR code will appear.
2. On the online phone, open Cake Wallet and navigate to **Wallets > Restore Wallet > Cupcake App**.
3. Scan the QR code displayed on the signer phone.
4. Cake Wallet will automatically fill in the wallet name and viewing key. Set the **Restore From Date** to a few days before the date you created the wallet in Cupcake. Leaving this setting at zero makes Cake Wallet scan the blockchain from block 419,200, which can take several hours.
5. Tap **Restore** and wait for Cake Wallet to finish synchronising.

Your wallet is now set up. From this point onward, you can check your balance and receive funds through Cake Wallet, while using Cupcake to approve and sign every payment.

### Step 4: Receive ZEC

On the online phone, open Cake Wallet, tap **Receive** and select your preferred address type:

- **Shielded (Default, Ironwood):** The private option and the recommended choice for most users.
- **Unified (Compatible Shielded):** Use this when the sender's wallet requires a Unified Address.
- **Public (Static and Transparent):** Transactions to this address are visible on the blockchain. Funds received here must be shielded before they can be spent privately. See Step 5 for instructions.

Copy the receiving address or display its QR code and share it with the sender.

### Step 5: Shield Funds Received at a Public Address

Skip this step if you have only received funds through Shielded or Unified addresses.

Cake Wallet does not shield funds automatically because every shielding transaction requires a signature from Cupcake. Funds received at a Public address appear under **Unshielded Funds Detected** and are not included in your shielded balance.

To shield these funds:

1. On the online phone, tap **Unshielded Funds Detected**, then select **Shield Funds**. An animated QR code will appear.
2. On the signer phone, tap the scan button on the Cupcake home screen and scan the QR code until the progress counter finishes.
3. Review the transaction details on the signer phone and swipe to confirm. Cupcake signs the transaction offline and displays a new animated QR code.
4. On the online phone, tap **Scan QR Code** and scan the code displayed by the signer phone. Cake Wallet broadcasts the transaction, and the funds appear in your shielded balance once the transaction is confirmed.

If you receive a message indicating that the unshielded amount is below the minimum required for shielding, wait until additional funds arrive before trying again.

### Step 6: Send ZEC

Make sure Cake Wallet has fully synchronised before initiating a transaction. All outgoing payments are made from your shielded balance.

1. **Online phone:** Open Cake Wallet, tap **Send**, enter the recipient's address and the amount, then tap **Continue**. Review the transaction details and swipe to send. The transaction has not yet been broadcast. An animated QR code containing the unsigned transaction will appear.
2. **Signer phone:** Open Cupcake, tap the scan button on the home screen and scan the QR code until the progress counter finishes.
3. **Review and approve:** Cupcake displays a confirmation screen showing the transaction fee, amount and destination. Compare these details with the information displayed in Cake Wallet. If everything matches, swipe to confirm. Cupcake signs the transaction offline.
4. **Signer phone:** Cupcake displays a new animated QR code containing the signed transaction.
5. **Online phone:** Tap **Scan QR Code** in Cake Wallet and scan the code displayed by Cupcake. Once the entire code has been read, Cake Wallet broadcasts the transaction and displays **Transaction Sent**.

# LeekWallet Zcash

LeekWallet Zcash was developed by 0xOucan, an independent developer and the founder of LeekWallet. Development of the Zcash version began on 14 October 2026, building on an earlier Ethereum-based version of the wallet. The project was subsequently submitted to the ZECATHON hackathon.

The project emerged from a gap in the hardware wallet space. Holding shielded ZEC on a hardware device often meant relying on closed-source hardware or trusting the computer used to sign transactions. Existing hardware signers offered limited support for Zcash's shielded pools, particularly as the ecosystem evolved to include newer protocols such as Ironwood. This left users with few affordable, open-source alternatives they could build, inspect and independently verify.

LeekWallet Zcash aims to address this gap with a DIY hardware signer that costs approximately $25 in components, making it a more accessible option for users interested in self-built, verifiable cold storage.

The setup separates transaction preparation from signing. The companion app handles the online side of the process, constructing and proving the transaction before exporting it as a Partially Created Zcash Transaction (PCZT). The hardware board then acts as the offline signer, allowing users to review and approve transactions without exposing their spending keys to the connected device.

One of its supported communication methods uses animated QR codes displayed by a Zodl fork. The board's camera scans the code, the user approves the transaction directly on the board, and Zodl scans the resulting signature back into the app. This process requires neither a cable nor a Bluetooth connection. USB, Bluetooth and SD cards are also supported as alternative ways to transfer transaction data.

## How LeekWallet Zcash Promotes Privacy

LeekWallet Zcash incorporates several features designed to protect sensitive wallet information and give users greater control over transaction approval.

- **Private key protection;** Spending keys remain on the hardware board and are never sent to the companion app. Only the signatures required to authorise transactions are returned, keeping the seed phrase isolated from the online environment.

- **Clear transaction signing;** The board independently recomputes the transaction hash and displays important details, including the recipient, amount and memo, before requesting approval. This helps users detect unauthorised changes made by a compromised phone or computer before signing.

- **Air-gapped communication;** Users can transfer transaction data through QR codes or an SD card, allowing the board to operate without connecting to cables or wireless communication channels.

- **Viewing Key control;** The board does not automatically share viewing keys. Instead, it asks the user for permission through a "Share view key?" prompt before releasing one. An online wallet can then be connected by scanning the viewing key QR code displayed by the board.

- **Network protection;** The board is configured for either Mainnet or Testnet and rejects transaction requests intended for the other network. This helps prevent transactions from being signed on an unintended network.

- **Open-source transparency;** The project uses an Apache-2.0 licence, making its source code publicly available for inspection. It also provides reproducible firmware builds and signed checksums, giving users a way to verify that the firmware they install corresponds to the published source code.

## Security Limitations to Consider

Despite its privacy-focused design, LeekWallet Zcash is still an experimental project. There are several security limitations users should understand before relying on it.

- **No independent security audit;** The project has not undergone an independent security audit. The developer recommends using only small amounts of ZEC with the device until its security has been independently reviewed and verified.

- **Physical access risks;** Flash encryption and secure boot are deliberately disabled. This means someone with physical access to the board could potentially read its flash contents, introducing additional security concerns if the device is lost, stolen or accessed without permission.

---

## Setting Up and Using LeekWallet Zcash

### Part 1: Building, Flashing and Pairing Your LeekWallet

LeekWallet Zcash is an unaudited hardware wallet designed exclusively for Zcash. The hardware board stores your seed phrase and handles transaction signing, while your phone or computer builds transactions and generates proofs. Given that the project has not undergone an independent security audit, it is advisable to use only small amounts of ZEC.

### What You Need

- An ESP32-S3-N16R8 "CAM" board (16 MB flash, 8 MB PSRAM, OV5640 camera and microSD slot).
- A 1.5-inch SH1107 128x128 I2C OLED screen.
- An EC11 rotary encoder.
- One push button for Cancel.
- A computer with PlatformIO, or Chrome or Edge for the web flasher.
- A companion app: the Zcash LeekWallet app (desktop or Android) or the Zodl fork for Android.

### Step 1: Connect the Hardware Components

Start by connecting the OLED display, rotary encoder and Cancel button to the board. Follow the wiring instructions provided in the project's repository to ensure that everything is connected correctly. All components on the board operate at 3.3 V.

### Step 2: Install the Firmware

Building the firmware from source is the project's recommended installation method. It requires PlatformIO, which you can install using:

```bash
pip install platformio
```

PlatformIO downloads the required toolchain the first time you build the firmware.

Open a terminal in the `firmware/` directory and run:

```bash
pio run -e esp32s3cam
```

Once the build is complete, flash the firmware to your board using the project's flash script:

```bash
./flash-board.sh s3cam
```

This writes the application firmware only and preserves any existing wallet. If you are working with a blank board, specify the port and use the `--fresh` option, which also writes the bootloader and partitions:

```bash
./flash-board.sh s3cam --port <your port> --fresh
```

The standard upload command also works:

```bash
pio run -e esp32s3cam -t upload --upload-port <your port>
```

On Linux, the port is usually `/dev/ttyACM0`. You may need to add yourself to the `dialout` group first:

```bash
sudo usermod -a -G dialout $USER
```

Log out and log back in for the change to take effect.

If your kit has the 240x240 colour screen, build `esp32s3cam-color` instead.

Alternatively, you can use the web flasher through Chrome or Edge, provided you complete its verification step, or download a prebuilt release.

If you choose the prebuilt release, verify the downloaded files against the published `SHA256SUMS` checksums. The project warns that using prebuilt binaries involves an additional trust risk.

### Step 3: Learn the Board's Controls

The board has three main controls:

- **Rotary knob:** Turn it to move through menus.
- **Knob press:** Press it to select an option.
- **Cancel button:** Press it to go back or reject an action.

The bottom line of each screen indicates what each control does on that particular screen.

Turning the knob clockwise moves down a menu or increases a PIN digit. To reverse this behaviour, navigate to **Settings > Knob Direction**.

When the board powers on, it displays a logo animation. Press the knob to continue. Holding down the Cancel button locks the board.

### Step 4: Set Up Your Wallet on the Board

On first boot, the board guides you through the wallet setup process.

1. **Set a PIN.**
2. **Create or import a seed.** The board can generate a new BIP39 seed containing 12 or 24 words, with optional dice rolls for additional randomness. If you already have a seed phrase, choose the import option instead. You can also select Temp Seed or the SD card storage option described in Step 5.
3. **Write down your seed phrase.** Record the words on paper and store them somewhere safe and offline. Anyone with access to these words can take your funds.
4. **Add a passphrase if needed.** The board accepts an optional BIP39 passphrase, which you enter directly on the board. A passphrase creates a completely different wallet.
5. **Record your seed fingerprint.** The board displays a short fingerprint of your seed. Write it down so you can confirm later that a restored wallet corresponds to the same seed.

The board then derives your Zcash accounts and Unified Addresses from the seed. The same seed produces the same keys regardless of the storage mode you choose.

### Step 5: Choose How to Store Your Seed

LeekWallet offers three seed storage options:

| Storage Mode | Where the Seed Is Stored | How It Is Unlocked |
|---|---|---|
| PIN Vault | Encrypted in the board's flash memory. It can hold up to 30 seeds and wipes after too many incorrect PIN attempts. | Your PIN |
| Stateless (Temp Seed) | Stored in memory only. You enter the seed for each session, and it is erased when you lock or power off the board. | The seed words themselves |
| Encrypted microSD Storage | Stored in an encrypted file on the microSD card. | Its own passphrase, separate from the PIN |

### Step 6: Configure the Network

Navigate to **Settings > Network** and choose either Mainnet or Testnet.

The board defaults to Testnet and rejects transaction requests intended for a different network, displaying a warning on its screen.

It is advisable to practise with Testnet before moving to Mainnet. Switching to Mainnet requires an additional confirmation in the companion app before real funds can be used.

### Step 7: Pair the Board with Your Wallet Application

Connect the board to your phone or computer using USB or Bluetooth. Pairing does not use QR codes.

A six-digit passkey will appear on both devices. Confirm that the codes match before proceeding.

The main application is the Zcash LeekWallet app, available for desktop and Android. Android users can also connect through the Zodl fork, specifically release `v3.17.0-leek.2`. Version `v3.17.0-leek.1` cannot communicate with the board.

If you only want to view your wallet without connecting the hardware board, you can import your account by scanning the View Key QR code displayed by the board. However, the hardware board is still required to sign and authorise transactions.

### Part 2: Receiving and Sending ZEC

#### Receiving ZEC

Your receiving addresses are displayed both on the hardware board and in the companion app.

Before sharing an address with someone, use the board's address verification feature. The board independently checks that the address belongs to it and displays the verified address on its screen.

Always compare the verified address with the one you intend to share. This helps protect against receiving funds at an address that has been secretly altered by a compromised computer or phone.

#### Sending ZEC

Sending a transaction involves five main steps:

1. **Transaction preparation:** The companion app constructs the transaction as a Partially Created Zcash Transaction (PCZT) and generates the required proofs.

2. **Data transfer:** The PCZT is transferred to the hardware board through USB, Bluetooth, QR code or an SD card.

3. **Transaction review:** The board checks that the spends belong to its wallet and displays every output, the amount, the fee and the memo, page by page. You can approve the transaction by pressing the rotary knob or reject it using the Cancel button.

4. **Signing:** Once approved, the board generates a small `.zsig` file, approximately 110 bytes in size. This file contains the required spend signatures, tied to a hash of the transaction details you reviewed.

5. **Broadcasting:** The companion app applies the signatures to the transaction and broadcasts it to the Zcash network.

### Choosing a Communication Method

LeekWallet supports several ways to transfer transaction data between the companion app and the hardware board. Each method offers a different balance between convenience and isolation.

| Connection Method | Transfer Time | When to Use It |
| ----------------- | ------------- | -------------- |
| USB or Bluetooth | A few seconds | When connecting through a trusted computer or phone |
| QR Code | Approximately 40 to 90 seconds from a phone | When you want to keep the board disconnected from cables and wireless connections |
| SD Card | Manual transfer | When you want a fully offline process using the PC companion |

The QR code and SD card options are particularly useful when maintaining a physical air gap is important. USB and Bluetooth offer faster and more convenient ways to transfer transaction data, but require a direct connection between devices.
