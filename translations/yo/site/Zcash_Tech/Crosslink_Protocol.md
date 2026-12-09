<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslink Pọ́tọ́kọ̀ọ̀ (Protocol)

Crosslink jẹ́ àbá àwòrán fún ìpele tó kàn ti Ìfohùnṣọ̀kan Zcash: àdàpọ̀ Proof-of-Work (PoW) àti Proof-of-Stake (PoS). Àwọn miner ń bá a lọ láti ṣe àwọn Búlọ́ọ̀kù, ẹgbẹ́ àwọn olùfọwọ́sí tí wọ́n ti fi owó sí staking sì ń fi ìpele kejì kún un, èyí tó mú kí àwọn Búlọ́ọ̀kù di èyí tí a ti fìdí múlẹ̀. Shielded Labs ló ń ṣe é.

> **Ipò:** Crosslink jẹ́ àbá. Kò ṣiṣẹ́ lórí mainnet Zcash, yóò sì ní láti kọ́kọ́ gba ìlànà Ìṣàkóso déédéé ti Zcash kọjá. Ó ń ṣiṣẹ́ lónìí lórí Shielded Labs' Feature Net, ìyẹn Nẹ́tíwọ́ọ̀kì ìdánwò gbogbogbòò.

## Ní ṣókí

| | |
|---|---|
| **Ohun tí ó jẹ́** | Àwòrán àdàpọ̀ PoW/PoS tó so PoW pọ̀ mọ́ ìlànà Byzantine Fault Tolerance (BFT) |
| **Ìdánilójú pàtàkì** | Ìdánilójú ìfìdímúlẹ̀, níwọ̀n ìgbà tí PoW tàbí PoS ṣì ní ààbò |
| **Àkọsílẹ̀ méjì** | Àkọsílẹ̀ tí a ti fìdí múlẹ̀ (`LOG_fin`) àti àkọsílẹ̀ tó ní ìdádúró díẹ̀ (`LOG_ba`) |
| **Ọ̀nà ààbò ìkùnà** | Safety Mode dá ìgbòkègbodò ọrọ̀-ajé dúró bí ìfìdímúlẹ̀ bá jìnnà sí ẹ̀yìn jù |
| **Ẹni tó ń kọ́ ọ** | Shielded Labs, pẹ̀lú àwọn alábàáṣiṣẹ́pọ̀ bíi ZODL |
| **Ibi tí ó ti ń ṣiṣẹ́** | Crosslink Feature Net (Nẹ́tíwọ́ọ̀kì ìdánwò) |

## Ìdí tí a fi yan àwòrán àdàpọ̀

- **Ìgbẹ́kẹ̀lé díẹ̀ sí ohun èlò mining.** Staking ń jẹ́ kí àwọn olùní owó púpọ̀ sí i lè ran lọ́wọ́ láti dáàbò bo Nẹ́tíwọ́ọ̀kì, dípò kí àwọn olùṣiṣẹ́ ASIC amọ̀jọ̀gbọ́n nìkan ló ṣe é.
- **Ààbò tó lágbára sí i.** Àwọn olùfọwọ́sí staking ń fi ààbò kún un lòdì sí àtúnṣètò chain àti ìkọlù 51%.
- **Lílo agbára tó dín kù.** Apá kan nínú ààbò ń yí láti ìṣirò sí owó tí a fi sí staking.
- **Ìgbésẹ̀ díẹ̀díẹ̀.** Àwòrán àdàpọ̀ jẹ́ ìgbésẹ̀ àkọ́kọ́ sí PoS mímọ́. Ó jẹ́ kí mining àti staking máa ṣiṣẹ́ pọ̀, ó sì dín ewu kù bí owó àwọn olùfọwọ́sí àti ìgbẹ́kẹ̀lé ṣe ń pọ̀ sí i. Ethereum ti lo ọ̀nà tó jọ èyí níbi iṣẹ́ gidi.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Bí ó ṣe ń ṣiṣẹ́

