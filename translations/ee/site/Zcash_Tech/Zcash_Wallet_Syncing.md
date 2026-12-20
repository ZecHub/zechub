<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Gakotoku ƒe Sync

> Sync nye mɔ si dzi gakotoku kpɔa eƒe ga ɣaɣla. Eɖoa ƒe asi le eŋu elabena Zcash mate ŋu na server be wòawɔ nukpɔkpɔ la o, eya ta gakotoku ɖesiaɖe ele be wòawɔ dɔ la ƒe akpa aɖe ɖe eya ŋutɔ.

## TL;DR

- Server mate ŋu kpɔ ga ɣaɣla ƒe nudzɔdzɔ abe ale si wòate ŋu awɔe na Bitcoin ene o, elabena gaɖoɖo ɣaɣlaa ɣla woƒe nyawo.
- Gakotoku nɔnɔmetɔwo tsoa gaɖoɖowo ƒuƒoƒe kpuiwo le server aɖe si wònye lightwalletd abe ene, eye wòwo dzra nyatakakawo siwo hiã la ɖe eme le woƒe gakpɔsafuiwo kple woawo ŋutɔ.
- Gaɖoɖowo ƒuƒoƒe siawo ƒe dzraɖoɖo kple dɔwɔwɔ ɖoa asi, eya ta gakotokuwo zãa mɔ siwo wɔa dɔ kaba be nàte ŋu axɔ fexexe va ɖe edzi.
- Mɔ siawo dometɔ geɖewo ɖea ŋkuɖoɖo alo dɔwɔwɔ ƒe ŋusẽ bubu ɖe asi na kabaɖoɖo.

## Nu ka ta sync sesẽ

Zcash zãa zero-knowledge ɖaseɖigbalɛwo be wòakpɔ gaɖoɖo ƒe nyawo ɣaɣla na ame siwo le eƒe dzesi ŋu o. Bu ɖoɖonu la abe nuxɔxɔ ƒe dɔwɔƒe gã aɖe si me dɔgaɖoɖonu ɣlaɣla geɖe le ene. Ne ga nuɖuɖu nuwo ƒe ʋuʋuɖi la, dɔwɔla la ate ŋu axlẽ ŋkɔ ɖoɖeviwo dzi eye wòagblɔ na wò be dɔgaɖoɖonu kawoe nye tɔwò. Kple Zcash la, ŋkɔ ɖoɖeviwo ɣla, eya ta wò gakotoku ele be wòaxɔ gakpɔsafuiwo eye wòatsɔ ɖe dɔgaɖoɖonuwo ŋu le ɖoɖo me.

Gakotoku nɔnɔmetɔ mate gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu blibo la ɖe eŋu o. Eɖoa ŋu ɖe server ŋu, gake server mate ŋu kpɔ gaɖoɖo ƒe nyawo o, eya ta mate ŋu ɖo eŋu na "Nukae nye nye nudzɔdzɔ?" o. Zcash ɖoa nya sia ŋu le dɔ la maɖeɖe me:

