# Ìfọwọ́sí Tútù Tí a dáàbò bò

> **Èrò pàtàkì:** Àpò Owó ẹlẹ́gbẹ́ kan rí ohun tó nílò láti kọ́ àti tọ́jú Ìṣípò Owó Tí a dáàbò bò. Àpò Owó hardware nìkan ló ní àṣẹ láti fọwọ́sí ìnáwó. Ìpín iṣẹ́ yìí ni gbogbo ète ìfọwọ́sí tútù Tí a dáàbò bò.

## Ní ṣókí

- Ìfọwọ́sí tútù máa ń pa spending key mọ́ sínú hardware wallet, ó sì jẹ́ kí Àpò Owó ẹlẹ́gbẹ́ tó wà lórí ayélujára ṣe gbogbo ohun yòókù.
- Ẹlẹ́gbẹ́ náà ní viewing key (UFVK). Ó lè rí ìṣe Tí a dáàbò bò rẹ, kó sì pèsè Ìṣípò Owó, ṣùgbọ́n kò lè fọwọ́sí ìnáwó.
- Ìṣípò Owó máa ń rìn láàárín àwọn méjèèjì gẹ́gẹ́ bí PCZT (Ìṣípò Owó Zcash tí a ṣẹ̀dá lápá kan). Ẹ̀rọ náà máa ń ṣàyẹ̀wò rẹ̀, fọwọ́ sí i, ó sì dá a padà.
- Lónìí, ìfọwọ́sí tútù Tí a dáàbò bò ń ṣiṣẹ́ pẹ̀lú Ledger, Keystone àti Hito, gbogbo wọn sì ń bá ara wọn mu sí Ironwood.

## Ipò gẹ́gẹ́ bí ẹ̀rọ

| Ẹ̀rọ | Ẹlẹ́gbẹ́ | Ọ̀nà ìsopọ̀ mọ́ ẹlẹ́gbẹ́ | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; wọ́n ń yọ àpù Zondax àtijọ́ kúrò ní lílò | USB tàbí Bluetooth | Ironwood nìkan |
| Keystone 3 Pro | Zodl, Vizor, Noir | Àwọn kóòdù QR (láìsí ìsopọ̀ sí nẹ́tíwọ́ọ̀kì) | Firmware 3.0.2 tàbí tuntun jù |
| Hito | Àpò Owó Hito fúnra rẹ̀, Android | Àwọn kóòdù QR àti Bluetooth | Ó ṣì ń lọ lọ́wọ́ |

## Ìdí tí a fi pín iṣẹ́ náà

Ìṣípò Owó Tí a dáàbò bò wúwo ju ti Gbangba lọ. Ó ní Ẹyọ-owó, nullifier, ẹ̀rí zero-knowledge àti Àmì-ìfọwọ́sí Kíríptógíràfì nínú. Hardware wallet ní ìrántí àti agbára ìṣirò díẹ̀, nítorí náà kò yẹ kó ṣe gbogbo rẹ̀. Ìfọwọ́sí tútù pín iṣẹ́ náà ní ìbámu pẹ̀lú ohun tó yẹ kí a gbẹ́kẹ̀ lé:

| Ìgbésẹ̀ | Ohun tó ń ṣe | Ibi tó ti ń ṣiṣẹ́ |
|---|---|---|
| Ìkọ́lé | Ó yan Ẹyọ-owó láti ná, ó ṣètò àwọn ohun tí a fi ń wọlé, ohun tí a ń jáde àti Owó Nẹ́tíwọ́ọ̀kì, ó sì mú nullifier jáde | Àpò Owó ẹlẹ́gbẹ́ |
| Ṣíṣe ẹ̀rí | Ó ṣe ẹ̀rí zero-knowledge (Halo 2 fún Orchard àti Ironwood, Groth16 fún Sapling) | Àpò Owó ẹlẹ́gbẹ́ |
| Ìfọwọ́sí | Ó ṣe Àmì-ìfọwọ́sí Kíríptógíràfì tó fúnni láṣẹ láti ná | Hardware wallet |

