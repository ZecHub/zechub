<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>


# Zcash Node za Lightwallet

## Kwa Ufupi

* Watu wengi hutumia Zcash kupitia pochi nyepesi, ambayo haipakui blockchain nzima. Badala yake, huwasiliana na seva ambayo tayari imefanya kazi hiyo.
* Seva kadhaa za chanzo huria hutekeleza itifaki ya pochi nyepesi (`CompactTxStreamer` / ZIP-307):
  - **lightwalletd** (ya awali, Go) — ina historia ndefu zaidi ya matumizi; v0.7.0 (Desemba 2026) inaongeza usaidizi wa anwani za uwazi za NU8 / baada ya kompyuta za quantum.
  - **Zaino** (`zainod`, Rust) — kiashiria kilichojengwa kwa ulimwengu wa baada ya zcashd; mbadala wa moja kwa moja wa lightwalletd, sasa kinadumishwa na Umbriel Systems Ltd.
  - **ztreamer** (Rust, Zcash Labs) — kiashiria chenye utendaji wa juu kinachoendesha mtandao wa umma wa [fastz.cash](https://fastz.cash); kinaunga mkono Zakura iliyopachikwa au ya mbali.
  - **zingod** (Zingo Labs) — kiashiria cha uzalishaji chenye uwezo mkubwa wa kushughulikia data; mwisho wa umma uko kwenye `zec.global`.
  - **Zinder** (Zcash Foundation, alpha) — kiashiria cha kujipangia mwenyewe chenye adapta inayooana na lightwalletd na API yake yenye uwezo mpana zaidi.
  - **zero-indexer** (Shielded Labs) — kiolesura maalumu cha mbele kilichothibitishwa kinachokusanya na kuchanganya miamala ya mpaka wa bwawa (turnstile) kwa faragha ya ziada.
  - Nyinginezo (za majaribio au za awali): zebrad ya CompactTxStreamer asilia, lightwalletd-rs.
* Funguo zako haziondoki kamwe kwenye kifaa chako, na seva haiwezi kutumia pesa zako wala kusoma kiasi na jumbe zilizo ndani ya miamala iliyofichwa kikamilifu.
* Seva inaweza kujifunza anwani yako ya IP na muda wa shughuli zako — miamala ya faragha hulinda yaliyomo kwenye blockchain, lakini si muunganisho wako na seva.
* Tor huondoa kitambulisho cha IP; inapatikana kwenye pochi zilizojengwa kwa kutumia `zcash_client_backend`, na kwenye ZODL ni mpangilio katika Mipangilio ya Kina.
* ZODL ya Android (3.20.0 na matoleo mapya zaidi) pia huficha IP yako kwa chaguomsingi kwa kutumia muunganisho wa faragha kupitia [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http): relay huona IP yako lakini si maombi yako, huku lango la ZODL likiona maombi yako lakini si IP yako.
* Unaweza kubadilisha seva inayotumiwa na pochi yako au kuendesha seva yako mwenyewe. Seva zote zilizotajwa hapo juu ni za chanzo huria na husoma kutoka kwa full node (Zebra au Zakura).

## Maelezo ya Msingi

Watu wengi hutumia Zcash kupitia pochi nyepesi, ambayo haipakui blockchain nzima. Badala yake, huwasiliana na seva ambayo tayari imefanya kazi hiyo. Ukurasa huu unaeleza seva hizo ni nini, zinaweza na haziwezi kuona kukuhusu, jinsi ya kuelekeza muunganisho wako kupitia Tor, na jinsi ya kubadilisha seva inayotumiwa na pochi yako.

Programu kadhaa hutumika kwa kawaida kutoa huduma kwa pochi nyepesi leo. **lightwalletd** ndiyo huduma ya awali, iliyoandikwa kwa Go. **Zaino** ni kiashiria kipya zaidi kilichoandikwa kwa Rust, kilichojengwa kama sehemu ya kazi ya kusitisha matumizi ya zcashd. **ztreamer** ni kiashiria cha Rust chenye utendaji wa juu kutoka Zcash Labs kinachoendesha mtandao wa umma wa fastz.cash. **zingod** ni kiashiria cha uzalishaji kutoka Zingo Labs. **Zinder** ni kiashiria cha kujipangia mwenyewe cha Zcash Foundation (alpha). **zero-indexer** ni kiolesura maalumu cha faragha cha mbele kutoka Shielded Labs kwa miamala ya mpaka wa mabwawa. Chaguo za majaribio na za awali pia zipo (zebrad CompactTxStreamer asilia, lightwalletd-rs).

### Seva ya pochi nyepesi hufanya nini

Seva ya pochi nyepesi hukaa kati ya pochi yako na blockchain ya Zcash na huipa pochi mwonekano wa mnyororo unaotumia kipimo data kwa ufanisi. Hukufanyia mambo matatu.

Hutoa blocks fupi. Badala ya blocks nzima, hutuma umbo fupi lenye tu kile ambacho pochi inahitaji ili kutambua malipo yaliyotumwa kwa anwani yake ya faragha, kutambua matumizi ya madokezo yake, na kusasisha ushahidi wake.

Husambaza miamala yako. Unapotuma, pochi yako hukabidhi muamala uliokamilika kwa seva, ambayo huisambaza kwenye mtandao.

Hujibu maswali kuhusu mnyororo, kama vile urefu wake wa sasa na maelezo ya ada ambayo pochi yako inahitaji.

Pochi yako bado hufanya kazi ya faragha ndani ya kifaa chako. Huhifadhi funguo zako, hujaribu kusimbua blocks ili kupata madokezo yako, na huunda na kusaini miamala kwenye kifaa chako.

### Seva inaweza kuona na haiwezi kuona nini

Hili ndilo jambo ambalo ni rahisi kulielewa vibaya. Funguo zako haziondoki kamwe kwenye kifaa chako, lakini hilo halimaanishi kuwa seva haijifunzi chochote kukuhusu.

Rejeo hapa ni modeli ya vitisho ya programu ya pochi ya [Zcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html), ambayo inafaa kusomwa yote ikiwa unajali suala hili. Inaeleza aina kadhaa za washambuliaji. Aina muhimu kwa ukurasa huu ni mshambuliaji anayeweza kufuatilia trafiki kati ya pochi yako na intaneti, na kati ya seva na intaneti. Yeyote anayeendesha seva kiasili huwa katika sehemu ya nafasi hiyo, kwa sababu pochi yako huunganisha moja kwa moja kwake.

Anza na mambo yanayolindwa. Dhidi ya kila mshambuliaji katika modeli hiyo, hata yule aliyehujumu seva, mshambuliaji “hawezi kujifunza nyenzo zozote za funguo za kriptografia za mtumiaji (funguo za kutumia pesa, funguo za kutazama, maneno ya kurejesha pochi, n.k.)”, hawezi kuiba pesa zako, wala kukufanya utume pesa ambazo hukukusudia kutuma. Kiasi na jumbe zilizo ndani ya miamala iliyofichwa kikamilifu hubaki zimesimbwa fiche.

Kisha kuna mambo yasiyolindwa. Modeli ya vitisho inayataja haya kama udhaifu unaojulikana dhidi ya mshambuliaji anayefuatilia trafiki:

| Udhaifu | Jinsi |
|:--|:--|
| Kujua wewe ni nani | “Mshambuliaji anajua anwani ya IP ya mtumiaji, ambayo inaweza kumwezesha kujua utambulisho wake halisi” |
| Kukadiria ulipo | Kutafuta IP yako “katika hifadhidata ya maeneo ili kukadiria mahali walipo” |
| Kujua kwamba ulituma au kupokea muamala wa faragha na lini | Kutuma “hutumia kipimo data zaidi, jambo linaloonekana hata ingawa muunganisho umesimbwa fiche”. Modeli hiyo inabainisha kuwa kitendo cha kutuma na kupokea kinaonekana kwa seva yenyewe |
| Kuhesabu miamala mingapi umefanya kwa muda | Mifumo hiyo hiyo ya kipimo data, ikifuatiliwa kwa muda mrefu zaidi |
| Kubaini mifumo ya malipo inayojirudia | Kuchunguza nyakati ambazo shughuli hufanyika |
| Kubaini kama anwani ni yako | Mshambuliaji ambaye tayari anajua anwani “anaweza kutuma pesa kwa anwani hiyo na kufuatilia kama kuna ongezeko la ghafla la kipimo data” wakati pochi yako inapoipakua |

Modeli hiyo pia inabainisha kuwa hali ya kawaida huchukulia “uhusiano wa kuaminiana kati ya mtumiaji na mwendeshaji wa seva ya lightwalletd”.

Kwa hiyo, muhtasari wa kweli ni huu. Seva ya pochi nyepesi haiwezi kutumia pesa zako, wala haiwezi kusoma kiasi au jumbe katika miamala yako ya faragha. Inaweza kujifunza anwani yako ya IP na muda wa shughuli zako, na mambo hayo mawili kwa pamoja yanaweza kufichua mengi kuhusu mtu. Miamala ya faragha hulinda yaliyomo kwenye blockchain. Yenyewe haiwezi kuficha muunganisho wako na seva.

## Taswira / Mfano

Fikiria maktaba ya umma inayohifadhi kila gazeti lililowahi kuchapishwa. Full node ni msomaji anayechukua kumbukumbu yote ya magazeti kwenda nayo nyumbani. Pochi nyepesi ni msomaji anayemwomba mkutubi muhtasari wa kila siku badala yake — karatasi nyembamba yenye taarifa za kutosha tu kubaini kama kuna jambo linalomhusu.

Muhtasari huo umefungwa: mkutubi anautayarisha bila kuweza kusoma ni taarifa zipi zinazokuhusu, nawe unaufungua nyumbani kwa kutumia ufunguo wako mwenyewe. Huo ndio block fupi, na kufungua huko ni jaribio la kusimbua kwenye kifaa chako.

Lakini mkutubi bado anaona msomaji aliyeingia, saa aliyofika, na unene wa fungu alilotoka nalo. Huo ndio anwani ya IP na muda — vinaonekana kutoka kwenye dawati, haijalishi bahasha imefungwa vizuri kiasi gani. Tor ni sawa na kutuma mjumbe asiyejulikana: mkutubi bado anakabidhi fungu lilelile, lakini hajui tena linapelekwa nyumbani kwa nani.

## Maelezo ya Kina

### Kuelekeza kupitia Tor

Tor hutenganisha anwani yako ya IP na trafiki ya pochi yako, hivyo kuondoa kitambulisho chenye nguvu zaidi katika jedwali lililo hapo juu.

Usaidizi upo katika maktaba za Rust ambazo pochi nyingi za Zcash hujengwa juu yake. zcash_client_backend ina moduli ya Tor iliyojengwa juu ya [Arti](https://tpo.pages.torproject.net/core/arti/), ambayo ni utekelezaji wa Rust wa Tor, ili pochi iweze kuelekeza usawazishaji, usambazaji wa miamala, na utafutaji wa bei kupitia Tor bila kuhitaji kusafirisha kiteja tofauti cha Tor.

Wasanidi programu wa Zaino wanatoa hoja hiyo hiyo, wakirejelea modeli ya vitisho moja kwa moja: kuna “haja ya kutumia itifaki za usafirishaji zisizotambulisha watumiaji (kama vile Nym au Tor) ili kuficha utambulisho wa viteja dhidi ya seva za kuorodhesha za Zcash”.

Katika **ZODL**, Tor ni mpangilio katika Mipangilio ya Kina. Maelezo ya toleo la pochi yanaelekeza watumiaji kwenye hali ya muunganisho wa mikono “pamoja na kuwasha Tor katika Mipangilio ya Kina” ikiwa “wanapendelea kupunguza ufichuaji wa metadata”, na programu hutoa chaguo la kuwasha Tor kabla ya kurejesha pochi, wakati ambapo IP mpya ingehusishwa na historia nzima ya pochi bila hivyo.

Tahadhari mbili. Tor huficha IP yako dhidi ya seva, lakini haibadilishi kile ambacho seva hujifunza kutokana na maombi unayotuma. Uelekezaji wa onion huongeza ucheleweshaji, kwa hiyo usawazishaji huchukua muda mrefu zaidi. Kuendesha seva yako mwenyewe huepusha suala la kuaminiana kwa njia tofauti, kwa kuwa mwendeshaji ni wewe.

### Muunganisho wa faragha kupitia OHTTP

Tangu 3.20.0 (Novemba 2026), ZODL ya Android huunganisha kwenye seva zake kupitia [Oblivious HTTP](/zcash-tech/oblivious-http) kwa chaguomsingi. Pochi hufunga kila ombi kwa ajili ya lango la ZODL la OHTTP na kulituma kupitia relay inayoendeshwa na mwendeshaji huru. Relay huona anwani yako ya IP lakini si ombi; lango na lightwalletd iliyo nyuma yake huona ombi lakini huona anwani ya relay pekee. Hili hukulinda tu mradi waendeshaji wa relay na lango hawachanganyi rekodi zao, na linahusu seva za ZODL pekee, si seva maalumu utakayojichagulia.

### Seva za sasa za pochi nyepesi

Seva hizi zote hutekeleza (au zinalenga kutekeleza) huduma ileile ya gRPC iliyoainishwa katika hazina ya [lightwallet-protocol](https://github.com/zcash/lightwallet-protocol), au hukaa mbele ya seva inayotekeleza huduma hiyo. Pochi inayofanya kazi na mojawapo kwa kawaida hufanya kazi na nyingine pia; tofauti zinahusu utendaji, vipengele, ukomavu, nyongeza za faragha, na namna zinavyopata data ya mnyororo.

| Seva | Hali (Desemba 2026) | Mfumo wa nyuma | Maelezo |
|:--|:--|:--|:--|
| **lightwalletd** | Ya uzalishaji | JSON-RPC → Zebra / Zakura | Utekelezaji wa awali wa Go. v0.7.0 (Desemba 2026) inaongeza usaidizi wa NU8 (anwani za uwazi za PQ, uchanganuzi wa ZIP 248 v7). Lango chaguomsingi ni `:9067`. |
| **Zaino** (`zainod`) | Inaweza kutumika katika uzalishaji | JSON-RPC au hali ya Zebra kwenye mashine hiyo hiyo | Kiashiria cha Rust kutoka kwa timu ya Zingo. Matoleo ya hivi karibuni yapo karibu na 0.11.0. Usaidizi wa NU7 unapatikana kwenye tawi la `feat/nu7`. TLS huwashwa kwa chaguomsingi. Mbadala wa moja kwa moja wa lightwalletd. |
| **ztreamer** | Ya uzalishaji (fastz.cash) | Zakura iliyopachikwa au ya mbali | Kiashiria cha Rust chenye utendaji wa juu kutoka Zcash Labs. v0.2+ inaongeza hali ya mbali (kusawazisha kutoka nakala ya hali, mshirika, au Zakura ya mbali) na CompactTxStreamer ya P2P. Huendesha mtandao wa kikanda wa [fastz.cash](https://fastz.cash). |
| **zingod** | Ya uzalishaji | Validators + faharasa za ndani | Kiashiria cha Zingo Labs. Kina uwezo mkubwa wa kushughulikia data na kiko tayari kwa NU7. Mwisho wa umma ni `zec.global`. Itifaki sawa na ya lightwalletd. |
| **Zinder** | Ya awali / alpha | Faharasa yake + adapta | Kiashiria cha kujipangia mwenyewe cha Zcash Foundation. Huwasiliana na CompactTxStreamer kupitia adapta ya uoanifu (na kina API yake ya WalletQuery yenye uwezo mpana zaidi). Husoma kutoka Zebra au Zakura. Miisho ya umma yenye TLS inapatikana. |
| **zero-indexer** | Uzalishaji maalumu | Kiunganishi mbele ya seva iliyopo ya pochi nyepesi | Kiolesura cha mbele kilichothibitishwa cha Shielded Labs. Hukusanya na kuchanganya miamala ya mpaka wa mabwawa (turnstile) (uhamishaji wa Orchard na Sapling) ili mwendeshaji asiweze kuhusisha kwa urahisi IP na kiasi kilichofichuliwa. Anwani ya seva inayoweza kubadilishwa na pochi zinazoiunga mkono. |
| **zebrad asilia** | Ya majaribio | Ndani ya programu | CompactTxStreamer ndani ya Zebra yenyewe (iliunganishwa katikati ya 2026). Maandishi wazi pekee, hakuna TLS. Inafaa kwa muunganisho wa ndani / uendelezaji; haifai kufichuliwa kwa umma. |
| **lightwalletd-rs** | Beta | JSON-RPC ya zebrad au hali iliyowekwa pamoja | Uandishi upya wa Rust. TLS huwashwa kwa chaguomsingi. Haijakaguliwa; upangishaji wa umma ni mdogo. |

**Dokezo la NU8 (lilianza kutumika tarehe 17 Desemba 2026 kwenye block 3,685,000):** Seva na pochi zinahitaji masasisho ili kushughulikia anwani za uwazi za baada ya kompyuta za quantum na muundo mpya wa muamala. lightwalletd 0.7.0 ndiyo toleo rejea la uboreshaji; seva nyingine zinafuatilia mabadiliko hayo.

### Zaino, kiashiria cha Rust

[Zaino](/zcash-tech/zaino) ni kiashiria kilichoandikwa kwa Rust na timu ya Zingo, kilichoundwa kuchukua nafasi ya lightwalletd kama sehemu ya kazi ya kusitisha matumizi ya zcashd. Hutoa huduma kwa light clients, full clients, na wachunguzi wa blocks, kwa kusoma data ya mnyororo iliyohifadhiwa na full validator ya Zebra au Zakura.

Bado kinaendelezwa kikamilifu. Matoleo ya hivi karibuni (karibu na 0.11.0) yanaboresha utekelezaji wa kazi sambamba na kuongeza vipengele kama vile `GetStandardFee`. Usaidizi wa NU7 unapatikana kwenye tawi la `feat/nu7`. Kinalenga kudumisha uoanifu wa nyuma na lightwalletd inapowezekana, ili pochi ziweze kukielekezea bila kuandikwa upya. TLS huwashwa kwa chaguomsingi isipokuwa izimwe waziwazi.

Zaino ina ukurasa wake wenye michoro ya usanifu, kwa hiyo ukurasa huu unaeleza tu jukumu lake kama seva ya pochi nyepesi.

### ztreamer na fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer) ni kiashiria chenye utendaji wa juu cha Zcash na seva ya pochi nyepesi, kilichoandikwa kwa Rust na Zcash Labs. Kimeundwa kuwa na ucheleweshaji mdogo na uwezo mkubwa wa kushughulikia data, na kinaendesha mtandao wa umma wa viashiria wa [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) (uliotangazwa tarehe 19 Novemba 2026).

fastz.cash huendesha seva za kikanda pembezoni mwa mtandao (kwa sasa Frankfurt, London, Virginia, Oregon, São Paulo, Singapore, na Osaka). Kila eneo lina full node yake na faharasa ya ztreamer ya ndani. TLS hukatizwa kwenye node. Muda wa wastani uliopimwa hadi jibu la kwanza kwa ombi la GetLatestBlock ulikuwa takriban ms 35 duniani kote. Inaripotiwa kuwa usawazishaji wa safu za blocks ni hadi mara ~3 haraka kuliko lightwalletd za hivi karibuni, huku faharasa ikiwa ndogo (~18 GB) na hivyo kurahisisha matumizi ya maeneo mengine pembezoni.

Hali na mwisho ulio karibu zaidi: [status.fastz.cash](https://status.fastz.cash).

**Dokezo la faragha:** fastz.cash pia huendesha huduma ya wallet-pir ya Valar Group. Watumiaji wa Vizor wanaweza kuitumia leo kwa maombi ya faragha ya usawazishaji yanayopunguza metadata ambayo seva hujifunza kuhusu madokezo au safu zinazoombwa. Hii ni tabaka la ziada la faragha juu ya modeli ya kawaida ya vitisho vya pochi nyepesi iliyoelezwa hapo juu; haichukui nafasi ya Tor wala uchaguzi wa mwendeshaji.

ztreamer ni ya chanzo huria na inaweza kuendeshwa kivyake (node ya Zakura iliyopachikwa au hali ya mbali — kusawazisha kutoka nakala ya hali, mshirika mwingine wa ztreamer, au node ya Zakura ya mbali). Kama lightwalletd na Zaino, hutoa itifaki ya pochi nyepesi kupitia gRPC. Bado kinaendelezwa kikamilifu na kimewekwa kwa matumizi kama miundombinu ya uzalishaji na kama mazingira ya kujaribu maboresho ya baadaye ya itifaki ya pochi nyepesi. v0.2+ iliongeza hali ya mbali na usaidizi wa CompactTxStreamer ya P2P.

### zingod

[zingod](https://zingolabs.org/zingod/) ni kiashiria cha uzalishaji kutoka Zingo Labs. Hufuata validator mmoja au zaidi wanaoaminika (Zebra au Zakura), huunda faharasa zake na kutoa huduma ya kawaida ya gRPC ya CompactTxStreamer. Kina uwezo mkubwa wa kushughulikia data na kiko tayari kwa NU7. Mwisho wa umma ni `zec.global` (hali inapatikana kwenye [status.zec.global](https://status.zec.global)).

### Zinder

[Zinder](/zcash-tech/zinder) ni kiashiria cha Zcash cha kujipangia mwenyewe kilichoandikwa kwa Rust na kuchapishwa na Zcash Foundation. Husoma mnyororo mara moja kutoka full node ya Zebra au Zakura, huhifadhi mwonekano thabiti wake (uliowekwa kwenye “epoch”), na hutoa mwonekano huo kwa pochi, programu, na wachunguzi wengi kwa wakati mmoja.

Njia mbili za kuunganisha:

- Adapta inayoendana na lightwalletd inayowasiliana kwa `CompactTxStreamer`, ili pochi zilizopo za light ziweze kukielekezea bila mabadiliko ya msimbo.
- API ya gRPC ya Zinder yenye uwezo mpana zaidi ya `WalletQuery` kwa viteja vinavyohitaji uwezo zaidi.

Kwa sasa kiko katika hatua ya alpha. API asilia, mpangilio wa hifadhi, na topolojia ya uwekaji bado vinabadilika. Foundation huendesha miisho ya umma yenye TLS kwa adapta na API asilia. Funguo na uchanganuzi wa miamala ya faragha hubaki kwenye pochi.

Tazama ukurasa maalumu wa [Zinder](/zcash-tech/zinder) kwa usanifu, mahitaji (node ya archive, matoleo maalumu ya Zebra/Zakura), na usanidi.

### zero-indexer

[zero-indexer](https://github.com/ShieldedLabs/zero-indexer) ni kiolesura maalumu cha mbele kilichothibitishwa, kilichojengwa na [Shielded Labs](https://shieldedlabs.net). Si mbadala wa seva ya pochi nyepesi kwa matumizi ya jumla. Hukaa mbele ya seva iliyopo ya pochi nyepesi na kimeundwa kushughulikia tatizo maalumu la faragha la miamala ya mpaka wa mabwawa (“turnstile”).

Dokezo la faragha linapovuka mpaka wa bwawa (kwa mfano, linapohamishwa kutoka Orchard au Sapling), kiasi huonekana kwenye on-chain kwa makusudi ili turnstile iweze kuthibitishwa. Kwa hiyo, mwendeshaji wa seva ya kawaida ya pochi nyepesi anaweza kuhusisha anwani ya IP iliyotuma muamala na kiasi hicho kilichofichuliwa. zero-indexer hupunguza uhusiano huo:

- **Kiunganishi** kidogo (kinachoendeshwa katika mazingira ya utekelezaji yaliyothibitishwa) hukaa mbele ya seva ya kawaida ya pochi nyepesi.
- Kiunganishi hukabidhi miamala ya mpaka wa bwawa kwa **kitovu**.
- Kila ~blocks 60 (~dakika 25), kitovu huthibitisha na kuchapisha kundi hilo baada ya kulichanganya.
- Utafutaji wa miamala pia hupitia kwenye kitovu ili mwendeshaji asiweze kufuatilia kwa urahisi pochi inapopakua muamala ambao imetuma hivi punde.

Kiunganishi cha zero-indexer hutekeleza itifaki ileile ya pochi nyepesi (ZIP-307), kwa hiyo kwa pochi zinazoiunga mkono mabadiliko ni kutumia tu anwani tofauti ya seva. Mifano ya umma ni pamoja na `zero.zec.rocks:443` na `shield.fastz.cash:443`. Hali ya uthibitishaji huchapishwa kwenye [ZecBlock](https://zecblock.com/network/attestations).

Ni muhimu zaidi ikiwa unahamisha pesa kati ya mabwawa na unataka ulinzi zaidi dhidi ya mwendeshaji kuhusisha IP yako na kiasi kilichofichuliwa. Kwa usawazishaji na utumaji wa kawaida wa miamala ya faragha, ni hiari.

### Kuendesha seva yako mwenyewe

Chaguo lenye nguvu zaidi ni kuwa mwendeshaji wako mwenyewe, jambo linaloondoa kabisa suala la kuaminiana. Seva kuu za chanzo huria ni:

- [lightwalletd](https://github.com/zcash/lightwalletd) (Go)
- [Zaino](https://github.com/zingolabs/zaino) (Rust)
- [ztreamer](https://github.com/zcashlabs/ztreamer) (Rust)
- [zingod](https://zingolabs.org/zingod/) (Zingo Labs)
- [Zinder](/zcash-tech/zinder) (Zcash Foundation, alpha)
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) (Shielded Labs, kiolesura maalumu cha mbele)

Husoma kutoka kwa full validator, kwa hiyo utahitaji pia [Zebra](/zcash-tech/zebra-full-node) au Zakura. Miundo ya kawaida:

- Zebra au Zakura + lightwalletd
- Zebra au Zakura + Zaino
- Zakura (iliyopachikwa au ya mbali) + ztreamer
- Zebra au Zakura + zingod
- Zebra au Zakura + Zinder (pamoja na adapta yake ya lightwalletd)
- Seva iliyopo ya pochi nyepesi + kiunganishi cha zero-indexer (kwa faragha ya turnstile)

Seva za zec.rocks huwekwa kwa kutumia [Zcash Stack](/guides/zcash-stack), chati ya Helm ya chanzo huria na kifurushi cha Compose cha Docker kinachoendesha Zebra na lightwalletd (au Zaino) pamoja.

## Athari za Kiutendaji

### Orodha ya seva

Dashibodi ya [hosh.zec.rocks](https://hosh.zec.rocks/zec) hufuatilia seva za umma na hali yake, na ndipo pa kuangalia seva zinazofanya kazi kwa sasa. [status.zec.rocks](https://status.zec.rocks/) huonyesha hali ya huduma. Kwa mtandao wa fastz.cash, angalia [status.fastz.cash](https://status.fastz.cash). Kwa zingod, angalia [status.zec.global](https://status.zec.global).

Seva zilizoorodheshwa kwenye dashibodi za umma wakati wa kuandika:

| Seva | Maelezo |
|:--|:--|
| zec.rocks:443 | Vituo vya kikanda vimeorodheshwa pamoja nayo katika na.zec.rocks, eu.zec.rocks, ap.zec.rocks na sa.zec.rocks |
| zec-node.cakewallet.com:443 | Kwenye kikoa cha Cake Wallet |
<<<<<<< Updated upstream
| zec.0xrpc.io:443 | Inaendeshwa na 0xRPC, ambayo hutoa vituo vya umma bila malipo kwa minyororo kadhaa na huomba michango ili kugharamia uwezo |
| zaino.unsafe.zec.rocks:443 | Instansi ya Zaino. Zingatia jina la seva pangishi na ichukulie kuwa ya majaribio |
| testnet.zec.rocks:443 | Testnet, ikiwa na instansi ya testnet ya Zaino iliyoorodheshwa kwenye zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Mtandao wa umma wa ztreamer wa Zcash Labs. Angalia status.fastz.cash kwa vituo vya kikanda na hali yake. |
| zec.global | Kituo cha umma cha zingod cha Zingo Labs. Angalia status.zec.global. |
| zero.zec.rocks:443 | zero-indexer (Shielded Labs). Sawazisha kama kawaida; miamala ya turnstile ya Orchard/Sapling hutumwa kwenye kitovu cha pamoja kinachoichapisha ikiwa imekusanywa katika mafungu na kuchanganywa. Hali ya uthibitisho kwenye [ZecBlock](https://zecblock.com/network/attestations). |
| shield.fastz.cash:443 | Seva ya zero-indexer ya Zcash Labs, yenye muundo sawa na zero.zec.rocks. |
=======
| zec.0xrpc.io:443 | Inaendeshwa na 0xRPC, ambayo hutoa anwani za umma zisizolipishwa kwa minyororo kadhaa na huomba michango ili kugharamia uwezo |
| zaino.unsafe.zec.rocks:443 | Mfano wa Zaino. Zingatia jina la mwenyeji na ichukulie kuwa ya majaribio |
| testnet.zec.rocks:443 | Testnet, yenye mfano wa testnet wa Zaino ulioorodheshwa kwenye zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Mtandao wa umma wa ztreamer wa Zcash Labs. Angalia status.fastz.cash kwa anwani za maeneo na hali ya mtandao. |
| zero.zec.rocks:443 | Huendesha [zero-indexer](https://github.com/ShieldedLabs/zero-indexer): sawazisha kama kawaida; miamala ya Orchard huenda kwenye kitovu cha pamoja kinachochapisha miamala hiyo. Hali ya uthibitisho kwenye [ZecBlock](https://zecblock.com/network/attestations) |
| shield.fastz.cash:443 | Seva ya zero-indexer ya Zcash Labs, yenye muundo sawa na zero.zec.rocks |
>>>>>>> Stashed changes

Angalia dashibodi badala ya kutegemea orodha hii. Waendeshaji huja na kuondoka, na ukurasa kama huu hupitwa na wakati.

### Kubadilisha seva kwenye pochi yako

Inafaa kufanya hivi ikiwa ungependa kuchagua mwendeshaji unayemwamini, kusambaza shughuli kwa waendeshaji mbalimbali au kuelekeza kwenye seva yako mwenyewe.

Njia za menyu zilizo hapa chini zilikuwa sahihi ukurasa huu uliposasishwa, lakini violesura vya pochi hubadilika; kwa hiyo, zichukulie kama mwongozo badala ya njia kamili. Tafuta Mipangilio ya Kina au chaguo la seva.

#### ZODL

Hapo awali iliitwa Zashi. Gusa alama ya gia kwenye kona ya juu kulia, kisha Mipangilio ya Kina. Tor ipo kwenye skrini hiyo hiyo. ZODL pia hutoa njia ya mkato ya Kubadilisha seva wakati hitilafu ya usawazishaji inasababishwa na seva kuwa na toleo la zamani.

Kwenye Android tangu toleo la 3.20.0, skrini ya seva ina hali tatu za muunganisho: **Binafsi** (seva za ZODL kupitia OHTTP, chaguo-msingi), **Umma** (seva ya umma yenye kasi zaidi, hubadilishwa kiotomatiki) na **Mwongozo** (seva unayochagua, ikiwemo seva maalum). Seva maalum iliyowekwa kabla ya sasisho hubaki kama ilivyokuwa.

#### Zkool

Mrithi wa Ywallet, kutoka kwa msanidi programu yuleyule (Ywallet yenyewe haitunzwii tena na haiwezi kufuatilia mtandao baada ya Ironwood). Gusa alama ya gia (Fungua Mipangilio) iliyo juu ya skrini ya akaunti, kisha sehemu ya Seva ya Light Node. Kitufe cha orodha kando yake huchagua kutoka kwenye seva zinazojulikana, na swichi ya Direct / Tor / Nym / Proxy iliyo chini yake huweka jinsi pochi inavyounganisha.

#### Zingo

Gusa menyu ya mistari mitatu kwenye kona ya juu kushoto, kisha Mipangilio, halafu telezesha chini.

![Zingo server settings](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

Gusa menyu ya mistari mitatu kwenye kona ya juu kushoto, kisha Mipangilio, halafu Kina.

![eZcash server settings](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

Picha hizo za skrini zilipigwa Machi 2025, na programu zimetoa matoleo mapya tangu wakati huo, kwa hiyo huenda vitufe vimehamishwa.

## Makosa ya Kawaida

**Kudhani seva inaweza kusoma miamala yako**. Haiwezi. Funguo zako hubaki kwenye kifaa chako, na kiasi na jumbe zilizo ndani ya miamala iliyofichwa kikamilifu hubaki zimesimbwa fiche — hata kwa mshambuliaji aliyeivamia seva.

**Kuelewa “ya faragha” kuwa “muunganisho usiojulikana”**. Miamala ya faragha hulinda kinachowekwa kwenye blockchain. Anwani yako ya IP na muda wa shughuli zako ni tabaka tofauti, na seva huona hasa tabaka hilo.

**Kudhani Tor huondoa kila dalili**. Tor huficha anwani yako ya IP kutoka kwa seva, lakini haibadilishi kile seva inachojifunza kutokana na maombi unayotuma, na huongeza muda wa usawazishaji.

**Kuamini orodha ya seva iliyo kwenye ukurasa wa wiki**. Waendeshaji huja na kuondoka. Angalia [hosh.zec.rocks](https://hosh.zec.rocks/zec) na [status.fastz.cash](https://status.fastz.cash) ili kujua seva zinazofanya kazi kwa sasa kabla ya kuelekeza pochi yako kwenye seva yoyote.

## Muhtasari

Pochi nyepesi hukupa bwawa la faragha bila kutumia nafasi ya diski, jambo ambalo ni ubadilishanaji mzuri. Hakikisha tu unaelewa unachobadilishana. Seva haiwezi kuchukua fedha zako au kusoma kiasi chako cha faragha, lakini inaweza kuona anwani yako ya IP na wakati unapofanya muamala. Elekeza muunganisho kupitia Tor, chagua mwendeshaji wako kwa makini au endesha seva yako mwenyewe.

## Kurasa Zinazohusiana

- [Nani Anaweza Kuona Zcash Payment](/start-here/who-can-see-your-zcash-payment) — maelezo ya kiwango cha mwanzo kuhusu swali hilohilo.
- [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) — jinsi muunganisho binafsi wa ZODL unavyoficha anwani yako ya IP kutoka kwa seva zake, na jinsi unavyolinganishwa na Tor.
- [Mchunguzi wa Block Anaweza Kuona Nini](/zcash-tech/what-a-block-explorer-can-see) — kinachoonekana kwenye blockchain, tofauti na kinachoonekana kwenye seva.
- [Zaino](/zcash-tech/zaino) — michoro ya usanifu na jukumu pana la kielezo cha Rust.
- [Zinder](/zcash-tech/zinder) — kielezo cha alpha cha Zcash Foundation, kinachohudumia pochi nyepesi kupitia adapta inayooana na lightwalletd.
- [Zebra Full Node](/zcash-tech/zebra-full-node) — kithibitishaji ambacho seva ya pochi nyepesi husoma kutoka kwake.
- [Zakura Node](/zcash-tech/zakura-node) — full node mbadala (imetokana na Zebra, ikiwa na upunguzaji wa data na picha za hali).
- [Zcash Usawazishaji wa Pochi](/zcash-tech/zcash-wallet-syncing) — jinsi block fupi ambazo seva hutuma zinavyochakatwa na pochi yako.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — kielezo cha Rust chenye utendaji wa juu kinachotumiwa na mtandao wa fastz.cash.
- [zingod](https://zingolabs.org/zingod/) — kielezo cha uzalishaji cha Zingo Labs.
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) — kiolesura cha mbele kilichothibitishwa cha Shielded Labs kwa uhamishaji wa faragha kwenye mipaka ya bwawa.

**Ilisasishwa mwisho:** Desemba 2026
