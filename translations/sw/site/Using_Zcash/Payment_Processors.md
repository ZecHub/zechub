<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zcash Payment Vichakataji

Njia nane za kukubali ZEC ukiwa mfanyabiashara, zikilinganishwa bega kwa bega. Kila moja ilikaguliwa kwenye tovuti na API ya mtoa huduma mwenyewe tarehe **29 Julai 2026**. Usaidizi wa sarafu za faragha hubadilika mara nyingi, kwa hivyo thibitisha kwenye tovuti ya mtoa huduma kabla ya kuiunganisha.

## Uchague ipi

Kwa faragha na udhibiti wa kiwango cha juu, tumia **BTCPay Server**, **CipherPay** unayojiendeshea mwenyewe, au **Zcash Payment Service** ikiwa unaweza kuongeza msimbo kidogo kwenye tovuti yako. Zote tatu zinatumia malipo ya faragha, ni programu huria, na hazihifadhi fedha zako.

Ili kupokea malipo dukani badala ya mtandaoni, tumia **Flexa**.

Kwa lango la malipo linalopangishwa ambapo malipo ya uwazi yanakubalika, tumia **NOWPayments**. **Plisio** imesimamisha malipo (tazama notisi yenye tarehe katika maelezo yake hapa chini), kwa hivyo usiichague kwa sasa.

Jambo moja la kukumbuka: Kichakataji kinachotumia uwazi pekee huchapisha kiasi na anwani ya kila malipo kwenye blockchain. Na kwa kichakataji chochote kisicho hifadhi fedha kinachopangishwa, unakabidhi ufunguo wako wa kutazama, kwa hivyo kampuni inaweza kuona malipo yako ingawa haiwezi kuyatumia. Kujipangishia mwenyewe ndiyo njia pekee ya kuepuka hilo.

**ZGo onyo kuhusu huduma, 29 Julai 2026.** Sehemu ya nyuma ya ZGo katika api.zgo.cash ilirudisha HTTP 503 kwenye kila endpoint wakati ukurasa huu ulikuwa unakaguliwa. Mradi haujaachwa na msimamizi wake alikuwa akishiriki katika jumuiya mwezi huu, lakini thibitisha kuwa huduma inafanya kazi kabla ya kuitegemea.

## Linganisha chaguo

