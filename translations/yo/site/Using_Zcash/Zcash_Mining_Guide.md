<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ìtọ́sọ́nà Mining Zcash: Dídarapọ̀ mọ́ Púùlù Mining Pẹ̀lú Ẹ̀rọ Tìrẹ

Darí ASIC Equihash rẹ (tàbí GPU ìdárayá) sí Púùlù (pool) kan, pín iṣẹ́ náà pẹ̀lú àwọn miner mìíràn, kí o sì máa gba owó ZEC déédéé dípò kí o dúró fún ọ̀pọ̀ ọdún láti rí Búlọ́ọ̀kù (block) kan ní ìdákanwà.

> **Ìwé kíkà síwájú sí i**  
> Fún ìtọ́sọ́nà àfikún tó dá lórí Àṣírí (privacy), tó sì bo mining ní ilé (pẹ̀lú iná 240 V àti àtúnlò ooru), àwọn Púùlù tí kò nílò àkáǹtì / KYC, àwọn ìsanwó Tí a dáàbò bò (shielded), mining ní ibi tí a gbàlejò rẹ, àti yíyá agbára hash, wo [minezec.org](https://minezec.org/). Orísun àdúgbò olómìnira ni.

## Àkópọ̀ Kúkúrú

* Zcash ń lo proof of work [Equihash](/zcash-tech/equihash). Àwọn ASIC ló pọ̀ jù lọ lórí Nẹ́tíwọ́ọ̀kì (network), nítorí náà àwọn GPU wúlò ní pàtàkì fún ìdárayá àti ìdánwò.
* Mining ní ìdákanwà kì í sábà rí Búlọ́ọ̀kù fún àwọn ètò kéékèèké. Púùlù kan máa ń kó agbára hash (hashrate) jọ, ó sì máa ń san ìpín lára Búlọ́ọ̀kù kọ̀ọ̀kan tó bá rí fún ọ.
* Nǹkan 3 ni o nílò: Àdírẹ́sì Kírípítò Àpò Owó (wallet address) Zcash fún gbígba ìsanwó, ẹ̀rọ mining, àti sọ́fíà mining (tàbí Pẹpẹ Àfihàn (dashboard) inú ASIC).
* Yan àwọn Àdírẹ́sì Kírípítò ìṣọ̀kan (unified) (`u1…`) fún ìsanwó Tí a dáàbò bò níbi tí Púùlù bá ti ń ṣètìlẹ́yìn fún wọn. Dáàbò bo àwọn ìsanwó Gbangba (transparent) kíákíá.
* Àwọn Púùlù yàtọ̀ nípa Owó Nẹ́tíwọ́ọ̀kì (fee) (nígbà gbogbo 0–3%), ọ̀nà ìsanwó (PPLNS, PPS+, TIDES, àti bẹ́ẹ̀ bẹ́ẹ̀ lọ), ìwọ̀n ìsanwó tó kéré jù, ìtìlẹ́yìn fún èyí Tí a dáàbò bò, àti ibi tí olupèsè (server) wà.
* Ṣàyẹ̀wò èrè àkọ́kọ́: Iye iná mànàmáná, iye ẹ̀rọ, àti iye ZEC ló máa pinnu bóyá mining yóò mú èrè wá rárá.
* Ọ̀nà fún àwọn tó ní ìrírí: Ṣiṣe nódù (node) Zebra tàbí [Zakura](/zcash-tech/zakura-node) tìrẹ kí o sì ṣe mining nípasẹ̀ RPC `getblocktemplate` rẹ̀.

## Àlàyé Pàtàkì

Mining ni ọ̀nà tí a fi ń dá àwọn Búlọ́ọ̀kù Zcash tuntun. Àwọn miner ń díje láti yanju ìṣòro Equihash kan; ojútùú tó wúlò àkọ́kọ́ ni yóò fi Búlọ́ọ̀kù tó tẹ̀ lé e kún un, yóò sì gba ẹ̀san Búlọ́ọ̀kù náà. Bí agbára hash tí o bá fi kún un bá ṣe pọ̀ tó, bẹ́ẹ̀ ni o ṣe máa borí lọ́pọ̀ ìgbà tó, ṣùgbọ́n lórí Nẹ́tíwọ́ọ̀kì òde òní, ẹ̀rọ kan ṣoṣo ní ilé kò ní fẹ́rẹ̀ẹ́ borí fúnra rẹ̀ láéláé.

Púùlù mining máa ń yanjú ìṣòro yẹn. Púùlù náà máa ń fún miner kọ̀ọ̀kan ní àwọn ẹ̀ka iṣẹ́ kéékèèké tí a ń pè ní ìpín iṣẹ́ (shares). Ìpín iṣẹ́ kọ̀ọ̀kan tí a bá gbà jẹ́rìí pé o fi agbára hash kún un. Nígbà tí ẹnikẹ́ni nínú Púùlù bá rí Búlọ́ọ̀kù kan, a máa ń pín ẹ̀san náà gẹ́gẹ́ bí àwọn ìpín iṣẹ́, a ó sì san owó fún ọ láìfọwọ́ṣe nígbà tí owó tó wà ní àkáǹtì rẹ bá ju ìwọ̀n tó kéré jù ti Púùlù lọ.

Ètò náà ní ẹ̀ka 5, tí a ṣàlàyé ní ìgbésẹ̀ kọ̀ọ̀kan nísàlẹ̀:

1. Àdírẹ́sì Kírípítò Àpò Owó fún gbígba ìsanwó.
2. Ẹ̀rọ: Ní pàtàkì ASIC Equihash (GPU fún ìdárayá/ìdánwò nìkan).
3. Púùlù kan (àwọn aṣàyàn tó nílò àkáǹtì tàbí tí kò nílò rẹ̀ wà).
4. Sọ́fíà mining tí a darí sí olupèsè stratum ti Púùlù, pẹ̀lú `YOUR_ADDRESS.WORKER_NAME` gẹ́gẹ́ bí orúkọ aṣàmúlò.
5. Àbójútó: Àwọn ìpín iṣẹ́ tí a gbà, agbára hash, ìwọ̀n ooru, àti owó tí a kò tíì san.

## Ìfáárá

Zcash (ZEC) jẹ́ owó kírípítò tó dá lórí Àṣírí, tó sì ń lo ètò ìṣirò proof-of-work Equihash fún mining. Mining Zcash kan lílo agbára ìṣirò láti yanju àwọn ìṣòro ìṣirò dídíjú, láti fọwọ́ sí àwọn Ìṣípò Owó (transactions), àti láti dáàbò bo Nẹ́tíwọ́ọ̀kì ní pàṣípààrọ̀ fún àwọn ẹ̀san ZEC. Nítorí ìṣòro gíga ti Nẹ́tíwọ́ọ̀kì, a kò dámọ̀ràn mining ní ìdákanwà fún ọ̀pọ̀ àwọn aṣàmúlò. Dídarapọ̀ mọ́ Púùlù mining ni ọ̀nà tó dára jù láti gba ẹ̀san déédéé nípa fífi agbára hash rẹ pọ̀ mọ́ ti àwọn mìíràn.

Ìtọ́sọ́nà yìí dá lórí mining Zcash nípa lílo ẹ̀rọ tìrẹ. Àwọn ASIC ń ṣiṣẹ́ dáadáa ju àwọn GPU lọ gan-an. Ṣàyẹ̀wò èrè pẹ̀lú irinṣẹ́ bíi [WhatToMine](https://whattomine.com/) tàbí [ẹ̀rọ ìṣirò minezec.org](https://minezec.org/calculator/), nítorí iye iná mànàmáná, iye ẹ̀rọ, àti iye ZEC máa ń yí àbájáde padà. Mining lè má mú èrè wá fún gbogbo ènìyàn; ṣèwádìí nípa àwọn ìlànà agbègbè rẹ àti iye owó agbára.

### Àkókò Búlọ́ọ̀kù àti àwọn ẹ̀san

NU7 mú ZIP 218 ṣiṣẹ́, èyí tí ó dín àkókò Búlọ́ọ̀kù tí a fojú sí kù láti 75 ìṣẹ́jú àáyá sí 25 ìṣẹ́jú àáyá (3,456 Búlọ́ọ̀kù lóòjọ́ kan), tí ó sì ṣètò ẹ̀san ìpilẹ̀ṣẹ̀ Búlọ́ọ̀kù (block subsidy) sí 0.52083333 ZEC. Nínú ẹ̀san ìpilẹ̀ṣẹ̀ kọ̀ọ̀kan, 80% máa ń lọ sí miner (~0.4167 ZEC), 12% sí ináwó tí àwọn oníowó ń ṣàkóso, àti 8% sí Zcash Community Grants. Ìwọ̀n owó tí a ń dá jáde lóòjọ́ kan ṣì fẹ́rẹ̀ẹ́ dọ́gba pẹ̀lú ti ṣáájú NU7 nítorí pé àwọn Búlọ́ọ̀kù ń dé ní ìgbà 3 bíi tẹ́lẹ̀. Àárín àkókò halving jẹ́ 5,040,000 Búlọ́ọ̀kù. Wo [Ìlànà Owó Zcash](/start-here/zcash-monetary-policy) fún ìtòlẹ́sẹẹsẹ ní kíkún.

Fún miner, èyí túmọ̀ sí pé àwọn Búlọ́ọ̀kù àti àwọn ìpín iṣẹ́ Púùlù ń dé lọ́pọ̀ ìgbà sí i, pẹ̀lú ẹ̀san kékeré fún ọ̀kọ̀ọ̀kan. Ìpín ẹ̀san ojoojúmọ́ tí o ń retí ṣì sinmi lórí agbára hash rẹ ní ìfiwéra pẹ̀lú gbogbo Nẹ́tíwọ́ọ̀kì.

## Àwọn Ohun Tó Ṣe Pàtàkì

### Ẹ̀rọ

**Mining ASIC (a dámọ̀ràn rẹ̀):**

- Àwọn ASIC tó bá Equihash mu, bíi Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) tàbí àwọn ẹ̀rọ Z15-series àtijọ́.
- Àwọn ASIC Equihash títóbi ní kíkún ti òde òní máa ń nílò àyíká iná mànàmáná 200–240 V tí a yà sọ́tọ̀ (tó jọ ibi tí a ti ń so ẹ̀rọ gbígbẹ aṣọ mọ́ iná). Ṣètò fún lílo iná láìdáwọ́dúró àti fífi ẹ̀rọ iná sílẹ̀ lọ́nà tó yẹ.
- Àwọn ẹ̀rọ wọ̀nyí máa ń pariwo (~75 dB), wọ́n sì máa ń mú ooru púpọ̀ jáde. Wọ́n yẹ fún àwọn ibi tí a yà sọ́tọ̀ bíi gáréèjì, ilé iṣẹ́ ọwọ́, tàbí níta gbangba. A lè tún lo ooru náà láti mú inú ilé gbóná ní àwọn oṣù tútù.
- Ra lọ́wọ́ àwọn orísun tó ṣeé gbẹ́kẹ̀lé. Àwọn ẹ̀rọ ilé kéékèèké tuntun tí ń lo iná díẹ̀ ṣì wà nínú ìdàgbàsókè; ṣàyẹ̀wò àwọn àbùdá wọn kí o tó rà wọ́n.

**Mining GPU (fún ìdárayá / ìdánwò nìkan):**

- Àwọn GPU NVIDIA tàbí AMD tó ní VRAM 4 GB ní ó kéré tán (fún àpẹẹrẹ, RTX 3060 tàbí irú rẹ̀).
- Wọn kò ṣiṣẹ́ dáadáa bí àwọn ASIC rárá. Àwọn ẹ̀rọ tó ní GPU púpọ̀ lè ní agbára hash díẹ̀, ṣùgbọ́n wọn kò lè díje nípa èrè.
- Ó nílò motherboard tó bá a mu, PSU tó tó, àti ìtútù tó dára.

**Gbogbogbòò:** Íńtánẹ́ẹ̀tì tó dúró ṣinṣin àti kọ̀ǹpútà fún ìṣètò/àbójútó. Àwọn ASIC ló pọ̀ jù lọ lórí Nẹ́tíwọ́ọ̀kì.

### Sọ́fíà

- **Ètò Ìṣiṣẹ́ (Operating System):** Windows 10/11 tàbí Linux (a dámọ̀ràn Ubuntu nítorí ìdúróṣinṣin).
- **Sọ́fíà Mining:**
  - Fún àwọn ASIC: Lo firmware/Pẹpẹ Àfihàn tí olupèsè fi sínú rẹ̀ (fún àpẹẹrẹ, ojúlé wẹ́ẹ̀bù Bitmain).
  - Fún àwọn GPU: lolMiner (ń ṣètìlẹ́yìn fún AMD/NVIDIA), GMiner, tàbí miniZ (tó dá lórí NVIDIA). Gba wọ́n sílẹ̀ láti àwọn ibi ìpamọ́ GitHub osìṣẹ́ (fún àpẹẹrẹ, github.com/Lolliedieb/lolMiner-releases).
- **Àpò Owó:** Àpò Owó Zcash fún gbígba ìsanwó. Àwọn tí a dámọ̀ràn:
  - Tí a dáàbò bò / ìṣọ̀kan: ZODL Wallet, Zingo (Fóònù/Kọ̀ǹpútà), Zkool (fóònù/kọ̀ǹpútà).
  - Yan Àdírẹ́sì Kírípítò ìṣọ̀kan (`u1…`) fún ìsanwó Tí a dáàbò bò níbi tí Púùlù bá ti ń ṣètìlẹ́yìn fún un.
  - Àwọn Àdírẹ́sì Kírípítò Gbangba (`t1…`) rọrùn sí i ṣùgbọ́n wọn kò ní Àṣírí tó bẹ́ẹ̀ — dáàbò bò wọ́n kíákíá.
  - Gba wọ́n sílẹ̀ láti [àwọn Àpò Owó](/using-zcash/wallets). Ṣe ẹ̀dà àfipamọ́ Ọ̀rọ̀ Ìmúpadàbọ̀ (seed phrase) rẹ ní ààbò.

### Àwọn Ohun Mìíràn

- **Iná mànàmáná:** Ṣe ìṣirò iye owó rẹ̀ pẹ̀lú ìṣọ́ra. Z15 Pro máa ń gba ~2.8 kW láìdáwọ́dúró.
- **Sọ́fíà agbóguntini fáírọ́ọ̀sì:** Pa á fún ìgbà díẹ̀ nígbà ìṣètò nítorí ó lè ka àwọn miner sí ewu.
- **Àwọn àlàyé Àṣírí:** Àwọn owó tí a ṣẹ̀ṣẹ̀ ṣe mining wọn kò ní ìtàn rírà on-chain. Àwọn àmì tó wà níta chain (àwọn ìwé ìrántí rírà ẹ̀rọ, àwọn ìwé owó iná, Àdírẹ́sì Kírípítò IP sí Púùlù) ṣì lè wà. Yan àwọn Púùlù tí kò nílò àkáǹtì àti àwọn ìsanwó Tí a dáàbò bò níbi tí ó bá ṣeé ṣe.

## Ìtọ́sọ́nà Ìgbésẹ̀ Ní Ìgbésẹ̀ Fún Dídarapọ̀ mọ́ Púùlù Mining

### Ìgbésẹ̀ 1: Ṣètò Àpò Owó Zcash Rẹ

1. Gba Àpò Owó kan sílẹ̀, kí o sì fi í sórí ẹ̀rọ láti ojúlé wẹ́ẹ̀bù osìṣẹ́ Zcash [àwọn Àpò Owó](/using-zcash/wallets).
2. Dá Àpò Owó tuntun kan, kí o sì ṣe ẹ̀dà àfipamọ́ Ọ̀rọ̀ Ìmúpadàbọ̀ rẹ ní ààbò.
3. Ṣẹ̀dá Àdírẹ́sì Kírípítò gbígba owó kan. Yan Àdírẹ́sì Kírípítò ìṣọ̀kan (`u1…`) fún ìsanwó Tí a dáàbò bò bí Púùlù bá ń ṣètìlẹ́yìn fún un. Kọ ọ́ sílẹ̀.
4. Bí o bá ń lo Àdírẹ́sì Kírípítò Gbangba (`t1…`), lo ó fún mining nìkan, kí o sì dáàbò bo owó náà kíákíá.

### Ìgbésẹ̀ 2: Mú Ẹ̀rọ Rẹ Ṣetán

**Fún àwọn ASIC:**

1. So ASIC mọ́ àyíká iná mànàmáná 200–240 V tó yẹ àti Ethernet.
2. Wa Àdírẹ́sì Kírípítò IP rẹ̀ nípa lílo ẹ̀rọ ìṣàwárí Nẹ́tíwọ́ọ̀kì tàbí irinṣẹ́ olupèsè.
3. Wọlé sí Pẹpẹ Àfihàn wẹ́ẹ̀bù (àwọn ìsọfúnni ìwọlé àkọ́kọ́ sábà máa ń jẹ́ root/root — yí wọn padà).

**Fún àwọn GPU (ìdárayá nìkan):**

1. Fi àwọn GPU sínú PC rẹ, kí o sì ṣe àfikún ìgbàlódé sí àwọn awakọ̀ ẹ̀rọ (drivers) (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ṣe overclock bí o bá ní ìrírí (lo MSI Afterburner fún ìdúróṣinṣin; fojú sí +100-200 core clock, -500 memory fún ìṣiṣẹ́ tó dára).

> **Ìkìlọ̀:** Rí i dájú pé afẹ́fẹ́ ń wọlé dáadáa. Mining máa ń mú ooru púpọ̀ jáde. Bẹ̀rẹ̀ pẹ̀lú iye kékeré láti dán an wò.

### Ìgbésẹ̀ 3: Yan Púùlù Mining kí o sì Darapọ̀ mọ́ Ọ

Àwọn Púùlù mining máa ń pín iṣẹ́, wọ́n sì máa ń pín ẹ̀san gẹ́gẹ́ bí agbára hash tí o fi kún un. Yan lórí ìpìlẹ̀ Owó Nẹ́tíwọ́ọ̀kì (nígbà gbogbo 0–3%), ọ̀nà ìsanwó, ìwọ̀n ìsanwó tó kéré jù, ìtìlẹ́yìn fún èyí Tí a dáàbò bò/ìṣọ̀kan, ibi tí olupèsè wà (ìdádúró kékèké), ìgbẹ́kẹ̀lé, àti bóyá a nílò àkáǹtì tàbí KYC.

**Àwọn Púùlù tí àdúgbò ń lò.** Owó Nẹ́tíwọ́ọ̀kì, ìwọ̀n ìsanwó tó kéré jù, àti àwọn òfin máa ń yí padà — jẹ́rìí wọn lórí ojúlé Púùlù kọ̀ọ̀kan:

- **2Miners** (zec.2miners.com): Owó Nẹ́tíwọ́ọ̀kì ~1%, PPLNS (aṣàyàn ìdákanwà wà), kò nílò ìforúkọsílẹ̀.
- **F2Pool** (zec.f2pool.com): Ọ̀nà PPS+, ìtìlẹ́yìn fún oríṣiríṣi owó.
- **ViaBTC** (zec.viabtc.com): Àwọn aṣàyàn PPS+/PPLNS, àwọn olupèsè kárí ayé.
- **AntPool** (zec.antpool.com): Ó ní ìbáṣepọ̀ pẹ̀lú Bitmain, ó sì bá ASIC mu.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Púùlù mining Zcash fún àwọn akosemọṣẹ láti ọ̀dọ̀ Foundry Digital. Ó ń lo ìsanwó PPLNS, ó ń pèsè ìtọpinpin ẹ̀san Gbangba àti ìtìlẹ́yìn tó yẹ fún ilé iṣẹ́ ńlá. Ó dára jù fún àwọn miner ASIC ti àwọn ilé iṣẹ́ àti àwọn tó ń ṣiṣẹ́ ní ìwọ̀n ńlá; ó nílò ìjẹ́rìísí àkáǹtì.
- **Luxor**: Púùlù tó ti fìdí múlẹ̀ pẹ̀lú àwọn aṣàyàn FPPS.
- **Sovright** (mining.sovright.com): Púùlù Zcash tí a kọ́ sórí Stratum V2, tí ń ṣiṣẹ́ gẹ́gẹ́ bí Nẹ́tíwọ́ọ̀kì ìdánwò (testnet) ti gbogbo ènìyàn. Kò tíì ní ìsanwó ZEC gidi, nítorí náà kà á sí ọ̀nà láti dán ètò rẹ wò dípò orísun owó wíwọlé. Wo ẹ̀ka tí a yà sọ́tọ̀ sí i nísàlẹ̀ fún àwọn kúlẹ̀kúlẹ̀.
- Àwọn mìíràn: Kryptex Pool, Sluicey, àti àwọn aṣàyàn kéékèèké tí kò nílò àkáǹtì.

Fún àtòjọ tó dá lórí Àṣírí tí ó kọ́kọ́ ṣe àtòkọ àwọn Púùlù tí kò nílò àkáǹtì / KYC (pẹ̀lú àwọn aṣàyàn tó ní coinbase Tí a dáàbò bò tàbí ìsanwó `u1`), wo [minezec.org/pools](https://minezec.org/pools/). Yan àwọn Púùlù kéékèèké níbi tí ó bá ṣeé ṣe láti ṣètìlẹ́yìn fún ètò Aláìní Olùṣàkóso Àárín (decentralized). Máa jẹ́rìí àwọn ibi ìsopọ̀ stratum, Owó Nẹ́tíwọ́ọ̀kì, àti àwọn òfin ìsanwó tó wà lọ́wọ́lọ́wọ́ lórí ojúlé Púùlù fúnra rẹ̀ nígbà gbogbo.

1. Lọ sí ojúlé wẹ́ẹ̀bù Púùlù (tàbí kọ Àdírẹ́sì Kírípítò stratum sílẹ̀ fún àwọn Púùlù tí kò nílò àkáǹtì).
2. Dá àkáǹtì kan tí ó bá pọndandan, tàbí kàn lo Àdírẹ́sì Kírípítò Àpò Owó rẹ.
3. Fi Àdírẹ́sì Kírípítò Àpò Owó Zcash rẹ kún un fún ìsanwó.
4. Kọ olupèsè stratum àti ibùdó ìsopọ̀ (port) Púùlù fún ẹkùn rẹ sílẹ̀.

### Ìgbésẹ̀ 4: Fi Sọ́fíà Mining Sórí Ẹ̀rọ kí o sì Ṣètò Rẹ̀

**Fún àwọn ASIC (àpẹẹrẹ: Bitmain Antminer):**

1. Wọlé sí Pẹpẹ Àfihàn wẹ́ẹ̀bù.
2. Lọ sí Miner Configuration.
3. Fi àwọn kúlẹ̀kúlẹ̀ Púùlù kún un:
   - URL: `stratum+tcp://zec.2miners.com:1010` (tàbí ibi ìsopọ̀ tí Púùlù dámọ̀ràn)
   - Orúkọ aṣàmúlò: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Ọ̀rọ̀ aṣínà: `x` (tàbí gẹ́gẹ́ bí Púùlù ṣe sọ)
4. Fipamọ́ kí o sì tún miner bẹ̀rẹ̀.

**Fún àwọn GPU (àpẹẹrẹ: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Fi Àdírẹ́sì Kírípítò ZEC rẹ rọ́pò `YOUR_WALLET_ADDRESS`, kí o sì ṣètò orúkọ olùṣiṣẹ́ (worker). Lo àwọn olupèsè ẹkùn nígbà tí wọ́n bá wà (fún àpẹẹrẹ, `eu.zec.2miners.com:1010`).

**Fún sọ́fíà mìíràn (fún àpẹẹrẹ, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Ìdánwò:** Ṣiṣẹ́ fún ìṣẹ́jú 10–15; ṣàyẹ̀wò ojú ìṣàkóso (console) fún àwọn ìpín iṣẹ́ tí a gbà àti agbára hash.

### Ìgbésẹ̀ 5: Bẹ̀rẹ̀ Mining kí o sì Ṣe Àbójútó

1. Bẹ̀rẹ̀ miner: Yóò so mọ́ Púùlù, yóò sì bẹ̀rẹ̀ sí í fi àwọn ìpín iṣẹ́ ránṣẹ́.
2. Ṣe àbójútó nípasẹ̀:
   - Pẹpẹ Àfihàn Púùlù (wá a nípasẹ̀ Àdírẹ́sì Kírípítò Àpò Owó fún àwọn Púùlù tí kò nílò àkáǹtì): Agbára hash, owó tí a kò tíì san, àti àwọn ìṣirò.
   - Ojú ìṣàkóso sọ́fíà tàbí Pẹpẹ Àfihàn ASIC: Àwọn àṣìṣe, ìwọ̀n ooru (má ṣe jẹ́ kí ó kọjá ààlà tí olupèsè yàn).
   - Àwọn Irinṣẹ́ (tools): Lo HiveOS tàbí SimpleMining OS fún ìṣàkóso ẹ̀rọ láti ọ̀nà jíjìn.
3. Àwọn ìsanwó: Ọ̀pọ̀ Púùlù máa ń san owó láìfọwọ́ṣe nígbà tí o bá dé ìwọ̀n tó kéré jù (fún àpẹẹrẹ, 0.05 ZEC). Ṣàyẹ̀wò àwọn òfin Púùlù.

### Ṣíṣe Àbójútó Foundry Zcash Pool

Fún àwọn aṣàmúlò Foundry Zcash Pool:

- Ṣe àbójútó bí miner ṣe ń ṣiṣẹ́ nípasẹ̀ Pẹpẹ Àfihàn Púùlù Foundry.
- Ṣàyẹ̀wò:
  - Àwọn olùṣiṣẹ́ tó ń ṣiṣẹ́
  - Agbára hash tí a ròyìn
  - Àwọn ìpín iṣẹ́ tí a gbà
  - Àwọn ẹ̀san tí a fojú bù
  - Ipò ìsanwó

Nítorí pé Foundry ń lo ètò ẹ̀san PPLNS, àwọn ẹ̀san mining sinmi lórí àwọn ìpín iṣẹ́ tí a fi kún un láàárín àkókò ẹ̀san Púùlù dípò agbára hash ìṣẹ́jú yẹn nìkan.

Àwọn ọ̀nà àbójútó tí a dámọ̀ràn:

- Fi agbára hash Pẹpẹ Àfihàn ASIC wé agbára hash tí Foundry ròyìn.
- Ṣèwádìí nípa àwọn ìpín iṣẹ́ tí a kọ̀, àwọn ìpín iṣẹ́ tó ti pẹ́ jù, tàbí ìsopọ̀ tí kò dúró ṣinṣin.
- Jẹ́ kí ìsopọ̀ Nẹ́tíwọ́ọ̀kì dúró ṣinṣin nítorí àkókò tí ẹ̀rọ kò ṣiṣẹ́ máa ń dín àwọn ìpín iṣẹ́ tí a fi ránṣẹ́ àti àwọn ẹ̀san tí a lè rí kù.

## Àwọn Ọ̀nà Mìíràn Láti Gba Agbára Hash

- **Mining ní ibi tí a gbàlejò rẹ:** Ẹ̀rọ náà jẹ́ tirẹ; ilé iṣẹ́ kan ló ń bójú tó iná, ìtútù, àti ìgbà púpọ̀ àtúnṣe. Ìwọ ṣì ni yóò yan Púùlù àti Àdírẹ́sì Kírípítò ìsanwó. Wo [mining tí a gbàlejò ní minezec.org](https://minezec.org/hosting/).
- **Yíyá agbára hash:** Yá agbára hash Equihash lórí ọjà kan, kí o sì darí rẹ̀ sí Púùlù kan. Kò sí ẹ̀rọ tí o nílò láti pèsè ibi fún, ṣùgbọ́n iye owó lè ju owó tí o rí lọ, àwọn iye owó sì máa ń yí padà. Wo [yíyá agbára hash ní minezec.org](https://minezec.org/rental/).

## Sovright: Púùlù Nẹ́tíwọ́ọ̀kì Ìdánwò àti Nẹ́tíwọ́ọ̀kì Ìfiranṣẹ́

Sovright (sovright.com) ń ṣiṣẹ́ Púùlù mining Stratum V2 àti Nẹ́tíwọ́ọ̀kì ìfiranṣẹ́ Búlọ́ọ̀kù (block relay network) ọ̀tọ̀ọ̀tọ̀ kan. Iṣẹ́ wọn yàtọ̀, nítorí náà a ṣàlàyé wọn lọ́tọ̀ọ̀tọ̀ nísàlẹ̀.

### Púùlù Mining (mining.sovright.com)

Púùlù Sovright ń ṣiṣẹ́ lórí Nẹ́tíwọ́ọ̀kì ìdánwò Zcash ti gbogbo ènìyàn (NU6, Stratum V2), kì í ṣe Nẹ́tíwọ́ọ̀kì àkọ́kọ́ (mainnet). Nẹ́tíwọ́ọ̀kì ìdánwò náà kì í san ZEC gidi. Lo ó láti dán ìṣètò miner rẹ wò, kì í ṣe láti rí owó.

- Kò nílò àkáǹtì láti bẹ̀rẹ̀. Darí miner Equihash CPU tàbí ASIC sí Púùlù, àwọn ìpín iṣẹ́ rẹ yóò sì hàn lórí Pẹpẹ Àfihàn tó ń ṣiṣẹ́ lọ́wọ́lọ́wọ́.
- Sovright tún ń tẹ proxy Stratum V2 tó ní kóòdù ṣíṣí (open source) jáde fún àwọn miner tí ó fẹ́ yan àwọn àwòṣe Búlọ́ọ̀kù tiwọn dípò kí wọ́n kàn gba àwọn iṣẹ́ Púùlù:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Darí miner rẹ sí proxy dípò sí Púùlù ní tààràtà:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  nípa lílo orúkọ olùṣiṣẹ́ bíi `yourname.rig1`.

- Ojúlé ìṣípayá Sovright sọ pé ó ní ìlànà “fi gbogbo rẹ̀ kún un” fún àwọn Ìṣípò Owó Tí a dáàbò bò, kò dàbí àwọn Púùlù kan tí ń yọ wọ́n kúrò. Búlọ́ọ̀kù kọ̀ọ̀kan máa ń gba ìjẹ́rìísí tí a fọwọ́ sí kí a lè ṣàyẹ̀wò ìlànà náà ní òmìnira.
- Dá àkáǹtì kan ní mining.sovright.com (ìwọlé Google tàbí ímeèlì) láti tọpinpin àwọn olùṣiṣẹ́ tirẹ dípò àwọn dátà àpẹẹrẹ lórí Pẹpẹ Àfihàn.

### Nẹ́tíwọ́ọ̀kì Ìfiranṣẹ́ (relay.sovright.com)

Sovright tún ń ṣiṣẹ́ Nẹ́tíwọ́ọ̀kì ìfiranṣẹ́ Búlọ́ọ̀kù ti gbogbo ènìyàn lọ́tọ̀ lórí Nẹ́tíwọ́ọ̀kì àkọ́kọ́ Zcash. Nígbà tí Púùlù bá rí Búlọ́ọ̀kù kan, bí Búlọ́ọ̀kù náà ṣe yára dé ọ̀dọ̀ ìyókù Nẹ́tíwọ́ọ̀kì ni yóò pinnu bí ó ṣe máa ń di Búlọ́ọ̀kù tí a kọ̀ sílẹ̀ (orphaned), èyí tí ó túmọ̀ sí pé ó pàdánù eré ìje ìtànkálẹ̀, a sì pàdánù ẹ̀san rẹ̀. Nẹ́tíwọ́ọ̀kì ìfiranṣẹ́ náà máa ń fi àwọn Búlọ́ọ̀kù ránṣẹ́ kọjá àwọn ẹkùn 4 nípa lílo ìfiranṣẹ́ Búlọ́ọ̀kù tí a dín kù pẹ̀lú àtúnṣe àṣìṣe ṣáájú (forward error correction).

Pẹpẹ Àfihàn ti gbogbo ènìyàn ń fi ipa rẹ̀ hàn nígbà tí ó ń ṣẹlẹ̀: Àwọn ẹkùn tí ó so mọ́ Nẹ́tíwọ́ọ̀kì ìfiranṣẹ́ máa ń rí àwọn Búlọ́ọ̀kù tuntun ní àkókò tó kéré gan-an ju ìdajì àkókò tí ìtànkálẹ̀ peer to peer lasan ń gbà lọ, Pẹpẹ Àfihàn náà sì ń tọpinpin ìwọ̀n àwọn Búlọ́ọ̀kù tí a kọ̀ sílẹ̀ lórí Nẹ́tíwọ́ọ̀kì nígbà tí ó ń ṣẹlẹ̀.

Èyí jẹ́ amáyédẹrùn fún àwọn olùṣiṣẹ́ Púùlù, kì í ṣe fún àwọn miner kọ̀ọ̀kan. Ibi ìpamọ́ mining-infra tí ó ní kóòdù ṣíṣí ti Sovright ṣàlàyé ẹnu ọ̀nà ìfiranṣẹ́ submitblock kan fún pípin àwọn Búlọ́ọ̀kù tí a rí jáde sínú àwọ̀n ìsopọ̀ ní kíákíá ju P2P ìbílẹ̀ lọ. Láti so pọ̀, kàn sí Sovright ní tààràtà (support@sovright.com) fún àwọn Àdírẹ́sì Kírípítò alábàáṣiṣẹ́ ìfiranṣẹ́ àti kọ́kọ́rọ́ ìjẹ́rìísí.

## Ṣíṣe mining pẹ̀lú nódù (node) Zebra tìrẹ

Gbogbo ohun tó wà lókè yìí ń darí miner rẹ sí Púùlù (pool) ẹlòmíràn. Ọ̀nà kejì ni pé kó o ṣiṣẹ́ nódù tìrẹ, kí o sì jẹ́ kí sọ́fitiwia mining rẹ béèrè iṣẹ́ lọ́wọ́ rẹ̀. Níwọ̀n bí zcashd ti dáwọ́ dúró ní 18 July 2026, èyí túmọ̀ sí [Zebra](/zcash-tech/zebra-full-node), nódù tí abala yìí ṣàlàyé.

Iṣẹ́ Zebra kéré, ó sì ní àfojúsùn pàtó: Ó ń kọ àwọn àwòkọ Búlọ́ọ̀kù (block templates), ó sì ń gba àwọn Búlọ́ọ̀kù tí a ti yanjú nípasẹ̀ ojú-ọ̀nà RPC rẹ̀. Sọ́fitiwia mining ni ń ṣe hashing, iṣẹ́ sọ́fitiwia Púùlù sì ni láti pín àwọn èrè láàárín ọ̀pọ̀ miner. Bóyá ṣíṣe mining ní ìdánìkanwà yóò rí Búlọ́ọ̀kù kan láé sinmi lórí ìpín rẹ nínú ìwọ̀n hash ti Nẹ́tíwọ́ọ̀kì (network), èyí tí abala yìí kò gbìyànjú láti díwọ̀n. Ìdí nìyẹn tí ọ̀rọ̀ ìṣáájú ojúewé yìí kò fi ṣeduro mining ní ìdánìkanwà fún ọ̀pọ̀ jù lọ àwọn olùlò.

Àwọn ìgbésẹ̀ wọ̀nyí tẹ̀ lé ojúewé 2 nínú Ìwé Zebra, [Ṣíṣe mining Zcash pẹ̀lú Zebra](https://zebra.zfnd.org/user/mining.html) àti [Ṣíṣe mining pẹ̀lú Zebra nínú Docker](https://zebra.zfnd.org/user/mining-docker.html), gẹ́gẹ́ bí wọ́n ṣe rí ní 8 October 2026. Orúkọ àwọn kọ́kọ́rọ́ àti àwọn ètò àìyípadà máa ń yí padà láàárín àwọn ẹ̀yà, nítorí náà ṣàyẹ̀wò Ìwé náà kí o tó gbẹ́kẹ̀ lé èyíkéyìí nínú wọn.

### Ṣètò Àdírẹ́sì Kírípítò (address) tí yóò gba èrè náà

Ṣẹ̀dá fáìlì ìṣètò kan pẹ̀lú àwọn ètò àìyípadà, lẹ́yìn náà ṣàtúnṣe rẹ̀:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

A nílò Àdírẹ́sì Kírípítò miner ([Ìwé: Àdírẹ́sì Kírípítò miner](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra ń gba Àdírẹ́sì Kírípítò P2PKH tàbí P2SH Gbangba (transparent), Àdírẹ́sì Kírípítò Sapling, tàbí Àdírẹ́sì Kírípítò Ìṣọ̀kan (Unified Address). Fún Àdírẹ́sì Kírípítò Ìṣọ̀kan tó ní olùgbà ju 1 lọ, Ìwé náà sọ pé Zebra ń sanwó sí olùgbà 1, “tí ó ń fẹ́ Orchard jù, lẹ́yìn náà Sapling, lẹ́yìn náà Gbangba”.

Àwọn kọ́kọ́rọ́ àṣàyàn 2 wà nínú abala `[mining]` kan náà:

| Kọ́kọ́rọ́ | Ohun tí ó ń ṣe | Ààlà |
|---|---|---|
| `extra_coinbase_data` | Ó ń fi àmì Gbangba kan, bí orúkọ Púùlù, kún ìwọlé coinbase ti gbogbo Búlọ́ọ̀kù tí o bá ṣe mining rẹ̀, lẹ́yìn àmì ti Zebra fúnra rẹ̀ ([Ìwé](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Bí ó bá ju bẹ́ẹ̀ lọ, “Zebra kọ̀ láti bẹ̀rẹ̀” |
| `miner_memo` | Ó ń so Ọ̀rọ̀ Ìfiránṣẹ́ (memo) Tí a dáàbò bò (shielded) mọ́ ìjáde èrè náà. Kò dà bí `extra_coinbase_data`, kì í ṣe Gbangba: Ẹni tí ó ní viewing key fún Àdírẹ́sì Kírípítò olùgbà nìkan ló lè kà á ([Ìwé](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Ó ń ṣiṣẹ́ nìkan nígbà tí èrè bá lọ sí olùgbà Tí a dáàbò bò. Pẹ̀lú Àdírẹ́sì Kírípítò Gbangba, “kò ní ipa kankan láìsí ìkìlọ̀” |

### Ṣí pọọ̀tù RPC

Sọ́fitiwia mining ń bá Zebra sọ̀rọ̀ nípasẹ̀ JSON-RPC, tí ó máa ń wà ní pípà títí tí o fi fún un ní Àdírẹ́sì Kírípítò láti tẹ́tí sí ([Ìwé: Abala RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ni pọọ̀tù RPC àṣemúdé lórí Mainnet. `127.0.0.1` ń jẹ́ kí ẹ̀rọ kan náà nìkan lè dé pọọ̀tù náà.

Láti ìgbà Zebra 2.0.0, cookie kan ń dáàbò bo pọọ̀tù RPC, ní ọ̀nà tó jọ èyí tí zcashd lò. Zebra ń kọ cookie náà nígbà tí ojú ìparí RPC bá bẹ̀rẹ̀, ó sì ń pa á rẹ́ nígbà tí a bá pa á. Ní àìyípadà, fáìlì náà wà nínú fóldà cache ti Zebra, fún àpẹẹrẹ `/home/user/.cache/zebra/.cookie` lórí Linux, ó sì ní ìlà 1:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` ń gbé fáìlì náà lọ sí ibòmíràn. `rpc.enable_cookie_auth = false` ń pa àyẹ̀wò náà, àti ìfìdímúlẹ̀ ìdánimọ̀ kan ṣoṣo tí pọọ̀tù RPC ní: Ohunkóhun tí ó bá lè dé pọọ̀tù náà lè pè é.

### Bẹ̀rẹ̀ Zebra kí o sì jẹ́ kó muuṣiṣẹ́pọ̀

```bash
zebrad
```

Zebra ń ka ìṣètò náà láti ibi àìyípadà. Fi `-c /path/to/zebrad.toml` ránṣẹ́ láti lo fáìlì míràn. Dúró kí ìmuuṣiṣẹ́pọ̀ náà parí. Àkọsílẹ̀ iṣẹ́ náà ń fi `sync_percent=100.000%` hàn nígbà tí ó bá parí ([Ìwé: Ṣíṣiṣẹ́ zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Nódù Kíkún (full node)](/zcash-tech/zebra-full-node) ṣàlàyé ohun èlò àti àyè disiki.

### Ṣàyẹ̀wò rẹ̀ pẹ̀lú getblocktemplate

`getblocktemplate` ni ìpè tí sọ́fitiwia mining ń ṣe láti gba iṣẹ́, nítorí náà ó tún jẹ́ àyẹ̀wò tó yára jù lọ ([Ìwé: Ṣíṣe àyẹ̀wò ìṣètò náà](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Fi ohun tó wà nínú fáìlì cookie rẹ sí ipò `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Ìṣètò tó ń ṣiṣẹ́ yóò dá ohun `result` kan padà pẹ̀lú àwọn pápá tí miner nílò, lára wọn ni `previousblockhash`, `coinbasetxn`, `target` àti `height`. Bí o bá ṣètò `extra_coinbase_data`, Ìwé náà ṣàlàyé bí o ṣe lè rí àmì rẹ nínú `coinbasetxn.data`.

### Darí sọ́fitiwia mining rẹ sí i

Fún sọ́fitiwia mining tàbí Púùlù rẹ ní ojú ìparí RPC, `127.0.0.1:8232`, àti orúkọ olùlò àti ọ̀rọ̀ aṣínà láti inú cookie náà. Ìwé náà sọ pé Zebra “ń ṣètìlẹ́yìn fún àwọn ọ̀nà RPC tí a nílò láti ṣiṣẹ́ ọ̀pọ̀ jù lọ sọ́fitiwia Púùlù mining” ([Ìwé: Ṣiṣẹ́ Púùlù mining](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Àwọn àlàyé 2 láti inú Ìwé náà kí o tó yan sọ́fitiwia:

- **Fún ìdánwò nìkan ni s-nomp.** Ìwé náà pe ìṣètò s-nomp rẹ̀ ní “àdánwò”, ó sì sọ pé s-nomp “kò bára mu pẹ̀lú NU5, nítorí náà a ti pa àwọn iṣẹ́ mining kan”. Ìtọ́sọ́nà [Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) rẹ̀ fi kún un pé “a kò tíì ṣe àfikún ìmúdójúìwọ̀n osise fún s-nomp fún NU5 tàbí àwọn Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì (network upgrades) tó tẹ̀ lé e”, ó sì darí àwọn miner tí ń ṣiṣẹ́ gidi sí sọ́fitiwia Púùlù tí ń ṣètìlẹ́yìn fún àwọn ìmúdójúìwọ̀n tó wà lọ́wọ́lọ́wọ́.
- **Zebra ní àkójọpọ̀ tí a ti pèsè sílẹ̀.** Ibi ìpamọ́ Zebra ní ìṣètò Docker Compose nínú [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) tí ń bẹ̀rẹ̀ Zebra pa pọ̀ pẹ̀lú Púùlù mining àti, bí o bá béèrè fún un, miner CPU kan. Púùlù inú rẹ̀ ni s-nomp, ó sì ń bẹ̀rẹ̀ lórí Testnet àyàfi tí o bá yí i padà, nítorí náà lò ó gẹ́gẹ́ bí ọ̀nà láti kọ́ bí àwọn ẹ̀yà náà ṣe ń ṣiṣẹ́ pọ̀.

### Ọ̀nà Docker

Ọ̀nà tó kúrú jù lọ nínú Ìwé náà ni ìmẹ́ẹ̀jì `zfnd/zebra` Docker, pẹ̀lú Àdírẹ́sì Kírípítò àti pọọ̀tù RPC tí a fi ránṣẹ́ gẹ́gẹ́ bí àwọn oníyí àyíká ([Ìwé: Ṣíṣe mining pẹ̀lú Zebra nínú Docker](https://zebra.zfnd.org/user/mining-docker.html)). Àṣẹ tó wà nísàlẹ̀ yìí jẹ́ ti Ìwé náà pẹ̀lú ìyípadà 1: Ó ń ṣí pọọ̀tù RPC sórí Àdírẹ́sì Kírípítò loopback ti ẹ̀rọ agbalejo nìkan, kí àwọn ẹ̀rọ míràn má bàa lè dé ọ̀dọ̀ rẹ̀.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Èyí ń bẹ̀rẹ̀ nódù Mainnet kan, ó ń ṣí pọọ̀tù P2P (8233) sórí ẹ̀rọ agbalejo Docker, ó sì ń jẹ́ kí ẹ̀rọ agbalejo fúnra rẹ̀ nìkan lè dé pọọ̀tù RPC (8232). Tẹ cookie náà jáde pẹ̀lú:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Jẹ́ kí `0.0.0.0` wà nínú `ZEBRA_RPC__LISTEN_ADDR`.** Ìyẹn ni Àdírẹ́sì Kírípítò tí Zebra ń tẹ́tí sí nínú container náà. Docker ń darí pọọ̀tù tí a ti ṣí lọ sí ojú-ọ̀nà Nẹ́tíwọ́ọ̀kì ti container fúnra rẹ̀, nítorí náà Zebra tí ń tẹ́tí sí `127.0.0.1` nínú container kò ní gba ìsopọ̀ náà, kódà láti ọ̀dọ̀ ẹ̀rọ agbalejo. `127.0.0.1:` tó wà níwájú `-p` ni ń jẹ́ kí pọọ̀tù náà má ṣí sí Nẹ́tíwọ́ọ̀kì.
- **Àṣẹ Ìwé náà** ń ṣí pọọ̀tù RPC pẹ̀lú `-p 8232:8232`, èyí tí ń ṣí i sórí gbogbo ojú-ọ̀nà Nẹ́tíwọ́ọ̀kì ti ẹ̀rọ agbalejo.
- **Láti ṣe àdánwò lórí Testnet**, fi `-e ZEBRA_NETWORK__NETWORK="Testnet"` kún un, ṣètò `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, ṣí `-p 18233:18233` àti `-p 127.0.0.1:18232:18232`, kí o sì pèsè Àdírẹ́sì Kírípítò Testnet kan. Àdírẹ́sì Kírípítò Mainnet ń dí Zebra lọ́wọ́ láti bẹ̀rẹ̀ lórí Testnet, bẹ́ẹ̀ náà ni òdìkejì rẹ̀.

Sísan èrè fún àwọn miner àti ìṣàkóso Àpò Owó (wallet) wà níta abala yìí. Fún apá Àpò Owó, wo [Zallet](/zcash-tech/zallet).

## Àwọn Ìmọ̀ràn àti Àwọn Ọ̀nà Tó Dáa Jù

- **Ìjẹ́rè:** Lo àwọn ẹ̀rọ ìṣirò (WhatToMine, [ẹ̀rọ ìṣirò minezec.org](https://minezec.org/calculator/)). Àwọn nọ́ńbà máa ń yí padà pẹ̀lú iye ZEC, ìwọ̀n hash Nẹ́tíwọ́ọ̀kì, àti iye iná mànàmáná. Z15 Pro ni ẹ̀rọ ìtọ́kasí lọ́wọ́lọ́wọ́ fún àwọn ìdíwọ̀n.
- **Àṣírí (privacy):** Fẹ́ àwọn Àdírẹ́sì Kírípítò ìṣọ̀kan (`u1…`) àti àwọn Púùlù tí kò nílò àkáǹtì jù lọ. Dá àwọn ìsanwó Gbangba bò ní kíákíá. Yẹra fún lílo Àdírẹ́sì Kírípítò kan léraléra.
- **Ààbò:** Lo àwọn ọ̀rọ̀ aṣínà tó lágbára; mú 2FA ṣiṣẹ́ lórí àwọn Púùlù/Àpò Owó. Má ṣe pín àwọn kọ́kọ́rọ́ ìkọ̀kọ̀ láé. Yí àwọn ìwé ẹ̀rí àìyípadà ASIC padà.
- **Ìwádìí ìṣòro:** Bí kò bá sí àwọn ìpín iṣẹ́, ṣàyẹ̀wò firewall, antivirus, tàbí ìṣètò tí kò tọ́. Darapọ̀ mọ́ àwọn àpéjọ bí [forum.zcashcommunity.com](https://forum.zcashcommunity.com) tàbí Reddit r/zec.
- **Àbójútó:** Ṣe àfiwé ìwọ̀n hash lórí Pẹpẹ Àfihàn (dashboard) ASIC pẹ̀lú ìwọ̀n hash tí Púùlù ròyìn. Ṣèwádìí àwọn ìpín iṣẹ́ tí a kọ̀ tàbí tí ó ti kọjá àkókò. Jẹ́ kí ìsopọ̀ dúró ṣinṣin.
- **Àyíká:** Mining ń jẹ agbára; lo àwọn orísun agbára tí a lè tún ṣe bí ó bá ṣeé ṣe. Lílo ooru lẹ́ẹ̀kan sí i lè dín díẹ̀ nínú ináwó kù ní àwọn ibi tí ojú ọjọ́ wọn tútù.
- **Àwọn ìmúdójúìwọ̀n:** Zcash ń bá a lọ láti máa dàgbà. Ṣàyẹ̀wò àwọn orísun osise fún àwọn ìyípadà Nẹ́tíwọ́ọ̀kì.

## Àwọn ojúewé tó jọmọ́

- [Zcash Àwọn Púùlù Mining](/using-zcash/zcash-mining-pools) — àtòkọ Púùlù àti àwọn àfiwé
- [Zcash Ètò Ìṣúnná Owó](/start-here/zcash-monetary-policy) — àwọn èrè Búlọ́ọ̀kù àti ìtújáde owó
- [Àwọn Àpò Owó](/using-zcash/wallets) — yan Àpò Owó fún àwọn ìsanwó
- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) — ṣiṣẹ́ nódù tìrẹ
- [minezec.org](https://minezec.org/) — ìtọ́sọ́nà mining tó dojú kọ Àṣírí (nílé, tí ẹlòmíràn ń gbàlejò, yíyá, àwọn Púùlù tí kò nílò àkáǹtì)
