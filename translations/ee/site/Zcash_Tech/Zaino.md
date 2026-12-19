<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zaino.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zaino Ŋɔŋlɔɖoɖonu

## Nyatakakaa

* **Zebra** Léa ƒe Zcash ɖoɖonu.
* **Zaino** Ɖoa Zebra ƒe ɖoɖonu nyatakaka ɖe eme eye wòna API si klientowo ate ŋu azã.
* **Zallet** Nye gakotoku ƒe akpa le Z3 stack me. Le Z3 ƒe ɖoɖo si wòle na ŋgɔ la, Zallet kɔa nu tso Zebra gbɔ tẽtẽ, eye mehiã be wòazã Zaino ƒe dɔwɔƒe si le anyi ɖe eŋu o.
* Zaino ƒe dɔwɔƒe si le anyi ɖe eŋu la wɔa dɔ ne dɔwɔla hiã lightwalletd-compatible gRPC endpoint, JSON-RPC proxy, alo mɔ̃ siwo light walletwo, exploro, ga suewo nanaƒe kple dɔwɔƒe bubuwo azã.
* Zaino tsɔ Ironwood (NU6.3) kpekpeɖeŋu kpe ɖe version 0.6.0 ŋu. Woŋlɔ NU7 ɖe eƒe release ƒe nyatakakawo me o, eye wòle be nàkpɔ release si nye yeyee wu hafi nàzãe.

## Nyatakaka Siwo Wòle Be Wònya

Zaino nye Rust ŋɔŋlɔɖoɖonu si le Zcash blockchain ŋu. Ekɔa ɖoɖonu ƒe nyatakaka tso Zebra ɣaɣla dzesi ŋɔŋlɔ blibo gbɔ. Ena nyatakaka siwo gakotokuwɔlawo, exploro, ga suewo nanaƒe kple dɔwɔƒe bubuwo hiã, eye megblɔna be Zebra nawo ɖe asi na ŋɔŋlɔɖoɖonu sia ƒe ŋusẽ ɖe klientowo ŋu o.

### Nu Siwo Zaino Wɔna

Zaino le Zebra kple klient ƒe software dome. Zebra nye gbegbɔgblɔ ɖi ƒe dzesi: etsoa nu, léa nu ƒe nyateƒe me, eye kplɔa Zcash blockchain ɖo. Zaino zãa Zebra abe ɖoɖonu ƒe nyatakaka ƒe mɔxenu ene, eye eɖoa nyatakaka siwo woɖo ɖe eme, siwo klient ƒe applikaɖewo ate ŋu abia bɔbɔe.

Esia ma dɔ wɔwɔ ƒe ŋkeke eve me:

| Akpa | Dɔ |
|:--|:--|
| Zebra | ɣaɣla dzesi ŋɔŋlɔ blibo kple nyateƒe ɖemɔla |
| Zaino | Ŋɔŋlɔɖoɖonu kple API dɔwɔƒe si klientowo ate ŋu azã |
| Zallet | Gakotoku dɔwɔƒe |
| lightwalletd | Light wallet ƒe server xoxo si Zaino wɔ ɖoɖo be wòaxɔ teƒe alo awɔ dɔ kpli e |

Zaino naa dɔwɔwɔ na light clientwo, full clientwo alo gakotokuwɔlawo, kple gaɖoɖowo ƒe exploro. Ena mɔ be woakpɔ ɖoɖonu si woɖo nu vɔ, ɖoɖonu si nye nyateƒe siwo katã menɔ te anyi o ƒe ŋgɔgbe, kple mempool ƒe nyatakaka si Zebra le asi.

### Ale Si Eƒoa Akpa Le Zcash Stack Si Wòle Fifia Me

Z3 stack si wòle fifia la ɖo anyi ɖe Zebra, Zallet, kple Zaino si mewɔna ɖe ɖoɖo me o ŋu.

