# Zero to Zero Knowledge: Gaɖoɖowo ƒe ʋuʋuɖi kple ɣaɣla gaɖoɖowo kple Gaɖoƒe ƒe Dzesi Ɖeka

**Kpekpeɖeŋu ƒe ƒoƒo:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash liã gaɖoɖowo ƒe dzesi eve: nuwo ƒe ʋuʋuɖi kple ɣaɣla, eye wò liã mɔ si wòato tsɔ woƒe gaɖoƒe ƒe dzesiwo ƒo xlã, si nye Gaɖoƒe ƒe Dzesi Ɖeka. Axadɔ sia ɖe tovoɖoawo me, ale si wòawɔ Gaɖoƒe ƒe Dzesi Ɖeka, kple nu si wòadi be wòakpɔ le gakotoku me.

## Nuwo ƒe ʋuʋuɖi kple ɣaɣla gaɖoɖowo

| | Nuwo ƒe ʋuʋuɖi | ɣaɣla |
|---|---|---|
| Gaɖoƒe ƒe dzesiwo | t-gaɖoƒe ƒe dzesiwo (Base58Check) | Gaɖoƒe ƒe dzesiwo na ɣaɣla gaƒuƒoƒo (Sapling, Orchard, kple gaƒuƒoƒo siwo va emegbe) |
| Nu kae le ʋuʋu me | Nuɖoɖola, xɔla kple gaƒe nɔnɔme, abe ale si le Bitcoin ene | Naneke si meɖo le ɖaseɖigbalɛ si ɖee fia be gaɖoɖo la nyo o |
| Ale si ɣaɣla wɔa dɔ | Mawu | Zero-knowledge ɖaseɖigbalɛwo |

"ɣaɣla gaɖoɖo" fia gaɖoɖo ɖe sia ɖe si ƒe gaɖoƒe ƒe dzesiwo le ɣaɣla gaƒuƒoƒo me. Gaɖoɖo ƒe asixɔxɔʋu tsɔtsɔ tso gaƒuƒoƒo ɖeka me yi bubu me ate ŋu aɖe gaƒe nɔnɔme afia ame si le ŋgɔ, esia ta wotsɔ gaƒuƒoƒoawo ƒe gaƒe ƒoƒowo kpɔa (kpɔ [Gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe](/zcash-tech/the-turnstile)).

## Gaɖoƒe ƒe dzesiwo ƒe ɖoɖowo

| Ɖoɖo | Encoding | Ŋuti nya |
|---|---|---|
| Nuwo ƒe ʋuʋuɖi | Base58Check | Le ʋuʋu me, abe Bitcoin ene |
| Sapling | Bech32 | ɣaɣla |
| Gaɖoƒe ƒe Dzesi Ɖeka (UA) | Bech32m | Ƒoa xɔlawo geɖe ƒo ɖe gaɖoƒe ƒe dzesi ɖeka me |

Ɖoɖo ɖe sia ɖe lolo wu esi nɔ etsɔme, eye QR codewo hã lolo ɖe edzi.

## Ale si Gaɖoƒe ƒe Dzesi Ɖeka wɔa dɔ

UA nye gaɖoƒe ƒe dzesi ɖeka si ƒoa xɔla ɖeka ɖe gaƒuƒoƒo ɖesiaɖe me, si wòta la zãa. Nuɖoɖola ƒe gakotoku tia xɔla nyuitɔ si wòate ŋu azã, ale be nuɖoɖola la mehiã be wòatia gaƒuƒoƒo aɖeke o.

Le eme (ZIP 316):

- Wotsɔ **typecode**, **length** kple **address data** ɖo receiver ɖe sia ɖe ƒe nɔnɔme.
- Typecodeawo nye: `0x00` nuwo ƒe ʋuʋuɖi (P2PKH), `0x01` nuwo ƒe ʋuʋuɖi (P2SH), `0x02` Sapling, `0x03` Orchard.
- Wotsɔ receiverawo ƒoa ɖe wo nɔewo ŋu, eye emegbe wotsɔ Bech32m ƒoa wo ɖo.
- UA la ele be wòanye ɣaɣla receiver ɖeka ƒe asi nu, ale be ɣaɣla le mɔ dzi ɣesiaɣi. Sprout gaɖoƒe ƒe dzesiwo mate ŋu anɔ UA me o.

