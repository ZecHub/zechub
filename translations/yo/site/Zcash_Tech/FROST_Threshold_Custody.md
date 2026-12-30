<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Threshold_Custody.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST àti Ìtọ́jú Ààlà fún ZEC Tí a dáàbò bò

FROST Ìtọ́jú pẹ̀lú ààlà (threshold custody) máa ń yọjú léraléra nínú àwọn ìjíròrò Zcash, ṣùgbọ́n kì í sábà ṣe àlàyé èrò náà ní èdè rọrùn. Ojú-ìwé yìí ṣàlàyé ohun tó túmọ̀ sí, ìgbà tí o nílò rẹ̀ gan-an, àwọn àǹfààní àti àléébù rẹ̀, àti àwọn Àwọn Irinṣẹ́ (tools) tó ń ṣe àtìlẹ́yìn fún un lónìí. Fún ìmọ̀ kírípítógíràfì tó wà lẹ́yìn rẹ̀, wo ojú-ìwé ìmọ̀-ẹ̀rọ (technical page) [FROST](/zcash-tech/frost).

## Ìgbà wo ló yẹ kí o lo ìtọ́jú ààlà?

Ìtọ́jú ààlà bójú mu nígbà tí **pípàdánù kọ́kọ́rọ́ kan tàbí ènìyàn kan kò yẹ kí ó túmọ̀ sí pípàdánù owó náà**.

| Ipò | Ìdí tí ìtọ́jú ààlà fi ń ṣèrànwọ́ |
|-----------|----------------------------|
| **Àpótí owó DAO tàbí ẹgbẹ́** | Kò sí alákóso kan ṣoṣo tó lè gba gbogbo owó lọ láìsí ìfọwọ́sí àwọn ẹlòmíràn; ó nílò ìfohùnṣọ̀kan |
| **Pẹpẹ pàṣípààrọ̀ tàbí olùtọ́jú** | Ó pín ewu kọ́kọ́rọ́ sí àwọn agbègbè ààbò tàbí àwọn òṣìṣẹ́ ọ̀tọ̀ọ̀tọ̀ |
| **Ìpamọ́ tútù ti ara ẹni (pẹ̀lú ẹbí tí o fọkàn tán)** | 2-of-3 láàárín ìwọ àti àwọn mẹ́ńbà ẹbí méjì — bí o bá kú tàbí pàdánù àǹfààní láti wọlé, owó náà kò ní sọnù |
| **Escrow** | Olùrà, olùtajà, àti alárinà kọ̀ọ̀kan ní ìpín kan; owó náà máa ń tú sílẹ̀ nígbà tí méjì bá fohùn ṣọ̀kan |
| **Ìsanwó owó ìtìlẹ́yìn tó níye lórí** | Irú ZCG: ó nílò ọ̀pọ̀ àwọn olùfọwọ́sí olómìnira kí owó tó lè jáde |
| **Ìṣàkóso kọ́kọ́rọ́ Olùdàgbàsókè Sọ́fítíwè** | Dènà ewu láti ọ̀dọ̀ ẹni inú ilé-iṣẹ́ — kò sí onímọ̀ ẹ̀rọ kan ṣoṣo tó lè gba owó ìnáwó protocol lọ |

Ó ṣeé ṣe kí o **má** nílò ìtọ́jú ààlà fún Àpò Owó (wallet) ti ara ẹni tí ìwọ nìkan ló ń ṣàkóso, fún owó díẹ̀, tàbí ní àwọn ipò tí ìṣòro àfikún ìṣọ̀kan ju ìdínkù ewu lọ.

## Kí ni FROST ní èdè tí ó rọrùn láti lóye?

Fojú inú wo pé àwọn alábàáṣiṣẹ́ mẹ́ta ní kọ́kọ́rọ́ kan, tí ẹnì kọ̀ọ̀kan sì ní apá kan nínú rẹ̀. Láti ná owó láti inú Àpò Owó (wallet) tí wọ́n jọ ń lò, ó kéré tán méjì nínú àwọn mẹ́tẹ̀ẹ̀ta gbọ́dọ̀ fohùn ṣọ̀kan kí wọ́n sì jọ fọwọ́ sí i. Ìṣípò Owó (transaction) tí ó bá yọrí sí i máa ń jọ ìfiranṣẹ́ ẹni kọ̀ọ̀kan débi pé kò yàtọ̀ rárá — kò sí olùwòran tó lè mọ̀ láti inú blockchain pé ọ̀pọ̀ ènìyàn ló kópa.

