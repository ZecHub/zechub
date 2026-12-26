<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-ewé"/>
</a>

# Crosslink Protocol

Crosslink jẹ́ àwòrán ìmọ̀ràn fún ìpele tó kàn ti Ìfohùnṣọ̀kan Zcash: àdàpọ̀ Proof-of-Work (PoW) àti Proof-of-Stake (PoS). Àwọn miner ń bá a lọ láti ṣe àwọn Búlọ́ọ̀kù, ẹgbẹ́ àwọn olùfọwọ́sí tí wọ́n fi owó sí staking sì ń fi ìpele kejì kún un tó ń mú kí àwọn Búlọ́ọ̀kù di ìkẹyìn. Shielded Labs ló ń ṣe é.

> **Ipò:** Crosslink jẹ́ àbá. Kò ṣiṣẹ́ lórí mainnet Zcash, yóò sì ní láti kọ́kọ́ gba ìlànà Ìṣàkóso boṣewa Zcash kọjá. Ó ń ṣiṣẹ́ lónìí lórí Shielded Labs' Feature Net, Nẹ́tíwọ́ọ̀kì ìdánwò gbogbogbòò kan.

## Ní ṣókí

| | |
|---|---|
| **Kí ni ó jẹ́** | Àwòrán PoW/PoS àdàpọ̀ tó so PoW pọ̀ mọ́ ìlànà Byzantine Fault Tolerance (BFT) |
| **Ìdánilójú pàtàkì** | Ìkẹyìn tí a fìdí rẹ̀ múlẹ̀, níwọ̀n ìgbà tí PoW tàbí PoS ṣì ní ààbò |
| **Àkọsílẹ̀ méjì** | Àkọsílẹ̀ tí a ti fìdí rẹ̀ múlẹ̀ (`LOG_fin`) àti àkọsílẹ̀ tó ní ìdádúró kékeré (`LOG_ba`) |
| **Ìgbésẹ̀ ààbò** | Safety Mode dá ìgbòkègbodò ọrọ̀-ajé dúró bí ìkẹyìn bá sún sẹ́yìn jù |
| **Pípín ẹ̀bùn (àbá lọ́wọ́lọ́wọ́)** | 40% fún àwọn miner / 40% fún PoS (36% fún àwọn tó ń ṣe staking, 4% fún àwọn finalizer) / 20% fún Dev Fund |
| **Ta ló ń kọ́ ọ** | Shielded Labs, pẹ̀lú àwọn alábàáṣiṣẹ́ bíi ZODL |
| **Ibi tí ó ti ń ṣiṣẹ́** | Crosslink Feature Net (Nẹ́tíwọ́ọ̀kì ìdánwò) |

## Ìdí tí a fi yan àwòrán àdàpọ̀

- **Ìgbẹ́kẹ̀lé díẹ̀ sí ohun èlò mining.** Staking ń jẹ́ kí àwọn tó ní owó púpọ̀ sí i lè ṣèrànwọ́ láti dáàbò bo Nẹ́tíwọ́ọ̀kì, dípò àwọn olùṣiṣẹ́ ASIC àkànṣe nìkan.
- **Ààbò tó lágbára sí i.** Àwọn olùfọwọ́sí tó ti fi owó sí staking ń fi ààbò kún un lọ́wọ́ ṣíṣe àtúnṣètò chain àti ìkọlù 51%.
- **Lílo agbára tó dín kù.** Apá kan ti ààbò ń yí láti ìṣirò sí owó tí a fi sí staking.
- **Ọ̀nà ìyípadà díẹ̀díẹ̀.** Àdàpọ̀ jẹ́ ìgbésẹ̀ àkọ́kọ́ sí PoS mímọ́. Ó jẹ́ kí mining àti staking ṣiṣẹ́ pọ̀, ó sì ń dín ewu kù bí owó àwọn olùfọwọ́sí àti ìgbẹ́kẹ̀lé ṣe ń pọ̀ sí i. Ethereum ti lo ọ̀nà tó jọ èyí ní iṣẹ́ gidi.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Bí ó ṣe ń ṣiṣẹ́

