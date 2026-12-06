<a href="https://github.com/ZecHub/zechub/edit/main/site/Privacy_Tools/Nym_Zcash_Anonymity.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Nym Sirrin da Mixnet ke Bayarwa ga Zcash

> An tabbatar da shi na ƙarshe: 18 ga Oktoba, 2026

Zcash Rukunin ZEC masu kariya ta sirri suna ɓoye adadin kuɗi, masu aikawa, da masu karɓa a kan blockchain. Ba sa ɓoye hanyar sadarwar da ke tsakanin wallet da uwar garken lightwallet. Mixnet na Nym yana ƙara wannan kariyar matakin hanyar sadarwa da ta ɓace. Tun daga Oktoba 2026, an riga an fara amfani da haɗin gwiwar a cikin wallet ɗin da ake amfani da su a aikace (Zingo, Zkool).

Tushen bayani: [Yadda Nym ke ƙara sirri ga wallet ɗin Zcash](https://nym.com/blog/zcash-mixnet-anonymity) (Nym, 13 ga Oktoba, 2026).

## Abin da ake karewa

Nym Yana rarraba fakitin mu'amalar kudi (galibi bayanan kashe kuɗi da proof na ZK masu girman 7–15 KB) zuwa fakitin Sphinx, sannan ya bi da su ta mixnet. Wannan yana:

- Ɓoye adireshin IP na mai aikawa daga uwar garken lightwallet.
- Haɗa zirga-zirgar bayanai da ta sauran zirga-zirgar Nym.
- Samar da kusan bits 17 na rashin tabbas a saitunan tsoho, tare da adadin masu amfani da za a iya ɓoyewa da ya zarce 100,000 bisa ga bayanin da aka ambata.

Biyan kuɗi da buƙatun farashi a cikin Zingo v7 suna bin wannan hanya ta tsohuwa.

## Abin da ba a karewa

A halin yanzu, daidaita bayanan chain, tambayoyin alamar hana sake kudi, ɗauko mu'amalar kudi, da zirga-zirgar mempool suna amfani da haɗin uwar garken mai fihirisa na yau da kullum. Bayanai game da na'ura ko manhaja da ke wajen fakitin da aka gauraya ma ba sa cikin iyakar aikin Nym.

Idan tsarin barazanar ku ya buƙaci a ɓoye zirga-zirgar daidaitawa, ku haɗa wallet mai amfani da mixnet na asali da NymVPN na matakin tsarin. Duba [Nym VPN](/guides/nym-vpn).

## Wallet

| Wallet | Matsayi | Bayani |
| --- | --- | --- |
| Zingo v7 | Yana aiki, tsoho | `makers run-cli` ya haɗa da `nym-proxy`. Zaman amfani yana farawa ba tare da haɗin yanar gizo ba; `--online`, `--remember-online`, ko `--server` yana ba da izini. |
| Zkool | Yana aiki | Haɗin mixnet na asali. |
| Sauran | Ta hanyar NymVPN | Ku bi da wallet ta yanayin Mixnet na matakin tsarin. |

Ana samun cikakkun bayanan saitin hanyar matakin wallet a [Bi da Zirga-zirgar Wallet na Zcash Ta Hanyar Mixnet na Nym](/guides/nym-mixnet-wallet-setup).

## Abubuwan da za a yi la’akari da su

Watsa bayanai ta hanyar Nym yana ɗaukar kusan sau 12.5 fiye da clearnet (~3.4 s). Tor ya fi sauri (~3.7×), amma yana amfani da rafukan FIFO ba tare da gaurayawa ba, don haka maƙiyi mai iko a duniya baki ɗaya zai iya danganta zirga-zirgar. Ƙara yawan masu amfani da Nym ya fi ƙara jinkiri wajen inganta ɓoyewa.

## Kyawawan halayen matakin manhaja: nym-swizzle-zcash

Kariyar matakin hanyar sadarwa ba ta isa ba. Ko da an yi amfani da cikakken mixnet ko VPN, uwar garken lightwallet na iya danganta zaman amfani ta lura da tsarin matakin manhaja:

- Jere zaman aiki daga wurin ci gaba: abokan ciniki suna ci gaba da daidaitawa daga ainihin `previous end + 1`, don haka uwar garken na iya danganta zaman amfani ta amfani da tsayin tubalin bayanai kawai.
- Daidaitawa sannan aikawa: wallet suna daidaita bayanai nan da nan kafin watsa mu'amalar kudi, wanda ke ba uwar garken damar danganta mu'amalar kudi da zaman daidaitawar da ya gabata.

Kunshin [`nym-swizzle-zcash`](https://nym.com/docs/developers/swizzle/zcash) yana aiwatar da ƙa'idar kyawawan halaye ta musamman ga Zcash wadda ke magance waɗannan matsalolin biyu. Yana haɗa ginshiƙan `nym-swizzle` na gama gari zuwa ƙa'idar da ta san chain don wallet masu sauƙi.

**Tazarar daidaitawa da aka daidaita.** Ana faɗaɗa buƙatu zuwa tsarin raba bayanai na duk hanyar sadarwar, mai rabe-raben yini. Ana zagaye wurin farawa zuwa ƙasa, na ƙarshe kuma zuwa sama. Tazarorin suna da tabbataccen tsari, suna hawa, kuma ba sa haɗuwa. Ana yin binciken reorg a cikin faɗaɗɗen tazara don kada a bayyana ainihin wurin ci gaba. Ana samun ɓoyewa ta hanyar haɗuwa (wallet da yawa suna fitar da iyakoki iri ɗaya), ba ta hanyar hayaniya ba.

**Watsa bayanai da aka ware.** Ana jinkirta aikawar mu'amalar kudi bisa rarrabawar exponential (matsakaicin tubalin bayanai 144 ≈ awa 3, iyaka tubalin bayanai 576 ≈ awa 12), daidai da tsara lokacin turawa na ZIP 318. Jinkirin ya fi tsawon rayuwar tsarin aiki da aka saba, don haka ana adana jadawalin. Ana gina mu'amalar kudi ne kawai a lokacin aikawa, bisa sabon tip. Ya kamata a yi amfani da sabarori daban-daban wajen daidaitawa da watsawa.

Kunshin yana samar da traits na `BlockSource` da `TxBroadcaster`, ana iya haɗa shi don `wasm32-unknown-unknown`, kuma ba shi da nasa tsarin sadarwa. Duba takardun [Nym](https://nym.com/docs/developers/swizzle/zcash) don cikakken API da misalai.

## Tushe

- [Yadda Nym ke ƙara sirri ga wallet ɗin Zcash](https://nym.com/blog/zcash-mixnet-anonymity) — Nym, 13 ga Oktoba, 2026
- [nym-swizzle-zcash: Ƙa'idar Kyawawan Halaye don Wallet Masu Sauƙi na Zcash](https://nym.com/docs/developers/swizzle/zcash) — Takardun Nym
- [Zingo + Nym](https://zingolabs.org/zingo/blog/zingo-nym/) — Zingo Labs
- [Bi da Zirga-zirgar Wallet na Zcash Ta Hanyar Mixnet na Nym](/guides/nym-mixnet-wallet-setup) — ZecHub
- [Nym VPN](/guides/nym-vpn) — ZecHub
