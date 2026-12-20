<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Wasindikaji

Njia nane za kukubali ZEC kama mfanyabiashara, zikilinganishwa bega kwa bega. Kila moja ilikaguliwa kwa kutumia tovuti na API ya mtoa huduma husika tarehe **29 Julai 2026**. Usaidizi wa sarafu za faragha hubadilika mara kwa mara, kwa hiyo thibitisha kwenye tovuti ya mtoa huduma kabla ya kuunganisha.

## Uchague upi

Kwa faragha na udhibiti wa kiwango cha juu zaidi, tumia **BTCPay Server**, **CipherPay** unayojiendeshea, au **Zcash Payment Service** ikiwa unaweza kuongeza msimbo kidogo kwenye tovuti yako. Zote tatu hutumia faragha, ni programu huria, na hazikushikii fedha.

Kwa kupokea malipo dukani badala ya mtandaoni, tumia **Flexa**.

Kwa lango la malipo linalopangishwa ambako malipo ya uwazi yanakubalika, tumia **NOWPayments**. **Plisio** imesimamisha malipo (tazama taarifa yenye tarehe katika sehemu yake hapa chini), kwa hiyo usiichague kwa sasa.

Tahadhari moja ya kurudia: kichakataji kinachotumia anwani za uwazi pekee huchapisha kiasi cha kila malipo na anwani yake kwenye blockchain. Pia, kwa kichakataji chochote kisicho hifadhi fedha kinachopangishwa, unakabidhi ufunguo wako wa kutazama, kwa hiyo kampuni inaweza kuona malipo yako ingawa haiwezi kuyatumia. Kujipangishia mwenyewe ndilo chaguo pekee la kuepuka hilo.

**Onyo kuhusu huduma ya ZGo, 29 Julai 2026.** Mfumo wa nyuma wa ZGo kwenye api.zgo.cash ulirejesha HTTP 503 kwenye kila mwisho wakati ukurasa huu ukikaguliwa. Mradi haujaachwa na msimamizi wake alikuwa akishiriki katika jumuiya mwezi huu, lakini thibitisha kuwa huduma inafanya kazi kabla ya kuitegemea.

## Linganisha chaguo