Crosslink fún Zcash ní ojú-ọ̀nà méjì fún chain kan náà:

- **Àkọsílẹ̀ tí a ti fìdí múlẹ̀ (`LOG_fin`).** Bí Búlọ́ọ̀kù kan bá ti wà nínú rẹ̀, a kò ní yí i padà, níwọ̀n ìgbà tí ìlànà BFT tàbí PoW chain ṣì ní ààbò. Ó ń bá a lọ láti ṣiṣẹ́ kódà nígbà tí Nẹ́tíwọ́ọ̀kì bá pínyà, pẹ̀lú ìdádúró tó ju ìlọ́po méjì lọ díẹ̀ sí ti blockchain Zcash lọ́wọ́lọ́wọ́ fún ìmúdájú tó dọ́gba.
- **Àkọsílẹ̀ tó ní ìdádúró díẹ̀ (`LOG_ba`).** Ojú-ọ̀nà tó yára. Ó ń tẹ̀ síwájú láti inú àkọsílẹ̀ tí a ti fìdí múlẹ̀ ní ìwọ̀n tó pọ̀ jù lọ tó jẹ́ *L* Búlọ́ọ̀kù, ààbò àti ìdádúró rẹ̀ kò sì burú ju ti Zcash lọ́wọ́lọ́wọ́. Nínú àwòrán Crosslink 2* tí a mú rọrùn sí i, PoW chain ni.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizer.** Àwọn olùfọwọ́sí tí a ń pè ní finalizer ń fọwọ́ sí àwọn Búlọ́ọ̀kù lórí ìpìlẹ̀ ZEC tí a fi sí staking. Àwọn tó fi owó sí staking máa ń fi owó ránṣẹ́ sí finalizer kan, àwọn finalizer tó ní owó staking tó pọ̀ jù sì máa ń dìbò láti fìdí àwọn Búlọ́ọ̀kù múlẹ̀. Àwọn ìwé àtijọ́ máa ń pè wọ́n ní notary. Àwọn ìpele àkọ́kọ́ máa ń lo àkójọ tí a ti ṣètò tẹ́lẹ̀, àwọn ìpele tó tẹ̀ lé e sì máa ń yàn wọ́n nípasẹ̀ iye owó staking.

**Crosslink 2.** Àwòrán tí a mú rọrùn yìí so àwọn olùdámọ̀ràn BFT pọ̀ mọ́ àwọn miner. Ìyẹn túmọ̀ sí pé àyípadà ìṣètò díẹ̀ ni a nílò, ó sì jẹ́ kí a lè lo ìpele BFT “dummy”, èyí tó mú kí àyẹ̀wò àwòṣe àti ìfisílẹ̀ rọrùn sí i.

### Safety Mode

Bí àkọsílẹ̀ tí a ti fìdí múlẹ̀ bá sẹ́yìn àkọsílẹ̀ tó ní ìdádúró díẹ̀ ní ìwọ̀n tó ju *L* Búlọ́ọ̀kù lọ, Crosslink wọ **Safety Mode**. Ṣíṣẹ̀dá Búlọ́ọ̀kù PoW ń bá a lọ, nítorí náà ààbò ìpìlẹ̀ dúró ṣinṣin, ṣùgbọ́n ìgbòkègbodò ọrọ̀-ajé máa dúró títí ìfìdímúlẹ̀ yóò fi dé. Èyí ń ṣọ́ra kí àkọsílẹ̀ tó yára má ṣe sáré jìnnà sí ohun tí a ti fìdí múlẹ̀, ó sì ń ṣètìlẹ́yìn fún ìmúbọ̀sípò lẹ́yìn àwọn ìṣẹ̀lẹ̀ àràọ̀tọ̀ bíi ìkọlù ńlá kan.

