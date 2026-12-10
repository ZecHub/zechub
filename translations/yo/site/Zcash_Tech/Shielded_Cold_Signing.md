# Ìfọwọ́sí Tí a dáàbò bò ní Ìpamọ́ (Shielded Cold Signing)

> **Èrò pàtàkì:** Àpò Owó alábàáṣiṣẹ́ máa ń rí ohun tó nílò láti kọ́ àti láti ṣe àbójútó Ìṣípò Owó Tí a dáàbò bò. Àpò Owó hardware nìkan ló ní àṣẹ láti fọwọ́sí ìnáwó. Ìpín iṣẹ́ yìí ni gbogbo ète ìfọwọ́sí tútù tí a dáàbò bò.

## Ní ṣókí

- Ìfọwọ́sí tútù máa ń pa spending key mọ́ sínú hardware wallet, ó sì ń jẹ́ kí Àpò Owó alábàáṣiṣẹ́ tó wà lórí ayélujára ṣe gbogbo ohun yòókù.
- Àpò Owó alábàáṣiṣẹ́ ní viewing key (UFVK). Ó lè rí ìgbòkègbodò rẹ tó wà ní Púùlù Tí a dáàbò bò, ó sì lè pèsè Ìṣípò Owó, ṣùgbọ́n kò lè fọwọ́sí ìnáwó.
- Ìṣípò Owó máa ń rìn láàárín àwọn méjèèjì gẹ́gẹ́ bíi PCZT (Partially Created Zcash Transaction). Ẹ̀rọ náà máa ń ṣàyẹ̀wò rẹ̀, ó fọwọ́ sí i, ó sì dá a padà.
- Lónìí, ìfọwọ́sí tútù tí a dáàbò bò ń ṣiṣẹ́ pẹ̀lú Ledger, Keystone àti Hito, àwọn mẹ́tẹ̀ẹ̀ta sì ń mú ara wọn bá Ironwood mu.

## Ipò ẹ̀rọ kọ̀ọ̀kan

| Ẹ̀rọ | Àpò Owó alábàáṣiṣẹ́ | Ọ̀nà ìsopọ̀ mọ́ Àpò Owó alábàáṣiṣẹ́ | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; wọ́n ń yọ app Zondax àtijọ́ kúrò ní lílò | USB tàbí Bluetooth | Ironwood nìkan |
| Keystone 3 Pro | Zodl, Vizor, Noir | Àwọn kóòdù QR (láìsí ìsopọ̀ mọ́ ayélujára) | Firmware 3.0.2 tàbí tuntun |
| Hito | Àpò Owó Hito fúnra rẹ̀, Android | Àwọn kóòdù QR àti Bluetooth | Ó ṣì ń wà ní ìdàgbàsókè |

## Ìdí tí a fi pín iṣẹ́ náà

Ìṣípò Owó Tí a dáàbò bò wúwo ju èyí tó jẹ́ Gbangba lọ. Ó ní àwọn Ẹyọ-owó, nullifier, àwọn ẹ̀rí zero-knowledge àti Àmì-ìfọwọ́sí Kíríptógíràfì nínú. Hardware wallet ní ìrántí àti agbára ìṣirò díẹ̀, nítorí náà kò yẹ kí ó ṣe gbogbo rẹ̀. Ìfọwọ́sí tútù máa ń pín iṣẹ́ náà ní ìbámu pẹ̀lú ohun tó yẹ kí a gbẹ́kẹ̀ lé:

| Ìgbésẹ̀ | Ohun tó ń ṣe | Ibi tó ti ń ṣiṣẹ́ |
|---|---|---|
| Ìkọ́lé | Ó yan àwọn Ẹyọ-owó láti ná, ó ṣètò àwọn ohun èlò ìwọlé, àwọn ohun èlò ìjáde àti owó, ó sì mú nullifier jáde | Àpò Owó alábàáṣiṣẹ́ |
| Ṣíṣe ẹ̀rí | Ó ṣe ẹ̀rí zero-knowledge (Halo 2 fún Orchard àti Ironwood, Groth16 fún Sapling) | Àpò Owó alábàáṣiṣẹ́ |
| Ìfọwọ́sí | Ó ṣe Àmì-ìfọwọ́sí tó fún ìnáwó ní àṣẹ | Hardware wallet |

