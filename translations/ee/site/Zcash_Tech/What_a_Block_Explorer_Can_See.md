<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/What_a_Block_Explorer_Can_See.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Nukae si block explorer ate ŋu akpɔ le Zcash

> Block explorer fia ɖoɖonu la ƒe akpa si le gbɔgbɔe. Le Zcash la, esia nye nuwo ƒe ʋuʋuɖi [transparent] ƒe dɔwɔwɔ kple gaƒuƒoƒo siwo ɣaɣla [shielded] la ƒe dzɔƒe, menye nu siwo dzɔna wo dome o.

## TL;DR

- Le Bitcoin dzi la, block explorer fia nu sia nu: amesi ɖo ga, amesi xɔe kple gaƒoƒo.
- Le Zcash la, esia nye nuwo ƒe ʋuʋuɖi ƒe dɔwɔwɔ ko.
- Explorer ate ŋu akpɔ ga nɔviwo yi gaƒuƒoƒo si ɣaɣla me eye wòado goe, gake menye nu siwo dzɔna eme o.
- Gaɖoɖo siwo katã ɣaɣla la me fia amesi ɖo ga, amesi xɔe kple gaƒoƒo o.
- "Ga si ɣaɣla" ƒe nyatakaka siwo le gbɔgbɔe la ɖoa teƒe ɖe anyi, elabena dɔwɔwɔ si ɣaɣla ŋutɔ la, womate ŋu akpɔe tso goƒe o.

## Gaɖoƒe ƒe dzesi ƒomeviwo

Zcash li kple nuwo ƒe ʋuʋuɖi kple ɣaɣla ƒe gaɖoƒe ƒe dzesiwo, eye gakotoku geɖe tsãna la wòna gaɖoƒe ƒe dzesi ɖeka si nye nu sia nu ƒe nuɖoɖo.