Le Z3 ƒe ɖoɖo si wòle na ŋgɔ la, Zebra kple Zallet zɔa dɔ ɖe ɖokuiwo ŋu. Zallet ɖoa Zaino ƒe ŋɔŋlɔɖoɖonu ƒe dɔwɔɖoɖowo ɖe eme, eye wòkɔa nu tso Zebra ƒe JSON-RPC gbɔ, eyata dɔwɔla si le gakotoku stack si le eƒe teƒe ko wɔm la mehiã be wòazã Zaino ƒe dɔwɔƒe si le anyi ɖe eŋu o. Kpɔ [Z3 Stack](/zcash-tech/z3-stack) kple [Zallet](/zcash-tech/zallet).

Woŋlɔ Zaino ɖe eme ne dɔwɔla di be yeana dɔwɔwɔ na klient siwo le xɔ me. Le Z3 me la, ewɔa dɔ le `indexer` Compose profile ƒe megbe eye wòtsɔ esiwo kpe ɖe eŋu vɛ:

* gRPC endpoint si le lightwalletd-compatible, na light wallet klientwo
* JSON-RPC proxy na exploro, ga suewo nanaƒe kple dɔwɔƒe bubuwo ƒe backend
* ŋɔŋlɔɖoɖonu ƒe database si meɖo ɖe Zebra ƒe ɖoɖonu ƒe teƒe o

Esia na Zaino wòle vevie ŋutɔ na gakotoku backend, dɔwɔla siwo le mɔ̃ siwo amewo katã ate ŋu azã la ŋu, exploro, ga suewo nanaƒe, kple mɔ̃ ƒe ɖoɖoŋlɔlawo siwo le dɔwɔƒe siwo hiã Zcash ɖoɖonu ƒe nyatakaka si woɖo ɖe eme la ƒe dzodzro wɔm.

### Release ƒe nɔnɔme

