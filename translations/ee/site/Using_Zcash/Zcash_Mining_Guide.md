<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Nukuku ƒe Kpeɖeŋu: Tsɔ Wò Ŋutɔ Ƒe Dɔwɔnuwo Kpe ɖe Nukuku ƒe Gaƒuƒoƒo Ŋu

Tsɔ wò Equihash ASIC (alo hobby GPU) ɖo gaƒuƒoƒo aɖe ŋu, ma dɔ la kple nukula bubuwo, eye nàxɔ ZEC fetuwo ɖesiaɖe, elea wò ŋutilã ŋutɔ gaɖoɖo ƒe gaƒuƒoƒe ɖeɖe la teƒe be nàlɔ̃ ɣeyiɣi si ƒe akpa geɖe.

> **Nuxlɔ̃ame bubu**  
> Le agbe si woɖe ɖe ɣaɣla ŋu ƒe dɔwɔnu si ƒo nu tso aƒeme nukuku ŋu (kpe ɖe 240 V ƒe ŋusẽ kple dzo ƒe ŋusẽ zãɖeɖe ŋu), gaƒuƒoƒo siwo me account alo KYC hiã o, ɣaɣla ƒe fetuwo, nukuku si wòle dɔa wɔm na ame bubu, kple hashrate xɔxɔ ŋu la, kpɔ [minezec.org](https://minezec.org/). Esia nye ha me dɔwɔnu si me dukɔa ƒe amewo ŋutɔ le dɔ wɔm.

## TL;DR

* Zcash zãa [Equihash](/zcash-tech/equihash) proof of work. ASICs dzi ɖe mɔ̃ ŋu, eye GPUwo la, woawɔ hã le hobby kple dodokpɔ me.
* Ame siwo le dɔ wɔm ɖeka ko la, ɣeyiɣi didi aɖe zi geɖe me wònye woƒe gaɖoɖowoƒe ɖeɖe o. Gaƒuƒoƒo kplɔa hashrate ƒu, eye wòna wò akpa le gaɖoɖo ɖesiaɖe si wòkɔ la me.
* Nu etɔ̃ hiã wò: Zcash gakotoku ƒe gaɖoƒe ƒe dzesi si woatsɔ aɖo fetuwo ɖe, nukuku ƒe dɔwɔnuwo, kple nukuku ƒe software (alo ASIC la ƒe dashboard si woɖoɖo ɖe eme).
* Wɔ ɣaɣla (`u1…`) gaɖoɖowo ƒe gaɖoƒe ƒe dzesi siwo wogbã ɖe ɖeka (unified addresses) ŋu ne gaƒuƒoƒoa lɔ̃ wo. Ɖo gaɖoɖo ɖe nuwo ƒe ʋuʋuɖi la dzi enumake.
* Gaƒuƒoƒowo dɔa nu vovowo le adzɔ (zi geɖe 0–3%), fetuɖoɖo ƒe mɔ (PPLNS, PPS+, TIDES, kple bubuwo), fetuɖoɖo ƒe afɔɖeɖe si wòle, ɣaɣla ƒe kpekpeɖeŋu, kple server ƒe nɔƒe ŋu.
* Ɖo dzesi profitability la ŋgɔ: ʋu ƒe asixɔxɔ, dɔwɔnu ƒe asixɔxɔ, kple ZEC ƒe asixɔxɔ laa ɖo be nukuku atsɔ ga vɛ alo mava vɛ o.
* Mɔ si wònyo wu: wɔ wò ŋutɔ ƒe Zebra alo [Zakura](/zcash-tech/zakura-node) node, eye nàku ɖe eƒe `getblocktemplate` RPC ŋu.

## Nuŋlɔɖi Si Wòle Eme

Nukuku nye mɔ si dzi Zcash gaɖoɖowo ƒe ƒuƒoƒe yeyewo wona. Nukula aɖewo tso nyaŋuɖoɖo ƒe dziɖuɖu me be yewoatsɔ Equihash ƒe nyabiase aɖe ɖo; ame si dze solution si le eteƒe la ŋgɔ la tsɔa gaɖoɖowo ƒe ƒuƒoƒe si kplɔe yome la kpe ɖe gaɖoɖonu ŋu, eye wòxɔa gaɖoɖowo ƒe ƒuƒoƒe ƒe fetu. Hashrate si nàtsɔ kpe ɖe dɔa ŋu la sɔ gbɔ la, alea wòakpɔ dzidzedze geɖe; gake le mɔ̃ ƒe ŋusẽ si le egbe la te la, aƒeme rig ɖeka koe me wòakpɔ dzidzedze o.

Gaƒuƒoƒo aɖe dɔa esia ɖa. Gaƒuƒoƒoa tsɔa dɔ suewo si woyɔna sharewo la na nukula ɖe sia ɖe. Share si wòlɔ̃ la ɖea kpe ɖe eme be nètsɔ hashrate kpe ɖe dɔa ŋu. Ne ame aɖe le gaƒuƒoƒoa me kɔ gaɖoɖowo ƒe ƒuƒoƒe aɖe la, woma fetua le sharewo nu, eye woaɖo ga nɛ otomatikii ne eƒe ga si wòƒu la wu gaƒuƒoƒoa ƒe fetuɖoɖo ƒe afɔɖeɖe si wòle.

Nudzɔdzɔa ƒe akpa atɔ̃ le eme, eye woaɖe wo me ɖe afɔ kple afɔ le ete:

1. Gakotoku ƒe gaɖoƒe ƒe dzesi si wòaxɔ fetuwo ɖe.
2. Dɔwɔnuwo: le nu siwo katã me la, Equihash ASIC (GPUwo hã le hobby/dodokpɔ ko me).
3. Gaƒuƒoƒo aɖe (account alo account mele eme o ƒe mɔwo li).
4. Nukuku ƒe software si woɖo ɖe gaƒuƒoƒo la ƒe stratum server ŋu, eye `YOUR_ADDRESS.WORKER_NAME` wònye dɔwɔla ƒe ŋkɔ.
5. Mɔ̃ ƒe kpɔkpɔ: share siwo wòlɔ̃, hashrate, ƒuƒoƒo ƒe ƒoƒo, kple ga si meɖo fetu o.

## Gɔmedzedze

Zcash (ZEC) nye ga si zãa ɣaɣla, eye wòzãa Equihash proof-of-work ƒe algorithm le nukuku me. Nukuku Zcash me la, wozãa mɔ̃ ƒe ŋusẽ be woɖo mathematical nyabiase sesẽwo ŋu, woate gaɖoɖowo ŋu, eye wòatsɔ dɔ wɔe na mɔ̃ la, le ZEC ƒe fetuwo te. Mɔ̃ la ƒe sesẽ si le edzi ta la, nukuku ɖeka ko mekpɔa gaɖoɖowo ƒe ƒuƒoƒe o, eye wòkpɔa nukuku ƒe gaƒuƒoƒo me kpekpeɖeŋu geɖe na ame siwo le dɔ wɔm. Gaƒuƒoƒo me kpekpeɖeŋu kple wò hashrate la kple bubuwo ƒe hashrate ƒuƒoƒo la nye mɔ nyui si wòato dzi be nàxɔ fetuwo ɖesiaɖe.

Kpeɖeŋu sia ɖo ŋku nukuku Zcash kple wò ŋutɔ ƒe dɔwɔnuwo. ASICs ɖe ŋusẽ ƒu geɖe wu GPUwo. Ɖo profitability la kpɔ kple dɔwɔnu aɖe abe [WhatToMine](https://whattomine.com/) alo [minezec.org ƒe calculator](https://minezec.org/calculator/) ene, elabena ʋu ƒe asixɔxɔ, dɔwɔnuwo ƒe asixɔxɔ, kple ZEC ƒe asixɔxɔ la katã trɔa nu si wòkpɔ. Nukuku mekpɔa ga vɛ na ame sia ame o; di dukɔa ƒe sewo kple ʋu ƒe asixɔxɔ le wò nɔƒe.

### Gaɖoɖowo ƒuƒoƒe ƒe ɣeyiɣi kple fetuwo

NU7 wɔ ZIP 218 dɔ, si ɖe gaɖoɖowo ƒe ƒuƒoƒe ƒe ɣeyiɣi si wòle ŋu la tso sekɔnd 75 va se ɖe sekɔnd 25 (gaɖoɖowo ƒe ƒuƒoƒe 3,456 le ŋkeke ɖeka me), eye wòɖo gaɖoɖowo ƒe ƒuƒoƒe ƒe fetu la ɖe 0.52083333 ZEC. Le fetu siwo katã me la, 80% yi nukula (le 0.4167 ZEC), 12% yi ga ƒe ƒuƒoƒe si ame siwo le coin ƒe asi me wɔa eƒe ɖoɖowo, eye 8% yi Zcash Community Grants. Ŋkeke ɖeka ƒe ga si wotsɔna la le abe alesi wòle tsã ene NU7, elabena gaɖoɖowo ƒe ƒuƒoƒe dzea ɖe etɔ̃ si wòle tsã ene. Halving ƒe mɔa nye gaɖoɖowo ƒe ƒuƒoƒe 5,040,000. Kpɔ [Zcash Monetary Policy](/start-here/zcash-monetary-policy) be nàkpɔ ɣeyiɣi ƒe ɖoɖo blibo la.

Na nukula la, esia gɔme nye be gaɖoɖowo ƒe ƒuƒoƒe kple gaƒuƒoƒo ƒe sharewo ava geɖe, gake fetu sue aɖe ko le ɖesiaɖe me. Wò share si wòakpɔ le ŋkeke ɖeka ƒe fetu me la hã le wò hashrate ɖoɖo kple mɔ̃ blibo la ƒe hashrate nu.

## Nu Siwo Hiã

### Dɔwɔnuwo

**ASIC Nukuku (woɖo eteƒe):**

- Equihash-compatible ASICs abe Bitmain Antminer Z15 Pro (le 840 kSol/s, le 2,780 W) alo Z15 ƒe mɔ̃ xoxowo ene.
- Equihash ASICs siwo nye blibo la zi geɖe me wòhiã 200–240 V ƒe mɔ̃ ŋusẽ ƒe line si woɖo ɖe wo ŋutɔ (abe dzoa ƒe outlet ene). Ɖo ɖoɖo ɖe dɔ si wòazã ɖaa kple mɔ̃ ƒe ŋusẽ ƒe ɖoɖo nyui.
- Mɔ̃ siawo gbe aʋaʋã (~75 dB) eye wotsɔa dzo geɖe vɛ. Woawɔ dɔ nyuie le nɔƒe siwo woɖo ɖe wo ŋutɔ abe garage, workshop, alo anyigba dzi ene. Le ɣleti siwo ŋu dzo menye geɖe o me la, wòate ŋu atsɔ dzo la azã na xɔ me ƒe dzo.
- Ƒle tso nɔƒe siwo wòate ŋu ade dzi. Aƒeme mɔ̃ sue siwo xɔa ŋusẽ sue la le dɔwɔwɔ me; Ɖo ŋku ɖe woƒe nɔnɔme ŋu hafi nàƒle.

**GPU Nukuku (hobby/dodokpɔ ko):**

- NVIDIA alo AMD GPUs siwo ƒe VRAM wòle 4 GB alo edzidzi (e.g. RTX 3060 alo si sɔ kple e).
- Wotsɔa ŋusẽ sue geɖe wu ASICs. GPU rig geɖe ƒoƒo aɖe ate ŋu awɔ hashrate sue, gake womeɖe wo ɖe profitability me o.
- Motherboard si nyo, PSU si wòle be wòate ŋu akpe ɖe dɔa ŋu, kple ƒuƒoƒo ƒe mɔ nyui hiã.

**Ɖoɖo ƒe Nuwo:** Internet si wòle dɔ wɔm nyuie kple kɔmputa aɖe na nudzɔdzɔ/monitoring. ASICs dzi ɖe mɔ̃ ŋu.

### Software

- **Operating System:** Windows 10/11 alo Linux (Ubuntu wòɖo eteƒe na stability).
- **Nukuku ƒe Software:**
  - Na ASICs: Zã manufacturer la ƒe firmware/dashboard si wòɖo ɖe mɔ̃ la me (e.g. Bitmain ƒe web interface).
  - Na GPUs: lolMiner (wòkpe ɖe AMD/NVIDIA ŋu), GMiner, alo miniZ (NVIDIA ŋutɔ ta). Ɖe software la ɖe official GitHub repos (e.g. github.com/Lolliedieb/lolMiner-releases) me.
- **Gakotoku:** Zcash gakotoku aɖe si wòaxɔ fetuwo ɖe. Woɖo eteƒe:
  - ɣaɣla/unified: ZODL Wallet, Zingo (Mobile/Desktop), Zkool (mobile/desktop).
  - Zã gaɖoƒe ƒe dzesi si wogbã ɖe ɖeka (unified address) (`u1…`) na ɣaɣla ƒe fetuwo ne gaƒuƒoƒoa lɔ̃.
  - Nuwo ƒe ʋuʋuɖi (`t1…`) ƒe gaɖoƒe ƒe dzesi bɔbɔe wu, gake ɣaɣla le eme sue — Ɖo ga la ɖe ɣaɣla me enumake.
  - Ɖe tso [wallets](/using-zcash/wallets). Ɖo wò gadzraɖoɖi nya la ɖe dedie.

### Nusi Bubuwo

- **Ʋu:** Kpɔ ʋu ƒe asixɔxɔ le dzesi me nyuie. Z15 Pro zãa ŋusẽ 2.8 kW le ɣeyiɣi siaɣi me.
- **Antivirus:** Ɖe dɔa ɖa le nudzɔdzɔ ŋkeke me elabena ate ŋu akpɔ nukula la abe vɔ̃ɖi aɖe ene.
- **ɣaɣla ƒe nya:** Coin yeyewo si woɖe dzɔ le nukuku me la, meƒe dzraɖoɖo ƒe ɖoɖo le ɖoɖonu dzi o. Nya siwo meɖo ɖe ɖoɖonu dzi o (dɔwɔnu ƒe ƒleƒle ƒe ɖoɖowo, ʋu ƒe bill, IP address si le gaƒuƒoƒo ŋu) ate ŋu anɔ anyi. Ɖo ŋku ɖe gaƒuƒoƒo siwo me account hiã o kple ɣaɣla ƒe fetuwo ŋu ne wòate ŋu.

## Afɔ Kple Afɔ ƒe Kpeɖeŋu: Tsɔ Wò Kpe ɖe Nukuku Ƒe Gaƒuƒoƒo Ŋu

### Afɔ 1: Ɖo Wò Zcash Gakotoku

1. Ɖe gakotoku aɖe ɖe official Zcash website [wallets](/using-zcash/wallets) dzi eye nàde eŋu.
2. Wɔ gakotoku yeye aɖe eye nàɖo wò gadzraɖoɖi nya la ɖe dedie.
3. Wɔ gaɖoƒe ƒe dzesi aɖe si wòaxɔ ga ɖe. Zã gaɖoƒe ƒe dzesi si wogbã ɖe ɖeka (`u1…`) na ɣaɣla ƒe fetuwo ne gaƒuƒoƒoa lɔ̃. Ŋlɔe ɖe nudzesi me.
4. Ne èzã gaɖoƒe ƒe dzesi si le nuwo ƒe ʋuʋuɖi (`t1…`) la, zãe na nukuku ko eye nàɖo ga la ɖe ɣaɣla me enumake.

### Afɔ 2: Ɖo Dɔwɔnuwo Ɖe Dzidzime

**Na ASICs:**

1. Ɖo ASIC la ɖe 200–240 V ƒe mɔ̃ ŋusẽ ƒe line si nyo ŋu kple Ethernet.
2. Di eƒe IP address kple network scanner alo manufacturer la ƒe dɔwɔnu.
3. Ɗo ɖe web ɖoɖowo ƒuƒopé la ŋu (default credentials la zi geɖe nye root/root — trɔ wo).

**Na GPUs (hobby ko):**

1. Ɖo GPUs ɖe wò PC me eye nàɖo drivers yeyewo (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ne ènya dɔa ŋu la, trɔ mɔ̃ ƒe ŋusẽ ɖe edzi (zã MSI Afterburner be nàkpɔ stability; dze +100-200 core clock kple -500 memory le ŋusẽ si wòte ŋu aɖe la ta).

> **Ʋɔnudɔ:** Kpɔ be vɔvɔli nyo. Nukuku naa dzo geɖe. Dze le sue me hafi nàkpɔ nu si adzɔ.

### Afɔ 3: Tia Nukuku Ƒe Gaƒuƒoƒo Eye Nàkpe ɖe Eŋu

Nukuku ƒe gaƒuƒoƒowo ma dɔa kple fetuwo le hashrate si nètsɔ kpe ɖe dɔa ŋu la nu. Tia gaƒuƒoƒo aɖe le adzɔ (zi geɖe 0–3%), fetuɖoɖo ƒe mɔ, fetuɖoɖo ƒe afɔɖeɖe si wòle, ɣaɣla/unified ƒe kpekpeɖeŋu, server ƒe nɔƒe (latency sue), dɔwɔwɔ nyuie, kple account alo KYC si wòhiã ŋu.

**Gaƒuƒoƒowo si ha me amewo zãna.** Adzɔ, fetuɖoɖo ƒe afɔɖeɖe kple sewo trɔna — Ɖo wo ƒe nɔnɔme le gaƒuƒoƒo sia ƒe site dzi:

- **2Miners** (zec.2miners.com): le 1% adzɔ, PPLNS (solo option li), registration mehiã o.
- **F2Pool** (zec.f2pool.com): PPS+ ƒe mɔ, coin geɖe ƒe kpekpeɖeŋu.
- **ViaBTC** (zec.viabtc.com): PPS+/PPLNS ƒe mɔwo, serverwo le xexeme blibo me.
- **AntPool** (zec.antpool.com): Bitmain-associated, nyo na ASICs.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Professional Zcash nukuku ƒe gaƒuƒoƒo si Foundry Digital wɔ. Wòzãa PPLNS ƒe fetuɖoɖo, eye wòna fetuwo ƒe dzraɖoɖo ƒe kpɔkpɔ si wòʋu kple enterprise-grade ƒe kpekpeɖeŋu. Enyo wu na institutionwo kple ASIC nukula siwo le dɔa wɔm le teƒe gãwo; account ƒe dzikpɔkpɔ hiã.
- **Luxor**: Gaƒuƒoƒo si wòɖo ŋgɔ, kple FPPS ƒe mɔwo.
- **Sovright** (mining.sovright.com): Zcash gaƒuƒoƒo si woɖo ɖe Stratum V2 dzi, eye wozãe abe public testnet ene. ZEC ƒe fetuwo meli fifia o, eye nàkpɔe abe mɔ si nàto aɖo wò setup kpɔ ene, menye mɔ si wòato akpɔ ga vɛ ene o. Kpɔ section si wòɖo ɖe eŋu le ete be nàkpɔ nuxlɔ̃ame.
- Bubuwo: Kryptex Pool, Sluicey, kple gaƒuƒoƒo sue siwo me account hiã o.

Na ɣaɣla ƒe directory si ɖo gaƒuƒoƒo siwo me account/KYC hiã o ŋgɔ (kpe ɖe mɔ siwo zãa coinbase si ɣaɣla alo `u1` ƒe fetuwo ŋu), kpɔ [minezec.org/pools](https://minezec.org/pools/). Ɖo ŋku ɖe gaƒuƒoƒo suewo ŋu ne wòate ŋu, be nàkpe ɖe decentralization ŋu. Kpɔ stratum endpoints, adzɔ kple fetuɖoɖo ƒe se yeyewo le gaƒuƒoƒoa ƒe website dzi ɣesiaɣi.

1. Ɗo ɖe gaƒuƒoƒoa ƒe website dzi (alo ŋlɔ stratum address si gaƒuƒoƒo si me account hiã o zãna la).
2. Wɔ account ne wòhiã, alo zã wò gakotoku ƒe gaɖoƒe ƒe dzesi ko.
3. Tsɔ wò Zcash gakotoku ƒe gaɖoƒe ƒe dzesi kpe ɖe fetuɖoɖo ŋu.
4. Ŋlɔ gaƒuƒoƒoa ƒe stratum server kple port si le wò nɔƒe.

### Afɔ 4: Ɖe Nukuku Ƒe Software Ɖe Eŋu Eye Nàɖo Eƒe Ɖoɖowo

**Na ASICs (kpɔɖeŋu: Bitmain Antminer):**

1. Ɗo ɖe web dashboard la dzi.
2. Yi Miner Configuration.
3. Tsɔ gaƒuƒoƒo la ƒe nɔnɔmewo kpe ɖe eme:
   - URL: `stratum+tcp://zec.2miners.com:1010` (alo gaƒuƒoƒoa ƒe endpoint si wòɖo eteƒe)
   - Username: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Password: `x` (alo alesi gaƒuƒoƒoa gblɔ)
4. Ɖo nuwo ɖe eŋu eye nàga mɔ̃ la.

**Na GPUs (kpɔɖeŋu: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Trɔ `YOUR_WALLET_ADDRESS` ɖe wò ZEC address dzi eye nàɖo worker ƒe ŋkɔ. Zã regional servers ne wo li (e.g. `eu.zec.2miners.com:1010`).

**Na software bubuwo (e.g. GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Dodokpɔ:** Ɖe dɔ wɔ ɣeyiɣi 10–15 minutes; kpɔ console la be nàkpɔ share siwo wòlɔ̃ kple hashrate.

### Afɔ 5: Dze Nukuku Gɔme Eye Nàkpɔ Dɔa

1. Ɖo miner la dɔ: akpe ɖe gaƒuƒoƒoa ŋu eye wòadze sharewo dɔdɔ ɖe eŋu.
2. Kpɔ nudzɔdzɔ la le:
   - Gaƒuƒoƒoa ƒe dashboard (gaƒuƒoƒo si me account hiã o la, di le gakotoku ƒe gaɖoƒe ƒe dzesi nu): hashrate, ga si meɖo fetu o, kple dɔwɔwɔ ƒe nɔnɔme.
   - Software console alo ASIC dashboard: vodada, ƒuƒoƒo ƒe ƒoƒo (nàɖe ɖe manufacturer la ƒe limits me).
   - Dɔwɔnuwo: Zã HiveOS alo SimpleMining OS be nàkpɔ rig siwo le nɔƒe bubu.
3. Fetuɖoɖo: Gaƒuƒoƒo geɖewo ɖoa ga otomatikii ne èto fetuɖoɖo ƒe afɔɖeɖe si wòle ŋu (e.g. 0.05 ZEC). Kpɔ gaƒuƒoƒoa ƒe sewo.

### Nukuku Ƒe Foundry Zcash Pool ƒe Monitoring

Na Foundry Zcash Pool zãlawo:

- Kpɔ miner ƒe dɔwɔwɔ kple Foundry pool dashboard.
- Kpɔ:
  - Worker siwo le dɔ wɔm
  - Hashrate si woɖo ɖe dashboard
  - Share siwo wòlɔ̃
  - Fetu si wòle be nàxɔ
  - Fetuɖoɖo ƒe nɔnɔme

Elabena Foundry zãa fetu ƒe ɖoɖo si woyɔna PPLNS, nukuku ƒe fetuwo le share si nètsɔ kpe ɖe dɔa ŋu le gaƒuƒoƒoa ƒe reward window me nu, eye menye hashrate le ɣeyiɣi si wòle me ko o.

Woɖo eteƒe be nàkpɔ nudzɔdzɔ le mɔ siawo nu:

- Sɔ ASIC dashboard la ƒe hashrate kple hashrate si Foundry gblɔ.
- Di nya me ne share siwo wogbe, share siwo ƒe ɣeyiɣi va yi, alo connection me dɔwɔwɔ nyuie o.
- Ɖo ŋku ɖe network connectivity nyuie dzi elabena dɔ mekuɖeɖe la doa share siwo nàɖo kple fetu si wòate ŋu axɔ la ɖe anyi.

## Mɔ Bubu Siwo Wòato Aɖo Hashrate

- **Nukuku si wòle dɔ wɔm na ame bubu:** Dɔwɔnu la nye wò tɔ; nɔƒe aɖe ɖoa ŋusẽ, ƒuƒoƒo kple zi geɖe mɔ̃wo ŋu. Wò ŋutɔe tia gaƒuƒoƒo kple fetuɖoƒe. Kpɔ [minezec.org hosted mining](https://minezec.org/hosting/).
- **Hashrate xɔxɔ:** Xɔ Equihash hashrate le marketplace aɖe me eye nàɖo eŋu ɖe gaƒuƒoƒo aɖe ŋu. Dɔwɔnu hiã la aɖe, gake asixɔxɔ ate ŋu adidi wu ga si nàxɔ, eye asixɔxɔwo trɔna. Kpɔ [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Testnet Ƒe Gaƒuƒoƒo Kple Relay Network

Sovright (sovright.com) wɔ Stratum V2 nukuku ƒe gaƒuƒoƒo kple gaɖoɖowo ƒe ƒuƒoƒe relay network bubu. Woawo katã wɔa dɔ vovowo, eye woaɖe wo me le ete.

### Nukuku Ƒe Gaƒuƒoƒo (mining.sovright.com)

Sovright ƒe gaƒuƒoƒoa wɔa dɔ le public Zcash testnet (NU6, Stratum V2) dzi, menye mainnet dzi o. Testnet la meɖoa ZEC si nye dzɔdzɔtɔe o. Zãe be nàkpɔ miner la ƒe nudzɔdzɔ ɖoɖowo, menye be nàxɔ ga vɛ o.

- Account hiã be nàdze egɔme o. Ɖo CPU alo ASIC Equihash miner ɖe gaƒuƒoƒoa ŋu, eye wò sharewo aɖe wo le dashboard si le dɔ wɔm.
- Sovright hã tsɔa open source Stratum V2 proxy na nukula siwo di be yewoatia wo ŋutɔ ƒe block templates, eye menye be yewoakpɔ gaƒuƒoƒoa ƒe dɔwɔwɔwo ko o:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Ɖo wò miner la ɖe proxy la ŋu, menye gaƒuƒoƒoa ŋutɔe ŋu o:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  zã worker ƒe ŋkɔ abe `yourname.rig1` ene.

- Sovright ƒe transparency page la gblɔ be wòzãa ɖoɖo si woyɔna "include all" na gaɖoɖowo si ɣaɣla, menye gaƒuƒoƒo aɖewo siwo ɖe wo ɖa ene o. Woma gaɖoɖowo ƒe ƒuƒoƒe ɖesiaɖe ɖe signed attestation, ale be woate ŋu akpɔ ɖoɖoa le woawo ŋutɔ.
- Wɔ account le mining.sovright.com (Google alo email sign in) be nàkpɔ wò ŋutɔ ƒe workers, eye menye dashboard la ƒe kpɔɖeŋu nyawo ko o.

### Relay Network (relay.sovright.com)

Sovright hã le eɖokui si wɔa public block relay network le Zcash mainnet dzi. Ne gaƒuƒoƒo aɖe kɔ gaɖoɖowo ƒe ƒuƒoƒe aɖe la, ɣeyiɣi si gaɖoɖowo ƒe ƒuƒoƒe la atsɔ ahlẽ ɖe mɔ̃ la ƒe akpa bubuwo ŋu la ɖoa dzesi le ale si wòava orphan: elabena edzudzɔ propagation ƒe nyaŋuɖoɖoa, eye woɖe fetu la ɖe anyi. Relay la dɔa gaɖoɖowo ƒe ƒuƒoƒe ɖe mɔ̃ ƒe akpa ene me kple compact block relay si zãa forward error correction.

Dashboard si mɔ̃ la ƒe amewo katã kpɔna la ɖea eƒe dɔwɔwɔ fia le dɔ me: nɔƒe siwo relay kpe ɖe wo ŋu la kpɔa gaɖoɖowo ƒe ƒuƒoƒe yeyewo le ɣeyiɣi sue wu akpa si me la, eye dashboard la hã kpɔa mɔ̃ blibo la ƒe orphan rate le dɔ me.

Esia nye infrastructure na gaƒuƒoƒo ƒe operatorwo, menye nukula ɖeka ɖeka o. Sovright ƒe open source mining-infra repository la ɖe submitblock relay gateway si wɔa be woaɖo gaɖoɖowo ƒe ƒuƒoƒe siwo woakɔ la ɖe mɔ̃ la ƒuƒoƒe me kaba wu native P2P ŋu. Be nàkpe ɖe eŋu la, wòɖo nu ɖe Sovright ŋu (support@sovright.com) be nàxɔ relay peer addresses kple auth key.

## Nukuku le wò ŋutɔ Zebra ɣaɣla dzesi ŋɔŋlɔ

Nu siwo katã le tsitre ɖo le ta me la ɖo wò nukula ɖe ame bubu ƒe gaƒuƒoƒo dzi. Mɔ bubu enye be nàwɔ ɣaɣla dzesi ŋɔŋlɔ le wò ŋutɔ si, eye wò nukuku software nàbia be wòatsɔ dɔwɔwɔ na ye. Esime zcashd ɖe dɔ ŋu le 18 July 2026, eya ta fifia eya nye [Zebra](/zcash-tech/zebra-full-node), ɣaɣla dzesi ŋɔŋlɔ si gɔmeɖeɖe le ƒe akpa sia me.

Zebra ƒe dɔ wɔwɔ le sue eye wòɖo kɔ: Etsɔ gaɖoɖowo ƒuƒoƒe ƒe ɖoɖo wɔna, eye wòxɔ gaɖoɖowo siwo wodze dɔwɔwɔ me le eƒe RPC interface dzi. Nukuku lae nukuku software wɔna, eye pool softwaree ɖeɖe gaɖoɖoƒe ƒe fetu dome le nukula geɖewo dome. Nukuku le ɖekaɖekae akpa ɖevi si wòle ɖoɖonu ƒe hash rate me lae ɖo be wòanya gaɖoɖo, eye akpa sia mele esia ƒe ɖoɖo le eŋu o. Esia ta eŋuti nya si le axa sia ƒe gɔmeɖeɖe me la meɖo susu be ame geɖewo nàwɔ solo mining o.

Agɔwo kplɔ Zebra Book ƒe axa eve, [Mining Zcash kple Zebra](https://zebra.zfnd.org/user/mining.html) kple [Mining kple Zebra le Docker](https://zebra.zfnd.org/user/mining-docker.html) me, ale si wowɔe le 8 October 2026. Xɔxɔ ƒe ŋkɔwo kple ɖoɖo siwo wòxɔna le ɖoɖo yeyewo me trɔna, eya ta kpɔ Book hafi nàɖo ŋu ɖe ɖeka dzi.

### ɖo gaɖoƒe ƒe dzesi si xɔ fetu la

Wɔ config file kple default settings la, eye emegbe trɔe:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Nukula ƒe gaɖoƒe ƒe dzesi hiã ([Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra xɔ transparent P2PKH alo P2SH gaɖoƒe ƒe dzesi, Sapling gaɖoƒe ƒe dzesi, alo Unified Address. Ne Unified Address la le xɔxɔ la eve wu la, Book gblɔ be Zebra ɖeaɖoɖo nɛ xɔxɔ ɖeka ko, "wòdi Orchard gbã, emegbe Sapling, eye emegbe transparent".

Optional key eve aɖe nàtsɔ de `[mining]` ƒe section ma me:

| Key | Nu si wòwɔna | Mɔxexe |
|---|---|---|
| `extra_coinbase_data` | Tsɔ tag si ame katã kpɔna, abe pool ƒe ŋkɔ ene, kpe ɖe coinbase input si le gaɖoɖo siwo katã nèku me, le Zebra ƒe marker ŋgɔ ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Ne wòɖo edzi la, "Zebra meɖoa dɔgã o" |
| `miner_memo` | Tsɔ ɣaɣla memo kpe ɖe fetu ƒe output ŋu. Le `extra_coinbase_data` ŋutɔ̃ la, ame katã mekpɔna: ame si le nukpɔsafui na gaɖoƒe si xɔe la ko ate ŋu axlẽe ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Wòwɔa dɔ ne fetu la yia ɣaɣla xɔxɔ dzi ko. Ne gaɖoƒe ƒe dzesi la le transparent la, "wòwɔa naneke o, eye womegblɔ naneke o" |

### ʋu RPC port la

Nukuku software ƒoa nu kple Zebra to JSON-RPC dzi, si nɔa ɖi va se ɖe esime nàna eƒe mɔɖeɖe be wòakpɔɖe ŋu ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 nye RPC port si wòle Mainnet dzi zi geɖe. `127.0.0.1` na be port la nàkpɔ le dɔwɔnu ɖeka ko dzi.

Tso Zebra 2.0.0 me la, cookie ɖoa RPC port la ŋu, ale si zcashd zãna. Zebra ŋlɔa cookie la esime RPC endpoint la dze, eye wòtsrɔ̃e le ɖoɖo vɔ me. Le default me la, file la le Zebra ƒe cache directory me, abe `/home/user/.cache/zebra/.cookie` le Linux ene, eye wòxɔa nya ɖeka:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` trɔa file la ƒe teƒe. `rpc.enable_cookie_auth = false` ɖea ɖoɖo la ɖa, eye ekema RPC port la ƒe ŋuɖoɖo ɖeka hã li o: Nu sia nu si ate ŋu akpɔ port la la ate ŋu awɔ dɔ na eya.

### Ɖe Zebra dɔ me eye nàɖe mɔ be eƒe sync nawɔ vɔ

```bash
zebrad
```

Zebra xɔa config la tso teƒe si wòle le default me. Zã `-c /path/to/zebrad.toml` be nàzã file bubu. Lala va se ɖe sync la ƒe vɔvɔ̃. Log la ɖea `sync_percent=100.000%` fia ne ewo ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) ɖo nyawo ɖe hardware kple disk space ŋu.

### Ɖo kpɔe kple getblocktemplate

`getblocktemplate` nye dɔ si nukuku software wɔna be yeaxɔ dɔwɔwɔ, eya ta enye mɔ si bɔbɔe wu be nàte kpɔe ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Tsɔ cookie file la ƒe nyawo ɖo teƒe `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Ne ɖoɖo la wɔ dɔ la, etrɔna `result` object kple field siwo nukula hiã, e.g. `previousblockhash`, `coinbasetxn`, `target` kple `height`. Ne èɖo `extra_coinbase_data` la, Book ɖe alesi nàkpɔ wò tag le `coinbasetxn.data` gɔme.

### ɖo wò nukuku software ɖe eŋu

Na wò nukuku alo pool software RPC endpoint, `127.0.0.1:8232`, kple user name kple password si tso cookie la me. Book gblɔ be Zebra "ɖoa RPC method siwo hiã be pool software geɖewo nawɔ dɔ" ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Nya eve siwo Book gblɔ hafi nàti software:

- **Zã s-nomp le testing ko me.** Book yɔ eƒe s-nomp setup "experimental" eye wògblɔ be s-nomp "mewɔa dɔ kple NU5 o, eya ta nukuku ƒe dɔwɔwɔ aɖewo ɖeɖe le". Eƒe [Testnet guide](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) gblɔ esi be s-nomp "womeɖo eŋu le ɖoɖo me be wòakpɔ NU5 alo mɔ̃ ƒe sewo trɔtrɔ yeye siwo va emegbe" eye wòɖo susu na nukula siwo le production me be woazã pool software si dze ɖe ɖoɖo yeyewo ŋu.
- **Zebra ɖo stack si wòɖo ɖo la ɖe eme.** Zebra repository la le Docker Compose setup le [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining), si dzea Zebra kple nukuku pool kple, ne èbiae la, CPU nukula. Pool si le eme nye s-nomp, eye wòdze dɔ le Testnet dzi, ne mètrɔe o; eya ta zãe be nàsrɔ̃ dɔwɔnu siwo nɔa dɔ wɔwɔ me.

### Docker mɔ

Book ƒe mɔ si bɔbɔe wu nye `zfnd/zebra` Docker image, si nàtsɔ gaɖoƒe ƒe dzesi kple RPC port ɖo environment variables me ([Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Se si le afisia nye Book ƒe se si wotrɔ nu ɖeka: Eɖea RPC port la ɖe host ƒe loopback address dzi ko, ale be dɔwɔnu bubuwo mate ŋu akpɔe o.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Esia dzea Mainnet ɣaɣla dzesi ŋɔŋlɔ, ɖea P2P port (8233) ɖe Docker host dzi, eye wòɖea mɔ na host la ŋutɔ ko be wòakpɔ RPC port (8232). Tsa cookie la kple:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Lé `0.0.0.0` le `ZEBRA_RPC__LISTEN_ADDR` me.** Eyae nye gaɖoƒe ƒe dzesi si Zebra ɖoa ŋku ɖe eŋu le container la me. Docker ɖea port si wòtsɔ ɖe eme la ɖe container ƒe network interface ŋutɔ dzi, eya ta Zebra si ɖoa ŋku ɖe `127.0.0.1` dzi le container la me la maxɔ connection la o, host la hã o. `127.0.0.1:` si le `-p` ŋgɔ lae ɖoa port la ɖi be menava ɖe network la me o.
- **Book ƒe se la** ɖea RPC port la ɖe eme kple `-p 8232:8232`, si ɖea port la ʋu le host la ƒe network interface katã dzi.
- **Be nàwɔ Testnet kpɔkpɔ**, tsɔ `-e ZEBRA_NETWORK__NETWORK="Testnet"` kpe ɖe eŋu, ɖo `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, ɖe `-p 18233:18233` kple `-p 127.0.0.1:18232:18232` ɖe eme, eye nàna Testnet gaɖoƒe ƒe dzesi. Mainnet gaɖoƒe ƒe dzesi ɖea mɔ be Zebra mewɔ dɔ le Testnet o, eye esi le eme la hã le mɔ ma ke.

Fetu na nukula kple gakotoku ɖoɖo mele section sia me o. Gakotoku ƒe akpa la, kpɔ [Zallet](/zcash-tech/zallet).

## Nyatakakawo kple mɔ siwo nyo

- **Nya si nàɖo nuɖuɖu ŋu:** Zã calculator (WhatToMine, [minezec.org calculator](https://minezec.org/calculator/)). Nɔƒeawo trɔna kple ZEC ƒe asixɔxɔ, ɖoɖonu ƒe hashrate, kple elektrisite ƒe asixɔxɔ. Z15 Pro nye ɖoɖo la ƒe esime ŋutɔ xɔxɔ si woatsɔ aɖo estimate.
- **ɣaɣla:** Dii unified (`u1…`) gaɖoƒe ƒe dzesi kple pool si me-account mele o. Ɖo transparent gaɖoɖoɖe siwo va eme la ɣaɣla kpɔtɔ. Meɖe gaɖoƒe ƒe dzesi ɖeka zã zi geɖe o.
- **Dedienɔnɔ:** Zã password sesẽ; na 2FA le pool/gakotoku dzi. Maɖe private keywo ƒoƒu na ame o. Trɔ ASIC ƒe default credentialwo.
- **Dɔwɔwɔ ƒe nyawo ɖoɖo:** Ne shares mele o la, kpɔ firewall, antivirus, alo config si meɖo o. Kpe ɖe forum abe [forum.zcashcommunity.com](https://forum.zcashcommunity.com) alo Reddit r/zec ene.
- **Kpɔkpɔ:** Sɔ̃ ASIC dashboard ƒe hashrate kple pool ƒe hashrate si wòɖea fia. Ɖo ŋku ɖe shares si wogbe alo si woƒo ŋu la ŋu. Lé connectivity la sesẽ.
- **Nunya siwo ƒe nɔnɔme le anyigba dzi:** Nukuku la nɔa dɔwɔwɔ ƒe ŋusẽ geɖe. Zã renewable sources ne ehiã. Le teƒe siwo ƒe yame ƒoƒo le ʋu me la, wòate ŋu azã dɔwɔwɔ ƒe dzudzɔɖoɖo atsɔ aƒã ga aɖewo.
- **Trɔtrɔ yeye:** Zcash le edzi be wòagbagba dɔ. Kpɔ official sources be nàkpɔ network ƒe trɔtrɔwo.

## Axa siwo kpe ɖe eŋu

- [Zcash Mining Pools](/using-zcash/zcash-mining-pools) — pool ƒe xexlẽdzesi kple sɔsɔe
- [Zcash Monetary Policy](/start-here/zcash-monetary-policy) — gaɖoɖowo ƒe fetu kple gaɖeɖe
- [Wallets](/using-zcash/wallets) — ti gakotoku si nàzã atsɔ axɔ fetu
- [Zebra Full Node](/zcash-tech/zebra-full-node) — wɔ wò ŋutɔ ƒe ɣaɣla dzesi ŋɔŋlɔ
- [minezec.org](https://minezec.org/) — nukuku ƒe mɔfia si le ɣaɣla ŋu (aƒe, hosting, rental, pool si me-account mele o)
