<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslink Itifaki

Crosslink ni muundo unaopendekezwa kwa hatua inayofuata ya makubaliano [consensus] ya Zcash: mseto wa thibitisho la kazi (Proof-of-Work, PoW) na thibitisho la kuweka sarafu (Proof-of-Stake, PoS). Wachimbaji [miners] wanaendelea kutengeneza blocks, huku kundi la wathibitishaji walioweka sarafu likiongeza tabaka la pili linalofanya blocks kuwa za mwisho. Imetengenezwa na Shielded Labs.

> **Hali:** Crosslink ni pendekezo. Haijawashwa kwenye mainnet ya Zcash, na ingehitaji kwanza kupitia mchakato wa kawaida wa utawala wa Zcash. Kwa sasa inaendeshwa kwenye Shielded Labs' Feature Net, mtandao wa majaribio wa umma.

## Kwa muhtasari

| | |
|---|---|
| **Ni nini** | Muundo mseto wa PoW/PoS unaounganisha PoW na itifaki ya Uvumilivu wa Makosa ya Byzantine (Byzantine Fault Tolerance, BFT) |
| **Dhamana kuu** | Uhakika wa kukamilika [assured finality] mradi tu PoW au PoS ibaki salama |
| **Rejesta mbili** | Rejesta iliyokamilishwa (`LOG_fin`) na rejesta yenye muda mfupi zaidi wa kusubiri (`LOG_ba`) |
| **Hatua ya kujikinga** | Hali ya Usalama husitisha shughuli za kiuchumi iwapo kukamilika kutachelewa kupita kiasi |
| **Anayeijenga** | Shielded Labs, pamoja na washirika kama vile ZODL |
| **Inapoendeshwa** | Crosslink Feature Net (mtandao wa majaribio) |

## Kwa nini muundo mseto

- **Kutegemea kidogo vifaa vya uchimbaji.** Kuweka sarafu kunawaruhusu wamiliki wengi zaidi wa sarafu kusaidia kulinda mtandao, badala ya waendeshaji maalumu wa ASIC pekee.
- **Usalama imara zaidi.** Wathibitishaji walioweka sarafu huongeza ulinzi dhidi ya kupangwa upya kwa mnyororo na mashambulizi ya 51%.
- **Matumizi madogo ya nishati.** Sehemu ya usalama huhamishwa kutoka kwenye ukokotoaji hadi kwenye sarafu zilizowekwa.
- **Njia ya hatua kwa hatua.** Muundo mseto ni hatua ya kwanza kuelekea PoS pekee. Unaruhusu uchimbaji na uwekaji wa sarafu kuendelea sambamba, na kupunguza hatari huku kiasi cha sarafu zilizowekwa na imani ya wathibitishaji vikiongezeka. Ethereum imeendesha mbinu kama hiyo katika mazingira ya uzalishaji.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Jinsi inavyofanya kazi

Crosslink huipa Zcash mitazamo miwili ya mnyororo uleule:

- **Rejesta iliyokamilishwa (`LOG_fin`).** Block ikiingizwa humo, haitarejeshwa nyuma mradi tu itifaki ya BFT au mnyororo wa PoW ubaki salama. Huendelea kufanya kazi hata mtandao unapogawanyika, huku muda wake wa kusubiri ukiwa zaidi kidogo ya mara mbili ya blockchain ya sasa ya Zcash kwa uthibitisho ulio sawa.
- **Rejesta yenye muda mfupi zaidi wa kusubiri (`LOG_ba`).** Huu ndio mtazamo wa haraka. Hupanua rejesta iliyokamilishwa kwa blocks zisizozidi *L*, na usalama na muda wake wa kusubiri si duni kuliko wa Zcash wa sasa. Katika muundo rahisi wa Crosslink 2*, ni mnyororo wa PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Vithibitishaji vya mwisho.** Wathibitishaji wanaoitwa vithibitishaji vya mwisho huidhinisha blocks kwa kutegemea ZEC zilizowekwa. Wanaoweka sarafu hukabidhi sarafu kwa kithibitishaji cha mwisho, na vithibitishaji vya mwisho vilivyo na kiasi kikubwa zaidi cha sarafu zilizowekwa hupiga kura ya kukamilisha blocks. Nyaraka za zamani huviita wathibitishaji wa notari. Awamu za mwanzo hutumia kundi lisilobadilika, na awamu za baadaye huzichagua kulingana na kiasi cha sarafu zilizowekwa.

**Crosslink 2.** Muundo huu rahisi unaunganisha wapendekezaji wa BFT na wachimbaji. Hii humaanisha mabadiliko machache zaidi ya kimuundo, na huruhusu tabaka la BFT la “dummy”, jambo linalorahisisha kutengeneza mfano wa awali na kuusambaza.

### Hali ya Usalama

Rejesta iliyokamilishwa ikibaki nyuma ya rejesta yenye muda mfupi zaidi wa kusubiri kwa zaidi ya blocks *L*, Crosslink huingia katika **Hali ya Usalama**. Uzalishaji wa blocks za PoW huendelea, kwa hiyo usalama wa msingi hudumishwa, lakini shughuli za kiuchumi husitishwa hadi rejesta ikamilike. Hii huzuia rejesta ya haraka kusonga mbele sana kuliko kile kilichokamilishwa, na husaidia kurejesha hali ya kawaida baada ya matukio yasiyo ya kawaida kama vile shambulio kubwa.

