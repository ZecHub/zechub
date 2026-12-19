<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU5.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU5

NU5 ilianza kufanya kazi kwenye mainnet ya Zcash katika block 1,687,104 (Mei 31, 2022 UTC).

> **Rekodi ya kihistoria.** Ukurasa huu unaeleza NU5 kama ilivyokuwa ilipoanza kutumika Mei 31, 2022. Huenda maboresho ya baadaye ya mtandao yamebadilisha kanuni hizi. Kwa hali ya sasa, angalia [Maboresho ya Mtandao](/start-here/network-upgrades).

NU5 (Uboreshaji wa Mtandao wa 5) ni uboreshaji wa sita wa mtandao wa Zcash [](../start-here/network-upgrades), uliotekelezwa na [ZIP 252](https://zips.z.cash/zip-0252). Ni uboreshaji mkubwa wa kriptografia. Ulianzisha itifaki ya malipo ya faragha ya Orchard, iliyojengwa kwa mfumo wa uthibitishaji wa Halo 2, pamoja na Anwani za Pamoja na umbizo jipya la muamala wa toleo la 5. NU5 ilitolewa katika toleo la Electric Coin Company la zcashd v5.0.0. zcashd imestaafishwa tangu wakati huo; angalia [Full Nodes](/zcash-tech/full-nodes).

## Muhtasari

| | |
|---|---|
| **Ilianza kutumika** | Mainnet block 1,687,104, Mei 31, 2022 (UTC) |
| **Jina jingine** | Uboreshaji wa Mtandao wa 5, uboreshaji wa sita wa mtandao wa Zcash |
| **Uliotekelezwa na** | [ZIP 252](https://zips.z.cash/zip-0252), ulitolewa katika zcashd 5.0.0 |
| **Kitambulisho cha tawi la makubaliano** | c2d6d0b4 |
| **Mabadiliko makuu** | Bwawa la Orchard kwenye Halo 2 ([ZIP 224](https://zips.z.cash/zip-0224)), Anwani za Pamoja ([ZIP 316](https://zips.z.cash/zip-0316)), miamala ya toleo la 5 ([ZIP 225](https://zips.z.cash/zip-0225)) |
| **Usanidi unaoaminika** | Hakuna kwa Orchard |
| **Tangu Ironwood** | Orchard inaruhusu matumizi ya fedha kutoka humo pekee (NU6.3, Julai 28, 2026) |

## Kwa nini ni muhimu

Bwawa la faragha linaweza kuaminika kwa kiwango tu cha usanidi uliolitengeneza. Mabwawa mawili ya kwanza ya faragha ya Zcash, Sprout na Sapling, kila moja lilihitaji hafla ya usanidi unaoaminika ya mara moja ili kuzalisha vigezo vyake vya siri. Ikiwa vigezo hivyo vingehifadhiwa badala ya kuharibiwa, mtu angeweza kutengeneza ZEC bandia bila mtu yeyote kutambua. Bwawa la Orchard la NU5 linaondoa wasiwasi huo kwa kutumia mfumo wa uthibitishaji wa Halo 2, ambao hauhitaji hafla hiyo.

## Usanidi unaoaminika

[Orchard](../zcash-tech/orchard) ni itifaki ya faragha iliyoanzishwa na NU5, iliyofafanuliwa katika [ZIP 224](https://zips.z.cash/zip-0224). Imejengwa kwa mfumo wa uthibitishaji wa Halo 2, unaotumia mbinu inayoitwa PLONKish arithmetization kwenye mzunguko wa mikunjo ya Pallas na Vesta. Faida yake ya kivitendo ni rahisi: Halo 2 hauhitaji usanidi unaoaminika wala mfuatano wa marejeo uliopangwa, kwa hiyo hakuna kigezo cha siri kinachoweza kutumiwa vibaya.

Sprout na Sapling zote zilitegemea usanidi unaoaminika. Kikundi cha watu kilifanya hafla ya kuunda vigezo vya kila bwawa, na kila mtu alipaswa kuamini kwamba angalau mmoja wao aliharibu sehemu yake ya siri. Orchard huondoa dhana hiyo. Mabwawa ya zamani bado yapo baada ya NU5, kwa hiyo dhamana ya kutokuwepo kwa usanidi inatumika kwa fedha ulizonazo kwenye bwawa la Orchard.

![Before NU5, Sprout and Sapling needed a trusted setup ceremony. After NU5, the Orchard pool uses the Halo 2 system and needs no trusted setup](/content-images/nu5-trusted-setup-5447dbe3f2.webp)

## NU5 ilibadilisha nini

NU5 ilijumuisha mabadiliko kadhaa ya makubaliano, ambayo yote yalianza kutumika pamoja katika block 1,687,104.

1. Iliongeza bwawa la faragha la Orchard (ZIP 224), itifaki inayotumia Halo 2 iliyoelezwa hapo juu.
2. Iliongeza umbizo la muamala wa toleo la 5 (ZIP 225), mpangilio uliorekebishwa wenye sehemu tofauti za data za uwazi, Sapling na Orchard mpya. Sehemu za Sprout ziliondolewa, na umbizo la zamani la toleo la 4 lilibaki kuwa halali baada ya kuanza kutumika.
3. Ilianzisha Anwani za Pamoja na funguo za kutazama za pamoja (ZIP 316), zilizoelezwa katika sehemu inayofuata.
4. Ilipitisha kutobadilishika kwa kitambulisho cha muamala (ZIP 244), njia mpya ya kukokotoa kitambulisho cha muamala inayotenganisha kile ambacho muamala hufanya na mathibitisho na sahihi zinazoidhinisha muamala huo.
5. Ilipitisha usimbaji sanifu wa pointi za Jubjub (ZIP 216) ili kuondoa usimbaji usio sanifu na kuimarisha kanuni zinazobainisha muamala halali.
6. Iliwezesha usambazaji wa miamala ya toleo la 5 kupitia mtandao wa rika-kwa-rika (ZIP 239).

NU5 pia ilisasisha ZIP kadhaa zilizokuwepo (32, 203, 209, 212, 213, 221, na 401) ili zijumuishe bwawa jipya la Orchard.

## Anwani za Pamoja

Kabla ya NU5, kila bwawa lilikuwa na aina yake ya anwani, na mtumaji alipaswa kujua ni aina gani uliyotaka. Anwani za Pamoja, zilizofafanuliwa katika [ZIP 316](https://zips.z.cash/zip-0316), hubadilisha hali hiyo. Anwani moja ya Pamoja inaweza kujumuisha vipokezi vya zaidi ya bwawa moja, kwa hiyo pochi ya mtumaji huchagua tu anwani bora zaidi inayoiunga mkono.

![A unified address bundles receivers for several pools: a transparent receiver, a Sapling receiver, and a new Orchard receiver](/content-images/nu5-unified-address-6e2c84f66e.webp)

Funguo za kutazama za pamoja hufanya kazi vivyo hivyo kwa ajili ya kutazama. Hutoa uwezo wa kusoma taarifa katika mabwawa yanayojumuishwa na anwani. Kwa maelezo zaidi kuhusu hilo, angalia ukurasa wa [Funguo za kutazama](../zcash-tech/viewing-keys).

## Mahali NU5 ilipo

NU5 ilifuata maboresho ya awali ya Zcash: Overwinter, Sapling, Blossom, Heartwood, na Canopy. Ilianza kutumika kwenye mainnet Mei 31, 2022. Mzunguko wa mikunjo wa Orchard ulichaguliwa kwa sababu unaunga mkono urudiaji, ambao ni msingi wa kazi za baadaye za kupanua uwezo. NU5 ni mtangulizi wa moja kwa moja wa mfululizo wa maboresho ya NU6 na NU6.x, ambao ulijengwa juu ya bwawa la Orchard na baadaye kulifanyia marekebisho.

## Maelezo ya Msingi

Tatizo la usanidi unaoaminika: Sprout (2016) na Sapling (2018) kila moja lilihitaji hafla ya mara moja ili kuzalisha vigezo vya siri, na usalama ulitegemea angalau mshiriki mmoja kuharibu kipande chake. Ikiwa kila mshiriki angehifadhi kwa siri nakala, ingewezekana kutengeneza ZEC bandia. Orchard huondoa dhana hiyo kabisa: Halo 2 haitumii usanidi unaoaminika wala mfuatano wa marejeo uliopangwa, kwa hiyo hakuna siri inayoweza kutumiwa vibaya.

NU5 ilijumuisha mabadiliko kadhaa ya makubaliano yaliyoanza kutumika pamoja: bwawa la Orchard (ZIP 224), umbizo la muamala wa toleo la 5 (ZIP 225), Anwani za Pamoja (ZIP 316), kutobadilishika kwa kitambulisho cha muamala (ZIP 244), usimbaji sanifu wa pointi za Jubjub (ZIP 216), na usambazaji wa miamala ya v5 kutoka rika hadi rika (ZIP 239). Pia ilisasisha ZIP 32, 203, 209, 212, 213, 221, na 401 ili zijumuishe bwawa jipya.

## Mfano wa kielelezo

Mabwawa ya zamani ni kama masanduku ya kuhifadhia vitu yenye mchanganyiko wa kufungua uliotengenezwa katika hafla ya kikundi ya mara moja — unaamini kwamba kila mshiriki aliharibu nakala yake. Orchard ni kama sanduku ambalo kufuli lake hujithibitisha upya kila linapotumiwa: hakuna hafla, hakuna siri kuu, wala kitu chochote ambacho kingeweza kuhifadhiwa. Anwani za Pamoja ni kama kadi ya biashara inayoorodhesha kila mlango — wa uwazi, Sapling, Orchard — na mgeni huchagua mlango anaoweza kufungua.

## Uchambuzi wa Kina

Halo 2 hutumia PLONKish arithmetization kwenye mzunguko wa mikunjo ya Pallas na Vesta — mikunjo miwili inayofaa kwa pairing inayokamilishana, ambayo ndiyo huwezesha urudiaji: mathibitisho yanayothibitisha mathibitisho mengine. Urudiaji huo ndio msingi unaotegemewa na kazi za baadaye za kupanua uwezo za Zcash. Mpangilio wa muamala wa v5 hutenganisha sehemu za uwazi, Sapling na Orchard na kuondoa sehemu za Sprout; umbizo la zamani la toleo la 4 lilibaki kuwa halali baada ya kuanza kutumika. ZIP 244 hukokotoa upya kitambulisho cha muamala kutokana na kile ambacho muamala hufanya, si kutokana na mathibitisho na sahihi zinazoidhinisha muamala huo, na hivyo kuondoa njia zinazoweza kusababisha ubadilishaji wa muamala.

## Makosa ya Kawaida

- **Kudhani kwamba NU5 iliondoa usanidi unaoaminika kwa kila bwawa.** Ni Orchard pekee isiyohitaji hafla; vigezo vya Sapling bado vipo, kwa hiyo dhamana ya kutokuwepo kwa usanidi inatumika kwa fedha zilizohifadhiwa katika Orchard.
- **Kudhani kwamba anwani au pochi za zamani ziliacha kufanya kazi.** NU5 iliongeza chaguo; aina za anwani za kila bwawa na umbizo la muamala la v4 ziliendelea kuwa halali.
- **Kuchanganya Orchard na Halo 2.** Orchard ni itifaki/bwawa la faragha; Halo 2 ni mfumo wa uthibitishaji unaotumika humo.
- **Kuchukulia Anwani za Pamoja kuwa ndizo aina pekee za anwani.** Ni umbizo la ziada unaloweza kutumia pochi yako inapoliunga mkono.
- **Kuamini kwamba NU5 ilibadilisha utoaji wa fedha au faragha iliyokuwepo.** Iliongeza bwawa na miundo; ZEC iliyokuwepo na faragha yake havikuguswa.


## Kilichotokea baadaye kwa Orchard

Orchard ilifanya kazi kwa miaka minne kabla ya kasoro kugunduliwa. Mwishoni mwa Mei 2026, mtafiti Taylor Hornby aligundua hitilafu ya uthabiti katika saketi ya Orchard: kizuizi kilichokosekana katika kifaa kimoja (CVE-2026-54496), ambacho kilikuwepo tangu NU5. Hakuna ushahidi kwamba hitilafu hiyo iliwahi kutumiwa vibaya.

1. **Juni 2, 2026:** soft fork ya dharura ilisimamisha miamala ya Orchard.
2. **Juni 3, 2026:** [NU6.2](/zcash-tech/nu6-2) ilirekebisha saketi na kuwezesha tena Orchard.
3. **Julai 28, 2026:** [Ironwood (NU6.3)](/zcash-tech/ironwood) iliongeza bwawa jipya la faragha. Orchard ilianza kuruhusu matumizi ya fedha kutoka humo pekee: thamani inaweza kutoka humo, na hakuna thamani mpya inayoweza kuingia.

Anwani za Pamoja zinaendelea kufanya kazi, kwa sababu Ironwood hutumia muundo uleule wa kipokezi kama Orchard. Ukurasa wa [Halo](/zcash-tech/halo) unaeleza hitilafu hiyo kwa undani zaidi.

## Kamusi

| Neno | Maana rahisi |
|---|---|
| Uboreshaji wa mtandao (NU) | Mabadiliko yaliyoratibiwa ya kanuni za makubaliano za Zcash, yanayoanza kutumika katika urefu maalumu wa block |
| Orchard | Bwawa la faragha lililoanzishwa na NU5, lililojengwa kwa mfumo wa uthibitishaji wa Halo 2 |
| Halo 2 | Mfumo wa uthibitishaji unaotumika na Orchard ambao hauhitaji usanidi unaoaminika |
| Usanidi unaoaminika | Hafla ya mara moja inayounda vigezo vya siri vya bwawa na inayohitaji kuaminika kwamba vigezo hivyo vitaharibiwa |
| Anwani ya Pamoja | Anwani moja inayoweza kujumuisha vipokezi vya zaidi ya bwawa moja (ZIP 316) |
| Kitambulisho cha tawi la makubaliano | Kitambulisho kinachoonyesha seti ya kanuni ambazo muamala unahusiana nazo |

## Maswali ya kawaida

<FaqItem q="Je, NU5 inabadilisha ZEC yangu au faragha yangu?">

Hapana. NU5 iliongeza bwawa jipya la faragha na umbizo jipya la anwani. ZEC yako iliyopo haijaathiriwa, na faragha yako haijapunguzwa. Wakati huo, kuhamisha fedha kwenda Orchard kulikupa bwawa ambalo halihitaji usanidi unaoaminika. Orchard haikubali tena thamani mpya tangu Ironwood (NU6.3), kwa hiyo fedha mpya za faragha huenda kwenye bwawa la Ironwood.

</FaqItem>

<FaqItem q="Orchard ni nini?">

Orchard ni itifaki ya faragha ya Zcash iliyoanzishwa na NU5. Inatumia mfumo wa uthibitishaji wa Halo 2, kwa hiyo haihitaji hafla ya usanidi unaoaminika.

</FaqItem>

<FaqItem q="Je, ninahitaji kufanya jambo lolote?">

Hapana. Pochi inayoiunga mkono hushughulikia NU5 kwa niaba yako. Unaweza kuendelea kutumia anwani za zamani, na unaweza kuanza kutumia Anwani za Pamoja pochi yako inapozitoa.

</FaqItem>

<FaqItem q="Anwani ya Pamoja ni nini?">

Ni anwani moja inayoweza kuwa na vipokezi vya zaidi ya bwawa moja. Pochi ya mtumaji huchagua bwawa inayoiunga mkono, kwa hiyo huhitaji kutoa anwani tofauti kwa kila aina.

</FaqItem>

<FaqItem q="Je, NU5 huondoa usanidi unaoaminika kwa fedha zangu za zamani?">

Si kwa kurudi nyuma. Orchard haihitaji usanidi unaoaminika, lakini vigezo vya awali vya bwawa la Sapling bado vipo baada ya NU5. Dhamana ya kutokuwepo kwa usanidi inatumika kwa fedha zilizohifadhiwa katika bwawa la Orchard.

</FaqItem>

<FaqItem q="Je, umbizo la zamani la muamala liliacha kufanya kazi?">

Si wakati huo. NU5 iliongeza umbizo la toleo la 5, na umbizo la zamani la toleo la 4 liliendelea kuwa halali baada ya kuanza kutumika. NU7 ilifanya miamala ya toleo la 4 kuwa batili ilipoanza kutumika Novemba 6, 2026 ([ZIP 259](https://zips.z.cash/zip-0259), ambayo inatekeleza ZIP 2003).

</FaqItem>

## Jaribu kuelewa

**Sprout na Sapling zote zilihitaji hafla ya usanidi unaoaminika. Bwawa la Orchard la NU5 lilibadilisha nini kuhusu hilo, na kwa nini ni muhimu?**

Orchard imejengwa kwa mfumo wa uthibitishaji wa Halo 2, ambao hauhitaji usanidi unaoaminika wala mfuatano wa marejeo uliopangwa. Hilo huondoa hatari ya vigezo vya siri vilivyobaki kutumiwa kutengeneza ZEC bandia. Dhamana hiyo inatumika kwa fedha zilizohifadhiwa katika bwawa la Orchard. Vigezo vya Sapling za zamani bado vipo baada ya NU5.

## Nyenzo

- [ZIP 252: Utekelezaji wa NU5 Uboreshaji wa Mtandao](https://zips.z.cash/zip-0252)
- [ZIP 224: Itifaki ya Faragha ya Orchard](https://zips.z.cash/zip-0224)
- [ZIP 225: Umbizo la Muamala wa Toleo la 5](https://zips.z.cash/zip-0225)
- [ZIP 316: Anwani za Pamoja na Funguo za Kutazama za Pamoja](https://zips.z.cash/zip-0316)
- [Uboreshaji wa Mtandao wa 5](https://z.cash/upgrade/nu5/)
- [Electric Coin Company: Toleo la zcashd 5.0.0](https://electriccoin.co/blog/new-release-5-0-0/)

## Tazama pia

- [Zcash Maboresho ya Mtandao](../start-here/network-upgrades)
- [Mabwawa ya Faragha](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Funguo za kutazama](../zcash-tech/viewing-keys)
- [NU6.1](../zcash-tech/nu6-1)

## Kurasa Zinazohusiana

- [Orchard](./Orchard.md) — jinsi itifaki ya faragha ya NU5 iliyoanzishwa inavyofanya kazi
- [Halo](./Halo.md) — mfumo wa uthibitishaji usiohitaji usanidi unaoaminika unaotumika na Orchard
- [Anwani za Pamoja](./Unified_Addresses.md) — uchambuzi wa kina wa anwani za ZIP 316
- [Sapling](./Sapling.md) — bwawa la awali la faragha, ambalo bado linategemea hafla yake ya usanidi
- [NU6](./NU6.md) — uboreshaji unaofuata, uliojengwa juu ya bwawa la Orchard
- [zk_SNARKS](./zk_SNARKS.md) — teknolojia ya maarifa sifuri inayotumika chini yake

---

Mfululizo: [Faharasa ya Maboresho ya Mtandao](../start-here/network-upgrades) · Iliyotangulia: [Canopy](../zcash-tech/canopy) · Inayofuata: [NU6](../zcash-tech/nu6)
