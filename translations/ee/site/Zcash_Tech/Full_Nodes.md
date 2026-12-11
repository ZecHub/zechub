<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# ɣaɣla dzesi ŋɔŋlɔ blibo

ɣaɣla dzesi ŋɔŋlɔ blibo la dzra Zcash gaɖoɖowo ƒe ɖoɖonu la ƒe kopi blibo, eye wòle gaɖoɖowo ƒuƒoƒe yeye sia gaɖoɖo sia ɖomedzo gbegbɔgblɔ ɖi ƒe sewo kple. Ne èwɔ wò ŋutɔ tɔ, èle ɖoɖonu la me dzesiwo dzem wò ŋutɔ, eye mèle ame bubu ƒe server dzi kaka o.

## Le kpɔɖeŋu me

<FaqGlance items='[{"label":"Zebra · Recommended","text":"Zcash Foundation, woŋlɔe le Rust me. Mɔ̃ bubu si wòɖo ɖeɖe. Gakotoku la le eme o (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Alternative","text":"Valar Group kple Project Tachyon. Ɖoɖonu si le gbegbɔgblɔ ɖi me kple Zebra, gakotoku la le eme o.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Retired","text":"Electric Coin Company. Mɔ̃ si wowɔ gbãtɔ, eye gakotoku la le eme. Woɖe nuŋlɔe ɖa le 18 July 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Esi wòle be nàzã:** Ɖe Zebra (`zebrad`) ɖe egbɔ egbea. zcashd me li o: eƒe End-of-Support ƒe nuɖeɖe va le 18 July 2026 le gaɖoɖowo ƒuƒoƒe ƒe ƒexlẽdzesi 3417100, eye mɔ̃ siawo megate ŋgɔ azã o. Mɔ̃ la kple gakotoku la nye program eve, eye Zallet zãa mɔ̃ la, eye wòde gaɖeɖewo ɖo.

## Ɖoɖoɖo kple nuhiãwo

