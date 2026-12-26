<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# VPN & dVPN

## TL;DR

* A VPN encrypts the connection between your device and a server run by the VPN provider. Your internet provider sees encrypted traffic going to that server and nothing more.
* A decentralized VPN (dVPN) spreads that job across many independent nodes, so no single company sees the whole route.
* When you pick a VPN, check the encryption protocol (WireGuard or OpenVPN), the no-logs policy, the kill switch, leak protection and the provider's jurisdiction.
* Paying with crypto does not always mean paying with ZEC. Check the provider's current payment page before you send funds.
* Mullvad's app adds a post-quantum key exchange on top of WireGuard, so traffic recorded today stays protected against future attacks on elliptic curves.
* A VPN hides your IP address from the sites and servers you connect to. Transparent Zcash transactions stay public on-chain.

## Core Explanation

### What VPNs and dVPNs do

In the digital age, online privacy and security are paramount. Virtual Private Networks (VPNs) and decentralized VPNs (dVPNs) help protect your online activity and data. This wiki page explores the key differences between traditional VPNs and emerging dVPNs, security considerations when selecting a VPN, and a list of VPN services that accept the privacy-centric cryptocurrency, Zcash.

### What's the Difference?

__Virtual Private Networks (VPNs)__: Traditional VPNs create a secure, encrypted tunnel between your device and a remote server controlled by the VPN provider. This tunnel conceals your online activities from prying eyes, such as hackers, ISPs, or government agencies. VPNs are widely used for purposes like anonymous browsing, accessing geo-restricted content, and protecting against cyber threats.

![image223](/content-images/image-223-399e3015e7.webp)


__Decentralized VPNs (dVPNs)__: In contrast, dVPNs leverage blockchain and peer-to-peer technology to create a decentralized network of nodes. Users' traffic is routed through these nodes, making it difficult for any single entity to monitor or control the entire network. dVPNs are typically more resistant to censorship, as there is no centralized authority overseeing the network. They are well-suited for users seeking enhanced privacy and security.

![dvpn](/content-images/dvpn-89698d4cb9.webp)


### Security Considerations When Selecting a VPN

When choosing a VPN service, it's important to consider the following security factors:

1. __Encryption__: Ensure the VPN uses strong encryption protocols like OpenVPN or WireGuard to protect your data from interception.

2. __No-Logs Policy__: Look for providers that have a strict no-logs policy, meaning they do not retain records of your online activities.

3. __Server Locations__: Consider the geographic distribution of server locations to access content from different regions and minimize latency.

4. __Kill Switch__: A kill switch will disconnect your internet if the VPN connection drops, preventing your data from being exposed.

5. __Privacy and Jurisdiction__: Research the VPN provider's privacy practices and its jurisdiction, as different countries have varying data retention laws.

