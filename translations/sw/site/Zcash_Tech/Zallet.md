<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zallet

Zallet ni pochi ya full-node Zcash iliyoandikwa kwa Rust. Inachukua nafasi ya pochi iliyokuwa imejumuishwa kwenye `zcashd`. Baada ya `zcashd` kufikia kusitishwa kwa usaidizi tarehe 18 Julai 2026 katika urefu wa block 3417100, majukumu ya makubaliano na pochi yaligawanywa: **Zebra** au **Zakura** huthibitisha mnyororo, na **Zallet** huhifadhi funguo, huchanganua madokezo, na hutoa JSON-RPC ya pochi.

Zallet kwa sasa iko katika **beta**. Haijakaguliwa kikamilifu. Mabadiliko yanayovunja uoanifu yanaweza kuhitaji ufute pochi na uunde nyingine upya. Usiichukulie kama hifadhi ya fedha ya uzalishaji kwa kiasi kikubwa cha ZEC bila kusoma maonyo ya usalama katika [Kitabu cha Zallet](https://zcash.github.io/zallet/).

---

## Kwa ufupi

- Zallet ni **pochi ya RPC ya full-node**, si pochi nyepesi ya simu wala node ya makubaliano.
- Inachukua nafasi ya nusu ya pochi ya `zcashd`. Nusu ya node ni [Zebra](/zcash-tech/zebra-full-node) au [Zakura](/zcash-tech/zakura-node).
- Imeandikwa kwa **Rust**, ina leseni mbili za MIT / Apache-2.0, na inadumishwa katika [zcash/zallet](https://github.com/zcash/zallet).
- Toleo la hivi punde lililochapishwa: **v0.1.0-beta.4** (2 Novemba 2026). Linafuata [NU7](NU7.md) na linahitaji `zebrad` **7.0.0 au toleo la baadaye**.
- Husoma data ya mnyororo kupitia backend moja, **zebra**: `ReadStateService` dhidi ya saraka ya hali ya `zebrad` kwenye kifaa kilekile, pamoja na JSON-RPC ya Zebra. Backend ya Zaino iliondolewa katika v0.1.0-beta.4.
- Hutoa sehemu ndogo ya **JSON-RPC inayooana na zcashd**. Baadhi ya mbinu zilibadilika; baadhi ziliachwa kimakusudi.
- Nyenzo za funguo husimbwa fiche kila wakati kwa **age**. Historia ya miamala, anwani, na funguo za kutazama huhifadhiwa bila usimbaji fiche katika `wallet.db`.
- Husambazwa na programu mbili za utekelezaji katika jalada moja lililosainiwa: `zallet` (kianzishi) na `zallet-zebra`. **Linux pekee** kwa kusawazisha pochi: hakuna backend ya mnyororo inayotumika kwenye macOS au Windows bado.
- `zallet backup` (imeongezwa katika beta.4) huchukua picha ya hali thabiti ya pochi inayoendesha au iliyosimamishwa.
- Nyaraka rasmi: [Kitabu cha Zallet](https://zcash.github.io/zallet/).

---

## Kwa nini Zallet ipo

`zcashd` ilijumuisha node ya makubaliano iliyotokana na Bitcoin Core na pochi katika mchakato mmoja. Muundo huo haupo tena.

| Jukumu | Mfumo wa zamani | Mfumo wa sasa |
|------|-----------|---------------|
| Makubaliano / P2P | `zcashd` | Zebra (`zebrad`) au Zakura |
| Pochi / funguo / salio | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Kielezo cha light-client | `lightwalletd` | Zaino au `lightwalletd` |

Kutenganisha pochi na node kunamaanisha kwamba:

- Programu ya node inaweza kubadilishwa (Zebra dhidi ya Zakura) bila kuhamisha funguo.
- Kuchanganua pochi na mamlaka ya kutumia pesa hukaa katika mchakato unaoweza kufungwa kando.
- Semantiki za RPC zinaweza kubadilika kuelekea akaunti 32 za ZIP, Anwani Zilizounganishwa, na PCZT badala ya kubaki zimeganda kwenye mambo ya kipekee ya `zcashd`.

Zallet ndiyo pochi iliyokusudiwa kwa waendeshaji waliokuwa wakiendesha `zcashd` kama pochi moto, backend ya soko la kubadilishana sarafu, chanzo cha sarafu za bure, au pochi ya malipo ya uchimbaji.

---

## Hali

Zallet iko katika **beta**. Zallet v0.1.0-beta.2 (28 Julai 2026) imeorodheshwa kuwa ina uwezo wa Ironwood katika kifuatiliaji cha pochi cha Jukwaa la Jumuiya ya [Zcash](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Kifuatiliaji hicho wala Kitabu cha Zallet hakitaji NU7.

Hiyo ina maana gani kiutendaji:

- Mabadiliko yanayovunja uoanifu yanaweza kujumuishwa katika beta yoyote. Huenda ukalazimika kufuta saraka ya data na kuanza upya.
- Si kila RPC ya pochi ya `zcashd` imehamishwa.
- Semantiki za baadhi ya mbinu zilizohamishwa zinatofautiana na za `zcashd`. Miunganisho lazima isome [ukurasa wa semantiki zilizobadilishwa](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Crate bado zinatengenezwa na hazijakaguliwa kikamilifu.
- Zallet **si** maktaba ya Rust. Hakuna dhamana ukitegemea maktaba hiyo.

Tuma maoni kupitia masuala ya [GitHub](https://github.com/zcash/zallet/issues/new) au kituo cha `#wallet-dev` kwenye [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

Awamu thabiti ya baadaye imepangwa mara tu kiolesura cha RPC kilichokusudiwa kitakapokuwepo. Kisha wapigaji wa RPC watatarajiwa kuhamia kwenye mbinu za Zallet, zikiwemo tofauti za kisemantiki zilizoandikwa kwenye nyaraka.

---

## Muundo

Zallet imegawanywa katika maeneo ya kazi ya Cargo ili kila backend ya mnyororo iweze kufuatilia grafu yake ya vitegemezi. Tangu v0.1.0-beta.4, backend ya zebra pekee ndiyo inasambazwa.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Programu zote mbili hufungua `wallet.db` ileile. Hadi v0.1.0-beta.3 kulikuwa pia na backend ya `zallet-zaino`. Ikiwa `zallet.toml` yako inasema `backend = "zaino"`, ibadilishe iwe `backend = "zebra"`. Hifadhidata ya pochi haihitaji kuhamishwa, na folda ya zamani ya `zaino` katika saraka ya data inaweza kufutwa.

Backend ya zebra husoma hifadhidata ya hali ya `zebrad` moja kwa moja, kwa hiyo inahitaji `zebrad` iliyoundwa kwa kipengele cha `indexer`, na saraka yake ya hali **kwenye kifaa kilekile**. Zallet iliyo kwenye kontena moja ikiwasiliana na `zebrad` iliyo kwenye kontena jingine kupitia mtandao haina usanidi unaoungwa mkono hadi backend inayotumia mtandao pekee itakapopatikana ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Usambazaji wa kawaida:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet ni **pochi ya full-node**: inahitaji node ya ndani inayothibitisha. Si light client. Kwa pochi nyepesi na seva za compact-block, angalia [Zaino](/zcash-tech/zaino) na [Node za Lightwallet](/zcash-tech/lightwallet-nodes).

Stack ya compose ya Zcash Foundation’s [Z3](https://github.com/ZcashFoundation/z3) huendesha Zebra + Zallet pamoja, ikiwa na chaguo la Zaino inayojitegemea kwa light client za nje. Picha zake zilizowekwa matoleo ni za kabla ya NU7 na Zallet beta.4: angalia [Stack ya Z3](Z3_Stack.md) kabla ya kuitumia.

---

## Akaunti, anwani, na funguo

Zallet imejengwa kwa akaunti 32 za ZIP, si akaunti fiche moja ya `zcashd`.

- Pochi inaweza kuhifadhi **maneno mengi ya ukumbusho ya BIP 39**. Kila kifungu cha maneno ya ukumbusho ni mzizi huru wa kutumia pesa, unaotambuliwa kwa **alama ya kidole ya seed** (`zip32seedfp1…`).
- **Akaunti** hutokana na seed kwa kutumia faharasa ya akaunti ya ZIP 32. Ndani ya kielelezo kimoja cha Zallet, pia huwa na **UUID** ya ndani. Utambulisho unaohamishika wa akaunti ni `(seedfp, account index)`.
- Anwani ni **Anwani Zilizounganishwa za ZIP 316**, zinazozalishwa kwa kutumia `z_getaddressforaccount`. Akaunti moja inaweza kuwa na anwani nyingi zilizotofautishwa; wapokeaji wa faragha hawawezi kuunganishwa kwenye mnyororo.
- Funguo za kutumia pesa zilizoingizwa (`z_importkey`) na anwani za kutazama pekee (`z_importaddress`) huwa akaunti za UUID ambazo hazijafunikwa na kifungu chochote cha maneno ya ukumbusho.
- Funguo za kutazama zinaweza kuhamishwa na kuingizwa (`z_exportviewingkey`, `z_importviewingkey`), ikiwemo funguo za kutazama kamili zilizounganishwa na funguo za kutazama zinazoingia.

`getnewaddress` haijatekelezwa. Tumia `z_getnewaccount` na `z_getaddressforaccount`.

Ikiwa `keystore.require_backup` imewashwa (aina iliyohamishwa ya `zcashd` ya `walletrequirebackup`), Zallet hukataa kupata mamlaka mpya ya kutumia pesa kutoka kwenye kifungu cha maneno ya ukumbusho ambacho chelezo yake haijathibitishwa.

---

## Usimbaji fiche na nakala rudufu

Nyenzo za funguo **husimbwa fiche kila wakati**. Hakuna hali isiyosimba fiche wala RPC ya `encryptwallet` — mbinu hiyo ya `zcashd` haikuwahi kuungwa mkono kikamilifu.

- Usanidi huunda utambulisho wa **age**, njia yake chaguomsingi ni `{datadir}/encryption-identity.txt`.
- Maneno ya ukumbusho na funguo za kutumia pesa zilizoingizwa huhifadhiwa kama maandishi yaliyosimbwa fiche ya age katika `wallet.db`.
- Sehemu nyingine ya hifadhidata **haijasimbwa fiche**. Historia, anwani, na funguo za kutazama zinaweza kusomwa mtu akipata faili.
- Utambulisho unaweza kufungwa kwa kauli ya siri (`generate-encryption-identity -p`). Fungua kwa RPC ya `walletpassphrase`; funga kwa `walletlock`.
- Ukipoteza faili ya utambulisho au kauli yake ya siri, funguo za kutumia pesa haziwezi kurejeshwa. Hifadhi nakala ya utambulisho, kila kifungu cha maneno ya ukumbusho na (kikiwa kimesimbwa fiche kando) nakala yoyote ya `wallet.db` unayohifadhi.

Kunakili `wallet.db` kwa mkono wakati Zallet inaendelea si njia salama ya kuhifadhi nakala rudufu: SQLite inaweza kuharibika wakati wa kunakili. Tangu v0.1.0-beta.4, tumia amri ya [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Huandika picha ya hali thabiti ya miamala na iliyokaguliwa uadilifu ya pochi inayoendesha au iliyosimamishwa. Ukiipa saraka, huipa faili jina `zallet-wallet-backup-<UTC time>.db`, na haiandiki kamwe juu ya faili iliyopo. Hushindwa kwa uwazi baada ya dakika kumi ikiwa uandishi wa pochi unaoendelea (kwa mfano wakati wa usawazishaji wa awali) utaendelea kuanzisha upya kunakili: jaribu tena baadaye au simamisha pochi kwanza. Nakala rudufu **haijumuishi** faili ya utambulisho wa age. Hifadhi nakala ya faili hiyo mara moja na iweke mbali na nakala rudufu za hifadhidata, kwa sababu mtu yeyote aliye na vyote viwili anaweza kusimbua funguo.

---

## JSON-RPC

Zallet hutekeleza sehemu ndogo ya RPC za pochi za `zcashd` kupitia HTTP kwa uthibitishaji wa Basic. Ifunge kwenye loopback. Matumizi ya mbali yanapaswa kupitia handaki iliyosimbwa fiche. `rpc.allow_insecure_remote_bind` ipo na si salama.

Tofauti muhimu kutoka `zcashd`:

- Sehemu za salio kwenye `getwalletinfo` hazina thamani. Tumia `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Ada hufuata **ZIP 317**. Hakuna `settxfee`.
- Ujenzi wa matumizi ya pesa unahamia kwenye **PCZT** (Miamala ya Zcash Iliyoundwa kwa Sehemu, ZIP 374). RPC za PCZT ziliongezwa katika mfululizo wa beta.
- **Kufuli la usawazishaji** la jumla huzuia RPC za salio na matumizi ya pesa wakati pochi inasawazishwa au inarejea kutoka kwenye mabadiliko ya mnyororo (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Mbinu zilizoachwa kimakusudi ni pamoja na `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, na `encryptwallet`. Njia mbadala zimeorodheshwa katika [Kitabu cha Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Mahitaji na matatizo yanayojulikana

Kutoka kwenye ukurasa wa kitabu cha [Zebra kuhusu Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Linganisha matoleo.** Zallet 0.1.0-beta.3 husoma umbizo la hifadhidata 28, ambalo Zebra 6.x huandika. Zebra 7.0.0 huandika umbizo la 29, kwa hiyo backend ya `zebra` ya beta.3 haiwezi kusoma hali yake (mwongozo wa kuboresha wa Zebra unasema kuwa backend ya `zaino` haiathiriwi). NU7 inahitaji Zebra 7.0.0 au toleo la baadaye, kwa hiyo angalia maelezo ya toleo la Zallet ili kujua toleo la Zebra linaloungwa mkono kabla ya kuboresha mojawapo.
- **Tumia kifaa kilekile.** Zallet husoma saraka ya akiba ya zebrad moja kwa moja, kwa hiyo lazima iendeshwe kwenye kifaa kilekile na zebrad. Backend ya mbali ni pendekezo tu ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Uundaji wa indexer.** zebrad lazima ijengwe kwa kipengele cha `indexer`. Programu za utekelezaji zilizotolewa na picha za Docker zilizochapishwa hazijumuishi kipengele hicho. Bila hicho, Zallet huanza lakini husoma kielezo tupu cha miamala ya kutumia pesa.
- **Weka indexer faraghani.** Huduma ya gRPC ya indexer haina uthibitishaji. Ifunge kwenye loopback (kitabu kinatumia 127.0.0.1:8230, huku JSON-RPC ikiwa kwenye 127.0.0.1:8232).
- **Backend.** Kitabu kinasema kuwa kuanzia toleo linalofuata baada ya beta.3, Zebra ndiyo backend pekee ya mnyororo ya Zallet. Backend ya Zaino iliyoelezwa hapa chini inatumika kwa beta.3 na matoleo ya awali.

---

## Kuanza

Njia rasmi za usakinishaji (vifurushi vya Debian, Docker, programu za utekelezaji zilizotolewa) ziko katika [mwongozo wa usakinishaji](https://zcash.github.io/zallet/guide/installation/index.html). Majalada ya matoleo yanaitwa `zallet-v<version>-linux-<amd64|arm64>.tar.gz` na yana `zallet` na `zallet-zebra`. Picha za Docker huchapishwa kama `zodlinc/zallet`.

Mtiririko wa chini kabisa wa kuunda pochi mpya:

```bash
# data directory; default is $HOME/.zallet
zallet -d /path/to/zallet/datadir example-config > /path/to/zallet/datadir/zallet.toml
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

Elekeza `[indexer]` kwenye ncha ya JSON-RPC ya ndani ya `zebrad` kwa kutumia `validator_address`. Hili linahitajika na halielekezwi chaguomsingi kwa localhost. Backend ya zebra pia inahitaji `[indexer.read_state_service]` na `zebrad` 7.0.0 au toleo la baadaye, iliyoundwa kwa kipengele cha `indexer`, ambayo saraka yake ya hali iko kwenye kifaa kilekile, ili Zallet iweze kusoma hali ya mnyororo moja kwa moja. `indexer.db_path` iliseti tu backend ya Zaino iliyoondolewa: sasa hupuuzwa pamoja na onyo.

Picha zinazoweza kujengwa upya kwa matokeo yaleyale zinaweza kuundwa kwa kutumia [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, hifadhi ya picha za kontena ya containerd, GNU Make).

---

## Kuhama kutoka zcashd

Hifadhi saraka ya data ya zamani ya `zcashd` hadi uthibitishe salio na ujaribu kurejesha pochi kutoka kwenye nakala rudufu.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` ipo tu katika miundo yenye kipengele cha `zcashd-import`. Kusoma `wallet.dat` kunahitaji `db_dump` kutoka **Berkeley DB 6.2**, toleo lililotumiwa na `zcashd`.

Maelekezo ya hatua kwa hatua kwa waendeshaji: [Mwongozo wa Kuhama: zcashd hadi Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Uhusiano wa Zallet na programu nyingine

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Ni nini | Pochi ya RPC ya full-node | Seva ya pochi inayotanguliza faragha | Pochi za watumiaji wa mwisho | Node ya makubaliano | Indexer / mbadala wa lightwalletd |
| Inachukua nafasi ya | Pochi ya `zcashd` | Si nakala ya `zcashd` inayoweza kutumika moja kwa moja | Programu za simu/kompyuta | Node ya `zcashd` | `lightwalletd` |
| Inahitaji node ya ndani | Ndiyo | Ndiyo (Zebra kwa chaguomsingi) | Hapana (light client) | Ndiyo yenyewe ndiyo node | Ndiyo |
| Uoanifu wa RPC za zcashd | Imeundwa kuwa njia ya uoanifu | Sehemu ndogo iliyochaguliwa tu | Haitumiki | Hali ya uoanifu wa sehemu / Zakura | API tofauti |
| Muundo wa uhifadhi wa funguo | Mwendeshaji huhifadhi funguo katika `wallet.db` | Seva inayoweza kurejeshwa kwa seed | Funguo kwenye kifaa cha mtumiaji | Hakuna pochi | Hakuna funguo |

Zallet na **zecd** zinaweza kutumika mbele ya Zebra. Chagua Zallet unapohitaji kiolesura cha pochi cha `z_*` na njia ya kuhama kutoka `wallet.dat`. Chagua zecd unapotaka seva inayotanguliza faragha ambayo haikusudiwi kabisa kuwa nakala ya `zcashd`.

Kuna bidhaa tofauti ya watumiaji katika [zallet.io](https://www.zallet.io/) inayotumia tena jina hilo. Programu hiyo si mradi huu.

---

## Kurasa zinazohusiana

- [Node Kamili](/zcash-tech/full-nodes) — Zebra, Zakura, na node ya zamani ya `zcashd`
- [Zebra Node Kamili](/zcash-tech/zebra-full-node) — backend chaguomsingi inayosomwa na node ya Zallet
- [Zakura Node](/zcash-tech/zakura-node) — node mbadala inayothibitisha
- [Zaino](/zcash-tech/zaino) — indexer na seva ya light-client (si tena backend ya Zallet tangu beta.4)
- [Stack ya Z3](Z3_Stack.md) — stack ya compose ya Zebra + Zallet
- [zecd](/zcash-tech/zecd) — muundo mwingine wa seva ya pochi unaotumia librustzcash
- [ZcashUsawazishaji wa Pochi](/zcash-tech/zcash-wallet-syncing) — jinsi pochi za faragha zinavyochanganua mnyororo
- [Funguo za kutazama](/zcash-tech/viewing-keys)

## Rasilimali

- [Kitabu cha Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet kwenye GitHub](https://github.com/zcash/zallet)
- [Matoleo](https://github.com/zcash/zallet/releases) · [Rekodi ya mabadiliko ya v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Semantiki zilizobadilishwa za JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [Mwongozo wa kuhamia wa ZecHub](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Mwongozo wa ZecHub Pi wa Raspberry (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (stack ya compose ya Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
