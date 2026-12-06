<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zakura_Node.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zakura Node

Zakura jẹ́ ìmúṣẹ Nódù Kíkún ọ̀fẹ́, orísun-ìmọ̀ rẹ̀ sì ṣí sílẹ̀ fún Zcash, tí a ṣe láti lè gbòòrò. A ṣe ẹ̀dà rẹ̀ láti inú [Zebra](Zebra_Full_Node.md), a sì ṣe é nípasẹ̀ ìfọwọ́sowọ́pọ̀ láàrín **Valar Group** àti **Project Tachyon**; Zakura ń mú ìmúṣiṣẹpọ̀ yára sí i lọ́pọ̀lọ́pọ̀, ó ń gé Búlọ́ọ̀kù kúrò ní ọ̀nà ìbílẹ̀, ó sì ní ìpele ìbáramu fún àwọn irinṣẹ́ `zcashd` àtijọ́. A ṣe àgbéjáde ẹ̀yà 1.0.0 ní ọjọ́ 15 oṣù 2026, ọdún 2026. Láti ìgbà náà, àwọn ẹ̀yà tuntun ti ń jáde ní kíákíá: 1.7.0 (oṣù Ọ̀wàrà 22, 2026) mú NU7 ṣiṣẹ́ lórí Mainnet, ẹ̀ka 1.8 sì tẹ̀lé e ní oṣù Ọ̀wàrà.

---

## TL;DR

- Zakura jẹ́ **nódù kíkún Zcash tí ó bá Ìfohùnṣọ̀kan mu** — yíyan mìíràn sí Zebra àti zcashd, tí a fà láti inú Zebra.
- Ìmúṣiṣẹpọ̀ blockchain yára tó **5× ju ti Zebra lọ**; fífi àwòrán ìbẹ̀rẹ̀ sínú ètò parí ní **ìṣẹ́jú tó kéré sí 2**.
- **Yíyọ Búlọ́ọ̀kù kúrò ní ìpamọ́ ní ìpilẹ̀** ń jẹ́ kí àwọn olùṣiṣẹ́ ṣiṣẹ́ nódù kíkún pẹ̀lú ààyè disiki tó dín kù gan-an (àwòrán ìbẹ̀rẹ̀ tí a yọ àwọn Búlọ́ọ̀kù kúrò nínú rẹ̀ tó tó 11 GB ní ìfiwéra pẹ̀lú 300 GB fún nódù Zebra kíkún).
- **Ipo ìbáramu zcashd RPC** ń jẹ́ kí Àpò Owó àti àwọn ìṣọ̀kan tó ti wà tẹ́lẹ̀ ṣiṣẹ́ láìsí àtúnṣe.
- **Ìpele ìrìnnà P2P tí a ń dán wò** (tí a pa ní ìbẹ̀rẹ̀) ní ète láti tan Búlọ́ọ̀kù ká láàárín àkókò tó kéré sí 500ms, pẹ̀lú ìfiranṣẹ́ ìròyìn láàárín nódù tó lè dènà DoS.
- Ó bá **Ironwood (NU6.3)** mu, Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì Zcash tí a mú ṣiṣẹ́ ní àárín ọdún 2026.
- Ó tẹ̀lé **NU7**: Zakura 1.7.0 ni ìtújáde tó mú un ṣiṣẹ́ lórí Mainnet. Ìtújáde kọ̀ọ̀kan tún dá iṣẹ́ dúró ní Búlọ́ọ̀kù òpin àtìlẹ́yìn ní ọ̀sẹ̀ díẹ̀ lẹ́yìn ìtújáde rẹ̀, nítorí náà, ṣètò láti máa ṣe Ìmúdójúìwọ̀n déédéé (wo Ṣáájú Kí O Tó Ṣiṣẹ́ Pẹ̀lú Rẹ̀ ní ìsàlẹ̀).
- **Zakura Common** (v1.3.0, Oṣù Kẹjọ 2026) ń mú kí iṣẹ́ ìṣírò àṣírí tí Àpò Owó ń lò láti kọ Ìṣípò Owó aládàáni yára sí i: láti ju 3 ìṣẹ́jú-àáyá lọ sí àkókò tó kéré sí 200 ms ní ọ̀pọ̀ ìgbà, gẹ́gẹ́ bí àwọn àyẹ̀wò iṣẹ́ Zakura ṣe fi hàn.
- **Sean Bowe** (olùdásílẹ̀ Zcash, Project Tachyon) àti **Dev Ojha** (Valar Group) ni ó ń darí rẹ̀.