| | Zebra | Zakura |
|---|---|---|
| **Wòɖoɖo yeye** | 7.0.0 (30 Oct 2026) | 1.8.3 (5 Nov 2026) |
| **Ɖoɖoɖo gbãtɔ** | Le genesis, ŋdiɣiwo 20 ɣeyiɣi, le Zakura ƒe ŋutɔ ƒe nyatakakadzraɖo nu | Ɖoɖoɖo 5x kabakaba wu, le Zakura nu |
| **Ɖoɖoɖo kabakaba** | Ame aɖeke o | Ɖoɖonu ƒe snapshot: archive la le ŋdiɣiwo 37 ɣeyiɣi, pruned la le ŋdiɣi 2 me o |
| **Disk (mainnet)** | Ŋdiɣiwo 300 GB, eye wòle tsɔtsɔ ge | Ŋdiɣiwo 11 GB kple pruned snapshot |
| **Hardware** | Core 4, RAM 16 GB wòle be wòakpɔ (minimum core 2, RAM 4 GB) | Kpɔ [download guide](https://zakura.com/download/) |
| **Ports** | mainnet 8233, testnet 18233 | Protocol ports siawo ko |
| **Kpeɖeŋu bubu** | [Zebra Full Node](/zcash-tech/zebra-full-node) | [Zakura Node](/zcash-tech/zakura-node) |

Zakura ƒe ɖoɖoɖo ƒe ŋkeke kple snapshot ƒe ɣeyiɣiwo nye project la ƒe ŋutɔ ƒe nɔnɔmetata, menye test si ame bubu wɔ o.

> **NU7 ƒe upgrade:** NU7 zɔ dɔ le mainnet le November 6, 2026 le gaɖoɖowo ƒuƒoƒe ƒe ƒexlẽdzesi 3,543,405, eye Zebra 7.0.0 kplɔe. Mainnet mɔ̃wo wòle be woazã version si kplɔ NU7, be woate ŋu akplɔ gbegbɔgblɔ ɖi ƒe ɖoɖonu la. Zebra 7 hã tsɔ database la tso format v28 yi v29 le nuŋɔŋlɔ gbãtɔ me, menye be wòagaɖo ɖoɖo la tso gɔmedzedze o, gake Zebra 6.x mate ŋu axlẽ v29 o, eye ne ètrɔ yi ɖe mɔxexe si tsã la, ekema èle be nàɖo ɖoɖo la tso gɔmedzedze. Ɖo `state/v28` directory la ƒe kopi tsã hafi nàwɔ upgrade. Kpɔ [Zebra releases](https://github.com/ZcashFoundation/zebra/releases) be nànya version si le fifia.

## Nu si ɣaɣla dzesi ŋɔŋlɔ blibo wɔna

ɣaɣla dzesi ŋɔŋlɔ blibo zãa gaɖoɖowo ƒe ɖoɖonu ƒe kopi blibo, eye wòna nàte ŋu azã protocol la ƒe nɔnɔmewo. Wòwɔ gaɖoɖo ɖesiaɖe ƒe nyatakaka blibo tso genesis, ale be wòate ŋu akpɔ gaɖoɖo yeye kple gaɖoɖowo ƒuƒoƒe ƒe nyateƒe, esi woŋlɔ wo ɖe ɖoɖonu la dzi.

## Mɔ̃ ŋutɔŋutɔwo

### Zebra

Zebra nye ɣaɣla dzesi ŋɔŋlɔ blibo si wòɖo ɖeɖe, si wɔna dɔ le production me, eye Zcash Foundatione wòwɔe, woŋlɔe le Rust me. Ekpɔa gaɖoɖowo ƒuƒoƒe kple gaɖoɖo, wòle peer-to-peer ƒe ha me, eye wòɖea RPC interface na applicationwo.

Gakotoku la nye nu bubu: [Zallet](https://github.com/zcash/zallet) zãa Zebra mɔ̃, eye wòɖoa gaɖeɖewo kple gaɖoɖowo ŋu. Esia ɖea zcashd, si tsɔ mɔ̃ la kple gakotoku la ƒo ƒu ɖe dɔwɔwɔ ɖeka me, ɖa.

Be nàdo dɔ na light wallet ɣaɣla, mɔ̃ la zãa indexer si wòle egbɔ: [lightwalletd](https://github.com/zcash/lightwalletd) si wòɖo ɖe ɖoɖo, alo [Zaino](/zcash-tech/zaino) si yeye wu.

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [The Zebra Book](https://zebra.zfnd.org), be nàkpɔ ɖoɖoɖo ƒe nyawo
- [Zebra Full Node](/zcash-tech/zebra-full-node): te ɖeɖe ƒe mɔnu, ɖoɖo kple hardware ƒe nuhiãwo

### Zakura

Zakura nye ɣaɣla dzesi ŋɔŋlɔ blibo evelia si kplɔ gbegbɔgblɔ ɖi, wofi tso Zebra me, eye Valar Group kple Project Tachyone wɔe. Ekplɔ protocol la ƒe seawo dzi, eye wòtsɔ ɖoɖoɖo kabakaba, gaɖoɖowo ƒuƒoƒe ƒe ɖeɖeɖa kple zcashd RPC compatibility layer vɛ. Kpɔ [Zakura Node](/zcash-tech/zakura-node).

### zcashd (wogblẽe)

> **zcashd wogblẽe.** Electric Coin Company [announced the deprecation](https://z.cash/support/zcashd-deprecation/). End-of-Support ƒe dɔwɔwɔ ƒe nuɖeɖe va le 18 July 2026 le gaɖoɖowo ƒuƒoƒe ƒe ƒexlẽdzesi 3417100: zcashd 6.20.0 mɔ̃ siwo mewɔ tɔtrɔ aɖeke le wo ŋu o la ɖe asi le dɔwɔwɔ ŋu le ƒexlẽdzesi ma, eye womagate ŋgɔ azã o, eye software la mekpɔa NU6.3 o. Zã Zebra. Ne wòle zcashd `wallet.dat`, kpɔ [Migration Guide: zcashd yi zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd nye ɣaɣla dzesi ŋɔŋlɔ blibo si wozã gbãtɔ na Zcash, Electric Coin Companye wɔe eye wòkpɔ eŋu, eye wòɖea eƒe dɔwɔwɔwo na applicationwo to RPC interface dzi. [lightwalletd](https://github.com/zcash/lightwalletd) nye kpɔɖeŋu na application si wowɔ le ɣaɣla dzesi ŋɔŋlɔ blibo dzi, ale be mɔ̃ ƒe ɖoɖoŋlɔla ate ŋu ana light wallet ɣaɣla si zɔna nyuie le mobile dzi, esime womegblɔna kple mɔ̃ la tẽ o. Nyatakaka si woŋlɔ ɖe ŋgɔ: [The zcashd book](https://zcash.github.io/zcash/).

## Nu ka ta nàwɔ wò mɔ̃ ŋutɔ

- **Network ƒe ŋusẽ.** Mɔ̃ ɖesiaɖe kpɔa decentralized ƒe ŋusẽ, kpena ɖe ŋgɔ be ame si wɔ ŋusẽ vɔ̃ meɖu dzi o, eye wòwɔa network la sesẽ be wòakpeɖe nyanyɛ ŋu. DNS seeders ɖea mɔ̃ siwo wòate ŋu axɔ dzi ƒe ŋkɔwo fia, ale be gaɖoɖo ate ŋu atsɔ ɖoɖo yi.
- **Nyateƒe si èkpɔ ŋutɔ.** Èkpɔ gaɖoɖo kple gaɖoɖowo ƒuƒoƒe ɖesiaɖe ŋutɔ, si ɖea ɣaɣla ƒe nyawo aɖewo ɖa si dona ne èzãa ame bubu ƒe dɔwɔƒe be wòakpɔ na wò.
- **Mɔ̃ ƒe kadodo si le ɣaɣla me.** Wò ŋutɔ ƒe mɔ̃ ate ŋu akado network la dzi to [Tor](https://zcash.github.io/zcash/user/tor.html), eye zãla bubuwo ate ŋu akpɔ wò mɔ̃ le ɣaɣla me to eƒe .onion gaɖoƒe ƒe dzesi.
- **Nukuku.** Nukula hiã ɣaɣla dzesi ŋɔŋlɔ blibo na nukuku RPCwo abe `getblocktemplate` kple `getmininginfo` ene. Kpɔ [The Mining Guide](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) alo Community Forum ƒe axa si le [Zcash Miners](https://forum.zcashcommunity.com/c/mining/13) ŋu.
- **Network ƒe nyatakaka.** Platform kpɔɖeŋuwo: [Zcash Block Explorer](https://mainnet.zcashexplorer.app) kple [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). Àte ŋu akpe ɖe eŋu hã to test wowo, tɔtrɔ ƒe ɖoɖo bɔbɔe wɔwɔ kple metrics naɖeɖe ŋu.

## Nu siwo wowɔna vɔ̃

- Wòwɔa alo èɖea zcashd ɖe afɔ, eye èbu be mɔ̃ si wɔa dɔ la adze. zcashd ɖe asi le dɔwɔwɔ ŋu le deprecation ƒe ƒexlẽdzesi, eye megate ŋgɔ azã o.
- Èzãa mɔ̃, eye èbu be wò mobile wallet zãa mɔ̃ ma fifia. Light wallet la gblɔa kple server si woɖo eŋu le ɣeyiɣi me, va se ɖe esime èɖo eŋu na wò ŋutɔ tɔ. Kpɔ [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).
- Èzãa `zebrad` ko, eye èbu be light wallet ate ŋu akado eŋu. Wòle be indexer anɔ mɔ̃ la gbɔ, alo lightwalletd alo [Zaino](/zcash-tech/zaino).
- Èdi wallet RPCwo le mɔ̃ la me. Gaɖeɖewo kple gaɖoɖowo yi Zallet.

## Nyatakaka siwo sɔ kple esia

- [Zebra Full Node](/zcash-tech/zebra-full-node) - te mɔ̃ si wodea ɖe asi, ɖo eŋu, eye zãe
- [Zakura Node](/zcash-tech/zakura-node) - mɔ̃ ŋutɔŋutɔ evelia, wofi tso Zebra me
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - server siwo light wallet bua nyatakaka le
- [Zaino](/zcash-tech/zaino) - Rust indexer si doa dɔ na light wallet
- [Zinder](/zcash-tech/zinder) - Zcash Foundation ƒe alpha indexer na Zebra kple Zakura
- [Running Zcash Services on NixOS](/guides/zcash-nixos) - Zebra, Zakura kple indexerwo abe NixOS ƒe dɔwɔƒe siwo wode ɖe sandbox me ene, kple zcash.nix
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) - nu ka ta ɖoɖoɖo le ale si wònɔ ene

## Nusrɔ̃ bubu

- [Support documentation](https://zcash.readthedocs.io/en/latest/)
- [Discord server](https://discord.gg/zcash), alo do gbe ɖe [X](https://X.com/ZecHub) dzi
