<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslink Ɖoɖonu

Crosslink nye ɖoɖo si wotsɔ le eme na Zcash gbegbɔgblɔ ɖi [consensus] ƒe etap si kplɔe ɖo: PoW (Proof-of-Work) kple PoS (Proof-of-Stake) ƒe ƒuƒoƒo. Nukula [miner]wo gɔ̃ hã le gaɖoɖowo ƒuƒoƒe [block]wo wɔ ge, eye ga ƒuƒoƒo [staking] ƒe ɣaɣla dzesi ŋɔŋlɔ [validator]wo ƒe ƒuƒoƒe kpe ɖe eŋu, eye wòna gaɖoɖowo ƒuƒoƒeawo nava nuwuwu. Shielded Labse nye si wɔna.

> **Nɔnɔme:** Crosslink nye ɖoɖo. Mede dɔ wɔna le Zcash mainnet o, eye ele be wòayi ɖe Zcash ƒe dziɖuɖu [governance] ƒe mɔ̃ si wòɖo ɖi la me hafi. Egadɔ wɔna egbe le Shielded Labs' Feature Net, eye wònye mɔ̃ si ame sia ame ate ŋu akpɔ.

## Le kpɔɖeŋu me

| | |
|---|---|
| **Nu kae nye esi** | PoW kple PoS ƒe ɖoɖo si ɖoɖo PoW kple Byzantine Fault Tolerance (BFT) protocol ƒu |
| **Nusi wòɖe nu fia vevie** | Nuwuwu le kesinɛ, ne PoW alo PoS dometɔ ɖeka tu ɖe dedie |
| **Gaɖoɖonu eve** | Gaɖoɖonu si wòva nuwuwu (`LOG_fin`) kple gaɖoɖonu si ƒe ɣeyiɣi didi me (`LOG_ba`) |
| **Dzɔdzɔme ƒe ɖeɖe** | Nuwuwu ƒe dzɔdzɔme la ɖea eƒe dɔwɔwɔ ɖa ne nuwuwu la ƒe megbe didi akpa |
| **Ame kae le eŋu wɔwɔ** | Shielded Labs, kple kpekpeɖeŋu tso ZODL abe wo ene |
| **Afika wòle dɔ wɔwɔ** | Crosslink Feature Net (mɔ̃ si ame sia ame ate ŋu akpɔ) |

## Nu ka ta ƒuƒoƒo ƒe ɖoɖo

- **Nukuku ƒe dɔwɔnuwo me kpɔɖeŋu kpɔkpɔ sue.** Ga ƒuƒoƒo na gaɖoɖewo ƒe asɔ̃tɔ geɖewo ate ŋu akpe ɖe mɔ̃ la ƒe dedieɖe ŋu, eye menye ASIC operator siwo de dzɔdzɔme ko o.
- **Dedieɖe sesẽ wu.** Ga ƒuƒoƒo ƒe ɣaɣla dzesi ŋɔŋlɔwo kpe ɖe ɖoɖonu ƒe trɔtrɔ kple 51% ƒe ŋuʋaʋãwo ŋu.
- **Dɔwɔwɔ ƒe ŋusẽ sue.** Dedieɖe ƒe akpa aɖe le gaɖoɖuƒe ƒe ŋusẽ me va ga ƒuƒoƒo me.
- **Mɔ si dzi wòakɔ ɖe edzi le ɖeɖe me.** Ƒuƒoƒo nye etap gbãtɔ si kplɔa ame ɖo yi PoS blibo me. Ena nukuku kple ga ƒuƒoƒo ate ŋu asubɔ ɖe anyi, eye wòɖea ŋuʋaʋã ɖa esime ga ƒuƒoƒo ƒe ɣaɣla dzesi ŋɔŋlɔwo ƒe ga ƒuƒoƒo kple dziɖoɖo le tsitsi me. Ethereum wɔ mɔ si sɔ ɖe esi ŋu le dɔwɔwɔ me.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Ale si wòwɔa dɔ

