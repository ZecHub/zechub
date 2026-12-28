<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Gakotoku ƒe Sync

> Sync nye ale si gakotoku kpɔa eɖokui ƒe ɣaɣla nuwo. Esia yɔa ŋdi elabena Zcash mate ŋu na server wòakpɔe ɖe wò teƒe o, eye gakotoku ɖe sia ɖe ele be wòawɔ dɔ la ƒe akpa aɖe eɖokui.

## TL;DR

- Server mate ŋu akpɔ ɣaɣla gaɖoƒe ƒe dzesi abe ale si wòate ŋu awɔe na Bitcoin ene o, elabena ɣaɣla gaɖoɖowo ɣla woƒe detɔwo.
- Gakotoku ƒe ɖaɖiwo xɔ gaɖoɖowo ƒuƒoƒe siwo le sue eye wozu compact tso server abe lightwalletd ene, eye woɖea data si dze wo ŋu ɖe woƒe nukpɔsafuiwo kple woƒe nukpɔɖeɖe nu le woƒe akpa me.
- Data la ɖeɖe kple gaɖoɖowo ƒuƒoƒe mawo wɔwɔ yɔa ŋdi, eya ta gakotokuwo zãa mɔ siwo le yɔyɔ wu be wòate ŋu afexexe enumake.
- Mɔ siawo ƒe akpa gãtɔ trɔa memori kple dɔwɔɖoɖo ŋusẽ bubu ɖe yɔyɔ ŋu.

## Nu ka ta sync wɔa sesẽ

Zcash zãa zero-knowledge ɖaseɖigbalɛwo be wòagbla gaɖoɖo ƒe detɔwo ɖa tso amewo siwo menya wo o. Bu ɖoɖonu la abe mailroom gã si yɔ fũu kple nu siwo ɖe to ene. Le ga si ʋuʋuɖi la, dɔwɔla ate ŋu axlẽ nuŋɔŋlɔwo eye ana wòanya gaɖoɖoƒewo ƒe akpa siwo nye wò tɔ. Kple Zcash la, nuŋɔŋlɔawo ɣla, eya ta wò gakotoku ele be wòatsɔ nukpɔsafuiwo ayi eye wòakpɔ gaɖoɖoƒe sia ɖe sia le ɖokui me.

Gakotoku ƒe ɖaɖi meɖea gaɖoɖowo ƒe ɖoɖonu blibo o. Eɖoa ŋu ɖe server ŋu, gake server la mate ŋu akpɔ gaɖoɖo ƒe detɔwo o, eya ta mate ŋu aɖo eŋu be "Nye gaɖoƒe ƒe dzesi ƒe nɔŋu nye nenie?" o. Zcash wɔa esia to dɔ la mama me:

1. **Gaɖoɖowo ƒuƒoƒe siwo le compact.** Server abe lightwalletd ene xɔa data tso ɣaɣla dzesi ŋɔŋlɔ blibo si gbɔ eye wòtsɔa nu siwo gakotoku hia be wòanya eƒe gaɖoɖowo ko. Gaɖoɖowo ƒuƒoƒe siwo le compact la sue wu gaɖoɖowo ƒuƒoƒe blibo.
2. **Decryption le dukɔme.** Gakotoku la download-a gaɖoɖowo ƒuƒoƒe siwo le compact, eye wòate ŋu aɖe ɣaɣla nu si wòxɔ le gaɖoɖo me la ɖa kple eƒe nukpɔsafuiwo. Nu siwo ɖea ɖa lae nye eƒe fexexe. Esia nye trial decryption.
3. **Ŋudzedze le dukɔme.** Be wòafexexe didienu aɖe la, gakotoku la hia witness hã, ɖaseɖigbalɛ si ɖee fia be didienu la le adzɔgbeɖeɖe tsitsi me. Witnesswo ƒe ŋudzedze wɔwɔ nyuie la nye sync dɔ la ƒe akpa.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="A Merkle tree: eight transactions are hashed individually, then in pairs, up to a single root hash" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Gaɖoɖowo ƒuƒoƒe siwo le compact hã yɔa ŋdi be woawɔ wo, tsɔ kpe ɖe esia ŋu ne gaɖoɖowo ƒuƒoƒe la xɔ gaɖoɖowo geɖe. Mɔ siawo dometɔ ɖe sia ɖe nye mɔ si wòate ŋu atsɔ ayi be wòana ŋdi ma ɖe asi. Kpɔ [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) be nànya nu tso server ƒe akpa ŋu.

