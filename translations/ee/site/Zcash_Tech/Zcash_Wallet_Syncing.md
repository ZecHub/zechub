<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Gakotoku ƒe Sync

> Sync nye ale si gakotoku kpɔa eƒe ga ɣaɣla. Wòwɔa didi elabena Zcash mate ŋu na server be wòadi la o, eye ta la gakotoku ɖe sia ɖe ele be wòawɔ dɔ la ƒe akpa aɖe eya ŋutɔ.

## TL;DR

- Server mate ŋu akpɔ ga ɣaɣla ƒe agbaleɖevi abe ale si wòate ŋu awɔe na Bitcoin ene o, elabena gaɖoɖo ɣaɣla dea woƒe nyawo ɣaɣla.
- Gakotoku siwo ƒe kpɔɖeŋu le akpa ɖeɖe me ƒoa gaɖoɖowo ƒuƒoƒe sue siwo le server dzi abe lightwalletd, eye woɖea nyatakakawo si hiã la ɖe wo ŋutɔƒe dzi kple woƒe safuiwo.
- Gaɖoɖowo ƒuƒoƒe siawo ƒe nyatakakawo ɖeɖe kple woƒe dɔwɔwɔ ɖoa ɣeyiɣi, eye ta la gakotoku za mɔ siwo ƒe ɖiɖi kpɔa be nàte ŋu asɔ va se ɖe esime wòaxɔ ga.
- Mɔ siawo ƒe akpa gãtɔ tsɔa ŋkɔkɔewo alo dɔwɔwɔ ƒe ŋusẽ bubu na ɖiɖi.

## Nu ka ta sync wɔa sesẽ

Zcash zãa ɖaseɖigbalɛ zero-knowledge be wòakpɔ gaɖoɖo ƒe nyawo ɣaɣla na ame siwo le go. Bu ɖoɖonu la abe ame ƒe nu ƒuƒoƒe gã aɖe si me adaka siwo tu ɖe wo me le ene. Kple ga si le nuwo ƒe ʋuʋuɖi me la, dɔwɔla la ate ŋu axlẽ dzesiwo eye wòagblɔ na wò adaka kawoe nye tɔwò. Kple Zcash la, dzesiwo le ɣaɣla me, eye ta la wò gakotoku ele be wòatsɔ eƒe safuiwo, eye wòado adakawo ŋu zi ɖekaɖeka le ɣaɣla me.

Gakotoku si le akpa ɖeɖe me meɖoa blockchain blibo la ɖe eme o. Eɖoa ŋu ɖe server dzi, gake server la mate ŋu akpɔ gaɖoɖo ƒe nyawo o, eye ta la mate ŋu ɖo eŋu be "nye agbaleɖevi ƒe asiɖe le aleke?" o. Zcash wɔa esia to dɔa ma ɖe akpa siawo me:

1. **Gaɖoɖowo ƒuƒoƒe kpuiwo.** Server aɖe abe lightwalletd tsɔa nyatakakawo le ɣaɣla dzesi ŋɔŋlɔ blibo aɖe si, eye wòɖea nu siwo gakotoku hiã be wòakpɔ eƒe gaɖoɖowo la ko ɖe eme. Gaɖoɖowo ƒuƒoƒe kpui siawo sue wu gaɖoɖowo ƒuƒoƒe blibowo ŋutɔ.
2. **Nyatakakawo ɖeɖe le wò ŋutɔƒe dzi.** Gakotoku la ƒoa gaɖoɖowo ƒuƒoƒe kpuiwo, eye wòdi be wòade didienu siwo le ɣaɣla me la ɖe eme kple eƒe safuiwo. Wo siwo ɖea ɖe eme lae nye eƒe fexexe. Esia nye nyatakaka ɖeɖe tsɔ le afɔƒeƒo me.
3. **Nuwo ŋlɔ ɖe eme le wò ŋutɔƒe dzi.** Be wòasɔ didienu aɖe la, gakotoku la hã le be wòaɖo ŋku dzesi aɖe, ɖaseɖigbalɛ si fia be didienua le adzɔgbeɖeɖe ƒuƒoƒe la me. Dzesiwo siwo wòle be wòatsɔ awɔ dɔ la ƒe nyatakakawo ɖeɖe ɖe eƒe nuŋɔŋlɔ kple sync ƒe dɔa me.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="A Merkle tree: eight transactions are hashed individually, then in pairs, up to a single root hash" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Gaɖoɖowo ƒuƒoƒe kpuiwo hã le be wòatsɔ ɣeyiɣi awɔ wo ƒe dɔa, vevietɔ ne gaɖoɖowo ƒuƒoƒe la ƒo gaɖoɖo geɖewo ɖe eme. Mɔ ɖe sia ɖe si le anyi la nye mɔ bubu si kpɔa be ɣeyiɣi si wòle be nàlala la nasẽ. Kpɔ [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) be nàkpɔ server ƒe dɔwɔwɔwo.

