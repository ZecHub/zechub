<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Road_To_Quantum_Safe_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Mɔ si yina Quantum-Safe Private ZEC gbɔ, eɖe eme bɔbɔe

*Le gaɖoƒe yeye siwo le anyi tso aƒe yeye gbɔ*

> **Le Dec 20 ene:** NU8 dze dɔ wɔwɔ le Mainnet dzi le Dec 17, 2026 (gaɖoɖowo ƒuƒoƒe 3,685,000). Ironwood le dɔ wɔm tso July 2026. Tachyon gale ɖoɖo me ko. Dɔwo gale edzi wɔm ɖe post-quantum mɔnu ŋu.

## TL;DR

- Quantum kɔmputa ate ŋu gbeɖe ɖe crypto si le mía ƒe digital nuwo ta la. Zcash le esia ŋu kpɔm xoxo.
- **Wɔ vɔ:** NU8 kplɔ **Bonsai** (asidede agbalẽ te si quantum mate ŋu ɖe eŋu o) vɛ na transparent ZEC. Sapling fifia mɔ si wòate ŋu azuɖe le eme koe. Ironwood (gaƒuƒoƒo ɣaɣla yeye la) na mɔ be woaɖo ga siwo le eme la ɖe mɔ nu ne quantum break va.
- **Eteƒe:** tsɔ post-quantum ɣaɣla vɛ na fexexe siwo ɣaɣla, eye wò ɖo gaƒuƒoƒo ɣaɣla post-quantum yeye aɖe dɔ me. ZODL ƒe mɔɖeɖe ɖoɖo la kɔa nu siawo eve siawo ɖe eme, eye [ZIP 219](https://zips.z.cash/zip-0219) fia gaƒuƒoƒo yeye la.
- **Tachyon** ku ɖe eŋu be wòana Zcash nanye scale bɔbɔe eye wòana post-quantum ɣaɣla blibo.

---

![Infographic: the road to quantum-safe private ZEC in three steps drawn as houses. Step one, Live now: a house with a bonsai lock on the glass shopfront (NU8, transparent ZEC), an exit-only Sapling door and the Ironwood safe, whose funds can be recovered later (ZIP 2005). A note says Ironwood alone does not make Zcash quantum-safe. Step two, Migration and preparation: the same house with a shield-marked lock, and planned post-quantum encryption inside the existing shielded protocol to protect newly created shielded transactions. Step three, Ultimate goal: a castle for a new shielded pool that protects both the security and the privacy of funds against quantum-capable attackers, with designs in progress including Tachyon, not yet activated. A corner box recommends moving Sapling funds to Ironwood with your wallet, in small steps. The bottom line reads: Status as of Dec 20, 2026: plans and drafts. Sources: ZIP 2005, ZIP 219, ZIP 280, Zcash Community Forum.](/content-images/quantum-safe-roadmap.webp)

## Ame kae nye esia na

Esi nye mɔfiame na ZEC ƒe laɔwo siwo se nu tso Ironwood, Tachyon, Bonsai kple post-quantum trɔtrɔwo ŋu, gake womese ale si nu siawo kple wo nɔewo ɖoɖo woaɖo o.

<br/>

## Nuxaxa la le nɔnɔme ɖeka me

Be maɖe eŋu afia: bu wò gaŋkɔwo be wo nye nu xɔasi siwo le aƒe me, eye aƒea de agba (elliptic curve crypto). Quantum kɔmputa si ŋusẽ le eme akpa ate ŋu ɖe agba siawo nu, eya ta ele be míatrɔ wo.

Nuxaxa siwo le vevie lae nye fiafia, nɔnɔme dzɔdzɔe wɔwɔ kple fexexe ɣaɣla ƒe ɖeɖe ɖe go. Woɖoa nuxaxa siawo ɖe wo nɔewo ta, eye wobia be woatrɔ nu geɖe.

<br/>

## Afisi míele fifia

### Transparent ZEC: Bonsai (le dɔ wɔm)

NU8 kplɔ transparent gaɖoƒe ƒe dzesi yeye aɖe vɛ. Ga si woɖo ɖe gaɖoƒe siawo me la le **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)) si nye asidede agbalẽ te si woɖo ɖe hash ŋu la ƒe kpɔkpɔ te me. Bonsai zãzã nye wò ŋutɔ ƒe tiatia. Gaɖoƒe xoxowo gale dɔ wɔm; wòaxɔ kpɔkpɔ bubu ne wòɖo wò gaŋkɔwo ɖe Bonsai gaɖoƒe dzi, eye wò gakotoku ate ŋu azãe. Nyatakakaa bubu la, kpɔ [Zcash Foundation announcement](https://forum.zcashcommunity.com/t/60258).

### Sapling: mɔ si wòate ŋu ade eme fifia koe (le dɔ wɔm)

Le NU8 megbe la, mate ŋu akɔ ga yeye aɖeke ɖe Sapling gaƒuƒoƒo la me o, gake àte ŋu axɔ ga siwo le Sapling me xoxo eye wòate ŋu ado wo ɖa ([ZIP 219](https://zips.z.cash/zip-0219)).

### Ironwood: gaƒuƒoƒo si woate ŋu axɔ ga si le eme (le dɔ wɔm)

Ironwood nye Zcash ƒe gaƒuƒoƒo ɣaɣla enelia, eye wòna mɔ be woaxɔ ga siwo le eme ne quantum break va, to ga xɔxɔ mɔnu dzi ([ZIP 2005](https://zips.z.cash/zip-2005)). Esi le la, eɖe ga si woɖo ɖe eme ɣaɣla aɖe me.

Nu eve si wòle be nàde ŋku edzi tso ZIP 2005 ŋu:
- Ironwood ŋutɔ meɖo protocol la ɖe quantum ƒe dedienɔnɔ me o. E nye mɔ sue ɖeka ko le mɔ sia dzi.
- Nɔnɔme ɖoɖowo gale bɔbɔe geɖe ŋu, eye ɖoɖo ƒe nu geɖe la womete ŋu ɖo nu wòwu o.

Mate ŋu axɔ wò ga si le Sprout, Sapling alo Orchard me to mɔ sia dzi o. Woɖo ɖo be woatsɔ wo ayi Ironwood me.

<br/>

## Nu ka va yome

### Teƒe etɔ̃awo

ZODL ɖe nuɖoɖo la afia be wòazu mɔ̃ ƒe sewo trɔtrɔ ƒe ɖoɖo sɔgbɔwo ([Zcash ƒe Transition to Post-Quantum Security](https://forum.zcashcommunity.com/t/59915)):

1. **Ŋusẽtsɔtsɔ.** Tsɔ post-quantum asidede agbalẽ te vɛ na gaɖoɖo transparent, ɖe gaƒuƒoƒo ɣaɣla xoxowo dɔ me, eye ɖo ɖa na trɔtrɔ bubuwo. NU8 nye esia ƒe akpa ([ZIP 280](https://zips.z.cash/zip-0280)).
2. **ɣaɣla.** Post-quantum ɣaɣla na gaɖoɖo ɣaɣla yeye.
3. **Post-quantum gaɖoɖo si ɣaɣla.** Woɖoa gaƒuƒoƒo ɣaɣla yeye aɖe dɔ me, eye wò nɔnɔme dzɔdzɔe kple ɣaɣla le eƒe ŋgɔ. [ZIP 219](https://zips.z.cash/zip-0219) yɔa Ironwood eye emegbe Tachyon be woanye mɔwo le nu sia ƒe mɔ dzi.

Nuŋlɔɖi kple ɣeyiɣi ƒe ɖoɖo gale adzɔge, eya ta ɣeyiɣi aɖeke mele fifia o.

### Afisi Tachyon nɔ

Tachyon (Sean Bowe ƒe dɔwɔha) ku ɖe eŋu be wòana Zcash nanye scale bɔbɔe. Ewɔ esia to gaɖoɖo ƒe lolome tsɔtsɔ xɔ 100 me eye to kpeɖeŋu ɖeɖe ɖa na validators be womawɔ state si le edzi tsɔtsɔ dzi la ƒe dɔ o. Post-quantum ɣaɣla blibo nye viɖe bubu ([Project Tachyon](https://tachyon.z.cash/)). Ekplɔ mɔ yeye aɖe hã vɛ si gakotokuwo ate ŋu azã hafi wɔ blockchain sync (oblivious sync; kpɔ [Sean Bowe ƒe nyaŋlɔɖi](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)). Nyatakakaa bubu le scaling ŋu le [Project Tachyon ƒe axa dzi](/zcash-tech/project-tachyon).

<br/>

## Nu si wòle be nàwɔ

1. Ne wòga le Sapling gaƒuƒoƒo me la, tsɔe yi Ironwood to gakotoku trɔtrɔ dɔwɔnu la zãzã me. Enyo be nàwɔ esia le akpa suewo me le ɣeyiɣi didi me, elabena ga blibo la tsɔtsɔ ɖo ɖeka me ate ŋu afia nyatakaka geɖe wu.
2. Lala va se ɖe esime wò gakotoku xɔ dɔwɔnu siwo hiã na transparent gaŋkɔwo. Kpɔ ɖa be wò gakotoku doa go kple wo hafi wòatrɔ nu aɖeke.

<br/>

## Gbewo siwo woɖea afia

- **"NU8 na private ZEC blibo nanye quantum safe."** NU8 kɔa transparent ƒe akpa ko. Woawɔ akpa si ɣaɣla la emegbe.
- **"Ironwood kple Tachyon nye nu ɖeka."** Ironwood le dɔ wɔm tso July 2026. Tachyon nye ɖoɖo bubu aɖe ku ɖe scalability ŋu.
- **"Ne woate ŋu axɔ ga la, eya fia be quantum mate ŋu ɖe eŋu o."** Efia be wòate ŋu axɔ wò ga ko. ZIP 2005 ɖe eme kɔtɛ be Ironwood ŋutɔ meɖo eme o.
- **"Ele be maɖo nuwo katã fifia."** Ele be nàkɔ ɖi o, eye ele be nàtsɔ wò ga katã ɖo ɖeka me o. Àte ŋu azã wò ga xoxowo le edzi eye nàtsɔ woayi ɖe afisi nàdi ɖo to wò gakotoku dɔwɔnuwo zãzã me.

<br/>

## Nyagɔmeɖeɖe

| Nyagɔme | Eƒe gɔme bɔbɔe |
|---|---|
| Post-quantum | Woɖo ɖe wo nɔ anyi dedie, eye quantum kɔmputa hã mate ŋu ɖe wo ŋu o |
| Bonsai | Asidede agbalẽ te si woɖo ɖe hash ŋu, eye wò kpɔ transparent gaɖoƒe ƒe dzesi yeye (ZIP 274) |
| Ironwood | Gaƒuƒoƒo ɣaɣla yeye si didienu siwo le eme la woate ŋu axɔe ne quantum break va (ZIP 2005) |
| Sapling | Gaƒuƒoƒo ɣaɣla xoxo aɖe, si mɔ si wòate ŋu ade eme fifia koe |
| Tachyon | ɖoɖo si woɖo le ɖoɖo me na Zcash ƒe scaling, eye post-quantum ɣaɣla le eme abe viɖe aɖe ene |
| Oblivious synchronization | Mɔ yeye si gakotokuwo zãna be woawɔ sync kple ɖoɖonu la, si Tachyon zãna |
| Recovery protocol | Protocol si woawɔ emegbe be woaxɔ ga si le Ironwood ƒe didienuwo me ne quantum break va |

<br/>

## Nyatakakawo

- [ZIP 2005: Ironwood Quantum Recoverability](https://zips.z.cash/zip-2005)
- [ZIP 219: Disabling Addition of New Value to the Sapling Chain Value Pool](https://zips.z.cash/zip-0219)
- [ZIP 280: Deployment of the NU8 Network Upgrade](https://zips.z.cash/zip-0280)
- [ZIP 274: Bonsai, a Post-Quantum Transparent Signature Scheme](https://zips.z.cash/zip-0274)
- [Zcash Community Forum: Zcash's Transition to Post-Quantum Security (ZODL, Dec 4, 2026)](https://forum.zcashcommunity.com/t/59915)
- [Zcash Community Forum: NU8 is live (Zcash Foundation, Dec 17, 2026)](https://forum.zcashcommunity.com/t/60258)
- [Zcash Community Forum: Engineering Behind Ironwood and Beyond (Dec 17, 2026)](https://forum.zcashcommunity.com/t/60255)
- [Project Tachyon](https://tachyon.z.cash/)
- [Sean Bowe: Tachyon, Scaling Zcash with Oblivious Synchronization (Apr 2, 2025)](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)

<br/>

## Axa siwo kpe ɖe esi ŋu

- [NU8, eɖe eme bɔbɔe](/zcash-tech/nu8)
- [Bonsai, eɖe eme bɔbɔe](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Sapling](/zcash-tech/sapling)
- [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum)
- [Post-Quantum Security](/zcash-tech/post-quantum-security)

_Ŋlɔ [Olly Okeev](https://x.com/OllyOkeev) na ZecHub._
