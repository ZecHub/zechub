# Zero to Zero Knowledge: Nuwo ƒe ʋuʋuɖi kple ɣaɣla gaɖoɖowo kple Gaɖoƒe Ɖeka

**Series:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash li na gaɖoɖowo ƒe akpa eve: nuwo ƒe ʋuʋuɖi kple ɣaɣla, eye eya wɔ mɔ si dzi woato akɔ gaɖoƒewo ɖe ɖeka me, si nye Gaɖoƒe Ɖeka. Axawo fia nu siwo wɔa wo dome vɔ̃, ale si woɖoa Gaɖoƒe Ɖeka, kple nu si wòle be nàkpɔ le gakotoku me.

## Nuwo ƒe ʋuʋuɖi kple ɣaɣla gaɖoɖowo

| | Nuwo ƒe ʋuʋuɖi | Ɖe ɣaɣla |
|---|---|---|
| Gaɖoƒe ƒe dzesiwo | t-addresses (Base58Check) | Gaɖoƒe ƒe dzesiwo na ɣaɣla gaƒuƒoƒo (Sapling, Orchard, kple gaƒuƒoƒo yeyewo siwo va emegbe) |
| Nu siwo le dze me | Dɔla, xɔla kple gaƒoɖi, abe ale si le Bitcoin ene | Naneke si wu ɖaseɖigbalɛ be gaɖoɖo la le nyateƒe me o |
| Ale si ɣaɣla wɔa dɔe | Mawu o | Zero-knowledge ɖaseɖigbalɛwo |

"Ɖe ɣaɣla gaɖoɖo" gɔme nye gaɖoɖo si ƒe gaɖoƒe ƒe dzesiwo le ɣaɣla gaƒuƒoƒo me. Gaƒuƒoƒoawo dome tsitsɔ gaʋuʋu ate ŋu ana be ame si le kpɔm le go bubu la nakpɔ gaɖoɖi la, esia tae woxlẽa gaɖoɖi siwo le gaƒuƒoƒo la me (kpɔ [Gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe](/zcash-tech/the-turnstile)).

## Gaɖoƒe ƒe dzesiwo ƒomeviwo

| Ƒomevi | Ale si wotu | Nya siwo wòle be nànya |
|---|---|---|
| Nuwo ƒe ʋuʋuɖi | Base58Check | Le dze me, abe Bitcoin ene |
| Sapling | Bech32 | Ɖe ɣaɣla |
| Gaɖoƒe Ɖeka (UA) | Bech32m | Ɖoa gaɖoƒe ƒe dzesi bubuwo geɖe ɖe gaɖoƒe ɖeka me |

Gaɖoƒe ƒe dzesi ƒomevi ɖesiaɖe lolo wu si do ŋgɔ nɛ, ale QR codewo hã loloa.

## Ale si Gaɖoƒe Ɖeka wɔa dɔ

UA nye gaɖoƒe ƒe dzesi ɖeka si si gaɖoƒe ɖeka li na gaƒuƒoƒo ɖesiaɖe si dzikpɔla la de asi me. Dɔla la ƒe gakotoku tia gaɖoƒe ƒe dzesi si nyo wu si wòate ŋu azã, ale dɔla la mehiã be wòatia gaƒuƒoƒo o.

Le eme la (ZIP 316):

- Wotu gaɖoƒe ƒe dzesi ɖesiaɖe abe **typecode**, **length** kple **address data** ene.
- Typecodeawo nye: `0x00` nuwo ƒe ʋuʋuɖi (P2PKH), `0x01` nuwo ƒe ʋuʋuɖi (P2SH), `0x02` Sapling, `0x03` Orchard.
- Wokafua gaɖoƒe ƒe dzesiwo ɖo ɖekae, eye emegbe wotu wo kple Bech32m.
- Ele be UA nalɔ̃ gaɖoƒe ƒe dzesi si ɣaɣla la dometɔ ɖeka, ale ɣaɣla sɔŋ li ɖe mɔ dzi. Sprout gaɖoƒe ƒe dzesiwo mate ŋu anɔ UA me o.