FROST (**Flexible Round-Optimized Schnorr Threshold Signatures**) ni protocol cryptography tó mú kí èyí ṣeé ṣe fún Zcash Tí a dáàbò bò. Chelsea Komlo (University of Waterloo / Zcash Foundation) àti Ian Goldberg ló dá a sílẹ̀.

Àwọn ànímọ́ pàtàkì:

- **Ààlà**: àwọn olùfọwọ́sí t nínú n nìkan ló nílò láti kópa (fún àpẹẹrẹ, 2-of-3, 3-of-5)
- **Tí a dáàbò bò**: ó ń ṣiṣẹ́ nínú Púùlù (pool) Àṣírí (privacy) Orchard — iye owó, olùránṣẹ́, àti olùgbà wà ní ìkọ̀kọ̀
- **Tí a kò lè yà sọ́tọ̀**: Àmì-ìfọwọ́sí Kíríptógíràfì ìkẹyìn dà bí ti Ìṣípò Owó Tí a dáàbò bò Zcash èyíkéyìí
- **Kì í ṣe ti olùtọ́jú**: kò sí ẹgbẹ́ kan ṣoṣo tó ní kọ́kọ́rọ́ kíkún rí — kódà olùṣàkóso kò ní í

## Bí ó ṣe yàtọ̀ sí multisig gbangba

Zcash ti ń ṣe àtìlẹ́yìn fún multisig gbangba tipẹ́ — ọ̀pọ̀ kọ́kọ́rọ́ ni a nílò láti ná owó láti inú àdírẹ́sì t-address kan. Ṣùgbọ́n multisig gbangba ní iye owó Àṣírí (privacy) tó ga: **ètò multisig, gbogbo àwọn kọ́kọ́rọ́ gbogbogbòò, àti gbogbo àwọn olùfọwọ́sí hàn gbangba lórí blockchain**.

FROST yanjú èyí nípa ṣíṣiṣẹ́ nínú Púùlù tí a dáàbò bò:

<div className="hidden md:block">

| | Multisig gbangba | FROST ààlà (tí a dáàbò bò) |
|--|---------------------|--------------------------|
| Púùlù | Gbangba (fífẹ́ sí gbogbo ènìyàn) | Orchard (tí a dáàbò bò) |
| Ṣé àwọn olùfọwọ́sí hàn lórí on-chain? | Béẹ̀ni — gbogbo àwọn kọ́kọ́rọ́ gbogbogbòò hàn | Rárá — kò yàtọ̀ sí ìnáwó olùfọwọ́sí kan ṣoṣo |
| Ṣé iye owó hàn? | Béẹ̀ni | Rárá |
| Ìṣọ̀kan tí a nílò | Àkọsílẹ̀ on-chain | Ìyípo ìbánisọ̀rọ̀ off-chain |
| Àṣírí | Kò sí | Àṣírí Tí a dáàbò bò kíkún |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Púùlù**

Multisig gbangba: Gbangba (fífẹ́ sí gbogbo ènìyàn)

FROST ààlà (tí a dáàbò bò): Orchard (tí a dáàbò bò)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Ṣé àwọn olùfọwọ́sí hàn lórí on-chain?**

Multisig gbangba: Béẹ̀ni — gbogbo àwọn kọ́kọ́rọ́ gbogbogbòò hàn

FROST ààlà (tí a dáàbò bò): Rárá — kò yàtọ̀ sí ìnáwó olùfọwọ́sí kan ṣoṣo

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Ṣé iye owó hàn?**

Multisig gbangba: Béẹ̀ni

FROST ààlà (tí a dáàbò bò): Rárá

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Ìṣọ̀kan tí a nílò**

Multisig gbangba: Àkọsílẹ̀ on-chain

FROST ààlà (tí a dáàbò bò): Ìyípo ìbánisọ̀rọ̀ off-chain

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Àṣírí**

Multisig gbangba: Kò sí

FROST ààlà (tí a dáàbò bò): Àṣírí Tí a dáàbò bò kíkún

</div>

</div>

## Bí ìpàdé ìfọwọ́sí ṣe ń ṣiṣẹ́

