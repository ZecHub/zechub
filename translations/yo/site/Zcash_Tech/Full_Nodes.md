<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Nódù Kíkún

Nódù Kíkún kan máa ń pa ẹ̀dà pípé ti blockchain Zcash mọ́, ó sì máa ń ṣàyẹ̀wò gbogbo Búlọ́ọ̀kù àti Ìṣípò Owó tuntun lòdì sí àwọn òfin Ìfohùnṣọ̀kan. Bí o bá ń ṣiṣẹ́ tiẹ, ìwọ fúnra rẹ ni yóò máa jẹ́rìí sí chain dípò kí o gbẹ́kẹ̀ lé server ẹlòmíràn.

## Ní ṣókí

<FaqGlance items='[{"label":"Zebra · A ṣeduro rẹ","text":"Zcash Foundation, tí a kọ ní Rust. Ìmúṣẹ olómìnira. Àpò Owó yàtọ̀ (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Àṣàyàn míì","text":"Valar Group pẹ̀lú Project Tachyon. Ẹ̀ka fork tó bá Ìfohùnṣọ̀kan mu ti Zebra, Àpò Owó yàtọ̀.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · A ti fòpin sí i","text":"Electric Coin Company. Ìmúṣẹ àtilẹ̀wá tí Àpò Owó wà nínú rẹ̀. Ó dá iṣẹ́ dúró ní 18 July 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Èwo ni kí o lò:** Fi Zebra (`zebrad`) sí ẹ̀rọ rẹ lónìí. zcashd ti lọ: ìdádúró End-of-Support rẹ dé ní 18 July 2026 ní gíga Búlọ́ọ̀kù 3417100, àwọn nódù náà kò sì tún bẹ̀rẹ̀ mọ́. Nódù àti Àpò Owó ti di àwọn ètò ọ̀tọ̀ọ̀tọ̀, Zallet sì ń ṣiṣẹ́ lórí nódù kan, ó sì ń tọ́jú àwọn kọ́kọ́rọ́ náà.

## Ìmúṣiṣẹpọ̀ àti àwọn ohun tí a nílò

