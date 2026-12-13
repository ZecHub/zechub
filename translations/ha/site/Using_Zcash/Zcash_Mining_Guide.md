<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Jagorar Hakar Kudaden Dijital [Mining]: Haɗa Kayan Aikin Hakar Kuɗi da Pool

Ku nuna Equihash ASIC (ko GPU na sha'awa) ɗinku ga pool, ku haɗa aikinku da na sauran masu hakar kuɗi, sannan ku riƙa samun ZEC kuɗaɗen lada a kai a kai maimakon jiran shekaru kafin ku sami tubalin bayanai na kanku.

> **Ƙarin karatu**  
> Don ƙarin jagorar sirri da ta shafi hakar kuɗi a gida (ciki har da wutar lantarki ta 240 V da sake amfani da zafi), pools marasa asusu / marasa buƙatar KYC, kuɗaɗen lada masu kariya ta sirri, hakar kuɗi a wurin baƙi, da hayar hashrate, ku duba [minezec.org](https://minezec.org/). Wannan wata hanya ce mai zaman kanta ta al'umma.

## A Taƙaice

* Zcash na amfani da [Equihash](/zcash-tech/equihash) tsarin proof of work. ASICs ne suka mamaye network, don haka GPUs galibi na masu sha'awar gwaji ne.
* Hakar kuɗi kai kaɗai ba kasafai take samar da tubalin bayanai ga ƙananan na'urori ba. Pool yana haɗa ƙarfin hash, sannan ya biya ku rabon kowane tubalin bayanai da ya samo.
* Kuna buƙatar abubuwa uku: adireshin karɓar kuɗi na Zcash wallet ɗinku don karɓar kuɗaɗen lada, kayan aikin hakar kuɗi, da software na hakar kuɗi (ko shafin takaitaccen bayanai da aka gina cikin ASIC).
* Ku fi son adireshoshin haɗaka (`u1…`) don karɓar kuɗaɗen lada masu kariya ta sirri idan pool ɗin yana goyon bayansu. Ku mayar da kuɗaɗen ladan da aka tura zuwa adireshoshin bayyane ga jama'a zuwa masu kariya ta sirri cikin gaggawa.
* Pools sun bambanta ta fuskar kudin sarrafa mu'amalar (yawanci 0–3%), hanyar biyan kuɗi (PPLNS, PPS+, TIDES, da sauransu), mafi ƙarancin kuɗin biyan kuɗi, goyon bayan kariyar sirri, da wurin sabar.
* Ku fara bincika ribar da za ku samu: kuɗin wutar lantarki, kuɗin kayan aiki, da farashin ZEC ne ke ƙayyade ko hakar kuɗi za ta kawo riba.
* Hanya ta ci gaba: ku gudanar da node Zebra na kanku, sannan ku yi hakar kuɗi ta amfani da RPC ɗinsa na `getblocktemplate`.

## Bayani na Asali

Hakar kuɗi ita ce hanyar samar da sababbin tubalan bayanai na Zcash. Masu hakar kuɗi suna tsere don warware wata matsalar Equihash; mafita ta farko mai inganci ce ke ƙara tubali na gaba, kuma tana ba da ladan tubalin bayanai. Yayin da kuke ƙara yawan hashrate da kuke bayarwa, haka damar cin nasara ke ƙaruwa, amma idan aka kwatanta da network na yau, kusan ba zai taɓa yiwuwa na'urar hakar kuɗi guda ɗaya ta gida ta yi nasara ita kaɗai ba.

Pool na magance wannan matsala. Pool ɗin yana ba kowane mai hakar kuɗi ƙananan ɓangarorin aiki da ake kira shares. Kowane share da aka karɓa yana tabbatar da cewa kun bayar da hashrate. Idan wani a cikin pool ya samo tubalin bayanai, ana raba ladan bisa ga yawan shares, kuma za a biya ku kai tsaye idan ma'aunin kuɗinku ya kai mafi ƙarancin adadin da pool ɗin ya ƙayyade.

Tsarin saitin ya ƙunshi sassa biyar, waɗanda aka yi bayani a mataki-mataki a ƙasa:

1. Adireshin wallet don karɓar kuɗaɗen lada.
2. Kayan aiki: galibi ASIC na Equihash (GPUs don sha'awa/gwaji kawai).
3. Pool (akwai zaɓuɓɓukan masu buƙatar asusu da marasa buƙata).
4. Software na hakar kuɗi da aka saita zuwa sabar stratum ta pool, tare da `YOUR_ADDRESS.WORKER_NAME` a matsayin sunan mai amfani.
5. Sa ido: shares da aka karɓa, hashrate, zafin na'ura, da kuɗin da ba a biya ba.

## Gabatarwa

Zcash (ZEC) kuɗin dijital ne mai mai da hankali kan sirrin kudi [privacy] wanda ke amfani da algoritim ɗin Equihash proof-of-work wajen hakar kuɗi. Hakar kuɗin Zcash ta ƙunshi amfani da ƙarfin kwamfuta don warware matsalolin lissafi masu sarkakiya, tabbatar da mu'amalar kudi [transactions], da tsare network don samun ladan ZEC. Saboda tsananin wahalar aikin network, ba a ba da shawarar hakar kuɗi kai kaɗai ga mafi yawan masu amfani ba. Haɗuwa da pool na hakar kuɗi ita ce hanya mafi kyau ta samun lada a kai a kai, ta hanyar haɗa ƙarfin hash ɗinku da na wasu.

Wannan jagorar ta mayar da hankali kan hakar kuɗin Zcash ta amfani da kayan aikin kanku. ASICs sun fi GPUs inganci sosai. Ku bincika ribar ta amfani da wani kayan aiki kamar [WhatToMine](https://whattomine.com/) ko kalkaleta na [minezec.org](https://minezec.org/calculator/), domin kuɗin wutar lantarki, farashin kayan aiki, da farashin ZEC duk suna sauya sakamakon. Hakar kuɗi ba za ta kawo riba ga kowa ba; ku bincika dokokin yankinku da kuɗin makamashi.

### Lokacin Tubali da Lada

NU7 ya kunna ZIP 218, wanda ya rage lokacin da ake nufi tsakanin tubalan bayanai daga daƙiƙa 75 zuwa daƙiƙa 25 (tubalan bayanai 3,456 a kowace rana), kuma ya sa ladan tubali ya zama 0.52083333 ZEC. Daga cikin kowane ladan tubali, kashi 80% na zuwa ga mai hakar kuɗi (~0.4167 ZEC), kashi 12% ga asusun da masu riƙe da kuɗi ke sarrafawa, sannan kashi 8% ga Zcash Community Grants. Yawan kuɗin da ake samarwa a kowace rana ya kasance kusan yadda yake a da kafin NU7 domin tubalan bayanai suna zuwa sau uku cikin sauri. Tazarar rage ladan tubali da rabi ita ce tubalan bayanai 5,040,000. Ku duba [Zcash Manufar Kuɗi](/zcash-tech/zcash-monetary-policy) don cikakken jadawali.

Ga mai hakar kuɗi, wannan yana nufin cewa tubalan bayanai da shares na pool suna zuwa sau da yawa, amma ladan kowannensu ya ragu. Rabon ladan yau da kullum da kuke tsammanin samu har yanzu ya danganta da hashrate ɗinku idan aka kwatanta da na dukkan network.

## Abubuwan da ake buƙata

### Kayan Aiki

**Hakar Kuɗi da ASIC (shawarar da aka fi so):**

- ASICs masu jituwa da Equihash, kamar Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) ko tsofaffin na'urorin jerin Z15.
- ASICs na Equihash masu cikakken girma na yanzu yawanci suna buƙatar keɓaɓɓiyar da'irar lantarki ta 200–240 V (mai kama da ta na'urar busar da kaya). Ku tsara yadda za ku iya ɗaukar nauyin wutar lantarki na ci gaba, sannan a girka kayan lantarki yadda ya kamata.
- Waɗannan na'urori suna da hayaniya (~75 dB) kuma suna samar da zafi mai yawa. Sun dace da wurare na musamman kamar gareji, wurin aiki, ko waje. Ana iya sake amfani da zafin wajen dumama ɗaki a watannin sanyi.
- Ku saya daga amintattun masu sayarwa. Ana haɓaka ƙananan na'urorin gida masu ƙarancin amfani da wuta; ku tabbatar da ƙayyadaddun bayanai kafin saye.

**Hakar Kuɗi da GPU (don sha'awa / gwaji kawai):**

- GPUs na NVIDIA ko AMD masu aƙalla 4 GB na VRAM (misali, RTX 3060 ko makamancinta).
- Ba su da inganci sosai idan aka kwatanta da ASICs. Na'urorin da aka haɗa GPUs da yawa za su iya samun matsakaicin hashrate, amma ba sa yin gasa ta fuskar riba.
- Ana buƙatar motherboard mai dacewa, PSU mai isasshen ƙarfi, da sanyaya mai kyau.

**Gabaɗaya:** Intanet mai ɗorewa da kwamfuta don saitawa/sa ido. ASICs sun mamaye network.

### Software

- **Tsarin Aiki:** Windows 10/11 ko Linux (ana ba da shawarar Ubuntu don samun kwanciyar hankali).
- **Software na Hakar Kuɗi:**
  - Ga ASICs: Ku yi amfani da firmware/shafin takaitaccen bayanai da aka gina cikin kayan aikin masana'anta (misali, shafin yanar gizo na Bitmain).
  - Ga GPUs: lolMiner (yana goyon bayan AMD/NVIDIA), GMiner, ko miniZ (wanda aka ƙera musamman don NVIDIA). Ku sauke daga ma'ajiyar GitHub ta hukuma (misali, github.com/Lolliedieb/lolMiner-releases).
- **Wallet:** Wallet na Zcash don karɓar kuɗaɗen lada. Waɗanda aka ba da shawarar:
  - Masu kariya ta sirri / haɗaka: ZODL Wallet, Zingo (na wayar hannu/kwamfuta), Zkool (na wayar hannu/kwamfuta).
  - Ku fi son adireshin haɗaka (`u1…`) don karɓar kuɗaɗen lada masu kariya ta sirri idan pool ɗin yana goyon bayansa.
  - Adireshoshin bayyane ga jama'a (`t1…`) sun fi sauƙin amfani amma ba sa bayar da sirri sosai — ku mayar da kuɗin zuwa adireshin mai kariya ta sirri cikin gaggawa.
  - Ku sauke daga [wallets](/using-zcash/wallets). Ku adana jumlolin dawowa da wallet ɗinku cikin aminci.

### Sauran Abubuwa

- **Wutar Lantarki:** Ku ƙididdige kuɗaɗen a hankali. Z15 Pro yana amfani da ~2.8 kW ba tare da tsayawa ba.
- **Software na Yaƙi da Ƙwayoyin Cuta:** Ku kashe shi yayin saitawa, domin yana iya ɗaukar software na hakar kuɗi a matsayin barazana.
- **Bayanan Sirri:** Sababbin kuɗaɗen da aka haƙa ba su da tarihin saye a kan blockchain. Amma bayanan ayyukan da ba a kan blockchain ba (bayanan sayen kayan aiki, kuɗin wutar lantarki, adireshin IP da aka yi amfani da shi wajen haɗuwa da pool) na iya kasancewa. Ku fi son pools marasa asusu da kuɗaɗen lada masu kariya ta sirri idan zai yiwu.

## Jagorar Mataki-mataki don Haɗuwa da Pool na Hakar Kuɗi

### Mataki na 1: Saita Wallet ɗinku na Zcash

1. Ku sauke kuma ku girka wallet daga shafin yanar gizo na Zcash na hukuma [wallets](/using-zcash/wallets).
2. Ku ƙirƙiri sabon wallet, sannan ku adana jumlolin dawowa da wallet ɗinku cikin aminci.
3. Ku samar da adireshin karɓar kuɗi. Ku fi son adireshin haɗaka (`u1…`) don karɓar kuɗaɗen lada masu kariya ta sirri idan pool ɗin yana goyon bayansa. Ku rubuta adireshin.
4. Idan kuna amfani da adireshin bayyane ga jama'a (`t1…`), ku yi amfani da shi don hakar kuɗi kawai, sannan ku mayar da kuɗin zuwa adireshin mai kariya ta sirri cikin gaggawa.

### Mataki na 2: Shirya Kayan Aikinku

**Ga ASICs:**

1. Ku haɗa ASIC da da'irar lantarki ta 200–240 V mai dacewa da Ethernet.
2. Ku nemo adireshin IP ɗinsa ta amfani da na'urar binciken network ko kayan aikin masana'anta.
3. Ku shiga shafin takaitaccen bayanai na yanar gizo (sunan mai amfani da kalmar sirri na farko yawanci root/root ne — ku canza su).

**Ga GPUs (don sha'awa kawai):**

1. Ku girka GPUs a cikin PC ɗinku, sannan ku sabunta drivers (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ku ƙara saurin aiki idan kuna da ƙwarewa (ku yi amfani da MSI Afterburner don tabbatar da kwanciyar hankali; ku nufi +100-200 core clock da -500 memory don inganci).

> **Gargaɗi:** Ku tabbatar da samun iska mai kyau. Hakar kuɗi tana samar da zafi mai yawa. Ku fara da ƙaramin saiti don gwadawa.

### Mataki na 3: Zaɓi Pool na Hakar Kuɗi, Sannan Ku Haɗa

Pools na hakar kuɗi suna rarraba aiki da lada bisa ga hashrate ɗin da kuka bayar. Ku zaɓi bisa ga kudin sarrafa mu'amalar (yawanci 0–3%), hanyar biyan kuɗi, mafi ƙarancin kuɗin biyan kuɗi, goyon bayan adireshoshin masu kariya ta sirri/haɗaka, wurin sabar (domin rage jinkirin sadarwa), amincin sabis, da ko ana buƙatar asusu ko KYC.

**Pools da al'umma ke amfani da su.** Kudade, mafi ƙarancin kuɗin biyan kuɗi, da ƙa'idoji suna canzawa — ku tabbatar da su a shafin kowane pool:

- **2Miners** (zec.2miners.com): kudin sarrafa mu'amalar ~1%, PPLNS (akwai zaɓin solo), ba a buƙatar yin rajista.
- **F2Pool** (zec.f2pool.com): irin tsarin PPS+, yana goyon bayan kuɗaɗe da dama.
- **ViaBTC** (zec.viabtc.com): zaɓuɓɓukan PPS+/PPLNS, sabarori a faɗin duniya.
- **AntPool** (zec.antpool.com): yana da alaƙa da Bitmain, ya dace da ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Pool na hakar Zcash na ƙwararru daga Foundry Digital. Yana amfani da biyan kuɗi na PPLNS, yana bayar da sa ido kan lada a bayyane da goyon bayan matakin kamfanoni. Ya fi dacewa da cibiyoyi da masu hakar kuɗi da manyan ASICs; ana buƙatar tantance asusu.
- **Luxor**: Pool mai daɗewa da zaɓuɓɓukan FPPS.
- **Sovright** (mining.sovright.com): Pool na Zcash da aka gina bisa Stratum V2, wanda ke aiki a matsayin public testnet. Har yanzu babu kuɗaɗen ladan ZEC na gaske, don haka ku ɗauke shi a matsayin hanyar gwada saitinku, ba hanyar samun kuɗi ba. Ku duba sashe na musamman da ke ƙasa don ƙarin bayani.
- Sauran: Kryptex Pool, Sluicey, da ƙananan zaɓuɓɓukan da ba sa buƙatar asusu.

Don kundin adireshi da ya fi mayar da hankali kan sirri, wanda ke fara lissafa pools marasa asusu / marasa buƙatar KYC (ciki har da zaɓuɓɓukan da ke da coinbase mai kariya ta sirri ko biyan kuɗi na `u1`), ku duba [minezec.org/pools](https://minezec.org/pools/). Ku fi son ƙananan pools idan zai yiwu don tallafa wa rarraba iko. Koyaushe ku tabbatar da sabbin adireshoshin stratum, kudade, da ƙa'idojin biyan kuɗi a shafin pool ɗin da kansa.

1. Ku ziyarci shafin yanar gizon pool ɗin (ko ku rubuta adireshin stratum idan pool ɗin ba ya buƙatar asusu).
2. Ku ƙirƙiri asusu idan ana buƙata, ko kuma kawai ku yi amfani da adireshin wallet ɗinku.
3. Ku ƙara adireshin karɓar kuɗi na Zcash wallet ɗinku don karɓar kuɗaɗen lada.
4. Ku rubuta adireshin sabar stratum ta pool da port ɗinta na yankinku.

### Mataki na 4: Girkawa da Saita Software na Hakar Kuɗi

**Ga ASICs (misali: Bitmain Antminer):**

1. Ku shiga shafin takaitaccen bayanai na yanar gizo.
2. Ku je zuwa Miner Configuration.
3. Ku ƙara bayanan pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (ko adireshin da pool ɗin ya ba da shawarar)
   - Sunan mai amfani: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Kalmar sirri: `x` (ko yadda pool ɗin ya ƙayyade)
4. Ku adana saitunan, sannan ku sake kunna na'urar hakar kuɗi.

**Ga GPUs (misali: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Ku maye gurbin `YOUR_WALLET_ADDRESS` da adireshin ZEC ɗinku, sannan ku saita sunan worker. Ku yi amfani da sabar yankinku idan akwai (misali, `eu.zec.2miners.com:1010`).

**Ga sauran software (misali, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Gwaji:** Ku gudanar da shi na mintuna 10–15; ku duba console don ganin shares da aka karɓa da hashrate.

### Mataki na 5: Fara Hakar Kuɗi da Sa Ido

1. Ku fara aikin na'urar hakar kuɗi: za ta haɗu da pool, sannan ta fara aika shares.
2. Ku sa ido ta hanyoyi masu zuwa:
   - Shafin takaitaccen bayanai na pool (ku nemo ta adireshin wallet idan pool ɗin ba ya buƙatar asusu): hashrate, kuɗin da ba a biya ba, da ƙididdiga.
   - Console na software ko shafin takaitaccen bayanai na ASIC: kurakurai, zafin na'ura (ku kiyaye shi cikin iyakar da masana'anta ta ƙayyade).
   - Kayan aikin software: Ku yi amfani da HiveOS ko tsarin aiki na SimpleMining don sarrafa na'urorin hakar kuɗi daga nesa.
3. Biyan kuɗi: Yawancin pools suna biyan kuɗi kai tsaye idan kun kai mafi ƙarancin adadin (misali, 0.05 ZEC). Ku duba ƙa'idojin pool ɗin.

### Sa Ido kan Pool ɗin Foundry Zcash

Ga masu amfani da Pool ɗin Foundry Zcash:

- Ku sa ido kan aikin na'urar hakar kuɗi ta shafin takaitaccen bayanai na pool ɗin Foundry.
- Ku duba:
  - Workers masu aiki
  - Hashrate da aka ruwaito
  - Shares da aka karɓa
  - Ladan da ake tsammani
  - Matsayin biyan kuɗi

Domin Foundry yana amfani da tsarin lada na PPLNS, ladan hakar kuɗi ya danganta da shares da kuka bayar a cikin lokacin lissafin ladan pool ɗin, ba hashrate na take kawai ba.

Ayyukan sa ido da aka ba da shawarar:

- Ku kwatanta hashrate na shafin takaitaccen bayanai na ASIC da hashrate ɗin da Foundry ya ruwaito.
- Ku binciki shares da aka ƙi, shares da suka tsufa, ko rashin kwanciyar haɗin sadarwa.
- Ku tabbatar da kwanciyar haɗin network domin katsewar aiki na rage yawan shares da aka aika da ladan da za a iya samu.

## Sauran Hanyoyin Samun Hashrate

- **Hakar Kuɗi a Wurin Baƙi:** Na'urar taku ce; wani kamfani ne ke kula da wutar lantarki, sanyaya, kuma sau da yawa gyare-gyare. Har yanzu ku ne kuke zaɓar pool da adireshin karɓar kuɗi. Ku duba [hakar kuɗi a wurin baƙi ta minezec.org](https://minezec.org/hosting/).
- **Hayar Hashrate:** Ku yi hayan hashrate na Equihash a wani kasuwa, sannan ku nuna shi ga pool. Ba kwa buƙatar wurin ajiye kayan aiki, amma kuɗin na iya fin abin da za ku samu, kuma farashi kan canza. Ku duba [hayar hashrate ta minezec.org](https://minezec.org/rental/).

## Sovright: Pool na Testnet da Network na Relay

Sovright (sovright.com) yana gudanar da pool na hakar kuɗi na Stratum V2 da kuma wani network na relay na tubalan bayanai daban. Ayyukansu sun bambanta, don haka za a yi bayaninsu dabam a ƙasa.

### Pool na Hakar Kuɗi (mining.sovright.com)

Pool na Sovright yana aiki a kan public testnet na Zcash (NU6, Stratum V2), ba mainnet ba. Testnet ɗin ba ya biyan kuɗaɗen ZEC na gaske. Ku yi amfani da shi don gwada saitin na'urar hakar kuɗinku, ba don samun kuɗi ba.

- Ba a buƙatar asusu don farawa. Ku nuna na'urar hakar kuɗi ta CPU ko ASIC Equihash ga pool ɗin, sannan shares ɗinku za su bayyana a shafin takaitaccen bayanai na kai tsaye.
- Sovright kuma yana wallafa proxy na Stratum mai buɗaɗɗen tushe don masu hakar kuɗi da ke son zaɓar samfuran tubalan bayanai nasu maimakon karɓar ayyukan pool ɗin kawai:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Ku nuna na'urar hakar kuɗinku ga proxy maimakon haɗa ta kai tsaye da pool ɗin:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  ta amfani da sunan worker kamar `yourname.rig1`.

- Shafin nuna gaskiya na Sovright ya bayyana manufar “haɗa duka” ga mu'amalar kudi masu kariya ta sirri, sabanin wasu pools da ke tace su su cire. Ana sa wa kowane tubali sa hannun tabbatarwa domin a iya bincika manufar da kansa.
- Ku ƙirƙiri asusu a mining.sovright.com (Google ko shiga ta imel) don bin diddigin workers ɗinku maimakon bayanan gwaji na shafin takaitaccen bayanai.

### Network na Relay (relay.sovright.com)

Sovright kuma yana gudanar da network na relay na tubalan bayanai na jama'a a kan mainnet na Zcash. Idan pool ya samo tubalin bayanai, saurin da tubalin zai kai ga sauran network ne ke ƙayyade sau nawa za a yi watsi da shi, ma'ana ya sha kaye a tseren yaɗuwa kuma a rasa ladan. Relay ɗin yana tura tubalan bayanai ta yankuna huɗu ta amfani da compact block relay tare da gyaran kurakuran turawa.

Shafin takaitaccen bayanai na jama'a yana nuna tasirin hakan kai tsaye: sabbin tubalan bayanai suna isa ga yankunan da aka haɗa da relay a cikin ƙasa da rabin lokacin da tura bayanai tsakanin peers kai tsaye kan ɗauka, kuma shafin takaitaccen bayanan yana bin diddigin yawan tubalan bayanai da ake watsarwa a network kai tsaye.

Wannan kayayyakin more rayuwa ne na masu gudanar da pools, ba na masu hakar kuɗi guda ɗaya ba. Ma'ajiyar mining-infra mai buɗaɗɗen tushe ta Sovright tana bayyana hanyar submitblock relay gateway don aika tubalan da aka samo cikin mesh da sauri fiye da P2P na asali. Don haɗuwa, ku tuntuɓi Sovright kai tsaye (support@sovright.com) domin samun adireshoshin relay peer da maɓallin tantancewa.

## Hakar kudaden dijital a kan node ɗinku Zebra

Duk abin da ke sama yana sa Mai hakar ma'adinan crypto ɗinku ya haɗu da pool na wani. Wata hanyar ita ce ku tafiyar da node da kanku, sannan ku sa manhajar hakar kudaden dijital ɗinku ta nemi aiki daga gare shi. Tun da zcashd ya tsaya aiki a ranar 18 ga Yuli 2026, wannan yana nufin [Zebra](/zcash-tech/zebra-full-node), node ɗin da wannan sashe ya ƙunsa.

Aikin Zebra ƙarami ne kuma takamaimai: Yana gina samfuran tubalin bayanai kuma yana karɓar tubalan bayanai da aka warware ta hanyar RPC interface ɗinsa. Manhajar hakar kudaden dijital ce ke yin hashing, kuma aikin raba lada tsakanin masu hakar ma'adinan crypto da dama na manhajar pool ne. Ko hakar kudaden dijital kai kaɗai zai taɓa gano tubalin bayanai ya danganta da kaso na ƙimar hash na network da kuke da shi, kuma wannan sashe ba ya ƙoƙarin ƙididdige hakan. Saboda haka ne gabatarwar wannan shafi ba ta ba da shawarar hakar kudaden dijital kai kaɗai ga mafi yawan masu amfani ba.

Matakan sun bi shafuka biyu na Zebra Book, wato [Mining Zcash with Zebra](https://zebra.zfnd.org/user/mining.html) da [Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html), kamar yadda suke a ranar 8 ga Oktoba 2026. Sunayen maɓallan saituna da ƙimomin da aka saita tun farko suna canzawa tsakanin nau'ikan sabuntawa, don haka ku duba Book kafin ku dogara da ɗaya daga cikinsu.

### Saita adireshin karɓar ladan

Ku ƙirƙiri fayil ɗin saituna mai saitunan da aka saita tun farko, sannan ku gyara shi:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Ana buƙatar adireshin Mai hakar ma'adinan crypto ([Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra yana karɓar adireshin P2PKH ko P2SH na bayyane ga jama'a, adireshin Sapling, ko Unified Address. Game da Unified Address mai receiver fiye da ɗaya, Book ya ce Zebra yana biyan receiver guda ɗaya, …yana fifita Orchard, sai Sapling, sannan adireshin bayyane ga jama'a….

Akwai maɓallan zaɓi guda biyu da ake sakawa a wannan sashe na `[mining]`:

| Maɓalli | Abin da yake yi | Iyaka |
|---|---|---|
| `extra_coinbase_data` | Yana ƙara alamar jama'a, kamar sunan pool, a cikin bayanan shigar coinbase na kowane tubalin bayanai da kuka haƙa, bayan alamar kansa ta Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Idan ya wuce haka, …Zebra ya ƙi farawa… |
| `miner_memo` | Yana haɗa sakon sirri mai kariya ta sirri da ladan da aka fitar. Ba kamar `extra_coinbase_data` ba, wannan ba na jama'a ba ne: Sai wanda ke da viewing key na adireshin karɓar kuɗin ya iya karanta shi ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Yana aiki ne kawai idan an aika ladan zuwa receiver mai kariya ta sirri. Idan aka yi amfani da adireshin bayyane ga jama'a, …ba ya yin komai a fili… |

### Buɗe tashar RPC

Manhajar hakar kudaden dijital tana magana da Zebra ta JSON-RPC, wanda ba ya aiki har sai kun ba shi adireshin sauraro ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ita ce daidaitacciyar tashar RPC a Mainnet. `127.0.0.1` yana sa tashar ta kasance mai isa daga na'ura ɗaya kawai.

Tun daga Zebra 2.0.0, cookie yana kare tashar RPC, ta hanyar da ta yi kama da wadda zcashd ya yi amfani da ita. Zebra yana rubuta cookie ɗin lokacin da RPC endpoint ya fara aiki, kuma yana goge shi idan an rufe shi. Ta tsohuwa, fayil ɗin yana cikin kundin cache na Zebra, misali `/home/user/.cache/zebra/.cookie` a kan Linux, kuma yana ɗauke da layi guda:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` yana matsar da fayil ɗin. `rpc.enable_cookie_auth = false` yana kashe binciken, tare da kashe hanya ɗaya tilo ta tantance mai amfani da tashar RPC: Duk abin da zai iya isa tashar zai iya kiran ta.

### Fara Zebra kuma bar shi ya daidaita

```bash
zebrad
```

Zebra yana karanta saituna daga wurin da aka tanada tun farko. Ku ba da `-c /path/to/zebrad.toml` don amfani da wani fayil dabam. Ku jira daidaitawar ta kammala. Log ɗin zai nuna `sync_percent=100.000%` idan ta kammala ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) ya ƙunshi bayanai kan kayan aikin kwamfuta da sararin diski.

### Gwada shi da getblocktemplate

`getblocktemplate` ita ce umarnin da manhajar hakar kudaden dijital ke kira don samun aiki, saboda haka ita ce hanya mafi sauri ta gwaji ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Ku saka abin da ke cikin fayil ɗin cookie a maimakon `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Idan saitin yana aiki, zai dawo da wani abu na `result` mai filayen da Mai hakar ma'adinan crypto ke buƙata, ciki har da `previousblockhash`, `coinbasetxn`, `target` da `height`. Idan kun saita `extra_coinbase_data`, Book ya yi bayani kan yadda za ku nemo alamar ku a cikin `coinbasetxn.data`.

### Haɗa manhajar hakar kudaden dijital ɗinku da shi

Ku ba manhajar hakar kudaden dijital ko ta pool ɗinku RPC endpoint, `127.0.0.1:8232`, da sunan mai amfani da kalmar sirri daga cookie. Book ya ce Zebra …yana tallafa wa hanyoyin RPC da ake buƙata don tafiyar da yawancin manhajojin pool na hakar kudaden dijital… ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Ga bayanai biyu daga Book kafin ku zaɓi manhaja:

- **s-nomp na gwaji ne kawai.** Book ya kira saitin s-nomp ɗin …na gwaji… kuma ya ce s-nomp …ba ya dace da NU5, saboda haka an kashe wasu ayyukan hakar kudaden dijital…. [Testnet guide](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ɗinsa ya ƙara da cewa s-nomp …ba a sabunta shi a hukumance don NU5 ko sabuntawar network da suka biyo baya ba… kuma ya nuna manhajojin pool da ke tallafa wa sabuntawar da ake amfani da su yanzu a matsayin zaɓin masu hakar kudaden dijital na samarwa.
- **Zebra yana zuwa da cikakken tsarin da aka riga aka shirya.** Ma'ajiyar lambar Zebra tana da saitin Compose na Docker a cikin [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) wanda ke fara Zebra tare da pool na hakar kudaden dijital, kuma idan kuka nema, Mai hakar ma'adinan crypto mai amfani da CPU. Pool ɗin da ke cikinsa s-nomp ne, kuma yana farawa a Testnet sai kun canza saitin, don haka ku ɗauke shi a matsayin hanyar koyon yadda sassan ke aiki tare.

### Hanyar Docker

Hanya mafi gajarta a Book ita ce hoton `zfnd/zebra` Docker, inda ake ba da adireshi da tashar RPC a matsayin environment variables ([Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Umarnin da ke ƙasa shi ne na Book da aka yi masa gyara guda ɗaya: Yana wallafa tashar RPC ne a adireshin loopback na host kawai, saboda haka sauran na'urori ba za su iya isa gare ta ba.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Wannan yana fara node na Mainnet, yana wallafa tashar P2P (8233) a kan host ɗin Docker, kuma yana sa tashar RPC (8232) ta kasance mai isa daga host ɗin kanta kawai. Ku nuna cookie da wannan umarni:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Ku bar `0.0.0.0` a cikin `ZEBRA_RPC__LISTEN_ADDR`.** Wannan shi ne adireshin da Zebra ke sauraro a ciki, cikin container ɗin. Docker yana tura tashar da aka wallafa zuwa interface ɗin network na container ɗin, saboda haka Zebra da ke sauraro a kan `127.0.0.1` a cikin container ɗin ba zai karɓi haɗin ba, ko daga host ɗin. `127.0.0.1:` da ke gaban `-p` ne ke hana tashar kasancewa a kan network.
- **Umarnin Book** yana wallafa tashar RPC da `-p 8232:8232`, wanda ke buɗe ta a kan kowane interface na network na host ɗin.
- **Don yin atisaye a Testnet**, ku ƙara `-e ZEBRA_NETWORK__NETWORK="Testnet"`, ku saita `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, ku wallafa `-p 18233:18233` da `-p 127.0.0.1:18232:18232`, sannan ku ba da adireshin Testnet. Adireshin Mainnet zai hana Zebra farawa a Testnet, haka kuma akasin haka.

Biyan masu hakar ma'adinan crypto da kula da wallet suna wajen wannan sashe. Game da ɓangaren wallet, ku duba [Zallet](/zcash-tech/zallet).

## Nasihu da Kyawawan Dabaru

- **Ribar da ake samu:** Ku yi amfani da kalkuleta (WhatToMine, [minezec.org calculator](https://minezec.org/calculator/)). Lambobi suna canzawa bisa farashin ZEC, ƙimar hash ta network da kuɗin wutar lantarki. Z15 Pro ita ce na'urar da ake amfani da ita a yanzu wajen ƙididdiga.
- **Sirrin kudi:** Ku fi son adireshoshin unified (`u1…`) da pool marasa buƙatar asusu. Ku mayar da ladan da aka biya zuwa adireshin bayyane ga jama'a zuwa adireshin mai kariya ta sirri nan da nan. Ku guji sake amfani da adireshi.
- **Tsaro:** Ku yi amfani da kalmomin sirri masu ƙarfi; ku kunna 2FA a kan pool/wallet. Kada ku taɓa raba private keys. Ku canza bayanan shiga na ASIC da aka saita tun farko.
- **Magance matsaloli:** Idan babu shares, ku duba firewall, antivirus, ko saitin da bai dace ba. Ku shiga dandalin tattaunawa kamar [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ko Reddit r/zec.
- **Sa ido:** Ku kwatanta ƙimar hash da shafin takaitaccen bayanai na ASIC ya nuna da ƙimar hash da pool ya bayar. Ku binciki shares da aka ƙi ko suka tsufa. Ku tabbatar da haɗin network yana da daidaito.
- **Muhalli:** Hakar kudaden dijital tana cinye makamashi; ku yi amfani da makamashi mai sabuntawa idan zai yiwu. Sake amfani da zafin da ake samarwa na iya rage wasu kuɗaɗe a yankunan da ke da sanyi.
- **Sabuntawa:** Zcash na ci gaba da haɓakawa. Ku duba majiyoyin hukuma don samun bayanai kan sauye-sauyen network.

## Shafuka masu alaƙa

- [Zcash Pools na hakar kudaden dijital](/using-zcash/zcash-mining-pools) — jerin pool da kwatance
- [Zcash Dokokin samar da kuɗi](/zcash-tech/zcash-monetary-policy) — ladan tubalin bayanai da samar da kuɗi
- [Wallets](/using-zcash/wallets) — zaɓi wallet don karɓar kuɗin da aka biya
- [Zebra Full Node](/zcash-tech/zebra-full-node) — tafiyar da node ɗinku
- [minezec.org](https://minezec.org/) — jagorar hakar kudaden dijital mai mai da hankali kan sirri (a gida, mai masaukin baƙi, haya, da pool marasa buƙatar asusu)
