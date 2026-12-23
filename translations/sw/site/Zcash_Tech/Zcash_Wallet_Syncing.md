<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zcash Usawazishaji wa pochi

> Usawazishaji ni jinsi pochi inavyopata fedha zake za faragha. Huchukua muda mrefu kwa sababu Zcash haiwezi kuruhusu seva itafute, kwa hiyo kila pochi hulazimika kufanya sehemu ya kazi yenyewe.

## Kwa kifupi

- Seva haiwezi kuangalia salio la faragha kama inavyoweza kwa Bitcoin, kwa sababu miamala ya faragha huficha maelezo yake.
- Pochi nyepesi hupakua block fupi kutoka kwenye seva kama lightwalletd na kusimbua data husika ndani ya kifaa kwa kutumia funguo zake.
- Kusimbua na kuchakata block hizo huchukua muda, kwa hiyo pochi hutumia mikakati ya kuharakisha matumizi ya fedha.
- Mikakati hii mingi hubadilisha matumizi ya kumbukumbu au nguvu ya uchakataji kwa kasi zaidi.

## Kwa nini usawazishaji ni mgumu

Zcash hutumia uthibitisho wa maarifa sifuri (zero-knowledge proofs) kuficha maelezo ya miamala dhidi ya watu wa nje. Fikiria mnyororo kama chumba kikubwa cha barua chenye masanduku yaliyofungwa. Kwa sarafu ya uwazi, karani anaweza kusoma lebo na kukuambia ni masanduku yapi ni yako. Kwa Zcash, lebo zimefichwa, kwa hiyo pochi yako hulazimika kuchukua funguo zake na kujaribu masanduku yenyewe kimyakimya.

Pochi nyepesi haihifadhi blockchain nzima. Hutegemea seva, lakini seva haiwezi kuona maelezo ya muamala, kwa hiyo haiwezi kujibu “salio langu ni kiasi gani?”. Zcash hutatua hili kwa kugawa kazi:

1. **Block fupi.** Seva kama lightwalletd huchukua data kutoka kwa full node na kuhifadhi tu kile ambacho pochi inahitaji ili kutambua miamala yake. Block hizi fupi ni ndogo zaidi kuliko block nzima.
2. **Usimbuaji wa ndani ya kifaa.** Pochi hupakua block fupi na kujaribu kusimbua kila tokeo la faragha kwa funguo zake. Yale yanayosimbuka ndiyo malipo yake. Huu ni usimbuaji wa majaribio.
3. **Utunzaji wa kumbukumbu wa ndani ya kifaa.** Ili kutumia dokezo, pochi pia huhifadhi shahidi, yaani thibitisho kwamba dokezo limo kwenye mti wa commitment. Kusasisha mashahidi ni sehemu ya kazi ya usawazishaji.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Mti wa Merkle: miamala minane inahashishwa kila moja kivyake, kisha kwa jozi, hadi kufikia hash moja ya mzizi" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Hata block fupi huchukua muda kuchakata, hasa block zinapokuwa na miamala mingi. Kila mbinu iliyo hapa chini ni njia tofauti ya kupunguza muda huo wa kusubiri. Tazama [Nodi za Lightwallet](/zcash-tech/lightwallet-nodes) kwa upande wa seva.

## Muhtasari wa mbinu

| Mbinu | Wazo kuu | Inapotumika | Hali |
|---|---|---|---|
| Uchanganuzi usio wa mstari na matumizi ya fedha kabla ya usawazishaji | Changanua kwanza sehemu zinazowezekana zaidi kuwa na madokezo yanayoweza kutumika | Zcash Android SDK (kipengele kisicho thabiti), Zingo ya [Pepper Sync](/zcash-tech/pepper-sync) | Pepper Sync imechapishwa; kipengele cha SDK kilikuwa bado kinatengenezwa kulingana na README yake |
| Slipstream | Upakuaji wa block kwa wakati mmoja, mti wa commitment usiojaa na uhifadhi unaocheleweshwa | Imechapishwa na Znewco, kampuni inayosimamia Zodl (AGPL-3.0) | Imechapishwa; vipimo vya utendaji vimeripotiwa na mradi wenyewe |
| Warp Sync | Usimbuaji wa majaribio uliotekelezwa upya, masasisho nafuu zaidi ya mashahidi na kichujio cha barua taka upande wa seva | Ywallet, na Zkool (“Warp Sync 2”) | Ywallet haitunzwii tena; madai ya Zkool ni ya mradi wenyewe |
| Blaze Sync | Changanua kurudi nyuma kutoka block ya karibuni zaidi na endesha hatua za usawazishaji kwa wakati mmoja | Zecwallet | Ya kihistoria: mtunzaji wake aliacha kazi hiyo mwaka 2022 |
| DAGSync | Fuata mnyororo wa matumizi ya fedha kutoka kwenye madokezo yanayojulikana hadi madokezo ya sasa ambayo hayajatumiwa | Pendekezo la Jack Grigg (str4d), Julai 2022 | Pendekezo; haijathibitishwa kuwa imetolewa |
| Upataji fiche | Pakua data yako pekee huku ukificha ulichoomba | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Utafiti |

