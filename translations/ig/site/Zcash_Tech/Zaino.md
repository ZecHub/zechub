<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zaino.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# Zaino Indexer

## Nchịkọta dị mkpirikpi

* **Zebra** na-enyocha chain Zcash.
* **Zaino** na-edepụta data chain nke Zebra ma na-enye API ndị ndị ahịa na-eji.
* **Zallet** bụ akụkụ e-akpa ego n'ime nchịkọta Z3. N'usoro ndabara nke Z3, Zallet na-agwa Zebra okwu ozugbo, ọ chọghịkwa ọrụ Zaino kwụụrụ onwe ya.
* Ọrụ Zaino kwụụrụ onwe ya bara uru mgbe ndị na-arụ ọrụ chọrọ ebe ngwụcha gRPC dakọtara na lightwalletd, proxy JSON-RPC, ma ọ bụ akụrụngwa maka e-akpa ego dị mfe, ndị na-enyocha blockchain, faucets na ọrụ ndị yiri ha.
* Zaino gbakwunyere nkwado Ironwood (NU6.3) na ụdị 0.6.0. E kwughị NU7 n'ihe ndetu mwepụta ya, ya mere lelee mwepụta kacha ọhụrụ tupu ịrụ ya.

## Nkọwa bụ isi

Zaino bụ indexer Rust maka blockchain Zcash. Ọ na-agụ data chain site na full node Zebra. Ọ na-eje ozi na data e-akpa ego, ndị na-enyocha blockchain, faucets na ọrụ ndị ọzọ chọrọ, n'emeghị ka Zebra bụrụ onye ga-ahụ maka index niile ndị ahịa na-eji.

### Ihe Zaino Na-eme

Zaino dị n'etiti Zebra na sọftụwia ndị ahịa. Zebra bụ consensus node: ọ na-ebudata, na-enyocha ma na-agbaso blockchain Zcash. Zaino na-eji Zebra dị ka isi iyi data chain ya, ma mesịa kwadebe nlele e depụtara n'index nke ngwa ndị ahịa nwere ike ịjụ ajụjụ ngwa ngwa.

Nkewa a na-eme ka ọrụ dị iche iche doo anya:

| Akụkụ | Ọrụ |
|:--|:--|
| Zebra | Full node na onye na-enyocha |
| Zaino | Indexer na ọrụ API ndị ahịa na-eji |
| Zallet | Ọrụ e-akpa ego |
| lightwalletd | Sava e-akpa ego dị mfe ochie nke e haziri ka Zaino dochie ma ọ bụ soro ya rụọ ọrụ |

Zaino na-enye ọrụ maka light client, full client ma ọ bụ e-akpa ego, na ndị na-enyocha block. Ọ na-enye ohere ịnweta chain e mechara nkwenye, chain kacha mma nke a na-emechabeghị nkwenye, na data mempool nke Zebra nwere.

### Otú O Si Daba n'ime Zcash Stack Dị Ugbu A

E wukwasịrị nchịkọta Z3 dị ugbu a gburugburu Zebra, Zallet, na Zaino nhọrọ.

N'ime ntinye Z3 ndabara, Zebra na Zallet na-arụkọ ọrụ. Zallet na-etinye ụlọ akwụkwọ indexer nke Zaino n'ime ya ma jikọọ na JSON-RPC nke Zebra, ya mere onye na-arụ naanị nchịkọta e-akpa ego nke mpaghara anaghị achọ ọrụ Zaino kwụụrụ onwe ya. Lee [Nchịkọta Z3](/zcash-tech/z3-stack) na [Zallet](/zcash-tech/zallet).

A na-agbakwunye Zaino mgbe onye na-arụ ọrụ chọrọ ijere ndị ahịa si n'èzí ozi. N'ime Z3, ọ na-arụ n'okpuru profaịlụ Compose `indexer` ma na-agbakwunye:

* ebe ngwụcha gRPC dakọtara na lightwalletd maka light client e-akpa ego
* proxy JSON-RPC maka ndị na-enyocha blockchain, faucets na sistemụ azụ nke ọrụ
* nchekwa data indexer dị iche na ọnọdụ chain nke Zebra