[[

### Jinsi ya kusoma kadi

- **Uhifadhi** unaonyesha kama kichakataji kinashikilia ZEC yako. Kisichohifadhi fedha humaanisha kwamba fedha huenda kwenye pochi unayoidhibiti.
- **ZEC ya faragha** inaonyesha kama unaweza kulipwa kwenye bwawa la faragha. Uwazi pekee humaanisha kwamba kiasi na anwani huonekana hadharani kwenye blockchain.
- **Kujipangishia mwenyewe** kunaonyesha kama unaweza kuendesha programu mwenyewe, bila kampuni kuwa katikati.
- **Ada ya mfanyabiashara** haijumuishi Zcash za mtandao, ambazo hulipwa na mtu katika kila hali.

Mtoa huduma asipochapisha taarifa fulani, sehemu yake husema “haijaelezwa” au “haijaandikwa” badala ya kubashiri. Hilo halimaanishi “hapana”.

## [CipherPay](https://www.cipherpay.app)

*Kubali Zcash baada ya dakika chache, Hakuna mtu mwingine anayehifadhi fedha, Hakuna data ya mnunuzi, Hakuna mtu wa kati.*

Unampa CipherPay ufunguo wa kutazama pekee, kwa hiyo malipo huenda moja kwa moja kwenye pochi yako na huduma hiyo haishikilii fedha kamwe. Hutumia anwani mpya kwa kila ankara.

Orchard pekee. Hakuna Sapling wala usaidizi wa uwazi, ingawa faili la README la hazina linataja Sapling.

Gharama ni 1% kwa kila malipo, na ni bure kabisa ukiendesha mwenyewe. Mfumo mzima ni programu huria, kama faili la binary la Rust lenye SQLite au kama picha ya Docker. Hakuna KYC, na wanunuzi hawahitaji akaunti.

Miunganisho inajumuisha Shopify, WooCommerce, API ya REST, ukurasa wa kulipia unaopangishwa, viungo vya malipo na QR ya malipo ya ana kwa ana.

Kuna mambo mawili ya kuzingatia. Ilizinduliwa Februari 2026 na hakuna ukaguzi wa usalama uliochapishwa. Pia, kwenye kiwango kinachopangishwa, mwendeshaji hushikilia ufunguo wako wa kutazama, kwa hiyo anaweza kuona malipo yako. Kujipangishia mwenyewe huondoa hilo. Malipo ya faragha pia hayabadilishwi, kwa hiyo kurejesha malipo kunahitaji mnunuzi akupe anwani.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server ni kichakataji cha malipo ya sarafu za kidijitali chenye programu huria unachojiendeshea mwenyewe.*

Hili ndilo chaguo imara zaidi kwa upande wa uhifadhi. Mfumo wake wa pochi una uwezo wa kutazama pekee na hauna seed wala ufunguo wa siri, kwa hiyo hata seva ikidukuliwa haiwezi kutumia fedha zako.

Hutumia anwani za faragha pekee, zikiwemo Sapling, Orchard na Unified Addresses. Hakuna chaguo mbadala la uwazi, kwa hiyo usipange kutegemea hilo.

Ili kukisakinisha, unahitaji uma wa btcpay-zcash Docker kwenye tawi la feat/zec, pamoja na ufunguo wa kutazama uliotolewa kutoka kwenye pochi kama Zkool au Zingo. Kwa chaguomsingi huwasiliana na lightwalletd ya mbali, au unaweza kuendesha Zebra na lightwalletd mwenyewe.

Kuna kizuizi kimoja cha kufahamu: programu-jalizi hutumia pochi moja ya Zcash kwa kila duka kwenye tukio moja, kwa hiyo usiiendeshe kwenye seva inayotumiwa na watu wengine. Pochi tofauti kwa kila duka zinafanyiwa kazi.

Programu yenyewe haina ada. Unalipa Zcash za mtandao na gharama zozote za upangishaji.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Kichakataji cha Zcash payment kisicho na malipo kwa wafanyabiashara wa mtandaoni, unachojiendeshea kama kontena la Docker au kukiingiza ndani ya programu kama crate ya Rust.*

Kichakataji cha programu huria (MIT) kisicho na malipo, kilichoundwa na Andrew Arnott, ambaye tayari anakitumia kupokea malipo halisi kwenye programu yake mwenyewe.

Hushikilia ufunguo wa kutazama wa mapokezi pekee (UIVK). Kinaweza kuona malipo yanapowasili lakini hakiwezi kuyatumia, kwa hiyo hata seva ikidukuliwa haiwezi kuhamisha fedha zako. Ufunguo hubaki kwenye seva yako mwenyewe, kwa hiyo hakuna kampuni inayoweza kuona malipo yako pia.

Kila malipo hupata anwani mpya ya pamoja yenye vipokezi vya Sapling na Orchard na isiyo na kipokezi cha uwazi. Malipo huenda moja kwa moja kwenye pochi yako.

Hakuna ada, akaunti wala kipimo cha matumizi. Unalipa Zcash za mtandao na gharama za upangishaji.

Ni ya kujipangishia mwenyewe pekee: kontena moja la Docker, au crate ya Rust ndani ya programu ambayo tayari unaendesha. Husoma mnyororo kutoka kwenye seva ya lightwalletd unayoichagua, kwa hiyo huhitaji full node.

Kuisanidi kunahitaji msimbo, si programu-jalizi. Wakati wa kulipa, tovuti yako huomba huduma hiyo anwani ya malipo na msimbo wa QR, kisha huduma huijulisha tovuti yako fedha zinapowasili kupitia webhooks zilizotiwa saini. Kuna mteja wa npm kwa mifumo ya nyuma ya JavaScript na TypeScript, na duka la majaribio la programu huria la [demo store](https://github.com/nerdcash/zcash-payment-demo-store) la kunakili. Hakuna programu-jalizi ya Shopify wala ya WooCommerce, kwa hiyo unahitaji kudhibiti msimbo wa tovuti yako au kuwa na msanidi programu anayeudhibiti.

Mambo ya kuzingatia. Ni mpya: hazina ilianzishwa Juni 2026, mteja wa npm uko kwenye toleo la 0.1, bado hakuna matoleo rasmi yaliyowekwa lebo, na hakuna ukaguzi wa usalama uliochapishwa. API yake haina mfumo wake wa kuingia, kwa hiyo iweke kwenye mtandao binafsi na usiwahi kuifungua kwa intaneti. Pia, kama ilivyo kwa malipo yoyote ya faragha, kurejesha malipo kunahitaji mnunuzi akupe anwani.

**Ilithibitishwa mara ya mwisho:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo ni jukwaa la malipo ya kielektroniki linaloelekeza malipo moja kwa moja kutoka kwa mteja wako kwako, bila wahusika wengine kuhusika.*

Ni kaunta ya malipo unayoendesha kwenye kivinjari, kwa hiyo kompyuta mpakato, kompyuta kibao au simu huwa sehemu ya kulipia. Pia kuna programu-jalizi ya WooCommerce na API ya REST. Iliundwa na Vergara Technologies na kufadhiliwa na Zcash Community Grants, ikiwa ni pamoja na hatua ya kuhamia kutoka zcashd hadi Zebra.

Fedha huenda moja kwa moja kutoka kwa mteja hadi kwenye pochi yako, bila mtu yeyote katikati.

Hutumia faragha, zikiwemo Sapling na Orchard kupitia Unified Addresses, na hufuata ZIP 321. Hakuna chanzo cha sasa kinachosema kuwa hushughulikia anwani za uwazi, kwa hiyo ukurasa huu haudai tena hivyo.

Huwezi kujiendeshea mwenyewe kwa kweli. ZGo huendesha miundombinu ya Zcash kwa niaba yako na haijachapisha mwongozo wa kuipeleka. Msimbo wa chanzo uko hadharani kwenye seva ya Git ya msimamizi mwenyewe, ingawa nakala ya GitLab ambayo watu wengi hupata ni kioo cha zamani cha 2022.

Pia si bure. ZGo huuza vipindi vya matumizi vilivyonunuliwa mapema na huhitaji kipindi cha Pro kwa WooCommerce, lakini ukurasa wa bei haupatikani kwa sasa, kwa hiyo hakuna bei iliyotajwa hapa.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa ni mtandao wa malipo unaowawezesha wateja kutumia mali za kidijitali, ikiwa ni pamoja na Zcash, katika maduka ya rejareja kwa kutumia pochi wanazojihifadhia wenyewe.*

Flexa si lango la malipo, kwa hiyo si mbadala wa huduma nyingine zilizo hapa. Mteja hufungua pochi inayotumia Flexa, kama vile Zodl, huonyesha msimbo wa matumizi ya mara moja, na duka huuchanganua. Hakuna ankara ya ZEC wala programu-jalizi ya biashara ya mtandaoni.

Mteja huhifadhi sarafu zake mwenyewe hadi wakati wa kulipa. Wewe kama mfanyabiashara hupokei kamwe ZEC. Flexa hulipa kwako kwa sarafu unayochagua, kwa hiyo wao hushughulikia upande wa sarafu ya kidijitali.

Tangazo lenyewe la Flexa linaeleza kuwa muunganisho wa Zcash humwezesha mtu kulipa kwa ZEC za faragha. Aina ya anwani ambayo Flexa hupokea malipo kupitia hiyo haijachapishwa popote.

Ada ni 1% kwa kila malipo, ikijumuisha ubadilishaji na uhifadhi bila gharama ya ziada.

Inafanya kazi nchini Marekani na, tangu Julai 2026, katika nchi na maeneo 37 ya SEPA. Haijaelezwa kama ZEC hasa inaweza kutumika Ulaya.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments ni lango la malipo ya sarafu za kidijitali linalowawezesha wafanyabiashara kukubali Zcash payments na michango kwa urahisi.*

Halina usaidizi wa malipo ya faragha. Nyaraka zao zinakuambia uweke anwani ya uwazi kwa ajili ya Zcash, na ZEC ndilo sarafu pekee wanalolitaja wazi kwa namna hiyo. Kila malipo unayopokea huonekana hadharani kwenye blockchain.

Kwa chaguomsingi halihifadhi fedha. Maswali Yanayoulizwa Mara kwa Mara yanasema kuwa hawahifadhi fedha na hawashikilii kamwe funguo za siri. Kuna salio la hiari linalohifadhiwa, kwa hiyo kagua mipangilio ya akaunti yako ikiwa unahitaji kuwa na uhakika.

Ada ni 0.5% kwa malipo ya moja kwa moja, au 1% kwa malipo ya sarafu nyingi, kiwango kisichobadilika au “ada inayolipwa na mtumiaji”, pamoja na ada za mtandao.

Linapatikana duniani kote isipokuwa pale ambapo sheria inalikataza. Huhitaji KYC ili kuanza kupokea sarafu za kidijitali; unahitaji KYC tu kutoa fedha za kawaida.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio ni lango la malipo ya sarafu za kidijitali ambalo limeorodhesha usaidizi wa Zcash. Uchakataji wa malipo umesimamishwa kwa sasa; tazama taarifa yenye tarehe hapo juu.*

> **Malipo yamesimamishwa — yalikaguliwa tarehe 12 Novemba 2026.** Plisio[homepage](https://plisio.net/) yake inasema malipo yanayoingia na kutoka yamesimamishwa kwa muda wakati kazi ya kurejesha huduma ikiendelea. Wasiliana na mtoa huduma kabla ya kutuma fedha. Ukurasa wake unaohusu Zcash kwa sasa unarudisha 404; hili halithibitishi kuwa ZEC imeondolewa kwenye orodha. Maelezo ya ada, uhifadhi na usaidizi wa anwani yaliyo hapa chini yalikaguliwa mara ya mwisho tarehe 29 Julai 2026 na hayajathibitishwa tena.

Chukulia kuwa inahifadhi fedha. Matangazo ya Plisio yanadai kuwa haihifadhi fedha, lakini kurasa zake za usaidizi zinaeleza salio linaloshikiliwa kwenye jukwaa, hifadhi baridi na mchakato wa kutoa fedha. Dai la kutohifadhi fedha halikuweza kuthibitishwa.

Plisio haisemi kamwe ni aina zipi za anwani za Zcash inazotumia, kwa hiyo chukulia kuwa ni za uwazi hadi mtu athibitishe vinginevyo.

Pochi haina malipo, lango la malipo na API hugharimu 0.5%, na White Label hugharimu 1.5%. White Label ni chapa mpya ya huduma yao inayopangishwa, si huduma ya kujipangishia mwenyewe.

Huhitaji KYC kupokea malipo, na hakuna orodha ya nchi zilizowekewa vikwazo iliyochapishwa.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay ni jukwaa la malipo ya sarafu za kidijitali linalotumia Zcash payments.*

Binance hukataa ZEC zinazotumwa kutoka kwenye anwani za faragha. Kukataliwa huko ndiko kulikosababisha kuundwa kwa anwani za TEX.

Huhifadhi fedha kikamilifu. Malipo huhamishwa off-chain kati ya pochi za Binance Pay, na unahitaji akaunti ya Binance iliyothibitishwa.

Uhamisho kati ya pochi hauna ada, malipo ya mfanyabiashara yanagharimu 0.8% hadi kiwango cha juu cha 5 USD, na wafanyabiashara wa Mini Program hulipa 1%.

Kagua upatikanaji wa huduma mahali ulipo kabla ya kuitegemea. Binance Pay haipatikani katika baadhi ya nchi na sekta, ZEC imeondolewa kwenye orodha kwa watumiaji wa Ufaransa, Hispania, Italia na Poland tangu 2023, na huduma katika EEA imevurugika kutokana na MiCA.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## Haikubali tena ZEC

Zote mbili ziliorodheshwa hapa awali. Orodha ya sasa ya sarafu ya kila mtoa huduma ilikaguliwa tarehe 29 Julai 2026, na Zcash haipo tena kwenye orodha zote mbili.

**CoinPayments** haijaorodhesha ZEC kwenye orodha yake ya sarafu za v2, orodha yake ya zamani, wala API yake ya sarafu za sasa, na makala yake ya Zcash sasa inaelekeza kwenye ukurasa wa mwanzo.

**CoinGate** haijaorodhesha ZEC kwenye ukurasa wake wa sarafu zinazotumika wala kwenye API yake ya umma. Hakuna tangazo la kuondolewa kwenye orodha lililotolewa, kwa hiyo sababu na tarehe hazijulikani.

Mtoa huduma yeyote kati yao akirejesha Zcash, iongeze tena pamoja na tarehe mpya ya uthibitishaji.

## Kudumisha usahihi wa ukurasa huu

Usaidizi wa sarafu za faragha hubadilika, kwa hiyo usahihi wa ukurasa huu hutegemea ukaguzi wake wa mwisho. Unapoukagua:

1. Kagua orodha ya sarafu au API ya mtoa huduma mwenyewe. Orodha za wahusika wengine zilikuwa zimepitwa na wakati kwa wasindikaji wote wawili walioondolewa hapo juu.
2. Kagua aina za anwani za Zcash zinazotumika. “Inatumia Zcash” kwa kawaida humaanisha anwani za uwazi pekee.
3. Sasisha tarehe ya uthibitishaji kwenye jedwali na katika sehemu ya mtoa huduma husika.
