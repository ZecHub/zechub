# Anwani za Umoja (Unified Addresses)

> Anwani moja inayotoa njia kadhaa za kukulipa. Pochi yako (wallet) na pochi ya mtumaji huchagua kiotomatiki njia bora zaidi.

## Kwa kifupi

- Anwani ya Umoja (Unified Address, UA) hujumuisha vipokezi kadhaa, kama vile vipokezi vya faragha (shielded) na vya uwazi (transparent), katika mfuatano mmoja.
- Pochi ya mtumaji huchagua kipokezi cha faragha zaidi inachounga mkono. Mpangilio ni Orchard, kisha Sapling, halafu kipokezi cha uwazi.
- UA lazima iwe na angalau kipokezi kimoja cha faragha (ZIP 316, toleo la 0).
- UAs za mainnet huanza na `u1`. Rasimu ya toleo la ZIP ingebadilisha hili, kwa hiyo angalia ZIP ikiwa unategemea viambishi awali.

## Kwa nini ilianzishwa

Kabla ya UAs, watu walilazimika kuchagua kati ya anwani za uwazi, Sapling na Orchard, na watumaji walihitaji kujua bwawa (pool) gani mpokeaji alitumia. UA huondoa hitaji hilo la kuchagua: unashiriki anwani moja, na aina mpya za vipokezi zinaweza kuongezwa baadaye bila kutoa muundo mpya wa anwani.

## Hali ya ZIP 316

| Toleo | Hali | Kiambishi awali cha anwani ya mainnet |
|---|---|---|
| Toleo la 0 | Inatumika | `u1` (HRP `u`) |
| Toleo la 1 | Limeondolewa | Halitumiki |
| Toleo la 2 | Rasimu | `zu` kwa anwani za faragha pekee, `tu` kwa anwani zenye kipokezi cha uwazi |

Toleo la 2 halijapitishwa. Katika rasimu hiyo, anwani ya `zu` huenda isiwe na vipokezi vya uwazi, jambo linalowawezesha watu kutambua kwa kuangalia tu iwapo anwani inaweza kuvuja taarifa on-chain. Pia hubadilisha viambishi awali vya funguo za kutazama kuwa `uvf` na `uvi`. Hadi litakapopitishwa, maelezo yote hapa chini yanaeleza toleo la 0.

## Vipi kuhusu Ironwood?