1. **Ìṣètò (ẹ̀ẹ̀kan ṣoṣo):** Gbogbo àwọn olùkópa n ń ṣe ayẹyẹ ìṣẹ̀dá kọ́kọ́rọ́ pínpín (DKG). Olúkúlùkù gba ẹ̀ka kọ́kọ́rọ́ àdáni kan; a sì ń yọ kọ́kọ́rọ́ gbogbogbòò tí a jọ ń lò jáde. Kò sí ẹgbẹ́ kankan tó mọ gbogbo kọ́kọ́rọ́ àdáni náà.

2. **Ṣètò ìfọwọ́sí:** Nígbà tí a bá nílò láti ná owó, olùṣàkóso kan (tí ó lè jẹ́ ọ̀kan lára àwọn olùfọwọ́sí) gba commitments láti ọ̀dọ̀ àwọn olùkópa t tí wọ́n múra tán láti fọwọ́ sí i.

3. **Ìyípo 1:** Olùfọwọ́sí kọ̀ọ̀kan tó kópa dá nonce kan sílẹ̀, ó sì kéde commitment (ohun gbogbogbòò, tí kì í ṣe ohun ìkọ̀kọ̀).

4. **Ìyípo 2:** Olùfọwọ́sí kọ̀ọ̀kan tó kópa ṣírò àmì-ìfọwọ́sí apá kan nípa lílo ẹ̀ka kọ́kọ́rọ́ àdáni rẹ̀, ó sì kéde rẹ̀.

5. **Àkójọpọ̀ (Aggregation):** Olùṣàkóso náà so àwọn àmì-ìfọwọ́sí apá kan t pọ̀ láti ṣe Àmì-ìfọwọ́sí Kíríptógíràfì Schnorr ìkẹyìn — èyí tí kò ṣeé yà sọ́tọ̀ lórí on-chain kúrò lọ́dọ̀ Àmì-ìfọwọ́sí Kíríptógíràfì ẹni kan ṣoṣo.

6. **Ìkéde:** A kéde Ìṣípò Owó náà sí Nẹ́tíwọ́ọ̀kì Zcash gẹ́gẹ́ bí ó ti ṣe déédéé.

Bí olùfọwọ́sí èyíkéyìí bá fi àmì-ìfọwọ́sí apá kan tí kò bójú mu ránṣẹ́, protocol náà dá a mọ̀, ó sì dá iṣẹ́ dúró (a ó yọ ọ́ kúrò nínú àwọn ìpàdé ọjọ́ iwájú). Ìṣọ̀kan máa ń wáyé off-chain — blockchain kìkì Ìṣípò Owó ìkẹyìn ló rí.

## Yíyan ààlà rẹ

| Ètò | Agbára ìfaradà | Ewu |
|-------|-----------|------|
| 1-of-1 | Kò fara da ìṣòro — ibi ìkùnà kan ṣoṣo | Pípàdánù kọ́kọ́rọ́ = pípàdánù títí láé |
| 2-of-2 | Gbọdọ̀ ní àwọn olùfọwọ́sí méjèèjì — kò fara da ìkùnà | Ẹni kan kò bá sí = owó di dídì |
| 2-of-3 | A lè pàdánù ẹ̀ka kọ́kọ́rọ́ kan tàbí kí ó má sí | Ààlà ààbò kéré ju 3-of-5 lọ |
| 3-of-5 | A lè pàdánù ẹ̀ka kọ́kọ́rọ́ méjì; ààbò lágbára | Ìṣọ̀kan gba àkókò àti ìsapá sí i |
| 3-of-7 | Ìpele ilé-iṣẹ́ ńlá; ó fara da ìkùnà méjì | Iye ìṣọ̀kan ga |

Ètò ìbẹ̀rẹ̀ tó wúlò fún ọ̀pọ̀ ẹgbẹ́: **2-of-3** (ó fara da ìṣòro, ìṣọ̀kan díẹ̀) tàbí **3-of-5** (fún ilé-iṣẹ́, ààbò tó lágbára sí i).

## Àwọn àǹfààní àti àléébù àti àwọn ààlà

