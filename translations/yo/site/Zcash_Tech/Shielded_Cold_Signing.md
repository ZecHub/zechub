# Ṣíṣe Ìfọwọ́sí Láìsopọ̀ fún Àṣírí

> **Èrò pàtàkì:** Àpò Owó alábàákẹ́gbẹ́ kan máa ń rí ohun tí ó nílò láti kọ́ àti láti tọ́jú ìṣípò owó Tí a dáàbò bò. Àpò Owó ohun èlò (hardware wallet) nìkan ló ní àṣẹ láti fọwọ́ sí ìnáwó. Ìpínyà yìí gan-an ni kókó ṣíṣe ìfọwọ́sí láìsopọ̀ fún àṣírí.

## Ní ṣókí

- Ṣíṣe ìfọwọ́sí láìsopọ̀ máa ń pa spending key mọ́ sínú hardware wallet, ó sì máa ń jẹ́ kí Àpò Owó alábàákẹ́gbẹ́ tó wà lórí ayélujára ṣe gbogbo ohun yòókù.
- Alábàákẹ́gbẹ́ náà ní viewing key (UFVK). Ó lè rí ìgbòkègbodò rẹ Tí a dáàbò bò, kó sì pèsè àwọn ìṣípò Owó, ṣùgbọ́n kò lè fọwọ́ sí ìnáwó.
- Àwọn Ìṣípò Owó máa ń rìn láàárín àwọn méjèèjì gẹ́gẹ́ bí PCZT (Ìṣípò Owó Zcash tí a ṣẹ̀dá ní apá kan). Ẹ̀rọ náà máa ń ṣàyẹ̀wò rẹ̀, fọwọ́ sí i, ó sì dá a padà.
- Lónìí, ṣíṣe ìfọwọ́sí láìsopọ̀ fún àṣírí ń ṣiṣẹ́ pẹ̀lú Ledger, Keystone àti Hito, gbogbo wọn sì ń ṣe àtúnṣe sí Ironwood.

## Ipò gẹ́gẹ́ bí ẹ̀rọ

| Ẹ̀rọ | Alábàákẹ́gbẹ́ | Ọ̀nà ìsopọ̀ mọ́ alábàákẹ́gbẹ́ | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; a ń yọ ohun èlò Zondax àtijọ́ kúrò ní lílo | USB tàbí Bluetooth | Ironwood nìkan |
| Keystone 3 Pro | Zodl, Vizor, Noir | Àwọn kóòdù QR (láìsopọ̀ sí nẹ́tíwọ́ọ̀kì) | Firmware 3.0.2 tàbí tuntun jù |
| Hito | Àpò Owó Android ti Hito fúnra rẹ̀ | Àwọn kóòdù QR àti Bluetooth | Ń bẹ̀rẹ̀ sí í ṣe é |

## Ìdí tí a fi pín iṣẹ́ náà

Ìṣípò Owó Tí a dáàbò bò wúwo ju èyí Gbangba lọ. Ó ní àwọn ẹyọ-owó, nullifier, àwọn ẹ̀rí zero-knowledge àti àwọn àmì-ìfọwọ́sí nínú. Hardware wallet ní ìrántí àti agbára ìṣirò díẹ̀, nítorí náà kò yẹ kí ó ṣe gbogbo rẹ̀. Ṣíṣe ìfọwọ́sí láìsopọ̀ pín iṣẹ́ náà gẹ́gẹ́ bí ohun tí a nílò láti fọkàn tán:

| Ìgbésẹ̀ | Ohun tí ó ń ṣe | Ibi tí ó ti ń ṣiṣẹ́ |
|---|---|---|
| Ìkọ́lé | Yan àwọn ẹyọ-owó láti ná, ṣètò àwọn ohun tí a fi wọlé, àwọn ohun tí a tú jáde àti owó ìṣípò | Àpò Owó alábàákẹ́gbẹ́ |
| Ṣíṣe ẹ̀rí | Ṣe àgbékalẹ̀ ẹ̀rí zero-knowledge (Halo 2 fún Orchard àti Ironwood, Groth16 fún Sapling) | Àpò Owó alábàákẹ́gbẹ́ |
| Fífi àmì sí i | Ṣe àgbékalẹ̀ àmì-ìfọwọ́sí tó fúnni ní àṣẹ láti ná owó | Hardware wallet |

