# Zcash Pochi Fund Recovery

> **NU7 iliwashwa kwenye Mainnet tarehe 6 Novemba 2026 (UTC), kwenye block 3,543,405.** Inakataza miamala ya toleo la 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), na fedha za Sprout zinaweza kutumiwa tu katika miamala ya toleo la 4, kwa hivyo njia ya uhamishaji kutoka kwenye bwawa la zamani la Sprout haifanyi kazi tena.
>
> **Sprout sasa imeganda kabisa.** Vifaa vilivyopo haviwezi tena kuhamisha fedha za Sprout kwenda Sapling, anwani za uwazi, au mahali pengine popote. ZIP 2003 haichomi fedha za Sprout na inaacha uwezekano wa mbinu ya kurejesha fedha baadaye, lakini hakuna iliyopangwa kwa sasa. Ikiwa una funguo za Sprout, zihifadhi salama.

Njia inayofaa ya kurejesha fedha inategemea kile ambacho bado unacho na mahali fedha zilipo. Maneno ya kurejesha pochi, funguo za kutumia pesa, funguo za kutazama, na mafaili ya pochi si vitu vinavyoweza kubadilishana. Maneno ya kurejesha pochi yanaweza kutoa funguo za pochi nyingi, lakini hayawezi kuchukua nafasi ya kila ufunguo wa zamani au faili ya pochi. Ufunguo wa kutazama unaweza kufichua shughuli za anwani za faragha lakini hauwezi kuidhinisha matumizi ya fedha.

## Usalama na uwajibikaji

Ni muhimu kwa watumiaji kuelewa hatari zinazohusika wanaposhughulikia funguo za siri na kuzilinda dhidi ya ufikiaji usioidhinishwa. Usalama wa fedha hutegemea wajibu wa mtumiaji wa kulinda funguo zake za siri. Urejeshaji hutegemea kuwa na mamlaka sahihi ya kutumia pesa na njia inayoungwa mkono kwa sasa kwa bwawa lililohifadhi fedha hizo. Weka taarifa za kurejesha fedha kuwa siri na usiwahi kushiriki maneno ya kurejesha pochi, funguo za kutumia pesa, au mafaili ya pochi na mtu yeyote usiyemwamini.

## Anza na ulicho nacho

> **Kabla ya kuanza:** kwanza tambua **unachorejesha na taarifa gani za kurejesha fedha bado unazo**. Huenda ukahitaji tu kurejesha pochi ya kawaida kwa kutumia maneno ya sasa ya pochi au ufunguo wa kutumia pesa usio wa Sprout unaoungwa mkono. Taarifa za zamani — kama vile maneno ya kurejesha ya Zecwallet Lite, `wallet.dat` ya zamani, au ufunguo wa kutumia pesa wa Sapling au Sprout uliojitegemea — huenda zikahitaji njia maalumu ya kurejesha fedha.
>
> Ikiwa unafikiri fedha ziko kwenye **Sprout**, hakikisha bado una mamlaka ya kuzitumia kabla ya kutumia muda kujaribu kuzirejesha. Anwani ya `zc...` au taarifa za kutazama pekee hazitoshi kuhamisha fedha.
>
> **YWallet haitumii tena Zcash baada ya Ironwood.** Tumia **Zkool** kurejesha pochi za kawaida zisizo za Sprout kwa kutumia maneno na funguo zinazoungwa mkono. Tumia **Argos** 2.0.0 au matoleo ya baadaye kurejesha Zecwallet Lite, mafaili ya zamani ya pochi, na funguo za kutumia pesa za Sapling zilizojitegemea. Fedha za Sprout haziwezi kuhamishwa tangu NU7 (tazama dokezo hapo juu); Argos bado hutambua rekodi za Sprout kwenye faili la pochi lakini haizichanganui wala kuzitumia tena.
>
> Tumia jedwali lililo hapa chini kulingana na **kile ulicho nacho hasa**, si kifaa cha kurejesha fedha unachokumbuka kutumia.

