# Zero to Zero Knowledge: Àwọn Àyíká Ìmúṣẹ Tí A Gbẹ́kẹ̀lé (TEEs)

**Ètò:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Àyíká Ìmúṣẹ Tí A Gbẹ́kẹ̀lé (TEE) jẹ́ agbègbè tí a dáàbò bò nínú ẹ̀rọ ìṣiṣẹ́ kọ̀ǹpútà, níbi tí kóòdù ti lè ṣiṣẹ́ lórí dátà tí gbogbo àwọn apá ẹ̀rọ náà yòókù, títí kan olùní rẹ̀ àti ètò ìṣiṣẹ́, kò lè kà. Àwọn blockchain kan máa ń lo TEEs láti rí Àṣírí (privacy). Zcash kò ṣe bẹ́ẹ̀: ó gbẹ́kẹ̀ lé àwọn ẹ̀rí zero-knowledge. Ojú-ewé yìí ṣàlàyé bí TEEs ṣe ń ṣiṣẹ́, ibi tí àwọn blockchain ti ń lò wọ́n, àti àwọn àǹfààní àti àléébù tó wà.

## Ìdí tí a fi ń so àwọn blockchain pọ̀ mọ́ TEEs

Àwọn ìmọ̀ ẹ̀rọ méjèèjì ní àwọn agbára tó yàtọ̀ síra:

| | Blockchain | TEE |
|---|---|---|
| Wíwà lárọ̀ọ́wọ́tó àti pípa ipò mọ́ | Béẹ̀ni | Rárá: enclave kì í pa ipò tirẹ̀ mọ́ |
| Ṣíṣe àyẹ̀wò gbogbo ipò ní gbangba | Béẹ̀ni | Rárá |
| Ìṣirò àṣírí tó le koko | Ó ní ààlà | Béẹ̀ni |

Apẹrẹ tó so àwọn méjèèjì pọ̀ lè ṣe ìṣirò àṣírí nínú àwọn enclave, nígbà tí chain ń pa ipò àti àkọsílẹ̀ gbogbogbò mọ́.

## Bí TEE ṣe ń ṣiṣẹ́

- **Enclave.** A máa ń fi ìrántí pamọ́ fún kóòdù àti dátà tó wà nínú enclave nípa ṣíṣe ìṣàmìpamọ́, a sì máa ń tú ìṣàmìpamọ́ wọn sílẹ̀ ní inú ẹ̀rọ ìṣiṣẹ́ kọ̀ǹpútà nìkan.
- **Ìjẹ́rìí láti ọ̀nà jíjìn.** Enclave lè fi hàn fún ẹlòmíràn tó jìnnà pé ohun èlò ààbò gidi ni, pé ìṣàfilọ́lẹ̀ tí a retí ń ṣiṣẹ́, àti pé a kò tíì fi ọwọ́ bà á jẹ́. Ìjẹ́rìí náà gbẹ́kẹ̀ lé àwọn kọ́kọ́rọ́ àdáni tí ohun èlò náà ní, tí a kò lè kà láti òde.
- **Dídì dátà mọ́.** Nítorí enclave kò ní ibi ìpamọ́ dátà tí ó máa ń wà títí láé, ó máa ń fi kọ́kọ́rọ́ tí a rí láti inú CPU ṣe ìṣàmìpamọ́ dátà kí ó tó tọ́jú rẹ̀ lóde. Ètò kan náà nìkan ló lè tú ìdè náà.

## Àwọn àpẹẹrẹ nínú àwọn blockchain

**Secret Network** jẹ́ chain Cosmos SDK tí àwọn olùfọwọ́sí rẹ̀ ń lo àwọn enclave Intel SGX. A máa ń ṣe àwọn ìṣípò owó nínú àwọn enclave, a sì máa ń tú ìṣàmìpamọ́ dátà sílẹ̀ níbẹ̀ nìkan, kí àwọn àdéhùn lè ṣiṣẹ́ lórí àwọn ohun tí a ti ṣe ìṣàmìpamọ́ sí, àwọn àbájáde àti ipò. A máa ń tọ́jú irúgbìn ìṣàmìpamọ́ Ìfohùnṣọ̀kan sínú TEE olùfọwọ́sí kọ̀ọ̀kan, àwọn àdéhùn sì máa ń lo àwọn kọ́kọ́rọ́ ìṣàmìpamọ́ àrà ọ̀tọ̀.

**Oasis Network** ń pèsè àwọn smart contract àṣírí nípasẹ̀ ParaTime Sapphire rẹ̀. Dátà tí a ṣe ìṣàmìpamọ́ sí máa ń wọ TEE pẹ̀lú àdéhùn náà, a tú ìṣàmìpamọ́ rẹ̀ sílẹ̀, a sì ṣe iṣẹ́ lé e lórí níbẹ̀, lẹ́yìn náà a tún ṣe ìṣàmìpamọ́ rẹ̀ kí ó tó jáde.

## TEEs àti àwọn kọ́kọ́rọ́ olùfọwọ́sí

