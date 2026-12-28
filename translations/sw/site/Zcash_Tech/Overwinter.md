<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Overwinter.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Overwinter

> Overwinter ilianza kutumika kwenye mainnet ya Zcash katika block 347,500 (Juni 26, 2018 UTC).

## Kwa ufupi

* Overwinter ulikuwa uboreshaji wa kwanza wa mtandao [network upgrade] wa Zcash, ulioamilishwa katika block 347,500 tarehe 26 Juni 2018 (UTC).
* Haukuongeza vipengele vya faragha [shielded features]. Jukumu lake lilikuwa kufanya kila uboreshaji wa baadaye uwe salama kutolewa.
* Utaratibu wa Maboresho ya Mtandao (ZIP 200) huipa kila uboreshaji kitambulisho cha tawi cha makubaliano [consensus branch ID] na urefu wa uanzishaji [activation height].
* Ulinzi wa kurudia muamala pande mbili (ZIP 143) hufunga kila sahihi [signature] kwenye tawi moja, hivyo muamala [transaction] hauwezi kutumika tena kwenye tawi lingine.
* Kuisha kwa muda wa muamala (ZIP 203) huondoa muamala kutoka kwenye mempool ikiwa haujachimbwa kufikia urefu uliowekwa.

## Ufafanuzi wa Msingi

Utakachojifunza: jinsi Zcash ilivyojifunza kubadilisha kanuni zake yenyewe kwa usalama, na kwa nini msingi huo uliwezesha kila uboreshaji uliofuata, kuanzia na Sapling.

