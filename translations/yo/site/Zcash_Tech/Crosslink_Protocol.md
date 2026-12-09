<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslink Protocol

Crosslink jẹ́ àbá àpẹrẹ fún ìpele tó tẹ̀ lé e ti Ìfohùnṣọ̀kan [consensus] Zcash: àpapọ̀ proof-of-work (PoW) àti proof-of-stake (PoS). Àwọn miner ń bá a lọ láti ṣe àwọn Búlọ́ọ̀kù [block], ẹgbẹ́ àwọn olùfọwọ́sí tó ti fi owó sí staking sì ń fi ìpele kejì kún un, èyí tó mú kí àwọn Búlọ́ọ̀kù dúró ṣinṣin. Shielded Labs ló ń ṣe é.

> **Ipò:** Crosslink jẹ́ àbá. Kò ṣiṣẹ́ lórí mainnet Zcash, ó sì ní láti kọ́kọ́ gba ìlànà Ìṣàkóso [governance] déédéé Zcash kọjá. Ó ń ṣiṣẹ́ lórí Shielded Labs' Feature Net lónìí, èyí tó jẹ́ Nẹ́tíwọ́ọ̀kì ìdánwò (test network) gbogbogbòò.

## Ní ṣókí

| | |
|---|---|
| **Ohun tó jẹ́** | Àpẹrẹ PoW/PoS àdàpọ̀ tó so PoW pọ̀ mọ́ ìlànà Byzantine Fault Tolerance (BFT) |
| **Ìdánilójú pàtàkì** | Ìdúróṣinṣin ìkẹyìn tó dájú níwọ̀n ìgbà tí PoW tàbí PoS bá ṣì ní ààbò |
| **Ìwé ìṣirò méjì** | Ìwé ìṣirò tó ti fìdí múlẹ̀ (`LOG_fin`) àti ìwé ìṣirò tó ní ìdádúró kékeré (`LOG_ba`) |
| **Ìgbésẹ̀ ààbò** | Safety Mode dá iṣẹ́ ọrọ̀-ajé dúró tí ìdúróṣinṣin ìkẹyìn bá lọ sẹ́yìn jù |
| **Ta ló ń kọ́ ọ** | Shielded Labs, pẹ̀lú àwọn alábàáṣiṣẹ́ bíi ZODL |
| **Ibi tí ó ti ń ṣiṣẹ́** | Crosslink Feature Net (Nẹ́tíwọ́ọ̀kì ìdánwò) |

## Ìdí tí a fi yan àpẹrẹ àdàpọ̀

- **Ìgbẹ́kẹ̀lé díẹ̀ sí i lórí ohun èlò mining.** Staking ń jẹ́ kí àwọn tó ní owó púpọ̀ sí i lè ṣèrànwọ́ láti dáàbò bo Nẹ́tíwọ́ọ̀kì, dípò àwọn tó ń ṣiṣẹ́ ASIC àkànṣe nìkan.
- **Ààbò tó lágbára sí i.** Àwọn olùfọwọ́sí tó ti fi owó sí staking ń fi ààbò kún un lọ́wọ́ àtúntò chain àti ìkọlù 51%.
- **Lilo agbára tó dín kù.** Apá kan ti ààbò kúrò nínú ìṣírò, ó sì wà nínú staking.
- **Ọ̀nà ìyípadà díẹ̀díẹ̀.** Àpẹrẹ àdàpọ̀ jẹ́ ìgbésẹ̀ àkọ́kọ́ sí PoS mímọ́. Ó jẹ́ kí mining àti staking ṣiṣẹ́ papọ̀, ó sì dín ewu kù bí owó àwọn olùfọwọ́sí àti ìgbẹ́kẹ̀lé ṣe ń pọ̀ sí i. Ethereum ti lo ọ̀nà tó jọ èyí ní iṣẹ́ gidi.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Bí ó ṣe ń ṣiṣẹ́

Crosslink fún Zcash ní ojú ìwò méjì ti chain kan náà:

- **Ìwé ìṣirò tó ti fìdí múlẹ̀ (`LOG_fin`).** Tí Búlọ́ọ̀kù kan bá ti wà nínú rẹ̀, a kò ní yí i padà, níwọ̀n ìgbà tí ìlànà BFT tàbí chain PoW bá ṣì ní ààbò. Ó ń bá a lọ láti ṣiṣẹ́ kódà nígbà tí Nẹ́tíwọ́ọ̀kì bá pínyà, pẹ̀lú ìdádúró tó ju ìlọ́po méjì ti blockchain Zcash lọ lọ́wọ́lọ́wọ́ fún ìfìdí múlẹ̀ tó dọ́gba.
- **Ìwé ìṣirò tó ní ìdádúró kékeré (`LOG_ba`).** Ojú ìwò tó yára. Ó ń tẹ̀ síwájú láti inú ìwé ìṣirò tó ti fìdí múlẹ̀, kò sì ju *L* Búlọ́ọ̀kù lọ síwájú rẹ̀; ààbò àti ìdádúró rẹ̀ kò burú ju ti Zcash lọ lónìí. Nínú àpẹrẹ Crosslink 2* tí a mú rọrùn, ó jẹ́ chain PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Àwọn finalizer.** Àwọn olùfọwọ́sí tí a ń pè ní finalizer ń fọwọ́ sí àwọn Búlọ́ọ̀kù lórí ìpìlẹ̀ ZEC tí a ti fi sí staking. Àwọn tó ń fi owó sí staking ń fi owó wọn lé finalizer lọ́wọ́, àwọn finalizer tó ní owó staking jù lọ sì ń dìbò láti fìdí àwọn Búlọ́ọ̀kù múlẹ̀. Àwọn ìwé àtijọ́ ń pè wọ́n ní notary. Àwọn ìpele àkọ́kọ́ máa ń lo ẹgbẹ́ tí a ti pinnu tẹ́lẹ̀, nígbà tí àwọn ìpele tó tẹ̀ lé e máa ń yan wọn nípasẹ̀ staking.