| | Zebra | Zakura |
|---|---|---|
| **Ìtújáde tuntun jù lọ** | 7.0.0 (30 Oct 2026) | 1.8.3 (5 Nov 2026) |
| **Ìmúṣiṣẹpọ̀ àkọ́kọ́** | Láti ìpilẹ̀ṣẹ̀, ó fẹ́rẹ̀ẹ́ tó wákàtí 20 gẹ́gẹ́ bí ìfiwéra ti ara Zakura | Ó fẹ́rẹ̀ẹ́ yára sí i ní ìlọ́po 5, gẹ́gẹ́ bí Zakura |
| **Ìbẹ̀rẹ̀ kíákíá** | Kò sí | Àwòrán àkójọpọ̀ chain: archive gba nǹkan bí ìṣẹ́jú 37, pruned gba kò tó ìṣẹ́jú 2 |
| **Àyè disk (mainnet)** | Ó fẹ́rẹ̀ẹ́ tó 300 GB, ó sì ń pọ̀ sí i | Ó fẹ́rẹ̀ẹ́ tó 11 GB pẹ̀lú àwòrán pruned |
| **Ohun èlò ẹ̀rọ** | A dábàá core 4, RAM 16 GB (ó kéré jù core 2, 4 GB) | Wo [ìtọ́sọ́nà ìgbàsílẹ̀](https://zakura.com/download/) |
| **Àwọn port** | 8233 mainnet, 18233 testnet | Àwọn port protocol kan náà |
| **Sí i** | [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) | [Zakura Nódù](/zcash-tech/zakura-node) |

Àwọn ìṣirò iyára ìmúṣiṣẹpọ̀ àti àkókò àwòrán fún Zakura jẹ́ ti iṣẹ́ náà fúnra rẹ̀, kì í ṣe àbájáde ìdánwò olómìnira.

> **Ìgbéga NU7:** NU7 bẹ̀rẹ̀ iṣẹ́ lórí mainnet ní November 6, 2026 ní gíga Búlọ́ọ̀kù 3,543,405, Zebra 7.0.0 sì ń ṣe àtìlẹ́yìn fún un. Àwọn nódù mainnet gbọ́dọ̀ ṣiṣẹ́ lórí ẹ̀dà tó ń ṣe àtìlẹ́yìn fún NU7 kí wọ́n lè tẹ̀lé chain Ìfohùnṣọ̀kan. Zebra 7 tún ń yí ibi ìpamọ́ dátà rẹ̀ padà láti fọ́ọ̀mátì v28 sí v29 ní ìgbà àkọ́kọ́ tí a bá bẹ̀rẹ̀ rẹ̀, láì tún ṣe ìmúṣiṣẹpọ̀; ṣùgbọ́n Zebra 6.x kò lè ka v29, nítorí náà bí o bá dín ẹ̀dà kù, o ní láti tún ṣe ìmúṣiṣẹpọ̀ pípé. Ṣe àfọ̀sí ẹ̀dà ààbò ti àkójọpọ̀ `state/v28` kí o tó gbé ẹ̀dà ga. Ṣàyẹ̀wò [Zebra àwọn ìtújáde](https://github.com/ZcashFoundation/zebra/releases) fún ẹ̀dà tó wà lọ́wọ́lọ́wọ́.

## Ohun tí Nódù Kíkún ń ṣe

Nódù Kíkún máa ń ṣiṣẹ́ ẹ̀dà pípé ti blockchain, ó sì ń fún ọ ní ààyè sí àwọn ẹ̀yà protocol. Ó ní àkọsílẹ̀ pípé ti gbogbo Ìṣípò Owó láti ìpilẹ̀ṣẹ̀, nítorí náà ó lè ṣàyẹ̀wò bóyá àwọn Ìṣípò Owó àti Búlọ́ọ̀kù tuntun bófin mu bí a ṣe ń fi wọ́n kún un.

## Àwọn ìmúṣẹ

### Zebra

Zebra jẹ́ Nódù Kíkún olómìnira, tó ti ṣetán fún lílò ní iṣẹ́ gidi, tí Zcash Foundation ṣẹ̀dá, tí a sì kọ ní Rust. Ó ń fọwọ́sí àwọn Búlọ́ọ̀kù àti Ìṣípò Owó, ó ń kópa nínú nẹ́tíwọ́ọ̀kì ẹlẹgbẹ́ sí ẹlẹgbẹ́, ó sì ń pèsè ojú-ọ̀nà RPC fún àwọn ohun èlò.

Àpò Owó jẹ́ apá ọ̀tọ̀: [Zallet](https://github.com/zcash/zallet) ń ṣiṣẹ́ lórí nódù Zebra, ó sì ń bójú tó àwọn kọ́kọ́rọ́ àti ìwọ̀ntúnwọ̀nsì owó. Èyí rọ́pò zcashd, èyí tó so nódù àti Àpò Owó pọ̀ mọ́ra nínú ìlànà kan.

Láti pèsè iṣẹ́ fún àwọn Àpò Owó ìmọ́lẹ̀ tí a dáàbò bò, nódù náà ń ṣiṣẹ́ lẹ́gbẹ̀ẹ́ atọ́ka kan: [lightwalletd](https://github.com/zcash/lightwalletd) tí a ti ń lò tipẹ́, tàbí èyí tuntun [Zaino](/zcash-tech/zaino).

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [ÌwéZebra, fún àwọn ìtọ́ni ìṣètò](https://zebra.zfnd.org)
- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node): àwọn ìgbésẹ̀ fífi sí ẹ̀rọ, ìṣètò àti ohun èlò ẹ̀rọ tí a nílò

### Zakura

Zakura jẹ́ Nódù Kíkún kejì tó bá Ìfohùnṣọ̀kan mu, tí a fork láti inú Zebra, tí Valar Group àti Project Tachyon sì ń ṣe àgbékalẹ̀ rẹ̀ papọ̀. Ó ń tẹ̀lé àwọn òfin protocol kan náà, ó sì ń mú ìmúṣiṣẹpọ̀ yára sí i, ó ń gé àwọn Búlọ́ọ̀kù tí kò pọndandan kúrò, ó sì ní fẹ́lẹ́fẹ́lẹ̀ ìbámu RPC zcashd. Wo [Zakura Nódù](/zcash-tech/zakura-node).

### zcashd (a ti fòpin sí i)

> **A ti fòpin sí zcashd.** Electric Coin Company [kéde ìparẹ́ lílò rẹ̀](https://z.cash/support/zcashd-deprecation/). Ìdádúró End-of-Support aládàáṣiṣẹ́ dé ní 18 July 2026 ní gíga Búlọ́ọ̀kù 3417100: gbogbo nódù zcashd 6.20.0 tí a kò ṣàtúnṣe ti ti ara wọn ní gíga yẹn, wọn kò sì lè tún bẹ̀rẹ̀; sọ́fítíwè náà kò sì ṣe àtìlẹ́yìn fún NU6.3. Lo Zebra. Bí o bá ní zcashd `wallet.dat`, tẹ̀lé [Ìtọ́sọ́nà Ìṣípadà: zcashd sí zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd ni Nódù Kíkún àtilẹ̀wá fún Zcash, èyí tí Electric Coin Company ṣe àgbékalẹ̀ tí ó sì tọ́jú, ó sì ń fi ojú-ọ̀nà RPC fún àwọn ohun èlò láti lo àwọn iṣẹ́ rẹ̀. [lightwalletd](https://github.com/zcash/lightwalletd) jẹ́ àpẹẹrẹ ohun èlò tí a kọ́ lórí Nódù Kíkún, kí àwọn Olùdàgbàsókè Sọ́fítíwè lè pèsè Àpò Owó ìmọ́lẹ̀ alágbèéká tí a dáàbò bò láì bá nódù sọ̀rọ̀ tààrà. Ìtọ́kasí: [Ìwé zcashd](https://zcash.github.io/zcash/).

## Ìdí tí o fi yẹ kí o ṣiṣẹ́ nódù tìrẹ

- **Ìlera nẹ́tíwọ́ọ̀kì.** Gbogbo nódù ń ṣe àtìlẹ́yìn fún àìní olùṣàkóso àárín, ó ń ṣèrànwọ́ láti dènà ìṣàkóso ọ̀tá, ó sì ń jẹ́ kí nẹ́tíwọ́ọ̀kì fara da àwọn ìdàrúdàpọ̀ kan. Àwọn olùpèsè DNS seed máa ń ṣàfihàn àkójọ àwọn nódù tó ṣeé gbẹ́kẹ̀ lé kí àwọn Ìṣípò Owó lè tàn ká.
- **Ìjẹ́rìí olómìnira.** Ìwọ fúnra rẹ máa ń ṣàyẹ̀wò gbogbo Ìṣípò Owó àti Búlọ́ọ̀kù, èyí sì ń yẹra fún àwọn ewu Àṣírí kan tó lè wá láti lílo iṣẹ́ ẹlòmíràn láti ṣe ìjẹ́rìí fún ọ.
- **Àwọn ìsopọ̀ aládàáni.** Nódù tìrẹ lè sopọ̀ mọ́ nẹ́tíwọ́ọ̀kì lórí [Tor](https://zcash.github.io/zcash/user/tor.html), àwọn olùlò mìíràn sì lè dé ọ̀dọ̀ nódù rẹ ní àṣírí nípasẹ̀ àdírẹ́sì .onion rẹ̀.
- **Mining.** Àwọn miner nílò Nódù Kíkún fún àwọn RPC mining bíi `getblocktemplate` àti `getmininginfo`. Wo [Ìtọ́sọ́nà Mining](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) tàbí ojúewé Community Forum fún [Zcash Àwọn Miner](https://forum.zcashcommunity.com/c/mining/13).
- **Dátà nẹ́tíwọ́ọ̀kì.** Àpẹẹrẹ àwọn ìkànnì: [Zcash Olùwádìí Blockchain](https://mainnet.zcashexplorer.app) àti [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). O tún lè ṣèrànwọ́ nípa ṣíṣe àwọn ìdánwò, dídábàá àtúnṣe àti pípèsè àwọn ìwọ̀n.

## Àwọn àṣìṣe tó wọ́pọ̀

- Ṣíṣe zcashd tàbí fífi sí ẹ̀rọ, kí o sì retí nódù tó ń ṣiṣẹ́. zcashd dá iṣẹ́ dúró ní gíga ìparẹ́ lílò rẹ̀, kò sì ní tún bẹ̀rẹ̀.
- Ṣíṣiṣẹ́ nódù, kí o sì rò pé Àpò Owó alágbèéká rẹ ń lò ó báyìí. Àpò Owó ìmọ́lẹ̀ máa ń bá server èyíkéyìí tí a ṣètò rẹ̀ sí sọ̀rọ̀ títí o fi darí rẹ̀ sí tìrẹ. Wo [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes).
- Ṣíṣiṣẹ́ `zebrad` nìkan, kí o sì retí pé Àpò Owó ìmọ́lẹ̀ yóò lè sopọ̀. Nódù náà nílò atọ́ka lẹ́gbẹ̀ẹ́ rẹ̀, yálà lightwalletd tàbí [Zaino](/zcash-tech/zaino).
- Wíwá RPC Àpò Owó lórí nódù náà. Àwọn kọ́kọ́rọ́ àti ìwọ̀ntúnwọ̀nsì owó ti kó lọ sí Zallet.

## Àwọn ojúewé tó jọ mọ́ ọn

- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) - fífi nódù tí a dábàá sí ẹ̀rọ, ṣíṣètò àti ṣíṣiṣẹ́ rẹ̀
- [Zakura Nódù](/zcash-tech/zakura-node) - ìmúṣẹ nódù kejì, tí a fork láti inú Zebra
- [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes) - àwọn server tí Àpò Owó ìmọ́lẹ̀ ń béèrè lọ́wọ́
- [Zaino](/zcash-tech/zaino) - atọ́ka Rust tó ń pèsè iṣẹ́ fún Àpò Owó ìmọ́lẹ̀
- [Zinder](/zcash-tech/zinder) - atọ́ka alpha ti Zcash Foundation fún Zebra àti Zakura
- [Ṣíṣiṣẹ́ Àwọn Iṣẹ́ Zcash lórí NixOS](/guides/zcash-nixos) - Zebra, Zakura àti àwọn atọ́ka gẹ́gẹ́ bí àwọn iṣẹ́ NixOS tó wà ní àyíká ìdáàbòbò pẹ̀lú zcash.nix
- [Zcash Ìmúṣiṣẹpọ̀ Àpò Owó](/zcash-tech/zcash-wallet-syncing) - ìdí tí ìmúṣiṣẹpọ̀ fi ń ṣiṣẹ́ báyìí

## Ẹ̀kọ́ síwájú sí i

- [Ìwé àtìlẹ́yìn](https://zcash.readthedocs.io/en/latest/)
- [Discord server](https://discord.gg/zcash), tàbí kàn sí wa lórí [X](https://X.com/ZecHub)
