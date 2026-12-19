# Zcash Urejeshaji wa Pesa za Pochi

> **NU7 iliwashwa kwenye Mainnet tarehe 6 Novemba 2026 (UTC), katika block 3,543,405.** Hairuhusu miamala ya toleo la 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), na pesa za Sprout zinaweza kutumika tu katika miamala ya toleo la 4, kwa hiyo njia ya kuhamisha pesa kutoka kwenye bwawa la zamani la Sprout haifanyi kazi tena.
>
> **Sprout sasa imeganda kabisa.** Vifaa vilivyopo haviwezi tena kuhamisha pesa za Sprout kwenda kwenye Sapling, anwani za uwazi, au mahali pengine popote. ZIP 2003 haiteketezi pesa za Sprout na inaacha wazi uwezekano wa njia ya baadaye ya kuzirejesha, lakini kwa sasa hakuna iliyopangwa. Ikiwa una funguo za Sprout, zihifadhi salama.

Njia ya urejeshaji itakayofanya kazi inategemea ulicho nacho bado na mahali pesa zilipo. Maneno ya kurejesha pochi, funguo za kutumia pesa, funguo za kutazama, na faili za pochi si vitu vinavyoweza kubadilishana. Maneno ya kurejesha pochi yanaweza kutoa funguo za pochi nyingi, lakini hayachukui nafasi ya kila ufunguo wa zamani au faili ya pochi. Ufunguo wa kutazama unaweza kufichua shughuli za faragha lakini hauwezi kuidhinisha matumizi ya pesa.

## Usalama na wajibu

Ni muhimu kwa watumiaji kuelewa hatari zinazohusika katika kushughulikia funguo za siri na kuzilinda dhidi ya ufikiaji usioidhinishwa. Usalama wa pesa hutegemea wajibu wa mtumiaji wa kulinda funguo zake za siri. Urejeshaji hutegemea kuwa na mamlaka sahihi ya kutumia pesa na njia inayotumika kwa sasa kwa bwawa lililohifadhi pesa hizo. Weka taarifa za urejeshaji kuwa za siri na usiwahi kushiriki maneno ya kurejesha pochi, funguo za kutumia pesa, au faili za pochi na mtu yeyote usiyemwamini.

## Anza na ulicho nacho

> **Kabla ya kuanza:** kwanza bainisha **unachorejesha na taarifa gani za urejeshaji bado unazo**. Maneno ya sasa ya kurejesha pochi au ufunguo unaotumika wa kutumia pesa usio wa Sprout huenda ukahitaji tu urejeshaji wa kawaida. Taarifa za zamani — kama vile maneno ya kurejesha pochi ya Zecwallet Lite, `wallet.dat` ya zamani, au ufunguo wa pekee wa kutumia pesa wa Sapling au Sprout — huenda zikahitaji njia maalumu ya urejeshaji.
>
> Ikiwa unadhani pesa ziko kwenye **Sprout**, thibitisha kuwa bado una mamlaka ya kuzitumia kabla ya kutumia muda kwenye urejeshaji. Anwani ya `zc...` au taarifa za kutazama pekee hazitoshi kuhamisha pesa.
>
> **YWallet haitumii tena Zcash baada ya Ironwood.** Tumia **Zkool** kwa urejeshaji wa kawaida usio wa Sprout kwa kutumia maneno ya kurejesha pochi na funguo zinazotumika. Tumia **Argos** 2.0.0 au toleo jipya zaidi kwa urejeshaji wa Zecwallet Lite, faili za pochi za zamani, na funguo za pekee za kutumia pesa za Sapling. Pesa za Sprout haziwezi kuhamishwa tangu NU7 (tazama dokezo hapo juu); Argos bado hutambua rekodi za Sprout katika faili ya pochi lakini haizichanganui wala kuzitumia tena.
>
> Tumia jedwali hapa chini kulingana na **ulichonacho hasa**, si kifaa cha urejeshaji unachokumbuka kutumia.

