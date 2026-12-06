<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Viewing_Keys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Viewing Keys

Àwọn Àdírẹ́sì Tí a dáàbò bò ń jẹ́ kí o ṣe Ìṣípò Owó nígbà tí o ń ṣàfihàn díẹ̀ jù lọ lórí Zcash blockchain. Nítorí náà, kí ni ó ṣẹlẹ̀ nígbà tí o *ní láti* fi ohun tí o ní, tàbí ohun tí o rán, hàn sí ẹnì kan pàtó? Viewing key ń fúnni ní ààyè kíkà láì fúnni ní agbára láti ná owó. Viewing keys ti wà tẹ́lẹ̀ fún Sprout; Sapling fi àwọn agbára kún un bí ìṣàwárí ìgbà tí a ti ná Ẹyọ-owó tí a gbà. [ZIP 310](https://zips.z.cash/zip-0310) jẹ́ àkọsílẹ̀ ìmọ̀ tí ń ṣàlàyé àwọn ohun-ìní ààbò ti Sapling viewing keys, kì í ṣe ìgbéga tí ó mú viewing keys wá.

Viewing key ni irinṣẹ́ fún Ìṣàfihàn Àṣàyàn: ìwọ ló yan ẹni tí yóò rí ohun tí ó fẹ́ rí, o kò sì fi agbára ìnawo lé ẹnikẹ́ni lọ́wọ́ láti ṣe bẹ́ẹ̀.

## Ní Kúkúrú

Viewing key ń fúnni ní ààyè **kíkà-nìkan** sí ìṣiṣẹ́ Àdírẹ́sì Tí a dáàbò bò Zcash tàbí àkáǹtì: ẹni tí ó bá ní í lè rí àwọn Ìṣípò Owó tó wọlé (àti, fún full viewing keys, àwọn tó jáde), ṣùgbọ́n kò lè ná owó rí.

- **Kí ni ó jẹ́:** Irinṣẹ́ Ìṣàfihàn Àṣàyàn ti àwọn Púùlù Tí a dáàbò bò, pẹ̀lú àwọn agbára tí ó yàtọ̀ nípasẹ̀ Púùlù àti irúfẹ́ kọ́kọ́rọ́. [ZIP 310](https://zips.z.cash/zip-0310) ṣàkọsílẹ̀ ohun tí Sapling full viewing key ń ṣàfihàn àti ìwífún wo ni a ṣe ìdánilójú rẹ̀, tí kò tíì jẹ́rìí, tí kò ní ìtumọ̀, tàbí tí a kò ṣàfihàn.
- **Ohun tí ó ń fúnni:** Ìṣàwárí àwọn ìfipamọ́ owó (`uivk…` incoming keys) tàbí ìwòye gbogbo ohun tó wọlé/tó jáde fún àkáǹtì kan (`uview…` unified full viewing keys), àti àwọn Sapling `zxviews…` keys àtijọ́.
- **Ohun tí kò ń fúnni:** Agbára ìnawo. Kò sí ohun tí ẹni tó ní viewing key lè ṣe láti gbé owó kúrò.
- **Ibi tí ó ti ń ṣiṣẹ́ lónìí:** Fífi ránṣẹ́/gbígbà wọlé ní [Zallet](https://github.com/zcash/zallet) (v0.1.0-beta.2+, `z_exportviewingkey` / `z_importviewingkey`) àti àwọn àkáǹtì watch-only nínú Àpò Owó bíi Zkool; wo ojúewé [Àwọn Àpò Owó](/using-zcash/wallets) fún matrix ìtìlẹ́yìn tó wà lọ́wọ́lọwọ̀.
- **Òfin ìrántí:** Yan kọ́kọ́rọ́ tó kéré jù tó lè dáhùn ìbéèrè tí a béèrè, kí o sì rántí pé a kò lè gba kọ́kọ́rọ́ tí a ti fi léni lọ́wọ́ padà — a lè kan ju ú sílẹ̀ nípa gbígbé owó náà.

---

## Kí nìdí tí a fi máa lo viewing key?

Àkọsílẹ̀ Electric Coin Company lórí kókó yìí ṣàlàyé àwọn ipò tí ó máa ń ṣẹlẹ̀ jù lọ, wọ́n sì tún jẹ́ àwọn tó wọ́pọ̀ lónìí:

- **Ilé paṣípààrọ̀ kan tó ń wo àwọn ìfipamọ́ owó.** Ilé paṣípààrọ̀ náà ń kó incoming viewing key sínú nódù ìṣàwárí tó wà lórí Íńtánẹ́ẹ̀tì kí ó lè mọ̀ nígbà tí àwọn oníbàárà bá fi owó sí Àdírẹ́sì Tí a dáàbò bò, nígbà tí spending key ń dúró nínú hardware wallet tí kò fọwọ́ kàn Nẹ́tíwọ́ọ̀kì.
- **Olùtọ́jú owó tó ń jẹ́rìí ohun tí ó ní.** Olùtọ́jú náà ń fún aṣàyẹ̀wò ní full viewing key fún Àdírẹ́sì Tí a dáàbò bò kọ̀ọ̀kan. Aṣàyẹ̀wò náà lè ṣàyẹ̀wò àwọn ìwọ̀ntúnwọ̀nsì wọ̀nyí àti ìṣiṣẹ́ àtijọ́ sí àwọn Àdírẹ́sì wọ̀nyí àti láti ọ̀dọ̀ wọn, kò sì lè ṣe nǹkan míì.
- **Ìṣàyẹ̀wò ojúṣe lórí alábàáṣiṣẹ́.** Níbi tí Ilé paṣípààrọ̀ bá nílò láti ṣàyẹ̀wò ìtàn Tí a dáàbò bò ti oníbàárà gẹ́gẹ́ bí apá kan ìṣàyẹ̀wò ojúṣe tó jinlẹ̀, ó lè béèrè fún viewing key dípò owó náà.

## Ohun tí viewing key ń ṣàfihàn àti ohun tí kò ń ṣàfihàn

Ó pọ̀ ju irúfẹ́ kọ́kọ́rọ́ kan lọ, ìyàtọ̀ náà sì ń pinnu bí iye ohun tí o ń fi hàn ṣe pọ̀ tó.

| Kọ́kọ́rọ́ | Àmì ìbẹ̀rẹ̀ | Ohun tí ó ń fúnni |
|---|---|---|
| Unified full viewing key (UFVK) | `uview…` | Ó ń rí àwọn Ìṣípò Owó tó wọlé **àti** tó jáde fún gbogbo Púùlù nínú àkáǹtì |
| Unified incoming viewing key (UIVK) | `uivk…` | Ó ń rí àwọn Ìṣípò Owó tó wọlé nìkan, fún gbogbo Púùlù nínú àkáǹtì |
| Sapling extended full viewing key | `zxviews…` | Ó ń rí ìṣiṣẹ́ Sapling tó wọlé àti tó jáde fún àwọn Àdírẹ́sì Kírípítò ti kọ́kọ́rọ́ náà |

Kò sí èyíkéyìí nínú wọn tí ó lè ná owó. Gbogbo wọn jẹ́ àìparẹ́ ní ọ̀nà tó ṣe pàtàkì: a kò lè gba kọ́kọ́rọ́ tí o ti fi léni lọ́wọ́ padà, a lè kan ju ú sílẹ̀ nípa gbígbé owó sí àkáǹtì kan tí ẹgbẹ́ kejì kò ní àwọn kọ́kọ́rọ́ rẹ̀.

Àwọn ìdẹkùn ìṣàfihàn méjì wà tí ó yẹ kí o mọ̀ kí o tó pín ohunkóhun.

**Incoming kò túmọ̀ sí pé ó kéré.** Unified incoming viewing key jẹ́ ti gbogbo àkáǹtì, kì í ṣe Àdírẹ́sì Kírípítò kan tí wọ́n béèrè lọ́wọ́ rẹ. Gbigbé UIVK jáde fún Àdírẹ́sì Sapling kan ṣoṣo ṣì ń fúnni ní ìwòye ohun tó wọlé ká gbogbo Púùlù nínú àkáǹtì náà, nítorí náà ó ń ṣàfihàn ju Àdírẹ́sì Kírípítò tí ó dárúkọ lọ. [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) sọ èyí ní kedere.

**Àdírẹ́sì Kírípítò tí a ti tẹ̀ jáde ti ṣí incoming viewing key rẹ̀ sí ọ̀tá ọjọ́ iwájú.** [ZIP 326](https://zips.z.cash/zip-0326) ṣàkíyèsí pé ọ̀tá tó ní kọ̀ǹpútà quantum lè gba incoming viewing key padà láti Àdírẹ́sì Kírípítò diversified tí a ti tẹ̀ jáde, èyí tó ṣeé ṣe ní ọ̀nà tí gbigba nullifier key padà kò ṣeé ṣe. Títẹ Àdírẹ́sì Kírípítò jáde kò dọ́gba pẹ̀lú títẹ viewing key jáde lónìí, ṣùgbọ́n àwọn méjèèjì ń súnmọ́ ara wọn síi bí àkókò ṣe ń gùn.

## Viewing keys lẹ́yìn Ironwood

NU6.3 mú Púùlù Tí a dáàbò bò Ironwood wá, ó sì sọ Púùlù Orchard di fún ìnawo nìkan, nítorí náà owó máa ń kó láti ọ̀kan lọ sí èkejì bí àkókò ṣe ń lọ. Wo [Ironwood](/zcash-tech/ironwood) àti [The turnstile](/zcash-tech/the-turnstile) fún ìgbéga náà fúnra rẹ̀.

**Viewing key tí a fún jáde ṣáájú Ironwood ń bá a ṣiṣẹ́ lẹ́yìn ìkó owó náà.** ZIP 326 sọ pé receiver kan, àti incoming viewing key tó bá a mu, jẹ́ ti *protocol* Orchard dípò Púùlù: incoming viewing key kan náà ń ṣe trial-decrypt àwọn ciphertext Ẹyọ-owó Púùlù Orchard àti Púùlù Ironwood. Zallet ń ṣe é lọ́nà yẹn, ó ń ṣàpèjúwe àwọn Ẹyọ-owó Ironwood gẹ́gẹ́ bíi èyí tó ní ìrísí Orchard, tí a sì ń trial-decrypt pẹ̀lú viewing keys Orchard ti àkáǹtì náà lábẹ́ domain ìṣàmìpamọ́ Ẹyọ-owó Ironwood.

Àwọn àbájáde mẹ́ta wà fún ẹnikẹ́ni tó ní tàbí tó ń fúnni ní kọ́kọ́rọ́:

1. **Àwọn ìwọ̀ntúnwọ̀nsì ń kó láàrín àwọn Púùlù, ẹni tó ń wo sì rí i.** [ZIP 318](https://zips.z.cash/zip-0318) sọ ìkó owó di ọ̀wọ́ àwọn Ìṣípò Owó kéékèèké, tí a mọ̀ọ́mọ̀ jẹ́ kí wọ́n dọ́gba, láti Orchard sí Ironwood, tí a gbé kalẹ̀ lórí àkójọpọ̀ àkókò aláìdánilójú; ọ̀kọ̀ọ̀kan ń ná Ẹyọ-owó Orchard kan, ó sì ń ṣe output Ironwood kan ní iye tí a ti pinnu. Aṣàyẹ̀wò tó ń wo pẹ̀lú viewing key rí ohun tí a ní ń yí láti Púùlù kan sí òmíràn ní àwọn ìpínlẹ̀ fún ọ̀sẹ̀ mélòó kan, kì í ṣe ní ìgbésẹ̀ kan. Àpò Owó lè tún ìlọsíwájú ìkó owó tirẹ̀ kọ́ láti inú data chain nípa lílo viewing keys rẹ̀.
2. **Ìgbésẹ̀ ìkó owó kọ̀ọ̀kan ń ṣàfihàn iye tí ó ń gbé.** Èyí jẹ́ ohun tó wà nínú líla kọjá turnstile, ó sì ni ohun tó mú kí ìkó owó náà ṣeé ṣàyẹ̀wò. Pípa ìwọ̀ntúnwọ̀nsì náà sí iye tí a ti pinnu túmọ̀ sí pé kò sí Ìṣípò Owó kan ṣoṣo tí ó ń ṣàfihàn gbogbo ìwọ̀ntúnwọ̀nsì Púùlù Orchard.
3. **Àwọn àkáǹtì tí a dá lẹ́yìn Ironwood lè yọ àwọn kọ́kọ́rọ́ wọn jáde lọ́nà mìíràn.** [ZIP 2005](https://zips.z.cash/zip-2005) fi flag `use_qsk` kún un fún àwọn kọ́kọ́rọ́ quantum-recoverable, ó sì ń yí bí a ṣe ń yọ incoming, outgoing àti diversifier keys jáde, nítorí náà àwọn kọ́kọ́rọ́ `use_qsk = true` jẹ́ kọ́kọ́rọ́ tó yàtọ̀ ní tòótọ́. ZIP 326 béèrè pé flag náà gbọ́dọ̀ jẹ́ kan náà ká gbogbo àkáǹtì, ó sì kọ̀ láti ṣe àwọn kọ́kọ́rọ́ `use_qsk = true` ṣáájú kí NU6.3 tó ṣiṣẹ́ lórí Mainnet. Kọ́kọ́rọ́ tí a gbé jáde láti àkáǹtì kan tó ti wà ṣáájú Ironwood jẹ́ kọ́kọ́rọ́ `use_qsk = false`, ó sì tọ́ fún àkáǹtì náà. Má ṣe rò pé kọ́kọ́rọ́ tí a gbé jáde láti àkáǹtì kan ń ṣàpèjúwe òmíràn.

## Gbigbé viewing key jáde

### Zallet

[Zallet](https://github.com/zcash/zallet) ni Àpò Owó Nódù Kíkún tó rọ́pò Àpò Owó inú zcashd. Gbigbé viewing key jáde àti gbígbà wọlé dé ní **v0.1.0-beta.2 (28 July 2026)**, nítorí náà ṣàyẹ̀wò version rẹ kọ́kọ́; àwọn build ṣáájú kò ní àwọn method wọ̀nyí. Gbogbo argument lẹ́yìn orúkọ method gbọ́dọ̀ jẹ́ JSON tó wúlò, èyí túmọ̀ sí pé string values máa ń pa double quotes tiwọn mọ́. [Zallet Quick Reference Guide](/using-zcash/zallet-quick-reference-guide) bo ọ̀nà command gbogbogbò.

Ṣàtòjọ ohun tí Àpò Owó ní:

```bash
zallet rpc listaddresses
```

Gbé unified full viewing key àkáǹtì náà jáde nípa fífi unified address ránṣẹ́:

```bash
zallet rpc z_exportviewingkey '"<unified address>"'
```

Gbé unified incoming viewing key àkáǹtì náà jáde dípò rẹ̀, nípa lílo argument `ivk` tó jẹ́ àṣàyàn:

```bash
zallet rpc z_exportviewingkey '"<unified address>"' true
```

Fífi Àdírẹ́sì Kírípítò Sapling ránṣẹ́ máa ń dá extended full viewing key Sapling ti àkáǹtì náà padà (`zxviews…`), èyí tó bá ìhùwàsí zcashd àtijọ́ mu. Ààlà méjì tí a ṣàkọsílẹ̀: Àwọn Àdírẹ́sì Kírípítò Sprout ni a kọ̀, a sì kò lè gbé extended full viewing key Sapling jáde láti àkáǹtì tí a ti gbà wọlé fúnra rẹ̀ gẹ́gẹ́ bí view-only, nítorí Àpò Owó kò lè tún un kọ́. Fọ́ọ̀mù `ivk` ń ṣiṣẹ́ fún àwọn àkáǹtì view-only tí a gbà wọlé.

### Àwọn Àpò Owó tó ń gbé viewing keys jáde láti inú interface tiwọn

Ojúewé [Àwọn Àpò Owó](/using-zcash/wallets) ń tọ́pa ìtìlẹ́yìn viewing key àti ìmúrasílẹ̀ Ironwood fún Àpò Owó kọ̀ọ̀kan. Ní àkókò ìkọ̀wé, àwọn Àpò Owó tó ṣe àtòjọ ìtìlẹ́yìn viewing key àti **Ironwood: Ready** ní ZODL, Zingo!, Zkool, Cake, Zallet, zecd àti Nozy. Ṣàyẹ̀wò ojúewé náà dípò èyí kí o tó gbára lé Àpò Owó kan ṣoṣo, nítorí ìmúrasílẹ̀ máa ń yípadà.

## Gbigba viewing key wọlé gẹ́gẹ́ bí àkáǹtì watch-only

### Zkool

[Zkool](https://github.com/hhanh00/zkool2) ni àṣàyàn tó rọrùn jù lọ níbí, nítorí ó gba unified keys àti àwọn ti àtijọ́. README rẹ̀ ṣàkọsílẹ̀ àwọn àkáǹtì view-only tí a dá láti inú **unified viewing key** tàbí **Sapling extended viewing key**, pẹ̀lú àwọn extended keys Tí a dáàbò bò àtijọ́ tí a gbé jáde láti zcashd. Fi àkáǹtì tuntun kún un, yan ọ̀nà view-only, kí o sì lẹ̀ mọ́ kọ́kọ́rọ́ `uview…` tàbí `zxviews…`; àkáǹtì náà yóò sì sync, ó sì máa ròyìn àwọn ìwọ̀ntúnwọ̀nsì àti ìtàn láìsí agbára ìnawo.

Ìtìlẹ́yìn protocol Ironwood àti ìkó owó Orchard-sí-Ironwood dé nínú Zkool 6.24.0 (20 July 2026), àti 6.26.1 (2 August 2026) ṣe àtúnṣe ìṣàwárí Ìṣípò Owó Ironwood nínú mempool. Láti ìgbà tí NU7 ti ṣiṣẹ́ lórí Mainnet (Búlọ́ọ̀kù 3,543,405), ṣiṣẹ́ [6.35.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.35.0) (25 October 2026) tàbí èyí tó tuntun síi: ó jẹ́ release Zkool àkọ́kọ́ tí a kọ́ pẹ̀lú gíga ìṣiṣẹ́ Mainnet NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)).

6.35.0 tún gba **unified incoming viewing keys**. Lẹ̀ mọ́ kọ́kọ́rọ́ `uivk…` sí ibi tí a ti ń fi kọ́kọ́rọ́ kankan sí, Zkool yóò sì dá àkáǹtì incoming-only: ó ń ṣàfihàn ohun tí àkáǹtì ìpilẹ̀ṣẹ̀ ń gbà, pẹ̀lú Ọ̀rọ̀ Ìfiránṣẹ́, kò sì ṣàfihàn ohun tí ó ń rán ([zkool2#1348](https://github.com/hhanh00/zkool2/pull/1348)). Incoming key kò lè rí ìnawo, nítorí náà ìwọ̀ntúnwọ̀nsì àkáǹtì náà ni gbogbo ohun tí a ti gbà, kì í ṣe ohun tó ṣẹ́ kù, àkáǹtì náà kò sì lè ná owó. Zkool tún lè gbé UIVK àkáǹtì kan jáde ([zkool2#1347](https://github.com/hhanh00/zkool2/pull/1347)).

### Zallet

```bash
zallet rpc z_importviewingkey '"<zxviews… key>"' '"whenkeyisnew"' 0
```

Argument kejì ni policy rescan: `"whenkeyisnew"` (àiyẹsẹ̀), `"yes"` tàbí `"no"`. Ẹ̀kẹta ni gíga Búlọ́ọ̀kù tí a ó ti bẹrẹ̀ rescan. Zallet ń gba kọ́kọ́rọ́ náà wọlé gẹ́gẹ́ bí àkáǹtì view-only, ó sì ń tọ́pa àwọn Ìṣípò Owó tó wọlé àti tó jáde fún àwọn Àdírẹ́sì Kírípítò rẹ̀ láìsí agbára ìnawo.

**Zallet ń gba àwọn Sapling extended full viewing keys nìkan wọlé.** Kò ní gba unified full viewing key `uview…` wọlé, bí ó tilẹ̀ jẹ́ pé ó lè gbé ọkan jáde. Láti fi ààyè kíkà fún gbogbo unified account, gbé UFVK jáde láti Zallet kí o sì gba a wọlé sínú Àpò Owó tó gba unified keys, bíi Zkool.

Láti sọ kọ́kọ́rọ́ tí a gbà wọlé di fáìlì ìtàn Ìṣípò Owó kíkún, pẹ̀lú txids, Owó Nẹ́tíwọ́ọ̀kì àti Ọ̀rọ̀ Ìfiránṣẹ́, wo [Gbigbé Ìtàn Ìṣípò Owó Jáde láti Viewing Key](/guides/viewing-key-transaction-export).

## Ohun tí ó yípadà, àti ohun tí o yẹ kí o dáwọ́ wíwá

Tí o bá tẹ̀lé version àtijọ́ ojúewé yìí, tàbí ìtumọ̀ rẹ̀, àwọn ọ̀nà mẹ́ta kò ṣiṣẹ́ mọ́.

- **`zcash-cli z_exportviewingkey` àti `z_importviewingkey`.** zcashd dé ìdádúró ìparí ìtìlẹ́yìn rẹ̀ ní 18 July 2026, kò sì ṣiṣẹ́ mọ́. Àwọn method tó ní orúkọ kan náà ti Zallet ni àfidípò; wo [ìtọ́sọ́nà ìkó owó](/guides/migration-guide-zcashd-to-zebrad-zallet).
- **Ìtọ́sọ́nà Ywallet.** Ojúewé Àwọn Àpò Owó samisi Ywallet sí **Ironwood: Not Ready**, nítorí náà kì í ṣe Àpò Owó tí o yẹ kí o tọ́ àwọn ènìyàn sí fún viewing keys ìgbà Ironwood. Zkool, láti ọ̀dọ̀ Olùdàgbàsókè Sọ́fítíwè kan náà, ń gba ibú keys kan náà ó sì samisi sí Ready.
- **zcashblockexplorer.com/vk.** Iṣẹ́ náà ń dá HTTP 503 padà pẹ̀lú certificate tí kò wúlò, a sì ti yọ ọ́ kúrò dípò kí a rọ́pò rẹ̀. Lílẹ̀ viewing key mọ́ ojúewé wẹ́ẹ̀bù ń fi gbogbo ìtàn Ìṣípò Owó rẹ fún ẹni tó ń ṣiṣẹ́ ojúewé náà, èyí sì ti jẹ́ àṣàyàn tí kò lágbára jù lọ lára àwọn mẹ́ta nínú ojúewé àtijọ́. Gba kọ́kọ́rọ́ náà wọlé sínú Àpò Owó tí ìwọ ń ṣiṣẹ́ dípò rẹ̀.

## Àwòrán / Àpẹẹrẹ

### Fèrèsé aṣàyẹ̀wò

Ronú nípa àkáǹtì Tí a dáàbò bò gẹ́gẹ́ bí yàrá àpamọ́ owó nínú ilé ìfowópamọ́:

- **Spending key** ni kọ́kọ́rọ́ yàrá náà. Ẹnikẹ́ni tó bá ní í lè ṣí àwọn àpótí, ó sì lè mú ohun inú wọn jáde.
- **Viewing key** ni fèrèsé aṣàyẹ̀wò sínú yàrá náà. Aṣàyẹ̀wò lè wo gbogbo àpótí tó wọlé àti tó jáde, ka àwọn àmì wọn, kí ó sì pa ledger mọ́ — ṣùgbọ́n fèrèsé náà kò ní ọwọ́ ìṣí. Ẹni tó ń wo inú rẹ̀ kò lè gbé ohunkóhun inú yàrá náà.

### Ohun tí fèrèsé kò lè fi hàn

Fèrèsé náà dojú kọ yàrá náà, kì í ṣe ayé tó wà lóde. Ó ń ṣàfihàn ìṣiṣẹ́ Tí a dáàbò bò ti àkáǹtì tí a ń wo; kò sọ ẹni tó ń wo di olùwòye blockchain gbogbo, kò sì jẹ́ kó so ìṣiṣẹ́ àkáǹtì náà pọ̀ mọ́ ìtàn àìdáàbò bò ti ẹlòmíràn. Nítorí pé a fi fèrèsé náà sí ipele àkáǹtì, fífi ihò kékeré fún àpótí ìfipamọ́ owó kan (Àdírẹ́sì Kírípítò kan) léni lọ́wọ́ ṣì ń fún un ní gbogbo ìwòye ohun tó wọlé nínú yàrá náà — èyí gan-an sì ni ìdí tí òfin kọ́kọ́rọ́ tó kéré jù fi wà.

### Kí nìdí tí o kò fi lè gba fèrèsé náà padà

Viewing key jẹ́ ẹyọ ìwífún, kì í ṣe ìforúkọsílẹ̀ àṣẹ. Nígbà tí a bá ti da a kọ, ó wà títí tí owó náà yóò fi kúrò nínú àkáǹtì tí ó ń wo. Ìtọ́jú tó ṣeé lò ni rotation: gbé àwọn ìwọ̀ntúnwọ̀nsì sí àkáǹtì tuntun tí ẹgbẹ́ kejì kò tíì gba àwọn kọ́kọ́rọ́ rẹ̀ rí, fèrèsé àtijọ́ náà yóò sì dojú kọ yàrá òfo.

## Ìwádìí Jinlẹ̀

### Trial decryption: bí ìwòye ṣe ń ṣiṣẹ́ ní tòótọ́

Ìṣípò Owó Tí a dáàbò bò kọ̀ọ̀kan ń ṣe Ìṣàmìpamọ́ àwọn plaintext Ẹyọ-owó rẹ̀ sí olùgbà tó pinnu. Àpò Owó tó ní viewing key ń ṣe **trial decryption**: fún Ìṣípò Owó kọ̀ọ̀kan tí ó rí lórí chain, ó gbìyànjú láti decrypt àwọn ciphertext Ẹyọ-owó pẹ̀lú kọ́kọ́rọ́ náà. Àwọn ohun tó bá ṣàṣeyọrí ń ṣàfihàn iye Ẹyọ-owó náà, diversifier olùgbà àti Ọ̀rọ̀ Ìfiránṣẹ́. Àṣìṣe kan ń ná nǹkan bí iye àṣeyọrí kan, nítorí ìgbésẹ̀ tó gbowó jù, ìfọ̀wọ́sowọ́pọ̀ kọ́kọ́rọ́, máa ń wá ṣáájú kí Àpò Owó tó lè mọ̀ bóyá Ẹyọ-owó náà jẹ́ tirẹ̀, nítorí náà iye iṣẹ́ scanning máa ń pọ̀ síi pẹ̀lú kọ́kọ́rọ́ kọ̀ọ̀kan tí Àpò Owó ń wo (wo [Ṣíṣe Ìṣàwárí àwọn Ìsanwó Tí a dáàbò bò](Detecting_Shielded_Payments.md)). Èyí ni ìdí tí incoming viewing key kan náà fi ń bá a ṣiṣẹ́ ká àwọn Púùlù Orchard àti Ironwood — [ZIP 326](https://zips.z.cash/zip-0326) ń fi receiver kan sí protocol *Orchard*, nítorí náà àwọn ciphertext Ẹyọ-owó Ironwood ní ìrísí Orchard, a sì ń trial-decrypt wọn pẹ̀lú viewing keys Orchard ti àkáǹtì náà lábẹ́ domain ìṣàmìpamọ́ Ẹyọ-owó Ironwood.

### Full sí incoming: ohun tí derivation ń pinnu

Viewing key **full** lè yọ agbára outgoing-viewing jáde, èyí ni ohun tó jẹ́ kí aṣàyẹ̀wò tún ìhà *olùránṣẹ́* Ìṣípò Owó kan kọ́ lẹ́yìn tí a ti decrypt Ìṣípò Owó náà. Viewing key **incoming** mọ̀ọ́mọ̀ dúró ṣáájú rẹ̀: ó ń ṣàwárí, ó sì ń decrypt àwọn Ẹyọ-owó tó wọlé ṣùgbọ́n kò lè tún ìsopọ̀ tó jáde kọ́. Derivation tó wà láàrín àwọn agbára wọ̀nyí jẹ́ ọ̀nà kan — a ń yọ incoming key jáde *láti inú* full key, kì í ṣe ní ìdàkọ̀rọ̀ — èyí sì ni ohun tó jẹ́ kí “incoming only” jẹ́ ìdínkù tòótọ́ dípò ìlérí. Flag `use_qsk` láti [ZIP 2005](https://zips.z.cash/zip-2005) ń yí derivation fúnra rẹ̀, nítorí náà àwọn kọ́kọ́rọ́ quantum-recoverable jẹ́ ìdílé kọ́kọ́rọ́ tó yàtọ̀ pátápátá, kì í ṣe variant ti èyí àtijọ́.

### Bí ìkó owó ṣe rí sí ẹni tó ń wo

Nítorí ìkó owó [ZIP 318](https://zips.z.cash/zip-0318) jẹ́ ọ̀wọ́ àwọn Ìṣípò Owó kéékèèké, tó dọ́gba, láti Orchard sí Ironwood, ẹni tó ní kọ́kọ́rọ́ náà rí àtẹ̀gùn: ọ̀pọ̀ ìgbésẹ̀ iye canonical-denomination dípò ìfò kan. Kò sí ìgbésẹ̀ kan ṣoṣo tí ó ń ṣàfihàn gbogbo ìwọ̀ntúnwọ̀nsì tí a ń kó, ṣùgbọ́n *àpẹẹrẹ* náà ṣeé mọ̀ — èyí ni ìdúnàdúrà tí turnstile tó ṣeé ṣàyẹ̀wò ní.

## Àwọn Ìtumọ̀ Ìṣiṣẹ́

- **Fún àwọn Ilé paṣípààrọ̀ àti àwọn ẹrọ ìṣiṣẹ́ Ìsanwó:** Kó incoming viewing key àkáǹtì náà (tàbí UFVK fún gbogbo ìbojú) sínú nódù ìṣàwárí kí o sì mú àwọn ìfipamọ́ owó oníbàárà bá ara wọn mu láìsí ọwọ́, gẹ́gẹ́ bí o ṣe máa ń ṣe pẹ̀lú Àdírẹ́sì Gbangba — ṣùgbọ́n spending key oníbàárà kò fi ìpamọ́ tutu sílẹ̀ rí.
- **Fún àwọn aṣàyẹ̀wò àti proof-of-reserves:** Full viewing key ń yí “gbà wá gbọ́” sí “ṣàyẹ̀wò èyí”: àwọn ìwọ̀ntúnwọ̀nsì àti ìtàn Ìṣípò Owó kíkún fún àwọn àkáǹtì tí a ń wo, láìsí agbára kankan láti fọwọ́ kàn wọ́n. Darapọ̀ pẹ̀lú [Ìṣàfihàn Ìsanwó](/zcash-tech/payment-disclosures) fún proofs lẹ́ẹ̀kọ̀ọ̀kan nípa Ìsanwó kan.
- **Fún ìṣàyẹ̀wò ojúṣe:** Fi kọ́kọ́rọ́ àkáǹtì tó jẹmọ́ ìbáṣepọ̀ náà lé alábàáṣiṣẹ́ lọ́wọ́, kì í ṣe gbogbo Àpò Owó rẹ. Tí ìbáṣepọ̀ náà bá parí, rotate àkáǹtì náà.
- **Fún àwọn yíyan irinṣẹ́:** Zallet ń gbé UFVKs jáde, ó sì ń gba Sapling extended full viewing keys wọlé; Zkool ń gba unified àti legacy keys gẹ́gẹ́ bí àwọn àkáǹtì watch-only. Ṣàyẹ̀wò ojúewé [Àwọn Àpò Owó](/using-zcash/wallets) fún matrix ìmúrasílẹ̀ Ironwood tó wà lọ́wọ́lọwọ̀ kí o tó ṣe ìlànà Àpò Owó kan.
- **Iye ìṣàfihàn jẹ́ àìparẹ́:** Olùní kọ́kọ́rọ́ àfikún kọ̀ọ̀kan jẹ́ laini credit Àṣírí àìparẹ́ tí o kò lè pa. Fún àwọn kọ́kọ́rọ́ nípasẹ̀ ìbáṣepọ̀ kọ̀ọ̀kan, fi wọ́n sí àkáǹtì kan, kí o sì ṣàkọsílẹ̀ ẹni tó ní ohun tí ó.

## Àwọn Àṣìṣe Tó Wọ́pọ̀

| Ìgbàgbọ́ tó wọ́pọ̀ | Bí ọ̀ràn náà ṣe rí ní tòótọ́ |
| --- | --- |
| "Viewing key lè ná owó náà tí ó bá jáde." | Kò lè ṣe bẹ́ẹ̀. Viewing keys kò ní agbára ìnawo; ohun tó burú jù tí jìjàde lè ṣe ni ṣí ìtàn hàn. |
| "Mo lè fagilé viewing key nígbà míì." | O kò lè ṣe bẹ́ẹ̀. Kọ́kọ́rọ́ tí a ti fi léni lọ́wọ́ ń ṣiṣẹ́ títí tí owó yóò fi lọ sí àkáǹtì tí ẹgbẹ́ kejì kò ní àwọn kọ́kọ́rọ́ rẹ̀. |
| "Gbigbé UIVK jáde fún Àdírẹ́sì Kírípítò kan ń fi Àdírẹ́sì Kírípítò yẹn nìkan hàn." | Viewing keys jẹ́ ti gbogbo àkáǹtì. UIVK ń ṣàfihàn ìṣiṣẹ́ tó wọlé fún gbogbo Púùlù nínú àkáǹtì. |
| "`zcash-cli z_exportviewingkey` ṣì ń ṣiṣẹ́." | Rárá. zcashd dé ìdádúró ìparí ìtìlẹ́yìn rẹ̀ ní 18 July 2026; lo Zallet `z_exportviewingkey` / `z_importviewingkey` dípò rẹ̀. |
| "Lílẹ̀ viewing key mọ́ irinṣẹ́ wẹ́ẹ̀bù jẹ́ àìléwu nítorí ó jẹ́ read-only." | Read-only ṣì túmọ̀ sí pé o fi gbogbo ìtàn Ìṣípò Owó rẹ fún àkáǹtì yẹn lé ẹni tó ń ṣiṣẹ́ ojúewé náà lọ́wọ́. Gba kọ́kọ́rọ́ náà wọlé sínú Àpò Owó tí ìwọ ń ṣiṣẹ́. |
| "Zallet lè gba viewing key èyíkéyìí Zallet lè gbé jáde wọlé." | Rárá. Zallet ń gba Sapling extended full viewing keys nìkan wọlé; àwọn unified `uview…` keys gbọ́dọ̀ lọ sínú Àpò Owó tó gba unified keys, bíi Zkool. |

## Àwọn Ojúewé Tó Jọmọ́

- [Ìṣàfihàn Ìsanwó](/zcash-tech/payment-disclosures) — jíjẹ́rìí àwọn àlàyé tí a yàn ti Ìsanwó kan láì fúnni ní ààyè tó ń bá a lọ sí àkáǹtì
- [Àwọn Àdírẹ́sì Unified](/zcash-tech/unified-addresses) — ipele Àdírẹ́sì Kírípítò tó gbé receivers viewing-key
- [Ironwood](/zcash-tech/ironwood) — Púùlù Tí a dáàbò bò NU6.3 tí Orchard ń kó owó sínú rẹ̀
- [The Turnstile](/zcash-tech/the-turnstile) — ẹ̀rọ ìkó owó Orchard-sí-Ironwood tí àwọn olùwòye lè wo
- [Àwọn Àpò Owó](/using-zcash/wallets) — àkọsílẹ̀ gbogbo Àpò Owó, ìtìlẹ́yìn viewing-key àti ìmúrasílẹ̀ Ironwood
- [Gbigbé Ìtàn Ìṣípò Owó Jáde láti Viewing Key](/guides/viewing-key-transaction-export) — yíyí kọ́kọ́rọ́ tí a gbà wọlé di fáìlì ìtàn txid/Owó Nẹ́tíwọ́ọ̀kì/Ọ̀rọ̀ Ìfiránṣẹ́ kíkún

## Àwọn Ohun Èlò

Lo viewing keys nígbà tí ó bá yẹ, kí o sì fẹ́ kọ́kọ́rọ́ tó kéré jù tó lè dáhùn ìbéèrè tí a béèrè.

- [Ìṣàfihàn Ìsanwó](/zcash-tech/payment-disclosures) - jíjẹ́rìí àwọn àlàyé tí a yàn ti Ìsanwó kan láì fúnni ní ààyè tó ń bá a lọ sí àkáǹtì
- [ZIP 326: NU6.3 Àwọn Àbájáde fún Àwọn Àpò Owó](https://zips.z.cash/zip-0326) — bí viewing keys ṣe ń hùwà ká àwọn Púùlù Orchard àti Ironwood
- [ZIP 229: Version 6 Transaction Format](https://zips.z.cash/zip-0229) — ń ṣàlàyé àwọn Púùlù Orchard àti Ironwood
- [ZIP 310](https://zips.z.cash/zip-0310) — specification viewing key
- [Zallet changelog](https://github.com/zcash/zallet/blob/main/CHANGELOG.md) — release wo ló fi RPC method wo kún un
- [Zkool README](https://github.com/hhanh00/zkool2/blob/main/README.md) — àwọn irúfẹ́ àkáǹtì àti kọ́kọ́rọ́ tí a ṣe ìtìlẹ́yìn fún
- [ECC, Ṣíṣàlàyé Viewing Keys](https://electriccoin.co/blog/explaining-viewing-keys/)
- [ECC, Ìṣàfihàn Àṣàyàn àti Viewing Keys](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ECC, Zcash Viewing Key Àfihàn Fídíò](https://www.youtube.com/watch?v=NXjK_Ms7D5U&t=199s)
