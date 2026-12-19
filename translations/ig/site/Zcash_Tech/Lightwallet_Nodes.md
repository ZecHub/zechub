<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>


# Zcash Node Lightwallet

## TL;DR

* Ọtụtụ mmadụ na-eji Zcash site na e-akpa ego dị mfe (light wallet), nke na-adịghị ebudata blockchain dum. Kama nke ahụ, ọ na-agwa sava nke rụchaalarị ọrụ ahụ okwu.
* Ngwanrọ atọ ka a na-ejikarị enye e-akpa ego dị mfe ọrụ taa: **lightwalletd** (nke mbụ, Go), **Zaino** (Rust indexer), na ztreamer (Rust indexer na-arụ ọrụ ọsọ dị elu sitere na Zcash Labs nke na-arụ netwọk fastz.cash ọha).
* Igodo gị anaghị ahapụ ngwaọrụ gị, sava ahụ enweghịkwa ike imefu ego gị ma ọ bụ gụọ ego ole na memo dị n'ime Azụmahia ndị e chebere echebe kpamkpam.
* Ihe sava ahụ nwere ohere ịmụta nke ọma bụ Adreesị IP gị na oge ọrụ gị — Azụmahia ndị e chebere echebe na-echebe ihe na-eme na blockchain, ọ bụghị njikọ gị na sava ahụ.
* Tor na-ewepụ ihe nchọpụta Adreesị IP; ọ dị na e-akpa ego ndị e wuru na `zcash_client_backend`, na na ZODL ọ bụ ntọala dị na Advanced Settings.
* ZODL maka Android (3.20.0 na ndị ọhụrụ) na-ezokwa Adreesị IP gị na ndabara site na njikọ nzuzo gafee [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http): onye na-ebufe ozi na-ahụ Adreesị IP gị mana ọ naghị ahụ arịrịọ gị, ebe ọnụ ụzọ ZODL na-ahụ arịrịọ gị mana ọ naghị ahụ Adreesị IP gị.
* Ị nwere ike ịgbanwe sava e-akpa ego gị na-eji, ma ọ bụ mee nke gị — lightwalletd, Zaino, na ztreamer niile bụ isi mmalite ha mepere emepe.

## Nkọwa bụ Isi

Ọtụtụ mmadụ na-eji Zcash site na e-akpa ego dị mfe, nke na-adịghị ebudata blockchain dum. Kama nke ahụ, ọ na-agwa sava nke rụchaalarị ọrụ ahụ okwu. Ibe a na-akọwa ihe sava ndị ahụ bụ, ihe ha nwere ike ịhụ na ihe ha na-enweghị ike ịhụ gbasara gị, otu esi eduzi njikọ gị gafee Tor, na otu esi agbanwe sava e-akpa ego gị na-eji.

Ngwanrọ atọ ka a na-ejikarị enye e-akpa ego dị mfe ọrụ taa. **lightwalletd** bụ ọrụ mbụ, e ji Go dee ya. **Zaino** bụ indexer ọhụrụ e ji Rust dee, nke e wuru dịka akụkụ nke ọrụ iwepụ zcashd. ztreamer bụ Rust indexer na-arụ ọrụ ọsọ dị elu sitere na Zcash Labs nke na-arụ netwọk fastz.cash ọha.

### Ihe sava e-akpa ego dị mfe na-arụ

Sava e-akpa ego dị mfe dị n'etiti e-akpa ego gị na blockchain Zcash, na-enye ya nlele chain nke na-eji obere bandwidth. Ọ na-emere gị ihe atọ.

Ọ na-eje ozi block ndị dị mkpirikpi. Kama block dum, ọ na-eziga ụdị dị mkpirikpi nke nwere naanị ihe e-akpa ego chọrọ iji chọpụta Kwụọ ụhwọ ezigara Adreesị akpa ego ya nke e chebere echebe, chọpụta mmefu nke note ya, na imelite ndị akaebe ya.

Ọ na-ebufe Azụmahia gị. Mgbe i zigara ego, e-akpa ego gị na-enye sava ahụ Azụmahia e mechara, sava ahụ ewee gbasaa ya na netwọk.

Ọ na-aza ajụjụ chain, dịka ịdị elu dị ugbu a na ozi ugwo e-akpa ego gị chọrọ.

E-akpa ego gị ka na-arụ ọrụ nzuzo n'ime ngwaọrụ gị. Ọ na-ejide igodo gị, na-anwale imeghe block iji chọta note gị, ma na-ewu ma na-edebanye Azụmahia na ngwaọrụ gị.

