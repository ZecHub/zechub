<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-ewé"/>
</a>


# Zcash Nódù Lightwallet

## Àkótán

* Ọ̀pọ̀ ènìyàn ló ń lo Zcash nípasẹ̀ light wallet, èyí tí kì í ṣe ìgbàsílẹ̀ gbogbo blockchain. Dípò bẹ́ẹ̀, ó máa ń bá server kan sọ̀rọ̀, èyí tí ó ti ṣe iṣẹ́ náà tẹ́lẹ̀.
* Àwọn sọ́fítíwè mẹ́ta ni a sábà máa ń lò láti ṣiṣẹ́ fún light wallets lónìí: **lightwalletd** (ìpilẹ̀ṣẹ̀, Go), **Zaino** (ohùndárúkọ Rust), àti **ztreamer** (ohùndárúkọ Rust tó ní iṣẹ́ gíga láti ọ̀dọ̀ Zcash Labs tó ń ṣiṣẹ́ nẹ́tíwọ́ọ̀kì fastz.cash gbogbogbò).
* Àwọn kọ́kọ́rọ́ rẹ kì í jáde kúrò lórí ẹ̀rọ rẹ, server náà kò sì lè ná owó rẹ tàbí ka iye owó àti Ọ̀rọ̀ Ìfiránṣẹ́ inú àwọn Ìṣípò Owó tí a dáàbò bò ní kíkún.
* Ohun tí server lè mọ̀ dáadáa ni Àdírẹ́sì IP rẹ àti àkókò ìgbòkègbodò rẹ — àwọn Ìṣípò Owó tí a dáàbò bò ń dáàbò bo ohun tó ń ṣẹlẹ̀ lórí blockchain, kì í ṣe ìsopọ̀ rẹ sí server náà.
* Tor ń yọ àmì ìdánimọ̀ IP kúrò; ó wà nínú àwọn Àpò Owó tí a kọ́ lórí `zcash_client_backend`, àti nínú ZODL ó jẹ́ ètò kan nínú Àwọn Ètò Àfikún.
* ZODL fún Android (3.20.0 àti àwọn ẹ̀yà tó tẹ̀ lé e) tún máa ń fi IP rẹ pamọ́ láìṣe àtúnṣe sí ètò àkọ́kọ́, pẹ̀lú ìsopọ̀ àṣírí lórí [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http): olùrànṣẹ́ máa ń rí IP rẹ ṣùgbọ́n kò rí àwọn ìbéèrè rẹ, ẹnu-ọ̀nà ZODL sì máa ń rí àwọn ìbéèrè rẹ ṣùgbọ́n kò rí IP rẹ.
* O lè yí server tí Àpò Owó rẹ ń lò padà, tàbí kí o ṣiṣẹ́ tìrẹ — gbogbo lightwalletd, Zaino, àti ztreamer jẹ́ orísun-ìmọ̀.

## Àlàyé Pàtàkì

Ọ̀pọ̀ ènìyàn ló ń lo Zcash nípasẹ̀ light wallet, èyí tí kì í ṣe ìgbàsílẹ̀ gbogbo blockchain. Dípò bẹ́ẹ̀, ó máa ń bá server kan sọ̀rọ̀, èyí tí ó ti ṣe iṣẹ́ náà tẹ́lẹ̀. Ojú-ewé yìí ṣàlàyé ohun tí àwọn server wọ̀nyẹn jẹ́, ohun tí wọ́n lè rí àti ohun tí wọn kò lè rí nípa rẹ, bí o ṣe lè darí ìsopọ̀ rẹ lórí Tor, àti bí o ṣe lè yí server tí Àpò Owó rẹ ń lò padà.

Àwọn sọ́fítíwè mẹ́ta ni a sábà máa ń lò láti ṣiṣẹ́ fún light wallets lónìí. **lightwalletd** ni iṣẹ́ ìpilẹ̀ṣẹ̀, tí a kọ ní Go. **Zaino** jẹ́ ohùndárúkọ tuntun tí a kọ ní Rust, tí a ṣe gẹ́gẹ́ bí apá iṣẹ́ píparẹ́ zcashd. **ztreamer** jẹ́ ohùndárúkọ Rust tó ní iṣẹ́ gíga láti ọ̀dọ̀ Zcash Labs tó ń ṣiṣẹ́ nẹ́tíwọ́ọ̀kì fastz.cash gbogbogbò.