- **Ìṣòro ìṣọ̀kan.** Àwọn olùfọwọ́sí gbọ́dọ̀ wà lórí ayélujára lẹ́ẹ̀kan náà (tàbí kí wọ́n fẹ́rẹ̀ẹ́ ṣe bẹ́ẹ̀) láti parí ìyípo ìfọwọ́sí kan. Bí àwọn olùfọwọ́sí t rẹ bá wà ní àwọn àgbègbè àkókò ọ̀tọ̀ọ̀tọ̀ tàbí tí ìsopọ̀ wọn kò ṣeé gbẹ́kẹ̀ lé, ìnáwó yóò nílò ìṣọ̀kan tí Àpò Owó tí ẹni kan ṣoṣo ń lò kò nílò.
- **Kò sí ìfọwọ́sí bí iye tó yẹ kò bá sí.** Bí iye tó tó àwọn olùní kọ́kọ́rọ́ kò bá sí (nítorí àìsàn, ìrìn-àjò, tàbí àìdáhùn), owó kò lè ná fún ìgbà díẹ̀. Fi ìṣọ́ra yan ààlà àti iye ìpín — 2-of-3 fara da ìṣòro dáadáa ju 2-of-2 lọ.
- **Ayẹyẹ ìṣẹ̀dá kọ́kọ́rọ́.** Ṣíṣètò FROST nílò ayẹyẹ ìṣẹ̀dá kọ́kọ́rọ́ pínpín (DKG) tí gbogbo àwọn olùkópa n yóò wà lórí ayélujára papọ̀. Èyí máa ń ṣẹlẹ̀ lẹ́ẹ̀kan ṣoṣo, ṣùgbọ́n ó gbọ́dọ̀ ṣe é pẹ̀lú ìṣọ́ra — bí wọ́n bá gbogun ti àwọn olùkópa nígbà DKG, ààbò yóò bàjẹ́.
- **Àwọn irinṣẹ́ ṣì ń dàgbà.** FROST fún Zcash Tí a dáàbò bò ṣì jẹ́ tuntun díẹ̀. FROST jẹ́ ìlànà tí a ti tẹ̀ jáde ([RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), Okudu 2024), ṣùgbọ́n àwọn Àpò Owó tó ti so mọ́ ọn kò pọ̀. Rètí àwọn ìṣòro kéékèèké díẹ̀ ní ìfiwéra pẹ̀lú Àpò Owó kọ́kọ́rọ́ kan ṣoṣo tí ó wọ́pọ̀.
- **Ìṣòro ìgbàpadà.** Pípàdánù ẹ̀ka kọ́kọ́rọ́ kan kì í ṣe òpin ayé (ìdí nìyẹn tí a fi lo ààlà), ṣùgbọ́n a gbọ́dọ̀ kọ ètò ìgbàpadà sílẹ̀ ṣáájú. Ta ni ó ní àwọn àfikún ẹ̀dà ààbò? Kí ló ṣẹlẹ̀ bí a bá pàdánù ẹ̀ka kọ́kọ́rọ́ méjì lẹ́ẹ̀kan náà?

## Ta ló ń lo FROST

<div className="hidden md:block">