### Ihe sava ahụ nwere ike ịhụ na ihe ọ na-enweghị ike ịhụ

Nke a bụ akụkụ dị mfe imehie. Igodo gị anaghị ahapụ ngwaọrụ gị, mana nke ahụ apụtaghị na sava ahụ amaghị ihe ọ bụla gbasara gị.

Ihe ntụaka ebe a bụ ihe nlereanya iyi egwu ngwa e-akpa ego [Zcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html), nke bara uru ịgụ n'uju ma ọ bụrụ na ihe a na-eche banyere gị. Ọ na-akọwa ụdị ndị iro dị iche iche. Onye dị mkpa n'ime ibe a bụ onye iro nwere ike ileba anya n'okporo ụzọ data dị n'etiti e-akpa ego gị na ịntanetị, na n'etiti sava ahụ na ịntanetị. Onye ọ bụla na-arụ sava ahụ nọ n'ọnọdụ ahụ n'otu akụkụ, n'ihi na e-akpa ego gị na-ejikọ ha ozugbo.

Bido n'ihe e chebere. Megide onye iro ọ bụla dị n'ihe nlereanya ahụ, gụnyere onye mebiri sava ahụ, ọ …enweghị ike ịmụta ihe ọ bụla gbasara ihe igodo nzuzo onye ọrụ nwere (igodo mmefu, igodo nlele, mkpụrụokwu mgbake, wdg)…; ọ nweghị ike izuru ego gị, ọ nweghịkwa ike ime ka i zipụ ego ịbughị n'obi izipu. Ego ole na memo dị n'ime Azụmahia ndị e chebere echebe kpamkpam ka na-anọgide na nzobe.

E nwekwara ihe a na-echebeghị. Ihe nlereanya iyi egwu ahụ depụtara ihe ndị a dịka adịghị ike amaara ama megide onye iro na-enyocha okporo ụzọ data:

| Adịghị ike | Otu |
|:--|:--|
| Ịmata onye ị bụ | …Onye iro maara Adreesị IP onye ọrụ, nke nwere ike ime ka ọ mata onye ọrụ n'ezie… |
| Ịmata ihe dịka ebe ịnọ | Ilele Adreesị IP gị n'ime …ebe nchekwa data geolocation iji tụọ ebe ha nọ… |
| Ịmata na mgbe i zigara ma ọ bụ nata Azụmahia e chebere echebe | Izipu …na-eji bandwidth karịa, nke a na-ahụ n'agbanyeghị na ezobere njikọ ahụ…. Ihe nlereanya ahụ kwuru na sava ahụ n'onwe ya na-ahụ omume izipu na ịnara |
| Ịgụ ole Azụmahia i mere ka oge na-aga | Otu usoro ojiji bandwidth ahụ, nke a na-ahụ ruo ogologo oge |
| Ịmata usoro Kwụọ ụhwọ na-eme ugboro ugboro | Ịhụ mgbe ọrụ na-eme |
| Ịmata ma Adreesị ọ bụ nke gị | Onye iro maralarị Adreesị nwere ike …iziga ego na Adreesị ahụ ma lee ma bandwidth e-akpa ego gị na-eji ebili… mgbe ọ na-eweta ya |

Ihe nlereanya ahụ kwukwara na ọnọdụ nkịtị na-eche na …mmekọrịta ntụkwasị obi dị n'etiti onye ọrụ na onye na-arụ sava lightwalletd….

Ya mere, nchịkọta ziri ezi bụ nke a. Sava e-akpa ego dị mfe enweghị ike imefu ego gị, ọ pụghịkwa ịgụ ego ole ma ọ bụ memo dị na Azụmahia gị e chebere echebe. Ihe o nwere ohere ịmụta nke ọma bụ Adreesị IP gị na oge ọrụ gị, ihe abụọ a jikọtara ọnụ nwekwara ike ikpughe ọtụtụ ihe gbasara mmadụ. Azụmahia ndị e chebere echebe na-echebe ihe na-eme na blockchain. Ha anaghị ezobe njikọ gị na sava ahụ n'onwe ha.

## Nlereanya / Ntụnyere

