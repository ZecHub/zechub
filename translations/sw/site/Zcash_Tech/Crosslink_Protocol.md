<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Itifaki ya Crosslink

Crosslink ni muundo uliopendekezwa wa hatua inayofuata ya makubaliano [consensus] ya Zcash: mseto wa Uthibitisho wa Kazi (Proof-of-Work, PoW) na Uthibitisho wa Hisa (Proof-of-Stake, PoS). Wachimbaji [miners] wanaendelea kuzalisha block, na kundi la wathibitishaji walioweka sarafu huongeza safu ya pili inayofanya block kuwa za mwisho. Inatengenezwa na Shielded Labs.

> **Hali:** Crosslink ni pendekezo. Haijaanza kutumika kwenye mainnet ya Zcash na ingebidi ipitie kwanza mchakato wa kawaida wa utawala [governance] wa Zcash. Leo inaendeshwa kwenye Feature Net ya Shielded Labs, mtandao wa majaribio wa umma.

## Kwa muhtasari

| | |
|---|---|
| **Ni nini** | Muundo mseto wa PoW/PoS unaounganisha PoW na itifaki ya Uvumilivu wa Hitilafu za Byzantine (BFT) |
| **Dhamana kuu** | Ukamilifu wa uhakika mradi ama PoW au PoS ibaki salama |
| **Daftari mbili** | Daftari lililofanywa kuwa la mwisho (`LOG_fin`) na daftari lenye muda mfupi zaidi wa kusubiri (`LOG_ba`) |
| **Utaratibu wa usalama** | Hali ya Usalama husimamisha shughuli za kiuchumi ikiwa ukamilifu unabaki nyuma kupita kiasi |
| **Mgawanyo wa zawadi (pendekezo la sasa)** | 40% wachimbaji / 40% PoS (36% wawekaji sarafu, 4% vithibitishaji vya mwisho) / 20% Mfuko wa Maendeleo |
| **Nani anayeijenga** | Shielded Labs, pamoja na washirika kama ZODL |
| **Inapoendeshwa** | Feature Net ya Crosslink (mtandao wa majaribio) |

## Kwa nini muundo mseto

- **Utegemezi mdogo wa vifaa vya uchimbaji.** Kuweka sarafu huruhusu wamiliki wengi zaidi wa sarafu kusaidia kuulinda mtandao, badala ya waendeshaji wa ASIC waliobobea pekee.
- **Usalama imara zaidi.** Wathibitishaji walioweka sarafu huongeza ulinzi dhidi ya upangaji upya wa mnyororo [chain reorganization] na mashambulizi ya 51%.
- **Matumizi madogo ya nishati.** Sehemu ya usalama huhama kutoka kwenye ukokotoaji hadi kwenye hisa.
- **Njia ya taratibu.** Mseto ni hatua ya kwanza kuelekea PoS kamili. Huruhusu uchimbaji na kuweka sarafu kuwepo pamoja, na hupunguza hatari huku hisa ya wathibitishaji na imani vikiongezeka. Ethereum imetumia mbinu inayofanana katika uzalishaji.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Jinsi inavyofanya kazi

Crosslink huipa Zcash mitazamo miwili ya mnyororo uleule:

- **Daftari lililofanywa kuwa la mwisho (`LOG_fin`).** Block inapokuwa ndani yake, haitarudishwa nyuma, mradi ama itifaki ya BFT au mnyororo wa PoW ubaki salama. Hubaki ikifanya kazi hata wakati wa migawanyiko ya mtandao, kwa muda wa kusubiri unaozidi kidogo mara mbili ya blockchain ya sasa ya Zcash kwa uthibitisho sawa.
- **Daftari lenye muda mfupi zaidi wa kusubiri (`LOG_ba`).** Mtazamo wa haraka. Hupanua daftari lililofanywa kuwa la mwisho kwa block zisizozidi *L*, na usalama na muda wake wa kusubiri si duni kuliko wa Zcash leo. Katika muundo uliorahisishwa wa Crosslink 2*, ni mnyororo wa PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Vithibitishaji vya mwisho.** Wathibitishaji wanaoitwa vithibitishaji vya mwisho husaini block kulingana na ZEC iliyowekwa sarafu. Wawekaji sarafu hukabidhi sarafu kwa kithibitishaji cha mwisho, na vithibitishaji vya mwisho vyenye hisa kubwa zaidi hupiga kura ili kufanya block kuwa za mwisho. Nyaraka za zamani huwaita notaries. Awamu za mwanzo hutumia seti isiyobadilika, na awamu za baadaye huwachagua kwa hisa.

