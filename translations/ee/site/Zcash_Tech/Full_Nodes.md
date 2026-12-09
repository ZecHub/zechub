<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# ɣaɣla dzesi ŋɔŋlɔ blibo [Full Nodes]

ɣaɣla dzesi ŋɔŋlɔ blibo [full node] ƒoa Zcash gaɖoɖowo ƒe ɖoɖonu [blockchain] ƒe copy blibo ɖe eƒe dzi, eye wòkpɔ gaɖoɖowo ƒuƒoƒe kple gaɖoɖo yeye ɣesiaɣi le gbegbɔgblɔ ɖi [consensus] ƒe sewo nu. Ne èwɔa wò ŋutɔ tɔ, ekema àkpɔ ɖoɖonu la ŋutɔ, eye mèakpɔ ame bubu ƒe server dzi o.

## Le ŋku me

<FaqGlance items='[{"label":"Zebra · Recommended","text":"Zcash Foundation, written in Rust. Independent implementation. Wallet is separate (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Alternative","text":"Valar Group with Project Tachyon. Consensus-compatible fork of Zebra, wallet separate.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Retired","text":"Electric Coin Company. Original implementation with the wallet built in. Halted on 18 July 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Esi kae wòazã:** Ɖe Zebra (`zebrad`) ɖe wò asitsatsa dzi egbea. zcashd megali o: eƒe End-of-Support ƒe ɖeɖe va 18 July 2026 le gaɖoɖowo ƒuƒoƒe ƒe xexlẽme 3417100 dzi, eye ɣaɣla dzesi ŋɔŋlɔ mawo megatea ŋgɔ azã o. Ŋɔŋlɔdzesi kple gakotoku fifia nye program eve siwo vovowo, eye Zallet zãa ɣaɣla dzesi ŋɔŋlɔ aɖe, eye wòle mɔfowo si.

## Sync kple nu siwo hiã

