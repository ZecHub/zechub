<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Orchard.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Orchard

> Orchard nye ɣaɣla [shielded] fexexe [payment] ƒe mɔnu si NU5 de gɔme le gaɖoɖowo ƒuƒoƒe [block] 1,687,104 (May 31, 2022 UTC). Orchard gaƒuƒoƒo [pool] nye Zcash ƒe ɣaɣla gaƒuƒoƒo vevi till NU6.3 (Ironwood) wɔe wòzu afi si dzi woate ŋu azã ga ado go ko le July 28, 2026.

Nu si nàkpɔ le eme nye ale si woaɖo Orchard gaɖoɖo ɖo, nu si trɔ tsɔ sɔ kple Sapling, kple ta si "Orchard" fifia ƒe kɔ na mɔnu si wogale zazã mee kple gaƒuƒoƒo si me ga ate ŋu ado go ko.

Orchard nye Zcash ƒe ɣaɣla mɔnu etɔ̃lia, le [Sprout](../zcash-tech/sprout) kple [Sapling](../zcash-tech/sapling) megbe. Wode eme le [ZIP 224](https://zips.z.cash/zip-0224) me, eye le blibo me le [Zcash Protocol Specification](https://zips.z.cash/protocol/protocol.pdf) me. Ede dɔ kple [NU5](../zcash-tech/nu5), kple gaɖoɖo ƒe nɔnɔme 5 ([ZIP 225](https://zips.z.cash/zip-0225)) kple gaɖoƒe ƒe dzesi [address] ƒe ƒomekɔkɔwo ([ZIP 316](https://zips.z.cash/zip-0316)). ZIP 224 na Ying Tong Lai ƒe kɔ abe eƒe ŋlɔla gbãtɔ ene, kple Daira-Emma Hopwood, Jack Grigg, Sean Bowe kple Kris Nuttycombe abe eƒe dziɖulaawo ene. Dɔwɔwɔ ƒe kpɔɖeŋu si wozãna nye [`orchard`](https://github.com/zcash/orchard) Rust crate, eye wò ƒe ɖaseɖigbalɛ [proof] wo wɔna kple [Halo](../zcash-tech/halo) 2.

Nu si ta esia le vevie. ZIP 224 na ta eve si ta Zcash hia ɣaɣla mɔnu yeye. Sprout kple Sapling ƒe ɖaseɖigbalɛwo tsɔa mɔ̃ ƒe ɖoɖo xexlẽnuwo [trusted setup] ƒe dzidzime ƒe nuwo zãna, eye ame si srɔ̃ ɣɔɣlɔ si le nuawo megbe la ate ŋu awɔ ɖaseɖigbalɛ aɖewo si nye atsyɔ̃ kple ZEC atsyɔ̃. Mɔnu evea siawo mekpɔa ɖaseɖigbalɛ woate ŋu aga dzi le wo ŋutɔ me ƒe mɔ vɔ̃ɔwo o, si Zcash di be yeazã hena nu ƒe dziyiyi [scaling] le megbe. Orchard ɖo ŋu le evea ŋu: Halo 2 mehia mɔ̃ ƒe ɖoɖo xexlẽnuwo o, eye Orchard ƒe curvewo woatia wo ale be woate ŋu awɔ recursion le yeyewo me le megbe. Kpe ɖe esia ŋu la, Orchard gaɖoɖo fia nu sue wu tso eya ŋutɔ ƒe nɔnɔme ŋu tsɔ sɔ kple Sapling tɔ. Orchard gaƒuƒoƒo megaxɔ ga yeye o, gake mɔnu la yi edzi: [Ironwood](../zcash-tech/ironwood) gaƒuƒoƒo zãe kple circuit si wowɔ ɖo nyuie.

## TL;DR

- Orchard de dɔ kple NU5 le gaɖoɖowo ƒuƒoƒe 1,687,104 (May 31, 2022 UTC). ZIP 224 ƒo nu si wòtrɔ tsɔ sɔ kple Sapling.
- Orchard gaɖoɖo ƒe **nuwɔwɔwo** ƒe ha le eme. Nuwɔwɔ ɖeka zãa didienu [note] ɖeka eye wɔa didienu ɖeka, eye akpa siawo ƒe ɖeka ate ŋu anya nye didienu si ƒe asixɔxɔ nye 0. Halo 2 ƒe ɖaseɖigbalɛ ɖeka kpɔa ha blibo la katã.
- Eɖe Sapling ƒe Groth16 ɖaseɖigbalɛwo kple BLS12-381/Jubjub curvewo ɖe teƒe kple Halo 2 kple Pallas/Vesta curve ƒe cycle, ale be mɔ̃ ƒe ɖoɖo xexlẽnuwo mele o.
- Orchard gaɖoƒe ƒe dzesi si tsi tre ɖeka mele o. Orchard ƒe receiverwo le gaɖoƒe ƒe dzesi ƒe ƒomekɔkɔwo me (`u1…`).
- Tso NU6.3 (July 28, 2026) dzi la, Orchard gaƒuƒoƒo nye afi si dzi woate ŋu azã ga ado go ko. Orchard mɔnu la yi edzi le Ironwood gaƒuƒoƒo me, eye gakotoku [wallet] yeye si fexea Orchard receiver na la ɖoa ga la ɖe Ironwood me.

## Nukpɔɖe ƒe sɔsɔ

Sapling gaɖoɖo le abe posuƒe si me teƒe eve le ene: ɖeka na nu siwo yi go, eye ɖeka na nu siwo gbɔna me. Ame aɖeke mate ŋu akpɔ nu si le paketeawo me o, gake ame sia ame si le fli la ate ŋu axlẽ ame nenie zã teƒe sia kple teƒe kemɛ. Orchard tsɔ xɔnu siwo sɔ kple wo nɔewo ƒe fli de teƒeawo. Le xɔnu siawo ƒe ɖeka me la, nètsɔ pakete si woɣlã na eye nèkplɔ ɖeka yi, eye pakete aɖewo me nu aɖeke mele o le ta. Tso gota la, woate ŋu axlẽ xɔnuawo, gake womate ŋu anya pakete nenie nye vavã tɔ o.

## Mɔnu la kple gaƒuƒoƒo la

Tso NU6.3 dzi la, ZIPwo zãa ŋkɔ la na nu vovovo eve ([ZIP 229](https://zips.z.cash/zip-0229)):

| Nyagbegbe | Nu si wògɔmesese |
|---|---|
| Orchard protocol | Cryptography ƒe ɖoɖo: Pallas kple Vesta curvewo, Sinsemilla hash, Action circuit, kple ale si didienuwo, didienu ƒe adzɔgbeɖeɖewo, gaɣaɣla ɖeɖe dzesiwo [nullifier], safuiwo kple didienu ƒe ɣaɣlaŋlɔŋlɔ [encryption] wɔa dɔ |
| Orchard pool | Asixɔxɔ ƒe gaƒuƒoƒo si NU5 wɔ, kple eya ŋutɔ ƒe didienu ƒe adzɔgbeɖeɖe ƒe ati, anchorwo kple ɖoɖonu [chain] ƒe asixɔxɔ gaƒuƒoƒo ƒe balance. Nye afi si dzi woate ŋu azã ga ado go ko tso NU6.3 dzi |
| Ironwood pool | Orchard mɔnu ƒe gaƒuƒoƒo evelia si NU6.3 wɔ, kple eya ŋutɔ ƒe ati kple balance |

Axa sia ƒe nya nye mɔnu la. Hena gaƒuƒoƒo la ƒe nɔnɔme kple yiɖoɖo ɖe Ironwood ŋu la, kpɔ [Ironwood](../zcash-tech/ironwood) kple [Ɣaɣla Gaƒuƒoƒowo](../using-zcash/shielded-pools).

## Ale si Orchard wɔa dɔe

Orchard gaɖoɖowo wotua wo tso **nuwɔwɔ ƒe ƒoɖeɖewo** me. Nuwɔwɔ ɖeka nye zazã ɖeka si woƒoa kple output ɖeka: ezãa didienu ɖeka vɔ eye wɔa ɖeka. Akpa siawo ƒe ɖeka ate ŋu anya dummy, didienu si ƒe asixɔxɔ nye 0 si yɔa teƒe la ko. Gaɖoɖo ɖeka me ƒe nuwɔwɔwo katã ƒo eƒe Orchard ƒe ha.

Sapling wɔa dɔ to mɔ bubu nu. Spend kple Output ƒe ƒoɖeɖe vovovo le esi, ale be ame sia ame ate ŋu axlẽ zazãwo kple outputwo le gaɖoɖo me. [Orchard ƒe ɖoɖo ƒe nudzɔdzɔwo](https://zcash.github.io/orchard/design/actions.html) ɖe nu si woatɔ ɔ. Sprout ƒe JoinSplits ɣla gaɖoɖo ƒe nɔnɔme ƒe akpa aɖe, gake wonɔ kple zizi. Sapling ƒe mama aɖe wɔe wòzu bɔbɔe vevie na woawɔ outputwo, gake efia nɔnɔme la, ale eƒe gaɖoɖo ƒe tɔla yɔa gaɖoɖowo ɖe teƒe na zazã ɖeka kple output eve le ŋkeke sia ŋkeke. Nuwɔwɔwo trɔa nɔnɔme ƒe ɣaɣla gbɔ eye wogale asixɔxɔ ƒe balance wɔm kple Sapling ƒe nɔnɔme ƒe asixɔxɔ adzɔgbeɖeɖewo. Gakotoku la yɔ akpa siwo womazã o kple dummywo eye wòate ŋu akpe nuwɔwɔ dummy blibowo ɖe eŋu, ale be nuwɔwɔwo ƒe xexlẽ mefia zazã vavãwo kple outputwo ƒe xexlẽ o.

Orchard ƒe ha ɖea **Halo 2 ƒe ɖaseɖigbalɛ ɖeka si kpɔ nuwɔwɔ siawo katã le ha la me** ɖe, eye ɣaɣla dzesi ŋɔŋlɔwo [node] kpɔe ɖe Orchard ƒe verifying key ŋu. Le nu bubuwo dome la, ɖaseɖigbalɛ la fia be didienu vavã sia ame si wozã la le didienu ƒe adzɔgbeɖeɖe ƒe ati me. Merkle ƒe mɔ si ɖea esia ƒe ɖase la nye ɖaseɖigbalɛ la ƒe input si nye ɣaɣla, eye wometsɔna ɖe gome gbeɖe o. Nuwɔwɔ sia ame si le ha la me zãa **anchor** ɖeka, si nye Orchard didienu ƒe adzɔgbeɖeɖe ƒe ati ƒe gɔme tso gaɖoɖowo ƒuƒoƒe si va yi me.

Nuwɔwɔ sia ame de field siawo ɖe ɖoɖonu dzi [on-chain] ([ZIP 225](https://zips.z.cash/zip-0225)):

| Field | Lolo | Nu si wòwɔ |
|---|---|---|
| Value commitment (`cv`) | 32 bytes | Ɛɖea zazã didienu la ƒe asixɔxɔ ŋu ɖe didienu yeye la ƒe asixɔxɔ ŋu, ale be woate ŋu awɔ ha la ƒe balance ne womafia asixɔxɔwo o |
| Nullifier (`nf`) | 32 bytes | Ɛde dzesi ɖe didienu si wozã be wozãe vɔ, ne womafia didienu kae o |
| Randomized verification key (`rk`) | 32 bytes | Safui si dzi wokpɔa nuwɔwɔ la ƒe zazã mɔɖagbalẽ ƒe asidede agbalẽ te [signature] ɖo |
| Note commitment (`cmx`) | 32 bytes | Adzɔgbeɖeɖe na didienu yeye la, si wokpea ɖe didienu ƒe adzɔgbeɖeɖe ƒe ati la ŋu |
| Ephemeral key | 32 bytes | Pallas ƒe public key si woazã ɖe teƒe ɖeka ko hena didienu yeye la ƒe ɣaɣlaŋlɔŋlɔ |
| Note ciphertext (`encCiphertext`) | 580 bytes | Didienu yeye la kple eƒe nya kpui [memo] ƒe field, si woɣla na xɔla |
| Outgoing ciphertext (`outCiphertext`) | 80 bytes | Ena dɔla la te ŋu ɣe nu si wòdɔ la le megbe kple eƒe [outgoing nukpɔsafui](../zcash-tech/outgoing-view-keys) |

Le nuwɔwɔwo ƒe gota la, ha la ƒe flags byte le esi si de zazãwo kple outputwo dɔ alo wòtɔ wo ɖa na ha blibo la, asixɔxɔ net si yina ge ɖe gaƒuƒoƒo la me alo wodzena le eme (`valueBalanceOrchard`), anchor, ɖaseɖigbalɛ, zazã mɔɖagbalẽ ƒe asidede agbalẽ te ƒe bytes 64 ɖeka na nuwɔwɔ sia ame, kple binding signature ɖeka si bla asixɔxɔ adzɔgbeɖeɖewo kple `valueBalanceOrchard`. Nuwɔwɔ sia ame xɔa bytes 820, eye ɖaseɖigbalɛ la xɔa bytes 2,720 kpe ɖe bytes 2,272 ŋu na nuwɔwɔ sia ame. ZIP 225 kple Protocol Specification ƒe Action Descriptions ƒe akpa la ƒo ɖoɖo pɛpɛe la.

## Nu si trɔ tso Sapling

ZIP 224 ƒo Orchard abe nu si ɖo kplikplikpli kple Sapling ƒe ɖoɖo ene, gake kple vovototo siawo:

| | Sapling | Orchard |
|---|---|---|
| Ɖaseɖigbalɛ ƒe mɔnu | Groth16, kple nuwo tso ame geɖe ƒe kpekpeɖeŋu me | Halo 2 kple PLONKish arithmetization, mɔ̃ ƒe ɖoɖo xexlẽnuwo mele o |
| Curvewo | BLS12-381, kple Jubjub si le eme | Pallas kple Vesta, siwo wɔa cycle |
| Gaɖoɖo ƒe akpawoe | Spend kple Output ƒe ƒoɖeɖe vovovo | Nuwɔwɔwo, si ɖeka nye zazã ɖeka kple output ɖeka |
| Ɖaseɖigbalɛwo | Ɖeka na zazã sia ame kple ɖeka na output sia ame | Ɖeka na ha sia ame |
| Hash na didienu ƒe adzɔgbeɖeɖewo kple ati la | Bowe–Hopwood Pedersen hash | Sinsemilla |
| Gaɣaɣla ɖeɖe dzesi ƒe dɔwɔwɔ | BLAKE2s | Poseidon, kpe ɖe curve ƒe to ɖeka ŋu |
| Asidede agbalẽ tewo | RedJubjub | RedPallas |
| Diversifierwo | Diversifier aɖewo koe wɔa gaɖoƒe ƒe dzesi si sɔ | Diversifier sia ame wɔa gaɖoƒe ƒe dzesi si sɔ |
| Gaɖoƒe ƒe dzesi ƒe nɔnɔme | `zs…` Sapling gaɖoƒe ƒe dzesiwo | Gaɖoƒe ƒe dzesi ƒe string si tsi tre ɖeka mele o; Orchard ƒe receiverwo le gaɖoƒe ƒe dzesi ƒe ƒomekɔkɔwo me (`u1…`) |
| ZIP 32 ƒe safui ƒe derivation | Hardened kple non-hardened | Hardened ko |

Esiawo ƒe aɖewo hia nya ɖeka ƒe gɔmeɖeɖe:

- **Pallas kple Vesta.** Towo ƒe xexlẽ le curve ɖeka sia ɖeka dzi sɔ kple curve bubu la ƒe base field ƒe lolome, si wɔe wòzu be woaƒo cycle. Pallas nye "application curve" si Orchard ƒe safuiwo, didienuwo kple asidede agbalẽ tewo zãna. Vesta nye "circuit curve" si dzi wowɔa Halo 2 ƒe ɖaseɖigbalɛwo. ZIP 224 zãa cycle la ƒe afã ɖeka ko. Woɖe cycle blibo la, abe Halo 2 ƒe kpekpeɖeŋu na ɖaseɖigbalɛwo si ate ŋu aga dzi le wo ŋutɔ me ene, ɖe yeyewo ƒe trɔtrɔwo dzi, eye Orchard ƒe ɖaseɖigbalɛwo megana dzi le wo ŋutɔ me o.
- **Sinsemilla.** Hash si woɖo ale be eƒe wɔwɔ le Halo 2 ƒe circuitwo me nɔa bɔbɔe. Orchard zãe na didienu ƒe adzɔgbeɖeɖewo, incoming nukpɔsafui la kple didienu ƒe adzɔgbeɖeɖe ƒe ati la.
- **Group hash si megbea o.** Sapling tsɔ hash si ate ŋu agbã de gaɖoƒe ƒe towo, si ta diversifier aɖewo koe wɔa dɔ. Orchard de hash ɖe curve la dzi kple "simplified SWU" ƒe mɔnu, si dea dzi ɣe sia ɣi, ale be diversifier sia ame wɔa gaɖoƒe ƒe dzesi si sɔ.

## Safuiwo kple gaɖoƒe ƒe dzesiwo

Orchard ƒe safui ƒe ati sɔ kplikplikpli kple Sapling tɔ, kple bɔbɔeɖeɖewo siwo woƒo le ZIP 224 kple [Orchard ƒe ɖoɖo nudzɔdzɔwo le safuiwo ŋu](https://zcash.github.io/orchard/design/keys.html) me:

- Gazazãsafui [spending key] naa **zazã mɔɖagbalẽ ƒe safui** (na asidede), **gaɣaɣla ɖeɖe dzesi ƒe derivation safui** (`nk`) kple randomizer si woyɔna be `rivk`. **Nukpɔsafui blibo** nye zazã ƒe validating key `ak`, `nk` kple `rivk`.
- **Incoming nukpɔsafui** nye Sinsemilla ƒe adzɔgbeɖeɖe na `ak` kple `nk`, eye **outgoing nukpɔsafui** tso nukpɔsafui blibo la me va, le teƒe si wònɔ ɖe egbɔ.
- Sapling ƒe gaɣaɣla ɖeɖe dzesi ƒe ɣɔɣlɔ bubu, `nsk`, mele o. Enye mɔɖokpɔ ɖe eme ne asidede ƒe mɔnu la gbagbe kpɔa gbeɖeka, gake ɖoɖo ƒe wɔnawo de dzesi be Sapling ƒe ɖaseɖigbalɛwo nɔ be woawɔ wo le mɔ si wɔa gaɖoɖo la dzi, menye le nu sue abe asikplɔwo dzra mɔ [hardware wallet] ene dzi o, ale be le vavã me la `nsk` wonɔa ɣaɣla kplikplikpli abe nukpɔsafui blibo ene.
- Diversifier sia ame wɔa gaɖoƒe ƒe dzesi si sɔ, ale be account ɖeka ate ŋu ana [gaɖoƒe ƒe dzesi vovovowo si kadodo manɔ anyi](../zcash-tech/detecting-shielded-payments) [unlinkable] geɖe ale si wòdzi.

ZIP 224 mede Bech32 ƒe nɔnɔme aɖeke na Orchard gaɖoƒe ƒe dzesi ɖeka, incoming nukpɔsafui alo nukpɔsafui blibo o. Woƒe mɔme nye be woanɔ ZIP 316 ƒe ƒomekɔkɔ ƒe nɔnɔmeawo ko me, afi si Orchard ƒe receiver ƒe typecode nye `0x03`. Orchard ƒe gazazãsafuiwo nye exception, eye woƒe Bech32m ƒe nɔnɔme wɔnɔ wo ŋutɔ. Be nàkpɔ ale si gaɖoƒe ƒe dzesi ƒe ƒomekɔkɔ ƒe akpawoe ƒoa nu ɖo la, kpɔ [Nukpɔɖe ƒe Zcash Gaɖoƒe ƒe Dzesiwo](../guides/visualizing-zcash-addresses).

[ZIP 32](https://zips.z.cash/zip-0032) tso seed me ɖea Orchard ƒe safuiwo to hardened akpa ko dzi, le mɔ `m_Orchard / 32' / coin_type' / account'` dzi. Coin type la nye si woŋlɔ ɖe SLIP 44 me, si nye 133 na Zcash; testnet sia ame zãa 1. ZIP 32 gblɔ internal key ɖeka hã na account sia ame, ale be trɔtrɔ ƒe ga la yi gaɖoƒe ƒe dzesi si gakotoku la mena ɖe go kpɔ o.

## Didienuwo, gaɣaɣla ɖeɖe dzesiwo kple adzɔgbeɖeɖe ƒe ati

Orchard ƒe didienu ɖea xɔla la ƒe gaɖoƒe ƒe dzesi, asixɔxɔ, nu si woyɔna be rho, randomness aɖe, kple eƒe adzɔgbeɖeɖe ƒe randomness ɖe. Abe Sapling ƒe didienuwo le [ZIP 212](https://zips.z.cash/zip-0212) megbe ene la, randomness la tsoa random seed me.

Wode rho ɖe didienu si wozã le nuwɔwɔ ma ke me ƒe gaɣaɣla ɖeɖe dzesi la. Gaɣaɣla ɖeɖe dzesiwo megana ɖeka gbɔ kpɔ o, ale didienu yeye sia ame xɔa rho si nye etɔ. Esia wɔa dɔ elabena output sia ame kplɔa zazã ɖeka ƒe nuwɔwɔ ŋu, togbɔ be zazã ma nye dummy hã. [Orchard ƒe ɖoɖo ƒe nudzɔdzɔwo le gaɣaɣla ɖeɖe dzesiwo ŋu](https://zcash.github.io/orchard/design/nullifiers.html) ƒo tɔtrɔ ɖe aʋawɔwɔ siwo na woaxɔ didienu si womate ŋu azã o ɖe eme la ŋu, abe nɔnɔme siwo ɖoɖo la di be yeanɔ kplii ene.

Woxlẽa gaɣaɣla ɖeɖe dzesi la tso `nk`, rho, didienu la ƒe randomness kple eƒe adzɔgbeɖeɖe me, tsɔ Poseidon hash kple curve ƒe to si woɖo ɖe teƒe ɖeka zãna. Ne `nk` mele o la, ame aɖeke mate ŋu awɔ kadodo na gaɣaɣla ɖeɖe dzesi ɖeka kple didienu si wozãe o. Elabena `nk` le nukpɔsafui blibo la me gake mele incoming nukpɔsafui la me o la, incoming nukpɔsafui ate ŋu akpɔ fexexewo ƒe vava gake wòmate ŋu anya esi woazã wo o.

Orchard ɖe Sapling ƒe ati ƒe nɔnɔme ɖe asi: didienu ƒe adzɔgbeɖeɖe ƒe ati global ɖeka si ƒe depth nye 32 si womeɖoa ŋu kpɔ o, kple adzɔgbeɖeɖewo si woŋgɔna kpe ɖe eŋu le gaɖoɖowo ƒuƒoƒe ƒe ɖoɖo nu. Anchor si sɔ nye ati la ƒe gɔme le gaɖoɖowo ƒuƒoƒe ƒe mlɔeba. Vovototo la nye be woɖe hash na ati la kple Sinsemilla ([Orchard ƒe ɖoɖo ƒe nudzɔdzɔwo le adzɔgbeɖeɖe ƒe ati la ŋu](https://zcash.github.io/orchard/design/commitment-tree.html)).

## Gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe le gaƒuƒoƒo ƒe to

Asi ƒe asixɔxɔ yina ɖe Orchard gaƒuƒoƒo me alo tsoa le eme to `valueBalanceOrchard` ƒe akpa ko dzi. Ne wotsɔe kpe ɖe gbegbɔgblɔ ɖi se si gblɔ be gaƒuƒoƒo aɖeke ƒe asixɔxɔ mate ŋu ayi anyi wu o ([ZIP 209](https://zips.z.cash/zip-0209)), ekema esrɔ̃ gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe [turnstile]. ZIP 224 gblɔ eme ɖe dzesi: asigbe wɔwɔ ƒe vodada le Orchard me la nɔ anyi le Orchard gaƒuƒoƒo me, eye asigbe wɔwɔ ƒe vodada le xoxo gaƒuƒoƒo aɖe me mate ŋu awɔ Orchard nava geɖe o. Eƒe fetu enye be asi ƒe asixɔxɔ si tso Orchard yina ɖe nu si menye Orchard o la fia asime ɖoɖonu dzi, eye ZIP 224 bia be gakotokuwɔlawo na woana esia nanya wɔnɔlawo ƒe ŋku me. Kpɔ [Gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe](../zcash-tech/the-turnstile) be nànya ale si wokpɔ gaƒuƒoƒo ƒe asixɔxɔwo ɖa.

## Orchard egbe

Woɖo Orchard ƒe mɔzɔzɔ [circuit] ɖo to [NU6.2](../zcash-tech/nu6-2) dzi le dzove 2026 me ([ZIP 257](https://zips.z.cash/zip-0257)). Le NU6.3, gaɖoɖowo ƒuƒoƒe 3,428,143 le masa 28 lia 2026 dzi, Orchard gaƒuƒoƒo zu afi si me woate ŋu azo asi tso ko le ([ZIP 258](https://zips.z.cash/zip-0258), [ZIP 2006](https://zips.z.cash/zip-2006)):

- Gaɖoɖo aɖeke mate ŋu aɖe Orchard gaƒuƒoƒo ƒe asixɔxɔ dzi o.
- Orchard-gaƒuƒoƒo ƒe wɔwɔ vovotɔ siawo katã Ðe wòanɔ eƒe output ɖe ame ma ke ƒe xɔla si didienu si wozã la nɔ. Àte ŋu atsɔ wò ŋutɔ ƒe ga ayi afi bubu alo àtrɔe ɖe mɔ bubu, gake nàte ŋu axɛ ga na ame bubu le gaƒuƒoƒo la me o.
- Coinbase gaɖoɖowo mate ŋu akpɔ Orchard-gaƒuƒoƒo ƒe wɔwɔwo o.

[Ironwood](../zcash-tech/ironwood) gaƒuƒoƒo zã Orchard ƒe mɔɖoɖo kple mɔzɔzɔ si woɖo ɖo, version 6 gaɖoɖowo kple didienu siwo ate ŋu agbugbɔ ɖe quantum ŋku me ([ZIP 2005](https://zips.z.cash/zip-2005)). Ƒome sia ƒe gaɖoƒe ƒe dzesiwo gale dɔ wɔm: xɔla aɖe le Orchard ƒe mɔɖoɖo ƒe tanya, menye gaƒuƒoƒo ƒe tanya o, eye nukpɔsafui si xɔna nu kpɔ didienuwo le gaƒuƒoƒo evea me. Gakotoku si de NU6.3 gɔme la ɖoa fexexe siawo katã si yina ɖe Orchard xɔla aɖe ƒe ta ɖe Ironwood gaƒuƒoƒo me ([ZIP 326](https://zips.z.cash/zip-0326)).

Dukɔme ɖase aɖeke mele be wozã mɔzɔzɔ ƒe vodada la wɔ ZEC o, gake womate ŋu aɖe esia ƒe ɖase le Orchard gaƒuƒoƒo me o. Eya ta wotsɔ Orchard ƒe asi tsɔe to [gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe](../zcash-tech/the-turnstile) me fifia, afi si woxlẽ eƒe ƒuƒoƒo le.

## Nu si Orchard menɔa wɔm o

- **Gbugbɔɖeɖe [Recursion].** Halo 2 kple Pallas/Vesta ƒe xexle me kpɔkplɔ kpe ɖe ɖaseɖigbalɛ siwo gbugbɔna ɖokpe ŋu, gake Orchard mezã wo o. ZIP 224 de gbugbɔɖeɖe ɖe megbe ƒe ɣeyiɣi me, le esime womeɖe nu ƒe dziyiyi ƒe ɖoɖo blibo katã ɖe upgrade ɖeka me o.
- **Asi bubuwo.** [ZcashƔaɣla Asiwo](../zcash-tech/zcash-shielded-assets) woɖe woɖo be wonye OrchardZSA, Orchard ƒe mɔɖoɖo ƒe akpa si wokpe ɖe eŋu ([ZIP 226](https://zips.z.cash/zip-0226) kple ZIP 227), si ƒe didienuwo hã dzra asi ƒe gɔmedzedze. ZIP evea siawo nye draftwo haɖe, eye Orchard ƒe didienu siwo wometsɔ ɖe tɔxɛ o la tsɔ ZEC ko.
- **Gaƒuƒoƒo ƒe mɔtsoɖeɖewo ƒe ɣaɣla.** Asi ƒe asixɔxɔ si tso Orchard yina ɖe Ironwood, Sapling alo gaɖoƒe ƒe dzesi si ƒe nuwo ƒe ʋuʋuɖi la fia asime, abe ale si woɖe egɔme do ŋgɔ ene.

## Vodadawo siwo dzɔna zi geɖe

- **"Orchard mele o azɔ."** Orchard gaƒuƒoƒo nye afi si me woate ŋu azo asi tso ko, gake Orchard ƒe mɔɖoɖo lia edzi le Ironwood gaƒuƒoƒo me.
- **"Wɔwɔ ɖeka sia ɖeka xɔa eŋutɔ ƒe ɖaseɖigbalɛ."** Halo 2 ƒe ɖaseɖigbalɛ ɖeka ko ku bundle blibo la dzi.
- **"Wɔwɔ ene fia fexexe ene."** Wona didienu aɖewo si nye dummy ƒu bundles me, ale be xexle la megblɔa ame siwo woxɛ ga na wɔnɔa o.
- **"Orchard xɔa eŋutɔ ƒe gaɖoƒe ƒe dzesi ƒe nɔnɔ."** Menye nenema o. Orchard ƒe xɔlawo ɖea wɔnɔa le ƒome sia ƒe gaɖoƒe ƒe dzesiwo me ko.
- **"Mɔ̃ ƒe ɖoɖo xexlẽnuwo mele o la fia be vodadawo mele o."** Halo 2 ɖea kɔnu, gake ɖaseɖigbalɛ aɖe ƒe nyateƒe le mɔzɔzɔ si le emegbe la ƒe nyateƒe nu. Vodada si va do go le 2026 me la nɔ Orchard ƒe mɔzɔzɔ ƒe dɔwɔwɔ me.
- **"Ne mexɛ ga na nye xoxo ƒome sia ƒe gaɖoƒe ƒe dzesi la, ga la ayina gaƒuƒoƒo si woƒo la me."** Gakotoku si le eɖe me egbe ɖoa fexexe si yina ɖe Orchard xɔla ƒe ta ɖe Ironwood gaƒuƒoƒo me.

## Nyagbalẽ me ƒe gɔmesese

| Nya | Gɔmesese bɔbɔe le English me |
|---|---|
| Action | Zãɖeka kple output ɖeka si wotsɔ wɔa dɔ abe unit ɖeka ene; akpa sia akpa ate ŋu anye dummy |
| Bundle | Orchard ƒe wɔwɔwo katã le gaɖoɖo aɖe me, kple ɖaseɖigbalɛ ɖeka kple asidede agbalẽ te ɖeka |
| Dummy note | Didienu si asime nye 0 si yɔa wɔwɔ aɖe ƒe afã, ale be gaɖoɖo la ƒe nɔnɔ vavã nɔa ɣaɣla |
| Nullifier | Dzesi tɔxɛ aɖe si wogblɔna ɖe gome ne wozã didienu aɖe, ale be womate ŋu azã didienu ma ke zi eve o |
| Anchor | Didienu ƒe adzɔgbeɖeɖe ƒe ati ƒe ke si bundle aɖe ƒe ɖaseɖigbalɛ ɖo asi ɖe |
| Pallas and Vesta | Xexle me kpɔkplɔ eve si le Orchard megbe: Pallas na safuiwo kple didienuwo, Vesta na ɖaseɖigbalɛwo |
| Sinsemilla | Hash ƒe dɔwɔnu si womehia ga geɖe be woawɔe le Halo 2 ƒe mɔzɔzɔwo me |
| Spend-only | Gaƒuƒoƒo si me asi ate ŋu atso, gake mate ŋu age ɖo eme o |

## Nyabiase siwo wobia zi geɖe

Ɖe amewo ate ŋu axɛ ga na nye ƒome sia ƒe gaɖoƒe ƒe dzesi ha? Ɛ̃. Xɔlawo le Orchard ƒe mɔɖoɖo ƒe tanya, eyata gakotoku si de NU6.3 gɔme la ɖoa fexexe si yina ɖe wò Orchard xɔla ƒe ta ɖe Ironwood gaƒuƒoƒo me, eye wò gakotoku kpɔe kple nukpɔsafui ma ke si xɔna nu. Ɖe wò gakotoku ɖe eɖe me ɣesiaɣi.

Ɖe ɣaɣla wɔ tɔtrɔ ne asi tso Orchard? Asi ƒe asixɔxɔ ɖe sia ɖe si tso Orchard fia eƒe asime ɖoɖonu dzi, afisia afi si asiwo yina. Asime si ame katã ate ŋu akpɔe lae gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe la xlẽna. Gakotokuwɔlawo siwo ɖoa to [ZIP 318](https://zips.z.cash/zip-0318) dzi la ma migration aɖe ƒe asi me didienu siwo ƒe asime le tututu eye wotsɔ wo ɖea gaɖoɖo vovovowo me le ɣeyiɣi ɖeɖewo me, si naa asi blibo aɖe ƒe kpɔkpɔ sesẽ wu. Dɔlila kple ame si xɔa nu la nɔa ɣaɣla. Kpɔ [Gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe](../zcash-tech/the-turnstile) kple [Nukpɔsafuiwo](../zcash-tech/viewing-keys).

Nu ka ta Orchard mehia mɔ̃ ƒe ɖoɖo xexlẽnuwo o? Groth16, si Sapling zãna, hia structured reference string: parameterwo ƒe ƒuƒoƒo si me nye gbeɖeka si woɣla, si kɔnu aɖe wòatsrɔ̃. Halo 2 mezã nu sia o, eyata gbe ma tɔgbe aɖeke mele o.

Ɖe Orchard nye nu ma ke kple Halo 2? Ao. Orchard nye ɣaɣla mɔɖoɖo: didienuwo, safuiwo, gaɖoƒe ƒe dzesiwo kple se siwo kpɔa wɔnɔ ƒe zazã ɖa. Halo 2 nye ɖaseɖigbalɛ wɔwɔ ƒe ɖoɖo si Orchard zãna tsɔ fia be gaɖoɖo aɖe ɖoa se mawo dzi.

Ɖe Orchard trɔ Sapling ɖe teƒe? Menye blibo o. Sapling nye gaƒuƒoƒo vovotɔ si gale dɔ wɔm eye wogale asi xɔm. ZIP 224 bia gakotokuwɔlawo be woatsɔ wɔnɔwo ƒe asiwo ayi ɖe Orchard me; tso NU6.3 me la, dɔ ma le Ironwood ƒe asi.

## Do wò gɔmesese kpɔ

Gaɖoɖowo ƒuƒoƒe ƒe kpɔla aɖe fia gaɖoɖo aɖe si ƒe Orchard bundle xɔ wɔwɔ ene. Ɖe dɔlila la xɛ ga na ame ene?

<details>
<summary>Ŋuɖoɖo</summary>

Mele be ele nenema o. Wɔwɔ ɖeka sia ɖeka ɖoa zãɖeka si ate ŋu anye dummy kple output ɖeka si ate ŋu anye dummy ɖokpe, eye gakotokuwɔlawo tsɔ didienu dummywo yɔa bundles me. Wɔwɔ ene ate ŋu anye fexexe ɖeka kple tɔtrɔ ƒe asi, eye susɔe nye yɔyɔnu. Halo 2 ƒe ɖaseɖigbalɛ ɖeka ku wɔwɔ ene siawo katã dzi, eye asimewo kple ame siwo xɔa wo la nɔa ɣaɣlaŋlɔŋlɔ me.
</details>

### Nu siwo wòate ŋu azã

- [ZIP 224: OrchardƔaɣla Mɔɖoɖo](https://zips.z.cash/zip-0224)
- [ZIP 225: Version 5 Gaɖoɖo Ƒe Nɔnɔ](https://zips.z.cash/zip-0225)
- [ZIP 316: Ƒome sia ƒe Gaɖoƒe Ƒe Dzesiwo kple Ƒome sia ƒe Nukpɔsafuiwo](https://zips.z.cash/zip-0316)
- [ZIP 32: Ɣaɣla Ƒome ƒe Gakotoku Siwo Dze ɖe Mɔɖoɖo Dzi](https://zips.z.cash/zip-0032)
- [ZIP 229: Version 6 Gaɖoɖo Ƒe Nɔnɔ](https://zips.z.cash/zip-0229), si ɖea "Orchard mɔɖoɖo", "Orchard gaƒuƒoƒo" kple "Ironwood gaƒuƒoƒo" gɔme
- [ZIP 2006: Gaɖoɖowo Si Yina ɖe Orchard Gaƒuƒoƒo Me ƒe Kpɔkpɔ](https://zips.z.cash/zip-2006)
- [ZIP 326: NU6.3 ƒe Nɔnɔ na Gakotokuwɔlawo](https://zips.z.cash/zip-0326)
- [ZcashMɔɖoɖo Ƒe Nɔnɔ](https://zips.z.cash/protocol/protocol.pdf)
- [Orchard Agbalẽ (nuwo ƒe ɖoɖo ƒe nyawo)](https://zcash.github.io/orchard/)
- [Halo 2 ƒe Agbalẽ](https://zcash.github.io/halo2/)

### Kpɔ hã

- [Ɣaɣla Gaƒuƒoƒowo](../using-zcash/shielded-pools)
- [NU5](../zcash-tech/nu5)
- [Halo](../zcash-tech/halo)
- [Sapling](../zcash-tech/sapling)
- [NU6.2](../zcash-tech/nu6-2)
- [Ironwood](../zcash-tech/ironwood)
- [Gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe](../zcash-tech/the-turnstile)
- [Nukpɔsafuiwo](../zcash-tech/viewing-keys)
- [Zcash Gaɖoƒe ƒe Dzesiwo ƒe Nɔnɔ ƒe Fiafia](../guides/visualizing-zcash-addresses)

---

## Axawo Siwo Kplɔe ɖo

- [Sapling](./Sapling.md) — ɣaɣla mɔɖoɖo Orchard wotsɔ wɔ mɔɖeɖe na
- [NU5](./NU5.md) — upgrade si wɔ Orchard dɔ
- [Halo](./Halo.md) — ɖaseɖigbalɛ wɔwɔ ƒe ɖoɖo si le Orchard ƒe ɖaseɖigbalɛwo megbe
- [Ironwood](./Ironwood.md) — gaƒuƒoƒo si le Orchard ƒe mɔɖoɖo wɔm fifia
- [Ɣaɣla Fexexewo ƒe Kpɔkpɔ](./Detecting_Shielded_Payments.md) — trial decryption kple gaɖoƒe ƒe dzesi vovovowo ƒe zazã le wɔwɔ me
