<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Itifaki ya Crosslink

Crosslink ni muundo unaopendekezwa kwa hatua inayofuata ya makubaliano ya Zcash: mchanganyiko wa Thibitisho la Kazi (Proof-of-Work, PoW) na Thibitisho la Hisa (Proof-of-Stake, PoS). Wachimbaji huendelea kutoa blocks, na kundi la wathibitishaji walioweka sarafu huongeza safu ya pili inayofanya blocks ziwe za mwisho. Inaendelezwa na Shielded Labs.

> **Hali:** Crosslink ni pendekezo. Haijaanza kutumika kwenye mainnet ya Zcash na ingehitaji kwanza kupitia mchakato wa kawaida wa utawala wa Zcash. Kwa sasa inaendeshwa kwenye Shielded Labs Feature Net, mtandao wa majaribio wa umma.

## Muhtasari

| | |
|---|---|
| **Ni nini** | Muundo mseto wa PoW/PoS unaounganisha PoW na itifaki ya Uvumilivu dhidi ya Hitilafu za Byzantine (Byzantine Fault Tolerance, BFT) |
| **Dhamana kuu** | Uhakikisho wa ukamilifu mradi PoW au PoS ibaki salama |
| **Leja mbili** | Leja iliyokamilishwa (`LOG_fin`) na leja yenye ucheleweshaji mdogo (`LOG_ba`) |
| **Hali ya usalama** | Hali ya Usalama husitisha shughuli za kiuchumi ikiwa ukamilifu utabaki nyuma sana |
| **Mgawanyo wa zawadi (pendekezo la sasa)** | 40% kwa wachimbaji / 40% kwa PoS (36% kwa walioweka sarafu, 4% kwa wathibitishaji wa mwisho) / 20% kwa Mfuko wa Maendeleo |
| **Wanaoiunda** | Shielded Labs, pamoja na washirika kama ZODL |
| **Inapoendeshwa** | Crosslink Feature Net (mtandao wa majaribio) |

## Kwa nini muundo mseto

- **Utegemezi mdogo kwa vifaa vya uchimbaji.** Kuweka sarafu huwawezesha wamiliki wengi zaidi wa sarafu kusaidia kulinda mtandao, badala ya waendeshaji maalumu wa ASIC pekee.
- **Usalama imara zaidi.** Wathibitishaji walioweka sarafu huongeza ulinzi dhidi ya upangaji upya wa mnyororo na mashambulizi ya 51%.
- **Matumizi madogo ya nishati.** Sehemu ya usalama huhamishwa kutoka kwenye ukokotoaji kwenda kwenye sarafu zilizowekwa.
- **Njia ya hatua kwa hatua.** Muundo mseto ni hatua ya kwanza kuelekea PoS pekee. Huwezesha uchimbaji na uwekaji wa sarafu kuendelea pamoja, na hupunguza hatari huku kiasi cha sarafu zilizowekwa na imani ya wathibitishaji vikiongezeka. Ethereum imetumia mbinu kama hiyo katika uzalishaji.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Jinsi inavyofanya kazi

Crosslink huipa Zcash mitazamo miwili ya mnyororo uleule:

- **Leja iliyokamilishwa (`LOG_fin`).** Block inapoingia humo, haitarudishwa nyuma mradi itifaki ya BFT au mnyororo wa PoW ubaki salama. Huendelea kufanya kazi hata mtandao unapogawanyika, kwa ucheleweshaji ulio zaidi kidogo ya mara mbili ya blockchain ya sasa ya Zcash kwa uthibitishaji unaolingana.
- **Leja yenye ucheleweshaji mdogo (`LOG_ba`).** Mtazamo wa haraka. Hupanua leja iliyokamilishwa kwa blocks zisizozidi *L*, na usalama na ucheleweshaji wake si mbaya kuliko wa Zcash kwa sasa. Katika muundo uliorahisishwa wa Crosslink 2*, ni mnyororo wa PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Wathibitishaji wa mwisho.** Wathibitishaji wanaoitwa wathibitishaji wa mwisho huidhinisha blocks kwa kuzingatia ZEC zilizowekwa. Wanaoweka sarafu hukabidhi sarafu zao kwa mthibitishaji wa mwisho, na wathibitishaji wa mwisho wenye sarafu nyingi zaidi zilizowekwa hupiga kura za kukamilisha blocks. Nyaraka za zamani huwaita wanadhibitishaji. Awamu za mwanzo hutumia kundi lisilobadilika, na awamu za baadaye huwateua kwa kuzingatia kiasi cha sarafu zilizowekwa.

**Muundo wa Crosslink 2.** Muundo huu uliorahisishwa unaunganisha wapendekezaji wa BFT na wachimbaji. Hiyo hupunguza mabadiliko ya kimuundo na kuwezesha safu ya BFT ya “mazoezi”, hivyo kurahisisha utengenezaji wa mfano na utekelezaji.

