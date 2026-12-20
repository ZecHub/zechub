# Ìfọwọ́sí Òtútù fún Tí a dáàbò bò

> **Èrò pàtàkì:** Àpò Owó alábàáṣiṣẹ́ máa ń rí ohun tí ó nílò láti kọ́ àti tọ́pa Ìṣípò Owó Tí a dáàbò bò. Àpò Owó hardware nìkan ló ní àṣẹ láti fọwọ́sí ìnáwó. Ìpínyà yẹn ni gbogbo ète ìfọwọ́sí òtútù fún Tí a dáàbò bò.

## Ní ṣókí

- Ìfọwọ́sí òtútù máa ń pa spending key mọ́ sínú Àpò Owó hardware, ó sì jẹ́ kí Àpò Owó alábàáṣiṣẹ́ tó wà lórí ayélujára ṣe gbogbo ohun yòókù.
- Àpò alábàáṣiṣẹ́ náà ní viewing key (UFVK). Ó lè rí ìṣe Tí a dáàbò bò rẹ, kí ó sì pèsè Ìṣípò Owó, ṣùgbọ́n kò lè fọwọ́sí ìnáwó.
- Ìṣípò Owó máa ń rìn láàárín àwọn méjèèjì gẹ́gẹ́ bí PCZT (Ìṣípò Owó Zcash Tí a ṣẹ̀dá ní apá kan). Ẹ̀rọ náà máa ń ṣàyẹ̀wò rẹ̀, ó fọwọ́ sí i, ó sì dá a padà.
- Lónìí, ìfọwọ́sí òtútù fún Tí a dáàbò bò ń ṣiṣẹ́ pẹ̀lú Ledger, Keystone àti Hito, gbogbo wọn sì ń bá Ironwood mu.

## Ipò gẹ́gẹ́ bí ẹ̀rọ

| Ẹ̀rọ | Alábàáṣiṣẹ́ | Ọ̀nà ìsopọ̀ mọ́ alábàáṣiṣẹ́ | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; a ń yọ àpù Zondax àtijọ́ kúrò ní lílò | USB tàbí Bluetooth | Ironwood nìkan |
| Keystone 3 Pro | Zodl, Vizor, Noir | Àwọn kóòdù QR (láìsí ìsopọ̀ sí nẹ́tíwọ́ọ̀kì) | Firmware 3.0.2 tàbí tuntun jù |
| Hito | Àpò Owó Hito fúnra rẹ̀ Android | Àwọn kóòdù QR àti Bluetooth | Ń bẹ̀rẹ̀ sí í dàgbàsókè |

## Ìdí tí a fi pín iṣẹ́ náà

Ìṣípò Owó Tí a dáàbò bò wúwo ju ti Gbangba lọ. Ó ní àwọn ẹyọ-owó, nullifier, zero-knowledge proof àti àwọn àmì-ìfọwọ́sí. Àpò Owó hardware ní ìrántí àti agbára ìṣirò díẹ̀, nítorí náà kò yẹ kí ó ṣe gbogbo rẹ̀. Ìfọwọ́sí òtútù pín iṣẹ́ náà gẹ́gẹ́ bí ohun tí a nílò láti gbẹ́kẹ̀ lé:

| Ìgbésẹ̀ | Ohun tí ó ń ṣe | Ibi tí ó ti ń ṣiṣẹ́ |
|---|---|---|
| Ìkọ́lé | Yan àwọn ẹyọ-owó láti ná, ṣètò àwọn ohun tí a fi wọlé, ohun tí a mú jáde àti owó nẹ́tíwọ́ọ̀kì, ó sì ṣe àgbékalẹ̀ nullifier | Àpò Owó alábàáṣiṣẹ́ |
| Ṣíṣe proof | Ṣe àgbékalẹ̀ proof zero-knowledge (Halo 2 fún Orchard àti Ironwood, Groth16 fún Sapling) | Àpò Owó alábàáṣiṣẹ́ |
| Ìfọwọ́sí | Ṣe àgbékalẹ̀ Àmì-ìfọwọ́sí Kíríptógíràfì tó fún ìnáwó ní àṣẹ | Àpò Owó hardware |