## Mfano wa kufananisha

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Huduma ya kusafirisha vifurushi hutoa nyaraka mbili za uwasilishaji mmoja. **Uchanganuzi wa ufuatiliaji** huonekana haraka na wakati mwingine hurekebishwa. **Risiti ya uwasilishaji iliyotiwa saini** hufika baadaye, lakini ikiisha kuwepo hakuna anayeipinga. Rejesta yenye muda mfupi zaidi wa kusubiri ni uchanganuzi, na rejesta iliyokamilishwa ni risiti. Hali ya Usalama ni kama kituo cha usambazaji kinachokataa kulipa kwa kutegemea uchanganuzi pekee wakati risiti zilizotiwa saini zimeacha kufika.

## Hali ya Crosslink

Crosslink bado ni pendekezo. FAQ ya Shielded Labs' [Crosslink](https://shieldedlabs.net/crosslink-faq/) inasema kwamba “ingehitaji kupitia mchakato wa kawaida wa utawala wa Zcash” kabla ya kuwashwa kwenye mainnet.

Kilichopo kwa sasa ni **Feature Net**: mtandao wa majaribio unaoendeshwa na Shielded Labs, wenye sarafu yake ya majaribio, cTAZ, ambapo mtu yeyote anaweza kuchimba, kuweka sarafu na kuendesha kithibitishaji cha mwisho. Umejengwa kutoka [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), na matoleo mapya yenye nambari hutolewa kila baada ya wiki chache. Toleo la 16 lilikuwa toleo thabiti la hivi karibuni zaidi tarehe 2 Novemba 2026, na Toleo la 17 lilikuwa katika hatua ya kabla ya kutolewa tarehe 5 Novemba, likiwa na uboreshaji wa mtandao wa Feature Net uliopangwa.

Kila toleo huanza kama thibitisho la kazi pekee, kisha huwasha Crosslink kwa hatua: kwanza uwekaji wa sarafu, halafu kundi la kwanza la vithibitishaji vya mwisho, na hatimaye ukamilishaji wa BFT. Urefu hususa wa block hubadilika kutoka toleo moja hadi jingine, kwa hiyo soma maelezo ya toleo kabla ya kujiunga.

Kuwasha Crosslink kwenye mainnet pia kungehitaji mabadiliko ya makubaliano (kufafanua mgawanyo wa sarafu zilizowekwa na kusasisha kanuni za mtandao kwa makubaliano mseto), muundo wa zawadi uliorekebishwa, na utekelezaji wa hatua kwa hatua. Mfano wa awali unapatikana katika hazina ya [zebra-crosslink repository](https://github.com/ShieldedLabs/zebra-crosslink) na [kitabu chake](https://shieldedlabs.github.io/zebra-crosslink/). Muundo wa sasa unapatikana katika kitabu cha [Crosslink](https://shieldedlabs.github.io/crosslink_book/).

Ili kuujaribu, fuata mwongozo wa [Crosslink Feature Net](/guides/crosslink-feature-net). Ili kutazama mtandao bila kuendesha chochote, fungua kichupo cha Crosslink kwenye [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink).

## Maana yake kwa wachimbaji

Kadiri muda unavyopita, sehemu inayoongezeka ya zawadi ya block ingeenda kwa wanaoweka sarafu, kwa hiyo wachimbaji wa PoW wangepata mapato kidogo. Muundo huu unaanzisha mabadiliko hayo hatua kwa hatua ili kuwapa wachimbaji muda wa kuzoea, kwa mfano kwa kuweka sarafu au kushiriki katika majukumu mengine ya mtandao. PoW yenyewe haitatoweka: hata katika Hali ya Usalama, uchimbaji unaendelea.

## Makosa ya kawaida

- **Kudhani kuwa tayari inatumika.** Ni pendekezo lenye mtandao wa majaribio, si kanuni ya mainnet.
- **Kudhani kuwa PoS inachukua nafasi ya uchimbaji.** Ni muundo mseto. Uzalishaji wa blocks za PoW unaendelea sambamba na uthibitishaji unaotegemea sarafu zilizowekwa.
- **Kuchukulia ukamilishaji kuwa uthibitisho wa haraka zaidi.** Ukamilishaji huongeza usalama dhidi ya kurejeshwa nyuma, si kasi. Rejesta yenye muda mfupi zaidi wa kusubiri ndiyo mtazamo wa haraka.
- **Kuchanganya rejesta hizo mbili.** `LOG_ba` si mnyororo tofauti: hupanua rejesta iliyokamilishwa kwa blocks zisizozidi *L*.

## Kurasa zinazohusiana

- [Crosslink Feature Net](/guides/crosslink-feature-net): Sakinisha programu ya kompyuta, weka sarafu kwa kithibitishaji cha mwisho na uangalie nafasi yako.
- [Zebra Full Node](/zcash-tech/zebra-full-node): Mteja ambaye Crosslink 2* imepangwa kuunganishwa naye.
- [Full Nodes](/zcash-tech/full-nodes): Jinsi node zinavyothibitisha kanuni za makubaliano kwa sasa.
- [Network Upgrades](/start-here/network-upgrades): Jinsi mabadiliko ya kanuni za makubaliano yanavyofikishwa kwenye mtandao.
- [Zcash Monetary Policy](/start-here/zcash-monetary-policy): Muundo wa zawadi za block ambao Crosslink ingesambaza upya.

## Rasilimali

- [Crosslink: Feature Net zenye Motisha (Jukwaa la Jumuiya la Zcash)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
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
