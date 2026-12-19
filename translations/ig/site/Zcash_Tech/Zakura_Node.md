<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zakura_Node.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Peeji"/>
</a>

# Zakura Node

Zakura bụ mmejuputa full node n'efu, nke nwere koodu mepere emepe maka Zcash, nke e wuru ka ọ nwee ike ịrụ ọrụ n'ọ̀tụ̀tụ̀ buru ibu. E si na [Zebra](/zcash-tech/zebra-full-node) kewapụ ya, ma **Valar Group** na **Project Tachyon** jikọrọ aka mepụta ya. Zakura na-eme ka mmekọrịta na chain dị ngwa nke ukwuu, na-enye ohere iwepụ block ndị ochie n'ime ya, ma nwee oyi akwa ndakọrịta maka ngwá ọrụ `zcashd` ochie. E wepụtara ụdị 1.0.0 na Julaị 15, 2026, ụdị 1.7.0 (Ọktoba 22, 2026) gbakwụnyekwara nkwado NU7. A na-ewepụta ụdị ọhụrụ ugboro ugboro, ya mere lelee [Zakura ụdị ndị e wepụtara](https://github.com/zakura-core/zakura/releases) ka ị hụ nke kacha ọhụrụ. Kemgbe ahụ, a na-ewepụta ụdị ọhụrụ ngwa ngwa: ụdị 1.7.0 (Ọktoba 22, 2026) mere ka NU7 rụọ ọrụ na Mainnet, ụdị usoro 1.8 sochikwara na Nọvemba.

---

## TL;DR

- Zakura bụ full node Zcash e ji Rust dee, e si na Zebra kewapụ ya, ọ dakọkwara na ya n'ihe gbasara consensus.
- NU7 malitere ịrụ ọrụ na Nọvemba 6, 2026. Node Mainnet chọrọ Zakura 1.7.0 ma ọ bụ nke ka ọhụrụ, ma ọ bụ Zebra 7.0.0 ma ọ bụ nke ka ọhụrụ.
- Iwepụ block ndị ochie n'ime node na snapshots e bipụtara na-ebelata ohere diski a na-eji na oge mmekọrịta, dị ka ọnụ ọgụgụ ọrụ ahụ si dị.
- Ụdị ndakọrịta nhọrọ na-eme ka interface RPC ochie nke zcashd rụọ ọrụ dịka ọ dị na mbụ.
- Ụzọ mbufe P2P nnwale na-anọghị n'ọrụ na mbụ, ọ kabeghịkwa nke a pụrụ iji n'ọrụ mmepụta.

---

## Gịnị bụ Zakura?

Zakura bụ full node Zcash e mere site na mmalite ka o nwee ike ịrụ ọrụ n'ọ̀tụ̀tụ̀ buru ibu ma dị njikere maka ojiji n'ezie. Ọ bụ ezie na ọ dakọtara na Zebra n'ihe gbasara consensus — nke pụtara na ọ na-enyocha ma na-agbaso otu iwu protocol Zcash ahụ — Zakura na-eweta nnukwu mmezi n'ọrụ injinia, nke e mere iji mee ka ịrụ full node Zcash dịrị mfe karị.

Ọrụ a bụ mbọ jikọrọ ọnụ n'etiti **Project Tachyon** (nke Sean Bowe na-edu, otu n'ime ndị injinia cryptography mbụ nke Zcash) na **Valar Group** (nke Dev Ojha na-edu). Ha abụọ na-elekwasị anya na mmezi protocol Zcash nke ọgbọ na-abịa, Zakura bụkwa node ntụaka maka ọrụ ahụ.

---

## Akụkụ Ndị Dị Mkpa

### Mmekọrịta Chain Dị Ngwa Ugboro 5

Zakura na-eme ka mmekọrịta blockchain dị ngwa ihe dị ka ugboro 5 ma e jiri ya tụnyere Zebra. Nke a na-eme ka ọ dịrị ndị na-arụ ọrụ node mfe nke ukwuu ịmalite ya ngwa ngwa ma ọ bụ nwetaghachi ya mgbe ọrụ kwụsịrị.

### Iji Snapshot Malite

Zakura na-ebipụta snapshots chain ndị e wubere tupu oge eruo, nke na-ebelata oge mmekọrịta mbụ. Oge ndị dị n'okpuru bụ ọnụ ọgụgụ ọrụ ahụ n'onwe ya nyere:

| Ụzọ Bootstrap | Oge |
|-----------------|------|
| Snapshot Archive | ~37 nkeji |
| Snapshot e wepụrụ block ochie na ya | **N'okpuru nkeji 2** |
| Zebra (mmekọrịta zuru ezu) | ~20 awa |