Ṣíṣe proof àti ìfọwọ́sí jẹ́ ohun méjì ọ̀tọ̀. Proof kan fi hàn pé Ìṣípò Owó náà tẹ̀lé àwọn òfin ìlànà. Àmì-ìfọwọ́sí kan fi hàn pé olówó fọwọ́ sí ìgbésẹ̀ pàtó yìí. Ṣíṣe proof ná agbára púpọ̀, kò sì nílò àṣẹ aṣírí. Ìfọwọ́sí rọrùn, ó sì nílò spending key, ìdí nìyẹn tí ó fi yẹ kí ó wà lórí ẹ̀rọ náà.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Àwọn kọ́kọ́rọ́: ohun tí alábàáṣiṣẹ́ lè ní àti ohun tí kò lè ní

Púùlù Tí a dáàbò bò kọ̀ọ̀kan máa ń ṣe àgbékalẹ̀ àwọn kọ́kọ́rọ́ rẹ̀ gẹ́gẹ́ bí igi láti inú gbòǹgbò kan. Àṣẹ ìnáwó àti agbára wíwo jẹ́ ẹ̀ka méjì ọ̀tọ̀, ìtọ́pasẹ̀ ìpilẹ̀ṣẹ̀ sì ń lọ sí ọ̀nà kan ṣoṣo: a kò lè yí viewing key padà sí spending key.

- **Spending key.** Ó fúnni ní àṣẹ láti ná. Nínú ìfọwọ́sí òtútù, ó máa ń dúró sínú Àpò Owó hardware, a kì í sì í kó jáde rí.
- **Full viewing key (FVK), tí a pín gẹ́gẹ́ bí Unified Full Viewing Key (UFVK).** A ṣe àgbékalẹ̀ rẹ̀ láti inú spending key. Ó jẹ́ kí sọ́fítíwè mọ Ìṣe Tí a dáàbò bò ti Àpò Owó náà, kí ó sì tú u, títí kan àwọn ìsanwó tí ń jáde, àti láti ṣe ìṣirò ìwọ̀ntúnwọ̀nsì. Kò lè fúnni ní àṣẹ ìnáwó.
- **Àwọn Àdírẹ́sì Kírípítò onírúurú.** Ọ̀pọ̀ Àdírẹ́sì Kírípítò tí a kò lè so pọ̀ máa ń lo viewing key kan náà, nítorí náà ṣíṣe púpọ̀ sí i kì í fi iṣẹ́ ṣíṣàyẹ̀wò kún un.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Ìtọ́pasẹ̀ ìpilẹ̀ṣẹ̀ kọ́kọ́rọ́ nínú Sapling àti Orchard: spending key kan pín sí kọ́kọ́rọ́ tó fúnni ní àṣẹ ìnáwó àti full viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash ti ya àwọn méjèèjì sọ́tọ̀ ní ìpele ìlànà tẹ́lẹ̀, nítorí náà àwọn olùṣe Àpò Owó hardware ń lo ètò tó ti wà dípò kí wọ́n dá tiwọn sílẹ̀.

> **Ìkìlọ̀ nípa Àṣírí.** Àpò Owó alábàáṣiṣẹ́ tó ní UFVK kò lè jí owó rẹ, ṣùgbọ́n ó lè rí gbogbo ìṣe Tí a dáàbò bò rẹ. Ó ní àṣẹ wíwo, kì í ṣe “ìwífún gbangba” lásán. Fi sọ́fítíwè alábàáṣiṣẹ́ tí o gbẹ́kẹ̀ lé sí ẹ̀rọ rẹ.

## Ìyàsọ́tọ̀ kọ́kọ́rọ́

