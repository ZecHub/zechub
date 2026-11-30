<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie ibe"/>
</a>

# Zcash Ntuziaka Ịgwụputa: Isonyere Pool Ịgwụputa na Ngwaọrụ Onwe Onye

Tụnye Equihash ASIC (ma ọ bụ GPU e ji eme ihe ntụrụndụ) gị na pool, soro ndị ọzọ na-egwụputa rụọ ọrụ ọnụ, ma nata ZEC ụgwọ mgbe niile kama ichere ọtụtụ afọ ka ị nweta block naanị gị.

> **Ọgụgụ ọzọ**  
> Maka ntuziaka bara uru ọzọ nke gbadoro ụkwụ na Nzuzo gbasara ịgwụputa n'ụlọ (gụnyere ọkụ eletrik 240 V na iji okpomọkụ eme ihe ọzọ), pool ndị na-achọghị akaụntụ / KYC, ụgwọ nke e chebere echebe, ịkwụ ụgwọ maka ịgwụputa nke onye ọzọ na-elekọta, na mgbazinye hashrate, lee [minezec.org](https://minezec.org/). Ọ bụ akụ nke obodo mepụtara n'adabereghị n'ebe ọzọ.

## TL;DR

* Zcash na-eji [Equihash](/zcash-tech/equihash) proof of work. ASIC na-achị network, ya mere GPU bụkarị maka ndị na-eji ya eme ihe ntụrụndụ na nnwale.
* Ịgwụputa naanị gị anaghị adịkarị achọta block ma ọ bụrụ na akụrụngwa gị dị obere. Pool na-achịkọta hashrate ma kwụọ gị òkè n'ime block ọ bụla ọ chọtara.
* Ị chọrọ ihe atọ: Adreesị akpa ego Zcash iji nata ụgwọ, ngwaọrụ ịgwụputa, na sọftụwia ịgwụputa (ma ọ bụ dashboard dị n'ime ASIC).
* Họrọ adreesị jikọtara ọnụ (`u1…`) maka ụgwọ nke e chebere echebe ma pool na-akwado ya. Chebe ego sitere na ụgwọ Oha ozugbo.
* Pool dị iche n'ihe gbasara ugwo (na-abụkarị 0–3%), usoro ịkwụ ụgwọ (PPLNS, PPS+, TIDES, wdg.), opekempe ego a ga-akwụ, nkwado maka nke e chebere echebe, na ebe sava dị.
* Buru ụzọ lelee ma ọ ga-abara gị uru: ọnụahịa ọkụ eletrik, ọnụ ahịa ngwaọrụ, na ọnụahịa ZEC na-ekpebi ma ịgwụputa ọ ga-eweta uru.
* Ụzọ dị elu: rụọ ọrụ Zebra node nke gị ma gwuo ala site na RPC `getblocktemplate` ya.

## Nkọwa ndị bụ isi

Ịgwụputa bụ otu e si emepụta block Zcash ọhụrụ. Ndị na-egwụputa na-agba ọsọ idozi nsogbu Equihash; azịza ziri ezi nke mbụ na-agbakwunye block na-esote ma na-eweta ụgwọ block. Ka hashrate ị na-enye na-abawanye, otú ahụ ka ohere gị iji merie na-abawanye, mana n'ọkwa network taa, otu rig dị n'ụlọ agaghị adịkarị emeri naanị ya.

Pool ịgwụputa na-edozi nsogbu a. Pool na-enye onye ọ bụla na-egwụputa obere ọrụ a na-akpọ shares. Share ọ bụla a nabatara na-egosi na i nyere hashrate. Mgbe onye ọ bụla nọ na pool chọtara block, a na-ekesa ụgwọ ahụ dabere n'ọtụtụ shares, a na-akwụkwa gị ozugbo nguzozi gị gafere opekempe pool ahụ.

Ntọala a nwere akụkụ ise, a ga-akọwa ha otu otu n'okpuru:

1. Adreesị akpa ego iji nata ụgwọ.
2. Ngwaọrụ: ọ kachasị bụ ASIC Equihash (GPU bụ naanị maka ihe ntụrụndụ/nnwale).
3. Pool (enwere ndị chọrọ akaụntụ na ndị na-achọghị).
4. Sọftụwia ịgwụputa e jikọtara na sava stratum nke pool, ebe `YOUR_ADDRESS.WORKER_NAME` bụ aha njirimara.
5. Nlekota: shares a nabatara, hashrate, okpomọkụ, na nguzozi a na-akwụbeghị.

## Okwu mmalite

Zcash (ZEC) bụ mkpụrụ ego dijitalụ nke gbadoro ụkwụ na Nzuzo, nke na-eji algọridim proof-of-work Equihash maka ịgwụputa. Ịgwụputa Zcash gụnyere iji ike kọmputa dozie nsogbu mgbakọ na mwepụ dị mgbagwoju anya, nyochaa azụmahịa, ma chekwaa network iji nweta ụgwọ ZEC. N'ihi na network nwere ihe isi ike dị elu, anaghị atụ aro ka ọtụtụ ndị ọrụ gwuo ala naanị ha. Isonyere pool ịgwụputa bụ ụzọ kacha mma iji nweta ụgwọ na-adịgide adịgide site n'ịkọkọta ike hash gị na nke ndị ọzọ.

Ntuziaka a na-elekwasị anya n'ịgwụputa Zcash site n'iji ngwaọrụ nke gị. ASIC na-arụ ọrụ nke ọma karịa GPU nke ukwuu. Jiri ngwá ọrụ dị ka [WhatToMine](https://whattomine.com/) ma ọ bụ ihe mgbako [minezec.org](https://minezec.org/calculator/) nyochaa uru ọ ga-eweta, n'ihi na ụgwọ ọkụ eletrik, ọnụ ahịa ngwaọrụ, na ọnụahịa ZEC na-agbanwe nsonaazụ ya. Ịgwụputa nwere ike ọ gaghị aba onye ọ bụla uru; nyochaa iwu obodo gị na ọnụego ike eletrik.

### Oge block na ụgwọ

NU7 rụọ ọrụ ZIP 218, nke na-ebelata oge ebumnuche block site na sekọnd 75 ruo sekọnd 25 (block 3,456 kwa ụbọchị) ma debe ụgwọ enyemaka block na 0.52083333 ZEC. N'ime ụgwọ enyemaka ọ bụla, 80% na-aga n'aka onye na-egwụputa (~0.4167 ZEC), 12% na-aga n'aka ego ndị ji mkpụrụ ego na-achịkwa, 8% na-aga na Zcash Community Grants. Ọnụọgụ NU7 a na-ewepụta kwa ụbọchị ka dị ihe dịka ka ọ dị na mbụ n'ihi na block na-abịa ugboro atọ karịa. Oge n'etiti halving bụ block 5,040,000. Lee [Zcash Iwu ego](/zcash-tech/zcash-monetary-policy) maka usoro zuru ezu.

Maka onye na-egwụputa, nke a pụtara na block na shares pool na-abịa ugboro ugboro, ma ụgwọ nke ọ bụla pere mpe. Òkè a tụrụ anya na ị ga-enweta n'ime ụgwọ kwa ụbọchị ka na-adabere na hashrate gị ma e jiri ya tụnyere nke network dum.

## Ihe ndị achọrọ

### Ngwaọrụ

**Ịgwụputa ASIC (nke a tụrụ aro):**

- ASIC ndị dakọtara na Equihash dịka Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) ma ọ bụ nkeji ndị gara aga nke usoro Z15.
- ASIC Equihash ndị buru ibu ugbu a na-achọkarị sekit ọkụ eletrik 200–240 V nke e kenyere ha (dị ka ebe a na-etinye draya). Hazie maka ibu ọkụ na-aga n'ihu na nrụnye eletrik kwesịrị ekwesị.
- Igwe ndị a na-eme mkpọtụ nke ukwuu (~75 dB) ma na-emepụta nnukwu okpomọkụ. Ha dabara n'ebe pụrụ iche dịka ebe a na-adọba ụgbọala, ebe ọrụ, ma ọ bụ n'èzí. Enwere ike iji okpomọkụ ha kpoo ụlọ n'oge ọnwa oyi.
- Zụta n'aka ndị a pụrụ ịtụkwasị obi. A ka na-emepụta ụdị obere na-eji obere ọkụ eletrik nke e ji eme ihe n'ụlọ; nyochaa nkọwa ha tupu ịzụta.

**Ịgwụputa GPU (maka ihe ntụrụndụ / nnwale naanị):**

- GPU NVIDIA ma ọ bụ AMD nwere opekata mpe 4 GB VRAM (dịka RTX 3060 ma ọ bụ nke yiri ya).
- Ọ naghị arụ ọrụ nke ọma ka ASIC. Rig nwere ọtụtụ GPU nwere ike iru hashrate dị obere, mana ha anaghị asọ mpi n'ihe gbasara uru.
- Ọ chọrọ motherboard kwesịrị ekwesị, PSU zuru ezu, na sistemụ jụrụ oyi dị mma.

**N'ozuzu:** Ịntanetị kwụsiri ike na kọmputa maka nhazi/nlekota. ASIC na-achị network.

### Sọftụwia

- **Sistemụ arụmọrụ:** Windows 10/11 ma ọ bụ Linux (a tụrụ aro Ubuntu maka nkwụsi ike).
- **Sọftụwia ịgwụputa:**
  - Maka ASIC: Jiri firmware/dashboard nke onye nrụpụta tinyere n'ime ya (dịka ihu weebụ Bitmain).
  - Maka GPU: lolMiner (na-akwado AMD/NVIDIA), GMiner, ma ọ bụ miniZ (nke gbadoro ụkwụ na NVIDIA). Budata site na ebe nchekwa GitHub gọọmentị (dịka github.com/Lolliedieb/lolMiner-releases).
- **E-akpa ego:** E-akpa ego Zcash iji nata ụgwọ. Ndị a ka a tụrụ aro:
  - Nke e chebere echebe / jikọtara ọnụ: ZODL Wallet, Zingo (Mobile/Desktop), Zkool (mobile/desktop).
  - Họrọ adreesị jikọtara ọnụ (`u1…`) maka ụgwọ nke e chebere echebe ma pool na-akwado ya.
  - Adreesị Oha (`t1…`) dị mfe iji, mana ha anaghị echekwa Nzuzo nke ọma — chebe ego ozugbo.
  - Budata na [wallets](/using-zcash/wallets). Debe Mkpuru mgbake gị n'ebe nchekwa.

### Ihe ndị ọzọ

- **Ọkụ eletrik:** Jiri nlezianya gbakọọ ọnụ ahịa ya. Z15 Pro na-eji ~2.8 kW na-aga n'ihu.
- **Antivirus:** Gbanyụọ ya n'oge nhazi n'ihi na ọ nwere ike iwere ngwá ọrụ ịgwụputa dị ka ihe egwu.
- **Ihe gbasara Nzuzo:** Mkpụrụ ego e gwupụtara ọhụrụ enweghị akụkọ ihe mere eme ịzụta na on-chain. Ihe ngosi off-chain (ndekọ ịzụta ngwaọrụ, ụgwọ ọkụ eletrik, Adreesị IP e ji jikọọ na pool) ka nwere ike ịdị. Họrọ pool na-achọghị akaụntụ na ụgwọ nke e chebere echebe mgbe o kwere omume.

## Ntuziaka nzọụkwụ iji sonye na pool ịgwụputa

### Nzọụkwụ 1: Hazie E-akpa ego Zcash Gị

1. Budata ma wụnye e-akpa ego site na webụsaịtị Zcash gọọmentị [wallets](/using-zcash/wallets).
2. Mepụta e-akpa ego ọhụrụ ma debe Mkpuru mgbake gị n'ebe nchekwa.
3. Mepụta Adreesị nnata. Họrọ Adreesị jikọtara ọnụ (`u1…`) maka ụgwọ nke e chebere echebe ma pool na-akwado ya. Dee ya.
4. Ọ bụrụ na ị na-eji Adreesị Oha (`t1…`), jiri ya naanị maka ịgwụputa ma chebe ego ya ozugbo.

### Nzọụkwụ 2: Kwadebe ngwaọrụ gị

**Maka ASIC:**

1. Jikọọ ASIC na sekit ọkụ eletrik 200–240 V kwesịrị ekwesị na Ethernet.
2. Chọta Adreesị IP ya site na iji nyocha network ma ọ bụ ngwá ọrụ onye nrụpụta.
3. Banye na dashboard weebụ (ndepụta nbanye ndabara na-abụkarị root/root — gbanwee ha).

**Maka GPU (maka ihe ntụrụndụ naanị):**

1. Wụnye GPU na PC gị ma melite draịva (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Mee overclock ma ọ bụrụ na i ma ka esi eme ya (jiri MSI Afterburner maka nkwụsi ike; tụọ maka +100-200 core clock, -500 memory iji belata ọkụ eletrik).

> **Ịdọ aka ná ntị:** Hụ na ikuku na-eru nke ọma. Ịgwụputa na-emepụta nnukwu okpomọkụ. Bido n'obere ọrụ iji nwalee.

### Nzọụkwụ 3: Họrọ ma sonyere pool ịgwụputa

Pool ịgwụputa na-ekesa ọrụ ma na-ekekọrịta ụgwọ dabere na hashrate i nyere. Họrọ dabere na ugwo (na-abụkarị 0–3%), usoro ịkwụ ụgwọ, opekempe ego a ga-akwụ, nkwado maka nke e chebere echebe/jikọtara ọnụ, ebe sava dị (latency dị ala), ntụkwasị obi, na ma ọ chọrọ akaụntụ ma ọ bụ KYC.

**Pool ndị obodo na-eji.** Ugwo, opekempe ego a ga-akwụ, na iwu na-agbanwe — nyochaa ha na saịtị pool nke ọ bụla:

- **2Miners** (zec.2miners.com): ugwo ~1%, PPLNS (enwere nhọrọ solo), ndebanye aha adịghị mkpa.
- **F2Pool** (zec.f2pool.com): usoro ụdị PPS+, na-akwado ọtụtụ mkpụrụ ego.
- **ViaBTC** (zec.viabtc.com): nhọrọ PPS+/PPLNS, sava zuru ụwa ọnụ.
- **AntPool** (zec.antpool.com): nke metụtara Bitmain, dabara nke ọma na ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): pool ịgwụputa Zcash ọkachamara nke Foundry Digital. Ọ na-eji ụgwọ PPLNS, na-enye ụzọ doro anya e si enyocha ụgwọ na nkwado ọkwa ụlọ ọrụ. Ọ dabara nke ọma maka ndị na-egwụputa ASIC nke ụlọ ọrụ na nke buru ibu; ọ chọrọ nkwenye akaụntụ.
- **Luxor**: Pool guzobere nke ọma nwere nhọrọ FPPS.
- **Sovright** (mining.sovright.com): Pool Zcash e wuru na Stratum V2, nke na-arụ ọrụ ugbu a dịka public testnet. Enwebeghị ụgwọ ZEC dị adị, ya mere were ya dịka ụzọ iji nwalee nhazi gị kama isi iyi ego. Lee ngalaba pụrụ iche dị n'okpuru maka nkọwa.
- Ndị ọzọ: Kryptex Pool, Sluicey, na pool ndị pere mpe na-achọghị akaụntụ.

Maka ndekọ nke gbadoro ụkwụ na Nzuzo nke na-ebute ụzọ pool ndị na-achọghị akaụntụ / KYC (gụnyere ndị nwere coinbase nke e chebere echebe ma ọ bụ ụgwọ `u1`), lee [minezec.org/pools](https://minezec.org/pools/). Họrọ pool ndị pere mpe mgbe o kwere omume iji kwado decentralized. Na-enyocha mgbe niile ebe stratum dị ugbu a, ugwo, na iwu ịkwụ ụgwọ na saịtị pool n'onwe ya.

1. Gaa na webụsaịtị pool (ma ọ bụ dee Adreesị stratum maka pool ndị na-achọghị akaụntụ).
2. Mepụta akaụntụ ma ọ bụrụ na ọ dị mkpa, ma ọ bụ jiri Adreesị akpa ego gị ozugbo.
3. Tinye Adreesị akpa ego Zcash gị iji nata ụgwọ.
4. Dee sava stratum na port nke pool maka mpaghara gị.

### Nzọụkwụ 4: Wụnye ma hazie sọftụwia ịgwụputa

**Maka ASIC (ọmụmaatụ: Bitmain Antminer):**

1. Banye na dashboard weebụ.
2. Gaa na Miner Configuration.
3. Tinye nkọwa pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (ma ọ bụ ebe njikọ pool tụrụ aro)
   - Aha njirimara: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Paswọọdụ: `x` (ma ọ bụ dịka pool si kọwaa)
4. Chekwaa ma malitegharịa onye na-egwụputa.

**Maka GPU (ọmụmaatụ: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Dochie `YOUR_WALLET_ADDRESS` na Adreesị ZEC gị ma debe aha worker. Jiri sava mpaghara ma ha dị (dịka `eu.zec.2miners.com:1010`).

**Maka sọftụwia ọzọ (dịka GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Nnwale:** Gbaa ya nkeji 10–15; lelee console maka shares a nabatara na hashrate.

### Nzọụkwụ 5: Malite ịgwụputa ma nyochaa ya

1. Malite onye na-egwụputa: ọ ga-ejikọ na pool wee malite izipu shares.
2. Nyochaa site na:
   - Dashboard pool (maka pool ndị na-achọghị akaụntụ, jiri Adreesị akpa ego chọọ): hashrate, nguzozi a na-akwụghị, na ndekọ.
   - Console sọftụwia ma ọ bụ dashboard ASIC: njehie, okpomọkụ (debe ya n'ime oke onye nrụpụta kwuru).
   - Ngwá ọrụ: Jiri HiveOS ma ọ bụ SimpleMining OS jikwaa rig site n'ebe dị anya.
3. Ịkwụ ụgwọ: Ọtụtụ pool na-akwụ ụgwọ na-akpaghị aka mgbe ị ruru opekempe (dịka 0.05 ZEC). Lelee iwu pool.

### Nlekota Pool Foundry Zcash

Maka ndị na-eji Pool Foundry Zcash:

- Nyochaa arụmọrụ onye na-egwụputa site na dashboard pool Foundry.
- Lelee:
  - Ndị ọrụ na-arụ ọrụ
  - Hashrate a kọrọ
  - Shares a nabatara
  - Ụgwọ e mere atụmatụ
  - Ọnọdụ ịkwụ ụgwọ

Ebe Foundry na-eji usoro ụgwọ PPLNS, ụgwọ ịgwụputa na-adabere na shares i nyere n'ime oge pool ji agbakọ ụgwọ, kama na-adabere naanị na hashrate ozugbo.

Omume nlekota ndị a ka a tụrụ aro:

- Tulee hashrate dị na dashboard ASIC na hashrate Foundry kọrọ.
- Nyochaa shares a jụrụ, shares merela ochie, ma ọ bụ nsogbu njikọ.
- Debe njikọ network ka ọ kwụsie ike n'ihi na nkwụsị ọrụ na-ebelata shares e zitere na ụgwọ ndị ị nwere ike inweta.

## Ụzọ ndị ọzọ iji nweta Hashrate

- **Ịgwụputa nke ebe ọzọ na-elekọta:** Igwe ahụ bụ nke gị; ụlọ ọrụ na-ahụ maka ọkụ eletrik, jụrụ oyi, na ọtụtụ mgbe mmezi. Ị ka na-ahọrọ pool na Adreesị a ga-akwụ ụgwọ na ya. Lee [minezec.org hosted mining](https://minezec.org/hosting/).
- **Mgbazinye hashrate:** Gbazite hashrate Equihash n'ahịa ma tụọ ya ka ọ jikọọ na pool. Ị gaghị enwe igwe ị ga-edobe, mana ọnụ ahịa nwere ike ịkarị ego ị nwetara, ọnụahịa ya na-agbanwekwa. Lee [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Pool Testnet na Network Relay

Sovright (sovright.com) na-arụ pool ịgwụputa Stratum V2 na network relay block dị iche. Ha na-arụ ọrụ dị iche iche, ya mere a kọwara ha iche iche n'okpuru.

### Pool Ịgwụputa (mining.sovright.com)

Pool Sovright na-arụ ọrụ na public Zcash testnet (NU6, Stratum V2), ọ bụghị mainnet. Testnet anaghị akwụ ezigbo ZEC. Jiri ya nwalee nhazi onye na-egwụputa gị, ọ bụghị iji kpata ego.

- Ịchọghị akaụntụ iji malite. Tụọ onye na-egwụputa CPU ma ọ bụ ASIC Equihash gị na pool, shares gị ga-apụta na dashboard dị ndụ.
- Sovright na-ebipụtakwa proxy Stratum V2 nwere koodu mepere emepe maka ndị na-egwụputa chọrọ ịhọrọ template block nke ha kama iji naanị ọrụ pool nyere:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Tụọ onye na-egwụputa gị na proxy kama ijikọ ya ozugbo na pool:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  jiri aha worker dịka `yourname.rig1`.

- Ibe nghọta nke Sovright na-ekwu na ha na-agbaso iwu …gụnyere ha niile… maka azụmahịa nke e chebere echebe, n'adịghị ka ụfọdụ pool na-ewepụ ha. A na-etinye nkwenye dijitalụ nwere mbinye aka na block ọ bụla ka e nwee ike nyochaa iwu a n'onwe ya.
- Mepụta akaụntụ na mining.sovright.com (banye na Google ma ọ bụ email) iji soro ndị ọrụ gị nke aka gị kama data ihe atụ dị na dashboard.

### Network Relay (relay.sovright.com)

Sovright na-arụkwa network relay block ọha na Zcash mainnet. Mgbe pool chọtara block, ọsọ block ahụ si erute network ndị ọzọ na-ekpebi ugboro ole a ga-eji hapụ ya, ya bụ, ọ gaghị eru ndị ọzọ ọsọ iji gbasaa block ahụ, ụgwọ ya agakwaghị enweta. Relay na-ebufe block gafee mpaghara anọ site na iji compact block relay na mgbazi njehie izipu.

Dashboard ọha na-egosi mmetụta ya ozugbo: mpaghara ejikọrọ na relay na-ahụ block ọhụrụ n'ime ihe na-erughị ọkara oge mgbasa ozi ibe-na-ibe nkịtị na-ewe, dashboard ahụ na-enyochakwa ọnụego orphan dị ndụ nke network.

Nke a bụ akụrụngwa maka ndị na-arụ pool, ọ bụghị ndị mmadụ n'otu n'otu na-egwụputa. Ebe nchekwa Sovright open source mining-infra na-akọwa ọnụ ụzọ submitblock relay iji zipu block ndị a chọtara n'ime mesh ngwa ngwa karịa native P2P. Iji jikọọ, kpọtụrụ Sovright ozugbo (support@sovright.com) maka Adreesị relay peer na igodo nnabata.

## Ịgwụputa megide node Zebra nke gị

Ihe niile e kwuru n’elu na-eduru onye na-egwụputa gị n’ebe pool onye ọzọ nọ. Ụzọ nke ọzọ bụ ịrụ node n’onwe gị ma mee ka ngwanrọ ị na-eji egwụputa rịọ ya ọrụ. Ebe zcashd kwụsịrị ịrụ ọrụ na 18 July 2026, nke a pụtara [Zebra](/zcash-tech/zebra-full-node), node akụkụ a na-ekwu maka ya.

Ọrụ Zebra dị ntakịrị ma doo anya: ọ na-ewu ndebiri block ma na-anabata block e doziri site na interface RPC ya. Ngwanrọ ịgụ hash na-arụ ọrụ ịgụ hash, ebe ngwanrọ pool na-ahụ maka ikesa ụgwọ n’etiti ọtụtụ ndị na-egwụputa. Ma ịgụpụta naanị gị ọ̀ ga-achọta block dabere n’oke hash rate netwọk nke i nwere; akụkụ a anaghị anwa ịkọwa nke ahụ. Ọ bụ ya mere okwu mmalite ibe a anaghị atụ aro ka ọtụtụ ndị ọrụ gụọputa naanị ha.

Nzọụkwụ ndị a na-agbaso ibe abụọ nke Zebra Book, [Ịgụpụta Zcash na Zebra](https://zebra.zfnd.org/user/mining.html) na [Ịgụpụta na Zebra na Docker](https://zebra.zfnd.org/user/mining-docker.html), dịka ha dị na 8 October 2026. Aha igodo na ntọala ndabara na-agbanwe n’etiti mwepụta dị iche iche, ya mere lelee Book tupu ịdabere na nke ọ bụla.

### Tọọ Adreesị akpa ego na-anata ụgwọ ahụ

Mepụta faịlụ nhazi nwere ntọala ndabara, ma dezie ya:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

A chọrọ Adreesị akpa ego onye na-egwụputa ([Book: Adreesị onye na-egwụputa](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra na-anabata Adreesị transparent P2PKH ma ọ bụ P2SH, Adreesị Sapling, ma ọ bụ Unified Address. Maka Unified Address nwere ihe nnata karịrị otu, Book kwuru na Zebra na-akwụ otu onye nnata ụgwọ, …na-ebute Orchard ụzọ, emesịa Sapling, emesịa transparent….

Igodo nhọrọ abụọ na-abanye n’otu ngalaba `[mining]`:

| Igodo | Ihe ọ na-eme | Oke |
|---|---|---|
| `extra_coinbase_data` | Na-agbakwunye mkpado ọha, dịka aha pool, na ntinye coinbase nke block ọ bụla ị gụpụtara, mgbe akara nke Zebra n’onwe ya gasịrị ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Ọ bụrụ na ọ karịrị nke ahụ, …Zebra ajụ ịmalite… |
| `miner_memo` | Na-etinye memo nke e chebere echebe na nsonaazụ ụgwọ ahụ. N’adịghị ka `extra_coinbase_data`, ọ bụghị nke ọha: naanị onye nwere viewing key maka Adreesị nnata nwere ike ịgụ ya ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Ọ na-arụ ọrụ naanị mgbe ụgwọ ahụ gara n’ebe onye nnata nke e chebere echebe nọ. Ọ bụrụ na e jiri Adreesị transparent, …ọ naghị enwe mmetụta n’enweghị ozi… |

### Mepee ọdụ ụgbọ mmiri RPC

Ngwanrọ ịgụpụta na-agwa Zebra okwu site na JSON-RPC, nke na-anọghị n’ọrụ ruo mgbe i nyere ya Adreesị ọ ga-ege ntị na ya ([Book: Ngalaba RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 bụ ọdụ ụgbọ mmiri RPC ọkọlọtọ na Mainnet. `127.0.0.1` na-eme ka ọdụ ụgbọ mmiri ahụ ruo naanị site n’otu igwe ahụ.

Kemgbe Zebra 2.0.0, cookie na-echebe ọdụ ụgbọ mmiri RPC, n’ụzọ yiri nke zcashd ji mee. Zebra na-ede cookie ahụ mgbe ebe njedebe RPC malitere, ma na-ehichapụ ya mgbe ọ kwụsịrị. Na ndabara, faịlụ ahụ dị na nchekwa cache nke Zebra, dịka `/home/user/.cache/zebra/.cookie` na Linux, ma nwee otu ahịrị:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` na-ebuga faịlụ ahụ n’ebe ọzọ. `rpc.enable_cookie_auth = false` na-ewepụ nyocha ahụ, ya na naanị ụzọ nchekwa nke ọdụ ụgbọ mmiri RPC nwere: ihe ọ bụla nwere ike iru ọdụ ụgbọ mmiri ahụ nwere ike ịkpọ ya.

### Malite Zebra ma hapụ ya ka o mekọrịta

```bash
zebrad
```

Zebra na-agụ nhazi ahụ site n’ebe ndabara ya dị. Nyefee `-c /path/to/zebrad.toml` iji faịlụ ọzọ. Chere ka mmekọrịta ahụ gwụ. Ndekọ na-egosi `sync_percent=100.000%` mgbe ọ gwụchara ([Book: Ịrụ zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) na-akọwa ngwaike na ohere diski achọrọ.

### Nyochaa ya site na getblocktemplate

`getblocktemplate` bụ oku ngwanrọ ịgụpụta na-eme iji nweta ọrụ, ya mere ọ bụkwa ule kacha ọsọ ([Book: Ịnwale nhazi](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Tinye ihe dị n’ime faịlụ cookie gị n’ọnọdụ `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Nhazi na-arụ ọrụ na-eweghachi ihe `result` nwere ubi ndị onye na-egwụputa chọrọ, gụnyere `previousblockhash`, `coinbasetxn`, `target` na `height`. Ọ bụrụ na ị tọọ `extra_coinbase_data`, Book kọwara otu a ga-esi chọta mkpado gị na `coinbasetxn.data`.

### Tụnye ngwanrọ ịgụpụta gị na ya

Nye ngwanrọ ịgụpụta ma ọ bụ ngwanrọ pool gị ebe RPC ga-eru, `127.0.0.1:8232`, na aha njirimara na paswọọdụ sitere na cookie. Book kwuru na Zebra …na-akwado ụzọ RPC ndị achọrọ iji rụọ ọtụtụ ngwanrọ pool ịgụpụta… ([Book: Ịrụ pool ịgụpụta](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Ihe abụọ sitere na Book ị ga-eburu n’uche tupu ịhọrọ ngwanrọ:

- **s-nomp bụ naanị maka nnwale.** Book kpọrọ nhazi s-nomp ya …nnwale… ma kwuo na s-nomp …adịghị arụkọ ọrụ na NU5, ya mere ụfọdụ ọrụ ịgụpụta agbanyụrụ…. Ntuziaka [Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ya na-agbakwụnye na s-nomp …emelitebeghị ya n’ụzọ gọọmentị maka NU5 ma ọ bụ network upgrade ndị sochirinụ… ma na-atụ aro ka ndị na-egwụputa maka mmepụta jiri ngwanrọ pool na-akwado upgrade ndị dị ugbu a.
- **Zebra na-eweta ngwugwu ngwanrọ dị njikere iji.** Ebe nchekwa Zebra nwere nhazi Compose nke Docker na [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) nke na-amalite Zebra tinyere pool ịgụpụta, ma ọ bụrụ na ị rịọ ya, onye na-egwụputa CPU. Pool dị n’ime ya bụ s-nomp, ọ na-amalitekwa na Testnet ma ọ bụrụ na ị gbanweghị ya, ya mere were ya dịka ụzọ isi mụta ka akụkụ dị iche iche si arụkọ ọrụ.

### Ụzọ Docker

Ụzọ kacha dị mkpụmkpụ dị na Book bụ onyonyo `zfnd/zebra` Docker, ebe a na-enyefe Adreesị na ọdụ ụgbọ mmiri RPC dịka mgbanwe gburugburu ebe ọrụ ([Book: Ịgụpụta na Zebra na Docker](https://zebra.zfnd.org/user/mining-docker.html)). Iwu dị n’okpuru bụ nke Book nwere otu mgbanwe: ọ na-ebipụta ọdụ ụgbọ mmiri RPC naanị na Adreesị loopback nke host, ka igwe ndị ọzọ ghara iru ya.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Nke a na-amalite node Mainnet, na-ebipụta ọdụ ụgbọ mmiri P2P (8233) na host Docker, ma na-eme ka ọdụ ụgbọ mmiri RPC (8232) ruo naanị site na host n’onwe ya. Bipụta cookie site na:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Debe `0.0.0.0` na `ZEBRA_RPC__LISTEN_ADDR`.** Nke ahụ bụ Adreesị Zebra na-ege ntị na ya n’ime container. Docker na-ebuga ọdụ ụgbọ mmiri e bipụtara na interface netwọk nke container n’onwe ya, ya mere Zebra na-ege ntị na `127.0.0.1` n’ime container agaghị enweta njikọ ahụ, ọbụna site na host. `127.0.0.1:` dị n’ihu `-p` bụ ihe na-eme ka ọdụ ụgbọ mmiri ahụ ghara ịdị na netwọk.
- **Iwu Book** na-ebipụta ọdụ ụgbọ mmiri RPC site na `-p 8232:8232`, nke na-emepe ya na interface netwọk niile nke host.
- **Iji mee nnwale na Testnet**, tinye `-e ZEBRA_NETWORK__NETWORK="Testnet"`, tọọ `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, bipụta `-p 18233:18233` na `-p 127.0.0.1:18232:18232`, ma nye Adreesị Testnet. Adreesị Mainnet na-egbochi Zebra ịmalite na Testnet; otu ahụkwa ka ọ dị n’ụzọ ọzọ.

Ịkwụ ndị na-egwụputa ụgwọ na ijikwa e-akpa ego adịghị n’ime akụkụ a. Maka akụkụ e-akpa ego, lee [Zallet](/zcash-tech/zallet).

## Ndụmọdụ na Omume Kachasị Mma

- **Ịba uru:** Jiri ihe mgbako (WhatToMine, [ihe mgbako minezec.org](https://minezec.org/calculator/)). Ọnụọgụ na-agbanwe dịka ọnụahịa ZEC, hash rate netwọk, na ọnụego ọkụ eletrik si dị. Z15 Pro bụ igwe ntụaka dị ugbu a maka atụmatụ.
- **Nzuzo:** Họrọ Adreesị unified (`u1…`) na pool ndị na-achọghị akaụntụ. Chebe ozugbo ụgwọ ọ bụla gara na Adreesị transparent. Zere iji otu Adreesị ahụ ugboro ugboro.
- **Nchekwa:** Jiri paswọọdụ siri ike; mee ka 2FA rụọ ọrụ na pool/e-akpa ego. Ekekọrịtala igodo nzuzo. Gbanwee nzere ASIC ndabara.
- **Nchọpụta nsogbu:** Ọ bụrụ na enweghị shares, lelee firewall, antivirus, ma ọ bụ ma nhazi ahụ ezighi ezi. Soro nzukọ dịka [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ma ọ bụ Reddit r/zec.
- **Nlekota:** Tụnyere hash rate dashboard ASIC na hash rate pool kọrọ. Nyochaa shares ndị a jụrụ ma ọ bụ merela ochie. Nọgide na-enwe njikọ kwụsiri ike.
- **Gbasara gburugburu ebe obibi:** Ịgụpụta na-eri ike; jiri isi mmalite ume mmeghari ma ọ bụrụ na o kwere omume. Iji okpomọkụ ahụ eme ihe ọzọ nwere ike belata ụfọdụ ọnụ ahịa n’ebe oyi na-atụ.
- **Mmelite:** Zcash na-aga n’ihu na-agbanwe. Lelee isi mmalite gọọmentị maka mgbanwe netwọk.

## Ibe ndị metụtara ya

- [Zcash Pool Ịgụpụta](/using-zcash/zcash-mining-pools) — ndepụta pool na ntụnyere ha
- [Zcash Iwu Ego](/zcash-tech/zcash-monetary-policy) — ụgwọ block na mwepụta
- [E-akpa ego](/using-zcash/wallets) — họrọ e-akpa ego maka ịnata ụgwọ
- [Zebra Full Node](/zcash-tech/zebra-full-node) — rụọ node nke gị
- [minezec.org](https://minezec.org/) — ntuziaka ubi maka ịgụpụta na-elekwasị anya na Nzuzo (n’ụlọ, nke a kwadoro, nke a gbazitere, na pool na-achọghị akaụntụ)
