<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# NU7

NU7 iliwashwa kwenye Mainnet ya Zcash katika block 3,543,405 tarehe 6 Novemba 2026 (02:34 UTC; jioni ya tarehe 5 Novemba katika maeneo ya saa ya Marekani), na imekuwa ikifanya kazi tangu wakati huo.

> **Rekodi ya kihistoria.** Ukurasa huu unaeleza NU7 jinsi ilivyokuwa ilipowashwa tarehe 6 Novemba 2026. Maboresho ya baadaye ya mtandao yanaweza kuwa yamebadilisha sheria hizi. Kwa hali ya sasa, tazama [Maboresho ya Mtandao](/start-here/network-upgrades).

NU7 ni Zcash [uboreshaji wa mtandao](../start-here/network-upgrades), uliotekelezwa na [ZIP 259](https://zips.z.cash/zip-0259). Ulipunguza muda kati ya block kutoka sekunde 75 hadi sekunde 25, ukaweka kikomo kwa idadi ya vitendo vya faragha vinavyoweza kutoshea katika block moja, ukaanza kuondoa 60% ya ada za miamala kwenye mzunguko ili ziweze kutolewa tena kwa wachimbaji wa baadaye, na kufanya miamala ya toleo la 4 kuwa batili, jambo lililostaafisha bwawa la zamani la Sprout. Haukutambulisha muundo mpya wa muamala. Kitambulisho cha tawi la makubaliano ni `0x77190ad9`.

## Kwa muhtasari

| | |
|---|---|
| **Iliwashwa** | Block ya Mainnet 3,543,405, tarehe 6 Novemba 2026, 02:34 UTC. Testnet: block 4,465,026, tarehe 4 Oktoba 2026 |
| **Imetekelezwa na** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **Kitambulisho cha tawi la makubaliano** | 77190ad9 |
| **Mabadiliko makuu** | Block za sekunde 25 ([ZIP 218](https://zips.z.cash/zip-0218)), vikomo vya vitendo vya faragha, Utaratibu wa Uendelevu wa Mtandao ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), miamala ya toleo la 4 hairuhusiwi ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Ruzuku ya block** | 0.52083333 ZEC kwa kila block, kutoka 1.5625. Takriban ZEC 1,800 bado hutolewa kila siku |
| **Ada** | 60% ya ada za kila block huondolewa kwenye mzunguko na hutolewa tena kwa wachimbaji kuanzia block 8,939,664 (inakadiriwa kuwa karibu Februari 2031) |
| **Sprout** | Haiwezi kutumika, kwa sababu miamala ya toleo la 4 pekee ndiyo inayoweza kuitumia |
| **Programu** | Zebra 7.0.0 au ya baadaye. Hakuna toleo la zcashd lenye usaidizi wa NU7 |

## Kwa nini ni muhimu

Kabla ya NU7, ulisubiri wastani wa sekunde 75 kupata uthibitisho wa kwanza, jambo ambalo ni la polepole kwa kaunta ya duka, amana kwenye soko la kubadilishana sarafu au ubadilishaji wa cross-chain. NU7 ilipunguza muda huo hadi takriban sekunde 25 bila kuchapisha ZEC zaidi: zawadi kwa kila block ilipunguzwa hadi theluthi moja, hivyo utoaji wa kila siku ukabaki vilevile. Pia huu ni uboreshaji wa kwanza unaoongeza utaratibu unaolenga kugharamia usalama wa mtandao baada ya zawadi za block kupungua.

Je, wewe ni mgeni kwenye Zcash? Anza na [Zcash ni niniZEC na Zcash](../start-here/what-is-zec-and-zcash) na [Mabwawa ya Faragha](../using-zcash/shielded-pools), kisha urudi hapa.

## Mfano wa kuona

Fikiria mnyororo kama njia ya treni. Kabla ya NU7, treni iliondoka kila sekunde 75 na ingeweza kubeba abiria wengi kadiri walivyoweza kutoshea katika 2 MB. NU7 huendesha treni kila sekunde 25, humlipa kila dereva theluthi moja ya nauli ya zamani ili jumla ya kila siku ibaki sawa, na huweka kikomo kwa idadi ya abiria wazito zaidi (vitendo vya faragha) wanaoweza kupanda treni moja, ili hakuna treni inayochukua muda mrefu sana kukaguliwa.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## NU7 ilibadilisha nini

### Muda lengwa kati ya block wa sekunde 25 (ZIP 218)

- Marekebisho ya ugumu sasa yanalenga block moja kila **sekunde 25** badala ya 75, hivyo block huwasili mara tatu zaidi.
- Ruzuku ya block iligawanywa kwa tatu: **0.52083333 ZEC** kwa kila block katika kipindi cha sasa cha kupunguzwa kwa nusu (ilikuwa 1.5625 ZEC). Utoaji wa kila siku unabaki takriban ZEC 1,800 (block 3,456 kwa siku badala ya 1,152).
- Kupunguzwa kwa nusu bado hutokea kila baada ya miaka minne. Kwa kuwa block ni za haraka zaidi, kupunguzwa kwa nusu kunakofuata kulihamishwa hadi block **6,132,390**, inayokadiriwa kuwa mwishoni mwa Novemba 2028 kwa muda wa sekunde 25 kati ya block (ZIP 259).
- Dirisha la wastani wa ugumu lilikua kutoka block 17 hadi **102**, ili marekebisho yaendelee kuangalia muda unaokaribiana na ule wa awali.
- Muda chaguo-msingi wa kuisha kwa muamala uliongezeka kutoka block 40 hadi **120**, na hivyo kubaki takriban dakika 50.

### Vikomo vya vitendo vya faragha (ZIP 218)

Kila block sasa ina bajeti ya pamoja na vikomo kwa kila bwawa:

| Kikomo | Kwa kila block |
|---|---|
| Vitendo vyote vya faragha katika mabwawa yote | 330 |
| Vitendo vya Orchard | 330 |
| Vitendo vya Ironwood | 330 |
| Ingizo + matokeo ya Sapling | 300 |
| Sprout JoinSplits | hakuna kinachoruhusiwa |

Kabla ya NU7, block kamili ya 2 MB ingeweza kuwa na takriban Orchard 617 au vitendo vya Ironwood au takriban matokeo 2,107 ya Sapling, bila vikomo kwa kila bwawa. ZIP 218 inaweka vikomo vipya ili, hata block zikiwa mara tatu zaidi, hali mbaya zaidi kwa node na kwa usawazishaji wa pochi iwe chini kuliko hapo awali (kwa mfano, kipimo data cha juu zaidi cha usawazishaji wa faragha wa light-client hupungua kutoka takriban 271 hadi 169 MB kwa siku), huku upitishaji wa itifaki ya Orchard ukiongezeka zaidi ya mara mbili (kutoka takriban miamala 2.9 hadi 6.6 kwa sekunde kwa miamala ya vitendo 2).

### Utaratibu wa Uendelevu wa Mtandao (ZIP 235 + ZIP 237)

- **Kuondoa ada (ZIP 235):** 60% ya ada za miamala katika kila block huondolewa kwenye mzunguko; 40% nyingine huenda kwa mchimbaji kama hapo awali. Tofauti na uchomaji, ZEC zilizoondolewa hufuatiliwa ili ziweze kutolewa tena baadaye.
- **Kutolewa tena (ZIP 237):** ZEC zilizoondolewa huhifadhiwa katika hali ya makubaliano ya umma inayoitwa Salio la Thamani la NSM. Salio hilo liliwekewa kiasi cha mwanzo katika NU7 kwa thamani ambayo wachimbaji hawakudai hapo awali. Kuanzia block **8,939,664** (inayokadiriwa kuwa karibu Februari 2031), kila block hutoa sehemu isiyobadilika ya salio hilo pamoja na ratiba ya kawaida ya kupunguzwa kwa nusu.
- Kikomo cha ugavi hakiongezeki. Salio linapofika sifuri, utoaji hufuata kikamilifu ratiba ya zamani ya kupunguzwa kwa nusu.
- NU7 **haikutekeleza** [ZIP 233](https://zips.z.cash/zip-0233) (uondoaji wa hiari wa watumiaji) au [ZIP 234](https://zips.z.cash/zip-0234) (kubadilisha kupunguzwa kwa nusu kwa mkunjo laini). Kura za wamiliki wa sarafu zilichagua muundo unaohifadhi kupunguzwa kwa nusu katika ZIP 237.
- Nambari (kiasi cha mwanzo cha ZEC 368.58, sehemu ya utoaji tena kwa kila block, na sababu ya kuanza kwake katika block 8,939,664) zinapatikana kwenye ukurasa wa [Utaratibu wa Uendelevu wa Mtandao](./Network_Sustainability_Mechanism.md).

### Miamala ya toleo la 4 hairuhusiwi (ZIP 2003)

- Kuanzia NU7 na kuendelea, kila muamala wa toleo la 4 ni batili: si tu uhamisho wa Sprout bali pia miamala ya uwazi pekee na ya Sapling iliyoundwa kwa muundo wa v4. Miamala ya toleo la 5 (NU5) na toleo la 6 ([Ironwood](../zcash-tech/ironwood)) haijabadilika.
- Uhamisho wa Sprout upo katika muundo wa v4 pekee, kwa hiyo bwawa la [Sprout](../zcash-tech/sprout) haliwezi tena kutumika. Tazama [Kurejesha Fedha](../using-zcash/recovering-funds).

### Mambo madogo zaidi

- Marekebisho ya kanuni za mfuko wa maendeleo ili mikondo ya ufadhili ifanye kazi na block za sekunde 25 (Marekebisho ya 2 ya [ZIP 207](https://zips.z.cash/zip-0207), Marekebisho ya 3 ya [ZIP 214](https://zips.z.cash/zip-0214)), na sasisho la orodha ya anwani za mikondo ya ufadhili ([ZIP 2008](https://zips.z.cash/zip-2008)).
- Node za NU7 hutangaza toleo la itifaki ya mtandao **170190** kwenye Mainnet na kukata muunganisho wa peer za zamani baada ya kuwashwa.

## Mambo ambayo NU7 haikufanya

- **Hakuna muundo mpya wa muamala.** NU7 iliepuka kwa makusudi uhamishaji mwingine wa pochi na vichanganua mara tu baada ya Ironwood kutambulisha miamala ya v6.
- **Hakuna mabadiliko kwenye kikomo cha ugavi au mzunguko wa miaka minne wa kupunguzwa kwa nusu.**
- **Hakuna mabadiliko kwenye muda wa kusubiri wa coinbase.** Sarafu zilizochimbwa bado zinahitaji block 100 kabla ya kutumika (sasa takriban dakika 42 badala ya takriban saa 2).
- **Hakuna bwawa jipya la faragha.** Ironwood (NU6.3) ndilo bwawa jipya zaidi; Orchard bado linaweza kutumika kwa matumizi ya fedha pekee, kama ilivyokuwa tangu Ironwood.

## Kila kundi lilipaswa kufanya nini

- **Waendeshaji wa node:** Endeshani [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) au matoleo ya baadaye. Zebra 7 huhamisha hifadhidata yake kutoka umbizo v28 hadi v29 inapoanzishwa kwa mara ya kwanza, na Zebra 6.x haiwezi kusoma v29, kwa hivyo hifadhi nakala ya `state/v28` kabla ya kusasisha. `zcashd` haina toleo la NU7 (toleo lake la hivi karibuni ni 6.20.0, la Juni 2026); mwongozo wa uhamishaji wa API wa ZebraKitabu cha[zcashd API](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) unaonyesha kila RPC ya `zcashd` hadi Zebra, [Zallet](../zcash-tech/zallet) au mbadala wake. Tazama [Full Nodes](../zcash-tech/full-nodes) na mwongozo wa [Hardened Zebra](../guides/hardened-zebrad).
- **Watumiaji wa pochi:** Acheni kuunda miamala ya v4, tumieni muda chaguomsingi wa kuisha wa block 120, dumisheni kina cha anchor cha block 3 (sasa takriban dakika 1.25) na zingatieni vikomo vya vitendo kwa kila block. Muamala unaovunja kikomo peke yake hauwezi kamwe kuchimbwa.
- **Watumiaji wa hardware wallet:** Kifaa cha kusaini kinahitaji pia usaidizi wa NU7, si programu ya simu au kompyuta pekee. Keystone haikuweza kusaini miamala ya Zcash baada ya uanzishaji hadi programu dhibiti [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 Novemba 2026); tazama mwongozo wa [Keystone](../guides/keystone-zashi).
- **Masoko ya kubadilishana sarafu na huduma za malipo:** Uthibitishaji sasa huchukua sekunde 25, kwa hivyo idadi ileile ya uthibitishaji inachukua theluthi moja ya muda. Kagua upya idadi ya uthibitishaji wa amana kulingana na muda na usalama unaoutaka hasa, badala ya kuendelea kutumia idadi ya zamani kwa mazoea.
- **Wachimbaji na mabwawa:** Programu za uchimbaji na violezo lazima vitumie ruzuku mpya, mgawanyo wa ada na vikomo vya vitendo; block zilizojengwa kwa sheria za zamani hukataliwa.

## Makosa ya kawaida

- **“Node yangu ya zamani bado inaendelea kufanya kazi, kwa hiyo iko sawa.”** Kwa NU7 pekee, ZIP 259 iliondoa sharti la kawaida kwamba programu ya kabla ya uboreshaji ijizime kabla ya kuwashwa. Zebra ya 6.x au node ya `zcashd` inaweza kubaki mtandaoni kwa kutumia sheria za zamani na kuachana kimyakimya na mnyororo halisi. Hakikisha node yako inaonyesha kimo kinachozidi 3,543,405 na inalingana na kichunguzi cha block.
- **“Block za haraka zaidi zinamaanisha ZEC zaidi inachapishwa.”** Hapana. Ruzuku kwa kila block ilipungua hadi theluthi moja, kwa hiyo utoaji wa kila siku haujabadilika.
- **“60% ya ada huchomwa milele.”** Hapana. Ada hizo huondolewa na baadaye kutolewa tena kwa wachimbaji kupitia NSM; kikomo cha ugavi hakijabadilika.
- **“Watumiaji wa Sprout pekee ndio wanaoathiriwa na mabadiliko ya v4.”** Pochi au hati yoyote ambayo bado inazalisha miamala ya v4, ikiwemo ya uwazi pekee na ya Sapling, iliacha kufanya kazi. Miamala ya v4 iliyokuwa inasubiri ilibatilika ilipowashwa, na kusaini tena pekee hakuwezi kuifanya iwe halali.
- **“Mipangilio inayohesabiwa kwa block itaendelea kama ilivyokuwa.”** Kila kitu kinachopimwa kwa block (uthibitisho, muda wa kuisha, nyakati za kufunga, muda wa kusubiri) sasa hupita mara tatu haraka katika muda halisi.

## Kamusi

| Neno | Maana rahisi |
|---|---|
| Muda lengwa kati ya block | Wastani wa muda kati ya block ambao marekebisho ya ugumu yanalenga: sekunde 25 tangu NU7 |
| Ruzuku ya block | ZEC mpya inayoundwa katika kila block, ikigawanywa kati ya mchimbaji na mikondo ya mfuko wa maendeleo |
| Kitendo cha faragha | Kipimo kimoja cha kazi ya faragha katika muamala (kitendo cha Orchard au Ironwood, au ingizo au tokeo la Sapling) |
| Utaratibu wa Uendelevu wa Mtandao (NSM) | Sheria zinazoondoa sehemu ya ada kwenye mzunguko na kuzitoa tena kwa wachimbaji wa baadaye |
| Salio la Thamani la NSM | Jumla inayosasishwa hadharani ya ZEC zilizoondolewa kwenye mzunguko na kusubiri kutolewa tena |
| Muamala wa toleo la 4 | Muundo wa muamala wa Sapling, uliofanywa kuwa batili na NU7; v5 na v6 bado ni halali |
| Kitambulisho cha tawi la makubaliano | Nambari inayotambulisha seti ya sheria za makubaliano; sahihi huzingatia nambari hiyo, kwa hiyo muamala uliotiwa sahihi kwa sheria za zamani ni batili chini ya sheria mpya |

## Maswali ya kawaida

<FaqItem q="NU7 iliwashwa lini?">

Kwenye Mainnet, katika block 3,543,405 tarehe 6 Novemba 2026 saa 02:34 UTC. Testnet iliwashwa mapema zaidi, katika block 4,465,026 tarehe 4 Oktoba 2026.

</FaqItem>

<FaqItem q="Je, zawadi ya block ilibadilika?">

Kwa kila block, ndiyo: 0.52083333 ZEC badala ya 1.5625 ZEC. Kwa siku, hapana: takriban ZEC 1,800 kwa vyovyote vile.

</FaqItem>

<FaqItem q="Je, Sprout yangu ya ZEC imepotea?">

Haiwezi tena kuhamishwa, kwa sababu matumizi ya Sprout yanahitaji miamala ya v4 na sasa hiyo ni batili. Tazama [Kurejesha Fedha](../using-zcash/recovering-funds) ili kujua maana yake kwa vitendo.

</FaqItem>

<FaqItem q="Je, ninahitaji pochi mpya?">

Unahitaji toleo la pochi linalotumia NU7. Ukurasa wa [Pochi](../using-zcash/wallets) wa ZecHub unaonyesha pochi zinazooana na NU7.

</FaqItem>

<FaqItem q="Ada zitaanza kutolewa tena lini?">

Katika block 8,939,664 kwenye Mainnet, inayokadiriwa kuwa karibu Februari 2031 ikiwa wastani wa muda kati ya block utaendelea kuwa sekunde 25.

</FaqItem>

<FaqItem q="Kwa nini NU7 iliruka muundo mpya wa muamala?">

Ili kuepusha poche na vichanganua uhamishaji wa pili mara tu baada ya muundo wa v6 wa Ironwood, na kwa sababu mgawanyo wa ada huhesabiwa kwa kila block, kwa hiyo hakuna sehemu mpya ya muamala iliyohitajika.

</FaqItem>

## Jaribu kuelewa

1. Kwa nini utoaji wa ZEC wa kila siku unabaki vilevile baada ya NU7?
2. Nini hutokea kwa 60% ya ada zilizoondolewa kwenye mzunguko?
3. Kwa nini fedha za Sprout haziwezi kutumika baada ya NU7?
4. Kwa nini node ambayo haikuwahi kusasishwa ina hatari kubwa hasa katika uboreshaji huu?

**Majibu:** (1) ruzuku kwa kila block ilipunguzwa hadi theluthi moja huku block zikiwa mara tatu zaidi; (2) zinaingia kwenye Salio la Thamani la NSM na hutolewa tena kwa wachimbaji kuanzia block 8,939,664; (3) matumizi ya Sprout yapo katika muundo wa v4 pekee, ambao NU7 iliufanya kuwa batili; (4) ZIP 259 iliondoa kuzimwa kiotomatiki, kwa hiyo node ya zamani inaweza kuendelea kufanya kazi kwenye mnyororo usio sahihi.

## Rasilimali

- [ZIP 259: Utekelezaji wa Uboreshaji wa Mtandao wa NU7](https://zips.z.cash/zip-0259)
- [ZIP 218: Muda Lengwa wa Sekunde 25 Kati ya Block](https://zips.z.cash/zip-0218)
- [ZIP 235: Ondoa 60% ya Ada za Miamala Kwenye Mzunguko](https://zips.z.cash/zip-0235)
- [ZIP 237: Utaratibu wa Uendelevu wa Mtandao: Utoaji Unaohifadhi Kupunguzwa kwa Nusu](https://zips.z.cash/zip-0237)
- [ZIP 2003: Zuia miamala ya toleo la 4](https://zips.z.cash/zip-2003)
- [Zebra Maelezo ya toleo la 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash Jukwaa la Jumuiya: Ratiba ya NU7](https://forum.zcashcommunity.com/t/nu7-timeline/57655)
- [NU7 Ubao wa utayari](https://cryppit.github.io/nu7-readiness/): ni pochi, maktaba, madaraja na huduma zipi za kubadilisha zinazoweza kutuma baada ya NU7, kwa ushahidi wa umma (Cryppit; bila malipo, bila funguo, wa kusoma pekee)

## Kurasa Zinazohusiana

| Ukurasa | Sababu ya uhusiano |
|---|---|
| [Ironwood](./Ironwood.md) | uboreshaji uliotangulia katika mfululizo huu, uliotambulisha miamala ya v6 |
| [Mabadiliko Halisi ya Block za Sekunde 25](../research/what-25-second-blocks-actually-change) | uchunguzi wa kina zaidi kuhusu muda mfupi wa block |
| [Utaratibu wa Uendelevu wa Mtandao](./Network_Sustainability_Mechanism.md) | jinsi utaratibu wa kuondoa ada na kuzitoa tena ulioamilishwa na NU7 unavyofanya kazi, pamoja na nambari |
| [Sprout](./Sprout.md) | bwawa lililostaafishwa na NU7 |
| [Kurejesha Fedha](../using-zcash/recovering-funds) | maana ya kufungiwa kwa Sprout kwa fedha za zamani |
| [Miamala](../using-zcash/transactions) | muda wa kuisha na uthibitisho baada ya NU7 |

---

---

Mfululizo: Faharasa ya [Maboresho ya Mtandao](../start-here/network-upgrades) · Iliyotangulia: [Ironwood](../zcash-tech/ironwood)
