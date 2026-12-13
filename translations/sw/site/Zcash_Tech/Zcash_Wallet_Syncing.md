<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zcash Usawazishaji wa Pochi [wallet]

> Usawazishaji ni jinsi pochi inavyopata fedha zake yenyewe za faragha. Huchukua muda kwa sababu Zcash haiwezi kuruhusu seva ifanye utafutaji, kwa hiyo kila pochi hulazimika kufanya baadhi ya kazi yenyewe.

## Kwa kifupi

- Seva haiwezi kutafuta salio la faragha kama inavyoweza kwa Bitcoin, kwa sababu miamala ya faragha huficha maelezo yake.
- Pochi nyepesi hupakua block fupi kutoka kwa seva kama vile lightwalletd na kusimbua data husika kwenye kifaa chenyewe kwa kutumia funguo zake.
- Kusimbua na kuchakata block hizo huchukua muda, kwa hiyo pochi hutumia mikakati ya kasi zaidi ili kukuwezesha kutumia fedha mapema.
- Mikakati hii mingi hubadilishana kasi na matumizi ya kumbukumbu au uwezo wa kuchakata ulioongezeka.

## Kwa nini usawazishaji ni mgumu

Zcash hutumia mathibitisho ya maarifa sifuri kuficha maelezo ya muamala dhidi ya watu wa nje. Fikiria mnyororo kama chumba kikubwa cha barua kilichojaa masanduku yaliyofungwa. Kwa sarafu ya uwazi, karani anaweza kusoma lebo na kukuambia ni masanduku gani ni yako. Kwa Zcash, lebo zimefichwa, kwa hiyo pochi yako hulazimika kuchukua funguo zake na kujaribu masanduku hayo yenyewe kimyakimya.

Pochi nyepesi haihifadhi blockchain nzima. Hutegemea seva, lakini seva haiwezi kuona maelezo ya miamala, kwa hiyo haiwezi kujibu swali “salio langu ni kiasi gani?” Zcash hushughulikia hili kwa kugawanya kazi:

1. **Block fupi.** Seva kama vile lightwalletd huchukua data kutoka kwa full node na kuhifadhi tu kile ambacho pochi inahitaji ili kutambua miamala yake. Block hizi fupi ni ndogo zaidi kuliko block kamili.
2. **Usimbuaji wa ndani ya kifaa.** Pochi hupakua block fupi na kujaribu kusimbua kila towe la faragha kwa kutumia funguo zake. Towe zinazoweza kusimbuliwa ndizo malipo yake. Huu ni usimbuaji wa majaribio.
3. **Utunzaji wa kumbukumbu wa ndani ya kifaa.** Ili kutumia dokezo, pochi pia huhifadhi shahidi, yaani thibitisho kwamba dokezo hilo limo kwenye mti wa commitment. Kusasisha mashahidi ni sehemu ya kazi ya usawazishaji.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Mti wa Merkle: miamala minane huhashishwa kila mmoja kivyake, kisha kwa jozi, hadi kufikia hash moja ya mzizi" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Hata block fupi huchukua muda kuchakata, hasa block zinapokuwa na miamala mingi. Kila mbinu iliyo hapa chini ni njia tofauti ya kupunguza muda huo wa kusubiri. Tazama [Node za Lightwallet](/zcash-tech/lightwallet-nodes) kwa maelezo ya upande wa seva.

## Mbinu kwa muhtasari

| Mbinu | Wazo kuu | Inapotumika | Hali |
|---|---|---|---|
| Uchanganuzi usio wa mfululizo na matumizi kabla ya usawazishaji | Changanua kwanza safu ambazo zina uwezekano mkubwa wa kuwa na madokezo yanayoweza kutumika | Zcash Android SDK (kipengele kisicho thabiti), Zingo's [Pepper Usawazishaji](/zcash-tech/pepper-sync) | Pepper Usawazishaji umechapishwa; kipengele cha SDK kilikuwa bado kinatengenezwa kulingana na README yake |
| Slipstream | Upakuaji wa block kwa wakati mmoja, mti wa commitment usio mnene na uhifadhi unaocheleweshwa | Imechapishwa na Znewco, kampuni iliyo nyuma ya Zodl (AGPL-3.0) | Imechapishwa; takwimu za majaribio zimeripotiwa na watengenezaji wenyewe |
| Usawazishaji wa Warp | Usimbuaji wa majaribio uliotekelezwa upya, masasisho ya shahidi ya gharama ndogo na kichujio cha barua taka upande wa seva | Ywallet, na Zkool (“Usawazishaji wa Warp 2”) | Ywallet haitunzwa tena; madai ya Zkool ni yao wenyewe |
| Usawazishaji wa Blaze | Changanua kuanzia block mpya zaidi kwenda nyuma na endesha hatua za usawazishaji kwa wakati mmoja | Zecwallet | Ya kihistoria: mtunzaji wake aliacha kazi hiyo mwaka 2022 |
| DAGSync | Fuata mnyororo wa matumizi kutoka kwenye madokezo yanayojulikana kuelekea madokezo ambayo hayajatumika kwa sasa | Pendekezo la Jack Grigg (str4d), Julai 2022 | Pendekezo; haijathibitishwa kuwa limetolewa |
| Upatikanaji fiche | Pata data yako pekee huku ukificha ulichoomba | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Utafiti |

