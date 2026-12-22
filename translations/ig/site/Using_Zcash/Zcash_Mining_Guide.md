<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# Zcash Nduzi Ịgwụputa: Isonyere Pool Ịgwụputa site na Iji Ngwaọrụ Onwe Onye

Tụnye Equihash ASIC (ma ọ bụ GPU eji eme ihe ntụrụndụ) gị na pool, soro ndị ọzọ na-egwụputa kekọrịta ọrụ ahụ, ma nweta ZEC ụgwọ a na-akwụ mgbe niile kama ichere ọtụtụ afọ ka e mepụta block naanị gị.

> **Gụkwuo**  
> Maka ntuziaka bara uru ọzọ nke lekwasịrị anya na Nzuzo, nke na-ekwu maka ịgwụputa n'ụlọ (gụnyere ọkụ eletrik 240 V na iji okpomọkụ ọzọ), pools na-achọghị akaụntụ / KYC, ụgwọ nke e chebere echebe, ịgwụputa a na-akwado n'ebe ọzọ, na ịgbazite hashrate, lee [minezec.org](https://minezec.org/). Ọ bụ ihe enyemaka obodo nwere onwe ya.

## TL;DR

* Zcash na-eji proof of work [Equihash](/zcash-tech/equihash). ASIC na-achịkwa network ahụ, ya mere GPU na-abụkarị maka ndị na-eme ihe ntụrụndụ na nnwale.
* Ịgwụputa naanị gị adịkarịghị achọta block maka nhazi nta. Pool na-ejikọta hashrate ma na-enye gị òkè nke block ọ bụla ọ chọtara.
* Ị chọrọ ihe atọ: Adreesị akpa ego Zcash maka ịnata ụgwọ, ngwaike ịgwụputa, na ngwanrọ ịgwụputa (ma ọ bụ dashboard e tinyere n'ime ASIC).
* Họrọ Adreesị jikọtara ọnụ (`u1…`) maka ụgwọ nke e chebere echebe mgbe pool na-akwado ya. Chebe ụgwọ Oha ngwa ngwa.
* Pools dị iche n'ihe gbasara ugwo (nke na-abụkarị 0–3%), usoro ịkwụ ụgwọ (PPLNS, PPS+, TIDES, wdg.), ego kacha nta a ga-akwụ, nkwado maka nke e chebere echebe, na ebe sava dị.
* Lelee uru a ga-enweta tupu oge eruo: ọnụ ahịa ọkụ eletrik, ọnụ ahịa ngwaike, na ọnụ ahịa ZEC na-ekpebi ma ịgwụputa ọ ga-eweta uru.
* Ụzọ dị elu: mee ka node Zebra nke gị rụọ ọrụ ma jiri RPC `getblocktemplate` ya ịgwụputa.

## Nkọwa Ndị bụ Isi

Ịgwụputa bụ ụzọ e si emepụta block ọhụrụ nke Zcash. Ndị na-egwụputa na-asọ mpi idozi ihe mgbagwoju anya Equihash; azịza mbụ ziri ezi na-agbakwunye block na-esote ma nweta ụgwọ block ahụ. Ka hashrate ị na-enye na-abawanye, otú ahụ ka ị na-enwekarị mmeri, ma n'ihe gbasara network nke taa, ngwa ịgwụputa otu onye n'ụlọ agaghị enwe mmeri naanị ya ihe fọrọ nke nta ka ọ bụrụ mgbe niile.

Pool ịgwụputa na-edozi nsogbu a. Pool na-enye onye ọ bụla na-egwụputa obere akụkụ ọrụ a na-akpọ shares. Share ọ bụla a nabatara na-egosi na i tinyere hashrate. Mgbe onye ọ bụla nọ na pool chọtara block, a na-ekesa ụgwọ ahụ dabere na shares, a na-akwụkwa gị ụgwọ na-akpaghị aka ozugbo nguzozi gị gafere ego kacha nta pool ahụ na-akwụ.

Nhazi ahụ nwere akụkụ ise, a ga-akọwa nke ọ bụla n'usoro n'okpuru:

1. Adreesị akpa ego iji nata ụgwọ.
2. Ngwaike: nke bụ isi bụ ASIC Equihash (GPU bụ naanị maka ntụrụndụ/nnwale).
3. Pool (enwere nhọrọ chọrọ akaụntụ na ndị na-achọghị ya).
4. Ngwanrọ ịgwụputa e tinyere n'ọrụ na sava stratum pool ahụ, ebe `YOUR_ADDRESS.WORKER_NAME` bụ aha njirimara.
5. Nlekota: shares a nabatara, hashrate, okpomọkụ, na nguzozi a na-akwụbeghị.

## Okwu Mmalite

Zcash (ZEC) bụ cryptocurrency lekwasịrị anya na Nzuzo nke na-eji algọridim proof-of-work Equihash maka ịgwụputa. Ịgwụputa Zcash gụnyere iji ike ngụkọ dozie nsogbu mgbakọ dị mgbagwoju anya, kwado azụmahịa, ma chekwaa network ahụ iji nweta ụgwọ ZEC. N'ihi na ihe isi ike network ahụ dị elu, a naghị atụ aro ka ọtụtụ ndị ọrụ gwuputa naanị ha. Isonyere pool ịgwụputa bụ ụzọ kacha mma iji nweta ụgwọ na-aga n'ihu site n'ịjikọta ike hash gị na nke ndị ọzọ.

Nduzi a na-elekwasị anya n'ịgwụputa Zcash site na iji ngwaike nke gị. ASIC na-arụ ọrụ nke ọma karịa GPU. Lelee uru a ga-enweta site n'iji ngwá ọrụ dịka [WhatToMine](https://whattomine.com/) ma ọ bụ ihe mgbako [minezec.org](https://minezec.org/calculator/), n'ihi na ọnụ ahịa ọkụ eletrik, ọnụ ahịa ngwaike, na ọnụ ahịa ZEC na-agbanwe nsonaazụ ya. Ịgwụputa nwere ike ghara iweta uru nye onye ọ bụla; nyochaa iwu mpaghara gị na ọnụego ọkụ eletrik.

### Oge block na ụgwọ

NU7 rụrụ ọrụ ZIP 218, nke na-ebelata oge block ezubere iche site na sekọnd 75 gaa na sekọnd 25 (block 3,456 kwa ụbọchị) ma mee ka enyemaka block bụrụ 0.52083333 ZEC. N'ime enyemaka ahụ, 80% na-aga n'aka onye na-egwụputa (~0.4167 ZEC), 12% na-aga n'akpa ego nke ndị ji mkpụrụ ego na-achịkwa, 8% na-agakwa Zcash Community Grants. Mkpụrụ ego a na-ewepụta kwa ụbọchị ka dị ihe dị ka otu ọ dị tupu NU7 n'ihi na a na-emepụta block ugboro atọ karịa. Oge halving bụ block 5,040,000. Lee [Zcash Iwu gbasara Ego](/zcash-tech/zcash-monetary-policy) maka usoro zuru ezu.

Maka onye na-egwụputa, nke a pụtara na block na shares pool na-abịarute ọtụtụ ugboro, nke ọ bụla nwekwara ụgwọ pere mpe. Òkè ị tụrụ anya inweta n'ụgwọ kwa ụbọchị ka na-adabere na hashrate gị ma e jiri ya tụnyere network niile.

## Ihe Ndị Dị Mkpa

### Ngwaike

**Ịgwụputa site na ASIC (atụ aro):**

- ASIC dakọtara na Equihash dị ka Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) ma ọ bụ ngwaọrụ ndị gara aga nke usoro Z15.
- ASIC Equihash zuru oke nke oge a na-achọkarị sekit ọkụ eletrik 200–240 V pụrụ iche (dị ka oghere ọkụ igwe na-akpọ uwe nkụ). Hazie maka ibu eletrik na-aga n'ihu na nrụnye ọkụ eletrik kwesịrị ekwesị.
- Igwe ndị a na-eme mkpọtụ nke ukwuu (~75 dB) ma na-emepụta nnukwu okpomọkụ. Ha dabara maka ebe pụrụ iche dịka ebe a na-adọba ụgbọala, ebe ọrụ aka, ma ọ bụ n'èzí. Enwere ike iji okpomọkụ ha kpoo ụlọ n'oge ọnwa oyi.
- Zụta n'aka ndị a pụrụ ịtụkwasị obi. A ka na-emepụta ngwaọrụ nta ndị ọhụrụ na-eji obere ọkụ eletrik maka ụlọ; nyochaa nkọwa ha tupu ịzụta.

**Ịgwụputa site na GPU (naanị maka ntụrụndụ / nnwale):**

- GPU NVIDIA ma ọ bụ AMD nwere opekata mpe 4 GB VRAM (dịka RTX 3060 ma ọ bụ nke yiri ya).
- Ha anaghị arụ ọrụ nke ọma dịka ASIC. Ngwa nwere ọtụtụ GPU nwere ike nweta hashrate dịtụ ala, ma ha anaghị asọ mpi n'ihe gbasara uru.
- Ọ chọrọ motherboard kwesịrị ekwesị, PSU zuru oke, na usoro jụrụ oyi dị mma.

**N'ozuzu:** Ịntanetị kwụsiri ike na kọmputa maka nhazi/nlekota. ASIC na-achịkwa network ahụ.

### Ngwanrọ

- **Sistemụ arụmọrụ:** Windows 10/11 ma ọ bụ Linux (a na-atụ aro Ubuntu maka nkwụsi ike).
- **Ngwanrọ ịgwụputa:**
  - Maka ASIC: Jiri firmware/dashboard nke onye nrụpụta tinyere n'ime ya (dịka ihu weebụ Bitmain).
  - Maka GPU: lolMiner (na-akwado AMD/NVIDIA), GMiner, ma ọ bụ miniZ (nke lekwasịrị anya na NVIDIA). Budata ya na ebe nchekwa GitHub gọọmentị (dịka github.com/Lolliedieb/lolMiner-releases).
- **E-akpa ego:** E-akpa ego Zcash iji nata ụgwọ. Ndị a ka a na-atụ aro:
  - Nke e chebere echebe / jikọtara ọnụ: ZODL Wallet, Zingo (Ekwentị/Mpempe Kọmputa), Zkool (ekwentị/mpempe kọmputa).
  - Họrọ Adreesị jikọtara ọnụ (`u1…`) maka ụgwọ nke e chebere echebe mgbe pool na-akwado ya.
  - Adreesị Oha (`t1…`) dị mfe iji, ma ha anaghị enye Nzuzo nke ukwuu — chebe ego ahụ ngwa ngwa.
  - Budata na [wallets](/using-zcash/wallets). Chekwaa mkpụrụokwu mgbake gị nke ọma.

### Ihe Ndị Ọzọ

- **Ọkụ eletrik:** Jiri nlezianya gbakọọ ọnụ ahịa. Z15 Pro na-eji ~2.8 kW mgbe niile.
- **Ngwanrọ na-egbochi nje:** Gbanyụọ ya n'oge nhazi n'ihi na ọ nwere ike ịkọwa ngwanrọ ịgwụputa dịka ihe iyi egwu.
- **Ihe gbasara Nzuzo:** Mkpụrụ ego e gwupụtara ọhụrụ enweghị akụkọ ịzụta na on-chain. Ihe akaebe ndị na-abụghị on-chain (ndekọ ịzụta ngwaike, ụgwọ ọkụ eletrik, Adreesị IP ezigara pool) ka nwere ike ịdị. Mgbe o kwere omume, họrọ pools na-achọghị akaụntụ na ụgwọ nke e chebere echebe.

## Nduzi Nzọụkwụ Nzọụkwụ Maka Isonyere Pool Ịgwụputa

### Nzọụkwụ 1: Hazie E-akpa Ego Zcash Gị

1. Budata ma tinye e-akpa ego na webụsaịtị gọọmentị Zcash [wallets](/using-zcash/wallets).
2. Mepụta e-akpa ego ọhụrụ ma chekwaa mkpụrụokwu mgbake gị nke ọma.
3. Mepụta Adreesị nnata. Họrọ Adreesị jikọtara ọnụ (`u1…`) maka ụgwọ nke e chebere echebe ma ọ bụrụ na pool na-akwado ya. Dee ya.
4. Ọ bụrụ na ị na-eji Adreesị Oha (`t1…`), jiri ya naanị maka ịgwụputa ma chebe ego ahụ ngwa ngwa.

### Nzọụkwụ 2: Kwadebe Ngwaike Gị

**Maka ASIC:**

1. Jikọọ ASIC na sekit ọkụ eletrik 200–240 V kwesịrị ekwesị na Ethernet.
2. Chọta Adreesị IP ya site na iji nyocha network ma ọ bụ ngwá ọrụ onye nrụpụta.
3. Banye na dashboard weebụ (ozi nbanye ndabara na-abụkarị root/root — gbanwee ha).

**Maka GPU (ntụrụndụ naanị):**

1. Tinye GPU na kọmputa gị ma melite draịva (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ọ bụrụ na i ma ihe ị na-eme, mee overclock (jiri MSI Afterburner maka nkwụsi ike; gbalịa +100-200 core clock, -500 memory maka ịrụ ọrụ nke ọma).

> **Ịdọ aka ná ntị:** Hụ na ikuku na-agafe nke ọma. Ịgwụputa na-emepụta nnukwu okpomọkụ. Bido n'obere ntọala iji nwalee.

### Nzọụkwụ 3: Họrọ Pool Ịgwụputa ma Sonye na Ya

Pools ịgwụputa na-ekesa ọrụ ma kesaa ụgwọ dabere na hashrate ị nyere. Họrọ pool dabere na ugwo (nke na-abụkarị 0–3%), usoro ịkwụ ụgwọ, ego kacha nta a ga-akwụ, nkwado maka nke e chebere echebe/jikọta ọnụ, ebe sava dị (latency dị ala), ntụkwasị obi, na ma ọ chọrọ akaụntụ ma ọ bụ KYC.

**Pools ndị obodo na-eji.** Ugwo, ego kacha nta a ga-akwụ, na iwu na-agbanwe — kwenye nkọwa ha na saịtị pool nke ọ bụla:

- **2Miners** (zec.2miners.com): ugwo ~1%, PPLNS (enwere nhọrọ naanị gị), ndebanye aha adịghị mkpa.
- **F2Pool** (zec.f2pool.com): ụdị PPS+, na-akwado ọtụtụ mkpụrụ ego.
- **ViaBTC** (zec.viabtc.com): nhọrọ PPS+/PPLNS, sava zuru ụwa ọnụ.
- **AntPool** (zec.antpool.com): metụtara Bitmain, dabara maka ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Pool ịgwụputa Zcash ọkachamara nke Foundry Digital. Ọ na-eji ịkwụ ụgwọ PPLNS, na-enye nlekota ụgwọ Oha na nkwado ọkwa ụlọ ọrụ. Ọ dabara nke ọma maka ndị na-egwụputa ASIC nke ụlọ ọrụ na nke buru ibu; a chọrọ nkwenye akaụntụ.
- **Luxor**: Pool guzosiri ike nke nwere nhọrọ FPPS.
- **Sovright** (mining.sovright.com): Pool Zcash e wuru na Stratum V2, nke na-arụ ọrụ dịka testnet ọha. Enwebeghị ịkwụ ụgwọ ZEC n'ezie, ya mere jiri ya nwalee nhazi gị kama ile ya anya dịka isi iyi ego. Lee ngalaba pụrụ iche dị n'okpuru maka nkọwa.
- Ndị ọzọ: Kryptex Pool, Sluicey, na obere nhọrọ ndị na-achọghị akaụntụ.

Maka ndekọ pools nke lekwasịrị anya na Nzuzo ma depụta pools ndị na-achọghị akaụntụ / KYC n'efu ụzọ mbụ (gụnyere nhọrọ nwere coinbase e chebere echebe ma ọ bụ ịkwụ ụgwọ `u1`), lee [minezec.org/pools](https://minezec.org/pools/). Mgbe o kwere omume, họrọ pools pere mpe iji kwado decentralized. Na-enyocha ebe stratum dị ugbu a, ugwo, na iwu ịkwụ ụgwọ na saịtị pool n'onwe ya mgbe niile.

1. Gaa na webụsaịtị pool ahụ (ma ọ bụ dee Adreesị stratum maka pools na-achọghị akaụntụ).
2. Mepụta akaụntụ ma ọ bụrụ na achọrọ ya, ma ọ bụ jiri Adreesị akpa ego gị ozugbo.
3. Tinye Adreesị akpa ego Zcash gị maka ịnata ụgwọ.
4. Dee sava stratum na ọdụ ụgbọ mmiri pool ahụ maka mpaghara gị.

### Nzọụkwụ 4: Tinye ma Hazie Ngwanrọ Ịgwụputa

**Maka ASIC (dịka: Bitmain Antminer):**

1. Banye na dashboard weebụ.
2. Gaa na Miner Configuration.
3. Tinye nkọwa pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (ma ọ bụ ebe njedebe pool tụrụ aro)
   - Aha njirimara: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Okwuntughe: `x` (ma ọ bụ dịka pool kọwara)
4. Chekwaa ma malitegharịa onye na-egwụputa.

**Maka GPU (dịka: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Dochie `YOUR_WALLET_ADDRESS` na Adreesị ZEC gị ma tinye aha worker. Jiri sava mpaghara mgbe ha dị (dịka `eu.zec.2miners.com:1010`).

**Maka ngwanrọ ọzọ (dịka GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Nnwale:** Gbaa ya nkeji 10–15; lelee console maka shares a nabatara na hashrate.

### Nzọụkwụ 5: Malite Ịgwụputa ma Nyochaa

1. Mepee onye na-egwụputa: ọ ga-ejikọ na pool ma malite izipu shares.
2. Nyochaa site na:
   - Dashboard pool (chọọ site na Adreesị akpa ego maka pools na-achọghị akaụntụ): hashrate, nguzozi a na-akwụghị, na ọnụ ọgụgụ.
   - Console ngwanrọ ma ọ bụ dashboard ASIC: njehie, okpomọkụ (debe ya n'ime oke onye nrụpụta).
   - Ngwá ọrụ: Jiri HiveOS ma ọ bụ sistemụ arụmọrụ SimpleMining maka ijikwa ngwa ịgwụputa dịpụrụ adịpụ.
3. Ịkwụ ụgwọ: Ọtụtụ pools na-akwụ na-akpaghị aka mgbe ị ruru ego kacha nta (dịka 0.05 ZEC). Lelee iwu pool ahụ.

### Nlekota Pool Foundry Zcash

Maka ndị ọrụ Pool Foundry Zcash:

- Nyochaa ọrụ onye na-egwụputa site na dashboard pool Foundry.
- Lelee:
  - Ndị ọrụ na-arụ ọrụ
  - Hashrate a kọrọ
  - Shares a nabatara
  - Ụgwọ e mere atụmatụ
  - Ọnọdụ ịkwụ ụgwọ

N'ihi na Foundry na-eji ụdị ụgwọ PPLNS, ụgwọ ịgwụputa na-adabere na shares e nyere n'ime oge ụgwọ pool ahụ, kama ịdabere naanị na hashrate ozugbo.

Omume nlekota ndị a ka a na-atụ aro:

- Tulee hashrate dashboard ASIC na hashrate Foundry kọrọ.
- Nyochaa shares a jụrụ, shares ochie, ma ọ bụ nsogbu njikọ.
- Debe njikọ network kwụsiri ike n'ihi na oge ọrụ kwụsịrị na-ebelata shares e zitere na ụgwọ a pụrụ inweta.

## Ụzọ Ndị Ọzọ Isi Nweta Hashrate

- **Ịgwụputa a na-akwado n'ebe ọzọ:** Ị nwere igwe ahụ; ebe ọrụ na-elekọta ọkụ eletrik, jụrụ oyi, na ọtụtụ mgbe mmezi. Ị ka na-ahọrọ pool na Adreesị akpa ego a ga-akwụ ụgwọ. Lee [minezec.org hosted mining](https://minezec.org/hosting/).
- **Ịgbazite hashrate:** Gbazite hashrate Equihash n'ebe a na-ere ya ma tụnye ya na pool. Ị gaghị achọ ebe ị ga-edobe ngwaike, ma ọnụ ahịa nwere ike ịkarị ego a ga-enweta, ọnụ ahịa ya nwekwara ike ịgbanwe. Lee [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Pool Testnet na Network Relay

Sovright (sovright.com) na-arụ pool ịgwụputa Stratum V2 na network relay block dị iche. Ha na-arụ ọrụ dị iche iche, ya mere akọwara ha iche n'okpuru.

### Pool Ịgwụputa (mining.sovright.com)

Pool Sovright na-arụ na testnet ọha Zcash (NU6, Stratum V2), ọ bụghị mainnet. Testnet anaghị akwụ ezigbo ZEC. Jiri ya nwalee nhazi onye na-egwụputa gị, ọ bụghị iji nweta ego.

- Achọghị akaụntụ iji malite. Tụnye onye na-egwụputa CPU ma ọ bụ ASIC Equihash na pool ahụ, shares gị ga-apụta na dashboard dị ndụ.
- Sovright na-ebipụta proxy Stratum V2 mepere emepe maka ndị na-egwụputa chọrọ ịhọrọ ndebiri block nke ha kama ịnata naanị ọrụ pool ahụ:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Tụnye onye na-egwụputa gị na proxy ahụ kama itinye ya ozugbo na pool:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  jiri aha worker dịka `yourname.rig1`.

- Ibe Oha Sovright na-ekwu na iwu ya bụ …gụnye ha niile… maka azụmahịa nke e chebere echebe, n'adịghị ka ụfọdụ pools na-ewepụ ha. A na-enye block ọ bụla nkwenye nke e binyere aka ka e nwee ike nyochaa iwu ahụ n'adabereghị.
- Mepụta akaụntụ na mining.sovright.com (Google ma ọ bụ banye site na email) iji soro ndị worker nke gị kama iji data dashboard ihe atụ.

### Network Relay (relay.sovright.com)

Sovright na-arụkwa network relay block ọha na mainnet Zcash. Mgbe pool chọtara block, ngwa ngwa block ahụ si erute akụkụ ndị ọzọ nke network na-ekpebi ugboro ole a ga-ahapụ ya, nke pụtara na ọ meriri n'ọsọ mgbasa ozi ma efunahụ ụgwọ ya. Relay na-ebufe block gafee mpaghara anọ site na iji compact block relay tinyere mmezi njehie mgbasa ozi.

Dashboard ọha na-egosi mmetụta ya ozugbo: mpaghara jikọrọ na relay na-ahụ block ọhụrụ n'ime ihe na-erughị ọkara oge mgbasa ozi asịrị peer to peer dị mfe na-ewe, dashboard ahụ na-esokwa ọnụego orphan network dị ndụ.

Nke a bụ akụrụngwa maka ndị na-arụ pools, ọ bụghị maka ndị mmadụ n'otu n'otu na-egwụputa. Ebe nchekwa ngwanrọ mepere emepe mining-infra nke Sovright na-akọwa relay gateway submitblock iji zipụ block ndị a chọtara n'ime mesh ngwa ngwa karịa native P2P. Iji jikọọ, kpọtụrụ Sovright ozugbo (support@sovright.com) maka Adreesị ndị peer relay na igodo nyocha.

## Ịgwụputa megide node Zebra nke gị

Ihe niile dị n’elu na-eme ka onye na-egwụputa gị jikọọ na pool onye ọzọ. Ụzọ nke ọzọ bụ ka unu rụọ node n’onwe unu, ma mee ka ngwanrọ ịgwụputa unu rịọ ya ka o nye ya ọrụ. Ebe ọ bụ na zcashd kwụsịrị ịrụ ọrụ na 18 July 2026, nke a pụtara [Zebra](/zcash-tech/zebra-full-node), node nke ngalaba a na-ekwu maka ya.

Ọrụ Zebra dị ntakịrị ma doo anya: ọ na-ewu ndebiri block ma na-anabata block e doziri site na interface RPC ya. Ngwanrọ ịgwụputa na-arụ hashing, ebe ngwanrọ pool na-ahụ maka ikesa ụgwọ ọrụ n’etiti ọtụtụ ndị na-egwụputa. Ma ịgwụputa naanị unu ga-achọta block dabere n’oke hash rate netwọkụ nke unu nwere; ngalaba a agaghị agbalị ịkọ ya. Ọ bụ ya mere mmalite ibe a anaghị akwado ịgwụputa naanị unu maka ọtụtụ ndị ọrụ.

Nzọụkwụ ndị a na-agbaso ibe abụọ dị na Zebra Book, [Ịgwụputa Zcash site na Zebra](https://zebra.zfnd.org/user/mining.html) na [Ịgwụputa site na Zebra n’ime Docker](https://zebra.zfnd.org/user/mining-docker.html), dịka ha dị na 8 October 2026. Aha igodo na ntọala ndabara na-agbanwe n’etiti mwepụta dị iche iche, ya mere lelee Book tupu unu adabere na ha.

### Tọọ adreesị na-anata ụgwọ ọrụ

Mepụta faịlụ nhazi nwere ntọala ndabara, wee dezie ya:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

A chọrọ adreesị onye na-egwụputa ([Book: Adreesị onye na-egwụputa](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra na-anabata adreesị P2PKH ma ọ bụ P2SH Oha, adreesị Sapling, ma ọ bụ Unified Address. Maka Unified Address nwere ihe nnata karịrị otu, Book na-ekwu na Zebra na-akwụ otu onye nnata, …na-ahọrọ Orchard, emesịa Sapling, emesịa nke Oha….

Igodo nhọrọ abụọ na-abanye n’otu ngalaba `[mining]`:

| Igodo | Ihe ọ na-eme | Oke |
|---|---|---|
| `extra_coinbase_data` | Na-agbakwunye mkpado ọha, dịka aha pool, na ntinye coinbase nke block ọ bụla unu na-egwụputa, mgbe akara Zebra n’onwe ya gasịrị ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Ọ bụrụ na ọ gafee nke ahụ, …Zebra ajụ ịmalite… |
| `miner_memo` | Na-ejikọta memo e chebere echebe na ihe mmepụta ụgwọ ọrụ. N’adịghị ka `extra_coinbase_data`, ọ bụghị nke ọha: naanị onye nwere viewing key maka adreesị nnata nwere ike ịgụ ya ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Ọ na-arụ ọrụ naanị mgbe ụgwọ ọrụ gara n’aka onye nnata e chebere echebe. Maka adreesị Oha, …ọ naghị enwe mmetụta n’enweghị ọkwa… |

### Mepee ọdụ ụgbọ mmiri RPC

Ngwanrọ ịgwụputa na-agwa Zebra okwu site na JSON-RPC, nke na-anọghị n’ọrụ ruo mgbe unu nyere ya adreesị ọ ga-ege ntị na ya ([Book: ngalaba RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 bụ ọdụ ụgbọ mmiri RPC ọkọlọtọ na Mainnet. `127.0.0.1` na-eme ka ọdụ ụgbọ mmiri ahụ dị mfe iru naanị site n’otu kọmputa ahụ.

Kemgbe Zebra 2.0.0, cookie na-echekwa ọdụ ụgbọ mmiri RPC, usoro yiri nke zcashd jiri. Zebra na-ede cookie ahụ mgbe RPC endpoint malitere, ma na-ehichapụ ya mgbe ọ kwụsịrị. Dị ka ndabara, faịlụ ahụ dị na ndekọ cache nke Zebra, dịka ọmụmaatụ `/home/user/.cache/zebra/.cookie` na Linux, ma nwee otu ahịrị:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` na-akwaga faịlụ ahụ. `rpc.enable_cookie_auth = false` na-ewepụ nyocha ahụ, ya na naanị usoro nyocha njirimara ọdụ ụgbọ mmiri RPC nwere: ihe ọ bụla nwere ike iru ọdụ ụgbọ mmiri ahụ nwere ike ịkpọ ya.

### Malite Zebra ma hapụ ya ka o mekọrịta

```bash
zebrad
```

Zebra na-agụ nhazi ahụ site n’ebe ndabara. Nyefee `-c /path/to/zebrad.toml` ka unu jiri faịlụ ọzọ. Chere ka mmekọrịta ahụ gwụ. Ndekọ na-egosi `sync_percent=100.000%` mgbe ọ gwụchara ([Book: Ịrụ zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) na-ekwu maka ngwaike na ohere diski.

### Jiri getblocktemplate nwalee ya

`getblocktemplate` bụ oku ngwanrọ ịgwụputa na-eme iji nweta ọrụ, ya mere ọ bụkwa ule kacha ọsọ ([Book: Nnwale nhazi](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Tinye ihe dị n’ime faịlụ cookie gị n’ọnọdụ `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Nhazi na-arụ ọrụ na-eweghachite ihe `result` nwere mpaghara onye na-egwụputa chọrọ, gụnyere `previousblockhash`, `coinbasetxn`, `target` na `height`. Ọ bụrụ na unu tọọ `extra_coinbase_data`, Book na-akọwa otu esi achọta mkpado unu na `coinbasetxn.data`.

### Mee ka ngwanrọ ịgwụputa unu jikọọ na ya

Nye ngwanrọ ịgwụputa ma ọ bụ nke pool RPC endpoint, `127.0.0.1:8232`, na aha njirimara na paswọọdụ sitere na cookie. Book na-ekwu na Zebra …na-akwado usoro RPC ndị achọrọ iji rụọ ọtụtụ ngwanrọ pool ịgwụputa… ([Book: Ịrụ pool ịgwụputa](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Ihe abụọ Book kwuru tupu unu ahọrọ ngwanrọ:

- **s-nomp bụ naanị maka nnwale.** Book kpọrọ nhazi s-nomp ya …nke nnwale… ma kwuo na s-nomp …adịghị dakọtara na NU5, ya mere agbanyụrụ ụfọdụ ọrụ ịgwụputa…. [Ntuziaka Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ya gbakwụnyere na s-nomp …emelitebeghị ya n’ụzọ gọọmentị maka NU5 ma ọ bụ network upgrade ndị sochirinụ… ma na-atụ aro ka ndị na-egwụputa maka mmepụta jiri ngwanrọ pool na-akwado upgrade ndị dị ugbu a.
- **Zebra na-enye ngwugwu ngwanrọ dị njikere.** Ebe nchekwa Zebra nwere nhazi Compose Docker dị na [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) nke na-amalite Zebra tinyere pool ịgwụputa, ma ọ bụrụ na unu rịọkwa, onye na-egwụputa CPU. Pool dị na ya bụ s-nomp, ọ na-amalite na Testnet ma ọ bụrụ na unu agbanweghị ya, ya mere were ya dịka ụzọ isi mụta akụkụ dị iche iche na-arụkọ ọrụ.

### Ụzọ Docker

Ụzọ dị mkpụmkpụ Book na-enye bụ onyonyo `zfnd/zebra` Docker, ebe a na-enye adreesị na ọdụ ụgbọ mmiri RPC dị ka mgbanwe gburugburu ebe obibi ([Book: Ịgwụputa site na Zebra n’ime Docker](https://zebra.zfnd.org/user/mining-docker.html)). Iwu dị n’okpuru bụ nke Book nwere otu mgbanwe: ọ na-ebipụta ọdụ ụgbọ mmiri RPC na adreesị loopback nke kọmputa nnabata naanị, ka kọmputa ndị ọzọ ghara iru ya.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Nke a na-amalite node Mainnet, na-ebipụta ọdụ ụgbọ mmiri P2P (8233) na kọmputa nnabata Docker, ma na-eme ka ọdụ ụgbọ mmiri RPC (8232) dị mfe iru naanị site na kọmputa nnabata n’onwe ya. Bipụta cookie site na:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Debe `0.0.0.0` na `ZEBRA_RPC__LISTEN_ADDR`.** Nke ahụ bụ adreesị Zebra na-ege ntị na ya n’ime akpa ahụ. Docker na-ebuga ọdụ ụgbọ mmiri e bipụtara gaa na interface netwọkụ nke akpa ahụ n’onwe ya, ya mere Zebra na-ege ntị na `127.0.0.1` n’ime akpa ahụ agaghị enweta njikọ ahụ, ọbụna site na kọmputa nnabata. `127.0.0.1:` dị n’ihu `-p` bụ ihe na-eme ka ọdụ ụgbọ mmiri ahụ ghara ịdị na netwọkụ.
- **Iwu Book** na-ebipụta ọdụ ụgbọ mmiri RPC site na `-p 8232:8232`, nke na-emepe ya na interface netwọkụ niile nke kọmputa nnabata.
- **Iji mụọ ihe na Testnet**, tinye `-e ZEBRA_NETWORK__NETWORK="Testnet"`, tọọ `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, bipụta `-p 18233:18233` na `-p 127.0.0.1:18232:18232`, ma nye adreesị Testnet. Adreesị Mainnet na-egbochi Zebra ịmalite na Testnet, otu ahụkwa n’aka nke ọzọ.

Ịkwụ ndị na-egwụputa ụgwọ na ijikwa e-akpa ego dị n’èzí ngalaba a. Maka akụkụ e-akpa ego, lee [Zallet](/zcash-tech/zallet).

## Ndụmọdụ na Ụzọ Kachasị Mma

- **Uru:** Jiri ihe mgbako (WhatToMine, [ihe mgbako minezec.org](https://minezec.org/calculator/)). Ọnụọgụ na-agbanwe dabere n’ọnụahịa ZEC, hash rate netwọkụ, na ọnụego ọkụ eletrik. Z15 Pro bụ igwe e ji atụ aka ugbu a maka atụmatụ.
- **Nzuzo:** Họrọ adreesị unified (`u1…`) na pool na-achọghị akaụntụ. Chebe ụgwọ Oha ozugbo. Zere iji otu adreesị eme ihe ugboro ugboro.
- **Nchekwa:** Jiri paswọọdụ siri ike; mee ka 2FA rụọ ọrụ na pool/e-akpa ego. Ekekọrịtala private key. Gbanwee nzere ndabara ASIC.
- **Ịchọpụta nsogbu:** Ọ bụrụ na enweghị share, lelee firewall, antivirus, ma ọ bụ nhazi na-ezighi ezi. Soro nnọkọ dịka [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ma ọ bụ Reddit r/zec.
- **Nlekota:** Tụnyere hash rate dị na dashboard ASIC na hash rate pool kọrọ. Nyochaa share ndị a jụrụ ma ọ bụ merela ochie. Nọgide na-enwe njikọ kwụsiri ike.
- **Gbasara gburugburu ebe obibi:** Ịgwụputa na-eri ike; jiri isi mmalite ume mmeghari ma ọ bụrụ na o kwe omume. Iji okpomọkụ ahụ eme ihe ọzọ nwere ike belata ụfọdụ ụgwọ n’ebe ihu igwe jụrụ oyi.
- **Mmelite:** Zcash na-aga n’ihu na-agbanwe. Lelee isi mmalite gọọmentị maka mgbanwe netwọkụ.

## Ibe Ndị Njikọ

- [Zcash Pool Ịgwụputa](/using-zcash/zcash-mining-pools) — ndepụta pool na ntụnyere ha
- [Zcash Iwu Ego](/zcash-tech/zcash-monetary-policy) — ụgwọ block na mwepụta ego
- [E-akpa Ego](/using-zcash/wallets) — họrọ e-akpa ego maka ịnata ụgwọ
- [Zebra Full Node](/zcash-tech/zebra-full-node) — rụọ node nke unu
- [minezec.org](https://minezec.org/) — ntuziaka ịgwụputa lekwasịrị anya na Nzuzo (n’ụlọ, nke onye ọzọ kwadoro, nke mgbazinye, pool na-achọghị akaụntụ)
