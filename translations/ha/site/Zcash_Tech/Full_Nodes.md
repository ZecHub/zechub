<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Full Nodes (full node)

Full node yana adana cikakken kwafin Zcash sarkar tubalan (blockchain) kuma yana duba kowane sabon tubalin bayanai (block) da mu'amalar kudi (transaction) bisa ƙa'idojin yarjejeniyar nodes (consensus). Gudanar da naku yana nufin ku da kanku kuna tantance chain ɗin, maimakon amincewa da sabar wani.

## A taƙaice

<FaqGlance items='[{"label":"Zebra · Wanda aka ba da shawara","text":"Zcash Foundation, an rubuta shi da Rust. Aiwatarwa mai zaman kanta. Wallet (wallet) ɗinsa dabam yake (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Madadin","text":"Valar Group tare da Project Tachyon. Reshe ne na Zebra wanda ya dace da yarjejeniyar nodes, wallet ɗinsa kuma dabam yake.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · An dakatar","text":"Electric Coin Company. Aiwatarwa ta asali ce mai haɗa wallet a ciki. An dakatar da ita a ranar 18 ga Yuli 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Wanne za a yi amfani da shi:** Ku girka Zebra (`zebrad`) a yau. zcashd ya ƙare: an kai ranar dakatar da tallafinsa a ranar 18 ga Yuli 2026, a tsayin tubalin bayanai 3417100, kuma waɗannan nodes ba sa farawa kuma. Yanzu node da wallet shirye-shirye ne dabam, kuma Zallet yana aiki da node tare da adana makullai.

## Daidaitawa da buƙatu

