<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Zcash Àwọn Nódù Lightwallet

## Àkótán

* Ọ̀pọ̀ ènìyàn máa ń lo Zcash nípasẹ̀ light wallet, èyí tí kì í ṣe igbàsílẹ̀ gbogbo blockchain. Dípò bẹ́ẹ̀, ó ń bá server kan sọ̀rọ̀, èyí tí ó ti ṣe iṣẹ́ náà tẹ́lẹ̀.
* Ọ̀pọ̀ server orísun-ìṣí sílẹ̀ ló ń ṣiṣẹ́ pẹ̀lú ìlànà light-wallet (`CompactTxStreamer` / ZIP-307):
  - **lightwalletd** (èyí àkọ́kọ́, Go) — ó ti wà fún ìgbà pípẹ́ jù; v0.7.0 (Oṣù Kejìlá 2026) fi àtìlẹ́yìn fún NU8 / àwọn Àdírẹ́sì Gbangba post-quantum kún un.
  - **Zaino** (`zainod`, Rust) — atọ́ka tí a ṣe fún ayé post-zcashd; ó lè rọ́pò lightwalletd láìsí àyípadà míì, Umbriel Systems Ltd. ló ń bójú tó o báyìí.
  - **ztreamer** (Rust, Zcash Labs) — atọ́ka iṣẹ́-gíga tó ń fún nẹ́tíwọ́ọ̀kì gbogbogbòò [fastz.cash](https://fastz.cash) ní agbára; ó ń ṣe àtìlẹ́yìn fún Zakura tí a fi sínú rẹ̀ tàbí èyí tó wà lókèèrè.
  - **zingod** (Zingo Labs) — atọ́ka iṣẹ́-gíga tó ti múra fún lílo gidi; ojú-ọ̀nà gbogbogbòò wà ní `zec.global`.
  - **Zinder** (Zcash Foundation, alpha) — atọ́ka tí o lè gbàlejò fúnra rẹ, tó ní adapter tó bá lightwalletd mu àti API tirẹ̀ tó ní agbára sí i.
  - **zero-indexer** (Shielded Labs) — ojú-ọ̀nà àkànṣe tí a fìdí rẹ̀ múlẹ̀, tó ń kó àwọn Ìṣípò Owó ààlà Púùlù (turnstile) jọ, tó sì ń yí àṣẹ wọn padà fún Àṣírí àfikún.
  - Àwọn míì (ti ìdánwò tàbí ìbẹ̀rẹ̀): zebrad’s CompactTxStreamer ìbílẹ̀, lightwalletd-rs.
* Àwọn kọ́kọ́rọ́ rẹ kò kúrò lórí ẹ̀rọ rẹ, server náà kò sì lè ná owó rẹ tàbí ka iye owó àti Ọ̀rọ̀ Ìfiránṣẹ́ inú àwọn Ìṣípò Owó tí a dáàbò bò pátápátá.
* Ohun tí server lè mọ dáadáa ni Àdírẹ́sì IP rẹ àti àkókò tí o fi ń ṣiṣẹ́ — àwọn Ìṣípò Owó tí a dáàbò bò ń dáàbò bo ohun tó wà lórí blockchain, kì í ṣe ìsopọ̀ rẹ sí server náà.
* Tor máa ń mú ìdámọ̀ IP kúrò; ó wà nínú àwọn Àpò Owó tí a kọ́ sórí `zcash_client_backend`, àti nínú ZODL ó jẹ́ ètò inú Advanced Settings.
* ZODL fún Android (3.20.0 àti àwọn ẹ̀yà tuntun) tún máa ń fi IP rẹ pamọ́ láìyípadà, pẹ̀lú ìsopọ̀ aládàáni lórí [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http): relay kan rí IP rẹ ṣùgbọ́n kò rí àwọn ìbéèrè rẹ, gateway ZODL sì rí àwọn ìbéèrè rẹ ṣùgbọ́n kò rí IP rẹ.
* O lè yí server tí Àpò Owó rẹ ń lò padà, tàbí kí o ṣiṣẹ́ tìrẹ. Gbogbo server tó wà lókè jẹ́ orísun-ìṣí sílẹ̀, wọ́n sì ń ka láti inú Nódù Kíkún kan (Zebra tàbí Zakura).

## Àlàyé Pàtàkì

Ọ̀pọ̀ ènìyàn máa ń lo Zcash nípasẹ̀ light wallet, èyí tí kì í ṣe igbàsílẹ̀ gbogbo blockchain. Dípò bẹ́ẹ̀, ó ń bá server kan sọ̀rọ̀, èyí tí ó ti ṣe iṣẹ́ náà tẹ́lẹ̀. Ojú-ewé yìí ṣàlàyé ohun tí àwọn server wọ̀nyẹn jẹ́, ohun tí wọ́n lè rí àti ohun tí wọn kò lè rí nípa rẹ, bí o ṣe lè darí ìsopọ̀ rẹ lórí Tor, àti bí o ṣe lè yí server tí Àpò Owó rẹ ń lò padà.

Ọ̀pọ̀ ètò sọ́fítíwọ́ọ̀dù ló ń ṣe iṣẹ́ fún àwọn light wallet lónìí. **lightwalletd** ni iṣẹ́ àkọ́kọ́, tí a kọ ní Go. **Zaino** jẹ́ atọ́ka tuntun tí a kọ ní Rust, tí a ṣe gẹ́gẹ́ bí ara iṣẹ́ píparẹ́ zcashd díẹ̀díẹ̀. **ztreamer** jẹ́ atọ́ka Rust iṣẹ́-gíga láti ọ̀dọ̀ Zcash Labs tó ń fún nẹ́tíwọ́ọ̀kì fastz.cash gbogbogbòò ní agbára. **zingod** jẹ́ atọ́ka iṣẹ́-gíga láti ọ̀dọ̀ Zingo Labs. **Zinder** ni atọ́ka tí Zcash Foundation ń gbàlejò fúnra rẹ (alpha). **zero-indexer** jẹ́ ojú-ọ̀nà Àṣírí àkànṣe láti ọ̀dọ̀ Shielded Labs fún àwọn Ìṣípò Owó ààlà Púùlù. Àwọn àṣàyàn ìdánwò àti ìbẹ̀rẹ̀ tún wà (zebrad CompactTxStreamer ìbílẹ̀, lightwalletd-rs).

### Ohun tí server light wallet ń ṣe

Server light wallet wà láàárín Àpò Owó rẹ àti blockchain Zcash, ó sì fún un ní àwòrán chain tó ń lo bandwidth díẹ̀. Ohun mẹ́ta ló ń ṣe fún ọ.

Ó ń pèsè àwọn Búlọ́ọ̀kù kéékèèké. Dípò gbogbo Búlọ́ọ̀kù, ó máa ń fi fọ́ọ̀mù kéékèèké ránṣẹ́, tó ní ohun tí Àpò Owó nílò láti mọ ìsanwó sí Àdírẹ́sì rẹ tí a dáàbò bò, láti mọ ìná Ẹyọ-owó rẹ, àti láti ṣe àtúnṣe àwọn ẹlẹ́rìí rẹ.

Ó ń gbé àwọn Ìṣípò Owó rẹ lọ. Nígbà tí o bá fi ránṣẹ́, Àpò Owó rẹ máa ń fi Ìṣípò Owó tó parí fún server náà, èyí tó ń kéde rẹ̀ sí nẹ́tíwọ́ọ̀kì.

Ó ń dáhùn àwọn ìbéèrè chain, bíi gíga chain lọ́wọ́lọ́wọ́ àti ìsọfúnni Owó Nẹ́tíwọ́ọ̀kì tí Àpò Owó rẹ nílò.

Àpò Owó rẹ ṣì ń ṣe iṣẹ́ aládàáni ní agbègbè rẹ. Ó ń pa àwọn kọ́kọ́rọ́ rẹ mọ́, ó ń ṣe ìṣípayá ìdánwò àwọn Búlọ́ọ̀kù láti rí àwọn Ẹyọ-owó rẹ, ó sì ń kọ́ àti fọwọ́ sí àwọn Ìṣípò Owó lórí ẹ̀rọ rẹ.

### Ohun tí server lè rí àti ohun tí kò lè rí

Apá yìí ni ó rọrùn láti ṣàṣìṣe lóye. Àwọn kọ́kọ́rọ́ rẹ kò kúrò lórí ẹ̀rọ rẹ, ṣùgbọ́n ìyẹn kò túmọ̀ sí pé server kò mọ ohunkóhun nípa rẹ.

Ìtọ́kasí níbí ni àwòṣe ewu ohun èlò Àpò Owó [Zcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html), ó sì yẹ kí o kà á ní kíkún bí o bá bìkítà nípa ọ̀ràn yìí. Ó ṣàlàyé onírúurú ọ̀tá. Èyí tó ṣe pàtàkì fún ojú-ewé yìí ni ọ̀tá tó lè ṣọ́ ìrìnàjò dátà láàárín Àpò Owó rẹ àti Íńtánẹ́ẹ̀tì, àti láàárín server náà àti Íńtánẹ́ẹ̀tì. Ẹnikẹ́ni tó bá ń ṣiṣẹ́ server náà wà ní ipò yẹn ní apá kan láìsí àní-àní, nítorí Àpò Owó rẹ ń sopọ̀ mọ́ wọn tààrà.

Bẹ̀rẹ̀ pẹ̀lú ohun tí a dáàbò bò. Lòdì sí gbogbo ọ̀tá inú àwòṣe náà, títí kan ẹni tó ti gba server náà, “kò lè mọ èyíkéyìí nínú ohun èlò kọ́kọ́rọ́ kírípítò oníṣe (spending keys, viewing keys, Ọ̀rọ̀ Ìmúpadàbọ̀, àti bẹ́ẹ̀ bẹ́ẹ̀ lọ)”, kò lè jí owó rẹ, kò sì lè mú kí o fi owó ránṣẹ́ tí o kò fẹ́ ránṣẹ́. Àwọn iye owó àti Ọ̀rọ̀ Ìfiránṣẹ́ inú àwọn Ìṣípò Owó tí a dáàbò bò pátápátá ṣì wà ní ìpamọ́.

Lẹ́yìn náà ni ohun tí a kò dáàbò bò. Àwòṣe ewu náà dárúkọ àwọn wọ̀nyí gẹ́gẹ́ bí àìlera tí a mọ̀ sí ọ̀tá tó ń ṣọ́ ìrìnàjò dátà:

| Àìlera | Bí ó ṣe rí |
|:--|:--|
| Mímọ ẹni tí o jẹ́ | “Ọ̀tá náà mọ Àdírẹ́sì IP oníṣe, èyí tó lè mú kí ó mọ ẹni tí oníṣe náà jẹ́ ní ayé gidi” |
| Mímọ ní ìfojúsùn ibi tí o wà | Ṣíṣe àwárí IP rẹ “ní ibi ìpamọ́ dátà ìpínlẹ̀ àgbègbè láti ṣírò ibi tí wọ́n wà” |
| Mímọ̀ pé, àti ìgbà wo ni o fi ránṣẹ́ tàbí gba Ìṣípò Owó tí a dáàbò bò | Fífi ránṣẹ́ “ń lo bandwidth púpọ̀ sí i, èyí tí a lè rí bí ó tilẹ̀ jẹ́ pé ìsopọ̀ náà jẹ́ ìṣàmìpamọ́”. Àwòṣe náà ṣàkíyèsí pé server fúnra rẹ̀ lè rí ìṣe fífi ránṣẹ́ àti gbígbà |
| Kíkà iye Ìṣípò Owó tí o ti ṣe bí àkókò ti ń lọ | Àwọn àpẹẹrẹ bandwidth kan náà, tí a ṣàkíyèsí fún àkókò pípẹ́ |
| Rírí àpẹẹrẹ ìsanwó tó ń tún ara rẹ̀ ṣe | Ṣíṣàkíyèsí ìgbà tí iṣẹ́ náà bá ṣẹlẹ̀ |
| Ṣíṣe àfojúsùn bóyá Àdírẹ́sì kan jẹ́ tìrẹ | Ọ̀tá tó ti mọ Àdírẹ́sì kan tẹ́lẹ̀ “lè fi owó ránṣẹ́ sí Àdírẹ́sì yẹn, kí ó sì ṣọ́ bóyá ìfòjì bandwidth wà” láti ọ̀dọ̀ Àpò Owó rẹ nígbà tó ń gba a |

Àwòṣe náà tún ṣàkíyèsí pé ipò déédéé gbà pé “ìbáṣepọ̀ ìgbẹ́kẹ̀lé wà láàárín oníṣe àti ẹni tó ń ṣiṣẹ́ server lightwalletd náà”.

Nítorí náà, àkótán òtítọ́ ni èyí. Server light wallet kò lè ná owó rẹ, kò sì lè ka iye owó tàbí Ọ̀rọ̀ Ìfiránṣẹ́ inú àwọn Ìṣípò Owó rẹ tí a dáàbò bò. Ohun tí ó lè mọ dáadáa ni Àdírẹ́sì IP rẹ àti àkókò iṣẹ́ rẹ, àwọn méjèèjì sì lè sọ púpọ̀ nípa ènìyàn kan. Àwọn Ìṣípò Owó tí a dáàbò bò ń dáàbò bo ohun tó wà lórí blockchain. Wọn kò fi ìsopọ̀ rẹ sí server náà pamọ́ fúnra wọn.

## Àwòrán / Àfiwé

Ronú nípa ilé ìkàwé gbogbogbòò kan tó ní gbogbo ìwé ìròyìn tí a ti tẹ̀ jáde rí. Nódù Kíkún dàbí òǹkàwé tó mú gbogbo àkójọpọ̀ ìwé lọ sílé. Light wallet dàbí òǹkàwé tó béèrè lọ́wọ́ oníṣọ́ ìwé fún àkótán ojoojúmọ́ dípò bẹ́ẹ̀ — bébà tín-ín-rín kan tó ní ohun tó tó láti mọ bóyá ohun kan kan òun.

Àkótán náà jẹ́ èdìdì: oníṣọ́ ìwé náà kó àwọn ohun èlò jọ láìlè ka èyí tó ṣe pàtàkì sí ọ, o sì ṣí i nílé pẹ̀lú kọ́kọ́rọ́ tìrẹ. Ìyẹn ni Búlọ́ọ̀kù kéékèèké, ṣíṣí i sì ni ìṣípayá ìdánwò lórí ẹ̀rọ rẹ.

Ṣùgbọ́n oníṣọ́ ìwé náà ṣì ń rí ẹni tó wọlé, àkókò tó wọlé, àti bí ìdìpọ̀ tí ó gbé jáde ṣe nípọn tó. Ìyẹn ni Àdírẹ́sì IP àti àkókò — a lè rí wọn láti ẹ̀gbẹ́ tábìlì, bí ó ti wù kí àpò náà dì dáadáa tó. Tor dàbí fífi ońṣẹ́ aláìlórúkọ ránṣẹ́: oníṣọ́ ìwé náà ṣì ń fi ìdìpọ̀ kan náà fúnni, ṣùgbọ́n kò mọ ilé ẹni tí yóò gbà á mọ́.

## Àlàyé Jinlẹ̀

### Darí ìsopọ̀ lórí Tor

Tor ń já ìsopọ̀ tó wà láàárín Àdírẹ́sì IP rẹ àti ìrìnàjò dátà Àpò Owó rẹ, èyí tó ń mú ìdámọ̀ tó lágbára jù nínú tábìlì lókè kúrò.

Àwọn ìkàwé Rust ní àtìlẹ́yìn fún un, àwọn Àpò Owó Zcash sì ń gbé lé wọn lórí. zcash_client_backend ní ẹ̀ka Tor kan tí a kọ́ lórí [Arti](https://tpo.pages.torproject.net/core/arti/), ìmúṣẹ́ Rust fún Tor, kí Àpò Owó lè darí ìmúṣiṣẹ́pọ̀, ìkéde Ìṣípò Owó, àti ìwádìí iye owó gba inú Tor láìní láti kó oníbàárà Tor ọ̀tọ̀ wá.

Àwọn Olùdàgbàsókè Sọ́fítíwọ́ọ̀dù Zaino náà sọ èrò kan náà, wọ́n sì tọ́ka sí àwòṣe ewu náà ní tààràtà: “ó yẹ kí a lo àwọn ìlànà ìrìnnà dátà aláìlórúkọ (bíi Nym tàbí Tor) láti fi ìdámọ̀ àwọn oníbàárà pamọ́ fún àwọn server atọ́ka ti Zcash”.

Nínú **ZODL**, Tor jẹ́ ètò inú Advanced Settings. Àwọn àkọsílẹ̀ ìtújáde Àpò Owó náà tọ́ka sí àwọn oníṣe pé kí wọ́n lo ipò ìsopọ̀ ọwọ́ “pẹ̀lú mímú Tor ṣiṣẹ́ nínú Advanced Settings” bí wọ́n bá “fẹ́ dín ìfihàn metadata kù”, ohun èlò náà sì fúnni láàyè láti tan Tor kí o tó mú Àpò Owó padà bọ̀ sípò, ìyẹn ni àkókò tí IP tuntun lè so mọ́ gbogbo ìtàn Àpò Owó.

Àwọn kókó ìṣọ́ra méjì wà. Tor ń fi IP rẹ pamọ́ fún server, ṣùgbọ́n kò yí ohun tí server ń kọ́ láti inú àwọn ìbéèrè rẹ padà. Ìdarí nípasẹ̀ onion tún ń fi ìdádúró kún un, nítorí náà ìmúṣiṣẹ́pọ̀ máa ń pẹ́ sí i. Ṣíṣiṣẹ́ server tìrẹ ń yanjú ọ̀ràn ìgbẹ́kẹ̀lé lọ́nà mìíràn, nítorí ìwọ fúnra rẹ ni olùṣiṣẹ́ náà.

### Ìsopọ̀ aládàáni lórí OHTTP

Láti 3.20.0 (Oṣù Kọkànlá 2026), ZODL fún Android máa ń sopọ̀ mọ́ àwọn server rẹ nípasẹ̀ [Oblivious HTTP](/zcash-tech/oblivious-http) láìyípadà. Àpò Owó náà máa ń dì ìbéèrè kọ̀ọ̀kan fún ẹnu-ọ̀nà ZODL ti OHTTP, ó sì máa ń fi ránṣẹ́ nípasẹ̀ relay tí olùṣiṣẹ́ olómìnira kan ń ṣiṣẹ́. Relay náà rí Àdírẹ́sì IP rẹ ṣùgbọ́n kò rí ìbéèrè náà; ẹnu-ọ̀nà náà àti lightwalletd tó wà lẹ́yìn rẹ̀ rí ìbéèrè náà ṣùgbọ́n Àdírẹ́sì relay nìkan ni wọ́n rí. Èyí dáàbò bò ọ́ nígbà tí àwọn olùṣiṣẹ́ relay àti ẹnu-ọ̀nà kò bá so àwọn àkọsílẹ̀ wọn pọ̀, ó sì bo àwọn server ti ZODL fúnra rẹ̀ nìkan, kì í ṣe server àṣà tí o bá yàn fúnra rẹ.

### Àwọn server light-wallet lọ́wọ́lọ́wọ́

Gbogbo àwọn wọ̀nyí ń ṣe (tàbí ń gbìyànjú láti ṣe) iṣẹ́ gRPC kan náà tí a ṣàlàyé nínú ibi ìpamọ́ [lightwallet-protocol](https://github.com/zcash/lightwallet-protocol), tàbí wọ́n wà ní iwájú ọ̀kan. Àpò Owó tó bá ṣiṣẹ́ pẹ̀lú ọ̀kan sábà máa ń ṣiṣẹ́ pẹ̀lú àwọn yòókù; ìyàtọ̀ wọn wà nínú iyára iṣẹ́, àwọn ẹ̀yà, bí wọ́n ṣe dàgbà tó, àwọn àfikún Àṣírí, àti bí wọ́n ṣe ń rí dátà chain gbà.

| Server | Ipò (Oṣù Kejìlá 2026) | Ẹ̀yìn-ètò | Àlàyé |
|:--|:--|:--|:--|
| **lightwalletd** | Iṣẹ́-gíga | JSON-RPC → Zebra / Zakura | Ìmúṣẹ́ Go àkọ́kọ́. v0.7.0 (Oṣù Kejìlá 2026) fi àtìlẹ́yìn NU8 kún un (Àdírẹ́sì Gbangba PQ, ìtúmọ̀ ZIP 248 v7). Pọ́ọ̀tì àìyípadà `:9067`. |
| **Zaino** (`zainod`) | Ó ṣeé lò fún iṣẹ́-gíga | JSON-RPC tàbí ipò Zebra tó wà lórí ẹ̀rọ kan náà | Atọ́ka Rust láti ọ̀dọ̀ ẹgbẹ́ Zingo. Àwọn ìtújáde tuntun tó sún mọ́ 0.11.0. Àtìlẹ́yìn NU7 wà lórí ẹ̀ka `feat/nu7`. TLS jẹ́ dandan láìyípadà. Ó lè rọ́pò lightwalletd láìsí àyípadà míì. |
| **ztreamer** | Iṣẹ́-gíga (fastz.cash) | Zakura tí a fi sínú rẹ̀ tàbí tó wà lókèèrè | Atọ́ka Rust iṣẹ́-gíga láti ọ̀dọ̀ Zcash Labs. v0.2+ fi ipò lókèèrè kún un (ìmúṣiṣẹ́pọ̀ láti inú àwòrán ìpamọ́, ẹlẹgbẹ́, tàbí Zakura lókèèrè) àti P2P CompactTxStreamer. Ó ń fún nẹ́tíwọ́ọ̀kì agbègbè [fastz.cash](https://fastz.cash) ní agbára. |
| **zingod** | Iṣẹ́-gíga | Validators + àwọn atọ́ka agbègbè | Atọ́ka Zingo Labs. Iyára iṣẹ́ gíga, ó ti múra fún NU7. Ojú-ọ̀nà gbogbogbòò `zec.global`. Ìlànà kan náà bíi lightwalletd. |
| **Zinder** | Ìbẹ̀rẹ̀ / alpha | Atọ́ka àti adapter tirẹ̀ | Atọ́ka tí Zcash Foundation ń gbàlejò fúnra rẹ. Ó ń lo CompactTxStreamer nípasẹ̀ adapter ìbámu (ó sì ní API WalletQuery tirẹ̀ tó ní agbára sí i). Ó ń ka láti inú Zebra tàbí Zakura. Àwọn ojú-ọ̀nà TLS gbogbogbòò wà. |
| **zero-indexer** | Iṣẹ́-gíga àkànṣe | Shim ní iwájú server light-wallet tó ti wà tẹ́lẹ̀ | Ojú-ọ̀nà Shielded Labs tí a fìdí rẹ̀ múlẹ̀. Ó ń kó àwọn Ìṣípò Owó ààlà Púùlù (turnstile) jọ, ó sì ń yí àṣẹ wọn padà (àwọn ìṣípò Orchard àti Sapling) kí ó má rọrùn fún olùṣiṣẹ́ láti so IP kan mọ́ iye owó tó ṣípayá. Àdírẹ́sì server yìí lè rọ́pò ti tẹ́lẹ̀ fún àwọn Àpò Owó tó ń ṣe àtìlẹ́yìn fún un. |
| **zebrad ìbílẹ̀** | Ìdánwò | In-process | CompactTxStreamer nínú Zebra fúnra rẹ̀ (a so ó pọ̀ mọ́ ọn ní àárín ọdún 2026). Plaintext nìkan, kò sí TLS. Ó yẹ fún loopback / ìdàgbàsókè; kò yẹ fún ṣíṣí sí gbogbo ènìyàn. |
| **lightwalletd-rs** | Beta | JSON-RPC zebrad tàbí ipò tó wà ní ẹ̀gbẹ́ rẹ̀ | Àtúnsọ Rust. TLS wà láìyípadà. A kò tíì ṣàyẹ̀wò rẹ̀, ìgbàlejò gbogbogbòò sì kéré. |

**Àkíyèsí NU8 (a mú ṣiṣẹ́ ní 17 Oṣù Kejìlá 2026 ní Búlọ́ọ̀kù 3,685,000):** Àwọn server àti Àpò Owó nílò àtúnṣe láti lè mú àwọn Àdírẹ́sì Gbangba post-quantum àti fọ́ọ̀mù Ìṣípò Owó tuntun ṣiṣẹ́. lightwalletd 0.7.0 ni àtúnṣe ìtọ́kasí; àwọn server mìíràn ń tẹ̀ lé e.

### Zaino, atọ́ka Rust

[Zaino](/zcash-tech/zaino) jẹ́ atọ́ka tí ẹgbẹ́ Zingo kọ ní Rust, tí a ṣe láti rọ́pò lightwalletd gẹ́gẹ́ bí ara iṣẹ́ píparẹ́ zcashd díẹ̀díẹ̀. Ó ń ṣe iṣẹ́ fún light clients, full clients, àti àwọn olùwò Búlọ́ọ̀kù, ó ń ka dátà chain tí Zebra tàbí validator kíkún Zakura ń tọ́jú.

Ìdàgbàsókè rẹ ṣì ń lọ lọ́wọ́. Àwọn ìtújáde tuntun (tó sún mọ́ 0.11.0) mú ìṣiṣẹ́ papọ̀ sunwọ̀n sí i, wọ́n sì fi àwọn ẹ̀yà bíi `GetStandardFee` kún un. Àtìlẹ́yìn NU7 wà lórí ẹ̀ka `feat/nu7`. Ó fẹ́ láti máa bá lightwalletd mu ní ẹ̀yìn níbi tó bá ṣeé ṣe, kí àwọn Àpò Owó lè tọ́ka sí i láìní àtúkọ́ wọn. TLS jẹ́ dandan láìyípadà àyàfi tí a bá pa á rẹ́ ní tààràtà.

Zaino ní ojú-ewé tirẹ̀ pẹ̀lú àwòrán ètò, nítorí náà ojú-ewé yìí ṣàlàyé ipa rẹ̀ gẹ́gẹ́ bí server light wallet nìkan.

### ztreamer àti fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer) jẹ́ atọ́ka Zcash iṣẹ́-gíga àti server light-wallet tí Zcash Labs kọ ní Rust. A ṣe é fún ìdádúró kékeré àti iyára iṣẹ́ gíga, ó sì ń fún nẹ́tíwọ́ọ̀kì atọ́ka gbogbogbòò [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) ní agbára (a kéde rẹ̀ ní 19 Oṣù Kọkànlá 2026).

fastz.cash ń ṣiṣẹ́ àwọn server etí agbègbè (ní Frankfurt, London, Virginia, Oregon, São Paulo, Singapore àti Osaka lọ́wọ́lọ́wọ́). Agbègbè kọ̀ọ̀kan ní Nódù Kíkún tirẹ̀ àti atọ́ka ztreamer agbègbè. TLS máa ń parí ní nódù náà. Ìwọ̀n àárín àkókò sí ìdáhùn àkọ́kọ́ fún ìpè GetLatestBlock jẹ́ nǹkan bí 35 ms kárí ayé. A ròyìn pé ìmúṣiṣẹ́pọ̀ ààlà Búlọ́ọ̀kù yára tó ~3× ju lightwalletd tuntun lọ, pẹ̀lú ìtẹ̀síwájú atọ́ka kékeré (~18 GB) tó mú kí fífi àwọn ibi etí agbègbè míì kún un rọrùn.

Ipò àti ojú-ọ̀nà tó sún mọ́ ọ jù: [status.fastz.cash](https://status.fastz.cash).

**Àkíyèsí Àṣírí:** fastz.cash tún ń ṣiṣẹ́ iṣẹ́ wallet-pir ti Valar Group. Àwọn oníṣe Vizor lè lò ó lónìí fún àwọn ìbéèrè ìmúṣiṣẹ́pọ̀ aládàáni tó ń dín metadata tí server ń kọ́ nípa àwọn Ẹyọ-owó tàbí ààlà tí a ń béèrè kù. Èyí jẹ́ àfikún ìpele Àṣírí lórí àwòṣe ewu light-wallet déédéé tí a ṣàlàyé lókè; kò rọ́pò Tor tàbí yíyan olùṣiṣẹ́.

ztreamer jẹ́ orísun-ìṣí sílẹ̀, a sì lè ṣiṣẹ́ rẹ̀ lọ́tọ̀ (nódù Zakura tí a fi sínú rẹ̀ tàbí ipò lókèèrè — ìmúṣiṣẹ́pọ̀ láti inú àwòrán ìpamọ́, ẹlẹgbẹ́ ztreamer míì, tàbí nódù Zakura lókèèrè). Bíi lightwalletd àti Zaino, ó ń pèsè ìlànà light-wallet lórí gRPC. Ìdàgbàsókè rẹ ṣì ń lọ lọ́wọ́, a sì ń lò ó gẹ́gẹ́ bí ètò ìpìlẹ̀ iṣẹ́-gíga àti ibi ìdánwò fún àwọn àtúnṣe ìlànà light-wallet ọjọ́ iwájú. v0.2+ fi ipò lókèèrè àti àtìlẹ́yìn P2P CompactTxStreamer kún un.

### zingod

[zingod](https://zingolabs.org/zingod/) jẹ́ atọ́ka iṣẹ́-gíga láti ọ̀dọ̀ Zingo Labs. Ó ń tẹ̀ lé validator ìgbẹ́kẹ̀lé kan tàbí jù bẹ́ẹ̀ lọ (Zebra tàbí Zakura), ó ń kọ́ àwọn atọ́ka tirẹ̀, ó sì ń pèsè iṣẹ́ gRPC CompactTxStreamer déédéé. Iyára iṣẹ́ rẹ ga, ó sì ti múra fún NU7. Ojú-ọ̀nà gbogbogbòò ni `zec.global` (ipò wà ní [status.zec.global](https://status.zec.global)).

### Zinder

[Zinder](/zcash-tech/zinder) jẹ́ atọ́ka Zcash tí a kọ sí Rust, tí Zcash Foundation sì ṣe jáde, tí o lè gbàlejò fúnra rẹ. Ó máa ń ka chain lẹ́ẹ̀kan láti inú Nódù Kíkún Zebra tàbí Zakura, ó ń tọ́jú àwòrán chain tó dúró ṣinṣin (tí a so mọ́ “epoch” kan), ó sì ń pèsè àwòrán náà fún ọ̀pọ̀ Àpò Owó, ohun èlò àti olùwò ní àkókò kan náà.

Ọ̀nà ìsopọ̀ méjì wà:

- Adapter tó bá lightwalletd mu, tó ń lo `CompactTxStreamer`, kí àwọn light wallet tó ti wà lè tọ́ka sí i láìsí àyípadà kóòdù.
- API gRPC `WalletQuery` tirẹ̀ tó ní agbára sí i ti Zinder fún àwọn oníbàárà tó fẹ́ àwọn iṣẹ́ sí i.

Ó ṣì wà ní alpha. API ìbílẹ̀, ìṣètò ibi ìpamọ́ dátà àti ìṣètò ìgbékalẹ̀ rẹ ṣì ń yí padà. Foundation ń ṣiṣẹ́ àwọn ojú-ọ̀nà TLS gbogbogbòò fún adapter àti API ìbílẹ̀. Àwọn kọ́kọ́rọ́ àti ṣíṣàyẹ̀wò ohun tí a dáàbò bò ṣì wà nínú Àpò Owó.

Wo ojú-ewé pàtó [Zinder](/zcash-tech/zinder) fún àlàyé ètò, àwọn ohun tí a nílò (archive node, àwọn ẹ̀yà Zebra/Zakura pàtó), àti ìṣètò.

### zero-indexer

[zero-indexer](https://github.com/ShieldedLabs/zero-indexer) jẹ́ ojú-ọ̀nà iwájú àkànṣe tí a fìdí rẹ̀ múlẹ̀, tí [Shielded Labs](https://shieldedlabs.net) kọ́. Kì í ṣe àfidípò server light-wallet gbogbogbòò. Ó wà ní iwájú server light-wallet tó ti wà tẹ́lẹ̀, a sì ṣe é fún ìṣòro Àṣírí pàtó tó ní í ṣe pẹ̀lú àwọn Ìṣípò Owó ààlà Púùlù (“turnstile”).

Nígbà tí Ẹyọ-owó tí a dáàbò bò bá kọjá ààlà Púùlù kan (fún àpẹẹrẹ, nígbà tí a bá ń ṣí owó kúrò ní Orchard tàbí Sapling), iye owó náà máa ń hàn lórí chain gẹ́gẹ́ bí a ti ṣe é, kí a lè fìdí turnstile múlẹ̀. Nítorí náà, olùṣiṣẹ́ server light-wallet déédéé lè so Àdírẹ́sì IP tó fi Ìṣípò Owó náà ránṣẹ́ mọ́ iye owó tó hàn gbangba. zero-indexer ń dín ìsopọ̀ yẹn kù:

- **shim** kékeré kan (tó ń ṣiṣẹ́ nínú ààyè enclave tí a fìdí rẹ̀ múlẹ̀) wà ní iwájú server light-wallet déédéé.
- Shim náà ń fi àwọn Ìṣípò Owó ààlà Púùlù ránṣẹ́ sí **hub** kan.
- Ní gbogbo nǹkan bíi Búlọ́ọ̀kù 60 (~ìṣẹ́jú 25), hub náà máa ń ṣàyẹ̀wò ìdìpọ̀ náà, á sì tẹ̀ ẹ́ jáde ní ìtòlẹ́sẹẹsẹ tí a ti yí padà.
- Ìbéèrè fún Ìṣípò Owó tún máa ń gba inú hub náà, kí olùṣiṣẹ́ má lè rọrùn láti ṣọ́ bí Àpò Owó ṣe gba Ìṣípò Owó tó ṣẹ̀ṣẹ̀ fi ránṣẹ́.

Shim zero-indexer ń lo ìlànà light-wallet kan náà (ZIP-307), nítorí náà fún àwọn Àpò Owó tó ń ṣe àtìlẹ́yìn fún un, ohun tó yí padà ni Àdírẹ́sì server nìkan. Àwọn àpẹẹrẹ gbogbogbòò ni `zero.zec.rocks:443` àti `shield.fastz.cash:443`. A ń tẹ ipò ìfìdímúlẹ̀ jáde lórí [ZecBlock](https://zecblock.com/network/attestations).

Ó ṣe pàtàkì jù lọ bí o bá ń gbé owó káàkiri àwọn Púùlù, tí o sì fẹ́ ààbò àfikún lòdì sí kí olùṣiṣẹ́ so IP rẹ mọ́ iye owó tó hàn gbangba. Fún ìmúṣiṣẹ́pọ̀ àti fífi owó ránṣẹ́ tí a dáàbò bò déédéé, ó jẹ́ àṣàyàn.

### Ṣíṣiṣẹ́ tìrẹ

Àṣàyàn tó lágbára jù ni láti jẹ́ olùṣiṣẹ́ tìrẹ, èyí tó ń mú ọ̀ràn ìgbẹ́kẹ̀lé kúrò pátápátá. Àwọn server orísun-ìṣí sílẹ̀ pàtàkì ni:

- [lightwalletd](https://github.com/zcash/lightwalletd) (Go)
- [Zaino](https://github.com/zingolabs/zaino) (Rust)
- [ztreamer](https://github.com/zcashlabs/ztreamer) (Rust)
- [zingod](https://zingolabs.org/zingod/) (Zingo Labs)
- [Zinder](/zcash-tech/zinder) (Zcash Foundation, alpha)
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) (Shielded Labs, ojú-ọ̀nà iwájú àkànṣe)

Wọ́n ń ka láti inú validator kíkún, nítorí náà wàá tún fẹ́ [Zebra](/zcash-tech/zebra-full-node) tàbí Zakura. Àwọn àkójọpọ̀ ètò tó wọ́pọ̀ ni:

- Zebra tàbí Zakura + lightwalletd
- Zebra tàbí Zakura + Zaino
- Zakura (tí a fi sínú rẹ̀ tàbí tó wà lókèèrè) + ztreamer
- Zebra tàbí Zakura + zingod
- Zebra tàbí Zakura + Zinder (pẹ̀lú adapter lightwalletd rẹ̀)
- Server light-wallet tó ti wà tẹ́lẹ̀ + shim zero-indexer (fún Àṣírí turnstile)

A ń gbé àwọn server zec.rocks kalẹ̀ pẹ̀lú [Zcash Stack](/guides/zcash-stack), chart Helm orísun-ìṣí sílẹ̀ àti ohun èlò Compose Docker tó ń ṣiṣẹ́ Zebra àti lightwalletd (tàbí Zaino) papọ̀.

## Àwọn Ìtumọ̀ Lọ́nà Ìṣe

### Àkójọ àwọn server

Pẹpẹ Àfihàn [hosh.zec.rocks](https://hosh.zec.rocks/zec) ń tọ́pasẹ̀ àwọn server gbogbogbò àti bí wọ́n ṣe ń ṣiṣẹ́, ó sì ni ibi tí o ti lè ṣàyẹ̀wò ohun tó ń ṣiṣẹ́ gan-an. [status.zec.rocks](https://status.zec.rocks/) ń fi ipò iṣẹ́ hàn. Fún nẹ́tíwọ́ọ̀kì fastz.cash, wo [status.fastz.cash](https://status.fastz.cash). Fún zingod, wo [status.zec.global](https://status.zec.global).

Àwọn server tó wà lórí àwọn pẹpẹ àfihàn gbogbogbò nígbà tí a kọ èyí:

| Server | Àwọn Àlàyé |
|:--|:--|
<<<<<<< Updated upstream
| zec.rocks:443 | A ti ṣe àkójọ àwọn endpoint agbègbè lẹ́gbẹ̀ẹ́ rẹ̀ ní na.zec.rocks, eu.zec.rocks, ap.zec.rocks àti sa.zec.rocks |
| zec-node.cakewallet.com:443 | Lórí domain Cake Wallet |
| zec.0xrpc.io:443 | 0xRPC ló ń ṣiṣẹ́ rẹ̀; ó ń pèsè àwọn endpoint gbogbogbò ọ̀fẹ́ fún ọ̀pọ̀ chain, ó sì ń béèrè fún ẹ̀bùn láti bo agbára iṣẹ́ |
| zaino.unsafe.zec.rocks:443 | Ìgbékalẹ̀ Zaino kan. Ṣàkíyèsí orúkọ host náà, kí o sì kà á sí ohun ìdánwò |
| testnet.zec.rocks:443 | Testnet, pẹ̀lú ìgbékalẹ̀ testnet Zaino kan tí a ṣe àkójọ rẹ̀ ní zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Nẹ́tíwọ́ọ̀kì ztreamer gbogbogbò láti ọ̀dọ̀ Zcash Labs. Ṣàyẹ̀wò status.fastz.cash fún àwọn endpoint agbègbè àti ipò iṣẹ́. |
| zec.global | Endpoint gbogbogbò zingod láti ọ̀dọ̀ Zingo Labs. Ṣàyẹ̀wò status.zec.global. |
| zero.zec.rocks:443 | zero-indexer (Shielded Labs). Ṣe ìmúṣiṣẹpọ̀ bí o ṣe máa ń ṣe; àwọn Ìṣípò Owó turnstile Orchard/Sapling máa ń lọ sí ibùdó àjọlò kan tó máa ń tẹ̀ wọ́n jáde ní ìdìpọ̀, lẹ́yìn tí ó bá ti pò wọ́n pọ̀. Ipò ìjẹ́rìí wà ní [ZecBlock](https://zecblock.com/network/attestations). |
| shield.fastz.cash:443 | Server zero-indexer ti Zcash Labs, ètò kan náà bíi ti zero.zec.rocks. |
=======
| zec.rocks:443 | A tún to àwọn ibi ìpẹ̀kun agbègbè sí ẹ̀gbẹ́ rẹ̀ ní na.zec.rocks, eu.zec.rocks, ap.zec.rocks àti sa.zec.rocks |
| zec-node.cakewallet.com:443 | Wà lórí àgbègbè Cake Wallet |
| zec.0xrpc.io:443 | 0xRPC ló ń ṣiṣẹ́ rẹ̀; ó ń pèsè àwọn ibi ìpẹ̀kun gbogbogbò ọ̀fẹ́ fún ọ̀pọ̀ chain, ó sì ń béèrè ẹ̀bùn láti bo agbára iṣẹ́ |
| zaino.unsafe.zec.rocks:443 | Àpẹẹrẹ Zaino kan. Ṣàkíyèsí orúkọ agbàlejò, ka a sí ohun ìdánwò |
| testnet.zec.rocks:443 | Testnet, pẹ̀lú àpẹẹrẹ testnet Zaino kan tí a tò sí zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Nẹ́tíwọ́ọ̀kì ztreamer gbogbogbò láti ọ̀dọ̀ Zcash Labs. Ṣàyẹ̀wò status.fastz.cash fún àwọn ibi ìpẹ̀kun agbègbè àti ipò wọn. |
| zero.zec.rocks:443 | Ó ń ṣiṣẹ́ [zero-indexer](https://github.com/ShieldedLabs/zero-indexer): mú ìmúdójúìwọ̀n ṣiṣẹ́ bí ó ṣe máa ń rí; àwọn Ìṣípò Owó Orchard ń lọ sí ibùdó àjọpín kan tó ń tẹ̀ wọ́n jáde. Ipò ìjẹ́rìí wà lórí [ZecBlock](https://zecblock.com/network/attestations) |
| shield.fastz.cash:443 | Olùpèsè zero-indexer ti Zcash Labs, ètò kan náà bí ti zero.zec.rocks |
>>>>>>> Stashed changes

Ṣàyẹ̀wò àwọn pẹpẹ àfihàn dípò kí o gbẹ́kẹ̀ lé àkójọ yìí. Àwọn olùṣiṣẹ́ máa ń wá, wọ́n sì máa ń lọ, ojú-ìwé bí èyí sì máa ń di àtijọ́.

### Yíyí server padà nínú Àpò Owó rẹ

Ó yẹ kó o ṣe èyí bí o bá fẹ́ yan olùṣiṣẹ́ tí o gbẹ́kẹ̀ lé, pín ìṣe rẹ káàkiri àwọn olùṣiṣẹ́, tàbí tọ́ka sí server tìrẹ.

Àwọn ọ̀nà inú àkójọ aṣàyàn tó wà ní ìsàlẹ̀ tọ́ nígbà tí a ṣe àtúnṣe ojú-ìwé yìí, ṣùgbọ́n àwọn ojú-ẹ̀rọ Àpò Owó máa ń yí padà, nítorí náà kà wọ́n sí àbá dípò ọ̀nà pàtó. Wa Advanced Settings tàbí àṣàyàn server kan.

#### ZODL

Tẹ́lẹ̀ rí ni Zashi. Aami cog tó wà ní igun òkè ọ̀tún, lẹ́yìn náà Advanced Settings. Tor wà lójú-ìbojú kan náà. ZODL tún ní ọ̀nà abuja Switch server tí ìkùnà ìmúṣiṣẹpọ̀ bá ṣẹlẹ̀ nítorí server náà kò tíì ṣe àtúnṣe.

Lórí Android láti ẹ̀yà 3.20.0, ojú-ìbojú server ní ọ̀nà ìsopọ̀ mẹ́ta: **Private** (àwọn server ti ZODL lórí OHTTP, èyí tó jẹ́ àṣàyàn àìyípadà), **Public** (server gbogbogbò tó yára jù, tí a ń yí padà láìfọwọ́sí) àti **Manual** (server tí o yàn, títí kan èyí tí o ṣe àdáni). Server àdáni tí o ṣètò ṣáájú àtúnṣe náà ṣì wà bí ó ti wà.

#### Zkool

Arọ́pò Ywallet ni, láti ọ̀dọ̀ Olùdàgbàsókè Sọ́fítíwọ̀ kan náà (a kò tún ń tọ́jú Ywallet fúnra rẹ̀, kò sì lè tẹ̀lé nẹ́tíwọ́ọ̀kì náà lẹ́yìn Ironwood). Aami gear (Open Settings) tó wà ní òkè ojú-ìbojú àwọn àkọọ́lẹ̀, lẹ́yìn náà pápá Light Node Server. Bọ́tìnì àkójọ tó wà lẹ́gbẹ̀ẹ́ rẹ̀ máa ń jẹ́ kí o yan lára àwọn server tí a mọ̀, Switch Direct / Tor / Nym / Proxy tó wà ní ìsàlẹ̀ rẹ̀ sì máa ń ṣètò bí Àpò Owó ṣe ń sopọ̀.

#### Zingo

Akojọ hamburger tó wà ní igun òkè òsì, lẹ́yìn náà Settings, lẹ́yìn náà yí lọ sí ìsàlẹ̀.

![Zingo server settings](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

Akojọ hamburger tó wà ní igun òkè òsì, lẹ́yìn náà Settings, lẹ́yìn náà Advanced.

![eZcash server settings](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

A ya àwọn àwòrán iboju wọ̀nyẹn ní Oṣù Kẹta 2025, àwọn ìtújáde tuntun sì ti jáde fún àwọn app náà láti ìgbà yẹn, nítorí náà àwọn bọ́tìnì lè ti yí ibi padà.

## Àwọn Àṣìṣe Tó Wọ́pọ̀

**Ríronú pé server lè ka àwọn Ìṣípò Owó rẹ**. Kò lè ṣe bẹ́ẹ̀. Àwọn kọ́kọ́rọ́ rẹ dúró lórí ẹ̀rọ rẹ, iye owó àti Ọ̀rọ̀ Ìfiránṣẹ́ inú àwọn Ìṣípò Owó tí a dáàbò bò pátápátá sì dúró ní ìpamọ́—kódà lọ́wọ́ ọ̀tá tó ti ti gba ìṣàkóso server náà.

**Rírá “Tí a dáàbò bò” bí “ìsopọ̀ aláìlórúkọ”**. Àwọn Ìṣípò Owó tí a dáàbò bò ń dáàbò bo ohun tó ń ṣẹlẹ̀ lórí blockchain. Àdírẹ́sì IP rẹ àti àkókò tí o fi ń ṣe ìṣe jẹ́ ìpele ọ̀tọ̀, ìpele yẹn gan-an sì ni server ń rí.

**Ríronú pé Tor máa ń mú gbogbo àmì kúrò**. Tor ń fi àdírẹ́sì IP rẹ pamọ́ fún server, ṣùgbọ́n kò yí ohun tí server ń kọ́ látinú àwọn ìbéèrè rẹ padà, ó sì ń mú kí ìmúṣiṣẹpọ̀ lọ́ra.

**Gbígbẹ́kẹ̀ lé àkójọ server kan lórí ojú-ìwé wiki**. Àwọn olùṣiṣẹ́ máa ń wá, wọ́n sì máa ń lọ. Ṣàyẹ̀wò [hosh.zec.rocks](https://hosh.zec.rocks/zec) àti [status.fastz.cash](https://status.fastz.cash) láti mọ ohun tó ń ṣiṣẹ́ gan-an kí o tó tọ́ka Àpò Owó rẹ sí ohunkóhun.

## Àkótán

Àwọn Àpò Owó fẹ́ẹ̀rẹ́ máa ń fún ọ ní Púùlù tí a dáàbò bò láìgba àyè púpọ̀ lórí disiki, èyí sì jẹ́ àṣàyàn tó dára. Ṣùgbọ́n mọ ohun tí o ń fi rọ́pò. Server kò lè gba owó rẹ tàbí ka iye owó tí a dáàbò bò, ṣùgbọ́n ó lè rí àdírẹ́sì IP rẹ àti ìgbà tí o bá ṣe Ìṣípò Owó. Lo ọ̀nà Tor, yan olùṣiṣẹ́ rẹ pẹ̀lú ète, tàbí ṣiṣẹ́ tìrẹ.

## Àwọn Ojú-ìwé Tó Jọmọ́

- [Ta Ló Lè Rí Zcash Payment](/start-here/who-can-see-your-zcash-payment) — àlàyé ìpele olùbẹ̀rẹ̀ lórí ìbéèrè kan náà.
- [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) — bí ìsopọ̀ àṣírí ti ZODL ṣe ń fi àdírẹ́sì IP rẹ pamọ́ fún àwọn server rẹ, àti bí ó ṣe yàtọ̀ sí Tor.
- [Ohun Tí Block Explorer Lè Rí](/zcash-tech/what-a-block-explorer-can-see) — ohun tó hàn lórí on-chain, ní ìfiwéra pẹ̀lú ohun tó hàn lójú server.
- [Zaino](/zcash-tech/zaino) — àwọn àwòrán ètò àti ipa tó gbòòrò jù ti indexer Rust.
- [Zinder](/zcash-tech/zinder) — indexer alpha ti Zcash Foundation, tó ń pèsè iṣẹ́ fún àwọn Àpò Owó fẹ́ẹ̀rẹ́ nípasẹ̀ adapter tó bá lightwalletd mu.
- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) — validator tí server Àpò Owó fẹ́ẹ̀rẹ́ ń kà láti ọ̀dọ̀ rẹ̀.
- [Zakura Nódù](/zcash-tech/zakura-node) — Nódù Kíkún míì (tí a pín jáde láti inú Zebra, pẹ̀lú pruning àti snapshots).
- [Zcash Ìmúṣiṣẹpọ̀ Àpò Owó](/zcash-tech/zcash-wallet-syncing) — bí Àpò Owó rẹ ṣe ń ṣiṣẹ́ lórí àwọn compact blocks tí server ń fi ránṣẹ́.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — indexer Rust tó ní iṣẹ́ gíga tí nẹ́tíwọ́ọ̀kì fastz.cash ń lò.
- [zingod](https://zingolabs.org/zingod/) — indexer iṣẹ́ gidi Zingo Labs.
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) — iwájú iṣẹ́ Shielded Labs tí a jẹ́rìí sí fún àwọn ìṣípò ààlà Púùlù aláṣírí.

**Ìtúnṣe tó kẹ́yìn:** Oṣù Kejìlá 2026