Ìyàsọ́tọ̀ kọ́kọ́rọ́ túmọ̀ sí pé àwọn kọ́kọ́rọ́ tó lè fúnni ní àṣẹ ìnáwó kì í jáde kúrò ní Àpò Owó hardware láéláé. Tí kọ̀ǹpútà tàbí fóònù tó ń ṣiṣẹ́ Àpò Owó alábàáṣiṣẹ́ bá ní ìṣòro ààbò, olùkọlù lè lè wo ohun tí o ń ṣe tàbí yí Ìṣípò Owó tí a kò tíì fọwọ́ sí padà kí a tó fọwọ́ sí i, ṣùgbọ́n kò lè yọ spending key kúrò nínú ẹ̀rọ náà. Ìdí nìyẹn tí ẹ̀rọ náà fi gbọ́dọ̀ fi ohun tí ó fẹ́ fọwọ́ sí hàn ọ́, kí ó sì ṣàyẹ̀wò rẹ̀ fúnra rẹ̀, dípò kí ó fọwọ́ sí ohunkóhun tí alábàáṣiṣẹ́ bá fi ránṣẹ́.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Ìyàsọ́tọ̀ kọ́kọ́rọ́: Àpò Owó alábàáṣiṣẹ́ ló pèsè Ìṣípò Owó, Àpò Owó hardware nìkan ló sì lè fọwọ́ sí i" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: Ọ̀nà ìfiránṣẹ́ láàárín àwọn ẹ̀ka

PCZT dúró fún Ìṣípò Owó Zcash Tí a ṣẹ̀dá ní apá kan. Ó jẹ́ àpò ìwífún tí a ṣe déédéé, tó ń gbé Ìṣípò Owó láàárín àwọn olùkópa tó ń kọ́ ọ, kí kọ̀ǹpútà alágbára lè kó Ìṣípò Owó jọ, kí ó sì ṣe proof rẹ̀, nígbà tí ẹ̀rọ tí agbára rẹ̀ ní ààlà ń ṣàyẹ̀wò àti fọwọ́ sí i nìkan.

| # | Iṣẹ́ | Ohun tí ó ń ṣe |
|---|---|---|
| 1 | Olùdá | Bẹ̀rẹ̀ PCZT pẹ̀lú dátà àpapọ̀ bíi ẹ̀dà Ìṣípò Owó, consensus branch id àti àwọn àsíá Púùlù |
| 2 | Olùkọ́lé | Ṣàfikún àwọn ohun tí a fẹ́ fi wọlé àti mú jáde káàkiri àwọn Púùlù Gbangba, Sapling, Orchard tàbí Ironwood |
| 3 | Olùparí Ìwọlé àti Ìjáde | Kéde pé àwọn ohun tí a fi wọlé àti mú jáde ti pé, ṣe ìṣirò dátà binding signature, ó sì fọwọ́ sí àwọn ìnáwó àpẹẹrẹ níbi tí ó bá yẹ |
| 4 | Olùmúdójúìwọ̀n | So àyíká ọ̀rọ̀ fún àwọn ipa tó tẹ̀lé mọ́ ọn, bíi viewing key, anchors àti àwọn ẹ̀rí Merkle |
| 5 | Olùṣe Proof àti Olùfọwọ́sí | Ṣe àgbékalẹ̀ proof àti àwọn àmì-ìfọwọ́sí. Nínú àwọn ẹ̀dà PCZT òde òní, àwọn ipa méjì yìí dá dúró lọ́tọ̀, wọ́n sì lè ṣiṣẹ́ lẹ́sẹẹsẹ tàbí ní àkókò kan náà |
| 6 | Olùsọdipúpọ̀ | Dà PCZT pọ̀ nígbà tí àwọn ẹ̀rọ ọ̀tọ̀ọ̀tọ̀ bá ń ṣiṣẹ́ lórí Ìṣípò Owó kan náà |
| 7 | Olùparí Ìnáwó àti Olùyọ̀jáde | Ṣàyẹ̀wò pé gbogbo ohun tó yẹ wà níbẹ̀, yọ dátà àárín kúrò, ó sì ṣe àgbékalẹ̀ Ìṣípò Owó ìkẹyìn tó ti ṣetán láti tàn káàkiri |

