<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Zcash Ìtọ́sọ́nà Mining: Bí O Ṣe Lè Darapọ̀ mọ́ Púùlù Mining Pẹ̀lú Ẹ̀rọ Tirẹ

Darí Equihash ASIC (tàbí GPU ìgbádùn) rẹ sí Púùlù kan, pín iṣẹ́ náà pẹ̀lú àwọn miner mìíràn, kí o sì máa gba ZEC owó ìsanwó déédé dípò dídúró fún ọ̀pọ̀ ọdún kí block adáṣọ kan tó dé.

> **Àfikún ìwé kíkà**  
> Fún ìtọ́sọ́nà pápá àfikún tó dá lórí Àṣírí, tó ń sọ̀rọ̀ nípa mining nílé (títí kan iná 240 V àti lílo ooru padà), àwọn Púùlù tí kò nílò àkọọ́lẹ̀/KYC, àwọn owó ìsanwó tí a dáàbò bò, mining tí a gbàlejò, àti yíyá hashrate, wo [minezec.org](https://minezec.org/). Èyí jẹ́ ohun èlò àdúgbò olómìnira.

## Ní ṣókí

* Zcash ń lo [Equihash](/zcash-tech/equihash) proof of work. Àwọn ASIC ló ń ṣàkóso Nẹ́tíwọ́ọ̀kì náà, nítorí náà àwọn GPU jẹ́ fún àwọn tó ń ṣe é gẹ́gẹ́ bí ìgbádùn àti fún ìdánwò ní pàtàkì.
* Mining adáṣọ kì í sábà rí block fún àwọn ètò kéékèèké. Púùlù kan máa ń so hashrate pọ̀, ó sì máa ń fún ọ ní ìpín kan nínú block kọ̀ọ̀kan tó bá rí.
* O nílò ohun mẹ́ta: Àdírẹ́sì Àpò Owó Zcash kan fún àwọn owó ìsanwó, ẹ̀rọ mining, àti sọ́fitiwia mining (tàbí Pẹpẹ Àfihàn tó ti wà nínú ASIC).
* Tí Púùlù bá ń ṣe àtìlẹ́yìn fún wọn, lo àwọn Àdírẹ́sì àṣọ̀kan (`u1…`) fún àwọn owó ìsanwó tí a dáàbò bò. Dáàbò bo àwọn owó ìsanwó Gbangba kánkán.
* Àwọn Púùlù yàtọ̀ síra nípa Owó Nẹ́tíwọ́ọ̀kì (ó sábà máa ń jẹ́ 0–3%), ọ̀nà ìsanwó (PPLNS, PPS+, TIDES, àti bẹ́ẹ̀ bẹ́ẹ̀ lọ), iye tó kéré jù fún ìsanwó, àtìlẹ́yìn fún àwọn owó tí a dáàbò bò, àti ibi tí sáfà wọn wà.
* Ṣàyẹ̀wò èrè rẹ kọ́kọ́: iye owó iná mànàmáná, iye owó ẹ̀rọ, àti iye owó ZEC ló máa pinnu bóyá mining máa san èrè rárá.
* Ọ̀nà tó ti ní ìpele gíga: ṣiṣẹ́ ti ara rẹ Zebra tàbí [Zakura](/zcash-tech/zakura-node) nódù, kí o sì ṣe mining lòdì sí RPC `getblocktemplate` rẹ̀.

## Àlàyé Pàtàkì

Mining ni ọ̀nà tí a fi ń ṣe àwọn block Zcash tuntun. Àwọn miner máa ń díje láti yanjú àlọ́ Equihash kan; ẹni àkọ́kọ́ tó bá rí ojútùú tó bófin mu máa ń fi block tó kàn kún un, ó sì ń gba èrè block náà. Bí hashrate tí o bá fi kún un ṣe pọ̀ tó, bẹ́ẹ̀ ni o ṣe máa ń ṣẹ́gun lọ́pọ̀ ìgbà, ṣùgbọ́n pẹ̀lú Nẹ́tíwọ́ọ̀kì òde òní, ẹ̀rọ mining ilé kan ṣoṣo kì í fẹ́rẹ̀ẹ́ borí fúnra rẹ̀ rárá.

Púùlù mining ló ń yanjú ìṣòro yìí. Púùlù náà máa ń fún miner kọ̀ọ̀kan ní àwọn apá kéékèèké iṣẹ́ tí a ń pè ní shares. Share kọ̀ọ̀kan tí a bá gbà máa ń fi hàn pé o fi hashrate kún iṣẹ́ náà. Nígbà tí ẹnikẹ́ni nínú Púùlù náà bá rí block kan, a máa pín èrè náà gẹ́gẹ́ bí iye shares, a sì máa sanwó fún ọ láìsí pé o ṣe ohunkóhun nígbà tí ìwọ̀ntúnwọ̀nsì owó rẹ bá ju iye tó kéré jù tí Púùlù náà béèrè lọ.

Ètò náà ní apá márùn-ún, a sì ṣàlàyé wọn ní ọ̀kọ̀ọ̀kan ní ìsàlẹ̀:

1. Àdírẹ́sì Àpò Owó kan láti gba àwọn owó ìsanwó.
2. Ẹ̀rọ: ASIC Equihash ní pàtàkì (GPU jẹ́ fún ìgbádùn/ìdánwò nìkan).
3. Púùlù kan (àwọn aṣàyàn tó nílò àkọọ́lẹ̀ àti àwọn tí kò nílò àkọọ́lẹ̀ wà).
4. Sọ́fitiwia mining tí a darí sí sáfà stratum Púùlù náà, tí ó sì ń lo `YOUR_ADDRESS.WORKER_NAME` gẹ́gẹ́ bí orúkọ olùlò.
5. Ìtọ́pinpin: àwọn shares tí a gbà, hashrate, iwọ̀n otútù, àti ìwọ̀ntúnwọ̀nsì owó tí a kò tíì san.

## Ìṣáájú

Zcash (ZEC) jẹ́ owó oní-nọ́ńbà tó dá lórí Àṣírí, tó ń lo algoridimu proof-of-work Equihash fún mining. Mining Zcash ní lílo agbára ìṣirò láti yanjú àwọn ìṣòro ìṣirò tó díjú, láti fìdí àwọn Ìṣípò Owó múlẹ̀, àti láti dáàbò bo Nẹ́tíwọ́ọ̀kì ní pàṣípààrọ̀ àwọn èrè ZEC. Nítorí ìṣòro Nẹ́tíwọ́ọ̀kì náà ga, a kò dábàá mining adáṣọ fún ọ̀pọ̀lọpọ̀ olùlò. Dídarapọ̀ mọ́ Púùlù mining ni ọ̀nà tó dára jù láti rí èrè déédé nípa pípa agbára hash rẹ pọ̀ mọ́ ti àwọn ẹlòmíràn.

Ìtọ́sọ́nà yìí dá lórí mining Zcash pẹ̀lú ẹ̀rọ tìrẹ. Àwọn ASIC ló ṣiṣẹ́ dáadáa ju àwọn GPU lọ. Ṣàyẹ̀wò èrè pẹ̀lú irinṣẹ́ bíi [WhatToMine](https://whattomine.com/) tàbí ẹ̀rọ ìṣirò [minezec.org calculator](https://minezec.org/calculator/), nítorí owó iná mànàmáná, iye owó ẹ̀rọ, àti iye owó ZEC gbogbo wọn ló ń yí àbájáde padà. Mining lè má san èrè fún gbogbo ènìyàn; ṣe ìwádìí nípa àwọn òfin agbègbè rẹ àti owó agbára.

### Àkókò block àti àwọn èrè

NU7 mú ZIP ṣiṣẹ́, èyí tó dín àkókò àfojúsùn block kù láti ìṣẹ́jú-àáyá 75 sí ìṣẹ́jú-àáyá 25 (block 3,456 lójúmọ́), tó sì ṣètò owó ìrànwọ́ block sí 0.52083333 ZEC. Nínú owó ìrànwọ́ kọ̀ọ̀kan, 80% ń lọ sí miner (~0.4167 ZEC), 12% sí owó tí àwọn oní-owó ń ṣàkóso, àti 8% sí Zcash Community Grants. Iye owó tuntun tó ń jáde lójúmọ́ ṣì fẹ́rẹ̀ẹ́ dọ́gba bíi ti ṣáájú NU7 nítorí pé block máa ń dé ní ìlọ́po mẹ́ta. Àárín halving jẹ́ block 5,040,000. Wo [Zcash Ìlànà Owó](/start-here/zcash-monetary-policy) fún àkókò pípé.

Fún miner, èyí túmọ̀ sí pé àwọn block àti shares Púùlù máa ń dé lọ́pọ̀ ìgbà, ṣùgbọ́n èrè kọ̀ọ̀kan kéré sí i. Ìpín tí o retí nínú èrè ojoojúmọ́ ṣì sinmi lórí hashrate rẹ ní ìfiwéra pẹ̀lú gbogbo Nẹ́tíwọ́ọ̀kì.

## Àwọn Ohun Tí O Nílò

### Ẹ̀rọ

**Mining ASIC (a dábàá):**

- Àwọn ASIC tó bá Equihash mu bíi Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) tàbí àwọn ẹ̀rọ ìran Z15 tó ti ṣáájú.
- Àwọn ASIC Equihash tó tóbi lọ́wọ́lọ́wọ́ sábà máa ń nílò ìyíká iná 200–240 V pàtó (tó jọ ti ibi ìtẹ̀wé aṣọ). Gbé ẹrù iná tó ń bá a lọ àti fífi iná sílẹ̀ lọ́nà tó bójú mu yẹ̀wò.
- Àwọn ẹ̀rọ wọ̀nyí ń pariwo (~75 dB), wọ́n sì ń mú ooru púpọ̀ jáde. Wọ́n yẹ fún àwọn ibi pàtó bíi gareji, ibi iṣẹ́ ọwọ́, tàbí òde. A lè tún lo ooru wọn fún gbígbóná yàrá ní àwọn oṣù tó tutù.
- Ra lọ́dọ̀ àwọn orísun tó ṣeé gbẹ́kẹ̀ lé. Àwọn ẹ̀rọ kéékèèké/tí agbára wọn kéré fún ilé ṣì ń wà ní ìpele ìdàgbàsókè; ṣàyẹ̀wò àwọn ìlànà ẹ̀rọ kí o tó rà á.

**Mining GPU (ìgbádùn/ìdánwò nìkan):**

- GPU NVIDIA tàbí AMD tó ní VRAM 4 GB ó kéré tán (fún àpẹẹrẹ RTX 3060 tàbí irú rẹ̀).
- Kò ṣiṣẹ́ dáadáa bíi ti ASIC rárá. Àwọn ètò GPU púpọ̀ lè rí hashrate díẹ̀, ṣùgbọ́n wọn kò lè díje ní ti èrè.
- Ó nílò modabọ́ọ̀du tó yẹ, PSU tó tó, àti ẹ̀rọ ìtútù tó dára.

**Gbogbogbòò:** Íńtánẹ́ẹ̀tì tó dúró ṣinṣin àti kọ̀ǹpútà fún ṣíṣètò/ìtọ́pinpin. Àwọn ASIC ló ń ṣàkóso Nẹ́tíwọ́ọ̀kì náà.

### Sọ́fitiwia

- **Ẹ̀rọ Ìṣiṣẹ́:** Windows 10/11 tàbí Linux (a dábàá Ubuntu fún ìdúróṣinṣin).
- **Sọ́fitiwia Mining:**
  - Fún àwọn ASIC: Lo firmware/Pẹpẹ Àfihàn tó ti wà nínú ẹ̀rọ olùṣelọpọ (fún àpẹẹrẹ, ojú-ọ̀nà wẹ́ẹ̀bù Bitmain).
  - Fún àwọn GPU: lolMiner (ó ń ṣe àtìlẹ́yìn fún AMD/NVIDIA), GMiner, tàbí miniZ (tó dá lórí NVIDIA). Gba wọ́n láti ọ̀dọ̀ àwọn ibi ìpamọ́ GitHub òṣìṣẹ́ (fún àpẹẹrẹ, github.com/Lolliedieb/lolMiner-releases).
- **Àpò Owó:** Àpò Owó Zcash kan láti gba àwọn owó ìsanwó. A dábàá:
  - Tí a dáàbò bò/àṣọ̀kan: Àpò Owó ZODL, Zingo (Fóònù Alágbèéká/Kọ̀ǹpútà Ojú-iṣẹ́), Zkool (fóònù alágbèéká/kọ̀ǹpútà ojú-iṣẹ́).
  - Fún àwọn owó ìsanwó tí a dáàbò bò, lo Àdírẹ́sì àṣọ̀kan (`u1…`) bí Púùlù bá ń ṣe àtìlẹ́yìn fún un.
  - Àwọn Àdírẹ́sì Gbangba (`t1…`) rọrùn sí i, ṣùgbọ́n wọ́n ní Àṣírí díẹ̀ sí i — dáàbò bo àwọn owó náà kánkán.
  - Gba láti [wallets](/using-zcash/wallets). Ṣe àfikún ààbò fún Ọ̀rọ̀ Ìmúpadàbọ̀ rẹ.

### Àwọn mìíràn

- **Iná mànàmáná:** Ṣe ìṣirò iye owó rẹ dáadáa. Z15 Pro kan máa ń fa ~2.8 kW ní gbogbo ìgbà.
- **Ààbò ọlọ́jẹ:** Pa á fún ìgbà ṣíṣètò torí ó lè fi àmì ewu sí àwọn miner.
- **Àwọn àkọsílẹ̀ nípa Àṣírí:** Àwọn owó tuntun tí a ti ṣe nípasẹ̀ mining kò ní ìtàn rírà kankan lórí chain. Àwọn àmì ìtọ́pinpin tí kì í ṣe ti chain (àkọsílẹ̀ rírà ẹ̀rọ, owó iná mànàmáná, àti Àdírẹ́sì IP sí Púùlù) ṣì lè wà. Tí ó bá ṣeé ṣe, lo àwọn Púùlù tí kò nílò àkọọ́lẹ̀ àti àwọn owó ìsanwó tí a dáàbò bò.

## Ìtọ́sọ́nà Ìgbésẹ̀-ní-Ìgbésẹ̀ fún Dídarapọ̀ mọ́ Púùlù Mining

### Ìgbésẹ̀ 1: Ṣètò Àpò Owó Zcash Rẹ

1. Gba Àpò Owó kan láti ojú-òpó wẹ́ẹ̀bù Zcash òṣìṣẹ́ [wallets](/using-zcash/wallets), kí o sì fi í sórí ẹ̀rọ.
2. Ṣẹ̀dá Àpò Owó tuntun, kí o sì ṣe àfikún ààbò fún Ọ̀rọ̀ Ìmúpadàbọ̀ rẹ.
3. Ṣẹ̀dá Àdírẹ́sì gbígbà owó. Tí Púùlù bá ń ṣe àtìlẹ́yìn fún un, lo Àdírẹ́sì àṣọ̀kan (`u1…`) fún àwọn owó ìsanwó tí a dáàbò bò. Kọ ọ́ sílẹ̀.
4. Tí o bá ń lo Àdírẹ́sì Gbangba (`t1…`), lò ó fún mining nìkan, kí o sì dáàbò bo àwọn owó náà kánkán.

### Ìgbésẹ̀ 2: Mú Ẹ̀rọ Rẹ Sílẹ̀

**Fún àwọn ASIC:**

1. So ASIC náà mọ́ ìyíká iná 200–240 V tó yẹ àti Ethernet.
2. Wá Àdírẹ́sì IP rẹ̀ nípa lílo ẹ̀rọ ìṣàyẹ̀wò Nẹ́tíwọ́ọ̀kì tàbí irinṣẹ́ olùṣelọpọ.
3. Wọlé sí Pẹpẹ Àfihàn wẹ́ẹ̀bù (ìwé-ẹ̀rí ìwọlé àtilẹ̀wá sábà máa ń jẹ́ root/root — yí wọn padà).

**Fún àwọn GPU (ìgbádùn nìkan):**

1. Fi àwọn GPU sí inú kọ̀ǹpútà ara ẹni rẹ, kí o sì ṣe àtúnṣe àwọn awakọ̀ (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Tí o bá ní ìrírí, ṣe overclock (lo MSI Afterburner fún ìdúróṣinṣin; ṣe àfojúsùn +100-200 core clock, -500 memory fún lílo agbára tó dára).

> **Ìkìlọ̀:** Rí i dájú pé afẹ́fẹ́ ń wọlé àti jáde dáadáa. Mining máa ń mú ooru púpọ̀ jáde. Bẹ̀rẹ̀ díẹ̀díẹ̀ láti dán an wò.

### Ìgbésẹ̀ 3: Yan Púùlù Mining Kí O Sì Darapọ̀ Mọ́ Ọ

Àwọn Púùlù mining máa ń pín iṣẹ́, wọ́n sì máa ń pín èrè gẹ́gẹ́ bí hashrate tí o fi kún un. Yan èyí tó dá lórí Owó Nẹ́tíwọ́ọ̀kì (ó sábà máa ń jẹ́ 0–3%), ọ̀nà ìsanwó, iye tó kéré jù fún ìsanwó, àtìlẹ́yìn fún àwọn owó tí a dáàbò bò/àṣọ̀kan, ibi tí sáfà wà (ìdádúró kékeré), ìgbẹ́kẹ̀lé, àti bóyá ó nílò àkọọ́lẹ̀ tàbí KYC.

**Àwọn Púùlù tí àwùjọ ń lò.** Owó Nẹ́tíwọ́ọ̀kì, iye tó kéré jù fún ìsanwó, àti àwọn òfin máa ń yí padà — jẹ́rìí sí wọn lórí ojú-òpó wẹ́ẹ̀bù Púùlù kọ̀ọ̀kan:

- **2Miners** (zec.2miners.com): Owó Nẹ́tíwọ́ọ̀kì ~1%, PPLNS (aṣàyàn solo wà), kò nílò ìforúkọsílẹ̀.
- **F2Pool** (zec.f2pool.com): Irú PPS+, ó ń ṣe àtìlẹ́yìn fún owó onírúurú.
- **ViaBTC** (zec.viabtc.com): Àwọn aṣàyàn PPS+/PPLNS, àwọn sáfà kárí ayé.
- **AntPool** (zec.antpool.com): Ó ní ìbáṣepọ̀ pẹ̀lú Bitmain, ó sì yẹ fún ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Púùlù mining Zcash amọ̀jọ̀gbọ́n láti ọwọ́ Foundry Digital. Ó ń lo àwọn owó ìsanwó PPLNS, ó ń fúnni ní ìtọ́pinpin èrè Gbangba àti àtìlẹ́yìn tó péye fún ilé-iṣẹ́. Ó dára jù fún àwọn ilé-iṣẹ́ àti àwọn miner ASIC tó tóbi; ó nílò ìjẹ́rìí àkọọ́lẹ̀.
- **Luxor**: Púùlù tó ti pẹ́ tí ó ní àwọn aṣàyàn FPPS.
- **Sovright** (mining.sovright.com): Púùlù Zcash kan tó dá lórí Stratum V2, tí wọ́n ń ṣiṣẹ́ gẹ́gẹ́ bí testnet gbogbogbòò. Kò tíì sí àwọn owó ìsanwó ZEC gidi, nítorí náà kà á sí ọ̀nà láti dán ètò rẹ wò dípò orísun owó tí o lè rí. Wo abala pàtó tó wà ní ìsàlẹ̀ fún àlàyé sí i.
- Àwọn mìíràn: Kryptex Pool, Sluicey, àti àwọn aṣàyàn kéékèèké mìíràn tí kò nílò àkọọ́lẹ̀.

Fún àkójọ àwọn Púùlù tó dojúkọ Àṣírí, tó kọ́kọ́ ṣe àkójọ àwọn Púùlù tí kò nílò àkọọ́lẹ̀/KYC (títí kan àwọn aṣàyàn tó ní coinbase tí a dáàbò bò tàbí àwọn owó ìsanwó `u1`), wo [minezec.org/pools](https://minezec.org/pools/). Tí ó bá ṣeé ṣe, yan àwọn Púùlù kéékèèké láti ṣètìlẹ́yìn fún Aláìní Olùṣàkóso Àárín. Máa jẹ́rìí sí àwọn endpoint stratum, Owó Nẹ́tíwọ́ọ̀kì, àti àwọn òfin ìsanwó tó wà lọ́wọ́lọ́wọ́ lórí ojú-òpó wẹ́ẹ̀bù Púùlù fúnra rẹ.

1. Ṣèbẹ̀wò sí ojú-òpó wẹ́ẹ̀bù Púùlù náà (tàbí kọ àdírẹ́sì stratum sílẹ̀ fún àwọn Púùlù tí kò nílò àkọọ́lẹ̀).
2. Ṣẹ̀dá àkọọ́lẹ̀ bí ó bá ṣe pàtàkì, tàbí lo Àdírẹ́sì Àpò Owó rẹ nìkan.
3. Fi Àdírẹ́sì Àpò Owó Zcash rẹ kún un fún àwọn owó ìsanwó.
4. Kọ sáfà stratum àti èbúté Púùlù náà fún agbègbè rẹ sílẹ̀.

### Ìgbésẹ̀ 4: Fi Sọ́fitiwia Mining Sórí Ẹ̀rọ, Kí O Sì Ṣètò Ó

**Fún àwọn ASIC (àpẹẹrẹ: Bitmain Antminer):**

1. Wọlé sí Pẹpẹ Àfihàn wẹ́ẹ̀bù.
2. Lọ sí Miner Configuration.
3. Fi àlàyé Púùlù kún un:
   - URL: `stratum+tcp://zec.2miners.com:1010` (tàbí endpoint tí Púùlù náà dábàá)
   - Orúkọ olùlò: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Ọ̀rọ̀ aṣínà: `x` (tàbí gẹ́gẹ́ bí Púùlù náà ṣe sọ)
4. Fi pamọ́, kí o sì tún miner náà bẹ̀rẹ̀.

**Fún àwọn GPU (àpẹẹrẹ: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Rọ́pò `YOUR_WALLET_ADDRESS` pẹ̀lú Àdírẹ́sì ZEC rẹ, kí o sì ṣètò orúkọ worker kan. Lo àwọn sáfà agbègbè nígbà tí wọ́n bá wà (fún àpẹẹrẹ, `eu.zec.2miners.com:1010`).

**Fún sọ́fitiwia mìíràn (fún àpẹẹrẹ, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Dán an wò:** Ṣiṣe é fún ìṣẹ́jú 10–15; ṣàyẹ̀wò console fún àwọn shares tí a gbà àti hashrate.

### Ìgbésẹ̀ 5: Bẹ̀rẹ̀ Mining, Kí O Sì Ṣe Ìtọ́pinpin

1. Ṣí miner náà: yóò sopọ̀ mọ́ Púùlù náà, yóò sì bẹ̀rẹ̀ sí í fi shares ránṣẹ́.
2. Ṣe ìtọ́pinpin nípasẹ̀:
   - Pẹpẹ Àfihàn Púùlù (wá nípa Àdírẹ́sì Àpò Owó fún àwọn Púùlù tí kò nílò àkọọ́lẹ̀): hashrate, ìwọ̀ntúnwọ̀nsì tí a kò tíì san, àti ìṣirò.
   - Console sọ́fitiwia tàbí Pẹpẹ Àfihàn ASIC: àṣìṣe, iwọ̀n otútù (má kọjá ààlà tí olùṣelọpọ ṣètò).
   - Àwọn irinṣẹ́: Lo HiveOS tàbí Ẹ̀rọ Ìṣiṣẹ́ SimpleMining fún ìṣàkóso ẹ̀rọ mining latọ̀ọ́jọ̀.
3. Àwọn owó ìsanwó: Ọ̀pọ̀lọpọ̀ Púùlù máa ń sanwó láìsí pé o ṣe ohunkóhun nígbà tí o bá dé iye tó kéré jù (fún àpẹẹrẹ, 0.05 ZEC). Ṣàyẹ̀wò àwọn òfin Púùlù náà.

### Ìtọ́pinpin Púùlù Foundry Zcash

Fún àwọn olùlò Púùlù Foundry Zcash:

- Ṣe ìtọ́pinpin iṣẹ́ miner nípasẹ̀ Pẹpẹ Àfihàn Púùlù Foundry.
- Ṣàyẹ̀wò:
  - Àwọn worker tó ń ṣiṣẹ́
  - Hashrate tí a ròyìn
  - Àwọn shares tí a gbà
  - Àwọn èrè tí a fojú díwọ̀n
  - Ipò ìsanwó

Nítorí pé Foundry ń lo àwòṣe èrè PPLNS, àwọn èrè mining sinmi lórí shares tí o fi kún un ní àkókò ìṣirò èrè Púùlù náà dípò hashrate lẹ́sẹ̀kẹsẹ̀ nìkan.

Àwọn ìṣe ìtọ́pinpin tí a dábàá:

- Fi hashrate tó wà lórí Pẹpẹ Àfihàn ASIC wé hashrate tí Foundry ròyìn.
- Ṣèwádìí nípa àwọn shares tí a kọ̀, shares tó ti pẹ́, tàbí àìdúróṣinṣin ìsopọ̀.
- Jẹ́ kí ìsopọ̀ Nẹ́tíwọ́ọ̀kì dúró ṣinṣin, nítorí ìsinmi máa ń dín iye shares tí a fi ránṣẹ́ kù, ó sì lè dín èrè tí o lè rí kù.

## Àwọn Ọ̀nà Mìíràn Láti Gba Hashrate

- **Mining tí a gbàlejò:** Ẹ̀rọ náà jẹ́ tìrẹ; ilé-iṣẹ́ kan ló ń bójú tó agbára iná, ìtútù, àti àtúnṣe ní ọ̀pọ̀ ìgbà. Ìwọ ṣì lè yan Púùlù àti Àdírẹ́sì ìsanwó. Wo [minezec.org hosted mining](https://minezec.org/hosting/).
- **Yíyá hashrate:** Ya hashrate Equihash lórí ọjà kan, kí o sì darí rẹ sí Púùlù kan. Kò sí ẹ̀rọ tó nílò ibi ìpamọ́, ṣùgbọ́n iye owó lè ju èrè lọ, iye owó ọjà sì lè yí padà. Wo [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Púùlù Testnet àti Nẹ́tíwọ́ọ̀kì Relay

Sovright (sovright.com) ń ṣiṣẹ́ Púùlù mining Stratum V2 àti Nẹ́tíwọ́ọ̀kì relay block ọ̀tọ̀. Iṣẹ́ wọn yàtọ̀ síra, nítorí náà a ṣàlàyé wọn lọ́tọ̀ ní ìsàlẹ̀.

### Púùlù Mining (mining.sovright.com)

Púùlù Sovright ń ṣiṣẹ́ lórí testnet Zcash gbogbogbòò (NU6, Stratum V2), kì í ṣe mainnet. Testnet náà kì í san àwọn ZEC gidi. Lò ó láti dán àtúnṣe miner rẹ wò, kì í ṣe láti rí owó.

- Kò sí àkọọ́lẹ̀ tó pọndandan láti bẹ̀rẹ̀. Darí miner CPU tàbí ASIC Equihash kan sí Púùlù náà, àwọn shares rẹ yóò sì hàn lórí Pẹpẹ Àfihàn tó ń ṣiṣẹ́.
- Sovright tún ń ṣe àtẹ̀jáde proxy Stratum V2 orísun-ṣíṣí fún àwọn miner tó fẹ́ yan àwọn àwòṣe block tiwọn dípò kí wọ́n máa gba iṣẹ́ Púùlù náà nìkan:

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

  nípa lílo orúkọ worker bíi `yourname.rig1`.

- Ojúewé ìṣípayá Sovright sọ pé ó ní ìlànà “fi gbogbo rẹ̀ kún un” fún àwọn Ìṣípò Owó tí a dáàbò bò, yàtọ̀ sí àwọn Púùlù kan tó máa ń ṣe àlẹ̀mọ́ wọn. Wọ́n máa ń fi ìjẹ́rìí oníwọ̀nwọ́n sí gbogbo block kí a lè ṣàyẹ̀wò ìlànà náà lọ́tọ̀.
- Ṣẹ̀dá àkọọ́lẹ̀ ní mining.sovright.com (Google tàbí wọlé pẹ̀lú ímeèlì) láti tọ́pinpin àwọn worker tìrẹ dípò dátà àpẹẹrẹ tó wà lórí Pẹpẹ Àfihàn náà.

### Nẹ́tíwọ́ọ̀kì Relay (relay.sovright.com)

Sovright tún ń ṣiṣẹ́ Nẹ́tíwọ́ọ̀kì relay block gbogbogbòò lórí mainnet Zcash lọ́tọ̀. Nígbà tí Púùlù kan bá rí block kan, bí block náà ṣe yára dé ọ̀dọ̀ àwọn tó kù lórí Nẹ́tíwọ́ọ̀kì ló ń pinnu bí ó ṣe máa ń di aláìlò lọ́pọ̀ ìgbà; ìyẹn ni pé ó máa ń pàdánù ìdíje ìtànkálẹ̀, a sì máa ń pàdánù èrè rẹ̀. Relay náà ń fi block ránṣẹ́ káàkiri agbègbè mẹ́rin nípa lílo ìtànkálẹ̀ block kékeré pẹ̀lú àtúnṣe àṣìṣe ìfiránṣẹ́.

Pẹpẹ Àfihàn gbogbogbòò náà ń fi ipa rẹ̀ hàn ní tààrà: àwọn agbègbè tó sopọ̀ mọ́ relay máa ń rí àwọn block tuntun ní àkókò tó kéré gan-an sí ìdajì àkókò tí ìtànkálẹ̀ lasán láti ẹlẹ́gbẹ́ sí ẹlẹ́gbẹ́ máa ń gbà, Pẹpẹ Àfihàn náà sì ń tọ́pinpin ìwọ̀n orphan Nẹ́tíwọ́ọ̀kì lọ́wọ́lọ́wọ́.

Èyí jẹ́ ohun èlò ìpìlẹ̀ fún àwọn olùṣiṣẹ́ Púùlù, kì í ṣe fún miner kọ̀ọ̀kan. Ibi ìpamọ́ mining-infra orísun-ṣíṣí Sovright ṣàlàyé ẹnu-ọ̀nà relay submitblock kan fún fífi àwọn block tí a rí wọ inú mesh kíákíá ju P2P àdáyébá lọ. Láti sopọ̀, kàn sí Sovright tààrà (support@sovright.com) fún àwọn Àdírẹ́sì ẹlẹgbẹ́ relay àti kọ́kọ́rọ́ ìfàṣẹsí.

## Mining nípa lílo nódù Zebra tirẹ

Gbogbo ohun tó wà lókè yìí ń darí miner rẹ sí Púùlù ẹlòmíràn. Ọ̀nà kejì ni láti ṣiṣẹ́ nódù tirẹ, kí sọ́fítíwè mining rẹ sì máa béèrè iṣẹ́ lọ́wọ́ rẹ̀. Níwọ̀n bí zcashd ti dá iṣẹ́ dúró ní 18 July 2026, èyí túmọ̀ sí [Zebra](/zcash-tech/zebra-full-node), nódù tí apá yìí ń ṣàlàyé.

Iṣẹ́ Zebra kéré, ó sì ṣe kedere: ó ń kọ́ àwọn àwòṣe Búlọ́ọ̀kù, ó sì ń gba àwọn Búlọ́ọ̀kù tí a ti yanjú nípasẹ̀ ojú-ọ̀nà RPC rẹ̀. Sọ́fítíwè mining ló ń ṣe hashing, sọ́fítíwè Púùlù sì ló ń pín èrè láàárín àwọn miner púpọ̀. Bóyá mining fúnra rẹ yóò rí Búlọ́ọ̀kù kan rí sinmi lórí ìpín rẹ nínú ìwọ̀n hash ti Nẹ́tíwọ́ọ̀kì, èyí tí apá yìí kò gbìyànjú láti fojú díwọ̀n. Ìdí nìyẹn tí ìṣáájú ojú-ewé yìí kò fi dábàá mining fúnra rẹ fún ọ̀pọ̀ àwọn olùlò.

Àwọn ìgbésẹ̀ náà tẹ̀lé ojú-ewé Book méjì ti Zebra, [Mining Zcash pẹ̀lú Zebra](https://zebra.zfnd.org/user/mining.html) àti [Mining pẹ̀lú Zebra nínú Docker](https://zebra.zfnd.org/user/mining-docker.html), gẹ́gẹ́ bí wọ́n ṣe rí ní 8 October 2026. Àwọn orúkọ kọ́kọ́rọ́ àti àwọn ètò àkọ́kọ́ máa ń yí padà láàárín àwọn ìtújáde, nítorí náà ṣàyẹ̀wò Book kí o tó gbẹ́kẹ̀ lé èyíkéyìí.

### Ṣètò Àdírẹ́sì tí yóò gba èrè náà

Ṣẹ̀dá fáìlì ìṣètò pẹ̀lú àwọn ètò àkọ́kọ́, lẹ́yìn náà ṣàtúnṣe rẹ̀:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

A nílò Àdírẹ́sì miner kan ([Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra gba Àdírẹ́sì P2PKH tàbí P2SH Gbangba, Àdírẹ́sì Sapling, tàbí Àdírẹ́sì Apapọ̀. Fún Àdírẹ́sì Apapọ̀ tó ní olùgbà tó ju ọ̀kan lọ, Book sọ pé Zebra ń sanwó fún olùgbà kan ṣoṣo, “ó fẹ́ràn Orchard, lẹ́yìn náà Sapling, lẹ́yìn náà Gbangba”.

Àwọn kọ́kọ́rọ́ àṣàyàn méjì ni a fi sínú apá `[mining]` kan náà:

| Kọ́kọ́rọ́ | Ohun tí ó ń ṣe | Ààlà |
|---|---|---|
| `extra_coinbase_data` | Ó fi àmì gbogbogbòò kún ìwọlé coinbase ti gbogbo Búlọ́ọ̀kù tí o bá ṣe mining rẹ̀, bíi orúkọ Púùlù, lẹ́yìn àmì tirẹ̀ ti Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Tí ó bá ju bẹ́ẹ̀ lọ, “Zebra kọ̀ láti bẹ̀rẹ̀” |
| `miner_memo` | Ó so memo Tí a dáàbò bò mọ́ ìjáde èrè náà. Láìdàbí `extra_coinbase_data`, kì í ṣe ti gbogbo ènìyàn: ẹni tó ní viewing key fún Àdírẹ́sì tó ń gba owó náà nìkan ló lè kà á ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Ó ń ṣiṣẹ́ kìkì nígbà tí èrè náà bá lọ sí olùgbà Tí a dáàbò bò. Pẹ̀lú Àdírẹ́sì Gbangba, “kò ní ipa láìsí ìkìlọ̀” |

### Ṣí ibùdó RPC

Sọ́fítíwè mining ń bá Zebra sọ̀rọ̀ nípasẹ̀ JSON-RPC, èyí tí kì í ṣiṣẹ́ títí o fi fún un ní Àdírẹ́sì kan láti fetí sí ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ni ibùdó RPC déédéé lórí Mainnet. `127.0.0.1` ń jẹ́ kí ibùdó náà dé láti ẹ̀rọ kan náà nìkan.

Láti ìgbà Zebra 2.0.0, cookie kan ń dáàbò bo ibùdó RPC, ọ̀nà tó jọ èyí tí zcashd lò. Zebra ń kọ cookie náà nígbà tí ojú-ọ̀nà RPC bá bẹ̀rẹ̀, ó sì ń pa á rẹ́ nígbà tí iṣẹ́ bá dá dúró. Ní ìbẹ̀rẹ̀, fáìlì náà wà nínú àkójọpọ̀ cache ti Zebra, fún àpẹẹrẹ `/home/user/.cache/zebra/.cookie` lórí Linux, ó sì ní ìlà kan:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` ń ṣí fáìlì náà sí ibòmíràn. `rpc.enable_cookie_auth = false` ń pa ìṣàyẹ̀wò náà, pẹ̀lú ọ̀nà ìfọwọ́sí kan ṣoṣo tí ibùdó RPC ní: ohunkóhun tó bá lè dé ibùdó náà lè pe e nígbà náà.

### Bẹ̀rẹ̀ Zebra kí o sì jẹ́ kí ó ṣe ìmúṣiṣẹ́pọ̀

```bash
zebrad
```

Zebra ń ka fáìlì ìṣètò láti ibi àkọ́kọ́. Lo `-c /path/to/zebrad.toml` láti lo fáìlì mìíràn. Dúró kí ìmúṣiṣẹ́pọ̀ náà parí. Ìwé-àkọsílẹ̀ náà á fi `sync_percent=100.000%` hàn nígbà tí ó bá ti parí ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) ṣàlàyé ohun èlò ẹ̀rọ àti àyè disk.

### Ṣàyẹ̀wò rẹ̀ pẹ̀lú getblocktemplate

`getblocktemplate` ni ìpè tí sọ́fítíwè mining ń ṣe láti gba iṣẹ́, nítorí náà ó tún jẹ́ ìdánwò tó yára jù ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Fi ohun tó wà nínú fáìlì cookie rẹ sí ipò `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Ìṣètò tó ń ṣiṣẹ́ yóò dá ohun-èlò `result` padà pẹ̀lú àwọn pápá tí miner nílò, títí kan `previousblockhash`, `coinbasetxn`, `target` àti `height`. Tí o bá ṣètò `extra_coinbase_data`, Book ṣàlàyé bí o ṣe lè rí àmì rẹ nínú `coinbasetxn.data`.

### Darí sọ́fítíwè mining rẹ sí ibẹ̀

Fún sọ́fítíwè mining tàbí Púùlù rẹ ní ojú-ọ̀nà RPC, `127.0.0.1:8232`, àti orúkọ olùlò àti ọ̀rọ̀ aṣínà láti inú cookie náà. Book sọ pé Zebra “ń ṣe àtìlẹ́yìn fún àwọn ọ̀nà RPC tí a nílò láti ṣiṣẹ́ ọ̀pọ̀ sọ́fítíwè Púùlù mining” ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Àkíyèsí méjì láti inú Book kí o tó yan sọ́fítíwè:

- **s-nomp wà fún ìdánwò nìkan.** Book pe ìṣètò s-nomp rẹ̀ ní “ìdánwò” ó sì sọ pé s-nomp “kò bá NU5 mu, nítorí náà àwọn iṣẹ́ mining kan kò ṣiṣẹ́”. [Ìtọ́sọ́nà Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) rẹ̀ tún fi kún un pé s-nomp “kò tíì ṣe àtúnṣe rẹ̀ ní ọ̀nà ìjọba fún NU5 tàbí àwọn Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì tó tẹ̀lé e” ó sì tọ́ka àwọn miner iṣẹ́ gidi sí sọ́fítíwè Púùlù tó ṣe àtìlẹ́yìn fún àwọn ìmúdójúìwọ̀n tó wà lọ́wọ́lọ́wọ́.
- **Zebra ní àkójọpọ̀ ètò tó ti ṣetán.** Ibi ìpamọ́ Zebra ní ìṣètò Compose Docker kan nínú [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) tó ń bẹ̀rẹ̀ Zebra papọ̀ mọ́ Púùlù mining àti, tí o bá béèrè fún un, miner CPU kan. Púùlù tó wà nínú rẹ̀ jẹ́ s-nomp, ó sì bẹ̀rẹ̀ lórí Testnet àyàfi tí o bá yí i padà, nítorí náà kà á sí ọ̀nà láti kọ́ bí àwọn apá ọ̀tọ̀ọ̀tọ̀ ṣe ń ṣiṣẹ́.

### Ọ̀nà Docker

Ọ̀nà tó kúkúrú jù nínú Book ni àwòrán `zfnd/zebra` Docker, pẹ̀lú Àdírẹ́sì àti ibùdó RPC tí a fi ránṣẹ́ gẹ́gẹ́ bí àyípadà àyíká ([Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Àṣẹ tó wà ní ìsàlẹ̀ yìí jẹ́ ti Book pẹ̀lú àyípadà kan: ó ń ṣí ibùdó RPC sí Àdírẹ́sì loopback ti kọ̀ǹpútà àgbàlejò nìkan, kí àwọn ẹ̀rọ mìíràn má bàa lè dé ibẹ̀.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Èyí bẹ̀rẹ̀ nódù Mainnet kan, ó ṣí ibùdó P2P (8233) sí kọ̀ǹpútà àgbàlejò Docker, ó sì jẹ́ kí ibùdó RPC (8232) dé láti kọ̀ǹpútà àgbàlejò fúnra rẹ̀ nìkan. Ṣàfihàn cookie náà pẹ̀lú:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Fi `0.0.0.0` sí `ZEBRA_RPC__LISTEN_ADDR`.** Èyí ni Àdírẹ́sì tí Zebra ń fetí sí nínú àpótí náà. Docker ń darí ibùdó tí a ṣí sí ojú-ọ̀nà ìfọwọ́sí nẹ́tíwọ́ọ̀kì àpótí náà, nítorí náà Zebra tó ń fetí sí `127.0.0.1` nínú àpótí náà kò ní gba ìsopọ̀ náà, kódà láti kọ̀ǹpútà àgbàlejò. `127.0.0.1:` tó wà níwájú `-p` ló ń pa ibùdó náà mọ́ kúrò lórí Nẹ́tíwọ́ọ̀kì.
- **Àṣẹ Book** ń ṣí ibùdó RPC pẹ̀lú `-p 8232:8232`, èyí tó ṣí i lórí gbogbo ojú-ọ̀nà nẹ́tíwọ́ọ̀kì ti kọ̀ǹpútà àgbàlejò.
- **Láti ṣe ìdánrawò lórí Testnet**, fi `-e ZEBRA_NETWORK__NETWORK="Testnet"` kún un, ṣètò `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, ṣí `-p 18233:18233` àti `-p 127.0.0.1:18232:18232`, kí o sì fún un ní Àdírẹ́sì Testnet kan. Àdírẹ́sì Mainnet yóò dá Zebra dúró kí ó má bàa bẹ̀rẹ̀ lórí Testnet, bẹ́ẹ̀ náà ni ìdakeji.

Sísanwó fún àwọn miner àti bójú tó Àpò Owó wà níta apá yìí. Fún apá Àpò Owó, wo [Zallet](/zcash-tech/zallet).

## Àwọn Ìmọ̀ràn àti Àwọn Ìṣe Tó Dára Jù

- **Èrè:** Lo àwọn ẹ̀rọ ìṣírò (WhatToMine, [minezec.org calculator](https://minezec.org/calculator/)). Àwọn nọ́mbà máa ń yí padà pẹ̀lú iye owó ZEC, ìwọ̀n hash Nẹ́tíwọ́ọ̀kì àti owó iná mànàmáná. Z15 Pro ni ẹ̀rọ ìtọ́kasí lọ́wọ́lọ́wọ́ fún àwọn ìṣírò.
- **Àṣírí:** Máa lo àwọn Àdírẹ́sì Apapọ̀ (`u1…`) àti àwọn Púùlù tí kò nílò àkántì. Yí àwọn ìsanwó Gbangba padà sí ti a dáàbò bò kíákíá. Má ṣe tún lo Àdírẹ́sì kan náà.
- **Ààbò:** Lo àwọn ọ̀rọ̀ aṣínà tó lágbára; mú 2FA ṣiṣẹ́ lórí àwọn Púùlù/Àpò Owó. Má ṣe pín àwọn kọ́kọ́rọ́ àṣírí. Yí àwọn ẹ̀rí ìwọlé àkọ́kọ́ ASIC padà.
- **Yíyanjú ìṣòro:** Tí kò bá sí ìpín mining, ṣàyẹ̀wò firewall, antivirus, tàbí ìṣètò tí kò tọ́. Darapọ̀ mọ́ àwọn fórum bíi [forum.zcashcommunity.com](https://forum.zcashcommunity.com) tàbí Reddit r/zec.
- **Ìmójútó:** Fi ìwọ̀n hash Pẹpẹ Àfihàn ASIC wé ìwọ̀n hash tí Púùlù ròyìn. Ṣàyẹ̀wò àwọn ìpín mining tí a kọ̀ tàbí tí ó ti pẹ́. Máa pa ìsopọ̀ Nẹ́tíwọ́ọ̀kì tó dúró ṣinṣin mọ́.
- **Àyíká:** Mining ń jẹ agbára; lo àwọn orísun agbára tó ṣeé tún lò bí ó bá ṣeé ṣe. Títún ooru lò lè dín díẹ̀ lára owó kù ní àwọn agbègbè tó tutù.
- **Àwọn àtúnṣe:** Zcash ń tẹ̀síwájú láti dàgbà. Ṣàyẹ̀wò àwọn orísun ìjọba fún àwọn àyípadà Nẹ́tíwọ́ọ̀kì.

## Àwọn ojú-ewé tó jọ mọ́ ọn

- [Zcash Mining Pools](/using-zcash/zcash-mining-pools) — àkójọ Púùlù àti ìfiwéra wọn
- [Zcash Monetary Policy](/start-here/zcash-monetary-policy) — èrè Búlọ́ọ̀kù àti ìpèsè owó
- [Wallets](/using-zcash/wallets) — yan Àpò Owó fún àwọn ìsanwó
- [Zebra Full Node](/zcash-tech/zebra-full-node) — ṣiṣẹ́ nódù tirẹ
- [minezec.org](https://minezec.org/) — ìtọ́sọ́nà pápá mining tó dá lórí Àṣírí (ilé, tí a gbàlejò, yíyá, àwọn Púùlù tí kò nílò àkántì)
