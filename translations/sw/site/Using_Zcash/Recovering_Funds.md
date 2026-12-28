# Zcash Kurejesha Fedha za Pochi

> **NU7 iliwashwa kwenye Mainnet tarehe 6 Novemba 2026 (UTC), kwenye block 3,543,405.** Inakataza miamala ya toleo la 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), na fedha za Sprout zinaweza kutumika tu katika miamala ya toleo la 4, kwa hivyo njia ya uhamishaji kutoka kwenye bwawa la zamani la Sprout haifanyi kazi tena.
>
> **Sprout sasa imeganda kabisa.** Vifaa vilivyopo haviwezi tena kuhamisha fedha za Sprout kwenda Sapling, anwani za uwazi, au mahali pengine popote. ZIP 2003 haiteketezi fedha za Sprout na inaacha uwezekano wa mbinu ya baadaye ya kurejesha fedha, lakini hakuna iliyopangwa kwa sasa. Ikiwa una funguo za Sprout, zihifadhi salama.

Njia ya kurejesha fedha inayofaa hutegemea kile ambacho bado unacho na mahali fedha zilipo. Maneno ya kurejesha pochi, funguo za kutumia pesa, funguo za kutazama, na mafaili ya pochi si vitu vinavyoweza kubadilishana. Maneno ya kurejesha pochi yanaweza kuzalisha funguo za pochi nyingi, lakini hayawezi kuchukua nafasi ya kila ufunguo wa zamani au faili ya pochi. Ufunguo wa kutazama unaweza kufichua shughuli za faragha lakini hauwezi kuidhinisha matumizi ya fedha.

## Usalama na wajibu

Ni muhimu kwa watumiaji kuelewa hatari zinazohusika katika kushughulikia funguo za faragha na kuzilinda dhidi ya ufikiaji usioidhinishwa. Usalama wa fedha hutegemea wajibu wa mtumiaji wa kulinda funguo zake za faragha. Urejeshaji hutegemea kuwa na mamlaka sahihi ya kutumia pesa na njia inayotumika kwa sasa kwa bwawa lililohifadhi fedha hizo. Weka taarifa za urejeshaji kuwa za faragha na usiwahi kushiriki maneno ya kurejesha pochi, funguo za kutumia pesa, au mafaili ya pochi na mtu yeyote usiyemwamini.

## Anza na ulicho nacho

> **Kabla ya kuanza:** kwanza bainisha **unachorejesha na taarifa gani za urejeshaji bado unazo**. Seed ya sasa ya pochi au ufunguo wa kutumia pesa unaotumika na usio wa Sprout huenda ukahitaji tu urejeshaji wa kawaida. Taarifa za zamani — kama seed ya Zecwallet Lite, `wallet.dat` ya zamani, au ufunguo wa kutumia pesa wa Sapling au Sprout ulio pekee yake — huenda zikahitaji njia maalumu ya urejeshaji.
>
> Ikiwa unadhani fedha ziko kwenye **Sprout**, thibitisha kuwa bado una mamlaka ya kutumia pesa kabla ya kutumia muda kujaribu kuzirejesha. Anwani ya `zc...` au taarifa za kutazama pekee hazitoshi kuhamisha fedha.
>
> **YWallet haitumii tena Zcash baada ya Ironwood.** Tumia **Zkool** kurejesha kawaida kwa zisizo za Sprout kutoka kwenye seed na funguo zinazotumika. Tumia **Argos** 2.0.0 au toleo la baadaye kwa urejeshaji wa Zecwallet Lite, mafaili ya pochi ya zamani, na funguo za kutumia pesa za Sapling zilizo pekee yake. Fedha za Sprout haziwezi kuhamishwa tangu NU7 (tazama dokezo hapo juu); Argos bado hutambua rekodi za Sprout katika faili ya pochi lakini haizichanganui wala kuzitumia tena.
>
> Tumia jedwali lililo hapa chini kulingana na **ulichonacho hasa**, si kifaa cha kurejesha fedha unachokumbuka kutumia.