1. **Gaɖoɖowo ƒuƒoƒe kpuiwo.** Server aɖe si wònye lightwalletd tsoa nyatakakawo le ɣaɣla dzesi ŋɔŋlɔ blibo aɖe si, eye wòɖea nu siwo gakotoku hiã be wòanya eƒe gaɖoɖowo ko ɖe asi. Gaɖoɖowo ƒuƒoƒe kpui siawo súsu wu gaɖoɖowo ƒuƒoƒe blibowo.
2. **Nyatakakawo dzra le woawo ŋutɔ.** Gakotoku la ɖoa gaɖoɖowo ƒuƒoƒe kpuiwo, eye wòle agbagba be wòadzra ɣaɣla gaɖoɖo ɖesiaɖe ɖe eme kple eƒe gakpɔsafuiwo. Siwo dzra le eme nye eƒe fexexe. Esiae nye trial decryption.
3. **Woawo ŋutɔ ƒe ŋkɔŋlɔɖeɖe.** Be wòaxɔ didienu aɖe, gakotoku la le mɔ kpɔkpɔ ƒe witness hã, si nye ɖaseɖigbalɛ be didienu la le adzɔgbeɖeɖe ƒuƒoƒe la me. Witnesswo ɖoɖoɖeɖe le nu siwo sync dɔ la wɔa me.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="A Merkle tree: eight transactions are hashed individually, then in pairs, up to a single root hash" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Gaɖoɖowo ƒuƒoƒe kpuiwo hã ƒe dɔwɔwɔ ɖoa asi, vevietɔ ne gaɖoɖowo ƒuƒoƒe la xɔ gaɖoɖo geɖe. Mɔ ɖesiaɖe si le ete nye mɔ bubu si dzi nàte ŋu aɖe asi le esia ƒe ɣeyiɣi ŋu. Kpɔ [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) be nànya nu si server ƒe akpa wɔna.

## Mɔ siwo le eme kpui

| Mɔ | Nyatiŋkeke si wòle ɖoɖo | Afi si wòle eme | Nɔnɔme |
|---|---|---|---|
| Scan si meɖo ɖe ɖoɖo si yome o kple spend-before-sync | Scan gaɖoƒe siwo didienu siwo nàte ŋu axɔ le eme | Zcash Android SDK (feature si mewɔ ɖoɖo o), Zingo ƒe [Pepper Sync](/zcash-tech/pepper-sync) | Pepper Sync ɖe tsawo me; SDK feature la le edzi wɔwɔ le eƒe README me |
| Slipstream | Gaɖoɖowo ƒuƒoƒe ƒe xɔxɔ ɖe nu geɖe me, adzɔgbeɖeɖe ƒuƒoƒe si ƒe ɖoɖo meɖo ɖe blibo o kple write-behind dzraɖoɖo | Znewco si nye du si le eme le Zodl ɖoɖo me (AGPL-3.0) | Ðe tsawo me, dɔwɔwɔ ɖeɖe le woawo ŋutɔ ƒe nyatakakawo me |
| Warp Sync | Trial decryption si wogbugbɔ wɔ, witnesswo ƒe dzraɖoɖo si gbɔdzɔ kple server ƒe spam filter | Ywallet, kple Zkool ("Warp Sync 2") | Ywallet meɖoa ŋu le edzi o; Zkool ƒe nyagblɔɖiwo nye woawo tɔ |
| Blaze Sync | Scan tso gaɖoɖonu yeye la gbɔ, eye sync ƒe akpa siwo wɔa dɔ la wɔa dɔ le ɖekawɔwɔ me | Zecwallet | Tso kekeŋu: eƒe ɖoɖola ɖe asi le eŋu le 2022 me |
| DAGSync | Kpɔ gaɖoɖo siwo tsoa didienu siwo nyo la yome va se ɖe didienu siwo womexɔ o fifia | Jack Grigg (str4d) ƒe susu, July 2022 | Susu; ɖe tsawo me wɔwɔ meɖeɖe o |
| Nyatakakawo xɔxɔ le ŋkuɖeɖe me | Xɔ wò nyatakakawo ko, eye wòɣla nu si nèbia | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Dɔdzikpɔkpɔ |

## Spend-before-sync kple scan si meɖo ɖe ɖoɖo si yome o

Spend-before-sync na wòate ŋu axɔ ga le ɣeyiɣi kpui aɖe ko megbe ɖe wòʋu gakotoku la, ne wòxlẽ sync blibo la vie o. Ewɔa dɔ to gaɖoɖowo ƒuƒoƒe scan le ɖoɖo si meɖo ɖe ɖoɖo si yome o me. Le esia teƒe be wòazã ɖoɖonu la tso xoxo gbɔ va yeyewo gbɔ la, gakotoku la scan range geɖe, zi geɖe be wòakpɔ gaɖoɖo yeyewo esi gaɖoɖowo ƒuƒoƒe tsitsiwo le xɔxɔ ge. Ne ekpɔ didienu yeye si womexɔ o la, didienu ma nɔa fexexe la me enumake. Wòaxɔ ŋkuɖoɖo kple dɔwɔwɔ ƒe ŋusẽ bubu aɖe.

