<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Zcash Àwọn Nódù Lightwallet

## Ní Kúkúrú

* Ọ̀pọ̀ ènìyàn máa ń lo Zcash nípasẹ̀ light client, èyí tí kò gba gbogbo blockchain sílẹ̀. Dípò bẹ́ẹ̀, ó máa ń bá olupèsè kan tí ó ti ṣe iṣẹ́ náà sọ̀rọ̀.
* Àwọn ètò Sọ́fítíwè mẹ́ta ló wọ́pọ̀ láti máa sin àwọn light client lónìí: **lightwalletd** (èyí àkọ́kọ́, Go), **Zaino** (indexer Rust), àti **ztreamer** (indexer Rust alágbára láti ọ̀dọ̀ Zcash Labs tó ń mú Nẹ́tíwọ́ọ̀kì fastz.cash gbogbogbò ṣiṣẹ́).
* Àwọn kọ́kọ́rọ́ rẹ kì í fi ẹ̀rọ rẹ sílẹ̀, olupèsè náà kò sì lè ná owó rẹ tàbí ka iye àti Ọ̀rọ̀ Ìfiránṣẹ́ nínú àwọn Ìṣípò Owó Tí a dáàbò bò pátápátá.
* Ohun tí olupèsè náà lè mọ̀ dáadáa ni Àdírẹ́sì IP rẹ àti àkókò ìṣiṣẹ́ rẹ — àwọn Ìṣípò Owó Tí a dáàbò bò ń dáàbò bo ohun tó ń ṣẹlẹ̀ lórí blockchain, kì í ṣe ìsopọ̀ rẹ pẹ̀lú olupèsè náà.
* Tor máa ń yọ ìdánimọ̀ IP kúrò; ó wà nínú àwọn Àpò Owó tí a kọ́ lórí `zcash_client_backend`, àti nínú ZODL ó jẹ́ ìṣètò kan nínú Advanced Settings.
* O lè yí olupèsè tí Àpò Owó rẹ ń lò padà, tàbí kí o ṣiṣẹ́ tirẹ — lightwalletd, Zaino, àti ztreamer jẹ́ open source gbogbo wọn.

## Àlàyé Pàtàkì

Ọ̀pọ̀ ènìyàn máa ń lo Zcash nípasẹ̀ light client, èyí tí kò gba gbogbo blockchain sílẹ̀. Dípò bẹ́ẹ̀, ó máa ń bá olupèsè kan tí ó ti ṣe iṣẹ́ náà sọ̀rọ̀. Ojúewé yìí ṣàlàyé ohun tí àwọn olupèsè wọ̀nyẹn jẹ́, ohun tí wọ́n lè rí àti ohun tí wọn kò lè rí nípa rẹ, bí o ṣe lè darí ìsopọ̀ rẹ kọjá Tor, àti bí o ṣe lè yí olupèsè tí Àpò Owó rẹ ń lò padà.

Àwọn ètò Sọ́fítíwè mẹ́ta ló wọ́pọ̀ láti máa sin àwọn light client lónìí. **lightwalletd** ni iṣẹ́ àkọ́kọ́, a sì kọ ọ́ nínú Go. **Zaino** jẹ́ indexer tuntun tí a kọ sínú Rust, tí a kọ́ gẹ́gẹ́ bí ara iṣẹ́ ìfagilé zcashd. **ztreamer** jẹ́ indexer Rust alágbára láti ọ̀dọ̀ Zcash Labs tó ń mú Nẹ́tíwọ́ọ̀kì fastz.cash gbogbogbò ṣiṣẹ́.

### Ohun tí olupèsè light client ń ṣe

Olupèsè light client máa ń dúró láàárín Àpò Owó rẹ àti blockchain Zcash, ó sì ń fún un ní ìwòye chain tó fi bandiwidi ṣọ́ọ̀ṣì. Ó ń ṣe ohun mẹ́ta fún ọ.

Ó ń pèsè àwọn Búlọ́ọ̀kù kékeré. Dípò gbogbo Búlọ́ọ̀kù, ó máa ń fi ìrísí kékeré ránṣẹ́ tó ní ohun tí Àpò Owó nílò nìkan láti rí Ìsanwó kan sí Àdírẹ́sì Kírípítò Tí a dáàbò bò rẹ, rí lílò àwọn Ẹyọ-owó rẹ, àti mú àwọn ẹlẹ́rìí rẹ dọ̀tun.

