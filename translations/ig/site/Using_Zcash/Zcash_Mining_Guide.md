<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Peeji"/>
</a>

# Zcash Ntuziaka ịgwụputa: Isonyere pool Ịgwụputa site na iji Ngwaọrụ Onwe Gị

Tụnye Equihash ASIC (ma ọ bụ GPU maka ihe omume ntụrụndụ) gị n’ebe pool dị, soro ndị ọzọ na-egwụputa kerịta ọrụ ahụ, nweta ZEC ụgwọ a na-akwụ mgbe niile kama ichere ọtụtụ afọ ka ị chọta block naanị gị.

> **Ọgụgụ ọzọ**  
> Maka ntuziaka ọzọ lekwasịrị anya na Nzuzo, nke na-akọwa ịgwụputa n’ụlọ (gụnyere ọkụ 240 V na iji okpomọkụ ọzọ), pool ndị na-achọghị akaụntụ / KYC, ụgwọ nke e chebere echebe, ịkwụ ụgwọ maka ịgwụputa nke onye ọzọ kwadoro, na ịgbazite hash rate, lee [minezec.org](https://minezec.org/). Ọ bụ akụrụngwa obodo nọọrọ onwe ya.

## TL;DR

* Zcash na-eji [Equihash](/zcash-tech/equihash) proof of work. ASIC na-achịkwa netwọk ahụ, ya mere GPU bụkarị maka ndị na-eme ihe omume ntụrụndụ na nnwale.
* Ịgwụputa naanị gị anaghị achọtakarị block ma ọ bụrụ na ngwaọrụ gị pere mpe. Pool na-ejikọta hash rate ma na-enye gị òkè n’ime block ọ bụla ọ chọtara.
* Ihe atọ dị gị mkpa: Adreesị akpa ego Zcash iji nata ụgwọ, ngwaọrụ ịgwụputa, na ngwanrọ ịgwụputa (ma ọ bụ dashboard e wuru n’ime ASIC).
* Ọ bụrụ na pool na-akwado ha, họrọ Adreesị jikọtara ọnụ (`u1…`) maka ụgwọ nke e chebere echebe. Chebe ụgwọ Oha ngwa ngwa.
* Pool dị iche na ugwo (ọ na-abụkarị 0–3%), usoro ịkwụ ụgwọ (PPLNS, PPS+, TIDES, wdg.), opekempe ịkwụ ụgwọ, nkwado nke e chebere echebe, na ebe sava dị.
* Buru ụzọ lelee ma ọ bara uru: ọnụ ahịa ọkụ, ọnụ ahịa ngwaọrụ, na ọnụ ahịa ZEC na-ekpebi ma ịgwụputa ọ ga-eweta uru.
* Ụzọ dị elu: rụọ Zebra nke gị ma ọ bụ node [Zakura](/zcash-tech/zakura-node), ma gwuoputa site na RPC `getblocktemplate` ya.

## Nkọwa bụ́ Isi

Ịgwụputa bụ ụzọ e si emepụta block Zcash ọhụrụ. Ndị na-egwụputa na-agba ọsọ idozi ihe mgbagwoju anya Equihash; azịza mbụ ziri ezi na-agbakwunye block na-esote ma na-eweta ụgwọ block. Ka hash rate unu na-enye na-abawanye, otú ahụ ka unu nwere ike imeri ugboro ugboro; ma n’ọnọdụ netwọk taa, otu igwe ịgwụputa dị n’ụlọ agaghị enwekarị ike imeri naanị ya.

Pool ịgwụputa na-edozi nsogbu ahụ. Pool na-enye onye ọ bụla na-egwụputa obere ọrụ a na-akpọ shares. Share ọ bụla a nabatara na-egosi na i nyere hash rate. Mgbe onye ọ bụla n’ime pool chọtara block, a na-ekewa ụgwọ ahụ dịka shares si dị, a na-akwụkwa gị ụgwọ na-akpaghị aka ozugbo ego fọdụrụ na akaụntụ gị gafere opekempe pool ahụ.

Nhazi ahụ nwere akụkụ ise, a ga-akọwa ha otu otu n’okpuru:

1. Adreesị akpa ego iji nata ụgwọ.
2. Ngwaọrụ: nke bụ isi bụ Equihash ASIC (GPU bụ naanị maka ihe omume ntụrụndụ / nnwale).
3. Pool (enwere nhọrọ akaụntụ ma ọ bụ nke na-achọghị akaụntụ).
4. Ngwanrọ ịgwụputa nke e jikọtara na sava stratum pool, yana `YOUR_ADDRESS.WORKER_NAME` dịka aha njirimara.
5. Nleba anya: shares a nabatara, hash rate, okpomọkụ, na ego a na-akwụghị.

## Okwu mmalite

Zcash (ZEC) bụ cryptocurrency lekwasịrị anya na Nzuzo, nke na-eji algọridim proof-of-work Equihash maka ịgwụputa. Ịgwụputa Zcash gụnyere iji ike mgbakọ na mwepụ dozie nsogbu mgbakọ dị mgbagwoju anya, kwado Azụmahia, ma chekwaa netwọk iji nweta ụgwọ ZEC. N’ihi na ihe isi ike nke netwọk ahụ dị elu, a naghị atụ aro ka ọtụtụ ndị ọrụ gwuoputa naanị ha. Isonyere pool ịgwụputa bụ ụzọ kachasị mma iji nweta ụgwọ na-aga n’ihu site n’ịjikọta hash power gị na nke ndị ọzọ.

Ntuziaka a lekwasịrị anya n’ịgwụputa Zcash site na iji ngwaọrụ nke gị. ASIC na-arụ ọrụ nke ọma karịa GPU nke ukwuu. Lelee uru ị ga-enweta site na ngwá ọrụ dịka [WhatToMine](https://whattomine.com/) ma ọ bụ ihe mgbako [minezec.org](https://minezec.org/calculator/), n’ihi na ọnụ ahịa ọkụ, ọnụ ahịa ngwaọrụ, na ọnụ ahịa ZEC na-agbanwe ihe ga-esi na ya pụta. Ịgwụputa nwere ike ọ gaghị abara onye ọ bụla uru; nyochaa iwu mpaghara unu na ọnụego ọkụ eletrik.

### Oge block na ụgwọ

NU7 mere ka ZIP 218 rụọ ọrụ, nke mere ka oge e lekwasịrị anya maka block si na sekọnd 75 ruo sekọnd 25 (block 3,456 kwa ụbọchị), ma debe ụgwọ ntọala block na 0.52083333 ZEC. N’ime ụgwọ ntọala ọ bụla, 80% na-aga n’aka onye na-egwụputa (~0.4167 ZEC), 12% na-aga n’ego nke ndị ji mkpụrụ ego na-achịkwa, 8% na-agakwa Zcash Community Grants. Ọnụ ego a na-ewepụta kwa ụbọchị ka dị ihe dịka otu o si dị tupu NU7, n’ihi na block na-abịa ugboro atọ karịa. Oge halving bụ block 5,040,000. Lee [Zcash Iwu gbasara Ego](/start-here/zcash-monetary-policy) maka usoro zuru ezu.

Nye onye na-egwụputa, nke a pụtara na block na shares pool ga na-abịa ugboro ugboro, ma ụgwọ nke ọ bụla ga-adị ntakịrị. Òkè ị tụrụ anya inweta n’ime ụgwọ kwa ụbọchị ka dabere n’otú hash rate gị si tụnyere nke netwọk niile.

## Ihe Achọrọ

### Ngwaọrụ

**Ịgwụputa site na ASIC (nke a tụrụ aro):**

- ASIC dakọtara na Equihash dịka Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) ma ọ bụ ngwaọrụ usoro Z15 ochie.
- ASIC Equihash zuru oke nke oge ugbu a na-achọkarị sekit ọkụ 200–240 V pụrụ iche (dị ka oghere ọkụ maka igwe nkụ uwe). Hazie maka ibu ọkụ na-aga n’ihu na ntinye ọkụ eletrik kwesịrị ekwesị.
- Igwe ndị a na-eme mkpọtụ nke ukwuu (~75 dB) ma na-emepụta okpomọkụ dị ukwuu. Ha dabara maka ebe pụrụ iche dịka ebe a na-adọba ụgbọala, ebe ọrụ, ma ọ bụ n’èzí. Enwere ike iji okpomọkụ ha kpoo ụlọ n’oge ọnwa oyi.
- Zụta n’ebe a pụrụ ịtụkwasị obi. A ka na-emepụta ngwaọrụ obere karịa / na-eji obere ọkụ maka ụlọ; nyochaa nkọwa ya tupu ịzụta.

**Ịgwụputa site na GPU (naanị maka ihe omume ntụrụndụ / nnwale):**

- GPU NVIDIA ma ọ bụ AMD nwere opekata mpe 4 GB VRAM (dịka RTX 3060 ma ọ bụ nke yiri ya).
- Ha anaghị arụ ọrụ nke ọma dịka ASIC. Igwe nwere ọtụtụ GPU nwere ike iru hash rate dị ala, mana ha anaghị asọ mpi n’ihe gbasara uru.
- Ọ chọrọ motherboard kwesịrị ekwesị, PSU zuru ezu, na sistemụ jụrụ oyi dị mma.

**N’izugbe:** Ịntanetị kwụsiri ike na kọmputa iji hazie / nyochaa. ASIC na-achịkwa netwọk ahụ.

### Ngwanrọ

- **Sistemụ arụmọrụ:** Windows 10/11 ma ọ bụ Linux (a tụrụ aro Ubuntu maka nkwụsi ike).
- **Ngwanrọ ịgwụputa:**
  - Maka ASIC: Jiri firmware/dashboard e wuru n’ime ya nke onye nrụpụta nyere (dịka interface webụ Bitmain).
  - Maka GPU: lolMiner (na-akwado AMD/NVIDIA), GMiner, ma ọ bụ miniZ (nke lekwasịrị anya na NVIDIA). Budata ha na ebe nchekwa GitHub gọọmentị (dịka github.com/Lolliedieb/lolMiner-releases).
- **E-akpa ego:** E-akpa ego Zcash iji nata ụgwọ. Ndị a ka a tụrụ aro:
  - Nke e chebere echebe / jikọtara ọnụ: ZODL Wallet, Zingo (Mobile/Desktop), Zkool (mobile/desktop).
  - Maka ụgwọ nke e chebere echebe, họrọ Adreesị jikọtara ọnụ (`u1…`) ma ọ bụrụ na pool na-akwado ya.
  - Adreesị Oha (`t1…`) dị mfe iji, mana ha na-enye Nzuzo dị nta — chebe ego ngwa ngwa.
  - Budata na [wallets](/using-zcash/wallets). Debe Mkpuru mgbake gị n’ebe nchekwa.

### Ndị ọzọ

- **Ọkụ eletrik:** Gbakọọ ọnụ ahịa ya nke ọma. Z15 Pro na-eji ~2.8 kW na-aga n’ihu.
- **Antivirus:** Gbanyụọ ya n’oge nhazi, n’ihi na ọ nwere ike ịhụ ngwanrọ ịgwụputa dịka ihe iyi egwu.
- **Ihe gbasara Nzuzo:** Mkpụrụ ego e gwupụtara ọhụrụ enweghị akụkọ ịzụta na on-chain. Ihe na-eme n’èzí chain (ndekọ ịzụta ngwaọrụ, ụgwọ ọkụ, Adreesị IP e zigara pool) ka nwere ike ịdị. Họrọ pool ndị na-achọghị akaụntụ na ụgwọ nke e chebere echebe ma ọ bụrụ na o kwe omume.

## Ntuziaka Nzọụkwụ site na Nzọụkwụ Maka Isonyere Pool Ịgwụputa

### Nzọụkwụ 1: Hazie E-akpa ego Zcash Gị

1. Budata ma wụnye e-akpa ego site na webụsaịtị gọọmentị Zcash [wallets](/using-zcash/wallets).
2. Mepụta e-akpa ego ọhụrụ ma debe Mkpuru mgbake gị n’ebe nchekwa.
3. Mepụta Adreesị nnata ego. Họrọ Adreesị jikọtara ọnụ (`u1…`) maka ụgwọ nke e chebere echebe ma ọ bụrụ na pool na-akwado ya. Detuo ya.
4. Ọ bụrụ na ị na-eji Adreesị Oha (`t1…`), jiri ya naanị maka ịgwụputa ma chebe ego ahụ ngwa ngwa.

### Nzọụkwụ 2: Kwadebe Ngwaọrụ Gị

**Maka ASIC:**

1. Jikọọ ASIC na sekit ọkụ 200–240 V kwesịrị ekwesị na Ethernet.
2. Chọta Adreesị IP ya site na iji ihe nyocha netwọk ma ọ bụ ngwá ọrụ onye nrụpụta nyere.
3. Mepee dashboard webụ (aha njirimara na paswọọdụ ndabara na-abụkarị root/root — gbanwee ha).

**Maka GPU (naanị maka ihe omume ntụrụndụ):**

1. Wụnye GPU n’ime PC gị ma melite drivers (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Mee overclock ma ọ bụrụ na ị ma ya (jiri MSI Afterburner ka ọ kwụsie ike; chọọ +100-200 core clock, -500 memory iji rụọ ọrụ nke ọma).

> **Ịdọ aka ná ntị:** Gbaa mbọ hụ na ikuku na-agafe nke ọma. Ịgwụputa na-emepụta nnukwu okpomọkụ. Malite n’obere iji nwalee.

### Nzọụkwụ 3: Họrọ Pool Ịgwụputa ma Soro Ya

Pool ịgwụputa na-ekesa ọrụ ma na-ekekọrịta ụgwọ dịka hash rate unu nyere si dị. Họrọ dabere na ugwo (ọ na-abụkarị 0–3%), usoro ịkwụ ụgwọ, opekempe ịkwụ ụgwọ, nkwado nke e chebere echebe / jikọtara ọnụ, ebe sava dị (latency dị ala), ntụkwasị obi, yana ma akaụntụ ma ọ bụ KYC dị mkpa.

**Pool ndị obodo na-eji.** Ugwo, opekempe ịkwụ ụgwọ, na iwu nwere ike ịgbanwe — gosi ha n’ebe nrụọrụ weebụ pool nke ọ bụla:

- **2Miners** (zec.2miners.com): ugwo ~1%, PPLNS (enwerekwa nhọrọ solo), ndebanye aha adịghị mkpa.
- **F2Pool** (zec.f2pool.com): ụdị PPS+, nkwado ọtụtụ mkpụrụ ego.
- **ViaBTC** (zec.viabtc.com): nhọrọ PPS+/PPLNS, sava zuru ụwa ọnụ.
- **AntPool** (zec.antpool.com): nke metụtara Bitmain, dabara maka ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): pool ịgwụputa Zcash ọkachamara nke Foundry Digital. Ọ na-eji ịkwụ ụgwọ PPLNS, na-enye ụzọ doro anya iji soro ụgwọ yana nkwado nke ọkwa ụlọ ọrụ. Ọ kacha dabara maka ndị na-egwụputa ASIC nke ụlọ ọrụ na ndị nwere nnukwu ngwaọrụ; ọ chọrọ nkwenye akaụntụ.
- **Luxor**: Pool guzosiri ike nke nwere nhọrọ FPPS.
- **Sovright** (mining.sovright.com): Pool Zcash e wuru na Stratum V2, nke na-arụ ọrụ dịka testnet ọha. Enwebeghị ịkwụ ụgwọ ZEC n’ezie, ya mere were ya dịka ụzọ iji nwalee nhazi gị kama ebe a ga-enweta ego. Lee ngalaba pụrụ iche dị n’okpuru maka nkọwa.
- Ndị ọzọ: Kryptex Pool, Sluicey, na nhọrọ nta ndị na-achọghị akaụntụ.

Maka ndepụta ebe lekwasịrị anya na Nzuzo nke na-ebute pool ndị na-achọghị akaụntụ / KYC ụzọ (gụnyere nhọrọ nwere coinbase nke e chebere echebe ma ọ bụ ịkwụ ụgwọ `u1`), lee [minezec.org/pools](https://minezec.org/pools/). Ọ bụrụ na o kwe omume, họrọ pool ndị pere mpe iji kwado decentralized. Na-enyocha adreesị stratum, ugwo, na iwu ịkwụ ụgwọ dị ugbu a n’ebe nrụọrụ weebụ pool n’onwe ya mgbe niile.

1. Gaa na webụsaịtị pool (ma ọ bụ detuo Adreesị stratum maka pool ndị na-achọghị akaụntụ).
2. Mepụta akaụntụ ma ọ bụrụ na achọrọ ya, ma ọ bụ jiri Adreesị akpa ego gị ozugbo.
3. Tinye Adreesị akpa ego Zcash gị maka ịnata ụgwọ.
4. Detuo sava stratum pool na ọdụ ụgbọ mmiri maka mpaghara gị.

### Nzọụkwụ 4: Wụnye ma Hazie Ngwanrọ Ịgwụputa

**Maka ASIC (ọmụmaatụ: Bitmain Antminer):**

1. Banye na dashboard webụ.
2. Gaa na Miner Configuration.
3. Tinye nkọwa pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (ma ọ bụ ebe njikọ pool tụrụ aro)
   - Aha njirimara: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Paswọọdụ: `x` (ma ọ bụ dịka pool kwuru)
4. Chekwaa ma malitegharịa miner.

**Maka GPU (ọmụmaatụ: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Dochie `YOUR_WALLET_ADDRESS` na Adreesị ZEC gị ma tọọ aha worker. Jiri sava mpaghara ma ọ bụrụ na ha dị (dịka `eu.zec.2miners.com:1010`).

**Maka ngwanrọ ndị ọzọ (dịka GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Nnwale:** Gbaa ya ruo nkeji 10–15; lelee console maka shares a nabatara na hash rate.

### Nzọụkwụ 5: Malite Ịgwụputa ma Nyochaa

1. Mepee miner: ọ ga-ejikọta na pool ma malite izipu shares.
2. Nyochaa site na:
   - Dashboard pool (maka pool ndị na-achọghị akaụntụ, chọọ site na Adreesị akpa ego): hash rate, ego a na-akwụghị, na ọnụ ọgụgụ.
   - Console ngwanrọ ma ọ bụ dashboard ASIC: njehie, okpomọkụ (debe ya n’ókè onye nrụpụta kwuru).
   - Ngwá ọrụ: Jiri HiveOS ma ọ bụ OS SimpleMining maka njikwa igwe ịgwụputa dịpụrụ adịpụ.
3. Ịkwụ ụgwọ: Ọtụtụ pool na-akwụ na-akpaghị aka mgbe ị ruru opekempe (dịka 0.05 ZEC). Lelee iwu pool.

### Nleba anya Pool Foundry Zcash

Maka ndị ọrụ Pool Foundry Zcash:

- Nyochaa arụmọrụ miner site na dashboard pool Foundry.
- Lelee:
  - Ndị worker na-arụ ọrụ
  - Hash rate a kọrọ
  - Shares a nabatara
  - Ụgwọ e mere atụmatụ
  - Ọnọdụ ịkwụ ụgwọ

N’ihi na Foundry na-eji ụdị ụgwọ PPLNS, ụgwọ ịgwụputa na-adabere na shares e nyere n’ime oge nlele ụgwọ pool kama ịdabere naanị na hash rate ozugbo.

Ụzọ nleba anya a tụrụ aro:

- Tulee hash rate dashboard ASIC na hash rate Foundry kọrọ.
- Nyochaa shares a jụrụ, shares ochie, ma ọ bụ nsogbu njikọ.
- Debe njikọ netwọk kwụsiri ike n’ihi na nkwụsị na-ebelata shares e zigara na ụgwọ enwere ike inweta.

## Ụzọ Ndị Ọzọ Isi Nweta Hash Rate

- **Ịgwụputa nke onye ọzọ kwadoro:** Igwe ahụ bụ nke gị; ebe ahụ na-ahụ maka ọkụ, jụrụ oyi, na ọtụtụ mgbe mmezi. Ị ka na-ahọrọ pool na Adreesị ịkwụ ụgwọ. Lee [minezec.org hosted mining](https://minezec.org/hosting/).
- **Ịgbazite hash rate:** Gbazite hash rate Equihash n’ebe a na-ere ma ọ bụ na-agbazinye ya ma tụnye ya n’ebe pool dị. Ị gaghị achọ ebe ị ga-edobe ngwaọrụ, mana ọnụ ahịa nwere ike karịa ego a na-enweta, ọnụ ahịa ya na-agbanwekwa. Lee [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Pool Testnet na Netwọk Relay

Sovright (sovright.com) na-arụ pool ịgwụputa Stratum V2 na netwọk relay block dị iche. Ha na-arụ ọrụ dị iche iche, ya mere akọwara ha iche iche n’okpuru.

### Pool Ịgwụputa (mining.sovright.com)

Pool Sovright na-arụ ọrụ na testnet ọha Zcash (NU6, Stratum V2), ọ bụghị mainnet. Testnet anaghị akwụ ezigbo ZEC. Jiri ya nwalee nhazi miner gị, ọ bụghị iji nweta ego.

- Ọ dịghị mkpa ịmepụta akaụntụ iji malite. Tụnye miner CPU ma ọ bụ ASIC Equihash gị n’ebe pool dị, shares gị ga-apụta na dashboard dị ndụ.
- Sovright na-ebipụtakwa proxy Stratum V2 nke koodu ya ghe oghe, maka ndị na-egwụputa chọrọ ịhọrọ block template nke ha kama ịnara naanị ọrụ pool:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Tụnye miner gị na proxy kama ijikọ ya na pool ozugbo:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  jiri aha worker dịka `yourname.rig1`.

- Peeji Oha nke Sovright na-ekwu na iwu ya bụ itinye Azụmahia niile, gụnyere nke e chebere echebe, n’adịghị ka ụfọdụ pool na-ewepụ ha. A na-etinye nkwenye e binyere aka na block nke ọ bụla ka e wee nwee ike nyochaa iwu ahụ n’onwe ya.
- Mepụta akaụntụ na mining.sovright.com (Google ma ọ bụ jiri email banye) iji soro ndị worker nke gị kama iji data dashboard ihe atụ.

### Netwọk Relay (relay.sovright.com)

Sovright na-arụkwa netwọk relay block ọha dị iche na mainnet Zcash. Mgbe pool chọtara block, ọsọ block ahụ ji erute netwọk ndị ọzọ na-ekpebi ugboro ole a ga-atụfu ya dịka orphan; nke a pụtara na ọ tụfuru asọmpi mgbasa ozi, ụgwọ ya efukwaala. Relay ahụ na-ebufe block gafee mpaghara anọ site na iji compact block relay na mgbazi njehie mgbasa ozi.

Dashboard ọha na-egosi ihe na-eme ozugbo: mpaghara jikọrọ na relay na-ahụ block ọhụrụ n’oge dị nnọọ ala karịa ọkara oge mgbasa ozi peer to peer nkịtị na-ewe, dashboard ahụ na-esokwa ọnụego orphan netwọk dị ndụ.

Nke a bụ akụrụngwa maka ndị na-arụ pool, ọ bụghị maka ndị mmadụ n’otu n’otu na-egwụputa. Ebe nchekwa mining-infra Sovright nke koodu ya ghe oghe na-akọwa submitblock relay gateway iji zipụ block ndị a chọtara n’ime mesh ngwa ngwa karịa P2P e wuru n’ime ya. Iji jikọọ, kpọtụrụ Sovright ozugbo (support@sovright.com) maka Adreesị relay peer na igodo auth.

## Ịgwụputa megide node Zebra nke gị

Ihe niile dị n’elu na-eduga onye na-egwụputa gị n’ebe pool onye ọzọ nọ. Ụzọ ọzọ bụ ịrụ node n’onwe gị, ka ngwanrọ ịgwụputa gị rịọ ya maka ọrụ. Ebe ọ bụ na zcashd kwụsịrị ịrụ ọrụ na 18 July 2026, nke a pụtara [Zebra](/zcash-tech/zebra-full-node), node nke ngalaba a na-ekwu maka ya.

Ọrụ Zebra pere mpe ma doo anya: ọ na-ewu ndebiri block ma na-anabata block ndị e doziri site na interface RPC ya. Ngwanrọ ịgwụputa na-eme hashing, ebe nkesa ụgwọ ọrụ n’etiti ọtụtụ ndị na-egwụputa bụ ọrụ ngwanrọ pool. Ma ịgwụputa naanị gị ọ ga-achọta block dabere n’oke hash rate netwọk nke gị, ngalaba a anaghị anwa ịkọwa ya. Ọ bụ ya mere mmeghe ibe a anaghị atụ aro ịgwụputa naanị gị nye ọtụtụ ndị ọrụ.

Nzọụkwụ ndị a na-eso ibe abụọ nke Zebra Book, [Ịgwụputa Zcash na Zebra](https://zebra.zfnd.org/user/mining.html) na [Ịgwụputa na Zebra n’ime Docker](https://zebra.zfnd.org/user/mining-docker.html), dịka ha dị na 8 October 2026. Aha igodo na ntọala ndabara na-agbanwe n’etiti mwepụta dị iche iche, ya mere lelee Book tupu ịdabere n’otu n’ime ha.

### Tọọ Adreesị akpa ego ga-anata ụgwọ ọrụ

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

Zebra na-anabata Adreesị Oha P2PKH ma ọ bụ P2SH, Adreesị Sapling, ma ọ bụ Unified Address. Maka Unified Address nwere ihe nnata karịrị otu, Book na-ekwu na Zebra na-akwụ otu onye nnata, …na-ahọrọ Orchard, emesịa Sapling, emesịa Oha….

Igodo nhọrọ abụọ na-abanye n’otu ngalaba `[mining]`:

| Igodo | Ihe ọ na-eme | Oke |
|---|---|---|
| `extra_coinbase_data` | Na-agbakwunye akara ọha, dịka aha pool, na ntinye coinbase nke block ọ bụla ị na-egwụputa, mgbe akara nke Zebra n’onwe ya gasịrị ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Ọ bụrụ na ọ gafee nke ahụ, …Zebra jụrụ ịmalite… |
| `miner_memo` | Na-etinye memo nke e chebere echebe na mmepụta ụgwọ ọrụ. N’adịghị ka `extra_coinbase_data`, ọ bụghị nke ọha: ọ bụ naanị onye nwere viewing key maka Adreesị nnata ga-enwe ike ịgụ ya ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Ọ na-arụ ọrụ naanị mgbe ụgwọ ọrụ gara n’aka onye nnata nke e chebere echebe. Maka Adreesị Oha, …ọ naghị enwe mmetụta n’ụzọ pụtara ìhè… |

### Mepee ọdụ ụgbọ mmiri RPC

Ngwanrọ ịgwụputa na-agwa Zebra okwu site na JSON-RPC, nke na-anọghị n’ọrụ ruo mgbe i nyere ya Adreesị ọ ga-ege ntị na ya ([Book: ngalaba RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 bụ ọdụ ụgbọ mmiri RPC ọkọlọtọ na Mainnet. `127.0.0.1` na-eme ka ọdụ ụgbọ mmiri ahụ ruo naanị site n’otu igwe ahụ.

Kemgbe Zebra 2.0.0, cookie na-echebe ọdụ ụgbọ mmiri RPC; usoro yiri nke zcashd ji mee ihe. Zebra na-ede cookie ahụ mgbe ebe njedebe RPC malitere, ma na-ehichapụ ya mgbe ọ kwụsịrị. Na ndabara, faịlụ ahụ dị na nchekwa cache nke Zebra, dịka `/home/user/.cache/zebra/.cookie` na Linux, ma nwee otu ahịrị:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` na-akwagharị faịlụ ahụ. `rpc.enable_cookie_auth = false` na-ewepụ nyocha ahụ, tinyere naanị ụzọ nyocha onye ọrụ nke ọdụ ụgbọ mmiri RPC nwere: ihe ọ bụla nwere ike iru ọdụ ụgbọ mmiri ahụ nwere ike ịkpọ ya.

### Malite Zebra ma hapụ ya ka o mekọrịta

```bash
zebrad
```

Zebra na-agụ nhazi site n’ebe ndabara. Nyefee `-c /path/to/zebrad.toml` iji faịlụ ọzọ. Chere ka mmekọrịta ahụ gwụ. Log ga-egosi `sync_percent=100.000%` mgbe o mechara ([Book: Ịrụ zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) na-ekwu maka ngwaike na ohere diski.

### Nyochaa ya na getblocktemplate

`getblocktemplate` bụ oku ngwanrọ ịgwụputa na-eme iji nweta ọrụ, ya mere ọ bụkwa ule kacha ọsọ ([Book: Ịnwale nhazi](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Tinye ihe dị n’ime faịlụ cookie gị n’ọnọdụ `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Nhazi na-arụ ọrụ na-eweghachite ihe `result` nwere mpaghara onye na-egwụputa chọrọ, gụnyere `previousblockhash`, `coinbasetxn`, `target` na `height`. Ọ bụrụ na ị tọọ `extra_coinbase_data`, Book na-akọwa otu esi achọta akara gị na `coinbasetxn.data`.

### Tụnye ngwanrọ ịgwụputa gị na ya

Nye ngwanrọ ịgwụputa ma ọ bụ pool gị ebe njedebe RPC, `127.0.0.1:8232`, yana aha njirimara na okwuntughe sitere na cookie. Book na-ekwu na Zebra …na-akwado ụzọ RPC achọrọ iji rụọ ọtụtụ ngwanrọ pool ịgwụputa… ([Book: Ịrụ pool ịgwụputa](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Ihe abụọ sitere na Book ị kwesịrị ịma tupu ịhọrọ ngwanrọ:

- **s-nomp bụ naanị maka nnwale.** Book kpọrọ nhazi s-nomp ya …nnwale… ma kwuo na s-nomp …adabaghị na NU5, ya mere ụfọdụ ọrụ ịgwụputa anaghị arụ ọrụ…. [Ntuziaka ](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html)Testnet na-agbakwụnye na s-nomp …emelitebeghị ya n’ụzọ gọọmentị maka NU5 ma ọ bụ network upgrade ndị e mere ma emechaa… ma na-atụ ndị na-egwụputa maka mmepụta aka na ngwanrọ pool na-akwado network upgrade ndị dị ugbu a.
- **Zebra na-abịa na nchịkọta ngwanrọ dị njikere.** Ebe nchekwa Zebra nwere nhazi Compose nke Docker na [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining), nke na-amalite Zebra tinyere pool ịgwụputa, ma ọ bụrụ na ị rịọ ya, onye na-egwụputa CPU. Pool dị n’ime ya bụ s-nomp, ọ na-amalite na Testnet ma ọ bụrụ na ị gbanweghị ya, ya mere were ya dịka ụzọ isi mụta otu akụkụ dị iche iche si arụkọ ọrụ.

### Ụzọ Docker

Ụzọ kacha dị mkpụmkpụ nke Book bụ onyonyo `zfnd/zebra` Docker, ebe a na-enyefe Adreesị na ọdụ ụgbọ mmiri RPC dịka mgbanwe gburugburu ebe obibi ([Book: Ịgwụputa na Zebra n’ime Docker](https://zebra.zfnd.org/user/mining-docker.html)). Iwu dị n’okpuru bụ nke Book nwere otu mgbanwe: ọ na-ebipụta ọdụ ụgbọ mmiri RPC n’Adreesị loopback nke host naanị, ka igwe ndị ọzọ ghara iru ya.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Nke a na-amalite node Mainnet, na-ebipụta ọdụ ụgbọ mmiri P2P (8233) na host Docker, ma mee ka ọdụ ụgbọ mmiri RPC (8232) ruo naanị site na host n’onwe ya. Bipụta cookie ahụ site na:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Debe `0.0.0.0` n’ime `ZEBRA_RPC__LISTEN_ADDR`.** Nke ahụ bụ Adreesị Zebra na-ege ntị na ya n’ime container. Docker na-ebuga ọdụ ụgbọ mmiri e bipụtara gaa na network interface nke container n’onwe ya, ya mere Zebra na-ege ntị na `127.0.0.1` n’ime container agaghị enweta njikọ ahụ, ọbụna site na host. `127.0.0.1:` dị n’ihu `-p` bụ ihe na-egbochi ọdụ ụgbọ mmiri ahụ ịbanye na netwọk.
- **Iwu Book** na-ebipụta ọdụ ụgbọ mmiri RPC site na `-p 8232:8232`, nke na-emepe ya na network interface niile nke host.
- **Iji mụọ ihe na Testnet**, tinye `-e ZEBRA_NETWORK__NETWORK="Testnet"`, tọọ `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, bipụta `-p 18233:18233` na `-p 127.0.0.1:18232:18232`, ma nye Adreesị Testnet. Adreesị Mainnet na-egbochi Zebra ịmalite na Testnet, otu ahụkwa ka ọ dị n’ụzọ ọzọ.

Ịkwụ ndị na-egwụputa ụgwọ ọrụ na ijikwa e-akpa ego dị n’èzí ngalaba a. Maka akụkụ e-akpa ego, lee [Zallet](/zcash-tech/zallet).

## Ndụmọdụ na Omume Kachasị Mma

- **Ịba uru:** Jiri ihe mgbako (WhatToMine, [ihe mgbako minezec.org](https://minezec.org/calculator/)). Ọnụọgụ na-agbanwe dabere na ọnụ ahịa ZEC, hash rate netwọk, na ọnụego ọkụ eletrik. Z15 Pro bụ igwe ntụaka dị ugbu a maka atụmatụ.
- **Nzuzo:** Họrọ Adreesị unified (`u1…`) na pool anaghị achọ akaụntụ. Nyefee ụgwọ Oha na Adreesị nke e chebere echebe ozugbo. Zere iji Adreesị eme ihe ugboro ugboro.
- **Nchekwa:** Jiri okwuntughe siri ike; mee 2FA ka ọ rụọ ọrụ na pool/e-akpa ego. Ekekọrịtala igodo nzuzo. Gbanwee nzere ndabara ASIC.
- **Nchọpụta nsogbu:** Ọ bụrụ na enweghị shares, lelee firewall, antivirus, ma ọ bụ nhazi na-ezighi ezi. Sonye na ọgbakọ dịka [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ma ọ bụ Reddit r/zec.
- **Nlekota:** Tụnyere hash rate dashboard ASIC na hash rate pool kọrọ. Nyochaa shares ndị a jụrụ ma ọ bụ nke oge ha gafere. Nọgide na-enwe njikọ kwụsiri ike.
- **Gburugburụ:** Ịgwụputa na-eri ike; jiri isi iyi ume ọhụrụ ma ọ bụrụ na o kwere omume. Iji okpomọkụ ọzọ eme ihe nwere ike belata ụfọdụ ụgwọ n’ebe ihu igwe na-ajụ oyi.
- **Mmelite:** Zcash na-aga n’ihu na-agbanwe. Lelee isi mmalite gọọmentị maka mgbanwe netwọk.

## Ibe ndị metụtara ya

- [Zcash Pool Ịgwụputa](/using-zcash/zcash-mining-pools) — ndepụta pool na ntụnyere
- [Zcash Iwu Ego](/start-here/zcash-monetary-policy) — ụgwọ block na iwepụta ego
- [E-akpa ego](/using-zcash/wallets) — họrọ e-akpa ego maka ịnata ụgwọ
- [Zebra Full Node](/zcash-tech/zebra-full-node) — rụọ node nke gị
- [minezec.org](https://minezec.org/) — ntuziaka ubi maka ịgwụputa na Nzuzo (ụlọ, nke a kwadoro, mgbazinye, pool anaghị achọ akaụntụ)