Àwọn olùfọwọ́sí proof-of-stake gbọ́dọ̀ pa àwọn kọ́kọ́rọ́ ìfọwọ́sí wọn mọ́ ní àṣírí, wà lórí ayélujára, kí wọ́n sì yẹra fún fífọwọ́ sí àwọn ìfiránṣẹ́ tó ta ko ara wọn, èyí tó lè fa ìjìyà slashing. TEE lè tọ́jú àti lo àwọn kọ́kọ́rọ́ wọ̀nyẹn láìfi wọ́n hàn ní ọ̀nà tí a lè kà, èyí sì jẹ́ ọ̀kan lára àwọn ìdí tí TEEs fi wà nínú àwọn àpẹrẹ proof-of-stake.

## Ààlà àti ewu

Àṣírí tó gbẹ́kẹ̀ lé TEE sinmi lórí ìgbẹ́kẹ̀lé sí olùtajà ẹ̀rọ àti ohun èlò náà. A ti dán ìgbẹ́kẹ̀lé yìí wò:

- **Àwọn ọ̀nà ìkọlù ẹ̀gbẹ́ àti ìkọlù ti ara.** Àwọn olùṣèwádìí ti yọ àwọn àṣírí jáde láti inú TEEs lọ́pọ̀ ìgbà. Ní Oṣù Kẹwàá ọdún 2025, ìkọlù *TEE.Fail* fi hàn pé, pẹ̀lú ẹ̀rọ àkànṣe kan tí a gbé sáàárín ẹ̀rọ ìṣiṣẹ́ kọ̀ǹpútà àti ìrántí DDR5, ẹni tó kọlu tí ó bá lè dé ẹ̀rọ náà ní ti ara lè yọ àwọn kọ́kọ́rọ́ jáde láti inú Intel SGX àti TDX àti láti inú AMD SEV-SNP. Àwọn kọ́kọ́rọ́ ìjẹ́rìí tí a yọ jáde lè jẹ́ kí ẹni tó kọlu díbọ́n pé ohun èlò ààbò gidi ni. Wo [ìròyìn The Hacker News](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html).
- **Ìdúró olùtajà.** Intel àti AMD ti sọ pé àwọn ìkọlù ti ara wà lóde ààbò tí àwọn ọjà wọ̀nyí ń pèsè. Àwọn olùṣèwádìí ròyìn pé wọn kò rí ẹ̀rí pé a ti lò ó níta yàrá ìwádìí.
- **Ìtumọ̀ èyí.** TEE lágbára jù lọ lòdì sí àwọn tó ń kọlu láti ọ̀nà jíjìn. Olùṣiṣẹ́ nódù tó lè dé ẹ̀rọ náà ní ti ara jẹ́ irú ewu mìíràn.

## Ìfiwéra pẹ̀lú Zcash

| | Àṣírí tó dá lórí TEE | Àwọn Púùlù Tí a dáàbò bò Zcash |
|---|---|---|
| Ibi tí Àṣírí ti ń wá | Ìyàsọ́tọ̀ ohun èlò | Àwọn ẹ̀rí zero-knowledge |
| Ohun tí o gbọ́dọ̀ gbẹ́kẹ̀ lé | Olùtajà ẹ̀rọ, ìjẹ́rìí àti ààbò ti ara àwọn nódù | Ìṣirò ìkọ̀kọ̀ àti ìmúṣẹ pirotokọ́ọ̀lù |
| Dátà tí àwọn olùfọwọ́sí lè rí | A tú ìṣàmìpamọ́ rẹ̀ sílẹ̀ nínú àwọn enclave | Kò sí: àwọn olùfọwọ́sí ń ṣàyẹ̀wò àwọn ẹ̀rí nìkan |
| Bí ohun èlò náà bá bàjẹ́ | A lè tú dátà síta | Kò kan ọ̀ràn náà |

Nínú Zcash, a máa ń ṣe ìgbéró àwọn Ìṣípò Owó Tí a dáàbò bò síta, a sì máa ń ṣàyẹ̀wò wọn ní gbangba; ẹ̀rí náà kò sì fi ohunkóhun hàn ju pé ó bófin mu lọ. Zcash Àwọn Ohun-ìní Tí a dáàbò bò náà ń tẹ̀lé àwòṣe kan náà.

## Zcash àti proof-of-stake

Ìwádìí Zcash lórí proof-of-stake ti mú kí a ṣe àgbékalẹ̀ [Crosslink](/zcash-tech/crosslink-protocol), pirotokọ́ọ̀lù àdàpọ̀ tí a dábàá, tó fi ìpele ìparí proof-of-stake kún chain proof-of-work ti Zcash. Wo ojú-ewé yẹn fún àlàyé nípa àwòrán àti ipò rẹ̀.

## Kíka síwájú sí i

- [Crosslink Protocol](/zcash-tech/crosslink-protocol)
- [The Hacker News: Ìkọlù ọ̀nà ẹ̀gbẹ́ TEE.Fail](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): gbogbo àwọn ojú-ewé inú ètò yìí
