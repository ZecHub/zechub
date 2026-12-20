<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>


# Zcash Node lightwallet

## TL;DR

* Ọtụtụ ndị mmadụ na-eji Zcash site na e-akpa ego dị mfe, nke anaghị ebudata blockchain niile. Kama nke ahụ, ọ na-agwa sava nke rụcharala ọrụ ahụ okwu.
* Ọtụtụ sava nwere koodu mepere emepe na-arụ protocol e-akpa ego dị mfe (`CompactTxStreamer` / ZIP-307):
  - **lightwalletd** (nke mbụ, Go) — nwere ogologo ndekọ ọrụ; v0.7.0 (Disemba 2026) na-agbakwunye nkwado adreesị Oha NU8 / nke oge mgbe kọmputa quantum gachara.
  - **Zaino** (`zainod`, Rust) — indexer e wuru maka ụwa nke oge mgbe zcashd gachara; ihe nnọchi kpọmkwem maka lightwalletd, nke Umbriel Systems Ltd na-elekọta ugbu a.
  - **ztreamer** (Rust, Zcash Labs) — indexer na-arụ ọrụ ngwa ngwa nke na-enye netwọk ọha [fastz.cash](https://fastz.cash) ike; ọ na-akwado Zakura agbakwunyere n'ime ya ma ọ bụ nke dịpụrụ adịpụ.
  - **zingod** (Zingo Labs) — indexer na-arụ ọrụ n'ezie nke na-arụ ọrụ n'ọsọ dị elu; ebe ọha dị na `zec.global`.
  - **Zinder** (Zcash Foundation, alpha) — indexer ị na-akwado n'onwe gị nke nwere ihe nkwụnye na-arụ ọrụ na lightwalletd yana API nke ya nwere atụmatụ ndị ọzọ.
  - **zero-indexer** (Shielded Labs) — ihu n'ihu pụrụ iche e gosipụtara na ọ bụ nke a pụrụ ịtụkwasị obi; ọ na-achịkọta ma na-agwakọta Azụmahịa na-agafe ókè pool (turnstile) maka inyekwu Nzuzo.
  - Ndị ọzọ (nke a ka na-anwale ma ọ bụ ka dị na mmalite): zebrad’s CompactTxStreamer nke dị n'ime ya, lightwalletd-rs.
* Igodo gị anaghị ahapụ ngwaọrụ gị ma ọlị, sava ahụ enweghịkwa ike imefu ego gị ma ọ bụ gụọ ego ole na memo dị n'ime Azụmahịa ndị e chebere echebe kpamkpam.
* Ihe sava nwere ike ịmata nke ọma bụ Adreesị IP gị na oge ị na-eme ihe — Azụmahịa ndị e chebere echebe na-echebe ihe na-eme na blockchain, ọ bụghị njikọ gị na sava ahụ.
* Tor na-ewepụ njirimara IP; ọ dị na e-akpa ego ndị e wuru n'elu `zcash_client_backend`, ebe na ZODL ọ bụ ntọala dị na Advanced Settings.
* ZODL maka Android (3.20.0 na ndị sochirinụ) na-ezobekwa IP gị na ndabara site na njikọ nzuzo gafee [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http): onye na-ebufe arịrịọ ahụ na-ahụ IP gị ma ọ hụghị arịrịọ gị, ebe ọnụ ụzọ ZODL na-ahụ arịrịọ gị ma ọ hụghị IP gị.
* Ị nwere ike ịgbanwe sava e-akpa ego gị na-eji, ma ọ bụ rụọ nke gị. Sava niile dị n'elu nwere koodu mepere emepe ma na-agụ data site na full node (Zebra ma ọ bụ Zakura).

## Nkọwa Isi

Ọtụtụ ndị mmadụ na-eji Zcash site na e-akpa ego dị mfe, nke anaghị ebudata blockchain niile. Kama nke ahụ, ọ na-agwa sava nke rụcharala ọrụ ahụ okwu. Ibe a na-akọwa ihe sava ndị ahụ bụ, ihe ha nwere ike ịhụ na ihe ha na-apụghị ịhụ gbasara gị, otu esi ebugharị njikọ gị gafee Tor, na otu esi agbanwe sava e-akpa ego gị na-eji.

Ngwanrọ dị iche iche na-enye e-akpa ego dị mfe ọrụ n'oge a. **lightwalletd** bụ ọrụ mbụ e dere na Go. **Zaino** bụ indexer ọhụrụ e dere na Rust, nke e wuru dịka akụkụ nke ọrụ iwepụ zcashd. **ztreamer** bụ indexer Rust na-arụ ọrụ ngwa ngwa nke Zcash Labs mepụtara, nke na-enye netwọk fastz.cash ọha ike. **zingod** bụ indexer na-arụ ọrụ n'ezie nke Zingo Labs mepụtara. **Zinder** bụ indexer Zcash Foundation nke ị na-akwado n'onwe gị (alpha). **zero-indexer** bụ ihu n'ihu pụrụ iche gbasara Nzuzo nke Shielded Labs mepụtara maka Azụmahịa na-agafe ókè pool. Nhọrọ ndị ọzọ ka na-anwale ma ọ bụ nọ na mmalite dịkwa (zebrad CompactTxStreamer nke dị n'ime ya, lightwalletd-rs).

### Ihe sava e-akpa ego dị mfe na-arụ

Sava e-akpa ego dị mfe na-anọ n'etiti e-akpa ego gị na blockchain Zcash, ma na-enye ya nlele chain nke na-eji obere bandwidth. Ọ na-arụrụ gị ọrụ atọ.

Ọ na-enye block ndị dị mkpirikpi. Kama izipu block zuru ezu, ọ na-eziga ụdị dị mkpirikpi nke nwere naanị ihe e-akpa ego chọrọ iji chọpụta Kwụọ ụhwọ e zigara na Adreesị akpa ego ya nke e chebere echebe, chọpụta mmefu nke note ya, ma melite ihe akaebe ya.

Ọ na-ebufe Azụmahịa gị. Mgbe ị na-eziga ego, e-akpa ego gị na-enyefe sava ahụ Azụmahịa ahụ a rụchara, sava ahụ agbasazie ya na netwọk.

Ọ na-aza ajụjụ gbasara chain, dịka ogo chain dị ugbu a na ozi ugwo nke e-akpa ego gị chọrọ.

E-akpa ego gị ka na-arụ ọrụ nzuzo n'ime ngwaọrụ gị. Ọ na-echekwa igodo gị, na-anwale imeghe block nzuzo iji chọta note gị, ma na-ewu ma na-edebanye Azụmahịa n'ime ngwaọrụ gị.

### Ihe sava nwere ike ịhụ na ihe ọ na-apụghị ịhụ

Nke a bụ akụkụ dị mfe imehie. Igodo gị anaghị ahapụ ngwaọrụ gị, mana nke ahụ apụtaghị na sava ahụ amaghị ihe ọ bụla gbasara gị.

Ihe e ji atụ ebe a bụ usoro ihe egwu nke ngwa e-akpa ego [Zcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html); ọ bara uru ịgụ ya nke ọma ma ọ bụrụ na nke a dị gị mkpa. Ọ na-akọwa ụdị ndị iro dị iche iche. Nke dị mkpa maka ibe a bụ onye iro nwere ike ilele okporo ụzọ netwọk dị n'etiti e-akpa ego gị na ịntanetị, nakwa n'etiti sava na ịntanetị. Onye ọ bụla na-arụ sava ahụ nọ n'ọnọdụ ahụ n'otu akụkụ, n'ihi na e-akpa ego gị na-ejikọ ozugbo na sava ha.

Bido n'ihe e chebere. N'agbanyeghị onye iro ọ bụla dị n'ụdị ihe egwu ahụ, gụnyere onye mebiri sava ahụ, ọ …enweghị ike ịmata ihe ọ bụla gbasara igodo nzuzo onye ọrụ (igodo imefu ego, igodo ilele, Mkpuru mgbake, wdg.)…, ọ nweghị ike izu ohi ego gị, ọ pụghịkwa ime ka i zipụ ego ị chọghị izipu. Ego ole na memo dị n'ime Azụmahịa ndị e chebere echebe kpamkpam ka na-anọ na nzobe.

Mgbe ahụ, e nwere ihe a na-echebeghị. Ụdị ihe egwu ahụ depụtara ihe ndị a dịka adịghị ike a maara nke ọma megide onye iro na-elele okporo ụzọ netwọk:

| Adịghị ike | Otu o si eme |
|:--|:--|
| Ịmata onye ị bụ | …Onye iro ahụ maara Adreesị IP onye ọrụ, nke nwere ike ime ka ọ mata onye onye ọrụ bụ n'ezie… |
| Ịmata ihe dị ka ebe ị nọ | Ilele IP gị na …nchekwa data nke na-egosi ebe ndị mmadụ bi iji maa ebe ha nọ… |
| Ịmata na oge i zigara ma ọ bụ nata Azụmahịa e chebere echebe | Izipu …na-eji bandwidth karịa, nke a na-ahụ anya n'agbanyeghị na e zoro njikọ ahụ…. Ụdị ihe egwu ahụ na-akọwa na sava ahụ n'onwe ya na-ahụ mgbe e zigara ma nata ya |
| Ịgụ ọnụ ọgụgụ Azụmahịa ole i mere ka oge na-aga | Otu usoro ojiji bandwidth ahụ, nke a na-elele ogologo oge |
| Ịchọpụta usoro Kwụọ ụhwọ na-eme ugboro ugboro | Ileba anya n'oge ihe omume na-eme |
| Ịmata ma Adreesị ọ̀ bụ nke gị | Onye iro nke marala Adreesị nwere ike …izigara Adreesị ahụ ego ma lelee ma ọ̀ ga-enwe mmụba n'iji bandwidth… site na e-akpa ego gị mgbe ọ na-eweta ya |

Ụdị ihe egwu ahụ na-ekwukwa na ọnọdụ nkịtị na-eche …na onye ọrụ tụkwasịrị onye na-arụ sava lightwalletd obi….

Nkọwa ziri ezi bụ nke a. Sava e-akpa ego dị mfe enweghị ike imefu ego gị, ọ pụghịkwa ịgụ ego ole ma ọ bụ memo dị na Azụmahịa gị e chebere echebe. Ihe ọ nwere ike ịmata nke ọma bụ Adreesị IP gị na oge ị na-eme ihe, ihe abụọ ahụ jikọtara ọnụ nwekwara ike ikwu ọtụtụ ihe gbasara mmadụ. Azụmahịa ndị e chebere echebe na-echebe ihe na-eme na blockchain. Ha anaghị ezobe njikọ gị na sava ahụ n'onwe ha.

## Ihe A Na-ahụ Anya / Ntụnyere

Chee echiche banyere ụlọ akwụkwọ ọha nke nwere akwụkwọ akụkọ niile e bipụtara kemgbe ụwa. Full node bụ onye na-agụ akwụkwọ nke na-eburu ebe nchekwa akwụkwọ ahụ niile laa n'ụlọ. E-akpa ego dị mfe bụ onye na-agụ akwụkwọ nke na-arịọ onye na-elekọta ụlọ akwụkwọ maka nchịkọta kwa ụbọchị kama nke ahụ — obere mpempe akwụkwọ nwere naanị ihe ga-ezuru iji mata ma ihe ọ bụla metụtara ya.

A kaa nchịkọta ahụ akara: onye na-elekọta ụlọ akwụkwọ na-achịkọta ya n'amaghị ihe ndị dị gị mkpa, gị onwe gị emeghe ya n'ụlọ site na iji igodo nke gị. Nke ahụ bụ block dị mkpirikpi, imeghe ya bụkwa nnwale imeghe ihe nzuzo n'ime ngwaọrụ gị.

Ma onye na-elekọta ụlọ akwụkwọ ka na-ahụ onye batara, oge ọ batara, na ibu ngwugwu o buru pụọ. Nke ahụ bụ Adreesị IP na oge — a na-ahụ ha site n'oche ọrụ, n'agbanyeghị etu e si kaa envelopu ahụ akara nke ọma. Tor bụ ihe dị ka izipu onye ozi na-amaghị aha ya: onye na-elekọta ụlọ akwụkwọ ka na-enyefe otu ngwugwu ahụ, mana ọ maghịzi ụlọ onye ọ na-aga.

## Nkọwa Omimi

### Ibugharị njikọ gafee Tor

Tor na-ekewapụ njikọ dị n'etiti Adreesị IP gị na okporo ụzọ netwọk e-akpa ego gị, nke na-ewepụ njirimara kacha pụta ìhè dị na tebụl dị n'elu.

Nkwado dị na ụlọ akwụkwọ Rust nke ọtụtụ e-akpa ego Zcash na-eji dịka ntọala. zcash_client_backend nwere modul Tor e wuru n'elu [Arti](https://tpo.pages.torproject.net/core/arti/), mmejuputa Rust nke Tor, ka e-akpa ego nwee ike ibugharị mmekọrịta, mgbasa ozi Azụmahịa, na ịchọ ọnụ ahịa gafee Tor n'ebughị onye ahịa Tor dị iche.

Ndị mmepe Zaino na-ekwu otu ihe ahụ, na-atụ aka ozugbo na ụdị ihe egwu ahụ: …ọ dị mkpa iji usoro njem data na-amaghị aha (dịka Nym ma ọ bụ Tor) iji zoo njirimara ndị ahịa n'aka sava na-edepụta Zcash….

Na **ZODL**, Tor bụ ntọala dị na Advanced Settings. Ihe e dere maka mwepụta e-akpa ego ahụ na-agwa ndị ọrụ ka ha jiri ọnọdụ njikọ aka ha tinyere …ịgbalite Tor na Advanced Settings… ma ọ bụrụ na ha …chọrọ ibelata mkpughe metadata…. Ngwa ahụ na-enyekwa ịgbalite Tor tupu i weghachite e-akpa ego, nke bụ oge a gaara ejikọ IP ọhụrụ na akụkọ ihe mere eme e-akpa ego niile.

Ihe abụọ ị kwesịrị ịma. Tor na-ezobe IP gị n'aka sava ahụ, mana ọ naghị agbanwe ihe sava ahụ na-amụta site n'arịrịọ ị na-eme. Ibugharị njikọ n'ime onion na-eme ka ọ dị nwayọ, ya mere mmekọrịta na-ewekwu oge. Ịrụ sava nke gị na-ewepụ nsogbu ntụkwasị obi n'ụzọ ọzọ, n'ihi na ọ bụ gị na-arụ ya.

### Njikọ nzuzo gafee OHTTP

Kemgbe 3.20.0 (Nọvemba 2026), ZODL maka Android na-ejikọ na sava ya site na [Oblivious HTTP](/zcash-tech/oblivious-http) na ndabara. E-akpa ego ahụ na-emechi arịrịọ nke ọ bụla maka ọnụ ụzọ OHTTP nke ZODL, ma na-eziga ya site n'aka onye na-ebufe arịrịọ nke onye nwe ya nọọrọ onwe ya na-arụ. Onye na-ebufe arịrịọ ahụ na-ahụ Adreesị IP gị ma ọ hụghị arịrịọ ahụ; ọnụ ụzọ ahụ na lightwalletd dị n'azụ ya na-ahụ arịrịọ ahụ mana naanị Adreesị onye na-ebufe arịrịọ. Nke a na-echebe gị naanị ma ọ bụrụ na ndị na-arụ onye na-ebufe arịrịọ na ọnụ ụzọ ahụ ejikọtaghị ndekọ ha ọnụ, ọ na-echebekwa naanị sava nke ZODL, ọ bụghị sava ahaziri iche ị họpụtara n'onwe gị.

### Sava e-akpa ego dị mfe dị ugbu a

Ndị a niile na-arụ ọrụ gRPC ahụ (ma ọ bụ na-ezube ịrụ ya) nke e kọwara na ebe nchekwa [lightwallet-protocol](https://github.com/zcash/lightwallet-protocol), ma ọ bụ ha na-anọ n'ihu otu n'ime ha. E-akpa ego na-arụ ọrụ na otu n'ime ha na-arụkarịkwa ọrụ na ndị ọzọ; ihe dị iche bụ ọsọ, atụmatụ, ogo mmepe, ihe mgbakwunye gbasara Nzuzo, na otu ha si enweta data chain.

| Sava | Ọnọdụ (Disemba 2026) | N'azụ ya | Ihe ndị ọzọ |
|:--|:--|:--|:--|
| **lightwalletd** | Na-arụ ọrụ n'ezie | JSON-RPC → Zebra / Zakura | Mmejuputa Go mbụ. v0.7.0 (Disemba 2026) na-agbakwunye nkwado NU8 (Adreesị Oha PQ, nyocha ZIP 248 v7). Ọdụ ụgbọ mmiri ndabara `:9067`. |
| **Zaino** (`zainod`) | Nwere ike ịrụ ọrụ n'ezie | JSON-RPC ma ọ bụ ọnọdụ Zebra nke otu igwe | Indexer Rust nke otu Zingo mepụtara. Mwepụta ọhụrụ dị ihe dị ka 0.11.0. Nkwado NU7 dị na ngalaba `feat/nu7`. TLS na-arụ ọrụ na ndabara. Ọ bụ ihe nnọchi lightwalletd kpọmkwem. |
| **ztreamer** | Na-arụ ọrụ n'ezie (fastz.cash) | Zakura agbakwunyere n'ime ya ma ọ bụ nke dịpụrụ adịpụ | Indexer Rust na-arụ ọrụ ngwa ngwa nke Zcash Labs mepụtara. v0.2+ na-agbakwunye ọnọdụ dịpụrụ adịpụ (mekọrịta site na snapshot, peer, ma ọ bụ Zakura dịpụrụ adịpụ) na P2P CompactTxStreamer. Ọ na-enye netwọk [fastz.cash](https://fastz.cash) mpaghara ike. |
| **zingod** | Na-arụ ọrụ n'ezie | Validators + index mpaghara | Indexer Zingo Labs. Ọsọ ọrụ dị elu, dị njikere maka NU7. Ebe ọha `zec.global`. Otu protocol ahụ na lightwalletd. |
| **Zinder** | Mmalite / alpha | Index nke ya + ihe nkwụnye | Indexer Zcash Foundation ị na-akwado n'onwe gị. Ọ na-eji CompactTxStreamer site na ihe nkwụnye ndakọrịta (ma nwee API WalletQuery nke ya nwere atụmatụ ndị ọzọ). Ọ na-agụ data site na Zebra ma ọ bụ Zakura. Ebe TLS ọha dị. |
| **zero-indexer** | Pụrụ iche, na-arụ ọrụ n'ezie | Ngwa nkwụnye n'ihu sava e-akpa ego dị mfe dị adị | Ihu n'ihu Shielded Labs e gosipụtara na ọ bụ nke a pụrụ ịtụkwasị obi. Ọ na-achịkọta ma na-agwakọta Azụmahịa na-agafe ókè pool (turnstile) (Orchard na Sapling migrations) ka onye na-arụ ya ghara ijikọ IP na ego ekpughere n'ụzọ dị mfe. Adreesị sava a ga-eji dochie nke dị ugbu a maka e-akpa ego na-akwado ya. |
| **zebrad native** | Nnwale | N'ime usoro ahụ | CompactTxStreamer dị n'ime Zebra n'onwe ya (e jikọtara ya n'etiti afọ 2026). Plaintext naanị, enweghị TLS. Kwesịrị ekwesị maka loopback / mmepe; ekwesịghị ikpughe ya n'ihu ọha. |
| **lightwalletd-rs** | Beta | JSON-RPC zebrad ma ọ bụ ọnọdụ e tinyere n'otu ebe | Ndegharị Rust. TLS na ndabara. Enyochabeghị ya; ebe ọha na-akwado ya pere mpe. |

**Ihe gbasara NU8 (ọrụ ya malitere na 17 Disemba 2026 na block 3,685,000):** Sava na e-akpa ego kwesịrị imelite iji na-akwado Adreesị Oha nke oge mgbe kọmputa quantum gachara na usoro Azụmahịa ọhụrụ. lightwalletd 0.7.0 bụ ụdị ntụaka maka mmelite ahụ; sava ndị ọzọ na-arụ ọrụ iji kwado ya.

### Zaino, indexer Rust

[Zaino](/zcash-tech/zaino) bụ indexer nke otu Zingo dere na Rust, nke e wuru iji dochie lightwalletd dịka akụkụ nke ọrụ iwepụ zcashd. Ọ na-enye light client, full client, na ndị na-egosi block ọrụ, na-agụ data chain nke Zebra ma ọ bụ full validator Zakura nwere.

A ka na-arụsi ọrụ ike n'ịzụlite ya. Mwepụta ọhụrụ (ihe dị ka 0.11.0) na-eme ka ọrụ ọtụtụ ihe n'otu oge ka mma ma na-agbakwunye atụmatụ dịka `GetStandardFee`. Nkwado NU7 dị na ngalaba `feat/nu7`. Ebumnuche ya bụ ịnọgide na-arụkọ ọrụ na lightwalletd n'ụdị ochie ebe o kwere omume, ka e-akpa ego nwee ike jikọọ na ya n'emegharịghị koodu ha. TLS na-arụ ọrụ na ndabara ma ọ bụrụ na agbanyụghị ya n'amaghị ama.

Zaino nwere ibe nke ya nwere eserese gbasara nhazi ya, ya mere ibe a na-akọwa naanị ọrụ ya dịka sava e-akpa ego dị mfe.

### ztreamer na fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer) bụ indexer Zcash na-arụ ọrụ ngwa ngwa na sava e-akpa ego dị mfe nke Zcash Labs dere na Rust. E mere ya ka ọ zaghachi ngwa ngwa ma rụọ ọtụtụ ọrụ, ọ na-enyekwa netwọk indexer ọha [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) ike (e kwuputara ya na 19 Nọvemba 2026).

fastz.cash na-arụ sava ọnụ ụzọ mpaghara (ugbu a na Frankfurt, London, Virginia, Oregon, São Paulo, Singapore, na Osaka). Mpaghara nke ọ bụla nwere full node nke ya na index ztreamer dị n'ime ya. TLS na-akwụsị n'ebe node dị. Oge etiti a tụrụ iji nweta nzaghachi mbụ maka oku GetLatestBlock bụ ihe dịka 35 ms n'ụwa niile. A kọrọ na mmekọrịta n'etiti ogo block na-adị ihe ruru ugboro ~3 ngwa ngwa karịa lightwalletd ndị ọhụrụ, yana obere ebe index na-ewe (~18 GB), nke na-eme ka itinye ebe ọnụ ụzọ ndị ọzọ kwe omume.

Ọnọdụ na ebe njedebe kacha nso: [status.fastz.cash](https://status.fastz.cash).

**Ihe gbasara Nzuzo:** fastz.cash na-arụkwa ọrụ wallet-pir nke Valar Group. Ndị ọrụ Vizor nwere ike iji ya ugbu a maka ajụjụ mmekọrịta nzuzo nke na-ebelata metadata sava na-amụta gbasara note ma ọ bụ oke data a na-arịọ. Nke a bụ ọkwa Nzuzo ọzọ n'elu ụdị ihe egwu e-akpa ego dị mfe a kọwara n'elu; ọ naghị anọchi Tor ma ọ bụ nhọrọ onye na-arụ sava ahụ.

ztreamer nwere koodu mepere emepe, a pụkwara ịrụ ya n'onwe gị (Zakura node agbakwunyere n'ime ya ma ọ bụ ọnọdụ dịpụrụ adịpụ — mekọrịta site na snapshot, peer ztreamer ọzọ, ma ọ bụ Zakura node dịpụrụ adịpụ). Dịka lightwalletd na Zaino, ọ na-enye protocol e-akpa ego dị mfe site na gRPC. A ka na-arụsi ọrụ ike n'ịzụlite ya, a na-ejikwa ya dịka akụrụngwa mmepụta yana ebe a na-anwale mmelite protocol e-akpa ego dị mfe n'ọdịnihu. v0.2+ gbakwunyere ọnọdụ dịpụrụ adịpụ na nkwado P2P CompactTxStreamer.

### zingod

[zingod](https://zingolabs.org/zingod/) bụ indexer na-arụ ọrụ n'ezie nke Zingo Labs mepụtara. Ọ na-eso otu validator tụkwasịrị obi ma ọ bụ karịa (Zebra ma ọ bụ Zakura), na-ewu index nke ya, ma na-enye ọrụ gRPC CompactTxStreamer ọkọlọtọ. Ọ na-arụ ọrụ n'ọsọ dị elu ma dị njikere maka NU7. Ebe ọha dị na `zec.global` (ọnọdụ dị na [status.zec.global](https://status.zec.global)).

### Zinder

[Zinder](/zcash-tech/zinder) bụ indexer Zcash ị na-akwado n'onwe gị, nke e dere na Rust ma Zcash Foundation bipụtara. Ọ na-agụ chain otu ugboro site na full node Zebra ma ọ bụ Zakura, na-echekwa nlele ya nke na-agbanwebeghị (e jikọtara ya na …epoch…), ma na-enye ọtụtụ e-akpa ego, ngwa, na ndị na-egosi block nlele ahụ n'otu oge.

Ụzọ abụọ isi jikọọ:

- Ihe nkwụnye dakọtara na lightwalletd nke na-eji `CompactTxStreamer`, ka e-akpa ego dị mfe dị adị nwee ike jikọọ na ya n'enweghị mgbanwe koodu.
- API gRPC `WalletQuery` nke Zinder n'onwe ya nwere atụmatụ ndị ọzọ maka ndị ahịa chọrọ ike karịa.

Ọ ka nọ na alpha. A ka na-agbanwe API nke dị n'ime ya, nhazi nchekwa data, na nhazi ebe a na-arụ ya. Foundation na-arụ ebe ọha TLS maka ma ihe nkwụnye ahụ ma API nke dị n'ime ya. Igodo na nyocha ihe e chebere echebe ka na-anọ n'ime e-akpa ego.

Lee ibe [Zinder](/zcash-tech/zinder) raara nye ya maka nhazi, ihe achọrọ (archive node, ụdị Zebra/Zakura ụfọdụ), na ntọala.

### zero-indexer

[zero-indexer](https://github.com/ShieldedLabs/zero-indexer) bụ ihu n'ihu pụrụ iche e gosipụtara na ọ bụ nke a pụrụ ịtụkwasị obi, nke [Shielded Labs](https://shieldedlabs.net) wuru. Ọ bụghị ihe nnọchi sava e-akpa ego dị mfe e mere maka ọrụ niile. Ọ na-anọ n'ihu sava e-akpa ego dị mfe dị adị, e mekwara ya maka nsogbu Nzuzo pụrụ iche nke Azụmahịa na-agafe ókè pool (turnstile).

Mgbe note e chebere echebe gafere ókè pool (dịka mgbe a na-ebufe ya pụọ na Orchard ma ọ bụ Sapling), ego ole ya na-apụta n'ihu ọha na chain dịka atụmatụ si dị, ka e nwee ike nyochaa turnstile. N'ihi ya, onye na-arụ sava e-akpa ego dị mfe nkịtị nwere ike ijikọ Adreesị IP zitere Azụmahịa ahụ na ego ahụ ekpughere. zero-indexer na-ebelata njikọ ahụ:

- **Shim** nta (na-arụ n'ime ebe e mechiri emechi ma gosi na ọ bụ nke a pụrụ ịtụkwasị obi) na-anọ n'ihu sava e-akpa ego dị mfe nkịtị.
- Shim ahụ na-enyefe Azụmahịa ndị na-agafe ókè pool n'aka **hub**.
- Ihe dị ka block 60 ọ bụla (ihe dị ka nkeji 25), hub na-enyocha ma bipụta otu ahụ e gwakọtara.
- A na-esikwa na hub achọ Azụmahịa ka onye na-arụ ya ghara ilele e-akpa ego na-eweta Azụmahịa o zipụrụ n'ụzọ dị mfe.

Shim zero-indexer na-arụ otu protocol e-akpa ego dị mfe ahụ (ZIP-307), ya mere maka e-akpa ego na-akwado ya, naanị ihe a na-agbanwe bụ Adreesị sava. Ihe atụ ọha gụnyere `zero.zec.rocks:443` na `shield.fastz.cash:443`. A na-ebipụta ọnọdụ attestation na [ZecBlock](https://zecblock.com/network/attestations).

Ọ bara uru karịsịa ma ọ bụrụ na ị na-ebufe ego n'etiti pool ma chọọ nchebe ọzọ megide onye na-arụ sava ijikọ IP gị na ego ekpughere. Ọ bụ nhọrọ maka mmekọrịta na izipu ego nkịtị e chebere echebe.

### Ịrụ nke gị

Nhọrọ kacha sie ike bụ ịbụ onye na-arụ ya n'onwe gị, nke na-ewepụ ajụjụ ntụkwasị obi kpamkpam. Sava ndị nwere koodu mepere emepe bụ:

- [lightwalletd](https://github.com/zcash/lightwalletd) (Go)
- [Zaino](https://github.com/zingolabs/zaino) (Rust)
- [ztreamer](https://github.com/zcashlabs/ztreamer) (Rust)
- [zingod](https://zingolabs.org/zingod/) (Zingo Labs)
- [Zinder](/zcash-tech/zinder) (Zcash Foundation, alpha)
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) (Shielded Labs, ihu n'ihu pụrụ iche)

Ha na-agụ data site na full validator, ya mere ị ga-achọkwa [Zebra](/zcash-tech/zebra-full-node) ma ọ bụ Zakura. Nhazi nkịtị:

- Zebra ma ọ bụ Zakura + lightwalletd
- Zebra ma ọ bụ Zakura + Zaino
- Zakura (nke agbakwunyere n'ime ya ma ọ bụ nke dịpụrụ adịpụ) + ztreamer
- Zebra ma ọ bụ Zakura + zingod
- Zebra ma ọ bụ Zakura + Zinder (tinyere ihe nkwụnye lightwalletd ya)
- Sava e-akpa ego dị mfe dị adị + shim zero-indexer (maka Nzuzo turnstile)

A na-eji [Zcash Stack](/guides/zcash-stack) arụ sava zec.rocks, nke bụ Helm chart nwere koodu mepere emepe na ngwa Compose Docker nke na-arụkọ Zebra na lightwalletd (ma ọ bụ Zaino).

## Ihe Pụtara n’Omume

### Ndepụta Sava

Dashboard [hosh.zec.rocks](https://hosh.zec.rocks/zec) na-enyocha sava ọha na ahụike ha, ọ bụkwa ebe a ga-elele ihe na-arụ ọrụ n’ezie. [status.zec.rocks](https://status.zec.rocks/) na-egosi ọnọdụ ọrụ. Maka netwọk fastz.cash, lee [status.fastz.cash](https://status.fastz.cash). Maka zingod, lee [status.zec.global](https://status.zec.global).

Sava ndị edepụtara na dashboard ọha n’oge e dere nke a:

| Sava | Ihe ndị e kwesịrị ịma |
|:--|:--|
| zec.rocks:443 | Edepụtakwa ebe njikọ mpaghara n’akụkụ ya na na.zec.rocks, eu.zec.rocks, ap.zec.rocks na sa.zec.rocks |
| zec-node.cakewallet.com:443 | Ọ dị na ngalaba Cake Wallet |
<<<<<<< Updated upstream
| zec.0xrpc.io:443 | 0xRPC na-arụ ya; ọ na-enye ebe njikọ ọha n’efu maka ọtụtụ chain ma na-arịọ onyinye iji kwụọ ụgwọ ikike ọrụ |
| zaino.unsafe.zec.rocks:443 | Ọ bụ ihe atụ Zaino. Rịba ama aha sava ahụ ma were ya dịka ihe nnwale |
| testnet.zec.rocks:443 | Testnet, yana ihe atụ testnet Zaino e depụtara na zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Netwọk ztreamer ọha nke Zcash Labs na-arụ. Lelee status.fastz.cash maka ebe njikọ mpaghara na ahụike ha. |
| zec.global | Ebe njikọ ọha zingod nke Zingo Labs. Lelee status.zec.global. |
| zero.zec.rocks:443 | zero-indexer (Shielded Labs). Mekọọrịta dịka ọ na-adị; Azụmahia turnstile Orchard/Sapling na-aga n’ebe etiti nke ọtụtụ mmadụ na-ekekọrịta, nke na-ebipụta ha mgbe o jikọtara ma gbanwee usoro ha. Ọnọdụ nkwenye dị na [ZecBlock](https://zecblock.com/network/attestations). |
| shield.fastz.cash:443 | Sava zero-indexer nke Zcash Labs, nwere otu atụmatụ ahụ dị ka zero.zec.rocks. |
=======
| zec.0xrpc.io:443 | 0xRPC na-arụ ya, ha na-enyekwa ebe njedebe ọha n'efu maka chain dị iche iche ma na-arịọ onyinye iji kwụọ ụgwọ ikike ọrụ |
| zaino.unsafe.zec.rocks:443 | Ọ bụ ihe atụ Zaino. Rịba ama aha nnabata ahụ, were ya dịka nke a ka na-anwale |
| testnet.zec.rocks:443 | Testnet, e depụtakwala ihe atụ testnet Zaino na zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Netwọk ztreamer ọha nke Zcash Labs na-arụ. Lelee status.fastz.cash maka ebe njedebe mpaghara na ahụike ha. |
| zero.zec.rocks:443 | [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) na-arụ ọrụ: mekọrịta dịka ị na-emebu; Orchard Azụmahịa na-aga n'ebe etiti nke ọtụtụ mmadụ na-ekekọrịta, nke na-ebipụta ha. Ọnọdụ nkwenye dị na [ZecBlock](https://zecblock.com/network/attestations) |
| shield.fastz.cash:443 | Sava zero-indexer nke Zcash Labs, nwere otu nhazi ahụ dịka zero.zec.rocks |
>>>>>>> Stashed changes

Lelee dashboard kama ịtụkwasị ndepụta a obi. Ndị na-arụ sava na-abịa na-apụ, ibe dị ka nke a anaala oge.

### Ịgbanwe sava dị na e-akpa ego gị

Ọ bara uru ime nke a ma ọ bụrụ na ịchọrọ ịhọrọ onye ọrụ ị tụkwasịrị obi, kesaa ọrụ n’etiti ndị ọrụ, ma ọ bụ tụọ aka na nke gị.

Ụzọ menu ndị dị n’okpuru ziri ezi mgbe emelitere ibe a, mana ihu e-akpa ego na-agbanwe, ya mere were ha dịka nduzi, ọ bụghị ụzọ a ga-eso kpọmkwem. Chọọ Advanced Settings ma ọ bụ nhọrọ sava.

#### ZODL

A na-akpọbu ya Zashi. Pịa akara gia dị n’elu aka nri, mesịa Advanced Settings. Tor dịkwa n’otu ihuenyo ahụ. ZODL na-enyekwa ụzọ mkpirisi Switch server mgbe sava oge ochie kpatara ọdịda mmekọrịta.

Na Android kemgbe 3.20.0, ihuenyo sava nwere ụdị njikọ atọ: **Private** (sava nke ZODL site na OHTTP, nke ndabara), **Public** (sava ọha kacha ọsọ, nke na-agbanwe n’onwe ya) na **Manual** (sava ị họọrọ, gụnyere nke omenala). Sava omenala edobere tupu mmelite ahụ na-anọ otu ọ dị.

#### Zkool

Onye nọchiri Ywallet, nke otu onye mmepụta ahụ mepụtara (a naghịzi elekọta Ywallet n’onwe ya, ọ gaghịkwa eso netwọk ahụ mgbe Ironwood gasịrị). Pịa akara gia (Open Settings) dị n’elu ihuenyo akaụntụ, mesịa chọọ oghere Light Node Server. Bọtịnụ ndepụta dị n’akụkụ ya na-ahọrọ n’ime sava ndị amaara, ebe ngbanwe Direct / Tor / Nym / Proxy dị n’okpuru na-ahazi otu e-akpa ego si ejikọ.

#### Zingo

Pịa akara menu ahịrị atọ dị n’elu aka ekpe, mesịa Settings, wee gbadaa.

![Zingo server settings](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

Pịa akara menu ahịrị atọ dị n’elu aka ekpe, mesịa Settings, ma mesịa Advanced.

![eZcash server settings](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

E sere onyonyo ndị ahụ na Maachị 2025, ngwa ndị ahụ ewepụtakwala nsụgharị ọhụrụ kemgbe ahụ, ya mere bọtịnụ nwere ike ịkwaga.

## Mmehie Ndị A Na-emekarị

**Iche na sava nwere ike ịgụ Azụmahia gị**. Ọ gaghị ekwe omume. Igodo gị na-anọ n’ekwentị ma ọ bụ kọmputa gị, ego na memo ndị dị n’ime Azụmahia e chebere echebe nke ọma na-anọkwa na Nzobe ederede — ọbụna megide onye iro meriri sava ahụ.

**Ịgụ “nke e chebere echebe” dịka “njikọ na-enweghị aha”**. Azụmahia e chebere echebe na-echebe ihe na-aga na blockchain. Adreesị IP gị na oge ị na-arụ ọrụ bụ ọkwa dị iche, ọ bụkwa kpọmkwem ọkwa ahụ ka sava na-ahụ.

**Iche na Tor na-ewepụ akara niile**. Tor na-ezobe Adreesị IP gị n’aka sava, mana ọ naghị agbanwe ihe sava na-amụta site n’arịrịọ ị na-eziga, ọ na-agbakwụnyekwa oge na mmekọrịta.

**Ịtụkwasị ndepụta sava dị n’ibe wiki obi**. Ndị na-arụ sava na-abịa na-apụ. Lelee [hosh.zec.rocks](https://hosh.zec.rocks/zec) na [status.fastz.cash](https://status.fastz.cash) ka ị mara ihe na-arụ ọrụ n’ezie tupu ị tụọ e-akpa ego gị aka n’ihe ọ bụla.

## Nchịkọta

E-akpa ego dị mfe na-enye gị pool e chebere echebe n’enweghị mkpa ohere diski, nke bụ mgbanwe dị mma. Naanị ghọta nke ọma ihe ị na-agbanwe. Sava enweghị ike ịnara ego gị ma ọ bụ ịgụ ego e chebere echebe, mana o nwere ohere dị mma ịhụ Adreesị IP gị na mgbe ị na-eme Azụmahia. Ziga njikọ gị site na Tor, jiri nlezianya họrọ onye na-arụ sava gị, ma ọ bụ rụọ nke gị.

## Ibe Ndị Njikọ

- [Onye Nwere Ike Ịhụ Zcash Payment](/start-here/who-can-see-your-zcash-payment) — nkọwa maka ndị mbido gbasara otu ajụjụ ahụ.
- [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) — otú njikọ nzuzo nke ZODL si ezobe Adreesị IP gị n’aka sava ya, na otú o si dị iche na Tor.
- [Ihe Ihe Nyocha Block Pụrụ Ịhụ](/zcash-tech/what-a-block-explorer-can-see) — ihe a na-ahụ na on-chain, ma e jiri ya tụnyere ihe a na-ahụ na sava.
- [Zaino](/zcash-tech/zaino) — eserese nhazi na ọrụ sara mbara nke indexer Rust.
- [Zinder](/zcash-tech/zinder) — indexer alpha nke Zcash Foundation, nke na-ejere e-akpa ego dị mfe ozi site na ihe nkwụnye dabara na lightwalletd.
- [Zebra Full Node](/zcash-tech/zebra-full-node) — validator nke sava e-akpa ego dị mfe na-agụ.
- [Zakura Node](/zcash-tech/zakura-node) — full node ọzọ (nke e si na Zebra kewaa, nwere pruning na snapshot).
- [Zcash Mmekọrịta e-akpa ego](/zcash-tech/zcash-wallet-syncing) — otú e si arụ ọrụ na compact blocks sava na-eziga site na e-akpa ego gị.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — indexer Rust nwere nnukwu ọsọ nke netwọk fastz.cash na-eji.
- [zingod](https://zingolabs.org/zingod/) — indexer mmepụta Zingo Labs.
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) — ihu n’ihu Shielded Labs nke enwetara asambodo maka mgbanwe gafee oke pool nzuzo.

**Emelitere ikpeazụ:** Disemba 2026