Crosslink fún Zcash ní ojú ìwòye méjì lórí chain kan náà:

- **Àkọsílẹ̀ tí a ti fìdí rẹ̀ múlẹ̀ (`LOG_fin`).** Ní kété tí Búlọ́ọ̀kù bá wọ inú rẹ̀, a kò ní yí i padà, níwọ̀n ìgbà tí ìlànà BFT tàbí chain PoW bá ṣì ní ààbò. Ó ń bá a lọ láàyè kódà nígbà tí Nẹ́tíwọ́ọ̀kì pín sí apá ọ̀tọ̀ọ̀tọ̀, pẹ̀lú ìdádúró tó ju ìlọ́po méjì ti blockchain Zcash lọ fún ìmúdájú tó dọ́gba.
- **Àkọsílẹ̀ tó ní ìdádúró kékeré (`LOG_ba`).** Ojú ìwòye yíyára. Kò ju àwọn Búlọ́ọ̀kù *L* lọ ni ó fi ń gùn ju àkọsílẹ̀ tí a ti fìdí rẹ̀ múlẹ̀ lọ, ààbò àti ìdádúró rẹ̀ kò sì burú ju ti Zcash lọ lónìí. Nínú àwòrán Crosslink 2* tí a mú rọrùn, ó jẹ́ chain PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Àwọn finalizer.** Àwọn olùfọwọ́sí tí a ń pè ní finalizer ń fọwọ́ sí àwọn Búlọ́ọ̀kù ní ìbámu pẹ̀lú ZEC tí a fi sí staking. Àwọn tó ń ṣe staking ń fi owó lé finalizer lọ́wọ́, àwọn finalizer tó ní owó staking jù lọ sì ń dìbò láti fìdí àwọn Búlọ́ọ̀kù múlẹ̀. Àwọn ìwé àtijọ́ ń pè wọ́n ní notary. Àwọn ìpele àkọ́kọ́ máa ń lo àkójọpọ̀ tí a ti pinnu tẹ́lẹ̀, àwọn ìpele tó tẹ̀ lé e yóò sì yan wọn nípasẹ̀ owó staking.

**Crosslink 2.** Àwòrán rọrùn yìí so àwọn olùdábàá BFT pọ̀ mọ́ àwọn miner. Èyí túmọ̀ sí pé ìyípadà sí ìṣètò kò pọ̀, ó sì jẹ́ kí ó ṣeé ṣe láti lo ìpele BFT “dummy”, èyí tó mú kí ṣíṣe àpẹẹrẹ àti gbígbé e sí iṣẹ́ rọrùn.

### Safety Mode

Bí àkọsílẹ̀ tí a ti fìdí rẹ̀ múlẹ̀ bá sẹ́yìn àkọsílẹ̀ tó ní ìdádúró kékeré ní àwọn Búlọ́ọ̀kù tó ju *L* lọ, Crosslink yóò wọ **Safety Mode**. Ṣíṣe àwọn Búlọ́ọ̀kù PoW yóò tẹ̀ síwájú, nítorí náà ààbò ìpìlẹ̀ dúró, ṣùgbọ́n ìgbòkègbodò ọrọ̀-ajé yóò dúró títí ìkẹyìn yóò fi bá a mu. Èyí ń ṣọ́ra fún àkọsílẹ̀ yíyára láti sáré jìnnà sí ohun tí a ti fìdí rẹ̀ múlẹ̀, ó sì ń ṣètìlẹ́yìn fún ìmúpadàbọ̀ láti inú àwọn ìṣẹ̀lẹ̀ àrà ọ̀tọ̀ bí ìkọlù ńlá.

