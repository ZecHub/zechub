<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Nukuku Ƒe Mɔfiagbalẽ: Tsɔ Wò Ŋutɔ Ƒe Dɔwɔnuwo Kpɔ Nukuku Ƒe Gaƒuƒoƒo

Tsɔ wò Equihash ASIC (alo GPU si wò zãna le wò dzidzɔ ta) kɔ ɖe gaƒuƒoƒo aɖe ŋu, zã dɔ la kple nukula bubuwo, eye nàxɔ ZEC fetuwo ɖesiaɖe le ɣeyiɣi didi me hafi wò nàlɔ gaɖoɖowo ƒuƒoƒe ɖeka.

> **Nuxlɔ̃la bubuwo**  
> Ne èdi nuxlɔ̃la bubu si dea ŋku ɣaɣla ŋu, eye wò ɖea nukuku le aƒeme ŋu (kplɔ 240 V ŋusẽ kple dzome ƒe zãzã), gaƒuƒoƒowo si me account alo KYC mele o, ɣaɣla fetuwo, nukuku si wòle asi me, kple hashrate ƒe kɔkɔeŋu, kpɔ [minezec.org](https://minezec.org/). Dukɔa ƒe dɔwɔnu si me le.

## TL;DR

* Zcash zã [Equihash](/zcash-tech/equihash) dɔwɔwɔ ƒe ɖaseɖigbalɛ. ASICs wɔ ŋusẽ ɖe gaɖoɖonu la dzi, eye ta la, GPUwo dze ame siwo wɔa nu le dzidzɔ ta kple nyatiŋuŋlɔwo ko.
* Ame ɖeka ƒe nukuku meɖea gaɖoɖowo ƒuƒoƒe o zi geɖe le dɔwɔnu suewo me. Gaƒuƒoƒo la ƒoa hashrate ƒu, eye wòna wò ƒe akpa le gaɖoɖowo ƒuƒoƒe ɖesiaɖe si wògbugbɔ kpɔ me.
* Nu etɔ̃ hia wò: Zcash gakotoku ƒe gaɖoƒe ƒe dzesi be nàxɔ fetuwo, nukuku dɔwɔnuwo, kple nukuku ƒe software (alo dashboard si wòɖo ɖe ASIC la me).
* Ne gaƒuƒoƒo la de mɔ na wo la, dzraɖo gaɖoƒe ƒe dzesi si wòtsɔ ana wo (`u1…`) eye nàxɔ ɣaɣla fetuwo. Gaɖoƒe ƒe dzesi si wòɖe nuwo ŋu la, ɣaɣla wo enumake.
* Gaƒuƒoƒowo to adzɔ (zi geɖe 0–3%), fetu ƒe mɔ (PPLNS, PPS+, TIDES, kple bubuwo), fetu ƒe fexexe, ɣaɣla kpekpeɖeŋu, kple server ƒe nɔƒe me.
* Ŋlɔ nàkpɔ nyoɖoɖo hafi: elektrisiti ƒe asixɔxɔ, dɔwɔnu ƒe asixɔxɔ, kple ZEC ƒe asixɔxɔ la ɖoɖo be nukuku ƒe nyoɖoɖo anɔ alo menɔ o.
* Mɔ si me nunya geɖe le: wɔ wò ŋutɔ ƒe Zebra node eye nàku nukuku ɖe eƒe `getblocktemplate` RPC ŋu.

## Nya veviwo ƒe gɔmeɖeɖe

Nukukue wɔa be Zcash gaɖoɖowo ƒuƒoƒe yeye nawɔ. Nukulaewo doa kpe ɖe wo ɖokui ŋu be yewoana Equihash ɖoɖoŋuŋɔŋlɔ aɖe; Ame si kpɔ gɔmeɖeɖe si nyo ŋutɔ gbã la tsɔa gaɖoɖowo ƒuƒoƒe si kplɔe ɖo la kpe, eye wòxɔ gaɖoɖowo ƒuƒoƒe ƒe fetu. Hashrate si nèna la sɔ gbɔ la, eya ta wòakpɔ nudzɔdzɔ geɖe; gake le gaɖoɖonu si le fifia me la, aƒeme dɔwɔnu ɖeka meakpɔ nudzɔdzɔ o.

Nukuku ƒe gaƒuƒoƒo ɖoa nya sia ɖo. Gaƒuƒoƒo la na nukula ɖesiaɖe dɔ sue si woyɔna be shares. Share ɖesiaɖe si woxɔe la ɖea fia be nèna hashrate. Ne ame aɖe le gaƒuƒoƒo la me kpɔ gaɖoɖowo ƒuƒoƒe la, woma fetu la ɖe shares ƒe ɖoɖo nu, eye wò xɔa fetu le egbɔ gbe si wò ƒe balance ɖo gaƒuƒoƒo la ƒe fexexe dzi.

Dɔwɔwɔ la wɔa akpa atɔ̃, si míakpɔ ɖe wo nu le afɔe ɖe afɔe:

1. Gaɖoƒe ƒe dzesi si wòaxɔ fetuwo ɖe.
2. Dɔwɔnuwo: le nyateƒe me, Equihash ASIC (GPUwo ɖe ame siwo wɔa nu le dzidzɔ ta alo nyatiŋuŋlɔ ko).
3. Gaƒuƒoƒo (account alo account mele o la ate ŋu anɔ).
4. Nukuku ƒe software si ku ɖe gaƒuƒoƒo la ƒe stratum server ŋu, si me `YOUR_ADDRESS.WORKER_NAME` nye user ƒe ŋkɔ.
5. Nukpɔkpɔ: shares si woxɔ, hashrate, tempretɛ, kple fetu si mewoxɔ haɖe o.

## Ŋgɔdonya

Zcash (ZEC) nye ga si ƒe ɣaɣla le ŋgɔ, eye wò zã Equihash nukuku ƒe algorithm la. Nukuku Zcash nye ŋusẽ ƒe zãzã be woana matematik ƒe dɔ sesẽwo, woada gaɖoɖowo ƒe nya me nyuie, eye woakpɔ gaɖoɖonu la ta, eye woxɔa ZEC fetuwo le eŋu. Le gaɖoɖonu la ƒe dɔ sesẽ ta la, nukuku si ame ɖeka wɔna mele mɔ nyo o na ame geɖe. Nukuku ƒe gaƒuƒoƒo me geɖe la nye mɔ nyo be nàxɔ fetu ɖesiaɖe, elabena èƒoa wò hash power kple bubuwo tɔ ƒu.

Nya sia ƒe mɔfiagbalẽ la dea ŋku nukuku Zcash kple wò ŋutɔ ƒe dɔwɔnuwo ŋu. ASICs le ŋusẽ kple dɔwɔwɔ me sɔ gbɔ wu GPUwo. Tsɔ dɔwɔnu aɖe abe [WhatToMine](https://whattomine.com/) alo [minezec.org calculator](https://minezec.org/calculator/) ene kpɔ nyoɖoɖo, elabena elektrisiti ƒe asixɔxɔ, dɔwɔnu ƒe asixɔxɔ, kple ZEC ƒe asixɔxɔ katã trɔa nu si wòkpɔ la. Nukuku ate ŋu menye nyoɖoɖo na ame sia ame o; di nyateƒe tso dukɔa ƒe sewo kple ŋusẽ ƒe asixɔxɔwo ŋu.

### Gaɖoɖowo ƒuƒoƒe ƒe ɣeyiɣi kple fetuwo

NU7 ɖo ZIP 218 dzi, eye wòna gaɖoɖowo ƒuƒoƒe ƒe ɣeyiɣi si wole mɔ kpɔm la tso sekonde 75 va sekonde 25 (gaɖoɖowo ƒuƒoƒe 3,456 le ŋkeke ɖeka me), eye wòɖo gaɖoɖowo ƒuƒoƒe ƒe subsidy ɖe 0.52083333 ZEC dzi. Subsidy la ƒe 80% yi nukula si ZEC (~0.4167 Zcash Community Grants), 12% yi ga ƒuƒoƒe si coinholderwo ɖoa eŋu, eye 8% yi NU7. Ga si woyea gbe ɖesiaɖe la le abe tsã ene le kekeŋu, elabena gaɖoɖowo ƒuƒoƒeawo va zi etɔ̃ wu. Fetu ƒe afãmama ƒe ɣeyiɣi nye gaɖoɖowo ƒuƒoƒe 5,040,000. Kpɔ [Zcash Fetu ƒe ɖoɖo](/zcash-tech/zcash-monetary-policy) be nàkpɔ ɣeyiɣi blibo la.

Nye nukulae la, esia fia be gaɖoɖowo ƒuƒoƒe kple shares va zi geɖe, eye woƒe fetuwo susu sue. Fetu si wòakpɔ le ŋkeke ɖesiaɖe me la, le wò hashrate kple gaɖoɖonu blibo la ƒe hashrate ƒe sɔsɔ me.

## Hiahiãwo

### Dɔwɔnuwo

**ASIC Nukuku (woɖo ete):**

- Equihash-compatible ASICs abe Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) alo Z15-series siwo wòdɔ wɔ tsã ene.
- Equihash ASICs siwo le ŋgɔ, eye woƒe gɔmeɖoɖo blibo le, zi geɖe hia 200–240 V ƒe mɔ̃ si woɖo ɖe wo ko (abe dzome ƒe outlet ene). Dzra ɖo be wòakpɔ ŋusẽ ƒe dɔwɔwɔ ɖe edzi kplikplikpli, eye elektrisiti ƒe dɔwɔwɔ anɔ nyuie.
- Dɔwɔnu siawo lɔ̃a gbe (~75 dB), eye wodoa dzome geɖe. Nɔƒe si woɖo ɖe wo ko ƒe abe garage, workshop, alo anyigba dzi ene nyo na wo. Le ɣleti dzomewo me la, dzome la ate ŋu azã na aƒeme ƒe dzomeɖeɖe.
- Ƒle le nɔƒe siwo wòka ɖe wo ŋu. Dɔwɔnu sue, siwo zãa ŋusẽ sue le aƒeme la le dɔwɔwɔ me; kpɔ woƒe nɔnɔme nyuie hafi nàƒle.

**GPU Nukuku (dzidzɔ / nyatiŋuŋlɔ ko):**

- NVIDIA alo AMD GPU siwo xɔ 4 GB VRAM hafi (abe RTX 3060 alo esi sɔ kple e ene).
- Wò dɔwɔwɔ sɔŋ wu ASICs tɔ. GPU rig siwo sɔ kple wo geɖe ate ŋu akpɔ hashrate sue, gake wo mele ŋusẽ kpɔm o le nyoɖoɖo me.
- Motherboard si sɔ, PSU si sɔ, kple dzomeɖeɖe nyui hia.

**Nɔnɔme gãwo:** Internet si le ɖoɖo me ɖe edzi kple computer si wòazã atsɔ aɖo dɔwɔnuwo ɖe ɖoɖo me, eye wòakpɔ wo. ASICs wɔ ŋusẽ ɖe gaɖoɖonu la dzi.

### Software

- **Operating System:** Windows 10/11 alo Linux (Ubuntu nyo wu be nɔnɔme la anɔ ɖoɖo me).
- **Nukuku ƒe Software:**
  - Na ASICs: Zã software/dashboard si dɔwɔnu ƒe wɔla ɖo ɖe eŋu (abe Bitmain ƒe web interface ene).
  - Na GPUwo: lolMiner (eɖoa AMD/NVIDIA ƒe dɔwɔwɔ), GMiner, alo miniZ (NVIDIA dzi wɔe). Ɖe software la tso GitHub repos siwo woka ɖe wo ŋu (abe github.com/Lolliedieb/lolMiner-releases ene).
- **Gakotoku:** Zcash gakotoku si wòaxɔ fetuwo ɖe. Wodoa ete:
  - ɣaɣla / gaɖoƒe ƒe dzesi si wòzãna: ZODL Wallet, Zingo (Mobile/Desktop), Zkool (mobile/desktop).
  - Ne gaƒuƒoƒo la de mɔ na wo la, zã gaɖoƒe ƒe dzesi ɖeka (`u1…`) be nàxɔ ɣaɣla fetuwo.
  - Gaɖoƒe ƒe dzesi si ɖe nuwo ŋu (`t1…`) bɔbɔ wu, gake wòɣaɣla sue — ɣaɣla wo enumake.
  - Ɖe wo tso [wallets](/using-zcash/wallets). Dzra wò gadzraɖoɖi nya ɖo le nɔƒe si le dedie.

### Bubuwo

- **Elektrisiti:** Bu asixɔxɔwo nyuie. Z15 Pro zãa ~2.8 kW ɖe edzi kplikplikpli.
- **Antivirus:** Ɖe asi le eŋu le dɔwɔwɔ ƒe ɣeyiɣi me, elabena ate ŋu aɖo nukulaewo abe fɔ̃ɖi ene.
- **Ɣaɣla ŋuti nya:** Ga si wòwɔ le nukuku me la, ƒe nuƒoƒo ƒe ɖoɖo mele eŋu ɖe ɖoɖonu dzi o. Nya siwo mewɔ ɖe gaɖoɖonu dzi o (dɔwɔnu ƒe ƒletɔ ƒe nuŋɔŋlɔ, elektrisiti ƒe bill, IP address si nètsɔ yi gaƒuƒoƒo la) ate ŋu anɔ. Zã gaƒuƒoƒo si me account mele o, eye ne mɔ le eme la, xɔ ɣaɣla fetuwo.

## Mɔfiagbalẽ si ɖe mɔ si wòatsɔ ade nukuku ƒe gaƒuƒoƒo me ŋu

### Afɔ 1: Ɖo Wò Zcash Gakotoku ɖe ɖoɖo me

1. Ɖe gakotoku aɖe eye nàɖo eŋu tso Zcash ƒe website [wallets](/using-zcash/wallets).
2. Wɔ gakotoku yeye eye nàdzra wò gadzraɖoɖi nya ɖo le nɔƒe si le dedie.
3. Wɔ gaɖoƒe ƒe dzesi si wòaxɔ ga ɖe. Ne gaƒuƒoƒo la de mɔ na wo la, zã gaɖoƒe ƒe dzesi ɖeka (`u1…`) be nàxɔ ɣaɣla fetuwo. Ŋlɔe ɖi.
4. Ne èzã gaɖoƒe ƒe dzesi si ɖe nuwo ŋu (`t1…`) la, zãe ɖe nukuku ko ta eye ɣaɣla ga la enumake.

### Afɔ 2: Dzra Wò Dɔwɔnuwo ɖo

**Na ASICs:**

1. Ɖo ASIC la ɖe 200–240 V ƒe ŋusẽ mɔ si sɔ kple Ethernet ŋu.
2. Di eƒe IP address kple network scanner alo dɔwɔnu ƒe wɔla ƒe dɔwɔnu.
3. Ge ɖe web dashboard la me (password si wozãna zi gbãtɔ la zi geɖe nye root/root — trɔ wo).

**Na GPUwo (dzidzɔ ko):**

1. Ɖo GPUwo ɖe wò PC me eye nàɖo driverwo yeye (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ne ènya dɔwɔwɔ la, trɔ wò zãzã ƒe ɖoɖo be nàkpɔ dɔwɔwɔ ƒe ɖoɖo me (zã MSI Afterburner; ɖo +100-200 core clock, -500 memory be nàkpɔ ŋusẽ ƒe zãzã nyuie).

> **Dzodzo:** Ɖo nyuie be ya ate ŋu aƒo. Nukuku doa dzome geɖe. Dze egɔme kple sue be nàkpɔe.

### Afɔ 3: Tia eye Nàde Nukuku Ƒe Gaƒuƒoƒo Me

Nukuku ƒe gaƒuƒoƒowo ma dɔwo, eye woma fetuwo le hashrate si nèna la nu. Tia gaƒuƒoƒo ɖe adzɔ (zi geɖe 0–3%), fetu ƒe mɔ, fetu ƒe fexexe, ɣaɣla/gaɖoƒe ƒe dzesi si wòzãna ƒe kpekpeɖeŋu, server ƒe nɔƒe (latency si le ɖiɖi me), dɔwɔwɔ ƒe ɖoɖo me, kple be account alo KYC hiaa loo.

**Gaƒuƒoƒo si dzɔdzɔme la zãna.** Adzɔ, fetu ƒe fexexe, kple sewo trɔna — kpɔ wo ɖe gaƒuƒoƒo ɖesiaɖe ƒe website dzi:

- **2Miners** (zec.2miners.com): ~1% adzɔ, PPLNS (ame ɖeka ƒe mɔ hã li), account mehia o.
- **F2Pool** (zec.f2pool.com): PPS+ ƒe nɔnɔme, gaɖoƒewo bubuwo hã.
- **ViaBTC** (zec.viabtc.com): PPS+/PPLNS ƒe mɔwo, serverwo le xexeme blibo.
- **AntPool** (zec.antpool.com): Bitmain ƒe kpekpeɖeŋu, eye wò sɔ na ASICs.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Zcash nukuku ƒe gaƒuƒoƒo si le ŋusẽ ŋgɔ, si Foundry Digital wɔ. Wò zã PPLNS fetuwo, eye wòna fetu ƒe ɖoɖoɖeɖe si me nu ɣaɣla mele o kple kpekpeɖeŋu si sɔ na enterprise. Eɖo ŋku ɖe institutionwo kple ASIC nukula siwo le dɔ wɔm le gɔmeɖoɖo gã me; account ƒe ɖoɖoɖeɖe hia.
- **Luxor**: Gaƒuƒoƒo si wòwɔ nu zi didi, eye FPPS ƒe mɔwo le eŋu.
- **Sovright** (mining.sovright.com): Zcash gaƒuƒoƒo si wòɖo ɖe Stratum V2 dzi, eye wòwɔe abe dukɔa tɔ testnet ene. ZEC fetu le eme haɖe o, eya ta zãe atsɔ akpɔ wò dɔwɔwɔ la, ke menye nu si nàxɔ ga tsoe o. Kpɔ akpa si ɖo eta la be nàkpɔ numeɖeɖe.
- Bubuwo: Kryptex Pool, Sluicey, kple gaƒuƒoƒo sue si me account mele o.

Ne èdi ɣaɣla ŋu nudzraɖoƒe si ɖea gaƒuƒoƒowo si me account alo KYC mele o la ŋgɔ (kplɔ mɔ siwo xɔna ɣaɣla coinbase alo `u1` fetuwo hã), kpɔ [minezec.org/pools](https://minezec.org/pools/). Ne mɔ le eme la, tia gaƒuƒoƒo suewo be nàkpe ɖe ha nuɖo agni ŋu. Kpɔ stratum endpoints, adzɔ, kple fetu ƒe se siwo le fifia le gaƒuƒoƒo la ŋutɔ ƒe website dzi.

1. Yi gaƒuƒoƒo la ƒe website dzi (alo ŋlɔ stratum address ɖi na gaƒuƒoƒo si me account mele o).
2. Wɔ account ne èhiã, alo zã wò gakotoku ƒe gaɖoƒe ƒe dzesi ko.
3. Tsɔ wò Zcash gakotoku ƒe gaɖoƒe ƒe dzesi kpe be nàxɔ fetuwo.
4. Ŋlɔ gaƒuƒoƒo la ƒe stratum server kple port si le wò nɔƒe dzi ɖi.

### Afɔ 4: Ɖo Nukuku Ƒe Software ɖe Eŋu, eye Nàɖo Eŋu

**Na ASICs (kpɔɖeŋu: Bitmain Antminer):**

1. Ge ɖe web dashboard la me.
2. Yi Miner Configuration.
3. Tsɔ gaƒuƒoƒo la ƒe nɔnɔme kpe:
   - URL: `stratum+tcp://zec.2miners.com:1010` (alo gaƒuƒoƒo la ƒe endpoint si wòɖo ete)
   - Username: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Password: `x` (alo abe gaƒuƒoƒo la ene)
4. Dzra ɖo eye nàgbugbɔ nukula la ɖo.

**Na GPUwo (kpɔɖeŋu: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Trɔ `YOUR_WALLET_ADDRESS` wò ZEC ƒe gaɖoƒe ƒe dzesi la, eye ɖo worker ƒe ŋkɔ. Ne regional serverwo li la zã wo (abe `eu.zec.2miners.com:1010` ene).

**Na software bubu (abe GMiner ene):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Kpɔe:** Zãe le miniti 10–15; kpɔ console la be share si woxɔ kple hashrate le eme.

### Afɔ 5: Dze Nukuku Gɔme, eye Nàkpɔ Eŋu

1. Ɖo nukula la: wòakpe ɖe gaƒuƒoƒo la ŋu eye wòadze shares dɔ ɖoɖo gɔme.
2. Kpɔe kple:
   - Gaƒuƒoƒo dashboard (ne me account mele o la, di wò gakotoku ƒe gaɖoƒe ƒe dzesi): hashrate, fetu si mewoxɔ haɖe o, kple akpa bubuwo.
   - Software console alo ASIC dashboard: vodada, tempretɛ (kpɔ be ɖe dɔwɔnu ƒe wɔla ƒe ɖoɖo nu).
   - Dɔwɔnuwo: Zã HiveOS alo SimpleMining OS be nàkpɔ rig le mɔ didi dzi.
3. Fetuwo: Gaƒuƒoƒowo geɖe naa wo ɖe wo ɖokui dzi ne wò ƒe fetu ɖo fexexe la dzi (abe 0.05 ZEC ene). Kpɔ gaƒuƒoƒo la ƒe sewo.

### Nukpɔkpɔ Foundry Zcash Gaƒuƒoƒo

Na Foundry Zcash Gaƒuƒoƒo ƒe zãlawo:

- Kpɔ nukula ƒe dɔwɔwɔ kple Foundry gaƒuƒoƒo dashboard.
- Kpɔ:
  - Workers siwo le dɔ wɔm
  - Hashrate si wòŋlɔ
  - Shares si woxɔ
  - Fetu si woɖo ŋu
  - Fetu ƒe nɔnɔme

Elabena Foundry zã PPLNS fetu ƒe ɖoɖo, nukuku ƒe fetuwo le shares si nèna le gaƒuƒoƒo la ƒe fetu ƒe ɣeyiɣi me, ke menye hashrate si wòle fifia ko ŋu o.

Nukpɔkpɔ ƒe mɔ siwo wòɖo ete:

- Sɔ ASIC dashboard la ƒe hashrate kple hashrate si Foundry ŋlɔ.
- Di nu si na shares si wogbe, shares si wòƒe ɣeyiɣi va yi, alo kpeɖeŋu ƒe nɔnɔme nyuia ƒe nyawo.
- Dzra network ƒe kpeɖeŋu ɖe ɖoɖo me, elabena ɖeɖi gblẽa shares si wòna kple fetu si wòate ŋu axɔ.

## Mɔ Bubuwo siwo Wòatsɔ Akpɔ Hashrate

- **Nukuku si wòle asi me:** Dɔwɔnu la nye wò tɔ; nɔƒe la ɖoa ŋusẽ, dzomeɖeɖe, eye zi geɖe wòwɔa dɔ siwo gblẽ. Wòe tia gaƒuƒoƒo kple gaɖoƒe ƒe dzesi si wòatsɔ axɔ fetu. Kpɔ [minezec.org hosted mining](https://minezec.org/hosting/).
- **Hashrate ƒe kɔkɔeŋu:** Kɔkɔeŋu Equihash hashrate le mɔkpeɖeŋu ƒe nudzraɖoƒe aɖe dzi, eye nàtsɔe ɖe gaƒuƒoƒo aɖe ŋu. Dɔwɔnu mehiã na wò be nàdzra ɖo, gake asixɔxɔ ate ŋu asɔ wu fetu si wòkpɔ, eye asixɔxɔwo trɔna. Kpɔ [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Testnet Ƒe Gaƒuƒoƒo Kple Block Ƒe Mɔ̃aɖoɖo Ƒe Network

Sovright (sovright.com) wɔ Stratum V2 nukuku ƒe gaƒuƒoƒo kple block ƒe mɔ̃aɖoɖo ƒe network si le bɔbɔe. Wo wɔa dɔ bubuwo, eya ta míakpɔ wo ɖesiaɖe le afɔsiwo kplɔe ɖo me.

### Nukuku Ƒe Gaƒuƒoƒo (mining.sovright.com)

Sovright ƒe gaƒuƒoƒo la le public Zcash testnet (NU6, Stratum V2) dzi, ke menye mainnet o. Testnet la meɖea ZEC si nye ga vavã o. Zãe atsɔ akpɔ wò nukula ƒe nɔnɔme, ke menye be nàxɔ ga tsoe o.

- Account mehia be nàdze egɔme o. Tsɔ CPU alo ASIC Equihash nukula kɔ ɖe gaƒuƒoƒo la ŋu, eye wò shares atsɔ ade dashboard si le dɔ wɔm la me.
- Sovright hã de open source Stratum V2 proxy si nukulaewo siwo di be yewoatia wo ŋutɔ ƒe block templates la ate ŋu azã, eye womeɖoa gaƒuƒoƒo la ƒe dɔwo ɖe wo ko dzi o:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

Tsɔ wò nukula kɔ ɖe proxy la ŋu, ke menye gaƒuƒoƒo la ŋutɔ ŋu o:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

eye nàzã worker ƒe ŋkɔ abe `yourname.rig1` ene.

- Sovright ƒe nu ɣaɣla ƒe akpa la gblɔna be yewɔa "include all" ƒe ɖoɖo na ɣaɣla gaɖoɖowo, ke gaƒuƒoƒo bubu aɖewo ɖea wo ɖa. Wotsɔ attestation si wotsɔ signature ɖo ɖe gaɖoɖowo ƒuƒoƒe ɖesiaɖe ŋu, be woate ŋu akpɔ ɖoɖo la ŋu le wo ɖokui ŋu.
- Wɔ account le mining.sovright.com (Google alo email ƒe sign in) be nàkpɔ wò ŋutɔ ƒe workers, ke menye dashboard ƒe kpɔɖeŋu nuŋɔŋlɔwo o.

### Block Ƒe Mɔ̃aɖoɖo Ƒe Network (relay.sovright.com)

Sovright hã wɔ public block relay ƒe network le Zcash mainnet dzi. Ne gaƒuƒoƒo kpɔ gaɖoɖowo ƒuƒoƒe, gaɖoɖowo ƒuƒoƒe la ɖe gaɖoɖonu la ƒe akpa bubuwo me kabakaba la ɖoa nu si wòadze: ne eƒe propagation ƒe koɖoɖo gbã le kpe la, wòakpɔ gaɖoɖowo ƒuƒoƒe la ɖa, si fia be eɖu eƒe fetu la nu. Relay la ɖoa gaɖoɖowo ƒuƒoƒeawo le region ene me kple compact block relay si zã forward error correction.

Dashboard si wòle public la ɖea mɔ la ƒe nya ɖe dzesi le dɔwɔwɔ me: region siwo kpe ɖe relay la ŋu kpɔa gaɖoɖowo ƒuƒoƒe yeye le ɣeyiɣi si sɔ wu afã, ke peer to peer gossip ɖeka ko zãna; dashboard la hã kpɔa orphan ƒe nɔnɔme le network la me le ɣeyiɣi si le fifia.

Esia nye dɔwɔnu si gaƒuƒoƒo ŋudɔwɔlawo zãna, ke menye nukula ɖeka ɖeka tɔ o. Sovright ƒe open source mining-infra repository ɖea submitblock relay gateway ɖe mɔ me, eye wò kpe ɖe gaɖoɖowo ƒuƒoƒe siwo wokpɔ la ŋu be woaɖo wo ɖe mesh la me kabakaba wu P2P si woɖo ɖe wo me. Be nàkpe ɖe eŋu la, ɖo nu kple Sovright le eŋu tẽ (support@sovright.com), be nàxɔ relay peer ƒe addresses kple auth key.

## Nukuku le wò ŋutɔ ƒe Zebra ɣaɣla dzesi ŋɔŋlɔ

Nu sia nu si le etsɔme la ɖoa wò nukula ɖe ame bubu ƒe gaƒuƒoƒo dzi. Mɔ bubu lae nye be nàwɔ ɣaɣla dzesi ŋɔŋlɔ ɖe wò ŋutɔ, eye wò nukuku software nàbia dɔwɔwɔ tso eŋu. Esia nye be esi zcashd ɖe dɔ ŋu le 18 July 2026 la, ele be wòazã [Zebra](/zcash-tech/zebra-full-node), ɣaɣla dzesi ŋɔŋlɔ si nuŋɔŋlɔ sia ku ɖe ŋu.

Zebra ƒe dɔwo le sue eye wodi ŋutɔ: Ewɔ gaɖoɖowo ƒe ɖoɖoŋɔŋlɔwo eye wòxɔ gaɖoɖo siwo wòɖo ɖo le eƒe RPC interface dzi. Nukuku la wɔa eƒe dɔ le nukuku software me, eye gaƒuƒoƒo software wɔa dɔ si nye be wòama fetuwo na nukula geɖewo. Nukuku le wò ɖeka me anya gaɖoɖo aɖe kpɔa ɖe wòƒe ŋu le network ƒe hash rate me, eye nuŋɔŋlɔ sia medi be woabu esia ta o. Esia tae nyagblɔɖi si le axa sia ƒe gɔmedzedze la gblɔ be solo mining nye nu si wòtsɔ na ame geɖewo o.

Mɔɖeɖeawo zɔ kple Zebra Book ƒe axa eve: [Nukuku Zcash kple Zebra](https://zebra.zfnd.org/user/mining.html), eye [Nukuku kple Zebra le Docker](https://zebra.zfnd.org/user/mining-docker.html), abe ale si wowɔ wo le 8 October 2026 ene. Ŋkɔ siwo le dɔwɔnuwo ŋu kple woƒe default ɖɔɖɔwo trɔna le release yeyeawo me, eya ta kpɔ Book la hafi nàɖo ŋu ɖe wo ŋu.

### ɖo gaɖoƒe ƒe dzesi si xɔa fetu la

Wɔ config file kple default settings, eye emegbe trɔe:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Nukula ƒe gaɖoƒe ƒe dzesi hiã ([Book: Nukula ƒe gaɖoƒe ƒe dzesi](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra xɔa nuwo ƒe ʋuʋuɖi P2PKH alo P2SH gaɖoƒe ƒe dzesi, Sapling gaɖoƒe ƒe dzesi, alo Unified Address. Ne Unified Address la xɔa receiver geɖe la, Book la gblɔ be Zebra ɖea ga na receiver ɖeka, "wòwɔa Orchard ŋgɔ, eye emegbe Sapling, eye emegbe nuwo ƒe ʋuʋuɖi".

Ga siwo mekpɔna ɖe eme eve ate ŋu adze ɖe `[mining]` section ma me:

| Key | Esiwɔna | Teƒeɖoɖo |
|---|---|---|
| `extra_coinbase_data` | Tsɔa tag si ame katã ate ŋu akpɔ, abe gaƒuƒoƒo ƒe ŋkɔ ene, kpe ɖe gaɖoɖo ƒe input si wò nukuku le ɖe block ɖesiaɖe me, le Zebra ƒe marker ŋgɔ ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Ne wòwuɖi ɖe edzi la, "Zebra meɖea asi le dɔwɔwɔ ŋu o" |
| `miner_memo` | Kpea ɣaɣla nya kpui ɖe fetu ƒe output ŋu. Le `extra_coinbase_data` megbe la, ame katã mate ŋu akpɔe o: ame si si nukpɔsafui le gaɖoƒe si xɔe la koe ate ŋu axlẽe ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Esiwɔna ne fetu la yina ɣaɣla receiver ko. Ne wò zã nuwo ƒe ʋuʋuɖi gaɖoƒe la, "ewɔa dɔ aɖeke o, gɔmeɖeɖe manɔmee" |

### ʋu RPC port la

Nukuku software ƒoa nu kple Zebra le JSON-RPC dzi, eye wòtsia ɖe ɖoɖo ŋu va se ɖe esime nàtsɔ gaɖoƒe si wòatsɔ ado ɖe mɔ la ([Book: RPC ƒe section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 nye RPC port si wozãna le Mainnet. `127.0.0.1` ɖoa port la ɖe mɔ si tso dɔwɔnu ɖeka ma dzi ko.

Tso Zebra 2.0.0 me la, cookie kpɔa RPC port la ta, esi nye mɔ si le susu me kple esi zcashd zã. Zebra ŋlɔa cookie la esi RPC endpoint la dze dɔ gɔme, eye wòtsɔe ɖea ɖe eme ne dɔ la wu. Le default me la, file la le Zebra ƒe cache directory me, abe `/home/user/.cache/zebra/.cookie` le Linux ene, eye nya ɖeka koe le eŋu:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` trɔa file la teƒe. `rpc.enable_cookie_auth = false` ɖea kpɔkpɔ la ɖa, eye wòɖea RPC port la ƒe nyakpɔkpɔ ɖeka pɛ ɖa: nu sia nu si ate ŋu age ɖe port la dzi la ate ŋu atsɔ nya aɖe ɖo ɖe eme.

### Dze dɔ Zebra eye na wòasynci

```bash
zebrad
```

Zebra xɔa config la tso teƒe si woɖo ɖi. Tsɔ `-c /path/to/zebrad.toml` zã ne wòadi file bubu. Lala va se ɖe esime sync la wu. Log la ɖea `sync_percent=100.000%` fia ne wòwu ([Book: Zebra ƒe dɔwɔwɔ](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra ɣaɣla dzesi ŋɔŋlɔ blibo](/zcash-tech/zebra-full-node) kplɔa wò le hardware kple disk space ŋu.

### Kpɔe kple getblocktemplate

`getblocktemplate` nye nu si nukuku software wɔna be wòaxɔ dɔwɔwɔ, eya ta esia nye mɔ si bɔbɔ wu be nàte kpɔe ([Book: Dɔwɔwɔ ƒe kpɔkpɔ](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Tsɔ cookie file la ƒe nya ɖo teƒe si `__cookie__:PASSWORD` le:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Ne ɖoɖo la wɔa dɔ la, wòƒe ŋuɖoɖo xɔa `result` object si si field siwo nukula di le, ame siwo dometɔwoe nye `previousblockhash`, `coinbasetxn`, `target` kple `height`. Ne wòɖo `extra_coinbase_data` la, Book la ɖe ale si nàkpɔ wò tag le `coinbasetxn.data` fia.

### ɖo wò nukuku software ɖe eŋu

Na wò nukuku alo gaƒuƒoƒo software RPC endpoint, `127.0.0.1:8232`, kple user name kple password siwo le cookie la me. Book la gblɔ be Zebra "xɔa RPC methods siwo hiã na nukuku gaƒuƒoƒo software geɖe ƒe dɔwɔwɔ" ([Book: Wɔ nukuku gaƒuƒoƒo](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Nu eve siwo le Book la me, hafi nàtia software:

- **s-nomp nye dɔwɔwɔ kpɔkpɔ ko.** Book la yɔ s-nomp ƒe ɖoɖo be "wòle kpɔkpɔ me" eye wògblɔ be s-nomp "mate ŋu awɔ dɔ kple NU5 o, eya ta nukuku dɔwɔwɔ aɖewo mewɔna o". Eƒe [Testnet ƒe mɔfiafia](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) kpe ɖe edzi be s-nomp "woɖe update si wowɔe se na NU5 alo network upgrade siwo va emegbe o", eye wòɖe nukula siwo le production me ɖe gaƒuƒoƒo software si xɔa upgrade yeyewo ŋu.
- **Zebra ɖea stack si wòwɔ xoxo ɖe eme.** Zebra repository la xɔa Docker Compose ɖoɖo le [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) me, si doa dɔ Zebra kple nukuku gaƒuƒoƒo kple, ne wòbiae la, CPU nukula. Gaƒuƒoƒo si le eme nye s-nomp, eye wòdoa dɔ le Testnet dzi ne mètrɔe o, eya ta zãe abe mɔ si nàsu dɔwɔnuwo ƒe dɔwɔwɔ ene.

### Docker ƒe mɔ

Book la ƒe mɔ si bɔbɔ wu nye `zfnd/zebra` Docker image, si nàtsɔ gaɖoƒe kple RPC port ɖo ɖe environment variables me ([Book: Nukuku kple Zebra le Docker](https://zebra.zfnd.org/user/mining-docker.html)). Command si le afisia la nye esi le Book me, gake wotrɔ nu ɖeka: wòɖea RPC port la ɖe host ƒe loopback gaɖoƒe ko, ale be dɔwɔnu bubuwo mate ŋu agade ɖe eŋu o.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Esia dɔa Mainnet ɣaɣla dzesi ŋɔŋlɔ, ɖea P2P port (8233) ɖe Docker host la dzi, eye wòna RPC port (8232) wòate ŋu akpɔe tso host la ko. Xe cookie la kple:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Lala `0.0.0.0` ɖe `ZEBRA_RPC__LISTEN_ADDR` me.** Eyae nye gaɖoƒe si Zebra tsɔa zã le container la me. Docker ɖea port si woɖe ɖe mɔ la ɖe container la ƒe network interface ŋu, eya ta Zebra si wòle `127.0.0.1` dzi le container la me la maxɔ connection la o, xɔ host la gɔ̃ hã. `127.0.0.1:` si le `-p` ŋgɔe lae ɖea port la ɖe network la gbɔ.
- **Book ƒe command** ɖea RPC port la ɖe mɔ kple `-p 8232:8232`, si ʋuae le host la ƒe network interface ɖesiaɖe dzi.
- **Be nàwɔ dɔwɔwɔ ɖe Testnet dzi**, kpe `-e ZEBRA_NETWORK__NETWORK="Testnet"`, ɖo `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, ɖe `-p 18233:18233` kple `-p 127.0.0.1:18232:18232` ɖe mɔ, eye na Testnet gaɖoƒe. Mainnet gaɖoƒe wɔna be Zebra magate ŋu adze dɔ gɔme le Testnet o, eye esia tsɔa mɔ ɖe esia ŋu.

Nukula ƒe fetu la ƒe ɖoɖo kple gakotoku la ƒe dɔwɔwɔ le nuŋɔŋlɔ sia ƒe akpa me o. Gakotoku ƒe akpa la ŋuti la, kpɔ [Zallet](/zcash-tech/zallet).

## Nyatakakawo kple Dɔwɔwɔ Ɖoɖo Nyuiwo

- **Fetu ƒe nyoɖoɖo:** Zã kalkulatorwo (WhatToMine, [minezec.org ƒe kalkulator](https://minezec.org/calculator/)). Nyaŋuŋɔŋlɔwo trɔna kple ZEC ƒe asi, network hashrate, kple electricity ƒe asi. Z15 Pro nye makina si wozãna fifia abe nu si woɖoa ŋu ɖe eŋu na estimatewo ene.
- **ɣaɣla:** Tia unified (`u1…`) gaɖoƒe ƒe dzesiwo kple gaƒuƒoƒo siwo media account o. Ɖe gaɖoɖo siwo nɔ nuwo ƒe ʋuʋuɖi me ɖe ɣaɣla me enumake. Mègazã gaɖoƒe ƒe dzesi ɖeka zi geɖe o.
- **Dedienɔnɔ:** Zã password siwo sesẽ; ɖo 2FA ɖe gaƒuƒowo/gakotokuwo ŋu. Mègana ame aɖeke wò privet keywo o. Trɔ default ASIC ƒe credentials.
- **Dɔwɔwɔ ƒe nyakpɔkpɔ:** Ne share aɖeke mele o la, kpɔ firewall, antivirus, alo config si meɖo ɖo o. De asi le forumwo me abe [forum.zcashcommunity.com](https://forum.zcashcommunity.com) alo Reddit r/zec ene.
- **Dɔwɔwɔ ƒe kpɔkpɔ:** Sɔ ASIC dashboard ƒe hashrate kple gaƒuƒoƒo ƒe hashrate si wòɖea fia la. Di nu si ta woɖe share aɖewo kpɔ o alo share siwo dze ƒe yame. Lala network ƒe connection la meɖi.
- **Nutome:** Nukuku naɖea energy geɖe; zã renewable sourcewo ne wòate ŋu. Ɣeƒoƒo ƒe zãzã ate ŋu aɖe lɔlɔ̃ƒe ƒe lɔlɔ̃ ɖe te le nutome siwo ƒe yame nyɔna.
- **Updatewo:** Zcash le edzi trɔm. Kpɔ official sourcewo be nàkpɔ network ƒe trɔtrɔwo.

## Axa siwo sɔ kple esia

- [Zcash Gaƒuƒoƒowo](/using-zcash/zcash-mining-pools) — gaƒuƒoƒo ƒe ŋkɔwo kple wo ƒe sɔsɔ
- [Zcash Gaɖoɖo ƒe Mɔɖoɖo](/zcash-tech/zcash-monetary-policy) — gaɖoɖowo ƒe fetu kple wo ƒe ɖoɖo
- [Gakotokuwo](/using-zcash/wallets) — tia gakotoku na fetuwo
- [Zebra ɣaɣla dzesi ŋɔŋlɔ blibo](/zcash-tech/zebra-full-node) — wɔ ɣaɣla dzesi ŋɔŋlɔ ɖe wò ŋutɔ
- [minezec.org](https://minezec.org/) — nukuku ƒe mɔfiafia si kpɔa ɣaɣla ta (aƒeme, host kple, rent, gaƒuƒoƒo si me account mele o)
