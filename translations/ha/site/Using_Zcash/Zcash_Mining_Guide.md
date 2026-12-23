<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Jagorar Hakar Kudaden Dijital: Haɗa Kanku da Pool ɗin Hakar Kudaden Dijital da Kayan Aikinku

Ku haɗa Equihash ASIC (ko GPU na sha'awa) da pool, ku raba aikin da sauran masu hakar ma'adinan crypto, sannan ku riƙa samun kuɗaɗen ZEC akai-akai maimakon jiran shekaru kafin ku sami tubalin bayanai a matsayin mai hakar kuɗi kai kaɗai.

> **Ƙarin karatu**  
> Don ƙarin jagorar sirrin kudi kan hakar kuɗi a gida (har da wutar lantarki ta 240 V da sake amfani da zafi), pools marasa asusu ko KYC, kuɗaɗen da aka aika zuwa wallet mai kariya ta sirri, hakar kuɗi a wurin wani, da hayar ƙimar hash, duba [minezec.org](https://minezec.org/). Wannan albarkatun al'umma ce mai zaman kanta.

## A taƙaice

* Zcash na amfani da [Equihash](/zcash-tech/equihash) tsarin proof of work. ASICs ne suka fi rinjayar network, don haka GPUs galibi na masu sha'awa ne da masu gwaji.
* Hakar kuɗi kai kaɗai ba kasafai take samar da tubalin bayanai ga ƙananan na'urori ba. Pool yana haɗa ƙimar hash, sannan ya biya ku kaso daga kowane tubalin bayanai da ya samar.
* Kuna buƙatar abubuwa 3: adireshin Zcash wallet don karɓar kuɗi, kayan aikin hakar kuɗi, da manhajar hakar kuɗi (ko shafin takaitaccen bayanai da ke cikin ASIC).
* Ku fi son adireshoshin unified (`u1…`) don karɓar kuɗi cikin kariya ta sirri idan pool yana goyon bayansu. Ku mayar da kuɗin da aka karɓa zuwa adireshoshin bayyane ga jama'a cikin kariya ta sirri da wuri.
* Pools sun bambanta ta fuskar kuɗin hidima (yawanci 0–3%), hanyar biyan kuɗi (PPLNS, PPS+, TIDES, da sauransu), ƙaramin adadin biyan kuɗi, goyon bayan kariya ta sirri, da wurin uwar garken.
* Ku fara duba ribar da za a iya samu: farashin wutar lantarki, kuɗin kayan aiki, da farashin ZEC ne ke ƙayyade ko hakar kuɗi za ta kawo riba.
* Hanyar ci-gaba: ku gudanar da naku Zebra node sannan ku yi hakar kuɗi ta RPC ɗinsa na `getblocktemplate`.

## Bayani Mai Muhimmanci

Hakar kudaden dijital ita ce hanyar samar da sabbin tubalan bayanai na Zcash. Masu hakar kuɗi suna gasar warware wata matsalar Equihash; mafita ta farko ingantacciya ce ke ƙara tubalin bayanai na gaba kuma ta sami ladan tubalin. Yayin da ƙimar hash ɗin da kuka bayar ke ƙaruwa, haka damar cin nasara ke ƙaruwa, amma bisa yanayin network na yau, na'urar hakar kuɗi guda ɗaya a gida kusan ba za ta taɓa cin nasara ita kaɗai ba.

Pool ɗin hakar kuɗi yana magance wannan. Pool ɗin yana ba kowane mai hakar kuɗi ƙananan ayyuka da ake kira shares. Kowane share da aka amince da shi yana tabbatar da cewa kun bayar da ƙimar hash. Idan wani a pool ya sami tubalin bayanai, ana raba ladan bisa yawan shares, sannan a biya ku ta atomatik da zarar ma'auninku ya haura mafi ƙarancin adadin pool ɗin.

Tsarin yana da sassa 5, waɗanda aka yi bayani a ƙasa mataki-mataki:

1. Adireshin wallet don karɓar kuɗaɗen da aka biya.
2. Kayan aiki: musamman Equihash ASIC (GPUs don sha'awa ko gwaji kaɗai).
3. Pool (akwai zaɓuɓɓukan da ke buƙatar asusu da waɗanda ba sa buƙata).
4. Manhajar hakar kuɗi da aka haɗa da uwar garken stratum na pool, tare da `YOUR_ADDRESS.WORKER_NAME` a matsayin sunan mai amfani.
5. Sa ido: shares da aka karɓa, ƙimar hash, zafin na'ura, da ma'aunin kuɗin da ba a biya ba.

## Gabatarwa

Zcash (ZEC) kuɗin dijital ne da ke mai da hankali kan sirrin kudi, wanda ke amfani da tsarin Equihash proof-of-work wajen hakar kuɗi. Hakar Zcash ta ƙunshi amfani da ƙarfin kwamfuta wajen warware hadaddun matsalolin lissafi, tabbatar da mu'amalar kudi, da kare network domin samun ladar ZEC. Saboda tsananin wahalar aikin network, ba a ba da shawarar hakar kuɗi kai kaɗai ga yawancin masu amfani ba. Haɗuwa da pool ɗin hakar kuɗi ita ce hanya mafi dacewa don samun lada akai-akai ta hanyar haɗa ƙimar hash ɗinku da ta wasu.

Wannan jagora ya mayar da hankali kan hakar Zcash ta amfani da kayan aikinku. ASICs sun fi GPUs inganci sosai. Ku duba yiwuwar samun riba da kayan aiki irin su [WhatToMine](https://whattomine.com/) ko kalkuleta na [minezec.org](https://minezec.org/calculator/), domin farashin wutar lantarki, na kayan aiki, da farashin ZEC duk suna sauya sakamakon. Hakar kuɗi ba lallai ta kawo riba ga kowa ba; ku binciki dokokin yankinku da farashin makamashi.

### Lokacin tubalin bayanai da lada

NU7 ta kunna ZIP 218, wanda ya rage lokacin da ake nufi a samar da tubalin bayanai daga daƙiƙa 75 zuwa daƙiƙa 25 (tubalan bayanai 3,456 a rana), kuma ya saita ladan tubalin zuwa 0.52083333 ZEC. Daga cikin kowane tallafin tubali, 80% na zuwa ga mai hakar kuɗi (~0.4167 ZEC), 12% ga asusun da masu riƙe da kuɗin dijital ke iko da shi, sannan 8% ga Zcash Community Grants. Adadin kuɗin da ake samarwa a rana ya kasance kusan yadda yake a da kafin NU7, domin yanzu ana samar da tubalan bayanai sau 3 fiye da da. Tsawon lokacin rage ladan toshe da rabi shi ne tubalan bayanai 5,040,000. Duba [Zcash Manufar Kuɗi](/zcash-tech/zcash-monetary-policy) don cikakken jadawali.

Ga mai hakar kuɗi, wannan yana nufin ana samun tubalan bayanai da shares na pool sau da yawa, tare da ƙaramin lada a kowane lokaci. Kason ladan yau da kullum da kuke sa ran samu har yanzu ya danganta da ƙimar hash ɗinku idan aka kwatanta da ta dukkan network.

## Abubuwan Da Ake Bukata

### Kayan Aiki

**Hakar Kuɗi da ASIC (shawarar da aka fi bayarwa):**

- ASICs masu jituwa da Equihash kamar Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) ko na'urorin jerin Z15 da suka gabata.
- ASICs na Equihash masu cikakken girma na yanzu yawanci suna buƙatar keɓaɓɓiyar na'urar wutar lantarki ta 200–240 V (kamar ta na'urar busar da kaya). Ku tsara yadda za a tafiyar da ita kullum da kuma girka wutar lantarki yadda ya kamata.
- Waɗannan na'urori suna da hayaniya (~75 dB) kuma suna fitar da zafi mai yawa. Sun dace da wuraren da aka keɓe kamar gareji, wurin aiki, ko waje. Ana iya sake amfani da zafin wajen dumama ɗaki a watannin sanyi.
- Ku saya daga amintattun masu sayarwa. Ana ƙera ƙananan na'urorin gida masu ƙarancin amfani da wuta; ku tabbatar da ƙayyadaddun bayanai kafin saya.

**Hakar Kuɗi da GPU (don sha'awa ko gwaji kaɗai):**

- GPUs na NVIDIA ko AMD masu akalla 4 GB na VRAM (misali, RTX 3060 ko makamancinsa).
- Ba su da inganci sosai idan aka kwatanta da ASICs. Na'urorin da ke da GPUs da yawa na iya samun ƙimar hash matsakaiciya, amma ba su da gasa wajen samun riba.
- Yana buƙatar motherboard mai dacewa, PSU mai isasshen ƙarfi, da sanyaya mai kyau.

**Gabaɗaya:** Intanet mai ɗorewa da kwamfuta don saita na'ura da sa ido a kanta. ASICs ne suka fi rinjayar network.

### Manhaja

- **Tsarin Aiki:** Windows 10/11 ko Linux (ana ba da shawarar Ubuntu saboda kwanciyar hankali).
- **Manhajar Hakar Kuɗi:**
  - Ga ASICs: Ku yi amfani da firmware/shafin takaitaccen bayanai da kamfanin ƙera ya saka (misali, mu'amalar yanar gizo ta Bitmain).
  - Ga GPUs: lolMiner (yana goyon bayan AMD/NVIDIA), GMiner, ko miniZ (wanda aka keɓe ga NVIDIA). Ku sauke daga wuraren adana manhaja na hukuma na GitHub (misali, github.com/Lolliedieb/lolMiner-releases).
- **Wallet:** Wallet na Zcash don karɓar kuɗaɗen da aka biya. Waɗanda aka ba da shawarar su ne:
  - Mai kariya ta sirri / unified: ZODL Wallet, Zingo (wayar hannu/kwamfuta), Zkool (wayar hannu/kwamfuta).
  - Ku fi son adireshin unified (`u1…`) don karɓar kuɗi cikin kariya ta sirri idan pool yana goyon bayansa.
  - Adireshoshin bayyane ga jama'a (`t1…`) sun fi sauƙin amfani amma ba sa bayar da sirrin kudi sosai — ku mayar da kuɗin cikin kariya ta sirri da wuri.
  - Ku sauke daga [wallets](/using-zcash/wallets). Ku adana jumlolin dawowa da wallet ɗinku a amintaccen wuri.

### Sauran

- **Wutar Lantarki:** Ku lissafa kuɗin a hankali. Z15 Pro na amfani da ~2.8 kW ba tare da tsayawa ba.
- **Kariyar ƙwayoyin cuta:** Kashe ta yayin saitawa domin tana iya ɗaukar manhajojin hakar kuɗi a matsayin barazana.
- **Bayanan sirrin kudi:** Sabbin kuɗaɗen da aka haƙa ba su da tarihin saye a kan blockchain. Amma bayanan da ba a kan blockchain ba (bayanan sayen kayan aiki, kuɗin wutar lantarki, adireshin IP zuwa pool) na iya kasancewa. Ku fi son pools marasa asusu da karɓar kuɗi cikin kariya ta sirri idan zai yiwu.

## Jagora Mataki-mataki na Haɗuwa da Pool ɗin Hakar Kuɗi

### Mataki na 1: Saita Wallet ɗin Zcash

1. Ku sauke kuma ku girka wallet daga shafin Zcash na hukuma [wallets](/using-zcash/wallets).
2. Ku ƙirƙiri sabon wallet sannan ku adana jumlolin dawowa da wallet ɗinku a amintaccen wuri.
3. Ku samar da adireshin karɓar kuɗi. Ku fi son adireshin unified (`u1…`) don karɓar kuɗi cikin kariya ta sirri idan pool yana goyon bayansa. Ku rubuta shi.
4. Idan kuna amfani da adireshin bayyane ga jama'a (`t1…`), ku yi amfani da shi don hakar kuɗi kaɗai sannan ku mayar da kuɗin cikin kariya ta sirri da wuri.

### Mataki na 2: Shirya Kayan Aikinku

**Ga ASICs:**

1. Ku haɗa ASIC da na'urar wutar lantarki ta 200–240 V da ta dace, tare da Ethernet.
2. Ku nemo adireshin IP ɗinsa ta amfani da na'urar binciken network ko kayan aikin kamfanin ƙera.
3. Ku shiga shafin takaitaccen bayanai na yanar gizo (sunan mai amfani da kalmar sirri na farko sau da yawa su ne root/root — ku sauya su).

**Ga GPUs (don sha'awa kaɗai):**

1. Ku girka GPUs a kwamfutarku sannan ku sabunta direbobi (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ku ƙara saurin GPU idan kun ƙware (ku yi amfani da MSI Afterburner don samun kwanciyar hankali; ku yi niyya ga +100-200 core clock, -500 memory don rage amfani da wuta).

> **Gargaɗi:** Ku tabbatar da samun isasshen iska. Hakar kuɗi na haifar da zafi mai yawa. Ku fara da ƙaramin aiki don gwaji.

### Mataki na 3: Zaɓi Pool ɗin Hakar Kuɗi Kuma Ku Haɗu da Shi

Pools ɗin hakar kuɗi suna rarraba aiki da lada bisa ƙimar hash ɗin da kuka bayar. Ku zaɓa bisa kuɗin hidima (yawanci 0–3%), hanyar biyan kuɗi, mafi ƙarancin adadin biyan kuɗi, goyon bayan kariya ta sirri/unified, wurin uwar garken (don rage jinkiri), amincinsa, da ko ana buƙatar asusu ko KYC.

**Pools da al'umma ke amfani da su.** Kuɗin hidima, mafi ƙarancin kuɗin biya, da ƙa'idoji suna canzawa — ku tabbatar da su a shafin kowane pool:

- **2Miners** (zec.2miners.com): Kuɗin hidima ~1%, PPLNS (akwai zaɓin hakar kuɗi kai kaɗai), ba a buƙatar rajista.
- **F2Pool** (zec.f2pool.com): Yana amfani da tsarin PPS+ mai kama da shi, yana goyon bayan kuɗaɗe da yawa.
- **ViaBTC** (zec.viabtc.com): Zaɓuɓɓukan PPS+/PPLNS, uwar garke a faɗin duniya.
- **AntPool** (zec.antpool.com): Yana da alaƙa da Bitmain, ya dace da ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Pool ne na ƙwararru don hakar Zcash na Foundry Digital. Yana amfani da tsarin biyan kuɗi na PPLNS, yana ba da damar bin diddigin lada a fili da tallafin matakin kamfanoni. Ya fi dacewa da cibiyoyi da manyan masu hakar kuɗi masu amfani da ASIC; ana buƙatar tabbatar da asusu.
- **Luxor**: Pool ne da aka daɗe ana amfani da shi mai zaɓuɓɓukan FPPS.
- **Sovright** (mining.sovright.com): Pool ne na Zcash da aka gina bisa Stratum V2, kuma ana gudanar da shi a matsayin public testnet. Har yanzu ba a samun kuɗin ZEC na gaske, don haka ku ɗauke shi a matsayin hanyar gwada saitinku, ba hanyar samun kuɗi ba. Ku duba sashe na musamman da ke ƙasa don ƙarin bayani.
- Sauran: Kryptex Pool, Sluicey, da ƙananan zaɓuɓɓuka marasa asusu.

Don kundin adireshi mai mayar da hankali kan sirri wanda ya fara jera pools marasa asusu ko KYC (har da waɗanda ke ba da kuɗin coinbase mai kariya ta sirri ko biyan kuɗin `u1`), duba [minezec.org/pools](https://minezec.org/pools/). Ku fi son ƙananan pools idan ya yiwu domin tallafa wa rarraba iko. Koyaushe ku tabbatar da adireshoshin stratum na yanzu, kuɗin hidima, da ƙa'idojin biyan kuɗi a shafin pool ɗin.

1. Ku ziyarci shafin pool (ko ku rubuta adireshin stratum don pools marasa asusu).
2. Ku ƙirƙiri asusu idan ana buƙatar hakan, ko kuma ku yi amfani da adireshin wallet ɗinku kawai.
3. Ku ƙara adireshin wallet ɗin Zcash don karɓar kuɗaɗen da aka biya.
4. Ku rubuta uwar garken stratum na pool da port ɗin yankinku.

### Mataki na 4: Girkawa da Saita Manhajar Hakar Kuɗi

**Ga ASICs (misali: Bitmain Antminer):**

1. Ku shiga shafin takaitaccen bayanai na yanar gizo.
2. Ku je zuwa sashen Miner Configuration.
3. Ku ƙara bayanan pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (ko adireshin da pool ya ba da shawarar)
   - Sunan mai amfani: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Kalmar sirri: `x` (ko yadda pool ya ƙayyade)
4. Ku adana sannan ku sake kunna na'urar hakar kuɗi.

**Ga GPUs (misali: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Ku maye gurbin `YOUR_WALLET_ADDRESS` da adireshin ZEC ɗinku sannan ku saita sunan worker. Ku yi amfani da uwar garken yankinku idan akwai (misali, `eu.zec.2miners.com:1010`).

**Ga sauran manhajoji (misali, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Gwaji:** Ku gudanar da shi na mintuna 10–15; ku duba console don ganin shares da aka karɓa da ƙimar hash.

### Mataki na 5: Fara Hakar Kuɗi da Sa Ido

1. Ku ƙaddamar da manhajar hakar kuɗi: za ta haɗu da pool sannan ta fara aika shares.
2. Ku sa ido ta waɗannan hanyoyi:
   - Shafin takaitaccen bayanai na pool (ku nemo ta adireshin wallet don pools marasa asusu): ƙimar hash, ma'aunin kuɗin da ba a biya ba, da ƙididdiga.
   - Console na manhajar ko shafin takaitaccen bayanai na ASIC: kurakurai, zafin na'ura (ku kiyaye shi cikin iyakar da kamfanin ƙera ya ƙayyade).
   - Kayan aikin software: Ku yi amfani da HiveOS ko tsarin aiki na SimpleMining don sarrafa na'urorin hakar kuɗi daga nesa.
3. Biyan kuɗi: Yawancin pools suna biya ta atomatik idan kun kai mafi ƙarancin adadi (misali, 0.05 ZEC). Ku duba ƙa'idojin pool.

### Sa Ido Kan Pool ɗin Foundry Zcash

Ga masu amfani da Pool ɗin Foundry Zcash:

- Ku sa ido kan yadda na'urar hakar kuɗi ke aiki ta shafin takaitaccen bayanai na pool na Foundry.
- Ku duba:
  - Workers masu aiki
  - Ƙimar hash da aka ruwaito
  - Shares da aka karɓa
  - Ƙididdigar lada
  - Matsayin biyan kuɗi

Saboda Foundry na amfani da tsarin lada na PPLNS, ladar hakar kuɗi ta danganta da shares da aka bayar a lokacin da pool ya ware don lissafin lada, ba ƙimar hash na take kaɗai ba.

Hanyoyin sa ido da aka ba da shawarar:

- Ku kwatanta ƙimar hash da shafin takaitaccen bayanai na ASIC ya nuna da ƙimar da Foundry ya ruwaito.
- Ku binciki shares da aka ƙi, shares da suka makara, ko matsalolin haɗi.
- Ku tabbatar da daidaiton haɗin network domin katsewar haɗi tana rage yawan shares da ake aikawa da ladan da za a iya samu.

## Sauran Hanyoyin Samun Ƙimar Hash

- **Hakar kuɗi a wurin wani:** Na'urar taku ce; wurin yana kula da wutar lantarki, sanyaya, kuma galibi gyara. Har yanzu ku ne kuke zaɓar pool da adireshin biyan kuɗi. Duba [minezec.org hosted mining](https://minezec.org/hosting/).
- **Hayar ƙimar hash:** Ku yi hayar ƙimar hash ta Equihash a wata kasuwa sannan ku haɗa ta da pool. Ba ku buƙatar wurin ajiye kayan aiki, amma kuɗin na iya zarce abin da za ku samu kuma farashin yana sauyawa. Duba [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Pool na Testnet da Network na Relay

Sovright (sovright.com) tana gudanar da pool na hakar kuɗi na Stratum V2 da network na relay na tubalan bayanai dabam. Kowannensu na yin aiki daban, saboda haka an yi bayaninsu dabam a ƙasa.

### Pool ɗin Hakar Kuɗi (mining.sovright.com)

Pool ɗin Sovright yana aiki a kan public testnet na Zcash (NU6, Stratum V2), ba mainnet ba. Testnet ba ya biyan kuɗin ZEC na gaske. Ku yi amfani da shi don gwada saitin na'urar hakar kuɗi, ba don samun kuɗi ba.

- Ba a buƙatar asusu don farawa. Ku haɗa na'urar hakar kuɗi ta CPU ko ASIC Equihash da pool, sannan shares ɗinku za su bayyana a shafin takaitaccen bayanai kai tsaye.
- Sovright tana kuma wallafa proxy na Stratum V2 mai buɗaɗɗen lambar tushe ga masu hakar kuɗi da ke son zaɓar nasu samfuran tubalan bayanai maimakon karɓar ayyukan pool kawai:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Ku haɗa na'urar hakar kuɗi da proxy maimakon haɗa ta kai tsaye da pool:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  tare da sunan worker kamar `yourname.rig1`.

- Shafin nuna gaskiya na Sovright ya bayyana manufofin “karɓar dukkan mu'amalar kudi da aka ɓoye” sabanin wasu pools da ke cire su. Ana sa wa kowane tubalin bayanai tabbacin sa hannu domin a iya bincika manufar da kansa.
- Ku ƙirƙiri asusu a mining.sovright.com (Google ko shiga ta imel) domin bin diddigin workers naku maimakon bayanan gwaji na shafin takaitaccen bayanai.

### Network na Relay (relay.sovright.com)

Sovright tana kuma gudanar da network na relay na tubalan bayanai a kan mainnet na Zcash. Idan pool ya sami tubalin bayanai, saurin isar da wannan tubali ga sauran network ne ke ƙayyade yawan lokutan da zai zama maraya, wato lokacin da ya yi rashin nasara a gasar isarwa kuma aka rasa ladansa. Relay ɗin yana tura tubalan bayanai a yankuna 4 ta amfani da tsarin tura tubalan bayanai ƙanƙantattu tare da gyaran kurakuran isarwa.

Shafin takaitaccen bayanai na jama'a yana nuna tasirin kai tsaye: sabbin tubalan bayanai suna isa yankunan da ke da haɗin relay cikin ƙasa da rabin lokacin da tura bayanai tsakanin takwarori kawai kan ɗauka, kuma shafin yana bin diddigin yawan tubalan da suka zama marayu kai tsaye a network.

Wannan kayan more rayuwa ne ga masu gudanar da pools, ba ga kowane mai hakar kuɗi ba. Ma'ajiyar manhajojin hakar kuɗi mai buɗaɗɗen lambar tushe ta Sovright tana bayyana hanyar submitblock relay gateway don saurin shigar da tubalan bayanan da aka samu cikin network ɗin relay fiye da P2P na asali. Don haɗuwa, ku tuntubi Sovright kai tsaye (support@sovright.com) don samun adireshoshin relay peer da maɓallin tantancewa.

## Hakar kudaden dijital a kan node Zebra naka

Duk abin da ke sama yana sa Mai hakar ma'adinan crypto naka ya yi aiki ta pool na wani. Wata hanyar ita ce ka gudanar da node da kanka, sannan ka sa manhajar hakar kudaden dijital ɗinka ta nemi aiki daga gare shi. Tun da zcashd ya tsaya a ranar 18 ga Yuli, 2026, wannan yana nufin [Zebra](/zcash-tech/zebra-full-node), node ɗin da wannan sashe ya yi bayani a kai.

Aikin Zebra ƙarami ne kuma takamaimai: yana gina samfuran tubalin bayanai kuma yana karɓar tubalan bayanai da aka warware ta hanyar RPC ɗinsa. Manhajar hakar kudaden dijital ce ke yin hash, kuma aikin raba lada tsakanin masu hakar kudaden dijital da dama na manhajar pool ne. Ko hakar kudaden dijital kai kaɗai zai taɓa samo tubalin bayanai ya danganta da kaso na ƙimar hash na network da kake da shi; wannan sashe bai yi ƙoƙarin ƙididdigarsa ba. Shi ya sa gabatarwar wannan shafi ba ta ba da shawarar hakar kudaden dijital kai kaɗai ga yawancin masu amfani ba.

Matakan sun bi shafuka biyu na Zebra Book, wato [Mining Zcash with Zebra](https://zebra.zfnd.org/user/mining.html) da [Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html), yadda suke a ranar 8 ga Oktoba, 2026. Sunayen maɓallai da saitunan asali suna canzawa tsakanin sigogi, saboda haka ka duba Book kafin ka dogara da ɗaya daga cikinsu.

### Saita adireshin da zai karɓi ladan

Ƙirƙiri fayil ɗin saiti mai saitunan asali, sannan ka gyara shi:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Ana buƙatar adireshin Mai hakar ma'adinan crypto ([Book: Adireshin Mai hakar ma'adinan crypto](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra yana karɓar adireshin P2PKH ko P2SH na bayyane ga jama'a, adireshin Sapling, ko Unified Address. Idan Unified Address ɗin yana da mai karɓa fiye da ɗaya, Book ya ce Zebra yana biyan mai karɓa guda ɗaya, “yana fifita Orchard, sannan Sapling, sannan bayyane ga jama'a”.

Akwai maɓallai biyu na zaɓi da za a saka a cikin sashe ɗaya na `[mining]`:

| Maɓalli | Abin da yake yi | Iyaka |
|---|---|---|
| `extra_coinbase_data` | Yana ƙara alamar jama'a, kamar sunan pool, a cikin shigar coinbase na kowane tubalin bayanai da kake haƙa, bayan alamar kansa ta Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Idan ya wuce haka, “Zebra ya ƙi farawa” |
| `miner_memo` | Yana haɗa sakon sirri na kariya ta sirri ga abin da ladan ke fitarwa. Ba kamar `extra_coinbase_data` ba, wannan ba na jama'a ba ne: mai viewing key na adireshin karɓa ne kawai zai iya karanta shi ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Yana aiki ne kawai idan ladan ya tafi ga mai karɓa mai kariya ta sirri. Idan adireshin bayyane ga jama'a ne, “ba ya yin komai a fili” |

### Buɗe tashar RPC

Manhajar hakar kudaden dijital tana magana da Zebra ta JSON-RPC, wanda yake a kashe har sai ka ba shi adireshin da zai saurara a kai ([Book: Sashen RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ita ce daidaitacciyar tashar RPC a Mainnet. `127.0.0.1` yana barin tashar ta isa daga kwamfutar da kanta kawai.

Tun daga Zebra 2.0.0, kuki yana kare tashar RPC, ta hanyar da ta yi kama da wadda zcashd ya yi amfani da ita. Zebra yana rubuta kukin lokacin da ƙarshen RPC ya fara aiki, sannan yana goge shi idan ya tsaya. A asali, fayil ɗin yana cikin kundin cache na Zebra, misali `/home/user/.cache/zebra/.cookie` a kan Linux, kuma yana ɗauke da layi ɗaya:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` yana matsar da fayil ɗin. `rpc.enable_cookie_auth = false` yana kashe wannan dubawa, tare da ita kuma hanyar tantancewa guda ɗaya da tashar RPC ke da ita: duk abin da zai iya isa ga tashar zai iya kira gare ta.

### Fara Zebra kuma bari ya daidaita

```bash
zebrad
```

Zebra yana karanta fayil ɗin saiti daga wurin da aka tanada. Ka ba da `-c /path/to/zebrad.toml` don amfani da wani fayil dabam. Jira daidaitawar ta kammala. Log ɗin yana nuna `sync_percent=100.000%` idan ta kammala ([Book: Gudanar da zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) ya yi bayani kan kayan aiki da sararin diski.

### Gwada shi da getblocktemplate

`getblocktemplate` ita ce kiran da manhajar hakar kudaden dijital ke yi don samun aiki, saboda haka ita ce gwaji mafi sauri ([Book: Gwada saitin](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Saka abin da ke cikin fayil ɗin kuki a maimakon `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Idan saitin yana aiki, zai dawo da wani abu na `result` mai filayen da Mai hakar ma'adinan crypto ke buƙata, ciki har da `previousblockhash`, `coinbasetxn`, `target` da `height`. Idan ka saita `extra_coinbase_data`, Book ya yi bayani kan yadda za ka nemo alamarka a cikin `coinbasetxn.data`.

### Haɗa manhajar hakar kudaden dijital ɗinka da shi

Ka ba manhajar hakar kudaden dijital ko ta pool ƙarshen RPC, `127.0.0.1:8232`, da sunan mai amfani da kalmar sirri daga kuki. Book ya ce Zebra “yana tallafa wa hanyoyin RPC da ake buƙata don gudanar da yawancin manhajojin pool na hakar kudaden dijital” ([Book: Gudanar da pool na hakar kudaden dijital](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Ga bayanai biyu daga Book kafin ka zaɓi manhaja:

- **s-nomp don gwaji kawai ne.** Book ya kira saitin s-nomp ɗinsa “na gwaji” kuma ya ce s-nomp “bai dace da NU5 ba, saboda haka an kashe wasu ayyukan hakar kudaden dijital”. [Jagorar Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ɗinsa ta ƙara da cewa s-nomp “ba a sabunta shi a hukumance don NU5 ko sabuntawar dokokin network na baya ba”, sannan ta nuna masu hakar kudaden dijital na samarwa ga manhajojin pool da ke tallafa wa sabuntawar dokokin yanzu.
- **Zebra yana zuwa da cikakken tsari da aka riga aka shirya.** Ma'ajiyar Zebra tana da saitin Compose na Docker a cikin [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) wanda ke fara Zebra tare da pool na hakar kudaden dijital, da kuma Mai hakar ma'adinan crypto na CPU idan ka buƙace shi. Pool ɗin da ke cikinsa s-nomp ne, kuma yana farawa a Testnet sai ka canza shi, saboda haka ka ɗauke shi a matsayin hanyar koyon yadda sassan ke aiki.

### Hanyar Docker

Hanya mafi gajarta a cikin Book ita ce hoton `zfnd/zebra` Docker, inda ake ba da adireshi da tashar RPC a matsayin masu canjin muhalli ([Book: Hakar kudaden dijital da Zebra a cikin Docker](https://zebra.zfnd.org/user/mining-docker.html)). Umarnin da ke ƙasa na Book ne da canji guda: yana wallafa tashar RPC a adireshin loopback na host kawai, don haka sauran kwamfutoci ba za su iya isa gare ta ba.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Wannan yana fara node na Mainnet, yana wallafa tashar P2P (8233) a kan host ɗin Docker, kuma yana sa tashar RPC (8232) ta isa daga host ɗin kansa kawai. Nuna kukin da wannan umarni:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Ka bar `0.0.0.0` a cikin `ZEBRA_RPC__LISTEN_ADDR`.** Wannan shi ne adireshin da Zebra ke saurara a kai a cikin kwandon. Docker yana tura tashar da aka wallafa zuwa cibiyar sadarwar kwandon da kanta, saboda haka Zebra da ke saurara a kan `127.0.0.1` a cikin kwandon ba zai karɓi haɗin ba, ko da daga host ne. `127.0.0.1:` da ke gaban `-p` ne ke hana tashar shiga cibiyar sadarwa.
- **Umarnin Book** yana wallafa tashar RPC da `-p 8232:8232`, wanda ke buɗe ta a kan kowace mahaɗar cibiyar sadarwar host ɗin.
- **Don gwadawa a Testnet**, ƙara `-e ZEBRA_NETWORK__NETWORK="Testnet"`, saita `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, wallafa `-p 18233:18233` da `-p 127.0.0.1:18232:18232`, sannan ka ba da adireshin Testnet. Adireshin Mainnet zai hana Zebra farawa a Testnet, haka ma akasin haka.

Biyan masu hakar kudaden dijital da kula da wallet ba sa cikin wannan sashe. Don ɓangaren wallet, duba [Zallet](/zcash-tech/zallet).

## Nasihu da Kyawawan Ayyuka

- **Ribar da ake samu:** Yi amfani da kalkuleta (WhatToMine, kalkuleta na [minezec.org](https://minezec.org/calculator/)). Lambobi suna canzawa bisa farashin ZEC, ƙimar hash na network, da farashin wutar lantarki. Z15 Pro ita ce na'urar da ake amfani da ita a yanzu wajen kimantawa.
- **Sirrin kudi:** Fi son adireshoshin unified (`u1…`) da pool marasa buƙatar asusu. Mayar da kuɗin da aka biya zuwa adireshin bayyane ga jama'a zuwa adireshin kariya ta sirri da wuri. Guji sake amfani da adireshi.
- **Tsaro:** Yi amfani da kalmomin sirri masu ƙarfi; kunna 2FA a pool da wallet. Kada ka taɓa raba private keys. Canza bayanan shiga na asali na ASIC.
- **Warware matsaloli:** Idan babu shares, duba firewall, antivirus, ko saitin da bai dace ba. Shiga dandalin tattaunawa kamar [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ko Reddit r/zec.
- **Sa ido:** Kwatanta ƙimar hash da aka nuna a dashboard na ASIC da ƙimar da pool ya ruwaito. Binciki shares da aka ƙi ko suka tsufa. Kula da daidaiton haɗin.
- **Muhalli:** Hakar kudaden dijital na amfani da makamashi; idan zai yiwu, yi amfani da makamashi mai sabuntawa. Sake amfani da zafi na iya rage wani ɓangare na kuɗi a wuraren da ke da sanyi.
- **Sabuntawa:** Zcash na ci gaba da sauyawa. Duba tushe na hukuma don sauye-sauyen network.

## Shafuka Masu Alaƙa

- [Zcash Pool na Hakar kudaden dijital](/using-zcash/zcash-mining-pools) — jerin pool da kwatancensu
- [Zcash Manufar Samar da Kuɗi](/zcash-tech/zcash-monetary-policy) — ladar tubalin bayanai da samar da kuɗi
- [Wallets](/using-zcash/wallets) — zaɓi wallet don karɓar kuɗin da aka biya
- [Zebra Full Node](/zcash-tech/zebra-full-node) — gudanar da node naka
- [minezec.org](https://minezec.org/) — jagorar hakar kudaden dijital mai mayar da hankali kan sirrin kudi (gida, mai masauki, haya, pool marasa buƙatar asusu)
