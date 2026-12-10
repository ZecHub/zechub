<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Cikakkun nodes (Full Nodes)

Full node yana riƙe da cikakken kwafin Zcash sarkar tubalan (blockchain) kuma yana duba kowane sabon tubalin bayanai (block) da mu'amalar kudi (transaction) bisa ƙa'idojin yarjejeniyar nodes (consensus). Idan kuka gudanar da naku, kuna tabbatar da chain da kanku maimakon ku dogara ga sabar wani.

## A taƙaice

<FaqGlance items='[{"label":"Zebra · Wanda aka ba da shawara","text":"Zcash Foundation, an rubuta shi da Rust. Aiwatarwa mai zaman kanta. Wallet ɗinsa daban yake (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Madadin","text":"Valar Group tare da Project Tachyon. Reshen Zebra mai jituwa da yarjejeniyar nodes, wallet ɗinsa daban yake.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · An daina amfani da shi","text":"Electric Coin Company. Aiwatarwa ta asali mai haɗa wallet a cikinta. An dakatar da shi a ranar 18 ga Yuli, 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Wanne za a yi amfani da shi:** Ku girka Zebra (`zebrad`) a yau. An daina amfani da zcashd: an kai matsayin dakatarwa a ƙarshen tallafi a ranar 18 ga Yuli, 2026, a tsayin tubalin bayanai 3417100, kuma waɗannan nodes ba sa sake farawa. Yanzu node da wallet shirye-shirye ne daban-daban, kuma Zallet yana aiki tare da node kuma yana adana makullai.

## Daidaitawa da buƙatu