Ṣíṣe ẹ̀rí àti fífi àmì sí i jẹ́ ohun méjì ọ̀tọ̀. Ẹ̀rí kan fihàn pé ìṣípò Owó tẹ̀lé àwọn òfin ìlànà. Àmì-ìfọwọ́sí kan fihàn pé olówó fọwọ́ sí ìgbésẹ̀ gbígbé owó pàtó yìí. Ṣíṣe ẹ̀rí gba owó àti agbára púpọ̀, kò sì nílò àṣẹ ìkọ̀kọ̀. Fífi àmì sí i rọrùn, ó sì nílò spending key, ìdí nìyẹn tí ó fi yẹ kí ó wà lórí ẹ̀rọ náà.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Àwọn kọ́kọ́rọ́: ohun tí alábàákẹ́gbẹ́ lè ní àti ohun tí kò lè ní

Gbogbo Púùlù Tí a dáàbò bò ló ń yọ àwọn kọ́kọ́rọ́ rẹ̀ jáde gẹ́gẹ́ bí igi láti inú gbòngbò kan. Àṣẹ ìnáwó àti agbára wíwo jẹ́ ẹ̀ka méjì ọ̀tọ̀, yíyọ kọ́kọ́rọ́ jáde sì ń lọ sí ọ̀nà kan ṣoṣo: a kò lè yí viewing key padà sí spending key.

- **Spending key.** Ó fúnni ní àṣẹ láti ná owó. Nígbà ṣíṣe ìfọwọ́sí láìsopọ̀, ó máa ń wà nínú hardware wallet, a kì í sì í kó jáde láti ibẹ̀.
- **Full viewing key (FVK), tí a pín gẹ́gẹ́ bí Unified Full Viewing Key (UFVK).** A yọ ọ́ jáde láti inú spending key. Ó jẹ́ kí sọ́fítíwè ṣàwárí àti ṣí ìgbòkègbodò Àpò Owó Tí a dáàbò bò, títí kan àwọn ìsanwó tí a fi ránṣẹ́, àti láti ṣírò àṣẹ́kù owó. Kò lè fúnni ní àṣẹ láti ná owó.
- **Àwọn àdírẹ́sì onírúurú.** Ọ̀pọ̀ àdírẹ́sì Àìṣeé-so-pọ̀ ló lè lo viewing key kan náà, nítorí náà ṣíṣẹ̀dá àwọn míì sí i kò fi iṣẹ́ ṣíṣàyẹ̀wò kún un.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Yíyọ kọ́kọ́rọ́ jáde ní Sapling àti Orchard: spending key kan pín sí kọ́kọ́rọ́ tó fúnni ní àṣẹ ìnáwó àti full viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash ti ya àwọn méjèèjì sọ́tọ̀ tẹ́lẹ̀ ní ìpele ìlànà, nítorí náà àwọn olùṣe hardware wallet máa ń lo ètò tó ti wà dípò kí wọ́n dá tiwọn tuntun sílẹ̀.

> **Àkíyèsí nípa Àṣírí.** Àpò Owó alábàákẹ́gbẹ́ tó ní UFVK kò lè jí owó rẹ, ṣùgbọ́n ó lè rí gbogbo ìgbòkègbodò rẹ Tí a dáàbò bò. Ó ní àṣẹ wíwo, kì í ṣe “ìsọfúnni gbangba” lásán. Fi sọ́fítíwè alábàákẹ́gbẹ́ tí o fọkàn tán sí ẹ̀rọ rẹ.

## Ìdábòbò kọ́kọ́rọ́

