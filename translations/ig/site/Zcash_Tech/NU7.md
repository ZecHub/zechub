<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU7

NU7 malitere ịrụ ọrụ na Zcash Mainnet na block 3,543,405 na November 6, 2026 (02:34 UTC; mgbede November 5 na mpaghara oge US), ọ nọwokwa na-arụ ọrụ kemgbe ahụ.

> **Ndekọ akụkọ ihe mere eme.** Ibe a na-akọwa NU7 dịka ọ dị mgbe ọ malitere ịrụ ọrụ na November 6, 2026. Network upgrade ndị mechara nwere ike ịgbanwe iwu ndị a. Maka ọnọdụ dị ugbu a, lee [Network Upgrades](/start-here/network-upgrades).

NU7 bụ Zcash [network upgrade](../start-here/network-upgrades), nke [ZIP 259](https://zips.z.cash/zip-0259) wepụtara. Ọ belatara oge dị n’etiti block site na sekọnd 75 ruo sekọnd 25, kpachibidoro ọnụọgụ shielded actions nwere ike ịbanye n’otu block, malite iwepụ 60% nke ugwo Azụmahia n’ime mgbasa ka e wee nwee ike ịnye ha ọzọ nye ndị na-egwụputa n’ọdịnihu, ma mee ka Azụmahia ụdị 4 ghara ịdị irè, nke mere ka pool Sprout ochie kwụsị. O webataghị usoro Azụmahia ọhụrụ. NJỊ consensus alaka ya bụ `0x77190ad9`.

## Nchịkọta ngwa ngwa

| | |
|---|---|
| **Malitere ịrụ ọrụ** | Mainnet block 3,543,405, November 6, 2026, 02:34 UTC. Testnet: block 4,465,026, October 4, 2026 |
| **Onye wepụtara ya** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **NJỊ alaka consensus** | 77190ad9 |
| **Mgbanwe ndị bụ isi** | Block nke sekọnd 25 ([ZIP 218](https://zips.z.cash/zip-0218)), oke shielded actions, Usoro Ịkwado Ịga n’ihu nke Network ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), machibidoro Azụmahia ụdị 4 ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Ihe enyemaka block** | 0.52083333 ZEC kwa block, belatara site na 1.5625. A ka na-enye ihe dị ka 1,800 ZEC kwa ụbọchị |
| **Ugwo** | 60% nke ugwo block ọ bụla na-apụ n’ime mgbasa, a na-enyekwa ndị na-egwụputa ha ọzọ malite na block 8,939,664 (a na-atụ anya na ọ ga-abụ ihe dị ka February 2031) |
| **Sprout** | Enweghị ike imefu ya, n’ihi na naanị Azụmahia ụdị 4 nwere ike imefu ya |
| **Ngwanrọ** | Zebra 7.0.0 ma ọ bụ nke ọhụrụ. Enweghị mwepụta zcashd nwere nkwado NU7 |

## Ihe mere o ji dị mkpa

Tupu NU7, ị na-echere nkezi sekọnd 75 ka nkwenye mbụ bịa, nke na-adị ngwa nwayọọ maka ebe a na-akwụ ụgwọ n’ụlọ ahịa, nkwụnye ego na exchange ma ọ bụ Mgbawe cross-chain. NU7 belatara nke a ruo ihe dị ka sekọnd 25 n’ebughị ZEC ọzọ n’ahịa: e belatara ụgwọ ọrụ kwa block ruo otu ụzọ n’ime atọ, ya mere ọnụọgụ a na-ewepụta kwa ụbọchị nọgidere otu. Ọ bụkwa upgrade mbụ gbakwunyere usoro e mere iji kwụọ ụgwọ nchekwa network mgbe ụgwọ ọrụ block belatara.

Ọ bụrụ na ị ka na-amụ gbasara Zcash, bido na [Gịnị bụ ZEC na Zcash](../start-here/what-is-zec-and-zcash) na [Pool ndị e chebere echebe](../using-zcash/shielded-pools), ma laghachi ebe a.

## Ntụnyere anya

Chee echiche banyere chain dị ka okporo ụzọ ụgbọ oloko. Tupu NU7, ụgbọ oloko na-apụ kwa sekọnd 75 ma nwee ike iburu ndị njem ole ha nwere ike itinye n’ime 2 MB. NU7 na-eme ka ụgbọ oloko na-apụ kwa sekọnd 25, na-akwụ onye ọkwọ ụgbọala ọ bụla otu ụzọ n’ime atọ nke ego ụgbọ oloko ochie ka ngụkọta ego kwa ụbọchị wee dị otu, ma tinye oke n’ọnụọgụ ndị njem kacha dị arọ (shielded actions) nwere ike ịbanye n’otu ụgbọ oloko, ka oge nyocha nke otu ụgbọ oloko ghara ịdị ogologo gabiga ókè.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## Ihe NU7 gbanwere

### Oge ebumnuche n’etiti block bụ sekọnd 25 (ZIP 218)

- Mmezi ihe isi ike na-achọ ugbu a ka otu block bịa kwa **sekọnd 25** kama sekọnd 75, ya mere block na-abịa ugboro atọ karịa.
- E kewara ihe enyemaka block ụzọ atọ: **0.52083333 ZEC** kwa block n’oge halving dị ugbu a (ọ bụ 1.5625 ZEC). Ihe a na-ewepụta kwa ụbọchị ka dị ihe dị ka 1,800 ZEC (block 3,456 kwa ụbọchị kama 1,152).
- Halving ka na-eme kwa afọ anọ. Ebe block na-abịa ngwa ngwa, halving na-esote kwagara na block **6,132,390**, nke a na-atụ anya na ọ ga-abụ ngwụcha November 2028 ma ọ bụrụ na oge dị n’etiti block bụ sekọnd 25 (ZIP 259).
- Oge etiti a na-eji gbakọọ nkezi ihe isi ike toro site na block 17 ruo **block 102**, ya mere mmezi ahụ ka na-eleba anya n’oge fọrọ nke nta ka ọ bụrụ otu.
- Oge ngafe ndabara nke Azụmahia toro site na block 40 ruo **block 120**, nke na-eme ka ọ dị ihe dị ka nkeji 50.

### Oke shielded action (ZIP 218)

Block ọ bụla nwerezi mmefu ego a na-ekerịta na oke dị iche iche maka pool ọ bụla:

| Oke | Kwa block |
|---|---|
| Shielded actions niile n’ofe pool | 330 |
| Orchard actions | 330 |
| Ironwood actions | 330 |
| Ntinye + mwepụta Sapling | 300 |
| Sprout JoinSplits | Enweghị nke a ga-ekwe |

Tupu NU7, block 2 MB zuru ezu nwere ike ịnwe ihe dị ka 617 Orchard ma ọ bụ Ironwood actions, ma ọ bụ ihe dị ka mwepụta Sapling 2,107, na-enweghị oke maka pool ọ bụla. ZIP 218 na-edobe oke ọhụrụ ka, ọbụna ma block dị okpukpu atọ, ọnọdụ kacha njọ maka node na maka imekọrịta e-akpa ego dị ala karịa nke mbụ (dịka ọmụmaatụ, oke data bandwidth light-client shielded sync na-ada site n’ihe dị ka 271 ruo 169 MB kwa ụbọchị), ebe ikike Orchard-protocol na-arị elu karịa okpukpu abụọ (site n’ihe dị ka Azụmahia 2.9 ruo 6.6 kwa sekọnd maka Azụmahia nwere actions 2).

### Usoro Ịkwado Ịga n’ihu nke Network (ZIP 235 + ZIP 237)

- **Iwepụ ugwo (ZIP 235):** A na-ewepụ 60% nke ugwo Azụmahia dị na block ọ bụla n’ime mgbasa; 40% nke fọdụrụ na-aga n’aka onye na-egwụputa dịka ọ na-emebu. N’adịghị ka ire ọkụ, a na-edekọ ZEC e wepụrụ ka e wee nwee ike ịnye ya ọzọ n’ọdịnihu.
- **Ịnyeghachi (ZIP 237):** A na-edobe ZEC e wepụrụ n’ọnọdụ consensus ọha a na-akpọ NSM Value Balance. E tinyere uru ndị na-egwụputa hapụrụ n’enwetaghị ya n’oge gara aga n’ime ya na NU7. Malite na block **8,939,664** (a na-atụ anya na ọ ga-abụ ihe dị ka February 2031), block ọ bụla ga-ewepụta akụkụ a kapịrị ọnụ nke nguzozi ahụ, na mgbakwunye na usoro halving nkịtị.
- Oke ọkọnọ agaghị arị elu. Mgbe nguzozi ahụ bụ efu, ihe a na-ewepụta na-agbaso usoro halving ochie kpọmkwem.
- NU7 ebughị [ZIP 233](https://zips.z.cash/zip-0233) (iwepụ nke ndị ọrụ ji aka ha họrọ) ma ọ bụ [ZIP 234](https://zips.z.cash/zip-0234) (iji usoro na-aga nwayọọ dochie halving). Nhọpụta ndị ji coin họọrọ imewe na-echekwa halving na ZIP 237.
- Nkọwa ọnụọgụgụ (mkpụrụ 368.58 ZEC, akụkụ a na-enyeghachi kwa block, ihe mere o ji malite na block 8,939,664) dị na ibe [Usoro Ịkwado Ịga n’ihu nke Network](./Network_Sustainability_Mechanism.md).

### Amachibidoro Azụmahia ụdị 4 (ZIP 2003)

- Malite na NU7, Azụmahia ụdị 4 niile abaghịzi uru: ọ bụghị naanị mbufe Sprout, kamakwa Azụmahia ndị Oha naanị na ndị Sapling e wuru n’usoro v4. Azụmahia ụdị 5 (NU5) na ụdị 6 ([Ironwood](../zcash-tech/ironwood)) agbanwebeghị.
- Mbufe Sprout dị naanị n’usoro v4, ya mere enweghịzi ike imefu pool [Sprout](../zcash-tech/sprout). Lee [Iweghachite Ego](../using-zcash/recovering-funds).

### Ihe ndị pere mpe

- Ndozigharị iwu ego mmepe ka iyi ego wee rụọ ọrụ na block nke sekọnd 25 ([ZIP 207](https://zips.z.cash/zip-0207) Ndozigharị 2, [ZIP 214](https://zips.z.cash/zip-0214) Ndozigharị 3), na mmelite ndepụta Adreesị akpa ego iyi ego ([ZIP 2008](https://zips.z.cash/zip-2008)).
- Node NU7 na-ekwupụta ụdị protocol network **170190** na Mainnet ma kwụpụ ndị peer ochie mgbe upgrade malitere.

## Ihe NU7 na-emeghị

- **Enweghị usoro Azụmahia ọhụrụ.** NU7 kpachapụrụ anya zere ime ka e-akpa ego na ndị parser gbanwee usoro ọzọ ozugbo Ironwood webatara Azụmahia v6.
- **Enweghị mgbanwe n’oke ọkọnọ ma ọ bụ n’usoro halving nke afọ anọ.**
- **Enweghị mgbanwe n’oge ntozu coinbase.** Coin ndị e gwupụtara ka ga-achọ block 100 tupu e nwee ike imefu ha (ugbu a ihe dị ka nkeji 42 kama ihe dị ka awa 2).
- **Enweghị pool shielded ọhụrụ.** Ironwood (NU6.3) ka bụ pool kachasị ọhụrụ; Orchard ka bụ nke e ji naanị emefu, dị ka ọ dị kemgbe Ironwood.

## Ihe otu ọ bụla kwesịrị ime

- **Ndị na-arụ node:** mee ka [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) ma ọ bụ nke ka ọhụrụ na-arụ ọrụ. Zebra 7 na-agbanwe usoro nchekwa data ya site na v28 gaa na v29 mgbe mbụ ọ malitere, ma Zebra 6.x enweghị ike ịgụ v29, ya mere detuo `state/v28` tupu i kwalite ya. `zcashd` enweghị mwepụta NU7 (mwepụta ya kacha ọhụrụ bụ 6.20.0, nke e wepụtara na June 2026); ntuziaka mbugharị API nke Zebra akwụkwọ [zcashd](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) na-akọwa otu RPC `zcashd` si kwekọọ na Zebra, [Zallet](../zcash-tech/zallet) ma ọ bụ ihe dochiri ya. Lee [Full Nodes](../zcash-tech/full-nodes) na ntuziaka [Hardened Zebra](../guides/hardened-zebrad).
- **E-akpa ego:** kwụsị iwulite Azụmahia v4 [transaction], jiri oge ngafe ndabara nke block 120, debe omimi anchor nke block 3 (nke dị ihe dị ka nkeji 1.25 ugbu a), ma soro oke omume nke block ọ bụla. Enweghị ike ịgwụputa Azụmahia nke n’onwe ya mebiri oke.
- **Ndị na-eji hardware wallet:** ngwaọrụ na-etinye signature ga-achọkwa nkwado NU7, ọ bụghị naanị ngwa ekwentị ma ọ bụ kọmputa. Keystone enweghị ike itinye signature na Azụmahia Zcash mgbe e mere ka ọ rụọ ọrụ ruo mgbe ewepụtara firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 November 2026); lee ntuziaka [Keystone](../guides/keystone-zashi).
- **Exchange na ọrụ ịkwụ ụgwọ:** nkwenye na-ewe sekọnd 25 ugbu a, ya mere otu ọnụọgụ nkwenye ahụ na-ewe otu ụzọ n’ime atọ nke oge mbụ. Legharịanụ ọnụọgụ nkwenye maka nkwụnye ego, dabere n’oge na nchekwa unu chọrọ n’ezie, kama idebe ọnụọgụ ochie n’ihi omume.
- **Ndị na-egwụputa na pool:** ngwanrọ ịgwụputa na ndebiri ga-eji ego enyemaka ọhụrụ, nkewa ugwo na oke omume; a na-ajụ block ndị e wuru n’okpuru iwu ochie.

## Mmejọ ndị a na-emekarị

- **…Node ochie m ka na-arụ ọrụ, ya mere ihe niile dị mma.…** Maka NU7 naanị, ZIP 259 wepụrụ iwu a na-emebu nke na-eme ka ngwanrọ tupu upgrade kwụsị onwe ya tupu oge mmalite. Zebra 6.x ma ọ bụ node `zcashd` nwere ike ịnọ n’ịntanetị n’okpuru iwu ochie ma daa nwayọọ nwayọọ n’azụ chain n’ezie. Lelee na node gị na-egosi ịdị elu karịrị 3,543,405 nakwa na ọ dabara na ihe onye na-enyocha block na-egosi.
- **…Block ndị na-abịa ngwa ngwa pụtara na a na-ebipụta ZEC ọzọ.…** Mba. Ihe enyemaka kwa block dara ruo otu ụzọ n’ime atọ, ya mere ihe a na-ewepụta kwa ụbọchị agbanwebeghị.
- **…A na-akpọ 60% nke ugwo ọkụ ruo mgbe ebighị ebi.…** Mba. A na-ewepụ ha, NSM na-enyeghachikwa ha ndị na-egwụputa n’ọdịnihu; oke ọkọnọ agbanwebeghị.
- **…Naanị ndị ọrụ Sprout ka mgbanwe v4 metụtara.…** E-akpa ego ma ọ bụ script ọ bụla ka na-emepụta Azụmahia v4, gụnyere ndị Oha naanị na ndị Sapling, kwụsịrị ịrụ ọrụ. Azụmahia v4 ndị ka na-echere ghọrọ ihe na-abaghị uru mgbe upgrade malitere, ịbinye aka ọzọ naanị ya agaghị eme ka ha dị irè.
- **…Ntọala a tụrụ n’ọnụọgụ block ka ga-adị otu.…** Ihe ọ bụla a tụrụ n’ọnụọgụ block (nkwenye, oge ngafe, oge mkpọchi, oge nkwụsị) na-agafezi ugboro atọ ngwa ngwa n’ezie.

## Nkọwa okwu

| Okwu | Nkọwa dị mfe |
|---|---|
| Oge ebumnuche n’etiti block | Nkezi oge dị n’etiti block nke mmezi ihe isi ike na-achọ: sekọnd 25 kemgbe NU7 |
| Ihe enyemaka block | ZEC ọhụrụ a na-emepụta na block ọ bụla, nke onye na-egwụputa na iyi ego mmepe na-ekekọrịta |
| Shielded action | Otu akụkụ ọrụ e chebere echebe n’ime Azụmahia (action Orchard ma ọ bụ Ironwood, ma ọ bụ ntinye ma ọ bụ mwepụta Sapling) |
| Usoro Ịkwado Ịga n’ihu nke Network (NSM) | Iwu ndị na-ewepụ akụkụ ugwo n’ime mgbasa ma na-enye ha ndị na-egwụputa n’ọdịnihu ọzọ |
| NSM Value Balance | Ngụkọta ọha na-aga n’ihu nke ZEC e wepụrụ n’ime mgbasa ma na-eche ka e nyeghachi ya |
| Azụmahia ụdị 4 | Usoro Azụmahia sitere na Sapling, nke NU7 mere ka ọ ghara ịdị irè; v5 na v6 ka dị irè |
| NJỊ alaka consensus | Ọnụọgụ na-amata otu iwu consensus; signatures na-etinye ya n’ime nkwa ha, ya mere Azụmahia e binyere aka maka iwu ochie adịghị irè n’okpuru iwu ọhụrụ |

## Ajụjụ ndị a na-ajụkarị

<FaqItem q="Olee mgbe NU7 malitere ịrụ ọrụ?">

Na Mainnet block 3,543,405 na November 6, 2026, n’elekere 02:34 UTC. Testnet malitere ọrụ tupu ya, na block 4,465,026 na October 4, 2026.

</FaqItem>

<FaqItem q="Ihe nrite block agbanweela?">

Kwa block, ee: 0.52083333 ZEC kama 1.5625 ZEC. Kwa ụbọchị, mba: ihe dị ka 1,800 ZEC n’ụzọ abụọ ahụ.

</FaqItem>

<FaqItem q="Sprout ZEC m apụọla?">

Enweghịzi ike ibufe ya, n’ihi na imefu Sprout chọrọ Azụmahia v4, nke na-abaghịzi uru ugbu a. Lee [Iweghachite Ego](../using-zcash/recovering-funds) ka ị mata ihe nke a pụtara n’omume.

</FaqItem>

<FaqItem q="Achọrọ m e-akpa ego ọhụrụ?">

Ị chọrọ ụdị e-akpa ego na-akwado NU7. Ibe [E-akpa ego](../using-zcash/wallets) nke ZecHub na-egosi e-akpa ego ndị NU7 kwekọrọ na ya.

</FaqItem>

<FaqItem q="Olee mgbe inyeghachi ugwo ga-amalite?">

Na Mainnet block 8,939,664, nke a na-atụ anya na ọ ga-abụ ihe dị ka February 2031 ma ọ bụrụ na nkezi oge dị n’etiti block ka bụ sekọnd 25.

</FaqItem>

<FaqItem q="Gịnị mere NU7 ji hapụ usoro Azụmahia ọhụrụ?">

Ka e-akpa ego na ndị parser ghara ịgafe mbugharị nke abụọ ozugbo usoro v6 nke Ironwood gasịrị, nakwa n’ihi na a na-agbakọ nkewa ugwo kwa block, ya mere a chọghị oghere Azụmahia ọhụrụ.

</FaqItem>

## Nyochaa ihe ị ghọtara

1. Gịnị mere ihe ZEC a na-ewepụta kwa ụbọchị ji dị otu mgbe NU7 gasịrị?
2. Gịnị na-eme 60% nke ugwo e wepụrụ n’ime mgbasa?
3. Gịnị mere na enweghị ike imefu ego Sprout mgbe NU7 gasịrị?
4. Gịnị mere node a na-emeliteghị ji bụrụ ihe dị ize ndụ karịsịa na upgrade a?

**Azịza:** (1) e belatara ihe enyemaka kwa block ruo otu ụzọ n’ime atọ ebe block bịara ugboro atọ karịa; (2) ha na-abanye na NSM Value Balance, a na-enyekwa ha ndị na-egwụputa ọzọ malite na block 8,939,664; (3) imefu Sprout dị naanị n’usoro v4, nke NU7 mere ka ọ ghara ịdị irè; (4) ZIP 259 wepụrụ nkwụsị akpaaka, ya mere node ochie nwere ike ịga n’ihu na-arụ ọrụ na chain na-ezighi ezi.

## Ihe ndị ọzọ a ga-agụ

- [ZIP 259: Mwepụta nke Network Upgrade NU7](https://zips.z.cash/zip-0259)
- [ZIP 218: Oge ebumnuche n’etiti block bụ sekọnd 25](https://zips.z.cash/zip-0218)
- [ZIP 235: Wepụ 60% nke ugwo Azụmahia n’ime mgbasa](https://zips.z.cash/zip-0235)
- [ZIP 237: Usoro Ịkwado Ịga n’ihu nke Network: Ịnye ihe n’usoro na-echekwa Halving](https://zips.z.cash/zip-0237)
- [ZIP 2003: Machibido Azụmahia ụdị 4](https://zips.z.cash/zip-2003)
- [Zebra Ihe ndekọ mwepụta 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash Community Forum: Usoro oge NU7](https://forum.zcashcommunity.com/t/nu7-timeline/57655)

## Ibe ndị metụtara ya

| Ibe | Ihe mere o ji metụta |
|---|---|
| [Ironwood](./Ironwood.md) | upgrade bu ụzọ n’usoro a, nke webatara Azụmahia v6 |
| [Ihe Block nke Sekọnd 25 Na-agbanwe n’Ezie](../research/what-25-second-blocks-actually-change) | nyocha miri emi banyere oge block dị mkpụmkpụ |
| [Usoro Ịkwado Ịga n’ihu nke Network](./Network_Sustainability_Mechanism.md) | otu iwepụ ugwo na inyeghachi si arụ ọrụ mgbe NU7 malitere, tinyere ọnụọgụgụ |
| [Sprout](./Sprout.md) | pool NU7 kwụsịrị |
| [Iweghachite Ego](../using-zcash/recovering-funds) | ihe Sprout akpọchiri pụtara nye ego ochie |
| [Azụmahia](../using-zcash/transactions) | oge ngafe na nkwenye mgbe NU7 gasịrị |

---

---

Usoro: Ndekọ [Network Upgrades](../start-here/network-upgrades) · Nke bu ụzọ: [Ironwood](../zcash-tech/ironwood)
