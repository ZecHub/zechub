<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/zk_SNARKS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# zk-SNARKs

zk-SNARK jẹ́ proof kúkúrú tó fi hàn pé ọ̀rọ̀ kan jẹ́ òótọ́. Ẹnikẹ́ni lè ṣàyẹ̀wò rẹ̀ kíákíá, kò sì ṣí ohunkóhun payá àyàfi pé ọ̀rọ̀ náà múlẹ̀. Zcash ń lo àwọn proof wọ̀nyí kí nẹ́tíwọ́ọ̀kì lè ṣàyẹ̀wò Ìṣípò Owó Tí a dáàbò bò láìmọ ẹni tó fi ránṣẹ́, ẹni tó gbà á tàbí iye tó ṣípo.

## TL;DR

- **zk-SNARK** dúró fún Zero-Knowledge Succinct Non-Interactive Argument of Knowledge.
- Ó jẹ́ kí o fi hàn pé o mọ ohun kan láìṣí i payá. “Succinct” túmọ̀ sí pé proof náà kéré, ó sì yára láti ṣàyẹ̀wò.
- Nínú Zcash, proof náà fi hàn pé Ìṣípò Owó Tí a dáàbò bò bófin mu (àwọn owó náà wà, o ní àṣẹ láti ná wọn, iye tó wọlé àti tó jáde sì dọ́gba) láìfi àlàyé náà hàn.
- Púùlù Zcash kọ̀ọ̀kan ní ètò proof tirẹ̀. Sprout bẹ̀rẹ̀ pẹ̀lú BCTV14, Sapling sì ń lo Groth16, àwọn méjèèjì sì nílò trusted setup. Orchard ń lo Halo 2, èyí tí kò nílò trusted setup.
- Ètò proof ṣì lè ní àṣìṣe. Ní 2026, a rí pé ìdíwọ́ kan kò sí nínú àyíká-ìṣirò Orchard, a sì tún un ṣe; Orchard ti jẹ́ ti lílo fún jíjáde owó nìkan láti Ironwood (NU6.3).

---

## Àpèjúwe / Àfiwé

### Sudoku tí a ti yanjú

Ká sọ pé o sọ pé o ti yanjú Sudoku tó ṣòro gan-an. O lè fi àkójọpọ̀ àwọn nọ́ńbà tó kún hàn, ṣùgbọ́n nígbà náà ẹni tó ń ṣàyẹ̀wò yóò mọ ìdáhùn rẹ, ó sì lè ṣe ẹ̀dà rẹ̀. Proof zero-knowledge dà bí fífún ẹni tó ń ṣàyẹ̀wò ní ìwé-ẹ̀rí kúkúrú tó mú un gbà pé ìdáhùn tó bófin mu wà, nígbà tí àkójọpọ̀ náà fúnra rẹ̀ ṣì wà ní ìkọ̀kọ̀.

Proof gidi jẹ́ ìṣirò, kì í ṣe bébà, ṣùgbọ́n èrò náà kan náà. Nẹ́tíwọ́ọ̀kì Zcash ni ẹni tó ń ṣàyẹ̀wò, “ìdáhùn” náà sì ni dátà ìkọ̀kọ̀ Ìṣípò Owó rẹ.

## Ohun tí proof fi hàn nínú Ìṣípò Owó Zcash

Nígbà tí o bá fi ZEC Tí a dáàbò bò ránṣẹ́, Àpò Owó rẹ máa kọ proof kan sórí ẹ̀rọ rẹ, á sì so ó mọ́ Ìṣípò Owó náà. Gbogbo nódù ló máa ṣàyẹ̀wò proof náà, ó sì máa mú wọn gbà pé:

- àwọn owó tí o ná wà nínú Púùlù náà,
- o ní àṣẹ láti ná wọn,
- a kò ná àwọn owó kan náà lẹ́ẹ̀mejì,
- iye owó tó wọlé àti tó jáde dọ́gba.

