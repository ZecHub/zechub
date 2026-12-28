<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Shielded_Assets.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>
# Zcash Ɣaɣla Assets

## TL;DR

Zcash Ɣaɣla Assets (ZSA) nye protocol extension si woɖoɖo le eme, eye wòana nuwo siwo menye ZEC o — stablecoins, dziɖuɖu tokens, alo asset si wòle ŋuwò be yeawɔ — nate ŋu anɔ le Zcash ƒe gaƒuƒoƒo si me wòle ɣaɣla la me, eye ame si dɔa, ame si xɔa, kple gaɖoɖo ƒe lolome anɔ ɣaɣla me.

- **Esi wònye:** ERC-20-style custom assets, gake wole ɣaɣla tso gɔmedzedze.
- **Ame kae wɔa eŋu:** [QEDIT](https://qed-it.com/), le ga ƒe kpekpeɖeŋu si tso Zcash Foundation gbɔ, eye wole dɔwɔwɔ kple Electric Coin Company.
- **Ale si woɖoɖo eŋu:** [ZIP 226](https://zips.z.cash/zip-0226) (tsɔtsɔ kple tutu) kple [ZIP 227](https://zips.z.cash/zip-0227) (ŋɔŋlɔ ɖe eme).
- **Nɔnɔme:** Mele dɔ wɔm le mainnet o. NU7 wɔ dɔ le November 6, 2026, gake ZSAs mele eme o: [ZIP 259](https://zips.z.cash/zip-0259), si fia nu siwo katã NU7 ɖo ɖe anyi la, meɖo ZIP 226 alo ZIP 227 o. Womeɖo ɣeyiɣi aɖeke ɖe ZSA ƒe dɔwɔwɔ gɔme o.
- **Adzɔ:** Woɖoa adzɔ ɖe ZEC me ɣesiaɣi, eviae asset si wotsɔna la menye nu o.

---

## Core Explanation

Zcash Ɣaɣla Assets (ZSA) nye ŋutete aɖe si woɖoɖo le eme na Zcash protocol, si ana wò nate ŋu awɔ custom assets, atsɔ wo, eye atu wo le Zcash ɖoɖonu dzi.

Ne ènya [ERC-20](https://ethereum.org/en/developers/docs/standards/tokens/erc-20/) token ɖoɖo le Ethereum gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi la, ZSAs nɔa nɔnɔme si le Zcash me, abe ale si ERC-20 tokens nɔa nɔnɔme si le Ethereum me ene.

Zcash Ɣaɣla Assets ana wò nate ŋu awɔ custom tokens le Zcash gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi, eye esia ana tokens siwo menye [ZEC](/guides/using-zec-privately) o nate ŋu akpɔ anonimity kple ɣaɣla si ɣaɣla gaɖoɖowo le Zcash gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi la.

ZSA ƒe dɔwɔwɔ si ate ŋu awɔ ŋutɔe nye stablecoins ŋɔŋlɔ ɖe Zcash protocol dzi. Stablecoins nye cryptocurrency siwo tsɔa woƒe asiwo sɔ kple fiat currency, abe US Dollar alo Euro ene. Fifia, stablecoins siwo amewo tsɔna ŋutɔe la dometɔ aɖewo nye ERC-20 tokens abe [USDC](https://www.circle.com/en/usdc) kple [Dai](https://docs.makerdao.com/) ene.

ZSA ƒe dɔwɔwɔ bubu si ate ŋu awɔe nye dziɖuɖu tokens ŋɔŋlɔ ɖe eme. Le kpɔɖeŋu me, ZecHub (ame si ɖea wiki sia ɖe go) nye Decentralized Autonomous Organization (DAO), eye ate ŋu awɔ ZSA aɖe, atsɔe na eƒe nɔviwo be woatu ɖe proposalwo kple dziɖuɖu ƒe ɖoɖowo ŋu.

[QEDIT](https://qed-it.com/) wɔa ZSAs, le ga ƒe kpekpeɖeŋu gã aɖe si tso [Zcash Foundation](/zcash-organizations/zcash-foundation) gbɔ, eye wole dɔwɔwɔ kple [Electric Coin Company](/zcash-organizations/electric-coin-company). Dɔa gale wɔwɔm fifia. Wotsɔa nyatakakawo ɖo Zcash forum, le [ƒuƒoƒo siwo wowɔ ɣleti sia ɣleti tsã](https://forum.zcashcommunity.com/t/grant-update-zcash-shielded-assets-monthly-updates/41153) me kple ƒuƒoƒo yeye si nye [OrchardZSA Finalization](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732) me. QEDIT ƒe [ZSA ga ƒe kpekpeɖeŋu ɖeɖeŋu](https://zcashgrants.org/gallery/25215916-53ea-4041-a3b2-6d00c487917d/33106640/) le Zcash Foundation ga ƒe kpekpeɖeŋu ƒe website dzi.

---

## Visual / Analogy

### Envelope si wode se

Tsɔ Zcash ɣaɣla gaɖoɖo aɖe kpɔ abe envelope ɣaɣla si wode se, si wotsɔ ɖo mailbox si amewo katã kpɔna me ene. Ame sia ame ate ŋu akpɔ be wotsɔ envelope aɖe ɖo. Ame aɖeke mate ŋu akpɔ ame si dɔe, ame si axɔe, alo nu si le eme — eye envelope ɖesiaɖe nɔa abe envelope bubu sia bubu ene.

Fifia, envelope si le Zcash network dzi ate ŋu atsɔ nu ɖeka koe: ZEC.

ZSA metrɔa envelope la o. Etrɔa **nu si wòate ŋu anɔ eme**. ZSA megbe la, envelope ɣaɣla ma ate ŋu atsɔ stablecoin, DAO dziɖuɖu token, alo asitsanyawo ƒe loyalty point — eye le gofiana la, ekpɔna abe envelope bubu sia bubu si le network la dzi ene pɛpɛɛpɛ.

Nu aɖe si wòle be nàɖo ŋku edzi: **Wodea envelope la ƒe adzɔ ɖe ZEC me ɣesiaɣi**, eviae nu si le eme la menye nu o.

### Nu si kpɔɖela siwo le go la ate ŋu akpɔ

| Nu si kpɔɖela ate ŋu akpɔ... | ERC-20 le Ethereum dzi | ZSA le Zcash |
| --- | --- | --- |
| Ame si dɔe | Ame sia ame kpɔna | Ɣaɣla |
| Ame si xɔe | Ame sia ame kpɔna | Ɣaɣla |
| Gaɖoɖo ƒe lolome | Ame sia ame kpɔna | Ɣaɣla |
| Ame sia ame ƒe balance | Ame sia ame kpɔna | Ɣaɣla |
| Asset la ƒe supply blibo | Ame sia ame kpɔna | **Ame sia ame kpɔna — wòwɔe ɖe ta me** |
| Ga si wotsɔna ɖe adzɔ me | ETH | ZEC |

### Nu ka ta supply ƒe nyatakaka la menye vodada o

Table la ƒe dzidzime siwo le te lae ZSA ƒe nya sesẽ le.

ZIP 227 ɖoa **ŋɔŋlɔ ɖe eme si ame sia ame ate ŋu akpɔ** ɖe ta me, ale be woate ŋu akpɔ asset ɖesiaɖe si le tsatsam la ƒe supply ɖoɖonu dzi. Ame sia ame ƒe holdings kple ame sia ame ƒe fexexe nɔa ɣaɣla me; token ƒe xexlẽme siwo le anyigba dzi la menɔa ɣaɣla me o.

Stablecoin ƒe ɖela la, ƒuƒoƒo siae nye taɖodzinu la, menye ɖoɖo si wotsɔa viɖe ɖe anyi o. Woate ŋu akpɔ reserves kple supply si ame sia ame ate ŋu akpɔ la sɔsɔe, eye amewo siwo zãa token la ŋutɔ la ate ŋu atsɔ woƒe balance kple fexexe ɖe wo ŋutɔ ƒe asi me.

### Asset ɖeka, ŋkɔɖeɖe ɖeka

Asset ɖesiaɖe xɔa **Asset Identifier** si nye eya ŋutɔ tɔ, si tsoa asset ƒe ɖela ƒe issuance key kple asset la ƒe ŋɔŋlɔɖi me. Ɖela eve siwo mele wò ŋu o mate ŋu awɔ identifier ɖeka o, eye asset ŋɔŋlɔ alo trɔtrɔ hia cryptographic authorization tso eƒe ɖela gbɔ. Le envelope ƒe kpɔɖeŋu me: Ame sia ame ate ŋu aɖo envelope, gake mint si le asset aɖe tɔe ko ate ŋu aŋlɔe geɖe.

---

## Deep Dive

### ZSA Demo le Zebra dzi

<div className="my-5 w-full max-w-[720px]">
<iframe src="https://www.youtube.com/embed/1MZMGC9ViyA" title="ZSA demo on Zebra" className="w-full aspect-video"></iframe>
</div>

**Wɔ demo la wò ŋutɔ!**

Clone zcash-tx-tool repository la: [https://github.com/QED-it/zcash_tx_tool](https://github.com/QED-it/zcash_tx_tool)

### Zcash Ŋutete Ɖoɖo Ƒe Nyatakakawo (ZIPs)

- [ZIP 226](https://zips.z.cash/zip-0226): Zcash Ɣaɣla Assets ƒe tsɔtsɔ kple tutu
- [ZIP 227](https://zips.z.cash/zip-0227): Zcash Ɣaɣla Assets ƒe ŋɔŋlɔ ɖe eme
- [ZIP 230](https://zips.z.cash/zip-0230): Transaction Format ƒe version 6

> **Nyatakakawo le ZIP 230 ŋu:** Wotu ZIP 230 ɖe megbe, eye womaɖo dɔ eŋu o. Woɖo transaction version 6 fifia le [ZIP 229](https://zips.z.cash/zip-0229) me. Ɛkpɔ nyatakaka si le [ZIP 230](https://zips.z.cash/zip-0230) ƒe akpa dzi la.

ZIP 226 ɖo OrchardZSA protocol ɖe anyi — esia nye Orchard protocol ƒe extension si tsɔa custom assets ƒe tsɔtsɔ kple tutu. ZIP 227 ɖo ale si wowɔa assets ma ɖe gɔme, eye wòle be woawɔe ɖe ZIP 226 gbɔ koe.

### Dɔa ƒe teƒe fifia

Tso [OrchardZSA Finalization](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732) ƒe grant ƒuƒoƒo me:

| Ɣeyiɣi | Nyatakaka |
|---|---|
| December 22, 2025 | Zcash Community Grants ɖo proposal la dzi, eye wobiae be woana nyatakaka ɣleti sia ɣleti |
| February 2, 2026 | Team la gblɔ be woƒe single-node testnet la wòwɔ dɔ ɖesiaɖe, si ƒo issuance, transfer, burn kple finalize nu |
| March to April 2026 | Woɖo dɔwɔnu ŋu ŋutinya siwo tso Orchard trɔtrɔ me la dzi, eye wotsɔ ECC reviewer's ŋuɖoɖo ŋuɖo |

Nyatakaka yeye siwo le ƒuƒoƒo ma me la ƒe ŋkekea nye April 1, 2026. Emegblɔa ɣeyiɣi aɖeke si woaɖo dɔa ɖe gɔme o, eye megblɔa ale si OrchardZSA sɔ kple Ironwood o. Wotsɔa Orchard zãna be woatu koe tso July 28, 2026, eya ta kpɔ nyatakakawo le ƒuƒoƒo la me be yeakpɔ nyatakaka yeyeawo hafi nàɖo ŋu ɖe ɖoɖo aɖeke ŋu.

### ZSA Ƒe Ga Ƒe Kpekpeɖeŋu Proposal

Woɖe Shielded Assets (ZSA/UDA) ƒe ZSA proposal la ɖe go, eye [QEDIT](https://qed-it.com/) team la di be yeawɔ shielded assets siwo le dɔwɔwɔ me le Zcash gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi. Woyɔa wo le xexlẽme me User Defined Assets (UDA) alo Zcash Shielded Assets (ZSA).

Le proposal sia me la, [QEDIT](https://qed-it.com/) team la ɖo ŋu be yeatsɔ DeFi va Zcash ƒe ecosystem me, eye le ɣeyiɣi ma ke me, yeana woazã ɣaɣla ƒe technology nyui wu le DeFi ecosystem si li xoxo la me. Le poll survey me la, team la bia nya, eye community la ɖo eŋu be [generic shielded assets (ZSA/UDA) nye nu si ame geɖe bia le fifia](https://twitter.com/BenarrochDaniel/status/1428327864034791429).

Proposal siawo sɔ kple [Zcash Improvement Proposal (ZIP)](https://zips.z.cash/zip-0000) specification le mɔ̃ ƒe dɔwɔwɔ ŋu, eye woɖo wo ɖe ZIP 226 & ZIP 227 me.

1. [ZIP 226](https://zips.z.cash/zip-0226): Zcash Ɣaɣla Assets ƒe tsɔtsɔ kple tutu
2. [ZIP 227](https://zips.z.cash/zip-0227): Zcash Ɣaɣla Assets ƒe ŋɔŋlɔ ɖe eme

---

## Practical Implications

**Ne èle ZEC xɔm alo zãm**

- Woɖo ZSAs abe Orchard ("OrchardZSA") ƒe extension ene, eya ta woazã mɔ̃ ɣaɣla si ZEC zãa xoxo. Wò gakotoku hia ZSA ƒe kpekpeɖeŋu si woɖo ɖe eme kple dzidzenu, hafi wòate ŋu axɔ wo alo aɖo wo.
- Ele be wòanɔ ZEC aɖe si wòle asiwò la. Wodea ZSA ŋɔŋlɔ kple tsɔtsɔ ƒe adzɔ ɖe ZEC me, menye asset la ŋutɔ me o.
- Wò ZEC gaɖoɖowo siwo wòwɔ xoxo la meɖea asi o.

**Ne ènye asset ƒe ɖela si ate ŋu aŋlɔ — stablecoin, DAO, asitsanyawo**

- Asset ŋɔŋlɔ hia cryptographic authorization si de issuance key ŋu, eya ta wò ko ate ŋu aŋlɔ wò ŋutɔ ƒe asset alo atrɔ eƒe nɔnɔme.
- Wò asset la ƒe circulating supply ate ŋu akpɔ le ame sia ame ŋkume, gake wò zãlaawo ƒe balance kple fexexe menye nu si ame sia ame ate ŋu akpɔ o. Asset ɖela si le ɖoɖo siwo wode se me la, esiae nye ƒuƒoƒo si wobia.
- Issuance gaɖoɖo ɖeka ate ŋu awɔ asset geɖe wu ɖeka zi ɖeka.

**Na ecosystem la**

- Esi ZSA ƒe adzɔ ɖesiaɖe le ZEC me ta la, dɔwɔwɔ le asset yeyewo siwo woaŋlɔ ɖe Zcash dzi la me na ZEC ŋutɔ ƒe didi.

---

## Common Mistakes

| Nya si amewo susu | Nu si le eme ŋutɔ |
| --- | --- |
| "ZSA wɔa dɔ le Zcash dzi fifia." | Mewɔa dɔ o. NU7 wɔ dɔ le November 6, 2026 gake ZSAs mele eme o: [ZIP 259](https://zips.z.cash/zip-0259) ɖo NU7 ɖe anyi, eye ZIP 226 alo ZIP 227 mele eme o. Wogale dɔa ŋu review kple testing wɔm. |
| "ZSA tsɔ smart contracts va Zcash." | ZSA ɖo assetwo ƒe issuance, transfer kple burn ɖe anyi. Menye smart contract si ate ŋu awɔ nu sia nu wɔwɔ ƒe dzogo o. |
| "Àte ŋu aɖo ZSA adzɔ le ZSA token la ŋutɔ me." | Wodea adzɔ ɖe ZEC me. |
| "Ne wòle ɣaɣla me la, ele be token supply hã nanɔ ɣaɣla me." | ZIP 227 wɔ issuance si ame sia ame ate ŋu akpɔ ɖe ta me, ale be woate ŋu akpɔ asset ɖesiaɖe ƒe supply le ame sia ame ŋkume. Balance kple tsɔtsɔ nɔa ɣaɣla me; supply menɔa ɣaɣla me o. |
| "ZIP 230 nye version 6 transaction format si zãna fifia." | Wotu ZIP 230 ɖe megbe. Woɖo Version 6 fifia le ZIP 229 me. |

---

## Related Pages

- [Halo](/zcash-tech/halo) — proving system si le Orchard, protocol si ZSA trɔna la, teƒe
- [Ironwood](/zcash-tech/ironwood) — gaƒuƒoƒo si wòɖu Orchard teƒe na ga yeye le 2026 me
- [zk-SNARKs](/zcash-tech/zk-snarks) — zero-knowledge ɖaseɖigbalɛ siwo na wòate ŋu akpɔ ɣaɣla tsɔtsɔ la, gake womeɖea eŋu ɖe go o
- [Gaƒuƒoƒo siwo Ɖe Ɣaɣla Me](/using-zcash/shielded-pools) — teƒe si ZSAs anɔ, eye woanɔ ZEC gbɔ
- [Gaɖoɖowo](/using-zcash/transactions) — ale si wowɔa Zcash gaɖoɖo ɖe nu
- [Zebra ɣaɣla dzesi ŋɔŋlɔ Blibo](/zcash-tech/zebra-full-node) — ɣaɣla dzesi ŋɔŋlɔ si woɖo le ZSA demo si le dzi la me