## Mɔwo le nɔnɔme kpui me

| Mɔ | Mɔ ƒe susu vevitɔ | Teƒe si wòdo ŋgɔ | Nɔnɔme |
|---|---|---|---|
| Scan si meɖoa ŋu ɖe ɖoɖo ɖeka ŋu o kple spend-before-sync | Scan gaɖoɖoƒe ƒe afã siwo dzi kuxɔ wo be woaxɔ didienu siwo ate ŋu afexexe | Zcash Android SDK (feature si menye dzidzime o), Zingo ƒe [Pepper Sync](/zcash-tech/pepper-sync) | Pepper Sync ɖe go; SDK feature la le ŋgɔyiyi me le eƒe README |
| Slipstream | Gaɖoɖowo ƒuƒoƒe ƒe xɔxɔ si me wòwɔa dɔ le akpa geɖe, adzɔgbeɖeɖe tsitsi si me nu geɖe mele o, kple nuŋlɔɖeɖe le megbe | Znewco, dɔwɔla si le Zodl ŋu, ɖe go (AGPL-3.0) | Ɖe go, benchmarkwo nye woƒe ŋutikɔkɔeɖeɖe |
| Warp Sync | Trial decryption si wòwɔ le mɔ yeye me, witness ƒe ŋudzedze gbegbe, kple server ƒe spam filter | Ywallet, kple Zkool ("Warp Sync 2") | Ywallet mewɔa dɔ o azɔ; Zkool ƒe nyagblɔɖiwo nye woƒe tɔ |
| Blaze Sync | Scan tsɔ tso gaɖoɖo si wòdze egɔme wu dzi, eye wòwɔa sync ƒe akpa siwo me dɔ wɔa le akpa geɖe | Zecwallet | Esiae nye ŋkeke siwo va yi ƒe nyawo: eƒe dɔwɔla trɔ le 2022 |
| DAGSync | Zɔ ɖe fexexe ƒe ɖoɖonu si tso didienu siwo wònya la gbɔ va se ɖe didienu siwo mefexexe o siwo le fifia | Jack Grigg (str4d) ƒe ɖoɖo, July 2022 | ɖoɖo; meɖee fia be woɖe eɖe go o |
| Nu xɔxɔ si me wònya nu si wòbia o | Xɔ wò ŋutɔ tɔwo ko, eye nàɣla nu si nèbia | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Nyadzɔdzɔ ƒe ŋuti gɔmesese |

## Spend-before-sync kple scan si meɖoa ŋu ɖe ɖoɖo ɖeka ŋu o

Spend-before-sync na wòate ŋu afexexe ga bɔbɔe le emegbe si wòʋu gakotoku la, eye mètsɔ asi le sync blibo la ŋu o. Ewɔa esia to gaɖoɖowo ƒuƒoƒe ƒe scan wɔwɔ le ɖoɖo si meɖoa ŋu ɖe ɖoɖo ɖeka ŋu o la me. Esi wòawɔ ɖoɖonu la tso xexlẽɖoƒe si dze ŋgɔ wu va se ɖe esime wòva yi la, gakotoku la scan-a gaɖoɖoƒe ƒe akpa geɖe, zi geɖe be wòakpɔ gaɖoɖowo siwo va yi la, esi gaɖoɖoƒe xoxowo le downloadm ge. Ne wòkpɔ didienu si mefexexe o si va la, ate ŋu afexexe enumake. Nusi wòtsɔna lae nye memori kple dɔwɔɖoɖo ŋusẽ sue aɖe.