## Mɔ siwo le eme le ŋku ɖeɖe me

| Mɔ | Nyateƒe si le eme | Afisi wòle | Nɔnɔme |
|---|---|---|---|
| Afɔɖoɖo si me nyo le ɖoɖo me kple sɔ xoxo hafi sync | Dze afɔɖoɖo la le teƒe siwo dzi wòle be nàkpɔ didienu siwo ŋu wòate ŋu asɔ la me | Zcash Android SDK (nɔnɔme si me wɔ dɔ o), Zingo ƒe [Pepper Sync](/zcash-tech/pepper-sync) | Pepper Sync de go; SDK ƒe nuwɔna la le README me nɔa ŋgɔ na wɔwɔ |
| Slipstream | Gaɖoɖowo ƒuƒoƒe ƒe nyatakakawo ƒoƒo le mɔ geɖe dzi, adzɔgbeɖeɖe ƒuƒoƒe si me núwo ƒe akpa geɖe me li o, kple nuŋɔŋlɔ si yɔa ɣeyiɣi me | Znewco, dɔwɔla si le Zodl megbe lae de go (AGPL-3.0) | Ede go, agbalẽdzesiwo tso wo ŋutɔ ƒe numeɖeɖe me |
| Warp Sync | Nyatakaka ɖeɖe tsɔ le afɔƒeƒo me, didienuwo siwo wòle be wòatsɔ awɔ dɔ la ƒe nyatakakawo dzra geɖe, kple spam ƒe dzɔdzɔkpɔkpɔ si le server dzi | Ywallet, kple Zkool ("Warp Sync 2") | Ywallet mewɔa dɔ egbea o; Zkool ƒe nyaɖeɖe nye wo ŋutɔ tɔ |
| Blaze Sync | Dze afɔɖoɖo la le gaɖoɖo si keke vie la ƒe megbe, eye wòwɔ sync ƒe akpa siwo le eme la ɖe mɔ geɖe dzi | Zecwallet | Xoxo: eƒe dɔwɔla ƒe kpekpeɖeŋu trɔ ɖe ŋgɔ le 2022 me |
| DAGSync | Kplɔ gaɖoɖo siwo tsoa didienu siwo wònya me la ƒe ɖoɖonu, va se ɖe didienu siwo womeɖo dɔ na o siwo le egbea la dzi | Jack Grigg (str4d) ƒe mɔɖeɖe, July 2022 | Mɔɖeɖe; womeɖe dɔa ɖe go le eme o |
| Nu siwo wòka ɖe wò ŋutɔ tɔwo ko ŋu xɔxɔ | Xɔ nu siwo wò ŋutɔ tɔwo ko eye na wò kpɔɖeŋu ɖo ŋku nu si nèbia la ŋu o | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Nyatakakagbugbɔ |

## Sɔ xoxo hafi sync kple afɔɖoɖo si me nyo le ɖoɖo me

Sɔ xoxo hafi sync na wò ate ŋu asɔ ga le ɣeyiɣi kpui aɖe me le gakotoku la ʋu ɖo vɔ megbe, negbe wòle be nàlala sync blibo la hafi. Ewɔa esia to gaɖoɖowo ƒuƒoƒe ƒe afɔɖoɖo le ɖoɖo si me nyo la me. Ne womeɖoa ɖoɖonu la ƒe afɔɖoɖo tso xoxo va egbea o la, gakotoku la tsɔa afɔɖoɖo geɖe wɔa dɔa. Gake gakotoku la laa afɔɖoɖo geɖe, vevietɔ esi wòle gaɖoɖo yeye siwo wòxɔna la dim, le esime gaɖoɖowo ƒuƒoƒe xoxowo le ƒom. Ne ekpɔ didienu si womede dɔ na o si nye yeye la, nàte ŋu asɔ didienua enumake. Esia ƒe asixɔxɔe nye ŋkɔkɔe kple dɔwɔwɔ ƒe ŋusẽ kakɛ aɖe.

