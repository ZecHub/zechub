<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ìtọ́sọ́nà Mining ti Zcash: Dídarapọ̀ mọ́ Púùlù Mining pẹ̀lú Hardware Tirẹ

Tọ́ka ASIC Equihash rẹ (tàbí GPU ìfẹ́ràn ẹni) sí Púùlù kan, pín iṣẹ́ náà pẹ̀lú àwọn miner míràn, kí o sì gba àwọn ìsanwó ZEC déédéé dípò dídúró fún ọ̀pọ̀ ọdún fún Búlọ́ọ̀kù adáwà.

> **Kíkà síwájú sí i**  
> Fún ìtọ́sọ́nà pápá tí ó dojú kọ Àṣírí tó bá ìwakùsà ilé mu (pẹ̀lú agbára 240 V àti àtúnlò ooru), àwọn Púùlù láìní àkáǹtì / láìsí KYC, àwọn ìsanwó Tí a dáàbò bò, mining tí a gbàlejò, àti yíyálọ hashrate, wo [minezec.org](https://minezec.org/). Ó jẹ́ ohun àmúṣiṣẹ́ àgbègbè olómìnira.

## Ní Kúkúrú

* Zcash ń lo proof of work [Equihash](/zcash-tech/equihash). Àwọn ASIC ló gbajúmọ̀ nínú Nẹ́tíwọ́ọ̀kì, nítorí náà àwọn GPU wúlò ní pàtàkì fún àwọn aláfẹ́fẹ́ àti ìdánwò.
* Mining adáwà kì í sábà rí Búlọ́ọ̀kù fún àwọn ìṣètò kéékèèké. Púùlù kan máa ń darapọ̀ hashrate, ó sì ń san ìpín Búlọ́ọ̀kù kọ̀ọ̀kan tí ó bá rí fún ọ.
* Ohun mẹ́ta ni o nílò: Àdírẹ́sì Kírípítò Àpò Owó Zcash fún ìsanwó, hardware mining, àti software mining (tàbí Pẹpẹ Àfihàn tí a kọ́ sínú ASIC).
* Fẹ́ àwọn Àdírẹ́sì unified (`u1…`) fún àwọn ìsanwó Tí a dáàbò bò níbi tí Púùlù bá ti ṣètìlẹ́yìn fún wọn. Dáàbò bo àwọn ìsanwó Gbangba kíákíá.
* Àwọn Púùlù yàtọ̀ síra nínú Owó Nẹ́tíwọ́ọ̀kì (ní ọ̀pọ̀ ìgbà 0–3%), ọ̀nà ìsanwó (PPLNS, PPS+, TIDES, àti bẹ́ẹ̀ bẹ́ẹ̀ lọ), ìsanwó tó kéré jù, ìtìlẹ́yìn Tí a dáàbò bò, àti ibi tí server wà.
* Ṣàyẹ̀wò èrè ní ìbẹ̀rẹ̀: iye iná mànàmáná, iye hardware, àti iye ZEC ló máa pinnu bóyá mining máa sanwó rárá.
* Ọ̀nà tó ga sí i: Ṣiṣẹ́ nódù Zebra tàbí nódù [Zakura](/zcash-tech/zakura-node) tirẹ kí o sì mine sí RPC `getblocktemplate` rẹ.

## Àlàyé Pàtàkì

Mining ni ọ̀nà tí a fi ń ṣẹ̀dá àwọn Búlọ́ọ̀kù Zcash tuntun. Àwọn miner máa ń díje láti yanjú ìṣòro Equihash; ojútùú tó wúlò àkọ́kọ́ máa ń fi Búlọ́ọ̀kù tó kàn kún un, ó sì ń gba ẹ̀san Búlọ́ọ̀kù náà. Bí hashrate tí o bá ń ṣètọrẹ ṣe pọ̀ tó, bẹ́ẹ̀ ni o ṣe lè ṣẹ́gun lọ́pọ̀ ìgbà, ṣùgbọ́n ní ìdojúkọ Nẹ́tíwọ́ọ̀kì òní, ẹrọ ilé kan ṣoṣo kò fẹ́rẹ̀ẹ́ lè ṣẹ́gun ní ti ara rẹ̀.

Púùlù mining máa ń yanjú ìṣòro náà. Púùlù náà máa ń fún miner kọ̀ọ̀kan ní àwọn apá iṣẹ́ kéékèèké tí a ń pè ní shares. Share gbogbo tí a bá gba fìdí rẹ̀ múlẹ̀ pé o ṣètọrẹ hashrate. Nígbà tí ẹnikẹ́ni nínú Púùlù bá rí Búlọ́ọ̀kù, a máa ń pín ẹ̀san náà ní ìbámu pẹ̀lú àwọn shares, a ó sì san owó fún ọ láìsí ìṣòro ní kete tí ìwọ̀ntúnwọ̀nsì rẹ bá kọjá iye kékeré jù ti Púùlù.

Ìṣètò náà ní apá márùn-ún, tí a ṣàlàyé rẹ̀ ní ìgbésẹ̀ dé ìgbésẹ̀ ní ìsàlẹ̀:

1. Àdírẹ́sì Àpò Owó láti gba ìsanwó.
2. Hardware: ní pàtàkì ASIC Equihash kan (GPU fún ìfẹ́ràn ẹni/ìdánwò nìkan).
3. Púùlù kan (àwọn àṣàyàn àkáǹtì tàbí láìní àkáǹtì wà).
4. Software mining tí a tọ́ka sí server stratum Púùlù náà, pẹ̀lú `YOUR_ADDRESS.WORKER_NAME` gẹ́gẹ́ bí orúkọ aṣàmúlò.
5. Ìtọ́jú: àwọn shares tí a gbà, hashrate, ìwọ̀n oòrùn, àti ìwọ̀ntúnwọ̀nsì tí a kò tíì san.

## Ìfáàrọ̀

Zcash (ZEC) jẹ́ kírípítòkárẹ́nsì tí ó dojú kọ Àṣírí, tí ó ń lo algorithm proof-of-work Equihash fún mining. Mining Zcash ní lílo agbára ìṣirò láti yanjú àwọn ìṣòro ìṣirò dídíjú, láti fìdí àwọn Ìṣípò Owó múlẹ̀, àti láti dáàbò bo Nẹ́tíwọ́ọ̀kì ní pàṣípààrọ̀ fún àwọn ẹ̀san ZEC. Nítorí ìṣòro gíga Nẹ́tíwọ́ọ̀kì, mining adáwà kò yẹ fún ọ̀pọ̀ aṣàmúlò. Dídarapọ̀ mọ́ Púùlù mining ni ọ̀nà tó dára jù láti gba àwọn ẹ̀san déédéé nípa dídarapọ̀ agbára hash rẹ pẹ̀lú ti àwọn ẹlòmíràn.

Ìtọ́sọ́nà yìí dojú kọ mining Zcash ní lílo hardware tirẹ. Àwọn ASIC munádoko púpọ̀ ju àwọn GPU lọ. Ṣàyẹ̀wò èrè pẹ̀lú irinṣẹ́ bí [WhatToMine](https://whattomine.com/) tàbí kalkulẹ́tọ̀ [minezec.org](https://minezec.org/calculator/), nítorí iye iná mànàmáná, iye hardware, àti iye ZEC gbogbo wọn ń yí àbájáde padà. Mining lè má jẹ́ èrè fún gbogbo ènìyàn; ṣèwádìí àwọn ìlànà àdúgbò àti iye agbára.

### Àkókò Búlọ́ọ̀kù àti àwọn ẹ̀san

NU7 mú ZIP 218 ṣiṣẹ́, èyí tí ó dín àkókò Búlọ́ọ̀kù ibi-afẹ́ dé láti 75 ìṣẹ́jú-àáyá sí 25 ìṣẹ́jú-àáyá (3,456 Búlọ́ọ̀kù lọ́jọ́ kan) tí ó sì ṣètò ìtìlẹ́yìn Búlọ́ọ̀kù sí 0.52083333 ZEC. Nínú ìtìlẹ́yìn kọ̀ọ̀kan, 80% ń lọ sí miner (~0.4167 ZEC), 12% sí owó-ìní tí àwọn oní-coin ń ṣàkóso, àti 8% sí Zcash Community Grants. Ìmújáde ojoojúmọ́ ṣì fẹ́rẹ̀ẹ́ jẹ́ kan náà bí ó ti rí ṣáájú NU7 nítorí àwọn Búlọ́ọ̀kù ń dé lẹ́ẹ̀mẹ́ta ní ọ̀pọ̀ ìgbà. Ààrin halving jẹ́ 5,040,000 Búlọ́ọ̀kù. Wo [Zcash Ìlànà Owó](/start-here/zcash-monetary-policy) fún ìtòlẹ́sẹẹsẹ kíkún.

Fún miner, èyí túmọ̀ sí pé àwọn Búlọ́ọ̀kù àti shares Púùlù ń dé lọ́pọ̀ ìgbà, pẹ̀lú ẹ̀san kékeré fún ọkọọkan. Ìpín tí o retí nínú ẹ̀san ojoojúmọ́ ṣì dá lórí hashrate rẹ ní ìfiwéra pẹ̀lú gbogbo Nẹ́tíwọ́ọ̀kì.

## Àwọn Ohun Tí A Nílò

### Hardware

**ASIC Mining (a dámọ̀ràn):**

- Àwọn ASIC tó bá Equihash mu bíi Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) tàbí àwọn ẹ̀rọ Z15-series tó ṣáájú.
- Àwọn ASIC Equihash tó tóbi ní ìwọ̀n ní báyìí sábà máa nílò circuit 200–240 V tiwọn fúnra wọn (bíi outlet ẹrọ gbígbẹ aṣọ). Gbé ẹrù tí kò dákẹ́ àti fifi itanna tó yẹ yẹ wò.
- Àwọn ẹ̀rọ wọ̀nyí ń pariwo (~75 dB) wọ́n sì ń mú ooru púpọ̀ jáde. Wọ́n yẹ fún àwọn ibi pàtó bíi gareji, ilé iṣẹ́ ọwọ́, tàbí níta. A lè tún lo ooru fún ìgbóná ibi gbígbé ní àwọn oṣù tútù.
- Ra láti ibi tó ní orúkọ rere. Àwọn ẹ̀rọ ilé kéékèèké/tí agbára wọn kéré sí i tí ń hù ló wà nínú ìdàgbàsókè; ṣàyẹ̀wò àwọn ìpèníjà kí o tó rà wọ́n.

**GPU Mining (fún ìfẹ́ràn ẹni / ìdánwò nìkan):**

- GPU NVIDIA tàbí AMD pẹ̀lú ó kéré tán 4 GB VRAM (bíi RTX 3060 tàbí èyí tó jọ ọ́).
- Wọ́n munádoko kéré gan-an ju ASIC lọ. Àwọn rig GPU púpọ̀ lè ní hashrate díẹ̀, ṣùgbọ́n wọn kò lè dije fún èrè.
- Wọ́n nílò motherboard tó yẹ, PSU tó péye, àti ìtútù tó dára.

**Ní Gbogbogbò:** Íńtánẹ́ẹ̀tì tó dúró ṣinṣin àti kọ̀ǹpútà fún ìṣètò/ìtọ́jú. Àwọn ASIC ló gbajúmọ̀ nínú Nẹ́tíwọ́ọ̀kì.

### Software

- **Ẹ̀rọ Ìṣiṣẹ́:** Windows 10/11 tàbí Linux (a dámọ̀ràn Ubuntu fún ìdúróṣinṣin).
- **Software Mining:**
  - Fún ASIC: Lo firmware/Pẹpẹ Àfihàn tí aṣelọpọ kọ́ sínú rẹ̀ (fún àpẹẹrẹ, ìbánisọ̀rọ̀ wẹ́ẹ̀bù Bitmain).
  - Fún GPU: lolMiner (ó ṣètìlẹ́yìn AMD/NVIDIA), GMiner, tàbí miniZ (tí ó dojú kọ NVIDIA). Gba wọ́n láti repo GitHub tí ó jẹ́ òfíṣọ̀ (fún àpẹẹrẹ, github.com/Lolliedieb/lolMiner-releases).
- **Àpò Owó:** Àpò Owó Zcash láti gba ìsanwó. Àwọn tí a dámọ̀ràn:
  - Tí a dáàbò bò / unified: Àpò Owó ZODL, Zingo (Mobile/Desktop), Zkool (mobile/desktop).
  - Fẹ́ Àdírẹ́sì unified (`u1…`) fún àwọn ìsanwó Tí a dáàbò bò níbi tí Púùlù bá ti ṣètìlẹ́yìn fún un.
  - Àwọn Àdírẹ́sì Gbangba (`t1…`) rọrùn sí i ṣùgbọ́n Àṣírí wọn kéré — dáàbò bo wọn kíákíá.
  - Gba wọ́n láti [wallets](/using-zcash/wallets). Ṣe àfikún Ọ̀rọ̀ Ìmúpadàbọ̀ rẹ ní ààbò.

### Míìrán

- **Iná Mànàmáná:** Ṣe ìṣirò iye owó dáadáa. Z15 Pro kan máa ń fa ~2.8 kW láìdákẹ́.
- **Antivirus:** Pa á nígbà ìṣètò nítorí ó lè ka àwọn miner sí ewu.
- **Àwọn àkọsílẹ̀ Àṣírí:** Àwọn coin tuntun tí a mine kò ní ìtàn rírà on-chain. Àwọn àmì off-chain (àwọn ìkọ̀wé rírà hardware, àwọn ìwé owó agbára, Àdírẹ́sì IP sí Púùlù) ṣì lè wà. Fẹ́ àwọn Púùlù láìní àkáǹtì àti àwọn ìsanwó Tí a dáàbò bò níbi tí ó bá ṣeé ṣe.

## Ìtọ́sọ́nà Ìgbésẹ̀-dé-Ìgbésẹ̀ Láti Darapọ̀ mọ́ Púùlù Mining

### Ìgbésẹ̀ 1: Ṣètò Àpò Owó Zcash Rẹ

1. Gba kí o sì fi Àpò Owó kan sílẹ̀ láti ojúlé òfíṣọ̀ Zcash [wallets](/using-zcash/wallets).
2. Ṣẹ̀dá Àpò Owó tuntun kí o sì ṣe àfikún Ọ̀rọ̀ Ìmúpadàbọ̀ rẹ ní ààbò.
3. Ṣẹ̀dá Àdírẹ́sì ìgbàgbọ́. Fẹ́ Àdírẹ́sì unified (`u1…`) fún àwọn ìsanwó Tí a dáàbò bò bí Púùlù bá ṣètìlẹ́yìn fún un. Kọ ọ́ sílẹ̀.
4. Bí o bá ń lo Àdírẹ́sì Gbangba (`t1…`), lò ó fún mining nìkan kí o sì dáàbò bo owó náà kíákíá.

### Ìgbésẹ̀ 2: Mú Hardware Rẹ Ṣetán

**Fún ASIC:**

1. So ASIC mọ́ circuit agbára 200–240 V tó yẹ àti Ethernet.
2. Wa Àdírẹ́sì IP rẹ̀ ní lílo scanner Nẹ́tíwọ́ọ̀kì tàbí irinṣẹ́ aṣelọpọ.
3. Wọlé sí Pẹpẹ Àfihàn wẹ́ẹ̀bù náà (àwọn ìjẹ́rìí àiyépadà sábà jẹ́ root/root — yí wọn padà).

**Fún GPU (fún ìfẹ́ràn ẹni nìkan):**

1. Fi GPU sínú PC rẹ kí o sì ṣe ìmúdójúìwọ̀n àwọn driver (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Ṣe overclock bí o bá ní ìrírí (lo MSI Afterburner fún ìdúróṣinṣin; dojú kọ +100-200 core clock, -500 memory fún ìmúṣiṣẹ́ tó dára).

> **Ìkìlọ̀:** Rí i dájú pé afẹ́fẹ́ ń wọlé dáadáa. Mining máa ń ṣẹ̀dá ooru púpọ̀. Bẹ̀rẹ̀ díẹ̀ láti dán an wò.

### Ìgbésẹ̀ 3: Yan kí o sì Darapọ̀ mọ́ Púùlù Mining

Àwọn Púùlù mining máa ń pín iṣẹ́, wọ́n sì máa ń pín ẹ̀san ní ìbámu pẹ̀lú hashrate tí o ṣètọrẹ. Yan ní ìbámu pẹ̀lú Owó Nẹ́tíwọ́ọ̀kì (ní ọ̀pọ̀ ìgbà 0–3%), ọ̀nà ìsanwó, ìsanwó tó kéré jù, ìtìlẹ́yìn Tí a dáàbò bò/unified, ibi server (latency kékeré), ìgbẹ́kẹ̀lé, àti bóyá a nílò àkáǹtì tàbí KYC.

**Àwọn Púùlù tí àgbègbè ń lò.** Owó Nẹ́tíwọ́ọ̀kì, ìsanwó tó kéré jù, àti àwọn òfin máa ń yí padà — fìdí wọn múlẹ̀ lórí ojúlé Púùlù kọ̀ọ̀kan:

- **2Miners** (zec.2miners.com): ~1% Owó Nẹ́tíwọ́ọ̀kì, PPLNS (àṣàyàn adáwà wà), kò sí ìforúkọsílẹ̀ tí a nílò.
- **F2Pool** (zec.f2pool.com): Ara PPS+, ìtìlẹ́yìn coin púpọ̀.
- **ViaBTC** (zec.viabtc.com): Àwọn àṣàyàn PPS+/PPLNS, àwọn server káàkiri ayé.
- **AntPool** (zec.antpool.com): Tí ó ní ìbáṣepọ̀ pẹ̀lú Bitmain, ó dára fún ASIC.
- **Foundry Zcash Púùlù** (foundrydigital.com/foundry-zcash-pool/): Púùlù mining Zcash amọ̀jáṣiṣẹ́ láti ọwọ́ Foundry Digital. Ó ń lo àwọn ìsanwó PPLNS, ó ń fúnni ní ìtọpinpin ẹ̀san Gbangba àti ìtìlẹ́yìn ìpele-iṣẹ́. Ó yẹ jù fún àwọn miner ASIC ilé-iṣẹ́ àti títóbi; ìjẹ́rìísí àkáǹtì ni a nílò.
- **Luxor**: Púùlù tí ó ti fìdí múlẹ̀ pẹ̀lú àwọn àṣàyàn FPPS.
- **Sovright** (mining.sovright.com): Púùlù Zcash kan tí a kọ́ lórí Stratum V2, tí a ń ṣiṣẹ́ gẹ́gẹ́ bí testnet Gbangba. Kò sí àwọn ìsanwó ZEC gidi ní báyìí, nítorí náà ka a sí ọ̀nà láti dán ìṣètò rẹ wò dípò orísun owó-wíwọlé. Wo apá pàtó tó wà ní ìsàlẹ̀ fún àwọn kúlẹ̀kúlẹ̀.
- Àwọn míìrán: Kryptex Pool, Sluicey, àti àwọn àṣàyàn láìní àkáǹtì tó kéré sí i.

Fún àkójọ tí ó dojú kọ Àṣírí tí ó kọ́kọ́ ṣe àtòjọ àwọn Púùlù láìní àkáǹtì / láìsí KYC (pẹ̀lú àwọn àṣàyàn tó ní coinbase Tí a dáàbò bò tàbí àwọn ìsanwó `u1`), wo [minezec.org/pools](https://minezec.org/pools/). Fẹ́ àwọn Púùlù kéékèèké níbi tí ó bá ṣeé ṣe láti ṣètìlẹ́yìn fún Aláìní Olùṣàkóso Àárín. Máa fìdí àwọn endpoint stratum, Owó Nẹ́tíwọ́ọ̀kì, àti òfin ìsanwó báyìí múlẹ̀ lórí ojúlé Púùlù fúnra rẹ̀.

1. Ṣàbẹ̀wò ojúlé Púùlù náà (tàbí kọ Àdírẹ́sì stratum sílẹ̀ fún àwọn Púùlù láìní àkáǹtì).
2. Ṣẹ̀dá àkáǹtì bí a bá nílò rẹ̀, tàbí kàn lo Àdírẹ́sì Àpò Owó rẹ.
3. Ṣàfikún Àdírẹ́sì Àpò Owó Zcash rẹ fún ìsanwó.
4. Kọ server stratum Púùlù náà àti port fún ẹkùn rẹ sílẹ̀.

### Ìgbésẹ̀ 4: Fi Software Mining Sílẹ̀ kí o sì Ṣètò Rẹ̀

**Fún ASIC (àpẹẹrẹ: Bitmain Antminer):**

1. Wọlé sí Pẹpẹ Àfihàn wẹ́ẹ̀bù.
2. Lọ sí Miner Configuration.
3. Ṣàfikún àwọn kúlẹ̀kúlẹ̀ Púùlù:
   - URL: `stratum+tcp://zec.2miners.com:1010` (tàbí endpoint tí Púùlù dámọ̀ràn)
   - Orúkọ aṣàmúlò: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Ọ̀rọ̀ aṣínà: `x` (tàbí gẹ́gẹ́ bí Púùlù ṣe sọ)
4. Fipamọ́ kí o sì tún miner bẹ̀rẹ̀.

**Fún GPU (àpẹẹrẹ: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Rọ́pò `YOUR_WALLET_ADDRESS` pẹ̀lú Àdírẹ́sì ZEC rẹ kí o sì ṣètò orúkọ worker kan. Lo àwọn server ẹkùn níbi tí wọ́n bá wà (fún àpẹẹrẹ, `eu.zec.2miners.com:1010`).

**Fún software mìíràn (fún àpẹẹrẹ, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Ìdánwò:** Ṣiṣẹ́ fún ìṣẹ́jú 10–15; ṣàyẹ̀wò console fún àwọn shares tí a gbà àti hashrate.

### Ìgbésẹ̀ 5: Bẹ̀rẹ̀ Mining kí o sì Tọ́jú Rẹ̀

1. Ṣí miner náà: yóò darapọ̀ mọ́ Púùlù, yóò sì bẹ̀rẹ̀ sí í fi àwọn shares ránṣẹ́.
2. Tọ́jú nípasẹ̀:
   - Pẹpẹ Àfihàn Púùlù (wá a nípa Àdírẹ́sì Àpò Owó fún àwọn Púùlù láìní àkáǹtì): hashrate, ìwọ̀ntúnwọ̀nsì tí a kò tíì san, àti àwọn ìṣirò.
   - Console software tàbí Pẹpẹ Àfihàn ASIC: àwọn àṣìṣe, ìwọ̀n oòrùn (pa á mọ́ inú àwọn ààlà aṣelọpọ).
   - Àwọn Irinṣẹ́: Lo HiveOS tàbí OS SimpleMining fún ìṣàkóso rig láti òkèèrè.
3. Ìsanwó: Ọ̀pọ̀ Púùlù máa ń san owó láìsí ìṣòro nígbà tí o bá dé iye kékeré jù (fún àpẹẹrẹ, 0.05 ZEC). Ṣàyẹ̀wò òfin Púùlù.

### Ìtọ́jú Púùlù Foundry Zcash

Fún àwọn aṣàmúlò Púùlù Foundry Zcash:

- Tọ́jú ìṣiṣẹ́ miner nípasẹ̀ Pẹpẹ Àfihàn Púùlù Foundry.
- Ṣàyẹ̀wò:
  - Àwọn worker tó ń ṣiṣẹ́
  - Hashrate tí a ròyìn
  - Àwọn shares tí a gbà
  - Àwọn ẹ̀san tí a fojú díwọ̀n
  - Ipò ìsanwó

Nítorí Foundry ń lo àwòṣe ẹ̀san PPLNS, àwọn ẹ̀san mining dá lórí àwọn shares tí a ṣètọrẹ nínú ferese ẹ̀san Púùlù dípò hashrate lẹ́sẹ̀kẹsẹ̀ nìkan.

Àwọn ìlànà ìtọ́jú tí a dámọ̀ràn:

- Fi hashrate Pẹpẹ Àfihàn ASIC wé hashrate tí Foundry ròyìn.
- Ṣàyẹ̀wò àwọn shares tí a kọ̀, àwọn shares stale, tàbí àìdúróṣinṣin ìsopọ̀.
- Pa ìsopọ̀ Nẹ́tíwọ́ọ̀kì mọ́ ní ìdúróṣinṣin nítorí ìsinmi iṣẹ́ ń dín àwọn shares tí a fi ránṣẹ́ àti àwọn ẹ̀san tó lè wà kù.

## Àwọn Ọ̀nà Míìrán Láti Gba Hashrate

- **Mining tí a gbàlejò:** Ìwọ ló ni ẹ̀rọ náà; ilé-iṣẹ́ kan máa ń bójú tó agbára, ìtútù, àti ní ọ̀pọ̀ ìgbà àtúnṣe. Ìwọ ṣì máa yan Púùlù àti Àdírẹ́sì ìsanwó. Wo mining tí a gbàlejò [minezec.org](https://minezec.org/hosting/).
- **Yíyálọ hashrate:** Yá hashrate Equihash lórí ọjà kan kí o sì tọ́ka sí Púùlù. Kò sí hardware láti gbé, ṣùgbọ́n iye owó lè ju ohun tí o rí lọ, iye sì ń yí padà. Wo yíyálọ hashrate [minezec.org](https://minezec.org/rental/).

## Sovright: Púùlù Testnet àti Nẹ́tíwọ́ọ̀kì Relay

Sovright (sovright.com) ń ṣiṣẹ́ Púùlù mining Stratum V2 àti Nẹ́tíwọ́ọ̀kì relay Búlọ́ọ̀kù ọ̀tọ̀. Wọ́n ń ṣe iṣẹ́ ọ̀tọ̀ọ̀tọ̀, nítorí náà a ṣàlàyé wọn lọ́tọ̀ ní ìsàlẹ̀.

### Púùlù Mining (mining.sovright.com)

Púùlù Sovright ń ṣiṣẹ́ lórí testnet Zcash Gbangba (NU6, Stratum V2), kì í ṣe mainnet. Testnet náà kò san ZEC gidi. Lò ó láti dán ìṣètò miner rẹ wò, kì í ṣe láti gba owó.

- Kò sí àkáǹtì tí a nílò láti bẹ̀rẹ̀. Tọ́ka CPU tàbí miner ASIC Equihash sí Púùlù náà, àwọn shares rẹ yóò sì hàn lórí Pẹpẹ Àfihàn alààyè.
- Sovright tún ṣe àtẹ̀jáde proxy Stratum V2 open source fún àwọn miner tí wọ́n fẹ́ yan àwọn template Búlọ́ọ̀kù tiwọn dípò kí wọ́n kan gba iṣẹ́ Púùlù:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Tọ́ka miner rẹ sí proxy dípò sí Púùlù ní tààrà:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  ní lílo orúkọ worker bíi `yourname.rig1`.

- Ojúewé Gbangba Sovright sọ ìlànà “include all” fún àwọn Ìṣípò Owó Tí a dáàbò bò, láìdàbí àwọn Púùlù kan tí ń yọ wọ́n kúrò. Búlọ́ọ̀kù kọ̀ọ̀kan máa ń gba ìjẹ́rìísí tí a fọwọ́ sí kí a lè ṣàyẹ̀wò ìlànà náà lọ́tọ̀.
- Ṣẹ̀dá àkáǹtì ní mining.sovright.com (Google tàbí ìwọlé imeeli) láti tọpinpin àwọn worker tirẹ dípò dátà àpẹẹrẹ Pẹpẹ Àfihàn.

### Nẹ́tíwọ́ọ̀kì Relay (relay.sovright.com)

Sovright tún ń ṣiṣẹ́ Nẹ́tíwọ́ọ̀kì relay Búlọ́ọ̀kù Gbangba lọ́tọ̀ lórí mainnet Zcash. Nígbà tí Púùlù kan bá rí Búlọ́ọ̀kù, bí Búlọ́ọ̀kù náà ṣe kánkán dé ibi tó kù nínú Nẹ́tíwọ́ọ̀kì ló máa pinnu bí a ṣe máa sọ ọ́ di orphan, ìyẹn ni pé ó pàdánù ìdíje ìtan ká, ẹ̀san rẹ̀ sì sọnù. Relay náà máa ń firánṣẹ́ àwọn Búlọ́ọ̀kù káàkiri ẹkùn mẹ́rin ní lílo relay Búlọ́ọ̀kù kékèké pẹ̀lú forward error correction.

Pẹpẹ Àfihàn Gbangba máa ń fi ipa náà hàn láàyè: àwọn ẹkùn tí a so mọ́ relay máa ń rí àwọn Búlọ́ọ̀kù tuntun ní ìdá kejì àkókò tí peer to peer gossip lasán máa ń lò, Pẹpẹ Àfihàn náà sì ń tọpinpin oṣuwọn orphan alààyè Nẹ́tíwọ́ọ̀kì.

Èyí jẹ́ amáyédẹrùn fún àwọn aṣàkóso Púùlù, kì í ṣe fún miner ẹnì kọ̀ọ̀kan. Repository mining-infra open source ti Sovright ń ṣàkọsílẹ̀ submitblock relay gateway fún fífi àwọn Búlọ́ọ̀kù tí a rí tàn sínú mesh kánkán ju P2P ìbílẹ̀ lọ. Láti darapọ̀, kan sí Sovright ní tààrà (support@sovright.com) fún àwọn Àdírẹ́sì peer relay àti kọ́kọ́rọ́ auth.

## Mining lòdì sí nódù Zebra tirẹ

Ohun gbogbo tó wà lókè ń tọ́ miner rẹ sí Púùlù ẹlòmíràn. Ọ̀nà kejì ni láti ṣiṣẹ́ nódù fúnra rẹ kí o sì jẹ́ kí sọ́fitiwia mining rẹ béèrè iṣẹ́ lọ́wọ́ rẹ̀. Níwọ̀n bí zcashd ti dáwọ́ dúró ní 18 July 2026, ìyẹn túmọ̀ sí [Zebra](/zcash-tech/zebra-full-node), nódù tí apá yìí ń ṣàlàyé.

Iṣẹ́ Zebra kéré, ó sì ṣe pàtó: ó máa ń kọ àwọn àwòṣe Búlọ́ọ̀kù, ó sì ń gba àwọn Búlọ́ọ̀kù tí a ti yanjú gba nípasẹ̀ ìbáṣepọ̀ RPC rẹ̀. Sọ́fitiwia mining ló ń ṣe hashing, àti pípin àwọn èrè láàárín ọ̀pọ̀ miner jẹ́ iṣẹ́ sọ́fitiwia Púùlù. Bí mining nìkan yóò ṣe rí Búlọ́ọ̀kù kan rí sinmi lórí ìpín rẹ nínú hash rate Nẹ́tíwọ́ọ̀kì, èyí tí apá yìí kò gbìyànjú láti díwọ̀n. Ìdí nìyẹn tí ìṣáájú ojúewé yìí kò fi dámọ̀ràn solo mining fún ọ̀pọ̀lọpọ̀ aṣàmúlò.

Àwọn ìgbésẹ̀ náà tẹ̀lé ojúewé méjì nínú Ìwé Zebra, [Mining Zcash pẹ̀lú Zebra](https://zebra.zfnd.org/user/mining.html) àti [Mining pẹ̀lú Zebra nínú Docker](https://zebra.zfnd.org/user/mining-docker.html), bí wọ́n ṣe rí ní 8 October 2026. Àwọn orúkọ kọ́kọ́rọ́ àti àwọn àìpéjọ̀pẹ̀ wọn máa ń yí padà láàárín àwọn ẹ̀yà, nítorí náà ṣàyẹ̀wò Ìwé náà kí o tó gbára lé ọ̀kan.

### Ṣètò Àdírẹ́sì Kírípítò tó ń gba èrè

Ṣẹ̀dá fáìlì ìṣètò pẹ̀lú àwọn ètò àìpéjọ̀pẹ̀, lẹ́yìn náà ṣàtúnṣe rẹ̀:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

A nílò Àdírẹ́sì Kírípítò miner kan ([Ìwé: Àdírẹ́sì miner](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra ń gba Àdírẹ́sì Gbangba P2PKH tàbí P2SH, Àdírẹ́sì Sapling, tàbí Unified Address. Fún Unified Address tó ní olùgbà ju ọ̀kan lọ, Ìwé náà sọ pé Zebra máa ń san fún olùgbà kan ṣoṣo, “ní fífẹ́ Orchard, lẹ́yìn náà Sapling, lẹ́yìn náà Gbangba”.

Àwọn kọ́kọ́rọ́ àṣàyàn méjì wà nínú abala `[mining]` kan náà:

| Kọ́kọ́rọ́ | Ohun tó ń ṣe | Ààlà |
|---|---|---|
| `extra_coinbase_data` | Ó ń ṣàfikún àmì Gbangba, gẹ́gẹ́ bí orúkọ Púùlù, sínú input coinbase gbogbo Búlọ́ọ̀kù tí o bá mine, lẹ́yìn àmì tirẹ̀ Zebra ([Ìwé](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Lókè ìyẹn, “Zebra kọ̀ láti bẹ̀rẹ̀” |
| `miner_memo` | Ó ń so Ọ̀rọ̀ Ìfiránṣẹ́ Tí a dáàbò bò mọ́ output èrè náà. Kò dà bí `extra_coinbase_data`, kì í ṣe Gbangba: ẹni tó ní viewing key fún Àdírẹ́sì Kírípítò tó ń gbà á nìkan ló lè kà á ([Ìwé](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Ó máa ń ṣiṣẹ́ nìkan nígbà tí èrè náà bá lọ sí olùgbà Tí a dáàbò bò. Pẹ̀lú Àdírẹ́sì Kírípítò Gbangba, “kò ní ipa láìsọ̀rọ̀” |

### Ṣí ibùdó RPC

Sọ́fitiwia mining ń bá Zebra sọ̀rọ̀ lórí JSON-RPC, èyí tí kò ṣiṣẹ́ títí o fi fún un ní Àdírẹ́sì Kírípítò kan láti fetí sí ([Ìwé: abala RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ni ibùdó RPC ìfẹ̀sílẹ̀ lórí Mainnet. `127.0.0.1` ń jẹ́ kí ibùdó náà wà fún ẹ̀rọ kan náà nìkan.

Láti Zebra 2.0.0, cookie kan ń dáàbò bo ibùdó RPC, ọ̀nà tó jọ èyí tí zcashd lò. Zebra máa ń kọ cookie náà nígbà tí endpoint RPC bá bẹ̀rẹ̀, ó sì máa ń pa á rẹ́ nígbà ìdádúró. Ní àìpéjọ̀pẹ̀, fáìlì náà wà nínú àkójọ cache Zebra, fún àpẹẹrẹ `/home/user/.cache/zebra/.cookie` lórí Linux, ó sì ní ìlà kan:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` ń gbé fáìlì náà. `rpc.enable_cookie_auth = false` ń pa àyẹ̀wò náà, àti ìfàṣẹsí kan ṣoṣo tí ibùdó RPC ní, rẹ́: ohunkóhun tó lè dé ibùdó náà lè pè é nígbà náà.

### Bẹ̀rẹ̀ Zebra kí o sì jẹ́ kó sync

```bash
zebrad
```

Zebra ń ka ìṣètò láti ibi àìpéjọ̀pẹ̀. Fi `-c /path/to/zebrad.toml` ránṣẹ́ láti lo fáìlì mìíràn. Dúró kí sync parí. Àkọsílẹ̀ náà ń fi `sync_percent=100.000%` hàn nígbà tó bá parí ([Ìwé: Ṣíṣiṣẹ zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) bo hardware àti ààyè disiki.

### Ṣàyẹ̀wò rẹ̀ pẹ̀lú getblocktemplate

`getblocktemplate` ni ìpè tí sọ́fitiwia mining ń ṣe láti gba iṣẹ́, nítorí náà ó tún jẹ́ àdánwò tó yára jù ([Ìwé: Ṣíṣàyẹ̀wò ìṣètò náà](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Fi àkóónú fáìlì cookie rẹ sí ipò `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Ìṣètò tó ń ṣiṣẹ́ máa ń dá ohun `result` kan padà pẹ̀lú àwọn pápá tí miner nílò, pẹ̀lú `previousblockhash`, `coinbasetxn`, `target` àti `height`. Tí o bá ṣètò `extra_coinbase_data`, Ìwé náà ṣàlàyé bí o ṣe lè rí àmì rẹ nínú `coinbasetxn.data`.

### Tọ́ka sọ́fitiwia mining rẹ sí i

Fún mining tàbí sọ́fitiwia Púùlù rẹ ní endpoint RPC, `127.0.0.1:8232`, àti orúkọ aṣàmúlò àti ọ̀rọ̀ aṣínà láti inú cookie náà. Ìwé náà sọ pé Zebra “ń ṣe àtìlẹ́yìn àwọn ọ̀nà RPC tí a nílò láti ṣiṣẹ́ ọ̀pọ̀lọpọ̀ sọ́fitiwia Púùlù mining” ([Ìwé: Ṣíṣiṣẹ́ Púùlù mining kan](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Àwọn àkọsílẹ̀ méjì láti inú Ìwé náà kí o tó yan sọ́fitiwia:

- **s-nomp wà fún ìdánwò nìkan.** Ìwé náà pe ìṣètò s-nomp rẹ̀ ní “àdánwò”, ó sì sọ pé s-nomp “kò bára mu pẹ̀lú NU5, nítorí náà àwọn iṣẹ́ mining kan ti di pípa”. Ìtọ́sọ́nà [Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) rẹ̀ ṣàfikún pé s-nomp “kò tíì ní ìmúdójúìwọ̀n ní ìfowóṣowọ́pọ̀ fún NU5 tàbí àwọn Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì tó tẹ̀ lé e”, ó sì ń tọ́ka àwọn miner ìṣelọ́jà sí sọ́fitiwia Púùlù tó ń ṣe àtìlẹ́yìn àwọn ìmúdójúìwọ̀n òde òní.
- **Zebra ní stack tó ti ṣetán.** Ibi ìkójọpọ̀ Zebra ní ìṣètò Compose Docker nínú [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) tó ń bẹ̀rẹ̀ Zebra pẹ̀lú Púùlù mining kan àti, tí o bá béèrè fún un, CPU miner kan. Púùlù inú rẹ̀ ni s-nomp, ó sì bẹ̀rẹ̀ lórí Testnet àfi tí o bá yí i padà, nítorí náà ka a sí ọ̀nà láti kọ́ àwọn apá tó ń rìn.

### Ọ̀nà Docker

Ọ̀nà tó kúrú jù nínú Ìwé náà ni àwòrán `zfnd/zebra` Docker, pẹ̀lú Àdírẹ́sì Kírípítò àti ibùdó RPC tí a ń fi ránṣẹ́ gẹ́gẹ́ bí àwọn environment variables ([Ìwé: Mining pẹ̀lú Zebra nínú Docker](https://zebra.zfnd.org/user/mining-docker.html)). Àṣẹ tó wà ní ìsàlẹ̀ ni ti Ìwé náà pẹ̀lú ìyípadà kan: ó ń tẹ̀jáde ibùdó RPC lórí loopback address olùgbàlejò nìkan, kí àwọn ẹ̀rọ mìíràn má bàa lè dé ibẹ̀.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Èyí ń bẹ̀rẹ̀ nódù Mainnet kan, ń tẹ̀jáde ibùdó P2P (8233) lórí olùgbàlejò Docker, ó sì jẹ́ kí ibùdó RPC (8232) wà fún olùgbàlejò fúnra rẹ̀ nìkan. Tẹ cookie náà jáde pẹ̀lú:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Pa `0.0.0.0` mọ́ nínú `ZEBRA_RPC__LISTEN_ADDR`.** Ìyẹn ni Àdírẹ́sì Kírípítò tí Zebra ń fetí sí nínú container. Docker máa ń darí ibùdó tí a tẹ̀jáde sí network interface container fúnra rẹ̀, nítorí náà Zebra tó ń fetí sí `127.0.0.1` nínú container kò ní gba ìsopọ̀ náà, kódà láti ọ̀dọ̀ olùgbàlejò. `127.0.0.1:` tó wà níwájú `-p` ni ohun tó ń jẹ́ kí ibùdó náà má wà lórí Nẹ́tíwọ́ọ̀kì.
- **Àṣẹ Ìwé náà** ń tẹ̀jáde ibùdó RPC pẹ̀lú `-p 8232:8232`, èyí tó ń ṣí i lórí gbogbo network interface olùgbàlejò.
- **Láti ṣe ìdánilẹ́kọ̀ọ́ lórí Testnet**, ṣàfikún `-e ZEBRA_NETWORK__NETWORK="Testnet"`, ṣètò `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, tẹ̀jáde `-p 18233:18233` àti `-p 127.0.0.1:18232:18232`, kí o sì fún un ní Àdírẹ́sì Kírípítò Testnet. Àdírẹ́sì Kírípítò Mainnet máa ń dá Zebra dúró láti bẹ̀rẹ̀ lórí Testnet, àti bẹ́ẹ̀ náà ní ọ̀nà kejì.

Sísan owó fún àwọn miner àti mímú Àpò Owó ṣiṣẹ́ kò sí nínú apá yìí. Fún apá Àpò Owó, wo [Zallet](/zcash-tech/zallet).

## Àwọn Ìmọ̀ràn àti Ìṣe Tó Dáa Jù

- **Èrè:** Lo àwọn calculator (WhatToMine, [minezec.org calculator](https://minezec.org/calculator/)). Àwọn nọ́ńbà máa ń yí padà pẹ̀lú iye ZEC, hashrate Nẹ́tíwọ́ọ̀kì, àti iye owó iná mànàmáná. Z15 Pro kan ni ẹ̀rọ ìtọ́kasí lọ́wọ́lọ́wọ́ fún àwọn ìṣirò.
- **Àṣírí:** Fẹ́ràn àwọn Àdírẹ́sì Kírípítò unified (`u1…`) àti àwọn Púùlù aláìní-akháǹtì. Dáàbò bo àwọn ìsanwó Gbangba ní kíákíá. Yẹra fún lílò Àdírẹ́sì Kírípítò kan náà lẹ́ẹ̀kan sí i.
- **Ààbò:** Lo àwọn ọ̀rọ̀ aṣínà tó lágbára; mú 2FA ṣiṣẹ́ lórí àwọn Púùlù/Àpò Owó. Má ṣe pín àwọn kọ́kọ́rọ́ ikọ̀kọ̀ rí. Yí àwọn ìwé-ẹ̀rí ASIC àìpéjọ̀pẹ̀ padà.
- **Mímú ìṣòro yanjú:** Tí kò bá sí shares, ṣàyẹ̀wò firewall, antivirus, tàbí ìṣètò tí kò tọ́. Dara pọ̀ mọ́ àwọn fórum gẹ́gẹ́ bí [forum.zcashcommunity.com](https://forum.zcashcommunity.com) tàbí Reddit r/zec.
- **Ìtọ́jú:** Fi hashrate dashboard ASIC wé hashrate tí Púùlù ròyìn. Ṣèwádìí àwọn shares tí a kọ̀ tàbí tí ó ti gbó. Máa pa ìsopọ̀ tó dúró ṣinṣin mọ́.
- **Àyíká:** Mining ń jẹ agbára; lo àwọn orísun tí a tún lè ṣe bí ó bá ṣeé ṣe. Lílo ooru padà lè dín díẹ̀ nínú iye owó kù ní àwọn ojú ọjọ́ tó tutù.
- **Àwọn ìmúdójúìwọ̀n:** Zcash ń bá a lọ láti dàgbà. Ṣàyẹ̀wò àwọn orísun ìjọba fún àwọn ìyípadà Nẹ́tíwọ́ọ̀kì.

## Àwọn ojúewé tó ní í ṣe pẹ̀lú rẹ̀

- [Zcash Àwọn Púùlù Mining](/using-zcash/zcash-mining-pools) — àtòjọ àti ìfiwéra Púùlù
- [Zcash Ìlànà Owó](/start-here/zcash-monetary-policy) — àwọn èrè Búlọ́ọ̀kù àti ìmújáde
- [Àwọn Àpò Owó](/using-zcash/wallets) — yan Àpò Owó fún àwọn ìsanwó
- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) — ṣiṣẹ́ nódù tirẹ
- [minezec.org](https://minezec.org/) — ìtọ́sọ́nà mining tó dojú kọ Àṣírí (ilé, tí a gbàlejò, iyálégbé, àwọn Púùlù aláìní-akháǹtì)
