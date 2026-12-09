<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU6.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# NU6

NU6 ilianza kutumika kwenye mainnet ya Zcash katika block 2,726,400 (Novemba 23, 2024 UTC).

> **Rekodi ya kihistoria.** Ukurasa huu unaeleza NU6 jinsi ilivyokuwa ilipoanza kutumika Novemba 23, 2024. Maboresho ya mtandao yaliyofuata huenda yalibadilisha kanuni hizi. Ili kuona hali ya sasa, angalia [Maboresho ya Mtandao](/start-here/network-upgrades).

NU6 ni Zcash [uboreshaji wa mtandao](../start-here/network-upgrades), uliowekwa na [ZIP 253](https://zips.z.cash/zip-0253), na ulianza kutumika kwenye mtandao mkuu mnamo Novemba 2024 katika block ya 2,726,400. Ni uboreshaji wa kifedha na [ufadhili wa maendeleo](../start-here/development-fund): uliendeleza mgao wa ruzuku ya block kwa ajili ya maendeleo baada ya kupunguzwa kwa nusu kwa Novemba 2024, ukaanzisha akiba ndani ya itifaki kwa matumizi ya baadaye yatakayoamuliwa na jamii, na kukaza masharti ya jinsi ZEC mpya inavyohesabiwa. NU6 uliungwa mkono na Electric Coin Company na Zcash Foundation.

## Muhtasari

| | |
|---|---|
| **Ilianza kutumika** | Block 2,726,400 ya mainnet, Novemba 23, 2024 (UTC) |
| **Ilitekelezwa na** | [ZIP 253](https://zips.z.cash/zip-0253) |
| **Kitambulisho cha tawi la makubaliano** | c8e71055 |
| **Ufadhili wa maendeleo** | 20% ya ruzuku ya block, ikigawanywa kuwa 8% kwa Zcash Community Grants na 12% kwa Hifadhi ya Fedha Zilizocheleweshwa ya Mfuko wa Maendeleo ([ZIP 1015](https://zips.z.cash/zip-1015), [ZIP 2001](https://zips.z.cash/zip-2001)) |
| **Uhasibu wa ugavi** | Coinbase lazima isawazishwe kikamilifu, ili ZEC zisiangamizwe kwa kudai kiasi kidogo kuliko kinachostahili ([ZIP 236](https://zips.z.cash/zip-0236)) |
| **Viliidhinishwa na** | Electric Coin Company na Zcash Foundation |
| **Modeli iliyochukua nafasi yake** | Modeli ya NU6.1 (ZIP 1016), mnamo Novemba 24, 2025 |

## Kwa nini ni muhimu

Zcash's [Mfuko wa Maendeleo](../zcash-tech/canopy) ulipangwa kumalizika karibu na kupunguzwa kwa nusu kwa Novemba 2024, kwa mara ya pili katika historia yake. NU6 iliendeleza ufadhili huo, lakini badala ya kukabidhi kila sarafu kwa wapokeaji maalum, ilihifadhi sehemu ndani ya itifaki ili jamii iamue baadaye itumieje. Pia ilifunga pengo lisiloonekana katika uhasibu, ili sasa kiasi cha jumla cha ZEC kitakachowahi kuwepo kiweze kutabiriwa kwa usahihi.

## Mfano wa kulinganisha

Fikiria NU6 kama familia ambayo imekuwa ikiwalipa wajenzi wake posho ya kudumu, na inajua kuwa siku ya mwisho ya malipo imepangwa. Badala ya kusitisha malipo, NU6 inagawanya posho hiyo: sehemu inaendelea kwenda kwa kamati ya ruzuku ya jamii, na sehemu inawekwa kwenye sefu ya familia ambayo bado haijatangazwa itafunguliwa kwa utaratibu gani. Sefu hiyo inahifadhi fedha hadi familia ikubaliane baadaye kuhusu kanuni za kuifungua — makubaliano hayo ndiyo NU6.1.


## Mabadiliko yaliyofanywa na NU6

NU6 iliendelea kuelekeza 20% ya ruzuku ya block kwenye ufadhili wa maendeleo baada ya kupunguzwa kwa nusu kwa Novemba 2024, chini ya kanuni iliyoainishwa katika [ZIP 1015](https://zips.z.cash/zip-1015). Iligawanya 20% hiyo kwa njia mbili.

1. 8% ya ruzuku ya block huenda kwa Zcash Community Grants (ZCG), ambayo hufadhili kazi zinazofanywa na kwa ajili ya jamii.
2. 12% huwekwa katika hifadhi mpya ya ndani ya itifaki, kwa matumizi yatakayoamuliwa na jamii baadaye.

Sehemu iliyobaki ya ruzuku ya block, pamoja na ada za miamala [transaction fees], huenda kwa wachimbaji wanaolinda mtandao. NU6 pia ilisasisha kanuni zilizokuwepo za mikondo ya ufadhili na mfuko wa maendeleo (ZIP 207 na ZIP 214) ili ziendane na muundo huu mpya.

![NU6 development-fund split: 20 percent of the block subsidy goes to development, with 8 percent to Zcash Community Grants and 12 percent into the Deferred Dev Fund Lockbox](/content-images/nu6-dev-fund-split-08bc73e317.webp)

## Hifadhi ya fedha zilizocheleweshwa

Sehemu ya 12% ndiyo wazo jipya katika NU6. Badala ya kulipwa kwenye anwani ya mpokeaji, thamani hiyo huwekwa moja kwa moja kwenye bwawa [pool] la ndani ya itifaki linaloitwa Hifadhi ya Fedha Zilizocheleweshwa ya Mfuko wa Maendeleo, lililoainishwa katika [ZIP 2001](https://zips.z.cash/zip-2001).

1. Hifadhi hiyo ni aina mpya ya mkondo wa ufadhili (DEFERRED_POOL), ambapo thamani ya zawadi ya block huingia kwenye itifaki yenyewe, wala si kwa mtu au shirika.
2. Mtandao hulifuatilia kama salio lake lenyewe la bwawa la thamani ya mnyororo, kwa namna ileile unavyofuatilia salio la mabwawa ya faragha [shielded pools].
3. NU6 iliunda hifadhi hiyo kimakusudi lakini ikaacha wazi swali gumu: Ni nani anayedhibiti fedha hizo, na zitatolewaje?

Swali hilo lilijibiwa baadaye na [NU6.1](../zcash-tech/nu6-1), ambayo iliweka utawala: iliendeleza mkondo wa 8% ya ruzuku ya block kwenda kwa Zcash Community Grants na kuelekeza mkondo wa 12% kwenye mfuko unaodhibitiwa na wamiliki wa sarafu, ulioanzishwa kwa fedha kutoka kwenye hifadhi hiyo.

## Kusawazisha hesabu

NU6 pia ilifunga pengo la uhasibu kuhusu jinsi ZEC mpya inavyoundwa, kama ilivyoainishwa katika [ZIP 236](https://zips.z.cash/zip-0236). Miamala ya Coinbase ni miamala maalum inayolipa ZEC mpya na ada za kila block.

1. Kabla ya NU6, muamala wa coinbase ulihitajika tu usidai zaidi ya kiasi kilichostahili. Mchimbaji angeweza kudai chini ya ruzuku kamili, na hivyo kuangamiza ZEC kimyakimya.
2. Baada ya NU6, muamala wa coinbase lazima usawazishwe kikamilifu: thamani ya jumla ya matokeo lazima ilingane na ruzuku ya mchimbaji pamoja na ada, bila kuzidi wala kupungua.
3. Kwa kuwa wachimbaji hawawezi tena kudai chini ya kiasi wanachostahili na kuangamiza ZEC kwa bahati mbaya, sasa kiasi cha jumla cha ZEC kitakachowahi kuwepo kinaweza kutabiriwa kwa usahihi.

![Coinbase balancing before and after NU6: before, coinbase could under-claim and burn ZEC so supply was not exactly predictable. After, coinbase must balance exactly so issuance is exactly predictable](/content-images/nu6-coinbase-balance-0fa2394799.webp)

## Jinsi ufadhili ulivyobadilika

NU6 ni sura moja katika historia ndefu ya jinsi Zcash inavyojifadhili.

1. Canopy (2020) ilimaliza zawadi ya waanzilishi ya awali na kuunda [mfuko wa maendeleo](../start-here/development-fund).
2. NU6 (Novemba 2024) ilirekebisha muundo huo wa ufadhili baada ya kupunguzwa kwa nusu kwa mara ya pili na kuanzisha Hifadhi ya Fedha Zilizocheleweshwa ya Mfuko wa Maendeleo, na hivyo kuhifadhi sehemu ya utoaji kwa ajili ya ruzuku zitakazoamuliwa na jamii baadaye.
3. NU6.1 (2025) ilijibu swali ambalo NU6 iliacha wazi, yaani ni nani anayedhibiti fedha zilizohifadhiwa, kwa kuendeleza 8% ya ruzuku ya block kwenda kwa Zcash Community Grants na kuelekeza 12% kwenye mfuko unaodhibitiwa na wamiliki wa sarafu, ulioanzishwa kwa fedha kutoka kwenye hifadhi hiyo.

![How Zcash funding evolved: Canopy created the development fund, NU6 set up the lockbox, and NU6.1 set the rules for who controls it](/content-images/nu6-funding-timeline-2427db58c0.webp)

## Makosa ya kawaida

- **Kudhani kuwa NU6 ilibadilisha sera ya fedha.** Ratiba ya utoaji na muda wa kupunguzwa kwa nusu havikubadilishwa; NU6 ilibadilisha wapokeaji wa sehemu ya ruzuku, si kiasi cha ZEC mpya kinachotolewa.
- **Kuchanganya hifadhi hiyo na pochi ya taasisi.** Hifadhi ya Fedha Zilizocheleweshwa ya Mfuko wa Maendeleo ni bwawa la thamani ya mnyororo linalofuatiliwa kwa makubaliano, wala si anwani ambayo mtu yeyote anaweza kutoa fedha kutoka humo.
- **Kudhani kuwa NU6.1 na NU6 ni uboreshaji uleule.** NU6 iliunda akiba; NU6.1 iliamua nani anayeidhibiti — 8% kwa ZCG na 12% kwa mfuko unaodhibitiwa na wamiliki wa sarafu.
- **Kuamini kuwa kanuni ya salio kamili (ZIP 236) inabadilisha sarafu za watumiaji.** Inadhibiti miamala ya coinbase — malipo ya utoaji kwa kila block — wala si salio lililopo au miamala ya kawaida.
- **Kuchukulia sehemu ya 20% ya maendeleo kana kwamba ni mpya.** Ufadhili wa maendeleo wa 20% ulikuwepo tangu Canopy; NU6 uliuendeleza baada ya kupunguzwa kwa nusu na kuugawa kuwa 8% ZCG / 12% kwenye hifadhi.


## Hali ya ufadhili leo

Mgawanyo wa NU6 ulibadilishwa na modeli ya [NU6.1](/zcash-tech/nu6-1) ([ZIP 1016](https://zips.z.cash/zip-1016)): 8% ya ruzuku ya block huenda kwa Zcash Community Grants na 12% huenda kwenye mfuko unaodhibitiwa na wamiliki wa sarafu, ulioanzishwa kwa fedha kutoka kwenye hifadhi hiyo. Kwa mujibu wa ukurasa wa NU6.1, kanuni hizo zitaendelea kutumika hadi kupunguzwa kwa nusu kwa mara ya tatu kwa Zcash.

Modeli hiyo bado inajadiliwa. Mnamo Oktoba 2026, rasimu ya ZIP ilipendekeza kuelekeza mkondo wa 8% wa Zcash Community Grants kwenye Mfumo wa Uendelevu wa Mtandao (ZIP 237). Kufikia Oktoba 27, 2026, pendekezo hilo lilikuwa linajadiliwa na hakuna uamuzi uliokuwa umefanywa ([Unchained](https://unchainedcrypto.com/zcash-developers-split-over-where-grants-programs-8-block-share-should-go/)).

## Istilahi

| Istilahi | Maana kwa lugha rahisi |
|---|---|
| Ruzuku ya block | ZEC mpya inayoundwa kwa kila block inayochimbwa |
| Muamala wa Coinbase | Muamala maalum unaolipa ruzuku na ada za block |
| Hifadhi ya Fedha Zilizocheleweshwa ya Mfuko wa Maendeleo | Akiba ya ndani ya itifaki inayohifadhi sehemu ya utoaji kwa matumizi yatakayoamuliwa na jamii baadaye |
| Zcash Community Grants (ZCG) | Kamati inayofadhili kazi zinazofanywa na kwa ajili ya jamii ya Zcash |
| Kitambulisho cha tawi la makubaliano | Kitambulisho kinachotumiwa na node kutambua kanuni za uboreshaji ambazo block inafuata |
| Uboreshaji wa mtandao (NU) | Mabadiliko yaliyoratibiwa ya kanuni za makubaliano za Zcash, yanayoanza kutumika katika urefu maalum wa block |

## Maswali ya kawaida

<FaqItem q="Does NU6 change my ZEC or my privacy?">

Hapana. NU6 inahusu jinsi maendeleo yanavyofadhiliwa na jinsi utoaji unavyohesabiwa, wala haihusu miamala yako au faragha yako. Fedha zako na miamala yako ya faragha haiathiriwi.

</FaqItem>

<FaqItem q="Where does the funding come from?">

Ufadhili unatokana na ruzuku ya block, yaani ZEC mpya inayotolewa kadiri block zinavyochimbwa. Sehemu ya 20% inaelekezwa kwenye maendeleo badala ya yote kwenda kwa wachimbaji.

</FaqItem>

<FaqItem q="What is the lockbox for?">

Huhifadhi sehemu ya utoaji ndani ya itifaki ili jamii iweze kuamua baadaye jinsi ya kuitumia. NU6 iliweka akiba hiyo, na NU6.1 ikaweka kanuni za nani anayeidhibiti.

</FaqItem>

<FaqItem q="Does the exact-balance rule change my coins?">

Hapana. Inahitaji tu muamala wa coinbase wa kila block ulipwe kiasi kamili kinachostahili. Inaathiri uhasibu wa utoaji mpya, wala haiathiri salio lililopo.

</FaqItem>

<FaqItem q="What technically defines NU6?">

NU6 inatekelezwa na ZIP 253, ambayo inaweka block 2,726,400 kuwa mahali pa kuanza kutumika kwenye mainnet na kubainisha kitambulisho chake cha tawi la makubaliano. Mabadiliko yenyewe ya makubaliano yanatokana na ZIP 236, ZIP 1015, na ZIP 2001, huku ZIP 207 na ZIP 214 zikisasishwa ili ziendane na mabadiliko hayo.

</FaqItem>

<FaqItem q="How is NU6 different from NU6.1?">

NU6 ilirekebisha muundo wa ufadhili na kuunda hifadhi hiyo. NU6.1 iliamua nani anayedhibiti fedha za hifadhi na jinsi sehemu iliyohifadhiwa inavyogawanywa.

</FaqItem>

## Jipime uelewa wako

**NU6 ilianzisha Hifadhi ya Fedha Zilizocheleweshwa ya Mfuko wa Maendeleo lakini haikusema nani anayeidhibiti. Kwa nini uboreshaji uunde akiba na kuacha kimakusudi utawala wake uamuliwe baadaye?**

Kuunda akiba hiyo kulihakikisha kuwa sehemu ya utoaji itahifadhiwa ndani ya itifaki badala ya kulipwa kwa wapokeaji maalum. Kuamua nani anayedhibiti fedha hizo na jinsi zitakavyotolewa ni suala gumu zaidi la utawala. NU6 iliacha suala hilo wazi kimakusudi, na NU6.1 ikalijibu: 8% ya ruzuku ya block inaendelea kwenda kwa Zcash Community Grants, na 12% huenda kwenye mfuko unaodhibitiwa na wamiliki wa sarafu, ulioanzishwa kwa fedha kutoka kwenye hifadhi hiyo.

## Rasilimali

- [ZIP 253: Utekelezaji wa NU6 Uboreshaji wa Mtandao](https://zips.z.cash/zip-0253)
- [ZIP 236: Block zinapaswa kusawazishwa kikamilifu](https://zips.z.cash/zip-0236)
- [ZIP 1015: Ugawaji wa Ruzuku ya Block kwa Ufadhili wa Maendeleo Usio wa Moja kwa Moja](https://zips.z.cash/zip-1015)
- [ZIP 2001: Mikondo ya Ufadhili wa Hifadhi](https://zips.z.cash/zip-2001)
- [Uboreshaji wa Mtandao 6 (NU6)](https://z.cash/upgrade/nu6/)

## Tazama pia

- [Zcash Maboresho ya Mtandao](../start-here/network-upgrades)
- [Mfuko wa Maendeleo](../start-here/development-fund)
- [Zcash Sera ya Fedha](../start-here/zcash-monetary-policy)
- [NU6.1](../zcash-tech/nu6-1)
- [NU6.2](../zcash-tech/nu6-2)
- [ZEC ni nini na Zcash](../start-here/what-is-zec-and-zcash)

## Kurasa Zinazohusiana

| Ukurasa | Sababu ya uhusiano |
|---|---|
| [Canopy](./Canopy.md) | Iliunda mfuko wa maendeleo ambao NU6 iliurekebisha |
| [NU6.1](./NU6_1.md) | Iliamua nani anayedhibiti fedha za hifadhi |
| [NU6.2](./NU6_2.md) | Uboreshaji wa Orchard wa dharura wa marekebisho katika mfululizo huohuo |
| [Mfuko wa Maendeleo](../start-here/development-fund) | Historia ya ufadhili inayohusiana na sehemu ya 20% |

---

Mfululizo: [Faharasa ya Maboresho ya Mtandao](../start-here/network-upgrades) · Iliyotangulia: [NU5](../zcash-tech/nu5) · Inayofuata: [NU6.1](../zcash-tech/nu6-1)