Zcash Android SDK README na "Spend-before-Sync" algorithm le eƒe feature siwo menye dzidzime o la dome, gblɔ be eƒe compact block processor wɔa dɔ kple gaɖoɖowo ƒuƒoƒe tso lightwalletd server la le ɖoɖo si meɖoa ŋu ɖe ɖoɖo ɖeka ŋu o me, eye gblɔ be feature la le ŋgɔyiyi me. README ma ke hã wɔa end-of-support nyametsotso si yɔa version 4.0.0 be nye SDK la ƒe vɔvɔli, eya ta kpɔ SDK si wò gakotoku la zã.

Zingo ƒe [Pepper Sync](/zcash-tech/pepper-sync) nye mɔwɔwɔ si ɖe go na susu sia. Eƒe crate na gaɖoɖoƒe ƒe afãwo ƒe priority eye wòscan-a esi le vevitɔ wu la gbã, eye wòate ŋu atse ɖe te eye wòagbugbɔ adze egɔme.

## Slipstream

Slipstream nye mɔ̃ si wɔna ŋutinya nu eye wòŋlɔe le dɔwɔwɔ-kɔpiƒe me, eye wòle Zcash ƒe gakotoku fɛɛwo ƒe nyatakakawo tsɔtsɔ ɖe dzesi dzi ŋu, woŋlɔe le Rust me, eye Znewco, Inc. (Zcash Open Development Lab) le zodl-inc ƒe organization te le GitHub dzi lae tsɔa kplɔe. Etsɔa cryptography kple gakotoku ƒe ɖoɖo na librustzcash crates siwo me wɔwɔmetrɔ le o, eye wòɖoa ɖoɖo ƒe nuwo: gaɖoɖowo ƒe ŋɔŋlɔ ɖe mɔ geɖe dzi, adzɔgbeɖeɖe ƒe ati sue, ŋlɔɖoɖo tso megbe, tip dzi kplɔkplɔ kple Tor transport ƒe mɔnu. Eŋlɔ le README me be etsoa gakotoku ƒe nyatakakadzraɖoƒe si sɔ kple mɔgbɔ̃a ƒe mɔ.

README la ɖo benchmarkwo tso gakotoku ɖeka le device ene. Le MacBook Pro si xɔ M4 chip dzi la, egblɔ sync si wɔa dɔ le ɣeyiɣi si sɔ ŋu kple sekondi 20, si sɔ kple reference SDK ƒe miniti 22 kple sekondi 30, eye le iPad si wòdze 2016 la dzi la miniti 4 kple sekondi 43, si sɔ kple gaƒoƒo 1 kple miniti 4. Esiawo nye project la ƒe dodokpɔ ɖokuiwo, menye dodokpɔ si womewɔ le woƒe akpa me o; woɖoa ŋu ɖe gakotoku kple device dzi. Project la le AGPL-3.0-only ŋu, eye woate ŋu axɔ commercial licenses.

Le akpa bubu me la, ZecHub nyadzɔdzɔgbalẽ tso June 25, 2026 gblɔ be Zodl 3.6.0 sync-a gakotoku yeyewo tso ɖoɖonu ƒe tip si le fifia, eye wògbegblẽ scan si mehia o.

## Warp Sync

Warp nye sync engine si Ywallet ƒe mɔwɔla, Hanh, wɔ, eye wòɖe fia le early access me le Zcash Community Forum dzi le September 6, 2024 be wòatsɔ ayi eŋu la le Ywallet me. Nyagblɔɖi mawo nu la, ewɔ trial decryption le mɔ yeye me, etsɔa nya meɖoɖo kple didienu adzɔgbeɖeɖe siwo nye spam ɖa, eye womewɔa esia ɖe witnesswo ŋudzedze ko ta o; ezãa server ƒe spam filter si ɖea gaɖoɖowo si me output bɔbɔe wu 32 la ɖa. Ema hã ma gaɖoɖowo ƒuƒoƒe ƒe akpa siwo yɔ fũu la me akpa suewo.