Ó ń darí àwọn Ìṣípò Owó rẹ. Nígbà tí o bá ránṣẹ́, Àpò Owó rẹ máa ń fi Ìṣípò Owó tí ó parí fún olupèsè náà, èyí tó máa ń gbé e kalẹ̀ sí Nẹ́tíwọ́ọ̀kì.

Ó ń dáhùn àwọn ìbéèrè chain, bíi gíga lọ́wọ́lọ́wọ́ àti ìwífún Owó Nẹ́tíwọ́ọ̀kì tí Àpò Owó rẹ nílò.

Àpò Owó rẹ ṣì máa ń ṣe iṣẹ́ àṣírí ní agbègbè ẹ̀rọ rẹ. Ó ń pa àwọn kọ́kọ́rọ́ rẹ mọ́, ó ń gbìyànjú-ṣí Ìṣàmìpamọ́ àwọn Búlọ́ọ̀kù láti rí àwọn Ẹyọ-owó rẹ, ó sì ń kọ́ àti fọwọ́ sí àwọn Ìṣípò Owó lórí ẹ̀rọ rẹ.

### Ohun tí olupèsè lè rí àti ohun tí kò lè rí

Èyí ni apá tí ó rọrùn láti ṣàṣìṣe nípa rẹ̀. Àwọn kọ́kọ́rọ́ rẹ kì í fi ẹ̀rọ rẹ sílẹ̀, ṣùgbọ́n èyí kò túmọ̀ sí pé olupèsè náà kò kọ́ ohunkóhun nípa rẹ.

Ìtọ́kasí níbí ni àwòkọ́ṣe ewu ètò Àpò Owó [Zcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html), tó yẹ kí o ka ní kíkún bí o bá bìkítà nípa èyí. Ó ṣàlàyé onírúurú alátakò. Ẹni tó ṣe pàtàkì fún ojúewé yìí ni alátakò kan tó lè wo ìrìnàjò dátà láàárín Àpò Owó rẹ àti Íńtánẹ́ẹ̀tì, àti láàárín olupèsè náà àti Íńtánẹ́ẹ̀tì. Ẹnikẹ́ni tó ń ṣiṣẹ́ olupèsè náà wà ní apá kan irú ipò yẹn ní ti ara, nítorí Àpò Owó rẹ ń sopọ̀ mọ́ wọn tààrà.

Bẹ̀rẹ̀ pẹ̀lú ohun tí a dáàbò bò. Lódì sí gbogbo alátakò nínú àwòkọ́ṣe náà, pẹ̀lú ẹni tó ti gba olupèsè náà, kò “lè kọ́ ohunkóhun nípa ohun èlò kọ́kọ́rọ́ kírípítò olùlò náà (spending keys, viewing keys, Ọ̀rọ̀ Ìmúpadàbọ̀, àti bẹ́ẹ̀ bẹ́ẹ̀ lọ)”, kò lè jí owó rẹ, kò sì lè mú ọ rán owó tí o kò fẹ́ rán. Àwọn iye àti Ọ̀rọ̀ Ìfiránṣẹ́ inú àwọn Ìṣípò Owó Tí a dáàbò bò pátápátá máa ń wà ní Ìṣàmìpamọ́.

Lẹ́yìn náà, ohun tí a kò dáàbò bò wà. Àwòkọ́ṣe ewu náà ṣe àkójọ àwọn wọ̀nyí gẹ́gẹ́ bí àìlera tí a mọ̀ lódì sí alátakò tó ń ṣàkíyèsí ìrìnàjò dátà:

| Àìlera | Báwo |
|:--|:--|
| Mímọ ẹni tí o jẹ́ | “Alátakò náà mọ Àdírẹ́sì IP olùlò, èyí tó lè mú wọn dé ìdánimọ̀ gidi olùlò náà” |
| Mímọ ibi tí o wà ní ìwọ̀n kan | Wíwá IP rẹ “nínú database geolocation láti fojú díwọ̀n ibi tí wọ́n wà” |
| Mímọ pé àti ìgbà tí o rán tàbí gba Ìṣípò Owó Tí a dáàbò bò | Ríránṣẹ́ “ń lo bandiwidi púpọ̀ síi, èyí tó hàn bó tilẹ̀ jẹ́ pé ìsopọ̀ náà wà ní Ìṣàmìpamọ́”. Àwòkọ́ṣe náà ṣàkíyèsí pé ìṣe rírán àti gbígbà hàn sí olupèsè fúnra rẹ̀ |
| Kíkà iye Ìṣípò Owó tí o ti ṣe bí àkókò ṣe ń lọ | Àwọn àpẹẹrẹ bandiwidi kan náà, tí a ṣàkíyèsí fún àkókò pípẹ́ |
| Rírí àwọn àpẹẹrẹ Ìsanwó tó máa ń tún ṣẹlẹ̀ | Ṣíṣàkíyèsí ìgbà tí ìṣiṣẹ́ ń ṣẹlẹ̀ |
| Ṣíṣe àfihàn bóyá Àdírẹ́sì kan jẹ́ tirẹ | Alátakò tó ti mọ Àdírẹ́sì kan tẹ́lẹ̀ “lè rán owó sí Àdírẹ́sì yẹn kí ó sì wo bóyá ìwọ̀n bandiwidi máa ga” láti Àpò Owó rẹ nígbà tó ń gbà á |

Àwòkọ́ṣe náà tún ṣàkíyèsí pé ọ̀ràn lásán máa ń ro “ìbáṣepọ̀ ìgbẹ́kẹ̀lé láàárín olùlò àti olùṣiṣẹ́ olupèsè lightwalletd”.

Nítorí náà, àkótán òtítọ́ ni èyí. Olupèsè light client kò lè ná owó rẹ, kò sì lè ka iye tàbí Ọ̀rọ̀ Ìfiránṣẹ́ nínú àwọn Ìṣípò Owó Tí a dáàbò bò rẹ. Ohun tí ó wà ní ipò rere láti mọ̀ ni Àdírẹ́sì IP rẹ àti àkókò ìṣiṣẹ́ rẹ, àwọn méjèèjì wọ̀nyẹn sì lè sọ púpọ̀ nípa ènìyàn. Àwọn Ìṣípò Owó Tí a dáàbò bò ń dáàbò bo ohun tó ń ṣẹlẹ̀ lórí blockchain. Wọn kò fi ìsopọ̀ rẹ mọ́ olupèsè náà pamọ́ fúnra wọn.

## Àwòrán / Àpẹẹrẹ

Ronú nípa ilé-ìkàwé gbogbogbò kan tó ní gbogbo ìwé ìròyìn tí a ti tẹ jáde rí. Nódù Kíkún jẹ́ òǹkàwé tó gbé gbogbo àkójọpọ̀ náà lọ sí ilé. Light client jẹ́ òǹkàwé tó béèrè lọ́wọ́ olùṣọ́ ilé-ìkàwé fún àkótán ojoojúmọ́ dípò rẹ̀ — bébà tín-ínrín tó ní ohun tó kàn tó láti rí bóyá ohunkóhun kan kan òun.

A ti dì àkótán náà: olùṣọ́ ilé-ìkàwé máa ń kó o jọ láì lè ka àwọn nǹkan wo ló ṣe pàtàkì fún ọ, ìwọ sì máa ń ṣí i nílé pẹ̀lú kọ́kọ́rọ́ rẹ. Ìyẹn ni Búlọ́ọ̀kù kékeré, ṣíṣí náà sì ni gbígbìyànjú-ṣí Ìṣàmìpamọ́ lórí ẹ̀rọ rẹ.

Ṣùgbọ́n olùṣọ́ ilé-ìkàwé náà ṣì ń rí òǹkàwé wo ló wọlé, ní àkókò wo, àti bí àpò tí wọ́n gbé jáde ṣe tóbi tó. Ìyẹn ni Àdírẹ́sì IP àti àkókò — ó hàn láti ibi ìtẹ̀, láìka bí a ti dì àpò ìfìwéránṣẹ́ náà dáadáa. Tor dà bí rírán aṣojú ìfìwéránṣẹ́ aláìlórúkọ: olùṣọ́ ilé-ìkàwé náà ṣì fi àpò kan náà lé e lọ́wọ́, ṣùgbọ́n kò mọ ẹni tí ilé rẹ̀ jẹ́ mọ́.

## Ìwádìí Jinlẹ̀

### Dídarí kọjá Tor

