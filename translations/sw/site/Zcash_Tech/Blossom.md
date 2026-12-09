<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Blossom.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Blossom

Blossom ilifanya Zcash block kufika karibu mara mbili ya kasi, bila kubadilisha kiasi cha ZEC ambacho mtandao huunda baada ya muda. Ilianza kutumika kwenye mtandao mkuu katika block ya 653,600 tarehe 11 Desemba 2019 (UTC).

> **Rekodi ya kihistoria.** Ukurasa huu unaeleza Blossom jinsi ulivyokuwa ulipoanza kutumika tarehe 11 Desemba 2019. Maboresho ya baadaye ya mtandao huenda yalibadilisha sheria hizi. Ili kujua hali ya sasa, tazama [Maboresho ya Mtandao](/start-here/network-upgrades).

## Kwa muhtasari

| | Kabla ya Blossom | Baada ya Blossom |
|---|---|---|
| **Muda unaolengwa kati ya block** | Sekunde 150 | Sekunde 75 |
| **Zawadi ya block** | Zawadi kamili | Imepunguzwa kwa nusu |
| **Kipindi cha kupunguzwa kwa nusu** | block 840,000 | block 1,680,000 |
| **ZEC zinazoundwa kwa kila kipindi cha muda** | Haibadiliki | Haibadiliki |

