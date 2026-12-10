# Zcash Urejeshaji wa Fedha za Pochi [wallet]

> **NU7 iliwashwa kwenye Mainnet mnamo Novemba 6, 2026 (UTC), katika block 3,543,405.** Hairuhusu tena miamala [transactions] ya toleo la 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), na fedha za Sprout zinaweza tu kutumika katika miamala ya toleo la 4, kwa hiyo njia ya uhamishaji kutoka kwenye bwawa [pool] la zamani la Sprout haifanyi kazi tena.
>
> **Sprout sasa imefungwa kabisa.** Vifaa vilivyopo haviwezi tena kuhamisha fedha za Sprout kwenda kwenye Sapling, anwani za uwazi, au mahali pengine popote. ZIP 2003 haichomi fedha za Sprout na bado inaruhusu uwezekano wa mbinu ya kurejesha fedha siku zijazo, lakini kwa sasa hakuna iliyopangwa. Ikiwa una funguo za Sprout, zihifadhi salama.

Njia ya kurejesha fedha inayofaa inategemea kile ambacho bado unacho na mahali fedha zilipo. Maneno ya kurejesha pochi, funguo za kutumia pesa, funguo za kutazama na faili za pochi si vitu vinavyoweza kubadilishana. Maneno ya kurejesha pochi yanaweza kutoa funguo za pochi nyingi, lakini hayawezi kuchukua nafasi ya kila ufunguo wa zamani au faili ya pochi. Ufunguo wa kutazama unaweza kuonyesha shughuli za anwani za faragha, lakini hauwezi kuidhinisha matumizi ya fedha.

## Usalama na wajibu

Ni muhimu kwa watumiaji kuelewa hatari zinazohusika katika kushughulikia funguo za faragha na kuzilinda dhidi ya ufikiaji usioidhinishwa. Usalama wa fedha unategemea wajibu wa mtumiaji wa kulinda funguo zake za faragha. Urejeshaji hutegemea kuwa na mamlaka sahihi ya kutumia fedha na njia inayoungwa mkono kwa sasa ya kufikia bwawa linaloshikilia fedha hizo. Weka taarifa za kurejesha fedha kuwa za faragha na usiwahi kushiriki maneno ya kurejesha pochi, funguo za kutumia pesa au faili za pochi na mtu yeyote usiyemwamini.

## Anza na kile ulicho nacho

> **Kabla ya kuanza:** kwanza bainisha **unarejesha nini na ni taarifa gani za kurejesha fedha ambazo bado unazo**. Maneno ya kurejesha pochi ya sasa au ufunguo wa kutumia pesa unaoungwa mkono ambao si wa Sprout huenda ukahitaji tu kurejesha pochi kwa njia ya kawaida. Taarifa za zamani — kama vile maneno ya kurejesha pochi ya Zecwallet Lite, faili ya zamani ya `wallet.dat`, au ufunguo wa kutumia pesa wa Sapling au Sprout ulio huru — huenda zikahitaji njia maalum ya kurejesha fedha.
>
> Ikiwa unadhani fedha ziko kwenye **Sprout**, thibitisha kuwa bado una mamlaka ya kuzitumia kabla ya kutumia muda kujaribu kuzirejesha. Anwani ya `zc...` au taarifa za kutazama pekee hazitoshi kuhamisha fedha.
>
> **YWallet haitumii tena Zcash baada ya Ironwood.** Tumia **Zkool** kurejesha kwa kawaida pochi zisizo za Sprout ukitumia maneno ya kurejesha pochi na funguo zinazoungwa mkono. Tumia **Argos** kurejesha Zecwallet Lite, faili za zamani za pochi, na funguo za kutumia pesa za Sapling/Sprout zilizo huru. Kwa ajili ya Sprout, Argos ndiyo njia ya kwanza ya kujaribu; mwongozo kamili wa kina unaeleza njia mbadala ya zamani ya sidecar.
>
> Tumia jedwali hapa chini kulingana na **kile ulicho nacho hasa**, wala si kifaa cha kurejesha fedha unachokumbuka kutumia.