[[

### Jinsi ya kusoma kadi

- **Uhifadhi wa fedha** unaonyesha kama kichakataji kinahifadhi ZEC zako. Kutohifadhi fedha kunamaanisha kuwa fedha zinaingia kwenye pochi unayoidhibiti.
- **ZEC ya faragha** inaonyesha kama unaweza kulipwa kwenye bwawa la faragha. Uwazi pekee unamaanisha kuwa kiasi na anwani vinaonekana hadharani kwenye blockchain.
- **Kujipangishia mwenyewe** kunaonyesha kama unaweza kuendesha programu mwenyewe, bila kampuni kuwa katikati.
- **Ada ya mfanyabiashara** haijumuishi ada za mtandao wa Zcash, ambazo mtu hulipa katika kila hali.

Mtoa huduma asipochapisha taarifa fulani, maelezo husema “haijaelezwa” au “haijaandikwa” badala ya kukisia. Hilo halimaanishi “hapana”.

## [CipherPay](https://www.cipherpay.app)

*Kubali Zcash kwa dakika chache, bila kuhifadhiwa na mtu mwingine, hakuna data ya mnunuzi, hakuna mtu wa kati.*

Unaipa CipherPay ufunguo wa kutazama pekee, kwa hivyo malipo yanaingia moja kwa moja kwenye pochi yako na huduma yenyewe haihifadhi fedha. Inatumia anwani mpya kwa kila ankara.

Orchard pekee. Hakuna Sapling wala usaidizi wa uwazi, ingawa faili ya README ya hazina inataja Sapling.

Gharama ni 1% kwa kila malipo, na hakuna gharama yoyote ukiendesha mwenyewe. Kila kitu ni programu huria, kama programu ya Rust yenye SQLite au kama picha ya Docker. Hakuna KYC, na wanunuzi hawahitaji akaunti.

Miunganisho inajumuisha Shopify, WooCommerce, REST API, ukurasa wa malipo unaopangishwa, viungo vya malipo na QR ya malipo ya ana kwa ana.

Kuna mambo mawili ya kuzingatia. Ilizinduliwa Februari 2026 na hakuna ukaguzi wa usalama uliochapishwa. Na kwenye huduma inayopangishwa, mwendeshaji ana ufunguo wako wa kutazama, kwa hivyo anaweza kuona malipo yako. Kujipangishia mwenyewe huondoa hilo. Malipo ya faragha pia hayawezi kubatilishwa, kwa hivyo ili kurejesha fedha mnunuzi anahitaji kukupa anwani.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server ni kichakataji cha malipo ya sarafu za kidijitali cha programu huria unachojiendeshea mwenyewe.*

Chaguo bora zaidi kwa udhibiti wa fedha. Sehemu yake ya nyuma ya pochi hutazama tu na haina seed wala ufunguo wa siri, kwa hivyo hata seva ikivamiwa, fedha zako haziwezi kutumiwa.

Malipo ya faragha pekee, yakijumuisha Sapling, Orchard na Unified Addresses. Hakuna njia mbadala ya uwazi, kwa hivyo usipange kutegemea hiyo.

Ili kuisakinisha unahitaji fork ya btcpay-zcash ya Docker kwenye tawi la feat/zec, pamoja na ufunguo wa kutazama uliotolewa kutoka kwenye pochi kama Zkool au Zingo. Kwa chaguomsingi huwasiliana na lightwalletd ya mbali, au unaweza kuendesha Zebra na lightwalletd mwenyewe.

Kizuizi kimoja cha kufahamu: programu-jalizi hutumia pochi moja ya Zcash kwa maduka yote kwenye mfumo mmoja, kwa hivyo usiiendeshe kwenye seva inayotumiwa na wengine. Pochi za kila duka zinatengenezwa kwa sasa.

Programu yenyewe haina ada. Unalipa ada za mtandao wa Zcash na gharama zozote za upangishaji.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Kichakataji cha Zcash payment cha bure unachojiendeshea mwenyewe kwa wafanyabiashara wa mtandaoni, kinachoendeshwa kama kontena la Docker au kupachikwa kama crate ya Rust.*

Kichakataji cha bure na programu huria (MIT) kilichoundwa na Andrew Arnott, ambaye tayari anakitumia kupokea malipo halisi kwenye programu yake mwenyewe.

Huhifadhi ufunguo wa kutazama unaoingia pekee (UIVK). Kinaweza kuona malipo yakiingia lakini hakiwezi kuyatumia, kwa hivyo hata seva ikivamiwa, fedha zako haziwezi kuhamishwa. Ufunguo hubaki kwenye seva yako, kwa hivyo hakuna kampuni inayoweza kuona malipo yako pia.

Kila malipo ya dukani hupata anwani mpya ya pamoja yenye wapokeaji wa Sapling na Orchard, bila mpokeaji wa uwazi. Malipo yanaingia moja kwa moja kwenye pochi yako.

Hakuna ada, akaunti wala kipimo cha matumizi. Unalipa ada za mtandao wa Zcash na gharama za upangishaji.

Lazima ujiendeshee mwenyewe: kontena moja la Docker, au crate ya Rust ndani ya programu ambayo tayari unaendesha. Husoma mnyororo kutoka kwenye seva ya lightwalletd unayoichagua, kwa hivyo huhitaji full node.

Kuiweka kunahitaji msimbo, si programu-jalizi. Tovuti yako huomba anwani ya malipo na msimbo wa QR kutoka kwenye huduma wakati wa malipo, kisha huduma huiarifu tovuti yako pesa zinapoingia kupitia webhooks zilizotiwa saini. Kuna mteja wa npm kwa sehemu za nyuma za JavaScript na TypeScript, pamoja na [duka la majaribio](https://github.com/nerdcash/zcash-payment-demo-store) la programu huria la kunakili. Hakuna programu-jalizi ya Shopify wala ya WooCommerce, kwa hivyo unahitaji kuwa na udhibiti wa msimbo wa tovuti yako, au msanidi programu anayeudhibiti.

Mambo ya kuzingatia. Ni mpya: hazina ilianzishwa Juni 2026, mteja wa npm uko kwenye toleo la 0.1, bado hakuna matoleo yaliyowekwa lebo, na hakuna ukaguzi wa usalama uliochapishwa. API yake haina mfumo wake wa kuingia, kwa hivyo iweke kwenye mtandao binafsi na usiwahi kuiweka wazi kwenye intaneti. Na kama ilivyo kwa malipo yoyote ya faragha, ili kurejesha fedha mnunuzi anahitaji kukupa anwani.

**Ilithibitishwa mara ya mwisho:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo ni mfumo wa malipo ya kielektroniki unaounganisha mteja wako na wewe moja kwa moja, bila wahusika wengine kuhusika.*

Ni mashine ya malipo unayoendesha kwenye kivinjari, kwa hivyo kompyuta mpakato, kompyuta kibao au simu huwa sehemu ya malipo. Pia kuna programu-jalizi ya WooCommerce na REST API. Iliundwa na Vergara Technologies na kufadhiliwa na Zcash Community Grants, ikijumuisha uhamishaji kutoka zcashd hadi Zebra.

Fedha hutoka kwa mteja na kuingia moja kwa moja kwenye pochi yako, bila mtu yeyote katikati.

Malipo ya faragha, yakijumuisha Sapling na Orchard kupitia Unified Addresses, na hufuata ZIP 321. Hakuna chanzo cha sasa kinachosema kuwa hushughulikia anwani za uwazi, kwa hivyo ukurasa huu haudai tena kuwa inazishughulikia.

Huwezi kabisa kujiendeshea mwenyewe. ZGo huendesha miundombinu ya Zcash kwa niaba yako na haijachapisha mwongozo wa kuisambaza. Msimbo wake uko wazi kwenye seva ya Git ya msimamizi mwenyewe, ingawa nakala ya GitLab ambayo watu hukutana nayo kwa kawaida ni nakala ya zamani ya mwaka 2022.

Pia si bure. ZGo huuza vipindi vya kulipia mapema na inahitaji kipindi cha Pro kwa WooCommerce, lakini ukurasa wa bei haupatikani kwa sasa, kwa hivyo hakuna kiasi kilichotajwa hapa.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa ni mtandao wa malipo unaowaruhusu wateja kutumia mali za kidijitali, ikiwemo Zcash, katika maduka ya rejareja kwa kutumia pochi wanayoidhibiti wenyewe.*

Flexa si lango la malipo ya dukani, kwa hivyo si mbadala wa huduma nyingine zilizo hapa. Mteja hufungua pochi inayotumia Flexa, kama vile Zodl, huonyesha msimbo wa matumizi ya mara moja, kisha duka huusoma. Hakuna ankara ya ZEC wala programu-jalizi ya biashara ya mtandaoni.

Mteja hubaki na sarafu zake hadi wakati wa kulipa. Wewe kama mfanyabiashara hupokei kamwe ZEC. Flexa hukulipa kwa sarafu unayochagua, kwa hivyo wao hushughulikia upande wa sarafu za kidijitali.

Tangazo la Flexa lenyewe linaeleza kuwa muunganisho wa Zcash hulipia kwa kutumia ZEC ya faragha. Haijawekwa wazi popote ni aina gani ya anwani ambayo Flexa hutumia kupokea malipo.

Ada ni 1% kwa kila malipo, huku ubadilishaji na uhifadhi wa fedha vikijumuishwa bila gharama ya ziada.

Inafanya kazi nchini Marekani na, tangu Julai 2026, katika nchi na maeneo 37 ya SEPA. Haijaelezwa kama ZEC hasa inaweza kutumika Ulaya.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments ni lango la malipo ya sarafu za kidijitali linalowezesha wafanyabiashara kukubali Zcash payments na michango kwa urahisi.*

Hakuna usaidizi wa malipo ya faragha. Nyaraka zao zinakuambia uweke anwani ya uwazi kwa ajili ya Zcash, na ZEC ndilo sarafu pekee wanalotaja wazi kwa namna hiyo. Kila malipo unayopokea huonekana hadharani kwenye blockchain.

Kwa chaguomsingi, huduma haihifadhi fedha. Maswali na majibu yao yanasema kuwa hawahifadhi fedha wala funguo za siri. Kuna salio la hiari la kuhifadhiwa, kwa hivyo kagua mipangilio ya akaunti yako ikiwa unahitaji kuhakikisha.

Ada ni 0.5% kwa malipo ya moja kwa moja, au 1% kwa malipo ya sarafu nyingi, kiwango maalumu, au malipo ya “ada inayolipwa na mtumiaji”, pamoja na ada za mtandao.

Inapatikana duniani kote isipokuwa pale ambapo sheria inakataza. Huhitaji KYC ili kuanza kupokea sarafu za kidijitali; unahitaji tu KYC ili kutoa fedha za sarafu ya kawaida.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio ni lango la malipo ya sarafu za kidijitali ambalo limeorodhesha usaidizi wa Zcash. Uchakataji wa malipo umesimamishwa kwa sasa; tazama notisi yenye tarehe hapo juu.*

> **Malipo yamesimamishwa — yalikaguliwa tarehe 12 Novemba 2026.** Plisio's [ukurasa wa mwanzo](https://plisio.net/) unasema kuwa malipo yanayoingia na kutoka yamesimamishwa kwa muda wakati kazi ya kurejesha huduma ikiendelea. Wasiliana na mtoa huduma kabla ya kutuma fedha. Ukurasa wake maalumu wa Zcash kwa sasa unarudisha 404; hili halithibitishi kuwa ZEC imeondolewa kwenye orodha. Maelezo ya ada, uhifadhi wa fedha na usaidizi wa anwani hapa chini yalikaguliwa mara ya mwisho tarehe 29 Julai 2026 na hayajathibitishwa tena.

Chukulia kuwa huduma hii huhifadhi fedha. Matangazo ya Plisio huiita huduma isiyohifadhi fedha, lakini kurasa zake za usaidizi zinaeleza salio linalohifadhiwa kwenye jukwaa, hifadhi baridi na utaratibu wa kutoa fedha. Dai la kutohifadhi fedha halikuweza kuthibitishwa.

Plisio haisemi kamwe aina gani za anwani za Zcash inazotumia, kwa hivyo chukulia kuwa ni anwani za uwazi hadi mtu athibitishe vinginevyo.

Pochi ni bure, lango la malipo na API vinagharimu 0.5%, na White Label ni 1.5%. White Label ni huduma yao inayopangishwa iliyopewa chapa nyingine, si huduma unayojipangishia mwenyewe.

Huhitaji KYC ili kupokea malipo, na hakuna orodha ya nchi zilizowekewa vikwazo iliyochapishwa.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay ni jukwaa la malipo ya sarafu za kidijitali linalotumia Zcash payments.*

Binance hukataa ZEC zinazotumwa kutoka kwenye anwani za faragha. Kukataliwa huko ndiko kulikosababisha kuundwa kwa anwani za TEX.

Huduma hii huhifadhi fedha kikamilifu. Malipo huhamishwa off-chain kati ya pochi za Binance Pay, na unahitaji akaunti ya Binance iliyothibitishwa.

Uhamisho kutoka pochi moja hadi nyingine ni bure, malipo kwa wafanyabiashara yanagharimu 0.8% hadi kiwango cha juu cha 5 USD, na wafanyabiashara wa Mini Program hulipa 1%.

Kagua upatikanaji wake katika eneo lako kabla ya kuitegemea. Binance Pay haitolewi katika baadhi ya nchi na sekta, ZEC imeondolewa kwenye orodha kwa watumiaji nchini Ufaransa, Hispania, Italia na Poland tangu 2023, na huduma katika EEA imeathiriwa chini ya MiCA.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## Haikubali tena ZEC

Huduma hizi mbili ziliwahi kuorodheshwa hapa. Orodha hai ya sarafu ya kila mtoa huduma ilikaguliwa tarehe 29 Julai 2026, na Zcash haipo tena kwenye orodha zote mbili.

**CoinPayments** haijaorodhesha ZEC kwenye orodha yake ya sarafu ya v2, orodha yake ya zamani, wala API yake ya sarafu za sasa, na makala yake ya Zcash sasa inaelekeza kwenye ukurasa wa mwanzo.

**CoinGate** haijaorodhesha ZEC kwenye ukurasa wake wa sarafu zinazotumika wala kwenye API yake ya umma. Hakuna tangazo la kuondolewa kwenye orodha, kwa hivyo sababu na tarehe hazijulikani.

Ikiwa mmoja wao atarejesha Zcash, iongeze tena pamoja na tarehe mpya ya uthibitishaji.

## Kudumisha usahihi wa ukurasa huu

Usaidizi wa sarafu za faragha hubadilika, kwa hivyo usahihi wa ukurasa huu hutegemea ukaguzi wake wa mwisho. Unapoukagua:

1. Kagua orodha ya sarafu au API ya mtoa huduma mwenyewe. Orodha za wahusika wengine zilikuwa zimepitwa na wakati kwa vichakataji vyote viwili vilivyoondolewa hapo juu.
2. Kagua aina za anwani za Zcash zinazotumika. “Inatumia Zcash” kwa kawaida humaanisha anwani za uwazi pekee.
3. Sasisha tarehe ya uthibitishaji kwenye jedwali na kwenye sehemu ya mtoa huduma huyo.
