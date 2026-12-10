<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Viewing_Keys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-ewé"/>
</a>

# Àwọn Kọ́kọ́rọ́ Wíwo

Àwọn àdírẹ́sì tí a dáàbò bò jẹ́ kí o ṣe ìṣípò owó nígbà tí o ń ṣí díẹ̀ bí ó ti ṣeé ṣe sílẹ̀ lórí blockchain Zcash. Nítorí náà, kí ló máa ń ṣẹlẹ̀ nígbà tí o *bá* nílò láti fi ohun tí o ní hàn sí ẹnì kan pàtó, tàbí ohun tí o fi ránṣẹ́? Kọ́kọ́rọ́ wíwo (viewing key) fúnni ní àṣẹ kíkà láìfúnni ní agbára láti ná owó. Àwọn kọ́kọ́rọ́ wíwo ti wà tẹ́lẹ̀ fún Sprout; Sapling fi àwọn agbára kún un bíi ṣíṣe àwárí nígbà tí a bá ná Ẹyọ-owó tí a gbà. [ZIP 310](https://zips.z.cash/zip-0310) jẹ́ àkọsílẹ̀ àkọ́kọ́ fún ìmọ̀, tó ṣàkọsílẹ̀ àwọn ànímọ́ ààbò ti àwọn kọ́kọ́rọ́ wíwo Sapling, kì í ṣe àtúnṣe tó mú àwọn kọ́kọ́rọ́ wíwo wá.

Kọ́kọ́rọ́ wíwo ni irinṣẹ́ fún Ìṣàfihàn Àṣàyàn: o yan ẹni tó máa rí ohun tí, o kò sì fi àṣẹ ná owó fún ẹlòmíràn láti ṣe é.

## Ní ṣókí

- Kọ́kọ́rọ́ wíwo fúnni ní àṣẹ **kíkà nìkan** sí àkáǹtì tí a dáàbò bò. Ẹni tó ní í lè rí ìgbòkègbodò ṣùgbọ́n kò lè ná owó rárá.
- Kọ́kọ́rọ́ kíkún (UFVK) ń fi àwọn ìṣípò owó tí ń wọlé àti tí ń jáde hàn. Kọ́kọ́rọ́ tí ń wọlé (UIVK) ń fi àwọn tó ń wọlé nìkan hàn.
- O kò lè gba kọ́kọ́rọ́ kan padà lẹ́yìn tí o bá ti fi fún ẹlòmíràn. Pín kọ́kọ́rọ́ tó ní àṣẹ tó kéré jù tí ó lè dáhùn ìbéèrè náà.
- O lè kó àwọn kọ́kọ́rọ́ jáde kí o sì kó wọn wọlé pẹ̀lú [Zallet](https://github.com/zcash/zallet) (v0.1.0-beta.2 tàbí tuntun jù) àti àwọn àkáǹtì tí a ń wò nìkan nínú àwọn Àpò Owó bíi Zkool. Wo [Àwọn Àpò Owó](/using-zcash/wallets) fún àtìlẹ́yìn tó wà lọ́wọ́lọ́wọ́.

---

## Kí ló dé tí o fi máa lo kọ́kọ́rọ́ wíwo?

Àkọsílẹ̀ Electric Coin Company lórí ọ̀ràn yìí ṣàlàyé àwọn ipò tó máa ń ṣẹlẹ̀ jù lọ, àwọn wọ̀nyí sì ṣì wọ́pọ̀ lónìí:

- **Ilé paṣípààrọ̀ tó ń ṣọ́ àwọn ìdókòwò.** Ilé paṣípààrọ̀ náà máa ń gbé kọ́kọ́rọ́ wíwo tó ń wọlé sórí nódù ìṣàwárí tó sopọ̀ mọ́ Íńtánẹ́ẹ̀tì, kí ó lè ṣàkíyèsí ìdókòwò àwọn oníbàárà sí àdírẹ́sì tí a dáàbò bò, nígbà tí spending key wà lórí ohun èlò tó lè pa dà mọ́ra tí kò sì fọwọ́ kan nẹ́tíwọ́ọ̀kì.
- **Olùtọ́jú tó ń fi ohun ìní rẹ̀ hàn.** Olùtọ́jú náà fún olùṣàyẹ̀wò ní kọ́kọ́rọ́ wíwo kíkún fún àdírẹ́sì kọ̀ọ̀kan tí a dáàbò bò. Olùṣàyẹ̀wò náà lè ṣàyẹ̀wò àwọn ìwọ̀ntúnwọ̀nsì wọ̀nyẹn, kí ó sì ṣàyẹ̀wò ìgbòkègbodò àtijọ́ sí àwọn àdírẹ́sì wọ̀nyẹn àti láti ọ̀dọ̀ wọn, kò sì lè ṣe ohun mìíràn.
- **Ṣíṣe àyẹ̀wò tó péye lórí alábàáṣiṣẹ́.** Níbi tí ilé paṣípààrọ̀ kan bá nílò láti ṣàyẹ̀wò ìtàn oníbàárà kan tí a dáàbò bò gẹ́gẹ́ bí ara àyẹ̀wò tó jinlẹ̀, ó lè béèrè fún kọ́kọ́rọ́ wíwo dípò owó náà.

## Ohun tí kọ́kọ́rọ́ wíwo ń fi hàn àti ohun tí kò fi hàn

Irú kọ́kọ́rọ́ ju ọ̀kan lọ, ìyàtọ̀ wọn sì ló ń pinnu iye ohun tí o ń ṣí payá.

| Kọ́kọ́rọ́ | Àfikún ìbẹ̀rẹ̀ | Ohun tí ó fúnni láàyè láti ṣe |
|---|---|---|
| Kọ́kọ́rọ́ wíwo kíkún àdírẹ́sì ìṣọ̀kan (UFVK) | `uview…` | Ó ń fi àwọn ìṣípò owó tó ń wọlé **àti** tó ń jáde hàn fún gbogbo Púùlù inú àkáǹtì náà |
| Kọ́kọ́rọ́ wíwo tó ń wọlé ti àdírẹ́sì ìṣọ̀kan (UIVK) | `uivk…` | Ó ń fi àwọn ìṣípò owó tó ń wọlé nìkan hàn, fún gbogbo Púùlù inú àkáǹtì náà |
| Kọ́kọ́rọ́ wíwo kíkún tó gbooro ti Sapling | `zxviews…` | Ó ń fi ìgbòkègbodò Sapling tó ń wọlé àti tó ń jáde hàn fún àwọn àdírẹ́sì kọ́kọ́rọ́ náà |

Kò sí èyíkéyìí nínú àwọn wọ̀nyí tó lè ná owó. Gbogbo wọn jẹ́ pípẹ́ títí ní ọ̀nà tó ṣe pàtàkì: o kò lè gba kọ́kọ́rọ́ kan padà lẹ́yìn tí o bá ti fi fún ẹlòmíràn, ṣùgbọ́n o lè mú kí ó di aláìlò nípa gbígbé owó lọ sí àkáǹtì tí ẹlòmíràn kò ní àwọn kọ́kọ́rọ́ rẹ̀.

Ọ̀kan lára àwọn ewu ṣíṣípayá tí ó yẹ kí o mọ̀ kí o tó pín ohunkóhun wà.

**Ohun tó ń wọlé kò túmọ̀ sí pé àṣẹ rẹ̀ kéré.** Kọ́kọ́rọ́ wíwo tó ń wọlé ti àdírẹ́sì ìṣọ̀kan kan ní àṣẹ lórí gbogbo àkáǹtì náà, kì í ṣe àdírẹ́sì kan ṣoṣo tí a béèrè lọ́wọ́ rẹ nípa rẹ̀. Kíkó UIVK jáde fún àdírẹ́sì Sapling kan ṣoṣo ṣì ń fúnni ní àṣẹ láti rí ohun tó ń wọlé kọjá gbogbo Púùlù inú àkáǹtì náà, nítorí náà ó ń ṣí ohun tó ju àdírẹ́sì tí ó dárúkọ lọ payá. [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) sọ èyí ní kedere.

## Àwọn kọ́kọ́rọ́ wíwo lẹ́yìn Ironwood

NU6.3 ló mú Púùlù tí a dáàbò bò Ironwood wá, ó sì sọ Púùlù Orchard di èyí tí a lè ná owó nìkan, nítorí náà owó máa ń kúrò ní ọ̀kan lọ sí èkejì bí àkókò ti ń lọ. Wo [Ironwood](/zcash-tech/ironwood) àti [turnstile](/zcash-tech/the-turnstile) fún àlàyé nípa àtúnṣe náà fúnra rẹ̀.

**Kọ́kọ́rọ́ wíwo tí a fúnni kí Ironwood tó ṣẹlẹ̀ ṣì ń ṣiṣẹ́ lẹ́yìn ìṣípadà náà.** ZIP 326 sọ pé olùgbà, àti kọ́kọ́rọ́ wíwo tó ń wọlé tó bá a mu, ní àṣẹ lórí *ìlànà* Orchard dípò lórí Púùlù kan: kọ́kọ́rọ́ wíwo tó ń wọlé kan náà lè ṣe ìṣàyẹ̀wò ìpinnu ìkọ̀wé ìkọ̀kọ̀ trial-decrypt fún àwọn ciphertext Ẹyọ-owó Púùlù Orchard àti Púùlù Ironwood. Zallet ṣe é lọ́nà yẹn, ó ṣàpèjúwe àwọn Ẹyọ-owó Ironwood gẹ́gẹ́ bí ohun tó ní ìrísí Orchard, tí a sì ń ṣe ìṣàyẹ̀wò ìpinnu ìkọ̀wé ìkọ̀kọ̀ wọn pẹ̀lú àwọn kọ́kọ́rọ́ wíwo Orchard ti àkáǹtì náà lábẹ́ àgbègbè ìfìpamọ́ Ẹyọ-owó Ironwood.

Àbájáde mẹ́ta wà fún ẹnikẹ́ni tó ní kọ́kọ́rọ́ tàbí tó ń fúnni ní kọ́kọ́rọ́:

1. **Ìwọ̀ntúnwọ̀nsì máa ń ṣí kiri láàárín àwọn Púùlù, ẹni tó ń wò ó sì ń rí bí ó ti ń ṣẹlẹ̀.** [ZIP 318](https://zips.z.cash/zip-0318) sọ pé ìṣípadà náà máa ń wáyé gẹ́gẹ́ bí ọ̀pọ̀lọpọ̀ ìṣípò owó kéékèèké tó jọra ní ìmọ̀ọ́mọ̀, láti Púùlù Orchard sí Púùlù Ironwood, tí a ń gbé jáde ní ìtòlẹ́sẹẹsẹ àìròtẹ́lẹ̀. Ìṣípò owó kọ̀ọ̀kan máa ń ná Ẹyọ-owó Orchard kan, ó sì máa ń mú àbájáde Ironwood kan jáde tó ní iye ìpín tó ti wọ́pọ̀. Olùṣàyẹ̀wò tó ń lo kọ́kọ́rọ́ wíwo rí bí ohun ìní ṣe ń ṣí láti Púùlù kan sí òmíràn ní ìgbésẹ̀ díẹ̀díẹ̀ bí àkókò ti ń lọ, kì í ṣe ní ìgbésẹ̀ kan ṣoṣo. Àpò Owó lè tún ìlọsíwájú ìṣípadà tirẹ̀ kọ́ láti inú dátà chain pẹ̀lú àwọn kọ́kọ́rọ́ wíwo rẹ̀.
2. **Ìgbésẹ̀ ìṣípadà kọ̀ọ̀kan ń ṣí iye tí ó ń gbé payá.** Èyí jẹ́ ohun tó wà nínú dídì kọjá turnstile, ó sì ń jẹ́ kí a lè ṣàyẹ̀wò ìṣípadà náà. Pípín ìwọ̀ntúnwọ̀nsì sí àwọn iye ìpín tó wọ́pọ̀ túmọ̀ sí pé kò sí ìṣípò owó kan ṣoṣo tó ń ṣí gbogbo ìwọ̀ntúnwọ̀nsì Púùlù Orchard payá.
3. **Àwọn àkáǹtì tí a dá lẹ́yìn Ironwood lè gba àwọn kọ́kọ́rọ́ wọn jáde lọ́nà tó yàtọ̀.** [ZIP 2005](https://zips.z.cash/zip-2005) (Ironwood Quantum Recoverability) fi àsíá `use_qsk` kan kún un tó ń yí bí a ṣe ń gba àwọn kọ́kọ́rọ́ tó ń wọlé, tó ń jáde àti diversifier jáde, nítorí náà àwọn kọ́kọ́rọ́ `use_qsk = true` yàtọ̀ ní ti gidi. Àsíá náà kì í pinnu bóyá Ẹyọ-owó kan lè gba padà nípa quantum: gbogbo Ẹyọ-owó Púùlù Ironwood lè ṣe bẹ́ẹ̀, àwọn Ẹyọ-owó Púùlù Orchard kò sì lè ṣe bẹ́ẹ̀. Àpò Owó tó ń mú dátà padà láti inú irúgbìn kan kò mọ iye náà, ó sì ní láti gbìyànjú àwọn méjèèjì. ZIP 326 béèrè pé kí àsíá náà jẹ́ ọ̀kan ṣoṣo káàkiri àkáǹtì kan, ó sì fòfin de ṣíṣe àwọn kọ́kọ́rọ́ `use_qsk = true` kí NU6.3 tó ṣiṣẹ́ lórí Mainnet. Nítorí náà, kọ́kọ́rọ́ tí a kó jáde láti àkáǹtì tó ti wà ṣáájú Ironwood jẹ́ kọ́kọ́rọ́ `use_qsk = false`, ó sì ṣì tọ́ fún àkáǹtì náà. Má ṣe rò pé kọ́kọ́rọ́ tí a kó jáde láti àkáǹtì kan ṣàpèjúwe àkáǹtì mìíràn.

## Àwọn kọ́kọ́rọ́ wíwo àti hardware wallet

Ìfọwọ́sí òtútù dá lórí ìyàrára kan náà. Hardware wallet máa ń kó kọ́kọ́rọ́ wíwo jáde (UFVK, tàbí FVK Orchard lórí Ledger) sí app ẹlẹgbẹ́ kan, èyí tó máa ń lò ó láti ṣọ́ àkáǹtì náà àti láti pèsè àwọn ìṣípò owó. Spending key máa ń wà lórí ẹ̀rọ náà. App ẹlẹgbẹ́ náà lè rí gbogbo ìgbòkègbodò rẹ tí a dáàbò bò, nítorí náà máa ṣe sí i bí ẹni tó ní kọ́kọ́rọ́ mìíràn. Wo [Ìfọwọ́sí Òtútù Tí a Dáàbò Bò](/zcash-tech/shielded-cold-signing).

## Kíkó kọ́kọ́rọ́ wíwo jáde

### Zallet

[Zallet](https://github.com/zcash/zallet) ni Àpò Owó Nódù Kíkún tó rọ́pò Àpò Owó inú zcashd. Kíkó kọ́kọ́rọ́ wíwo jáde àti gbígbé wọlé dé ní **v0.1.0-beta.2 (28 July 2026)**, nítorí náà kọ́kọ́ ṣàyẹ̀wò ẹ̀dà rẹ; àwọn àkójọpọ̀ tó ti ṣáájú kò ní àwọn ọ̀nà wọ̀nyí. Gbogbo àríyànjiyàn lẹ́yìn orúkọ ọ̀nà náà gbọ́dọ̀ jẹ́ JSON tó bófin mu, èyí tó túmọ̀ sí pé àwọn iye ọ̀rọ̀ gbọ́dọ̀ pa àmì ìṣọ́po méjì tiwọn mọ́. [Zallet Quick Reference Guide](/using-zcash/zallet-quick-reference-guide) ṣàlàyé ọ̀nà àṣẹ gbogbogbò.

Ṣe àkójọ ohun tí Àpò Owó náà ní:

```bash
zallet rpc listaddresses
```

Kó kọ́kọ́rọ́ wíwo kíkún àdírẹ́sì ìṣọ̀kan ti àkáǹtì náà jáde nípa fífi àdírẹ́sì ìṣọ̀kan kan ránṣẹ́:

```bash
zallet rpc z_exportviewingkey '"<unified address>"'
```

Dípò bẹ́ẹ̀, kó kọ́kọ́rọ́ wíwo tó ń wọlé ti àkáǹtì náà jáde, nípa lílo àríyànjiyàn àṣàyàn `ivk`:

```bash
zallet rpc z_exportviewingkey '"<unified address>"' true
```

Fífi àdírẹ́sì Sapling ránṣẹ́ máa ń dá kọ́kọ́rọ́ wíwo kíkún tó gbooro Sapling (`zxviews…`) ti àkáǹtì náà padà, ó sì bá ìhùwàsí àtijọ́ ti zcashd mu. Ààlà méjì tí a ṣàkọsílẹ̀: a kọ àwọn àdírẹ́sì Sprout sílẹ̀, a kò sì lè kó kọ́kọ́rọ́ wíwo kíkún tó gbooro Sapling jáde láti àkáǹtì tí a kó wọlé fún wíwo nìkan, nítorí Àpò Owó kò lè tún un kọ́. Ọ̀nà `ivk` ń ṣiṣẹ́ fún àwọn àkáǹtì wíwo-nìkan tí a kó wọlé.

### Àwọn Àpò Owó tó ń kó àwọn kọ́kọ́rọ́ wíwo jáde láti inú ojú-ọ̀nà tiwọn

Ojú-ewé [Àwọn Àpò Owó](/using-zcash/wallets) ń tọ́pasẹ̀ àtìlẹ́yìn kọ́kọ́rọ́ wíwo àti ìmúrasílẹ̀ Ironwood fún Àpò Owó kọ̀ọ̀kan. Nígbà tí a kọ èyí, àwọn Àpò Owó tí ó ní àtìlẹ́yìn kọ́kọ́rọ́ wíwo àti **Ironwood: Ó ti múra** pẹ̀lú ZODL, Zingo!, Zkool, Cake, Zallet, zecd àti Nozy. Ṣàyẹ̀wò ojú-ewé yẹn dípò èyí kí o tó gbẹ́kẹ̀ lé Àpò Owó kan ṣoṣo, nítorí ipò ìmúrasílẹ̀ máa ń yí padà.

## Gbé kọ́kọ́rọ́ wíwo wọlé gẹ́gẹ́ bí àkáǹtì tí a ń wò nìkan

### Zkool

[Zkool](https://github.com/hhanh00/zkool2) ni àṣàyàn tó rọrùn jù láti ṣe àtúnṣe níbí, nítorí ó gba àwọn kọ́kọ́rọ́ ìṣọ̀kan àti ti àtijọ́. README rẹ̀ ṣàlàyé àwọn àkáǹtì wíwo-nìkan tí a dá láti inú **kọ́kọ́rọ́ wíwo ìṣọ̀kan** tàbí **kọ́kọ́rọ́ wíwo tó gbooro Sapling**, pẹ̀lú àwọn kọ́kọ́rọ́ àtijọ́ tó gbooro fún àkáǹtì tí a dáàbò bò, tí a kó jáde láti zcashd. Ṣàfikún àkáǹtì tuntun, yan ọ̀nà wíwo-nìkan, kí o sì lẹ̀ mọ́ kọ́kọ́rọ́ `uview…` tàbí `zxviews…`; lẹ́yìn náà àkáǹtì náà yóò bá dátà mu, yóò sì ròyìn ìwọ̀ntúnwọ̀nsì àti ìtàn láìní àṣẹ láti ná owó.

Àtìlẹ́yìn ìlànà Ironwood àti ìṣípadà láti Orchard sí Ironwood dé nínú Zkool 6.24.0 (20 July 2026), 6.26.1 (2 August 2026) sì tún àwárí ìṣípò owó Ironwood nínú mempool ṣe. Níwọ̀n bí NU7 ti ṣiṣẹ́ lórí Mainnet (Búlọ́ọ̀kù 3,543,405), lo [6.35.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.35.0) (25 October 2026) tàbí tuntun jù: èyí ni ìtújáde Zkool àkọ́kọ́ tí a kọ́ pẹ̀lú gíga ìmúṣiṣẹ́ Mainnet NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)).

6.35.0 tún gba **àwọn kọ́kọ́rọ́ wíwo tó ń wọlé ti àdírẹ́sì ìṣọ̀kan**. Lẹ̀ kọ́kọ́rọ́ `uivk…` sí ibi tí a ti lè fi kọ́kọ́rọ́ èyíkéyìí sí, Zkool yóò sì dá àkáǹtì tó ń wọlé nìkan sílẹ̀: yóò fi ohun tí àkáǹtì àtilẹ̀wá gbà hàn, títí kan Ọ̀rọ̀ Ìfiránṣẹ́, kò sì ní fi ohun tí ó ránṣẹ́ hàn ([zkool2#1348](https://github.com/hhanh00/zkool2/pull/1348)). Kọ́kọ́rọ́ tó ń wọlé kò lè rí ohun tí a ná, nítorí náà ìwọ̀ntúnwọ̀nsì àkáǹtì náà ni àpapọ̀ ohun tí a ti gbà, kì í ṣe ohun tó ṣẹ́kù, àkáǹtì náà kò sì lè ná owó. Zkool tún lè kó UIVK àkáǹtì kan jáde ([zkool2#1347](https://github.com/hhanh00/zkool2/pull/1347)).

### Zallet

```bash
zallet rpc z_importviewingkey '"<zxviews… key>"' '"whenkeyisnew"' 0
```

Àríyànjiyàn kejì ni ìlànà àtúnsàwárí: `"whenkeyisnew"` (èyí tí a ti ṣètò tẹ́lẹ̀), `"yes"` tàbí `"no"`. Ẹ̀kẹta ni gíga Búlọ́ọ̀kù láti ibi tí a ó ti tún ṣe àtúnsàwárí. Zallet máa ń kó kọ́kọ́rọ́ náà wọlé gẹ́gẹ́ bí àkáǹtì wíwo-nìkan, ó sì máa ń tọ́pasẹ̀ àwọn ìṣípò owó tó ń wọlé àti tó ń jáde fún àwọn àdírẹ́sì rẹ̀ láìní àṣẹ láti ná owó.

**Zallet máa ń kó àwọn kọ́kọ́rọ́ wíwo kíkún tó gbooro Sapling wọlé nìkan.** Kò ní kó kọ́kọ́rọ́ wíwo kíkún àdírẹ́sì ìṣọ̀kan `uview…` wọlé, bó tilẹ̀ jẹ́ pé ó lè kó ọ̀kan jáde. Láti fún ẹlòmíràn ní àṣẹ kíkà sí gbogbo àkáǹtì ìṣọ̀kan, kó UFVK náà jáde láti Zallet, kí o sì kó o wọlé sí Àpò Owó tó gba àwọn kọ́kọ́rọ́ ìṣọ̀kan, bíi Zkool.

Láti sọ kọ́kọ́rọ́ tí a kó wọlé di fáìlì ìtàn ìṣípò owó pípé, pẹ̀lú txid, Owó Nẹ́tíwọ́ọ̀kì àti Ọ̀rọ̀ Ìfiránṣẹ́, wo [Kíkó Ìtàn Ìṣípò Owó Jáde Láti Àpò Owó Viewing Key](/guides/viewing-key-transaction-export).

## Ohun tó yí padà àti ohun tí o kò yẹ kí o máa wá mọ́

Tí o bá tẹ̀lé ẹ̀dà àtijọ́ ti ojú-ewé yìí, tàbí ìtumọ̀ rẹ̀, ọ̀nà mẹ́ta kò ṣiṣẹ́ mọ́.

- **`zcash-cli z_exportviewingkey` àti `z_importviewingkey`.** zcashd dé ìparí àtìlẹ́yìn rẹ̀, ó sì dá iṣẹ́ dúró ní 18 July 2026. Àwọn ọ̀nà Zallet tó ní orúkọ kan náà ni ó rọ́pò rẹ̀; wo [ìtọ́sọ́nà ìṣípadà](/guides/migration-guide-zcashd-to-zebrad-zallet).
- **Ìtọ́sọ́nà ìgbésẹ̀-ní-ìgbésẹ̀ Ywallet.** Ywallet kò gba àtúnṣe mọ́, Zkool sì rọ́pò rẹ̀, ó sì gba àwọn irú kọ́kọ́rọ́ kan náà. Ojú-ewé Àwọn Àpò Owó fi Ywallet hàn gẹ́gẹ́ bí **Ironwood: Kò tíì múra**, nítorí náà darí àwọn ènìyàn sí Zkool dípò rẹ̀.
- **zcashblockexplorer.com/vk.** Iṣẹ́ náà ń dá HTTP 503 padà pẹ̀lú ìwé-ẹ̀rí tí kò bófin mu, a sì ti yọ ọ́ kúrò dípò kí a rọ́pò rẹ̀. Títẹ kọ́kọ́rọ́ wíwo sínú ojú-òpó wẹ́ẹ̀bù fún ẹni tó ń ṣiṣẹ́ ojú-òpó yẹn ní gbogbo ìtàn ìṣípò owó rẹ, èyí sì ni aṣàyàn tó léwu jù nínú àwọn mẹ́tẹ̀ẹ̀ta lójú-ewé àtijọ́. Kó kọ́kọ́rọ́ náà wọlé sí Àpò Owó tí ìwọ fúnra rẹ ń ṣiṣẹ́ dípò bẹ́ẹ̀.

## Àwòrán / Àfiwé

### Fèrèsé olùṣàyẹ̀wò

Ronú nípa àkáǹtì tí a dáàbò bò bí yàrá ìpamọ́ ohun ìní ní báńkì kan:

- **Spending key** ni kọ́kọ́rọ́ yàrá náà. Ẹnikẹ́ni tó bá ní í lè ṣí àpótí, kó sì mú ohun inú rẹ̀ jáde.
- **Kọ́kọ́rọ́ wíwo** ni fèrèsé olùṣàyẹ̀wò tó wà sínú yàrá náà. Olùṣàyẹ̀wò lè wo gbogbo àpótí tó ń wọlé àti tó ń jáde, ka àmì wọn, kí ó sì pa ìwé àkọsílẹ̀ mọ́—ṣùgbọ́n fèrèsé náà kò ní ọwọ́ ìṣí. Ẹni tó ń wo inú rẹ̀ kò lè gbé ohunkóhun nínú yàrá náà.

### Ohun tí fèrèsé náà kò lè fi hàn

Fèrèsé náà dojú kọ yàrá náà, kì í ṣe ayé tó wà lóde rẹ̀. Ó ń fi ìgbòkègbodò àkáǹtì tí a dáàbò bò tí a ń wò hàn; kò sọ ẹni tó ń wò ó di olùṣàkíyèsí gbogbo blockchain, kò sì jẹ́ kí olùṣàkíyèsí so ìgbòkègbodò àkáǹtì náà pọ̀ mọ́ ìtàn gbangba tí a kò dáàbò bò ti ẹlòmíràn. Bákan náà, nítorí pé a fi fèrèsé náà sí ìpele àkáǹtì, fífún ẹnì kan ní ihò wíwo fún àpótí ìdókòwò kan ṣoṣo (àdírẹ́sì kan) ṣì fún un ní àṣẹ láti rí gbogbo ohun tó ń wọlé sínú yàrá náà—ìdí pàtó nìyẹn tí òfin pé kí a lo kọ́kọ́rọ́ tó ní àṣẹ tó kéré jù wà.

## Ìwádìí Jinlẹ̀

### Ìṣàyẹ̀wò ìpinnu ìkọ̀wé ìkọ̀kọ̀: bí wíwo ṣe ń ṣiṣẹ́ gan-an

Gbogbo ìṣípò owó tí a dáàbò bò máa ń fi ọ̀rọ̀ inú Ẹyọ-owó rẹ̀ pamọ́ fún olùgbà tí a pinnu. Àpò Owó tó ní kọ́kọ́rọ́ wíwo máa ń ṣe **ìṣàyẹ̀wò ìpinnu ìkọ̀wé ìkọ̀kọ̀**: fún ìṣípò owó kọ̀ọ̀kan tó bá rí lórí chain, ó máa ń gbìyànjú láti ṣí ciphertext Ẹyọ-owó pẹ̀lú kọ́kọ́rọ́ náà. Àwọn tó bá ṣí payá iye Ẹyọ-owó náà, diversifier olùgbà àti Ọ̀rọ̀ Ìfiránṣẹ́. Ìgbìyànjú tí kò ṣàṣeyọrí ń ná owó tó fẹ́rẹ̀ẹ́ dọ́gba pẹ̀lú èyí tó ṣàṣeyọrí, nítorí pé ìgbésẹ̀ tó ń ná jù, ìbámu kọ́kọ́rọ́, máa ń ṣẹlẹ̀ kí Àpò Owó tó lè mọ̀ bóyá Ẹyọ-owó náà jẹ́ tirẹ̀. Nítorí náà, iye owó ṣíṣàyẹ̀wò máa ń pọ̀ sí i pẹ̀lú gbogbo kọ́kọ́rọ́ tí Àpò Owó ń ṣọ́ (wo [Ṣíṣàwárí Àwọn Ìsanwó Tí A Dáàbò Bò](Detecting_Shielded_Payments.md)). Ìdí nìyẹn tí kọ́kọ́rọ́ wíwo kan náà tó ń wọlé fi ń bá a lọ láti ṣiṣẹ́ káàkiri àwọn Púùlù Orchard àti Ironwood—[ZIP 326](https://zips.z.cash/zip-0326) fún olùgbà ní àṣẹ lórí *ìlànà* Orchard, nítorí náà àwọn ciphertext Ẹyọ-owó Ironwood ní ìrísí Orchard, a sì ń ṣe ìṣàyẹ̀wò ìpinnu ìkọ̀wé ìkọ̀kọ̀ wọn pẹ̀lú àwọn kọ́kọ́rọ́ wíwo Orchard ti àkáǹtì náà lábẹ́ àgbègbè ìfìpamọ́ Ẹyọ-owó Ironwood.

### Kíkún àti tó ń wọlé: ohun tí ọ̀nà yíyọ̀ jáde ń pinnu

Kọ́kọ́rọ́ wíwo **kíkún** lè yọ agbára wíwo ohun tó ń jáde jáde, èyí tó ń jẹ́ kí olùṣàyẹ̀wò tún apá *olùránṣẹ́* ti ìfiránṣẹ́ kan kọ́ lẹ́yìn tí a bá ti ṣí ìṣípò owó náà. Kọ́kọ́rọ́ wíwo **tó ń wọlé** mọ̀ọ́mọ̀ dúró kí ó tó dé ibẹ̀: ó ń ṣàwárí àwọn Ẹyọ-owó tó ń wọlé, ó sì ń ṣí wọn, ṣùgbọ́n kò lè tún ìsopọ̀ ohun tó jáde kọ́. Ọ̀nà yíyọ̀ jáde láàárín àwọn agbára wọ̀nyí jẹ́ ọ̀nà kan ṣoṣo—kọ́kọ́rọ́ tó ń wọlé ni a máa ń yọ *láti inú* kọ́kọ́rọ́ kíkún, kì í ṣe ní ọ̀nà òdìkejì—èyí ló ń jẹ́ kí “ohun tó ń wọlé nìkan” jẹ́ ìdínkù agbára gidi, kì í ṣe ìlérí lásán. Àsíá `use_qsk` láti inú [ZIP 2005](https://zips.z.cash/zip-2005) ń yí ọ̀nà yíyọ̀ jáde náà fúnra rẹ̀ padà, nítorí náà àwọn kọ́kọ́rọ́ `use_qsk = true` jẹ́ ìdílé kọ́kọ́rọ́ ọ̀tọ̀, kì í ṣe àtúnṣe díẹ̀ sí èyí àtijọ́.

## Àbájáde Lóòótọ́

- **Fún àwọn ilé paṣípààrọ̀ àti àwọn ilé iṣẹ́ ìsanwó:** Gbé kọ́kọ́rọ́ wíwo tó ń wọlé ti àkáǹtì náà (tàbí UFVK fún àbójútó kíkún) sórí nódù ìṣàwárí, kí o sì bá ìdókòwò àwọn oníbàárà mu láìfọwọ́sí, gẹ́gẹ́ bí ìwọ yóò ṣe pẹ̀lú àdírẹ́sì gbangba—ṣùgbọ́n spending key oníbàárà kò kúrò ní ibi ìpamọ́ òtútù rárá.
- **Fún àwọn olùṣàyẹ̀wò àti proof-of-reserves:** Kọ́kọ́rọ́ wíwo kíkún sọ “ẹ gbà wá gbọ́” di “ẹ ṣàyẹ̀wò èyí”: ìwọ̀ntúnwọ̀nsì àti ìtàn ìṣípò owó pípé fún àwọn àkáǹtì tí a ń wò, láìsí agbára láti fọwọ́ kan wọn. Darapọ̀ mọ́ [Ìfihàn Ìsanwó](/zcash-tech/payment-disclosures) fún proof lẹ́ẹ̀kan ṣoṣo nípa ìsanwó kan.
- **Fún àyẹ̀wò tó péye:** Fún alábàáṣiṣẹ́ kọ́kọ́rọ́ àkáǹtì tó ṣe pàtàkì sí iṣẹ́ náà, kì í ṣe gbogbo Àpò Owó rẹ. Tí àjọṣe náà bá dópin, tún àkáǹtì náà ṣe.
- **Fún yíyan irinṣẹ́:** Zallet máa ń kó UFVK jáde, ó sì máa ń kó àwọn kọ́kọ́rọ́ wíwo kíkún tó gbooro Sapling wọlé; Zkool gba àwọn kọ́kọ́rọ́ ìṣọ̀kan àti ti àtijọ́ gẹ́gẹ́ bí àkáǹtì wíwo-nìkan. Ṣàyẹ̀wò ojú-ewé [Àwọn Àpò Owó](/using-zcash/wallets) fún tábìlì ìmúrasílẹ̀ Ironwood tó wà lọ́wọ́lọ́wọ́ kí o tó yan Àpò Owó kan gẹ́gẹ́ bí ìlànà.
- **Ìye ṣíṣípayá máa ń wà títí láé:** Olùní kọ́kọ́rọ́ tuntun kọ̀ọ̀kan fi ìlà àṣẹ Àṣírí tuntun kan sílẹ̀ títí láé, o kò sì lè pa á. Pín kọ́kọ́rọ́ kọ̀ọ̀kan fún àjọṣe kọ̀ọ̀kan, fi àṣẹ rẹ̀ mọ́ àkáǹtì kan, kí o sì kọ ẹni tó ní kọ́kọ́rọ́ wo sílẹ̀.

## Àṣìṣe Tó Wọ́pọ̀

| Ìgbàgbọ́ tó wọ́pọ̀ | Ohun tó jẹ́ òtítọ́ |
| --- | --- |
| “Kọ́kọ́rọ́ wíwo lè ná owó náà bí ó bá jáde síta.” | Kò lè ṣe bẹ́ẹ̀. Àwọn kọ́kọ́rọ́ wíwo kò fúnni ní àṣẹ láti ná owó; ohun tó burú jù lọ tí fífọ́ kọ́kọ́rọ́ náà ń ṣe ni ṣíṣí ìtàn payá. |
| “Mo lè fagilé kọ́kọ́rọ́ wíwo lẹ́yìn náà.” | O kò lè ṣe bẹ́ẹ̀. Kọ́kọ́rọ́ tí o bá ti fi fún ẹlòmíràn ń ṣiṣẹ́ títí owó náà yóò fi lọ sí àkáǹtì tí ẹlòmíràn kò ní àwọn kọ́kọ́rọ́ rẹ̀. |
| “Kíkó UIVK jáde fún àdírẹ́sì kan ṣoṣo yóò fi àdírẹ́sì yẹn nìkan hàn.” | Àṣẹ àwọn kọ́kọ́rọ́ wíwo kan gbogbo àkáǹtì. UIVK ń fi ìgbòkègbodò tó ń wọlé hàn fún gbogbo Púùlù inú àkáǹtì náà. |
| “`zcash-cli z_exportviewingkey` ṣì ń ṣiṣẹ́.” | Rárá. zcashd dé ìparí àtìlẹ́yìn rẹ̀, ó sì dá iṣẹ́ dúró ní 18 July 2026; lo Zallet `z_exportviewingkey` / `z_importviewingkey` dípò rẹ̀. |
| “Ó dáàbò bò mí láti lẹ kọ́kọ́rọ́ wíwo sínú irinṣẹ́ wẹ́ẹ̀bù nítorí pé ó jẹ́ kíkà-nìkan.” | Kíkà-nìkan ṣì túmọ̀ sí pé o ti fi gbogbo ìtàn ìṣípò owó àkáǹtì náà fún ẹni tó ń ṣiṣẹ́ ojú-òpó náà. Kó kọ́kọ́rọ́ náà wọlé sí Àpò Owó tí ìwọ fúnra rẹ ń ṣiṣẹ́. |
| “Zallet lè kó gbogbo kọ́kọ́rọ́ wíwo tí Zallet lè kó jáde wọlé.” | Rárá. Zallet máa ń kó àwọn kọ́kọ́rọ́ wíwo kíkún tó gbooro Sapling wọlé nìkan; àwọn kọ́kọ́rọ́ `uview…` ìṣọ̀kan gbọ́dọ̀ lọ sínú Àpò Owó tó gba àwọn kọ́kọ́rọ́ ìṣọ̀kan, bíi Zkool. |

## Àwọn Ojú-ewé Tó Jọmọ́

- [Ìfihàn Ìsanwó](/zcash-tech/payment-disclosures) — fífi àwọn kúlẹ̀kúlẹ̀ tí a yàn nínú ìsanwó kan ṣoṣo hàn láìfúnni ní àṣẹ ìwọlé sí àkáǹtì nígbà gbogbo
- [Àwọn Àdírẹ́sì Ìṣọ̀kan](/zcash-tech/unified-addresses) — ìpele àdírẹ́sì tó gbé àwọn olùgbà kọ́kọ́rọ́ wíwo
- [Ironwood](/zcash-tech/ironwood) — Púùlù tí a dáàbò bò NU6.3 tí Orchard ń ṣí lọ sínú rẹ̀
- [turnstile](/zcash-tech/the-turnstile) — ọ̀nà ìṣípadà láti Orchard sí Ironwood tí àwọn olùwò lè ṣọ́
- [Ìfọwọ́sí Òtútù Tí a Dáàbò Bò](/zcash-tech/shielded-cold-signing) — bí àwọn hardware wallet ṣe ń pín kọ́kọ́rọ́ wíwo tí wọ́n sì ń pa spending key mọ́
- [Àwọn Àpò Owó](/using-zcash/wallets) — àkójọ pípé ti àwọn Àpò Owó, àtìlẹ́yìn kọ́kọ́rọ́ wíwo àti ìmúrasílẹ̀ Ironwood
- [Kíkó Ìtàn Ìṣípò Owó Jáde Láti Àpò Owó Viewing Key](/guides/viewing-key-transaction-export) — yíyí kọ́kọ́rọ́ tí a kó wọlé padà sí fáìlì ìtàn txid/Owó Nẹ́tíwọ́ọ̀kì/Ọ̀rọ̀ Ìfiránṣẹ́ pípé

## Àwọn Ohun Èlò

Lo àwọn kọ́kọ́rọ́ wíwo nígbà tí ó bá yẹ, kí o sì fẹ́ràn kọ́kọ́rọ́ tó ní àṣẹ tó kéré jù tó lè dáhùn ìbéèrè náà.

- [Ìfihàn ìsanwó](/zcash-tech/payment-disclosures) - fífi àwọn kúlẹ̀kúlẹ̀ tí a yàn nínú ìsanwó kan ṣoṣo hàn láìfúnni ní àṣẹ ìwọlé sí àkáǹtì nígbà gbogbo
- [ZIP 326: Àbájáde NU6.3 fún Àwọn Àpò Owó](https://zips.z.cash/zip-0326) — bí àwọn kọ́kọ́rọ́ wíwo ṣe ń ṣiṣẹ́ káàkiri Púùlù Orchard àti Ironwood
- [ZIP 318: Ìṣípadà Láti Orchard Sí Ironwood](https://zips.z.cash/zip-0318) — bí Àpò Owó ṣe ń ṣí àwọn owó Orchard tirẹ̀, àti ohun tí kọ́kọ́rọ́ wíwo lè dá mọ̀
- [ZIP 310](https://zips.z.cash/zip-0310) — àlàyé ìlànà kọ́kọ́rọ́ wíwo
- [Zallet changelog](https://github.com/zcash/zallet/blob/main/CHANGELOG.md) — ìtújáde wo ló fi ọ̀nà RPC wo kún un
- [Zkool README](https://github.com/hhanh00/zkool2/blob/main/README.md) — àwọn irú àkáǹtì àti kọ́kọ́rọ́ tí a ń gbà
- [ECC, Àlàyé Nípa Àwọn Kọ́kọ́rọ́ Wíwo](https://electriccoin.co/blog/explaining-viewing-keys/)
- [ECC, Ìṣàfihàn Àṣàyàn àti Àwọn Kọ́kọ́rọ́ Wíwo](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ECC, Àfihàn Fídíò Zcash Viewing Key](https://www.youtube.com/watch?v=NXjK_Ms7D5U&t=199s)