## Matumizi ya fedha kabla ya usawazishaji na uchanganuzi usio wa mstari

Matumizi ya fedha kabla ya usawazishaji hukuruhusu kutumia fedha muda mfupi baada ya kufungua pochi, bila kusubiri usawazishaji kamili. Hufanya hivyo kwa kuchanganua block kwa mpangilio usio wa mstari. Badala ya kuchakata mnyororo kuanzia ya zamani hadi ya karibuni, pochi huchanganua sehemu kadhaa, kwa kawaida ikitafuta miamala ya hivi karibuni huku block za zamani zikiendelea kupakuliwa. Ikipata dokezo la hivi karibuni ambalo halijatumiwa, dokezo hilo linaweza kutumika mara moja. Gharama yake ni matumizi zaidi kidogo ya kumbukumbu na nguvu ya uchakataji.

README ya Zcash Android SDK inaorodhesha algoriti ya “Spend-before-Sync” miongoni mwa vipengele vyake visivyo thabiti, inasema kichakataji chake cha block fupi hushughulikia block kutoka kwenye seva ya lightwalletd kwa mpangilio usio wa mstari, na inasema kipengele hicho bado kinatengenezwa. README hiyo hiyo ina notisi ya mwisho wa usaidizi inayotaja toleo la 4.0.0 kuwa toleo la mwisho la SDK, kwa hiyo hakikisha ni SDK ipi ambayo pochi yako inatumia.

Zingo ya [Pepper Sync](/zcash-tech/pepper-sync) ni utekelezaji uliochapishwa wa wazo hili. Kifurushi chake huipa sehemu za block kipaumbele na kuchanganua sehemu yenye kipaumbele cha juu zaidi kwanza, na kinaweza kusitishwa kisha kuendelezwa tena.

## Slipstream

Slipstream ni injini huria ya usawazishaji ya pochi nyepesi za Zcash, iliyoandikwa kwa Rust na kutunzwa na Znewco, Inc. (Zcash Open Development Lab) chini ya shirika la zodl-inc kwenye GitHub. Huacha shughuli za usimbaji fiche na mantiki ya pochi kwenye vifurushi vya librustzcash ambavyo havijabadilishwa, na hushughulikia uratibu: upakuaji wa block kwa wakati mmoja, mti wa commitment usiojaa, uhifadhi unaocheleweshwa, ufuatiliaji wa block ya mwisho na sera ya usafirishaji ya Tor. README yake inasema hutoa hifadhidata ileile ya pochi kama njia rejea.

README ina vipimo vya utendaji kutoka kwenye pochi moja kwenye vifaa vinne. Kwenye MacBook Pro yenye chipu ya M4, inaripoti usawazishaji wa takriban sekunde 20 ikilinganishwa na dakika 22 na sekunde 30 kwa SDK rejea, na kwenye iPad ya 2016 dakika 4 na sekunde 43 ikilinganishwa na saa 1. Haya ni matokeo ya vipimo vya mradi wenyewe, si majaribio huru, na hutegemea pochi na kifaa. Mradi una leseni ya AGPL-3.0-only, huku leseni za kibiashara zikipatikana.

Kando na hayo, jarida la habari la ZecHub la Juni 25, 2026 liliripoti kuwa Zodl 3.6.0 husawazisha pochi mpya kutoka kwenye ncha ya sasa ya mnyororo na kuruka uchanganuzi usiohitajika.

## Warp Sync

Warp ni injini ya usawazishaji ya Hanh, msanidi wa Ywallet, iliyotangazwa kuwa ya ufikiaji wa mapema kwenye Jukwaa la Jumuiya la Zcash mnamo Septemba 6, 2024 ili kuchukua nafasi ya injini ya Ywallet. Kulingana na machapisho hayo, ilitekeleza upya usimbuaji wa majaribio, ikaacha kutuma na kuhashi commitment za madokezo ya barua taka kwa madhumuni ya kusasisha mashahidi tu, na ikatumia kichujio cha barua taka upande wa seva kinachotupa miamala yenye zaidi ya matokeo 32. Pia hugawa sehemu nzito za block kuwa sehemu ndogo zaidi.

