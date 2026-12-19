# Pípà àwọn Ìsanwó Tí a dáàbò bò: iye owó tí wíwá wọn ń ná

Ilé-iṣẹ́ kan tó ń gba ZEC Tí a dáàbò bò gbọ́dọ̀ wá àwọn Ìsanwó tó ń wọlé sí i. Nínú Púùlù Gbangba, wíwá wọn jẹ́ ìwádìí atọ́ka. Nínú àwọn Púùlù Tí a dáàbò bò, kò sí ẹni tó lè tọ́ka sí àwọn Ìsanwó nípasẹ̀ Àdírẹ́sì Kírípítò, nítorí náà Àpò Owó tàbí ètò ẹ̀yìn gbọ́dọ̀ dán gbogbo ìjáde tí a dáàbò bò wò lórí chain pẹ̀lú àwọn kọ́kọ́rọ́ tirẹ̀. Ojú-ìwé yìí ṣàlàyé bí èyí ṣe ń ṣiṣẹ́, iye tó ń ná, àti bí a ṣe lè yan ìṣètò àkáǹtì tó máa jẹ́ kí iye owó náà wà lábẹ́ ìṣàkóso.

## Ní ṣókí

* Iye owó ìṣàwárí Tí a dáàbò bò máa ń pọ̀ sí i pẹ̀lú iye **viewing keys** tí o ń tọ́jú, kì í ṣe iye Àdírẹ́sì Kírípítò tí o pín fún àwọn ènìyàn
* Àkáǹtì kan lè pèsè **Àdírẹ́sì Kírípítò onírúurú** tuntun fún oníbàárà tàbí risiti kọ̀ọ̀kan láìfi owó àfikún kún ìṣàwárí
* Viewing key kan máa ń fi **gbogbo àkáǹtì** hàn. Bí olùṣàyẹ̀wò bá nílò láti rí oníbàárà kan ṣoṣo, oníbàárà náà nílò àkáǹtì tirẹ̀, gbogbo àkáǹtì sì máa ń fi iṣẹ́ ìṣàwárí kún gbogbo Búlọ́ọ̀kù
* Ṣe ìṣirò agbára ẹ̀rọ ìṣàwárí fún **àwọn Búlọ́ọ̀kù kíkún**, kì í ṣe àárín. Mainnet ti ń ṣe ọ̀pọ̀ Búlọ́ọ̀kù tó fẹ́rẹ̀ẹ́ kún tẹ́lẹ̀
* Wọn iye owó ìdánwò kọ̀ọ̀kan lórí ẹ̀rọ tirẹ kí o tó pinnu ìwọ̀n ètò rẹ

## Ìdí tí a kò fi lè tọ́ka sí àwọn Ìsanwó Tí a dáàbò bò

Pẹ̀lú àwọn Àdírẹ́sì Kírípítò Gbangba, nódù kan lè ka Àdírẹ́sì Kírípítò tó wà lórí gbogbo ìjáde, kí ó sì kọ́ atọ́ka tó so Àdírẹ́sì Kírípítò mọ́ àwọn ìjáde. Zebra fi èyí hàn nípasẹ̀ `getaddressutxos` àti `getaddresstxids`.

Ìṣe Tí a dáàbò bò kò ní Àdírẹ́sì Kírípítò tí a lè kà. Ó ní commitment Ẹyọ-owó kan, kọ́kọ́rọ́ gbogbogbò àkókò díẹ̀ àti Ẹyọ-owó tí a fi ìṣàmìpamọ́ pamọ́. Kò sí ohun kankan nínú àwọn bááítì wọ̀nyí tó sọ ẹni tí Ìsanwó náà jẹ́ fún, nítorí náà nódù tàbí olùtọ́ka [indexer](Lightwallet_Nodes.md) kò lè kọ́ atọ́ka Àdírẹ́sì Kírípítò.

