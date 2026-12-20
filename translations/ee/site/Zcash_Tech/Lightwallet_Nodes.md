<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Zcash Lightwallet Nodes

## TL;DR

* Azɔla geɖe zã Zcash le nyatakaka si hiã ƒe mɔ (light wallet) me, si meɖea gaɖoɖowo ƒe ɖoɖonu blibo o. Esi wòle esia teƒe la, eƒoa nu kple server si wòwɔ dɔ sia xoxo.
* Server siwo ƒu open-source software ƒe mɔ̃ɖoɖo la me, eye wòwɔ light-wallet protocol (`CompactTxStreamer` / ZIP-307) la zã:
  - **lightwalletd** (gbãtɔ, Go) — esi xɔ ŋkɔɖoɖo ƒe ŋkeke geɖe wu; v0.7.0 (December 2026) tsɔ NU8 kple post-quantum nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesi ƒe kpekpeɖeŋu kpe ɖe eŋu.
  - **Zaino** (`zainod`, Rust) — indexer si wòwɔ ɖe post-zcashd ƒe ŋkekea ŋu; wòate ŋu atsɔ xɔ lightwalletd teƒe, eye Umbriel Systems Ltd. le eŋu dzikpɔm fifia.
  - **ztreamer** (Rust, Zcash Labs) — indexer si wòle sesẽ ŋutɔ, eye wòtsɔa ŋusẽ [fastz.cash](https://fastz.cash) network si le gbɔna la; eƒo embedded alo remote Zakura ŋu.
  - **zingod** (Zingo Labs) — indexer si wòle production me, eye wòxɔa nyatakaka geɖe; public endpoint le `zec.global`.
  - **Zinder** (Zcash Foundation, alpha) — indexer si wòwɔ ɖe wò ŋutɔ dzi, kple adapter si le lightwalletd kple API si wòle kpekpeɖeŋu geɖe.
  - **zero-indexer** (Shielded Labs) — front-end si wòdzɔe kple attestation, eye wòtsɔa gaɖoɖo siwo do gaƒuƒoƒo ƒe teƒe (turnstile) ƒu ɖe ƒuƒoƒo me, eye wòtsɔa wo ŋuƒo ɖe ɖoɖonu me, ale be ɣaɣla naxɔ ŋusẽ wu.
  - Bubuwo (esiwo wòle experimental alo wòdze egɔme le ŋkekevi): zebrad ƒe native CompactTxStreamer, lightwalletd-rs.
* Wò safuiwo meɖoa wò mɔ̃ɖeƒe o, eye server mate ŋu azã wò ga alo akpɔ gaɖoɖo kple nya kpui siwo le gaɖoɖo ɣaɣla blibo me o.
* Esi server ate ŋu anya nyuie enye wò IP address kple ɣeyiɣi si wòwɔa dɔ — gaɖoɖo ɣaɣla doa ɣaɣla nu si wòle gaɖoɖowo ƒe ɖoɖonu dzi, ke menye wò kɔkɔe kple server la o.
* Tor ɖea IP identifier ɖa; wòle gakotoku siwo wòwɔ ɖe `zcash_client_backend` dzi la me, eye le ZODL me la, wòle Advanced Settings me ɖoɖo.
* ZODL na Android (3.20.0 kple esiwo va emegbe) hã ɣaɣla wò IP le mɔ̃ɖeƒe me le [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) to mɔ̃ɖeƒe ɣaɣla siwo wòzãna la dzi: relay kpɔa wò IP, ke menya wò biabiawo o, eye ZODL ƒe gateway kpɔa wò biabiawo, ke menya wò IP o.
* Àte ŋu atrɔ server si wò gakotoku zãna, alo awɔ wò ŋutɔ. Server siwo katã le afisia la le open source, eye wòxɔa nyatakaka tso full node (Zebra alo Zakura) me.

## Core Explanation

Azɔla geɖe zã Zcash le nyatakaka si hiã ƒe mɔ (light wallet) me, si meɖea gaɖoɖowo ƒe ɖoɖonu blibo o. Esi wòle esia teƒe la, eƒoa nu kple server si wòwɔ dɔ sia xoxo. Page sia ɖeɖe nu tso server siawo ŋuti, nu siwo wòate ŋu akpɔ kple esiwo mate ŋu akpɔ tso wò ŋuti, ale si nàtsɔ wò kɔkɔe aɖo Tor dzi, kple ale si nàtrɔ server si wò gakotoku zãna.

Software ƒe akpa geɖe zãa wò ŋutɔ tsɔa nɔa light walletwo me le egbea. **lightwalletd** nye dɔwɔƒe gbãtɔ, eye woŋlɔe le Go me. **Zaino** nye indexer yeye si woŋlɔ le Rust me, si wowɔ ɖe zcashd ƒe ɖeɖe ƒe dɔwɔwɔ me. **ztreamer** nye Rust indexer si wòle sesẽ ŋutɔ tso Zcash Labs, eye wòtsɔa ŋusẽ na public fastz.cash network. **zingod** nye indexer si le production me, tso Zingo Labs. **Zinder** nye Zcash Foundation ƒe indexer si wòwɔ ɖe wò ŋutɔ dzi (alpha). **zero-indexer** nye ɣaɣla front-end si le gaƒuƒoƒo ƒe teƒe ƒe gaɖoɖowo ŋu, tso Shielded Labs. Experimental kple esiwo dze egɔme le ŋkekevi hã li (zebrad ƒe native CompactTxStreamer, lightwalletd-rs).

### Nu si light wallet server wɔna

Light wallet server nɔa wò gakotoku kple Zcash gaɖoɖowo ƒe ɖoɖonu dome, eye wòna wò nɔnɔme si zãa bandwidth bɔbɔe le ɖoɖonu la me. Ewɔa nu etɔ̃ na wò.

Eɖoa compact blocks. Esi meɖea block blibo o la, etɔa nɔnɔme kpui si ƒo nu si gakotoku hiã be wòanya be fexexe va ɖo gaɖoƒe ƒe dzesi ɣaɣla, wòanya be wòtsɔ didienuwo, eye wòatrɔ wò witnesses.

Eɖoa wò gaɖoɖowo. Ne èɖo fexexe la, wò gakotoku tsɔa gaɖoɖo si wòwɔ nu eye wòtsɔ ɖo server, eye wòɖea ɖo network.

Eɖoa ɖoɖonu ƒe biabiawo ŋu, abe height si le fifia kple adzɔ ƒe nyatakaka si wò gakotoku hiã ene.

Wò gakotoku la wɔa ɣaɣla dɔ le wò ŋutɔ mɔ̃ɖeƒe dzi. Etsɔa wò safuiwo le eme, wòtsɔ trial-decrypt ɖoa blockwo be yeakpɔ wò didienuwo, eye wòwɔa gaɖoɖowo eye wòtsɔa asi te ɖe wo ŋu le wò mɔ̃ɖeƒe dzi.

### Nu si server ate ŋu akpɔ kple esi mate ŋu akpɔ

Esi nye akpa si wòate ŋu awɔ vodada le ŋu. Wò safuiwo meɖoa wò mɔ̃ɖeƒe o, ke esia menye be server menya naneke tso wò ŋuti o.

Nɔnɔme si míetsɔ le afisia nye [Zcash wallet app ƒe threat model](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html), si dze be nàxle blibo ne èdi be nànya esia. Eɖea adversary ƒomevi geɖe fia. Esi wòkpɔa le page sia ŋu enye adversary si ate ŋu akpɔ dzesi le wò gakotoku kple internet dome, eye le server kple internet dome. Ame si dzikpɔa server la le nɔnɔme sia me le afã aɖe me, elabena wò gakotoku dea eƒe kɔkɔe ɖe wo ŋu.

Míade egɔme kple esi woɣaɣla. Against adversary ɖesiaɖe le model la me, si kpe ɖe esi si le server la ɖo kple esia ŋu hã, "mate ŋu anya user ƒe cryptographic key material (spending keys, viewing keys, seed phrase, etc.) o", mate ŋu afia wò ga o, eye mate ŋu awɔ be nàɖo ga si mèdi be nàɖo o. Gaɖoɖo ɣaɣla blibo me la, gaƒoƒo kple nya kpuiwo le ɣaɣla me.

Esiwo meɣaɣla o hã li. Threat model la ɖea esiawo fia abe vodada si le dzesi na adversary si le traffic kpɔm ene:

| Vodada | Ale si wòwɔna |
|:--|:--|
| Be wòanya ame si nènye | "Adversary la nya user ƒe IP address, si ate ŋu aɖo eƒe ŋkɔ ŋutɔ ŋu" |
| Be wòanya afi si nèle | Wòkpɔa wò IP le "geolocation database me be wòakpɔ afi si nèle" |
| Be wòanya be nèɖo gaɖoɖo ɣaɣla, kple ɣeyiɣi si nèɖoe alo xɔe | Ɖoɖo "zãa bandwidth geɖe, si wòle dzesi le connection ɣaɣla me hã". Model la ɖo ŋku edzi be ɖoɖo kple xɔxɔ ƒe akpa le dzesi na server la ŋutɔ |
| Be wòaxlẽ gaɖoɖo si nèwɔ le ɣeyiɣi me | Bandwidth ƒe nɔnɔme siawoe, si wòkplɔ ɖe ɣeyiɣi didi ŋu |
| Be wòakpɔ fexexe ƒe nɔnɔme siwo dzudzɔa | Wòkpɔ ɣeyiɣi si dɔwɔwɔ vaa |
| Be wòanya be gaɖoƒe ƒe dzesi aɖe nye tɔwò | Adversary si nya gaɖoƒe ƒe dzesi aɖe xoxo "ate ŋu aɖo ga ɖe gaɖoƒe sia ŋu eye wòakpɔ be bandwidth ƒe dzesiwo tsi ɖe dzi" tso wò gakotoku si le eŋu la |

Model la hã ɖo ŋku edzi be nɔnɔme si dzɔna le dzesi me la ɖoa "trust relationship between the user and the lightwalletd server operator" ɖo.

Esi míate ŋu agblɔ le nyateƒe me lae nye esia. Light wallet server mate ŋu azã wò ga o, eye mate ŋu axlẽ gaƒoƒo alo nya kpui siwo le wò gaɖoɖo ɣaɣla me o. Esi wòate ŋu anya nyuie nye wò IP address kple ɣeyiɣi si wòwɔa dɔ, eye nu eve siawo ƒoƒuɖeanyi ta ŋutɔ tso ame ŋu. Gaɖoɖo ɣaɣla ɣaɣla nu si wòle gaɖoɖowo ƒe ɖoɖonu dzi. Womeɣaɣla wò kɔkɔe kple server la le woawo ŋutɔ ŋu o.

## Visual / Analogy

Ɖo ŋku be esi le gbedoxɔ si ƒe agbalẽdzraɖoƒe si de nuŋlɔɖi siwo woŋlɔ xoxo la katã la dzi. Full node nye agbalẽxɔla si kplɔ nuŋlɔɖi dzraɖoƒe la katã yi aƒe. Light wallet nye agbalẽxɔla si bia agbalẽdzraɖoƒela be wòana daily digest — ŋɔŋlɔvi kpuie si kplɔ nu bɔbɔe be wòakpɔ be naneke dzɔ le nu si do eŋu.

Wodze digest la ɣaɣla: agbalẽdzraɖoƒela ƒoa nu ɖe eme, ke menya nu siwo dze wò ŋu o, eye wò ɖea ɣaɣla le wò aƒe me kple wò safui ŋutɔ. Esiae nye compact block, eye ɣaɣlaɖeɖe la nye trial-decryption le wò mɔ̃ɖeƒe dzi.

Gake agbalẽdzraɖoƒela la kpɔa agbalẽxɔla si va, ɣeyiɣi si wòva le, kple akpa si wòkplɔ le eƒe asi. Esia nye IP address kple ɣeyiɣi — esi le dzesi tso desk la dzi, ne envelope la ɣaɣla nyuie hã. Tor nye nɔnɔme si sɔ kple anonymous courier: agbalẽdzraɖoƒela la xɔa akpa sia ɖe asi na wò, gake menya aƒe si wòle yi o.

## Deep Dive

### Kɔkɔe ɖo Tor dzi

Tor ɖea wò IP address kple wò gakotoku ƒe traffic dome, si ɖea dzesi gãtɔ le nyati si le etame la ɖa.

Kpekpeɖeŋu li le Rust libraries si Zcash wallets geɖe tu ɖo la me. zcash_client_backend ƒe Tor module si wòwɔ ɖe [Arti](https://tpo.pages.torproject.net/core/arti/) dzi la le eme, eye enye Rust ƒe Tor implementation, ale be wallet ate ŋu atsɔ sync, gaɖoɖo ƒe dzikpɔɖeɖe, kple price lookupwo aɖo Tor dzi, ne wòmeɖea Tor client bubu ɖe eme o hã.

Zaino ƒe mɔ̃ɖoɖoŋlɔlawo ɖoa nya siawo ƒe dziɖuɖu ɖe mɔ̃ ŋu, eye wòtsɔa threat model la ŋu, eye wògblɔ be "wòhiã be woazã anonymous transport protocols (abe Nym alo Tor ene) be woaɖo clients' identities ɣaɣla tso Zcash's indexing servers."

Le **ZODL** me la, Tor nye ɖoɖo le Advanced Settings me. Wallet ƒe release notes ɖea users afia be woazã manual connection mode "kple Tor ɖoɖo le Advanced Settings me" ne wòle "ɣaɣla nyatakaka si wòtsɔna la ɖeɖe" ŋu, eye app la tsɔa wò ŋu be wòatsɔ Tor ɖo xoxo hafi wòatrɔ wallet, esi nye ɣeyiɣi si wò IP yeye aɖe atsi ɖe wallet ƒe ŋkɔŋlɔ blibo ŋu ne wòmeɖoa ɣaɣla o.

Nu eve si nàkpɔ ŋu. Tor ɣaɣla wò IP tso server la, ke meɖea nu si server la xɔna tso biabia siwo nèwɔ ŋu o. Eye onion routing tsɔa latency kpe ɖe eŋu, ale be sync zã ɣeyiɣi didi. Wò ŋutɔ server zãɖoɖo ɖea trust ƒe biabia ɖa le mɔ bubu dzi, elabena wòe dzikpɔa eŋu.

### Kɔkɔe ɣaɣla le OHTTP dzi

Tso 3.20.0 (November 2026) dzi la, ZODL na Android de eƒe serverwo gbɔ to [Oblivious HTTP](/zcash-tech/oblivious-http) dzi le default me. Wallet la ɣaɣla biabia ɖesiaɖe na ZODL ƒe OHTTP gateway, eye wòɖoa ɖe relay si operator si le eŋu ŋutɔ dzikpɔna la dzi. Relay kpɔa wò IP address, ke menya biabia la o; gateway kple lightwalletd si le eƒe megbe la kpɔa biabia la, gake wòkpɔa relay ƒe address koe. Esia kpɔa wò ŋu le ɣeyiɣi si relay kple gateway ƒe operatorwo meɖea woƒe nyatakaka ɖe ƒuƒoƒo me o; eye eɖoa ZODL ƒe serverwo ŋu koe, menye server yeye si wò ŋutɔ tia o.

### Light-wallet server siwo le egbea

Esiawo katã wɔa (alo le susu be woawɔ) gRPC service si woɖo ɖe [lightwallet-protocol](https://github.com/zcash/lightwallet-protocol) repository me, alo wòle dɔwɔƒe ɖe etame. Wallet si wɔa nu kple server ɖeka la, zi geɖe wɔa nu kple bubuwo hã; wovava le performance, ƒe nɔnɔme, ɖoɖo ƒe gbedodo, ɣaɣla kpekpeɖeŋu, kple ale si woxɔa ɖoɖonu ƒe nyatakaka me.

| Server | Nɔnɔme (Dec 2026) | Backend | Ŋkuɖoɖo |
|:--|:--|:--|:--|
| **lightwalletd** | Production | JSON-RPC → Zebra / Zakura | Go implementation si wòva gbãtɔ. v0.7.0 (December 2026) tsɔa NU8 support kpe ɖe eŋu (PQ ɣaɣlaɖi gaɖoƒewo, ZIP 248 v7 parsing). Default port `:9067`. |
| **Zaino** (`zainod`) | Production-capable | JSON-RPC alo same-host Zebra state | Rust indexer tso Zingo team. Release yeye 0.11.0 ƒe nɔnɔme. NU7 support le `feat/nu7` branch la dzi. TLS wòwɔna le default me. lightwalletd teƒe nɔnɔme. |
| **ztreamer** | Production (fastz.cash) | Embedded alo remote Zakura | Rust indexer si wòle sesẽ ŋutɔ tso Zcash Labs. v0.2+ tsɔ remote mode kpe (sync tso snapshot, peer, alo remote Zakura) kple P2P CompactTxStreamer. Wòtsɔa ŋusẽ na regional [fastz.cash](https://fastz.cash) network. |
| **zingod** | Production | Validators + local indexes | Zingo Labs indexer. Throughput gã, NU7-ready. Public endpoint `zec.global`. Protocol si sɔ kple lightwalletd. |
| **Zinder** | Early / alpha | Own index + adapter | Zcash Foundation indexer si wòwɔ ɖe wò ŋutɔ dzi. Ƒoa nu kple CompactTxStreamer to compatibility adapter dzi (eye eƒe WalletQuery API ƒe ŋusẽ le eŋu hã). Eɖea nyatakaka tso Zebra alo Zakura. Public TLS endpoints li. |
| **zero-indexer** | Specialized production | Shim si le light-wallet server xoxo ŋu | Shielded Labs front-end si wòwɔ kple attestation. Ƒoa gaɖoɖo siwo do gaƒuƒoƒo ƒe teƒe (turnstile) ƒu, eye wòtsɔa wo ŋuƒo ɖo (Orchard kple Sapling migrations), ale be operator mate ŋu akpɔ mɔ bɔbɔe be IP kple gaɖeɖe ƒe akpa sɔ. Server address si walletwo siwo zãnae ate ŋu azã. |
| **zebrad native** | Experimental | In-process | CompactTxStreamer le Zebra ŋutɔ me (wotsɔe kpe ɖe eŋu le mid-2026). Plaintext koe, TLS mele eme o. Dze na loopback / development; medze na public exposure o. |
| **lightwalletd-rs** | Beta | zebrad JSON-RPC alo state si wòle afã ma | Rust rewrite. TLS le default me. Womewɔ audit o; public hosting si le kpuie. |

**NU8 ŋkuɖoɖo (wodze egɔme 17 December 2026 le block 3,685,000 dzi):** Server kple walletwo hiã be woatrɔ woƒe nu be woakpɔ post-quantum ɣaɣlaɖi gaɖoƒewo kple gaɖoɖo ƒe nɔnɔme yeye. lightwalletd 0.7.0 nye reference upgrade; server bubuwo le eŋu dɔ wɔm.

### Zaino, Rust indexer

[Zaino](/zcash-tech/zaino) nye indexer si Rust me Zingo team ŋlɔ, si wowɔ be wòaxɔ lightwalletd teƒe abe zcashd ƒe ɖeɖe ƒe dɔwɔwɔ ene. Eɖoa light clients, full clients, kple block explorers, eye wòxɔa ɖoɖonu ƒe nyatakaka si Zebra alo Zakura full validator dzra ɖo.

Wòle le active development me. Release yeye (zi geɖe 0.11.0 ƒe nɔnɔme) tsɔa concurrency ƒe nɔnɔme nyuie kpe eye wòtsɔa nɔnɔme yeye abe `GetStandardFee` ene kpe. NU7 support le `feat/nu7` branch la dzi. Edi be wòana backward compatible kple lightwalletd le teƒe si ate ŋu, ale be walletwo ate ŋu atrɔ woƒe nyatakaka ɖo eŋu, evɔ womeŋlɔ wo vɔ o. Wòwɔa TLS le default me, ne womeɖe ɖeɖe na o.

Zaino ƒe page si wòle eŋu kple architecture ƒe diagramwo, eyata page sia ɖeɖe nu tso eƒe dɔ abe light wallet server ene.

### ztreamer kple fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer) nye Zcash indexer kple light-wallet server si Rust me Zcash Labs ŋlɔ. Wotsɔe ɖo be latency nasɔ kple throughput nagã, eye wòtsɔa ŋusẽ na public [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) indexer network (woɖe nu fia le 19 November 2026).

fastz.cash zãa regional edge servers (Frankfurt, London, Virginia, Oregon, São Paulo, Singapore, kple Osaka). Region ɖesiaɖe le eƒe full node kple ztreamer index. TLS dzudzɔa le node la. Measured median time to first response na GetLatestBlock call nye 35 ms le xexeame katã. Woɖo ŋu be block-range sync yi 3× kaba wu lightwalletd yeye, eye index la xɔa teƒe sue (~18 GB), si na be edge location yeyewo ate ŋu anɔ anyi.

Nɔnɔme kple endpoint si te ɖe wò gbɔ: [status.fastz.cash](https://status.fastz.cash).

**Ŋkuɖoɖo tso ɣaɣla ŋu:** fastz.cash hã zãa Valar Group ƒe wallet-pir service. Vizor users ate ŋu azãe fifia be woawɔ private sync queries si ɖea metadata si server la nya tso didienu alo range siwo wòbia ŋu ɖe. Esia nye ɣaɣla kpekpeɖeŋu bubu ɖe light-wallet ƒe threat model si míeƒo nu tso eŋu le etame la ŋu; meɖea Tor alo operator si wòtia teƒe o.

ztreamer le open source, eye wòate ŋu azãe le wò ŋutɔ ŋu (embedded Zakura node alo remote mode — sync tso snapshot, ztreamer peer bubu, alo remote Zakura node). Abe lightwalletd kple Zaino ene, eɖoa light-wallet protocol to gRPC dzi. Wòle active development me, eye wòle production infrastructure kple teƒe si wòle gɔmeɖoɖo me na light-wallet protocol ƒe ŋusẽ yeye. v0.2+ tsɔ remote mode kple P2P CompactTxStreamer support kpe.

### zingod

[zingod](https://zingolabs.org/zingod/) nye indexer si le production me tso Zingo Labs. Eɖoa validator siwo wòxɔ se na (Zebra alo Zakura) ɖeka alo geɖe, eye wòwɔa eƒe indexes, eye wòɖoa CompactTxStreamer gRPC service si wòle dzesi. Throughput gã, eye wòle NU7-ready. Public endpoint nye `zec.global` (nɔnɔme le [status.zec.global](https://status.zec.global)).

### Zinder

[Zinder](/zcash-tech/zinder) nye Zcash indexer si wòwɔ ɖe wò ŋutɔ dzi, eye Rust me Zcash Foundation publishe. Eɖea ɖoɖonu la zi ɖeka tso Zebra alo Zakura full node me, dzraa ɖo nɔnɔme si sɔ kple eŋu (wodoe ɖe “epoch” ŋu), eye wòɖoa nɔnɔme sia na wallet, application, kple explorer geɖe le ɣeyiɣi ma me.

Mɔ eve siwo nàtsɔ atsɔ nu:

- Adapter si le lightwalletd kple wòƒoa nu kple `CompactTxStreamer`, ale be light wallet xoxo ate ŋu axɔe, wòmeɖea code trɔtrɔ hiã o.
- Zinder ƒe `WalletQuery` gRPC API si wòle kpekpeɖeŋu geɖe na client siwo di ŋusẽ bubuwo.

Wòle alpha me fifia. Native API, storage layout, kple ale si woɖoa deployment la le trɔtrɔm. Foundation la zãa public TLS endpointwo na adapter kple native API siawo katã. Safuiwo kple gaɖoɖo ɣaɣla ŋuti dzikpɔɖeɖe le gakotoku la me.

Kpɔ [Zinder page](/zcash-tech/zinder) si wòle ŋutɔ la be nàkpɔ architecture, nu si hiã (archive node, Zebra/Zakura ƒe version siwo wòdi), kple ale si nàɖo eŋu.

### zero-indexer

[zero-indexer](https://github.com/ShieldedLabs/zero-indexer) nye front-end si wòwɔ kple attestation si [Shielded Labs](https://shieldedlabs.net) tu. Menye light-wallet server si wòate ŋu axɔ teƒe na nu sia nu o. Etsɔa teƒe le light-wallet server si li ŋu, eye wotsɔe wɔ ɣaɣla ƒe biabia si do gaƒuƒoƒo ƒe teƒe (“turnstile”) gaɖoɖowo ŋu.

Ne shielded note ɖo gaƒuƒoƒo ƒe teƒe (abe esi wòle migrate tso Orchard alo Sapling ene) la, wò gaƒoƒo va le on-chain ɖoɖonu dzi le nudzɔdzɔ be woakpɔ turnstile la me. Eyata light-wallet server si le dzia, ate ŋu atsɔ IP address si tsɔ gaɖoɖo la ɖo kple gaɖeɖe si woɖe fia la sɔ. zero-indexer ɖea mɔ sia ƒe ŋusẽ ɖe:

- **Shim** sue (si nɔa attested enclave me) nɔa light-wallet server si le dzia la ŋgɔ.
- Shim la tsɔa gaɖoɖo siwo do gaƒuƒoƒo ƒe teƒe ɖo **hub**.
- Zi ~60 blocks (ɖoɖo ŋkeke 25) ɖesiaɖe la, hub la kpɔa batch la, eye wòɖea fia wòƒo wo ŋu ɖo.
- Gaɖoɖo ƒe lookupwo hã zãa hub, ale be operator mate ŋu awɔ mɔ bɔbɔe be wallet bia gaɖoɖo si wòɖo la ŋu o.

Zero-indexer shim wɔa light-wallet protocol si sɔ (ZIP-307), eyata gakotoku siwo zãa eŋu la, wòatrɔ server address koe. Public examplewo kpe `zero.zec.rocks:443` kple `shield.fastz.cash:443`. Wodzea attestation nɔnɔme ɖe [ZecBlock](https://zecblock.com/network/attestations).

Wòhiã ŋutɔ ne èle migrate ga tso gaƒuƒoƒo aɖe yina bubu me, eye wòdi ɣaɣla kpekpeɖeŋu be operator maɖo wò IP kple gaɖeɖe si woɖe fia la sɔ o. Na shielded sync kple sending si dzudzɔa la, ele mɔnu.

### Wò ŋutɔ server zã

Mɔ si le ŋusẽ gãtɔ me nye be wò ŋutɔ nàzã server, si ɖea trust ƒe biabia ɖa blibo. Open-source server siwo gãtɔe nye:

- [lightwalletd](https://github.com/zcash/lightwalletd) (Go)
- [Zaino](https://github.com/zingolabs/zaino) (Rust)
- [ztreamer](https://github.com/zcashlabs/ztreamer) (Rust)
- [zingod](https://zingolabs.org/zingod/) (Zingo Labs)
- [Zinder](/zcash-tech/zinder) (Zcash Foundation, alpha)
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) (Shielded Labs, ɣaɣla front-end)

Woxɔa nyatakaka tso full validator me, eyata wòhiã hã be nàxɔ [Zebra](/zcash-tech/zebra-full-node) alo Zakura. Stack siwo wozãna:

- Zebra alo Zakura + lightwalletd
- Zebra alo Zakura + Zaino
- Zakura (embedded alo remote) + ztreamer
- Zebra alo Zakura + zingod
- Zebra alo Zakura + Zinder (kple eƒe lightwalletd adapter)
- Light-wallet server si li xoxo + zero-indexer shim (na turnstile ɣaɣla)

zec.rocks servers la wòɖoa ɖo kple [Zcash Stack](/guides/zcash-stack), Helm chart si le open source kple Docker Compose kit si zãa Zebra kple lightwalletd (alo Zaino) ɖeka.

## Nuɖoɖo siwo le dɔwɔwɔ me

### Server ƒe xexlẽdzesi

[hosh.zec.rocks](https://hosh.zec.rocks/zec) ɖoɖowo ƒuƒopé la kpɔa server siwo le gbɔna kple woƒe ŋutifafa, eye wò nye teƒe si dzi wòakpɔ nu siwo le dɔ me nyateƒe. [status.zec.rocks](https://status.zec.rocks/) fiaa dɔwɔwɔ ƒe nɔnɔme. Ne èle fastz.cash ɖoɖonu la dzi la, kpɔ [status.fastz.cash](https://status.fastz.cash). Ne èle zingod zãm la, kpɔ [status.zec.global](https://status.zec.global).

Server siwo woŋlɔ ɖe gbɔna le dukɔa nuƒoƒo ɖoɖowo ƒuƒopéwo dzi ɣe si woŋlɔ nya sia:

| Server | Nyaŋuŋula |
|:--|:--|
| zec.rocks:443 | Wole nɔƒe siawo ƒe mɔnuwo hã ɖe eŋu: na.zec.rocks, eu.zec.rocks, ap.zec.rocks kple sa.zec.rocks |
| zec-node.cakewallet.com:443 | Le Cake Wallet ƒe domain dzi |
<<<<<<< Updated upstream
| zec.0xrpc.io:443 | 0xRPC ƒe dɔwɔƒe, si naa free public endpoint na ɖoɖonu geɖewo eye wobiaa nunana be woakpɔ agbɔsɔsɔ ƒe kɔsɔkɔ |
| zaino.unsafe.zec.rocks:443 | Zaino ƒe instance. De ŋku hostname ŋu, bue be wole eŋu kpɔm |
| testnet.zec.rocks:443 | Testnet, kple Zaino ƒe testnet instance si woŋlɔ ɖe zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Zcash Labs ƒe ztreamer ɖoɖonu si le gbɔna le dukɔa me. Kpɔ status.fastz.cash be nàkpɔ nɔƒe mɔnuwo kple ŋutifafa. |
| zec.global | Zingo Labs ƒe zingod public endpoint. Kpɔ status.zec.global. |
| zero.zec.rocks:443 | zero-indexer (Shielded Labs). Ɖoɖo nɔnɔme abe alesi wòwɔna ene; gaɖoɖowo siwo tso Orchard/Sapling ƒe gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe la yina mɔxenu ƒe hub si ƒoa wo ɖe ƒu eye wòtsɔ wo ɖo ɖe teƒe si me woƒo wo ɖe ƒu, eye wòtsɔ wo ɖo ɖe mɔxenu me. Attestation nɔnɔme le [ZecBlock](https://zecblock.com/network/attestations). |
| shield.fastz.cash:443 | Zcash Labs’ zero-indexer server, si ƒe nɔnɔme le abe zero.zec.rocks ene. |
=======
| zec.0xrpc.io:443 | 0xRPC ye wɔe, eye wòna mɔxɔxɔ ƒe endpoints siwo le dutoƒo eye wòbia nunana be wòakpɔ ga si hiã na woƒe capacity |
| zaino.unsafe.zec.rocks:443 | Zaino ƒe instance. Bu hostname ŋu, eye nàbu be wòle experiment me |
| testnet.zec.rocks:443 | Testnet, kple Zaino testnet ƒe instance si woŋlɔ ɖe zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Ztreamer ƒe network si le dutoƒo, si Zcash Labs wɔ. Kpɔ status.fastz.cash be nànya endpoints siwo le ƒuƒoƒo me kple woƒe ŋusẽ. |
| zero.zec.rocks:443 | Etsɔ [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) wɔe: zɔ ɖe edzi abe alesi wòwɔna ene; Orchard gaɖoɖowo yi ɖe dɔwɔƒe si wɔa wo ɖe ɖeka, eye wòɖea wo ɖe dutoƒo. Dzeɖoɖo ƒe nɔnɔme le [ZecBlock](https://zecblock.com/network/attestations) |
| shield.fastz.cash:443 | Zcash Labs ƒe zero-indexer server, si wɔ ɖe ɖoɖo ma ke abe zero.zec.rocks ene |
>>>>>>> Stashed changes

Kpɔ ɖoɖowo ƒuƒopéwo, mègaɖo ŋu ɖe xexlẽdzesi sia ko dzi o. Dɔwɔlawo va eye woyi, eye ɖoɖoŋlɔ si le abe esia ene la ƒe ŋkeke ƒoa tsi.

### Server trɔ le wò gakotoku me

Wòle nu sia wɔm ne èdi be nàtia dɔwɔla si wòɖoa ŋu ɖe eŋu, nàma dɔwɔwɔ ɖe dɔwɔla geɖewo dome, alo nàtsɔ wò ŋutɔ ƒe server.

Menu ƒe mɔnu siwo le afisia nɔ ŋutɔ ɣe si woɖo ɖoɖo sia, gake gakotoku ƒe nɔnɔmeawo trɔna, eya ta bu wo abe mɔfiaɖe ene, menye mɔ xɔasi pɛpɛɛpɛ o. Di Advanced Settings alo server ƒe nɔnɔme.

#### ZODL

Wò ŋkɔe nye Zashi. Zi cog si le dziƒo ƒe axa dzi, eye yi Advanced Settings. Tor hã le screen ma ke. Ne sync ƒe nuwɔwɔ dzudzɔ le server ƒe ɣeyiɣi vɔ̃ ta la, ZODL hã naa Switch server ƒe mɔkpɔɖeƒe.

Le Android dzi tso 3.20.0 me la, server screen la le connection mode etɔ̃: **Private** (ZODL ƒe serverwo le OHTTP dzi, si nye nɔnɔme si wòwɔna zi gbãtɔ), **Public** (public server si ƒe ŋusẽ kɔkɔtɔ, si trɔna le eɖokui me) kple **Manual** (server si wòatia, kple esi wòwɔ ŋutɔ hã). Ne èɖo custom server hafi update la va la, eƒe nɔnɔme mele trɔm o.

#### Zkool

Ywallet ƒe nɔvi si va ɖo eƒe teƒe, tso mɔ̃ ƒe ɖoɖoŋlɔla ma ke gbɔ (Ywallet ŋutɔ la wòƒe dɔwɔwɔ va yi eye womate ŋu adze ɖoɖonu la yome le Ironwood megbe o). Zi gear icon (Open Settings) si le accounts screen ƒe dzi la, eye yi Light Node Server ƒe nyatakaka. List ƒe button si le egbɔ la tia server siwo menye be wòdze, eye Direct / Tor / Nym / Proxy ƒe switch si le eƒe teƒe la ɖoa ale si gakotoku la wɔa connection.

#### Zingo

Zi hamburger menu si le ƒuƒoƒe ƒe axa dzi, eye yi Settings, eye tsɔ asi ɖe anyi.

![Zingo server settings](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

Zi hamburger menu si le ƒuƒoƒe ƒe axa dzi, eye yi Settings, eye yi Advanced.

![eZcash server settings](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

Wota screenshot siawo le March 2025 me, eye appwo ɖe releases yeye ɖa le esia megbe, eya ta buttonwo ate ŋu atrɔ teƒe.

## Nu siwo wovɔ̃na zi geɖe

**Bu be server la ate ŋu axlẽ wò gaɖoɖowo**. Mate ŋu awɔe o. Wò gazazãsafuiwo le wò device dzi, eye gaɖoɖowo siwo me ɣaɣla ƒe gaɖoɖowo le la ƒe ga xexlẽviwo kple nya kpuiwo ɣaɣla — ne futɔ ɖe server la dzi hã la.

**Xlẽ "shielded" abe "connection si me woŋya ame" ene**. Gaɖoɖo siwo ɣaɣla la dea nu siwo le gaɖoɖowo ƒe ɖoɖonu dzi la ɣaɣla. Wò IP address kple ɣeyiɣi si me nàwɔ dɔwɔwɔ la nye ɖoɖo bubu, eye esia ko nye nu si server la kpɔna.

**Nɔ bu me be Tor ɖea ɖeɖe siwo katã ɖa**. Tor ɣaɣla wò IP address na server la, gake metɔa nu si server la nya tso nyabiase si nèdɔa ɖe eŋu la me o, eye wòtsɔ ɣeyiɣi bubu kpena ŋu le sync me.

**Nɔ ɖoɖu me ɖe server ƒe xexlẽdzesi si le wiki ƒe axa dzi**. Dɔwɔlawo va eye woyi. Kpɔ [hosh.zec.rocks](https://hosh.zec.rocks/zec) kple [status.fastz.cash](https://status.fastz.cash) be nàkpɔ nu siwo le dɔ me nyateƒe hafi nàtsɔ wò gakotoku akpe ɖe nu siawo ŋu.

## Eŋuɖoɖo

Gakotoku siwo xɔa nyatakaka le kɔkɔe la naa wò gaƒuƒoƒo si ɣaɣla, eye mèhiã disk ƒe nɔƒe o, eya nye gaɖoɖo nyui. Bu nu si nètsɔna kple nu si wòɖea asi le la me nyuie ko. Server la mate ŋu atsɔ wò ga aɖe alo axlẽ wò ga xexlẽvi siwo ɣaɣla o, gake wòte ŋu akpɔ wò IP address kple ɣeyiɣi si nèɖoa gaɖoɖo. Ɖo mɔnu tso Tor dzi, tia dɔwɔla si wòɖoa ŋu ɖe eŋu nyuie, alo wɔ wò ŋutɔ ƒe server.

## Axa siwo sɔ kple esia

- [Ame kae ate ŋu akpɔ wò Zcash Payment](/start-here/who-can-see-your-zcash-payment) — esia nye ɖoɖo si le nu gɔmeɖeɖe ƒe dɔmevi si ŋu wòbia la ŋu.
- [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) — ale si ZODL ƒe connection si ɣaɣla la ɣaɣla wò IP address na eƒe serverwo, kple alesi wòsɔ kple Tor.
- [Nu kae Block Explorer ate ŋu akpɔ](/zcash-tech/what-a-block-explorer-can-see) — nu siwo le dɔmedzoe dzi le gaɖoɖonu dzi, esi wosɔ kple server la ŋu.
- [Zaino](/zcash-tech/zaino) — architecture ƒe nɔnɔme siwo woɖe kpɔ, kple Rust indexer ƒe dɔ le dɔwɔwɔ gã la me.
- [Zinder](/zcash-tech/zinder) — Zcash Foundation ƒe alpha indexer, si na gakotoku siwo xɔa nyatakaka le kɔkɔe ŋu le lightwalletd-compatible adapter dzi.
- [Zebra Full Node](/zcash-tech/zebra-full-node) — validator si gakotoku server si xɔa nyatakaka le kɔkɔe la xɔa nyatakaka tso eŋu.
- [Zakura Node](/zcash-tech/zakura-node) — full node bubu (wodo ɖe Zebra ŋu, kple pruning kple snapshots).
- [Zcash Gaɖoɖowo Sync](/zcash-tech/zcash-wallet-syncing) — ale si wò gakotoku la wòwɔa compact block si server la dɔa ɖe wò gbɔ la.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — Rust ƒe indexer si wòwɔa dɔ vevie, si fastz.cash ɖoɖonu zãna.
- [zingod](https://zingolabs.org/zingod/) — Zingo Labs ƒe indexer si wole zãm le dɔwɔwɔ me.
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) — Shielded Labs ƒe front-end si wokpɔ ŋu le private pool-boundary migrations ta.

**Wotrɔ mlɔetɔ:** December 2026