---

## Kí ni Zakura?

Zakura jẹ́ nódù Zcash tí a ṣe láti ìpìlẹ̀ láti múra sílẹ̀ fún iṣẹ́-ṣíṣe ní ìwọ̀n. Bó tilẹ̀ jẹ́ pé ó ní ìbáramu pẹ̀lú Zebra — èyí tí ó túmọ̀ sí wípé ó fìdí múlẹ̀ àti pé ó ń tẹ̀lé àwọn òfin ìlànà Zcash kan náà — Zakura ṣe àgbékalẹ̀ àwọn àtúnṣe ìmọ̀-ẹ̀rọ pàtàkì tí a gbé kalẹ̀ láti dín ìdènà sí ṣíṣiṣẹ́ nódù Zcash full.

Iṣẹ́ àgbékalẹ̀ náà jẹ́ iṣẹ́ àpapọ̀ láàárín **Iṣẹ́ àgbékalẹ̀ Tachyon** (tí Sean Bowe, ọ̀kan lára àwọn onímọ̀ ẹ̀rọ ìkọ̀wé Zcash àtilẹ̀wá ṣe olórí) àti **Valar Group** (tí Dev Ojha ṣe olórí). Wọ́n jọ dojúkọ àwọn àtúnṣe ìlànà Zcash ìran tó ń bọ̀, Zakura sì ń ṣiṣẹ́ gẹ́gẹ́ bí ibi ìtọ́kasí fún iṣẹ́ náà.

---

## Àwọn Ohun Pàtàkì

### Ìmúṣiṣẹ́pọ̀ Ẹ̀wọ̀n Tó Yára Jù 5×

Zakura ṣe àṣeyọrí ìṣiṣẹ́pọ̀ blockchain tó tó nǹkan bí 5× ní ìfiwéra pẹ̀lú Zebra. Èyí mú kí ó wúlò fún àwọn olùṣiṣẹ́ tí wọ́n nílò láti yí nódù kan padà kíákíá tàbí kí wọ́n padà bọ̀ sípò lẹ́yìn àkókò ìdádúró.

### Àkójọpọ̀ Ìṣíṣẹ́ Àkọ́kọ́

Zakura ṣe atẹjade awọn aworan pq ti a ti kọ tẹlẹ ti o dinku akoko amuṣiṣẹpọ akọkọ ni pataki:

| Ọ̀nà Bootstrap | Àkókò |
|-----------------|------|
| Àwòrán ìpamọ́ | ~37 ìṣẹ́jú |
| Fọ́tò tí a gé kúrò | **Lábẹ́ ìṣẹ́jú 2** |
| Zebra (ìṣọ̀kan pípé) | ~ Wákàtí ogún |

Àwọn àwòrán tí a gé ní ìpele **11 GB**, èyí tí ó mú kí ìdènà ìsopọ̀ **680× yára** ṣeé lò ní ìfiwéra pẹ̀lú ìsopọ̀mọ́ra láti inú ìṣẹ̀dá.

### Ìgé Bọ́ọ̀lù Àbínibí

Zakura ṣe atilẹyin fun gige bulọọki ti a le ṣeto, ti o fun awọn oniṣẹ node laaye lati ṣalaye iye itan pq ti o yẹ ki o tọju. Eyi jẹ ki o wulo lati ṣiṣẹ node kikun lori ohun elo pẹlu ibi ipamọ to lopin - wulo fun awọn oludasilẹ, awọn olupilẹṣẹ, ati awọn olupese amayederun ti ko nilo pq itan kikun.

### Ipò ìbáramu zcashd RPC

Zakura pẹlu ipo ibamu kan ti o tun ṣe ẹda ti o jẹ tirẹ `zcashd` Ìbáṣepọ̀ JSON-RPC. Àwọn àpò ìpamọ́, pàṣípààrọ̀, àti àwọn ìṣọ̀kan tó wà tẹ́lẹ̀ tí ó gbẹ́kẹ̀lé `zcashd` Àwọn RPC lè yípadà sí Zakura láìsí pé wọ́n nílò àyípadà kódì.

### Fẹ́ẹ̀lì Ìrìnnà P2P ìdánwò