ZIP 316 haifafanui kipokezi tofauti cha Ironwood. Kwa mujibu wa mwongozo wa [ZODL kuhusu Ironwood](https://support.zodl.com/article/56-what-is-the-ironwood-shielded-pool), fedha zako zilizopo za faragha hubaki katika Orchard hadi uzihamishe; anwani zako hazibadiliki. Tazama [Ironwood](/zcash-tech/ironwood).

## Kwa wasanidi programu: muundo wa UA
*Huu ni mwongozo wa kujifunza, si kifungua data kilichofungashwa wala maktaba ya malipo ya kunakili na kubandika. Unaeleza muundo wa Anwani ya Umoja ili uweze kuelewa jinsi maktaba zinazodumishwa zinavyofanya kazi ndani ya mfumo. Kwa chochote kinachoshughulikia fedha halisi, fuata vipimo vya [ZIP-316](https://zips.z.cash/zip-0316) na utekelezaji rasmi uliounganishwa hapa chini.*

### Muhtasari

Anwani ya Umoja (UA) ni mfuatano mmoja wa anwani unaobeba kipokezi kimoja au zaidi: **cha uwazi**, **Sapling** au **Orchard**. Pochi inayolipa huchagua kipokezi bora zaidi inachounga mkono.

Fikiria UA kama bahasha iliyofungwa yenye kadi kadhaa zilizo na lebo. Kila kadi huwakilisha njia tofauti ya kukufikia. Ili kukagua anwani, programu lazima:

1. **Ifungue bahasha:** Isimbue mfuatano wa maandishi.
2. **Irekebishe mpangilio wa vilivyomo:** Itendue uchanganyaji wa kinga (**F4Jumble**).
3. **Isome kila kadi:** Itoe vipokezi vya kibinafsi.
4. **Itumie sheria za itifaki:** Ipuuze au ikatae vipengee kulingana na safu ya misimbo ya aina yake.

---

### Kwa nini “kusimbua Bech32m tu” hakutoshi

UA hutumia usimbaji wa maandishi wa Bech32m, lakini kusimbua Bech32m pekee hakufichui vipokezi vinavyoweza kutumika.

ZIP-316 huchanganya kimakusudi sehemu ya data kwa kutumia **F4Jumble** kabla ya kuisimba. ZIP inaeleza malengo mawili ya F4Jumble: ukinzani wa karibu dhidi ya shambulio la second-preimage na kutoweza kubadilishwa kwa namna isiyoidhinishwa. Kwa vitendo, hali hii hufanya iwe vigumu sana kubadilisha sehemu ya anwani huku kiambishi awali na kiambishi tamati vikiendelea kuonekana kuwa halali.

> **Kanuni muhimu:** Kinga dhidi ya uwezo wa kubadilisha data hufanya kazi tu ikiwa programu yako itatekeleza mchakato mzima wa kusimbua na kuthibitisha. Kusimbua kwa sehemu huondoa usalama huku kukiacha hatari yote.

---

### Mchakato wa kusimbua, hatua kwa hatua

### Hatua ya 1: Simbua Bech32m na ukague mtandao
- **Sehemu inayosomeka na binadamu (HRP):** `u` hutambulisha mainnet; `utest` hutambulisha testnet. *(UAs za mainnet huanza na `u1`, ambapo `1` ni kitenganishi cha Bech32. Hili ni toleo la 0 la ZIP; toleo la 2 la rasimu hutumia viambishi awali tofauti.)*
- **Kikomo cha urefu:** Bech32m ya kawaida hutumia kikomo cha herufi 90. Kwa kawaida UAs huzidi kikomo hiki, kwa hiyo ukaguzi wa kawaida wa urefu lazima uzimwe kwenye kisimbuaji.
- Badilisha maneno ya Bech32m ya biti 5 kuwa baiti za kawaida za biti 8.

### Hatua ya 2: Tendua F4Jumble
F4Jumble ni mtandao wa Feistel wa raundi 4 uliojengwa kwa kutumia BLAKE2b:
- **Urefu wa nusu ya kushoto:** baiti `min(64, floor(length / 2))`. Kikomo cha baiti 64 kinalingana na ukubwa wa juu zaidi wa matokeo ya BLAKE2b. Nusu ya kulia ina sehemu iliyobaki ya data.
- **Vitendaji vya hash:** Hubadilishana kati ya G na H kwa kutumia lebo zisizobadilika za ubinafsishaji (`UA_F4Jumble_G` na `UA_F4Jumble_H`).
- **Mpangilio wa raundi:** Usimbaji wa kuelekea mbele hutumia G(0) → H(0) → G(1) → H(1). Ugeuzaji (kutendua uchanganyaji) hutumia H(1) → G(1) → H(0) → G(0).
- **Ukaguzi wa masafa:** Kataa ingizo lililo nje ya mipaka ya ukubwa wa sehemu ya data ya ZIP-316.

### Hatua ya 3: Ondoa ujazaji na uthibitishe HRP
Kabla ya kuchanganya data, kisimbaji huongeza baiti 16 zenye HRP, kisha hujaza nafasi iliyobaki kwa sufuri.
- Ondoa baiti 16 za mwisho baada ya kutendua uchanganyaji.
- Thibitisha kuwa HRP iliyopachikwa inalingana na mtandao unaotarajiwa (`u` au `utest`). Hili huzuia anwani za testnet kukubaliwa kimakosa kwenye mainnet.

### Hatua ya 4: Toa vipokezi
Sehemu ya data iliyobaki ina vipengee vya `(typecode, length, content)`, ambapo msimbo wa aina na urefu huhifadhiwa kama nambari za compact-size (baiti moja kwa thamani ndogo). Misimbo ya aina ya vipokezi inayojulikana:

| Msimbo wa aina | Aina ya kipokezi       | Urefu wa maudhui |
| :------- | :------------------ | :------------- |
| `0x00`   | Cha uwazi (P2PKH) | Baiti 20       |
| `0x01`   | Cha uwazi (P2SH)  | Baiti 20       |
| `0x02`   | Sapling             | Baiti 43       |
| `0x03`   | Orchard             | Baiti 43       |

Zaidi ya hizi, ZIP-316 huhifadhi safu mbili zaidi kwa ajili ya uoanifu wa baadaye:

- **`0xC0`–`0xDF` (metadata isiyohitaji kueleweka):** Wateja lazima wapuuze vipengee vya metadata wasivyovitambua katika safu hii.
- **`0xE0` na `0xE1` (metadata ya muda wa kuisha iliyotengewa na inayohitaji kueleweka):** Sajili ya sasa ya ZIP-316 imetenga misimbo hii kwa urefu wa block na muda wa kuisha kwa anwani. Wateja lazima waelewe vipengee hivi au wakatae anwani.
- **`0xE2`–`0xFC` (metadata isiyotengewa inayohitaji kueleweka):** Wateja lazima wakatae anwani wakikutana na kipengee wasichokitambua katika safu hii.

Kwa aina za vipokezi zinazojulikana, thibitisha kuwa urefu uliosimbwa unalingana na urefu wa maudhui uliobainishwa kwa aina hiyo. Kwa vipengee vya metadata, tumia urefu wa compact-size uliosimbwa ili kubaini urefu wa maudhui. Kataa vipengee vilivyokatika au baiti zozote za ziada mwishoni.

**Mpangilio unaopendelewa wa vipokezi.** Anwani ikishachanganuliwa kwa mafanikio, pochi au kifaa cha malipo kinapaswa kuchagua kipokezi bora zaidi kwa mpangilio huu: Orchard, kisha Sapling, halafu kipokezi cha uwazi.

---

### Kanuni za lazima za kukataa ZIP-316

**Kusimbua kwa mafanikio hakumaanishi kuwa anwani ni halali.** Pochi rasmi za Zcash hukataa kabisa anwani zinazokiuka kanuni zifuatazo. Vifaa vya wavuti lazima pia vizikatae ili kuzuia hitilafu za malipo:

- **Kukosekana kwa vipokezi vya faragha:** Anwani **lazima** iwe na angalau kipokezi kimoja cha Sapling au Orchard. UA iliyo na vipokezi vya uwazi pekee si halali kwa mujibu wa ZIP-316.
- **Misimbo ya aina inayojirudia:** Kila aina ya kipokezi inaweza kutokea mara moja tu, au chini ya hapo.
- **Misimbo ya aina isiyopangwa:** Vipokezi lazima viwekwe kwa mpangilio wa misimbo ya aina inayopanda kwa uthabiti.
- **Vipokezi vya uwazi vinavyokinzana:** UA inaweza kuwa na P2PKH au P2SH, lakini **kamwe isiwe na vyote viwili**.
- **Vipengee au ujazaji usio sahihi:** Viambishi awali vya mtandao visivyolingana, sehemu za data zilizokatika au urefu usiolingana lazima visababishe kukataliwa mara moja.
- **Misimbo ya aina isiyotambulika:** Wateja lazima wapuuze vipengee wasivyovitambua isipokuwa vipengee vilivyo katika safu ya metadata inayohitaji kueleweka (`0xE0`–`0xFC`), ambavyo lazima wavikatae wasipovitambua. Katika sajili ya sasa, `0xE0` na `0xE1` zimetengewa aina za muda wa kuisha, huku `0xE2`–`0xFC` zikiwa hazijatengewa. Bila kujali hili, kataa anwani yoyote isiyofuata kanuni za lazima za uhalali zilizo hapo juu, ikiwemo sharti la kuwa na kipokezi cha Sapling au Orchard.

---

### Mbinu bora kwa wasanidi programu

- **Linganisha vipokezi vilivyochanganuliwa, si mfuatano ghafi.** Simbua anwani kwanza kabla ya kuangalia usawa.
- **Tumia maktaba zinazodumishwa kwa chochote kinachoshughulikia fedha.** Kusanya crates rasmi za Rust (kama vile `zcash_address`) ili WebAssembly badala ya kusambaza visimbuaji maalum vya JavaScript.
- **Kuwa mwangalifu unapoandika vichanganua data mwenyewe.** Ukiandika kimoja kwa ajili ya kujifunza, kichukulie kama mradi wa mafunzo na kijaribu dhidi ya vekta rasmi zilizo hapa chini kabla ya kukiamini kwa jambo lolote.

---

### Vipimo rasmi na utekelezaji rejea

- **[ZIP-316: Anwani za Umoja na Funguo za Kutazama](https://zips.z.cash/zip-0316)**
- **[crate ya zcash_address (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/zcash_address)**
- **[crate ya f4jumble (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/f4jumble)**
- **Vekta rasmi za majaribio:**
  - [Vekta za majaribio za F4Jumble](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
  - [Vekta za majaribio za Anwani za Umoja](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)

---

## Maswali ya kawaida

<FaqItem q="Do I need a new address after Ironwood?">

Hapana. ZODL inasema kuwa anwani zilizopo hazibadiliki.

</FaqItem>

<FaqItem q="Can a UA contain only a transparent receiver?">

Si katika toleo la 0. Lazima iwe na angalau kipokezi kimoja cha Sapling au Orchard, na UA yenye vipokezi vya uwazi pekee si halali.

</FaqItem>

<FaqItem q="Will my u1 address stop working if revision 2 is adopted?">

ZIP haisemi. Toleo la 2 ni rasimu, kwa hiyo hakuna kilichobadilika bado. Fuata ZIP na maelezo ya matoleo ya pochi yako.

</FaqItem>

<FaqItem q="Can I decode a UA with a plain Bech32m decoder?">

Hapana. Sehemu ya data huchanganywa kwa F4Jumble kabla ya kusimbwa, kwa hiyo unahitaji mchakato kamili wa ZIP 316. Tumia maktaba inayodumishwa kwa chochote kinachoshughulikia fedha.

</FaqItem>

---

## Istilahi

| Istilahi | Maana |
| :----------------------- | :-------------------------------------------------------------------- |
| **Anwani ya Umoja (UA)** | Mfuatano mmoja wa anwani unaojumuisha mabwawa mengi ya vipokezi. |
| **Kipokezi** | Aina mahususi ya mahali pa kupokea malipo (cha uwazi, Sapling au Orchard). |
| **Bech32m** | Mpangilio wa usimbaji wa maandishi unaotumika kwa mifuatano ya UA. |
| **HRP** | Sehemu inayosomeka na binadamu au kiambishi awali cha mtandao (`u` au `utest`). |
| **F4Jumble** | Algoriti ya kuficha data inayoweza kutenduliwa na inayohakikisha uadilifu wa anwani. |
| **Msimbo wa aina** | Nambari katika kila kipengee inayobainisha aina ya kipokezi katika sehemu ya data. |
| **Uwezo wa kubadilisha data** | Kubadilisha baiti za anwani bila idhini na bila kugunduliwa. |

Tazama pia: [Funguo za Kutazama](/zcash-tech/viewing-keys) · [Ironwood](/zcash-tech/ironwood) · [Kichunguzi cha block kinaweza kuona nini kwenye Zcash](/zcash-tech/what-a-block-explorer-can-see)
