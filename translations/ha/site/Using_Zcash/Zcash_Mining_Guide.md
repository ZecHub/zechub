<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Jagorar Zcash Hakar Kuɗaden Dijital: Haɗuwa da Pool na Hakar Kuɗi Ta Amfani da Kayan Aikinka

Ka haɗa Equihash ASIC (ko GPU na sha'awa) da pool, ka raba aikin da sauran masu hakar ma'adinan crypto, sannan ka riƙa samun ZEC kuɗaɗen lada akai-akai maimakon jiran shekaru kafin a sami tubalin bayanai kai kaɗai.

> **Ƙarin bayani**  
> Don wata jagorar aiki mai mayar da hankali kan sirrin kudi game da hakar kuɗi a gida (har da wutar lantarki ta 240 V da sake amfani da zafi), pools da ba sa buƙatar asusu ko KYC, biyan kuɗi ta hanyar kariya ta sirri, hakar kuɗi ta hanyar haya, da hayar ƙarfin hash, duba [minezec.org](https://minezec.org/). Wannan albarkatu ce mai zaman kanta ta al'umma.

## A Taƙaice

* Zcash yana amfani da [Equihash](/zcash-tech/equihash) proof na aikin lissafi. ASICs sun mamaye network, don haka GPU galibi na masu sha'awa ne da gwaji.
* Hakar kuɗi kai kaɗai ba kasafai take samar da tubalin bayanai ga ƙananan na'urori ba. Pool yana haɗa ƙarfin hash, sannan ya biya ka kaso daga kowane tubalin bayanai da ya samu.
* Kana buƙatar abubuwa uku: adireshin karɓar kuɗi na Zcash wallet don karɓar kuɗin lada, kayan aikin hakar kuɗi, da manhajar hakar kuɗi (ko shafin takaitaccen bayanai da aka gina a cikin ASIC).
* Ka fi son adireshoshin haɗe (`u1…`) don biyan kuɗi ta hanyar kariya ta sirri idan pool ɗin yana goyon bayansu. Ka mayar da kuɗin da aka biya zuwa adireshin bayyane ga jama'a zuwa hanyar kariya ta sirri cikin gaggawa.
* Pools sun bambanta ta fuskar kuɗin gudanarwa (yawanci 0–3%), hanyar biyan kuɗi (PPLNS, PPS+, TIDES, da sauransu), mafi ƙarancin kuɗin biya, goyon bayan kariya ta sirri, da wurin sabar.
* Ka fara bincika ko hakar kuɗi za ta kawo riba: farashin wutar lantarki, kuɗin kayan aiki, da farashin ZEC ne ke ƙayyade ko hakar kuɗi za ta biya.
* Hanyar ci gaba: gudanar da naka Zebra ko [Zakura](/zcash-tech/zakura-node) node, sannan ka yi hakar kuɗi ta amfani da RPC ɗinsa na `getblocktemplate`.

## Bayani na asali

Hakar kuɗi ita ce hanyar samar da sabbin tubalan bayanai na Zcash. Masu hakar kuɗi suna fafatawa wajen warware matsalar Equihash; mafita ta farko da ta inganta tana ƙara tubalin bayanai na gaba kuma tana samun ladan tubalin. Yawan ƙarfin hash da ka bayar, haka damar cin nasara take ƙaruwa, amma idan aka kwatanta da network na yau, na'urar hakar kuɗi guda ɗaya a gida kusan ba za ta taɓa cin nasara ita kaɗai ba.

Pool na hakar kuɗi yana magance wannan. Pool ɗin yana ba kowane mai hakar kuɗi ƙananan sassan aiki da ake kira shares. Kowane share da aka amince da shi yana tabbatar da cewa ka bayar da ƙarfin hash. Idan wani a cikin pool ya sami tubalin bayanai, ana raba ladan bisa ga shares, sannan a biya ka kai tsaye da zarar ma'auninka ya kai mafi ƙarancin kuɗin biya na pool ɗin.

Tsarin saitin yana da sassa biyar, waɗanda za a yi bayani a kansu mataki-mataki a ƙasa:

1. Adireshin wallet don karɓar kuɗin lada.
2. Kayan aiki: galibi Equihash ASIC (GPU don sha'awa ko gwaji kawai).
3. Pool (akwai zaɓuɓɓukan da ke buƙatar asusu da waɗanda ba sa buƙata).
4. Manhajar hakar kuɗi da aka haɗa da sabar stratum ta pool, tare da `YOUR_ADDRESS.WORKER_NAME` a matsayin sunan mai amfani.
5. Sa ido: shares da aka amince da su, ƙarfin hash, zafin na'ura, da kuɗin da ba a biya ba.

## Gabatarwa

Zcash (ZEC) kuɗin dijital ne da ke mai da hankali kan sirrin kudi, kuma yana amfani da tsarin hakar kuɗi na proof-of-work na Equihash. Hakar kuɗin Zcash ta ƙunshi amfani da ƙarfin kwamfuta wajen warware matsalolin lissafi masu sarƙaƙiya, tabbatar da mu'amalar kudi, da kare network, a madadin samun ladan ZEC. Saboda wahalar network ɗin ta yi yawa, ba a ba da shawarar hakar kuɗi kai kaɗai ga mafi yawan masu amfani ba. Haɗuwa da pool na hakar kuɗi ita ce hanya mafi kyau ta samun lada akai-akai ta hanyar haɗa ƙarfin hash ɗinka da na wasu.

Wannan jagora ta mayar da hankali kan hakar kuɗin Zcash ta amfani da kayan aikinka. ASICs sun fi GPUs inganci sosai. Ka bincika ribar da za a iya samu ta amfani da kayan aiki kamar [WhatToMine](https://whattomine.com/) ko kalkuletar [minezec.org](https://minezec.org/calculator/), domin kuɗin wutar lantarki, farashin kayan aiki, da farashin ZEC duk suna sauya sakamakon. Hakar kuɗi ba lallai ta kawo wa kowa riba ba; ka bincika dokokin yankinka da farashin makamashi.

### Lokacin tubali da lada

NU7 ya kunna ZIP 218, wanda ya rage lokacin da ake nufi kowane tubalin bayanai daga daƙiƙa 75 zuwa daƙiƙa 25 (tubalan bayanai 3,456 a rana) kuma ya sa tallafin tubalin ya zama 0.52083333 ZEC. Daga cikin kowane tallafi, 80% na zuwa ga mai hakar kuɗi (~0.4167 ZEC), 12% ga asusun da masu riƙe da kuɗi ke iko da shi, sannan 8% ga Zcash Community Grants. Yawan kuɗin da ake samarwa kullum ya kusan zama iri ɗaya da da a gaban NU7 domin tubalan bayanai suna zuwa sau uku cikin sauri. Tazarar rage ladan toshe da rabi ita ce tubalan bayanai 5,040,000. Duba [Zcash Manufar Kuɗi](/start-here/zcash-monetary-policy) don cikakken jadawali.

Ga mai hakar kuɗi, wannan yana nufin cewa tubalan bayanai da shares na pool suna zuwa akai-akai, amma ladan kowannensu ya ragu. Kason da ake sa ran za ka samu daga ladan yau da kullum har yanzu ya danganta da ƙarfin hash ɗinka idan aka kwatanta da na dukkan network.

## Abubuwan da ake buƙata

### Kayan aiki

**Hakar Kuɗi da ASIC (shawarar da aka fi so):**

- ASICs da suka dace da Equihash, kamar Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) ko tsofaffin na'urorin jerin Z15.
- ASICs na Equihash masu cikakken girma na yanzu yawanci suna buƙatar keɓaɓɓiyar hanyar lantarki ta 200–240 V (mai kama da ta na'urar busar da tufafi). Ka tanadi tsarin da zai iya ɗaukar nauyin wutar lantarki akai-akai da ingantaccen girkin lantarki.
- Waɗannan injuna suna da hayaniya (~75 dB) kuma suna samar da zafi mai yawa. Sun dace da wuraren musamman kamar gareji, wurin aiki, ko wajen gida. Ana iya sake amfani da zafin wajen dumama ɗaki a watannin sanyi.
- Ka saya daga wuraren sayarwa masu aminci. Ana ƙera ƙananan na'urorin gida masu ƙarancin amfani da wuta; ka tabbatar da ƙayyadaddun bayanai kafin saye.

**Hakar Kuɗi da GPU (don sha'awa ko gwaji kawai):**

- GPU na NVIDIA ko AMD masu aƙalla 4 GB na VRAM (misali, RTX 3060 ko makamancinsa).
- Ba su da inganci sosai idan aka kwatanta da ASICs. Na'urorin da ke da GPU da yawa na iya samun ƙaramin ƙarfin hash, amma ba sa iya gogayya wajen samun riba.
- Ana buƙatar motherboard da ya dace, PSU mai isasshen ƙarfi, da ingantaccen sanyaya.

**Gaba ɗaya:** Intanet mai ɗorewa da kwamfuta don saitawa da sa ido. ASICs sun mamaye network.

### Software

- **Tsarin Aiki:** Windows 10/11 ko Linux (ana ba da shawarar Ubuntu don daidaitaccen aiki).
- **Manhajar Hakar Kuɗi:**
  - Ga ASICs: Yi amfani da firmware/shafin takaitaccen bayanai da masana'anta ta gina a ciki (misali, manhajar yanar gizo ta Bitmain).
  - Ga GPUs: lolMiner (yana goyon bayan AMD/NVIDIA), GMiner, ko miniZ (wanda aka tsara musamman don NVIDIA). Sauke manhajar daga rumbunan hukuma na GitHub (misali, github.com/Lolliedieb/lolMiner-releases).
- **Wallet:** Wallet na Zcash don karɓar kuɗin lada. Waɗanda aka ba da shawarar:
  - Mai kariya ta sirri / haɗe: ZODL Wallet, Zingo (Wayar hannu/Kwamfuta), Zkool (wayar hannu/kwamfuta).
  - Ka fi son adireshin haɗe (`u1…`) don biyan kuɗi ta hanyar kariya ta sirri idan pool ɗin yana goyon bayansa.
  - Adireshoshin bayyane (`t1…`) sun fi sauƙin amfani amma ba su da sirri sosai — ka mayar da kuɗin zuwa kariya ta sirri cikin gaggawa.
  - Sauke daga [wallets](/using-zcash/wallets). Ka adana jumlolin dawowa da wallet cikin aminci.

### Sauran abubuwa

- **Wutar lantarki:** Ka lissafta kuɗin a hankali. Z15 Pro yana jan kusan 2.8 kW akai-akai.
- **Kariyar ƙwayoyin cuta:** Kashe ta yayin saitawa domin tana iya ɗaukar manhajojin hakar kuɗi a matsayin barazana.
- **Bayanan sirri:** Sabbin kuɗaɗen da aka haƙa ba su da tarihin saye a blockchain. Amma bayanan da ke wajen blockchain (takardun sayen kayan aiki, kuɗin wutar lantarki, adireshin IP zuwa pool) na iya kasancewa. Ka fi son pools da ba sa buƙatar asusu da biyan kuɗi ta hanyar kariya ta sirri idan ya dace.

## Jagorar Mataki-mataki don Haɗuwa da Pool na Hakar Kuɗi

### Mataki na 1: Saita Wallet ɗinka na Zcash

1. Sauke kuma girka wallet daga gidan yanar gizon hukuma na Zcash [wallets](/using-zcash/wallets).
2. Ƙirƙiri sabon wallet kuma ka adana jumlolin dawowa da wallet cikin aminci.
3. Ƙirƙiri adireshin karɓar kuɗi. Ka fi son adireshin haɗe (`u1…`) don biyan kuɗi ta hanyar kariya ta sirri idan pool ɗin yana goyon bayansa. Ka rubuta shi.
4. Idan kana amfani da adireshin bayyane (`t1…`), ka yi amfani da shi don hakar kuɗi kawai, sannan ka mayar da kuɗin zuwa kariya ta sirri cikin gaggawa.

### Mataki na 2: Shirya Kayan Aikinka

**Don ASICs:**

1. Haɗa ASIC da hanyar lantarki ta 200–240 V da ta dace, sannan ka haɗa Ethernet.
2. Nemo adireshin IP ɗinta ta amfani da na'urar duba network ko kayan aikin masana'anta.
3. Buɗe shafin takaitaccen bayanai na yanar gizo (sunayen shiga na asali galibi root/root ne — ka canza su).

**Ga GPUs (don sha'awa kawai):**

1. Sanya GPUs a cikin PC ɗinka sannan ka sabunta direbobi (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Yi ƙarin saurin aiki idan kana da ƙwarewa (yi amfani da MSI Afterburner don daidaita aiki; nufi ƙara 100-200 ga saurin core da rage 500 ga memory don inganci).

> **Gargaɗi:** Ka tabbatar da iska na shiga da fita yadda ya kamata. Hakar kuɗi na samar da zafi mai yawa. Ka fara da ƙaramin aiki don gwadawa.

### Mataki na 3: Zaɓi Pool na Hakar Kuɗi ka Haɗu da Shi

Pools na hakar kuɗi suna rarraba aiki da lada bisa ga ƙarfin hash ɗin da ka bayar. Ka zaɓi bisa ga kuɗin gudanarwa (yawanci 0–3%), hanyar biyan kuɗi, mafi ƙarancin kuɗin biya, goyon bayan kariya ta sirri/adireshoshin haɗe, wurin sabar (domin ƙarancin jinkiri), amincin aiki, da ko ana buƙatar asusu ko KYC.

**Pools da al'umma ke amfani da su.** Kuɗin gudanarwa, mafi ƙarancin kuɗin biya, da ƙa'idoji kan sauya — ka tabbatar da su a gidan yanar gizon kowane pool:

- **2Miners** (zec.2miners.com): Kusan 1% kuɗin gudanarwa, PPLNS (akwai zaɓin solo), ba a buƙatar rajista.
- **F2Pool** (zec.f2pool.com): Tsarin PPS+, yana goyon bayan kuɗaɗe da yawa.
- **ViaBTC** (zec.viabtc.com): Zaɓuɓɓukan PPS+/PPLNS, sabarori a duniya.
- **AntPool** (zec.antpool.com): Yana da alaƙa da Bitmain, ya dace da ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Pool na ƙwararru don hakar kuɗin Zcash na Foundry Digital. Yana amfani da biyan kuɗi na PPLNS, yana bayar da bayyananniyar bin diddigin lada da tallafi na matakin kamfani. Ya fi dacewa da cibiyoyi da masu hakar kuɗi masu manyan na'urorin ASIC; ana buƙatar tabbatar da asusu.
- **Luxor**: Pool da aka daɗe ana amfani da shi mai zaɓuɓɓukan FPPS.
- **Sovright** (mining.sovright.com): Pool na Zcash da aka gina bisa Stratum V2, wanda ake gudanarwa a matsayin gwajin testnet na jama'a. Ba a fara biyan kuɗin ZEC na gaske ba, don haka ka ɗauke shi a matsayin hanyar gwada saitinka, ba hanyar samun kuɗi ba. Duba sashe na musamman da ke ƙasa don cikakkun bayanai.
- Sauransu: Kryptex Pool, Sluicey, da ƙananan pools waɗanda ba sa buƙatar asusu.

Don kundin adireshi mai mai da hankali kan sirri, wanda ya fara da pools da ba sa buƙatar asusu ko KYC (har da waɗanda ke ba da ladan coinbase mai kariya ta sirri ko biyan kuɗi na `u1`), duba [minezec.org/pools](https://minezec.org/pools/). Ka fifita ƙananan pools idan ya dace don tallafa wa rarraba iko. Koyaushe ka tabbatar da adiresoshin stratum na yanzu, kuɗin gudanarwa, da ƙa'idojin biyan kuɗi a gidan yanar gizon pool ɗin.

1. Ziyarci gidan yanar gizon pool ɗin (ko ka rubuta adireshin stratum idan pool ɗin ba ya buƙatar asusu).
2. Ƙirƙiri asusu idan ana buƙata, ko kuma ka yi amfani da adireshin wallet ɗinka kawai.
3. Ƙara adireshin karɓar kuɗi na Zcash wallet ɗinka don biyan kuɗi.
4. Rubuta sabar stratum da port na pool ɗin da suka dace da yankinka.

### Mataki na 4: Shigar Kuma Ku Saita Software na Hakar Kudaden Dijital

**Don ASICs (misali: Bitmain Antminer):**

1. Shiga shafin takaitaccen bayanai na yanar gizo.
2. Je zuwa Miner Configuration.
3. Ƙara bayanan pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (ko adireshin da pool ɗin ya ba da shawara)
   - Sunan mai amfani: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Kalmar sirri: `x` (ko yadda pool ɗin ya ƙayyade)
4. Ajiye saitin kuma sake kunna na'urar hakar kuɗi.

**Don GPUs (misali: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Sauya `YOUR_WALLET_ADDRESS` da adireshin karɓar kuɗi na ZEC, sannan ka saita sunan ma'aikaci. Yi amfani da sabar yankinka idan akwai (misali, `eu.zec.2miners.com:1010`).

**Don sauran software (misali, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Gwaji:** Bar ta tana aiki na minti 10–15; duba na'urar wasan bidiyo don ganin shares da aka amince da su da ƙarfin hash.

### Mataki na 5: Fara Hakar Kudaden Dijital Kuma Ku Saka Ido

1. Buɗe manhajar hakar kuɗi: za ta haɗu da pool ɗin ta fara aika shares.
2. Sa ido ta waɗannan hanyoyi:
   - Shafin takaitaccen bayanai na pool (nemi ta amfani da adireshin wallet idan pool ɗin ba ya buƙatar asusu): ƙarfin hash, kuɗin da ba a biya ba, da ƙididdiga.
   - Na'urar wasan bidiyo ta manhajar ko shafin takaitaccen bayanai na ASIC: kurakurai, zafin na'ura (ka kiyaye shi cikin iyakar da masana'anta ta ƙayyade).
   - Kayan aikin software: Yi amfani da HiveOS ko tsarin aiki na SimpleMining don sarrafa na'urorin hakar kuɗi daga nesa.
3. Biyan kuɗi: Yawancin pools suna biyan kai tsaye idan ka kai mafi ƙarancin kuɗin biya (misali, 0.05 ZEC). Duba ƙa'idojin pool ɗin.

### Sa Ido kan Pool na Foundry Zcash

Ga masu amfani da Pool na Foundry Zcash:

- Sa ido kan aikin na'urar hakar kuɗi ta shafin takaitaccen bayanai na pool na Foundry.
- Duba:
  - Ma'aikatan da ke aiki
  - Ƙarfin hash da aka bayar
  - Shares da aka amince da su
  - Ƙiyasin lada
  - Halin biyan kuɗi

Saboda Foundry yana amfani da tsarin lada na PPLNS, ladan hakar kuɗi ya danganta da shares da aka bayar a cikin lokacin lissafin ladan pool ɗin, maimakon ƙarfin hash na nan take kaɗai.

Ayyukan sa ido da aka ba da shawarar:

- Kwatanta ƙarfin hash da shafin takaitaccen bayanai na ASIC ya nuna da ƙarfin hash da Foundry ya bayar.
- Binciki shares da aka ƙi, shares da suka tsufa, ko rashin daidaiton haɗi.
- Ka tabbatar da haɗin network mai ɗorewa domin katsewar aiki na rage shares da aka aika da ladar da za a iya samu.

## Wasu Hanyoyin Samun Ƙarfin Hash

- **Hakar kuɗi ta hanyar haya:** Kai ne mai na'urar; cibiyar kula da ita ce ke samar da wuta da sanyaya, kuma sau da yawa tana yin gyare-gyare. Har yanzu kai ne ke zaɓar pool da adireshin biyan kuɗi. Duba [minezec.org hakar kuɗi ta hanyar haya](https://minezec.org/hosting/).
- **Hayar ƙarfin hash:** Ka yi hayar ƙarfin hash na Equihash a kasuwa sannan ka haɗa shi da pool. Ba za ka buƙaci wurin ajiye kayan aiki ba, amma kuɗin na iya wuce abin da za ka samu, kuma farashi kan sauya. Duba [minezec.org hayar ƙarfin hash](https://minezec.org/rental/).

## Sovright: Pool na Testnet da Network na Isar da Tubalan Bayani

Sovright (sovright.com) yana gudanar da pool na hakar kuɗi na Stratum V2 da kuma wani network dabam na isar da tubalan bayanai. Ayyukansu sun bambanta, don haka an yi bayani a kansu dabam a ƙasa.

### Pool na Hakar Kuɗi (mining.sovright.com)

Pool na Sovright yana aiki a kan testnet na jama'a na Zcash (NU6, Stratum V2), ba a mainnet ba. Testnet ba ya biyan kuɗin ZEC na gaske. Yi amfani da shi don gwada saitin na'urar hakar kuɗi, ba don samun kuɗi ba.

- Ba a buƙatar asusu don farawa. Haɗa na'urar hakar kuɗi ta CPU ko ASIC Equihash da pool ɗin, sannan shares ɗinka za su bayyana a shafin takaitaccen bayanai na kai tsaye.
- Sovright kuma yana wallafa proxy na Stratum mai buɗaɗɗen tushe ga masu hakar kuɗi da ke son zaɓar nasu samfuran tubalan bayanai maimakon karɓar ayyukan pool kawai:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Haɗa na'urar hakar kuɗi da proxy ɗin maimakon haɗa ta kai tsaye da pool:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  ta amfani da sunan ma'aikaci kamar `yourname.rig1`.

- Shafin nuna gaskiya na Sovright ya bayyana manufar "haɗa komai", wato a haɗa mu'amalar kudi masu kariya ta sirri, sabanin wasu pools da ke tace su. Kowane tubalin bayanai yana da sahihin bayanin tabbatarwa mai sa hannu, don a iya bincika manufar da kansa.
- Ƙirƙiri asusu a mining.sovright.com (Google ko shiga ta imel) domin bin diddigin ma'aikatan naka maimakon bayanan gwajin shafin takaitaccen bayanai.

### Network na Isar da Tubalan Bayanai (relay.sovright.com)

Sovright kuma yana gudanar da network na jama'a na isar da tubalan bayanai a kan mainnet na Zcash. Idan pool ya sami tubalin bayanai, saurin da tubalin ya isa ga sauran network yana ƙayyade sau nawa za a watsar da shi, ma'ana ya sha kaye a gasar yaɗa tubalan bayanai kuma a rasa ladansa. Network ɗin isarwa yana tura tubalan bayanai a yankuna huɗu ta amfani da gajeriyar hanyar isar da tubali da gyaran kuskuren turawa.

Shafin takaitaccen bayanai na jama'a yana nuna tasirin hakan kai tsaye: tubalan bayanai na zuwa a yankunan da aka haɗa da network ɗin isarwa cikin ƙasa da rabin lokacin da yaɗa bayanai tsakanin abokan hulɗa kai tsaye ke ɗauka, kuma shafin yana bin diddigin adadin tubalan da aka watsar a network a yanzu.

Wannan kayan aikin more rayuwa ne ga masu gudanar da pools, ba ga masu hakar kuɗi ɗaiɗaiku ba. Ma'ajiyar manhajar hakar kuɗi mai buɗaɗɗen tushe ta Sovright tana bayanin ƙofar isar da submitblock don tura tubalan da aka samu cikin mesh da sauri fiye da P2P na asali. Don haɗawa, tuntuɓi Sovright kai tsaye (support@sovright.com) don samun adiresoshin abokan haɗin relay da maɓallin tantancewa.

## Hakar kudaden dijital da node ɗinku na Zebra

Duk bayanan da ke sama suna sa Mai hakar ma'adinan crypto ɗinku ya haɗu da pool na wani. Wata hanyar ita ce ku gudanar da node da kanku, sannan ku sa manhajar hakar kuɗaɗen dijital ɗinku ta nemi aikin hakar daga gare shi. Tun da zcashd ya tsaya a ranar 18 ga Yuli, 2026, hakan yana nufin [Zebra](/zcash-tech/zebra-full-node), node ɗin da wannan sashe ya tattauna.

Aikin Zebra yana da iyaka kuma takamaimai ne: Yana gina samfuran tubalin bayanai kuma yana karɓar tubalan bayanai da aka warware ta hanyar RPC. Manhajar hakar kuɗaɗen dijital ce ke yin aikin hashing, yayin da manhajar pool ke raba lada tsakanin masu hakar kuɗaɗen dijital da dama. Ko hakar kuɗaɗen dijital kai kaɗai zai taɓa gano tubalin bayanai ya danganta da rabon ku na yawan hashing na cibiyar sadarwa, wanda wannan sashe ba ya ƙoƙarin ƙididdigewa. Shi ya sa gabatarwar wannan shafi ba ta ba da shawarar hakar kuɗaɗen dijital kai kaɗai ga yawancin masu amfani ba.

Matakan sun bi shafuka 2 na Zebra Book, wato [Mining Zcash with Zebra](https://zebra.zfnd.org/user/mining.html) da [Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html), kamar yadda suke a ranar 8 ga Oktoba, 2026. Sunayen maɓallai da tsoffin saituna suna canzawa daga sigar manhaja zuwa wata, don haka ku duba Book kafin ku dogara da su.

### Saita adireshin karbar kudi da zai karɓi ladan

Ƙirƙiri fayil ɗin saituna mai tsoffin saituna, sannan ku gyara shi:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Ana buƙatar adireshin Mai hakar ma'adinan crypto ([Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra yana karɓar adireshin P2PKH ko P2SH na bayyane ga jama'a, adireshin Sapling, ko Unified Address. Game da Unified Address mai karɓa fiye da ɗaya, Book ya ce Zebra yana biya ga mai karɓa guda ɗaya, “yana fifita Orchard, sannan Sapling, sannan na bayyane ga jama'a”.

Akwai maɓallai 2 na zaɓi da ake sakawa a sashe ɗaya na `[mining]`:

| Maɓalli | Abin da yake yi | Iyaka |
|---|---|---|
| `extra_coinbase_data` | Yana ƙara alamar jama'a, kamar sunan pool, a shigarwar coinbase na kowane tubalin bayanai da kuke haƙawa, bayan alamar kansa ta Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | Baiti 86. Idan ya wuce haka, “Zebra yana ƙin farawa” |
| `miner_memo` | Yana haɗa sakon sirri na mai kariya ta sirri da fitowar ladan. Ba kamar `extra_coinbase_data` ba, wannan ba na jama'a ba ne: Sai wanda ke da viewing key na adireshin karɓa ne kaɗai zai iya karantawa ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | Baiti 512. Yana aiki ne kawai idan ladan ya je ga mai karɓa mai kariya ta sirri. Idan adireshin na bayyane ga jama'a ne, “ba shi da wani tasiri ba tare da sanarwa ba” |

### Buɗe tashar RPC

Manhajar hakar kuɗaɗen dijital tana sadarwa da Zebra ta JSON-RPC, wanda ba ya aiki sai kun ba shi adireshin sauraro ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ita ce daidaitacciyar tashar RPC a Mainnet. `127.0.0.1` yana sa tashar ta kasance mai isa daga wannan kwamfuta kaɗai.

Tun daga Zebra 2.0.0, cookie yana kare tashar RPC, ta hanya mai kama da wadda zcashd ya yi amfani da ita. Zebra yana rubuta cookie idan wurin RPC ya fara aiki, sannan yana goge shi idan aka rufe shi. Ta tsohuwa, fayil ɗin yana cikin kundin ma'ajiyar bayanai na Zebra, misali `/home/user/.cache/zebra/.cookie` a kan Linux, kuma yana ƙunshe da layi guda:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` yana matsar da fayil ɗin. `rpc.enable_cookie_auth = false` yana kashe tantancewar, kuma tare da ita yana kashe ita kaɗai hanyar tantancewa da tashar RPC ke da ita: Duk abin da zai iya isa tashar zai iya yin kira gare ta.

### Fara Zebra kuma ku bar shi ya daidaita

```bash
zebrad
```

Zebra yana karanta saituna daga wurin da aka saba. Ku ba da `-c /path/to/zebrad.toml` don amfani da wani fayil. Ku jira har daidaitawar ta ƙare. Log ɗin yana nuna `sync_percent=100.000%` idan ta ƙare ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) ya ƙunshi bayanai kan kayan aikin kwamfuta da sararin faifai.

### Bincika shi da getblocktemplate

`getblocktemplate` ita ce umarnin da manhajar hakar kuɗaɗen dijital ke kira don samun aiki, don haka ita ce gwaji mafi sauri ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Saka abubuwan da ke cikin fayil ɗin cookie ɗinku a wurin `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Saitin da ke aiki yana mayar da wani abu na `result` mai filayen da Mai hakar ma'adinan crypto ke buƙata, ciki har da `previousblockhash`, `coinbasetxn`, `target` da `height`. Idan kun saita `extra_coinbase_data`, Book ya bayyana yadda za ku nemo alamar ku a cikin `coinbasetxn.data`.

### Haɗa manhajar hakar kuɗaɗen dijital ɗinku da shi

Ku ba manhajar hakar kuɗaɗen dijital ko manhajar pool ɗinku wurin RPC, `127.0.0.1:8232`, da sunan mai amfani da kalmar sirri daga cookie. Book ya ce Zebra “yana goyon bayan hanyoyin RPC da ake buƙata don gudanar da yawancin manhajojin pool na hakar kuɗaɗen dijital” ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Ga bayanai 2 daga Book kafin ku zaɓi manhaja:

- **s-nomp na gwaji ne kawai.** Book ya kira saitin s-nomp ɗinsa “na gwaji” kuma ya ce s-nomp “ba ya dacewa da NU5, don haka an kashe wasu ayyukan hakar kuɗaɗen dijital”. [Testnet guide](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ɗinsa ya ƙara da cewa s-nomp “ba a sabunta shi a hukumance don NU5 ko sabuntawar dokokin cibiyar sadarwa na baya ba” kuma ya nuna masu hakar kuɗaɗen dijital na samarwa ga manhajojin pool da ke goyon bayan sabuntawar dokokin yanzu.
- **Zebra yana zuwa da cikakken tsarin da aka riga aka shirya.** Ma'ajiyar Zebra tana da saitin Compose na Docker a cikin [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) wanda ke fara Zebra tare da pool na hakar kuɗaɗen dijital da kuma, idan kun nema, manhajar hakar kuɗaɗen dijital ta CPU. Pool ɗin da ke ciki s-nomp ne, kuma yana farawa a Testnet sai dai idan kun canza shi, don haka ku ɗauke shi a matsayin hanyar koyon yadda sassan tsarin ke aiki.

### Hanyar Docker

Hanya mafi gajarta a Book ita ce hoton `zfnd/zebra` Docker, tare da adireshi da tashar RPC da aka bayar a matsayin masu canjin muhalli ([Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Umarnin da ke ƙasa shi ne na Book da canji guda: Yana wallafa tashar RPC a adireshin loopback na kwamfutar mai masaukin baki kaɗai, saboda haka sauran kwamfutoci ba za su iya isa gare ta ba.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Wannan yana fara node na Mainnet, yana wallafa tashar P2P (8233) a kan kwamfutar mai masaukin baki ta Docker, kuma yana sa tashar RPC (8232) ta kasance mai isa daga kwamfutar mai masaukin baki kaɗai. Ku nuna cookie da wannan umarni:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Ku bar `0.0.0.0` a cikin `ZEBRA_RPC__LISTEN_ADDR`.** Wannan shi ne adireshin da Zebra ke sauraro a cikinsa. Docker yana tura tashar da aka wallafa zuwa mahaɗar cibiyar sadarwar container ɗin, don haka Zebra da ke sauraro a kan `127.0.0.1` cikin container ɗin ba zai karɓi haɗin ba, har ma daga kwamfutar mai masaukin baki. `127.0.0.1:` da ke gaban `-p` ne ke hana tashar fita kan cibiyar sadarwa.
- **Umarnin Book** yana wallafa tashar RPC da `-p 8232:8232`, wanda ke buɗe ta a kan kowace mahaɗar cibiyar sadarwa ta kwamfutar mai masaukin baki.
- **Don yin gwaji a Testnet**, ƙara `-e ZEBRA_NETWORK__NETWORK="Testnet"`, saita `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, wallafa `-p 18233:18233` da `-p 127.0.0.1:18232:18232`, sannan ku ba da adireshin Testnet. Adireshin Mainnet yana hana Zebra farawa a Testnet, haka ma akasin haka.

Biyan masu hakar kuɗaɗen dijital da kula da wallet suna wajen wannan sashe. Game da ɓangaren wallet, duba [Zallet](/zcash-tech/zallet).

## Shawarwari da Hanyoyin Kyakkyawan Aiki

- **Riba:** Ku yi amfani da na'urorin ƙididdiga (WhatToMine, [minezec.org calculator](https://minezec.org/calculator/)). Lambobi suna canzawa bisa farashin ZEC, yawan hashing na cibiyar sadarwa, da kuɗin wutar lantarki. Z15 Pro ita ce na'urar da ake amfani da ita a yanzu wajen ƙiyasin.
- **Sirrin kudi:** Ku fi son adireshoshin haɗaɗɗu (`u1…`) da pool marasa buƙatar asusu. Ku canza kuɗaɗen da aka biya zuwa masu kariya ta sirri nan da nan. Ku guji sake amfani da adireshin karɓa.
- **Tsaro:** Ku yi amfani da kalmomin sirri masu ƙarfi; ku kunna 2FA a pool da wallet. Kada ku taɓa raba private keys. Ku canza bayanan shiga na tsohuwa na ASIC.
- **Warware matsaloli:** Idan babu shares, ku duba firewall, antivirus, ko saituna marasa daidai. Ku shiga dandalin tattaunawa kamar [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ko Reddit r/zec.
- **Sa ido:** Ku kwatanta yawan hashing da shafin takaitaccen bayanai na ASIC ke nunawa da wanda pool ya ruwaito. Ku binciki shares da aka ƙi ko suka tsufa. Ku tabbatar da haɗin cibiyar sadarwa yana da karko.
- **Muhalli:** Hakar kudaden dijital tana cinye makamashi; ku yi amfani da hanyoyin makamashi masu sabuntawa idan zai yiwu. Sake amfani da zafi na iya rage wasu kuɗaɗe a wuraren da ke da sanyi.
- **Sabuntawa:** Zcash na ci gaba da bunƙasa. Ku duba tushe na hukuma don sauye-sauyen cibiyar sadarwa.

## Shafuka masu alaƙa

- [Zcash Mining Pools](/using-zcash/zcash-mining-pools) — jerin pool da kwatance
- [Zcash Monetary Policy](/start-here/zcash-monetary-policy) — ladan tubalin bayanai da fitar da kuɗaɗe
- [Wallets](/using-zcash/wallets) — zaɓi wallet don karɓar kuɗaɗen biya
- [Zebra Full Node](/zcash-tech/zebra-full-node) — gudanar da node na kanku
- [minezec.org](https://minezec.org/) — jagorar fage kan hakar kuɗaɗen dijital mai mayar da hankali kan sirrin kudi (gida, wanda aka shirya muku, haya, da pool marasa buƙatar asusu)