Chee echiche banyere ọba akwụkwọ ọha nke nwere akwụkwọ akụkọ niile e bipụtara kemgbe ụwa. Full node bụ onye na-agụ akwụkwọ nke na-eburu ebe nchekwa ahụ dum laa. E-akpa ego dị mfe bụ onye na-agụ akwụkwọ nke na-arịọ onye na-elekọta ọba akwụkwọ ka o nye ya nchịkọta nke ụbọchị — mpempe akwụkwọ dị gịrịgịrị nke nwere naanị ihe ga-ezuru iji chọpụta ma ihe ọ bụla metụtara ya.

Emechiri nchịkọta ahụ: onye na-elekọta ọba akwụkwọ na-achịkọta ya n'enweghị ike ịgụ ihe ndị dị gị mkpa, gị ewee jiri igodo nke gị meghee ya n'ụlọ. Nke ahụ bụ block dị mkpirikpi, imeghe ya na ngwaọrụ gị bụkwa nnwale imeghe ya.

Ma onye na-elekọta ọba akwụkwọ ka na-ahụ onye batara, oge ọ batara, na otú ngwugwu o buuru pụọ siruru. Nke ahụ bụ Adreesị IP na oge — ihe a na-ahụ site na tebụl ọrụ, n'agbanyeghị etu e siri mechie envelopu ahụ nke ọma. Tor bụ ihe dị ka izipu ozi site n'aka onye ozi a na-amaghị aha: onye na-elekọta ọba akwụkwọ ka na-enyefe otu ngwugwu ahụ, mana ọ maghịzi ụlọ onye ọ na-aga.

## Nkọwa miri emi

### Iduzi njikọ gafee Tor

Tor na-ekewa njikọ dị n'etiti Adreesị IP gị na okporo ụzọ data e-akpa ego gị, nke na-ewepụ ihe nchọpụta kachasị ike na tebụl dị n'elu.

