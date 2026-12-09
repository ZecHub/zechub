<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Ìṣípò Owó

ZEC jẹ́ ohun ìní oní-nọ́ńbà tí a ń lò káàkiri fún Ìsanwó (payment), ó sì ní àwọn ẹ̀yà Àṣírí (privacy) tó lágbára tí ó mú kí ó yẹ fún onírúurú Ìṣípò Owó (transaction), bíi fífi owó ránṣẹ́ sí àwọn ọ̀rẹ́, ríra nǹkan, tàbí fífi ẹ̀bùn ṣètọrẹ. Láti mú Àṣírí àti ààbò pọ̀ sí i, ó ṣe pàtàkì láti lóye bí onírúurú irú Ìṣípò Owó ṣe ń ṣiṣẹ́ nínú Zcash.

## Ní ṣókí

- Zcash ṣe àtìlẹ́yìn fún irú Ìṣípò Owó méjì: **Tí a dáàbò bò** (shielded), tó ń pa àwọn kúlẹ̀kúlẹ̀ mọ́ ní ìkọ̀kọ̀, àti **Gbangba** (transparent), tó ń ṣàkọsílẹ̀ wọn ní gbangba.
- Àwọn Àdírẹ́sì Tí a dáàbò bò bẹ̀rẹ̀ pẹ̀lú `u` tàbí `z`. Àwọn Àdírẹ́sì Gbangba bẹ̀rẹ̀ pẹ̀lú `t`, wọ́n sì ń ṣiṣẹ́ bíi Àdírẹ́sì Bitcoin.
- Ìwọ ló ń yan èyí tó o fẹ́ lórí gbogbo Ìsanwó. Àṣírí jẹ́ àṣàyàn tí Zcash fún ọ, kì í ṣe ètò tí ẹlòmíràn yàn fún ọ.
- Yíyọ owó kúrò ní Pẹpẹ Pàṣípààrọ̀ ni ibi tí àwọn ènìyàn ti sábà máa ń pàdánù Àṣírí wọn jù lọ. Tí Pẹpẹ Pàṣípààrọ̀ náà bá ṣe àtìlẹ́yìn fún yiyọ owó Gbangba nìkan, dáàbò bo àwọn owó náà fúnra rẹ lẹ́yìn tí wọ́n bá dé.
- Owó Nẹ́tíwọ́ọ̀kì (fee) ń tẹ̀lé [ZIP 317](https://zips.z.cash/zip-0317), ó sì ń pọ̀ sí i gẹ́gẹ́ bí Ìṣípò Owó ṣe tóbi. Àwọn Àpò Owó (wallet) tó ṣì ń fi owó ìsanwó àtijọ́ tí kò yí padà ránṣẹ́ lè rí i pé Ìṣípò Owó wọn ń pẹ́.
- Ọ̀pọ̀lọpọ̀ Ìṣípò Owó Zcash ní gíga ìparí tó kéré sí [ZIP 203](https://zips.z.cash/zip-0203). Tí Ìṣípò Owó kan bá parí kí a tó ṣe mining rẹ̀, kò lè jẹ́rìí lẹ́yìn gíga ìparí yẹn, ó sì lè nílò kí a tún rán an lọ.

## Irú Ìsanwó Mẹ́rin

Gbogbo Zcash payment máa ń wọ inú ọ̀kan lára irú mẹ́rin. Ohun tí ẹnikẹ́ni tó ń wo chain lè rí sinmi lórí irú èyí tí o bá ránṣẹ́.

| Irú | Ọ̀nà | Ohun tí a lè rí lórí chain |
| --- | --- | --- |
| Tí a dáàbò bò | Láti èyí tí a dáàbò bò sí èyí tí a dáàbò bò | Kò sí nǹkan tó jẹ́ mọ́ olùránṣẹ́, olùgbà tàbí iye owó |
| Dídáàbò bò | Láti Gbangba sí èyí tí a dáàbò bò | Olùránṣẹ́ àti iye owó |
| Yíyọ ààbò kúrò | Láti èyí tí a dáàbò bò sí Gbangba | Olùgbà àti iye owó |
| Gbangba | Láti Gbangba sí Gbangba | Olùránṣẹ́, olùgbà àti iye owó |

Iye owó máa ń hàn nígbà gbogbo tí owó bá ń kọjá láàárín apá Gbangba àti apá Tí a dáàbò bò, nítorí nẹ́tíwọ́ọ̀kì gbọ́dọ̀ ṣe àkọsílẹ̀ iye tó ń wọ inú Púùlù (pool) Tí a dáàbò bò tàbí tó ń jáde kúrò níbẹ̀. Ọ̀rọ̀ Ìfiránṣẹ́ (memo) máa ń wà nínú àwọn Ìsanwó tó dé sí Àdírẹ́sì Tí a dáàbò bò nìkan, wọ́n sì máa ń ṣe Ìṣàmìpamọ́ wọn.

## Ìṣípò Owó Tí a dáàbò bò

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash Explained: Zcash Shielded Transactions"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Ìṣípò Owó Tí a dáàbò bò ń gbé ZEC láàárín àwọn Àdírẹ́sì Tí a dáàbò bò. Àwọn Àdírẹ́sì Tí a dáàbò bò bẹ̀rẹ̀ pẹ̀lú `u` (àdírẹ́sì àpapọ̀) tàbí `z` (Sapling). Nígbà tí o bá ń fi Ìṣípò Owó Tí a dáàbò bò ránṣẹ́, ìwọ àti àwọn tí o bá ń ṣe Ìṣípò Owó pẹ̀lú lè ní ìpele Àṣírí tí kò ṣeé ṣe lórí àwọn nẹ́tíwọ́ọ̀kì Ìsanwó tí gbogbo nǹkan ti wà ní gbangba láti ìbẹ̀rẹ̀.

Ọ̀nà tó rọrùn jù láti fi Ìṣípò Owó Tí a dáàbò bò ránṣẹ́ ni lílo Àpò Owó tó ṣe àtìlẹ́yìn fún àwọn Púùlù Tí a dáàbò bò tí o fẹ́ lò. Kí o tó gbẹ́kẹ̀ lé Àpò Owó kan fún Àṣírí, ṣàyẹ̀wò bóyá ó ṣe àtìlẹ́yìn fún fífi owó ránṣẹ́ tí a dáàbò bò, gbígba owó tí a dáàbò bò, àti Púùlù tí o fẹ́ lò. Nígbà tí o bá ń yọ ZEC kúrò ní Pẹpẹ Pàṣípààrọ̀ kan, ṣàyẹ̀wò bóyá Pẹpẹ Pàṣípààrọ̀ náà ṣe àtìlẹ́yìn fún yiyọ owó Tí a dáàbò bò tàbí Gbangba. Tí ó bá ṣe àtìlẹ́yìn fún yiyọ owó Gbangba nìkan, gbé àwọn owó náà sínú Àpò Owó tó lè dáàbò bo wọn lẹ́yìn tí wọ́n bá dé.

Lílo Ìṣípò Owó Tí a dáàbò bò láti fi owó ránṣẹ́ àti láti gbà á ni ọ̀nà tó dára jù láti pa Àṣírí mọ́ àti láti dín ewu jíjáde dátà Ìsanwó kù.

## Ìṣípò Owó Gbangba

Ìṣípò Owó Gbangba ń ṣiṣẹ́ bíi Ìṣípò Owó Bitcoin. Àwọn kúlẹ̀kúlẹ̀ Ìṣípò Owó máa ń hàn ní gbangba lórí blockchain, títí kan àwọn Àdírẹ́sì Gbangba àti àwọn iye owó Gbangba. Ó yẹ kí o yẹra fún Ìṣípò Owó Gbangba nígbà tí Àṣírí bá ṣe pàtàkì.

Àwọn Àdírẹ́sì Gbangba ṣì wúlò ní àwọn ipò kan, pàápàá jù lọ nígbà tí Pẹpẹ Pàṣípààrọ̀ tàbí iṣẹ́ kan kò bá ṣe àtìlẹ́yìn fún àwọn Àdírẹ́sì Tí a dáàbò bò. Tí o bá gba ZEC sí Àdírẹ́sì Gbangba kan, ronú nípa dídáàbò bo ó kí o tó ṣe àwọn Ìsanwó tó tẹ̀ lé e.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Learn Zcash shielded wallets!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Ọ̀nà Rọrùn Láti Fojú inú Wo Ó

Ìṣípò Owó Gbangba dà bí káàdì ìfìwéránṣẹ́. Olùfìwéránṣẹ́ máa ń fi í dé, ṣùgbọ́n ẹnikẹ́ni tó bá fọwọ́ kàn án lójú ọ̀nà lè ka ọ̀rọ̀ inú rẹ̀, rí ẹni tó fi ránṣẹ́, àti ẹni tó gbà á.

Ìṣípò Owó Tí a dáàbò bò dà bí àpò ìwé tí a fi èdìdì dì. Iṣẹ́ ìfìwéránṣẹ́ ṣì ń fìdí rẹ̀ múlẹ̀ pé lẹ́tà gidi kan tó ní àmì ìsanwó gidi ti gba ọ̀nà rẹ̀ kọjá nínú ètò náà, kò sì sí ẹni tó lè ṣe irọ́ rẹ̀ tàbí fi lẹ́tà kan náà ránṣẹ́ lẹ́ẹ̀mejì. Ohun tó wà nínú àpò náà wà láàárín olùránṣẹ́ àti olùgbà.

Ohun pàtàkì ni pé Zcash jẹ́ kí o yan èyí tí o fẹ́ fi ránṣẹ́, fún Ìsanwó kọ̀ọ̀kan.

## Fífi Ìsanwó Tí a dáàbò bò Ránṣẹ́

Àwọn ojú ìbòjú pàtó yàtọ̀ síra láti Àpò Owó kan sí òmíràn, ṣùgbọ́n àwọn ìgbésẹ̀ náà jọra:

1. **Ṣàyẹ̀wò pé Àpò Owó rẹ ti ṣiṣẹ́ bá ìgbà mu** àti pé ó ní ìmúdójúìwọ̀n tuntun.
2. **Lẹ̀ tàbí ṣàyẹ̀wò Àdírẹ́sì olùgbà náà.** Àdírẹ́sì àpapọ̀ tàbí Àdírẹ́sì Tí a dáàbò bò máa ń pa Ìsanwó náà mọ́ ní ìkọ̀kọ̀. Àdírẹ́sì Gbangba máa ń sọ Ìsanwó náà di Ìsanwó yíyọ ààbò kúrò.
3. **Tẹ iye owó náà sí i** àti, tí o bá fẹ́, Ọ̀rọ̀ Ìfiránṣẹ́ tí a ṣe Ìṣàmìpamọ́ rẹ̀.
4. **Ṣàyẹ̀wò Owó Nẹ́tíwọ́ọ̀kì náà.** Àpò Owó náà ló máa yan án fún ọ.
5. **Fi ránṣẹ́**, lẹ́yìn náà wo ipò rẹ̀ títí tí Ìṣípò Owó náà yóò fi jẹ́rìí.

Fún Ìsanwó àkọ́kọ́ rẹ, fi iye díẹ̀ ránṣẹ́, kí o sì fìdí rẹ̀ múlẹ̀ pé ó ti dé kí o tó fi sí i.

## Owó Nẹ́tíwọ́ọ̀kì Zcash

Jẹ́ kí Àpò Owó rẹ ṣe ìṣirò Owó Nẹ́tíwọ́ọ̀kì, kí o sì ṣàyẹ̀wò rẹ̀ kí o tó fi ránṣẹ́. A máa ń san Owó Nẹ́tíwọ́ọ̀kì ní ZEC: **1 ZEC = 100,000,000 zatoshi**. Owó ìsanwó ní dọ́là US tún sinmi lórí oṣùwọ̀n pàṣípààrọ̀ ZEC.

### Ìdí tí Owó Nẹ́tíwọ́ọ̀kì àwọn Ìsanwó méjì fi lè yàtọ̀

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) máa ń ṣe ìṣirò Owó Nẹ́tíwọ́ọ̀kì àṣà láti inú **àwọn ìṣe ọgbọ́n**, dípò ìdá kan nínú iye tí a fi ránṣẹ́:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Àwọn ìṣe ọgbọ́n ń wọn àwọn èròjà Ìṣípò Owó. Fún àpẹẹrẹ, Ìṣípò Owó Orchard-nìkan máa ń lo iye àwọn ìṣe Orchard rẹ̀; Ìṣípò Owó Sapling-nìkan máa ń lo iye tó tóbi jù láàárín iye ìnáwó àti iye ìjáde rẹ̀. A máa ń kó àwọn ìdá àfikún láti onírúurú Púùlù jọ. Àwọn èròjà Gbangba máa ń lo ìṣirò tó dá lórí ìwọ̀n. Wo ZIP 317 fún ìlànà ìṣirò pípé, títí kan Ironwood àti Sprout àtijọ́.

Nítorí náà, lílo ọ̀pọ̀lọpọ̀ Ẹyọ-owó kéékèèké tí o gbà tàbí lílo ọ̀pọ̀ Púùlù lè ná owó ju Ìsanwó tó rọrùn tó ní iye kan náà lọ. Iye àwọn olùgbà nìkan kò tó láti ṣírò Owó Nẹ́tíwọ́ọ̀kì: owó àtúnpadà àti àfikún ìwọ̀n tún ní ipa.

Àwọn àpẹẹrẹ wọ̀nyí bẹ̀rẹ̀ pẹ̀lú iye ìṣe ọgbọ́n tí a ti ṣírò tẹ́lẹ̀:

| Àwọn ìṣe ọgbọ́n | Ní 5,000 zatoshi fún ìṣe kọ̀ọ̀kan | Ní 1,000 zatoshi fún ìṣe kọ̀ọ̀kan |
| --- | --- | --- |
| 2 | 10,000 zatoshi / 0.0001 ZEC | 2,000 zatoshi / 0.00002 ZEC |
| 3 | 15,000 zatoshi / 0.00015 ZEC | 3,000 zatoshi / 0.00003 ZEC |
| 10 | 50,000 zatoshi / 0.0005 ZEC | 10,000 zatoshi / 0.0001 ZEC |

### Owó Nẹ́tíwọ́ọ̀kì àfikún wo ló yẹ

**A ṣàyẹ̀wò ní 11 November 2026:** ZIP 317 ṣe àkójọ àtúnyẹ̀wò 2 àti [ZIP 2009](https://zips.z.cash/zip-2009) gẹ́gẹ́ bí àbá. Kí àtúnyẹ̀wò 2 tó bẹ̀rẹ̀ sí í ṣiṣẹ́, Owó Nẹ́tíwọ́ọ̀kì àfikún jẹ́ 5,000 zatoshi. Àtúnyẹ̀wò 2 sọ pé kí ó jẹ́ 1,000, èyí tó fúnni ní Owó Nẹ́tíwọ́ọ̀kì tó kéré jù ti 2,000 zatoshi dípò 10,000.

Àbá náà sọ pé gíga Mainnet **3,590,000**, tí a retí ní àyíká 19 November 2026, àti gíga Testnet **4,465,026** ni a ó lò. Àfojúsùn ọjọ́ kàlẹ́ńdà kì í ṣe ipò ìmúṣiṣẹ́. Fún Àpò Owó, gíga tó yẹ ni gíga Búlọ́ọ̀kù tí a retí pé a ó ti mining Ìṣípò Owó náà sínú rẹ̀; àwọn nódù máa ń lo gíga Búlọ́ọ̀kù tó kàn. Tún ṣàyẹ̀wò àwọn ìlànà tó sopọ̀ mọ́ ọn àti ìtọ́sọ́nà ìtújáde ti Àpò Owó rẹ bí ìmúṣiṣẹ́ ṣe ń yí padà.

Má ṣe fipá mú Owó Nẹ́tíwọ́ọ̀kì tó kéré sí i fúnra rẹ nítorí pé àbá tàbí ìtújáde sọfitiwia kan mẹ́nuba rẹ̀. ZIP 2009 béèrè pé kí àwọn nódù tú ìlànà ìfiranṣẹ́ tuntun jáde kí Àpò Owó tó gba Owó Nẹ́tíwọ́ọ̀kì náà; àwọn nódù tó ń lo àwọn pàrámítà àtijọ́ lè kọ̀ láti gbé Ìṣípò Owó tó ní Owó Nẹ́tíwọ́ọ̀kì kékeré lọ. Testnet àti Mainnet tún ní àwọn gíga ìmúṣiṣẹ́ tó yàtọ̀.

### Tí ìṣírò náà bá dà bíi pé kò tọ́

Ṣàyẹ̀wò pé Àpò Owó rẹ ní ìmúdójúìwọ̀n tuntun àti pé ó ti ṣiṣẹ́ bá ìgbà mu. Ṣe ìfiwéra Owó Nẹ́tíwọ́ọ̀kì rẹ̀ pẹ̀lú owó tí iṣẹ́ ìfiranṣẹ́ ń gba fún yiyọ owó lọ́tọ̀: owó tí iṣẹ́ kan bá sọ kì í ṣe ìlànà ìṣirò ZIP 317. Fún Ìsanwó tó ṣì ń dúró, tẹ̀lé [àwọn ìgbésẹ̀ ìtúnṣe ìṣòro ní ìsàlẹ̀](#troubleshooting-stuck-transactions) kí o tó tún ránṣẹ́.

ZIP 317 jẹ́ ìlànà Àpò Owó àti nódù, kì í ṣe òfin Ìfohùnṣọ̀kan tó béèrè pé kí Owó Nẹ́tíwọ́ọ̀kì pàtó yìí wà. Sísan Owó Nẹ́tíwọ́ọ̀kì àṣà máa ń mú kí ìbámu ìfiranṣẹ́ dára sí i; kò ṣe ìlérí pé a ó jẹ́rìí rẹ̀ ní àkókò kan pàtó.

## Ṣíṣe Àtúnṣe sí Ìṣípò Owó Tó Dì

Ìṣípò Owó Zcash kì í ṣe ìkẹyìn nítorí pé ó hàn nínú Àpò Owó rẹ. Ó máa ń di ìkẹyìn fún lílò déédéé lẹ́yìn tí a bá ti mining rẹ̀ sínú Búlọ́ọ̀kù kan tí ó sì ti ní iye ìjẹ́rìí tó tó fún ipò rẹ. Àwọn Pẹpẹ Pàṣípààrọ̀ àti iṣẹ́ lè béèrè fún ìjẹ́rìí tó pọ̀ ju èyí tí Àpò Owó máa ń fi hàn láìyí ètò padà lọ.

Ìparí jẹ́ **gíga Búlọ́ọ̀kù**, kì í ṣe ìkànsí àkókò tó dúró ṣinṣin. Fún Ìsanwó déédéé tó ní gíga ìparí tí kì í ṣe òdo, gíga yẹn ni Búlọ́ọ̀kù ìkẹyìn tí a lè fi Ìṣípò Owó náà sínú rẹ̀. Fún àpẹẹrẹ, a lè fi Ìsanwó tó parí ní gíga 3539 sínú Búlọ́ọ̀kù 3539; Búlọ́ọ̀kù 3540 ti pẹ́ jù. Gíga ìparí 0 túmọ̀ sí pé Ìsanwó déédéé kò ní ìparí. Wo [ZIP 203](https://zips.z.cash/zip-0203).

Àwọn àsìkò ìpinnu àkọ́kọ́ kì í ṣe àkókò ìparí tó kan gbogbo ènìyàn. ZIP 203 sọ pé kí ó jẹ́ Búlọ́ọ̀kù 40 lẹ́yìn Blossom, tó tó ìṣẹ́jú 50 ní ìfojúsùn àárín Búlọ́ọ̀kù ti ìṣẹ́jú-àáyá 75. Láti ìgbà tí NU7 ti bẹ̀rẹ̀ sí í ṣiṣẹ́ ní November 6, 2026 (Búlọ́ọ̀kù 3,543,405), ìfojúsùn àárín Búlọ́ọ̀kù jẹ́ ìṣẹ́jú-àáyá 25, ZIP 218 sì dábàá pé kí ìpinnu àkọ́kọ́ jẹ́ Búlọ́ọ̀kù 120, èyí tó ṣì tó ìṣẹ́jú 50 ([ZIP 218](https://zips.z.cash/zip-0218)). Ètò Àpò Owó àti bí wọ́n ṣe ṣe é lè yàtọ̀, àwọn àárín àkókò gidi ti àwọn Búlọ́ọ̀kù náà sì máa ń yí padà. Ṣàyẹ̀wò gíga ìparí Ìṣípò Owó pàtó náà dípò kí o máa ṣe àkókò fún fífi ránṣẹ́ lẹ́ẹ̀kan sí i.

Ìparí kò fagilé Ìsanwó tí a ti mining tẹ́lẹ̀, bẹ́ẹ̀ ni kò dá Ìṣípò Owó ìsanpadà sílẹ̀. Tí Ìṣípò Owó àkọ́kọ́ bá parí láìjẹ́ pé a ti mining rẹ̀, kò tíì parí lórí chain rárá. Àpò Owó rẹ lè nílò láti ṣiṣẹ́ bá ìgbà mu kí ó tó tún fi àwọn owó tó jẹ mọ́ ọn hàn gẹ́gẹ́ bí èyí tí o lè ná.

Lo àwòrán ìpinnu yìí kí o tó tún ránṣẹ́:

1. **Ǹjẹ́ Àpò Owó rẹ fi ID Ìṣípò Owó hàn?**
   - Tí kò bá fi hàn, ó ṣeé ṣe kí Àpò Owó náà kò tíì dá Ìṣípò Owó náà sílẹ̀ tàbí fi ránṣẹ́ sí nẹ́tíwọ́ọ̀kì. Ṣàyẹ̀wò ipò ìṣiṣẹ́ bá ìgbà mu, ìsopọ̀ Íńtánẹ́ẹ̀tì, ẹ̀yà Àpò Owó, àti ìfiránṣẹ́ àṣìṣe èyíkéyìí tó wà.
   - Tí ó bá fi hàn, ṣe ẹ̀dà ID Ìṣípò Owó náà, kí o sì tẹ̀síwájú.
2. **Ǹjẹ́ a ti jẹ́rìí Ìṣípò Owó náà sínú Búlọ́ọ̀kù kan?**
   - Tí bẹ́ẹ̀ bá rí, dúró de iye ìjẹ́rìí tí Àpò Owó rẹ, Pẹpẹ Pàṣípààrọ̀, oníṣòwò, tàbí iṣẹ́ béèrè fún.
   - Tí bẹ́ẹ̀ kò bá rí, tẹ̀síwájú.
3. **Ǹjẹ́ Ìṣípò Owó tí a kò tíì mining ti kọjá gíga ìparí rẹ̀ tí kì í ṣe òdo?**
   - Tí kò bá tíì kọjá, má ṣe tún Ìsanwó kan náà ránṣẹ́ fúnra rẹ. A ṣì lè jẹ́rìí Ìṣípò Owó àkọ́kọ́ náà.
   - Tí ó bá ti kọjá, jẹ́ kí Àpò Owó náà ṣiṣẹ́ bá ìgbà mu, kí o sì fìdí rẹ̀ múlẹ̀ pé a kò mining Ìṣípò Owó àkọ́kọ́ náà ní gíga yẹn tàbí ṣáájú rẹ̀. Lẹ́yìn náà, tẹ̀lé ìtọ́sọ́nà Àpò Owó láti ṣẹ̀dá èyí tí yóò rọ́pò rẹ̀ bí ó bá pọndandan.
4. **Ǹjẹ́ Ìṣípò Owó náà hàn lórí olupin kan tàbí olùwádìí, ṣùgbọ́n kò hàn lórí òmíràn?**
   - Ka èyí sí ìṣòro ìríran nẹ́tíwọ́ọ̀kì, kì í ṣe proof pé Ìṣípò Owó náà kùnà. Àwọn nódù ọ̀tọ̀ọ̀tọ̀ lè ní ojú ìwòye mempool tó yàtọ̀.
   - Dúró, tún Àpò Owó rẹ ṣiṣẹ́ bá ìgbà mu, tàbí yí padà sí olupin míì tí o gbẹ́kẹ̀lé bí Àpò Owó rẹ bá ṣe àtìlẹ́yìn fún un.
5. **Ǹjẹ́ Ìṣípò Owó náà pòórá lẹ́yìn tí ó ti hàn pé a ti jẹ́rìí rẹ̀?**
   - Ìṣètò chain padà fún ìgbà díẹ̀ lè mú kí Ìṣípò Owó kan kúrò fún ìgbà díẹ̀ nínú chain tó dára jù.
   - Dúró de àwọn Búlọ́ọ̀kù sí i. Tí Ìṣípò Owó náà bá tún hàn, máa dúró de ìjẹ́rìí. Tí kò bá tún hàn tí ó sì parí lẹ́yìn náà, ṣẹ̀dá Ìṣípò Owó tuntun.
6. **Ǹjẹ́ Àpò Owó náà ń sọ fún ọ pé kí o tún ránṣẹ́?**
   - Tẹ̀lé ìtọ́sọ́nà tuntun ti Àpò Owó náà lẹ́yìn tí o bá ti ṣàyẹ̀wò pé Ìṣípò Owó tó kọ́kọ́ wà ti parí, kùnà, tàbí kò wúlò mọ́.
   - Tí o kò bá dá ọ lójú, béèrè lọ́wọ́ ẹ̀ka ìrànlọ́wọ́ kí o tó tún ránṣẹ́.

## Tó Ń Dúró, Tó Parí, Tí A Sọ Tọ̀, àti Tí Chain Ń Ṣètò Padà

- **Tó ń dúró** túmọ̀ sí pé a ti ṣẹ̀dá tàbí fi Ìṣípò Owó náà ránṣẹ́ sí nẹ́tíwọ́ọ̀kì, ṣùgbọ́n a kò tíì mining rẹ̀ sínú Búlọ́ọ̀kù kan.
- **Tó parí** túmọ̀ sí pé gíga ìparí Ìṣípò Owó náà ti kọjá. Lábẹ́ ZIP 203, a kò lè mining Ìṣípò Owó tó ní gíga ìparí lẹ́yìn gíga yẹn.
- **Tí a sọ tọ̀** túmọ̀ sí pé ọ̀kan tàbí jù bẹ́ẹ̀ lọ nínú àwọn nódù kò tún pa Ìṣípò Owó náà mọ́ nínú mempool wọn. Èyí lè ṣẹlẹ̀ nítorí ìparí, Owó Nẹ́tíwọ́ọ̀kì tó kéré, ìlànà mempool, ìwà nígbà tí a bá tún bẹ̀rẹ̀, tàbí ìyàtọ̀ nínú ìfiranṣẹ́.
- **Tí chain bá ṣètò padà** túmọ̀ sí pé Búlọ́ọ̀kù kan tó ti ní Ìṣípò Owó náà nínú rẹ̀ tẹ́lẹ̀ kò tún jẹ́ apá chain tó dára jù. A lè mining Ìṣípò Owó náà lẹ́ẹ̀kansi lẹ́yìn náà, tàbí ó lè padà sí ipò dídúró tí ó bá ṣì wúlò.

## Ìgbà Tí O Kò Yẹ Kí O Tún Ránṣẹ́

Má ṣe tún ránṣẹ́ lẹ́sẹ̀kẹsẹ̀ nítorí pé Ìṣípò Owó kan ṣì ń dúró, ń lọ lọ́ra, tàbí kò hàn lórí olùwádìí kan. Títún ránṣẹ́ ní kùtùkùtù jù lè dá ìdàrúdàpọ̀ sílẹ̀, ó sì lè fa ewu sísan lẹ́ẹ̀mejì, ó sinmi lórí bí Àpò Owó náà ṣe dá Ìsanwó tuntun náà sílẹ̀.

Dúró tàbí kọ́kọ́ gba ìrànlọ́wọ́ nígbà tí:

- Ìṣípò Owó náà ní ID Ìṣípò Owó, tí kò sì tíì parí.
- Olupin kan fi hàn, ṣùgbọ́n òmíràn kò fi hàn.
- A ti mining rẹ̀ láìpẹ́ yìí, ṣùgbọ́n ó pàdánù ìjẹ́rìí lẹ́yìn ìṣètò chain padà tó ṣeé ṣe.
- Iṣẹ́ olùgbà náà kò tíì parí kíkà ìjẹ́rìí.
- Àpò Owó rẹ ṣì ń ṣiṣẹ́ bá ìgbà mu.

Ó sábà máa ń dára jù láti tún ránṣẹ́ lẹ́yìn tí Àpò Owó bá ti fi hàn kedere pé Ìṣípò Owó náà ti parí tàbí kùnà, tàbí lẹ́yìn tí ẹ̀ka ìrànlọ́wọ́ bá fìdí rẹ̀ múlẹ̀ pé a kò lè jẹ́rìí Ìṣípò Owó àkọ́kọ́ náà.

## Àwọn Àyẹ̀wò Tí Kò Ba Àṣírí Jẹ́

O lè ṣàyẹ̀wò ipò ìpìlẹ̀ Ìṣípò Owó láìfi ìsọfúnni tó pọ̀ ju bó ṣe pọndandan hàn:

- Ṣàyẹ̀wò bóyá Àpò Owó rẹ ti ṣiṣẹ́ bá ìgbà mu pátápátá.
- Ṣàyẹ̀wò bóyá ohun èlò Àpò Owó náà ní ìmúdójúìwọ̀n tuntun.
- Ṣàyẹ̀wò bóyá Ìṣípò Owó náà ní ID Ìṣípò Owó.
- Ṣàyẹ̀wò bóyá a ti jẹ́rìí Ìṣípò Owó náà, ó ń dúró, ó ti parí, tàbí ó kùnà.
- Ṣàyẹ̀wò gíga Búlọ́ọ̀kù lọ́wọ́lọ́wọ́, kí o sì fi wé gíga ìparí Ìṣípò Owó náà bí Àpò Owó rẹ bá fi í hàn.
- Fún Ìṣípò Owó Gbangba, olùwádìí Búlọ́ọ̀kù lè fi Ìṣípò Owó gbangba, àwọn Àdírẹ́sì, iye owó, àti ìjẹ́rìí hàn.
- Fún Ìṣípò Owó Tí a dáàbò bò, olùwádìí Búlọ́ọ̀kù lè fi hàn pé Ìṣípò Owó kan wà, ṣùgbọ́n kò lè fi kúlẹ̀kúlẹ̀ olùránṣẹ́, olùgbà, iye owó, tàbí Ọ̀rọ̀ Ìfiránṣẹ́ Tí a dáàbò bò hàn.

## Ohun Tí O Kò Yẹ Kí O Pín Ní Gbangba

Má ṣe fi àwọn nǹkan wọ̀nyí ránṣẹ́ sínú ìbánisọ̀rọ̀ gbogbogbò, lórí ayélujára àjọlò, tàbí sí ibi tí a ti ń tọpinpin àwọn ìṣòro:

- Ọ̀rọ̀ Ìmúpadàbọ̀ tàbí ọ̀rọ̀ ìmúpadàbọ̀ àpò
- spending key, kọ́kọ́rọ́ àṣírí, tàbí àfẹnusọ Àpò Owó
- Full Viewing Key
- Àwòrán ojú ìbòjú tó ń fi ìwọ̀ntúnwọ̀nsì owó, Àdírẹ́sì pípé, Ọ̀rọ̀ Ìfiránṣẹ́, àwọn kódù QR, tàbí kúlẹ̀kúlẹ̀ àkáǹtì Pẹpẹ Pàṣípààrọ̀ hàn
- Ìwé ìdánimọ̀ ara ẹni tàbí àkọsílẹ̀ ìmúpadàbọ̀ àkáǹtì

ID Ìṣípò Owó jẹ́ ti gbogbo ènìyàn lórí chain, ṣùgbọ́n ó ṣì lè so ìbéèrè ìrànlọ́wọ́ rẹ mọ́ ìdánimọ̀ rẹ. Tí Àṣírí bá ṣe pàtàkì, pín in pẹ̀lú ikanni ìrànlọ́wọ́ tí o gbẹ́kẹ̀lé nìkan.

## Ohun Tí Àwọn Ẹgbẹ́ Ìrànlọ́wọ́ Nílò

Nígbà tí o bá ń béèrè ìrànlọ́wọ́ lọ́wọ́ ẹ̀ka ìrànlọ́wọ́ Àpò Owó, Pẹpẹ Pàṣípààrọ̀, tàbí iṣẹ́, pín ìsọfúnni tó kéré jù tí yóò wúlò:

- Orúkọ Àpò Owó tàbí iṣẹ́
- Ẹ̀yà ohun èlò àti ètò ìṣiṣẹ́
- Bóyá Ìṣípò Owó náà jẹ́ Tí a dáàbò bò, Gbangba, tàbí láàárín Àdírẹ́sì Tí a dáàbò bò àti Gbangba
- ID Ìṣípò Owó, tí o bá fẹ́ pín in
- Àkókò tí o fojú díwọ̀n pé o fi ránṣẹ́
- Bóyá Àpò Owó náà ti ṣiṣẹ́ bá ìgbà mu pátápátá
- Ipò lọ́wọ́lọ́wọ́ tí Àpò Owó náà fi hàn
- Ìfiránṣẹ́ àṣìṣe náà gẹ́gẹ́ bí ó ṣe rí, lẹ́yìn tí o bá ti yọ dátà àṣírí kúrò
- Àwòrán ojú ìbòjú tí a ti fi ìwọ̀ntúnwọ̀nsì owó, Àdírẹ́sì, Ọ̀rọ̀ Ìfiránṣẹ́, àti kúlẹ̀kúlẹ̀ àkáǹtì pamọ́

Àwọn ẹgbẹ́ ìrànlọ́wọ́ kò nílò Ọ̀rọ̀ Ìmúpadàbọ̀, spending key, kọ́kọ́rọ́ àṣírí, tàbí Full Viewing Key rẹ.

## Àṣìṣe Tó Ń Ṣẹlẹ̀ Lọ́pọ̀lọpọ̀

- **Rírò pé gbogbo Àpò Owó tó ṣe àkójọ ZEC lè fi ránṣẹ́ ní ìkọ̀kọ̀.** Ọ̀pọ̀ Àpò Owó tó ń ṣe àtìlẹ́yìn fún owó onírúurú ń ṣe àtìlẹ́yìn fún apá Gbangba ti Zcash nìkan. Ṣàyẹ̀wò àwọn Púùlù tí Àpò Owó náà ṣe àtìlẹ́yìn fún kí o tó gbẹ́kẹ̀ lé e fún Àṣírí. Ojú-ìwé [Àwọn Àpò Owó](https://zechub.wiki/using-zcash/wallets) ṣe àkójọ èyí fún àṣàyàn kọ̀ọ̀kan.
- **Yíyọ owó sí Àdírẹ́sì Gbangba àti fífi àwọn owó náà sílẹ̀ níbẹ̀.** Yíyọ owó náà fúnra rẹ̀ máa ń hàn ní gbangba, gbogbo ìṣípò owó tó tẹ̀ lé e láti Àdírẹ́sì náà náà sì máa ń hàn ní gbangba. Dáàbò bo àwọn owó náà lẹ́yìn tí wọ́n bá dé.
- **Rírò pé Àṣírí jẹ́ nǹkan tí o máa ń tan sí i lẹ́ẹ̀kan ṣoṣo.** Gbogbo Ìṣípò Owó jẹ́ àṣàyàn ọ̀tọ̀. Fífi owó ránṣẹ́ Tí a dáàbò bò lónìí kò lè pa Ìsanwó Gbangba tí o ṣe lọ́sẹ̀ tó kọjá rẹ́.
- **Títún Àdírẹ́sì Gbangba kan náà lò fún ohun gbogbo.** Nítorí pé gbogbo ìṣe Gbangba máa ń hàn títí láé, lílo Àdírẹ́sì kan náà léraléra máa ń so àwọn Ìsanwó tí kò yẹ kí wọ́n ní ìbáṣepọ̀ pọ̀ díẹ̀díẹ̀.
- **Ríránṣẹ́ pẹ̀lú Owó Nẹ́tíwọ́ọ̀kì àkọ́kọ́ tí kò ní ìmúdójúìwọ̀n tuntun.** Àwọn Àpò Owó tí kò tíì gba ZIP 317 lè ṣì fi Owó Nẹ́tíwọ́ọ̀kì àtijọ́ tí kò yí padà ránṣẹ́, èyí sì lè mú kí Ìṣípò Owó kan dúró láìjẹ́rìí.
- **Títún ránṣẹ́ kí Ìṣípò Owó tó parí.** A ṣì lè jẹ́rìí Ìṣípò Owó tó ń dúró títí yóò fi parí. Ṣàyẹ̀wò ipò ìparí kí o tó dá Ìsanwó mìíràn sílẹ̀.

## Àkíyèsí

Jọ̀wọ́ ṣàkíyèsí pé ọ̀nà tó léwu kéré jù láti lo ZEC ni lílo Ìṣípò Owó Tí a dáàbò bò ní gbogbo ìgbà tí olùránṣẹ́, olùgbà, Àpò Owó, àti iṣẹ́ bá ṣe àtìlẹ́yìn fún wọn. Àwọn Àpò Owó àti Pẹpẹ Pàṣípààrọ̀ kan ṣe àtìlẹ́yìn fún [Àdírẹ́sì àpapọ̀](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), èyí tó lè so onírúurú irú olùgbà Zcash pọ̀ sínú Àdírẹ́sì kan.

## Àwọn Ohun Èlò Ìtọ́kasí

- [ZIP 203: Ìparí Ìṣípò Owó](https://zips.z.cash/zip-0203)
- [ZIP 317: Ọ̀nà Ìṣirò Owó Ìfiranṣẹ́ Gẹ́gẹ́ Bí Ìpín](https://zips.z.cash/zip-0317)
- [Zcash ZIP](https://zips.z.cash/)

## Àwọn Ojú-ìwé Tó Jọ Mọ́ Ọ́n

- [Àwọn Àpò Owó](/using-zcash/wallets) - àwọn Àpò Owó wo ló ṣe àtìlẹ́yìn fún fífi owó Tí a dáàbò bò ránṣẹ́, àti èwo ló ń ṣe àtìlẹ́yìn fún Gbangba nìkan
- [Àwọn ìfihàn kúlẹ̀kúlẹ̀ Ìsanwó](/zcash-tech/payment-disclosures) - bí olùránṣẹ́ ṣe lè fi kúlẹ̀kúlẹ̀ kan pàtó ti Ìsanwó kan Tí a dáàbò bò hàn
- [Àwọn Púùlù Tí a dáàbò bò](/using-zcash/shielded-pools) - Sapling àti Orchard, àwọn Púùlù tí àwọn owó Tí a dáàbò bò rẹ wà nínú wọn
- [Àwọn Ọ̀rọ̀ Ìfiránṣẹ́](/using-zcash/memos) - àwọn ìfiránṣẹ́ tí a ṣe Ìṣàmìpamọ́ wọn, tí a lè fi ránṣẹ́ papọ̀ mọ́ Ìṣípò Owó Tí a dáàbò bò
- [Àwọn Àdírẹ́sì Pẹpẹ Pàṣípààrọ̀ Gbangba](/using-zcash/transparent-exchange-addresses) - Àwọn Àdírẹ́sì TEX àti ìdí tí àwọn Pẹpẹ Pàṣípààrọ̀ fi ń lò wọ́n
- [Àwọn Pẹpẹ Pàṣípààrọ̀ Olùtọ́jú](/using-zcash/custodial-exchanges) - àwọn Pẹpẹ Pàṣípààrọ̀ wo ló ṣe àtìlẹ́yìn fún yiyọ owó Tí a dáàbò bò

## ZEC sí Olùyípadà ZAT
