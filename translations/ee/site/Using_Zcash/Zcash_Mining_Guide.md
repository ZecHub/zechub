<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Nukuku Ƒe Kɔkɔe: Ŋuɖo Nukuku Ƒe Gaƒuƒoƒo Me Kple Wò Ŋutɔ ƒe Hardware

Tsɔ wò Equihash ASIC (alo hobby GPU) de gaƒuƒoƒo aɖe ŋu, ma dɔa kple nukula bubuwo, eye nàxɔ ZEC fetuwo ɖe edzi le ɖoɖo ŋu senɔ me, esia wu be nàlɔ̃ ƒe geɖe hafi wòate ŋu awɔ gaɖoɖowo ƒuƒoƒe ɖeka le wò ŋutɔ.

> **Nu bubu si nàxlẽ**  
> Ne èdi dɔwɔnu bubu si tsɔ ɣaɣla wɔ dɔ, si ku ɖe nukuku le aƒeme ŋu (ele 240 V ƒe ŋusẽ kple ɣeɖoƒe ƒe dzidzɔe ƒe zãzã hã eme), gaƒuƒoƒowo si me akɔnta alo KYC mele o, fetu siwo gblẽna ɣaɣla, nukuku si wòle dɔwɔla bubuwo gbɔ, kple hashrate ɖoɖo, kpɔ [minezec.org](https://minezec.org/). Eyae nye ha me tɔwo ƒe nyatakaka si me dɔa le ɖe eŋu o.

## TL;DR

* Zcash zã [Equihash](/zcash-tech/equihash) dɔwɔwɔ ƒe ɖaseɖigbalɛ. ASICs ɖu network la dzi, eye ta la, GPUwo zãa ɖe hobby kple tesiti ko.
* Nukuku le wò ŋutɔ me mekpɔa gaɖoɖowo ƒuƒoƒe o ne wò setup sue. Gaƒuƒoƒo la ƒoa hashrate ƒu, eye wòna gaɖoɖowo ƒuƒoƒe ɖe sia ɖe si wòkpɔ la ƒe akpa aɖe.
* Nu etɔ̃ hiã wò: Zcash gakotoku ƒe gaɖoƒe ƒe dzesi aɖe be wòaxɔ fetuwo, nukuku ƒe hardware, kple nukuku ƒe software (alo ASIC la ƒe dashboard si wòle eme).
* Ne gaƒuƒoƒo la te ŋu akpɔe la, zã unified (`u1…`) gaɖoƒe ƒe dzesiwo na fetu siwo gblẽna ɣaɣla. Gblẽ fetu siwo le nuwo ƒe ʋuʋuɖi me la ɣaɣla enumake.
* Gaƒuƒoƒowo to vovo ɖe adzɔ (le 0–3% me zi geɖe), fetu ƒe mɔ (PPLNS, PPS+, TIDES kple bubuwo), fetu ƒe minimum, ɣaɣla ƒe kpekpeɖeŋu, kple server ƒe nɔƒe nu.
* Zã profitability ƒe dɔwɔnu la ŋgɔ: elektrisiti ƒe asixɔxɔ, hardware ƒe asixɔxɔ, kple ZEC ƒe asixɔxɔe ɖoa go ɖe nukuku la ana ga alo menana ga o.
* Mɔ si sɔ kple dɔwɔla siwo kpɔ nɔnɔme: wɔ wò ŋutɔ wò Zebra node, eye nùku ɖe eƒe `getblocktemplate` RPC ŋu.

## Nyatakaka Si Wɔa Dɔ

Nukuku nye mɔ si dzi wòwɔa Zcash gaɖoɖowo ƒuƒoƒe yeye. Nukula siwo le siwo ƒo asaɖa be woakpɔ mɔ nàɖo Equihash puzzle aɖe; ɖoɖo nyuitɔ si wòate ŋu ayɔ lae tsɔa gaɖoɖowo ƒuƒoƒe si kplɔe ɖo la kpena, eye wòxɔ gaɖoɖowo ƒuƒoƒe ƒe fetu. Hasrate si nàtsɔ kpena la wòana be nàkpɔ ɖoɖo nyuitɔ geɖe, gake le network ƒe ŋusẽ si le fifia kple wò ŋutɔ ƒe aƒeme rig la, ɖoɖo nyuitɔ aɖeke mele eme o.

Nukuku ƒe gaƒuƒoƒo lae ɖoa nu sia. Gaƒuƒoƒo la na nukula ɖesiaɖe dɔ ƒe akpa sue siwo woyɔna be shares. Share ɖesiaɖe si wòxɔ la ɖoa kpe be ètsɔ hashrate kpena. Ne ame aɖe le gaƒuƒoƒo la me kpɔ gaɖoɖowo ƒuƒoƒe aɖe la, woma fetu la ɖe shares ƒe nɔnɔme nu, eye wòxɔa fetu ɖe eɖokui si wò balance ɖo gaƒuƒoƒo la ƒe minimum dzi.

Setup la ƒe akpa atɔ̃li eve, siwo míeɖe eme le afɔfɔme le afisia:

1. Gakotoku ƒe gaɖoƒe ƒe dzesi aɖe be wòaxɔ fetuwo.
2. Hardware: le nu geɖe me, Equihash ASIC (GPUwo ɖe hobby/tesiti ko).
3. Gaƒuƒoƒo (akɔnta alo mɔ si me akɔnta mele o).
4. Nukuku ƒe software si ɖo gaƒuƒoƒo la ƒe stratum server ŋu, eye `YOUR_ADDRESS.WORKER_NAME` nye dɔwɔla ŋkɔ.
5. Nɔnɔme kpɔkpɔ: shares siwo woxɔ, hashrate, ɣeɖoɖo ƒe dzidzɔe, kple fetu siwo mèxɔ haɖe o ƒe balance.

## Gɔmeɖeɖe

Zcash (ZEC) nye ga si wozãna le internet dzi, si tsɔ ɣaɣla wɔ dɔ, eye wòzã Equihash dɔwɔwɔ-ɖaseɖigbalɛ ƒe algorithm na nukuku. Nukuku Zcash me wòzãa kɔmputa ƒe ŋusẽ be wòɖo mathematical nyawo sesẽwo, ɖo gaɖoɖowo kple de asi network la me, eye wòxɔ ZEC fetuwo. Esi network la ƒe sesẽwɔwɔ sɔ gbegbe ta la, womeɖo nukuku le ame ɖeka ƒe nu o na ame geɖe. Ŋuɖo nukuku ƒe gaƒuƒoƒo me nye mɔ nyuitɔ si dzi nàxɔ fetuwo ɖe edzi, ne èƒo wò hash ŋusẽ kple bubuwo tɔ ƒu.

Dɔwɔɖo sia ɖo ŋu ɖe nukuku Zcash kple wò ŋutɔ ƒe hardware. ASICs wɔa dɔ nyuitɔ wu GPUwo. Zã dɔwɔnu aɖe abe [WhatToMine](https://whattomine.com/) alo [minezec.org calculator](https://minezec.org/calculator/) ene be nàkpɔ profitability, elabena elektrisiti ƒe asixɔxɔ, hardware ƒe asixɔxɔ, kple ZEC ƒe asixɔxɔ katã trɔa nu si wòkpɔ. Nukuku ate ŋu meana ga na ame sia ame o; wɔ nyatakakawo tso wò nutome ƒe sewo kple ŋusẽ ƒe asixɔxɔ ŋu.

### Gaɖoɖowo ƒuƒoƒe ƒe ɣeyiɣi kple fetuwo

NU7 ɖe asi ZIP 218, si wɔa be gaɖoɖowo ƒuƒoƒe ƒe ɣeyiɣi si wodi la tsɔa 75 seconds vɛ 25 seconds (gaɖoɖowo ƒuƒoƒe 3,456 le ŋkeke ɖeka me), eye wòɖo gaɖoɖowo ƒuƒoƒe ƒe subsidy ɖe 0.52083333 ZEC dzi. Le subsidy ɖesiaɖe me, 80% yi nukula la gbɔ (~0.4167 ZEC), 12% yi ga si coinholderwo ɖoa dzi la me, eye 8% yi Zcash Community Grants gbɔ. Ŋkeke ɖeka me ga si woyɔa la le nɔnɔme sue si sɔ kple esi nɔ tsã la me le NU7, elabena gaɖoɖowo ƒuƒoƒe vaa zi etɔ̃ sɔ gbegbe. Halving ƒe mɔɖoɖo ƒe ɖoɖi nye gaɖoɖowo ƒuƒoƒe 5,040,000. Kpɔ [Zcash Monetary Policy](/zcash-tech/zcash-monetary-policy) be nàkpɔ ɖoɖo blibo la.

Nukula la, esia fia be gaɖoɖowo ƒuƒoƒe kple gaƒuƒoƒo ƒe shares vaa zi geɖe, gake fetu sue aɖe le wo ɖesiaɖe ŋu. Wò share ƒe nɔnɔme si nàkpɔ le fetu si wòxɔ le ŋkeke ɖeka me la me la, wò hashrate wɔa ɖoɖo kple network blibo la ƒe hashrate.

## Nu Siwo Hiã

### Hardware

**ASIC Nukuku (woɖo kɔkɔe):**

- Equihash-compatible ASICs abe Bitmain Antminer Z15 Pro ene (~840 kSol/s, ~2,780 W) alo Z15-series ƒe ɖoɖo siwo va tsã.
- Equihash ASICs siwo nye kekeli blibo la zi geɖe hiã 200–240 V ƒe gaɖoɖe ƒe mɔ si wodea ɖe wo ŋutɔ (sɔ kple dryer ƒe gaɖoɖe). Ɖo ɖoɖo na kpekpeɖeŋu si wòle edzi ɣe sia ɣi kple elektrisiti ƒe ɖoɖo nyuitɔ.
- Mɔ̃ siawo le gbe sesẽ (~75 dB), eye wòtsɔa ɣe geɖe va. Ɖo ɖe nɔƒe siwo wodea wo ŋutɔ abe garage, workshop, alo gota ene. Le ŋkeke siwo ku le ɣeƒoƒo ƒe dzidzɔe ŋu la, wòate ŋu azã ɣe la na aƒe ƒe ɣeɖoɖo.
- Ƒle tso nɔƒewo siwo wòate ŋu ade dzi. Mɔ̃ sue siwo dzea dɔ yeye, siwo tsɔa ŋusẽ sue la le dɔwɔwɔ me; kpɔ wo ƒe nɔnɔme nyuitɔ hafi nàƒle.

**GPU Nukuku (hobby/tesiti ko):**

- NVIDIA alo AMD GPU siwo le 4 GB VRAM ƒe ŋusẽ (e.g., RTX 3060 alo si sɔ kple esia).
- Wɔa dɔ sue wu ASICs. Multi-GPU rigs ate ŋu akpɔ hashrate sue, gake womekpɔa ŋusẽ le profitability nu o.
- Hiã motherboard si sɔ, PSU ƒe ŋusẽ si bɔ, kple ɣeɖoɖo nyuitɔ.

**Nɔnɔme Ɖe sia Ɖe:** Internet si wòle ɖe edzi kple kɔmputa aɖe na setup/nɔnɔme kpɔkpɔ. ASICs ɖu network la dzi.

### Software

- **Operating System:** Windows 10/11 alo Linux (Ubuntu si wòle ɖe edzi le stability ta lae wodi).
- **Nukuku ƒe Software:**
  - Na ASICs: Zã manufacturer la ƒe firmware/dashboard si wòle eme (e.g., Bitmain ƒe web interface).
  - Na GPUs: lolMiner (wòkpea AMD/NVIDIA), GMiner, alo miniZ (NVIDIA ŋuɖoɖo). Ɖe official GitHub repos (e.g., github.com/Lolliedieb/lolMiner-releases) me.
- **Gakotoku:** Zcash gakotoku aɖe be wòaxɔ fetuwo. Wokpɔe ɖe dzi:
  - Shielded/unified: ZODL Wallet, Zingo (Mobile/Desktop), Zkool (mobile/desktop).
  - Ne gaƒuƒoƒo la te ŋu akpɔe la, zã unified gaɖoƒe ƒe dzesi (`u1…`) na fetu siwo gblẽna ɣaɣla.
  - Gaɖoƒe ƒe dzesi siwo le nuwo ƒe ʋuʋuɖi me (`t1…`) bɔbɔe wu, gake ɣaɣla le wo me sue — gblẽ wo ɣaɣla enumake.
  - Ɖe [wallets](/using-zcash/wallets) me. Ɖo wò seed phrase ɖe teƒe dedie.

### Nu Bubuwo

- **Elektrisiti:** Bu asixɔxɔ la nyuie. Z15 Pro xɔa ~2.8 kW ɣe sia ɣi.
- **Antivirus:** Tuae le setup ƒe ɣeyiɣi me, elabena ate ŋu axlẽ nukula ɖe abe nu vɔ̃ ene.
- **ɣaɣla ƒe nyatakakawo:** Nu yeye siwo wokuku la mekpɔ ƒe nudzadzraɖoɖo ƒe ŋutinya le ɖoɖonu dzi o. Gake nyatakaka siwo le ɖoɖonu dzi o (hardware ƒe ƒleƒle ƒe ŋɔŋlɔɖi, ga ƒe billwo, IP address si wòtsɔna yi gaƒuƒoƒo la gbɔ) ate ŋu anɔ anyi. Zã gaƒuƒoƒowo si me akɔnta mele o kple fetu siwo gblẽna ɣaɣla le teƒe si wòate ŋu.

## Afɔfɔme Kple Afɔfɔme Be Nàŋuɖo Nukuku Ƒe Gaƒuƒoƒo Me

### Afɔ 1: Ɖo Wò Zcash Gakotoku ɖe Ŋu

1. Ɖe gakotoku aɖe tso Zcash website [wallets](/using-zcash/wallets) si wòle official la me, eye nàde eŋu.
2. Wɔ gakotoku yeye aɖe, eye nàɖo wò seed phrase ɖe teƒe dedie.
3. Wɔ gaɖoƒe ƒe dzesi si wòaxɔ ga. Ne gaƒuƒoƒo la te ŋu akpɔe la, zã unified (`u1…`) gaɖoƒe ƒe dzesi na fetu siwo gblẽna ɣaɣla. Ŋlɔe ɖe anyi.
4. Ne èzã gaɖoƒe ƒe dzesi si le nuwo ƒe ʋuʋuɖi me (`t1…`) la, zãe ɖe nukuku ko, eye nàgblẽ ga la ɣaɣla enumake.

### Afɔ 2: Ɖo Wò Hardware ɖe Ŋu

**Na ASICs:**

1. Ɗo ASIC la ɖe 200–240 V ƒe gaɖoɖe si sɔ kple Ethernet ŋu.
2. Kpɔ IP address si wòle si zã network scanner alo manufacturer la ƒe dɔwɔnu.
3. Ge ɖe web dashboard la me (password si woyɔna zi geɖe nye root/root — trɔ wo).

**Na GPUs (hobby ko):**

1. Ɖo GPUs ɖe wò PC me eye nàwɔ drivers yeye (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ne wònya dɔa nyuie la, trɔ clock ƒe ŋusẽ (zã MSI Afterburner be wòanɔ ɖe edzi; di +100-200 core clock, -500 memory be wòawɔ dɔ nyuitɔ).

> **Kpɔɖeŋu:** Ɖo ɣeɖoɖo ƒe mɔ nyuitɔ ɖe anyi. Nukuku tsɔa ɣe geɖe va. Dze egɔme kple nu sue aɖe be nàtesi.

### Afɔ 3: Tia Nukuku Ƒe Gaƒuƒoƒo, Eye Nàŋu Eme

Nukuku ƒe gaƒuƒowo ma dɔa, eye woma fetuwo ɖe hashrate si nètsɔ kpena nu. Tia gaƒuƒoƒo ɖe adzɔ (le 0–3% me zi geɖe), fetu ƒe mɔ, fetu ƒe minimum, shielded/unified ƒe kpekpeɖeŋu, server ƒe nɔƒe (latency sue), dɔ nyuitɔ wɔwɔ, kple be wòhiã akɔnta alo KYC dzi.

**Gaƒuƒowo si ha la zãna.** Adzɔ, fetu ƒe minimum, kple sewo trɔna — de asi wo ŋu le gaƒuƒoƒo ɖe sia ɖe ƒe website dzi:

- **2Miners** (zec.2miners.com): ~1% adzɔ, PPLNS (solo mɔ li), mele register wɔwɔ hiã o.
- **F2Pool** (zec.f2pool.com): PPS+ ƒe mɔ, coin geɖe ƒe kpekpeɖeŋu.
- **ViaBTC** (zec.viabtc.com): PPS+/PPLNS ƒe mɔ, server le xexeme blibo la.
- **AntPool** (zec.antpool.com): Bitmain ƒe kpekpeɖeŋu, sɔ na ASICs.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Dɔwɔla siwo nyo ŋutɔ ƒe Zcash nukuku ƒe gaƒuƒoƒo si Foundry Digital wòwɔ. Zãa PPLNS fetu ƒe mɔ, eye wòna fetuwo ƒe dzɔdzɔme kpɔkpɔ kple kpekpeɖeŋu si sɔ na dɔwɔƒewo. Sɔ na institutionwo kple ASIC nukula siwo wɔa dɔ gã; wòhiã akɔnta ƒe dzɔdzɔme ƒe ɖoɖo.
- **Luxor**: Gaƒuƒoƒo si woɖo anyi xoxo, kple FPPS ƒe mɔwo.
- **Sovright** (mining.sovright.com): Zcash gaƒuƒoƒo si wòwɔ le Stratum V2 dzi, eye wòwɔe abe public testnet ene. Mele ZEC fetu gãwo le fifia o, eye ta la, nùbu be wònye mɔ si dzi nàtesi wò setup, menye mɔ si dzi nàxɔ ga o. Kpɔ akpa si wòɖo ŋu ɖe eŋu le afisia megbe be nàkpɔ nyatakaka.
- Bubuwo: Kryptex Pool, Sluicey, kple gaƒuƒowo sue siwo me akɔnta mele o.

Ne èdi directory si ɖoa ɣaɣla ŋu, si ɖoa gaƒuƒoƒowo si me akɔnta/KYC mele o la ŋgɔ (ame siwo wòwɔa shielded coinbase alo `u1` fetu hã le eme), kpɔ [minezec.org/pools](https://minezec.org/pools/). Zã gaƒuƒoƒowo sue le teƒe si wòate ŋu be nàkpe ɖe ha nuɖo agni ŋu. De asi stratum endpoints, adzɔ, kple fetu ƒe se siwo le fifia ŋu ɖe gaƒuƒoƒo la ŋutɔ ƒe website dzi.

1. Ɖe asi gaƒuƒoƒo la ƒe website dzi (alo ŋlɔ stratum address na gaƒuƒowo si me akɔnta mele o).
2. Wɔ akɔnta ne wòhiã, alo zã wò gakotoku ƒe gaɖoƒe ƒe dzesi ko.
3. Ɖo wò Zcash gakotoku ƒe gaɖoƒe ƒe dzesi na fetuwo.
4. Ŋlɔ gaƒuƒoƒo la ƒe stratum server kple port si le wò nɔƒe.

### Afɔ 4: Ɖe Nukuku Ƒe Software, Eye Nàɖoe ɖe Ŋu

**Na ASICs (e.g., Bitmain Antminer):**

1. De asi web dashboard la me.
2. Yi Miner Configuration.
3. Tsɔ gaƒuƒoƒo la ƒe nyatakakawo kpe ɖe eŋu:
   - URL: `stratum+tcp://zec.2miners.com:1010` (alo gaƒuƒoƒo la ƒe endpoint si wòɖo kɔkɔe)
   - Username: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Password: `x` (alo abe gaƒuƒoƒo la ɖo ene)
4. Dzrae eye nàɖo nukula la ƒe mɔ̃ ɖe eme.

**Na GPUs (e.g., lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Trɔ `YOUR_WALLET_ADDRESS` wò wò ZEC gaɖoƒe ƒe dzesi, eye nàɖo worker ŋkɔ. Zã server siwo le wò nɔƒe ne wo li (e.g., `eu.zec.2miners.com:1010`).

**Na software bubuwo (e.g., GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Tesiti:** Ɖoe ɖe dɔ me le 10–15 minutes; kpɔ accepted shares kple hashrate le console la me.

### Afɔ 5: Dze Nukuku, Eye Nàkpɔ Eŋu

1. Ɖo nukula la ɖe dɔ me: aɖo gaƒuƒoƒo la ŋu, eye wòadze shares ɖoɖo gɔme.
2. Kpɔ nɔnɔme le:
   - Gaƒuƒoƒo la ƒe dashboard (na gaƒuƒowo si me akɔnta mele o la, di le gakotoku ƒe gaɖoƒe ƒe dzesi nu): hashrate, fetu siwo mèxɔ o ƒe balance, kple nyatakakawo.
   - Software console alo ASIC dashboard: vodadawo, ɣeɖoɖo ƒe dzidzɔe (nàɖoe ɖe manufacturer la ƒe sewo me).
   - Dɔwɔnu: Zã HiveOS alo SimpleMining OS na rig ƒe dziaɖoɖo le teƒe didi.
3. Fetuwo: Gaƒuƒowo geɖe na fetuwo ɖe eɖokui si wòƒo minimum (e.g., 0.05 ZEC) ŋu. Kpɔ gaƒuƒoƒo la ƒe sewo.

### Nɔnɔme Kpɔkpɔ Foundry Zcash Pool

Na Foundry Zcash Pool zãlawo:

- Kpɔ nukula ƒe dɔwɔwɔ le Foundry gaƒuƒoƒo la ƒe dashboard dzi.
- Kpɔ:
  - Dɔwɔla siwo le dɔ me
  - Hashrate si woɖo nyatakaka tso eŋu
  - Shares siwo woxɔ
  - Fetu siwo wòwòabu
  - Fetu ƒe nɔnɔme

Esi Foundry zãa PPLNS fetu ƒe mɔ ta la, nukuku ƒe fetuwo tsɔa shares si nètsɔ va le gaƒuƒoƒo la ƒe fetu ƒe ɣeyiɣi me wɔa dɔ, menye hashrate si le nyateƒe la ko o.

Nɔnɔme kpɔkpɔ ƒe mɔ nyuitɔ siwo wòɖo kɔkɔe:

- De ASIC dashboard la ƒe hashrate kple hashrate si Foundry ɖo nyatakaka tso eŋu wɔa ɖoɖo.
- Di gɔme na shares si wogbe, shares siwo ɣeyiɣi va yi, alo connection si me nɔnɔme mele ɖe edzi o.
- Ɖo network ƒe connection ɖe edzi, elabena ɣeyiɣi si dɔ mele edzi o na be shares si wòɖo kple fetu si wòate ŋu akpɔ la su.

## Mɔ Bubu Siwo Nàkpɔ Hashrate Tso Wo Gbɔ

- **Nukuku si wòle dɔwɔla bubuwo gbɔ:** Wòe nye mɔ̃ la tɔ; facility aɖe ɖoa elektrisiti kple ɣeɖoɖo ƒe nudzadzraɖoɖo, eye zi geɖe wòwɔa repair hã. Wò ŋutɔ tia gaƒuƒoƒo kple gaɖoƒe ƒe dzesi si nàzã. Kpɔ [minezec.org nukuku si wòle dɔwɔla bubuwo gbɔ](https://minezec.org/hosting/).
- **Hashrate ɖoɖo:** Ɖo Equihash hashrate le marketplace aɖe me, eye nàɖoe ɖe gaƒuƒoƒo aɖe ŋu. Mɔ̃ aɖeke mele be nàɖo ɖe aƒe me o, gake asixɔxɔwo ate ŋu asɔ wu ga si nàkpɔ, eye asixɔxɔwo trɔna. Kpɔ [minezec.org hashrate ɖoɖo](https://minezec.org/rental/).

## Sovright: Testnet Ƒe Gaƒuƒoƒo Kple Relay Network

Sovright (sovright.com) ɖoa Stratum V2 nukuku ƒe gaƒuƒoƒo kple block relay network bubu si le eme. Woawɔ dɔ vovo, eye ta la, míeɖe wo me vovo le afisia.

### Nukuku Ƒe Gaƒuƒoƒo (mining.sovright.com)

Sovright ƒe gaƒuƒoƒo la wɔa dɔ le public Zcash testnet (NU6, Stratum V2) dzi, menye mainnet dzi o. Testnet la mena ZEC ƒe fetu nyateƒe o. Zãe be nàtesi wò nukula ƒe configuration, menye be nàxɔ ga o.

- Wòhiã akɔnta be nàdze egɔme o. Ɖo CPU alo ASIC Equihash nukula aɖe ɖe gaƒuƒoƒo la ŋu, eye wò shares ado go le dashboard si le dɔ me.
- Sovright hã tɔa open source Stratum V2 proxy aɖe na nukula siwo di be yewoatia wo ŋutɔ ƒe block templates, menye be yewoakpɔ gaƒuƒoƒo la ƒe dɔwo ko o:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

Ɖo wò nukula la ɖe proxy la ŋu, menye gaƒuƒoƒo la ŋutɔ ŋu o:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

Zã worker ŋkɔ abe `yourname.rig1` ene.

- Sovright ƒe transparency page gblɔna be wòzãa se si wòxɔa "nuwo katã" na gaɖoɖowo siwo gblẽna ɣaɣla, vovotɔ kple gaƒuƒowo aɖewo siwo tsɔa wo ɖe go. Block ɖesiaɖe kplɔ signed attestation, eye wòate ŋu ade asi eŋu le wò ŋutɔ.
- Wɔ akɔnta le mining.sovright.com (Google alo email sign in) be nàkpɔ wò ŋutɔ ƒe workers, menye sample dashboard ƒe nyatakakawo o.

### Relay Network (relay.sovright.com)

Sovright hã ɖoa public block relay network aɖe ɖe eme le Zcash mainnet dzi. Ne gaƒuƒoƒo aɖe kpɔ block la, esi block la yi network la ƒe akpa bubuwo gbɔ kaba lae ɖoa go ɖe zi si wògbe la dzi; gɔme nye be wòya propagation ƒe akplɔɖoɖo la, eye fetu la bu. Relay la tsɔa blocks la ɖo nɔƒe ene, zãa compact block relay kple forward error correction.

Dashboard si le public la fiaa esia le esi eme: nɔƒe siwo relay la le wo me la kpɔa block yeye siwo va le ɣeyiɣi sue wu ɣeyiɣi afã, si plain peer to peer gossip xɔna, eye dashboard la kpɔa network la ƒe orphan rate si le dɔ me.

Esia nye infrastructure na gaƒuƒowo dziɖola, menye nukula ɖeka ɖeka o. Sovright ƒe open source mining-infra repository ɖe submitblock relay gateway si wòtsɔa blocks si woxɔ la ɖoa mesh me kaba wu native P2P ŋu gɔme. Ne èdi be nàkpe ɖe eŋu la, wɔ dɔ kple Sovright ŋutɔ (support@sovright.com) be nàxɔ relay peer addresses kple auth key.

## Nukuku le wò ŋutɔ ƒe Zebra dzi

Nu siwo katã le etsɔme la kplɔ wò nukula ɖo ame bubu ƒe gaƒuƒoƒo dzi. Mɔ bubu enye be nàwɔ ɣaɣla dzesi ŋɔŋlɔ le wò ŋutɔ ƒe asi me, eye nàna wò nukuku software bia dɔwɔwɔ tso eŋu. Esi zcashd te ɖe anyi le July 18, 2026 ta la, ele be wòawɔ [Zebra](/zcash-tech/zebra-full-node), ɣaɣla dzesi ŋɔŋlɔ si ƒe nya le ɖoɖo sia me.

Zebra ƒe dɔwɔwɔ le sue eye wòɖo kɔ: Wòwɔ gaɖoɖowo ƒe fɔtɔ, eye wòxɔ gaɖoɖowo siwo woɖo dɔ ŋu la to eƒe RPC interface me. Nukuku la, nukuku softwaree wɔe, eye pool softwaree nye si wɔa dɔ si wòma fetu siwo woɖe la ɖe nukulawo dome. Esi nukuku ɖeɖe nye be wòaxɔ gaɖoɖe la, le wò dzesi le network ƒe hash rate me ƒe susu nu; nya sia me nyɔnyo la menye dɔ si ɖoɖo sia di be wòadzro me o. Esia ta eɖoɖo sia ƒe gɔmeɖeɖe me, menye solo mining aɖe si me wòasubɔ na amewo geɖe o.

Mɔwo la dzea ƒe Zebra Book ƒe axa eve, [Nukuku Zcash kple Zebra](https://zebra.zfnd.org/user/mining.html) kple [Nukuku kple Zebra le Docker](https://zebra.zfnd.org/user/mining-docker.html), abe ale si wònɔ le October 8, 2026 ene. Ŋkɔwo kple defaultwo trɔna le release vovovowo me, eye ta la kpɔ Book la hafi nàɖo ŋu ɖe wo dzi.

### Ɖo gaɖoƒe si axɔ fetu la

Wɔ config file kple default settings, eye emegbe trɔe:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Ele be nukula ƒe gaɖoƒe ƒe dzesi nanye ([Book: Nukula ƒe gaɖoƒe](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra xɔa transparent P2PKH alo P2SH gaɖoƒe ƒe dzesi, Sapling gaɖoƒe ƒe dzesi, alo Unified Address. Ne Unified Address la wɔa dɔ kple receiver geɖe la, Book la gblɔ be Zebra na receiver ɖeka ko, "ɖo ŋu kpɔna be Orchard, eye emegbe Sapling, eye le nuwo ƒe ʋuʋuɖi megbe".

Key eve siwo wɔnɔa anyi o la wɔa dɔ le `[mining]` section ma ke me:

| Key | Nu si wòwɔna | Tsitsitoto |
|---|---|---|
| `extra_coinbase_data` | Tsɔ dzesi si dze ame sia ame, abe pool ƒe ŋkɔ ene, kpe ɖe coinbase input le gaɖoɖo ɖesiaɖe si wòku la me, le Zebra ƒe dzesi ŋutɔ ƒe megbe ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | Bytes 86. Ne edzɔ ɖe esia ta la, "Zebra meɖea dɔ o" |
| `miner_memo` | Kpe ɣaɣla nya kpui ɖe fetu ƒe output la ŋu. Le `extra_coinbase_data` megbe la, menye ame sia ame ƒe nu o: ame si si nukpɔsafui le gaɖoƒe si xɔe la ŋu ko ate ŋu akpɔe ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | Bytes 512. Wòwɔa dɔ ne fetu la yi ɣaɣla receiver. Ne wòtsɔ transparent gaɖoƒe ƒe dzesi la, "meɖoa dɔ o, eye menye nu aɖeke wòwɔna o" |

### Ɖe RPC port la nu

Nukuku software gblɔa nu na Zebra to JSON-RPC dzi, si menɔa dɔ me hafi nàtsɔ gaɖoƒe nàɖo dɔ na wo ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 nye RPC port si wòwɔa dɔ le Mainnet. `127.0.0.1` wɔa be port la le ɖeɖe me tso computer ma ko dzi.

Tso Zebra 2.0.0 yome la, cookie ɖoa RPC port la ŋu, si le mɔ aɖe si zcashd zã la nu. Zebra ŋlɔa cookie la ne RPC endpoint la dze dɔ gɔme, eye wòtsia eŋu ne wòwu dɔ. Le default me la, file la le Zebra ƒe cache directory me, abe `/home/user/.cache/zebra/.cookie` le Linux ene, eye wòle gɔmeɖeɖe ɖeka si:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` trɔa file la ƒe nɔƒe. `rpc.enable_cookie_auth = false` wɔa be wòade dzesi la ɖa, eye wòɖea ŋuɖoɖo si RPC port la si le ɖeka ɖe edzi la ɖa: nu sia nu si ate ŋu akpɔ port la la ate ŋu ayɔe.

### Ɖo Zebra dɔ gɔme eye nàlɛ be wòasynce

```bash
zebrad
```

Zebra xɔa config tso default nɔƒe. Tsɔ `-c /path/to/zebrad.toml` zã ne èdi be nàzã file bubu. Lala be sync la nawɔ enu. Log la fia `sync_percent=100.000%` ne wòwɔ enu ([Book: Zebra ƒe dɔwɔwɔ](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra ɣaɣla dzesi ŋɔŋlɔ blibo](/zcash-tech/zebra-full-node) ɖo hardware kple disk ƒe nɔnɔme ŋu.

### Ɛ̀kpɔe kple getblocktemplate

`getblocktemplate` nye nya si nukuku software tsɔa bia dɔwɔwɔ, eye esia ta nye mɔ si bɔbɔ wu be nàkpɔ nuwo ([Book: Ɖoɖo la ƒe kpɔkpɔ](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Tsɔ cookie file la me nyawo ɖo `__cookie__:PASSWORD` teƒe:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Ne ɖoɖo la wɔ dɔ la, wòna `result` object si ƒe fields le nu si nukula hiã la me, siwo dome le `previousblockhash`, `coinbasetxn`, `target` kple `height`. Ne èɖo `extra_coinbase_data` la, Book la gblɔ ale si nàkpɔ wò dzesi le `coinbasetxn.data`.

### Ɖo wò nukuku software ɖe eŋu

Na wò nukuku alo pool software RPC endpoint la, `127.0.0.1:8232`, kple user name kple password siwo le cookie la me. Book la gblɔ be Zebra "wòwɔa RPC dɔwɔnu siwo hiã be wòatsɔ nukuku pool software siwo sɔ le dɔ geɖe me" ([Book: Ɖo nukuku pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Book la ƒe nya eve siwo dze ŋku na wò hafi nàtia software:

- **S-nomp nye kpɔkpɔ ko ta.** Book la yɔ s-nomp ƒe ɖoɖo "experimental", eye wògblɔ be s-nomp "mesɔ kple NU5 o, esia ta nukuku dɔwɔwɔ aɖewo meɖoa dɔ o". Eƒe [Testnet ƒe mɔfiafia](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) kpe ɖe edzi be s-nomp "meɖo update si woɖe dzesi na e le NU5 alo network upgrade siwo va yome o" eye wòɖo production nukulawo ɖe pool software si sɔ kple upgrade siwo le dɔ me fifia dzi.
- **Zebra tsɔ dɔwɔnu siwo woɖo ɖo xɔna.** Zebra repository la le Docker Compose ɖoɖo si le [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) me, si ɖoa Zebra kple nukuku pool, eye ne èbiae la, CPU nukula hã. Pool si le eme nye s-nomp, eye wòwɔa dɔ le Testnet ne mètrɔe o, esia ta zãe abe mɔ si dzi nàsrɔ̃ dɔwɔnanuwo ene.

### Docker mɔ

Book la ƒe mɔ si bɔbɔ wu nye be nàzã `zfnd/zebra` Docker image, eye nàtsɔ gaɖoƒe kple RPC port la na environment variables ([Book: Nukuku kple Zebra le Docker](https://zebra.zfnd.org/user/mining-docker.html)). Dɔwɔnu si le ete la nye Book ƒe dɔwɔnu, gake etrɔ nu ɖeka: Wòtsɔ RPC port la ɖe host ƒe loopback address ko dzi, ale be computer bubuwo mate ŋu akpɔe o.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Esia ɖoa Mainnet ɣaɣla dzesi ŋɔŋlɔ dɔ gɔme, wòtsɔa P2P port (8233) ɖe Docker host dzi, eye wòwɔa be RPC port (8232) le ɖeɖe me tso host la ko dzi. Ɖe cookie la ŋutinya kple dɔwɔnu sia:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Lè `0.0.0.0` ɖe `ZEBRA_RPC__LISTEN_ADDR` me.** Esia nye gaɖoƒe si Zebra le ɖeɖe me le container la me. Docker tsɔa port si woɖe ɖe nu la yi container la ƒe network interface ŋu, esia ta Zebra si le `127.0.0.1` me le container la me la maxɔa connection la o, si host la hã me. `127.0.0.1:` si le `-p` ŋgɔ la na port la menɔa network la dzi o.
- **Book ƒe dɔwɔnu** tsɔa RPC port la ɖe nu kple `-p 8232:8232`, si ɖea eŋu le host la ƒe network interface ɖesiaɖe dzi.
- **Be nàwɔ kpɔkpɔ le Testnet**, kpe `-e ZEBRA_NETWORK__NETWORK="Testnet"`, ɖo `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, tsɔ `-p 18233:18233` kple `-p 127.0.0.1:18232:18232` ɖe nu, eye na Testnet gaɖoƒe ƒe dzesi. Mainnet gaɖoƒe ƒe dzesi na Zebra meɖoa dɔ gɔme le Testnet o, eye esia ƒe megbe hã nenema.

Nukulawo fetuɖoɖo kple gakotoku dzikpɔkpɔ mele ɖoɖo sia ƒe akpa me o. Ne èdi gakotoku ƒe akpa la, kpɔ [Zallet](/zcash-tech/zallet).

## Nyatakakawo kple dɔwɔwɔ nyuiwo

- **Gakawo ƒe dzidzɔ:** Zã calculatorwo (WhatToMine, [minezec.org calculator](https://minezec.org/calculator/)). Nɔnɔme la trɔna le ZEC ƒe asixɔxɔ, network hashrate, kple electricity ƒe asixɔxɔ nu. Z15 Pro nye machine si wozãna fifia be woatsɔ adzɔnuwo aɖo ŋu.
- **ɣaɣla:** Tia unified (`u1…`) gaɖoƒe ƒe dzesi kple pool si me account mele o. Ðo transparent fetu ɖe ɣaɣla me enumake. Mègazã gaɖoƒe ƒe dzesi ɖeka zi geɖe o.
- **Dedienɔnɔ:** Zã password siwo sesẽ; ɖo 2FA ɖe pool/gakotoku dzi. Mègana ame aɖeke wò private keys o. Trɔ ASIC ƒe default login nyawo.
- **Nyaɖoɖo:** Ne shares mele o la, kpɔ firewall, antivirus, alo config si mesɔ o. Kpe ɖe forumwo abe [forum.zcashcommunity.com](https://forum.zcashcommunity.com) alo Reddit r/zec ene.
- **Nukpɔkpɔ:** Sɔ ASIC dashboard ƒe hashrate kple pool ƒe hashrate nyatakakawo. Ɛ̀dzro shares siwo woɖo gbe alo siwo va yome ŋu. Ðe network ƒe connection la nyuie.
- **Anyigba ƒe nɔnɔme:** Nukuku tsɔa energy geɖe; ne wòate ŋu la, zã energy si tso nu siwo gbugbɔna va. Ne le anyigba siwo dzaa le ƒe akpa aɖewo me la, zã ƒoƒo ƒe ɖoɖo be nàɖe asixɔxɔ la ɖe akpa.
- **Updatewo:** Zcash le edzi yim. Kpɔ official nɔƒewo be nànya network ƒe trɔtrɔwo.

## Axa siwo kpe ɖe eŋu

- [Zcash Nukuku poolwo](/using-zcash/zcash-mining-pools) — poolwo ƒe ŋkɔwo kple sɔsɔ ɖe wo dome
- [Zcash Ga ƒe sewo](/zcash-tech/zcash-monetary-policy) — gaɖoɖowo ƒe fetu kple gaɖeɖe
- [Gakotokuwo](/using-zcash/wallets) — tia gakotoku si nàzã axɔ fetuwo
- [Zebra ɣaɣla dzesi ŋɔŋlɔ blibo](/zcash-tech/zebra-full-node) — wɔ ɣaɣla dzesi ŋɔŋlɔ le wò ŋutɔ ƒe asi me
- [minezec.org](https://minezec.org/) — nukuku ƒe mɔfiafia si ɖo ɣaɣla ŋu (aƒe, hosted, rental, pool si me account mele o)
