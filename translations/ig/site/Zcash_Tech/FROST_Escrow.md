<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Escrow.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# FROST Nchekwa Ego 2-n'ime-3

Nchekwa ego na-eme ka mmadụ abụọ na-atụkwasịghị ibe ha obi nwee ike zụọ ahịa: a na-akpọchi ego onye zụrụ ihe ruo mgbe e mezuru nkwekọrịta ahụ, onye nke atọ na-anọpụ iche na-edozi esemokwu. Site na [FROST](FROST.md), nke a na-arụ ọrụ na Zcash dị ka Azụmahia nke e chebere echebe.

## Nhazi ahụ

Onye zụrụ ihe, onye rere ihe na onye ikpe na-emepụta otu FROST nwere oke nke 2 n'ime 3. Onye ọ bụla nwere otu òkè nke igodo na-enye ikike imefu; ọ dịghị onye nwere igodo ahụ dum. Adreesị akpa ego otu ahụ bụ adreesị e chebere echebe nkịtị, ego ọhụrụ e zigara ya na-abanye na pool [Ironwood](Ironwood.md), nke malitere ọrụ kemgbe NU6.3. Pool Orchard anaghịzi anabata uru ọhụrụ ([ZIP 258](https://zips.z.cash/zip-0258)). Onye zụrụ ihe na-akwụnye ego na adreesị ahụ site na e-akpa ego nke na-akwado Ironwood.