**Crosslink 2.** Àpẹrẹ rọrùn yìí so àwọn olùdámọ̀ràn BFT pọ̀ mọ́ àwọn miner. Èyí túmọ̀ sí pé ìyípadà ìṣètò yóò dín kù, ó sì jẹ́ kí a lo ìpele BFT “ẹlẹ́yà”, èyí tó mú kí àpẹrẹ àti ìmúṣiṣẹ́ rọrùn sí i.

### Safety Mode

Tí ìwé ìṣirò tó ti fìdí múlẹ̀ bá lọ sẹ́yìn ju ìwé ìṣirò tó ní ìdádúró kékeré lọ ní ohun tó ju *L* Búlọ́ọ̀kù lọ, Crosslink wọ **Safety Mode**. Ṣíṣe àwọn Búlọ́ọ̀kù PoW ń bá a lọ, nítorí náà ààbò ìpìlẹ̀ ṣì dúró, ṣùgbọ́n iṣẹ́ ọrọ̀-ajé máa ń dá dúró títí ìdúróṣinṣin ìkẹyìn yóò fi bá a dé. Èyí ń dènà kí ìwé ìṣirò tó yára lọ jìnnà síwájú ohun tí a ti fìdí múlẹ̀, ó sì ń ṣètìlẹ́yìn fún ìmúpadàbọ̀ láti inú àwọn ìṣẹ̀lẹ̀ àrà ọ̀tọ̀ bíi ìkọlù ńlá.

## Àfiwé

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Ilé iṣẹ́ ìfìwéránṣẹ́ kan ń fúnni ní ìwé méjì fún ìfijiṣẹ́ kan. **Àyẹ̀wò ìtọ́pasẹ̀** máa ń hàn kíákíá, a sì máa ń tún un ṣe nígbà míì. **Ìwé-ẹ̀rí ìfijiṣẹ́ tí a fọwọ́ sí** máa ń dé lẹ́yìn náà, ṣùgbọ́n tí ó bá ti wà, kò sí ẹni tó ń jiyàn rẹ̀. Ìwé ìṣirò tó ní ìdádúró kékeré ni àyẹ̀wò ìtọ́pasẹ̀, ìwé ìṣirò tó ti fìdí múlẹ̀ sì ni ìwé-ẹ̀rí ìfijiṣẹ́. Safety Mode dà bí ilé ìpamọ́ tó kọ̀ láti san owó lórí àwọn àyẹ̀wò ìtọ́pasẹ̀ nìkan nígbà tí àwọn ìwé-ẹ̀rí ìfijiṣẹ́ tí a fọwọ́ sí kò tún dé.

## Ipò Crosslink

Crosslink ṣì jẹ́ àbá. Shielded Labs' [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) sọ pé ó “ní láti gba ìlànà Ìṣàkóso [governance] déédéé Zcash kọjá” kí ó tó lè ṣiṣẹ́ lórí mainnet.

Ohun tó wà lónìí ni **Feature Net**: Nẹ́tíwọ́ọ̀kì ìdánwò tí Shielded Labs ń ṣiṣẹ́, pẹ̀lú owó ìdánwò tirẹ̀, cTAZ, níbi tí ẹnikẹ́ni ti lè ṣe mining, fi owó sí staking, kí ó sì ṣiṣẹ́ gẹ́gẹ́ bí finalizer. A kọ́ ọ láti inú [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), àwọn ìtújáde tuntun tó ní nọ́mbà sì máa ń jáde ní gbogbo ọ̀sẹ̀ díẹ̀. Ẹ̀dà 16 ni ìtújáde tó dúró ṣinṣin tuntun jù lọ ní ọjọ́ 2 Oṣù kọkànlá 2026, Ẹ̀dà 17 sì wà ní ìpele ìtújáde àkọ́kọ́ ní ọjọ́ 5 Oṣù kọkànlá, pẹ̀lú Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì Feature Net tí a ṣètò.