## Àfiwé

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Iṣẹ́ ìfiránṣẹ́ ẹrù máa ń fúnni ní ìwé méjì fún ìfiránṣẹ́ ẹrù kan. **Ìṣàyẹ̀wò ìtọpinpin** máa ń hàn kíákíá, a sì máa ń tún un ṣe lẹ́ẹ̀kọ̀ọ̀kan. **Ìwé-ẹ̀rí ìfiránṣẹ́ tí a fọwọ́ sí** máa ń dé lẹ́yìn náà, ṣùgbọ́n nígbà tí ó bá ti dé, kò sí ẹni tó máa ń ṣiyèméjì nípa rẹ̀. Àkọsílẹ̀ tó ní ìdádúró díẹ̀ ni ìṣàyẹ̀wò náà, àkọsílẹ̀ tí a ti fìdí múlẹ̀ sì ni ìwé-ẹ̀rí náà. Safety Mode dà bí ibi ìpamọ́ ẹrù tó kọ̀ láti san owó lórí ìṣàyẹ̀wò nìkan nígbà tí àwọn ìwé-ẹ̀rí tí a fọwọ́ sí kò bá dé mọ́.

## Ipò tí Crosslink wà

Crosslink ṣì jẹ́ àbá. FAQ ti Shielded Labs' [Crosslink](https://shieldedlabs.net/crosslink-faq/) sọ pé “yóò nílò láti kọjá ìlànà Ìṣàkóso déédéé ti Zcash” kí ó tó lè ṣiṣẹ́ lórí mainnet.

Ohun tó wà lónìí ni **Feature Net**: Nẹ́tíwọ́ọ̀kì ìdánwò tí Shielded Labs ń ṣiṣẹ́, tó ní owó ìdánwò tirẹ̀, cTAZ, níbi tí ẹnikẹ́ni ti lè ṣe mining, fi owó sí staking, kí ó sì ṣiṣẹ́ gẹ́gẹ́ bí finalizer. A kọ́ ọ láti inú [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), àwọn ìtújáde tuntun tí a fún ní nọ́ńbà sì máa ń jáde ní gbogbo ọ̀sẹ̀ díẹ̀. Ẹ̀dà 16 ni ìtújáde tó dúró ṣinṣin tuntun jù lọ ní ọjọ́ 2 Oṣù kọkànlá ọdún 2026, Ẹ̀dà 17 sì wà ní ìpele ìtújáde àkọ́kọ́ ní ọjọ́ 5 Oṣù kọkànlá pẹ̀lú Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì Feature Net tí a ṣètò.

Ìtújáde kọ̀ọ̀kan máa ń bẹ̀rẹ̀ gẹ́gẹ́ bí proof-of-work lásán, ó sì máa ń tan Crosslink sí iṣẹ́ díẹ̀díẹ̀: staking kọ́kọ́, lẹ́yìn náà àkójọ àkọ́kọ́ ti àwọn finalizer, lẹ́yìn náà ìfìdímúlẹ̀ BFT. Gíga Búlọ́ọ̀kù pàtó máa ń yàtọ̀ láti ìtújáde kan sí òmíràn, nítorí náà ka àwọn àkọsílẹ̀ ìtújáde kí o tó darapọ̀ mọ́ ọn.