Ṣíṣe ẹ̀rí àti ìfọwọ́sí jẹ́ ohun méjì ọ̀tọ̀. Ẹ̀rí kan fi hàn pé Ìṣípò Owó tẹ̀lé àwọn òfin ìlànà náà. Àmì-ìfọwọ́sí kan fi hàn pé olówó fọwọ́ sí ìgbésẹ̀ ìgbàgbéyọ pàtó yìí. Ṣíṣe ẹ̀rí gba agbára púpọ̀, kò sì nílò àṣẹ ìkọ̀kọ̀. Ìfọwọ́sí rọrùn, ó sì nílò spending key, ìdí nìyẹn tí ó fi yẹ kí ó wà lórí ẹ̀rọ náà.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Àwọn kọ́kọ́rọ́: ohun tí ẹlẹ́gbẹ́ lè ní àti ohun tí kò lè ní

Púùlù Tí a dáàbò bò kọ̀ọ̀kan máa ń mú àwọn kọ́kọ́rọ́ rẹ̀ jáde gẹ́gẹ́ bí igi láti inú gbòǹgbò kan. Àṣẹ ìnáwó àti agbára wíwo jẹ́ ẹ̀ka méjì ọ̀tọ̀, ọ̀nà ìmújáde kọ́kọ́rọ́ sì ń lọ sí ọ̀nà kan ṣoṣo: a kò lè yí viewing key padà sí spending key.

- **Spending key.** Ó fúnni láṣẹ láti ná. Nínú ìfọwọ́sí tútù, ó máa ń wà nínú hardware wallet, a kì í sì í kó jáde kúrò níbẹ̀.
- **Full viewing key (FVK), tí a pín gẹ́gẹ́ bí Unified Full Viewing Key (UFVK).** A mú un jáde láti inú spending key. Ó jẹ́ kí sọ́fítíwè mọ̀ àti tú iṣẹ́ Tí a dáàbò bò ti Àpò Owó náà, títí kan àwọn ìsanwó tí ń jáde, àti ṣírò ìwọ́ntúnwọ̀nsì. Kò lè fúnni láṣẹ láti ná.
- **Àwọn Àdírẹ́sì tí a yà sọ́tọ̀.** Ọ̀pọ̀ Àdírẹ́sì tí a kò lè so pọ̀ máa ń lo viewing key kan náà, nítorí náà ṣíṣe púpọ̀ sí i kò fi iṣẹ́ àyẹ̀wò kún un.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Ìmújáde kọ́kọ́rọ́ ní Sapling àti Orchard: spending key kan pín sí kọ́kọ́rọ́ tó ń fúnni láṣẹ láti ná àti full viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash ti ya àwọn méjèèjì sọ́tọ̀ ní ìpele ìlànà, nítorí náà àwọn olùṣe hardware wallet ń lo ètò tó ti wà dípò kí wọ́n dá tiwọn sílẹ̀.

> **Ìkìlọ̀ nípa Àṣírí.** Àpò Owó ẹlẹ́gbẹ́ tó ní UFVK kò lè jí owó rẹ, ṣùgbọ́n ó lè rí gbogbo ìṣe Tí a dáàbò bò rẹ. Ó ní àṣẹ wíwo, kì í ṣe “ìwífún gbangba” lásán. Fi sọ́fítíwè ẹlẹ́gbẹ́ tí o gbẹ́kẹ̀ lé sí ẹ̀rọ rẹ.

## Ìyàsọ́tọ̀ kọ́kọ́rọ́

