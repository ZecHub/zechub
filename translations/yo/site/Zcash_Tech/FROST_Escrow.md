<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Escrow.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# FROST Ìpamọ́ Owó 2-of-3

Ìpamọ́ owó jẹ́ kí ènìyàn méjì tí wọn kò gbẹ́kẹ̀ lé ara wọn ṣòwò: a máa ti owó olùrà mọ́lẹ̀ títí tí àdéhùn yóò fi parí, ẹni kẹta tí kò ṣe ojúsàájú sì yanjú àríyànjiyàn. Pẹ̀lú [FROST](FROST.md), èyí ń ṣiṣẹ́ lórí Zcash gẹ́gẹ́ bí Ìṣípò Owó Tí a dáàbò bò déédéé.

## Ìṣètò náà

Olùrà, olùtà àti adájọ́ ṣẹ̀dá ẹgbẹ́ FROST pẹ̀lú ààlà (threshold) ti 2 nínú 3. Ẹnì kọ̀ọ̀kan ní ìpín kan nínú kọ́kọ́rọ́ àṣẹ ìnáwó; kò sí ẹni tó ní kọ́kọ́rọ́ náà lápapọ̀. Àdírẹ́sì ẹgbẹ́ náà jẹ́ àdírẹ́sì Tí a dáàbò bò déédéé, àwọn owó tuntun tí a fi ránṣẹ́ sí ibẹ̀ sì máa ń wọ inú Púùlù [Ironwood](Ironwood.md), èyí tó ti ń ṣiṣẹ́ láti NU6.3. Púùlù Orchard kò gba iye tuntun mọ́ ([ZIP 258](https://zips.z.cash/zip-0258)). Olùrà náà san owó sínú àdírẹ́sì náà láti inú Àpò Owó tó ń ṣe àtìlẹ́yìn fún Ironwood.

FROST pín kọ́kọ́rọ́ tó fúnni ní àṣẹ láti ná owó nìkan ([ZIP 312](https://zips.z.cash/zip-0312)). A kò pín àwọn apá kọ́kọ́rọ́ mìíràn tó wà lẹ́yìn àdírẹ́sì náà, `nk` àti `rivk`. [ZIP 2005](https://zips.z.cash/zip-2005) jẹ́ kí ẹgbẹ́ náà fohùn ṣọ̀kan ní ìkọ̀kọ̀ lórí àṣírí `sk` kan, kí wọ́n sì yọ àwọn náà jáde láti inú rẹ̀; èyí tún ń pa ọ̀nà ìmúpadàbọ̀sípò oníṣákùántọ́ọ̀mù ti Ironwood mọ́. Nítorí náà, gbogbo ọmọ ẹgbẹ́, títí kan adájọ́, ní kọ́kọ́rọ́ àfihàn gbogbo Àpò Owó náà.

Lo ẹgbẹ́ àti àdírẹ́sì tuntun fún gbogbo àdéhùn, kí ìpín àti viewing key rẹ̀ lè ṣípayá tàbí gbé àdéhùn kan ṣoṣo lọ.

## Ọ̀nà mẹ́ta láti pín owó

| Ọ̀ràn | Ta ni ó fọwọ́ sí | Àbájáde |
|---|---|---|
| Àdéhùn lọ dáadáa | olùrà + olùtajà | a san owó fún olùtajà; kò sí àní nílò kí adájọ́ fọwọ́ sí i |
| Àríyànjiyàn, olùtajà kò mú ohun tí ó ṣèlérí wá | olùrà + adájọ́ | a dá owó padà fún olùrà |
| Àríyànjiyàn, a fi ẹ̀rí hàn pé wọ́n mú ohun tí wọ́n ṣèlérí wá | olùtajà + adájọ́ | a san owó fún olùtajà |

Kò sí ẹnì kan ṣoṣo tó lè gbé owó náà lọ fúnra rẹ̀, títí kan adájọ́.

## Ohun tí ẹnì kọ̀ọ̀kan rí

- **Olùrà àti olùtajà:** pẹ̀lú kọ́kọ́rọ́ àfihàn gbogbo Àpò Owó ìpamọ́ náà, wọ́n rí owó ìfipamọ́, Ọ̀rọ̀ Ìfiránṣẹ́ èyíkéyìí tó wà lórí rẹ̀, ìwọ̀ntúnwọ̀nsì àti owó tí a san jáde. Wọ́n tún rí Ìṣípò Owó (PCZT) tí a ní kí wọ́n fọwọ́ sí.
- **Adájọ́:** ohun kan náà. Viewing key rẹ̀ fi owó ìfipamọ́, Ọ̀rọ̀ Ìfiránṣẹ́ èyíkéyìí, ìwọ̀ntúnwọ̀nsì àti owó tí a san jáde hàn, kódà tí kò bá sí àríyànjiyàn. Tí àríyànjiyàn bá wáyé, ó tún rí ẹ̀rí tí àwọn ẹni náà yàn láti fi ránṣẹ́. Kò rí ohunkóhun nípa àwọn owó mìíràn ti àwọn ẹni náà, nítorí pé àdírẹ́sì ìpamọ́ náà jẹ́ tuntun, a sì lò ó fún àdéhùn kan ṣoṣo.
- **Chain:** ìfipamọ́ owó Tí a dáàbò bò kan àti ìsanwó Tí a dáàbò bò kan. Àmì-ìfọwọ́sí FROST máa ń jẹ́rìí gẹ́gẹ́ bí Àmì-ìfọwọ́sí Kíríptógíràfì àṣẹ ná-owó ti olùfọwọ́sí kan ṣoṣo, nítorí náà chain kò fi hàn pé ìpamọ́ owó ni tàbí pé àríyànjiyàn wáyé. Tí olùrà bá san láti inú owó Orchard, iye tó kọjá lọ sí Ironwood jẹ́ gbangba ([ZIP 318](https://zips.z.cash/zip-0318), àkójọ àkọ́kọ́; [ZecHub: Ironwood](Ironwood.md)).

## Nígbà tí adájọ́ bá fọwọ́ sí i

Kìkì lẹ́yìn àríyànjiyàn, àti kìkì ìsanwó tí ó ṣe ìpinnu lórí rẹ̀. Kí olùfọwọ́sí tó tú ìpín rẹ̀ sílẹ̀, olùfọwọ́sí tó ṣọ́ra máa ń ṣàyẹ̀wò Ìṣípò Owó náà fúnra rẹ̀, kì í ṣe àmì hash tí a ní kí ó fọwọ́ sí nìkan:

1. Ó tún ṣírò sighash láti inú PCZT, ó sì ń fọwọ́ sí àmì hash yẹn nìkan. ZIP 312 béèrè pé kí àwọn olùfọwọ́sí ṣàyẹ̀wò pé àmì hash náà bá Ìṣípò Owó náà mu.
2. Àdírẹ́sì tí a fohùn ṣọ̀kan lé lórí gba iye tí a fohùn ṣọ̀kan gangan.
3. Owó Nẹ́tíwọ́ọ̀kì jẹ́ owó ìṣípò àṣà [ZIP 317](https://zips.z.cash/zip-0317) fún Ìṣípò Owó yìí.
4. Gbogbo Ẹyọ-owó tí a ná jẹ́ ti àdírẹ́sì ìpamọ́ náà.
5. Kò sí àbájáde mìíràn, àyàfi owó ìyípadà tí a dá padà sí àdírẹ́sì ìpamọ́ náà.
6. Ìṣípò Owó náà ní gíga ìparí, kí Ìṣípò Owó tí a fọwọ́ sí tí a kò bá mining rẹ̀ lè dẹ́kun jíjẹ́ ohun tó bófin mu.

Ó kọ gbogbo ohun mìíràn. Zcash Foundation’s `frost-client` kàn ń fi ọ̀rọ̀ hex-encoded tí olùfọwọ́sí yóò fọwọ́ sí hàn ([source](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/frost-client/src/participant/comms/http.rs#L313-L327)), nítorí náà àwọn àyẹ̀wò wọ̀nyí nílò irinṣẹ́ kan tó lè ka PCZT.

Gẹ́gẹ́ bí àṣàyàn, adájọ́ lè fọwọ́ sí ìpinnu rẹ̀ (ta ni yóò gba owó, iye mélòó, àti ìdí) kí ó sì fi ránṣẹ́ sí olùrà àti olùtajà nìkan. Tí Ọ̀rọ̀ Ìfiránṣẹ́ ìsanwó bá ní àmì hash ìpinnu náà, ẹni tó ṣẹ́gun lè so ìpinnu náà mọ́ Ìṣípò Owó náà lẹ́yìn náà. Kíkọ ìpinnu náà jáde kì í ṣe ohun tí a máa ń ṣe déédéé, nítorí pé ìpinnu tó hàn gbangba yóò fi hàn pé àríyànjiyàn wáyé.

## Ààlà tó yẹ kí o mọ̀

- **Ìdìtẹ̀:** olùfọwọ́sí méjì èyíkéyìí lè fi owó náà ránṣẹ́ sí ibikíbi. Adájọ́ pẹ̀lú ọ̀kan lára àwọn ẹni náà lè tàn ẹni kejì jẹ. Yan adájọ́ tó ní ohun tó lè pàdánù, kí o sì pa iye owó àdéhùn mọ́ ní ìwọ̀n tó bá ìgbẹ́kẹ̀lé yẹn mu.
- **Ìdásílẹ̀ kọ́kọ́rọ́:** lo ìdásílẹ̀ kọ́kọ́rọ́ pínpín (DKG) níbi tó bá ṣeé ṣe. Tí olùpínpín tó ṣeé gbẹ́kẹ̀ lé bá wà, ó máa rí gbogbo ìpín.
- **Lílo iṣẹ́:** tí ènìyàn méjì bá pòórá, owó náà máa di mọ́lẹ̀. Ẹyọ-owó Tí a dáàbò bò kò ní scripts, nítorí náà kò sí ìsanpadà timelock, bíi “lẹ́yìn Búlọ́ọ̀kù N, olùrà nìkan ló lè ná owó”. Gíga ìparí Ìṣípò Owó kan ([ZIP 203](https://zips.z.cash/zip-0203)) kàn sọ Ìṣípò Owó tí a kò mining di ohun tí kò bófin mu lẹ́yìn gíga yẹn; kò dá owó padà rárá. Lock time náà kò ràn án lọ́wọ́: ó so mọ́ ọn nípasẹ̀ àwọn nọ́ńbà sequence ti àwọn ohun tí a fi sínú Ìṣípò Owó gbangba, nítorí náà Ìṣípò Owó tí kò ní ohun ìwọlé gbangba jẹ́ ìkẹyìn láìka lock time rẹ̀ sí (wo `IsFinalTx` nínú [zcashd](https://github.com/zcash/zcash/blob/558f686599586f55def3db86955d74d3be44605e/src/main.cpp#L770-L780) àti `Transaction::lock_time` nínú [Zebra](https://github.com/ZcashFoundation/zebra/blob/58c61ad3d97d9a3f31a6201a848ec58e3e9cf1d9/zebra-chain/src/transaction.rs#L133-L152)).
- **Àwọn àfúnpamọ́:** olúkúlùkù ẹni náà máa ń ṣe àfúnpamọ́ ìpín kọ́kọ́rọ́ rẹ̀, àkójọpọ̀ kọ́kọ́rọ́ gbogbogbò ti ẹgbẹ́ náà, àti ohun èlò viewing key: `sk` lábẹ́ ZIP 2005, tàbí ó kéré tán kọ́kọ́rọ́ àfihàn gbogbo (`ak`, `nk`, `rivk`). Àkójọpọ̀ kọ́kọ́rọ́ gbogbogbò náà ní kọ́kọ́rọ́ ẹgbẹ́ àti àwọn ìpín ìjẹ́rìí ti àwọn olùfọwọ́sí nìkan. A kò lè tún `nk` àti `rivk` ṣe láti inú rẹ̀, bí wọn kò bá sì sí, kò sí ẹni tó lè rí tàbí ná àwọn Ẹyọ-owó ìpamọ́ náà. Kọ́kọ́rọ́ àfihàn gbogbo tó láti rí àti ná àwọn Ẹyọ-owó náà lónìí, ṣùgbọ́n kò pa ọ̀nà ìmúpadàbọ̀sípò oníṣákùántọ́ọ̀mù ZIP 2005 mọ́, èyí tó nílò `sk` (tàbí `qsk`). Níbi tí viewing key ti wá láti `zcash-sign` (gẹ́gẹ́ bí ó ti rí nínú àfihàn predgeAI tó wà ní ìsàlẹ̀), a kò lè tún un ṣírò láti inú kọ́kọ́rọ́ ẹgbẹ́, nítorí náà ṣe àfúnpamọ́ rẹ̀. Títún ìpín kọ́kọ́rọ́ ṣe jẹ́ ẹ̀yà kan nínú àwọn ibi ìkàwé Zcash Foundation’s FROST, kì í ṣe ti àwọn irinṣẹ́ command-line: `frost-core` ní [ìlànà àtúnṣe ìpín](https://docs.rs/frost-core/latest/frost_core/keys/repairable/index.html) kan tí àwọn olùfọwọ́sí méjì ti ń ran ẹni kẹta lọ́wọ́ láti tún ìpín tó sọnù ṣe, àti RedPallas ciphersuite inú `reddsa` tí àwọn irinṣẹ́ náà ń lò ń ṣí ẹ̀yà yẹn síta ([`repairable`](https://github.com/ZcashFoundation/reddsa/blob/ed49e9ca0699a6450f6d4a9fe62ff168f5ea1ead/src/frost/redpallas/keys/repairable.rs)). `frost-client` àti `zcash-sign` kò ní àṣẹ fún un. Sísọnù ìpín méjì túmọ̀ sí sísọnù owó náà.

## Àwọn ìmúlò

- **[Zcash Foundation FROST irinṣẹ́](https://github.com/ZcashFoundation/frost-tools)** (MIT tàbí Apache-2.0): àwọn irinṣẹ́ command-line àfihàn: `frost-client` fún ìdásílẹ̀ kọ́kọ́rọ́ àti fífi àmì sí, `frostd` láti gbé àwọn ìfiránṣẹ́ lọ láàárín àwọn olùkópa, àti `zcash-sign` láti fi àmì-ìfọwọ́sí FROST kan kún Orchard tàbí Ironwood PCZT. Fífi àmì sí Ironwood (v6) ni a fi kún un nínú [frost-tools#593](https://github.com/ZcashFoundation/frost-tools/pull/593). Lórí nẹ́tíwọ́ọ̀kì tí NU7 ti ṣiṣẹ́, bíi testnet òde òní, `zcash-sign` láti inú `main` ([53df99c](https://github.com/ZcashFoundation/frost-tools/commit/53df99c2bd61f7cb60a0d1f634822a76be3799cf)) kò lè fọwọ́ sí: àwọn dependencies tí a so mọ́ ẹ̀yà rẹ̀ kò mọ̀ nípa consensus branch id NU7 ([frost-tools#614](https://github.com/ZcashFoundation/frost-tools/issues/614)). Àfihàn predgeAI tó wà ní ìsàlẹ̀ ń fọwọ́ sí lórí testnet pẹ̀lú commit yẹn àti [àtúnṣe agbègbè](https://github.com/predgeAI/zcash-escrow/blob/21584577a61b7a23377f4e744059e265f69bcb43/scripts/zcash-sign-nu7.patch) kan tó gbé e sí àtúnyẹ̀wò librustzcash tí `zcash-devtool` ń lò (`eb38d7a`). `sign` nìkan ló ń ṣiṣẹ́ nínú build yẹn, nítorí náà àwọn kọ́kọ́rọ́ rẹ̀ ṣì wá láti inú `zcash-sign` tí a kò túnṣe. Àkíyèsí: ìdásílẹ̀ kọ́kọ́rọ́ òde òní ti `zcash-sign` kì í ṣe àwọn kọ́kọ́rọ́ ZIP 2005 (`use_qsk`), nítorí náà àwọn Ẹyọ-owó tí a bá gbà pẹ̀lú àwọn kọ́kọ́rọ́ wọ̀nyí pàdánù ọ̀nà ìmúpadàbọ̀sípò oníṣákùántọ́ọ̀mù: ó ń kọ́ viewing key pẹ̀lú àkọ́lé Orchard’s [`from_sk_ak_incompatible_with_quantum_recoverability_and_will_be_removed`](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/zcash-sign/src/generate.rs#L22) (wo [frost-tools#591](https://github.com/ZcashFoundation/frost-tools/issues/591)).
- **[frost-zec](https://github.com/OpenPGP-Wallet/frost-zec)** (MIT): olùfọwọ́sí àfọwọ́ṣe FROST 2-of-3 fún Ironwood pẹ̀lú àwọn kọ́kọ́rọ́ ZIP 2005 àti alábáṣiṣẹ́fọwọ́sí kan tó ń ṣàyẹ̀wò PCZT fúnra rẹ̀. Ó ní [àpèjúwe ìlànà QR àkójọ àkọ́kọ́](https://github.com/OpenPGP-Wallet/frost-zec/blob/master/docs/spec.md) (tí a bẹ̀rẹ̀ nínú [58eb440](https://github.com/OpenPGP-Wallet/frost-zec/commit/58eb44051cdf367f3368cb43642cb71aebcecfd7)) àti [àwọn ọ̀ràn àyẹ̀wò ìfọwọ́kan](https://github.com/OpenPGP-Wallet/frost-zec/tree/master/vectors/tamper) (tí a fi kún un nínú [8365924](https://github.com/OpenPGP-Wallet/frost-zec/commit/8365924fc23074f2aa8b05f60dde5b1af04fb9e9)): ọ̀nà àkójọ àkọ́kọ́ kan tí àwọn alábáṣiṣẹ́fọwọ́sí mìíràn lè gba láti dán wò pé wọ́n kọ PCZT tí a fọwọ́ kàn. Títí di báyìí, àwọn ọ̀ràn tirẹ̀ ti frost-zec nìkan ni a ti da pọ̀ mọ́ ọn. Àfọwọ́ṣe: a tọ́jú àwọn ìpín kọ́kọ́rọ́ àti `sk` láìsí ìpamọ́, nítorí náà iye kékeré nìkan ni kí a lò. Ìfihàn: Khadim ló kọ frost-zec, ó sì ń tọ́jú rẹ̀ (OpenPGP-Wallet). Predge, tó ń ṣiṣẹ́ àfihàn predgeAI tó wà ní ìsàlẹ̀, kì í ṣe olùkọ̀wé rẹ̀; olùkọ̀wé rẹ̀ dárúkọ Predge gẹ́gẹ́ bí olùtọ́jú fún àwọn ọ̀ràn àyẹ̀wò ìfọwọ́kan ([frost-zec#7](https://github.com/OpenPGP-Wallet/frost-zec/issues/7)), Predge sì ń pèsè ọ̀ràn kan fún wọn.
- **[predgeAI/zcash-escrow](https://github.com/predgeAI/zcash-escrow)** (MIT): àfihàn testnet olùpínpín tó ṣeé gbẹ́kẹ̀ lé ti ìpamọ́ owó 2-of-3 yìí, pẹ̀lú àwọn ìpinnu adájọ́ tí a fọwọ́ sí àti ọ̀nà gbígbé ìfiránṣẹ́ àpẹẹrẹ. Predge ló ń ṣiṣẹ́ adájọ́ inú àfihàn náà. Kì í ṣe fún owó gidi.

## Àwọn ìwé ìkàwé síwájú sí i

- [ZecHub: FROST](FROST.md)
- [ZecHub: FROST àti Àbójútó Ààlà](FROST_Threshold_Custody.md)
- [ZecHub: Ironwood](Ironwood.md)
- [ZIP 312: FROST fún Àwọn Ìfọwọ́sí Púpọ̀ ti Àṣẹ Ná-owó](https://zips.z.cash/zip-0312)
- [ZIP 2005: Ironwood Ìmúpadàbọ̀sípò Kíríptógíràfì Oníṣákùántọ́ọ̀mù](https://zips.z.cash/zip-2005) (apá “Lílo pẹ̀lú FROST”)
- [Zcash Foundation ìwé FROST: Zcash àwọn àlàyé ìmọ̀ ẹ̀rọ](https://frost.zfnd.org/zcash/technical-details.html) (ìyọrí kọ́kọ́rọ́ àti àfúnpamọ́)
