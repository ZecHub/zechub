<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Road_To_Quantum_Safe_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-ewé"/>
</a>

# Ọ̀nà sí ZEC Àṣírí Tí Ó Dáàbò Bo Lòdì sí Kọ̀ǹpútà Kúántọ̀mù, Ní Ìtúmọ̀ Rọrùn

*Láti àwọn ìkọ́ tuntun sí ilé tuntun*

> **Ní ọjọ́ Dec 20:** NU8 bẹ̀rẹ̀ iṣẹ́ lórí Mainnet ní ọjọ́ Dec 17, 2026 (Búlọ́ọ̀kù 3,685,000). Ironwood ti ń ṣiṣẹ́ láti July 2026. Tachyon ṣì jẹ́ àbá. Iṣẹ́ ṣì ń lọ lórí ojútùú lẹ́yìn-quantum.

## Ní ṣókí

- Kọ̀ǹpútà kúántọ̀mù lè fọ́ crypto tó ń dáàbò bo àwọn ohun-ìní oní-nọ́ńbà wa lọ́jọ́ kan. Zcash ti ń ṣàyẹ̀wò ọ̀ràn yẹn tẹ́lẹ̀.
- **Ti ṣe:** NU8 ti ṣe àgbékalẹ̀ **Bonsai** (ètò Àmì-ìfọwọ́sí Kíríptógíràfì tó lè fara da ìkọlù kúántọ̀mù) fún ZEC Gbangba. Sapling ti di èyí tí a lè jáde kúrò nínú rẹ̀ nìkan. Ironwood (Púùlù Àṣírí tuntun) ń jẹ́ kí a lè gba owó padà bí ìkọlù kúántọ̀mù bá ṣẹlẹ̀.
- **Ohun tó kàn:** Fífi Àṣírí lẹ́yìn-quantum kún àwọn Ìsanwó Tí a dáàbò bò àti ṣíṣe ìfilọ́lẹ̀ Púùlù Tí a dáàbò bò lẹ́yìn-quantum tuntun. Ètò-ọ̀nà ZODL bo àwọn ìgbésẹ̀ méjèèjì yìí, àti [ZIP 219](https://zips.z.cash/zip-0219) ń tọ́ka sí Púùlù tuntun náà.
- **Tachyon** dá lórí mímú kí Zcash lè ṣe ìmúgbòòrò agbára Nẹ́tíwọ́ọ̀kì sí i àti pípèsè Àṣírí lẹ́yìn-quantum ní kíkún.

---

![Infographic: the road to quantum-safe private ZEC in three steps drawn as houses. Step one, Live now: a house with a bonsai lock on the glass shopfront (NU8, transparent ZEC), an exit-only Sapling door and the Ironwood safe, whose funds can be recovered later (ZIP 2005). A note says Ironwood alone does not make Zcash quantum-safe. Step two, Migration and preparation: the same house with a shield-marked lock, and planned post-quantum encryption inside the existing shielded protocol to protect newly created shielded transactions. Step three, Ultimate goal: a castle for a new shielded pool that protects both the security and the privacy of funds against quantum-capable attackers, with designs in progress including Tachyon, not yet activated. A corner box recommends moving Sapling funds to Ironwood with your wallet, in small steps. The bottom line reads: Status as of Dec 20, 2026: plans and drafts. Sources: ZIP 2005, ZIP 219, ZIP 280, Zcash Community Forum.](/content-images/quantum-safe-roadmap.webp)

## Fún ta ni èyí?

Èyí jẹ́ ìtọ́sọ́nà fún àwọn olùní ZEC tí wọ́n ti gbọ́ nípa Ironwood, Tachyon, Bonsai àti àwọn àtúnṣe lẹ́yìn-quantum, ṣùgbọ́n tí wọn kò tíì dájú bí gbogbo wọn ṣe so pọ̀.

<br/>

## Ìṣòro náà nínú àwòrán kan

Láti ṣàlàyé rẹ̀: Ronú nípa àwọn owó rẹ gẹ́gẹ́ bí àwọn ohun iyebíye inú ilé tí a ti ti pa mọ́ (crypto elliptic curve). Kọ̀ǹpútà kúántọ̀mù tó lágbára tó lè ṣí àwọn ìkọ́ náà, nítorí náà a nílò láti ṣe ìmúdójúìwọ̀n wọn.

Àwọn ìṣòro pàtàkì ni olè jíjà, ṣíṣe èké àti ṣíṣí àwọn Ìṣípò Owó Àṣírí payá. A ń bójú tó ọ̀kọ̀ọ̀kan nínú wọn lọ́tọ̀, ó sì nílò ọ̀pọ̀ àtúnṣe.

<br/>

## Ibi tí a wà lónìí

### ZEC Gbangba: Bonsai (ń ṣiṣẹ́)

NU8 ṣe àgbékalẹ̀ irú Àdírẹ́sì Gbangba tuntun kan. Àwọn owó tí a bá fi ránṣẹ́ sí àwọn Àdírẹ́sì wọ̀nyí ni **Bonsai** ń dáàbò bo ([ZIP 274](https://zips.z.cash/zip-0274)), ètò Àmì-ìfọwọ́sí Kíríptógíràfì tí a gbé ka lórí hash. Lílo Bonsai jẹ́ ohun àṣàyàn. Àwọn Àdírẹ́sì àtijọ́ ṣì ń ṣiṣẹ́; ààbò àfikún ni o máa rí bí o bá gbé àwọn owó rẹ lọ sí Àdírẹ́sì Bonsai, tí Àpò Owó rẹ sì bá ṣe àtìlẹ́yìn fún un. Fún àlàyé sí i, wo ìkéde [Zcash Foundation](https://forum.zcashcommunity.com/t/60258).

### Sapling: jáde nìkan (ń ṣiṣẹ́)

Lẹ́yìn NU8 o kò lè fi owó tuntun kún Púùlù Sapling mọ́, ṣùgbọ́n o ṣì lè ná àti yọ àwọn owó Sapling tó ti wà nínú rẹ̀ jáde ([ZIP 219](https://zips.z.cash/zip-0219)).

### Ironwood: Púùlù tí a lè gba owó padà (ń ṣiṣẹ́)

Ironwood ni Púùlù Tí a dáàbò bò kẹrin ti Zcash, ó sì ń jẹ́ kí a lè gba owó padà nípasẹ̀ ìlànà ìgbàpadà bí ìkọlù kúántọ̀mù bá ṣẹlẹ̀ ([ZIP 2005](https://zips.z.cash/zip-2005)). Ní pàtàkì, ó jẹ́ àfikún ààbò tó dájú.

Àkíyèsí méjì láti inú ZIP 2005:
- Ironwood nìkan kò mú kí ìlànà náà dáàbò bo lòdì sí kúántọ̀mù. Ó kàn jẹ́ ìgbésẹ̀ kan sí ọ̀nà náà.
- Àwọn àlàyé ìmọ̀-ẹ̀rọ ṣì gbòòrò gan-an, ọ̀pọ̀ ìpinnu nípa àwòrán rẹ̀ kò tíì parí.

O kò lè gba owó rẹ padà láti inú Sprout, Sapling tàbí Orchard nípa ọ̀nà yẹn. Ètò náà ni láti gbé wọn sínú Ironwood.

<br/>

## Ohun tó ń bọ̀

### Àwọn ìpele mẹ́ta

ZODL ṣe àlàyé ìyípadà náà gẹ́gẹ́ bí ọ̀wọ́ Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì ([Zcash's Transition to Post-Quantum Security](https://forum.zcashcommunity.com/t/59915)):

1. **Fífi ààbò múlẹ̀.** Fífi Àmì-ìfọwọ́sí Kíríptógíràfì lẹ́yìn-quantum kún àwọn Ìṣípò Owó Gbangba, yíyọ àwọn Púùlù Tí a dáàbò bò àtijọ́ kúrò, àti mímúra sílẹ̀ fún àwọn ìmúdójúìwọ̀n tó kàn. NU8 jẹ́ apá rẹ̀ ([ZIP 280](https://zips.z.cash/zip-0280)).
2. **Àṣírí.** Ìṣàmìpamọ́ lẹ́yìn-quantum fún àwọn Ìṣípò Owó Tí a dáàbò bò tuntun.
3. **Ètò Ìlànà Tí a dáàbò bò lẹ́yìn-quantum.** Ṣíṣe ìfilọ́lẹ̀ Púùlù Tí a dáàbò bò tuntun tí ààbò àti Àṣírí wà ní ọkàn rẹ̀. [ZIP 219](https://zips.z.cash/zip-0219) mẹ́nuba Ironwood àti lẹ́yìn náà Tachyon gẹ́gẹ́ bí àwọn ìgbésẹ̀ sí ọ̀nà yẹn.

A ṣì nílò láti ṣiṣẹ́ lórí àwọn kúlẹ̀kúlẹ̀ àti àkókò ìmúṣẹ̀, nítorí náà kò sí ọjọ́ kankan ní ìpele yìí.

### Ibi tí Tachyon bá mu

Tachyon (ẹgbẹ́ Sean Bowe) dá lórí mímú kí Zcash lè ṣe ìmúgbòòrò agbára Nẹ́tíwọ́ọ̀kì sí i. Ó ṣe èyí nípa dín ìwọ̀n Ìṣípò Owó kù ní ìlọ́po 100 àti dídènà fún àwọn olùfọwọ́sí láti máa bójú tó ipò tí ń túbọ̀ tóbi sí i. Àṣírí lẹ́yìn-quantum ní kíkún tún jẹ́ àǹfààní mìíràn ([Project Tachyon](https://tachyon.z.cash/)). Ó tún ṣe àgbékalẹ̀ ọ̀nà tuntun fún àwọn Àpò Owó láti bá blockchain mu (ìmúṣiṣẹpọ̀ láìfihàn; wo àpilẹ̀kọ [Sean Bowe](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)). Alaye sí i nípa apá ìmúgbòòrò agbára Nẹ́tíwọ́ọ̀kì wà lójú-ewé [Project Tachyon](/zcash-tech/project-tachyon).

<br/>

## Ohun tí o nílò láti ṣe

1. Bí o bá ní àwọn owó nínú Púùlù Sapling, gbé wọn lọ sí Ironwood nípa lílo irinṣẹ́ ìṣíkiri Àpò Owó. Ó dára jù láti ṣe èyí díẹ̀díẹ̀ bí àkókò ti ń lọ, nítorí gbígbé gbogbo wọn lẹ́ẹ̀kan lè ṣí àlàyé púpọ̀ sí i payá.
2. Dúró títí Àpò Owó rẹ yóò fi ṣe àtìlẹ́yìn fún àwọn ohun èlò tó yẹ fún àwọn owó Gbangba. Máa ṣàyẹ̀wò pé Àpò Owó rẹ bá ohun tó yẹ mu kí o tó ṣe àyípadà kankan.

<br/>

## Àwọn àṣìṣe tó wọ́pọ̀

- **“NU8 ti mú kí gbogbo ZEC Àṣírí dáàbò bo lòdì sí kúántọ̀mù.”** NU8 kan apá Gbangba nìkan. A ó bójú tó apá Tí a dáàbò bò lẹ́yìn náà.
- **“Ironwood àti Tachyon jẹ́ ohun kan náà.”** Ironwood ti ń ṣiṣẹ́ láti July 2026. Tachyon jẹ́ àbá ọ̀tọ̀ nípa ìmúgbòòrò agbára Nẹ́tíwọ́ọ̀kì.
- **“Tí a bá lè gba owó padà, ó túmọ̀ sí pé ó dáàbò bo lòdì sí kúántọ̀mù.”** Ó túmọ̀ sí pé o lè gba owó rẹ padà nìkan. ZIP 2005 mú un ṣe kedere pé Ironwood nìkan kò tó.
- **“Mo gbọ́dọ̀ gbé ohun gbogbo lọ báyìí.”** O kò nílò láti yára, bẹ́ẹ̀ ni kò nílò láti gbé gbogbo owó rẹ lọ lẹ́ẹ̀kan náà. O lè máa ná àwọn owó àtijọ́ rẹ, kí o sì gbé wọn lọ nígbàkúgbà tí o bá fẹ́ nípa lílo Àwọn Irinṣẹ́ Àpò Owó rẹ.

<br/>

## Àlàyé àwọn ọ̀rọ̀

| Ọ̀rọ̀ | Ìtumọ̀ rẹ̀ ní èdè rọrùn |
|---|---|
| Post-quantum | A ṣe é kí ó máa dáàbò bo àní lòdì sí àwọn kọ̀ǹpútà kúántọ̀mù |
| Bonsai | Àmì-ìfọwọ́sí tí a gbé ka lórí hash, tó ń dáàbò bo àwọn Àdírẹ́sì Gbangba tuntun (ZIP 274) |
| Ironwood | Púùlù Tí a dáàbò bò tuntun jù lọ, tó ní àwọn Ẹyọ-owó tí a lè gba padà lẹ́yìn ìkọlù kúántọ̀mù (ZIP 2005) |
| Sapling | Púùlù Tí a dáàbò bò àtijọ́, tí a lè jáde kúrò nínú rẹ̀ nìkan báyìí |
| Tachyon | Àwòrán ìmúgbòòrò agbára Nẹ́tíwọ́ọ̀kì tí a dábàá fún Zcash, tí Àṣírí lẹ́yìn-quantum sì jẹ́ àbájáde àfikún |
| Oblivious synchronization | Ọ̀nà tuntun fún àwọn Àpò Owó láti bá chain mu, tí Tachyon ń lò |
| Recovery protocol | Ìlànà ọjọ́ iwájú fún gbígbà owó padà láti inú àwọn Ẹyọ-owó Ironwood lẹ́yìn ìkọlù kúántọ̀mù |

<br/>

## Àwọn ohun èlò ìtọ́kasí

- [ZIP 2005: Ironwood Quantum Recoverability](https://zips.z.cash/zip-2005)
- [ZIP 219: Disabling Addition of New Value to the Sapling Chain Value Pool](https://zips.z.cash/zip-0219)
- [ZIP 280: Deployment of the NU8 Network Upgrade](https://zips.z.cash/zip-0280)
- [ZIP 274: Bonsai, a Post-Quantum Transparent Signature Scheme](https://zips.z.cash/zip-0274)
- [Zcash Àgbègbè Ìjíròrò Àwùjọ: Transition to Post-Quantum Security ti Zcash (ZODL, Dec 4, 2026)](https://forum.zcashcommunity.com/t/59915)
- [Zcash Àgbègbè Ìjíròrò Àwùjọ: NU8 ń ṣiṣẹ́ (Zcash Foundation, Dec 17, 2026)](https://forum.zcashcommunity.com/t/60258)
- [Zcash Àgbègbè Ìjíròrò Àwùjọ: Ìmọ̀-ẹ̀rọ tó wà lẹ́yìn Ironwood àti ohun tó kọjá rẹ̀ (Dec 17, 2026)](https://forum.zcashcommunity.com/t/60255)
- [Project Tachyon](https://tachyon.z.cash/)
- [Sean Bowe: Tachyon, Scaling Zcash with Oblivious Synchronization (Apr 2, 2025)](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)

<br/>

## Àwọn ojú-ewé tó jọ mọ́ ọn

- [NU8, Ní Ìtúmọ̀ Rọrùn](/zcash-tech/nu8)
- [Bonsai, Ní Ìtúmọ̀ Rọrùn](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Sapling](/zcash-tech/sapling)
- [Ṣé Zcash jẹ́ Lẹ́yìn-quantum?](/zcash-tech/is-zcash-post-quantum)
- [Ààbò Lẹ́yìn-quantum](/zcash-tech/post-quantum-security)

_Ẹni tó kọ ọ̀rọ̀ yìí ni [Olly Okeev](https://x.com/OllyOkeev) fún ZecHub._