FROST na-ekewa naanị igodo na-enye ikike imefu ([ZIP 312](https://zips.z.cash/zip-0312)). A naghị ekewa akụkụ igodo ndị ọzọ dị n'azụ adreesị ahụ, `nk` na `rivk`. [ZIP 2005](https://zips.z.cash/zip-2005) na-eme ka otu ahụ kwekọrịta na nzuzo n'otu ihe nzuzo `sk` ma nweta ha site na ya; nke a na-echekwa ụzọ mgbake quantum nke Ironwood. N'ihi ya, onye otu ọ bụla, gụnyere onye ikpe, nwere igodo nlele zuru ezu nke nchekwa ego ahụ.

Jiri otu ọhụrụ na adreesị ọhụrụ maka azụmahịa ọ bụla, ka òkè na igodo nlele ya wee nwee ike ikpughe ma ọ bụ bugharịa naanị otu azụmahịa.

## Ụzọ atọ e si akwụ ụgwọ

| Ọnọdụ | Ndị na-abịanye aka | Nsonaazụ |
|---|---|---|
| Azụmahịa gara nke ọma | onye zụrụ ihe + onye rere ihe | a kwụọ onye rere ihe; onye ikpe ekwesịghị ịbinye aka |
| Esemokwu, onye rere ihe ebughị ihe ahụ | onye zụrụ ihe + onye ikpe | a kwụghachi onye zụrụ ihe ego |
| Esemokwu, e gosipụtara na ebugara ihe ahụ | onye rere ihe + onye ikpe | a kwụọ onye rere ihe |

Ọ dịghị otu onye nwere ike ịkwaga ego ahụ naanị ya, gụnyere onye ikpe.

## Ihe onye ọ bụla na-ahụ

- **Onye zụrụ ihe na onye rere ihe:** site na igodo nlele zuru ezu nke nchekwa ego ahụ, nkwụnye ego, memo ọ bụla dị na ya, ego fọdụrụ na ego a kwụrụ. Tinyere Azụmahia (PCZT) a rịọrọ ha ka ha binye aka na ya.
- **Onye ikpe:** otu ihe ahụ. Igodo nlele ya na-egosi nkwụnye ego, memo ọ bụla, ego fọdụrụ na ego a kwụrụ, ọbụna mgbe esemokwu adịghị. N'oge esemokwu, ọ na-ahụkwa ihe akaebe ndị ọzọ kpebiri iziga ya. Ọ naghị ahụ ihe ọ bụla gbasara ego ndị ọzọ nke ndị ahụ, n'ihi na e mepụtara adreesị nchekwa ego ahụ ọhụrụ ma jiri ya naanị maka otu azụmahịa.
- **Chain:** otu nkwụnye ego e chebere echebe na otu ụgwọ e chebere echebe. FROST signature na-akwado dịka signature ikike imefu nke otu onye binyere aka nkịtị, ya mere chain anaghị egosi na ọ bụ nchekwa ego ka e ji mee ya ma ọ bụ na esemokwu mere. Ọ bụrụ na onye zụrụ ihe akwụọ site na ego Orchard, ego gafere banye na Ironwood bụ nke ọha ([ZIP 318](https://zips.z.cash/zip-0318), akwụkwọ ọrụ; [ZecHub: Ironwood](Ironwood.md)).

## Mgbe onye ikpe na-abịanye aka

Ọ bụ naanị mgbe esemokwu dapụtara, naanị maka ụgwọ o kpebiri. Tupu o wepụta òkè ya, onye na-abịanye aka nke na-akpachapụ anya na-enyocha Azụmahia ahụ n'onwe ya, ọ bụghị naanị hash a rịọrọ ya ka ọ binye aka na ya:

1. Ọ na-agbakọ sighash ọzọ site na PCZT ma binye aka naanị na hash ahụ. ZIP 312 chọrọ ka ndị na-abịanye aka nyochaa na hash ahụ dabara na Azụmahia ahụ.
2. Adreesị e kwekọrịtara na-enweta kpọmkwem ego e kwekọrịtara.
3. Ugwo ahụ bụ ugwo [ZIP 317](https://zips.z.cash/zip-0317) a na-akwụkarị maka Azụmahia a.
4. Note ọ bụla e mefuru bụ nke adreesị nchekwa ego ahụ.
5. Ọ dịghị nsonaazụ ọzọ, ma e wezụga ego fọdụrụ a ga-eweghachi na adreesị nchekwa ego ahụ.
6. Azụmahia ahụ nwere elu ngafe, ka Azụmahia e binyere aka na ya nke a na-egwughị n'ime block ghara ịdị irè ọzọ.

Ọ na-ajụ ihe ọ bụla ọzọ. Zcash Foundation's `frost-client` na-egosi naanị ozi e tinyere na hex ka onye na-abịanye aka kwado ([source](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/frost-client/src/participant/comms/http.rs#L313-L327)), ya mere nyocha ndị a chọrọ ngwá ọrụ na-agụ PCZT.

Dị ka nhọrọ, onye ikpe nwere ike binye aka na mkpebi ya (onye a ga-akwụ, ego ole, na ihe kpatara ya) ma ziga ya naanị onye zụrụ ihe na onye rere ihe. Ọ bụrụ na memo ịkwụ ụgwọ ahụ nwere hash mkpebi ahụ, onye meriri nwere ike mechaa jikọta mkpebi ahụ na Azụmahia ahụ. Ịkpọsa mkpebi ahụ abụghị ihe a na-eme na mbụ, n'ihi na mkpebi ọha ga-egosi na esemokwu mere.

## Ihe ndị a ga-ama gbasara oke

- **Nkwekọrịta n'etiti ndị:** ndị na-abịanye aka abụọ ọ bụla nwere ike izipu ego ahụ ebe ọ bụla. Onye ikpe na otu n'ime ndị ọzọ nwere ike ịghọgbu onye nke ọzọ. Họrọ onye ikpe nwere ihe ọ ga-efunahụ, meekwa ka azụmahịa dị ntakịrị nke ga-adaba n'ogo ntụkwasị obi ahụ.
- **Ịmepụta igodo:** jiri imepụta igodo n'etiti ndị sonyere (DKG) ebe o kwere omume. Ọ bụrụ na e jiri onye nkesa a tụkwasịrị obi, onye nkesa ahụ na-ahụ òkè niile.
- **Ịga n'ihu:** ọ bụrụ na mmadụ abụọ apụọ, ego ahụ ga-arapara. Note e chebere echebe enweghị scripts, ya mere enweghị nkwụghachi oge kpọchiri akpọchi, dị ka …mgbe block N gachara, naanị onye zụrụ ihe nwere ike imefu…. Elu ngafe nke Azụmahia ([ZIP 203](https://zips.z.cash/zip-0203)) na-eme ka Azụmahia a na-egwughị bụrụ nke na-adịghị irè mgbe elu ahụ gafere; ọ naghị eziga ego azụ. Oge mkpọchi adịghịkwa enyere aka: ọ na-arụ ọrụ naanị site na nọmba usoro nke ntinye Oha, ya mere Azụmahia na-enweghị ntinye Oha na-adị ikpeazụ n'agbanyeghị oge mkpọchi ya (lee `IsFinalTx` na [zcashd](https://github.com/zcash/zcash/blob/558f686599586f55def3db86955d74d3be44605e/src/main.cpp#L770-L780) na `Transaction::lock_time` na [Zebra](https://github.com/ZcashFoundation/zebra/blob/58c61ad3d97d9a3f31a6201a848ec58e3e9cf1d9/zebra-chain/src/transaction.rs#L133-L152)).
- **Ndabere:** onye ọ bụla ga-echekwa ndabere nke òkè igodo ya, ngwugwu igodo ọha nke otu ahụ, na ihe igodo nlele: `sk` n'okpuru ZIP 2005, ma ọ bụ opekata mpe igodo nlele zuru ezu (`ak`, `nk`, `rivk`). Ngwugwu igodo ọha nwere naanị igodo otu ahụ na òkè nkwenye nke ndị na-abịanye aka. A pụghị iwughachi `nk` na `rivk` site na ya; ma ọ bụrụ na ha adịghị, ọ dịghị onye nwere ike ịchọta ma ọ bụ imefu note nchekwa ego ahụ. Igodo nlele zuru ezu ezuola ịchọta ma mefu note taa, mana ọ naghị echekwa ụzọ mgbake quantum nke ZIP 2005, nke chọrọ `sk` (ma ọ bụ `qsk`). Ọ bụrụ na igodo nlele si na `zcash-sign` (dị ka ọ dị na ngosi predgeAI dị n'okpuru), a pụghị ịgbakọ ya ọzọ site na igodo otu ahụ, ya mere chekwaa ndabere ya. Imezi òkè bụ atụmatụ dị n'ọbá akwụkwọ Zcash Foundation's FROST, ọ bụghị nke ngwá ọrụ ahịrị iwu: `frost-core` nwere [usoro imezi](https://docs.rs/frost-core/latest/frost_core/keys/repairable/index.html) nke ndị na-abịanye aka abụọ na-enyere onye nke atọ iwughachi òkè furu efu, RedPallas ciphersuite dị na `reddsa` nke ngwá ọrụ ndị ahụ na-eji na-enye ya ([`repairable`](https://github.com/ZcashFoundation/reddsa/blob/ed49e9ca0699a6450f6d4a9fe62ff168f5ea1ead/src/frost/redpallas/keys/repairable.rs)). `frost-client` na `zcash-sign` enweghị iwu maka ya. Ọ bụrụ na òkè abụọ efunahụ, ego ahụ efunahụkwara.

## Mmejuputa

- **[Zcash Foundation FROST ngwá ọrụ](https://github.com/ZcashFoundation/frost-tools)** (MIT ma ọ bụ Apache-2.0): ngwá ọrụ ahịrị iwu ngosi: `frost-client` maka imepụta igodo na itinye signature, `frostd` iji zigara ndị sonyere ozi, yana `zcash-sign` iji tinye signature FROST n'ime Orchard ma ọ bụ Ironwood PCZT. Agbakwunyere itinye signature Ironwood (v6) na [frost-tools#593](https://github.com/ZcashFoundation/frost-tools/pull/593). N'ime netwọk ebe NU7 na-arụ ọrụ, dịka testnet nke oge a, `zcash-sign` si na `main` ([53df99c](https://github.com/ZcashFoundation/frost-tools/commit/53df99c2bd61f7cb60a0d1f634822a76be3799cf)) enweghị ike itinye signature: ndabere ndị e tinyere n'ime ya amaghị ID alaka consensus NU7 ([frost-tools#614](https://github.com/ZcashFoundation/frost-tools/issues/614)). Ihe ngosi predgeAI dị n'okpuru na-etinye signature na testnet site na iji commit ahụ tinyere [patch mpaghara](https://github.com/predgeAI/zcash-escrow/blob/21584577a61b7a23377f4e744059e265f69bcb43/scripts/zcash-sign-nu7.patch) nke na-ebuga ya na mgbanwe librustzcash nke `zcash-devtool` na-eji (`eb38d7a`). Naanị `sign` na-arụ ọrụ na build ahụ, ya mere igodo ya ka si na `zcash-sign` na-enweghị patch. Rịba ama: imepụta igodo `zcash-sign` ugbu a anaghị emepụta igodo ZIP 2005 (`use_qsk`), ya mere note ndị e natara jiri igodo ndị ahụ na-efunahụ ụzọ mgbake quantum: ọ na-eji constructor [`from_sk_ak_incompatible_with_quantum_recoverability_and_will_be_removed`](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/zcash-sign/src/generate.rs#L22) nke Orchard wuo viewing key (lee [frost-tools#591](https://github.com/ZcashFoundation/frost-tools/issues/591)).
- **[frost-zec](https://github.com/OpenPGP-Wallet/frost-zec)** (MIT): onye na-etinye signature FROST 2-of-3 nnwale maka Ironwood nwere igodo ZIP 2005 na onye na-etinye signature ọzọ na-enyocha PCZT n'onwe ya. O nwere [nkowa usoro QR nke mbụ](https://github.com/OpenPGP-Wallet/frost-zec/blob/master/docs/spec.md) (amalitere na [58eb440](https://github.com/OpenPGP-Wallet/frost-zec/commit/58eb44051cdf367f3368cb43642cb71aebcecfd7)) na [ọnọdụ mmebi](https://github.com/OpenPGP-Wallet/frost-zec/tree/master/vectors/tamper) (agbakwunyere na [8365924](https://github.com/OpenPGP-Wallet/frost-zec/commit/8365924fc23074f2aa8b05f60dde5b1af04fb9e9)): usoro ederede nke mbụ nke ndị ọzọ na-etinye signature nwere ike iji nwalee na ha na-ajụ PCZT ndị emebiri emebi. Ruo ugbu a, naanị ọnọdụ nke frost-zec n'onwe ya ka etinyere. Ihe ngosi: a na-echekwa akụkụ igodo na `sk` n'enweghị izo ya ezo, ya mere jiri obere ego naanị. Nkwupụta: frost-zec bụ Khadim dere ma na-elekọta ya (OpenPGP-Wallet). Predge, nke na-eme ihe ngosi predgeAI dị n'okpuru, abụghị onye dere ya; onye dere ya depụtara Predge dị ka onye na-elekọta ọnọdụ mmebi ([frost-zec#7](https://github.com/OpenPGP-Wallet/frost-zec/issues/7)), ma Predge na-akwado otu ọnọdụ maka ha.
- **[predgeAI/zcash-escrow](https://github.com/predgeAI/zcash-escrow)** (MIT): ihe ngosi testnet nke onye na-ere ahịa tụkwasịrị obi maka escrow 2-of-3 a, nwere mkpebi arbiter ndị e tinyere signature na njem ozi nnọchi. Predge na-arụ ọrụ arbiter dị na ihe ngosi ahụ. Ọ bụghị maka ezigbo ego.

## Ọgụgụ ndị ọzọ

- [ZecHub: FROST](FROST.md)
- [ZecHub: FROST & Threshold Custody](FROST_Threshold_Custody.md)
- [ZecHub: Ironwood](Ironwood.md)
- [ZIP 312: FROST for Spend Authorization Multisignatures](https://zips.z.cash/zip-0312)
- [ZIP 2005: Ironwood Quantum Recoverability](https://zips.z.cash/zip-2005) (section "Usage with FROST")
- [Zcash Foundation FROST book: Zcash technical details](https://frost.zfnd.org/zcash/technical-details.html) (nkọwa teknụzụ)
