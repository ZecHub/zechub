<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zcash Payment Vichakataji

Njia nane za kukubali ZEC kama mfanyabiashara, zikilinganishwa bega kwa bega. Kila moja ilikaguliwa kwa kutumia tovuti na API ya mtoa huduma mwenyewe tarehe **29 Julai 2026**. Usaidizi wa sarafu za faragha hubadilika mara kwa mara, kwa hivyo thibitisha kwenye tovuti ya mtoa huduma kabla ya kuziunganisha.

## Ni ipi ya kuchagua

Kwa faragha na udhibiti wa hali ya juu zaidi, tumia **BTCPay Server**, **CipherPay** unayojiendeshea, au **Zcash Payment Service** ikiwa unaweza kuongeza msimbo kidogo kwenye tovuti yako. Zote tatu zinatumia anwani za faragha, ni programu huria, na hazikuhifadhii fedha.

Kwa kupokea malipo dukani badala ya mtandaoni, tumia **Flexa**.

Kwa lango la malipo linalopangishwa ambako malipo ya uwazi yanakubalika, tumia **NOWPayments**. **Plisio** imesitisha malipo (tazama tangazo lenye tarehe katika sehemu yake hapa chini), kwa hivyo usiichague kwa sasa.

Jambo moja la kukumbuka: kichakataji kinachotumia anwani za uwazi pekee huchapisha kiasi na anwani za kila malipo kwenye blockchain. Pia, kwa kichakataji chochote kisicho hifadhi fedha lakini kinachopangishwa, unakikabidhi ufunguo wako wa kutazama, kwa hivyo kampuni inaweza kuona malipo yako ingawa haiwezi kuyatumia. Kujipangishia mwenyewe ndiyo njia pekee ya kuepuka hilo.

**Tahadhari kuhusu huduma ya ZGo, 29 Julai 2026.** Mfumo wa nyuma wa ZGo katika api.zgo.cash ulirudisha HTTP 503 kwenye kila mwisho wa huduma wakati ukurasa huu ulipokuwa ukikaguliwa. Mradi haujaachwa na msimamizi wake alikuwa akishiriki katika jumuiya mwezi huu, lakini thibitisha kuwa huduma inafanya kazi kabla ya kuitegemea.

## Linganisha chaguo