Ṣíṣe ẹ̀rí àti ìfọwọ́sí kì í ṣe ohun kan náà. Ẹ̀rí kan fi hàn pé Ìṣípò Owó náà tẹ̀lé àwọn òfin ìlànà náà. Àmì-ìfọwọ́sí kan fi hàn pé ẹni tó ni owó náà fọwọ́ sí ìgbàgbé owó pàtó yìí. Ṣíṣe ẹ̀rí ná owó púpọ̀, kò sì nílò àṣẹ àṣírí kankan. Ìfọwọ́sí rọrùn, ó sì nílò spending key, èyí tó jẹ́ ìdí tí ó fi yẹ kí ó wà lórí ẹ̀rọ náà.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Àwọn kọ́kọ́rọ́: ohun tí Àpò Owó alábàáṣiṣẹ́ lè ní àti ohun tí kò lè ní

Gbogbo Púùlù tí a dáàbò bò máa ń mú àwọn kọ́kọ́rọ́ rẹ̀ jáde bíi igi láti inú gbòngbò kan. Àṣẹ ìnáwó àti agbára wíwo jẹ́ ẹ̀ka méjì ọ̀tọ̀ọ̀tọ̀, ìyọjáde kọ́kọ́rọ́ sì ń lọ sí ọ̀nà kan ṣoṣo: a kò lè sọ viewing key di spending key padà.

- **Spending key.** Ó fúnni ní àṣẹ láti ná owó. Nínú ìfọwọ́sí tútù, ó máa ń wà nínú hardware wallet, a kò sì gbé e jáde láé.
- **Full viewing key (FVK), tí a pín gẹ́gẹ́ bí Unified Full Viewing Key (UFVK).** A mú un jáde láti inú spending key. Ó jẹ́ kí sọ́fítíwè lè ṣàwárí àti ṣí ìgbòkègbodò Àpò Owó Tí a dáàbò bò, títí kan àwọn ìsanwó tó jáde, kí ó sì ṣe ìṣirò iye owó tó wà. Kò lè fún ìnáwó ní àṣẹ.
- **Àwọn Àdírẹ́sì onírúurú.** Ọ̀pọ̀ Àdírẹ́sì tí a kò lè so mọ́ ara wọn pín viewing key kan, nítorí náà ṣíṣe àwọn míì sí i kò mú kí iṣẹ́ ṣíṣàyẹ̀wò pọ̀ sí i.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Ìyọjáde kọ́kọ́rọ́ nínú Sapling àti Orchard: spending key kan pín sí kọ́kọ́rọ́ tó fúnni ní àṣẹ ìnáwó àti full viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash ti ya àwọn méjèèjì sọ́tọ̀ ní ìpele ìlànà tẹ́lẹ̀, nítorí náà àwọn olùṣe hardware wallet ń gbé e karí ètò tó ti wà dípò kí wọ́n ṣe tiwọn tuntun.

> **Ìkìlọ̀ nípa Àṣírí.** Àpò Owó alábàáṣiṣẹ́ tó ní UFVK kò lè jí owó rẹ, ṣùgbọ́n ó lè rí gbogbo ìgbòkègbodò rẹ tó wà ní Púùlù Tí a dáàbò bò. Ó ní àṣẹ wíwo, kì í ṣe “ìsọfúnni gbogbogbò” lásán. Fi sọ́fítíwè alábàáṣiṣẹ́ tí o gbẹ́kẹ̀ lé sí ẹ̀rọ rẹ.