### Ohun tí server light wallet ń ṣe

Server light wallet wà láàárín Àpò Owó rẹ àti blockchain Zcash, ó sì ń fún un ní àwòrán chain tí kò gba ìwọ̀n bandiwidi púpọ̀. Ó ṣe nǹkan mẹ́ta fún ọ.

Ó pèsè àwọn Búlọ́ọ̀kù kéékèèké. Dípò àwọn Búlọ́ọ̀kù gbogbo, ó ń fi fọ́ọ̀mù kéékèèké ránṣẹ́ tí ó ní ohun tí Àpò Owó nílò láti mọ ìsanwó sí Àdírẹ́sì rẹ tí a dáàbò bò, mọ ìná Ẹyọ-owó rẹ, àti láti ṣe àtúnṣe àwọn ẹlẹ́rìí rẹ.

Ó ń gbé àwọn Ìṣípò Owó rẹ kọjá. Nígbà tí o bá fi ránṣẹ́, Àpò Owó rẹ ń fi Ìṣípò Owó tí ó ti parí fún server náà, ó sì ń gbé e jáde sí nẹ́tíwọ́ọ̀kì.

Ó ń dáhùn àwọn ìbéèrè nípa chain, bí gíga lọwọlọwọ àti ìsọfúnni Owó Nẹ́tíwọ́ọ̀kì tí Àpò Owó rẹ nílò.

Àpò Owó rẹ ṣì ń ṣe iṣẹ́ àṣírí ní agbègbè lórí ẹ̀rọ rẹ. Ó tọ́jú àwọn kọ́kọ́rọ́ rẹ, ó ń ṣe ìṣíṣí ìpamọ́ ìdánwò àwọn Búlọ́ọ̀kù láti rí àwọn Ẹyọ-owó rẹ, ó sì ń kọ àti fọwọ́ sí àwọn Ìṣípò Owó lórí ẹ̀rọ rẹ.

### Ohun tí server lè rí àti ohun tí kò lè rí

Èyí ni apá tí ó rọrùn láti ṣàṣìṣe lóye. Àwọn kọ́kọ́rọ́ rẹ kì í jáde kúrò lórí ẹ̀rọ rẹ, ṣùgbọ́n ìyẹn kò túmọ̀ sí pé server kò mọ ohunkóhun nípa rẹ.

Ìtọ́kasí níbí ni àwòṣe ewu app Àpò Owó [Zcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html), ó yẹ kí o kà á ní kíkún bí o bá bìkítà nípa èyí. Ó ṣàlàyé onírúurú ọ̀nà tí alátakò lè gbà kọlu. Èyí tó ṣe pàtàkì fún ojú-ewé yìí ni alátakò tó lè ṣọ́ ìrìnàjò dátà láàárín Àpò Owó rẹ àti Íńtánẹ́ẹ̀tì, àti láàárín server àti Íńtánẹ́ẹ̀tì. Ẹni tó ń ṣiṣẹ́ server náà wà lára ipò yẹn ní ti gidi, nítorí Àpò Owó rẹ ń sopọ̀ mọ́ wọn tààrà.

Ẹ jẹ́ ká kọ́kọ́ wo ohun tí a dáàbò bò. Lòdì sí gbogbo alátakò inú àwòṣe náà, títí kan ẹni tó ti gba àkóso server náà, “kò lè mọ èyíkéyìí nínú ohun èlò kọ́kọ́rọ́ ìkọ̀kọ̀ ti olùlò (spending keys, viewing keys, seed phrase, àti bẹ́ẹ̀ bẹ́ẹ̀ lọ)”, kò lè jí owó rẹ, kò sì lè mú kí o fi owó ránṣẹ́ tí o kò fẹ́ fi ránṣẹ́. Iye owó àti Ọ̀rọ̀ Ìfiránṣẹ́ inú àwọn Ìṣípò Owó tí a dáàbò bò ní kíkún ṣì wà ní ìpamọ́.

Lẹ́yìn náà, ohun tí a kò dáàbò bò wà. Àwòṣe ewu náà tọ́ka sí àwọn àìlera wọ̀nyí sí alátakò tó ń ṣọ́ ìrìnàjò dátà:

| Àìlera | Báwo |
|:--|:--|
| Mímọ ẹni tí o jẹ́ | “Alátakò mọ Àdírẹ́sì IP olùlò, èyí tó lè ṣamọ̀nà rẹ̀ sí ìdánimọ̀ gidi olùlò náà” |
| Mímọ ní àfojúsùn ibi tí o wà | Wíwo Àdírẹ́sì IP rẹ “níbi ìkójọ dátà àgbègbè láti fojú díwọ̀n ibi tí wọ́n wà” |
| Mímọ pé o fi Ìṣípò Owó tí a dáàbò bò ránṣẹ́ tàbí gbà, àti ìgbà tí o ṣe bẹ́ẹ̀ | Ìfìránṣẹ́ “ń lo bandiwidi púpọ̀ sí i, èyí tí a lè rí bí ó tilẹ̀ jẹ́ pé ìsopọ̀ náà wà ní ìpamọ́”. Àwòṣe náà ṣàkíyèsí pé server náà fúnra rẹ̀ lè rí ìṣe fífi ránṣẹ́ àti gbígbà |
| Kíkà iye Ìṣípò Owó tí o ti ṣe ní àkókò kan | Àpẹẹrẹ bandiwidi kan náà, ṣùgbọ́n tí a ṣọ́ fún àkókò gígùn sí i |
| Rírí àpẹẹrẹ Ìsanwó tó ń tún ara rẹ̀ ṣe | Ṣíṣọ ìgbà tí ìgbòkègbodò bá ṣẹlẹ̀ |
| Ṣíṣàyẹ̀wò bóyá Àdírẹ́sì kan jẹ́ tìrẹ | Alátakò tó ti mọ Àdírẹ́sì kan “lè fi owó ránṣẹ́ sí Àdírẹ́sì náà, kí ó sì ṣọ́ bóyá ìfúnpò bandiwidi máa ń ṣẹlẹ̀” láti inú Àpò Owó rẹ nígbà tí ó bá ń gba a |

Àwòṣe náà tún ṣàkíyèsí pé ọ̀ràn tí ó wọ́pọ̀ rò pé “ìbáṣepọ̀ ìgbẹ́kẹ̀lé wà láàárín olùlò àti olùṣiṣẹ́ server lightwalletd”.

Nítorí náà, àkótán òtítọ́ ni èyí. Server light wallet kò lè ná owó rẹ, kò sì lè ka iye owó tàbí Ọ̀rọ̀ Ìfiránṣẹ́ inú àwọn Ìṣípò Owó rẹ tí a dáàbò bò. Ohun tí ó lè mọ̀ dáadáa ni Àdírẹ́sì IP rẹ àti àkókò ìgbòkègbodò rẹ, àwọn méjèèjì sì lè sọ púpọ̀ nípa ènìyàn kan. Àwọn Ìṣípò Owó tí a dáàbò bò ń dáàbò bo ohun tó ń ṣẹlẹ̀ lórí blockchain. Wọn kì í fi ìsopọ̀ rẹ sí server pamọ́ fúnra wọn.

## Àwòrán / Àfiwé

Ronú nípa ilé ìkàwé gbogbogbò kan tó ní gbogbo ìwé ìròyìn tí a ti tẹ̀ jáde rí. Nódù Kíkún dà bí òǹkàwé tó mú gbogbo ibi ìpamọ́ náà lọ sílé. Light wallet dà bí òǹkàwé tó béèrè lọ́wọ́ akọ̀wé ìkàwé fún àkótán ojoojúmọ́ dípò bẹ́ẹ̀ — bébà tín-ín-rín tó ní ohun tó tó láti mọ bóyá ohunkóhun kan òun lọ́kàn.

A ti fi èdìdì dì àkótán náà: akọ̀wé ìkàwé kó o jọ láìlè ka àwọn ohun tó ṣe pàtàkì sí ọ, ìwọ náà á sì ṣí i nílé pẹ̀lú kọ́kọ́rọ́ tìrẹ. Èyí ni Búlọ́ọ̀kù kéékèèké, ṣíṣí rẹ̀ sì ni ìṣíṣí ìpamọ́ ìdánwò lórí ẹ̀rọ rẹ.