Olùfọwọ́sí kò lè gba àkójọpọ̀ dátà èyíkéyìí kí ó sì fọwọ́ sí i. Ó nílò dátà tó pé láti jẹ́rìí pé ohun tó ń fọwọ́ sí bá ohun tí o fẹ́ fọwọ́ sí mu, bí iye owó àti Àdírẹ́sì Kírípítò olùgbà, nígbà tí ó ń tẹ̀lé àwọn ààlà líle lórí ìrántí àti ìwọ̀n firmware. Ṣíṣe kí ẹlòmíràn ṣe proof tún túmọ̀ sí pé olùṣe proof rí iye ẹyọ-owó, àwọn olùgbà àti commitments, bí ó tilẹ̀ jẹ́ pé kò ní àṣẹ láti ná.

Àwọn àbá méjì ń gbìyànjú láti yanjú ààlà kan náà láti ojú ìhà ọ̀tọ̀ọ̀tọ̀: owó ìtìlẹ́yìn ìwádìí fún pipeline ṣíṣe proof tó ní àkókò déédéé lórí àwọn Àpò Owó hardware orísun-ṣíṣí ([Owó ìtìlẹ́yìn #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) àti [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381) tí a dábàá, olùfọwọ́sí aláìsí ìsopọ̀ sí nẹ́tíwọ́ọ̀kì orísun-ṣíṣí tó ń fi PCZT kọjá àlàfo ìsopọ̀. Àbá ni àwọn méjèèjì, wọn kò tíì di ọjà tó wà nílẹ̀.

Àbá kan ní Oṣù Kẹfà ọdún 2026 fún àpapọ̀ PCZT ìbáramu kò rí owó ìtìlẹ́yìn gbà láti ọ̀dọ̀ Zcash Community Grants, nítorí náà kò sí àkójọpọ̀ ìdánwò àpapọ̀ káàkiri àwọn ìmúṣẹ lónìí ([ìjíròrò lórí forum](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Àwọn ẹ̀rọ Ledger ní Secure Element tó ń pa ohun èlò kọ́kọ́rọ́ mọ́ sọ́tọ̀ kúrò lọ́dọ̀ ẹ̀rọ agbalejò. Ẹ̀rọ Ledger nílò àpù kan fún owó kọ̀ọ̀kan, Zcash sì ti ní méjì.

**Àpù àtijọ́: Zondax “Zcash Tí a dáàbò bò”.** Zondax, Olùdàgbàsókè Sọ́fítíwè ẹni-kẹta, ló kọ́ ọ, a sì lò ó pẹ̀lú àwọn Àpò Owó alábàáṣiṣẹ́ bíi Zkool. Ledger kéde pé òun yóò dá títà rẹ̀ dúró ní ọjọ́ 5 Oṣù Kọkànlá ọdún 2026, ó sì sọ fún àwọn olùlò pé kí wọ́n kó owó wọn kúrò níbẹ̀ ṣáájú ọjọ́ yẹn. Ṣàyẹ̀wò àwọn ojú ìwé ìrànlọ́wọ́ Ledger fún ipò rẹ̀ lọ́wọ́lọ́wọ́.

**Ìtìlẹ́yìn abẹ́lé: Ledger Wallet Desktop.** Láti Oṣù Kẹsán ọdún 2026, Ledger Wallet Desktop ti ń ṣe àtìlẹ́yìn fún Zcash Tí a dáàbò bò ní tààrà, gbogbo ìṣípò owó sì máa ń gba ìfọwọ́sí lórí ẹ̀rọ Ledger. Ó kan ZEC tó wà nínú Ironwood nìkan. Kò fi àwọn owó Orchard tàbí Sapling hàn, bẹ́ẹ̀ ni kò ṣàkóso wọn. Gẹ́gẹ́ bí ojú ìwé àkọ́kọ́ ti sọ, ó nílò Ledger Wallet Desktop 4.21 tàbí tuntun jù àti àpù ẹ̀rọ Zcash 3.9.4 tàbí tuntun jù; ó sì ń ṣe àtìlẹ́yìn fún ìṣípò láti ikọ̀kọ̀ sí ikọ̀kọ̀, fífi owó sínú Tí a dáàbò bò, yíyọ owó kúrò nínú rẹ̀ àti àwọn ọ̀rọ̀ ìfiránṣẹ́. ZEC Tí a dáàbò bò kò tíì sí lórí àpù alágbèéká ti Ledger.

**Ohun tó jáde kúrò nínú ẹ̀rọ náà.** Àpù Ledger Zcash lè kó viewing key jáde, yálà UFVK tàbí FVK Orchard. Kò ní iṣẹ́ kankan tó lè dá spending key padà. Kọ̀ǹpútà máa ń tọ́jú UFVK láti mú ìbáṣiṣẹ́ bá dátà àti láti tọ́pa ìwọ̀ntúnwọ̀nsì. Ẹ̀rọ náà máa ń ṣe Àmì-ìfọwọ́sí Kíríptógíràfì tó fúnni ní àṣẹ ìnáwó, ẹ̀rọ agbalejò náà sì ń gba àmì-ìfọwọ́sí yẹn nìkan. Ẹ̀rọ agbalejò náà ló ń ṣe proof, binding signature àti àkójọpọ̀ ìkẹyìn.

**Ìbáramu àkáǹtì.** Àpù àtijọ́ náà lo ètò ìtọ́pasẹ̀ ìpilẹ̀ṣẹ̀ mìíràn fún àwọn àkáǹtì Tí a dáàbò bò, nítorí náà a kò lè tún àwọn àkáǹtì Sapling rẹ̀ ṣe pẹ̀lú àpù tuntun lásán. Ìdí nìyẹn tí fífi àpù àtijọ́ sílẹ̀ fi ṣe pàtàkì fún ẹnikẹ́ni tó lò ó.

**Zkool.** Zkool ni arọ́pò Ywallet, èyí tí kò tún gba àtúnṣe mọ́, ó sì gbára lé àpù Zondax láti bá àwọn ẹ̀rọ Ledger sọ̀rọ̀. Àwọn orísun tí mo lè ṣí kò sọ bí Zkool yóò ṣe so pọ̀ mọ́ àwọn ẹ̀rọ Ledger lẹ́yìn tí àpù àtijọ́ bá ti lọ.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone àti Hito: ohun tí alábàáṣiṣẹ́ ń gbà àti ohun tí ó dúró sínú ẹ̀rọ náà" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone jẹ́ Àpò Owó hardware tí kò ní ìsopọ̀ sí nẹ́tíwọ́ọ̀kì: ó máa ń pín dátà pẹ̀lú alábàáṣiṣẹ́ nípasẹ̀ àwọn kóòdù QR nìkan, kò sì lo okùn tàbí ìsopọ̀ alailowaya nígbà ìfọwọ́sí.

Tí o bá so Keystone pọ̀ mọ́ Àpò Owó alábàáṣiṣẹ́ bíi Zodl (tí a ń pè tẹ́lẹ̀ ní Zashi), a máa ń gbé UFVK láti Keystone lọ sí àpù náà. Àpù náà máa ń lò ó láti wá àwọn Ìṣípò Owó Tí a dáàbò bò tó ń wọlé, ṣe ìṣirò ìwọ̀ntúnwọ̀nsì àti ka ìṣe Tí a dáàbò bò. Irúgbìn àti àwọn spending key máa ń dúró sínú Keystone, kò sì sí ohun tó jáde kúrò nínú ẹ̀rọ náà tó tó láti gbé owó. Ìdí nìyẹn tí a fi ka ìsopọ̀ yìí sí ibi ìpamọ́ òtútù fún Tí a dáàbò bò.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone fi viewing key rẹ̀ ránṣẹ́ sí àpù alábàáṣiṣẹ́ gẹ́gẹ́ bí kóòdù QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Láti ná owó, alábàáṣiṣẹ́ máa ń kọ Ìṣípò Owó náà, ó sì fi kóòdù QR tí a kò tíì fọwọ́ sí hàn. Keystone máa ń ṣàyẹ̀wò rẹ̀, túmọ̀ rẹ̀, fi àwọn àlàyé hàn lójú ìbòjú fún ọ láti ṣàyẹ̀wò, fọwọ́ sí i, ó sì dá àbájáde tí a ti fọwọ́ sí padà gẹ́gẹ́ bí kóòdù QR kí àpù náà lè tàn án káàkiri.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Ìṣàn ìnáwó Keystone: kóòdù QR tí a kò tíì fọwọ́ sí lọ sí ẹ̀rọ náà, kóòdù QR tí a fọwọ́ sí padà sí àpù náà" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Fún Ironwood, ìtọ́sọ́nà ìṣíkiri Keystone nílò firmware 3.0.2 tàbí tuntun jù lórí Keystone 3 Pro, èyí tó jẹ́ firmware Cypherpunk. O kò lè padà sí firmware Multi-Coin tàbí Bitcoin-Only lẹ́yìn tí o bá yí sí i. Firmware 3.0.2 fi ìfọwọ́sí PCZT ọ̀pọ̀kọ̀ kún fún Zcash. Ìtọ́sọ́nà náà mẹ́nuba Zodl 3.9.0 tàbí tuntun jù, Vizor 0.0.39 tàbí tuntun jù, àti Noir gẹ́gẹ́ bí àwọn alábàáṣiṣẹ́, ó sì sọ pé àwọn owó Orchard kò ní parẹ́, kò sì sí àkókò ààlà fún ìṣíkiri. Wo ìtọ́sọ́nà ìṣíkiri Keystone[Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito ń lo àwòṣe tó jọ èyí, ṣùgbọ́n ó wá pẹ̀lú Àpò Owó Android tirẹ̀. Nígbà tí a bá ń ṣètò àkáǹtì hardware, àpù náà máa ń gba UFVK, Unified Address, ìfọwọ́sí ìdánimọ̀ irúgbìn ZIP-32 àti nẹ́tíwọ́ọ̀kì. Ìfọwọ́sí ìdánimọ̀ irúgbìn náà kàn ń dá àkáǹtì kọ̀ọ̀kan mọ̀, kò sì fúnni ní agbára ìnáwó. Àpù náà kì í gba irúgbìn tàbí àwọn spending key rí.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Ìbẹ̀rẹ̀ lílo Hito: àpù Android gba viewing key, àdírẹ́sì, ìfọwọ́sí ìdánimọ̀ irúgbìn àti nẹ́tíwọ́ọ̀kì" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Gẹ́gẹ́ bí àwọn ìpele ìdàgbàsókè tí Hito tẹ̀ jáde, ìṣàn iṣẹ́ ṣíṣe PCZT tí a kò tíì fọwọ́ sí, kíkó jáde, fífọwọ́ sí i láìsí ìsopọ̀ sí nẹ́tíwọ́ọ̀kì àti kíkó PCZT tí a fọwọ́ sí padà wọlé ti ń ṣiṣẹ́, pẹ̀lú ìrìnàjò Bluetooth àti kíkó PCZT tí a fọwọ́ sí jáde nípasẹ̀ kóòdù QR BBQr. Firmware tó dúró ṣinṣin àti ìtújáde tó gbòòrò ṣì ń lọ lọ́wọ́ nígbà tí a ṣe àyẹ̀wò ojú ìwé yìí lẹ́yìn ìkẹyìn.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Ìṣàn ìfọwọ́sí Hito: àpù náà ṣẹ̀dá PCZT, Hito fọwọ́ sí i láìsí ìsopọ̀ sí nẹ́tíwọ́ọ̀kì, àpù náà kó PCZT tí a fọwọ́ sí wọlé" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ohun tí Ironwood yí padà fún àwọn olùfọwọ́sí

Ironwood (NU6.3) bẹ̀rẹ̀ iṣẹ́ ní ọjọ́ 28 Oṣù Keje ọdún 2026, ní Búlọ́ọ̀kù 3,428,143. Ó jẹ́ Púùlù tuntun tí a dáàbò bò, tí a kọ́ láti inú ìlànà Orchard, pẹ̀lú commitment tree, àkójọ nullifier àti Púùlù iye owó tirẹ̀. Orchard di ohun ìnáwó-nìkan, nítorí náà àwọn owó Tí a dáàbò bò tuntun máa ń lọ sí Ironwood. Wo [Ironwood](/zcash-tech/ironwood) fún ìdí rẹ̀.

Fún Àpò Owó hardware, èyí túmọ̀ sí pé:

- **Àwọn viewing key ṣì ń ṣiṣẹ́.** [ZIP 326](https://zips.z.cash/zip-0326) so olùgbà kan àti incoming viewing key rẹ̀ mọ́ ìlànà Orchard dípò Púùlù kan ṣoṣo, nítorí náà kọ́kọ́rọ́ kan náà ń tú àwọn ẹyọ-owó Orchard àti Ironwood méjèèjì. Àwọn Àpò Owó àti àwọn ẹ̀rọ ṣì ní láti ṣe àtúnṣe láti lè bójú tó Púùlù tuntun náà.
- **Ẹ̀dà PCZT tuntun.** Gẹ́gẹ́ bí ojú ìwé àkọ́kọ́ ti sọ, Ironwood fi PCZT v2 kún un pẹ̀lú àkójọpọ̀ Ironwood ọ̀tọ̀, àwọn Ìṣípò Owó ẹ̀dà 6 àti sighash tuntun. Nínú sighash yẹn, a yọ anchors Orchard àti Ironwood kúrò, nítorí náà ẹ̀rọ náà gbọ́dọ̀ tún ṣe ìṣirò sighash fúnra rẹ̀ dípò kí ó gbẹ́kẹ̀ lé ohun tí alábàáṣiṣẹ́ sọ pé òun ń fọwọ́ sí. Àwòṣe ìyàsọ́tọ̀ kò yí padà: ẹ̀rọ náà ṣì ń dá Àmì-ìfọwọ́sí Kíríptógíràfì tó fúnni ní àṣẹ ìnáwó nìkan padà.
- **Ìṣíkiri nílò ọ̀pọ̀ àmì-ìfọwọ́sí.** Iye tó ń kọjá láàárín àwọn Púùlù máa ń hàn gbangba, nítorí náà àwọn Àpò Owó lè pín ìṣíkiri sí ọ̀pọ̀ Ìṣípò Owó káàkiri àkókò. Ìdí nìyẹn tí ìfọwọ́sí PCZT ọ̀pọ̀kọ̀ fi ṣe pàtàkì fún Àpò Owó hardware. Ìtọ́sọ́nà Keystone ṣàlàyé àṣàyàn “Ìṣíkiri pẹ̀lú Àṣírí” ti Zodl, tó ń pín ìwọ̀ntúnwọ̀nsì sí iye déédéé, tó sì ń tàn àwọn Ìṣípò Owó káàkiri àkókò; ó tún sọ pé fífi gbogbo ìwọ̀ntúnwọ̀nsì ṣí kiri nínú Ìṣípò Owó kan ṣoṣo máa ń fi gbogbo iye náà hàn.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Bí ìtìlẹ́yìn Àpò Owó hardware ṣe yí láti Sapling sí Orchard sí Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Àwọn ìbéèrè tí a sábà máa ń béèrè

<FaqItem q="Ṣé Àpò Owó alábàáṣiṣẹ́ lè ná àwọn owó mi?">

Rárá. Ó ní viewing key, tó lè rí ìṣe ṣùgbọ́n tí kò lè ṣẹ̀dá Àmì-ìfọwọ́sí Kíríptógíràfì tó fúnni ní àṣẹ ìnáwó. Àpò Owó hardware nìkan ló lè ṣe bẹ́ẹ̀.

</FaqItem>

<FaqItem q="Ṣé Àpò Owó alábàáṣiṣẹ́ lè rí ìwọ̀ntúnwọ̀nsì àti Ìṣípò Owó mi?">

Bẹ́ẹ̀ ni. UFVK máa ń fi gbogbo ìṣe Tí a dáàbò bò hàn fún àwọn Púùlù tí ó bo, títí kan àwọn ìsanwó tí ń jáde. Ìfọwọ́sí òtútù ń dáàbò bo àwọn owó rẹ, kì í dáàbò bo Àṣírí rẹ lọ́dọ̀ àpù alábàáṣiṣẹ́.

</FaqItem>

<FaqItem q="Kí ló máa ṣẹlẹ̀ tí kọ̀ǹpútà mi bá ní malware?">

Olùkọlù lè wo ohun tí o ń ṣe tàbí yí Ìṣípò Owó tí a kò tíì fọwọ́ sí padà. Ìbòjú ẹ̀rọ náà ló ń dáàbò bò ọ́: ṣàyẹ̀wò iye owó àti olùgbà níbẹ̀, nítorí ẹ̀rọ náà fúnra rẹ̀ ló ń ṣàyẹ̀wò tí ó sì ń fọwọ́ sí i.

</FaqItem>

<FaqItem q="Kí nìdí tí Àpò Owó hardware kò fi lè ṣe ohun gbogbo?">

Proof Tí a dáàbò bò nílò ìrántí àti agbára ìṣirò tó ju ti ẹ̀rọ ìfọwọ́sí lọ. Ṣíṣe proof kò nílò àṣẹ aṣírí, nítorí náà alábàáṣiṣẹ́ ló ń ṣe é, ẹ̀rọ náà sì ń fọwọ́ sí i nìkan.

</FaqItem>

<FaqItem q="Ṣé mo nílò láti ṣe ohunkóhun nípa àtúnṣe àpù Ledger?">

Tí o bá lo àpù Zondax “Zcash Tí a dáàbò bò” àtijọ́, Ledger sọ pé òun yóò dá títà rẹ̀ dúró ní ọjọ́ 5 Oṣù Kọkànlá ọdún 2026, ó sì gbani nímọ̀ràn pé kí àwọn olùlò kó owó wọn kúrò níbẹ̀ ṣáájú ọjọ́ yẹn. Ledger Wallet Desktop ń ṣe àtìlẹ́yìn fún Ironwood ZEC nìkan, nítorí náà ṣàyẹ̀wò àwọn ojú ìwé ìrànlọ́wọ́ Ledger kí o tó kó àwọn owó Sapling tàbí Orchard.

</FaqItem>

## Àwọn ohun èlò ìtọ́kasí

- [Keystone: Ìtọ́sọ́nà ìṣípadà Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: bí o ṣe lè lo ìwọ́ntúnwọ̀nsì ZEC àṣírí rẹ nínú Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Ọ̀nà síwájú fún Ledger àti Zcash (ìpàdé àgbègbè)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: àwọn Àpò Owó àti àwọn ilé ìkàwé tí a ṣe àtúnṣe (ìpàdé àgbègbè)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito ìbéèrè fún Owó ìtìlẹ́yìn hardware wallet (ìpàdé àgbègbè)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Àwọn ojú ìwé tó jọmọ́

- [Àwọn viewing key](/zcash-tech/viewing-keys) - ohun tí viewing key lè ṣe àti ohun tí kò lè ṣe
- [Ironwood](/zcash-tech/ironwood) - Púùlù tí ìgbàwọlé rẹ̀ yí ìtìlẹ́yìn Àpò Owó hardware padà
- [Halo](/zcash-tech/halo) - ètò proof tó wà lẹ́yìn Orchard àti Ironwood
- [Zcash Ṣíṣe Ìbáṣiṣẹ́ Àpò Owó](/zcash-tech/zcash-wallet-syncing) - bí Àpò Owó alábàáṣiṣẹ́ ṣe ń rí àwọn ẹyọ-owó rẹm
