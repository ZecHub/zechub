<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Nukuku ƒe Kplɔɖeŋu: Kpɔɖeŋu Kplɔɖeŋu me Kpɔɖeŋu Kplɔɖeŋu kple Ŋutɔ ƒe Dɔwɔnu

Tsɔ wò Equihash ASIC (alo GPU si wòle dzidzɔ me tsɔna) de gaƒuƒoƒo aɖe ŋu, ma dɔa kple nukula bubuwo, eye nàxɔ ZEC fetuwo ɖe ɣeyiɣi sia ɣeyiɣi me, esia wɔa wu be nàlɔ̃ ɣeƒe geɖe be wòakpɔ gaɖoɖowo ƒe ƒuƒoƒe ɖeka.

> **Nuxlɔ̃ame bubuwo**  
> Ne wòdi kplɔɖeŋu bubu si le ɣaɣla ŋu, si tsɔa dɔwɔwɔ ƒe nyawo ƒe kplɔɖeŋu na xɔ me nukuku (eŋu kplɔna 240 V ƒe elektriki kple dzo ƒe zɔzɔ), gaƒuƒoƒo si me account alo KYC mele o, ɣaɣla ƒe fetuwo, nukuku si wɔa le dukɔ bubu me, kple hashrate ƒe asisiɖe, kpɔ [minezec.org](https://minezec.org/). Eyae nye ha me tɔ si le wo ŋutɔ ƒe nu.

## TL;DR

* Zcash zãa [Equihash](/zcash-tech/equihash) dɔwɔwɔ ƒe ɖaseɖigbalɛ. ASICwo ɖua mɔ̃ ƒe mɔ̃me, eya ta GPUwo le dzidzɔ me wɔla kple kpɔtɔkpɔtɔ wɔwɔ ɖe ŋu.
* Nukuku ɖekaɖeka mekpɔ gaɖoɖowo ƒe ƒuƒoƒe ɖe edzi na dɔwɔnu suewo o. Gaƒuƒoƒo aɖe ƒoa hashrate ƒu, eye wòna wò ƒe gaɖoɖowo ƒe akpa le gaɖoɖo siwo wòkpɔ.
* Nu etɔ̃ hiã wò: Zcash gakotoku ƒe gaɖoƒe ƒe dzesi na fetuwo, nukuku ƒe dɔwɔnu, kple nukuku ƒe software (alo ASIC ƒe ɖoɖowo ƒuƒopé si wòwɔ ɖe eme).
* Tsɔ gaɖoƒe si wòkpe ɖe nuwo ƒu (`u1…`) na ɣaɣla ƒe fetuwo, ne gaƒuƒoƒo la dze wo ŋu. Ɖo nuwo ƒe ʋuʋuɖi ƒe fetuwo ɣe sia ɣi.
* Gaƒuƒoƒowo to vovo le adzɔ (zi geɖe 0–3%), fetu ƒe mɔ (PPLNS, PPS+, TIDES, kple bubuwo), fetu ƒe minimum, ɣaɣla ƒe kpekpeɖeŋu, kple server ƒe teƒe.
* Ɖo profitabiliɖi ƒe kpɔtɔkpɔtɔ gbã: elektriki ƒe asiƒe, dɔwɔnu ƒe asiƒe, kple ZEC ƒe asiƒe ɖoɖo fia be nukuku ana wòakpɔ ga alo o.
* Mɔ si dze dzi: Wɔ wò ŋutɔ ƒe Zebra ɣaɣla dzesi ŋɔŋlɔ eye nàku nuwo ɖe eƒe `getblocktemplate` RPC ŋu.

## Nya veviwo ƒe ɖeɖe

Nukuku nye mɔ si me Zcash gaɖoɖowo ƒe ƒuƒoƒe yeyewo wɔna. Nukula tsia ɖe Equihash ɖaseɖigbalɛ ƒe nyabiase aɖe ŋu; eŋuɖoɖo gbãtɔ si le kɔkɔe la tsɔa gaɖoɖowo ƒe ƒuƒoƒe si kplɔe ɖo la kpe ɖe edzi, eye wòkpɔ gaɖoɖowo ƒe ƒuƒoƒe ƒe fetu. Ne wòtsɔa hashrate geɖe kpe ɖe edzi la, zi geɖe wòakpɔ dzidzedze, gake le mɔ̃ ƒe mɔ̃me si le egbe la nu, xɔ me dɔwɔnu ɖeka megakpɔ dzidzedze le eɖokui si o.

Gaƒuƒoƒo ƒe nukuku la ɖoa esia ɖe te. Gaƒuƒoƒo la na nukula ɖe sia ɖe dɔwɔwɔ ƒe akpa suewo, siwo woyɔna be shares. Share ɖe sia ɖe si woxɔna ɖe eme ɖea fia be èkpe hashrate ɖe dɔa ŋu. Ne ame aɖe le gaƒuƒoƒo la me kpɔ gaɖoɖowo ƒe ƒuƒoƒe la, woma fetu la ɖe shares ƒe ɖoɖo nu, eye wòxɔa wò ƒe fetu le automatic me ne wò ƒe balance wu gaƒuƒoƒo la ƒe minimum.

Dɔa wɔa nu etɔ̃ siwo kple ŋusẽ, siwo míeɖe eme le afɔɖeɖe nu le ete:

1. Gakotoku ƒe gaɖoƒe ƒe dzesi si nàxɔ fetuwo ɖo.
2. Dɔwɔnu: zi geɖe Equihash ASIC (GPUwo ko na dzidzɔ/kpɔtɔkpɔtɔ wɔwɔ).
3. Gaƒuƒoƒo (account alo account mele o ƒe mɔwo li).
4. Nukuku ƒe software si ɖo ɖe gaƒuƒoƒo la ƒe stratum server ŋu, si zãa `YOUR_ADDRESS.WORKER_NAME` abe user ƒe ŋkɔ ene.
5. Dɔwɔwɔ kpɔkpɔ: shares si woxɔ, hashrate, ɣeɣe, kple ga si womefɔ o.

## Ŋgɔdonya

Zcash (ZEC) nye gaɖoɖonu ƒe ga si le ɣaɣla ŋu, si zãa Equihash dɔwɔwɔ ƒe ɖaseɖigbalɛ ƒe algoritem na nukuku. Zcash ƒe nukuku hia be woazãa dɔwɔnu ƒe ŋusẽ nàɖo nyabiase matematiki sesẽwo ŋu, nàɖo gaɖoɖowo ƒe nyawo ɖe eme, eye nàdo mɔ̃ ƒe mɔ ƒe ŋusẽ ɖe dzi, eye nàxɔ ZEC ƒe fetuwo. Mɔ̃ ƒe mɔ la ƒe sesẽ kekeake ta, mewòdo ŋugbe be amesiwo katã woanukuku ɖe wo ŋutɔ ƒe dɔwɔnu me o. Gaƒuƒoƒo kplɔɖeŋu me ge ɖe nukuku ƒe mɔ nyui aɖe be nàxɔ fetuwo ɖe ɣeyiɣi sia ɣi me, esi nàtsɔa wò hashrate kpe ɖe bubuwo tɔ ŋu.

Kplɔɖeŋu sia ɖo ŋu be wòanukuku Zcash kple wò ŋutɔ ƒe dɔwɔnu. ASICwo le ŋusẽ geɖe wu GPUwo. Ɖo profitabiliɖi ƒe kpɔtɔkpɔtɔ kple dɔwɔnu aɖe abe [WhatToMine](https://whattomine.com/) alo [minezec.org calculator](https://minezec.org/calculator/) ene, elabena elektriki ƒe asiƒe, dɔwɔnu ƒe asiƒe, kple ZEC ƒe asiƒe katã trɔa nu siwo me wòkpɔ. Nukuku mele be wòana ame sia ame ƒe asi o; di dukɔ si me nèle ƒe sewo kple energia ƒe asiƒe ŋu.

### Gaɖoɖowo ƒe ƒuƒoƒe ƒe ɣeyiɣi kple fetuwo

NU7 de ZIP 218 me, si tsɔa gaɖoɖowo ƒe ƒuƒoƒe ƒe ɣeyiɣi si wodi la ɖe 75 seconds me va 25 seconds (gaɖoɖowo ƒe ƒuƒoƒe 3,456 le ŋkeke ɖeka me), eye wòtsɔa gaɖoɖowo ƒe ƒuƒoƒe ƒe subsidy la ɖe 0.52083333 ZEC dzi. Subsidy la ƒe 80% yi nukula si (~0.4167 ZEC), 12% yi ga ƒe dzikpɔla ɖeɖe ƒe akpaɖeɖe, eye 8% yi Zcash Community Grants. Ŋkeke ɖeka me ga si wodoa ɖe mɔ̃ la me la le susu ma ke nu tso NU7 ŋgɔ, elabena gaɖoɖowo ƒe ƒuƒoƒe vava zi etɔ̃ ɖe edzi. Fetua ƒe afãmama ƒe nɔnɔme nye gaɖoɖowo ƒe ƒuƒoƒe 5,040,000. Kpɔ [Zcash Monetary Policy](/zcash-tech/zcash-monetary-policy) be nàkpɔ ɣeyiɣi ƒe ɖoɖo bliboa.

Ne wòle nukula la, esia fia be gaɖoɖowo ƒe ƒuƒoƒe kple gaƒuƒoƒo ƒe shares vava zi geɖe, gake fetu ɖe sia ɖe sue. Wò ƒe ŋuteteƒe ƒe akpa le fetu si woxɔna le ŋkeke ɖeka me la me le wò hashrate kple mɔ̃ bliboa ƒe hashrate ƒe nɔnɔme me.

## Nu siwo hiã

### Dɔwɔnu

**ASIC ƒe Nukuku (wodo ŋugbe):**

- Equihash-dzea ASICwo abe Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) alo Z15-series siwo va do ŋgɔ ene.
- Egbe ƒe Equihash ASICwo zi geɖe hia 200–240 V ƒe mɔ̃ kple elektriki ƒe mɔ si woɖo ɖe wo ŋutɔ ƒe dɔwɔwɔ (eɖe dryer outlet nu). ɖo ɖoɖo na dɔwɔwɔ si le ɣeyiɣi sia ɣi me kple elektriki ƒe ɖoɖo nyui.
- Mɔ̃ siawo le ɣli ŋutɔ (~75 dB), eye woaɖea ɣeɣe geɖe. Woanya wɔa dɔ le teƒe si wotsɔ na dɔa, abe garage, dɔwɔƒe alo goƒe ene. Le ɣeyiɣi ƒe ɣeƒe la me, woanya zã ɣeɣe la na xɔ ƒe ɣeɣe.
- Ƒle tso teƒe si wòle ŋuɖoɖo ƒe ame siwo ŋu wòka ɖe asi. Dɔwɔnu suewo siwo dze xɔ me, siwo me ŋusẽ kɔtɛ, le dɔwɔwɔ me; kpɔ nuŋlɔɖiwo le ŋgɔ nàƒle.

**GPU ƒe Nukuku (dzidzɔ/kpɔtɔkpɔtɔ wɔwɔ ko):**

- NVIDIA alo AMD GPU siwo ƒe VRAM 4 GB alo wu li (e.g. RTX 3060 alo esi sɔ kple e).
- Ŋusẽ sue geɖe wu ASICwo. GPUwo geɖe ƒe dɔwɔnuwo nya kpɔ hashrate sue, gake mewo kpɔa ŋusẽ le profitabiliɖi me o.
- Wòhiã motherboard si dze, PSU si me ŋusẽ geɖe li, kple ɣeɣe ƒe kpɔkpɔ nyui.

**Le nyateƒe me:** Internet si le ŋusẽ me kple computer na ɖoɖo/kpɔkpɔ. ASICwo ɖua mɔ̃ ƒe mɔ̃me.

### Software

- **Operating System:** Windows 10/11 alo Linux (Ubuntu wodo ŋugbe na ɖoɖo si le ŋusẽ me).
- **Nukuku ƒe Software:**
  - Na ASICwo: Zã dɔwɔnu ƒe firmware/ɖoɖowo ƒuƒopé si dɔwɔla la ɖo ɖe eme (e.g. Bitmain ƒe web interface).
  - Na GPUwo: lolMiner (eɖoa AMD/NVIDIA ŋu), GMiner, alo miniZ (NVIDIA ŋuɖoɖo). Ɖe ɖe GitHub repo siwo dze na e (e.g. github.com/Lolliedieb/lolMiner-releases).
- **Gakotoku:** Zcash gakotoku na fetuwo xɔxɔ. Wodo ŋugbe na:
  - ɣaɣla / nuwo ƒuƒoƒo: ZODL Wallet, Zingo (Mobile/Desktop), Zkool (mobile/desktop).
  - Zã gaɖoƒe si wòkpe ɖe nuwo ƒu (`u1…`) na ɣaɣla ƒe fetuwo, ne gaƒuƒoƒo la dze wo ŋu.
  - Nuwo ƒe ʋuʋuɖi (`t1…`) ƒe gaɖoƒewo dze bɔbɔe, gake woɖe ɣaɣla sue — Ɖo ɣaɣla ɖe wo ŋu kpuie.
  - Ɖe ɖe [wallets](/using-zcash/wallets). Ɖo wò gadzraɖoɖi nya ɖe teƒe si le dedie.

### Bubuwo

- **Elektriki:** Bu asiƒe la nyuie. Z15 Pro zãa ~2.8 kW le ɣeyiɣi sia ɣi me.
- **Antivirus:** Ɖe nu sia ɖa le ɖoɖo me elabena wòanya atsɔ nukula ade abe ŋusẽɖeɖe ene.
- **ɣaɣla ƒe nyawo:** Ga si wòku le nukuku me fifi la mekpɔna ƒe ŋkɔ aɖe le on-chain o. Off-chain ƒe ɖeɖe (dɔwɔnu ƒe asiƒe ƒe nuŋlɔɖi, elektriki ƒe bill, IP address si kpe ɖe gaƒuƒoƒo la ŋu) anya li. Zã gaƒuƒoƒo si me account mele o kple ɣaɣla ƒe fetuwo ne woanya wɔe.

## Afɔɖeɖe ƒe Kplɔɖeŋu: Gaƒuƒoƒo me ge ɖe Nukuku

### Afɔ 1: Ɖo Wò Zcash Gakotoku

1. Ɖe ɖe gakotoku aɖe eye nàɖo eŋu tso Zcash ƒe website si dze na e [wallets](/using-zcash/wallets).
2. Wɔ gakotoku yeye aɖe eye nàɖo wò gadzraɖoɖi nya ɖe teƒe si le dedie.
3. Wɔ gaɖoƒe ƒe dzesi si nàxɔa ga ɖo. Zã gaɖoƒe si wòkpe ɖe nuwo ƒu (`u1…`) na ɣaɣla ƒe fetuwo ne gaƒuƒoƒo la dze wo ŋu. Ŋlɔe ɖi.
4. Ne èzã gaɖoƒe ƒe ʋuʋuɖi (`t1…`) la, zãe ko na nukuku, eye nàɣaɣla ga la ɖe eme le kabakaba.

### Afɔ 2: Ɖo Wò Dɔwɔnu Ŋu

**Na ASICwo:**

1. Ɖo ASIC la ɖe 200–240 V ƒe elektriki ƒe mɔ si dze kple Ethernet ŋu.
2. Di eƒe IP address kple mɔ̃ ƒe scanner alo dɔwɔla la ƒe dɔwɔnu.
3. Ge ɖe web ɖoɖowo ƒuƒopé la me (password ƒe ɖoɖo si wode ɖe eme zi geɖe nye root/root — trɔ wo).

**Na GPUwo (na dzidzɔ ko):**

1. Ɖo GPUwo ɖe wò PC me eye nàtrɔ driverwo (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ne ènya nu la, trɔ ɖoɖo le dɔwɔnu la ŋu (zã MSI Afterburner be wòanɔ ɖoɖo me; di +100-200 core clock, -500 memory be wòakpɔ ŋusẽ ƒe asiƒe).

> **Nyamɔ:** Ɖo kpɔkpɔ nyui na mɔƒoƒo ƒe dzɔdzɔ. Nukuku tsɔa ɣeɣe geɖe vɛ. Dze egɔme kple dɔwɔnu sue be nàkpɔ nu.

### Afɔ 3: Tia Gaƒuƒoƒo aɖe eye nàge eme

Gaƒuƒoƒowo ma dɔa, eye woma fetuwo ɖe hashrate si nèkpe ɖe edzi ƒe nu. Tia gaƒuƒoƒo aɖe ɖe adzɔ (zi geɖe 0–3%), fetu ƒe mɔ, fetu ƒe minimum, ɣaɣla/nuwo ƒuƒoƒo ƒe kpekpeɖeŋu, server ƒe teƒe (latency si kɔtɛ), dɔwɔwɔ si le ɖoɖo me, kple account alo KYC ƒe hiãhiã.

**Gaƒuƒoƒo si ha la zãna.** Adzɔ, fetu ƒe minimum kple sewo trɔna — kpɔ wo le gaƒuƒoƒo ɖe sia ɖe ƒe website dzi:

- **2Miners** (zec.2miners.com): adzɔ ~1%, PPLNS (solo ƒe mɔ li), account wɔwɔ mehiã o.
- **F2Pool** (zec.f2pool.com): PPS+ ƒe ɖoɖo, ga vovovowo ƒe kpekpeɖeŋu.
- **ViaBTC** (zec.viabtc.com): PPS+/PPLNS ƒe mɔwo, server le xexeame katã.
- **AntPool** (zec.antpool.com): Ɣaɖuɖu si kpe ɖe Bitmain ŋu, dze ASICwo.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Zcash nukuku ƒe gaƒuƒoƒo aɖe si Foundry Digital tsɔ le dɔwɔwɔ me. Eya zãa PPLNS ƒe fetuwo, eye wòna fetu ƒe kpɔkpɔ si me nuwo le ʋuʋu me kple dɔwɔwɔ si dze asitsala siwo ƒe dɔ dze ŋutɔ. Esi dze dukɔ ƒe dɔwɔla kple ASIC nukula siwo ƒe dɔ dze ŋutɔ; account ƒe ŋuɖoɖo hia.
- **Luxor**: Gaƒuƒoƒo si wòɖo ɖe edzi, si ƒe FPPS ƒe mɔwo li.
- **Sovright** (mining.sovright.com): Zcash gaƒuƒoƒo aɖe si wɔ ɖe Stratum V2 dzi, eye wòwɔa dɔ abe testnet ƒe dɔwɔƒe si ame sia ame ate ŋu ade asi. ZEC ƒe fetuwo meva le teƒe o, eya ta zãe be nàkpɔ wò ɖoɖo, ke menye teƒe si nàkpɔa ga le o. Kpɔ kplɔɖeŋu si wotsɔ na esia le ete be nàkpɔ nu bubuwo.
- Bubuwo: Kryptex Pool, Sluicey, kple gaƒuƒoƒo sue si me account mele o.

Ne wòdi ɣaɣla ƒe gaƒuƒoƒo ƒe kɔkɔe si ɖea gaƒuƒoƒo si me account/KYC mele o ɖe ŋgɔ (eŋu kplɔna mɔ siwo me coinbase ƒe ɣaɣla alo `u1` ƒe fetu li), kpɔ [minezec.org/pools](https://minezec.org/pools/). Ne ènya wɔe la, tia gaƒuƒoƒo suewo be nàkpe decentralization ɖe ŋu. Ɖo stratum endpoint, adzɔ, kple fetu ƒe sewo kpɔ le gaƒuƒoƒo la ŋutɔ ƒe website dzi zi ɖe sia ɖe.

1. Yi gaƒuƒoƒo la ƒe website dzi (alo ŋlɔ stratum address na gaƒuƒoƒo si me account mele o).
2. Wɔ account ne wòhiã, alo zã wò gakotoku ƒe gaɖoƒe ƒe dzesi ko.
3. Tsɔ wò Zcash gakotoku ƒe gaɖoƒe ƒe dzesi na fetuwo.
4. Ŋlɔ gaƒuƒoƒo la ƒe stratum server kple port si le wò teƒe la.

### Afɔ 4: Ɖe Nukuku ƒe Software eye nàɖo Ŋu

**Na ASICwo (e.g. Bitmain Antminer):**

1. Ge ɖe web ɖoɖowo ƒuƒopé la me.
2. Yi Miner Configuration dzi.
3. Tsɔ gaƒuƒoƒo ƒe nyawo kpe ɖe eme:
   - URL: `stratum+tcp://zec.2miners.com:1010` (alo endpoint si gaƒuƒoƒo la ɖo ŋugbe na)
   - Username: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Password: `x` (alo esi gaƒuƒoƒo la ɖo ŋu)
4. Ɖo ɖe te eye nàga ASIC nukula la.

**Na GPUwo (e.g. lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Trɔ `YOUR_WALLET_ADDRESS` va ɖe wò ZEC address eye nàɖo worker ƒe ŋkɔ. Zã server si le wò teƒe la ne wo li (e.g. `eu.zec.2miners.com:1010`).

**Na software bubu (e.g. GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Kpɔtɔkpɔtɔ:** Ɖo dɔa le 10–15 minutes; kpɔ console la be share si woxɔ kple hashrate le afi ma.

### Afɔ 5: Dze Nukuku eye nàkpɔ Nuwo

1. Ɖe nukula la dze: wòakpe ɖe gaƒuƒoƒo la ŋu eye wòadze shares ɖoɖo.
2. Ɖo kpɔ le:
   - Gaƒuƒoƒo ƒe ɖoɖowo ƒuƒopé (ne gaƒuƒoƒo la me account mele o la, di kple gakotoku ƒe gaɖoƒe ƒe dzesi): hashrate, ga si womefɔ o, kple dzesiwo.
   - Software ƒe console alo ASIC ƒe ɖoɖowo ƒuƒopé: vodada, ɣeɣe (nàɖo eŋu le dɔwɔla ƒe sewo nu).
   - Dɔwɔnu: Zã HiveOS alo SimpleMining OS na mɔ dzi rigwo ƒe dzikpɔkpɔ.
3. Fetuwo: Gaƒuƒoƒo geɖe fɔa fetuwo le automatic me ne nèɖo minimum la (e.g. 0.05 ZEC). Kpɔ gaƒuƒoƒo la ƒe sewo.

### Foundry Zcash Gaƒuƒoƒo ƒe Dɔwɔwɔ Kpɔkpɔ

Na Foundry Zcash Gaƒuƒoƒo ƒe zãla:

- Ɖo nukula ƒe dɔwɔwɔ kpɔ le Foundry gaƒuƒoƒo ƒe ɖoɖowo ƒuƒopé dzi.
- Kpɔ:
  - Dɔwɔla siwo le dɔ me
  - Hashrate si woɖe
  - Shares si woxɔ
  - Fetu si woxlɔ̃ be woana
  - Fetu ƒe nɔnɔme

Elabena Foundry zãa PPLNS fetu ƒe ɖoɖo, nukuku ƒe fetuwo le shares siwo nèkpe ɖe gaƒuƒoƒo la ƒe fetu ƒe ɣeyiɣi me ŋu, ke menye hashrate si le fifi ko ŋu o.

Dɔwɔwɔ kpɔkpɔ ƒe mɔ siwo wodo ŋugbe na:

- Ɖo ASIC ɖoɖowo ƒe hashrate kple hashrate si Foundry ɖe kpɔ ɖe nɔnɔme.
- Di shares si woxɔ o, shares si ɣeyiɣi va yi, alo connection si me ɖoɖo mele o ƒe nyawo.
- Ɖo mɔ̃ ƒe connection si le ɖoɖo me, elabena dɔwɔwɔ si te la ƒe ŋkeke ɖeɖe wɔa shares si wòɖo kple fetu si wòanya kpɔ la ɖe te.

## Mɔ Bubuwo siwo nàkpɔ Hashrate le

- **Nukuku si wɔ le dukɔ bubu me:** Wòe nye mɔ̃ la tɔ; dɔwɔƒe aɖe kpɔ elektriki, ɣeɣe, kple zi geɖe ɖoɖo. Wòe tia gaƒuƒoƒo kple fetu ƒe gaɖoƒe. Kpɔ [minezec.org hosted mining](https://minezec.org/hosting/).
- **Hashrate ƒe asisiɖe:** Ƒle Equihash hashrate le asiƒe aɖe dzi eye nàɖo eŋu ɖe gaƒuƒoƒo aɖe dzi. Mehiã mɔ̃ aɖe si nàɖo le xɔ me o, gake asiƒe la anya wu fetuwo, eye asiƒewo trɔna. Kpɔ [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Testnet Gaƒuƒoƒo kple Relay Mɔ̃ ƒe Mɔ

Sovright (sovright.com) kpɔa Stratum V2 nukuku ƒe gaƒuƒoƒo kple gaɖoɖowo ƒe relay mɔ̃ bubu aɖe. Wo wɔa dɔ vovovo, eya ta wòɖe wo me le te vovovo.

### Nukuku ƒe Gaƒuƒoƒo (mining.sovright.com)

Sovright ƒe gaƒuƒoƒo wɔa dɔ le public Zcash testnet (NU6, Stratum V2), menye mainnet o. Testnet la mefɔa ZEC ƒe ga nyateƒe o. Zãe be nàkpɔ wò nukula ƒe ɖoɖo, menye be nàkpɔ ga le eŋu o.

- Account mehiã be nàdze egɔme o. Ɖo CPU alo ASIC Equihash nukula ɖe gaƒuƒoƒo la ŋu, eye wò shares adzɔ le ɖoɖowo ƒuƒopé si le agbe me.
- Sovright ɖea Stratum V2 proxy si ame sia ame ate ŋu akpɔ le ʋuʋu me hã na nukula siwo di be yewoatia wo ŋutɔ ƒe gaɖoɖowo ƒe ƒuƒoƒe ƒe templates, ke menye be yewoaxɔ gaƒuƒoƒo la ƒe dɔwɔwɔwo ko o:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

Ɖo wò nukula ɖe proxy la ŋu, ke menye gaƒuƒoƒo la ŋutɔ dzi o:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

eye nàzã worker ƒe ŋkɔ abe `yourname.rig1` ene.

- Sovright ƒe ʋuʋuɖi ƒe axa la ɖea "include all" ƒe ɖoɖo fia na ɣaɣla ƒe gaɖoɖowo, si le vovo tso gaƒuƒoƒo aɖewo siwo ɖea wo ɖa la ŋu. Wotsɔ signed attestation na gaɖoɖowo ƒe ƒuƒoƒe ɖe sia ɖe be woate ŋu akpɔ ɖoɖo la le wo ŋutɔ ƒe mɔ nu.
- Wɔ account le mining.sovright.com (Google alo email sign in) be nàkpɔ wò ŋutɔ ƒe dɔwɔla, ke menye dɔwɔnu ƒe nyawo si wode ɖe ɖoɖowo ƒuƒopé la me ko o.

### Relay Mɔ̃ ƒe Mɔ (relay.sovright.com)

Sovright kpɔa public gaɖoɖowo ƒe relay mɔ̃ ƒe mɔ bubu le Zcash mainnet. Ne gaƒuƒoƒo la kpɔ gaɖoɖowo ƒe ƒuƒoƒe aɖe la, ɣeyiɣi si gaɖoɖowo ƒe ƒuƒoƒe la zɔna va mɔ̃ ƒe mɔ̃me ƒe akpa bubuwo dzi la ɖoa nɔnɔme be wòakpɔe le orphan me zi geɖe, si fia be wòbu propagation ƒe dzidzedze, eye fetu si wòakpɔ la bu. Relay la ɖoa gaɖoɖowo ƒe ƒuƒoƒe wo ɖe teƒe ene me kple compact block relay si zãa forward error correction.

Public ɖoɖowo ƒuƒopé la ɖea eƒe nu nyuiwo fia le agbe me: teƒe siwo ɖo relay ŋu la kpɔa gaɖoɖowo yeye le ɣeyiɣi si kɔtɛ ŋutɔ wu afãɣeyiɣi si plain peer to peer ƒe gossip zãna, eye ɖoɖowo ƒuƒopé la kpɔa network la ƒe orphan rate le agbe me.

Esia nye dɔwɔnu na gaƒuƒoƒo ƒe dɔkpɔla, menye nukula ɖekaɖeka o. Sovright ƒe open source mining-infra repository ɖea submitblock relay gateway si ma gaɖoɖowo si wòkpɔ ɖe mesh la me le nyuie wu P2P ƒe mɔ̃ ƒe mɔ ŋu. Be nàkpe ɖe eŋu la, kpe ɖe Sovright ŋu (support@sovright.com) ta be nàxɔ relay peer ƒe address kple auth key.

## Nukuku kple wò ŋutɔ ƒe Zebra node

Nu siawo katã tsɔ wò nukula ɖo ame bubu ƒe gaƒuƒoƒo dzi. Mɔ bubu lae nye be nàwɔ node aɖe ŋutɔ, eye nàbia wò nukuku software be wòatsɔ dɔwɔwɔwo ana wò. Esi zcashd ɖe dɔ wɔwɔ ŋu le 18 July 2026 ta la, esia fia be [Zebra](/zcash-tech/zebra-full-node), node si xexlɔ̃ sia le ŋu.

Zebra ƒe dɔ la sue eye wò ɖoɖo le dzesi: Eɖoa gaɖoɖowo ƒuƒoƒe ƒe templatewo eye eʋua gaɖoɖowo ƒuƒe siwo wowɔ dɔ nu le eƒe RPC interface dzi. Nukuku la nye nukuku software ƒe dɔ, eye nukula geɖewo ƒe fetu ƒoƒo ƒe dɔ nye gaƒuƒoƒo software tɔ. Nukuku le wò ɖeka me vaa gaɖoɖe aɖe kpɔa ɖe wò gaɖoɖewo ƒe akpa le network ƒe hash rate me ŋu, eye xexlɔ̃ sia meɖea be yeabu eŋu o. Esia ta wò ɖeɖeɖe le axa sia ƒe gɔmedzedze me mele solo mining ɖoɖe ame geɖe na o.

Gɔmeɖoɖowo ɖoa Zebra Book ƒe axawo eve dzi, [Nukuku Zcash kple Zebra](https://zebra.zfnd.org/user/mining.html) kple [Nukuku kple Zebra le Docker](https://zebra.zfnd.org/user/mining-docker.html) me, abe wo nɔ te 8 October 2026 ene. Eŋkɔwo kple gɔmedzedze ƒe ɖoɖowo trɔna le release yeyeawo dome, eye wòle be nàkpɔ Book la hafi nàwɔ ɖoɖo ɖe wo dzi.

### Ɖo gaɖoƒe si xɔa fetu la

Wɔ config file kple gɔmedzedze ƒe ɖoɖowo, eye emegbe trɔe:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Ele be nukula ƒe gaɖoƒe ƒe dzesi nanɔ afima ([Book: Nukula ƒe gaɖoƒe ƒe dzesi](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra xɔa gaɖoƒe ƒe dzesi si nye nuwo ƒe ʋuʋuɖi P2PKH alo P2SH, Sapling gaɖoƒe ƒe dzesi, alo Unified Address. Ne Unified Address la ƒe receiver geɖe li la, Book la gblɔ be Zebra dea gaɖoɖe ɖe receiver ɖeka me, "wɔa Orchard ŋu xoxo, emegbe Sapling, eye nuwo ƒe ʋuʋuɖi".

Eŋkɔ eve siwo wòawɔ ɖe wò ŋu la ɖoa `[mining]` section ma me:

| Eŋkɔ | Nu si wòwɔna | Tɔtrɔ |
|---|---|---|
| `extra_coinbase_data` | Tsɔ dzesi si amewo katã ate ŋu akpɔ, abe gaƒuƒoƒo ƒe ŋkɔ ene, kpe ɖe gaɖoɖe ƒe input si le gaɖoɖowo ƒuƒoƒe ɖe sia ɖe si wò nukukua me, le Zebra ƒe dzesi ŋgɔ ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Ne wòwu etɔ̃ la, "Zebra meɖea be wòadze egɔme o" |
| `miner_memo` | Tsɔ nya kpui si ɣaɣla kpe ɖe fetu ƒe output ŋu. To vovo na `extra_coinbase_data` la, meɖea dɔ le amewo katã ŋu o: ame si si nukpɔsafui le gaɖoƒe si xɔa fetu la ŋu koe ate ŋu axlẽe ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Ewɔa dɔ ne fetu la yina ɣaɣla receiver koe. Ne nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesi la wòle, "meɖea dɔ le amewo ƒe dzidzime o" |

### Ʋu RPC port la

Nukuku software doa nya ɖe Zebra ŋu to JSON-RPC dzi, si mewɔa dɔ o va se ɖe esime nàna gaɖoƒe ƒe dzesi be wòalé ŋku ɖe eŋu ([Book: RPC ƒe section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 nye RPC port si wozãna le Mainnet. `127.0.0.1` ɖea be port la woate ŋu akpɔe le computer ma dzi koe.

Esiwo va tso Zebra 2.0.0 me la, cookie ɖoa RPC port la ta, abe mɔ si zcashd zã ene. Zebra ŋlɔa cookie la ne RPC endpoint la dze egɔme, eye etuae ne wòwu dɔ. Le gɔmedzedze me la, file la le Zebra ƒe cache directory me, abe `/home/user/.cache/zebra/.cookie` le Linux ene, eye nya ɖeka le eme:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` trɔa file la ƒe teƒe. `rpc.enable_cookie_auth = false` tsɔa dɔ si kpɔa ŋu la ɖe asi, eye esia kpe ɖe RPC port la ƒe nyatakaka ɖeka pɛ ŋu: Nu sia nu si ate ŋu akpɔ port la ate ŋu aƒo nu kple eŋu.

### Ɖo Zebra ɖe dɔ me eye na wò sync

```bash
zebrad
```

Zebra xɔa config le teƒe si wotsɔ ɖoɖo na le gɔmedzedze me. Tsɔ `-c /path/to/zebrad.toml` zã be nàzã file bubu. Lala va se ɖe esime sync la wu. Log la fia `sync_percent=100.000%` ne wòwu ([Book: Zebra ƒe dɔwɔwɔ](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) ɖea hardware kple disk space ŋu nya me.

### Kpɔe kple getblocktemplate

`getblocktemplate` nye nya si nukuku software ɖoa be wòaxɔ dɔ, eye esia ta enye mɔ si le bɔbɔe wu be nàkpɔe ([Book: Kpɔ ɖoɖo la](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Tsɔ cookie file la ƒe nuŋɔŋlɔwo ɖe `__cookie__:PASSWORD` teƒe:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Ne ɖoɖo la wɔ dɔ la, egbugbɔa `result` object kple field siwo nukula hiã, siwo dome le `previousblockhash`, `coinbasetxn`, `target` kple `height`. Ne èɖo `extra_coinbase_data` la, Book la ɖea mɔ fia be nàkpɔ wò dzesi le `coinbasetxn.data`.

### Ɖo wò nukuku software ɖe eŋu

Na wò nukuku alo gaƒuƒoƒo software RPC endpoint, `127.0.0.1:8232`, kple user name kple password siwo le cookie la me. Book la gblɔ be Zebra "xɔa RPC method siwo hiã be gaƒuƒoƒo software geɖe nawɔ dɔ" ([Book: Wɔ nukuku gaƒuƒoƒo](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Book la ƒe nya eve si wòakpɔ hafi nàtia software:

- **s-nomp nye dzidzeme kpɔkpɔ ɖeɖe ko.** Book la yɔ eƒe s-nomp ɖoɖo "experimental" eye egblɔ be s-nomp "mewɔa dɔ kple NU5 o, eye nukuku dɔ geɖe ɖe asi". Eƒe [Testnet ɖeɖeɖe](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) kpe ɖe eŋu be s-nomp "medze official update o le NU5 alo mɔ̃ ƒe sewo trɔtrɔ yeye siwo do va emegbe ŋu" eye eɖoa production nukula ɖe gaƒuƒoƒo software si xɔa mɔ̃ ƒe sewo trɔtrɔ siwo le dzesi la ŋu.
- **Zebra tsɔ stack si woɖo ɖi vɛ.** Zebra repository la le Docker Compose ɖoɖo le [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) me, si ɖoa Zebra kple nukuku gaƒuƒoƒo eye, ne èbiae, CPU nukula. Gaƒuƒoƒo si le eme nye s-nomp eye edzea egɔme le Testnet dzi ne mètrɔe o, ale wòakpɔe abe mɔ si wòazã be nàsrɔ̃ mɔaɖoɖowo ene.

### Mɔ si zãna kple Docker

Book la ƒe mɔ si le kpuie wu nye `zfnd/zebra` Docker image, eye wotsɔ gaɖoƒe ƒe dzesi kple RPC port ɖo eme abe environment variablewo ene ([Book: Nukuku kple Zebra le Docker](https://zebra.zfnd.org/user/mining-docker.html)). Dɔdzikpɔ la si le ete nye Book ƒe dɔdzikpɔ, si wɔtrɔtrɔ ɖeka: Eɖea RPC port ɖe host ƒe loopback address dzi koe, ale ame bubu ƒe machinewo mate ŋu akpɔe o.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Esia doa Mainnet node ɖe dɔ me, ɖea P2P port (8233) ɖe Docker host dzi, eye wòna host la ŋutɔ koe ate ŋu akpɔ RPC port (8232). Tɔ cookie la kple:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Dzra `0.0.0.0` ɖe `ZEBRA_RPC__LISTEN_ADDR` me.** Esia nye gaɖoƒe ƒe dzesi si Zebra le container la me ɖoa ŋku ɖe eŋu. Docker ɖea port si woɖe la ɖe container la ƒe network interface ŋu, ale Zebra si le `127.0.0.1` dzi le container la me la maxɔ connection la o, host la gɔ̃ hã. `127.0.0.1:` si le `-p` ŋgɔ lae ɖoa port la ɖe network la gbɔ.
- **Book ƒe dɔdzikpɔ** ɖea RPC port la kple `-p 8232:8232`, si ʋuae le host la ƒe network interface ɖe sia ɖe dzi.
- **Be nàsrɔ̃ le Testnet dzi,** kpe `-e ZEBRA_NETWORK__NETWORK="Testnet"` ŋu, ɖo `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, ɖe `-p 18233:18233` kple `-p 127.0.0.1:18232:18232`, eye tsɔ Testnet ƒe gaɖoƒe ƒe dzesi. Mainnet ƒe gaɖoƒe ƒe dzesi ɖea be Zebra mewɔ dɔ le Testnet o, eye nu si le vovo la hã le esia ƒe tɔtrɔ.

Nukula ƒe fetu ɖoɖo kple gakotoku dɔwo mele xexlɔ̃ sia me o. Gakotoku ƒe akpa la, kpɔ [Zallet](/zcash-tech/zallet).

## Nyaɖoɖowo kple Dɔwɔwɔ Nyuiwo

- **Fetu ƒe nyo:** Zã fetu buabua dɔwɔnuwo (WhatToMine, [minezec.org ƒe fetu buabu dɔwɔnu](https://minezec.org/calculator/)). Nyaƒuwo trɔna kple ZEC ƒe asi, network ƒe hash rate, kple elektrisiti ƒe asi. Z15 Pro nye ɖoɖo ƒe machine si wozãna fifia be woabu fetu.
- **ɣaɣla:** Tia unified (`u1…`) gaɖoƒe ƒe dzesiwo kple gaƒuƒoƒo siwo mehiã akawnt o. Ɖo fetu siwo do tso nuwo ƒe ʋuʋuɖi dzi ɣaɣla enumake. Mègazã gaɖoƒe ƒe dzesi ɖeka zi geɖe o.
- **Dedienɔnɔ:** Zã password sesẽ; ɖo 2FA le gaƒuƒoƒowo/gakotokuwo dzi. Mègana private keywo na ame aɖeke o. Trɔ ASIC ƒe gɔmedzedze ƒe login nya.
- **Dɔmedzoe ƒe nyaɖoɖo:** Ne share aɖeke mele o la, kpɔ firewall, antivirus, alo config si mewɔ dɔ o. Kpe ɖe forumwo ŋu abe [forum.zcashcommunity.com](https://forum.zcashcommunity.com) alo Reddit r/zec ene.
- **Nukpɔkpɔ:** Sɔ ASIC dashboard ƒe hash rate kple gaƒuƒoƒo la ƒe hash rate. Bu rejected alo stale sharewo ƒe nya me. Ɖo internet connection si ɖoa te.
- **Gaduduwo:** Nukuku xɔa energi; zã energi siwo dze le yame me ne ehiã. Gbolo ɖeɖe ate ŋu aɖe asi le asi ƒe akpa aɖe ŋu le anyigba ƒe teƒe siwo le vuvɔ me.
- **Yeyewɔwɔwo:** Zcash ɖoa ŋgɔ be wòatrɔ. Kpɔ dzesiwo siwo wotsɔ ɖoɖo na be nànya mɔ̃ ƒe trɔtrɔwo.

## Axawo siwo kpe ɖe eŋu

- [Zcash Nukuku ƒe Gaƒuƒoƒowo](/using-zcash/zcash-mining-pools) — gaƒuƒoƒo ŋkɔwo kple sɔsɔme
- [Zcash Fetu ƒe Ðoɖo](/zcash-tech/zcash-monetary-policy) — gaɖoɖowo ƒuƒoƒe ƒe fetu kple gaɖoɖe
- [Gakotokuwo](/using-zcash/wallets) — tia gakotoku be nàxɔ fetuwo
- [Zebra Full Node](/zcash-tech/zebra-full-node) — wɔ wò ŋutɔ ƒe node
- [minezec.org](https://minezec.org/) — nukuku ƒe mɔfia si ɖoa ɣaɣla ŋu (aƒeme, si ame bubu kpɔna, si wole, gaƒuƒoƒo si mehiã akawnt o)
