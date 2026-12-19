<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara shafi"/>
</a>


# Zcash Nodes na Lightwallet

## A taƙaice

* Yawancin mutane suna amfani da Zcash ta wallet Mai sauki (light wallet), wadda ba ta sauke dukkan sarkar tubalan. Maimakon haka, tana magana da sabar da ta riga ta yi wannan aikin.
* Manhajoji uku ne aka fi amfani da su wajen yi wa wallet Mai sauki hidima a yau: **lightwalletd** (na asali, Go), **Zaino** (mai ƙididdige bayanan Rust), da **ztreamer** (mai ƙididdige bayanan Rust mai saurin aiki daga Zcash Labs, wanda ke tafiyar da cibiyar fastz.cash ta jama'a).
* Maballan ku ba sa barin na'urarku, kuma sabar ba za ta iya kashe kuɗinku ko karanta adadin kuɗi da sakonnin sirri da ke cikin mu'amalolin kudi masu kariya ta sirri gaba ɗaya ba.
* Abin da sabar za ta iya ganowa cikin sauƙi shi ne adireshin IP ɗinku da lokacin ayyukanku — mu'amalolin kudi masu kariya ta sirri suna kare abubuwan da ke kan blockchain, ba alaƙarku da sabar ba.
* Tor yana cire alamar adireshin IP; yana samuwa a wallet ɗin da aka gina bisa `zcash_client_backend`, kuma a cikin ZODL yana cikin saitunan Advanced Settings.
* ZODL na Android (3.20.0 da sigogin baya) ma yana ɓoye adireshin IP ɗinku ta tsohuwa ta hanyar haɗi mai zaman kansa ta [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http): wani mai isar da saƙo yana ganin adireshin IP ɗinku amma ba buƙatunku ba, kuma ƙofar ZODL tana ganin buƙatunku amma ba adireshin IP ɗinku ba.
* Kuna iya canza sabar da wallet ɗinku ke amfani da ita, ko ku tafiyar da taku — lightwalletd, Zaino, da ztreamer duk buɗaɗɗen tushe ne.

## Bayani na Asali

Yawancin mutane suna amfani da Zcash ta wallet Mai sauki (light wallet), wanda ba ya sauke dukkan sarkar tubalan. Maimakon haka, yana magana da sabar da ta riga ta yi wannan aikin. Wannan shafi yana bayyana menene waɗannan sabar, abin da za su iya da wanda ba za su iya gani game da ku ba, yadda za ku bi da alaƙarku ta Tor, da yadda za ku canza sabar da wallet ɗinku ke amfani da ita.

Manhajoji uku ne aka fi amfani da su wajen yi wa wallet Mai sauki hidima a yau. **lightwalletd** ita ce sabis ɗin asali, an rubuta ta da Go. **Zaino** sabon mai ƙididdige bayanai ne da aka rubuta da Rust, kuma an gina shi a matsayin wani ɓangare na aikin dakatar da amfani da zcashd. **ztreamer** mai ƙididdige bayanan Rust ne mai sauri daga Zcash Labs, wanda ke tafiyar da cibiyar fastz.cash ta jama'a.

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

### Zaino, mai ƙididdige bayanan Rust

[Zaino](/zcash-tech/zaino) mai ƙididdige bayanai ne da ƙungiyar Zingo ta rubuta da Rust, an kuma gina shi don maye gurbin lightwalletd a matsayin wani ɓangare na aikin dakatar da amfani da zcashd. Yana yi wa wallet Mai sauki, wallet masu cikakken bayanai, da masu binciken tubalin bayanai hidima, yana karanta bayanan chain da “ko dai Zebra ko cikakken mai tabbatar da sahihanci na zcashd” ke riƙe.

Ana ci gaba da haɓaka shi, kuma an fitar da sigar 0.10.1 a watan Satumba na 2026. Manufarsa ita ce ya kasance mai jituwa da sigar baya ta lightwalletd inda zai yiwu, don wallet su iya haɗuwa da shi ba tare da sake rubuta su ba.

Zaino yana da nasa shafi mai zane-zanen tsarin aiki, don haka wannan shafi zai yi bayani ne kawai kan rawar da yake takawa a matsayin sabar wallet Mai sauki.

### ztreamer da fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer) mai ƙididdige bayanan Zcash ne mai sauri kuma sabar wallet Mai sauki ce, Zcash Labs ya rubuta ta da Rust. An ƙera ta don rage jinkiri da iya sarrafa ayyuka da yawa, kuma ita ce ke tafiyar da cibiyar masu ƙididdige bayanan [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) ta jama'a (an sanar da ita a ranar 19 ga Nuwamba 2026).

fastz.cash tana tafiyar da sabar gefen yanki (a halin yanzu a Frankfurt, London, Virginia, Oregon, São Paulo, Singapore, da Osaka). Kowane yanki yana da nasa full node da ma'ajin bayanan ztreamer na gida. TLS yana ƙarewa a node. An auna matsakaicin lokacin amsa ta farko na kira na GetLatestBlock da kusan 35 ms a faɗin duniya. An bayar da rahoton cewa daidaita bayanan zangon tubalan bayanai ya kai sauri kusan sau 3 fiye da sabbin lightwalletd, tare da ƙaramin girman ma'ajin bayanai (~18 GB), wanda ke sauƙaƙa ƙara wasu wuraren gefen yanki.

Matsayi da adireshin sabar mafi kusa: [status.fastz.cash](https://status.fastz.cash).

**Bayani kan sirrin kudi:** fastz.cash tana kuma tafiyar da sabis ɗin wallet-pir na Valar Group. Masu amfani da Vizor za su iya amfani da shi a yau don yin tambayoyin daidaita bayanai cikin sirri, waɗanda ke rage ƙarin bayanan da sabar ke koya game da Kimar kudi ta sirri ko zangon bayanan da ake nema. Wannan ƙarin matakin sirrin kudi ne a saman tsarin barazanar wallet Mai sauki da aka bayyana a sama; ba ya maye gurbin Tor ko zaɓin wanda ke tafiyar da sabar.

ztreamer buɗaɗɗen tushe ne kuma ana iya tafiyar da shi shi kaɗai (node na Zakura da aka haɗa ko yanayin nesa). Kamar lightwalletd da Zaino, yana samar da ka'idar wallet Mai sauki ta gRPC. Ana ci gaba da haɓaka shi, kuma ana amfani da shi a matsayin tsarin samar da sabis da kuma wurin gwaji don inganta ka'idojin wallet Mai sauki a nan gaba.

### Tafiyar da taku

Mafi kyawun zaɓi shi ne ku zama masu tafiyar da sabarku da kanku, wanda ke kawar da batun amana gaba ɗaya. Dukkan sabar ukun buɗaɗɗen tushe ne: [lightwalletd](https://github.com/zcash/lightwalletd) da aka rubuta da Go, [Zaino](https://github.com/zingolabs/zaino) da aka rubuta da Rust, da [ztreamer](https://github.com/zcashlabs/ztreamer) da aka rubuta da Rust. Suna karɓar bayanai daga cikakken mai tabbatar da sahihanci, don haka za ku kuma buƙaci [Zebra](/zcash-tech/zebra-full-node) ko Zakura. Ana girka sabar zec.rocks da [Zcash Stack](/guides/zcash-stack), kundin Helm mai buɗaɗɗen tushe da kayan Compose na Docker da ke tafiyar da Zebra da lightwalletd tare.

## Abubuwan Da Za A Yi Amfani Da Su

### Jerin sabar

Shafin takaitaccen bayanai na [hosh.zec.rocks](https://hosh.zec.rocks/zec) yana bibiyar sabar jama'a da lafiyarsu, kuma nan ne za a duba waɗanda ke aiki da gaske. [status.zec.rocks](https://status.zec.rocks/) yana nuna matsayin sabis. Don cibiyar fastz.cash, duba [status.fastz.cash](https://status.fastz.cash).

Sabar da aka jera a wannan shafin takaitaccen bayanai a lokacin rubuta wannan:

| Sabar | Bayanan kula |
|:--|:--|
| zec.rocks:443 | An jera adireshoshin yanki tare da ita a na.zec.rocks, eu.zec.rocks, ap.zec.rocks da sa.zec.rocks |
| zec-node.cakewallet.com:443 | A yankin Cake Wallet |
| zec.0xrpc.io:443 | 0xRPC ne ke tafiyar da ita. Yana bayar da adireshoshin sabar jama'a kyauta don chain daban-daban, kuma yana neman gudummawa don biyan kuɗin iya aiki |
| zaino.unsafe.zec.rocks:443 | Sigar Zaino ce. Ku lura da sunan sabar, ku ɗauke ta a matsayin ta gwaji |
| testnet.zec.rocks:443 | Testnet ce, kuma an jera sigar testnet ta Zaino a zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Cibiyar ztreamer ta jama'a daga Zcash Labs. Duba status.fastz.cash don ganin adireshoshin yanki da lafiyarsu. |
| zero.zec.rocks:443 | Tana gudanar da [zero-indexer](https://github.com/ShieldedLabs/zero-indexer): ku daidaita kamar yadda aka saba; mu'amalar kudi ta Orchard tana zuwa wani cibiya da kowa ke rabawa, wadda ke wallafa su. Matsayin shaidar tabbatarwa yana kan [ZecBlock](https://zecblock.com/network/attestations) |
| shield.fastz.cash:443 | Sabar zero-indexer ta Zcash Labs ce, tana amfani da tsari iri ɗaya da zero.zec.rocks |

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

- [Wa Zai Iya Ganin Zcash Payment](/start-here/who-can-see-your-zcash-payment) — bayanin wannan tambaya a matakin farko.
- [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) — yadda haɗin sirri na ZODL ke ɓoye adireshin IP ɗinku daga sabobinsa, da yadda yake kwatanta da Tor.
- [Abin da Mai Binciken Tubalin Bayanai Zai Iya Gani](/zcash-tech/what-a-block-explorer-can-see) — abin da ake iya gani a kan blockchain, sabanin abin da ake iya gani a sabar.
- [Zaino](/zcash-tech/zaino) — zane-zanen gine-gine da faɗaɗɗiyar rawar mai tsara bayanan Rust.
- [Zinder](/zcash-tech/zinder) — mai tsara bayanan alpha na Zcash Foundation, wanda ke ba wallet masu sauƙi sabis ta hanyar adaftan da ya dace da lightwalletd.
- [Zebra Full Node](/zcash-tech/zebra-full-node) — validator ɗin da sabar wallet mai sauƙi ke karanta bayanai daga gare shi.
- [Zcash Daidaita Wallet](/zcash-tech/zcash-wallet-syncing) — yadda wallet ɗinku ke sarrafa ƙananan tubalan bayanan da sabar ke aikawa.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — mai tsara bayanan Rust mai saurin aiki da hanyar sadarwar fastz.cash ke amfani da shi.

**An sabunta ta ƙarshe:** Nuwamba 2026
