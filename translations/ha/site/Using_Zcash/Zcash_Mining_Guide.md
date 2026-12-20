<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zcash Jagorar Hakar Kudaden Dijital: Haɗa da Pool ɗin Hakar Kudaden Dijital da Kayan Aikinka

Sanya Equihash ASIC (ko GPU na sha'awa) ɗinku ya haɗu da pool, ku raba aikin tare da sauran masu hakar kudaden dijital, sannan ku sami ZEC kuɗaɗen lada a kai a kai maimakon jiran shekaru kafin a sami tubalin bayanai na solo.

> **Ƙarin karatu**  
> Don ƙarin jagorar aiki mai mai da hankali kan sirri game da hakar kudaden dijital a gida (ciki har da wutar 240 V da sake amfani da zafi), pool marasa buƙatar asusu ko KYC, ladan da aka aika cikin sirri, hakar kudaden dijital da aka karɓi a hannun wani, da hayar ƙarfin hash, duba [minezec.org](https://minezec.org/). Wannan wata madogara ce ta al'umma mai zaman kanta.

## A taƙaice

* Zcash na amfani da [Equihash](/zcash-tech/equihash) proof of work (hujjar aiki). ASIC ne suka mamaye hanyar sadarwar, saboda haka GPU galibi na masu sha'awa ne da gwaji.
* Hakar kudaden dijital ta solo ba kasafai take samo tubalin bayanai ga ƙananan na'urori ba. Pool yana haɗa ƙarfin hash kuma yana biyan ku kaso daga kowane tubalin bayanai da ya samo.
* Kuna buƙatar abubuwa uku: adireshin wallet Zcash don karɓar kuɗaɗen lada, kayan aikin hakar kudaden dijital, da manhajar hakar kudaden dijital (ko shafin takaitaccen bayanai da aka gina a cikin ASIC).
* Ku fi son adireshoshin haɗaɗɗu (`u1…`) don karɓar kuɗaɗen lada cikin sirri inda pool ke goyon bayansu. Ku mayar da kuɗaɗen da aka aika zuwa adireshin bayyane ga jama'a cikin sirri da wuri.
* Pool sun bambanta ta fuskar kudin sarrafa mu'amalar (yawanci 0–3%), hanyar biyan kuɗi (PPLNS, PPS+, TIDES, da sauransu), mafi ƙarancin kuɗin biya, tallafin biyan kuɗi cikin sirri, da wurin sabar.
* Ku fara bincika ribar da za a samu: farashin wutar lantarki, kuɗin kayan aiki, da farashin ZEC ne ke ƙayyade ko hakar kudaden dijital za ta biya ko a'a.
* Hanyar ci-gaba: ku sarrafa node Zebra naku, sannan ku yi hakar kudaden dijital ta RPC ɗinsa na `getblocktemplate`.

## Bayani na Asali

Hakar kudaden dijital ita ce hanyar ƙirƙirar sabbin tubalan bayanai na Zcash. Masu hakar kudaden dijital suna fafatawa wajen warware wani ƙalubalen Equihash; mafita ta farko da ta inganta tana ƙara tubalin bayanai na gaba kuma tana samun ladan tubalin bayanan. Yawan ƙarfin hash da kuke bayarwa, haka damar cin nasara ke ƙaruwa, amma idan aka kwatanta da hanyar sadarwar yau, na'urar hakar kudaden dijital ta gida guda kusan ba za ta taɓa cin nasara ita kaɗai ba.

Pool na hakar kudaden dijital yana magance wannan. Pool ɗin yana ba kowane mai hakar kudaden dijital ƙananan ɓangarorin aiki da ake kira shares. Kowane share da aka karɓa yana tabbatar da cewa kun bayar da ƙarfin hash. Idan wani a cikin pool ya samo tubalin bayanai, ana raba ladan bisa ga shares, kuma ana biyan ku kai tsaye da zarar ma'auninku ya haura mafi ƙarancin adadin pool ɗin.

Saitin ya ƙunshi sassa biyar, waɗanda aka yi bayani a mataki-mataki a ƙasa:

1. Adireshin wallet don karɓar kuɗaɗen lada.
2. Kayan aiki: galibi Equihash ASIC (GPU don sha'awa ko gwaji kawai).
3. Pool (akwai zaɓuɓɓukan da ke buƙatar asusu da waɗanda ba sa buƙata).
4. Manhajar hakar kudaden dijital da aka saita zuwa sabar stratum ta pool, tare da `YOUR_ADDRESS.WORKER_NAME` a matsayin sunan mai amfani.
5. Sa ido: shares da aka karɓa, ƙarfin hash, zafin na'ura, da ma'aunin kuɗin da ba a biya ba.

## Gabatarwa

Zcash (ZEC) kuɗin dijital ne mai mai da hankali kan sirrin kudi, wanda ke amfani da tsarin Equihash na proof-of-work wajen hakar kudaden dijital. Hakar kudaden dijital ta Zcash na nufin amfani da ƙarfin kwamfuta don warware matsalolin lissafi masu sarkakiya, tabbatar da mu'amalar kudi, da kare hanyar sadarwa a madadin samun ladan ZEC. Saboda wahalar hanyar sadarwar tana da yawa, ba a ba da shawarar hakar kudaden dijital ta solo ga yawancin masu amfani ba. Haɗuwa da pool na hakar kudaden dijital ita ce hanya mafi kyau ta samun lada a kai a kai ta hanyar haɗa ƙarfin hash ɗinku da na wasu.

Wannan jagorar ta mayar da hankali kan hakar kudaden dijital ta Zcash da kayan aikin kanku. ASIC sun fi GPU inganci sosai. Ku bincika ribar da za a samu ta amfani da wani kayan aiki kamar [WhatToMine](https://whattomine.com/) ko kalkaleta na [minezec.org](https://minezec.org/calculator/), domin kuɗin wutar lantarki, farashin kayan aiki, da farashin ZEC duk suna sauya sakamakon. Hakar kudaden dijital ba za ta yi riba ga kowa ba; ku bincika dokokin yankinku da farashin makamashi.

### Lokacin tubalin bayanai da lada

NU7 ta kunna ZIP 218, wanda ya rage lokacin da ake nufi a samu tubalin bayanai daga daƙiƙa 75 zuwa daƙiƙa 25 (tubalan bayanai 3,456 a rana), kuma ya sa tallafin tubalin bayanai ya zama 0.52083333 ZEC. Daga kowane tallafi, 80% na zuwa ga mai hakar kudaden dijital (~0.4167 ZEC), 12% ga asusun da masu riƙe da kuɗi ke sarrafawa, sannan 8% ga Zcash Community Grants. Yawan kuɗin da ake samarwa a rana ya kasance kusan yadda yake kafin NU7 saboda yanzu tubalan bayanai suna zuwa sau uku fiye da da. Tsawon zangon rage ladan toshe da rabi shi ne tubalan bayanai 5,040,000. Duba [Zcash Manufar Kuɗi](/zcash-tech/zcash-monetary-policy) domin cikakken jadawali.

Ga mai hakar kudaden dijital wannan yana nufin tubalan bayanai da shares na pool suna zuwa akai-akai, amma kowanne yana da ƙaramin lada. Ana ci gaba da ƙayyade rabon ladan yau da kullum da kuke sa ran samu bisa ga ƙarfin hash ɗinku idan aka kwatanta da na dukan hanyar sadarwa.

## Abubuwan da ake buƙata

### Kayan aiki

**Hakar Kudaden Dijital da ASIC (an ba da shawarar):**

- ASIC masu jituwa da Equihash, kamar Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) ko na'urorin jerin Z15 da suka gabata.
- ASIC masu girman cikakke na Equihash na yanzu galibi suna buƙatar keɓaɓɓiyar layin wutar 200–240 V (kamar ta mashin busar da tufafi). Ku shirya don amfani da wutar lantarki ba tare da yankewa ba da kuma ingantaccen girkin lantarki.
- Waɗannan na'urori suna da ƙara sosai (~75 dB) kuma suna fitar da zafi mai yawa. Sun dace da wurare na musamman kamar gareji, wurin aiki, ko waje. Ana iya sake amfani da zafin wajen dumama ɗaki a watannin sanyi.
- Ku saya daga amintattun masu sayarwa. Ana ƙera ƙananan na'urorin gida masu ƙarancin amfani da wuta; ku tabbatar da ƙayyadaddun bayanansu kafin saya.

**Hakar Kudaden Dijital da GPU (sha'awa / gwaji kawai):**

- GPU na NVIDIA ko AMD masu aƙalla 4 GB na VRAM (misali RTX 3060 ko makamancinsa).
- Ba su da inganci sosai idan aka kwatanta da ASIC. Na'urorin da ke da GPU da yawa na iya samun ƙaramin ƙarfin hash, amma ba sa iya yin gasa wajen samun riba.
- Ana buƙatar motherboard mai dacewa, PSU mai isasshen ƙarfi, da sanyaya mai kyau.

**Gabaɗaya:** Intanet mai ɗorewa da kwamfuta don saitawa da sa ido. ASIC ne suka mamaye hanyar sadarwar.

### Manhaja

- **Tsarin Aiki:** Windows 10/11 ko Linux (an ba da shawarar Ubuntu saboda kwanciyar hankali).
- **Manhajar Hakar Kudaden Dijital:**
  - Ga ASIC: Ku yi amfani da firmware/shafin takaitaccen bayanai na masana'anta da aka gina a ciki (misali, shafin yanar gizon Bitmain).
  - Ga GPU: lolMiner (yana goyon bayan AMD/NVIDIA), GMiner, ko miniZ (wanda aka keɓe ga NVIDIA). Ku sauke daga rumbunan GitHub na hukuma (misali github.com/Lolliedieb/lolMiner-releases).
- **Wallet:** Wallet na Zcash don karɓar kuɗaɗen lada. Waɗanda aka ba da shawarar:
  - Mai kariya ta sirri / haɗaɗɗe: ZODL Wallet, Zingo (wayar hannu/kwamfutar tebur), Zkool (wayar hannu/kwamfutar tebur).
  - Ku fi son adireshin haɗaɗɗe (`u1…`) don karɓar kuɗaɗen lada cikin sirri inda pool ke goyon bayansa.
  - Adireshoshin bayyane ga jama'a (`t1…`) sun fi sauƙi amma suna da ƙarancin sirri — ku mayar da kuɗaɗen cikin sirri da wuri.
  - Ku sauke daga [wallets](/using-zcash/wallets). Ku adana jumlolin dawowa da wallet ɗinku a wuri mai tsaro.

### Sauran

- **Wutar Lantarki:** Ku ƙididdige kuɗaɗen sosai. Z15 Pro na amfani da ~2.8 kW ba tare da yankewa ba.
- **Kariyar ƙwayoyin kwamfuta:** Ku kashe ta yayin saitawa domin tana iya ɗaukar manhajojin hakar kudaden dijital a matsayin barazana.
- **Bayanan sirri:** Sabbin kuɗaɗen da aka haƙa ba su da tarihin saye a blockchain. Amma bayanan da ba a kan blockchain ba (rikodin sayen kayan aiki, kuɗin wuta, adireshin IP zuwa pool) na iya kasancewa. Ku fi son pool marasa buƙatar asusu da biyan kuɗi cikin sirri inda ya dace.

## Jagorar Mataki-mataki don Haɗuwa da Pool na Hakar Kudaden Dijital

### Mataki na 1: Saita Wallet ɗinku na Zcash

1. Ku sauke kuma ku girka wallet daga shafin yanar gizon Zcash na hukuma [wallets](/using-zcash/wallets).
2. Ku ƙirƙiri sabon wallet kuma ku adana jumlolin dawowa da wallet ɗinku a wuri mai tsaro.
3. Ku samar da adireshin karɓa. Ku fi son adireshin haɗaɗɗe (`u1…`) don biyan kuɗi cikin sirri idan pool na goyon bayansa. Ku rubuta adireshin.
4. Idan kuna amfani da adireshin bayyane ga jama'a (`t1…`), ku yi amfani da shi don hakar kudaden dijital kawai, sannan ku mayar da kuɗaɗen cikin sirri da wuri.

### Mataki na 2: Shirya Kayan Aikinku

**Ga ASIC:**

1. Ku haɗa ASIC da layin wutar 200–240 V da Ethernet masu dacewa.
2. Ku nemo adireshin IP ɗinsa ta amfani da na'urar binciken hanyar sadarwa ko kayan aikin masana'anta.
3. Ku shiga shafin takaitaccen bayanai na yanar gizo (sunan mai amfani da kalmar sirri na asali galibi root/root ne — ku canza su).

**Ga GPU (sha'awa kawai):**

1. Ku girka GPU a cikin PC ɗinku kuma ku sabunta direbobi (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ku ƙara saurin aiki idan kuna da ƙwarewa (ku yi amfani da MSI Afterburner don daidaita kwanciyar hankali; ku nufi +100-200 na saurin core clock, -500 na memory domin inganci).

> **Gargaɗi:** Ku tabbatar da samun isasshen iska. Hakar kudaden dijital na haifar da zafi mai yawa. Ku fara da kaɗan don gwadawa.

### Mataki na 3: Zaɓi Pool na Hakar Kudaden Dijital ku Haɗu da Shi

Pool na hakar kudaden dijital suna rarraba aiki da lada bisa ga ƙarfin hash ɗin da kuka bayar. Ku zaɓi bisa ga kudin sarrafa mu'amalar (yawanci 0–3%), hanyar biyan kuɗi, mafi ƙarancin kuɗin biya, tallafin adireshin Mai kariya ta sirri/haɗaɗɗe, wurin sabar (ƙarancin jinkirin sadarwa), amincinsa, da ko ana buƙatar asusu ko KYC.

**Pool da al'umma ke amfani da su.** Kuɗaɗen sarrafa mu'amalar, mafi ƙarancin kuɗin biya, da ƙa'idoji suna canzawa — ku tabbatar da su a shafin kowane pool:

- **2Miners** (zec.2miners.com): ~1% na kudin sarrafa mu'amalar, PPLNS (akwai zaɓin solo), ba a buƙatar yin rajista.
- **F2Pool** (zec.f2pool.com): Salon PPS+, yana goyon bayan kuɗaɗe da yawa.
- **ViaBTC** (zec.viabtc.com): Zaɓuɓɓukan PPS+/PPLNS, sabar a faɗin duniya.
- **AntPool** (zec.antpool.com): Mai alaƙa da Bitmain, ya dace da ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Pool na hakar kudaden dijital na ƙwararru na Zcash ta Foundry Digital. Yana amfani da tsarin biyan kuɗi na PPLNS, yana ba da damar sa ido kan lada a bayyane da tallafin matakin kamfani. Ya fi dacewa da cibiyoyi da masu hakar kudaden dijital masu amfani da ASIC a babban sikeli; ana buƙatar tantance asusu.
- **Luxor**: Pool da aka daɗe ana amfani da shi, mai zaɓuɓɓukan FPPS.
- **Sovright** (mining.sovright.com): Pool na Zcash da aka gina bisa Stratum V2, wanda ke gudana a matsayin testnet na jama'a. Ba a fara biyan kuɗaɗen ZEC na gaske ba, saboda haka ku ɗauke shi a matsayin hanyar gwada saitinku, ba hanyar samun kuɗi ba. Duba sashe na musamman a ƙasa don cikakkun bayanai.
- Wasu: Kryptex Pool, Sluicey, da ƙananan zaɓuɓɓukan da ba sa buƙatar asusu.

Don kundin adireshi mai mai da hankali kan sirri, wanda ya fara jera pool marasa buƙatar asusu ko KYC (ciki har da zaɓuɓɓukan da ke da coinbase mai kariya ta sirri ko biyan kuɗin `u1`), duba [minezec.org/pools](https://minezec.org/pools/). Ku fi son ƙananan pool idan ya dace don tallafa wa rarraba iko. Koyaushe ku tabbatar da stratum endpoint, kuɗin sarrafa mu'amalar, da ƙa'idojin biyan kuɗi na yanzu a shafin pool ɗin kansa.

1. Ku ziyarci shafin yanar gizon pool (ko ku rubuta adireshin stratum ga pool marasa buƙatar asusu).
2. Ku ƙirƙiri asusu idan ana buƙata, ko kuma ku yi amfani da adireshin wallet ɗinku kawai.
3. Ku ƙara adireshin wallet Zcash ɗinku don karɓar kuɗaɗen lada.
4. Ku rubuta sabar stratum ta pool da port na yankinku.

### Mataki na 4: Girkawa da Saita Manhajar Hakar Kudaden Dijital

**Ga ASIC (misali: Bitmain Antminer):**

1. Ku shiga shafin takaitaccen bayanai na yanar gizo.
2. Ku je zuwa Miner Configuration.
3. Ku ƙara bayanan pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (ko endpoint ɗin da pool ya ba da shawara)
   - Sunan mai amfani: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Kalmar sirri: `x` (ko kamar yadda pool ya ƙayyade)
4. Ku adana sannan ku sake kunna na'urar hakar kudaden dijital.

**Ga GPU (misali: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Ku maye gurbin `YOUR_WALLET_ADDRESS` da adireshin ZEC ɗinku kuma ku saita sunan worker. Ku yi amfani da sabar yankinku idan akwai (misali, `eu.zec.2miners.com:1010`).

**Ga wata manhaja (misali, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Gwaji:** Ku bar ta tana aiki na minti 10–15; ku duba na'urar tasha don ganin shares da aka karɓa da ƙarfin hash.

### Mataki na 5: Fara Hakar Kudaden Dijital da Sa Ido

1. Ku buɗe manhajar hakar kudaden dijital: za ta haɗu da pool kuma ta fara aika shares.
2. Ku sa ido ta waɗannan hanyoyi:
   - Shafin takaitaccen bayanai na pool (ku bincika ta adireshin wallet ga pool marasa buƙatar asusu): ƙarfin hash, ma'aunin kuɗin da ba a biya ba, da ƙididdiga.
   - Na'urar tasha ta manhaja ko shafin takaitaccen bayanai na ASIC: kurakurai, zafin na'ura (ku kiyaye shi cikin iyakar da masana'anta ta ƙayyade).
   - Kayan aikin software: Ku yi amfani da HiveOS ko tsarin aiki na SimpleMining don sarrafa na'urorin hakar kudaden dijital daga nesa.
3. Biyan kuɗi: Yawancin pool suna biya kai tsaye idan kun kai mafi ƙarancin adadi (misali, 0.05 ZEC). Ku duba ƙa'idojin pool.

### Sa Ido kan Pool na Foundry Zcash

Ga masu amfani da Pool na Foundry Zcash:

- Ku sa ido kan aikin na'urar hakar kudaden dijital ta shafin takaitaccen bayanai na pool na Foundry.
- Ku duba:
  - Workers masu aiki
  - Ƙarfin hash da aka bayar
  - Shares da aka karɓa
  - Ƙididdigar lada
  - Matsayin biyan kuɗi

Saboda Foundry na amfani da tsarin lada na PPLNS, ladan hakar kudaden dijital ya danganta da shares ɗin da aka bayar a tsawon lokacin lissafin ladar pool, ba ƙarfin hash na lokacin kawai ba.

Ayyukan sa ido da aka ba da shawara:

- Ku kwatanta ƙarfin hash da shafin takaitaccen bayanai na ASIC ya nuna da ƙarfin hash da Foundry ya bayar.
- Ku binciki shares da aka ƙi, shares da suka makara, ko rashin daidaituwar haɗi.
- Ku tabbatar da kwanciyar haɗin hanyar sadarwa domin katsewar aiki tana rage shares da aka aika da ladan da za a iya samu.

## Sauran Hanyoyin Samun Ƙarfin Hash

- **Hakar kudaden dijital da aka karɓi a hannun wani:** Na'urar taku ce; wani kamfani ne ke kula da wuta, sanyaya, da yawanci gyara. Har yanzu ku ne kuke zaɓar pool da adireshin karɓar kuɗi. Duba [hakar kudaden dijital da aka karɓi a hannun wani a minezec.org](https://minezec.org/hosting/).
- **Hayar ƙarfin hash:** Ku yi hayar ƙarfin hash na Equihash a kasuwa sannan ku saita shi zuwa pool. Ba kwa buƙatar wurin ajiye kayan aiki, amma kuɗin na iya wuce abin da za ku samu kuma farashi yana canzawa. Duba [hayar ƙarfin hash a minezec.org](https://minezec.org/rental/).

## Sovright: Pool na Testnet da Hanyar Isar da Tubalan Bayani

Sovright (sovright.com) yana sarrafa pool na hakar kudaden dijital na Stratum V2 da kuma wata hanyar sadarwa ta daban don isar da tubalan bayanai. Ayyukansu sun bambanta, saboda haka an yi bayani a kansu daban-daban a ƙasa.

### Pool na Hakar Kudaden Dijital (mining.sovright.com)

Pool na Sovright yana gudana a kan testnet na jama'a na Zcash (NU6, Stratum V2), ba mainnet ba. Testnet ba ya biyan kuɗaɗen ZEC na gaske. Ku yi amfani da shi don gwada saitin na'urar hakar kudaden dijital, ba don samun kuɗi ba.

- Ba a buƙatar asusu don farawa. Ku saita na'urar hakar kudaden dijital ta CPU ko ASIC Equihash zuwa pool ɗin, kuma shares ɗinku za su bayyana a shafin takaitaccen bayanai na kai tsaye.
- Sovright yana kuma wallafa proxy na Stratum V2 mai buɗaɗɗen tushe ga masu hakar kudaden dijital da suke son zaɓar nasu samfuran tubalin bayanai maimakon karɓar ayyukan pool kawai:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Ku saita na'urar hakar kudaden dijital zuwa proxy ɗin maimakon kai tsaye zuwa pool:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  tare da sunan worker kamar `yourname.rig1`.

- Shafin bayyana gaskiya na Sovright ya bayyana manufar …include all… ga mu'amalolin kudin da ke da kariya ta sirri, sabanin wasu pool da ke tace su. Ana sa hannu kan kowanne tubalin bayanai ta hanyar tabbatarwa domin a iya bincika manufar ba tare da dogaro da wani ba.
- Ku ƙirƙiri asusu a mining.sovright.com (Google ko shiga ta imel) don sa ido kan workers ɗinku maimakon bayanan gwaji na shafin takaitaccen bayanai.

### Hanyar Isar da Tubalan Bayani (relay.sovright.com)

Sovright yana kuma sarrafa wata hanyar sadarwa ta jama'a don isar da tubalan bayanai a mainnet na Zcash. Idan pool ya samo tubalin bayanai, saurin isar da tubalin ga sauran hanyar sadarwa yana ƙayyade sau nawa za a yi watsi da shi; hakan na nufin ya sha kashi a tseren isarwa kuma an rasa ladan sa. Hanyar isarwa tana tura tubalan bayanai ta yankuna huɗu ta amfani da isar da tubalan bayanai a takaice tare da gyaran kurakurai yayin turawa.

Shafin takaitaccen bayanai na jama'a yana nuna tasirin hakan kai tsaye: sabbin tubalan bayanai suna isa yankunan da ke haɗe da hanyar isarwa cikin ƙasa da rabin lokacin da yada saƙo tsakanin takwarori kai tsaye ke ɗauka, kuma shafin yana bibiyar yawan tubalan bayanai da aka yi watsi da su a hanyar sadarwar kai tsaye.

Wannan muhimmin tsarin aiki ne ga masu sarrafa pool, ba ga masu hakar kudaden dijital ɗaiɗaiku ba. Ma'ajiyar mining-infra mai buɗaɗɗen tushe ta Sovright tana bayyana ƙofar isar da submitblock don tura tubalan bayanai da aka samo cikin sauri zuwa mesh fiye da P2P na asali. Don haɗawa, ku tuntuɓi Sovright kai tsaye (support@sovright.com) don samun adireshoshin relay peer da maɓallin tantancewa.

## Hakar kudaden dijital da amfani da Zebra node na kanku

Duk abin da ke sama yana sa Mai hakar ma'adinan crypto ɗinku ya yi aiki da pool na wani. Wata hanya ita ce ku tafiyar da node da kanku, sannan ku sa software ɗin hakar kudaden dijital ya nemi aiki daga gare shi. Tun da zcashd ya tsaya a ranar 18 ga Yuli, 2026, wannan na nufin [Zebra](/zcash-tech/zebra-full-node), node ɗin da wannan sashe ya ƙunsa.

Aikin Zebra ƙarami ne kuma takamaimai: yana gina samfuran tubalin bayanai kuma yana karɓar tubalan bayanai da aka warware ta hanyar mu'amalar RPC. Software ɗin hakar kudaden dijital ne ke yin lissafin hash, yayin da software na pool ke raba lada tsakanin masu hakar ma'adinan crypto da dama. Ko hakar kudaden dijital kai kaɗai zai taɓa gano tubalin bayanai ya danganta da kaso na hash rate ɗin network ɗin da kuke da shi, kuma wannan sashe ba ya ƙoƙarin ƙiyasta hakan. Shi ya sa gabatarwar wannan shafi ba ta ba da shawarar hakar kudaden dijital kai kaɗai ga yawancin masu amfani ba.

Matakan sun bi shafuka biyu na Littafin Zebra: [Mining Zcash tare da Zebra](https://zebra.zfnd.org/user/mining.html) da [Mining da Zebra a cikin Docker](https://zebra.zfnd.org/user/mining-docker.html), yadda suke a ranar 8 ga Oktoba, 2026. Sunayen maɓallai da saitunan tsoho suna canzawa daga sigar zuwa wata, don haka ku duba Littafin kafin ku dogara da ɗaya.

### Saita adireshin da ke karɓar ladan

Ƙirƙiri fayil ɗin daidaitawa tare da saitunan tsoho, sannan ku gyara shi:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Ana buƙatar adireshin Mai hakar ma'adinan crypto ([Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra yana karɓar adireshin P2PKH ko P2SH na bayyane ga jama'a, adireshin Sapling, ko Unified Address. Ga Unified Address mai karɓa fiye da ɗaya, Littafin ya ce Zebra yana biyan mai karɓa guda, “yana fifita Orchard, sannan Sapling, sannan na bayyane ga jama'a”.

Akwai maɓallai biyu na zaɓi da za a saka a sashen `[mining]` ɗin nan:

| Maɓalli | Abin da yake yi | Iyaka |
|---|---|---|
| `extra_coinbase_data` | Yana ƙara alamar jama'a, kamar sunan pool, ga shigar coinbase ta kowane tubalin bayanai da kuke haƙowa, bayan alamar Zebra ta kansa ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | Baiti 86. Idan ya wuce haka, “Zebra ya ƙi farawa” |
| `miner_memo` | Yana haɗa sakon sirri na kariya ta sirri da fitowar ladan. Ba kamar `extra_coinbase_data` ba, ba na jama'a ba ne: wanda ke da viewing key don adireshin karɓar kuɗin ne kaɗai zai iya karanta shi ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | Baiti 512. Yana aiki ne kawai idan ladan ya tafi ga mai karɓa mai kariya ta sirri. Idan adireshin na bayyane ga jama'a ne, “ba ya yin tasiri a fili” |

### Buɗe tashar RPC

Software ɗin hakar kudaden dijital yana magana da Zebra ta JSON-RPC, wanda yake a kashe har sai kun ba shi adireshin da zai saurara a kai ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ita ce daidaitacciyar tashar RPC a Mainnet. `127.0.0.1` yana sa tashar ta kasance a buɗe ga na'urar da take ciki kaɗai.

Tun daga Zebra 2.0.0, cookie yana kare tashar RPC, ta wata hanya mai kama da wadda zcashd ya yi amfani da ita. Zebra yana rubuta cookie ɗin lokacin da wurin ƙarshe na RPC ya fara aiki, sannan ya goge shi idan aka kashe shi. Ta tsoho, fayil ɗin yana cikin kundin cache na Zebra, misali `/home/user/.cache/zebra/.cookie` a kan Linux, kuma yana ɗauke da layi ɗaya:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` yana matsar da fayil ɗin. `rpc.enable_cookie_auth = false` yana kashe tantancewar, tare da ita kuma yana cire tabbaci guda ɗaya tilo da tashar RPC take da shi: duk wanda zai iya isa tashar zai iya kiran ta.

### Fara Zebra kuma bar shi ya daidaita bayanai

```bash
zebrad
```

Zebra yana karanta fayil ɗin daidaitawa daga wurin tsoho. Ku ba shi `-c /path/to/zebrad.toml` don amfani da wani fayil dabam. Ku jira har sai an kammala daidaita bayanai. Log ɗin zai nuna `sync_percent=100.000%` idan an kammala ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) ya ƙunshi bayanai kan kayan aiki da sararin faifai.

### Gwada shi da getblocktemplate

`getblocktemplate` ita ce kiran da software ɗin hakar kudaden dijital ke yi don samun aiki, don haka ita ce gwaji mafi sauri ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Ku saka abin da ke cikin fayil ɗin cookie ɗinku a madadin `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Tsari mai aiki yana dawo da wani abu na `result` mai ɗauke da filayen da Mai hakar ma'adinan crypto yake buƙata, ciki har da `previousblockhash`, `coinbasetxn`, `target` da `height`. Idan kun saita `extra_coinbase_data`, Littafin ya bayyana yadda za ku nemo alamar ku a cikin `coinbasetxn.data`.

### Mayar da software ɗin hakar kudaden dijital ɗinku gare shi

Ku ba software ɗin hakar kudaden dijital ko na pool wurin ƙarshe na RPC, `127.0.0.1:8232`, da sunan mai amfani da kalmar sirrin da ke cikin cookie ɗin. Littafin ya ce Zebra “yana tallafa wa hanyoyin RPC da ake buƙata don tafiyar da yawancin software na pool” ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Ga bayanai biyu daga Littafin kafin ku zaɓi software:

- **s-nomp na gwaji ne kawai.** Littafin ya kira saitin s-nomp ɗinsa “na gwaji”, ya kuma ce s-nomp “bai dace da NU5 ba, don haka an kashe wasu ayyukan hakar kudaden dijital”. [Jagorar Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ɗinsa ta ƙara da cewa s-nomp “ba a sabunta shi a hukumance don NU5 ko sabunta dokokin network na baya ba”, kuma tana nuna masu hakar kudaden dijital na samarwa zuwa software na pool da ke tallafa wa sabuntawar yanzu.
- **Zebra yana zuwa da cikakken tsarin da aka riga aka shirya.** Ma'ajiyar Zebra tana da saitin Compose na Docker a cikin [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) wanda ke fara Zebra tare da pool na hakar kudaden dijital kuma, idan kun nema, Mai hakar ma'adinan crypto na CPU. Pool ɗin da ke cikinsa s-nomp ne, kuma yana farawa a Testnet sai kun canza saitin, don haka ku ɗauke shi a matsayin hanyar koyon yadda sassan ke aiki.

### Hanyar Docker

Gajeriyar hanyar Littafin ita ce hoton `zfnd/zebra` Docker, inda ake ba da adireshin da tashar RPC a matsayin masu canjin muhalli ([Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Umarnin da ke ƙasa shi ne na Littafin da aka yi masa sauyi guda: yana wallafa tashar RPC a adireshin loopback na na'urar mai masauki kaɗai, don haka wasu na'urori ba za su iya isa gare ta ba.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Wannan yana fara node na Mainnet, yana wallafa tashar P2P (8233) a na'urar Docker mai masauki, kuma yana sa tashar RPC (8232) ta kasance ga na'urar mai masaukin kanta kaɗai. Ku nuna cookie da:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Ku bar `0.0.0.0` a cikin `ZEBRA_RPC__LISTEN_ADDR`.** Wannan shi ne adireshin da Zebra ke saurara a kai a cikin container. Docker yana tura tashar da aka wallafa zuwa mahaɗin network na container ɗin, don haka Zebra da ke saurara a kan `127.0.0.1` a cikin container ba zai karɓi haɗin ba, ko daga na'urar mai masaukin ma. `127.0.0.1:` da ke gaban `-p` ne ke hana tashar kasancewa a buɗe ga network.
- **Umarnin Littafin** yana wallafa tashar RPC da `-p 8232:8232`, wanda ke buɗe ta a kowane mahaɗin network na na'urar mai masauki.
- **Don yin atisaye a Testnet**, ku ƙara `-e ZEBRA_NETWORK__NETWORK="Testnet"`, ku saita `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, ku wallafa `-p 18233:18233` da `-p 127.0.0.1:18232:18232`, sannan ku ba da adireshin Testnet. Adireshin Mainnet zai hana Zebra farawa a Testnet, haka nan akasin haka.

Biyan masu hakar kudaden dijital da kula da wallet sun fita daga cikin wannan sashe. Game da ɓangaren wallet, ku duba [Zallet](/zcash-tech/zallet).

## Nasihu da Kyawawan Ayyuka

- **Riba:** Ku yi amfani da kalkaleta (WhatToMine, [minezec.org calculator](https://minezec.org/calculator/)). Lambobi suna canzawa bisa farashin ZEC, hash rate na network, da farashin wutar lantarki. Z15 Pro ita ce na'urar da ake amfani da ita a yanzu wajen ƙiyasta.
- **Sirrin kudi:** Ku fi son adireshoshin unified (`u1…`) da pool marasa buƙatar asusu. Ku mayar da kuɗaɗen da aka biya zuwa adireshin bayyane ga jama'a zuwa kariya ta sirri nan da nan. Ku guji sake amfani da adireshi.
- **Tsaro:** Ku yi amfani da kalmomin sirri masu ƙarfi; ku kunna 2FA a pool da wallet. Kada ku taɓa raba private keys. Ku canza bayanan shiga na ASIC na tsoho.
- **Warware matsaloli:** Idan babu shares, ku duba firewall, riga-kafin cutar kwamfuta, ko kuskuren daidaitawa. Ku shiga dandalin tattaunawa kamar [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ko Reddit r/zec.
- **Sa ido:** Ku kwatanta hash rate da dashboard na ASIC ya nuna da wanda pool ya bayar. Ku binciki shares da aka ƙi ko suka tsufa. Ku tabbatar da haɗin network mai ɗorewa.
- **Muhalli:** Hakar kudaden dijital na cin makamashi; ku yi amfani da makamashi mai sabuntawa idan zai yiwu. Sake amfani da zafi na iya rage wasu kuɗaɗe a wuraren da ke da sanyi.
- **Sabuntawa:** Zcash yana ci gaba da sauyawa. Ku duba majiyoyin hukuma don sanin sauye-sauyen network.

## Shafuka Masu Alaƙa

- [Zcash Mining Pools](/using-zcash/zcash-mining-pools) — jerin pool da kwatantawa
- [Zcash Monetary Policy](/zcash-tech/zcash-monetary-policy) — ladan tubalin bayanai da fitar da kuɗi
- [Wallets](/using-zcash/wallets) — zaɓar wallet don karɓar kuɗin da aka biya
- [Zebra Full Node](/zcash-tech/zebra-full-node) — tafiyar da node na kanku
- [minezec.org](https://minezec.org/) — jagorar hakar kudaden dijital mai kare sirrin kudi (na gida, mai masauki, haya, pool marasa buƙatar asusu)
