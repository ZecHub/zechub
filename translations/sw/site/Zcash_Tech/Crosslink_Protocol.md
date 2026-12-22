<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Itifaki ya Crosslink

Crosslink ni muundo unaopendekezwa kwa hatua inayofuata ya makubaliano ya Zcash: mchanganyiko wa Thibitisho la Uthibitishaji kwa Kazi (Proof-of-Work, PoW) na Thibitisho la Uthibitishaji kwa Kuweka Sarafu (Proof-of-Stake, PoS). Wachimbaji huendelea kutengeneza block, na kundi la wathibitishaji walioweka sarafu huongeza safu ya pili inayofanya block kuwa za mwisho. Unaendelezwa na Shielded Labs.

> **Hali:** Crosslink ni pendekezo. Haijatumika kwenye mainnet ya Zcash na ingehitaji kwanza kupitia mchakato wa kawaida wa utawala wa Zcash. Kwa sasa inafanya kazi kwenye Shielded Labs' Feature Net, mtandao wa majaribio wa umma.

## Kwa muhtasari

| | |
|---|---|
| **Ni nini** | Muundo mseto wa PoW/PoS unaounganisha PoW na itifaki ya Uvumilivu dhidi ya Hitilafu za Byzantine (BFT) |
| **Dhamana kuu** | Uhakika wa ukamilishaji mradi PoW au PoS ibaki salama |
| **Leja mbili** | Leja iliyokamilishwa (`LOG_fin`) na leja yenye ucheleweshaji mdogo (`LOG_ba`) |
| **Hali ya usalama wa dharura** | Hali ya Usalama husitisha shughuli za kiuchumi ikiwa ukamilishaji utachelewa sana |
| **Nani anayeijenga** | Shielded Labs, pamoja na washirika kama ZODL |
| **Inafanya kazi wapi** | Crosslink Feature Net (mtandao wa majaribio) |

## Kwa nini muundo mseto

- **Utegemezi mdogo kwa vifaa vya uchimbaji.** Kuweka sarafu huruhusu wamiliki wengi zaidi wa sarafu kusaidia kulinda mtandao, badala ya waendeshaji maalumu wa ASIC pekee.
- **Usalama imara zaidi.** Wathibitishaji walioweka sarafu huongeza ulinzi dhidi ya upangaji upya wa mnyororo na mashambulizi ya 51%.
- **Matumizi madogo ya nishati.** Sehemu ya usalama huhamishwa kutoka kwenye ukokotoaji kwenda kwenye sarafu zilizowekwa.
- **Njia ya hatua kwa hatua.** Muundo mseto ni hatua ya kwanza kuelekea PoS kamili. Unaruhusu uchimbaji na uwekaji wa sarafu kuwepo pamoja, na hupunguza hatari huku kiasi cha sarafu zilizowekwa na imani kwa wathibitishaji vikiongezeka. Ethereum imetumia mbinu inayofanana katika uzalishaji.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Jinsi unavyofanya kazi

Crosslink huipa Zcash mitazamo miwili ya mnyororo uleule:

- **Leja iliyokamilishwa (`LOG_fin`).** Block inapokuwa ndani yake, haitarejeshwa nyuma mradi itifaki ya BFT au mnyororo wa PoW ubaki salama. Huendelea kufanya kazi hata wakati mtandao umegawanyika, kwa ucheleweshaji uliozidi kidogo mara mbili ya blockchain ya sasa ya Zcash kwa uthibitisho unaolingana.
- **Leja yenye ucheleweshaji mdogo (`LOG_ba`).** Mtazamo wa kasi. Hupanua leja iliyokamilishwa kwa block zisizozidi *L*, na usalama na ucheleweshaji wake si duni kuliko hali ya sasa ya Zcash. Katika muundo rahisi wa Crosslink 2*, ni mnyororo wa PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Vithibitishaji vya mwisho.** Wathibitishaji wanaoitwa vithibitishaji vya mwisho huidhinisha block kwa kutia saini, kwa kuzingatia ZEC zilizowekwa. Wanaoweka sarafu hukabidhi sarafu kwa kithibitishaji cha mwisho, na vithibitishaji vya mwisho vilivyo na kiasi kikubwa zaidi cha sarafu iliyowekwa hupiga kura ya kukamilisha block. Nyaraka za zamani huviita wathibitishaji wa notari. Awamu za mwanzo hutumia kundi lisilobadilika, na awamu za baadaye huzichagua kwa kuzingatia kiasi cha sarafu zilizowekwa.

**Crosslink 2.** Muundo huu rahisi unaunganisha wapendekezaji wa BFT na wachimbaji. Hilo humaanisha mabadiliko machache ya kimuundo na huruhusu safu ya BFT ya “dummy”, jambo linalorahisisha kuunda mfano wa awali na kuutekeleza.

### Hali ya Usalama

Ikiwa leja iliyokamilishwa itachelewa kwa zaidi ya block *L* nyuma ya leja yenye ucheleweshaji mdogo, Crosslink huingia kwenye **Hali ya Usalama**. Uzalishaji wa block za PoW huendelea, kwa hiyo usalama wa msingi hudumishwa, lakini shughuli za kiuchumi husitishwa hadi ukamilishaji ulingane. Hii hulinda dhidi ya leja ya kasi kwenda mbele sana kuliko hali ya ukamilishaji, na husaidia kurejesha mfumo baada ya matukio yasiyo ya kawaida kama vile shambulio kubwa.

