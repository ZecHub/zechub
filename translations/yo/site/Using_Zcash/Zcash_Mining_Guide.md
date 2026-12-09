<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Ìtọ́sọ́nà Mining: Darapọ̀ mọ́ Púùlù Mining pẹ̀lú Ohun Èlò Ara Ẹni

Darí ASIC Equihash rẹ (tàbí GPU fún eré ìfẹ́) sí Púùlù kan, pín iṣẹ́ náà pẹ̀lú àwọn miner mìíràn, kí o sì máa rí owó-ìsanwó ZEC déédéé dípò dídúró fún ọ̀pọ̀ ọdún kí Búlọ́ọ̀kù kan tó ṣẹlẹ̀ nígbà tí o bá ń ṣe mining nìkan.

> **Àwọn ohun míì láti kà**  
> Fún ìtọ́sọ́nà àfikún tó dá lórí Àṣírí nípa mining nílé (títí kan iná 240 V àti lílo ooru lẹ́ẹ̀kansi), àwọn Púùlù tí kò nílò àkọọ́lẹ̀ / KYC, owó-ìsanwó Tí a dáàbò bò, mining tí a gbàlejò, àti yíyá hashrate, wo [minezec.org](https://minezec.org/). Èyí jẹ́ ohun èlò àwùjọ olómìnira.

## Ní Kúkúrú

* Zcash ń lo [Equihash](/zcash-tech/equihash) proof of work. ASIC ló ń ṣàkóso Nẹ́tíwọ́ọ̀kì, nítorí náà, GPU sábà máa ń wúlò fún àwọn olólùfẹ́ eré ìfẹ́ àti ìdánwò.
* Mining nìkan kì í sábà rí Búlọ́ọ̀kù fún àwọn ètò kéékèèké. Púùlù kan máa ń so hashrate pọ̀, ó sì máa ń san ìpín kan fún ọ nínú Búlọ́ọ̀kù kọ̀ọ̀kan tí ó bá rí.
* O nílò nǹkan mẹ́ta: Àdírẹ́sì Àpò Owó Zcash kan fún owó-ìsanwó, ohun èlò mining, àti software mining (tàbí Pẹpẹ Àfihàn tí a ṣe sínú ASIC).
* Fẹ́ àwọn Àdírẹ́sì ìṣọ̀kan (`u1…`) fún owó-ìsanwó Tí a dáàbò bò níbi tí Púùlù ti ń ṣe àtìlẹ́yìn fún wọn. Dáàbò bo owó-ìsanwó Gbangba lẹ́sẹ̀kẹsẹ̀.
* Àwọn Púùlù yàtọ̀ nípa Owó Nẹ́tíwọ́ọ̀kì (ìgbà púpọ̀ 0–3%), ọ̀nà ìsanwó (PPLNS, PPS+, TIDES, àti bẹ́ẹ̀ bẹ́ẹ̀ lọ), iye tó kéré jù tí a lè san, àtìlẹ́yìn fún owó-ìsanwó Tí a dáàbò bò, àti ibi tí server wà.
* Ṣàyẹ̀wò èrè tó ṣeé ṣe kọ́kọ́: iye owó iná mànàmáná, iye owó ohun èlò, àti iye owó ZEC ló máa pinnu bóyá mining yóò mú èrè wá rárá.
* Ọ̀nà tó ti gòkè síi: ṣiṣẹ́ nódù Zebra tìrẹ, kí o sì ṣe mining sí RPC `getblocktemplate` rẹ.

## Àlàyé Pàtàkì

Mining ni ọ̀nà tí a gbà ń ṣe àwọn Búlọ́ọ̀kù Zcash tuntun. Àwọn miner ń díje láti yanjú àlọ́ Equihash kan; ẹni àkọ́kọ́ tó bá rí ojútùú tó péye máa ń fi Búlọ́ọ̀kù tó tẹ̀lé kún un, ó sì ń gba èrè Búlọ́ọ̀kù náà. Bí hashrate tí o bá fi kún un ṣe pọ̀ tó, bẹ́ẹ̀ ni o ṣe máa ń ṣẹ́gun léraléra, ṣùgbọ́n pẹ̀lú Nẹ́tíwọ́ọ̀kì òní, ohun èlò mining ilé kan ṣoṣo kì í fẹ́rẹ̀ẹ́ ṣẹ́gun fúnra rẹ̀ rárá.

Púùlù mining ni ojútùú sí èyí. Púùlù náà máa ń fún miner kọ̀ọ̀kan ní àwọn iṣẹ́ kéékèèké tí a ń pè ní shares. Share kọ̀ọ̀kan tí a bá gbà jẹ́ ẹ̀rí pé o ti fi hashrate kún un. Nígbà tí ẹnikẹ́ni nínú Púùlù náà bá rí Búlọ́ọ̀kù kan, a máa pín èrè náà gẹ́gẹ́ bí iye shares, a sì máa sanwó fún ọ láìsí ìsapá kankan nígbà tí ìwọ̀ntúnwọ̀nsì rẹ bá ju iye tó kéré jù tí Púùlù náà béèrè lọ.

Ètò náà ní apá márùn-ún, èyí tí a ṣàlàyé ní ìgbésẹ̀ kọ̀ọ̀kan ní ìsàlẹ̀:

1. Àdírẹ́sì Àpò Owó kan láti gba owó-ìsanwó.
2. Ohun èlò: ní pàtàkì ASIC Equihash (GPU jẹ́ fún eré ìfẹ́/ìdánwò nìkan).
3. Púùlù kan (àwọn àṣàyàn tó nílò àkọọ́lẹ̀ tàbí tí kò nílò rẹ̀ wà).
4. Software mining tí a darí sí server stratum Púùlù náà, pẹ̀lú `YOUR_ADDRESS.WORKER_NAME` gẹ́gẹ́ bí orúkọ aṣàmúlò.
5. Ìtọ́jú: àwọn shares tí a gbà, hashrate, ìwọ̀n otútù, àti ìwọ̀ntúnwọ̀nsì tí a kò tíì san.

## Ìṣáájú

Zcash (ZEC) jẹ́ cryptocurrency tó dá lórí Àṣírí, tó ń lo algorithm proof-of-work Equihash fún mining. Mining Zcash túmọ̀ sí lílo agbára ìṣirò láti yanjú àwọn ìṣòro ìṣirò tó díjú, láti fìdí Ìṣípò Owó múlẹ̀, àti láti dáàbò bo Nẹ́tíwọ́ọ̀kì ní pàṣípààrọ̀ fún àwọn èrè ZEC. Nítorí ìṣòro Nẹ́tíwọ́ọ̀kì tó ga, a kò dábàá mining nìkan fún ọ̀pọ̀ àwọn olùlò. Dídarapọ̀ mọ́ Púùlù mining ni ọ̀nà tó dára jù láti rí èrè déédéé nípa pípapọ̀ agbára hashrate rẹ mọ́ ti àwọn ẹlòmíràn.

Ìtọ́sọ́nà yìí dá lórí mining Zcash pẹ̀lú ohun èlò ara ẹni. ASIC ṣiṣẹ́ dáadáa ju GPU lọ. Ṣàyẹ̀wò èrè tó ṣeé ṣe pẹ̀lú irinṣẹ́ bíi [WhatToMine](https://whattomine.com/) tàbí ẹ̀rọ ìṣirò [minezec.org](https://minezec.org/calculator/), nítorí iye owó iná mànàmáná, iye owó ohun èlò, àti iye owó ZEC ló máa ń yí èsì padà. Mining lè má mú èrè wá fún gbogbo ènìyàn; ṣe ìwádìí nípa àwọn òfin agbègbè rẹ àti iye owó agbára.

### Àkókò Búlọ́ọ̀kù àti Èrè

NU7 mú ZIP ṣiṣẹ́, èyí tó dín àkókò ìfojúsùn Búlọ́ọ̀kù kù láti ìṣẹ́jú-àáyá 75 sí ìṣẹ́jú-àáyá 25 (Búlọ́ọ̀kù 3,456 lójúmọ́), tó sì ṣètò ẹ̀bùn Búlọ́ọ̀kù sí 0.52083333 ZEC. Nínú ẹ̀bùn kọ̀ọ̀kan, 80% lọ fún miner (~0.4167 ZEC), 12% lọ sí owó ìpamọ́ tí àwọn olùní owó lè ṣàkóso, àti 8% lọ sí Zcash Community Grants. Iye owó tuntun tí a ń ṣe lójúmọ́ ṣì fẹ́rẹ̀ẹ́ dọ́gba pẹ̀lú ti tẹ́lẹ̀ NU7 nítorí pé Búlọ́ọ̀kù máa ń dé ní ìgbà mẹ́ta síi. Àkókò halving jẹ́ Búlọ́ọ̀kù 5,040,000. Wo [Zcash Ìlànà Owó](/zcash-tech/zcash-monetary-policy) fún gbogbo ètò náà.

Fún miner, èyí túmọ̀ sí pé àwọn Búlọ́ọ̀kù àti shares Púùlù máa ń dé ní ìgbà púpọ̀ síi, ṣùgbọ́n èrè kọ̀ọ̀kan kéré síi. Ìpín èrè ojoojúmọ́ tí o lè retí ṣì sinmi lórí hashrate rẹ ní ìfiwéra pẹ̀lú gbogbo Nẹ́tíwọ́ọ̀kì.

## Àwọn Ohun Tí A Béèrè

### Ohun Èlò

**Mining ASIC (a dábàá rẹ̀):**

- ASIC tó bá Equihash mu, bíi Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) tàbí àwọn ẹ̀rọ Z15-series tó ti ṣáájú.
- Àwọn ASIC Equihash tó tóbi ní ìwọ̀n kíkún lọ́wọ́lọ́wọ́ sábà máa ń nílò àyíká iná 200–240 V ọ̀tọ̀ (bíi ti ẹnu-ọ̀nà iná dryer). Mú ètò fún ẹrù iná tó ń bá a lọ àti fífi iná sí ibi náà lọ́nà tó bójú mu.
- Àwọn ẹ̀rọ wọ̀nyí ń pariwo (~75 dB), wọ́n sì ń mú ooru púpọ̀ jáde. Wọ́n yẹ fún àwọn ibi pàtó bíi gareji, yàrá iṣẹ́ ọwọ́, tàbí òde. A lè tún lo ooru náà láti gbóná ilé ní àwọn oṣù tútù.
- Ra lọ́dọ̀ àwọn orísun tí a lè gbẹ́kẹ̀ lé. Àwọn ẹ̀rọ ilé kéékèèké/tí kò lo agbára púpọ̀ tó ń jáde ń bẹ nínú ìdàgbàsókè; ṣàyẹ̀wò àwọn àlàyé pàtó wọn kí o tó rà á.

**Mining GPU (fún eré ìfẹ́ / ìdánwò nìkan):**

- GPU NVIDIA tàbí AMD tó ní VRAM 4 GB ó kéré tán (fún àpẹẹrẹ, RTX 3060 tàbí irú rẹ̀).
- Kò ṣiṣẹ́ dáadáa tó ASIC rárá. Àwọn ètò GPU púpọ̀ lè dé hashrate díẹ̀, ṣùgbọ́n wọn kò lè díje ní ti èrè.
- Ó nílò motherboard tó yẹ, PSU tó ní agbára tó, àti ètò ìtutù tó dára.

**Gbogbogbò:** Íńtánẹ́ẹ̀tì tó dúró ṣinṣin àti kọ̀ǹpútà fún ìṣètò/ìtọ́jú. ASIC ló ń ṣàkóso Nẹ́tíwọ́ọ̀kì.

### Software

- **Ẹ̀rọ Ìṣiṣẹ́:** Windows 10/11 tàbí Linux (a dábàá Ubuntu fún ìdúróṣinṣin).
- **Software Mining:**
  - Fún ASIC: Lo firmware/Pẹpẹ Àfihàn tí olupèsè ti ṣe sínú rẹ̀ (fún àpẹẹrẹ, ojú-òpó wẹ́ẹ̀bù Bitmain).
  - Fún GPU: lolMiner (ó ń ṣe àtìlẹ́yìn fún AMD/NVIDIA), GMiner, tàbí miniZ (tó dá lórí NVIDIA). Gba wọ́n láti àwọn ibi ìpamọ́ GitHub òṣìṣẹ́ (fún àpẹẹrẹ, github.com/Lolliedieb/lolMiner-releases).
- **Àpò Owó:** Àpò Owó Zcash láti gba owó-ìsanwó. Àwọn tí a dábàá:
  - Tí a dáàbò bò / ìṣọ̀kan: ZODL Wallet, Zingo (Fóònù Alágbèéká/Kọ̀ǹpútà Ojú-iṣẹ́), Zkool (fóònù alágbèéká/kọ̀ǹpútà ojú-iṣẹ́).
  - Fẹ́ Àdírẹ́sì ìṣọ̀kan (`u1…`) fún owó-ìsanwó Tí a dáàbò bò níbi tí Púùlù ti ń ṣe àtìlẹ́yìn fún un.
  - Àwọn Àdírẹ́sì Gbangba (`t1…`) rọrùn síi láti lò, ṣùgbọ́n wọ́n ní Àṣírí díẹ̀ síi — dáàbò bo owó náà kíákíá.
  - Gba wọ́n láti [wallets](/using-zcash/wallets). Ṣe àfikún ààbò fún Ọ̀rọ̀ Ìmúpadàbọ̀ rẹ.

### Àwọn Mìíràn

- **Iná mànàmáná:** Ṣírò iye owó náà dáadáa. Z15 Pro máa ń lo ~2.8 kW láìdáwọ́dúró.
- **Antivirus:** Pa á nígbà ìṣètò nítorí ó lè fi àmì sí àwọn miner bí ewu.
- **Àwọn àlàyé Àṣírí:** Owó tuntun tí a ṣẹ̀ṣẹ̀ ṣe nípasẹ̀ mining kò ní ìtàn rírà lórí-chain. Àwọn àmì tó wà ní òde chain (àkọsílẹ̀ ríra ohun èlò, owó iná mànàmáná, Àdírẹ́sì IP sí Púùlù) ṣì lè wà. Fẹ́ àwọn Púùlù tí kò nílò àkọọ́lẹ̀ àti owó-ìsanwó Tí a dáàbò bò níbi tó bá ṣeé ṣe.

## Ìtọ́sọ́nà Ìgbésẹ̀-ní-ìgbésẹ̀ fún Dídarapọ̀ mọ́ Púùlù Mining

### Ìgbésẹ̀ 1: Ṣètò Àpò Owó Zcash Rẹ

1. Gba Àpò Owó kan láti ojú-òpó wẹ́ẹ̀bù Zcash òṣìṣẹ́ [wallets](/using-zcash/wallets), kí o sì fi í sórí ẹ̀rọ rẹ.
2. Ṣẹ̀dá Àpò Owó tuntun, kí o sì fi Ọ̀rọ̀ Ìmúpadàbọ̀ rẹ pamọ́ ní ààbò.
3. Ṣẹ̀dá Àdírẹ́sì ìgbàwọlé kan. Fẹ́ Àdírẹ́sì ìṣọ̀kan (`u1…`) fún owó-ìsanwó Tí a dáàbò bò bí Púùlù bá ṣe àtìlẹ́yìn fún un. Kọ ọ sílẹ̀.
4. Tí o bá ń lo Àdírẹ́sì Gbangba (`t1…`), lò ó fún mining nìkan, kí o sì dáàbò bo owó náà kíákíá.

### Ìgbésẹ̀ 2: Mú Ohun Èlò Rẹ Ṣetán

**Fún ASIC:**

1. So ASIC pọ̀ mọ́ àyíká iná 200–240 V tó yẹ àti Ethernet.
2. Wá Àdírẹ́sì IP rẹ nípa lílo ẹ̀rọ àwárí Nẹ́tíwọ́ọ̀kì tàbí irinṣẹ́ olupèsè náà.
3. Wọ Pẹpẹ Àfihàn wẹ́ẹ̀bù náà (ìsọfúnni ìwọlé àkọ́kọ́ sábà máa ń jẹ́ root/root — yí wọn padà).

**Fún GPU (fún eré ìfẹ́ nìkan):**

1. Fi GPU sínú PC rẹ, kí o sì ṣe àtúnṣe àwọn driver (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Tí o bá ní ìrírí, ṣe overclock (lo MSI Afterburner fún ìdúróṣinṣin; gbìyànjú +100-200 core clock, -500 memory fún lílo agbára tó munadoko).

> **Ìkìlọ̀:** Rí i dájú pé afẹ́fẹ́ ń wọlé dáadáa. Mining máa ń mú ooru púpọ̀ jáde. Bẹ̀rẹ̀ díẹ̀díẹ̀ láti dán an wò.

### Ìgbésẹ̀ 3: Yan Púùlù Mining, Kí O sì Darapọ̀ Mọ́ Ọ

Àwọn Púùlù mining máa ń pín iṣẹ́, wọ́n sì máa ń pín èrè gẹ́gẹ́ bí hashrate tí o fi kún un. Yan gẹ́gẹ́ bí Owó Nẹ́tíwọ́ọ̀kì (ìgbà púpọ̀ 0–3%), ọ̀nà ìsanwó, iye tó kéré jù tí a lè san, àtìlẹ́yìn fún Tí a dáàbò bò/ìṣọ̀kan, ibi tí server wà (ìdádúró kékeré), ìgbẹ́kẹ̀lé, àti bóyá a nílò àkọọ́lẹ̀ tàbí KYC.

**Àwọn Púùlù tí àwùjọ ń lò.** Owó iṣẹ́, iye tó kéré jù tí a lè san, àti àwọn òfin máa ń yí padà — jẹ́rìí sí wọn lórí ojú-òpó Púùlù kọ̀ọ̀kan:

- **2Miners** (zec.2miners.com): owó iṣẹ́ ~1%, PPLNS (àṣàyàn solo wà), kò nílò ìforúkọsílẹ̀.
- **F2Pool** (zec.f2pool.com): irú PPS+, ó ń ṣe àtìlẹ́yìn fún ọ̀pọ̀ owó.
- **ViaBTC** (zec.viabtc.com): àṣàyàn PPS+/PPLNS, àwọn server kárí ayé.
- **AntPool** (zec.antpool.com): ó ní ìsopọ̀ pẹ̀lú Bitmain, ó bá ASIC mu.
- **Foundry Zcash Púùlù** (foundrydigital.com/foundry-zcash-pool/): Púùlù mining Zcash ọjọ́gbọ́n láti ọwọ́ Foundry Digital. Ó ń lo owó-ìsanwó PPLNS, ó ń pèsè ọ̀nà títọpinpin èrè Gbangba àti àtìlẹ́yìn tó bá àwọn ilé-iṣẹ́ mu. Ó dára jù fún àwọn ilé-iṣẹ́ àti àwọn miner ASIC ńlá; ó nílò ìjẹ́rìí àkọọ́lẹ̀.
- **Luxor**: Púùlù tó ti pẹ́ tí ó ní àṣàyàn FPPS.
- **Sovright** (mining.sovright.com): Púùlù Zcash kan tí a kọ́ lórí Stratum V2, tí ń ṣiṣẹ́ gẹ́gẹ́ bí testnet gbogbogbò. Kò tíì sí owó-ìsanwó ZEC gidi, nítorí náà, kà á sí ọ̀nà láti dán ètò rẹ wò dípò orísun owó-ìgbọ̀wọ́. Wo apá pàtó tó wà ní ìsàlẹ̀ fún àlàyé síi.
- Àwọn mìíràn: Kryptex Pool, Sluicey, àti àwọn àṣàyàn kéékèèké tí kò nílò àkọọ́lẹ̀.

Fún àkójọ àwọn Púùlù tó dá lórí Àṣírí, tó kọ́kọ́ to àwọn Púùlù tí kò nílò àkọọ́lẹ̀ / KYC sí iwájú (títí kan àwọn àṣàyàn tó ní coinbase Tí a dáàbò bò tàbí owó-ìsanwó `u1`), wo [minezec.org/pools](https://minezec.org/pools/). Fẹ́ àwọn Púùlù kéékèèké níbi tó bá ṣeé ṣe láti ṣe àtìlẹ́yìn fún Aláìní Olùṣàkóso Àárín. Máa ṣàyẹ̀wò àwọn endpoint stratum, Owó Nẹ́tíwọ́ọ̀kì, àti àwọn òfin ìsanwó tó wà lọ́wọ́lọ́wọ́ lórí ojú-òpó Púùlù fúnra rẹ̀.

1. Ṣabẹwo sí ojú-òpó wẹ́ẹ̀bù Púùlù náà (tàbí kọ àdírẹ́sì stratum sílẹ̀ fún àwọn Púùlù tí kò nílò àkọọ́lẹ̀).
2. Ṣẹ̀dá àkọọ́lẹ̀ tí ó bá pọndandan, tàbí lo Àdírẹ́sì Àpò Owó rẹ lásán.
3. Fi Àdírẹ́sì Àpò Owó Zcash rẹ kún un fún owó-ìsanwó.
4. Kọ server stratum àti port Púùlù náà fún agbègbè rẹ sílẹ̀.

### Ìgbésẹ̀ 4: Fi Software Mining Sórí Ẹ̀rọ, Kí O sì Ṣètò Ó

**Fún ASIC (àpẹẹrẹ: Bitmain Antminer):**

1. Wọ Pẹpẹ Àfihàn wẹ́ẹ̀bù náà.
2. Lọ sí Miner Configuration.
3. Fi àlàyé Púùlù kún un:
   - URL: `stratum+tcp://zec.2miners.com:1010` (tàbí endpoint tí Púùlù náà dábàá)
   - Orúkọ aṣàmúlò: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Ọ̀rọ̀ aṣínà: `x` (tàbí gẹ́gẹ́ bí Púùlù náà ti sọ)
4. Fi pamọ́, kí o sì tún miner náà bẹ̀rẹ̀.

**Fún GPU (àpẹẹrẹ: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Rọ́pò `YOUR_WALLET_ADDRESS` pẹ̀lú Àdírẹ́sì ZEC rẹ, kí o sì ṣètò orúkọ worker. Lo àwọn server agbègbè nígbà tí wọ́n bá wà (fún àpẹẹrẹ, `eu.zec.2miners.com:1010`).

**Fún software mìíràn (fún àpẹẹrẹ, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Dán an wò:** Ṣe é fún ìṣẹ́jú 10–15; ṣàyẹ̀wò console fún àwọn shares tí a gbà àti hashrate.

### Ìgbésẹ̀ 5: Bẹ̀rẹ̀ Mining, Kí O sì Ṣe Àbójútó

1. Ṣí miner náà: yóò so mọ́ Púùlù náà, yóò sì bẹ̀rẹ̀ sí í fi shares ránṣẹ́.
2. Ṣe àbójútó nípasẹ̀:
   - Pẹpẹ Àfihàn Púùlù (wá nípasẹ̀ Àdírẹ́sì Àpò Owó fún àwọn Púùlù tí kò nílò àkọọ́lẹ̀): hashrate, ìwọ̀ntúnwọ̀nsì tí a kò tíì san, àti ìṣirò.
   - Console software tàbí Pẹpẹ Àfihàn ASIC: àwọn àṣìṣe, ìwọ̀n otútù (má ṣe jẹ́ kí ó kọjá ààlà tí olupèsè sọ).
   - Àwọn irinṣẹ́: Lo HiveOS tàbí Ẹ̀rọ Ìṣiṣẹ́ SimpleMining fún ìṣàkóso ohun èlò mining latọ̀nà.
3. Owó-ìsanwó: Ọ̀pọ̀ Púùlù máa ń san owó fúnra wọn nígbà tí o bá dé iye tó kéré jù (fún àpẹẹrẹ, 0.05 ZEC). Ṣàyẹ̀wò àwọn òfin Púùlù náà.

### Ṣíṣe Àbójútó Púùlù Foundry Zcash

Fún àwọn olùlò Púùlù Foundry Zcash:

- Ṣe àbójútó bí miner ṣe ń ṣiṣẹ́ nípasẹ̀ Pẹpẹ Àfihàn Púùlù Foundry.
- Ṣàyẹ̀wò:
  - Àwọn worker tó ń ṣiṣẹ́
  - Hashrate tí a ròyìn
  - Àwọn shares tí a gbà
  - Àwọn èrè tí a fojú díwọ̀n
  - Ipò owó-ìsanwó

Nítorí pé Foundry ń lo àwòṣe èrè PPLNS, èrè mining sinmi lórí àwọn shares tí a fi kún un ní gbogbo àkókò ìṣirò èrè Púùlù náà, kì í ṣe hashrate lẹ́sẹ̀kẹsẹ̀ nìkan.

Àwọn ìṣe àbójútó tí a dábàá:

- Ṣe ìfiwéra hashrate Pẹpẹ Àfihàn ASIC pẹ̀lú hashrate tí Foundry ròyìn.
- Ṣèwádìí àwọn shares tí a kọ̀, shares tó ti pẹ́, tàbí àìdúróṣinṣin ìsopọ̀.
- Jẹ́ kí ìsopọ̀ Nẹ́tíwọ́ọ̀kì dúró ṣinṣin nítorí pé àkókò tí ìsopọ̀ kò bá sí máa ń dín iye shares tí a fi ránṣẹ́ àti èrè tó ṣeé rí kù.

## Àwọn Ọ̀nà Mìíràn Láti Gba Hashrate

- **Mining tí a gbàlejò:** Ẹ̀rọ náà jẹ́ tìrẹ; ilé-iṣẹ́ kan ló ń bójú tó iná mànàmáná, ìtutù, àti àtúnṣe lọ́pọ̀ ìgbà. Ìwọ ṣì máa ń yan Púùlù àti Àdírẹ́sì owó-ìsanwó. Wo [minezec.org hosted mining](https://minezec.org/hosting/).
- **Yíyá hashrate:** Yá hashrate Equihash lórí ọjà ìṣòwò kan, kí o sì darí rẹ̀ sí Púùlù kan. Kò sí ohun èlò tí o nílò láti tọ́jú, ṣùgbọ́n iye owó lè ju èrè lọ, iye owó ọjà náà sì máa ń yí padà. Wo [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Púùlù Testnet àti Nẹ́tíwọ́ọ̀kì Relay

Sovright (sovright.com) ń ṣiṣẹ́ Púùlù mining Stratum V2 àti Nẹ́tíwọ́ọ̀kì relay Búlọ́ọ̀kù ọ̀tọ̀ kan. Wọ́n ń ṣe iṣẹ́ ọ̀tọ̀ọ̀tọ̀, nítorí náà, a ṣàlàyé wọn lọ́tọ̀ síra ní ìsàlẹ̀.

### Púùlù Mining (mining.sovright.com)

Púùlù Sovright ń ṣiṣẹ́ lórí testnet Zcash gbogbogbò (NU6, Stratum V2), kì í ṣe mainnet. Testnet náà kì í san ZEC gidi. Lò ó láti dán ìṣètò miner rẹ wò, kì í ṣe láti jèrè owó.

- Kò nílò àkọọ́lẹ̀ láti bẹ̀rẹ̀. Darí miner CPU tàbí ASIC Equihash sí Púùlù náà, àwọn shares rẹ yóò sì hàn lórí Pẹpẹ Àfihàn alààyè.
- Sovright tún ń ṣe àtẹ̀jáde proxy Stratum V2 orísun-ṣíṣí fún àwọn miner tó fẹ́ yan àwọn àwòṣe Búlọ́ọ̀kù tiwọn dípò kíkàn gba àwọn iṣẹ́ Púùlù náà:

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

- Ojú-òpó ìṣípayá Sovright sọ pé ó ní ìlànà “fi gbogbo rẹ̀ kún un” fún Ìṣípò Owó Tí a dáàbò bò, èyí tó yàtọ̀ sí ti àwọn Púùlù kan tó máa ń ṣe àlẹ̀mọ́ wọn. A máa ń fi ìjẹ́rìí oníwọ̀n sí Búlọ́ọ̀kù kọ̀ọ̀kan kí a lè ṣàyẹ̀wò ìlànà náà lọ́tọ̀.
- Ṣẹ̀dá àkọọ́lẹ̀ ní mining.sovright.com (Google tàbí wọlé pẹ̀lú ímeèlì) láti tọpinpin àwọn worker tìrẹ dípò dátà àpẹẹrẹ tó wà lórí Pẹpẹ Àfihàn.

### Nẹ́tíwọ́ọ̀kì Relay (relay.sovright.com)

Sovright tún ń ṣiṣẹ́ Nẹ́tíwọ́ọ̀kì relay Búlọ́ọ̀kù gbogbogbò lórí mainnet Zcash lọ́tọ̀. Nígbà tí Púùlù kan bá rí Búlọ́ọ̀kù, bí Búlọ́ọ̀kù náà ṣe tètè dé ọ̀dọ̀ gbogbo Nẹ́tíwọ́ọ̀kì ló máa ń pinnu bí ó ṣe sábà máa ń di orphan, ìyẹn ni pé, ó pàdánù ìdíje ìtanrànkálẹ̀, èrè rẹ̀ sì sọnù. Relay náà máa ń fi Búlọ́ọ̀kù ránṣẹ́ káàkiri agbègbè mẹ́rin nípa lílo compact block relay pẹ̀lú forward error correction.

Pẹpẹ Àfihàn gbogbogbò máa ń fi ipa rẹ̀ hàn ní tààràtà: àwọn agbègbè tó so mọ́ relay máa ń rí àwọn Búlọ́ọ̀kù tuntun ní àkókò tó kéré púpọ̀ sí ìdajì àkókò tí ìfọ̀rọ̀wérọ̀ peer-to-peer lásán máa ń gbà, Pẹpẹ Àfihàn náà sì máa ń tọpinpin ìwọ̀n orphan Nẹ́tíwọ́ọ̀kì ní tààràtà.

Èyí jẹ́ ètò ìpìlẹ̀ fún àwọn olùṣiṣẹ́ Púùlù, kì í ṣe fún àwọn miner kọ̀ọ̀kan. Ibi ìpamọ́ mining-infra orísun-ṣíṣí Sovright ṣàlàyé ẹnu-ọ̀nà relay submitblock kan fún fífi àwọn Búlọ́ọ̀kù tí a rí sínú mesh kíákíá ju P2P ìpilẹ̀ lọ. Láti sopọ̀, kàn sí Sovright tààrà (support@sovright.com) fún àwọn Àdírẹ́sì ẹlẹgbẹ́ relay àti kọ́kọ́rọ́ ìfìdíwọlé.

## Mining nípasẹ̀ nódù (node) Zebra tìrẹ

Gbogbo ohun tó wà lókè yìí ń tọ́ka miner rẹ sí Púùlù (pool) ẹlòmíràn. Ọ̀nà kejì ni láti ṣiṣẹ́ nódù fúnra rẹ, kí sọ́fítíwẹ̀ (software) mining rẹ sì máa béèrè iṣẹ́ lọ́wọ́ rẹ̀. Níwọ̀n bí zcashd ti dá iṣẹ́ dúró ní ọjọ́ 18 Oṣù Keje 2026, èyí túmọ̀ sí [Zebra](/zcash-tech/zebra-full-node), nódù tí apá yìí ń sọ̀rọ̀ nípa rẹ̀.

Ipa Zebra kéré, ó sì ṣe pàtó: Ó ń kọ́ àwọn àwòṣe Búlọ́ọ̀kù (block), ó sì ń gba àwọn Búlọ́ọ̀kù tí a ti yanjú kọjá ojú-ọ̀nà RPC rẹ̀. Sọ́fítíwẹ̀ mining ló ń ṣe hashing, sọ́fítíwẹ̀ Púùlù sì ni iṣẹ́ pípín èrè láàárín ọ̀pọ̀ miner. Bóyá mining fúnra rẹ yóò rí Búlọ́ọ̀kù rí dá lórí ìpín rẹ nínú agbára hash Nẹ́tíwọ́ọ̀kì (network), èyí tí apá yìí kò gbìyànjú láti fojú díwọ̀n. Ìdí nìyẹn tí ọ̀rọ̀ ìṣáájú ojú-ewé yìí kò fi dámọ̀ràn mining fúnra ẹni fún ọ̀pọ̀lọpọ̀ àwọn olùlò.

Àwọn ìgbésẹ̀ náà tẹ̀lé ojú-ewé méjì nínú Ìwé Zebra, [Mining Zcash pẹ̀lú Zebra](https://zebra.zfnd.org/user/mining.html) àti [Mining pẹ̀lú Zebra nínú Docker](https://zebra.zfnd.org/user/mining-docker.html), gẹ́gẹ́ bí wọ́n ti rí ní ọjọ́ 8 Oṣù Kẹ̀wá 2026. Àwọn orúkọ kọ́kọ́rọ́ àti àwọn àyànfẹ́ àkọ́kọ́ máa ń yí padà láti ìtújáde kan sí òmíràn, nítorí náà ṣàyẹ̀wò Ìwé náà kí o tó gbẹ́kẹ̀ lé ọ̀kan.

### Ṣètò àdírẹ́sì tí yóò gba èrè náà

Ṣẹ̀dá fáìlì ìṣètò kan pẹ̀lú àwọn ètò àkọ́kọ́, lẹ́yìn náà ṣàtúnṣe rẹ̀:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

A nílò àdírẹ́sì miner ([Ìwé: Àdírẹ́sì miner](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra gba àdírẹ́sì Gbangba (transparent) P2PKH tàbí P2SH, àdírẹ́sì Sapling, tàbí Àdírẹ́sì Àpapọ̀ (Unified Address). Fún Àdírẹ́sì Àpapọ̀ tó ní olùgbà tó ju ọ̀kan lọ, Ìwé náà sọ pé Zebra ń sanwó fún olùgbà kan ṣoṣo, “ó sì máa ń fi Orchard sí ipò àkọ́kọ́, lẹ́yìn náà Sapling, lẹ́yìn náà Gbangba”.

Àwọn kọ́kọ́rọ́ àṣàyàn méjì wà nínú apá `[mining]` kan náà:

| Kọ́kọ́rọ́ | Iṣẹ́ rẹ̀ | Ààlà |
|---|---|---|
| `extra_coinbase_data` | Ó fi àmì gbogbogbòò kún ìpèsè coinbase ti gbogbo Búlọ́ọ̀kù tí o bá ṣe mining, bíi orúkọ Púùlù, lẹ́yìn àmì tirẹ̀ Zebra ([Ìwé](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Tí ó bá ju bẹ́ẹ̀ lọ, “Zebra kọ̀ láti bẹ̀rẹ̀” |
| `miner_memo` | Ó so Ọ̀rọ̀ Ìfiránṣẹ́ (memo) tí a dáàbò bò mọ́ èsì èrè náà. Láìdàbí `extra_coinbase_data`, kì í ṣe ohun gbogbo ló lè rí: Ẹni tó ní viewing key fún àdírẹ́sì tó ń gbà á nìkan ló lè kà á ([Ìwé](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Ó ń ṣiṣẹ́ kìkì nígbà tí èrè náà bá lọ sí olùgbà tí a dáàbò bò. Tí àdírẹ́sì Gbangba bá wà, “kò ní ipa rárá láìsọ ohunkóhun” |

### Ṣí ibodè RPC

Sọ́fítíwẹ̀ mining ń bá Zebra sọ̀rọ̀ nípasẹ̀ JSON-RPC, èyí tí kì í ṣiṣẹ́ títí tí o fi fún un ní àdírẹ́sì láti tẹ́tí sí ([Ìwé: Apá RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ni ibodè RPC tí a sábà máa ń lò lórí Mainnet. `127.0.0.1` máa ń jẹ́ kí kọ̀ǹpútà kan náà nìkan lè dé ibodè náà.

Láti ìgbà Zebra 2.0.0 lọ, cookie kan ń dáàbò bo ibodè RPC, èyí tó jọ ọ̀nà tí zcashd lò. Zebra ń kọ cookie náà sílẹ̀ nígbà tí ojú-ọ̀nà RPC bá bẹ̀rẹ̀, ó sì ń pa á rẹ́ nígbà tí iṣẹ́ bá dáwọ́ dúró. Ní àkọ́kọ́, fáìlì náà wà nínú àkójọ cache ti Zebra, bí àpẹẹrẹ `/home/user/.cache/zebra/.cookie` lórí Linux, ó sì ní ìlà kan:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` ń gbé fáìlì náà sí ibòmíràn. `rpc.enable_cookie_auth = false` ń pa àyẹ̀wò náà, àti pẹ̀lú rẹ̀, ọ̀nà ìfìdí múlẹ̀ kan ṣoṣo tí ibodè RPC ní: Ohunkóhun tó bá lè dé ibodè náà lè pe e.

### Bẹ̀rẹ̀ Zebra kí o sì jẹ́ kí ó ṣe ìmúṣiṣẹpọ̀

```bash
zebrad
```

Zebra ń ka fáìlì ìṣètò láti ibi àkọ́kọ́ rẹ̀. Lo `-c /path/to/zebrad.toml` láti lo fáìlì mìíràn. Dúró kí ìmúṣiṣẹpọ̀ parí. Àkọsílẹ̀ iṣẹ́ náà máa ń fi `sync_percent=100.000%` hàn nígbà tó bá parí ([Ìwé: Ṣíṣiṣẹ́ zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) sọ̀rọ̀ nípa ohun èlò kọ̀ǹpútà àti àyè disk.

### Ṣàyẹ̀wò rẹ̀ pẹ̀lú getblocktemplate

`getblocktemplate` ni ìpè tí sọ́fítíwẹ̀ mining ń lò láti rí iṣẹ́ gbà, nítorí náà ó tún jẹ́ ọ̀nà tó yára jù láti ṣe ìdánwò ([Ìwé: Ṣíṣe ìdánwò ìṣètò náà](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Fi ohun tó wà nínú fáìlì cookie rẹ sí ipò `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Ìṣètò tó ń ṣiṣẹ́ máa dá ohun `result` padà pẹ̀lú àwọn pápá tí miner nílò, títí kan `previousblockhash`, `coinbasetxn`, `target` àti `height`. Tí o bá ṣètò `extra_coinbase_data`, Ìwé náà ṣàlàyé bí o ṣe lè rí àmì rẹ nínú `coinbasetxn.data`.

### Tọ́ka sọ́fítíwẹ̀ mining rẹ sí i

Fún sọ́fítíwẹ̀ mining tàbí Púùlù rẹ ní ojú-ọ̀nà RPC, `127.0.0.1:8232`, àti orúkọ olùlò àti ọ̀rọ̀ìpamọ́ láti inú cookie náà. Ìwé náà sọ pé Zebra “ń ṣe àtìlẹ́yìn fún àwọn ọ̀nà RPC tí a nílò láti ṣiṣẹ́ ọ̀pọ̀lọpọ̀ sọ́fítíwẹ̀ Púùlù mining” ([Ìwé: Ṣiṣẹ́ Púùlù mining kan](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Àwọn àkíyèsí méjì láti inú Ìwé náà kí o tó yan sọ́fítíwẹ̀:

- **s-nomp wà fún ìdánwò nìkan.** Ìwé náà pe ìṣètò s-nomp rẹ̀ ní “ìdánwò” ó sì sọ pé s-nomp “kò bá NU5 mu, nítorí náà àwọn iṣẹ́ mining kan kò ṣiṣẹ́”. Ìtọ́sọ́nà [Ìdánwò Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) rẹ̀ tún sọ pé s-nomp “kò tíì gba àtúnṣe ìjọba fún NU5 tàbí àwọn ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì tó tẹ̀ lé e”, ó sì tọ́ka sí àwọn miner tó ń ṣiṣẹ́ ní ibi iṣẹ́ sí sọ́fítíwẹ̀ Púùlù tó ń ṣe àtìlẹ́yìn fún àwọn ìmúdójúìwọ̀n tó wà lọ́wọ́lọ́wọ́.
- **Zebra ní àkójọpọ̀ ohun èlò tó ti ṣetán láti lò.** Àkójọpọ̀ Zebra ní ìṣètò Compose Docker kan nínú [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining), tó ń bẹ̀rẹ̀ Zebra pẹ̀lú Púùlù mining kan àti, tí o bá béèrè fún un, miner CPU kan. Púùlù inú rẹ̀ jẹ́ s-nomp, ó sì bẹ̀rẹ̀ lórí Testnet àyàfi tí o bá yí i padà, nítorí náà wo ó gẹ́gẹ́ bí ọ̀nà láti kọ́ bí àwọn apá tó ń ṣiṣẹ́ ṣe rí.

### Ọ̀nà Docker

Ọ̀nà tó kúrú jù lọ nínú Ìwé náà ni àwòrán `zfnd/zebra` Docker, pẹ̀lú àdírẹ́sì àti ibodè RPC tí a fi ránṣẹ́ gẹ́gẹ́ bí àwọn oníyípadà àyíká ([Ìwé: Mining pẹ̀lú Zebra nínú Docker](https://zebra.zfnd.org/user/mining-docker.html)). Àṣẹ tó wà ní ìsàlẹ̀ yìí jẹ́ ti Ìwé náà pẹ̀lú àyípadà kan: Ó ń ṣí ibodè RPC sí àdírẹ́sì loopback ti kọ̀ǹpútà agbalejo nìkan, kí àwọn kọ̀ǹpútà mìíràn má bàa lè dé ibodè náà.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Èyí ń bẹ̀rẹ̀ nódù Mainnet kan, ó ń ṣí ibodè P2P (8233) lórí kọ̀ǹpútà agbalejo Docker, ó sì ń jẹ́ kí kọ̀ǹpútà agbalejo fúnra rẹ̀ nìkan lè dé ibodè RPC (8232). Tẹ̀ àṣẹ yìí láti tẹ cookie jáde:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Pa `0.0.0.0` mọ́ inú `ZEBRA_RPC__LISTEN_ADDR`.** Ìyẹn ni àdírẹ́sì tí Zebra ń tẹ́tí sí nínú àpótí náà. Docker ń darí ibodè tí a ṣí sí ojú-ọ̀nà ìbánisọ̀rọ̀ Nẹ́tíwọ́ọ̀kì ti àpótí náà, nítorí náà Zebra tó ń tẹ́tí sí `127.0.0.1` nínú àpótí náà kò ní gba ìsopọ̀ náà, kódà láti ọ̀dọ̀ kọ̀ǹpútà agbalejo. `127.0.0.1:` tó wà níwájú `-p` ni ó ń jẹ́ kí ibodè náà má wọ inú Nẹ́tíwọ́ọ̀kì.
- **Àṣẹ Ìwé náà** ń ṣí ibodè RPC pẹ̀lú `-p 8232:8232`, èyí tó ṣí i lórí gbogbo ojú-ọ̀nà ìbánisọ̀rọ̀ Nẹ́tíwọ́ọ̀kì kọ̀ǹpútà agbalejo.
- **Láti ṣe ìdánrawò lórí Testnet**, fi `-e ZEBRA_NETWORK__NETWORK="Testnet"` kún un, ṣètò `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, ṣí `-p 18233:18233` àti `-p 127.0.0.1:18232:18232`, kí o sì fún un ní àdírẹ́sì Testnet kan. Àdírẹ́sì Mainnet kan máa dí Zebra lọ́wọ́ láti bẹ̀rẹ̀ lórí Testnet, bẹ́ẹ̀ náà ló rí ní ọ̀nà kejì.

Sísanwó fún àwọn miner àti mímú Àpò Owó (wallet) ni a fi sílẹ̀ lẹ́yìn apá yìí. Fún apá Àpò Owó, wo [Zallet](/zcash-tech/zallet).

## Àwọn Ìmọ̀ràn àti Àṣà Tó Dáa Jù

- **Èrè:** Lo àwọn ẹ̀rọ ìṣirò (WhatToMine, ẹ̀rọ ìṣirò [minezec.org](https://minezec.org/calculator/)). Àwọn nọ́mbà máa ń yí padà pẹ̀lú iye owó ZEC, agbára hash Nẹ́tíwọ́ọ̀kì àti iye owó iná mànàmáná. Z15 Pro ni ẹ̀rọ ìtọ́kasí tó wà lọ́wọ́lọ́wọ́ fún ìṣírò.
- **Àṣírí:** Lo àwọn àdírẹ́sì àpapọ̀ (`u1…`) àti àwọn Púùlù tí kò nílò àkáǹtì. Gbe owó tí a san sí àdírẹ́sì Gbangba lọ sí àdírẹ́sì tí a dáàbò bò ní kùtùkùtù. Má ṣe tún lo àdírẹ́sì.
- **Ààbò:** Lo àwọn ọ̀rọ̀ìpamọ́ tó lágbára; mú 2FA ṣiṣẹ́ lórí àwọn Púùlù/Àpò Owó. Má ṣe pín àwọn kọ́kọ́rọ́ ìkọ̀kọ̀. Yí àwọn ìwé-ẹ̀rí ASIC àkọ́kọ́ padà.
- **Yíyanjú ìṣòro:** Tí kò bá sí share kankan, ṣàyẹ̀wò firewall, antivirus, tàbí bóyá ìṣètò náà kò tọ́. Darapọ̀ mọ́ àwọn àpérò bíi [forum.zcashcommunity.com](https://forum.zcashcommunity.com) tàbí Reddit r/zec.
- **Mímójútó:** Fi agbára hash tó wà lórí Pẹpẹ Àfihàn ASIC wé agbára hash tí Púùlù ròyìn. Ṣèwádìí àwọn share tí a kọ̀ tàbí tí ó ti pẹ́. Máa pa ìsopọ̀ Nẹ́tíwọ́ọ̀kì mọ́ ní ìdúróṣinṣin.
- **Àyíká:** Mining ń lo agbára; lo àwọn orísun agbára àtúnlò tí ó bá ṣeé ṣe. Lílo ooru náà fún iṣẹ́ mìíràn lè dín díẹ̀ lára iye owó kù ní àwọn agbègbè tó tutù.
- **Àwọn àtúnṣe:** Zcash ń tẹ̀ síwájú láti dàgbàsókè. Ṣàyẹ̀wò àwọn orísun ìjọba fún àwọn àyípadà Nẹ́tíwọ́ọ̀kì.

## Àwọn ojú-ewé tó jọ mọ́ ọn

- [Zcash Àwọn Púùlù Mining](/using-zcash/zcash-mining-pools) — àkójọ àwọn Púùlù àti ìfiwéra wọn
- [Zcash Ìlànà Owó](/zcash-tech/zcash-monetary-policy) — èrè Búlọ́ọ̀kù àti ìpèsè owó
- [Àwọn Àpò Owó](/using-zcash/wallets) — yan Àpò Owó kan fún gbígba owó ìsanwó
- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) — ṣiṣẹ́ nódù tìrẹ
- [minezec.org](https://minezec.org/) — ìtọ́sọ́nà iṣẹ́ mining tó dá lórí Àṣírí (ilé, iṣẹ́ agbalejo, yíyá, àti àwọn Púùlù tí kò nílò àkáǹtì)
