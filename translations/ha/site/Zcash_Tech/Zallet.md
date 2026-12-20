<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zallet

Zallet wallet ne mai amfani da full node Zcash wanda aka rubuta da Rust. Shi ne madadin wallet ɗin da a da aka saka cikin `zcashd`. Bayan `zcashd` ya kai ƙarshen tallafinsa a ranar 18 ga Yuli, 2026, a tsayin block 3417100, an raba ayyukan yarjejeniyar nodes da wallet: **Zebra** ko **Zakura** suna tabbatar da ingancin chain, yayin da **Zallet** ke riƙe da maɓallai, bincika kimar kudi ta sirri, kuma bayar da JSON-RPC na wallet.

Zallet a halin yanzu yana **beta**. Ba a yi masa cikakken bita ba. Canje-canje masu karya daidaituwa na iya buƙatar a goge wallet a sake ƙirƙirarsa. Kada ku ɗauke shi a matsayin ajiyar kadarorin da aka shirya don amfani da kuɗaɗe masu yawa na ZEC ba tare da karanta gargaɗin tsaro a cikin [LittafinZallet](https://zcash.github.io/zallet/) ba.

---

## A taƙaice

- Zallet **wallet ne mai cikakken node kuma mai amfani da RPC**, ba wallet na wayar hannu mai sauƙi ba, kuma ba node na yarjejeniyar nodes ba.
- Yana maye gurbin ɓangaren wallet na `zcashd`. ɓangaren node kuwa shi ne [Zebra](/zcash-tech/zebra-full-node) ko [Zakura](/zcash-tech/zakura-node).
- An rubuta shi da **Rust**, kuma yana da lasisi biyu: MIT / Apache-2.0. Ana kula da shi a [zcash/zallet](https://github.com/zcash/zallet).
- Sabon sigar da aka fitar: **v0.1.0-beta.4** (2 ga Nuwamba, 2026). Yana bin [NU7](NU7.md) kuma yana buƙatar `zebrad` **7.0.0 ko sama da haka**.
- Yana karanta bayanan chain ta hanyar backend guda ɗaya, **zebra**: `ReadStateService` daga kundin halin da ake ciki na `zebrad` a kan wannan na'ura, tare da JSON-RPC na Zebra. An cire backend na Zaino a v0.1.0-beta.4.
- Yana bayar da wani ɓangaren **JSON-RPC mai jituwa da zcashd**. An sauya wasu hanyoyi; an cire wasu da gangan.
- Ana rufaffen maɓallan sirri da **age** a kowane lokaci. Tarihin mu'amalar kudi, adireshoshin karbar kudi, da viewing keys suna a sarari a cikin `wallet.db`.
- Yana zuwa da fayilolin binary guda biyu a cikin rumbun ajiya guda da aka sa wa hannu: `zallet` (mai ƙaddamarwa) da `zallet-zebra`. Ana iya amfani da **Linux kaɗai** don daidaita wallet: babu backend na chain da ke aiki a macOS ko Windows tukuna.
- `zallet backup` (sabon abu a beta.4) yana ɗaukar hoto mai daidaito daga wallet da ke aiki ko a kashe.
- Takardun hukuma: [LittafinZallet](https://zcash.github.io/zallet/).

---

## Dalilin da ya sa Zallet yake

`zcashd` ya haɗa node na yarjejeniyar nodes da aka samo daga Bitcoin Core da wallet a cikin tsari guda. Wannan tsarin ya ƙare.

| Aiki | Tsohon tsarin | Tsarin yanzu |
|------|-----------|---------------|
| Yarjejeniyar nodes / P2P | `zcashd` | Zebra (`zebrad`) ko Zakura |
| Wallet / maɓallai / ma'aunin kuɗi | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Mai tsara bayanai na wallet mai sauƙi | `lightwalletd` | Zaino ko `lightwalletd` |

Raba wallet da node yana nufin:

- Ana iya sauya manhajar node (Zebra da Zakura) ba tare da matsar da maɓallai ba.
- Binciken wallet da ikon kashe kuɗi suna cikin wani tsari da za a iya kullewa dabam.
- Ma'anar RPC za ta iya bunƙasa zuwa asusu 32 na ZIP, Unified Addresses, da PCZTs maimakon ta tsaya cak kan tsofaffin ƙa'idodin `zcashd`.

Zallet wallet ne da aka yi niyya ga masu gudanarwa waɗanda a baya suke amfani da `zcashd` a matsayin wallet na kuɗi masu zafi, backend na dandali na cinikin kudaden dijital, gidan rabon kudin gwaji, ko wallet na biyan kuɗin hakar kudaden dijital.

---

## Matsayi

Zallet yana cikin **beta**. An jera Zallet v0.1.0-beta.2 (28 ga Yuli, 2026) a matsayin mai iya Ironwood a cikin mai bibiyar wallet na [Zcash Community Forum](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Babu wannan mai bibiyar ko Littafin Zallet da ya ambaci NU7.

Abin da wannan ke nufi a aikace:

- Canje-canje masu karya daidaituwa na iya bayyana a kowace beta. Wataƙila sai kun goge kundin bayanai sannan ku sake farawa.
- Ba a mayar da dukkan RPC na wallet na `zcashd` ba.
- Ma'anar wasu hanyoyin da aka mayar ta bambanta da ta `zcashd`. Dole ne haɗe-haɗe su karanta shafin [canje-canjen ma'ana](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Ana ci gaba da haɓaka crates ɗin, kuma ba a yi musu cikakken bita ba.
- Zallet **ba** ɗakin karatu na Rust ba ne. Babu tabbaci idan kun dogara da shi a matsayin ɗakin karatu.

Aika ra'ayoyi zuwa [GitHub batutuwa](https://github.com/zcash/zallet/issues/new) ko tashar `#wallet-dev` a [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

An shirya wani mataki na barga a nan gaba bayan an samar da tsarin RPC da aka nufa. A lokacin, za a sa ran masu kira su koma amfani da hanyoyin Zallet, har da bambance-bambancen ma'anar da aka rubuta.

---

## Tsarin gine-gine

An raba Zallet tsakanin wuraren aiki na Cargo domin kowane backend na chain ya iya bin tsarin dogarorinsa. Tun daga v0.1.0-beta.4, backend na zebra kaɗai ake rarrabawa.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Duk fayilolin binary biyu suna buɗe `wallet.db` ɗaya. Har zuwa v0.1.0-beta.3, akwai kuma backend na `zallet-zaino`. Idan `zallet.toml` ɗinku ya ce `backend = "zaino"`, ku sauya shi zuwa `backend = "zebra"`. Ba a buƙatar sauya tsarin bayanan wallet, kuma za a iya goge tsohon babban fayil ɗin `zaino` daga kundin bayanai.

Backend na zebra yana karanta rumbun bayanan halin `zebrad` kai tsaye, saboda haka yana buƙatar `zebrad` da aka gina da fasalin `indexer`, tare da kundin halinsa **a kan wannan na'ura**. Babu saitin da ake tallafawa inda Zallet a cikin wani akwati ke sadarwa da `zebrad` a wani akwati ta hanyar network har sai an samar da backend mai amfani da network kaɗai ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Tsarin tura manhajar da aka saba:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet **wallet ne na full node**: yana buƙatar node na gida da ke tabbatar da ingancin bayanai. Ba wallet mai sauƙi ba ne. Don wallet masu sauƙi da sabar tubalan bayanai ƙanƙantattu, duba [Zaino](/zcash-tech/zaino) da [Nodes na Lightwallet](/zcash-tech/lightwallet-nodes).

Tsarin compose na Zcash Foundation na [Z3](https://github.com/ZcashFoundation/z3) yana gudanar da Zebra + Zallet tare, tare da zaɓin gudanar da Zaino shi kaɗai don wallet masu sauƙi na waje. Hotunan da aka kulle a cikinsa sun riga NU7 da Zallet beta.4: duba [Tsarin Z3](Z3_Stack.md) kafin amfani da shi.

---

## Asusu, adireshoshin karbar kudi, da maɓallai

An tsara Zallet bisa asusu 32 na ZIP, ba bisa asusu guda na ɓoye na `zcashd` ba.

- Wallet na iya ƙunsar **jimlolin kalmomi BIP 39 da yawa**. Kowace jimlar kalmomi tushe ce mai zaman kanta ta kashe kuɗi, kuma ana gane ta da **tambarin yatsa na seed** (`zip32seedfp1…`).
- Ana samar da **Asusu** daga seed tare da fihirisar asusun 32 ta ZIP. A cikin misalin Zallet guda, suna kuma da **UUID** na cikin gida. Asalin asusu mai iya ɗaukuwa shi ne `(seedfp, account index)`.
- Adireshoshin karbar kudi su ne **Unified Addresses na ZIP 316**, waɗanda aka samar da `z_getaddressforaccount`. Asusu guda na iya samun adireshoshin da aka bambanta da yawa; ba za a iya haɗa masu karɓa masu kariya ta sirri da juna a kan blockchain ba.
- Maɓallan kashe kuɗi da aka shigo da su (`z_importkey`) da adireshoshin karatu kawai (`z_importaddress`) suna zama asusun UUID waɗanda babu jimlar kalmomi da ke rufe su.
- Ana iya fitarwa da shigo da viewing keys (`z_exportviewingkey`, `z_importviewingkey`), har da cikakkun unified viewing keys da incoming viewing keys.

Ba a aiwatar da `getnewaddress` ba. Ku yi amfani da `z_getnewaccount` da `z_getaddressforaccount`.

Idan `keystore.require_backup` yana kunne (sigar da aka sauya ta `zcashd` na `walletrequirebackup`), Zallet zai ƙi samar da sabon ikon kashe kuɗi daga jimlar kalmomi wadda ba a tabbatar da ajiyar kwafinta ba.

---

## Rufaffen bayanai da ajiyar kwafi

Ana **rufaffen bayanan maɓallai a kowane lokaci**. Babu yanayin da ba a ɓoye bayanai, kuma babu RPC na `encryptwallet` — ba a taɓa tallafa wa wannan hanyar `zcashd` cikakke ba.

- Saitawa yana ƙirƙirar identity na **age**, tsohon hanyar ajiyarsa ita ce `{datadir}/encryption-identity.txt`.
- Ana adana jimlolin kalmomi da maɓallan kashe kuɗi da aka shigo da su a matsayin bayanan age da aka ɓoye a cikin `wallet.db`.
- Sauran rumbun bayanan ba a **rufaffen bayanai** ba. Ana iya karanta tarihin mu'amalar kudi, adireshoshin karbar kudi, da viewing keys idan wani ya sami fayil ɗin.
- Ana iya kare identity da kalmar sirri (`generate-encryption-identity -p`). Buɗe ta da RPC na `walletpassphrase`; kulle ta da `walletlock`.
- Idan aka rasa fayil ɗin identity ko kalmar sirrinsa, ba za a iya dawo da maɓallan kashe kuɗi ba. Ku yi ajiyar kwafin identity, kowace jimlar kalmomi, da kuma kowane kwafin `wallet.db` da kuke riƙe dabam, a ɓoye.

Kwafar `wallet.db` da hannu yayin da Zallet ke aiki ba hanya ce mai aminci ta ajiyar kwafi ba: SQLite na iya lalacewa. Tun daga v0.1.0-beta.4, ku yi amfani da umarnin [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Yana rubuta hoton ajiyar da ya dace da mu'amalar kudi kuma aka bincika amincinsa daga wallet da ke aiki ko a kashe. Idan aka ba shi kundin adireshi, zai sanya wa fayil ɗin suna `zallet-wallet-backup-<UTC time>.db`, kuma ba ya taɓa maye gurbin fayil ɗin da ya riga ya kasance. Zai daina aiki tare da saƙon kuskure bayan mintuna goma idan rubuce-rubucen wallet marasa yankewa (misali, yayin daidaitawar farko) suka ci gaba da sake fara kwafin: ku sake gwadawa daga baya ko ku fara kashe wallet. Ajiyar kwafin ba ta haɗa da fayil ɗin identity na age. Ku yi ajiyar kwafinsa sau ɗaya kuma ku adana shi dabam da ajiyar rumbun bayanai, domin duk mai riƙe da su biyun zai iya warware ɓoyayyen maɓallan.

---

## JSON-RPC

Zallet yana aiwatar da wani ɓangare na RPC na wallet na `zcashd` ta HTTP tare da Basic auth. Ku ɗaure shi da loopback. Amfani daga nesa ya kamata ya bi ta hanyar ramin sadarwa mai rufaffen bayanai. Akwai `rpc.allow_insecure_remote_bind`, amma amfani da shi ba shi da aminci.

Muhimman bambance-bambance da `zcashd`:

- Filayen ma'aunin kuɗi a `getwalletinfo` ba su da komai. Ku yi amfani da `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Kudaden sarrafa mu'amalar suna bin **ZIP 317**. Babu `settxfee`.
- Ana sauya gina kashe kuɗi zuwa **PCZTs** (Mu'amalar Kudi ta Zcash da Aka Ƙirƙira Ɗan Kaɗan, ZIP 374). An ƙara RPC na PCZT a jerin beta.
- **Kulle daidaitawa** na duniya yana hana RPC na ma'aunin kuɗi da kashe kuɗi aiki yayin da wallet ke kamawa da bayanai ko murmurewa daga sake tsara chain (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Hanyoyin da aka cire da gangan sun haɗa da `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, da `encryptwallet`. An jera madadansu a cikin [LittafinZallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Abubuwan da ake buƙata da matsalolin da aka sani

Daga shafin littafin [Zebra game da Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Ku daidaita sigogin.** Zallet 0.1.0-beta.3 yana karanta tsarin rumbun bayanai na 28, wanda Zebra 6.x ke rubutawa. Zebra 7.0.0 yana rubuta tsarin 29, saboda haka backend na `zebra` na beta.3 ba zai iya karanta halinsa ba (jagorar haɓakawa ta Zebra ta ce wannan bai shafi backend na `zaino` ba). NU7 yana buƙatar Zebra 7.0.0 ko sama da haka, saboda haka ku duba bayanan sakin Zallet don sanin sigar Zebra da ake tallafawa kafin ku haɓaka ɗaya daga cikinsu.
- **Na'ura ɗaya.** Zallet yana karanta kundin cache na zebrad kai tsaye, don haka dole ne ya yi aiki a na'ura ɗaya da zebrad. Backend na nesa shawara ce kawai ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Ginin indexer.** Dole ne a gina zebrad da fasalin `indexer`. Fayilolin binary na sakin hukuma da hotunan Docker da aka buga ba su ƙunsa wannan fasalin ba. Idan babu shi, Zallet zai fara aiki amma ya karanta fihirisar mu'amalar kudi ta kashe kuɗi babu komai.
- **Ku kiyaye indexer daga jama'a.** Sabis ɗin gRPC na indexer ba shi da tantancewa. Ku ɗaure shi da loopback (littafin yana amfani da 127.0.0.1:8230, tare da JSON-RPC a 127.0.0.1:8232).
- **Backends.** Littafin ya ce daga sakin da zai biyo bayan beta.3, Zebra ne kaɗai backend na chain na Zallet. Backend na Zaino da aka bayyana a ƙasa ya shafi beta.3 da waɗanda suka gabace shi.

---

## Fara amfani

Hanyoyin shigarwa na hukuma (kunshin Debian, Docker, fayilolin binary na sakin hukuma) suna cikin [jagorar shigarwa](https://zcash.github.io/zallet/guide/installation/index.html). Sunayen rumbunan fayilolin sakin hukuma su ne `zallet-v<version>-linux-<amd64|arm64>.tar.gz`, kuma suna ƙunshe da `zallet` da `zallet-zebra`. Ana wallafa hotunan Docker a matsayin `zodlinc/zallet`.

Mafi ƙarancin matakan ƙirƙirar sabon wallet:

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

Ku nuna wa `[indexer]` adireshin JSON-RPC na `zebrad` na gida ta amfani da `validator_address`. Ana buƙatar wannan, kuma ba ya saita localhost a matsayin tsoho. Backend na zebra yana kuma buƙatar `[indexer.read_state_service]` da `zebrad` 7.0.0 ko sama da haka, da aka gina da fasalin `indexer`, kuma kundin halinsa yana kan wannan na'ura, domin Zallet ya iya karanta halin chain kai tsaye. `indexer.db_path` ya saita backend na Zaino da aka cire ne kawai: yanzu ana yin watsi da shi tare da gargaɗi.

Ana iya gina hotuna masu iya sake samarwa ta amfani da [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, ma'ajiyar hotunan containerd, GNU Make).

---

## Yin ƙaura daga zcashd

Ku riƙe tsohon kundin bayanan `zcashd` har sai kun tabbatar da ma'aunin kuɗi kuma kun gwada dawo da ajiyar kwafi.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` yana cikin gine-ginen da aka gina da fasalin `zcashd-import` kawai. Karanta `wallet.dat` yana buƙatar `db_dump` daga **Berkeley DB 6.2**, sigar da `zcashd` ya yi amfani da ita.

Bayanan mataki-mataki ga masu gudanarwa: [Jagorar Ƙaura: zcashd zuwa Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Dangantakar Zallet da sauran manhajoji

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Menene shi | Wallet RPC na full node | Sabar wallet mai fifita kariyar sirri | Wallet na masu amfani | Node na yarjejeniyar nodes | Indexer / madadin lightwalletd |
| Abin da yake maye gurbin | Wallet na `zcashd` | Ba kwafin `zcashd` ne da za a iya sakawa kai tsaye ba | Manhajojin waya/kwamfuta | Node na `zcashd` | `lightwalletd` |
| Yana buƙatar node na gida | Eh | Eh (Zebra a matsayin tsoho) | A'a (wallet mai sauƙi) | Shi ne node ɗin | Eh |
| Jituwa da RPC na zcashd | An tsara shi a matsayin hanyar jituwa | Ƙaramin ɓangaren da aka zaɓa kawai | Bai shafi ba | Yanayin jituwa na ɗan ɓangare / Zakura | API daban |
| Tsarin riƙe kuɗi | Mai gudanarwa yana riƙe maɓallai a cikin `wallet.db` | Sabar da za a iya dawo da ita daga seed | Maɓallan na'urar mai amfani | Babu wallet | Babu maɓallai |

Zallet da **zecd** duka za su iya kasancewa a gaban Zebra. Ku zaɓi Zallet idan kuna buƙatar tsarin wallet na `z_*` da hanyar ƙaura daga `wallet.dat`. Ku zaɓi zecd idan kuna son sabar da ta fi bayar da kariyar sirri, wadda a bayyane take cewa ba kwafin `zcashd` ba.

Akwai wani samfurin masu amfani daban a [zallet.io](https://www.zallet.io/) mai amfani da wannan suna. Wannan manhaja ba wannan aikin ba ce.

---

## Shafuka masu alaƙa

- [Cikakkun Nodes](/zcash-tech/full-nodes) — Zebra, Zakura, da node na `zcashd` da aka daina amfani da shi
- [Zebra Cikakken Node](/zcash-tech/zebra-full-node) — node ɗin da tsohon backend na Zallet ke karantawa
- [Zakura Node](/zcash-tech/zakura-node) — wani node na daban da ke tabbatar da inganci
- [Zaino](/zcash-tech/zaino) — indexer da sabar wallet mai sauƙi (ba backend na Zallet ba tun beta.4)
- [Tsarin Z3](Z3_Stack.md) — tsarin compose na Zebra + Zallet
- [zecd](/zcash-tech/zecd) — wani tsarin sabar wallet a kan librustzcash
- [ZcashDaidaita Wallet](/zcash-tech/zcash-wallet-syncing) — yadda wallet masu kariya ta sirri ke bincika chain
- [Viewing Keys](/zcash-tech/viewing-keys)

## Albarkatu

- [LittafinZallet](https://zcash.github.io/zallet/)
- [zcash/zallet a kan GitHub](https://github.com/zcash/zallet)
- [Fitowar sigogi](https://github.com/zcash/zallet/releases) · [Tarihin canje-canjen v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Canje-canjen ma'anar JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [Jagorar ƙaura ta ZecHub](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Jagorar Pi ta Raspberry (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (tsarin compose na Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
