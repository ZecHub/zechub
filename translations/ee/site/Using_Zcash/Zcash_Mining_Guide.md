<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Nukuku ƒe Ŋutinya: Tsɔ Wò Ŋutɔ ƒe Hardware Kpe ɖe Nukuku ƒe Gaƒuƒoƒo Ŋu

Tsɔ wò Equihash ASIC (alo GPU si wò wɔna le wò dzidzɔ ta) ɖe gaƒuƒoƒo aɖe ŋu, wɔ dɔ la kple nukula bubuwo, eye nàxɔ ZEC fetuwo ɖe ɣeyiɣi sesẽ me, esia ta mèle mɔ kpɔm ɣeƒe sia ɣeƒe be àɖe gaɖoɖowo ƒuƒoƒe ɖeka le wò ɖokui si o.

> **Nuxlɔ̃ɖi bubu**  
> Ne wòle afã bubu si le ɣaɣla dzi la ƒe kɔnu kpɔm, si le aƒeme nukuku (kple 240 V dziɖuɖu kple dzo ƒe zãzã) ŋu, gaƒuƒoƒo siwo me account alo KYC hiã o, gaɖoɖo siwo ɣaɣla, nukuku si wokɔ ɖe duƒe bubu, kple hashrate ɖoɖo, kpɔ [minezec.org](https://minezec.org/). Ɖoɖo si ha la wɔe, eye mekɔ ZecHub o.

## TL;DR

* Zcash zã [Equihash](/zcash-tech/equihash) ɖasewɔwɔ dɔ. ASICwo le mɔ̃ ƒe sewo dometɔ dzi, eye esi ta GPUwo le dzidzɔdɔwɔla kple dodokpɔwɔla siwo ko ƒe asime.
* Ne wò sia wò dɔwɔnu sue la nuku ɖeka la, mɔnukpɔkpɔ sue aɖe koe le be nàɖe gaɖoɖowo ƒuƒoƒe ɖeka. Gaƒuƒoƒo la ƒoa hashrate ƒu, eye wòxɔ gaɖoɖowo ƒuƒoƒe siwo wòɖe ƒe akpa.
* Nu etɔ̃ hiã wò: Zcash gakotoku ƒe gaɖoƒe ƒe dzesi si wòxɔ fetu ɖo, nukuku hardware, kple nukuku software (alo ASIC ƒe dashboard si wodo ɖe eme).
* Ne gaƒuƒoƒo la do ŋusẽ na wò la, tia mɔ̃ɖeka (`u1…`) gaɖoƒe ƒe dzesi na gaɖoɖo siwo ɣaɣla. Ɖo gaɖoɖo siwo le nuwo ƒe ʋuʋuɖi me ɖe ɣaɣla su.
* Gaƒuƒoƒowo to vovowo: adzɔ (ɖoɖo la 0–3%), gaɖoɖo ƒe mɔ (PPLNS, PPS+, TIDES, kple bubuwo), gaɖoɖo ƒe akpa sue, ɣaɣla ƒe kpekpeɖeŋu, kple server ƒe teƒe.
* Tɔ profitability ŋgɔ: elektrisiti ƒe asi, hardware ƒe asi, kple ZEC ƒe asi la ɖoa nya be nukuku ana ga alo menana o.
* Mɔ si nyɔ ŋutɔ: zã wò ŋutɔ ƒe Zebra ɣaɣla dzesi ŋɔŋlɔ eye nàku eŋu to eƒe `getblocktemplate` RPC dzi.

## Nyatakakawo

Nukuku nye mɔ si me wotu Zcash gaɖoɖowo ƒuƒoƒe yeye. Nukulaewo ɖoa dɔ be yewoatsɔ Equihash nyadzɔdzɔ aɖe ƒe nya vɔ̃ɖi la ɖa; ame si diɖoɖo si wòwɔ la de bliboa ŋgɔ la tsɔa gaɖoɖowo ƒuƒoƒe si kplɔe yome la kpe ɖe ɖoɖonu la ŋu, eye wòxɔa gaɖoɖowo ƒuƒoƒe ƒe fetu. Hasrate si nàtsɔ kpe ɖe eŋu la sɔ gbɔ la, mɔnukpɔkpɔ si nàɖe la sɔ gbɔ. Gake le mɔ̃ ƒe sewo ƒe ŋusẽ si le egbe la me la, aƒeme dɔwɔnu ɖeka ɖeɖe mate ŋu aɖe gaɖoɖowo ƒuƒoƒe le eya ŋutɔ si ƒe mɔnukpɔkpɔ me o.

Gaƒuƒoƒo ƒoa nya sia da. Gaƒuƒoƒo la naa nukula sia nukula dɔ ƒe akpa sue si woyɔna be shares. Share ɖesiaɖe si wode dzi la ɖe ɖasee be ètsɔ hashrate kpe ɖe dɔ la ŋu. Ne ame aɖe le gaƒuƒoƒo la me ɖe gaɖoɖowo ƒuƒoƒe, woma fetu la ɖe shares ŋuti, eye wòxɔa fetu la le eƒe balance ŋu ne wòwu gaƒuƒoƒo la ƒe minimum.

Dɔwɔwɔ la wɔ teƒe atɔ̃, siwo míeɖe eme ɖe afɔɖeɖe afɔɖeɖe le ete:

1. Gakotoku ƒe gaɖoƒe ƒe dzesi si wòxɔa fetuwo ɖo.
2. Hardware: ŋutɔ eƒe dɔwɔnu nye Equihash ASIC (GPUwo le dzidzɔ/dodokpɔ koe me).
3. Gaƒuƒoƒo (account alo account mehiã o ƒe mɔwo le).
4. Nukuku software si le gaƒuƒoƒo la ƒe stratum server ŋu, si `YOUR_ADDRESS.WORKER_NAME` nye zãla ƒe ŋkɔ.
5. Nɔnɔme kpɔkpɔ: shares si wode dzi, hashrate, dzo ƒe nɔnɔme, kple fetu siwo mewoxɔ haɖe o ƒe balance.

## Ŋgɔdonya

Zcash (ZEC) nye gaƒoƒo si le ɣaɣla ŋu, si zãa Equihash dɔwɔwɔ ƒe mɔ na nukuku. Nukuku Zcash hia computational ŋusẽ be wòadi nyaŋuɖoɖo math ƒe seseawo, adze transactionwo me nyateƒe, eye wòde ɖoɖonu la se, eye wòxɔ ZEC fetuwo ɖe eŋu. Mɔ̃ ƒe sewo ƒe sesẽ ta la, nukuku le wò ɖokui si la mele eɖoɖo na zãla geɖe o. Gaƒuƒoƒo me ge ɖe nukuku me nye mɔ nyui wu be nàxɔ fetuwo ɖe mɔ si wòtsɔ wò hashrate kpe ɖe bubuwo ŋu.

Nyati sia ɖo ŋku nukuku Zcash kple wò ŋutɔ ƒe hardware dzi. ASICwo dɔa dɔ ɖe lolo wu GPUwo. Zã dɔwɔnu si le [WhatToMine](https://whattomine.com/) alo [minezec.org ƒe calculator](https://minezec.org/calculator/) si gbɔ be nàkpɔ profitability, elabena elektrisiti ƒe asi, hardware ƒe asi, kple ZEC ƒe asi la trɔa ŋuɖoɖo la. Nukuku mate ŋu ana ga na ame sia ame o; di ŋgɔdodo le wò du ƒe sewo kple energy ƒe asi ŋu.

### Gaɖoɖowo ƒuƒoƒe ƒe ɣeyiɣi kple fetuwo

NU7 tsɔ ZIP 218 wòna dɔ, eye wòwɔ gaɖoɖowo ƒuƒoƒe ƒe ɣeyiɣi si wode ta la tso seconds 75 me va seconds 25 me (gaɖoɖowo ƒuƒoƒe 3,456 le ŋkeke ɖeka me), eye wòtsɔ gaɖoɖowo ƒuƒoƒe ƒe subsidy la da ɖe 0.52083333 ZEC dzi. Subsidy ɖesiaɖe ƒe 80% yi nukula (xoxo ~0.4167 ZEC), 12% yi fund si coinholderwo ɖoa, eye 8% yi Zcash Community Grants. Ŋkeke sia ŋkeke ƒe gaɖoɖo si wodo ɖe eme la le ɖe nɔnɔme ɖeka ko ŋu abe esime NU7 la me, elabena gaɖoɖowo ƒuƒoƒewo va zi etɔ̃ sɔgbɔ. Fetu ƒe afãmama ƒe interval nye gaɖoɖowo ƒuƒoƒe 5,040,000. Kpɔ [Zcash Ga ƒe Ɖoɖo](/zcash-tech/zcash-monetary-policy) be nàkpɔ ɣeyiɣiwo katã ƒe ɖoɖo.

Nukulae la gɔmeɖeɖe nye be gaɖoɖowo ƒuƒoƒe kple pool shares ava zi geɖe, gake fetu si le ɖeka ɖe ɖeka la asu. Wò fetu si nàxɔ le ŋkeke ɖeka me la le wò hashrate ƒe asi si wòle kple mɔ̃ ƒe sewo katã la ƒe hashrate ƒe asi ŋu.

## Nu si hiã

### Hardware

**ASIC Nukuku (wodo ŋu):**

- Equihash-compatible ASICwo abe Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) alo Z15-series siwo va do ŋgɔ.
- Equihash ASICwo siwo xɔa teƒe blibo le egbe la, wòhiã 200–240 V ƒe circuit si wotsɔ na wo ɖeɖe (abe dryer ƒe outlet ene). Ɖo ɖoɖo na dɔ si wòle edzi ɣe sia ɣe, kple elektrisiti ƒe dzɔdzɔme nyui.
- Dɔwɔnu siawo le didi (~75 dB), eye wòtsɔa dzo geɖe vɛ. Woate ŋu azã wo le teƒe si wotsɔ na wo ɖeɖe abe garage, workshop, alo anyigba dzi. Le ɣleti siwo le vɔvɔ me la, wòate ŋu atsɔ dzo la azã na aƒe ƒe ɣeɣleɣe.
- Ƒle tso asi siwo wode bubu na. Aƒeme dɔwɔnu sue siwo le ŋusẽ me susɔ la le dzɔdzɔm; kpɔ specificationwo ŋu do ŋgɔ hafi nàƒle.

**GPU Nukuku (dzidzɔ / dodokpɔ ko):**

- NVIDIA alo AMD GPUwo siwo xɔ VRAM 4 GB ƒe minimum (e.g., RTX 3060 alo esia tɔgbi).
- Wodɔa dɔ susɔ wu ASICwo. GPU geɖe ƒe dɔwɔnuwo ate ŋu akpɔ hashrate si me kpɔkpɔ le, gake wometsɔ wo ɖe profitability ŋu o.
- Motherboard si sɔ, PSU si sɔ gbɔ, kple cooling nyui hiã.

**Le gɔme:** Internet si le ɖoɖo dzi, kple computer si wòatsɔ adze dɔwɔwɔ kple nɔnɔme kpɔkpɔ. ASICwo le mɔ̃ ƒe sewo dometɔ dzi.

### Software

- **Operating System:** Windows 10/11 alo Linux (wodo Ubuntu ŋu be wòanɔ ɖoɖo dzi).
- **Nukuku Software:**
  - Na ASICwo: Zã eƒe manufacturer ƒe firmware/dashboard (e.g., Bitmain ƒe web interface).
  - Na GPUwo: lolMiner (AMD/NVIDIA dɔa dɔ le eŋu), GMiner, alo miniZ (NVIDIA dzi ƒe nukuku). Ɖe software la ɖe official GitHub repos (e.g., github.com/Lolliedieb/lolMiner-releases) me.
- **Gakotoku:** Zcash gakotoku si wòxɔa fetuwo ɖo. Wodo ŋu:
  - Ɣaɣla / mɔ̃ɖeka: ZODL Wallet, Zingo (Mobile/Desktop), Zkool (mobile/desktop).
  - Ne gaƒuƒoƒo la do ŋusẽ na wò la, zã mɔ̃ɖeka ƒe gaɖoƒe ƒe dzesi (`u1…`) na gaɖoɖo siwo ɣaɣla.
  - Nuwo ƒe ʋuʋuɖi me (`t1…`) gaɖoƒe ƒe dzesiwo wɔa dɔ bɔbɔe, gake womeɖea ɣaɣla na wò ale o — ɣaɣla wo kaba.
  - Ɖe ewo ɖe [wallets](/using-zcash/wallets). Ɖo wò gadzraɖoɖi nya ɖe dedie nyuie.

### Bubu

- **Elektrisiti:** Bu ɖe eŋu nyuie. Z15 Pro xɔa ~2.8 kW ɣe sia ɣe.
- **Antivirus:** Ɖe eŋu le setup me, elabena ate ŋu aɖo nukuku softwarewo abe nu vɔ̃ ene.
- **ɣaɣla ŋuti nyatakakawo:** Ga si wodo ɖe nukuku me yeyea me ƒe ƒleƒle ƒe nyatakakawo mele o. Gake off-chain ƒe dzesiwo ate ŋu anɔ, abe hardware ƒe ƒleƒle ŋuti ŋɔŋlɔwo, elektrisiti ƒe billwo, kple IP address si le gaƒuƒoƒo la gbɔ ene. Ne ehiã la, tia gaƒuƒoƒo siwo me account hiã o kple gaɖoɖo siwo ɣaɣla.

## Afɔɖeɖe Afɔɖeɖe Kple Gaƒuƒoƒo Ɖeka

### Afɔ 1: Ɖo Wò Zcash Gakotoku Ɖo

1. Ɖe gakotoku aɖe eye nàde eŋu tso Zcash official website [wallets](/using-zcash/wallets).
2. Wɔ gakotoku yeye eye nàɖo wò gadzraɖoɖi nya ɖe dedie nyuie.
3. Wɔ gaɖoƒe ƒe dzesi si wòxɔa ga ɖo. Ne gaƒuƒoƒo la do ŋusẽ na wò la, zã mɔ̃ɖeka (`u1…`) gaɖoƒe ƒe dzesi na gaɖoɖo siwo ɣaɣla. Ŋlɔe ɖi.
4. Ne èzã gaɖoƒe ƒe dzesi si le nuwo ƒe ʋuʋuɖi me (`t1…`) la, zãe na nukuku ko eye nàɣaɣla ga la kaba.

### Afɔ 2: Ɖo Wò Hardware Ɖo

**Na ASICwo:**

1. Kpe ASIC la ɖe 200–240 V ƒe circuit si sɔ kple Ethernet ŋu.
2. Di eƒe IP address to mɔ̃ ƒe scanner alo manufacturer ƒe dɔwɔnu dzi.
3. Ʋu web dashboard la (default credentials nye root/root zi geɖe — trɔ wo).

**Na GPUwo (dzidzɔ ko):**

1. Ɖo GPUwo ɖe wò PC me eye nàtrɔ driverwo (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ne wònya dɔ la, do clock ɖe dzi (zã MSI Afterburner be dɔ la nànɔ ɖoɖo dzi; taɖo +100-200 core clock, -500 memory be nàɖo ŋusẽ la ɖe edzi).

> **Nya dɔɖɔɖo:** Kpɔ nyuie be mɔ̃ la ƒe ʋuʋu dze. Nukuku tsɔa dzo geɖe vɛ. Dze egɔme kple dɔwɔnu sue be nàkpɔe.

### Afɔ 3: Tia Gaƒuƒoƒo aɖe eye nàge eŋu

Gaƒuƒoƒowo na dɔwo eye woma fetuwo ɖe hashrate si nàtsɔ kpe ɖe eŋu ŋuti. Tia wò gaƒuƒoƒo le adzɔwo (ɖoɖo la 0–3%), fetu ƒe mɔ, fetu ƒe minimum, ɣaɣla/mɔ̃ɖeka ƒe kpekpeɖeŋu, server ƒe teƒe (latency sue), alesi wòle ɖoɖo dzi, kple account alo KYC si wòhiã ŋuti.

**Gaƒuƒoƒo siwo ha la zãna.** Adzɔ, fetu ƒe minimum kple sewo trɔna — kpɔ wo le gaƒuƒoƒo sia gaƒuƒoƒo ƒe site dzi:

- **2Miners** (zec.2miners.com): ~1% adzɔ, PPLNS (solo mɔ le), registration hiã o.
- **F2Pool** (zec.f2pool.com): PPS+ ƒe tɔgbui, coin geɖe ƒe kpekpeɖeŋu.
- **ViaBTC** (zec.viabtc.com): PPS+/PPLNS mɔwo, server le xexeme katã.
- **AntPool** (zec.antpool.com): Wòle Bitmain kple kpekpeɖeŋu, sɔ na ASICwo.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Foundry Digital ƒe Zcash nukuku gaƒuƒoƒo si wɔa dɔ le ŋgɔ. Wòzãa PPLNS gaɖoɖo, na fetu ƒe ɖoɖo nyuie kpɔkpɔ kple enterprise ƒe kpekpeɖeŋu. Wòle nyuie na asitɔwo kple ASIC nukula siwo dɔwɔwɔ ƒe kɔkɔ ƒe lolo; account verification hiã.
- **Luxor**: Gaƒuƒoƒo si wòle ŋgɔ, si FPPS mɔwo le.
- **Sovright** (mining.sovright.com): Zcash gaƒuƒoƒo si wotu ɖe Stratum V2 dzi, si le public testnet me fifia. ZEC fetuwo mele o hafi, esia ta zãe be nàkpɔ wò setup, ke menye teƒe si nàxɔ ga tso o. Kpɔ eƒe afã si wodo ɖe eme le ete be nàkpɔ nyatakakawo.
- Bubuwo: Kryptex Pool, Sluicey, kple gaƒuƒoƒo sue siwo me account hiã o.

Ne èdi ɣaɣla ŋuti directory si de gaƒuƒoƒo siwo me account/KYC hiã o ŋgɔ (kple mɔ siwo me coinbase alo `u1` gaɖoɖo ɣaɣla) la, kpɔ [minezec.org/pools](https://minezec.org/pools/). Ne ehiã la, tia gaƒuƒoƒo suewo be nàkpe ɖe ha nuɖo agni ŋu. Kpɔ stratum endpoints, adzɔ kple gaɖoɖo ƒe sewo siwo le egbe la le gaƒuƒoƒo la ŋutɔ ƒe site dzi.

1. Ʋu gaƒuƒoƒo la ƒe website (alo ŋlɔ stratum address si na gaƒuƒoƒo si me account hiã o).
2. Wɔ account ne ehiã, alo zã wò gakotoku ƒe gaɖoƒe ƒe dzesi ko.
3. Ɖo wò Zcash gakotoku ƒe gaɖoƒe ƒe dzesi na fetuwo.
4. Ŋlɔ gaƒuƒoƒo la ƒe stratum server kple port si wòna na wò ƒe teƒe.

### Afɔ 4: Ɖe Nukuku Software Ɖo eye nàɖo eƒe Ŋuɖoɖo

**Na ASICwo (kpɔɖeŋu: Bitmain Antminer):**

1. De account me ɖe web dashboard la.
2. Yi Miner Configuration.
3. Tsɔ gaƒuƒoƒo la ƒe nyatakakawo kpe:
   - URL: `stratum+tcp://zec.2miners.com:1010` (alo gaƒuƒoƒo la ƒe endpoint si wòdo ŋu)
   - Username: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Password: `x` (alo abe gaƒuƒoƒo la ƒe nuŋlɔɖoɖo ene)
4. Dzra ɖo eye nàgbugbɔ miner la de dɔ me.

**Na GPUwo (kpɔɖeŋu: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Trɔ `YOUR_WALLET_ADDRESS` ɖe wò ZEC gaɖoƒe ƒe dzesi me eye nàɖo worker ƒe ŋkɔ. Ne regional serverwo le, zã wo (e.g., `eu.zec.2miners.com:1010`).

**Na software bubuwo (e.g., GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Dodokpɔ:** Ɖe eŋu le ɣeyiɣi 10–15 minutes; kpɔ console la be nàkpɔ shares si wode dzi kple hashrate.

### Afɔ 5: Ɖe Nukuku Dɔ Me eye nàkpɔ Nɔnɔme

1. Ɖe miner la dɔ me: wòakpe ɖe gaƒuƒoƒo la ŋu eye wòadze shares ɖoɖo gɔme.
2. Kpɔ nɔnɔme to:
   - Gaƒuƒoƒo dashboard (di wò gakotoku ƒe gaɖoƒe ƒe dzesi na gaƒuƒoƒo siwo me account hiã o): hashrate, fetu si mewoxɔ haɖe o ƒe balance, kple stats.
   - Software console alo ASIC dashboard: errorwo, dzo ƒe nɔnɔme (le manufacturer ƒe sewo me).
   - Dɔwɔnuwo: Zã HiveOS alo SimpleMining OS be nàkplɔ rigwo le teƒe bubu.

3. Gaɖoɖo: Gaƒuƒoƒo geɖe ɖoa ga la ɖe automatic mɔ dzi ne wòɖo minimum dzi (e.g., 0.05 ZEC). Kpɔ gaƒuƒoƒo la ƒe sewo.

### Foundry Zcash Pool ƒe Nɔnɔme Kpɔkpɔ

Na Foundry Zcash Pool zãlawo:

- Kpɔ miner la ƒe dɔwɔwɔ to Foundry gaƒuƒoƒo dashboard dzi.
- Kpɔ:
  - Workers siwo le dɔ me
  - Hashrate si wòɖe fia
  - Shares si wode dzi
  - Fetu si wòbu be àxɔ
  - Gaɖoɖo ƒe nɔnɔme

Elabena Foundry zãa PPLNS fetu ƒe ɖoɖo, nukuku fetuwo le shares siwo nàtsɔ kpe ɖe eŋu le gaƒuƒoƒo la ƒe fetu ɣeyiɣi la me ŋu, ke menye hashrate ɣeyiɣi ma me ko ŋu o.

Nɔnɔme kpɔkpɔ ƒe mɔ siwo wodo ŋu:

- Sɔ ASIC dashboard ƒe hashrate kple hashrate si Foundry ɖe fia.
- Di nu siwo wòna shares si wogbe, shares si me woɖe dzi o, alo connection si menɔ ɖoɖo dzi o.
- Dzra network connection ɖe ɖoɖo dzi, elabena ɣeyiɣi si wòle megbe la ate ŋu awɔ shares si wòɖo kple fetu si nàxɔ ƒe mɔ susɔ.

## Mɔ Bubu Siwo Wòate Ŋu Aɖo Hashrate Le

- **Nukuku si wotsɔ kɔ ɖe duƒe bubu:** Wò ŋutɔ wòe hardware la, teƒe aɖe wɔa elektrisiti, cooling, kple zi geɖe la repairwo. Wòe le gaƒuƒoƒo kple gaɖoɖe ƒe dzesi si nàzã tiama. Kpɔ [minezec.org nukuku si wotsɔ kɔ ɖe duƒe bubu](https://minezec.org/hosting/).
- **Hashrate ƒe ɖoɖo:** Ƒle Equihash hashrate le marketplace aɖe dzi eye nàtsɔe ɖe gaƒuƒoƒo aɖe ŋu. Hardware aɖeke mele wò aƒe me o, gake asi la ate ŋu asɔ wu fetu si nàxɔ, eye asiwo trɔna. Kpɔ [minezec.org hashrate ƒe ɖoɖo](https://minezec.org/rental/).

## Sovright: Testnet Gaƒuƒoƒo Kple Relay ɖoɖonu

Sovright (sovright.com) ɖoa Stratum V2 nukuku gaƒuƒoƒo kple gaɖoɖowo ƒuƒoƒe relay ɖoɖonu si le eŋu ɖe bubu. Dɔ vovowo wɔa wo, esia ta wòle wo ŋu ɖe afã vovowo me le ete.

### Nukuku Gaƒuƒoƒo (mining.sovright.com)

Sovright ƒe gaƒuƒoƒo dɔa dɔ le public Zcash testnet (NU6, Stratum V2) dzi, menye mainnet dzi o. Testnet la me ɖea ZEC si le nyateƒe me o. Zãe be nàkpɔ wò miner ƒe nuŋlɔɖoɖo, menye be nàxɔ ga o.

- Account aɖeke mehiã be nàdze egɔme o. Ɖo CPU alo ASIC Equihash miner ɖe gaƒuƒoƒo la ŋu, eye wò shares adze fia le dashboard si le dɔ me.
- Sovright tsɔ Stratum V2 proxy si wotso eme la hã na nukula siwo di be yewòatia wo ŋutɔ ƒe block templates, ke menye be yewoanɔ gaƒuƒoƒo la ƒe dɔwo ŋu ko o:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Ɖo wò miner ɖe proxy la ŋu, ke menye be nàɖoe ɖe gaƒuƒoƒo la ŋu tẽ o:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  zã worker ƒe ŋkɔ abe `yourname.rig1` ene.

- Sovright ƒe transparency page gblɔna be "include all" ɖoɖo le, eye wòtsɔa gaɖoɖo siwo ɣaɣla hã kpena ɖe eŋu; gaƒuƒoƒo aɖewo ɖea wo ɖa. Wòwɔa signed attestation na gaɖoɖowo ƒuƒoƒe sia gaɖoɖowo ƒuƒoƒe, esia ta ame sia ame ate ŋu akpɔ ɖoɖo la le eɖokui si.
- Wɔ account le mining.sovright.com (de Google alo email me) be nàkpɔ wò ŋutɔ ƒe workers, ke menye sample dashboard data ko o.

### Relay Ɖoɖonu (relay.sovright.com)

Sovright ɖoa gaɖoɖowo ƒuƒoƒe relay ɖoɖonu si le public le Zcash mainnet dzi. Ne gaƒuƒoƒo aɖe ɖe gaɖoɖowo ƒuƒoƒe, ale si gaɖoɖo sia va ɖo network la ƒe akpa bubuwo gbɔ kabakaba la ɖoa nya be wòazu orphan bea menye be yae va ɖo ŋgɔ wu eƒe bubuwo eye wòxɔ eƒe fetu o. Relay la doa gaɖoɖowo ƒuƒoƒewo ɖe teƒe ene dzi to compact block relay kple forward error correction dzi.

Public dashboard la ɖea esia ƒe dɔwɔwɔ fia le ɣeyiɣi ma me: teƒe siwo relay kpe ɖe eŋu la kpɔa gaɖoɖowo ƒuƒoƒe yeyewo le ɣeyiɣi si sue wu afã, si plain peer to peer gossip na, eye dashboard la kpɔa network la ƒe orphan ƒe dɔwɔwɔ si le ɣeyiɣi ma me.

Esia nye infrastructure na gaƒuƒoƒo operatorwo, menye nukula ɖeka ɖeka o. Sovright ƒe open source mining-infra repository ɖe submitblock relay gateway si wòtsɔna tsɔ gaɖoɖowo ƒuƒoƒe siwo wòɖe ɖe mesh la me kabakaba wu P2P si wòle esi fifia me. Ne èdi be nàkpe ɖe eŋu la, kadzo kple Sovright ŋutɔ (support@sovright.com) be nàxɔ relay peer ƒe addresswo kple auth key.

## Nukuku kple wò ŋutɔ ƒe Zebra node

Nu siawo katã ɖo wò nukula ɖe ame bubu ƒe gaƒuƒoƒo dzi. Mɔ bubu lae nye be nàwɔ node ɖe wò ŋutɔ, eye wò nukuku software nawbia dɔwɔwɔ tsoe. Esi zcashd ɖe dɔ wɔwɔ ŋu le 18 July 2026, eya ta ele be wòazã [Zebra](/zcash-tech/zebra-full-node), node si xle sia ŋuti la.

Zebra ƒe dɔ le suetɔ, eye wò ŋutɔe wòɖo: Wò wɔ gaɖoɖowo ƒuƒoƒe ɖoɖo, eye wòxɔ gaɖoɖowo siwo wowɔ dɔwɔwɔ ƒe nyawo ɖo. Nukuku lae nukuku software wɔna, eye gaƒuƒoƒo softwaree ɖea fetuwo ma nukula geɖewo dome. Esi wò nukuku ƒe gɔmeɖeɖe le ha la me lae wòanɔ anyi be wòanya gaɖoɖe, le wò asixɔxɔ le mɔ la ƒe hash rate me. Xle sia meɖea asi le esia ƒe ɖoɖo ŋu o. Esiae ta gɔmeɖeɖe si le axa sia ƒe ta la meɖea asi le nukuku ɖekaɖeka na dɔwɔla geɖewo o.

Nyawo yi Zebra Book ƒe axa eve yome, [Nukuku Zcash kple Zebra](https://zebra.zfnd.org/user/mining.html) kpakple [Nukuku kple Zebra le Docker](https://zebra.zfnd.org/user/mining-docker.html), ale si wonɔ anyi le 8 October 2026. Nyagɔmeɖeɖe kple ɖoɖo siwo wotsɔna zãna trɔna le vɔvɔ̃wo dome, eya ta kpɔ Book la hafi nàwɔ ɖoɖo ɖe ɖeka dzi.

### ɖo gaɖoƒe si xɔa fetu la

Wɔ config faɛl kple ɖoɖo siwo wotsɔna zãna, eye emegbe trɔe:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Ele be nukula ƒe gaɖoƒe ƒe dzesi anɔ ([Book: Nukula ƒe gaɖoƒe ƒe dzesi](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra xɔa transparent P2PKH alo P2SH gaɖoƒe ƒe dzesi, Sapling gaɖoƒe ƒe dzesi alo Unified Address. Ne Unified Address la wɔ receiver geɖe, Book la gblɔ be Zebra xɔa receiver ɖeka, "ewɔa prefer Orchard, eye emegbe Sapling, eye nuwo ƒe ʋuʋuɖi la ɖo megbe".

Nyawo eve siwo menye be ele be nàtsɔ aɖo config ƒe `[mining]` ƒe akpa ma ke me:

| Nyagɔmeɖeɖe | Nu si wòwɔna | Teƒe si wòɖo |
|---|---|---|
| `extra_coinbase_data` | Tsɔ dzesi si ame katã ate ŋu akpɔ, abe gaƒuƒoƒo ƒe ŋkɔ ene, kpe ɖe gaɖoɖo input me le gaɖoɖe ɖe sia ɖe me si wò nukua, le Zebra ƒe dzesi si wòtsɔna zãna megbe ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | Byte 86. Ne wòwu enu, "Zebra meɖea asi be wòadze egɔme o" |
| `miner_memo` | Kpe ɣaɣla nya kpui ɖe fetu ƒe output ŋu. Le `extra_coinbase_data` ŋu la, ame katã mate ŋu akpɔe o: ame si si nukpɔsafui le na gaɖoƒe si woxɔe la ko ate ŋu axlẽe ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | Byte 512. Wòwɔa dɔ ne fetu la yi ɣaɣla receiver ko. Ne gaɖoƒe ƒe dzesi la le nuwo ƒe ʋuʋuɖi me la, "ewɔa naneke o, eye meɖea go o" |

### Ʋu RPC port la

Nukuku software ƒoa nu kple Zebra to JSON-RPC dzi, si mewɔa dɔ va se ɖe esime nàtsɔ gaɖoƒe aɖo eŋu be wòate ŋu axlẽ nu ([Book: RPC ƒe akpa](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 nye RPC port si wotsɔna zãna le Mainnet. `127.0.0.1` ɖoa port la be woate ŋu axɔ dɔwɔwɔ tso dɔwɔnu ma dzi ko.

Tso Zebra 2.0.0 dzi la, cookie ƒea port RPC la xa, abe mɔ si zcashd zã la ene. Zebra ŋlɔa cookie la esi RPC endpoint dze egɔme, eye wòɖea eya ɖa le dɔwɔwɔ ƒe nuwuwu. Le ɖoɖo me la, faɛl la le Zebra ƒe cache directory me, abe `/home/user/.cache/zebra/.cookie` le Linux ene, eye nya ɖeka koe le eme:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` trɔa teƒe si faɛl la le. `rpc.enable_cookie_auth = false` ɖea kpɔkpɔ la ɖa, eye esia ɖea RPC port la ƒe ŋuɖoɖo ƒe mɔ ɖeka pɛ si le asime: nu si ate ŋu axɔ port la la, ate ŋu ayɔe.

### Dze Zebra gɔme eye ɖe asi be wòaxɔ sync

```bash
zebrad
```

Zebra xɔa config tso teƒe si wotsɔna zãna. Tsɔ `-c /path/to/zebrad.toml` zã be nàzã faɛl bubu. Lala va se ɖe sync la wu. Log la fia `sync_percent=100.000%` ne wòwu ([Book: Zebra ƒe dɔwɔwɔ](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra ɣaɣla dzesi ŋɔŋlɔ blibo](/zcash-tech/zebra-full-node) ɖea hardware kple disk ƒe nɔnɔme ŋu nya.

### Kpɔ e le getblocktemplate kple

`getblocktemplate` nye nu si nukuku software yɔna be wòaxɔ dɔ, eya ta esiae nye kpɔkpɔ bɔbɔtɔtɔ ([Book: Kpɔ ɖoɖo la](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Tsɔ cookie faɛl la me nyawo ɖo teƒe si `__cookie__:PASSWORD` le:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Ne ɖoɖo la le dɔ wɔm la, wòtsɔa `result` object kple nyatakakawo si nukula hiã vɛ, siwo dometɔwoe nye `previousblockhash`, `coinbasetxn`, `target` kple `height`. Ne èɖo `extra_coinbase_data` ɖo la, Book la fia ale nàkpɔ wò dzesi le `coinbasetxn.data`.

### Ɖo wò nukuku software ɖe eŋu

Na nukuku alo gaƒuƒoƒo software nà RPC endpoint, `127.0.0.1:8232`, kple user name kple password siwo le cookie la me. Book la gblɔ be Zebra "xɔa RPC nyawo siwo hiã be woatsɔ azã gaƒuƒoƒo software geɖe" ([Book: Wɔ nukuku gaƒuƒoƒo](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Book la ƒe nya eve si wòle be nàbu le susu me hafi nàtia software:

- **s-nomp nye kpɔkpɔ ko ƒe dɔwɔnu.** Book la yɔna s-nomp ɖoɖo la "wobua kpɔm le" eye wògblɔ be s-nomp "meɖoa nu kple NU5 o, eya ta nukuku dɔa ƒe akpa aɖewo mewɔa dɔ o". Eƒe [Testnet ƒe mɔfia](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) gblɔ kpe be s-nomp "wometsɔ officially wɔe na NU5 alo mɔ̃ ƒe sewo trɔtrɔ siwo va emegbe o," eye wòɖo nukula siwo wɔa dɔ le production me ɖe gaƒuƒoƒo software si xɔa mɔ̃ ƒe sewo siwo dɔa le egbe.
- **Zebra tsɔ dɔwɔnu ƒuƒoƒo si wòwɔ ɖoɖo vɛ.** Zebra repository la le Docker Compose ɖoɖo le [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining), si dzea Zebra gɔme kple nukuku gaƒuƒoƒo, eye ne èbiae la, CPU nukula hã. Gaƒuƒoƒo si le eme nye s-nomp, eye wòdze egɔme le Testnet, negbe ètrɔe. Eya ta zãe be nàsrɔ̃ dɔwɔnu ƒe akpa siwo wòwɔna.

### Mɔ si Docker zãna

Book la ƒe mɔ si le kpuie wu nye `zfnd/zebra` Docker image, si wotsɔ gaɖoƒe kple RPC port da ɖe environment variables me ([Book: Nukuku kple Zebra le Docker](https://zebra.zfnd.org/user/mining-docker.html)). Aɖaŋu si le afisia nye Book ƒe aɖaŋu kple trɔtrɔ ɖeka: Eda RPC port ɖe host ƒe loopback address ko dzi, eya ta akpaɖeɖe bubuwo mate ŋu axɔe o.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Esia dzea Mainnet node gɔme, da P2P port (8233) ɖe Docker host dzi, eye wòwɔa be wòɖe asi na host la ko be wòaxɔ RPC port (8232). Zã nu sia be nàɖe cookie la:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Lé `0.0.0.0` ɖe `ZEBRA_RPC__LISTEN_ADDR` me.** Eyae nye gaɖoƒe si Zebra le gbɔna le container la me. Docker ɖoa port si woda la ɖe container ƒe network interface ŋu, eya ta ne Zebra le container la me le `127.0.0.1` dzi la, mekpɔa connection la o, xɔse hã. `127.0.0.1:` si le `-p` ŋgɔ lae ƒea port la xa be wòmagblẽ ɖe network la me o.
- **Book ƒe aɖaŋu** da RPC port ɖe te kple `-p 8232:8232`, si ʋuae ɖe host la ƒe network interface ɖesiaɖe dzi.
- **Ne èdi be yòakpɔ e le Testnet dzi la,** tsɔ `-e ZEBRA_NETWORK__NETWORK="Testnet"` kpe ɖe eŋu, ɖo `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, da `-p 18233:18233` kple `-p 127.0.0.1:18232:18232` ɖe te, eye tsɔ Testnet gaɖoƒe ƒe dzesi na. Mainnet gaɖoƒe ƒe dzesi meɖea asi na Zebra be wòadze egɔme le Testnet o, eye esia hã le afima ke.

Nukula ƒe fetuwo naɖoɖo kple gakotoku kple dɔ wɔwɔ le xle sia ƒe teƒe me o. Gakotoku ƒe akpa la ta la, kpɔ [Zallet](/zcash-tech/zallet).

## Nyaɖoɖo kple dɔwɔwɔ nyuitɔwo

- **Fetu ŋutinya:** Zã akɔntaɖoɖo dɔwɔnuwo (WhatToMine, [minezec.org ƒe akɔntaɖoɖo dɔwɔnu](https://minezec.org/calculator/)). Nɔŋlɔmeawo trɔna kple ZEC ƒe asixɔxɔ, mɔ la ƒe hashrate, kple ɖeɖe ƒe adzɔ. Z15 Pro nye asiŋutsu si wotsɔna zãna fifia le akɔntaɖoɖo ƒe nɔnɔme.
- **ɣaɣla:** Tia unified (`u1…`) gaɖoƒe ƒe dzesiwo kple gaƒuƒoƒo si me account hiã o. Ɖe asi na nuwo ƒe ʋuʋuɖi ƒe fetuwo be woaɖo ɣaɣla enumake. Megazã gaɖoƒe ƒe dzesi ɖeka zi geɖe o.
- **Dedienɔnɔ:** Zã password sesẽ; wɔ 2FA dɔ le gaƒuƒoƒowo/gakotokuwo me. Mègana ame aɖeke wò private keys o. Trɔ ASIC ƒe password siwo wotsɔna zãna.
- **Nyatakakadzraɖoɖo:** Ne shares mele o la, kpɔ firewall, antivirus, alo config si mele dɔ wɔm o. Kpe ɖe forumwo abe [forum.zcashcommunity.com](https://forum.zcashcommunity.com) alo Reddit r/zec ene.
- **Kpɔkpɔ:** Tsɔ ASIC dashboard hashrate sɔ kple gaƒuƒoƒo ƒe hashrate. Bu shares si wogbe alo siwo wòƒu la ŋu. Lé connection ƒe nɔnɔme nyuie.
- **Nutoa ŋu:** Nukuku ƒea ŋusẽ, zã ɖeɖe tso nutoa me ne ate ŋu. Ɣe si dze la, zã ɣe si nukuku ƒea be nàɖe akpa aɖe le adzɔ me.
- **Trɔtrɔwo:** Zcash yi edzi trɔna. Kpɔ official nyatakakadzraɖoƒewo be nànya mɔ la ƒe trɔtrɔwo.

## Axa siwo sɔ kple esia

- [Zcash Gaƒuƒoƒo siwo wotsɔna zãna](/using-zcash/zcash-mining-pools) — gaƒuƒoƒowo ƒe ŋkɔwo kple sɔsɔe
- [Zcash Gaɖoɖo ƒe nɔnɔme](/zcash-tech/zcash-monetary-policy) — gaɖoɖowo ƒe fetu kple gaɖoɖo ƒe ŋkɔɖoɖo
- [Gakotokuwo](/using-zcash/wallets) — tia gakotoku na fetu xɔxɔ
- [Zebra ɣaɣla dzesi ŋɔŋlɔ blibo](/zcash-tech/zebra-full-node) — wɔ node ɖe wò ŋutɔ
- [minezec.org](https://minezec.org/) — ɣaɣla me nukuku ƒe mɔfia (aƒeme, woxɔ, dzraɖoɖo, gaƒuƒoƒowo si me account hiã o)