**Crosslink 2.** Muundo huu uliorahisishwa unaunganisha wapendekezaji wa BFT na wachimbaji. Hii inamaanisha mabadiliko machache ya kimuundo na huruhusu safu ya BFT ya “bandia”, ambayo hurahisisha kutengeneza mfano wa awali na kupeleka.

### Hali ya Usalama

Ikiwa daftari lililofanywa kuwa la mwisho linabaki nyuma ya daftari lenye muda mfupi zaidi wa kusubiri kwa block zaidi ya *L*, Crosslink huingia katika **Hali ya Usalama**. Uzalishaji wa block za PoW unaendelea, hivyo usalama wa msingi unabaki, lakini shughuli za kiuchumi husimama hadi ukamilifu upate kasi. Hii hulinda dhidi ya daftari la haraka kwenda mbele sana kuliko kile kilicho cha mwisho, na huunga mkono urejeshaji kutokana na matukio ya kipekee kama shambulio kubwa.

## Mfano wa kulinganisha

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Huduma ya vifurushi hutoa hati mbili kwa uwasilishaji mmoja. **Uchanganuzi wa ufuatiliaji** huonekana haraka na mara nyingine husahihishwa. **Risiti ya uwasilishaji iliyotiwa sahihi** hufika baadaye, lakini ikishakuwepo hakuna anayeipinga. Daftari lenye muda mfupi zaidi wa kusubiri ni uchanganuzi huo na daftari lililofanywa kuwa la mwisho ni risiti hiyo. Hali ya Usalama ni ghala kukataa kulipa kwa kutegemea uchanganuzi pekee wakati risiti zilizotiwa sahihi zimeacha kufika.

## Nafasi ya Crosslink

Crosslink bado ni pendekezo. Maswali Yanayoulizwa Mara kwa Mara ya Shielded Labs kuhusu [Crosslink](https://shieldedlabs.net/crosslink-faq/) yanasema kuwa “ingehitaji kupita katika mchakato wa kawaida wa utawala wa Zcash” kabla ya kuanza kutumika kwenye mainnet.

Kinachopatikana leo ni **Feature Net**: mtandao wa majaribio unaoendeshwa na Shielded Labs, wenye sarafu yake ya majaribio, cTAZ, ambako mtu yeyote anaweza kuchimba, kuweka sarafu na kuendesha kithibitishaji cha mwisho. [Toleo la 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), lililotolewa tarehe 1 Oktoba 2026, lilianza kama uthibitisho wa kazi wa kawaida na kuwasha Crosslink kwa hatua: kuweka sarafu kuanzia block 20,736, orodha ya kwanza ya vithibitishaji vya mwisho ikichukuliwa kwenye block 34,560, na ukamilifu wa BFT kuanzia block 36,288. Matoleo ya baadaye huboresha mtandao huohuo: [toleo la 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) kwenye urefu wa PoW wa 55,296, [toleo la 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 Novemba 2026) kwenye urefu wa 165,000, na [toleo la 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 Novemba 2026) kwenye block 189,000. Matoleo [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 Novemba), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 Desemba), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 Desemba) na [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 Desemba 2026) yalifuata kwenye mtandao huohuo bila urefu mpya wa maboresho, kila moja likiwa na uwezo wa kuwasiliana na node za toleo lililotangulia. Toleo la 22 huboresha hifadhidata ya node mara ya kwanza linapoanza, kwa hivyo hifadhi nakala rudufu kabla ya kusasisha. Husimama kwenye block 342,376, karibu tarehe 7 Januari 2027. Kuanzia [toleo la 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), kila toleo huacha kufanya kazi wiki mbili baada ya kutolewa, kwa hivyo endesha kila wakati [toleo jipya zaidi](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest).

Mambo machache kwenye ukurasa huu yamebadilika tangu ulipoandikwa:

- **Jukumu linaloitwa notary hapa linaitwa finalizer** katika programu na maelezo ya matoleo ya Shielded Labs. Wawekaji sarafu hukabidhi sarafu kwa kithibitishaji cha mwisho, na vithibitishaji vya mwisho vyenye hisa kubwa zaidi hupiga kura ili kufanya block kuwa za mwisho.
- **Msimbo umehamishwa.** Hazina ya zebra-crosslink ilistaafishwa tarehe 12 Novemba 2026. Matoleo ya Feature Net hutoka kwenye [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), na muundo umeelezwa katika kitabu cha [Crosslink](https://shieldedlabs.github.io/crosslink_book/).
- **Kuweka sarafu hutumia bwawa la Ironwood.** Maswali Yanayoulizwa Mara kwa Mara ya [Crosslink](https://shieldedlabs.net/crosslink-faq/) bado yanasema wamiliki huweka sarafu kutoka Orchard, lakini Orchard imekuwa ya matumizi ya kutuma pekee tangu [Ironwood](/zcash-tech/ironwood) ilipoanza kutumika, na Shielded Labs imethibitisha kuwa kuweka sarafu sasa hufanyika kutoka Ironwood. Wawekaji sarafu hufichua ukubwa wa hisa yao pekee, uliokadiriwa hadi nguvu za 10.
- **Mgawanyo wa zawadi umewekwa katika pendekezo la sasa,** si kuanzishwa kwa awamu baada ya muda: 40% kwa wachimbaji, 40% kwa zawadi za uthibitisho wa hisa (zimegawanywa 90/10 kati ya wawekaji sarafu na vithibitishaji vya mwisho, hivyo 36% na 4%), na 20% kwa Mfuko wa Maendeleo. Hakuna sarafu mpya zinazoundwa.
- **Muda wa ukamilifu haujaamuliwa.** Kitu kama block 10 ni mfano wa busara, lakini Shielded Labs haijajitolea kwa idadi. Crosslink imejengwa kwanza kama utaratibu wa usalama; ukamilifu wa haraka zaidi unakaribishwa lakini ni wa pili.
- **Vithibitishaji vya mwisho vinavyojiendesha vibaya hushughulikiwa na watumiaji.** Muundo hutegemea kukata kwa hisa kunakoanzishwa na watumiaji: watumiaji wanaweza kuratibu hard fork inayochoma hisa yote iliyokabidhiwa kwa kithibitishaji cha mwisho kinachojiendesha vibaya, hivyo wawekaji sarafu hushiriki wajibu kwa kithibitishaji cha mwisho wanachochagua. Shielded Labs imetayarisha kipengele katika programu yake ili kurahisisha uratibu huo.

Hoja hizi zilichunguzwa pamoja na Shielded Labs mnamo Desemba 2026 na pia zimeelezwa katika [maelezo ya jukwaani yaliyopitiwa na Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102).

Ili kuijaribu, fuata mwongozo wa [Crosslink Feature Net](/guides/crosslink-feature-net). Ili kutazama mtandao bila kuendesha chochote, fungua kichupo cha Crosslink kwenye Vifaa vya [ZecHub](https://zechub.wiki/tools?tool=crosslink).

## Maana yake kwa wachimbaji

Chini ya pendekezo la sasa, wachimbaji wangepokea 40% ya kila zawadi ya block, huku 40% nyingine ikienda kwa zawadi za uthibitisho wa hisa (36% kwa wawekaji sarafu, 4% kwa vithibitishaji vya mwisho) na 20% kwa Mfuko wa Maendeleo. Zawadi hutoka kwenye utoaji uliopo, kwa hivyo kikomo cha milioni 21 hakibadiliki. Wachimbaji wanaendelea kuzalisha block. Mtu yeyote, wakiwemo wachimbaji, anaweza pia kuweka sarafu ZEC au kuendesha kithibitishaji cha mwisho. PoW yenyewe haitoweki: hata katika Hali ya Usalama, uchimbaji unaendelea.

## Makosa ya kawaida

- **Kuichukulia kama inatumika.** Ni pendekezo lenye mtandao wa majaribio, si kanuni ya mainnet.
- **Kudhani PoS inachukua nafasi ya uchimbaji.** Ni mseto. Uzalishaji wa block za PoW unaendelea sambamba na uthibitishaji kwa hisa.
- **Kusoma ukamilifu kama uthibitisho wa haraka.** Ukamilifu huongeza usalama dhidi ya kurudishwa nyuma, si kasi. Daftari lenye muda mfupi zaidi wa kusubiri ndilo mtazamo wa haraka.
- **Kuchanganya daftari mbili.** `LOG_ba` si mnyororo tofauti: hupanua daftari lililofanywa kuwa la mwisho kwa block zisizozidi *L*.

## Kurasa zinazohusiana

- [Crosslink Feature Net](/guides/crosslink-feature-net): sakinisha programu ya desktop, weka sarafu kwa kithibitishaji cha mwisho na uangalie nafasi yako.
- [Zebra Full Node](/zcash-tech/zebra-full-node): mteja ambao Crosslink 2* imepangwa kujumuishwa ndani yake.
- [Full Nodes](/zcash-tech/full-nodes): jinsi node zinavyothibitisha kanuni za makubaliano leo.
- [Maboresho ya Mtandao](/start-here/network-upgrades): jinsi mabadiliko ya kanuni za makubaliano yanavyofikia mtandao.
- [Zcash Sera ya Fedha](/start-here/zcash-monetary-policy): muundo wa zawadi za block ambao Crosslink ingegawa upya.

## Rasilimali

- [Crosslink: Feature Net yenye motisha (Zcash Jukwaa la Jamii)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink katika Shielded Labs](https://shieldedlabs.net/crosslink/) na matoleo ya [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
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