Zcash Android SDK README la de "Spend-before-Sync" algorithm ɖe eƒe feature siwo mewɔ ɖoɖo o la dome, gblɔ be compact block processor la xɔ gaɖoɖowo ƒuƒoƒe tso lightwalletd server la le ɖoɖo si meɖo ɖe ɖoɖo si yome o me, eye gblɔ be feature la le edzi wɔwɔ. README ma hã xɔ end-of-support nyatakaka si ɖo version 4.0.0 be SDK la ƒe ɖoɖo nuwuwu, eya ta kpɔ SDK si wò gakotoku zã.

Zingo ƒe [Pepper Sync](/zcash-tech/pepper-sync) nye susu la ƒe dɔwɔwɔ si ɖe tsawo me. Eƒe crate na gaɖoɖowo ƒuƒoƒe ƒe rangewo ƒe tsitsi, eye wòscan tsitsi si le etame la gbã, eye wòate ŋu atsi eye wògbugbɔ adze.

## Slipstream

Slipstream nye sync engine si mewɔa ʋuʋu le Zcash gakotoku nɔnɔmetɔwo, woŋlɔe le Rust me, eye Znewco, Inc. (Zcash Open Development Lab) le edzi kpɔ le zodl-inc ƒe organization te le GitHub. Eɖea cryptography kple gakotoku ƒe ɖoɖo dɔwo ɖe unmodified librustzcash crates me, eye wòkpɔa dɔwɔwɔ ƒe ɖoɖo: gaɖoɖowo ƒuƒoƒe ƒe xɔxɔ ɖe nu geɖe me, adzɔgbeɖeɖe ƒuƒoƒe si ƒe ɖoɖo meɖo ɖe blibo o, write-behind dzraɖoɖo, tip-following kple Tor transport policy. Eƒe README gblɔ be edoa database si le gakotoku me abe si reference path la wɔa ene.

README la ɖea benchmarkwo si woxɔ tso gakotoku ɖeka dzi le mɔ̃ 4 dzi. Le MacBook Pro si ƒe M4 chip le eme la dzi la, eŋlɔ sync ɖe ɣeyiɣi 20 seconds me abe nu ene, le reference SDK ƒe ɣeyiɣi 22 minutes 30 seconds ŋu, eye le iPad si ɖo 2016 la dzi la, eŋlɔ ɣeyiɣi 4 minutes 43 seconds le 1 hour 4 minutes ŋu. Esiawo nye ɖoɖo la ƒe ŋutɔ ƒe dzikpɔkpɔ, mele dɔdzikpɔkpɔ si me ame bu wɔ o; wòɖoa ŋu ɖe gakotoku kple mɔ̃ ŋu. Dɔwɔƒe la zãa AGPL-3.0-only license, eye commercial licenses hã le esi.

Le eŋu bubu me, ZecHub nyadzɔdzɔgbalẽ tso June 25, 2026 ŋuti gblɔ be Zodl 3.6.0 tsɔa gaɖoɖonu ƒe tip si le fifia la dzi sync gakotoku yeye, eye wòɖea scan si mehiã o la asi.

## Warp Sync

Warp nye sync engine si tso Ywallet ƒe mɔ̃ ƒe ɖoɖoŋlɔla, Hanh, si wogblɔ tso eŋu le early access me le Zcash Community Forum dzi le September 6, 2024 be wòagbugbɔ engine si le Ywallet me la ɖo. Le nyagblɔɖi mawo nu, ewɔ trial decryption la le mɔ yeye me, etsia spam note adzɔgbeɖeɖewo ƒe ɖoɖo kple hashing ɖe ɖe witnesswo ŋu ta ko, eye zãa server ƒe spam filter si ɖea gaɖoɖowo siwo ƒe outputs li wu 32 la ɖe asi. Ema hã ɖea gaɖoɖowo ƒuƒoƒe siwo nye kpekpe gãwo me ɖe akpa suewo me.

