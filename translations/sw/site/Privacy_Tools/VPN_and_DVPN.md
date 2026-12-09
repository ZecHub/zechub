<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# VPN na dVPN

VPN huficha shughuli zako za mtandao dhidi ya mtoa huduma wako wa intaneti na mtandao wako kwa kuzipitisha kupitia seva inayoendeshwa na mtu mwingine. VPN iliyogatuliwa [decentralized] (dVPN) hugawa kazi hiyo kati ya node nyingi huru. Ukurasa huu unaeleza tofauti iliyopo, mambo ya kuzingatia unapochagua huduma, na huduma unazoweza kulipia kwa kutumia Zcash.

> **Thibitisha kabla ya kulipa.** Huduma kadhaa ambazo wakati mmoja ziliorodheshwa hapa kuwa zinakubali Zcash hazikubali tena leo. Chaguo za malipo hubadilika, kwa hivyo thibitisha kwenye ukurasa wa malipo wa mtoa huduma kabla ya kutuma fedha.

## VPN au dVPN?

| | VPN ya Kawaida | VPN Iliyogatuliwa (dVPN) |
| --- | --- | --- |
| Jinsi inavyofanya kazi | Njia fiche kutoka kwenye kifaa chako hadi kwenye seva moja inayoendeshwa na mtoa huduma | Shughuli za mtandao hupitishwa kupitia mtandao wa node huru, mara nyingi kwa motisha zinazotegemea blockchain |
| Inachoficha | Shughuli zako dhidi ya wadukuzi, mtoa huduma wako wa intaneti na mitandao ya eneo lako | Hayo hayo, na ni vigumu zaidi kwa mhusika mmoja kufuatilia njia nzima |
| Hatari kuu ya kuaminiana | Ni lazima umwamini mtoa huduma asirekodi wala kushiriki shughuli zako za mtandao | Uaminifu husambazwa, lakini ubora na motisha za node hutofautiana |
| Udhibiti wa ufikiaji | Seva zinaweza kuzuiwa au kuamriwa kutii | Ina uwezo mkubwa zaidi wa kustahimili udhibiti, kwa kuwa hakuna mamlaka kuu inayodhibiti mtandao |
| Matumizi ya kawaida | Kuvinjari kwa faragha, maudhui yenye vizuizi vya kijiografia, na ulinzi kwenye Wi-Fi ya umma | Hayo hayo, pamoja na kustahimili udhibiti |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## Mambo ya kuzingatia katika VPN

1. **Usimbaji fiche imara [encryption].** Tumia itifaki za kisasa kama vile WireGuard au OpenVPN.
2. **Sera ya kutohifadhi kumbukumbu,** ikiwezekana iliyokaguliwa kwa kujitegemea.
3. **Mamlaka ya kisheria.** Angalia mtoa huduma yuko wapi na ni sheria zipi za kuhifadhi data zinazotumika.
4. **Swichi ya kukatisha muunganisho,** ambayo hukatisha muunganisho wako VPN ikikatika ili kuzuia taarifa kuvuja.
5. **Ulinzi dhidi ya uvujaji** wa DNS na WebRTC.
6. **Maeneo ya seva,** kwa ajili ya kufikia maudhui katika maeneo mengine na kupunguza ucheleweshaji.
7. **Bei na vipengele,** ili mpango ulingane na matumizi yako.

## Kulipa kwa kutumia Zcash

### NymVPN

[NymVPN](https://nym.com/) ni VPN iliyogatuliwa inayoweza kupitisha shughuli za mtandao kupitia mixnet. Haihitaji taarifa za kibinafsi, na inakubali malipo ya ZEC ya faragha [shielded] wakati wa malipo kupitia BTCPay ([jinsi ya kulipa](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- Tuma kutoka kwenye **anwani ya faragha.** Kutuma kutoka kwenye anwani ya uwazi [transparent] bado kunaweza kufanya kazi, lakini anwani na kiasi vitawekwa hadharani kwenye blockchain. Wakati mwongozo wa Nym ulipoandikwa, anwani zilizounganishwa hazikuungwa mkono.
- Tuma kiasi halisi kilichoonyeshwa, kisha subiri uthibitisho mmoja, ambao kwa kawaida huchukua dakika chache. Usajili wako utaongezewa salio na utaweza kuunda msimbo wako wa ufikiaji.
- Mtu yeyote anaweza kuendesha node na kupata zawadi, jambo linaloufanya mtandao uwe uliogatuliwa.

Ili kupitisha shughuli za pochi ya Zcash kupitia Nym, tazama [Kupitisha Shughuli za Pochi Zcash Kupitia Mixnet ya Nym](/guides/nym-mixnet-wallet-setup). Kwa maelekezo ya kusanidi, tazama [Nym VPN](/guides/nym-vpn).

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/) ilitangaza kuunga mkono malipo ya Zcash ya faragha mwaka 2018 ([tangazo](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). Hatukuweza kuthibitisha kama huduma hii bado inapatikana, kwa hivyo angalia ukurasa wake wa malipo.

## VPN za faragha [privacy] zisizokubali ZEC

Huduma hizi mara nyingi hupendekezwa kwa ajili ya faragha, lakini kurasa zake za malipo haziorodheshi Zcash.

| Huduma | Inachokubali |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning na pesa taslimu. Akaunti ni nambari nasibu, bila taarifa zozote za kibinafsi. |
| [NordVPN](https://nordvpn.com/) | Sarafu za kidijitali kupitia CoinGate: Bitcoin, Ethereum, Litecoin, sarafu thabiti na Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin kupitia BitPay. |

Ukitumia mojawapo ya huduma hizi, unaweza kununua kwanza sarafu wanayokubali kwa kutumia ZEC kupitia huduma ya kubadilisha [swap]. Tazama [Mabadilishano ya Kati](/using-zcash/centralized-swaps), na kumbuka kuwa kufanya hivyo kunaweza kuunganisha malipo na wewe.
