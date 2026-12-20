<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU7

NU7 iliwashwa kwenye Zcash Mainnet katika block 3,543,405 mnamo Novemba 6, 2026 (02:34 UTC; jioni ya Novemba 5 katika maeneo ya saa ya Marekani), na limekuwa likifanya kazi tangu wakati huo.

> **Rekodi ya kihistoria.** Ukurasa huu unaeleza NU7 kama ulivyokuwa ulipoanza kufanya kazi mnamo Novemba 6, 2026. Maboresho ya mtandao yaliyofanyika baadaye yanaweza kuwa yamebadili sheria hizi. Kwa hali ya sasa, angalia [Maboresho ya Mtandao](/start-here/network-upgrades).

NU7 ni Zcash [uboreshaji wa mtandao](../start-here/network-upgrades) (network upgrade), uliozinduliwa kupitia [ZIP 259](https://zips.z.cash/zip-0259). Ulipunguza muda kati ya block kutoka sekunde 75 hadi sekunde 25, ukaweka kikomo cha idadi ya vitendo vya faragha (shielded) vinavyoweza kuwa katika block moja, ukaanza kuondoa 60% ya ada za miamala (transaction fees) kwenye mzunguko ili ziweze kutolewa tena kwa wachimbaji wa baadaye, na ukafanya miamala ya toleo la 4 kuwa batili. Hilo lilistaafisha bwawa la zamani la Sprout. Haukuletea muundo mpya wa muamala. Kitambulisho cha tawi la makubaliano yake ni `0x77190ad9`.

## Muhtasari

| | |
|---|---|
| **Tarehe ya kuanza kutumika** | Block 3,543,405 ya Mainnet, Novemba 6, 2026, 02:34 UTC. Testnet: block 4,465,026, Oktoba 4, 2026 |
| **Ilizinduliwa kupitia** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **Kitambulisho cha tawi la makubaliano** | 77190ad9 |
| **Mabadiliko makuu** | Block za sekunde 25 ([ZIP 218](https://zips.z.cash/zip-0218)), vikomo vya vitendo vya faragha, Mfumo wa Uendelevu wa Mtandao ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), miamala ya toleo la 4 hairuhusiwi ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Ruzuku ya block** | 0.52083333 ZEC kwa kila block, kutoka 1.5625. Takriban ZEC 1,800 bado hutolewa kila siku |
| **Ada** | 60% ya ada za kila block huondolewa kwenye mzunguko na kutolewa tena kwa wachimbaji kuanzia block 8,939,664 (inakadiriwa kuwa takriban Februari 2031) |
| **Sprout** | Haiwezi kutumika, kwa sababu miamala ya toleo la 4 pekee ndiyo inayoweza kuitumia |
| **Programu** | Zebra 7.0.0 au toleo la baadaye. Hakuna toleo la zcashd linalotumia NU7 |

## Kwa nini ni muhimu

Kabla ya NU7, ulisubiri wastani wa sekunde 75 ili kupata uthibitisho wa kwanza, jambo ambalo ni polepole kwa kaunta ya duka, amana kwenye soko la kubadilishana sarafu au ubadilishaji wa cross-chain. NU7 ilipunguza muda huo hadi takriban sekunde 25 bila kutoa ZEC zaidi: zawadi ya kila block ilipunguzwa hadi theluthi moja, kwa hiyo utoaji wa kila siku ulibaki uleule. Pia huu ndio uboreshaji wa kwanza unaoongeza utaratibu unaolenga kulipia usalama wa mtandao baada ya zawadi za block kupungua.

Je, wewe ni mgeni katika Zcash? Anza kwa kusoma [Zcash ni Nini na ZECZcash](../start-here/what-is-zec-and-zcash) na [Mabwawa ya Faragha](../using-zcash/shielded-pools), kisha urudi hapa.

## Mfano wa kufananisha

Fikiria mnyororo (chain) kama njia ya treni. Kabla ya NU7, treni iliondoka kila baada ya sekunde 75 na ingeweza kubeba abiria wengi kadiri nafasi ya MB 2 ilivyoruhusu. NU7 huendesha treni kila baada ya sekunde 25, humlipa kila dereva theluthi moja ya nauli ya awali ili jumla ya kila siku ibaki ileile, na huweka kikomo cha idadi ya abiria wazito zaidi (vitendo vya faragha) wanaoweza kupanda treni moja, ili treni moja isiweze kuchukua muda mrefu sana kukaguliwa.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## NU7 ilibadilisha nini

### Muda unaolengwa kati ya block: sekunde 25 (ZIP 218)

- Marekebisho ya ugumu sasa yanalenga block moja kila **sekunde 25** badala ya kila sekunde 75, kwa hiyo block hufika mara tatu mara nyingi zaidi.
- Ruzuku ya block iligawanywa kwa tatu: **0.52083333 ZEC** kwa kila block katika kipindi cha sasa cha kupunguzwa kwa nusu (halving) (hapo awali ilikuwa 1.5625 ZEC). Utoaji wa kila siku unabaki takriban ZEC 1,800 (block 3,456 kwa siku badala ya 1,152).
- Kupunguzwa kwa nusu bado hutokea kila baada ya miaka minne. Kwa kuwa block huwa za haraka zaidi, kupunguzwa kwa nusu kunakofuata kulihamishwa hadi block **6,132,390**, inayokadiriwa kutokea mwishoni mwa Novemba 2028 kwa vipindi vya sekunde 25 (ZIP 259).
- Dirisha la wastani wa ugumu lilikua kutoka block 17 hadi **block 102**, kwa hiyo marekebisho bado huchunguza kipindi cha muda kilicho karibu na kile cha awali.
- Muda chaguomsingi wa kuisha kwa muamala uliongezeka kutoka block 40 hadi **block 120**, na hivyo kubaki takriban dakika 50.

### Vikomo vya vitendo vya faragha (ZIP 218)

Kila block sasa ina bajeti ya pamoja na vikomo kwa kila bwawa:

| Kikomo | Kwa kila block |
|---|---|
| Vitendo vyote vya faragha katika mabwawa yote | 330 |
| Vitendo vya Orchard | 330 |
| Vitendo vya Ironwood | 330 |
| Ingizo + matokeo ya Sapling | 300 |
| Sprout JoinSplits | Hakuna kinachoruhusiwa |

Kabla ya NU7, block kamili ya MB 2 ingeweza kuwa na takriban vitendo 617 vya Orchard au Ironwood, au matokeo takriban 2,107 ya Sapling, bila vikomo kwa kila bwawa. ZIP 218 inaweka vikomo vipya ili kwamba, hata kukiwa na block mara tatu zaidi, hali mbaya zaidi kwa node na kwa usawazishaji wa pochi iwe nafuu zaidi kuliko awali (kwa mfano, kipimo data cha juu zaidi cha usawazishaji wa faragha cha light client hupungua kutoka takriban MB 271 hadi MB 169 kwa siku), huku uwezo wa uchakataji wa itifaki ya Orchard ukiongezeka zaidi ya mara mbili (kutoka takriban miamala 2.9 hadi 6.6 kwa sekunde kwa miamala yenye vitendo 2).

### Mfumo wa Uendelevu wa Mtandao (ZIP 235 + ZIP 237)

- **Kuondoa ada (ZIP 235):** 60% ya ada za miamala katika kila block huondolewa kwenye mzunguko; 40% iliyobaki huenda kwa mchimbaji kama awali. Tofauti na uchomaji, ZEC zilizoondolewa hufuatiliwa ili ziweze kutolewa tena baadaye.
- **Kutolewa tena (ZIP 237):** ZEC zilizoondolewa huhifadhiwa katika hali ya makubaliano ya umma inayoitwa Salio la Thamani la NSM. Salio hilo lilianzishwa kwa NU7 kutokana na thamani ambayo wachimbaji hawakudai hapo awali. Kuanzia block **8,939,664** (inakadiriwa kuwa takriban Februari 2031), kila block hutoa sehemu isiyobadilika ya salio hilo, pamoja na ratiba ya kawaida ya kupunguzwa kwa nusu.
- Kikomo cha jumla ya utoaji hakiongezeki. Salio likiwa sifuri, utoaji hufuata ratiba ileile ya zamani ya kupunguzwa kwa nusu.
- NU7 **haikuzindua** [ZIP 233](https://zips.z.cash/zip-0233) (kuondoa kwa hiari kwa watumiaji) wala [ZIP 234](https://zips.z.cash/zip-0234) (kubadilisha kupunguzwa kwa nusu na mkondo laini). Kura za wamiliki wa sarafu zilichagua muundo unaohifadhi kupunguzwa kwa nusu katika ZIP 237.
- Namba hizo (salio la mwanzo la ZEC 368.58, sehemu ya kutolewa tena kwa kila block, na sababu ya kuanza kwenye block 8,939,664) zimo kwenye ukurasa wa [Mfumo wa Uendelevu wa Mtandao](./Network_Sustainability_Mechanism.md).

### Miamala ya toleo la 4 hairuhusiwi (ZIP 2003)

- Kuanzia NU7 na kuendelea, kila muamala wa toleo la 4 ni batili: si tu uhamisho wa Sprout, bali pia miamala ya uwazi pekee na miamala ya Sapling iliyoundwa kwa muundo wa v4. Miamala ya toleo la 5 (NU5) na toleo la 6 ([Ironwood](../zcash-tech/ironwood)) haijabadilika.
- Uhamisho wa Sprout upo katika muundo wa v4 pekee, kwa hiyo bwawa la [Sprout](../zcash-tech/sprout) haliwezi tena kutumika. Tazama [Kurejesha Fedha](../using-zcash/recovering-funds).

### Mambo madogo zaidi

- Marekebisho ya sheria za mfuko wa maendeleo ili mikondo ya ufadhili iendane na block za sekunde 25 ([ZIP 207](https://zips.z.cash/zip-0207) Marekebisho ya 2, [ZIP 214](https://zips.z.cash/zip-0214) Marekebisho ya 3), na sasisho la orodha ya anwani za mikondo ya ufadhili ([ZIP 2008](https://zips.z.cash/zip-2008)).
- Node za NU7 hutangaza toleo la itifaki ya mtandao **170190** kwenye Mainnet na hukata muunganisho wa peer za zamani baada ya kuanza kutumika.

## NU7 haikufanya nini

- **Hakuna muundo mpya wa muamala.** NU7 iliepuka kwa makusudi kuhitaji uhamishaji mwingine wa pochi na kichanganuzi mara tu baada ya Ironwood kuleta miamala ya v6.
- **Hakuna mabadiliko kwenye kikomo cha jumla ya utoaji au mzunguko wa kupunguzwa kwa nusu wa miaka minne.**
- **Hakuna mabadiliko kwenye muda wa kusubiri wa coinbase.** Sarafu zilizochimbwa bado zinahitaji block 100 kabla ya kutumika (sasa takriban dakika 42 badala ya takriban saa 2).
- **Hakuna bwawa jipya la faragha.** Ironwood (NU6.3) ndilo bwawa jipya zaidi; Orchard hubaki la matumizi ya kutoa pekee, kama ilivyokuwa tangu Ironwood.

## Kila kundi lilipaswa kufanya nini

- **Waendeshaji wa node:** endesha [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) au toleo la baadaye. Zebra 7 huhamisha hifadhidata yake kutoka umbizo v28 hadi v29 inapoanzishwa kwa mara ya kwanza, na Zebra 6.x haiwezi kusoma v29, kwa hiyo hifadhi nakala ya `state/v28` kabla ya kusasisha. `zcashd` haina toleo la NU7 (toleo lake jipya zaidi ni 6.20.0, la Juni 2026); mwongozo wa Zebra, [zcashd Mwongozo wa Uhamishaji wa API](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html), unaonyesha ulinganifu wa kila RPC ya `zcashd` na Zebra, [Zallet](../zcash-tech/zallet) au mbadala wake. Tazama [Full Nodes](../zcash-tech/full-nodes) na [Mwongozo wa Zebra ulioimarishwa](../guides/hardened-zebrad).
- **Pochi:** Acha kuunda miamala ya v4, tumia muda chaguomsingi wa kuisha wa block 120, dumisha kina cha anchor cha block 3 (sasa takriban dakika 1.25) na uzingatie vikomo vya vitendo kwa kila block. Muamala unaokiuka kikomo peke yake hauwezi kuchimbwa kamwe.
- **Watumiaji wa hardware wallet:** Kifaa cha kusaini pia kinahitaji kutumia NU7, si programu ya simu au kompyuta ya mezani pekee. Keystone haikuweza kusaini miamala ya Zcash baada ya kuanza kutumika hadi toleo la programu dhibiti [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (Novemba 11, 2026); tazama mwongozo wa [Keystone](../guides/keystone-zashi).
- **Masoko ya kubadilishana sarafu na huduma za malipo:** Uthibitisho sasa huchukua sekunde 25, kwa hiyo idadi ileile ya uthibitisho huchukua theluthi moja ya muda. Kagua tena idadi ya uthibitisho wa amana kulingana na muda na usalama unaotaka hasa, badala ya kudumisha idadi ya zamani kwa mazoea.
- **Wachimbaji na mabwawa:** Programu za uchimbaji na templeti lazima zitumie ruzuku mpya, mgawanyo wa ada na vikomo vya vitendo; block zilizoundwa kwa sheria za zamani hukataliwa.

## Makosa ya kawaida

- **“Node yangu ya zamani bado inafanya kazi, kwa hiyo hakuna tatizo.”** Kwa NU7 pekee, ZIP 259 iliondoa sheria ya kawaida iliyofanya programu za kabla ya uboreshaji zijizime kabla ya kuanza kwake. Zebra ya 6.x au node ya `zcashd` inaweza kubaki mtandaoni kwa kutumia sheria za zamani na kujikuta kimyakimya imetoka kwenye mnyororo halisi. Hakikisha node yako inaonyesha urefu unaozidi 3,543,405 na inalingana na kichunguzi cha block.
- **“Block za haraka zaidi zinamaanisha ZEC zaidi hutolewa.”** Hapana. Ruzuku ya kila block ilipungua hadi theluthi moja, kwa hiyo utoaji wa kila siku haujabadilika.
- **“60% ya ada huchomwa kabisa.”** Hapana. Zinaondolewa kisha kutolewa tena kwa wachimbaji kupitia NSM; kikomo cha jumla ya utoaji hakijabadilika.
- **“Watumiaji wa Sprout pekee ndio wanaoathiriwa na mabadiliko ya v4.”** Pochi au hati yoyote iliyokuwa bado inazalisha miamala ya v4, ikiwemo ile ya uwazi pekee na ya Sapling, iliacha kufanya kazi. Miamala ya v4 iliyokuwa inasubiri ikawa batili ilipoanza kutumika, na kusaini tena pekee hakuwezi kuifanya iwe halali.
- **“Mipangilio inayohesabiwa kwa idadi ya block itaendelea kuwa vilevile.”** Kila kitu kinachopimwa kwa block (uthibitisho, muda wa kuisha, muda wa kufunga na muda wa kusubiri) sasa hupita mara tatu kwa kasi zaidi katika muda halisi.

## Kamusi ya istilahi

| Istilahi | Maana rahisi |
|---|---|
| Muda unaolengwa kati ya block | Wastani wa muda kati ya block ambao marekebisho ya ugumu hulenga: sekunde 25 tangu NU7 |
| Ruzuku ya block | ZEC mpya inayoundwa katika kila block na kugawanywa kati ya mchimbaji na mikondo ya mfuko wa maendeleo |
| Kitendo cha faragha | Kipimo kimoja cha uchakataji wa faragha katika muamala (kitendo cha Orchard au Ironwood, au ingizo au matokeo ya Sapling) |
| Mfumo wa Uendelevu wa Mtandao (NSM) | Sheria zinazoondoa sehemu ya ada kwenye mzunguko na kuzitoa tena kwa wachimbaji wa baadaye |
| Salio la Thamani la NSM | Jumla ya sasa ya umma ya ZEC zilizoondolewa kwenye mzunguko na zinazosubiri kutolewa tena |
| Muamala wa toleo la 4 | Muundo wa muamala wa Sapling, uliofanywa batili na NU7; v5 na v6 bado ni halali |
| Kitambulisho cha tawi la makubaliano | Namba inayotambulisha seti ya sheria za makubaliano; sahihi huzingatia namba hiyo, kwa hiyo muamala uliosainiwa kwa sheria za zamani huwa batili chini ya sheria mpya |

## Maswali ya kawaida

<FaqItem q="NU7 ilianza kutumika lini?">

Ilianza kutumika kwenye block 3,543,405 ya Mainnet mnamo Novemba 6, 2026 saa 02:34 UTC. Testnet ilianza kutumika mapema zaidi, kwenye block 4,465,026 mnamo Oktoba 4, 2026.

</FaqItem>

<FaqItem q="Je, zawadi ya block ilibadilika?">

Kwa kila block, ndiyo: 0.52083333 ZEC badala ya 1.5625 ZEC. Kwa siku, hapana: takriban ZEC 1,800 kwa vyovyote vile.

</FaqItem>

<FaqItem q="Je, Sprout yangu ya ZEC imetoweka?">

Haiwezi tena kuhamishwa, kwa sababu matumizi ya Sprout yanahitaji miamala ya v4 na hiyo sasa ni batili. Tazama [Kurejesha Fedha](../using-zcash/recovering-funds) ili kuelewa maana yake kwa vitendo.

</FaqItem>

<FaqItem q="Je, ninahitaji pochi mpya?">

Unahitaji toleo la pochi linalotumia NU7. Ukurasa wa ZecHub wa [Pochi](../using-zcash/wallets) unaonyesha ni pochi zipi zinazooana na NU7.

</FaqItem>

<FaqItem q="Ada zitaanza kutolewa tena lini?">

Kwenye block 8,939,664 ya Mainnet, inayokadiriwa kuwa takriban Februari 2031 ikiwa wastani wa muda kati ya block utaendelea kuwa sekunde 25.

</FaqItem>

<FaqItem q="Kwa nini NU7 iliruka muundo mpya wa muamala?">

Ili kuzuia pochi na vichanganuzi kulazimika kufanya uhamishaji wa pili mara tu baada ya muundo wa v6 wa Ironwood, na kwa sababu mgawanyo wa ada huhesabiwa kwa kila block, hivyo hakukuwa na haja ya sehemu mpya ya muamala.

</FaqItem>

## Kagua uelewa wako

1. Kwa nini utoaji wa ZEC wa kila siku unabaki uleule baada ya NU7?
2. Nini hutokea kwa 60% ya ada zinazoondolewa kwenye mzunguko?
3. Kwa nini fedha za Sprout haziwezi kutumika baada ya NU7?
4. Kwa nini node ambayo haikuwahi kuboreshwa huwa hatari zaidi katika uboreshaji huu?

**Majibu:** (1) Ruzuku ya kila block ilipunguzwa hadi theluthi moja huku block zikitokea mara tatu zaidi; (2) zinaingia kwenye Salio la Thamani la NSM na hutolewa tena kwa wachimbaji kuanzia block 8,939,664; (3) matumizi ya Sprout yapo katika muundo wa v4 pekee, ambao NU7 iliufanya kuwa batili; (4) ZIP 259 iliondoa kuzimwa kiotomatiki, kwa hiyo node ya zamani inaweza kuendelea kufanya kazi kwenye mnyororo usio sahihi.

## Rasilimali

- [ZIP 259: Utekelezaji wa Uboreshaji wa Mtandao wa NU7](https://zips.z.cash/zip-0259)
- [ZIP 218: Muda Unaolengwa wa Sekunde 25 Kati ya Block](https://zips.z.cash/zip-0218)
- [ZIP 235: Kuondoa 60% ya Ada za Miamala Kwenye Mzunguko](https://zips.z.cash/zip-0235)
- [ZIP 237: Mfumo wa Uendelevu wa Mtandao: Utoaji Unaohifadhi Kupunguzwa kwa Nusu](https://zips.z.cash/zip-0237)
- [ZIP 2003: Kuzuia Miamala ya Toleo la 4](https://zips.z.cash/zip-2003)
- [Zebra Maelezo ya Toleo la 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash Jukwaa la Jumuiya: NU7 Ratiba](https://forum.zcashcommunity.com/t/nu7-timeline/57655)

## Kurasa Zinazohusiana

| Ukurasa | Sababu ya kuhusiana |
|---|---|
| [Ironwood](./Ironwood.md) | Uboreshaji uliotangulia katika mfululizo huu, ulioleta miamala ya v6 |
| [Mabadiliko Halisi Yanayosababishwa na Block za Sekunde 25](../research/what-25-second-blocks-actually-change) | Uchunguzi wa kina zaidi kuhusu muda mfupi wa block |
| [Mfumo wa Uendelevu wa Mtandao](./Network_Sustainability_Mechanism.md) | Jinsi utaratibu wa kuondoa ada na kuzitoa tena ulioanza kutumika NU7 unavyofanya kazi, pamoja na namba zake |
| [Sprout](./Sprout.md) | Bwawa lililoondolewa NU7 |
| [Kurejesha Fedha](../using-zcash/recovering-funds) | Maana ya kusimamishwa kwa Sprout kwa fedha za zamani |
| [Miamala](../using-zcash/transactions) | Muda wa kuisha na uthibitisho baada ya NU7 |

---

---

Mfululizo: [Faharasa ya Maboresho ya Mtandao](../start-here/network-upgrades) · Iliyotangulia: [Ironwood](../zcash-tech/ironwood)