## Àpẹẹrẹ ìfiwéra

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Iṣẹ́ ìfiránṣẹ́ ẹrù ń fúnni ní ìwé méjì fún ìfiránṣẹ́ kan. **Àyẹ̀wò ìtọ́pinpin** máa ń hàn kíákíá, a sì máa ń tún un ṣe lẹ́ẹ̀kọ̀ọ̀kan. **Ìwé ẹ̀rí ìfiránṣẹ́ tí a fọwọ́ sí** máa ń dé lẹ́yìn náà, ṣùgbọ́n nígbà tí ó bá ti wà, kò sí ẹni tó ń jiyàn rẹ̀. Àkọsílẹ̀ tó ní ìdádúró kékeré ni àyẹ̀wò náà, àkọsílẹ̀ tí a ti fìdí rẹ̀ múlẹ̀ sì ni ìwé ẹ̀rí náà. Safety Mode ni ibi ìkójọ tí ó kọ̀ láti san owó ní ìbámu pẹ̀lú àyẹ̀wò nìkan nígbà tí àwọn ìwé ẹ̀rí tí a fọwọ́ sí kò tún dé.

## Ipò Crosslink

Crosslink ṣì jẹ́ àbá. Shielded Labs' [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) sọ pé yóò “ní láti gba ìlànà Ìṣàkóso boṣewa Zcash kọjá” kí ó tó lè ṣiṣẹ́ lórí mainnet.

Ohun tó wà lónìí ni **Feature Net**: Nẹ́tíwọ́ọ̀kì ìdánwò tí Shielded Labs ń ṣiṣẹ́, pẹ̀lú owó ìdánwò tirẹ̀, cTAZ, níbi tí ẹnikẹ́ni ti lè ṣe mining, staking àti ṣiṣẹ́ gẹ́gẹ́ bí finalizer. [Version 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), tí a tú síta ní ọjọ́ 1 Oṣù Kẹ̀wá 2026, bẹ̀rẹ̀ gẹ́gẹ́ bí proof-of-work lásán, ó sì tan Crosslink sí iṣẹ́ ní ìpele: staking bẹ̀rẹ̀ láti Búlọ́ọ̀kù 20,736, àkójọ àkọ́kọ́ àwọn finalizer ni a mú ní Búlọ́ọ̀kù 34,560, ìkẹyìn BFT sì bẹ̀rẹ̀ láti Búlọ́ọ̀kù 36,288. Àwọn ìtújáde tó tẹ̀ lé e ń ṣe Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì kan náà: [version 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) ní gíga PoW 55,296, [version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 Oṣù Kọkànlá 2026) ní gíga 165,000, àti [version 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 Oṣù Kọkànlá 2026) ní Búlọ́ọ̀kù 189,000. Àwọn ẹ̀dà [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 Oṣù Kọkànlá), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 Oṣù Kejìlá), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 Oṣù Kejìlá) àti [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 Oṣù Kejìlá 2026) tẹ̀ lé e lórí Nẹ́tíwọ́ọ̀kì kan náà láìsí àwọn gíga Ìmúdójúìwọ̀n tuntun, ọ̀kọ̀ọ̀kan sì lè bá àwọn nódù ẹ̀dà tó ṣáájú rẹ̀ sọ̀rọ̀. Ẹ̀dà 22 ń ṣe Ìmúdójúìwọ̀n ibi ìpamọ́ dátà nódù ní ìgbà àkọ́kọ́ tó bẹ̀rẹ̀, nítorí náà ṣe àfọ̀mọ́ra dátà kí o tó ṣe àtúnṣe. Ó dúró ní Búlọ́ọ̀kù 342,376, ní nǹkan bí ọjọ́ 7 Oṣù Kìíní 2027. Láti [version 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16) bẹ̀rẹ̀, ẹ̀dà kọ̀ọ̀kan máa ń dá iṣẹ́ dúró ní ọ̀sẹ̀ méjì lẹ́yìn tí wọ́n bá tú u síta, nítorí náà máa lo [ẹ̀dà tuntun jùlọ](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest) ní gbogbo ìgbà.