Snapshots e wepụrụ block ochie na ha dị ihe dị ka **11 GB**, nke na-eme ka ịmalite node dị ngwa ugboro **680** ma e jiri ya tụnyere ịmekọrịta site na mmalite.

### Iwepụ Block Ochie n'ime Node

Zakura na-akwado iwepụ block ochie a pụrụ ịhazi, nke na-enye ndị na-arụ ọrụ node ohere ịkọwa ole akụkọ chain ha ga-edebe. Nke a na-eme ka o kwe omume ịrụ full node na akụrụngwa nwere ebe nchekwa pere mpe — nke bara uru nye ndị na-akwado validators, ndị mmepe, na ndị na-enye akụrụngwa na-achọghị chain akụkọ ihe mere eme niile.

### Ụdị Ndakọrịta RPC zcashd

Zakura nwere ụdị ndakọrịta nke na-eme ka interface JSON-RPC ochie nke `zcashd` rụọ ọrụ dịka ọ dị na mbụ. E-akpa ego, exchanges, na njikọ ndị ọzọ dị adị nke na-adabere na RPC nke `zcashd` nwere ike ịgbanwe gaa na Zakura n'achọghị mgbanwe koodu.

### Oyi akwa Mbufe P2P Nnwale

Zakura na-abịa na oyi akwa mbufe peer-to-peer nke ọgbọ ọhụrụ, nke **anaghị arụ ọrụ na ndabara** ugbu a. Mgbe agbanyere ya, ebumnuche ya bụ:

- Ibufe block n'ofe netwọk n'ime oge kacha njọ na-erughị 500ms
- Ịchịkọta mempool ka e wee nwee ike izipu azụmahịa nke ọma karịa

README dọrọ aka ná ntị na oyi akwa a nwere ihe egwu a ma ama nke ịkwụsị ọrụ site na mwakpo, ọ kabeghịkwa nke a pụrụ iji n'ọrụ mmepụta. Na ụdị 1.7.0, ọ gbanwere gaa na mbufe Zakura nke QUIC nwe, (`zakura-quic`), ebe ụdị ndị gara aga na-ejikọ na ya naanị site na protocol Zcash ochie.

Oyi akwa a na-enye ngosipụta mbụ nke mmezi netwọk Zcash ga-abịa n'ọdịnihu, nke a na-arụpụta n'okpuru Project Tachyon.

### NU7 na Ironwood

Zakura dakọtara na Ironwood (NU6.3), nke malitere ịrụ ọrụ na mainnet na Julaị 28, 2026. Ụdị 1.7.0, nke e wepụtara na Ọktoba 22, 2026, na-eme ka NU7 rụọ ọrụ na mainnet na block 3,543,405. Dị ka ihe e dere n'ime nkọwa ụdị ọhụrụ si kwuo, ụdị ochie na-akwụsị ọrụ tupu NU7, zcashd-compat sidecar ochie akwụsịkwa ịgbaso chain mgbe NU7 malitere ịrụ ọrụ. Oge ikpeazụ a ga-akwado ụdị gara aga na Mainnet bụ na block 3,640,098, nke a na-atụ anya na ọ ga-eru na Disemba 4, 2026 (UTC).

#### Ịkwalite gaa na 1.7.0

Nkọwa ụdị ọhụrụ depụtara mgbanwe ndị nwere ike igbochi node ịmalite. Lelee ha tupu ịkwalite:

- `nat_traversal = true` na `qlog_dir` n'okpuru `[network.zakura]` na-eme ka ịmalite ghara ime nke ọma ugbu a. Tọọ `nat_traversal` ka ọ bụrụ false ma ọ bụ wepụ ya.
- E wepụrụ `tracing.endpoint_addr`. Tọọ `tracing.filter` tupu ịmalite kama.
- A naghị anabata oge e dere n'izu, ọnwa ma ọ bụ afọ. Dee ha n'ụbọchị ma ọ bụ n'ogo dị mkpụmkpụ karịa.
- A naghị anabata TOML arrays e ji mee ihe dị ka ngalaba nhazi, dịka `rpc = []`.
- A gbanwere ebe ndekọ si `iroh` gaa na `zakura_quic`, ya mere melite ihe nzacha tracing.
- Ebe nchekwa data e wepụrụ block ochie na ya anaghịzi edebe indeks Adreesị akpa ego Oha na nke ndị zitere. Ajụjụ gbasara ego Adreesị akpa ego, UTXO na akụkọ ihe mere eme ga-eweghachite njehie doro anya na-ekwu na data ahụ adịghị. A na-eme nkwalite ebe nchekwa data ahụ n'otu ebe, binary ndị ochie enweghịkwa ike imepe ọnọdụ e kwalitere.

