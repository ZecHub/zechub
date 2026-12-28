# Zinder Mai tsara fihirisa

Zinder mai tsara fihirisa ne na Zcash da za ku iya gudanarwa a sabarku, an rubuta shi da Rust kuma Zcash Foundation ce ta wallafa shi. Yana karanta chain sau ɗaya daga full node na Zebra ko Zakura, yana adana tsayayyen hotonsa guda ɗaya, sannan yana ba wa wallets, manhajoji da masu bincike da yawa damar amfani da wannan hoto a lokaci guda. Wallets masu sauƙi da ake amfani da su yanzu za su iya haɗuwa da shi ta hanyar adafta mai dacewa da lightwalletd. A ranar 1 ga Disamba 2026, Zcash Foundation ta ƙaddamar da wuraren haɗin Mainnet da Testnet na jama'a domin wallets da manhajoji su iya haɗuwa da Zinder ba tare da gudanar da shi a sabarku ba.

> **Zinder yana matakin gwaji na alpha.** README ɗinsa ya bayyana cewa API ɗinsa na asali, ɓangaren dacewa da lightwalletd, tsarin ajiyar bayanai da yadda ake tura shi za su canza, kuma fitar da sigar mai alama ba alkawarin daidaito ba ne. Ku kayyade takamaiman sigogi kuma ku yi tsammanin sabuntawa da za su karya dacewa.

## Taƙaitaccen bayani

* **Zebra** ko **Zakura** yana tabbatar da ingancin chain. **Zinder** yana tsara fihirisar abin da node ɗin yake da shi kuma yana ba abokan hulɗa damar amfani da shi.
* Akwai hanyoyin haɗi 2: API na gRPC na `WalletQuery` wanda Zinder ya mallaka, da wata adafta dabam da ke amfani da ƙa'idar `CompactTxStreamer` ta lightwalletd, domin wallets da aka gina don lightwalletd su iya haɗuwa da shi ba tare da canza lambar manhaja ba.
* Ana ɗaure kowane karatu da yanayin chain guda ɗaya (“epoch”), don haka rukunin bayanan da ake daidaitawa ba zai haɗa bayanai daga ƙarshen chain guda 2 masu gogayya ba. Makullai da binciken bayanan Mai kariya ta sirri [shielded] suna nan a wallet.
* An gina shi domin mai gudanarwa guda ɗaya ya gudanar da node guda ɗaya ya kuma yi hidima ga masu amfani da yawa. Ku sanya wuraren haɗin jama'a a bayan TLS, tantance masu amfani da iyakokin yawan buƙatu da kuke sarrafawa. Foundation kuma tana gudanar da wuraren haɗin TLS na jama'a don ƙa'idar lightwalletd da API na asali.
* Ana fitar da sabbin sigogi cikin sauri (daga 0.7.0 zuwa 0.12.0 tsakanin 10 da 14 ga Nuwamba 2026), kuma da yawa daga cikinsu sun karya dacewa. Ku karanta tarihin sauye-sauye kafin kowane sabuntawa.
* A gwaje-gwajen Mainnet na Foundation, Zinder ya sarrafa maido da bayanai da yawa a lokaci guda da kusan saurin Go lightwalletd sau 8, kuma ya gina fihirisarsa cikin mintuna 42 (kusan sau 6 fiye da Go lightwalletd).

## Matsayin Zinder

Wallets masu sauƙi ba sa taɓa magana da full node kai tsaye. Suna neman tubalin bayanai [block] masu taƙaitattun bayanai, yanayin bishiyoyin bayanai da bayanan mu'amalar kudi [transaction] daga mai tsara fihirisa (duba [Nodes na Lightwallet](/zcash-tech/lightwallet-nodes)). Tsarin Zcash yanzu yana da masu tsara fihirisa da yawa da za su iya yin haka:

| Mai tsara fihirisa | Yaren shirye-shirye | Mai kula | Yana haɗuwa da | Bayani |
|:--|:--|:--|:--|:--|
| lightwalletd | Go | Al'ummar ECC / Zcash | Zebra ko zcashd | Sabawar wallet mai sauƙi na farko |
| [Zaino](/zcash-tech/zaino) | Rust | Zingo Labs | Zebra ko zcashd | Zaɓin mai tsara fihirisa a tsarin Z3 |
| [Ztreamer](https://github.com/zcashlabs/ztreamer) | Rust | zcashlabs | Node na Zakura da aka saka a ciki | Duba [gwajin kwatanta aikin Zaino da Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer) |
| **Zinder** | Rust | Zcash Foundation | Zebra 7.1.0 ko Zakura 1.9.0 (node mai cikakken tarihin bayanai) | Matakin gwaji na alpha. API na asali, adaftar lightwalletd da karatun bayanan mai bincike na zaɓi. Wuraren haɗin jama'a suna aiki. |

Takardun Zinder sun bayyana kai tsaye lokacin da ya fi dacewa a yi amfani da shi: ya fi ƙarfi idan ana bukatar samun damar karanta chain ya ci gaba bayan tsarin wallet guda ɗaya ya tsaya, ya yi hidima ga masu amfani masu zaman kansu da yawa, ko kuma ya kasance dabam da lambar kowanne wallet. Ga wallet guda ɗaya da ke da haɗin kai sosai da mai tsara fihirisarsa, wanda aka saka a cikinsa zai iya zama mafi sauƙi; kuma mai amfani da ke bukatar bayanan da node ɗin ya riga ya mallaka kawai zai iya amfani da RPC na Zebra kai tsaye.

## Yadda aka gina shi

An tsara Zinder a matsayin jigo tare da ƙarin ɓangarori. Jigon yana karanta chain sau ɗaya daga node, yana gina ingantacciyar fihirisa, kuma yana tabbatar da cewa ta ci gaba da zama daidai yayin da sabbin tubalin bayanai ke shigowa (har da lokacin sake tsara chain). Duk abin da ke magana da wallet, mai bincike ko wata manhaja ƙarin ɓangare ne da ke karanta fihirisa guda ɗaya: ƙarin ɓangaren lightwalletd yana amfani da `CompactTxStreamer`, API na asali na `WalletQuery` yana ba da ƙarin fasali, kuma ƙarin ɓangarorin mai bincike / CipherScan na zaɓi suna ba da wasu hanyoyin amfani. Ƙarin ɓangarori ko nawa za su iya amfani da fihirisa guda ɗaya.

Zinder yana raba aikin zuwa matakai masu gudana dabam-dabam, kowannensu da aikinsa guda ɗaya:

| Mataki mai gudana | Aiki |
|:--|:--|
| `zinder-ingest` | Shi kaɗai ke rubuta bayanai a ma'ajiyar chain ta asali (RocksDB). Yana bin node, yana kula da sake tsara chain, kuma yana sabunta yanayin mempool |
| `zinder-projector` | Shi kaɗai ke rubuta bayanai a ma'ajiyar wallet. Yana ginawa da bin hoton chain da aka tsara don wallet |
| `zinder-query` | Yana samar da API na gRPC na asali na `WalletQuery` |
| `zinder-compat-lightwalletd` | Yana samar da API na `CompactTxStreamer` na lightwalletd bisa bayanai guda ɗaya |

Tsarin mai bincike na zaɓi (`zinder-explorer` tare da `ExplorerQuery`) yana samar da taƙaitattun bayanan tubalin bayanai, cikakkun bayanan mu'amalar kudi, hotunan mempool da bincike; wata adafta ta zaɓi kuma tana samar da REST da API na WebSocket na mai binciken CipherScan. Babu ɗayansu a cikin hotunan sigar da ake fitarwa.

Kowane mataki mai gudana yana nuna `/healthz`, `/readyz` da `/metrics`. Masu karatun bayanai suna nuna cewa sun shirya ne kawai idan kwafinsu na ma'ajiyar chain da ma'ajiyar wallet suna nuni ga yanayin chain ɗaya tak.

Wallets na burauza za su iya haɗuwa kai tsaye: kowane API na gRPC yana karɓar gRPC-Web a tsarin da aka sa tun farko, kuma yana yi wa burauzoci hidima bayan an saita `cors_origins`. Mai tsara fihirisar yana ci gaba da amsa tambayoyi daga bayanan da aka adana yayin da node ya tsaya, kuma yana goyon bayan sauya node don karɓar bayanai da yaɗa su idan wani node ya gaza, muddin nodes ɗin an tabbatar da su. Bayan ginin farko da aka yi da node mai cikakken tarihin bayanai, zai iya bin node da aka rage masa tarihin bayanai; ma'ajiyar da aka gina tana riƙe da dukkan tubalin bayanai za ta ci gaba da samar da cikakken tarihi.

## Hanyoyin haɗi

### Wuraren haɗin jama'a na Foundation

Zcash Foundation tana gudanar da wuraren haɗin TLS na jama'a da za ku iya amfani da su ba tare da tura wani abu ba:

| Abin da kuke ginawa | Mainnet | Testnet |
|:--|:--|:--|
| Wallet da ke amfani da lightwalletd | https://lwd.zfnd.org:443 | https://testnet.lwd.zfnd.org:443 |
| Manhaja da ke amfani da API na asali na Zinder | https://zinder.zfnd.org:443 | https://testnet.zinder.zfnd.org:443 |

Idan wallet ɗinku yana ba ku damar zaɓar sabar, ku shigar da URL na lightwalletd sannan ku yi amfani da shi kamar yadda kuka saba.

* **Wallets masu sauƙi da ake amfani da su yanzu** za su ci gaba da amfani da haɗinsu da lightwalletd, su kuma nuna shi zuwa `zinder-compat-lightwalletd`. Takardun Zinder sun bambanta dacewa da ƙa'idar sadarwa daga goyon bayan wallet: ana ɗaukar wani wallet da aka ambata a matsayin wanda ake goyon baya ne kawai bayan an tabbatar da aikin sabon sigarsa daga farko har ƙarshe. Sigar 0.10.0 ta gyara filin sigar ƙa'idar `GetLightdInfo` domin Zingo ya iya daidaita bayanai.
* **Abokan hulɗa masu amfani da API na asali** suna kiran `zinder-query` don karatun da aka ɗaure da yanayin chain, tubalin bayanai masu taƙaitattun bayanai, jerin abubuwan da ke faruwa a chain da mempool, da sakamakon yaɗawa tare da takamaiman dalilan ƙin karɓa.
* **Manhajojin Rust** suna amfani da kunshin `zinder-client`, kayan aikin haɓaka manhaja da aka tsara don haɗi daga nesa zuwa `zinder-query` ba tare da haɗa lambar tsarin ajiya ba.
* **Masu bincike da tsarin bayan fage** suna haɗa karatun wallet da tsarin `ExplorerQuery` na zaɓi.

## Yadda ake gudanar da shi

Jagorar farawa cikin sauri ta asali tana fara node ta amfani da [tsarin Z3](/zcash-tech/z3-stack), sannan ta fara Zinder ta amfani da Docker Compose daga kwafin Zinder:

```bash
# In the Z3 checkout
Z3_NETWORK=testnet docker compose up -d

# In the Zinder checkout
docker compose --env-file deploy/.env.testnet \
  -f deploy/docker-compose.yml up -d --build
```

Fayilolin saitin muhalli na Mainnet da na node na Zakura (`deploy/.env.zakura-mainnet`, `deploy/.env.zakura-testnet`) suna kusa da shi. Tun daga 0.11.0, fayil ɗin Compose ba ya ɗauka cewa ana amfani da Z3: dole ne fayil ɗin saitin muhalli ya ambaci hanyar sadarwar node, wurin ajiyar cookie da adireshin RPC.

Tashoshin haɗin kwamfutar da aka sa tun farko (Testnet yana ƙara 10000):

| Sabis | Mainnet | Testnet |
|:--|:--|:--|
| gRPC na asali na `WalletQuery` | 9102 | 19102 |
| gRPC mai dacewa da lightwalletd | 9067 | 19067 |
| Matsayin shiri: karɓar bayanai / tsara hoton wallet / amsa tambayoyi / dacewa | 9105 / 9110 / 9106 / 9107 | 19105 / 19110 / 19106 / 19107 |

Dukkan tashoshin wallet 2 suna karɓar haɗi daga wannan kwamfutar kawai. Ku duba su da:

```bash
grpcurl -plaintext -d '{}' 127.0.0.1:19102 zinder.v1.wallet.WalletQuery/ServerInfo
grpcurl -plaintext -d '{}' 127.0.0.1:19067 cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLightdInfo
```

Sauran hanyoyin turawa:

* **Hotunan sigogin da aka fitar** a `ghcr.io/zcashfoundation/`: matakai 4 masu gudana, da kuma `zinder-wallet-serving` (karɓar bayanai, tsara hoton wallet da amsa tambayoyin API na asali a cikin kwantena guda ɗaya don kwamfutocin da za su iya haɗa wurin ajiya guda ɗaya da kwantena guda ɗaya; babu adaftar lightwalletd) da `zinder-canonical-runtime` (karɓar bayanai kawai).
* **Fayilolin shirye-shiryen Linux** don x86-64 (yana bukatar CPU na x86-64-v3) da AArch64, tare da glibc 2.34 ko sabo. Debian 12 shi ne tushen da aka tabbatar. Kowane sigar da aka fitar tana zuwa da SBOM da bayanan asalin SLSA da aka sa wa hannu.

### Abin da node dole ne ya samar

* **Node mai cikakken tarihin bayanai**. Tun daga 0.11.0, `zinder-ingest` yana ƙin farawa idan aka haɗa shi da node da aka rage masa tarihin bayanai. Bayan ginin farko, Zinder zai iya bin irin wannan node; ma'ajiyar da aka gina tana riƙe da dukkan tubalin bayanai ce kawai za ta iya samar da cikakken bayanin mu'amalolin kudi da node ya goge daga baya.
* Zebra **7.1.0** ko Zakura **1.9.0**. Waɗannan su ne sigogin node 2 da matakan fitar da sigogi suka tabbatar.
* Ga hoton `zinder-wallet-serving`, **wurin haɗin gRPC na mai tsara fihirisa** na node (`ZINDER_NODE__INDEXER_GRPC_ADDR`, `indexer_listen_addr` na Zebra, tasha 8155 a Mainnet). Mai tsara fihirisa na Zakura da ke sauraron haɗi daga wajen kwamfutarsa yana bukatar TLS da ke tantance ɓangarorin 2, wanda Zinder ke goyon baya tun daga 0.11.0.
* Ana goyon bayan sauya node idan wani ya gaza: mai tsara fihirisar yana ci gaba da amsa tambayoyi daga bayanan da aka adana yayin da node ya tsaya, kuma zai iya sauya node don karɓar bayanai da yaɗa su tsakanin nodes da aka tabbatar.

### Girman kayan aikin Mainnet

Daga jagorar gudanar da hidimar wallet:

* Aƙalla **8 GB na ƙwaƙwalwar kwamfuta**. Matsakaicin amfani da aka auna: karɓar bayanai kusan 2.6 GiB, tsara hoton wallet kusan 2.7 GiB yayin gini, amsa tambayoyi har kusan 1.4 GiB.
* Ku tanadi kusan **130 GB na sarari** a wurin ajiya lokacin gina ma'ajiyar wallet ta Mainnet.
* A wani ginin Mainnet da aka auna tun daga farkon chain, gina ma'ajiyar chain ya ɗauki kusan **awa 4** (sararin aikin wucin gadi ya kusanci 310 GB), kuma ma'ajiyar wallet ta ɗauki **fiye da awa 2**. Iyakokin lokacin gini da aka zo da su sun dace da Testnet kawai: ku ɗaga su zuwa aƙalla awa 24 da awa 12 don Mainnet, in ba haka ba ginin zai riƙa sake farawa ba tare da kammalawa ba. Gwaje-gwajen Foundation daga baya sun auna cewa cikakkiyar fihirisa ta shirya don hidima cikin mintuna 42.

## Bayanan sigogi da ya kamata ku sani

| Siga | Kwanan wata | Abin da ya canza ga masu gudanarwa |
|:--|:--|:--|
| 0.7.0 | 2026-11-10 | An ɗaga yawan tubalin bayanai da ake iya sake tsara su da aka sa tun farko zuwa 1000, zurfin da Zebra 7 da Zakura ke kammala tabbatar da tubalin bayanai. Ba za a iya juyawa baya ba: tsofaffin sigogi ba za su iya buɗe ma'ajiyoyin da aka ɗaga ba |
| 0.9.0 | 2026-11-12 | Sabbin hotunan `zinder-wallet-serving` da `zinder-canonical-runtime` |
| 0.10.0 | 2026-11-13 | **Sigar farko da ke iya fassara tubalin bayanai na NU7.** Sigar 0.9.0 da waɗanda suka gabace ta suna tsayawa a tubalin bayanai na NU7 na farko. Bita ta 8 ta ƙa'idar sadarwa ta asali: ku sabunta matakan karɓar bayanai da amsa tambayoyi tare, sannan ku sabunta abokan hulɗa masu amfani da API na asali a lokaci guda |
| 0.11.1 | 2026-11-14 | An tabbatar da Zakura 1.8.6 tare da Zebra 7.0.0; TLS da ke tantance ɓangarorin 2 zuwa mai tsara fihirisar node; ana ƙin nodes da aka rage musu tarihin bayanai. An fitar da 0.11.0 a matsayin kunshe-kunshen lambar shirye-shirye kawai, don haka ku tura 0.11.1 |
| 0.12.0 | 2026-11-14 | Gyaran nuna shirye-shiryen aiki da kashewa; sake sarrafa bayanan mai bincike ya fi sauri kuma yana dakatawa idan sararin diski ya yi ƙasa |

Sigogin da suka biyo baya (a kusa da ƙaddamar da Mainnet a 1 ga Disamba 2026) sun ƙara nuna shirye-shiryen wuraren haɗin jama'a, sauya node idan wani ya gaza, goyon bayan burauza/gRPC-Web da sakamakon aikin da aka auna. Ku karanta tarihin sauye-sauye kafin kowane sabuntawa.

## Kurakuran da ake yawan yi

**Ɗaukar sa a matsayin manhajar da ta shirya don amfani na yau da kullum.** Aikin ya bayyana kansa a matsayin alpha. A cewarsa, nasarar tura shi da Compose a kwamfutarku “ba ita kaɗai ke tabbatar da shirinsa don amfani na yau da kullum ba”.

**Haɗa shi da node da aka rage masa tarihin bayanai.** Matakin karɓar bayanai yana fita yayin farawa. Ku yi amfani da node mai cikakken tarihin bayanai na Zebra ko Zakura don ginin farko.

**Buɗe tashoshin gRPC kai tsaye.** Dukkan tashoshin wallet 2 suna karɓar haɗi daga wannan kwamfutar kawai bisa dalili. Ku sanya TLS, tantance masu amfani, iyakokin yawan buƙatu da ƙayyadaddun kaso a cikin wakili da kuke sarrafawa kafin ku buɗe su ga intanet. Ku fi amfani da wuraren haɗin jama'a na Foundation idan sun biya bukatunku.

**Sabunta mataki mai gudana guda ɗaya a lokaci guda.** Sigogi da yawa suna canza bita ta ƙa'idar sadarwa ta asali ko tsarin ma'ajiyar bayanai. Ku sabunta ayyukan Zinder tare, kuma ku sabunta abokan hulɗa masu amfani da API na asali a sauyin guda ɗaya.

**Ɗauka cewa ana goyon bayan wallet domin ana goyon bayan ƙa'idar sadarwarsa.** Adaftar lightwalletd tana amfani da ƙa'idar sadarwar, amma Zinder tana bayyana cewa tana goyon bayan wani wallet da aka ambata ne kawai bayan an tabbatar da aikin sabon sigar wallet ɗin daga farko har ƙarshe.

## Shafuka masu alaƙa

* [Nodes na Lightwallet](/zcash-tech/lightwallet-nodes) — abin da sabawar wallet mai sauƙi ke yi da abin da za ta iya gani
* [Zaino](/zcash-tech/zaino) — mai tsara fihirisar Rust na Zingo Labs
* [Gwajin kwatanta aikin masu tsara fihirisa: Zaino da Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer)
* [Tsarin Z3](/zcash-tech/z3-stack) — Zebra + Zallet, tsarin node da jagorar farawa cikin sauri ta Zinder ke amfani da shi
* [Full Node na Zebra](/zcash-tech/zebra-full-node) da [Node na Zakura](/zcash-tech/zakura-node) — nodes 2 da Zinder ta tabbatar

## A ina zan iya ƙarin koyo?

* [Ma'ajiyar Zinder GitHub](https://github.com/ZcashFoundation/zinder)
* [Sigogin Zinder da aka fitar](https://github.com/ZcashFoundation/zinder/releases) da [tarihin sauye-sauye](https://github.com/ZcashFoundation/zinder/blob/main/CHANGELOG.md)
* [Yadda Zinder yake aiki](https://github.com/ZcashFoundation/zinder/blob/main/docs/architecture/overview.md)
* [Tura Zinder](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying.md) da [tura shi a kan kwamfuta mai kama-da-wane](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying-on-a-vm.md)
* [Sanarwar Foundation (1 ga Disamba 2026)](https://zfnd.org/zinder-one-index-for-every-wallet-explorer-and-operator/)
* [Sakamakon gwajin aiki na jama'a](https://perf.zinder.zfnd.org/)

**An sabunta ƙarshe:** Disamba 2026
