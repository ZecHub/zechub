<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zakura_Node.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-ewé"/>
</a>

# Zakura Nódù

Zakura jẹ́ ìmúṣẹ́ Nódù Kíkún orísun-ṣíṣí ọ̀fẹ́ fún Zcash, tí a ṣe fún ìmúgbòòrò. A dá a sílẹ̀ láti inú [Zebra](/zcash-tech/zebra-full-node), a sì ṣe é nípasẹ̀ ìfọwọ́sowọ́pọ̀ láàárín **Valar Group** àti **Project Tachyon**. Zakura ń mú ìṣọ̀kan ṣiṣẹ́ yára lọ́nà tó hàn gbangba, ó ń gé àwọn búlọ́ọ̀kù kúrò ní ìbílẹ̀, ó sì ní ìpele ìbáramu fún àwọn irinṣẹ́ `zcashd` àtijọ́. A ṣe àtẹ̀jáde ẹ̀yà 1.0.0 ní July 15, 2026, ẹ̀yà 1.7.0 (October 22, 2026) sì fi àtìlẹ́yìn NU7 kún un. Àwọn àtẹ̀jáde tuntun máa ń jáde lọ́pọ̀ ìgbà, nítorí náà wo [Zakura àwọn àtẹ̀jáde](https://github.com/zakura-core/zakura/releases) fún èyí tó ṣẹ̀ṣẹ̀ jáde. Àwọn àtẹ̀jáde ti ń yára jáde láti ìgbà náà: 1.7.0 (October 22, 2026) mú NU7 ṣiṣẹ́ lórí Mainnet, ẹ̀yà 1.8 sì tẹ̀ lé e ní November.

---

## Ní Ṣókí

- Zakura jẹ́ Nódù Kíkún Zcash tí a kọ ní Rust, tí a dá sílẹ̀ láti inú Zebra, tí ó sì bá a mu nípa Ìfohùnṣọ̀kan.
- NU7 bẹ̀rẹ̀ sí ṣiṣẹ́ ní November 6, 2026. Àwọn nódù Mainnet nílò Zakura 1.7.0 tàbí èyí tó tẹ̀ lé e, tàbí Zebra 7.0.0 tàbí èyí tó tẹ̀ lé e.
- Gígé àwọn búlọ́ọ̀kù kúrò ní ìbílẹ̀ àti àwọn àwòrán ìpamọ́ tí a tẹ̀ jáde dín ààyè ìpamọ́ àti àkókò ìṣọ̀kan kù, gẹ́gẹ́ bí ìṣirò iṣẹ́ náà.
- Ìpo ìbáramu àṣàyàn kan tún ń ṣe àtúnsẹ̀ ojú-ọ̀nà RPC zcashd àtijọ́.
- Gbigbe P2P àdánwò wà ní pípa ní ìpilẹ̀ṣẹ̀, a kò tíì mú un lágbára tó fún lílo iṣẹ́ gidi.

---

## Kí ni Zakura?

Zakura jẹ́ Nódù Kíkún Zcash tí a ṣe láti ìpilẹ̀ṣẹ̀ kí ó lè múra sílẹ̀ fún lílo iṣẹ́ gidi ní ìwọ̀n ńlá. Bí ó tilẹ̀ jẹ́ pé ó bá Zebra mu nípa Ìfohùnṣọ̀kan — èyí túmọ̀ sí pé ó ń fìdí rẹ̀ múlẹ̀, ó sì ń tẹ̀ lé àwọn òfin ìlànà Zcash kan náà — Zakura mú àwọn ìlọsíwájú pàtàkì nínú iṣẹ́ ẹ̀rọ wá, èyí tí ó ń mú kí ó rọrùn sí i láti ṣiṣẹ́ Nódù Kíkún Zcash.

Iṣẹ́ náà jẹ́ ìsapá àpapọ̀ láàárín **Project Tachyon** (tí Sean Bowe ń darí, ọ̀kan lára àwọn onímọ̀-ẹ̀rọ ìkọ̀kọ̀ àkọ́kọ́ ti Zcash) àti **Valar Group** (tí Dev Ojha ń darí). Papọ̀, wọ́n dojúkọ àwọn ìlọsíwájú ìran tuntun fún ìlànà Zcash, Zakura sì ń ṣiṣẹ́ gẹ́gẹ́ bí nódù ìtọ́kasí fún iṣẹ́ yẹn.

---

## Àwọn Ẹ̀yà Pàtàkì

### Ìṣọ̀kan chain yára sí i ní ìlọ́po 5

Zakura ń mú kí ìṣọ̀kan blockchain yára ní ìwọ̀n ìlọ́po 5 ní ìfiwéra pẹ̀lú Zebra. Èyí mú kí ó rọrùn púpọ̀ fún àwọn olùṣiṣẹ́ tó nílò láti jí nódù dìde kíákíá tàbí láti tún un bẹ̀rẹ̀ lẹ́yìn àkókò tí kò ṣiṣẹ́.

### Ìbẹ̀rẹ̀ pẹ̀lú Àwòrán Ìpamọ́

Zakura ń tẹ àwọn àwòrán ìpamọ́ chain tí a ti kọ́ tẹ́lẹ̀ jáde, èyí tí ó ń dín àkókò ìṣọ̀kan àkọ́kọ́ kù. Àwọn àkókò tó wà ní ìsàlẹ̀ jẹ́ ìṣirò iṣẹ́ náà fúnra rẹ̀:

| Ọ̀nà Bootstrap | Àkókò |
|-----------------|------|
| Àwòrán ìpamọ́ pípé | ~37 ìṣẹ́jú |
| Àwòrán ìpamọ́ tí a gé kúrò | **Kéré sí ìṣẹ́jú 2** |
| Zebra (ìṣọ̀kan kíkún) | ~20 wákàtí |

Àwọn àwòrán ìpamọ́ tí a gé kúrò tó nǹkan bí **11 GB**, èyí tó mú kí ìbẹ̀rẹ̀ nódù yára sí i ní **ìlọ́po 680** ní ìfiwéra pẹ̀lú ìṣọ̀kan láti ìbẹ̀rẹ̀ chain.

### Gígé Búlọ́ọ̀kù Kúrò ní Ìbílẹ̀

Zakura ń ṣe àtìlẹ́yìn fún gígé búlọ́ọ̀kù kúrò ní ìbílẹ̀ tí a lè ṣe àtúnṣe sí, èyí tó jẹ́ kí àwọn olùṣiṣẹ́ nódù lè pinnu iye ìtàn chain tí wọn fẹ́ tọ́jú. Èyí mú kí ó ṣeé ṣe láti ṣiṣẹ́ Nódù Kíkún lórí ẹ̀rọ tí ààyè ìpamọ́ rẹ̀ kéré — ó wúlò fún àwọn olùfìdí-múlẹ̀, àwọn olùdàgbàsókè, àti àwọn olùpèsè ètò-ẹ̀rọ tí kò nílò gbogbo ìtàn chain.

### Ìpo Ìbáramu RPC zcashd

Zakura ní ìpo ìbáramu kan tó tún ń ṣe àtúnsẹ̀ ojú-ọ̀nà JSON-RPC `zcashd` àtijọ́. Àwọn Àpò Owó, àwọn Ilé paṣípààrọ̀ àti àwọn ìṣọ̀kan tó ti wà tẹ́lẹ̀ tí wọ́n gbára lé àwọn RPC `zcashd` lè yí padà sí Zakura láì nílò àyípadà kóòdù.

### Ìpele Gbigbe P2P Àdánwò

Zakura wá pẹ̀lú ìpele gbigbe peer-to-peer ìran tuntun, tí **ó wà ní pípa ní ìpilẹ̀ṣẹ̀** lọ́wọ́lọ́wọ́. Tí o bá tan án, àwọn ohun tí ó ń lépa ni:

- Gbigbe búlọ́ọ̀kù káàkiri Nẹ́tíwọ́ọ̀kì láàárín 500ms ní ipò tó burú jù
- Ṣíṣe àkójọpọ̀ Mempool fún ìfiránṣẹ́ Ìṣípò Owó tó túbọ̀ gbéṣẹ́

README náà kìlọ̀ pé ìpele yìí ní àwọn ewu ìkọlù denial-of-service tí a mọ̀, àti pé a kò tíì mú un lágbára tó fún lílo iṣẹ́ gidi. Nínú ẹ̀yà 1.7.0, ó yí sí gbigbe QUIC tí Zakura ní àkóso (`zakura-quic`), àwọn àtẹ̀jáde àtijọ́ sì ń bá a sọ̀rọ̀ nípasẹ̀ ìlànà Zcash àtijọ́ nìkan.

Ìpele yìí jẹ́ àwòṣe ṣáájú àwọn ìlọsíwájú ìpele Nẹ́tíwọ́ọ̀kì Zcash ọjọ́ iwájú tí wọ́n ń ṣe lábẹ́ Project Tachyon.

### NU7 àti Ironwood

Zakura bá Ironwood mu (NU6.3), èyí tó bẹ̀rẹ̀ sí ṣiṣẹ́ lórí mainnet ní July 28, 2026. Ẹ̀yà 1.7.0, tí a ṣe àtẹ̀jáde rẹ̀ ní October 22, 2026, mú NU7 ṣiṣẹ́ lórí mainnet ní búlọ́ọ̀kù 3,543,405. Gẹ́gẹ́ bí àkọsílẹ̀ ìtújáde, àwọn àtẹ̀jáde àtijọ́ dá iṣẹ́ dúró mọ̀ọ́mọ̀ kí wọ́n tó dé NU7, àwọn sidecar zcashd-compat àtijọ́ sì dáwọ́ títẹ̀lé chain dúró nígbà tí NU7 bá bẹ̀rẹ̀ sí ṣiṣẹ́. Búlọ́ọ̀kù òpin àtìlẹ́yìn Mainnet fún ìlà àtẹ̀jáde tó ṣáájú ni 3,640,098, èyí tí a fojú díwọ̀n pé yóò ṣẹlẹ̀ ní December 4, 2026 (UTC).

#### Ṣígbéga sí 1.7.0

Àkọsílẹ̀ ìtújáde náà ṣe àkójọ àwọn àyípadà tó lè dí nódù lọ́wọ́ láti bẹ̀rẹ̀. Ṣàyẹ̀wò wọn kí o tó gbé ẹ̀yà náà ga:

- `nat_traversal = true` àti `qlog_dir` lábẹ́ `[network.zakura]` kò ṣiṣẹ́ mọ́ nígbà ìbẹ̀rẹ̀. Ṣètò `nat_traversal` sí false tàbí yọ ọ́ kúrò.
- A ti yọ `tracing.endpoint_addr` kúrò. Ṣètò `tracing.filter` kí o tó bẹ̀rẹ̀ dípò rẹ̀.
- A kò gba àkókò tí a kọ ní ọ̀sẹ̀, oṣù tàbí ọdún mọ́. Kọ wọ́n ní ọjọ́ tàbí ìwọ̀n tó kéré sí i.
- A kò gba àwọn àkójọ TOML tí a lò gẹ́gẹ́ bí apá ìṣètò, bíi `rpc = []`, mọ́.
- Àwọn ibi-àkọsílẹ̀ log yí padà láti `iroh` sí `zakura_quic`, nítorí náà ṣe àtúnṣe àwọn àlẹ́mọ́ tracing.
- Àwọn ibi ìpamọ́ dátà tí a gé kúrò kò tún pa àwọn atọ́ka Àdírẹ́sì Gbangba àti àwọn atọ́ka olùná owó mọ́. Àwọn ìbéèrè nípa ìwọ̀ntúnwọ̀nsì Àdírẹ́sì, UTXO àti ìtàn yóò padà wá pẹ̀lú àṣìṣe tó sọ ní kedere pé kò sí. Ìgbéga ibi ìpamọ́ dátà náà ń ṣẹlẹ̀ láì já iṣẹ́ dúró, àwọn fáìlì ètò àtijọ́ kò sì lè ṣí ipò tí a ti gbéga náà.

Orísun: [Zakura àkọsílẹ̀ ìtújáde v1.7.0](https://github.com/zakura-core/zakura/releases/tag/v1.7.0).

---

## Zakura Common: Ìṣírò Kírípítógíráfì Àpò Owó Yára Sí I

Ní August 2026, ẹgbẹ́ Zakura ṣe àtẹ̀jáde Zakura Common, àkójọpọ̀ àwọn ẹ̀dà tí a mú kí iṣẹ́ wọn yára fún àwọn ilé-ìkàwé kírípítógíráfì tí àwọn Àpò Owó àti nódù Zcash gbára lé. Zakura yí sí àkójọpọ̀ tuntun náà nínú ẹ̀yà 1.3.0, Vizor Wallet sì wà lára àwọn Àpò Owó àkọ́kọ́ tó so ó mọ́ ètò wọn.

![Private Zcash payment: zk-SNARK verification 4 to 8 times faster, transaction building from over 3 seconds to under 200 ms, proof generation over 14 times faster on mobile, hashing 21 times faster, trial decryption 1.5 times faster, and open source libraries that need no protocol upgrade](/content-images/zakuracommonspeedups.webp)

Gẹ́gẹ́ bí ìdánwò ìwọ̀n iṣẹ́ ti Zakura fúnra rẹ̀:

| Iṣẹ́ | Ìlọsíwájú Iyára |
|--|--|
| Ṣíṣẹ̀dá Proof lórí fóònù alágbèéká | Ó ju ìlọ́po 14 lọ (kọ̀ǹpútà: ó ju ìlọ́po 5 lọ) |
| Ṣíṣe hash Sinsemilla | Ó ju ìlọ́po 21 lọ |
| Ìfìdí zk-SNARK múlẹ̀ | Ìlọ́po 4–8 |
| Ìṣíkọ̀ ìdánwò | Ó ju ìlọ́po 1.5 lọ |

Fún àwọn olùlò, ohun tó ṣe kedere jù ni àkókò ìdúró. Ṣíṣe Ìṣípò Owó aládàáni tẹ́lẹ̀ máa ń gba Àpò Owó ju ìṣẹ́jú-àáyá 3 lọ. Pẹ̀lú Zakura Common, ó lè gba kò tó 200 ms ní ọ̀pọ̀ ìgbà. Èyí ni àkókò tí ẹ̀rọ rẹ ń lò láti pèsè Ìṣípò Owó náà, kì í ṣe àkókò tí Nẹ́tíwọ́ọ̀kì nílò láti fìdí rẹ̀ múlẹ̀.


---

## Bí Zakura Ṣe Ní Ìbáṣepọ̀ Pẹ̀lú Àwọn Nódù Zcash Mìíràn

Ìfiwéra tó wà ní ìsàlẹ̀ tẹ̀ lé àpèjúwe àwọn nódù láti ọwọ́ iṣẹ́ Zakura fúnra rẹ̀.

| | zcashd | Zebra | Zakura |
|--|--------|-------|--------|
| Èdè | C++ (tí a dá sílẹ̀ láti Bitcoin) | Rust | Rust (tí a dá sílẹ̀ láti Zebra) |
| Ipò | A ti dáwọ́ lílò rẹ̀ dúró | Ń ṣiṣẹ́ | Ń ṣiṣẹ́ (v1.0.0 Jul 2026; v1.8.8 Nov 2026) |
| Iyára ìṣọ̀kan | Ìwọ̀n ìbẹ̀rẹ̀ | Ìtọ́kasí | Ó fẹ́rẹ̀ẹ́ yára ní ìlọ́po 5 (ìṣirò iṣẹ́ náà) |
| Gígé búlọ́ọ̀kù kúrò | Rárá | Rárá | Béẹ̀ni |
| Ìbẹ̀rẹ̀ pẹ̀lú àwòrán ìpamọ́ | Rárá | Rárá | Béẹ̀ni (kò tó ìṣẹ́jú 2) |
| P2P àdánwò | Rárá | Rárá | Béẹ̀ni (o lè yàn láti lò ó) |

---

## Bẹ̀rẹ̀ Sí Lílò

Àwọn àṣàyàn ìgbàsílẹ̀, àwọn àwòrán ìpamọ́ àti àkọsílẹ̀ ìṣètò wà ní:

- **Ìtọ́sọ́nà ìgbàsílẹ̀ àti ìṣètò:** [zakura.com/download](https://zakura.com/download/)
- **Àwọn àwòrán ìpamọ́ chain:** [zakura.com/snapshots](https://zakura.com/snapshots/)
- **Kóòdù orísun:** [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- **Àkọsílẹ̀ ìtújáde:** [github.com/zakura-core/zakura/releases](https://github.com/zakura-core/zakura/releases)

### Ṣíṣe Iṣẹ́ fún Àwọn Àpò Owó Ìmọ́lẹ̀

Zakura kì í ṣe olupin Àpò Owó ìmọ́lẹ̀. Kò ṣe `CompactTxStreamer`, ìlànà gRPC tí àwọn Àpò Owó ìmọ́lẹ̀ bíi Zodl (tí a ń pè ní Zashi tẹ́lẹ̀) ń lò, nítorí náà Àpò Owó kò lè sopọ̀ mọ́ `zakurad` tààrà. Láti ṣe iṣẹ́ fún àwọn Àpò Owó ìmọ́lẹ̀, ṣiṣẹ́ ọ̀kan nínú àwọn wọ̀nyí ní iwájú rẹ̀:

- [Zaino](/zcash-tech/zaino) (èyí tí a fẹ́ràn)
- [lightwalletd](/zcash-tech/lightwallet-nodes)
- [Ztreamer](https://github.com/zcashlabs/ztreamer), atọ́ka àti olupin Àpò Owó ìmọ́lẹ̀ ti Zcash Labs, èyí tó ń ka dátà chain láti inú nódù Zakura, yálà ó wà nínú ètò tirẹ̀ tàbí ó jẹ́ ti ọ̀nà jíjìn nípasẹ̀ JSON-RPC

gRPC atọ́ka tirẹ̀ ti Zakura (`indexer_listen_addr` nínú apá `[rpc]`, tí a pa ní ìpilẹ̀ṣẹ̀) jẹ́ ojú-ọ̀nà ọ̀tọ̀: àwọn ìṣàn búlọ́ọ̀kù, mempool àti ìparí chain fún sọ́fítíwè tí o gbẹ́kẹ̀ lé tí o sì ń ṣiṣẹ́ fúnra rẹ, kì í ṣe ìlànà Àpò Owó ìmọ́lẹ̀. A gba ọ̀rọ̀ lasan láàyè lórí loopback nìkan, gbogbo Àdírẹ́sì mìíràn sì nílò mutual TLS ([ìtọ́kasí ìṣètò](https://github.com/zakura-core/zakura/blob/v1.8.7/crates/zakura-rpc/src/config/rpc.rs)).

### Kí O Tó Ṣiṣẹ́ Ẹ

Àwọn nǹkan díẹ̀ láti inú àkọsílẹ̀ ìtújáde 1.8 tí ó sábà máa ń mú àwọn olùṣiṣẹ́ ní ìyàlẹ́nu:

- **Àkókò lílo àtẹ̀jáde máa ń parí.** Gbogbo àtẹ̀jáde Zakura ní gíga òpin àtìlẹ́yìn, nódù Mainnet tó ń ṣiṣẹ́ lórí rẹ̀ sì máa dá iṣẹ́ dúró ní búlọ́ọ̀kù yẹn. Àwọn àtẹ̀jáde 1.8.x “Ní àtìlẹ́yìn lórí Mainnet títí dé búlọ́ọ̀kù 3,643,309, ní àyíká December 3, 2026”, pẹ̀lú ìkìlọ̀ ìgbéga tó máa ń jáde ní nǹkan bí ọjọ́ 3 ṣáájú ([v1.8.8](https://github.com/zakura-core/zakura/releases/tag/v1.8.8)). Ṣàyẹ̀wò àtẹ̀jáde tuntun jù lọ kí ọjọ́ yẹn tó dé, má sì ṣe so ẹ̀yà àtijọ́ mọ́ àwọn script tàbí àdàkọ fífi sori ètò láì ní ètò láti ṣe ìgbéga rẹ̀.
- **A nílò CPU x86-64 láti ìgbà 1.8.0.** Àwọn fáìlì àtẹ̀jáde àti àwọn àwòrán Docker ń lo àwọn ìtọ́ni BMI2/ADX, èyí túmọ̀ sí Intel Broadwell, AMD Zen tàbí èyí tó ṣẹ̀ṣẹ̀ jù lọ. Lórí CPU àgbà, `zakurad` kì í ṣiṣẹ́ ní ìbẹ̀rẹ̀, ó sì máa fi àṣìṣe tó sọ àwọn àfikún tí kò sí hàn. Kọ láti inú orísun pẹ̀lú `--features portable` láti ṣiṣẹ́ lórí àwọn ẹ̀rọ wọ̀nyẹn ([v1.8.0](https://github.com/zakura-core/zakura/releases/tag/v1.8.0)).
- **Àwọn ìṣètò àtijọ́ tí a ṣẹ̀dá àti P2P ìbílẹ̀.** `zakurad generate` máa ń kọ `peer_memory_budget_bytes = 8589934592` (8 GiB) tẹ́lẹ̀. Láti ìgbà 1.8.3, èyí ń jẹ́ kí iye ìsopọ̀ P2P ìbílẹ̀ tó lè wà dín kù sí ìdajì; 4 GiB tàbí ohun tó kéré sí i kò sì ní jẹ́ kí nódù tó ń lo P2P ìbílẹ̀ bẹ̀rẹ̀. Gbé `[network.zakura] peer_memory_budget_bytes` sókè sí ó kéré tán 15 GiB, tàbí pa ìlà náà rẹ́ kí o lè lo ìwọ̀n ìpilẹ̀ṣẹ̀ tuntun ti 15 GiB ([v1.8.3](https://github.com/zakura-core/zakura/releases/tag/v1.8.3)).
- **A ti gbé àwọn irinṣẹ́ ipò sínú `zakurad`.** Láti ìgbà 1.8.3, a kò tún pèsè àwọn fáìlì ètò `zakura-prune-state` àti `zakura-rollback-state` lọ́tọ̀ mọ́, títí kan nínú Docker. Lo `zakurad prune-state` àti `zakurad rollback-state` dípò wọn. Wọ́n gba àwọn àríyànjiyàn kan náà, ṣùgbọ́n wọ́n ń kó `zakura.toml` wọlé, nítorí náà lo `--cache-dir` láti tọ́ka sí àkójọ ipò kan pàtó.

---

## Àwọn Ojú-ewé Tó Jọmọ́

- [Zebra Nódù Kíkún](Zebra_Full_Node.md) — nódù Kíkún Zcash òkè tí a dá Zakura sílẹ̀ láti inú rẹ̀
- [Zaino Atọ́ka](Zaino.md) — atọ́ka tó dá lórí Rust, tó ń ka dátà chain láti ọ̀dọ̀ olùfìdí-múlẹ̀ Zebra
- [Àwọn Nódù Kíkún](/zcash-tech/full-nodes) — àkótán àwọn àṣàyàn Nódù Kíkún Zcash
- [Àwọn Nódù Lightwallet](Lightwallet_Nodes.md) — àwọn àṣàyàn oníbàárà fúyẹ́

## Àwọn Ohun Èlò Ìtọ́kasí

- [Ìfihàn Zakura — ìkéde](https://zakura.com/announcements/introducing-zakura/)
- [Zakura GitHub](https://github.com/zakura-core/zakura)
- [Zakura Ojú-òpó wẹ́ẹ̀bù](https://zakura.com/)
- [Zakura lórí X/Twitter](https://x.com/ZakuraZcash)
- [Project Tachyon](https://electriccoin.co/blog/)
- [Zakura Ìkéde Common](https://zakura.com/announcements/zakura-common/)
