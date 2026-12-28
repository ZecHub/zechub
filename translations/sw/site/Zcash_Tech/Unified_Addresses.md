[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Unified_Addresses.md)

# Uthibitishaji wa Anwani Jumuishi (unified address; UA) (ZIP 316)

## Kwa ufupi

- Anwani jumuishi (UA) ni mfuatano mmoja unaobeba kipokezi kimoja au zaidi: cha uwazi (transparent), Sapling, au Orchard.
- Usimbuaji una hatua nne: Bech32m, ubadilishaji wa kinyume wa F4Jumble, ukaguzi wa ujazaji, na uchanganuzi wa vipokezi.
- Mfuatano unaoweza kusimbuliwa bado unaweza kuwa batili. ZIP 316 inaorodhesha kanuni ambazo kila programu inayotumia anwani lazima itekeleze.
- Anwani zinazoanza na `u1` hufuata Revision 0 ya ZIP 316, ambayo iko Hai. Revision 2 inaongeza viambishi awali vya `zu` na `tu`, na bado ni Rasimu kufikia Desemba 2026.
- Hakuna aina ya kipokezi cha Ironwood. Tangu NU6.3, pochi hutuma malipo ya kipokezi cha Orchard kwenye bwawa la Ironwood.

## Maelezo ya Msingi