Zaino ƒe ha la ɖea release ƒe nyatakakawo ɖe [Zcash Community Forum](https://forum.zcashcommunity.com/t/zainod-release-announcements/55845) dzi. Esiwo le ŋɔŋlɔɖoɖonu mɔ̃ ƒe sewo trɔtrɔ ŋu la:

| Version | Ɣleti kple ŋkeke | Trɔtrɔ si wòle vevie |
|---|---|---|
| 0.4.0 | June 18, 2026 | NU6.2 kpekpeɖeŋu, si woɖe fia be eƒe nɔnɔme ɖo lightwalletd ŋu |
| 0.6.0 | July 13, 2026 | Ironwood (NU6.3) kpekpeɖeŋu blibo, si wòtsɔ Zebra 6.0.0 wɔ. Dɔwɔlawo hiã be woatrɔ mɔ̃wo hafi gaɖoɖowo ƒe 3,428,143 |
| 0.8.0 | August 14, 2026 | Mempool mɔ̃ ƒe trɔtrɔ kple nuwɔna siwo le vɔ̃ɖiɖi ɖeɖe ŋu |

Nyatakaka siwo katã woɖe fia la meɖo NU7 ŋu o. Kpɔ release si nye yeyee wu le GitHub hafi nàzã Zaino le mɔ̃ ƒe sewo trɔtrɔ me.

## Zaino kple lightwalletd

[lightwalletd](/zcash-tech/lightwallet-nodes) nye light wallet server si wodo ŋgɔ. Zaino nye Rust-based mɔ yeye si wòaxɔ eƒe teƒe. Eƒe taɖodzinu nye be yeana API siwo ate ŋu awɔ dɔ kple esiwo xoxo le esiwo ate ŋu, ale be gakotokuwɔlawo kple dɔwɔƒe ate ŋu atrɔ mɔ bɔbɔe, ne womeɖoe be woagbugbɔ wo katã awɔ o hã.

Esia mele fia be ɖoɖo siwo katã wɔ le lightwalletd me la trɔ yi Zaino gbɔ xoxo o. Dɔwɔlaawo ele be woabu Zaino abe current Zebra-based stack ƒe akpa ene, eye woakpɔ project ƒe nyatakakawo, releasewo kple service dashboardwo yeye la hafi woatia nu si woazã.

## Nɔnɔme / Kpɔɖeŋu

Bu Zcash blockchain abe ledger ƒe agbalẽ aɖe ƒe archive gã aɖe ene.

Zebra nye agbalẽdzraɖola. Exɔa agbalẽ yeye ɖesiaɖe, léa eƒe nyateƒe me be yeakpɔe ɖa, eye wòɖoa e ɖe teƒe si wòle.

Zaino nye nyatakakagbeƒe si le archive ƒe ŋgɔ. Ekplɔa nyatakaka siwo Zebra ɖo ɖe teƒe, wòwɔa nyatakaka ƒe agbale siwo ame ate ŋu adzro nu le wo me kaba, eye wòɖoa ɖoɖo na amewo kaba. Light walletwo, exploro kple ga suewo nanaƒe vaa nyatakakagbeƒe sia gbɔ kple biabiawo abe "Nu ka le gaɖoɖowo ƒuƒoƒe sia me?" alo "Gaɖoɖowo kawoe le mɔ kpɔm le mempool me?" Nyatakakagbeƒe la meɖoa ta na amewo be agbalẽ ɖeka nye nyateƒe o. Agbalẽdzraɖola lae wɔa dɔ ma.

Zallet, le Z3 ƒe ɖoɖo si wòle na ŋgɔ me la, wɔa dɔ le xɔ ma ke me, eye wòyina agbalẽdzraɖola gbɔ tẽtẽ. Mehiã nyatakakagbeƒe la o.

### Nɔnɔmeɖeɖe aɖewo siwo ɖea ale si Zaino wɔa dɔ fia

#### Zaino ƒe Dɔwɔwɔ Ƒe Tɔtrɔ

![Zaino Internal Architecture](/content-images/image-2025-01-02-190143429-3f3cc78fa5.webp)

#### Zaino Ƒe Dɔwɔƒe Si Wòle Dzi Ƒe Tɔtrɔ

![Zebra Live Service Architecture](/content-images/image-2025-01-02-190349017-892cb409ea.webp)

#### Zaino Ƒe Mɔ̃ Tɔtrɔ

![Zaino System Architecture](/content-images/image-2025-01-02-190448037-1e4e675ccb.webp)

## Nyatakaka Si De Dɔ Me

### Dɔwɔla Ƒe Nyatakakawo

Mɔ si ŋu wòle bɔbɔe eye wòɖo dɔwɔƒe ɖe anyi nyateƒe la nye Z3 repository. Z3 tsɔ Zaino vɛ abe dɔwɔƒe si mewɔna ɖe ɖoɖo me o ene:

```bash
docker compose --env-file .env.<network> --profile indexer up -d
```

Wɔ Z3 ƒe ɖoɖo si woazã zi geɖe la gbã, eye lɔ̃ be Zebra nakɔ nu ɖe eme hafi nàdze dɔwɔƒe siwo ɖoa eŋu la gɔme le mainnet alo testnet dzi.

Zaino naa dɔwɔwɔ ƒe mɔ ve eve siwo zãa internet. gRPC dɔwɔƒe la nye API si lightwalletwo zãna. JSON-RPC dɔwɔƒe la woɖo be woazãe le loopback alo xexeme si me dɔwɔla siwo woɖo ta la koe ate ŋu akpɔ, negbe be mɔ bubu aɖe de ɖe eŋu vevie. Mèɖe JSON-RPC endpoint si me womeɖo ŋu ɖo alo si me dɔwɔwɔ ƒe nyatakaka le ɣaɣla me o la ɖe internet ƒe ŋgɔ o.

## Vodadawo Siwo Wona Zi Geɖe

**Bubu be Zaino nye ɣaɣla dzesi ŋɔŋlɔ blibo.** Zaino menye nyateƒe ɖemɔla o. Zebra léa ɖoɖonu ƒe nyateƒe me; Zaino ɖoa nyatakaka si tso Zebra gbɔ ɖe eme.

**Bu be Z3 ɖoɖo ɖe anyi sia sia hiã Zaino si le anyi ɖe eŋu.** Zallet ate ŋu akɔ nu tso Zebra gbɔ tẽtẽ le Z3 stack si wòle na ŋgɔ la me. Dze Zaino gɔme ne ehia be nàzã ŋɔŋlɔɖoɖonu ƒe dɔwɔƒe si le anyi ɖe eŋu na klient siwo le xɔ me.

**Tsɔ ɖoɖo siwo wòle na ŋgɔ ko na abe nu siwo ɖo dɔwɔƒe me xoxo ene.** Zaino README la ɖea gRPC kple JSON-RPC kpekpeɖeŋu fia abe nu si wòle be woawɔ ene. Kpɔ release ƒe nyatakakawo kple dɔwɔwɔ ƒe agbalẽ siwo le fifia hafi nàgblɔ be dɔwɔwɔ aɖe le mɔ.

**Tsɔ JSON-RPC ɖe internet ŋu bɔbɔe o.** Zaino ƒe JSON-RPC dɔwɔƒe la nye esi wozãna le loopback alo xexeme si me dɔwɔla siwo woɖo ta la koe ate ŋu akpɔ, negbe be mɔ bubu aɖe de ɖe eŋu vevie.

## Agbalẽ Siwo Ɖoa Eŋu

- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes): server siwo light walletwo kɔa nu tso wo gbɔ, lightwalletd kple Zaino, kple ale si woatrɔ tso wo dome.
- [Zinder](/zcash-tech/zinder), ŋɔŋlɔɖoɖonu bubu si le Rust ƒe dɔ, tso Zcash Foundation gbɔ (alpha)
- [Zebra Full Node](/zcash-tech/zebra-full-node): ɣaɣla dzesi ŋɔŋlɔ si Zaino kɔa ɖoɖonu ƒe nyatakaka tso egbɔ.
- [Zallet](/zcash-tech/zallet): full-node gakotoku si le Z3 stack me.
- [Z3 Stack](/zcash-tech/z3-stack): Zebra, Zallet kple Zaino ŋɔŋlɔɖoɖonu si mewɔna ɖe ɖoɖo me o, siwo woɖo ɖe xɔ ɖeka me.
- [Indexer Benchmark: Zaino vs Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer): dzroɖoɖo si woate ŋu awɔ zi bubu la tso lightwallet ŋɔŋlɔɖoɖonu eve ŋu.
- [Full Nodes](/zcash-tech/full-nodes): nyatakaka si ɖe Zcash ɣaɣla dzesi ŋɔŋlɔ blibo ƒe softwarewo ŋu.
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing): nu si ta gakotoku ɣaɣla hiã be woatsɔ sync awɔ la.

### Nyatakaka Ƒe Nuxlẽ

* [Zaino GitHub repository](https://github.com/zingolabs/zaino)
* [Zaino release](https://github.com/zingolabs/zaino/releases)
* [Zaino ŋɔŋlɔ si woŋlɔ ɖe mɔ̃ me](https://zingolabs.github.io/zaino/)
* [Z3 ƒe ɖoɖo ɖe anyi ƒe repository](https://github.com/ZcashFoundation/z3)
* [Zebra dɔwɔwɔ ƒe agbalẽ](https://zebra.zfnd.org/)
* [Zaino ga ƒe kpekpeɖeŋu kple project ŋu nyagblɔɖi](https://forum.zcashcommunity.com/t/zingo-labs-accelerates-zcashd-deprecation-with-zaino/48545)

**Trɔtrɔ mamlɛtɔ:** November 2026