Ṣùgbọ́n akọ̀wé ìkàwé ṣì rí òǹkàwé tó wọlé, àkókò tó wọlé, àti bí ìdìpọ̀ tó gbé jáde ṣe nípọn tó. Èyí ni Àdírẹ́sì IP àti àkókò náà — ohun tí a lè rí láti ẹ̀bá tábìlì, bí a ti fi èdìdì dì lẹ́tà náà dáadáa tó. Tor dà bí fífi ojiṣẹ́ aláìlórúkọ ránṣẹ́: akọ̀wé ìkàwé ṣì ń fi ìdìpọ̀ kan náà léni lọ́wọ́, ṣùgbọ́n kò mọ ilé ẹni tó ń gbé e lọ mọ́.

## Àlàyé Jinlẹ̀

### Ṣíṣe ìdarí lórí Tor

Tor ń já ìsopọ̀ láàárín Àdírẹ́sì IP rẹ àti ìrìnàjò dátà Àpò Owó rẹ, ó sì ń yọ àmì ìdánimọ̀ tó lágbára jù nínú tábìlì tó wà lókè kúrò.

Ìtìlẹ́yìn wà nínú àwọn ilé-ìkàwé Rust tí ọ̀pọ̀ Àpò Owó Zcash ń lò gẹ́gẹ́ bí ìpìlẹ̀. zcash_client_backend ní modúlù Tor tí a kọ lórí [Arti](https://tpo.pages.torproject.net/core/arti/), ìmúṣẹ́ Rust ti Tor, kí Àpò Owó lè darí ìmúṣiṣẹpọ̀, ìgbéjáde Ìṣípò Owó, àti ìwádìí iye owó gba Tor láìfi oníbàárà Tor ọ̀tọ̀ ránṣẹ́.

Àwọn Olùdàgbàsókè Sọ́fítíwè Zaino ń ṣe àríyànjiyàn kan náà, wọ́n sì tọ́ka tààrà sí àwòṣe ewu náà: “ìfẹ́ wà láti lo àwọn ìlànà ìrìnnà aláìlórúkọ (bí Nym tàbí Tor) láti bo ìdánimọ̀ àwọn oníbàárà mọ́ kúrò lọ́dọ̀ àwọn server atọ́ka ti Zcash”.

Nínú **ZODL**, Tor jẹ́ ètò kan nínú Àwọn Ètò Àfikún. Àkọsílẹ̀ ìtúsílẹ̀ Àpò Owó náà tọ́ka àwọn olùlò sí ipò ìsopọ̀ ọwọ́ “pẹ̀lú mímú Tor ṣiṣẹ́ nínú Àwọn Ètò Àfikún” bí wọ́n “bá fẹ́ dín ìfarahàn metadata kù”, app náà sì fún ọ ní àǹfààní láti tan Tor síwájú kí o tó mú Àpò Owó padà bọ̀ sípò, èyí sì ni àkókò tí a bá so Àdírẹ́sì IP tuntun mọ́ gbogbo ìtàn Àpò Owó bí kò bá sí bẹ́ẹ̀.

Àwọn kókó ìkìlọ̀ méjì wà. Tor ń fi Àdírẹ́sì IP rẹ pamọ́ fún server, ṣùgbọ́n kò yí ohun tí server mọ̀ láti inú àwọn ìbéèrè tí o ṣe padà. Ìdarí alúbọ́sà ń fi àkókò ìdádúró kún un, nítorí náà ìmúṣiṣẹpọ̀ máa ń pé sí i. Ṣíṣiṣẹ́ server tìrẹ ń yanjú ọ̀rọ̀ ìgbẹ́kẹ̀lé ní ọ̀nà mìíràn, nítorí ìwọ ni olùṣiṣẹ́ náà.

### Ìsopọ̀ Àṣírí lórí OHTTP

Láti ìgbà 3.20.0 (Oṣù kọkànlá 2026), ZODL fún Android máa ń sopọ̀ mọ́ àwọn ẹ̀rọ olupin rẹ̀ nípasẹ̀ [Oblivious HTTP](/zcash-tech/oblivious-http) gẹ́gẹ́ bí àṣà. Àpò Owó náà máa ń dì ìbéèrè kọ̀ọ̀kan mọ́ fún ẹnu-ọ̀nà ZODL ti OHTTP, ó sì máa ń fi í ránṣẹ́ gba àtúnsopọ̀ tí olùdarí aláìbáṣepọ̀ ń ṣiṣẹ́. Àtúnsopọ̀ náà rí Àdírẹ́sì IP rẹ, ṣùgbọ́n kò rí ìbéèrè náà; ẹnu-ọ̀nà náà àti lightwalletd tó wà lẹ́yìn rẹ̀ rí ìbéèrè náà, ṣùgbọ́n Àdírẹ́sì àtúnsopọ̀ nìkan ni wọ́n rí. Èyí máa ń dáàbò bò ọ́ kìkì nígbà tí àwọn olùdarí àtúnsopọ̀ àti ẹnu-ọ̀nà kò bá da àwọn àkọsílẹ̀ wọn pọ̀, ó sì kan àwọn ẹ̀rọ olupin ti ZODL fúnra rẹ̀ nìkan, kì í ṣe ẹ̀rọ olupin àdáni tí o bá yàn fúnra rẹ.

### Zaino, ohùndárúkọ Rust

[Zaino](/zcash-tech/zaino) jẹ́ ohùndárúkọ tí ẹgbẹ́ Zingo kọ ní Rust, tí a ṣe láti rọ́pò lightwalletd gẹ́gẹ́ bí apá iṣẹ́ píparẹ́ zcashd. Ó ń ṣiṣẹ́ fún àwọn oníbàárà light, àwọn oníbàárà full, àti àwọn olùwádìí Búlọ́ọ̀kù, ó ń ka dátà chain tí “yálà Zebra tàbí olùdánilẹ́rìí full zcashd” tọ́jú.

Ìdàgbàsókè rẹ̀ ń lọ lọ́wọ́, a sì ṣe ìtúsílẹ̀ ẹ̀yà 0.10.1 ní Oṣù Kẹsàn-án 2026. Ó ń gbìyànjú láti bá lightwalletd mu níbi tí ó bá ṣeé ṣe, kí Àpò Owó lè tọ́ka sí i láìsí àtúkọ.

Zaino ní ojú-ewé tirẹ̀ pẹ̀lú àwọn àwòrán ìṣètò, nítorí náà ojú-ewé yìí ń ṣàlàyé ipa rẹ̀ gẹ́gẹ́ bí server light wallet nìkan.

### ztreamer àti fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer) jẹ́ olupin atọ́ka àti light-wallet tó ní iṣẹ́ gíga Zcash, tí a kọ ní Rust láti ọwọ́ Zcash Labs. A ṣe é fún ìdádúró kékeré àti ìgbéjáde gíga, ó sì ń ṣiṣẹ́ fún nẹ́tíwọ́ọ̀kì atọ́ka gbogbogbòò [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) (tí a kéde rẹ̀ ní 19 Oṣù kọkànlá 2026).

fastz.cash ń ṣiṣẹ́ àwọn server ìpẹ̀kun agbègbè (Lọ́wọ́lọ́wọ́, Frankfurt, London, Virginia, Oregon, São Paulo, Singapore, àti Osaka). Agbègbè kọ̀ọ̀kan ní nódù kíkún tirẹ̀ àti atọ́ka ztreamer agbègbè. Ìparí TLS wà ní nódù náà. Àkókò àárín tí a wọn láti ìpè GetLatestBlock dé ìdáhùn àkọ́kọ́ jẹ́ nǹkan bí 35 ms kárí ayé. A sọ pé ìmúṣiṣẹpọ̀ ààyè Búlọ́ọ̀kù yára tó ~3× ju lightwalletd tuntun lọ, pẹ̀lú àyè atọ́ka kékeré (~18 GB), èyí tó mú kí fífi àwọn ibi ìpẹ̀kun àfikún sí i rọrùn.

Ipò àti ibi ìpẹ̀kun tó sún mọ́ ọ jù: [status.fastz.cash](https://status.fastz.cash).

**Àkíyèsí Àṣírí:** fastz.cash tún ń ṣiṣẹ́ iṣẹ́ wallet-pir ti Valar Group. Àwọn olùlò Vizor lè lò ó lónìí fún àwọn ìbéèrè ìmúṣiṣẹpọ̀ àṣírí tí ń dín metadata tí server ń mọ̀ nípa Ẹyọ-owó tàbí àwọn àyè tí a ń béèrè kù. Èyí jẹ́ ìpele àṣírí àfikún lórí àwòṣe ewu light wallet tí a ṣàlàyé lókè; kò rọ́pò Tor tàbí yíyan olùṣiṣẹ́.

ztreamer jẹ́ orísun-ìmọ̀, a sì lè ṣiṣẹ́ rẹ̀ lọ́tọ̀ (nódù Zakura tí a so mọ́ inú rẹ̀ tàbí ipò jíjìnnà). Bí lightwalletd àti Zaino, ó ń ṣiṣẹ́ ìlànà light wallet lórí gRPC. Ìdàgbàsókè rẹ̀ ń lọ lọ́wọ́, a sì gbé e kalẹ̀ fún amáyédẹrùn iṣelọpọ àti gẹ́gẹ́ bí ibi ìdánwò fún àwọn àtúnṣe ìlànà light wallet lọ́jọ́ iwájú.

### Ṣíṣiṣẹ́ tìrẹ

Ọ̀nà tó lágbára jù ni láti jẹ́ olùṣiṣẹ́ tìrẹ, èyí tó ń mú ọ̀rọ̀ ìgbẹ́kẹ̀lé kúrò pátápátá. Gbogbo server mẹ́ta jẹ́ orísun-ìmọ̀: [lightwalletd](https://github.com/zcash/lightwalletd) ní Go, [Zaino](https://github.com/zingolabs/zaino) ní Rust, àti [ztreamer](https://github.com/zcashlabs/ztreamer) ní Rust. Wọ́n ń ka láti ọ̀dọ̀ olùdánilẹ́rìí kíkún, nítorí náà o tún máa fẹ́ [Zebra](/zcash-tech/zebra-full-node) tàbí Zakura. A fi àwọn server zec.rocks sílẹ̀ pẹ̀lú [Zcash Stack](/guides/zcash-stack), àwòrán Helm orísun-ìmọ̀ àti ohun èlò Compose Docker tí ń ṣiṣẹ́ Zebra àti lightwalletd papọ̀.

## Ìtumọ̀ Nínú Ìṣe

### Àkójọ server

Pẹpẹ Àfihàn [hosh.zec.rocks](https://hosh.zec.rocks/zec) ń tọ́pa àwọn server gbogbogbò àti bí wọ́n ṣe wà ní ipò tó dára, ó sì ni ibi tí o ti lè ṣàyẹ̀wò ohun tó ń ṣiṣẹ́ gan-an. [status.zec.rocks](https://status.zec.rocks/) ń fi ipò iṣẹ́ hàn. Fún nẹ́tíwọ́ọ̀kì fastz.cash, wo [status.fastz.cash](https://status.fastz.cash).

Àwọn server tó wà lórí pẹpẹ àfihàn yẹn nígbà tí a kọ èyí:

| Server | Àlàyé |
|:--|:--|
| zec.rocks:443 | A tún to àwọn ibi ìpẹ̀kun agbègbè sí ẹ̀gbẹ́ rẹ̀ ní na.zec.rocks, eu.zec.rocks, ap.zec.rocks àti sa.zec.rocks |
| zec-node.cakewallet.com:443 | Wà lórí àgbègbè Cake Wallet |
| zec.0xrpc.io:443 | 0xRPC ló ń ṣiṣẹ́ rẹ̀; ó ń pèsè àwọn ibi ìpẹ̀kun gbogbogbò ọ̀fẹ́ fún ọ̀pọ̀ chain, ó sì ń béèrè ẹ̀bùn láti bo agbára iṣẹ́ |
| zaino.unsafe.zec.rocks:443 | Àpẹẹrẹ Zaino kan. Ṣàkíyèsí orúkọ agbàlejò, ka a sí ohun ìdánwò |
| testnet.zec.rocks:443 | Testnet, pẹ̀lú àpẹẹrẹ testnet Zaino kan tí a tò sí zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Nẹ́tíwọ́ọ̀kì ztreamer gbogbogbò láti ọ̀dọ̀ Zcash Labs. Ṣàyẹ̀wò status.fastz.cash fún àwọn ibi ìpẹ̀kun agbègbè àti ipò wọn. |
| zero.zec.rocks:443 | Ó ń ṣiṣẹ́ [zero-indexer](https://github.com/ShieldedLabs/zero-indexer): mú ìmúdójúìwọ̀n ṣiṣẹ́ bí ó ṣe máa ń rí; àwọn Ìṣípò Owó Orchard ń lọ sí ibùdó àjọpín kan tó ń tẹ̀ wọ́n jáde. Ipò ìjẹ́rìí wà lórí [ZecBlock](https://zecblock.com/network/attestations) |
| shield.fastz.cash:443 | Olùpèsè zero-indexer ti Zcash Labs, ètò kan náà bí ti zero.zec.rocks |

Ṣàyẹ̀wò àwọn pẹpẹ àfihàn dípò gbígbẹ́kẹ̀lé àkójọ yìí. Àwọn olùṣiṣẹ́ máa ń bẹ̀rẹ̀, wọ́n sì máa ń lọ, ojú-ewé bí èyí sì máa ń di àtijọ́.

### Yíyí server padà nínú Àpò Owó rẹ

Ó yẹ láti ṣe bí o bá fẹ́ yan olùṣiṣẹ́ tí o gbẹ́kẹ̀lé, pín ìgbòkègbodò láàárín àwọn olùṣiṣẹ́, tàbí tọ́ka sí server tìrẹ.

Àwọn ọ̀nà inú àkójọ aṣàyàn tó wà nísàlẹ̀ tọ́ nígbà tí a ṣe àtúnṣe ojú-ewé yìí, ṣùgbọ́n àwọn ojú-ẹ̀rọ Àpò Owó máa ń yí padà; nítorí náà, lo wọn gẹ́gẹ́ bí ìtọ́nisọ́nà, kì í ṣe ọ̀nà pàtó. Wá Àwọn Ètò Àfikún tàbí àṣàyàn server.

#### ZODL

Tẹ́lẹ̀ rí ni Zashi. Tẹ àmì àgùntàn ètò tó wà ní igun òkè ọ̀tún, lẹ́yìn náà yan Àwọn Ètò Àfikún. Tor wà lórí ojú ìfihàn kan náà. ZODL tún ní àṣàyàn Yí server padà nígbà tí ìmúṣiṣẹpọ̀ bá kùnà nítorí server náà kò tíì ṣe àtúnṣe sí.

Lórí Android láti ẹ̀dà 3.20.0, ojú ìbòjú olupin ní àwọn ọ̀nà ìsopọ̀ 3: **Aládàáni** (àwọn olupin ti ZODL lórí OHTTP, èyí tí a ṣètò gẹ́gẹ́ bí àṣàyàn àkọ́kọ́), **Gbangba** (olupin gbangba tó yára jù, tí a yí padà sí láìfọwọ́sí) àti **Àfọwọ́ṣe** (olupin tí o yàn, títí kan èyí tí o ṣe àdáni). Olupin àdáni tí o ṣètò ṣáájú ìmúdójúìwọ̀n náà yóò dúró bí ó ti wà.

#### Zkool

Olórí àrọ́pò Ywallet ni, láti ọ̀dọ̀ olùdàgbàsókè kan náà (a kò tún ń ṣàkóso Ywallet fúnra rẹ̀, kò sì lè tẹ̀lé nẹ́tíwọ́ọ̀kì lẹ́yìn Ironwood). Tẹ àmì jia (Ṣí Ètò) tó wà ní òkè ojú ìfihàn àwọn àkántì, lẹ́yìn náà lọ sí pápá Server Nódù Light. Bọ́tìnì àkójọ tó wà lẹ́gbẹ̀ẹ́ rẹ̀ yóò jẹ́ kí o yan lára àwọn server tí a ti mọ̀, yíyí Direct / Tor / Nym / Proxy tó wà nísàlẹ̀ rẹ̀ sì ń ṣètò bí Àpò Owó ṣe ń sopọ̀.

#### Zingo

Tẹ àmì àkójọ mẹ́ta tó wà ní igun òkè òsì, lẹ́yìn náà yan Ètò, kí o sì sọ̀kalẹ̀.

![Zingo server settings](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

Tẹ àmì àkójọ mẹ́ta tó wà ní igun òkè òsì, lẹ́yìn náà yan Ètò, kí o sì yan Àfikún.

![eZcash server settings](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

A ya àwọn àwòrán-ojú wọ̀nyẹn ní Oṣù Kẹta 2025, àwọn app náà sì ti ṣe àwọn ìtúsílẹ̀ láti ìgbà náà, nítorí náà àwọn bọ́tìnì lè ti yí ibi padà.

## Àṣìṣe Tó Wọ́pọ̀

**Ríronú pé server lè ka àwọn Ìṣípò Owó rẹ**. Kò lè ṣe bẹ́ẹ̀. Àwọn kọ́kọ́rọ́ rẹ dúró lórí ẹ̀rọ rẹ, iye owó àti Ọ̀rọ̀ Ìfiránṣẹ́ inú àwọn Ìṣípò Owó tí a dáàbò bò ní kíkún sì wà ní ìpamọ́ — kódà lòdì sí alátakò tó ti gba àkóso server náà.

**Kíka “shielded” sí “ìsopọ̀ aláìlórúkọ”**. Àwọn Ìṣípò Owó tí a dáàbò bò ń dáàbò bo ohun tó ń ṣẹlẹ̀ lórí blockchain. Àdírẹ́sì IP rẹ àti àkókò ìgbòkègbodò rẹ jẹ́ ìpele ọ̀tọ̀, ìpele náà gan-an sì ni server ń rí.

**Ríronú pé Tor ń pa gbogbo àmì rẹ́**. Tor ń fi Àdírẹ́sì IP rẹ pamọ́ fún server, ṣùgbọ́n kò yí ohun tí server mọ̀ láti inú àwọn ìbéèrè tí o ṣe padà, ó sì ń fi àkókò ìdádúró kún ìmúṣiṣẹpọ̀.

**Gbígbẹ́kẹ̀lé àkójọ server tó wà lórí ojú-ewé wiki**. Àwọn olùṣiṣẹ́ máa ń bẹ̀rẹ̀, wọ́n sì máa ń lọ. Ṣàyẹ̀wò [hosh.zec.rocks](https://hosh.zec.rocks/zec) àti [status.fastz.cash](https://status.fastz.cash) láti mọ ohun tó ń ṣiṣẹ́ gan-an kí o tó tọ́ka Àpò Owó rẹ sí ohunkóhun.

## Àkótán

Light wallets fún ọ ní Púùlù tí a dáàbò bò láìlo àyè disk, èyí sì jẹ́ àdéhùn tó dára. Kàn mọ ohun tí o ń fi pàṣípààrọ̀. Server kò lè gba owó rẹ tàbí ka iye owó tí a dáàbò bò, ṣùgbọ́n ó lè rí Àdírẹ́sì IP rẹ dáadáa àti ìgbà tí o bá ṣe Ìṣípò Owó. Darí ìsopọ̀ rẹ lórí Tor, yan olùṣiṣẹ́ rẹ pẹ̀lú ìmọ̀, tàbí ṣiṣẹ́ tìrẹ.

## Àwọn Ojú-ewé Tó Jọra

- [Ta Ni Ó Lè Rí Zcash Payment](/start-here/who-can-see-your-zcash-payment) — àwòye ìpele ìbẹ̀rẹ̀ lórí ìbéèrè kan náà.
- [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) — bí ìsopọ̀ àṣírí ti ZODL ṣe ń fi Àdírẹ́sì IP rẹ pamọ́ fún àwọn sẹ́fà rẹ̀, àti bí ó ṣe yàtọ̀ sí Tor.
- [Ohun Tí Olùwádìí Búlọ́ọ̀kù Lè Rí](/zcash-tech/what-a-block-explorer-can-see) — ohun tó hàn gbangba lórí on-chain, ní ìyàtọ̀ sí ohun tó hàn ní ojú sẹ́fà.
- [Zaino](/zcash-tech/zaino) — àwòrán ètò àti ipa tó gbòòrò ti atọ́ka Rust.
- [Zinder](/zcash-tech/zinder) — atọ́ka alpha ti Zcash Foundation, tó ń pèsè iṣẹ́ fún àwọn Àpò Owó Fẹ́ẹ̀rẹ́ nípasẹ̀ ohun èlò àbáwọlé tó bá lightwalletd mu.
- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) — olùfọwọ́sí tí sẹ́fà Àpò Owó Fẹ́ẹ̀rẹ́ ń kà láti ọ̀dọ̀ rẹ̀.
- [Zcash Mímú Àpò Owó Bá Ìṣípò](/zcash-tech/zcash-wallet-syncing) — bí Àpò Owó rẹ ṣe ń ṣiṣẹ́ lórí àwọn búlọ́ọ̀kù kéékèèké tí sẹ́fà ń ránṣẹ́.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — atọ́ka Rust tó ní iyára gíga tí nẹ́tíwọ́ọ̀kì fastz.cash ń lò.

**Ìgbà àtúnṣe tó kẹ́yìn:** Oṣù Kọkànlá 2026
