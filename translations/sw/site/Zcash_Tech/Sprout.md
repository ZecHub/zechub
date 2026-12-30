<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sprout

> Zcash ilizinduliwa tarehe 28 Oktoba 2016, ikiwa na bwawa la faragha Sprout.

> **Onyo:** NU7 iliwashwa kwenye mainnet katika urefu wa 3,543,405 tarehe 6 Novemba 2026 (UTC; tazama [ZIP 259](https://zips.z.cash/zip-0259)). Tangu wakati huo, ZEC katika bwawa la Sprout haiwezi kutumika kwa sababu miamala ya toleo la 4 si halali tena (ZIP 2003). Kwa maelezo ya awali kuhusu chaguo za kurejesha fedha, soma [Kurejesha fedha](/using-zcash/recovering-funds).

## Kwa Ufupi

* Sprout ilizinduliwa Zcash, na imekuwa ikifanya kazi tangu block ya mwanzo tarehe 28 Oktoba 2016.
* Ilileta miamala ya kwanza ya faragha ya zk-SNARK iliyotekelezeka kwa vitendo: mtumaji, mpokeaji na kiasi hufichwa, huku mtandao ukiweza kuthibitisha muamala.
* Vigezo vyake vya umma vilitokana na Sherehe (Ceremony), usanidi wa watu sita ambao hubaki salama ikiwa mshiriki yeyote mmoja ataharibu kipande chake cha siri.
* Sprout ndiyo msingi wa kila uboreshaji uliofuata. ZIP 200 huweka sheria zake kama kitambulisho cha tawi la makubaliano 0.
* Tangu NU7, ZEC zilizobaki katika bwawa la Sprout haziwezi kutumika. Sarafu hizo hazikuchomwa. Tazama [Kurejesha fedha](/using-zcash/recovering-funds).

## Maelezo ya Msingi

Mambo utakayojifunza: Sprout ndipo Zcash ilipoanzia, mara ya kwanza fedha za faragha zinazoweza kuthibitishwa zilipotumika kwenye blockchain hai.

Sprout ni uzinduzi wa awali wa mtandao wa Zcash, wala si [uboreshaji wa mtandao](/start-here/network-upgrades) wa baadaye. Ulianza kufanya kazi katika block ya mwanzo tarehe 28 Oktoba 2016. Hakuna ZIP yenye nambari inayofafanua Sprout: mchakato wa ZIP ulianza baadaye na Overwinter, kwa hiyo Sprout inaelezwa na Maelezo ya Itifaki ya awali ya Zcash na muundo wa Zerocash uliojengwa juu yake. [Electric Coin Company](/zcash-organizations/electric-coin-company) (wakati huo ikiwa Zerocoin Electric Coin Company), ikiongozwa na Zooko Wilcox, iliijenga na kuizindua. Sprout ilileta miamala ya kwanza ya faragha ya zk-SNARK iliyotekelezeka kwa vitendo pamoja na bwawa la awali la faragha, ili watu waweze kutuma ZEC huku mtumaji, mpokeaji na kiasi vikiwa vimefichwa, wakati mtandao ukiendelea kuangalia kwamba salio limejumlishwa ipasavyo. Jina hilo lilionyesha mnyororo mchanga, unaochipuka ambao timu ilitarajia ungekua.

Kwa nini hili ni muhimu. Kila blockchain ya umma kabla ya Sprout iliweka malipo yako wazi: mtu yeyote angeweza kuona nani alimlipa nani na kiasi gani. Sprout ulikuwa mtandao wa kwanza hai usiohitaji ruhusa kuficha maelezo hayo huku ukithibitisha kwamba hakuna aliyekuwa akidanganya. Hili ni muhimu kwa faragha ya kawaida ya kifedha, ile unayotarajia kutoka kwa fedha taslimu au taarifa ya benki ambayo hakuna mtu mwingine anayeweza kusoma. Pia ilithibitisha kwamba faragha thabiti ya on-chain inaweza kufanya kazi kwa vitendo, si katika usanifu wa kinadharia pekee. Sherehe ya usanidi unaoaminika iliyowezesha jambo hili ikawa rejeleo la kazi za baadaye za kriptografia, na mfumo wa uthibitishaji wa polepole uliotumia kumbukumbu nyingi uliokuja na Sprout ndio hasa uliosukuma timu kujenga Sapling miaka miwili baadaye.

### Bwawa la kwanza la faragha

Sprout iliunda aina mbili za anwani. Anwani za uwazi (t-addresses) hufanya kazi kama za Bitcoin, huku maelezo yakionekana kwenye daftari la umma. Anwani za faragha (z-addresses) hutuma fedha kwenye Sprout [bwawa la faragha](/using-zcash/shielded-pools), ambako mtumaji, mpokeaji na kiasi hufichwa. Mbinu hiyo ni [zk-SNARKs](/zcash-tech/zk-snarks), mathibitisho ya maarifa sifuri yanayoruhusu muamala kuonyesha kwamba ni halali, kwamba hakuna matumizi ya fedha mara mbili, na kwamba salio limejumlishwa ipasavyo, bila kufichua maelezo yoyote. Sprout ilikuwa mara ya kwanza teknolojia hii kutumika katika mazingira halisi kwenye sarafu-fiche hai.

![Transparent transactions expose sender, receiver, and amount, while Sprout shielded transactions hide all three yet stay verifiable](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### Sherehe

zk-SNARKs katika Sprout ilihitaji seti ya vigezo vya umma, na ili kuzalisha vigezo hivyo kwa usalama ilihitajika usanidi wa mara moja ulioitwa Sherehe. Washiriki sita waliokuwa katika maeneo tofauti na yaliyo mbali walizalisha kila mmoja kipande cha siri, kilichoitwa taka zenye sumu (toxic waste). Iwapo mtu yeyote angekusanya tena vipande vyote, angeweza kubuni ZEC kutoka pasipo kitu. Muundo huo uligeuza hatari hiyo kuwa kanuni rahisi: mradi tu mshiriki mmoja au zaidi angeharibu kipande chake, siri nzima isingeweza kuundwa tena, hivyo kughushi kungebaki jambo lisilowezekana. Washiriki waliotajwa hadharani ni pamoja na Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh, Peter Todd na Derek Hinch wa NCC Group. Mshiriki mmoja aliamua kubaki bila kutajwa jina.

![The Ceremony: six participants generate private shards, then destroy the toxic waste, leaving only the public Sprout parameters](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### Asili

Sprout ndio msingi ambao kila mabadiliko ya baadaye hujengwa juu yake. Utaratibu wa uboreshaji wa mtandao ulipoanzishwa na Overwinter, uliweka sheria za awali kama kitambulisho cha tawi la makubaliano 0, kinachomaanisha tu kwamba bado hakuna uboreshaji uliotekelezwa. Kila kitu kilichofuata (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6 na kuendelea) kiko kwenye mnyororo ulioanzishwa na Sprout. Uzinduzi ulitangazwa Agosti 2016 kwa ajili ya block ya mwanzo ya tarehe 28 Oktoba; Sherehe ilifanyika katika wiki zilizotangulia, na muhuri wa muda uliowekwa moja kwa moja kwenye block ya mwanzo unaonyesha tarehe 28 Oktoba 2016, saa 07:56 UTC.

![Timeline from the August 2016 announcement through the parameter Ceremony to the October 28, 2016 Sprout launch](/content-images/sprout-timeline-348766352a.webp)

## Picha ya Akili / Ulinganisho

Sprout hufanya kazi kama ofisi ya posta ya kwanza yenye kuta za vioo. Kila mtu anaweza kutazama barua zikiingizwa na kutolewa, na kila mtu anaweza kuangalia kwamba kila stempu imelipiwa. Hakuna anayeweza kusoma majina yaliyo kwenye bahasha au kuona kilichomo ndani.

Sherehe hiyo inafanana na umbo la kutengenezea stempu lililokatwa vipande sita na kukabidhiwa kwa watu sita katika miji tofauti. Kila mtu huyeyusha kipande chake kazi inapokamilika. Hata kipande kimoja tu kikikosekana, hakuna anayeweza kuunda upya umbo hilo na kuchapisha stempu bandia.

## Makosa ya Kawaida

- **Kuiita Sprout uboreshaji wa mtandao.** Sprout ni uzinduzi wenyewe. Imekuwa ikifanya kazi tangu block 0, kwa hiyo haina urefu wa kuwezesha.
- **Kutafuta Sprout ZIP.** Mchakato wa ZIP ulianza baadaye na Overwinter. Sprout inaelezwa na Maelezo ya Itifaki ya Zcash na muundo wa Zerocash.
- **Kudhani kwamba ulipaswa kuwaamini washiriki wote sita wa Sherehe.** Mshiriki mmoja mwaminifu aliyeharibu kipande chake anatosha kuzuia uwezekano wa kughushi ZEC.
- **Kudhani kwamba pochi yako inatumia bwawa la Sprout leo.** Pochi nyingi hutumia mabwawa mapya zaidi ya faragha yaliyoletwa kuanzia Sapling na kuendelea.
- **Kutarajia kuhamisha ZEC kutoka Sprout baada ya NU7.** Miamala ya toleo la 4 si halali tena, kwa hiyo fedha za Sprout haziwezi kutumika kwenye mtandao wa sasa.

## Kilichotokea kwa Sprout mwaka 2026

Sprout iliacha kupokea thamani mpya wakati [Canopy](/zcash-tech/canopy) ilipowashwa mwaka 2020. Kisha NU7 ilifunga njia ya mwisho ya kutumia kilichosalia.

1. **Septemba 2026:** Katika kura ya wamiliki wa sarafu ya NU7, wapiga kura waliunga mkono kuzima miamala ya Sprout. Tazama [Upigaji Kura wa Wamiliki wa Sarafu za Faragha](/zcash-tech/shielded-coinholder-voting).
2. **6 Novemba 2026:** NU7 iliwashwa kwenye block 3,543,405. Inakataa miamala ya toleo la 4, umbizo pekee la muamala linaloweza kutumia fedha za Sprout ([ZIP 2003](https://zips.z.cash/zip-2003)).
3. **Baadaye:** Takriban ZEC 12,224 zilibaki kwenye bwawa, kulingana na ZecStats iliyorejelewa na [CoinCentral](https://coincentral.com/zcash-nu7-mainnet-activation-sprout-freeze). Wiki moja kabla ya hapo zilikuwa takriban ZEC 22,263, kwa mujibu wa [CoinDesk](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool).

Sarafu hizo haziwezi kutumika chini ya sheria za sasa, hata kwa mtu aliye na funguo sahihi. Hazijachomwa na zinabaki katika jumla ya sarafu zilizotolewa. ZIP 2003 inaacha wazi uwezekano wa kurejesha ufikiaji katika uboreshaji wa baadaye, lakini inaonya kwamba huenda matumizi yasiruhusiwe tena kamwe. Sean Bowe imependekeza mfumo wa kurejesha ambapo wamiliki huthibitisha umiliki na kuhamisha fedha kwenye bwawa linaloungwa mkono, lakini hakuna utaratibu wa kurejesha ulioidhinishwa. Anwani za Sprout huanza na “zc”, jambo linalosaidia unapokagua rekodi za zamani za pochi.

## Kamusi

| Neno | Maana kwa lugha rahisi |
|---|---|
| zk-SNARK | Thibitisho la maarifa sifuri linaloonyesha kwamba muamala ni halali bila kufichua mtumaji, mpokeaji au kiasi |
| Bwawa la faragha | Upande wa faragha wa Zcash ambako kiasi na wahusika hufichwa. Bwawa la Sprout lilikuwa la kwanza |
| Anwani ya z na anwani ya t | Anwani ya z ni ya faragha na huhifadhi maelezo kuwa siri. Anwani ya t ina uwazi na huonyesha maelezo kwenye daftari la umma |
| Sherehe | Usanidi wa washiriki wengi wa mwaka 2016 uliozalisha vigezo vya umma vya Sprout na kisha kutupa taka zenye sumu |
| Taka zenye sumu | Vipande vya funguo za siri kutoka kwenye Sherehe ambavyo vilipaswa kuharibiwa ili kuzuia ZEC kughushiwa |
| Kitambulisho cha tawi la makubaliano 0 | Lebo ya sheria za Sprout, inayomaanisha msingi kabla ya uboreshaji wowote wa mtandao |

## Maswali Yanayoulizwa Mara kwa Mara

Je, Sprout hubadilisha ZEC yangu au faragha yangu leo? Ni ikiwa tu bado una ZEC katika bwawa la Sprout. NU7 ilifanya ZEC hiyo isiweze kutumika tarehe 6 Novemba 2026. ZEC katika mabwawa mapya zaidi haiathiriwi, na faragha yako huko hutegemea pochi na bwawa unalotumia sasa.

Je, bado ninaweza kurejesha ZEC iliyobaki katika Sprout? Si kwa sasa. Hakuna utaratibu wa kurejesha ulioidhinishwa. ZIP 2003 inaacha wazi uwezekano wa kurejesha ufikiaji katika uboreshaji wa baadaye, lakini inaonya kwamba huenda jambo hilo lisitokee kamwe, na Sean Bowe imependekeza mfumo wa kurejesha. Sarafu hizo hazijachomwa.

Kwa nini hakuna nambari ya ZIP ya Sprout? Mchakato wa ZIP ulianza baadaye, kwa uboreshaji wa Overwinter. Sprout ni uzinduzi wa awali, unaoelezwa na Maelezo ya Itifaki ya Zcash na muundo wa Zerocash uliojengwa juu yake. ZIP 200 inataja tu Sprout kwa kuangalia yaliyopita, kama kitambulisho cha tawi la makubaliano 0, yaani msingi kabla ya uboreshaji wowote.

Je, nilihitaji kuwaamini watu sita wa Sherehe? Usanidi huo uliundwa ili uhitaji mmoja tu kati yao awe mwaminifu. Kila mmoja alikuwa na kipande cha siri, na mradi tu mshiriki mmoja angeharibu kipande chake, siri nzima isingeweza kuundwa tena na hakuna mtu ambaye angeweza kughushi ZEC. Washiriki watano wametajwa hadharani, na mmoja alibaki bila kutajwa jina.

Je, bwawa la Sprout ndilo pochi yangu inayotumia sasa? Pengine sivyo. Sprout lilikuwa bwawa la kwanza la faragha, lakini maboresho ya baadaye kama vile Sapling yalileta muundo wa faragha wenye kasi zaidi, na pochi nyingi hutumia mabwawa mapya zaidi leo. Sprout bado ni muhimu kwa sababu ya kazi iliyothibitisha kwamba miamala ya faragha inayoweza kuthibitishwa inaweza kufanya kazi kwenye mtandao hai.

Ni nini kilichofanya Sprout iwe tofauti na Bitcoin? Bitcoin huweka kila malipo kwenye daftari la umma ambamo kiasi na anwani huonekana. Sprout iliongeza miamala ya faragha inayoficha mtumaji, mpokeaji na kiasi huku ikiwezesha mtandao kuthibitisha kwamba muamala ni halali. Pia ilihifadhi anwani za uwazi, kwa hiyo mitindo yote miwili ipo kwenye mnyororo mmoja.

## Jipime Uelewa Wako

Mara nyingi Sprout huitwa uboreshaji wa mtandao wenye urefu wa kuwezesha. Kwa nini hilo si sahihi kabisa?

<details>
<summary>Jibu</summary>

Sprout ni uzinduzi wa awali wa Zcash, si uboreshaji wa baadaye. Umekuwa ukifanya kazi tangu block ya mwanzo (block 0) ya tarehe 28 Oktoba 2016, kwa hiyo hakuna urefu wa kuwezesha unaoweza kutajwa. Utaratibu wa uboreshaji wa mtandao ulianzishwa baadaye na kuweka sheria za Sprout kama kitambulisho cha tawi la makubaliano 0, yaani msingi kabla ya uboreshaji wowote.
</details>

### Nyenzo

[ZIP 200: Utaratibu wa Uboreshaji wa Mtandao](https://zips.z.cash/zip-0200)

[Zcash maboresho ya mtandao](https://z.cash/upgrade/)

[Electric Coin Company: Uzinduzi wa Zcash Sprout](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: Muundo wa Sherehe](https://electriccoin.co/blog/the-design-of-the-ceremony/)

[ZIP 2003](https://zips.z.cash/zip-2003)

[CoinDesk: Zcash inakaribia kufungia dola milioni 16 katika bwawa lake la zamani zaidi la faragha](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool)

### Tazama pia

[Mabwawa ya Faragha](/using-zcash/shielded-pools)

[zk-SNARKs](/zcash-tech/zk-snarks)

[Zcash Maboresho ya Mtandao](/start-here/network-upgrades)

[ZEC ni nini na Zcash](/start-here/what-is-zec-and-zcash)

[Electric Coin Company](/zcash-organizations/electric-coin-company)

## Kurasa Zinazohusiana

- [Overwinter](/zcash-tech/overwinter): uboreshaji wa kwanza wa mtandao baada ya Sprout.
- [Sapling](/zcash-tech/sapling): muundo wa faragha wenye kasi zaidi uliofuata Sprout.
- [zk-SNARKs](/zcash-tech/zk-snarks): mathibitisho yanayofanya miamala ya Sprout kuwa ya faragha na inayoweza kuthibitishwa.
- [Mabwawa ya Faragha](/using-zcash/shielded-pools): jinsi bwawa la Sprout linavyolinganishwa na mabwawa yanayotumika leo.
- [NU7](/zcash-tech/nu7): uboreshaji uliokomesha matumizi ya fedha kutoka kwenye bwawa la Sprout.
- [Kurejesha Fedha](/using-zcash/recovering-funds): maelezo ya awali kuhusu chaguo za salio za zamani.

---

Mfululizo: [Faharasa ya Maboresho ya Mtandao](/start-here/network-upgrades) · Inayofuata: [Overwinter](/zcash-tech/overwinter)