Àwọn nǹkan díẹ̀ lórí ojú-ewé yìí ti yí padà láti ìgbà tí a kọ ọ́:

- **Ipa tí a pè ní notary níbí ni a ń pè ní finalizer** nínú sọ́fítíwẹ̀ Shielded Labs àti àwọn àkọsílẹ̀ ìtújáde rẹ̀. Àwọn tó ń ṣe staking ń fi owó lé finalizer lọ́wọ́, àwọn finalizer tó ní owó staking jù lọ sì ń dìbò láti fìdí àwọn Búlọ́ọ̀kù múlẹ̀.
- **Kóòdù ti kó lọ sí ibòmíràn.** A ti fòpin sí ibi ìpamọ́ zebra-crosslink ní ọjọ́ 12 Oṣù Kọkànlá 2026. Àwọn ìtújáde Feature Net ti wá láti [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), a sì ṣàlàyé àwòrán náà nínú ìwé [Crosslink book](https://shieldedlabs.github.io/crosslink_book/).
- **Staking ń lo Ironwood Púùlù.** [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) ṣì sọ pé àwọn tó ní owó ń ṣe staking láti Orchard, ṣùgbọ́n Orchard ti jẹ́ fún lílo owó jáde nìkan láti ìgbà tí [Ironwood](/zcash-tech/ironwood) ti ṣiṣẹ́, Shielded Labs sì ti fìdí rẹ̀ múlẹ̀ pé staking ti ń wá láti Ironwood báyìí. Àwọn tó ń ṣe staking ń ṣí ìwọ̀n owó staking wọn payá nìkan, tí a yí sí agbára 10 tó sún mọ́ ọn jùlọ.
- **A ti pinnu pípín ẹ̀bùn nínú àbá lọ́wọ́lọ́wọ́,** a kò sì ní fi í sí iṣẹ́ ní ìpele bí àkókò ṣe ń lọ: 40% fún àwọn miner, 40% fún ẹ̀bùn proof-of-stake (pín 90/10 láàárín àwọn tó ń ṣe staking àti àwọn finalizer, ìyẹn 36% àti 4%), àti 20% fún Dev Fund. A kì í dá owó tuntun sílẹ̀.
- **A kò tíì pinnu àkókò ìkẹyìn.** Nǹkan bí Búlọ́ọ̀kù 10 jẹ́ àpẹẹrẹ tó bójú mu, ṣùgbọ́n Shielded Labs kò tíì pinnu nọ́ńbà kan. A kọ́ Crosslink gẹ́gẹ́ bí ẹ̀rọ ààbò ní àkọ́kọ́; ìkẹyìn tó yára sí i dára, ṣùgbọ́n kò ṣe pàtàkì tó bẹ́ẹ̀.
- **Àwọn olùlò ló ń bójú tó àwọn finalizer tó ń hùwà àìtọ́.** Àwòrán náà gbẹ́kẹ̀ lé slashing tí àwọn olùlò mú ṣiṣẹ́: àwọn olùlò lè ṣètò hard fork tó jó gbogbo owó tí a fi lé finalizer tó ń hùwà àìtọ́ lọ́wọ́, kí àwọn tó ń ṣe staking sì pín ojúṣe fún finalizer tí wọ́n yàn. Shielded Labs ti ṣe àkọsílẹ̀ ẹ̀yà kan nínú sọ́fítíwẹ̀ rẹ̀ láti mú kí ìṣètò yẹn rọrùn.

A ṣàyẹ̀wò àwọn kókó wọ̀nyí pẹ̀lú Shielded Labs ní Oṣù Kejìlá 2026, a sì tún ṣàlàyé wọn nínú [àlàyé lórí forum tí Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102) ṣàyẹ̀wò.

Láti dán an wò, tẹ̀lé ìtọ́sọ́nà [Crosslink Feature Net](/guides/crosslink-feature-net). Láti wo Nẹ́tíwọ́ọ̀kì láìṣiṣẹ́ ohunkóhun, ṣí tábù Crosslink lórí Àwọn Irinṣẹ́ [ZecHub](https://zechub.wiki/tools?tool=crosslink).

## Ohun tó túmọ̀ sí fún àwọn miner

Ní ìbámu pẹ̀lú àbá lọ́wọ́lọ́wọ́, àwọn miner yóò gba 40% ẹ̀bùn Búlọ́ọ̀kù kọ̀ọ̀kan, 40% míì yóò lọ sí ẹ̀bùn proof-of-stake (36% fún àwọn tó ń ṣe staking, 4% fún àwọn finalizer), 20% sì yóò lọ sí Dev Fund. Ẹ̀bùn wá láti inú ìpèsè owó tó ti wà tẹ́lẹ̀, nítorí náà ààlà mílíọ̀nù 21 kò yí padà. Àwọn miner yóò máa bá a lọ láti ṣe àwọn Búlọ́ọ̀kù. Ẹnikẹ́ni, títí kan àwọn miner, tún lè ṣe staking ZEC tàbí ṣiṣẹ́ gẹ́gẹ́ bí finalizer. PoW fúnra rẹ̀ kò parẹ́: kódà ní Safety Mode, mining ń bá a lọ.

## Àṣìṣe tí ó wọ́pọ̀

- **Rí i bí ohun tó ti ṣiṣẹ́.** Ó jẹ́ àbá pẹ̀lú Nẹ́tíwọ́ọ̀kì ìdánwò, kì í ṣe òfin mainnet.
- **Rírò pé PoS rọ́pò mining.** Àdàpọ̀ ni. Ṣíṣe àwọn Búlọ́ọ̀kù PoW ń bá ìmúdájú tí a fi staking ṣe lọ lẹ́gbẹ̀ẹ́ ara wọn.
- **Kíkà ìkẹyìn sí ìmúdájú tó yára.** Ìkẹyìn ń fi ààbò kún un lọ́wọ́ yíyí padà, kì í mú kí ó yára. Àkọsílẹ̀ tó ní ìdádúró kékeré ni ojú ìwòye yíyára.
- **Dídà àwọn àkọsílẹ̀ méjèèjì pọ̀.** `LOG_ba` kì í ṣe chain ọ̀tọ̀: ó ń fi àwọn Búlọ́ọ̀kù *L* tó pọ̀ jù lọ kún àkọsílẹ̀ tí a ti fìdí rẹ̀ múlẹ̀.

## Àwọn ojú-ewé tó jọmọ́

- [Crosslink Feature Net](/guides/crosslink-feature-net): fi app kọ̀ǹpútà sí ẹ̀rọ, ṣe staking sí finalizer, kí o sì ṣàyẹ̀wò ipò rẹ.
- [Zebra Full Node](/zcash-tech/zebra-full-node): oníbàárà tí a gbèrò láti so Crosslink 2* pọ̀ mọ́.
- [Àwọn Full Node](/zcash-tech/full-nodes): bí àwọn nódù ṣe ń fìdí àwọn òfin Ìfohùnṣọ̀kan múlẹ̀ lónìí.
- [Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](/start-here/network-upgrades): bí àwọn ìyípadà sí òfin Ìfohùnṣọ̀kan ṣe dé ọ̀dọ̀ Nẹ́tíwọ́ọ̀kì.
- [Zcash Ìlànà Owó](/start-here/zcash-monetary-policy): ìṣètò ẹ̀bùn Búlọ́ọ̀kù tí Crosslink yóò tún pín.

## Àwọn orísun

- [Crosslink: Incentivized Feature Net (Zcash Community Forum)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink ní Shielded Labs](https://shieldedlabs.net/crosslink/) àti àwọn ìtújáde [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Ìwé Crosslink](https://shieldedlabs.github.io/crosslink_book/)

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
     <iframe
       className="w-full h-full"
       src="https://www.youtube.com/embed/O4wQi_i7k0I"
       title="Crosslink"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       allowFullScreen
       loading="lazy"
     />
</div>
