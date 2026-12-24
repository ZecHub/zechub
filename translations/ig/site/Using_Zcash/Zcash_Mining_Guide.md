<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Peeji"/>
</a>

<<<<<<< HEAD
# Zcash Ntuziaka ịgwụputa: Isonyere pool Ịgwụputa site na iji Ngwaọrụ Onwe Gị

Tụnye Equihash ASIC (ma ọ bụ GPU maka ihe omume ntụrụndụ) gị n’ebe pool dị, soro ndị ọzọ na-egwụputa kerịta ọrụ ahụ, nweta ZEC ụgwọ a na-akwụ mgbe niile kama ichere ọtụtụ afọ ka ị chọta block naanị gị.

> **Ọgụgụ ọzọ**  
> Maka ntuziaka ọzọ lekwasịrị anya na Nzuzo, nke na-akọwa ịgwụputa n’ụlọ (gụnyere ọkụ 240 V na iji okpomọkụ ọzọ), pool ndị na-achọghị akaụntụ / KYC, ụgwọ nke e chebere echebe, ịkwụ ụgwọ maka ịgwụputa nke onye ọzọ kwadoro, na ịgbazite hash rate, lee [minezec.org](https://minezec.org/). Ọ bụ akụrụngwa obodo nọọrọ onwe ya.
=======
# Zcash Ntuziaka Ịgwụputa: Isonyere Pool Ịgwụputa site na Ngwaọrụ Nke Onwe

Tụkwasị Equihash ASIC (ma ọ bụ GPU maka ntụrụndụ) gị na pool, kerịta ọrụ ahụ na ndị ọzọ na-egwụputa, ma nata ịkwụ ụgwọ ZEC kwụ chịm kama ichere ọtụtụ afọ maka block nke naanị gị.

> **Ịgụkwu**  
> Maka ntuziaka bara uru gbadoro ụkwụ na Nzuzo nke na-ekpuchi ịgwụputa n'ụlọ (gụnyere ọkụ eletrik 240 V na iji okpomọkụ eme ihe ọzọ), pool na-enweghị akaụntụ / nke na-achọghị KYC, ịkwụ ụgwọ nke e chebere echebe, ịgwụputa a na-akwado, na mgbazinye hashrate, lee [minezec.org](https://minezec.org/). Ọ bụ akụrụngwa nọọrọ onwe ya nke obodo.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Na Nkenke

<<<<<<< HEAD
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
=======
* Zcash na-eji [Equihash](/zcash-tech/equihash) proof of work. ASIC na-achị network, ya mere GPU bụkarị maka ndị na-eme ya maka ntụrụndụ na ule.
* Ịgwụputa naanị gị anaghị ahụkarị block maka nhazi nta. Pool na-ejikọta hashrate ma kwụọ gị òkè nke block ọ bụla ọ chọtara.
* Ị chọrọ ihe atọ: Adreesị akpa ego Zcash maka ịkwụ ụgwọ, ngwaọrụ ịgwụputa, na sọftụwia ịgwụputa (ma ọ bụ dashboard arụnyere n'ime ASIC).
* Họrọ adreesị jikọtara ọnụ (`u1…`) maka ịkwụ ụgwọ nke e chebere echebe ebe pool kwadoro ya. Chebe ego a kwụrụ n'ihu ọha ngwa ngwa.
* Pool dị iche n'ugwo (na-adịkarị 0–3%), usoro ịkwụ ụgwọ (PPLNS, PPS+, TIDES, wdg.), opekempe ịkwụ ụgwọ, nkwado nke e chebere echebe, na ebe sava dị.
* Buru ụzọ lelee uru ọ bara: ọnụahịa ọkụ eletrik, ọnụahịa ngwaọrụ, na ọnụahịa ZEC na-ekpebi ma ịgwụputa ga-akwụ gị uru ma ọlị.
* Ụzọ dị elu: gbaa Zebra ma ọ bụ [Zakura](/zcash-tech/zakura-node) node nke gị ma gwuo megide `getblocktemplate` RPC ya.

## Nkọwa Isi

Ịgwụputa [mining] bụ otu esi emepụta block Zcash ọhụrụ. Ndị na-egwụputa na-asọ mpi idozi mgbagwoju anya Equihash; azịza ziri ezi mbụ na-agbakwunye block na-esote ma nweta ụgwọ block. Ka hashrate ị na-enye na-adị ukwuu, ka ị na-emeri ugboro ugboro, mana megide network nke taa, otu ngwaọrụ ụlọ agaghị emerikarị naanị ya.

Pool ịgwụputa na-edozi nke a. Pool na-enye onye ọ bụla na-egwụputa obere akụkụ ọrụ a na-akpọ shares. Share ọ bụla a nabatara na-egosi na ị nyere hashrate. Mgbe onye ọ bụla nọ na pool chọtara block, a na-ekewa ụgwọ ahụ dabere na shares, a na-akwụ gịkwa ụgwọ ozugbo nguzo gị gafere opekempe pool.

Nhazi ahụ nwere akụkụ ise, nke akọwara nzọụkwụ n'ụzọ nzọụkwụ n'okpuru:

1. Adreesị akpa ego iji nata ịkwụ ụgwọ.
2. Ngwaọrụ: karịsịa Equihash ASIC (GPU naanị maka ntụrụndụ/ule).
3. Pool (nhọrọ nwere akaụntụ ma ọ bụ na-enweghị akaụntụ dị).
4. Sọftụwia ịgwụputa atụnyere na sava stratum nke pool, nke nwere `YOUR_ADDRESS.WORKER_NAME` dịka aha onye ọrụ.
5. Nlekota: shares a nabatara, hashrate, okpomọkụ, na nguzo a na-akwụghị.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Okwu mmalite

<<<<<<< HEAD
Zcash (ZEC) bụ cryptocurrency lekwasịrị anya na Nzuzo, nke na-eji algọridim proof-of-work Equihash maka ịgwụputa. Ịgwụputa Zcash gụnyere iji ike mgbakọ na mwepụ dozie nsogbu mgbakọ dị mgbagwoju anya, kwado Azụmahia, ma chekwaa netwọk iji nweta ụgwọ ZEC. N’ihi na ihe isi ike nke netwọk ahụ dị elu, a naghị atụ aro ka ọtụtụ ndị ọrụ gwuoputa naanị ha. Isonyere pool ịgwụputa bụ ụzọ kachasị mma iji nweta ụgwọ na-aga n’ihu site n’ịjikọta hash power gị na nke ndị ọzọ.

Ntuziaka a lekwasịrị anya n’ịgwụputa Zcash site na iji ngwaọrụ nke gị. ASIC na-arụ ọrụ nke ọma karịa GPU nke ukwuu. Lelee uru ị ga-enweta site na ngwá ọrụ dịka [WhatToMine](https://whattomine.com/) ma ọ bụ ihe mgbako [minezec.org](https://minezec.org/calculator/), n’ihi na ọnụ ahịa ọkụ, ọnụ ahịa ngwaọrụ, na ọnụ ahịa ZEC na-agbanwe ihe ga-esi na ya pụta. Ịgwụputa nwere ike ọ gaghị abara onye ọ bụla uru; nyochaa iwu mpaghara unu na ọnụego ọkụ eletrik.
=======
Zcash (ZEC) bụ cryptocurrency gbadoro ụkwụ na Nzuzo nke na-eji algorithm proof-of-work Equihash maka ịgwụputa. Ịgwụputa Zcash gụnyere iji ike kọmputa dozie nsogbu mgbakọ na mwepụ dị mgbagwoju anya, ikwenye Azụmahia, na ichekwa network iji gbanwere maka ụgwọ ọrụ ZEC. N'ihi nnukwu ihe isi ike network, a naghị atụ aro ịgwụputa naanị gị maka ọtụtụ ndị ọrụ. Isonyere pool ịgwụputa bụ ụzọ kacha mma isi nweta ụgwọ ọrụ kwụ chịm site n'ijikọta hash power gị na nke ndị ọzọ.

Ntuziaka a gbadoro ụkwụ na ịgwụputa Zcash site na ngwaọrụ nke onwe. ASIC na-arụ ọrụ nke ọma karịa GPU. Lelee uru ọ bara site n'ngwá ọrụ dịka [WhatToMine](https://whattomine.com/) ma ọ bụ mgbako [minezec.org](https://minezec.org/calculator/), n'ihi na ụgwọ ọkụ eletrik, ọnụahịa ngwaọrụ, na ọnụahịa ZEC na-agbanwe nsonaazụ ahụ. Ịgwụputa nwere ike ọ gaghị aba uru maka mmadụ niile; nyochaa iwu mpaghara na ọnụego ike.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Oge block na ụgwọ ọrụ

<<<<<<< HEAD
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
=======
NU7 mere ka ZIP 218 rụọ ọrụ, nke na-ebelata oge block e zubere site na sekọnd 75 ruo sekọnd 25 (block 3,456 kwa ụbọchị) ma debe ụgwọ block na 0.52083333 ZEC. N'ime ụgwọ ọ bụla, 80% na-aga n'aka onye na-egwụputa (~0.4167 ZEC), 12% na-aga n'aka ego nke ndị ji coin na-achịkwa, na 8% na-aga Zcash Community Grants. Mwepụta kwa ụbọchị na-adị ihe fọrọ nke nta ka ọ bụrụ otu ihe ahụ tupu NU7 n'ihi na block na-abịa ugboro atọ karịa. Oge halving [halving] bụ block 5,040,000. Lee [Zcash Iwu Ego ](/start-here/zcash-monetary-policy) maka usoro oge zuru ezu.

Nye onye na-egwụputa, nke a pụtara na block na shares pool na-abịa ugboro ugboro, mana nke ọ bụla nwere obere ụgwọ. Òkè ị tụrụ anya ya n'ọrụ ụgwọ kwa ụbọchị ka dabere na hashrate gị ma e jiri ya tụnyere network dum.

## Ihe A Chọrọ

### Ngwaọrụ

**Ịgwụputa ASIC (a tụrụ aro):**

- ASIC dakọtara na Equihash dịka Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) ma ọ bụ ngwaọrụ mbụ nke usoro Z15.
- ASIC Equihash zuru oke nke ugbu a na-achọkarị sekit 200–240 V pụrụ iche (yiri oghere ọkụ igwe nkụ). Hazie maka ibu na-aga n'ihu na nrụnye eletrik kwesịrị ekwesị.
- Igwe ndị a na-eme nnukwu ụda (~75 dB) ma na-emepụta okpomọkụ dị ukwuu. Ha dabara maka ebe pụrụ iche dịka gareji, ebe a na-arụ ọrụ, ma ọ bụ n'èzí. Enwere ike iji okpomọkụ ahụ kpoo ebe obibi n'ọnwa oyi.
- Zụta n'aka ebe a tụkwasịrị obi. A ka na-emepụta obere ngwaọrụ ụlọ ọhụrụ nke na-eji ike dị ntakịrị; nyochaa nkọwapụta tupu ịzụta.

**Ịgwụputa GPU (naanị maka ntụrụndụ / ule):**

- GPU NVIDIA ma ọ bụ AMD nke nwere opekata mpe 4 GB VRAM (dịka RTX 3060 ma ọ bụ nke yiri ya).
- Ha anaghị arụ ọrụ nke ọma dịka ASIC. Ngwaọrụ nwere ọtụtụ GPU nwere ike iru hashrate dị obere, mana ha anaghị asọ mpi n'ihe gbasara uru.
- Ọ chọrọ motherboard dabara adaba, PSU zuru ezu, na ezigbo jụrụ oyi.

**N'ozuzu:** Ịntanetị kwụ chịm na kọmputa maka nhazi/nlekota. ASIC na-achị network.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Sọftụwia

<<<<<<< HEAD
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
=======
- **Sistemu Ọrụ:** Windows 10/11 ma ọ bụ Linux (a tụrụ aro Ubuntu maka nkwụsi ike).
- **Sọftụwia Ịgwụputa:**
  - Maka ASIC: Jiri firmware/dashboard nke onye nrụpụta wuru n'ime ya (dịka web interface nke Bitmain).
  - Maka GPU: lolMiner (na-akwado AMD/NVIDIA), GMiner, ma ọ bụ miniZ (gbadoro ụkwụ na NVIDIA). Budata site na repo GitHub gọọmentị (dịka github.com/Lolliedieb/lolMiner-releases).
- **E-akpa ego:** E-akpa ego Zcash iji nata ịkwụ ụgwọ. Ndị a tụrụ aro:
  - Nke e chebere echebe / jikọtara ọnụ: E-akpa ego ZODL, Zingo (Ekwentị/Desktop), Zkool (ekwentị/desktop).
  - Họrọ adreesị jikọtara ọnụ (`u1…`) maka ịkwụ ụgwọ nke e chebere echebe ebe pool kwadoro ya.
  - Adreesị Oha [transparent] (`t1…`) dị mfe karị mana nwere Nzuzo dị ntakịrị — chebe ya ngwa ngwa.
  - Budata site na [wallets](/using-zcash/wallets). Kwado Mkpuru mgbake gị nke ọma.

### Ndị Ọzọ

- **Ọkụ eletrik:** Gbakọọ ụgwọ nke ọma. Z15 Pro na-eji ihe dịka 2.8 kW n'aga n'ihu.
- **Antivirus:** Gbanyụọ ya n'oge nhazi n'ihi na o nwere ike ịkpọ ndị na-egwụputa ihe iyi egwu.
- **Ihe gbasara Nzuzo:** Coin a gwupụtara ọhụrụ enweghị akụkọ ịzụta na chain. Ihe mgbaàmà off-chain (ndekọ ịzụta ngwaọrụ, akwụkwọ ụgwọ ọkụ, IP address na pool) ka nwere ike ịdị. Họrọ pool na-enweghị akaụntụ na ịkwụ ụgwọ nke e chebere echebe ebe ọ bara uru.

## Ntuziaka Nzọụkwụ-site-na-Nzọụkwụ Maka Isonyere Pool Ịgwụputa
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Nzọụkwụ 1: Hazie E-akpa ego Zcash Gị

<<<<<<< HEAD
1. Budata ma wụnye e-akpa ego site na webụsaịtị gọọmentị Zcash [wallets](/using-zcash/wallets).
2. Mepụta e-akpa ego ọhụrụ ma debe Mkpuru mgbake gị n’ebe nchekwa.
3. Mepụta Adreesị nnata ego. Họrọ Adreesị jikọtara ọnụ (`u1…`) maka ụgwọ nke e chebere echebe ma ọ bụrụ na pool na-akwado ya. Detuo ya.
4. Ọ bụrụ na ị na-eji Adreesị Oha (`t1…`), jiri ya naanị maka ịgwụputa ma chebe ego ahụ ngwa ngwa.
=======
1. Budata ma wụnye e-akpa ego site na weebụsaịtị Zcash gọọmentị [wallets](/using-zcash/wallets).
2. Mepụta e-akpa ego ọhụrụ ma kwado Mkpuru mgbake gị nke ọma.
3. Mepụta Adreesị akpa ego nnata. Họrọ adreesị jikọtara ọnụ (`u1…`) maka ịkwụ ụgwọ nke e chebere echebe ma ọ bụrụ na pool kwadoro ya. Detuo ya.
4. Ọ bụrụ na ị na-eji Adreesị akpa ego Oha (`t1…`), jiri ya naanị maka ịgwụputa ma chebe ego ahụ ngwa ngwa.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Nzọụkwụ 2: Kwadebe Ngwaọrụ Gị

**Maka ASIC:**

<<<<<<< HEAD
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
=======
1. Jikọọ ASIC na sekit ọkụ 200–240 V dabara adaba na Ethernet.
2. Chọta IP address ya site na network scanner ma ọ bụ ngwá ọrụ onye nrụpụta.
3. Banye na dashboard weebụ (nzere ndabara na-abụkarị root/root — gbanwee ha).

**Maka GPU (naanị maka ntụrụndụ):**

1. Wụnye GPU n'ime PC gị ma melite drivers (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Mee overclock ma ọ bụrụ na ị nwere ahụmịhe (jiri MSI Afterburner maka nkwụsi ike; chọọ +100-200 core clock, -500 memory maka ịrụ ọrụ nke ọma).

> **Ịdọ aka ná ntị:** Hụ na ikuku na-agafe nke ọma. Ịgwụputa na-emepụta okpomọkụ dị ukwuu. Malite ntakịrị maka ule.

### Nzọụkwụ 3: Họrọ ma Sonyere Pool Ịgwụputa

Pool ịgwụputa na-ekesa ọrụ ma kesaa ụgwọ dabere na hashrate ị nyere. Họrọ dabere n'ugwo (na-adịkarị 0–3%), usoro ịkwụ ụgwọ, opekempe ịkwụ ụgwọ, nkwado nke e chebere echebe/jikọtara ọnụ, ebe sava dị (latency dị ala), ntụkwasị obi, na ma achọrọ akaụntụ ma ọ bụ KYC.

**Pool ndị obodo na-eji.** Ugwo, opekempe ịkwụ ụgwọ, na iwu na-agbanwe — kwado ha na saịtị pool ọ bụla:

- **2Miners** (zec.2miners.com): ugwo ~1%, PPLNS (nhọrọ ịgwụputa naanị gị dị), enweghị ndebanye aha achọrọ.
- **F2Pool** (zec.f2pool.com): usoro PPS+, nkwado ọtụtụ coin.
- **ViaBTC** (zec.viabtc.com): nhọrọ PPS+/PPLNS, sava ụwa niile.
- **AntPool** (zec.antpool.com): metụtara Bitmain, dị mma maka ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Pool ịgwụputa Zcash ọkachamara nke Foundry Digital. Ọ na-eji ịkwụ ụgwọ PPLNS, na-enye nlekota ụgwọ ọrụ Oha na nkwado ọkwa ụlọọrụ. Ọ kacha dabara maka ndị na-egwụputa ASIC ụlọọrụ na nnukwu ọnụ ọgụgụ; ọ chọrọ nkwenye akaụntụ.
- **Luxor**: Pool guzosiri ike nke nwere nhọrọ FPPS.
- **Sovright** (mining.sovright.com): Pool Zcash wuru na Stratum V2, nke a na-agba dịka testnet ọha. Enweghị ịkwụ ụgwọ ZEC dị ndụ ugbu a, ya mere were ya dịka ụzọ iji nwalee nhazi gị kama isi enweta ego. Lee ngalaba pụrụ iche dị n'okpuru maka nkọwa.
- Ndị ọzọ: Kryptex Pool, Sluicey, na nhọrọ nta na-enweghị akaụntụ.

Maka ndekọ gbadoro ụkwụ na Nzuzo nke na-edepụta pool na-enweghị akaụntụ / nke na-achọghị KYC na mbụ (gụnyere nhọrọ nwere coinbase nke e chebere echebe ma ọ bụ ịkwụ ụgwọ `u1`), lee [minezec.org/pools](https://minezec.org/pools/). Họrọ pool nta mgbe ọ bara uru iji kwado decentralization. Na-enyocha endpoints stratum, ugwo, na iwu ịkwụ ụgwọ ugbu a na saịtị pool n'onwe ya mgbe niile.

1. Gaa na weebụsaịtị pool (ma ọ bụ detuo adreesị stratum maka pool na-enweghị akaụntụ).
2. Mepụta akaụntụ ma ọ bụrụ na achọrọ, ma ọ bụ jiri Adreesị akpa ego gị.
3. Tinye Adreesị akpa ego Zcash gị maka ịkwụ ụgwọ.
4. Detuo sava stratum na port pool maka mpaghara gị.

### Nzọụkwụ 4: Wụnye ma Hazie Sọftụwia Ịgwụputa

**Maka ASIC (ihe atụ: Bitmain Antminer):**

1. Banye na dashboard weebụ.
2. Gaa na Nhazi Miner.
3. Tinye nkọwa pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (ma ọ bụ endpoint pool tụrụ aro)
   - Aha onye ọrụ: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Paswọọdụ: `x` (ma ọ bụ dịka pool siri kọwaa)
4. Chekwaa ma malitegharịa miner.

**Maka GPU (ihe atụ: lolMiner):**
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

<<<<<<< HEAD
Dochie `YOUR_WALLET_ADDRESS` na Adreesị ZEC gị ma tọọ aha worker. Jiri sava mpaghara ma ọ bụrụ na ha dị (dịka `eu.zec.2miners.com:1010`).

**Maka ngwanrọ ndị ọzọ (dịka GMiner):**
=======
Dochie `YOUR_WALLET_ADDRESS` na Adreesị akpa ego ZEC gị ma debe aha worker. Jiri sava mpaghara ebe ha dị (dịka `eu.zec.2miners.com:1010`).

**Maka sọftụwia ndị ọzọ (dịka GMiner):**
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

<<<<<<< HEAD
**Nnwale:** Gbaa ya ruo nkeji 10–15; lelee console maka shares a nabatara na hash rate.
=======
**Ule:** Gbaa ya nkeji 10–15; lelee console maka shares a nabatara na hashrate.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Nzọụkwụ 5: Malite Ịgwụputa ma Lekọta Ya

<<<<<<< HEAD
1. Mepee miner: ọ ga-ejikọta na pool ma malite izipu shares.
2. Nyochaa site na:
   - Dashboard pool (maka pool ndị na-achọghị akaụntụ, chọọ site na Adreesị akpa ego): hash rate, ego a na-akwụghị, na ọnụ ọgụgụ.
   - Console ngwanrọ ma ọ bụ dashboard ASIC: njehie, okpomọkụ (debe ya n’ókè onye nrụpụta kwuru).
   - Ngwá ọrụ: Jiri HiveOS ma ọ bụ OS SimpleMining maka njikwa igwe ịgwụputa dịpụrụ adịpụ.
3. Ịkwụ ụgwọ: Ọtụtụ pool na-akwụ na-akpaghị aka mgbe ị ruru opekempe (dịka 0.05 ZEC). Lelee iwu pool.

### Nleba anya Pool Foundry Zcash
=======
1. Bido miner: ọ ga-ejikọ na pool ma malite izipu shares.
2. Lekọta site na:
   - Dashboard pool (chọọ site na Adreesị akpa ego maka pool na-enweghị akaụntụ): hashrate, nguzo a na-akwụghị, na stats.
   - Console sọftụwia ma ọ bụ dashboard ASIC: njehie, okpomọkụ (debe ya n'ime oke onye nrụpụta).
   - Ngwá ọrụ: Jiri HiveOS ma ọ bụ SimpleMining OS maka ijikwa rig n'ime anya.
3. Ịkwụ ụgwọ: Ọtụtụ pool na-akwụ ụgwọ ozugbo mgbe ị ruru opekempe (dịka 0.05 ZEC). Lelee iwu pool.

### Ileba Anya na Foundry Zcash Pool
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

Maka ndị ọrụ Foundry Zcash Pool:

<<<<<<< HEAD
- Nyochaa arụmọrụ miner site na dashboard pool Foundry.
- Lelee:
  - Ndị worker na-arụ ọrụ
  - Hash rate a kọrọ
=======
- Lekọta arụmọrụ miner site na dashboard pool Foundry.
- Lelee:
  - Workers na-arụ ọrụ
  - Hashrate a kọrọ
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)
  - Shares a nabatara
  - Ụgwọ ọrụ a tụrụ anya
  - Ọnọdụ ịkwụ ụgwọ

<<<<<<< HEAD
N’ihi na Foundry na-eji ụdị ụgwọ PPLNS, ụgwọ ịgwụputa na-adabere na shares e nyere n’ime oge nlele ụgwọ pool kama ịdabere naanị na hash rate ozugbo.

Ụzọ nleba anya a tụrụ aro:

- Tulee hash rate dashboard ASIC na hash rate Foundry kọrọ.
- Nyochaa shares a jụrụ, shares ochie, ma ọ bụ nsogbu njikọ.
- Debe njikọ netwọk kwụsiri ike n’ihi na nkwụsị na-ebelata shares e zigara na ụgwọ enwere ike inweta.
=======
N'ihi na Foundry na-eji ụdị ụgwọ ọrụ PPLNS, ụgwọ ọrụ ịgwụputa na-adabere na shares enyere n'oge windo ụgwọ pool karịa hashrate ozugbo naanị ya.

Omume nlekota a tụrụ aro:

- Tulee hashrate dashboard ASIC na hashrate Foundry kọrọ.
- Nyochaa shares a jụrụ ajụ, shares stale, ma ọ bụ njikọ na-adịghị kwụ chịm.
- Debe njikọ network kwụ chịm n'ihi na oge nkwụsị na-ebelata shares ezitere na ụgwọ ọrụ nwere ike ịdị.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Ụzọ Ndị Ọzọ Isi Nweta Hash Rate

<<<<<<< HEAD
- **Ịgwụputa nke onye ọzọ kwadoro:** Igwe ahụ bụ nke gị; ebe ahụ na-ahụ maka ọkụ, jụrụ oyi, na ọtụtụ mgbe mmezi. Ị ka na-ahọrọ pool na Adreesị ịkwụ ụgwọ. Lee [minezec.org hosted mining](https://minezec.org/hosting/).
- **Ịgbazite hash rate:** Gbazite hash rate Equihash n’ebe a na-ere ma ọ bụ na-agbazinye ya ma tụnye ya n’ebe pool dị. Ị gaghị achọ ebe ị ga-edobe ngwaọrụ, mana ọnụ ahịa nwere ike karịa ego a na-enweta, ọnụ ahịa ya na-agbanwekwa. Lee [minezec.org hashrate rental](https://minezec.org/rental/).
=======
- **Ịgwụputa a na-akwado:** Ị nwere igwe ahụ; ụlọ ọrụ na-ahụ maka ọkụ eletrik, jụrụ oyi, ma ọtụtụ mgbe nrụzi. Ị ka na-ahọrọ pool na Adreesị akpa ego ịkwụ ụgwọ. Lee [minezec.org hosted mining](https://minezec.org/hosting/).
- **Mgbazinye Hashrate:** Gbaziri hashrate Equihash n'ahịa ma tụọ ya na pool. Enweghị ngwaọrụ ị ga-edebe, mana ụgwọ nwere ike ịgafe ego a na-enweta na ọnụahịa na-agbanwe. Lee [minezec.org hashrate rental](https://minezec.org/rental/).
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Sovright: Pool Testnet na Netwọk Relay

<<<<<<< HEAD
Sovright (sovright.com) na-arụ pool ịgwụputa Stratum V2 na netwọk relay block dị iche. Ha na-arụ ọrụ dị iche iche, ya mere akọwara ha iche iche n’okpuru.

### Pool Ịgwụputa (mining.sovright.com)

Pool Sovright na-arụ ọrụ na testnet ọha Zcash (NU6, Stratum V2), ọ bụghị mainnet. Testnet anaghị akwụ ezigbo ZEC. Jiri ya nwalee nhazi miner gị, ọ bụghị iji nweta ego.

- Ọ dịghị mkpa ịmepụta akaụntụ iji malite. Tụnye miner CPU ma ọ bụ ASIC Equihash gị n’ebe pool dị, shares gị ga-apụta na dashboard dị ndụ.
- Sovright na-ebipụtakwa proxy Stratum V2 nke koodu ya ghe oghe, maka ndị na-egwụputa chọrọ ịhọrọ block template nke ha kama ịnara naanị ọrụ pool:
=======
Sovright (sovright.com) na-agba pool ịgwụputa Stratum V2 na network relay block dị iche. Ha na-arụ ọrụ dị iche, ya mere a kọwara ha iche n'okpuru.

### Pool Ịgwụputa (mining.sovright.com)

Pool Sovright na-agba na testnet Zcash ọha (NU6, Stratum V2), ọ bụghị mainnet. Testnet anaghị akwụ ezigbo ZEC. Jiri ya nwalee nhazi miner gị, ọ bụghị iji nweta ego.

- Achọghị akaụntụ iji malite. Tụọ miner CPU ma ọ bụ ASIC Equihash gị na pool, shares gị ga-apụta na dashboard dị ndụ.
- Sovright na-ebipụtakwa proxy Stratum V2 open source maka ndị na-egwụputa chọrọ ịhọrọ block templates nke ha kama ịnara naanị ọrụ pool:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

<<<<<<< HEAD
  Tụnye miner gị na proxy kama ijikọ ya na pool ozugbo:
=======
  Tụọ miner gị na proxy kama na pool ozugbo:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  jiri aha worker dịka `yourname.rig1`.

<<<<<<< HEAD
- Peeji Oha nke Sovright na-ekwu na iwu ya bụ itinye Azụmahia niile, gụnyere nke e chebere echebe, n’adịghị ka ụfọdụ pool na-ewepụ ha. A na-etinye nkwenye e binyere aka na block nke ọ bụla ka e wee nwee ike nyochaa iwu ahụ n’onwe ya.
- Mepụta akaụntụ na mining.sovright.com (Google ma ọ bụ jiri email banye) iji soro ndị worker nke gị kama iji data dashboard ihe atụ.
=======
- Ibe nghọta Oha nke Sovright na-ekwu maka iwu “gụnye ha niile” maka Azụmahia nke e chebere echebe, n'adịghị ka ụfọdụ pool na-ewepụ ha. Block ọ bụla na-enweta nkwenye edebanyere aha ka enwere ike ịlele iwu ahụ n'onwe ya.
- Mepụta akaụntụ na mining.sovright.com (Google ma ọ bụ nbanye email) iji soro workers nke gị kama data dashboard ihe atụ.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Netwọk Relay (relay.sovright.com)

<<<<<<< HEAD
Sovright na-arụkwa netwọk relay block ọha dị iche na mainnet Zcash. Mgbe pool chọtara block, ọsọ block ahụ ji erute netwọk ndị ọzọ na-ekpebi ugboro ole a ga-atụfu ya dịka orphan; nke a pụtara na ọ tụfuru asọmpi mgbasa ozi, ụgwọ ya efukwaala. Relay ahụ na-ebufe block gafee mpaghara anọ site na iji compact block relay na mgbazi njehie mgbasa ozi.

Dashboard ọha na-egosi ihe na-eme ozugbo: mpaghara jikọrọ na relay na-ahụ block ọhụrụ n’oge dị nnọọ ala karịa ọkara oge mgbasa ozi peer to peer nkịtị na-ewe, dashboard ahụ na-esokwa ọnụego orphan netwọk dị ndụ.

Nke a bụ akụrụngwa maka ndị na-arụ pool, ọ bụghị maka ndị mmadụ n’otu n’otu na-egwụputa. Ebe nchekwa mining-infra Sovright nke koodu ya ghe oghe na-akọwa submitblock relay gateway iji zipụ block ndị a chọtara n’ime mesh ngwa ngwa karịa P2P e wuru n’ime ya. Iji jikọọ, kpọtụrụ Sovright ozugbo (support@sovright.com) maka Adreesị relay peer na igodo auth.

## Ịgwụputa megide node Zebra nke gị

Ihe niile dị n’elu na-eduga onye na-egwụputa gị n’ebe pool onye ọzọ nọ. Ụzọ ọzọ bụ ịrụ node n’onwe gị, ka ngwanrọ ịgwụputa gị rịọ ya maka ọrụ. Ebe ọ bụ na zcashd kwụsịrị ịrụ ọrụ na 18 July 2026, nke a pụtara [Zebra](/zcash-tech/zebra-full-node), node nke ngalaba a na-ekwu maka ya.

Ọrụ Zebra pere mpe ma doo anya: ọ na-ewu ndebiri block ma na-anabata block ndị e doziri site na interface RPC ya. Ngwanrọ ịgwụputa na-eme hashing, ebe nkesa ụgwọ ọrụ n’etiti ọtụtụ ndị na-egwụputa bụ ọrụ ngwanrọ pool. Ma ịgwụputa naanị gị ọ ga-achọta block dabere n’oke hash rate netwọk nke gị, ngalaba a anaghị anwa ịkọwa ya. Ọ bụ ya mere mmeghe ibe a anaghị atụ aro ịgwụputa naanị gị nye ọtụtụ ndị ọrụ.

Nzọụkwụ ndị a na-eso ibe abụọ nke Zebra Book, [Ịgwụputa Zcash na Zebra](https://zebra.zfnd.org/user/mining.html) na [Ịgwụputa na Zebra n’ime Docker](https://zebra.zfnd.org/user/mining-docker.html), dịka ha dị na 8 October 2026. Aha igodo na ntọala ndabara na-agbanwe n’etiti mwepụta dị iche iche, ya mere lelee Book tupu ịdabere n’otu n’ime ha.

### Tọọ Adreesị akpa ego ga-anata ụgwọ ọrụ

Mepụta faịlụ nhazi nwere ntọala ndabara, ma dezie ya:
=======
Sovright na-agbakwa network relay block ọha iche na mainnet Zcash. Mgbe pool chọtara block, ọsọ block ahụ si ruo network ndị ọzọ na-ekpebi ugboro ole a ga-ahapụ ya, nke pụtara na ọ tụfuru asọmpi mgbasa ma ụgwọ ya efuo. Relay na-ebuga block n'ofe mpaghara anọ site na relay block kọmpat nwere mgbazi njehie n'ihu.

Dashboard ọha na-egosi mmetụta ahụ ozugbo: mpaghara ejikọrọ na relay na-ahụ block ọhụrụ n'ime oge dị obere karịa ọkara oge peer to peer gossip nkịtị na-ewe, dashboard ahụ na-esokwa ọnụego orphan dị ndụ nke network.

Nke a bụ akụrụngwa maka ndị na-arụ pool, ọ bụghị ndị na-egwụputa n'otu n'otu. Repo mining-infra open source nke Sovright na-edepụta submitblock relay gateway maka ịgbasa block achọtara n'ime mesh ngwa ngwa karịa P2P nke e wuru n'ime ya. Iji jikọọ, kpọtụrụ Sovright ozugbo (support@sovright.com) maka adreesị relay peer na auth key.

## Ịgwụputa megide node Zebra nke gị

Ihe niile dị n'elu na-atụ onye na-egwụputa gị aka na pool onye ọzọ. Ụzọ ọzọ bụ ịgba node n'onwe gị ma mee ka ngwanrọ ị na-eji egwuputa jụọ ya ọrụ. Ebe zcashd kwụsịrị na 18 Julaị 2026, nke ahụ pụtara [Zebra](/zcash-tech/zebra-full-node), node nke akụkụ a na-ekpuchi.

Akụkụ Zebra dị ntakịrị ma doo anya: ọ na-emepụta block template ma na-anabata block edoziworo site na RPC interface ya. Ngwanrọ ịgụpụta na-arụ hashing, ebe ikesa ụgwọ ọrụ n'etiti ọtụtụ ndị na-egwụputa bụ ọrụ ngwanrọ pool. Ma ịgụpụta naanị gị ga-achọta block dabere n'oke hash rate netwọk ị nwere, nke akụkụ a anaghị anwa ịtụle. Nke a bụ ihe mere mmeghe nke ibe a anaghị atụ aro solo mining maka ọtụtụ ndị ọrụ.

Usoro ndị a na-agbaso ibe abụọ nke Akwụkwọ Zebra, [Ịgwụputa Zcash site na Zebra](https://zebra.zfnd.org/user/mining.html) na [Ịgwụputa site na Zebra n'ime Docker](https://zebra.zfnd.org/user/mining-docker.html), dịka ha dị na 8 Ọktoba 2026. Aha igodo na ndabara na-agbanwe n'etiti releases, ya mere lelee Akwụkwọ ahụ tupu ịdabere na otu.

### Tọọ Adreesị akpa ego [address] nke na-anata ụgwọ ọrụ

Mepụta faịlụ config nwere ntọala ndabara, wee dezie ya:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

<<<<<<< HEAD
A chọrọ Adreesị akpa ego onye na-egwụputa ([Book: Adreesị onye na-egwụputa](https://zebra.zfnd.org/user/mining.html#miner-address)):
=======
A chọrọ Adreesị akpa ego onye na-egwụputa ([Akwụkwọ: Adreesị akpa ego onye na-egwụputa](https://zebra.zfnd.org/user/mining.html#miner-address)):
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

<<<<<<< HEAD
Zebra na-anabata Adreesị Oha P2PKH ma ọ bụ P2SH, Adreesị Sapling, ma ọ bụ Unified Address. Maka Unified Address nwere ihe nnata karịrị otu, Book na-ekwu na Zebra na-akwụ otu onye nnata, …na-ahọrọ Orchard, emesịa Sapling, emesịa Oha….
=======
Zebra na-anabata Adreesị akpa ego P2PKH ma ọ bụ P2SH Oha [transparent], Adreesị akpa ego Sapling, ma ọ bụ Unified Address. Maka Unified Address nwere ihe nnata karịrị otu, Akwụkwọ ahụ kwuru na Zebra na-akwụ otu onye nnata, “na-ahọrọ Orchard mbụ, emesịa Sapling, emesịa Oha”.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

Igodo nhọrọ abụọ na-aga n'otu ngalaba `[mining]`:

| Igodo | Ihe ọ na-eme | Oke |
|---|---|---|
<<<<<<< HEAD
| `extra_coinbase_data` | Na-agbakwunye akara ọha, dịka aha pool, na ntinye coinbase nke block ọ bụla ị na-egwụputa, mgbe akara nke Zebra n’onwe ya gasịrị ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Ọ bụrụ na ọ gafee nke ahụ, …Zebra jụrụ ịmalite… |
| `miner_memo` | Na-etinye memo nke e chebere echebe na mmepụta ụgwọ ọrụ. N’adịghị ka `extra_coinbase_data`, ọ bụghị nke ọha: ọ bụ naanị onye nwere viewing key maka Adreesị nnata ga-enwe ike ịgụ ya ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Ọ na-arụ ọrụ naanị mgbe ụgwọ ọrụ gara n’aka onye nnata nke e chebere echebe. Maka Adreesị Oha, …ọ naghị enwe mmetụta n’ụzọ pụtara ìhè… |
=======
| `extra_coinbase_data` | Na-agbakwunye tag ọha, dịka aha pool, na coinbase input nke block ọ bụla ị na-egwuputa, mgbe akara nke Zebra gasịrị ([Akwụkwọ](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Karịa nke ahụ, “Zebra jụrụ ịmalite” |
| `miner_memo` | Na-etinye memo na nzuzo na output ụgwọ ọrụ. N'adịghị ka `extra_coinbase_data`, ọ bụghị nke ọha: naanị onye nwere viewing key maka Adreesị akpa ego na-anata ya nwere ike ịgụ ya ([Akwụkwọ](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Ọ na-arụ ọrụ naanị mgbe ụgwọ ọrụ na-aga onye nnata nke e chebere echebe [shielded]. Site na Adreesị akpa ego Oha, ọ “enweghị mmetụta nwayọọ nwayọọ” |
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Mepee ọdụ ụgbọ RPC

<<<<<<< HEAD
Ngwanrọ ịgwụputa na-agwa Zebra okwu site na JSON-RPC, nke na-anọghị n’ọrụ ruo mgbe i nyere ya Adreesị ọ ga-ege ntị na ya ([Book: ngalaba RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):
=======
Ngwanrọ ịgwụputa na-agwa Zebra okwu site na JSON-RPC, nke na-anọgide gbanyụrụ ruo mgbe ị nyere ya Adreesị akpa ego ọ ga-ege ntị na ya ([Akwụkwọ: ngalaba RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

<<<<<<< HEAD
8232 bụ ọdụ ụgbọ mmiri RPC ọkọlọtọ na Mainnet. `127.0.0.1` na-eme ka ọdụ ụgbọ mmiri ahụ ruo naanị site n’otu igwe ahụ.

Kemgbe Zebra 2.0.0, cookie na-echebe ọdụ ụgbọ mmiri RPC; usoro yiri nke zcashd ji mee ihe. Zebra na-ede cookie ahụ mgbe ebe njedebe RPC malitere, ma na-ehichapụ ya mgbe ọ kwụsịrị. Na ndabara, faịlụ ahụ dị na nchekwa cache nke Zebra, dịka `/home/user/.cache/zebra/.cookie` na Linux, ma nwee otu ahịrị:
=======
8232 bụ ọdụ ụgbọ RPC ọkọlọtọ na Mainnet. `127.0.0.1` na-eme ka ọdụ ụgbọ ahụ nwee ike iru naanị site n'otu igwe ahụ.

Kemgbe Zebra 2.0.0, cookie na-echebe ọdụ ụgbọ RPC, usoro yiri nke zcashd jiri. Zebra na-ede cookie ahụ mgbe RPC endpoint malitere ma hichapụ ya mgbe a na-emechi. Na ndabara, faịlụ ahụ dị na ndekọ cache nke Zebra, dịka ọmụmaatụ `/home/user/.cache/zebra/.cookie` na Linux, ma nwee otu ahịrị:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```text
__cookie__:PASSWORD
```

<<<<<<< HEAD
`rpc.cookie_dir` na-akwagharị faịlụ ahụ. `rpc.enable_cookie_auth = false` na-ewepụ nyocha ahụ, tinyere naanị ụzọ nyocha onye ọrụ nke ọdụ ụgbọ mmiri RPC nwere: ihe ọ bụla nwere ike iru ọdụ ụgbọ mmiri ahụ nwere ike ịkpọ ya.
=======
`rpc.cookie_dir` na-ebuga faịlụ ahụ. `rpc.enable_cookie_auth = false` na-agbanyụ nyocha ahụ, ya na ya bụ naanị authentication ọdụ ụgbọ RPC nwere: ihe ọ bụla nwere ike iru ọdụ ụgbọ ahụ nwere ike ịkpọ ya mgbe ahụ.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Malite Zebra ma hapụ ya ka ọ sync

```bash
zebrad
```

<<<<<<< HEAD
Zebra na-agụ nhazi site n’ebe ndabara. Nyefee `-c /path/to/zebrad.toml` iji faịlụ ọzọ. Chere ka mmekọrịta ahụ gwụ. Log ga-egosi `sync_percent=100.000%` mgbe o mechara ([Book: Ịrụ zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) na-ekwu maka ngwaike na ohere diski.
=======
Zebra na-agụ config site na ebe ndabara. Nyefee `-c /path/to/zebrad.toml` iji jiri faịlụ ọzọ. Chere ka sync gwụ. Log na-egosi `sync_percent=100.000%` mgbe ọ gwụchara ([Akwụkwọ: Ịgba zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) na-ekpuchi hardware na ohere disk.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Nyochaa ya na getblocktemplate

<<<<<<< HEAD
`getblocktemplate` bụ oku ngwanrọ ịgwụputa na-eme iji nweta ọrụ, ya mere ọ bụkwa ule kacha ọsọ ([Book: Ịnwale nhazi](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Tinye ihe dị n’ime faịlụ cookie gị n’ọnọdụ `__cookie__:PASSWORD`:
=======
`getblocktemplate` bụ oku ngwanrọ ịgwụputa na-eme iji nweta ọrụ, ya mere ọ bụkwa nnwale kachasị ngwa ngwa ([Akwụkwọ: Ịnwale nhazi ahụ](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Tinye ọdịnaya faịlụ cookie gị n'ọnọdụ `__cookie__:PASSWORD`:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

<<<<<<< HEAD
Nhazi na-arụ ọrụ na-eweghachite ihe `result` nwere mpaghara onye na-egwụputa chọrọ, gụnyere `previousblockhash`, `coinbasetxn`, `target` na `height`. Ọ bụrụ na ị tọọ `extra_coinbase_data`, Book na-akọwa otu esi achọta akara gị na `coinbasetxn.data`.

### Tụnye ngwanrọ ịgwụputa gị na ya

Nye ngwanrọ ịgwụputa ma ọ bụ pool gị ebe njedebe RPC, `127.0.0.1:8232`, yana aha njirimara na okwuntughe sitere na cookie. Book na-ekwu na Zebra …na-akwado ụzọ RPC achọrọ iji rụọ ọtụtụ ngwanrọ pool ịgwụputa… ([Book: Ịrụ pool ịgwụputa](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Ihe abụọ sitere na Book ị kwesịrị ịma tupu ịhọrọ ngwanrọ:

- **s-nomp bụ naanị maka nnwale.** Book kpọrọ nhazi s-nomp ya …nnwale… ma kwuo na s-nomp …adabaghị na NU5, ya mere ụfọdụ ọrụ ịgwụputa anaghị arụ ọrụ…. [Ntuziaka ](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html)Testnet na-agbakwụnye na s-nomp …emelitebeghị ya n’ụzọ gọọmentị maka NU5 ma ọ bụ network upgrade ndị e mere ma emechaa… ma na-atụ ndị na-egwụputa maka mmepụta aka na ngwanrọ pool na-akwado network upgrade ndị dị ugbu a.
- **Zebra na-abịa na nchịkọta ngwanrọ dị njikere.** Ebe nchekwa Zebra nwere nhazi Compose nke Docker na [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining), nke na-amalite Zebra tinyere pool ịgwụputa, ma ọ bụrụ na ị rịọ ya, onye na-egwụputa CPU. Pool dị n’ime ya bụ s-nomp, ọ na-amalite na Testnet ma ọ bụrụ na ị gbanweghị ya, ya mere were ya dịka ụzọ isi mụta otu akụkụ dị iche iche si arụkọ ọrụ.

### Ụzọ Docker

Ụzọ kacha dị mkpụmkpụ nke Book bụ onyonyo `zfnd/zebra` Docker, ebe a na-enyefe Adreesị na ọdụ ụgbọ mmiri RPC dịka mgbanwe gburugburu ebe obibi ([Book: Ịgwụputa na Zebra n’ime Docker](https://zebra.zfnd.org/user/mining-docker.html)). Iwu dị n’okpuru bụ nke Book nwere otu mgbanwe: ọ na-ebipụta ọdụ ụgbọ mmiri RPC n’Adreesị loopback nke host naanị, ka igwe ndị ọzọ ghara iru ya.
=======
Nhazi na-arụ ọrụ na-eweghachi object `result` nwere fields onye na-egwụputa chọrọ, gụnyere `previousblockhash`, `coinbasetxn`, `target` na `height`. Ọ bụrụ na ịtọpụtara `extra_coinbase_data`, Akwụkwọ ahụ na-akọwa otú e si achọta tag gị na `coinbasetxn.data`.

### Tụgharịa ngwanrọ ị na-eji egwuputa gaa na ya

Nye ngwanrọ ịgụpụta ma ọ bụ pool gị RPC endpoint, `127.0.0.1:8232`, yana aha onye ọrụ na paswọọdụ sitere na cookie. Akwụkwọ ahụ kwuru na Zebra “na-akwado ụzọ RPC ndị dị mkpa iji gbaa ọtụtụ ngwanrọ mining pool” ([Akwụkwọ: Gbaa mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Ihe abụọ sitere n'Akwụkwọ ahụ tupu ịhọrọ ngwanrọ:

- **s-nomp bụ naanị maka nnwale.** Akwụkwọ ahụ kpọrọ nhazi s-nomp ya “experimental” ma kwuo na s-nomp “adịghị ekwekọrịta na NU5, ya mere ụfọdụ ọrụ ịgwụputa nwere nkwarụ”. Ntuziaka [Testnet ya](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) na-agbakwụnye na s-nomp “emelitebeghị n'ọfịs maka NU5 ma ọ bụ network upgrade ndị mechara” ma na-atụ ndị na-egwuputa maka mmepụta aka na ngwanrọ pool na-akwado upgrades dị ugbu a.
- **Zebra na-ebute stack dị njikere.** Repository Zebra nwere nhazi Compose Docker na [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) nke na-amalite Zebra tinyere mining pool na, ọ bụrụ na ị rịọ ya, CPU miner. Pool dị n'ime ya bụ s-nomp ma ọ na-amalite na Testnet ma ọ bụrụ na ịgbanweghị ya, ya mere were ya dịka ụzọ isi mụta akụkụ ndị na-agagharị.

### Ụzọ Docker

Ụzọ kacha mkpirikpi nke Akwụkwọ ahụ bụ image `zfnd/zebra` Docker, nke a na-enye Adreesị akpa ego na ọdụ ụgbọ RPC dịka environment variables ([Akwụkwọ: Ịgwụputa site na Zebra n'ime Docker](https://zebra.zfnd.org/user/mining-docker.html)). Iwu dị n'okpuru bụ nke Akwụkwọ ahụ nwere otu mgbanwe: ọ na-ebipụta ọdụ ụgbọ RPC naanị na loopback address nke host, ya mere igwe ndị ọzọ enweghị ike iru ya.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

<<<<<<< HEAD
Nke a na-amalite node Mainnet, na-ebipụta ọdụ ụgbọ mmiri P2P (8233) na host Docker, ma mee ka ọdụ ụgbọ mmiri RPC (8232) ruo naanị site na host n’onwe ya. Bipụta cookie ahụ site na:
=======
Nke a na-amalite node Mainnet, na-ebipụta ọdụ ụgbọ P2P (8233) na host Docker, ma na-eme ka ọdụ ụgbọ RPC (8232) ruo naanị site na host n'onwe ya. Bipụta cookie ahụ site na:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

<<<<<<< HEAD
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
=======
- **Debe `0.0.0.0` n'ime `ZEBRA_RPC__LISTEN_ADDR`.** Nke ahụ bụ Adreesị akpa ego Zebra na-ege ntị na ya n'ime container. Docker na-ebuga ọdụ ụgbọ e bipụtara na network interface nke container n'onwe ya, ya mere Zebra nke na-ege ntị na `127.0.0.1` n'ime container agaghị enweta njikọ ahụ, ọbụna site na host. `127.0.0.1:` dị n'ihu `-p` bụ ihe na-eme ka ọdụ ụgbọ ahụ ghara ịdị na netwọk.
- **Iwu nke Akwụkwọ ahụ** na-ebipụta ọdụ ụgbọ RPC site na `-p 8232:8232`, nke na-emepe ya na network interface ọ bụla nke host.
- **Iji mụọ ihe na Testnet**, tinye `-e ZEBRA_NETWORK__NETWORK="Testnet"`, tọọ `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, bipụta `-p 18233:18233` na `-p 127.0.0.1:18232:18232`, ma nyekwa Adreesị akpa ego Testnet. Adreesị akpa ego Mainnet na-egbochi Zebra ịmalite na Testnet, nakwa nke ọzọ.

Ịkwụ ndị na-egwụputa ego na ijikwa e-akpa ego [wallet] anọghị n'ime akụkụ a. Maka akụkụ e-akpa ego, lee [Zallet](/zcash-tech/zallet).

## Ndụmọdụ na Omume Kachasị Mma

- **Uru:** Jiri calculators (WhatToMine, [minezec.org calculator](https://minezec.org/calculator/)). Ọnụọgụ na-agbanwe dabere na ọnụahịa ZEC, hashrate netwọk, na ọnụego ọkụ eletrik. Z15 Pro bụ igwe ntụaka ugbu a maka atụmatụ.
- **Nzuzo [privacy]:** Họrọ Adreesị akpa ego unified (`u1…`) na pool enweghị akaụntụ. Chebe ego Oha a kwụrụ ozugbo. Zere iji Adreesị akpa ego ọzọ.
- **Nchekwa:** Jiri paswọọdụ siri ike; gbanye 2FA na pool/e-akpa ego. Ekekọrịtala private keys. Gbanwee credentials ASIC ndabara.
- **Ido nsogbu:** Ọ bụrụ na enweghị shares, lelee firewall, antivirus, ma ọ bụ config ezighi ezi. Soro forums dịka [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ma ọ bụ Reddit r/zec.
- **Nlekota:** Tụlee hashrate dashboard ASIC na hashrate pool kọrọ. Nyochaa shares a jụrụ ma ọ bụ stale. Debe connectivity kwụsie ike.
- **Gburugburu:** Ịgwụputa na-eri ume; jiri isi mmalite ume ọhụrụ ma ọ bụrụ na o kwe omume. Ijigharị okpomọkụ nwere ike belata ụfọdụ ụgwọ na mpaghara oyi.
- **Mmelite:** Zcash na-aga n'ihu ịgbanwe. Lelee isi mmalite gọọmenti maka mgbanwe netwọk.

## Ibe ndị metụtara ya

- [Zcash Mining Pools](/using-zcash/zcash-mining-pools) — ndepụta na ntụnyere pool
- [Zcash Monetary Policy](/start-here/zcash-monetary-policy) — ụgwọ ọrụ block na issuance
- [E-akpa ego](/using-zcash/wallets) — họrọ e-akpa ego maka payouts
- [Zebra Full Node](/zcash-tech/zebra-full-node) — gbaa node nke gị
- [minezec.org](https://minezec.org/) — ntụziaka ubi ịgwụputa lekwasịrị Nzuzo anya (ụlọ, hosted, rental, no-account pools)
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)