## Matumizi kabla ya usawazishaji na uchanganuzi usio wa mfululizo

Matumizi kabla ya usawazishaji hukuwezesha kutumia fedha muda mfupi baada ya kufungua pochi, bila kusubiri usawazishaji kamili. Hufanya hivyo kwa kuchanganua block kwa mpangilio usio wa mfululizo. Badala ya kuchakata mnyororo kuanzia ya zamani hadi mpya, pochi huchanganua safu kadhaa, kwa kawaida ikitafuta miamala ya hivi karibuni huku block za zamani zikiendelea kupakuliwa. Ikipata dokezo la hivi karibuni ambalo halijatumika, dokezo hilo linaweza kutumika mara moja. Gharama yake ni matumizi ya kumbukumbu na uwezo wa kuchakata yaliyo juu kidogo.

README ya SDK ya Zcash Android inaorodhesha algoriti ya “Matumizi kabla ya Usawazishaji” chini ya vipengele vyake visivyo thabiti, inasema kichakataji chake cha block fupi hushughulikia block kutoka kwa seva ya lightwalletd kwa mpangilio usio wa mfululizo, na inasema kipengele hicho bado kinatengenezwa. README hiyo hiyo ina taarifa ya mwisho wa usaidizi inayotaja toleo la 4.0.0 kuwa toleo la mwisho la SDK, kwa hiyo hakikisha unajua SDK ambayo pochi yako inatumia.

Zingo's [Pepper Usawazishaji](/zcash-tech/pepper-sync) ni utekelezaji uliochapishwa wa wazo hili. Crate yake huipa safu za block kipaumbele na kuchanganua zile zenye kipaumbele cha juu zaidi kwanza, na inaweza kusitishwa na kuendelezwa tena.

## Slipstream

Slipstream ni injini ya usawazishaji ya chanzo huria ya pochi nyepesi za Zcash, iliyoandikwa kwa Rust na kutunzwa na Znewco, Inc. (Zcash Open Development Lab) chini ya shirika la zodl-inc kwenye GitHub. Huacha masuala ya kriptografia na mantiki ya pochi kwa crate za librustzcash ambazo hazijabadilishwa, na hushughulikia uratibu: upakuaji wa block kwa wakati mmoja, mti wa commitment usio mnene, uhifadhi unaocheleweshwa, ufuatiliaji wa ncha ya sasa na sera ya usafirishaji ya Tor. README yake inasema hutoa hifadhidata ileile ya pochi kama njia ya marejeleo.

README ina takwimu za majaribio kutoka kwa pochi moja kwenye vifaa vinne. Kwenye MacBook Pro yenye chipu ya M4, inaripoti usawazishaji wa takribani sekunde 20 ikilinganishwa na dakika 22 na sekunde 30 kwa SDK ya marejeleo; na kwenye iPad ya 2016, dakika 4 na sekunde 43 ikilinganishwa na saa 1 na dakika 4. Haya ni vipimo vya mradi wenyewe, si majaribio huru, na hutegemea pochi na kifaa. Mradi umepewa leseni ya AGPL-3.0-only, na leseni za kibiashara zinapatikana.

Kando na hayo, jarida la habari la ZecHub la Juni 25, 2026 liliripoti kwamba Zodl 3.6.0 husawazisha pochi mpya kuanzia ncha ya sasa ya mnyororo na kuruka uchanganuzi usiohitajika.

## Usawazishaji wa Warp

Warp ni injini ya usawazishaji iliyotengenezwa na Hanh, msanidi programu wa Ywallet, na ilitangazwa kuwa katika ufikiaji wa mapema kwenye Jukwaa la Jumuiya la Zcash mnamo Septemba 6, 2024, ili kuchukua nafasi ya injini ya Ywallet. Kulingana na machapisho hayo, ilitekeleza upya usimbuaji wa majaribio, ikaacha kutuma na kuheshisha commitments za madokezo ya barua taka kwa lengo la kusasisha mashahidi tu, na ikatumia kichujio cha barua taka upande wa seva kinachotupa miamala yenye matowe zaidi ya 32. Pia hugawa safu nzito za block katika sehemu ndogo.