6. __Leak Protection__: Ensure the VPN prevents DNS and WebRTC leaks to maintain your anonymity. Test it yourself with the VPN connected: [BrowserLeaks WebRTC](https://browserleaks.com/webrtc) should show only the VPN address, and the extended test on [dnsleaktest.com](https://www.dnsleaktest.com) should list only the VPN provider's resolvers. In Chrome, [VPN Leak Guard](https://github.com/ricco020/vpn-leak-guard) (open source, MIT) runs both checks from one popup and can turn off non-proxied WebRTC traffic.

7. __Price and Features__: Evaluate the cost and features offered by different providers to find one that matches your needs and budget.

### VPN services and Zcash payments

Zcash payment support must be checked for each provider. Accepting cryptocurrency does not necessarily include ZEC, and paying a third-party exchange or reseller is different from paying the VPN provider directly. The services below have different payment policies; verify the current accepted currencies before sending funds.

1. [__Mullvad VPN__](https://mullvad.net/en)
   
   Mullvad VPN is a privacy-focused VPN service. Its [current payment FAQ](https://mullvad.net/en/pricing) lists the accepted payment methods.
   Cryptocurrency support does not mean direct support for every coin. Mullvad's core features include:

   __No-Logs Policy__: Mullvad follows a strict no-logs policy, meaning it does not store any data related to your online activities.

   __Strong Encryption__: The service employs robust encryption protocols, including WireGuard, to protect your data.

   __Multi-Hop VPN__: Mullvad offers the option for multi-hop connections, which route your traffic through multiple servers to enhance privacy and security.

   __Bridge Mode__: It has a bridge mode that can help bypass certain censorship measures.

   __Anonymous Account Creation__: Users are assigned a randomly generated account number, eliminating the need for personal information during signup.

   __Cryptocurrency payments__: The published list names Bitcoin, Bitcoin Cash and Monero, not Zcash. A third-party exchange or reseller is a separate service; do not describe it as direct ZEC acceptance by Mullvad.

2. [__Nym VPN (dVPN)__](https://nym.com/)
   
   Nym VPN is a decentralized VPN (dVPN) that focuses on enhancing user privacy and security through a privacy-centric network. Nym VPN operates differently from traditional VPNs by 
   utilizing a mixnet, where user traffic is routed through a network of nodes. Key features of Nym VPN include:

   __Decentralization__: Nym VPN is decentralized and open-source, reducing the risk of central control and censorship.

   __Privacy Mixnet__: The service routes user traffic through a mixnet, making it challenging for any single entity to monitor or analyze network traffic.

   __Node Operation__: Users can operate nodes to contribute to the network and earn rewards, further decentralizing the infrastructure.

   __Strong Privacy__: Nym VPN is designed with privacy in mind, and it does not require users to provide personal information during account creation.

   For Zcash wallet-specific routing, see [Route Zcash Wallet Traffic Over the Nym Mixnet](/guides/nym-mixnet-wallet-setup).

#### Other VPN providers to check

1. [__ExpressVPN__](https://www.expressvpn.com/)
2. [__NordVPN__](https://nordvpn.com/)
3. [__CyberGhost__](https://www.cyberghostvpn.com/)
4. [__Private Internet Access (PIA)__](https://www.privateinternetaccess.com/)

Keep in mind that the availability of cryptocurrency payment options may change, so it's advisable to check the VPN provider's website or contact their customer support for the most current information on accepted payment methods, including Zcash.

### Post-quantum protection

WireGuard agrees on its session keys with Curve25519, an elliptic curve. Someone could record VPN traffic today and decrypt it years later with a large quantum computer. This risk is called "harvest now, decrypt later".

The Mullvad app adds a second key exchange built from two post-quantum algorithms, ML-KEM-1024 and HQC-256. Their result goes into WireGuard as a pre-shared key before any traffic is sent. To read the traffic, an attacker would have to break the classic exchange and both post-quantum algorithms. See [Mullvad's post-quantum guidance](https://mullvad.net/en/blog/the-new-post-quantum-guidance).

In December 2026 the NSA told operators of US national security systems to speed up their move to post-quantum cryptography. The advisory pointed to findings about some cryptography in current use that AI companies had disclosed privately, and the public discussion centred on elliptic curves. No public paper shows a practical break so far. A post-quantum tunnel costs little and protects recorded traffic in both cases.

### VPNs and Zcash wallets

A light wallet talks to a lightwallet server. Without a VPN, that server sees your IP address. With a VPN, it sees the VPN server's address. For wallet traffic, Nym's mixnet goes a step further and mixes your packets with other users' traffic. See [Nym Mixnet Anonymity for Zcash](/privacy-tools/nym-zcash-anonymity).


## Visual / Analogy

A VPN works like a private tunnel from your house to a distant station. Your internet provider sees you enter the tunnel and nothing after that. The station operator sees where you go once you leave the tunnel, so you have to trust the operator.

A dVPN splits the trip into several short tunnels run by different people. Nobody holds the full route.

A post-quantum tunnel puts a second lock of a new type on the tunnel door. A thief has to pick both locks.

## Common Mistakes

- **Treating a VPN as anonymity.** A VPN moves trust from your internet provider to the VPN provider. The provider can see traffic after it leaves the tunnel, so its logging policy matters.
- **Reading "accepts crypto" as "accepts ZEC".** Check the payment page. A third-party exchange or reseller is a separate service.
- **Expecting a VPN to hide on-chain data.** A VPN protects the network path. Transparent Zcash transactions stay public. Use shielded addresses for on-chain privacy.
- **Turning off the kill switch.** If the tunnel drops, traffic goes out over your normal connection and reveals your IP address.
- **Assuming every WireGuard setup is post-quantum.** A plain WireGuard config without a post-quantum pre-shared key relies on elliptic curves alone. In the Mullvad app, check that Quantum-resistant tunnel is on.

## Related Pages

- [Nym Mixnet Anonymity for Zcash](/privacy-tools/nym-zcash-anonymity): network-layer privacy built into Zcash wallets.
- [Nym VPN](/guides/nym-vpn): set up NymVPN on your device.
- [Tor and I2P](/privacy-tools/tor-and-i2p): route traffic through volunteer relays.
- [Web Browsers](/privacy-tools/web-browsers): privacy-focused browsers and post-quantum HTTPS.
- [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum): what Zcash protects against quantum attacks today.