| Ulichonacho | Anzia hapa |
| --- | --- |
| Maneno ya kurejesha pochi au **ufunguo wa kutumia pesa usio wa Sprout unaotumika** kutoka kwenye pochi ya sasa au iliyohudumiwa hivi karibuni, ikijumuisha taarifa za zamani za YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Ufunguo wa kutazama pekee** | Zkool inaweza kuingiza funguo za kutazama zinazotumika kwa ufikiaji wa kusoma pekee, lakini ufunguo wa kutazama hauwezi kuidhinisha matumizi ya pesa katika urejeshaji. Tafuta maneno ya kurejesha pochi au ufunguo wa kutumia pesa unaohusiana nao. |
| Maneno ya kurejesha pochi ya **Zecwallet Lite yenye maneno 24** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite au zcashd `wallet.dat`, au ufunguo wa pekee wa kutumia pesa wa Sapling | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Tumia [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 Novemba 2026) au toleo jipya zaidi: hili ndilo toleo la NU7, na timu ya Argos inawaomba watumiaji wa toleo la 1.6.1 na la awali wapate toleo jipya kabla ya kufagia pesa tena. |
| Taarifa za Sprout (salio la `zc...` katika `wallet.dat`, au ufunguo wa kutumia pesa wa Sprout) | Hakuna kifaa kinachoweza kuihamisha tangu NU7; tazama dokezo lililo juu ya ukurasa huu. Ihifadhi salama. Njia ya zamani ya sidecar katika [mwongozo kamili wa uga](/research/zec-pool-migration/view) haifanyi kazi tena kwenye Mainnet. |
| Hakuna maneno ya kurejesha pochi au ufunguo wa kutumia pesa unaofanya kazi, lakini una kifaa kilichofungwa, umesahau nenosiri, au diski imeharibika | [Urejeshaji wa kitaalamu](#professional-recovery-when-you-do-not-have-the-seed). Usiwahi kumtumia mtu anayekuwasiliana bila wewe kumwomba maneno ya kurejesha pochi au ufunguo wa kutumia pesa unaofanya kazi. |

## Pesa za zamani za faragha: Sprout, Sapling na Orchard

Pesa za zamani za faragha za ZEC huenda zikahitaji kuhamishwa wakati wa urejeshaji. Njia inategemea bwawa la faragha linalohifadhi pesa kwa sasa.

### Njia gani inafaa kwa bwawa gani

| Pesa zako ziko kwenye | Njia ya kuhamisha | Cha kufanya |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (haiwezekani tena) | Tangu NU7 iwashe (block 3,543,405), pesa za Sprout haziwezi kuhamishwa kwenye Mainnet; tazama dokezo hapo juu. Hifadhi salama ufunguo wako wa kutumia pesa wa `wallet.dat` au Sprout. Argos 2.0.0 iliondoa uchanganuzi na matumizi ya pesa za Sprout, na njia ya zamani ya sidecar inategemea miamala ya toleo la 4 ambayo NU7 hairuhusu. |
| **Sapling** | **Sapling → Ironwood** | Hakuna mazingira ya urejeshaji ya Sprout yanayohitajika. Tumia pochi ya sasa inayoweza kurejesha au kutumia akaunti yako mahususi ya Sapling na kuunda miamala ya Ironwood. Usaidizi wa Ironwood pekee hauthibitishi usaidizi wa urejeshaji wa zamani wa Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard ni ya kutoka tu. Tumia mtiririko wa uhamishaji wa Orchard-kwenda-Ironwood uliojengewa ndani ya pochi ya sasa inayooana. Tazama [Pesa zilizorejeshwa na bwawa la Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Mtiririko wa maamuzi wa maswali matano

1. **Je, ni Sprout?** Maneno ya kurejesha pochi pekee yanaelekeza kwenye njia ya baadaye ya urejeshaji ya enzi ya Sapling/Orchard, si Sprout. Anwani ya `zc...`, au pochi iliyorejeshwa inayoonyesha salio la Sprout, huelekeza kwenye Sprout.
2. **Una taarifa gani za urejeshaji?** Tafuta `wallet.dat`, kompyuta ya zamani au datadir, nakala rudufu ya `z_exportwallet`, au ufunguo wa kutumia pesa wa Sprout uliosafirishwa. Anwani ya `zc...` pekee haitoshi.
3. **Argos au sidecar ya zamani?** Kwa Sprout, hakuna inayofanya kazi tangu NU7: hifadhi funguo na usiendelee. Kwa pesa za uwazi, za Sapling au Orchard katika `wallet.dat`, maneno ya kurejesha pochi au faili ya Zecwallet Lite, au ufunguo wa pekee wa kutumia pesa wa Sapling, tumia [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 au toleo jipya zaidi.
4. **Je, tayari una datadir ya zcashd iliyosawazishwa na isiyopunguzwa?** Hili linahusu tu njia ya zamani ya sidecar. Nakili data iliyopo ya node baada tu ya kuzima vizuri; vinginevyo mwongozo wa uga unaeleza chaguo za snapshot au kuanza upya.
5. **Pesa zitaishia wapi?** **Ironwood.** Sprout hupitia kwanza Sapling kwa sababu hakuna muamala mmoja wa moja kwa moja kutoka Sprout kwenda Ironwood. Usisimame kwenye Sapling.

### Mwongozo Kamili wa Kuhamisha Bwawa la ZEC

Kwa rejea kamili ya uhamishaji, ikijumuisha njia za kina za urejeshaji, amri, ada, mahitaji ya maunzi, mambo ya faragha ya kuzingatia, utatuzi wa matatizo, na dokezo za vyanzo, soma mwongozo kamili.

**Toleo la 1.1 · Ilisasishwa Septemba 18, 2026**

[Soma Mwongozo Kamili wa Kuhamisha Bwawa la ZEC katika ZecHub](/research/zec-pool-migration/view)

## Urejeshaji wa Pesa kwa Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) ni mrithi anayetunzwa wa Zcash wa YWallet kutoka kwa msanidi programu yuleyule. Inasaidia njia za uwazi na za kisasa za urejeshaji wa faragha, ikijumuisha funguo za zamani za Sapling, lakini **si Sprout**.

Hali mbili zimeelezwa hapa:

1. **Kurejesha akaunti** kutoka kwa maneno ya kurejesha pochi, ufunguo wa siri, au ufunguo wa kutazama
2. **Kufagia pesa** kutoka kwenye pochi iliyowahi tu kutumia anwani za uwazi

### 1) Kurejesha Akaunti

1. Sakinisha Zkool kutoka kwenye [ukurasa wa matoleo](https://github.com/hhanh00/zkool2/releases) na uifungue
2. Kwenye **Msimamizi wa Akaunti** (ukurasa mkuu), gusa kitufe cha **+** ili kufungua skrini ya **Akaunti Mpya**
3. Weka **Jina la Akaunti** ili kuitambua akaunti hii
4. Washa **Rejesha Akaunti?**. Hii huonyesha sehemu za ufunguo na urefu wa block ya mwanzo
5. Bandika ufunguo wako kwenye **Ufunguo (Maneno ya Kurejesha Pochi, Ufunguo wa Siri, au Viewing Key)**. Zkool hukubali maneno ya kurejesha pochi, funguo za siri za Sapling, funguo zilizopanuliwa za uwazi, na funguo za kutazama zinazotumika. Ufunguo wa kutazama ni wa kusoma pekee na hauwezi kuidhinisha matumizi ya pesa.
6. Weka **Urefu wa Block ya Mwanzo** kwa akaunti ya zamani. Zkool haichanganui block zilizo kabla ya urefu huu, kwa hiyo chagua urefu wa kabla ya shughuli ya kwanza ya pochi ikiwa huna uhakika. Urefu wa block ya mwanzo ukiwekwa kuchelewa mno, miamala halisi inaweza kuonekana kuwa haipo.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Hifadhi akaunti, kisha isawazishe

### Kurejesha maneno kutoka kwenye pochi tofauti

Ikiwa maneno hayo yalitoka kwenye pochi inayofuata ZIP 316 — ikijumuisha ZODL (zamani ilikuwa Zashi), Zingo, au zcashd — washa **Chaguo za Kina** na uwashe **Tumia Mabadiliko ya Ndani** kabla ya kuhifadhi.

ZIP 316 hutumia anwani tofauti ya ndani/mabadiliko. Kurejesha mojawapo ya akaunti hizi bila **Tumia Mabadiliko ya Ndani** kunaweza kufanya matokeo ya mabadiliko yaonekane kuwa hayapo ingawa pesa bado zipo.

Sehemu mbili zaidi ziko chini ya **Chaguo za Kina**:

- **Kauli ya Ziada ya Siri (si lazima)**, ikiwa tu pochi ya awali ilikuwa na moja
- **Faharasa ya Akaunti**, ikiwa pochi ya awali ilikuwa na akaunti kadhaa kwenye maneno moja ya kurejesha pochi. Huenda pesa zikawa chini ya faharasa tofauti

> **Hivi viwili huonekana tu mara maneno halali ya kurejesha pochi yanapowekwa kwenye sehemu ya Ufunguo.** Sehemu ikiwa tupu, au ikiwa na ufunguo wa siri au wa kutazama, Zkool huonyesha tu **Tumia Mabadiliko ya Ndani** na **Ledger ya H/W**. Bandika maneno ya kurejesha pochi kwanza, kisha ufungue Chaguo za Kina.

### 2) Kufagia Pesa kutoka kwenye Pochi ya Uwazi Pekee

Ikiwa pochi au akaunti ya zamani ilikuwa na **miamala ya uwazi ya ZEC pekee**, rejesha akaunti kwanza, tafuta kila anwani ya uwazi iliyotumika, kisha hamisha pesa kwenye anwani ya sasa ya faragha unayoidhibiti. Usidhani kuwa brand ya zamani ya pochi ilikuwa ya uwazi pekee wakati wote; baadhi ya bidhaa ziliongeza usaidizi wa faragha katika matoleo ya baadaye.

1. Rejesha akaunti kwa kutumia hatua zilizo hapo juu
2. Fungua akaunti na uende kwenye ukurasa wa **Pokea Pesa**
3. Gusa kioo cha kukuza kwenye upau wa juu (**Tafuta anwani nyingine za uwazi**). Pochi zinazobadilisha anwani, kama vile Ledger na Exodus, huzalisha anwani nyingi za uwazi kutoka kwenye maneno moja ya kurejesha pochi; hatua hii hupata zile zenye pesa
4. **Weka upya akaunti na uisawazishe baadaye.** Anwani zilizopatikana hivi karibuni hupata salio lake tu katika uchanganuzi unaofuata, kwa hiyo kuruka hatua hii kutafanya ionekane kuwa kufagia hakukupata chochote
5. Nenda kwenye ukurasa wa **Tuma**. Kando ya salio utapata vitufe vitatu vya aikoni. Havina lebo za maandishi, kwa hiyo elekeza kishale au ubonyeze na ushikilie ili kuona majina yake:
   - **Linda Anwani Moja** (ngao yenye mstari wa nje) huhamisha anwani moja ya uwazi kwa wakati mmoja
   - **Linda Zote** (ngao nzito) huhamisha kila kitu kutoka kwenye anwani zote za uwazi kwa wakati mmoja
   - **Ondoa Ulinzi Zote** (kufuli lililo wazi) hufanya kinyume chake, kuelekea kwenye anwani ya uwazi

> **Linda Anwani Moja ni chaguo lenye faragha zaidi.** Kulinda anwani kadhaa katika muamala mmoja huziunganisha hadharani kuwa mali ya mtu yuleyule. Zkool yenyewe huonya kuhusu hili kabla ya kutumia Linda Zote.

6. Kagua muamala na uutume

Ondoa Ulinzi Zote ni muhimu unapotoa pesa kwenda kwenye soko la kubadilishana sarafu linalokubali anwani za uwazi pekee. Vitufe vya kulinda huonekana tu ikiwa akaunti ina anwani ya faragha, na Ondoa Ulinzi Zote huonekana tu ikiwa ina anwani ya uwazi.

## Zecwallet Lite na urejeshaji wa pochi za zamani kwa Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) haitunzw i tena na hazina yake ya msimbo imehifadhiwa kwenye kumbukumbu. Utoaji wake wa maneno ya kurejesha pochi hutofautiana na mpangilio unaotumiwa na pochi za sasa, kwa hiyo kuingiza maneno yaleyale kwenye pochi ya kisasa kunaweza kukosa pesa zilizohifadhiwa katika anwani za ziada zilizotolewa na Zecwallet Lite. [Argos](https://argos.sovright.com), kutoka kwa Sovright, ni mazingira ya urejeshaji ya kompyuta ya mezani yaliyoundwa kwa hili na hali nyingine za zamani za urejeshaji.

Argos husoma maneno ya kurejesha pochi na faili za pochi za Zecwallet Lite, zcashd `wallet.dat`, na funguo za pekee zilizopanuliwa za kutumia pesa za Sapling, na kurejesha pesa za uwazi, za Sapling na za Orchard kutoka humo. Tangu toleo la 2.0.0, haichanganui wala kutumia pesa za Sprout: faili ya pochi inapokuwa na rekodi za Sprout, Argos huzitambua, hueleza kizuizi cha NU7, na kurejesha funguo nyingine. Argos ni kifaa cha urejeshaji, si pochi ya matumizi ya kila siku: kagua taarifa chanzo kwenye kifaa chako, changanua, kisha fagia pesa kwenye pochi inayotunzwa unayoidhibiti.

Least Authority [ilikagua](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) kifaa hiki. Urejeshaji wenyewe ni bila malipo. Wakati wa kufagia pesa, mchango wa hiari kwa Sovright unaweza kuonyeshwa.

> **Usiandike kamwe maneno ya kurejesha pochi kwenye tovuti.** Tovuti ya Argos ni ya kupakua tu na ina [mwongozo wa mtumiaji](https://argos.sovright.com/guide.html). Funguo hubaki kwenye programu ya kompyuta ya mezani iliyosainiwa. Uthibitishaji hufanywa kwenye kifaa chako kwa kutumia jumla ya ukaguzi ya BIP-39. Sehemu ya maneno ya kurejesha pochi husafishwa pindi uchanganuzi unapoanza. Mtu yeyote anayekutumia ujumbe akiomba maneno hayo ya kurejesha “ili kukusaidia kurejesha pesa zako” anakuibia.

### Kabla ya kufungua Argos

1. Pakua programu ya kompyuta ya mezani kutoka kwenye [tovuti rasmi ya Argos](https://argos.sovright.com) au ukurasa wa matoleo ya [GitHub](https://github.com/sovright/argos/releases). Thibitisha jumla za ukaguzi au sahihi zinapochapishwa.
2. Tumia **Argos 2.0.0 au toleo jipya zaidi**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 Novemba 2026) husasisha ratiba ya makubaliano ya NU7, ikijumuisha uteuzi wa tawi la muamala, muda wa kuisha na vikomo vya vitendo vya faragha, na hugawa mafagio makubwa katika mafungu. Watumiaji wa toleo la 1.6.1 na la awali wanapaswa kupata toleo jipya kabla ya kufagia pesa tena. Ikiwa urejeshaji ulikatizwa kwenye toleo la zamani, hifadhi pochi ya awali na data ya zamani ya urejeshaji: kusasisha hakufanyi miamala ya zamani iliyosainiwa kuwa halali. Kagua hali ya muamala uliohifadhiwa, kisha endesha uchanganuzi mpya na ukague pendekezo kabla ya kufagia pesa tena.
3. Fanya kazi kwenye kompyuta unayoamini. Ni bora usimbaji fiche wa diski nzima. Usishiriki skrini huku maneno ya kurejesha pochi, kauli ya siri, au ufunguo wa kutumia pesa ukiwa unaonekana.
4. Andaa Anwani Moja ya Pamoja kutoka kwenye pochi inayotunzwa unayoidhibiti, kama vile [ZODL](https://zodl.com/). Thibitisha anwani hiyo kwenye pochi hiyo kabla ya kuibandika kwenye Argos.

### Urejeshaji wa maneno ya kurejesha pochi

1. Fungua Argos na uchague **Nina maneno yangu ya kurejesha pochi yenye maneno 24**. Urejeshaji wa maneno hauhitaji faili ya pochi.
2. Bandika maneno hayo na ubofye **Thibitisha maneno ya kurejesha**. Ikiwa itaonyesha kuwa maneno hayo ni halali, endelea.
3. Weka **urefu wa block ya siku ya kuzaliwa**, au kadirio lililo karibu zaidi la wakati pochi ilipoundwa. Urefu wa awali huchukua muda zaidi lakini ni salama zaidi kuliko kukisia muda wa baadaye mno.
4. Chini ya vidhibiti vya seva, tumia mipangilio ya seva ya sasa, au weka URL za lightwalletd. URL zilizotenganishwa kwa koma hujaribiwa kwa mpangilio. Mifano ya umma:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Bandika Anwani Moja ya Pamoja ya mahali pa kupokea pesa.
6. Bofya **anza uchanganuzi**. Hii inaweza kuchukua dakika au siku kutegemea urefu wa block ya siku ya kuzaliwa. Unaweza kutoka na kufungua tena mazingira yale yale; uchanganuzi utaendelea.
7. Uchanganuzi ukikamilika, kagua salio, makadirio ya ada, na anwani lengwa, kisha ubofye **fagia pesa**.

Kutangaza muamala wa kufagia pesa hakuwezi kutenduliwa. Hifadhi faili ya awali ya pochi hadi mabwawa yote husika yamefagiwa na pochi lengwa ionyeshe pesa zinazotarajiwa. Urejeshaji unapokamilika, acha kutumia siri za zamani badala ya kuendelea kuzitumia kwa shughuli mpya.

### Faili za pochi na funguo za pekee

Kwenye skrini ya kukaribisha, **Nina faili ya pochi** inahusu faili ya Zecwallet Lite, zcashd `wallet.dat`, au funguo za pekee zilizopanuliwa za kutumia pesa za Sapling. Funguo za pekee za kutumia pesa za Sprout haziwezi tena kufagiliwa (tazama madokezo ya [Sprout](#sprout-notes)).

Argos husoma faili za pochi bila kuzibadilisha. Ikiwa pochi imesimbwa, weka kauli ya siri utakapoombwa; hutumika kwenye kumbukumbu na haiandikwi kwenye diski. Kagua hesabu za funguo za uwazi, za Sapling, na za Sprout kabla ya kuanza uchanganuzi.

Funguo za kutazama hazikubaliwi kwa kufagia pesa kwa sababu haziwezi kuidhinisha matumizi ya pesa.

### Madokezo ya Sprout

Argos 1.x ingeweza kuchanganua madokezo ya Sprout na kuyafagia ndani ya Sapling. NU7 hairuhusu miamala ya toleo la 4, ndiyo muundo pekee unaoweza kutumia pesa za Sprout, kwa hiyo [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) iliondoa uchanganuzi na matumizi ya pesa za Sprout. Uingizaji wa pochi bado hutambua rekodi za Sprout na hueleza kizuizi huku ukirejesha funguo zinazotumika.

Ikiwa una pesa za Sprout, hifadhi `wallet.dat`, ufunguo wa kutumia pesa wa Sprout na checkpoint yoyote yenye uwezo wa kutumia pesa ambayo Argos ya zamani iliandika. ZIP 2003 haiteketezi pesa za Sprout na inaacha uwezekano wa njia ya baadaye ya kuzirejesha, ingawa hakuna iliyopangwa.

## Fedha Zilizorejeshwa na Bwawa la Ironwood

Tangu uboreshaji wa Ironwood (NU6.3) ulipoamilishwa tarehe 28 Julai 2026, bwawa la Orchard limeruhusu matumizi ya fedha pekee. Hakuna thamani mpya inayoweza kuingia ndani yake, na thamani iliyopo hutoka kupitia turnstile kwenda Ironwood.

Ikiwa fedha ulizorejesha ziko kwenye Orchard, zihamishe hadi Ironwood kwa kutumia **mchakato wa uhamishaji uliojengewa ndani ya pochi ya sasa**. Orchard inaruhusu kutoka pekee baada ya NU6.3.

Zkool 6.37.0 ndiyo toleo la sasa kufikia tarehe 12 Novemba 2026 na inasaidia Ironwood. Tumia toleo la 6.35.0 au la baadaye: matoleo ya awali hayajui urefu wa block wa kuwezesha NU7 kwenye Mainnet (block 3,543,405), kwa hivyo huunda miamala kwa kufuata kanuni za kabla ya NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Muundo wake wa uhamishaji umezingatia faragha, lakini si sawa na kudai ulinganifu na ZIP 318. Pochi nyingine za sasa zinaweza kutumia uhamishaji wa hatua kwa hatua wa mtindo wa ZIP 318. Fuata skrini ya sasa ya uhamishaji na maelezo ya toleo la pochi iliyosakinishwa badala ya kubuni kiasi au ratiba ya uhamishaji mwenyewe.

Uhamishaji wa hatua kwa hatua unaweza kutumia miamala mingi, kwa hiyo ada ya jumla inaweza kuwa kubwa kuliko ya uhamisho wa mara moja.

> **Kiasi cha uhamishaji kinaonekana hadharani.** Thamani inapovuka turnstile, kiasi na urefu wa block huonekana on-chain ingawa mtumaji na mpokeaji hubaki wa faragha. Faragha inapokuwa muhimu, tumia sera ya uhamishaji wa faragha/hatua kwa hatua iliyojengewa ndani ya pochi, na inapofaa tumia faragha ya kiwango cha mtandao kama vile Tor au safu nyingine ya faragha unayoamini. Faragha ya mtandao inaweza kuficha uhusiano na anwani yako ya IP; haifichi kiasi cha kuvuka kinachoonekana hadharani.

## Urejeshaji wa Kina kwa kutumia ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) ni mradi wa urejeshaji wa Zingo Labs ambao bado unaendelezwa na kwa sasa unalenga faili za pochi za Zecwallet Lite na uhamishaji wa fomati za pochi. Kwa sasa, faili yake ya README inawaelekeza wanaotaka kurejesha fedha kutumia chaguo la kuhamisha **Zingolib**, huku usaidizi kamili zaidi wa ZeWIF ukiendelea kutengenezwa.

Ichukulie kama kifaa cha hali za juu/maalum badala ya njia ya kawaida ya urejeshaji. Kwa maneno ya kawaida ya kurejesha pochi ya Zecwallet Lite, faili za pochi, zcashd `wallet.dat`, na funguo za kutumia pesa za kujitegemea zinazoungwa mkono, jaribu Argos kwanza. Hakikisha chochote kilichorejeshwa kwa ZExCavator kwenye pochi inayodumishwa kabla ya kukitegemea.

## Urejeshaji wa kitaalamu ikiwa huna maneno ya kurejesha pochi

Ikiwa maneno ya kurejesha pochi au ufunguo umepotea, urejeshaji wa kujisimamia hauwezi kuanza. Baadhi ya watu walio katika hali hiyo hutumia kampuni ya kitaalamu ya urejeshaji kwa nywila walizosahau, hitilafu za vifaa, au diski zisizosomeka.

Njia hiyo si sawa na kurejesha pochi kwa kutumia maneno ya kurejesha ambayo bado unayo. Usimpe mtu yeyote maneno ya kurejesha pochi yanayofanya kazi anayejitolea “kuyarejesha” kwa niaba yako. Ulaghai wa huduma ya aina hii umeenea.

[Unciphered](https://unciphered.com) ni kampuni moja inayofanya kazi hii ndani ya kampuni yake na imeripotiwa katika machapisho kama Wired. Ni huduma ya jumla ya urejeshaji wa sarafu za kidijitali, si kifaa mahususi cha Zcash, na hutoza ada kwa kazi hiyo. ZecHub haiidhinishi kampuni yoyote ya urejeshaji. Ukichagua njia hii, thibitisha mwenyewe kikoa rasmi na uchukulie yeyote anayekutumia ujumbe wa moja kwa moja kwanza kuwa tapeli.

Ikiwa bado una maneno ya kurejesha pochi au ufunguo wa kutumia pesa unaofanya kazi, anza na njia ya urejeshaji unayojisimamia kama vile Zkool au Argos kwenye kifaa chako mwenyewe badala yake.

## YWallet haitunzwii tena

YWallet ilikuwa kifaa kilichopendekezwa cha urejeshaji kwenye ukurasa huu kwa muda mrefu, na miongozo mingi ya zamani bado inakielekeza.

Msanidi wake sasa anasema kuwa YWallet haiungi mkono tena Zcash tangu sasisho la Ironwood na anawaelekeza watumiaji wa Zcash kwenye **Zkool**, mrithi unaodumishwa. Hifadhi maneno/ufunguo wa zamani wa YWallet, lakini usianze uhamishaji mpya wa Zcash katika YWallet.

Ikiwa tayari una nyenzo za urejeshaji za Zcash kutoka YWallet, zirejeshe katika Zkool kwa kutumia njia inayoungwa mkono ya maneno ya kurejesha/ufunguo iliyoelezwa hapo juu.

## Kurasa zinazohusiana

- [Pochi](/using-zcash/wallets) - pochi zipi zinadumishwa na utayari wake wa Ironwood, ikijumuisha Argos
- [Ironwood](/zcash-tech/ironwood) - uboreshaji ulibadilisha nini na kwa nini fedha huhamishwa
- [Madokezo](/using-zcash/memos) - jinsi jumbe zilizosimbwa fiche zinavyofanya kazi
- [Funguo za kutazama](/zcash-tech/viewing-keys) - ufikiaji wa kusoma pekee bila uwezo wa kutumia pesa
- [Node za pochi nyepesi](/zcash-tech/lightwallet-nodes) - miisho ya umma ya lightwalletd ambayo inaweza kutumiwa na Argos
- [Mwongozo wa mtumiaji wa Argos](https://argos.sovright.com/guide.html) - mwongozo rasmi kutoka Sovright
- [Naomi Brockwell kuhusu vifaa vya urejeshaji](https://x.com/naomibrockwell/status/2079146521405333526) - mwongozo wa Argos na dokezo kuhusu urejeshaji wa kitaalamu
