<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zcash Kusawazisha Pochi

> Kusawazisha ni jinsi pochi hupata fedha zake za faragha. Huchukua muda kwa sababu Zcash haiwezi kuacha seva itafute, kwa hiyo kila pochi lazima ifanye baadhi ya kazi hiyo yenyewe.

## Kwa kifupi

- Seva haiwezi kutafuta salio la faragha kama inavyoweza kufanya kwa Bitcoin, kwa sababu miamala ya faragha huficha maelezo yake.
- Pochi nyepesi hupakua blocks fupi na fupi kutoka kwa seva kama vile lightwalletd na kusimbua data husika ndani ya kifaa kwa kutumia funguo zake.
- Kusimbua na kuchakata blocks hizo huchukua muda, kwa hiyo pochi hutumia mbinu za kasi zaidi ili uweze kutumia fedha mapema.
- Nyingi ya mbinu hizi hubadilisha matumizi ya kumbukumbu au nguvu ya uchakataji ya ziada ili kupata kasi.

## Kwa nini kusawazisha ni kugumu

Zcash hutumia uthibitisho wa maarifa sifuri kuficha maelezo ya miamala dhidi ya watu wa nje. Fikiria mnyororo kama chumba kikubwa cha posta kilichojaa masanduku yaliyofungwa. Kwa sarafu ya uwazi, karani anaweza kusoma lebo na kukuambia ni masanduku gani ni yako. Kwa Zcash, lebo zimefichwa, kwa hiyo pochi yako hulazimika kuchukua funguo zake na kujaribu masanduku yenyewe kwa utulivu.

Pochi nyepesi haihifadhi blockchain nzima. Huitegemea seva, lakini seva haiwezi kuona maelezo ya miamala, kwa hiyo haiwezi kujibu “salio langu ni kiasi gani?”. Zcash hushughulikia hili kwa kugawanya kazi:

1. **Blocks fupi na fupi.** Seva kama vile lightwalletd huchukua data kutoka kwa full node na kubakiza tu kile ambacho pochi inahitaji ili kutambua miamala yake. Blocks hizi fupi na fupi ni ndogo zaidi kuliko blocks kamili.
2. **Usimbuaji wa ndani ya kifaa.** Pochi hupakua blocks fupi na fupi na kujaribu kusimbua kila towe la faragha kwa kutumia funguo zake. Yale yanayosimbuka ndiyo malipo yake. Huu ni usimbuaji wa majaribio.
3. **Utunzaji wa kumbukumbu wa ndani ya kifaa.** Ili kutumia dokezo, pochi pia huhifadhi shahidi, thibitisho kwamba dokezo limo kwenye mti wa commitment. Kusasisha mashahidi ni sehemu ya kazi ya kusawazisha.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Mti wa Merkle: miamala minane inahashiwa kila mmoja kivyake, kisha kwa jozi, hadi kufikia hash moja ya mzizi" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Hata blocks fupi na fupi huchukua muda kuchakata, hasa zinapokuwa na miamala mingi. Kila mbinu iliyo hapa chini ni njia tofauti ya kupunguza muda huo wa kusubiri. Tazama [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) kwa upande wa seva.

## Muhtasari wa mbinu

| Mbinu | Wazo kuu | Inapotumika | Hali |
|---|---|---|---|
| Uchanganuzi usiofuata mpangilio wa mstari na matumizi ya fedha kabla ya kusawazisha | Changanua kwanza sehemu zinazowezekana zaidi kuwa na madokezo yanayoweza kutumika | Zcash Android SDK (kipengele kisicho thabiti), Zingo[Pepper Sync](/zcash-tech/pepper-sync) | Pepper Sync imechapishwa; kipengele cha SDK kilikuwa bado kinatengenezwa kulingana na README yake |
| Slipstream | Upakuaji sambamba wa blocks, mti mwepesi wa commitment na uhifadhi unaoandikwa baadaye | Imechapishwa na Znewco, kampuni iliyo nyuma ya Zodl (AGPL-3.0) | Imechapishwa; matokeo ya ulinganishaji yametolewa na mradi wenyewe |
| Warp Sync | Usimbuaji wa majaribio uliotekelezwa upya, masasisho ya mashahidi yenye gharama ndogo na kichujio cha barua taka upande wa seva | Ywallet, na Zkool (“Warp Sync 2”) | Ywallet haitunzwa tena; madai ya Zkool ni ya mradi wenyewe |
| Blaze Sync | Changanua nyuma kutoka block ya hivi karibuni na endesha hatua za kusawazisha sambamba | Zecwallet | Ya kihistoria: mtunzaji wake aliacha kazi mwaka wa 2022 |
| DAGSync | Fuata mnyororo wa matumizi ya fedha kutoka kwa madokezo yanayojulikana kuelekea madokezo ya sasa ambayo hayajatumika | Pendekezo la Jack Grigg (str4d), Julai 2022 | Pendekezo; haijathibitishwa kuwa imetolewa |
| Urejeshaji fiche | Pata data yako tu huku ukificha ulichoomba | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Utafiti |

