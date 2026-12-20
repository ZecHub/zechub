<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# NU7

NU7 iliwashwa kwenye Zcash Mainnet katika block 3,543,405 mnamo Novemba 6, 2026 (02:34 UTC; jioni ya Novemba 5 katika maeneo ya saa ya Marekani), na imekuwa ikifanya kazi tangu wakati huo.

> **Rekodi ya kihistoria.** Ukurasa huu unaeleza NU7 jinsi ulivyokuwa ulipowashwa mnamo Novemba 6, 2026. Maboresho ya baadaye ya mtandao huenda yalibadilisha sheria hizi. Kwa hali ya sasa, tazama [Maboresho ya Mtandao](/start-here/network-upgrades).

NU7 ni Zcash [uboreshaji wa mtandao](../start-here/network-upgrades), uliotekelezwa kupitia [ZIP 259](https://zips.z.cash/zip-0259). Ulipunguza muda kati ya block kutoka sekunde 75 hadi sekunde 25, ukaweka kikomo cha idadi ya vitendo vya faragha vinavyoweza kutoshea katika block moja, ukaanza kuondoa 60% ya ada za miamala kwenye mzunguko ili ziweze kutolewa tena kwa wachimbaji wa baadaye, na kufanya miamala ya toleo la 4 kuwa batili, jambo lililostaafisha bwawa la zamani la Sprout. Haukuanzisha muundo mpya wa muamala. Kitambulisho cha tawi la makubaliano yake ni `0x77190ad9`.

## Kwa muhtasari

| | |
|---|---|
| **Kuwashwa** | Block 3,543,405 ya Mainnet, Novemba 6, 2026, 02:34 UTC. Testnet: block 4,465,026, Oktoba 4, 2026 |
| **Utekelezaji kupitia** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **Kitambulisho cha tawi la makubaliano** | 77190ad9 |
| **Mabadiliko makuu** | Block za sekunde 25 ([ZIP 218](https://zips.z.cash/zip-0218)), vikomo vya vitendo vya faragha, Utaratibu wa Uendelevu wa Mtandao ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), miamala ya toleo la 4 hairuhusiwi ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Ruzuku ya block** | 0.52083333 ZEC kwa kila block, kutoka 1.5625. Takriban ZEC 1,800 bado hutolewa kila siku |
| **Ada** | 60% ya ada za kila block huondolewa kwenye mzunguko na kutolewa tena kwa wachimbaji kuanzia block 8,939,664 (inakadiriwa kuwa karibu Februari 2031) |
| **Sprout** | Haiwezi kutumika, kwa sababu ni miamala ya toleo la 4 pekee inayoweza kuitumia |
| **Programu** | Zebra 7.0.0 au toleo jipya zaidi. Hakuna toleo la zcashd lenye usaidizi wa NU7 |

## Kwa nini ni muhimu

Kabla ya NU7, ulisubiri sekunde 75 kwa wastani ili kupata uthibitisho wa kwanza, jambo ambalo ni polepole kwa kaunta ya duka, amana ya soko la kubadilishana sarafu au ubadilishaji wa cross-chain. NU7 ulipunguza muda huo hadi takriban sekunde 25 bila kuchapisha ZEC zaidi: zawadi kwa kila block ilipunguzwa hadi theluthi moja, kwa hiyo utoaji wa kila siku ulibaki vilevile. Pia ni uboreshaji wa kwanza unaoongeza utaratibu unaolenga kulipia usalama wa mtandao baada ya zawadi za block kupungua.

Je, wewe ni mgeni katika Zcash? Anza na [Zcash ni niniZEC na Zcash](../start-here/what-is-zec-and-zcash) na [Mabwawa ya Faragha](../using-zcash/shielded-pools), kisha urudi hapa.

## Mfano wa kulinganisha

Fikiria mnyororo kama njia ya treni. Kabla ya NU7, treni iliondoka kila baada ya sekunde 75 na ingeweza kubeba abiria wengi kadiri walivyotoshea katika MB 2. NU7 huendesha treni kila baada ya sekunde 25, humlipa kila dereva theluthi moja ya nauli ya zamani ili jumla ya kila siku ibaki vilevile, na huweka kikomo cha idadi ya abiria wazito zaidi (vitendo vya faragha) wanaoweza kupanda treni moja, ili treni yoyote isichukue muda mrefu sana kukaguliwa.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## Mabadiliko ya NU7

### Lengo la sekunde 25 kati ya block (ZIP 218)

- Marekebisho ya ugumu sasa hulenga block moja kila **sekunde 25** badala ya sekunde 75, kwa hiyo block hufika mara tatu zaidi.
- Ruzuku ya block iligawanywa kwa tatu: **0.52083333 ZEC** kwa kila block katika kipindi cha sasa cha kupunguzwa kwa nusu (awali ilikuwa 1.5625 ZEC). Utoaji wa kila siku hubaki takriban ZEC 1,800 (block 3,456 kwa siku badala ya 1,152).
- Kupunguzwa kwa nusu bado hutokea kila baada ya miaka minne. Kwa kuwa block huwa za haraka zaidi, kupunguzwa kwa nusu kunakofuata kulihamishwa hadi block **6,132,390**, inayokadiriwa kuwa mwishoni mwa Novemba 2028 kwa muda wa sekunde 25 kati ya block (ZIP 259).
- Kipindi cha wastani wa ugumu kiliongezeka kutoka block 17 hadi **block 102**, kwa hiyo marekebisho bado hutazama muda unaokaribiana na ule wa awali.
- Muda chaguomsingi wa kuisha kwa muamala uliongezeka kutoka block 40 hadi **block 120**, hivyo unabaki takriban dakika 50.

### Vikomo vya vitendo vya faragha (ZIP 218)

Kila block sasa ina bajeti ya pamoja na vikomo kwa kila bwawa:

| Kikomo | Kwa kila block |
|---|---|
| Vitendo vyote vya faragha katika mabwawa yote | 330 |
| Vitendo vya Orchard | 330 |
| Vitendo vya Ironwood | 330 |
| Ingizo + matokeo ya Sapling | 300 |
| Sprout JoinSplits | haviruhusiwi |

Kabla ya NU7, block kamili ya MB 2 ingeweza kuwa na takriban vitendo Orchard 617 au vitendo vya Ironwood, au matokeo ya Sapling takriban 2,107, bila vikomo kwa kila bwawa. ZIP 218 huweka vikomo vipya ili hali mbaya zaidi kwa node na pochi zinazofanya usawazishaji iwe chini kuliko awali hata kukiwa na block mara tatu zaidi (kwa mfano, kipimo data cha juu zaidi cha usawazishaji wa miamala ya faragha kwa light client hushuka kutoka takriban MB 271 hadi 169 kwa siku), huku upitishaji wa itifaki ya Orchard ukiongezeka zaidi ya mara mbili (kutoka takriban miamala 2.9 hadi 6.6 kwa sekunde kwa miamala yenye vitendo 2).

### Utaratibu wa Uendelevu wa Mtandao (ZIP 235 + ZIP 237)

- **Kuondoa ada (ZIP 235):** 60% ya ada za miamala katika kila block huondolewa kwenye mzunguko; 40% iliyobaki huenda kwa mchimbaji kama awali. Tofauti na uchomaji, ZEC zilizoondolewa hufuatiliwa ili ziweze kutolewa tena baadaye.
- **Kutolewa tena (ZIP 237):** ZEC zilizoondolewa huhifadhiwa katika hali ya makubaliano ya umma inayoitwa Salio la Thamani la NSM. Salio hilo lilianzishwa katika NU7 kwa thamani ambayo wachimbaji hawakuwa wamechukua hapo awali. Kuanzia block **8,939,664** (inakadiriwa kuwa karibu Februari 2031), kila block hutoa sehemu maalum ya salio hilo pamoja na ratiba ya kawaida ya kupunguzwa kwa nusu.
- Kikomo cha jumla ya sarafu zinazoweza kutolewa hakiongezeki. Salio likiisha, utoaji hufuata ratiba ya zamani ya kupunguzwa kwa nusu kikamilifu.
- NU7 haikutekeleza **[ZIP 233](https://zips.z.cash/zip-0233)** (uondoaji wa hiari unaofanywa na watumiaji) au **[ZIP 234](https://zips.z.cash/zip-0234)** (kubadilisha kupunguzwa kwa nusu na mkunjo laini). Kura za wamiliki wa sarafu zilichagua muundo unaohifadhi kupunguzwa kwa nusu katika ZIP 237.
- Nambari (salio la kuanzia la ZEC 368.58, sehemu ya salio inayotolewa kwa kila block, na sababu ya kuanza katika block 8,939,664) ziko kwenye ukurasa wa [Utaratibu wa Uendelevu wa Mtandao](./Network_Sustainability_Mechanism.md).

### Miamala ya toleo la 4 hairuhusiwi (ZIP 2003)

- Kuanzia NU7 na kuendelea, kila muamala wa toleo la 4 ni batili: si uhamisho wa Sprout pekee, bali pia miamala ya uwazi pekee na ya Sapling iliyoundwa kwa muundo wa v4. Miamala ya toleo la 5 (NU5) na toleo la 6 ([Ironwood](../zcash-tech/ironwood)) haijabadilika.
- Uhamisho wa Sprout upo katika muundo wa v4 pekee, kwa hiyo bwawa la [Sprout](../zcash-tech/sprout) haliwezi tena kutumika. Tazama [Kurejesha Fedha](../using-zcash/recovering-funds).

### Mambo madogo zaidi

- Marekebisho ya sheria za hazina ya maendeleo ili vyanzo vya ufadhili viendane na block za sekunde 25 ([ZIP 207](https://zips.z.cash/zip-0207) Marekebisho ya 2, [ZIP 214](https://zips.z.cash/zip-0214) Marekebisho ya 3), na usasishaji wa orodha ya anwani za vyanzo vya ufadhili ([ZIP 2008](https://zips.z.cash/zip-2008)).
- Node za NU7 hutangaza toleo la itifaki ya mtandao **170190** kwenye Mainnet na hukata muunganisho wa wenzao wa zamani baada ya kuwashwa.

## Mambo ambayo NU7 haikufanya

- **Hakuna muundo mpya wa muamala.** NU7 iliepuka kimakusudi uhamishaji mwingine wa pochi na kichanganuzi mara tu baada ya Ironwood kuanzisha miamala ya v6.
- **Hakuna mabadiliko kwenye kikomo cha jumla ya sarafu au mzunguko wa miaka minne wa kupunguzwa kwa nusu.**
- **Hakuna mabadiliko kwenye muda wa kukomaa kwa coinbase.** Sarafu zilizochimbwa bado zinahitaji block 100 kabla ya kutumika (sasa takriban dakika 42 badala ya takriban saa 2).
- **Hakuna bwawa jipya la faragha.** Ironwood (NU6.3) bado ndilo bwawa jipya zaidi; Orchard linaendelea kuruhusu matumizi pekee, kama lilivyokuwa tangu Ironwood.

## Mambo ambayo kila kundi lilipaswa kufanya

- **Waendeshaji wa node:** endesha [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) au toleo jipya zaidi. Zebra 7 huhamisha hifadhidata yake kutoka umbizo v28 hadi v29 inapoanza mara ya kwanza, na Zebra 6.x haiwezi kusoma v29, kwa hiyo hifadhi nakala ya `state/v28` kabla ya kusasisha. `zcashd` haina toleo la NU7 (toleo lake jipya zaidi ni 6.20.0, la Juni 2026); mwongozo wa uhamishaji wa API wa Zebra kitabu cha [zcashd](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) huonyesha jinsi kila RPC ya `zcashd` inavyolingana na Zebra, [Zallet](../zcash-tech/zallet) au mbadala wake. Tazama [Node Kamili](../zcash-tech/full-nodes) na mwongozo wa [Zebra Ulioimarishwa](../guides/hardened-zebrad).
- **Pochi:** acha kuunda miamala ya v4, tumia muda chaguomsingi wa kuisha wa block 120, dumisha kina cha anchor cha block 3 (sasa takriban dakika 1.25) na uzingatie vikomo vya vitendo kwa kila block. Muamala unaovunja kikomo peke yake hauwezi kuchimbwa kamwe.
- **Watumiaji wa hardware wallet:** kifaa cha kusaini pia kinahitaji usaidizi wa NU7, si programu ya simu au kompyuta pekee. Keystone haikuweza kusaini miamala ya Zcash baada ya kuwashwa hadi firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (Novemba 11, 2026); tazama mwongozo wa [Keystone](../guides/keystone-zashi).
- **Masoko ya kubadilishana sarafu na huduma za malipo:** uthibitisho sasa huchukua sekunde 25, kwa hiyo idadi ileile ya uthibitisho huchukua theluthi moja ya muda. Kagua upya idadi ya uthibitisho wa amana kulingana na muda na usalama unaoutaka hasa, badala ya kuendelea kutumia idadi ya zamani kwa mazoea.
- **Wachimbaji na mabwawa:** programu za uchimbaji na violezo lazima vitumie ruzuku mpya, mgawanyo wa ada na vikomo vya vitendo; block zinazoundwa kwa sheria za zamani hukataliwa.

## Makosa ya kawaida

- **“Node yangu ya zamani bado inafanya kazi, kwa hiyo iko sawa.”** Kwa NU7 pekee, ZIP 259 iliondoa sheria ya kawaida iliyofanya programu ya kabla ya uboreshaji ijizime kabla ya kuwashwa. Zebra 6.x au node ya `zcashd` inaweza kubaki mtandaoni ikifuata sheria za zamani na kujitenga kimyakimya na mnyororo halisi. Hakikisha node yako inaonyesha urefu ulio juu ya 3,543,405 na inalingana na kichunguzi cha block.
- **“Block za haraka zaidi zinamaanisha ZEC nyingi zaidi zinachapishwa.”** Hapana. Ruzuku kwa kila block ilishuka hadi theluthi moja, kwa hiyo utoaji wa kila siku haujabadilika.
- **“60% ya ada huchomwa milele.”** Hapana. Huondolewa na baadaye kutolewa tena kwa wachimbaji kupitia NSM; kikomo cha jumla ya sarafu zinazoweza kutolewa hakijabadilika.
- **“Watumiaji wa Sprout pekee ndio walioathiriwa na mabadiliko ya v4.”** Pochi au hati yoyote ambayo bado inazalisha miamala ya v4, ikiwemo ya uwazi pekee na ya Sapling, iliacha kufanya kazi. Miamala ya v4 iliyokuwa inasubiri ilibatilika ilipowashwa, na kusaini tena pekee hakuwezi kuifanya iwe halali.
- **“Mipangilio inayotegemea idadi ya block itaendelea kama awali.”** Kila kitu kinachopimwa kwa block (uthibitisho, muda wa kuisha, nyakati za kufunga, muda wa kusubiri) sasa hupita mara tatu zaidi kwa muda halisi.

## Istilahi

| Istilahi | Maana rahisi kwa Kiingereza |
|---|---|
| Muda lengwa kati ya block | Muda wa wastani kati ya block ambao marekebisho ya ugumu yanalenga: sekunde 25 tangu NU7 |
| Ruzuku ya block | ZEC mpya inayoundwa katika kila block, inayogawanywa kati ya mchimbaji na vyanzo vya hazina ya maendeleo |
| Kitendo cha faragha | Kizio kimoja cha kazi ya faragha katika muamala (kitendo cha Orchard au Ironwood, au ingizo au tokeo la Sapling) |
| Utaratibu wa Uendelevu wa Mtandao (NSM) | Sheria zinazoondoa sehemu ya ada kwenye mzunguko na kuzitoa tena kwa wachimbaji wa baadaye |
| Salio la Thamani la NSM | Jumla ya sasa ya umma ya ZEC zilizoondolewa kwenye mzunguko na kusubiri kutolewa tena |
| Muamala wa toleo la 4 | Muundo wa muamala kutoka Sapling, uliofanywa batili na NU7; v5 na v6 bado ni halali |
| Kitambulisho cha tawi la makubaliano | Nambari inayotambulisha seti ya sheria za makubaliano; sahihi hujumuisha nambari hii, kwa hiyo muamala uliosainiwa kwa sheria za zamani huwa batili chini ya sheria mpya |

## Maswali ya kawaida

<FaqItem q="NU7 iliwashwa lini?">

Katika block 3,543,405 ya Mainnet mnamo Novemba 6, 2026 saa 02:34 UTC. Testnet iliwashwa mapema zaidi, katika block 4,465,026 mnamo Oktoba 4, 2026.

</FaqItem>

<FaqItem q="Je, zawadi ya block ilibadilika?">

Kwa kila block, ndiyo: 0.52083333 ZEC badala ya 1.5625 ZEC. Kwa siku, hapana: takriban ZEC 1,800 kwa hali zote mbili.

</FaqItem>

<FaqItem q="Je, Sprout ZEC yangu imepotea?">

Haiwezi tena kuhamishwa, kwa sababu matumizi ya Sprout yanahitaji miamala ya v4, ambayo sasa ni batili. Tazama [Kurejesha Fedha](../using-zcash/recovering-funds) ili kuelewa maana yake kwa vitendo.

</FaqItem>

<FaqItem q="Je, ninahitaji pochi mpya?">

Unahitaji toleo la pochi linalotumia NU7. Ukurasa wa ZecHub[Pochi](../using-zcash/wallets) unaonyesha ni pochi zipi zinazoendana na NU7.

</FaqItem>

<FaqItem q="Ada zitaanza kutolewa tena lini?">

Katika block 8,939,664 ya Mainnet, inayokadiriwa kuwa karibu Februari 2031 ikiwa block zitaendelea kuwa na wastani wa sekunde 25.

</FaqItem>

<FaqItem q="Kwa nini NU7 iliruka muundo mpya wa muamala?">

Ili kuepusha pochi na vichanganuzi kufanya uhamishaji wa pili mara tu baada ya muundo wa v6 wa Ironwood, na kwa sababu mgawanyo wa ada hukokotolewa kwa kila block, kwa hiyo hakuna sehemu mpya ya muamala iliyohitajika.

</FaqItem>

## Hakiki uelewa wako

1. Kwa nini utoaji wa ZEC kwa siku unabaki vilevile baada ya NU7?
2. Nini hutokea kwa 60% ya ada zinazoondolewa kwenye mzunguko?
3. Kwa nini fedha za Sprout haziwezi kutumika baada ya NU7?
4. Kwa nini node ambayo haikuwahi kusasishwa ina hatari kubwa zaidi katika uboreshaji huu?

**Majibu:** (1) ruzuku kwa kila block ilipunguzwa hadi theluthi moja huku block zikiongezeka mara tatu; (2) huwekwa kwenye Salio la Thamani la NSM na kutolewa tena kwa wachimbaji kuanzia block 8,939,664; (3) matumizi ya Sprout yanapatikana katika muundo wa v4 pekee, ambao NU7 uliufanya kuwa batili; (4) ZIP 259 iliondoa uzimaji wa kiotomatiki, kwa hiyo node ya zamani inaweza kuendelea kufanya kazi kwenye mnyororo usio sahihi.

## Rasilimali

- [ZIP 259: Utekelezaji wa NU7 Uboreshaji wa Mtandao](https://zips.z.cash/zip-0259)
- [ZIP 218: Muda Lengwa wa Sekunde 25 Kati ya Block](https://zips.z.cash/zip-0218)
- [ZIP 235: Kuondoa 60% ya Ada za Miamala Kwenye Mzunguko](https://zips.z.cash/zip-0235)
- [ZIP 237: Utaratibu wa Uendelevu wa Mtandao: Utoaji Unaohifadhi Kupunguzwa kwa Nusu](https://zips.z.cash/zip-0237)
- [ZIP 2003: Kuzuia miamala ya toleo la 4](https://zips.z.cash/zip-2003)
- [Zebra Madokezo ya toleo la 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash Jukwaa la Jumuiya: NU7 Ratiba](https://forum.zcashcommunity.com/t/nu7-timeline/57655)

## Kurasa Zinazohusiana

| Ukurasa | Sababu ya kuhusiana |
|---|---|
| [Ironwood](./Ironwood.md) | uboreshaji uliotangulia katika mfululizo huu, ulioanzisha miamala ya v6 |
| [Mabadiliko Halisi ya Block za Sekunde 25](../research/what-25-second-blocks-actually-change) | maelezo ya kina kuhusu muda mfupi zaidi wa block |
| [Utaratibu wa Uendelevu wa Mtandao](./Network_Sustainability_Mechanism.md) | jinsi taratibu za kuondoa ada na kuzitoa tena zilizowashwa na NU7 zinavyofanya kazi, pamoja na nambari |
| [Sprout](./Sprout.md) | bwawa lililostaafishwa la NU7 |
| [Kurejesha Fedha](../using-zcash/recovering-funds) | maana ya kufungia kwa Sprout kwa fedha za zamani |
| [Miamala](../using-zcash/transactions) | muda wa kuisha na uthibitisho baada ya NU7 |

---

---

Mfululizo: Faharasa ya [Maboresho ya Mtandao](../start-here/network-upgrades) · Iliyotangulia: [Ironwood](../zcash-tech/ironwood)
