<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zallet

Zallet wallet ne na full node Zcash da aka rubuta da Rust. Shi ne maye gurbin wallet ɗin da a da aka saka cikin `zcashd`. Bayan da `zcashd` ya kai ƙarshen tallafinsa a ranar 18 ga Yuli 2026, a tsayin tubalin bayanai 3417100, an raba ayyukan yarjejeniyar nodes da wallet: **Zebra** ko **Zakura** ne ke tantance chain, yayin da **Zallet** ke riƙe da maɓallan sirri, bincika bayanan sirri, da samar da JSON-RPC na wallet.

A halin yanzu, Zallet yana cikin **beta**. Ba a yi cikakken bitarsa ba. Canje-canjen da ke karya daidaituwa na iya sa a share wallet ɗin a sake ƙirƙirarsa. Kada ku ɗauke shi a matsayin ajiyar kuɗi ta samarwa ga manyan adadin ZEC ba tare da karanta gargaɗin tsaro a cikin [Littafin Zallet](https://zcash.github.io/zallet/) ba.

---

## A taƙaice

- Zallet wallet ne na **full-node RPC**, ba wallet Mai sauƙi na wayar hannu ba, kuma ba node na yarjejeniyar nodes ba.
- Yana maye gurbin ɓangaren wallet na `zcashd`. ɓangaren node kuwa shi ne [Zebra](/zcash-tech/zebra-full-node) ko [Zakura](/zcash-tech/zakura-node).
- An rubuta shi da **Rust**, kuma yana da lasisi biyu, MIT / Apache-2.0; ana kula da shi a [zcash/zallet](https://github.com/zcash/zallet).
- Sabon sigar da aka wallafa: **v0.1.0-beta.4** (2 Nuwamba 2026). Yana bin [NU7](NU7.md) kuma yana buƙatar `zebrad` **7.0.0 ko daga baya**.
- Yana karanta bayanan chain ta hanyar backend guda ɗaya, **zebra**: `ReadStateService` a kan kundin yanayin `zebrad` da ke kan kwamfuta ɗaya, tare da JSON-RPC na Zebra. An cire backend na Zaino a v0.1.0-beta.4.
- Yana samar da wani ɓangare na **JSON-RPC mai dacewa da zcashd**. An sauya wasu hanyoyi; an kuma cire wasu da gangan.
- Ana rufaffen bayanan maɓallan sirri koyaushe da **age**. Tarihin mu'amalar kudi, adireshoshin karɓar kuɗi, da viewing keys suna a sarari a cikin `wallet.db`.
- An haɗa fayilolin binary guda biyu a cikin rumbun ajiya mai sa hannun dijital: `zallet` (mai ƙaddamarwa) da `zallet-zebra`. Ana amfani da **Linux kawai** wajen daidaita wallet: babu backend na chain da ke aiki a macOS ko Windows tukuna.
- `zallet backup` (sabon abu a beta.4) yana ɗaukar hoton tsarin da ya dace da juna na wallet mai gudana ko wanda aka dakatar.
- Takardun hukuma: [Littafin Zallet](https://zcash.github.io/zallet/).

---

## Dalilin da ya sa Zallet yake

`zcashd` ya haɗa node na yarjejeniyar nodes da aka samo daga Bitcoin Core da wallet a cikin tsari guda. Wannan tsarin ya ƙare.

| Aiki | Tsohon tsarin | Tsarin yanzu |
|------|-----------|---------------|
| Yarjejeniyar nodes / P2P | `zcashd` | Zebra (`zebrad`) ko Zakura |
| Wallet / maɓallan sirri / ma'auni | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Mai tsara bayanan light client | `lightwalletd` | Zaino ko `lightwalletd` |

Raba wallet daga node yana nufin:

- Ana iya sauya manhajar node (Zebra da Zakura) ba tare da matsar da maɓallan sirri ba.
- Binciken wallet da ikon kashe kuɗi suna gudana a wani tsari da za a iya kulle shi dabam.
- Ma'anar RPC na iya bunƙasa zuwa asusun ZIP 32, Unified Addresses, da PCZTs, maimakon kasancewa a daskарсан a kan abubuwan da suka bambanta na `zcashd`.

Zallet shi ne wallet da aka tanada ga masu gudanarwa waɗanda a baya ke gudanar da `zcashd` a matsayin wallet mai zafi, backend na dandali na cinikin kudaden dijital, gidan rabon kudin gwaji, ko wallet na biyan kuɗin hakar kudaden dijital.

---

## Matsayi

Zallet yana cikin **beta**. An jera Zallet v0.1.0-beta.2 (28 Yuli 2026) a matsayin mai iya Ironwood a cikin mai bibiyar wallets na dandalin al'umma na [Zcash](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Ba wannan mai bibiyar ba, kuma ba Littafin Zallet ba, da ya ambaci NU7.

Abin da wannan ke nufi a aikace:

- Canje-canjen da ke karya daidaituwa na iya faruwa a kowace beta. Wataƙila sai kun share kundin bayanai ku sake farawa.
- Ba a mayar da dukkan hanyoyin RPC na wallet na `zcashd` ba.
- Ma'anar wasu hanyoyin da aka mayar ta bambanta da ta `zcashd`. Dole ne haɗe-haɗe su karanta shafin [ma'anoni da aka sauya](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Ana ci gaba da haɓaka crates kuma ba a yi cikakken bitarsu ba.
- Zallet **ba** ɗakin karatu na Rust ba ne. Babu tabbaci idan kun dogara da shi a matsayin ɗaya.

Ku aika da ra'ayoyinku zuwa batutuwan [GitHub](https://github.com/zcash/zallet/issues/new) ko tashar `#wallet-dev` a cikin [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

Ana shirin matakin barga daga baya, da zarar an samar da RPC ɗin da ake nufi. A lokacin, za a sa ran masu kira su koma amfani da hanyoyin Zallet, har da bambance-bambancen ma'anar da aka rubuta.

---

## Tsarin gine-gine

An raba Zallet zuwa wuraren aiki na Cargo domin kowanne backend na chain ya iya bin jadawalin dogarorinsa. Tun daga v0.1.0-beta.4, backend na zebra ne kaɗai ake haɗawa.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Duk fayilolin binary biyun suna buɗe `wallet.db` ɗaya. Har zuwa v0.1.0-beta.3 akwai kuma backend na `zallet-zaino`. Idan `zallet.toml` ɗinku ya ce `backend = "zaino"`, ku sauya shi zuwa `backend = "zebra"`. Ba a buƙatar ƙaura ga rumbun bayanan wallet, kuma ana iya share tsohuwar babban fayil ɗin `zaino` daga kundin bayanai.

Backend na zebra yana karanta rumbun bayanan yanayin `zebrad` kai tsaye, don haka yana buƙatar `zebrad` da aka gina da fasalin `indexer`, tare da kundin yanayinsa **a kan kwamfuta ɗaya**. Ba a da tsarin da ake tallafawa inda Zallet a cikin kwantena ɗaya yake sadarwa da `zebrad` a wani kwantena ta hanyar network, har sai an samar da backend mai amfani da network kawai ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Tsarin tura manhaja na yau da kullum:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet wallet ne na **full node**: yana buƙatar node na gida mai tantancewa. Ba light client ba ne. Don wallets masu sauƙi da sabar tubalan bayanai masu taƙaitaccen bayani, duba [Zaino](/zcash-tech/zaino) da [Nodes na Lightwallet](/zcash-tech/lightwallet-nodes).

Tsarin compose na Zcash Foundation’s [Z3](https://github.com/ZcashFoundation/z3) yana gudanar da Zebra + Zallet tare, tare da zaɓin Zaino mai zaman kansa ga light clients na waje. Hotunan da aka kulle a cikinsa sun riga sun wanzu kafin NU7 da Zallet beta.4: duba [Tsarin Z3](Z3_Stack.md) kafin amfani da shi.

---

## Asusun ajiya, adireshoshin karɓar kuɗi, da maɓallan sirri

An gina Zallet bisa asusun ZIP 32, ba bisa asusun ɓoye guda ɗaya na `zcashd` ba.

- Wallet na iya riƙe **jimlolin tuna kalmomi BIP 39 da yawa**. Kowace jimla tushen kashe kuɗi ce mai zaman kanta, kuma ana bambance ta da **zanen yatsa na seed** (`zip32seedfp1…`).
- Ana samo **asusun ajiya** daga seed tare da lambar asusun ZIP 32. A cikin samfurin Zallet guda ɗaya, suna da **UUID** na cikin gida. Asalin asusu mai ɗaukuwa shi ne `(seedfp, account index)`.
- Adireshoshin karɓar kuɗi **Unified Addresses na ZIP 316** ne, waɗanda aka samar da `z_getaddressforaccount`. Asusu ɗaya na iya samun adireshoshin karɓar kuɗi da dama masu bambance-bambance; ba za a iya danganta masu karɓa na Mai kariya ta sirri da juna a kan blockchain ba.
- Maɓallan kashe kuɗi da aka shigo da su (`z_importkey`) da adireshoshin karɓar kuɗi na kallo-kawai (`z_importaddress`) suna zama asusun UUID waɗanda babu wata jimlar tuna kalmomi da ke rufe su.
- Ana iya fitarwa da shigo da viewing keys (`z_exportviewingkey`, `z_importviewingkey`), har da unified full viewing keys da incoming viewing keys.

Ba a aiwatar da `getnewaddress` ba. Ku yi amfani da `z_getnewaccount` da `z_getaddressforaccount`.

Idan an kunna `keystore.require_backup` (sigar da aka yi wa ƙaura daga `zcashd`’s `walletrequirebackup`), Zallet ba ya yarda a samo sabon ikon kashe kuɗi daga jimlar tuna kalmomi wadda ba a tabbatar da ajiyarta ba.

---

## Rufaffen bayanai da ajiyar kwafi

Ana **rufaffen bayanai** na maɓallan sirri **koyaushe**. Babu yanayin da ba a rufaffen bayanai, kuma babu RPC na `encryptwallet` — ba a taɓa samun cikakken tallafi ga wannan hanyar `zcashd` ba.

- Saitawa yana ƙirƙirar asalin **age**, tsohuwar hanyar fayil ita ce `{datadir}/encryption-identity.txt`.
- Ana adana jimlolin tuna kalmomi da maɓallan kashe kuɗi da aka shigo da su a matsayin rubutattun bayanan age a cikin `wallet.db`.
- Ba a **rufaffen bayanai** ga sauran rumbun bayanan. Ana iya karanta tarihi, adireshoshin karɓar kuɗi, da viewing keys idan wani ya samu fayil ɗin.
- Ana iya kare fayil ɗin asali da kalmar sirri (`generate-encryption-identity -p`). Buɗe shi da RPC na `walletpassphrase`; kulle shi da `walletlock`.
- Idan fayil ɗin asali ko kalmar sirrinsa ta ɓace, ba za a iya dawo da maɓallan kashe kuɗi ba. Ku yi kwafin ajiyar fayil ɗin asali da kowace jimlar tuna kalmomi, sannan ku yi kwafin ajiyar kowane `wallet.db` da kuke riƙe, a rufaffen yanayi dabam.

Kwafar `wallet.db` da hannu yayin da Zallet ke gudana ba amintacciyar hanyar ajiyar kwafi ba ce: SQLite na iya lalacewa. Tun daga v0.1.0-beta.4, ku yi amfani da umarnin [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Yana rubuta hoton tsarin wallet mai gudana ko wanda aka dakatar, wanda ya dace da mu'amalar kudi kuma aka tabbatar da ingancinsa. Idan aka ba shi kundin fayiloli, yana sanya wa fayil ɗin suna `zallet-wallet-backup-<UTC time>.db`, kuma ba ya taɓa sake rubuta fayil ɗin da yake akwai. Idan rubuce-rubucen wallet na ci gaba (misali yayin daidaitawa ta farko) suka sa aikin kwafi ya sake farawa, zai daina da sanarwa bayan minti goma: a sake gwadawa daga baya ko a fara dakatar da wallet. Kwafin ajiyar **ba ya haɗa** fayil ɗin asali na age. Ku yi masa kwafin ajiya sau ɗaya, sannan ku adana shi dabam da kwafin ajiyar rumbun bayanai, domin duk wanda yake da su duka zai iya warware rufaffen maɓallan.

---

## JSON-RPC

Zallet yana aiwatar da wani ɓangare na RPC ɗin wallet na `zcashd` ta HTTP tare da Basic auth. Ku ɗaure shi ga loopback. Amfani daga nesa ya kamata ya bi ta ramin sadarwa mai rufaffen bayanai. Akwai `rpc.allow_insecure_remote_bind`, kuma ba shi da aminci.

Muhimman bambance-bambance daga `zcashd`:

- Filayen ma'auni a kan `getwalletinfo` babu komai. Ku yi amfani da `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Ana ƙididdige kudin sarrafa mu'amalar bisa **ZIP 317**. Babu `settxfee`.
- Ana sauya gina kashe kuɗi zuwa amfani da **PCZTs** (Partially Created Zcash Transactions, ZIP 374). An ƙara RPC na PCZT a jerin beta.
- **Kulle daidaitawa** na gama-gari yana hana RPC na ma'auni da kashe kuɗi aiki yayin da wallet ke kamo baya ko murmurewa daga reorg (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Hanyoyin da aka cire da gangan sun haɗa da `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, da `encryptwallet`. An jera madadansu a cikin Littafin [Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Abubuwan da ake buƙata da matsalolin da aka sani

Daga shafin littafin [Zebra kan Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Ku daidaita sigogin.** Zallet 0.1.0-beta.3 yana karanta tsarin rumbun bayanai na 28, wanda Zebra 6.x ke rubutawa. Zebra 7.0.0 yana rubuta tsarin 29, don haka backend na `zebra` na beta.3 ba zai iya karanta yanayinsa ba (jagorar haɓakawa ta Zebra ta ce hakan bai shafi backend na `zaino` ba). NU7 yana buƙatar Zebra 7.0.0 ko daga baya, don haka ku duba bayanan sakin sigar Zallet don sanin sigar Zebra da ake tallafawa kafin haɓaka ɗayansu.
- **Kwamfuta ɗaya.** Zallet yana karanta kundin cache na zebrad kai tsaye, don haka dole ne ya gudana a kan kwamfuta ɗaya da zebrad. Backend na nesa shawara ce kawai ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Ginin mai tsara bayanai.** Dole ne a gina zebrad da fasalin `indexer`. Fayilolin binary na sakin sigogi da hotunan Docker da aka wallafa ba su haɗa da shi ba. Idan babu shi, Zallet zai fara aiki amma ya karanta ma'aunin mu'amalar kashe kuɗi babu komai.
- **Ku kiyaye mai tsara bayanai a sirrance.** Sabis ɗin gRPC na mai tsara bayanai ba shi da tantancewa. Ku ɗaure shi ga loopback (littafin yana amfani da 127.0.0.1:8230, tare da JSON-RPC a 127.0.0.1:8232).
- **Backends.** Littafin ya ce tun daga sakin sigar da ta biyo bayan beta.3, Zebra ne kaɗai backend na chain na Zallet. Backend na Zaino da aka bayyana a ƙasa ya shafi beta.3 da sigogin da suka gabace ta.

---

## Farawa

Hanyoyin girkawa na hukuma (fakitocin Debian, Docker, fayilolin binary na sakin sigogi) suna cikin [jagorar girkawa](https://zcash.github.io/zallet/guide/installation/index.html). Ana kiran rumbunan fayilolin sakin sigogi `zallet-v<version>-linux-<amd64|arm64>.tar.gz`, kuma suna ɗauke da `zallet` da `zallet-zebra`. Ana wallafa hotunan Docker a matsayin `zodlinc/zallet`.

Mafi ƙarancin tsarin ƙirƙirar sabon wallet:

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

Ku nuna wa `[indexer]` ƙarshen JSON-RPC na gida na `zebrad` ta amfani da `validator_address`. Ana buƙatar wannan kuma tsohon tsarin bai sa localhost ba. Backend na zebra yana kuma buƙatar `[indexer.read_state_service]` da `zebrad` 7.0.0 ko daga baya, wanda aka gina da fasalin `indexer`, kuma kundin yanayinsa yake kan kwamfuta ɗaya, ta yadda Zallet zai iya karanta yanayin chain kai tsaye. `indexer.db_path` ya saita backend na Zaino da aka cire kawai: yanzu ba a amfani da shi kuma ana nuna gargaɗi.

Ana iya gina hotuna masu maimaituwa da [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, wurin adana hotunan containerd, GNU Make).

---

## Ƙaura daga zcashd

Ku bar tsohon kundin bayanan `zcashd` har sai kun tabbatar da ma'auni kuma kun gwada dawo da bayanai daga kwafin ajiya.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` yana cikin gine-ginen da ke da fasalin `zcashd-import` kawai. Karanta `wallet.dat` yana buƙatar `db_dump` daga **Berkeley DB 6.2**, sigar da `zcashd` ya yi amfani da ita.

Umarnin mataki-mataki ga masu gudanarwa: [Jagorar Ƙaura: zcashd zuwa Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Dangantakar Zallet da sauran manhajoji

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Abin da yake | Wallet na RPC mai full node | Sabar wallet mai fifita Mai kariya ta sirri | Wallet na masu amfani | Node na yarjejeniyar nodes | Mai tsara bayanai / maye gurbin lightwalletd |
| Abin da yake maye gurbin | Wallet na `zcashd` | Ba kwafin `zcashd` da za a iya musanya kai tsaye ba | Manhajojin wayar hannu/kwamfuta | Node na `zcashd` | `lightwalletd` |
| Yana buƙatar node na gida | Ee | Ee (Zebra ta tsohuwa) | A'a (light client) | Shi ne node ɗin | Ee |
| Dacewar RPC na zcashd | An ƙera shi a matsayin hanyar dacewa | Ƙaramin ɓangare da aka zaɓa kawai | Bai dace ba | Wani ɓangare / yanayin dacewa da Zakura | API dabam |
| Tsarin riƙe kuɗi | Mai gudanarwa ne ke riƙe da maɓallan sirri a cikin `wallet.db` | Sabar da za a iya dawo da ita daga seed | Maɓallan na'urar mai amfani | Babu wallet | Babu maɓallan sirri |

Zallet da **zecd** duk za su iya zama a gaban Zebra. Ku zaɓi Zallet idan kuna buƙatar tsarin wallet na `z_*` da hanyar ƙaura daga `wallet.dat`. Ku zaɓi zecd idan kuna son sabar da ta fi mayar da hankali kan Mai kariya ta sirri, wadda a fili take **ba** kwafin `zcashd` ba.

Akwai wani samfurin mabukaci dabam a [zallet.io](https://www.zallet.io/) wanda ke amfani da wannan suna. Wannan manhaja ba ita ce wannan aikin ba.

---

## Shafuka masu alaƙa

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura, da tsohon node na `zcashd` da aka daina amfani da shi
- [Zebra Full Node](/zcash-tech/zebra-full-node) — node ɗin da backend na tsoho na Zallet ke karantawa
- [Zakura Node](/zcash-tech/zakura-node) — wani node na daban mai tantancewa
- [Zaino](/zcash-tech/zaino) — mai tsara bayanai da sabar light client (ba backend na Zallet ba tun beta.4)
- [Tsarin Z3](Z3_Stack.md) — tsarin compose na Zebra + Zallet
- [zecd](/zcash-tech/zecd) — wani tsarin ƙirar sabar wallet a kan librustzcash
- [ZcashDaidaita Wallet](/zcash-tech/zcash-wallet-syncing) — yadda wallets masu kariya ta sirri ke binciken chain
- [Viewing Keys](/zcash-tech/viewing-keys)

## Albarkatu

- [Littafin Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet a kan GitHub](https://github.com/zcash/zallet)
- [Sigar da aka saki](https://github.com/zcash/zallet/releases) · [Bayanan canje-canjen v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Ma'anonin JSON-RPC da aka sauya](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [Jagorar ƙaura ta ZecHub](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Jagorar Pi ta ZecHub Raspberry (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (tsarin compose na Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
