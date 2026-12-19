<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# VPN kple dVPN

VPN ɣla wò internet provider kple wò network tso wò traffic ŋu, esia wɔna le server si ame bubu wɔa dzi. Decentralized VPN (dVPN) ƒoa dɔ sia ƒu le independent nodes geɖe dome. Axadzinu sia ɖe asi le nu siwo le wo dome ŋu, nu siwo wòle be wòakpɔe ɖo ne wòle dze VPN ɖe asi, kple service siwo wòate ŋu axe na wo kple Zcash.

> **Kpɔe hafi wòaxe.** Service geɖe siwo woŋlɔ le afisia tsã be woxɔa Zcash la, megaxɔe fifia o. Fexexe mɔwo trɔna, eye wòle be nàɖe eŋu le provider ƒe checkout page ŋu hafi nàɖo ga ɖa.

## VPN alo dVPN?

| | VPN si xɔ ŋgɔ | Decentralized VPN (dVPN) |
| --- | --- | --- |
| Ale si wònɔa dɔ wɔm | ɣaɣla tunnel tso wò device dzi yi server ɖeka dzi, si provider wɔ | Woɖo traffic ɖe independent nodes ƒe network me, zi geɖe kple gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu ƒe nunana |
| Nu si wòɣla | Wò dɔwɔwɔ tso hackers, wò ISP kple wò xɔme networks ŋu | Nu siwo wòɣla la ke, eye ɖeɖe sesẽna be ame ɖeka nakpɔ mɔ blibo la |
| Trust ƒe vɔ̃ɖi tɔxɛ | Ele be nàɖo provider dzi be magblɔ o alo maaƒo wò traffic ɖe ame bubu ŋu | Trust la dzeɖe ame geɖe dome, gake node ƒe dzidzedze kple nunana menye sia menye o |
| Censorship | Wote ŋu aɖo serverwo nu alo aɖe gbe na wo be woawɔ ɖe se dzi | Etɔe wu be woaɖe gbe na wò, elabena mɔɖeɖe ƒe dzikpɔla aɖeke mele network la ŋu o |
| Dɔwɔwɔ siwo woyɔa zi geɖe | Browsing le ɣaɣla me, content si wowɔ ɖe geo te, kple kpɔkpɔ le public Wi-Fi dzi | Esiwo ke, kple censorship resistance hã |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## Nu siwo wòle be nàkpɔ le VPN me

1. **ɣaɣlaŋlɔŋlɔ sesẽ.** Zã protocol yeye abe WireGuard alo OpenVPN ene.
2. **Policy si me wòŋlɔa log aɖeke o,** ne audit si independent wo wɔe la nyo wu.
3. **Jurisdiction.** Kpɔ afi si provider la le, kple data-retention se siwo wɔ dɔ.
4. **Kill switch,** si ɖea wò connection ɖa ne VPN la ɖe asi, ale be nu aɖeke mago ɖa o.
5. **Leak kpɔkpɔ** tso DNS kple WebRTC leak ŋu.
6. **Serverwo ƒe nɔƒewo,** be nàkpɔ content le teƒe bubuwo dzi, eye latency nasu.
7. **Asiɖeɖe kple nɔnɔmetata,** be plan la nadze ɖe ale si nàzãe la ŋu.

## Axe kple Zcash

### NymVPN

[NymVPN](https://nym.com/) nye decentralized VPN si ate ŋu aɖo traffic ɖe mixnet me. Meɖe kuku na wò le personal information o, eye exɔa ɣaɣla ZEC le checkout dzi to BTCPay me ([ale si wòaxe](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- Ɖo ga tso **ɣaɣla gaɖoƒe ƒe dzesi** dzi. Gaɖoɖe tso nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesi dzi hã ate ŋu adze, gake gaɖoƒe ƒe dzesi kple nɔŋlɔ ɖe gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi le ʋuʋu me. Le ŋkeke si Nym ƒe nɔnɔmetata va me la, unified addresses medze dɔ o.
- Ɖo nɔŋlɔ si wòkpɔe la pɛ, eye lala be confirmation ɖeka nava, zi geɖe ɣeyiɣi sue aɖe ko. Woatsɔ wò subscription ƒe asiɖeɖe, eye wòate ŋu awɔ wò access code.
- Ame sia ame ate ŋu awɔ ɣaɣla dzesi ŋɔŋlɔ, eye wòaxɔ fetu; esia nana network la nɔa decentralized.

Ne wòle be nàɖo Zcash gakotoku ƒe traffic ɖe Nym me la, kpɔ [Route Zcash Wallet Traffic Over the Nym Mixnet](/guides/nym-mixnet-wallet-setup). Ne wòle be nàɖo ɖoɖo ɖe eŋu la, kpɔ [Nym VPN](/guides/nym-vpn).

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/) ɖe gbeƒã be wòaxɔ Zcash ɣaɣla fexexe le 2018 me ([gbeƒãɖeɖe](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). Míete ŋu míeɖe eŋu be esia le dɔ wɔm azɔ hã o, eye wòle be nàkpɔe le checkout page dzi.

## ɣaɣla VPN siwo mexɔa ZEC o

Womakpɔa wo ɖe edzi zi geɖe na ɣaɣla, gake woƒe fexexe pagewo meŋlɔ Zcash o.

| Service | Nu si woxɔ |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning kple ga. Accountwo nye nɔmba si woɖo ɖe alea, ame ƒe nya aɖeke mele wo me o. |
| [NordVPN](https://nordvpn.com/) | Crypto to CoinGate me: Bitcoin, Ethereum, Litecoin, stablecoins kple Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin to BitPay me. |

Ne èzã wo dometɔ ɖeka la, àte ŋu axɔ coin si woxɔna kple ZEC to ɖɔli ɖɔli service ŋu tsã. Kpɔ [Centralized Swaps](/using-zcash/centralized-swaps), eye ɖo ŋku edzi be esia ate ŋu akpe ɖe fexexe la kple wò ŋu.
