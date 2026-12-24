<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

<<<<<<< HEAD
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
=======
# Zcash Nukuku [Mining] Ƒe Mɔfiame: Ale Si Nàge ɖe Nukuku Ƒe Gaƒuƒoƒo [Mining Pool] Ŋu Kple Wò Ŋutɔ Ƒe Mɔ̃nukɔmɔnuwo

Ɖo wò Equihash ASIC (alo GPU si wòle be wòanɔ nuɖoɖo mee) ɖe gaƒuƒoƒo ŋu, ma dɔ la kple nukula bubuwo, eye nàxɔ ZEC fetu si va zi geɖe ɖoɖo ɖe teƒe si nàlala ƒe blia geɖe be wòakpɔ gaɖoɖowo ƒuƒoƒe ɖeka le wò ŋutɔ me.

> **Nuxexlẽ bubu**  
> Ne wòdi ɣaɣla ƒe nyadzɔdzɔ ƒe mɔfiame bubu si wɔna ɖe aƒeme nukuku ŋu (si ƒo 240 V dzi kple ale si woate ŋu awɔ dɔ kple dzodzo), gaƒuƒoƒowo si me akɔnt me le o / KYC-free, ɣaɣla fetuwo, nukuku si woawɔ na wò, kple hashrate ƒe dodo le agbe me la, kpɔ [minezec.org](https://minezec.org/). Eyae nye hame ƒe nuɖeɖefia si le eɖokui ƒe mɔ dzi.

## TL;DR

* Zcash zãna [Equihash](/zcash-tech/equihash) dɔwɔ ƒe ɖaseɖigbalɛ [proof of work]. ASICwo nye network la ƒe ŋusẽtɔwo, eyata GPUwo nye na ame siwo katã yɔe be woawɔe ɖe woƒe dzidzɔ me kple dodokpɔ.
* Wò ŋutɔ nukuku mekpena gaɖoɖowo ƒuƒoƒe zi geɖe o ne wòƒe mɔ̃nukɔmɔnu sue. Gaƒuƒoƒo la tsɔa hashrate ƒu eye wòana wò gaƒuƒoƒe le gaɖoɖowo ƒuƒoƒe siawo katã si wòkpɔ me.
* Nusi atọ koe wòhia: Zcash gakotoku [wallet] gaɖoƒe ƒe dzesi [address] na fetuwo, nukuku ƒe mɔ̃nukɔmɔnuwo, kple nukuku ƒe software (alo ASIC ƒe ɖoɖowo ƒuƒopé [dashboard] si le eme).
* Tia unified (`u1…`) gaɖoƒe ƒe dzesiwo na ɣaɣla [shielded] fetuwo afi si gaƒuƒoƒo la de mɔ na wo. Ɖe nuwo ƒe ʋuʋuɖi [transparent] fetuwo ɣaɣla enumake.
* Gaƒuƒoƒowo ƒe vovototoe nye adzɔ [fee] (zi geɖe 0–3%), fetu ƒe mɔnu (PPLNS, PPS+, TIDES, kple bubuwo), fetu si wòate ŋu axɔ le gɔmedzedze, ɣaɣla ƒe deɖe eme, kple server ƒe teƒe.
* Kpɔ dzidzɔƒe le ŋgɔ: elektrik ƒe asi, mɔ̃nukɔmɔnu ƒe asi, kple ZEC ƒe asi wɔnɛ be nukuku ate ŋu akpɔ fe alo o.
* Mɔ si le ŋgɔ wu: Ɖu wò ŋutɔ Zebra alo [Zakura](/zcash-tech/zakura-node) ɣaɣla dzesi ŋɔŋlɔ [node] eye nàwɔ nukuku ɖe eƒe `getblocktemplate` RPC ŋu.

## Gɔmedzedze Ƒe Nuxexlẽ

Nukukue wɔna be Zcash gaɖoɖowo ƒuƒoƒe [blocks] yeye nadzɔ. Nukulawo doa du be woaɖe Equihash nuxaxa ƒe fifi me; ame si kpɔ ɖoɖo si le nyateƒe me gbãna la tsɔa gaɖoɖowo ƒuƒoƒe si kplɔe ɖo eye wòxɔa gaɖoɖowo ƒuƒoƒe ƒe fetu. Ne hashrate si nètɔ na la sɔ gbɔ la, nàkpɔ dziɖuɖu zi geɖe, gake le egbe ƒe network la ŋu la, aƒeme rig ɖeka maɖu dzi le eɖokui me zi geɖe o.

Nukuku ƒe gaƒuƒoƒo trɔe. Gaƒuƒoƒo la nana dɔ ƒe akpa suewo nukula ɖe sia ɖe, si woayɔ be shares. Share si woaxɔ ɖe asi ɖe sia ɖe fia be nètɔ hashrate. Ne ame aɖeke le gaƒuƒoƒo la me kpɔ gaɖoɖowo ƒuƒoƒe la, woma fetu la ɖe shares nu, eye woaɖe fetu na wò le eɖokui me ne wòƒe balance va va yi gaƒuƒoƒo la ƒe fetu si wòate ŋu axɔ le gɔmedzedze la nu.

Ɖoɖo la ƒe akpa atɔe nye esiwo woaɖe fia le afisia ƒe afɔɖeafɔ me:

1. Gakotoku gaɖoƒe ƒe dzesi na fetuwo ƒe xɔxɔ.
2. Mɔ̃nukɔmɔnuwo: Equihash ASIC (GPUwo koe nye na dzidzɔ kple dodokpɔ).
3. Gaƒuƒoƒo (akɔnt alo akɔnt-manɔmee ƒe mɔwo li).
4. Nukuku software si woɖo ɖe gaƒuƒoƒo la ƒe stratum server ŋu, kple `YOUR_ADDRESS.WORKER_NAME` abe zãla ƒe ŋkɔ ene.
5. Kpɔkpɔ: shares si woaxɔ, hashrate, xɔtɔtɔ, kple balance si menɔ fetu me o.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Gɔmedzedze

<<<<<<< HEAD
Zcash (ZEC) nye ga si zãa ɣaɣla, eye wòzãa Equihash proof-of-work ƒe algorithm le nukuku me. Nukuku Zcash me la, wozãa mɔ̃ ƒe ŋusẽ be woɖo mathematical nyabiase sesẽwo ŋu, woate gaɖoɖowo ŋu, eye wòatsɔ dɔ wɔe na mɔ̃ la, le ZEC ƒe fetuwo te. Mɔ̃ la ƒe sesẽ si le edzi ta la, nukuku ɖeka ko mekpɔa gaɖoɖowo ƒe ƒuƒoƒe o, eye wòkpɔa nukuku ƒe gaƒuƒoƒo me kpekpeɖeŋu geɖe na ame siwo le dɔ wɔm. Gaƒuƒoƒo me kpekpeɖeŋu kple wò hashrate la kple bubuwo ƒe hashrate ƒuƒoƒo la nye mɔ nyui si wòato dzi be nàxɔ fetuwo ɖesiaɖe.

Kpeɖeŋu sia ɖo ŋku nukuku Zcash kple wò ŋutɔ ƒe dɔwɔnuwo. ASICs ɖe ŋusẽ ƒu geɖe wu GPUwo. Ɖo profitability la kpɔ kple dɔwɔnu aɖe abe [WhatToMine](https://whattomine.com/) alo [minezec.org ƒe calculator](https://minezec.org/calculator/) ene, elabena ʋu ƒe asixɔxɔ, dɔwɔnuwo ƒe asixɔxɔ, kple ZEC ƒe asixɔxɔ la katã trɔa nu si wòkpɔ. Nukuku mekpɔa ga vɛ na ame sia ame o; di dukɔa ƒe sewo kple ʋu ƒe asixɔxɔ le wò nɔƒe.
=======
Zcash (ZEC) nye crypto currency si ɣaɣla [privacy] le xɔse dzi, eye wòzãna Equihash proof-of-work algorithm na nukuku. Zcash nukuku fia be wòazãa computer ƒe ŋusẽ be wòaɖe matematiki ƒe nuxaxa siwo mekpɔa ɖo o, aɖe gaɖoɖowo [transactions] ƒe nyateƒe, eye wòaɖo network la ŋusẽ, be wòaxɔ ZEC fetuwo. Network la ƒe kuxi le dzedze ŋutɔ ta la, mefia be ame geɖe wɔ wò ŋutɔ nukuku o. Ge ɖe nukuku ƒe gaƒuƒoƒo ŋu nye mɔ nyuitɔ si wòato akpɔ fetu si va zi geɖe, to wòƒe hash power ƒe tsɔtsɔ kple ame bubuwo ta.

Mɔfiame sia ɖe ŋku ɖe Zcash nukuku kple wò ŋutɔ ƒe mɔ̃nukɔmɔnuwo. ASICwo wɔ dɔ nyuie wu GPUwo ŋutɔ. Kpɔ dzidzɔƒe kple dɔwɔnu aɖe abe [WhatToMine](https://whattomine.com/) alo [minezec.org calculator](https://minezec.org/calculator/) ene, elabena elektrik ƒe asi, mɔ̃nukɔmɔnu ƒe asi, kple ZEC ƒe asi katã trɔa emetsonu. Nukuku mate ŋu akpɔ fe na ame sia ame o; nadi nya tso wòƒe nutowo ƒe sewo kple ŋusẽ ƒe asiwo ŋu.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Gaɖoɖowo ƒuƒoƒe ƒe ɣeyiɣi kple fetuwo

<<<<<<< HEAD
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
=======
NU7 wɔ ZIP 218 dɔ, si ƒe emenye be woatrɔ gaɖoɖowo ƒuƒoƒe ƒe ɣeyiɣi si wole be woakpɔ la tso sekondi 75 yi sekondi 25 (gaɖoɖowo ƒuƒoƒe 3,456 le ŋkeke ɖeka me) eye wòɖo gaɖoɖowo ƒuƒoƒe ƒe subsidy ɖe 0.52083333 ZEC. Le subsidy sia ƒe me la, 80% yia nukula la gbɔ (~0.4167 ZEC), 12% yia gaƒeɖeviwo ƒe fund si woakplɔ dzi, eye 8% yia Zcash Community Grants gbɔ. Ŋkeke ɖeka ƒe gaƒeɖe nɔa abe ale si nènɔe do ŋgɔ na NU7 ene, elabena gaɖoɖowo ƒuƒoƒe va va zi atọ sɔ wu. Fetu ƒe afãmama [halving] ƒe ɣeyiɣi nye gaɖoɖowo ƒuƒoƒe 5,040,000. Kpɔ [Zcash Monetary Policy](/start-here/zcash-monetary-policy) na ɖoɖo blibo la.

Na nukula aɖe la, esia fia be gaɖoɖowo ƒuƒoƒe kple gaƒuƒoƒo ƒe shares va va zi geɖe, kple fetu sue ɖe sia ɖe. Wòƒe ŋkeke sia ŋkeke ƒe fetu ƒe akpa si wòlala la va ade ɖe wòƒe hashrate sɔ kple network blibo la ŋu.

## Nusiwo Wòhia

### Mɔ̃nukɔmɔnuwo

**ASIC Nukuku (woade ŋu):**

- Equihash-compatible ASICwo abe Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) alo Z15-series ƒe units siwo do ŋgɔ ene.
- Egbe ƒe Equihash ASICwo siwo le size blibo me hiaa 200–240 V circuit si wode ɖe wo ŋutɔ (ene abe dryer outlet ene). Ɖo ɖe load si akpɔ yi ɣe sia ɣe kple elektrik ƒe ɖoɖo nyuitɔ ŋu.
- Mɔ̃nukɔmɔnu siawo ŋua ado (~75 dB) eye woawɔ dzodzo geɖe. Wosɔ na teƒe si wode ɖe wo ŋutɔ ŋu abe garage, dɔwɔƒe, alo gota ene. Woate ŋu azã dzodzo la na aƒe ƒe xɔtɔtɔ le ɣeyiɣi siwo me fafa le o.
- Ƒle tso teƒe si woaxɔ seɖeɖe na me. Aƒeme units sue siwo ŋusẽ me sɔ o le dzodzɔ me; kpɔ woƒe specs nyuie hafi nàƒle.

**GPU Nukuku (na dzidzɔ / dodokpɔ koe):**

- NVIDIA alo AMD GPUwo siwo ƒe VRAM le GB 4 alo wu (abe RTX 3060 alo nusi si sɔ kplee ene).
- Woƒe dɔwɔ ƒe ŋusẽ me sɔ kple ASICwo o. Rig siwo me GPU geɖe le ate ŋu akpɔ hashrate sue, gake womeate ŋu akpa fe ƒe dzidzɔ o.
- Ehia motherboard si sɔ, PSU si ŋusẽ le, kple fafa nyuitɔ.

**Le gbogbogbo me:** Internet si tsitotsito le kple computer na ɖoɖo/kpɔkpɔ. ASICwo le ŋusẽ na network la.

### Software

- **Operating System:** Windows 10/11 alo Linux (Ubuntu nye si wòanye nyuitɔ na tsitotsito).
- **Nukuku Software:**
  - Na ASICwo: Zã manufacturer la ƒe firmware/ɖoɖowo ƒuƒopé si le eme (abe Bitmain ƒe web interface ene).
  - Na GPUwo: lolMiner (de mɔ na AMD/NVIDIA), GMiner, alo miniZ (si ɖe ŋku ŋutɔ ɖe NVIDIA ŋu). Ɖe wo tso GitHub repos siwo le nyateƒe me (abe github.com/Lolliedieb/lolMiner-releases ene).
- **Gakotoku:** Zcash gakotoku na fetuwo ƒe xɔxɔ. Esiwo woade ŋu:
  - Ɣaɣla / unified: ZODL Wallet, Zingo (Mobile/Desktop), Zkool (mobile/desktop).
  - Tia unified gaɖoƒe ƒe dzesi (`u1…`) na ɣaɣla fetuwo afi si gaƒuƒoƒo la de mɔ na wo.
  - Nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesiwo (`t1…`) le bɔbɔe, gake ɣaɣla me le wo me o — ɖe wo ɣaɣla enumake.
  - Ɖe wo tso [wallets](/using-zcash/wallets). Dzra wò seed phrase ɖe teƒe dedie.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Nusi Bubuwo

<<<<<<< HEAD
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
=======
- **Elektrik:** Bia asiwo nyuie. Z15 Pro ɖea ~2.8 kW ɣe sia ɣe.
- **Antivirus:** Ɖe eƒe dɔwɔwɔ ɖa le ɖoɖo ƒe ɣeyiɣi me, elabena ate ŋu awɔ be wòakpɔ miners abe nu vɔ̃wo ene.
- **Ŋkuɖoɖo ɖe ɣaɣla ŋu:** Ga si woakuku ye la meƒleƒle ƒe ŋutinya aɖeke mele ɖoɖonu [on-chain] o. Dzesi siwo meva tso ɖoɖonu me o (mɔ̃nukɔmɔnu ƒe ƒleƒle ƒe records, elektrik ƒe bills, IP address na gaƒuƒoƒo la) ate ŋu anɔ anyi hã. Tia gaƒuƒoƒo si me akɔnt me le o kple ɣaɣla fetuwo ne wòate ŋu.

## Mɔfiame Ƒe Afɔɖeafɔ Na Geɖe Nukuku Ƒe Gaƒuƒoƒo Ŋu

### Afɔ 1: Ɖo Wò Zcash Gakotoku

1. Ɖe gakotoku aɖe eye nàɖoe tso Zcash ƒe official website [wallets](/using-zcash/wallets).
2. Wɔ gakotoku yeye eye nàdzra wò seed phrase ɖe teƒe dedie.
3. Wɔ gaɖoƒe ƒe dzesi na xɔxɔ. Tia unified (`u1…`) gaɖoƒe ƒe dzesi na ɣaɣla fetuwo ne gaƒuƒoƒo la de mɔ na e. Ŋlɔe ɖi.
4. Ne èzãa nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesi (`t1…`), zãe na nukuku ko eye nàɖe ga la ɣaɣla enumake.

### Afɔ 2: Dzra Wò Mɔ̃nukɔmɔnuwo Ɖo
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

**Na ASICs:**

<<<<<<< HEAD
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
=======
1. Ɖe ASIC la ɖe 200–240 V power circuit si sɔ kplee kple Ethernet ŋu.
2. Di eƒe IP address kple network scanner alo manufacturer la ƒe dɔwɔnu.
3. Ge ɖe web dashboard la me (credentials si wode ɖe gɔme zi geɖe nye root/root — trɔ wo).

**Na GPUwo (na dzidzɔ koe):**

1. Ɖo GPUwo ɖe wò PC me eye nàtrɔ drivers wo (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Na wòakpɔ ŋusẽ wu ne nènya nusi nèle wɔm (zã MSI Afterburner na tsitotsito; ɖo ŋku ɖe +100-200 core clock, -500 memory na dɔwɔ nyuitɔ ŋu).

> **Nuxlɔ̃:** Kpɔ be yaa nava le teƒe la me nyuie. Nukuku wɔa dzodzo geɖe. Dze egɔme kple sue be nàwɔ dodokpɔ.

### Afɔ 3: Tia Eye Nàge Ɖe Nukuku Ƒe Gaƒuƒoƒo Ŋu

Nukuku ƒe gaƒuƒoƒowo maa dɔ la eye woama fetuwo ɖe hashrate si nètɔ nu. Tia wo tso adzɔ (zi geɖe 0–3%), fetu ƒe mɔnu, fetu si wòate ŋu axɔ le gɔmedzedze, ɣaɣla/unified ƒe deɖe eme, server ƒe teƒe (latency si le sue), wɔnuku, kple be akɔnt alo KYC hia.

**Gaƒuƒoƒowo si hame la zãna.** Adzɔwo, fetu ƒe gɔmedzedze, kple sewo trɔna — kafui wo ɖe gaƒuƒoƒo ɖe sia ɖe ƒe site dzi:

- **2Miners** (zec.2miners.com): ~1% adzɔ, PPLNS (wò ŋutɔ nukuku ƒe mɔ li), registration mehia o.
- **F2Pool** (zec.f2pool.com): PPS+ ƒe mɔnu, coin geɖe ƒe deɖe eme.
- **ViaBTC** (zec.viabtc.com): PPS+/PPLNS ƒe mɔwo, servers le xexeame blibo.
- **AntPool** (zec.antpool.com): Bitmain-associated, sɔ na ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Zcash nukuku ƒe gaƒuƒoƒo si Foundry Digital wɔ na ame siwo wɔ dɔ kple ga geɖe. Ezãna PPLNS fetuwo, eye wòtsɔ fetu ƒe kpɔkpɔ si le ʋuʋuɖi me kple enterprise ƒe kpekpeɖeŋu na. Esɔ ŋutɔ na institutional kple ASIC nukulawo siwo le scale gã me; akɔnt ƒe verification hia.
- **Luxor**: Gaƒuƒoƒo si wòxɔ seɖeɖe le kple FPPS ƒe mɔwo.
- **Sovright** (mining.sovright.com): Zcash gaƒuƒoƒo si woatu ɖe Stratum V2 ŋu, si woana abe public testnet ene. ZEC fetu si le agbe me mele o haɖe, eyata zãe abe mɔ si nàto ado wò ɖoɖo kpɔ ene, menye be nàxɔ fe o. Kpɔ akpa si woɖe de ete me le afisia na nyawo.
- Bubuwo: Kryptex Pool, Sluicey, kple akɔnt-manɔmee ƒe mɔ suewo.

Na directory si ɣaɣla le xɔse dzi si ƒo gaƒuƒoƒowo si me akɔnt / KYC me le o do ŋgɔ (si ƒo mɔwo siwo me shielded coinbase alo `u1` fetuwo le), kpɔ [minezec.org/pools](https://minezec.org/pools/). Tia gaƒuƒoƒo suewo ne wòate ŋu, be nàkpe ɖe ha nuɖo agni [decentralized] ŋu. Kafui stratum endpoints si le egbe, adzɔwo, kple fetu ƒe sewo ɣe sia ɣe le gaƒuƒoƒo la ŋutɔ ƒe site dzi.

1. Yi gaƒuƒoƒo la ƒe website dzi (alo ɖo ŋku stratum address na gaƒuƒoƒowo si me akɔnt me le o).
2. Wɔ akɔnt ne ehiã, alo zã wò gakotoku ƒe gaɖoƒe ƒe dzesi ko.
3. Tsɔ wò Zcash gakotoku gaɖoƒe ƒe dzesi de eme na fetuwo.
4. Ŋlɔ ɖi gaƒuƒoƒo la ƒe stratum server kple port na wòƒe region.

### Afɔ 4: Ɖe Eye Nàɖo Nukuku Ƒe Software

**Na ASICwo (kpɔɖeŋu: Bitmain Antminer):**

1. Ge ɖe web dashboard la me.
2. Yi Miner Configuration.
3. Tsɔ gaƒuƒoƒo ƒe nyawo de eme:
   - URL: `stratum+tcp://zec.2miners.com:1010` (alo endpoint si gaƒuƒoƒo la de asi)
   - Username: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Password: `x` (alo ale si gaƒuƒoƒo la ƒo nu)
4. Dzra eye nàga wɔe.

**Na GPUwo (kpɔɖeŋu: lolMiner):**
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

<<<<<<< HEAD
Trɔ `YOUR_WALLET_ADDRESS` ɖe wò ZEC address dzi eye nàɖo worker ƒe ŋkɔ. Zã regional servers ne wo li (e.g. `eu.zec.2miners.com:1010`).

**Na software bubuwo (e.g. GMiner):**
=======
Trɔ `YOUR_WALLET_ADDRESS` kple wò ZEC gaɖoƒe ƒe dzesi eye nàɖo worker ƒe ŋkɔ. Zã region ƒe servers ne woawɔ wo (kpɔɖeŋu, `eu.zec.2miners.com:1010`).

**Na software bubuwo (kpɔɖeŋu, GMiner):**
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

<<<<<<< HEAD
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
=======
**Dodokpɔ:** Wɔe na minuti 10–15; kpɔ console la me be shares si woaxɔ kple hashrate le.

### Afɔ 5: Dze Nukuku Gɔme Eye Nàkpɔe

1. Ɖo miner la dzi: wòado ɖe gaƒuƒoƒo la ŋu eye wòadze shares ƒe ɖoɖo gɔme.
2. Kpɔe to:
   - Pool dashboard (di kple gakotoku gaɖoƒe ƒe dzesi na gaƒuƒoƒowo si me akɔnt me le o): hashrate, balance si menɔ fetu me o, kple stats.
   - Software console alo ASIC dashboard: vodada, xɔtɔtɔ (kpɔ be wòle manufacturer ƒe limits me).
   - Dɔwɔnuwo [tools]: Zã HiveOS alo SimpleMining OS na rig ƒe kpɔkpɔ le didime.
3. Fetuwo: Gaƒuƒoƒo geɖe ɖea fetu le eɖokui me ne nèva ɖo gɔmedzedze la nu (kpɔɖeŋu, 0.05 ZEC). Kpɔ gaƒuƒoƒo la ƒe sewo.

### Kpɔkpɔ Na Foundry Zcash Pool

Na Foundry Zcash Pool ƒe zãlawo:

- Kpɔ miner ƒe dɔwɔwɔ to Foundry pool dashboard la dzi.
- Kpɔ:
  - Workers siwo le dɔ wɔm
  - Hashrate si woɖe fia
  - Shares si woaxɔ
  - Fetu si wòate ŋu alala
  - Fetu ƒe nɔnɔme

Elabena Foundry zãna PPLNS reward model, nukuku ƒe fetuwo de ɖe shares si nètɔ le gaƒuƒoƒo la ƒe reward window me ŋu, menye hashrate si le enumake ko o.

Kpɔkpɔ ƒe mɔ siwo woade ŋu:

- Sɔ ASIC dashboard ƒe hashrate kple Foundry ƒe hashrate si woɖe fia.
- Kpɔ rejected shares, stale shares, alo kpekpeɖeŋu ƒe dodoɖo si me tsitotsito mele o.
- Lé network ƒe kpekpeɖeŋu ɖe te, elabena ɣeyiɣi si mɔ̃nukɔmɔnu la mele dɔ wɔm me la ɖea shares si wòadɔ kple fetu si wòate ŋu akpɔ dzi.

## Mɔ Bubuwo Si Wòato Akpɔ Hashrate

- **Nukuku si woawɔ na wò:** Wòe nye mɔ̃nukɔmɔnu la ƒe tɔ; facility aɖe kpɔa elektrik, fafa, eye zi geɖe repairs hã. Wòe hã tia gaƒuƒoƒo la kple fetu ƒe gaɖoƒe ƒe dzesi. Kpɔ [minezec.org hosted mining](https://minezec.org/hosting/).
- **Hashrate ƒe dodo:** Ɖe Equihash hashrate le marketplace aɖe me eye nàɖoe ɖe gaƒuƒoƒo aɖe ŋu. Mɔ̃nukɔmɔnu aɖeke mele be nàkpɔ o, gake asiwo ate ŋu akpɔ dzi ɖe fetuwo wu eye asiwo trɔna. Kpɔ [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Testnet Pool Kple Relay Network

Sovright (sovright.com) wɔa Stratum V2 nukuku ƒe gaƒuƒoƒo kple gaɖoɖowo ƒuƒoƒe ƒe relay network si le eɖokui ƒe mɔ dzi. Woƒe dɔwo vovoa, eyata woɖe wo fia le eme vovo le afisia.

### Nukuku Ƒe Gaƒuƒoƒo (mining.sovright.com)

Sovright ƒe gaƒuƒoƒo la le public Zcash testnet (NU6, Stratum V2) dzi, menye mainnet o. Testnet la meɖea ZEC si le agbe me o. Zãe be nàdo wò miner ƒe configuration kpɔ, menye be nàxɔ fe o.

- Akɔnt mehia o hafi nàdze gɔme. Ɖo CPU alo ASIC Equihash miner ɖe gaƒuƒoƒo la ŋu eye wòƒe shares ado go le dashboard si le agbe me dzi.
- Sovright hã ɖea open source Stratum V2 proxy ɖe go na nukulawo siwo di be woatia wo ŋutɔ ƒe gaɖoɖowo ƒuƒoƒe templates ɖe teƒe si woaxɔ gaƒuƒoƒo la ƒe dɔwo ko:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

<<<<<<< HEAD
  Ɖo wò miner la ɖe proxy la ŋu, menye gaƒuƒoƒoa ŋutɔe ŋu o:
=======
  Ɖo wò miner ɖe proxy la ŋu ɖe teƒe si nàɖoe ɖe gaƒuƒoƒo la ŋu tẽ:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

<<<<<<< HEAD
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
=======
  kple worker ƒe ŋkɔ abe `yourname.rig1` ene.

- Sovright ƒe transparency page gblɔ be "include all" policy le eŋu na ɣaɣla gaɖoɖowo, sɔ kple gaƒuƒoƒo aɖewo siwo filtɛra wo ɖa o. Gaɖoɖowo ƒuƒoƒe sia ɖe sia ɖe xɔa attestation si woasina be ame aɖeke nate ŋu akpɔ policy la ɖe eɖokui me.
- Wɔ akɔnt le mining.sovright.com (Google alo email sign in) be nàkpɔ wò ŋutɔ ƒe workers ɖe teƒe si nàkpɔ sample dashboard ƒe data o.

### Relay Network (relay.sovright.com)

Sovright hã wɔa public gaɖoɖowo ƒuƒoƒe ƒe relay network le Zcash mainnet dzi. Ne gaƒuƒoƒo aɖe kpɔ gaɖoɖowo ƒuƒoƒe, ale si gaɖoɖowo ƒuƒoƒe ma va ɖo network la ƒe akpa bubuwo gbɔ kaba la wòaɖo be woakpɔe abe orphan ene zi aleke, si fia be wòxɔ dodoɖo ƒe du la me eye fetu si ta wòwɔ dɔ la bu. Relay la tsɔa gaɖoɖowo ƒuƒoƒe do go le regions ene me to compact block relay kple forward error correction.

Public dashboard la fia emetsonu la le agbe me: regions siwo relay la ɖo kple wo kpɔa gaɖoɖowo ƒuƒoƒe yeye le ɣeyiɣi si le afã ƒe ɣeyiɣi si plain peer to peer gossip hia wu me, eye dashboard la kpɔa network la ƒe orphan rate si le agbe me.

Esia nye mɔ̃nukɔmɔnu na pool operators, menye na nukula ɖeka ɖeka o. Sovright ƒe open source mining-infra repository ɖea submitblock relay gateway aɖe ƒe mɔfia ɖe go na gaɖoɖowo ƒuƒoƒe si woakpɔ ɖeɖo geɖe ɖe mesh la me kaba wu native P2P. Be nàdo ɖe eme, va kple Sovright tẽ (support@sovright.com) na relay peer addresses kple auth key.

## Nukuku wɔwɔ ɖe wò ŋutɔ ƒe Zebra ɣaɣla dzesi ŋɔŋlɔ dzi

Nu siawo katã siwo le eteƒe afima la fia wò nukula ɖe ame bubu ƒe gaƒuƒoƒo dzi. Mɔ bubu la nye be nàwɔ ɣaɣla dzesi ŋɔŋlɔ wò ŋutɔ eye nàna wò nukuku wɔwɔ ƒe mɔɖeɖe nadiae bia dɔe. Esi zcashdtso 18 July 2026 la, esia fia be [Zebra](/zcash-tech/zebra-full-node), si nye ɣaɣla dzesi ŋɔŋlɔ si ƒe nya le akpa sia me.

Zebra ƒe dɔ nye sue eye wòɖe ŋkeke: ewɔ gaɖoɖowo ƒuƒoƒe ƒe kpɔɖeŋuwo eye wòxɔ gaɖoɖowo si woɖo ɖe eteƒe le eƒe RPC ƒe mɔ dzi. Wɔwɔ ƒe dɔa le nukuku wɔwɔ ƒe mɔɖeɖe siwo wɔe, eye fetu mawo mama na nukula geɖewo nye gaƒuƒoƒo ƒe mɔɖeɖe ƒe dɔ. Ne nukuku wɔwɔ ɖeka akpɔ gaɖoɖowo ƒuƒoƒe aɖe la ɖe eƒe ha ƒe hash rate ƒe akpa si wòle la dzi, si akpa sia megblɔ be yeana akɔnta na o. Esiae ta be nuƒoƒo si le axa sia ƒe gɔmedzedze la mede asixɔ nukuku wɔwɔ ɖeka na zãlawo katã o.

Afɔɖeɖewo ɖo Zebra Book ƒe axa eve dzi, [Nukuku wɔwɔ Zcash kple Zebra](https://zebra.zfnd.org/user/mining.html) kple [Nukuku wɔwɔ kple Zebra le Docker](https://zebra.zfnd.org/user/mining-docker.html), abe ale si wonɔ le 8 October 2026 ene. Kiyi ƒe ŋkɔwo kple woƒe gɔmedze ƒe ɖoɖowo trɔna le release vovovowo dome, eyata kpɔ Book la dzi hafi nàɖo wò ɖokuɖoku ɖe ɖeka dzi.

### Ðo gaɖoƒe ƒe dzesi si axɔ fetu la

Wɔ config faɛle kple gɔmedze ƒe ɖoɖowo, eye emegbe nàtrɔe:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

<<<<<<< HEAD
Nukula ƒe gaɖoƒe ƒe dzesi hiã ([Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)):
=======
Nukula ƒe gaɖoƒe ƒe dzesi hiã ([Book: Nukula ƒe gaɖoƒe ƒe dzesi](https://zebra.zfnd.org/user/mining.html#miner-address)):
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

<<<<<<< HEAD
Zebra xɔ transparent P2PKH alo P2SH gaɖoƒe ƒe dzesi, Sapling gaɖoƒe ƒe dzesi, alo Unified Address. Ne Unified Address la le xɔxɔ la eve wu la, Book gblɔ be Zebra ɖeaɖoɖo nɛ xɔxɔ ɖeka ko, "wòdi Orchard gbã, emegbe Sapling, eye emegbe transparent".

Optional key eve aɖe nàtsɔ de `[mining]` ƒe section ma me:

| Key | Nu si wòwɔna | Mɔxexe |
|---|---|---|
| `extra_coinbase_data` | Tsɔ tag si ame katã kpɔna, abe pool ƒe ŋkɔ ene, kpe ɖe coinbase input si le gaɖoɖo siwo katã nèku me, le Zebra ƒe marker ŋgɔ ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Ne wòɖo edzi la, "Zebra meɖoa dɔgã o" |
| `miner_memo` | Tsɔ ɣaɣla memo kpe ɖe fetu ƒe output ŋu. Le `extra_coinbase_data` ŋutɔ̃ la, ame katã mekpɔna: ame si le nukpɔsafui na gaɖoƒe si xɔe la ko ate ŋu axlẽe ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Wòwɔa dɔ ne fetu la yia ɣaɣla xɔxɔ dzi ko. Ne gaɖoƒe ƒe dzesi la le transparent la, "wòwɔa naneke o, eye womegblɔ naneke o" |

### ʋu RPC port la

Nukuku software ƒoa nu kple Zebra to JSON-RPC dzi, si nɔa ɖi va se ɖe esime nàna eƒe mɔɖeɖe be wòakpɔɖe ŋu ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):
=======
Zebra xɔ nuwo ƒe ʋuʋuɖi P2PKH alo P2SH gaɖoƒe ƒe dzesi, Sapling gaɖoƒe ƒe dzesi, alo Unified Address. Na Unified Address si me xɔlawo ƒe gaɖoƒe geɖe le la, Book la gblɔ be Zebra xɔga na xɔla ɖeka ko, "ewɔ ŋgɔ na Orchard, emegbe Sapling, emegbe nuwo ƒe ʋuʋuɖi".

Kiyi eve si menye be wòate ŋu akpɔ o la le `[mining]` ƒe akpa ma ke me:

| Kiyi | Nu si ewɔ | Ɖoƒe |
|---|---|---|
| `extra_coinbase_data` | Ekpe ɖe dzesi si ame katã ate ŋu akpɔ, abe gaƒuƒoƒo ƒe ŋkɔ ene, ɖe gaɖoɖowo ƒuƒoƒe sia sia si nèku la ƒe coinbase ƒe nɔnɔme ŋu, Zebra ƒe dzesi ŋgɔ ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | byte 86. Ne wòwu esia nu la, "Zebra gbe be yeageɖe dɔ gɔme" |
| `miner_memo` | Etsɔ ɣaɣla nya kpui kpe ɖe fetu ƒe nunana ŋu. To vovo na `extra_coinbase_data`, menye be ame katã ate ŋu akpɔe o: ame si si nukpɔsafui le na xɔxɔ gaɖoƒe ƒe dzesi la ko ate ŋu axlẽe ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | byte 512. Ewɔ dɔ ne fetu la yi ɖe ɣaɣla xɔla aɖe ko gbɔ. Kple nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesi aɖe la, "ewɔ abe menye nu aɖeke o ene" |

### Ʋu RPC ƒe ʋɔtru la

Nukuku wɔwɔ ƒe mɔɖeɖewo ƒoa nu kple Zebra to JSON-RPC me, si menɔa dɔ o va se ɖe esi nàna gaɖoƒe ƒe dzesi nɛ be wòase to eme ([Book: RPC ƒe akpa](https://zebra.zfnd.org/user/mining.html#rpc-section)):
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

<<<<<<< HEAD
8232 nye RPC port si wòle Mainnet dzi zi geɖe. `127.0.0.1` na be port la nàkpɔ le dɔwɔnu ɖeka ko dzi.

Tso Zebra 2.0.0 me la, cookie ɖoa RPC port la ŋu, ale si zcashd zãna. Zebra ŋlɔa cookie la esime RPC endpoint la dze, eye wòtsrɔ̃e le ɖoɖo vɔ me. Le default me la, file la le Zebra ƒe cache directory me, abe `/home/user/.cache/zebra/.cookie` le Linux ene, eye wòxɔa nya ɖeka:
=======
8232 nye RPC ƒe ʋɔtru si wozãna le Mainnet dzi. `127.0.0.1` wɔ be ʋɔtru la nakpɔ mɔ le mɔ̃ si ke dzi ko.

Tso Zebra 2.0.0 me la, cookie doa ɣɔɣlɔ na RPC ƒe ʋɔtru la, mɔ si sɔ kple esi zcashd zã. Ne RPC ƒe teƒe gɔme la, Zebra ŋlɔa cookie la eye wòtutuae le dɔƒeɖeɖe me. Le gɔmedze me la, faɛle la nɔa Zebra ƒe cache ƒe teƒe, abe `/home/user/.cache/zebra/.cookie` le Linux dzi ene, eye dzesi ɖeka ko le eme:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```text
__cookie__:PASSWORD
```

<<<<<<< HEAD
`rpc.cookie_dir` trɔa file la ƒe teƒe. `rpc.enable_cookie_auth = false` ɖea ɖoɖo la ɖa, eye ekema RPC port la ƒe ŋuɖoɖo ɖeka hã li o: Nu sia nu si ate ŋu akpɔ port la la ate ŋu awɔ dɔ na eya.

### Ɖe Zebra dɔ me eye nàɖe mɔ be eƒe sync nawɔ vɔ
=======
`rpc.cookie_dir` trɔ faɛle la ƒe teƒe. `rpc.enable_cookie_auth = false` tsa mɔkpɔkpɔ la, eye eƒe mɔ nu la, nyagblɔɖeɖe ƒe mɔ ɖeka pɛ si le RPC ƒe ʋɔtru la si: nu sia nu si ate ŋu ava ʋɔtru la gbɔ ate ŋu ayɔe.

### Gbegbe Zebra eye nàna wòawɔ sync
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
zebrad
```

<<<<<<< HEAD
Zebra xɔa config la tso teƒe si wòle le default me. Zã `-c /path/to/zebrad.toml` be nàzã file bubu. Lala va se ɖe sync la ƒe vɔvɔ̃. Log la ɖea `sync_percent=100.000%` fia ne ewo ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) ɖo nyawo ɖe hardware kple disk space ŋu.
=======
Zebra xlẽa config la tso teƒe si woɖo daɖi la. Zã `-c /path/to/zebrad.toml` be nàzã faɛle bubu. Lala va se ɖe esi sync la nu va yi. Log la fiaa `sync_percent=100.000%` ne wòwu enu ([Book: Zebra wɔwɔ](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Ɣaɣla dzesi ŋɔŋlɔ blibo](/zcash-tech/zebra-full-node) ƒo nu tso hardware kple disk ƒe teƒe ŋu.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Ɖo kpɔe kple getblocktemplate

<<<<<<< HEAD
`getblocktemplate` nye dɔ si nukuku software wɔna be yeaxɔ dɔwɔwɔ, eya ta enye mɔ si bɔbɔe wu be nàte kpɔe ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Tsɔ cookie file la ƒe nyawo ɖo teƒe `__cookie__:PASSWORD`:
=======
`getblocktemplate` nye yɔyɔ si nukuku wɔwɔ ƒe mɔɖeɖe wɔna be yeaxɔ dɔ, eyata enye mɔ tsɔwu kpɔkpɔ ([Book: Ɖoɖoɖo la ƒe dodokpɔ](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Ðe wò cookie faɛle ƒe emenyawo ɖe `__cookie__:PASSWORD` teƒe:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

<<<<<<< HEAD
Ne ɖoɖo la wɔ dɔ la, etrɔna `result` object kple field siwo nukula hiã, e.g. `previousblockhash`, `coinbasetxn`, `target` kple `height`. Ne èɖo `extra_coinbase_data` la, Book ɖe alesi nàkpɔ wò tag le `coinbasetxn.data` gɔme.

### ɖo wò nukuku software ɖe eŋu

Na wò nukuku alo pool software RPC endpoint, `127.0.0.1:8232`, kple user name kple password si tso cookie la me. Book gblɔ be Zebra "ɖoa RPC method siwo hiã be pool software geɖewo nawɔ dɔ" ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Nya eve siwo Book gblɔ hafi nàti software:

- **Zã s-nomp le testing ko me.** Book yɔ eƒe s-nomp setup "experimental" eye wògblɔ be s-nomp "mewɔa dɔ kple NU5 o, eya ta nukuku ƒe dɔwɔwɔ aɖewo ɖeɖe le". Eƒe [Testnet guide](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) gblɔ esi be s-nomp "womeɖo eŋu le ɖoɖo me be wòakpɔ NU5 alo mɔ̃ ƒe sewo trɔtrɔ yeye siwo va emegbe" eye wòɖo susu na nukula siwo le production me be woazã pool software si dze ɖe ɖoɖo yeyewo ŋu.
- **Zebra ɖo stack si wòɖo ɖo la ɖe eme.** Zebra repository la le Docker Compose setup le [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining), si dzea Zebra kple nukuku pool kple, ne èbiae la, CPU nukula. Pool si le eme nye s-nomp, eye wòdze dɔ le Testnet dzi, ne mètrɔe o; eya ta zãe be nàsrɔ̃ dɔwɔnu siwo nɔa dɔ wɔwɔ me.

### Docker mɔ

Book ƒe mɔ si bɔbɔe wu nye `zfnd/zebra` Docker image, si nàtsɔ gaɖoƒe ƒe dzesi kple RPC port ɖo environment variables me ([Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Se si le afisia nye Book ƒe se si wotrɔ nu ɖeka: Eɖea RPC port la ɖe host ƒe loopback address dzi ko, ale be dɔwɔnu bubuwo mate ŋu akpɔe o.
=======
Ɖoɖoɖo si wɔ dɔ nyuie la trɔa `result` ƒe nuɖoɖo aɖe, kple nuwo si nukula hia le eme, wo dometɔe nye `previousblockhash`, `coinbasetxn`, `target` kple `height`. Ne nèɖo `extra_coinbase_data` la, Book la gblɔ ale si nàkpɔ wò dzesi le `coinbasetxn.data` me.

### Ɖo wò nukuku wɔwɔ ƒe mɔɖeɖe ɖe eŋu

Na wò nukuku wɔwɔ alo gaƒuƒoƒo ƒe mɔɖeɖe RPC ƒe teƒe, `127.0.0.1:8232`, kple zãla ƒe ŋkɔ kple nyagbe si le cookie la me. Book la gblɔ be Zebra "dea alɔ ɖe RPC ƒe mɔwo siwo hiã be woatsɔ anɔ gaƒuƒoƒo ƒe mɔɖeɖe geɖe dzi" ([Book: Wɔ nukuku wɔwɔ ƒe gaƒuƒoƒo](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Nya eve tso Book la me hafi nàtia mɔɖeɖe aɖe:

- **s-nomp nye dodokpɔ ko ta.** Book la yɔ eƒe s-nomp ƒe ɖoɖo be "experimental" eye wògblɔ be s-nomp "menye be wòsɔ kple NU5 o, eyata nukuku wɔwɔ ƒe dɔ aɖewo metsi dɔ". Eƒe [Testnet ƒe mɔfia](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) kpe ɖe eŋu be s-nomp "wometsɔ mɔ aɖeke ɖo eŋu le ŋkeke me na NU5 alo mɔ̃ ƒe sewo trɔtrɔ siwo va emegbe o" eye wòfia nukulawo siwo wɔa dɔ le production me be woazã gaƒuƒoƒo ƒe mɔɖeɖe siwo dea alɔ ɖe mɔ̃ ƒe sewo trɔtrɔ siwo le fifia la ŋu.
- **Zebra tsɔ stack si woɖo ɖo xoxo va.** Zebra ƒe repository la si Docker Compose ƒe ɖoɖo le [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining), si gblɔa Zebra kple nukuku wɔwɔ ƒe gaƒuƒoƒo aɖe ɖe dɔ me, eye ne nèbiae la, CPU nukula hã. Gaƒuƒoƒo si le eme la nye s-nomp eye egɔmea dɔ le Testnet dzi ne mètrɔe o, eyata kpɔe abe mɔ si nàtsɔ asrɔ nuawo ƒe wɔwɔ ƒe akpa vovovowo ene.

### Docker ƒe mɔ

Book la ƒe mɔ kpui wu nye `zfnd/zebra` Docker ƒe image, kple gaɖoƒe ƒe dzesi kple RPC ƒe ʋɔtru si woɖe to environment variables me ([Book: Nukuku wɔwɔ kple Zebra le Docker](https://zebra.zfnd.org/user/mining-docker.html)). Sedede si le ete la nye Book la tɔ kple tɔtrɔ ɖeka: evana RPC ƒe ʋɔtru la ɖe host la ƒe loopback gaɖoƒe ƒe dzesi dzi ko, ale be mɔ̃ bubu ƒe mɔ̃wo magava gbɔe o.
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
Esia dzea Mainnet ɣaɣla dzesi ŋɔŋlɔ, ɖea P2P port (8233) ɖe Docker host dzi, eye wòɖea mɔ na host la ŋutɔ ko be wòakpɔ RPC port (8232). Tsa cookie la kple:
=======
Esia gblɔa Mainnet ɣaɣla dzesi ŋɔŋlɔ aɖe ɖe dɔ me, evana P2P ƒe ʋɔtru la (8233) ɖe Docker host la dzi, eye ewɔ be RPC ƒe ʋɔtru la (8232) nakpɔ mɔ tso host la ŋutɔ gbɔ ko. Ta cookie la kple:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

<<<<<<< HEAD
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
=======
- **Ɖe asi ɖe `0.0.0.0` le `ZEBRA_RPC__LISTEN_ADDR` me.** Esia nye gaɖoƒe ƒe dzesi si Zebra sea to eme le container la me. Docker ɖe ʋɔtru si woɖe fia ɖe container la ŋutɔ ƒe mɔ̃ ƒe teƒe, eyata Zebra si le to se ɖe `127.0.0.1` le container la me la maxɔ kadodo la o, gɔ̃ hã tso host la gbɔ. `127.0.0.1:` si le `-p` ƒe ŋgɔ lae na ʋɔtru la menɔ mɔ̃ la dzi o.
- **Book la ƒe sedede la** vana RPC ƒe ʋɔtru la kple `-p 8232:8232`, si ʋuae ɖe host la ƒe mɔ̃ ƒe teƒe sia sia dzi.
- **Be nàwɔ nu le Testnet dzi**, kpe `-e ZEBRA_NETWORK__NETWORK="Testnet"` ɖe eŋu, ɖo `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, vana `-p 18233:18233` kple `-p 127.0.0.1:18232:18232`, eye nàna Testnet gaɖoƒe ƒe dzesi. Mainnet gaɖoƒe ƒe dzesi aɖe tsena Zebra be magɔme dɔ le Testnet dzi o, eye esia hã le mɔ bubu la nu.

Nukula ƒe fetu mama kple gakotoku ƒe kpɔɖeŋu le akpa sia ƒe gota. Na gakotoku ƒe akpa la, kpɔ [Zallet](/zcash-tech/zallet).

## Aseɖoɖowo kple Nɔnɔme Nyuitɔwo

- **Fetu kpɔkpɔ:** Zã akɔnta wɔwɔnuwo (WhatToMine, [minezec.org ƒe akɔnta wɔwɔnu](https://minezec.org/calculator/)). Xexlẽmeawo trɔna kple ZEC ƒe asi, mɔ̃ la ƒe hashrate, kple elektrik ƒe asiwo. Z15 Pro nye mɔ̃ si woɖo fifia be woatsɔ ana akɔnta wɔwɔ.
- **Ɣaɣla:** Ɖo ŋgɔ na unified (`u1…`) gaɖoƒe ƒe dzesiwo kple gaƒuƒoƒo siwo me akɔnta mele o. Ɖe asi ɖe nuwo ƒe ʋuʋuɖi fetuwo ɖe ɣaɣla me kabakaba. Mègatsɔ gaɖoƒe ƒe dzesi ɖeka zã enuenu o.
- **Dedie:** Zã nyagbe sesẽwo; ɖe 2FA ɖe gaƒuƒoƒowo/gakotokuwɔwo ŋu. Mègana wò ŋutɔ ƒe kiwo na ame aɖeke o. Trɔ ASIC ƒe nyagbe si woɖo daɖiwo.
- **Kuxi ƒe ɖɔɖɔ:** Ne share aɖeke mele o la, kpɔ firewall, antivirus, alo config si menyo o. Yi forums abe [forum.zcashcommunity.com](https://forum.zcashcommunity.com) alo Reddit r/zec.
- **Kpɔkpɔ:** Sɔ ASIC ƒe ɖoɖowo ƒuƒopé hashrate kple hashrate si gaƒuƒoƒo la gblɔ. Dze agbagba nàkpɔ share siwo woɖi gbe alo si va megbe. Na kadodo nɔ anyi nyuie.
- **Xexeame:** Nukuku wɔwɔ zãa amandla; zã agbara si wotso dzɔna nenema le mɔ aɖe nu. Dzo ƒe zãzã ake ate ŋu adzra ga aɖe le teƒe siwo me fifi le sesĩe.
- **Trɔtrɔwo:** Zcash gale ŋgɔ le trɔtrɔ me. Kpɔ nya tso teƒe siwo wòle nyateƒe me na mɔ̃ ƒe tɔtrɔwo.

## Axa siwo kplɔe ɖo

- [Zcash Nukuku wɔwɔ ƒe gaƒuƒoƒowo](/using-zcash/zcash-mining-pools) — gaƒuƒoƒowo ƒe xexlẽme kple sɔsɔ
- [Zcash Ga ƒe sewo](/start-here/zcash-monetary-policy) — gaɖoɖowo ƒuƒoƒe ƒe fetuwo kple ga ƒe ɖeɖe
- [Gakotokuwɔwo](/using-zcash/wallets) — tia gakotoku na wò fetuwo
- [Zebra Ɣaɣla dzesi ŋɔŋlɔ blibo](/zcash-tech/zebra-full-node) — wɔ wò ŋutɔ ƒe ɣaɣla dzesi ŋɔŋlɔ
- [minezec.org](https://minezec.org/) — ɣaɣla ƒe nukuku wɔwɔ ƒe mɔfia (aƒeme, ame bubu ƒe teƒe, mɔ̃ ƒe dzazã, gaƒuƒoƒo siwo me akɔnta mele o)
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)
