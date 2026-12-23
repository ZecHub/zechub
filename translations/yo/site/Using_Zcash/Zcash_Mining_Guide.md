<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-ewé"/>
</a>

# Zcash Ìtọ́sọ́nà Mining: Dídarapọ̀ mọ́ Púùlù Mining pẹ̀lú Ẹ̀rọ Ti Ẹni Kọ̀ọ̀kan

Darí Equihash ASIC rẹ (tàbí GPU fún eré ìnàjú) sí Púùlù kan, pín iṣẹ́ náà pẹ̀lú àwọn miner mìíràn, kí o sì máa gba ZEC owó ìsanwó déédéé dípò kí o dúró fún ọ̀pọ̀ ọdún de Búlọ́ọ̀kù àdáwà.

> **Àfikún ìwé kíkà**  
> Fún ìtọ́sọ́nà pápá àfikún tó dá lórí Àṣírí nípa mining nílé (títí kan iná 240 V àti lílo ooru padà), àwọn Púùlù tí kò nílò àkáǹtì/KYC, owó ìsanwó tí a dáàbò bò, mining tí a gbàlejò, àti yíyá hashrate, wo [minezec.org](https://minezec.org/). Ó jẹ́ ohun èlò àwùjọ olómìnira.

## Ní ṣókí

* Zcash ń lo [Equihash](/zcash-tech/equihash) proof of work. Àwọn ASIC ló ń ṣàkóso Nẹ́tíwọ́ọ̀kì náà, nítorí náà àwọn GPU jẹ́ fún àwọn olùfẹ́ eré ìnàjú àti ìdánwò ní pàtàkì.
* Mining àdáwà kì í sábà rí Búlọ́ọ̀kù fún àwọn ètò kéékèèké. Púùlù kan máa ń so hashrate pọ̀, ó sì san ìpín kan fún ọ nínú Búlọ́ọ̀kù kọ̀ọ̀kan tí ó bá rí.
* O nílò ohun mẹ́ta: Àdírẹ́sì Kírípítò Zcash fún owó ìsanwó, ẹ̀rọ mining, àti sọ́fítíwẹ́ mining (tàbí Pẹpẹ Àfihàn tí a ṣe sínú ASIC).
* Fẹ́ràn àwọn Àdírẹ́sì (`u1…`) tí a so pọ̀ fún owó ìsanwó Tí a dáàbò bò níbi tí Púùlù ti gbà wọ́n. Dáàbò bo àwọn owó ìsanwó Gbangba kíákíá.
* Àwọn Púùlù yàtọ̀ síra nípa owó (ó sábà jẹ́ 0–3%), ọ̀nà ìsanwó (PPLNS, PPS+, TIDES, àti bẹ́ẹ̀ bẹ́ẹ̀ lọ), owó ìsanwó tó kéré jù, àtìlẹ́yìn fún àwọn owó tí a dáàbò bò, àti ibi tí sẹ́fà wà.
* Ṣàyẹ̀wò èrè ṣáájú: Iye owó iná mànàmáná, iye ẹ̀rọ, àti iye owó ZEC ló pinnu bóyá mining lè mú èrè wá rárá.
* Ọ̀nà fún àwọn tó ní ìrírí: Ṣe nódù Zebra tìrẹ, kí o sì ṣe mining lòdì sí RPC `getblocktemplate` rẹ̀.

## Àlàyé Pàtàkì

Mining ni ọ̀nà tí a fi ń ṣe àwọn Búlọ́ọ̀kù Zcash tuntun. Àwọn miner máa ń bá ara wọn díje láti yanjú ìṣòro Equihash kan; ẹni àkọ́kọ́ tó rí ojútùú tó bófin mu ni yóò fi Búlọ́ọ̀kù tó kàn kún un, yóò sì gba ẹ̀san Búlọ́ọ̀kù náà. Bí o bá ń fi hashrate púpọ̀ sí i kún un, bẹ́ẹ̀ ni o ṣe lè borí lọ́pọ̀ ìgbà, ṣùgbọ́n ní ìfiwéra pẹ̀lú Nẹ́tíwọ́ọ̀kì òde òní, ẹ̀rọ mining ilé kan ṣoṣo kì í sábà borí fúnra rẹ̀.

Púùlù mining ń yanjú ìṣòro yìí. Púùlù náà máa ń fún miner kọ̀ọ̀kan ní àwọn iṣẹ́ kéékèèké tí a ń pè ní shares. Gbogbo share tí a bá gbà jẹ́ ẹ̀rí pé o ti kó hashrate rẹ̀ kún un. Nígbà tí ẹnikẹ́ni nínú Púùlù bá rí Búlọ́ọ̀kù kan, a máa pín ẹ̀san náà gẹ́gẹ́ bí iye shares, a sì máa sanwó fún ọ láìsí ìwọ̀lé ọwọ́ nígbà tí ìwọ̀ntúnwọ̀nsì rẹ bá kọjá iye tó kéré jù tí Púùlù béèrè.

Ètò náà ní apá márùn-ún, èyí tí a ṣàlàyé ní ìgbésẹ̀ lẹ́yìn ìgbésẹ̀ ní ìsàlẹ̀:

1. Àdírẹ́sì Àpò Owó láti gba owó ìsanwó.
2. Ẹ̀rọ: ASIC Equihash ní pàtàkì (GPU fún eré ìnàjú/ìdánwò nìkan).
3. Púùlù kan (àwọn àṣàyàn tó nílò àkáǹtì àti èyí tí kò nílò àkáǹtì wà).
4. Sọ́fítíwẹ́ mining tí a darí sí olupin stratum Púùlù, pẹ̀lú `YOUR_ADDRESS.WORKER_NAME` gẹ́gẹ́ bí orúkọ olùlò.
5. Ìtọ́jú: Àwọn share tí a gbà, hashrate, iwọ̀n otútù, àti ìwọ̀ntúnwọ̀nsì tí a kò tíì san.

## Ìfáárà

Zcash (ZEC) jẹ́ owó oní-nọ́ńbà tó dá lórí Àṣírí, tó ń lo algorithm proof-of-work Equihash fún mining. Mining Zcash túmọ̀ sí lílo agbára ìṣirò láti yanjú àwọn ìṣòro ìṣirò tó díjú, fìdí àwọn Ìṣípò Owó múlẹ̀, àti láti dáàbò bo Nẹ́tíwọ́ọ̀kì ní pàṣípààrọ̀ fún àwọn ẹ̀san ZEC. Nítorí ìṣòro gíga ti Nẹ́tíwọ́ọ̀kì, a kò dámọ̀ràn mining àdáwà fún ọ̀pọ̀ àwọn olùlò. Dídarapọ̀ mọ́ Púùlù mining ni ọ̀nà tó dára jù láti rí ẹ̀san déédéé nípa pípín agbára hash rẹ pẹ̀lú àwọn ẹlòmíràn.

Ìtọ́sọ́nà yìí dojúkọ mining Zcash pẹ̀lú ẹ̀rọ ti ẹni kọ̀ọ̀kan. Àwọn ASIC ṣiṣẹ́ dáadáa ju àwọn GPU lọ gan-an. Ṣàyẹ̀wò èrè pẹ̀lú irinṣẹ́ bíi [WhatToMine](https://whattomine.com/) tàbí ẹ̀rọ ìṣirò [minezec.org calculator](https://minezec.org/calculator/), nítorí iye owó iná mànàmáná, iye ẹ̀rọ, àti iye owó ZEC máa ń yí èsì padà. Mining lè má ṣe èrè fún gbogbo ènìyàn; ṣe ìwádìí nípa àwọn òfin agbègbè àti iye owó agbára.

### Àkókò Búlọ́ọ̀kù àti ẹ̀san

NU7 mú ZIP ṣiṣẹ́, èyí tó dín àkókò àfojúsùn Búlọ́ọ̀kù kù láti ìṣẹ́jú-àáyá 75 sí ìṣẹ́jú-àáyá 25 (Búlọ́ọ̀kù 3,456 lójúmọ́), tó sì ṣètò owó ìrànwọ́ Búlọ́ọ̀kù sí 0.52083333 ZEC. Nínú owó ìrànwọ́ kọ̀ọ̀kan, 80% lọ sí miner (~0.4167 ZEC), 12% lọ sí owó ìpamọ́ tí àwọn oní-owó ń ṣàkóso, àti 8% lọ sí Zcash Community Grants. Iye owó tuntun tí a ń pèsè lójúmọ́ ṣì fẹ́rẹ̀ẹ́ jẹ́ bákan náà bí ó ti rí ṣáájú NU7 nítorí pé àwọn Búlọ́ọ̀kù ń dé ní ìlọ́po mẹ́ta sí i. Àárín àkókò halving jẹ́ Búlọ́ọ̀kù 5,040,000. Wo [Zcash Ìlànà Owó](/zcash-tech/zcash-monetary-policy) fún gbogbo àkókò náà.

Fún miner, èyí túmọ̀ sí pé àwọn Búlọ́ọ̀kù àti shares Púùlù máa ń dé lọ́pọ̀ ìgbà, ṣùgbọ́n ẹ̀san kọ̀ọ̀kan kéré sí i. Ìpín tí o lè retí nínú ẹ̀san ojoojúmọ́ ṣì sinmi lórí hashrate rẹ ní ìfiwéra pẹ̀lú gbogbo Nẹ́tíwọ́ọ̀kì.

## Ohun Tí A Béèrè

### Ẹ̀rọ

**ASIC Mining (a dámọ̀ràn):**

- Àwọn ASIC tó bá Equihash mu bíi Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) tàbí àwọn ẹ̀rọ ìṣáájú jara Z15.
- Àwọn ASIC Equihash oníwọ̀n kíkún òde òní sábà máa ń nílò ẹ̀ka iná 200–240 V àkànṣe (bíi ibi ìtẹ̀sí waya ẹ̀rọ gbígbẹ aṣọ). Ṣètò fún ẹrù iná tó ń lọ lọ́wọ́ àti fífi ẹ̀rọ iná sílẹ̀ dáadáa.
- Àwọn ẹ̀rọ wọ̀nyí ń pariwo (~75 dB), wọ́n sì ń mú ooru púpọ̀ jáde. Wọ́n yẹ fún àwọn ibi àkànṣe bíi gareji, yàrá iṣẹ́, tàbí òde. A lè tún lo ooru náà fún gbígbóná yàrá ní àwọn oṣù tútù.
- Ra lọ́dọ̀ àwọn orísun tó ṣeé gbẹ́kẹ̀lé. Àwọn ẹ̀rọ kéékèèké tó ń lo agbára díẹ̀ fún ilé ṣì ń wà ní ìdàgbàsókè; ṣàyẹ̀wò àwọn àlàyé ẹ̀rọ kí o tó rà á.

**GPU Mining (fún eré ìnàjú/ìdánwò nìkan):**

- Àwọn GPU NVIDIA tàbí AMD pẹ̀lú VRAM tó kéré tán 4 GB (fún àpẹẹrẹ, RTX 3060 tàbí irú rẹ̀).
- Wọ́n kò ṣiṣẹ́ dáadáa tó àwọn ASIC. Àwọn ẹ̀rọ GPU púpọ̀ lè dé hashrate tó bójú mu, ṣùgbọ́n wọn kò lè díje ní ti èrè.
- Ó nílò modabodu tó yẹ, PSU tó tó, àti ètò ìtútù tó dára.

**Gbogbogbò:** Íńtánẹ́ẹ̀tì tó dúró ṣinṣin àti kọ̀ǹpútà fún ìṣètò/ìtọ́jú. Àwọn ASIC ló ń ṣàkóso Nẹ́tíwọ́ọ̀kì.

### Sọ́fítíwẹ́

- **Ètò Ìṣiṣẹ́:** Windows 10/11 tàbí Linux (a dámọ̀ràn Ubuntu fún ìdúróṣinṣin).
- **Sọ́fítíwẹ́ Mining:**
  - Fún àwọn ASIC: Lo firmware/Pẹpẹ Àfihàn tí a ṣe sínú rẹ̀ láti ọ̀dọ̀ olùṣe ẹ̀rọ (fún àpẹẹrẹ, ojú ìkànnì Bitmain).
  - Fún àwọn GPU: lolMiner (ó ṣe àtìlẹ́yìn fún AMD/NVIDIA), GMiner, tàbí miniZ (tó dá lórí NVIDIA). Gba wọ́n láti ibi ìpamọ́ GitHub òṣìṣẹ́ (fún àpẹẹrẹ, github.com/Lolliedieb/lolMiner-releases).
- **Àpò Owó:** Àpò Owó Zcash láti gba owó ìsanwó. Àwọn tí a dámọ̀ràn:
  - Tí a dáàbò bò / tí a so pọ̀: ZODL Wallet, Zingo (Fóònù/Ojú-iṣẹ́), Zkool (fóònù/ojú-iṣẹ́).
  - Fẹ́ràn Àdírẹ́sì (`u1…`) tí a so pọ̀ fún owó ìsanwó Tí a dáàbò bò níbi tí Púùlù bá ti gbà á.
  - Àwọn Àdírẹ́sì Gbangba (`t1…`) rọrùn sí i, ṣùgbọ́n wọn kò ní Àṣírí tó pọ̀ tó — dáàbò bo àwọn owó náà kíákíá.
  - Gba láti [wallets](/using-zcash/wallets). Ṣe àfikún ààbò sí Ọ̀rọ̀ Ìmúpadàbọ̀ rẹ.

### Àwọn Ohun Mìíràn

- **Iná Mànàmáná:** Ṣe ìṣirò iye owó náà dáadáa. Z15 Pro máa ń fa ~2.8 kW láìdáwọ́ dúró.
- **Antivirus:** Pa á nígbà ìṣètò nítorí ó lè sàmì sí àwọn miner gẹ́gẹ́ bí ewu.
- **Àwọn àkọsílẹ̀ Àṣírí:** Owó tí a ṣẹ̀ṣẹ̀ ṣe nípasẹ̀ mining kò ní ìtàn ríra lórí chain. Síbẹ̀, àwọn àmì tó wà lẹ́yìn ìṣẹ̀lẹ̀ (àkọsílẹ̀ ríra ẹ̀rọ, owó iná mànàmáná, Àdírẹ́sì IP sí Púùlù) lè ṣì wà. Fẹ́ràn àwọn Púùlù tí kò nílò àkáǹtì àti owó ìsanwó Tí a dáàbò bò níbi tí ó bá ṣeé ṣe.

## Ìtọ́sọ́nà Ìgbésẹ̀-lẹ́yìn-Ìgbésẹ̀ fún Dídarapọ̀ mọ́ Púùlù Mining

### Ìgbésẹ̀ 1: Ṣètò Àpò Owó Zcash Rẹ

1. Gba Àpò Owó kan láti ojú òpó wẹ́ẹ̀bù Zcash òṣìṣẹ́ [wallets](/using-zcash/wallets), kí o sì fi í sí ẹ̀rọ rẹ.
2. Ṣẹ̀dá Àpò Owó tuntun, kí o sì ṣe àfikún ààbò sí Ọ̀rọ̀ Ìmúpadàbọ̀ rẹ.
3. Ṣẹ̀dá Àdírẹ́sì ìgbàwọlé kan. Fẹ́ràn Àdírẹ́sì (`u1…`) tí a so pọ̀ fún owó ìsanwó Tí a dáàbò bò bí Púùlù bá gbà á. Kọ ọ sílẹ̀.
4. Tí o bá ń lo Àdírẹ́sì Gbangba (`t1…`), lò ó fún mining nìkan, kí o sì dáàbò bo owó náà kíákíá.

### Ìgbésẹ̀ 2: Mú Ẹ̀rọ Rẹ Sílẹ̀

**Fún àwọn ASIC:**

1. So ASIC náà mọ́ ẹ̀ka iná 200–240 V tó yẹ àti Ethernet.
2. Wa Àdírẹ́sì IP rẹ nípa lílo ohun èlò ìṣàyẹ̀wò Nẹ́tíwọ́ọ̀kì tàbí irinṣẹ́ olùṣe ẹ̀rọ.
3. Wọ Pẹpẹ Àfihàn wẹ́ẹ̀bù náà (àwọn ìwé-ẹ̀rí àkọ́kọ́ sábà máa ń jẹ́ root/root — yí wọn padà).

**Fún àwọn GPU (fún eré ìnàjú nìkan):**

1. Fi àwọn GPU sínú kọ̀ǹpútà rẹ, kí o sì ṣe àtúnṣe àwọn awakọ̀ (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ṣe àtúnṣe iyára tí o bá ní ìrírí (lo MSI Afterburner fún ìdúróṣinṣin; lépa +100-200 core clock, -500 memory fún lílo agbára tó munadoko).

> **Ìkìlọ̀:** Rí i dájú pé afẹ́fẹ́ ń ṣàn dáadáa. Mining ń mú ooru púpọ̀ jáde. Bẹ̀rẹ̀ díẹ̀díẹ̀ láti dán an wò.

### Ìgbésẹ̀ 3: Yan Púùlù Mining, Kí O sì Darapọ̀ Mọ́ Ọ

Àwọn Púùlù mining máa ń pín iṣẹ́, wọ́n sì pín ẹ̀san gẹ́gẹ́ bí hashrate tí o bá kó kún un. Yan èyí tó bá mu nípa owó (ó sábà jẹ́ 0–3%), ọ̀nà ìsanwó, iye ìsanwó tó kéré jù, àtìlẹ́yìn fún àwọn owó tí a dáàbò bò/tí a so pọ̀, ibi tí sẹ́fà wà (ìdádúró kékeré), ìgbẹ́kẹ̀lé, àti bóyá àkáǹtì tàbí KYC ni a nílò.

**Àwọn Púùlù tí àwùjọ ń lò.** Owó iṣẹ́, iye owó ìsanwó tó kéré jù, àti àwọn òfin lè yí padà — fìdí wọn múlẹ̀ lórí ojú òpó wẹ́ẹ̀bù Púùlù kọ̀ọ̀kan:

- **2Miners** (zec.2miners.com): Owó iṣẹ́ ~1%, PPLNS (àṣàyàn àdáwà wà), kò nílò ìforúkọsílẹ̀.
- **F2Pool** (zec.f2pool.com): Ọ̀nà PPS+ irú rẹ̀, àtìlẹ́yìn fún ọ̀pọ̀ owó.
- **ViaBTC** (zec.viabtc.com): Àwọn àṣàyàn PPS+/PPLNS, àwọn sẹ́fà kárí ayé.
- **AntPool** (zec.antpool.com): Ó ní ìbáṣepọ̀ pẹ̀lú Bitmain, ó sì bá ASIC mu.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Púùlù mining Zcash amọ̀ja láti ọ̀dọ̀ Foundry Digital. Ó ń lo owó ìsanwó PPLNS, ó ń fúnni ní ìtọ́pasẹ̀ ẹ̀san Gbangba àti àtìlẹ́yìn onípele ilé-iṣẹ́. Ó dára jù fún àwọn ilé-iṣẹ́ àti àwọn miner ASIC tó tóbi; ó nílò ìjẹ́rìí àkáǹtì.
- **Luxor**: Púùlù tó ti pẹ́ tí ó ní àwọn àṣàyàn FPPS.
- **Sovright** (mining.sovright.com): Púùlù Zcash kan tí a kọ́ sórí Stratum V2, tí a ń ṣiṣẹ́ gẹ́gẹ́ bí testnet gbogbogbò. Kò tíì sí owó ìsanwó ZEC gidi, nítorí náà ka á sí ọ̀nà láti dán ìṣètò rẹ wò dípò orísun owó. Wo apá àkànṣe tó wà ní ìsàlẹ̀ fún àlàyé.
- Àwọn mìíràn: Kryptex Pool, Sluicey, àti àwọn àṣàyàn kéékèèké tí kò nílò àkáǹtì.

Fún àkójọ ojú-ọ̀nà tó dojúkọ Àṣírí, tó kọ́kọ́ to àwọn Púùlù tí kò nílò àkáǹtì/KYC sí iwájú (títí kan àwọn àṣàyàn pẹ̀lú coinbase tí a dáàbò bò tàbí owó ìsanwó `u1`), wo [minezec.org/pools](https://minezec.org/pools/). Fẹ́ràn àwọn Púùlù kéékèèké níbi tí ó bá ṣeé ṣe láti ṣe àtìlẹ́yìn fún ìṣàkóso aláìní Olùṣàkóso Àárín. Máa ṣàyẹ̀wò àwọn ojú-ọ̀nà stratum tó wà lọ́wọ́lọ́wọ́, owó iṣẹ́, àti àwọn òfin ìsanwó lórí ojú òpó wẹ́ẹ̀bù Púùlù fúnra rẹ̀.

1. Ṣèbẹ̀wò sí ojú òpó wẹ́ẹ̀bù Púùlù náà (tàbí kọ àdírẹ́sì stratum sílẹ̀ fún àwọn Púùlù tí kò nílò àkáǹtì).
2. Ṣẹ̀dá àkáǹtì bí ó bá pọndandan, tàbí lo Àdírẹ́sì Àpò Owó rẹ nìkan.
3. Fi Àdírẹ́sì Àpò Owó Zcash rẹ kún un fún owó ìsanwó.
4. Kọ olupin stratum àti pọ́ọ̀tì Púùlù náà fún agbègbè rẹ sílẹ̀.

### Ìgbésẹ̀ 4: Fi Sọ́fítíwẹ́ Mining Sílẹ̀, Kí O sì Ṣètò Ó

**Fún àwọn ASIC (àpẹẹrẹ: Bitmain Antminer):**

1. Wọ Pẹpẹ Àfihàn wẹ́ẹ̀bù náà.
2. Lọ sí Miner Configuration.
3. Fi àlàyé Púùlù kún un:
   - URL: `stratum+tcp://zec.2miners.com:1010` (tàbí ojú-ọ̀nà tí Púùlù dámọ̀ràn)
   - Orúkọ olùlò: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Ọ̀rọ̀ aṣínà: `x` (tàbí gẹ́gẹ́ bí Púùlù ṣe sọ)
4. Fi pamọ́, kí o sì tún miner náà bẹ̀rẹ̀.

**Fún àwọn GPU (àpẹẹrẹ: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Rọ́pò `YOUR_WALLET_ADDRESS` pẹ̀lú Àdírẹ́sì ZEC rẹ, kí o sì ṣètò orúkọ worker kan. Lo àwọn sẹ́fà agbègbè níbi tí wọ́n bá wà (fún àpẹẹrẹ, `eu.zec.2miners.com:1010`).

**Fún sọ́fítíwẹ́ mìíràn (fún àpẹẹrẹ, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Dán wò:** Jẹ́ kí ó ṣiṣẹ́ fún ìṣẹ́jú 10–15; ṣàyẹ̀wò console fún àwọn share tí a gbà àti hashrate.

### Ìgbésẹ̀ 5: Bẹ̀rẹ̀ Mining, Kí O sì Ṣọ́ Ọ

1. Ṣí miner náà: yóò sopọ̀ mọ́ Púùlù, yóò sì bẹ̀rẹ̀ sí í fi àwọn share ránṣẹ́.
2. Ṣọ́ ọ nípasẹ̀:
   - Pẹpẹ Àfihàn Púùlù (wá nípasẹ̀ Àdírẹ́sì Àpò Owó fún àwọn Púùlù tí kò nílò àkáǹtì): hashrate, ìwọ̀ntúnwọ̀nsì tí a kò tíì san, àti ìṣirò.
   - Console sọ́fítíwẹ́ tàbí Pẹpẹ Àfihàn ASIC: Àwọn àṣìṣe, iwọ̀n otútù (má kọjá ààlà tí olùṣe ẹ̀rọ sọ).
   - Àwọn Irinṣẹ́: Lo HiveOS tàbí Ètò Ìṣiṣẹ́ SimpleMining fún ìṣàkóso ẹ̀rọ mining láti ọ̀nà jíjìn.
3. Owó ìsanwó: Ọ̀pọ̀ Púùlù máa ń sanwó láìsí ìwọ̀lé ọwọ́ nígbà tí o bá dé iye tó kéré jù (fún àpẹẹrẹ, 0.05 ZEC). Ṣàyẹ̀wò àwọn òfin Púùlù náà.

### Ìtọ́jú Púùlù Foundry Zcash

Fún àwọn olùlò Púùlù Foundry Zcash:

- Ṣọ́ bí miner ṣe ń ṣiṣẹ́ nípasẹ̀ Pẹpẹ Àfihàn Púùlù Foundry.
- Ṣàyẹ̀wò:
  - Àwọn worker tó ń ṣiṣẹ́
  - Hashrate tí a ròyìn
  - Àwọn share tí a gbà
  - Ẹ̀san tí a fojú díwọ̀n
  - Ipò owó ìsanwó

Nítorí pé Foundry ń lo àwòṣe ẹ̀san PPLNS, ẹ̀san mining sinmi lórí shares tí a kó jọ láàárín àkókò ẹ̀san Púùlù dípò hashrate lẹ́sẹ̀kẹsẹ̀ nìkan.

Àwọn ìṣe ìtọ́jú tí a dámọ̀ràn:

- Fi hashrate Pẹpẹ Àfihàn ASIC wé hashrate tí Foundry ròyìn.
- Ṣàyẹ̀wò àwọn share tí a kọ̀, àwọn share tó ti pẹ́, tàbí ìsopọ̀ tó ń já.
- Jẹ́ kí ìsopọ̀ Nẹ́tíwọ́ọ̀kì dúró ṣinṣin nítorí pé àkókò tí Nẹ́tíwọ́ọ̀kì kò ṣiṣẹ́ máa ń dín iye shares tí a fi ránṣẹ́ àti ẹ̀san tó ṣeé ṣe kù.

## Àwọn Ọ̀nà Mìíràn Láti Gba Hashrate

- **Mining tí a gbàlejò:** Ẹ̀rọ náà jẹ́ tìrẹ; ilé-iṣẹ́ kan ń bójú tó agbára, ìtútù, àti àtúnṣe lọ́pọ̀ ìgbà. Ìwọ ṣì ń yan Púùlù àti Àdírẹ́sì ìsanwó. Wo [minezec.org hosted mining](https://minezec.org/hosting/).
- **Yíyá hashrate:** Yá hashrate Equihash lórí ọjà kan, kí o sì darí rẹ̀ sí Púùlù kan. Kò sí ẹ̀rọ tó nílò ibi ìpamọ́, ṣùgbọ́n iye owó lè ju owó tí a rí lọ, àwọn iye owó sì máa ń yí padà. Wo [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Púùlù Testnet àti Nẹ́tíwọ́ọ̀kì Relay

Sovright (sovright.com) ń ṣiṣẹ́ Púùlù mining Stratum V2 àti Nẹ́tíwọ́ọ̀kì relay Búlọ́ọ̀kù ọ̀tọ̀. Iṣẹ́ wọn yàtọ̀, nítorí náà a ṣàlàyé wọn lọ́tọ̀ ní ìsàlẹ̀.

### Púùlù Mining (mining.sovright.com)

Púùlù Sovright ń ṣiṣẹ́ lórí testnet Zcash gbogbogbò (NU6, Stratum V2), kì í ṣe mainnet. Testnet náà kì í san ZEC gidi. Lò ó láti dán ìṣètò miner rẹ wò, kì í ṣe láti jèrè owó.

- Kò nílò àkáǹtì láti bẹ̀rẹ̀. Darí miner Equihash CPU tàbí ASIC sí Púùlù náà, àwọn share rẹ yóò sì hàn lórí Pẹpẹ Àfihàn láàyè.
- Sovright tún ń tẹ proxy Stratum V2 orísun-ìmọ̀ jáde fún àwọn miner tó fẹ́ yan àwọn àwòṣe Búlọ́ọ̀kù tiwọn dípò kí wọ́n kan gba àwọn iṣẹ́ Púùlù náà:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Darí miner rẹ sí proxy náà dípò sí Púùlù náà tààrà:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  pẹ̀lú orúkọ worker bíi `yourname.rig1`.

- Ojú-ewé ìfihàn gbangba Sovright sọ pé ìlànà rẹ̀ ni “fi gbogbo rẹ̀ kún un” fún àwọn Ìṣípò Owó tí a dáàbò bò, èyí tó yàtọ̀ sí àwọn Púùlù kan tó ń yọ wọ́n kúrò. Búlọ́ọ̀kù kọ̀ọ̀kan ní ìjẹ́rìí tí a fọwọ́ sí, kí a lè ṣàyẹ̀wò ìlànà náà lọ́tọ̀.
- Ṣẹ̀dá àkáǹtì ní mining.sovright.com (Google tàbí wọlé pẹ̀lú ímeèlì) láti tọ́pa àwọn worker tìrẹ dípò dátà àpẹẹrẹ inú Pẹpẹ Àfihàn.

### Nẹ́tíwọ́ọ̀kì Relay (relay.sovright.com)

Sovright tún ń ṣiṣẹ́ Nẹ́tíwọ́ọ̀kì relay Búlọ́ọ̀kù gbogbogbò lórí mainnet Zcash lọ́tọ̀. Nígbà tí Púùlù kan bá rí Búlọ́ọ̀kù kan, bí ó ṣe yára tí Búlọ́ọ̀kù náà ṣe dé ọ̀dọ̀ apá yòókù ti Nẹ́tíwọ́ọ̀kì ló máa ń pinnu iye ìgbà tí a óò sọ ọ́ di aláìlò, ìyẹn ni pé yóò pàdánù eré ìdíje ìtànkálẹ̀, ẹ̀san rẹ̀ yóò sì sọnù. Relay náà máa ń fi àwọn Búlọ́ọ̀kù ránṣẹ́ káàkiri agbègbè mẹ́rin nípa lílo ìrànṣẹ́ Búlọ́ọ̀kù kéékèèké pẹ̀lú àtúnṣe àṣìṣe ìtẹ̀síwájú.

Pẹpẹ Àfihàn gbogbogbò ń fi ipa rẹ̀ hàn ní àkókò gidi: Àwọn agbègbè tó ní ìsopọ̀ relay máa ń rí àwọn Búlọ́ọ̀kù tuntun kí àkókò tó pé ìdajì àkókò tí ìfọ̀rọ̀wérọ̀ ẹlẹgbẹ́ sí ẹlẹgbẹ́ lásán máa ń gba, Pẹpẹ Àfihàn náà sì ń tọ́pa ìwọ̀n àwọn Búlọ́ọ̀kù tí a sọ di aláìlò ní Nẹ́tíwọ́ọ̀kì ní àkókò gidi.

Èyí jẹ́ ètò amáyédẹrùn fún àwọn olùṣiṣẹ́ Púùlù, kì í ṣe fún àwọn miner kọ̀ọ̀kan. Ibi ìpamọ́ mining-infra orísun-ìmọ̀ Sovright ṣàlàyé ẹnu-ọ̀nà relay submitblock kan fún fífi àwọn Búlọ́ọ̀kù tí a rí ká sínú mesh kíákíá ju P2P abinibi lọ. Láti sopọ̀, kàn sí Sovright tààrà (support@sovright.com) fún àwọn Àdírẹ́sì ẹlẹgbẹ́ relay àti kọ́kọ́rọ́ ìfàṣẹsí.

## Mining lòdì sí nódù Zebra tìrẹ

Gbogbo ohun tó wà lókè yìí ń darí miner rẹ sí Púùlù ẹlòmíràn. Ọ̀nà kejì ni láti ṣiṣẹ́ nódù tìrẹ kí sọ́fítíwè mining rẹ sì béèrè iṣẹ́ lọ́wọ́ rẹ̀. Níwọ̀n bí zcashd ti dá iṣẹ́ dúró ní 18 July 2026, èyí túmọ̀ sí [Zebra](/zcash-tech/zebra-full-node), nódù tí apá yìí ṣe àlàyé nípa rẹ̀.

Iṣẹ́ Zebra kéré, ó sì ṣe kedere: ó ń kọ àwọn àdàkọ búlọ́ọ̀kù, ó sì ń gba àwọn búlọ́ọ̀kù tí a ti yanjú kọjá ojú-ọ̀nà RPC rẹ̀. Sọ́fítíwè mining ló ń ṣe ìṣirò hash, iṣẹ́ sọ́fítíwè Púùlù sì ni láti pín èrè láàárín àwọn miner púpọ̀. Bóyá mining nìkan lè rí búlọ́ọ̀kù rí dá lórí ìpín rẹ nínú agbára hash Nẹ́tíwọ́ọ̀kì, èyí tí apá yìí kò gbìyànjú láti ṣírò. Ìdí nìyẹn tí ìfáárà sí ojú-ewé yìí kò fi dámọ̀ràn mining nìkan fún ọ̀pọ̀lọpọ̀ àwọn olùlò.

Àwọn ìgbésẹ̀ náà tẹ̀lé ojú-ewé Ìwé Zebra méjì, [Mining Zcash pẹ̀lú Zebra](https://zebra.zfnd.org/user/mining.html) àti [Mining pẹ̀lú Zebra nínú Docker](https://zebra.zfnd.org/user/mining-docker.html), gẹ́gẹ́ bí wọ́n ṣe rí ní 8 October 2026. Àwọn orúkọ kọ́kọ́rọ́ àti àwọn àṣàyàn àìyípadà máa ń yí padà láàárín àwọn ìtújáde, nítorí náà, ṣàyẹ̀wò Ìwé náà kí o tó gbẹ́kẹ̀ lé ọ̀kan.

### Ṣètò Àdírẹ́sì tí yóò gba èrè náà

Ṣẹ̀dá fáìlì ìṣètò kan pẹ̀lú àwọn ètò àìyípadà, lẹ́yìn náà ṣàtúnṣe rẹ̀:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

A nílò Àdírẹ́sì miner kan ([Ìwé: Àdírẹ́sì Miner](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra gba Àdírẹ́sì Gbangba P2PKH tàbí P2SH, Àdírẹ́sì Sapling, tàbí Àdírẹ́sì Àjọṣepọ̀ kan. Fún Àdírẹ́sì Àjọṣepọ̀ tó ní olùgbà ju ẹyọ kan lọ, Ìwé náà sọ pé Zebra máa ń sanwó fún olùgbà kan ṣoṣo, “ó sì máa ń fẹ́ràn Orchard, lẹ́yìn náà Sapling, lẹ́yìn náà Gbangba”.

Àwọn kọ́kọ́rọ́ àṣàyàn méjì wọ apá `[mining]` kan náà:

| Kọ́kọ́rọ́ | Ohun tó ń ṣe | Ààlà |
|---|---|---|
| `extra_coinbase_data` | Ó fi àmì Gbangba kún un, bíi orúkọ Púùlù, sí àbáwọlé coinbase ti gbogbo búlọ́ọ̀kù tí o bá ń ṣe mining rẹ̀, lẹ́yìn àmì tirẹ̀ ti Zebra ([Ìwé](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Tí ó bá ju bẹ́ẹ̀ lọ, “Zebra kọ̀ láti bẹ̀rẹ̀” |
| `miner_memo` | Ó so Ọ̀rọ̀ Ìfiránṣẹ́ Tí a dáàbò bò mọ́ àbájáde èrè náà. Láìdàbí `extra_coinbase_data`, èyí kì í ṣe Gbangba: ẹni tó ní viewing key fún Àdírẹ́sì tó ń gbà á nìkan ló lè kà á ([Ìwé](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Ó ń ṣiṣẹ́ nígbà tí èrè náà bá lọ sí olùgbà Tí a dáàbò bò nìkan. Pẹ̀lú Àdírẹ́sì Gbangba, “kò ní ipa rárá láìsí ìkìlọ̀” |

### Ṣí ibùdó RPC

Sọ́fítíwè mining ń bá Zebra sọ̀rọ̀ lórí JSON-RPC, èyí tí kì í ṣiṣẹ́ títí o fi fún un ní Àdírẹ́sì kan láti tẹ́tí sí ([Ìwé: Apá RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ni ibùdó RPC àṣà lórí Mainnet. `127.0.0.1` ń jẹ́ kí a lè dé ibùdó náà láti ẹ̀rọ kan náà nìkan.

Láti ìgbà Zebra 2.0.0, cookie kan ń dáàbò bo ibùdó RPC, ọ̀nà kan tó jọ èyí tí zcashd lò. Zebra ń kọ cookie náà nígbà tí ojú-ọ̀nà RPC bá bẹ̀rẹ̀, ó sì ń pa á rẹ́ nígbà tí iṣẹ́ bá dáwọ́ dúró. Ní ìbẹ̀rẹ̀, fáìlì náà wà nínú àkójọpọ̀ cache ti Zebra, fún àpẹẹrẹ `/home/user/.cache/zebra/.cookie` lórí Linux, ó sì ní ìlà kan:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` ń gbé fáìlì náà sí ibòmíràn. `rpc.enable_cookie_auth = false` ń pa àyẹ̀wò náà, àti pẹ̀lú rẹ̀ ni ìfọwọ́sí kan ṣoṣo tí ibùdó RPC ní: ohun gbogbo tó lè dé ibùdó náà lè pe e lẹ́yìn náà.

### Bẹ̀rẹ̀ Zebra kí o sì jẹ́ kí ó ṣe ìmúdójúìwọ̀n dátà rẹ̀

```bash
zebrad
```

Zebra ń ka ìṣètò láti ibi àìyípadà. Fi `-c /path/to/zebrad.toml` ránṣẹ́ láti lo fáìlì mìíràn. Dúró de kí ìmúdójúìwọ̀n dátà náà parí. Àkọsílẹ̀ iṣẹ́ náà máa ń fi `sync_percent=100.000%` hàn nígbà tó bá parí ([Ìwé: Ṣíṣiṣẹ́ zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) ṣe àlàyé nípa ẹ̀rọ àti àyè disiki.

### Ṣàyẹ̀wò rẹ̀ pẹ̀lú getblocktemplate

`getblocktemplate` ni ìpè tí sọ́fítíwè mining ń lò láti gba iṣẹ́, nítorí náà ó tún jẹ́ àyẹ̀wò tó yára jù ([Ìwé: Ṣíṣàyẹ̀wò ìṣètò náà](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Fi àkóónú fáìlì cookie rẹ sí ipò `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Ìṣètò tó ń ṣiṣẹ́ máa dá ohun `result` kan padà pẹ̀lú àwọn pápá tí miner nílò, títí kan `previousblockhash`, `coinbasetxn`, `target` àti `height`. Tí o bá ṣètò `extra_coinbase_data`, Ìwé náà ṣàlàyé bí o ṣe lè rí àmì rẹ nínú `coinbasetxn.data`.

### Darí sọ́fítíwè mining rẹ síbẹ̀

Fún sọ́fítíwè mining tàbí Púùlù rẹ ní ojú-ọ̀nà RPC, `127.0.0.1:8232`, àti orúkọ olùlò àti ọ̀rọ̀ aṣínà láti inú cookie náà. Ìwé náà sọ pé Zebra “ń ṣe àtìlẹ́yìn fún àwọn ọ̀nà RPC tí a nílò láti ṣiṣẹ́ ọ̀pọ̀ sọ́fítíwè Púùlù mining” ([Ìwé: Ṣiṣẹ́ Púùlù mining](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Àkíyèsí méjì láti inú Ìwé náà kí o tó yan sọ́fítíwè:

- **s-nomp wúlò fún ìdánwò nìkan.** Ìwé náà pe ìṣètò s-nomp rẹ̀ ní “ìdánwò” ó sì sọ pé s-nomp “kò bá NU5 mu, nítorí náà àwọn iṣẹ́ mining kan jẹ́ aláìṣiṣẹ́”. Ìtọ́sọ́nà rẹ̀ fún [Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) fi kún un pé s-nomp “kò tíì gba ìmúdójúìwọ̀n ní ìjọba fún NU5 tàbí àwọn Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì tó tẹ̀lé e” ó sì ń darí àwọn miner iṣẹ́-gidi sí sọ́fítíwè Púùlù tó ń ṣe àtìlẹ́yìn fún àwọn ìmúdójúìwọ̀n lọ́wọ́lọ́wọ́.
- **Zebra pèsè àkójọpọ̀ ètò tó ti ṣetán.** Ibi ìpamọ́ Zebra ní ìṣètò Compose Docker kan nínú [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) tó ń bẹ̀rẹ̀ Zebra papọ̀ pẹ̀lú Púùlù mining àti, tí o bá béèrè fún un, miner CPU kan. Púùlù tó wà nínú rẹ̀ jẹ́ s-nomp, ó sì bẹ̀rẹ̀ lórí Testnet àyàfi tí o bá yí i padà, nítorí náà, lò ó gẹ́gẹ́ bí ọ̀nà láti kọ́ bí àwọn ẹ̀yà ọ̀tọ̀ọ̀tọ̀ ṣe ń ṣiṣẹ́ pọ̀.

### Ọ̀nà Docker

Ọ̀nà tó kúrú jù nínú Ìwé náà ni àwòrán `zfnd/zebra` Docker, tí a ti fi Àdírẹ́sì àti ibùdó RPC ránṣẹ́ gẹ́gẹ́ bí àyípadà àyíká ([Ìwé: Mining pẹ̀lú Zebra nínú Docker](https://zebra.zfnd.org/user/mining-docker.html)). Àṣẹ tó wà nísàlẹ̀ yìí jẹ́ ti Ìwé náà pẹ̀lú àtúnṣe kan: ó ń ṣe ìtẹ̀jáde ibùdó RPC lórí Àdírẹ́sì loopback ti host nìkan, nítorí náà àwọn ẹ̀rọ mìíràn kò lè dé ibùdó náà.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Èyí máa ń bẹ̀rẹ̀ nódù Mainnet, ó ń ṣe ìtẹ̀jáde ibùdó P2P (8233) lórí host Docker, ó sì ń jẹ́ kí a lè dé ibùdó RPC (8232) láti inú host fúnra rẹ̀ nìkan. Tẹ̀ àṣẹ yìí láti tẹ cookie jáde:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Fi `0.0.0.0` sí inú `ZEBRA_RPC__LISTEN_ADDR`.** Èyí ni Àdírẹ́sì tí Zebra ń tẹ́tí sí nínú container. Docker ń darí ibùdó tí a tẹ̀ jáde sí ojú-ọ̀nà Nẹ́tíwọ́ọ̀kì tirẹ̀ ti container, nítorí náà, Zebra tó ń tẹ́tí sí `127.0.0.1` nínú container kì yóò gba ìsopọ̀ náà, kódà láti inú host. `127.0.0.1:` tó wà níwájú `-p` ló ń jẹ́ kí ibùdó náà má wọ Nẹ́tíwọ́ọ̀kì.
- **Àṣẹ Ìwé náà** ń ṣe ìtẹ̀jáde ibùdó RPC pẹ̀lú `-p 8232:8232`, èyí tó ṣí i sí gbogbo ojú-ọ̀nà Nẹ́tíwọ́ọ̀kì ti host.
- **Láti ṣe ìdánrawò lórí Testnet**, fi `-e ZEBRA_NETWORK__NETWORK="Testnet"` kún un, ṣètò `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, tẹ `-p 18233:18233` àti `-p 127.0.0.1:18232:18232` jáde, kí o sì fún un ní Àdírẹ́sì Testnet. Àdírẹ́sì Mainnet yóò dí Zebra lọ́wọ́ láti bẹ̀rẹ̀ lórí Testnet, bẹ́ẹ̀ náà ni èkejì.

Sísanwó fún àwọn miner àti mímú Àpò Owó ni a kò ṣe àlàyé ní apá yìí. Fún apá Àpò Owó, wo [Zallet](/zcash-tech/zallet).

## Àwọn Ìmọ̀ràn àti Àṣà Tó Dára Jù

- **Èrè tí a lè rí:** Lo àwọn ẹ̀rọ ìṣirò (WhatToMine, ẹ̀rọ ìṣirò [minezec.org](https://minezec.org/calculator/)). Àwọn nọ́mbà máa ń yí padà pẹ̀lú iye ZEC, agbára hash Nẹ́tíwọ́ọ̀kì, àti iye owó iná mànàmáná. Z15 Pro ni ẹ̀rọ ìtọ́kasí lọ́wọ́lọ́wọ́ fún ṣíṣe àfojúsùn.
- **Àṣírí:** Ṣe ààyò fún àwọn Àdírẹ́sì àjọṣepọ̀ (`u1…`) àti àwọn Púùlù tí kò béèrè àkáǹtì. Gbé àwọn ìsanwó Gbangba sínú Tí a dáàbò bò kíákíá. Má tún Àdírẹ́sì lò.
- **Ààbò:** Lo àwọn ọ̀rọ̀ aṣínà tó lágbára; mú 2FA ṣiṣẹ́ lórí àwọn Púùlù/Àpò Owó. Má ṣe pín àwọn kọ́kọ́rọ́ àṣírí. Yí àwọn ẹ̀rí ìwọlé ASIC àìyípadà padà.
- **Ṣíṣe àtúnṣe ìṣòro:** Tí kò bá sí àwọn ìpín iṣẹ́, ṣàyẹ̀wò firewall, antivirus, tàbí ìṣètò tí kò tọ́. Darapọ̀ mọ́ àwọn àpéjọ bíi [forum.zcashcommunity.com](https://forum.zcashcommunity.com) tàbí Reddit r/zec.
- **Mímójútó:** Fi agbára hash Pẹpẹ Àfihàn ASIC wé agbára hash tí Púùlù ròyìn. Ṣàyẹ̀wò àwọn ìpín iṣẹ́ tí a kọ̀ tàbí tó ti pẹ́. Jẹ́ kí ìsopọ̀ Nẹ́tíwọ́ọ̀kì dúró ṣinṣin.
- **Àyíká:** Mining ń lo agbára; lo àwọn orísun agbára tó ṣeé tún lò tí ó bá ṣeé ṣe. Àtúnlò ooru lè dín díẹ̀ lára owó kù ní àwọn agbègbè tó tutù.
- **Àwọn ìmúdójúìwọ̀n:** Zcash ń tẹ̀síwájú láti dàgbàsókè. Ṣàyẹ̀wò àwọn orísun ìjọba fún àwọn àyípadà Nẹ́tíwọ́ọ̀kì.

## Àwọn ojú-ewé tó jọ mọ́ ọn

- [Zcash Àwọn Púùlù Mining](/using-zcash/zcash-mining-pools) — àkójọ Púùlù àti ìfiwéra wọn
- [Zcash Ìlànà Owó](/zcash-tech/zcash-monetary-policy) — àwọn èrè búlọ́ọ̀kù àti bí owó ṣe ń wọlé
- [Àwọn Àpò Owó](/using-zcash/wallets) — yan Àpò Owó fún àwọn ìsanwó
- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) — ṣiṣẹ́ nódù tìrẹ
- [minezec.org](https://minezec.org/) — ìtọ́sọ́nà pápá mining tó dojú kọ Àṣírí (ilé, tí a gbàlejò, yíyá, àwọn Púùlù tí kò béèrè àkáǹtì)