## Matumizi ya fedha kabla ya kusawazisha na uchanganuzi usiofuata mpangilio wa mstari

Matumizi ya fedha kabla ya kusawazisha hukuwezesha kutumia fedha punde tu baada ya kufungua pochi, bila kusubiri usawazishaji kamili. Hufanya hivyo kwa kuchanganua blocks kwa mpangilio usiofuata mstari. Badala ya kuchakata mnyororo kutoka ya zamani hadi mpya, pochi huchanganua sehemu kadhaa, kwa kawaida ikitafuta miamala ya hivi karibuni huku blocks za zamani zikiendelea kupakuliwa. Ikipata dokezo la hivi karibuni ambalo halijatumika, dokezo hilo linaweza kutumika mara moja. Gharama yake ni matumizi ya kumbukumbu na nguvu ya uchakataji ya ziada.

README ya Zcash Android SDK inaorodhesha algoriti ya “Spend-before-Sync” kwenye vipengele vyake visivyo thabiti, inasema kichakataji chake cha compact block hushughulikia blocks kutoka kwa seva ya lightwalletd kwa mpangilio usiofuata mstari, na inasema kipengele hicho bado kinatengenezwa. README hiyo hiyo ina notisi ya kusitishwa kwa usaidizi inayotaja toleo la 4.0.0 kama toleo la mwisho la SDK, kwa hiyo angalia pochi yako inatumia SDK ipi.

Zingo[Pepper Sync](/zcash-tech/pepper-sync) ni utekelezaji wa wazo hili ambao umechapishwa. Kifurushi chake huipa sehemu za blocks kipaumbele na huchanganua yenye kipaumbele cha juu zaidi kwanza; kinaweza pia kusitishwa na kuendelezwa tena.

## Slipstream

Slipstream ni injini ya kusawazisha ya chanzo huria ya pochi nyepesi za Zcash, iliyoandikwa kwa Rust na kutunzwa na Znewco, Inc. (Zcash Open Development Lab) chini ya shirika la zodl-inc kwenye GitHub. Hushughulikia upangaji wa kazi, huku kriptografia na mantiki ya pochi vikibaki kwenye vifurushi vya librustzcash ambavyo havijabadilishwa: upakuaji sambamba wa blocks, mti mwepesi wa commitment, uhifadhi unaoandikwa baadaye, ufuatiliaji wa ncha ya sasa na sera ya usafirishaji ya Tor. README yake inasema hutengeneza hifadhidata ileile ya pochi kama njia rejea.

README ina matokeo ya ulinganishaji kutoka kwa pochi moja kwenye vifaa vinne. Kwenye MacBook Pro yenye chipu ya M4, inaripoti usawazishaji wa takribani sekunde 20 ikilinganishwa na dakika 22 na sekunde 30 kwa SDK rejea; kwenye iPad ya 2016, inaripoti dakika 4 na sekunde 43 ikilinganishwa na saa 1 na dakika 4. Haya ni vipimo vya mradi wenyewe, si majaribio huru, na hutegemea pochi na kifaa. Mradi umepewa leseni ya AGPL-3.0-only, na leseni za kibiashara zinapatikana.

Kando na hayo, jarida la habari la ZecHub la Juni 25, 2026 liliripoti kuwa Zodl 3.6.0 husawazisha pochi mpya kuanzia ncha ya sasa ya mnyororo na kuruka uchanganuzi usiohitajika.

## Warp Sync

Warp ni injini ya kusawazisha iliyoundwa na Hanh, msanidi programu wa Ywallet, na ilitangazwa kuwa ya ufikiaji wa mapema kwenye Jukwaa la Jumuiya la Zcash mnamo Septemba 6, 2024 ili kuchukua nafasi ya injini ya Ywallet. Kulingana na machapisho hayo, ilitekeleza upya usimbuaji wa majaribio, huacha kutuma na kuhashi commitments za madokezo ya barua taka kwa lengo la kusasisha mashahidi tu, na hutumia kichujio cha barua taka upande wa seva kinachotupa miamala yenye matokeo zaidi ya 32. Pia hugawa sehemu nzito za blocks katika sehemu ndogo zaidi.

