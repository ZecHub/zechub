<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zebra_Full_Node.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zebra Full Node

## A taƙaice

- Zebra (`zebrad`) shi ne full node na Zcash da aka rubuta da Rust, kuma Zcash Foundation ne ke kula da shi.
- Yana tantance tubalan bayanai da mu'amalar kudi, yana adana yanayin chain, kuma yana sadarwa da sauran nodes ta hanyar sadarwar peer-to-peer.
- Zebra da zcashd sun aiwatar da yarjejeniya iri ɗaya kuma suna iya aiki tare. Tun bayan ritayar zcashd, Zebra ne ke ɗauke da aikin yarjejeniyar nodes.
- Akwai hanyoyi 2 na gudanar da shi: hoton `zfnd/zebra` Docker, ko gina shi daga lambar tushe.
- Kayan aikin kwamfuta da aka ba da shawarar su ne CPU cores 4, RAM 16 GB, da faifan ajiya 300 GB. Mafi ƙaranci shi ne cores 2 da RAM 4 GB, tare da faifan ajiya 300 GB ɗin nan.

## Bayani na Asali

Zebra shi ne node na farko na Zcash da aka rubuta gaba ɗaya da Rust. Yana cikin hanyar sadarwar peer-to-peer ta Zcash, inda yake tantancewa da yaɗa mu'amalar kudi, kuma yana adana yanayin sarkar tubalan. Samun wani aiwatarwa mai zaman kansa na biyu yana rage dogaron kayan aikin hanyar sadarwar ga kowace lambar tushe guda.

### Zebra da zcashd

Asalin node na Zcash, wato zcashd, Electric Coin Company ne ya ƙirƙira shi daga lambar tushe ta Bitcoin. An rubuta Zebra daga tushe da Rust, harshe mai kare ƙwaƙwalwa, tare da mai da hankali kan tsaro da inganci.

Aiwatarwar biyu suna bin yarjejeniya iri ɗaya, don haka suna iya sadarwa da aiki tare. zcashd ya kai ƙarshen tallafinsa a ranar 18 ga Yuli 2026 kuma ba ya farawa kuma, wanda ya bar Zebra da Zakura a matsayin aiwatarwar node da ake amfani da su. Duba [Full Nodes](/zcash-tech/full-nodes) don ƙarin bayani kan babban yanayin.

## Gudanar da Zebra

Kuna iya gudanar da Zebra ta amfani da hoton Docker, ko ku gina shi da hannu. Da fatan za ku duba sashen Bukatun Tsarin.

### Amfani da Docker

Don gudanar da sabon sigar da daidaita ta zuwa ƙarshen chain, ku aiwatar da umarni mai zuwa:

```

docker run zfnd/zebra:latest

```