Nkwado ya dị na ọba akwụkwọ Rust nke ọtụtụ e-akpa ego Zcash na-adabere na ha. zcash_client_backend nwere modul Tor e wuru na [Arti](https://tpo.pages.torproject.net/core/arti/), mmejuputa Rust nke Tor, ka e-akpa ego nwee ike iduzi mmekọrịta nhazigharị, mgbasa Azụmahia, na nlele ọnụahịa site na Tor n'enweghị ibunye onye ahịa Tor dị iche.

Ndị mmepe Zaino na-ekwu otu ihe ahụ, na-ezo aka kpọmkwem n'ihe nlereanya iyi egwu ahụ: e nwere …mkpa iji usoro njem data na-amaghị aha (dịka Nym ma ọ bụ Tor) zoo njirimara ndị ahịa n'aka sava ndepụta Zcash….

Na **ZODL**, Tor bụ ntọala dị na Advanced Settings. Ndetu mwepụta e-akpa ego na-agwa ndị ọrụ ka ha jiri ọnọdụ njikọ aka …tinyekwa Tor na Advanced Settings… ma ọ bụrụ na ha …chọrọ ibelata ikpughe metadata…, ngwa ahụ na-enyekwa ohere ịgbanwuo Tor tupu i weghachite e-akpa ego, nke bụ oge a ga-ejikọta Adreesị IP ọhụrụ na akụkọ e-akpa ego dum.

Ihe abụọ a ga-eburu n'uche. Tor na-ezo Adreesị IP gị n'aka sava ahụ, mana ọ naghị agbanwe ihe sava ahụ na-amụta site na arịrịọ ị na-eme. Iduzi site na onion na-agbakwunye oge igbu oge, ya mere nhazigharị na-ewe ogologo oge. Ime sava nke gị na-ewepụ okwu ntụkwasị obi n'ụzọ ọzọ, n'ihi na onye na-arụ ya bụ gị.

### Njikọ nzuzo gafee OHTTP

Kemgbe ụdị 3.20.0 (Nọvemba 2026), ZODL maka Android na-ejikọ na sava ya site na [Oblivious HTTP](/zcash-tech/oblivious-http) na ndabara. E-akpa ego ahụ na-emechi arịrịọ ọ bụla maka ọnụ ụzọ ZODL nke OHTTP, ma ziga ya site n'aka onye nnọchi anya nke onye ọrụ nọọrọ onwe ya na-arụ. Onye nnọchi anya ahụ na-ahụ Adreesị IP gị mana ọ naghị ahụ arịrịọ ahụ; ọnụ ụzọ ahụ na lightwalletd dị n'azụ ya na-ahụ arịrịọ ahụ mana ọ bụ Adreesị onye nnọchi anya ahụ naanị ka ha na-ahụ. Nke a na-echebe gị naanị ma ọ bụrụ na ndị na-arụ onye nnọchi anya na ọnụ ụzọ ahụ ejikọtaghị ndekọ ha, ọ na-ekpuchikwa naanị sava ZODL n'onwe ya, ọ bụghị sava ahaziri iche ị họọrọ.

### Zaino, indexer Rust

[Zaino](/zcash-tech/zaino) bụ indexer e ji Rust dee site n'aka ndị otu Zingo, nke e wuru iji dochie lightwalletd dịka akụkụ nke ọrụ iwepụ zcashd. Ọ na-eje ozi light client, full client, na ndị na-egosi block, na-agụ data chain nke …ma ọ bụ Zebra ma ọ bụ zcashd full validator… nwere.

A ka na-arụsi ọrụ ike na mmepe ya, e wepụtara ụdị 0.10.1 na Septemba 2026. Ebumnuche ya bụ ịnọgide na-arụ ọrụ na lightwalletd ochie ebe o kwere mee, ka e-akpa ego nwee ike jikọọ na ya n'enweghị idegharịa ha.

Zaino nwere ibe nke ya nwere eserese nhazi, ya mere ibe a na-akọwa naanị ọrụ ya dịka sava e-akpa ego dị mfe.

### ztreamer na fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer) bụ Zcash indexer na sava e-akpa ego dị mfe na-arụ ọrụ ọsọ dị elu, nke Rust ka e ji dee site n'aka Zcash Labs. E mere ya maka oge nzaghachi dị mkpirikpi na ikike ịrụ ọrụ dị elu, ọ na-arụkwa netwọk indexer ọha [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) (e kwupụtara ya na 19 Nọvemba 2026).

fastz.cash na-arụ sava mpaghara dị nso na ndị ọrụ (ugbu a Frankfurt, London, Virginia, Oregon, São Paulo, Singapore, na Osaka). Mpaghara ọ bụla nwere full node nke ya na ndepụta ztreamer dị n'ime ya. TLS na-akwụsị na node ahụ. Oge etiti a tụrụ ruo nzaghachi mbụ maka oku GetLatestBlock bụ ihe dịka 35 ms n'ụwa niile. A kọrọ na nhazigharị oke block na-adị ngwa ruo ~3× karịa lightwalletd ndị ọhụrụ, ebe ndepụta ahụ pere mpe (~18 GB), nke na-eme ka ọ dị mfe ịgbakwunye ebe sava dị nso.

Ọnọdụ na ebe njedebe kacha nso: [status.fastz.cash](https://status.fastz.cash).

**Ihe gbasara Nzuzo:** fastz.cash na-arụkwa ọrụ wallet-pir nke Valar Group. Ndị ọrụ Vizor nwere ike iji ya taa maka ajụjụ nhazigharị nzuzo nke na-ebelata metadata sava ahụ na-amụta gbasara note ma ọ bụ oke ndị a na-arịọ. Nke a bụ ọkwa Nzuzo agbakwunyere n'elu ihe iyi egwu e-akpa ego dị mfe a na-ahụkarị nke akọwara n'elu; ọ naghị anọchi Tor ma ọ bụ nhọrọ onye na-arụ sava ahụ.

ztreamer bụ isi mmalite ya mepere emepe, a pụkwara ịrụ ya n'onwe ya (node Zakura agbakwunyere n'ime ya ma ọ bụ ọnọdụ ime ime). Dịka lightwalletd na Zaino, ọ na-eje ozi protocol e-akpa ego dị mfe site na gRPC. A ka na-arụsi ọrụ ike na mmepe ya, e wee debe ya dịka akụrụngwa mmepụta na ebe a na-anwale nkwalite protocol e-akpa ego dị mfe n'ọdịnihu.

### Ime nke gị

Nhọrọ kachasị sie ike bụ ka gị onwe gị bụrụ onye na-arụ sava ahụ, nke na-ewepụ okwu ntụkwasị obi kpamkpam. Sava atọ niile bụ isi mmalite ha mepere emepe: [lightwalletd](https://github.com/zcash/lightwalletd) e ji Go dee, [Zaino](https://github.com/zingolabs/zaino) e ji Rust dee, na [ztreamer](https://github.com/zcashlabs/ztreamer) e ji Rust dee. Ha na-agụ data n'aka full validator, ya mere ị ga-achọkwa [Zebra](/zcash-tech/zebra-full-node) ma ọ bụ Zakura. A na-ebunye sava zec.rocks site na iji [Zcash Stack](/guides/zcash-stack), Helm chart nwere isi mmalite mepere emepe na ngwá ọrụ Compose Docker nke na-arụ Zebra na lightwalletd ọnụ.

## Ihe Ọ Pụtara n'Omume

### Ndepụta sava

dashboard [hosh.zec.rocks](https://hosh.zec.rocks/zec) na-enyocha sava ọha na ahụike ha, ọ bụkwa ebe ị ga-elele ihe na-arụ ọrụ n'ezie. [status.zec.rocks](https://status.zec.rocks/) na-egosi ọnọdụ ọrụ. Maka netwọk fastz.cash lee [status.fastz.cash](https://status.fastz.cash).

Sava ndị e depụtara na dashboard ahụ mgbe a na-ede ihe a:

| Sava | Ihe edeturu |
|:--|:--|
| zec.rocks:443 | E depụtakwala ebe njedebe mpaghara n'akụkụ ya na na.zec.rocks, eu.zec.rocks, ap.zec.rocks na sa.zec.rocks |
| zec-node.cakewallet.com:443 | Ọ dị na ngalaba Cake Wallet |
| zec.0xrpc.io:443 | 0xRPC na-arụ ya, ha na-enyekwa ebe njedebe ọha n'efu maka chain dị iche iche ma na-arịọ onyinye iji kwụọ ụgwọ ikike ọrụ |
| zaino.unsafe.zec.rocks:443 | Ọ bụ ihe atụ Zaino. Rịba ama aha nnabata ahụ, were ya dịka nke a ka na-anwale |
| testnet.zec.rocks:443 | Testnet, e depụtakwala ihe atụ testnet Zaino na zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Netwọk ztreamer ọha nke Zcash Labs na-arụ. Lelee status.fastz.cash maka ebe njedebe mpaghara na ahụike ha. |
| zero.zec.rocks:443 | [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) na-arụ ọrụ: mekọrịta dịka ị na-emebu; Orchard Azụmahịa na-aga n'ebe etiti nke ọtụtụ mmadụ na-ekekọrịta, nke na-ebipụta ha. Ọnọdụ nkwenye dị na [ZecBlock](https://zecblock.com/network/attestations) |
| shield.fastz.cash:443 | Sava zero-indexer nke Zcash Labs, nwere otu nhazi ahụ dịka zero.zec.rocks |

Lelee dashboard kama ịtụkwasị ndepụta a obi. Ndị na-arụ sava na-abịa ma na-apụ, ibe dịka nke a na-adịkwa agadi.

### Ịgbanwe sava dị na e-akpa ego gị

Ọ bara uru ime nke a ma ọ bụrụ na ịchọrọ ịhọrọ onye na-arụ sava ị tụkwasịrị obi, kesaa ọrụ n'etiti ndị na-arụ sava, ma ọ bụ jikọọ na nke gị.

Ụzọ menu ndị dị n'okpuru ziri ezi mgbe emelitere ibe a, mana ihu e-akpa ego na-agbanwe, ya mere were ha dịka ntụziaka kama ụzọ a kapịrị ọnụ. Chọọ Advanced Settings ma ọ bụ nhọrọ sava.

#### ZODL

A na-akpọbu ya Zashi. Kpatụ akara gia dị n'akụkụ aka nri elu, wee họrọ Advanced Settings. Tor dịkwa n'otu ihuenyo ahụ. ZODL na-enyekwa ụzọ dị mkpirikpi Switch server mgbe ọdịda nhazigharị sitere n'ịbụ sava ahụ ochie.

Na Android kemgbe 3.20.0, ihuenyo sava nwere ụdị njikọ atọ: **Nke Nzuzo** (sava ZODL site na OHTTP, nke ndabara), **Ọha** (sava ọha kacha ọsọ, a na-agbanwe ya n'onwe ya) na **Aka** (sava ị họọrọ, gụnyere nke ahaziri iche). Sava ahaziri iche e debere tupu mmelite ahụ ka dị ka ọ dị.

#### Zkool

Onye nọchiri Ywallet, si n'aka otu onye mmepe ahụ (Ywallet n'onwe ya anaghịzi enweta nlekọta, ọ nweghịkwa ike iso netwọk ahụ mgbe Ironwood gasịrị). Kpatụ akara gia (Mepee Ntọala) dị n'elu ihuenyo akaụntụ, wee gaa n'ọhịa Light Node Server. Bọtịnụ ndepụta dị n'akụkụ ya na-ahọrọ n'ime sava ndị amaara, mgbanwe Direct / Tor / Nym / Proxy dị n'okpuru ya na-ahazi otu e-akpa ego si ejikọta.

#### Zingo

Kpatụ akara menu nwere ahịrị atọ dị n'akụkụ aka ekpe elu, wee họrọ Settings, pịgharịa gaa n'okpuru.

![Zingo server settings](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

Kpatụ akara menu nwere ahịrị atọ dị n'akụkụ aka ekpe elu, wee họrọ Settings, wee Advanced.

![eZcash server settings](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

E sere nseta ihuenyo ndị ahụ na Maachị 2025, ngwa ndị ahụ ewepụtakwala ụdị ọhụrụ kemgbe ahụ, ya mere bọtịnụ nwere ike ịkwaga.

## Mmejọ Ndị A Na-emekarị

**Iche na sava ahụ nwere ike ịgụ Azụmahia gị**. Ọ nweghị ike. Igodo gị na-anọgide na ngwaọrụ gị, ego ole na memo dị n'ime Azụmahia ndị e chebere echebe kpamkpam na-anọgide na nzobe — ọbụna megide onye iro mebiri sava ahụ.

**Iwere …e chebere echebe… dịka …njikọ na-amaghị aha…**. Azụmahia ndị e chebere echebe na-echebe ihe na-eme na blockchain. Adreesị IP gị na oge ọrụ gị bụ ọkwa dị iche, ọ bụkwa kpọmkwem ihe sava ahụ na-ahụ.

**Iche na Tor na-ehichapụ akara niile**. Tor na-ezo Adreesị IP gị n'aka sava ahụ, mana ọ naghị agbanwe ihe sava ahụ na-amụta site na arịrịọ ị na-eme, ọ na-agbakwụnyekwa oge igbu oge na nhazigharị.

**Ịtụkwasị ndepụta sava dị n'ibe wiki obi**. Ndị na-arụ sava na-abịa ma na-apụ. Lelee [hosh.zec.rocks](https://hosh.zec.rocks/zec) na [status.fastz.cash](https://status.fastz.cash) iji hụ ihe na-arụ ọrụ n'ezie tupu i jikọọ e-akpa ego gị na ihe ọ bụla.

## Nchịkọta

E-akpa ego dị mfe na-enye gị pool e chebere echebe n'enweghị mkpa ohere diski, nke bụ mgbanwe dị mma. Naanị mata ihe ị na-agbanwe. Sava ahụ enweghị ike ịnara ego gị ma ọ bụ gụọ ego ole e chebere echebe, mana o nwere ohere dị ukwuu ịhụ Adreesị IP gị na mgbe i mere Azụmahia. Duzie njikọ gafee Tor, jiri nlezianya họrọ onye na-arụ sava ahụ, ma ọ bụ rụọ nke gị.

## Ibe Ndị Ọzọ Metụtara Ya

- [Onye Nwere Ike Ịhụ Zcash Payment](/start-here/who-can-see-your-zcash-payment) — nlele ọkwa mbido banyere otu ajụjụ ahụ.
- [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) — otu njikọ nzuzo nke ZODL si ezo Adreesị IP gị n'aka sava ya, na etu o si dị iche na Tor.
- [Ihe Ihe Nchọgharị Block Nwere Ike Ịhụ](/zcash-tech/what-a-block-explorer-can-see) — ihe a na-ahụ na on-chain, ma e jiri ya tụnyere ihe a na-ahụ na sava.
- [Zaino](/zcash-tech/zaino) — eserese nhazi na ọrụ sara mbara nke indexer Rust.
- [Zinder](/zcash-tech/zinder) — alpha indexer nke Zcash Foundation, nke na-eje ozi e-akpa ego dị mfe site na ihe nkwụnye dakọtara na lightwalletd.
- [Zebra Full Node](/zcash-tech/zebra-full-node) — validator sava e-akpa ego dị mfe na-agụ na ya.
- [Zcash Ịmekọrịta e-akpa ego](/zcash-tech/zcash-wallet-syncing) — otu e-akpa ego gị si ahazi block ndị dị mkpirikpi sava na-eziga.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — Rust indexer na-arụ ọrụ ọsọ dị elu nke netwọk fastz.cash na-eji.

**Emelitere ikpeazụ:** Nọvemba 2026
