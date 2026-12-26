<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslink Protocol

Crosslink nye ɖoɖo si wòle ɖoɖem be wòanye mɔ̃ɖoɖo si le Zcash gbegbɔgblɔ ɖi me: PoW kple PoS ƒe ƒoƒo ƒu. Nukula wɔa gaɖoɖowo ƒuƒoƒe, eye ga ƒuƒoƒo me ɖoɖi ɣaɣla dzesi ŋɔŋlɔwo ƒe ha aɖe kɔa nuto evelia si wòana gaɖoɖowo ƒuƒoƒe nanuwuwu. Shielded Labse wɔe.

> **Nɔnɔme:** Crosslink nye ɖoɖo si wòle ɖoɖem. Emenɔa dɔ wɔa o le Zcash mainnet dzi, eye ele be wòayi le Zcash ƒe dziɖuɖu ƒe mɔ̃ standard dzi hafi. Egbe la, ewɔa dɔ le Shielded Labs' Feature Net, test network si le mɔ dzi.

## Le kpɔɖeŋu me

| | |
|---|---|
| **Nu kae nye** | PoW/PoS ƒe ɖoɖo ƒoƒu si ƒoa PoW kple BFT mɔ̃ ɖoɖo |
| **Nugbe vevi** | Nuwuwu le teƒe si PoW alo PoS sia ɖeka le dedie |
| **Gaɖoɖonu eve** | Gaɖoɖonu si wòwu (`LOG_fin`) kple gaɖoɖonu si wɔa dɔ kabakaba (`LOG_ba`) |
| **Dɔwɔnu si wɔa nu le gbɔdzɔme** | Nudzɔdzɔ Ƒe Ɣeyiɣi ɖoa gaƒuƒoƒo ƒe dɔwɔwɔ nu, ne nuwuwu va yia megbe akpa |
| **Akɔɖe ƒe ma (ɖoɖo si li fifia)** | 40% nukula / 40% PoS (36% gaƒuƒola, 4% nuwuwu dɔwɔla) / 20% Dev Fund |
| **Ame kae wòwɔa** | Shielded Labs, kple kpekpeɖeŋu tso ZODL abe ale siwo ene |
| **Afikae ewɔa dɔ** | Crosslink Feature Net (test network) |

## Nu ka ta ɖoɖo ƒoƒu

- **Nukuku ƒe dɔwɔnuŋu menya ɖe eme akpa o.** Ga ƒuƒoƒo na gaɖemekpɔla geɖewo be woakpe ɖe mɔ̃ ŋu, eye menye ASIC dɔwɔla siwo ɖeɖe koe o.
- **Dedie si kɔ ɖe dzi.** Ga ƒuƒoƒo me ɖoɖi ɣaɣla dzesi ŋɔŋlɔwo kɔa xɔxɔɖeŋu ɖe ɖoɖonu trɔtrɔ kple 51% dɔwɔwɔ ŋu.
- **Agbeɖeɖe ƒe dɔwɔwɔ sesẽ vie.** Dedie ƒe akpa aɖe tsoa nukuku me yi ga ƒuƒoƒo me.
- **Mɔ aɖe si wɔa nu le ɖeɖeɖe me.** ɖoɖo ƒoƒu nye gɔmedzedze si kɔ ɖe PoS blibo ŋu. Ena nukuku kple ga ƒuƒoƒo aɖo kpe ɖe wo nɔa teƒe ɖeka, eye wòɖea afɔku dzi ɣeyiɣi si ɣaɣla dzesi ŋɔŋlɔwo ƒe ga ƒuƒoƒo kple dzidodo le tsitsim. Ethereum wɔa mɔ si le vevie ɖe esi ene le dɔwɔwɔ me.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Ale si wòwɔa dɔ

Crosslink na Zcash ɖoɖonu la ƒe nɔnɔme eve:

- **Gaɖoɖonu si wòwu (`LOG_fin`).** Ne gaɖoɖowo ƒuƒoƒe ge ɖe eme vɔ la, megbɔna le megbe o, ne BFT mɔ̃ ɖoɖo alo PoW ɖoɖonu la le dedie. Esi mɔ̃ɖoɖo ƒe akpa ɖeɖeɖe le la, eɖoa dɔ te; latency la sɔ kɔ wu Zcash blockchain si li fifia ƒe eve ŋu hafi, ne wòle ɖaseɖigbalɛ siwo sɔ la ƒe nyawo.
- **Gaɖoɖonu si wɔa dɔ kabakaba (`LOG_ba`).** Esi wòle dɔ kabakaba. Eɖea gaɖoɖonu si wòwu la dzi, eye megakɔa wu *L* gaɖoɖowo ƒuƒoƒe o; eƒe dedie kple latency mekpɔa gɔme wu Zcash ƒe nɔnɔme fifia. Le Crosslink 2* ɖoɖo si wòwɔna kpuie me la, eyae nye PoW ɖoɖonu.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Nuwuwu dɔwɔla.** ɣaɣla dzesi ŋɔŋlɔwo si woyɔna be nuwuwu dɔwɔla la ɖea asi ɖe gaɖoɖowo ƒuƒoƒe dzi le ga si wode ɖe ga ƒuƒoƒo me ZEC dzi. Ga ƒuƒoƒola de gaɖeɖewo na nuwuwu dɔwɔla, eye nuwuwu dɔwɔla siwo ga ƒuƒoƒo le wo si wu la votea be woawu gaɖoɖowo ƒuƒoƒe. Agbalẽ xoxoawo yɔa wo be notary. Teƒe gɔmeɖoɖo suewo me la, woɖoa ha si woɖo ɖi; teƒe siwo kplɔe yome la, wotia wo le ga ƒuƒoƒo nu.

**Crosslink 2.** ɖoɖo si wòwɔna kpuie sia ƒoa BFT dɔwɔla siwo te gbe la kple nukula ƒu ɖeka. Esia fia be trɔtrɔ bubu sue aɖewo koe hiã, eye ena BFT nuto si ŋutɔ mete ɖe eme o wòava eme, ale be wòana prototype wɔwɔ kple dɔwɔwɔ ƒe gɔmedzedze bɔbɔe.

### Nudzɔdzɔ Ƒe Ɣeyiɣi

Ne gaɖoɖonu si wòwu la kplɔ gaɖoɖonu si wɔa dɔ kabakaba la megbe wu *L* gaɖoɖowo ƒuƒoƒe, Crosslink ɖoa **Nudzɔdzɔ Ƒe Ɣeyiɣi** me. PoW gaɖoɖowo ƒuƒoƒe wɔwɔ yi edzi, ale dedie si vevi la li, gake ga ƒe dɔwɔwɔ nu ɖoa te va se ɖe esime nuwuwu va ɖo. Esia de asi ɖe nu si ta gaɖoɖonu si wɔa dɔ kabakaba la megaloa akpa o wu nuwuwu ƒe nɔnɔme dzi, eye wòkpe ɖe afɔku gãwo ƒe dzidzedze ŋu abe dɔwɔwɔ ŋu xɔxɔɖeŋu gã ene.

## Nɔnɔmetata aɖe

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Nusiwo ɖea nuwo ɖo teƒe la dea agbalẽ eve na dɔɖoɖo ɖeka. **Nusiwo wòde dzesi le mɔ dzi** la doa ɖe eme kabakaba, eye wòtrɔna ɣeaɖewoɣi. **Agbalẽ si wode asi ɖe ŋu be woɖo nu la** va ɖe megbe, gake ne wòva li la, ame aɖeke mebiae o. Gaɖoɖonu si wɔa dɔ kabakaba la nye dzesi si le mɔ dzi, eye gaɖoɖonu si wòwu la nye agbalẽ si wode asi ɖe ŋu. Nudzɔdzɔ Ƒe Ɣeyiɣi nye nusiwodzraƒe la megana akɔɖe le dzesi si le mɔ dzi ko nu, ne agbalẽ si wode asi ɖe ŋu megava o.

## Afikae Crosslink le

Crosslink ele ɖoɖo ko wòle ɖoɖem. Shielded Labs' [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) gblɔ be ehiã be wòayi le "Zcash ƒe dziɖuɖu mɔ̃ standard" me hafi wòate ŋu awɔ dɔ le mainnet dzi.

