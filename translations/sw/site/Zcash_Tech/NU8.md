<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# NU8, Kwa Maelezo Rahisi

*Makufuli mapya ya nyumba ya Zcash*

<<<<<<< HEAD
> **Hali kufikia Desemba 19, 2026:** NU8 iliwashwa kwenye Mainnet katika block **3,685,000** tarehe 17 Desemba 2026 saa 03:33 UTC (jioni ya tarehe 16 Desemba katika maeneo ya saa ya Marekani). [ZIP 280](https://zips.z.cash/zip-0280) iliweka urefu huu tarehe 13 Desemba 2026; bado ina hali ya Rasimu. NU8 iliwashwa kwenye Testnet katika block 4,726,000.
=======
> **Hali kufikia Desemba 19, 2026:** NU8 iliwezeshwa kwenye mtandao mkuu (Mainnet) katika block **3,685,000** mnamo Desemba 17, 2026 saa 03:33 UTC (jioni ya Desemba 16 katika maeneo ya saa ya Marekani). [ZIP 280](https://zips.z.cash/zip-0280) iliweka urefu huu mnamo Desemba 13, 2026; bado ina hali ya Rasimu. NU8 iliwezeshwa kwenye mtandao wa majaribio (Testnet) katika block 4,726,000.
>>>>>>> i18n/sync-4defef01-win6-shard1

## Kwa kifupi

- NU8 ni uboreshaji wa hivi karibuni wa mtandao wa Zcash [](/start-here/network-upgrades). Kazi yake ni kuitayarisha Zcash kwa kompyuta za quantum.
- ZEC ya uwazi inapata aina mpya ya anwani. Sarafu zinazotumwa huko zinaweza kutumika tu kwa **Bonsai**, sahihi inayojengwa kwa kutumia hash functions.
- Bwawa la **Sapling** linakuwa la kutoa pekee. Bado unaweza kutumia na kuhamisha sarafu za Sapling, lakini sarafu mpya haziwezi tena kuingia.
- Miamala inapata muundo mpya, **v7**. Miundo ya zamani itaendelea kufanya kazi.
<<<<<<< HEAD
- Blocks zitabaki kuwa za sekunde 25. NU8 iliwashwa kwenye Mainnet katika block 3,685,000 tarehe 17 Desemba 2026.
=======
- Blocks zitabaki kuwa za sekunde 25. NU8 iliwezeshwa kwenye Mainnet katika block 3,685,000 tarehe 17 Desemba 2026.
>>>>>>> i18n/sync-4defef01-win6-shard1

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Hili linawahusu nani

- Wanaoanza ambao wameona “NU8” au “Zcash salama dhidi ya quantum” kwenye habari na wanataka maelezo mafupi
- Yeyote anayehifadhi ZEC kwenye anwani ya uwazi, anwani ya Sapling au hardware wallet
- Waandishi na wasimamizi wanaohitaji ukurasa mmoja wa kushiriki

<br/>

## Nyumba ya Zcash

Fikiria Zcash kama nyumba yenye milango mitatu.

<<<<<<< HEAD
- **Duka lenye mbele ya kioo** ni upande wa uwazi. Anwani za uwazi `t` hufanya kazi kama za Bitcoin, na kila mtu anaweza kuona kilichomo. Makadirio ya vyombo vya habari yanahesabu takriban milioni 7.45 za ZEC ambazo funguo zake za umma tayari zimefichuliwa ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
=======
- **Duka lenye mbele ya kioo** ni upande wa uwazi. Anwani za uwazi za `t` hufanya kazi kama za Bitcoin, na kila mtu anaweza kuona kilichomo. Makadirio ya vyombo vya habari yanahesabu takriban milioni 7.45 za ZEC ambazo funguo zake za umma tayari zimefichuliwa ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
>>>>>>> i18n/sync-4defef01-win6-shard1
- **Mlango wa pembeni** ni [Sapling](/zcash-tech/sapling), bwawa la zamani la faragha.
- **Sefu** ni [Ironwood](/zcash-tech/ironwood), bwawa jipya la faragha. Madokezo yake yanaweza kuhamishiwa kwenye itifaki ya baadaye ya baada ya quantum.

Siku moja, kompyuta kubwa ya quantum inaweza kufungua makufuli ya zamani kwa sababu yanategemea hisabati ya mikunjo ya duaradufu. Mashine kama hiyo haipo leo. Zcash wasanidi programu wanapendelea kubadilisha makufuli mapema, wakati hakuna anayejitahidi kufungua mlango.

<br/>

## NU8 inabadilisha nini

### Kufuli jipya la duka lenye mbele ya kioo

Leo, sarafu ya uwazi hutumika kwa sahihi ya ECDSA. Kompyuta ya quantum inaweza kuighushi. NU8 inaongeza aina mpya ya anwani ambayo sarafu zake hutumika kwa **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai hujengwa kwa kutumia hash functions pekee, na watafiti hawajui shambulio lolote la haraka la quantum dhidi ya hash nzuri. Hardware wallet hutoa sahihi kwa kutumia mfumo huu ndani ya sekunde chache. Sheria za kuujumuisha kwenye Zcash zimo katika [ZIP 273](https://zips.z.cash/zip-0273).

Sarafu za zamani za uwazi zitaendelea kufanya kazi na kutumika kama zinavyotumika leo. Ni sarafu zinazotumwa kwenye aina mpya ya anwani pekee ndizo zitapata ulinzi mpya, kwa hiyo watu watahitaji kuhamisha sarafu zao mara pochi zitakapounga mkono mfumo huu.

Muundo wa Bonsai bado unakaguliwa na bado haujafanyiwa ukaguzi huru wa usalama.

### Sapling linakuwa la kutoa pekee

Baada ya NU8, hakuna kitu kipya kitakachoweza kuingia kwenye bwawa la Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Bado unaweza kutumia sarafu za Sapling, kuzituma kati ya anwani za Sapling na kuzihamisha kwenda Ironwood au mahali pengine. Wachimbaji hawataweza tena kupokea zawadi za block katika Sapling.

Sababu ni kwamba madokezo ya Sapling hayawezi kurejeshwa baada ya kuvunjwa kwa usalama wa quantum. Kufunga njia ya kuingilia kunazuia bwawa kukua na huwawezesha wasanidi programu kuzingatia Ironwood. Zcash imewahi kufanya hivi. Sprout lilifungwa kwa sarafu mpya katika Canopy, na Orchard katika NU6.3.

Sarafu zako za Sapling hazitagandishwa.

### Muundo mpya wa muamala, v7

Muamala ni kama sanduku la usafirishaji lenye sehemu mbalimbali. Muundo wa v7 ([ZIP 248](https://zips.z.cash/zip-0248)) unakuja na orodha iliyokubaliwa ya sehemu, na wasanidi programu wanaweza kuongeza nyingine baadaye bila kubuni upya sanduku. Miundo ya v5 na v6 itaendelea kuwa halali, na nodes zitakubali yote matatu.

### Mambo mengine madogo

- ZIP 280 pia inaorodhesha sheria za kuondoa Mfumo wa Uendelevu wa Mtandao ([ZIP 233](https://zips.z.cash/zip-0233)), ada zilizoainishwa wazi ([ZIP 2002](https://zips.z.cash/zip-2002)) na mabadiliko ya ufadhili ([ZIP 1018](https://zips.z.cash/zip-1018)) yanayounda kisanduku kipya cha kufuli kwa hazina ya baadaye ya maendeleo na utetezi wa kisheria, na kuhamisha ZEC 50,000 za fedha za Zcash Community Grants kwenda kwenye Mfumo wa Uendelevu wa Mtandao.
- Wasanidi programu hutambua uboreshaji kwa kutumia kitambulisho cha tawi la makubaliano, `0x42E13092`.

<br/>

## Mambo ambayo NU8 haifanyi

- Haifanyi mabwawa ya faragha kuwa salama kikamilifu dhidi ya quantum. Bwawa hilo litakuja katika hatua ya baadaye, na NU8 huandaa msingi wake.
- Huweka blocks katika muda wa sekunde 25, kasi iliyowekwa na [NU7](/zcash-tech/nu7) mnamo Novemba 6, 2026. Wazo la blocks za sekunde 20 limeachwa.

<br/>

## Unachohitaji kufanya

### Ikiwa unamiliki ZEC

<<<<<<< HEAD
Kwa sasa, hakuna unachohitaji kufanya. Pochi yako ikitoa sasisho lenye usaidizi wa NU8:
=======
Kwa sasa, hakuna unachohitaji kufanya. Pochi yako itakapotoa sasisho lenye usaidizi wa NU8:
>>>>>>> i18n/sync-4defef01-win6-shard1

1. Sasisha pochi yako.
2. Hamisha sarafu za uwazi kwenye anwani yako mpya ya baada ya quantum.
3. Hamisha sarafu za Sapling kwenda Ironwood kwa kutumia kifaa cha uhamishaji kinachotolewa na pochi yako.

Sarafu za zamani zitaendelea kutumika, kwa hiyo hakuna haja ya kuharakisha.

### Ikiwa unatengeneza pochi

<<<<<<< HEAD
NU8 inatumika kwenye Mainnet, kwa hiyo kitambulisho cha tawi na urefu wa uanzishaji vimewekwa. Ongeza uwezo wa kupokea kwenye anwani mpya, salio, kutoa sahihi, Ledger na programu dhibiti ya Keystone, vifaa vya uhamishaji na ulinzi dhidi ya kutumia tena funguo za matumizi ya mara moja.

### Ikiwa unaendesha node

NU8 imekuwa hai tangu block 3,685,000. Matoleo ya node yasiyo na usaidizi wa Mainnet wa NU8 yaliacha kutolewa kabla ya urefu huo wa block na yamekatishwa kutoka kwenye mtandao, kwa hivyo boresha ikiwa bado hujafanya hivyo.

- **Zebra**: Inapendekezwa [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (au 8.0.0). Zote zinafuata NU8. Zinaungwa mkono hadi block 3,777,123 (takriban 12 Januari 2027).
- **Zakura**: Inapendekezwa [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (au 1.10.1 / 1.10.0). Zote zinaunga mkono Mainnet NU8. Kipindi cha usaidizi kinaisha karibu na block 3,728,739 (mwishoni mwa Desemba 2026).
- **lightwalletd**: Boresha hadi [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). Toleo la v0.6.3 na matoleo ya awali hayawezi kuchanganua miamala ya V7 na huacha kusawazisha kwenye block 3,685,000.

### Ikiwa unaendesha soko la kubadilishana sarafu au bwawa la uchimbaji

Zawadi za block haziwezi tena kulipwa kwa Sapling, na kuweka sarafu mpya kwenye bwawa Sapling kwa faragha hakufanyi kazi tena. Panga kutumia Ironwood au anwani za malipo za uwazi, na utumie aina mpya ya anwani.
=======
NU8 inatumika kwenye Mainnet, kwa hivyo kitambulisho cha tawi na urefu wa uanzishaji vimewekwa. Ongeza usaidizi wa kupokea kwenye anwani (addresses) mpya, salio, kutoa sahihi (signing), Ledger na programu dhibiti ya Keystone, vifaa (tools) vya uhamishaji na ulinzi dhidi ya kutumia tena funguo za matumizi ya mara moja.

### Ikiwa unaendesha node

NU8 imekuwa ikitumika tangu block 3,685,000. Matoleo ya node yasiyoauni NU8 Mainnet yalisimama kabla ya kufikia urefu huo wa mnyororo na yamekatiliwa mbali na mtandao, kwa hivyo fanya uboreshaji ikiwa bado hujafanya hivyo.

- **Zebra**: Pendelea [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (au 8.0.0). Zote mbili zinafuata NU8. Zinatumika hadi block 3,777,123 (takriban 12 Januari 2027).
- **Zakura**: Pendelea [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (au 1.10.1 / 1.10.0). Zote zinatumia mtandao mkuu (Mainnet) wa NU8. Kipindi cha usaidizi kinaisha karibu na block 3,728,739 (mwishoni mwa Desemba 2026).
- **lightwalletd**: Boresha hadi [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). Toleo la v0.6.3 na matoleo ya awali hayawezi kuchanganua miamala (transactions) ya V7 na yanaacha kusawazisha katika block 3,685,000.

### Ikiwa unaendesha soko la kubadilishana sarafu au bwawa la uchimbaji

Zawadi za block haziwezi tena kulipwa kwa Sapling, na kuweka sarafu mpya katika faragha kwenye Sapling hakuwezekani tena. Panga kutumia anwani za malipo za Ironwood au za uwazi (transparent), pamoja na aina mpya ya anwani (address).
>>>>>>> i18n/sync-4defef01-win6-shard1

<br/>

## Kura ya wamiliki wa sarafu

Kura huru ya wamiliki wa sarafu iliendeshwa kuanzia Desemba 5 hadi saa 8 asubuhi EST mnamo Desemba 8, 2026 ([tangazo](https://x.com/ZakuraZcash/status/2129364079995478024) lilitolewa na Zakura). Iliuliza maswali matatu: sahihi zinazotegemea hash kwa miamala ya uwazi, kusitisha kwa muda kwa Ironwood iwapo udhaifu utathibitishwa, na kuzima amana zinazoingia kwenye Sapling. Takriban milioni 1.63 za ZEC zilishiriki, na kila jibu lilipata zaidi ya 99.5% ya kura za “ndiyo” ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Kura hii si ya lazima. ZODL iliunga mkono malengo ya hatua zote tatu lakini haikuidhinisha kura yenyewe, na inabainisha kuwa amana za Sapling tayari zimejumuishwa katika upeo wa rasimu ya NU8 (msimamo wa [ZODL kwenye Jukwaa la Jumuiya la Zcash](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Wasanidi programu huratibu uboreshaji kupitia ZIPs. Kusitishwa kwa Ironwood kulikuwa swali la kura tu kwa ajili ya dharura, na NU8 haina swichi ya aina hiyo. Tazama [Kupiga Kura kwa Wamiliki wa Sarafu za Faragha](/zcash-tech/shielded-coinholder-voting).

<br/>

## Makosa ya kawaida

- **“NU8 hufanya Zcash yote kuwa salama dhidi ya quantum.”** Inahusu upande wa uwazi na inaanza kufunga Sapling. Bwawa la faragha lililo salama kikamilifu dhidi ya quantum ni hatua ya baadaye.
- **“Anwani yangu ya zamani ya t inakuwa salama yenyewe.”** Sarafu zinazohamishiwa kwenye anwani mpya ya baada ya quantum pekee ndizo hupata ulinzi.
- **“Sarafu zangu za Sapling zitagandishwa.”** Kutumia na kuhamisha sarafu kutaendelea kufanya kazi baada ya NU8.
- **“Kura iliamua NU8.”** Kura haikuwa ya lazima. ZIPs na wasanidi programu ndio huweka uboreshaji.
- **“Bonsai ni ZIP 248.”** Bonsai ni ZIP 274. ZIP 248 ni muundo wa muamala.
- **“Blocks zitaongezeka kasi tena.”** Blocks zitabaki kuwa za sekunde 25.

<br/>

## Kamusi ya istilahi

| Neno | Maana kwa lugha rahisi |
|---|---|
<<<<<<< HEAD
| NU8 | Uboreshaji wa hivi karibuni wa mtandao wa Zcash (ulioamilishwa kwenye Mainnet katika block 3,685,000), uliofafanuliwa katika ZIP 280 |
| Post-quantum | Iliyoundwa ili kuzuia mashambulizi ya kompyuta kubwa ya quantum |
| Bonsai | Mpango wa sahihi ulioundwa kwa kutumia vitendaji vya hash, kwa sarafu za uwazi (ZIP 274) |
| Transparent address | Anwani ya umma, inayoanza na `t`, inayofanya kazi kama anwani ya Bitcoin |
| Sapling | Bwawa la zamani la faragha, linalobadilika na kuwa la kutoa pekee |
| Ironwood | Bwawa jipya la faragha, mahali pa ZEC za faragha |
| v7 transaction | Muundo mpya wa muamala kutoka ZIP 248 |
| Consensus branch ID | Nambari inayotambulisha seti ya kanuni za mtandao |
=======
| NU8 | Uboreshaji wa hivi karibuni wa mtandao (network upgrade) wa Zcash (uliowashwa kwenye mtandao mkuu katika block 3,685,000), uliofafanuliwa katika ZIP 280 |
| Post-quantum | Iliyoundwa kustahimili mashambulizi yanayofanywa na kompyuta kubwa ya quantum |
| Bonsai | Mpango wa sahihi (signature) unaotokana na fomula za hashi, kwa sarafu za uwazi (transparent) (ZIP 274) |
| Transparent address | Anwani ya umma inayoanza na `t` na kufanya kazi kama anwani ya Bitcoin |
| Sapling | Bwawa la zamani la faragha (shielded pool), ambalo linabadilishwa ili kuruhusu utoaji pekee |
| Ironwood | Bwawa jipya zaidi la faragha, mahali pa ZEC za faragha |
| v7 transaction | Muundo mpya wa muamala kutoka ZIP 248 |
| Consensus branch ID | Nambari inayotambulisha seti ya sheria za mtandao |
>>>>>>> i18n/sync-4defef01-win6-shard1

<br/>

## Nyenzo

- [ZIP 280: Utekelezaji wa Uboreshaji wa Mtandao wa NU8](https://zips.z.cash/zip-0280)
- [ZIP 273: Itifaki ya Uwazi ya Baada ya Quantum](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, Mpango wa Sahihi ya Uwazi ya Baada ya Quantum](https://zips.z.cash/zip-0274)
- [ZIP 219: Kuzima Uongezaji wa Thamani Mpya kwenye Bwawa la Thamani la Mnyororo wa Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248: Muundo wa Muamala Unaoweza Kupanuliwa](https://zips.z.cash/zip-0248)
- [Zcash Jukwaa la Jumuiya: Msimamo wa ZODL kuhusu Kura Huru ya Wamiliki wa Sarafu](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: Tangazo la kura ya wamiliki wa sarafu kwenye X (Desemba 5, 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Wamiliki wa Zcash waunga mkono maboresho ya baada ya quantum katika kura iliyokaribia kuwa ya kauli moja (Desemba 8, 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Wamiliki wa Zcash waunga mkono hatua tatu za usalama wa quantum](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Wasanidi programu wa Zcash wazindua Bonsai (Desemba 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Kurasa zinazohusiana

- [NU7](/zcash-tech/nu7)
- [Bonsai, Kwa Maelezo Rahisi](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Je, Zcash ni ya Baada ya Quantum?](/zcash-tech/is-zcash-post-quantum)
- [Usalama wa Baada ya Quantum](/zcash-tech/post-quantum-security)
- [Kupiga Kura kwa Wamiliki wa Sarafu za Faragha](/zcash-tech/shielded-coinholder-voting)
- [Zcash Maboresho ya Mtandao](/start-here/network-upgrades)

_Imeandikwa na [Olly Okeev](https://x.com/OllyOkeev) kwa ajili ya ZecHub._
