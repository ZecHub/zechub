<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Ìtọ́sọ́nà Mining: Darapọ̀ mọ́ Púùlù Mining pẹ̀lú Ohun Èlò Tirẹ

Darí Equihash ASIC (tàbí GPU fún eré ìnàjú) rẹ sí Púùlù kan, pín iṣẹ́ náà pẹ̀lú àwọn miner mìíràn, kí o sì gba ZEC owó ìsanpadà déédé dípò dídúró fún ọ̀pọ̀ ọdún kí block kan tó dé nígbà tí o bá ń ṣe mining nìkan.

> **Kíkà síwájú**  
> Fún ìtọ́sọ́nà pápá àfikún tó dojúkọ Àṣírí nípa mining ilé (tí ó ní 240 agbára V àti lílo ooru lẹ́ẹ̀kansi), àwọn Púùlù tí kò nílò àkọọ́lẹ̀/KYC, owó ìsanpadà Tí a dáàbò bò, mining tí a gbàlejò, àti yíyá hashrate, wo [minezec.org](https://minezec.org/). Ó jẹ́ orísun àwùjọ olómìnira.

## Ní ṣókí

* Zcash ń lo proof of work ti [Equihash](/zcash-tech/equihash). ASICs ló jọba lórí Nẹ́tíwọ́ọ̀kì náà, nítorí náà àwọn GPU sábà máa ń wúlò fún àwọn olùfẹ́ eré ìfẹ́ àti ìdánwò.
* Mining fúnra rẹ̀ kì í sábà rí Búlọ́ọ̀kù kan fún àwọn ètò kéékèèké. Púùlù kan máa ń so agbára ìṣirò pọ̀, ó sì máa ń san ìpín kan fún ọ nínú Búlọ́ọ̀kù kọ̀ọ̀kan tí ó bá rí.
* O nílò ohun mẹ́ta: Àdírẹ́sì Kírípítò Àpò Owó Zcash fún àwọn ìsanwó, ohun èlò mining, àti sọ́fítíwẹ́ mining (tàbí Pẹpẹ Àfihàn tí a ṣe sínú ASIC náà).
* Ṣe ààyò fún àwọn Àdírẹ́sì ìṣọ̀kan (`u1…`) fún àwọn ìsanwó Tí a dáàbò bò níbi tí Púùlù náà bá ti gbà wọ́n. Dáàbò bo àwọn ìsanwó Gbangba kíákíá.
* Àwọn Púùlù yàtọ̀ síra nípa Owó Nẹ́tíwọ́ọ̀kì (tó sábà jẹ́ 0–3%), ọ̀nà ìsanwó (PPLNS, PPS+, TIDES, àti bẹ́ẹ̀ bẹ́ẹ̀ lọ), ìsanwó tó kéré jù, àtìlẹ́yìn fún àwọn ìsanwó Tí a dáàbò bò, àti ibi tí sáfà wọn wà.
* Kọ́kọ́ ṣàyẹ̀wò èrè tó ṣeé ṣe: iye owó iná mànàmáná, iye owó ohun èlò, àti iye owó ZEC ló ń pinnu bóyá mining máa mú èrè wá rárá.
* Ọ̀nà ìlọsíwájú: ṣiṣẹ́ nódù Zebra tirẹ̀, kí o sì ṣe mining nípasẹ̀ RPC `getblocktemplate` rẹ̀.

## Àlàyé Pàtàkì

Mining ni ọ̀nà tí a fi ń ṣe àwọn Búlọ́ọ̀kù Zcash tuntun. Àwọn miner máa ń díje láti yanjú ìṣòro Equihash kan; ojútùú tó péye àkọ́kọ́ ló máa ń fi Búlọ́ọ̀kù tó kàn kún un, ó sì ń gba èrè Búlọ́ọ̀kù náà. Bí hashrate tí o bá fi kún un ṣe pọ̀ tó, bẹ́ẹ̀ ni o ṣe máa ń borí sí i, ṣùgbọ́n lòdì sí Nẹ́tíwọ́ọ̀kì òde òní, ẹ̀rọ mining ilé kan ṣoṣo fẹ́rẹ̀ẹ́ má lè borí fúnra rẹ̀ láé.

Púùlù mining ló ń yanjú ìṣòro yẹn. Púùlù náà máa ń fún miner kọ̀ọ̀kan ní àwọn apá kéékèèké iṣẹ́ tí a ń pè ní shares. Gbogbo share tí a bá gbà jẹ́ ẹ̀rí pé o fi hashrate kún un. Nígbà tí ẹnikẹ́ni nínú Púùlù náà bá rí Búlọ́ọ̀kù kan, a máa ń pín èrè náà gẹ́gẹ́ bí iye shares, a ó sì sanwó fún ọ láìsí pé o ṣe ohunkóhun nígbà tí ìwọ̀ntúnwọ̀nsì rẹ bá ju iye tó kéré jù tí Púùlù náà béèrè lọ.

Ètò náà ní apá márùn-ún, a ó sì ṣàlàyé wọn ní ìgbésẹ̀ kọ̀ọ̀kan ní ìsàlẹ̀:

1. Àdírẹ́sì Àpò Owó kan láti gba owó ìsanpadà.
2. Ohun èlò: ASIC Equihash ní pàtàkì (GPU jẹ́ fún eré ìnàjú/ìdánwò nìkan).
3. Púùlù kan (àṣàyàn tó nílò àkọọ́lẹ̀ àti èyí tí kò nílò àkọọ́lẹ̀ wà).
4. Sọ́fítíwètì mining tí a darí sí server stratum Púùlù náà, pẹ̀lú `YOUR_ADDRESS.WORKER_NAME` gẹ́gẹ́ bí orúkọ aṣàmúlò.
5. Àbójútó: àwọn shares tí a gbà, hashrate, ìwọ̀n otútù, àti owó tí a kò tíì san.

## Ìṣáájú

Zcash (ZEC) jẹ́ owó oní-nọ́ńbà tó dojúkọ Àṣírí, tó ń lo algorithm proof-of-work Equihash fún mining. Mining Zcash túmọ̀ sí lílo agbára ìṣírò láti yanjú àwọn ìṣòro ìṣirò tó díjú, fìdí àwọn Ìṣípò Owó múlẹ̀, àti láti dáàbò bo Nẹ́tíwọ́ọ̀kì ní pàṣípààrọ̀ fún àwọn èrè ZEC. Nítorí ìṣòro Nẹ́tíwọ́ọ̀kì náà ga, a kò dábàá pé ọ̀pọ̀lọpọ̀ olùlò ṣe mining nìkan. Dídarapọ̀ mọ́ Púùlù mining ni ọ̀nà tó dára jù láti jèrè èrè déédé nípa sísopọ̀ agbára hash rẹ mọ́ ti àwọn ẹlòmíràn.

Ìtọ́sọ́nà yìí dá lórí mining Zcash pẹ̀lú ohun èlò ti ara ẹni. Àwọn ASIC ṣiṣẹ́ dáadáa ju àwọn GPU lọ gan-an. Ṣàyẹ̀wò èrè tó ṣeé ṣe pẹ̀lú irinṣẹ́ bíi [WhatToMine](https://whattomine.com/) tàbí ẹ̀rọ ìṣirò [minezec.org calculator](https://minezec.org/calculator/), nítorí iye owó iná mànàmáná, iye owó ohun èlò, àti iye owó ZEC ló ń yí àbájáde padà. Mining lè má mú èrè wá fún gbogbo ènìyàn; ṣe ìwádìí nípa òfin agbègbè rẹ àti owó agbára.

### Àkókò Búlọ́ọ̀kù àti àwọn èrè

NU7 mú ZIP 218 ṣiṣẹ́, èyí tó dín àkókò ìfojúsùn fún Búlọ́ọ̀kù kù láti 75 ìṣẹ́jú-àáyá sí 25 ìṣẹ́jú-àáyá (3,456 Búlọ́ọ̀kù lójúmọ́), tó sì ṣètò owó ẹ̀bùn Búlọ́ọ̀kù sí 0.52083333 ZEC. Nínú owó ẹ̀bùn kọ̀ọ̀kan, 80% ń lọ sí ọ̀dọ̀ miner náà (~0.4167 ZEC), 12% ń lọ sí owó ìṣúná tí àwọn olùní owó ń ṣàkóso, 8% sì ń lọ sí Zcash Community Grants. Ìtújáde owó lójúmọ́ ṣì fẹ́rẹ̀ẹ́ jẹ́ bákan náà bí ti ìgbà ṣáájú NU7 nítorí pé àwọn Búlọ́ọ̀kù máa ń dé ní ìlọ́po mẹ́ta. Àkókò láàárín halving jẹ́ 5,040,000 Búlọ́ọ̀kù. Wo [Zcash Monetary Policy](/zcash-tech/zcash-monetary-policy) fún gbogbo ètò náà.

Fún miner, èyí túmọ̀ sí pé àwọn Búlọ́ọ̀kù àti shares Púùlù máa ń dé sí i, ṣùgbọ́n èrè kọ̀ọ̀kan kéré sí i. Ìpín tí o lè retí nínú èrè ojoojúmọ́ ṣì sinmi lórí hashrate rẹ ní ìfiwéra pẹ̀lú gbogbo Nẹ́tíwọ́ọ̀kì náà.

## Ohun Tí A Nílò

### Ohun èlò

**Mining ASIC (a dábàá rẹ):**

- Àwọn ASIC tó bá Equihash mu, bíi Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) tàbí àwọn ẹ̀rọ àtẹ̀yìnwá tó jẹ́ ti ẹbí Z15.
- Àwọn ASIC Equihash tó tóbi ní ìwọ̀n kíkún lọ́wọ́lọ́wọ́ sábà máa ń nílò àyíká iná mànàmáná pàtó ti 200–240 V (ó jọ ìtẹ̀sí iná fún ẹ̀rọ gbígbẹ aṣọ). Ṣètò rẹ fún lílo agbára déédé àti fífi iná mànàmáná sí i lọ́nà tó bójú mu.
- Àwọn ẹ̀rọ wọ̀nyí ń pariwo (~75 dB), wọ́n sì ń mú ooru púpọ̀ jáde. Wọ́n yẹ fún àwọn ààyè pàtó bíi gareji, yàrá iṣẹ́ ọwọ́, tàbí òde. A lè tún lo ooru wọn fún gbígbóná yàrá ní àwọn oṣù tútù.
- Ra lọ́dọ̀ àwọn olùtajà tó ṣeé gbẹ́kẹ̀ lé. Àwọn ẹ̀rọ ilé kéékèèké/tí kò lo agbára púpọ̀ tó ṣẹ̀ṣẹ̀ ń jáde ṣì wà nínú ìdàgbàsókè; ṣàyẹ̀wò àwọn àlàyé ìmọ̀-ẹ̀rọ kí o tó rà á.

**Mining GPU (fún eré ìnàjú/ìdánwò nìkan):**

- GPU NVIDIA tàbí AMD tó ní ó kéré tán 4 GB ti VRAM (fún àpẹẹrẹ, RTX 3060 tàbí irú rẹ̀).
- Kò ṣiṣẹ́ dáadáa bíi ASIC rárá. Àwọn ètò GPU púpọ̀ lè ní hashrate díẹ̀, ṣùgbọ́n kò lè bá àwọn mìíràn díje ní ti èrè.
- Ó nílò modabọ́ọ̀dì tó bá a mu, PSU tó tó, àti ìtútù tó dára.

**Gbogbogbò:** Íńtánẹ́ẹ̀tì tó dúró ṣinṣin àti kọ̀ǹpútà fún ìṣètò àti àbójútó. Àwọn ASIC ló jọba lórí Nẹ́tíwọ́ọ̀kì náà.

### Sọ́fítíwètì

- **Ètò Iṣiṣẹ́:** Windows 10/11 tàbí Linux (a dábàá Ubuntu fún ìdúróṣinṣin).
- **Sọ́fítíwètì Mining:**
  - Fún àwọn ASIC: Lo firmware/Pẹpẹ Àfihàn tí olùṣe ẹ̀rọ fi sínú rẹ̀ (fún àpẹẹrẹ, ojú-ọ̀nà ayélujára Bitmain).
  - Fún àwọn GPU: lolMiner (ó ń ṣe àtìlẹ́yìn fún AMD/NVIDIA), GMiner, tàbí miniZ (tó dojúkọ NVIDIA). Gba wọn láti àwọn ibi ìpamọ́ GitHub òṣìṣẹ́ (fún àpẹẹrẹ, github.com/Lolliedieb/lolMiner-releases).
- **Àpò Owó:** Àpò Owó Zcash láti gba owó ìsanpadà. Àwọn tí a dábàá:
  - Tí a dáàbò bò/ìṣọ̀kan: ZODL Wallet, Zingo (Fóònù Alágbèéká/Kọ̀ǹpútà), Zkool (fóònù alágbèéká/kọ̀ǹpútà).
  - Fẹ́ràn àdírẹ́sì ìṣọ̀kan (`u1…`) fún owó ìsanpadà Tí a dáàbò bò níbi tí Púùlù bá ti ń ṣe àtìlẹ́yìn fún un.
  - Àwọn àdírẹ́sì Gbangba (`t1…`) rọrùn sí i, ṣùgbọ́n wọ́n ní Àṣírí díẹ̀ — dáàbò bo owó náà kíákíá.
  - Gba láti [wallets](/using-zcash/wallets). Ṣe àfikún Ọ̀rọ̀ Ìmúpadàbọ̀ rẹ sí ibi ààbò.

### Àwọn mìíràn

- **Iná mànàmáná:** Ṣe ìṣirò iye owó náà dáadáa. Z15 Pro máa ń fa ~2.8 kW ní gbogbo ìgbà.
- **Antivirus:** Pa á nígbà ìṣètò nítorí ó lè fi àmì ewu sí àwọn miner.
- **Àwọn àkíyèsí Àṣírí:** Owó tuntun tí a ṣẹ̀ṣẹ̀ ṣe mining kò ní ìtàn ríra lórí chain. Síbẹ̀, àwọn àmì tí kì í ṣe on-chain (àkọsílẹ̀ ríra ohun èlò, owó iná mànàmáná, àdírẹ́sì IP sí Púùlù) ṣì lè wà. Fẹ́ràn àwọn Púùlù tí kò nílò àkọọ́lẹ̀ àti owó ìsanpadà Tí a dáàbò bò níbi tí ó bá ṣeé ṣe.

## Ìtọ́sọ́nà Ìgbésẹ̀-ní-Ìgbésẹ̀ fún Dídarapọ̀ mọ́ Púùlù Mining

### Ìgbésẹ̀ 1: Ṣètò Àpò Owó Zcash Rẹ

1. Gba àpò owó kan láti ojú òpó ayélujára Zcash òṣìṣẹ́ [wallets](/using-zcash/wallets) kí o sì fi í sórí ẹ̀rọ.
2. Ṣẹ̀dá Àpò Owó tuntun kí o sì ṣe àfikún Ọ̀rọ̀ Ìmúpadàbọ̀ rẹ sí ibi ààbò.
3. Ṣẹ̀dá àdírẹ́sì ìgbàwọlé kan. Fẹ́ràn àdírẹ́sì ìṣọ̀kan (`u1…`) fún owó ìsanpadà Tí a dáàbò bò bí Púùlù bá ń ṣe àtìlẹ́yìn fún un. Kọ ọ́ sílẹ̀.
4. Tó bá jẹ́ pé o ń lo àdírẹ́sì Gbangba (`t1…`), lò ó fún mining nìkan kí o sì dáàbò bo owó náà kíákíá.

### Ìgbésẹ̀ 2: Múra Ohun Èlò Rẹ Sílẹ̀

**Fún àwọn ASIC:**

1. So ASIC náà mọ́ àyíká iná mànàmáná 200–240 V tó yẹ àti Ethernet.
2. Wá àdírẹ́sì IP rẹ nípa lílo ẹ̀rọ ìṣàyẹ̀wò Nẹ́tíwọ́ọ̀kì tàbí irinṣẹ́ olùṣe rẹ̀.
3. Wọlé sí Pẹpẹ Àfihàn ayélujára (àkọsílẹ̀ ìwọlé àìyípadà sábà máa ń jẹ́ root/root — yí wọn padà).

**Fún àwọn GPU (fún eré ìnàjú nìkan):**

1. Fi àwọn GPU sínú PC rẹ, kí o sì ṣe àtúnṣe awakọ̀ wọn (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Tó o bá ní ìrírí, mú iyára aago GPU pọ̀ (lo MSI Afterburner fún ìdúróṣinṣin; lépa +100-200 iyára aago kọ́ọ̀rẹ́, -500 ìrántí fún lílo agbára tó dára).

> **Ìkìlọ̀:** Rí i dájú pé afẹ́fẹ́ ń wọlé dáadáa. Mining máa ń mú ooru púpọ̀ jáde. Bẹ̀rẹ̀ díẹ̀díẹ̀ láti dán an wò.

### Ìgbésẹ̀ 3: Yan Púùlù Mining Kí O Sì Darapọ̀ Mọ́ Ọ

Àwọn Púùlù mining máa ń pín iṣẹ́, wọ́n sì ń pín èrè gẹ́gẹ́ bí hashrate tí o fi kún un. Yan èyí tó bá owó iṣẹ́ mu (ní gbogbogbòò 0–3%), ọ̀nà ìsanpadà, iye tó kéré jù tí a lè san, àtìlẹ́yìn fún ohun tí a dáàbò bò/àdírẹ́sì ìṣọ̀kan, ibi server (ìdádúró kékeré), ìgbẹ́kẹ̀lé, àti bóyá a nílò àkọọ́lẹ̀ tàbí KYC.

**Àwọn Púùlù tí àwùjọ ń lò.** Owó iṣẹ́, iye tó kéré jù tí a lè san, àti àwọn òfin máa ń yí padà — jẹ́rìí sí wọn lórí ojú òpó Púùlù kọ̀ọ̀kan:

- **2Miners** (zec.2miners.com): owó iṣẹ́ ~1%, PPLNS (àṣàyàn mining nìkan wà), kò nílò ìforúkọsílẹ̀.
- **F2Pool** (zec.f2pool.com): irú PPS+, àtìlẹ́yìn fún owó oní-nọ́ńbà púpọ̀.
- **ViaBTC** (zec.viabtc.com): àṣàyàn PPS+/PPLNS, àwọn server káàkiri ayé.
- **AntPool** (zec.antpool.com): ó ní ìbáṣepọ̀ pẹ̀lú Bitmain, ó sì bá ASIC mu.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Púùlù mining Zcash amọ̀ṣẹ́ látọ̀dọ̀ Foundry Digital. Ó ń lo àwọn owó ìsanpadà PPLNS, ó sì ń pèsè ìtọ́pasẹ̀ èrè tó hàn gbangba àti ìrànlọ́wọ́ tó bá ìlànà ilé-iṣẹ́ mu. Ó dára jù fún àwọn ilé-iṣẹ́ àti àwọn miner ASIC tó tóbi; ó nílò ìjẹ́rìí àkọọ́lẹ̀.
- **Luxor**: Púùlù tí ó ti wà fún ìgbà pípẹ́, tó ní àwọn àṣàyàn FPPS.
- **Sovright** (mining.sovright.com): Púùlù Zcash tí a gbé ka orí Stratum V2, tó ń ṣiṣẹ́ lọ́wọ́lọ́wọ́ gẹ́gẹ́ bí testnet gbogbogbò. Kò sí owó ìsanpadà ZEC gidi tí a ń san síbẹ̀, nítorí náà kà á sí ọ̀nà láti dán ètò rẹ wò dípò orísun owó tí o ń rí. Wo abala pàtó tó wà ní ìsàlẹ̀ fún àlàyé.
- Àwọn mìíràn: Kryptex Pool, Sluicey, àti àwọn àṣàyàn kéékèèké míì tí kò nílò àkọọ́lẹ̀.

Fún àkójọ ibi tí ó dojúkọ Àṣírí tó kọ́kọ́ tò àwọn Púùlù tí kò nílò àkọọ́lẹ̀/KYC síwájú (tí ó ní àwọn àṣàyàn pẹ̀lú coinbase Tí a dáàbò bò tàbí owó ìsanpadà `u1`), wo [minezec.org/pools](https://minezec.org/pools/). Fẹ́ràn àwọn Púùlù kéékèèké níbi tí ó bá ṣeé ṣe láti ṣètìlẹ́yìn fún ìṣàkóso tí a pín káàkiri. Máa jẹ́rìí sí àwọn ibi ìparí stratum, owó iṣẹ́, àti àwọn òfin ìsanpadà tó wà lọ́wọ́lọ́wọ́ lórí ojú òpó Púùlù fúnra rẹ̀.

1. Ṣèbẹ̀wò sí ojú òpó ayélujára Púùlù náà (tàbí kọ àdírẹ́sì stratum sílẹ̀ fún àwọn Púùlù tí kò nílò àkọọ́lẹ̀).
2. Ṣẹ̀dá àkọọ́lẹ̀ bí ó bá jẹ́ dandan, tàbí lo àdírẹ́sì Àpò Owó rẹ lásán.
3. Fi àdírẹ́sì Àpò Owó Zcash rẹ kún un fún àwọn owó ìsanpadà.
4. Kọ server stratum àti port Púùlù náà fún agbègbè rẹ sílẹ̀.

### Ìgbésẹ̀ 4: Fi Sọ́fítíwètì Mining Sórí Ẹ̀rọ Kí O Sì Ṣètò Rẹ

**Fún àwọn ASIC (àpẹẹrẹ: Bitmain Antminer):**

1. Wọlé sí Pẹpẹ Àfihàn ayélujára.
2. Lọ sí Miner Configuration.
3. Fi àlàyé Púùlù kún un:
   - URL: `stratum+tcp://zec.2miners.com:1010` (tàbí ibi ìparí tí Púùlù náà dábàá)
   - Orúkọ aṣàmúlò: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Ọ̀rọ̀ aṣínà: `x` (tàbí gẹ́gẹ́ bí Púùlù náà ti sọ)
4. Fi pamọ́ kí o sì tún miner náà bẹ̀rẹ̀.

**Fún àwọn GPU (àpẹẹrẹ: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Rọ́pò `YOUR_WALLET_ADDRESS` pẹ̀lú àdírẹ́sì ZEC rẹ kí o sì ṣètò orúkọ worker kan. Lo àwọn server agbègbè nígbà tí wọ́n bá wà (fún àpẹẹrẹ, `eu.zec.2miners.com:1010`).

**Fún sọ́fítíwètì mìíràn (fún àpẹẹrẹ, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Dán an wò:** Ṣiṣe é fún 10–15 ìṣẹ́jú; yẹ console wò fún àwọn shares tí a gbà àti hashrate.

### Ìgbésẹ̀ 5: Bẹ̀rẹ̀ Mining Kí O Sì Ṣe Àbójútó

1. Ṣí miner náà: yóò sopọ̀ mọ́ Púùlù náà, yóò sì bẹ̀rẹ̀ sí í fi àwọn shares ránṣẹ́.
2. Ṣe àbójútó nípasẹ̀:
   - Pẹpẹ Àfihàn Púùlù (wá nípa lílo àdírẹ́sì Àpò Owó fún àwọn Púùlù tí kò nílò àkọọ́lẹ̀): hashrate, ìwọ̀ntúnwọ̀nsì owó tí a kò tíì san, àti ìṣirò.
   - Console sọ́fítíwètì tàbí Pẹpẹ Àfihàn ASIC: àwọn àṣìṣe, ìwọ̀n otútù (má kọjá ààlà tí olùṣe ẹ̀rọ sọ).
   - Irinṣẹ́: Lo HiveOS tàbí OS SimpleMining fún ìṣàkóso rig láti ọ̀nà jíjìn.
3. Owó ìsanpadà: Ọ̀pọ̀ Púùlù máa ń sanwó fúnra wọn nígbà tí o bá dé iye tó kéré jù (fún àpẹẹrẹ, 0.05 ZEC). Ṣàyẹ̀wò àwọn òfin Púùlù náà.

### Ṣíṣe Àbójútó Foundry Zcash Pool

Fún àwọn olùlò Foundry Zcash Pool:

- Ṣe àbójútó iṣẹ́ miner nípasẹ̀ Pẹpẹ Àfihàn Púùlù Foundry.
- Ṣàyẹ̀wò:
  - Àwọn worker tó ń ṣiṣẹ́
  - Hashrate tí a ròyìn
  - Àwọn shares tí a gbà
  - Àwọn èrè tí a fojú díwọ̀n
  - Ipò ìsanpadà

Nítorí Foundry ń lo àwòṣe èrè PPLNS, àwọn èrè mining sinmi lórí iye shares tí a fi kún un lákòókò ìṣirò èrè Púùlù náà dípò hashrate lẹ́sẹ̀kẹsẹ̀ nìkan.

Àwọn ìṣe àbójútó tí a dábàá:

- Fi hashrate tó wà lórí Pẹpẹ Àfihàn ASIC wé hashrate tí Foundry ròyìn.
- Ṣèwádìí nípa àwọn shares tí a kọ̀, àwọn shares tó ti pẹ́, tàbí àìdúróṣinṣin ìsopọ̀.
- Jẹ́ kí ìsopọ̀ Nẹ́tíwọ́ọ̀kì dúró ṣinṣin nítorí pé dídúró iṣẹ́ dín iye shares tí a fi ránṣẹ́ àti àwọn èrè tó ṣeé ṣe kù.

## Àwọn Ọ̀nà Mìíràn Láti Gba Hashrate

- **Mining tí a gbàlejò:** Ẹ̀rọ náà jẹ́ tìrẹ; ilé-iṣẹ́ kan ló ń bójú tó agbára, ìtútù, àti àtúnṣe rẹ̀ ní ọ̀pọ̀ ìgbà. Ìwọ ṣì máa ń yan Púùlù àti àdírẹ́sì ìsanpadà. Wo [minezec.org hosted mining](https://minezec.org/hosting/).
- **Yíyá hashrate:** Ya hashrate Equihash lórí ibi ọjà kan, kí o sì darí rẹ sí Púùlù kan. Kò sí ohun èlò tí o nílò láti tọ́jú, ṣùgbọ́n iye owó lè ju èrè lọ, iye owó ọjà sì máa ń yí padà. Wo [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Testnet Pool àti Nẹ́tíwọ́ọ̀kì Relay

Sovright (sovright.com) ń ṣiṣẹ́ Púùlù mining Stratum V2 àti Nẹ́tíwọ́ọ̀kì relay Búlọ́ọ̀kù ọ̀tọ̀. Wọ́n ń ṣe iṣẹ́ tó yàtọ̀, nítorí náà a ṣàlàyé wọn lọ́tọ̀ ní ìsàlẹ̀.

### Púùlù Mining (mining.sovright.com)

Púùlù Sovright ń ṣiṣẹ́ lórí testnet Zcash gbogbogbò (NU6, Stratum V2), kì í ṣe mainnet. Testnet náà kì í san ZEC gidi. Lò ó láti dán ìṣètò miner rẹ wò, kì í ṣe láti jèrè.

- Kò nílò àkọọ́lẹ̀ láti bẹ̀rẹ̀. Darí miner CPU tàbí ASIC Equihash sí Púùlù náà, àwọn shares rẹ yóò sì hàn lórí Pẹpẹ Àfihàn tó ń ṣiṣẹ́ láìdáwọ́dúró.
- Sovright tún ń ṣe àtẹ̀jáde proxy Stratum V2 orísun-ìmọ̀ fún àwọn miner tó fẹ́ yan àwọn àdàkọ Búlọ́ọ̀kù tiwọn dípò lílo iṣẹ́ tí Púùlù náà fún wọn nìkan:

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

- Ojú-ewé ìfihàn òtítọ́ Sovright sọ pé ó ní ìlànà … “fi gbogbo rẹ̀ kún un” fún àwọn Ìṣípò Owó Tí a dáàbò bò, èyí yàtọ̀ sí àwọn Púùlù kan tó máa ń yọ wọ́n kúrò. Gbogbo Búlọ́ọ̀kù ní ìjẹ́rìí tí a fi ìbuwọ́lu sí, kí a lè ṣàyẹ̀wò ìlànà náà lọ́tọ̀.
- Ṣẹ̀dá àkọọ́lẹ̀ ní mining.sovright.com (Google tàbí wọlé pẹ̀lú ímeèlì) láti tọ́pa àwọn worker tirẹ dípò dátà àpẹẹrẹ Pẹpẹ Àfihàn náà.

### Nẹ́tíwọ́ọ̀kì Relay (relay.sovright.com)

Sovright tún ń ṣiṣẹ́ Nẹ́tíwọ́ọ̀kì relay Búlọ́ọ̀kù gbogbogbò lórí mainnet Zcash lọ́tọ̀. Nígbà tí Púùlù kan bá rí Búlọ́ọ̀kù, bí Búlọ́ọ̀kù náà ṣe yára dé ọ̀dọ̀ ìyókù Nẹ́tíwọ́ọ̀kì ló máa ń pinnu iye ìgbà tí a ó yọ ọ́ sílẹ̀; ìyẹn túmọ̀ sí pé ó pàdánù díje ìtànkálẹ̀, èrè rẹ̀ sì sọnù. Relay náà máa ń gbé àwọn Búlọ́ọ̀kù ránṣẹ́ káàkiri agbègbè mẹ́rin nípa lílo ìtànkálẹ̀ Búlọ́ọ̀kù kúkúrú pẹ̀lú àtúnṣe àṣìṣe ìfiranṣẹ́.

Pẹpẹ Àfihàn gbogbogbò náà ń fi ipa rẹ̀ hàn ní tààrà: àwọn agbègbè tó so mọ́ relay máa ń rí àwọn Búlọ́ọ̀kù tuntun kíákíá púpọ̀ sí i ju ìdajì àkókò tí ìtànkálẹ̀ ìbánisọ̀rọ̀ ẹlẹgbẹ́ sí ẹlẹgbẹ́ lásán fi ń gbà lọ, Pẹpẹ Àfihàn náà sì ń tọ́pa ìwọ̀n Búlọ́ọ̀kù tí a ń yọ sílẹ̀ lórí Nẹ́tíwọ́ọ̀kì náà ní tààrà.

Èyí jẹ́ ohun èlò ìpìlẹ̀ fún àwọn olùṣiṣẹ́ Púùlù, kì í ṣe fún àwọn miner kọ̀ọ̀kan. Ibi ìpamọ́ orísun-ìmọ̀ mining-infra ti Sovright ṣàlàyé ẹnu-ọ̀nà relay submitblock kan fún fífi àwọn Búlọ́ọ̀kù tí a rí ránṣẹ́ sínú àwọ̀n náà kíákíá ju P2P abínibí lọ. Láti sopọ̀, kàn sí Sovright tààrà (support@sovright.com) fún àwọn àdírẹ́sì ẹlẹgbẹ́ relay àti kọ́kọ́rọ́ ìfàṣẹsí.

## mining lòdì sí nódù Zebra tìrẹ

Gbogbo ohun tó wà lókè ń darí miner rẹ sí Púùlù ẹlòmíràn. Ọ̀nà kejì ni láti ṣiṣẹ́ nódù fúnra rẹ, kí sọ́fítíwè mining rẹ sì béèrè iṣẹ́ lọ́wọ́ rẹ̀. Níwọ̀n bí zcashd ti dá iṣẹ́ dúró ní 18 July 2026, èyí túmọ̀ sí [Zebra](/zcash-tech/zebra-full-node), nódù tí apá yìí ń ṣàlàyé.

Ipa Zebra kéré, ó sì ṣe pàtó: ó ń kọ́ àwọn àwòṣe Búlọ́ọ̀kù, ó sì ń gba àwọn Búlọ́ọ̀kù tí a ti yanjú kọjá ojú-ọ̀nà RPC rẹ̀. Sọ́fítíwè mining ló ń ṣe ìṣirò hashing, sọ́fítíwè Púùlù sì ló ń pín èrè láàárín àwọn miner mélòó kan. Bóyá mining ní ẹnìkan ṣoṣo yóò rí Búlọ́ọ̀kù rí dá lórí ìpín rẹ nínú agbára hash nẹ́tíwọ́ọ̀kì, èyí tí apá yìí kò gbìyànjú láti ṣe àfojúsùn rẹ̀. Ìdí nìyẹn tí ìṣáájú ojú-ewé yìí kò fi dámọ̀ràn solo mining fún ọ̀pọ̀ àwọn olùlò.

Àwọn ìgbésẹ̀ náà tẹ̀lé àwọn ojú-ewé méjì inú Zebra Book, [Mining Zcash with Zebra](https://zebra.zfnd.org/user/mining.html) àti [Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html), gẹ́gẹ́ bí wọ́n ti rí ní 8 October 2026. Àwọn orúkọ kọ́kọ́rọ́ àti àwọn àyípadà àìyípadà máa ń yí padà láàárín àwọn ìtújáde, nítorí náà ṣàyẹ̀wò Book kí o tó gbẹ́kẹ̀ lé ọ̀kan.

### Ṣètò àdírẹ́sì tí yóò gba èrè náà

Ṣẹ̀dá fáìlì ìṣètò pẹ̀lú àwọn ààtò àìyípadà, lẹ́yìn náà ṣàtúnṣe rẹ̀:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

A nílò àdírẹ́sì miner kan ([Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra gba àdírẹ́sì P2PKH tàbí P2SH Gbangba, àdírẹ́sì Sapling kan, tàbí Àdírẹ́sì Isọdọkan kan. Fún Àdírẹ́sì Isọdọkan tó ní olùgbà tó ju ẹyọ kan lọ, Book sọ pé Zebra ń sanwó fún olùgbà kan ṣoṣo, “ó sì máa ń fẹ́ Orchard, lẹ́yìn náà Sapling, lẹ́yìn náà Gbangba”.

Àwọn kọ́kọ́rọ́ àṣàyàn méjì wọ inú apá `[mining]` kan náà:

| Kọ́kọ́rọ́ | Ohun tí ó ń ṣe | Ààlà |
|---|---|---|
| `extra_coinbase_data` | Ó fi àmì gbogbogbòò kan kún ìpèsè coinbase ti gbogbo Búlọ́ọ̀kù tí o bá ṣe mining rẹ̀, bíi orúkọ Púùlù, lẹ́yìn àmì ara rẹ̀ ti Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bááìtì. Tí ó bá ju bẹ́ẹ̀ lọ, “Zebra kọ̀ láti bẹ̀rẹ̀” |
| `miner_memo` | Ó so Ọ̀rọ̀ Ìfiránṣẹ́ Tí a dáàbò bò mọ́ àbájáde èrè náà. Láìdàbí `extra_coinbase_data`, kì í ṣe ti gbogbo ènìyàn: ẹni tó ní viewing key fún àdírẹ́sì tí ń gba owó nìkan ló lè kà á ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bááìtì. Ó ń ṣiṣẹ́ kìkì tí olùgbà tí a dáàbò bò bá gba èrè náà. Tí àdírẹ́sì Gbangba bá wà, “kò ní ipa kankan láìsí ìkìlọ̀” |

### Ṣí ibùdó RPC náà

Sọ́fítíwè mining ń bá Zebra sọ̀rọ̀ nípasẹ̀ JSON-RPC, èyí tí kì í ṣiṣẹ́ títí o fi fún un ní àdírẹ́sì láti tẹ́tí sí ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 ni ibùdó RPC àgbékalẹ̀ lórí Mainnet. `127.0.0.1` ń jẹ́ kí ibùdó náà dé láti ẹ̀rọ kan náà nìkan.

Níwọ̀n bí Zebra 2.0.0 cookie kan ti ń dáàbò bo ibùdó RPC náà, lo ọ̀nà tó jọ èyí tí zcashd lò. Zebra ń kọ cookie náà nígbà tí ibi ìparí RPC bá bẹ̀rẹ̀, ó sì ń pa á rẹ́ nígbà tí iṣẹ́ bá dáwọ́ dúró. Ní àìyípadà, fáìlì náà wà nínú àkójọpọ̀ cache ti Zebra, fún àpẹẹrẹ `/home/user/.cache/zebra/.cookie` lórí Linux, ó sì ní ìlà kan:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` ń gbé fáìlì náà sí ibòmíràn. `rpc.enable_cookie_auth = false` ń pa àyẹ̀wò náà, àti pẹ̀lú rẹ̀, ọ̀nà ìfàṣẹsí kan ṣoṣo tí ibùdó RPC náà ní: ohunkóhun tó lè dé ibùdó náà lè pe e.

### Bẹ̀rẹ̀ Zebra kí o sì jẹ́ kí ó mú ìṣiṣẹ́ rẹ̀ bá ti nẹ́tíwọ́ọ̀kì mu

```bash
zebrad
```

Zebra ń ka ìṣètò láti ibi àìyípadà. Fi `-c /path/to/zebrad.toml` ránṣẹ́ láti lo fáìlì mìíràn. Dúró kí ìmúṣiṣẹ́ bá ti nẹ́tíwọ́ọ̀kì mu parí. Àkọsílẹ̀ ìṣẹ̀lẹ̀ ń fi `sync_percent=100.000%` hàn nígbà tí ó bá parí ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) ṣàlàyé ohun èlò kọ̀ǹpútà àti àyè disiki.

### Ṣàyẹ̀wò rẹ̀ pẹ̀lú getblocktemplate

`getblocktemplate` ni ìpè tí sọ́fítíwè mining ń ṣe láti gba iṣẹ́, nítorí náà ó tún jẹ́ ìdánwò tó yára jùlọ ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Fi àkóónú fáìlì cookie rẹ sípò `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Ètò tó ń ṣiṣẹ́ dáadáa máa ń dá ohun èlò `result` kan padà pẹ̀lú àwọn pápá tí miner nílò, títí kan `previousblockhash`, `coinbasetxn`, `target` àti `height`. Tí o bá ṣètò `extra_coinbase_data`, Book ṣàlàyé bí a ṣe lè rí àmì rẹ nínú `coinbasetxn.data`.

### Darí sọ́fítíwè mining rẹ síbẹ̀

Fún sọ́fítíwè mining tàbí Púùlù rẹ ní ibi ìparí RPC, `127.0.0.1:8232`, àti orúkọ olùlò àti ọ̀rọ̀ aṣínà láti inú cookie náà. Book sọ pé Zebra “ń ṣe àtìlẹ́yìn fún àwọn ọ̀nà RPC tí a nílò láti ṣiṣẹ́ ọ̀pọ̀ sọ́fítíwè Púùlù mining” ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Àkíyèsí méjì láti inú Book kí o tó yan sọ́fítíwè:

- **s-nomp wà fún ìdánwò nìkan.** Book pe ètò s-nomp rẹ̀ ní “ìdánwò” ó sì sọ pé s-nomp “kò bá NU5 mu, nítorí náà àwọn iṣẹ́ mining kan jẹ́ àìṣiṣẹ́”. [Ìtọ́sọ́nà Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) rẹ̀ fi kún un pé s-nomp “kò tíì gba ìmúdójúìwọ̀n òṣìṣẹ́ fún NU5 tàbí àwọn ìmúdójúìwọ̀n nẹ́tíwọ́ọ̀kì tó tẹ̀lé e” ó sì tọ́ka sí sọ́fítíwè Púùlù tó ṣe àtìlẹ́yìn fún àwọn ìmúdójúìwọ̀n tó wà lọ́wọ́lọ́wọ́ fún àwọn miner iṣẹ́-ṣòwò.
- **Zebra ń pèsè àkójọpọ̀ sọ́fítíwè tó ti ṣetán láti lò.** Ibi ìpamọ́ Zebra ní ètò Compose Docker kan nínú [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) tó ń bẹ̀rẹ̀ Zebra papọ̀ mọ́ Púùlù mining àti, tí o bá béèrè rẹ̀, miner CPU kan. Púùlù tó wà nínú rẹ̀ ni s-nomp, ó sì bẹ̀rẹ̀ lórí Testnet bí o kò bá yí i padà, nítorí náà kà á sí ọ̀nà láti kọ́ bí àwọn ẹ̀yà tó ń ṣiṣẹ́ ṣe rí.

### Ọ̀nà Docker

Ọ̀nà tó kúkúrú jùlọ nínú Book ni àwòrán `zfnd/zebra` Docker, pẹ̀lú àdírẹ́sì àti ibùdó RPC tí a fi ránṣẹ́ gẹ́gẹ́ bí àwọn àyípadà àyíká ([Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Àṣẹ tó wà ní ìsàlẹ̀ ni ti Book pẹ̀lú àyípadà kan: ó ń gbé ibùdó RPC jáde sí àdírẹ́sì loopback ti host nìkan, nítorí náà àwọn ẹ̀rọ mìíràn kò lè dé ibùdó náà.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Èyí bẹ̀rẹ̀ nódù Mainnet, ó gbé ibùdó P2P jáde (8233) lórí host Docker, ó sì jẹ́ kí ibùdó RPC (8232) dé láti inú host náà nìkan. Tẹ cookie jáde pẹ̀lú:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Pa `0.0.0.0` mọ́ nínú `ZEBRA_RPC__LISTEN_ADDR`.** Èyí ni àdírẹ́sì tí Zebra ti ń tẹ́tí sí nínú àpótí náà. Docker ń dari ibùdó tí a gbé jáde sí ojú-ọ̀nà nẹ́tíwọ́ọ̀kì inú àpótí náà, nítorí náà Zebra tó ń tẹ́tí sí `127.0.0.1` nínú àpótí náà kò ní gba ìsopọ̀ náà, kódà láti ọ̀dọ̀ host. `127.0.0.1:` tó wà níwájú `-p` ló ń pa ibùdó náà mọ́ kúrò lórí nẹ́tíwọ́ọ̀kì.
- **Àṣẹ Book** ń gbé ibùdó RPC jáde pẹ̀lú `-p 8232:8232`, èyí tó ṣí i sí gbogbo ojú-ọ̀nà nẹ́tíwọ́ọ̀kì host náà.
- **Láti ṣe àdánwò lórí Testnet**, fi `-e ZEBRA_NETWORK__NETWORK="Testnet"` kún un, ṣètò `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, gbé `-p 18233:18233` àti `-p 127.0.0.1:18232:18232` jáde, kí o sì fún un ní àdírẹ́sì Testnet kan. Àdírẹ́sì Mainnet máa ń dí Zebra lọ́wọ́ láti bẹ̀rẹ̀ lórí Testnet, bákan náà ni òdìkejì rẹ̀.

Sísanwó fún àwọn miner àti ṣíṣe àbójútó Àpò Owó wà lẹ́yìn ààlà apá yìí. Fún apá Àpò Owó náà, wo [Zallet](/zcash-tech/zallet).

## Àwọn Ìmọ̀ràn àti Àṣà Tó Dára Jùlọ

- **Èrè tó ṣeé rí:** Lo àwọn ẹ̀rọ ìṣirò (WhatToMine, [ẹ̀rọ ìṣirò minezec.org](https://minezec.org/calculator/)). Àwọn nọ́ńbà máa ń yí padà pẹ̀lú iye owó ZEC, agbára hash nẹ́tíwọ́ọ̀kì, àti iye owó iná mànàmáná. Z15 Pro ni ẹ̀rọ ìtọ́kasí lọ́wọ́lọ́wọ́ fún ṣíṣe àfojúsùn.
- **Àṣírí:** Fẹ́ràn àwọn àdírẹ́sì ìṣọ̀kan (`u1…`) àti àwọn Púùlù tí kò nílò àkáǹtì. Yára da àwọn ìsanwó Gbangba bò. Má ṣe tún àdírẹ́sì lò.
- **Ààbò:** Lo àwọn ọ̀rọ̀ aṣínà tó lágbára; mú 2FA ṣiṣẹ́ lórí Púùlù àti Àpò Owó. Má ṣe pín àwọn kọ́kọ́rọ́ àṣírí. Yí àwọn ìwé-ẹ̀rí àìyípadà ASIC padà.
- **Ṣíṣe àtúnṣe ìṣòro:** Tí kò bá sí àwọn ìpín iṣẹ́, ṣàyẹ̀wò firewall, antivirus, tàbí ìṣètò tí kò tọ́. Darapọ̀ mọ́ àwọn fórum bíi [forum.zcashcommunity.com](https://forum.zcashcommunity.com) tàbí Reddit r/zec.
- **Ìṣọ́ra:** Ṣe àfiwé agbára hash dashboard ASIC pẹ̀lú èyí tí Púùlù ròyìn. Ṣèwádìí àwọn ìpín iṣẹ́ tí a kọ̀ tàbí tí ó ti pẹ́. Jẹ́ kí ìsopọ̀ dúró ṣinṣin.
- **Àyíká:** Mining ń lo agbára; lo àwọn orísun agbára tí a ṣe àtúnlò bí ó bá ṣeé ṣe. Lílo ooru náà fún iṣẹ́ mìíràn lè dín díẹ̀ lára owó kù ní àwọn agbègbè tútù.
- **Àwọn Ìmúdójúìwọ̀n:** Zcash ń tẹ̀síwájú láti dàgbàsókè. Ṣàyẹ̀wò àwọn orísun òṣìṣẹ́ fún àwọn àyípadà nẹ́tíwọ́ọ̀kì.

## Àwọn Ojú-ewé Tó Jọmọ́

- [Zcash Mining Pools](/using-zcash/zcash-mining-pools) — àkójọ àti ìfiwéra àwọn Púùlù
- [Zcash Monetary Policy](/zcash-tech/zcash-monetary-policy) — èrè Búlọ́ọ̀kù àti ìtújáde owó
- [Àpò Owó](/using-zcash/wallets) — yan Àpò Owó fún àwọn ìsanwó
- [Zebra Full Node](/zcash-tech/zebra-full-node) — ṣiṣẹ́ nódù tìrẹ
- [minezec.org](https://minezec.org/) — ìtọ́sọ́nà mining tó dá lórí Àṣírí (ilé, gbígbàlejò, yíyá, àwọn Púùlù tí kò nílò àkáǹtì)