| | Zebra | Zakura |
|---|---|---|
| **Sabuwar sigar** | 7.0.0 (30 Oktoba, 2026) | 1.8.3 (5 Nuwamba, 2026) |
| **Daidaitawa na farko** | Daga farkon sarkar, kusan awa 20 bisa kwatancen da Zakura ya yi da kansa | Kusan sau 5 da sauri, bisa ga Zakura |
| **Saurin farawa** | Babu | Hotunan chain: cikakken tari yana ɗaukar kusan minti 37, wanda aka rage yana ƙasa da minti 2 |
| **Faifan ajiya (mainnet)** | Kusan 300 GB, kuma yana ƙaruwa | Kusan 11 GB da hoton chain da aka rage |
| **Kayan aiki** | Ana ba da shawarar cores 4 da RAM 16 GB (mafi ƙaranci cores 2 da GB 4) | Duba [jagorar saukewa](https://zakura.com/download/) |
| **Tashoshi** | 8233 mainnet, 18233 testnet | Tashoshin protocol iri ɗaya |
| **Ƙari** | [Zebra Full Node](/zcash-tech/zebra-full-node) | [Zakura Node](/zcash-tech/zakura-node) |

Gudun daidaitawa da lokutan hotunan chain na Zakura alkaluman aikin ne da kansa, ba sakamakon gwaje-gwaje masu zaman kansu ba.

> **Haɓakawa zuwa NU7:** An kunna NU7 a mainnet a ranar 6 ga Nuwamba, 2026, a tsayin tubalin bayanai 3,543,405, kuma Zebra 7.0.0 yana tallafa masa. Dole ne nodes na mainnet su yi amfani da sigar da ke tallafa wa NU7 domin su bi chain ɗin yarjejeniyar nodes. A karon farko da aka kunna shi, Zebra 7 yana sauya tsarin bayanansa daga v28 zuwa v29 ba tare da sake daidaitawa ba, amma Zebra 6.x ba zai iya karanta v29 ba, don haka komawa ga tsohuwar siga na nufin sake daidaitawa gaba ɗaya. Ku yi wa kundin adireshi na `state/v28` kwafin ajiya kafin haɓakawa. Ku duba [Zebra sakin sigogi](https://github.com/ZcashFoundation/zebra/releases) domin sanin sigar yanzu.

## Ayyukan full node

Full node yana gudanar da cikakken kwafin blockchain kuma yana ba ku damar amfani da fasalolin protocol ɗin. Yana riƙe da cikakken tarihin kowace mu'amalar kudi tun farkon chain, saboda haka yana iya tabbatar da ingancin sabbin mu'amaloli da tubalan bayanai yayin da ake ƙara su.

## Aiwatarwa daban-daban

### Zebra

Zebra full node ne mai zaman kansa, wanda yake shirye don amfani a aikace, wanda Zcash Foundation ya ƙirƙira kuma aka rubuta da Rust. Yana tantance tubalan bayanai da mu'amaloli, yana shiga cikin hanyar sadarwar tsakanin abokan hulɗa, kuma yana samar da hanyar RPC ga manhajoji.

Wallet wani ɓangare ne na daban: [Zallet](https://github.com/zcash/zallet) yana aiki tare da node na Zebra kuma yana sarrafa makullai da ma'auni. Wannan ya maye gurbin zcashd, wanda ya haɗa node da wallet a cikin tsari guda.

Domin yi wa wallet marasa nauyi masu kariya ta sirri hidima, node yana aiki tare da manhajar tsara bayanai: [lightwalletd](https://github.com/zcash/lightwalletd) da aka daɗe ana amfani da ita ko sabuwar [Zaino](/zcash-tech/zaino).

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [Littafin Zebra](https://zebra.zfnd.org), domin umarnin saitawa
- [Zebra Full Node](/zcash-tech/zebra-full-node): matakan girkawa, saituna da buƙatun kayan aiki

### Zakura

Zakura full node ne na biyu mai jituwa da yarjejeniyar nodes, wanda aka samo daga Zebra kuma Valar Group tare da Project Tachyon suke haɓakawa. Yana bin ƙa'idojin protocol iri ɗaya kuma yana ƙara saurin daidaitawa, rage tubalan bayanai da kuma tsarin dacewa da RPC na zcashd. Duba [Zakura Node](/zcash-tech/zakura-node).

### zcashd (an daina amfani da shi)

> **An daina amfani da zcashd.** Electric Coin Company [ya sanar da ƙarewar amfani da shi](https://z.cash/support/zcashd-deprecation/). An kai matsayin dakatarwa ta atomatik a ƙarshen tallafi a ranar 18 ga Yuli, 2026, a tsayin tubalin bayanai 3417100: kowane node na zcashd 6.20.0 da ba a gyara ba ya tsaya a wannan tsayin kuma ya ƙi sake farawa, kuma manhajar ba ta tallafa wa NU6.3. Ku yi amfani da Zebra. Idan kuna da zcashd `wallet.dat`, ku bi [Jagorar Ƙaura: zcashd zuwa zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd shi ne full node na asali na Zcash, wanda Electric Coin Company suka haɓaka kuma suka kula da shi, kuma yana ba manhajoji damar amfani da ayyukansa ta hanyar RPC. [lightwalletd](https://github.com/zcash/lightwalletd) misali ne na manhajar da aka gina bisa full node domin masu haɓaka manhaja su iya samar da wallet marasa nauyi masu kariya ta sirri, waɗanda suka dace da wayoyin hannu, ba tare da yin magana kai tsaye da node ba. Bayani: [Littafin zcashd](https://zcash.github.io/zcash/).

## Dalilan gudanar da naku node

- **Lafiyar hanyar sadarwa.** Kowane node yana tallafa wa rarraba iko, yana taimakawa hana masu adawa da hanyar sadarwa yin iko da ita, kuma yana sa hanyar sadarwar ta jure wasu nau'ikan tangarda. Masu samar da jerin DNS suna fitar da jerin nodes masu aminci domin mu'amaloli su yaɗu.
- **Tabbatarwa mai zaman kanta.** Kuna duba kowace mu'amalar kudi da kowane tubalin bayanai da kanku, wanda ke kauce wa wasu haɗurran sirrin kudi da ka iya tasowa idan kun yi amfani da sabis na wani ɓangare domin ya tabbatar muku.
- **Haɗi mai zaman sirri.** Naku node na iya haɗuwa da hanyar sadarwa ta [Tor](https://zcash.github.io/zcash/user/tor.html), sannan sauran masu amfani su iya isa ga node ɗinku a asirce ta adireshin .onion ɗinsa.
- **Hakar kudaden dijital.** Masu hakar ma'adinan crypto suna buƙatar full node domin RPC na hakar kudaden dijital kamar `getblocktemplate` da `getmininginfo`. Duba [Jagorar Hakar Kudaden Dijital](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) ko shafin Community Forum na [Zcash Masu Hakar Ma'adinai](https://forum.zcashcommunity.com/c/mining/13).
- **Bayanan hanyar sadarwa.** Misalan dandamali: [Zcash Mai Binciken Tubalan](https://mainnet.zcashexplorer.app) da [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). Haka kuma kuna iya taimakawa ta hanyar gudanar da gwaje-gwaje, ba da shawarwarin ingantawa da samar da ma'aunai.

## Kurakurai da ake yawan yi

- Gina ko girka zcashd da tsammanin samun node mai aiki. An dakatar da zcashd a tsayin ƙarewar amfani da shi, kuma ba zai sake farawa ba.
- Gudanar da node da ɗauka cewa wallet ɗin wayarku yanzu yana amfani da shi. Wallet mara nauyi yana ci gaba da magana da sabar da aka saita masa har sai kun nuna masa naku. Duba [Nodes na Wallet Marasa Nauyi](/zcash-tech/lightwallet-nodes).
- Gudanar da `zebrad` kawai da tsammanin wallet marasa nauyi za su iya haɗuwa da shi. Node ɗin yana buƙatar manhajar tsara bayanai a gefensa, ko dai lightwalletd ko [Zaino](/zcash-tech/zaino).
- Neman RPC na wallet a kan node. An koma da makullai da ma'auni zuwa Zallet.

## Shafuka masu alaƙa

- [Zebra Full Node](/zcash-tech/zebra-full-node) - girka, saita da gudanar da node ɗin da aka ba da shawara
- [Zakura Node](/zcash-tech/zakura-node) - aiwatarwar node ta biyu, wanda aka samo daga Zebra
- [Nodes na Wallet Marasa Nauyi](/zcash-tech/lightwallet-nodes) - sabar da wallet marasa nauyi ke tambaya
- [Zaino](/zcash-tech/zaino) - manhajar tsara bayanai ta Rust da ke yi wa wallet marasa nauyi hidima
- [Zinder](/zcash-tech/zinder) - manhajar tsara bayanai ta alpha ta Zcash Foundation don Zebra da Zakura
- [Gudanar da Sabis na Zcash a NixOS](/guides/zcash-nixos) - Zebra, Zakura da manhajojin tsara bayanai a matsayin sabis na NixOS masu kariya ta sandbox ta amfani da zcash.nix
- [Zcash Daidaita Wallet](/zcash-tech/zcash-wallet-syncing) - dalilin da ya sa daidaitawar ke gudana yadda take

## Ƙarin koyo

- [Takardun tallafi](https://zcash.readthedocs.io/en/latest/)
- [Sabar Discord](https://discord.gg/zcash), ko ku tuntube mu a [X](https://X.com/ZecHub)
