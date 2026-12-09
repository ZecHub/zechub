<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Nódù Kíkún (Full Nodes)

Nódù Kíkún kan ń pa ẹ̀dà pípé ti blockchain Zcash mọ́, ó sì ń ṣàyẹ̀wò gbogbo Búlọ́ọ̀kù tuntun àti Ìṣípò Owó (transaction) tuntun ní ìbámu pẹ̀lú àwọn òfin Ìfohùnṣọ̀kan (consensus). Ṣíṣiṣẹ́ ti tìrẹ túmọ̀ sí pé ìwọ fúnra rẹ ń ṣàrídájú chain dípò kí o gbẹ́kẹ̀ lé server ẹlòmíì.

## Ní ṣókí

<FaqGlance items='[{"label":"Zebra · A ṣe iṣeduro","text":"Zcash Foundation, tí a kọ ní Rust. Ìmúṣẹ olómìnira. Àpò Owó yàtọ̀ (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Àṣàyàn míì","text":"Valar Group pẹ̀lú Project Tachyon. Ẹ̀ka fork tó bá Ìfohùnṣọ̀kan mu ti Zebra, Àpò Owó sì yàtọ̀.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Ti dáwọ́ dúró","text":"Electric Coin Company. Ìmúṣẹ àtilẹ̀wá pẹ̀lú Àpò Owó tí a so mọ́ ọn. Ó dá iṣẹ́ dúró ní 18 July 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Èwo ni kí o lò:** fi Zebra (`zebrad`) sori ẹrọ lónìí. zcashd ti lọ: ààlà ìdádúró Iparí Àtìlẹ́yìn dé ní 18 July 2026 ní gíga Búlọ́ọ̀kù 3417100, àwọn nódù wọ̀nyí kò sì tún bẹ̀rẹ̀ mọ́. Nódù àti Àpò Owó ti di àwọn ètò ọ̀tọ̀ọ̀tọ̀ báyìí, Zallet sì ń ṣiṣẹ́ lòdì sí nódù kan, ó sì ń tọ́jú àwọn kọ́kọ́rọ́.

## Ìmúṣiṣẹ́pọ̀ àti àwọn ohun tí a nílò