Don cikakkun umarni, duba takardun [Docker](https://zebra.zfnd.org/user/docker.html).

### Gina Zebra

Gina Zebra yana buƙatar Rust, libclang, da mai haɗa C++.

- Ku tabbatar kun girka sabon sigar Rust mai ɗorewa, domin ana gwada Zebra da ita kaɗai.
- Abubuwan dogaro da ake buƙata don gini sun haɗa da:
  - libclang (wanda kuma ake kira libclang-dev ko llvm-dev)
  - clang ko wani mai haɗa C++ (kamar g++ don duk dandamali ko Xcode don macOS)
  - protoc (mai haɗa Protocol Buffers) tare da tutar *--experimental_allow_proto3_optional*, wadda aka ƙara a Protocol Buffers v3.12.0 (wanda aka fitar a ranar 16 ga Mayu 2020).

### Girka da Farawa

A kan Linux mai x86_64 ko aarch64 da glibc 2.34 ko sabo (Ubuntu 22.04+, Debian 12+, RHEL 9+, Amazon Linux 2023), za ku iya tsallake abubuwan dogaro da ake buƙata don gini, ku girka binary da aka riga aka gina kuma aka sa wa hannu:

```
cargo binstall zebrad
```

Ana haɗa binaries ɗin nan ma da kowane sakin GitHub a matsayin `zebrad-<version>-<target>.tar.gz`, kowannensu da checksum na SHA-256, shaidar asalin ginin Sigstore da sa hannun Cosign. A tsofaffin dandamali, ku yi amfani da hoton Docker ko ku gina daga lambar tushe.

Don ginawa daga lambar tushe, ku samo lambar sannan ku gina binary na sigar sakin:

```
git clone https://github.com/ZcashFoundation/zebra.git
cd zebra
cargo build --release --bin zebrad
```

Ku fara node da:

```
target/release/zebrad start
```

Jagorar girkawa: [zebra.zfnd.org/user/install.html](https://zebra.zfnd.org/user/install.html)

## Saituna da Ƙarin Ayyuka na Zaɓi

### Ƙirƙirar Fayil ɗin Saituna

  - Ku ƙirƙiri fayil ɗin saituna ta amfani da umarnin:

  ```
  zebrad generate -o ~/.config/zebrad.toml

  ```

  - Za a sanya *zebrad.toml* da aka ƙirƙira a babban fayil ɗin saituna na asali na Linux. Don wuraren tsoho na wasu tsarin aiki, ku duba takardun bayani.

### Saita Sandunan Ci gaba

  - Ku saita *tracing.progress_bar* a cikin *zebrad.toml* ɗinku don nuna muhimman ma'aunai a tashar umarni ta amfani da sandunan ci gaba. Lura: Akwai wata matsala da aka sani inda ƙididdigar sandunan ci gaba kan yi girma sosai.

### Saita Hakar Kudaden Dijital

  - Ana iya saita Zebra don hakar kudaden dijital ta hanyar ƙayyade *MINER_ADDRESS* da taswirar port a cikin Docker. Ana samun ƙarin bayani a cikin takardun tallafin [Mining support documentation](https://zebra.zfnd.org/user/mining-docker.html).

### Ƙarin Ayyuka a Gina na Musamman

  - Ku ƙara ayyuka ga Zebra ta amfani da ƙarin fasalolin Cargo kamar ma'aunai na Prometheus, sa ido ta Sentry, tallafin Elasticsearch na gwaji, da sauransu.

  - Ku haɗa fasaloli da dama ta jera su a matsayin sigogi na tutar `--features` yayin girkawa.

  - Ana kashe wasu fasalolin gyara kurakurai da sa ido a ginawar sakin sigar don inganta saurin aiki. Don cikakken jerin fasalolin gwaji da na masu habbaka manhaja, ku duba takardun [API documentation](https://docs.rs/zebrad/latest/zebrad/index.html#zebra-feature-flags).

## Bukatun Tsarin da Saitunan Hanyar Sadarwa

### Bukatun da aka ba da Shawara

- CPU: CPU cores 4
- RAM: 16 GB
- Sararin Faifan Ajiya: 300 GB na sararin faifan ajiya da ake da shi don tattara binaries da adana yanayin chain da aka yi wa cache
- Hanyar Sadarwa: Haɗin hanyar sadarwa mai saurin 100 Mbps, tare da aƙalla 300 GB na lodawa da saukewa a kowane wata

### Mafi Ƙarancin Bukatu

- CPU: CPU cores 2
- RAM: 4 GB
- Sararin Faifan Ajiya: 300 GB na sararin faifan ajiya da ake da shi

Jerin gwaje-gwajen Zebra na iya ɗaukar fiye da sa'a guda kafin ya kammala, ya danganta da ƙayyadaddun na'urar ku. Tsarukan da suka fi jinkiri na iya tattarawa da gudanar da Zebra. Ba a tantance takamaiman iyakokin saurin aiki ta hanyar gwaji ba.

### Bukatun Faifan Ajiya

- Zebra yana amfani da kusan 300 GB don bayanan Mainnet da aka yi wa cache da kuma 10 GB don bayanan Testnet da aka yi wa cache. Ku sa ran amfani da faifan ajiya zai ƙaru a kan lokaci.
- Ana share bayanan rumbun bayanai lokaci-lokaci, haka kuma lokacin rufewa ko sake farawa. Ana tabbatar da canje-canje ta amfani da mu'amalar kudi ta rumbun bayanai. Ana mayar da canje-canjen da ba su kammala ba sakamakon tilasta dakatarwa ko matsalar shirin a farawa na gaba na Zebra.

### Bukatun Hanyar Sadarwa da Ports

- Zebra yana amfani da waɗannan ports na TCP don haɗin shiga da fita:
  - 8233 don Mainnet
  - 18233 don Testnet
- Saita Zebra da takamaiman listen_addr yana sanar da wannan adireshi don haɗin shiga. Ana buƙatar haɗin fita don daidaitawa; haɗin shiga zaɓi ne.
- Ana buƙatar samun damar masu samar da DNS seed na Zcash ta hanyar warware sunayen DNS na tsarin aiki (yawanci port 53).
- Zebra na iya yin haɗin fita a kowace port. zcashd ya fi son nodes a kan ports na asali don guje wa amfani da shi wajen kai hare-haren DDoS kan wasu hanyoyin sadarwa.

### Amfani da Hanyar Sadarwa ta Mainnet da Aka Saba

- Daidaitawa ta Farko: Ana buƙatar sauke 300 GB don daidaitawa ta farko, kuma ana sa ran wannan adadin zai ƙaru.
- Sabuntawa Masu Ci Gaba: Ana lodawa da sauke 10 MB zuwa 10 GB kullum, dangane da girman mu'amalar kudi ta masu amfani da buƙatun nodes.
- Zebra yana fara daidaitawa ta farko a duk lokacin da sigar rumbun bayanai na ciki ta canza, wanda zai iya nufin sauke cikakkiyar chain yayin sabunta siga.
- An fi son nodes masu jinkirin zagayowar sadarwa na daƙiƙa 2 ko ƙasa da haka. Idan jinkirin ya wuce wannan iyaka, ku buɗe tikiti a ma'ajiyar Zebra.

## Kurakuran da Aka Saba Yi

- Tsara faifan ajiya don bukatun yau. Yanayin Mainnet da aka yi wa cache ya riga ya kusanci 300 GB kuma yana ci gaba da ƙaruwa.
- Sa ran samun RPC na wallet daga `zebrad`. Maɓallai da ma'aunin kuɗi suna cikin [Zallet](https://github.com/zcash/zallet), wani shiri dabam.
- Gudanar da `zebrad` shi kaɗai, da sa ran light wallets za su haɗu. Wannan hanyar tana buƙatar indexer, ko dai lightwalletd ko [Zaino](/zcash-tech/zaino).
- Ɗaukar sake daidaitawa ba zato ba tsammani a matsayin kuskure. Canjin sigar rumbun bayanai yana jawo hakan bisa ƙira.

## Shafuka Masu Alaƙa

- [Full Nodes](/zcash-tech/full-nodes) - abin da full node ke yi da aiwatarwar da ake da su
- [Zakura Node](/zcash-tech/zakura-node) - node da aka samo daga Zebra mai saurin daidaitawa da rage bayanai
- [Zaino](/zcash-tech/zaino) - indexer na Rust da ke ba light wallets sabis
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - sabarorin da light wallets ke tambaya
- [Zcash Jagorar Hakar Kudaden Dijital](/using-zcash/zcash-mining-guide) - hakar kudaden dijital ta amfani da node ɗinku

## Ƙarin Koyo

- [Littafin Zebra](https://zebra.zfnd.org)
- [Zebra kan GitHub](https://github.com/ZcashFoundation/zebra/)
- [Bukatun Tsarin](https://zebra.zfnd.org/user/requirements.html)