Nusi li egbe la nye **Feature Net**: test network si Shielded Labs wɔa dɔna, eye eƒe test coin, cTAZ, le esi. Ame sia ame ate ŋu anuku, aƒu ga ɖe ga ƒuƒoƒo me, eye wòawɔ nuwuwu dɔwɔla. [Version 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), si woɖe go le ŋkeke 1 ƒe October 2026 me, gɔmedzedze ene nye PoW koe, eye wòdzra Crosslink ɖe eme le teƒe mawo me: ga ƒuƒoƒo tso gaɖoɖo 20,736 dzi, nuwuwu dɔwɔla ƒe ha gbãtɔ si wòtɔ ɖe gaɖoɖo 34,560 dzi, eye BFT nuwuwu tso gaɖoɖo 36,288 dzi. Release siwo kplɔe yome la trɔa network ma ke: [version 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) le PoW ƒe gaɖoɖo 55,296 dzi, [version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 November 2026) le gaɖoɖo 165,000 dzi, eye [version 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 November 2026) le gaɖoɖo 189,000 dzi. Versions [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 November), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 December), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 December) kple [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 December 2026) yome va le network ma ke dzi, eye upgrade heights yeye aɖeke meva o; wo siawo katã ate ŋu ado gbe kple ɣaɣla dzesi ŋɔŋlɔ siwo le version si kplɔe yome. Version 22 trɔa ɣaɣla dzesi ŋɔŋlɔ la ƒe database le esime wòwɔ gɔme zi gbãtɔ, eya ta wɔ backup hafi nàwɔ update. Ewɔa nu va se ɖe gaɖoɖo 342,376 dzi, le 7 January 2027 gbɔ. Tso [version 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16) dzi, version ɖesiaɖe megawɔa dɔ o le ŋkeke eve ƒe kɔsiɖa le esime wòdo go megbe, eya ta wɔa dɔ ɣesiaɣi le [latest release](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest) dzi.

Nusiwo le axa sia me aɖewo trɔ tso esime woŋlɔe:

- **Dɔwɔɖe si woyɔna be notary le afi sia la woyɔna be nuwuwu dɔwɔla** le Shielded Labs ƒe software kple release ŋuti nyawo me. Ga ƒuƒoƒola de gaɖeɖewo na nuwuwu dɔwɔla, eye nuwuwu dɔwɔla siwo ga ƒuƒoƒo le wo si wu la votea be woawu gaɖoɖowo ƒuƒoƒe.
- **Code la yi teƒe bubu.** Zebra-crosslink repository la wowu le 12 November 2026. Feature Net ƒe releases tsoa [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), eye woŋlɔ ɖoɖo la ɖe [Crosslink book](https://shieldedlabs.github.io/crosslink_book/) me.
- **Ga ƒuƒoƒo zãa Ironwood pool.** [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) gblɔ ha se egbe be gaɖemekpɔla ƒu ga ɖe ga ƒuƒoƒo me tso Orchard, gake Orchard nye nuɖeɖe koe tso esime [Ironwood](/zcash-tech/ironwood) wɔ dɔ gɔme, eye Shielded Labs ɖo kpe edzi be ga ƒuƒoƒo wɔwɔ dzɔa fifia tso Ironwood. Ga ƒuƒoƒola ɖe woƒe ga si wode ɖe ga ƒuƒoƒo me ƒe lolo ko ɖe eme, si woɖo ɖe 10 ƒe ŋusẽwo nu.
- **Woɖo akɔɖe ƒe ma ɖi le ɖoɖo si li fifia me,** menye wòle kɔkɔ ɖe eme le ɣeyiɣi me o: 40% na nukula, 40% na PoS akɔɖe (woɖo 90/10 ma ɖe ga ƒuƒoƒola kple nuwuwu dɔwɔla dome, eya ta 36% kple 4%), eye 20% na Dev Fund. Ga yeye aɖeke mewòna o.
- **Woɖo nuwuwu ƒe ɣeyiɣi ɖi haɖe o.** Gaɖoɖowo ƒuƒoƒe 10 abe ɖoɖeɖe ene nye nya si ate ŋu awɔ dɔ, gake Shielded Labs meɖo gaɖoɖowo ƒuƒoƒe ƒe xexlẽ aɖeke ɖi haɖe o. Crosslink wòwɔe be wòanye dɔwɔnu si tsɔa nuwo ɖoa ɖe gbɔdzɔme gɔ̃, eye nuwuwu si wɔa dɔ kabakaba wu nye nu vɛvie.
- **Dɔwɔwɔ vɔ̃ si nuwuwu dɔwɔla wɔ la ameawo wɔa eŋu dɔ.** ɖoɖo la ɖoa ŋu user-activated slashing: userwo ate ŋu aɖo kpe ɖe hard fork ŋu, si wòatsɔ ga si woɖo ɖe nuwuwu dɔwɔla si wɔ nu vɔ̃ dzi la katã awu. Eya ta ga ƒuƒoƒolaawo ƒu akpa kple nuwuwu dɔwɔla si wotia. Shielded Labs ʋu feature aɖe le eƒe software me be wòana ɖoɖo sia wɔwɔ bɔbɔe.

Woɖo nu siawo ƒe nyateƒe dzi kple Shielded Labs le December 2026, eye woƒo nu tso wo ŋu ha le [forum explainer si Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102) lé kpɔ.

Ne wòdi be nàte eŋu la, zɔa alɔ le [Crosslink Feature Net](/guides/crosslink-feature-net) guide. Ne wòdi be nàkpɔ network la, gake wòmehiã be nàwɔ dɔ aɖeke o la, ʋua Crosslink tab le [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink).

## Nusi wòfia na nukula

Le ɖoɖo si li fifia nu la, nukula nɔa 40% le gaɖoɖo ɖesiaɖe ƒe akɔɖe me, PoS akɔɖe nɔa 40% (36% na ga ƒuƒoƒola, 4% na nuwuwu dɔwɔla), eye Dev Fund nɔa 20%. Akɔɖe tsoa ga si wòɖo ɖi xoxo me, eya ta 21 million ƒe kpɔɖeŋu megatrɔ o. Nukula yi edzi wɔa gaɖoɖowo ƒuƒoƒe. Ame sia ame, nukula hã ka ɖe eme, ate ŋu aƒu ga ɖe ga ƒuƒoƒo me le ZEC alo awɔ nuwuwu dɔwɔla. PoW ŋutɔ melea nu o: le Nudzɔdzɔ Ƒe Ɣeyiɣi hã me la, nukuku yi edzi.

## Nya siwo ameawo doa dzesi

- **Bua be ewɔa dɔ xoxo.** Ɖoɖo si le proposal kple test network si le, menye mainnet se o.
- **Bua be PoS ɖea nukuku ɖa.** Ɖoɖo ƒoƒu wòe. PoW gaɖoɖowo ƒuƒoƒe wɔwɔ yi edzi ɖekakpui kple ga ƒuƒoƒo me ɣaɣla dzesi ŋɔŋlɔ.
- **Bua be nuwuwu fia confirmation kabakaba.** Nuwuwu kɔa megbe trɔtrɔ ŋu xɔxɔɖeŋu vɛ, menye dɔwɔwɔ kabakaba o. Gaɖoɖonu si wɔa dɔ kabakaba la nye nɔnɔme si dɔa kabakaba.
- **Magaɖoɖonu eve la dome dzi o.** `LOG_ba` menye ɖoɖonu bubu aɖe o: eɖea gaɖoɖonu si wòwu la dzi, eye wòmeɖea wu *L* gaɖoɖowo ƒuƒoƒe o.

## Axa siwo sɔ kple esia

- [Crosslink Feature Net](/guides/crosslink-feature-net): ɖo desktop app la, ƒu ga ɖe nuwuwu dɔwɔla me, eye kpɔ teƒe si nèle.
- [Zebra Full Node](/zcash-tech/zebra-full-node): client la le ɖoɖem be wòakɔ Crosslink 2* ɖe eme.
- [Full Nodes](/zcash-tech/full-nodes): ale si ɣaɣla dzesi ŋɔŋlɔwo doa gbegbɔgblɔ ɖi ƒe sewo kpɔ egbe.
- [Network Upgrades](/start-here/network-upgrades): ale si gbegbɔgblɔ ɖi ƒe sewo trɔtrɔ vaa network.
- [Zcash Monetary Policy](/start-here/zcash-monetary-policy): gaɖoɖowo ƒuƒoƒe ƒe akɔɖe ɖoɖo si Crosslink aɖo trɔ.

## Nusiwo kpe ɖe ŋu

- [Crosslink: Incentivized Feature Net (Zcash Community Forum)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink le Shielded Labs](https://shieldedlabs.net/crosslink/) kple [Feature Net releases](https://github.com/ShieldedLabs/crosslink_monolith/releases) me
- [The Crosslink book](https://shieldedlabs.github.io/crosslink_book/)

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
     <iframe
       className="w-full h-full"
       src="https://www.youtube.com/embed/O4wQi_i7k0I"
       title="Crosslink"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       allowFullScreen
       loading="lazy"
     />
</div>