Katika jaribio la mwandishi mwenyewe, ilisawazisha pochi kutoka kwenye uanzishaji wa Sapling kwa takriban dakika 5 kwenye Mac Air M1 yenye seva ya ndani, ikilinganishwa na saa 1 na dakika 26 bila kichujio cha barua taka. Mtumiaji wa jukwaa aliripoti takriban dakika 8 kwenye Intel i7 yenye seva ya mbali. Kichujio pia kilitupa kimakosa miamala 7 katika jaribio hilo, jambo linaloonyesha gharama ya kuchuja. Takwimu hizi zimetolewa na msanidi na mtumiaji, si vipimo huru. Tazama [mjadala wa jukwaa](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) na [Warp Sync](https://ywallet.app/warp/).

> Ywallet haitunzwii tena na haitasasishwa kwa ajili ya Ironwood, kwa hiyo si pochi ya kusakinisha leo. Mrithi wake ni Zkool, inayojieleza kuwa mrithi wa Ywallet na kusema husawazisha kwa kutumia “Warp Sync 2”. Dai hilo la kasi limetolewa na wasanidi wenyewe.

## Blaze Sync

Iliyoundwa na timu ya Zecwallet, Blaze Sync ilichanganua blockchain kurudi nyuma, kuanzia block ya karibuni zaidi. Hii huwezesha pochi kupata madokezo yaliyotumiwa kabla ya yaliyopokelewa na kufanya madokezo ambayo hayajatumiwa yapatikane bila kusubiri usawazishaji kamili. Pia ilitenganisha hatua za usawazishaji (kupakua block, usimbuaji wa majaribio na kusasisha mashahidi) na kuziendesha kwa wakati mmoja, jambo lililotumia kumbukumbu na CPU zaidi kwa ajili ya kasi. Hili ni la kihistoria: Mei 2022, mtunzaji wa Zecwallet alitangaza kuwa anaacha kazi hiyo na kusema pochi hiyo ingekomeshwa katika kipindi cha miezi sita iliyofuata isipokuwa timu mpya iundwe ([mjadala wa jukwaa](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Fork ya jumuiya ilionekana chini ya shirika la zingolabs mnamo Juni 2022.

## DAGSync

DAGSync ni algoriti ya usawazishaji wa pochi iliyopendekezwa na Jack Grigg (str4d) mnamo Julai 20, 2022. Miamala ya pochi huunda grafu iliyoelekezwa isiyo na mizunguko (DAG): fedha hutiririka kutoka kwenye miamala chanzo kupitia matumizi hadi madokezo ambayo hayajatumiwa. Badala ya kuchanganua mnyororo kwa mstari, DAGSync hufuata mnyororo huo wa matumizi ya fedha kutoka kwenye madokezo yanayojulikana hadi madokezo ya sasa ambayo hayajatumiwa na pochi, kwa kutumia usimbuaji lengwa. Lengo ni kutoa kiwango cha chini cha salio kinachoweza kutumika mapema, kisha kukamilisha salio lote baadaye. Wakati chapisho lilipochapishwa, lilisema timu kuu ya ECC ilikuwa ikifanya kazi ya kuitekeleza katika vifurushi vya Zcash Rust. Chapisho halisemi kama imetolewa, na ukurasa huu haukuweza kuthibitisha hilo. Tazama [chapisho la awali](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Grafu iliyoelekezwa isiyo na mizunguko yenye node tano, a hadi e, ambapo mishale huelekea mbele tu na hairudi kamwe kwenye node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Je, block za sekunde 25 hupunguza kasi ya usawazishaji?

NU7 ilipunguza muda lengwa wa block kutoka sekunde 75 hadi 25, kwa hiyo pochi huona block mara tatu zaidi. Kipimo cha jumuiya kilichochapishwa kuhusu pendekezo la sekunde 25 kilipima muda wa uchanganuzi kwa kutumia Swift SDK ya Zodl (v0.18.1-beta) katika kiigaji cha iPhone 17, kwa kutumia lightwalletd ya majaribio yenye miamala halisi ya mainnet. Kwa idadi ileile ya vitendo vya Orchard, kuongeza idadi ya block mara tatu kuliongeza takriban milisekunde 18 (takriban 2%) kwenye muda wa uchanganuzi, na mwandishi alihitimisha kuwa gharama ya uchanganuzi hufuata idadi ya vitendo badala ya idadi ya block. Mwandishi aliandika pendekezo hilo pamoja na wengine, alijaribu kwenye kiigaji badala ya kifaa halisi, na hakupima muda wa upakuaji, kwa hiyo chukulia hili kuwa matokeo yenye mipaka ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Zaidi ya uchanganuzi wa haraka

Uchanganuzi wa haraka bado unamaanisha kuwa pochi hugusa data nyingi. Kuna mikondo miwili ya kazi inayojaribu kuepuka hilo.

- **Upataji fiche.** Zcash Foundation imechunguza [Upataji Fiche wa Ujumbe (OMR)](https://zfnd.org/oblivious-message-retrieval/) ili kuona kama unaweza kutatua matatizo ya hivi karibuni ya utendaji yanayowaathiri watumiaji wa pochi. [Urejeshaji fiche wa taarifa](/zcash-tech/private-information-retrieval) huruhusu pochi kuchukua kipengee bila seva kujua ni kipi.
- **Kuhamisha maelezo ya malipo nje ya mnyororo.** [Mradi wa Tachyon](/zcash-tech/project-tachyon) ni pendekezo la kuacha kutumia blockchain kuwasilisha siri za malipo, ili pochi zisiwe na haja ya kufanya usimbuaji wa majaribio kabisa. Bado haujaanza kutumika.

Chapisho la Usalama la Zcash kuhusu [ujumbe fiche unaoweza kupanuka](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) linaeleza tatizo hilohilo. Baadhi ya pochi pia hupakua data yote ya ujumbe isipokuwa ile inayohusiana na anwani fulani, jambo linaloboresha faragha kwa gharama ya rasilimali za ziada.

## Makosa ya kawaida

- **Kudhani seva inajua salio lako.** Huwasilisha block fupi pekee. Pochi yako huzisimbua na kuzitafsiri ndani ya kifaa kwa kutumia funguo zako mwenyewe.
- **Kusimamisha usawazishaji mapema mno.** Baadhi ya mbinu hufanya fedha za hivi karibuni zinazoweza kutumika zipatikane kabla ya usawazishaji kukamilika, lakini historia ya zamani na madokezo huenda bado yanachakatwa.
- **Kulinganisha usawazishaji wa Zcash na usawazishaji wa mnyororo wa uwazi.** Njia ya polepole zaidi inaweza kuwa gharama ya kuhifadhi faragha. Pochi hufanya kazi ambayo seva ya sarafu ya umma ingefanya kwa kusoma akaunti yako waziwazi.

## Maswali ya kawaida

<FaqItem q="Kwa nini pochi yangu huchukua muda mrefu kusawazisha?">

Pochi hulazimika kujaribu kusimbua matokeo ya faragha yenyewe, na kazi hiyo hutegemea ukubwa wa mnyororo, si idadi ya malipo uliyopokea. Pochi ambayo imekuwa imefungwa kwa muda ina mengi zaidi ya kusawazisha.

</FaqItem>

<FaqItem q="Je, seva hujifunza salio langu ninaposawazisha?">

Hapana. Seva hutuma block fupi na haioni ni matokeo yapi yanasimbuka kwa ajili yako. Maelezo ya kile ambacho seva ya pochi nyepesi inaweza bado kuona yameelezwa kwenye ukurasa wa [Nodi za Lightwallet](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Je, ninaweza kutumia fedha kabla ya usawazishaji kukamilika?">

Ndiyo, kwenye pochi zinazochanganua kwa mpangilio usio wa mstari, kwa madokezo ambayo pochi tayari imeyapata. Historia ya zamani huenda bado inapakuliwa.

</FaqItem>

<FaqItem q="Je, usawazishaji utakuwa wa haraka zaidi?">

Timu kadhaa zinafanyia kazi hilo, na baadhi huchapisha vipimo vya utendaji, lakini takwimu hizo ni za miradi yenyewe. Mbinu zinazoepuka uchanganuzi kabisa, kama vile upataji fiche na Tachyon, ni utafiti au mapendekezo na bado hazijaanza kutumika.

</FaqItem>

## Kurasa zinazohusiana

- [Nodi za Lightwallet](/zcash-tech/lightwallet-nodes) - miundombinu ya lightwalletd ambayo pochi nyepesi hutegemea
- [Funguo za kutazama](/zcash-tech/viewing-keys) - funguo ambazo pochi hutumia kugundua na kusimbua madokezo yake
- [Pepper Sync](/zcash-tech/pepper-sync) - injini ya usawazishaji ya Zingo yenye uchanganuzi usio wa mstari
- [Urejeshaji Fiche wa Taarifa](/zcash-tech/private-information-retrieval) - kupata data bila kufichua ulichoomba
- [Mradi wa Tachyon](/zcash-tech/project-tachyon) - pendekezo la kuondoa usimbuaji wa majaribio
- [FROST](/zcash-tech/frost) - mamlaka ya kusaini yaliyosambazwa kwa ZEC za faragha

## Rasilimali

- [Slipstream kuhusu GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: Pochi za Zcash zinazotambua grafu](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Upataji Fiche wa Ujumbe](https://zfnd.org/oblivious-message-retrieval/)
- [Fedha binafsi zinazoweza kupanuka zinahitaji ujumbe binafsi unaoweza kupanuka](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
