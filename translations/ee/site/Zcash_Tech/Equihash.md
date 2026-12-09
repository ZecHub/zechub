<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Equihash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Axa ƒe aɖaŋlɔ"/>
</a>

# Equihash

> Equihash nye proof-of-work fiamɔnu Zcash si nukula woɖe fia be woawɔ gaɖoɖowo ƒuƒoƒe. Zcash zã e kple n = 200 kple k = 9 ƒe dzidzime tso esi ɖoɖonu la dze egɔme le October 2016 me.

Nu si nàkpɔ: fiamɔnu ka Equihash nukula gɔ̃ hã ɖe fia, nu ka tae ehiã ŋkuɖodzinu geɖe be woaɖe fia eye ehiã ŋutɔ aɖeke o be woatsɔ akpɔe, afi si ɖoɖo la le gaɖoɖowo ƒuƒoƒe me, ale si sesẽna na gaɖoɖowo ƒuƒoƒewo va le sekɔnd 25 siaa me, kple ale si dzodzro le nukuku mɔ̃ ƒe nuŋlɔɖiwo ŋu le 2018 me wu enu.

Equihash nye memory-hard proof of work si Alex Biryukov kple Dmitry Khovratovich, siwo tso University of Luxembourg, wɔ eye woɖe fia le NDSS symposium me le February 2016. Wotu e ɖe generalized birthday problem ŋu: tso pseudorandom string didiwo ƒe xexlẽme, di wo ƒe ƒomevi sue aɖe si ƒe XOR nye zero. Zcash ƒe mɔ̃ ƒe ɖoɖoŋlɔlawo tsɔe kpe ɖe testnet alpha ŋu le April 2016, eye wotrɔ SHA-256d proof of work si Bitcoin zã. [protocol specification](https://zips.z.cash/protocol/protocol.pdf) ƒe nya vevie la gblɔ be: Zcash "Wodo to be woama nukuku ƒe ƒomevi ɖeka ƒe dziɖuɖu ƒe kuxi la gbɔ, to Equihash memory-hard proof-of-work algorithm ƒe zazã me."

Nu ka tae esia le vevie. Proof of work na Zcash ƒe ŋutinya ƒe trɔtrɔ xɔ asi sesẽ. Gaɖoɖowo ƒuƒoƒe siaa ele be wòatsɔ Equihash ƒe ɖoɖo nyuie ava, eye ɣaɣla dzesi ŋɔŋlɔlawo do ɖoɖonu nyuie si me dɔ geɖe ɖo. Fiamɔnu ƒe tɔtrɔ hã ɖo nukuku mɔ̃ ƒe nuŋlɔɖi ka woate ŋu azã, esia ta Equihash zu hamea ƒe dzodzro gãtɔ aɖe ƒe titina.

## TL;DR

- **Nu si wònye:** Memory-hard proof of work si woɖo ɖe generalized birthday problem ŋu ([Biryukov and Khovratovich, 2016](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf)).
- **Zcash ƒe version:** N = 200 kple k = 9 le Mainnet kple Testnet dzi. Ɖoɖo aɖe nye nɔƒe 512 le string 2,097,152, si ɖe sia ɖe me bit 200 le, ƒe xexlẽme; wo wɔe kple BLAKE2b tso gaɖoɖowo ƒuƒoƒe ƒe ta me.
- **Wode e ɖe ŋgɔ na aɖe ta:** Ɖoɖo ɖelawo tso Zcash ƒe 2016 nukula ƒe ƒomevi ƒe dɔmede me hia RAM MiB 144 le ŋgɔ be woakpɔ ɖoɖowo katã alo de pɔ, eye dudu ɖeka kpɔ ɖoɖo 1.88 le avɔ me. Ɣaɣla dzesi ŋɔŋlɔla aɖe kpɔ ɖoɖo aɖe to string 512 ko ƒe gbugbɔwɔwɔ me.
- **Gaɖoɖowo ƒuƒoƒe ƒe kpekpeɖeŋu:** Ɖoɖo byte 1,344 la ge ɖe gaɖoɖowo ƒuƒoƒe ƒe ta me, eye SHA-256d ƒe hash na ta blibo la ele be wòanɔ target si woɖe fia le `nBits` me la te alo wòanɔ e me.
- **Sesẽna:** Wogbugbɔ bu eaƒe kpɔe le gaɖoɖowo ƒuƒoƒe siaa megbe. Tso [NU7](./NU7.md) dzi la, eɖo ta be gaɖoɖowo ƒuƒoƒe ɖeka nanɔ le sekɔnd 25 siaa me, eye ebu avɔ tso gaɖoɖowo ƒuƒoƒe 102 mamlɛtɔwo me.
- **ASICs:** Equihash nukuku mɔ̃ ƒe nuŋlɔɖi va le 2018. Hamea ƒe panel si Zcash Foundation kplɔ la vote be ASIC resistance manye nusi woana tɔgbui o, eye Zcash metrɔ eƒe proof of work kpɔ o.
- **Ŋgɔ li:** [Crosslink](./Crosslink_Protocol.md), si nye Shielded Labs ƒe ɖoɖo, atsɔ proof-of-stake finality akpe ɖe eŋu, gake wòatsɔ proof-of-work nukuku ayi edzi. Menɔ dɔ wɔm le Mainnet dzi o.

## Nɔnɔmetata ƒe kpɔɖeŋu

Bu be wotsɔ katã alo kpe ɖe card million eve ŋu na wò, eye woŋlɔ dzesi random si ƒe didime nye 200 ɖe card siaa dzi; dzesi sia ɖo ɖe gaɖoɖowo ƒuƒoƒe si nèdi be nàku ŋu. Wò dɔe nye be nàdi card 512 si ƒe dzesiwo tututu ɖe nu sia nu me ne nàtsɔ wo ɖe ŋgɔ. Mɔ si wozãna le nyateƒe me nye be woawɔ dɔ le ƒeɖuƒeƒe me: Ƒo card siwo ƒe dzesi 20 gbãtɔ sɔ kple wo nɔewo, ekema nàƒo woƒe ƒoƒowo le dzesi 20 si gbɔna ŋu, eye nàyi edzi nenema, ƒeɖuƒeƒe asieke katã. Èhia kplɔnu gã aɖe be nàtsɔ cardwo ada ɖe edzi, eye kplɔnu ma nye memory. Ame si le wò ƒe ŋuɖoɖo kpɔm la mehia kplɔnu aɖeke o: nètsɔ card ƒe xexlẽmewo na e, eye wòagbugbɔ ta card mawo ko, akpɔ be dzesiwo tututu kple be woƒo wo ƒe pairwo ɖe mɔ nyuie nu.

## Ale si nukula aɖe di ɖoɖo

Sewo la le [protocol specification](https://zips.z.cash/protocol/protocol.pdf) ƒe akpa 7.7.1 kple 5.4.1.11 me.

1. **Tsɔ ta la si me ɖoɖo mele o.** Nu si wotsɔ adze egɔme nye gaɖoɖowo ƒuƒoƒe ƒe version, gaɖoɖowo ƒuƒoƒe si va yi ƒe hash, Merkle ƒe root, gaɖoɖowo ƒuƒoƒe ƒe adzɔgbeɖeɖe ƒe hash, gaƒeɣi, `nBits` kple nonce byte 32.
2. **Wɔ xexlẽme la.** Wotsɔ BLAKE2b, si woŋlɔ eye wotsɔ `ZcashPoW` kple n kple k ƒe asixexlẽmewo ɖe eŋu, wɔ dɔ ɖe nu sia kple counter aɖe ŋu. Yɔyɔ ɖeka ɖe byte 50, si nye string bit 200 eve, ta yɔyɔ 1,048,576 wɔ string 2,097,152 blibo la.
3. **Di e.** Di nɔƒe vovovo 512 le xexlẽme la me si ƒe stringwo ƒe XOR nye zero. Equihash kpe se si woyɔna be algorithm binding ɖe eŋu: le ɖoɖo la me, group siwo woɖo ɖe mɔ ɖeka nu, le string 2, 4, 8, eye nenema va se 256 gbɔ, ele be wo ƒe XOR xa dze egɔme kple zero bit 20, 40, 60, eye nenema va se 160 gbɔ, eye group siaa ƒe afã eve la nanɔ ɖe ɖoɖo fixed aɖe nu. Ɖoɖo la ƒe wɔlawo kpe se siawo ɖe eŋu be mɔ bubuwo mate ŋu adze ɖoɖo geɖe kple ga sue tso xexlẽme ɖeka me o, eye be nɔƒe ƒe ƒomevi ɖeka mate ŋu age ɖe eme ake le ɖoɖo bubu me o.
4. **Tsɔe de eme.** Woŋlɔ nɔƒe siaa abe xexlẽme bit 21 ene. Bit 21 zi 512 nye byte 1,344.
5. **Ɖe mɔ kpɔ le sesẽna ŋu.** De ɖoɖo la ɖe ta la me eye nàtsɔ SHA-256d awɔ hash na ta blibo la. Ne emetsonu la le target la te alo le e me la, gaɖoɖowo ƒuƒoƒe la to proof-of-work ƒe kpekpeɖeŋu. Ne menye nenema o la, trɔ nonce la eye nàdze egɔme ake. Dudu ɖeka kpɔ ɖoɖo nyuie 1.88 le avɔ me ([Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis)), eye ɖe sia ɖe kpɔ eƒe mɔ kpɔkpɔ le target la ŋu.

## Afi si ɖoɖo la le gaɖoɖowo ƒuƒoƒe me

Zcash gaɖoɖowo ƒuƒoƒe ƒe ta do Bitcoin ƒe nɔnɔme, kple adzɔgbeɖeɖe ƒe field bubu, nonce gã kple Equihash ƒe ɖoɖo si wo kpe ɖe eŋu (protocol specification, akpa 7.6).

| Field | Bytes | Nu si wòtsɔ le eme |
|---|---|---|
| `nVersion` | 4 | Gaɖoɖowo ƒuƒoƒe ƒe version, fifia nye 4 |
| `hashPrevBlock` | 32 | Gaɖoɖowo ƒuƒoƒe si va yi ƒe ta ƒe SHA-256d hash |
| `hashMerkleRoot` | 32 | Gaɖoɖowo ƒuƒoƒe la ƒe gaɖoɖowo ƒe Merkle root |
| `hashBlockCommitments` | 32 | Tso NU5 dzi la, ɖoɖonu ƒe ŋutinya ƒe root kple gaɖoɖowo ƒe authorizing data ƒe root ƒe hash ([ZIP 244](https://zips.z.cash/zip-0244)); mɔ̃ ƒe sewo trɔtrɔ siwo va yi zã field la na root bubuwo |
| `nTime` | 4 | Ɣeyiɣi ƒe dzesi, le Unix time me |
| `nBits` | 4 | Target la le nɔnɔme compakt me, si nye nɔnɔme ma ke abe Bitcoin tɔ ene |
| `nNonce` | 32 | Field si nukula la trɔna le mɔ kpɔkpɔwo dome (byte 4 le Bitcoin me) |
| `solutionSize` | 3 | Ɣesiaɣi nye 1,344 |
| `solution` | 1,344 | Equihash ƒe ɖoɖo |

Eya nye byte 1,487 le ta siaa me. Size field la ele be wòazã encoding kpui wu. Specification la gblɔ nu ka tae: Ne menye nenema o la, nukula aɖe ate ŋu aɖe ɖoɖo ɖeka ƒe encoding geɖe kpɔ le target la ŋu le ɖeka ƒe teƒe.

## Nu ka tae ɖoɖo hia memory eye kpekpeɖeŋu mehia e o

- **Ɖoɖo didi.** Ƒeɖuƒeƒe siaa ƒe mɔ (Wagner's algorithm) ɖe xexlẽme blibo la kple ƒoƒo siwo wòwɔ la ɖe memory me eye wòɖo wo ɖe ɖoɖo me le ƒeɖuƒeƒe siaa. [analysis si Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) ɖe gɔme le November 2016, si Zcash company la na ga, kpɔ be ɖoɖo ɖelawo siwo woɖo ɖe Zcash ƒe [open-source miner challenge](https://zodl.com/open-source-miner-winners/) me hia MiB 144 le ŋgɔ be woakpɔ ɖoɖowo katã alo de pɔ, eye version si woɖo ƒe limit le MiB 128 ate ŋu akpɔ woƒe 97%.
- **Kpekpeɖeŋu.** Ɣaɣla dzesi ŋɔŋlɔla aɖe gbugbɔ wɔ string 512 si ɖoɖo la yɔ ko eye wòkpɔ XOR kple ɖoɖo ƒe sewo. Equihash paper la yɔ verification be "instant", elabena ehiã hash ɖeka ko na string siaa si le ɖoɖo la me: 512 na Zcash.
- **Memory geɖe menye speed geɖe o.** Ne èva yi minimɔm la dzi la, memory bubu kpe ɖe eŋu vie ko, vevietɔ to mɔ si wòna machine aɖe ate ŋu adu solver instance geɖe le ɣeyiɣi ɖeka me (Openwall).
- **Nye dzroɖoɖo, menye ɖaseɖigbalɛ o.** Equihash ƒe wɔlawo gblɔ be memory si doa ɖe eme sue ƒe zazã na calculation geɖe ƒe asi xɔ. [2017 note](https://doi.org/10.1145/3140649.3140652) si Leo Alcock kple Ling Ren ŋlɔ la fia be limit aɖeke menya na trade-off sia o, gblɔ be eƒe kpɔɖeŋuwo mede ameaɖe ƒe afɔɖeɖe va o, eye wòɖo egɔme be ele be woakpɔ Equihash abe heuristic scheme si me formal security guarantees mele o ene.

## Sesẽna kple gaɖoɖowo ƒuƒoƒe ƒe gaƒeɣi

Tso Bitcoin ŋu vovo, Zcash gbugbɔ bua target la, eye eyata sesẽna, le gaɖoɖowo ƒuƒoƒe siaa megbe. Se la tso DigiShield v3/v4 me, kple nana vɔvɔewo (protocol specification, akpa 7.7.3):

1. Tsɔ gaɖoɖowo ƒuƒoƒe 102 mamlɛtɔwo ƒe target ƒe avɔ (17 do ŋgɔ na NU7).
2. Ɖe gaƒeɣi si gaɖoɖowo ƒuƒoƒe siawo xɔ kpɔ, to timestamp ƒe median le gaɖoɖowo ƒuƒoƒe 11 le window la ƒe nu sia nu ƒe ŋgɔ kple megbe me, menye timestamp ɖeka-ɖeka o.
3. Na vovototo tso gaƒeɣi si woɖo la me naɖe: eƒe quarter ɖeko wɔ dɔ.
4. Ɖo emetsonu la ɖe gaƒeɣi si woɖo ƒe 84% kple 132% dome. Target yeye la ate ŋu anɔ target ƒe avɔ la te keke 16% alo anɔ eƒe dzi keke 32%.
5. Tsɔ gaƒeɣi si woɖe kpɔ ma va ɖe target ƒe avɔ la ŋu to eƒe dzedzeme ƒe gaƒeɣi ŋu, eye nàgayi target bɔbɔe wu si sewo ɖe mɔ na o.

Gaƒeɣi si woɖo be wòanɔ gaɖoɖowo ƒuƒoƒewo dome trɔ zi eve:

| Tso | Target ƒe teƒe | Window si woɖe avɔ |
|---|---|---|
| Dzedze, October 2016 | Sekɔnd 150 | Gaɖoɖowo ƒuƒoƒe 17 (sekɔnd 2,550) |
| [Blossom](./Blossom.md), gaɖoɖowo ƒuƒoƒe 653,600, December 2019 ([ZIP 208](https://zips.z.cash/zip-0208)) | Sekɔnd 75 | Gaɖoɖowo ƒuƒoƒe 17 (sekɔnd 1,275) |
| [NU7](./NU7.md), gaɖoɖowo ƒuƒoƒe 3,543,405, November 2026 ([ZIP 218](https://zips.z.cash/zip-0218)) | Sekɔnd 25 | Gaɖoɖowo ƒuƒoƒe 102 (sekɔnd 2,550) |

[ZIP 218](https://zips.z.cash/zip-0218) na window la dze yi gaɖoɖowo ƒuƒoƒe 102 be sesẽna nadze ɖe nyateƒe gaƒeɣi ƒe sekɔnd 2,550 ŋu ake, abe ale si wònɔ le dzedze me ene. Etsɔ ta eve na esia: be sesẽna-manipulation attacks mega bɔbɔ o, eye be gaɖoɖowo ƒuƒoƒe ƒe gaƒeɣi ƒe trɔtrɔ kpuiwo nasu.

Sewo bubu siwo le vevie na nukulawo:

- **Timestampwo:** Gaɖoɖowo ƒuƒoƒe ƒe gaƒeɣi ele be wòanɔ gaɖoɖowo ƒuƒoƒe 11 siwo va yi ƒe median time ƒe megbe eye wòanɔ eƒe megbe keke minute 90. Ɣaɣla dzesi ŋɔŋlɔlawo gblẽa gaɖoɖowo ƒuƒoƒewo siwo ƒe date va yi woawo ŋutɔ ƒe clock ƒe ŋgɔ keke ɣeyiɣi eve hã.
- **Testnet ko:** Testnet gaɖoɖowo ƒuƒoƒe si ƒe gaƒeɣi va yi gaɖoɖowo ƒuƒoƒe si va yi ƒe gaƒeɣi kple sekɔnd 450 la, woate ŋu aku e le minimɔm ƒe sesẽna me. Mainnet me se sia mele o.
- **Ɖoɖonu nyuitɔ:** Gaɖoɖowo ƒuƒoƒe siaa xɔa dɔ le inverse proportion na eƒe target, eye ɣaɣla dzesi ŋɔŋlɔlawo do ɖoɖonu nyuie si me dɔ blibo geɖe wu.

## Nukuku le dɔwɔwɔ me

- **Gaƒuƒoƒowo** doa nu kple nukulawo kple Stratum protocol ƒe Zcash version, [ZIP 301](https://zips.z.cash/zip-0301). Gaƒuƒoƒo la ɖoa nonce byte 32 la ƒe akpa gbãtɔ na connection siaa, ale be nukulawo magbugbɔ wɔ nɔewo ƒe dɔ o, eye nukula la trɔa akpa si susɔ. Gaƒuƒoƒo la ɖoa target aɖe ɖe eŋu kple `mining.set_target`, eye nukula la ɖoa ɖoɖo siaa si kpɔ target ma ŋu kple `mining.submit`. Submission siawo nye shares si gaƒuƒoƒo la xexlẽna ne wòxe fe na nukulawo.
- **Hashrate** woɖea eƒe xexlẽme le solutions per second (Sol/s) kple eƒe multiples, abe kSol/s ene. Womate ŋu asɔ kple hashes per second si wo zãna na SHA-256 coins o.
- **Nuŋlɔɖi:** GPUs kple CPUs gale te ŋu adu Equihash solvers, gake wodoa dzidzedze kple Equihash ASICs le network ma ke dzi. [Zcash Mining Guide](/using-zcash/zcash-mining-guide) ɖe nuŋlɔɖiwo, gaƒuƒoƒowo kple profit ƒe kpɔkpɔ ŋu.

## ASICs kple 2018 ƒe dzodzro

- **April 2016:** Zcash Company ƒe post [Why Equihash?](https://zodl.com/why-equihash/) gblɔ be woɖo e dzi be ASICs siwo me asi xɔ geɖe o manɔ o "le ɣeyiɣi si kpɔtɔ la me", eye be woate ŋu atrɔ proof of work la ake ne wokpɔ flaw aɖe le Equihash me.
- **November 2016:** [Openwall analysis](https://www.openwall.com/articles/Zcash-Equihash-Analysis) la de dzesi be Equihash nye memory-hard gake menye sequential memory-hard o, eye woɖo e dzi be custom nukuku mɔ̃ ƒe nuŋlɔɖiwo ava "ne/esi incentive si wòle ame ƒe susu me sɔ."
- **May 2018:** Bitmain [announced](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash) Antminer Z9 mini, ASIC na Equihash, si woɖo be woaɖo ɖe ame ŋu le June. [Zcash Foundation](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/) gblɔ be yeawɔ ASIC resistance ƒe numekuku eye yeana ZIP ne yekpɔ be esia le hiã. Zcash Company [said](https://zodl.com/zcash-company-statement-on-asics/) be yemenɔ technical position aɖe wɔm o esi wotsɔ Overwinter kple Sapling ɖo ame ŋu, gake yeakpɔ mɔ̃ ƒe sewo trɔtrɔ aɖe si to ZIP ƒe mɔ nu.
- **June 2018:** Le Zcon0 me le Montreal, community governance panel si Zcash Foundation kplɔ la vote 45 to 19 be ASIC resistance ƒe tɔgbui manɔ o, eye 38 to 26 be woanɔ mɔ didi ƒe options wɔm ([CoinDesk](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)).
- **Eƒe emetsonu:** Trɔtrɔ aɖeke mele o. Protocol specification fifia hã ɖoa n = 200 kple k = 9. Coins bubu siwo zã Zcash ƒe parameters kpɔ la wɔ woawo ŋutɔ ƒe tɔtrɔwo: Bitcoin Gold, le kpɔɖeŋu me, [announced in June 2018](https://www.bitcoingold.org/equihash-btg-our-new-pow-algorithm/) be wòayi Equihash kple n = 144 kple k = 5.

## Equihash kple Zcash ƒe etsɔme

- **NU7 de fiamɔnu la ɖe anyi.** Na nukulawo la, etrɔ gaɖoɖowo ƒuƒoƒe ƒe teƒe, averaging window, block subsidy kple ale si wo ma fees. Equihash ƒe parameters la nɔ aleke.
- **Crosslink le nukuku dzi.** Shielded Labs ƒe [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) gblɔ be Zcash "gale Proof-of-Work blockchain" le eƒe ɖoɖo nu: nukulawo gale gaɖoɖowo ƒuƒoƒewo wɔm, eye finalizers siwo ga ƒuƒoƒo le ZEC me dea finality layer aɖe ɖe wo ŋu. Crosslink gale proposal ko. Ehia ZIP kple hamea kple coinholderwo ƒe support sesẽ hafi wòate ŋu anye network upgrade ƒe akpa.

## Vodadawo si wo wɔna zi geɖe

- **"Equihash nye hash function."** Enye proof-of-work fiamɔnu. Wozã BLAKE2b be woawɔ eƒe xexlẽme, eye sesẽna ƒe kpekpeɖeŋu mamlɛtɔ zã SHA-256d.
- **"Womate ŋu aku Equihash kple ASICs o."** Woate ŋu. Wome Equihash ASICs tso 2018.
- **"RAM geɖe fia hashrate geɖe."** Eƒe nyateƒe le teƒe si solver aɖe hia ko. Emegbe la, memory bubu na wòate ŋu adu solver instance geɖe.
- **"Sol/s sɔ kple H/s."** Ao. Sol/s xexlẽa Equihash ƒe ɖoɖowo, eye solver dudu ɖeka kpɔ woƒe eve kple.
- **"NU7 trɔ nukuku algorithm."** Ao. Sesẽna ƒe adjustment na dɔ si le gaɖoɖowo ƒuƒoƒe siaa me va sue be woava ɖe sekɔnd 25 gaɖoɖowo ƒuƒoƒewo ŋu, gake nukulawo ɖea fiamɔnu ma ke.
- **"Crosslink atɔ miners teƒe."** Menye ale si eƒe wɔlawo gblɔe ene o. Edea finality ɖe proof of work ƒe dzi.

## Nyaɖeɖe

| Nya | Gɔmefia le English bɔbɔe me |
|---|---|
| Proof of work (PoW) | Fiamɔnu si asi xɔ geɖe be woaɖe fia eye asi xɔ sue be woakpɔ, si wo zãna be woaɖo ame si akpe gaɖoɖowo ƒuƒoƒe si gbɔna ŋu |
| Equihash | Memory-hard proof of work Zcash zã, kple n = 200 kple k = 9 |
| Generalized birthday problem | String geɖe ƒe didi le xexlẽme aɖe me si ƒe XOR nye zero; math ƒe kuxi si Equihash woɖo ɖe eŋu |
| Wagner's algorithm | Ƒeɖuƒeƒe siaa ƒe mɔ na generalized birthday problem ƒe ɖoɖo |
| Algorithm binding | Equihash ƒe se bubuwo siwo xɔ ɖoɖowo siwo ƒe nɔnɔme sɔ kple ƒeɖuƒeƒe siaa ƒe mɔ ƒe output ko |
| Nonce | Ta ƒe field byte 32 si nukula la trɔna le mɔ kpɔkpɔwo dome |
| Target | Xexlẽme si ta ƒe hash la mele be wòava eƒe dzi o; target si le anyi wu fia sesẽna si le dzi wu |
| `nBits` | Target ƒe encoding compakt si le gaɖoɖowo ƒuƒoƒe ƒe ta siaa me |
| Block target spacing | Gaƒeɣi ƒe avɔ le gaɖoɖowo ƒuƒoƒewo dome si sesẽna la ɖo ta na: sekɔnd 25 tso NU7 |
| Sol/s | Ɖoɖowo le sekɔnd siaa me, unit na Equihash hashrate |
| Stratum | Protocol si gaƒuƒoƒowo kple nukulawo zãna be woama dɔ ([ZIP 301](https://zips.z.cash/zip-0301)) |
| ASIC | Chip si wo wɔ na dɔ ɖeka, le afi sia la na Equihash ƒe ɖoɖo didi |

## FAQ

**Ɖe Zcash trɔ eƒe proof of work kpɔa?** Ao. Parameters la nye n = 200 kple k = 9 tso dzedze. Blossom kple NU7 trɔ ale si gaɖoɖowo ƒuƒoƒewo va, menye fiamɔnu la o.

**Nu ka tae Zcash gaɖoɖowo ƒuƒoƒe ƒe ta gã akpaŋutɔ wu Bitcoin tɔ?** Vevietɔ eyae nye Equihash ƒe ɖoɖo byte 1,344, kple nonce byte 32 ɖe nonce byte 4 ƒe teƒe.

**Nu ka tae woɖea Testnet gaɖoɖowo ƒuƒoƒewo zi aɖe kple dɔ sue aɖeke hã?** Testnet xɔa minimɔm ƒe sesẽna gaɖoɖowo ƒuƒoƒe ne eƒe gaƒeɣi va yi gaɖoɖowo ƒuƒoƒe si va yi ƒe gaƒeɣi kple sekɔnd 450. Mainnet mexɔa esia o.

**Mate ŋu aku Zcash kple graphics card aɖe oa?** Àte ŋu adu GPU solver, gake èdoa dzidzedze kple ASICs le network ma ke dzi. Xlẽ [Zcash Mining Guide](/using-zcash/zcash-mining-guide) eye nàkpɔ profitability gbã.

**Ɖe Equihash wɔnɛ ɣaɣla?** Ao. Proof of work le gaɖoɖowo ƒuƒoƒe ƒe wɔwɔ gbɔnam. Nu si gaɖoɖo aɖe ɖea fia ɖo ɖe ɣaɣla gaƒuƒoƒowo kple gaɖoƒe ƒe dzesi ƒe ƒomevi siwo wòzã ŋu; kpɔ [Ame ka ate ŋu akpɔ wò Zcash fexexe (Zcash payment)](/start-here/who-can-see-your-zcash-payment).

## Ɖe wò ƒe gɔmesese kpɔ

1. Nɔƒe xexlẽme nenie le Zcash Equihash ƒe ɖoɖo aɖe me, eye nu ka tae esia zu byte 1,344?
2. Kpekpeɖeŋu eve kae gaɖoɖowo ƒuƒoƒe ƒe proof of work ele be wòato?
3. Nu ka tae NU7 na averaging window la dze yi tso gaɖoɖowo ƒuƒoƒe 17 yi 102?
4. Nu kae community panel le June 2018 me ɖo tso ASIC resistance ŋu?

Ŋuɖoɖowo: (1) Nɔƒe 512, si ɖe sia ɖe nye bit 21, eye bit 512 × 21 = byte 1,344; (2) Ɖoɖo la ele be wòanye Equihash ƒe ɖoɖo nyuie, eye ta blibo la ƒe SHA-256d hash ele be wòanɔ target la te alo wòanɔ e me; (3) be sesẽna nadze ɖe nyateƒe gaƒeɣi ƒe sekɔnd 2,550 ŋu le sekɔnd 25 ƒe teƒe me, ale be sesẽna manipulation maga bɔbɔ o eye gaɖoɖowo ƒuƒoƒe ƒe gaƒeɣiwo magatrɔ akpaŋutɔ o; (4) E vote 45 to 19 be ASIC resistance ƒe tɔgbui manɔ o, eye Zcash gale Equihash zã.

### Nuɖoɖowo

[Equihash: Asymmetric Proof-of-Work Based on the Generalized Birthday Problem (NDSS 2016)](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf), version blibo le [Cryptology ePrint Archive](https://eprint.iacr.org/2015/946) dzi

[Zcash Protocol Specification, akpa 7.6 kple 7.7](https://zips.z.cash/protocol/protocol.pdf)

[ZIP 301: Zcash Stratum Protocol](https://zips.z.cash/zip-0301)

[ZIP 208: Gaɖoɖowo ƒuƒoƒe ƒe taɖodzinu ƒe game kpui](https://zips.z.cash/zip-0208)

[ZIP 218: Block Target Spacing ƒe Sekɔnd 25](https://zips.z.cash/zip-0218)

[Alpha Release Yeye: Equihash kple Founders' Reward (April 2016)](https://zodl.com/new-alpha-release-equihash-and-founders-reward/)

[Nu ka tae Equihash? (April 2016)](https://zodl.com/why-equihash/)

[Ɖe Zcash ƒe Equihash proof-of-work scheme ƒe zazã ŋu ƒe analysis (Openwall, November 2016)](https://www.openwall.com/articles/Zcash-Equihash-Analysis)

[Open Source Miner Challenge ƒe Dzɔdzɔmeviwo ƒe Gblɔɖeɖe (December 2016)](https://zodl.com/open-source-miner-winners/)

[Nyaŋlɔŋu aɖe tso Equihash ƒe Dedienɔnɔ ŋu (2017)](https://doi.org/10.1145/3140649.3140652)

[Bitmain ƒe Crypto ASIC Yeyetɔ Ate Ŋu Aku Zcash (CoinDesk, May 2018)](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash)

[Zcash Foundation ƒe Dɔ le Zcash ASIC Resistance Debate me (May 2018, archived)](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/)

[Zcash Company ƒe Nyaɖeɖe tso ASICs ŋu (May 2018)](https://zodl.com/zcash-company-statement-on-asics/)

[Zcash Vote ɖe ASIC Resistance ŋu le Boon me na Nukula Gãwo (CoinDesk, June 2018)](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)

[Crosslink FAQ (Shielded Labs)](https://shieldedlabs.net/crosslink-faq/)

## Axawo siwo Ɖo Ɖe Eŋu

| Axa | Nu ka tae wòɖo ɖe eŋu |
|---|---|
| [Zcash Mining Guide](/using-zcash/zcash-mining-guide) | Ale si nàɖo nukuku mɔ̃ ƒe nuŋlɔɖi ɖe gaƒuƒoƒo aɖe ŋu |
| [Zcash Mining Pools](/using-zcash/zcash-mining-pools) | Gaƒuƒoƒowo siwo xɔ Equihash nukulawo |
| [NU7](./NU7.md) | Mɔ̃ ƒe sewo trɔtrɔ si na gaɖoɖowo ƒuƒoƒewo yi sekɔnd 25 |
| [Blossom](./Blossom.md) | Mɔ̃ ƒe sewo trɔtrɔ si na gaɖoɖowo ƒuƒoƒewo yi tso sekɔnd 150 yi sekɔnd 75 |
| [Nu si Gaɖoɖowo ƒuƒoƒe ƒe Sekɔnd 25 Trɔ Gɔme Tututu](/research/what-25-second-blocks-actually-change) | Sesẽna window kple stale gaɖoɖowo ƒuƒoƒewo le NU7 megbe |
| [Crosslink Protocol](./Crosslink_Protocol.md) | Finality layer si woɖo be wòanɔ proof of work ƒe gbɔ |
| [Hash Functions](/zero-to-zero-knowledge/hash-functions) | BLAKE2b, SHA-256 kple hash function bubuwo siwo le Zcash megbe |

---