Katika jaribio la mwandishi mwenyewe, ilisawazisha pochi kuanzia uanzishaji wa Sapling kwa takribani dakika 5 kwenye Mac Air M1 yenye seva ya ndani, ikilinganishwa na saa 1 na dakika 26 bila kichujio cha barua taka. Mtumiaji wa jukwaa aliripoti takribani dakika 8 kwenye Intel i7 yenye seva ya mbali. Kichujio pia kilitupa kimakosa miamala 7 katika jaribio hilo, jambo linaloonyesha gharama ya kuchuja. Takwimu hizi ni za msanidi programu na mtumiaji, si matokeo ya ulinganishaji huru. Tazama [mazungumzo ya jukwaani](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) na [Warp Sync](https://ywallet.app/warp/).

> Ywallet haitunzwa tena na haitasasishwa kwa ajili ya Ironwood, kwa hiyo si pochi ya kusakinisha leo. Mrithi wake ni Zkool, inayojieleza kuwa mrithi wa Ywallet na kusema kuwa husawazisha kwa “Warp Sync 2”. Dai hilo la kasi limetolewa na wasanidi wenyewe.

## Blaze Sync

Iliyoundwa na timu ya Zecwallet, Blaze Sync ilichanganua blockchain kurudi nyuma, kuanzia block ya hivi karibuni. Hili huiwezesha pochi kupata madokezo yaliyotumika kabla ya yale yaliyopokelewa na kufanya madokezo ambayo hayajatumika yapatikane bila kusubiri usawazishaji kamili. Pia ilitenganisha hatua za kusawazisha (kupakua blocks, usimbuaji wa majaribio na kusasisha mashahidi) na kuziendesha sambamba; hilo lilihitaji kumbukumbu na CPU zaidi ili kupata kasi. Hii ni ya kihistoria: Mei 2022, mtunzaji wa Zecwallet alitangaza kuwa alikuwa anaacha kazi na kusema pochi hiyo ingesitishwa katika miezi sita iliyofuata ikiwa timu mpya haingepatikana ([mazungumzo ya jukwaani](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Fork ya jumuiya ilionekana chini ya shirika la zingolabs mnamo Juni 2022.

## DAGSync

DAGSync ni algoriti ya kusawazisha pochi iliyopendekezwa na Jack Grigg (str4d) mnamo Julai 20, 2022. Miamala ya pochi huunda grafu isiyo na mizunguko yenye mwelekeo (DAG): fedha hutiririka kutoka kwenye miamala chanzo, kupitia matumizi ya fedha, hadi kwenye madokezo ambayo hayajatumika. Badala ya kuchanganua mnyororo kwa kufuata mstari, DAGSync hufuata mnyororo huo wa matumizi ya fedha kutoka kwenye madokezo yanayojulikana kuelekea madokezo ya sasa ambayo hayajatumika ya pochi, kwa kutumia usimbuaji lengwa. Lengo ni kutoa mapema kiwango cha chini cha salio kinachoweza kutumika na kukamilisha salio lote baadaye. Wakati ilipochapishwa, chapisho lilisema timu kuu ya ECC ilikuwa ikifanya kazi ya kuitekeleza kwenye vifurushi vya Zcash Rust. Chapisho halisemi ikiwa imetolewa, na ukurasa huu haukuweza kuthibitisha hilo. Tazama [chapisho la awali](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Grafu isiyo na mizunguko yenye mwelekeo yenye node tano, a hadi e, ambamo mishale huelekea mbele tu na hairudi kamwe kwenye node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Je, blocks za sekunde 25 hupunguza kasi ya kusawazisha?

NU7 ilipunguza muda lengwa wa block kutoka sekunde 75 hadi sekunde 25, kwa hiyo pochi huona blocks mara tatu zaidi. Ulinganishaji wa jumuiya uliochapishwa kuhusu pendekezo la sekunde 25 ulipima muda wa uchanganuzi kwenye Swift SDK ya Zodl (v0.18.1-beta) katika kiigaji cha iPhone 17, kwa kutumia lightwalletd ya majaribio yenye miamala halisi ya mainnet. Kwa idadi ileile ya vitendo vya Orchard, kuongeza idadi ya blocks mara tatu kuliongeza takribani milisekunde 18 (takribani 2%) kwenye muda wa uchanganuzi, na mwandishi alihitimisha kuwa gharama ya uchanganuzi hufuata idadi ya vitendo badala ya idadi ya blocks. Mwandishi alishirikiana kuandika pendekezo, alijaribu kwenye kiigaji badala ya kifaa halisi, na hakupima muda wa upakuaji, kwa hiyo ichukulie kama matokeo yenye upeo mdogo ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Zaidi ya uchanganuzi wa haraka

Uchanganuzi wa haraka bado unamaanisha kuwa pochi hugusa data nyingi. Mikondo miwili ya kazi inajaribu kuepuka hilo.

- **Urejeshaji fiche.** Zcash Foundation imefanya utafiti kuhusu [Urejeshaji Fiche wa Ujumbe (OMR)](https://zfnd.org/oblivious-message-retrieval/) ili kuona kama unaweza kutatua matatizo ya hivi karibuni ya utendaji yanayowaathiri watumiaji wa pochi. [Urejeshaji wa taarifa za faragha](/zcash-tech/private-information-retrieval) huwezesha pochi kupata kipengee bila seva kujua ni kipi.
- **Kuhamisha maelezo ya malipo nje ya mnyororo.** [Mradi wa Tachyon](/zcash-tech/project-tachyon) ni pendekezo la kuacha kutumia blockchain kuwasilisha siri za malipo, ili pochi zisihitaji tena usimbuaji wa majaribio. Bado haujaanza kutumika.

Chapisho la Zcash Security kuhusu [ujumbe binafsi unaoweza kupanuliwa](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) linaeleza tatizo hilohilo. Baadhi ya pochi pia hupakua data yote ya jumbe isipokuwa ile inayohusiana na anwani fulani, jambo linaloboresha faragha kwa gharama ya kutumia rasilimali za ziada.

## Makosa ya kawaida

- **Kudhani seva inajua salio lako.** Inatoa tu blocks fupi na fupi. Pochi yako huzisimbua na kuzitafsiri ndani ya kifaa kwa kutumia funguo zako mwenyewe.
- **Kusimamisha usawazishaji mapema mno.** Baadhi ya mbinu hufanya fedha za hivi karibuni zinazoweza kutumika zipatikane kabla usawazishaji haujakamilika, lakini historia ya zamani na madokezo huenda bado yakawa yanachakatwa.
- **Kulinganisha usawazishaji wa Zcash na usawazishaji wa mnyororo wa uwazi.** Njia ya polepole inaweza kuwa gharama ya kuhifadhi faragha. Pochi hufanya kazi ambayo seva ya sarafu ya umma ingefanya kwa kusoma akaunti yako waziwazi.

## Maswali ya kawaida

<FaqItem q="Kwa nini pochi yangu huchukua muda mrefu kusawazisha?">

Pochi hulazimika kujaribu kusimbua matokeo ya faragha yenyewe, na juhudi hiyo hutegemea ukubwa wa mnyororo, si idadi ya malipo uliyopokea. Pochi ambayo haijafunguliwa kwa muda huwa na data nyingi zaidi ya kufidia.

</FaqItem>

<FaqItem q="Je, seva hujifunza salio langu ninaposawazisha?">

Hapana. Seva hutuma blocks fupi na fupi na haiwezi kuona ni matokeo yapi yanayosimbuka kwako. Maelezo kuhusu kile ambacho seva ya pochi nyepesi bado inaweza kuona yamefafanuliwa kwenye ukurasa wa [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Je, ninaweza kutumia fedha kabla usawazishaji haujakamilika?">

Ndiyo, katika pochi zinazochanganua bila kufuata mpangilio wa mstari, kwa madokezo ambayo pochi imekwishapata. Historia ya zamani huenda bado inapakiwa.

</FaqItem>

<FaqItem q="Je, usawazishaji utakuwa wa haraka zaidi?">

Timu kadhaa zinafanya kazi juu ya hili, na baadhi huchapisha matokeo ya ulinganishaji, lakini takwimu hizo ni za miradi yenyewe. Mbinu zinazoepuka kabisa kuchanganua, kama vile urejeshaji fiche na Tachyon, ni utafiti au mapendekezo na bado hazijaanza kutumika.

</FaqItem>

## Kurasa zinazohusiana

- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - miundombinu ya lightwalletd ambayo pochi nyepesi hutegemea
- [Funguo za kutazama](/zcash-tech/viewing-keys) - funguo ambazo pochi hutumia kutambua na kusimbua madokezo yake yenyewe
- [Pepper Sync](/zcash-tech/pepper-sync) - injini ya kusawazisha ya Zingo, yenye uchanganuzi usiofuata mpangilio wa mstari
- [Urejeshaji wa Taarifa za Faragha](/zcash-tech/private-information-retrieval) - kupata data bila kufichua ulichoomba
- [Mradi wa Tachyon](/zcash-tech/project-tachyon) - pendekezo la kuondoa usimbuaji wa majaribio
- [Urefu wa Mwanzo wa Pochi](/using-zcash/wallet-birthday-height) - block ambayo pochi huanza kuchanganua unapoirejesha
- [FROST](/zcash-tech/frost) - mamlaka ya kutia sahihi yaliyosambazwa kwa ZEC ya faragha

## Nyenzo

- [Slipstream kwenye GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: Pochi Zcash zinazotambua grafu](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Urejeshaji Fiche wa Ujumbe](https://zfnd.org/oblivious-message-retrieval/)
- [Pesa za faragha zinazoweza kupanuliwa zinahitaji ujumbe binafsi unaoweza kupanuliwa](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
