<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>



# VPN na dVPN

VPN huficha shughuli zako za intaneti zisionekane kwa mtoa huduma wako wa intaneti na mtandao wako kwa kuzipitisha kwenye seva inayoendeshwa na mtu mwingine. VPN iliyogatuliwa (dVPN) husambaza kazi hiyo kwenye node nyingi zinazojitegemea. Ukurasa huu unaeleza tofauti zake, mambo ya kuzingatia unapochagua huduma, na huduma unazoweza kulipia kwa Zcash.

> **Kagua kabla ya kulipa.** Huduma kadhaa zilizoorodheshwa hapa awali kuwa zinakubali Zcash hazikubali tena leo. Chaguo za malipo hubadilika, kwa hivyo thibitisha kwenye ukurasa wa malipo wa mtoa huduma kabla ya kutuma fedha.

## VPN au dVPN?

| | VPN ya kawaida | VPN iliyogatuliwa (dVPN) |
| --- | --- | --- |
| Jinsi inavyofanya kazi | Handaki iliyosimbwa kwa njia fiche kutoka kwenye kifaa chako hadi kwenye seva moja inayoendeshwa na mtoa huduma | Shughuli za mtandao hupitishwa kupitia mtandao wa node zinazojitegemea, mara nyingi kwa motisha zinazotegemea blockchain |
| Inachoficha | Shughuli zako zisionekane kwa wadukuzi, mtoa huduma wako wa intaneti na mitandao ya eneo lako | Hayo hayo, na inakuwa vigumu zaidi kwa taasisi moja kufuatilia njia nzima |
| Hatari kuu ya kuaminiana | Unapaswa kumwamini mtoa huduma asirekodi wala kushiriki shughuli zako za mtandao | Kuaminiana kunasambazwa, lakini ubora wa node na motisha hutofautiana |
| Udhibiti wa maudhui | Seva zinaweza kuzuiwa au kuamriwa kutii | Hustahimili udhibiti zaidi kwa kuwa hakuna mamlaka kuu inayodhibiti mtandao |
| Matumizi ya kawaida | Kuvinjari kwa faragha, maudhui yenye vizuizi vya kijiografia, ulinzi kwenye Wi-Fi ya umma | Hayo hayo, pamoja na ustahimilivu dhidi ya udhibiti |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## Mambo ya kuzingatia unapochagua VPN

1. **Usimbaji fiche thabiti.** Tumia itifaki za kisasa kama vile WireGuard au OpenVPN.
2. **Sera ya kutorekodi shughuli,** ikiwezekana iliyokaguliwa kwa kujitegemea.
3. **Mamlaka ya kisheria.** Angalia mtoa huduma yuko wapi na sheria gani za kuhifadhi data zinatumika.
4. **Swichi ya kukatisha muunganisho,** inayokatiza muunganisho wako VPN ikikatika ili kuzuia taarifa kuvuja.
5. **Ulinzi dhidi ya uvujaji** wa DNS na WebRTC.
6. **Maeneo ya seva,** kwa ajili ya kufikia maudhui katika maeneo mengine na kupunguza ucheleweshaji.
7. **Bei na vipengele,** ili mpango ulingane na matumizi yako.

## Kulipa kwa Zcash

### NymVPN

[NymVPN](https://nym.com/) ni VPN iliyogatuliwa inayoweza kupitisha shughuli za mtandao kupitia mixnet. Haiombi taarifa za kibinafsi, na inakubali ZEC ya faragha wakati wa malipo kupitia BTCPay ([jinsi ya kulipa](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- Tuma kutoka kwenye **anwani ya faragha.** Kutuma kutoka kwenye anwani ya uwazi bado kunaweza kufanya kazi, lakini anwani na kiasi cha malipo vitaonekana hadharani kwenye blockchain. Wakati wa mwongozo wa Nym, anwani zilizounganishwa hazikuwa zimeungwa mkono.
- Tuma kiasi kamili kilichoonyeshwa, kisha subiri uthibitisho mmoja, ambao kwa kawaida huchukua dakika chache. Usajili wako utaongezewa salio na utaweza kuunda msimbo wako wa kufikia.
- Mtu yeyote anaweza kuendesha node na kupata zawadi, jambo linaloufanya mtandao ubaki umegatuliwa.

Ili kupitisha shughuli za pochi ya Zcash kupitia Nym, tazama [Pitisha Shughuli za Pochi Zcash Kupitia Mixnet ya Nym](/guides/nym-mixnet-wallet-setup). Kwa maelekezo ya usanidi, tazama [Nym VPN](/guides/nym-vpn).

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/) ilitangaza kuunga mkono malipo ya faragha ya Zcash mwaka 2018 ([tangazo](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). Hatukuweza kuthibitisha kama huduma hii bado inapatikana, kwa hivyo kagua ukurasa wake wa malipo.

## VPN za faragha zisizokubali ZEC

Huduma hizi hupendekezwa mara nyingi kwa ajili ya faragha, lakini kurasa zake za malipo haziorodheshi Zcash.

| Huduma | Inakubali nini |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning na fedha taslimu. Akaunti hutambuliwa kwa nambari nasibu, bila taarifa za kibinafsi. |
| [NordVPN](https://nordvpn.com/) | Sarafu za kidijitali kupitia CoinGate: Bitcoin, Ethereum, Litecoin, sarafu thabiti na Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin kupitia BitPay. |

Ukitumia mojawapo ya huduma hizi, unaweza kwanza kununua sarafu wanayokubali kwa ZEC kupitia huduma ya kubadilisha. Tazama [Kubadilishana Kwenye Huduma Kuu](/using-zcash/centralized-swaps), na kumbuka kuwa kufanya hivyo kunaweza kuhusisha malipo na wewe.