Specification bliboa: [ZIP 316: Gaɖoƒe ƒe Dzesi Ɖeka](https://zips.z.cash/zip-0316). Kpɔ hã [Gaɖoƒe ƒe dzesiwo ƒe ɖoɖo ɖeka](/zcash-tech/unified-addresses).

## Nu ka ta Gaɖoƒe ƒe Dzesi Ɖeka hiã

- **Le bɔbɔe na gatrɔƒewo kple asitsala.** Gaɖoƒe ƒe dzesi ɖeka ate ŋu axɔ ɣaɣla nunɔamesiwo le dedie me, si mehiã be woawɔ mɔ bubu na gaƒuƒoƒo ɖe sia ɖe o.
- **Wòle ŋgɔ ɖoɖo ƒe trɔtrɔwo ŋuti.** Gaƒuƒoƒo yeye ate ŋu atsɔ receiver yeyewo kpe ɖe eme, eye esia meɖea gakotoku xɔxɔtɔwo gbe o, eye meaɖea gaɖoƒe ƒe dzesi siwo amewo zãna la ƒe dɔwɔwɔ nu o.
- **ɣaɣla le edzi tso gɔmedzedze.** Esi UA ɖesiaɖe li ɣaɣla receiver ta la, esazãna tsɔa asixɔxɔʋu ɖoa ɣaɣla gaƒuƒoƒowo ŋu.

## Orchard kple Actions

Orchard gaƒuƒoƒo va wɔ **Actions**. Action ɖea nu si Sapling kpɔna abe Spend kple Output siwo le wo nɔewo ŋu la me ɖe adzɔgbeɖeɖe ƒe asixɔxɔ ɖeka me. Esia wɔa viɖe eve:

- Actionwo katã le gaɖoɖo me zãa **anchor ɖeka**, si ɖea metadata ƒe ɖeɖe ɖe bɔbɔe.
- Ƒoƒo ƒe ɖoɖo ƒu ɖeka la na be woate ŋu asɔ Halo 2 ɖaseɖigbalɛ ƒe ɖoɖo ɖo nyuie.

Daira-Emma Hopwood ɖe Anchor ƒe nɔƒewo me le [Explaining the Security of Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3) me.

Tso NU6.3 upgrade megbe la, Orchard gaƒuƒoƒo la xexe ɖe nu si wògaya o me eye gakotokuwo ate ŋu atso ga le eme yi Ironwood gaƒuƒoƒo me. Gaƒuƒoƒo ɖe sia ɖe ƒe nɔnɔme ŋuti la, kpɔ [ɣaɣla gaƒuƒoƒowo](/using-zcash/shielded-pools).

## Asixɔxɔ ƒe ƒoƒo kple ɣaɣla

Le teƒe aɖewo, abe gaɖoɖo si le gaƒuƒoƒowo dome ene la, ame si le ŋgɔ ate ŋu akpɔ gaƒe nɔnɔme. Gaƒuƒoƒo ɖesiaɖe li asixɔxɔ ƒe ƒoƒo, si wotsɔ homomorphic commitmentwo wɔ, eye esia ɖee fia gaƒuƒoƒo la me asixɔxɔ ƒe ƒoƒo katã, eye wòxea nuwɔna si meɖe asi le eme o. Kpɔ [ZIP 209: Ɖo se be Gaƒuƒoƒo ƒe Asixɔxɔ ƒoƒo ƒe xexlẽme maɖo ɖe xexlẽme ƒe mɔ nu o](https://zips.z.cash/zip-0209).

## Gakotoku tɔxɛ

Tia gakotoku si wòŋlɔa nu yeye ɖe edzi, eye wòɖea nu si gaɖoɖo aɖe aklẽ le adzi hafi wòɖo gaɖoɖo la. Gakotoku siwo wòŋlɔa nu yeye ɖe edzi kple esiwo zãa gaƒuƒoƒo yeyewo le gakotokuwo ƒe kpɔɖeŋu si le [Gakotokuwo](/wallets) axadɔ dzi. Gakotoku siwo mèŋlɔa nu yeye ɖe wo dzi o mate ŋu akpɔ mɔ̃ ƒe sewo trɔtrɔwo yome o, eye mele be woazã wo na ga yeye o.

## Nuxlɔ̃ame bubu

- [Gaɖoƒe ƒe dzesiwo ƒe ɖoɖo ɖeka](/zcash-tech/unified-addresses)
- [ɣaɣla gaƒuƒoƒowo](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): kpekpeɖeŋu ƒe ƒoƒo bliboa
