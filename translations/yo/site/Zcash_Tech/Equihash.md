<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Equihash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Equihash

> Equihash ni àlọ proof-of-work Zcash tí àwọn miners ń yanjú láti ṣe àwọn Búlọ́ọ̀kù. Zcash ti ń lò ó pẹ̀lú àwọn pàrámítà n = 200 àti k = 9 láti ìgbà tí chain bẹ̀rẹ̀ ní October 2016.

Ohun tí wàá kọ́: àlọ wo ni miner Equihash ń yanjú gan-an, ìdí tí yíyanjú rẹ̀ fi gba ìrántí púpọ̀ nígbà tí àyẹ̀wò rẹ̀ kò gba ohunkóhun fẹ́rẹ̀ẹ́ rárá, ibi tí ojútùú náà wà nínú Búlọ́ọ̀kù, bí ìṣòro ṣe ń jẹ́ kí àwọn Búlọ́ọ̀kù máa dé ní gbogbo ìṣẹ́jú-àáyá 25, àti bí àríyànjiyàn 2018 nípa ohun èlò mining ṣe parí.

Equihash jẹ́ proof of work tí ó nílò ìrántí púpọ̀, tí Alex Biryukov àti Dmitry Khovratovich ti University of Luxembourg ṣe, tí wọ́n sì gbé kalẹ̀ ní àpéjọ NDSS ní February 2016. Ó dá lórí ìṣòro ọjọ́ ìbí tí a ṣàkópọ̀: láti inú àkójọ gígùn ti àwọn ọ̀rọ̀ àìròtẹ́lẹ̀ tí a ṣẹ̀dá pẹ̀lú pseudorandom, rí ẹgbẹ́ kékeré kan tí XOR rẹ̀ jẹ́ òdo. Àwọn olùdàgbàsókè Zcash fi í kún alpha testnet ní April 2016, wọ́n sì rọ́pò proof of work SHA-256d tí Bitcoin ń lò. Ìlànà ìlànà [protocol specification](https://zips.z.cash/protocol/protocol.pdf) ṣàlàyé ète náà ní ṣókí: Zcash “…gbìyànjú láti yanjú ìṣòro ìdúróṣinṣin mining sí ọwọ́ díẹ̀ nípa lílo algorithm proof-of-work tí ó nílò ìrántí púpọ̀ ti Equihash.”

Ìdí tí èyí fi ṣe pàtàkì. Proof of work ni ó jẹ́ kí ṣíṣe àtúnkọ ìtàn Zcash gbowó. Gbogbo Búlọ́ọ̀kù gbọ́dọ̀ ní ojútùú Equihash tó bófin mu, àwọn nódù sì ń tẹ̀lé chain tó bófin mu tí iṣẹ́ àkójọpọ̀ rẹ̀ pọ̀ jù. Àṣàyàn àlọ náà tún pinnu irú ohun èlò wo ló lè ṣe mining, ìdí nìyẹn tí Equihash fi wà ní àárín ọ̀kan lára àwọn àríyànjiyàn tó tóbi jù lọ láàárín àwùjọ.

## Ní ṣókí

- **Ohun tí ó jẹ́:** proof of work tí ó nílò ìrántí púpọ̀, tí ó dá lórí ìṣòro ọjọ́ ìbí tí a ṣàkópọ̀ ([Biryukov àti Khovratovich, 2016](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf)).
- **Ẹ̀dà Zcash:** n = 200 àti k = 9 lórí Mainnet àti Testnet. Ojútùú kan ni àwọn ipò 512 nínú àkójọ àwọn ọ̀rọ̀ 2,097,152 tí ọ̀kọ̀ọ̀kan jẹ́ bit 200, tí a ṣẹ̀dá pẹ̀lú BLAKE2b láti inú akọlé Búlọ́ọ̀kù.
- **A ṣe é ní ọ̀nà àìdọ́gba:** àwọn olùyánjú láti inú ìdíje miner 2016 ti Zcash nílò ó kéré tán 144 MiB ti RAM láti rí fẹ́rẹ̀ẹ́ gbogbo àwọn ojútùú, ìṣiṣẹ́ kan sì máa ń rí nǹkan bí ojútùú 1.88 ní ìpíndọ́gba. Nódù kan máa ń ṣàyẹ̀wò ojútùú nípa ṣíṣírò àwọn ọ̀rọ̀ 512 padà.
- **Àyẹ̀wò Búlọ́ọ̀kù:** ojútùú tó jẹ́ bááítì 1,344 wọ inú akọlé Búlọ́ọ̀kù, hash SHA-256d ti gbogbo akọlé náà sì gbọ́dọ̀ dọ́gba tàbí kéré ju target tí a fi koodu sínú `nBits`.
- **Ìṣòro:** a tún ṣe ìṣírò rẹ̀ lẹ́yìn gbogbo Búlọ́ọ̀kù. Láti ìgbà [NU7](./NU7.md), ète rẹ̀ ni Búlọ́ọ̀kù kan ní gbogbo ìṣẹ́jú-àáyá 25, ó sì ń lo àárín ìṣírò àwọn Búlọ́ọ̀kù 102 tó kọjá.
- **ASICs:** ohun èlò mining Equihash dé ní 2018. Ìgbìmọ̀ àwùjọ kan tí Zcash Foundation ṣètò lẹ́yìn náà dìbò pé kí a má ṣe fi ìdènà ASIC ṣe pàtàkì, Zcash kò sì yí proof of work rẹ̀ padà rí.
- **Ohun tó ń bọ̀:** [Crosslink](./Crosslink_Protocol.md), àbá láti ọ̀dọ̀ Shielded Labs, yóò fi finality proof-of-stake kún un, ṣùgbọ́n yóò pa proof-of-work mining mọ́. Kò ṣiṣẹ́ lórí Mainnet.

## Àpèjúwe ojú inú

Fojú inú wo pé wọ́n fún ọ ní káàdì tó tó mílíọ̀nù méjì, tí ọ̀kọ̀ọ̀kan ní àwòrán àmì 200 àìròtẹ́lẹ̀ tí ó sinmi lórí Búlọ́ọ̀kù tí o fẹ́ ṣe mining. Iṣẹ́ rẹ ni láti rí káàdì 512 tí àwọn àwòrán àmì wọn yóò fagilé ara wọn pátápátá nígbà tí o bá kó wọn jọ. Ọ̀nà tó ṣeé ṣe ni láti ṣiṣẹ́ ní ìpele: kọ́kọ́ so àwọn káàdì tí àmì àkọ́kọ́ 20 wọn bá dọ́gba pọ̀, lẹ́yìn náà so àwọn méjìméjì wọ̀nyẹn pọ̀ nípa àmì 20 tó tẹ̀lé, bẹ́ẹ̀ bẹ́ẹ̀ lọ, ìpele mẹ́sàn-án lápapọ̀. O nílò tábìlì ńlá gan-an láti tẹ káàdì náà sórí, tábìlì náà sì ni ìrántí. Ẹni tó ń ṣàyẹ̀wò ìdáhùn rẹ kò nílò tábìlì rárá: o fún un ní nọ́ńbà káàdì 512, ó tún tẹ àwọn káàdì wọ̀nyẹn nìkan jáde, ó sì ṣàyẹ̀wò pé àwọn àwòrán àmì náà fagilé ara wọn àti pé a ṣe àwọn méjìméjì náà ní ìtòlẹ́sẹẹsẹ tó tọ́.

## Bí miner ṣe ń rí ojútùú

Àwọn òfin wà ní apá 7.7.1 àti 5.4.1.11 ti [protocol specification](https://zips.z.cash/protocol/protocol.pdf).

1. **Gba akọlé láìsí ojútùú.** Ìwọlé ni ẹ̀dà Búlọ́ọ̀kù, hash Búlọ́ọ̀kù tó ṣáájú, gbòngbò Merkle, hash commitment Búlọ́ọ̀kù, àkókò, `nBits` àti nonce tó jẹ́ bááítì 32.
2. **Ṣẹ̀dá àkójọ náà.** A lo BLAKE2b, tí a sọ di ti ara ẹni pẹ̀lú `ZcashPoW` àti iye n àti k, sí ìwọlé yẹn pẹ̀lú counter kan. Ìpè kọ̀ọ̀kan máa ń fúnni ní bááítì 50, èyí tó jẹ́ ọ̀rọ̀ bit 200 méjì, nítorí náà ìpè 1,048,576 máa ń ṣe gbogbo àkójọ àwọn ọ̀rọ̀ 2,097,152.
3. **Wá ojútùú inú rẹ̀.** Rí àwọn ipò ọ̀tọ̀ọ̀tọ̀ 512 nínú àkójọ tí XOR àwọn ọ̀rọ̀ wọn jẹ́ òdo. Equihash tún fi àwọn òfin tí a ń pè ní ìsopọ̀ algorithm kún un: nínú ojútùú náà, gbogbo ẹgbẹ́ tí a tò sí ìlà kan ti àwọn ọ̀rọ̀ 2, 4, 8 àti bẹ́ẹ̀ bẹ́ẹ̀ lọ títí dé 256 gbọ́dọ̀ ti ní XOR tó bẹ̀rẹ̀ pẹ̀lú bit òdo 20, 40, 60 àti bẹ́ẹ̀ bẹ́ẹ̀ lọ títí dé 160, àwọn ìdajì méjì ti gbogbo ẹgbẹ́ sì gbọ́dọ̀ wà ní ìtòlẹ́sẹẹsẹ tí a ti pinnu. Àwọn apẹ̀ṣẹ̀ náà fi àwọn òfin wọ̀nyí kún un kí àwọn ọ̀nà mìíràn má lè tètè ṣe ọ̀pọ̀ ojútùú àfikún láti inú àkójọ kan náà, àti kí a má lè fi àkójọ ipò kan náà ránṣẹ́ lẹ́ẹ̀kan sí i ní ìtòlẹ́sẹẹsẹ mìíràn.
4. **Di i sínú kódù.** A kọ ipò kọ̀ọ̀kan sí nọ́ńbà bit 21. 512 ìlọ́po 21 bit jẹ́ bááítì 1,344.
5. **Dán án wò lòdì sí ìṣòro.** Fi ojútùú náà sínú akọlé, kí o sì ṣe hash gbogbo akọlé náà pẹ̀lú SHA-256d. Bí àbájáde bá dọ́gba tàbí kéré ju target lọ, Búlọ́ọ̀kù náà kọjá àyẹ̀wò proof-of-work. Bí kò bá rí bẹ́ẹ̀, yí nonce padà, kí o sì tún bẹ̀rẹ̀. Ìṣiṣẹ́ kọ̀ọ̀kan máa ń rí ojútùú tó bófin mu 1.88 ní ìpíndọ́gba ([Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis)), ọ̀kọ̀ọ̀kan sì máa ń dán án wò lòdì sí target lọ́tọ̀.

## Ibi tí ojútùú wà nínú Búlọ́ọ̀kù

Akọlé Búlọ́ọ̀kù Zcash tẹ̀lé ìṣètò Bitcoin, pẹ̀lú pápá commitment àfikún kan, nonce tó tóbi sí i àti ojútùú Equihash tí a fi kún un (ìlànà ìlànà, apá 7.6).

| Pápá | Bááítì | Ohun tó wà nínú rẹ̀ |
|---|---|---|
| `nVersion` | 4 | Ẹ̀dà Búlọ́ọ̀kù, tó jẹ́ 4 lọ́wọ́lọ́wọ́ |
| `hashPrevBlock` | 32 | Hash SHA-256d ti akọlé Búlọ́ọ̀kù tó ṣáájú |
| `hashMerkleRoot` | 32 | Gbòngbò Merkle àwọn ìṣípò owó inú Búlọ́ọ̀kù |
| `hashBlockCommitments` | 32 | Láti ìgbà NU5, hash ti gbòngbò ìtàn chain àti gbòngbò dátà ìfọwọ́sí àwọn ìṣípò owó ([ZIP 244](https://zips.z.cash/zip-0244)); àwọn ìmúdójúìwọ̀n àtijọ́ lo pápá yìí fún àwọn gbòngbò mìíràn |
| `nTime` | 4 | Àmì àkókò, ní Unix time |
| `nBits` | 4 | Target ní ìrísí kúkúrú, irú ìṣètò kan náà bíi Bitcoin |
| `nNonce` | 32 | Pápá òmìnira tí miner ń yí padà láàárín àwọn ìgbìyànjú (bááítì 4 ní Bitcoin) |
| `solutionSize` | 3 | Ó máa ń jẹ́ 1,344 nígbà gbogbo |
| `solution` | 1,344 | Ojútùú Equihash |

Èyí jẹ́ bááítì 1,487 fún akọlé kọ̀ọ̀kan. Pápá ìwọ̀n gbọ́dọ̀ lo kódù tó kúkúrú jù lọ tó ṣeé ṣe. Ìlànà náà ṣàlàyé ìdí rẹ̀: bí bẹ́ẹ̀ kọ́, miner lè dán ọ̀pọ̀ kódù fún ojútùú kan náà wò lòdì sí target dípò ẹyọ kan.

## Ìdí tí yíyanjú fi nílò ìrántí ṣùgbọ́n àyẹ̀wò kò nílò rẹ̀

- **Yíyanjú.** Ọ̀nà ìpele sí ìpele (algorithm Wagner) máa ń pa gbogbo àkójọ náà mọ́ sínú ìrántí, pẹ̀lú àwọn àkópọ̀ tí ó ń ṣe, ó sì máa ń tò wọ́n ní gbogbo ìpele. Ìtúpalẹ̀ [Openwall tí](https://www.openwall.com/articles/Zcash-Equihash-Analysis) tẹ̀ jáde ní November 2016, tí ilé-iṣẹ́ Zcash san owó rẹ̀, rí i pé àwọn olùyánjú tí a fi sí ìdíje Zcash[open-source miner challenge](https://zodl.com/open-source-miner-winners/) nílò ó kéré tán MiB 144 láti rí fẹ́rẹ̀ẹ́ gbogbo ojútùú lọ́nà tó gbéṣẹ́, àti pé ẹ̀dà tí a dín sí MiB 128 ṣì lè rí 97% nínú wọn.
- **Àyẹ̀wò.** Nódù kan tún ṣe ìṣírò àwọn ọ̀rọ̀ 512 tí ojútùú náà tọ́ka sí nìkan, ó sì ṣàyẹ̀wò XOR àti àwọn òfin ìtòlẹ́sẹẹsẹ. Ìwé Equihash pè ìjẹ́rìí náà ní “…lẹ́sẹ̀kẹsẹ̀”, nítorí pé hash kan ṣoṣo ni ó nílò fún ọ̀rọ̀ kọ̀ọ̀kan nínú ojútùú náà: 512 fún Zcash.
- **Ìrántí púpọ̀ sí i kì í ṣe iyára púpọ̀ sí i.** Lókè ìwọ̀n kékeré tó yẹ, ìrántí àfikún wúlò díẹ̀ nìkan, pàápàá jù lọ nípa jíjẹ́ kí ẹ̀rọ lè ṣiṣẹ́ ọ̀pọ̀ olùyánjú lẹ́ẹ̀kan náà (Openwall).
- **Ọgbọ́n ìṣirò, kì í ṣe ẹ̀rí.** Àwọn apẹ̀ṣẹ̀ Equihash sọ pé lílo ìrántí díẹ̀ sí i máa ń gba ìṣirò púpọ̀ sí i. Àkọsílẹ̀ [2017](https://doi.org/10.1145/3140649.3140652) láti ọ̀dọ̀ Leo Alcock àti Ling Ren tọ́ka sí pé a kò mọ ààlà ìṣòwò yìí, ó sọ pé àbájáde ìwádìí wọn kò fi ewu kankan hàn lẹ́sẹ̀kẹsẹ̀, ó sì parí pé ó yẹ kí a ka Equihash sí ètò ọgbọ́n ìṣirò tí kò ní ìdánilójú ààbò tí a ti fi ẹ̀rí ìṣirò múlẹ̀.

## Ìṣòro àti àkókò àwọn Búlọ́ọ̀kù

Láìdà bíi Bitcoin, Zcash tún ń ṣe target, àti nítorí náà ìṣòro, lẹ́yìn gbogbo Búlọ́ọ̀kù. Òfin náà dá lórí DigiShield v3/v4, pẹ̀lú àwọn ìrọ̀rùn (ìlànà ìlànà, apá 7.7.3):

1. Gba àárín target ti àwọn Búlọ́ọ̀kù 102 tó kọjá (17 ṣáájú NU7).
2. Wọn bí àkókò tí àwọn Búlọ́ọ̀kù wọ̀nyẹn fi gbà, ní lílo àárín timestamp ti àwọn Búlọ́ọ̀kù 11 ní ìpẹ̀kun méjèèjì àkókò ìwọ̀n náà dípò timestamp kan ṣoṣo.
3. Dín ìyàtọ̀ kù sí àkókò tí a retí: ìdámẹ́rin rẹ̀ péré ni ó kà.
4. Fi àbájáde náà mọ́ ààlà tó wà láàárín 84% àti 132% àkókò tí a retí. Nítorí náà, target tuntun kò lè kéré sí target àárín ní ju 16% lọ, bẹ́ẹ̀ ni kò lè tóbi sí i ní ju 32% lọ.
5. Ṣe àtúnwọ̀n target àárín náà pẹ̀lú àkókò tí a wọn ní ìpíndọ́gba sí àkókò tí a retí, láìkọjá target tó rọrùn jù tí àwọn òfin gbà.

Àkókò tí a retí láàárín àwọn Búlọ́ọ̀kù ti yí padà lẹ́ẹ̀mejì:

| Láti ìgbà | Àárín àkókò tí a fojúsùn | Àkókò ìwọ̀n ìpíndọ́gba |
|---|---|---|
| Ìbẹ̀rẹ̀, October 2016 | ìṣẹ́jú-àáyá 150 | Búlọ́ọ̀kù 17 (ìṣẹ́jú-àáyá 2,550) |
| [Blossom](./Blossom.md), Búlọ́ọ̀kù 653,600, December 2019 ([ZIP 208](https://zips.z.cash/zip-0208)) | ìṣẹ́jú-àáyá 75 | Búlọ́ọ̀kù 17 (ìṣẹ́jú-àáyá 1,275) |
| [NU7](./NU7.md), Búlọ́ọ̀kù 3,543,405, November 2026 ([ZIP 218](https://zips.z.cash/zip-0218)) | ìṣẹ́jú-àáyá 25 | Búlọ́ọ̀kù 102 (ìṣẹ́jú-àáyá 2,550) |

[ZIP 218](https://zips.z.cash/zip-0218) gbé àkókò ìwọ̀n náà sókè sí Búlọ́ọ̀kù 102 kí a lè tún mú ìṣòro rọra yí padà lórí ìṣẹ́jú-àáyá 2,550 ti àkókò gidi, gẹ́gẹ́ bí ó ti rí ní ìbẹ̀rẹ̀. Ó fúnni ní ìdí méjì: kí àwọn ìkọlù tí ń ṣàkóso ìṣòro má bàa rọrùn sí i, àti láti dín ìyípadà kúkúrú nínú àkókò Búlọ́ọ̀kù kù.

Àwọn òfin mìíràn tó ṣe pàtàkì sí àwọn miners:

- **Àwọn timestamp:** àkókò Búlọ́ọ̀kù gbọ́dọ̀ tẹ̀lé àárín àkókò àwọn Búlọ́ọ̀kù 11 tó ṣáájú, kò sì gbọdọ̀ ju ìṣẹ́jú 90 lẹ́yìn rẹ̀ lọ. Àwọn nódù tún kọ àwọn Búlọ́ọ̀kù tí ọjọ́ wọn bá ju wákàtí méjì lọ síwájú aago tiwọn.
- **Testnet nìkan:** a lè ṣe mining fún Búlọ́ọ̀kù Testnet kan pẹ̀lú ìṣòro tó kéré jù tí àkókò rẹ̀ bá ju ìṣẹ́jú-àáyá 450 lẹ́yìn ti Búlọ́ọ̀kù tó ṣáájú lọ. Mainnet kò ní irú òfin bẹ́ẹ̀.
- **Chain tó dára jù:** Búlọ́ọ̀kù kọ̀ọ̀kan ń kà sí iṣẹ́ ní ìbámu òdì sí target rẹ̀, àwọn nódù sì ń tẹ̀lé chain tó bófin mu tí iṣẹ́ àpapọ̀ rẹ̀ pọ̀ jù.

## Mining ní iṣẹ́ ojoojúmọ́

- **Púùlù** ń bá àwọn miners sọ̀rọ̀ nípa ẹ̀dà Zcash ti ìlànà Stratum, [ZIP 301](https://zips.z.cash/zip-0301). Púùlù náà ló yan apá àkọ́kọ́ ti nonce bááítì 32 fún ìsopọ̀ kọ̀ọ̀kan, kí àwọn miners má bàa tún iṣẹ́ ara wọn ṣe, miner náà sì ń yí èyí tó kù padà. Púùlù náà ń fi target ránṣẹ́ pẹ̀lú `mining.set_target`, miner náà sì ń fi gbogbo ojútùú tó pé fún un ránṣẹ́ pẹ̀lú `mining.submit`. Àwọn ìfiránṣẹ́ wọ̀nyí ni shares tí Púùlù ń ka nígbà tí ó bá ń san owó fún àwọn miners.
- **Hashrate** ni iye ojútùú fún ìṣẹ́jú-àáyá (Sol/s) àti àwọn ìlọ́po rẹ̀, bíi kSol/s. A kò lè fi wé iye hash fún ìṣẹ́jú-àáyá tí àwọn owó SHA-256 ń lò.
- **Ohun èlò:** GPUs àti CPUs ṣì lè ṣiṣẹ́ àwọn olùyánjú Equihash, ṣùgbọ́n wọ́n ń díje pẹ̀lú ASICs Equihash lórí Nẹ́tíwọ́ọ̀kì kan náà. Ìtọ́sọ́nà Mining [Zcash](/using-zcash/zcash-mining-guide) sọ nípa ohun èlò, Púùlù àti èrè.

## ASICs àti àríyànjiyàn 2018

- **April 2016:** àpilẹ̀kọ [Why Equihash?](https://zodl.com/why-equihash/) ti Ilé-iṣẹ́ Zcash sọ pé ó rò pé ASICs tó ní iye tó yẹ kò ṣeé ṣe “…ní ọjọ́ iwájú tí a lè rí”, àti pé ó lè tún proof of work padà bí ó bá rí àṣìṣe kan nínú Equihash.
- **November 2016:** ìtúpalẹ̀ [Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) sọ pé Equihash nílò ìrántí púpọ̀, ṣùgbọ́n kì í nílò kí ìrántí ṣiṣẹ́ ní ìtòlẹ́sẹẹsẹ kan ṣoṣo, ó sì retí pé àwọn ohun èlò mining pàtó yóò farahàn “…bí/tí ìwúrí tó pé bá wà.”
- **May 2018:** Bitmain [](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash) Antminer Z9 mini, ASIC fún Equihash, tó yẹ kí ó bẹ̀rẹ̀ sí í kó ní June. [Zcash Foundation](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/) sọ pé yóò ṣe ìwádìí ìdènà ASIC, yóò sì pèsè ZIP bí ó bá rí i pé ó yẹ. Ilé-iṣẹ́ Zcash[](https://zodl.com/zcash-company-statement-on-asics/) pé kò ní gbèjà èrò ìmọ̀-ẹ̀rọ kankan nígbà tí ó ń kó Overwinter àti Sapling, ṣùgbọ́n yóò gbé ìmúdójúìwọ̀n kan yẹ̀ wò bí ó bá la ìlànà ZIP kọjá.
- **June 2018:** ní Zcon0 ní Montreal, ìgbìmọ̀ Ìṣàkóso àwùjọ kan tí Zcash Foundation ṣètò dìbò 45 láti 19 lòdì sí fífi ìdènà ASIC ṣe pàtàkì, àti 38 láti 26 fún ṣíṣe ìwádìí àwọn àṣàyàn ìgbà pípẹ́ ([CoinDesk](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)).
- **Àbájáde:** kò sí ìyípadà. Ìlànà ìlànà tó wà lọ́wọ́lọ́wọ́ ṣì sọ n = 200 àti k = 9. Àwọn owó mìíràn tí wọ́n tún lo àwọn pàrámítà Zcash ṣe àṣàyàn tiwọn: Bitcoin Gold, fún àpẹẹrẹ, [](https://www.bitcoingold.org/equihash-btg-our-new-pow-algorithm/) ní June 2018 pé yóò yí sí Equihash pẹ̀lú n = 144 àti k = 5.

## Ọjọ́ iwájú Equihash àti Zcash

- **NU7 kò fọwọ́ kan àlọ náà.** Fún àwọn miners, ó yí àárín àkókò àwọn Búlọ́ọ̀kù, àkókò ìwọ̀n ìpíndọ́gba, owó ẹ̀san Búlọ́ọ̀kù àti bí a ṣe pín owó nẹ́tíwọ́ọ̀kì padà. Àwọn pàrámítà Equihash dúró bákan náà.
- **Crosslink ṣì ń lo mining.** FAQ Shielded Labs[Crosslink](https://shieldedlabs.net/crosslink-faq/) sọ pé Zcash “…ṣì jẹ́ blockchain Proof-of-Work” gẹ́gẹ́ bí àpẹrẹ rẹ̀: àwọn miners ṣì ń ṣe àwọn Búlọ́ọ̀kù, àwọn finalizers tí ZEC tí a fi sínú staking ṣe àtìlẹ́yìn fún wọn sì ń fi ìpele finality kún un lẹ́gbẹ̀ẹ́ wọn. Crosslink ṣì jẹ́ àbá. Yóò nílò ZIP àti àtìlẹ́yìn tó lágbára láti ọ̀dọ̀ àwùjọ àti àwọn tó ní owó náà kí ó tó lè di apá kan ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì.

## Àṣìṣe tó wọ́pọ̀

- **“…jẹ́ iṣẹ́ hash.”** Equihash jẹ́ àlọ proof-of-work. Ó ń lo BLAKE2b láti kọ àkójọ rẹ̀, àyẹ̀wò ìṣòro ìkẹyìn náà sì ń lo SHA-256d.
- **“…kò ṣeé ṣe mining rẹ̀ pẹ̀lú ASICs.”** Equihash Ṣeé ṣe. Wọ́n ti ń ta ASICs Equihash láti 2018.
- **“RAM púpọ̀ sí i túmọ̀ sí hashrate púpọ̀ sí i.”** Ó jẹ́ òtítọ́ títí dé iye tí olùyánjú nílò. Lẹ́yìn náà, ìrántí àfikún máa ń jẹ́ kí o ṣiṣẹ́ ọ̀pọ̀ ẹ̀dà olùyánjú.
- **“Sol/s bá H/s dọ́gba.”** Rárá. Sol/s ń ka ojútùú Equihash, ìṣiṣẹ́ olùyánjú kan sì máa ń rí nǹkan bí méjì.
- **“NU7 yí algorithm mining padà.”** Rárá. Àtúnṣe ìṣòro dín iṣẹ́ tó yẹ fún Búlọ́ọ̀kù kọ̀ọ̀kan kù kí a lè dé Búlọ́ọ̀kù ìṣẹ́jú-àáyá 25, ṣùgbọ́n àwọn miners ṣì ń yanjú àlọ kan náà.
- **“Crosslink yóò rọ́pò àwọn miners.”** Kì í ṣe gẹ́gẹ́ bí àwọn apẹ̀ṣẹ̀ rẹ̀ ṣe sọ. Ó fi finality kún un lórí proof of work.

## Àlàyé ọ̀rọ̀

| Ọ̀rọ̀ | Ìtumọ̀ rẹ̀ ní èdè lásán |
|---|---|
| Proof of work (PoW) | Àlọ kan tó gba owó púpọ̀ láti yanjú, ṣùgbọ́n tó rọrùn láti ṣàyẹ̀wò, tí a ń lò láti pinnu ẹni tó máa fi Búlọ́ọ̀kù tó tẹ̀lé kún un |
| Equihash | Proof of work tó nílò ìrántí púpọ̀ tí Zcash ń lò, pẹ̀lú n = 200 àti k = 9 |
| Ìṣòro ọjọ́ ìbí tí a ṣàkópọ̀ | Rírí ọ̀pọ̀ ọ̀rọ̀ nínú àkójọ kan tí XOR wọn jẹ́ òdo; ìṣòro ìṣirò tí a fi kọ Equihash |
| Algorithm Wagner | Ọ̀nà ìpele sí ìpele fún yíyanjú ìṣòro ọjọ́ ìbí tí a ṣàkópọ̀ |
| Ìsopọ̀ algorithm | Àwọn òfin Equihash àfikún tó fọwọ́ sí àwọn ojútùú tó ní ìrísí tí ọ̀nà ìpele sí ìpele máa ń ṣe |
| Nonce | Pápá akọlé bááítì 32 tí miner ń yí padà láàárín àwọn ìgbìyànjú |
| Target | Nọ́ńbà tí hash akọlé kò gbọdọ̀ kọjá; target tó kéré túmọ̀ sí ìṣòro tó ga jù |
| `nBits` | Kódù kékeré ti target tí a tọ́jú sínú akọlé Búlọ́ọ̀kù kọ̀ọ̀kan |
| Àárín target Búlọ́ọ̀kù | Àkókò àárín láàárín àwọn Búlọ́ọ̀kù tí ìṣòro ń lépa: ìṣẹ́jú-àáyá 25 láti ìgbà NU7 |
| Sol/s | Ojútùú fún ìṣẹ́jú-àáyá, ìwọ̀n hashrate Equihash |
| Stratum | Ìlànà tí Púùlù àti àwọn miners ń lò láti pín iṣẹ́ ([ZIP 301](https://zips.z.cash/zip-0301)) |
| ASIC | Chip tí a ṣe fún iṣẹ́ kan ṣoṣo, níbí fún yíyanjú Equihash |

## Àwọn ìbéèrè àti ìdáhùn

**Ǹjẹ́ Zcash ti yí proof of work rẹ̀ padà rí?** Rárá. Àwọn pàrámítà ti jẹ́ n = 200 àti k = 9 láti ìgbà ìbẹ̀rẹ̀. Blossom àti NU7 yí bí àwọn Búlọ́ọ̀kù ṣe máa ń dé padà, kì í ṣe àlọ náà.

**Kí nìdí tí akọlé Búlọ́ọ̀kù Zcash fi tóbi ju ti Bitcoin lọ gan-an?** Púpọ̀ jù lọ nítorí ojútùú Equihash tó jẹ́ bááítì 1,344, àti nonce bááítì 32 dípò bááítì 4.

**Kí nìdí tí a fi máa ń rí àwọn Búlọ́ọ̀kù Testnet nígbà míì láìsí iṣẹ́ púpọ̀?** Testnet fọwọ́ sí Búlọ́ọ̀kù tí ìṣòro rẹ̀ kéré jù bí àkókò rẹ̀ bá ju ìṣẹ́jú-àáyá 450 lẹ́yìn ti Búlọ́ọ̀kù tó ṣáájú lọ. Mainnet kò ṣe bẹ́ẹ̀.

**Ǹjẹ́ mo lè ṣe mining Zcash pẹ̀lú káàdì àwòrán?** O lè ṣiṣẹ́ olùyánjú GPU, ṣùgbọ́n o ń díje pẹ̀lú ASICs lórí Nẹ́tíwọ́ọ̀kì kan náà. Ka Ìtọ́sọ́nà Mining [Zcash](/using-zcash/zcash-mining-guide), kí o sì kọ́kọ́ ṣàyẹ̀wò èrè tó ṣeé rí.

**Ǹjẹ́ Equihash ní ipa lórí Àṣírí mi?** Rárá. Proof of work ń dáàbò bo ṣíṣe àwọn Búlọ́ọ̀kù. Ohun tí ìṣípò owó kan ṣí payá sinmi lórí àwọn Púùlù tí a dáàbò bò àti irú Àdírẹ́sì Kírípítò tí ó lò; wo [Who can see your Zcash payment](/start-here/who-can-see-your-zcash-payment).

## Dán òye rẹ wò

1. Ipò àkójọ mélòó ló wà nínú ojútùú Zcash Equihash, àti kí nìdí tí ìwọ̀n rẹ̀ fi jẹ́ bááítì 1,344?
2. Àyẹ̀wò méjì wo ni proof of work Búlọ́ọ̀kù gbọ́dọ̀ kọjá?
3. Kí nìdí tí NU7 fi gbé àkókò ìwọ̀n ìpíndọ́gba sókè láti Búlọ́ọ̀kù 17 sí 102?
4. Kí ni ìgbìmọ̀ àwùjọ June 2018 pinnu nípa ìdènà ASIC?

Àwọn ìdáhùn: (1) ipò 512, ọ̀kọ̀ọ̀kan bit 21, àti 512 × bit 21 = bááítì 1,344; (2) ojútùú náà gbọ́dọ̀ jẹ́ ojútùú Equihash tó bófin mu, hash SHA-256d ti gbogbo akọlé náà sì gbọ́dọ̀ dọ́gba tàbí kéré ju target lọ; (3) láti mú ìṣòro rọra yí padà lórí ìṣẹ́jú-àáyá 2,550 ní àárín àkókò ìṣẹ́jú-àáyá 25, kí ṣíṣàkóso ìṣòro má bàa rọrùn sí i, kí ìyípadà àkókò Búlọ́ọ̀kù sì dín kù; (4) ó dìbò 45 láti 19 lòdì sí fífi ìdènà ASIC ṣe pàtàkì, Zcash sì pa Equihash mọ́.

### Àwọn orísun

[Equihash: Asymmetric Proof-of-Work Based on the Generalized Birthday Problem (NDSS 2016)](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf), ẹ̀dà kíkún lórí [Cryptology ePrint Archive](https://eprint.iacr.org/2015/946)

Ìlànà Ìlànà [Zcash, apá 7.6 àti 7.7](https://zips.z.cash/protocol/protocol.pdf)

[ZIP 301: Ìlànà Zcash Stratum](https://zips.z.cash/zip-0301)

[ZIP 208: Àárín Àkókò Target Búlọ́ọ̀kù Kúkúrú](https://zips.z.cash/zip-0208)

[ZIP 218: Àárín Àkókò Target Búlọ́ọ̀kù Ìṣẹ́jú-àáyá 25](https://zips.z.cash/zip-0218)

[Ìtúsílẹ̀ Alpha Tuntun: Equihash àti Ẹ̀bùn Olùdásílẹ̀ (April 2016)](https://zodl.com/new-alpha-release-equihash-and-founders-reward/)

[Why Equihash? (April 2016)](https://zodl.com/why-equihash/)

Ìtúpalẹ̀ [lílo Zcash fún ètò proof-of-work Equihash (Openwall, November 2016)](https://www.openwall.com/articles/Zcash-Equihash-Analysis)

[Ìkéde Àwọn Olùborí Ìdíje Miner Orísun-Ṣíṣí (December 2016)](https://zodl.com/open-source-miner-winners/)

[Àkọsílẹ̀ Nípa Ààbò Equihash (2017)](https://doi.org/10.1145/3140649.3140652)

[ASIC Crypto Tuntun Jù Lọ ti Bitmain Lè Ṣe Mining Zcash (CoinDesk, May 2018)](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash)

[Ipa Zcash Foundation Nínú Àríyànjiyàn Ìdènà ASIC ti Zcash (May 2018, tí a fi pamọ́)](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/)

[Gbólóhùn Ilé-iṣẹ́ Zcash Nípa ASICs (May 2018)](https://zodl.com/zcash-company-statement-on-asics/)

[Àwọn Dìbò Zcash Lòdì sí Ìdènà ASIC, Èyí Tó Ṣe Àǹfààní Fún Àwọn Miner Ńlá (CoinDesk, June 2018)](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)

[FAQ Crosslink (Shielded Labs)](https://shieldedlabs.net/crosslink-faq/)

## Àwọn ojúewé tó jọmọ́

| Ojúewé | Ìdí tí ó fi jọmọ́ |
|---|---|
| Ìtọ́sọ́nà Mining [Zcash](/using-zcash/zcash-mining-guide) | bí a ṣe ń tọ́ ohun èlò mining sí Púùlù |
| [Zcash](/using-zcash/zcash-mining-pools) | àwọn Púùlù tó gba àwọn miners Equihash |
| [NU7](./NU7.md) | ìmúdójúìwọ̀n tó mú àárín àkókò àwọn Búlọ́ọ̀kù di ìṣẹ́jú-àáyá 25 |
| [Blossom](./Blossom.md) | ìmúdójúìwọ̀n tó mú àárín àkókò àwọn Búlọ́ọ̀kù yí padà láti ìṣẹ́jú-àáyá 150 sí 75 |
| [Kí Ni Àwọn Búlọ́ọ̀kù Ìṣẹ́jú-àáyá 25 Yí Padà Gan-an](/research/what-25-second-blocks-actually-change) | àkókò ìṣòro àti àwọn Búlọ́ọ̀kù tí kò di apá chain lẹ́yìn NU7 |
| [CrosslinkÌlànà](./Crosslink_Protocol.md) | ìpele finality tí a dábàá, tó máa wà lẹ́gbẹ̀ẹ́ proof of work |
| [Àwọn Iṣẹ́ Hash](/zero-to-zero-knowledge/hash-functions) | BLAKE2b, SHA-256 àti àwọn iṣẹ́ hash mìíràn tó wà lẹ́yìn Zcash |
