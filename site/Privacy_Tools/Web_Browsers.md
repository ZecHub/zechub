<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Web_Browsers.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Web Browsers

## TL;DR

* Brave, Mullvad Browser and Tor Browser are the privacy-focused browsers covered on this page.
* When you pick a browser, check fingerprinting resistance, HTTPS, tracking cookie protection and link tracking.
* Chrome, Firefox, Edge and Brave protect HTTPS connections with hybrid post-quantum key exchange (ML-KEM) by default.
* Brave Wallet has supported shielded ZEC transactions on desktop since version 1.77 (April 2025).

## Core Explanation

### Privacy-focused browsers

1. **Brave:** One of the most prominent and safest browsers on the market today. It blocks privacy-invasive ads & trackers. It blocks third-party data storage. 

2. **Mullvad:** A privacy-focused web browser developed in collaboration between Mullvad VPN and the Tor Project. It's produced to minimize tracking and fingerprinting

3. **Tor:** This browser blocks plugins such as Flash, RealPlayer, QuickTime, and others: they can be manipulated into revealing your IP address. We do not recommend installing additional add-ons or plugins into Tor Browser


### What Are The Security Considerations When Selecting A Web Browser?

When selecting a web browser, there are a few things to keep in mind: Security vulnerabilities and exploits are usually discovered regularly. Some browsers are traceable in some manner, but there are browsers that allow users to browse anonymously - the [Tor browser](https://download.torproject.org/), for example. 

**Fingerprinting**: If you want to keep things private like software installed on your machine, hardware configuration, and more, consider looking out for a web browser that supports a fingerprinting resistance feature. 

**HTTPS Test**: Another security consideration to look out for when selecting a web browser is the HTTPS Test protocol that helps to encrypt website connections and hides cookies, URLs and other types of sensitive metadata. With HTTPS, the connection is encrypted, and no third parties on the network can read content being transferred between the server and your browser. 

**Tracking Cookie Protection**: More so, a large portion of web pages on the World Wide Web has hidden third-party trackers; these trackers read and write cookies in your browser. These cookies can pose malicious threats because they can be used to track your browsing across websites; to prevent this tracking, select a web browser that blocks unknown browsing cookies.

**Navigation Test**: As you navigate from one web page to another, you will come across many links (some are internal links while others are linking to another website). As you click these links, certain browser APIs allow the first site to communicate with the second site. To resolve this, select a web browser that prevents websites from sharing tracking data when you click on a link. When selecting that browser that you feel might suit your need, make sure it provides robust privacy features and essential features such as built-in ad blockers and whatnot. Additionally, many of these web browsers support extensions plus add-ons, and sometimes these extensions may pose security risks; be sure to always install these extensions from a secured ecosystem or trusted sources.

### Post-quantum encryption in browsers

Every HTTPS connection starts with a key exchange. A large enough quantum computer could break the classic key exchange, and traffic recorded today could be decrypted later.

Major browsers now add a post-quantum algorithm called ML-KEM to that step. They combine it with the classic X25519 exchange, so an attacker has to break both. Chrome turned hybrid ML-KEM on by default in version 131 in 2024. Firefox, Edge and Brave also use it by default in current versions.

You can check your own browser on [Cloudflare Radar](https://radar.cloudflare.com/post-quantum). The page shows which key exchange your connection used.

This protection covers the connection between your browser and the website. Website certificates use classic signatures today. Post-quantum certificates are in testing, with Chrome and Cloudflare working on Merkle Tree Certificates.
 
### Brave Browser Zcash Wallet Integration

> **Update:** Brave Wallet added shielded ZEC transactions on desktop in version 1.77, released on April 2, 2025 ([Brave announcement](https://brave.com/blog/shielded-zcash/)). See [Wallets](/using-zcash/wallets) for the current feature list.

Brave browser is paving the way for the web3 ecosystem. How? More than 2 million unstoppable domains can now be leveraged for displaying decentralized websites. With Brave Browser's robust security features, people can explore the internet without being tracked. Brave and Zcash are joining forces to bring new privacy tools to the Web3 ecosystem. For greater benefits, Brave would integrate swiftly with the Zcash protocol via Brave's built-in crypto wallet to revolutionize crypto transactions. This integration would enable users to safely store, send , and receive ZEC very easily, plus other cryptocurrencies as well. The collaboration between the Brave web browser and Zcash would truly change the game as users will have greater control over their Web3 activity. 

Another intriguing fact about the Brave browser and Zcash integration is the private and decentralized messaging feature; Brave, ECC, and the Filecoin Foundation team are paving a way for a privacy-based feature in the Brave browser - this collaboration aims to offer private messages and media transmission via the Zcash protocol. Here, the InterPlanetary File System (IPFS) will play an essential role in offering secure storage capability for the encrypted content.

## Visual / Analogy

Browsing the web is like walking through a shopping mall. Trackers are shop staff who follow you from store to store and write down everything you look at. A privacy browser puts you in a hood inside a crowd. The staff sees that someone walked in, and they cannot tell it was you.

HTTPS is a sealed tube between you and each shop. Post-quantum HTTPS adds a second seal of a new kind, so a future quantum computer has to break both.

## Common Mistakes

- **Treating private or incognito mode as anonymity.** Private mode clears local history. Your IP address stays visible to websites and to your network. Tor Browser hides it.
- **Adding extensions to Tor Browser.** Extra add-ons and plugins can reveal your IP address and make your browser easier to fingerprint.
- **Installing extensions from unknown sources.** Use official stores and trusted developers.
- **Thinking HTTPS hides everything.** HTTPS encrypts the content of a page. Cookies and fingerprinting work over HTTPS too.
- **Expecting post-quantum HTTPS to protect your ZEC.** It protects the browser connection. Zcash transactions rely on Zcash's own cryptography. See [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum).
- **Reading the Brave and Zcash section as a future plan.** Shielded ZEC in Brave Wallet shipped in 2025. Check [Wallets](/using-zcash/wallets) for current features.

## Related Pages

- [Tor and I2P](/privacy-tools/tor-and-i2p): hide your IP address and network metadata.
- [VPN and dVPN](/privacy-tools/vpn-and-dvpn): encrypt traffic between your device and the network.
- [Secure Messengers](/privacy-tools/secure-messengers): end-to-end encrypted chat and Zcash memos.
- [Wallets](/using-zcash/wallets): Brave Wallet and other wallets that support ZEC.
- [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum): what Zcash protects against quantum attacks today.