## Ìyàsọ́tọ̀ kọ́kọ́rọ́

Ìyàsọ́tọ̀ kọ́kọ́rọ́ túmọ̀ sí pé àwọn kọ́kọ́rọ́ tó lè fún ìnáwó ní àṣẹ kì í jáde kúrò ní hardware wallet láé. Bí ẹnì kan bá ti wọ kọ̀ǹpútà tàbí fóònù tó ń ṣiṣẹ́ Àpò Owó alábàáṣiṣẹ́, ẹni náà lè ṣe àkíyèsí ohun tí o ń ṣe tàbí yí Ìṣípò Owó tí a kò tíì fọwọ́ sí padà kí a tó fọwọ́ sí i, ṣùgbọ́n kò lè yọ spending key kúrò nínú ẹ̀rọ náà. Ìdí nìyẹn tí ẹ̀rọ náà fi gbọ́dọ̀ fi ohun tó fẹ́ fọwọ́ sí hàn ọ́, kí ó sì ṣàyẹ̀wò rẹ̀ fúnra rẹ̀, dípò kí ó fọwọ́ sí ohunkóhun tí Àpò Owó alábàáṣiṣẹ́ bá fi ránṣẹ́.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Ìyàsọ́tọ̀ kọ́kọ́rọ́: Àpò Owó alábàáṣiṣẹ́ ló ń pèsè Ìṣípò Owó náà, hardware wallet nìkan ló sì lè fọwọ́ sí i" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: ọ̀nà ìfọwọ́sowọ́pọ̀

PCZT dúró fún Partially Created Zcash Transaction. Ó jẹ́ àpótí ìlànà kan tó gbé Ìṣípò Owó láàárín àwọn olùkópa tó ń kọ́ ọ, kí kọ̀ǹpútà alágbára lè kó Ìṣípò Owó jọ, kí ó sì ṣe ẹ̀rí rẹ̀, nígbà tí ẹ̀rọ tó ní agbára tó lopin sì ń ṣàyẹ̀wò àti fọwọ́ sí i nìkan.

| # | Ipa | Ohun tó ń ṣe |
|---|---|---|
| 1 | Olùdásílẹ̀ | Ó bẹ̀rẹ̀ PCZT pẹ̀lú dátà àgbáyé bíi ẹ̀yà Ìṣípò Owó, consensus branch id àti àwọn àmì Púùlù |
| 2 | Olùkọ́lé | Ó fi àwọn ohun èlò ìwọlé àti ìjáde tí a fẹ́ kún un káàkiri àwọn Púùlù Gbangba, Sapling, Orchard tàbí Ironwood |
| 3 | Olùparí IO | Ó kéde pé àwọn ohun èlò ìwọlé àti ìjáde ti pé, ó ṣe ìṣirò dátà Àmì-ìfọwọ́sí ìdè, ó sì fọwọ́ sí àwọn ìnáwó àròsọ níbi tí ó bá yẹ |
| 4 | Olùmúdójúìwọ̀n | Ó so àyíká ọ̀rọ̀ fún àwọn ipa tó tẹ̀lé mọ́ ọn, bíi viewing keys, anchors àti àwọn ẹ̀rí Merkle |
| 5 | Olùṣe ẹ̀rí àti Olùfọwọ́sí | Wọ́n ṣe ẹ̀rí àti àwọn Àmì-ìfọwọ́sí. Nínú àwọn ẹ̀yà PCZT lọ́wọ́lọ́wọ́, ipa méjèèjì yìí kò gbára lé ara wọn, wọ́n sì lè ṣiṣẹ́ léraléra tàbí lẹ́ẹ̀kan náà |
| 6 | Olùdàpọ̀ | Ó so àwọn PCZT pọ̀ nígbà tí àwọn ẹ̀rọ ọ̀tọ̀ọ̀tọ̀ bá ń ṣiṣẹ́ lórí Ìṣípò Owó kan náà |
| 7 | Olùparí Ìnáwó àti Olùyọjáde | Ó ṣàyẹ̀wò pé gbogbo ohun tó yẹ wà níbẹ̀, ó yọ dátà àárín gbùngbùn kúrò, ó sì ṣe Ìṣípò Owó ìkẹyìn tó ti ṣetán fún ìgbóhùnsáfẹ́fẹ́ |

