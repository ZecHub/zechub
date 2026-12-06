<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zallet

Zallet wallet ne na full node [full node] Zcash da aka rubuta da Rust. Shi ne maye gurbin wallet ɗin da aka saba haɗawa a cikin `zcashd`. Bayan `zcashd` ya kai ƙarshen tallafi a ranar 18 ga Yuli, 2026, a tsayin tubalin bayanai 3417100, an raba ayyukan yarjejeniyar nodes da na wallet: **Zebra** ko **Zakura** suna tantance chain, kuma **Zallet** yana riƙe da maɓallai, yana bincika kimar kudi ta sirri, kuma yana samar da JSON-RPC na wallet.

A halin yanzu Zallet yana cikin **beta**. Ba a gama bitarsa sosai ba. Canje-canjen da ke karya jituwa na iya buƙatar gogewa da sake ƙirƙirar wallet. Kada ku ɗauke shi a matsayin ajiyar kadarori ta samarwa don manyan adadin ZEC ba tare da karanta gargaɗin tsaro a cikin [Littafin Zallet](https://zcash.github.io/zallet/) ba.

---

## A taƙaice

- Zallet **wallet ne na full node RPC**, ba wallet Mai sauki na wayar hannu ba, kuma ba node na yarjejeniyar nodes ba.
- Yana maye gurbin rabin wallet na `zcashd`. Rabin node kuwa shi ne [Zebra](Zebra_Full_Node.md) ko [Zakura](Zakura_Node.md).
- An rubuta shi da **Rust**, kuma yana da lasisin MIT / Apache-2.0 guda biyu; ana kula da shi a [zcash/zallet](https://github.com/zcash/zallet).
- Sabon sigar da aka fitar: **v0.1.0-beta.4** (2 ga Nuwamba, 2026). Yana bin [NU7](NU7.md), kuma yana buƙatar `zebrad` 7.0.0 ko sabuwa.
- Yana karanta bayanan chain ta hanyar backend guda ɗaya, **zebra**: `ReadStateService` daga kundin bayanan yanayin `zebrad` da ke kan na'ura guda, tare da JSON-RPC na Zebra. An cire backend na Zaino a v0.1.0-beta.4.
- Yana samar da wani ɓangare na **JSON-RPC mai dacewa da zcashd**. An canza wasu hanyoyi; an kuma cire wasu da gangan.
- Ana ɓoye kayan maɓalli koyaushe da **age**. Tarihin mu'amala, adireshoshin karbar kudi, da viewing keys suna bayyane a cikin `wallet.db`.
- Yana zuwa da fayilolin binary guda biyu a cikin rumbun ajiyar da aka sa wa hannu: `zallet` (mai ƙaddamarwa) da `zallet-zebra`. **Linux kawai** ake da shi don daidaita wallet: babu backend na chain da ke aiki a macOS ko Windows tukuna.
- `zallet backup` (sabo a beta.4) yana ɗaukar cikakken kwafin bayanai mai daidaito daga wallet mai aiki ko wanda aka dakatar.
- Takardun hukuma: [Littafin Zallet](https://zcash.github.io/zallet/).

---

## Dalilin samuwar Zallet

`zcashd` ya haɗa node na yarjejeniyar nodes da aka samo daga Bitcoin Core da wallet a cikin tsari guda. An daina amfani da wannan tsari.

| Matsayi | Tsohon tsari | Tsarin yanzu |
|------|-----------|---------------|
| Yarjejeniyar nodes / P2P | `zcashd` | Zebra (`zebrad`) ko Zakura |
| Wallet / maɓallai / ma'aunin kuɗi | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Mai tsara bayanan light client | `lightwalletd` | Zaino ko `lightwalletd` |

Raba wallet da node yana nufin:

- Ana iya sauya manhajar node (Zebra ko Zakura) ba tare da matsar da maɓallai ba.
- Binciken wallet da ikon kashe kuɗi suna cikin wani tsari dabam da za a iya ƙara masa kariya.
- Ma'anar RPC na iya bunƙasa zuwa asusu 32 na ZIP, Unified Addresses, da PCZTs maimakon ta tsaya kan tsofaffin abubuwan da ba a canza ba na `zcashd`.

Zallet wallet ne da aka yi wa masu gudanarwa waɗanda a da suke gudanar da `zcashd` a matsayin wallet mai kuɗin amfani nan take, backend na dandali na cinikin kudaden dijital, gidan rabon kudin gwaji, ko wallet na biyan kuɗin hakar kudaden dijital.

---

## Matsayi

Zallet yana cikin **beta**.

Ga abin da hakan ke nufi a aikace:

- Za a iya fitar da canje-canjen da ke karya jituwa a kowace beta. Wataƙila sai kun goge kundin bayanai sannan ku fara daga farko.
- Ba a mayar da duk RPC na wallet na `zcashd` ba.
- Ma'anar wasu hanyoyin da aka mayar ta bambanta da ta `zcashd`. Dole ne haɗe-haɗe su karanta shafin [ma'anoni da aka canza](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Ana ci gaba da haɓaka crates ɗin, kuma ba a gama bitarsu sosai ba.
- Zallet **ba** ɗakin karatu na Rust ba ne. Babu tabbaci idan kun dogara da shi a matsayin ɗakin karatu.

A aika da ra'ayoyi zuwa [GitHubissues](https://github.com/zcash/zallet/issues/new) ko tashar `#wallet-dev` ta [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

Ana shirin wani mataki na stable daga baya, da zarar an samar da dukkan hanyoyin RPC da ake nufi. A lokacin, za a sa ran masu kira su ƙaura zuwa hanyoyin Zallet, tare da bambance-bambancen ma'ana da aka rubuta.

---

## Tsarin gine-gine

An raba Zallet zuwa wuraren aikin Cargo domin kowane backend na chain ya iya bin jadawalin dogaronsa. Tun v0.1.0-beta.4, backend na zebra kaɗai ake fitarwa.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Duk fayilolin binary biyu suna buɗe `wallet.db` iri ɗaya. Har zuwa v0.1.0-beta.3, akwai kuma backend na `zallet-zaino`. Idan `zallet.toml` ɗinku ya ce `backend = "zaino"`, ku canza shi zuwa `backend = "zebra"`. Ba a buƙatar ƙaura ga rumbun adana bayanan wallet, kuma ana iya goge tsohon babban fayil na `zaino` a cikin kundin bayanai.

Backend na zebra yana karanta rumbun bayanan yanayin `zebrad` kai tsaye, don haka yana buƙatar `zebrad` da aka gina da fasalin `indexer`, da kuma kundin yanayinsa **a kan na'ura guda**. Ba a da wani tsarin da ake tallafawa na Zallet a cikin wani container yana sadarwa da `zebrad` a wani container ta hanyar hanyar sadarwa har sai an samar da backend mai amfani da hanyar sadarwa kawai ([zallet#900](https://github.com/zcash/zallet/pull/900)).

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

Zallet **wallet ne na full node**: yana buƙatar node na gida mai tantancewa. Ba light client ba ne. Don wallet Mai sauki da sabar compact-block, duba [Zaino](Zaino.md) da [Nodes na Lightwallet](Lightwallet_Nodes.md).

Tsarin compose na Zcash Foundation’s [Z3](https://github.com/ZcashFoundation/z3) yana gudanar da Zebra + Zallet tare, tare da zaɓin gudanar da Zaino shi kaɗai don light clients na waje. Hotunan da aka ɗaure a cikin tsarin sun riga NU7 da Zallet beta.4: ku duba [Tsarin Z3](Z3_Stack.md) kafin amfani da shi.

---

## Asusu, adireshoshin karbar kudi, da maɓallai

An gina Zallet bisa asusu 32 na ZIP, ba bisa asusu guda na ɓoye na `zcashd` ba.

- Wallet na iya riƙe **jimlolin tunawa da BIP 39 da yawa**. Kowane jimla tushen kashe kuɗi ne mai zaman kansa, kuma ana gane shi da **zanen sawun seed** (`zip32seedfp1…`).
- Ana samo **Asusu** daga seed ta amfani da fihirisar asusu ta ZIP 32. A cikin misalin Zallet guda, suna kuma da **UUID** na gida. Asalin asusu mai ɗaukuwa shi ne `(seedfp, account index)`.
- Adireshoshin karbar kudi **Unified Addresses ne na ZIP 316**, waɗanda ake samarwa da `z_getaddressforaccount`. Asusu guda na iya samun adireshoshin karbar kudi masu bambancin iri da yawa; ba za a iya haɗa masu karɓar kuɗi masu kariya ta sirri da juna a kan blockchain ba.
- Maɓallan kashe kuɗi da aka shigo da su (`z_importkey`) da adireshoshin karbar kudi na kallo kawai (`z_importaddress`) suna zama asusun UUID waɗanda babu jimlar tunawa da ke rufe su.
- Ana iya fitar da viewing keys da shigo da su (`z_exportviewingkey`, `z_importviewingkey`), ciki har da unified full viewing keys da incoming viewing keys.

Ba a aiwatar da `getnewaddress` ba. Ku yi amfani da `z_getnewaccount` da `z_getaddressforaccount`.

Idan an kunna `keystore.require_backup` (sigar da aka yi ƙaura zuwa gare ta daga `zcashd`’s `walletrequirebackup`), Zallet ya ƙi samo sabon ikon kashe kuɗi daga jimlar tunawa idan ba a tabbatar da ajiyar madadinta ba.

---

## Rufaffen bayanai da ajiyar madadi

Ana **ɓoye** kayan maɓalli koyaushe. Babu yanayin da ba a ɓoye bayanai, kuma babu RPC na `encryptwallet` — ba a taɓa tallafa wa wannan hanyar ta `zcashd` gaba ɗaya ba.

- Saitawa yana ƙirƙirar asalin age, tsohuwar hanyar fayil ita ce `{datadir}/encryption-identity.txt`.
- Ana adana jimlolin tunawa da maɓallan kashe kuɗi da aka shigo da su a matsayin bayanan age da aka ɓoye a cikin `wallet.db`.
- Ba a ɓoye sauran rumbun bayanan ba. Ana iya karanta tarihin mu'amala, adireshoshin karbar kudi, da viewing keys idan wani ya sami fayil ɗin.
- Ana iya lulluɓe asalin da kalmar sirri (`generate-encryption-identity -p`). Ku buɗe shi da RPC na `walletpassphrase`; ku kulle shi da `walletlock`.
- Idan aka rasa fayil ɗin asalin ko kalmar sirrinsa, ba za a iya dawo da maɓallan kashe kuɗi ba. Ku adana asalin, kowace jimlar tunawa, da kuma (a ɓoye dabam) kowane kwafin `wallet.db` da kuke riƙewa.

Kwafar `wallet.db` da hannu yayin da Zallet ke aiki ba amintacciyar hanyar ajiyar madadi ba ce: SQLite na iya lalacewa yayin kwafa. Tun v0.1.0-beta.4, ku yi amfani da umarnin [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Yana rubuta cikakken kwafin bayanai mai daidaiton mu'amala, wanda aka tantance ingancinsa, daga wallet mai aiki ko wanda aka dakatar. Idan aka ba shi kundin adireshi, yana sanya wa fayil ɗin suna `zallet-wallet-backup-<UTC time>.db`, kuma ba ya taɓa rubuta a kan fayil ɗin da ya riga ya wanzu. Idan rubuce-rubucen wallet na ci gaba (misali yayin daidaitawa na farko) suka ci gaba da sake fara kwafa, zai daina bayan mintuna goma tare da sanarwa bayyananniya: ku sake gwadawa daga baya ko ku fara dakatar da wallet. Ajiyar madadin **ba ta ƙunshi fayil ɗin asalin age ba**. Ku adana wannan fayil sau ɗaya, dabam da ajiyar madadin rumbun bayanai, domin duk wanda ke da su duka zai iya ɓoye maɓallan.

---

## JSON-RPC

Zallet yana aiwatar da wani ɓangare na RPC na wallet na `zcashd` ta HTTP tare da Basic auth. Ku ɗaure shi ga loopback. Amfani daga nesa ya kamata ya bi ta ramin sadarwa mai ɓoyewa. Akwai `rpc.allow_insecure_remote_bind`, kuma ba shi da aminci.

Muhimman bambance-bambance daga `zcashd`:

- Filayen ma'aunin kuɗi a kan `getwalletinfo` babu komai. Ku yi amfani da `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Kudaden sarrafa mu'amala suna bin **ZIP 317**. Babu `settxfee`.
- Ana ci gaba da matsar da gina kashe kuɗi zuwa **PCZTs** (Partially Created Zcash Mu'amalolin kudi, ZIP 374). An fitar da RPC na PCZT a jerin beta.
- **Makullin daidaitawa** na gama-gari yana hana RPC na ma'aunin kuɗi da kashe kuɗi aiki yayin da wallet ke kamawa da chain ko murmurewa daga sake tsara bayanai (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Hanyoyin da aka cire da gangan sun haɗa da `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, da `encryptwallet`. An jera waɗanda suka maye gurbinsu a cikin [Littafin Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Farawa

Hanyoyin shigarwa na hukuma (fakitocin Debian, Docker, fayilolin binary na sigar fitarwa) suna cikin [jagorar shigarwa](https://zcash.github.io/zallet/guide/installation/index.html). Ana kiran rumbun ajiyar sigar fitarwa `zallet-v<version>-linux-<amd64|arm64>.tar.gz`, kuma yana ƙunshe da `zallet` da `zallet-zebra`. Ana wallafa hotunan Docker a matsayin `zodlinc/zallet`.

Ƙaramin tsarin ƙirƙirar sabon wallet:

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

Ku nuna wa `[indexer]` adireshin JSON-RPC na gida na `zebrad` da `validator_address`. Ana buƙatar wannan, kuma ba ya amfani da localhost ta atomatik. Backend na zebra kuma yana buƙatar `[indexer.read_state_service]` da `zebrad` 7.0.0 ko sabuwa da aka gina da fasalin `indexer`, tare da kundin yanayinsa a kan na'ura guda, domin Zallet ya iya karanta yanayin chain kai tsaye. `indexer.db_path` ya saita backend na Zaino da aka cire kawai: yanzu ana yin watsi da shi tare da gargaɗi.

Ana iya gina hotuna masu maimaituwar sakamako da [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, ma'ajiyar hotunan containerd, GNU Make).

---

## Ƙaura daga zcashd

Ku riƙe tsohon kundin bayanan `zcashd` har sai kun tabbatar da ma'aunin kuɗi kuma kun gwada dawo da ajiyar madadi.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

Ana samun `migrate-zcashd-wallet` ne kawai a ginin da ke da fasalin `zcashd-import`. Karanta `wallet.dat` yana buƙatar `db_dump` daga **Berkeley DB 6.2**, sigar da `zcashd` ya yi amfani da ita.

Bayanan mataki-mataki ga masu gudanarwa: [Jagorar Ƙaura: zcashd zuwa Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Alaƙar Zallet da sauran manhajoji

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Mene ne shi | Wallet RPC na full node | Sabar wallet da aka fi mayar da hankali kan kariyar sirri | Wallet na masu amfani | Node na yarjejeniyar nodes | Mai tsara bayanai / madadin lightwalletd |
| Abin da yake maye gurbinsa | Wallet na `zcashd` | Ba kwafin `zcashd` ne da za a iya musanya kai tsaye | Manhajojin wayar hannu/kwamfuta | Node na `zcashd` | `lightwalletd` |
| Yana buƙatar node na gida | Eh | Eh (Zebra ta tsohuwa) | A'a (light client) | Shi ne node ɗin | Eh |
| Daidaituwar RPC na zcashd | An tsara shi a matsayin hanyar da ta dace | Ƙaramin ɓangaren da aka zaɓa kawai | Bai shafi ba | Yanayin daidaituwa na bangare / Zakura | API daban |
| Tsarin riƙe kadarori | Mai gudanarwa yana riƙe maɓallai a cikin `wallet.db` | Sabar da za a iya dawo da ita daga seed | Maɓallan na'urar mai amfani | Babu wallet | Babu maɓallai |

Zallet da **zecd** dukansu za su iya kasancewa a gaban Zebra. Ku zaɓi Zallet idan kuna buƙatar tsarin wallet na `z_*` da hanyar ƙaura daga `wallet.dat`. Ku zaɓi zecd idan kuna son sabar da aka fi mayar da hankali kan kariyar sirri wadda ba ta zama kwafin `zcashd` ba.

Akwai wani samfurin masu amfani dabam a [zallet.io](https://www.zallet.io/) wanda ke amfani da wannan suna. Wannan manhaja ba ita ce wannan aikin ba.

---

## Shafuka masu alaƙa

- [Full Nodes](Full_Nodes.md) — Zebra, Zakura, da node na `zcashd` da aka daina amfani da shi
- [Zebra Full Node](Zebra_Full_Node.md) — node ɗin da backend na tsohuwa na Zallet ke karantawa
- [Zakura Node](Zakura_Node.md) — madadin node mai tantancewa
- [Zaino](Zaino.md) — mai tsara bayanai da sabar light client (ba backend na Zallet ba tun beta.4)
- [Tsarin Z3](Z3_Stack.md) — tsarin compose na Zebra + Zallet
- [zecd](ZECD.md) — wani tsarin ƙirar sabar wallet na librustzcash
- [ZcashDaidaita Wallet](Zcash_Wallet_Syncing.md) — yadda wallet masu kariya ta sirri ke binciken chain
- [Viewing Keys](Viewing_Keys.md)

## Albarkatu

- [Littafin Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet a GitHub](https://github.com/zcash/zallet)
- [Sigar fitarwa](https://github.com/zcash/zallet/releases) · [Bayanan canje-canje na v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Ma'anonin JSON-RPC da aka canza](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub jagorar ƙaura](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Jagorar Pi (Raspberry + Zebra)Zallet](/guides/raspberry-pi-4-full-node)
- [Z3 (tsarin compose na Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
