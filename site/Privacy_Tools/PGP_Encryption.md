<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Pretty Good Privacy (PGP)

## TL;DR

* PGP encrypts and signs messages with a pair of keys. Anyone can use your public key to encrypt a message for you, and only your private key can open it.
* A digital signature proves who sent a message and shows that nobody changed it on the way.
* Popular tools: GnuPG (command line), Thunderbird (built-in OpenPGP since version 78) and Mailvelope (a browser extension for webmail).
* Keep the private key secret and protect it with a strong passphrase. Share the public key freely.
* GnuPG 2.5 can create post-quantum encryption keys based on ML-KEM (Kyber). Post-quantum signatures are not in GnuPG yet.

## Core Explanation

### What is PGP?

Pretty Good Privacy (PGP) is a cryptographic software package that provides secure communication over insecure channels. PGP uses a combination of encryption and digital signatures to ensure that only the intended recipient can read a message and that the sender is who they say they are.

### Available Tools

There are many different PGP tools available, but some of the most popular ones include:

* **[GnuPG (GPG)](https://gnupg.org/)**: A free, open-source OpenPGP command-line tool. Choose the package or graphical frontend appropriate for your operating system.
* **[Thunderbird](https://www.openpgp.org/software/thunderbird/)**: A free, open-source desktop email client with built-in OpenPGP support since version 78. It does not need Mailvelope to encrypt email.
* **[Mailvelope](https://mailvelope.com/)**: An open-source browser extension that adds OpenPGP to supported webmail services, including Gmail. It is a webmail tool, not an extension for Thunderbird.

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

### How to Generate Keys

To use PGP, you need to generate a pair of keys: How to generate PGP keys:

1. Open your PGP software.
2. Click on the "Generate Key" button.
3. Enter your name and email address.
4. Choose the key length. The longer the key length, the more secure your keys will be.
5. Click on the "Generate" button.

Your PGP key pair will be generated.

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

### How to Use PGP for Email

Once you have generated a PGP key pair, you can use it to encrypt and decrypt emails. To encrypt an email, you need to know the public key of the recipient. You can then use your PGP tool to encrypt the email using the recipient's public key.

The encrypted email will be unreadable to anyone who does not have the recipient's private key. To decrypt the email, the recipient can use their private key to decrypt the email.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### Best Practices

Here are some best practices for using PGP:

* Keep your private key safe. The private key is the most important part of your PGP key pair. If someone gets your private key, they can decrypt any messages that have been encrypted with your public key.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

* Share your public key with people you trust. You can share your public key by sending it to them directly, or by uploading it to a PGP keyserver.
* Use strong passwords for your PGP keyring. Your PGP keyring is a file that stores your PGP keys. It is important to use a strong password to protect this file.
* Keep your PGP software up to date. PGP software is constantly being updated to fix bugs and improve security. It is important to keep your software up to date to ensure that you are using the latest security features.

### How to encrypt an email with PGP

* Open your PGP software.
* Open the email you want to encrypt.
* Click on the "Encrypt" button.
* Enter the public key of the recipient.
* Click on the "Encrypt" button.
* The email will be encrypted.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

---

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### How to decrypt an email with PGP

* Open your PGP software.
* Open the encrypted email.
* Click on the "Decrypt" button.
* Enter the passphrase that protects your private key.
* Click on the "Decrypt" button.
* The email will be decrypted.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

### Post-quantum PGP

Most PGP keys in use today rely on RSA or on elliptic curves such as Curve25519. A large quantum computer could break both. Encrypted emails are easy to store, so someone can save them now and try to decrypt them later.

The IETF is finishing a post-quantum extension to OpenPGP, [draft-ietf-openpgp-pqc](https://datatracker.ietf.org/doc/draft-ietf-openpgp-pqc/). It pairs ML-KEM with an elliptic curve for encryption and ML-DSA with an elliptic curve for signatures, so an attacker has to break both parts. GnuPG declared its 2.5 series stable in December 2025. That series already supports Kyber (ML-KEM) encryption keys. Signatures in GnuPG keep using classic algorithms for now.

In December 2026 the NSA told operators of US national security systems to speed up their move to post-quantum cryptography, citing findings about elliptic curves that AI companies had disclosed privately. No public paper shows a practical break so far. Adding an ML-KEM encryption key is a simple first step for messages that must stay secret for years.

## Visual / Analogy

A PGP key pair works like a mailbox with a slot. The public key is the slot: anyone can drop a letter in. The private key is the only key that opens the box.

A signature works like a wax seal with your personal stamp. Anyone can check the seal, and only you can make it.

A post-quantum key adds a second lock of a new type to the mailbox. A thief has to pick both locks.

## Common Mistakes

- **Sharing the private key.** Share only the public key. Anyone who holds your private key can read your mail and sign messages as you.
- **Typing the private key into a form.** The private key stays in your keyring. When you decrypt, the software asks for its passphrase.
- **Expecting PGP to hide metadata.** PGP encrypts the message body. Sender, recipient and time stay visible to mail servers, and some tools leave the subject line unencrypted.
- **Trusting a public key without checking it.** Compare the key fingerprint with its owner over a second channel before you rely on the key.
- **Reading "post-quantum" as complete.** GnuPG 2.5 adds ML-KEM to encryption. Signatures in GnuPG keep using classic algorithms for now.

## Related Pages

- [Secure Messengers](/privacy-tools/secure-messengers): end-to-end encrypted chat and Zcash memos.
- [Memos](/using-zcash/memos): encrypted notes inside shielded Zcash payments.
- [2FA Hardware Devices](/privacy-tools/2fa-hardware-devices): physical keys that protect your accounts.
- [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum): what Zcash protects against quantum attacks today.
- [Post-Quantum Security](/zcash-tech/post-quantum-security): how quantum risk works and how Zcash prepares for it.