Katika jaribio la mwandishi mwenyewe, ilisawazisha pochi kuanzia uanzishaji wa Sapling kwa takribani dakika 5 kwenye Mac Air M1 iliyotumia seva ya ndani, ikilinganishwa na saa 1 na dakika 26 bila kichujio cha barua taka. Mtumiaji mmoja wa jukwaa aliripoti takribani dakika 8 kwenye Intel i7 iliyotumia seva ya mbali. Kichujio pia kilitupa kimakosa miamala 7 katika jaribio hilo, jambo linaloonyesha mabadilishano yanayotokana na uchujaji. Takwimu hizi zimetolewa na msanidi programu na mtumiaji, si jaribio huru la utendaji. Tazama [mjadala wa jukwaa](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) na [Usawazishaji wa Warp](https://ywallet.app/warp/).

> Ywallet haitunzwa tena na haitasasishwa kwa ajili ya Ironwood, kwa hiyo si pochi ya kusakinisha leo. Mrithi wake ni Zkool, ambayo inajieleza kuwa mrithi wa Ywallet na inasema husawazisha kwa kutumia “Usawazishaji wa Warp 2”. Madai hayo ya kasi ni ya watengenezaji wenyewe.

## Usawazishaji wa Blaze

Iliyotengenezwa na timu ya Zecwallet, Usawazishaji wa Blaze ilichanganua blockchain kurudi nyuma, kuanzia block mpya zaidi. Hili huiwezesha pochi kupata madokezo yaliyotumika kabla ya yale yaliyopokelewa na kufanya madokezo ambayo hayajatumika yaweze kutumika bila kusubiri usawazishaji kamili. Pia ilitenganisha hatua za usawazishaji (kupakua block, usimbuaji wa majaribio na kusasisha mashahidi) na kuziendesha kwa wakati mmoja, jambo lililotumia kumbukumbu na CPU zaidi ili kupata kasi. Haya ni ya kihistoria: Mei 2022, mtunzaji wa Zecwallet alitangaza kuwa alikuwa akijiondoa na akasema pochi hiyo ingeacha kutumika ndani ya miezi sita iliyofuata iwapo timu mpya isingepatikana ([mjadala wa jukwaa](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Fork ya jumuiya ilianzishwa chini ya shirika la zingolabs mnamo Juni 2022.

## DAGSync

DAGSync ni algoriti ya usawazishaji wa pochi iliyopendekezwa na Jack Grigg (str4d) mnamo Julai 20, 2022. Miamala ya pochi huunda grafu isiyo na mizunguko na yenye mwelekeo (DAG): fedha hutiririka kutoka kwenye miamala chanzo kupitia matumizi hadi kwenye madokezo ambayo hayajatumika. Badala ya kuchanganua mnyororo kwa mfuatano, DAGSync hufuata mnyororo huo wa matumizi kutoka kwenye madokezo yanayojulikana kuelekea madokezo ya sasa ambayo hayajatumika kwenye pochi, kwa kutumia usimbuaji unaolenga data maalumu. Lengo ni kutoa mapema kiwango cha chini cha salio kinachoweza kutumika na kukamilisha salio lote baadaye. Wakati ilipochapishwa, chapisho lilisema timu kuu ya ECC ilikuwa ikifanya kazi ya kuitekeleza kwenye crate za Zcash Rust. Chapisho halisemi kama imetolewa, na ukurasa huu haukuweza kuthibitisha hilo. Tazama [chapisho la awali](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Grafu isiyo na mizunguko na yenye mwelekeo yenye node tano, a hadi e, ambapo mishale huelekea mbele tu na hairudi kamwe kwenye node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Je, block za sekunde 25 hupunguza kasi ya usawazishaji?

NU7 ilipunguza muda lengwa wa block kutoka sekunde 75 hadi 25, kwa hiyo pochi huona block mara tatu zaidi. Jaribio la jumuiya lililochapishwa kwa pendekezo la sekunde 25 lilipima muda wa uchanganuzi kwenye SDK ya Swift ya Zodl (v0.18.1-beta) kwenye kiigaji cha iPhone 17, kwa kutumia lightwalletd ya kuigiza yenye miamala halisi ya mainnet. Kwa idadi ileile ya vitendo vya Orchard, kuongeza idadi ya block mara tatu kuliongeza takribani milisekunde 18 (takribani 2%) kwenye muda wa uchanganuzi, na mwandishi akahitimisha kuwa gharama ya uchanganuzi inalingana na idadi ya vitendo badala ya idadi ya block. Mwandishi alishirikiana kuandika pendekezo hilo, alijaribu kwenye kiigaji badala ya kifaa halisi, na hakupima muda wa upakuaji, kwa hiyo ichukulie kama matokeo yenye mipaka ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Zaidi ya uchanganuzi wa haraka

Uchanganuzi wa haraka bado humaanisha kwamba pochi hugusa data nyingi. Kuna njia mbili za kazi zinazojaribu kuepuka hilo.

- **Upatikanaji fiche.** Zcash Foundation imechunguza [Upatikanaji Fiche wa Ujumbe (OMR)](https://zfnd.org/oblivious-message-retrieval/) ili kuona kama unaweza kutatua matatizo ya hivi karibuni ya utendaji yanayoathiri watumiaji wa pochi. [Urejeshaji wa taarifa binafsi](/zcash-tech/private-information-retrieval) huwezesha pochi kupata kipengee bila seva kujua ni kipi.
- **Kuhamisha maelezo ya malipo nje ya mnyororo.** [Mradi wa Tachyon](/zcash-tech/project-tachyon) ni pendekezo la kuacha kutumia blockchain kuwasilisha siri za malipo, ili pochi zisiwe tena na haja ya kutumia usimbuaji wa majaribio. Bado haujaanza kutumika.

Chapisho la Zcash Security kuhusu [ujumbe binafsi unaoweza kupanuka](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) linaeleza tatizo hilohilo. Baadhi ya pochi pia hupakua data yote ya jumbe isipokuwa ile inayohusishwa na anwani fulani, jambo linaloboresha faragha lakini hutumia rasilimali za ziada.

## Makosa ya kawaida

- **Kudhani seva inajua salio lako.** Hutoa block fupi pekee. Pochi yako huzisimbua na kuzifasiri kwenye kifaa chenyewe kwa kutumia funguo zako.
- **Kusimamisha usawazishaji mapema mno.** Baadhi ya mbinu hufanya fedha za hivi karibuni zinazoweza kutumika zipatikane kabla usawazishaji haujakamilika, lakini historia ya zamani na madokezo huenda bado yakachakatwa.
- **Kulinganisha usawazishaji wa Zcash na usawazishaji wa mnyororo wa uwazi.** Njia ya polepole inaweza kuwa gharama ya kuhifadhi faragha. Pochi hufanya kazi ambayo seva ya sarafu ya umma ingefanya kwa kusoma akaunti yako waziwazi.

## Maswali ya kawaida

<FaqItem q="Kwa nini pochi yangu huchukua muda mrefu kusawazisha?">

Pochi hulazimika kujaribu kusimbua matowe ya faragha yenyewe, na kazi hiyo hutegemea ukubwa wa mnyororo, si idadi ya malipo uliyopokea. Pochi ambayo haijafunguliwa kwa muda huwa na mengi zaidi ya kufidia.

</FaqItem>

<FaqItem q="Je, seva hujifunza salio langu ninaposawazisha?">

Hapana. Seva hutuma block fupi na haioni ni matowe yapi yanayoweza kusimbuliwa na wewe. Maelezo kuhusu mambo ambayo seva ya pochi nyepesi bado inaweza kuona yameelezwa kwenye ukurasa wa [Node za Lightwallet](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Je, ninaweza kutumia fedha kabla usawazishaji haujakamilika?">

Ndiyo, katika pochi zinazochanganua kwa mpangilio usio wa mfululizo, kwa madokezo ambayo pochi imekwisha pata. Huenda historia ya zamani bado inapakiwa.

</FaqItem>

<FaqItem q="Je, usawazishaji utakuwa wa haraka zaidi?">

Timu kadhaa zinafanya kazi juu ya hili, na baadhi huchapisha takwimu za majaribio, lakini takwimu hizo zimetolewa na miradi yenyewe. Mbinu zinazokwepa uchanganuzi kabisa, kama vile upatikanaji fiche na Tachyon, ni utafiti au mapendekezo na bado hazijaanza kutumika.

</FaqItem>

## Kurasa zinazohusiana

- [Node za Lightwallet](/zcash-tech/lightwallet-nodes) - miundombinu ya lightwalletd ambayo pochi nyepesi hutegemea
- [Funguo za Kutazama](/zcash-tech/viewing-keys) - funguo ambazo pochi hutumia kutambua na kusimbua madokezo yake yenyewe
- [Pepper Usawazishaji](/zcash-tech/pepper-sync) - injini ya usawazishaji ya Zingo, yenye uchanganuzi usio wa mfululizo
- [Urejeshaji wa Taarifa Binafsi](/zcash-tech/private-information-retrieval) - kupata data bila kufichua ulichoomba
- [Mradi wa Tachyon](/zcash-tech/project-tachyon) - pendekezo la kuondoa usimbuaji wa majaribio
- [FROST](/zcash-tech/frost) - mamlaka ya kusaini iliyosambazwa kwa ZEC za faragha

## Nyenzo

- [Slipstream kuhusu GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: Pochi za Zcash zinazozingatia grafu](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Upatikanaji Fiche wa Ujumbe](https://zfnd.org/oblivious-message-retrieval/)
- [Pesa binafsi zinazoweza kupanuka zinahitaji ujumbe binafsi unaoweza kupanuka](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