| Ulicho nacho | Anza hapa |
| --- | --- |
| Maneno ya kurejesha pochi au **ufunguo wa kutumia pesa usio wa Sprout** unaoungwa mkono kutoka kwenye pochi ya sasa au iliyodumishwa hivi karibuni, ikijumuisha taarifa za zamani za YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Ufunguo wa kutazama pekee** | Zkool inaweza kuleta funguo za kutazama zinazoungwa mkono kwa ufikiaji wa kusoma pekee, lakini ufunguo wa kutazama hauwezi kuidhinisha matumizi ya fedha zilizorejeshwa. Tafuta maneno ya kurejesha pochi au ufunguo wa kutumia pesa unaolingana. |
| Maneno 24 ya kurejesha pochi ya **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite au zcashd `wallet.dat`, au ufunguo wa kutumia pesa wa Sapling / Sprout ulio huru | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Kufikia Septemba 18, 2026, v1.3.0 ndiyo toleo la sasa na linalopendekezwa; tumia v1.2.0 au toleo la baadaye kurejesha `wallet.dat` na Sprout. |
| Taarifa za Sprout ambazo Argos haiwezi kushughulikia, au urejeshaji ambapo unataka kudhibiti vipengele vya zamani wewe mwenyewe | Tumia njia ya zamani ya sidecar iliyo katika [mwongozo kamili wa kina](/research/zec-pool-migration/view). |
| Huna maneno ya kurejesha pochi au ufunguo wa kutumia pesa unaofanya kazi, lakini una kifaa kilichofungwa, umesahau nenosiri, au diski iliyoharibika | [Urejeshaji wa kitaalamu](#professional-recovery-when-you-do-not-have-the-seed). Usiwahi kutuma maneno ya kurejesha pochi au ufunguo wa kutumia pesa unaofanya kazi kwa mtu anayewasiliana nawe bila wewe kumwomba. |

## Fedha za zamani za faragha: Sprout, Sapling na Orchard

Madokezo [notes] ya zamani ya faragha ya ZEC huenda yakahitaji kuhamishwa wakati wa kurejesha fedha. Njia hutegemea bwawa la faragha linaloshikilia fedha hizo kwa sasa.

### Njia ipi inafaa kwa bwawa gani

| Fedha zako ziko katika | Njia ya kuhamisha | Cha kufanya |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Ikiwa una `wallet.dat` au ufunguo wa kutumia pesa wa Sprout ulio huru, jaribu kwanza njia ya sasa ya kurejesha ya Argos. Ikiwa Argos haifai, tumia njia ya zamani ya sidecar iliyo katika mwongozo kamili wa kina. Fedha za Sprout lazima zipelekwe kwanza kwenye Sapling, kisha zihamishwe kwenda Ironwood. Tangu NU7 ilipoanza kutumika (block 3,543,405), fedha za Sprout haziwezi kuhamishwa kwenye Mainnet; tazama dokezo hapo juu. |
| **Sapling** | **Sapling → Ironwood** | Hakuna mazingira ya kurejesha ya Sprout yanayohitajika. Tumia pochi ya sasa inayoweza kurejesha au kutumia akaunti yako mahususi ya Sapling na kuunda miamala ya Ironwood. Usaidizi wa Ironwood pekee hauthibitishi kuwa pochi inaweza kurejesha Sapling za zamani. |
| **Orchard** | **Orchard → Ironwood** | Orchard ni ya kutoa fedha pekee. Tumia mtiririko wa kuhamisha wa ndani wa pochi ya sasa inayooana kutoka Orchard kwenda Ironwood. Tazama [Fedha zilizorejeshwa na bwawa la Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Mtiririko wa maamuzi wa maswali matano

1. **Je, ni Sprout?** Maneno ya kurejesha pochi pekee yanaashiria njia ya baadaye ya kurejesha ya enzi ya Sapling/Orchard, si ya Sprout. Anwani ya `zc...`, au pochi iliyorejeshwa inayoonyesha salio la Sprout, inaashiria Sprout.
2. **Una taarifa gani za kurejesha fedha?** Tafuta `wallet.dat`, kompyuta ya zamani au datadir, nakala rudufu ya `z_exportwallet`, au ufunguo wa kutumia pesa wa Sprout uliotolewa nje. Anwani ya `zc...` pekee haitoshi.
3. **Argos au sidecar ya zamani?** Ikiwa una `wallet.dat` au ufunguo wa kutumia pesa wa Sprout ulio huru na unataka tu kuhamisha fedha zitoke, jaribu kwanza [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Tumia njia ya zamani ya sidecar iliyo katika mwongozo kamili wa kina ikiwa Argos haiwezi kushughulikia taarifa ulizonazo au ikiwa unataka kudhibiti mfumo mzima wa kurejesha fedha wewe mwenyewe.
4. **Je, tayari una datadir ya zcashd iliyosawazishwa na isiyopunguzwa?** Hili ni muhimu kwa njia ya zamani ya sidecar pekee. Nakili data iliyopo ya node baada tu ya kuzima kwa utaratibu; vinginevyo, mwongozo wa kina unaeleza chaguo za kutumia snapshot au kuanza kutoka mwanzo.
5. **Fedha zitaishia wapi?** **Ironwood.** Sprout hupitia kwanza Sapling kwa sababu hakuna muamala mmoja wa moja kwa moja kutoka Sprout kwenda Ironwood. Usiishie kwenye Sapling.

### Mwongozo Kamili wa Kuhamisha Bwawa la ZEC

Kwa marejeo kamili ya uhamishaji, yakiwemo maelezo ya kina ya njia za kurejesha fedha, amri, ada, mahitaji ya hardware, masuala ya faragha, utatuzi wa matatizo na marejeo ya vyanzo, soma mwongozo kamili.

**Toleo la 1.1 · Limesasishwa Septemba 18, 2026**

[Soma Mwongozo Kamili wa Kuhamisha Bwawa la ZEC katika ZecHub](/research/zec-pool-migration/view)

## Kurejesha Fedha kwa Kutumia Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) ndiyo mrithi wa YWallet wa Zcash unaodumishwa na msanidi programu huyo huyo. Inaauni njia za kurejesha za uwazi na za kisasa za faragha, ikijumuisha funguo za zamani za Sapling, lakini **si Sprout**.

Hali mbili zimeelezwa hapa:

1. **Kurejesha akaunti** kutoka kwa maneno ya kurejesha pochi, ufunguo wa faragha au ufunguo wa kutazama
2. **Kuhamisha fedha zote** kutoka kwenye pochi iliyowahi tu kutumia anwani za uwazi

### 1) Kurejesha Akaunti

1. Sakinisha Zkool kutoka kwenye [ukurasa wa matoleo](https://github.com/hhanh00/zkool2/releases) na uifungue
2. Kwenye **Kidhibiti cha Akaunti** (ukurasa mkuu), gusa kitufe cha **+** ili kufungua skrini ya **Akaunti Mpya**
3. Weka **Jina la Akaunti** ili kuitambua akaunti hii
4. Washa **Rejesha Akaunti?**. Hii itaonyesha sehemu za ufunguo na urefu wa block ya mwanzo
5. Bandika ufunguo wako kwenye **Ufunguo (Maneno ya Kurejesha Pochi, Ufunguo wa Faragha, au Viewing Key)**. Zkool inakubali maneno ya kurejesha pochi, funguo za siri za Sapling, funguo za uwazi zilizopanuliwa, na funguo za kutazama zinazoungwa mkono. Ufunguo wa kutazama huruhusu kusoma pekee na hauwezi kuidhinisha matumizi ya fedha.
6. Weka **Urefu wa Block ya Mwanzo** kwa akaunti ya zamani. Zkool haichanganui block zilizo kabla ya urefu huu, kwa hiyo ikiwa huna uhakika chagua urefu ulio kabla ya shughuli ya kwanza ya pochi. Kuweka urefu wa block ya mwanzo kuwa wa kuchelewa mno kunaweza kufanya miamala halisi ionekane haipo.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Hifadhi akaunti, kisha isawazishe

### Kurejesha maneno ya kurejesha pochi kutoka kwenye pochi nyingine

Ikiwa maneno ya kurejesha pochi yalitoka kwenye pochi inayofuata ZIP 316 — ikijumuisha ZODL (zamani Zashi), Zingo, au zcashd — washa **Chaguo za Kina** na uwashe **Tumia Mabadiliko ya Ndani** kabla ya kuhifadhi.

ZIP 316 hutumia anwani tofauti ya ndani/mabadiliko. Kurejesha mojawapo ya akaunti hizi bila kuwasha **Tumia Mabadiliko ya Ndani** kunaweza kufanya fedha za mabadiliko zionekane hazipo ingawa bado zipo.

Sehemu nyingine mbili ziko chini ya **Chaguo za Kina**:

- **Kauli-nenosiri ya Ziada (si lazima)**, ikiwa tu pochi ya awali iliitumia
- **Faharasa ya Akaunti**, ikiwa pochi ya awali ilikuwa na akaunti nyingi zilizotumia maneno yaleyale ya kurejesha. Huenda fedha zikawa chini ya faharasa tofauti

> **Sehemu hizi mbili huonekana tu baada ya kuweka maneno halali ya kurejesha pochi kwenye sehemu ya Ufunguo.** Sehemu hiyo ikiwa tupu, au ikiwa na ufunguo wa faragha au wa kutazama, Zkool huonyesha tu **Tumia Mabadiliko ya Ndani** na **H/W Ledger**. Bandika kwanza maneno ya kurejesha pochi, kisha ufungue Chaguo za Kina.

### 2) Kuhamisha Fedha kutoka kwenye Pochi Inayotumia Anwani za Uwazi Pekee

Ikiwa pochi au akaunti ya zamani ilikuwa na **ZEC za uwazi pekee**, rejesha akaunti kwanza, tafuta kila anwani ya uwazi iliyotumika, kisha uhamishe fedha hizo hadi kwenye anwani ya sasa ya faragha unayoidhibiti. Usidhani kuwa brand ya zamani ya pochi ilitumia anwani za uwazi pekee; baadhi ya bidhaa ziliongeza usaidizi wa anwani za faragha katika matoleo ya baadaye.

1. Rejesha akaunti kwa kutumia hatua zilizo hapo juu
2. Fungua akaunti na uende kwenye ukurasa wa **Pokea Fedha**
3. Gusa kioo cha kukuza kilicho kwenye upau wa juu (**Tafuta anwani nyingine za uwazi**). Pochi zinazobadilisha anwani, kama vile Ledger na Exodus, huzalisha anwani nyingi za uwazi kutoka kwa maneno ya kurejesha pochi moja; hatua hii hutafuta zile zenye fedha
4. **Weka upya akaunti na uisawazishe tena baadaye.** Anwani zilizopatikana hivi karibuni zitaonyesha salio lake baada ya uchanganuzi unaofuata pekee, kwa hiyo ukiruka hatua hii itaonekana kana kwamba uhamishaji haukupata chochote
5. Nenda kwenye ukurasa wa **Tuma**. Karibu na salio utaona vitufe vitatu vya aikoni. Havina lebo za maandishi, kwa hiyo elekeza kishale juu yake au ubonyeze kwa muda mrefu ili kuona majina yake:
   - **Linda Anwani Moja** (ngao yenye muhtasari) huhamisha anwani moja ya uwazi kwa wakati mmoja
   - **Linda Zote** (ngao iliyojazwa) huhamisha kila kitu kutoka kwenye anwani zote za uwazi mara moja
   - **Ondoa Faragha Zote** (kufuli iliyo wazi) huhamisha fedha upande mwingine, kwenda kwenye anwani ya uwazi

> **Kulinda anwani moja ni chaguo lenye faragha zaidi.** Kuweka anwani kadhaa kwenye faragha katika muamala mmoja huziunganisha hadharani kuwa za mtu yuleyule. Zkool yenyewe huonya kuhusu jambo hili kabla ya kutumia Linda Zote.

6. Kagua muamala na uutume

Ondoa Faragha Zote ni muhimu unapotoa fedha kwenda kwenye soko la kubadilishana sarafu linalokubali anwani za uwazi pekee. Vitufe vya kulinda fedha huonekana tu ikiwa akaunti ina anwani ya faragha, na kitufe cha Ondoa Faragha Zote huonekana tu ikiwa ina anwani ya uwazi.

## Zecwallet Lite na kurejesha pochi za zamani kwa kutumia Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) haitunzwii tena na hazina yake ya programu imehifadhiwa kwenye kumbukumbu. Njia yake ya kupata funguo kutoka kwenye maneno ya kurejesha pochi inatofautiana na mpangilio unaotumiwa na pochi za sasa, kwa hiyo kuingiza maneno yaleyale kwenye pochi ya kisasa kunaweza kukosa fedha zilizohifadhiwa kwenye anwani za ziada zinazotolewa na Zecwallet Lite. [Argos](https://argos.sovright.com), kutoka kwa Sovright, ni mazingira ya kurejesha fedha kwenye kompyuta yaliyoundwa kwa ajili ya hali hii na hali nyingine za kurejesha za zamani.

Argos husoma maneno ya kurejesha pochi na faili za pochi za Zecwallet Lite, zcashd `wallet.dat`, funguo za kutumia pesa zilizopanuliwa za Sapling zilizo huru, na taarifa za kutumia pesa za Sprout. Kwa Sprout, maneno ya kurejesha pochi ya Zecwallet Lite pekee hayatoshi kwa sababu funguo hizo zilitengenezwa kando. Argos ni kifaa cha kurejesha fedha, si pochi ya matumizi ya kila siku: kagua taarifa za chanzo kwenye kifaa chako, changanua, kisha uhamishe fedha zote kwenye pochi inayodumishwa unayoidhibiti.

Least Authority [imekagua](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) kifaa hiki. Urejeshaji wenyewe haulipishwi. Wakati wa kuhamisha fedha zote, mchango wa hiari kwa Sovright unaweza kuonekana.

> **Usiweke kamwe maneno ya kurejesha pochi kwenye tovuti.** Tovuti ya Argos ni ya kupakua programu na kusoma tu [mwongozo wa mtumiaji](https://argos.sovright.com/guide.html). Funguo hubaki kwenye programu ya kompyuta iliyosainiwa. Uthibitishaji wa uhalali hufanywa kwenye kifaa chako kwa kutumia hundi ya BIP-39. Sehemu ya maneno ya kurejesha pochi hufutwa mara tu uchanganuzi unapoanza. Mtu yeyote anayekutumia ujumbe akiomba maneno hayo “ili akusaidie kurejesha fedha zako” anajaribu kukutapeli.

### Kabla ya kufungua Argos

1. Pakua programu ya kompyuta kutoka kwenye [tovuti rasmi ya Argos](https://argos.sovright.com) au ukurasa wa matoleo wa [GitHub](https://github.com/sovright/argos/releases). Thibitisha thamani za hundi au sahihi zinapochapishwa.
2. Tumia toleo la sasa la Argos. Kufikia Septemba 18, 2026, **v1.3.0** ndilo toleo la sasa na linalopendekezwa. Tumia **v1.2.0 au toleo la baadaye kurejesha `wallet.dat` na Sprout**. Matoleo ya zamani kuliko 1.1.0 bado yanaweza kuchanganua, lakini huunda miamala ya kuhamisha ya kabla ya Ironwood ambayo mtandao hukataa; sasisha kisha ujaribu tena.
3. Tumia kompyuta unayoamini. Ni bora kutumia usimbaji fiche wa diski nzima. Usishiriki skrini wakati maneno ya kurejesha pochi, kauli-nenosiri au ufunguo wa kutumia pesa vinaonekana.
4. Andaa Anwani Jumuishi ya mwisho kutoka kwenye pochi inayodumishwa unayoidhibiti, kama vile [ZODL](https://zodl.com/). Thibitisha anwani hiyo kwenye pochi kabla ya kuibandika kwenye Argos.

### Kurejesha kwa kutumia maneno ya kurejesha pochi

1. Fungua Argos na uchague **Nina maneno yangu 24 ya kurejesha pochi**. Kurejesha kwa kutumia maneno ya kurejesha pochi hakuhitaji faili ya pochi.
2. Bandika maneno hayo na ubofye **Thibitisha maneno ya kurejesha pochi**. Ikiwa yataonyeshwa kuwa halali, endelea.
3. Weka **urefu wa block ya mwanzo**, au kadirio la karibu la wakati pochi ilipoundwa. Urefu wa mapema zaidi huchukua muda mrefu, lakini ni salama kuliko kukisia tarehe ya kuchelewa mno.
4. Chini ya vidhibiti vya seva, tumia mipangilio ya seva ya sasa, au weka URL za lightwalletd. URL zilizotenganishwa kwa koma hujaribiwa kwa mpangilio. Mifano ya umma:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Bandika Anwani Jumuishi ya mwisho.
6. Bofya **anza uchanganuzi**. Hii inaweza kuchukua dakika au siku kutegemea urefu wa block ya mwanzo. Unaweza kufunga programu na kufungua tena mazingira yaleyale; uchanganuzi utaendelea.
7. Uchanganuzi utakapokamilika, kagua salio, makadirio ya ada na anwani ya mwisho, kisha ubofye **hamisha fedha zote**.

Kutangaza muamala wa kuhamisha fedha zote hakuwezi kutenguliwa. Hifadhi faili ya pochi ya awali hadi fedha zote zinazohusika katika kila bwawa zihamishwe na pochi ya mwisho ionyeshe kiasi kinachotarajiwa. Baada ya kukamilisha urejeshaji, acha kutumia siri za zamani badala ya kuendelea kuzitumia kwa shughuli mpya.

### Faili za pochi na funguo zilizo huru

Kwenye skrini ya kukaribisha, **Nina faili ya pochi** inahusu faili ya Zecwallet Lite, zcashd `wallet.dat`, au funguo za kutumia pesa zilizopanuliwa za Sapling zilizo huru. Urejeshaji wa ufunguo wa kutumia pesa wa Sprout ulio huru hushughulikiwa na njia/CLI ya kurejesha ya Argos Sprout.

Argos husoma faili za pochi bila kuzibadilisha. Ikiwa pochi imesimbwa fiche, weka kauli-nenosiri unapoombwa; hutumiwa kwenye kumbukumbu na haiandikwi kwenye diski. Kagua idadi ya funguo za uwazi, za Sapling na za Sprout kabla ya kuanza uchanganuzi.

Funguo za kutazama hazikubaliwi kwa ajili ya kuhamisha fedha zote kwa sababu haziwezi kuidhinisha matumizi ya fedha.

### Madokezo ya Sprout

Maneno ya kurejesha pochi ya Zecwallet Lite hayatoi funguo za Sprout. Funguo hizo zilitengenezwa kando. Rejesha Sprout kutoka kwenye zcashd `wallet.dat`, au tumia ufunguo wa kutumia pesa ulio huru kupitia CLI.

Ikiwa faili tayari ina data ya dokezo inayoweza kutumiwa na shahidi iliyohifadhiwa kwenye kashe, Argos inaweza kutoa chaguo la **Hamisha fedha za Sprout zote** bila kuchanganua mnyororo. Vinginevyo, inaweza kufanya uchanganuzi kamili wa block unaoweza kuendelezwa tena kupitia mtandao wa P2P. Uchanganuzi huo ni mkubwa na wa polepole. Hifadhi ya ukaguzi inayoundwa na kifaa hiki inaweza kutumika kutumia fedha, kwa hiyo ilinde kama unavyolinda pochi ya awali.

Thamani ya Sprout inaweza kupelekwa kwenye Sapling pekee. Baada ya kuthibitisha fedha za Sapling na kuweza kuzitumia, zihamishe kwenda **Ironwood** kwa kutumia pochi ya sasa inayounga mkono akaunti ya Sapling iliyorejeshwa. Usiishie kwenye Sapling.

## Fedha zilizorejeshwa na bwawa la Ironwood

Tangu uboreshaji wa Ironwood (NU6.3) ulipoanza kutumika tarehe 28 Julai 2026, bwawa la Orchard huruhusu matumizi ya fedha zilizopo pekee. Hakuna thamani mpya inayoweza kuingia humo, na thamani iliyopo hutoka kupitia turnstile kwenda Ironwood.

Ikiwa fedha ulizorejesha ziko katika Orchard, zihamishe kwenda Ironwood kwa kutumia **mtiririko wa kuhamisha uliojengwa ndani ya pochi ya sasa**. Orchard huruhusu kutoa fedha pekee baada ya NU6.3.

Zkool 6.37.0 ndiyo toleo la sasa kufikia Novemba 12, 2026 na inasaidia Ironwood. Tumia toleo la 6.35.0 au la baadaye: matoleo ya awali hayajui urefu wa block ambao NU7 ilianza kutumika kwenye Mainnet (block 3,543,405), kwa hiyo huunda miamala inayofuata masharti ya kabla ya NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Muundo wake wa uhamishaji unalenga faragha, lakini si sawa na kudai kuwa unafuata kikamilifu ZIP 318. Pochi nyingine za sasa zinaweza kutumia uhamishaji wa hatua kwa hatua wa mtindo wa ZIP 318. Fuata skrini ya sasa ya uhamishaji na maelezo ya toleo ya pochi uliyosakinisha badala ya kubuni kiasi au ratiba ya kuhamisha mwenyewe.

Uhamishaji wa hatua kwa hatua unaweza kuhitaji miamala mingi, kwa hiyo ada ya jumla inaweza kuwa kubwa kuliko ya uhamisho wa mara moja.

> **Kiasi cha uhamishaji kinaonekana hadharani.** Thamani inapovuka turnstile, kiasi na urefu wa block huonekana on-chain hata ingawa mtumaji na mpokeaji hubaki wa faragha. Tumia sera ya ndani ya pochi ya kuhamisha fedha kwa faragha/kwa hatua kwa hatua pale faragha inapohitajika, na tumia faragha ya kiwango cha mtandao kama vile Tor au tabaka jingine la faragha unaloamini inapofaa. Faragha ya mtandao inaweza kuficha uhusiano na anwani yako ya IP; haifichi kiasi cha umma kinachovuka.

## Urejeshaji wa Kina kwa Kutumia ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) ni mradi wa kurejesha fedha wa Zingo Labs unaoendelea kutengenezwa, ambao kwa sasa unalenga faili za pochi za Zecwallet Lite na uhamishaji wa miundo ya pochi. Kwa sasa README yake inawaelekeza watumiaji wanaorejesha fedha kutumia chaguo la kutoa nje la **Zingolib** huku usaidizi mpana zaidi wa ZeWIF ukiendelea kutengenezwa.

Ichukulie kama kifaa cha hali za kina/maalum badala ya njia ya kawaida ya kurejesha fedha. Kwa maneno ya kurejesha pochi ya Zecwallet Lite ya kawaida, faili za pochi, zcashd `wallet.dat`, na funguo za kutumia pesa zilizo huru zinazoungwa mkono, jaribu kwanza Argos. Thibitisha chochote kilichorejeshwa na ZExCavator kwenye pochi inayodumishwa kabla ya kukitegemea.

## Urejeshaji wa kitaalamu ikiwa huna maneno ya kurejesha pochi

Ikiwa maneno ya kurejesha pochi au ufunguo umepotea, huwezi kuanza kurejesha pochi mwenyewe. Baadhi ya watu walio katika hali hiyo hutumia kampuni za kitaalamu za urejeshaji fedha kwa manenosiri yaliyosahaulika, hitilafu za hardware au diski zisizosomeka.

Njia hii si sawa na kurejesha pochi kwa kutumia maneno ya kurejesha pochi ambayo bado unayo. Usimkabidhi mtu yeyote maneno ya kurejesha pochi yanayofanya kazi anayejitolea “kukurejeshea” fedha zako. Aina hii ya ulaghai ni ya kawaida.

[Unciphered](https://unciphered.com) ni kampuni moja inayofanya kazi hii yenyewe na imetajwa katika vyombo kama Wired. Ni huduma ya jumla ya kurejesha fedha za crypto, si kifaa mahususi cha Zcash, na hutoza ada kwa kazi yake. ZecHub haipendekezi kampuni yoyote ya kurejesha fedha. Ukichagua njia hii, hakikisha mwenyewe kuwa unatumia domain rasmi na chukulia mtu yeyote anayekutumia ujumbe wa moja kwa moja kwanza kuwa ni tapeli.

Ikiwa bado una maneno ya kurejesha pochi au ufunguo wa kutumia pesa unaofanya kazi, anza kwa kutumia njia ya kujirejeshea fedha kwenye kifaa chako, kama vile Zkool au Argos, kwenye kompyuta yako mwenyewe.

## YWallet haitunzwii tena

YWallet ilikuwa kifaa kilichopendekezwa cha kurejesha fedha kwenye ukurasa huu kwa muda mrefu, na miongozo mingi ya zamani bado inakielekeza.

Msanidi wake sasa anasema kuwa YWallet haitumii tena Zcash tangu sasisho la Ironwood na anawaelekeza watumiaji wa Zcash kutumia **Zkool**, mrithi wake anayedumishwa. Hifadhi maneno/funguo za zamani za YWallet, lakini usianze uhamishaji mpya wa Zcash kwenye YWallet.

Ikiwa tayari una taarifa za kurejesha za Zcash kutoka kwa YWallet, zirejeshe kwenye Zkool kwa kutumia njia inayoungwa mkono ya maneno ya kurejesha pochi/funguo iliyoelezwa hapo juu.

## Kurasa zinazohusiana

- [Pochi](/using-zcash/wallets) - ni pochi zipi zinazodumishwa na utayari wake wa Ironwood, ikijumuisha Argos
- [Ironwood](/zcash-tech/ironwood) - mabadiliko yaliyofanywa na uboreshaji na sababu za kuhamisha fedha
- [Jumbe](/using-zcash/memos) - jinsi jumbe zilizosimbwa fiche zinavyofanya kazi
- [Funguo za kutazama](/zcash-tech/viewing-keys) - ufikiaji wa kusoma pekee bila uwezo wa kutumia fedha
- [Node za Lightwallet](/zcash-tech/lightwallet-nodes) - vituo vya lightwalletd vya umma vinavyoweza kutumiwa Argos
- [Argos mwongozo wa mtumiaji](https://argos.sovright.com/guide.html) - maelekezo rasmi kutoka kwa Sovright
- [Naomi Brockwell kuhusu vifaa vya kurejesha fedha](https://x.com/naomibrockwell/status/2079146521405333526) - maelekezo ya Argos na dokezo kuhusu urejeshaji wa kitaalamu