| Ulicho nacho | Anzia hapa |
| --- | --- |
| Maneno ya kurejesha pochi au **ufunguo wa kutumia pesa usio wa Sprout unaoungwa mkono** kutoka kwenye pochi ya sasa au iliyodumishwa hivi karibuni, pamoja na taarifa za zamani za YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Ufunguo wa kutazama pekee** | Zkool inaweza kuingiza funguo za kutazama zinazoungwa mkono kwa ufikiaji wa kusoma pekee, lakini ufunguo wa kutazama hauwezi kuidhinisha matumizi ya kurejesha fedha. Tafuta maneno au ufunguo wa kutumia pesa unaolingana nao. |
| Maneno 24 ya kurejesha ya Zecwallet Lite | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite au zcashd `wallet.dat`, au ufunguo wa kutumia pesa wa Sapling uliojitegemea | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Tumia [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 Novemba 2026) au matoleo ya baadaye: hili ndilo toleo la NU7, na timu ya Argos inawaomba watumiaji wa toleo la 1.6.1 na la awali wasasishe kabla ya kufagia fedha zozote mpya. |
| Taarifa za Sprout (salio la `zc...` katika `wallet.dat`, au ufunguo wa kutumia pesa wa Sprout) | Hakuna kifaa kinachoweza kuihamisha tangu NU7; tazama dokezo lililo juu ya ukurasa huu. Ihifadhi salama. Njia ya zamani ya sidecar katika [mwongozo kamili wa nyanja](/research/zec-pool-migration/view) haifanyi kazi tena kwenye Mainnet. |
| Hakuna maneno au ufunguo wa kutumia pesa unaofanya kazi, lakini una kifaa kilichofungwa, nenosiri ulilosahau, au diski iliyoharibika | [Urejeshaji wa kitaalamu](#professional-recovery-when-you-do-not-have-the-seed). Usitume kamwe maneno au ufunguo wa kutumia pesa unaofanya kazi kwa mtu anayewasiliana nawe bila wewe kumwomba. |

## Fedha za zamani za faragha: Sprout, Sapling na Orchard

Huenda fedha za zamani za faragha za ZEC zikahitaji kuhamishwa kama sehemu ya urejeshaji. Njia inategemea bwawa la faragha ambalo kwa sasa linashikilia fedha hizo.

### Njia ipi inafaa kwa bwawa gani

| Fedha zako ziko kwenye | Njia ya uhamishaji | Cha kufanya |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (haiwezekani tena) | Tangu NU7 ilipowashwa (block 3,543,405), fedha za Sprout haziwezi kuhamishwa kwenye Mainnet; tazama dokezo hapo juu. Hifadhi salama ufunguo wako wa kutumia pesa wa `wallet.dat` au Sprout. Argos 2.0.0 iliondoa uchanganuzi na matumizi ya Sprout, na njia ya zamani ya sidecar inategemea miamala ya toleo la 4 ambayo NU7 inakataza. |
| **Sapling** | **Sapling → Ironwood** | Hakuna mazingira ya kurejesha Sprout yanayohitajika. Tumia pochi ya sasa inayoweza kurejesha au kutumia akaunti yako mahususi ya Sapling na kuunda miamala ya Ironwood. Usaidizi wa Ironwood pekee hauthibitishi kuwa urejeshaji wa zamani wa Sapling unaungwa mkono. |
| **Orchard** | **Orchard → Ironwood** | Orchard inaruhusu kutoka pekee. Tumia mtiririko wa uhamishaji wa Orchard kwenda Ironwood uliojengewa ndani ya pochi ya sasa inayooana. Tazama [Fedha zilizorejeshwa na bwawa la Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Mtiririko wa maamuzi wa maswali matano

1. **Je, ni Sprout?** Maneno ya kurejesha pochi pekee yanaelekeza kwenye njia ya baadaye ya urejeshaji ya enzi ya Sapling/Orchard, si Sprout. Anwani ya `zc...`, au pochi iliyorejeshwa inayoonyesha salio la Sprout, inaelekeza kwenye Sprout.
2. **Una taarifa gani za kurejesha fedha?** Tafuta `wallet.dat`, kompyuta au datadir ya zamani, nakala rudufu ya `z_exportwallet`, au ufunguo wa kutumia pesa wa Sprout uliotolewa nje. Anwani ya `zc...` pekee haitoshi.
3. **Argos au sidecar ya zamani?** Kwa Sprout, zote mbili hazifanyi kazi tangu NU7: hifadhi funguo na usiendelee. Kwa fedha za uwazi, Sapling au Orchard zilizo kwenye `wallet.dat`, maneno au faili ya Zecwallet Lite, au ufunguo wa kutumia pesa wa Sapling uliojitegemea, tumia [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 au matoleo ya baadaye.
4. **Je, tayari una datadir ya zcashd iliyosawazishwa na isiyopunguzwa?** Hili ni muhimu kwa njia ya zamani ya sidecar pekee. Nakili data iliyopo ya node baada tu ya kuzima mfumo vizuri; vinginevyo, mwongozo wa nyanja unaeleza chaguo za snapshot au kuanza upya.
5. **Fedha zitaishia wapi?** **Ironwood.** Sprout hupitia Sapling kwanza kwa sababu hakuna muamala mmoja wa moja kwa moja kutoka Sprout kwenda Ironwood. Usiishie kwenye Sapling.

### Mwongozo Kamili wa Uhamishaji wa Bwawa la ZEC

Kwa marejeo kamili ya uhamishaji, yakiwemo maelezo ya kina kuhusu njia za kurejesha fedha, amri, ada, mahitaji ya kifaa, masuala ya faragha, utatuzi wa matatizo, na madokezo ya vyanzo, soma mwongozo kamili.

**Toleo la 1.1 · Ilisasishwa tarehe 18 Septemba 2026**

[Soma Mwongozo Kamili wa Uhamishaji wa Bwawa la ZEC katika ZecHub](/research/zec-pool-migration/view)

## Kurejesha Fedha kwa Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) ndiyo mbadala wa YWallet unaodumishwa wa Zcash, kutoka kwa msanidi programu huyo huyo. Inasaidia njia za kurejesha fedha za uwazi na za faragha za kisasa, ikiwemo funguo za zamani za Sapling, lakini **si Sprout**.

Hapa yameelezwa hali mbili:

1. **Kurejesha akaunti** kwa kutumia maneno ya kurejesha pochi, ufunguo wa siri, au ufunguo wa kutazama
2. **Kufagia fedha** kutoka kwenye pochi iliyowahi kutumia anwani za uwazi pekee

### 1) Kurejesha Akaunti

1. Sakinisha Zkool kutoka kwenye [ukurasa wa matoleo](https://github.com/hhanh00/zkool2/releases) na uifungue
2. Kwenye **Msimamizi wa Akaunti** (ukurasa mkuu), gusa kitufe cha **+** ili kufungua skrini ya **Akaunti Mpya**
3. Weka **Jina la Akaunti** ili kuitambua akaunti hii
4. Washa **Unarejesha Akaunti?**. Hii huonyesha sehemu za ufunguo na kimo cha kuzaliwa
5. Bandika ufunguo wako kwenye **Ufunguo (Maneno ya Kurejesha Pochi, Ufunguo wa Siri, au Viewing Key)**. Zkool inakubali maneno ya kurejesha pochi, funguo za siri za Sapling, funguo za uwazi zilizopanuliwa, na funguo za kutazama zinazoungwa mkono. Ufunguo wa kutazama huruhusu kusoma pekee na hauwezi kuidhinisha matumizi ya fedha.
6. Weka **Kimo cha Kuzaliwa** kwa akaunti ya zamani. Zkool haichanganui block zilizo kabla ya kimo hiki, kwa hivyo chagua kimo cha mapema kuliko shughuli ya kwanza ya pochi ikiwa huna uhakika. Kimo cha kuzaliwa kikiwekwa juu mno, kinaweza kufanya miamala halisi ionekane kana kwamba haipo.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Hifadhi akaunti, kisha isawazishe

### Kurejesha maneno kutoka kwenye pochi nyingine

Ikiwa maneno ya kurejesha pochi yalitoka kwenye pochi inayofuata ZIP 316 — ikiwemo ZODL (zamani Zashi), Zingo, au zcashd — washa **Chaguo za Kina** na uwashe **Tumia Anwani ya Ndani ya Mabadiliko** kabla ya kuhifadhi.

ZIP 316 hutumia anwani tofauti ya ndani/mabadiliko. Kurejesha mojawapo ya akaunti hizi bila **Tumia Anwani ya Ndani ya Mabadiliko** kunaweza kufanya matokeo ya mabadiliko yaonekane kuwa hayapo, ingawa fedha bado zipo.

Sehemu mbili zaidi zinapatikana chini ya **Chaguo za Kina**:

- **Kauli Nenosiri ya Ziada (si lazima)**, ikiwa tu pochi ya awali ilitumia moja
- **Faharasa ya Akaunti**, ikiwa pochi ya awali ilikuwa na akaunti kadhaa kwenye maneno yale yale ya kurejesha pochi. Huenda fedha zikawa chini ya faharasa tofauti

> **Sehemu hizi mbili huonekana tu baada ya kuweka maneno halali ya kurejesha pochi kwenye sehemu ya Ufunguo.** Sehemu ikiwa tupu, au ikiwa na ufunguo wa siri au wa kutazama, Zkool huonyesha tu **Tumia Anwani ya Ndani ya Mabadiliko** na **H/W Ledger**. Bandika kwanza maneno ya kurejesha pochi, kisha ufungue Chaguo za Kina.

### 2) Kufagia Fedha kutoka kwenye Pochi ya Uwazi Pekee

Ikiwa pochi au akaunti ya zamani ilikuwa na **ZEC za uwazi pekee**, rejesha akaunti kwanza, tafuta kila anwani ya uwazi iliyotumika, kisha hamisha fedha kwenye anwani ya sasa ya faragha unayoidhibiti. Usidhani kwamba brand ya zamani ya pochi ilikuwa ya uwazi pekee kila wakati; baadhi ya bidhaa ziliongeza usaidizi wa faragha katika matoleo ya baadaye.

1. Rejesha akaunti kwa kutumia hatua zilizo hapo juu
2. Fungua akaunti na uende kwenye ukurasa wa **Pokea Fedha**
3. Gusa kioo cha kukuza kwenye upau wa juu (**Tafuta anwani nyingine za uwazi**). Pochi zinazobadilisha anwani, kama vile Ledger na Exodus, hutengeneza anwani nyingi za uwazi kutokana na maneno ya kurejesha pochi moja, na hatua hii hupata zile zilizo na fedha
4. **Weka upya akaunti na uisawazishe baadaye.** Anwani mpya zilizopatikana hupata salio lake kwenye uchanganuzi unaofuata pekee, kwa hivyo ukiruka hatua hii itaonekana kana kwamba kufagia hakukupata kitu
5. Nenda kwenye ukurasa wa **Tuma**. Karibu na salio utaona vitufe vitatu vya ikoni. Havina lebo za maandishi, kwa hivyo elekeza kipanya au ubonyeze kwa muda ili kuona majina yake:
   - **Fungia Moja** (ngao yenye mpaka) huhamisha anwani moja ya uwazi kwa wakati mmoja
   - **Fungia Zote** (ngao imara) huhamisha kila kitu kutoka kwenye anwani zote za uwazi mara moja
   - **Ondoa Ulinzi Zote** (kufuli lililo wazi) huelekeza fedha kinyume chake, kwenye anwani ya uwazi

> **Kufungia moja ndilo chaguo lenye faragha zaidi.** Kufungia anwani kadhaa katika muamala mmoja huzihusisha hadharani kana kwamba ni za mtu yuleyule. Zkool yenyewe huonya kuhusu hili kabla ya kutekeleza Kufungia Zote.

6. Kagua muamala na uutume

Ondoa Ulinzi Zote ni muhimu unapotoa fedha kwenda kwenye soko la kubadilishana sarafu linalokubali anwani za uwazi pekee. Vitufe vya kufungia huonekana tu ikiwa akaunti ina anwani ya faragha, na kitufe cha Ondoa Ulinzi Zote huonekana tu ikiwa ina anwani ya uwazi.

## Zecwallet Lite na urejeshaji wa pochi ya zamani kwa Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) haidumishwi tena na hazina yake ya msimbo imehifadhiwa kwenye kumbukumbu. Utoaji wake wa funguo kutokana na maneno ya kurejesha pochi unatofautiana na mpangilio unaotumiwa na pochi za sasa, kwa hivyo kuingiza maneno yale yale kwenye pochi ya kisasa kunaweza kukosa fedha zilizohifadhiwa kwenye anwani za ziada zinazotolewa na Zecwallet Lite. [Argos](https://argos.sovright.com), kutoka kwa Sovright, ni mazingira ya urejeshaji kwenye kompyuta ya mezani yaliyoundwa kwa ajili ya hali hii na hali nyingine za urejeshaji wa zamani.

Argos husoma maneno na mafaili ya pochi ya Zecwallet Lite, zcashd `wallet.dat`, na funguo za kutumia pesa zilizopanuliwa za Sapling zilizojitegemea, kisha hurejesha fedha za uwazi, za Sapling na za Orchard kutoka humo. Tangu toleo la 2.0.0, haichanganui wala kutumia tena Sprout: faili la pochi likiwa na rekodi za Sprout, Argos huzitambua, hueleza kizuizi cha NU7, na kurejesha funguo nyingine. Argos ni kifaa cha kurejesha fedha, si pochi ya matumizi ya kila siku: kagua taarifa chanzo kwenye kifaa chako, changanua, kisha fagia fedha kwenye pochi inayodumishwa unayoidhibiti.

Least Authority [ilikaguliwa](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) kifaa hicho. Urejeshaji wenyewe haulipishwi. Unaweza kuona chaguo la kutoa mchango kwa Sovright unapofagia fedha.

> **Usiandike kamwe maneno ya kurejesha pochi kwenye tovuti.** Tovuti ya Argos hutumika tu kupakua programu na kusoma [mwongozo wa mtumiaji](https://argos.sovright.com/guide.html). Funguo hubaki ndani ya programu ya kompyuta ya mezani iliyotiwa sahihi. Uthibitishaji hufanyika kwenye kifaa chako dhidi ya checksum ya BIP-39. Sehemu ya maneno ya kurejesha pochi husafishwa uchanganuzi unapoanza. Mtu yeyote anayekutumia ujumbe akikuomba maneno hayo “ili akusaidie kurejesha fedha zako” anakulaghai.

### Kabla ya kufungua Argos

1. Pakua programu ya kompyuta ya mezani kutoka kwenye [tovuti rasmi ya Argos](https://argos.sovright.com) au ukurasa wa matoleo wa [GitHub](https://github.com/sovright/argos/releases). Thibitisha checksum au sahihi zinapochapishwa.
2. Tumia **Argos 2.0.0 au matoleo ya baadaye**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 Novemba 2026) husasisha ratiba ya makubaliano ya NU7, ikiwemo uteuzi wa tawi la muamala, muda wa kuisha na vikomo vya vitendo vya faragha, na hugawa mafagia makubwa katika mafungu. Watumiaji wa toleo la 1.6.1 na la awali wanapaswa kusasisha kabla ya kufagia fedha zozote mpya. Ikiwa urejeshaji ulikatizwa kwenye toleo la zamani, hifadhi pochi ya awali na data ya zamani ya urejeshaji: kusasisha hakufanyi miamala ya zamani iliyotiwa sahihi kuwa halali. Kagua hali ya muamala uliohifadhiwa, kisha anzisha uchanganuzi mpya na ukague pendekezo kabla ya kufagia tena.
3. Tumia kompyuta unayoamini. Ni bora diski nzima isimbwe fiche. Usishiriki skrini wakati maneno ya kurejesha pochi, kauli nenosiri, au ufunguo wa kutumia pesa unaonekana.
4. Andaa Unified Address ya kupokea fedha kutoka kwenye pochi inayodumishwa unayoidhibiti, kama vile [ZODL](https://zodl.com/). Thibitisha anwani hiyo kwenye pochi hiyo kabla ya kuibandika kwenye Argos.

### Kurejesha kwa kutumia maneno ya pochi

1. Fungua Argos na uchague **Nina maneno yangu 24 ya kurejesha pochi**. Huhitaji faili la pochi ili kurejesha kwa kutumia maneno hayo.
2. Bandika maneno hayo na ubofye **Thibitisha maneno ya kurejesha**. Ikiwa ujumbe unasema maneno hayo ni halali, endelea.
3. Weka **kimo cha block cha mwanzo**, au kadirio la karibu la wakati pochi ilipoundwa. Kimo cha mapema huchukua muda zaidi lakini ni salama kuliko kukisia kimo cha kuchelewa mno.
4. Chini ya vidhibiti vya seva, tumia mipangilio ya seva ya sasa au uweke URL za lightwalletd. URL zilizotenganishwa kwa koma hujaribiwa kwa mpangilio. Mifano ya umma:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Bandika Unified Address ya kupokea fedha.
6. Bofya **anza kuchanganua**. Hii inaweza kuchukua dakika au siku kutegemea kimo cha mwanzo. Unaweza kutoka na kufungua tena mazingira yaleyale; uchanganuzi utaendelea.
7. Uchanganuzi ukikamilika, kagua salio, makadirio ya ada, na anwani ya kupokea fedha, kisha ubofye **fagia**.

Kutangaza ufagiaji hakuwezi kutenduliwa. Hifadhi faili la awali la pochi hadi kila bwawa husika liwe limefagiwa na pochi ya kupokea fedha ionyeshe fedha zinazotarajiwa. Urejeshaji ukikamilika, acha kutumia siri za zamani badala ya kuendelea kuzitumia kwa shughuli mpya.

### Mafaili ya pochi na funguo zilizojitegemea

Kwenye skrini ya kukaribisha, **Nina faili la pochi** inajumuisha faili la Zecwallet Lite, zcashd `wallet.dat`, au funguo za kutumia pesa zilizopanuliwa za Sapling zilizojitegemea. Funguo za kutumia pesa za Sprout zilizojitegemea haziwezi tena kufagiliwa (tazama madokezo ya [Sprout](#sprout-notes)).

Argos husoma mafaili ya pochi bila kuyabadilisha. Ikiwa pochi imesimbwa fiche, weka kauli nenosiri unapoombwa; hutumika kwenye kumbukumbu na haiandikwi kwenye diski. Kagua hesabu za funguo za uwazi, za Sapling, na za Sprout kabla ya kuanza uchanganuzi.

Funguo za kutazama hazikubaliwi kwa ufagiaji kwa sababu haziwezi kuidhinisha matumizi ya fedha.

### Madokezo ya Sprout

Argos 1.x ingeweza kuchanganua madokezo ya Sprout na kuyafagia kwenye Sapling. NU7 inakataza miamala ya toleo la 4, umbizo pekee linaloweza kutumia fedha za Sprout, kwa hivyo [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) iliondoa uchanganuzi na matumizi ya Sprout. Uingizaji wa pochi bado hutambua rekodi za Sprout na kueleza kizuizi hicho huku ukirejesha funguo zinazoungwa mkono.

Ikiwa una fedha za Sprout, hifadhi `wallet.dat`, ufunguo wa kutumia pesa wa Sprout na checkpoint yoyote yenye uwezo wa kutumia fedha iliyoandikwa na Argos ya zamani. ZIP 2003 haichomi fedha za Sprout na inaacha uwezekano wa mbinu ya kuzirejesha baadaye, ingawa hakuna iliyopangwa.

## Pesa zilizorejeshwa na bwawa la Ironwood

Tangu sasisho la Ironwood (NU6.3) lilipoanza kutumika tarehe 28 Julai 2026, bwawa la Orchard limekuwa la matumizi ya pesa tu. Hakuna thamani mpya inayoweza kuingia ndani yake, na thamani iliyopo hutoka kupitia turnstile kwenda Ironwood.

Ikiwa pesa zako zilizorejeshwa ziko kwenye Orchard, zihamishe kwenda Ironwood ukitumia **mchakato wa uhamishaji uliojengewa ndani ya pochi ya sasa**. Orchard inaruhusu kutoka tu baada ya NU6.3.

Zkool 6.37.0 ndiyo toleo la sasa kufikia tarehe 12 Novemba 2026 na inasaidia Ironwood. Tumia toleo la 6.35.0 au jipya zaidi: matoleo ya awali hayajui urefu wa block wa kuwezesha NU7 kwenye Mainnet (block 3,543,405), kwa hiyo huunda miamala kwa kufuata sheria za kabla ya NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Muundo wake wa uhamishaji unazingatia faragha, lakini si sawa na kudai kuwa unatii ZIP 318. Pochi nyingine za sasa zinaweza kutumia uhamishaji wa hatua kwa hatua wa mtindo wa ZIP 318. Fuata skrini ya sasa ya uhamishaji na maelezo ya toleo la pochi iliyosakinishwa badala ya kubuni kiasi au ratiba ya mwenyewe.

Uhamishaji wa hatua kwa hatua unaweza kutumia miamala kadhaa, kwa hiyo ada ya jumla inaweza kuwa kubwa kuliko ya uhamisho wa mara moja.

> **Kiasi cha uhamishaji kinaonekana hadharani.** Thamani inapovuka turnstile, kiasi na urefu wa block huonekana kwenye mnyororo, ingawa mtumaji na mpokeaji hubaki wa faragha. Faragha inapokuwa muhimu, tumia sera ya uhamishaji wa faragha/wa hatua kwa hatua iliyojengewa ndani ya pochi, na utumie faragha ya kiwango cha mtandao kama vile Tor au safu nyingine ya faragha unayoamini inapofaa. Faragha ya mtandao inaweza kuficha kiungo cha anwani yako ya IP; haifichi kiasi cha kuvuka kinachoonekana hadharani.

## Urejeshaji wa Kina kwa kutumia ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) ni mradi wa urejeshaji wa Zingo Labs ambao bado unaendelezwa na kwa sasa unalenga faili za pochi za Zecwallet Lite na uhamishaji wa umbizo la pochi. Kwa sasa, faili yake ya README inaelekeza watumiaji wanaorejesha pesa kwenye chaguo la kuhamisha lililo **Zingolib**, huku usaidizi kamili zaidi wa ZeWIF ukiendelea kutengenezwa.

Ichukulie kama kifaa cha hali za kina au zisizo za kawaida badala ya njia chaguomsingi ya urejeshaji. Kwa maneno ya kawaida ya kurejesha pochi ya Zecwallet Lite, faili za pochi, zcashd `wallet.dat`, na funguo za kutumia pesa za kujitegemea zinazotumika, jaribu Argos kwanza. Thibitisha chochote kilichorejeshwa na ZExCavator kwenye pochi inayodumishwa kabla ya kukitegemea.

## Urejeshaji wa kitaalamu ikiwa huna maneno ya kurejesha pochi

Ikiwa maneno ya kurejesha pochi au ufunguo umepotea, urejeshaji unaojihudumia hauwezi kuanza. Baadhi ya watu walio katika hali hiyo hutumia kampuni ya kitaalamu ya urejeshaji kwa nywila walizosahau, hitilafu za vifaa, au diski zisizosomeka.

Njia hiyo si sawa na kurejesha pochi kwa kutumia maneno ya kurejesha ambayo bado unayo. Usimkabidhi mtu yeyote maneno ya kurejesha yanayofanya kazi anayejitolea “kuyarejesha” kwa niaba yako. Ulaghai unaojifanya huduma hii ni wa kawaida.

[Unciphered](https://unciphered.com) ni kampuni mojawapo inayofanya kazi hii yenyewe, na imeandikwa kuihusu katika machapisho kama Wired. Ni huduma ya jumla ya urejeshaji wa sarafu za kidijitali, si kifaa maalum cha Zcash, na hutoza ada kwa kazi hiyo. ZecHub haiidhinishi kampuni yoyote ya urejeshaji. Ukichagua njia hii, hakikisha mwenyewe kuwa tovuti ni rasmi na uchukulie yeyote anayekutumia ujumbe wa moja kwa moja kwanza kuwa ni tapeli.

Ikiwa bado una maneno ya kurejesha pochi au ufunguo wa kutumia pesa unaofanya kazi, anza na njia ya urejeshaji unayojihudumia, kama vile Zkool au Argos, kwenye kifaa chako mwenyewe.

## YWallet haitunzwe tena

YWallet ilikuwa kifaa cha urejeshaji kilichopendekezwa kwenye ukurasa huu kwa muda mrefu, na miongozo mingi ya zamani bado inakielekeza.

Msanidi wake sasa anasema kuwa YWallet haiungi mkono tena Zcash tangu sasisho la Ironwood na anaelekeza watumiaji wa Zcash kwenye **Zkool**, mrithi wake anayetunzwa. Hifadhi data ya zamani ya maneno ya kurejesha/ufunguo ya YWallet, lakini usianze uhamishaji mpya wa Zcash kwenye YWallet.

Ikiwa tayari una data ya urejeshaji ya Zcash kutoka YWallet, irejeshe kwenye Zkool ukitumia njia ya maneno ya kurejesha/ufunguo inayotumika iliyoelezwa hapo juu.

## Kurasa zinazohusiana

- [Pochi](/using-zcash/wallets) - ni pochi zipi zinazotunzwa na utayari wake wa Ironwood, ikiwemo Argos
- [Ironwood](/zcash-tech/ironwood) - sasisho lilibadilisha nini na kwa nini pesa zinahamishwa
- [Jumbe](/using-zcash/memos) - jinsi jumbe zilizosimbwa fiche zinavyofanya kazi
- [Funguo za kutazama](/zcash-tech/viewing-keys) - ufikiaji wa kusoma pekee bila uwezo wa kutumia pesa
- [Node za Lightwallet](/zcash-tech/lightwallet-nodes) - vituo vya umma vya lightwalletd ambavyo vinaweza kutumia Argos
- [Mwongozo wa mtumiaji wa Argos](https://argos.sovright.com/guide.html) - mwongozo rasmi kutoka Sovright
- [Naomi Brockwell kuhusu vifaa vya urejeshaji](https://x.com/naomibrockwell/status/2079146521405333526) - mwongozo wa Argos na dokezo kuhusu urejeshaji wa kitaalamu
