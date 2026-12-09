<a href="https://github.com/ZecHub/zechub/edit/main/site/Privacy_Tools/Nym_Zcash_Anonymity.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Nym Ŋkɔɖeɖe le Mixnet me na Zcash

Zcash ɣaɣla gaƒuƒoƒowo [shielded pools] ɣla ga siwo, amesiwo dɔa ga, kple amesiwo xɔa ga la ɖoɖonu dzi. Gakotoku [wallet] kple lightwallet server dome la, womelɛ network ƒe mɔ si wozɔna la ɣla o. Nym ƒe mixnet kpe ɖe eŋu be woaɖo network ƒe ɣaɣla si mesu o la. Le Nym ƒe nyagblɔɖi nu, integration la le dɔ wɔm le production gakotokuwo me (Zingo, Zkool).

> **Source:** [Aleke Nym tsɔa ŋkɔɖeɖe kpe ɖe Zcash gakotokuwo ŋu](https://nym.com/blog/zcash-mixnet-anonymity) (Nym, 13 October 2026).

## Nu ka wɔa ɣaɣla

Nym Tua gaɖoɖo [transaction] ƒe packetwo (dɔwɔwɔ ƒe nyatakaka kple ZK ɖaseɖigbalɛwo [proofs] ƒe 7–15 KB si wozɔna le esi) me ɖe Sphinx packetwo me, eye wozɔna wo to mixnet la me. Esia:

- Ɣla amesi dɔa ga la ƒe IP address na lightwallet server
- Ɖo traffic la ɖe Nym ƒe traffic bubuwo dome
- Na ŋkɔɖeɖe ƒe entropy si ƒe gbɔgblɔ le 17 bits ɖe settings si wodo ɖi la me, eye anonymity set si wogblɔ la le users 100,000 wu

Fexexe [payment] kple xexlẽdzesi ƒe biabiawo le Zingo v7 me zɔna mɔ sia dzi le ɖoɖaɖi me.

## Nu si mewɔa ɣaɣla o

ɖoɖonu ƒe sync, nullifier [nullifier] ƒe biabiawo, gaɖoɖo ƒe kpɔkpɔwo, kple mempool ƒe traffic zɔna egbe le indexer ƒe mɔ si wozɔna le eye meɖe asi le eŋu o. Device ƒe level alo application ƒe level metadata si mele packet siwo wotsɔ le mix me la me o hã mele Nym ƒe dɔdeasi me o.

Ne wò threat model bia be woaɣla sync traffic, ɖo native-mixnet gakotoku kple system-level NymVPN ɖeɖe. Kpɔ [Nym VPN](/guides/nym-vpn).

## Gakotokuwo

| Gakotoku | Dzesi | Ŋutinya |
| --- | --- | --- |
| Zingo v7 | Le dɔ me, ɖoɖaɖi me | `makers run-cli` ƒo `nym-proxy` ɖe ƒuƒoƒo me. Session la dzea egɔme le offline; `--online`, `--remember-online`, alo `--server` na consent. |
| Zkool | Le dɔ me | Mixnet integration si woɖo ɖe eme. |
| Bubuwo | To NymVPN | Ɖo gakotoku la to system-level Mixnet mode dzi. |

Gakotoku-level mɔ la ƒe ɖoɖo ŋutinya le [Tsa Zcash Gakotoku ƒe Traffic to Nym Mixnet la dzi](/guides/nym-mixnet-wallet-setup).

## Mɔ siwo ƒe ŋusẽ le dɔ wɔwɔ dzi

| Mɔ | Delay si wotsɔ na eƒe asixɔxɔ | Mixing | Note |
| --- | --- | --- | --- |
| Clearnet | 1× | Mesia o | Mɔ si wotsɔ ɖoɖo ɖe eŋu |
| Tor | ~3.7× | Mesia o (FIFO streams) | Adversary si le xexeme katã me ate ŋu akpɔ traffic la ƒe kadodo |
| Nym mixnet | ~12.5× (~3.4 s per broadcast) | Esia | Mɔ si viviti wu, eye ɣaɣla si le eŋu sesẽ wu |

Nym ƒe user ƒuƒoƒo si le agbagba me la ƒe asixɔxɔ si le ɖoɖo me la ƒe tsɔtsɔ kɔkɔe kpena ɖe anonymity ŋu wu ɖe delay bubuwo tsɔtsɔ ŋu.

## Application-layer ƒe ɖoɖo nyuie: nym-swizzle-zcash

Network-layer ƒe ɣaɣla mesɔ o. Ne mixnet alo VPN la nye nu si wɔa dɔ blibo gɔ̃ hã, lightwallet server ate ŋu akpɔ sessionwo ƒe kadodo le application-layer ƒe ɖoɖo siwo wòkpɔ la ta:

- Resume-point chaining: Clients gbugbɔa sync tso `previous end + 1` pɛpɛpɛ, eye esia na server la ate ŋu akɔ sessionwo ƒe kadodo to gaɖoɖowo ƒuƒoƒe [block] ƒe kɔkɔ ko dzi.
- Sync-then-send: Gakotokuwo siaa sync enumake hafi woɖo gaɖoɖo ɖe broadcast me, eye esia na server la ate ŋu akɔ gaɖoɖo la ɖe sync session si do ŋgɔ la ŋu.

[`nym-swizzle-zcash`](https://nym.com/docs/developers/swizzle/zcash) crate la wɔa Zcash-specific ɖoɖo nyuie ƒe policy si ɖoa dɔ le nu eve siawo ŋu. Ekɔa `nym-swizzle` ƒe primitives siwo wozɔna le nuwo katã me la ƒu ɖe policy si nya ɖoɖonu la ŋu na light clients.

### Sync ranges si wowɔ ɖe gaƒoƒo kɔkɔe nu

Wotsɔ requests la doa ɖe network la katã ƒe grid si ƒe cells ƒe ɣeyiɣi le ŋkeke ɖeka. Wotsɔ start la ɖoa ɖe anyi, eye wotsɔ end la ɖoa ɖe dzi. Ranges la le ɖoɖo si dzi woate ŋu agbugbɔ awɔ wo la me, wozɔna le dzidzime, eye womakɔ ɖe wo nɔewo me o. Reorg checks la nɔa range si wòwɔ kɔkɔe la me, ale be resume point si nyateƒe la mewòɖe ɖe go o. Anonymity la tso collision me (gakotoku geɖe ɖoa boundaries ma ke) eye menye noise me o.

### Broadcastwo siwo woɖe ɖe wo nɔewo ŋu

Wotsɔ exponential distribution (mean 144 blocks ≈ ɣeyiɣi ƒe akpa 3, cap 576 blocks ≈ ɣeyiɣi ƒe akpa 12) ƒe ɖoɖo zɔna le gaɖoɖo siwo wòdɔna la gbɔ, eye esia le ZIP 318 ƒe transfer scheduling kple ɖoɖo ɖeka. Delaywo sɔ gbɔ wu process ƒe agbe si wòle zi geɖe, eya ta wotsɔa schedules la nɔa te. Wɔa gaɖoɖo la ko ne ɣeyiɣi si woɖo ɖi la va, eye wotsɔ tip yeye la wɔa eŋu. Ele be sync kple broadcast nàwɔ to serverwo vovovo dzi.

Crate la na `BlockSource` kple `TxBroadcaster` traits, wòate ŋu akpila na `wasm32-unknown-unknown`, eye mele network stack si ye ŋutɔ wɔ o. Kpɔ [Nym docs](https://nym.com/docs/developers/swizzle/zcash) be nàkpɔ API blibo la kple ɖoɖoɖeɖe.

## Sources

- [Aleke Nym tsɔa ŋkɔɖeɖe kpe ɖe Zcash gakotokuwo ŋu](https://nym.com/blog/zcash-mixnet-anonymity) — Nym, 13 October 2026
- [nym-swizzle-zcash: ɖoɖo nyuie ƒe Policy na Zcash Light Clients](https://nym.com/docs/developers/swizzle/zcash) — Nym ƒe Docs
- [Zingo + Nym](https://zingolabs.org/zingo/blog/zingo-nym/) — Zingo Labs
- [Tsa Zcash Gakotoku ƒe Traffic to Nym Mixnet la dzi](/guides/nym-mixnet-wallet-setup) — ZecHub
- [Nym VPN](/guides/nym-vpn) — ZecHub
