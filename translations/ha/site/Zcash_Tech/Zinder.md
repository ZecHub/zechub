# Zinder Indexer

Zinder wani indexer ne na Zcash da ake sarrafa wa da kanka, an rubuta shi da Rust kuma Zcash Foundation ne ya wallafa shi. Yana karanta chain sau ɗaya daga Zebra ko Zakura full node, yana adana ra'ayi guda mai daidaito game da shi, sannan yana samar da wannan ra'ayi ga wallets, manhajoji da masu binciken bayanai da dama a lokaci guda. Wallets masu sauƙi da ake da su na iya haɗuwa da shi ta hanyar adaftar da ta dace da lightwalletd.

> **Zinder yana matakin alpha.** README ɗinsa ya bayyana cewa API na asali, tsarin dacewa da lightwalletd, tsarin adanawa da tsarin tura manhajar za su canza, kuma sakin sigar da aka yi wa alama ba alkawarin kwanciyar hankali ba ne. Kulle ainihin sigogi, kuma ku yi tsammanin sabuntawa masu karya dacewa.

## A taƙaice

* **Zebra** ko **Zakura** ne ke tabbatar da chain. **Zinder** yana yi wa bayanan da node ɗin ke da su index, sannan ya samar da su ga abokan hulɗa.
* Akwai hanyoyi biyu na haɗuwa: API ɗin gRPC na Zinder mai amfani da `WalletQuery`, da wata adafta dabam da ke magana da tsarin sadarwa na `CompactTxStreamer` na lightwalletd, domin wallets da aka gina don lightwalletd su iya nuna masa ba tare da canza lamba ba.
* Ana ɗaure kowane karatu da yanayin chain guda ɗaya (wato “epoch”), don haka rukunin aiki na daidaitawa ba ya haɗa bayanai daga saman chain guda biyu masu fafatawa. Makullai da binciken bayanan sirri suna nan a wallet.
* An gina shi ne don mai gudanarwa guda ɗaya da ke sarrafa node guda ɗaya, yana kuma yi wa masu amfani da dama hidima. A saka wuraren shiga na jama'a a bayan TLS, tantancewa da iyakokin yawan buƙatu da kuke sarrafawa.
* Ana fitar da sabbin sigogi cikin sauri (0.7.0 zuwa 0.12.0 tsakanin 10 da 14 ga Nuwamba, 2026), kuma da dama daga cikinsu sun karya dacewa. Ku karanta bayanan sauye-sauye kafin kowace sabuntawa.

## Matsayin Zinder

Wallets masu sauƙi ba sa magana da full node kai tsaye. Suna neman ƙananan tubalan bayanai, yanayin bishiyoyi da bayanan mu'amalar kudi daga indexer (duba [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)). Tsarin Zcash yanzu yana da indexers da dama da za su iya yin haka:

| Indexer | Harshe | Mai kulawa | Yana magana da | Bayanan kula |
|:--|:--|:--|:--|:--|
| lightwalletd | Go | ECC / al'ummar Zcash | Zebra ko zcashd | Sabar wallet mai sauƙi ta asali |
| [Zaino](/zcash-tech/zaino) | Rust | Zingo Labs | Zebra ko zcashd | Zaɓin indexer a cikin tsarin Z3 |
| [Ztreamer](https://github.com/zcashlabs/ztreamer) | Rust | zcashlabs | Embedded Zakura node | Duba ma'aunin gwajin [Zaino da Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer) |
| **Zinder** | Rust | Zcash Foundation | Zebra 7.0.0 ko Zakura 1.8.6 (archive node) | Alpha. API na asali tare da adaftar lightwalletd da zaɓin karatun bayanan mai bincike |

Takardun Zinder sun bayyana sarai lokacin da wannan zaɓin ya fi dacewa: ya fi ƙarfi idan ana son damar shiga chain ta ci gaba fiye da aikin wallet guda ɗaya, ta yi wa masu amfani masu zaman kansu da dama hidima, ko ta kasance dabam da lambar kowace wallet. Ga wallet guda da aka haɗa sassan aikinta sosai, indexer da aka saka a cikinta na iya zama mafi sauƙi; mai amfani da ke buƙatar bayanan da node ya riga ya mallaka kawai kuma zai iya amfani da RPC na Zebra kai tsaye.

## Yadda aka gina shi

Zinder ya raba ayyukan zuwa matakai dabam-dabam, kowanne yana da aikinsa guda:

| Runtime | Matsayi |
|:--|:--|
| `zinder-ingest` | Shi kaɗai ne ke rubuta bayanai zuwa ma'ajiyar chain ta hukuma (RocksDB). Yana bin node, sarrafa sake tsara chain, kuma yana riƙe da halin mempool na yanzu |
| `zinder-projector` | Shi kaɗai ne ke rubuta bayanai zuwa ma'ajiyar wallet. Yana gina kuma yana biye da ra'ayin chain da aka tsara bisa wallet |
| `zinder-query` | Yana samar da API na gRPC na `WalletQuery` |
| `zinder-compat-lightwalletd` | Yana samar da API na `CompactTxStreamer` na lightwalletd bisa bayanai iri ɗaya |

Ƙarin tsarin mai binciken bayanai (`zinder-explorer` tare da `ExplorerQuery`) yana samar da taƙaitattun tubalan bayanai, cikakkun bayanan mu'amalar kudi, bayanan mempool da bincike; sannan wata adafta ta zaɓi tana samar da API na REST da WebSocket na mai binciken CipherScan. Babu ɗaya daga cikinsu a cikin hotunan sakin sigar.

Kowane runtime yana fitar da `/healthz`, `/readyz` da `/metrics`. Masu karatu suna bayyana a shirye ne kawai idan kwafin ma'ajiyar chain da na wallet ɗinsu suna nuna ainihin yanayin chain guda ɗaya.

## Hanyoyin haɗuwa

* **Wallets masu sauƙi da ake da su** suna riƙe da haɗin lightwalletd ɗinsu, sannan su nuna shi zuwa `zinder-compat-lightwalletd`. Takardun Zinder sun bambanta dacewar tsarin sadarwa da goyon baya: ana ɗaukar wallet mai suna a matsayin mai samun tallafi ne kawai bayan sabuwar sigarta ta yanzu ta wuce gwajin tabbatarwa daga ƙarshe zuwa ƙarshe. Sigar 0.10.0 ta gyara filin sigar tsarin sadarwa na `GetLightdInfo` domin Zingo ta iya daidaitawa.
* **Abokan hulɗa na asali** suna kiran `zinder-query` don karatun da aka ɗaure da wani yanayi, ƙananan tubalan bayanai, rafukan abubuwan chain da mempool, da sakamakon watsa bayanai tare da dalilan ƙin karɓa masu nau'i.
* **Manhajojin Rust** suna amfani da crate na `zinder-client`, wani SDK da aka tsara don haɗin nesa da ke haɗuwa da `zinder-query` ba tare da haɗa tarin ajiyar bayanai ba.
* **Masu binciken bayanai da tsarin bayan fage** suna haɗa karatun wallet da ƙarin tsarin `ExplorerQuery`.

## Gudanar da shi

Jagorar farawa mai sauri ta sama tana fara node da tsarin [Z3](/zcash-tech/z3-stack), sannan ta Zinder da Docker Compose daga wurin lambar Zinder:

```bash
# In the Z3 checkout
Z3_NETWORK=testnet docker compose up -d

# In the Zinder checkout
docker compose --env-file deploy/.env.testnet \
  -f deploy/docker-compose.yml up -d --build
```

Fayilolin yanayi na Mainnet da na node na Zakura (`deploy/.env.zakura-mainnet`, `deploy/.env.zakura-testnet`) suna kusa da shi. Tun daga sigar 0.11.0, fayil ɗin Compose ba ya ɗauka cewa ana amfani da Z3: dole fayil ɗin yanayi ya ƙayyade hanyar sadarwar node, kundin ajiyar cookie da adireshin RPC.

Tsoffin lambobin tashoshin host (Testnet yana ƙara 10000):

| Sabis | Mainnet | Testnet |
|:--|:--:|:--:|
| Native `WalletQuery` gRPC | 9102 | 19102 |
| gRPC mai dacewa da lightwalletd | 9067 | 19067 |
| Shirye-shiryen aiki: ingest / projector / query / compat | 9105 / 9110 / 9106 / 9107 | 19105 / 19110 / 19106 / 19107 |

Tashoshin wallet guda biyu suna ɗaure ga loopback. Ku duba su da:

```bash
grpcurl -plaintext -d '{}' 127.0.0.1:19102 zinder.v1.wallet.WalletQuery/ServerInfo
grpcurl -plaintext -d '{}' 127.0.0.1:19067 cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLightdInfo
```

Sauran hanyoyin tura shi:

* **Hotunan sakin sigar** a `ghcr.io/zcashfoundation/`: runtimes huɗu, da kuma `zinder-wallet-serving` (ingest, projector da native query a cikin akwati guda don rundunonin da za su iya haɗa kundin ajiya guda ɗaya da akwati guda; babu adaftar lightwalletd) da `zinder-canonical-runtime` (ingest kawai).
* **Fayilolin binary na Linux** don x86-64 (yana buƙatar CPU na x86-64-v3) da AArch64, tare da glibc 2.34 ko sabo. Debian 12 shi ne tushen da aka tabbatar. Kowace siga tana zuwa da SBOM da shaidar asali mai sa hannu ta SLSA.

### Abin da node ya wajaba ya samar

* Archive node. Tun daga sigar 0.11.0, `zinder-ingest` ya ƙi farawa idan an haɗa shi da node da aka rage bayanansa.
* Zebra **7.0.0** ko Zakura **1.8.6**. Waɗannan su ne sigogin node guda biyu da hanyoyin sakin sigar suka tabbatar.
* Ga hoton `zinder-wallet-serving`, **wurin indexer gRPC na node** (`ZINDER_NODE__INDEXER_GRPC_ADDR`, `indexer_listen_addr` na Zebra, tashar 8155 a Mainnet). Idan indexer na Zakura yana kan adireshin da ba na loopback ba, yana buƙatar TLS mai tantance juna, wanda Zinder ke tallafawa tun daga sigar 0.11.0.

### Girman Mainnet

Daga littafin aikin samar da hidimar wallet:

* Aƙalla **8 GB na ƙwaƙwalwa**. Kololuwar da aka auna: ingest ya kai kusan 2.6 GiB, projector kusan 2.7 GiB yayin ginawa, query kuma har kusan 1.4 GiB.
* Ku bar kusan **130 GB na sarari** a kundin ajiya lokacin da ake gina ma'ajiyar wallet ta Mainnet.
* Wani ginin Mainnet da aka auna daga farkon chain ya ɗauki kusan **awanni huɗu** don ma'ajiyar chain (yankin wucin gadi ya kai kusan 310 GB), sannan **sama da awanni biyu** don ma'ajiyar wallet. Wa'adin ginin da aka bayar ya dace da Testnet kawai: ku ƙara su zuwa aƙalla awanni 24 da awanni 12 don Mainnet, in ba haka ba ginin zai sake farawa kuma ba zai taɓa ƙarewa ba.

## Muhimman bayanan sakin siga

| Siga | Kwanan wata | Abin da ya canza ga masu gudanarwa |
|:--|:--|:--|
| 0.7.0 | 2026-11-10 | An ƙara tsohon zangon sake tsara chain zuwa tubalan bayanai 1000, zurfin da Zebra 7 da Zakura suke amfani da shi don kammala tubalan bayanai. Ba za a iya sauyawa baya ba: tsofaffin sigogi ba za su iya buɗe ma'ajiyoyin da aka ƙara zangonsu ba |
| 0.9.0 | 2026-11-12 | Sabbin hotunan `zinder-wallet-serving` da `zinder-canonical-runtime` |
| 0.10.0 | 2026-11-13 | **Sigar farko da ke iya fassara tubalan bayanai na NU7.** Sigar 0.9.0 da waɗanda suka gabace ta suna tsayawa a tubalin bayanai na NU7 na farko. Sabunta tsarin sadarwa na asali zuwa na 8: ku sabunta ingest da query tare, da abokan hulɗa na asali a lokaci guda |
| 0.11.1 | 2026-11-14 | An tabbatar da Zakura 1.8.6 tare da Zebra 7.0.0; TLS mai tantance juna zuwa indexer na node; an hana nodes da aka rage bayanansu. An fitar da 0.11.0 a matsayin crates kawai, don haka ku tura 0.11.1 |
| 0.12.0 | 2026-11-14 | Gyaran shirye-shiryen aiki da rufewa; sake kunna mai binciken bayanai ya fi sauri kuma yana tsayawa idan sararin diski ya yi ƙasa |

## Kurakurai da aka saba yi

**Ɗaukar shi a matsayin manhajar samarwa.** Aikin ya kira kansa alpha. A kalamansa, Compose da ke aiki lafiya a kwamfuta ta gida “ba ita kaɗai ce ke tabbatar da dacewa da yanayin samarwa ba”.

**Nuna shi zuwa node da aka rage bayanansa.** Ingest yana fita tun lokacin farawa. Ku yi amfani da archive Zebra ko Zakura node.

**Buɗe tashoshin gRPC kai tsaye ga jama'a.** Akwai dalilin da tashoshin wallet guda biyu suke ɗaure ga loopback. Ku sanya TLS, tantancewa, iyakokin yawan buƙatu da ƙa'idojin amfani a wakilin da kuke sarrafawa kafin ku buɗe su ga intanet.

**Sabunta runtime guda ɗaya a lokaci guda.** Wasu sigogi suna canza sabuntawar tsarin sadarwa na asali ko tsarin ma'ajiyar bayanai. Ku sabunta ayyukan Zinder tare, sannan ku sabunta abokan hulɗa na asali a cikin sauyi guda.

**Zaton cewa ana tallafa wa wallet saboda ana tallafa wa tsarin sadarwarta.** Adaftar lightwalletd tana magana da tsarin sadarwar, amma Zinder tana bayyana cewa tana tallafa wa wallet mai suna ne kawai bayan an tabbatar da sabuwar sigarta ta yanzu daga ƙarshe zuwa ƙarshe.

## Shafuka masu alaƙa

* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) — abin da sabar wallet mai sauƙi ke yi da abin da take iya gani
* [Zaino](/zcash-tech/zaino) — indexer na Zingo Labs na Rust
* [Indexer Benchmark: Zaino da Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer)
* [Z3 Stack](/zcash-tech/z3-stack) — Zebra da Zallet, tsarin node da jagorar farawa mai sauri ta Zinder ke amfani da shi
* [Zebra Full Node](/zcash-tech/zebra-full-node) da [Zakura Node](/zcash-tech/zakura-node) — nodes guda biyu da Zinder ke tabbatarwa

## A ina zan ƙara koyo?

* Ma'ajiyar lambar [Zinder GitHub](https://github.com/ZcashFoundation/zinder)
* Sakin sigogi na [Zinder](https://github.com/ZcashFoundation/zinder/releases) da [changelog](https://github.com/ZcashFoundation/zinder/blob/main/CHANGELOG.md)
* [Yadda Zinder ke aiki](https://github.com/ZcashFoundation/zinder/blob/main/docs/architecture/overview.md)
* [Tura Zinder](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying.md) da [tura shi a kan VM](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying-on-a-vm.md)

**An sabunta ƙarshe:** Nuwamba 2026