| Iṣẹ́ akanṣe | Ohun tí ó jẹ́ | Ohun tí a fi ń lò ó |
| --- | --- | --- |
| **[ZF FROST àwọn ibi ìkàwé](https://frost.zfnd.org)** | Àwọn ìmúṣẹ Rust ti [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) tí Zcash Foundation ń bójú tó, tí a ṣàkọsílẹ̀ nínú Ìwé ZF FROST. | Ìmúṣẹ àpẹẹrẹ fún kíkọ àti dídán wò |
| **[Zkool](https://hhanh00.github.io/zkool2)** | Àwọn àkáǹtì multisig Tí a dáàbò bò tí a gbé ka orí FROST, pẹ̀lú ìṣẹ̀dá kọ́kọ́rọ́ pínpín àti láìsí olùṣàkóso àárín gbùngbùn. Ó jẹ́ arọ́pò Ywallet tí a ṣì ń bójú tó. Wo ìtọ́sọ́nà multisig [Zkool](/guides/zkool-multisig). | Ṣíṣe multisig pẹ̀lú ọwọ́ nípa lílo Àpò Owó |
| **[Ywallet FROST àfihàn](/guides/ywallet-frost-demo)** | Ìṣọ̀kan FROST ìjímìjí kan. A kò tún ń bójú tó Ywallet, a kò sì ní ṣe àtúnṣe rẹ̀ fún Ironwood. | Kíka ìsọfúnni ìpilẹ̀ nìkan |
| **Coinbase (níta Zcash)** | Ìmúṣẹ FROST tí a ń lò gan-an fún àwọn ètò ìfọwọ́sí ààlà wọn, fún Bitcoin, tí a ti yọ ìpele ìmúrasílẹ̀ kúrò, tí gbogbo àwọn olùkópa sì ń pín ipa olùkójọpọ̀. | Ẹ̀rí pé àwòṣe náà ń ṣiṣẹ́ ní ìwọ̀n iṣẹ́ gidi |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[ZF FROST àwọn ibi ìkàwé](https://frost.zfnd.org)**

Àwọn ìmúṣẹ Rust ti [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) tí Zcash Foundation ń bójú tó, tí a ṣàkọsílẹ̀ nínú Ìwé ZF FROST.

*Ìmúṣẹ àpẹẹrẹ fún kíkọ àti dídán wò.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[Zkool](https://hhanh00.github.io/zkool2)**

Àwọn àkáǹtì multisig Tí a dáàbò bò tí a gbé ka orí FROST, pẹ̀lú ìṣẹ̀dá kọ́kọ́rọ́ pínpín àti láìsí olùṣàkóso àárín gbùngbùn. Ó jẹ́ arọ́pò Ywallet tí a ṣì ń bójú tó. Wo ìtọ́sọ́nà multisig [Zkool](/guides/zkool-multisig).

*Ṣíṣe multisig pẹ̀lú ọwọ́ nípa lílo Àpò Owó.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[Ywallet FROST àfihàn](/guides/ywallet-frost-demo)**

Ìṣọ̀kan FROST ìjímìjí kan. A kò tún ń bójú tó Ywallet, a kò sì ní ṣe àtúnṣe rẹ̀ fún Ironwood.

*Kíka ìsọfúnni ìpilẹ̀ nìkan.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Coinbase (níta Zcash)**

Ìmúṣẹ FROST tí a ń lò gan-an fún àwọn ètò ìfọwọ́sí ààlà wọn, fún Bitcoin, tí a ti yọ ìpele ìmúrasílẹ̀ kúrò, tí gbogbo àwọn olùkópa sì ń pín ipa olùkójọpọ̀.

*Ẹ̀rí pé àwòṣe náà ń ṣiṣẹ́ ní ìwọ̀n iṣẹ́ gidi.*

</div>

</div>

## Àwọn ojú-ewé tó jọ mọ́ ọn

- [FROST, àlàyé ìmọ̀-ẹ̀rọ jíjinlẹ̀](/zcash-tech/frost): protocol náà fúnra rẹ̀ (DKG, àwọn ìyípo ìfọwọ́sí, àti proofs ààbò).
- [Ywallet FROST Ìtọ́sọ́nà àfihàn](/guides/ywallet-frost-demo): ìsọfúnni ìpilẹ̀ nìkan, a kò tún ń bójú tó Ywallet.
- [Àwọn Kọ́kọ́rọ́ Ìwò](/zcash-tech/viewing-keys): àǹfààní kíkà nìkan sí àwọn Àdírẹ́sì Tí a dáàbò bò, tó ń ṣàfikún sí ìtọ́jú ààlà.
- [Zcash Àwọn Ohun-ìní Tí a dáàbò bò](/zcash-tech/zcash-shielded-assets): FROST tún jẹ́ ohun èlò ìpìlẹ̀ fún ìtújáde ZSA.

## Àwọn ohun èlò ìtọ́kasí

- [FROST ìwé ìwádìí (Komlo àti Goldberg, 2020)](https://eprint.iacr.org/2020/852.pdf)
- [RFC 9591: Protocol FROST (IETF, Okudu 2024)](https://www.rfc-editor.org/rfc/rfc9591.html)
- [Zcash Foundation Ìmúṣẹ FROST](https://frost.zfnd.org)
- [Chelsea Komlo — Kí ni Àwọn Ìfọwọ́sí Ààlà? (Zcon3)](https://youtu.be/cAfTTfblzoU?t=110)
- [Coinbase — Àwọn Ìfọwọ́sí Dídíjítà Ààlà](https://www.coinbase.com/blog/threshold-digital-signatures)
- [ROAST — Àwọn Ìfọwọ́sí Ààlà Schnorr Alágbára Asynchronous (Blockstream)](https://eprint.iacr.org/2022/550.pdf)