Zcash Android SDK README ɖo "Spend-before-Sync" ƒe afɔɖoɖo la ɖe eƒe nuwɔna siwo me wɔ dɔ o la dome, gblɔ be eƒe gaɖoɖowo ƒuƒoƒe kpuiwo ƒe dɔwɔla la tsɔa gaɖoɖowo ƒuƒoƒe tsoa lightwalletd server la si le ɖoɖo si me nyo la me, eye wòɖe nu be nuwɔna la le wɔwɔ me. README ma ke hã ɖo dɔwɔwɔ ƒe nuɖoɖo ƒe nya aɖe ɖe eme, si ɖo version 4.0.0 abe SDK ƒe vɔvɔli siwo wòava la ene, eye ta la kpɔ SDK si wò gakotoku la zãa.

Zingo ƒe [Pepper Sync](/zcash-tech/pepper-sync) nye mɔɖeɖe aɖe si de go, eye wòwɔa mɔ sia dɔ. Eƒe crate ƒoa gaɖoɖowo ƒuƒoƒe ƒe afɔɖoɖowo ɖe dzesiwo me eye wòzãa afɔɖoɖo si keke vie la gbãtɔ; wòate ŋu atsɔe aɖo ɖe megbe eye wòaɖe dɔa gɔme ake.

## Slipstream

Slipstream nye sync engine aɖe si le mɔ ʋuʋu me na Zcash gakotoku siwo le akpa ɖeɖe me, eye wòŋlɔe kple Rust. Znewco, Inc. (Zcash Open Development Lab) lae dzra edzi, le zodl-inc organization te le GitHub. Etsɔa nuŋlɔɖi kple gakotoku ƒe ɖoɖowo ɖe librustzcash crates si wowotrɔ o la, eye wòwɔa dɔ siwo kpɔa ɖoɖo ɖe nuwo ƒe dome: gaɖoɖowo ƒuƒoƒe ƒe nyatakakawo ƒoƒo le mɔ geɖe dzi, adzɔgbeɖeɖe ƒuƒoƒe si me núwo ƒe akpa geɖe me li o, nuŋɔŋlɔ si yɔa ɣeyiɣi me, tip-following kple Tor transport ƒe ɖoɖo. Eƒe README gblɔ be wòɖea gakotoku ƒe database si sɔ kple mɔ si ƒe nyati nye mɔ̃ la.

README la ɖo agbalẽdzesiwo tso gakotoku ɖeka si le mɔ̃ɖeƒe etɔ̃ kple device ene dzi. Le MacBook Pro si me M4 chip le me dzi la, egblɔ be sync la wɔ dɔ le ɣeyiɣi ŋkeke 20 fefewoe, le esime SDK si nye mɔ si ƒe nyati nye mɔ̃ la na ɣeyiɣi ɣleti 22 kple miniti 30. Le iPad 2016 dzi la, egblɔ be ɣeyiɣi miniti 4 kple sekan 43, le esime nu si nye mɔ si ƒe nyati nye mɔ̃ la na ɣeyiɣi gaƒoƒo 1 kple miniti 4. Numekpɔkpɔ siawo tso project la ŋutɔ, menye numekpɔkpɔ si ame bubuwo wɔ le eƒe ŋu o; wòade asi ɖe gakotoku kple device si wòzãa la dzi. Project la le AGPL-3.0-only lisensi te, eye lisensi siwo wòate ŋu azã le anyigbaƒe ƒe dɔwɔwɔ me hã li.

Le nu bubu aɖe me la, ZecHub nyadzɔdzɔgbalẽ si tso June 25, 2026 me la gblɔ be Zodl 3.6.0 ɖea gakotoku yeye ƒe sync tso ɖoɖonu la ƒe tip si le egbea la me, eye wòɖea afɔɖoɖo si hiã o la ta.

## Warp Sync