Olùfọwọ́sí kò lè gba àkójọpọ̀ dátà èyíkéyìí láìṣàyẹ̀wò, kí ó sì fọwọ́ sí i. Ó nílò dátà tó tó láti fìdí múlẹ̀ pé ohun tó ń fọwọ́ sí bá ohun tí o fẹ́ fọwọ́ sí mu, bíi iye owó àti Àdírẹ́sì àwọn olùgbà, nígbà tó ń dúró láàárín ààlà tó muna lórí ìrántí àti ìwọ̀n firmware. Fífún ẹlòmíràn ní iṣẹ́ ṣíṣe ẹ̀rí tún túmọ̀ sí pé olùṣe ẹ̀rí náà ń rí iye àwọn Ẹyọ-owó, àwọn olùgbà àti commitments, bó tilẹ̀ jẹ́ pé kò ní àṣẹ láti ná owó.

Àbá méjì ń gbìyànjú láti kojú ààlà kan náà láti ojú ìwòye ọ̀tọ̀ọ̀tọ̀: Owó ìtìlẹ́yìn ìwádìí fún pipeline ṣíṣe ẹ̀rí tó ń gba àkókò kan náà lórí àwọn hardware wallet orísun-ṣíṣi ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) àti [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381) tí a dábàá, tó jẹ́ olùfọwọ́sí orísun-ṣíṣi tí kò sopọ̀ mọ́ ayélujára, tó ń gbé PCZT kọjá àlàfo àìsí ìsopọ̀. Àbá ni àwọn méjèèjì, kì í ṣe ọjà tí wọ́n ti tú sílẹ̀.

