<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zallet

Zallet ni pochi [wallet] ya full node Zcash iliyoandikwa kwa Rust. Inachukua nafasi ya pochi iliyokuwa imejumuishwa ndani ya `zcashd`. Baada ya `zcashd` kufikia mwisho wa usaidizi wake tarehe 18 Julai 2026, katika urefu wa block 3417100, majukumu ya makubaliano na pochi yaligawanywa: **Zebra** au **Zakura** huthibitisha mnyororo, na **Zallet** huhifadhi funguo, huchanganua madokezo, na hutoa JSON-RPC ya pochi.

Kwa sasa, Zallet iko katika **beta**. Haijakaguliwa kikamilifu. Mabadiliko makubwa yanaweza kuhitaji kufuta na kuunda upya pochi. Msichukulie kuwa ni hifadhi ya pesa ya uzalishaji kwa kiasi kikubwa cha ZEC bila kusoma maonyo ya usalama katika [Kitabu cha Zallet](https://zcash.github.io/zallet/).

---

## Kwa ufupi

- Zallet ni **pochi ya RPC ya full node**, si pochi nyepesi ya simu wala node ya makubaliano.
- Inachukua nafasi ya sehemu ya pochi ya `zcashd`. Sehemu ya node ni [Zebra](/zcash-tech/zebra-full-node) au [Zakura](/zcash-tech/zakura-node).
- Imeandikwa kwa **Rust**, ina leseni mbili za MIT / Apache-2.0, na inadumishwa katika [zcash/zallet](https://github.com/zcash/zallet).
- Toleo la hivi karibuni lililochapishwa: **v0.1.0-beta.4** (2 Novemba 2026). Linafuata [NU7](NU7.md) na linahitaji `zebrad` 7.0.0 au toleo jipya zaidi.
- Husoma data ya mnyororo kupitia backend moja, **zebra**: `ReadStateService` dhidi ya saraka ya hali ya `zebrad` iliyo kwenye seva pangishi hiyo hiyo, pamoja na JSON-RPC ya Zebra. Backend ya Zaino iliondolewa katika v0.1.0-beta.4.
- Hutoa sehemu ya **JSON-RPC inayooana na zcashd**. Baadhi ya mbinu zimebadilishwa; nyingine ziliachwa kimakusudi.
- Nyenzo za funguo husimbwa kwa njia fiche kwa **age** kila wakati. Historia ya miamala, anwani, na funguo za kutazama huhifadhiwa bila usimbaji fiche katika `wallet.db`.
- Inasambazwa ikiwa na programu jozi mbili katika jalada moja lililosainiwa: `zallet` (kizindua) na `zallet-zebra`. **Linux pekee** ndilo linaloweza kutumika kusawazisha pochi: hakuna backend ya mnyororo inayotumika kwenye macOS au Windows bado.
- `zallet backup` (imeongezwa katika beta.4) huchukua nakala ya hali thabiti ya pochi inayoendeshwa au iliyosimamishwa.
- Hati rasmi: [Kitabu cha Zallet](https://zcash.github.io/zallet/).

---

## Kwa nini Zallet ipo

`zcashd` ilijumuisha node ya makubaliano iliyotokana na Bitcoin Core na pochi katika mchakato mmoja. Muundo huo haupo tena.

| Jukumu | Mifumo ya zamani | Mifumo ya sasa |
|------|-----------|---------------|
| Makubaliano / P2P | `zcashd` | Zebra (`zebrad`) au Zakura |
| Pochi / funguo / salio | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Kielezo cha light client | `lightwalletd` | Zaino au `lightwalletd` |

Kutenganisha pochi na node kunamaanisha kwamba:

- Programu ya node inaweza kubadilishwa (Zebra badala ya Zakura) bila kuhamisha funguo.
- Uchanganuzaji wa pochi na mamlaka ya kutumia pesa huwa katika mchakato unaoweza kulindwa kando.
- Semantiki za RPC zinaweza kubadilika kuelekea akaunti za ZIP 32, Anwani Zilizounganishwa, na PCZT badala ya kubaki zimeganda kwenye mambo ya `zcashd`.

Zallet ndiyo pochi iliyokusudiwa kwa waendeshaji waliokuwa wakitumia `zcashd` kama pochi ya mtandaoni, backend ya soko la kubadilishana sarafu, chanzo cha sarafu za bure, au pochi ya malipo ya uchimbaji.

---

## Hali

Zallet iko katika **beta**. Zallet v0.1.0-beta.2 (28 Julai 2026) imeorodheshwa kuwa ina uwezo wa Ironwood katika kifuatilia pochi cha jukwaa la [Zcash Community Forum](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Kifuatiliaji hicho wala Kitabu cha Zallet hakitaji NU7.

Hii ina maana gani kwa vitendo:

- Mabadiliko makubwa yanaweza kutokea katika beta yoyote. Huenda ukahitaji kufuta saraka ya data na kuanza upya.
- Si kila RPC ya pochi ya `zcashd` imehamishwa.
- Semantiki za baadhi ya mbinu zilizohamishwa hutofautiana na za `zcashd`. Miunganisho lazima isome [ukurasa wa semantiki zilizobadilishwa](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Crate bado zinatengenezwa na hazijakaguliwa kikamilifu.
- Zallet **si** maktaba ya Rust. Hakuna hakikisho ikiwa mtaitegemea kama maktaba.

Tuma maoni kupitia [GitHub issues](https://github.com/zcash/zallet/issues/new) au chaneli ya `#wallet-dev` katika [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

Awamu thabiti ya baadaye imepangwa mara tu kiolesura kinachokusudiwa cha RPC kitakapokuwepo. Kisha watumiaji watatarajiwa kuhamia kwenye mbinu za Zallet, pamoja na tofauti za kisemantiki zilizoandikwa.

---

## Muundo

Zallet imegawanywa katika nafasi za kazi za Cargo ili kila backend ya mnyororo iweze kufuatilia grafu yake ya utegemezi. Tangu v0.1.0-beta.4, ni backend ya zebra pekee inayosambazwa.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Programu jozi zote mbili hufungua `wallet.db` hiyo hiyo. Hadi v0.1.0-beta.3, kulikuwa pia na backend ya `zallet-zaino`. Ikiwa `zallet.toml` yako inasema `backend = "zaino"`, ibadilishe iwe `backend = "zebra"`. Hifadhidata ya pochi haihitaji kuhamishwa, na folda ya zamani ya `zaino` katika saraka ya data inaweza kufutwa.

Backend ya zebra husoma hifadhidata ya hali ya `zebrad` moja kwa moja, kwa hiyo inahitaji `zebrad` iliyoundwa kwa kipengele cha `indexer` na saraka yake ya hali iwe **kwenye seva pangishi hiyo hiyo**. Mpangilio unaotumia Zallet katika kontena moja kuwasiliana na `zebrad` katika kontena jingine kupitia mtandao haujaungwa mkono hadi backend inayotumia mtandao pekee itakapotolewa ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Mpangilio wa kawaida:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet ni **pochi ya full node**: inahitaji node ya ndani inayothibitisha. Si light client. Kwa pochi nyepesi na seva za compact block, tazama [Zaino](/zcash-tech/zaino) na [Node za Lightwallet](/zcash-tech/lightwallet-nodes).

Rundo la compose la Zcash Foundation[Z3](https://github.com/ZcashFoundation/z3) huendesha Zebra + Zallet pamoja, na linaweza kuendesha Zaino kivyake kwa hiari kwa light client za nje. Picha zake zilizofungwa kwa matoleo mahususi zilitangulia NU7 na Zallet beta.4: tazama [Rundo la Z3](Z3_Stack.md) kabla ya kulitumia.

---

## Akaunti, anwani na funguo

Zallet imejengwa kwa kuzingatia akaunti za ZIP 32, badala ya akaunti moja isiyoainishwa ya `zcashd`.

- Pochi inaweza kuwa na **misemo mingi ya kumbukumbu ya BIP 39**. Kila msemo ni mzizi huru wa kutumia pesa, unaotambulishwa kwa **alama ya kidole ya mbegu** (`zip32seedfp1…`).
- **Akaunti** hutokana na mbegu kwa kutumia faharasa ya akaunti ya ZIP 32. Ndani ya nakala moja ya Zallet, pia huwa na **UUID** ya ndani. Utambulisho unaoweza kuhamishwa wa akaunti ni `(seedfp, account index)`.
- Anwani ni **Anwani Zilizounganishwa za ZIP 316**, zinazozalishwa kwa kutumia `z_getaddressforaccount`. Akaunti moja inaweza kuwa na anwani nyingi zilizobadilishwa; wapokeaji wa faragha hawawezi kuhusishwa kwenye mnyororo.
- Funguo za kutumia pesa zilizoingizwa (`z_importkey`) na anwani za kutazama pekee (`z_importaddress`) huwa akaunti za UUID ambazo hazihusishwi na msemo wowote wa kumbukumbu.
- Funguo za kutazama zinaweza kuhamishwa nje na kuingizwa (`z_exportviewingkey`, `z_importviewingkey`), zikiwemo funguo kamili za kutazama zilizounganishwa na funguo za kutazama zinazoingia.

`getnewaddress` haijatekelezwa. Tumia `z_getnewaccount` na `z_getaddressforaccount`.

Ikiwa `keystore.require_backup` imewashwa (muundo uliohamishwa wa `zcashd` ya `walletrequirebackup`), Zallet hukataa kutoa mamlaka mpya ya kutumia pesa kutoka kwenye msemo wa kumbukumbu ambao nakala yake ya akiba haijathibitishwa.

---

## Usimbaji fiche na nakala za akiba

Nyenzo za funguo **husimbwa kwa njia fiche kila wakati**. Hakuna hali isiyotumia usimbaji fiche wala RPC ya `encryptwallet` — mbinu hiyo ya `zcashd` haikuwahi kuungwa mkono kikamilifu.

- Usanidi huunda utambulisho wa **age**, na njia chaguomsingi ni `{datadir}/encryption-identity.txt`.
- Misemo ya kumbukumbu na funguo za kutumia pesa zilizoingizwa huhifadhiwa kama maandishi yaliyosimbwa kwa age katika `wallet.db`.
- Sehemu iliyobaki ya hifadhidata **haisimbwi**. Historia, anwani, na funguo za kutazama zinaweza kusomwa na mtu akipata faili.
- Utambulisho unaweza kufungwa kwa kaulisiri (`generate-encryption-identity -p`). Fungua kwa RPC ya `walletpassphrase`; funga kwa `walletlock`.
- Ukipoteza faili ya utambulisho au kaulisiri yake, funguo za kutumia pesa haziwezi kurejeshwa. Hifadhi nakala ya utambulisho, kila msemo wa kumbukumbu, na kando nakala yoyote ya `wallet.db` unayohifadhi (ikiwa imesimbwa kwa njia fiche).

Kunakili `wallet.db` mwenyewe wakati Zallet inaendeshwa si njia salama ya kuhifadhi nakala: SQLite inaweza kuharibika. Tangu v0.1.0-beta.4, tumia amri ya [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Huandika nakala ya hali thabiti ya pochi inayoendana na miamala na iliyokaguliwa uadilifu, iwe pochi inaendeshwa au imesimamishwa. Ukiipa saraka, huipa faili jina `zallet-wallet-backup-<UTC time>.db`, na haiandiki kamwe juu ya faili iliyopo. Huacha kwa kutoa ujumbe wazi baada ya dakika 10 ikiwa uandishi wa mara kwa mara wa pochi (kwa mfano, wakati wa usawazishaji wa kwanza) unaendelea kuanzisha upya unakili: jaribu tena baadaye au simamisha pochi kwanza. Nakala ya akiba **haijumuishi** faili ya utambulisho wa age. Hifadhi nakala yake mara moja na uiweke kando na nakala za akiba za hifadhidata, kwa sababu mtu yeyote aliye na vyote viwili anaweza kusimbua funguo.

---

## JSON-RPC

Zallet hutekeleza sehemu ya RPC za pochi za `zcashd` kupitia HTTP kwa uthibitishaji wa Basic. Ifunge kwa loopback. Matumizi ya mbali yanapaswa kufanywa kupitia handaki iliyosimbwa kwa njia fiche. `rpc.allow_insecure_remote_bind` ipo na si salama.

Tofauti muhimu na `zcashd`:

- Sehemu za salio katika `getwalletinfo` hazina thamani. Tumia `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Ada hufuata **ZIP 317**. Hakuna `settxfee`.
- Uundaji wa matumizi ya pesa unahamia kwenye **PCZT** (Miamala ya Zcash Iliyoundwa kwa Sehemu, ZIP 374). RPC za PCZT zilitolewa katika mfululizo wa beta.
- **Kufuli la usawazishaji** la jumla huzuia RPC za salio na matumizi ya pesa wakati pochi inafuatilia maendeleo au inarejesha hali baada ya upangaji upya wa mnyororo (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Mbinu zilizoachwa kimakusudi ni pamoja na `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, na `encryptwallet`. Njia mbadala zimeorodheshwa katika Kitabu cha [Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Mahitaji na matatizo yanayojulikana

Kutoka kwenye ukurasa wa kitabu cha [Zebra kuhusu Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Linganisha matoleo.** Zallet 0.1.0-beta.3 husoma umbizo la hifadhidata la 28, ambalo huandikwa na Zebra 6.x. Zebra 7.0.0 huandika umbizo la 29, kwa hiyo backend ya `zebra` ya beta.3 haiwezi kusoma hali yake (mwongozo wa kuboresha wa Zebra unasema backend ya `zaino` haiathiriwi). NU7 inahitaji Zebra 7.0.0 au toleo jipya zaidi, kwa hiyo kagua maelezo ya toleo la Zallet ili kujua toleo linalotumika la Zebra kabla ya kuboresha mojawapo.
- **Mashine ileile.** Zallet husoma saraka ya akiba ya zebrad moja kwa moja, kwa hiyo lazima iendeshwe kwenye mashine ileile na zebrad. Backend ya mbali ni pendekezo tu ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Muundo wa indexer.** zebrad lazima iundwe ikiwa na kipengele cha `indexer`. Programu jozi za toleo na picha za Docker zilizochapishwa hazijumuishi kipengele hicho. Bila hicho, Zallet huanza lakini husoma kielezo tupu cha miamala ya matumizi ya pesa.
- **Weka indexer faraghani.** Huduma ya gRPC ya indexer haina uthibitishaji. Ifunge kwa loopback (kitabu kinatumia 127.0.0.1:8230, na JSON-RPC iko kwenye 127.0.0.1:8232).
- **Backend.** Kitabu kinasema kuwa kuanzia toleo linalofuata baada ya beta.3, Zebra ndiyo backend pekee ya mnyororo ya Zallet. Backend ya Zaino iliyoelezwa hapa chini inahusu beta.3 na matoleo ya awali.

---

## Kuanza

Njia rasmi za usakinishaji (vifurushi vya Debian, Docker, programu jozi za matoleo) ziko katika [mwongozo wa usakinishaji](https://zcash.github.io/zallet/guide/installation/index.html). Majalada ya matoleo yanaitwa `zallet-v<version>-linux-<amd64|arm64>.tar.gz` na yana `zallet` na `zallet-zebra`. Picha za Docker huchapishwa kama `zodlinc/zallet`.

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

Elekeza `[indexer]` kwenye mwisho wa ndani wa JSON-RPC wa `zebrad` kwa kutumia `validator_address`. Hili linahitajika na halitumii localhost kama thamani chaguomsingi. Backend ya zebra pia inahitaji `[indexer.read_state_service]` na `zebrad` 7.0.0 au toleo jipya zaidi, iliyoundwa kwa kipengele cha `indexer`, ambayo saraka yake ya hali iko kwenye seva pangishi hiyo hiyo, ili Zallet iweze kusoma hali ya mnyororo moja kwa moja. `indexer.db_path` iliseti tu backend ya Zaino iliyoondolewa: sasa hupuuzwa na onyo hutolewa.

Picha zinazoweza kujengwa upya zinaweza kutengenezwa kwa kutumia [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, hifadhi ya picha za containerd, GNU Make).

---

## Kuhama kutoka zcashd

Hifadhi saraka ya data ya zamani ya `zcashd` hadi uthibitishe salio na ujaribu kurejesha nakala.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` hupatikana tu katika miundo yenye kipengele cha `zcashd-import`. Ili kusoma `wallet.dat`, unahitaji `db_dump` kutoka Berkeley DB 6.2, toleo lililotumiwa na `zcashd`.

Maelekezo ya hatua kwa hatua kwa waendeshaji: [Mwongozo wa Kuhama: zcashd hadi Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Uhusiano wa Zallet na programu nyingine

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Ni nini | Pochi ya RPC ya full node | Seva ya pochi inayotanguliza faragha | Pochi za watumiaji wa mwisho | Node ya makubaliano | Indexer / mbadala wa lightwalletd |
| Inachukua nafasi ya | Pochi ya `zcashd` | Si nakala inayoweza kuchukua nafasi ya `zcashd` | Programu za simu/kompyuta | Node ya `zcashd` | `lightwalletd` |
| Inahitaji node ya ndani | Ndiyo | Ndiyo (Zebra kwa chaguomsingi) | Hapana (light client) | Ndiyo yenyewe ni node | Ndiyo |
| Ulinganifu wa RPC wa zcashd | Imeundwa kuwa njia ya ulinganifu | Sehemu ndogo iliyochaguliwa pekee | Haitumiki | Hali ya ulinganifu ya sehemu / Zakura | API tofauti |
| Muundo wa hifadhi | Opereta huhifadhi funguo katika `wallet.db` | Seva inayoweza kurejeshwa kwa mbegu | Funguo kwenye kifaa cha mtumiaji | Hakuna pochi | Hakuna funguo |

Zallet na **zecd** zote zinaweza kuwekwa mbele ya Zebra. Chagua Zallet unapohitaji kiolesura cha pochi cha `z_*` na njia ya kuhama kutoka `wallet.dat`. Chagua zecd unapotaka seva inayotanguliza faragha na ambayo si nakala ya `zcashd`.

Kuna bidhaa tofauti ya watumiaji katika [zallet.io](https://www.zallet.io/) inayotumia tena jina hilo. Programu hiyo si mradi huu.

---

## Kurasa zinazohusiana

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura, na node ya `zcashd` iliyoondolewa
- [Zebra Full Node](/zcash-tech/zebra-full-node) — node ambayo backend chaguomsingi ya Zallet husoma
- [Zakura Node](/zcash-tech/zakura-node) — node mbadala ya uthibitishaji
- [Zaino](/zcash-tech/zaino) — indexer na seva ya light client (tangu beta.4 si backend ya Zallet tena)
- [Rundo la Z3](Z3_Stack.md) — rundo la compose la Zebra + Zallet
- [zecd](/zcash-tech/zecd) — muundo mwingine wa seva ya pochi kwenye librustzcash
- [ZcashUsawazishaji wa Pochi](/zcash-tech/zcash-wallet-syncing) — jinsi pochi za faragha zinavyochanganua mnyororo
- [Funguo za kutazama](/zcash-tech/viewing-keys)

## Rasilimali

- [Kitabu cha Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet kwenye GitHub](https://github.com/zcash/zallet)
- [Matoleo](https://github.com/zcash/zallet/releases) · [Rekodi ya mabadiliko ya v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Semantiki zilizobadilishwa za JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [Mwongozo wa kuhamia wa ZecHub](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Mwongozo wa Pi wa ZecHub Raspberry (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (rundo la compose la Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