Àwọn nódù kò mọ èyíkéyìí nínú àlàyé ìpilẹ̀. Proof kì í ṣe Ìṣàmìpamọ́: a máa fi Ìṣàmìpamọ́ ọ̀tọ̀ọ̀tọ̀ bo àkóónú Ìsanwó kan, títí kan Ọ̀rọ̀ Ìfiránṣẹ́ rẹ̀, fún ẹni tó gbà á.

## Àwọn ètò proof ní ìbámu pẹ̀lú Púùlù

| Púùlù | Ètò proof | Trusted setup |
|--|--|--|
| Sprout | BCTV14 nígbà ìfilọ́lẹ̀, Groth16 lẹ́yìn náà | Bẹ́ẹ̀ ni, láti ayẹyẹ ọdún 2016 |
| Sapling | Groth16 | Bẹ́ẹ̀ ni, láti ayẹyẹ ọ̀pọ̀lọpọ̀ ẹni |
| Orchard | Halo 2 | Rárá |
| Ironwood | Ó ń lo ìlànà Orchard ([ZIP 258](https://zips.z.cash/zip-0258)) | Wo ojú-ewé [Ironwood](/zcash-tech/ironwood) |

Trusted setup máa ń mú ìṣòro àṣírí jáde, èyí tí a gbọ́dọ̀ pa run. Bí ẹnìkan bá pa á mọ́, ó lè ṣe proof èké, èyí tó túmọ̀ sí pé ó lè dá àwọn owó sílẹ̀ láìsí ohunkóhun. Kò ní ṣí dátà ìkọ̀kọ̀ ẹnikẹ́ni payá. Halo 2 mú ìgbẹ́kẹ̀lé yẹn kúrò, èyí sì ni ìdí pàtàkì tí a fi kọ́ Orchard lé e lórí. Sprout jẹ́ Púùlù àtijọ́; wo [Sprout](/zcash-tech/sprout) àti [Sapling](/zcash-tech/sapling) fún àwọn àpẹẹrẹ àtijọ́.

### Ohun tó ṣẹlẹ̀ ní 2026

Àìsí trusted setup kò túmọ̀ sí àìsí àṣìṣe. Ní May 2026, àwọn olùṣèwádìí rí pé ìdíwọ́ kan kò sí nínú àyíká-ìṣirò Orchard (CVE-2026-54496), èyí tó lè jẹ́ kí ẹni tó ń ṣe proof aláìṣòótọ́ ṣe proof èké. [NU6.2](/zcash-tech/nu6-2) tún un ṣe, kò sì sí ẹ̀rí pé ẹnikẹ́ni ti lo àṣìṣe náà. [Ironwood (NU6.3)](/zcash-tech/ironwood) tún sọ nígbà tó yá pé Orchard yóò jẹ́ ti jíjáde owó nìkan. Ní July 2026, zkSecurity tẹ [ìṣàyẹ̀wòOrchard kóòdù](https://reports.zksecurity.xyz/reports/zcash-orchard/) tí a ti tún ṣe jáde (orchard 0.14.0 àti halo2_gadgets 0.5.0), èyí tí Tachyon Foundation ló gbà láṣẹ. Ìròyìn náà sọ pé àwọn ohun tí wọ́n rí kò ní ipa lórí ààbò ìlànà Orchard tí a ti fi sí iṣẹ́. Ojú-ewé [Halo](/zcash-tech/halo) ní àkókò gbogbo ìṣẹ̀lẹ̀ náà.

## Àṣìṣe tí a sábà máa ń ṣe

| Èrò tí kò tọ́ tí a sábà gbà | Ohun tó jẹ́ gan-an |
|--|--|
| “zk-SNARK máa ń sọ gbogbo Ìṣípò Owó Zcash di àṣírí.” | Proof náà ń dáàbò bo Ìṣípò Owó Tí a dáàbò bò. Ìṣípò Owó tó bá kan Àdírẹ́sì Gbangba ṣì máa ṣí àwọn apá yẹn payá. |
| “Gbogbo Púùlù Zcash ló ń lo proof kan náà.” | Sprout bẹ̀rẹ̀ pẹ̀lú BCTV14, Sapling ń lo Groth16, Orchard sì ń lo Halo 2. |
| “Tí kò bá sí trusted setup, ètò náà kò lè ní àṣìṣe.” | Ó mú ewu kan ṣoṣo kúrò. Àṣìṣe àyíká-ìṣirò Orchard ti ọdún 2026 fi hàn pé àwọn àyíká-ìṣirò ṣì lè ní àbùkù. |
| “Proof náà ló ń fi Ìsanwó mi pamọ́.” | Proof náà fi hàn pé ó bófin mu. Ìṣàmìpamọ́ àti àwòrán Ẹyọ-owó ló ń fi àkóónú Ìsanwó náà pamọ́. |
| “A lè yí proof zero-knowledge padà láti gba dátà náà.” | A ṣe é lọ́nà tí kò fi ohunkóhun payá ju òtítọ́ ọ̀rọ̀ náà lọ. |

---

## Àlàyé Jinlẹ̀: bí zk-SNARKs ṣe ń ṣiṣẹ́

Àwọn abala tó wà nísàlẹ̀ ṣàlàyé ìmọ̀-ẹ̀kọ́ tó wà lẹ́yìn àwọn proof náà. O kò nílò wọn láti lo Zcash.

### Àwọn proof tí a lè ṣàyẹ̀wò kíákíá

Proof jẹ́ ìsọ pé ohun kan rí bẹ́ẹ̀, pẹ̀lú ọ̀wọ́ àwọn ìgbésẹ̀ tó jẹ́ kí ẹnikẹ́ni lè fìdí rẹ̀ múlẹ̀. Ìṣirò ń ṣiṣẹ́ báyìí: ẹnikẹ́ni lè ṣàyẹ̀wò fúnra rẹ̀ pé àpapọ̀ àwọn igun onígun mẹ́ta jẹ́ 180 degrees, ẹni tó bá ṣe èyí sì ń ṣe ipa olùṣàyẹ̀wò. Nínú ìmọ̀-ẹ̀rọ ìkọ̀kọ̀, ẹni tó ń ṣe proof àti olùṣàyẹ̀wò jẹ́ àwọn algorithm.

Ìmọ̀ ẹ̀rọ kọ̀ǹpútà ń pe àwọn proof tí a lè ṣàyẹ̀wò lọ́nà tó munadoko ní **NP proofs**. Èrò náà ni pé ojútùú kan wà, ẹni tó ń ṣe proof sì fi í lé olùṣàyẹ̀wò lọ́wọ́ láti ṣàyẹ̀wò rẹ̀ ní àkókò polynomial. Ètò proof irú èyí ní ohun-ìní méjì:

- **Ìpéye:** ìsọ òtítọ́ ní proof kan, ẹni tó ń ṣe proof ní òtítọ́ sì lè mú kí a gbà á.
- **Ìgbẹ́kẹ̀lé:** ìsọ èké kò ní proof kankan. Kò sí ẹni tó ń ṣe proof ní ẹ̀tàn tó lè mú kí olùṣàyẹ̀wò gbà ohun èké gbọ́.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-np-proof.svg" alt="A prover sends a witness w for a claim x to a verifier, who runs a check and accepts or rejects" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

### Ìbánisọ̀rọ̀ àti àìròtẹ́lẹ̀

Dípò kí olùṣàyẹ̀wò ka proof kan ṣoṣo, ó lè bá ẹni tó ń ṣe proof sọ̀rọ̀ ní ọ̀pọ̀ ìgbà. Àwọn ìbéèrè olùṣàyẹ̀wò máa ń jẹ́ àìròtẹ́lẹ̀, nítorí náà ẹni tó ń ṣe proof gbọ́dọ̀ lè dáhùn gbogbo ìbéèrè tó ṣeé ṣe lọ́nà tó tọ́. Nípa lílo ìbánisọ̀rọ̀ àti àìròtẹ́lẹ̀ papọ̀, olùṣàyẹ̀wò tó ń ṣiṣẹ́ ní àkókò polynomial tó ṣeé ṣe ní àìròtẹ́lẹ̀ lè gba àwọn ìsọ tí proof NP kan ṣoṣo kò lè fìdí wọn múlẹ̀ lọ́nà tó munadoko.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-interactive-proof.svg" alt="A prover and a verifier exchange several rounds of answers and questions, then the verifier accepts or rejects" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

| Irú ìsọ | Ìtumọ̀ | Proof NP kan | Proof ìbánisọ̀rọ̀ |
|--|--|--|--|
| NP | Ojútùú kan wà | Bẹ́ẹ̀ ni | Bẹ́ẹ̀ ni |
| co-NP | Kò sí ojútùú | A kò rò pé ó ṣeé ṣe | Bẹ́ẹ̀ ni |
| #P | Kíkà iye àwọn ojútùú tó wà | A kò rò pé ó ṣeé ṣe | Bẹ́ẹ̀ ni |
| PSPACE | Àwọn ìsọ tó ń yí ara wọn padà | A kò rò pé ó ṣeé ṣe | Bẹ́ẹ̀ ni |

### Ìtumọ̀ zero-knowledge

Ìlànà kan jẹ́ zero-knowledge bí olùṣàyẹ̀wò kò bá kọ́ ohunkóhun láti inú ìbánisọ̀rọ̀ náà àyàfi pé ìsọ náà jẹ́ òótọ́. Ohun tí olùṣàyẹ̀wò lè ṣírò lẹ́yìn náà, ó ti lè ṣírò rẹ̀ ṣáájú: ìyípo ìfiranṣẹ́ náà kò mú kí agbára rẹ̀ pọ̀ sí i.

Àwọn onímọ̀ ìkọ̀kọ̀ ṣàlàyé èyí ní ọ̀nà ìṣirò pẹ̀lú **ẹ̀dà afarawe**, algorithm kan tí kò mọ àṣírí náà, síbẹ̀ tó lè ṣe àwọn àkọsílẹ̀ ìbánisọ̀rọ̀ tó dà bí ìjíròrò gidi láàárín ẹni tó ń ṣe proof àti olùṣàyẹ̀wò. Àwọn ojú-ọ̀nà méjèèjì, èyí gidi àti èyí afarawe, jẹ́ **èyí tí a kò lè yà sọ́tọ̀ ní ti ìṣirò** bí kò bá sí algorithm tó munadoko tí a fún ní ọ̀pọ̀ àpẹẹrẹ tó lè mọ ìyàtọ̀ wọn dáadáa ju ìméfò lọ. Ní ọ̀rọ̀ míì, àǹfààní rẹ̀ láti yan èyí tó tọ́ dúró ní 1/2, pẹ̀lú àfikún kékeré tó jẹ́ pé kò ṣe pàtàkì.

Àwọn ìlànà ìbánisọ̀rọ̀ wúlò jù lọ nígbà tí olùṣàyẹ̀wò kan ṣoṣo bá wà, bíi olùṣàyẹ̀wò owó-orí kan nínú proof zero-knowledge nípa owó-orí.

### Kí ni SNARK?

**SNARK** jẹ́ Succinct Non-Interactive Argument of Knowledge: proof kúkúrú tó fi hàn pé ìsọ kan jẹ́ òótọ́, tó yára láti ṣàyẹ̀wò, tí a sì ń ránṣẹ́ gẹ́gẹ́ bí ìfiranṣẹ́ kan ṣoṣo láti ọ̀dọ̀ ẹni tó ń ṣe proof sí olùṣàyẹ̀wò, ẹni tó máa gbà á tàbí kọ̀ ọ́. **zk-SNARK** tún ní zero-knowledge, nítorí náà proof náà kò ṣí ohunkóhun nípa dátà àṣírí payá.

Fún àpẹẹrẹ, a lè fi proof hàn fún ìsọ pé “Mo mọ ìfiranṣẹ́ m kan tí SHA256(m) rẹ̀ dọ́gba pẹ̀lú iye tí a fúnni” láìṣí m payá.

### Láti inú ìṣírò sí proof

SNARK bẹ̀rẹ̀ nípa yíyí ìsọ náà padà sí ìṣòro **polynomial** kan. Polynomial jẹ́ àpapọ̀ àwọn ọ̀rọ̀ tó ní àwọn nọ́ńbà tí kò yí padà, àwọn oníyípadà àti àwọn agbára oníyípadà, bíi 3x² + 8x + 17. A kọ ìṣírò náà fúnra rẹ̀ sí **àyíká-ìṣirò oní-nọ́ńbà**: àwòrán tí kò ní ìyípo tí a darí, tí nódù kọ̀ọ̀kan ti ń ṣe àfikún tàbí ìlọ́po, bíi bí àyíká-ìṣirò boolean ṣe ń gbé àwọn bit kọjá lórí àwọn wáyà rẹ̀, àmọ́ tí a fi nọ́ńbà dípò wọn.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-arithmetic-circuit.svg" alt="An arithmetic circuit: inputs a and b feed an addition gate, whose output and input c feed a multiplication gate that outputs c times a plus b" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Nínú àpẹẹrẹ yìí, ẹni tó ń ṣe proof fẹ́ mú kí olùṣàyẹ̀wò gbà pé òun mọ iye a, b àti c tó bá àyíká-ìṣirò náà mu.

1. **Commitments.** Ẹni tó ń ṣe proof fi gbogbo iye inú àyíká-ìṣirò náà, àwọn ìkọ̀kọ̀ àti àwọn gbangba, sínú commitment kan. Commitment máa ń fi àwọn ohun tí a fi sínú rẹ̀ pamọ́ nípa lílo iṣẹ́ kan tí a kò lè yí àbájáde rẹ̀ padà. Iṣẹ́ hash bíi SHA-256 jẹ́ àpẹẹrẹ ohun tí ètò commitment lè lò. Ẹni tó ń ṣe proof fi àwọn commitment náà ránṣẹ́ sí olùṣàyẹ̀wò, ẹni tí kò lè gba àwọn iye ìpilẹ̀ padà láti inú wọn, lẹ́yìn náà ó sì fi hàn pé òun mọ iye tó wà ní nódù kọ̀ọ̀kan.
2. **Àìsí ìbánisọ̀rọ̀ síwájú-sẹ́yìn.** Ìyípadà Fiat-Shamir mú ìfọ̀rọ̀wérọ̀ síwájú-sẹ́yìn kúrò. Ẹni tó ń ṣe proof máa dá àwọn ìpèníjà àìròtẹ́lẹ̀ tí olùṣàyẹ̀wò ìbá ti ránṣẹ́ jáde nípa ṣíṣe iṣẹ́ hash cryptographic kan, tó ń ṣiṣẹ́ bí random oracle. Nígbà náà, ẹni tó ń ṣe proof lè fi ìfiranṣẹ́ kan ṣoṣo ránṣẹ́, kí olùṣàyẹ̀wò sì ṣàyẹ̀wò rẹ̀.
3. **Àwọn ohun ìpìlẹ̀ fún àyíká-ìṣirò gbogbogbòò.** SNARK fún àyíká-ìṣirò èyíkéyìí nílò ohun méjì. *Ètò commitment iṣẹ́* máa ń jẹ́ kí ẹni tó ń ṣe proof ṣe commitment sí polynomial kan pẹ̀lú ọ̀rọ̀ kúkúrú, èyí tí olùṣàyẹ̀wò lè lò láti fìdí àwọn ìṣirò tí a sọ pé a rí nínú polynomial náà múlẹ̀. *Oracle ìbánisọ̀rọ̀ polynomial* máa ń jẹ́ kí olùṣàyẹ̀wò béèrè lọ́wọ́ ẹni tó ń ṣe proof láti ṣí àwọn commitment náà ní àwọn ojúami tó yàn, ó sì ń ṣàyẹ̀wò pé ìdánimọ̀ náà múlẹ̀ láàárín wọn.

### Ìṣètò

Ìlànà ìṣètò ń ran olùṣàyẹ̀wò lọ́wọ́ nípa ṣíṣe àkótán àyíká-ìṣirò kan àti ṣíṣe àwọn pàrámítà gbogbogbòò. Irú mẹ́ta ni:

| Ìṣètò | Bí ó ṣe ń ṣiṣẹ́ | Àwọn àpẹẹrẹ |
|--|--|--|
| Trusted setup fún àyíká-ìṣirò kọ̀ọ̀kan | Ṣe é lẹ́ẹ̀kan fún àyíká-ìṣirò kọ̀ọ̀kan. A gbọ́dọ̀ pa ìṣòro àṣírí mọ́, kí a sì pa á run (okùn ìtọ́kasí àpapọ̀). Bí ẹnìkan bá pa á mọ́, ẹni tó ń ṣe proof aláìṣòótọ́ lè fi ẹ̀rí fún àwọn ìsọ èké hàn. | [Groth16](https://eprint.iacr.org/2016/260) |
| Trusted setup tí a gbẹ́kẹ̀ lé ṣùgbọ́n tó wúlò ní gbogbogbòò | Trusted setup náà máa ń ṣẹlẹ̀ lẹ́ẹ̀kan ṣoṣo, lẹ́yìn náà a lè lò ó láti ṣètò ọ̀pọ̀ àyíká-ìṣirò ṣáájú. | [Sonic](https://www.youtube.com/watch?v=oTRAg6Km1os), [Marlin](https://www.youtube.com/watch?v=bJDLf8KLdL0), [PLONK](https://eprint.iacr.org/2019/953) |
| Ìṣètò tó hàn gbangba (kò sí trusted setup) | Ìṣètò ṣáájú kì í lo ìṣòro àṣírí rárá. | [DARK](https://eprint.iacr.org/2019/1229), [Halo](https://eprint.iacr.org/archive/2019/1021/20200218:011907), [STARK](https://www.youtube.com/watch?v=wFZ_YIetK1o) |

Groth16 ní proof tó kúkúrú gan-an, tí a sì lè ṣàyẹ̀wò kíákíá, ṣùgbọ́n ó nílò trusted setup. Àwọn ètò tó hàn gbangba kò nílò trusted setup, ṣùgbọ́n èyí máa ń náni ní proof tó gùn díẹ̀ sí i tàbí ẹni tó ń ṣe proof tó lè gba àkókò púpọ̀ sí i láti ṣiṣẹ́.

SNARK wúlò nígbà tí ọ̀pọ̀ olùṣàyẹ̀wò bá nílò láti ṣàyẹ̀wò proof kan náà, gẹ́gẹ́ bíi lórí blockchain bíi Zcash: àwọn nódù tó ń fọwọ́ sí i kò ní láti bá ẹni tó ń ṣe proof sọ̀rọ̀ ní ọ̀pọ̀ ìgbà fún proof kọ̀ọ̀kan.

## Báwo ni a ṣe ń lo zk-SNARKs nínú Zcash?

Àwọn proof zero-knowledge ń mú ìwà òtítọ́ wà nínú ìlànà kan láìṣí ìsọfúnni kankan payá. Zcash jẹ́ blockchain gbangba, nítorí náà gbogbo nódù gbọ́dọ̀ lè ṣàyẹ̀wò àwọn òfin náà. Àwọn proof náà ń jẹ́ kí àwọn nódù ṣàyẹ̀wò pé Ìṣípò Owó ìkọ̀kọ̀ kan tẹ̀lé àwọn òfin Ìfohùnṣọ̀kan láìmọ ohunkóhun mìíràn nípa rẹ̀.

[Àlàyé Fídíò](https://www.youtube.com/watch?v=Kx4cIkCY2EA): Nínú ìdánilẹ́kọ̀ọ́ yìí, Ariel Gabizon ṣàlàyé igi commitment Ẹyọ-owó Zcash, ìṣirò polynomial láìfi ìdí rẹ̀ hàn àti àwọn ìpèníjà tí a fi pamọ́ ní ọ̀nà homomorphic, àti bí a ṣe ṣe wọ́n lórí nẹ́tíwọ́ọ̀kì.

Ka ìwé [Halo 2](https://zcash.github.io/halo2/index.html) fún ìsọfúnni síwájú sí i.

---

## Ẹ̀kọ́ Síwájú

- [Ìṣàyẹ̀wò Zcash: Orchard (zkSecurity, July 2026)](https://reports.zksecurity.xyz/reports/zcash-orchard/)
- [Ìwé Àtọ́kasí Zero-Knowledge - a16z Crypto](https://a16zcrypto.com/zero-knowledge-canon/)
- [zkSNARKs pẹ̀lú Hanh Huynh Huu](https://www.youtube.com/watch?v=zXF-BDohZjk)
- [Zcash: Halo 2 àti SNARK láìsí Trusted Setup - Sean Bowe lórí Dystopia labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [Proof Zero-knowledge pẹ̀lú Avi Wigderson - Numberphile](https://youtu.be/5ovdoxnfFVc)
- [Proof Zero-Knowledge Ìbánisọ̀rọ̀ - àpilẹ̀kọ Chainlink](https://blog.chain.link/interactive-zero-knowledge-proofs/)
- [Ìdánilẹ́kọ̀ọ́ 1: Ìfáárà àti Ìtàn ZKP - zklearning.org](https://www.youtube.com/watch?v=uchjTIlPzFo)
- [Àlàyé Rọrùn nípa Àyíká-Ìṣirò Oní-Nọ́ńbà - Medium](https://medium.com/web3studio/simple-explanations-of-arithmetic-circuits-and-zero-knowledge-proofs-806e59a79785)
- [Ìmúgbòòrò Agbára Nẹ́tíwọ́ọ̀kì Kò Ló Ṣe Pàtàkì, Àṣírí Ti Kú: ZK-Proofs, Kí Ni Wọ́n Wúlò Fún?](https://www.youtube.com/watch?v=AX7eAzfSB6w)

---

## Àwọn Ojú-ewé Tó Jọmọ́

- [Halo](/zcash-tech/halo) - ètò proof tó wà lẹ́yìn Orchard, tí kò nílò trusted setup
- [Àwọn Púùlù Tí a dáàbò bò](/using-zcash/shielded-pools) - bí àwọn Púùlù ṣe ń lo àwọn proof wọ̀nyí
- [Ironwood](/zcash-tech/ironwood) - ìdí tí Orchard fi jẹ́ ti jíjáde owó nìkan báyìí
- [Sapling](/zcash-tech/sapling) - Púùlù Groth16 àti ayẹyẹ ìṣètò rẹ̀
- [Ààbò Lẹ́yìn Quantum nínú Zcash](/zcash-tech/post-quantum-security) - bí ewu quantum ọjọ́ iwájú ṣe ní í ṣe pẹ̀lú ìkọ̀kọ̀ Zcash
- [Zcash Àwọn Ọ̀ní Tí a dáàbò bò](/zcash-tech/zcash-shielded-assets) - àwọn ọ̀ní tí a dábàá láti fi kún ìlànà Orchard
- [Ta Ni Ó Lè Rí Zcash Payment Rẹ?](/start-here/who-can-see-your-zcash-payment) - ohun tó ṣì wà ní gbangba àti ohun tí ìdáàbòbò ń fi pamọ́
