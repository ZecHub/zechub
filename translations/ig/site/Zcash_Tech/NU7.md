<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# NU7

NU7 malitere ịrụ ọrụ na Zcash Mainnet na block 3,543,405 na November 6, 2026 (02:34 UTC; mgbede November 5 n’oge mpaghara US), ma ọ ka na-arụ ọrụ kemgbe ahụ.

> **Ndekọ akụkọ ihe mere eme.** Ibe a na-akọwa NU7 dịka ọ dị mgbe ọ malitere ịrụ ọrụ na November 6, 2026. network upgrade ndị sochirinụ nwere ike gbanweela iwu ndị a. Maka ọnọdụ dị ugbu a, lee [Network Upgrades](/start-here/network-upgrades).

NU7 bụ Zcash [network upgrade](../start-here/network-upgrades), nke [ZIP 259](https://zips.z.cash/zip-0259) tinyere. O belatara oge dị n'etiti block site na sekọnd 75 ruo sekọnd 25, kpachiri ọnụ ọgụgụ shielded actions nwere ike ịdị n’otu block, malite iwepụ 60% nke ugwo azụmahia na mgbasa ka e wee nye ha ọzọ ndị na-egwụputa n’ọdịnihu, meekwa ka azụmahia ụdị 4 ghara ịdị irè, nke mechiri pool ochie Sprout. Ọ wetaaghị usoro azụmahia ọhụrụ. Nọmba ngalaba consensus ya bụ `0x77190ad9`.

## N’ileba anya ngwa ngwa

| | |
|---|---|
| **Malitere ịrụ ọrụ** | Mainnet block 3,543,405, November 6, 2026, 02:34 UTC. Testnet: block 4,465,026, October 4, 2026 |
| **Onye tinyere ya** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **Nọmba ngalaba consensus** | 77190ad9 |
| **Mgbanwe ndị bụ isi** | block sekọnd 25 ([ZIP 218](https://zips.z.cash/zip-0218)), oke shielded actions, Network Sustainability Mechanism ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), machibidoro azụmahia ụdị 4 ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Ụgwọ enyemaka block** | 0.52083333 ZEC kwa block, belatara site na 1.5625. A ka na-ewepụta ihe dị ka 1,800 ZEC kwa ụbọchị |
| **Ugwo** | 60% nke ugwo block ọ bụla na-apụ na mgbasa, a na-enye ndị na-egwụputa ya ọzọ malite na block 8,939,664 (atụmatụ bụ ihe dị ka February 2031) |
| **Sprout** | Enweghị ike imefu ya, n’ihi na ọ bụ naanị azụmahia ụdị 4 nwere ike imefu ya |
| **Software** | Zebra 7.0.0 ma ọ bụ nke ọhụrụ. Enweghị mwepụta zcashd nwere nkwado NU7 |

## Ihe mere o ji dị mkpa

Tupu NU7, ị na-eche sekọnd 75 na nkezi maka nkwenye mbụ, nke na-adị nwayọ maka ebe a na-akwụ ụgwọ n’ụlọ ahịa, nkwụnye ego na exchange ma ọ bụ Mgbawe cross-chain. NU7 belatara oge ahụ ruo ihe dị ka sekọnd 25 n’ejighị ebipụta ZEC ọzọ: e belatara ụgwọ ọrụ kwa block ruo otu ụzọ n’ime atọ, ya mere ihe a na-ewepụta kwa ụbọchị ka bụ otu. Ọ bụkwa upgrade mbụ gbakwunyere usoro e mere iji kwụọ ụgwọ nchekwa network mgbe ụgwọ ọrụ block belatara.

Ọ bụrụ na ị ka na-amụta gbasara Zcash, malite na [Gịnị bụ ZEC na Zcash](../start-here/what-is-zec-and-zcash) na [Shielded Pools](../using-zcash/shielded-pools), laghachikwa ebe a ma emechaa.

## Ihe atụ anya nke uche

Chee na chain bụ ụzọ ụgbọ oloko. Tupu NU7, ụgbọ oloko na-apụ kwa sekọnd 75 ma nwee ike ibu ndị njem ruru ihe ga-adaba na 2 MB. NU7 na-eme ka ụgbọ oloko na-apụ kwa sekọnd 25, na-akwụ onye ọkwọ ụgbọ oloko ọ bụla otu ụzọ n’ime atọ nke ụgwọ ochie ka mkpokọta kwa ụbọchị bụrụ otu, tinyekwa oke n’ọnụ ọgụgụ ndị njem kacha buru ibu (shielded actions) nwere ike ịbanye n’otu ụgbọ oloko, ka oge nyocha ụgbọ oloko ọ bụla ghara ịdị ogologo gabiga ókè.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## Ihe NU7 gbanwere

### Oge a tụrụ anya n’etiti block bụ sekọnd 25 (ZIP 218)

- Ndozigharị ihe isi ike ugbu a na-achọ otu block kwa **sekọnd 25** kama 75, ya mere block na-abịa ugboro atọ karịa.
- E kewara ụgwọ enyemaka block ụzọ atọ: **0.52083333 ZEC** kwa block n’oge halving dị ugbu a (ọ bụ 1.5625 ZEC). Ihe a na-ewepụta kwa ụbọchị ka dị ihe dị ka 1,800 ZEC (block 3,456 kwa ụbọchị kama 1,152).
- Halving ka na-eme kwa afọ anọ. N’ihi na block na-abịa ngwa ngwa, halving na-esote kwagara na block **6,132,390**, atụmatụ bụ n’ihe dị ka ngwụcha November 2028 ma ọ bụrụ na oge dị n’etiti block bụ sekọnd 25 (ZIP 259).
- Oge e ji gbakọọ nkezi ihe isi ike toro site na block 17 ruo **block 102**, ya mere ndozigharị ahụ ka na-elekwa anya n’otu ogologo oge ahụ.
- Oge ngafe azụmahia ndabara toro site na block 40 ruo **block 120**, nke na-eme ka ọ bụrụ ihe dị ka nkeji 50.

### Oke shielded actions (ZIP 218)

Block ọ bụla nwerezi mmefu ego a na-ekekọrịta na oke dị iche iche maka pool ọ bụla:

| Oke | Kwa block |
|---|---|
| Shielded actions niile n’ofe pool | 330 |
| Actions Orchard | 330 |
| Actions Ironwood | 330 |
| Ihe ntinye + ihe mmepụta Sapling | 300 |
| Sprout JoinSplits | Anaghị ekwe |

Tupu NU7, block 2 MB zuru ezu nwere ike iburu ihe dị ka actions Orchard 617 ma ọ bụ actions Ironwood, ma ọ bụ ihe mmepụta Sapling dị ihe dị ka 2,107, n’enweghị oke maka pool nke ọ bụla. ZIP 218 setịpụrụ oke ọhụrụ ndị a ka, ọbụna na block dị okpukpu atọ, ọnọdụ kachasị njọ maka node na maka syncing e-akpa ego dị ala karịa ka ọ dị na mbụ (dịka ọmụmaatụ, bandwidth shielded sync kachasị elu maka light client na-agbada site n’ihe dị ka 271 ruo 169 MB kwa ụbọchị), ebe throughput Orchard-protocol na-abawanye karịa okpukpu abụọ (ihe dị ka azụmahia 2.9 ruo 6.6 kwa sekọnd maka azụmahia nwere actions 2).

### Network Sustainability Mechanism (ZIP 235 + ZIP 237)

- **Iwepụ ugwo (ZIP 235):** A na-ewepụ 60% nke ugwo azụmahia dị na block ọ bụla na mgbasa; 40% ndị ọzọ na-agara onye na-egwụputa dịka ọ dị na mbụ. N’adịghị ka ọkụ ọkụ ego, a na-edekọ ZEC e wepụrụ ka e wee nye ya ọzọ ma emechaa.
- **Inyegharị (ZIP 237):** A na-edobe ZEC e wepụrụ na ọnọdụ consensus ọha nke a na-akpọ NSM Value Balance. E tinyere ego mbụ ya na NU7 site n’ihe ndị na-egwụputa hapụrụ ha n’oge gara aga n’enweghị ndị were ha. Malite na block **8,939,664** (atụmatụ bụ ihe dị ka February 2031), block ọ bụla na-enye akụkụ a kapịrị ọnụ nke ngụkọta ahụ, tinyere usoro halving nkịtị.
- Oke ngụkọta ego agaghị abawanye. Mgbe ngụkọta ahụ ruru efu, ihe a na-ewepụta ga-abụ otu usoro halving ochie ahụ kpọmkwem.
- NU7 etinyeghị [ZIP 233](https://zips.z.cash/zip-0233) (iwepụ ego nke ndị ọrụ họọrọ n’onwe ha) ma ọ bụ [ZIP 234](https://zips.z.cash/zip-0234) (iji usoro na-arịgo nwayọ dochie halving). Ntuli aka ndị ji mkpụrụ ego họọrọ atụmatụ na-echekwa halving na ZIP 237.
- Nọmba ndị ahụ (ego mmalite 368.58 ZEC, akụkụ a na-enyeghachi kwa block, ihe mere o ji malite na block 8,939,664) dị na ibe [Network Sustainability Mechanism](./Network_Sustainability_Mechanism.md).

### Machibido azụmahia ụdị 4 (ZIP 2003)

- Malite na NU7, azụmahia ụdị 4 niile adịghịzi irè: ọ bụghị naanị nnyefe Sprout, kamakwa azụmahia nke transparent naanị na nke Sapling e wuru n’usoro v4. Azụmahia ụdị 5 (NU5) na ụdị 6 ([Ironwood](../zcash-tech/ironwood)) agbanwebeghị.
- Nnyefe Sprout dị naanị n’usoro v4, ya mere enweghịzi ike imefu pool [Sprout](../zcash-tech/sprout). Lee [Iweghachite Ego](../using-zcash/recovering-funds).

### Ihe ndị nta

- Ndozigharị iwu ego mmepe ka usoro ego dị iche iche wee rụọ ọrụ na block sekọnd 25 ([ZIP 207](https://zips.z.cash/zip-0207) Revision 2, [ZIP 214](https://zips.z.cash/zip-0214) Revision 3), yana mmelite na ndepụta adreesị akpa ego maka ego ndị ahụ ([ZIP 2008](https://zips.z.cash/zip-2008)).
- NU7 node na-ekwupụta ụdị protocol network **170190** na Mainnet ma kwụsị njikọ ndị peer ochie mgbe upgrade malitere ịrụ ọrụ.

## Ihe NU7 emeghị

- **Ọ dịghị usoro azụmahia ọhụrụ.** NU7 kpachapụrụ anya zere mgbanwe ọzọ maka e-akpa ego na parser ozugbo Ironwood webatara azụmahia v6.
- **Ọ dịghị mgbanwe n’oke ngụkọta ego ma ọ bụ usoro halving afọ anọ.**
- **Ọ dịghị mgbanwe n’oge ntozu coinbase.** Mkpụrụ ego ndị a gwupụtara ka ga-echere block 100 tupu e nwee ike imefu ha (ugbu a ihe dị ka nkeji 42 kama ihe dị ka awa 2).
- **Ọ dịghị pool shielded ọhụrụ.** Ironwood (NU6.3) ka bụ pool kachasị ọhụrụ; Orchard ka bụ nke a na-eji emefu naanị, dịka o si dị kemgbe Ironwood.

## Ihe otu ọ bụla kwesịrị ime

- **Ndị na-arụ node:** jiri [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) ma ọ bụ nke ọhụrụ. Zebra 7 na-agbanwe nchekwa data ya site n'ụdị v28 gaa na v29 mgbe mbụ e bidoro ya, Zebra 6.x enweghịkwa ike ịgụ v29, ya mere detuo `state/v28` tupu i kwalite. `zcashd` enweghị mwepụta NU7 (mwepụta ọhụrụ ya bụ 6.20.0, nke e wepụtara na June 2026); akwụkwọ Zebra nwere ntuziaka ịkwaga API [zcashd](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) na-egosi RPC `zcashd` ọ bụla na Zebra, [Zallet](../zcash-tech/zallet) ma ọ bụ ihe dochiri ya. Lee [Full Nodes](../zcash-tech/full-nodes) na ntuziaka [Hardened Zebra](../guides/hardened-zebrad).
- **Ndị ji e-akpa ego:** kwụsị imepụta azụmahịa v4, jiri oge ngafe ndabara nke block 120, debe omimi anchor nke block 3 (nke bụ ihe dị ka nkeji 1.25 ugbu a), ma rube isi na oke omume kwa block. Agaghị enwe ike ịgụpụta azụmahịa nke n'onwe ya gafere oke.
- **Ndị ji hardware wallet:** ngwaọrụ na-abịanye aka kwesịkwara ịkwado NU7, ọ bụghị naanị ngwa ekwentị ma ọ bụ kọmputa. Keystone enweghị ike ịbanye azụmahịa Zcash mgbe arụnyere ya ruo mgbe e wepụtara firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 November 2026); lee ntuziaka [Keystone](../guides/keystone-zashi).
- **Exchanges na ọrụ ịkwụ ụgwọ:** nkwenye na-ewezi sekọnd 25, ya mere otu ọnụ ọgụgụ nkwenye ahụ na-ekpuchi naanị otu ụzọ n'ụzọ atọ nke oge gara aga. Legharịa ọnụ ọgụgụ nkwenye maka nkwụnye ego anya dabere n'oge na nchekwa unu chọrọ n'ezie, kama idebe ọnụ ọgụgụ ochie n'ihi àgwà.
- **Ndị na-egwụputa na pool:** sọftụwia ịgwụputa na ndebiri ga-eji onyinye ọhụrụ, nkewa ugwo na oke omume; a na-ajụ block ndị e wulitere site n'iwu ochie.

## Mmejọ a na-emekarị

- **…Node ochie m ka na-arụ ọrụ, ya mere ihe niile dị mma.…** Maka NU7 naanị, ZIP 259 wepụrụ iwu a na-emebu nke na-eme ka software tupu upgrade mechie onwe ya tupu upgrade amalite. Zebra 6.x ma ọ bụ node `zcashd` nwere ike ịnọ online n’okpuru iwu ochie, jiri nwayọ pụọ na chain n’ezie. Lelee na node gị na-akọ ịdị elu karịrị 3,543,405 nakwa na ọ dabara na ihe blockchain explorer na-egosi.
- **…Block ngwa ngwa pụtara na a na-ebipụta ZEC ọzọ.…** Mba. E wedara ụgwọ enyemaka kwa block ruo otu ụzọ n’ime atọ, ya mere ihe a na-ewepụta kwa ụbọchị agbanwebeghị.
- **…A na-akpọ 60% nke ugwo ọkụ ruo mgbe ebighị ebi.…** Mba. A na-ewepụ ha, emesịa NSM enyeghachi ha ndị na-egwụputa; oke ngụkọta ego agbanwebeghị.
- **…Naanị ndị ọrụ Sprout ka mgbanwe v4 metụtara.…** E-akpa ego ma ọ bụ script ọ bụla ka na-emepụta azụmahia v4, gụnyere nke transparent naanị na nke Sapling, kwụsịrị ịrụ ọrụ. Azụmahia v4 ndị na-echere ghọrọ ndị na-adịghị irè mgbe upgrade malitere, itinye signature ọzọ naanị ya agaghị eme ka ha dị irè.
- **…Ntọala ndị a na-agụ n’ọnụ ọgụgụ block ka na-adị otu.…** Ihe ọ bụla a tụrụ n’ọnụọgụ block (nkwenye, oge ngafe, oge mkpọchi, oge ichere) na-agafe ugboro atọ ngwa ngwa n’oge n’ezie.

## Nkọwa okwu

| Okwu | Ihe ọ pụtara n’asụsụ dị mfe |
|---|---|
| Oge a tụrụ anya n’etiti block | Nkezi oge dị n’etiti block nke ndozigharị ihe isi ike na-achọ: sekọnd 25 kemgbe NU7 |
| Ụgwọ enyemaka block | ZEC ọhụrụ e kere na block ọ bụla, nke a na-ekekọrịta n’etiti onye na-egwụputa na usoro ego mmepe |
| Shielded action | Otu akụkụ ọrụ shielded n’ime azụmahia (action Orchard ma ọ bụ Ironwood, ma ọ bụ ihe ntinye ma ọ bụ mmepụta Sapling) |
| Network Sustainability Mechanism (NSM) | Iwu na-ewepụ akụkụ ụfọdụ nke ugwo na mgbasa ma nye ha ndị na-egwụputa n’ọdịnihu ọzọ |
| NSM Value Balance | Ngụkọta ọha na-arị elu nke ZEC e wepụrụ na mgbasa, na-eche ka e nyeghachi ha |
| Azụmahia ụdị 4 | Usoro azụmahia sitere na Sapling, nke NU7 mere ka ọ ghara ịdị irè; v5 na v6 ka dị irè |
| Nọmba ngalaba consensus | Nọmba na-akọwapụta otu iwu consensus; signatures na-etinye ya n’ime ihe ha kwadoro, ya mere azụmahia e tinyere signature maka iwu ochie agaghị adị irè n’okpuru iwu ọhụrụ |

## Ajụjụ ndị a na-ajụkarị

<FaqItem q="Olee mgbe NU7 malitere ịrụ ọrụ?">

Na Mainnet block 3,543,405 na November 6, 2026 n’elekere 02:34 UTC. Testnet malitere ịrụ ọrụ tupu ya, na block 4,465,026 na October 4, 2026.

</FaqItem>

<FaqItem q="Ụgwọ ọrụ block gbanwere?">

Kwa block, ee: 0.52083333 ZEC kama 1.5625 ZEC. Kwa ụbọchị, mba: ihe dị ka 1,800 ZEC ka dị otu n’ụzọ abụọ ahụ.

</FaqItem>

<FaqItem q="Sprout ZEC m apụla?">

Enweghịzi ike ibugharị ya, n’ihi na mmefu Sprout chọrọ azụmahia v4, nke na-adịghịzi irè. Lee [Iweghachite Ego](../using-zcash/recovering-funds) ka ị mata ihe nke a pụtara n’omume.

</FaqItem>

<FaqItem q="Achọrọ m e-akpa ego ọhụrụ?">

Ị chọrọ ụdị e-akpa ego na-akwado NU7. Ibe ZecHub[E-akpa ego](../using-zcash/wallets) na-egosi e-akpa ego ndị NU7 dakọtara.

</FaqItem>

<FaqItem q="Olee mgbe inyeghachi ugwo ga-amalite?">

Na Mainnet block 8,939,664, nke a na-atụ anya n’ihe dị ka February 2031 ma ọ bụrụ na block na-ewe sekọnd 25 na nkezi.

</FaqItem>

<FaqItem q="Gịnị mere NU7 ji hapụ usoro azụmahia ọhụrụ?">

Ka e-akpa ego na parser ghara ime mgbanwe nke ugboro abụọ ozugbo usoro v6 nke Ironwood gasịrị, nakwa n’ihi na a na-agbakọ nkewa ugwo kwa block, ya mere achọghị ubi azụmahia ọhụrụ.

</FaqItem>

## Nyochaa nghọta gị

1. Gịnị mere ihe a na-ewepụta ZEC kwa ụbọchị ji dị otu mgbe NU7 gasịrị?
2. Gịnị na-eme 60% nke ugwo e wepụrụ na mgbasa?
3. Gịnị mere na enweghị ike imefu ego Sprout mgbe NU7 gasịrị?
4. Gịnị mere node a na-akwalitebeghị ji dị ize ndụ karịsịa na upgrade a?

**Azịza:** (1) e wedara ụgwọ enyemaka kwa block ruo otu ụzọ n’ime atọ ebe block bịara ugboro atọ karịa; (2) ha na-abanye na NSM Value Balance, a na-enyekwa ha ndị na-egwụputa ọzọ malite na block 8,939,664; (3) mmefu Sprout dị naanị n’usoro v4, nke NU7 mere ka ọ ghara ịdị irè; (4) ZIP 259 wepụrụ mmechi akpaaka, ya mere node ochie nwere ike ịga n’ihu na-arụ ọrụ na chain na-ezighi ezi.

## Akụrụngwa

- [ZIP 259: Itinye NU7 Network Upgrade](https://zips.z.cash/zip-0259)
- [ZIP 218: Oge a tụrụ anya n’etiti block bụ sekọnd 25](https://zips.z.cash/zip-0218)
- [ZIP 235: Wepụ 60% nke ugwo azụmahia na mgbasa](https://zips.z.cash/zip-0235)
- [ZIP 237: Network Sustainability Mechanism: Usoro inye ego na-echekwa halving](https://zips.z.cash/zip-0237)
- [ZIP 2003: Machibido azụmahia ụdị 4](https://zips.z.cash/zip-2003)
- [Zebra Ihe ndekọ mwepụta 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash Forum obodo: NU7 Usoro oge](https://forum.zcashcommunity.com/t/nu7-timeline/57655)
- [NU7 bọọdụ readiness](https://cryppit.github.io/nu7-readiness/): e-akpa ego, ọba akwụkwọ, bridges na swaps ndị nwere ike izipu mgbe NU7 gasịrị, site n’ihe akaebe ọha (Cryppit; n’efu, na-enweghị igodo, naanị ọgụgụ)

## Ibe ndị metụtara ya

| Ibe | Ihe mere o ji metụta |
|---|---|
| [Ironwood](./Ironwood.md) | upgrade bu ụzọ n’usoro a, nke webatara azụmahia v6 |
| [Ihe Block Sekọnd 25 Na-agbanwe N’ezie](../research/what-25-second-blocks-actually-change) | ileba anya miri emi n’oge block dị ngwa |
| [Network Sustainability Mechanism](./Network_Sustainability_Mechanism.md) | otu iwepụ ugwo na inyeghachi NU7 si arụ ọrụ, yana nọmba ya |
| [Sprout](./Sprout.md) | pool NU7 mechiri |
| [Iweghachite Ego](../using-zcash/recovering-funds) | ihe nkwụsị Sprout pụtara maka ego ochie |
| [Azụmahia](../using-zcash/transactions) | oge ngafe na nkwenye mgbe NU7 gasịrị |

---

---

Usoro: Ndepụta [Network Upgrades](../start-here/network-upgrades) · Nke bu ụzọ: [Ironwood](../zcash-tech/ironwood)