Ṣíṣiṣẹ́ Crosslink lórí mainnet yóò tún nílò àwọn àyípadà Ìfohùnṣọ̀kan (pípa ìpínkiri staking mọ́ àti mímú àwọn òfin Nẹ́tíwọ́ọ̀kì ṣe àtúnṣe fún Ìfohùnṣọ̀kan àdàpọ̀), àtúnṣètò ẹ̀bùn, àti fífi sí iṣẹ́ ní ìpele. Àwòṣe ìṣáájú wà nínú ibi ìpamọ́ [zebra-crosslink repository](https://github.com/ShieldedLabs/zebra-crosslink) àti [ìwé rẹ̀](https://shieldedlabs.github.io/zebra-crosslink/). Àwòrán lọ́wọ́lọ́wọ́ wà nínú ìwé [Crosslink](https://shieldedlabs.github.io/crosslink_book/).

Tí o bá fẹ́ dán an wò, tẹ̀lé ìtọ́sọ́nà [Crosslink Feature Net](/guides/crosslink-feature-net). Tí o bá fẹ́ wo Nẹ́tíwọ́ọ̀kì láìṣiṣẹ́ ohunkóhun, ṣí taabu Crosslink lórí [ZecHub Àwọn Irinṣẹ́](https://zechub.wiki/tools?tool=crosslink).

## Ohun tí ó túmọ̀ sí fún àwọn miner

Bí àkókò ti ń lọ, ìpín tó pọ̀ sí i nínú ẹ̀bùn Búlọ́ọ̀kù yóò lọ sọ́dọ̀ àwọn tó fi owó sí staking, nítorí náà àwọn miner PoW yóò máa rí owó tó dín kù. Àwòrán náà ń mú èyí wá díẹ̀díẹ̀, kí àwọn miner lè ní àkókò láti bá a mu, fún àpẹẹrẹ nípa fífi owó sí staking tàbí gbígba àwọn ojúṣe Nẹ́tíwọ́ọ̀kì mìíràn. PoW fúnra rẹ̀ kò ní parẹ́: kódà nígbà Safety Mode, mining ṣì ń bá a lọ.

## Àṣìṣe tí a sábà máa ń ṣe

- **Rírò pé ó ti ṣiṣẹ́.** Àbá ni pẹ̀lú Nẹ́tíwọ́ọ̀kì ìdánwò, kì í ṣe òfin mainnet.
- **Rírò pé PoS yóò rọ́pò mining.** Àdàpọ̀ ni. Ṣíṣẹ̀dá Búlọ́ọ̀kù PoW ń bá ìfọwọ́sí staking lọ ní àkókò kan náà.
- **Rírò pé ìfìdímúlẹ̀ túmọ̀ sí ìmúdájú tó yára.** Ìfìdímúlẹ̀ ń fi ààbò kún un lòdì sí yíyípadà sẹ́yìn, kì í ṣe iyára. Àkọsílẹ̀ tó ní ìdádúró díẹ̀ ni ojú-ọ̀nà tó yára.
- **Dídà àwọn àkọsílẹ̀ méjèèjì pọ̀.** `LOG_ba` kì í ṣe chain ọ̀tọ̀: ó ń tẹ̀ síwájú láti inú àkọsílẹ̀ tí a ti fìdí múlẹ̀ ní ìwọ̀n tó pọ̀ jù lọ tó jẹ́ *L* Búlọ́ọ̀kù.

## Àwọn ojú-ewé tó jọ mọ́ ọn

- [Crosslink Feature Net](/guides/crosslink-feature-net): Fi app kọ̀ǹpútà sori ẹ̀rọ, fi owó sí staking fún finalizer, kí o sì ṣàyẹ̀wò ipò rẹ.
- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node): Oníbàárà tí a gbero láti so Crosslink 2* pọ̀ mọ́.
- [Àwọn Nódù Kíkún](/zcash-tech/full-nodes): Bí àwọn nódù ṣe ń fìdí àwọn òfin Ìfohùnṣọ̀kan múlẹ̀ lónìí.
- [Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](/start-here/network-upgrades): Bí àwọn àyípadà òfin Ìfohùnṣọ̀kan ṣe dé ọ̀dọ̀ Nẹ́tíwọ́ọ̀kì.
- [Zcash Ìlànà Owó](/start-here/zcash-monetary-policy): Ètò ẹ̀bùn Búlọ́ọ̀kù tí Crosslink yóò pín kiri tuntun.

## Àwọn ohun èlò

- [Crosslink: Incentivized Feature Net (Zcash Ìtàkùn Àwùjọ)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink lórí Shielded Labs](https://shieldedlabs.net/crosslink/) àti àwọn ìtújáde [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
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