Tor máa ń ya ìsopọ̀ láàárín Àdírẹ́sì IP rẹ àti ìrìnàjò dátà Àpò Owó rẹ, èyí tó yọ ìdánimọ̀ tó lágbára jù lọ nínú tábìlì òkè kúrò.

Àtìlẹ́yìn wà nínú àwọn library Rust tí ọ̀pọ̀ Àpò Owó Zcash kọ́ lórí wọn. zcash_client_backend ní module Tor kan tí a kọ́ lórí [Arti](https://tpo.pages.torproject.net/core/arti/), ìmúlò Rust ti Tor, nítorí náà Àpò Owó lè darí ìmúṣiṣẹ́pọ̀, ìtànkálẹ̀ Ìṣípò Owó, àti ìwá owó kọjá Tor láì fi client Tor ọ̀tọ̀ sínú rẹ.

Àwọn Olùdàgbàsókè Sọ́fítíwè Zaino sọ ohun kan náà, wọ́n sì tọ́ka sí àwòkọ́ṣe ewu náà tààrà: “ìbéèrè wà láti lo àwọn protocol ìrìnàjò aláìlórúkọ (bíi Nym tàbí Tor) láti fi ìdánimọ̀ àwọn client pamọ́ kúrò lọ́dọ̀ àwọn olupèsè atọ́ka Zcash”.

Nínú **ZODL**, Tor jẹ́ ìṣètò kan nínú Advanced Settings. Àwọn àkọsílẹ̀ ìtúsílẹ̀ Àpò Owó náà tọ́ka àwọn olùlò sí ipo ìsopọ̀ pẹ̀lú ọwọ́ “pẹ̀lú mímú Tor ṣiṣẹ́ nínú Advanced Settings” bí wọ́n bá “fẹ́ dín ìfihàn metadata kù”, app náà sì ń fún ọ láàyè láti tan Tor kí o tó dá Àpò Owó kan padà, èyí tó jẹ́ àkókò tí IP tuntun lè ti so mọ́ gbogbo ìtàn Àpò Owó kan bí bẹ́ẹ̀ kọ́.

Ìkìlọ̀ méjì. Tor máa ń fi IP rẹ pamọ́ kúrò lọ́dọ̀ olupèsè, ṣùgbọ́n kò yí ohun tí olupèsè ń mọ̀ láti inú àwọn ìbéèrè tí o ń ṣe padà. Ìdarí onion sì máa ń mú ìdádúró wá, nítorí náà ìmúṣiṣẹ́pọ̀ máa ń gba àkókò pípẹ́. Ṣíṣiṣẹ́ olupèsè tirẹ ń yanju ìbéèrè ìgbẹ́kẹ̀lé lọ́nà mìíràn, nítorí ìwọ ni olùṣiṣẹ́ náà nígbà náà.

### Zaino, indexer Rust

[Zaino](/zcash-tech/zaino) jẹ́ indexer tí a kọ sínú Rust láti ọ̀dọ̀ ẹgbẹ́ Zingo, tí a kọ́ láti rọ́pò lightwalletd gẹ́gẹ́ bí ara iṣẹ́ ìfagilé zcashd. Ó ń sin àwọn light client, àwọn client kíkún, àti àwọn aṣàwárí Búlọ́ọ̀kù, nípa kíkà dátà chain tí “boya Zebra tàbí olùfìdímúlẹ̀ kíkún zcashd” ń pa mọ́.

Ó wà lábẹ́ ìdàgbàsókè tó ń lọ, pẹ̀lú ẹ̀yà 0.10.1 tí a tú jáde ní September 2026. Ó ń fẹ́ wà ní ìbámu sẹ́yìn pẹ̀lú lightwalletd níbi tó bá ṣeé ṣe, kí àwọn Àpò Owó lè tọ́ka sí i láì ní láti tún kọ́ wọn.

Zaino ní ojúewé tirẹ̀ pẹ̀lú àwọn àwòrán ìlànà ìṣọ̀kan, nítorí náà ojúewé yìí ń bo ipa rẹ̀ gẹ́gẹ́ bí olupèsè light client nìkan.

### ztreamer àti fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer) jẹ́ indexer Zcash alágbára àti olupèsè light client tí a kọ sínú Rust láti ọ̀dọ̀ Zcash Labs. A ṣe é fún ìdádúró kékèké àti ìwọ̀n ìṣiṣẹ́ gíga, ó sì ń mú Nẹ́tíwọ́ọ̀kì atọ́ka [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) gbogbogbò ṣiṣẹ́ (a kéde rẹ̀ ní 19 November 2026).

fastz.cash máa ń ṣiṣẹ́ àwọn olupèsè edge agbègbè (ní báyìí Frankfurt, London, Virginia, Oregon, São Paulo, Singapore, àti Osaka). Agbègbè kọ̀ọ̀kan ní nódù kíkún tirẹ̀ àti atọ́ka ztreamer agbègbè. TLS máa ń parí ní nódù náà. Àkókò àárín tí a wọn sí ìdáhùn àkọ́kọ́ fún ìpè GetLatestBlock jẹ́ nǹkan bí 35 ms kárí ayé. A ròyìn ìmúṣiṣẹ́pọ̀ ààlà Búlọ́ọ̀kù pé ó tó ~3× yára ju lightwalletd tuntun lọ, pẹ̀lú ipò atọ́ka kékeré (~18 GB) tó mú kí fífi àwọn ibi edge síi ṣeé ṣe.

Ipò àti endpoint tó súnmọ́ jù: [status.fastz.cash](https://status.fastz.cash).

**Àkíyèsí Àṣírí:** fastz.cash tún ń ṣiṣẹ́ iṣẹ́ Àpò Owó-pir ti Valar Group. Àwọn olùlò Vizor lè lò ó lónìí fún àwọn ìbéèrè ìmúṣiṣẹ́pọ̀ àṣírí tí ń dín metadata tí olupèsè máa ń kọ́ nípa àwọn Ẹyọ-owó tàbí ààlà tí a ń béèrè kù. Èyí jẹ́ àfikún ìpele Àṣírí lórí àwòkọ́ṣe ewu light client àṣà tí a ṣàlàyé lókè; kò rọ́pò Tor tàbí yíyan olùṣiṣẹ́.

ztreamer jẹ́ open source, a sì lè ṣiṣẹ́ ẹ lọ́tọ̀ (nódù Zakura tí a fi sínú rẹ̀ tàbí ipo jíjìnnà). Bí lightwalletd àti Zaino, ó ń sin protocol light client lórí gRPC. Ó wà lábẹ́ ìdàgbàsókè tó ń lọ, a sì gbé e kalẹ̀ gẹ́gẹ́ bí amáyédẹrùn production àti ibi ìdánwò fún àwọn ìmúgbòòrò protocol light client ọjọ́ iwájú.

### Ṣíṣiṣẹ́ tirẹ

Àṣàyàn tó lágbára jù lọ ni láti jẹ́ olùṣiṣẹ́ tirẹ, èyí tó yọ ìbéèrè ìgbẹ́kẹ̀lé kúrò pátápátá. Gbogbo olupèsè mẹ́ta jẹ́ open source: [lightwalletd](https://github.com/zcash/lightwalletd) nínú Go, [Zaino](https://github.com/zingolabs/zaino) nínú Rust, àti [ztreamer](https://github.com/zcashlabs/ztreamer) nínú Rust. Wọ́n máa ń ka láti ọ̀dọ̀ olùfìdímúlẹ̀ kíkún, nítorí náà ìwọ yóò tún fẹ́ [Zebra](/zcash-tech/zebra-full-node) tàbí Zakura. Àwọn olupèsè zec.rocks ni a gbé kalẹ̀ pẹ̀lú [Zcash Stack](/guides/zcash-stack), Helm chart open-source àti Compose kit Docker tó ń ṣiṣẹ́ Zebra àti lightwalletd papọ̀.

## Àwọn Ìtumọ̀ Lọ́nà Ìṣe

### Àtòkọ olupèsè

Pẹpẹ Àfihàn [hosh.zec.rocks](https://hosh.zec.rocks/zec) máa ń tọ́pa àwọn olupèsè gbogbogbò àti ìlera wọn, ó sì ni ibi láti ṣàyẹ̀wò ohun tó ń ṣiṣẹ́ ní tòótọ́. [status.zec.rocks](https://status.zec.rocks/) ń fi ipò iṣẹ́ hàn. Fún Nẹ́tíwọ́ọ̀kì fastz.cash, wo [status.fastz.cash](https://status.fastz.cash).

Àwọn olupèsè tó wà nínú Pẹpẹ Àfihàn yẹn ní àkókò tí a kọ̀wé:

| Olupèsè | Àwọn àkọsílẹ̀ |
|:--|:--|
| zec.rocks:443 | Àwọn endpoint agbègbè wà lẹ́gbẹ̀ẹ́ rẹ̀ ní na.zec.rocks, eu.zec.rocks, ap.zec.rocks àti sa.zec.rocks |
| zec-node.cakewallet.com:443 | Ó wà lórí domain Cake Wallet |
| zec.0xrpc.io:443 | 0xRPC ló ń ṣiṣẹ́ ẹ, tí ó ń pèsè endpoints gbogbogbò ọ̀fẹ́ fún ọ̀pọ̀ chain, tí ó sì ń béèrè ìfẹ̀tọ́rẹ́ láti bo agbára |
| zaino.unsafe.zec.rocks:443 | Instance Zaino ni. Ṣàkíyèsí hostname náà, kí o sì ka a sí adánwò |
| testnet.zec.rocks:443 | Testnet, pẹ̀lú instance testnet Zaino tí a ṣe àkójọ rẹ̀ ní zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Nẹ́tíwọ́ọ̀kì ztreamer gbogbogbò láti ọ̀dọ̀ Zcash Labs. Ṣàyẹ̀wò status.fastz.cash fún àwọn endpoint agbègbè àti ìlera. |

Ṣàyẹ̀wò àwọn Pẹpẹ Àfihàn dípò kí o gbẹ́kẹ̀ lé àtòkọ yìí. Àwọn olùṣiṣẹ́ máa ń wá, wọ́n sì máa ń lọ, ojúewé bí èyí sì máa ń dàgbà.

### Yíyí olupèsè padà nínú Àpò Owó rẹ

Ó tọ́ sí ṣíṣe bí o bá fẹ́ yan olùṣiṣẹ́ tí o gbẹ́kẹ̀ lé, tàn ìṣiṣẹ́ sí ọ̀pọ̀ olùṣiṣẹ́, tàbí tọ́ka sí tirẹ.

Àwọn ọ̀nà menu nísàlẹ̀ tọ́ nígbà tí a ṣe àtúnṣe ojúewé yìí, ṣùgbọ́n ìrísí Àpò Owó máa ń yí padà, nítorí náà ka wọn sí àmì dípò ọ̀nà gangan. Wá Advanced Settings tàbí àṣàyàn olupèsè.

#### ZODL

Tẹ́lẹ̀ rí ni Zashi. Aami cog ní igun òkè ọ̀tún, lẹ́yìn náà Advanced Settings. Tor wà lórí ojúewé kan náà. ZODL tún ń pèsè ọ̀nà abuja Switch server nígbà tí ìkùnà ìmúṣiṣẹ́pọ̀ bá ṣẹlẹ̀ nítorí olupèsè náà ti gbó.

#### Zkool

Arọ́pò Ywallet, láti ọ̀dọ̀ Olùdàgbàsókè Sọ́fítíwè kan náà (Ywallet fúnra rẹ̀ kò sí lábẹ́ ìtọ́jú mọ́, kò sì lè tẹ̀lé Nẹ́tíwọ́ọ̀kì lẹ́yìn Ironwood). Aami gear (Open Settings) ní òkè ojúewé accounts, lẹ́yìn náà pápá Light Node Server. Bọ́tìnì àtòkọ lẹ́gbẹ̀ẹ́ rẹ̀ máa ń yan lára àwọn olupèsè tí a mọ̀, ìyípadà Direct / Tor / Nym / Proxy tó wà nísàlẹ̀ rẹ sì máa ń ṣètò bí Àpò Owó ṣe ń sopọ̀.

#### Zingo

Menu hamburger ní igun òkè òsì, lẹ́yìn náà Settings, lẹ́yìn náà yi sí ìsàlẹ̀.

![Zingo server settings](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

Menu hamburger ní igun òkè òsì, lẹ́yìn náà Settings, lẹ́yìn náà Advanced.

![eZcash server settings](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

A ya àwọn screenshot wọ̀nyẹn ní March 2025, àwọn app náà sì ti tu àwọn ẹ̀yà tuntun jáde látìgbà yẹn, nítorí náà àwọn bọ́tìnì lè ti yí ipò padà.

## Àwọn Àṣìṣe Tó Wọ́pọ̀

**Rírò pé olupèsè lè ka àwọn Ìṣípò Owó rẹ**. Kò lè ṣe bẹ́ẹ̀. Àwọn kọ́kọ́rọ́ rẹ máa ń wà lórí ẹ̀rọ rẹ, iye àti Ọ̀rọ̀ Ìfiránṣẹ́ nínú àwọn Ìṣípò Owó Tí a dáàbò bò pátápátá sì máa ń wà ní Ìṣàmìpamọ́ — àní lódì sí alátakò tó ti gba olupèsè náà.

**Kíkà “shielded” gẹ́gẹ́ bí “ìsopọ̀ aláìlórúkọ”**. Àwọn Ìṣípò Owó Tí a dáàbò bò ń dáàbò bo ohun tó ń ṣẹlẹ̀ lórí blockchain. Àdírẹ́sì IP rẹ àti àkókò ìṣiṣẹ́ rẹ jẹ́ ìpele ọ̀tọ̀, ìpele yẹn gan-an sì ni ohun tí olupèsè ń rí.

**Rírò pé Tor máa ń yọ gbogbo àpẹẹrẹ kúrò**. Tor máa ń fi IP rẹ pamọ́ kúrò lọ́dọ̀ olupèsè, ṣùgbọ́n kò yí ohun tí olupèsè ń mọ̀ láti inú àwọn ìbéèrè tí o ń ṣe padà, ó sì ń fi ìdádúró kún ìmúṣiṣẹ́pọ̀.

**Gbigbẹ́kẹ̀lé àtòkọ olupèsè lórí ojúewé wiki**. Àwọn olùṣiṣẹ́ máa ń wá, wọ́n sì máa ń lọ. Ṣàyẹ̀wò [hosh.zec.rocks](https://hosh.zec.rocks/zec) àti [status.fastz.cash](https://status.fastz.cash) fún ohun tó ń ṣiṣẹ́ ní tòótọ́ kí o tó tọ́ka Àpò Owó rẹ sí ohunkóhun.

## Àkótán

Àwọn light client fún ọ ní Púùlù Tí a dáàbò bò láìsí ààyè disk, èyí sì jẹ́ paṣípààrọ̀ rere. Kàn mọ ohun tí o ń pàṣípààrọ̀. Olupèsè kò lè gba owó rẹ tàbí ka iye Tí a dáàbò bò rẹ, ṣùgbọ́n ó wà ní ipò rere láti rí Àdírẹ́sì IP rẹ àti ìgbà tí o ṣe Ìṣípò Owó. Darí kọjá Tor, yan olùṣiṣẹ́ rẹ pẹ̀lú ìmọ̀, tàbí ṣiṣẹ́ tirẹ.

## Àwọn Ojúewé Tó Ní Í Ṣe Pẹ̀lú

- [Ta Ní Ó Lè Rí Zcash Payment](/start-here/who-can-see-your-zcash-payment) — ìwòye fún olùbẹ̀rẹ̀ nípa ìbéèrè kan náà.
- [Ohun Tí Aṣàwárí Búlọ́ọ̀kù Lè Rí](/zcash-tech/what-a-block-explorer-can-see) — ohun tó hàn on-chain, ní ìyàtọ̀ sí ohun tó hàn níbi olupèsè.
- [Zaino](/zcash-tech/zaino) — àwọn àwòrán ìlànà ìṣọ̀kan àti ipa gbòòrò ti indexer Rust.
- [Zinder](/zcash-tech/zinder) — indexer alpha ti Zcash Foundation, tó ń sin àwọn light client nípasẹ̀ adapter tó bára mu pẹ̀lú lightwalletd.
- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) — olùfìdímúlẹ̀ tí olupèsè light client máa ń kà láti ọ̀dọ̀ rẹ.
- [Zcash Ìmúṣiṣẹ́pọ̀ Àpò Owó](/zcash-tech/zcash-wallet-syncing) — bí Àpò Owó rẹ ṣe ń ṣiṣẹ́ àwọn Búlọ́ọ̀kù kékeré tí olupèsè máa ń rán.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — indexer Rust alágbára tí Nẹ́tíwọ́ọ̀kì fastz.cash ń lò.

**Ìgbà ìtúnṣe tó ṣẹ̀ṣẹ̀ jù:** November 2026