Ìtújáde kọ̀ọ̀kan máa ń bẹ̀rẹ̀ gẹ́gẹ́ bí proof-of-work lásán, lẹ́yìn náà ó máa ń tan Crosslink síta ní ìpele: staking kọ́kọ́, lẹ́yìn náà ẹgbẹ́ àkọ́kọ́ àwọn finalizer, àti lẹ́yìn náà ìdúróṣinṣin ìkẹyìn BFT. Gíga Búlọ́ọ̀kù pàtó máa ń yí padà láti ìtújáde kan sí òmíràn, nítorí náà ka àwọn àkọsílẹ̀ ìtújáde kí o tó darapọ̀ mọ́ ọn.

Ṣíṣiṣẹ́ Crosslink lórí mainnet yóò tún nílò àwọn ìyípadà Ìfohùnṣọ̀kan (pípinnu bí a ṣe pín staking àti mímúdójúìwọ̀n àwọn òfin Nẹ́tíwọ́ọ̀kì fún Ìfohùnṣọ̀kan àdàpọ̀), àtúnṣe ètò ẹ̀bùn, àti ìmúṣiṣẹ́ ní ìpele. Àpẹrẹ ìṣáájú wà nínú ibi ìpamọ́ [zebra-crosslink repository](https://github.com/ShieldedLabs/zebra-crosslink) àti [ìwé ìtọ́sọ́nà rẹ̀](https://shieldedlabs.github.io/zebra-crosslink/). Àpẹrẹ lọ́wọ́lọ́wọ́ wà nínú ìwé ìtọ́sọ́nà [Crosslink](https://shieldedlabs.github.io/crosslink_book/).

Láti dán án wò, tẹ̀lé ìtọ́sọ́nà [Crosslink Feature Net](/guides/crosslink-feature-net). Láti wo Nẹ́tíwọ́ọ̀kì láìṣiṣẹ́ ohunkóhun, ṣí taabu Crosslink lórí [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink).

## Ohun tó túmọ̀ sí fún àwọn miner

Bí àkókò ti ń lọ, ìpín ẹ̀bùn Búlọ́ọ̀kù tó ń lọ fún àwọn tó ń fi owó sí staking yóò pọ̀ sí i, nítorí náà àwọn miner PoW yóò máa rí owó tó dín kù. Àpẹrẹ náà ń mú èyí ṣẹ díẹ̀díẹ̀, kí àwọn miner lè ní àkókò láti bá a mu, fún àpẹẹrẹ nípa fífi owó sí staking tàbí kíkó ipa mìíràn nínú Nẹ́tíwọ́ọ̀kì. PoW fúnra rẹ̀ kò ní parẹ́: kódà ní Safety Mode, mining ṣì ń bá a lọ.

## Àṣìṣe tó wọ́pọ̀

- **Rí i bí ohun tó ti ṣiṣẹ́.** Àbá ni pẹ̀lú Nẹ́tíwọ́ọ̀kì ìdánwò, kì í ṣe òfin mainnet.
- **Rí i pé PoS ló rọ́pò mining.** Àpẹrẹ àdàpọ̀ ni. Ṣíṣe àwọn Búlọ́ọ̀kù PoW ń bá ìfọwọ́sí tó dá lórí staking lọ papọ̀.
- **Rí ìdúróṣinṣin ìkẹyìn bí ìfìdí múlẹ̀ tó yára.** Ìdúróṣinṣin ìkẹyìn ń fi ààbò kún un lọ́wọ́ ìyípadà padà, kì í ṣe kí ó yára. Ìwé ìṣirò tó ní ìdádúró kékeré ni ojú ìwò tó yára.
- **Dà àwọn ìwé ìṣirò méjèèjì pọ̀.** `LOG_ba` kì í ṣe chain ọ̀tọ̀: ó ń tẹ̀ síwájú láti inú ìwé ìṣirò tó ti fìdí múlẹ̀, kò sì ju *L* Búlọ́ọ̀kù lọ síwájú rẹ̀.

## Àwọn ojú ìwé tó jọ mọ́ ọn

- [Crosslink Feature Net](/guides/crosslink-feature-net): Fi app orí kọ̀ǹpútà sí ẹ̀rọ, fi owó sí staking fún finalizer, kí o sì ṣàyẹ̀wò ipò rẹ.
- [Zebra Nódù Kíkún (Full Node)](/zcash-tech/zebra-full-node): oníbàárà tí a gbero láti so Crosslink 2* mọ́ ọn.
- [Àwọn Nódù Kíkún](/zcash-tech/full-nodes): bí àwọn nódù ṣe ń fìdí àwọn òfin Ìfohùnṣọ̀kan múlẹ̀ lónìí.
- [Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](/start-here/network-upgrades): bí àwọn ìyípadà òfin Ìfohùnṣọ̀kan ṣe ń dé ọ̀dọ̀ Nẹ́tíwọ́ọ̀kì.
- [Zcash Ìlànà Owó](/start-here/zcash-monetary-policy): ètò ẹ̀bùn Búlọ́ọ̀kù tí Crosslink yóò tún pín.

## Àwọn ohun àmúlò

- [Crosslink: Incentivized Feature Net (Zcash Àpéjọ Àwùjọ)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink lórí Shielded Labs](https://shieldedlabs.net/crosslink/) àti àwọn ìtújáde [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Ìwé ìtọ́sọ́nà Crosslink](https://shieldedlabs.github.io/crosslink_book/)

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