Specification blibo: [ZIP 316: Gaɖoƒe Ɖeka](https://zips.z.cash/zip-0316). Kpɔ hã [Gaɖoƒe Ɖeka](/zcash-tech/unified-addresses).

## Nu ka tae Gaɖoƒe Ɖeka hiã

- **Wɔe bɔbɔ na gatrɔƒewo kple asitsala.** Gaɖoƒe ƒe dzesi ɖeka ate ŋu axɔ ɣaɣla gaɖoɖo siwo le dedie me, eye mele be woawɔ mɔ siwo sɔ na gaƒuƒoƒo ɖesiaɖe o.
- **Le ŋgɔgɔme hã.** Gaƒuƒoƒo yeye ate ŋu atsɔ gaɖoƒe ƒe dzesi yeye akpe ɖe eŋu, eye esia meɖe gakotoku siwo li xoxo alo gaɖoƒe ƒe dzesi siwo ameawo zazãna xoxo la ƒe ŋusẽ ɖe eme o.
- **Ɖe ɣaɣla tso gɔmedzedze.** Esi UA ɖesiaɖe si ɣaɣla la ƒe gaɖoƒe ƒe dzesi le eme ta, esazãna tsɔa gaʋuʋu ɖo ɣaɣla gaƒuƒoƒoawo gbɔ.

## Orchard kple Dɔwɔwɔwo

Orchard gaƒuƒoƒo la va kple **Dɔwɔwɔwo**. Dɔwɔwɔ la tsɔa nu si Sapling wɔna abe Spend kple Output siwo le eve ene la ƒoa ɖe value commitment ɖeka me. Esia wɔa vi eve:

- Gaɖoɖo ɖeka me ƒe Dɔwɔwɔwo katã zãa **anchor ɖeka**, si doa metadata ƒe vuvu ɖi.
- Eƒe ɖoɖo si woƒo ɖekae la na be woate ŋu aɖo Halo 2 ɖaseɖigbalɛ ƒe ɖoɖo nyuie.

Daira-Emma Hopwood ƒoa nu tso Anchor ƒe nɔƒewo ŋu le [Explaining the Security of Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Tso NU6.3 mɔ̃ ƒe sewo trɔtrɔ megbe la, Orchard gaƒuƒoƒo la meɖoa ga yeyewo o, eye gakotokuwo ate ŋu atsɔ ga aɖo Ironwood gaƒuƒoƒo la me. Gaƒuƒoƒo ɖesiaɖe ƒe nɔnɔme la, kpɔ [Ɖe ɣaɣla gaƒuƒoƒowo](/using-zcash/shielded-pools).

## Gaʋuʋu ƒe balans kple ɣaɣla

Le teƒe aɖewo, abe gaƒuƒoƒowo dome gaɖoɖo ene la, gaɖoɖi la ate ŋu adze ame si le kpɔm le go bubu la ŋkume. Gaƒuƒoƒo ɖesiaɖe si value balance li, si wotu tso homomorphic commitments me, eye wòɖea ɖase be gaʋuʋu si le gaƒuƒoƒo la me sɔ, eye wòtsia nuwɔ̃tsɔtsɔ ŋu. Kpɔ [ZIP 209: Tsia ɖoɖonu ƒe Gaʋuʋu Gaƒuƒoƒo Balans siwo le Eƒe Kpɔɖeŋu ƒe Mɔnu Dzi](https://zips.z.cash/zip-0209).

## Gakotoku tiaɖoɖo

Tia gakotoku si wòle dedie me, si tsɔa nu si gaɖoɖo aɖe afia, si ame bubuwo akpɔ le wò ɖoɖo send le ŋgɔ. Gakotokuwo ƒe nyatakakawo le [Gakotokuwo](/wallets) axa la fia gakotoku siwo le dedie me, kple siwo dea gaƒuƒoƒo yeyewo ŋu. Gakotoku siwo mewɔa dɔ o la mate ŋu adze mɔ̃ ƒe sewo trɔtrɔ yome o, eye ele be woagazã wo na ga yeye o.

## Nuxlɔ̃ame bubuwo

- [Gaɖoƒe Ɖeka](/zcash-tech/unified-addresses)
- [Ɖe ɣaɣla gaƒuƒoƒowo](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): series la blibo