Ìyàsọ́tọ̀ kọ́kọ́rọ́ túmọ̀ sí pé àwọn kọ́kọ́rọ́ tó lè fúnni láṣẹ láti ná kì í jáde kúrò nínú hardware wallet rárá. Bí kọ̀ǹpútà tàbí fóònù tó ń ṣiṣẹ́ Àpò Owó ẹlẹ́gbẹ́ bá ní ìkọlù, olùkọlù lè wo ohun tí o ń ṣe tàbí yí Ìṣípò Owó tí a kò tíì fọwọ́ sí padà kí a tó fọwọ́ sí i, ṣùgbọ́n kò lè yọ spending key kúrò nínú ẹ̀rọ náà. Ìdí nìyẹn tí ẹ̀rọ náà fi gbọ́dọ̀ fi ohun tí ó fẹ́ fọwọ́ sí hàn ọ́, kí ó sì ṣàyẹ̀wò rẹ̀ fúnra rẹ̀ dípò kí ó fọwọ́ sí ohunkóhun tí ẹlẹ́gbẹ́ náà bá fi ránṣẹ́.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Ìyàsọ́tọ̀ kọ́kọ́rọ́: Àpò Owó ẹlẹ́gbẹ́ ló ń pèsè Ìṣípò Owó náà, hardware wallet nìkan ló sì lè fọwọ́ sí i" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: Ọ̀nà ìgbàgbéyọ fún fífi ránṣẹ́

PCZT dúró fún Ìṣípò Owó Zcash tí a ṣẹ̀dá lápá kan. Apoti àgbékalẹ̀ kan ni, tó ń gbé Ìṣípò Owó láàárín àwọn tó ń kọ́ ọ, kí kọ̀ǹpútà alágbára lè kó Ìṣípò Owó jọ, kó sì ṣe ẹ̀rí rẹ̀, nígbà tí ẹ̀rọ aláìlágbára ṣe àyẹ̀wò àti ìfọwọ́sí nìkan.

| # | Ipa | Ohun tó ń ṣe |
|---|---|---|
| 1 | Ẹlẹ́dàá | Ó bẹ̀rẹ̀ PCZT pẹ̀lú ìwífún gbogbogbò bíi ẹ̀dà Ìṣípò Owó, consensus branch id àti àwọn àmì Púùlù |
| 2 | Olùkọ́lé | Ó fi àwọn ohun tí a fẹ́ lò láti wọlé àti jáde kún un káàkiri Púùlù Gbangba, Sapling, Orchard tàbí Ironwood |
| 3 | Olùparí Ìwọlé àti Ìjáde | Ó kéde pé àwọn ohun ìwọlé àti ìjáde ti pé, ó ṣírò ìwífún Àmì-ìfọwọ́sí Kíríptógíràfì tó so mọ́ ọn, ó sì fọwọ́ sí ìnáwó àdánwò níbi tó ti yẹ |
| 4 | Olùmúra sílẹ̀ | Ó so àyíká ọ̀rọ̀ fún àwọn ipa tó tẹ̀ lé e mọ́ ọn, bíi viewing key, anchors àti ẹ̀rí Merkle |
| 5 | Olùṣe Ẹ̀rí àti Olùfọwọ́sí | Wọ́n ṣe ẹ̀rí àti àwọn Àmì-ìfọwọ́sí Kíríptógíràfì. Nínú àwọn ẹ̀dà PCZT ti òde òní, àwọn ipa méjèèjì yìí dá dúró lọ́tọ̀, wọ́n sì lè ṣiṣẹ́ lẹ́sẹẹsẹ tàbí lẹ́ẹ̀kan náà |
| 6 | Olùsopọ̀ | Ó so PCZT pọ̀ nígbà tí àwọn ẹ̀rọ ọ̀tọ̀ọ̀tọ̀ bá ń ṣiṣẹ́ lórí Ìṣípò Owó kan náà |
| 7 | Olùparí Ìnáwó àti Olùyọ jáde | Ó ṣàyẹ̀wò pé gbogbo ohun tó yẹ wà níbẹ̀, ó yọ ìwífún àárín kúrò, ó sì mú Ìṣípò Owó ìkẹyìn jáde tó ti ṣetán fún ìtànkálẹ̀ |