Nítorí náà, ìwádìí ń ṣiṣẹ́ ní ọ̀nà òdìkejì. Àpò Owó máa ń mú gbogbo ìjáde Tí a dáàbò bò, ó sì béèrè pé “Ṣé tèmi ni èyí?” nípa gbígbìyànjú láti tú u kúrò nínú ìṣàmìpamọ́. A ń pè èyí ní **ìtú-ìṣàmìpamọ́ ìdánwò** (trial decryption). [Viewing keys](Viewing_Keys.md) ṣàlàyé ohun tí àwọn kọ́kọ́rọ́ náà ń fi hàn, [Zcash ìṣiṣẹpọ̀ Àpò Owó](Zcash_Wallet_Syncing.md) sì ṣàlàyé bí àwọn Àpò Owó ṣe ń ṣètò iṣẹ́ náà.

## Bí ìdánwò kan ṣe ń ṣiṣẹ́

Fún ìṣètò ìṣe ìlànà Orchard, èyí tí àwọn Púùlù Orchard àti Ironwood lò:

1. **Ìbáṣepọ̀ kọ́kọ́rọ́:** sọ kọ́kọ́rọ́ gbogbogbò àkókò díẹ̀ ti ìṣe náà di púpọ̀ nípa lílo viewing key tó ń wọlé sí ọ. Èyí jẹ́ ìsọdipúpọ̀ scalar lórí ìlà Pallas, ó sì jẹ́ èyí tó gba ọ̀pọ̀ jù nínú iye owó náà
2. **Ìyọrí kọ́kọ́rọ́:** hash àṣírí tí a pín sí kọ́kọ́rọ́ aláfarawé kan
3. **Tu àwọn bááítì 52 àkọ́kọ́ ti Ẹyọ-owó náà kúrò nínú ìṣàmìpamọ́:** diversifier, iye àti `rseed`
4. **Tún commitment Ẹyọ-owó náà kọ́** láti inú ohun tí o tú kúrò nínú ìṣàmìpamọ́
5. **Fi wé** `cmx` ìṣe náà. Bí wọ́n bá bá ara wọn mu, Ẹyọ-owó náà jẹ́ tìrẹ

O mọ̀ bóyá Ẹyọ-owó náà jẹ́ tìrẹ ní ìgbésẹ̀ 5 nìkan, nítorí náà **ìdánwò tí kò bá mu ná tó ìwọ̀n kan náà pẹ̀lú èyí tó bá mu**. Ó fẹ́rẹ̀ẹ́ jẹ́ pé gbogbo ìṣe lórí chain jẹ́ ti ẹlòmíràn, nítorí náà ó fẹ́rẹ̀ẹ́ jẹ́ pé gbogbo iṣẹ́ náà jẹ́ ìdánwò tí kò bá mu.

## Àgbékalẹ̀ iye owó

```text
work per block = K × I × A × t

K  accounts you watch
I  incoming viewing keys per account (2: external and internal)
A  shielded actions in the block
t  time for one trial on one core
```

Kò sí iye owó fún àwọn Àdírẹ́sì Kírípítò nínú àgbékalẹ̀ náà. Àwọn Àpò Owó máa ń dán kọ́kọ́rọ́ òde (àwọn Àdírẹ́sì Kírípítò tí o pín) àti kọ́kọ́rọ́ inú (owó ìyípadà) wò, èyí sì ni ìdí tí `I = 2`. O lè rí èyí nínú àwọn ìyípo `for scope in [Scope::External, Scope::Internal]` inú librustzcash’s `zcash_client_backend/src/scanning.rs`.