| | Zebra | Zakura |
|---|---|---|
| **Release yeye wu** | 7.0.0 (30 Oct 2026) | 1.8.3 (5 Nov 2026) |
| **Sync gbãtɔ** | Tso genesis, ɣeyiɣi 20 kple sue ɖe Zakura ƒe ŋutɔ ƒe ɖoɖo nu | Zi 5 si wu bɔbɔe, le Zakura nu |
| **Ɖoɖo bɔbɔe** | Menɔ o | ɖoɖonu ƒe snapshot: archive la ɣeyiɣi 37 minutes, pruned la te 2 minutes |
| **Disk (mainnet)** | ɣeyiɣi 300 GB, eye wòle tsitsi | ɣeyiɣi 11 GB kple snapshot pruned |
| **Hardware** | Core 4, RAM 16 GB si wòle be wòaxɔ (minimum core 2, 4 GB) | Kpɔ [download guide](https://zakura.com/download/) |
| **Ports** | 8233 mainnet, 18233 testnet | Protocol ports ma ke |
| **Nu bubuwo** | [Zebra Full Node](/zcash-tech/zebra-full-node) | [Zakura Node](/zcash-tech/zakura-node) |

Sync ƒe ŋkekeŋkeke kple snapshot ƒe ɣeyiɣiwo le Zakura nye project la ŋutɔ ƒe nɔƒe, menye dɔwɔwɔ siwo ame bubuwo kpɔ o.

> **NU7 ƒe upgrade:** NU7 wòzu dɔwɔwɔ le mainnet dzi 6 November 2026 le gaɖoɖowo ƒuƒoƒe ƒe xexlẽme 3,543,405, eye Zebra 7.0.0 wɔ dɔ kplii. Mainnet ɣaɣla dzesi ŋɔŋlɔwo ele be woazã version si wɔ dɔ kple NU7, be woakpɔ gbegbɔgblɔ ɖi ƒe ɖoɖonu la. Zebra 7 hã trɔa eƒe database tso format v28 yi v29 le eƒe ŋgɔgblẽ gbãtɔ me, evɔ mehiã sync yeye o, gake Zebra 6.x mate ŋu axlẽ v29 o, eye ne ètrɔ yi version xoxo la, ekema esesia wò sync blibo. Ɖo `state/v28` directory ƒe copy le upgrade hafi. Kpɔ [Zebra releases](https://github.com/ZcashFoundation/zebra/releases) be nànya version si wòle fifia.

## Nu si ɣaɣla dzesi ŋɔŋlɔ blibo wɔna

ɣaɣla dzesi ŋɔŋlɔ blibo ƒoa blockchain ƒe copy blibo, eye wòna wò nɔnɔme le protocol ƒe dɔwɔwɔwo me. Wòle gaɖoɖo ɣesiaɣi siwo wɔ tso genesis va se ɖe egbea ƒe nyateƒe blibo, ale wòate ŋu akpɔ gaɖoɖo yeye kple gaɖoɖowo ƒuƒoƒe siwo wotsɔna ɖe eŋu la ƒe nyateƒe.

## Dɔwɔnu siwo le

### Zebra

Zebra nye ɣaɣla dzesi ŋɔŋlɔ blibo si wòle ŋutɔ, eye wòate ŋu azã le dɔwɔwɔ me, si Zcash Foundation wɔ, eye woŋlɔe le Rust me. Wòkpɔ gaɖoɖowo ƒuƒoƒe kple gaɖoɖowo ƒe nyateƒe, wòle ha me le peer-to-peer ƒe network me, eye wòna RPC interface na applicationwo.

Gakotoku la nye dɔwɔnu si le eŋu: [Zallet](https://github.com/zcash/zallet) zãa Zebra ɣaɣla dzesi ŋɔŋlɔ, eye wòkpɔ mɔfowo kple nudzɔdzɔwo ŋu. Esia ɖo zcashd te, si ƒo ɣaɣla dzesi ŋɔŋlɔ kple gakotoku ɖe dɔwɔwɔ ɖeka me.

Be wòana gakotoku tsitsiaɖeawo siwo zãa ɣaɣla la dɔ, ɣaɣla dzesi ŋɔŋlɔ la zãa indexer aɖe le egbɔ: [lightwalletd](https://github.com/zcash/lightwalletd) si wòzɔ nyateƒe, alo [Zaino](/zcash-tech/zaino) si yeye wu.

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [The Zebra Book](https://zebra.zfnd.org), le ɖoɖowɔwɔ ƒe mɔfiamewo ta
- [Zebra Full Node](/zcash-tech/zebra-full-node): ɖeɖe ɖe eme ƒe mɔfiamewo, ɖoɖowɔwɔ kple hardware si hiã

### Zakura

Zakura nye ɣaɣla dzesi ŋɔŋlɔ blibo evelia si gbegbɔgblɔ ɖi ƒe nyawo kple dɔwɔwɔ ɖeka, wodo tso Zebra me, eye Valar Group kple Project Tachyon wɔe. Ezia protocol la ƒe seawo ke, eye wòtsɔ sync si wòbɔbɔ wu, gaɖoɖowo ƒuƒoƒe ƒe pruning, kple RPC compatibility layer si wòzã zcashd la kpee. Kpɔ [Zakura Node](/zcash-tech/zakura-node).

### zcashd (wòwɔ dɔ nu)

> **zcashd wòwɔ dɔ nu.** Electric Coin Company [announced the deprecation](https://z.cash/support/zcashd-deprecation/). Ɖeɖe End-of-Support la wòva le 18 July 2026 le gaɖoɖowo ƒuƒoƒe ƒe xexlẽme 3417100 dzi: zcashd 6.20.0 ɣesiaɣi si me ame trɔ asi le o ɖe dɔ me le xexlẽme ma dzi, eye mègatea ŋgɔ azã o, eye software la mewɔ dɔ kple NU6.3 o. Zã Zebra. Ne wòle zcashd `wallet.dat`, zɔ [Migration Guide: zcashd yi zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd nye ɣaɣla dzesi ŋɔŋlɔ blibo gbãtɔ na Zcash, si Electric Coin Company ɖo eye wòkpɔe ŋu, eye wòna applicationwo dɔwɔnuwo le RPC interface dzi. [lightwalletd](https://github.com/zcash/lightwalletd) nye application ƒe kpɔɖeŋu si wodo ɖe ɣaɣla dzesi ŋɔŋlɔ blibo dzi, ale mɔ̃ ƒe ɖoɖoŋlɔla ate ŋu ana gakotoku tsitsiaɖe siwo zãna le telefon me eye wòkpɔ ɣaɣla la, ne womele ɣaɣla dzesi ŋɔŋlɔ la kpɔm nu o. Kpɔɖeŋu: [The zcashd book](https://zcash.github.io/zcash/).

## Nu ka ta wòawɔ wò ŋutɔ tɔ ɣaɣla dzesi ŋɔŋlɔ

- **Network ƒe lɔlɔ̃.** ɣaɣla dzesi ŋɔŋlɔ ɣesiaɣi doa alɔ network ha nuɖo agni, kpena ɖe eŋu be ame siwo le eŋu vɔ̃ mate ŋu adze eŋu o, eye wòna network la nɔ anyi sesẽ le takpekpe vovovowo me. DNS seeders ɖea ɣaɣla dzesi ŋɔŋlɔ siwo wòate ŋu aka ɖe dzi la ƒe list ɖe ŋgɔ, ale gaɖoɖowo ate ŋu adze ɖe network la me.
- **Nyateƒe kpɔkpɔ si me ame bubuwo ƒe akɔnta mele o.** Èkpɔ gaɖoɖo kple gaɖoɖowo ƒuƒoƒe ɣesiaɣi wò ŋutɔ, ale mèzãa ame bubu ƒe dɔwɔnu be wòakpɔ nyateƒe na wò o; esia ɖea ɣaɣla ƒe nuxaxa aɖewo ɖa.
- **Kadodo si le ɣaɣla me.** Wò ŋutɔ tɔ ɣaɣla dzesi ŋɔŋlɔ ate ŋu akado ɖe network la dzi le [Tor](https://zcash.github.io/zcash/user/tor.html), eye amewo bubuwo ate ŋu akpɔ wò ɣaɣla dzesi ŋɔŋlɔ le ɣaɣla me to eƒe .onion gaɖoƒe ƒe dzesi dzi.
- **Nukuku.** Nukula hiã ɣaɣla dzesi ŋɔŋlɔ blibo be woazã nukuku ƒe RPCwo abe `getblocktemplate` kple `getmininginfo` ene. Kpɔ [The Mining Guide](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) alo Community Forum ƒe axa si le [Zcash Miners](https://forum.zcashcommunity.com/c/mining/13) ŋu.
- **Network ƒe nyatakaka.** Platform ƒe kpɔɖeŋuwo: [Zcash Block Explorer](https://mainnet.zcashexplorer.app) kple [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). Àte ŋu akpe hã to testwo wɔwɔ, ɖoɖo nyuiwo ɖoɖo, kple nyatakaka ɖeɖe na eŋu.

## Nu siwo ame wɔna da

- Wòwɔe alo ɖee ɖe eme zcashd eye nèdi be ɣaɣla dzesi ŋɔŋlɔ si wòwɔ dɔ la nanye. zcashd wòɖe asi le dɔwɔwɔ ŋu le deprecation ƒe xexlẽme, eye magate ŋgɔ azã o.
- Wòwɔ ɣaɣla dzesi ŋɔŋlɔ eye nèbu be wò telefon ƒe gakotoku zãa eŋu fifia. Gakotoku tsitsiaɖe la gblɔa nu kple server si woɖo eƒe ɖoɖo ɖe eŋu la, va se ɖe esime nèɖo eƒe ɖoɖo ɖe wò ŋutɔ tɔ dzi. Kpɔ [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).
- Wòzãa `zebrad` ko, eye nèdi be gakotoku tsitsiaɖeawo nakado ɖe eŋu. Ele be ɣaɣla dzesi ŋɔŋlɔ la nɔ indexer aɖe ƒe gbɔ, eye wòate ŋu azã lightwalletd alo [Zaino](/zcash-tech/zaino).
- Nèdi be gakotoku ƒe RPCwo nɔ ɣaɣla dzesi ŋɔŋlɔ la me. Mɔfowo kple nudzɔdzɔwo yi Zallet.

## Axawo siwo kplɔe ɖo

- [Zebra Full Node](/zcash-tech/zebra-full-node) - ɖe ɣaɣla dzesi ŋɔŋlɔ si wòwɔa dɔ la ɖe eme, ɖo eƒe ɖoɖowo, eye nàzãe
- [Zakura Node](/zcash-tech/zakura-node) - ɣaɣla dzesi ŋɔŋlɔ evelia, si wodo tso Zebra me
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - server siwo gakotoku tsitsiaɖeawo bia nyatakaka le
- [Zaino](/zcash-tech/zaino) - Rust indexer si wòna gakotoku tsitsiaɖeawo dɔ
- [Zinder](/zcash-tech/zinder) - Zcash Foundation ƒe indexer alpha na Zebra kple Zakura
- [Running Zcash Services on NixOS](/guides/zcash-nixos) - Zebra, Zakura kple indexerwo abe NixOS service siwo ƒe dɔ me ɖo dzesi ene, kple zcash.nix
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) - nu ka ta sync la zɔna ale si wòzɔna

## Nuxexlẽ bubu

- [Support documentation](https://zcash.readthedocs.io/en/latest/)
- [Discord server](https://discord.gg/zcash), alo nàdo go le [X](https://X.com/ZecHub).