Olùfọwọ́sí kò lè gba àkójọ data àìtọ́ kankan kí ó sì fọwọ́ sí i. Ó nílò ìwífún tó tó láti jẹ́rìí pé ohun tó ń fọwọ́ sí bá ohun tí o fẹ́ fọwọ́ sí mu, bíi iye owó àti Àdírẹ́sì àwọn olùgbà, nígbà tó ń tẹ̀ lé ààlà tó muna lórí ìrántí àti ìwọ̀n firmware. Yíyọ iṣẹ́ ṣíṣe ẹ̀rí sí ẹlòmíràn tún túmọ̀ sí pé olùṣe ẹ̀rí náà rí iye Ẹyọ-owó, àwọn olùgbà àti commitments, bí ó tilẹ̀ jẹ́ pé kò ní àṣẹ láti ná.

Àwọn àbá méjì ń gbìyànjú láti yanjú ààlà kan náà láti ojú méjì: Owó ìtìlẹ́yìn ìwádìí fún pipeline ṣíṣe ẹ̀rí ní àkókò déédéé lórí àwọn hardware wallet orísun ṣíṣí ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) àti àbá [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), olùfọwọ́sí láìsí ìsopọ̀ sí nẹ́tíwọ́ọ̀kì orísun ṣíṣí tó ń fi PCZT ránṣẹ́ gba àlàfo ìsopọ̀. Àbá ni àwọn méjèèjì, wọn kò tíì di ọjà tí a tú síta.

