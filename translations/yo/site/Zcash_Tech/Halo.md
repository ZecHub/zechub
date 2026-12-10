<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Halo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Halo

Halo jẹ́ ọ̀nà láti fi hàn pé a ṣe ìṣirò kan lọ́nà tó tọ́ láì ṣí àwọn dátà tó wà lẹ́yìn rẹ̀ payá, àti láì ṣe ayẹyẹ aṣírí kan láti ṣètò ètò náà. Sean Bowe ṣàwárí rẹ̀ ní Electric Coin Company, ẹ̀dà rẹ̀ tí a ń lò ní iṣẹ́ gidi, Halo 2, sì ni ètò proof ti Púùlù (pool) tí a dáàbò bò (shielded) ti Zcash Orchard.

## Ní ṣókí

- Halo jẹ́ ètò proof zero-knowledge (zk-SNARK) tí kò nílò trusted setup, tí ó sì ṣe àtìlẹ́yìn fún recursion.
- Sean Bowe ló ṣàwárí rẹ̀ (ìwé ìwádìí [Halo](https://eprint.iacr.org/2019/1021.pdf)); Halo 2 ni ẹ̀dà Rust tí a ṣe.
- Zcash ń lo Halo 2 nínú Púùlù tí a dáàbò bò Orchard, èyí tí a mú ṣiṣẹ́ pẹ̀lú NU5 ní May 31, 2022 (fún lílo owó jáde nìkan láti Ironwood, NU6.3).
- Orísun rẹ̀ ṣí sílẹ̀ lábẹ́ [MIT àti Apache 2.0](https://github.com/zcash/halo2#readme).

## Ohun tó ṣẹlẹ̀ ní 2026

Halo 2 ní ìṣẹ̀lẹ̀ ààbò tó le koko àkọ́kọ́ rẹ̀ ní 2026. Ní May 29, àwọn olùṣèwádìí rí àṣìṣe soundness kan nínú àyíká Orchard: ìdènà kan kò sí nínú ẹ̀rọ kékeré tó ń ṣe ìṣirò ìlọ́po scalar lórí base tó yípadà (CVE-2026-54496). Ní ìmọ̀ èrò, ó jẹ́ kí ẹni tó ń ṣe proof lọ́nà àìṣòótọ́ lè ṣe proof tó dà bíi pé ó bófin mu, èyí tó lè dá iye sílẹ̀ tàbí jí iye tó wà nínú Púùlù Orchard. Àṣìṣe náà ti wà níbẹ̀ láti ìgbà tí NU5 ti ṣiṣẹ́ ní 2022. Kò sí ẹ̀rí pé ẹnikẹ́ni ti lo àṣìṣe náà láti ṣe ìkọlù.

- **June 2:** Ìyapa onírẹ̀lẹ̀ pàjáwìrì dá àwọn ìṣípò owó (transaction) Orchard dúró.
- **June 3:** [NU6.2](/zcash-tech/nu6-2) tún àyíká náà ṣe (`halo2_gadgets` 0.5.0 àti `orchard` 0.14.0), ó sì tún mú Orchard ṣiṣẹ́.
- **July 28:** [Ironwood (NU6.3)](/zcash-tech/ironwood) fi Púùlù tuntun kún un, Orchard sì di èyí tí a lè ná owó jáde láti inú rẹ̀ nìkan.

Ìkìlọ̀ ààbò tí a tẹ̀ jáde ṣàlàyé pé ìdènà kan kò sí nínú ẹ̀rọ kékeré kan ti àyíká proof. Ó tún sọ pé turnstile ló dín ìpalára tó ṣeé ṣe sílẹ̀, nítorí pé ó ń fi ààlà sí iye tí ó lè jáde kúrò nínú Púùlù kan. Ní July 2026, zkSecurity tẹ [ìṣàyẹ̀wò koodu tí a túnṣe](https://reports.zksecurity.xyz/reports/zcash-orchard/) jáde (orchard 0.14.0 àti halo2_gadgets 0.5.0), èyí tí Tachyon Foundation ló ní kí wọ́n ṣe. Ìròyìn rẹ̀ sọ pé àwọn àbájáde ìṣàyẹ̀wò náà kò ní ipa lórí ààbò ìlànà Orchard tí a ti fi sí iṣẹ́.

## Ìdí tí Halo fi ṣe pàtàkì

### Kò sí trusted setup

Àwọn Púùlù Zcash àtijọ́ lo àwọn ètò proof (BCTV14 fún Sprout, Groth16 fún Sapling) tó nílò ayẹyẹ ìgbà kan ṣoṣo láti ṣẹ̀dá àwọn paramita gbogbogbòò. Tí ẹnikẹ́ni bá pa aṣírí tó wà lẹ́yìn àwọn paramita náà mọ́, èyí tí wọ́n ń pè ní “ìdọ̀tí olóró,” ẹni náà lè ṣe proof èké. Wọ́n ṣe àwọn ayẹyẹ náà pẹ̀lú ìṣọ́ra, ṣùgbọ́n wọ́n ṣì béèrè pé kí gbogbo ènìyàn gbẹ́kẹ̀ lé pé a pa aṣírí náà run.

Halo mú ìgbésẹ̀ yẹn kúrò. Kò sí ayẹyẹ tàbí aṣírí kankan, nítorí náà kò sí ohun tí a nílò láti pa run, kò sì sí ewu tí yóò tún ṣẹlẹ̀ nígbà ìmúdójúìwọ̀n tó kàn.

### Recursion

Ìṣọ̀kan proof àtúnṣe (recursive proof composition) túmọ̀ sí pé proof kan lè jẹ́rìí fún àwọn proof míì, kí iṣẹ́ púpọ̀ tí a ti ṣàyẹ̀wò lè dín kù di proof kékeré kan tí ó yára láti ṣàyẹ̀wò. Ṣáájú Halo, èyí nílò trusted setup tàbí ìṣirò púpọ̀.

Ọgbọ́n pàtàkì Halo ni **ìpínkù iye iṣẹ́ tí a tún ṣe léraléra (nested amortization)**: Ó máa ń kó ọ̀pọ̀ àpẹẹrẹ àwọn ìṣòro líle jọ, ó sì máa ń dín wọn kù léraléra ní àwọn ìyípo àwọn elliptic curve, kí àwọn proof lè ronú nípa ara wọn lọ́nà tó gbéṣẹ́.

Ọ̀nà kan láti fojú inú wo ó nìyí: Èdìdì tuntun kọ̀ọ̀kan máa ń jẹ́rìí sí àkójọpọ̀ àwọn èdìdì tó wà lábẹ́ rẹ̀, nítorí náà ó tó láti ṣàyẹ̀wò èdìdì tó kẹ́yìn láti gbẹ́kẹ̀ lé gbogbo àkójọpọ̀ náà.

## Bí Halo 2 ṣe ń ṣiṣẹ́

Halo 2 sọ èrò Halo di ibi ìkówọ̀sílẹ̀ Rust tó ṣeé lò ní iṣẹ́ gidi, tí a kọ́ láti inú apá mẹ́ta:

1. **Ètò commitment oní-pọ́línómíà** (ìjiyàn inner product). Ó jẹ́ kí ẹni tó ń ṣe proof lè so commitment mọ́ pọ́línómíà pẹ̀lú iye kúkúrú, lẹ́yìn náà kó sì fi hàn ohun tí pọ́línómíà náà ń ṣe ní àwọn ojúami tí olùṣàyẹ̀wò yàn.
2. **Ètò proof irú PLONK.** Ó fún àwọn apẹ̀rẹ̀ ní òmìnira púpọ̀ láti kọ́ àwọn ẹ̀dà tó gbéṣẹ́ fún ohun tí ohun èlò kan nílò.
3. **Ètò ìkójọpọ̀.** A máa ń fi proof tuntun kọ̀ọ̀kan kún ohun kan tí a ń pè ní accumulator, àti pé àfikún kọ̀ọ̀kan máa ń gbé ìpínlẹ̀ tó ṣáájú yẹ̀ wò. Ṣíṣàyẹ̀wò accumulator tó wà lọ́wọ́lọ́wọ́ yóò wá ṣàyẹ̀wò gbogbo proof tó ti wà tẹ́lẹ̀ nípa induction.

![Halo puzzle: how repeated proofs collapse into one](/content-images/Halo-puzzle-03-1024x517-e034023d10.webp)

![Accumulation: each new proof folds into the accumulator that carries all earlier checks](/content-images/l4HrYgE-1ea7bc32f7.webp)

## Ibi tí a ti ń lo Halo

**Zcash.** Púùlù Orchard tí a dáàbò bò ń lo Halo 2. [Project Tachyon](/zcash-tech/project-tachyon) gbé iṣẹ́ rẹ̀ ka data tó ń bá proof rìn, ọgbọ́n kan tí recursion Halo mú kó ṣeé lò ní iṣẹ́ gidi, láti mú ìmúgbòòrò agbára Nẹ́tíwọ́ọ̀kì (scaling) ìṣàyẹ̀wò pọ̀ sí i.

**Àwọn iṣẹ́ mìíràn.** Halo 2 jẹ́ orísun ṣíṣí sílẹ̀ lábẹ́ MIT àti Apache 2.0, nítorí náà ẹnikẹ́ni lè gbé iṣẹ́ tuntun ró lórí rẹ̀. Ní 2021, Electric Coin Company kéde àdéhùn pẹ̀lú Protocol Labs, Filecoin Foundation àti Ethereum Foundation láti ṣe ìwádìí àti ìdàgbàsókè Halo ([ìkéde](https://electriccoin.co/blog/ethereum-zcash-filecoin-collab/)). Ojú-ewé yìí kò sọ àwọn iṣẹ́ tí ń lò ó lónìí.

## Àwọn àṣìṣe tó wọ́pọ̀

| Ìgbàgbọ́ tí ó wọ́pọ̀ | Ohun tó jẹ́ òtítọ́ |
| --- | --- |
| “Halo jẹ́ ìmúdójúìwọ̀n ọjọ́ iwájú tí Zcash ń dúró dè.” | Orchard ti ń ṣiṣẹ́ lórí Halo 2 láti ìgbà NU5 ní 2022. |
| “Àṣìṣe Orchard ti 2026 jẹ́ àbùkù inú Halo fúnra rẹ̀.” | Ìkìlọ̀ náà ṣàlàyé pé ìdènà kan kò sí nínú ẹ̀rọ kékeré kan ti àyíká Orchard. A tún un ṣe nínú NU6.2, kò sì sí ẹ̀rí pé ẹnikẹ́ni ti lo àṣìṣe náà. |
| “Halo 2 àti ìwé ìwádìí Halo jẹ́ ohun kan náà.” | Ìwé ìwádìí náà ṣàlàyé ìpínkù iye iṣẹ́ tí a tún ṣe léraléra. Halo 2 ni ẹ̀dà Rust tí a ṣe, pẹ̀lú ètò ìkójọpọ̀ àti ìṣirò irú PLONK. |

## Àwọn ojú-ewé tó jọ mọ́ ọn

- [zk-SNARKs](/zcash-tech/zk-snarks): Ìmọ̀ ẹ̀rọ gbogbogbòò tí Halo jẹ́ ara rẹ̀
- [NU6.2](/zcash-tech/nu6-2) àti [Ironwood](/zcash-tech/ironwood): Àtúnṣe àti Púùlù tuntun lẹ́yìn àṣìṣe Orchard
- [Turnstile](/zcash-tech/the-turnstile): Bí iye ṣe ń lọ láàárín àwọn Púùlù nígbà tí a ń ṣàyẹ̀wò wọn
- [Project Tachyon](/zcash-tech/project-tachyon): Iṣẹ́ ìmúgbòòrò agbára Nẹ́tíwọ́ọ̀kì tó gbé ka data tó ń bá proof rìn
- [Zcash Ohun-ìní Tí a dáàbò bò](/zcash-tech/zcash-shielded-assets): Àfikún sí Orchard

## Ẹ̀kọ́ síwájú sí i

- [Àlàyé ìmọ̀ ẹ̀rọ: Halo nípa Zcash](https://electriccoin.co/blog/technical-explainer-halo-on-zcash/)
- [Àlàyé Sean Bowe ní Dystopia Labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [Ìṣáájú sí ZKP àti Halo 2, Hanh Huynh Huu](https://www.youtube.com/watch?v=jDHWJLjQ9oA)
- [Halo 2 pẹ̀lú Daira àti str4d, ZK Podcast](https://www.youtube.com/watch?v=-lZH8T5i-K4)
- [Àkótán nípa PLONK](https://www.youtube.com/watch?v=P1JeN30RdwQ)

**Àkọsílẹ̀ ìtọ́sọ́nà**

- [Ìwé Halo 2](https://zcash.github.io/halo2/)
- [Halo 2 lórí GitHub](https://github.com/zcash/halo2)
- [Àwọn ohun èlò Halo 2](https://github.com/mhchia/awesome-halo2)
- [Ìkìlọ̀ ààbò GHSA-2x4w-pxqw-58v9](https://github.com/zcash/orchard/releases/tag/0.14.0), nínú àwọn àkọsílẹ̀ ìtúsílẹ̀ orchard 0.14.0
- [Ìṣàyẹ̀wò Zcash: Orchard](https://reports.zksecurity.xyz/reports/zcash-orchard/), zkSecurity, July 2026