Zakura n gbe pẹlu ipele gbigbe ẹgbẹ-si-ẹgbẹ iran tuntun, ti a ti mu ṣiṣẹ ni bayi **ailewu nipasẹ aiyipada**. Nigbati a ba mu ṣiṣẹ, o fojusi:

- Ìtankalẹ̀ àwọn ìdènà tó burú jùlọ ní ìsàlẹ̀ 500ms káàkiri nẹ́tíwọ́ọ̀kì náà
- Ijọpọ Mempool fun iṣipopada iṣowo to munadoko diẹ sii
- Ilana agbasọ ọrọ ti o ni idiwọ DoS lati mu agbara aabo nẹtiwọọki pọ si

Fẹlẹfẹlẹ yii duro fun awotẹlẹ ti awọn ilọsiwaju ipele nẹtiwọọki Zcash ti n ṣe agbekalẹ labẹ Iṣẹ akanṣe Tachyon.

### Igi Ironwood (NU6.3) Ibamu

Zakura ni ibamu patapata pẹlu igbesoke nẹtiwọọki Ironwood (NU6.3), ti a mu ṣiṣẹ lori mainnet Zcash ni aarin ọdun 2026.

### NU7

Zakura 1.7.0, tí a tú síta ní Oṣù Kẹwàá 22, 2026, ni ẹ̀dà tí ó mú kí NU7 ṣiṣẹ́ lórí Mainnet ([àkọsílẹ̀ ìtúsílẹ̀](https://github.com/zakura-core/zakura/releases/tag/v1.7.0)). Nódù kan nílò 1.7.0 tàbí ẹ̀dà tuntun sí i láti tẹ̀lé chain lẹ́yìn ìmúdójúìwọ̀n náà. [NU7](NU7.md) ṣàlàyé àwọn ohun tí ìmúdójúìwọ̀n náà yí padà.

---

## Zakura Wọpọ: Ṣíṣe ìkọ̀kọ̀ àpò ìpamọ́ tó yára

Ní oṣù kẹjọ ọdún 2026, ẹgbẹ́ Zakura ṣe àgbékalẹ̀ Zakura Common, àpapọ̀ àwọn ìkàwé ìkọ̀kọ̀ tí àwọn àpò àti nódù Zcash gbára lé. Zakura yípadà sí àpò tuntun ní ẹ̀yà 1.3.0, Vizor Wallet sì wà lára àwọn àpò àkọ́kọ́ tí ó so pọ̀ mọ́ ọn.

![Private Zcash payment: zk-SNARK verification 4 to 8 times faster, transaction building from over 3 seconds to under 200 ms, proof generation over 14 times faster on mobile, hashing 21 times faster, trial decryption 1.5 times faster, and open source libraries that need no protocol upgrade](/content-images/zakuracommonspeedups.webp)

Gẹ́gẹ́ bí àwọn ìlànà Zakura fúnra rẹ̀:

| Iṣẹ́ | Ìyárasípayá |
|--|--|
| Ìṣẹ̀dá ìdánilójú lórí fóònù alágbéka | ju 14× lọ (kọ̀ǹpútà alágbèéká: ju 5× lọ) |
| Ṣíṣe ìdènà Sinsemilla | ju 21× lọ |
| ìfìdíkalẹ̀ zk-SNARK | 4–8× |
| Ìṣàyẹ̀wò ìṣàyẹ̀wò | ju 1.5× lọ |

Fún àwọn olùlò, àyípadà tó hàn gbangba jùlọ ni àkókò ìdúró. Kíkọ́ ìṣòwò àdáni kan máa ń gba àpò owó ju ìṣẹ́jú mẹ́ta lọ. Pẹ̀lú Zakura Common, ó lè gba tó 200 ms ní ọ̀pọ̀lọpọ̀ ìgbà. Àkókò yìí ni ẹ̀rọ rẹ fi ń múra ìṣòwò náà sílẹ̀, kì í ṣe àkókò tí nẹ́tíwọ́ọ̀kì nílò láti fìdí rẹ̀ múlẹ̀.


---

## Báwo ni Zakura ṣe ní ìbáṣepọ̀ pẹ̀lú àwọn Zcash Nodes mìíràn

| | zcashd | Zebra | Zakura |
|--|--------|-------|--------|
| Èdè (Language) | C++ (forked from Bitcoin) | Rust | Rust (forked from Zebra) |
| Ipò (Status) | Ti dáwọ́ dúró | Ṣì ń ṣiṣẹ́ | Ṣì ń ṣiṣẹ́ (v1.0.0 Jul 2026; v1.8.8 Nov 2026) |
| Iyára ìmúṣiṣẹpọ̀ (Sync speed) | Ìwọ̀n ìpilẹ̀ | ~1× | ~5× yára sí i |
| Pípa àwọn Búlọ́ọ̀kù àtijọ́ rẹ́ (Block pruning) | Rárá | Rárá | Béẹ̀ni |
| zcashd RPC compat | Abínibí | Apá kan | Béẹ̀ni (ipo ìbámu) |
| Ìbẹ̀rẹ̀ pẹ̀lú fọ́tò àkótán (Snapshot bootstrap) | Rárá | Rárá | Béẹ̀ni (kéré ju 2 min) |
| P2P àdánwò (Experimental P2P) | Rárá | Rárá | Béẹ̀ni (ìfẹ́ ẹni kọ̀ọ̀kan) |

---

## Bibẹrẹ

Àwọn àṣàyàn ìgbàsókè, àwòrán ìṣàfihàn, àti àwọn ìwé ìṣètò wà ní:

- **Ìtọ́sọ́nà ìgbàsílẹ̀ àti ìṣètò:** [zakura.com/download](https://zakura.com/download/)
- **Àwọn àwòrán chain:** [zakura.com/snapshots](https://zakura.com/snapshots/)
- **Kóòdù orísun:** [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- **Àkọsílẹ̀ àwọn ìtújáde:** [github.com/zakura-core/zakura/releases](https://github.com/zakura-core/zakura/releases)

### Ṣíṣe Ìránṣẹ́ fún Àwọn Àpò Owó Ìmọ́lẹ̀ (Serving Light Wallets)

Zakura kì í ṣe olupin fún Àpò Owó fẹ́ẹ́rẹ́. Kò ṣe àtìlẹ́yìn fún `CompactTxStreamer`, ìlànà gRPC tí àwọn Àpò Owó fẹ́ẹ́rẹ́ bíi Zodl (tí a mọ̀ tẹ́lẹ̀ sí Zashi) ń lò, nítorí náà Àpò Owó kò lè sopọ̀ mọ́ `zakurad` tààrà. Láti pèsè iṣẹ́ fún àwọn Àpò Owó fẹ́ẹ́rẹ́, ṣiṣẹ́ ọ̀kan nínú àwọn wọ̀nyí níwájú rẹ̀:

- [Zaino](Zaino.md) (tí a fẹ́ràn)
- [lightwalletd](Lightwallet_Nodes.md)
- [Ztreamer](https://github.com/zcashlabs/ztreamer), Zcash Labs' atọ́ka àti olupin Àpò Owó fẹ́ẹ́rẹ́, tí ó ń ka chain láti inú nódù Zakura kan, yálà a ti fi sínú ìlànà rẹ̀ tàbí ó jẹ́ èyí tó jìnnà tí a ń lò lórí JSON-RPC

Zakura gRPC atọ́kasí tirẹ̀ (`indexer_listen_addr` ní apá `[rpc]`, tí a pa ní àìyípadà) jẹ́ ojú-ọ̀nà ọ̀tọ̀: àwọn ìṣàn Búlọ́ọ̀kù, mempool àti orí chain fún sọ́fítíwè tí o fọkàn tán tí o sì ń ṣiṣẹ́ fúnra rẹ, kì í ṣe ìlànà Àpò Owó Fúyẹ́. Loopback nìkan ló gba ọ̀rọ̀ àìfipamọ́ láyè, gbogbo Àdírẹ́sì míì sì nílò mutual TLS ([ìtọ́kasí ìṣètò](https://github.com/zakura-core/zakura/blob/v1.8.7/crates/zakura-rpc/src/config/rpc.rs)).

### Ṣáájú Kí O Ṣiṣẹ́ Ẹ [Before You Run It]

Àwọn ohun díẹ̀ nínú àwọn àkọsílẹ̀ ìtújáde 1.8 tí ó máa ń ṣàdánwò àwọn olùṣiṣẹ́:

- **Àwọn ìtújáde máa ń dópin.** Gbogbo ìtújáde Zakura ní gíga ìdádúró ìrànlọ́wọ́, nódù Mainnet tó ń ṣiṣẹ́ lórí rẹ̀ sì máa dá iṣẹ́ dúró ní Búlọ́ọ̀kù yẹn. Àwọn ìtújáde 1.8.x jẹ́ “Supported on Mainnet until block 3,643,309, around December 3, 2026”, pẹ̀lú ìkìlọ̀ ìmúdójúìwọ̀n ní nǹkan bí ọjọ́ mẹ́ta ṣáájú ([v1.8.8](https://github.com/zakura-core/zakura/releases/tag/v1.8.8)). Ṣàyẹ̀wò ìtújáde tuntun jù lọ kí ọjọ́ yẹn tó dé, má sì dì mọ́ ẹ̀dà àtijọ́ nínú àwọn script tàbí àdàkọ ìgbékalẹ̀ láìsí ètò láti ṣe ìmúdójúìwọ̀n rẹ̀.
- **Ohun tí CPU x86-64 nílò láti ìgbà 1.8.0.** Àwọn fáìlì ìtújáde àti àwòrán Docker lo àwọn ìtọ́nisọ́nà BMI2/ADX, èyí tó túmọ̀ sí pé o nílò Intel Broadwell, AMD Zen tàbí èyí tuntun ju wọn lọ. Lórí CPU àtijọ́, `zakurad` máa jáde nígbà ìbẹ̀rẹ̀ pẹ̀lú àṣìṣe tó sọ àwọn àfikún tó sọnù. Kọ́ ọ láti orísun pẹ̀lú `--features portable` láti ṣiṣẹ́ lórí àwọn ẹ̀rọ wọ̀nyẹn ([v1.8.0](https://github.com/zakura-core/zakura/releases/tag/v1.8.0)).
- **Àwọn ìṣètò àtijọ́ tí a ṣẹ̀dá àti P2P abinibi.** `zakurad generate` máa ń kọ `peer_memory_budget_bytes = 8589934592` (8 GiB). Láti ìgbà 1.8.3, èyí ń gba nǹkan bí ìdajì iye ìsopọ̀ P2P abinibi, àti pé 4 GiB tàbí kí ó kéré sí i kò ní jẹ́ kí nódù tó ń lo P2P abinibi bẹ̀rẹ̀. Gbé `[network.zakura] peer_memory_budget_bytes` sókè sí ó kéré tán 15 GiB, tàbí pa ìlà náà rẹ́ láti lo àfojúsùn tuntun ti 15 GiB ([v1.8.3](https://github.com/zakura-core/zakura/releases/tag/v1.8.3)).
- **Àwọn irinṣẹ́ ipò ti kó lọ sínú `zakurad`.** Láti ìgbà 1.8.3, a kò tún pèsè àwọn fáìlì alakádàáni `zakura-prune-state` àti `zakura-rollback-state` mọ́, títí kan nínú Docker. Lo `zakurad prune-state` àti `zakurad rollback-state` dípò wọn. Wọ́n gba àwọn àríyànjiyàn kan náà, ṣùgbọ́n wọ́n ń ṣí `zakura.toml`, nítorí náà kọjá `--cache-dir` láti tọ́ka sí àkójọ ìpamọ́ ipò pàtó kan.

---

## Àwọn ojú ìwé tó jọra

- [Zebra Full Node](Zebra_Full_Node.md) — a ti yọ Zakura kúrò ní òkè Zcash full node láti
- [Atọ́ka Zaino](Zaino.md) — atọka ti o da lori Rust ti o ni ibamu pẹlu Zebra ati Zakura
- [Àwọn Nódù Kíkún](Full_Nodes.md) — Àkótán àwọn àṣàyàn nódù kíkún Zcash
- [Àwọn Nódù Àpò Ìmọ́lẹ̀](Lightwallet_Nodes.md) - Awọn aṣayan alabara fẹẹrẹ fẹẹrẹ

## Àwọn ohun àlùmọ́nì

- [Ni lenu Zakura - fii](https://zakura.com/announcements/introducing-zakura/)
- [Zakura GitHub](https://github.com/zakura-core/zakura)
- [Oju opo wẹẹbu Zakura](https://zakura.com/)
- [Zakura lórí X/Twitter](https://x.com/ZakuraZcash)
- [Iṣẹ́ Tachyon](https://electriccoin.co/blog/)
- [Ìkéde tí a wọ́pọ̀ sí Zakura](https://zakura.com/announcements/zakura-common/)
