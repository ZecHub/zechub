<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zcash Jagorar Hakar Kudaden Dijital: Haɗa Kayan Aikin Haka da Pool da Kayan Aikinku

Nuna Equihash ASIC (ko GPU na sha'awa) ɗinku zuwa ga pool, ku raba aikin da sauran masu hakar ma'adinan crypto, sannan ku riƙa samun ZEC biyan kuɗi akai-akai maimakon jira shekaru kafin ku sami tubalin bayanai da kanku.

> **Karin bayani**  
> Don karanta jagorar aiki mai mai da hankali kan sirri wadda ta shafi hakar kuɗi a gida (har da wutar lantarki ta 240 V da sake amfani da zafi), pools marasa asusu / marasa KYC, biyan kuɗi masu kariya ta sirri, hakar kuɗi ta haya, da hayar ƙarfin hashing, duba [minezec.org](https://minezec.org/). Wannan wata majiya ce ta al'umma mai zaman kanta.

## A taƙaice

* Zcash na amfani da [Equihash](/zcash-tech/equihash) tsarin proof of work. ASICs sun mamaye hanyar sadarwar, don haka GPUs galibi na masu sha'awar fasaha ne da gwaji.
* Hakar kuɗi da kanku ba kasafai take samar da tubalin bayanai ga ƙananan na'urori ba. Pool yana haɗa ƙarfin hashing, sannan ya biya ku rabon kowane tubalin bayanai da ya samo.
* Kuna buƙatar abubuwa uku: adireshin karɓar kuɗi na wallet ɗin Zcash don karɓar biyan kuɗi, kayan aikin hakar kuɗi, da software na hakar kuɗi (ko shafin takaitaccen bayanai da aka gina a cikin ASIC).
* Ku fi son adireshoshin haɗaka (`u1…`) don biyan kuɗi masu kariya ta sirri idan pool ɗin yana goyon bayansu. Ku mayar da biyan kuɗi na bayyane ga jama'a zuwa kariya ta sirri nan da nan.
* Pools sun bambanta ta fuskar kuɗin sarrafa mu'amalar (yawanci 0–3%), hanyar biyan kuɗi (PPLNS, PPS+, TIDES da sauransu), mafi ƙarancin kuɗin biyan kuɗi, tallafin kariya ta sirri, da wurin sabar.
* Ku fara duba yiwuwar samun riba: farashin wutar lantarki, kuɗin kayan aiki, da farashin ZEC ne ke nuna ko hakar kuɗi za ta kawo riba.
* Hanyar ci-gaba: Ku sarrafa node ɗin Zebra na kanku, sannan ku yi hakar kuɗi ta amfani da RPC ɗinsa na `getblocktemplate`.

## Muhimmin Bayani

Hakar kuɗi ita ce hanyar samar da sabbin tubalan bayanai na Zcash. Masu hakar ma'adinan crypto suna fafatawa wajen warware wata matsalar Equihash; mafita ta farko da ta inganta tana ƙara tubalin bayanai na gaba, kuma tana ba da ladan tubalin bayanan. Yawan ƙarfin hashing da kuka bayar, yawan samun nasara naku ke ƙaruwa, amma idan aka kwatanta da hanyar sadarwar yau, na'urar hakar kuɗi guda ɗaya a gida kusan ba za ta taɓa yin nasara ita kaɗai ba.

Pool na hakar kuɗi yana magance wannan matsalar. Pool ɗin yana ba kowane mai hakar ma'adinan crypto ƙananan sassan aiki da ake kira shares. Kowace share da aka karɓa tana tabbatar da cewa kun bayar da ƙarfin hashing. Idan wani a cikin pool ya sami tubalin bayanai, ana raba ladan gwargwadon shares, sannan a biya ku ta atomatik da zarar ma'auninku ya haura mafi ƙarancin adadin pool ɗin.

Tsarin yana da sassa biyar, waɗanda aka bayyana ɗaya bayan ɗaya a ƙasa:

1. Adireshin karɓar kuɗi na wallet don karɓar biyan kuɗi.
2. Kayan aiki: da farko ASIC na Equihash (GPUs don sha'awa/gwaji kawai).
3. Pool (akwai zaɓuɓɓuka masu asusu ko marasa asusu).
4. Software na hakar kuɗi da aka saita zuwa sabar stratum ta pool, tare da `YOUR_ADDRESS.WORKER_NAME` a matsayin sunan mai amfani.
5. Sa ido: shares da aka karɓa, ƙarfin hashing, zafin na'ura, da ma'aunin kuɗin da ba a biya ba.

## Gabatarwa

Zcash (ZEC) kuɗin dijital ne mai mai da hankali kan sirri, wanda ke amfani da tsarin Equihash proof of work wajen hakar kuɗi. Hakar kuɗin Zcash ta ƙunshi amfani da ƙarfin kwamfuta don warware matsalolin lissafi masu sarkakiya, tabbatar da mu'amalar kudi, da kare hanyar sadarwar domin samun ladan ZEC. Saboda wahalar hanyar sadarwar tana da yawa, ba a ba da shawarar yin hakar kuɗi kai kaɗai ga yawancin masu amfani. Haɗa pool na hakar kuɗi ita ce hanya mafi kyau ta samun lada akai-akai ta hanyar haɗa ƙarfin hashing ɗinku da na wasu.

Wannan jagorar ta mayar da hankali kan hakar kuɗin Zcash ta amfani da kayan aikin kanku. ASICs sun fi GPUs inganci sosai. Ku duba yiwuwar samun riba ta amfani da kayan aiki kamar [WhatToMine](https://whattomine.com/) ko kalkuleta na [minezec.org calculator](https://minezec.org/calculator/), domin kuɗin wutar lantarki, farashin kayan aiki, da farashin ZEC duk suna sauya sakamakon. Hakar kuɗi ba za ta kawo riba ga kowa ba; ku binciki dokokin yankinku da farashin makamashi.

### Lokacin tubali da lada

NU7 ya kunna ZIP 218, wanda ya rage lokacin da ake sa ran samar da tubalin bayanai daga daƙiƙa 75 zuwa daƙiƙa 25 (tubalan bayanai 3,456 a rana), sannan ya sa ladan tubalin bayanai ya zama 0.52083333 ZEC. Daga cikin kowane tallafin tubali, 80% na zuwa ga mai hakar ma'adinan crypto (~0.4167 ZEC), 12% ga asusun da masu riƙe da tsabar kuɗi ke sarrafawa, sannan 8% ga Zcash Community Grants. Yawan sabbin kuɗin da ake samarwa a rana ya kasance kusan yadda yake kafin NU7, domin tubalan bayanai yanzu suna zuwa sau uku fiye da da. Tsawon lokacin rage ladan toshe da rabi shi ne tubalan bayanai 5,040,000. Duba [Zcash Manufar Kuɗi](/zcash-tech/zcash-monetary-policy) don cikakken jadawali.

Ga mai hakar ma'adinan crypto, wannan yana nufin tubalan bayanai da shares na pool za su zo akai-akai, amma kowannensu yana da ƙaramin lada. Rabon da ake sa ran za ku samu daga ladan yau da kullum har yanzu ya danganta da ƙarfin hashing ɗinku idan aka kwatanta da dukkan hanyar sadarwar.

## Abubuwan da ake buƙata

### Kayan aiki

**Hakar kuɗi da ASIC (shawarar da aka fi so):**

- ASICs masu dacewa da Equihash, kamar Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) ko na'urorin jerin Z15 na baya.
- ASICs na Equihash masu cikakken girma na yanzu yawanci suna buƙatar keɓaɓɓiyar da'irar wutar lantarki ta 200–240 V (kamar ta mashigar na'urar busar da kaya). Ku tsara yadda za a ɗauki lodin lantarki a kai a kai, kuma a girka tsarin lantarki yadda ya kamata.
- Waɗannan na'urori suna da hayaniya (~75 dB) kuma suna fitar da zafi mai yawa. Sun dace da wurare na musamman kamar gareji, wurin aikin hannu, ko waje. Ana iya sake amfani da zafin wajen dumama ɗaki a watannin sanyi.
- Ku saya daga amintattun masu sayarwa. Ana ƙera ƙananan na'urorin gida masu ƙarancin amfani da wuta; ku tabbatar da ƙayyadaddun bayanai kafin saya.

**Hakar kuɗi da GPU (sha'awa / gwaji kawai):**

- GPUs na NVIDIA ko AMD masu aƙalla 4 GB na VRAM (misali, RTX 3060 ko makamancinta).
- Ba su da inganci sosai idan aka kwatanta da ASICs. Na'urorin da ke da GPUs da yawa na iya samun ƙaramin ƙarfin hashing, amma ba sa iya gogayya wajen samun riba.
- Ana buƙatar motherboard da ya dace, PSU mai isasshen ƙarfi, da ingantaccen sanyaya.

**Gabaɗaya:** Intanet mai ɗorewa da kwamfuta don saitawa da sa ido. ASICs sun mamaye hanyar sadarwar.

### Software

- **Tsarin aiki:** Windows 10/11 ko Linux (ana ba da shawarar Ubuntu don daidaito).
- **Software na hakar kuɗi:**
  - Ga ASICs: Ku yi amfani da firmware/shafin takaitaccen bayanai na masana'anta da aka gina a ciki (misali, hanyar yanar gizo ta Bitmain).
  - Ga GPUs: lolMiner (yana goyon bayan AMD/NVIDIA), GMiner, ko miniZ (wanda aka ƙera musamman don NVIDIA). Ku sauke daga wuraren ajiyar GitHub na hukuma (misali, github.com/Lolliedieb/lolMiner-releases).
- **Wallet:** Wallet na Zcash don karɓar biyan kuɗi. Waɗanda aka ba da shawarar:
  - Masu kariya ta sirri / haɗaka: ZODL Wallet, Zingo (Wayar hannu/Kwamfuta), Zkool (wayar hannu/kwamfuta).
  - Ku fi son adireshin haɗaka (`u1…`) don biyan kuɗi masu kariya ta sirri idan pool ɗin yana goyon bayansa.
  - Adireshoshin bayyane ga jama'a (`t1…`) sun fi sauƙi amma ba su da sirri sosai — ku mayar da kuɗin zuwa kariya ta sirri da wuri.
  - Ku sauke daga [wallets](/using-zcash/wallets). Ku adana jumlolin dawowa da wallet ɗin cikin aminci.

### Sauran abubuwa

- **Wutar lantarki:** Ku lissafta kuɗin a hankali. Z15 Pro na amfani da ~2.8 kW a kai a kai.
- **Antivirus:** Ku kashe shi yayin saitawa domin yana iya ɗaukar masu hakar kuɗi a matsayin barazana.
- **Bayanan sirri:** Sabbin kuɗin da aka haƙa ba su da tarihin saye a kan blockchain. Alamomin da ba a kan blockchain ba (bayanan sayen kayan aiki, kuɗin wuta, adireshin IP da ake amfani da shi wajen haɗawa da pool) na iya kasancewa. Ku fi son pools marasa asusu da biyan kuɗi masu kariya ta sirri idan hakan ya dace.

## Jagorar Mataki-mataki don Haɗa Pool na Hakar Kuɗi

### Mataki na 1: Saita Wallet ɗin Zcash

1. Ku sauke kuma ku girka wallet daga shafin yanar gizon Zcash na hukuma [wallets](/using-zcash/wallets).
2. Ku ƙirƙiri sabon wallet, sannan ku adana jumlolin dawowa da wallet ɗin cikin aminci.
3. Ku ƙirƙiri adireshin karɓar kuɗi. Ku fi son adireshin haɗaka (`u1…`) don biyan kuɗi masu kariya ta sirri idan pool ɗin yana goyon bayansa. Ku rubuta shi.
4. Idan kuna amfani da adireshin bayyane ga jama'a (`t1…`), ku yi amfani da shi don hakar kuɗi kawai, sannan ku mayar da kuɗin zuwa kariya ta sirri da wuri.

### Mataki na 2: Shirya Kayan Aikinku

**Ga ASICs:**

1. Ku haɗa ASIC da da'irar wutar lantarki ta 200–240 V da Ethernet da suka dace.
2. Ku nemo adireshin IP ɗinsa ta amfani da na'urar binciken hanyar sadarwa ko kayan aikin masana'anta.
3. Ku shiga shafin takaitaccen bayanai na yanar gizo (sunan mai amfani da kalmar sirri ta farko galibi root/root ne — ku canza su).

**Ga GPUs (na sha'awa kawai):**

1. Ku girka GPUs a cikin PC ɗinku, sannan ku sabunta direbobi (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ku ƙara saurin aiki idan kuna da ƙwarewa (ku yi amfani da MSI Afterburner don daidaita aiki; ku saita saurin agogon core zuwa +100-200, sannan memory zuwa -500 don rage amfani da wuta).

> **Gargaɗi:** Ku tabbatar da samun isasshen iska. Hakar kuɗi tana samar da zafi mai yawa. Ku fara da ƙananan aiki don gwaji.

### Mataki na 3: Zaɓi Pool na Hakar Kuɗi ku Haɗa

Pools na hakar kuɗi suna rarraba aiki da ladan bisa ƙarfin hashing da kuka bayar. Ku zaɓi bisa kuɗin sarrafa mu'amalar (yawanci 0–3%), hanyar biyan kuɗi, mafi ƙarancin kuɗin biyan kuɗi, tallafin kariya ta sirri/haɗaka, wurin sabar (don rage jinkiri), amintuwa, da ko ana buƙatar asusu ko KYC.

**Pools da al'umma ke amfani da su.** Kuɗin sarrafa mu'amalar, mafi ƙarancin biyan kuɗi, da dokoki suna sauyawa — ku tabbatar da su a shafin kowane pool:

- **2Miners** (zec.2miners.com): Kuɗin sarrafa mu'amalar ~1%, PPLNS (akwai zaɓin solo), babu buƙatar yin rajista.
- **F2Pool** (zec.f2pool.com): Tsarin PPS+, yana goyon bayan tsabar kuɗi da yawa.
- **ViaBTC** (zec.viabtc.com): Zaɓuɓɓukan PPS+/PPLNS, sabarori a faɗin duniya.
- **AntPool** (zec.antpool.com): Mai alaƙa da Bitmain, ya dace da ASICs.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Pool na ƙwararru na hakar kuɗin Zcash daga Foundry Digital. Yana amfani da biyan kuɗi na PPLNS, yana ba da damar bin diddigin lada a bayyane, da tallafin matakin manyan kamfanoni. Ya fi dacewa da cibiyoyi da manyan masu hakar kuɗi da ASIC; ana buƙatar tabbatar da asusu.
- **Luxor**: Pool da aka daɗe ana amfani da shi, tare da zaɓuɓɓukan FPPS.
- **Sovright** (mining.sovright.com): Pool na Zcash da aka gina bisa Stratum V2, wanda a halin yanzu ke gudana a matsayin testnet na jama'a. Har yanzu babu biyan kuɗi na ZEC na gaske, don haka ku ɗauke shi a matsayin hanyar gwada saitinku, ba tushen samun kuɗi ba. Duba sashe na musamman da ke ƙasa don ƙarin bayani.
- Sauran: Kryptex Pool, Sluicey, da ƙananan zaɓuɓɓuka marasa asusu.

Don samun kundin adireshi mai mayar da hankali kan sirri wanda ya fara da pools marasa asusu / marasa KYC (har da zaɓuɓɓukan biyan kuɗi na coinbase masu kariya ta sirri ko `u1`), duba [minezec.org/pools](https://minezec.org/pools/). Idan zai yiwu, ku fi son ƙananan pools don tallafa wa rarraba iko. Koyaushe ku tabbatar da adireshoshin stratum na yanzu, kuɗin sarrafa mu'amalar, da dokokin biyan kuɗi a shafin pool ɗin.

1. Ku ziyarci shafin yanar gizon pool ɗin (ko ku rubuta adireshin stratum idan pool ɗin ba ya buƙatar asusu).
2. Ku ƙirƙiri asusu idan ana buƙata, ko kuma ku yi amfani da adireshin wallet ɗinku kawai.
3. Ku ƙara adireshin karɓar kuɗi na wallet ɗin Zcash don karɓar biyan kuɗi.
4. Ku rubuta sabar stratum da tashar sadarwa ta pool ɗin da ta dace da yankinku.

### Mataki na 4: Girkawa da Saita Software na Hakar Kuɗi

**Ga ASICs (misali: Bitmain Antminer):**

1. Ku shiga shafin takaitaccen bayanai na yanar gizo.
2. Ku je zuwa Miner Configuration.
3. Ku ƙara bayanan pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (ko adireshin da pool ɗin ya ba da shawara)
   - Sunan mai amfani: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Kalmar sirri: `x` (ko yadda pool ɗin ya bayyana)
4. Ku adana, sannan ku sake kunna na'urar hakar kuɗi.

**Ga GPUs (misali: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Ku maye gurbin `YOUR_WALLET_ADDRESS` da adireshin ZEC ɗinku, sannan ku saita sunan worker. Ku yi amfani da sabar yankinku idan akwai (misali, `eu.zec.2miners.com:1010`).

**Ga sauran software (misali, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Gwaji:** Ku bar ta tana aiki na minti 10–15; ku duba na'urar wasan bidiyo don ganin shares da aka karɓa da ƙarfin hashing.

### Mataki na 5: Fara Hakar Kuɗi da Sa Ido

1. Ku kunna na'urar hakar kuɗi: Za ta haɗu da pool, sannan ta fara aikawa da shares.
2. Ku sa ido ta amfani da:
   - Shafin takaitaccen bayanai na pool (ku bincika da adireshin wallet ga pools marasa asusu): ƙarfin hashing, ma'aunin kuɗin da ba a biya ba, da ƙididdiga.
   - Na'urar wasan bidiyo ta software ko shafin takaitaccen bayanai na ASIC: kurakurai, zafin na'ura (ku kiyaye shi cikin iyakokin da masana'anta ta kayyade).
   - Kayan aikin software: Ku yi amfani da HiveOS ko SimpleMining OS don sarrafa na'urorin hakar kuɗi daga nesa.
3. Biyan kuɗi: Yawancin pools suna biya ta atomatik da zarar kun kai mafi ƙarancin adadin (misali, 0.05 ZEC). Ku duba dokokin pool ɗin.

### Sa Ido kan Pool ɗin Foundry Zcash

Ga masu amfani da Pool ɗin Foundry Zcash:

- Ku sa ido kan aikin na'urar hakar kuɗi ta shafin takaitaccen bayanai na pool ɗin Foundry.
- Ku duba:
  - Workers masu aiki
  - Ƙarfin hashing da aka ruwaito
  - Shares da aka karɓa
  - Ladan da aka kiyasta
  - Matsayin biyan kuɗi

Saboda Foundry na amfani da tsarin lada na PPLNS, ladan hakar kuɗi ya danganta da shares da kuka bayar a lokacin da pool ɗin ya ware don lissafin lada, ba ƙarfin hashing na nan take kaɗai ba.

Hanyoyin sa ido da aka ba da shawara:

- Ku kwatanta ƙarfin hashing na shafin takaitaccen bayanai na ASIC da ƙarfin hashing ɗin da Foundry ya ruwaito.
- Ku binciki shares da aka ƙi, shares da suka tsufa, ko rashin daidaiton haɗi.
- Ku tabbatar da daidaiton haɗin hanyar sadarwa domin katsewa yana rage shares da aka aika da ladan da za a iya samu.

## Sauran Hanyoyin Samun Ƙarfin Hashing

- **Hakar kuɗi ta haya:** Na'urar taka ce; wani wurin aiki ne ke kula da wutar lantarki, sanyaya, da gyare-gyare a yawancin lokuta. Har yanzu kai ne ke zaɓar pool da adireshin karɓar biyan kuɗi. Duba [minezec.org hosted mining](https://minezec.org/hosting/).
- **Hayar ƙarfin hashing:** Ka yi hayan ƙarfin hashing na Equihash a kasuwa, sannan ka nuna shi zuwa ga pool. Ba a buƙatar wurin ajiye kayan aiki, amma kuɗin na iya fin kuɗin da ake samu, kuma farashin yana sauyawa. Duba [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Pool na Testnet da Hanyar Isar da Tubalan Bayanai

Sovright (sovright.com) yana gudanar da pool na hakar kuɗi na Stratum V2 da kuma wata hanyar sadarwa ta musamman don isar da tubalan bayanai. Suna yin ayyuka daban-daban, don haka an yi bayani a kansu daban-daban a ƙasa.

### Pool na Hakar Kuɗi (mining.sovright.com)

Pool na Sovright yana gudana a kan testnet na jama'a na Zcash (NU6, Stratum V2), ba mainnet ba. Testnet ɗin ba ya biyan kuɗin ZEC na gaske. Ku yi amfani da shi don gwada saitin na'urar hakar kuɗinku, ba don samun kuɗi ba.

- Ba a buƙatar asusu don farawa. Ku nuna na'urar hakar kuɗi ta CPU ko ASIC Equihash zuwa ga pool ɗin, sannan shares ɗinku za su bayyana a shafin takaitaccen bayanai na kai tsaye.
- Sovright kuma yana wallafa proxy na Stratum V2 mai buɗaɗɗen tushe ga masu hakar kuɗi da ke son zaɓar nasu samfuran tubalan bayanai maimakon karɓar ayyukan pool ɗin kawai:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Ku nuna na'urar hakar kuɗinku zuwa ga proxy ɗin maimakon kai tsaye zuwa ga pool:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  tare da sunan worker kamar `yourname.rig1`.

- Shafin nuna gaskiya na Sovright ya bayyana manufar …a haɗa duka… ga mu'amalar kudi masu kariya ta sirri, sabanin wasu pools da ke tace su. Ana sanya sa hannun tabbatarwa a kowane tubalin bayanai domin a iya bincika manufar da kansa.
- Ku ƙirƙiri asusu a mining.sovright.com (Google ko shiga ta imel) don bin diddigin workers ɗinku maimakon amfani da bayanan gwaji na shafin takaitaccen bayanai.

### Hanyar Isar da Tubalan Bayanai (relay.sovright.com)

Sovright kuma yana gudanar da hanyar sadarwa ta jama'a don isar da tubalan bayanai a mainnet na Zcash. Idan pool ya sami tubalin bayanai, saurin isar da shi ga sauran hanyar sadarwa yana ƙayyade ko za a yi watsi da shi. Wannan yana faruwa idan ya sha kaye a gasar yaɗa bayanai, kuma ladan tubalin bayanan ya ɓace. Hanyar isar da bayanai tana tura tubalan bayanai tsakanin yankuna huɗu ta amfani da tsarin isar da ƙananan tubalai da gyaran kurakurai.

Shafin takaitaccen bayanai na jama'a yana nuna tasirin kai tsaye: Sabbin tubalan bayanai suna isa ga yankunan da aka haɗa da relay a ƙasa da rabin lokacin da yaɗa saƙonni kai tsaye tsakanin abokan hulɗa ke ɗauka, kuma shafin yana bin ƙimar tubalan bayanai da aka yi watsi da su a hanyar sadarwar kai tsaye.

Wannan kayayyakin more rayuwa ne ga masu gudanar da pools, ba ga masu hakar kuɗi ɗaiɗaiku ba. Wurin ajiyar kayan aikin hakar kuɗi mai buɗaɗɗen tushe na Sovright ya bayyana ƙofar submitblock relay don tura tubalan bayanan da aka samo zuwa ga mesh da sauri fiye da P2P na asali. Don haɗawa, ku tuntuɓi Sovright kai tsaye (support@sovright.com) don samun adireshoshin abokan hulɗar relay da maɓallin tantancewa.

## Hakar kudaden dijital a kan Zebra node na kanku

Duk abin da ke sama yana nuna miner ɗinku zuwa pool ɗin wani. Wata hanyar ita ce ku tafiyar da node da kanku, sannan software ɗin hakar kudaden dijital ɗinku ta nemi aiki daga gare shi. Tun da zcashd ya tsaya aiki a ranar 18 ga Yuli, 2026, hakan yana nufin [Zebra](/zcash-tech/zebra-full-node), node ɗin da wannan sashe ya ƙunsa.

Aikin Zebra ƙarami ne kuma takamaimai: yana gina samfuran tubalin bayanai kuma yana karɓar tubalan bayanai da aka warware ta hanyar mu'amalar RPC. Software na hakar kudaden dijital ne ke yin hashing, yayin da software na pool ke raba lada tsakanin miners da dama. Ko hakar kudaden dijital kai tsaye za ta taɓa samo tubalin bayanai ya danganta da rabon ku na ƙarfin hashing na network, kuma wannan sashe ba ya ƙoƙarin ƙididdige shi. Shi ya sa gabatarwar wannan shafi ba ta ba da shawarar hakar kudaden dijital kai tsaye ga yawancin masu amfani ba.

Matakan sun bi shafuka biyu na Zebra Book, [Hakar kudaden dijital Zcash tare da Zebra](https://zebra.zfnd.org/user/mining.html) da kuma [Hakar kudaden dijital tare da Zebra a cikin Docker](https://zebra.zfnd.org/user/mining-docker.html), kamar yadda suke a ranar 8 ga Oktoba, 2026. Sunayen maɓallan da saitunan tsoho suna canzawa tsakanin nau'ukan fitarwa, don haka ku duba Book kafin ku dogara da ɗayansu.

### Saita adireshin karɓar ladan

Ku ƙirƙiri fayil ɗin saiti tare da saitunan tsoho, sannan ku gyara shi:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Ana buƙatar adireshin miner ([Book: Adireshin miner](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra yana karɓar adireshin transparent P2PKH ko P2SH, adireshin Sapling, ko Unified Address. Game da Unified Address mai karɓa fiye da ɗaya, Book ya ce Zebra yana biya ga mai karɓa guda ɗaya, “yana fifita Orchard, sannan Sapling, sannan transparent”.

Akwai maɓallai biyu na zaɓi da za a saka a sashe ɗaya na `[mining]`:

| Maɓalli | Abin da yake yi | Iyaka |
|---|---|---|
| `extra_coinbase_data` | Yana ƙara alamar bayyane ga jama'a, kamar sunan pool, a cikin shigar coinbase na kowane tubalin bayanai da kuka haƙa, bayan alamar kansa ta Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Idan ya fi haka, “Zebra ya ƙi farawa” |
| `miner_memo` | Yana haɗa sakon sirri mai kariya ta sirri da fitowar ladan. Ba kamar `extra_coinbase_data` ba, ba ya bayyane ga jama'a: sai wanda yake da viewing key na adireshin karɓar kuɗi zai iya karanta shi ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Yana aiki ne kawai idan ladan ya tafi ga mai karɓa mai kariya ta sirri. Idan adireshin bayyane ne, “ba ya yin komai a fili” |

### Buɗe tashar RPC

Software na hakar kudaden dijital yana magana da Zebra ta JSON-RPC, wanda yake a kashe har sai kun ba shi adireshin da zai saurara a kai ([Book: Sashe na RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ita ce tashar RPC ta yau da kullum a Mainnet. `127.0.0.1` yana sa tashar ta kasance mai isa daga wannan na'ura kawai.

Tun daga Zebra 2.0.0, cookie yana kare tashar RPC, ta hanya mai kama da wadda zcashd ya yi amfani da ita. Zebra yana rubuta cookie lokacin da ƙarshen RPC ya fara, sannan ya goge shi idan an rufe shi. Ta tsoho, fayil ɗin yana cikin babban fayil ɗin cache na Zebra, misali `/home/user/.cache/zebra/.cookie` a kan Linux, kuma yana ɗauke da layi guda:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` yana matsar da fayil ɗin. `rpc.enable_cookie_auth = false` yana kashe wannan tantancewar, tare da ita kuma yana cire hanyar tantancewa guda ɗaya da tashar RPC take da ita: duk abin da zai iya isa tashar zai iya kira ta.

### Fara Zebra kuma ku bar shi ya daidaita bayanai

```bash
zebrad
```

Zebra yana karanta saituna daga wurin tsoho. Ku ba da `-c /path/to/zebrad.toml` don amfani da wani fayil. Ku jira daidaitawar bayanai ta kammala. Log ɗin yana nuna `sync_percent=100.000%` idan ta kammala ([Book: Tafiyar da zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) ya ƙunshi bayani kan kayan aiki da sararin faifai.

### Gwada shi da getblocktemplate

`getblocktemplate` ita ce kiran da software na hakar kudaden dijital ke yi don samun aiki, don haka ita ce gwaji mafi sauri ([Book: Gwada saitin](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Ku sanya abin da ke cikin fayil ɗin cookie a wurin `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Saiti mai aiki yana mayar da abu na `result` mai ɗauke da filayen da miner ke buƙata, ciki har da `previousblockhash`, `coinbasetxn`, `target` da `height`. Idan kun saita `extra_coinbase_data`, Book ya bayyana yadda za ku nemo alamar ku a cikin `coinbasetxn.data`.

### Nuna software ɗin hakar kudaden dijital zuwa gare shi

Ku ba software ɗin hakar kudaden dijital ko na pool ƙarshen RPC, `127.0.0.1:8232`, da sunan mai amfani da kalmar sirri daga cookie. Book ya ce Zebra “yana tallafa wa hanyoyin RPC da ake buƙata don tafiyar da yawancin software na pool na hakar kudaden dijital” ([Book: Tafiyar da pool na hakar kudaden dijital](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Ga wasu bayanai biyu daga Book kafin ku zaɓi software:

- **s-nomp don gwaji kawai ne.** Book ya kira saitin s-nomp “na gwaji” kuma ya ce s-nomp “bai dace da NU5 ba, don haka an kashe wasu ayyukan hakar kudaden dijital”. [Jagorar Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ɗinsa ta ƙara da cewa s-nomp “ba a sabunta shi a hukumance don NU5 ko sabuntawar network na baya ba” kuma tana nuna masu hakar kudaden dijital na samarwa ga software na pool da ke tallafa wa sabuntawar yanzu.
- **Zebra yana zuwa da cikakken tsarin shirye.** Ma'ajiyar Zebra tana da saitin Compose na Docker a cikin [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) wanda ke fara Zebra tare da pool na hakar kudaden dijital, kuma idan kun nema, miner na CPU. Pool ɗin da ke cikinsa s-nomp ne, kuma yana farawa a Testnet sai kun canza shi, don haka ku ɗauke shi a matsayin hanyar koyon yadda sassan tsarin ke aiki.

### Hanyar Docker

Hanya mafi gajarta a cikin Book ita ce hoton `zfnd/zebra` Docker, tare da adireshin da tashar RPC da aka ba su a matsayin environment variables ([Book: Hakar kudaden dijital da Zebra a cikin Docker](https://zebra.zfnd.org/user/mining-docker.html)). Umarnin da ke ƙasa na Book ne tare da canji guda: yana wallafa tashar RPC a adireshin loopback na host kawai, don kada wasu na'urori su iya isa gare ta.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Wannan yana fara node na Mainnet, yana wallafa tashar P2P (8233) a kan host na Docker, kuma yana sa tashar RPC (8232) ta kasance mai isa daga host ɗin da kansa kawai. Ku nuna cookie da:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Ku bar `0.0.0.0` a cikin `ZEBRA_RPC__LISTEN_ADDR`.** Wannan shi ne adireshin da Zebra ke sauraro a kai a cikin container. Docker yana tura tashar da aka wallafa zuwa network interface na container, don haka Zebra da ke sauraro a kan `127.0.0.1` cikin container ba zai karɓi haɗin ba, ko da daga host ne. `127.0.0.1:` da ke gaban `-p` shi ne ke hana tashar shiga network.
- **Umarnin Book** yana wallafa tashar RPC da `-p 8232:8232`, wanda ke buɗe ta a dukkan network interfaces na host.
- **Don yin gwaji a Testnet**, ku ƙara `-e ZEBRA_NETWORK__NETWORK="Testnet"`, ku saita `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, ku wallafa `-p 18233:18233` da `-p 127.0.0.1:18232:18232`, sannan ku ba da adireshin Testnet. Adireshin Mainnet zai hana Zebra farawa a Testnet, haka kuma akasin haka.

Biyan miners da sarrafa wallet ba su cikin wannan sashe. Game da ɓangaren wallet, ku duba [Zallet](/zcash-tech/zallet).

## Nasihu da Kyawawan Hanyoyi

- **Ribar da ake samu:** Ku yi amfani da na'urorin ƙididdiga (WhatToMine, na'urar ƙididdiga ta [minezec.org](https://minezec.org/calculator/)). Lambobi suna canzawa gwargwadon farashin ZEC, ƙarfin hashing na network, da kuɗin wutar lantarki. Z15 Pro ita ce na'urar da ake amfani da ita a halin yanzu wajen ƙididdiga.
- **Sirrin kudi:** Ku fi son adireshoshin unified (`u1…`) da pool marasa buƙatar asusu. Ku tura kuɗin da aka biya zuwa adireshin bayyane cikin gaggawa. Ku guji sake amfani da adireshoshi.
- **Tsaro:** Ku yi amfani da kalmomin sirri masu ƙarfi; ku kunna 2FA a pool da wallet. Kada ku taɓa raba private keys. Ku canza bayanan shiga na ASIC na tsoho.
- **Magance matsala:** Idan babu shares, ku duba firewall, antivirus, ko saitin da ba daidai ba. Ku shiga dandalin tattaunawa kamar [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ko Reddit r/zec.
- **Sa ido:** Ku kwatanta ƙarfin hashing da dashboard na ASIC ya nuna da wanda pool ya ruwaito. Ku binciki shares da aka ƙi ko suka tsufa. Ku tabbatar haɗin network ɗinku yana da kwanciyar hankali.
- **Muhalli:** Hakar kudaden dijital tana cin makamashi; ku yi amfani da makamashi mai sabuntawa idan zai yiwu. Sake amfani da zafi na iya rage wasu kuɗaɗe a wuraren da ke da sanyi.
- **Sabuntawa:** Zcash na ci gaba da sauyawa. Ku duba tushe na hukuma don samun bayanan sauye-sauyen network.

## Shafuka masu alaƙa

- [Zcash Pools na Hakar Kudaden Dijital](/using-zcash/zcash-mining-pools) — jerin pool da kwatance
- [Zcash Manufofin Kuɗi](/zcash-tech/zcash-monetary-policy) — ladan tubalin bayanai da fitar da kuɗi
- [Wallets](/using-zcash/wallets) — zaɓi wallet don karɓar biya
- [Zebra Full Node](/zcash-tech/zebra-full-node) — tafiyar da node na kanku
- [minezec.org](https://minezec.org/) — jagorar hakar kudaden dijital mai mayar da hankali ga sirri (na gida, mai masaukin baki, haya, pool marasa buƙatar asusu)