Ìdábòbò kọ́kọ́rọ́ túmọ̀ sí pé àwọn kọ́kọ́rọ́ tó lè fúnni ní àṣẹ láti ná owó kì í jáde láti inú hardware wallet. Bí ẹnì kan bá ti gbogun ti kọ̀ǹpútà tàbí fóònù tó ń ṣiṣẹ́ Àpò Owó alábàákẹ́gbẹ́, olùkọlù lè lè wo ohun tí o ń ṣe tàbí yí ìṣípò Owó tí a kò tíì fọwọ́ sí padà kí a tó fọwọ́ sí i, ṣùgbọ́n kò lè yọ spending key kúrò nínú ẹ̀rọ náà. Ìdí nìyẹn tí ẹ̀rọ náà fi gbọ́dọ̀ fi ohun tí ó fẹ́ fọwọ́ sí hàn ọ, kí ó sì ṣàyẹ̀wò rẹ̀ fúnra rẹ̀ dípò kí ó fọwọ́ sí ohunkóhun tí alábàákẹ́gbẹ́ bá fi ránṣẹ́.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Ìdábòbò kọ́kọ́rọ́: Àpò Owó alábàákẹ́gbẹ́ ń pèsè ìṣípò Owó náà, hardware wallet nìkan ló sì lè fọwọ́ sí i" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: Ọ̀nà ìfọwọ́sowọ́pọ̀

PCZT dúró fún Ìṣípò Owó Zcash tí a ṣẹ̀dá ní apá kan. Apótí ìpamọ́ ìwífún boṣewa ni, ó sì ń gbé ìṣípò Owó láàárín àwọn olùkópa tó ń kọ́ ọ. Èyí ń jẹ́ kí kọ̀ǹpútà alágbára kó ìṣípò Owó jọ, kó sì ṣe ẹ̀rí rẹ̀, nígbà tí ẹ̀rọ tó ní ààlà yóò kàn ṣàyẹ̀wò àti fọwọ́ sí i.

| # | Iṣẹ́ | Ohun tí ó ń ṣe |
|---|---|---|
| 1 | Olùṣẹ̀dá | Bẹ̀rẹ̀ PCZT pẹ̀lú dátà gbogbogbòò bíi ẹ̀dà ìṣípò Owó, nọ́ńbà ẹ̀ka ìfohùnṣọ̀kan àti àwọn àmì Púùlù |
| 2 | Olùkọ́lé | Fi àwọn ohun tí a fẹ́ wọlé àti àwọn ohun tí a fẹ́ tú jáde kún un káàkiri àwọn Púùlù Gbangba, Sapling, Orchard tàbí Ironwood |
| 3 | Olùparí Ìwọlé-jáde | Kéde pé àwọn ohun tí a wọlé àti àwọn ohun tí a tú jáde ti pé, ṣírò dátà àmì-ìfọwọ́sí ìsopọ̀, ó sì fọwọ́ sí àwọn ìnáwó àdánwò níbi tí ó bá yẹ |
| 4 | Olùmúdójúìwọ̀n | So àyíká ọ̀rọ̀ tí àwọn iṣẹ́ tó tẹ̀ lé nílò mọ́ ọn, bíi viewing key, àwọn ìdákọ̀ró àti àwọn ẹ̀rí ẹ̀ka Merkle |
| 5 | Olùṣe ẹ̀rí àti Olùfọwọ́sí | Ṣe àgbékalẹ̀ ẹ̀rí àti àwọn àmì-ìfọwọ́sí. Nínú àwọn ẹ̀dà PCZT lọ́wọ́lọ́wọ́, àwọn iṣẹ́ méjèèjì yìí kò gbára lé ara wọn, wọ́n sì lè ṣiṣẹ́ lẹ́sẹẹsẹ tàbí lẹ́ẹ̀kan náà |
| 6 | Olùsopọ̀ | Darapọ̀ àwọn PCZT nígbà tí àwọn ẹ̀rọ ọ̀tọ̀ọ̀tọ̀ bá ń ṣiṣẹ́ lórí ìṣípò Owó kan náà |
| 7 | Olùparí Ìnáwó àti Olùyọjáde | Ṣàyẹ̀wò pé gbogbo ohun tí a nílò wà, yọ dátà àárín kúrò, ó sì ṣe ìṣípò Owó ìkẹyìn tó ti múra tán láti tan káàkiri |

