<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zcash Payment Wasindikaji

Njia za kupokea ZEC kama mfanyabiashara, zikilinganishwa bega kwa bega. Kila kipengee kilikaguliwa dhidi ya tovuti na API ya mtoa huduma husika tarehe **29 Julai 2026**, isipokuwa Zcash Payment Service, iliyoongezwa tarehe **1 Novemba 2026**, na PetraPay, iliyoongezwa tarehe **9 Desemba 2026**.

Usaidizi wa mali za faragha hubadilika mara nyingi, kwa hivyo kila mstari una tarehe yake ya uthibitishaji. Ikiwa unasoma ukurasa huu miezi kadhaa baadaye, angalia tovuti ya mtoa huduma kabla ya kuunganisha mfumo wake.

<div class="processor-table">

| Kichakataji | Udhibiti wa fedha | ZEC za faragha | Kujihifadhi kwenye seva yako | Ada ya mfanyabiashara | Maeneo / KYC | Imethibitishwa |
|:--|:--|:--|:--|:--|:--|:--|
| [CipherPay](https://www.cipherpay.app) | Isiyohifadhiwa na mtu mwingine | Ndiyo, Orchard kupitia Unified Addresses | Ndiyo, msimbo huria | 1% kwa kila malipo, bila malipo ukiihifadhi kwenye seva yako | Hakuna KYC, maeneo hayajatajwa | 2026-07-29 |
| [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) | Isiyohifadhiwa na mtu mwingine, ufunguo wa kutazama pekee | Ndiyo, za faragha pekee (Sapling, Orchard, UA) | Ndiyo, msimbo huria | Hakuna, unalipa ada za mtandao pekee | Duniani kote, hakuna KYC | 2026-07-29 |
| [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service) | Isiyohifadhiwa na mtu mwingine, ufunguo wa kutazama unaoingia pekee | Ndiyo, za faragha pekee (Sapling na Orchard) | Ndiyo, lazima ihifadhiwe kwenye seva yako, msimbo huria | Hakuna, unalipa ada za mtandao pekee | Hakuna akaunti, hakuna KYC | 2026-11-01 |
| [PetraPay](https://www.petrapay.xyz) | Isiyohifadhiwa na mtu mwingine | Ndiyo, Orchard pekee, anwani mpya kwa kila malipo | Ndiyo, msimbo huria (MIT) | Hakuna ada ya mfanyabiashara, bei inayoonyeshwa kwa mteja inajumuisha ada za kubadilisha | Hakuna akaunti, hakuna KYC | 2026-12-09 |
| [ZGo](https://zgo.cash/) | Isiyohifadhiwa na mtu mwingine | Ndiyo, Sapling na Orchard | Hapana, huduma inayopangishwa | Kipindi cha kulipia mapema, bei haijachapishwa | Hakuna KYC iliyotajwa, maeneo hayajatajwa | 2026-07-29 |
| [Flexa](https://flexa.co/) | Mteja hudhibiti pochi yake, mfanyabiashara hupokea malipo kwa sarafu ya kawaida | Mteja hulipa kwa fedha za faragha, upande wa mpokeaji haujaandikwa | Hapana | 1% kwa kila malipo | Marekani na nchi 37 za SEPA, ZEC katika EU haijathibitishwa | 2026-07-29 |
| [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) | Kwa kawaida, haihifadhiwi na mtu mwingine | Hapana, anwani ya uwazi pekee | Hapana | 0.5%, au 1% pamoja na ubadilishaji | Duniani kote isipokuwa panapopigwa marufuku, hakuna KYC ya kuanza | 2026-07-29 |
| Plisio — malipo yamesimamishwa, tovuti haipatikani | Huhifadhiwa na mtu mwingine, licha ya madai ya matangazo | Haijaandikwa | Hapana | 0.5% API, 1.5% lebo nyeupe | Hakuna KYC ili kupokea | 2026-07-29 |
| [Binance Pay](https://pay.binance.com/en) | Huhifadhiwa na mtu mwingine, nje ya mnyororo | Hapana, amana za fedha za faragha hukataliwa | Hapana | Bila malipo kwa uhamisho wa pochi kwenda pochi, 0.8% kwa malipo yanayotolewa | Imezuiwa kulingana na eneo, ZEC imeondolewa FR, ES, IT, PL | 2026-07-29 |

</div>

### Maana ya safu wima

**Udhibiti wa fedha** unaonyesha kama kichakataji kinashikilia ZEC zako. Kisipohifadhiwa na mtu mwingine, fedha huenda kwenye pochi unayoidhibiti.

**ZEC za faragha** zinaonyesha kama unaweza kulipwa kwenye bwawa la faragha. “Za uwazi pekee” humaanisha kuwa kiasi na anwani huonekana hadharani kwenye blockchain.

**Kujihifadhi kwenye seva yako** kunaonyesha kama unaweza kuendesha programu mwenyewe bila kampuni kuwa katikati.

**Ada ya mfanyabiashara** haijumuishi ada za mtandao za Zcash, ambazo hulipwa na mtu katika kila hali.

Mtoa huduma asipochapisha taarifa fulani, kipengee husema “haijatajwa” au “haijaandikwa” badala ya kubashiri. Hiyo si sawa na “hakuna”.

### Uchague upi

Kwa faragha na udhibiti wa hali ya juu zaidi, tumia **BTCPay Server**, **CipherPay** unayoihifadhi kwenye seva yako, au **Zcash Payment Service** ikiwa unaweza kuongeza msimbo kidogo kwenye tovuti yako. Zote tatu hutumia fedha za faragha, zina msimbo huria na hazihifadhi fedha zako.

Kwa kupokea malipo dukani badala ya mtandaoni, tumia **Flexa**.

Kwa lango linalopangishwa ambako malipo ya uwazi yanakubalika, tumia **NOWPayments**. **Plisio** imesimamisha malipo na tovuti yake haipatikani tena (tazama notisi yenye tarehe katika kipengee chake hapa chini), kwa hivyo usiichague.

Jambo moja la kukumbuka tena: kichakataji kinachotumia anwani za uwazi pekee huchapisha kiasi na anwani ya kila malipo kwenye blockchain. Pia, ukitumia kichakataji chochote kisichohifadhi fedha lakini kinachopangishwa, unakikabidhi ufunguo wako wa kutazama, kwa hivyo kampuni inaweza kuona malipo yako ingawa haiwezi kuyatumia. Kujihifadhi kwenye seva yako ndiyo njia pekee ya kuepuka hilo.

<div class="processor-note">

**Tahadhari ya huduma ya ZGo, 29 Julai 2026.** Backend ya ZGo katika api.zgo.cash ilirejesha HTTP 503 kwa kila endpoint wakati ukurasa huu ulipokuwa ukikaguliwa. Mradi haujaachwa na msimamizi wake alikuwa akishiriki katika jumuiya mwezi huu, lakini thibitisha kuwa huduma inafanya kazi kabla ya kuitegemea.

</div>

---

## [CipherPay](https://www.cipherpay.app) <img src="/content-images/cipherpay-mark.png" alt="Nembo ya CipherPay" class="processor-logo" />
- **Aina ya Usaidizi**: Fedha za faragha (Orchard, kupitia Unified Addresses)
- **Maelezo**: Pokea Zcash kwa dakika chache, haihifadhiwa na mtu mwingine, hakuna data ya mnunuzi, hakuna mtu wa kati.
- **URL**: [CipherPay](https://www.cipherpay.app)
<img src="/content-images/cipherpay-mark.png" alt="Nembo ya CipherPay" width="200" hidden />

Unaipa CipherPay ufunguo wa kutazama pekee, kwa hivyo malipo huenda moja kwa moja kwenye pochi yako na huduma hiyo haishikilii fedha. Hutumia anwani mpya kwa kila ankara.

Orchard pekee. Hakuna Sapling wala usaidizi wa uwazi, ingawa README ya hazina inataja Sapling.

Gharama ni 1% kwa kila malipo, na hakuna gharama kabisa ukiendesha huduma hiyo mwenyewe. Mfumo mzima una msimbo huria, kama programu-tumizi ya Rust yenye SQLite au kama taswira ya Docker. Hakuna KYC, na wanunuzi hawahitaji akaunti.

Miunganisho inajumuisha Shopify, WooCommerce, REST API, ukurasa wa malipo unaopangishwa, viungo vya malipo na QR ya malipo ya ana kwa ana.

Mambo mawili ya kuzingatia. Ilizinduliwa Februari 2026 na hakuna ukaguzi wa usalama uliochapishwa. Pia, kwenye mpango unaopangishwa, mwendeshaji hushikilia ufunguo wako wa kutazama, kwa hivyo anaweza kuona malipo yako. Kujihifadhi kwenye seva yako huondoa hali hiyo. Malipo ya faragha pia ni ya mwisho, kwa hivyo ili kurejeshewa fedha mnunuzi anahitaji kukupa anwani.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

---

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) <img src="/content-images/btcpay-mark.png" alt="Nembo ya BTCPay Server" class="processor-logo" />
- **Aina ya Usaidizi**: Fedha za faragha pekee (Sapling, Orchard, Unified Address)
- **Maelezo**: BTCPay Server ni kichakataji cha malipo ya sarafu za kidijitali chenye msimbo huria, kinachohifadhiwa kwenye seva yako.
- **URL**: [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)
<img src="/content-images/btcpay-mark.png" alt="Nembo ya BTCPay Server" width="200" hidden />

Chaguo bora zaidi kwa udhibiti wa fedha. Backend ya pochi yake hutazama pekee na haina seed wala ufunguo wa siri, kwa hivyo hata seva ikivamiwa haiwezi kutumia fedha zako.

Inatumia fedha za faragha pekee, zikiwemo Sapling, Orchard na Unified Addresses. Hakuna chaguo mbadala la uwazi, kwa hivyo usipange kutegemea hilo.

Ili kuisakinisha, unahitaji fork ya btcpay-zcash Docker kwenye tawi la feat/zec, pamoja na ufunguo wa kutazama uliohamishwa kutoka kwenye pochi kama Zkool au Zingo. Kwa chaguomsingi, huwasiliana na lightwalletd ya mbali, au unaweza kuendesha Zebra na lightwalletd mwenyewe.

Kizuizi kimoja cha kujua: programu-jalizi hutumia pochi moja ya Zcash kwa kila duka kwenye tukio moja, kwa hivyo usiiendeshe kwenye seva inayotumiwa na wengine. Pochi tofauti kwa kila duka zinafanyiwa kazi.

Programu yenyewe haina ada. Unalipa ada za mtandao za Zcash na gharama zozote za upangishaji.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

---

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)
- **Aina ya Usaidizi**: Fedha za faragha pekee (Sapling na Orchard)
- **Maelezo**: Kichakataji cha Zcash payment cha bure, kinachohifadhiwa kwenye seva yako kwa wafanyabiashara wa mtandaoni; kinaendeshwa kama kontena la Docker au kupachikwa kama crate ya Rust.
- **URL**: [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

Kichakataji cha bure chenye msimbo huria (MIT), kilichoundwa na Andrew Arnott, ambaye tayari anakitumia kupokea malipo halisi katika programu yake mwenyewe.

Hushikilia tu ufunguo wa kutazama unaoingia (UIVK). Kinaweza kuona malipo yakiingia lakini hakiwezi kuyatumia, kwa hivyo hata seva ikivamiwa haiwezi kuhamisha fedha zako. Ufunguo hubaki kwenye seva yako, kwa hivyo hakuna kampuni inayoweza kuona malipo yako pia.

Kila malipo hupata anwani mpya ya jumla iliyo na vipokezi vya Sapling na Orchard, bila kipokezi cha uwazi. Malipo huenda moja kwa moja kwenye pochi yako.

Hakuna ada, akaunti wala kipimo cha matumizi. Unalipa ada za mtandao za Zcash na gharama ya upangishaji wako.

Lazima ihifadhiwe kwenye seva yako: kontena moja la Docker, au crate ya Rust ndani ya programu ambayo tayari unaendesha. Husoma mnyororo kutoka kwenye seva ya lightwalletd unayoichagua, kwa hivyo huhitaji full node.

Kuiweka kunahitaji msimbo, si programu-jalizi. Wakati wa malipo, tovuti yako huomba anwani ya malipo na msimbo wa QR kutoka kwenye huduma hiyo, nayo huiarifu tovuti yako fedha zinapowasili kupitia webhooks zilizotiwa saini. Kuna mteja wa npm wa backend za JavaScript na TypeScript, na [duka la mfano](https://github.com/nerdcash/zcash-payment-demo-store) lenye msimbo huria la kunakili. Hakuna programu-jalizi ya Shopify wala ya WooCommerce, kwa hivyo unahitaji kudhibiti msimbo wa tovuti yako au kuwa na msanidi programu anayeudhibiti.

Mambo ya kuzingatia. Ni mpya: hazina ilianzishwa Juni 2026, mteja wa npm uko kwenye toleo la 0.1, bado hakuna matoleo yaliyotambulishwa, na hakuna ukaguzi wa usalama uliochapishwa. API yake haina mfumo wake wa kuingia, kwa hivyo iweke kwenye mtandao binafsi na usiwahi kuifungua kwa intaneti. Na kama ilivyo kwa malipo yoyote ya faragha, ili kurejeshewa fedha mnunuzi anahitaji kukupa anwani.

**Ilithibitishwa mara ya mwisho:** 2026-11-01

---

## [PetraPay](https://www.petrapay.xyz)
- **Aina ya Usaidizi**: Fedha za faragha pekee (Orchard)
- **Maelezo**: Lango la malipo lisilohifadhi fedha za wateja ambapo wateja hulipa kwa tokeni zozote kati ya zaidi ya 190 na mfanyabiashara hupokea ZEC za faragha.
- **URL**: [PetraPay](https://www.petrapay.xyz)

Wateja hulipa kwa USDC, ETH, SOL, BTC au tokeni nyingine, na ubadilishaji wa NEAR Intents hupeleka ZEC za faragha kwenye pochi yako. Wateja wanaweza pia kulipa ZEC za faragha moja kwa moja kwa kutumia QR ya ZIP-321. PetraPay inasema haishikilii kamwe fedha wala funguo, na nyaraka zake pamoja na msimbo wenye leseni ya MIT vinathibitisha hilo.

Unaipa bwawa la anwani za jumla kutoka kwenye pochi yako, na kila ankara au malipo hutumia anwani mpya. Haiombi kamwe ufunguo wa kutazama. Hukubali tu anwani zenye kipokezi cha Orchard na hukataa anwani za Sapling pekee na za uwazi.

Unaweza kuuza kupitia ankara, viungo vya malipo vinavyoweza kutumiwa tena, ukurasa wa malipo unaopangishwa, kitufe cha npm cha “Lipa kwa PetraPay”, REST API yenye webhooks zilizotiwa saini, au programu ya malipo ya Android yenye uchapishaji wa risiti. Akaunti ni funguo zinazotokana na kifungu cha maneno 12 kinachohifadhiwa kwenye kivinjari, kwa hivyo hakuna barua pepe, nenosiri wala KYC. Unaweza pia kuendesha tukio lako mwenyewe.

Mfanyabiashara hupokea kiasi kamili cha malipo ya bidhaa. Ada za ubadilishaji na mtandao zimejumuishwa kwenye bei inayoonyeshwa kwa mteja, na tukio linalopangishwa linaweza kuongeza ada ya jukwaa ambayo huonyeshwa kwenye bei hiyo.

Mambo ya kuzingatia. Ni mpya: hazina ilianzishwa Septemba 2026 na kifurushi cha npm kiko kwenye toleo la 0.1.0. Sehemu ya ubadilishaji huonekana hadharani kwenye mnyororo wa mlipaji na kwenye kichunguzi cha NEAR Intents, lakini mpokeaji wa faragha wa matumizi moja huzuia malipo yako kuunganishwa. README yake inasema malipo ya Orchard yalijaribiwa kwa nukuu za bei za moja kwa moja lakini bado hayajajaribiwa kwa malipo kamili yaliyofadhiliwa kutoka mwanzo hadi mwisho. Hakuna ukaguzi wa usalama uliochapishwa. Na kama ilivyo kwa malipo yoyote ya faragha, ili kurejeshewa fedha mnunuzi anahitaji kukupa anwani.

**Ilithibitishwa mara ya mwisho:** 2026-12-09

---

## [ZGo](https://zgo.cash/) <img src="/content-images/zgo-prp2-497679039b.webp" alt="Nembo ya ZGo" class="processor-logo" />
- **Aina ya Usaidizi**: Fedha za faragha (Sapling na Orchard)
- **Maelezo**: ZGo ni jukwaa la malipo ya kielektroniki ambalo huunganisha mteja wako moja kwa moja nawe bila wahusika wengine kuhusika.
- **URL**: [ZGo](https://zgo.cash/)
<img src="/content-images/zgo-prp2-497679039b.webp" alt="Nembo ya ZGo" width="200" hidden />

Kaunta ya malipo unayoendesha kwenye kivinjari, ili kompyuta mpakato, tableti au simu iwe sehemu ya kukamilishia malipo. Pia kuna programu-jalizi ya WooCommerce na REST API. Iliundwa na Vergara Technologies na kufadhiliwa na Zcash Community Grants, ikiwemo uhamisho kutoka zcashd hadi Zebra.

Fedha hutoka kwa mteja moja kwa moja hadi kwenye pochi yako, bila mtu yeyote katikati.

Hutumia fedha za faragha, zikiwemo Sapling na Orchard kupitia Unified Addresses, na hufuata ZIP 321. Hakuna chanzo cha sasa kinachosema kwamba hushughulikia anwani za uwazi, kwa hivyo ukurasa huu haudai tena hivyo.

Huwezi kuihifadhi kweli kwenye seva yako. ZGo hukuendeshea miundombinu ya Zcash na haijachapisha mwongozo wa kuiweka. Msimbo uko hadharani kwenye seva ya Git ya msimamizi mwenyewe, ingawa nakala ya GitLab ambayo watu wengi huipata ni nakala ya zamani ya 2022.

Pia si bure. ZGo huuza vipindi vilivyolipiwa mapema na inahitaji kipindi cha Pro kwa WooCommerce, lakini ukurasa wa bei haupatikani kwa sasa, kwa hivyo hakuna bei iliyotajwa hapa.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

---

## [Flexa](https://flexa.co/) <img src="/content-images/flexa-mark.png" alt="Nembo ya Flexa" class="processor-logo" />
- **Aina ya Usaidizi**: Mteja hulipa kwa fedha za faragha, upande wa mpokeaji haujaandikwa
- **Maelezo**: Flexa ni mtandao wa malipo unaowawezesha wateja kutumia mali za kidijitali, zikiwemo Zcash, katika maduka ya rejareja kwa kutumia pochi wanazodhibiti wenyewe.
- **URL**: [Flexa](https://flexa.co/)
<img src="/content-images/flexa-mark.png" alt="Nembo ya Flexa" width="200" hidden />

Flexa si lango la malipo, kwa hivyo si mbadala wa huduma nyingine zilizo hapa. Mteja hufungua pochi inayotumia Flexa kama Zodl, huonyesha msimbo wa matumizi moja, kisha duka huuchanganua. Hakuna ankara ya ZEC wala programu-jalizi ya biashara ya mtandaoni.

Mteja huhifadhi sarafu zake mwenyewe hadi wakati wa kulipa. Wewe kama mfanyabiashara hupokei kamwe ZEC. Flexa hulipa kwa sarafu unayoichagua, kwa hivyo wao hushughulikia upande wa sarafu za kidijitali.

Tangazo la Flexa lenyewe linaeleza kuwa muunganisho wa Zcash unaruhusu kulipa kwa ZEC za faragha. Hakuna mahali palipochapishwa aina ya anwani ambayo Flexa hulipia.

Ada ni 1% kwa kila malipo, huku ubadilishaji na uhifadhi wa fedha vikijumuishwa bila gharama ya ziada.

Inafanya kazi Marekani na, tangu Julai 2026, katika nchi na maeneo 37 ya SEPA. Haijatajwa kama ZEC inaweza kutumiwa hasa barani Ulaya.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

---

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) <img src="/content-images/nowpayments-wordmark.png" alt="Nembo ya NOWPayments" class="processor-logo processor-logo-wide" />
- **Aina ya Usaidizi**: Uwazi pekee
- **Maelezo**: NOWPayments ni lango la malipo ya sarafu za kidijitali linalowawezesha wafanyabiashara kupokea Zcash payments na michango kwa urahisi.
- **URL**: [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)
<img src="/content-images/nowpayments-wordmark.png" alt="Nembo ya NOWPayments" width="200" hidden />

Hakuna usaidizi wa fedha za faragha. Nyaraka zao zinakuagiza kuweka anwani ya uwazi kwa Zcash, na ZEC ndilo sarafu pekee wanalolitaja kwa namna hiyo. Kila malipo unayopokea huonekana hadharani kwenye blockchain.

Kwa kawaida, huduma hii haihifadhi fedha za wateja. Maswali yao ya kawaida yanasema kuwa hawahifadhi fedha wala funguo za siri. Kuna salio la hiari la uhifadhi, kwa hivyo angalia mipangilio ya akaunti yako ikiwa unahitaji kuhakikisha.

Ada ni 0.5% kwa malipo ya moja kwa moja, au 1% kwa malipo ya sarafu nyingi, bei isiyobadilika au malipo ya “ada ilipwe na mtumiaji”, pamoja na ada za mtandao.

Inapatikana duniani kote isipokuwa mahali ambapo sheria inakataza. Huhitaji KYC ili kuanza kupokea sarafu za kidijitali, ila unahitaji KYC ili kutoa fedha za sarafu ya kawaida.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

---

## Plisio <img src="/content-images/plisio-wordmark.png" alt="Nembo ya Plisio" class="processor-logo processor-logo-wide" />

> **Tovuti haipatikani — ilikaguliwa tarehe 16 Desemba 2026.** plisio.net haipatikani tena katika DNS, kwa hivyo viungo vyake vimeondolewa kwenye ukurasa huu. Tovuti ilipokaguliwa mara ya mwisho, tarehe 12 Novemba 2026, ukurasa wake wa mwanzo ulisema kuwa malipo yanayoingia na kutoka yalisimamishwa kwa muda wakati kazi ya kurejesha huduma ikiendelea. Usitume fedha kwa Plisio isipokuwa mtoa huduma aweze kufikiwa tena na athibitishe kuwa malipo yameanza tena. Maelezo ya ada, udhibiti wa fedha na anwani yaliyo hapa chini yalikaguliwa mara ya mwisho tarehe 29 Julai 2026 na hayajathibitishwa tena.

- **Aina ya Usaidizi**: Uwazi (haujaandikwa)
- **Maelezo**: Plisio ni lango la malipo ya sarafu za kidijitali lililoorodhesha usaidizi wa Zcash. Uchakataji wa malipo ulisimamishwa na tovuti haipatikani kwa sasa; tazama notisi yenye tarehe hapo juu.
- **URL**: plisio.net (haipatikani kwa sasa)
<img src="/content-images/plisio-wordmark.png" alt="Nembo ya Plisio" width="200" hidden />

Ichukulie kuwa inahifadhi fedha za wateja. Matangazo ya Plisio yanadai kuwa haihifadhi fedha za wateja, lakini kurasa zake za usaidizi zinaeleza salio linaloshikiliwa kwenye jukwaa, hifadhi baridi na utaratibu wa kutoa fedha. Dai la kutohifadhi fedha za wateja halikuweza kuthibitishwa.

Plisio haisemi kamwe aina gani za anwani za Zcash hutumia, kwa hivyo chukulia kuwa ni za uwazi hadi mtu athibitishe vinginevyo.

Pochi ni ya bure, lango na API zina gharama ya 0.5%, na White Label ni 1.5%. White Label ni huduma yao inayopangishwa iliyopewa chapa nyingine, si huduma inayohifadhiwa kwenye seva yako.

Huhitaji KYC ili kupokea malipo, na hakuna orodha ya nchi zilizozuiwa iliyochapishwa.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

---

## [Binance Pay](https://pay.binance.com/en) <img src="/content-images/binancepay-mark.png" alt="Nembo ya Binance Pay" class="processor-logo" />
- **Aina ya Usaidizi**: Uwazi pekee, amana za fedha za faragha hukataliwa
- **Maelezo**: Binance Pay ni jukwaa la malipo ya sarafu za kidijitali linalotumia Zcash payments.
- **URL**: [Binance Pay](https://pay.binance.com/en)
<img src="/content-images/binancepay-mark.png" alt="Nembo ya Binance Pay" width="200" hidden />

Binance hukataa ZEC zinazotumwa kutoka kwenye anwani za faragha. Kukataliwa huko ndiko kulikofanya anwani za TEX ziundwe.

Huduma hii huhifadhi fedha kikamilifu. Malipo huhamishwa nje ya mnyororo kati ya pochi za Binance Pay, na unahitaji akaunti ya Binance iliyothibitishwa.

Uhamisho wa pochi kwenda pochi hauna ada, malipo kwa wafanyabiashara yanayotolewa yana ada ya 0.8% hadi kiwango cha juu cha 5 USD, na wafanyabiashara wa Mini Program hulipa 1%.

Angalia upatikanaji mahali ulipo kabla ya kuitegemea. Binance Pay haipatikani katika baadhi ya nchi na sekta, ZEC imeondolewa kwa watumiaji nchini Ufaransa, Hispania, Italia na Poland tangu 2023, na huduma katika EEA imeathiriwa chini ya MiCA.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

---

### Haipokei tena ZEC

Huduma hizi zote mbili ziliorodheshwa hapa awali. Orodha hai ya sarafu ya kila mtoa huduma ilikaguliwa tarehe 29 Julai 2026, na Zcash haipo tena kwa wote wawili.

**CoinPayments** haijaorodhesha ZEC kwenye orodha yake ya sarafu ya v2, orodha ya zamani wala API yake ya sarafu za sasa, na makala yake ya Zcash sasa inaelekeza kwenye ukurasa wa mwanzo.

**CoinGate** haijaorodhesha ZEC kwenye ukurasa wake wa sarafu zinazotumika wala kwenye API yake ya umma. Hakuna tangazo la kuondolewa lililotolewa, kwa hivyo sababu na tarehe hazijulikani.

Ikiwa mojawapo itaanza tena kutumia Zcash, iongeze tena kwa tarehe mpya ya uthibitishaji.

### Kudumisha usahihi wa ukurasa huu

Usaidizi wa sarafu za faragha hubadilika, kwa hivyo usahihi wa ukurasa huu unategemea ukaguzi wake wa hivi karibuni. Unapoukagua:

1. Angalia orodha ya sarafu au API ya mtoa huduma mwenyewe. Orodha za wahusika wengine zilikuwa zimepitwa na wakati kwa wasindikaji wote wawili walioondolewa hapo juu.
2. Angalia aina za anwani za Zcash zinazotumika. “Inatumia Zcash” kwa kawaida humaanisha anwani za uwazi pekee.
3. Sasisha tarehe ya uthibitishaji kwenye jedwali na katika sehemu ya mtoa huduma huyo.
