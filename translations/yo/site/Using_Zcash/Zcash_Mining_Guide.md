<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Ìtọ́sọ́nà Mining: Darapọ̀ mọ́ Púùlù Mining pẹ̀lú Ẹ̀rọ Tirẹ

Darí Equihash ASIC rẹ (tàbí GPU fún eré ìnàjú) sí Púùlù kan, pín iṣẹ́ náà pẹ̀lú àwọn miner mìíràn, kí o sì máa gba ZEC Owó ìsanwó déédéé dípò kí o dúró fún ọ̀pọ̀ ọdún de Búlọ́ọ̀kù kan nígbà tí o bá ń ṣiṣẹ́ nìkan.

> **Àfikún ìwé kíkà**  
> Fún ìtọ́sọ́nà àfikún tó dojúkọ Àṣírí nípa mining nílé (títí kan iná 240 V àti lílo ooru padà), àwọn Púùlù tí kò nílò àkọọ́lẹ̀/KYC, àwọn ìsanwó tí a dáàbò bò, mining tí a gbàlejò, àti yíyá hashrate, wo [minezec.org](https://minezec.org/). Èyí jẹ́ ohun èlò àwùjọ olómìnira.

## Ní ṣókí

* Zcash ń lo [Equihash](/zcash-tech/equihash) proof of work. Àwọn ASIC ló ń ṣàkóso Nẹ́tíwọ́ọ̀kì náà, nítorí náà àwọn GPU jẹ́ fún àwọn tó ń ṣe é fún eré ìnàjú àti ìdánwò ní pàtàkì.
* Mining nígbà tí o bá ń ṣiṣẹ́ nìkan kì í sábà rí Búlọ́ọ̀kù kan fún àwọn ètò kéékèèké. Púùlù kan máa ń so hashrate pọ̀, ó sì máa ń san ìpín kan fún ọ nínú gbogbo Búlọ́ọ̀kù tí ó bá rí.
* Ohun mẹ́ta ni o nílò: Àdírẹ́sì Kírípítò Àpò Owó Zcash kan fún àwọn ìsanwó, ẹ̀rọ mining, àti sọ́fítíwè mining (tàbí Pẹpẹ Àfihàn inú ASIC náà).
* Fẹ́ràn àwọn Àdírẹ́sì ìṣọ̀kan (`u1…`) fún àwọn ìsanwó tí a dáàbò bò níbi tí Púùlù ti ń ṣe àtìlẹ́yìn fún wọn. Dáàbò bo àwọn ìsanwó Gbangba ní kíákíá.
* Àwọn Púùlù yàtọ̀ síra nípa Owó Nẹ́tíwọ́ọ̀kì (ìgbà púpọ̀ 0–3%), ọ̀nà ìsanwó (PPLNS, PPS+, TIDES, àti bẹ́ẹ̀ bẹ́ẹ̀ lọ), ìwọ̀n tó kéré jù fún ìsanwó, àtìlẹ́yìn fún ìsanwó tí a dáàbò bò, àti ibi tí sàfà wọn wà.
* Ṣàyẹ̀wò bóyá ó lè mówó wọlé kọ́kọ́: iye owó iná, iye owó ẹ̀rọ, àti iye owó ZEC ló pinnu bóyá mining yóò mówó wọlé rárá.
* Ọ̀nà tó ti ní ìmọ̀ sí i: Ṣe nódù Zebra tìrẹ, kí o sì ṣe mining nípasẹ̀ RPC `getblocktemplate` rẹ.

## Àlàyé Pàtàkì

Mining ni ọ̀nà tí a fi ń ṣe àwọn Búlọ́ọ̀kù Zcash tuntun. Àwọn miner máa ń díje láti yanjú ìṣòro Equihash kan; ojútùú tó bófin mu àkọ́kọ́ ló ń fi Búlọ́ọ̀kù tó kàn kún un, ó sì ń gba èrè Búlọ́ọ̀kù náà. Bí hashrate tí o bá kópa pẹ̀lú ṣe pọ̀ sí i, bẹ́ẹ̀ ni ìgbà tí o bá ń borí ṣe máa ń pọ̀ sí i, ṣùgbọ́n ní ìfiwéra pẹ̀lú Nẹ́tíwọ́ọ̀kì òde òní, ẹ̀rọ mining ilé kan fẹ́rẹ̀ẹ́ má lè borí fúnra rẹ̀ rárá.

Púùlù mining ló ń yanjú ìṣòro yìí. Púùlù náà máa ń fún gbogbo miner ní àwọn apá kéékèèké iṣẹ́ tí a ń pè ní shares. Gbogbo share tí a bá gbà jẹ́ ẹ̀rí pé o kó hashrate rẹ pọ̀ sí i. Nígbà tí ẹnikẹ́ni nínú Púùlù bá rí Búlọ́ọ̀kù kan, a máa pín èrè náà gẹ́gẹ́ bí iye shares, a ó sì sanwó fún ọ láìsí pé o ṣe nǹkan kan nígbà tí ìwọ̀ntúnwọ̀nsì rẹ bá kọjá ìwọ̀n tó kéré jù tí Púùlù béèrè.

Ètò náà ní apá márùn-ún, èyí tí a ṣàlàyé lọ́kọ̀ọ̀kan ní ìsàlẹ̀:

1. Àdírẹ́sì Àpò Owó kan láti gba àwọn ìsanwó.
2. Ẹ̀rọ: pàápàá jù lọ ASIC Equihash kan (àwọn GPU jẹ́ fún eré ìnàjú/ìdánwò nìkan).
3. Púùlù kan (àwọn àṣàyàn tó nílò àkọọ́lẹ̀ àti èyí tí kò nílò àkọọ́lẹ̀ wà).
4. Sọ́fítíwè mining tí a darí sí sàfà stratum Púùlù náà, tí `YOUR_ADDRESS.WORKER_NAME` sì jẹ́ orúkọ aṣàmúlò.
5. Àbójútó: àwọn shares tí a gbà, hashrate, ìwọ̀n otútù, àti ìwọ̀ntúnwọ̀nsì tí a kò tíì san.

## Ìfáárà

Zcash (ZEC) jẹ́ owó orí-nẹ́tíwọ́ọ̀kì tó dojúkọ Àṣírí, tí ó ń lo algoridimu proof-of-work Equihash fún mining. Mining Zcash túmọ̀ sí lílo agbára ìṣirò láti yanjú àwọn ìṣòro ìṣirò tó díjú, láti fìdí àwọn Ìṣípò Owó múlẹ̀, àti láti dáàbò bo Nẹ́tíwọ́ọ̀kì ní pàṣípààrọ̀ àwọn èrè ZEC. Nítorí ìṣòro gíga Nẹ́tíwọ́ọ̀kì náà, a kò dámọ̀ràn mining nígbà tí o bá ń ṣiṣẹ́ nìkan fún ọ̀pọ̀ aṣàmúlò. Dídarapọ̀ mọ́ Púùlù mining ni ọ̀nà tó dára jù láti gba àwọn èrè déédéé nípa sísopọ̀ agbára hash rẹ mọ́ ti àwọn ẹlòmíràn.

Ìtọ́sọ́nà yìí dá lórí mining Zcash pẹ̀lú ẹ̀rọ tìrẹ. Àwọn ASIC ṣiṣẹ́ dáadáa púpọ̀ ju àwọn GPU lọ. Ṣàyẹ̀wò bóyá ó lè mówó wọlé pẹ̀lú irinṣẹ́ bíi [WhatToMine](https://whattomine.com/) tàbí ẹ̀rọ ìṣirò [minezec.org calculator](https://minezec.org/calculator/), nítorí iye owó iná, iye owó ẹ̀rọ, àti iye owó ZEC máa ń yí àbájáde padà. Mining lè má mówó wọlé fún gbogbo ènìyàn; ṣe ìwádìí nípa àwọn òfin agbègbè àti owó agbára.

### Àkókò Búlọ́ọ̀kù àti àwọn èrè

NU7 mú ZIP 218 ṣiṣẹ́, èyí tó dín àkókò Búlọ́ọ̀kù tí a fẹ́ sílẹ̀ kù láti ìṣẹ́jú-àáyá 75 sí ìṣẹ́jú-àáyá 25 (Búlọ́ọ̀kù 3,456 lójúmọ́), tó sì ṣètò ìrànlọ́wọ́ Búlọ́ọ̀kù sí 0.52083333 ZEC. Nínú ìrànlọ́wọ́ kọ̀ọ̀kan, 80% lọ sí miner náà (~0.4167 ZEC), 12% lọ sí owó ìnáwó tí àwọn olùní owó ń ṣàkóso, 8% sì lọ sí Zcash Community Grants. Iye owó tuntun tí a ń ṣe lójúmọ́ ṣì fẹ́rẹ̀ẹ́ jẹ́ bíi ti tẹ́lẹ̀ ṣáájú NU7, nítorí pé Búlọ́ọ̀kù máa ń dé ní ìlọ́po mẹ́ta. Àárín àkókò halving jẹ́ Búlọ́ọ̀kù 5,040,000. Wo [Zcash Ìlànà Owó](/zcash-tech/zcash-monetary-policy) fún gbogbo àkókò náà.

Fún miner, èyí túmọ̀ sí pé àwọn Búlọ́ọ̀kù àti shares Púùlù máa ń dé lọ́pọ̀ ìgbà, tí èrè kọ̀ọ̀kan sì máa ń kéré sí i. Ìpín tí o retí láti rí nínú èrè ojoojúmọ́ ṣì sinmi lórí hashrate rẹ ní ìfiwéra pẹ̀lú gbogbo Nẹ́tíwọ́ọ̀kì.

## Àwọn Ohun Tí A Nílò

### Ẹ̀rọ

**Mining ASIC (a ṣeduro rẹ):**

- Àwọn ASIC tó bá Equihash mu, bíi Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) tàbí àwọn ẹ̀rọ Z15 tó ti wà tẹ́lẹ̀.
- Àwọn ASIC Equihash tó tóbi lọ́wọ́lọ́wọ́ sábà máa ń nílò àyíká iná 200–240 V tirẹ̀ (bíi ti ẹ̀rọ gbígbẹ aṣọ). Gbero ẹrù iná tó ń lọ lọ́wọ́ nígbà gbogbo àti fífi iná síta dáadáa.
- Àwọn ẹ̀rọ wọ̀nyí ń pariwo (~75 dB), wọ́n sì ń mú ooru púpọ̀ jáde. Ó yẹ kí a lò wọ́n ní àwọn ààyè pàtó bíi gareji, ibi iṣẹ́ ọwọ́, tàbí níta. A lè tún lo ooru náà láti mú ilé gbóná ní àwọn oṣù òtútù.
- Ra lọ́dọ̀ àwọn olùtajà tí a lè gbẹ́kẹ̀ lé. Àwọn ẹ̀rọ kéékèèké tó ń lo agbára díẹ̀ fún ilé ṣì ń wà ní ìpele ìdàgbàsókè; ṣàyẹ̀wò àlàyé ẹ̀rọ kí o tó rà á.

**Mining GPU (fún eré ìnàjú/ìdánwò nìkan):**

- Àwọn GPU NVIDIA tàbí AMD tí ó ní VRAM 4 GB ó kéré tán (f.a. RTX 3060 tàbí irú rẹ̀).
- Wọn kéré sí àwọn ASIC gan-an ní iṣẹ́ tó bá agbára mu. Àwọn ẹ̀rọ tó ní ọ̀pọ̀ GPU lè ní hashrate díẹ̀, ṣùgbọ́n wọn kò lè díje ní ti èrè.
- Ó nílò pátákó ìyá tó bá a mu, PSU tó tó, àti ètò ìtútù tó dára.

**Gbogbogbòò:** Íńtánẹ́ẹ̀tì tó dúró ṣinṣin àti kọ̀ǹpútà fún ìṣètò/àbójútó. Àwọn ASIC ló ń ṣàkóso Nẹ́tíwọ́ọ̀kì náà.

### Sọ́fítíwè

- **Ètò Iṣiṣẹ́:** Windows 10/11 tàbí Linux (a dámọ̀ràn Ubuntu fún ìdúróṣinṣin).
- **Sọ́fítíwè Mining:**
  - Fún àwọn ASIC: Lo firmware/Pẹpẹ Àfihàn tí a ti fi sínú ẹ̀rọ láti ọ̀dọ̀ olùṣelọpọ (f.a. ojú-ìbánisọ̀rọ̀ wẹ́ẹ̀bù ti Bitmain).
  - Fún àwọn GPU: lolMiner (ó ń ṣe àtìlẹ́yìn fún AMD/NVIDIA), GMiner, tàbí miniZ (tó dojúkọ NVIDIA). Ṣe ìgbàsílẹ̀ láti ibi ìpamọ́ GitHub òṣìṣẹ́ (f.a. github.com/Lolliedieb/lolMiner-releases).
- **Àpò Owó:** Àpò Owó Zcash kan láti gba àwọn ìsanwó. Àwọn tí a dámọ̀ràn:
  - Tí a dáàbò bò / ìṣọ̀kan: ZODL Wallet, Zingo (Fóònù Alágbèéká/Kọ̀ǹpútà), Zkool (fóònù alágbèéká/kọ̀ǹpútà).
  - Fẹ́ràn Àdírẹ́sì ìṣọ̀kan kan (`u1…`) fún àwọn ìsanwó tí a dáàbò bò níbi tí Púùlù ti ń ṣe àtìlẹ́yìn fún wọn.
  - Àwọn Àdírẹ́sì Gbangba (`t1…`) rọrùn sí i, ṣùgbọ́n wọ́n ní Àṣírí díẹ̀ — dáàbò bo owó náà ní kíákíá.
  - Ṣe ìgbàsílẹ̀ láti [wallets](/using-zcash/wallets). Ṣe àfikún Ọ̀rọ̀ Ìmúpadàbọ̀ rẹ ní ààbò.

### Àwọn Ohun Mìíràn

- **Iná:** Ṣe ìṣirò iye owó náà dáadáa. Z15 Pro kan máa ń lo agbára ~2.8 kW nígbà gbogbo.
- **Ààbò-kòkòrò-ayélujára:** Pa á nígbà ìṣètò nítorí ó lè fojú sí àwọn miner gẹ́gẹ́ bí ewu.
- **Àwọn àkíyèsí Àṣírí:** Owó tuntun tí a ṣẹ̀ṣẹ̀ ṣe ní mining kò ní ìtàn ríra lórí chain. Àwọn àmì tí kì í ṣe ti chain (àkọsílẹ̀ ríra ẹ̀rọ, owó iná, Àdírẹ́sì IP sí Púùlù) ṣì lè wà. Fẹ́ràn àwọn Púùlù tí kò nílò àkọọ́lẹ̀ àti àwọn ìsanwó tí a dáàbò bò níbi tí ó bá ṣeé ṣe.

## Ìtọ́sọ́nà Igbésẹ̀-ní-Igbésẹ̀ Láti Darapọ̀ mọ́ Púùlù Mining

### Ìgbésẹ̀ 1: Ṣètò Àpò Owó Zcash Rẹ

1. Ṣe ìgbàsílẹ̀ àti fífi Àpò Owó kan sí ẹ̀rọ láti ojú-ìbánisọ̀rọ̀ wẹ́ẹ̀bù Zcash òṣìṣẹ́ [wallets](/using-zcash/wallets).
2. Ṣẹ̀dá Àpò Owó tuntun, kí o sì ṣe àfikún Ọ̀rọ̀ Ìmúpadàbọ̀ rẹ ní ààbò.
3. Ṣẹ̀dá Àdírẹ́sì ìgbàwọlé kan. Fẹ́ràn Àdírẹ́sì ìṣọ̀kan (`u1…`) fún àwọn ìsanwó tí a dáàbò bò bí Púùlù náà bá ń ṣe àtìlẹ́yìn fún un. Kọ ọ sílẹ̀.
4. Tí o bá ń lo Àdírẹ́sì Gbangba (`t1…`), lò ó fún mining nìkan, kí o sì dáàbò bo owó náà ní kíákíá.

### Ìgbésẹ̀ 2: Mú Ẹ̀rọ Rẹ Sílẹ̀

**Fún àwọn ASIC:**

1. So ASIC náà mọ́ àyíká iná 200–240 V tó bá a mu àti Íńtánẹ́ẹ̀tì Ethernet.
2. Wá Àdírẹ́sì IP rẹ nípa lílo ẹ̀rọ ìṣàyẹ̀wò Nẹ́tíwọ́ọ̀kì tàbí irinṣẹ́ olùṣelọpọ.
3. Wọlé sí Pẹpẹ Àfihàn wẹ́ẹ̀bù náà (àwọn ìwéwọlé àkọ́kọ́ sábà máa ń jẹ́ root/root — yí wọn padà).

**Fún àwọn GPU (fún eré ìnàjú nìkan):**

1. Fi àwọn GPU sínú kọ̀ǹpútà rẹ, kí o sì ṣe àtúnṣe àwọn driver (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Tí o bá ní ìrírí, ṣàtúnṣe iyára ẹ̀rọ (lo MSI Afterburner fún ìdúróṣinṣin; lépa +100-200 core clock, -500 memory fún lílo agbára tó munadoko).

> **Ìkìlọ̀:** Rí i dájú pé afẹ́fẹ́ ń wọlé àti jáde dáadáa. Mining ń mú ooru púpọ̀ jáde. Bẹ̀rẹ̀ pẹ̀lú díẹ̀ láti dán ètò náà wò.

### Ìgbésẹ̀ 3: Yan Púùlù Mining Kan, Kí O sì Darapọ̀ Mọ́ Ọ

Àwọn Púùlù mining máa ń pín iṣẹ́, wọ́n sì ń pín àwọn èrè gẹ́gẹ́ bí hashrate tí o kópa pẹ̀lú. Yan èyí tó dá lórí Owó Nẹ́tíwọ́ọ̀kì (ìgbà púpọ̀ 0–3%), ọ̀nà ìsanwó, ìwọ̀n tó kéré jù fún ìsanwó, àtìlẹ́yìn fún ìsanwó tí a dáàbò bò/ìṣọ̀kan, ibi tí sàfà wà (ìdádúró kékeré), ìgbẹ́kẹ̀lé, àti bóyá àkọọ́lẹ̀ tàbí KYC pọndandan.

**Àwọn Púùlù tí àwùjọ ń lò.** Owó Nẹ́tíwọ́ọ̀kì, ìwọ̀n tó kéré jù fún ìsanwó, àti àwọn òfin lè yí padà — jẹ́rìí sí wọn lórí ojú-ìwé Púùlù kọ̀ọ̀kan:

- **2Miners** (zec.2miners.com): Owó Nẹ́tíwọ́ọ̀kì ~1%, PPLNS (àṣàyàn solo wà), kò nílò ìforúkọsílẹ̀.
- **F2Pool** (zec.f2pool.com): Irú PPS+, ó ń ṣe àtìlẹ́yìn fún ọ̀pọ̀ owó orí-nẹ́tíwọ́ọ̀kì.
- **ViaBTC** (zec.viabtc.com): Àṣàyàn PPS+/PPLNS, àwọn sàfà kárí ayé.
- **AntPool** (zec.antpool.com): Ó ní ìbáṣepọ̀ pẹ̀lú Bitmain, ó sì rọrùn fún ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Púùlù mining Zcash tó jẹ́ ti amọ̀ṣẹ́ láti ọ̀dọ̀ Foundry Digital. Ó ń lo àwọn ìsanwó PPLNS, ó ń pèsè ìtọ́pinpin èrè tó ṣe kedere àti àtìlẹ́yìn onípele ilé-iṣẹ́. Ó dára jù fún àwọn ilé-iṣẹ́ àti àwọn miner ASIC tó tóbi; ó nílò ìjẹ́rìí àkọọ́lẹ̀.
- **Luxor**: Púùlù tó ti pẹ́, tó sì ní àṣàyàn FPPS.
- **Sovright** (mining.sovright.com): Púùlù Zcash kan tí a gbé kalẹ̀ lórí Stratum V2, tí ń ṣiṣẹ́ gẹ́gẹ́ bí public testnet. Kò tíì sí ìsanwó ZEC gidi, nítorí náà kà á sí ọ̀nà láti dán ètò rẹ wò dípò orísun owó tí o ń wọlé. Wo abala pàtó tó wà ní ìsàlẹ̀ fún àlàyé.
- Àwọn mìíràn: Kryptex Pool, Sluicey, àti àwọn àṣàyàn kéékèèké tí kò nílò àkọọ́lẹ̀.

Fún àkójọ àwọn ibi tó dojúkọ Àṣírí, tó kọ́kọ́ to àwọn Púùlù tí kò nílò àkọọ́lẹ̀/KYC sí ipò àkọ́kọ́ (títí kan àwọn àṣàyàn tó ní coinbase tí a dáàbò bò tàbí àwọn ìsanwó `u1`), wo [minezec.org/pools](https://minezec.org/pools/). Fẹ́ràn àwọn Púùlù kéékèèké nígbà tí ó bá ṣeé ṣe láti ṣe àtìlẹ́yìn fún ètò àìní Olùṣàkóso Àárín. Jẹ́rìí sí àwọn ojú-ọ̀nà stratum, Owó Nẹ́tíwọ́ọ̀kì, àti òfin ìsanwó tó wà lọ́wọ́lọ́wọ́ ní ojú-ìwé Púùlù náà fúnra rẹ̀ ní gbogbo ìgbà.

1. Ṣàbẹ̀wò sí ojú-ìwé wẹ́ẹ̀bù Púùlù náà (tàbí kọ àdírẹ́sì stratum sílẹ̀ fún àwọn Púùlù tí kò nílò àkọọ́lẹ̀).
2. Ṣẹ̀dá àkọọ́lẹ̀ bí ó bá pọndandan, tàbí lo Àdírẹ́sì Àpò Owó rẹ lásán.
3. Fi Àdírẹ́sì Àpò Owó Zcash rẹ kún un fún àwọn ìsanwó.
4. Kọ sàfà stratum àti ibùdó rẹ sílẹ̀ fún agbègbè rẹ.

### Ìgbésẹ̀ 4: Fi Sọ́fítíwè Mining Sínú Ẹ̀rọ, Kí O sì Ṣètò Rẹ

**Fún àwọn ASIC (àpẹẹrẹ: Bitmain Antminer):**

1. Wọlé sí Pẹpẹ Àfihàn wẹ́ẹ̀bù náà.
2. Lọ sí Miner Configuration.
3. Fi àlàyé Púùlù kún un:
   - URL: `stratum+tcp://zec.2miners.com:1010` (tàbí ojú-ọ̀nà tí Púùlù náà dámọ̀ràn)
   - Orúkọ aṣàmúlò: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Ọ̀rọ̀ aṣínà: `x` (tàbí gẹ́gẹ́ bí Púùlù náà ṣe sọ)
4. Fi pamọ́, kí o sì tún miner náà bẹ̀rẹ̀.

**Fún àwọn GPU (àpẹẹrẹ: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Rọ́pò `YOUR_WALLET_ADDRESS` pẹ̀lú Àdírẹ́sì ZEC rẹ, kí o sì ṣètò orúkọ worker kan. Lo àwọn sàfà agbègbè bí wọ́n bá wà (f.a. `eu.zec.2miners.com:1010`).

**Fún sọ́fítíwè mìíràn (f.a. GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Dán án wò:** Ṣe é fún ìṣẹ́jú 10–15; ṣàyẹ̀wò console fún àwọn shares tí a gbà àti hashrate.

### Ìgbésẹ̀ 5: Bẹ̀rẹ̀ Mining, Kí O sì Ṣe Àbójútó

1. Bẹ̀rẹ̀ miner náà: yóò so mọ́ Púùlù náà, yóò sì bẹ̀rẹ̀ sí í fi àwọn shares ránṣẹ́.
2. Ṣe àbójútó nípasẹ̀:
   - Pẹpẹ Àfihàn Púùlù (wá Àdírẹ́sì Àpò Owó fún àwọn Púùlù tí kò nílò àkọọ́lẹ̀): hashrate, ìwọ̀ntúnwọ̀nsì tí a kò tíì san, àti ìṣirò.
   - Console sọ́fítíwè tàbí Pẹpẹ Àfihàn ASIC: àṣìṣe, ìwọ̀n otútù (má ṣe jáde kúrò nínú ààlà tí olùṣelọpọ sọ).
   - Àwọn irinṣẹ́: Lo HiveOS tàbí ètò ìṣiṣẹ́ SimpleMining fún ìṣàkóso ẹ̀rọ mining latọ̀ọ̀远.
3. Ìsanwó: Ọ̀pọ̀ Púùlù máa ń sanwó fúnra wọn nígbà tí o bá dé ìwọ̀n tó kéré jù (f.a. 0.05 ZEC). Ṣàyẹ̀wò àwọn òfin Púùlù náà.

### Àbójútó Foundry Zcash Pool

Fún àwọn aṣàmúlò Foundry Zcash Pool:

- Ṣe àbójútó iṣẹ́ miner nípasẹ̀ Pẹpẹ Àfihàn Púùlù Foundry.
- Ṣàyẹ̀wò:
  - Àwọn worker tó ń ṣiṣẹ́
  - Hashrate tí a ròyìn
  - Àwọn shares tí a gbà
  - Àwọn èrè tí a fojú díwọ̀n
  - Ipò ìsanwó

Nítorí Foundry ń lo àwòṣe èrè PPLNS, àwọn èrè mining sinmi lórí àwọn shares tí o kópa pẹ̀lú láàárín àkókò èrè Púùlù náà, dípò hashrate lẹ́sẹ̀kẹsẹ̀ nìkan.

Àwọn ìṣe àbójútó tí a dámọ̀ràn:

- Fi hashrate Pẹpẹ Àfihàn ASIC wé hashrate tí Foundry ròyìn.
- Ṣàyẹ̀wò àwọn shares tí a kọ̀, shares tí ó ti pẹ́, tàbí ìṣòro ìsopọ̀.
- Jẹ́ kí ìsopọ̀ Nẹ́tíwọ́ọ̀kì dúró ṣinṣin nítorí àkókò tí kò ṣiṣẹ́ máa ń dín iye shares tí a ránṣẹ́ àti àwọn èrè tó ṣeé rí kù.

## Àwọn Ọ̀nà Mìíràn Láti Gba Hashrate

- **Mining tí a gbàlejò:** Ẹ̀rọ náà jẹ́ tìrẹ; ilé iṣẹ́ kan ló ń bójú tó iná, ìtútù, àti àtúnṣe lọ́pọ̀ ìgbà. Ìwọ ṣì ń yan Púùlù àti Àdírẹ́sì ìsanwó. Wo [minezec.org hosted mining](https://minezec.org/hosting/).
- **Yíyá hashrate:** Ya hashrate Equihash lórí ọjà kan, kí o sì darí rẹ sí Púùlù kan. O kò nílò ibi láti fi ẹ̀rọ sí, ṣùgbọ́n iye owó lè kọjá èrè, àwọn iye owó sì lè yí padà. Wo [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Púùlù Testnet àti Nẹ́tíwọ́ọ̀kì Relay

Sovright (sovright.com) ń ṣiṣẹ́ Púùlù mining Stratum V2 àti nẹ́tíwọ́ọ̀kì relay Búlọ́ọ̀kù ọ̀tọ̀. Wọ́n ń ṣe iṣẹ́ tó yàtọ̀, nítorí náà a ṣàlàyé ọ̀kọ̀ọ̀kan wọn ní ìsàlẹ̀.

### Púùlù Mining (mining.sovright.com)

Púùlù Sovright ń ṣiṣẹ́ lórí testnet gbogbogbòò Zcash (NU6, Stratum V2), kì í ṣe mainnet. Testnet náà kì í san ZEC gidi. Lo ó láti dán ìṣètò miner rẹ wò, kì í ṣe láti jèrè.

- A kò nílò àkọọ́lẹ̀ láti bẹ̀rẹ̀. Darí miner CPU tàbí ASIC Equihash kan sí Púùlù náà, àwọn shares rẹ yóò sì hàn lórí Pẹpẹ Àfihàn tó ń ṣiṣẹ́ láàyè.
- Sovright tún ń tẹ proxy Stratum V2 orísun-ṣíṣí jáde fún àwọn miner tó fẹ́ yan àwọn àwòṣe Búlọ́ọ̀kù tiwọn dípò kí wọ́n máa gba àwọn iṣẹ́ Púùlù náà lásán:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Darí miner rẹ sí proxy náà dípò Púùlù náà ní tààrà:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  kí o sì lo orúkọ worker bíi `yourname.rig1`.

- Ojú-ìwé ìṣípayá Sovright sọ pé òfin rẹ̀ ni “fi gbogbo rẹ̀ kún un” fún àwọn Ìṣípò Owó tí a dáàbò bò, èyí yàtọ̀ sí àwọn Púùlù kan tó máa ń yọ wọ́n kúrò. A máa ń fi ìjẹ́rìí àṣẹ tí a fọwọ́ sí kún gbogbo Búlọ́ọ̀kù, kí a lè ṣàyẹ̀wò òfin náà lọ́tọ̀.
- Ṣẹ̀dá àkọọ́lẹ̀ ní mining.sovright.com (Google tàbí wọlé pẹ̀lú ímeèlì) láti tọ́pa àwọn worker tìrẹ dípò lílo dátà àpẹẹrẹ Pẹpẹ Àfihàn náà.

### Nẹ́tíwọ́ọ̀kì Relay (relay.sovright.com)

Sovright tún ń ṣiṣẹ́ nẹ́tíwọ́ọ̀kì relay Búlọ́ọ̀kù gbogbogbòò lórí mainnet Zcash lọ́tọ̀. Nígbà tí Púùlù kan bá rí Búlọ́ọ̀kù, bí Búlọ́ọ̀kù náà ṣe yára dé ọ̀dọ̀ àwọn yòókù lórí Nẹ́tíwọ́ọ̀kì ló máa ń pinnu bí ó ṣe máa ń ṣubú sí orí òmíràn, èyí túmọ̀ sí pé ó pàdánù eré ìtanrànkálẹ̀, èrè rẹ̀ sì sọnù. Relay náà máa ń fi Búlọ́ọ̀kù ránṣẹ́ kọjá agbègbè mẹ́rin nípa lílo compact block relay pẹ̀lú forward error correction.

Pẹpẹ Àfihàn gbogbogbòò náà ń fi ipa rẹ̀ hàn ní àkókò gidi: àwọn agbègbè tó so mọ́ relay ń rí àwọn Búlọ́ọ̀kù tuntun ní àkókò tó kéré gan-an sí ìdajì àkókò tí ìfọ̀rọ̀wérọ̀ peer to peer lásán ń gbà, Pẹpẹ Àfihàn náà sì ń tọ́pa ìwọ̀n orphan Nẹ́tíwọ́ọ̀kì ní àkókò gidi.

Èyí jẹ́ ètò ìpìlẹ̀ fún àwọn olùṣiṣẹ́ Púùlù, kì í ṣe fún àwọn miner kọ̀ọ̀kan. Ibi ìpamọ́ mining-infra orísun-ṣíṣí ti Sovright ṣàlàyé submitblock relay gateway kan fún fífi àwọn Búlọ́ọ̀kù tí a rí sínú mesh yára ju P2P abínibí lọ. Láti sopọ̀ mọ́ ọn, kàn sí Sovright tààrà (support@sovright.com) fún àwọn Àdírẹ́sì ẹlẹgbẹ́ relay àti kọ́kọ́rọ́ ìfàṣẹsí.

## Mining sí Nódù Zebra tirẹ

Gbogbo ohun tó wà lókè yìí ń darí miner rẹ sí Púùlù ẹlòmíràn. Ọ̀nà kejì ni láti ṣiṣẹ́ nódù fúnra rẹ, kí sọ́fitiwia mining rẹ sì béèrè iṣẹ́ lọ́wọ́ rẹ. Níwọ̀n bí zcashd ti dá iṣẹ́ dúró ní ọjọ́ 18 Oṣù Keje 2026, èyí túmọ̀ sí [Zebra](/zcash-tech/zebra-full-node), nódù tí apá yìí dá lé.

Iṣẹ́ Zebra kéré, ó sì ṣe pàtó: ó ń kọ àwọn àdàkọ Búlọ́ọ̀kù, ó sì ń gba àwọn Búlọ́ọ̀kù tí a ti yanjú kọjá ojú-ọ̀nà RPC rẹ. Sọ́fitiwia mining ló ń ṣe hashing, iṣẹ́ sọ́fitiwia Púùlù sì ni láti pín èrè láàárín ọ̀pọ̀ miner. Bóyá mining nìkan yóò rí Búlọ́ọ̀kù rí tàbí kò ní rí, sinmi lórí ìpín rẹ nínú agbára hash nẹ́tíwọ́ọ̀kì; apá yìí kò gbìyànjú láti fojú díwọ̀n rẹ̀. Ìdí nìyẹn tí ìṣáájú ojú-ewé yìí kò fi dámọ̀ràn mining nìkan fún ọ̀pọ̀ àwọn olùlò.

Àwọn ìgbésẹ̀ náà tẹ̀lé ojú-ewé Book méjì ti Zebra, [Mining Zcash pẹ̀lú Zebra](https://zebra.zfnd.org/user/mining.html) àti [Mining pẹ̀lú Zebra nínú Docker](https://zebra.zfnd.org/user/mining-docker.html), gẹ́gẹ́ bí wọ́n ti rí ní ọjọ́ 8 Oṣù Kẹjọ 2026. Àwọn orúkọ kọ́kọ́rọ́ àti àwọn ààyò àkọ́kọ́ máa ń yí padà láti ìtújáde kan sí òmíràn, nítorí náà ṣàyẹ̀wò Book kí o tó gbẹ́kẹ̀ lé ọ̀kan.

### Ṣètò àdírẹ́sì tí yóò gba èrè náà

Ṣẹ̀dá fáìlì ìṣètò pẹ̀lú àwọn ààyò àkọ́kọ́, lẹ́yìn náà ṣàtúnṣe rẹ̀:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Àdírẹ́sì miner ṣe pàtàkì ([Book: Àdírẹ́sì Miner](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra gba àdírẹ́sì P2PKH tàbí P2SH Gbangba, àdírẹ́sì Sapling, tàbí Àdírẹ́sì Iṣọ̀kan. Fún Àdírẹ́sì Iṣọ̀kan tí ó ní olùgbà tó ju ọ̀kan lọ, Book sọ pé Zebra ń san owó sí olùgbà kan ṣoṣo, “ó fẹ́ràn Orchard, lẹ́yìn náà Sapling, lẹ́yìn náà Gbangba”.

Àwọn kọ́kọ́rọ́ àṣàyàn méjì wọ inú apá `[mining]` kan náà:

| Kọ́kọ́rọ́ | Ohun tí ó ń ṣe | Ààlà |
|---|---|---|
| `extra_coinbase_data` | Ó fi àmì gbogbogbòò kún ìṣàwọlé coinbase ti gbogbo Búlọ́ọ̀kù tí o bá wa, bíi orúkọ Púùlù, lẹ́yìn àmì tirẹ̀ ti Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Tí ó bá kọjá èyí, “Zebra kọ̀ láti bẹ̀rẹ̀” |
| `miner_memo` | Ó so Ọ̀rọ̀ Ìfiránṣẹ́ tí a dáàbò bò mọ́ àbájáde èrè náà. Láìdàbí `extra_coinbase_data`, kì í ṣe ohun gbogbogbòò: ẹni tó bá ní viewing key fún àdírẹ́sì olùgbà nìkan ló lè kà á ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Ó ń ṣiṣẹ́ kìkì nígbà tí èrè bá lọ sí olùgbà tí a dáàbò bò. Pẹ̀lú àdírẹ́sì Gbangba, “kò ní ipa kankan láìsí ìkìlọ̀” |

### Ṣí ibùdó RPC

Sọ́fitiwia mining ń bá Zebra sọ̀rọ̀ nípasẹ̀ JSON-RPC, èyí tí kì í ṣiṣẹ́ títí o fi fún un ní àdírẹ́sì láti tẹ́tí sí ([Book: Apá RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ni ibùdó RPC àṣà lórí Mainnet. `127.0.0.1` ń jẹ́ kí ibùdó náà dé láti ẹ̀rọ kan náà nìkan.

Láti ìgbà Zebra 2.0.0, cookie kan ń dáàbò bo ibùdó RPC, ọ̀nà kan náà tí zcashd lò. Zebra ń kọ cookie náà sílẹ̀ nígbà tí ibi ìparí RPC bá bẹ̀rẹ̀, ó sì ń pa á rẹ́ nígbà tí ó bá dáwọ́ dúró. Ní ààyò àkọ́kọ́, fáìlì náà wà nínú àkójọ cache ti Zebra, fún àpẹẹrẹ `/home/user/.cache/zebra/.cookie` lórí Linux, ó sì ní ìlà kan:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` ń gbé fáìlì náà lọ. `rpc.enable_cookie_auth = false` ń pa àyẹ̀wò náà, àti pẹ̀lú rẹ̀, ọ̀nà ìfọwọ́sí kan ṣoṣo tí ibùdó RPC ní: ohunkóhun tó bá lè dé ibùdó náà lè pè é.

### Bẹ̀rẹ̀ Zebra kí o sì jẹ́ kí ó ṣe ìmúṣiṣẹpọ̀

```bash
zebrad
```

Zebra ń ka ìṣètò láti ibi ààyè àkọ́kọ́. Lo `-c /path/to/zebrad.toml` láti lo fáìlì mìíràn. Dúró títí ìmúṣiṣẹpọ̀ yóò fi parí. Àkọsílẹ̀ ìṣẹ̀lẹ̀ náà máa ń fi `sync_percent=100.000%` hàn nígbà tí ó bá parí ([Book: Ṣíṣe Zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) ṣàlàyé ohun èlò àti ààyè disiki.

### Ṣàyẹ̀wò rẹ̀ pẹ̀lú getblocktemplate

`getblocktemplate` ni ìpè tí sọ́fitiwia mining ń ṣe láti gba iṣẹ́, nítorí náà ó tún jẹ́ àyẹ̀wò tó yára jù ([Book: Ṣíṣàyẹ̀wò ìṣètò](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Fi ohun tó wà nínú fáìlì cookie rẹ sí ipò `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Ìṣètò tó ń ṣiṣẹ́ máa ń dá ohun `result` padà pẹ̀lú àwọn pápá tí miner nílò, títí kan `previousblockhash`, `coinbasetxn`, `target` àti `height`. Tí o bá ṣètò `extra_coinbase_data`, Book ṣàlàyé bí o ṣe lè rí àmì rẹ nínú `coinbasetxn.data`.

### Darí sọ́fitiwia mining rẹ síbẹ̀

Fún sọ́fitiwia mining tàbí Púùlù rẹ ní ibi ìparí RPC, `127.0.0.1:8232`, àti orúkọ olùlò àti ọ̀rọ̀ aṣínà láti inú cookie náà. Book sọ pé Zebra “ń ṣe àtìlẹ́yìn fún àwọn ọ̀nà RPC tí a nílò láti ṣiṣẹ́ ọ̀pọ̀ sọ́fitiwia Púùlù mining” ([Book: Ṣiṣiṣẹ́ Púùlù mining](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Àwọn àkíyèsí méjì láti inú Book kí o tó yan sọ́fitiwia:

- **s-nomp wà fún ìdánwò nìkan.** Book pe ìṣètò s-nomp rẹ̀ ní “ìdánwò”, ó sì sọ pé s-nomp “kò bá NU5 mu, nítorí náà àwọn iṣẹ́ mining kan kò ṣiṣẹ́”. [Ìtọ́sọ́nà Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) rẹ̀ tún fi kún un pé a “kò tíì ṣe àtúnṣe s-nomp ní ọ̀nà òṣìṣẹ́ fún NU5 tàbí àwọn Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì tó tẹ̀lé e”, ó sì darí àwọn miner iṣẹ́ gidi sí sọ́fitiwia Púùlù tó ṣe àtìlẹ́yìn fún àwọn ìmúdójúìwọ̀n tó wà lọ́wọ́lọ́wọ́.
- **Zebra ní àkójọpọ̀ sọ́fitiwia tí a ti ṣetán láti lò.** Ibi ìkópamọ́ Zebra ní ìṣètò Compose ti Docker kan nínú [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) tí ń bẹ̀rẹ̀ Zebra pẹ̀lú Púùlù mining àti, tí o bá béèrè fún un, miner CPU kan. s-nomp ni Púùlù inú rẹ̀, ó sì bẹ̀rẹ̀ lórí Testnet àyàfi tí o bá yí i padà, nítorí náà lò ó gẹ́gẹ́ bí ọ̀nà láti mọ bí àwọn ẹ̀yà iṣẹ́ náà ṣe ń ṣiṣẹ́.

### Ọ̀nà Docker

Ọ̀nà tó kúkúrú jù nínú Book ni àwòrán `zfnd/zebra` Docker, pẹ̀lú àdírẹ́sì àti ibùdó RPC tí a kọjá gẹ́gẹ́ bí àwọn oníyípadà àyíká ([Book: Mining pẹ̀lú Zebra nínú Docker](https://zebra.zfnd.org/user/mining-docker.html)). Àṣẹ tó wà ní ìsàlẹ̀ yìí ni ti Book pẹ̀lú àyípadà kan: ó ń tẹ ibùdó RPC jáde sí àdírẹ́sì loopback ti agbalejo nìkan, kí àwọn ẹ̀rọ mìíràn má bàa lè dé ibẹ̀.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Èyí ń bẹ̀rẹ̀ nódù Mainnet, ó ń tẹ ibùdó P2P (8233) jáde lórí agbalejo Docker, ó sì ń jẹ́ kí ibùdó RPC (8232) dé láti inú agbalejo fúnra rẹ̀ nìkan. Tẹ cookie jáde pẹ̀lú:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Fi `0.0.0.0` sí `ZEBRA_RPC__LISTEN_ADDR`.** Èyí ni àdírẹ́sì tí Zebra ń tẹ́tí sí nínú àpò. Docker ń darí ibùdó tí a tẹ jáde sí ojú-ọ̀nà nẹ́tíwọ́ọ̀kì ti àpò fúnra rẹ̀, nítorí náà Zebra tó bá ń tẹ́tí sí `127.0.0.1` nínú àpò kò ní gba ìsopọ̀ náà, kódà láti ọ̀dọ̀ agbalejo. `127.0.0.1:` tó wà níwájú `-p` ló ń pa ibùdó náà mọ́ kúrò lórí nẹ́tíwọ́ọ̀kì.
- **Àṣẹ Book** ń tẹ ibùdó RPC jáde pẹ̀lú `-p 8232:8232`, èyí tó ṣí i sí gbogbo ojú-ọ̀nà nẹ́tíwọ́ọ̀kì ti agbalejo.
- **Láti ṣe ìdánrawò lórí Testnet**, fi `-e ZEBRA_NETWORK__NETWORK="Testnet"` kún un, ṣètò `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, tẹ `-p 18233:18233` àti `-p 127.0.0.1:18232:18232` jáde, kí o sì fún un ní àdírẹ́sì Testnet kan. Àdírẹ́sì Mainnet máa ń dí Zebra lọ́wọ́ láti bẹ̀rẹ̀ lórí Testnet; bẹ́ẹ̀ náà ni ọ̀nà kejì.

Sísan owó fún àwọn miner àti ṣíṣàkóso Àpò Owó wà lóde apá yìí. Fún apá Àpò Owó, wo [Zallet](/zcash-tech/zallet).

## Àwọn Ìmọ̀ràn àti Àṣà Tó Dára Jù

- **Èrè:** Lo àwọn ẹ̀rọ ìṣirò (WhatToMine, ẹ̀rọ ìṣirò [minezec.org](https://minezec.org/calculator/)). Àwọn nọ́mbà máa ń yí padà pẹ̀lú iye owó ZEC, agbára hash nẹ́tíwọ́ọ̀kì, àti iye owó iná mànàmáná. Z15 Pro ni ẹ̀rọ ìtọ́kasí tó wà lọ́wọ́lọ́wọ́ fún àwọn ìṣírò.
- **Àṣírí:** Yan àwọn àdírẹ́sì ìṣọ̀kan (`u1…`) àti àwọn Púùlù tí kò nílò àkántì. Gbe àwọn ìsanwó Gbangba lọ sí ibi ààbò kíákíá. Má ṣe tún àdírẹ́sì lò.
- **Ààbò:** Lo àwọn ọ̀rọ̀ aṣínà tó lágbára; mú 2FA ṣiṣẹ́ lórí Púùlù àti Àpò Owó. Má ṣe pín àwọn kọ́kọ́rọ́ àṣírí. Yí àwọn ìwé-ẹ̀rí ASIC ààyò àkọ́kọ́ padà.
- **Ṣíṣe àtúnṣe ìṣòro:** Tí kò bá sí àwọn ìpín iṣẹ́, ṣàyẹ̀wò firewall, antivirus, tàbí ìṣètò tí kò tọ́. Darapọ̀ mọ́ àwọn àpéjọ bíi [forum.zcashcommunity.com](https://forum.zcashcommunity.com) tàbí Reddit r/zec.
- **Ìtọ́pinpin:** Fi agbára hash dashboard ASIC wé agbára hash tí Púùlù ròyìn. Ṣèwádìí àwọn ìpín iṣẹ́ tí a kọ̀ tàbí tí ó ti pẹ́. Jẹ́ kí ìsopọ̀ dúró ṣinṣin.
- **Àyíká:** Mining ń gba agbára; lo àwọn orísun agbára tí a tún lè lò bí ó bá ṣeé ṣe. Lílo ooru tó jáde fún iṣẹ́ mìíràn lè dín díẹ̀ lára owó kù ní àwọn agbègbè tútù.
- **Àwọn àtúnṣe:** Zcash ṣì ń dàgbàsókè. Ṣàyẹ̀wò àwọn orísun òṣìṣẹ́ fún àwọn ìyípadà nẹ́tíwọ́ọ̀kì.

## Àwọn ojú-ewé tó jọ mọ́ ọn

- [Zcash Àwọn Púùlù Mining](/using-zcash/zcash-mining-pools) — àkójọ Púùlù àti ìfiwéra wọn
- [Zcash Ìlànà Owó](/zcash-tech/zcash-monetary-policy) — èrè Búlọ́ọ̀kù àti ìpèsè owó
- [Àwọn Àpò Owó](/using-zcash/wallets) — yan Àpò Owó fún àwọn ìsanwó
- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) — ṣiṣẹ́ nódù tirẹ
- [minezec.org](https://minezec.org/) — ìtọ́sọ́nà mining tó dá lórí Àṣírí (ilé, agbalejo, yíyá, àwọn Púùlù tí kò nílò àkántì)
