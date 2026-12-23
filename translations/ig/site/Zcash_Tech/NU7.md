<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# NU7

NU7 malitere ịrụ ọrụ na Zcash Mainnet na block 3,543,405, na November 6, 2026 (02:34 UTC; mgbede November 5 n’oge mpaghara US), ọ na-arụkwa ọrụ kemgbe ahụ.

> **Ndekọ akụkọ ihe mere eme.** Ibe a na-akọwa NU7 dịka ọ dị mgbe ọ malitere ịrụ ọrụ na November 6, 2026. Network upgrade ndị mechara nwere ike ịgbanwe iwu ndị a. Maka ọnọdụ dị ugbu a, lee [Network Upgrades](/start-here/network-upgrades).

NU7 bụ Zcash [network upgrade](../start-here/network-upgrades), nke [ZIP 259](https://zips.z.cash/zip-0259) wepụtara. Ọ belatara oge dị n’etiti block site na sekọnd 75 ruo sekọnd 25, kpachiri ọnụ ọgụgụ shielded action nwere ike ịbanye n’otu block, malite iwepụ 60% nke ugwo Azụmahia na mgbasa ka e wee nwee ike iwepụta ha ọzọ nye ndị na-egwụputa n’ọdịnihu, ma mee ka Azụmahia ụdị 4 ghara ịdị irè, nke mechiri pool Sprout ochie. O webataghị usoro Azụmahia ọhụrụ. NJ alaka consensus ya bụ `0x77190ad9`.

## Nkọwa ngwa ngwa

| | |
|---|---|
| **Oge mmalite** | Mainnet block 3,543,405, November 6, 2026, 02:34 UTC. Testnet: block 4,465,026, October 4, 2026 |
| **Onye wepụtara ya** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **NJ alaka consensus** | 77190ad9 |
| **Mgbanwe ndị bụ isi** | Block nke sekọnd 25 ([ZIP 218](https://zips.z.cash/zip-0218)), oke shielded action, Usoro Ịkwagide Network ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), amachibidoro Azụmahia ụdị 4 ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Onyinye block** | 0.52083333 ZEC kwa block, gbadata site na 1.5625. A ka na-ewepụta ihe dị ka 1,800 ZEC kwa ụbọchị |
| **Ugwo** | 60% nke ugwo block ọ bụla na-apụ na mgbasa ma nyefeeghachi ya ndị na-egwụputa malite na block 8,939,664 (atụmatụ bụ ihe dị ka February 2031) |
| **Sprout** | Enweghị ike imefu ya, n’ihi na Azụmahia ụdị 4 naanị ka nwere ike imefu ya |
| **Ngwanrọ** | Zebra 7.0.0 ma ọ bụ nke ọhụrụ. Enweghị zcashd release nwere nkwado NU7 |

## Ihe mere o ji dị mkpa

Tupu NU7, ị na-eche sekọnd 75 ná nkezi maka nkwenye mbụ, nke na-adị nwayọ n’ebe a na-akwụ ụgwọ n’ụlọ ahịa, n’itinye ego na exchange, ma ọ bụ n’Mgbawe cross-chain. NU7 belatara oge ahụ ruo ihe dị ka sekọnd 25 n’ejighị ọtụtụ ZEC ebipụta: e wedara ụgwọ ọrụ kwa block ruo otu ụzọ n’ime atọ, ya mere ego a na-ewepụta kwa ụbọchị nọgidere otu. Ọ bụkwa network upgrade mbụ gbakwunyere usoro e mere iji kwụọ ụgwọ nchekwa network mgbe ụgwọ ọrụ block belatara.

Ọ bụrụ na ị ka na-amụta banyere Zcash, bido na [Gịnị bụ ZEC na Zcash](../start-here/what-is-zec-and-zcash) na [Shielded Pools](../using-zcash/shielded-pools), laghachi n’ebe a ma ị gụchaa.

## Ihe atụ a na-ahụ anya

Were chain ahụ dịka ụzọ ụgbọ oloko. Tupu NU7, ụgbọ oloko na-apụ kwa sekọnd 75 ma nwee ike iburu ndị njem ruru ihe ga-adaba na 2 MB. NU7 na-eme ka ụgbọ oloko pụọ kwa sekọnd 25, na-akwụ onye ọkwọ ụgbọ oloko nke ọ bụla otu ụzọ n’ime atọ nke ụgwọ ochie ka mkpokọta kwa ụbọchị wee bụrụ otu, ma debe oke n’ọnụ ọgụgụ ndị njem kacha dị arọ (shielded action) nwere ike ịbanye n’otu ụgbọ oloko, ka nyocha ụgbọ oloko ọ bụla ghara iwe ogologo oge gabiga ókè.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## Ihe NU7 gbanwere

### Oge e lekwasịrị anya n’etiti block bụ sekọnd 25 (ZIP 218)

- Mgbanwe nsogbu ugbu a na-ezubere inwe otu block kwa **sekọnd 25** kama sekọnd 75, ya mere block na-abịa ugboro atọ karịa.
- E kewara onyinye block ụzọ atọ: **0.52083333 ZEC** kwa block n’oge halving dị ugbu a (ọ bụ 1.5625 ZEC). Ego a na-ewepụta kwa ụbọchị ka dị ihe dị ka 1,800 ZEC (block 3,456 kwa ụbọchị kama 1,152).
- Halving ka na-eme kwa afọ anọ. N’ihi na block na-abịa ngwa ngwa, halving na-esote kwagara na block **6,132,390**, a na-atụ anya ya n’ihe dị ka ngwụcha November 2028 ma ọ bụrụ na etiti oge block bụ sekọnd 25 (ZIP 259).
- Window a na-eji gbakọọ nkezi nsogbu toro site na block 17 ruo **block 102**, ka mgbanwe ahụ wee na-enyocha ogologo oge yiri nke mbụ.
- Oge ngafe Azụmahia ndabara toro site na block 40 ruo **block 120**, nke na-eme ka ọ dị ihe dị ka nkeji 50.

### Oke shielded action (ZIP 218)

Block ọ bụla ugbu a nwere mmefu ego a na-ekekọrịta na oke nke pool nke ọ bụla:

| Oke | Kwa block |
|---|---|
| Shielded action niile gafee pool dị iche iche | 330 |
| Action Orchard | 330 |
| Action Ironwood | 330 |
| Ntinye + mmepụta Sapling | 300 |
| Sprout JoinSplits | amachibidoro |

Tupu NU7, block zuru ezu nke 2 MB nwere ike iburu ihe dị ka action Orchard 617 ma ọ bụ Ironwood, ma ọ bụ ihe dị ka mmepụta Sapling 2,107, na-enweghị oke nke pool nke ọ bụla. ZIP 218 setịpụrụ oke ọhụrụ ndị a ka, ọbụna mgbe block dị okpukpu atọ karịa, ọnọdụ kacha njọ maka node na maka imekọrịta e-akpa ego dị ala karịa ka ọ dị na mbụ (dịka ọmụmaatụ, oke bandwidth light-client shielded sync na-ada site n’ihe dị ka 271 ruo 169 MB kwa ụbọchị), ebe throughput Orchard-protocol na-arị elu karịa okpukpu abụọ (ihe dị ka Azụmahia 2.9 ruo 6.6 kwa sekọnd maka Azụmahia nwere action 2).

### Usoro Ịkwagide Network (ZIP 235 + ZIP 237)

- **Iwepụ ugwo (ZIP 235):** A na-ewepụ 60% nke ugwo Azụmahia n’ime block ọ bụla na mgbasa; 40% nke ọzọ na-aga n’aka onye na-egwụputa dịka ọ dị na mbụ. N’adịghị ka ire ọkụ ego, a na-edekọ ZEC e wepụrụ ka e wee nwee ike iwepụta ya ọzọ ma emechaa.
- **Iwepụta ọzọ (ZIP 237):** A na-edobe ZEC e wepụrụ n’ọnọdụ consensus ọha a na-akpọ NSM Value Balance. E tinyere uru mbụ ya na NU7 site n’ego ndị na-egwụputa hapụrụ n’enweghị onye kwuru na ọ bụ nke ya n’oge gara aga. Malite na block **8,939,664** (atụmatụ bụ ihe dị ka February 2031), block ọ bụla na-ewepụta akụkụ a kapịrị ọnụ nke ego ahụ, tinyere usoro halving nkịtị.
- Oke mkpokọta ego anaghị abawanye. Mgbe ego dị na balance ahụ gwụsịrị, ego a na-ewepụta ga-adaba kpọmkwem na usoro halving ochie.
- NU7 ewebataghị **[ZIP 233](https://zips.z.cash/zip-0233)** (iwepụ ego n’afọ ofufo site n’aka ndị ọrụ) ma ọ bụ **[ZIP 234](https://zips.z.cash/zip-0234)** (iji usoro na-arị elu nke ọma dochie halving). Ntuli aka ndị ji mkpụrụ ego họọrọ atụmatụ na-echekwa halving na ZIP 237.
- Nkọwa ọnụọgụ (ego mbụ 368.58 ZEC, akụkụ a ga-ewepụta kwa block, ihe mere o ji malite na block 8,939,664) dị na ibe [Network Sustainability Mechanism](./Network_Sustainability_Mechanism.md).

### Amachibidoro Azụmahia ụdị 4 (ZIP 2003)

- Site na NU7 gawa n’ihu, Azụmahia ụdị 4 niile abaghị uru: ọ bụghị naanị mbufe Sprout, kamakwa Azụmahia transparent-only na Sapling e wuru n’usoro v4. Azụmahia ụdị 5 (NU5) na ụdị 6 ([Ironwood](../zcash-tech/ironwood)) agbanwebeghị.
- Mbufe Sprout dị naanị n’usoro v4, ya mere enweghịzi ike imefu pool [Sprout](../zcash-tech/sprout). Lee [Iweghachite Ego](../using-zcash/recovering-funds).

### Ihe ndị dị nta

- Ndozigharị iwu ego mmepe ka usoro ego wee rụọ ọrụ na block nke sekọnd 25 ([ZIP 207](https://zips.z.cash/zip-0207) Revision 2, [ZIP 214](https://zips.z.cash/zip-0214) Revision 3), na mmelite ndepụta adreesị maka usoro ego ([ZIP 2008](https://zips.z.cash/zip-2008)).
- Node NU7 na-akpọsa ụdị protocol network **170190** na Mainnet ma kwụsị njikọ peer ochie mgbe ọ malitechara.

## Ihe NU7 emeghị

- **Enweghị usoro Azụmahia ọhụrụ.** NU7 kpachapụrụ anya zere mgbanwe ọzọ n’e-akpa ego na parser ozugbo Ironwood webatara Azụmahia v6.
- **Ọ dịghị mgbanwe n’oke mkpokọta ego ma ọ bụ n’usoro halving nke afọ anọ.**
- **Ọ dịghị mgbanwe n’oge ntozu coinbase.** Mkpụrụ ego e gwupụtara ka chọrọ block 100 tupu e nwee ike imefu ha (ugbu a ihe dị ka nkeji 42 kama ihe dị ka awa 2).
- **Enweghị pool shielded ọhụrụ.** Ironwood (NU6.3) ka bụ pool kachasị ọhụrụ; Orchard ka nwere ike imefu naanị, dịka ọ dị kemgbe Ironwood.

## Ihe otu ọ bụla kwesịrị ime

- **Ndị na-arụ node:** jiri [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) ma ọ bụ nke ọhụrụ. Zebra 7 na-agbanwe nchekwa data ya site na usoro v28 gaa na v29 mgbe mbụ e bidoro ya, Zebra 6.x enweghị ike ịgụ v29, ya mere, chekwaa `state/v28` tupu i kwalite. `zcashd` enweghị mwepụta NU7 (mwepụta ya kacha ọhụrụ bụ 6.20.0, nke e wepụtara na June 2026); ntuziaka mbugharị API [zcashd nke akwụkwọ Zebra](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) na-egosi ebe RPC `zcashd` nke ọ bụla ga-aga: Zebra, [Zallet](../zcash-tech/zallet) ma ọ bụ ihe dochiri ya. Lee [Full Nodes](../zcash-tech/full-nodes) na ntuziaka [Hardened Zebra](../guides/hardened-zebrad).
- **Ndị ji e-akpa ego:** kwụsị iwu Azụmahịa v4, jiri oge ngafe ndabara nke blocks 120, debe omimi anchor nke blocks 3 (nke dị ihe dị ka nkeji 1.25 ugbu a) ma rube isi n'ókè omume maka block ọ bụla. A gaghị egwupụta Azụmahịa nke n'onwe ya gafere otu n'ime ókè ndị a.
- **Ndị ji hardware wallet:** ngwaọrụ na-abịanye aka chọkwara nkwado NU7, ọ bụghị naanị ngwa ekwentị ma ọ bụ nke kọmputa. Keystone enweghị ike ịbanye Azụmahịa Zcash mgbe emechara ya ruo mgbe e wepụtara firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 November 2026); lee ntuziaka [Keystone](../guides/keystone-zashi).
- **Exchanges na ọrụ ịkwụ ụgwọ:** nkwenye na-ewe sekọnd 25 ugbu a, ya mere otu ọnụ ọgụgụ nkwenye ahụ na-ekpuchi naanị otu ụzọ n'ụzọ atọ nke oge mbụ. Nyochaa ọzọ ọnụ ọgụgụ nkwenye maka nkwụnye ego dabere na oge na nchekwa ị chọrọ n'ezie, kama idobe ọnụ ọgụgụ ochie n'ihi àgwà.
- **Ndị na-egwụputa na pool:** ngwanrọ ịgwụputa na ndebiri ga-eji onyinye ọhụrụ, nkewa ugwo na ókè omume; a na-ajụ blocks e wuru dịka iwu ochie si dị.

## Mmejọ a na-emekarị

- **…Node ochie m ka na-arụ ọrụ, ya mere ihe niile dị mma.…** Maka NU7 naanị, ZIP 259 wepụrụ iwu a na-emebu nke na-eme ka ngwanrọ tupu upgrade mechie onwe ya tupu oge mmalite. Zebra 6.x ma ọ bụ node `zcashd` nwere ike ịnọ n’ịntanetị n’okpuru iwu ochie ma jiri nwayọ pụọ na chain n’ezie. Lelee na node gị na-egosi ịdị elu karịrị 3,543,405 ma kwekọọ na block explorer.
- **…Block ngwa ngwa pụtara na a na-ebipụta ZEC karịa.…** Mba. Onyinye kwa block dara ruo otu ụzọ n’ime atọ, ya mere ego a na-ewepụta kwa ụbọchị agbanwebeghị.
- **…A ga-ere 60% nke ugwo ọkụ ruo mgbe ebighị ebi.…** Mba. A na-ewepụ ha ma mesịa nyeghachi ha ndị na-egwụputa site na NSM; oke mkpokọta ego agbanwebeghị.
- **…Ndị ọrụ Sprout naanị ka mgbanwe v4 metụtara.…** E-akpa ego ma ọ bụ script ọ bụla ka na-emepụta Azụmahia v4, tinyere nke transparent-only na nke Sapling, kwụsịrị ịrụ ọrụ. Azụmahia v4 niile na-echere ghọrọ ihe na-abaghị uru mgbe mmalite ruru, naanị ịbịanye aka ọzọ agaghị eme ka ha dị irè.
- **…Ntọala ọnụ ọgụgụ block ka dị otu.…** Ihe ọ bụla a na-atụ n’ọnụ ọgụgụ block (nkwenye, oge ngafe, oge mkpọchi, oge echere) na-agafe ugboro atọ ngwa ngwa n’ezi oge ugbu a.

## Nkọwa okwu

| Okwu | Nkọwa dị mfe |
|---|---|
| Oge e lekwasịrị anya n’etiti block | Oge nkezi dị n’etiti block nke mgbanwe nsogbu na-achọ: sekọnd 25 kemgbe NU7 |
| Onyinye block | ZEC ọhụrụ a na-emepụta na block ọ bụla, nke a na-ekekọrịta n’etiti onye na-egwụputa na usoro ego mmepe |
| Shielded action | Otu nkeji ọrụ shielded n’ime Azụmahia (action Orchard ma ọ bụ Ironwood, ma ọ bụ ntinye ma ọ bụ mmepụta Sapling) |
| Usoro Ịkwagide Network (NSM) | Iwu ndị na-ewepụta akụkụ ugwo n’ime mgbasa ma nyeghachi ya ndị na-egwụputa n’ọdịnihu |
| NSM Value Balance | Mkpokọta ZEC nke ọha na eze, nke e wepụrụ na mgbasa ma na-eche ka e wepụta ya ọzọ |
| Azụmahia ụdị 4 | Usoro Azụmahia sitere na Sapling, nke NU7 mere ka ọ ghara ịdị irè; v5 na v6 ka dị irè |
| NJ alaka consensus | Nọmba na-egosi otu iwu consensus; signatures na-etinye ya na nkwekọrịta, ya mere Azụmahia e binyere aka maka iwu ochie abaghị uru n’okpuru iwu ọhụrụ |

## Ajụjụ a na-ajụkarị

<FaqItem q="Olee mgbe NU7 malitere ịrụ ọrụ?">

Na Mainnet block 3,543,405, na November 6, 2026 n’elekere 02:34 UTC. Testnet malitere tupu nke ahụ, na block 4,465,026, na October 4, 2026.

</FaqItem>

<FaqItem q="Onyinye block gbanwere?">

Kwa block, ee: 0.52083333 ZEC kama 1.5625 ZEC. Kwa ụbọchị, mba: ihe dị ka 1,800 ZEC n’ụzọ ọ bụla.

</FaqItem>

<FaqItem q="Sprout ZEC m apụọla?">

Enweghịzi ike ibugharị ya, n’ihi na imefu Sprout chọrọ Azụmahia v4, ma ndị ahụ abaghịzi uru. Lee [Iweghachite Ego](../using-zcash/recovering-funds) ka ị mata ihe nke a pụtara n’omume.

</FaqItem>

<FaqItem q="Ọ dị m mkpa ịnweta e-akpa ego ọhụrụ?">

Ị chọrọ ụdị e-akpa ego na-akwado NU7. Ibe ZecHub[E-akpa ego](../using-zcash/wallets) na-egosi e-akpa ego ndị kwekọrọ na NU7.

</FaqItem>

<FaqItem q="Olee mgbe iwepụta ugwo ọzọ ga-amalite?">

Na Mainnet block 8,939,664, a na-atụ anya ya n’ihe dị ka February 2031 ma ọ bụrụ na nkezi oge block anọgide na sekọnd 25.

</FaqItem>

<FaqItem q="Gịnị mere NU7 ji hapụ usoro Azụmahia ọhụrụ?">

Ka e-akpa ego na parser ghara ịgabiga mgbanwe nke ugboro abụọ ozugbo usoro v6 nke Ironwood gasịrị; nakwa n’ihi na a na-agbakọ nkewa ugwo kwa block, ya mere ọ dịghị ubi Azụmahia ọhụrụ dị mkpa.

</FaqItem>

## Lelee nghọta gị

1. Gịnị mere ego ZEC a na-ewepụta kwa ụbọchị ji dị otu mgbe NU7 gasịrị?
2. Gịnị na-eme 60% nke ugwo e wepụrụ na mgbasa?
3. Gịnị mere enweghị ike imefu ego Sprout mgbe NU7 gasịrị?
4. Gịnị mere node a na-emelitebeghị ji bụrụ ihe egwu pụrụ iche na upgrade a?

**Azịza:** (1) e belatara onyinye kwa block ruo otu ụzọ n’ime atọ, ebe block bịara ugboro atọ karịa; (2) ha na-abanye na NSM Value Balance, a na-enyekwa ha ndị na-egwụputa ọzọ malite na block 8,939,664; (3) imefu Sprout dị naanị n’usoro v4, nke NU7 mere ka ọ ghara ịdị irè; (4) ZIP 259 wepụrụ mmechi akpaka, ya mere node ochie nwere ike ịnọgide na-arụ ọrụ na chain na-ezighi ezi.

## Akụrụngwa

- [ZIP 259: Mwepụta nke NU7 Network Upgrade](https://zips.z.cash/zip-0259)
- [ZIP 218: Oge e lekwasịrị anya n’etiti block bụ sekọnd 25](https://zips.z.cash/zip-0218)
- [ZIP 235: Wepụ 60% nke Ugwo Azụmahia na Mgbasa](https://zips.z.cash/zip-0235)
- [ZIP 237: Usoro Ịkwagide Network: Iwepụta Ego nke Na-echekwa Halving](https://zips.z.cash/zip-0237)
- [ZIP 2003: Amachibido Azụmahia ụdị 4](https://zips.z.cash/zip-2003)
- [Zebra Ihe ọhụrụ e dere maka release 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash Community Forum: NU7 Usoro oge](https://forum.zcashcommunity.com/t/nu7-timeline/57655)

## Ibe ndị metụtara ya

| Ibe | Ihe mere o ji metụta |
|---|---|
| [Ironwood](./Ironwood.md) | upgrade bu ya ụzọ n’usoro a, nke webatara Azụmahia v6 |
| [Ihe Block nke Sekọnd 25 Na-agbanwe N’Ezie](../research/what-25-second-blocks-actually-change) | nyocha miri emi banyere oge block dị ngwa |
| [Usoro Ịkwagide Network](./Network_Sustainability_Mechanism.md) | otú iwepụ ugwo na iwepụta ya ọzọ NU7 si arụ ọrụ, tinyere ọnụọgụ ndị ahụ |
| [Sprout](./Sprout.md) | pool NU7 e mechiri |
| [Iweghachite Ego](../using-zcash/recovering-funds) | ihe mkpọchi Sprout pụtara nye ego ochie |
| [Azụmahia](../using-zcash/transactions) | oge ngafe na nkwenye mgbe NU7 |

---

---

Usoro: [Ndepụta Network Upgrades](../start-here/network-upgrades) · Nke bu ya ụzọ: [Ironwood](../zcash-tech/ironwood)