Crosslink na Zcash kpɔɖeŋu eve le ɖoɖonu [chain] ɖeka dzi:

- **Gaɖoɖonu si wòva nuwuwu (`LOG_fin`).** Ne gaɖoɖonu ƒe gaɖoɖowo ƒuƒoƒe [block] aɖe le eme vɔ la, megbɔna ɖe megbe o, ne BFT protocol alo PoW ɖoɖonu la dometɔ ɖeka le dedie me. Ele agbe me kple mɔ̃ ƒe ɖoɖe me hã, eye eƒe ɣeyiɣi didi ƒe nyawo wu Zcash ƒe gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu [blockchain] si le fifia la kakɛ wu, ne wotsɔ ŋugbeɖeɖe si sɔ la le ƒuƒoƒe.
- **Gaɖoɖonu si ƒe ɣeyiɣi didi me (`LOG_ba`).** Esi wòle dɔ wɔm kabakaba la. Etsɔ gaɖoɖonu si wòva nuwuwu la ɖoa edzi, ke menye *L* ƒe gaɖoɖowo ƒuƒoƒe si gbɔna wu o, eye eƒe dedie kple ɣeyiɣi didi mesɔ gbɔ wu Zcash ƒe fifia-nɔnɔme o. Crosslink 2* ƒe ɖoɖo si ɖe nuwo ɖe bɔbɔe me la me, enye PoW ɖoɖonu.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Nuwuwu dɔwɔla [finalizer]wo.** Wotsɔ ga ƒuƒoƒo ƒe ZEC dzesim, eye ɣaɣla dzesi ŋɔŋlɔ siwo woyɔna be nuwuwu dɔwɔla la ɖea asi ɖe gaɖoɖowo ƒuƒoƒeawo dzi. Ga ƒuƒola tsɔ ga ɖea gaɖoɖeɖoɖo dɔwɔla aɖe, eye nuwuwu dɔwɔla siwo le ga ƒuƒoƒo geɖe la me wòtɔ̃a gaɖoɖowo ƒuƒoƒeawo ta be woava nuwuwu. Ŋɔŋlɔ xoxowo yɔa wo be notarɔwo. Etap gbãtɔwo zãa amewo siwo wotia ɖe ɖoɖo nu, eye etap siwo kplɔa wo ɖo la wotia wo to ga ƒuƒoƒo me.

**Crosslink 2.** Ɖoɖo si ɖe nuwo ɖe bɔbɔe me la ɖoa BFT ƒe nyaɖoɖola kple nukula wo ɖe ɖeka me. Esia fia be woatrɔ ɖoɖo ƒe akpa geɖe o, eye wòna BFT ƒe ɣaɣla la ate ŋu anɔ “dummy” nɔnɔme me, si wɔa esia ƒe kpɔkpɔ kple dɔwɔwɔ ƒe ɖoɖo bɔbɔe.

### Dzɔdzɔme ƒe ɖeɖe

Ne gaɖoɖonu si wòva nuwuwu la ƒe megbe didi wu gaɖoɖonu si ƒe ɣeyiɣi didi me la ƒe *L* ƒe gaɖoɖowo ƒuƒoƒe, Crosslink dze **Dzɔdzɔme ƒe ɖeɖe** me. PoW ƒe gaɖoɖowo ƒuƒoƒe wɔwɔ gɔ̃ hã yina edzi, eye esia na dedie siwo vevie la nɔ anyi, gake ga ƒe dɔwɔwɔwo tɔna va se ɖe esime nuwuwu la kplɔe ɖo. Esia ɖea ŋuʋaʋã ɖa be ɖoɖonu si le dɔ wɔm kabakaba la nagblẽ adzame ɖe esi wova nuwuwu la ŋu, eye wòkpena ɖe nuwo ŋu be woatrɔ agbɔ tso dzɔdzɔme siwo medzɔna zi geɖe o, abe ŋuʋaʋã gã aɖe ene.

