[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Secure Messengers

## TL;DR

* End-to-end encryption (E2EE) means only the sender and the recipient can read a message. The app provider cannot read it.
* E2EE protects privacy, keeps data safe in transit and at rest, and gives users control over their own information.
* This page covers Zcash encrypted memos, Signal, BisonRelay and Session. Each one hides a different amount of metadata.
* Signal and iMessage have added post-quantum key exchange to defend against "harvest now, decrypt later" attacks.
* A Zcash memo travels inside a shielded payment: up to 512 bytes per shielded output, delivered once the transaction confirms and the recipient wallet syncs.

## Core Explanation

### End-to-end encryption

In view of the secure messengers, end-to-end encryption exists as a security method that keeps a conversation secured. As messages travel from one device to another, no one, including the communication application you're sending the message from, and third parties won't be able to read eligible messages. Additionally, many groundbreaking and prominent messaging service providers like Facebook, WhatsApp, and Zoom are already leveraging end-to-end encryption technology. 

### Reasons why E2EE is necessary?

For greater benefits, end-to-end encryption technology plays a pivotal role in situations where data security is necessary, including but not limited to finance, communication, and healthcare industries. It allows organizations to seamlessly comply with data privacy and security regulations as well as laws.

**Data Privacy**: With end-to-end encryption, it is said that only the intended recipient of a message or data can access and decrypt it. Meaning that even the messaging service provider, like Facebook and WhatsApp, cannot read the content. This immersive level of data privacy is important for users and organizations that don't want sensitive information to be disclosed; it could be financial transactions, business communications, or private chat sensitive to unauthorized access.

**Data Security**: This strong level of technology allows for the securing of data from potential breaches even while it's still in transit or at rest.
As data travels over servers or the internet, they are exposed to many factors that make it vulnerable to interception by unauthorized users, such as hackers. With end-to-end encryption technology, the data transmitted can be intercepted but remains unreadable as long as the sender or recipient does not hold the encryption key. This would potentially reduce the level of data breaches whilst ensuring that individual and organizational communications are kept safe.

**Trust and User Control**: With end-to-end encryption, individuals and organizations are empowered to communicate freely because they know their messages, files, and other sensitive information are kept safe from unauthorized access. Equally, the technology helps to protect individuals and organizations against government outreach and surveillance.

### Post-quantum protection

A large enough quantum computer could break the key exchange that most messengers use today. Attackers can save encrypted messages now and wait for that day. This risk is called "harvest now, decrypt later".

Messenger teams have started to add post-quantum cryptography on top of the classic methods. Signal added the [PQXDH](https://signal.org/blog/pqxdh/) handshake in 2023. In October 2025 it added the [Sparse Post Quantum Ratchet (SPQR)](https://signal.org/blog/spqr/), which runs next to the existing Double Ratchet. Together they form the Triple Ratchet, so a message stays protected even if one of the two layers is broken. Apple added [PQ3](https://security.apple.com/blog/imessage-pq3/) to iMessage in iOS 17.4.

Zcash memos face the same question. Shielded note ciphertexts are public on the chain. Someone who also knows the receiving address could save them now and try to decrypt them later. [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum) explains what is protected today and what is in progress.

### Some Popular Secure Messengers

**Zcash Encrypted Memos**

Zcash wallets that support shielded memos let users attach encrypted messages to shielded payments. Each shielded output has its own 512-byte memo field; this is not a single 512-byte allowance for the whole transaction. See [Memos](/using-zcash/memos) for the text format and wallet support. Transaction fees are paid in ZEC, and [ZIP 317](https://zips.z.cash/zip-0317) defines a conventional fee that depends on transaction complexity. The cost in US dollars also changes with the ZEC exchange rate, so a fee below 1 US cent is not guaranteed. Check the wallet's fee quote before sending. Message delivery depends on transaction propagation, confirmation policy and the recipient wallet syncing; it is not instant chat.

Try it: https://z.cash/wallets 

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

**Signal app**

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

The Signal private messenger is a secure messaging app with data privacy at its peak. The Signal private messenger app is free and easy to use; users do not need any prior experience. The Signal app has an end-to-end encryption technology that ensures your communication is completely private. Anyone looking to send private messages securely should consider using the Signal private messenger app because it will exponentially reduce both your cybersecurity vulnerabilities and your data footprint.

Try it: [https://signal.org/download/](https://signal.org/download/)

**BisonRelay**

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

The Bison Relay app made its debut in 2022. Bison Relay is not dependent on users having accounts - Insanely unbelievable! Here, every message that is sent and received is individually paid for over the Decred Lightning Network. The sole purpose of this app is to completely eliminate the need for accounts whilst minimizing metadata. On the other hand, Bison Relay put a stop to the way censorship is typically implemented. 

Try it: [https://bisonrelay.org/download](https://bisonrelay.org/download)

**Session App**

![Session App](/content-images/logo-black-9e799f2b06.webp)

If you don't already know what the Session app is, don't fret! Here is a glimpse: Session is one of the vying end-to-end encrypted messengers. The app was built to minimize sensitive metadata. The Session app was designed for individuals who want absolute privacy and freedom from any form of surveillance. On the Session app, users can create an account without phone numbers or email addresses, which means it is completely anonymous. Users can send messages safely via their network without any trace, so there's nothing to leak.

Try it: [https://getsession.org](https://getsession.org)

### Summary

End-to-End encryption is important because it fosters robust privacy protection, reinforces data security to its core, and enables users to retain full control over their own information as they travel over networks and devices, thereby addressing critical concerns in the digital age.

## Visual / Analogy

A regular messenger works like a postcard. Every post office along the way can read it. An end-to-end encrypted messenger works like a locked box, and only the recipient holds the key. The post office carries the box and has no way to open it.

Post-quantum protection adds a second lock of a new type. To open the box, a thief has to pick both locks.

A Zcash memo is a note placed inside the locked box of a shielded payment.

## Common Mistakes

- **Treating E2EE as full anonymity.** E2EE hides the content of a message. Depending on the app, metadata such as who talks to whom and when can stay visible. Session and BisonRelay are built to reduce it.
- **Using Zcash memos as instant chat.** A memo arrives after the transaction propagates, confirms and the recipient wallet syncs.
- **Counting one memo per transaction.** Each shielded output has its own 512-byte memo field.
- **Expecting a memo on a transparent payment.** Memos travel with shielded outputs. Send to a shielded or unified address.
- **Reading "post-quantum" as "finished".** Signal's post-quantum layers protect message keys. Zcash shielded ciphertexts on the chain are not post-quantum yet. See [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum).

## Related Pages

- [Memos](/using-zcash/memos): text format and wallet support for Zcash memos.
- [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum): what Zcash protects against quantum attacks today.
- [Post-Quantum Security](/zcash-tech/post-quantum-security): how quantum risk works and how Zcash prepares for it.
- [PGP Encryption](/privacy-tools/pgp-encryption): encrypted email with your own keys.
- [Tor and I2P](/privacy-tools/tor-and-i2p): hide your IP address and network metadata.
- [Web Browsers](/privacy-tools/web-browsers): privacy-focused browsers and post-quantum HTTPS.