| | Zebra | Zakura |
|---|---|---|
| **Ìtújáde tuntun jù lọ** | 7.0.0 (30 Oct 2026) | 1.8.3 (5 Nov 2026) |
| **Ìmúṣiṣẹ́pọ̀ àkọ́kọ́** | Láti genesis, ó fẹ́rẹ̀ẹ́ gba wákàtí 20 gẹ́gẹ́ bí ìfiwéra ti ara ẹni ti Zakura | Ó fẹ́rẹ̀ẹ́ yára sí i ní ìlọ́po 5, gẹ́gẹ́ bí Zakura |
| **Ìbẹ̀rẹ̀ kíákíá** | Kò sí | Àwòrán àkójọpọ̀ chain: àkọsílẹ̀ archive gba nǹkan bí ìṣẹ́jú 37, èyí tí a ti gé kù sì gba kò tó ìṣẹ́jú 2 |
| **Disk (mainnet)** | Nǹkan bí 300 GB, ó sì ń pọ̀ sí i | Nǹkan bí 11 GB pẹ̀lú àwòrán àkójọpọ̀ tí a ti gé kù |
| **Ohun èlò** | A ṣe iṣeduro core 4 àti 16 GB RAM (ó kéré tán core 2 àti 4 GB) | Wo [ìtọ́sọ́nà gbígbàlẹ̀](https://zakura.com/download/) |
| **Àwọn Port** | 8233 mainnet, 18233 testnet | Àwọn port ìlànà kan náà |
| **Sí i** | [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) | [Zakura Nódù](/zcash-tech/zakura-node) |

Àwọn iyára ìmúṣiṣẹ́pọ̀ àti àkókò àwòrán àkójọpọ̀ fún Zakura jẹ́ nọ́mbà tí iṣẹ́ náà fúnra rẹ pèsè, kì í ṣe àbájáde ìdánwò òmìnira.

> **Ìmúdójúìwọ̀n NU7:** NU7 bẹ̀rẹ̀ iṣẹ́ lórí mainnet ní November 6, 2026 ní gíga Búlọ́ọ̀kù 3,543,405, Zebra 7.0.0 sì ṣe àtìlẹ́yìn fún un. Àwọn nódù mainnet gbọ́dọ̀ ṣiṣẹ́ lórí ẹ̀yà kan tó ṣe àtìlẹ́yìn fún NU7 kí wọ́n lè tẹ̀lé chain Ìfohùnṣọ̀kan. Zebra 7 tún ń yí ìpamọ́ dátà rẹ̀ padà láti ìṣètò v28 sí v29 ní ìgbà àkọ́kọ́ tí a bá bẹ̀rẹ̀ rẹ̀, láì tún ṣe ìmúṣiṣẹ́pọ̀; ṣùgbọ́n Zebra 6.x kò lè ka v29, nítorí náà yíyí padà sí ẹ̀yà àtijọ́ túmọ̀ sí ṣíṣe ìmúṣiṣẹ́pọ̀ pípé. Ṣe àtìlẹ́yìn fún àkójọ `state/v28` kí o tó ṣe ìmúdójúìwọ̀n. Ṣàyẹ̀wò àwọn [Zebra ìtújáde](https://github.com/ZcashFoundation/zebra/releases) fún ẹ̀yà tó wà lọ́wọ́lọ́wọ́.

## Ohun tí Nódù Kíkún ń ṣe

Nódù Kíkún kan ń ṣiṣẹ́ pẹ̀lú ẹ̀dà pípé ti blockchain kan, ó sì fún ọ ní ààyè sí àwọn ẹ̀yà ìlànà náà. Ó ní àkọsílẹ̀ pípé ti gbogbo Ìṣípò Owó láti genesis, nítorí náà ó lè ṣàrídájú pé àwọn Ìṣípò Owó àti àwọn Búlọ́ọ̀kù tuntun bófin mu bí a ṣe ń fi wọ́n kún un.

## Àwọn ìmúṣẹ

### Zebra

Zebra jẹ́ Nódù Kíkún olómìnira tí ó ti ṣetán fún lílò ní iṣẹ́ gidi, tí Zcash Foundation dá sílẹ̀, tí a sì kọ ní Rust. Ó ń fìdí àwọn Búlọ́ọ̀kù àti Ìṣípò Owó múlẹ̀, ó ń kópa nínú Nẹ́tíwọ́ọ̀kì ẹlẹgbẹ́-sí-ẹlẹgbẹ́, ó sì ń pèsè ojú-ọ̀nà RPC fún àwọn ohun èlò.

Àpò Owó jẹ́ èròjà ọ̀tọ̀: [Zallet](https://github.com/zcash/zallet) ń ṣiṣẹ́ lòdì sí nódù Zebra, ó sì ń bójú tó àwọn kọ́kọ́rọ́ àti ìwọ̀ntúnwọ̀nsì. Èyí rọ́pò zcashd, èyí tí ó so nódù àti Àpò Owó pọ̀ sínú ìlànà kan.

Láti pèsè iṣẹ́ fún Àpò Owó aláfẹ́fẹ́ tí a dáàbò bò, nódù náà ń ṣiṣẹ́ lẹ́gbẹ̀ẹ́ atọ́ka kan: [lightwalletd](https://github.com/zcash/lightwalletd) tí a ti mọ̀ dáadáa tàbí tuntun [Zaino](/zcash-tech/zaino).

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [Ìwé Zebra](https://zebra.zfnd.org), fún ìtọ́ni ìṣètò
- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node): àwọn ìgbésẹ̀ fífi sori ẹrọ, ìṣètò àti ohun èlò tí a nílò

### Zakura

Zakura jẹ́ Nódù Kíkún kejì tó bá Ìfohùnṣọ̀kan mu, tí a ṣẹ̀dá láti inú Zebra, tí Valar Group sì ń ṣe àgbékalẹ̀ rẹ̀ papọ̀ mọ́ Project Tachyon. Ó ń tẹ̀lé àwọn òfin ìlànà kan náà, ó sì ń fi ìmúṣiṣẹ́pọ̀ yára sí i, gé àwọn Búlọ́ọ̀kù kù, ó sì ní ìpele ìbámu RPC ti zcashd. Wo [Zakura Nódù](/zcash-tech/zakura-node).

### zcashd (ti dáwọ́ dúró)

> **A ti dá zcashd dúró.** Electric Coin Company [kéde pé a ó fòpin sí i](https://z.cash/support/zcashd-deprecation/). Ààlà ìdádúró Iparí Àtìlẹ́yìn aládàáṣe dé ní 18 July 2026 ní gíga Búlọ́ọ̀kù 3417100: gbogbo nódù zcashd 6.20.0 tí a kò ṣe àtúnṣe sí ti pa ara wọn dé ní gíga yẹn, wọn kò sì tún bẹ̀rẹ̀, sọ́fítíwè náà kò sì ṣe àtìlẹ́yìn fún NU6.3. Lo Zebra. Bí o bá ní zcashd `wallet.dat`, tẹ̀lé [Ìtọ́sọ́nà Ìṣípadà: zcashd sí zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd ni Nódù Kíkún àtilẹ̀wá fún Zcash, tí Electric Coin Company ṣe àgbékalẹ̀ rẹ̀, tí ó sì ń tọ́jú rẹ̀, ó sì ń fi ojú-ọ̀nà RPC fún àwọn ohun èlò láti lo àwọn iṣẹ́ rẹ̀. [lightwalletd](https://github.com/zcash/lightwalletd) jẹ́ àpẹẹrẹ ohun èlò tí a kọ́ sórí Nódù Kíkún kí àwọn Olùdàgbàsókè Sọ́fítíwè lè pèsè Àpò Owó aláfẹ́fẹ́ tí a dáàbò bò, tí ó rọrùn fún fóònù alágbèéká, láì bá nódù sọ̀rọ̀ tààrà. Ìtọ́kasí: [Ìwé zcashd](https://zcash.github.io/zcash/).

## Ìdí tí o fi yẹ kí o ṣiṣẹ́ nódù tìrẹ

- **Ìlera Nẹ́tíwọ́ọ̀kì.** Gbogbo nódù ń ṣe àtìlẹ́yìn fún Aláìní Olùṣàkóso Àárín, ó ń ṣèrànwọ́ láti dènà ìṣàkóso ọ̀tá, ó sì ń jẹ́ kí Nẹ́tíwọ́ọ̀kì fara da àwọn ìrúkèrúdò kan. Àwọn olùpèsè DNS seed ń fi àkójọ àwọn nódù tó ṣeé gbẹ́kẹ̀ lé hàn kí àwọn Ìṣípò Owó lè tàn ká.
- **Ìṣàrídájú òmìnira.** O ń ṣàyẹ̀wò gbogbo Ìṣípò Owó àti Búlọ́ọ̀kù fúnra rẹ, èyí sì ń yẹra fún àwọn ewu kan sí Àṣírí tí lílo iṣẹ́ ẹlòmíì láti ṣe ìṣàrídájú fún ọ lè fà.
- **Àwọn ìsopọ̀ aládàáni.** Nódù tìrẹ lè so mọ́ Nẹ́tíwọ́ọ̀kì lórí [Tor](https://zcash.github.io/zcash/user/tor.html), àwọn aṣàmúlò míì sì lè dé ọ̀dọ̀ nódù rẹ ní ìkọ̀kọ̀ nípasẹ̀ Àdírẹ́sì Kírípítò .onion rẹ.
- **Mining.** Àwọn miner nílò Nódù Kíkún fún àwọn RPC mining bíi `getblocktemplate` àti `getmininginfo`. Wo [Ìtọ́sọ́nà Mining](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) tàbí ojú-ewé Community Forum fún [Zcash Àwọn Miner](https://forum.zcashcommunity.com/c/mining/13).
- **Dátà Nẹ́tíwọ́ọ̀kì.** Àwọn àpẹẹrẹ pèpéle: [Zcash Olùṣàwárí Búlọ́ọ̀kù](https://mainnet.zcashexplorer.app) àti [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). O tún lè ṣèrànwọ́ nípa ṣíṣiṣẹ́ àwọn ìdánwò, dídábàá àwọn ìmúdára àti pípèsè àwọn ìwọ̀n iṣẹ́.

## Àwọn àṣìṣe tó wọ́pọ̀

- Kíkó zcashd jọ tàbí fífi sori ẹrọ, kí o sì retí pé nódù yóò ṣiṣẹ́. zcashd dá iṣẹ́ dúró ní gíga ìfòpin sí i, kò sì ní tún bẹ̀rẹ̀.
- Ṣíṣiṣẹ́ nódù, kí o sì rò pé Àpò Owó fóònù alágbèéká rẹ ń lò ó báyìí. Àpò Owó aláfẹ́fẹ́ ń bá server èyíkéyìí tí a ṣètò fún un sọ̀rọ̀ títí tí o fi tọ́ka sí ti tìrẹ. Wo [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes).
- Ṣíṣiṣẹ́ `zebrad` nìkan, kí o sì retí pé àwọn Àpò Owó aláfẹ́fẹ́ yóò lè so mọ́ ọn. Nódù náà nílò atọ́ka kan lẹ́gbẹ̀ẹ́ rẹ̀, yálà lightwalletd tàbí [Zaino](/zcash-tech/zaino).
- Wíwá àwọn RPC Àpò Owó lórí nódù. Àwọn kọ́kọ́rọ́ àti ìwọ̀ntúnwọ̀nsì ti kó lọ sí Zallet.

## Àwọn ojú-ewé tó jọmọ́

- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) - fífi nódù tí a ṣe iṣeduro sori ẹrọ, ṣíṣètò rẹ̀ àti ṣíṣiṣẹ́ rẹ̀
- [Zakura Nódù](/zcash-tech/zakura-node) - ìmúṣẹ nódù kejì, tí a ṣẹ̀dá láti inú Zebra
- [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes) - àwọn server tí Àpò Owó aláfẹ́fẹ́ ń béèrè lọ́wọ́ wọn
- [Zaino](/zcash-tech/zaino) - atọ́ka Rust tó ń pèsè iṣẹ́ fún Àpò Owó aláfẹ́fẹ́
- [Zinder](/zcash-tech/zinder) - atọ́ka alpha ti Zcash Foundation fún Zebra àti Zakura
- [Ṣíṣiṣẹ́ Àwọn Iṣẹ́ Zcash lórí NixOS](/guides/zcash-nixos) - Zebra, Zakura àti àwọn atọ́ka gẹ́gẹ́ bí iṣẹ́ NixOS tí a fi ààbò sílẹ̀ pẹ̀lú zcash.nix
- [Zcash Ìmúṣiṣẹ́pọ̀ Àpò Owó](/zcash-tech/zcash-wallet-syncing) - ìdí tí ìmúṣiṣẹ́pọ̀ fi ń ṣiṣẹ́ báyìí

## Kíkẹ́kọ̀ọ́ sí i

- [Àkọsílẹ̀ ìrànlọ́wọ́](https://zcash.readthedocs.io/en/latest/)
- [Discord server](https://discord.gg/zcash), tàbí kàn sí wa lórí [X](https://X.com/ZecHub)
