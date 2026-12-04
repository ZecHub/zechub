<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Sprout

> Zcash ilizinduliwa tarehe 28 Oktoba 2016, pamoja na bwawa la faragha [shielded pool] la Sprout.

> **Onyo:** NU7 iliwashwa kwenye mainnet katika urefu wa 3,543,405 tarehe 6 Novemba 2026 (UTC; tazama [ZIP 259](https://zips.z.cash/zip-0259)). Tangu wakati huo, ZEC katika bwawa la Sprout haziwezi kutumika kwa sababu miamala ya toleo la 4 si halali tena (ZIP 2003). Kwa maelezo kuhusu njia za kurejesha fedha, soma [Kurejesha fedha](../using-zcash/recovering-funds).

## Kwa ufupi

* Sprout ilizindua Zcash, ambayo imekuwa hai tangu block ya mwanzo [genesis block] tarehe 28 Oktoba 2016.
* Ilitoa miamala ya kwanza ya faragha [shielded transactions] ya zk-SNARK iliyotekelezeka kwa vitendo: mtumaji, mpokeaji, na kiasi hubaki vimefichwa, na mtandao unaweza kuthibitisha muamala huo.
* Vigezo vyake vya umma vilitokana na Sherehe [Ceremony], usanidi wa watu sita unaobaki salama iwapo mshiriki yeyote mmoja ataharibu sehemu yake ya siri.
* Sprout ndiyo msingi wa kila uboreshaji wa baadaye. ZIP 200 hutambulisha kanuni zake kama kitambulisho cha tawi la makubaliano [consensus branch ID] 0.
* Tangu NU7, fedha za ZEC zilizosalia katika bwawa la Sprout haziwezi kutumika. Sarafu hizo hazikuchomwa. Tazama [Kurejesha fedha](/using-zcash/recovering-funds).

## Maelezo ya Msingi

Utajifunza kwamba: Sprout ndipo Zcash ilipoanza, mara ya kwanza pesa za faragha, zinazoweza kuthibitishwa ziliendeshwa kwenye blockchain hai.

Sprout ni uzinduzi wa awali wa mtandao wa Zcash, wala si [uboreshaji wa mtandao](../start-here/network-upgrades) wa baadaye. Ilianza kutumika kwenye block ya mwanzo [genesis block] tarehe 28 Oktoba 2016. Hakuna ZIP yenye nambari inayofafanua Sprout: mchakato wa ZIP ulianza baadaye na Overwinter, hivyo Sprout inaelezewa na Uainishaji wa Itifaki [Protocol Specification] wa awali wa Zcash na muundo wa Zerocash ambao ilijengwa juu yake. [Electric Coin Company](../zcash-organizations/electric-coin-company) (wakati huo Electric Coin Company ya Zerocoin), ikiongozwa na Zooko Wilcox, iliijenga na kuizindua. Sprout ilianzisha miamala ya kwanza ya faragha [shielded transactions] ya zk-SNARK iliyotekelezeka kwa vitendo na bwawa la awali la faragha, hivyo watu wangeweza kutuma ZEC huku mtumaji, mpokeaji, na kiasi vikiwa vimefichwa, wakati mtandao bado ulikagua kuwa salio lilijumlisha ipasavyo. Jina hilo liliashiria mnyororo mchanga unaochipua ambao timu ilitarajia ungeendelea kukua.

Kwa nini hili ni muhimu. Kila blockchain ya umma kabla ya Sprout iliweka malipo yako wazi: mtu yeyote angeweza kuona nani alilipa nani na kiasi gani. Sprout ulikuwa mtandao hai wa kwanza usiohitaji ruhusa [permissionless] kuficha maelezo hayo na bado kuthibitisha kwamba hakuna mtu aliyedanganya. Hili ni muhimu kwa faragha ya kawaida ya kifedha, aina ya faragha unayotarajia kutoka kwa pesa taslimu au taarifa ya benki ambayo hakuna mwingine anaweza kusoma. Pia ilithibitisha kwamba faragha thabiti ya on-chain inaweza kufanya kazi kwa vitendo, zaidi ya muundo wa karatasi. Sherehe ya usanidi unaoaminika [trusted setup] iliyowezesha hili ikawa rejeleo kwa kazi za baadaye za kriptografia, na mfumo wa uthibitishaji uliokuwa wa polepole na uliotumia kumbukumbu nyingi ambao Sprout ilizindua nao ndiyo uliosukuma timu kuunda Sapling miaka miwili baadaye.

### Bwawa la kwanza la faragha [First shielded pool]

Sprout iliunda aina mbili za anwani. Anwani za uwazi [transparent addresses] (t-addresses) hufanya kazi kama Bitcoin, huku maelezo yakionekana kwenye daftari la umma. Anwani za faragha [shielded addresses] hutuma fedha kwenye Sprout [bwawa la faragha](../using-zcash/shielded-pools), ambako mtumaji, mpokeaji na kiasi hubaki vimefichwa. Mbinu ni [zk-SNARKs](../zcash-tech/zk-snarks), mathibitisho ya maarifa sifuri [zero-knowledge proofs] yanayoruhusu muamala kuonyesha kuwa ni halali, bila matumizi mara mbili na salio linalojumlishwa ipasavyo, bila kufichua maelezo yoyote. Sprout ilikuwa mara ya kwanza hili kuendeshwa katika uzalishaji kwenye sarafu-fiche hai.

![Transparent transactions expose sender, receiver, and amount, while Sprout shielded transactions hide all three yet stay verifiable](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### Sherehe

zk-SNARKs katika Sprout ilihitaji seti ya vigezo vya umma, na kuvizalisha kwa usalama kulihitaji usanidi wa mara moja ulioitwa Sherehe. Washiriki sita waliokuwa katika maeneo tofauti na ya mbali kila mmoja alizalisha kipande cha siri, kilichoitwa taka sumu. Ikiwa mtu yeyote angewahi kukusanya tena vipande vyote, angeweza kughushi ZEC kutoka pasipo chochote. Muundo huo uligeuza hatari hiyo kuwa kanuni rahisi: mradi angalau mshiriki mmoja aliharibu kipande chake, siri kamili isingeweza kujengwa tena, hivyo kughushi kungebaki kusiwezekane. Washiriki waliotajwa hadharani ni pamoja na Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh, Peter Todd, na Derek Hinch wa NCC Group. Mshiriki mmoja alichagua kubaki asiyejulikana.

![The Ceremony: six participants generate private shards, then destroy the toxic waste, leaving only the public Sprout parameters](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### Chanzo

Sprout ndio msingi [baseline] ambao kila badiliko la baadaye hujengwa juu yake. Wakati utaratibu wa uboreshaji wa mtandao [network upgrade] ulipowasili pamoja na Overwinter, uliita kanuni za asili kitambulisho cha tawi la makubaliano [consensus] 0, ambayo kwa urahisi humaanisha kuwa bado hakuna uboreshaji uliotumika. Kila kitu tangu wakati huo (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6, na kuendelea) kimejengwa juu ya mnyororo [chain] ambao Sprout ilianzisha. Uzinduzi ulitangazwa mnamo Agosti 2016 kwa genesis ya Oktoba 28; Sherehe ilifanyika katika wiki zilizotangulia, na muhuri wa muda uliowekwa moja kwa moja katika block ya genesis unasomeka Oktoba 28, 2016, saa 07:56 UTC.

![Timeline from the August 2016 announcement through the parameter Ceremony to the October 28, 2016 Sprout launch](/content-images/sprout-timeline-348766352a.webp)

## Taswira / Mfano wa kulinganisha

Sprout hufanya kazi kama ofisi ya posta ya kwanza yenye kuta za kioo. Kila mtu anaweza kutazama barua zikiingia na kutoka, na kila mtu anaweza kuthibitisha kwamba kila stempu imelipiwa. Hakuna anayeweza kusoma majina kwenye bahasha au kuona kilichomo ndani.

Sherehe hufanya kazi kama kiolezo kikuu cha chapa kilichokatwa vipande sita na kupewa watu sita katika miji tofauti. Kila mtu huyeyusha kipande chake kazi inapokamilika. Hata kipande kimoja kikitoweka, hakuna anayeweza kujenga tena kiolezo hicho na kuchapisha mihuri bandia.

## Makosa ya Kawaida

- **Kukiita Sprout uboreshaji wa mtandao [network upgrade].** Sprout ndiyo uzinduzi wenyewe. Imekuwa hai tangu block 0, kwa hivyo haina kimo cha uanzishaji.
- **Kutafuta Sprout ZIP.** Mchakato wa ZIP ulianza baadaye kwa Overwinter. Sprout inaelezwa na Uainishaji wa Itifaki wa Zcash na muundo wa Zerocash.
- **Kudhani kwamba ulipaswa kuwaamini washiriki wote sita wa Ceremony.** Mshiriki mmoja mwaminifu aliyeharibu sehemu yake anatosha kuondoa uwezekano wa mathibitisho bandia [forged proofs] ya ZEC.
- **Kudhani kwamba pochi yako hutumia bwawa [pool] la Sprout leo.** Pochi nyingi hutumia mabwawa mapya ya faragha kuanzia Sapling na kuendelea.
- **Kutarajia kuhamisha ZEC kutoka Sprout baada ya NU7.** Miamala [transactions] ya toleo la 4 si halali tena, kwa hivyo fedha za Sprout haziwezi kutumiwa kwenye mtandao wa sasa.

## Fahirisi ya istilahi

| Istilahi | Maana kwa lugha rahisi |
|---|---|
| zk-SNARK | Thibitisho la maarifa sifuri linaloonyesha kuwa muamala ni halali bila kufichua mtumaji, mpokeaji, au kiasi |
| Shielded pool | Upande wa faragha wa Zcash ambako kiasi na wahusika hufichwa. Bwawa la Sprout lilikuwa la kwanza |
| z-address and t-address | z-address ni ya faragha na huweka maelezo siri. t-address ni ya uwazi na huonyesha maelezo kwenye daftari la umma |
| The Ceremony | Usanidi wa washiriki wengi wa mwaka 2016 uliotengeneza vigezo vya umma vya Sprout na kisha kutupa taka sumu |
| Toxic waste | Vipande vya ufunguo wa siri kutoka Sherehe ambavyo vilipaswa kuharibiwa ili ZEC isighushiwe |
| Consensus branch id 0 | Lebo ya kanuni za Sprout, ikimaanisha msingi kabla ya uboreshaji wowote wa mtandao |

## Maswali yanayoulizwa mara kwa mara

Je, Sprout hubadilisha ZEC yangu au faragha yangu leo? Hapana. Sprout ni historia, uzinduzi ulioanzisha mnyororo ambao ZEC yako iko juu yake. Sarafu zako na faragha yako leo hutegemea pochi na bwawa la faragha unalotumia sasa, si chochote unachohitaji kufanya kuhusu Sprout.

Kwa nini hakuna nambari ya ZIP kwa Sprout? Mchakato wa ZIP ulianza baadaye, pamoja na uboreshaji wa mtandao [network upgrade] wa Overwinter. Sprout ni uzinduzi wa awali, unaoelezwa na Uainishaji wa Itifaki wa Zcash na muundo wa Zerocash ambao ulitegemezwa. ZIP 200 hutaja tu Sprout kwa mtazamo wa baadaye, kama kitambulisho cha tawi la makubaliano [consensus] 0, msingi kabla ya uboreshaji wowote.

Je, nilihitaji kuwaamini watu sita katika Sherehe [Ceremony]? Usanidi [setup] ulijengwa ili uhitaji mmoja wao tu kuwa mwaminifu. Kila mmoja alishikilia kipande cha siri, na mradi mshiriki [participant] mmoja aliharibu chake, siri kamili isingeweza kamwe kujengwa upya, na hakuna mtu ambaye angeweza kughushi ZEC. Washiriki watano wametajwa hadharani, na mmoja alibaki bila kujulikana.

Je, bwawa la Sprout ndilo linalotumiwa na pochi yangu sasa? Huenda sivyo. Sprout lilikuwa bwawa la kwanza la faragha, lakini maboresho ya baadaye kama Sapling yalianzisha muundo wa faragha wa kasi zaidi, na pochi nyingi hutumia mabwawa mapya zaidi leo. Sprout bado ni muhimu kama kazi iliyothibitisha kwamba miamala ya faragha, inayoweza kuthibitishwa inaweza kuendeshwa kwenye mtandao hai.

Ni nini kilichofanya Sprout iwe tofauti na Bitcoin? Bitcoin huweka kila malipo kwenye daftari la umma ambako kiasi na anwani zinaonekana. Sprout iliongeza miamala ya faragha inayoficha mtumaji, mpokeaji na kiasi, huku bado ikiruhusu mtandao kuthibitisha muamala ni halali. Pia ilihifadhi anwani za uwazi, hivyo mitindo yote miwili ipo kwenye mnyororo mmoja.

## Jaribu uelewa wako

Sprout mara nyingi huitwa uboreshaji wa mtandao wenye urefu wa uanzishaji. Kwa nini hilo si sahihi kabisa?

<details>
<summary>Jibu</summary>

Sprout ni uzinduzi wa awali wa Zcash, si uboreshaji wa baadaye. Imekuwa ikitumika tangu block ya mwanzo [genesis block] (block 0) tarehe 28 Oktoba 2016, kwa hiyo hakuna kimo cha uanzishaji cha kuelekeza. Utaratibu wa uboreshaji wa mtandao [network upgrade] ulikuja baadaye na kutaja sheria za Sprout kama kitambulisho cha tawi la makubaliano 0, msingi kabla ya uboreshaji wowote.
</details>

### Rasilimali

[ZIP 200: Mbinu ya Uboreshaji wa Mtandao](https://zips.z.cash/zip-0200)

[Zcash maboresho ya mtandao](https://z.cash/upgrade/)

[Electric Coin Company: Uzinduzi wa Zcash Sprout](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: Muundo wa Sherehe](https://electriccoin.co/blog/the-design-of-the-ceremony/)

### Tazama pia

[Mabwawa ya Faragha](../using-zcash/shielded-pools)

[zk-SNARKs](../zcash-tech/zk-snarks)

[Maboresho ya Mtandao wa Zcash](../start-here/network-upgrades)

[ZEC ni nini na Zcash ni nini](../start-here/what-is-zec-and-zcash)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

## Kurasa Zinazohusiana

- [Overwinter](/zcash-tech/overwinter): uboreshaji wa kwanza wa mtandao [network upgrade] baada ya Sprout.
- [Sapling](/zcash-tech/sapling): muundo wa haraka zaidi wa faragha [shielded] uliofuata Sprout.
- [zk-SNARKs](/zcash-tech/zk-snarks): mathibitisho [proofs] yanayofanya miamala ya Sprout kuwa ya faragha na inayoweza kuthibitishwa.
- [Mabwawa ya Faragha](/using-zcash/shielded-pools) [Shielded Pools]: jinsi bwawa la Sprout linavyolinganishwa na mabwawa yanayotumika leo.
- [NU7](/zcash-tech/nu7): uboreshaji [upgrade] uliositisha matumizi kutoka bwawa la Sprout.
- [Kurejesha Fedha](/using-zcash/recovering-funds): maelezo ya msingi kuhusu chaguo za salio la zamani.

---

Mfululizo: [Faharasa ya Maboresho ya Mtandao](../start-here/network-upgrades) · Inayofuata: [Overwinter](../zcash-tech/overwinter)