Le nuŋlɔla la ŋutɔ ƒe test me la, ewɔ sync na gakotoku tso Sapling ƒe activation dzi le ɣeyiɣi 5 minutes me abe nu ene le Mac Air M1 kple local server ŋu, le 1 hour 26 minutes ŋu ne spam filter mele eme o. Forum ƒe zɔla aɖe gblɔ be ewɔ ɣeyiɣi 8 minutes abe nu ene le Intel i7 kple remote server ŋu. Filter la hã ɖe gaɖoɖo 7 ɖe asi le eƒe test me, si ɖee fia be filter zãzã ƒe nuxɔxɔ li. Ðoɖo siawo tsoa mɔ̃ ƒe ɖoɖoŋlɔla kple zɔla aɖe, menye benchmark si ame bubu wɔ o. Kpɔ [forum thread](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) kple [Warp Sync](https://ywallet.app/warp/).

> Ywallet mekpɔa eŋu le edzi o eye womagbugbɔe adzra ɖo na Ironwood o, eya ta menye gakotoku si nàte ŋu ade ɖe eme egbe o. Eƒe ɖoɖoŋu nye Zkool, si gblɔ be enye Ywallet ƒe ɖoɖoŋu eye wòsynca kple "Warp Sync 2". Kabaɖoɖo nyagblɔɖi sia nye developerwo ŋutɔ tɔ.

## Blaze Sync

Zecwallet team la wɔ Blaze Sync, si scan gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu la kpɔtsoŋu, dze egɔme tso gaɖoɖo yeyetɔ la gbɔ. Esia na gakotoku la kpɔ didienu siwo woxɔ la hafi didienu siwo wogbe, eye wòna didienu siwo womexɔ o nɔ fexexe me, ne wòxlẽ sync blibo la vie o. Ema hã ɖe sync ƒe akpa siwo wɔa dɔ la le ɖekawɔwɔ me (gaɖoɖowo ƒuƒoƒe xɔxɔ, trial decryption kple witnesswo ŋu dzraɖoɖo), eye wòwɔ dɔwo le ɖekawɔwɔ me; esia ɖea ŋkuɖoɖo kple CPU geɖe ɖe asi be wòaxɔ kabaɖoɖo. Esia nye nyatakaka tso kekeŋu: le May 2022 me, Zecwallet ƒe ɖoɖola gblɔ be eɖea asi le eŋu eye wòagblɔ be woadzudzɔ gakotoku la le ɣeyiɣi 6 siwo gbɔna me ne team yeye aɖeke mele eme o ([forum thread](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Community ƒe fork aɖe va do tso zingolabs organization me le June 2022.

## DAGSync

DAGSync nye gakotoku sync ƒe algorithm si Jack Grigg (str4d) susu ɖe eŋu le July 20, 2022. Gakotoku ƒe gaɖoɖowo wɔa directed acyclic graph (DAG): ga tsoa dɔgɔme gaɖoɖowo me to xɔxɔwo dzi va se ɖe didienu siwo womexɔ o. Le esia teƒe be wòascan ɖoɖonu la le ɖoɖo me la, DAGSync kplɔa xɔxɔwo ƒe ɖoɖonu la tso didienu siwo nyo la yome va se ɖe gakotoku la ƒe didienu siwo womexɔ o fifia, zãa targeted decryption. Eƒe taɖodzinu nye be wòana didienu si nàte ŋu axɔ ƒe nudzɔdzɔ le ɖoɖo si meɖo ɖe blibo o me kaba, eye wòakpɔ nudzɔdzɔ blibo la le megbe. Esi wodee ɖe tsawo me la, nyagblɔɖi la gblɔ be ECC core team la le dɔ wɔm be wòawɔe ɖe Zcash Rust crates me. Nyagblɔɖi la meɖo nya be wodee ɖe tsawo me ya o, eye menyaŋuŋu nye be edze tsawo me le ɖoɖo sia dzi o. Kpɔ [original post](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="A directed acyclic graph with five nodes, a to e, where arrows only point forward and never return to a node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Ɖe gaɖoɖo ƒe 25-second ƒe ɣeyiɣi ƒe sync dɔ la ɖoa asi?

NU7 ɖe gaɖoɖo ƒe ɣeyiɣi taɖodzinu la tso 75 va 25 seconds, eya ta gakotokuwo kpɔa gaɖoɖowo ɖe etɔ̃. Community ƒe benchmark aɖe si wotsɔ ɖe 25-second ƒe susu la ŋu la ɖe scan ƒe ɣeyiɣi le Zodl ƒe Swift SDK (v0.18.1-beta) me le iPhone 17 simulator dzi, zãa mock lightwalletd si me mainnet ƒe gaɖoɖowo nyateƒe le. Kple Orchard ƒe nyawo ƒe nɔƒe ɖeka la, gaɖoɖowo ƒuƒoƒe ƒe kɔkɔ ɖe eɖe ɖe scan ƒe ɣeyiɣi ŋu ɖo 18 milliseconds (2% abe nu ene), eye nuŋlɔla la ɖo eŋu be scan ƒe asi le nuwɔna ƒe xexlẽme ŋu, menye gaɖoɖowo ƒuƒoƒe ƒe xexlẽme ŋu o. Nuŋlɔla la kpe ɖe susu la ŋu, etest ɖe simulator dzi, menye mɔ̃ nyateƒe dzi o, eye meɖo ɣeyiɣi si gaɖoɖowo ƒuƒoƒe ƒe xɔxɔ ɖe o, eya ta xɔe abe esi meɖeɖe sue le ene ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Scan kabaɖoɖo megbe

Scan kabaɖoɖo hã fia be gakotoku la le nyatakaka geɖe ŋu dɔ wɔm. Dɔ ƒe mɔ eve le agbagba me be wòakpɔ mɔ aɖe be wòagbe esia.

- **Nyatakakawo xɔxɔ le ŋkuɖeɖe me.** Zcash Foundation de [Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) dzikpɔkpɔ me be wòakpɔ ɖe eŋu ate ŋu ɖo nuwɔna ƒe nya siwo va yi siwo le gakotoku zãlawo ŋu. [Private information retrieval](/zcash-tech/private-information-retrieval) na gakotoku axɔ nu aɖe esi server la menya nu si wòxɔ o.
- **Gaɖoɖo ƒe nyawo ɖe ɖoɖonu la gbɔ.** [Project Tachyon](/zcash-tech/project-tachyon) nye susu be woadzudzɔ gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu zãzã be wòado fexexe ƒe nya ɣaɣla, eya ta gakotokuwo mahiã trial decryption o. Emeɖe tsawo me haɖe o.

Zcash Security ƒe nyagblɔɖi si ku ɖe [scalable private messaging](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) ŋu ɖea nya ma ko ƒe nuwɔna ɖe eŋu. Gakotoku aɖewo hã ɖoa memo nyatakakawo katã, siwo wotsɔ ɖe gaɖoƒe ƒe dzesi aɖe ŋu ko la womeɖoa o, si kpɔa ɣaɣla nyo, gake wòxɔa mɔ̃ ƒe ŋusẽ bubu.

## Nuwɔna siwo ame vɔ̃a

- **Susua be server la nya wò nudzɔdzɔ.** Etsɔa gaɖoɖowo ƒuƒoƒe kpuiwo vɛ ko. Wò gakotoku dzraa wo ɖe eme eye wòɖoa wo gɔme le eŋu kple wò ŋutɔ ƒe gakpɔsafuiwo.
- **Dzudzɔ sync ƒe dɔ hafi wòwu.** Mɔ aɖewo na ga si nàte ŋu axɔ le gaɖoɖo yeyewo me hafi sync la wu, gake xoxo ƒe tsatsea kple didienuwo ate ŋu anɔ dɔwɔwɔ me.
- **Tsɔ Zcash sync sɔ kple ga ƒe ʋuʋuɖi-ɖoɖonu sync.** Mɔ si ɖoa asi wu ate ŋu anye asi si nàɖe na ɣaɣla ƒe dedieɖe. Gakotoku la wɔa dɔ si ga ƒe ʋuʋuɖi server la wɔa to wò account ƒe ʋuʋuɖi ŋu.

## Nyabiase siwo ame bia zi geɖe

<FaqItem q="Why does my wallet take so long to sync?">

Gakotoku la ele be wòawɔ agbagba be wòadzra ɣaɣla gaɖoɖowo ɖe eme, eye dɔwɔwɔ la le ɖoɖonu la ƒe kɔkɔ ŋu, menye fexexe si nèxɔ ƒe nɔƒe ŋu o. Gakotoku si wòɖe ɖi ɣeyiɣi didi aɖe la le nya geɖe si wòle be wòatsɔ ɖo.

</FaqItem>

<FaqItem q="Does the server learn my balance when I sync?">

Ao. Server la ɖoa gaɖoɖowo ƒuƒoƒe kpuiwo, eye mekpɔ outputs siwo dzra ɖe eme na wò o. Nu si gakotoku nɔnɔmetɔ server ate ŋu akpɔ hafi la ɖe eŋu wɔe le [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) page.

</FaqItem>

<FaqItem q="Can I spend before the sync finishes?">

Le gakotoku siwo scan ɖoɖonu si meɖo ɖe ɖoɖo si yome o me la, ee, na didienu siwo gakotoku la kpɔ xoxo. Xoxo ƒe tsatsea ate ŋu anɔ loading me.

</FaqItem>

<FaqItem q="Will syncing get faster?">

Team geɖe le dɔ wɔm ɖe eŋu, eye aɖewo ɖea benchmarkwo ɖe tsawo me, gake nyatakaka siawo nye ɖoɖo la ƒe ŋutɔ tɔ. Mɔ siwo ɖea scan ƒe dɔ blibo ɖe asi, siwo wònye nyatakakawo xɔxɔ le ŋkuɖeɖe me kple Tachyon, nye dɔdzikpɔkpɔ alo susuwo, eye womele tsawo me o.

</FaqItem>

## Page bubu siwo kpe ɖe eŋu

- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - lightwalletd ƒe infrastructure si gakotoku nɔnɔmetɔwo ɖoa ŋu ɖo
- [Viewing Keys](/zcash-tech/viewing-keys) - gakotokuwo ƒe gakpɔsafui siwo zãna be wòakpɔ woawo ŋutɔ ƒe didienuwo eye wòadzra wo ɖe eme
- [Pepper Sync](/zcash-tech/pepper-sync) - Zingo ƒe sync engine, si zãa scan si meɖo ɖe ɖoɖo si yome o
- [Private Information Retrieval](/zcash-tech/private-information-retrieval) - nyatakaka xɔxɔ si meɖe nya si nèbia ɖe ŋgɔ o
- [Project Tachyon](/zcash-tech/project-tachyon) - susu si ɖea trial decryption ɖe asi
- [FROST](/zcash-tech/frost) - gakpɔsafui ƒe fexexe ɖe ɖoɖo geɖe me na ɣaɣla ZEC

## Nyatakakadzɔdzɔ

- [Slipstream tso GitHub](https://github.com/zodl-inc/slipstream) ŋu
- [DAGSync: Graph-aware Zcash wallets](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Oblivious Message Retrieval](https://zfnd.org/oblivious-message-retrieval/)
- [Scalable private money needs scalable private messaging](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