Olùfọwọ́sí kò lè gba àkójọpọ̀ dátà èyíkéyìí láìṣàyẹ̀wò, kó sì fọwọ́ sí i. Ó nílò dátà tó tó láti jẹ́rìí pé ohun tí ó ń fọwọ́ sí bá ohun tí o fẹ́ fọwọ́ sí mu, bíi iye owó àti àwọn àdírẹ́sì àwọn olùgbà, nígbà tó ń tẹ̀lé ààlà líle lórí ìrántí àti ìwọ̀n firmware. Fífi iṣẹ́ ṣíṣe ẹ̀rí lé ẹlòmíràn lọ́wọ́ tún túmọ̀ sí pé olùṣe ẹ̀rí rí iye àwọn ẹyọ-owó, àwọn olùgbà àti àwọn commitment, bí ó tilẹ̀ jẹ́ pé kò gba àṣẹ láti ná owó.

Àwọn àbá méjì ń gbìyànjú láti kojú ààlà kan náà láti ọ̀nà ọ̀tọ̀ọ̀tọ̀: owó ìtìlẹ́yìn ìwádìí fún ọ̀nà ṣíṣe ẹ̀rí constant-time lórí hardware wallet orísun-ìmọ̀ ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) àti [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381) tí a dábàá, olùfọwọ́sí orísun-ìmọ̀ tí kò ní ìsopọ̀ mọ́ nẹ́tíwọ́ọ̀kì, tó ń fi PCZT ránṣẹ́ kọjá àlàfo ìsopọ̀. Àbá ni àwọn méjèèjì, wọn kì í ṣe ọjà tí a ti tú síta.