## Mfano wa kufananisha

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Huduma ya vifurushi hutoa hati mbili kwa ajili ya uwasilishaji mmoja. **Rekodi ya ufuatiliaji** huonekana haraka na wakati mwingine hurekebishwa. **Risiti ya uwasilishaji iliyotiwa saini** hufika baadaye, lakini ikiishapatikana hakuna anayebishia uhalali wake. Leja yenye ucheleweshaji mdogo ni rekodi ya ufuatiliaji, na leja iliyokamilishwa ni risiti. Hali ya Usalama ni kama kituo cha usambazaji kukataa kulipa kwa kutegemea rekodi pekee wakati risiti zilizotiwa saini zimeacha kufika.

## Hali ya Crosslink

Crosslink bado ni pendekezo. Shielded Labs' [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) inasema kwamba “ingehitaji kupitia mchakato wa kawaida wa utawala wa Zcash” kabla ya kuanza kutumika kwenye mainnet.

Kilichopo leo ni **Feature Net**: mtandao wa majaribio unaoendeshwa na Shielded Labs, wenye sarafu yake ya majaribio, cTAZ, ambako mtu yeyote anaweza kuchimba, kuweka sarafu na kuendesha kithibitishaji cha mwisho. Umejengwa kutokana na [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), na matoleo mapya yenye nambari hutolewa kila baada ya wiki chache. Toleo la 16 ndilo lilikuwa toleo thabiti la hivi karibuni tarehe 2 Novemba 2026, na Toleo la 17 lilikuwa katika hatua ya kabla ya kutolewa tarehe 5 Novemba, likiwa na uboreshaji wa mtandao wa Feature Net uliopangwa.

Kila toleo huanza kama uthibitishaji wa kazi wa kawaida kisha huwasha Crosslink kwa hatua: kwanza uwekaji wa sarafu, kisha kundi la kwanza la vithibitishaji vya mwisho, halafu ukamilishaji wa BFT. Urefu halisi wa block hubadilika kutoka toleo moja hadi jingine, kwa hiyo soma maelezo ya toleo kabla ya kujiunga.

Kuwasha Crosslink kwenye mainnet pia kungehitaji mabadiliko ya makubaliano (kufafanua mgawanyo wa sarafu zilizowekwa na kusasisha kanuni za mtandao kwa makubaliano mseto), muundo wa zawadi uliobadilishwa na utoaji wa hatua kwa hatua. Mfano wa awali upo kwenye hazina ya [zebra-crosslink repository](https://github.com/ShieldedLabs/zebra-crosslink) na [kitabu chake](https://shieldedlabs.github.io/zebra-crosslink/). Muundo wa sasa upo kwenye [Crosslink kitabu](https://shieldedlabs.github.io/crosslink_book/).

Ili kujaribu, fuata mwongozo wa [Crosslink Feature Net](/guides/crosslink-feature-net). Ili kutazama mtandao bila kuendesha chochote, fungua kichupo cha Crosslink kwenye [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink).

## Maana yake kwa wachimbaji

Baada ya muda, sehemu inayoongezeka ya zawadi ya block ingeenda kwa wanaoweka sarafu, kwa hiyo wachimbaji wa PoW wangepata kidogo zaidi. Muundo huu unaleta mabadiliko hayo hatua kwa hatua, ili wachimbaji wapate muda wa kuzoea, kwa mfano kwa kuweka sarafu au kushiriki katika majukumu mengine ya mtandao. PoW yenyewe haiondoki: hata katika Hali ya Usalama, uchimbaji huendelea.

## Makosa ya kawaida

- **Kuchukulia kuwa tayari inatumika.** Ni pendekezo lenye mtandao wa majaribio, si kanuni ya mainnet.
- **Kudhani PoS inachukua nafasi ya uchimbaji.** Ni muundo mseto. Uzalishaji wa block za PoW huendelea sambamba na uthibitishaji unaotegemea sarafu zilizowekwa.
- **Kuelewa ukamilishaji kama uthibitisho wa haraka zaidi.** Ukamilishaji huongeza usalama dhidi ya kurejesha nyuma, si kasi. Leja yenye ucheleweshaji mdogo ndiyo mtazamo wa kasi.
- **Kuchanganya leja hizo mbili.** `LOG_ba` si mnyororo tofauti: hupanua leja iliyokamilishwa kwa block zisizozidi *L*.

## Kurasa zinazohusiana

- [Crosslink Feature Net](/guides/crosslink-feature-net): sakinisha programu ya kompyuta, weka sarafu kwa kithibitishaji cha mwisho na uangalie nafasi yako.
- [Zebra Full Node](/zcash-tech/zebra-full-node): mteja ambaye Crosslink 2* imepangwa kuunganishwa naye.
- [Full Nodes](/zcash-tech/full-nodes): jinsi node zinavyothibitisha kanuni za makubaliano leo.
- [Network Upgrades](/start-here/network-upgrades): jinsi mabadiliko ya kanuni za makubaliano yanavyofikishwa kwenye mtandao.
- [Zcash Sera ya Fedha](/start-here/zcash-monetary-policy): muundo wa zawadi ya block ambao Crosslink ingegawa upya.

## Rasilimali

- [Crosslink: Feature Net wenye motisha (Zcash Jukwaa la Jumuiya)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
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
