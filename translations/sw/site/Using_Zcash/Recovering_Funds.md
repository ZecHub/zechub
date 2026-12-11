# Zcash Urejeshaji wa Pesa za Pochi

> **NU7 iliwashwa kwenye Mainnet tarehe 6 Novemba 2026 (UTC), kwenye block 3,543,405.** Hairuhusu miamala ya toleo la 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), na pesa za Sprout zinaweza kutumika tu katika miamala ya toleo la 4, kwa hivyo njia ya kuhamisha pesa kutoka kwenye bwawa la zamani la Sprout haifanyi kazi tena.
>
> **Sprout sasa imeganda kabisa.** Vifaa vilivyopo haviwezi tena kuhamisha pesa za Sprout kwenda Sapling, anwani za uwazi, au mahali pengine popote. ZIP 2003 haichomi pesa za Sprout na inaacha wazi uwezekano wa njia ya kurejesha fedha baadaye, lakini kwa sasa hakuna iliyopangwa. Ikiwa una funguo za Sprout, zihifadhi salama.

Njia ya urejeshaji inayofaa inategemea kile ambacho bado unacho na mahali pesa zilipo. Maneno ya kurejesha pochi, funguo za kutumia pesa, funguo za kutazama, na faili za pochi si vitu vinavyoweza kubadilishana. Maneno ya kurejesha pochi yanaweza kutoa funguo za pochi nyingi, lakini hayawezi kuchukua nafasi ya kila ufunguo au faili ya pochi ya zamani. Ufunguo wa kutazama unaweza kufichua shughuli za faragha lakini hauwezi kuidhinisha matumizi ya pesa.

## Usalama na wajibu

Ni muhimu kwa watumiaji kuelewa hatari za kushughulikia funguo za faragha na kuzilinda dhidi ya ufikiaji usioidhinishwa. Usalama wa pesa unategemea wajibu wa mtumiaji wa kulinda funguo zake za faragha. Urejeshaji unahitaji mamlaka sahihi ya kutumia pesa na njia inayotumika kwa sasa kwa bwawa lililohifadhi pesa. Weka taarifa za urejeshaji kuwa za faragha na usiwahi kushiriki maneno ya kurejesha pochi, funguo za kutumia pesa, au faili za pochi na mtu yeyote usiyemwamini.

## Anza na ulicho nacho

> **Kabla ya kuanza:** kwanza bainisha **unachorejesha na taarifa za urejeshaji ambazo bado unazo**. Maneno ya sasa ya kurejesha pochi au ufunguo wa kutumia pesa unaotumika, usio wa Sprout, huenda ukahitaji urejeshaji wa kawaida tu. Taarifa za zamani — kama vile maneno ya kurejesha pochi ya Zecwallet Lite, `wallet.dat` ya zamani, au ufunguo huru wa kutumia pesa wa Sapling au Sprout — huenda zikahitaji njia maalum ya urejeshaji.
>
> Ikiwa unadhani pesa ziko kwenye **Sprout**, thibitisha kuwa bado una mamlaka ya kuzitumia kabla ya kutumia muda kwenye urejeshaji. Anwani ya `zc...` au taarifa za kutazama pekee hazitoshi kuhamisha pesa.
>
> **YWallet haitumii tena Zcash baada ya Ironwood.** Tumia **Zkool** kwa urejeshaji wa kawaida usio wa Sprout kutoka kwenye maneno na funguo zinazotumika. Tumia **Argos** kwa urejeshaji wa Zecwallet Lite, faili za pochi za zamani, na funguo huru za kutumia pesa za Sapling/Sprout. Kwa Sprout, Argos ndiyo njia ya kwanza ya kujaribu; mwongozo kamili wa kina unaeleza njia mbadala ya sidecar ya zamani.
>
> Tumia jedwali lililo hapa chini kulingana na **ulichonacho kweli**, si kifaa cha urejeshaji unachokumbuka kutumia.