Huu ni mwongozo wa kujifunzia. Haujumuishi kisimbuaji wala maktaba ya malipo. Kwa chochote kinachoshughulikia fedha halisi, fuata [ZIP 316](https://zips.z.cash/zip-0316) na utumie utekelezaji unaodumishwa uliounganishwa hapa chini.

### Kwa nini kusimbua Bech32m hakutoshi

Anwani Jumuishi huandikwa kwa Bech32m, lakini baiti zilizomo ndani zimevurugwa. Kabla ya kusimba, ZIP 316 hutumia mgeuzo unaoweza kutenduliwa unaoitwa **F4Jumble** kwa mzigo wote wa data. Mabadiliko yoyote kwenye mzigo wa data huathiri sehemu yake yote.

Hii hulinda dhidi ya mashambulizi mawili. Katika shambulizi moja, mshambuliaji hutengeneza anwani inayolingana na yako katika herufi za kwanza na za mwisho. Katika jingine, mshambuliaji hubadilisha anwani yako ili bado iweze kusimbuliwa lakini ikose kipokezi chake cha faragha. F4Jumble hufanya mashambulizi yote mawili kuwa ghali zaidi kwa kiasi kikubwa.

Ulinzi huu hufanya kazi tu ikiwa programu yako inatekeleza kila hatua na ukaguzi wa usimbuaji.

### Hatua ya 1: Simbua Bech32m na ukague mtandao

- Soma sehemu inayosomeka na binadamu (HRP), maandishi kabla ya `1` ya mwisho. Kwa Revision 0, ni `u` kwenye Mainnet na `utest` kwenye Testnet. Anwani za Mainnet huanza na `u1`.
- Thibitisha jumla ya ukaguzi ya Bech32m. Kataa mifuatano ambayo jumla yake ya ukaguzi ni sahihi kwa Bech32 pekee.
- Kataa mifuatano inayochanganya herufi kubwa na ndogo.
- Zima kikomo cha herufi 90 cha kiwango asili cha Bech32 kwa sababu anwani jumuishi kwa kawaida huwa ndefu zaidi.
- Geuza thamani za biti 5 kuwa baiti za biti 8. Biti zozote zilizobaki lazima ziwe sifuri, zisizidi nne.

### Hatua ya 2: Geuza F4Jumble kinyume

F4Jumble ni muundo wa Feistel wenye raundi 4, uliojengwa kwa kutumia kitendakazi cha heshi cha BLAKE2b.

- **Urefu wa ingizo:** ZIP 316 hukubali baiti 38 hadi 4,194,368. Revision 0 awali iliweka kiwango cha chini kuwa baiti 48; kiwango chochote kati ya hivyo kinaruhusiwa kwa anwani ya Revision 0.
- **Gawanya:** sehemu ya kushoto ina baiti `min(64, floor(length / 2))`; sehemu ya kulia ni baiti zilizobaki.
- **Vitendakazi vya heshi:** G na H hutumia viambishi awali vya ubinafsishaji `UA_F4Jumble_G` na `UA_F4Jumble_H`, vikifuatwa na nambari ya raundi na, kwa G, kaunta ya block.
- **Mpangilio:** Usimbaji hutumia G(0), H(0), G(1), H(1). Usimbuaji hutumia H(1), G(1), H(0), G(0).

### Hatua ya 3: Kagua na uondoe ujazaji

Kabla ya kuvuruga data, kisimbaji huongeza baiti 16 mwishoni: HRP katika herufi ndogo za ASCII, iliyojazwa kwa baiti sifuri.

- Linganisha baiti 16 za mwisho na ujazaji unaotarajia kwa HRP kutoka hatua ya 1.
- Ikiwa hazilingani, kataa anwani; zikilingana, ziondoe.

### Hatua ya 4: Changanua vipengee

Baiti zilizobaki ni orodha ya vipengee `(typecode, length, content)`. Nambari ya aina na urefu ni nambari za compactSize zinazotumia baiti moja kwa thamani ndogo. Zote mbili lazima ziwe zisizozidi `0x2000000`. Kataa thamani kubwa zaidi.

| Nambari ya aina | Kipokezi | Urefu wa maudhui |
|---|---|---|
| `0x00` | Cha uwazi (P2PKH) | Baiti 20 |
| `0x01` | Cha uwazi (P2SH) | Baiti 20 |
| `0x02` | Sapling | Baiti 43 |
| `0x03` | Orchard | Baiti 43 |

Hakikisha urefu wa kila kipokezi kinachojulikana unalingana na jedwali. Kataa vipengee vilivyokatika na baiti za ziada mwishoni.

### Ni kipokezi kipi cha kulipia

Mtumaji lazima atumie aina ya kipokezi anayoipendelea zaidi kati ya zile anazotumia: Orchard, kisha Sapling, halafu cha uwazi. ZIP 316 hairuhusu watumiaji kubadilisha mpangilio huu isipokuwa katika majaribio ambayo wamechagua kushiriki.

Maboresho mawili ya mtandao yanaathiri kinachofuata:

- **NU6.3 (Julai 28, 2026).** Malipo kwa kipokezi cha nje cha Orchard lazima yaende kwenye bwawa la Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)). Muundo wa anwani haukubadilika.
- **NU8 (Desemba 17, 2026).** Hakuna thamani mpya inayoweza kuingia kwenye bwawa la Sapling, kwa hiyo pochi zinaweza kufadhili matokeo ya Sapling kutoka kwenye madokezo ya Sapling pekee. Pochi zinapaswa pia kuacha kuweka vipokezi vya Sapling katika anwani jumuishi mpya ([ZIP 219](https://zips.z.cash/zip-0219)).

### Kanuni za kukataa anwani za `u1`

Kataa anwani nzima ikiwa mojawapo ya yafuatayo ni kweli:

- **Hakuna kipokezi cha faragha.** Anwani ya Revision 0 inahitaji angalau kipokezi kimoja cha Sapling au Orchard. Kipengee kisichotambulika hakihesabiwi.
- **Nambari za aina zinazorudiwa.** Kila nambari ya aina inaweza kutokea mara moja tu.
- **Mpangilio usio sahihi.** Vipengee lazima viwe katika mpangilio wa kupanda wa nambari za aina.
- **Vipokezi viwili vya uwazi.** Anwani inaweza kuwa na P2PKH au P2SH, lakini si vyote viwili.
- **Maudhui batili.** Kila kipokezi kinachotambuliwa lazima kiwe halali kulingana na kanuni zake za usimbaji.
- **Muundo usio sahihi.** Hii inajumuisha ujazaji usio sahihi, urefu usio sahihi, vipengee vilivyokatika na baiti za ziada mwishoni.
- **Nambari ya aina inayopaswa kueleweka.** Vipengee kuanzia `0xE0` hadi `0xFC` haviruhusiwi katika anwani ya Revision 0, hata kama programu yako inajua maana yake.

Puuza vipengee vingine usivyovitambua. Kanuni hii huruhusu pochi za zamani kusoma anwani zenye aina mpya zaidi za vipokezi.

### Vipengee vya metadata

Nambari za aina kuanzia `0xC0` hadi `0xFC` zimehifadhiwa kwa metadata, yaani, maelezo ambayo si kipokezi. Mtumaji hapaswi kamwe kuchagua kipengee cha metadata kama mahali pa kutuma malipo.

| Nambari ya aina | Maana | Cha kufanya kwenye anwani |
|---|---|---|
| `0xC0` | Urefu wa block wa siku ya kuzaliwa, kwa funguo za kutazama pekee | Puuza |
| `0xC1`, `0xC2` | Data ya utoaji wa funguo, kwa funguo kamili za kutazama pekee | Puuza |
| `0xC3` hadi `0xDF` | Haijagawiwa | Puuza |
| `0xE0` | Urefu wa block wa mwisho wa muda wa anwani | Kwa Revision 2 pekee: itekeleze, au kataa anwani |
| `0xE1` | Muda wa mwisho wa anwani | Kwa Revision 2 pekee: itekeleze, au kataa anwani |
| `0xE2` | Ulinganifu wa faharasa ya baada ya quantum, kwa funguo za kutazama pekee | Hairuhusiwi kwenye anwani |
| `0xE3` hadi `0xFC` | Haijagawiwa | Kataa anwani |

### Mabadiliko ya Revision 2

Revision 2 ya ZIP 316 ni Rasimu, kwa hiyo maelezo yanaweza kubadilika. Revision 1 iliondolewa.

| | Revision 0 | Revision 2 `zu` | Revision 2 `tu` |
|---|---|---|---|
| Kiambishi awali cha Mainnet | `u1` | `zu1` | `tu1` |
| Vipokezi vya uwazi | Si lazima | Haviruhusiwi | Vinaruhusiwa |
| Kipokezi cha faragha kinahitajika | Ndiyo | Kwa vitendo, ndiyo | Hapana |
| Metadata ya mwisho wa muda | Hairuhusiwi | Inaruhusiwa | Inaruhusiwa |

Viambishi awali vipya humwezesha mtu kuona kupitia herufi za mwanzo ikiwa anwani inaweza kupokea fedha za uwazi.

NU8 pia ilianzisha matokeo ya uwazi yanayolindwa na sahihi za baada ya quantum (PQ). [ZIP 273](https://zips.z.cash/zip-0273), ambayo pia ni Rasimu, inayapa nambari ya aina ya kipokezi ya muda `0x04` yenye baiti 33 za maudhui. Wazalishaji wanaweza kukiweka tu katika anwani ya `tu`, peke yake au pamoja na kipokezi cha Orchard. Kwa anwani za kizingiti (sahihi nyingi) za ZIP 48, kipokezi cha PQ lazima kiwe kipokezi pekee.

### Ushauri kwa wasanidi programu

- **Tumia maktaba zinazodumishwa kwa fedha halisi.** Kwa programu ya wavuti, fikiria kukompaili crate ya Rust `zcash_address` hadi WebAssembly badala ya kuandika kisimbuaji katika JavaScript.
- **Linganisha vipokezi vilivyosimbuliwa.** Mifuatano miwili tofauti ya anwani jumuishi inaweza kuwa na kipokezi kimoja, kwa hiyo kulinganisha mifuatano pekee kunaweza kukosa ulinganifu.
- **Onyesha sehemu ya kutosha ya anwani.** Ukifupisha anwani jumuishi kwenye skrini, ZIP 316 inahitaji kuonyesha angalau herufi 20 za mwanzo.
- **Jaribu kwa kutumia vielelezo rasmi.** Ichukulie kichanganuzi ulichoandika mwenyewe kama mradi wa kujifunzia hadi kipitishe majaribio hayo.

### Istilahi

| Istilahi | Maana |
|---|---|
| Unified address (UA) | Mfuatano mmoja wa anwani wenye kipokezi kimoja au zaidi |
| Receiver | Data inayohitajika kumlipa mtu kwa kutumia itifaki maalumu |
| Item | Ingizo moja katika anwani jumuishi: kipokezi au kipande cha metadata |
| Typecode | Nambari inayotambulisha aina ya kipengee |
| Consumer | Programu inayosoma anwani, kama pochi inayotuma |
| Producer | Programu inayounda anwani |
| HRP | Sehemu inayosomeka na binadamu, kiambishi awali kinachotaja aina ya anwani na mtandao |
| Bech32m | Usimbaji wa maandishi unaotumiwa kwa mifuatano ya anwani jumuishi |
| F4Jumble | Hatua ya kuvuruga data inayoweza kutenduliwa, inayolinda anwani jumuishi dhidi ya kubadilishwa |
| Malleability | Uwezo wa kubadilisha anwani kuwa nyingine halali bila funguo za mmiliki wake |

## Picha / Mfano

Fikiria anwani jumuishi kama bahasha iliyofungwa yenye kadi kadhaa zilizo na lebo ndani. Kila kadi ni njia tofauti ya kumlipa mtu yuleyule.

Ili kuitumia, fungua bahasha (Bech32m), panga tena vilivyomo vilivyochanganywa (F4Jumble), kagua muhuri (ujazaji), kisha soma kadi (vipokezi). Ikiwa muhuri umevunjika au kadi imerudiwa, kataa bahasha nzima.

## Makosa ya Kawaida

- **Kusimama baada ya Bech32m.** Jumla sahihi ya ukaguzi haisemi chochote kuhusu vipokezi vilivyomo ndani.
- **Kuchukulia mpangilio wa nambari za aina kuwa mpangilio wa malipo.** Vipengee huhifadhiwa kuanzia nambari ya aina ya chini hadi ya juu. Upendeleo wa malipo ni orodha tofauti inayoanza na Orchard.
- **Kutafuta kipokezi cha Ironwood.** Kipokezi cha Orchard (`0x03`) kinajumuisha mabwawa yote mawili kwa sababu kipokezi ni sehemu ya itifaki.
- **Kutumia kanuni za Revision 2 kwa anwani ya `u1`.** Metadata ya mwisho wa muda ni halali tu pamoja na viambishi awali vya `zu` na `tu`.

## Rasilimali

- [ZIP 316: Anwani Jumuishi na Funguo Jumuishi za Kutazama](https://zips.z.cash/zip-0316)
- Crate ya [`zcash_address`](https://github.com/zcash/librustzcash/tree/main/components/zcash_address) na [vielelezo vyake vya majaribio ya anwani jumuishi](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)
- Crate ya [`f4jumble`](https://github.com/zcash/librustzcash/tree/main/components/f4jumble) na [vielelezo vyake vya majaribio](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
- [ZIP 326: Matokeo ya NU6.3 kwa Pochi](https://zips.z.cash/zip-0326) (Rasimu)
- [ZIP 219: Kuzima Uongezaji wa Thamani Mpya kwenye Bwawa la Thamani la Mnyororo wa Sapling](https://zips.z.cash/zip-0219) (hali ya Rasimu, inatumika Mainnet tangu NU8)
- [ZIP 273: Itifaki ya Uwazi ya Baada ya Quantum](https://zips.z.cash/zip-0273) (hali ya Rasimu, inatumika Mainnet tangu NU8)

## Kurasa Zinazohusiana

- [Anwani Jumuishi](/using-zcash/unified-addresses): mwongozo wa mtumiaji, bila maelezo ya usimbaji.
- [Zcash Anwani](/zero-to-zero-knowledge/zcash-addresses): utangulizi wa aina za anwani kwa wanaoanza.
- [Kuonyesha Zcash Anwani](/guides/visualizing-zcash-addresses): mifano ya anwani jumuishi zenye vipokezi tofauti.
- [Funguo za Kutazama](/zcash-tech/viewing-keys): funguo zinazotumia usimbaji wa ZIP 316.
- [Orchard](/zcash-tech/orchard): itifaki iliyo nyuma ya kipokezi cha `0x03`.
- [Ironwood](/zcash-tech/ironwood): bwawa ambalo sasa hupokea malipo hayo.
- [NU8](/zcash-tech/nu8): uboreshaji uliozuia Sapling kuongezewa thamani mpya.
