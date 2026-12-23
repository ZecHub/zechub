<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# ɣaɣla dzesi ŋɔŋlɔ blibo [full node]wo

## Nu veviwo le kpɔtɔ me

- Ɣaɣla dzesi ŋɔŋlɔ blibo ɖeka lé Zcash ƒe gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu [blockchain] ƒe kɔpi blibo, eye wòkpɔa gaɖoɖowo ƒuƒoƒe [block] yeyewo kple gaɖoɖo [transaction] yeyewo katã dzi le gbegbɔgblɔ ɖi [consensus] ƒe sewo nu.
- Zebra (`zebrad`) nye ɣaɣla dzesi ŋɔŋlɔ [node] si wòle be nàda ɖe wò mɔ̃ dzi egbe. Zakura nye nuwɔwɔ evelia si wòɖe le Zebra me.
- Wotsi zcashd ƒe ŋudɔwɔwɔ nu. Wò ƒe End-of-Support tɔtrɔ va ɖo gaɖoɖowo ƒuƒoƒe ƒe dzidzeƒe 3417100 dzi le 18 July 2026, eye ɣaɣla dzesi ŋɔŋlɔ mawo megãdzɔa o.
- Ɣaɣla dzesi ŋɔŋlɔ kple gakotoku [wallet] nye dɔwɔɖoɖo eve vovovo fifia. [Zallet](https://github.com/zcash/zallet) zãa ɣaɣla dzesi ŋɔŋlɔ eye wòléa xɔlɔ̃wo ɖe asi.
- Ne èɖoa wò ŋutɔ wò ɣaɣla dzesi ŋɔŋlɔ la, àte ŋu akpɔ nuwo ŋutɔ eye menɔ be nàka ɖe ame bubu ƒe server ŋu o.


## Ƒeɖeɣiwo kple mɔ̃ ƒe sewo trɔtrɔ [network upgrade]

Da **ɣeɖeɣi yeyetɔ kekeake** ɖe wò mɔ̃ dzi tso dɔwɔɖoɖo la ƒe GitHub ƒeɖeɣiwo ƒe axa dzi. Zebra kple Zakura ƒeɖeɣiwo nɔa anyi le Mainnet dzi le End-of-Support gaɖoɖowo ƒuƒoƒe ƒe dzidzeƒe si wowɔ ɖe eme ŋu (zi geɖe la, kwasiɖa ʋɛ aɖewo ko le ƒeɖeɣi la megbe), eya ta ƒeɖeɣi ƒe xexlẽme si wòŋlɔ tso mɔfiame aɖe me la vaa zãa ɣeyiɣi.

- [Zebra ƒeɖeɣiwo](https://github.com/ZcashFoundation/zebra/releases)
- [Zakura ƒeɖeɣiwo](https://github.com/zakura-core/zakura/releases)

> **NU8 ƒe mɔ̃ ƒe sewo trɔtrɔ**  
> NU8 adze egɔme le Mainnet dzi le gaɖoɖowo ƒuƒoƒe **3,685,000** dzi (anɔ abe 03:22 UTC le 17 December 2026 ene).  
> - Zebra 8.0.0 kple siwo le emegbe doa alɔe. Le Mainnet dzi la, ele be ɣaɣla dzesi ŋɔŋlɔwo nazã ƒeɖeɣi si doa NU8 alɔe be woate ŋu adze gbegbɔgblɔ ɖi ƒe ɖoɖonu la yome le dzidzeƒe ma megbe.  
> - Zakura 1.10.0 kple siwo le emegbe doa alɔe.  
>  
> NU8 tsɔ V7 gaɖoɖowo kple nuwo ƒe ʋuʋuɖi [transparent] fexexe [payment] siwo te ŋu tsi tre ɖe quantum ɣeyiɣi megbe ƒe afɔku ŋu kpe ɖe eŋu (Bonsai asidede agbalẽ te [signature]wo). Woate ŋu aɖe ga siwo xoxo le Sapling me ado go kokoko, gake ga yeyewo mate ŋu ayi Sapling gaƒuƒoƒo [pool] la me o.  
>  
> **Database (Zebra):** Ne Zebra 8.0.0 dze egɔme zi gbãtɔ la, etrɔa nɔnɔme ƒe database la tso v29 me yi v30 me (mehiã be nàwɔ sync le gɔmedzedze o). Trɔtrɔ sia yi ɖeka ko — ƒeɖeɣi xoxowo mate ŋu axlẽ v30 o. Wɔ `state/v29` ƒe kɔpi ɖoɖi (le cache directory la godo) hafi nàwɔ trɔtrɔ la. Ne ètrɔ tẽe tso Zebra 6.x me la, ele be nàwɔ sync blibo le gɔmedzedze.  
>  
> Kpɔ ƒeɖeɣiwo ƒe axawo le etame hã be nànya ƒeɖeɣi si le tẽ fifia kple End-of-Support ƒe ŋkeke bubu aɖewo.

## Gɔmeɖeɖe vevitɔ

Ɣaɣla dzesi ŋɔŋlɔ blibo nye software si ƒoa cryptocurrency aɖe ƒe gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu blibo, eye esala mɔ na wò be nàzã protocol la ƒe ŋusẽwo.

Eléa gaɖoɖo ɖesiaɖe si wɔ tso gɔmedzedze ƒe gaɖoɖowo ƒuƒoƒe la me ƒe nuŋlɔɖi blibo, eya ta ete ŋu kpɔa ɖe edzi be gaɖoɖowo kple gaɖoɖowo ƒuƒoƒewo siwo wokpena ɖe gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu la ŋu le se nu.

## Ɣaɣla dzesi ŋɔŋlɔ ƒe nuwɔwɔwo

### Zebra

Zebra nye Zcash ƒe protocol ƒe ɣaɣla dzesi ŋɔŋlɔ blibo ƒe nuwɔwɔ si le eɖokui si, eye woate ŋu azãe le dɔ me. Zcash Foundation wɔe eye woŋlɔe le Rust me. Esi wotsi zcashd ƒe ŋudɔwɔwɔ nu ta, Zebra (`zebrad`) nye ɣaɣla dzesi ŋɔŋlɔ blibo si woɖea fia na nuɖoɖo yeyewo.

Zebra kpɔa gaɖoɖowo ƒuƒoƒewo kple gaɖoɖowo ŋutɔ, wòɖea asi le peer-to-peer mɔ̃ la me, eye wònaa RPC interface na applicationwo. Gakotoku la nye akpa vovovo: [Zallet](https://github.com/zcash/zallet) zãa Zebra ƒe ɣaɣla dzesi ŋɔŋlɔ eye wòkpɔa xɔlɔ̃wo kple ga siwo le eme dzi. Esia va ɖe zcashd teƒe; eya la ƒu ɣaɣla dzesi ŋɔŋlɔ kple gakotoku la ƒu ɖe dɔwɔwɔ ɖeka me.

Be ɣaɣla gakotoku sɛgbɛwo nate ŋu azã ɣaɣla dzesi ŋɔŋlɔ la, indexer aɖe nɔa egbɔ, ne eƒe xoxo [lightwalletd](https://github.com/zcash/lightwalletd) alo eƒe yeyetɔ [Zaino](/zcash-tech/zaino).

[GitHub](https://github.com/ZcashFoundation/zebra/)  
[Zebra ƒe agbalẽ](https://zebra.zfnd.org)  
[Zebra ƒe ɣaɣla dzesi ŋɔŋlɔ blibo](/zcash-tech/zebra-full-node) — ɖoɖo ɖe mɔ̃ dzi ƒe afɔɖeɖewo, ɖoɖoɖiwo, kple hardware si hiã

### Zakura

Zakura nye gbegbɔgblɔ ɖi ƒe sewo kple sɔsɔ̃ ƒe ɣaɣla dzesi ŋɔŋlɔ blibo evelia, si woɖe tso Zebra me, eye Valar Group kple Project Tachyon wɔe. Edzea protocol la ƒe se ɖekawo yome eye wòkpena sync kabakaba, gaɖoɖowo ƒuƒoƒe xoxowo ɖeɖe ɖa, kple zcashd ƒe RPC sɔsɔ̃ ƒe akpa ɖe eŋu. Kpɔ [Zakura ƒe ɣaɣla dzesi ŋɔŋlɔ](/zcash-tech/zakura-node).

### zcashd (wotsi eƒe ŋudɔwɔwɔ nu)

> **Nyatakaka:** Wotsi zcashd ƒe ŋudɔwɔwɔ nu. Electric Coin Company [ɖe gbeƒã be woagblẽe ɖi](https://z.cash/support/zcashd-deprecation/), eye End-of-Support ƒe tɔtrɔ si wɔa ɖokui va ɖo gaɖoɖowo ƒuƒoƒe ƒe dzidzeƒe 3417100 dzi le 18 July 2026 — zcashd 6.20.0 ƒe ɣaɣla dzesi ŋɔŋlɔ ɖesiaɖe si wometrɔ o la tsi le dzidzeƒe ma dzi eye wòmegãdzɔa o. Software la medo NU6.3 alɔ o. Zã Zebra. Ne èlé zcashd ƒe `wallet.dat` la, dze [Trɔtrɔ ƒe mɔfiame: Tso zcashd yi zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) yome.

zcashd nye Zcash ƒe ɣaɣla dzesi ŋɔŋlɔ blibo ƒe nuwɔwɔ gbãtɔ, si Electric Coin Company wɔ eye wòkpɔ edzi. Womate ŋu azãe le mainnet dzi azɔ o.

[zcashd ƒe agbalẽ](https://zcash.github.io/zcash/) (xoxo)  
[RPC ƒe nuŋlɔɖi](https://zcash.github.io/rpc/) (xoxo)

## Nu siwo dzɔna le dɔwɔwɔ me

### Mɔ̃ la

Ne èzãa ɣaɣla dzesi ŋɔŋlɔ blibo la, èkpena ɖe Zcash ƒe mɔ̃ la ŋu be wòasẽ ŋu to eƒe ha nuɖo agni [decentralized] nɔnɔme la me. Esia kpena ɖe eŋu be wòatsi tre ɖe ame vɔ̃wo ƒe ɖuɖu ŋu eye wòana mɔ̃ la nanɔ ŋusẽ me ɖe tɔtrɔ aɖewo ŋu.

DNS seederwo ɖea ɣaɣla dzesi ŋɔŋlɔ bubu siwo dzi woate ŋu aka la ƒe ŋkɔwo ɖe go. Zcash Foundation ƒe seederwo zãa [Zeeder](https://github.com/ZcashFoundation/zeeder), DNS seeder si woŋlɔ le Rust me eye wòva ɖe dnsseeder si wowɔ le CoreDNS dzi la teƒe. Woɖea eƒe imagewo ɖe go le `zfnd/zeeder` ŋkɔ te; wonɔ `zfnd/dnsseeder` ŋkɔ xoxoa ɖe ɖa.

### Mɔ̃ la ƒe xexlẽmewo

Platform aɖewo siwo naa mɔ be nàkpɔ Zcash ƒe mɔ̃ la ƒe nyatakakawo:

- [ZecHub ƒe ɖoɖowo ƒuƒopé](https://zechub.wiki/dashboard) [dashboard]
- [ZecHub ƒe ɖoɖonu [chain] ƒe xexlẽmewo](https://zechub.wiki/chain-stats)
- [ZEC Stats](https://zecstats.com/)
- [Coin Metrics ƒe mɔ̃ la ƒe nyatakakawo](https://docs.coinmetrics.io/network-data/network-data-overview)

Àte ŋu akpe ɖe eŋu hã to dodokpɔwɔwɔ, nyawo ɖo ɖe ŋgɔ, alo dzidzeme ƒe xexlẽmewo nana me.

### Nukuku [mining]

Nukula [miner]wo hiã ɣaɣla dzesi ŋɔŋlɔ blibo be woate ŋu akpɔ nukuku ŋu RPCwo abe `getblocktemplate` kple `getmininginfo` ene.

Xlẽ [Nukuku ƒe mɔfiame](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) alo ge ɖe [Zcash Nukulawo](https://forum.zcashcommunity.com/c/mining/13) ƒe forum ƒe akpa me.

### Ɣaɣla [privacy]

Ne èzãa ɣaɣla dzesi ŋɔŋlɔ blibo la, àte ŋu akpɔ gaɖoɖowo kple gaɖoɖowo ƒuƒoƒewo katã ŋutɔ le Zcash ƒe mɔ̃ la dzi, eye àƒo asa na ɣaɣla ƒe afɔku aɖewo siwo kple ame bubuwo ƒe dɔwɔƒewo sɔ̃.

Àte ŋu atsɔ [Tor](https://zcash.github.io/zcash/user/tor.html) hã ade mɔ̃ la me, eye esia ana ame bubuwo nate ŋu aɖo wò ɣaɣla dzesi ŋɔŋlɔ gbɔ le eƒe `.onion` gaɖoƒe ƒe dzesi [address] dzi.

## Vodadawo si wowɔna zi geɖe

- zcashd tutu tso mɔfiame xoxowo me eye nàkpɔ mɔ be ɣaɣla dzesi ŋɔŋlɔ la awɔ dɔ. Program mawo tɔa le dzidzeƒe si woɖe gbeƒã be woagblẽ wo ɖi la dzi.
- Ɣaɣla dzesi ŋɔŋlɔ zãzã eye nàbu be wò mobile gakotoku zãa eya fifia. Gakotoku sɛgbɛ la yi edzi ƒoa nu kple server si wòɖo ɖe eŋu va se ɖe esime nàfia wò ŋutɔ wò server e. Kpɔ [Gakotoku sɛgbɛ ƒe ɣaɣla dzesi ŋɔŋlɔwo](/zcash-tech/lightwallet-nodes).
- `zebrad` ɖeɖe ko zãzã eye nàkpɔ mɔ be gakotoku sɛgbɛwo akɔ ɖe eŋu. Ɣaɣla dzesi ŋɔŋlɔ la hiã indexer le egbɔ, ne lightwalletd alo [Zaino](/zcash-tech/zaino).
- Gakotoku ƒe RPCwo didi le ɣaɣla dzesi ŋɔŋlɔ la dzi. Xɔlɔ̃wo kple ga siwo le eme va nɔ Zallet gbɔ.

## Mɔfiame siwo sɔ̃

**Ɖoɖo kple eƒe nɔnɔme vovovowo**
- [Zebra ƒe ɣaɣla dzesi ŋɔŋlɔ blibo](/zcash-tech/zebra-full-node) — da ɣaɣla dzesi ŋɔŋlɔ si woɖea fia la ɖe wò mɔ̃ dzi, ɖoe, eye zãe
- [Zã ɣaɣla dzesi ŋɔŋlɔ blibo le Raspberry Pi 4 dzi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Zebra ƒe ɣaɣla dzesi ŋɔŋlɔ blibo si wòle ŋusẽ me](/guides/hardened-zebrad) — systemd sandboxing
- [Z3 Stack](/zcash-tech/z3-stack) — Zebra + Zallet siwo woƒu ɖe paket me (+ Zaino ne èdi)
- [Zcash ƒe dɔwɔƒewo zãzã le NixOS dzi](/guides/zcash-nixos)
- [Zakura ƒe ɣaɣla dzesi ŋɔŋlɔ](/zcash-tech/zakura-node)

**Trɔtrɔ kple dɔwɔwɔ**
- [Trɔtrɔ ƒe mɔfiame: Tso zcashd yi zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Dɔwɔwɔ ƒe mɔfiame: Zcash ƒe ɣaɣla dzesi ŋɔŋlɔ RPC kple gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu ƒe nyatakakawo ɖoɖo ɖe nɔƒe](/guides/zcash-node-rpc-and-indexing)
- [Zcash Stack](/guides/zcash-stack) — Kubernetes / Docker Compose ƒe ɖoɖoɖeɣiwo

**Akpa siwo sɔ̃**
- [Gakotoku sɛgbɛ ƒe ɣaɣla dzesi ŋɔŋlɔwo](/zcash-tech/lightwallet-nodes)
- [Zaino](/zcash-tech/zaino)
- [Zinder](/zcash-tech/zinder)
- [Zallet](/zcash-tech/zallet)
- [Zcash ƒe gakotoku sync wɔwɔ](/zcash-tech/zcash-wallet-syncing)
- [Zcash ƒe nukuku mɔfiame](/using-zcash/zcash-mining-guide)

## Nusɔsrɔ̃ bubu

- [Kpekpeɖeŋu ƒe nuŋlɔɖi](https://zcash.readthedocs.io/en/latest/)
- [Discord ƒe server](https://discord.gg/zcash)
- [X](https://x.com/ZecHub)
