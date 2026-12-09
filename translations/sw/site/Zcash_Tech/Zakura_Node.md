<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zakura_Node.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zakura Node

Zakura ni utekelezaji wa full node wa Zcash, ulio huru na wa chanzo huria, ulioundwa kwa ajili ya kuongeza uwezo kadiri mahitaji yanavyoongezeka. Uligawanywa kutoka [Zebra](/zcash-tech/zebra-full-node) na kuendelezwa kupitia ushirikiano kati ya **Valar Group** na **Project Tachyon**, Zakura hutoa usawazishaji wa kasi zaidi kwa kiwango kikubwa, upunguzaji asilia wa block, na safu ya ulinganifu kwa vifaa [tools] vya zamani vya `zcashd`. Toleo la 1.0.0 lilitolewa Julai 15, 2026, na toleo la 1.7.0 (Oktoba 22, 2026) liliongeza usaidizi wa NU7. Matoleo mapya hutolewa mara kwa mara, kwa hivyo angalia matoleo ya [Zakura](https://github.com/zakura-core/zakura/releases) ili kupata toleo la sasa. Tangu wakati huo, matoleo yametolewa kwa kasi: toleo la 1.7.0 (Oktoba 22, 2026) liliwasha NU7 kwenye Mainnet, na mfululizo wa 1.8 ukafuata mwezi Novemba.

---

## Kwa Ufupi

- Zakura ni full node ya Zcash iliyoandikwa kwa Rust, iliyogawanywa kutoka Zebra na inayolingana nayo katika makubaliano.
- NU7 iliwashwa Novemba 6, 2026. Nodes za Mainnet zilihitaji Zakura 1.7.0 au toleo jipya zaidi, au Zebra 7.0.0 au toleo jipya zaidi.
- Upunguzaji asilia wa block na picha za mfumo zilizochapishwa hupunguza matumizi ya diski na muda wa kusawazisha, kulingana na takwimu za mradi wenyewe.
- Hali ya hiari ya ulinganifu huiga kiolesura cha zamani cha RPC cha zcashd.
- Usafirishaji wa majaribio wa P2P umezimwa kwa chaguo-msingi na bado haujaimarishwa kwa matumizi ya uzalishaji.

---

## Zakura ni Nini?

Zakura ni full node ya Zcash iliyoundwa tangu mwanzo ili iwe tayari kwa matumizi ya uzalishaji kwa kiwango kikubwa. Ingawa inalingana na Zebra katika makubaliano — ikimaanisha kuwa inathibitisha na kufuata kanuni zilezile za itifaki ya Zcash — Zakura inaleta maboresho makubwa ya uhandisi yanayolenga kurahisisha uendeshaji wa full node ya Zcash.

Mradi huu ni juhudi ya pamoja kati ya **Project Tachyon** (inayoongozwa na Sean Bowe, mmoja wa wahandisi asilia wa kriptografia wa Zcash) na **Valar Group** (inayoongozwa na Dev Ojha). Kwa pamoja, wanaangazia maboresho ya kizazi kijacho ya itifaki ya Zcash, na Zakura hutumika kama node rejea kwa kazi hiyo.

---

## Sifa Muhimu

### Usawazishaji wa Mnyororo [chain] wa Kasi Mara 5 Zaidi

Zakura husawazisha blockchain kwa kasi inayokaribia mara 5 zaidi ikilinganishwa na Zebra. Hii hurahisisha zaidi kwa waendeshaji wanaohitaji kuanzisha node haraka au kurejesha huduma baada ya kukatika.

### Kuanzisha Mfumo kwa Kutumia Picha

Zakura huchapisha picha za mnyororo zilizotayarishwa mapema ambazo hupunguza muda wa usawazishaji wa awali. Nyakati zilizo hapa chini ni takwimu za mradi wenyewe:

| Mbinu ya Bootstrap | Muda |
|-----------------|------|
| Picha ya kumbukumbu | ~37 dakika |
| Picha iliyopunguzwa | **Chini ya dakika 2** |
| Zebra (usawazishaji kamili) | ~saa 20 |

Picha zilizopunguzwa zina ukubwa wa takriban **11 GB**, na hivyo kuruhusu kuanzisha node kwa kasi mara **680** zaidi ikilinganishwa na kusawazisha kuanzia mwanzo wa mnyororo.

### Upunguzaji Asilia wa Block

Zakura inasaidia usanidi wa upunguzaji wa block, unaowawezesha waendeshaji wa node kubainisha kiasi cha historia ya mnyororo kitakachohifadhiwa. Hii hurahisisha kuendesha full node kwenye maunzi yenye nafasi ndogo ya kuhifadhi — jambo linalofaa kwa wathibitishaji, wasanidi programu [developers], na watoa huduma za miundombinu ambao hawahitaji historia yote ya mnyororo.

### Hali ya Ulinganifu wa RPC ya zcashd

Zakura ina hali ya ulinganifu inayoiga kiolesura cha zamani cha JSON-RPC cha `zcashd`. Pochi [wallet], masoko ya kubadilishana sarafu, na miunganisho iliyopo inayotegemea RPC za `zcashd` inaweza kutumia Zakura bila kuhitaji mabadiliko ya msimbo.

### Safu ya Majaribio ya Usafirishaji wa P2P

Zakura inajumuisha safu ya usafirishaji ya kizazi kijacho ya rika-kwa-rika, ambayo kwa sasa **imezimwa kwa chaguo-msingi**. Inapowashwa, inalenga:

- Kusambaza block kwenye mtandao kwa muda usiozidi 500 ms katika hali mbaya zaidi
- Kukusanya miamala kwenye mempool ili kusambaza miamala kwa ufanisi zaidi

FAILI YA README inaonya kuwa safu hii ina hatari zinazojulikana za mashambulizi ya kunyimwa huduma na bado haijaimarishwa kwa matumizi ya uzalishaji. Katika toleo la 1.7.0, ilihamia kwenye usafirishaji wa QUIC unaomilikiwa na Zakura (`zakura-quic`), na matoleo ya awali huunganishwa nayo kupitia itifaki ya zamani ya Zcash pekee.

Safu hii inaonyesha mapema maboresho ya baadaye ya kiwango cha mtandao wa Zcash yanayoendelezwa chini ya Project Tachyon.

### NU7 na Ironwood

Zakura inaoana na Ironwood (NU6.3), ambayo iliwashwa kwenye mainnet Julai 28, 2026. Toleo la 1.7.0, lililotolewa Oktoba 22, 2026, huwasha NU7 kwenye mainnet katika block 3,543,405. Kulingana na maelezo ya toleo, matoleo ya zamani husimama kimakusudi kabla ya NU7, na viambatisho vya zcashd-compat vya zamani huacha kufuata mnyororo wakati NU7 inapowashwa. Mwisho wa usaidizi wa Mainnet kwa mfululizo wa toleo lililotangulia ni block 3,640,098, unaokadiriwa kufikiwa Desemba 4, 2026 (UTC).

#### Kuboresha hadi Toleo la 1.7.0

Maelezo ya toleo yanaorodhesha mabadiliko yanayoweza kuzuia node kuanza. Yachunguze kabla ya kuboresha:

- `nat_traversal = true` na `qlog_dir` chini ya `[network.zakura]` sasa husababisha hitilafu wakati wa kuanzisha. Weka `nat_traversal` kuwa false au uiondoe.
- `tracing.endpoint_addr` imeondolewa. Badala yake, weka `tracing.filter` kabla ya kuanzisha.
- Muda ulioandikwa kwa wiki, miezi au miaka hukataliwa. Uandike kwa siku au vipimo vidogo zaidi.
- Safu za TOML zinazotumiwa kama sehemu za usanidi, kama vile `rpc = []`, hukataliwa.
- Maeneo ya kumbukumbu ya log hubadilika kutoka `iroh` hadi `zakura_quic`, kwa hivyo sasisha vichujio vya ufuatiliaji.
- Hifadhidata zilizopunguzwa hazihifadhi tena faharasa za anwani [address] za uwazi na za watumaji. Kwa hiyo, maombi ya salio la anwani, UTXO na historia hurudisha hitilafu ya wazi inayosema kuwa taarifa haipatikani. Uboreshaji wa hifadhidata hufanyika kwenye hifadhidata iliyopo, na programu za zamani haziwezi kufungua hali iliyoboreshwa.

Chanzo: Maelezo ya toleo la [Zakura v1.7.0](https://github.com/zakura-core/zakura/releases/tag/v1.7.0).

---

## Zakura Common: Kriptografia ya Pochi ya Kasi Zaidi

Mnamo Agosti 2026, timu ya Zakura ilitoa Zakura Common, mkusanyiko wa matoleo yaliyoboreshwa kwa kasi ya maktaba za kriptografia ambazo pochi na nodes za Zcash hutegemea. Zakura ilihamia kwenye mfumo mpya katika toleo la 1.3.0, na Vizor Wallet ni miongoni mwa pochi za kwanza kuujumuisha.

![Private Zcash payment: zk-SNARK verification 4 to 8 times faster, transaction building from over 3 seconds to under 200 ms, proof generation over 14 times faster on mobile, hashing 21 times faster, trial decryption 1.5 times faster, and open source libraries that need no protocol upgrade](/content-images/zakuracommonspeedups.webp)

Kulingana na vipimo vya utendaji vya Zakura wenyewe:

| Kitendo | Ongezeko la kasi |
|--|--|
| Uzalishaji wa thibitisho [proof] kwenye simu | Zaidi ya mara 14 (kompyuta ya mezani: zaidi ya mara 5) |
| Uhesabuji wa hash wa Sinsemilla | Zaidi ya mara 21 |
| Uthibitishaji wa zk-SNARK | Mara 4–8 |
| Usimbuaji wa majaribio | Zaidi ya mara 1.5 |

Kwa watumiaji, mabadiliko yanayoonekana zaidi ni muda wa kusubiri. Hapo awali, kuunda muamala wa faragha kulichukua zaidi ya sekunde 3 kwenye pochi. Kwa kutumia Zakura Common, katika hali nyingi kunaweza kuchukua chini ya ms 200. Huu ni muda ambao kifaa chako hutumia kuandaa muamala, si muda ambao mtandao huhitaji kuuthibitisha.

---

## Uhusiano wa Zakura na Nodes Nyingine za Zcash

Ulinganisho ulio hapa chini unafuata maelezo ya nodes yaliyotolewa na mradi wa Zakura wenyewe.

| | zcashd | Zebra | Zakura |
|--|--------|-------|--------|
| Lugha | C++ (iliyogawanywa kutoka Bitcoin) | Rust | Rust (iliyogawanywa kutoka Zebra) |
| Hali | Imepitwa na wakati | Inatumika | Inatumika (v1.0.0 Julai 2026; v1.8.8 Novemba 2026) |
| Kasi ya usawazishaji | Kiwango cha msingi | Rejea | Inakaribia kasi mara 5 zaidi (takwimu za mradi) |
| Upunguzaji wa block | Hapana | Hapana | Ndiyo |
| Kuanzisha kwa kutumia picha | Hapana | Hapana | Ndiyo (chini ya dakika 2) |
| P2P ya majaribio | Hapana | Hapana | Ndiyo (huwashwa kwa hiari) |

---

## Jinsi ya Kuanza

Chaguo za kupakua, picha za mfumo na nyaraka za usanidi zinapatikana katika:

- **Mwongozo wa kupakua na kusanidi:** [zakura.com/download](https://zakura.com/download/)
- **Picha za mnyororo:** [zakura.com/snapshots](https://zakura.com/snapshots/)
- **Msimbo chanzo:** [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- **Maelezo ya matoleo:** [github.com/zakura-core/zakura/releases](https://github.com/zakura-core/zakura/releases)

### Kuhudumia Pochi Nyepesi [light wallet]

Zakura si seva ya pochi nyepesi. Haitumii `CompactTxStreamer`, itifaki ya gRPC inayotumiwa na pochi nyepesi kama vile Zodl (zamani Zashi), kwa hivyo pochi haiwezi kuunganishwa moja kwa moja na `zakurad`. Ili kuhudumia pochi nyepesi, endesha mojawapo ya hizi mbele yake:

- [Zaino](/zcash-tech/zaino) (inayopendelewa)
- [lightwalletd](/zcash-tech/lightwallet-nodes)
- [Ztreamer](https://github.com/zcashlabs/ztreamer), kielekezaji faharasa na seva ya pochi nyepesi ya Zcash Labs, ambayo husoma data ya mnyororo kutoka kwenye node ya Zakura, iwe imejumuishwa katika mchakato wake yenyewe au iko kwenye kompyuta ya mbali na kuunganishwa kupitia JSON-RPC

gRPC ya kielekezaji faharasa yenyewe ya Zakura (`indexer_listen_addr` katika sehemu ya `[rpc]`, ikiwa imezimwa kwa chaguo-msingi) ni kiolesura tofauti: mitiririko ya block, mempool na ncha ya mnyororo kwa programu zinazoaminika unazojiendesha mwenyewe, wala si itifaki ya pochi nyepesi. Maandishi yasiyosimbwa kwa njia fiche yanaruhusiwa tu kwenye loopback, na anwani nyingine yoyote inahitaji TLS ya pande zote ([marejeo ya usanidi](https://github.com/zakura-core/zakura/blob/v1.8.7/crates/zakura-rpc/src/config/rpc.rs)).

### Kabla ya Kukiendesha

Kuna mambo machache katika maelezo ya toleo la 1.8 ambayo yanaweza kuwashangaza waendeshaji:

- **Matoleo huisha muda wake.** Kila toleo la Zakura lina urefu wa block wa mwisho wa usaidizi, na node ya Mainnet inayoliendesha husimama kwenye block hiyo. Matoleo ya 1.8.x “Yanaungwa mkono kwenye Mainnet hadi block 3,643,309, takriban Desemba 3, 2026”, huku maonyo ya kuboresha yakitolewa takriban siku 3 mapema ([v1.8.8](https://github.com/zakura-core/zakura/releases/tag/v1.8.8)). Angalia toleo jipya zaidi kabla ya tarehe hiyo, na usibakize toleo la zamani kwenye hati za hati au violezo vya uwekaji bila mpango wa kulisasisha.
- **Sharti la CPU ya x86-64 tangu toleo la 1.8.0.** Faili za programu zilizokusanywa za toleo na picha za Docker hutumia maagizo ya BMI2/ADX, yanayohitaji Intel Broadwell, AMD Zen au toleo jipya zaidi. Kwenye CPU ya zamani, `zakurad` huacha kufanya kazi wakati wa kuanzisha na kuonyesha hitilafu inayotaja viendelezi vinavyokosekana. Kusanya kutoka kwenye msimbo chanzo kwa kutumia `--features portable` ili kuiendesha kwenye mashine hizo ([v1.8.0](https://github.com/zakura-core/zakura/releases/tag/v1.8.0)).
- **Usanidi wa zamani uliotengenezwa na P2P asilia.** `zakurad generate` hapo awali iliandika `peer_memory_budget_bytes = 8589934592` (8 GiB). Tangu toleo la 1.8.3, thamani hiyo inaruhusu takriban nusu tu ya miunganisho ya P2P asilia, na thamani ya 4 GiB au chini yake haitaruhusu node inayoendesha P2P asilia kuanza. Ongeza `[network.zakura] peer_memory_budget_bytes` iwe angalau 15 GiB, au futa mstari huo ili kutumia thamani mpya ya msingi ya 15 GiB ([v1.8.3](https://github.com/zakura-core/zakura/releases/tag/v1.8.3)).
- **Vifaa vya hali vimehamishiwa ndani ya `zakurad`.** Tangu toleo la 1.8.3, programu za `zakura-prune-state` na `zakura-rollback-state` za kujitegemea hazitolewi tena, hata katika Docker. Badala yake, tumia `zakurad prune-state` na `zakurad rollback-state`. Vinatumia hoja zilezile lakini hupakia `zakura.toml`, kwa hivyo pitisha `--cache-dir` ili kubainisha saraka maalum ya hali.

---

## Kurasa Zinazohusiana

- [Zebra Full Node](Zebra_Full_Node.md) — full node ya Zcash iliyokuwa chanzo cha Zakura
- [Zaino Indexer](Zaino.md) — kielekezaji faharasa kinachotumia Rust na kusoma data ya mnyororo kutoka kwa mthibitishaji wa Zebra
- [Full Nodes](/zcash-tech/full-nodes) — muhtasari wa chaguo za full node za Zcash
- [Lightwallet Nodes](Lightwallet_Nodes.md) — njia mbadala za wateja wepesi

## Rasilimali

- [Utangulizi wa Zakura — tangazo](https://zakura.com/announcements/introducing-zakura/)
- [Zakura GitHub](https://github.com/zakura-core/zakura)
- [Tovuti ya Zakura](https://zakura.com/)
- [Zakura kwenye X/Twitter](https://x.com/ZakuraZcash)
- [Project Tachyon](https://electriccoin.co/blog/)
- [Zakura Tangazo la Common](https://zakura.com/announcements/zakura-common/)