| Ulichonacho | Anzia hapa |
| --- | --- |
| Maneno ya kurejesha pochi au **ufunguo wa kutumia pesa usio wa Sprout** unaotumika, kutoka kwenye pochi ya sasa au iliyohudumiwa hivi karibuni, ikijumuisha taarifa za zamani za YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Ufunguo wa kutazama pekee** | Zkool inaweza kuingiza funguo za kutazama zinazotumika kwa ufikiaji wa kusoma pekee, lakini ufunguo wa kutazama hauwezi kuidhinisha matumizi ya fedha za urejeshaji. Tafuta seed au ufunguo wa kutumia pesa unaolingana. |
| Seed ya maneno 24 ya **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite au zcashd `wallet.dat`, au ufunguo wa kutumia pesa wa Sapling ulio pekee yake | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Tumia [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 Novemba 2026) au toleo la baadaye: hili ndilo toleo la NU7, na timu ya Argos inawaomba watumiaji wa toleo la 1.6.1 na la awali kusasisha kabla ya kufagia fedha zozote mpya. |
| Taarifa za Sprout (salio la `zc...` katika `wallet.dat`, au ufunguo wa kutumia pesa wa Sprout) | Hakuna kifaa kinachoweza kuzihamisha tangu NU7; tazama dokezo lililo juu ya ukurasa huu. Zihifadhi salama. Njia ya zamani ya sidecar iliyo kwenye [mwongozo kamili wa uga](/research/zec-pool-migration/view) haifanyi kazi tena kwenye Mainnet. |
| Huna seed au ufunguo wa kutumia pesa unaofanya kazi, lakini una kifaa kilichofungwa, umesahau nenosiri, au diski imeharibika | [Urejeshaji wa kitaalamu](#professional-recovery-when-you-do-not-have-the-seed). Usiwahi kumtumia mtu aliyewasiliana nawe bila kuombwa seed au ufunguo wa kutumia pesa unaofanya kazi. |

## Fedha za zamani za faragha: Sprout, Sapling na Orchard

Huenda ZEC za faragha za zamani zikahitaji kuhamishwa kama sehemu ya urejeshaji. Njia inategemea bwawa la faragha ambalo kwa sasa limehifadhi fedha hizo.

### Njia ipi inafaa kwa bwawa gani

| Fedha zako ziko kwenye | Njia ya uhamishaji | Cha kufanya |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (haiwezekani tena) | Tangu NU7 ilipowashwa (block 3,543,405), fedha za Sprout haziwezi kuhamishwa kwenye Mainnet; tazama dokezo hapo juu. Hifadhi salama ufunguo wako wa `wallet.dat` au Sprout wa kutumia pesa. Argos 2.0.0 iliondoa uchanganuzi na matumizi ya Sprout, na njia ya zamani ya sidecar inategemea miamala ya toleo la 4 ambayo NU7 inakataza. |
| **Sapling** | **Sapling → Ironwood** | Hakuna mazingira ya urejeshaji ya Sprout yanayohitajika. Tumia pochi ya sasa inayoweza kurejesha au kutumia akaunti yako mahususi ya Sapling na kuunda miamala ya Ironwood. Usaidizi wa Ironwood pekee hauthibitishi usaidizi wa urejeshaji wa zamani wa Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard inaruhusu tu kutoka. Tumia mtiririko wa uhamishaji uliojengewa ndani wa pochi ya sasa inayooana kutoka Orchard kwenda Ironwood. Tazama [Fedha zilizorejeshwa na bwawa la Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Mfuatano wa maamuzi wa maswali matano

1. **Je, ni Sprout?** Maneno ya kurejesha pochi pekee yanaashiria njia ya baadaye ya urejeshaji ya enzi ya Sapling/Orchard, si Sprout. Anwani ya `zc...`, au pochi iliyorejeshwa inayoripoti salio la Sprout, inaashiria Sprout.
2. **Una taarifa gani za urejeshaji?** Tafuta `wallet.dat`, kompyuta ya zamani au datadir, nakala rudufu ya `z_exportwallet`, au ufunguo wa kutumia pesa wa Sprout uliotolewa nje. Anwani ya `zc...` pekee haitoshi.
3. **Argos au njia ya zamani ya sidecar?** Kwa Sprout, hakuna kati ya hizo inayofanya kazi tangu NU7: hifadhi funguo na usiendelee. Kwa fedha za uwazi, Sapling au Orchard zilizo kwenye `wallet.dat`, seed au faili ya Zecwallet Lite, au ufunguo wa kutumia pesa wa Sapling ulio pekee yake, tumia [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 au toleo la baadaye.
4. **Je, tayari una datadir ya zcashd iliyosawazishwa na isiyopunguzwa?** Hili ni muhimu kwa njia ya zamani ya sidecar pekee. Nakili data iliyopo ya node baada tu ya kuzima kwa usahihi; vinginevyo, mwongozo wa uga unaeleza chaguo za kutumia nakala ya hali au kuanza tangu mwanzo.
5. **Fedha zitaishia wapi?** **Ironwood.** Sprout hupitia Sapling kwanza kwa sababu hakuna muamala mmoja wa moja kwa moja kutoka Sprout kwenda Ironwood. Usiishie kwenye Sapling.

### Mwongozo Kamili wa Uhamishaji wa Bwawa la ZEC

Kwa marejeo kamili ya uhamishaji, yakiwemo maelezo ya kina ya njia za urejeshaji, amri, ada, mahitaji ya vifaa, masuala ya faragha, utatuzi wa matatizo, na dokezo za vyanzo, soma mwongozo kamili.

**Toleo la 1.1 · Ilisasishwa tarehe 18 Septemba 2026**

[Soma Mwongozo Kamili wa Uhamishaji wa Bwawa la ZEC katika ZecHub](/research/zec-pool-migration/view)

## Kurejesha Fedha kwa Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) ni mrithi Zcash anayedumishwa wa YWallet, iliyoundwa na msanidi programu huyo huyo. Inatumia njia za urejeshaji za uwazi na za kisasa za faragha, zikiwemo funguo za zamani za Sapling, lakini **si Sprout**.

Hali mbili zimeelezwa hapa:

1. **Kurejesha akaunti** kutoka kwenye maneno ya kurejesha pochi, ufunguo wa faragha, au ufunguo wa kutazama
2. **Kufagia fedha** kutoka kwenye pochi ambayo imewahi kutumia anwani za uwazi pekee

### 1) Kurejesha Akaunti

1. Sakinisha Zkool kutoka kwenye [ukurasa wa matoleo](https://github.com/hhanh00/zkool2/releases) na uifungue
2. Kwenye **Kidhibiti cha Akaunti** (ukurasa mkuu), gusa kitufe cha **+** ili ufikie skrini ya **Akaunti Mpya**
3. Weka **Jina la Akaunti** ili kuitambua akaunti hii
4. Washa **Unarejesha Akaunti?**. Hii itaonyesha sehemu za ufunguo na kimo cha kuzaliwa
5. Bandika ufunguo wako kwenye **Ufunguo (Maneno ya Kurejesha Pochi, Ufunguo wa Faragha, au Viewing Key)**. Zkool inakubali maneno ya kurejesha pochi, funguo za siri za Sapling, funguo zilizopanuliwa za uwazi, na funguo za kutazama zinazotumika. Ufunguo wa kutazama ni wa kusoma pekee na hauwezi kuidhinisha matumizi ya fedha.
6. Weka **Kimo cha Kuzaliwa** kwa akaunti ya zamani. Zkool haichanganui block kabla ya kimo hiki, kwa hivyo ikiwa huna uhakika, chagua kimo kilicho kabla ya shughuli ya kwanza ya pochi. Kimo cha kuzaliwa kikiwekwa juu mno, kinaweza kufanya miamala halisi ionekane haipo.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Hifadhi akaunti, kisha isawazishe

### Kurejesha seed kutoka kwenye pochi tofauti

Ikiwa seed ilitoka kwenye pochi inayofuata ZIP 316 — ikijumuisha ZODL (zamani Zashi), Zingo, au zcashd — washa **Chaguo za Juu** na uwashe **Tumia Anwani ya Ndani ya Chenji** kabla ya kuhifadhi.

ZIP 316 hutumia anwani tofauti ya ndani/chenji. Kurejesha mojawapo ya akaunti hizi bila **Tumia Anwani ya Ndani ya Chenji** kunaweza kufanya matokeo ya chenji yaonekane hayapo ingawa fedha bado zipo.

Sehemu nyingine mbili ziko chini ya **Chaguo za Juu**:

- **Kauli ya Ziada ya Siri (si lazima)**, ikiwa tu pochi ya awali ilitumia moja
- **Faharasa ya Akaunti**, ikiwa pochi ya awali ilikuwa na akaunti kadhaa kwenye seed moja. Huenda fedha zikawa chini ya faharasa tofauti

> **Sehemu hizi mbili huonekana tu mara tu maneno halali ya kurejesha pochi yanapowekwa kwenye sehemu ya Ufunguo.** Sehemu ikiwa tupu, au ina ufunguo wa faragha au wa kutazama, Zkool huonyesha tu **Tumia Anwani ya Ndani ya Chenji** na **H/W Ledger**. Bandika seed kwanza, kisha ufungue Chaguo za Juu.

### 2) Kufagia Fedha kutoka kwenye Pochi ya Uwazi Pekee

Ikiwa pochi au akaunti ya zamani ilikuwa na **ZEC za uwazi pekee**, rejesha akaunti kwanza, tafuta kila anwani ya uwazi iliyotumika, kisha hamisha fedha kwenye anwani ya sasa ya faragha unayoidhibiti. Usidhani kuwa brand ya zamani ya pochi ilitumia anwani za uwazi pekee kila wakati; baadhi ya bidhaa ziliongeza usaidizi wa faragha katika matoleo ya baadaye.

1. Rejesha akaunti kwa kutumia hatua zilizo hapo juu
2. Fungua akaunti na uende kwenye ukurasa wa **Pokea Fedha**
3. Gusa alama ya kioo cha kukuza kwenye upau wa juu (**Tafuta anwani nyingine za uwazi**). Pochi zinazobadilisha anwani, kama vile Ledger na Exodus, huzalisha anwani nyingi za uwazi kutoka kwenye seed moja, na kipengele hiki hupata zile zilizo na fedha
4. **Weka upya akaunti na uisawazishe baadaye.** Anwani mpya zilizopatikana hupata salio lao katika uchanganuzi unaofuata pekee, kwa hivyo ukiruka hatua hii itaonekana kana kwamba kufagia hakukupata kitu
5. Nenda kwenye ukurasa wa **Tuma**. Karibu na salio, utaona vitufe vitatu vyenye ikoni. Havina lebo za maandishi, kwa hivyo elekeza kielekezi juu yake au bonyeza kwa muda mrefu ili kuona majina yake:
   - **Faragha Moja** (ngao yenye muhtasari) huhamisha anwani moja ya uwazi kwa wakati mmoja
   - **Faragha Zote** (ngao thabiti) huhamisha kila kitu kutoka kwa anwani zote za uwazi mara moja
   - **Ondoa Faragha Zote** (kufuli iliyo wazi) hufanya kinyume chake, kwenda kwenye anwani ya uwazi

> **Faragha Moja ndilo chaguo lenye faragha zaidi.** Kuficha anwani kadhaa kwa faragha katika muamala mmoja huziunganisha hadharani kuwa mali ya mtu mmoja. Zkool huonya kuhusu hili kabla ya kuendesha Faragha Zote.

6. Kagua muamala na uutume

Ondoa Faragha Zote ni muhimu unapotoa fedha kwenda kwenye soko la kubadilishana sarafu linalokubali anwani za uwazi pekee. Vitufe vya kuficha kwa faragha huonekana tu ikiwa akaunti ina anwani ya faragha, na Ondoa Faragha Zote huonekana tu ikiwa ina anwani ya uwazi.

## Zecwallet Lite na urejeshaji wa pochi za zamani kwa Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) haidumishwi tena na hifadhi yake ya msimbo imehifadhiwa kwenye kumbukumbu. Uzalishaji wake wa seed hutofautiana na mpangilio unaotumiwa na pochi za sasa, kwa hivyo kuingiza maneno yale yale kwenye pochi ya kisasa kunaweza kukosa fedha zilizohifadhiwa kwenye anwani za ziada zinazozalishwa na Zecwallet Lite. [Argos](https://argos.sovright.com), kutoka kwa Sovright, ni mazingira ya urejeshaji ya kompyuta ya mezani yaliyoundwa kwa ajili ya hali hii na nyingine za urejeshaji wa zamani.

Argos husoma seed na mafaili ya pochi ya Zecwallet Lite, zcashd `wallet.dat`, na funguo za kutumia pesa zilizopanuliwa za Sapling zilizo pekee yake, kisha hurejesha fedha za uwazi, za Sapling na za Orchard kutoka humo. Tangu toleo la 2.0.0, haichanganui wala kutumia tena Sprout: faili ya pochi inapokuwa na rekodi za Sprout, Argos huzitambua, hueleza kizuizi cha NU7, na kurejesha funguo nyingine. Argos ni kifaa cha kurejesha fedha, si pochi ya matumizi ya kila siku: kagua taarifa chanzo kwenye kifaa chako, changanua, kisha fagia fedha kwenda kwenye pochi inayodumishwa unayoidhibiti.

Least Authority [ilipitia ukaguzi](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) wa kifaa hiki. Urejeshaji wenyewe ni bila malipo. Mchango wa hiari kwa Sovright unaweza kuonekana wakati wa kufagia.

> **Usiwahi kuandika seed kwenye tovuti.** Tovuti ya Argos ni ya kupakua programu na [mwongozo wa mtumiaji](https://argos.sovright.com/guide.html) pekee. Funguo hubaki kwenye programu ya kompyuta ya mezani iliyosainiwa. Uthibitishaji hufanywa kwenye kifaa chako kwa kutumia jumla ya ukaguzi ya BIP-39. Sehemu ya seed husafishwa uchanganuzi unapoanza. Mtu yeyote anayekutumia ujumbe akiomba seed hiyo “ili akusaidie kurejesha fedha zako” anakutapeli.

### Kabla ya kufungua Argos

1. Pakua programu ya kompyuta ya mezani kutoka kwenye [tovuti rasmi ya Argos](https://argos.sovright.com) au ukurasa wa matoleo wa [GitHub](https://github.com/sovright/argos/releases). Thibitisha jumla za ukaguzi au sahihi zinapochapishwa.
2. Tumia **Argos 2.0.0 au toleo la baadaye**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 Novemba 2026) husasisha ratiba ya makubaliano ya NU7, ikijumuisha uchaguzi wa matawi ya muamala, muda wa kuisha na vikomo vya vitendo vya faragha, na kugawanya ufagiaji mkubwa katika makundi. Watumiaji wa toleo la 1.6.1 na la awali wanapaswa kusasisha kabla ya kufagia fedha zozote mpya. Ikiwa urejeshaji ulisitishwa katika toleo la zamani, hifadhi pochi ya awali na data ya zamani ya urejeshaji: kusasisha hakufanyi miamala ya zamani iliyosainiwa kuwa halali. Kagua hali ya muamala uliohifadhiwa, kisha endesha uchanganuzi mpya na ukague pendekezo kabla ya kufagia tena.
3. Fanya kazi kwenye mashine unayoamini. Pendelea usimbaji fiche wa diski nzima. Usishiriki skrini wakati seed, kauli ya siri, au ufunguo wa kutumia pesa unaonekana.
4. Andaa anwani ya Unified Address kutoka kwenye pochi inayodumishwa unayoidhibiti, kama vile [ZODL](https://zodl.com/). Thibitisha anwani hiyo kwenye pochi kabla ya kuibandika kwenye Argos.

### Urejeshaji wa seed

1. Fungua Argos na uchague **Nina maneno yangu ya kurejesha pochi yenye maneno 24**. Urejeshaji wa seed hauhitaji faili ya pochi.
2. Bandika maneno hayo na ubofye **Thibitisha seed**. Ikisema seed ni halali, endelea.
3. Weka [**kimo cha block ya kuzaliwa**](../using-zcash/wallet-birthday-height), au kadirio la karibu la wakati pochi ilipoundwa. Kimo cha awali zaidi huchukua muda mrefu lakini ni salama zaidi kuliko kukisia wakati wa baadaye mno.
4. Chini ya vidhibiti vya seva, tumia mipangilio ya sasa ya seva, au weka URL za lightwalletd. URL zilizotenganishwa kwa koma hujaribiwa kwa mpangilio. Mifano ya umma:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Bandika anwani ya Unified Address lengwa.
6. Bofya **anza uchanganuzi**. Hili linaweza kuchukua dakika au siku kutegemea kimo cha kuzaliwa. Unaweza kutoka na kufungua tena mazingira yale yale; uchanganuzi utaendelea.
7. Uchanganuzi utakapokamilika, kagua salio, makadirio ya ada, na anwani lengwa, kisha ubofye **fagia**.

Kutangaza ufagiaji hakuwezi kutenduliwa. Hifadhi faili ya awali ya pochi hadi kila bwawa husika liwe limefagiliwa na pochi lengwa ionyeshe fedha zinazotarajiwa. Urejeshaji ukikamilika, acha kutumia siri za zamani badala ya kuendelea kuzitumia kwa shughuli mpya.

### Mafaili ya pochi na funguo zilizojitenga

Kwenye skrini ya kukaribisha, **Nina faili ya pochi** inajumuisha faili ya Zecwallet Lite, zcashd `wallet.dat`, au funguo za kutumia pesa zilizopanuliwa za Sapling zilizo pekee yake. Funguo za kutumia pesa za Sprout zilizo pekee yake haziwezi tena kufagiliwa (tazama madokezo ya [Sprout](#sprout-notes)).

Argos husoma mafaili ya pochi bila kuyarekebisha. Pochi ikiwa imesimbwa fiche, weka kauli ya siri utakapoombwa; hutumika kwenye kumbukumbu na haiandikwi kwenye diski. Kagua hesabu za funguo za uwazi, za Sapling, na za Sprout kabla ya kuanza uchanganuzi.

Funguo za kutazama hazikubaliwi kwa ufagiaji kwa sababu haziwezi kuidhinisha matumizi ya fedha.

### Madokezo ya Sprout

Argos 1.x ingeweza kuchanganua madokezo ya Sprout na kuyafagia kwenda Sapling. NU7 inakataza miamala ya toleo la 4, ambayo ndiyo fomati pekee inayoweza kutumia fedha za Sprout, kwa hivyo [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) iliondoa uchanganuzi na matumizi ya Sprout. Uingizaji wa pochi bado hutambua rekodi za Sprout na kueleza kizuizi huku ukirejesha funguo zinazotumika.

Ikiwa una fedha za Sprout, hifadhi `wallet.dat`, ufunguo wa kutumia pesa wa Sprout, na checkpoint yoyote inayoweza kutumika ambayo Argos ya zamani iliandika. ZIP 2003 haiteketezi fedha za Sprout na inaacha uwezekano wa mbinu ya baadaye ya kurejesha fedha, ingawa hakuna iliyopangwa.

## Fedha zilizorejeshwa na bwawa la Ironwood

Tangu uboreshaji wa Ironwood (NU6.3) ulipoanza kutumika tarehe 28 Julai 2026, bwawa la Orchard limekuwa la matumizi pekee. Hakuna thamani mpya inayoweza kuingia ndani yake, na thamani iliyopo hutoka kupitia turnstile na kuingia Ironwood.

Ikiwa fedha zako zilizorejeshwa ziko katika Orchard, zihamishe hadi Ironwood kwa kutumia **mchakato wa uhamishaji uliojengewa ndani ya pochi ya sasa**. Orchard inaruhusu utoaji pekee baada ya NU6.3.

Zkool 6.37.0 ndiyo ya sasa kufikia tarehe 12 Novemba 2026 na inatumia Ironwood. Tumia toleo la 6.35.0 au jipya zaidi: matoleo ya awali hayajui urefu wa block wa uanzishaji wa Mainnet wa NU7 (block 3,543,405), kwa hiyo huunda miamala kwa kufuata kanuni za kabla ya NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Muundo wake wa uhamishaji unazingatia faragha, lakini si sawa na kudai ufuataji wa ZIP 318. Pochi nyingine za sasa zinaweza kutumia uhamishaji wa hatua kwa hatua wa mtindo wa ZIP 318. Fuata skrini ya sasa ya uhamishaji na maelezo ya toleo ya pochi iliyosakinishwa badala ya kubuni kiasi au ratiba ya uhamishaji mwenyewe.

Uhamishaji wa hatua kwa hatua unaweza kutumia miamala mingi, kwa hiyo ada ya jumla inaweza kuwa kubwa kuliko ya uhamisho wa mara moja.

> **Kiasi cha uhamishaji huonekana hadharani.** Thamani inapopita kwenye turnstile, kiasi na urefu wa block huonekana on-chain ingawa mtumaji na mpokeaji hubaki wa faragha. Faragha inapokuwa muhimu, tumia sera ya uhamishaji wa faragha au wa hatua kwa hatua iliyojengewa ndani ya pochi, na utumie faragha ya kiwango cha mtandao kama vile Tor au safu nyingine ya faragha inayoaminika inapofaa. Faragha ya mtandao inaweza kuficha uhusiano na anwani yako ya IP; haifichi kiasi cha umma kinachopita.

## Urejeshaji wa Kina kwa kutumia ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) ni mradi wa urejeshaji wa Zingo Labs unaoendelea kutengenezwa na kwa sasa unaangazia faili za pochi za Zecwallet Lite na uhamishaji wa muundo wa pochi. Kwa sasa, README yake inawaelekeza watumiaji wanaorejesha fedha kwenye chaguo la kuhamisha **Zingolib** huku usaidizi kamili wa ZeWIF ukiendelea kutengenezwa.

Ichukulie kama kifaa cha matumizi ya hali za juu au zisizo za kawaida, badala ya njia ya kawaida ya urejeshaji. Kwa maneno ya kurejesha pochi ya kawaida ya Zecwallet Lite, faili za pochi, zcashd `wallet.dat`, na funguo za kutumia pesa za pekee zinazotumika, jaribu Argos kwanza. Thibitisha kila kitu kilichorejeshwa na ZExCavator katika pochi inayotunzwa kabla ya kukitegemea.

## Urejeshaji wa kitaalamu unapokosa maneno ya kurejesha

Ikiwa maneno ya kurejesha au ufunguo umepotea, urejeshaji unaojiendesha hauwezi kuanza. Baadhi ya watu walio katika hali hiyo hutumia kampuni ya urejeshaji wa kitaalamu kwa nywila walizosahau, hitilafu za vifaa, au diski zisizosomeka.

Njia hiyo si sawa na kurejesha kwa kutumia maneno ya kurejesha ambayo bado unayo. Usimkabidhi mtu yeyote maneno ya kurejesha yanayofanya kazi anayetoa huduma ya “kuyarejesha” kwa niaba yako. Ulaghai wa huduma hii ni wa kawaida.

[Unciphered](https://unciphered.com) ni kampuni moja inayofanya kazi hii yenyewe, na imeripotiwa katika vyombo kama Wired. Ni huduma ya jumla ya urejeshaji wa sarafu za kidijitali, wala si kifaa maalum cha Zcash, na hutoza ada kwa kazi hiyo. ZecHub haiidhinishi kampuni yoyote ya urejeshaji. Ukichagua njia hii, hakikisha mwenyewe jina rasmi la tovuti na chukulia mtu yeyote anayekutumia ujumbe wa moja kwa moja kwanza kuwa ni tapeli.

Ikiwa bado una maneno ya kurejesha au ufunguo wa kutumia pesa unaofanya kazi, anza kwa njia ya urejeshaji unaojiendesha kama vile Zkool au Argos kwenye kompyuta yako mwenyewe.

## YWallet haitunzwii tena

YWallet ilikuwa kifaa cha urejeshaji kilichopendekezwa kwenye ukurasa huu kwa muda mrefu, na miongozo mingi ya zamani bado inakielekeza.

Msanidi wake sasa anasema kuwa YWallet haitumii tena Zcash tangu sasisho la Ironwood na anawaelekeza watumiaji wa Zcash kwenye **Zkool**, mrithi anayetunzwa. Hifadhi maneno au funguo za zamani za YWallet, lakini usianze uhamishaji mpya wa Zcash katika YWallet.

Ikiwa tayari una nyenzo za urejeshaji za Zcash kutoka YWallet, zirejeshe katika Zkool kwa kutumia njia inayotumika ya maneno ya kurejesha au ufunguo iliyoelezwa hapo juu.

## Kurasa zinazohusiana

- [Pochi](/using-zcash/wallets) - pochi zipi zinatunzwa na hali yake ya utayari wa Ironwood, ikijumuisha Argos
- [Ironwood](/zcash-tech/ironwood) - mabadiliko yaliyofanywa na uboreshaji na sababu za kuhamisha fedha
- [Madokezo](/using-zcash/memos) - jinsi jumbe zilizosimbwa fiche zinavyofanya kazi
- [Funguo za kutazama](/zcash-tech/viewing-keys) - ufikiaji wa kusoma pekee usio na uwezo wa kutumia pesa
- [Node za pochi nyepesi](/zcash-tech/lightwallet-nodes) - miisho ya lightwalletd ya umma ambayo Argos wanaweza kutumia
- [Mwongozo wa mtumiaji wa Argos](https://argos.sovright.com/guide.html) - maelekezo rasmi kutoka Sovright
- [Naomi Brockwell kuhusu vifaa vya urejeshaji](https://x.com/naomibrockwell/status/2079146521405333526) - maelekezo ya Argos na dokezo kuhusu urejeshaji wa kitaalamu
- [Where's My ZEC](https://cryppit.github.io/wheres-my-zec/) - fuatilia muamala wa ZEC kupitia kubadilisha kwa THORChain au daraja la Omni la NEAR (bila malipo, bila ufunguo, kwa kusoma pekee)
- [Zcash Refund Helper](https://cryppit.github.io/zec-refund-helper/) - hatua za kurejeshewa fedha za daraja la Omni la NEAR endapo halikuweka salio la amana ya ZEC (bila malipo, bila ufunguo, kwa kusoma pekee)