Overwinter ni Zcash [uboreshaji wa mtandao](../start-here/network-upgrades), wa kwanza baada ya mtandao kuzinduliwa. Umefafanuliwa katika Mapendekezo kadhaa ya Maboresho ya Zcash: [ZIP 200](https://zips.z.cash/zip-0200), [ZIP 201](https://zips.z.cash/zip-0201), [ZIP 202](https://zips.z.cash/zip-0202), [ZIP 203](https://zips.z.cash/zip-0203), na [ZIP 143](https://zips.z.cash/zip-0143). Overwinter haikuongeza vipengele vyovyote vipya vya faragha. Badala yake, iliimarisha itifaki ili maboresho ya baadaye yaweze kutolewa kwa usalama. Uboreshaji huu umeandikwa na [Electric Coin Company](../zcash-organizations/electric-coin-company) kwenye ukurasa rasmi wa uboreshaji wa Zcash.

Kwa nini hili ni muhimu. Kubadilisha kanuni za blockchain inayotumika ni hatari. Ukikosea, matoleo mawili ya mtandao yanaweza kutofautiana, au muamala [transaction] unaokusudiwa kwa mnyororo mmoja unaweza kunakiliwa kwenye mwingine. Kabla ya Overwinter, Zcash haikuwa na njia ya kawaida, salama dhidi ya urudiaji ya kuratibu mabadiliko ya kanuni. Overwinter ilirekebisha hilo. Iliipa Zcash mchakato rasmi wa maboresho ya mtandao [upgrades] na, muhimu vilevile, ulinzi wa kuzuia urudiaji wa pande mbili [two-way replay protection], ili muamala halali chini ya seti moja ya kanuni usiweze kurudiwa chini ya nyingine. Msingi huo ndio uliofanya iwezekane kuanzisha Sapling, pamoja na kila uboreshaji uliofuata, kwa utaratibu.

![Before and after Overwinter: before, no standard upgrade path and no replay protection. After, a network upgrade mechanism with two-way replay protection and safe future upgrades](/content-images/overwinter-before-after-acf4f5d283.webp)

### Utaratibu wa uboreshaji

Overwinter ilianzisha Utaratibu wa Maboresho ya Mtandao [Network Upgrade Mechanism], uliofafanuliwa katika [ZIP 200](https://zips.z.cash/zip-0200). Kila uboreshaji sasa unafafanua mambo mawili: kitambulisho cha tawi la makubaliano [consensus branch ID] kinachotaja seti ya sasa ya kanuni, na kimo cha uanzishaji [activation height], block ambapo kanuni mpya zinaanza kutumika. Hili huwapa wote wanaoendesha programu ya Zcash muda wazi wa kusasisha kabla ya mabadiliko.

Overwinter yenyewe ilianza kutumika kwenye mainnet katika block 347,500.

[ZIP 201](https://zips.z.cash/zip-0201) hushughulikia jinsi node zinavyoshughulikia nyingine karibu na uboreshaji. Kabla ya uanzishaji, node hupendelea kuunganishwa na washirika wanaoendesha toleo lilelile. Wakati wa uanzishaji, node hukata muunganisho na washirika walio kwenye tawi tofauti la makubaliano, hivyo mtandao hugawanyika kwa uwazi kulingana na kanuni mpya badala ya kuchanganyikiwa.

### Ulinzi dhidi ya kurudia muamala

Kurudiwa [replay] hutokea mtu anapochukua muamala [transaction] uliokuwa halali kwenye mnyororo [chain] mmoja na kuutangaza tena kwenye mwingine. Overwinter hufunga njia hiyo kwa mpango mpya wa sahihi [signature scheme], uliofafanuliwa katika [ZIP 143](https://zips.z.cash/zip-0143). Wakati pochi [wallet] inapotia sahihi [signature] kwenye muamala, sahihi hiyo sasa hujifunga kwa kitambulisho cha tawi la makubaliano [consensus] la mnyororo wa sasa. Muamala uliotiwa sahihi kwa ajili ya tawi moja si halali kabisa kwenye tawi lolote jingine, katika mwelekeo wowote. Hiyo ndiyo maana ya ulinzi wa pande mbili dhidi ya kurudiwa [two-way replay protection].

Hii hufanya kazi sambamba na muundo mpya wa muamala [transaction] wa toleo 3 kutoka [ZIP 202](https://zips.z.cash/zip-0202), ambao wakati mwingine huitwa muundo wa Overwintered. Inaongeza alama ya fOverwintered na ID ya kundi la toleo zinazoonyesha wazi seti ya sheria za makubaliano [consensus] ambayo muamala unahusika nayo. Kama faida ya ziada, mpangilio mpya wa sahihi [signature] pia uliboresha kasi ya kuthibitisha miamala ya uwazi [transparent].

![How replay protection works: a wallet signs a transaction that commits to the current consensus branch id, so the transaction cannot be replayed on any other branch](/content-images/overwinter-replay-flow-754ec8578a.webp)

### Muda wa mwisho wa muamala [transaction]

[ZIP 203](https://zips.z.cash/zip-0203) iliongeza kuisha kwa muda kwa muamala. Muamala sasa unaweza kuweka kimo cha block cha kuisha muda. Ikiwa haujachimbwa kufikia kimo hicho, node huutoa kutoka mempool, chumba cha kusubiri cha miamala ambayo haijathibitishwa. Kabla ya hili, muamala ungeweza kukaa bila kuthibitishwa kwa muda mrefu. Kuisha kwa muda kunamaanisha muamala uliokwama hatimaye huondoka wenyewe, jambo linalopunguza kutokuwa na uhakika kwako na kuzuia mempool kujazwa na miamala ya zamani ambayo haijachimbwa.

### Mahali inapofaa

Overwinter ulikuwa uboreshaji wa kwanza wa mtandao wa Zcash baada ya uzinduzi wa mainnet wa Oktoba 2016, na ulitolewa kimakusudi kabla ya Sapling. Kazi yake ilikuwa miundombinu, si vipengele. Kwa kusakinisha utaratibu wa uboreshaji na mfumo wa ulinzi wa urudiaji kwanza, ulipa kila uboreshaji wa baadaye (Sapling, Blossom, Heartwood, Canopy, NU5, na ule uliofuata) njia salama ya kuanzishwa.

![Timeline from the October 2016 Sprout launch, through the 2016 to 2018 stretch with no upgrade framework, to Overwinter in June 2018](/content-images/overwinter-timeline-689d9bcf20.webp)

## Taswira / Ulinganisho

Overwinter hufanya kazi kama reli inayobadili ratiba mpya. Kila mtu hujifunza tarehe ya mabadiliko mapema (urefu wa uanzishaji [activation height]) na jina la ratiba mpya (kitambulisho cha tawi la makubaliano [consensus branch ID]).

Kila tiketi hupigwa muhuri kwa ratiba ambayo ilinunuliwa kwa ajili yake. Tiketi ya ratiba ya zamani haina manufaa kwenye ratiba mpya, na tiketi ya ratiba mpya haina manufaa kwenye ratiba ya zamani (ulinzi wa urudiaji wa pande mbili [two-way replay protection]). Pia kila tiketi hubeba siku yake ya mwisho ya uhalali, hivyo tiketi isiyotumika haisalii milele (muda wa kuisha kwa muamala [transaction expiry]).

## Makosa ya Kawaida

- **Kudhani kuwa Overwinter iliongeza Sapling au anwani za faragha.** Haikuongeza vipengele vya faragha. Sapling ilikuja miezi minne baadaye juu yake.
- **Kudhani kuwa ulinzi dhidi ya kurejelewa hufanya kazi katika mwelekeo mmoja pekee.** Sahihi hujifunga kwa kitambulisho cha tawi la sasa la makubaliano, kwa hivyo si halali kwenye tawi lingine lolote katika mielekeo yote miwili.
- **Kuchukulia Juni 25 na Juni 26 kama matukio mawili tofauti.** Uanzishaji ulitokea saa 01:37 UTC mnamo Juni 26, 2018, ambayo ilikuwa Juni 25 kwa saa za mahali katika maeneo mengi ya saa ya Magharibi.
- **Kutarajia muamala uliokwama kusubiri katika mempool milele.** Baada ya kimo chake cha kuisha muda, node huutoa.
- **Kudhani unahitaji kufanya jambo kuhusu Overwinter leo.** Kila pochi na node ya sasa ya Zcash tayari hufuata kanuni zake.

## Fahirisi ya istilahi

| Istilahi | Maana kwa lugha rahisi |
|---|---|
| Network upgrade (NU) | Mabadiliko yaliyoratibiwa kwa kanuni za makubaliano za Zcash, yanayoanzishwa katika kimo mahususi cha block |
| Consensus branch id | Kitambulisho kifupi kinachotaja seti ya sasa ya kanuni za makubaliano |
| Activation height | Block ambamo kanuni mpya za uboreshaji wa mtandao zinaanza kutumika |
| Replay protection | Kanuni inayozuia muamala halali kwenye mnyororo mmoja kutumika tena kwenye mwingine |
| Mempool | Bwawa [pool] la miamala iliyotangazwa lakini ambayo bado haijachimbwa kwenye block |
| Transaction expiry | Kimo cha block cha kuisha muda ambacho baada yake muamala ambao haujachimbwa huondolewa |

## Maswali yanayoulizwa mara kwa mara

Je, Overwinter ilibadilisha ZEC yangu au faragha yangu? Hapana. Overwinter haikuongeza vipengele vipya na haikugusa miamala ya faragha. Ilikuwa miundombinu ya maboresho salama ya baadaye. Fedha na faragha yako havikuathiriwa.

Je, Overwinter iliongeza Sapling au anwani za faragha? Hapana. Overwinter haikuongeza vipengele vya faragha. Iliandaa msingi ili Sapling iweze kuanzishwa kwa usalama baadaye.

Kitambulisho cha tawi la makubaliano [consensus branch ID] ni nini? Ni lebo fupi inayotaja seti ya sasa ya sheria. Miamala hujifunga nacho inapotiwa sahihi, jambo linaloipa Zcash ulinzi dhidi ya kutekelezwa tena.

Kwa nini vyanzo vingine vinasema Juni 25 na vingine Juni 26? Overwinter ilianza kutumika saa 01:37 UTC tarehe Juni 26, 2018. Hiyo ni baada kidogo ya saa sita usiku UTC, kwa hivyo katika maeneo mengi ya saa ya Magharibi saa za eneo bado zilionyesha Juni 25. Ni block ileile na wakati uleule.

Kuisha kwa muda kwa muamala kuna faida gani? Kunamaanisha kuwa muamala ambao hauchimbwi kamwe hautabaki kwa muda usio na kikomo. Baada ya kimo chake cha kuisha muda, node huutoa, hivyo hutabaki ukikisia kuhusu malipo yaliyokwama.

Je, ninahitaji kufanya chochote? Hapana. Overwinter iliwezeshwa mwaka 2018. Pochi au node yoyote ya sasa ya Zcash tayari hufuata sheria hizi.

## Pima uelewa wako

Overwinter haikuongeza vipengele vipya vya faragha. Basi kwa nini inachukuliwa kuwa mojawapo ya maboresho muhimu zaidi katika historia ya Zcash?

<details>
<summary>Jibu</summary>

Kwa sababu ilijenga mfumo ambao kila uboreshaji wa baadaye unautegemea. Overwinter ilianzisha Utaratibu wa Uboreshaji wa Mtandao na ulinzi wa urudiaji wa pande mbili, ikiipa Zcash njia ya kawaida na salama ya kubadilisha kanuni zake za makubaliano. Bila msingi huo, Sapling na maboresho yaliyofuata yasingeweza kuanzishwa bila matatizo.
</details>

### Rasilimali

[ZIP 200: Utaratibu wa Uboreshaji wa Mtandao](https://zips.z.cash/zip-0200)

[ZIP 201: Usimamizi wa Washirika wa Mtandao kwa Overwinter](https://zips.z.cash/zip-0201)

[ZIP 202: Muundo wa Muamala wa Toleo la 3 kwa Overwinter](https://zips.z.cash/zip-0202)

[ZIP 203: Kuisha kwa Muda kwa Muamala](https://zips.z.cash/zip-0203)

[ZIP 143: Uthibitishaji wa Sahihi ya Muamala kwa Overwinter](https://zips.z.cash/zip-0143)

[Overwinter Uboreshaji wa Mtandao](https://z.cash/upgrade/overwinter/)

### Tazama pia

[Maboresho ya Mtandao wa Zcash](../start-here/network-upgrades)

[Mabwawa ya Faragha](../using-zcash/shielded-pools)

[Full Nodes](../zcash-tech/full-nodes)

[NU6.1](../zcash-tech/nu6-1)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

[Je, ZEC ni nini na Zcash](../start-here/what-is-zec-and-zcash)

## Kurasa Zinazohusiana

- [Sprout](/zcash-tech/sprout): uzinduzi wa awali ambao Overwinter ilijengwa juu yake.
- [Sapling](/zcash-tech/sapling): uboreshaji wa kwanza kutumia njia ambayo Overwinter ilifungua.
- [ZcashMaboresho ya mtandao](/start-here/network-upgrades): orodha kamili ya maboresho kwa mpangilio.
- [Miamala](/using-zcash/transactions): jinsi miamala ya Zcash inavyofanya kazi kwa watumiaji.
- [full node](/zcash-tech/full-nodes): programu inayotekeleza sheria za maboresho.

---

Mfululizo: [Faharasa ya Maboresho ya Mtandao](../start-here/network-upgrades) · Iliyotangulia: [Sprout](../zcash-tech/sprout) · Inayofuata: [Sapling](../zcash-tech/sapling)