## Nu si sɔ kple esi

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Adzɔla ƒe dɔwɔƒe aɖe na nuŋɔŋlɔ eve na nuɖoɖo ɖeka. **Nusi wode ɖe mɔ dzi ƒe nyatakakawo** doa ɖe eme kabakaba, eye wotrɔa wo ɖa le ɣeyiɣi aɖewo me. **Nuɖoɖo ƒe ŋɔŋlɔ si wotsɔ asi ade eme** va le megbe, gake ne eva do la, ame aɖeke mele eŋu kple nu o. Gaɖoɖonu si ƒe ɣeyiɣi didi me la nye nusi wode ɖe mɔ dzi la, eye gaɖoɖonu si wòva nuwuwu la nye nuɖoɖo ƒe ŋɔŋlɔ. Dzɔdzɔme ƒe ɖeɖe nye esi wòwɔna be nuɖoɖo ƒe ŋɔŋlɔ si wotsɔ asi ade eme megbɔna o la, eye adzɔla ƒe dɔwɔƒe la meɖea ga ɖe nusi wode ɖe mɔ dzi la ko ta o.

## Crosslink ƒe nɔnɔme

Crosslink le ɖoɖoɖiɖi me kokoko. Shielded Labs' [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) gblɔ be ele be wòayi ɖe “Zcash ƒe dziɖuɖu mɔ si wòɖo ɖi la” me hafi wòate ŋu adze dɔ wɔwɔ le mainnet dzi.

Nusi li fifia nye **Feature Net**: mɔ̃ si ame sia ame ate ŋu akpɔ si Shielded Labs le edzi wɔm, eye eƒe ga si wotsɔ kpɔa dɔwɔwɔ lae nye cTAZ. Ame sia ame ate ŋu anukuku, aƒu ga, eye awɔ nuwuwu dɔwɔla dɔ. Wotu wo tso [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases) me, eye wòtsɔa ɣleti sue aɖe me ɣeyiɣi tsɔa nɔmba siwo kplɔa wo ɖo la ƒe ameyɔyɔ yeye doa ɖe edzi. Version 16 nye version si wòle dedie me wu le 2 November 2026, eye Version 17 le dɔwɔwɔ-gbãtɔ nɔnɔme me le 5 November, si wòɖo ɖe Feature Net ƒe mɔ̃ ƒe sewo trɔtrɔ [network upgrade] dzi.

Version yeye ɖesiaɖe dzea egɔme abe proof-of-work si me wotrɔ nu aɖeke o ene, eye wòtsɔa Crosslink doa dɔ le etapwo me: ga ƒuƒoƒo gbãtɔ, emegbe nuwuwu dɔwɔla ƒe amewo gbãtɔ, eye emegbe BFT ƒe nuwuwu. Gaɖoɖo ƒe gaɖoɖowo ƒuƒoƒe ƒe nɔmba ƒe etɔ̃ ɖesiaɖe trɔna tso version ɖeka yi bubu me, eya ta xle version yeye ƒe nyatakakawo hafi nàde eme.