| Ulichonacho | Anzia hapa |
| --- | --- |
| Maneno ya kurejesha pochi au **ufunguo wa kutumia pesa usio wa Sprout** kutoka kwenye pochi ya sasa au inayotunzwa hivi karibuni, ikiwemo taarifa za zamani za YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Ufunguo wa kutazama pekee** | Zkool inaweza kuingiza funguo za kutazama zinazotumika kwa ufikiaji wa kusoma pekee, lakini ufunguo wa kutazama hauwezi kuidhinisha matumizi ya pesa wakati wa urejeshaji. Tafuta maneno au ufunguo wa kutumia pesa unaolingana. |
| Maneno ya kurejesha pochi ya Zecwallet Lite yenye maneno 24 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite au zcashd `wallet.dat`, au ufunguo huru wa kutumia pesa wa Sapling / Sprout | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Kufikia tarehe 18 Septemba 2026, v1.3.0 ndiyo ya sasa na inayopendekezwa; tumia v1.2.0 au toleo la baadaye kwa urejeshaji wa `wallet.dat` na Sprout. |
| Taarifa za Sprout ambazo Argos haiwezi kushughulikia, au urejeshaji ambao ungependa vipengele vya zamani viwe chini ya udhibiti wako | Tumia njia ya sidecar ya zamani katika [mwongozo kamili wa kina](/research/zec-pool-migration/view). |
| Hakuna maneno au ufunguo wa kutumia pesa unaofanya kazi, lakini una kifaa kilichofungwa, nenosiri lililosahaulika, au diski iliyoharibika | [Urejeshaji wa kitaalamu](#professional-recovery-when-you-do-not-have-the-seed). Usitume kamwe maneno au ufunguo wa kutumia pesa unaofanya kazi kwa mtu anayewasiliana nawe bila wewe kumwomba. |

## Pesa za zamani za faragha: Sprout, Sapling na Orchard

Pesa za zamani za faragha za ZEC huenda zikahitaji kuhamishwa kama sehemu ya urejeshaji. Njia inategemea bwawa la faragha ambalo kwa sasa limehifadhi pesa hizo.

### Njia ipi kwa bwawa lipi

| Pesa zako ziko kwenye | Njia ya kuhamisha | Cha kufanya |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Ikiwa una `wallet.dat` au ufunguo huru wa kutumia pesa wa Sprout, jaribu kwanza njia ya sasa ya urejeshaji ya Argos. Ikiwa Argos haifai, tumia njia ya sidecar ya zamani katika mwongozo kamili wa kina. Pesa za Sprout lazima kwanza ziingie kwenye Sapling, kisha zihamishwe kwenda Ironwood. Tangu NU7 ilipowashwa (block 3,543,405), pesa za Sprout haziwezi kuhamishwa kwenye Mainnet; tazama dokezo hapo juu. |
| **Sapling** | **Sapling → Ironwood** | Hakuna mazingira ya urejeshaji ya Sprout yanayohitajika. Tumia pochi ya sasa inayoweza kurejesha au kutumia akaunti yako mahususi ya Sapling na kuunda miamala ya Ironwood. Usaidizi wa Ironwood pekee hauthibitishi kuwa urejeshaji wa zamani wa Sapling unatumika. |
| **Orchard** | **Orchard → Ironwood** | Orchard hutumika kwa kutoa pesa pekee. Tumia mtiririko wa kuhamisha kutoka Orchard kwenda Ironwood uliojengwa ndani ya pochi ya sasa inayooana. Tazama [Pesa zilizorejeshwa na bwawa la Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Mtiririko wa maamuzi wa maswali matano

1. **Je, ni Sprout?** Maneno ya kurejesha pochi pekee yanaelekeza kwenye njia ya baadaye ya urejeshaji ya enzi ya Sapling/Orchard, si Sprout. Anwani ya `zc...`, au pochi iliyorejeshwa inayoonyesha salio la Sprout, inaelekeza kwenye Sprout.
2. **Una taarifa gani za urejeshaji?** Tafuta `wallet.dat`, kompyuta au datadir ya zamani, nakala rudufu ya `z_exportwallet`, au ufunguo wa kutumia pesa wa Sprout uliotolewa nje. Anwani ya `zc...` pekee haitoshi.
3. **Argos au sidecar ya zamani?** Ikiwa una `wallet.dat` au ufunguo huru wa kutumia pesa wa Sprout na unataka tu kutoa pesa, jaribu kwanza [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Tumia njia ya sidecar ya zamani katika mwongozo kamili wa kina ikiwa Argos haiwezi kushughulikia taarifa hizo au ukitaka vipengele vyote vya urejeshaji viwe chini ya udhibiti wako.
4. **Je, tayari una datadir ya zcashd iliyosawazishwa na isiyopunguzwa?** Hili ni muhimu kwa njia ya sidecar ya zamani pekee. Nakili data iliyopo ya node baada tu ya kuzima kwa utaratibu; vinginevyo, mwongozo wa kina unaeleza chaguo za kutumia nakala ya hali au kuanza kutoka mwanzo.
5. **Pesa zitaishia wapi?** **Ironwood.** Sprout hupitia kwanza Sapling kwa sababu hakuna muamala mmoja wa moja kwa moja kutoka Sprout kwenda Ironwood. Usiishie kwenye Sapling.

### Mwongozo Kamili wa Kuhamisha Bwawa la ZEC

Kwa marejeo kamili ya uhamishaji, ikiwemo njia za kina za urejeshaji, amri, ada, mahitaji ya maunzi, mambo ya faragha, utatuzi wa matatizo, na maelezo ya vyanzo, soma mwongozo kamili.

**Toleo la 1.1 · Limesasishwa tarehe 18 Septemba 2026**

[Soma Mwongozo Kamili wa Kuhamisha Bwawa la ZEC katika ZecHub](/research/zec-pool-migration/view)

## Urejeshaji wa Pesa kwa Kutumia Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) ni mrithi wa Zcash unaodumishwa wa YWallet kutoka kwa msanidi programu huyo huyo. Inasaidia njia za kurejesha pochi za uwazi na za kisasa za faragha, zikiwemo funguo za zamani za Sapling, lakini **si Sprout**.

Hali mbili zimeelezwa hapa:

1. **Kurejesha akaunti** kwa kutumia maneno ya kurejesha pochi, ufunguo wa faragha, au ufunguo wa kutazama
2. **Kufagia pesa** kutoka kwenye pochi ambayo imewahi kutumia anwani za uwazi pekee

### 1) Kurejesha Akaunti

1. Sakinisha Zkool kutoka kwenye [ukurasa wa matoleo](https://github.com/hhanh00/zkool2/releases) na uifungue
2. Kwenye **Account Manager** (ukurasa mkuu), gusa kitufe cha **+** ili kufungua skrini ya **New Account**
3. Weka **Account Name** ili kutambua akaunti hii
4. Washa **Restore Account?**. Hii itaonyesha sehemu za ufunguo na urefu wa block ya mwanzo
5. Bandika ufunguo wako kwenye **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool inakubali maneno ya kurejesha pochi, funguo za siri za Sapling, funguo zilizopanuliwa za uwazi, na funguo za kutazama zinazotumika. Ufunguo wa kutazama ni wa kusoma pekee na hauwezi kuidhinisha matumizi ya pesa.
6. Weka **Birth Height** kwa akaunti ya zamani. Zkool haichanganui block zilizo kabla ya urefu huu, kwa hivyo chagua urefu wa mapema kuliko shughuli ya kwanza ya pochi ikiwa huna uhakika. Urefu wa mwanzo ukiwekwa kuchelewa mno, miamala halisi inaweza kuonekana kuwa haipo.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Hifadhi akaunti, kisha isawazishe

### Kurejesha maneno ya kurejesha pochi kutoka kwenye pochi nyingine

Ikiwa maneno ya kurejesha pochi yalitoka kwenye pochi inayofuata ZIP 316 — ikiwemo ZODL (zamani Zashi), Zingo, au zcashd — washa **Advanced Options** na uwashe **Use Internal Change** kabla ya kuhifadhi.

ZIP 316 hutumia anwani tofauti ya ndani ya chenji. Kurejesha mojawapo ya akaunti hizi bila **Use Internal Change** kunaweza kufanya matokeo ya chenji yaonekane kuwa hayapo ingawa pesa bado zipo.

Sehemu nyingine mbili ziko chini ya **Advanced Options**:

- **Extra Passphrase (optional)**, ikiwa tu pochi ya awali ilitumia moja
- **Account Index**, ikiwa pochi ya awali ilikuwa na akaunti kadhaa kwenye maneno yale yale ya kurejesha pochi. Pesa zinaweza kuwa chini ya faharasa nyingine

> **Sehemu hizi mbili huonekana tu baada ya kuweka maneno halali ya kurejesha pochi kwenye sehemu ya Key.** Sehemu ikiwa tupu, au ikiwa na ufunguo wa faragha au wa kutazama, Zkool huonyesha **Use Internal Change** na **H/W Ledger** pekee. Bandika maneno ya kurejesha pochi kwanza, kisha ufungue Advanced Options.

### 2) Kufagia Pesa kutoka kwenye Pochi ya Anwani za Uwazi Pekee

Ikiwa pochi au akaunti ya zamani ilikuwa na **ZEC za uwazi pekee**, rejesha akaunti kwanza, tafuta kila anwani ya uwazi iliyotumika, kisha hamisha pesa kwenda kwenye anwani ya faragha ya sasa unayoidhibiti. Usidhani kuwa brand ya zamani ya pochi ilitumia anwani za uwazi pekee kila wakati; baadhi ya bidhaa ziliongeza usaidizi wa faragha katika matoleo ya baadaye.

1. Rejesha akaunti kwa kutumia hatua zilizo hapo juu
2. Fungua akaunti na uende kwenye ukurasa wa **Receive Funds**
3. Gusa kioo cha kukuza kwenye upau wa juu (**Find other transparent addresses**). Pochi zinazobadilisha anwani, kama vile Ledger na Exodus, hutoa anwani nyingi za uwazi kutoka kwenye maneno ya kurejesha pochi moja, na hatua hii hupata zile zilizo na pesa
4. **Weka upya akaunti na uisawazishe baadaye.** Anwani zilizopatikana hivi karibuni zitapata salio lake kwenye uchanganuzi unaofuata pekee, kwa hivyo kuruka hatua hii hufanya ionekane kana kwamba kufagia hakukupata kitu
5. Nenda kwenye ukurasa wa **Send**. Karibu na salio utaona vitufe vitatu vya ikoni. Havina lebo za maandishi, kwa hivyo elekeza kishale juu yake au bonyeza na ushikilie ili kuona majina:
   - **Shield One** (ngao yenye mstari wa nje) huhamisha anwani moja ya uwazi kwa wakati mmoja
   - **Shield All** (ngao imara) huhamisha kila kitu kutoka kwenye kila anwani ya uwazi kwa wakati mmoja
   - **Unshield All** (kufuli lililo wazi) hupeleka pesa upande mwingine, kwenye anwani ya uwazi

> **Shield One ndiyo chaguo lenye faragha zaidi.** Kufunika anwani kadhaa kwa faragha katika muamala mmoja huzihusisha hadharani na mtu yuleyule. Zkool yenyewe huonya kuhusu hili kabla ya kutumia Shield All.

6. Kagua muamala na uutume

Unshield All ni muhimu unapotoa pesa kwenda kwenye soko la kubadilishana sarafu linalokubali anwani za uwazi pekee. Vitufe vya kufunika kwa faragha huonekana tu ikiwa akaunti ina anwani ya faragha, na Unshield All huonekana tu ikiwa ina anwani ya uwazi.

## Zecwallet Lite na urejeshaji wa pochi za zamani kwa kutumia Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) haitunzwa tena na hazina yake ya msimbo imehifadhiwa kwenye kumbukumbu. Utoaji wake wa funguo kutoka kwenye maneno ya kurejesha pochi unatofautiana na mpangilio unaotumiwa na pochi za sasa, kwa hivyo kuingiza maneno yale yale kwenye pochi ya kisasa kunaweza kukosa pesa zilizohifadhiwa kwenye anwani za ziada zilizotolewa na Zecwallet Lite. [Argos](https://argos.sovright.com), kutoka kwa Sovright, ni mazingira ya urejeshaji ya kompyuta yaliyoundwa kwa ajili ya hali hii na hali nyingine za urejeshaji wa zamani.

Argos husoma maneno ya kurejesha pochi na faili za pochi za Zecwallet Lite, zcashd `wallet.dat`, funguo zilizopanuliwa za kutumia pesa za Sapling zilizosimama peke yake, na taarifa za kutumia pesa za Sprout. Kwa Sprout, maneno ya kurejesha pochi ya Zecwallet Lite pekee hayatoshi kwa sababu funguo hizo zilitengenezwa kando. Argos ni kifaa cha urejeshaji, si pochi ya matumizi ya kila siku: kagua taarifa chanzo kwenye kifaa chako, changanua, kisha fagia pesa kwenda kwenye pochi inayotunzwa unayoidhibiti.

Least Authority [imekagua](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) kifaa hiki. Urejeshaji wenyewe haulipishwi. Wakati wa kufagia, unaweza kupewa chaguo la kutoa mchango kwa hiari kwa Sovright.

> **Usiandike kamwe maneno ya kurejesha pochi kwenye tovuti.** Tovuti ya Argos hutumika tu kupakua programu na kusoma [mwongozo wa mtumiaji](https://argos.sovright.com/guide.html). Funguo hubaki kwenye programu ya kompyuta iliyosainiwa. Uthibitishaji hufanyika kwenye kifaa chako dhidi ya checksum ya BIP-39. Sehemu ya maneno ya kurejesha pochi husafishwa uchanganuzi unapoanza. Mtu yeyote anayekutumia ujumbe akiomba maneno hayo “ili akusaidie kurejesha pesa zako” anakulaghai.

### Kabla ya kufungua Argos

1. Pakua programu ya kompyuta kutoka kwenye [tovuti rasmi ya Argos](https://argos.sovright.com) au ukurasa wa matoleo wa [GitHub](https://github.com/sovright/argos/releases). Thibitisha checksum au sahihi zinapochapishwa.
2. Tumia toleo la sasa la Argos. Kufikia tarehe 18 Septemba 2026, **v1.3.0** ndilo la sasa na linalopendekezwa. Tumia **v1.2.0 au toleo la baadaye kwa urejeshaji wa `wallet.dat` na Sprout**. Matoleo ya zamani kuliko 1.1.0 bado yanaweza kuchanganua lakini huunda miamala ya kufagia inayofuata kanuni za kabla ya Ironwood ambazo mtandao hukataa; sasisha kisha ujaribu tena.
3. Fanya kazi kwenye kompyuta unayoamini. Ni vyema usimbaji fiche wa diski nzima uwe umewezeshwa. Usishiriki skrini wakati maneno ya kurejesha pochi, kaulisiri, au ufunguo wa kutumia pesa vinaonekana.
4. Andaa Anwani Iliyoundwa ya sasa kutoka kwenye pochi inayotunzwa unayoidhibiti, kama vile [ZODL](https://zodl.com/). Thibitisha anwani hiyo kwenye pochi hiyo kabla ya kuibandika kwenye Argos.

### Urejeshaji wa maneno ya kurejesha pochi

1. Fungua Argos na uchague **I have my 24-word seed phrase**. Urejeshaji wa maneno ya kurejesha pochi hauhitaji faili ya pochi.
2. Bandika maneno hayo na ubofye **Validate seed**. Ikisema maneno hayo ni halali, endelea.
3. Weka **urefu wa block ya siku ya kuzaliwa**, au kadirio lililo karibu zaidi la wakati pochi ilipoundwa. Urefu wa mapema utachukua muda zaidi lakini ni salama kuliko kukisia muda wa kuchelewa mno.
4. Chini ya vidhibiti vya seva, tumia mpangilio wa seva ya sasa au weka URL za lightwalletd. URL zilizotenganishwa kwa koma hujaribiwa kwa mfuatano. Mifano ya umma:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Bandika Anwani Iliyoundwa ya unakokwenda.
6. Bofya **start scan**. Hii inaweza kuchukua dakika au siku kutegemea urefu wa block ya siku ya kuzaliwa. Unaweza kufunga na kufungua tena mazingira yale yale; uchanganuzi utaendelea.
7. Uchanganuzi ukikamilika, kagua salio, makadirio ya ada, na anwani unakokwenda, kisha ubofye **sweep**.

Kutangaza muamala wa kufagia hakuwezi kutenduliwa. Hifadhi faili ya awali ya pochi hadi kila bwawa husika litakapofagiliwa na pochi ya unakokwenda ionyeshe pesa zinazotarajiwa. Baada ya urejeshaji kukamilika, acha kutumia siri za zamani badala ya kuendelea kuzitumia kwa shughuli mpya.

### Faili za pochi na funguo huru

Kwenye skrini ya kukaribisha, **I have a wallet file** inahusu faili ya Zecwallet Lite, zcashd `wallet.dat`, au funguo zilizopanuliwa za kutumia pesa za Sapling zilizosimama peke yake. Urejeshaji wa ufunguo wa kutumia pesa wa Sprout uliosimama peke yake hushughulikiwa na njia/CLI ya urejeshaji ya Argos ya Sprout.

Argos husoma faili za pochi bila kuzibadilisha. Ikiwa pochi imesimbwa fiche, weka kaulisiri unapoombwa; itatumika kwenye kumbukumbu na haitaandikwa kwenye diski. Kagua hesabu za funguo za uwazi, za Sapling, na za Sprout kabla ya kuanza uchanganuzi.

Funguo za kutazama hazikubaliwi kwa ajili ya kufagia kwa sababu haziwezi kuidhinisha matumizi ya pesa.

### Madokezo ya Sprout

Maneno ya kurejesha pochi ya Zecwallet Lite hayatoi funguo za Sprout. Funguo hizo zilitengenezwa kando. Rejesha Sprout kutoka kwenye zcashd `wallet.dat`, au kutoka kwenye ufunguo huru wa kutumia pesa katika CLI.

Ikiwa faili tayari ina data ya dokezo inayoweza kutumika na ushahidi uliohifadhiwa kwenye akiba, Argos inaweza kutoa chaguo la **Kufagia pesa za Sprout** bila kuchanganua mnyororo. Vinginevyo inaweza kufanya uchanganuzi kamili wa block unaoweza kuendelezwa kupitia mtandao wa P2P. Uchanganuzi huo ni mkubwa na wa polepole. Checkpoint inayoandikwa inaweza kutumika kutumia pesa, kwa hivyo ilinde kama pochi ya awali.

Thamani ya Sprout inaweza kuingia tu kwenye Sapling. Baada ya pesa za Sapling kuthibitishwa na kuweza kutumika, zihamishe kwenda **Ironwood** kwa kutumia pochi ya sasa inayounga mkono akaunti ya Sapling iliyorejeshwa. Usiishie kwenye Sapling.

## Pesa zilizorejeshwa na bwawa la Ironwood

Tangu uboreshaji wa Ironwood (NU6.3) ulipowashwa tarehe 28 Julai 2026, bwawa la Orchard linatumika kwa matumizi ya pesa pekee. Hakuna thamani mpya inayoweza kuingia humo, na thamani iliyopo hutoka kupitia turnstile kwenda Ironwood.

Ikiwa pesa ulizorejesha ziko kwenye Orchard, zihamishe kwenda Ironwood kwa kutumia **mtiririko wa uhamishaji uliojengwa ndani ya pochi ya sasa**. Orchard hutumika kwa kutoa pesa pekee baada ya NU6.3.

Zkool 6.37.0 ndiyo toleo la sasa kufikia Novemba 12, 2026 na linaunga mkono Ironwood. Tumia toleo la 6.35.0 au jipya zaidi: matoleo ya awali hayatambui urefu wa uanzishaji wa NU7 kwenye Mainnet (block 3,543,405), kwa hiyo huunda miamala kwa kufuata sheria za kabla ya NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Muundo wake wa uhamishaji unalenga faragha, lakini si sawa na kudai utiifu wa ZIP 318. Pochi nyingine za sasa zinaweza kutumia uhamishaji wa hatua kwa hatua wa mtindo wa ZIP 318. Fuata skrini ya sasa ya uhamishaji kwenye pochi iliyosakinishwa na madokezo ya toleo badala ya kubuni kiasi au ratiba ya kutumia kwa mkono.

Uhamishaji wa hatua kwa hatua unaweza kutumia miamala mingi, kwa hivyo jumla ya ada inaweza kuwa kubwa kuliko ya uhamisho wa mara moja.

> **Kiasi cha uhamishaji kinaonekana hadharani.** Thamani inapovuka turnstile, kiasi na urefu wa block huonekana on-chain ingawa mtumaji na mpokeaji hubaki wa faragha. Tumia sera ya uhamishaji wa faragha/wa hatua kwa hatua iliyojengwa ndani ya pochi ikiwa faragha ni muhimu, na tumia faragha ya kiwango cha mtandao kama vile Tor au safu nyingine ya faragha unayoamini inapofaa. Faragha ya mtandao inaweza kuficha uhusiano na anwani yako ya IP; haiwezi kuficha kiasi cha kuvuka kinachoonekana hadharani.

## Urejeshaji wa Kina kwa Kutumia ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) ni mradi wa urejeshaji wa Zingo Labs ambao bado unatengenezwa na kwa sasa unalenga faili za pochi za Zecwallet Lite na uhamishaji wa miundo ya pochi. README yake kwa sasa inaelekeza watumiaji wanaorejesha pesa kwenye chaguo la kuhamisha nje la **Zingolib** huku usaidizi kamili wa ZeWIF ukiendelea kutengenezwa.

Itumie kama kifaa cha hali za juu au za kipekee badala ya njia chaguomsingi ya urejeshaji. Kwa maneno ya kurejesha pochi ya Zecwallet Lite ya kawaida, faili za pochi, zcashd `wallet.dat`, na funguo huru za kutumia pesa zinazotumika, jaribu kwanza Argos. Thibitisha chochote kilichorejeshwa na ZExCavator kwenye pochi inayotunzwa kabla ya kukitegemea.

## Urejeshaji wa kitaalamu ikiwa huna maneno ya kurejesha pochi

Ikiwa maneno au ufunguo umepotea, urejeshaji unaojiendesha hauwezi kuanza. Baadhi ya watu walio katika hali hiyo hutumia kampuni ya kitaalamu ya urejeshaji kwa nenosiri lililosahaulika, hitilafu za maunzi, au diski zisizosomeka.

Njia hiyo si sawa na kurejesha maneno ya kurejesha pochi uliyonayo bado. Usikabidhi maneno ya kurejesha pochi yanayofanya kazi kwa mtu yeyote anayejitolea “kuyarejesha” kwa niaba yako. Ulaghai wa aina hii ni wa kawaida.

[Unciphered](https://unciphered.com) ni kampuni moja inayofanya kazi hii yenyewe na imetajwa katika vyombo kama Wired. Ni huduma ya jumla ya urejeshaji wa sarafu za kripto, si kifaa mahususi cha Zcash, na hutoza ada kwa kazi hiyo. ZecHub haiidhinishi kampuni yoyote ya urejeshaji. Ukichagua njia hii, thibitisha mwenyewe kikoa rasmi na uchukulie mtu yeyote anayekutumia ujumbe kwanza kuwa tapeli.

Ikiwa bado una maneno au ufunguo wa kutumia pesa unaofanya kazi, anza na njia ya urejeshaji unayoiendesha mwenyewe, kama vile Zkool au Argos kwenye kompyuta yako.

## YWallet haitunzwa tena

YWallet ilikuwa kifaa cha urejeshaji kilichopendekezwa kwenye ukurasa huu kwa muda mrefu, na miongozo mingi ya zamani bado inakielekeza.

Msanidi wake sasa anasema kuwa YWallet haitumii tena Zcash tangu sasisho la Ironwood na anawaelekeza watumiaji wa Zcash kutumia **Zkool**, mrithi anayetunzwa. Hifadhi taarifa za zamani za maneno/funguo za YWallet, lakini usianze uhamishaji mpya wa Zcash katika YWallet.

Ikiwa tayari una taarifa za urejeshaji za Zcash kutoka YWallet, zirejeshe kwenye Zkool kwa kutumia njia ya maneno/ufunguo inayotumika iliyo hapo juu.

## Kurasa zinazohusiana

- [Pochi](/using-zcash/wallets) - pochi zinazodumishwa na utayari wake wa Ironwood, ikiwemo Argos
- [Ironwood](/zcash-tech/ironwood) - mabadiliko yaliyofanywa na uboreshaji na sababu ya kuhamisha fedha
- [Jumbe](/using-zcash/memos) - jinsi jumbe zilizosimbwa fiche zinavyofanya kazi
- [Viewing Keys](/zcash-tech/viewing-keys) - ufikiaji wa kusoma pekee bila uwezo wa kutumia pesa
- [Node za lightwallet](/zcash-tech/lightwallet-nodes) - ncha za mwisho za umma ambazo lightwalletd inaweza kutumia Argos
- [Argos mwongozo wa mtumiaji](https://argos.sovright.com/guide.html) - maelekezo rasmi kutoka Sovright
- [Naomi Brockwell kuhusu zana za kurejesha pochi](https://x.com/naomibrockwell/status/2079146521405333526) - maelekezo ya Argos na dokezo kuhusu huduma za kitaalamu za kurejesha pochi