Àbá kan ní Okudu 2026 fún àkójọpọ̀ ìdánwò ìbáṣiṣẹ́pọ̀ PCZT tí a lè jọ lò kò gba owó ìtìlẹ́yìn láti ọ̀dọ̀ Zcash Community Grants, nítorí náà kò sí àkójọpọ̀ ìdánwò kan ṣoṣo tí gbogbo àwọn ìmúṣẹ fi ń lò lónìí ([ìjíròrò lórí fọ́ọ̀mù](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Àwọn ẹ̀rọ Ledger ní Secure Element tó ń ya ohun èlò kọ́kọ́rọ́ sọ́tọ̀ kúrò lọ́dọ̀ ẹ̀rọ olùgbàlejò. Ẹ̀rọ Ledger nílò ohun èlò kan fún owó kọ̀ọ̀kan, Zcash sì ti ní méjì.

**Ohun èlò àtijọ́: Zondax “Zcash Shielded”.** Zondax, Olùdàgbàsókè Sọ́fítíwè ẹni-kẹta, ló kọ́ ọ, a sì lò ó pẹ̀lú àwọn Àpò Owó alábàákẹ́gbẹ́ bíi Zkool. Ledger kéde pé yóò dá títajẹ́ rẹ̀ dúró ní November 5, 2026, ó sì sọ fún àwọn olùlò láti kó owó wọn lọ sí ibòmíràn kí ọjọ́ náà tó dé. Wo àwọn ojú-ewé ìrànlọ́wọ́ Ledger fún ipò rẹ̀ lọ́wọ́lọ́wọ́.

**Ìtìlẹ́yìn abẹ́nú: Ledger Wallet Desktop.** Láti September 2026, Ledger Wallet Desktop ń ṣe àtìlẹ́yìn fún Zcash Tí a dáàbò bò ní tààràtà, gbogbo ìṣípò Owó sì máa ń gba ìfọwọ́sí lórí ẹ̀rọ Ledger. Ó bo ZEC tí a tọ́jú sínú Ironwood nìkan. Kò fi àwọn owó Orchard tàbí Sapling hàn, bẹ́ẹ̀ ni kò ṣàkóso wọn. Gẹ́gẹ́ bí ojú-ewé ìpilẹ̀ṣẹ̀ ti sọ, ó nílò Ledger Wallet Desktop 4.21 tàbí tuntun jù àti ohun èlò ẹ̀rọ Zcash 3.9.4 tàbí tuntun jù, ó sì ń ṣe àtìlẹ́yìn fún àwọn ìṣípò owó láti àdírẹ́sì ìkọ̀kọ̀ sí àdírẹ́sì ìkọ̀kọ̀, dídáàbò bò, yíyọ ààbò kúrò àti àwọn ọ̀rọ̀ ìfiránṣẹ́. ZEC Tí a dáàbò bò kò tíì sí lórí ohun èlò fóònù alágbèéká Ledger.

**Ohun tí ó kúrò lórí ẹ̀rọ náà.** Ohun èlò Ledger Zcash lè kó viewing key jáde, yálà UFVK tàbí FVK Orchard kan. Kò ní iṣẹ́ kankan tó dá spending key padà. Kọ̀ǹpútà máa ń tọ́jú UFVK láti mú ìbáṣiṣẹ́pọ̀ bá àkántì mu àti láti tọ́pasẹ̀ àṣẹ́kù owó. Ẹ̀rọ náà ló ń ṣe àmì-ìfọwọ́sí àṣẹ ìnáwó, olùgbàlejò sì ń gba àmì-ìfọwọ́sí yẹn nìkan. Olùgbàlejò ló ń bójú tó ṣíṣe ẹ̀rí, àmì-ìfọwọ́sí ìsopọ̀ àti kíkó ìṣípò Owó ìkẹyìn jọ.

**Ìbámu àkántì.** Ohun èlò àtijọ́ náà lo ètò yíyọ kọ́kọ́rọ́ jáde ọ̀tọ̀ fún àwọn àkántì Tí a dáàbò bò, nítorí náà a kò lè ṣe àtúnṣẹ̀dá àwọn àkántì Sapling rẹ̀ pẹ̀lú ohun èlò tuntun lásán. Ìdí nìyẹn tí dídá ohun èlò àtijọ́ dúró fi ṣe pàtàkì fún ẹnikẹ́ni tó ti lò ó.

**Zkool.** Zkool ni ohun èlò tó rọ́pò Ywallet, èyí tí kò tún gba àwọn àtúnṣe mọ́, ó sì gbára lé ohun èlò Zondax láti bá àwọn ẹ̀rọ Ledger sọ̀rọ̀. Àwọn orísun tí mo lè ṣí kò sọ bí Zkool yóò ṣe sopọ̀ mọ́ àwọn ẹ̀rọ Ledger lẹ́yìn tí ohun èlò àtijọ́ bá ti lọ.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone àti Hito: ohun tí alábàákẹ́gbẹ́ ń gbà àti ohun tí ó máa ń wà lórí ẹ̀rọ náà" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone jẹ́ hardware wallet tí kò ní ìsopọ̀ mọ́ nẹ́tíwọ́ọ̀kì: QR code nìkan ni ó fi ń pààrọ̀ dátà pẹ̀lú alábàákẹ́gbẹ́, kì í sì í lo okùn tàbí ìsopọ̀ alailowaya nígbà ìfọwọ́sí.

Nígbà tí o bá so Keystone pọ̀ mọ́ Àpò Owó alábàákẹ́gbẹ́ bíi Zodl (tí orúkọ rẹ̀ àtijọ́ jẹ́ Zashi), a máa ń gbé UFVK láti Keystone lọ sí ohun èlò náà. Ohun èlò náà máa ń lò ó láti ṣàwárí àwọn Ìṣípò Owó tó ń wọlé Tí a dáàbò bò, láti mọ àṣẹ́kù owó àti láti ka ìgbòkègbodò tí a dáàbò bò. Irúgbìn ìpamọ́ àti àwọn spending key máa ń wà nínú Keystone, kò sì sí ohun tí ó jáde láti inú ẹ̀rọ náà tó lè tó láti gbé owó lọ. Ìdí nìyẹn tí a fi ka ìsopọ̀ yìí sí ibi ìpamọ́ tútù Tí a dáàbò bò.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone ń fi viewing key rẹ̀ ránṣẹ́ sí ohun èlò alábàákẹ́gbẹ́ gẹ́gẹ́ bí QR code" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Láti ná owó, alábàákẹ́gbẹ́ náà máa ń kọ ìṣípò Owó, ó sì ń fi QR code tí a kò tíì fọwọ́ sí hàn. Keystone máa ń ṣàyẹ̀wò rẹ̀, tú ìtumọ̀ rẹ̀, fi àwọn àlàyé rẹ̀ hàn lójú-iboju kí o lè ṣàyẹ̀wò wọn, fọwọ́ sí i, ó sì dá èsì tí a fọwọ́ sí padà gẹ́gẹ́ bí QR code kí ohun èlò náà lè tan án káàkiri.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Ìṣàn ìnáwó Keystone: QR code tí a kò tíì fọwọ́ sí sí ẹ̀rọ náà, QR code tí a fọwọ́ sí padà sí ohun èlò náà" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Fún Ironwood, ìtọ́sọ́nà ìṣípadà Keystone nílò firmware 3.0.2 tàbí tuntun jù lórí Keystone 3 Pro, èyí tó jẹ́ firmware Cypherpunk. O kò lè padà sí firmware Multi-Coin tàbí Bitcoin-Only lẹ́yìn tí o bá yí padà sí i. Firmware 3.0.2 fi ìfọwọ́sí PCZT ní ìpele-ìdìpọ̀ kún un fún Zcash. Ìtọ́sọ́nà náà dárúkọ Zodl 3.9.0 tàbí tuntun jù, Vizor 0.0.39 tàbí tuntun jù, àti Noir gẹ́gẹ́ bí àwọn alábàákẹ́gbẹ́, ó sì sọ pé àwọn owó Orchard kò ní parí, kò sì sí àkókò ààlà fún ìṣípadà. Wo ìtọ́sọ́nà ìṣípadà [Ironwood ti Keystone](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito ń tẹ̀lé ètò tó jọ èyí, ṣùgbọ́n ó wá pẹ̀lú Àpò Owó Android tirẹ̀. Nígbà tí a bá ń ṣètò àkántì ohun èlò náà, ohun èlò náà gba UFVK, Unified Address, àfọwọ́rán ìdánimọ̀ irúgbìn ZIP-32 àti nẹ́tíwọ́ọ̀kì. Àfọwọ́rán ìdánimọ̀ irúgbìn ń ṣàfihàn àkántì tó jẹ́ ti ẹni kọ̀ọ̀kan nìkan, kò sì fúnni ní agbára ìnáwó kankan. Ohun èlò náà kì í gba irúgbìn ìpamọ́ tàbí spending key rí.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Ìṣètò àkọ́kọ́ Hito: ohun èlò Android gba viewing key, àdírẹ́sì, àfọwọ́rán ìdánimọ̀ irúgbìn àti nẹ́tíwọ́ọ̀kì" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Gẹ́gẹ́ bí àwọn ìpele ìdàgbàsókè tí Hito tẹ̀ jáde ti sọ, ọ̀nà iṣẹ́ tó dá ìṣípò Owó PCZT tí a kò tíì fọwọ́ sí sílẹ̀, tó kó o jáde, tó fọwọ́ sí i láìsopọ̀ mọ́ nẹ́tíwọ́ọ̀kì, tó sì tún kó ìṣípò Owó PCZT tí a fọwọ́ sí wọlé ti ń ṣiṣẹ́. Ó ní ìrìnnà Bluetooth àti ṣíṣe ìkójáde QR BBQr fún ìṣípò Owó PCZT tí a fọwọ́ sí. Nígbà tí a ṣàtúnyẹ̀wò ojú-ewé yìí gbẹ̀yìn, iṣẹ́ lórí firmware tó dúró ṣinṣin àti ìtújáde tó gbòòrò sí i ṣì ń lọ lọ́wọ́.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Ìṣàn ìfọwọ́sí Hito: ohun èlò náà ṣẹ̀dá PCZT, Hito fọwọ́ sí i láìsopọ̀ mọ́ nẹ́tíwọ́ọ̀kì, ohun èlò náà kó PCZT tí a fọwọ́ sí wọlé" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ohun tí Ironwood yí padà fún àwọn olùfọwọ́sí

Ironwood (NU6.3) bẹ̀rẹ̀ iṣẹ́ ní July 28, 2026 ní Búlọ́ọ̀kù 3,428,143. Ó jẹ́ Púùlù Tí a dáàbò bò tuntun tí a kọ́ láti inú ìlànà Orchard, ó sì ní igi commitment, àkójọpọ̀ nullifier àti Púùlù iye owó tirẹ̀. Orchard di Púùlù ìnáwó nìkan, nítorí náà àwọn owó tuntun Tí a dáàbò bò máa ń lọ sí Ironwood. Wo [Ironwood](/zcash-tech/ironwood) fún ìdí rẹ̀.

Fún hardware wallet, èyí túmọ̀ sí pé:

- **Àwọn viewing key ń bá a lọ láti ṣiṣẹ́.** [ZIP 326](https://zips.z.cash/zip-0326) so olùgbà kan àti incoming viewing key rẹ̀ mọ́ ìlànà Orchard dípò Púùlù kan ṣoṣo, nítorí náà kọ́kọ́rọ́ kan náà lè ṣí àwọn ẹyọ-owó Orchard àti Ironwood méjèèjì. Síbẹ̀, àwọn Àpò Owó àti ẹ̀rọ ṣì ní láti ṣe àtúnṣe láti lè bójú tó Púùlù tuntun náà.
- **Ẹ̀dà PCZT tuntun.** Gẹ́gẹ́ bí ojú-ewé ìpilẹ̀ṣẹ̀ ti sọ, Ironwood fi PCZT v2 kún un pẹ̀lú àkójọpọ̀ Ironwood ọ̀tọ̀, àwọn ìṣípò Owó ẹ̀dà 6 àti sighash tuntun kan. Nínú sighash yẹn, àwọn ìdákọ̀ró Orchard àti Ironwood kò sí, nítorí náà ẹ̀rọ náà gbọ́dọ̀ tún ṣírò sighash fúnra rẹ̀ dípò kí ó gbẹ́kẹ̀ lé ohun tí alábàákẹ́gbẹ́ sọ pé òun ń fọwọ́ sí. Ètò ìdábòbò kò yí padà: ẹ̀rọ náà ṣì ń dá àmì-ìfọwọ́sí àṣẹ ìnáwó nìkan padà.
- **Ìṣípadà nílò ọ̀pọ̀ àmì-ìfọwọ́sí.** Iye owó tó ń kọjá láàárín àwọn Púùlù hàn gbangba, nítorí náà àwọn Àpò Owó lè pín ìṣípadà sí ọ̀pọ̀ ìṣípò Owó káàkiri àkókò. Ìdí nìyẹn tí ìfọwọ́sí PCZT ní ìpele-ìdìpọ̀ fi ṣe pàtàkì fún hardware wallet. Ìtọ́sọ́nà Keystone ṣàlàyé àṣàyàn “Migrate with Privacy” ti Zodl, tó pín àṣẹ́kù owó sí iye boṣewa, tó sì ń tú àwọn ìṣípò Owó káàkiri àkókò, ó sì ṣàkíyèsí pé ṣíṣe ìṣípadà gbogbo àṣẹ́kù owó nínú ìṣípò Owó kan ṣoṣo máa ń fi gbogbo iye owó náà hàn.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Bí ìtìlẹ́yìn hardware wallet ṣe yí padà láti Sapling sí Orchard, lẹ́yìn náà sí Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Àwọn ìbéèrè tí a sábà máa ń béèrè

<FaqItem q="Can the companion wallet spend my funds?">

Rárá. Ó ní viewing key, tó lè rí ìgbòkègbodò ṣùgbọ́n tí kò lè ṣe àmì-ìfọwọ́sí àṣẹ ìnáwó. Hardware wallet nìkan ló lè ṣe é.

</FaqItem>

<FaqItem q="Can the companion wallet see my balance and transactions?">

Bẹ́ẹ̀ ni. UFVK máa ń fi gbogbo ìgbòkègbodò Tí a dáàbò bò hàn fún àwọn Púùlù tí ó kan, títí kan àwọn ìsanwó tí a fi ránṣẹ́. Ṣíṣe ìfọwọ́sí láìsopọ̀ ń dáàbò bo owó rẹ, kì í dáàbò bo Àṣírí rẹ kúrò lọ́dọ̀ ohun èlò alábàákẹ́gbẹ́ náà.

</FaqItem>

<FaqItem q="What if my computer has malware?">

Olùkọlù lè wo ohun tí o ń ṣe tàbí yí ìṣípò Owó tí a kò tíì fọwọ́ sí padà. Ibojú ẹ̀rọ náà ló ń dáàbò bò ọ: ṣàyẹ̀wò iye owó àti olùgbà níbẹ̀, nítorí ẹ̀rọ náà fúnra rẹ̀ ló ń ṣàyẹ̀wò, tó sì ń fọwọ́ sí i.

</FaqItem>

<FaqItem q="Why can't the hardware wallet do everything?">

Àwọn ẹ̀rí tí a dáàbò bò nílò ìrántí àti agbára ìṣirò tó pọ̀ ju ti ẹ̀rọ ìfọwọ́sí lọ. Ṣíṣe ẹ̀rí kò nílò àṣẹ ìkọ̀kọ̀, nítorí náà alábàákẹ́gbẹ́ ló ń ṣe é, ẹ̀rọ náà sì kàn ń fọwọ́ sí i.

</FaqItem>

<FaqItem q="Do I need to do anything about the Ledger app change?">

Bí o bá ti lo ohun èlò Zondax “Zcash Shielded” àtijọ́, Ledger sọ pé yóò dá títajẹ́ rẹ̀ dúró ní November 5, 2026, ó sì gba àwọn olùlò nímọ̀ràn láti kó owó wọn lọ sí ibòmíràn kí ọjọ́ náà tó dé. Ledger Wallet Desktop ń ṣe àtìlẹ́yìn fún Ironwood ZEC nìkan, nítorí náà ṣàyẹ̀wò àwọn ojú-ewé ìrànlọ́wọ́ Ledger kí o tó kó àwọn owó Sapling tàbí Orchard lọ sí ibòmíràn.

</FaqItem>

## Àwọn ohun èlò ìtọ́kasí

- [Keystone: ìtọ́sọ́nà ìṣípadà Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: bí a ṣe ń lo àṣẹ́kù owó ìkọ̀kọ̀ rẹ ZEC nínú Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Ọ̀nà síwájú fún Ledger àti Zcash (fọ́ọ̀mù)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: àwọn Àpò Owó àti àwọn ilé-ìkàwé sọ́fítíwè tí a ṣe àtúnṣe sí (fọ́ọ̀mù)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito ìbéèrè fún owó ìtìlẹ́yìn hardware wallet (fọ́ọ̀mù)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Àwọn ojú-ewé tó jọmọ́

- [Àwọn Viewing Key](/zcash-tech/viewing-keys) - ohun tí viewing key lè ṣe àti ohun tí kò lè ṣe
- [Ironwood](/zcash-tech/ironwood) - Púùlù tí gbígbà rẹ̀ ló yí ìtìlẹ́yìn hardware wallet padà
- [Halo](/zcash-tech/halo) - ètò ẹ̀rí tó wà lẹ́yìn Orchard àti Ironwood
- [Zcash Ìmúṣiṣẹ́pọ̀ Àpò Owó](/zcash-tech/zcash-wallet-syncing) - bí Àpò Owó alábàákẹ́gbẹ́ ṣe ń rí àwọn ẹyọ-owó rẹ