Isi mmalite: [Zakura nkọwa ụdị 1.7.0](https://github.com/zakura-core/zakura/releases/tag/v1.7.0).

---

## Zakura Common: Cryptography E-akpa Ego Dị Ngwa Karị

N'ọnwa Ọgọst 2026, otu Zakura wepụtara Zakura Common, usoro forks dị ngwa nke ọbá akwụkwọ cryptography ndị e-akpa ego na node Zcash na-adabere na ha. Zakura gbanwere gaa na stack ọhụrụ ahụ na ụdị 1.3.0, Vizor Wallet sokwa n'ime e-akpa ego mbụ jikọtara ya.

![Private Zcash payment: zk-SNARK verification 4 to 8 times faster, transaction building from over 3 seconds to under 200 ms, proof generation over 14 times faster on mobile, hashing 21 times faster, trial decryption 1.5 times faster, and open source libraries that need no protocol upgrade](/content-images/zakuracommonspeedups.webp)

Dị ka ule ọsọ nke Zakura n'onwe ya si gosi:

| Ọrụ | Mmụba ọsọ |
|--|--|
| Ịmepụta proof na ekwentị | karịa ugboro 14 (kọmputa: karịa ugboro 5) |
| Ịmepụta hash Sinsemilla | karịa ugboro 21 |
| Nyocha zk-SNARK | ugboro 4–8 |
| Nkọwa data nnwale | karịa ugboro 1.5 |

Maka ndị ọrụ, mgbanwe kacha pụta ìhè bụ oge ichere. Ịrụ azụmahịa nzuzo na-ewebu e-akpa ego ihe karịrị sekọnd 3. Site na Zakura Common, n'ọtụtụ ọnọdụ ọ nwere ike iwe ihe na-erughị 200 ms. Nke a bụ oge ngwaọrụ gị na-eji akwadebe azụmahịa ahụ, ọ bụghị oge netwọk chọrọ iji kwado ya.


---

## Mmekọrịta Zakura na Node Zcash Ndị Ọzọ

Ntụnyere dị n'okpuru na-agbaso nkọwa node nke ọrụ Zakura nyere n'onwe ya.

| | zcashd | Zebra | Zakura |
|--|--------|-------|--------|
| Asụsụ | C++ (e kewapụrụ ya na Bitcoin) | Rust | Rust (e kewapụrụ ya na Zebra) |
| Ọnọdụ | Akwụsịla iji ya | Na-arụ ọrụ | Na-arụ ọrụ (v1.0.0 Julaị 2026; v1.8.8 Nọvemba 2026) |
| Ọsọ mmekọrịta | Ọsọ ntọala | Ntụaka | Ọ fọrọ nke nta ka ọ dị ngwa ugboro 5 (ọnụ ọgụgụ ọrụ ahụ) |
| Iwepụ block ochie n'ime node | Mba | Mba | Ee |
| Iji snapshot malite | Mba | Mba | Ee (erughị nkeji 2) |
| P2P nnwale | Mba | Mba | Ee (a ga-ahọrọ ịgbanye ya) |

---

## Iji Malite

Nhọrọ nbudata, snapshots, na akwụkwọ nhazi dị na:

- **Ntuziaka nbudata na nhazi:** [zakura.com/download](https://zakura.com/download/)
- **Snapshots chain:** [zakura.com/snapshots](https://zakura.com/snapshots/)
- **Koodu isi mmalite:** [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- **Nkọwa ụdị ndị e wepụtara:** [github.com/zakura-core/zakura/releases](https://github.com/zakura-core/zakura/releases)

### Inye E-akpa Ego Dịfèfe Ọrụ

Zakura abụghị sava e-akpa ego dịfèfe ọrụ. Ọ naghị emejuputa `CompactTxStreamer`, protocol gRPC nke e-akpa ego dịfèfe ọrụ dịka Zodl (nke a na-akpọbu Zashi) na-eji, ya mere e-akpa ego enweghị ike ijikọ na `zakurad` ozugbo. Iji nye e-akpa ego dịfèfe ọrụ ọrụ, mee ka otu n'ime ndị a na-arụ ọrụ n'ihu ya:

- [Zaino](/zcash-tech/zaino) (nke a họọrọ)
- [lightwalletd](/zcash-tech/lightwallet-nodes)
- [Ztreamer](https://github.com/zcashlabs/ztreamer), onye na-edepụta Zcash Labs na sava e-akpa ego dịfèfe ọrụ, nke na-agụ data chain site na node Zakura, nke e tinyere n'ime usoro nke ya ma ọ bụ nke dịpụrụ adịpụ nke na-eji JSON-RPC

gRPC indexer nke Zakura n'onwe ya (`indexer_listen_addr` dị na ngalaba `[rpc]`, nke anaghị arụ ọrụ na ndabara) bụ interface dị iche: iyi block, mempool na chain-tip maka sọftụwia a tụkwasịrị obi nke gị onwe gị na-arụ, ọ bụghị protocol e-akpa ego dịfèfe ọrụ. A na-ahapụ naanị iji plaintext na loopback, Adreesị ọ bụla ọzọ chọkwara mutual TLS ([ntụaka nhazi](https://github.com/zakura-core/zakura/blob/v1.8.7/crates/zakura-rpc/src/config/rpc.rs)).

### Tupu Ịrụ Ọrụ Ya

Ihe ole na ole sitere na nkọwa ụdị 1.8 nwere ike iju ndị na-arụ ọrụ anya:

- **Ụdị ndị e wepụtara na-agwụ.** Ụdị Zakura ọ bụla nwere ogo ngwụcha nkwado, node Mainnet na-arụ ụdị ahụ akwụsịkwa ọrụ na block ahụ. Ụdị 1.8.x bụ …A ga-akwado ya na Mainnet ruo block 3,643,309, ihe dị ka Disemba 3, 2026…, e nyekwa ịdọ aka ná ntị maka ịkwalite ihe dị ka ụbọchị atọ tupu mgbe ahụ ([v1.8.8](https://github.com/zakura-core/zakura/releases/tag/v1.8.8)). Lelee ụdị ọhụrụ tupu ụbọchị ahụ, e tinyekwala ụdị ochie kpọmkwem n'ime scripts ma ọ bụ ndebiri ntinye ọrụ ma i nweghị atụmatụ imelite ya.
- **Achọrọ CPU x86-64 kemgbe ụdị 1.8.0.** Binary ndị e wepụtara na onyonyo Docker na-eji ntụziaka BMI2/ADX, nke pụtara na a chọrọ Intel Broadwell, AMD Zen ma ọ bụ nke ka ọhụrụ. Na CPU ochie, `zakurad` na-akwụsị ọrụ mgbe ọ na-amalite, na-egosikwa njehie na-akọ aha extensions ndị na-adịghị. Jiri `--features portable` wuo ya site na koodu isi mmalite ka ọ rụọ ọrụ na igwe ndị ahụ ([v1.8.0](https://github.com/zakura-core/zakura/releases/tag/v1.8.0)).
- **Nhazi ochie e mepụtara na P2P nke ala.** `zakurad generate` na-edebu `peer_memory_budget_bytes = 8589934592` (8 GiB). Kemgbe ụdị 1.8.3, nke a na-enye ohere ijikọ ihe dị ka ọkara ọnụ ọgụgụ njikọ P2P nke ala, 4 GiB ma ọ bụ ihe na-erughị ya agaghịkwa ekwe ka node na-eji P2P nke ala malite. Welie `[network.zakura] peer_memory_budget_bytes` ruo opekata mpe 15 GiB, ma ọ bụ hichapụ ahịrị ahụ ka o jiri ndabara ọhụrụ nke 15 GiB ([v1.8.3](https://github.com/zakura-core/zakura/releases/tag/v1.8.3)).
- **Ebufela ngwá ọrụ ọnọdụ n'ime `zakurad`.** Kemgbe ụdị 1.8.3, anaghịzi ebufe binary `zakura-prune-state` na `zakura-rollback-state` ndị kwụụrụ onwe ha, tinyere ndị dị na Docker. Jiri `zakurad prune-state` na `zakurad rollback-state` kama. Ha na-anabata otu arụmụka ahụ, ma ha na-ebunye `zakura.toml`, ya mere nye `--cache-dir` ka ha jiri otu ndekọ ọnọdụ kpọmkwem.

---

## Peeji Ndị Njikọ

- [Zebra Full Node](Zebra_Full_Node.md) — full node Zcash nke e si na ya kewapụ Zakura
- [Zaino Indexer](Zaino.md) — indexer sitere na Rust nke na-agụ data chain site na validator Zebra
- [Full Nodes](/zcash-tech/full-nodes) — nchịkọta nhọrọ full node Zcash
- [Lightwallet Nodes](Lightwallet_Nodes.md) — nhọrọ ndị ọzọ maka ndị ahịa dịfèfe ọrụ

## Akụrụngwa

- [Ewebata Zakura — ọkwa ọkwa](https://zakura.com/announcements/introducing-zakura/)
- [Zakura GitHub](https://github.com/zakura-core/zakura)
- [Zakura Weebụsaịtị](https://zakura.com/)
- [Zakura na X/Twitter](https://x.com/ZakuraZcash)
- [Project Tachyon](https://electriccoin.co/blog/)
- [Zakura Ọkwa Common](https://zakura.com/announcements/zakura-common/)