Crosslink ƒe dɔwɔwɔ dze egɔme le mainnet dzi hã bia gbegbɔgblɔ ɖi ƒe trɔtrɔwo (be woɖo ga ƒe ɖoɖo, eye woatrɔ mɔ̃ la ƒe sewo na ƒuƒoƒo si ɖo PoW kple PoS ƒu), fetu ƒe ɖoɖo yeye, kple dɔwɔwɔ si wòava dze egɔme le etapwo me. Ɖoɖo si wotu tsã la le [zebra-crosslink repository](https://github.com/ShieldedLabs/zebra-crosslink) kple [eƒe agbalẽ](https://shieldedlabs.github.io/zebra-crosslink/) me. Ɖoɖo si wòle fifia la le [Crosslink agbalẽ](https://shieldedlabs.github.io/crosslink_book/) me.

Ne èdi be yeakpɔe kpɔ la, ɖo [Crosslink Feature Net](/guides/crosslink-feature-net) mɔfiamewo yome. Ne èdi be yeakpɔ mɔ̃ la ƒe nɔnɔme, gake mèdi be yeawɔ dɔ aɖeke o la, ʋu Crosslink ƒe nyabiase le [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink) dzi.

## Nusi wòfia na nukula

Le ɣeyiɣi me, gaɖoɖo ƒe gaɖoɖowo ƒuƒoƒe ƒe fetu ƒe akpa si wòana ga ƒuɖola la atsɔ la atso edzi, eya ta PoW nukula ƒe ga la asɔ sue. Ɖoɖo la tsɔa esia vaa dɔwɔwɔ me le ɖeɖe me, eya ta nukula ate ŋu ade asi le eŋu, abe ga ƒuƒoƒo alo mɔ̃ la ƒe dɔ bubuwo wɔwɔ ene. PoW ŋutɔ̃ medea asi le dɔ wɔwɔ me o: le Dzɔdzɔme ƒe ɖeɖe me hã la, nukuku yina edzi.

## Nu siwo wogbɔna le eme

- **Bu be wòle dɔ wɔm.** Ɖoɖo ɖeɖe nye si kple mɔ̃ si ame sia ame ate ŋu akpɔ, menye mainnet ƒe se o.
- **Susui be PoS ɖea nukuku ɖa.** Ƒuƒoƒoe nye. PoW ƒe gaɖoɖowo ƒuƒoƒe wɔwɔ yina edzi, eye ga ƒuƒoƒo ƒe ɣaɣla dzesi ŋɔŋlɔwo hã wɔa dɔ.
- **Bu be nuwuwu fia ŋugbeɖeɖe si le kabakaba.** Nuwuwu kpea ɖe trɔtrɔ ƒe ɖeɖe ɖa ŋu, menye kabakaba wɔwɔ o. Gaɖoɖonu si ƒe ɣeyiɣi didi me lae nye nusi wòle dɔ wɔm kabakaba.
- **Ɖoɖonu eveawo ƒe ŋku me bubu.** `LOG_ba` menye ɖoɖonu bubu o: etsɔ gaɖoɖonu si wòva nuwuwu la ɖoa edzi, ke menye *L* ƒe gaɖoɖowo ƒuƒoƒe si gbɔna wu o.

## Agbalẽ siwo sɔ kple esi

- [Crosslink Feature Net](/guides/crosslink-feature-net): de desktop app la ɖo, ƒu ga ɖe nuwuwu dɔwɔla aɖe, eye kpɔ afika nètsɔ le.
- [Zebra ɣaɣla dzesi ŋɔŋlɔ blibo](/zcash-tech/zebra-full-node) [Full Node]: client si Crosslink 2* le ɖoɖo me be woakpe ɖe eme la.
- [ɣaɣla dzesi ŋɔŋlɔwo](/zcash-tech/full-nodes): ale si ɣaɣla dzesi ŋɔŋlɔwo le gbegbɔgblɔ ɖi ƒe sewo dzesim fifia.
- [Mɔ̃ ƒe sewo trɔtrɔ](/start-here/network-upgrades): ale si gbegbɔgblɔ ɖi ƒe sewo trɔtrɔwo vaa mɔ̃ la me.
- [Zcash Ga ƒe sewo](/start-here/zcash-monetary-policy): gaɖoɖo ƒe fetu ƒe ɖoɖo si Crosslink atrɔ ɖe ame bubuwo dome.

## Nusiwo ana ŋusẽ

- [Crosslink: Wotsɔ fetu de Feature Net me (Zcash ƒe hameƒe ƒuƒoƒe)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink Le Shielded Labs](https://shieldedlabs.net/crosslink/) kple [Feature Net ƒe ɖeɖe go](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [La Crosslink ƒe agbalẽ](https://shieldedlabs.github.io/crosslink_book/)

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