Blossom ni Zcash [uboreshaji wa mtandao](../start-here/network-upgrades) (network upgrade), uliotekelezwa kupitia [ZIP 206](https://zips.z.cash/zip-0206). Mabadiliko yake makuu ya makubaliano (consensus) yamefafanuliwa katika [ZIP 208](https://zips.z.cash/zip-0208). Electric Coin Company iliongoza na kutangaza uboreshaji huo.

## Kwa nini ni muhimu

Unapotuma muamala (transaction) wa ZEC, unasubiri block ili kuuthibitisha. Blossom ilipunguza kwa nusu muda unaotarajiwa wa kusubiri uthibitisho huo wa kwanza na kuwezesha mnyororo (chain) kubeba miamala zaidi katika muda uleule. Ilifanya hivyo bila kuunda ZEC zaidi na bila kubadilisha muda wa kupunguzwa kwa nusu kwa siku zijazo.

## Block za kasi zaidi

Muda unaolengwa kati ya block ni muda ambao mtandao unakusudia upite kati ya block moja na inayofuata. Blossom ilipunguza muda huo kutoka sekunde 150 hadi sekunde 75 ([ZIP 208](https://zips.z.cash/zip-0208)). Block hupatikana kupitia thibitisho la kazi (proof of work), kwa hiyo muda halisi kati yake hutofautiana, lakini lengo sasa ni kupata block moja takriban kila sekunde 75.

Matokeo yake ni mambo mawili:

1. **Uwezo mkubwa zaidi.** Block hufika karibu mara mbili ya mara nyingi, kwa hiyo mnyororo unaweza kubeba takriban mara mbili ya miamala kwa kila kipindi cha muda.
2. **Uthibitisho wa kwanza wa haraka zaidi.** Hutasubiri muda mrefu hadi block inayofuata.

![Before Blossom the block target was 150 seconds with slower confirmations and lower throughput. After Blossom the target is 75 seconds with faster confirmations and roughly double the throughput](/content-images/blossom-block-spacing-50b6bfbacc.webp)

## Kudumisha utoaji thabiti

Block za kasi zaidi huibua swali: kama Zcash ingetengeneza block mara mbili zaidi na kila moja bado ikatoa zawadi ileile, mtandao ungeunda ZEC kwa kasi mara mbili zaidi. Blossom huepuka hali hiyo kwa hatua mbili:

1. Ilipunguza **zawadi ya kila block kwa nusu**.
2. **Iliongeza kipindi cha kupunguzwa kwa nusu maradufu**, kutoka block 840,000 hadi block 1,680,000 ([ZIP 208](https://zips.z.cash/zip-0208)).

Block maradufu, kila moja ikitoa nusu ya zawadi, hujumlisha kiasi kilekile cha ZEC kwa kila kipindi cha muda. Ratiba ya usambazaji na muda wa kupunguzwa kwa nusu kwa siku zijazo, kwa muda halisi, havikubadilika.

![How Blossom keeps issuance steady: 75 second blocks arrive twice as often, the per-block reward is halved, the halving interval is doubled, so total emission over time stays the same](/content-images/blossom-emission-balance-f2443e29ab.webp)

## Uboreshaji wa lazima

Blossom ulikuwa mabadiliko ya makubaliano ya pande mbili, kwa hiyo kila node ilipaswa kuboreshwa ili iendelee kufuata mnyororo ([ZIP 206](https://zips.z.cash/zip-0206)). Ulianza kutumika katika block ya 653,600 na una kitambulisho chake cha tawi la makubaliano, lebo inayowezesha node na miamala kuthibitisha kuwa zinafuata sheria za Blossom. Ulitumia utaratibu wa kawaida wa maboresho ya mtandao wa Zcash ([ZIP 200](https://zips.z.cash/zip-0200)).

## Blossom iko katika nafasi gani

Blossom ulikuwa uboreshaji wa tatu wa mtandao wa Zcash, baada ya Overwinter na Sapling na kabla ya Heartwood na Canopy. Sapling iliboresha upya kriptografia ya faragha (shielded). Blossom ulihusu kupanua uwezo na kasi, na haukuongeza vipengele vipya vya faragha.

## Kamusi ya istilahi

| Istilahi | Maana kwa lugha rahisi |
|---|---|
| Muda unaolengwa kati ya block | Muda ambao mtandao unakusudia upite kati ya block moja na inayofuata |
| Zawadi ya block | ZEC mpya inayoundwa na kutolewa wakati kila block inachimbwa |
| Kipindi cha kupunguzwa kwa nusu | Idadi ya block zinazopita kati ya kila upunguzaji wa zawadi ya block kwa nusu |
| Kitambulisho cha tawi la makubaliano | Lebo inayoonyesha seti ya sheria za mtandao ambazo node au muamala unafuata |
| Mabadiliko ya makubaliano ya pande mbili | Mabadiliko ya sheria ambayo kila node lazima iyakubali ili iendelee kuwa kwenye mtandao |
| Uboreshaji wa mtandao (NU) | Mabadiliko yaliyoratibiwa ya sheria za makubaliano za Zcash, yanayoanza kutumika kwenye urefu maalum wa block |

## Maswali ya kawaida

<FaqItem q="Does Blossom change how much ZEC exists or when halvings happen?">

Hapana. Zawadi ya kila block ilipunguzwa kwa nusu na kipindi cha kupunguzwa kwa nusu kiliongezwa mara mbili kwa wakati mmoja, kwa hiyo kiasi cha ZEC kinachoundwa kwa kila kipindi cha muda, pamoja na muda wa upunguzaji wa nusu wa siku zijazo, vilibaki vilevile.

</FaqItem>

<FaqItem q="Does Blossom change my ZEC or my privacy?">

Hapana. Blossom ilibadilisha muda wa block na hesabu ya zawadi. Haikuathiri salio lako wala miamala yako ya faragha.

</FaqItem>

<FaqItem q="What does 75 seconds actually mean?">

Ni muda unaolengwa, si dhamana. Block hupatikana kupitia thibitisho la kazi, kwa hiyo muda halisi kati ya block hutofautiana. Mtandao unalenga kupata block moja takriban kila sekunde 75 badala ya kila sekunde 150.

</FaqItem>

<FaqItem q="Did I have to do anything when Blossom activated?">

Ikiwa uliendesha full node, ulihitaji kuisasisha, kwa sababu Blossom ulikuwa wa lazima. Ikiwa ulitumia pochi, ulihitaji toleo linalotumia sheria mpya.

</FaqItem>

<FaqItem q="Why halve the block reward at all?">

Kwa sababu sasa block zinakuja mara mbili ya kasi. Kupunguza zawadi ya kila block kwa nusu huzuia mtandao kuunda ZEC kwa kasi mara mbili zaidi.

</FaqItem>

## Hakiki uelewa wako

**Blossom ilifanya block za Zcash zifike karibu mara mbili ya mara nyingi. Kwa nini hilo halikuongeza mara mbili kasi ya kuundwa kwa ZEC mpya?**

Kwa sababu Blossom pia ilipunguza zawadi ya kila block kwa nusu na kuongeza mara mbili kipindi cha kupunguzwa kwa nusu. Block maradufu, kila moja ikitoa nusu ya zawadi, hujumlisha kiasi kilekile cha ZEC kwa kila kipindi cha muda.

## Nyenzo

- [ZIP 208: Muda Mfupi Zaidi Unaolengwa Kati ya Block](https://zips.z.cash/zip-0208)
- [ZIP 206: Utekelezaji wa Uboreshaji wa Mtandao wa Blossom](https://zips.z.cash/zip-0206)
- [Blossom Uboreshaji wa Mtandao](https://z.cash/upgrade/blossom/)
- [Blossom Uboreshaji Huongeza Kasi, Uwezo wa Kupanuka na Uwezo wa Kubeba Miamala (Electric Coin Company)](https://electriccoin.co/blog/blossom-upgrade-improves-speed-scalability-capacity/)

## Tazama pia

- [Zcash Maboresho ya Mtandao](../start-here/network-upgrades)
- [Zcash Sera ya Fedha](../start-here/zcash-monetary-policy)
- [Zcash ni nini na ZEC na Zcash](../start-here/what-is-zec-and-zcash)
- [Full Nodes](../zcash-tech/full-nodes)
- [NU6.1](../zcash-tech/nu6-1)

---

Mfululizo: [Faharasa ya Maboresho ya Mtandao](../start-here/network-upgrades) · Iliyotangulia: [Sapling](../zcash-tech/sapling) · Inayofuata: [Heartwood](../zcash-tech/heartwood)
