<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara shafi"/>
</a>


# Zcash Nodes na Lightwallet

## A taƙaice

* Yawancin mutane suna amfani da Zcash ta wallet Mai sauki, wadda ba ta sauke dukkan sarkar tubalan. Maimakon haka, tana magana da sabar da ta riga ta yi wannan aikin.
* Akwai sabar buɗaɗɗen tushe da dama da ke aiwatar da ka'idar wallet Mai sauki (`CompactTxStreamer` / ZIP-307):
  - **lightwalletd** (na asali, Go) — tana da tarihin aiki mafi tsawo; sigar v0.7.0 (Disamba 2026) ta ƙara tallafin NU8 / adireshoshin bayyane ga jama'a masu jure barazanar kwamfuta masu ƙididdiga.
  - **Zaino** (`zainod`, Rust) — mai ƙididdige bayanai da aka gina don zamanin bayan zcashd; madadin kai tsaye ga lightwalletd, kuma Umbriel Systems Ltd. ce ke kula da shi a yanzu.
  - **ztreamer** (Rust, Zcash Labs) — mai ƙididdige bayanai mai saurin aiki da ke tafiyar da cibiyar [fastz.cash](https://fastz.cash) ta jama'a; yana tallafa wa Zakura da aka haɗa ko na nesa.
  - **zingod** (Zingo Labs) — mai ƙididdige bayanai mai saurin sarrafawa don amfani a aikace; adireshin sabar jama'a a `zec.global`.
  - **Zinder** (Zcash Foundation, sigar alpha) — mai ƙididdige bayanai da ake gudanarwa a kan sabar mutum, tare da na'urar daidaitawa mai jituwa da lightwalletd da API ɗinsa mai ƙarin fasali.
  - **zero-indexer** (Shielded Labs) — keɓaɓɓen gaban aiki da aka tabbatar, wanda ke tattarawa da gauraya mu'amalolin kudi da ke kan iyakar pool (tsarin daidaita kudin shiga da fita) don ƙarin sirri.
  - Sauran (na gwaji ko na farko): zebrad’s CompactTxStreamer na asali, lightwalletd-rs.
* Maballan kashe kudinku ba sa barin na'urarku, kuma sabar ba za ta iya kashe kuɗinku ko karanta adadin kuɗi da sakonnin sirri da ke cikin mu'amalolin kudi masu kariya ta sirri gaba ɗaya ba.
* Abin da sabar za ta iya ganowa cikin sauƙi shi ne adireshin IP ɗinku da lokacin ayyukanku — mu'amalolin kudi masu kariya ta sirri suna kare abubuwan da ke kan blockchain, ba alaƙarku da sabar ba.
* Tor yana cire alamar adireshin IP; ana samunsa a wallet ɗin da aka gina bisa `zcash_client_backend`, kuma a cikin ZODL saitinsa yana cikin Advanced Settings.
* ZODL na Android (3.20.0 zuwa gaba) ma yana ɓoye adireshin IP ɗinku ta tsohuwa ta hanyar haɗi mai zaman kansa ta [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http): relay yana ganin adireshin IP ɗinku amma ba buƙatunku ba, kuma ƙofar ZODL tana ganin buƙatunku amma ba adireshin IP ɗinku ba.
* Kuna iya canza sabar da wallet ɗinku ke amfani da ita, ko ku tafiyar da taku. Duk sabarorin da aka ambata a sama buɗaɗɗen tushe ne kuma suna karantawa daga full node (Zebra ko Zakura).

## Bayani na Asali

Yawancin mutane suna amfani da Zcash ta wallet Mai sauki (light wallet), wanda ba ya sauke dukkan sarkar tubalan. Maimakon haka, yana magana da sabar da ta riga ta yi wannan aikin. Wannan shafi yana bayyana menene waɗannan sabar, abin da za su iya da wanda ba za su iya gani game da ku ba, yadda za ku bi da alaƙarku ta Tor, da yadda za ku canza sabar da wallet ɗinku ke amfani da ita.

Manhajoji da dama ne aka fi amfani da su wajen yi wa wallet Mai sauki hidima a yau. **lightwalletd** ita ce sabis ɗin asali, an rubuta ta da Go. **Zaino** sabon mai ƙididdige bayanai ne da aka rubuta da Rust, kuma an gina shi a matsayin wani ɓangare na aikin dakatar da amfani da zcashd. **ztreamer** mai ƙididdige bayanan Rust ne mai sauri daga Zcash Labs, wanda ke tafiyar da cibiyar fastz.cash ta jama'a. **zingod** mai ƙididdige bayanai ne da ake amfani da shi a aikace daga Zingo Labs. **Zinder** shi ne mai ƙididdige bayanai na Zcash Foundation da ake gudanarwa da kansa (alpha). **zero-indexer** wani keɓaɓɓen ɓangaren gaba ne na sirrin kudi daga Shielded Labs don mu'amalar kudi ta kan iyakar pool. Akwai kuma zaɓuɓɓukan gwaji da na farko (zebrad CompactTxStreamer na asali, lightwalletd-rs).

### Abin da sabar wallet Mai sauki ke yi

Sabar wallet Mai sauki tana tsakanin wallet ɗinku da blockchain na Zcash, tana kuma ba ta damar duba chain ba tare da amfani da bandwidth mai yawa ba. Tana yi muku abubuwa uku.

Tana aika tubalan bayanai ƙananu. Maimakon cikakkun tubalan bayanai, tana aika taƙaitaccen tsari da ke ɗauke da abin da wallet ke buƙata kawai domin gano biyan kudi zuwa adireshin karbar kudi mai kariya ta sirri, gano kashe Kimar kudi ta sirri, da sabunta shaidun wallet.

Tana isar da mu'amalolin kudinku. Idan kun aika kuɗi, wallet ɗinku yana miƙa mu'amalar kudin da aka kammala ga sabar, wadda ke watsa ta zuwa cibiyar sadarwa.

Tana amsa tambayoyi game da chain, kamar tsayin yanzu da bayanan kudin sarrafa mu'amalar da wallet ɗinku ke buƙata.

Wallet ɗinku har yanzu yana yin aikin sirri a cikin na'urar. Yana riƙe da maballan ku, yana gwada buɗe ɓoyayyun bayanai na tubalan don nemo Kimar kudi ta sirri, sannan yana gina da sanya hannu kan mu'amaloli a na'urarku.

### Abin da sabar za ta iya gani da wanda ba za ta iya gani ba

Wannan ɓangaren ne ake yawan fahimta ba daidai ba. Maballan ku ba sa barin na'urarku, amma hakan ba yana nufin sabar ba ta koyon komai game da ku.

Abin da aka dogara da shi a nan shi ne tsarin barazanar manhajar wallet ta [Zcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html), wanda ya dace ku karanta gaba ɗaya idan wannan batu yana da muhimmanci a gare ku. Ya bayyana nau'o'in maharan da dama. Wanda ya shafi wannan shafi shi ne maharin da zai iya sa ido kan zirga-zirgar bayanai tsakanin wallet ɗinku da intanet, da tsakanin sabar da intanet. Duk wanda ke tafiyar da sabar yana cikin wannan matsayi a wani ɓangare, domin wallet ɗinku yana haɗuwa da shi kai tsaye.

Mu fara da abin da ake karewa. A kan kowane maharin da aka bayyana a tsarin, har da wanda ya kutsa cikin sabar, ba zai iya “sanin kowane irin bayanin maballan sirrin mai amfani ba (maballan kashe kudi, viewing keys, jumlolin dawowa da wallet, da sauransu)”, ba zai iya satar kuɗinku ba, kuma ba zai iya tilasta muku aika kuɗin da ba ku yi niyya ba. Adadin kuɗi da sakonnin sirri da ke cikin mu'amalolin kudi masu kariya ta sirri gaba ɗaya suna nan a rufaffen bayanai.

Sai kuma abin da ba a karewa. Tsarin barazanar ya lissafa waɗannan a matsayin raunin da aka sani idan maharin yana sa ido kan zirga-zirgar bayanai:

| Rauni | Yadda |
|:--|:--|
| Gano ko kai wanene | “Maharin ya san adireshin IP na mai amfani, wanda zai iya taimaka masa gano ainihin sunan mai amfani” |
| Gano kusan inda kake | Neman adireshin IP ɗinka “a cikin kundin bayanan gano wuri don kusantar sanin wurinka” |
| Gano ko ka aika ko ka karɓi mu'amalar kudi mai kariya ta sirri, da lokacin da ka yi haka | “Aika kuɗi yana amfani da bandwidth mafi yawa, kuma ana iya gani ko da haɗin yana a rufaffen bayanai.” Tsarin ya lura cewa sabar kanta tana iya ganin aikin aikawa da karɓa |
| Ƙirga yawan mu'amalolin kudi da ka yi a tsawon lokaci | Irin waɗannan alamu na amfani da bandwidth, amma ana sa musu ido na tsawon lokaci |
| Gano maimaitattun tsarin biyan kudi | Lura da lokacin da ayyuka ke faruwa |
| Gano ko adireshin karbar kudi naka ne | Maharinin da ya riga ya san adireshin “zai iya aika kuɗi zuwa wannan adireshi sannan ya sa ido don ganin ko amfani da bandwidth daga wallet ɗinka ya ƙaru ba zato ba tsammani” yayin da wallet ɗinka ke ɗauko shi |

Tsarin ya kuma lura cewa yanayin da aka saba ɗauka yana buƙatar “dangantakar amana tsakanin mai amfani da mai tafiyar da sabar lightwalletd”.

Saboda haka, ga taƙaitaccen bayani na gaskiya. Sabar wallet Mai sauki ba za ta iya kashe kuɗinku ba, kuma ba za ta iya karanta adadin kuɗi ko sakonnin sirri da ke cikin mu'amalolin kudinku masu kariya ta sirri ba. Amma tana iya ganin adireshin IP ɗinku da lokacin ayyukanku cikin sauƙi, kuma waɗannan biyun tare za su iya bayyana abubuwa da yawa game da mutum. Mu'amalolin kudi masu kariya ta sirri suna kare abubuwan da ke kan blockchain. Su kaɗai ba sa ɓoye alaƙarku da sabar.

## Misali / Kwatanci

Ku yi tunanin ɗakin karatu na jama'a da ke da kowane jaridar da aka taɓa bugawa. Full node mai karatu ne da ya kai dukan kundin jaridu gida. Wallet Mai sauki mai karatu ne da ke neman ma'aikacin ɗakin karatu ya ba shi taƙaitaccen bayani na kullum — takarda siririya da ke ɗauke da isasshen bayani kawai don gano ko wani abu ya shafe shi.

An rufe taƙaitaccen bayanin: ma'aikacin ɗakin karatu yana shirya shi ba tare da ya iya karanta abubuwan da suka shafe ku ba, sannan ku buɗe shi a gida da maballinku. Wannan shi ne tubalin bayanai ƙanƙani, kuma buɗe shi a na'urarku shi ne gwajin buɗe ɓoyayyun bayanai.

Amma har yanzu ma'aikacin ɗakin karatu yana ganin mai karatun da ya shigo, lokacin da ya shigo, da kaurin kunshin da ya fita da shi. Wannan shi ne adireshin IP da lokacin aiki — ana iya gani daga teburin ma'aikacin ko da an rufe ambulan sosai. Tor kwatankwacin aika saƙo ne ta hannun ɗan aikawa da ba a san shi ba: ma'aikacin ɗakin karatu har yanzu yana miƙa kunshin ɗaya, amma ba ya san gidan da za a kai shi.

## Cikakken Bayani

### Bi da alaƙa ta Tor

Tor yana yanke alaƙar da ke tsakanin adireshin IP ɗinku da zirga-zirgar bayanan wallet, yana cire alamar ganowa mafi ƙarfi a teburin da ke sama.

Ana samun tallafi a cikin ɗakunan karatu na Rust da wallet ɗin Zcash da dama ke amfani da su. zcash_client_backend ya ƙunshi ɓangaren Tor da aka gina bisa [Arti](https://tpo.pages.torproject.net/core/arti/), aiwatarwar Rust ta Tor, don wallet ya iya bi da daidaita bayanai, watsa mu'amalar kudi, da neman farashi ta Tor ba tare da haɗa wani abokin ciniki na Tor na daban ba.

Masu haɓaka Zaino suna yin irin wannan hujja, suna ambaton tsarin barazanar kai tsaye: akwai “buƙatar amfani da hanyoyin sadarwa na ɓoye suna (kamar Nym ko Tor) don ɓoye ainihin abokan ciniki daga sabar ƙididdige bayanan Zcash”.

A cikin **ZODL**, Tor yana cikin saitunan Advanced Settings. Bayanan sabon sigar wallet sun umurci masu amfani su zaɓi yanayin haɗi na hannu “sannan su kunna Tor a cikin Advanced Settings” idan suna “son rage bayyanar bayanan ƙarin bayani”, kuma manhajar tana ba da zaɓin kunna Tor kafin ku dawo da wallet, lokacin da adireshin IP sabo zai iya alaƙanta da duk tarihin wallet ɗin.

Akwai abubuwa biyu da ya kamata a lura da su. Tor yana ɓoye adireshin IP ɗinku daga sabar, amma ba ya canza abin da sabar ke koya daga buƙatun da kuke yi. Kuma hanyar sadarwar onion tana ƙara jinkiri, don haka daidaita bayanai kan ɗauki lokaci mai tsawo. Tafiyar da sabar taku tana guje wa batun amana ta wata hanya, domin a lokacin ku ne mai tafiyar da ita.

### Haɗi na sirri ta hanyar OHTTP

Tun daga 3.20.0 (Nuwamba 2026), ZODL na Android yana haɗuwa da sabobinsa ta [Oblivious HTTP](/zcash-tech/oblivious-http) ta tsohuwa. Wallet ɗin yana rufe kowace buƙata da aka aika zuwa ƙofar sadarwa ta ZODL ta amfani da OHTTP, sannan ya aika ta ta hanyar relay da wani ma'aikaci mai zaman kansa ke tafiyarwa. Relay ɗin yana ganin adireshin IP ɗinku amma ba ya ganin buƙatar; ƙofar sadarwa da lightwalletd da ke bayanta suna ganin buƙatar amma adireshin relay kaɗai suke gani. Wannan yana kare ku ne kawai muddin ma'aikatan relay da ƙofar sadarwa ba su haɗa bayanansu ba, kuma yana shafar sabobin ZODL kaɗai, ba sabar da kuka zaɓa da kanku ba.

### Sabbin sabar wallet Mai sauki a halin yanzu (Current light-wallet servers)

Duk waɗannan suna aiwatar da sabis ɗin gRPC da aka ayyana a ma'ajiyar [lightwallet-protocol](https://github.com/zcash/lightwallet-protocol), ko kuma suna da niyyar yin hakan, ko kuma suna aiki a gabansa. Wallet da ke aiki da ɗaya daga cikinsu, galibi yana aiki da sauran; bambance-bambancen suna cikin sauri, fasaloli, matakin ci gaba, ƙarin abubuwan sirri, da yadda suke samun bayanan chain.

| Sabar | Matsayi (Disamba 2026) | Tsarin baya | Bayanan kula |
|:--|:--|:--|:--|
| **lightwalletd** | Ana amfani da shi | JSON-RPC → Zebra / Zakura | Asalin aiwatarwa da Go. v0.7.0 (Disamba 2026) ya ƙara goyon bayan NU8 (adireshoshin bayyane ga jama'a masu kariya daga PQ, ZIP nazarin v7 mai sigar 248). Tsohowar lamba ta tashar sadarwa ita ce `:9067`. |
| **Zaino** (`zainod`) | Ya dace da amfani a samarwa | JSON-RPC ko yanayin Zebra a wannan host ɗin | Mai tsara bayanai na Rust daga ƙungiyar Zingo. Sabbin sigogi sun kai kusan 0.11.0. Akwai goyon bayan NU7 a reshen `feat/nu7`. Ana tilasta amfani da TLS ta tsohuwa. Madadin lightwalletd da za a iya sakawa kai tsaye. |
| **ztreamer** | Ana amfani da shi (fastz.cash) | Zakura a ciki ko na nesa | Mai tsara bayanai na Rust daga Zcash Labs. v0.2+ ya ƙara yanayin nesa (daidaitawa daga hoton yanayi, abokin hulɗa, ko Zakura na nesa) da CompactTxStreamer na P2P. Yana tafiyar da cibiyar sadarwar [fastz.cash](https://fastz.cash) ta yankuna. |
| **zingod** | Ana amfani da shi | Masu tabbatarwa + ma'ajiyoyin bayanai na gida | Mai tsara bayanai na Zingo Labs. Yana sarrafa bayanai da yawa, kuma yana shirye don NU7. Wurin shiga na jama'a `zec.global`. Tsarin sadarwa iri ɗaya da na lightwalletd. |
| **Zinder** | Farkon aiki / alpha | Ma'ajiyar bayanai tasa + adafta | Mai tsara bayanai na Zcash Foundation wanda ake gudanarwa a kan na'urar mai amfani. Yana magana da CompactTxStreamer ta adaftar daidaitawa (kuma yana da API na WalletQuery mai ƙarin fasaloli nasa). Yana karanta bayanai daga Zebra ko Zakura. Akwai wuraren shiga na jama'a masu TLS. |
| **zero-indexer** | Amfani na musamman a samarwa | Ƙarin shim a gaban sabar wallet Mai sauki da ake da ita | Gaban sabar Shielded Labs da aka tabbatar. Yana tattarawa tare da gauraya mu'amalar kudi da suka shafi iyakar pool (tsarin daidaita kudin shiga da fita) (ƙaura ta Orchard da Sapling) don kada mai gudanarwa ya iya danganta adireshin IP da adadin kuɗin da aka bayyana cikin sauƙi. Adireshin sabar da za a saka kai tsaye ga wallet masu goyon bayansa. |
| **zebrad na asali** | Na gwaji | Yana gudana a cikin shirin | Mai tsara bayanai na CompactTxStreamer a cikin Zebra da kansa (an haɗa shi a tsakiyar 2026). Rubutu a bayyane kawai, babu TLS. Ya dace da loopback / haɓakawa; bai dace a buɗe shi ga jama'a ba. |
| **lightwalletd-rs** | Beta | JSON-RPC na zebrad ko yanayin da aka haɗa a wuri ɗaya | Sake rubutawa da Rust. TLS a kunne ta tsohuwa. Ba a tantance shi ba; karancin wuraren da jama'a ke iya amfani da su. |

**NU8 Kimar kudi ta sirri (note) (an kunna ta a ranar 17 Disamba 2026 a tubalin bayanai 3,685,000):** Sabobin da wallets suna buƙatar sabuntawa don sarrafa adireshoshin bayyane ga jama'a na bayan ƙididdigar ƙwayoyi da sabon tsarin mu'amalar kudi. lightwalletd 0.7.0 shi ne sabuntawar misali; sauran sabobin suna bin diddiginsa.

### Zaino, mai ƙididdige bayanan Rust

[Zaino](/zcash-tech/zaino) manhaja ce mai ƙididdige bayanan Zcash [indexer], wadda ƙungiyar Zingo ta rubuta da Rust domin maye gurbin lightwalletd a matsayin wani ɓangare na aikin dakatar da zcashd. Tana ba da bayanai ga wallet Mai sauki [light client], cikakkun wallet, da masu binciken tubalin bayanai, tana karanta bayanan chain da Zebra ko cikakken mai tantancewa ke riƙe da su Zakura.

Ana ci gaba da haɓaka shi sosai. Sabbin fitowar manhaja (kusan 0.11.0) suna inganta gudanar da ayyuka a lokaci guda kuma suna ƙara fasaloli kamar `GetStandardFee`. Akwai tallafin NU7 a reshen `feat/nu7`. Yana ƙoƙarin ci gaba da dacewa da tsoffin sigogi na lightwalletd a duk inda zai yiwu, domin wallets su iya haɗawa da shi ba tare da sake rubuta su ba. Ana tilasta amfani da TLS ta tsohuwa sai dai idan an kashe shi a sarari.

Zaino yana da nasa shafi mai zane-zanen tsarin aiki, don haka wannan shafi zai yi bayani ne kawai kan rawar da yake takawa a matsayin sabar wallet Mai sauki.

### ztreamer da fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer) mai ƙididdige bayanan Zcash ne mai sauri kuma sabar wallet Mai sauki ce, Zcash Labs ya rubuta ta da Rust. An ƙera ta don rage jinkiri da iya sarrafa ayyuka da yawa, kuma ita ce ke tafiyar da cibiyar masu ƙididdige bayanan [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) ta jama'a (an sanar da ita a ranar 19 ga Nuwamba 2026).

fastz.cash tana tafiyar da sabar gefen yanki (a halin yanzu a Frankfurt, London, Virginia, Oregon, São Paulo, Singapore, da Osaka). Kowane yanki yana da nasa full node da ma'ajin bayanan ztreamer na gida. TLS yana ƙarewa a node. An auna matsakaicin lokacin amsa ta farko na kira na GetLatestBlock da kusan 35 ms a faɗin duniya. An bayar da rahoton cewa daidaita bayanan zangon tubalan bayanai ya kai sauri kusan sau 3 fiye da sabbin lightwalletd, tare da ƙaramin girman ma'ajin bayanai (~18 GB), wanda ke sauƙaƙa ƙara wasu wuraren gefen yanki.

Matsayi da adireshin sabar mafi kusa: [status.fastz.cash](https://status.fastz.cash).

**Bayani kan sirrin kudi:** fastz.cash tana kuma tafiyar da sabis ɗin wallet-pir na Valar Group. Masu amfani da Vizor za su iya amfani da shi a yau don yin tambayoyin daidaita bayanai cikin sirri, waɗanda ke rage ƙarin bayanan da sabar ke koya game da Kimar kudi ta sirri ko zangon bayanan da ake nema. Wannan ƙarin matakin sirrin kudi ne a saman tsarin barazanar wallet Mai sauki da aka bayyana a sama; ba ya maye gurbin Tor ko zaɓin wanda ke tafiyar da sabar.

Ztreamer [ztreamer] buɗaɗɗen manhaja ce, kuma za ku iya tafiyar da ita da kanku (a matsayin node [node] mai ɗauke da ita Zakura ko a yanayin nesa — ana aiki tare daga hoton ajiyar bayanai, wani abokin hulɗar ztreamer, ko wani node Zakura na nesa). Kamar lightwalletd da Zaino, tana samar da tsarin sadarwar wallet Mai sauki [light client] ta gRPC. Ana ci gaba da haɓaka ta, kuma an tsara ta don zama kayan aikin samarwa da kuma wurin gwada ingantawa na gaba ga tsarin sadarwar wallet Mai sauki. Sigar v0.2+ ta ƙara yanayin nesa da tallafin P2P CompactTxStreamer.

### zingod

[zingod](https://zingolabs.org/zingod/) mai nuna bayanan index ne da ake amfani da shi a aikace daga Zingo Labs. Yana bin ingantattun validators ɗaya ko fiye (Zebra ko Zakura), yana gina nasa indexes, kuma yana samar da daidaitaccen sabis na CompactTxStreamer gRPC. Yana iya sarrafa bayanai da yawa cikin sauri kuma yana shirye don NU7. Adireshin amfani na jama'a shi ne `zec.global` (yanayi a [status.zec.global](https://status.zec.global)).

### Zinder

[Zinder](/zcash-tech/zinder) manhaja ce mai tsara bayanai ta Zcash da ake gudanarwa a kan sabar mai zaman kanta, an rubuta ta da Rust kuma Zcash Foundation ne ya wallafa ta. Tana karanta chain sau ɗaya daga Zebra ko full node Zakura, tana adana tsayayyen bayaninsa (wanda aka ɗaure da “epoch”), sannan tana samar da wannan bayanin ga wallet da yawa, manhajoji da masu bincike a lokaci guda.

Hanyoyi biyu na haɗawa:

- Adaftar da ta dace da lightwalletd wadda ke amfani da `CompactTxStreamer`, domin wallets masu sauƙi da ake da su su iya haɗawa da ita ba tare da canza lambar shirye-shirye ba.
- Cikakken gRPC API na `WalletQuery` na musamman na Zinder, ga abokan hulɗa da ke son ƙarin damar amfani.

Yana matakin alpha a halin yanzu. API na asali, tsarin ajiya, da tsarin tura manhajar suna ci gaba da sauyawa. Gidauniyar tana gudanar da wuraren TLS na jama'a don adapter da API na asali. Maballai da binciken masu kariya ta sirri suna nan a cikin wallet.

Duba shafin musamman na [Zinder](/zcash-tech/zinder) don tsarin gine-gine, buƙatu (archive node, takamaiman sigogin Zebra/Zakura), da saitawa.

### zero-indexer

[zero-indexer](https://github.com/ShieldedLabs/zero-indexer) wani keɓantaccen tsarin gaba-gaba ne da aka tabbatar, wanda [Shielded Labs](https://shieldedlabs.net) suka gina. Ba madadin uwar garken wallet mai sauki (light-wallet server) don amfani na gama-gari ba ne. Yana aiki a gaban wata uwar garken wallet mai sauki da aka riga aka tanada, kuma an tsara shi don takamaiman matsalar sirrin kudi ta mu'amalar kudi da ke ketare iyakar pool (“tsarin daidaita kudin shiga da fita”).

Lokacin da Kimar kudi ta sirri [note] mai kariya ta sirri [shielded] ta ketare iyakar pool, misali, ta ƙaura daga Orchard ko Sapling, adadin kuɗin yana bayyana a kan blockchain ta ƙira domin a iya tantance tsarin daidaita kudin shiga da fita [turnstile]. Saboda haka, mai gudanar da sabar wallet Mai sauki [light-wallet] ta yau da kullum zai iya danganta adireshin IP ɗin da ya aika mu'amalar kudi da adadin kuɗin da aka bayyana. zero-indexer yana rage wannan dangantaka:

- Wani ƙaramin **shim** (wanda ke aiki a cikin wani amintaccen enclave da aka tabbatar) yana tsayawa a gaban sabar wallet mai sauƙi ta yau da kullum.
- **Shim** ɗin yana miƙa mu'amalar kudi da ke kan iyakar pool ga wani **hub**.
- Kowane tubalin bayanai 60 ko makamancin haka (kimanin mintuna 25), **hub** ɗin yana tantance batch ɗin kuma yana wallafa shi bayan ya gauraya mu'amalar kudi.
- Binciken mu'amalar kudi ma yana bi ta **hub** ɗin, domin mai sarrafa sabar ba zai iya sa ido cikin sauƙi kan yadda wallet ke debo mu'amalar kudin da ya aiko yanzu.

Ana amfani da shim ɗin zero-indexer don aiwatar da ƙa'idar wallet mai sauƙi (light-wallet protocol) iri ɗaya (ZIP-307), don haka ga wallet ɗin da ke goyon bayansa, canjin kawai shi ne wani adireshin uwar garke. Misalan jama'a sun haɗa da `zero.zec.rocks:443` da `shield.fastz.cash:443`. Ana wallafa matsayin tabbatarwa a kan [ZecBlock](https://zecblock.com/network/attestations).

Ya fi dacewa idan kuna ƙaura da kuɗi tsakanin pool kuma kuna son ƙarin kariya daga mai gudanarwa ya danganta adireshin IP ɗinku da adadin kuɗin da aka bayyana. Don daidaita wallet Mai kariya ta sirri da aika kuɗi na yau da kullum, zaɓi ne kawai.

### Tafiyar da taku

Zaɓi mafi ƙarfi shi ne ku zama mai gudanarwa da kanku, wanda ke kawar da batun amana gaba ɗaya. Manyan sabar masu lambar tushe a buɗe su ne:

- [lightwalletd](https://github.com/zcash/lightwalletd) (Je)
- [Zaino](https://github.com/zingolabs/zaino) (Rust)
- [ztreamer](https://github.com/zcashlabs/ztreamer) (Rust)
- [zingod](https://zingolabs.org/zingod/) (Zingo Labs)
- [Zinder](/zcash-tech/zinder) (Zcash Foundation, alpha)
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) (Shielded Labs, shirin musamman don gaba)

Suna karantawa daga cikakken mai tantancewa [full validator], don haka ku ma za ku buƙaci [Zebra](/zcash-tech/zebra-full-node) ko Zakura. Tarin kayan aiki na yau da kullum:

- Zebra ko Zakura + lightwalletd
- Zebra ko Zakura + Zaino
- Zakura (na ciki ko na nesa) + ztreamer
- Zebra ko Zakura + zingod
- Zebra ko Zakura + Zinder (tare da adaftansa na lightwalletd)
- Uwar garken light-wallet da ake da ita + zero-indexer shim (don sirrin kudi na tsarin daidaita kudin shiga da fita)

Ana tura sabar zec.rocks tare da [Zcash Stack](/guides/zcash-stack), wani jadawalin Helm na buɗaɗɗen tushe da kayan Compose na Docker da ke tafiyar da Zebra da lightwalletd (ko Zaino) tare.

## Abubuwan Da Za A Yi Amfani Da Su

### Jerin sabar

Shafin takaitaccen bayanai na [hosh.zec.rocks](https://hosh.zec.rocks/zec) yana bibiyar sabobin da jama'a ke iya gani da lafiyarsu, kuma shi ne wurin da za ku duba abin da ke aiki a zahiri. [status.zec.rocks](https://status.zec.rocks/) yana nuna halin ayyuka. Don hanyar sadarwar fastz.cash, duba [status.fastz.cash](https://status.fastz.cash). Don zingod, duba [status.zec.global](https://status.zec.global).

Sabar da aka jera a shafukan takaitaccen bayanai na jama'a a lokacin rubutawa:

| Sabarwaƙi | Bayanan kula |
|:--|:--|
| zec.rocks:443 | An jera wuraren haɗi na yankuna tare da shi a na.zec.rocks, eu.zec.rocks, ap.zec.rocks da sa.zec.rocks |
| zec-node.cakewallet.com:443 | A yankin Cake Wallet |
<<<<<<< Updated upstream
| zec.0xrpc.io:443 | 0xRPC ne ke sarrafa shi, yana bayar da wuraren haɗi na jama'a kyauta ga wasu chain, kuma yana neman gudummawa don biyan kuɗin ƙarfin aiki |
| zaino.unsafe.zec.rocks:443 | Misalin Zaino ne. Ku lura da sunan mai masaukin, ku ɗauke shi a matsayin na gwaji |
| testnet.zec.rocks:443 | Testnet, tare da jera misalin testnet na Zaino a zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Cibiyar sadarwar ztreamer ta jama'a ta Zcash Labs. Ku duba status.fastz.cash don wuraren haɗi na yankuna da lafiyar sabis. |
| zec.global | Wurin haɗi na jama'a na zingod na Zingo Labs. Ku duba status.zec.global. |
| zero.zec.rocks:443 | zero-indexer (Shielded Labs). Ku yi aiki tare kamar yadda aka saba; mu'amalar kudi ta tsarin daidaita kudin shiga da fita ta Orchard/Sapling tana zuwa ga cibiyar haɗin gwiwa, wadda ke wallafa su a dunkule tare da gauraya jerinsu. Matsayin shaidar tabbaci yana kan [ZecBlock](https://zecblock.com/network/attestations). |
| shield.fastz.cash:443 | Sabar zero-indexer ta Zcash Labs, mai tsari iri ɗaya da zero.zec.rocks. |
=======
| zec.0xrpc.io:443 | 0xRPC ne ke tafiyar da ita. Yana bayar da adireshoshin sabar jama'a kyauta don chain daban-daban, kuma yana neman gudummawa don biyan kuɗin iya aiki |
| zaino.unsafe.zec.rocks:443 | Sigar Zaino ce. Ku lura da sunan sabar, ku ɗauke ta a matsayin ta gwaji |
| testnet.zec.rocks:443 | Testnet ce, kuma an jera sigar testnet ta Zaino a zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Cibiyar ztreamer ta jama'a daga Zcash Labs. Duba status.fastz.cash don ganin adireshoshin yanki da lafiyarsu. |
| zero.zec.rocks:443 | Tana gudanar da [zero-indexer](https://github.com/ShieldedLabs/zero-indexer): ku daidaita kamar yadda aka saba; mu'amalar kudi ta Orchard tana zuwa wani cibiya da kowa ke rabawa, wadda ke wallafa su. Matsayin shaidar tabbatarwa yana kan [ZecBlock](https://zecblock.com/network/attestations) |
| shield.fastz.cash:443 | Sabar zero-indexer ta Zcash Labs ce, tana amfani da tsari iri ɗaya da zero.zec.rocks |
>>>>>>> Stashed changes

Ku duba shafukan takaitaccen bayanai maimakon dogaro da wannan jeri. Masu tafiyar da sabar suna zuwa su tafi, kuma bayanai a shafi irin wannan kan tsufa.

### Canza sabar a wallet ɗinku

Wannan ya dace idan kuna son zaɓar mai tafiyar da sabar da kuka amince da shi, raba ayyukanku tsakanin masu tafiyar da sabar daban-daban, ko haɗawa da sabarku.

Hanyoyin menu da ke ƙasa sun yi daidai lokacin da aka sabunta wannan shafi, amma tsarin wallet kan canza. Ku ɗauke su a matsayin jagora, ba takamaiman hanyar bi ba. Ku nemi Advanced Settings ko zaɓin sabar.

#### ZODL

A da ana kiranta Zashi. Danna alamar cog da ke saman kusurwar dama, sannan Advanced Settings. Tor yana a wannan allon. ZODL kuma tana bayar da gajeriyar hanyar Switch server idan sabar ta tsufa kuma hakan ya jawo rashin daidaita bayanai.

Tun daga 3.20.0, akan Android, allon uwar garken yana da hanyoyin haɗi guda uku: **Na sirri** (sabar ZODL ta hanyar OHTTP, tsohuwar zaɓi), **Na jama'a** (sabar jama'a mafi sauri, ana sauyawa kai tsaye) da **Na hannu** (uwar garken da kuka zaɓa, har da ta musamman). Sabar ta musamman da aka saita kafin sabuntawar tana nan yadda take.

#### Zkool

Wanda ya gaji Ywallet, daga mai haɓaka manhaja ɗaya (Ywallet kanta ba a ƙara kula da ita, kuma ba za ta iya bin hanyar sadarwa bayan Ironwood ba). Danna alamar gear (Open Settings) a saman allon asusu, sannan Light Node Server. Maɓallin jeri na kusa da shi yana ba ku damar zaɓar daga sabar da aka sani, kuma maɓallin Direct / Tor / Nym / Proxy da ke ƙasa yana saita yadda wallet ke haɗuwa.

#### Zingo

Danna menu mai layi uku a saman kusurwar hagu, sannan Settings, sannan gungura ƙasa.

![Zingo server settings](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

Danna menu mai layi uku a saman kusurwar hagu, sannan Settings, sannan Advanced.

![eZcash server settings](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

An ɗauki waɗannan hotunan allo a watan Maris na 2025, kuma manhajojin sun fitar da sabbin sigogi tun daga lokacin, don haka maɓallan na iya kasancewa a wani wuri yanzu.

## Kurakurai Na Yau Da Kullum

**Zaton cewa sabar za ta iya karanta mu'amalolin kudinku**. Ba za ta iya ba. Maballan ku suna nan a na'urarku, kuma adadin kuɗi da sakonnin sirri da ke cikin mu'amalolin kudi masu kariya ta sirri gaba ɗaya suna nan a rufaffen bayanai — har ma idan maharin ya kutsa cikin sabar.

**Fassara “mai kariya ta sirri” da cewa “alaƙa ba ta bayyana sunanka”**. Mu'amalolin kudi masu kariya ta sirri suna kare abubuwan da ke kan blockchain. Adireshin IP ɗinku da lokacin ayyukanku wani mataki ne na daban, kuma wannan matakin ne sabar ke gani.

**Zaton cewa Tor yana cire duk wata alama**. Tor yana ɓoye adireshin IP ɗinku daga sabar, amma ba ya canza abin da sabar ke koya daga buƙatun da kuke yi, kuma yana ƙara jinkirin daidaita bayanai.

**Dogaro da jerin sabar a shafin wiki**. Masu tafiyar da sabar suna zuwa su tafi. Ku duba [hosh.zec.rocks](https://hosh.zec.rocks/zec) da [status.fastz.cash](https://status.fastz.cash) don gano waɗanda ke aiki da gaske kafin ku haɗa wallet ɗinku da wata sabar.

## Taƙaitawa

Wallet Mai sauki suna ba ku damar amfani da pool mai kariya ta sirri ba tare da buƙatar sararin faifai mai yawa ba, kuma wannan ciniki ne mai kyau. Ku dai fahimci abin da kuke bayarwa. Sabar ba za ta iya ɗaukar kuɗinku ko karanta adadin kuɗi da aka ɓoye ba, amma tana iya ganin adireshin IP ɗinku da lokacin da kuke yin mu'amalolin kudi. Ku bi da alaƙarku ta Tor, ku zaɓi mai tafiyar da sabar da gangan, ko ku tafiyar da taku.

## Shafuka Masu Alaƙa

- [Wa Zai Iya Ganin Zcash Payment](/start-here/who-can-see-your-zcash-payment) — bayanin matakin farko kan wannan tambaya.
- [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) — yadda haɗin sirri na ZODL ke ɓoye adireshin IP ɗinku daga sabobinsa, da yadda yake kwatanta da Tor.
- [Abin da Mai Binciken Block Zai Iya Gani](/zcash-tech/what-a-block-explorer-can-see) — abin da ake iya gani a kan blockchain, sabanin abin da ake iya gani a sabar.
- [Zaino](/zcash-tech/zaino) — zane-zanen gine-ginen tsarin da kuma rawar da mai tsara fihirisa na Rust ke takawa.
- [Zinder](/zcash-tech/zinder) — alpha indexer na Zcash Foundation, wanda ke ba wallets masu sauƙi sabis ta hanyar adaftan da ya dace da lightwalletd.
- [Zebra Full Node](/zcash-tech/zebra-full-node) — mai tantancewa da sabar wallet mai sauƙi ke karɓar bayanai daga gare shi.
- [Zakura Node](/zcash-tech/zakura-node) — wani full node dabam (wanda aka samo daga Zebra, tare da datse bayanai da hotunan tsarin da aka adana).
- [Zcash Daidaita Bayanai da Wallet](/zcash-tech/zcash-wallet-syncing) — yadda wallet ɗinku ke sarrafa taƙaitattun tubalan bayanai da sabar ke aikowa.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — mai tsara fihirisar Rust mai sauri, wanda cibiyar sadarwar fastz.cash ke amfani da shi.
- [zingod](https://zingolabs.org/zingod/) — mai tsara fihirisar Zingo Labs da ake amfani da shi a samarwa.
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) — hanyar nuna bayanai ta gaba-gaba mai shaidar tabbaci ta Shielded Labs don ƙaura masu zaman kansu tsakanin iyakokin pool.

**An sabunta ta ƙarshe:** Disamba 2026