[ZIP 218](https://zips.z.cash/zip-0218) dín iye àwọn ìṣe Tí a dáàbò bò kù sí **330 fún Búlọ́ọ̀kù kọ̀ọ̀kan**, nítorí náà `A` kò ju 330 lọ.

## Àwọn Àdírẹ́sì Kírípítò onírúurú: ọ̀pọ̀ Àdírẹ́sì Kírípítò, kọ́kọ́rọ́ kan

Àdírẹ́sì Kírípítò ìlànà Orchard jẹ́ diversifier `d` (11 bááítì) àti kọ́kọ́rọ́ gbígbéjáde tí a yọrí láti inú viewing key kan náà tó ń wọlé. [ZIP 32](https://zips.z.cash/zip-0032) máa ń yọrí diversifier kọ̀ọ̀kan láti inú atọ́ka 88-bit pẹ̀lú ìṣàmìpamọ́ FF1, nítorí náà àkáǹtì kan ní **2^88 Àdírẹ́sì Kírípítò**, gbogbo wọn sì bójú mu fún ìlànà Orchard.

Èyí fún ẹ̀yìn ìsanwó ní àwọn àǹfààní méjì:

* **A kò lè so àwọn Àdírẹ́sì Kírípítò pọ̀ mọ́ra.** Láìsí viewing key, àwọn Àdírẹ́sì Kírípítò onírúurú méjì láti inú àkáǹtì kan máa ń dà bí ẹni pé wọ́n jẹ́ ti Àpò Owó méjì ọ̀tọ̀ọ̀tọ̀
* **A lè so àwọn Ìsanwó mọ́ àwọn risiti láìlo tábìlì ìwárí.** Nígbà tí ìtú-ìṣàmìpamọ́ ìdánwò bá ṣàṣeyọrí, Ẹyọ-owó tí a tú kúrò nínú ìṣàmìpamọ́ ní `d` nínú. Kọ́kọ́rọ́ diversifier ti àkáǹtì náà tú `d` padà sí atọ́ka rẹ̀, nítorí náà bí atọ́ka náà bá jẹ́ nọ́ńbà risiti rẹ, o mọ̀ risiti tí wọ́n san

Fi Àdírẹ́sì Kírípítò kọ̀ọ̀kan sínú [Àdírẹ́sì Kírípítò àpapọ̀](../Using_Zcash/Unified_Addresses.md) ([ZIP 316](https://zips.z.cash/zip-0316)) kí o tó fi hàn oníbàárà.

## Ohun tí a gbọ́dọ̀ ṣọ́ra fún: viewing key máa ń fi gbogbo àkáǹtì hàn

O kò lè dín viewing key kù kí ó kan Àdírẹ́sì Kírípítò onírúurú kan ṣoṣo, nítorí gbogbo Àdírẹ́sì Kírípítò inú àkáǹtì náà ló ń lo kọ́kọ́rọ́ kan náà. Nítorí náà, àkáǹtì náà tún ni ìwọ̀n ìfihàn ìwífún. Ẹnikẹ́ni tó bá rí viewing key àkáǹtì kan máa rí gbogbo Ìsanwó sí gbogbo Àdírẹ́sì Kírípítò inú rẹ̀.

Èyí so àwọn ohun mẹ́ta pọ̀ sínú ìpinnu kan:

| Ìṣètò | Iye owó ìṣàwárí | Ohun tí a lè fi hàn olùṣàyẹ̀wò |
|:--|:--|:--|
| Àkáǹtì kan, Àdírẹ́sì Kírípítò onírúurú fún oníbàárà kọ̀ọ̀kan | Kọ́kọ́rọ́ kan, láìka iye oníbàárà sí | Gbogbo rẹ̀ tàbí kò sí rárá |
| Àkáǹtì kan fún oníbàárà kọ̀ọ̀kan | Kọ́kọ́rọ́ kan fún oníbàárà kọ̀ọ̀kan, lórí gbogbo Búlọ́ọ̀kù | Oníbàárà kan lẹ́ẹ̀kọ̀ọ̀kan |
| Àkáǹtì kan fún oníbàárà àti àkókò kọ̀ọ̀kan | Kọ́kọ́rọ́ kan fún oníbàárà àti àkókò kọ̀ọ̀kan | Oníbàárà kan fún àkókò kan |

Yan ìṣètò àkáǹtì ṣáájú. Pípa àkáǹtì kan sí ọ̀tọ̀ọ̀tọ̀ lẹ́yìn náà túmọ̀ sí fífi owó rẹ̀ sí àwọn àkáǹtì tuntun, èyí tó ń ná Owó Nẹ́tíwọ́ọ̀kì, tó sì ń dá àpẹẹrẹ tó ṣeé rí sílẹ̀.

## Iye tó ń ná ní ti gidi

Àwọn iye wọ̀nyí wá láti inú kọ́ọ̀rì kọ̀ǹpútà alágbèéká kan (Apple M3 Pro, ìkọ́lé ìtújáde), nípa lílo `try_compact_note_decryption` láti inú `zcash_note_encryption` 0.5.1 lórí àwọn ìṣe Ironwood gidi láti testnet:

| Ìwọ̀n | Iye |
|:--|:--|
| Ìdánwò kan, kọ́kọ́rọ́ kan lẹ́ẹ̀kọ̀ọ̀kan | nǹkan bí 82 µs |
| Ìdánwò kan, tí a ṣàkójọ fún àwọn kọ́kọ́rọ́ 10 tàbí 100 | nǹkan bí 42 µs |

Ṣíṣàkójọ máa ń dín iye owó kù ní ìdajì ní àfojúsùn, librustzcash’s ẹ̀rọ ìṣàwárí sì máa ń ṣàkójọ fún ìdí kan náà.

Pẹ̀lú `t = 42 µs` àti àwọn Búlọ́ọ̀kù kíkún tó ní 330 ìṣe:

| Àkáǹtì tí a ń tọ́jú | Àkókò kọ́ọ̀rì fún Búlọ́ọ̀kù kíkún kọ̀ọ̀kan | Iye kọ́ọ̀rì tó yẹ kí ó lè bá àwọn Búlọ́ọ̀kù kíkún mu |
|:--|:--|:--|
| 1 | 28 ms | 0.001 |
| 1,000,000 (ọ̀kan fún oníbàárà kọ̀ọ̀kan) | 7.7 wákàtí | nǹkan bí 1,109 |

Àwọn oníbàárà mílíọ̀nù kan náà tí wọ́n bá jẹ́ Àdírẹ́sì Kírípítò onírúurú nínú àkáǹtì kan máa ná 28 ms fún Búlọ́ọ̀kù kíkún kọ̀ọ̀kan. Ibi tí ààlà àkáǹtì wà nìkan ló yàtọ̀.

## Ṣe ìṣirò fún ìgbà tí iṣẹ́ pọ̀, kì í ṣe àárín

Láàárín àwọn Búlọ́ọ̀kù mainnet 5,000 tó dé gíga 3,582,677 (a ṣàyẹ̀wò wọn ní 17 Oṣù Kọkànlá 2026):

* 62% nínú àwọn Búlọ́ọ̀kù kò ní ìjáde Tí a dáàbò bò, àárín iye wọn sì jẹ́ òdo
* Àárín iye náà jẹ́ 12.3 ìjáde Tí a dáàbò bò fún Búlọ́ọ̀kù kọ̀ọ̀kan
* Àwọn Búlọ́ọ̀kù 153 láàárín gíga 3,579,935 àti 3,580,346, tó tó wákàtí mẹ́ta ti chain, ní ọ̀kọ̀ọ̀kan ju ìjáde 250 lọ, wọ́n sì sábà máa ń tẹ̀lé ara wọn. Wọ́n ní 75% nínú gbogbo ìjáde tó wà nínú àpẹẹrẹ náà

Ẹ̀rọ ìṣàwárí tí a ṣe ìṣirò rẹ̀ fún àárín máa sẹ́yìn nígbà tí irú ìtẹ̀lé bẹ́ẹ̀ bá wáyé. Fi ààyè àfikún sílẹ̀ (fún àpẹẹrẹ, gbero láti lo ìdajì àárín àkókò 25-ìṣẹ́jú-àáyá ti Búlọ́ọ̀kù kọ̀ọ̀kan) kí o sì ṣe ìṣirò fún ààlà òkè.

## Àwọn Búlọ́ọ̀kù kékeré ń ṣèrànwọ́ fún ìfìwéránṣẹ́ dátà, kì í ṣe iye ìdánwò

Àwọn Àpò Owó fẹ́ẹ̀rẹ́ máa ń ṣàyẹ̀wò àwọn Búlọ́ọ̀kù kékeré láti ọ̀dọ̀ olupin lightwallet. Ìṣe kékeré jẹ́ 148 bááítì ní ìfiwéra pẹ̀lú 820 fún ìṣe kíkún. Ó ní àwọn ohun tí ìdánwò nílò nìkan: kọ́kọ́rọ́ àkókò díẹ̀, àwọn bááítì 52 àkọ́kọ́ ti ciphertext, nullifier àti `cmx`. A máa ń fi dátà Gbangba ránṣẹ́ bí oníbàárà bá béèrè fún un nìkan.

Àwọn Búlọ́ọ̀kù kékeré dín ìwọ̀n ìgbàsílẹ̀ kù. Wọn kò dín iye ìdánwò kù, nítorí gbogbo ìṣe ṣì gbọ́dọ̀ jẹ́ dídánwò pẹ̀lú gbogbo kọ́kọ́rọ́.

## Àkójọ àyẹ̀wò fún ẹ̀yìn ìsanwó

* Pinnu ẹni tó máa nílò láti rí ohun wo kí o tó ṣẹ̀dá àkáǹtì
* Pín Àdírẹ́sì Kírípítò onírúurú fún risiti kọ̀ọ̀kan láti inú àkáǹtì kan níbi tí ìfihàn ìwífún ti gbà á láyè
* Wọn `t` lórí ẹ̀rọ tirẹ pẹ̀lú ṣíṣàkójọ tí a tan
* Ṣe ìṣirò ìṣàwárí tuntun fún ìṣe 330 fún Búlọ́ọ̀kù kọ̀ọ̀kan, pẹ̀lú ààyè àfikún
* Pín àtúnyẹ̀wò sí àwọn òṣìṣẹ́ nípa àgbègbè gíga Búlọ́ọ̀kù. Ìtàn ti wà tẹ́lẹ̀, nítorí náà pínpín iṣẹ́ yìí rọrùn
* Rántí pé gbogbo àkáǹtì tuntun tún gbọ́dọ̀ ṣe àyẹ̀wò padà dé gíga ọjọ́ ìbí rẹ̀

## Kọ́ sí i

* [ZIP 218: ààyè ìfojúsùn 25-ìṣẹ́jú-àáyá láàárín Búlọ́ọ̀kù](https://zips.z.cash/zip-0218), pẹ̀lú ààlà ìṣe fún Búlọ́ọ̀kù kọ̀ọ̀kan
* [ZIP 32: Àpò Owó Tí a dáàbò bò tí a ṣètò ní ọ̀nà HD](https://zips.z.cash/zip-0032)
* [ZIP 316: àwọn Àdírẹ́sì Kírípítò àpapọ̀ àti unified viewing keys](https://zips.z.cash/zip-0316)
* [Ìlànà Lightwallet: compact_formats.proto](https://github.com/zcash/lightwallet-protocol/tree/main/walletrpc)
* [librustzcash](https://github.com/zcash/librustzcash): ìṣàwárí `zcash_client_backend` àti `zcash_note_encryption`
* [Viewing key kan, oníbàárà mílíọ̀nù kan](https://udokaam.dev/writing/one-viewing-key-a-million-customers/): gbogbo ìwọ̀n, pẹ̀lú kóòdù yàrá ìwádìí láti tún wọn ṣe