Le eƒe dodokpɔ ɖokui me la, esync gakotoku tso Sapling ƒe activation va se ɖe miniti 5 le Mac Air M1 kple local server ŋu, si sɔ kple gaƒoƒo 1 kple miniti 26 esi womezã spam filter o. Forum ƒe zɔla aɖe gblɔ be eƒe ɣeyiɣi va se ɖe miniti 8 le Intel i7 kple remote server ŋu. Filter la hã ɖea gaɖoɖo 7 ɖa le dodokpɔ ma me le vodada me, esia ɖee fia nusi wòtsɔna ne wòfilter-a nuwo. Nɔŋu siawo tso mɔwɔla kple zɔla aɖe siwo do ɖe eŋu, menye benchmark si womewɔ le woƒe akpa me o. Kpɔ [forum thread](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) kple [Warp Sync](https://ywallet.app/warp/).

> Ywallet mewɔa dɔ o azɔ, eye womegbugbɔe awɔ na Ironwood o, eya ta menye gakotoku si nàɖe eɖe go egbe o. Eƒe dɔwɔla si va yi enye Zkool, si gblɔ be enye Ywallet ƒe dɔwɔla si va yi eye wòɖee fia be esync-a kple "Warp Sync 2". Eya dɔwɔlawo ƒe ŋutikɔkɔeɖeɖe ɖe yɔyɔ ŋu koe nye esia.

## Blaze Sync

Zecwallet team la wɔ Blaze Sync, eye wòscan gaɖoɖowo ƒe ɖoɖonu la le megbe, dze egɔme tso gaɖoɖo si wòdze egɔme wu dzi. Esia na gakotoku la kpɔ didienu siwo wofexexe kple esiwo woxɔ la hafi, eye wòna didienu siwo mefexexe o woate ŋu afexexe esi sync blibo la medze o. Ema hã ma sync ƒe akpa siwo me dɔ wɔa le (gaɖoɖowo ƒuƒoƒe download, trial decryption kple witnesswo ƒe ŋudzedze), eye wòwɔ dɔ le wo me le akpa geɖe, si xɔa memori kple CPU geɖe ɖe yɔyɔ ta. Esiae nye ŋkeke siwo va yi ƒe nyawo: le May 2022 la Zecwallet ƒe dɔwɔla gblɔ be yètrɔ, eye wògblɔ be woaɖe gakotoku la ɖa le ɣleti ade si va yome me, ne team yeye aɖeke medze eŋu o ([forum thread](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Hame ƒe fork ɖe go le zingolabs organization te le June 2022.

## DAGSync

DAGSync nye gakotoku ƒe sync algorithm si Jack Grigg (str4d) ɖo le July 20, 2022. Gakotoku ƒe gaɖoɖowo ɖo directed acyclic graph (DAG): ga tsɔ tso gaɖoɖo si dze egɔme la me, yi tso fexexe me va se ɖe didienu siwo mefexexe o. Le esi wòascan ɖoɖonu la le ɖoɖo ɖeka me la, DAGSync zɔa ɖe fexexe ƒe ɖoɖonu si tso didienu siwo wònya la gbɔ va se ɖe gakotoku la ƒe didienu siwo mefexexe o siwo le fifia, eye wòzãa decryption si dze nu si wòbia ŋu. Eƒe taɖodzinu nye be wòatsɔ gaɖoƒe ƒe dzesi ƒe nɔŋu si wòate ŋu afexexe la ana wòenumake, eye wòakpɔ gaɖoƒe ƒe dzesi ƒe nɔŋu blibo la emegbe. Esi wòɖe eƒe nuŋɔŋlɔ la ɖe go la, eƒe post gblɔ be ECC ƒe core team le eƒe dɔwɔwɔ ŋu le Zcash Rust crates me. Post la megblɔ be woɖe eɖe go loo alo o, eye mekpɔ eŋu ŋu o le axa sia dzi. Kpɔ [original post](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="A directed acyclic graph with five nodes, a to e, where arrows only point forward and never return to a node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Ɖe gaɖoɖoƒe ƒe sekondi 25 na sync wòaslow?

NU7 trɔ gaɖoɖo ƒe ɣeyiɣi si wotsɔna la tso sekondi 75 yi sekondi 25, eya ta gakotokuwo kpɔa gaɖoɖowo ƒuƒoƒe etɔ̃ si sɔ kple esiwo kpɔna la. Hame ƒe benchmark si woɖe ɖe go na sekondi 25 ƒe ɖoɖo la ɖo scan ɣeyiɣi le Zodl ƒe Swift SDK (v0.18.1-beta) me le iPhone 17 simulator dzi, kple mock lightwalletd si zã mainnet gaɖoɖowo nyateƒe. Kple Orchard dɔwɔwɔ ƒe nɔŋu si sɔ la, gaɖoɖoƒe ƒe nɔŋu etɔ̃ wɔ scan ɣeyiɣi la ɖe sekondi 18 pɛ (sɔ ŋu kple 2%), eye nuŋɔŋlɔla la ɖo ta be scan ƒe ŋusẽ do ŋu kple dɔwɔwɔ ƒe nɔŋu, menye gaɖoɖoƒe ƒe nɔŋu o. Nuŋɔŋlɔla la kpe ŋu wɔ proposal la, te eɖe le simulator me, menye hardware nyateƒe dzi o, eye mekpɔ download ɣeyiɣi o, eya ta bu esia abe nu si kpui la ene ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Le scan si yɔa ŋdi wu gbɔ

Scan si yɔa ŋdi wu hã fia be gakotoku la akɔ data geɖe ŋu. Dɔwɔwɔ ƒe mɔ eve le eme be woaɖe esia si.

- **Nu xɔxɔ si me wònya nu si wòbia o.** Zcash Foundation kpɔa [Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) be wòakpɔ ɖe eƒe ŋu be ɖe eate ŋu atsɔ performance ƒe nuxaxa siwo le gakotoku zɔlawo dome fifia la ɖa. [Private information retrieval](/zcash-tech/private-information-retrieval) na gakotoku la ate ŋu axɔ nu aɖe, eye server la manya esi wòxɔ o.
- **Gaɖoɖo ƒe detɔwo tsɔtsɔe ɖa tso ɖoɖonu dzi.** [Project Tachyon](/zcash-tech/project-tachyon) nye ɖoɖo be wòagblẽ gaɖoɖowo ƒe ɖoɖonu la ŋu be wòatsɔ fexexe ƒe nya siwo ɣla la ɖo, ale be gakotokuwo magahi trial decryption o. Womeɖe eɖe go o.

Zcash Security ƒe post tso [scalable private messaging](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) ɖoa nuxaxa ma ɖe akpa. Gakotoku aɖewo hã download-a nya kpui data katã si menye gaɖoƒe ƒe dzesi aɖe tɔ o, esia naa ɣaɣla yina edzi, gake wòtsɔa dɔwɔɖoɖo ŋusẽ bubu.

## Vodada siwo gbɔna zi geɖe

- **Bu be server la nya wò gaɖoƒe ƒe dzesi ƒe nɔŋu.** Etsɔa gaɖoɖowo ƒuƒoƒe siwo le compact la vɛ ko. Wò gakotoku la ɖea wo ɖa eye wòse wo gɔme le dukɔme kple wò nukpɔsafuiwo.
- **Tse sync la ɖa kaba.** Mɔ aɖewo naa fexexe si wòate ŋu afexexe la vɛ hafi sync la wu, gake ŋkekewo ƒe ŋutinya kple didienu xoxowo le dɔ me akpɔ.
- **Trɔ Zcash sync kple ʋuʋuɖi-ɖoɖonu sync.** Mɔ si yɔa ŋdi wu ate ŋu axɔ ɣaɣla ƒe asixɔxɔ. Gakotoku la wɔa dɔ si public-coin server wɔa to wò account ƒe ʋuʋuɖi xexlẽ me.

## Biabia siwo wobia zi geɖe

<FaqItem q="Why does my wallet take so long to sync?">

Gakotoku la ele be wòate ŋu aɖe ɣaɣla nu si wòxɔ le gaɖoɖo me la ɖa eɖokui, eye dɔ la ƒe nɔŋu do ŋu kple ɖoɖonu la ƒe gɔme, menye fexexe ƒe nɔŋu si nèxɔ o. Gakotoku si wòɖe ɖe edzi o le ɣeyiɣi aɖe la hia be wòakpɔ nya siwo va yi geɖe.

</FaqItem>

<FaqItem q="Does the server learn my balance when I sync?">

Ao. Server la ɖoa gaɖoɖowo ƒuƒoƒe siwo le compact la ɖe wò, eye mekpɔe o be gaɖoɖowo ƒe nuyiwo ka ɖea ɖa na wò. Nu si light wallet server ate ŋu akpɔ fifia la, wòkpɔe le [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) axa dzi.

</FaqItem>

<FaqItem q="Can I spend before the sync finishes?">

Le gakotoku siwo scan-a le ɖoɖo si meɖoa ŋu ɖe ɖoɖo ɖeka ŋu o me la, ae, ne didienu la wòkpɔ xoxo. Ŋkekewo ƒe ŋutinya xoxowo le dɔ me akpɔ.

</FaqItem>

<FaqItem q="Will syncing get faster?">

Team geɖewo le eŋu dɔ wɔm, eye woɖea benchmarkwo ɖe go, gake nɔŋu mawo nye projectwo ŋutɔ ƒe dodokpɔ. Mɔ siwo ɖea scan ƒe ŋu ɖa katã, abe nu xɔxɔ si me wònya nu si wòbia o kple Tachyon ene, nye nyadzɔdzɔwo alo ɖoɖo siwo womeɖe eɖe go o.

</FaqItem>

## Axa siwo sɔ kple esia

- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - lightwalletd infrastructure si light wallets ɖoa ŋu ɖe eŋu
- [Viewing Keys](/zcash-tech/viewing-keys) - nukpɔsafui siwo gakotokuwo zãna be woakpɔ woƒe didienuwo eye woaɖe wo ɖa
- [Pepper Sync](/zcash-tech/pepper-sync) - Zingo ƒe sync engine si zãa scan si meɖoa ŋu ɖe ɖoɖo ɖeka ŋu o
- [Private Information Retrieval](/zcash-tech/private-information-retrieval) - data xɔxɔ si me wòɣla esi nèbia
- [Project Tachyon](/zcash-tech/project-tachyon) - ɖoɖo si gblẽ trial decryption ɖa
- [Wallet Birthday Height](/using-zcash/wallet-birthday-height) - gaɖoɖowo ƒuƒoƒe si gakotoku la dze scan ɖe eŋu esi nèɖo egbɔ
- [FROST](/zcash-tech/frost) - fexexe ŋu dziɖuɖu si mama le mɔ geɖe, na ɣaɣla ZEC

## Nɔnɔme ƒe ŋutinya

- [Slipstream tso GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: Graph-aware Zcash wallets](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Oblivious Message Retrieval](https://zfnd.org/oblivious-message-retrieval/)
- [Scalable private money needs scalable private messaging](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