Àbá Okudu 2026 fún àkójọpọ̀ ìdánwò ìbáramu PCZT tí gbogbo ènìyàn lè lò kò gba owó ìtìlẹ́yìn lọ́wọ́ Zcash Community Grants, nítorí náà kò sí àkójọpọ̀ ìdánwò kan ṣoṣo tó wà fún gbogbo ìmúṣẹ̀ lónìí ([ìjíròrò lórí forum](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Àwọn ẹ̀rọ Ledger ní Secure Element tó ya ohun èlò kọ́kọ́rọ́ sọ́tọ̀ kúrò lọ́dọ̀ ẹ̀rọ agbàlejò. Ẹ̀rọ Ledger nílò app fún owó kọ̀ọ̀kan, Zcash sì ti ní méjì.

**App àtijọ́: Zondax “Zcash Shielded”.** Zondax, olùdàgbàsókè ẹni-kẹta, ló ṣe é, wọ́n sì lò ó pẹ̀lú Àpò Owó alábàáṣiṣẹ́ bíi Zkool. Ledger kéde pé òun yóò dá títọ́jú rẹ̀ dúró ní November 5, 2026, ó sì sọ fún àwọn aṣàmúlò pé kí wọ́n kó owó wọn kúrò níbẹ̀ ṣáájú ọjọ́ náà. Wo àwọn ojú ìwé ìrànlọ́wọ́ Ledger fún ipò rẹ̀ lọ́wọ́lọ́wọ́.

**Ìtìlẹ́yìn ìbílẹ̀: Ledger Wallet Desktop.** Láti September 2026, Ledger Wallet Desktop ń ṣe àtìlẹ́yìn fún Zcash Tí a dáàbò bò tààrà, a sì ń fọwọ́ sí gbogbo ìgbàgbé owó lórí ẹ̀rọ Ledger. Ó bo ZEC tó wà nínú Ironwood nìkan. Kò fi àwọn owó Orchard tàbí Sapling hàn, kò sì ṣàkóso wọn. Gẹ́gẹ́ bí ojú ìwé ìpilẹ̀ṣẹ̀ ti sọ, ó nílò Ledger Wallet Desktop 4.21 tàbí tuntun àti app ẹ̀rọ Zcash 3.9.4 tàbí tuntun, ó sì ń ṣe àtìlẹ́yìn fún àwọn ìgbàgbé owó láti Púùlù àdáni sí Púùlù àdáni, ṣíṣe ààbò, yíyọ ààbò kúrò àti àwọn memo. ZEC Tí a dáàbò bò kò tíì sí lórí app alágbèéká Ledger.

**Ohun tó jáde kúrò nínú ẹ̀rọ náà.** App Ledger Zcash lè gbé viewing key jáde, yálà UFVK tàbí FVK Orchard. Kò ní iṣẹ́ tó ń dá spending key padà. Kọ̀ǹpútà máa ń fi UFVK pamọ́ láti mú ìbámu ṣiṣẹ́, kí ó sì tọ́pasẹ̀ iye owó tó wà. Ẹ̀rọ náà ló ń ṣe Àmì-ìfọwọ́sí tó fún ìnáwó ní àṣẹ, olùgbàlejò sì ń gba Àmì-ìfọwọ́sí yẹn nìkan. Olùgbàlejò ló ń bójú tó ṣíṣe ẹ̀rí, Àmì-ìfọwọ́sí ìdè àti ìkójọpọ̀ ìkẹyìn.

**Ìbámu àkọọ́lẹ̀.** App àtijọ́ náà lo ètò ìyọjáde ọ̀tọ̀ fún àwọn àkọọ́lẹ̀ Tí a dáàbò bò, nítorí náà a kò lè tún àwọn àkọọ́lẹ̀ Sapling rẹ̀ ṣe pẹ̀lú app tuntun lásán. Ìdí nìyẹn tí dídáwọ́ app àtijọ́ dúró fi ṣe pàtàkì fún ẹnikẹ́ni tó lò ó.

**Zkool.** Zkool ni arọ́pò Ywallet, èyí tí kò gba àfikún tuntun mọ́, ó sì gbára lé app Zondax láti bá àwọn ẹ̀rọ Ledger sọ̀rọ̀. Àwọn orísun tí mo lè ṣí kò sọ bí Zkool yóò ṣe sopọ̀ mọ́ àwọn ẹ̀rọ Ledger lẹ́yìn tí app àtijọ́ bá ti kúrò.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone àti Hito: ohun tí Àpò Owó alábàáṣiṣẹ́ ń gbà àti ohun tó dúró lórí ẹ̀rọ náà" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone jẹ́ hardware wallet tí kò sopọ̀ mọ́ ayélujára: ó ń pààrọ̀ dátà pẹ̀lú Àpò Owó alábàáṣiṣẹ́ nípasẹ̀ àwọn kóòdù QR nìkan, kò sì lo okùn tàbí ìsopọ̀ alailokun nígbà ìfọwọ́sí.

Nígbà tí o bá so Keystone pọ̀ mọ́ Àpò Owó alábàáṣiṣẹ́ bíi Zodl (tí orúkọ rẹ̀ àtijọ́ jẹ́ Zashi), a máa ń gbé UFVK láti Keystone lọ sí app náà. App náà máa ń lò ó láti ṣàwárí àwọn Ìṣípò Owó Tí a dáàbò bò tó ń wọlé, ṣírò iye owó tó wà àti ka ìgbòkègbodò Tí a dáàbò bò. Seed àti spending keys máa ń dúró nínú Keystone, kò sì sí ohun tó jáde kúrò nínú ẹ̀rọ náà tó tó láti gbé owó. Ìdí nìyẹn tí a fi ka ìsopọ̀ yìí sí ibi ìpamọ́ tútù Tí a dáàbò bò.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone ń fi viewing key ránṣẹ́ sí app alábàáṣiṣẹ́ gẹ́gẹ́ bí kóòdù QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Láti ná owó, Àpò Owó alábàáṣiṣẹ́ máa ń kọ́ Ìṣípò Owó náà, ó sì máa ń fi kóòdù QR tí a kò tíì fọwọ́ sí hàn. Keystone máa ń ṣàyẹ̀wò rẹ̀, túmọ̀ rẹ̀, ó sì ń fi àwọn àlàyé náà hàn lójú ibojú rẹ̀ kí o lè ṣàyẹ̀wò wọn; ó fọwọ́ sí i, ó sì dá èsì tí a ti fọwọ́ sí padà gẹ́gẹ́ bí kóòdù QR kí app náà lè gbé e sí orí ayélujára.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Ọ̀nà ìnáwó Keystone: kóòdù QR tí a kò tíì fọwọ́ sí lọ sí ẹ̀rọ náà, kóòdù QR tí a ti fọwọ́ sí padà sí app náà" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Fún Ironwood, ìtọ́sọ́nà ìṣípo owó Keystone nílò firmware 3.0.2 tàbí tuntun lórí Keystone 3 Pro, èyí tó jẹ́ firmware Cypherpunk. O kò lè padà sí firmware Multi-Coin tàbí Bitcoin-Only lẹ́yìn tí o bá yí padà sí i. Firmware 3.0.2 fi ìfọwọ́sí PCZT ìdìpọ̀ fún Zcash kún un. Ìtọ́sọ́nà náà dárúkọ Zodl 3.9.0 tàbí tuntun, Vizor 0.0.39 tàbí tuntun àti Noir gẹ́gẹ́ bí Àpò Owó alábàáṣiṣẹ́, ó sì sọ pé owó Orchard kì í parí, kò sì sí àsìkò ìkẹyìn fún ìṣípo. Wo ìtọ́sọ́nà ìṣípo owó Keystone [Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito ń tẹ̀lé irú ètò kan náà, ṣùgbọ́n ó wá pẹ̀lú Àpò Owó Android tirẹ̀. Nígbà tí o bá ń ṣètò àkọọ́lẹ̀ hardware, app náà máa ń gba UFVK, Unified Address, àmì ìdánimọ̀ seed ZIP-32 àti nẹ́tíwọ́ọ̀kì. Àmì ìdánimọ̀ seed máa ń dá àkọọ́lẹ̀ kọ̀ọ̀kan mọ̀ nìkan, kò sì fúnni ní agbára láti ná owó. App náà kì í gba seed tàbí spending keys láé.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Ìbẹ̀rẹ̀ lílo Hito: app Android gba viewing key, Àdírẹ́sì, àmì ìdánimọ̀ seed àti nẹ́tíwọ́ọ̀kì" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Gẹ́gẹ́ bí àwọn ìpele ìdàgbàsókè tí a tẹ̀ jáde láti ọwọ́ Hito ti sọ, ọ̀nà iṣẹ́ ṣíṣẹ̀dá PCZT tí a kò tíì fọwọ́ sí, gbígbé e jáde, fọwọ́ sí i láìsí ìsopọ̀ àti gbígbé PCZT tí a ti fọwọ́ sí padà wọlé ti ń ṣiṣẹ́, pẹ̀lú ìrìnàjò Bluetooth àti gbígbé PCZT tí a ti fọwọ́ sí jáde nípasẹ̀ kóòdù QR BBQr. Firmware tó dúró ṣinṣin àti ìtújáde tó gbòòrò sí i ṣì wà ní ìdàgbàsókè nígbà tí a ṣe àtúnyẹ̀wò ojú ìwé yìí gbẹ̀yìn.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Ọ̀nà ìfọwọ́sí Hito: app náà ṣẹ̀dá PCZT, Hito fọwọ́ sí i láìsí ìsopọ̀, app náà sì kó PCZT tí a ti fọwọ́ sí wọlé" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ohun tí Ironwood yí padà fún àwọn olùfọwọ́sí

Ironwood (NU6.3) bẹ̀rẹ̀ iṣẹ́ ní July 28, 2026, ní Búlọ́ọ̀kù 3,428,143. Ó jẹ́ Púùlù tuntun tí a dáàbò bò, tí a kọ́ láti inú ìlànà Orchard, tó ní igi commitment tirẹ̀, àkójọpọ̀ nullifier tirẹ̀ àti Púùlù iye owó tirẹ̀. Orchard di èyí tí a ń lò fún ìnáwó nìkan, nítorí náà àwọn owó tuntun tí a dáàbò bò máa ń lọ sínú Ironwood. Wo [Ironwood](/zcash-tech/ironwood) fún ìdí rẹ̀.

Fún àwọn hardware wallet, èyí túmọ̀ sí pé:

- **Àwọn viewing key ṣì ń ṣiṣẹ́.** [ZIP 326](https://zips.z.cash/zip-0326) so olùgbà àti incoming viewing key rẹ̀ mọ́ ìlànà Orchard dípò Púùlù kan ṣoṣo, nítorí náà kọ́kọ́rọ́ kan náà ń ṣí àwọn Ẹyọ-owó Orchard àti Ironwood. Àwọn Àpò Owó àti àwọn ẹ̀rọ ṣì ní láti ṣe àtúnṣe láti bójú tó Púùlù tuntun náà.
- **Ẹ̀yà PCZT tuntun kan.** Gẹ́gẹ́ bí ojú ìwé ìpilẹ̀ṣẹ̀ ti sọ, Ironwood fi PCZT v2 kún un, pẹ̀lú àkójọpọ̀ Ironwood ọ̀tọ̀, àwọn Ìṣípò Owó ẹ̀yà 6 àti sighash tuntun. Nínú sighash yẹn, a yọ àwọn anchors Orchard àti Ironwood kúrò, nítorí náà ẹ̀rọ náà gbọ́dọ̀ tún sighash náà ṣe fúnra rẹ̀ dípò kí ó gbẹ́kẹ̀ lé ohun tí Àpò Owó alábàáṣiṣẹ́ sọ pé òun ń fọwọ́ sí. Ètò ìyàsọ́tọ̀ náà kò yí padà: ẹ̀rọ náà ṣì ń dá Àmì-ìfọwọ́sí tó fún ìnáwó ní àṣẹ nìkan padà.
- **Ìṣípo owó nílò ọ̀pọ̀ Àmì-ìfọwọ́sí.** Iye owó tó ń kọjá láàárín àwọn Púùlù máa ń hàn gbangba, nítorí náà àwọn Àpò Owó lè pín ìṣípo owó náà sí ọ̀pọ̀ Ìṣípò Owó ní àkókò díẹ̀. Ìdí nìyẹn tí ìfọwọ́sí PCZT ìdìpọ̀ fi ṣe pàtàkì fún àwọn hardware wallet. Ìtọ́sọ́nà Keystone ṣàlàyé àṣàyàn “Migrate with Privacy” ti Zodl, tó pín iye owó náà sí àwọn iye déédéé, tó sì ń tàn wọ́n jáde ní àsìkò ọ̀tọ̀ọ̀tọ̀; ó tún ṣàkíyèsí pé ìṣípo gbogbo iye owó nínú Ìṣípò Owó kan ṣoṣo máa ń fi gbogbo iye náà hàn.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Bí ìtìlẹ́yìn hardware wallet ṣe gbéra láti Sapling sí Orchard, lẹ́yìn náà sí Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Àwọn ìbéèrè tí a sábà máa ń béèrè

<FaqItem q="Can the companion wallet spend my funds?">

Rárá. Ó ní viewing key, tó lè rí ìgbòkègbodò ṣùgbọ́n kò lè ṣẹ̀dá Àmì-ìfọwọ́sí tó fún ìnáwó ní àṣẹ. Hardware wallet nìkan ló lè ṣe bẹ́ẹ̀.

</FaqItem>

<FaqItem q="Can the companion wallet see my balance and transactions?">

Bẹ́ẹ̀ ni. UFVK máa ń fi gbogbo ìgbòkègbodò Tí a dáàbò bò hàn fún àwọn Púùlù tó bo, títí kan àwọn ìsanwó tó jáde. Ìfọwọ́sí tútù ń dáàbò bo owó rẹ, kì í ṣe Àṣírí rẹ lọ́wọ́ app alábàáṣiṣẹ́.

</FaqItem>

<FaqItem q="What if my computer has malware?">

Ẹni tó kọlu kọ̀ǹpútà rẹ lè ṣe àkíyèsí ohun tí o ń ṣe tàbí yí Ìṣípò Owó tí a kò tíì fọwọ́ sí padà. Ibojú ẹ̀rọ náà ló ń dáàbò bò ọ́: ṣàyẹ̀wò iye owó àti olùgbà lórí ibẹ̀, nítorí ẹ̀rọ náà fúnra rẹ̀ ló ń ṣàyẹ̀wò, tó sì ń fọwọ́ sí i.

</FaqItem>

<FaqItem q="Why can't the hardware wallet do everything?">

Àwọn ẹ̀rí Tí a dáàbò bò nílò ìrántí àti agbára ìṣirò tó ju èyí tí ẹ̀rọ ìfọwọ́sí ní lọ. Ṣíṣe ẹ̀rí kò nílò àṣẹ àṣírí, nítorí náà Àpò Owó alábàáṣiṣẹ́ ló ń ṣe é, ẹ̀rọ náà sì ń fọwọ́ sí i nìkan.

</FaqItem>

<FaqItem q="Do I need to do anything about the Ledger app change?">

Bí o bá lo app àtijọ́ Zondax “Zcash Shielded”, Ledger sọ pé òun yóò dá títọ́jú rẹ̀ dúró ní November 5, 2026, ó sì gbà ọ́ nímọ̀ràn pé kó o kó owó rẹ kúrò níbẹ̀ ṣáájú ọjọ́ náà. Ledger Wallet Desktop ń ṣe àtìlẹ́yìn fún Ironwood ZEC nìkan, nítorí náà ṣàyẹ̀wò àwọn ojú ìwé ìrànlọ́wọ́ Ledger kí o tó kó àwọn owó Sapling tàbí Orchard kúrò.

</FaqItem>

## Àwọn ohun èlò ìtọ́kasí

- [Keystone: Ìtọ́sọ́nà ìṣípo owó Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: bí o ṣe lè lo iye owó ZEC àdáni rẹ ní Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Ọ̀nà síwájú fún Ledger àti Zcash (forum)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: àwọn Àpò Owó àti àwọn ilé ìkàwé sọ́fítíwè tí a ṣe àtúnṣe (forum)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito ìbéèrè Owó ìtìlẹ́yìn hardware wallet (forum)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Àwọn ojú ìwé tó jọ mọ́ ọn

- [Àwọn Viewing Key](/zcash-tech/viewing-keys) - ohun tí viewing key lè ṣe àti ohun tí kò lè ṣe
- [Ironwood](/zcash-tech/ironwood) - Púùlù tí gbígbà rẹ̀ yí ìtìlẹ́yìn hardware wallet padà
- [Halo](/zcash-tech/halo) - ètò ẹ̀rí tó wà lẹ́yìn Orchard àti Ironwood
- [Zcash Ìmúṣiṣẹ́pọ̀ Àpò Owó](/zcash-tech/zcash-wallet-syncing) - bí Àpò Owó alábàáṣiṣẹ́ ṣe ń rí àwọn Ẹyọ-owó rẹ