Àbá kan ní Oṣù Kẹfà ọdún 2026 fún àkójọpọ̀ ìdánwò ìbáṣepọ̀ PCZT kan náà kò rí Owó ìtìlẹ́yìn gbà láti ọ̀dọ̀ Zcash Community Grants, nítorí náà kò sí àkójọpọ̀ ìdánwò kan ṣoṣo tó wọ́pọ̀ láàárín àwọn ètò lónìí ([ọ̀rọ̀ àpérò](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Àwọn ẹ̀rọ Ledger ní Secure Element tó ń ya ohun èlò kọ́kọ́rọ́ sọ́tọ̀ kúrò lọ́dọ̀ ẹ̀rọ agbàlejò. Ẹ̀rọ Ledger nílò àpù kan fún owó kọ̀ọ̀kan, Zcash sì ti ní méjì.

**Àpù àtijọ́: Zondax “Zcash Shielded”.** Zondax, Olùdàgbàsókè Sọ́fítíwè ẹni-kẹta, ló kọ́ ọ, wọ́n sì lò ó pẹ̀lú àwọn Àpò Owó ẹlẹ́gbẹ́ bíi Zkool. Ledger kéde pé òun yóò dá fífi í fúnni dúró ní November 5, 2026, ó sì sọ fún àwọn olùlò láti kó owó wọn ṣí lọ́dọ̀ọ́ kí ọjọ́ náà tó dé. Wo àwọn ojú ìrànlọ́wọ́ Ledger fún ipò rẹ̀ lọ́wọ́lọ́wọ́.

**Ìtìlẹ́yìn abinibi: Ledger Wallet Desktop.** Láti September 2026 ni Ledger Wallet Desktop ti ń ṣe àtìlẹ́yìn fún Zcash Tí a dáàbò bò ní tààrà, tí a sì ń fọwọ́ sí gbogbo ìgbésẹ̀ ìgbàgbéyọ lórí ẹ̀rọ Ledger. Ó bo ZEC tí ó wà nínú Ironwood nìkan. Kò fi owó Orchard tàbí Sapling hàn, bẹ́ẹ̀ ni kò ṣàkóso wọn. Gẹ́gẹ́ bí ojú ìwé àtilẹ̀wá, ó nílò Ledger Wallet Desktop 4.21 tàbí tuntun jù àti àpù ẹ̀rọ Zcash 3.9.4 tàbí tuntun jù, ó sì ń ṣe àtìlẹ́yìn fún ìgbésẹ̀ láti inú Púùlù aládàáni sí Púùlù aládàáni, fífi sínú ààbò, yíyọ kúrò nínú ààbò àti àwọn ọ̀rọ̀ ìfiránṣẹ́. ZEC Tí a dáàbò bò kò tíì sí lórí àpù fóònù alágbèéká Ledger.

**Ohun tó ń jáde kúrò nínú ẹ̀rọ náà.** Àpù Ledger Zcash lè kó viewing key jáde, yálà UFVK tàbí FVK Orchard. Kò ní iṣẹ́ kankan tó lè dá spending key padà. Kọ̀ǹpútà máa ń tọ́jú UFVK láti mú ìṣiṣẹ́ bá ìṣọ̀kan àti tọ́pinpin ìwọ́ntúnwọ̀nsì. Ẹ̀rọ náà ló ṣe Àmì-ìfọwọ́sí Kíríptógíràfì tó fúnni láṣẹ láti ná, ẹ̀rọ agbàlejò sì gba Àmì-ìfọwọ́sí yẹn nìkan. Ẹ̀rọ agbàlejò ló ń ṣe ẹ̀rí, Àmì-ìfọwọ́sí tó so mọ́ ọn àti ìkójọpọ̀ ìkẹyìn.

**Ìbáramu àkáǹtì.** Àpù àtijọ́ lo ètò ìmújáde kọ́kọ́rọ́ tó yàtọ̀ fún àkáǹtì Tí a dáàbò bò, nítorí náà a kò lè tún àwọn àkáǹtì Sapling rẹ̀ ṣe lásán pẹ̀lú àpù tuntun. Ìdí nìyẹn tí dídáwọ́ dúró fún àpù àtijọ́ fi ṣe pàtàkì fún ẹnikẹ́ni tó ti lò ó.

**Zkool.** Zkool ni arọ́pò Ywallet, èyí tí kò tún gba àtúnṣe, ó sì gbára lé àpù Zondax láti bá àwọn ẹ̀rọ Ledger sọ̀rọ̀. Àwọn orísun tí mo lè ṣí kò sọ bí Zkool yóò ṣe so pọ̀ mọ́ àwọn ẹ̀rọ Ledger lẹ́yìn tí àpù àtijọ́ bá ti lọ.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone àti Hito: ohun tí ẹlẹ́gbẹ́ ń gbà àti ohun tó ń dúró sínú ẹ̀rọ náà" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone jẹ́ hardware wallet tí kò ní ìsopọ̀ sí nẹ́tíwọ́ọ̀kì: ó ń pààrọ̀ data pẹ̀lú ẹlẹ́gbẹ́ nípasẹ̀ àwọn kóòdù QR nìkan, kì í ṣe nípasẹ̀ okùn tàbí ìsopọ̀ alailowaya nígbà ìfọwọ́sí.

Nígbà tí o bá so Keystone pọ̀ mọ́ Àpò Owó ẹlẹ́gbẹ́ bíi Zodl (tí a ń pè tẹ́lẹ̀ ní Zashi), a máa ń gbé UFVK láti Keystone lọ sí àpù náà. Àpù náà máa ń lò ó láti wá àwọn Ìṣípò Owó Tí a dáàbò bò tó ń wọlé, mọ ìwọ́ntúnwọ̀nsì, ó sì máa ń ka iṣẹ́ Tí a dáàbò bò. Irúgbìn àti spending key máa ń dúró sínú Keystone, kò sì sí ohun tó jáde kúrò ní ẹ̀rọ náà tó tó láti gbé owó. Ìdí nìyẹn tí a fi ka ìsopọ̀ yìí sí ibi ìpamọ́ tútù Tí a dáàbò bò.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone ń fi viewing key rẹ̀ ránṣẹ́ sí àpù ẹlẹ́gbẹ́ gẹ́gẹ́ bí kóòdù QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Láti ná, ẹlẹ́gbẹ́ náà kọ́ Ìṣípò Owó náà, ó sì fi kóòdù QR tí a kò tíì fọwọ́ sí hàn. Keystone ṣàyẹ̀wò rẹ̀, túmọ̀ rẹ̀, fi àwọn kúlẹ̀kúlẹ̀ rẹ̀ hàn lórí ojú ìbòjú fún ọ láti ṣàyẹ̀wò, fọwọ́ sí i, ó sì dá àbájáde tí a fọwọ́ sí padà gẹ́gẹ́ bí kóòdù QR kí àpù lè tàn káàkiri.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Ìṣàn ìnáwó Keystone: kóòdù QR tí a kò tíì fọwọ́ sí lọ sí ẹ̀rọ náà, kóòdù QR tí a fọwọ́ sí padà sí àpù" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Fún Ironwood, ìtọ́sọ́nà ìṣípò Keystone nílò firmware 3.0.2 tàbí tuntun jù lórí Keystone 3 Pro, èyí tó jẹ́ firmware Cypherpunk. O kò lè padà sí firmware Multi-Coin tàbí Bitcoin-Only nígbà tí o bá ti yí sí i. Firmware 3.0.2 fi ìfọwọ́sí PCZT ní ìpele kún fún Zcash. Ìtọ́sọ́nà náà dárúkọ Zodl 3.9.0 tàbí tuntun jù, Vizor 0.0.39 tàbí tuntun jù, àti Noir gẹ́gẹ́ bí àwọn ẹlẹ́gbẹ́, ó sì sọ pé owó Orchard kò ní parẹ́, kò sì sí àkókò ìkẹyìn fún ìṣípò. Wo ìtọ́sọ́nà ìṣípò Keystone [Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito ń lo àwòṣe tó jọra, ṣùgbọ́n ó wá pẹ̀lú Àpò Owó Android tirẹ̀. Nígbà tí a bá ń ṣètò àkáǹtì hardware náà, àpù náà gba UFVK, Àdírẹ́sì Ìṣọ̀kan, àtẹ̀jáde ìdánimọ̀ irúgbìn ZIP-32 àti nẹ́tíwọ́ọ̀kì náà. Àtẹ̀jáde ìdánimọ̀ irúgbìn náà ń dá àkáǹtì kọ̀ọ̀kan mọ̀ nìkan, kò sì fúnni ní agbára ìnáwó. Àpù náà kò gba irúgbìn tàbí spending key rárá.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Ìbẹ̀rẹ̀ lílo Hito: àpù Android gba viewing key, Àdírẹ́sì, àtẹ̀jáde ìdánimọ̀ irúgbìn àti nẹ́tíwọ́ọ̀kì" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Gẹ́gẹ́ bí àwọn ibi-afẹ́ ìdàgbàsókè tí a tẹ̀ jáde láti ọ̀dọ̀ Hito, ìlànà ṣíṣẹ̀dá PCZT tí a kò tíì fọwọ́ sí, kó jáde, fọwọ́ sí i láìsí ìsopọ̀ sí nẹ́tíwọ́ọ̀kì, kí o sì kó PCZT tí a fọwọ́ sí padà wọlé ti ń ṣiṣẹ́, pẹ̀lú ìgbéjáde Bluetooth àti ìkójáde QR BBQr fún PCZT tí a fọwọ́ sí. Firmware tó dúró ṣinṣin àti ìtújáde tó gbòòrò ṣì ń lọ lọ́wọ́ nígbà tí a ṣàyẹ̀wò ojú ìwé yìí gbẹ̀yìn.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Ìṣàn ìfọwọ́sí Hito: àpù náà ṣẹ̀dá PCZT, Hito fọwọ́ sí i láìsí ìsopọ̀ sí nẹ́tíwọ́ọ̀kì, àpù náà sì kó PCZT tí a fọwọ́ sí wọlé" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ohun tí Ironwood yí padà fún àwọn olùfọwọ́sí

Ironwood (NU6.3) bẹ̀rẹ̀ iṣẹ́ ní July 28, 2026 ní Búlọ́ọ̀kù 3,428,143. Púùlù tuntun Tí a dáàbò bò ni, tí a kọ́ láti inú ìlànà Orchard, tó ní igi commitment tirẹ̀, àkójọ nullifier tirẹ̀ àti Púùlù iye tirẹ̀. Orchard di ohun tí a lè ná nìkan, nítorí náà owó Tí a dáàbò bò tuntun máa ń lọ sí Ironwood. Wo [Ironwood](/zcash-tech/ironwood) fún ìdí rẹ̀.

Fún hardware wallet, èyí túmọ̀ sí pé:

- **Viewing key ṣì ń ṣiṣẹ́.** [ZIP 326](https://zips.z.cash/zip-0326) so olùgbà àti viewing key tó ń wọlé mọ́ ìlànà Orchard dípò Púùlù kan ṣoṣo, nítorí náà kọ́kọ́rọ́ kan náà ń tú àwọn Ẹyọ-owó Orchard àti Ironwood méjèèjì. Àwọn Àpò Owó àti ẹ̀rọ ṣì ní láti ṣe àtúnṣe láti lè lo Púùlù tuntun náà.
- **Ẹ̀dà PCZT tuntun.** Gẹ́gẹ́ bí ojú ìwé àtilẹ̀wá, Ironwood fi PCZT v2 kún un pẹ̀lú àkójọpọ̀ Ironwood ọ̀tọ̀, Ìṣípò Owó ẹ̀dà 6 àti sighash tuntun. Nínú sighash yẹn, a yọ àwọn anchor Orchard àti Ironwood kúrò, nítorí náà ẹ̀rọ náà gbọ́dọ̀ tún sighash náà ṣe fúnra rẹ̀ dípò kí ó gbẹ́kẹ̀ lé ohun tí ẹlẹ́gbẹ́ sọ pé òun ń fọwọ́ sí. Àwòṣe ìyàsọ́tọ̀ kò yí padà: ẹ̀rọ náà ṣì ń dá Àmì-ìfọwọ́sí Kíríptógíràfì tó fúnni láṣẹ láti ná nìkan padà.
- **Ìṣípò nílò ọ̀pọ̀ Àmì-ìfọwọ́sí Kíríptógíràfì.** Iye tó ń kọjá láàárín àwọn Púùlù hàn gbangba, nítorí náà Àpò Owó lè pín ìṣípò sí ọ̀pọ̀ Ìṣípò Owó lórí àkókò kan. Ìdí nìyẹn tí ìfọwọ́sí PCZT ní ìpele fi ṣe pàtàkì fún hardware wallet. Ìtọ́sọ́nà Keystone ṣàlàyé àṣàyàn “Migrate with Privacy” ti Zodl, tó pín ìwọ́ntúnwọ̀nsì sí iye déédéé, tó sì ń tú ìtànkálẹ̀ jáde ní ìpele, ó sì ṣàkíyèsí pé ṣíṣípò gbogbo ìwọ́ntúnwọ̀nsì nínú Ìṣípò Owó kan ṣoṣo máa ń tú gbogbo iye rẹ̀ payá.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Bí ìtìlẹ́yìn hardware wallet ṣe yí padà láti Sapling sí Orchard sí Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Àwọn ìbéèrè tó wọ́pọ̀

<FaqItem q="Ǹjẹ́ Àpò Owó ẹlẹ́gbẹ́ lè ná owó mi?">

Rárá. Ó ní viewing key, tó lè rí iṣẹ́ ṣùgbọ́n kò lè ṣe Àmì-ìfọwọ́sí Kíríptógíràfì tó fúnni láṣẹ láti ná. Hardware wallet nìkan ló lè ṣe é.

</FaqItem>

<FaqItem q="Ǹjẹ́ Àpò Owó ẹlẹ́gbẹ́ lè rí ìwọ́ntúnwọ̀nsì àti Ìṣípò Owó mi?">

Bẹ́ẹ̀ ni. UFVK máa ń ṣí gbogbo iṣẹ́ Tí a dáàbò bò fún àwọn Púùlù tó bo, títí kan àwọn ìsanwó tí ń jáde. Ìfọwọ́sí tútù ń dáàbò bo owó rẹ, kì í dáàbò bo Àṣírí rẹ lọ́wọ́ àpù ẹlẹ́gbẹ́.

</FaqItem>

<FaqItem q="Kí ló máa ṣẹlẹ̀ tí kọ̀ǹpútà mi bá ní malware?">

Olùkọlù lè wo ohun tí o ń ṣe tàbí yí Ìṣípò Owó tí a kò tíì fọwọ́ sí padà. Ojú ìbòjú ẹ̀rọ náà ló ń dáàbò bò ọ́: ṣàyẹ̀wò iye àti olùgbà níbẹ̀, nítorí ẹ̀rọ náà ló ń ṣàyẹ̀wò àti fọwọ́ sí i fúnra rẹ̀.

</FaqItem>

<FaqItem q="Kí ló dé tí hardware wallet kò fi lè ṣe gbogbo rẹ̀?">

Ẹ̀rí Tí a dáàbò bò nílò ìrántí àti agbára ìṣirò tó pọ̀ ju ohun tí ẹ̀rọ ìfọwọ́sí ní lọ. Ṣíṣe ẹ̀rí kò nílò àṣẹ ìkọ̀kọ̀, nítorí náà ẹlẹ́gbẹ́ náà ló ń ṣe é, ẹ̀rọ náà sì ń fọwọ́ sí i nìkan.

</FaqItem>

<FaqItem q="Ṣé mo nílò láti ṣe ohunkóhun nípa àyípadà àpù Ledger?">

Bí o bá ti lo àpù Zondax “Zcash Shielded” àtijọ́, Ledger sọ pé òun yóò dá fífi í fúnni dúró ní November 5, 2026, ó sì gba àwọn olùlò níyànjú láti kó owó wọn ṣí kí ọjọ́ náà tó dé. Ledger Wallet Desktop ń ṣe àtìlẹ́yìn fún Ironwood ZEC nìkan, nítorí náà ṣàyẹ̀wò àwọn ojú ìrànlọ́wọ́ Ledger kí o tó kó owó Sapling tàbí Orchard ṣí.

</FaqItem>

## Àwọn ohun èlò ìtọ́kasí

- [Keystone: Ìtọ́sọ́nà ìṣípò Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: bí o ṣe lè lo ìwọ́ntúnwọ̀nsì ZEC rẹ nínú Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Ọ̀nà síwájú fún Ledger àti Zcash (àpérò)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: àwọn Àpò Owó àti ìkàwé sọ́fítíwè tí a ṣe àtúnṣe (àpérò)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito ìbéèrè Owó ìtìlẹ́yìn hardware wallet (àpérò)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Àwọn ojú ìwé tó jọ mọ́ ọn

- [Viewing Keys](/zcash-tech/viewing-keys) - ohun tí viewing key lè ṣe àti ohun tí kò lè ṣe
- [Ironwood](/zcash-tech/ironwood) - Púùlù tí ìtẹ́wọ́gbà rẹ̀ yí ìtìlẹ́yìn hardware wallet padà
- [Halo](/zcash-tech/halo) - ètò ẹ̀rí tó wà lẹ́yìn Orchard àti Ironwood
- [Zcash Ìmúṣiṣẹ́pọ̀ Àpò Owó](/zcash-tech/zcash-wallet-syncing) - bí Àpò Owó ẹlẹ́gbẹ́ ṣe ń rí àwọn Ẹyọ-owó rẹ
