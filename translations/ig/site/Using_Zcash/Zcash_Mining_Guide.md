<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# Zcash Nduzi Ịgwụputa: Ịbanye na Mining Pool site na Iji Ngwaọrụ Onwe Gị

Tụnye Equihash ASIC (ma ọ bụ GPU ị ji eme ntụrụndụ) gị na pool, soro ndị ọzọ na-egwụputa kesaa ọrụ ahụ, ma nata ZEC ụgwọ a na-akwụ mgbe niile kama ichere ọtụtụ afọ ka ị gwụpụta block naanị gị.

> **Ihe ndị ọzọ ị ga-agụ**  
> Maka ntuziaka bara uru ọzọ lekwasịrị anya na Nzuzo nke na-ekwu maka ịgwụputa n'ụlọ (gụnyere ọkụ eletrik 240 V na iji okpomọkụ eme ihe ọzọ), pool na-achọghị akaụntụ / KYC, ụgwọ a na-akwụ n'ụdị nke e chebere echebe, ịkwụ ụgwọ maka ịgwụputa n'ebe ọzọ, na ịgbazite hashrate, lee [minezec.org](https://minezec.org/). Ọ bụ akụrụngwa obodo nwere onwe ya.

## TL;DR

* Zcash na-eji [Equihash](/zcash-tech/equihash) proof of work. ASIC na-achịkwa network ahụ, ya mere GPU bụkarị maka ndị na-eme ntụrụndụ na nnwale.
* Ịgwụputa naanị gị anaghị achọtakarị block ma ọ bụrụ na ị nwere obere ngwa. Pool na-achịkọta hashrate, ma na-akwụ gị otu akụkụ nke block ọ bụla ọ chọtara.
* Ị chọrọ ihe 3: Adreesị akpa ego Zcash maka ịnata ụgwọ, ngwa ịgwụputa, na ngwanrọ ịgwụputa (ma ọ bụ dashboard e wuru n'ime ASIC).
* Họrọ Adreesị jikọtara ọnụ (`u1…`) maka ụgwọ nke e chebere echebe mgbe pool na-akwado ha. Chebe ụgwọ Oha ngwa ngwa.
* Pool dị iche n'ihe gbasara ugwo (nke na-adịkarị 0–3%), usoro ịkwụ ụgwọ (PPLNS, PPS+, TIDES, wdg.), obere ụgwọ kacha nta, nkwado maka ụgwọ nke e chebere echebe, na ebe sava dị.
* Buru ụzọ lelee ma ịgwụputa ọ ga-aba uru: ọnụ ahịa ọkụ eletrik, ọnụ ahịa ngwa, na ọnụ ahịa ZEC na-ekpebi ma ịgwụputa ga-eweta uru.
* Ụzọ dị elu: gbaa node Zebra nke gị ma gwụpụta site na iji RPC `getblocktemplate` ya.

## Nkọwa Ndị Dị Mkpa

Ịgwụputa bụ otú e si emepụta block ọhụrụ nke Zcash. Ndị na-egwụputa na-asọmpi idozi nsogbu mgbakọ na mwepụ Equihash; azịza mbụ ziri ezi na-agbakwunye block na-esote ma nweta ụgwọ block ahụ. Ka hashrate ị na-enye na-abawanye, otú ahụ ka ị na-enwekarị ohere imeri, ma n’ihu network nke taa, otu ngwa ịgba n’ụlọ ga-adịkarịchaghị emeri n’onwe ya.

Pool na-edozi nsogbu ahụ. Pool na-enye onye ọ bụla na-egwụputa obere ọrụ a na-akpọ shares. Share ọ bụla a nabatara na-egosi na ị nyere hashrate. Mgbe onye ọ bụla nọ na pool chọtara block, a na-ekewa ụgwọ ahụ dịka shares si dị, a na-akwụkwa gị na akpaghị aka mgbe ego fọdụrụ na akaụntụ gị gafere obere ego kacha nta pool setịpụrụ.

Ntọala a nwere akụkụ 5, nke a kọwara otu otu n'okpuru:

1. Adreesị akpa ego iji nata ụgwọ.
2. Ngwaọrụ: tumadi ASIC Equihash (GPU bụ naanị maka ntụrụndụ/nnwale).
3. Pool (enwere nhọrọ chọrọ akaụntụ na nke na-achọghị).
4. Ngwanrọ ịgwụputa ejikọrọ na sava stratum pool, ebe `YOUR_ADDRESS.WORKER_NAME` bụ aha njirimara.
5. Nlekota: shares a nabatara, hashrate, okpomọkụ, na ego a na-akwụbeghị.

## Okwu Mmalite

Zcash (ZEC) bụ cryptocurrency lekwasịrị anya na Nzuzo nke na-eji algọridim proof-of-work Equihash maka ịgwụputa. Ịgwụputa Zcash gụnyere iji ike mgbakọ nke kọmputa dozie nsogbu mgbakọ na mwepụ dị mgbagwoju anya, kwado Azụmahia, ma chekwaa network iji nweta ụgwọ ZEC. N'ihi na network ahụ siri ike ịgwụpụta na ya, anaghị atụ aro ka ọtụtụ ndị ọrụ gwụpụta naanị ha. Ịbanye na mining pool bụ ụzọ kacha mma isi nweta ụgwọ mgbe niile site n'ijikọta hash power gị na nke ndị ọzọ.

Nduzi a lekwasịrị anya n'ịgwụputa Zcash site n'iji ngwa nkeonwe. ASIC na-arụ ọrụ nke ọma karịa GPU nke ukwuu. Lelee ma ịgwụputa ọ ga-aba uru site na iji ngwá ọrụ dịka [WhatToMine](https://whattomine.com/) ma ọ bụ ihe mgbako [minezec.org](https://minezec.org/calculator/), n'ihi na ọnụ ahịa ọkụ eletrik, ọnụ ahịa ngwa, na ọnụ ahịa ZEC niile na-agbanwe nsonaazụ ya. Ịgwụputa nwere ike ghara ịba uru nye onye ọ bụla; nyochaa iwu obodo gị na ọnụ ahịa ọkụ eletrik.

### Oge block na ụgwọ

NU7 gbanyere ZIP 218, nke belatara oge e bu n'obi ka block were site na sekọnd 75 ruo sekọnd 25 (block 3,456 kwa ụbọchị) ma debe ụgwọ block na 0.52083333 ZEC. N'ime ụgwọ ahụ, 80% na-aga n'aka onye na-egwụputa (~0.4167 ZEC), 12% na-aga n'ego ndị ji coin na-achịkwa, 8% na-agakwa Zcash Community Grants. Ego a na-ewepụta kwa ụbọchị ka dị ihe dịka ọ dị tupu NU7 n'ihi na block na-abịa ugboro 3 karịa. Oge halving bụ block 5,040,000. Lee [Zcash Iwu Ego](/zcash-tech/zcash-monetary-policy) maka usoro zuru ezu.

Nye onye na-egwụputa, nke a pụtara na block na pool share na-abịa ugboro ugboro, ma ụgwọ nke ọ bụla pere mpe. Otu akụkụ ụgwọ kwa ụbọchị ị na-atụ anya inweta ka dabere na hashrate gị ma e jiri ya tụnyere network niile.

## Ihe Ndị A Chọrọ

### Ngwaọrụ

**Ịgwụputa na ASIC (akwadoro):**

- ASIC dakọtara na Equihash dịka Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) ma ọ bụ ngwa usoro Z15 ndị bu ya ụzọ.
- ASIC Equihash zuru oke nke ugbu a na-achọkarị sekit ọkụ eletrik pụrụ iche nke 200–240 V (dịka nke igwe nkụ uwe). Hazie maka ibu ọkụ eletrik na-aga n'ihu na ntinye ọkụ eletrik kwesịrị ekwesị.
- Igwe ndị a na-eme mkpọtụ nke ukwuu (~75 dB) ma na-ewepụta okpomọkụ dị ukwuu. Ha dabara maka ebe pụrụ iche dịka ebe a na-adọba ụgbọala, ebe ọrụ aka, ma ọ bụ n'èzí. N'oge ọnwa oyi, a pụrụ iji okpomọkụ ahụ kpoo ụlọ.
- Zụta n'aka ndị a pụrụ ịtụkwasị obi. A ka na-emepụta ngwa nta nke na-eji obere ọkụ maka ụlọ; nyochaa nkọwa ha tupu ịzụta.

**Ịgwụputa na GPU (naanị maka ntụrụndụ / nnwale):**

- GPU NVIDIA ma ọ bụ AMD nwere opekata mpe 4 GB VRAM (dịka RTX 3060 ma ọ bụ nke yiri ya).
- Ha anaghị arụ ọrụ nke ọma ka ASIC ma e jiri ya tụnyere. Ngwa nwere ọtụtụ GPU nwere ike inweta hashrate dị ntakịrị, ma ha anaghị asọmpi n'ihe gbasara ị nweta uru.
- Ọ chọrọ motherboard kwesịrị ekwesị, PSU zuru ezu, na sistemụ jụrụ oyi dị mma.

**N'ozuzu:** Ịntanetị kwụsiri ike na kọmputa maka ịtọlite/nlekota. ASIC na-achịkwa network.

### Ngwanrọ

- **Sistemụ arụmọrụ:** Windows 10/11 ma ọ bụ Linux (Ubuntu ka mma maka nkwụsi ike).
- **Ngwanrọ ịgwụputa:**
  - Maka ASIC: Jiri firmware/dashboard e wuru n'ime ngwaọrụ nke onye nrụpụta (dịka interface webụ nke Bitmain).
  - Maka GPU: lolMiner (na-akwado AMD/NVIDIA), GMiner, ma ọ bụ miniZ (lekwasịrị anya na NVIDIA). Budata na ebe nchekwa GitHub gọọmentị (dịka github.com/Lolliedieb/lolMiner-releases).
- **E-akpa ego:** E-akpa ego Zcash iji nata ụgwọ. Ndị akwadoro:
  - Nke e chebere echebe / jikọtara ọnụ: ZODL Wallet, Zingo (Mobile/Desktop), Zkool (mobile/desktop).
  - Họrọ Adreesị jikọtara ọnụ (`u1…`) maka ụgwọ nke e chebere echebe mgbe pool na-akwado ha.
  - Adreesị Oha (`t1…`) dị mfe karị iji, ma Nzuzo ha pere mpe — chebe ha ngwa ngwa.
  - Budata na [wallets](/using-zcash/wallets). Debe Mkpuru mgbake gị n'ebe nchekwa.

### Ihe Ndị Ọzọ

- **Ọkụ eletrik:** Jiri nlezianya gbakọọ ụgwọ ya. Z15 Pro na-eji ~2.8 kW mgbe niile.
- **Antivirus:** Gbanyụọ ya mgbe ị na-edozi ngwa n'ihi na ọ nwere ike ịkọwa ndị na-egwụputa dị ka ihe iyi egwu.
- **Ihe gbasara Nzuzo:** Coin ndị e gwụrụpụta ọhụrụ enweghị akụkọ ịzụta ha na on-chain. Ihe ngosi off-chain (ndekọ ịzụta ngwa, ụgwọ ọkụ eletrik, Adreesị IP e ji jikọọ na pool) ka nwere ike ịdị. Họrọ pool na-achọghị akaụntụ na ụgwọ nke e chebere echebe mgbe o kwere omume.

## Ntuziaka Nzọụkwụ Nzọụkwụ Maka Ịbanye na Mining Pool

### Nzọụkwụ 1: Hazie E-akpa ego Zcash Gị

1. Budata ma wụnye e-akpa ego na webụsaịtị Zcash gọọmentị [wallets](/using-zcash/wallets).
2. Mepụta e-akpa ego ọhụrụ ma debe Mkpuru mgbake gị n'ebe nchekwa.
3. Mepụta Adreesị nnata. Họrọ Adreesị jikọtara ọnụ (`u1…`) maka ụgwọ nke e chebere echebe ma ọ bụrụ na pool na-akwado ya. Dee ya.
4. Ọ bụrụ na ị na-eji Adreesị Oha (`t1…`), jiri ya naanị maka ịgwụputa ma chebe ego ahụ ngwa ngwa.

### Nzọụkwụ 2: Kwadebe Ngwaọrụ Gị

**Maka ASIC:**

1. Jikọọ ASIC na sekit ọkụ eletrik 200–240 V kwesịrị ekwesị na Ethernet.
2. Chọta Adreesị IP ya site na iji ihe nyocha network ma ọ bụ ngwá ọrụ onye nrụpụta.
3. Banye na web dashboard (aha njirimara na paswọọdụ mbụ na-abụkarị root/root — gbanwee ha).

**Maka GPU (ntụrụndụ naanị):**

1. Wụnye GPU n'ime PC gị ma melite drivers (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Mee overclock ma ọ bụrụ na ị ma ya (jiri MSI Afterburner maka nkwụsi ike; gbalịa +100-200 core clock, -500 memory iji belata ọkụ eletrik a na-eji).

> **Ịdọ aka ná ntị:** Hụ na ikuku na-agafe nke ọma. Ịgwụputa na-ewepụta okpomọkụ dị ukwuu. Malite na obere ihe iji nwalee.

### Nzọụkwụ 3: Họrọ ma Sonyere Mining Pool

Mining pool na-ekesa ọrụ ma na-ekekọrịta ụgwọ dịka hashrate ị nyere si dị. Họrọ dabere na ugwo (nke na-abụkarị 0–3%), usoro ịkwụ ụgwọ, obere ụgwọ kacha nta, nkwado nke e chebere echebe/jikọtara ọnụ, ebe sava dị (latency dị ala), ntụkwasị obi, na ma achọrọ akaụntụ ma ọ bụ KYC.

**Pool ndị obodo na-eji.** Ugwo, obere ego kacha nta a na-akwụ, na iwu na-agbanwe — kwenye ha na webụsaịtị pool nke ọ bụla:

- **2Miners** (zec.2miners.com): ugwo ~1%, PPLNS (enwerekwa nhọrọ solo), ndebanye aha adịghị mkpa.
- **F2Pool** (zec.f2pool.com): usoro ụdị PPS+, na-akwado ọtụtụ coin.
- **ViaBTC** (zec.viabtc.com): nhọrọ PPS+/PPLNS, sava zuru ụwa ọnụ.
- **AntPool** (zec.antpool.com): metụtara Bitmain, dabara na ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Mining pool Zcash ọkachamara nke Foundry Digital na-arụ. Ọ na-eji ụgwọ PPLNS, na-enye nlekota ụgwọ Oha na nkwado dị elu maka ụlọ ọrụ. Ọ kacha dabara ndị na-egwụputa ASIC nke ụlọ ọrụ na nke buru ibu; ọ chọrọ nkwenye akaụntụ.
- **Luxor**: Pool ochie a ma ama nwere nhọrọ FPPS.
- **Sovright** (mining.sovright.com): Pool Zcash e wuru na Stratum V2, nke na-arụ ọrụ dịka public testnet. Enweghị ụgwọ ZEC a na-akwụ ugbu a, ya mere were ya dị ka ụzọ isi nwalee ntọala gị kama ebe ị ga-esi nweta ego. Lee ngalaba pụrụ iche dị n'okpuru maka nkọwa.
- Ndị ọzọ: Kryptex Pool, Sluicey, na obere nhọrọ ndị na-achọghị akaụntụ.

Maka ndekọ lekwasịrị anya na Nzuzo nke na-ebute pool na-achọghị akaụntụ / KYC ụzọ (gụnyere nhọrọ nwere coinbase nke e chebere echebe ma ọ bụ ụgwọ `u1`), lee [minezec.org/pools](https://minezec.org/pools/). Họrọ pool ndị pere mpe mgbe o kwere omume iji kwado decentralized. Na-enyocha mgbe niile stratum endpoint, ugwo, na iwu ịkwụ ụgwọ dị ugbu a na webụsaịtị pool n'onwe ya.

1. Gaa na webụsaịtị pool (ma ọ bụ dee Adreesị stratum maka pool ndị na-achọghị akaụntụ).
2. Mepụta akaụntụ ma ọ bụrụ na achọrọ ya, ma ọ bụ jiri Adreesị akpa ego gị ozugbo.
3. Tinye Adreesị akpa ego Zcash gị maka ịnata ụgwọ.
4. Dee sava stratum pool na port maka mpaghara gị.

### Nzọụkwụ 4: Wụnye ma Hazie Ngwanrọ Ịgwụputa

**Maka ASIC (ọmụmaatụ: Bitmain Antminer):**

1. Banye na web dashboard.
2. Gaa na Miner Configuration.
3. Tinye nkọwa pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (ma ọ bụ endpoint pool tụrụ aro)
   - Aha njirimara: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Paswọọdụ: `x` (ma ọ bụ dịka pool si kwuo)
4. Chekwaa ma malitegharịa onye na-egwụputa.

**Maka GPU (ọmụmaatụ: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Dochie `YOUR_WALLET_ADDRESS` na Adreesị ZEC gị ma tọọ aha worker. Jiri sava mpaghara mgbe ha dị (dịka `eu.zec.2miners.com:1010`).

**Maka ngwanrọ ọzọ (dịka GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Nnwale:** Gbaa ya nkeji 10–15; lelee console maka shares a nabatara na hashrate.

### Nzọụkwụ 5: Malite Ịgwụputa ma Nyochaa

1. Mepee onye na-egwụputa: ọ ga-ejikọ na pool ma malite izipu shares.
2. Nyochaa site na:
   - Dashboard pool (chọọ site na Adreesị akpa ego maka pool na-achọghị akaụntụ): hashrate, ego a na-akwụbeghị, na stats.
   - Console ngwanrọ ma ọ bụ dashboard ASIC: njehie, okpomọkụ (debe ya n'ime oke onye nrụpụta setịpụrụ).
   - Ngwá ọrụ: Jiri HiveOS ma ọ bụ SimpleMining OS maka ijikwa rig site n'ebe dị anya.
3. Ịkwụ ụgwọ: Ọtụtụ pool na-akwụ na akpaghị aka mgbe i ruru obere ego kacha nta (dịka 0.05 ZEC). Lelee iwu pool.

### Nlekota Foundry Zcash Pool

Maka ndị ọrụ Pool Foundry Zcash:

- Nyochaa arụmọrụ onye na-egwụputa site na dashboard pool Foundry.
- Lelee:
  - Workers na-arụ ọrụ
  - Hashrate a kọrọ
  - Shares a nabatara
  - Ụgwọ e mere atụmatụ
  - Ọnọdụ ịkwụ ụgwọ

N'ihi na Foundry na-eji usoro ụgwọ PPLNS, ụgwọ ịgwụputa na-adabere na shares e nyere n'ime oge ụgwọ pool, kama ịdabere naanị na hashrate ozugbo.

Omume nlekota akwadoro:

- Tulee hashrate dashboard ASIC na hashrate Foundry kọrọ.
- Nyochaa shares a jụrụ ajụ, shares oge ha gafere, ma ọ bụ nsogbu njikọ.
- Debe njikọ network kwụsiri ike n'ihi na oge ọrụ kwụsịrị na-ebelata shares ezitere na ụgwọ i nwere ike inweta.

## Ụzọ Ndị Ọzọ Ị Ga-esi Nweta Hashrate

- **Ịkwụ ụgwọ maka ịgwụputa n'ebe ọzọ:** Igwe ahụ bụ nke gị; ụlọ ọrụ na-elekọta ọkụ eletrik, jụrụ oyi, na ọtụtụ mgbe nrụzi. Ị ka na-ahọrọ pool na Adreesị akpa ego a ga-eji kwụọ gị. Lee [minezec.org hosted mining](https://minezec.org/hosting/).
- **Ịgbazite hashrate:** Gbazite hashrate Equihash n'ahịa ma jikọọ ya na pool. Ị gaghị echekwa ngwa ahụ, ma ụgwọ nwere ike karịa ego ị nwetara, ọnụ ahịa ya na-agbanwekwa. Lee [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Testnet Pool na Relay Network

Sovright (sovright.com) na-arụ mining pool Stratum V2 na relay network block dị iche. Ha na-arụ ọrụ dị iche iche, ya mere a kọwara ha iche iche n'okpuru.

### Mining Pool (mining.sovright.com)

Pool Sovright na-arụ na public Zcash testnet (NU6, Stratum V2), ọ bụghị mainnet. Testnet anaghị akwụ ezigbo ZEC. Jiri ya nwalee nhazi onye na-egwụputa gị, ọ bụghị iji nweta ego.

- A chọghị akaụntụ iji malite. Tụnye onye na-egwụputa CPU ma ọ bụ ASIC Equihash na pool, shares gị ga-apụta na dashboard dị ndụ.
- Sovright na-ebipụta proxy Stratum V2 open source maka ndị na-egwụputa chọrọ ịhọrọ block template nke ha kama iji naanị ọrụ pool na-enye:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Tụnye onye na-egwụputa gị na proxy kama ijikọ ya na pool ozugbo:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  jiri aha worker dịka `yourname.rig1`.

- Ibe transparency nke Sovright na-ekwu na iwu ha bụ itinye Azụmahia niile nke e chebere echebe, n'adịghị ka ụfọdụ pool na-ewepụ ha. A na-etinye attestation e binyere aka na block ọ bụla ka e wee nwee ike nyochaa iwu ahụ n'onwe ya.
- Mepụta akaụntụ na mining.sovright.com (Google ma ọ bụ jiri email banye) iji soro workers nke gị kama iji data dashboard ihe atụ.

### Relay Network (relay.sovright.com)

Sovright na-arụkwa public block relay network na mainnet Zcash. Mgbe pool chọtara block, ọsọ block ahụ ji erute network ndị ọzọ na-ekpebi ugboro ole a ga-ahapụ ya ka ọ bụrụ orphan, ya bụ, ọ tụfuru asọmpi ịgbasa block ahụ, ụgwọ ya efunahụkwa. Relay ahụ na-eziga block gafee mpaghara 4 site na iji compact block relay na forward error correction.

Dashboard ọha na-egosi mmetụta ya ozugbo: mpaghara ejikọrọ na relay na-ahụ block ọhụrụ n'ime obere oge nke na-erughị ọkara oge mgbasa ozi peer-to-peer nkịtị na-ewe, dashboard ahụ na-esokwa orphan rate dị ugbu a nke network.

Nke a bụ akụrụngwa maka ndị na-arụ pool, ọ bụghị ndị mmadụ n'otu n'otu na-egwụputa. Ebe nchekwa mining-infra open source nke Sovright na-akọwa submitblock relay gateway iji zipu block a chọtara n'ime mesh ngwa ngwa karịa native P2P. Iji jikọọ, kpọtụrụ Sovright ozugbo (support@sovright.com) maka Adreesị relay peer na igodo auth.

## Ịgwụputa n’onwe gị na node Zebra

Ihe niile dị n’elu na-eduga onye na-egwụputa gị na pool onye ọzọ. Ụzọ nke ọzọ bụ ịrụ node n’onwe gị ma mee ka ngwanrọ ị na-eji egwuputa rịọ ya maka ọrụ. Ebe ọ bụ na zcashd kwụsịrị ịrụ ọrụ na 18 July 2026, nke a pụtara [Zebra](/zcash-tech/zebra-full-node), node nke ngalaba a na-ekwu maka ya.

Ọrụ Zebra dị ntakịrị ma doo anya: ọ na-ewu ndebiri block ma na-anabata block ndị a chọtara site na RPC interface ya. Ngwanrọ ịgụpụta hash na-arụ ọrụ ahụ, ebe ngwanrọ pool na-ahụ maka ikesa ụgwọ ọrụ n’etiti ọtụtụ ndị na-egwụputa. Ma ịgụpụta naanị gị ga-achọta block ọ bụla dabere n’otú hash rate netwọk si dị n’aka gị; ngalaba a anaghị anwa ịtụle nke ahụ. Ọ bụ ya mere mmeghe peeji a anaghị atụ aro ka ọtụtụ ndị ọrụ gwuputa naanị ha.

Nzọụkwụ ndị a na-agbaso peeji abụọ nke Zebra Book, [Mining Zcash with Zebra](https://zebra.zfnd.org/user/mining.html) na [Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html), dịka ha dị na 8 October 2026. Aha igodo na ntọala ndabara na-agbanwe n’etiti mbipụta, ya mere lelee Book tupu ịdabere n’otu.

### Tọọ Adreesị akpa ego na-anata ụgwọ ọrụ

Mepụta faịlụ nhazi nwere ntọala ndabara, ma dezie ya:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

A chọrọ Adreesị akpa ego onye na-egwụputa ([Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra na-anabata Adreesị transparent P2PKH ma ọ bụ P2SH, Adreesị Sapling, ma ọ bụ Unified Address. Maka Unified Address nwere ihe nnata karịrị otu, Book na-ekwu na Zebra na-akwụ otu onye nnata ụgwọ, …na-ahọrọ Orchard, emesịa Sapling, emesịa nke transparent….

Igodo nhọrọ abụọ na-abanye n’otu ngalaba `[mining]`:

| Igodo | Ihe ọ na-eme | Oke |
|---|---|---|
| `extra_coinbase_data` | Na-agbakwunye mkpado ọha, dịka aha pool, na ntinye coinbase nke block ọ bụla ị gwuputara, mgbe akara nke Zebra n’onwe ya gasịrị ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Ọ bụrụ na ọ gafere nke ahụ, …Zebra anaghị amalite… |
| `miner_memo` | Na-ejikọta memo nke e chebere echebe na mmepụta ụgwọ ọrụ. N’adịghị ka `extra_coinbase_data`, ọ bụghị nke ọha: naanị onye nwere viewing key maka Adreesị nnata nwere ike ịgụ ya ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Ọ na-arụ ọrụ naanị mgbe ụgwọ ọrụ gara n’aka onye nnata nke e chebere echebe. Maka Adreesị transparent, …ọ naghị enwe mmetụta n’enweghị ozi… |

### Mepee ọdụ ụgbọ mmiri RPC

Ngwanrọ ịgụpụta na-agwa Zebra okwu site na JSON-RPC; ọ na-anọgide na-emechi ruo mgbe ị nyere ya Adreesị ọ ga-ege ntị na ya ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 bụ ọdụ ụgbọ mmiri RPC ọkọlọtọ na Mainnet. `127.0.0.1` na-eme ka ọdụ ụgbọ mmiri ahụ rute naanị site n’otu igwe ahụ.

Kemgbe Zebra 2.0.0, cookie na-echebe ọdụ ụgbọ mmiri RPC, usoro yiri nke zcashd ji. Zebra na-ede cookie ahụ mgbe RPC endpoint malitere, ma na-ehichapụ ya mgbe ọ kwụsịrị. Site na ndabara, faịlụ ahụ dị na nchekwa cache nke Zebra, dịka `/home/user/.cache/zebra/.cookie` na Linux, ma nwee otu ahịrị:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` na-akwaga faịlụ ahụ. `rpc.enable_cookie_auth = false` na-ewepụ nlele ahụ, ya na naanị ụzọ e si enyocha onye na-akpọ ọdụ ụgbọ mmiri RPC: ihe ọ bụla nwere ike iru ọdụ ụgbọ mmiri ahụ nwere ike ịkpọ ya.

### Malite Zebra ma hapụ ya ka ọ mekọrịta

```bash
zebrad
```

Zebra na-agụ nhazi site na ebe ndabara. Nyefee `-c /path/to/zebrad.toml` iji faịlụ ọzọ. Chere ka mmekọrịta ahụ gwụ. Log ga-egosi `sync_percent=100.000%` mgbe o mechara ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) na-ekwu maka akụrụngwa na ohere diski.

### Nyochaa ya site na getblocktemplate

`getblocktemplate` bụ oku ngwanrọ ịgụpụta na-eme iji nweta ọrụ, ya mere ọ bụkwa nnwale kacha ngwa ngwa ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Tinye ihe dị n’ime faịlụ cookie gị n’ọnọdụ `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Nhazi na-arụ ọrụ na-eweghachite ihe `result` nwere mpaghara onye na-egwụputa chọrọ, gụnyere `previousblockhash`, `coinbasetxn`, `target` na `height`. Ọ bụrụ na i setịpụrụ `extra_coinbase_data`, Book kọwara otu esi achọta mkpado gị na `coinbasetxn.data`.

### Tụọ ngwanrọ ịgụpụta gị aka na ya

Nye ngwanrọ ịgụpụta ma ọ bụ ngwanrọ pool gị RPC endpoint, `127.0.0.1:8232`, yana aha njirimara na okwuntughe sitere na cookie. Book na-ekwu na Zebra …na-akwado ụzọ RPC achọrọ iji rụọ ọtụtụ ngwanrọ pool ịgụpụta… ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Ihe abụọ Book kwuru tupu ịhọrọ ngwanrọ:

- **s-nomp bụ naanị maka nnwale.** Book kpọrọ nhazi s-nomp ya …nke a ka na-anwale… ma kwuo na s-nomp …adabaghị na NU5, ya mere agbanyụrụ ụfọdụ ọrụ ịgụpụta…. Ntuziaka [Testnet guide](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ya gbakwụnyere na s-nomp …emelitebeghị ya n’ụzọ gọọmentị maka NU5 ma ọ bụ network upgrade ndị sochiri ya… ma tụọ ndị na-egwụputa maka mmepụta aka na ngwanrọ pool na-akwado upgrade ndị dị ugbu a.
- **Zebra na-enye stack e doziri njikere.** Ebe nchekwa Zebra nwere nhazi Compose nke Docker na [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) nke na-amalite Zebra yana pool ịgụpụta, ma ọ bụrụ na ị rịọ ya, onye na-egwụputa CPU. Pool dị na ya bụ s-nomp, ọ na-amalitekwa na Testnet ma ọ bụrụ na ị gbanweghị ya; ya mere were ya dịka ụzọ isi mụta akụkụ dị iche iche.

### Ụzọ Docker

Ụzọ kachasị mkpụmkpụ na Book bụ ihe oyiyi `zfnd/zebra` Docker, ebe a na-enye Adreesị na ọdụ ụgbọ mmiri RPC dịka mgbanwe gburugburu ebe obibi ([Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Iwu dị n’okpuru bụ nke Book nwere otu mgbanwe: ọ na-ebipụta ọdụ ụgbọ mmiri RPC naanị na loopback address nke kọmputa nnabata, ka igwe ndị ọzọ ghara iru ya.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Nke a na-amalite node Mainnet, na-ebipụta ọdụ ụgbọ mmiri P2P (8233) na kọmputa nnabata Docker, ma mee ka ọdụ ụgbọ mmiri RPC (8232) rute naanị site na kọmputa nnabata ahụ. Bipụta cookie ahụ site na:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Debe `0.0.0.0` na `ZEBRA_RPC__LISTEN_ADDR`.** Nke ahụ bụ Adreesị Zebra na-ege ntị na ya n’ime container. Docker na-ebuga ọdụ ụgbọ mmiri e bipụtara na interface netwọk nke container ahụ, ya mere Zebra na-ege ntị na `127.0.0.1` n’ime container agaghị anabata njikọ ahụ, ọbụna site na kọmputa nnabata. `127.0.0.1:` dị n’ihu `-p` bụ ihe na-eme ka ọdụ ụgbọ mmiri ahụ ghara ịdị na netwọk.
- **Iwu Book** na-ebipụta ọdụ ụgbọ mmiri RPC site na `-p 8232:8232`, nke na-emepe ya na interface netwọk niile nke kọmputa nnabata.
- **Iji mee nnwale na Testnet**, tinye `-e ZEBRA_NETWORK__NETWORK="Testnet"`, setịpụ `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, bipụta `-p 18233:18233` na `-p 127.0.0.1:18232:18232`, ma nye Adreesị Testnet. Adreesị Mainnet na-egbochi Zebra ịmalite na Testnet, otu ahụkwa n’akụkụ nke ọzọ.

Ịkwụ ndị na-egwụputa ụgwọ na ijikwa e-akpa ego abụghị akụkụ ngalaba a. Maka akụkụ e-akpa ego, lee [Zallet](/zcash-tech/zallet).

## Ndụmọdụ na Omume Kachasị Mma

- **Uru:** Jiri ihe mgbako (WhatToMine, [minezec.org calculator](https://minezec.org/calculator/)). Ọnụọgụ na-agbanwe dabere na ọnụ ahịa ZEC, hash rate netwọk, na ọnụego ọkụ eletrik. Z15 Pro bụ igwe ntụaka dị ugbu a maka atụmatụ.
- **Nzuzo:** Họrọ Adreesị jikọtara ọnụ (`u1…`) na pool ndị na-achọghị akaụntụ. Nyefee ụgwọ sitere na Adreesị transparent gaa na Adreesị e chebere echebe ozugbo. Zere iji Adreesị ahụ ugboro ugboro.
- **Nchekwa:** Jiri okwuntughe siri ike; mee ka 2FA rụọ ọrụ na pool/e-akpa ego. Ekekọrịtala igodo nzuzo. Gbanwee nzere ndabara nke ASIC.
- **Nchọpụta nsogbu:** Ọ bụrụ na enweghị shares, lelee firewall, antivirus, ma ọ bụ nhazi na-ezighi ezi. Sonyere forum dịka [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ma ọ bụ Reddit r/zec.
- **Nlekota:** Tulee hash rate dashboard ASIC na hash rate pool kọrọ. Nyochaa shares a jụrụ ma ọ bụ ndị ochie. Debe njikọ ahụ ka ọ kwụsie ike.
- **Gbasara gburugburu ebe obibi:** Ịgụpụta na-eri ike; jiri isi mmalite ume ọhụrụ ma ọ bụrụ na o kwe omume. Iji okpomọkụ ahụ eme ihe ọzọ nwere ike ibelata ụfọdụ ụgwọ n’ebe oyi na-atụ.
- **Mmelite:** Zcash na-aga n’ihu na-agbanwe. Lelee isi mmalite gọọmentị maka mgbanwe netwọk.

## Peeji ndị metụtara ya

- [Zcash Pool Ịgụpụta](/using-zcash/zcash-mining-pools) — ndepụta pool na ntụnyere ha
- [Zcash Iwu Ego](/zcash-tech/zcash-monetary-policy) — ụgwọ block na mwepụta ego
- [E-akpa ego](/using-zcash/wallets) — họrọ e-akpa ego maka ịnata ụgwọ
- [Zebra Full Node](/zcash-tech/zebra-full-node) — rụọ node nke gị
- [minezec.org](https://minezec.org/) — ntuziaka ubi gbasara ịgụpụta nke na-elekwasị anya na Nzuzo (n’ụlọ, nke a kwadoro, nke e gbaziri, pool na-achọghị akaụntụ)
