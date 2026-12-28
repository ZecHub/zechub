<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet wallet ne mai cikakken node [full-node] ne na Zcash, wanda aka rubuta da Rust. Ya maye gurbin wallet ɗin da aka saka a cikin `zcashd` a da. Bayan `zcashd` ya kai ƙarshen tallafinsa a ranar 18 ga Yuli, 2026, a tsayin tubalin bayanai 3417100, an raba ayyukan yarjejeniyar nodes da na wallet: **Zebra** ko **Zakura** suna tabbatar da chain, yayin da **Zallet** ke riƙe da maɓallai, bincika Kimar kudi ta sirri, da samar da JSON-RPC na wallet.

Zallet yana cikin **gwajin beta** a yanzu. Ba a yi cikakken nazari a kansa ba. Canje-canjen da ke karya tsohuwar dacewa na iya buƙatar share wallet ɗin sannan a sake ƙirƙirarsa. Kada ku ɗauke shi a matsayin ajiyar kuɗin samarwa don adadi mai yawa na ZEC ba tare da karanta gargaɗin tsaro a cikin [Littafin Zallet](https://zcash.github.io/zallet/) ba.

---

## Taƙaitaccen bayani

- Zallet **wallet ne na RPC na full node**, ba wallet Mai sauki na wayar hannu ba, kuma ba node na yarjejeniyar nodes ba.
- Yana maye gurbin ɓangaren wallet na `zcashd`. ɓangaren node kuwa shi ne [Zebra](/zcash-tech/zebra-full-node) ko [Zakura](/zcash-tech/zakura-node).
- An rubuta shi da **Rust**, kuma yana da lasisin dual MIT / Apache-2.0. Ana kula da shi a [zcash/zallet](https://github.com/zcash/zallet).
- Sabon sigar da aka fitar: **v0.1.0-beta.4** (2 ga Nuwamba, 2026). Yana bin [NU7](NU7.md) kuma yana buƙatar `zebrad` 7.0.0 ko sabuwa.
- Yana karanta bayanan chain ta hanyar backend guda ɗaya, **zebra**: `ReadStateService` daga kundin bayanan yanayin `zebrad` da ke kan wannan na'ura, tare da JSON-RPC na Zebra. An cire backend na Zaino a v0.1.0-beta.4.
- Yana samar da wani ɓangare na **JSON-RPC mai dacewa da zcashd**. An canza wasu hanyoyi; an cire wasu da gangan.
- Ana rufaffen kayan maɓalli koyaushe da **age**. Tarihin mu'amalar kudi, adireshoshin karbar kudi, da viewing keys suna a bayyane a cikin `wallet.db`.
- Yana zuwa da binaries guda biyu a cikin rumbun da aka sanya hannu: `zallet` (mai ƙaddamarwa) da `zallet-zebra`. **Linux kawai** ake amfani da shi don daidaita wallet: babu backend na chain da ke aiki a macOS ko Windows tukuna.
- `zallet backup` (sabo a beta.4) yana ɗaukar hoton wallet mai daidaito, ko yana aiki ko a tsaye.
- Takardun hukuma: [Littafin Zallet](https://zcash.github.io/zallet/).

---

## Dalilin da ya sa Zallet yake

`zcashd` ya haɗa node na yarjejeniyar nodes da aka samo daga Bitcoin Core da wallet a cikin tsari guda. An daina amfani da wannan tsarin.

| Aiki | Tsohon tsarin | Tsarin yanzu |
|------|-----------|---------------|
| Yarjejeniyar nodes / P2P | `zcashd` | Zebra (`zebrad`) ko Zakura |
| Wallet / maɓallai / ma'aunin kuɗi | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Mai ƙididdige wallet Mai sauki | `lightwalletd` | Zaino ko `lightwalletd` |

Raba wallet da node yana nufin cewa:

- Ana iya sauya manhajar node (Zebra ko Zakura) ba tare da motsa maɓallai ba.
- Binciken wallet da ikon kashe kuɗi suna cikin wani tsari da za a iya kullewa dabam.
- Ma'anar RPC za ta iya bunƙasa zuwa asusu 32 na ZIP, Unified Addresses, da PCZTs maimakon ta tsaya kan tsofaffin quirks na `zcashd`.

Zallet shi ne wallet ɗin da aka yi wa masu gudanarwa waɗanda a da suke gudanar da `zcashd` a matsayin wallet mai kuɗi a shirye, backend na dandali na cinikin kudaden dijital, gidan rabon kudin gwaji, ko wallet na biyan ladan hakar kudaden dijital.

---

## Matsayi

Zallet yana cikin **gwajin beta**.

Ga abin da hakan yake nufi a aikace:

- Ana iya fitar da canje-canjen da ke karya tsohuwar dacewa a kowane beta. Wataƙila sai kun share kundin bayanai ku sake farawa.
- Ba a kwafe duk RPC na wallet na `zcashd` ba.
- Ma'anar wasu hanyoyin da aka kwafe ta bambanta da ta `zcashd`. Dole ne haɗe-haɗe su karanta [shafin sauye-sauyen ma'ana](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Ana ci gaba da haɓaka crates ɗin, kuma ba a yi cikakken nazari a kansu ba.
- Zallet **ba** ɗakin karatu na Rust ba ne. Babu tabbaci idan kun dogara da shi a matsayin ɗakin karatu.

A aika da ra'ayoyi zuwa [GitHubissues](https://github.com/zcash/zallet/issues/new) ko tashar `#wallet-dev` a [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

An tsara a shiga mataki na barga daga baya, bayan an samar da duk hanyoyin RPC da ake nufi. Daga nan za a sa ran masu kira su koma amfani da hanyoyin Zallet, tare da bambance-bambancen ma'ana da aka rubuta.

---

## Tsarin gine-gine

An raba Zallet zuwa wuraren aikin Cargo domin kowane backend na chain ya bi nasa jadawalin dogaro. Tun daga v0.1.0-beta.4, backend na zebra kaɗai ake fitarwa.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Binaries ɗin biyu suna buɗe `wallet.db` iri ɗaya. Har zuwa v0.1.0-beta.3, akwai kuma backend na `zallet-zaino`. Idan `zallet.toml` ɗinku ya ce `backend = "zaino"`, ku canza shi zuwa `backend = "zebra"`. Ba a buƙatar yin ƙaura da rumbun bayanan wallet, kuma ana iya share tsohon babban fayil ɗin `zaino` daga kundin bayanai.

Backend na zebra yana karanta rumbun bayanan yanayin `zebrad` kai tsaye, don haka yana buƙatar `zebrad` da aka gina da fasalin `indexer`, tare da kundin yanayinsa **a kan na'ura ɗaya**. Zallet a cikin akwati ɗaya da ke magana da `zebrad` a wani akwati ta hanyar network ba shi da saitin da ake tallafawa har sai an samar da backend mai amfani da network kawai ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Saitin turawa da aka saba:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet **wallet ne na full node**: yana buƙatar node na gida mai tabbatar da mu'amalar kudi. Ba wallet Mai sauki ba ne. Don wallet Mai sauki da sabar compact-block, duba [Zaino](/zcash-tech/zaino) da [Nodes na Lightwallet](/zcash-tech/lightwallet-nodes).

Tarin compose na Zcash Foundation’s [Z3](https://github.com/ZcashFoundation/z3) yana gudanar da Zebra + Zallet tare, tare da zaɓin gudanar da Zaino shi kaɗai don wallet Mai sauki na waje. Hotunan da aka kayyade a cikinsa sun riga NU7 da beta.4 na Zallet: duba [Tarin Z3](Z3_Stack.md) kafin amfani da shi.

---

## Asusu, adireshoshin karbar kudi, da maɓallai

An gina Zallet bisa asusu 32 na ZIP, ba bisa asusu guda na ɓoye na `zcashd` ba.

- Wallet na iya riƙe **mnemonics BIP 39 da yawa**. Kowace mnemonic tushen kashe kuɗi ce mai zaman kanta, wadda ake gane ta da **tambarin yatsa na seed** (`zip32seedfp1…`).
- Ana samo **Asusu** daga seed tare da lambar asusu ta ZIP 32. A cikin misalin Zallet guda, suna kuma da **UUID** na cikin gida. Asalin asusun da za a iya ɗauka shi ne `(seedfp, account index)`.
- Adireshoshin karbar kudi **Unified Addresses ne na ZIP 316**, waɗanda aka samar da `z_getaddressforaccount`. Asusu guda na iya samun adireshoshin karbar kudi masu bambance-bambancen da yawa; ba za a iya danganta masu karɓar kuɗi masu kariya ta sirri da juna a kan blockchain ba.
- Maɓallan kashe kuɗi da aka shigo da su (`z_importkey`) da adireshoshin karbar kudi na sa-ido-kawai (`z_importaddress`) suna zama asusun UUID waɗanda babu mnemonic da ta ƙunshi su.
- Ana iya fitar da viewing keys a shigo da su (`z_exportviewingkey`, `z_importviewingkey`), har da cikakkun viewing keys na unified da viewing keys masu shigowa.

Ba a aiwatar da `getnewaddress` ba. Ku yi amfani da `z_getnewaccount` da `z_getaddressforaccount`.

Idan `keystore.require_backup` yana kunne (siffar da aka ƙaura daga `zcashd` na `walletrequirebackup`), Zallet ba zai samo sabon ikon kashe kuɗi daga mnemonic ba idan ba a tabbatar da ajiyar kwafinta ba.

---

## Rufaffen bayanai da madadin kwafi

Ana **rufaffen** kayan maɓalli koyaushe. Babu yanayin da ba a yi rufaffen bayanai ba, kuma babu RPC na `encryptwallet` — ba a taɓa tallafa wa wannan hanyar `zcashd` cikakke ba.

- Saitawa yana ƙirƙirar identity na **age**, tare da tsohuwar hanya `{datadir}/encryption-identity.txt`.
- Ana adana mnemonics da maɓallan kashe kuɗi da aka shigo da su a matsayin ciphertexts na age a cikin `wallet.db`.
- Ba a yi rufaffen bayanai ga sauran rumbun bayanan ba. Tarihi, adireshoshin karbar kudi, da viewing keys ana iya karanta su idan wani ya sami fayil ɗin.
- Ana iya nannade identity da passphrase (`generate-encryption-identity -p`). Buɗe ta da RPC na `walletpassphrase`; kulle ta da `walletlock`.
- Idan aka rasa fayil ɗin identity ko passphrase ɗinsa, ba za a iya dawo da maɓallan kashe kuɗi ba. Ku yi madadin identity, kowace mnemonic, da kuma kowane kwafin `wallet.db` da kuke riƙe, a rufaffen bayanai dabam.

Kwafar `wallet.db` da hannu yayin da Zallet ke aiki ba madadin kwafi mai aminci ba ne: SQLite na iya lalacewa. Tun daga v0.1.0-beta.4, ku yi amfani da umarnin [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Yana rubuta hoton wallet mai daidaiton mu'amalar kudi, wanda aka duba ingancinsa, walau wallet ɗin yana aiki ko a tsaye. Idan aka ba shi kundin fayiloli, yana sanya wa fayil ɗin suna `zallet-wallet-backup-<UTC time>.db`, kuma ba ya taɓa rubuta a kan fayil ɗin da ya riga ya wanzu. Zai tsaya da saƙon kuskure bayan minti goma idan rubuce-rubucen wallet marasa tsayawa (misali, yayin daidaitawa na farko) suna ci gaba da sake fara aikin kwafa: ku sake gwadawa daga baya ko ku fara tsayar da wallet. Madadin kwafin **ba ya ƙunshi** fayil ɗin identity na age. Ku yi madadin kwafin wannan fayil sau ɗaya ku ajiye shi dabam da madadin rumbun bayanai, domin duk wanda ya riƙe su duka zai iya warware rufaffen maɓallai.

---

## JSON-RPC

Zallet yana aiwatar da wani ɓangare na RPC na wallet na `zcashd` ta HTTP tare da Basic auth. Ku ɗaure shi ga loopback. Amfani daga nesa ya kamata ya bi ta rami mai rufaffen bayanai. Akwai `rpc.allow_insecure_remote_bind`, kuma ba shi da aminci.

Bambance-bambance masu muhimmanci daga `zcashd`:

- Filayen ma'aunin kuɗi a kan `getwalletinfo` babu komai. Ku yi amfani da `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Kudin sarrafa mu'amalar suna bin **ZIP 317**. Babu `settxfee`.
- Ana matsar da gina kashe kuɗi zuwa **PCZTs** (Partially Created Zcash Transactions, ZIP 374). An fitar da RPC na PCZT a cikin jerin beta.
- **Kulle daidaitawa** na gaba ɗaya yana hana RPC na ma'aunin kuɗi da kashe kuɗi aiki yayin da wallet ke kamawa ko murmurewa daga sake tsarawa (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Hanyoyin da aka cire da gangan sun haɗa da `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, da `encryptwallet`. An jera hanyoyin maye gurbinsu a cikin [Littafin Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Abubuwan da ake buƙata da matsalolin da aka sani

Daga shafin littafin [Zebra game da Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Ku daidaita sigogin.** Zallet 0.1.0-beta.4 yana bin NU7, kuma backend ɗinsa na `zebra` yana buƙatar zebrad 7.0.0 ko sabuwa ([bayanan sakin sigar](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4)). Betas na baya (0.1.0-beta.3) suna karanta tsarin rumbun bayanai na 28, wanda Zebra 6.x ke rubutawa, kuma ba za su iya karanta yanayin tsarin 29 da Zebra 7.0.0 ke rubutawa ba.
- **Na'ura ɗaya.** Zallet yana karanta kundin cache na zebrad kai tsaye, don haka dole ne ya yi aiki a kan na'ura ɗaya da zebrad. Backend mai nisa shawara ce kawai a yanzu ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Ginin indexer.** Dole ne a gina zebrad tare da fasalin `indexer`. Binaries na sakin sigar da hotunan Docker da aka wallafa ba su ƙunshi shi ba. Idan babu wannan fasali, Zallet zai fara aiki amma ya karanta babu komai a ma'aunin mu'amalar kudi na kashe kuɗi.
- **Ku tsare indexer daga jama'a.** Sabis na gRPC na indexer ba shi da tantancewa. Ku ɗaure shi ga loopback (littafin yana amfani da 127.0.0.1:8230, tare da JSON-RPC a 127.0.0.1:8232).
- **Backends.** Tun daga 0.1.0-beta.4, Zebra shi kaɗai ne backend ɗin chain na Zallet. An cire backend na Zaino.

---

## Farawa

Hanyoyin shigarwa na hukuma (fakitin Debian, Docker, binaries na sakin sigar) suna cikin [jagorar shigarwa](https://zcash.github.io/zallet/guide/installation/index.html). Sunayen rumbun sakin sigar su ne `zallet-v<version>-linux-<amd64|arm64>.tar.gz`, kuma suna ƙunshe da `zallet` da `zallet-zebra`. Ana wallafa hotunan Docker a matsayin `zodlinc/zallet`.

Matakai kaɗan don fara sabon wallet:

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

Ku nuna wa `[indexer]` adireshin ƙarshen JSON-RPC na gida na `zebrad` da `validator_address`. Ana buƙatar wannan, kuma ba ya amfani da localhost a matsayin tsoho. Backend na zebra yana buƙatar kuma `[indexer.read_state_service]` da `zebrad` 7.0.0 ko sabuwa, wanda aka gina da fasalin `indexer`, kuma kundin yanayinsa yana kan wannan na'ura, domin Zallet ya iya karanta yanayin chain kai tsaye. `indexer.db_path` ya saita backend na Zaino da aka cire kawai: yanzu ana watsi da shi tare da gargaɗi.

Ana iya gina hotuna masu maimaituwar sakamako da [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, containerd image store, GNU Make).

---

## Yin ƙaura daga zcashd

Ku riƙe tsohon kundin bayanan `zcashd` har sai kun tabbatar da ma'aunin kuɗi kuma kun gwada dawo da madadin kwafi.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

Ana samun `migrate-zcashd-wallet` ne kawai a gine-ginen da ke da fasalin `zcashd-import`. Karanta `wallet.dat` yana buƙatar `db_dump` daga **Berkeley DB 6.2**, sigar da `zcashd` ya yi amfani da ita.

Matakan aiki dalla-dalla: [Jagorar Yin Ƙaura: zcashd zuwa Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Dangantakar Zallet da sauran manhajoji

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Menene shi | Wallet na RPC na full node | Sabar wallet mai fifita masu kariya ta sirri | Wallet na masu amfani | Node na yarjejeniyar nodes | Indexer / madadin lightwalletd |
| Abin da yake maye gurbi | Wallet na `zcashd` | Ba kwafin `zcashd` kai tsaye ba | Manhajojin wayar hannu/kwamfuta | Node na `zcashd` | `lightwalletd` |
| Yana buƙatar node na gida | Eh | Eh (Zebra a matsayin tsoho) | A'a (wallet Mai sauki) | Shi kansa node ne | Eh |
| Dacewar RPC na zcashd | An tsara shi a matsayin hanyar dacewa | Ƙaramin ɓangare da aka zaɓa kawai | Babu | Yanayi na ɗan dacewa / Zakura | API dabam |
| Tsarin ajiya | Mai gudanarwa yana riƙe da maɓallai a cikin `wallet.db` | Sabar da za a iya dawo da ita da seed | Maɓallai a na'urar mai amfani | Babu wallet | Babu maɓallai |

Zallet da **zecd** duka za su iya kasancewa a gaban Zebra. Ku zaɓi Zallet idan kuna buƙatar tsarin RPC na wallet na `z_*` da hanyar ƙaura daga `wallet.dat`. Ku zaɓi zecd idan kuna son sabar da ta fifita masu kariya ta sirri, wadda a fili ba kwafin `zcashd` ba ce.

---

## Shafuka masu alaƙa

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura, da tsohon node na `zcashd`
- [Zebra Full Node](/zcash-tech/zebra-full-node) — node ɗin da backend na asali na Zallet ke karantawa
- [Zakura Node](/zcash-tech/zakura-node) — wani node na daban mai tabbatar da mu'amalar kudi
- [Zaino](/zcash-tech/zaino) — indexer da sabar wallet Mai sauki (ba backend na Zallet ba tun beta.4)
- [Tarin Z3](Z3_Stack.md) — tarin compose na Zebra + Zallet
- [zecd](/zcash-tech/zecd) — wani tsarin sabar wallet a kan librustzcash
- [ZcashDaidaita Wallet](/zcash-tech/zcash-wallet-syncing) — yadda wallet masu kariya ta sirri ke bincika chain
- [Viewing Keys](/zcash-tech/viewing-keys)

## Albarkatu

- [LittafinZallet ](https://zcash.github.io/zallet/)
- [zcash/zallet a kan GitHub](https://github.com/zcash/zallet)
- [Sakewa](https://github.com/zcash/zallet/releases) · [bayanan canje-canje na v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Ma’anoni na JSON-RPC da aka sauya](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub jagorar ƙaura](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Jagorar Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet tsarin compose)](https://github.com/ZcashFoundation/z3)
- [Zcash Bincike da Ci gaba Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