[[

### Jinsi ya kusoma kadi

- **Uhifadhi** unaonyesha kama kichakataji kinashikilia ZEC yako. Kutohifadhi fedha kunamaanisha kuwa zinaenda kwenye pochi unayoidhibiti.
- **ZEC ya faragha** huonyesha kama unaweza kulipwa kwenye bwawa la faragha. “Uwazi pekee” humaanisha kuwa kiasi na anwani huonekana hadharani kwenye blockchain.
- **Kujipangishia mwenyewe** huonyesha kama unaweza kuendesha programu mwenyewe bila kampuni kuwa katikati.
- **Ada ya mfanyabiashara** haijumuishi ada za mtandao wa Zcash, ambazo hulipwa na mtu katika hali zote.

Mtoa huduma asipochapisha taarifa fulani, maelezo yanasema “haijatajwa” au “haijaandikwa” badala ya kubashiri. Hilo halimaanishi “hapana”.

## [CipherPay](https://www.cipherpay.app)

*Kubali Zcash kwa dakika chache, bila kuhifadhi fedha, bila data ya mnunuzi, bila mpatanishi.*

Unaipa CipherPay ufunguo wa kutazama pekee, kwa hivyo malipo huenda moja kwa moja kwenye pochi yako mwenyewe na huduma haishikilii fedha kamwe. Hutumia anwani mpya kwa kila ankara.

Orchard pekee. Hakuna usaidizi wa Sapling au anwani za uwazi, ingawa faili ya README ya hazina inataja Sapling.

Gharama ni 1% kwa kila malipo, na hakuna gharama yoyote ukiendesha huduma mwenyewe. Huduma nzima ni programu huria, ikiwa kama jozi ya programu ya Rust yenye SQLite au kama taswira ya Docker. Hakuna KYC, na wanunuzi hawahitaji akaunti.

Miunganisho inajumuisha Shopify, WooCommerce, REST API, ukurasa wa malipo unaopangishwa, viungo vya malipo, na QR ya malipo ya ana kwa ana.

Mambo mawili ya kuzingatia. Ilizinduliwa Februari 2026 na hakuna ukaguzi wa usalama uliochapishwa. Pia, kwenye huduma inayopangishwa, mwendeshaji anashikilia ufunguo wako wa kutazama, kwa hivyo anaweza kuona malipo yako. Kujipangishia mwenyewe huondoa hilo. Malipo ya faragha pia hayawezi kubatilishwa, kwa hivyo ili kurejesha fedha mnunuzi anahitaji kukupa anwani.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server ni kichakataji cha malipo ya sarafu za kidijitali kilicho programu huria na kinachojiendeshea.*

Chaguo bora zaidi kwa upande wa udhibiti wa fedha. Mfumo wake wa nyuma wa pochi huruhusu kutazama pekee na haushikilii mbegu wala ufunguo wa siri, kwa hivyo hata seva ikidukuliwa haiwezi kutumia fedha zako.

Hutumia anwani za faragha pekee, zikiwemo Sapling, Orchard na Anwani Zilizounganishwa. Hakuna chaguo mbadala la uwazi, kwa hivyo usipange kutegemea hilo.

Ili kuisakinisha unahitaji tawi la Docker la btcpay-zcash kwenye feat/zec, pamoja na ufunguo wa kutazama uliohamishwa kutoka kwenye pochi kama Zkool au Zingo. Kwa chaguomsingi huwasiliana na lightwalletd ya mbali, au unaweza kuendesha Zebra na lightwalletd mwenyewe.

Kizuizi kimoja cha kufahamu: programu-jalizi hutumia pochi moja ya Zcash kwa maduka yote kwenye tukio moja, kwa hivyo usiiendeshe kwenye seva inayoshirikiwa. Pochi za kila duka kivyake zinatengenezwa.

Programu yenyewe haina ada. Unalipa ada za mtandao za Zcash na gharama zozote za upangishaji.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Kichakataji cha Zcash payment cha bure kinachojiendeshea kwa wafanyabiashara wa mtandaoni, kinaendeshwa kama kontena la Docker au kupachikwa kama crate ya Rust.*

Kichakataji cha bure, programu huria (MIT) kilichoundwa na Andrew Arnott, ambaye tayari anakitumia kupokea malipo halisi kwenye programu yake mwenyewe.

Hushikilia ufunguo wa kutazama unaoingia pekee (UIVK). Kinaweza kuona malipo yanapowasili lakini hakiwezi kuyatumia, kwa hivyo hata seva ikidukuliwa haiwezi kuhamisha fedha zako. Ufunguo hubaki kwenye seva yako mwenyewe, kwa hiyo hakuna kampuni inayoweza kuona malipo yako pia.

Kila malipo ya mwisho hupata anwani mpya iliyounganishwa yenye wapokeaji wa Sapling na Orchard, bila anwani ya uwazi. Malipo huenda moja kwa moja kwenye pochi yako mwenyewe.

Hakuna ada, akaunti wala kipimo cha matumizi. Unalipa ada za mtandao za Zcash na gharama za upangishaji wako.

Lazima ujipangishie mwenyewe: kontena moja la Docker au crate ya Rust ndani ya programu unayoendesha tayari. Husoma mnyororo kutoka kwenye seva ya lightwalletd unayoichagua, kwa hivyo huhitaji full node.

Kuiweka kunahitaji msimbo, si programu-jalizi. Tovuti yako huomba anwani ya malipo na msimbo wa QR kutoka kwenye huduma wakati wa malipo, kisha huduma huijulisha tovuti yako pesa zinapowasili kupitia webhook zilizotiwa sahihi. Kuna mteja wa npm wa mifumo ya nyuma ya JavaScript na TypeScript, na [duka la majaribio](https://github.com/nerdcash/zcash-payment-demo-store) la programu huria la kunakili. Hakuna programu-jalizi ya Shopify wala WooCommerce, kwa hivyo unahitaji kuwa na udhibiti wa msimbo wa tovuti yako au kutumia msanidi programu anayeudhibiti.

Mambo ya kuzingatia. Ni mpya: hazina ilianzishwa Juni 2026, mteja wa npm uko kwenye toleo la 0.1, matoleo yenye lebo bado hayajatolewa, na hakuna ukaguzi wa usalama uliochapishwa. API yake haina mfumo wake wa kuingia, kwa hivyo iweke kwenye mtandao wa faragha na usiifungue kamwe kwa intaneti. Na kama ilivyo kwa malipo yoyote ya faragha, ili kurejesha fedha mnunuzi anahitaji kukupa anwani.

**Ilithibitishwa mara ya mwisho:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo ni jukwaa la malipo ya kielektroniki ambapo malipo hutoka moja kwa moja kwa mteja na kukufikia bila wahusika wengine kuhusika.*

Ni rejista ya malipo unayoendesha kwenye kivinjari, hivyo kompyuta mpakato, kompyuta kibao au simu huwa sehemu ya malipo. Pia kuna programu-jalizi ya WooCommerce na REST API. Iliundwa na Vergara Technologies na kufadhiliwa na Zcash Community Grants, ikijumuisha uhamishaji kutoka zcashd hadi Zebra.

Fedha hutoka kwa mteja moja kwa moja hadi kwenye pochi yako, bila mtu yeyote kuwa katikati.

Hutumia anwani za faragha, zikiwemo Sapling na Orchard kupitia Anwani Zilizounganishwa, na hufuata ZIP 321. Hakuna chanzo cha sasa kinachosema kuwa inashughulikia anwani za uwazi, kwa hivyo ukurasa huu hau dai tena hivyo.

Huwezi kujiendeshea mwenyewe kwa hakika. ZGo huendesha miundombinu ya Zcash kwa niaba yako na haijachapisha mwongozo wa usambazaji. Msimbo uko hadharani kwenye seva ya Git ya msimamizi, ingawa nakala ya GitLab ambayo watu wengi huipata ni kioo cha zamani cha 2022.

Pia si bure. ZGo huuza vipindi vya kulipia mapema na inahitaji kipindi cha Pro kwa WooCommerce, lakini ukurasa wa bei haufikiki kwa sasa, kwa hivyo hakuna kiasi kilichotajwa hapa.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa ni mtandao wa malipo unaowaruhusu wateja kutumia mali za kidijitali, zikiwemo Zcash, katika maduka kwa kutumia pochi wanayojidhibiti.*

Flexa si lango la malipo ya mwisho, kwa hivyo si mbadala wa kubadilisha kwa huduma nyingine zilizo hapa. Mteja hufungua pochi inayotumia Flexa kama vile Zodl, huonyesha msimbo wa matumizi ya mara moja, kisha duka huusoma. Hakuna ankara ya ZEC wala programu-jalizi ya biashara ya mtandaoni.

Mteja huhifadhi sarafu zake mwenyewe hadi anapolipa. Wewe kama mfanyabiashara hupokei kamwe ZEC. Flexa hulipa kwako kwa sarafu unayochagua, kwa hivyo wao hushughulikia upande wa sarafu za kidijitali.

Tangazo la Flexa lenyewe linaeleza kuwa muunganisho wa Zcash humwezesha mtu kulipa kwa ZEC za faragha. Aina ya anwani ambayo Flexa hutumia kupokea haijachapishwa popote.

Ada ni 1% kwa kila malipo, huku ubadilishaji na uhifadhi vikijumuishwa bila gharama ya ziada.

Inapatikana Marekani na, tangu Julai 2026, katika nchi na maeneo 37 ya SEPA. Haijatajwa kama ZEC hasa inaweza kutumika Ulaya.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments ni lango la malipo ya sarafu za kidijitali linalowawezesha wafanyabiashara kukubali Zcash payments na michango kwa urahisi.*

Hakuna usaidizi wa anwani za faragha. Maelekezo yao yanakuambia uweke anwani ya uwazi kwa Zcash, na ZEC ndiyo sarafu pekee wanayoitaja mahsusi kwa njia hiyo. Kila malipo unayopokea huonekana hadharani kwenye blockchain.

Kwa chaguomsingi, haishikilii fedha. Maswali yanayoulizwa mara kwa mara yanasema kuwa hawahifadhi fedha wala kushikilia funguo za siri. Kuna salio la hiari la uhifadhi, kwa hivyo kagua mipangilio ya akaunti yako ikiwa unahitaji kuwa na uhakika.

Ada ni 0.5% kwa malipo ya moja kwa moja, au 1% kwa malipo ya sarafu nyingi, ya kiwango kisichobadilika, au “ada inayolipwa na mtumiaji”, pamoja na ada za mtandao.

Inapatikana duniani kote isipokuwa pale ambapo sheria inakataza. Huhitaji KYC ili kuanza kukubali sarafu za kidijitali; inahitajika tu unapotoa fedha za kawaida.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio ni lango la malipo ya sarafu za kidijitali lililoorodhesha usaidizi wa Zcash. Uchakataji wa malipo umesitishwa kwa sasa; tazama tangazo lenye tarehe hapo juu.*

> **Malipo yamesitishwa — yalikaguliwa tarehe 12 Novemba 2026.** Plisio's [ukurasa wa nyumbani](https://plisio.net/) unasema kuwa malipo yanayoingia na kutoka yamesitishwa kwa muda wakati kazi ya kurejesha huduma ikiendelea. Wasiliana na mtoa huduma kabla ya kutuma fedha. Ukurasa wake maalumu wa Zcash kwa sasa unarudisha 404; hili halithibitishi kuwa ZEC imeondolewa kwenye orodha. Maelezo ya ada, uhifadhi na usaidizi wa anwani yaliyo hapa chini yalikaguliwa mara ya mwisho tarehe 29 Julai 2026 na hayajathibitishwa tena.

Ichukulie kuwa inahifadhi fedha. Matangazo ya Plisio huiita huduma isiyohifadhi fedha, lakini kurasa zake za usaidizi zinaeleza salio linaloshikiliwa kwenye jukwaa, hifadhi baridi na utaratibu wa kutoa fedha. Dai la kutohifadhi fedha halikuweza kuthibitishwa.

Plisio haitaji kamwe aina za anwani za Zcash inazotumia, kwa hivyo chukulia kuwa ni za uwazi hadi mtu athibitishe vinginevyo.

Pochi ni bure, lango la malipo na API hugharimu 0.5%, na White Label hugharimu 1.5%. White Label ni huduma yao inayopangishwa ikiwa na chapa nyingine, si huduma ya kujipangishia mwenyewe.

Huhitaji KYC ili kupokea malipo, na hakuna orodha ya nchi zilizowekewa vikwazo iliyochapishwa.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay ni jukwaa la malipo ya sarafu za kidijitali linalotumia Zcash payments.*

Binance hukataa ZEC zinazotumwa kutoka kwenye anwani za faragha. Kukataliwa huko ndiko kulikofanya anwani za TEX ziundwe.

Huduma huhifadhi fedha kikamilifu. Malipo huhamishwa nje ya mnyororo kati ya pochi za Binance Pay, na unahitaji akaunti ya Binance iliyothibitishwa.

Uhamisho wa pochi kwenda pochi ni bure, malipo ya mfanyabiashara hugharimu 0.8% hadi kiwango cha juu cha 5 USD, na wafanyabiashara wa Mini Program hulipa 1%.

Kagua upatikanaji wa huduma mahali ulipo kabla ya kuitegemea. Binance Pay haitolewi katika baadhi ya nchi na sekta, ZEC imeondolewa kwa watumiaji nchini Ufaransa, Hispania, Italia na Poland tangu 2023, na huduma katika EEA imeathiriwa chini ya MiCA.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## Haikubali tena ZEC

Huduma hizi zote mbili ziliorodheshwa hapa awali. Orodha hai ya sarafu ya kila mtoa huduma ilikaguliwa tarehe 29 Julai 2026 na Zcash haipo tena kwenye zote mbili.

**CoinPayments** haijaorodhesha ZEC kwenye orodha yake ya sarafu za v2, orodha ya zamani, wala API yake ya sarafu za moja kwa moja, na makala yake ya Zcash sasa inaelekeza kwenye ukurasa wa nyumbani.

**CoinGate** haijaorodhesha ZEC kwenye ukurasa wake wa sarafu zinazotumika wala kwenye API yake ya umma. Hakuna tangazo la kuondolewa lililotolewa, kwa hivyo sababu na tarehe hazijulikani.

Ikiwa mojawapo itarejesha Zcash, iongeze tena pamoja na tarehe mpya ya uthibitishaji.

## Kudumisha usahihi wa ukurasa huu

Usaidizi wa sarafu za faragha hubadilika, kwa hivyo usahihi wa ukurasa huu hutegemea ukaguzi wake wa mwisho. Unapoukagua:

1. Kagua orodha ya sarafu au API ya mtoa huduma mwenyewe. Orodha za wahusika wengine zilikuwa zimepitwa na wakati kwa vichakataji vyote vilivyoondolewa hapo juu.
2. Kagua aina za anwani za Zcash zinazotumika. “Inatumia Zcash” kwa kawaida humaanisha anwani za uwazi pekee.
3. Sasisha tarehe ya uthibitishaji kwenye jedwali na katika sehemu ya mtoa huduma huyo.
