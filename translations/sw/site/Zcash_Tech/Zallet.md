<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zallet

Zallet ni pochi ya full-node Zcash iliyoandikwa kwa Rust. Inachukua nafasi ya pochi iliyokuwa imejumuishwa ndani ya `zcashd`. Baada ya `zcashd` kufikia kusimamishwa kwa huduma mwishoni mwa muda wa usaidizi wake tarehe 18 Julai 2026 katika urefu wa block 3417100, majukumu ya makubaliano na pochi yaligawanywa: **Zebra** au **Zakura** huthibitisha mnyororo, na **Zallet** huhifadhi funguo, huchanganua madokezo, na kufichua JSON-RPC ya pochi.

Zallet kwa sasa iko katika **beta**. Haijakaguliwa kikamilifu. Mabadiliko yasiyooana yanaweza kuhitaji kufuta na kuunda pochi upya. Usichukulie kuwa inafaa kuhifadhi kiasi kikubwa cha ZEC katika mazingira ya uzalishaji bila kusoma maonyo ya usalama katika [Kitabu cha Zallet](https://zcash.github.io/zallet/).

---

## Kwa ufupi

- Zallet ni **pochi ya full-node RPC**, si pochi nyepesi ya simu wala node ya makubaliano.
- Inachukua nafasi ya sehemu ya pochi ya `zcashd`. Sehemu ya node ni [Zebra](/zcash-tech/zebra-full-node) au [Zakura](/zcash-tech/zakura-node).
- Imeandikwa kwa **Rust**, ina leseni mbili za MIT / Apache-2.0, na inadumishwa katika [zcash/zallet](https://github.com/zcash/zallet).
- Toleo la hivi karibuni lililochapishwa: **v0.1.0-beta.4** (2 Novemba 2026). Linafuata [NU7](NU7.md) na linahitaji `zebrad` 7.0.0 au toleo la baadaye.
- Husoma data ya mnyororo kupitia backend moja, **zebra**: `ReadStateService` dhidi ya saraka ya hali ya `zebrad` iliyo kwenye kompyuta hiyo hiyo, pamoja na JSON-RPC ya Zebra. Backend ya Zaino iliondolewa katika v0.1.0-beta.4.
- Hutoa sehemu ndogo ya **JSON-RPC inayoendana na zcashd**. Baadhi ya mbinu zilibadilika; baadhi ziliachwa kwa makusudi.
- Nyenzo za funguo husimbwa fiche kila wakati kwa kutumia **age**. Historia ya miamala, anwani, na funguo za kutazama huhifadhiwa bila usimbaji fiche katika `wallet.db`.
- Hujumuisha programu mbili za binary katika jalada moja lililosainiwa: `zallet` (kianzishaji) na `zallet-zebra`. **Linux pekee** kwa kusawazisha pochi: hakuna backend ya mnyororo inayoendeshwa kwenye macOS au Windows bado.
- `zallet backup` (mpya katika beta.4) huchukua nakala thabiti ya hali ya pochi inayoendesha au iliyosimamishwa.
- Nyaraka rasmi: [Kitabu cha Zallet](https://zcash.github.io/zallet/).

---

## Kwa nini Zallet ipo

`zcashd` ilijumuisha node ya makubaliano iliyotokana na Bitcoin Core pamoja na pochi katika mchakato mmoja. Muundo huo haupo tena.

| Jukumu | Mfumo wa zamani | Mfumo wa sasa |
|------|-----------|---------------|
| Makubaliano / P2P | `zcashd` | Zebra (`zebrad`) au Zakura |
| Pochi / funguo / salio | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Kielezo cha light-client | `lightwalletd` | Zaino au `lightwalletd` |

Kuitenganisha pochi na node kunamaanisha:

- Programu ya node inaweza kubadilishwa (Zebra dhidi ya Zakura) bila kuhamisha funguo.
- Uchanganuzaji wa pochi na mamlaka ya kutumia pesa huwa katika mchakato unaoweza kulindwa kando.
- Semantiki za RPC zinaweza kubadilika kuelekea akaunti 32 za ZIP, Anwani Zilizounganishwa, na PCZT badala ya kubaki zimeganda kwenye mambo ya `zcashd`.

Zallet ndiyo pochi iliyokusudiwa kwa waendeshaji waliokuwa wakiendesha `zcashd` kama pochi ya matumizi ya mara kwa mara, backend ya soko la kubadilishana sarafu, chanzo cha sarafu za bure, au pochi ya malipo ya uchimbaji.

---

## Hali

Zallet iko katika **beta**.

Hii inamaanisha yafuatayo kwa vitendo:

- Mabadiliko yasiyooana yanaweza kutokea katika beta yoyote. Huenda ukahitaji kufuta saraka ya data na kuanza upya.
- Si kila RPC ya pochi ya `zcashd` imehamishwa.
- Semantiki za baadhi ya mbinu zilizohamishwa zinatofautiana na za `zcashd`. Miunganisho lazima isome [ukurasa wa semantiki zilizobadilishwa](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Crate zinaendelezwa na hazijakaguliwa kikamilifu.
- Zallet **si** maktaba ya Rust. Hakuna dhamana ikiwa utaitegemea kama maktaba.

Maoni yatumwe kwenye masuala ya [GitHub](https://github.com/zcash/zallet/issues/new) au kwenye chaneli ya `#wallet-dev` katika [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

Awamu thabiti ya baadaye imepangwa mara tu kiolesura cha RPC kilichokusudiwa kitakapokuwepo. Kisha wapigaji wa RPC watatarajiwa kuhamia kwenye mbinu za Zallet, pamoja na tofauti za kisemantiki zilizoandikwa.

---

## Muundo wa mfumo

Zallet imegawanywa katika nafasi za kazi za Cargo ili kila backend ya mnyororo iweze kufuatilia grafu yake ya utegemezi. Tangu v0.1.0-beta.4, backend ya zebra pekee ndiyo inayosambazwa.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Programu zote mbili za binary hufungua `wallet.db` hiyo hiyo. Hadi v0.1.0-beta.3 kulikuwa pia na backend ya `zallet-zaino`. Ikiwa `zallet.toml` yako inasema `backend = "zaino"`, ibadilishe iwe `backend = "zebra"`. Hifadhidata ya pochi haihitaji uhamishaji, na folda ya zamani ya `zaino` katika saraka ya data inaweza kufutwa.

Backend ya zebra husoma hifadhidata ya hali ya `zebrad` moja kwa moja, kwa hiyo inahitaji `zebrad` iliyoundwa kwa kipengele cha `indexer` na saraka yake ya hali **kwenye kompyuta hiyo hiyo**. Zallet iliyo katika kontena moja ikiwasiliana na `zebrad` iliyo katika kontena lingine kupitia mtandao haina usanidi unaoungwa mkono hadi backend ya mtandao pekee itakapopatikana ([zallet#900](https://github.com/zcash/zallet/pull/900)).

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

Zallet ni **pochi ya full-node**: inahitaji node ya ndani inayothibitisha. Si light client. Kwa pochi nyepesi na seva za block fupi, tazama [Zaino](/zcash-tech/zaino) na [Node za Lightwallet](/zcash-tech/lightwallet-nodes).

Stack ya compose ya Zcash Foundation ya [Z3](https://github.com/ZcashFoundation/z3) huendesha Zebra + Zallet pamoja, huku Zaino ya kujitegemea ikiwa hiari kwa light client za nje. Picha zake zilizobandikwa zilianza kabla ya NU7 na Zallet beta.4: tazama [Stack ya Z3](Z3_Stack.md) kabla ya kuitumia.

---

## Akaunti, anwani na funguo

Zallet imejengwa kuzunguka akaunti 32 za ZIP, badala ya akaunti moja fiche ya `zcashd`.

- Pochi inaweza kuwa na **vikumbusho vingi vya BIP 39**. Kila kikumbusho ni mzizi huru wa kutumia pesa, unaotambuliwa kwa **alama ya kidole ya mbegu** (`zip32seedfp1…`).
- **Akaunti** hutokana na mbegu kwa kutumia faharasa ya akaunti 32 ya ZIP. Ndani ya mfano mmoja wa Zallet pia huwa na **UUID** ya ndani. Utambulisho unaoweza kuhamishwa wa akaunti ni `(seedfp, account index)`.
- Anwani ni **Anwani Zilizounganishwa za ZIP 316**, zinazozalishwa kwa kutumia `z_getaddressforaccount`. Akaunti moja inaweza kuwa na anwani nyingi zilizogawanywa; wapokeaji wa faragha hawawezi kuunganishwa kwenye mnyororo.
- Funguo zilizoingizwa za kutumia pesa (`z_importkey`) na anwani za kutazama pekee (`z_importaddress`) huwa akaunti za UUID ambazo hazijumuishwi na kikumbusho chochote.
- Funguo za kutazama zinaweza kuhamishwa na kuingizwa (`z_exportviewingkey`, `z_importviewingkey`), zikiwemo funguo kamili za kutazama zilizounganishwa na funguo za kutazama zinazoingia.

`getnewaddress` haijatekelezwa. Tumia `z_getnewaccount` na `z_getaddressforaccount`.

Ikiwa `keystore.require_backup` imewashwa (aina iliyohamishwa ya `zcashd` ya `walletrequirebackup`), Zallet hukataa kutoa mamlaka mpya ya kutumia pesa kutokana na kikumbusho ambacho nakala yake ya akiba haijathibitishwa.

---

## Usimbaji fiche na nakala za akiba

Nyenzo za funguo **husimbwa fiche kila wakati**. Hakuna hali isiyosimba fiche na hakuna RPC ya `encryptwallet` — mbinu hiyo ya `zcashd` haikuwahi kuungwa mkono kikamilifu.

- Usanidi huunda utambulisho wa **age**, kwa chaguo-msingi kwenye njia ya `{datadir}/encryption-identity.txt`.
- Vikumbusho na funguo zilizoingizwa za kutumia pesa huhifadhiwa kama maandishi yaliyosimbwa fiche ya age katika `wallet.db`.
- Sehemu nyingine ya hifadhidata **haisimbwi fiche**. Historia, anwani, na funguo za kutazama zinaweza kusomwa na mtu akipata faili.
- Utambulisho unaweza kufungwa kwa kaulisiri (`generate-encryption-identity -p`). Fungua kwa RPC ya `walletpassphrase`; funga kwa `walletlock`.
- Kupoteza faili ya utambulisho au kaulisiri yake hufanya funguo za kutumia pesa zisiweze kurejeshwa. Hifadhi nakala ya utambulisho, kila kikumbusho, na (ikiwa imesimbwa fiche kando) nakala yoyote ya `wallet.db` utakayohifadhi.

Kunakili `wallet.db` kwa mkono wakati Zallet inaendelea si njia salama ya kuhifadhi nakala: SQLite inaweza kuharibika. Tangu v0.1.0-beta.4, tumia amri ya [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Huandika nakala ya hali thabiti kulingana na miamala na iliyokaguliwa uadilifu, ya pochi inayoendesha au iliyosimamishwa. Ukiipa saraka, huiita faili `zallet-wallet-backup-<UTC time>.db`, na haiandiki kamwe juu ya faili iliyopo. Ikijaribu mara kwa mara kwa dakika kumi bila mafanikio kwa sababu maandishi ya mara kwa mara ya pochi (kwa mfano, wakati wa usawazishaji wa kwanza) yanaanzisha upya unakili, hukata tamaa na kutoa ujumbe wazi: jaribu tena baadaye au simamisha pochi kwanza. Nakala ya akiba **haijumuishi** faili ya utambulisho wa age. Hifadhi nakala yake mara moja na iweke kando na nakala za akiba za hifadhidata, kwa sababu mtu aliye na vyote viwili anaweza kusimbua funguo.

---

## JSON-RPC

Zallet hutekeleza sehemu ndogo ya RPC za pochi za `zcashd` kupitia HTTP yenye uthibitishaji wa Basic. Funga kwenye loopback. Matumizi ya mbali yanapaswa kupitia handaki iliyosimbwa fiche. `rpc.allow_insecure_remote_bind` ipo na si salama.

Tofauti muhimu kutoka kwa `zcashd`:

- Sehemu za salio kwenye `getwalletinfo` hazina thamani. Tumia `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Ada hufuata **ZIP 317**. Hakuna `settxfee`.
- Uundaji wa matumizi ya pesa unahamia kwenye **PCZT** (Miamala ya Zcash Iliyoundwa kwa Sehemu, ZIP 374). RPC za PCZT zilipatikana katika mfululizo wa beta.
- **Kifungo cha usawazishaji** cha jumla huzuia RPC za salio na matumizi ya pesa wakati pochi inakamilisha usawazishaji au inarejesha hali baada ya mnyororo kupanga upya (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Mbinu zilizoachwa kwa makusudi ni pamoja na `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, na `encryptwallet`. Njia mbadala zimeorodheshwa katika [Kitabu cha Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Mahitaji na masuala yanayojulikana

Kutoka kwenye ukurasa wa kitabu cha [Zebra kuhusu Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Linganisha matoleo.** Zallet 0.1.0-beta.4 hufuata NU7 na backend yake ya `zebra` inahitaji zebrad 7.0.0 au toleo la baadaye ([maelezo ya toleo](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4)). Beta za awali (0.1.0-beta.3) zilisoma umbizo la hifadhidata 28, ambalo Zebra 6.x huandika, na haziwezi kusoma hali ya umbizo 29 ambayo Zebra 7.0.0 huandika.
- **Kompyuta hiyo hiyo.** Zallet husoma saraka ya akiba ya zebrad moja kwa moja, kwa hiyo lazima iendeshwe kwenye kompyuta hiyo hiyo na zebrad. Backend ya mbali ni pendekezo tu ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Muundo wa kielezo.** zebrad lazima iundwe ikiwa na kipengele cha `indexer`. Binary za toleo rasmi na picha za Docker zilizochapishwa hazijumuishi kipengele hicho. Bila hicho, Zallet huanza lakini husoma kielezo tupu cha miamala ya kutumia pesa.
- **Weka kielezo kuwa cha faragha.** Huduma ya gRPC ya kielezo haina uthibitishaji. Ifunge kwenye loopback (kitabu kinatumia 127.0.0.1:8230, huku JSON-RPC ikiwa kwenye 127.0.0.1:8232).
- **Backend.** Kuanzia 0.1.0-beta.4, Zebra ndiyo backend pekee ya mnyororo ya Zallet. Backend ya Zaino iliondolewa.

---

## Kuanza

Njia rasmi za usakinishaji (vifurushi vya Debian, Docker, binary za matoleo rasmi) ziko katika [mwongozo wa usakinishaji](https://zcash.github.io/zallet/guide/installation/index.html). Majalada ya matoleo rasmi yanaitwa `zallet-v<version>-linux-<amd64|arm64>.tar.gz` na yana `zallet` na `zallet-zebra`. Picha za Docker huchapishwa kama `zodlinc/zallet`.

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

Elekeza `[indexer]` kwenye mwisho wa ndani wa JSON-RPC wa `zebrad` kwa kutumia `validator_address`. Hili linahitajika na thamani ya localhost haiwekwi kwa chaguo-msingi. Backend ya zebra pia inahitaji `[indexer.read_state_service]` na `zebrad` 7.0.0 au toleo la baadaye, iliyoundwa ikiwa na kipengele cha `indexer`, ambayo saraka yake ya hali iko kwenye kompyuta hiyo hiyo, ili Zallet iweze kusoma hali ya mnyororo moja kwa moja. `indexer.db_path` ilisanidi backend ya Zaino iliyoondolewa pekee: sasa hupuuzwa na kutoa onyo.

Picha zinazoweza kujengwa upya zinaweza kutengenezwa kwa kutumia [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, hifadhi ya picha za containerd, GNU Make).

---

## Kuhama kutoka zcashd

Hifadhi saraka ya data ya `zcashd` ya zamani hadi uthibitishe salio na ujaribu kurejesha nakala ya akiba.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` inapatikana tu katika miundo iliyojumuisha kipengele cha `zcashd-import`. Kusoma `wallet.dat` kunahitaji `db_dump` kutoka Berkeley DB 6.2, toleo lililotumiwa na `zcashd`.

Maelekezo ya hatua kwa hatua kwa waendeshaji: [Mwongozo wa Kuhama: kutoka zcashd kwenda Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Jinsi Zallet inavyohusiana na programu nyingine

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Ni nini | Pochi ya Full-node RPC | Seva ya pochi inayotanguliza faragha | Pochi za watumiaji wa mwisho | Node ya makubaliano | Kielezo / mbadala wa lightwalletd |
| Inachukua nafasi ya | Pochi ya `zcashd` | Si nakala ya `zcashd` inayoweza kuchukua nafasi moja kwa moja | Programu za simu/kompyuta | Node ya `zcashd` | `lightwalletd` |
| Inahitaji node ya ndani | Ndiyo | Ndiyo (Zebra kwa chaguo-msingi) | Hapana (light client) | Yenyewe ndiyo node | Ndiyo |
| Ulinganifu wa RPC ya zcashd | Imeundwa kuwa njia ya ulinganifu | Sehemu ndogo iliyochaguliwa tu | Haitumiki | Hali ya ulinganifu ya sehemu / Zakura | API tofauti |
| Muundo wa uhifadhi | Mwendeshaji huhifadhi funguo katika `wallet.db` | Seva inayoweza kurejeshwa kwa mbegu | Funguo za kifaa cha mtumiaji | Hakuna pochi | Hakuna funguo |

Zallet na **zecd** zote zinaweza kuwekwa mbele ya Zebra. Chagua Zallet unapohitaji kiolesura cha pochi cha `z_*` na njia ya kuhama kutoka `wallet.dat`. Chagua zecd unapotaka seva inayotanguliza faragha ambayo kwa uwazi si nakala ya `zcashd`.

---

## Kurasa zinazohusiana

- [Node Kamili](/zcash-tech/full-nodes) — Zebra, Zakura, na node ya `zcashd` iliyostaafishwa
- [Zebra Node Kamili](/zcash-tech/zebra-full-node) — backend ya kawaida ya node ambayo Zallet husoma
- [Zakura Node](/zcash-tech/zakura-node) — node mbadala ya uthibitishaji
- [Zaino](/zcash-tech/zaino) — kielezo na seva ya light-client (si backend ya Zallet tena tangu beta.4)
- [Stack ya Z3](Z3_Stack.md) — stack ya compose ya Zebra + Zallet
- [zecd](/zcash-tech/zecd) — muundo mwingine wa seva ya pochi kwenye librustzcash
- [ZcashUsawazishaji wa Pochi](/zcash-tech/zcash-wallet-syncing) — jinsi pochi za faragha zinavyochanganua mnyororo
- [Funguo za kutazama](/zcash-tech/viewing-keys)

## Rasilimali

- [Kitabu cha Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet kwenye GitHub](https://github.com/zcash/zallet)
- [Matoleo](https://github.com/zcash/zallet/releases) · [Kumbukumbu ya mabadiliko ya v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Semantiki zilizobadilishwa za JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [Mwongozo wa ZecHub wa kuhama](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Mwongozo wa ZecHub Raspberry Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (stack ya compose ya Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