- **Nuwo ƒe ʋuʋuɖi ƒe gaɖoƒe ƒe dzesiwo** dze egɔme kple `t` eye wònɔ abe Bitcoin ƒe gaɖoƒe ƒe dzesiwo ene. Gaɖiɖiwo kple fexexe [payment]wo le gbɔgbɔe.
- **Gaɖoƒe ƒe dzesi siwo ɖo nuwo katã ƒu** dze egɔme kple `u1` ([ZIP 316](https://zips.z.cash/zip-0316)). Gaɖoƒe ƒe dzesi si ɖo nuwo katã ƒu la ate ŋu ade xɔxɔƒe geɖe, siwo dome ɣaɣla tɔwo hã le, eye gakotoku tia xɔxɔƒe si nyo wu. ZIP 316 ƒe ŋgɔgbeŋɔŋlɔ ƒe tɔtrɔ ate ŋu atrɔ nuŋɔŋlɔ ƒe ŋgɔgbeŋɔŋlɔwo, eye nenye be èlé wo ɖe asi la, kpɔ ZIP.
- **Gaɖoƒe ƒe dzesi siwo ɣaɣla tsã** dze egɔme kple `zs` (Sapling) alo `zc` (Sprout). Mɔ̃a ate ŋu akpɔ be gaɖoɖo si ɣaɣla la nye nyateƒe, evɔ menya amesi ɖo ga, amesi xɔe alo gaƒoƒo la o.

## Nukae si explorer kpɔna, le gaɖoɖo ƒomeviwo nu

| Gaɖoɖo | Amesi ɖo ga | Amesi xɔe | Gaƒoƒo |
|---|---|---|---|
| Nuwo ƒe ʋuʋuɖi nɔviwo | Wòle ɖe dzesi me | Wòle ɖe dzesi me | Wòle ɖe dzesi me |
| Nuwo ƒe ʋuʋuɖi me yi ɣaɣla me (ɣaɣlaɖoɖo) | Wòle ɖe dzesi me | Wòɣaɣla | Wòle ɖe dzesi me |
| Ɣaɣla me yi nuwo ƒe ʋuʋuɖi me (ɣaɣlaɖaɖa) | Wòɣaɣla | Wòle ɖe dzesi me | Wòle ɖe dzesi me |
| Ɣaɣla nɔviwo | Wòɣaɣla | Wòɣaɣla | Wòɣaɣla |
| Ɣaɣla ƒe gaƒuƒoƒo eve dome | Wòɣaɣla | Wòɣaɣla | Wòle ɖe dzesi me |

Le xe sia xe me la, nya bubuwo le gbɔgbɔe: ɣe si wo ku gaɖoɖo la, eƒe lolome, eƒe adzɔ kple gaɖoɖo ƒe nuwo ƒe xexlẽme, nuwo siwo do go alo ɣaɣla ƒe dɔwɔwɔwo ƒe xexlẽme.

ZEC ƒe ga si le gaƒuƒoƒo si ɣaɣla la me la hã le gbɔgbɔe, ale mɔ̃a ate ŋu aɖe afia be wometsɔ ga aɖeke wɔ tso nu me o.

## Gaƒuƒoƒo geɖe, mɔli ɖeka

Zcash li kple gaƒuƒoƒo si ɣaɣla ene: Sprout, Sapling, Orchard kple Ironwood. Ironwood dze dɔ wɔwɔ gɔme le July 28, 2026, eye tso esia gbe la, Orchard nye gaƒuƒoƒo si nu woate ŋu aɖe ga ko, ale ga yeye si ɣaɣla la yina Ironwood me. Orchard mexɔa fexexe o azɔ, eye ga si le eme la anɔ eme va se ɖe esime ètsɔe ayi teƒe bubu, bɔbɔe, eye ɣeyiɣi aɖeke meɖo enu o. Kpɔ [Ironwood](/zcash-tech/ironwood).

Gaɖiɖi tso gaƒuƒoƒo ɖeka me yi bubu me la tso gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe [turnstile] dzi, eye gaƒoƒo si yi la le gbɔgbɔe. Amesi ɖo ga, amesi xɔe kple gaɖoƒe ƒe dzesiwo la ɣaɣla. Esia tae explorer ate ŋu afia ga si le Orchard me la tso la yi Ironwood me le tsɔtsɔe vovoɖoɖo me. Kpɔ [Gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe](/zcash-tech/the-turnstile).

## Nukae si explorer mate ŋu akpɔ o

- Amesi ɖo ga, amesi xɔe kple gaƒoƒo le gaɖoɖo si ɣaɣla bliboe me.
- Gaɖiɖi si le gaɖoƒe ƒe dzesi si ɣaɣla ɖeka dzi.
- Nukae si dzɔna na ga siwo le gaƒuƒoƒo me.

Ne èbia raw data la, nu siwo nye amesi ɖo ga kple amesi xɔ ga si ɣaɣla la ƒe akpawo gbɔna ƒe eme me o. Menye be explorer lée ɣaɣla le eƒe didi nu o: womelɔ̃ wo ɖe ɖoɖonu la dzi le nɔnɔme si ame ate ŋu axlẽe me hafi o. Woɣaɣla nyatakaka la, eye ame si le [nukpɔsafui](/zcash-tech/viewing-keys) si dze la koe ate ŋu axlẽe.

Nuɖoɖo ɖeka si nyo be nànyae li. Nukula ate ŋu axɔ eƒe gaɖoɖoƒe ƒe fetu le gaɖoƒe ƒe dzesi si ɣaɣla dzi, gake coinbase ƒe nuwo siwo do go la le gbɔgbɔe ([ZIP 213](https://zips.z.cash/zip-0213)): wozãa fufui si dzi wometrɔna o, si fia gaɖoƒe ƒe dzesi la kple gaƒoƒo la. Gaɖoƒe ƒe dzesi si ɣaɣla la mewɔa nukuku ƒe fetu la ɣaɣla o.

## Nu tae esia vevie

**Wò ɣaɣla tso numeɖeɖe si le xexlẽdzesiwo me, menye tso hadome aɖe dzi ɖe dzi o.** Nyatakakadzela mate ŋu akpɔ gaɖoɖo si ɣaɣla la me, ne eɖi be yeawɔe hã.

**Ga si ɣaɣla ƒe akpa si le gbɔgbɔe ƒe xexlẽme la ɖea ɣaɣla ŋu kpɔɖeŋu ɖe anyi.** Dɔwɔlawo ate ŋu axlẽ nu si tso mɔli si le gbɔgbɔe la dzi ko, ale womate ŋu axlẽ dɔwɔwɔ si ɣaɣla bliboe la tso goƒe o.

**Gaƒuƒoƒo si wòwowoe la de bubu na ame sia ame.** Ame siwo zãa gaɖoƒe ƒe dzesi siwo ɣaɣla la sɔ gbɔ la, afi si ɣaɣlaƒe le ame ɖeka ƒe fexexe si ɣaɣla la teƒe la zu tsitsi.

## Zã esia le dɔwɔwɔ me

- Zã gakotoku si tsãna la wòna ɣaɣla ƒe gaɖoƒe ƒe dzesiwo, abe [ZODL](https://zodl.com) alo [Zingo!](https://www.zingolabs.org/) ene. Kpɔ [Gakotokuwo](/using-zcash/wallets) be nàkpɔ nu siwo wòate ŋu azã fifia.
- Ne èxɔ ZEC le gaɖoƒe ƒe dzesi si le gbɔgbɔe dzi la, tsɔe yi gaɖoƒe ƒe dzesi si ɣaɣla me hafi nàwɔ fexexe kple e.
- Ne ète ŋu la, ɖo fexexe ɖe gaɖoƒe ƒe dzesi si ɣaɣla dzi. Fexexe sia sia si le nuwo ƒe ʋuʋuɖi dzi la le gbɔgbɔe bliboe, eye esi ɣaɣla la mele gbɔgbɔe o.
- Ŋlɔe ɖe ta be ɣaɣlaɖoɖo kple ɣaɣlaɖaɖa fia gaƒoƒo la.

## Biabia siwo wòtsɔna

<FaqItem q="Can a block explorer see my balance?">

Le nuwo ƒe ʋuʋuɖi ƒe gaɖoƒe ƒe dzesiwo ko. Le ga siwo ɣaɣla la ŋu la, explorer kpɔa gaƒuƒoƒo ƒe gaƒoƒo blibowo, menye gaɖiɖi si le gaɖoƒe ƒe dzesi ɖeka dzi o.

</FaqItem>

<FaqItem q="If I shield ZEC, can anyone tell I did?">

Ɛ̃. Gaɖoɖo si ɣaɣla la ƒe nuwo ƒe ʋuʋuɖi ƒe akpa kple eƒe gaƒoƒo la le gbɔgbɔe. Nu siwo dzɔna emegbe le gaƒuƒoƒo la me la mele gbɔgbɔe o.

</FaqItem>

<FaqItem q="Can someone read my shielded transactions with my address?">

Ao. Gaɖoƒe ƒe dzesi la ɖea mɔ na ame be woaɖo ga ɖe wò gbɔ ko. Woaxlẽ wò ŋutinya la, nukpɔsafui hiã, eye wòe tia be yeatsɔe ana ame alo mátsɔe ana ame.

</FaqItem>

<FaqItem q="Why do shielded stats look small?">

Explorers ate ŋu axlẽ nu si tso mɔli si le gbɔgbɔe la dzi ko, ale woxlẽa dɔwɔwɔ siwo ɣaɣla bliboe la ɖe te.

</FaqItem>

## Nuŋlɔɖiwo

- [Zcash: ɣaɣla kple dedienɔnɔ ƒe ɖoɖowo](https://z.cash/support/security/privacy-security-recommendations/)
- [Ecosystem si ɣaɣla (Electric Coin Company)](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Ale si Zcash mɔ̃wɔwɔ la wɔa dɔ](https://z.cash/technology/)
- [ZecBlock](https://zecblock.com/)

## Nyatakakawo ƒe akpa siwo sɔ kple esia

- [Zcash ƒe gɔmeɖeɖe](/start-here/what-is-zec-and-zcash)
- [Gaƒuƒoƒo siwo ɣaɣla](/using-zcash/shielded-pools)
- [Nukpɔsafuiwo](/zcash-tech/viewing-keys)
- [Gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe](/zcash-tech/the-turnstile)
- [zk-SNARKs](/zcash-tech/zk-snarks)