| | Zebra | Zakura |
|---|---|---|
| **Sabuwar sigar da aka fitar** | 7.0.0 (30 Oktoba 2026) | 1.8.3 (5 Nuwamba 2026) |
| **Daidaitawa ta farko** | Daga farkon sarkar, kusan sa'o'i 20 bisa kwatancen da Zakura ya yi da kansa | Kimanin sau 5 da sauri, bisa ga Zakura |
| **Fara da sauri** | Babu | Hotunan sarka: kusan minti 37 don cikakken bayanai, ƙasa da minti 2 idan an rage bayanai |
| **Faifan ajiya (mainnet)** | Kimanin 300 GB kuma yana ƙaruwa | Kimanin 11 GB da hoton sarka mai rage bayanai |
| **Kayan aiki** | Ana ba da shawarar cibiyoyin sarrafawa 4, RAM 16 GB (mafi ƙaranci cibiyoyi 2, 4 GB) | Duba jagorar saukewa ta [](https://zakura.com/download/) |
| **Tashoshi** | 8233 mainnet, 18233 testnet | Tashoshin yarjejeniya iri ɗaya |
| **Ƙari** | [Zebra Full Node](/zcash-tech/zebra-full-node) | [Zakura Node](/zcash-tech/zakura-node) |

Gudun daidaitawa da lokutan hotunan sarka na Zakura alkaluman da aikin ya bayar ne da kansa, ba sakamakon gwaje-gwaje masu zaman kansu ba.

> **Sabunta NU7:** An kunna NU7 a mainnet a ranar 6 ga Nuwamba 2026, a tsayin tubalin bayanai 3,543,405, kuma Zebra 7.0.0 na tallafa masa. Dole ne nodes na mainnet su yi amfani da sigar da ke tallafa wa NU7 domin su bi sarkar yarjejeniya. Zebra 7 kuma yana sauya tsarin rumbun bayanansa daga v28 zuwa v29 a farkon farawa, ba tare da sake daidaitawa ba, amma Zebra 6.x ba zai iya karanta v29 ba, don haka komawa baya yana nufin sake daidaitawa gaba ɗaya. Ku yi ajiyar kwafin kundin adireshi na `state/v28` kafin sabuntawa. Ku duba fitowar sigogin [Zebra](https://github.com/ZcashFoundation/zebra/releases) domin sanin sigar yanzu.

## Ayyukan full node

Full node yana gudanar da cikakken kwafin blockchain kuma yana ba ku damar amfani da fasalullukan yarjejeniyar. Yana adana cikakken tarihin kowace mu'amalar kudi tun daga farkon sarka, don haka zai iya tantance ingancin sabbin mu'amalolin kudi da tubalan bayanai yayin da ake ƙarawa.

## Nau'o'in aiwatarwa

### Zebra

Zebra cikakken node ne mai zaman kansa, wanda aka shirya don amfani a aikace, wanda Zcash Foundation ya ƙirƙira kuma aka rubuta da Rust. Yana tantance tubalan bayanai da mu'amalolin kudi, yana shiga cikin hanyar sadarwar abokan hulɗa, kuma yana samar da hanyar RPC don manhajoji.

Wallet wani ɓangare ne dabam: [Zallet](https://github.com/zcash/zallet) yana aiki da node na Zebra kuma yana sarrafa makullai da ma'auni. Wannan ya maye gurbin zcashd, wanda ya haɗa node da wallet a cikin tsari guda.

Don hidimar wallets masu sauƙi masu kariya ta sirri, node yana aiki tare da manhajar tsara ma'auni: sananniyar [lightwalletd](https://github.com/zcash/lightwalletd) ko sabuwar [Zaino](/zcash-tech/zaino).

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [Littafin Zebra](https://zebra.zfnd.org), don umarnin saitawa
- [Zebra Full Node](/zcash-tech/zebra-full-node): matakan girkawa, saituna da buƙatun kayan aiki

### Zakura

Zakura cikakken node ne na biyu wanda ya dace da yarjejeniyar nodes, an samo shi daga Zebra kuma Valar Group tare da Project Tachyon ke haɓaka shi. Yana bin ƙa'idojin yarjejeniya iri ɗaya kuma yana ƙara saurin daidaitawa, rage bayanan tubalan da matakin dacewa da RPC na zcashd. Duba [Zakura Node](/zcash-tech/zakura-node).

### zcashd (an dakatar)

> **An dakatar da zcashd.** Electric Coin Company [ya sanar da dakatar da shi](https://z.cash/support/zcashd-deprecation/). An kai ranar dakatarwa ta atomatik a ranar 18 ga Yuli 2026, a tsayin tubalin bayanai 3417100: kowane node na zcashd 6.20.0 da ba a gyara ba ya kashe kansa a wannan tsayin kuma ya ƙi sake farawa, kuma manhajar ba ta tallafa wa NU6.3. Ku yi amfani da Zebra. Idan kuna da zcashd `wallet.dat`, ku bi [Jagorar Ƙaura: zcashd zuwa zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd shi ne cikakken node na farko na Zcash, wanda Electric Coin Company ya haɓaka kuma ya kula da shi, kuma yana bai wa manhajoji ayyukansa ta hanyar RPC. [lightwalletd](https://github.com/zcash/lightwalletd) misali ne na manhajar da aka gina bisa cikakken node domin masu habbaka manhaja su iya samar da wallets na wayar hannu masu sauƙi da kariya ta sirri ba tare da sadarwa kai tsaye da node ba. Tushen bayani: [Littafin zcashd](https://zcash.github.io/zcash/).

## Dalilin gudanar da node na kanku

- **Lafiyar hanyar sadarwa.** Kowanne node yana tallafa wa rarraba iko, yana taimakawa hana iko daga abokan gaba, kuma yana sa hanyar sadarwa ta jure wasu nau'o'in tangarda. Masu yaɗa bayanan DNS suna fitar da jerin amintattun nodes domin mu'amalolin kudi su yaɗu.
- **Tantancewa da kanku.** Kuna tantance kowace mu'amalar kudi da kowane tubalin bayanai da kanku, wanda ke kauce wa wasu haɗurran sirrin kudi da ke tattare da amfani da sabis na ɓangare na uku wajen tantancewa a madadinku.
- **Haɗi mai zaman kansa.** Node ɗinku na iya haɗuwa da hanyar sadarwa ta [Tor](https://zcash.github.io/zcash/user/tor.html), sannan sauran masu amfani su iya isa ga node ɗinku a asirce ta adireshinsa na .onion.
- **Hakar kudaden dijital.** Masu hakar ma'adinan crypto suna buƙatar full node don RPC na hakar kudaden dijital kamar `getblocktemplate` da `getmininginfo`. Duba [Jagorar Hakar Kudaden Dijital](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) ko shafin dandalin al'umma na [Zcash Masu Hakar Ma'adinan Crypto](https://forum.zcashcommunity.com/c/mining/13).
- **Bayanan hanyar sadarwa.** Misalan dandamali: [Zcash Mai Binciken Blockchain](https://mainnet.zcashexplorer.app) da [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). Haka kuma za ku iya taimakawa ta gudanar da gwaje-gwaje, bayar da shawarwarin ingantawa da samar da ma'aunai.

## Kurakurai da ake yawan yi

- Gina ko girka zcashd tare da tsammanin samun node mai aiki. An dakatar da zcashd a tsayin tubalin bayanai na dakatarwa, kuma ba zai sake farawa ba.
- Gudanar da node da zaton cewa wallet ɗin wayarku yanzu yana amfani da shi. Wallet mai sauƙi zai ci gaba da magana da sabar da aka saita masa har sai kun saita shi ya yi amfani da naku. Duba [Nodes na Lightwallet](/zcash-tech/lightwallet-nodes).
- Gudanar da `zebrad` kawai tare da tsammanin cewa wallets masu sauƙi za su haɗu. Node yana buƙatar manhajar tsara ma'auni a gefensa, ko dai lightwalletd ko [Zaino](/zcash-tech/zaino).
- Neman RPC na wallet a kan node. An koma da makullai da ma'auni zuwa Zallet.

## Shafuka masu alaƙa

- [Zebra Full Node](/zcash-tech/zebra-full-node) - girka, saita da gudanar da node ɗin da aka ba da shawara
- [Zakura Node](/zcash-tech/zakura-node) - nau'in node na biyu, wanda aka samo daga Zebra
- [Nodes na Lightwallet](/zcash-tech/lightwallet-nodes) - sabar da wallets masu sauƙi ke tambaya
- [Zaino](/zcash-tech/zaino) - manhajar tsara ma'auni ta Rust da ke hidimar wallets masu sauƙi
- [Zinder](/zcash-tech/zinder) - manhajar tsara ma'auni ta gwaji ta Zcash Foundation don Zebra da Zakura
- [Gudanar da Sabis na Zcash a NixOS](/guides/zcash-nixos) - Zebra, Zakura da manhajojin tsara ma'auni a matsayin sabis na NixOS masu keɓantaccen muhalli tare da zcash.nix
- [Zcash Daidaita Wallet](/zcash-tech/zcash-wallet-syncing) - dalilin da ya sa daidaitawa ke gudana yadda take

## Ƙarin koyo

- [Takardun tallafi](https://zcash.readthedocs.io/en/latest/)
- Sabar [Discord](https://discord.gg/zcash), ko ku tuntubi su a [X](https://X.com/ZecHub)
