<a href="https://github.com/ZecHub/zechub/edit/main/site/Privacy_Tools/Nym_Zcash_Anonymity.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Nym Sirrin ɓoyewa na Mixnet ga Zcash

Zcash Rukunin ZEC masu kariya ta sirri (shielded pools) suna ɓoye adadin kuɗi, masu aikawa, da masu karɓa a kan blockchain. Ba sa ɓoye hanyar sadarwa tsakanin wallet da uwar garken wallet Mai sauki. Mixnet na Nym yana ƙara wannan kariyar da ba a samu ba a matakin sadarwa. Bisa sanarwar Nym, an riga an haɗa shi cikin wallet da ake amfani da su a aikace (Zingo, Zkool).

> **Madogara:** [Yadda Nym ke ƙara sirrin ɓoyewa ga wallet na Zcash](https://nym.com/blog/zcash-mixnet-anonymity) (Nym, 13 Oktoba 2026).

## Abin da ake karewa

Nym yana rarraba fakitin mu'amalar kudi (yawanci bayanan kashe kuɗi da proof na ZK masu girman 7–15 KB) zuwa fakitin Sphinx, sannan ya bi da su ta cikin mixnet. Wannan yana:

- Ɓoye adireshin IP na mai aikawa daga uwar garken wallet Mai sauki
- Haɗa zirga-zirgar bayanan da sauran zirga-zirgar Nym
- Samar da kusan bit 17 na rashin iya gano mai amfani a saitunan da aka saba amfani da su, tare da saitin rashin iya gano mai amfani da aka ambata wanda ya haura mutane 100,000

Biyan kuɗi da buƙatun farashi a Zingo v7 suna bin wannan hanya ta tsohuwa.

## Abin da ba a karewa

Daidaita chain, tambayoyin alamar hana sake kudi, debo mu'amalar kudi, da zirga-zirgar mempool a halin yanzu suna amfani da haɗin indexer na yau da kullum. Bayanan metadata na matakin na'ura ko manhaja waɗanda ke wajen fakitin da aka gauraya su ma ba sa cikin abin da Nym ke karewa.

Idan tsarin barazanar da kuke la'akari da shi yana buƙatar ɓoye zirga-zirgar daidaitawa, ku haɗa wallet mai native-mixnet da NymVPN na matakin tsarin. Ku duba [Nym VPN](/guides/nym-vpn).

## Wallet

| Wallet | Matsayi | Bayani |
| --- | --- | --- |
| Zingo v7 | Aiki, tsoho | `makers run-cli` yana haɗa `nym-proxy`. Zaman yana farawa ne ba tare da haɗi ba; `--online`, `--remember-online`, ko `--server` suna ba da izini. |
| Zkool | Aiki | Haɗin mixnet na asali. |
| Sauran | Ta hanyar NymVPN | Ku bi da wallet ta yanayin Mixnet na matakin tsarin. |

Ana samun cikakkun bayanan saitin hanyar matakin wallet a [Bi da Zirga-zirgar Wallet ta Zcash a kan Mixnet na Nym](/guides/nym-mixnet-wallet-setup).

## Matsalolin sauri

| Hanya | Jinkiri na kwatance | Haɗawa | Bayani |
| --- | --- | --- | --- |
| Cibiyar sadarwa ta fili (Clearnet) | 1× | Babu | Ma'aunin asali |
| Tor | ~3.7× | Babu (rafukan FIFO) | Har yanzu maharin duniya baki ɗaya na iya danganta zirga-zirgar |
| mixnet na Nym | ~12.5× (~3.4 s ga kowane watsawa) | Akwai | Shi ne mafi jinkiri, amma yana ba da kariya mafi ƙarfi |

Ƙara yawan masu amfani da Nym ke tarayya da su yana ƙara sirrin ɓoyewa yadda ya fi inganci fiye da ƙara wani jinkiri.

## Tsabtar matakin manhaja: nym-swizzle-zcash

Kariya a matakin sadarwa ba ta isa ba. Ko da an yi amfani da mixnet ko VPN cikakke, uwar garken wallet Mai sauki na iya danganta zama ta hanyar lura da tsarin amfani a matakin manhaja:

- Haɗa wuraren ci gaba: Abokan ciniki suna ci gaba da daidaitawa daga ainihin `previous end + 1`, don haka uwar garken na iya danganta zama ta amfani da tsayin tubalin bayanai kawai.
- Daidaitawa sannan aikawa: Wallet suna daidaita bayanai nan da nan kafin watsawa, lamarin da ke ba uwar garken damar danganta mu'amalar kudi da zaman daidaitawar da ya gabata.

[`nym-swizzle-zcash`](https://nym.com/docs/developers/swizzle/zcash) crate ɗin yana aiwatar da tsarin tsabtace amfani na musamman ga Zcash wanda ke magance waɗannan matsalolin biyu. Yana tattara ƙa'idojin gaba ɗaya na `nym-swizzle` cikin tsarin amfani da ya san chain don abokan ciniki masu sauƙi.

### Jeren daidaitawa mai zagaye

Ana faɗaɗa buƙatu zuwa grid ɗin da dukkan cibiyar sadarwa ke amfani da shi, mai rukunin da ya kai kwana ɗaya. Ana zagaye farkon zuwa ƙasa, ƙarshen kuma zuwa sama. Jeren suna da tsayayyen tsari, suna hawa, kuma ba sa cin karo da juna. Ana yin binciken reorg a cikin faɗaɗɗen jerin domin kada a bayyana ainihin wurin ci gaba. Rashin iya gano mai amfani yana samuwa ne ta hanyar karo (wallet da yawa suna fitar da iyakoki iri ɗaya), ba ta hanyar hayaniya ba.

### Watsawa mai zaman kanta

Ana jinkirta aikawar mu'amalar kudi bisa rarrabuwar exponential (matsakaicin tubalan 144 ≈ awa 3, iyakar tubalan 576 ≈ awa 12), bisa tsarin tsara turawa na ZIP 318. Jinkirin ya fi tsawon rayuwar tsarin da aka saba, don haka ana adana jadawalin. Ana gina mu'amalar kudi ne kawai a lokacin aikawa, bisa sabon tip. Ya kamata a yi amfani da sabobin daban don daidaitawa da watsawa.

Crate ɗin yana samar da ƙa'idojin `BlockSource` da `TxBroadcaster`, ana iya haɗa shi don `wasm32-unknown-unknown`, kuma ba shi da nasa tsarin sadarwa. Ku duba takardun [Nym](https://nym.com/docs/developers/swizzle/zcash) don cikakken API da misalai.

## Madogara

- [Yadda Nym ke ƙara sirrin ɓoyewa ga wallet na Zcash](https://nym.com/blog/zcash-mixnet-anonymity) — Nym, 13 Oktoba 2026
- [nym-swizzle-zcash: Tsarin Tsabtace Amfani don Abokan Ciniki Masu Sauƙi na Zcash](https://nym.com/docs/developers/swizzle/zcash) — Takardun Nym
- [Zingo + Nym](https://zingolabs.org/zingo/blog/zingo-nym/) — Zingo Labs
- [Bi da Zirga-zirgar Wallet ta Zcash a kan Mixnet na Nym](/guides/nym-mixnet-wallet-setup) — ZecHub
- [Nym VPN](/guides/nym-vpn) — ZecHub