Warp nye sync engine si Ywallet ƒe developer, Hanh, wɔ. Wogblɔ eƒe nu le ŋgɔdonya me le Zcash Community Forum dzi le September 6, 2024, be wòaxɔ teƒe engine si le Ywallet me. Le nyawo siwo ame siawo ŋlɔ la nu la, ewɔe be trial decryption yeye, eye wòmegbea didienu siwo wòle be wòatsɔ awɔ dɔ la ƒe adzɔgbeɖeɖe ƒuƒoƒe siwo nye spam la ɖoɖo eye wòhash wo, ne wòele witnesswo ɖem ɖo ko ta. Ezaa hã spam ƒe dzɔdzɔkpɔkpɔ si le server dzi, si ɖea gaɖoɖo siwo ƒe nu siwo woɖe le eme wu 32 la ɖa. Ema gaɖoɖowo ƒuƒoƒe ƒe afɔɖoɖo siwo ʋu sesẽ la hã ɖe akpa suewo me.

Le nuŋlɔla la ŋutɔ ƒe numekpɔkpɔ me la, eɖo gakotoku aɖe ƒe sync tso Sapling ɖeɖeɣi la ƒe ɣeyiɣi miniti 5 fefewoe le Mac Air M1 dzi, si zãa server si le eƒe dɔwɔƒe, ne ètsɔe sɔ kple ɣeyiɣi gaƒoƒo 1 kple miniti 26 si me spam ƒe dzɔdzɔkpɔkpɔ mewɔ dɔ o. Forum ƒe zãla aɖe gblɔ be eƒe sync ɖo ɣeyiɣi miniti 8 fefewoe le Intel i7 dzi, si zãa server si le teƒe bubu. Dzɔdzɔkpɔkpɔ la hã ɖe gaɖoɖo 7 ɖa le numekpɔkpɔ ma me, si fia mɔ si me dzɔdzɔkpɔkpɔ wɔa dɔ la ƒe asixɔxɔ. Numewo siawo tso developer la kple zãla aɖe me, menye agbalẽdzesi si ame si wɔ dɔ la mekpɔ le eƒe ŋu o. Kpɔ [forum thread](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) kple [Warp Sync](https://ywallet.app/warp/).

> Ywallet wòmegawɔa dɔ egbea o, eye womatrɔe na Ironwood o, eye ta la menye gakotoku si wòle be nàde egbea o. Eƒe vɔvɔli nye Zkool, si gblɔ be enye Ywallet ƒe vɔvɔli, eye wògblɔ be wòwɔa sync kple "Warp Sync 2". Dɪɪdi ƒe nyagblɔɖi sia nye developerwo ŋutɔ tɔ.

## Blaze Sync

Zecwallet ƒe team lae wɔ Blaze Sync, eye wòkplɔ blockchain la ƒe afɔɖoɖo ɖe megbe, dze egɔme tso gaɖoɖo si keke vie la dzi. Esia na gakotoku la kpɔ didienu siwo wosɔ xoxo hafi woaxɔ didienu siwo woxɔ, eye wòana didienu siwo womede dɔ na o la be wòava te ŋu azã wo, ne sync blibo la mewu o hã. Ema sync ƒe akpa siwo le eme la hã ɖe wo dome (gaɖoɖowo ƒuƒoƒe ƒoƒo, trial decryption kple witnesswo ƒe nyatakakawo ɖeɖe), eye wòwɔ dɔ wo ɖe mɔ geɖe dzi; esia zãa ŋkɔkɔe kple CPU bubu le ɖiɖi ta. Esia nye nu si va yi: le May 2022 me la, Zecwallet ƒe dzikpɔla gblɔ be yètsɔ eƒe kpekpeɖeŋu ɖe ŋgɔ, eye wògblɔ be woaɖe gakotoku la ɖa le ɣleti ade siwo ava me ne team yeye aɖeke meva o ([forum thread](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Community fork aɖe va do le zingolabs organization me le June 2022.

## DAGSync

DAGSync nye gakotoku ƒe sync ƒe afɔɖoɖo si Jack Grigg (str4d) de mɔɖeɖe le July 20, 2022. Gakotoku aɖe ƒe gaɖoɖowo wɔa directed acyclic graph (DAG): ga tsoa gaɖoɖo si dze egɔme, to sɔxɔxɔ me, va se ɖe didienu si womede dɔ na o la dzi. Ne wòmeɖoa ɖoɖonu la ƒe afɔɖoɖo ɖe mɔ si me nyo la me o la, DAGSync kplɔa sɔxɔxɔ sia ƒe ɖoɖonu tso didienu siwo wònya me la dzi va se ɖe gakotoku la ƒe didienu siwo womede dɔ na o siwo le egbea la dzi, eye wòzãa nyatakaka ɖeɖe si dzi wòtsoa afɔ tsɔɖoɖo. Eƒe taɖodzinu nye be wòana agbaleɖevi ƒe ɖoɖo si le te wu be wòasɔ la nava eme enumake, eye wòana agbaleɖevi blibo la nava eme le megbe. Esi wode mɔɖeɖe la ɖa la, nyagblɔɖi la gblɔ be ECC ƒe core team le dɔ wɔm be wòadɔ eŋu ɖe Zcash Rust crates me. Nyagblɔɖi la meɖo nya aɖeke be woɖe dɔa ɖe go hafi o, eye nyati sia hã mate ŋu ade edzi o. Kpɔ [original post](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="A directed acyclic graph with five nodes, a to e, where arrows only point forward and never return to a node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Gaɖoɖo ƒe miniti 25 ƒe ɣeyiɣi ɖoa sync ƒe ɖiɖi?

NU7 ɖe gaɖoɖo ƒe ɣeyiɣi si woɖo ta na la tso sekan 75 va se ɖe sekan 25, eye ta la gakotokuwo kpɔa gaɖoɖowo ƒuƒoƒe etɔ̃ sɔŋ. Community ƒe numekpɔkpɔ aɖe si wowɔ na mɔɖeɖe si ƒe ɣeyiɣi nye sekan 25 la ɖe afɔɖoɖo ƒe ɣeyiɣi si le Zodl Swift SDK (v0.18.1-beta) me, le iPhone 17 simulator dzi, eye wòzã mock lightwalletd si me mainnet ƒe gaɖoɖo ŋutɔwo le. Esi wòtsɔ Orchard ƒe dɔwɔwɔ ƒe xexlẽɖoɖo ɖeka la, gaɖoɖowo ƒuƒoƒe ƒe xexlẽɖoɖo ƒe ɖɔɖɔ ŋutɔ hã na scan ƒe ɣeyiɣi ƒe milisekan 18 fefewoe (si nye abe 2% ene), eye nuŋlɔla la gblɔ be scan ƒe asixɔxɔ tso dɔwɔwɔ ƒe xexlẽɖoɖo me, menye gaɖoɖowo ƒuƒoƒe ƒe xexlẽɖoɖo me o. Nuŋlɔla la kpe mɔɖeɖe la ŋu, èwɔ numekpɔkpɔ la le simulator dzi, menye mɔ̃ ŋutɔ dzi o, eye mèwɔ download ƒe ɣeyiɣi ƒe dzesi o, eye ta la bu enea abe numekpɔkpɔ si le teƒe didi aɖe ko ene ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Wu ɖiɖi sesẽ va dzi

Scan ƒe ɖiɖi sesẽ hã fia be gakotoku la le be wòakpɔ nyatakaka geɖe. Dɔwɔwɔ ƒe mɔ eve le eme, eye woƒe taɖodzinu nye be woaɖe esia ɖa.

- **Nu siwo wòka ɖe wò ŋutɔ tɔwo ko ŋu xɔxɔ.** Zcash Foundation wòwɔ numekpɔkpɔ le [Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) ŋu be wòakpɔ ne wòate ŋu aɖe gakotoku zãlawo ƒe sesẽ siwo le egbea la ɖa. [Private information retrieval](/zcash-tech/private-information-retrieval) na gakotoku la be wòaxɔ nu aɖe, ne server la menya nu si wòbia la o.
- **Gaɖoɖo ƒe nyatakakawo tsɔ ɖe ɖoɖonu la ƒe go.** [Project Tachyon](/zcash-tech/project-tachyon) nye mɔɖeɖe aɖe be woaɖe blockchain la ɖa le fexexe ƒe ɣaɣla nyawo xexe me, ale be gakotokuwo magahiã be woatsɔ trial decryption awɔ dɔ o. Womewɔe dɔ egbea o.

Zcash Security ƒe nyagblɔɖi si ku ɖe [scalable private messaging](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) ŋu ɖo nya ɖeka sia ɖe mɔ nu. Gakotoku aɖewo hã ƒoa memo ƒe nyatakakawo katã, negbe nu siwo wɔ gaɖoƒe ƒe dzesi aɖe tɔwo; esia na ɣaɣla kpɔɖi sesẽ, gake eƒo nuwɔwɔ ƒe ŋusẽ bubu.

## Afɔku siwo dzɔna

- **Nunya be server la nya wò agbaleɖevi.** Etsɔa gaɖoɖowo ƒuƒoƒe kpuiwo ɖe wò si. Wò gakotoku lae ɖea wo nyawo ɖe eme, eye wòde wo gɔme le wò ŋutɔƒe dzi kple wò ŋutɔ ƒe safuiwo.
- **Eɖe sync me vɔ enumake.** Mɔ aɖewo na ga si wòate ŋu asɔ, siwo va ɖe wò si vie la, wòava eme hafi sync la nu vɔ; gake nu xoxowo kple didienuwo ate ŋu anɔ dɔ wɔm.
- **Tsɔ Zcash sync sɔ kple ɖoɖonu si me nuwo le ʋuʋuɖi me ƒe sync.** Mɔ si ƒe ɖiɖi me sɔ o la ate ŋu anye nu si wòle be nàxɔ be ɣaɣla nava eme. Gakotoku lae wɔa dɔ si server si zãa ga si le ʋuʋu me la wɔna, to wò akɔntabubu la xlẽm le ʋuʋu me.

## Biabia siwo doa dzesi

<FaqItem q="Why does my wallet take so long to sync?">

Gakotoku la le be wòade didienu siwo le ɣaɣla me la ɖe eme eya ŋutɔ, eye dɔwɔwɔ ƒe asixɔxɔ tso ɖoɖonu la ƒe kɔkɔe me, menye fexexe ƒe xexlẽɖoɖo me o. Gakotoku si wogbã le ɣeyiɣi didi aɖe me la le be wòatsɔ ɣeyiɣi awu nu siwo wòƒo ŋu la.

</FaqItem>

<FaqItem q="Does the server learn my balance when I sync?">

Ao. Server la tsɔa gaɖoɖowo ƒuƒoƒe kpuiwo ɖe wò si, eye mekpɔa didienu siwo ɖea ɖe eme na wò la o. Nu si light wallet server ate ŋu akpɔ la, woɖe eme le [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) ƒe nyati la me.

</FaqItem>

<FaqItem q="Can I spend before the sync finishes?">

Le gakotoku siwo laa afɔɖoɖo le ɖoɖo si me nyo la me la, ee, le didienu siwo gakotoku la kpɔ xoxo la ŋu. Nu xoxowo ate ŋu anɔ didim.

</FaqItem>

<FaqItem q="Will syncing get faster?">

Team geɖe le dɔ wɔm le eŋu, eye wo dometɔ aɖewo ɖea agbalẽdzesiwo ɖe go, gake numewo siawo nye projectwo ŋutɔ tɔ. Mɔ siwo ɖea scanning ƒe dɔ la ɖa, abe nu si wòka ɖe wò ŋutɔ tɔwo ko ŋu xɔxɔ kple Tachyon ene, nye numekpɔkpɔ alo mɔɖeɖe, eye womewɔe dɔ egbea o.

</FaqItem>

## Nyati siwo sɔ kple esi

- [Ŋuteteŋu gakotokuwo ƒe ɣaɣla dzesi ŋɔŋlɔwo](/zcash-tech/lightwallet-nodes) - lightwalletdŋuteteŋu si gakotoku siwo me dɔa la wɔa zã
- [Nukpɔsafuiwo](/zcash-tech/viewing-keys) - Safui siwo gakotokuwo zãna be woade dzesi eye woaɖe woawo ŋutɔ ƒe didienuwo ƒe gɔme
- [Pepper Ŋuteteŋu](/zcash-tech/pepper-sync) - Zingoƒe ŋuteteŋu engine, si wɔa nuwo dzesi le mɔ si me wɔɖoɖo mele o
- [Nya ƒe kpɔkpɔ le ɣaɣla me](/zcash-tech/private-information-retrieval) - Nya xɔxɔ si me wòɖe ɖe eme nu si wòbia la o
- [Dɔwɔƒe Tachyon](/zcash-tech/project-tachyon) - Nyagbe be woaɖe trial decryption ɖa
- [FROST](/zcash-tech/frost) - Gaɖoɖoɖoŋu ƒe ŋusẽ ƒoƒo le dzidzime, na ZEC siwo ɣaɣla wozu.

## Nyatakakagbugbɔ

- [Slipstream le GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: Graph-aware Zcash wallets](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Oblivious Message Retrieval](https://zfnd.org/oblivious-message-retrieval/)
- [Scalable private money needs scalable private messaging](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
