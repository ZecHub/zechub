[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Zero_to_Zero_Knowledge/Mnemonic_Seed_Phrases.md)

# Zero to Zero Knowledge: Mnemonic Seed Phrases

**Series:** Zero to Zero Knowledge

## TL;DR

- A mnemonic seed phrase is a human-readable backup of your wallet. Whoever has it controls the funds.
- BIP-39 builds it from random entropy plus a checksum, mapped to words from a list of 2048 words. The result is 12 to 24 words.
- 128 bits of entropy is considered sufficient for most users.
- Keys are deterministic: the same phrase always gives you the same keys and the same addresses.
- ZIP 32 lets you hand out viewing access or spending access to parts of the key tree without exposing the master seed.

## Core Explanation

Mnemonic seed phrases underpin one of the most fundamental aspects of crypto: **self-custody**.
Today we look at how a seed phrase is generated and used in wallets.

### What are Mnemonic Seed Phrases?

The **BIP-39** specification defines the recovery phrase, and it is by far the most common type of recovery phrase in use today.

The creation of a recovery phrase starts by generating **randomness**. More entropy means higher security. Depending on the initial entropy length, the recovery phrase will be between **12 and 24 words**.

![Seed phrase concept](/content-images/FooM3qWWACgrwzn-f222c4081f.webp)

### Step-by-Step: How a 12-Word Seed Phrase is Generated

#### 1. Generate Entropy
We begin by generating **128 bits** of entropy.

#### 2. Add Checksum
We hash the entropy using **SHA256**. The first few bits of this hash become the checksum.
This gives us a unique fingerprint for our entropy.

![Entropy + Checksum diagram](/content-images/FooNoOEXgAAu-g6-613238fa7e.webp)

#### 3. Split into 11-bit chunks
The total 132 bits (128 entropy + 4 checksum) are separated into chunks of 11 bits.

#### 4. Map to Wordlist
Each 11-bit sequence is converted to a decimal number (0-2047).
BIP-39 wordlists contain exactly **2048 words** (English, Spanish, Chinese, etc.).

These numbers are used to find the corresponding word in the wordlist.

![Word mapping example](/content-images/FooN9rfXEBoQuU2-d11331fc0a.webp)

**Result:** We now have a secure, human-readable 12-word recovery phrase!

### From Recovery Phrase -> Seed -> Payment Addresses

Using the recovery phrase, a wallet can generate the keys to create payment addresses and different wallet accounts.

Keys generated are **deterministic**: the same input always produces the same output.

#### Seed Generation
The wallet seed is derived from the mnemonic via a **key derivation function**. BIP-39 specifies PBKDF2 for this and produces a **64-byte (512-bit)** seed. The seed used to derive Zcash keys is typically backed up as a BIP-39 mnemonic and is between 32 and 252 bytes long according to [ZIP 32](https://zips.z.cash/zip-0032).

![Seed to master keys](/content-images/FooOuumXEAgcBm1-dc7c66b84a.webp)

#### Master Keys
ZIP 32 runs the seed through BLAKE2b-512 and splits the result into two 32-byte sequences:
- **Master Spending Key**
- **Master Chain Code**

These are used in **Hierarchical Deterministic (HD) Wallets** for child key derivation.

### Zcash Specific Features (ZIP-32)

In Zcash, **viewing authority** or **spending authority** can be delegated independently for subtrees without compromising the master seed.

**ZIP-32** defines the hierarchical deterministic key generation standard adapted for Zcash's privacy features.

From an **Expanded Spending Key** we derive:
- Full Viewing Key
- Incoming Viewing Key
- Set of payment addresses

Different derivation mechanisms produce external addresses suitable for giving out to senders across shielded pools (Sapling & Orchard).

![Zcash key derivation hierarchy](/content-images/FooPKd4XEBUQhJ6-af133c01bf.webp)

Zcash also supports **internal addresses** for wallet operations such as Auto-Shielding.

## Visual / Analogy

The seed phrase is the master key to a cabinet. All the other keys in the cabinet are cut from it, so one copy of the master key can regenerate all of them. Lose it and you lose everything. If someone else has a copy, they own the cabinet.

## Common Mistakes

- **Storing the phrase as a photo or in the cloud.** Anyone who gets to it can take your funds. Keep a paper or metal copy offline.
- **Sharing it with "support".** No genuine wallet or exchange requires your phrase.
- **Mixing up a viewing key with the seed.** A viewing key only lets someone see transactions. The seed controls everything.
- **Changing the word order.** Each word has a position in the list, so the order matters.
- **Calling 12 words weak.** 12 words come from 128 bits of entropy, which is considered sufficient for most users.

## Resources

- [ZIP-32: Shielded Hierarchical Deterministic Wallets](https://zips.z.cash/zip-0032)
- [BIP-39: Mnemonic code for generating deterministic keys](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Zcash Protocol Specification (NU5)](https://zips.z.cash/protocol/protocol.pdf)
- [Shielded-by-default wallets overview](https://zechub.wiki)

## Related Pages

- [Zcash Addresses](/zero-to-zero-knowledge/zcash-addresses): address types and Unified Addresses
- [Viewing Keys](/zcash-tech/viewing-keys): view access without spend access
- [Wallets](/using-zcash/wallets): wallets that use seed phrases
- [Recovering Funds](/using-zcash/recovering-funds): what to do when access is lost
- [Unified Addresses](/zcash-tech/unified-addresses): addresses generated from your keys

---

**Original Thread by ZecHub (@ZecHub)**
https://x.com/ZecHub/status/1624125037945946145

---

*This page was compiled from the original Zero to Zero Knowledge thread for the ZecHub wiki.*
