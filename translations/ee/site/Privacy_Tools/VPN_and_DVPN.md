<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# VPN & dVPN

VPN ɣla wò nuŋɔŋlɔwo tso wò internet provider kple wò network ŋu, eye wò ɖoa wo ɖe server si ame bubu ɖoa dzi. VPN si me amewo ɖoa nu ɖe teƒe ma ke o (dVPN) ƒoa dɔ sia ƒu ɖe ɣaɣla dzesi ŋɔŋlɔ [node] geɖe siwo le asi me na ame siwo ƒe ɖoɖowo dze o. Page sia ɖe vovototoa gɔme, nu si wò be wò lé ŋku ɖe ŋu ne wò tia ɖeka, kple dɔwɔnu siwo wò ate ŋu aɖo fexexe [payment] na to Zcash.

> **Kpɔe do ŋgɔ haff wò fexexe.** Dɔwɔƒe geɖe siwo woŋlɔ le afi sia tsã be wò lɔnɔna Zcash la, megbe la mewɔa esia fifia o. Fexexe ƒe mɔwo trɔna, eya ta ɖo eŋu kpɔ le dɔwɔƒea ƒe checkout page dzi hafi nàɖo ga ɖe.

## VPN alo dVPN?

| | VPN Tsitsi | VPN si me amewo ɖoa nu ɖe teƒe ma ke o (dVPN) |
| --- | --- | --- |
| Aleke wòwɔna | Ŋɔŋlɔ ɣaɣlaŋlɔŋlɔ [encryption] si le wò device kple server ɖeka si provider la ɖoa dzi dome | Wò nuŋɔŋlɔwo tsɔa ɣaɣla dzesi ŋɔŋlɔ geɖe siwo ƒe ɖoɖowo dze o me, zi geɖe kple gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu [blockchain] ƒe ŋusẽnuwo |
| Nu si wò ɣla | Wò dɔwɔwɔ tso hakɛwɔlawo, wò ISP kple anyigba dzi networkwo ŋu | Nu ma ke, eye wò sesẽ na ame ɖeka be wòakpɔ mɔa katã |
| Gɔmeɖokpe si nye ŋusẽ | Ele be nàɖo provider la dzi se be meŋlɔa wò nuŋɔŋlɔwo alo ma wo o | Ŋuɖoɖo la trɔna ɖe ame geɖe dzi, gake ɣaɣla dzesi ŋɔŋlɔwo ƒe nyonyo kple ŋusẽnuwo sesẽ o |
| Censorship | Wotea ŋu tu serverwo alo ɖe gbe na wo be woawɔ ɖe se dzi | Wò susɔna wu, elabena ɖoƒeɖeka ƒe ŋusẽkpɔla meɖoa network la dzi o |
| Nu siwo wozãa vevietɔ | Browsing ɣaɣla, nuŋɔŋlɔ siwo woɖo ɖe teƒe bubuwo ŋu, kple ŋuɖoɖo le public Wi-Fi dzi | Nu ma ke, kple censorship nuɖoɖo |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## Nu si wò be wò lé ŋku ɖe ŋu le VPN tiaɖe me

1. **Ŋɔŋlɔ ɣaɣlaŋlɔŋlɔ sesẽ.** Zã protocol yeye siwo abe WireGuard alo OpenVPN ene.
2. **Policy si me womeŋlɔa nu o,** ne woŋu woɖo kpɔ le ame siwo le dɔa me o ƒe ŋkume.
3. **Se ƒe ɖoƒe.** Kpɔ teƒe si provider la le kple se siwo ɖoa data ŋu.
4. **Kill switch,** si ɖea wò connection nu ne VPN la dze, ale be nu aɖeke maɖe go o.
5. **Leak nuɖoɖo** si tsia tsitre ɖe DNS kple WebRTC leakwo ŋu.
6. **Server ƒe teƒewo,** be wòakpɔ mɔ nàxɔ nuŋɔŋlɔ tso teƒe bubuwo me, eye wòakpɔ latency sue.
7. **Ga kple ɖoɖowɔnuwo,** ale be plan la nɔ kple ale si nàzã eŋu.

## Fexexe kple Zcash

### NymVPN

[NymVPN](https://nym.com/) nye VPN si me amewo ɖoa nu ɖe teƒe ma ke o, eye wò ate ŋu atsɔ nuŋɔŋlɔwo aɖo to mixnet me. Meɖea kuku be nàna ŋutɔ wò nyawo o, eye wò lɔnɔna ɣaɣla ZEC le checkout me to BTCPay me ([ale si wò nàɖo fexexe](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- ɖo ga tso **ɣaɣla gaɖoƒe ƒe dzesi [address]** dzi. Gaɖoɖo tso gaɖoƒe ƒe dzesi si me nuwo ɖe go [transparent] dzi ate ŋu awɔ dɔ hã, gake ekema gaɖoƒea kple ga si wòɖo la le gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi nyanya na amewo. Le ɣeyiɣi si Nym ƒe afɔɖeɖe gɔme la, womekpɔa ɖoɖo be woaxɔ gaɖoƒe ƒe dzesi siwo ƒoƒo address geɖe ɖe ɖeka me o.
- ɖo ga si wò ɖeɖe fɔe la pɛ, eye lɔ̃ be woaxɔ confirmation ɖeka, si wòna ɣeyiɣi tsitsi sue, zi geɖe ɖe miniti geɖe me. Wò subscription ƒe ga xɔa dzesi eye àte ŋu awɔ wò access code.
- Ame sia ame ate ŋu aɖo ɣaɣla dzesi ŋɔŋlɔ ɖeka, eye wòaxɔ akɔnta, si na network la zua ha nuɖo agni [decentralized].

Be wòatsɔ Zcash gakotoku [wallet] ƒe nuŋɔŋlɔwo aɖo to Nym, kpɔ [Tsɔ Zcash Gakotoku Ƒe Nuŋɔŋlɔwo Aɖo To Nym Mixnet](/guides/nym-mixnet-wallet-setup). Be wòatso eŋu azã, kpɔ [Nym VPN](/guides/nym-vpn).

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/) ɖe kpekpeɖeŋu ƒe nuŋlɔɖi ɖe Zcashɣaɣla [shielded] fexexe [payments] ŋu le 2018 me ([ɖeɖefia](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). Míete ŋu ka ɖe eŋu o be esia le dɔwɔm azɔ hã, eya ta kpɔe le eƒe fexexe ƒe axa.

## VPN siwo na ɣaɣla [privacy], gake melɔnɔna ZEC o

Wonaa susu be woanye nu nyui na ɣaɣla, gake woƒe fexexe pagewo meŋlɔa Zcash o.

| Dɔwɔƒe | Nu si wòlɔnɔna |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning kple ga. Accountwo nye dzesi siwo woɖoa random, eye ŋutɔ wò nyawo mele wo me o. |
| [NordVPN](https://nordvpn.com/) | Cryptocurrency to CoinGate me: Bitcoin, Ethereum, Litecoin, stablecoins kple Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin to BitPay me. |

Ne wòzã ɖeka le wo dometɔwo me la, àte ŋu axɔ ga si wòlɔnɔna kple ZEC to ɖɔli ɖɔli dɔwɔƒe me tsã. Kpɔ [ɖɔli ɖɔli siwo wòna ɖoɖo ɖe asi me](/using-zcash/centralized-swaps), eye lé ŋku ɖe eŋu be esia ate ŋu akpe wò fexexe ɖe wò ŋu.
