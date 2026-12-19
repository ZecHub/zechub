<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Nduzi Ịgụpụta [mining]: Iji Ngwaọrụ nke Onwe Gị Sonyere na Pool Ịgụpụta

Tụọ Equihash ASIC (ma ọ bụ GPU maka ntụrụndụ) gị n’ebe pool dị, soro ndị ọzọ na-egwụputa kerịta ọrụ ahụ, ma nata ZEC ugwo mgbe niile kama ichere ọtụtụ afọ ka ịgụpụta otu block naanị gị.

> **Ihe ndị ọzọ a ga-agụ**  
> Maka ntuziaka bara uru ọzọ gbasara Nzuzo [privacy] nke na-ekwu maka ịgụpụta n’ụlọ (gụnyere ọkụ 240 V na iji okpomọkụ ọzọ eme ihe), pool ndị na-achọghị akaụntụ / KYC, ugwo nke e chebere echebe [shielded], ịgụpụta a na-elekọta n’ebe ọzọ, na ịgbazite hashrate, lee [minezec.org](https://minezec.org/). Ọ bụ akụrụngwa nọọrọ onwe ya nke ndị obodo mepụtara.

## Na nkenke

* Zcash na-eji [Equihash](/zcash-tech/equihash) proof of work. ASIC na-achịkwa network ahụ, ya mere GPU bụkarị maka ndị na-eme ya ka ihe ntụrụndụ na ndị na-anwale.
* Ịgụpụta naanị gị anaghị adịkarị achọta block ma ọ bụrụ na ngwaọrụ gị dị obere. Pool na-ejikọta hashrate ma kwụọ gị òkè n’ime block ọ bụla ọ chọtara.
* Ị ga-achọ ihe atọ: Adreesị akpa ego [address] Zcash maka ịnata ugwo, ngwaọrụ ịgụpụta, na sọftụwia ịgụpụta (ma ọ bụ dashboard e wuru n’ime ASIC).
* Ọ bụrụ na pool na-akwado ya, họrọ Adreesị jikọtara ọnụ (`u1…`) maka ugwo nke e chebere echebe. Chebe ugwo Oha [transparent] ozugbo i nwetara ya.
* Pool dị iche na ugwo ha (na-abụkarị 0–3%), usoro ugwo (PPLNS, PPS+, TIDES, wdg.), opekempe ugwo, nkwado ugwo nke e chebere echebe, na ebe sava ha dị.
* Buru ụzọ lelee ma ọ bara uru: ọnụahịa ọkụ eletrik, ọnụahịa ngwaọrụ, na ọnụahịa ZEC na-ekpebi ma ịgụpụta ọ ga-eweta uru.
* Ụzọ dị elu: rụọ node nke Zebra nke gị ma gụọputa site na RPC `getblocktemplate` ya.

## Nkọwa Ndị Dị Mkpa

Ịgụpụta bụ ụzọ e si emepụta block ọhụrụ nke Zcash. Ndị na-egwụputa na-agba ọsọ idozi mgbagwoju anya Equihash; onye mbụ chọtara azịza ziri ezi na-agbakwunye block na-esote ma nweta ụgwọ block ahụ. Ka hashrate ị na-enye na-abawanye, otú ahụ ka ị na-enwekarị mmeri, mana n’ime network nke oge a, otu igwe ịgụpụta nke ụlọ agaghị enwekarị mmeri n’onwe ya.

Pool ịgụpụta na-edozi nsogbu ahụ. Pool na-enye onye ọ bụla na-egwụputa obere ọrụ a na-akpọ shares. Share ọ bụla a nabatara na-egosi na i nyere hashrate. Mgbe onye ọ bụla nọ na pool chọtara block, a na-ekewa ụgwọ ahụ dịka shares si dị, a na-akwụkwa gị ozugbo nguzozi gị gafere opekempe pool ahụ.

Ntọala ahụ nwere akụkụ ise, a ga-akọwakwa ha n’usoro n’okpuru:

1. Adreesị akpa ego a ga-eji nata ugwo.
2. Ngwaọrụ: tumadi ASIC Equihash (GPU bụ naanị maka ntụrụndụ/nnwale).
3. Pool (enwere nhọrọ ndị chọrọ akaụntụ na ndị na-achọghị).
4. Sọftụwia ịgụpụta e tụrụ aka n’ihe nkesa stratum nke pool, ebe `YOUR_ADDRESS.WORKER_NAME` bụ aha njirimara.
5. Nlekota: shares a nabatara, hashrate, okpomọkụ, na nguzozi a na-akwụbeghị.

## Okwu Mmalite

Zcash (ZEC) bụ ego dijitalụ na-elekwasị anya na Nzuzo, nke na-eji algọridim proof-of-work Equihash maka ịgụpụta. Ịgụpụta Zcash gụnyere iji ike kọmputa dozie nsogbu mgbakọ na mwepụ siri ike, kwado Azụmahia [transaction], ma chebe network iji nweta ụgwọ ZEC. N’ihi na ogo ihe isi ike network ahụ dị elu, a naghị atụ aro ka ọtụtụ ndị ọrụ gụọputa naanị ha. Ịbanye na pool ịgụpụta bụ ụzọ kacha mma isi nweta ụgwọ mgbe niile site n’ijikọta ike hash gị na nke ndị ọzọ.

Nduzi a na-elekwasị anya n’ịgụpụta Zcash site n’iji ngwaọrụ nke onwe gị. ASIC na-arụ ọrụ nke ọma karịa GPU. Jiri ngwá ọrụ dị ka [WhatToMine](https://whattomine.com/) ma ọ bụ ihe mgbako [minezec.org](https://minezec.org/calculator/) lelee uru ọ ga-eweta, n’ihi na ọnụ ahịa ọkụ eletrik, ọnụ ahịa ngwaọrụ, na ọnụahịa ZEC niile na-agbanwe nsonaazụ ya. Ịgụpụta nwere ike ghara ịba uru nye ụfọdụ ndị; nyochaa iwu mpaghara unu na ọnụego ike eletrik.

### Oge block na ụgwọ

NU7 mere ka ZIP 218 rụọ ọrụ, nke mere ka oge block e zubere dị mkpụmkpụ site na sekọnd 75 ruo sekọnd 25 (block 3,456 kwa ụbọchị), ma debe ụgwọ a na-emepụta na block ọ bụla na 0.52083333 ZEC. N’ime ụgwọ a, 80% na-aga n’aka onye na-egwụputa (~0.4167 ZEC), 12% na-aga n’ego ndị ji mkpụrụ ego na-achịkwa, 8% na-agakwa Zcash Community Grants. Ego a na-ewepụta kwa ụbọchị ka dị ihe dịka otu ọ dị na mbụ NU7 n’ihi na block na-abịa ugboro atọ karịa. Oge halving bụ block 5,040,000. Lee [Zcash Iwu gbasara ego](/zcash-tech/zcash-monetary-policy) maka usoro zuru ezu.

Nye onye na-egwụputa, nke a pụtara na block na shares pool na-abịakarị karịa, ma ụgwọ nke ọ bụla na-adị ntakịrị. Òkè ụgwọ kwa ụbọchị ị tụrụ anya ya ka na-adabere na hashrate gị ma e jiri ya tụnyere nke network niile.

## Ihe A Chọrọ

### Ngwaọrụ

**Ịgụpụta ASIC (a na-atụ aro):**

- ASIC ndị dakọtara na Equihash dị ka Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) ma ọ bụ ụdị Z15 ndị e mepụtara na mbụ.
- ASIC Equihash buru ibu nke oge a na-achọkarị eriri ọkụ 200–240 V nke ekenyere ha (dị ka nke igwe nkụ uwe). Hazie maka ibu ọkụ na-aga n’ihu na ntinye eletrik kwesịrị ekwesị.
- Igwe ndị a na-eme mkpọtụ nke ukwuu (~75 dB) ma na-emepụta oke okpomọkụ. Ha dabara maka ebe pụrụ iche dịka ebe a na-adọba ụgbọala, ebe a na-arụ ọrụ aka, ma ọ bụ n’èzí. N’ọnwa oyi, a pụrụ iji okpomọkụ ha kpoo ime ụlọ.
- Zụrụ n’ebe ndị a pụrụ ịtụkwasị obi. A ka na-emepụta igwe ọhụrụ dị obere ma na-eji obere ọkụ maka ụlọ; nyochaa nkọwa ha tupu ịzụta.

**Ịgụpụta GPU (naanị maka ntụrụndụ / nnwale):**

- GPU NVIDIA ma ọ bụ AMD nwere opekata mpe 4 GB VRAM (dịka RTX 3060 ma ọ bụ nke yiri ya).
- Ọ naghị arụ ọrụ nke ọma dịka ASIC. Igwe nwere ọtụtụ GPU nwere ike iru hashrate ụfọdụ, mana ha anaghị asọ mpi n’uru.
- Ọ chọrọ motherboard dabara adaba, PSU zuru ezu, na sistemụ jụrụ oyi dị mma.

**N’ozuzu:** Ịntanetị kwụsiri ike na kọmputa maka ịtọlite na nlekota. ASIC na-achịkwa network ahụ.

### Sọftụwia

- **Sistemụ arụmọrụ:** Windows 10/11 ma ọ bụ Linux (a na-atụ aro Ubuntu ka ọ kwụsie ike).
- **Sọftụwia ịgụpụta:**
  - Maka ASIC: Jiri firmware/dashboard e wuru n’ime ya nke ụlọ ọrụ mepụtara (dịka web interface nke Bitmain).
  - Maka GPU: lolMiner (na-akwado AMD/NVIDIA), GMiner, ma ọ bụ miniZ (nke lekwasịrị anya na NVIDIA). Budata ya na ebe nchekwa GitHub gọọmentị (dịka github.com/Lolliedieb/lolMiner-releases).
- **E-akpa ego:** E-akpa ego Zcash iji nata ugwo. Ndị a ka a na-atụ aro:
  - Nke e chebere echebe / jikọtara ọnụ: ZODL Wallet, Zingo (ekwentị/Desktop), Zkool (ekwentị/desktop).
  - Họrọ Adreesị jikọtara ọnụ (`u1…`) maka ugwo nke e chebere echebe ma ọ bụrụ na pool na-akwado ya.
  - Adreesị Oha (`t1…`) dị mfe iji, mana ha anaghị enye Nzuzo nke ukwuu — chebe ego ahụ ozugbo.
  - Budata na [wallets](/using-zcash/wallets). Debe Mkpuru mgbake gị n’ebe nchekwa.

### Ihe Ndị Ọzọ

- **Eletrik:** Jiri nlezianya gbakọọ ọnụ ahịa ya. Z15 Pro na-eji ~2.8 kW n’ihu na-aga n’ihu.
- **Antivirus:** Gbanyụọ ya mgbe ị na-ahazi ihe, n’ihi na ọ nwere ike ịkọwa ngwanrọ ndị na-egwụputa dịka ihe iyi egwu.
- **Ihe gbasara Nzuzo:** Mkpụrụ ego a gụpụtara ọhụrụ enweghị akụkọ ihe mere eme ịzụta na on-chain. Ihe ndị na-egosi ihe mere n’èzí chain (ndekọ ịzụta ngwaọrụ, ụgwọ ọkụ eletrik, Adreesị IP e ji jikọọ na pool) ka nwere ike ịdị. Ọ bụrụ na o kwe omume, họrọ pool na-achọghị akaụntụ na ugwo nke e chebere echebe.

## Ntuziaka Nzọụkwụ Nzọụkwụ Maka Ịbanye na Pool Ịgụpụta

### Nzọụkwụ 1: Hazie E-akpa Ego Zcash Gị

1. Budata ma wụnye e-akpa ego site na webụsaịtị gọọmentị Zcash [wallets](/using-zcash/wallets).
2. Mepụta e-akpa ego ọhụrụ ma debe Mkpuru mgbake gị n’ebe nchekwa.
3. Mepụta Adreesị nnata. Ọ bụrụ na pool na-akwado ya, họrọ Adreesị jikọtara ọnụ (`u1…`) maka ugwo nke e chebere echebe. Dee ya.
4. Ọ bụrụ na ị na-eji Adreesị Oha (`t1…`), jiri ya naanị maka ịgụpụta ma chebe ego ahụ ozugbo.

### Nzọụkwụ 2: Kwadebe Ngwaọrụ Gị

**Maka ASIC:**

1. Jikọọ ASIC na eriri ọkụ 200–240 V dabara adaba na Ethernet.
2. Chọta Adreesị IP ya site n’iji ihe nyocha network ma ọ bụ ngwá ọrụ ụlọ ọrụ mepụtara.
3. Banye na web dashboard (aha njirimara na paswọọdụ mbụ na-abụkarị root/root — gbanwee ha).

**Maka GPU (naanị maka ntụrụndụ):**

1. Wụnye GPU n’ime PC gị ma melite driver (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ọ bụrụ na ị ma ihe ị na-eme, bulie ọsọ elekere ya (jiri MSI Afterburner mee ka ọ kwụsie ike; gbalịa +100-200 core clock, -500 memory ka ọ rụọ ọrụ nke ọma).

> **Ịdọ aka ná ntị:** Gbaa mbọ hụ na ikuku na-agafe nke ọma. Ịgụpụta na-emepụta oke okpomọkụ. Malite n’obere ihe iji nwalee.

### Nzọụkwụ 3: Họrọ Pool Ịgụpụta ma Sonyere Ya

Pool ịgụpụta na-ekesa ọrụ ma na-ekekọrịta ụgwọ dabere na hashrate i nyere. Họrọ ya dabere na ugwo (na-abụkarị 0–3%), usoro ugwo, opekempe ugwo, nkwado ugwo nke e chebere echebe/jikọtara ọnụ, ebe sava dị (latency dị ala), ntụkwasị obi, na ma ọ chọrọ akaụntụ ma ọ bụ KYC.

**Pool ndị obodo na-eji.** Ugwo, opekempe ugwo, na iwu na-agbanwe — kwenye na ha na webụsaịtị pool ọ bụla:

- **2Miners** (zec.2miners.com): ugwo ~1%, PPLNS (enwere nhọrọ solo), anaghị achọ ndebanye aha.
- **F2Pool** (zec.f2pool.com): ụdị PPS+, na-akwado mkpụrụ ego dị iche iche.
- **ViaBTC** (zec.viabtc.com): nhọrọ PPS+/PPLNS, sava dị n’ụwa niile.
- **AntPool** (zec.antpool.com): jikọtara na Bitmain, dabara maka ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Pool ịgụpụta Zcash ọkachamara nke Foundry Digital. Ọ na-eji ugwo PPLNS, na-enye ụzọ doro anya iji soro ụgwọ na nkwado ruru ogo ụlọ ọrụ. Ọ kacha dabara maka ndị na-egwụputa ASIC nke ụlọ ọrụ na ndị buru ibu; ọ chọrọ nkwenye akaụntụ.
- **Luxor**: Pool guzosiri ike nwere nhọrọ FPPS.
- **Sovright** (mining.sovright.com): Pool Zcash e wuru n’elu Stratum V2, nke na-arụ ọrụ dịka public testnet. Enweghị ugwo ZEC dị ugbu a, ya mere were ya dịka ụzọ isi nwalee nhazi gị, ọ bụghị ebe ị ga-enweta ego. Lee ngalaba pụrụ iche dị n’okpuru maka nkọwa.
- Ndị ọzọ: Kryptex Pool, Sluicey, na obere nhọrọ ndị na-achọghị akaụntụ.

Maka ndepụta e lekwasịrị anya na Nzuzo, nke na-ebute pool na-achọghị akaụntụ / KYC ụzọ (gụnyere nhọrọ nwere coinbase nke e chebere echebe ma ọ bụ ugwo `u1`), lee [minezec.org/pools](https://minezec.org/pools/). Ọ bụrụ na o kwe omume, họrọ pool ndị pere mpe iji kwado decentralized. Na-enyocha mgbe niile stratum endpoint, ugwo, na iwu ugwo dị ugbu a na webụsaịtị pool n’onwe ya.

1. Gaa na webụsaịtị pool (ma ọ bụ dee Adreesị stratum ma ọ bụrụ na ọ bụ pool na-achọghị akaụntụ).
2. Mepụta akaụntụ ma ọ bụrụ na achọrọ ya, ma ọ bụ jiri Adreesị akpa ego gị ozugbo.
3. Tinye Adreesị akpa ego Zcash gị maka ugwo.
4. Dee sava stratum na ọdụ ụgbọ mmiri pool maka mpaghara gị.

### Nzọụkwụ 4: Wụnye ma Hazie Sọftụwia Ịgụpụta

**Maka ASIC (ọmụmaatụ: Bitmain Antminer):**

1. Banye na web dashboard.
2. Gaa na Miner Configuration.
3. Tinye nkọwa pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (ma ọ bụ endpoint pool tụrụ aro)
   - Aha njirimara: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Paswọọdụ: `x` (ma ọ bụ dịka pool si kọwaa)
4. Chekwaa ma malitegharịa miner ahụ.

**Maka GPU (ọmụmaatụ: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Dochie `YOUR_WALLET_ADDRESS` na Adreesị ZEC gị ma họrọ aha worker. Jiri sava mpaghara ma ọ bụrụ na ha dị (dịka `eu.zec.2miners.com:1010`).

**Maka sọftụwia ndị ọzọ (dịka GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Nnwale:** Gbaa ya nkeji 10–15; lelee console maka shares a nabatara na hashrate.

### Nzọụkwụ 5: Malite Ịgụpụta ma Nyochaa Ya

1. Mepee miner ahụ: ọ ga-ejikọ na pool ma malite izipu shares.
2. Nyochaa site na:
   - Dashboard pool (maka pool na-achọghị akaụntụ, chọọ site na Adreesị akpa ego): hashrate, nguzozi a na-akwụbeghị, na ndekọ.
   - Console sọftụwia ma ọ bụ dashboard ASIC: njehie, okpomọkụ (debe ya n’ime oke ụlọ ọrụ setịpụrụ).
   - Ngwá ọrụ: Jiri HiveOS ma ọ bụ SimpleMining OS maka ijikwa igwe ịgụpụta n’ebe dị anya.
3. Ugwo: Ọtụtụ pool na-akwụ ozugbo i ruru opekempe (dịka 0.05 ZEC). Lelee iwu pool.

### Nlekota Pool Foundry Zcash

Maka ndị ọrụ Pool Foundry Zcash:

- Nyochaa ọrụ miner site na dashboard pool Foundry.
- Lelee:
  - Workers na-arụ ọrụ
  - Hashrate a kọrọ
  - Shares a nabatara
  - Ụgwọ e mere atụmatụ
  - Ọnọdụ ugwo

N’ihi na Foundry na-eji ụdị ụgwọ PPLNS, ụgwọ ịgụpụta na-adabere na shares i nyere n’oge a na-eji agbakọ ụgwọ pool, ọ bụghị naanị hashrate ozugbo.

Ụzọ nlekota a na-atụ aro:

- Tụnyere hashrate dashboard ASIC na hashrate Foundry kọrọ.
- Nyochaa shares a jụrụ, shares oge ha agafeela, ma ọ bụ nsogbu njikọ.
- Mee ka njikọ network kwụsie ike, n’ihi na nkwụsị ọrụ na-ebelata shares e zigara na ụgwọ ị nwere ike inweta.

## Ụzọ Ndị Ọzọ Isi Nweta Hashrate

- **Ịgụpụta a na-elekọta n’ebe ọzọ:** Ị nwe igwe ahụ; ebe ọrụ na-elekọta ọkụ, jụrụ oyi, na ọtụtụ mgbe nrụzi. Ị ka na-ahọrọ pool na Adreesị ugwo. Lee [minezec.org hosted mining](https://minezec.org/hosting/).
- **Ịgbazite hashrate:** Gbazite hashrate Equihash n’ebe a na-ere ya ma tụọ ya n’ebe pool dị. Ị gaghị achọ ebe ị ga-edebe ngwaọrụ, mana ọnụ ahịa nwere ike ịkarị ego ị ga-enweta, ọnụahịa ya na-agbanwekwa. Lee [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Pool Testnet na Network Relay

Sovright (sovright.com) na-arụ pool ịgụpụta Stratum V2 na network relay block dị iche. Ha na-arụ ọrụ dị iche iche, ya mere a kọwara ha iche n’okpuru.

### Pool Ịgụpụta (mining.sovright.com)

Pool Sovright na-arụ ọrụ na public Zcash testnet (NU6, Stratum V2), ọ bụghị mainnet. Testnet anaghị akwụ ezigbo ZEC. Jiri ya nwalee nhazi miner gị, ọ bụghị iji nweta ego.

- Ị gaghị achọ akaụntụ iji malite. Tụọ miner CPU ma ọ bụ ASIC Equihash n’ebe pool dị, shares gị ga-apụta na dashboard dị ndụ.
- Sovright na-ebipụtakwa proxy Stratum V2 nwere open source maka ndị na-egwụputa chọrọ ịhọrọ block template nke ha kama iji naanị ọrụ pool nyere:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Tụọ miner gị n’ebe proxy dị kama ijikọ ya na pool ozugbo:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  jiri aha worker dịka `yourname.rig1`.

- Ibe transparency nke Sovright na-ekwu na amụma ya bụ …itinye ha niile… maka Azụmahia ndị e chebere echebe, n’adịghị ka ụfọdụ pool na-ewepụ ha. A na-enye block ọ bụla attestation e binyere aka ka e wee nwee ike ịlele amụma ahụ n’onwe ya.
- Mepụta akaụntụ na mining.sovright.com (Google ma ọ bụ jiri email banye) ka i soro workers nke gị kama iji data ihe atụ dị na dashboard.

### Network Relay (relay.sovright.com)

Sovright na-arụkwa network relay block ọha na Zcash mainnet. Mgbe pool chọtara block, ọsọ block ahụ si erute akụkụ ndị ọzọ nke network na-ekpebi ugboro ole a ga-ahapụ ya ka ọ bụrụ orphan; nke pụtara na ọ meriri n’ọsọ mgbasa ma ụgwọ ya efuo. Relay na-eziga block gafee mpaghara anọ site n’iji compact block relay na forward error correction.

Dashboard ọha na-egosi ihe na-eme ozugbo: mpaghara ejikọrọ na relay na-ahụ block ọhụrụ n’ime ihe na-erughị ọkara oge gossip peer-to-peer nkịtị na-ewe, dashboard ahụ na-esokwa orphan rate network dị ugbu a.

Nke a bụ akụrụngwa maka ndị na-arụ pool, ọ bụghị maka ndị na-egwụputa n’otu n’otu. Ebe nchekwa mining-infra open source nke Sovright na-akọwa submitblock relay gateway a na-eji eziga block a chọtara n’ime mesh ngwa ngwa karịa P2P nkịtị. Iji jikọọ, kpọtụrụ Sovright ozugbo (support@sovright.com) maka Adreesị relay peer na igodo nyocha.

## Ịgwụputa [mining] megide Zebra node nke gị

Ihe niile dị n’elu na-eme ka onye na-egwụputa [miner] gị rụọ ọrụ n’elu pool onye ọzọ. Ụzọ nke ọzọ bụ ịrụ node nke gị ma mee ka ngwanrọ ịgwụputa gị rịọ ya maka ọrụ. Ebe ọ bụ na zcashd kwụsịrị ọrụ na 18 July 2026, nke a pụtara [Zebra](/zcash-tech/zebra-full-node), node isiokwu a na-atụle.

Ọrụ Zebra dị ntakịrị ma doo anya: ọ na-ewu ndebiri block ma nabata block ndị e doziri site na interface RPC ya. Ngwanrọ ịgwụputa na-arụ ọrụ hashing, ebe ikesa ụgwọ ọrụ n’etiti ọtụtụ ndị na-egwụputa bụ ọrụ ngwanrọ pool. Ma ịgwụputa naanị gị ga-achọta block ma ọ bụ na ọ gaghị achọta ya dabere n’oke hash rate network nke ị nwere, nke isiokwu a anaghị anwa ịkọwa. Ọ bụ ya mere mmeghe nke ibe a anaghị atụ aro ịgwụputa naanị gị nye ọtụtụ ndị ọrụ.

Nzọụkwụ ndị a na-agbaso ibe abụọ nke Zebra Book, [Mining Zcash with Zebra](https://zebra.zfnd.org/user/mining.html) na [Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html), dịka ha dị na 8 October 2026. Aha igodo na ntọala ndabara na-agbanwe n’etiti mwepụta dị iche iche, ya mere lelee Book tupu ịdabere na otu n’ime ha.

### Tọọ Adreesị akpa ego na-enweta ụgwọ ọrụ ahụ

Mepụta faịlụ nhazi nwere ntọala ndabara, wee dezie ya:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

A chọrọ Adreesị akpa ego onye na-egwụputa ([Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra na-anabata Adreesị Oha P2PKH ma ọ bụ P2SH, Adreesị Sapling, ma ọ bụ Unified Address. Maka Unified Address nwere ihe karịrị otu receiver, Book na-ekwu na Zebra na-akwụ otu receiver, …na-ahọrọ Orchard, emesịa Sapling, emesịa Oha….

Igodo nhọrọ abụọ na-abanye n’otu ngalaba `[mining]`:

| Igodo | Ihe ọ na-eme | Oke |
|---|---|---|
| `extra_coinbase_data` | Na-agbakwunye mkpado ọha, dịka aha pool, na ntinye coinbase nke block ọ bụla ị na-egwụputa, mgbe akara nke Zebra n’onwe ya gasịrị ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Ọ bụrụ na ọ gafee nke ahụ, …Zebra jụrụ ịmalite… |
| `miner_memo` | Na-ejikọta memo nke e chebere echebe na nsonaazụ ụgwọ ọrụ. N’adịghị ka `extra_coinbase_data`, ọ bụghị nke ọha: naanị onye nwere viewing key maka Adreesị akpa ego na-anata ya nwere ike ịgụ ya ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Ọ na-arụ ọrụ naanị mgbe ụgwọ ọrụ gara n’aka receiver nke e chebere echebe. Maka Adreesị akpa ego Oha, ọ …anaghị arụ ọrụ n’ụzọ a na-ahụghị anya… |

### Mepee ọdụ ụgbọ mmiri RPC

Ngwanrọ ịgwụputa na-agwa Zebra okwu site na JSON-RPC, nke na-anọghị n’ọrụ ruo mgbe i nyere ya Adreesị ọ ga-ege ntị na ya ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 bụ ọdụ ụgbọ mmiri RPC a na-ejikarị na Mainnet. `127.0.0.1` na-eme ka ọdụ ụgbọ mmiri ahụ nwee ike iru naanị site n’otu igwe ahụ.

Kemgbe Zebra 2.0.0, cookie na-echebe ọdụ ụgbọ mmiri RPC, usoro yiri nke zcashd ji. Zebra na-ede cookie ahụ mgbe endpoint RPC malitere, na-ehichapụkwa ya mgbe ọ kwụsịrị. Na ndabara, faịlụ ahụ dị na ndekọ cache nke Zebra, dịka `/home/user/.cache/zebra/.cookie` na Linux, ma nwee otu ahịrị:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` na-akwaga faịlụ ahụ. `rpc.enable_cookie_auth = false` na-ewepụ nlele ahụ, ya na naanị ụzọ nyocha ikike nke ọdụ ụgbọ mmiri RPC nwere: ihe ọ bụla nwere ike iru ọdụ ụgbọ mmiri ahụ nwere ike ịkpọ ya.

### Malite Zebra ma hapụ ya ka ọ mekọrịta

```bash
zebrad
```

Zebra na-agụ nhazi site n’ebe ndabara. Nyefee `-c /path/to/zebrad.toml` ka i jiri faịlụ ọzọ. Chere ka mmekọrịta ahụ gwụ. Ndekọ ahụ na-egosi `sync_percent=100.000%` mgbe ọ gwụchara ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) na-akọ gbasara ngwaike na ohere diski.

### Nyochaa ya site na getblocktemplate

`getblocktemplate` bụ oku ngwanrọ ịgwụputa na-eme iji nweta ọrụ, ya mere ọ bụkwa nnwale kacha ngwa ngwa ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Tinye ọdịnaya faịlụ cookie gị n’ọnọdụ `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Nhazi na-arụ ọrụ na-eweghachi ihe `result` nwere mpaghara onye na-egwụputa chọrọ, gụnyere `previousblockhash`, `coinbasetxn`, `target` na `height`. Ọ bụrụ na i tọọ `extra_coinbase_data`, Book kọwara otu esi achọta mkpado gị na `coinbasetxn.data`.

### Tụọ ngwanrọ ịgwụputa gị aka n’ebe ọ nọ

Nye ngwanrọ ịgwụputa ma ọ bụ pool gị endpoint RPC, `127.0.0.1:8232`, yana aha njirimara na paswọọdụ sitere na cookie. Book na-ekwu na Zebra …na-akwado usoro RPC achọrọ iji rụọ ọtụtụ ngwanrọ pool ịgwụputa… ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Ihe abụọ Book kwuru tupu ị họrọ ngwanrọ:

- **s-nomp bụ naanị maka nnwale.** Book kpọrọ nhazi s-nomp ya …nke a ka na-anwale… ma kwuo na s-nomp …adịghị dakọtara na NU5, ya mere agbanyụrụ ụfọdụ ọrụ ịgwụputa…. Ntuziaka [Testnet guide](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ya gbakwụnyere na s-nomp …emelitebeghị ya n’ụzọ gọọmentị maka NU5 ma ọ bụ network upgrade ndị sochirinụ… ma duzie ndị na-egwụputa maka iji ya eme ihe n’ezie gaa na ngwanrọ pool na-akwado network upgrade ndị dị ugbu a.
- **Zebra na-abịa na nchịkọta ngwanrọ dị njikere iji.** Ebe nchekwa Zebra nwere nhazi Compose Docker na [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) nke na-amalite Zebra na pool ịgwụputa, ma ọ bụrụ na i rịọ ya, onye na-egwụputa CPU. Pool dị na ya bụ s-nomp, ọ na-amalitekwa na Testnet ma ọ bụrụ na ị gbanweghị ya, ya mere were ya dịka ụzọ isi mụta akụkụ dị iche iche na-arụkọ ọrụ.

### Ụzọ Docker

Ụzọ kacha dị mkpụmkpụ dị na Book bụ image `zfnd/zebra` Docker, ebe a na-enyefe Adreesị na ọdụ ụgbọ mmiri RPC dịka environment variable ([Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Iwu dị n’okpuru bụ nke Book nwere otu mgbanwe: ọ na-ebipụta ọdụ ụgbọ mmiri RPC naanị n’Adreesị loopback nke host, ka igwe ndị ọzọ ghara iru ya.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Nke a na-amalite node Mainnet, na-ebipụta ọdụ ụgbọ mmiri P2P (8233) na host Docker, ma na-eme ka ọdụ ụgbọ mmiri RPC (8232) ruo naanị site na host n’onwe ya. Bipụta cookie ahụ site na:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Debe `0.0.0.0` na `ZEBRA_RPC__LISTEN_ADDR`.** Nke ahụ bụ Adreesị Zebra na-ege ntị na ya n’ime container. Docker na-ebuga ọdụ ụgbọ mmiri e bipụtara gaa na network interface nke container n’onwe ya, ya mere Zebra na-ege ntị na `127.0.0.1` n’ime container agaghị anata njikọ ahụ, ọbụna site na host. `127.0.0.1:` dị n’ihu `-p` bụ ihe na-eme ka ọdụ ụgbọ mmiri ahụ ghara ịbanye na network.
- **Iwu dị na Book** na-ebipụta ọdụ ụgbọ mmiri RPC site na `-p 8232:8232`, nke na-emepe ya na network interface niile nke host.
- **Iji mụọ ọrụ na Testnet**, tinye `-e ZEBRA_NETWORK__NETWORK="Testnet"`, tọọ `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, bipụta `-p 18233:18233` na `-p 127.0.0.1:18232:18232`, ma nye Adreesị Testnet. Adreesị Mainnet na-egbochi Zebra ịmalite na Testnet, otu ahụkwa n’ụzọ megidere ya.

Ịkwụ ndị na-egwụputa ụgwọ na ijikwa e-akpa ego anọghị n’ime ngalaba a. Maka akụkụ e-akpa ego, lee [Zallet](/zcash-tech/zallet).

## Ndụmọdụ na Omume Kachasị Mma

- **Uru a ga-enweta:** Jiri ihe mgbako (WhatToMine, ihe mgbako [minezec.org](https://minezec.org/calculator/)). Ọnụọgụ na-agbanwe dabere na ọnụahịa ZEC, hash rate network, na ọnụego ọkụ eletrik. Z15 Pro bụ igwe a na-eji ugbu a dịka ntụaka maka atụmatụ.
- **Nzuzo:** Họrọ Adreesị unified (`u1…`) na pool ndị na-achọghị akaụntụ. Chebe ụgwọ a kwụrụ na Adreesị Oha ozugbo. Zere iji otu Adreesị ahụ eme ihe ugboro ugboro.
- **Nchekwa:** Jiri paswọọdụ siri ike; mee ka 2FA rụọ ọrụ na pool/e-akpa ego. Ekekọrịtala igodo nzuzo ma ọlị. Gbanwee nzere ASIC ndabara.
- **Ịdozi nsogbu:** Ọ bụrụ na enweghị shares, lelee firewall, antivirus, ma ọ bụ nhazi na-ezighi ezi. Soro nzukọ dịka [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ma ọ bụ Reddit r/zec.
- **Nlekota:** Tulee hash rate dashboard ASIC na hash rate pool kọrọ. Nyochaa shares ndị a jụrụ ma ọ bụ nke oge ha gafere. Nọgide na-enwe njikọ kwụsiri ike.
- **Gbasara gburugburu ebe obibi:** Ịgwụputa na-eji ike; jiri isi iyi ume ọhụrụ ma ọ bụrụ na o kwere omume. Iji okpomọkụ ahụ ọzọ nwere ike belata ụfọdụ ọnụ ahịa n’ebe ihu igwe na-ajụ oyi.
- **Mmelite:** Zcash na-aga n’ihu na-agbanwe. Lelee isi mmalite gọọmentị maka mgbanwe network.

## Ibe ndị metụtara ya

- [Zcash Mining Pools](/using-zcash/zcash-mining-pools) — ndepụta pool na ntụnyere ha
- [Zcash Monetary Policy](/zcash-tech/zcash-monetary-policy) — ụgwọ block na mwepụta ego
- [Wallets](/using-zcash/wallets) — họrọ e-akpa ego maka ịnata ụgwọ
- [Zebra Full Node](/zcash-tech/zebra-full-node) — rụọ node nke gị
- [minezec.org](https://minezec.org/) — ntuziaka ubi maka ịgwụputa na-elekwasị anya na Nzuzo (n’ụlọ, nke a na-elekọta, nke a na-akwụ ụgwọ iji gbazite, na pool ndị na-achọghị akaụntụ)