Nke a na-eme ka Zaino dị mkpa karịsịa nye sistemụ azụ e-akpa ego, ndị na-arụ akụrụngwa ọha, ndị na-enyocha blockchain, faucets, na ndị mmepe na-anwale ọrụ chọrọ data chain Zcash e depụtara n'index.

### Ọkwa Mwepụta

Ndị otu Zaino na-ebipụta ọkwa mwepụta na [Zcash Mkpokọta Mkparịta Ụka](https://forum.zcashcommunity.com/t/zainod-release-announcements/55845). Ndị metụtara network upgrade bụ:

| Ụdị | Ụbọchị | Mgbanwe dị mkpa |
|---|---|---|
| 0.4.0 | June 18, 2026 | Nkwado NU6.2, nke e kwuputara dị ka ya na lightwalletd si kwekọọ kpamkpam |
| 0.6.0 | July 13, 2026 | Nkwado Ironwood (NU6.3) zuru ezu, nke e wuru n'elu Zebra 6.0.0. Ndị na-arụ ọrụ kwesịrị imelite tupu block 3,428,143 |
| 0.8.0 | August 14, 2026 | Network upgrade mempool tinyere ihe mgbochi megide adịghị ike |

Ọ dịghị nke ọ bụla n'ime ọkwa ndị ahụ kwuru banyere NU7. Lelee mwepụta kacha ọhụrụ na GitHub tupu i jiri Zaino gafee network upgrade.

## Zaino na lightwalletd

[lightwalletd](/zcash-tech/lightwallet-nodes) bụ sava e-akpa ego dị mfe mbụ. Zaino bụ ụzọ nọchiri ya nke dabeere na Rust maka ọrụ a. Ebumnuche ya bụ inye API dakọtara ebe o kwere mee, ka e-akpa ego na ọrụ nwee ike ịkwaga n'enweghị mkpa idegharịa ihe niile n'otu oge.

Nke a apụtaghị na ntinye lightwalletd niile agbanweela gaa na Zaino. Ndị na-arụ ọrụ kwesịrị ile Zaino anya dị ka akụkụ nke nchịkọta dabeere na Zebra dị ugbu a, ma lelee akwụkwọ nkọwa ọrụ, mwepụta na dashboard ọrụ kacha ọhụrụ tupu ha ahọrọ ihe ha ga-arụ.

## Nkọwa Anya / Ihe Atụ

Chee blockchain Zcash dịka nnukwu ebe a na-edebe ibe akwụkwọ ndekọ.

Zebra bụ onye na-elekọta ebe ndebe akwụkwọ. Ọ na-anata ibe ọhụrụ ọ bụla, na-enyocha ma ibe ahụ na-agbaso iwu, ma debe ya n'ebe kwesịrị ekwesị.

Zaino bụ ebe a na-enye ozi n'ihu ebe ndebe akwụkwọ. Ọ na-agụ ihe Zebra debere, na-arụpụta katalọgụ maka ịchọta ihe ngwa ngwa, ma na-aza ndị ọbịa ngwa ngwa. Light wallet, ndị na-enyocha blockchain na faucets na-abịa n'ebe a jụọ ajụjụ dịka …gịnị dị na block a?… ma ọ bụ …azụmahịa ndị dị aṅaa na-eche na mempool?…. Ebe a na-enye ozi anaghị ekpebi ma ibe ọ bụla bụ nke bụ́ eziokwu. Ọrụ ahụ bụ nke onye na-elekọta ebe ndebe akwụkwọ.

Zallet, n'usoro Z3 ndabara, na-arụ ọrụ n'otu ụlọ ahụ ma na-aga ozugbo jụọ onye na-elekọta ebe ndebe akwụkwọ. Ọ chọghị ebe a na-enye ozi.

### Ụfọdụ eserese na-egosi otú Zaino si arụ ọrụ

#### Nhazi Ime nke Zaino

![Zaino Internal Architecture](/content-images/image-2025-01-02-190143429-3f3cc78fa5.webp)

#### Nhazi Ọrụ Dị Ndụ nke Zaino

![Zebra Live Service Architecture](/content-images/image-2025-01-02-190349017-892cb409ea.webp)

#### Nhazi Sistemụ nke Zaino

![Zaino System Architecture](/content-images/image-2025-01-02-190448037-1e4e675ccb.webp)

## Nkọwa Miri Emi

### Ihe Ndị Na-arụ Ọrụ Kwesịrị Ịma

Ụzọ ntinye kacha dị mfe ma bụrụ nke a pụrụ ịdabere na ya bụ ebe nchekwa koodu Z3. Z3 gụnyere Zaino dị ka ọrụ nhọrọ:

```bash
docker compose --env-file .env.<network> --profile indexer up -d
```

Buru ụzọ rụọ usoro Z3 nkịtị ma chere ka Zebra mekọrịta tupu ịmalite ọrụ ndị dabere na ya na mainnet ma ọ bụ testnet.

Zaino na-enye ụdị ọrụ netwọk abụọ. Ọrụ gRPC bụ API nke lightwallet na-eji. E zubere ọrụ JSON-RPC maka loopback ma ọ bụ netwọk nzuzo ndị a tụkwasịrị obi, ma ọ bụrụ na e nweghị oyi akwa mpụga na-enye nchebe. Ekpughela ebe ngwụcha JSON-RPC na-enweghị nyocha ikike ma ọ bụ izo ya ezo na ịntanetị ọha.

## Mmejọ A Na-emekarị

**Iwere Zaino dị ka full node.** Zaino abụghị onye na-enyocha. Zebra na-enyocha chain; Zaino na-edepụta data sitere na Zebra.

**Iche na ntinye Z3 niile chọrọ Zaino kwụụrụ onwe ya.** Zallet nwere ike iru Zebra ozugbo n'ime nchịkọta Z3 ndabara. Malite Zaino mgbe ịchọrọ ọrụ indexer kwụụrụ onwe ya maka ndị ahịa si n'èzí.

**Ikwupụta atụmatụ a na-eme atụmatụ ka à ga-asị na etinyela ha n'ọrụ.** README nke Zaino kọwara nkwado gRPC na JSON-RPC dị ka ihe ọrụ ahụ lekwasịrị anya. Lelee ndetu mwepụta na akwụkwọ nkọwa ọrụ dị ugbu a tupu ịkọwa atụmatụ dịka ihe dị ugbu a.

**Ikpughe JSON-RPC n'eleghị anya.** E zubere interface JSON-RPC nke Zaino maka loopback ma ọ bụ netwọk nzuzo ndị a tụkwasịrị obi, ma ọ bụrụ na oyi akwa ọzọ echebeghị ya.

## Ibe Ndị Njikọ

- [Node Lightwallet](/zcash-tech/lightwallet-nodes): sava light wallet na-ejikọ na ha, lightwalletd na Zaino, na otu esi agbanwe n'etiti ha.
- [Zinder](/zcash-tech/zinder), indexer Rust ọzọ, sitere na Zcash Foundation (alpha)
- [Zebra Full Node](/zcash-tech/zebra-full-node): node nke Zaino si na ya agụ data chain ya.
- [Zallet](/zcash-tech/zallet): e-akpa ego full node dị na nchịkọta Z3.
- [Nchịkọta Z3](/zcash-tech/z3-stack): Zebra, Zallet na indexer Zaino nhọrọ e tinyere n'otu ngwugwu.
- [Ntụnyere Ọsọ Indexer: Zaino na Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer): ntụnyere a pụrụ imegharị n'etiti indexer lightwallet abụọ.
- [Full Nodes](/zcash-tech/full-nodes): nkọwa izugbe banyere sọftụwia full node Zcash.
- [Zcash Mmekọrịta e-akpa ego](/zcash-tech/zcash-wallet-syncing): ihe mere e-akpa ego nke nwere nchekwa ji chọọ usoro mmekọrịta.

### Akụrụngwa

* Ebe nchekwa koodu [Zaino GitHub](https://github.com/zingolabs/zaino)
* Mwepụta [Zaino](https://github.com/zingolabs/zaino/releases)
* Akwụkwọ nkọwa e mepụtara [Zaino](https://zingolabs.github.io/zaino/)
* Ebe nchekwa ntinye Z3 [](https://github.com/ZcashFoundation/z3)
* Akwụkwọ nkọwa [Zebra](https://zebra.zfnd.org/)
* Mkparịta ụka gbasara ikike na ọrụ [Zaino](https://forum.zcashcommunity.com/t/zingo-labs-accelerates-zcashd-deprecation-with-zaino/48545)

**Emelitere ikpeazụ:** November 2026