### Hali ya Usalama

Leja iliyokamilishwa ikibaki nyuma ya leja yenye ucheleweshaji mdogo kwa zaidi ya blocks *L*, Crosslink huingia **Hali ya Usalama**. Utoaji wa blocks za PoW huendelea, kwa hiyo usalama wa msingi hudumishwa, lakini shughuli za kiuchumi husitishwa hadi ukamilifu ufikie. Hii hulinda dhidi ya leja ya haraka kwenda mbele sana ya kile kilichokamilishwa, na husaidia kurejesha hali baada ya matukio ya kipekee kama vile shambulizi kubwa.

## Mfano wa kufananisha

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Huduma ya vifurushi hutoa nyaraka mbili kwa ajili ya uwasilishaji mmoja. **Uchanganuzi wa ufuatiliaji** huonekana haraka na mara chache husahihishwa. **Risiti ya uwasilishaji iliyotiwa saini** hufika baadaye, lakini ikiisha kuwepo hakuna anayeipinga. Leja yenye ucheleweshaji mdogo ni uchanganuzi, na leja iliyokamilishwa ni risiti. Hali ya Usalama ni sawa na kituo cha usambazaji kukataa kulipa kwa kutegemea uchanganuzi pekee wakati risiti zilizotiwa saini zimeacha kufika.

## Hali ya Crosslink

Crosslink bado ni pendekezo. Shielded Labs' [Crosslink Maswali Yanayoulizwa Mara kwa Mara](https://shieldedlabs.net/crosslink-faq/) yanasema kwamba “ingehitaji kupitia mchakato wa kawaida wa utawala wa Zcash” kabla ya kuanza kutumika kwenye mainnet.

Kilichopo leo ni **Feature Net**: mtandao wa majaribio unaoendeshwa na Shielded Labs, wenye sarafu yake ya majaribio, cTAZ, ambapo mtu yeyote anaweza kuchimba, kuweka sarafu na kuendesha mthibitishaji wa mwisho. [Toleo la 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), lililotolewa tarehe 1 Oktoba 2026, lilianza kama mfumo wa thibitisho la kazi pekee na likawasha Crosslink kwa hatua: uwekaji wa sarafu kuanzia block 20,736, orodha ya kwanza ya wathibitishaji wa mwisho ilichukuliwa kwenye block 34,560, na ukamilishaji wa BFT ulianza kwenye block 36,288. Matoleo ya baadaye husasisha mtandao huohuo: [toleo la 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) kwenye urefu wa PoW 55,296, [toleo la 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 Novemba 2026) kwenye urefu wa 165,000, na [toleo la 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 Novemba 2026) kwenye block 189,000. Matoleo [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 Novemba), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 Desemba), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 Desemba) na [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 Desemba 2026) yalifuata kwenye mtandao huohuo bila urefu mpya wa uboreshaji, na kila toleo linaweza kuwasiliana na nodes zinazotumia toleo lililotangulia. Toleo la 22 husasisha hifadhidata ya node linapoanza kwa mara ya kwanza, kwa hiyo tengeneza nakala rudufu kabla ya kusasisha. Litasimama kwenye block 342,376, karibu na tarehe 7 Januari 2027. Kuanzia [toleo la 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), kila toleo huacha kufanya kazi wiki mbili baada ya kutolewa, kwa hiyo tumia kila mara [toleo jipya zaidi](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest).

Mambo machache kwenye ukurasa huu yamebadilika tangu ulipoandikwa:

- **Jukumu linaloitwa mwanadhibitishaji hapa huitwa mthibitishaji wa mwisho** kwenye programu na maelezo ya matoleo ya Shielded Labs. Wanaoweka sarafu hukabidhi sarafu zao kwa mthibitishaji wa mwisho, na wathibitishaji wa mwisho wenye sarafu nyingi zaidi zilizowekwa hupiga kura za kukamilisha blocks.
- **Msimbo umehamishwa.** Hifadhi ya zebra-crosslink ilisitishwa tarehe 12 Novemba 2026. Matoleo ya Feature Net hutolewa kutoka [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), na muundo umeelezwa kwenye kitabu cha [Crosslink](https://shieldedlabs.github.io/crosslink_book/).
- **Uwekaji wa sarafu hutumia bwawa la Ironwood.** Maswali Yanayoulizwa Mara kwa Mara ya [Crosslink](https://shieldedlabs.net/crosslink-faq/) bado yanasema kwamba wamiliki huweka sarafu kutoka Orchard, lakini Orchard imekuwa ya matumizi ya sarafu pekee tangu [Ironwood](/zcash-tech/ironwood) ilipoanza kutumika, na Shielded Labs imethibitisha kwamba uwekaji wa sarafu sasa hufanyika kutoka Ironwood. Wanaoweka sarafu hufichua ukubwa wa hisa yao pekee, ukizungushwa hadi nguvu za 10.
- **Mgawanyo wa zawadi umewekwa kwenye pendekezo la sasa,** hauingizwe kwa hatua baada ya muda: 40% kwa wachimbaji, 40% kwa zawadi za thibitisho la hisa (hugawanywa kwa uwiano wa 90/10 kati ya wanaoweka sarafu na wathibitishaji wa mwisho, yaani 36% na 4%), na 20% kwa Mfuko wa Maendeleo. Hakuna sarafu mpya zinazoundwa.
- **Muda wa ukamilishaji haujaamuliwa.** Takriban blocks 10 ni mfano unaofaa, lakini Shielded Labs haijaweka idadi maalumu. Crosslink imeundwa kwanza kama utaratibu wa usalama; ukamilishaji wa haraka unakaribishwa lakini ni jambo la pili.
- **Wanaoweka sarafu hushughulikia wathibitishaji wa mwisho wanaofanya vibaya.** Muundo huu hutegemea uchomaji unaoanzishwa na watumiaji: watumiaji wanaweza kuratibu hard fork itakayochoma sarafu zote zilizokabidhiwa kwa mthibitishaji wa mwisho anayefanya vibaya, hivyo wanaoweka sarafu hushiriki wajibu wa mthibitishaji wa mwisho wanayemchagua. Shielded Labs imeandaa kipengele kwenye programu yake ili kurahisisha uratibu huo.

Mambo haya yalihakikiwa na Shielded Labs mnamo Desemba 2026 na pia yameelezwa katika [maelezo ya jukwaani yaliyopitiwa na Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102).

Ili kuijaribu, fuata mwongozo wa [Crosslink Feature Net](/guides/crosslink-feature-net). Ili kutazama mtandao bila kuendesha chochote, fungua kichupo cha Crosslink kwenye [ZecHub Vifaa](https://zechub.wiki/tools?tool=crosslink).

## Maana yake kwa wachimbaji

Chini ya pendekezo la sasa, wachimbaji wangepokea 40% ya zawadi ya kila block, huku 40% nyingine ikienda kwa zawadi za thibitisho la hisa (36% kwa wanaoweka sarafu, 4% kwa wathibitishaji wa mwisho) na 20% kwa Mfuko wa Maendeleo. Zawadi hutokana na utoaji uliopo, kwa hiyo kikomo cha milioni 21 hakibadiliki. Wachimbaji huendelea kutoa blocks. Mtu yeyote, wakiwemo wachimbaji, anaweza pia kuweka sarafu ZEC au kuendesha mthibitishaji wa mwisho. PoW yenyewe haiondoki: hata katika Hali ya Usalama, uchimbaji huendelea.

## Makosa ya kawaida

- **Kudhani kuwa tayari inatumika.** Ni pendekezo lenye mtandao wa majaribio, si kanuni ya mainnet.
- **Kudhani PoS inachukua nafasi ya uchimbaji.** Ni mfumo mseto. Utoaji wa blocks za PoW huendelea sambamba na uthibitishaji unaotegemea sarafu zilizowekwa.
- **Kuelewa ukamilishaji kama uthibitishaji wa haraka.** Ukamilishaji huongeza usalama dhidi ya kurudishwa nyuma, si kasi. Leja yenye ucheleweshaji mdogo ndiyo mtazamo wa haraka.
- **Kuchanganya leja hizo mbili.** `LOG_ba` si mnyororo tofauti: huongeza blocks zisizozidi *L* kwenye leja iliyokamilishwa.

## Kurasa zinazohusiana

- [Crosslink Feature Net](/guides/crosslink-feature-net): sakinisha programu ya kompyuta, weka sarafu kwa mthibitishaji wa mwisho na uangalie nafasi yako.
- [Zebra Full Node](/zcash-tech/zebra-full-node): mteja Crosslink 2* umepangwa kuunganishwa ndani yake.
- [Nodes Kamili](/zcash-tech/full-nodes): jinsi nodes zinavyothibitisha kanuni za makubaliano leo.
- [Maboresho ya Mtandao](/start-here/network-upgrades): jinsi mabadiliko ya kanuni za makubaliano yanavyofikia mtandao.
- [Zcash Sera ya Fedha](/start-here/zcash-monetary-policy): muundo wa zawadi za block ambao Crosslink ungeugawa upya.

## Rasilimali

- [Crosslink: Feature Net unaotoa motisha (Jukwaa la Jumuiya la Zcash)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink kwenye Shielded Labs](https://shieldedlabs.net/crosslink/) na matoleo ya [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Kitabu cha Crosslink](https://shieldedlabs.github.io/crosslink_book/)

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
     <iframe
       className="w-full h-full"
       src="https://www.youtube.com/embed/O4wQi_i7k0I"
       title="Crosslink"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       allowFullScreen
       loading="lazy"
     />
</div>
