<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/zk_SNARKS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# zk-SNARKs

zk-SNARK bụ proof dị mkpirikpi na nkwupụta bụ eziokwu. Onye ọ bụla nwere ike nyochaa ya ngwa ngwa, ọ naghị ekpughekwa ihe ọ bụla ma e wezụga na nkwupụta ahụ bụ eziokwu. Zcash na-eji proof ndị a ka netwọk nwee ike nyochaa Azụmahia nke e chebere echebe n’amaghị onye zitere ya, onye natara ya, ma ọ bụ ego ole o bufere.

## TL;DR

- **zk-SNARK** bụ ndebiri nke Zero-Knowledge Succinct Non-Interactive Argument of Knowledge.
- Ọ na-enye gị ohere igosi na ị maara ihe n’ekpugheghị ya. …Succinct… pụtara na proof ahụ pere mpe ma dị mfe inyocha.
- Na Zcash, proof ahụ na-egosi na Azụmahia nke e chebere echebe ziri ezi (ego mkpụrụ ego ndị ahụ dị, ị nwere ikike imefu ha, ego ndị na-abata na ndị na-apụ na-adakọ) n’ekpugheghị nkọwa ya.
- Pool Zcash nke ọ bụla nwere usoro proof nke ya. Sprout malitere na BCTV14, Sapling na-ejikwa Groth16, ha abụọ chọkwara trusted setup. Orchard na-eji Halo 2, nke na-achọghị ya.
- Usoro proof ka nwere ike inwe mperi. N’afọ 2026, a chọpụtara constraint na-adịghị na circuit Orchard ma dozie ya; Orchard bụ naanị maka imefu ego kemgbe Ironwood (NU6.3).

---

## Ihe anya na-ahụ / Ihe atụ

### Sudoku e doziri

Ka e were ya na ị na-ekwu na i doziela Sudoku siri ike nke ukwuu. Ị nwere ike igosi grid ahụ e dejupụtara, ma onye na-enyocha ya ga-amụta azịza gị ma nwee ike iṅomi ya. Zero-knowledge proof dị ka inye onye na-enyocha ya obere akwụkwọ nnata nke mere ka o kwenye na azịza ziri ezi dị, ebe grid ahụ n’onwe ya zoro ezo.

Proof ndị dị adị bụ mgbakọ na mwepụ, ọ bụghị akwụkwọ, ma echiche ahụ bụ otu ihe. Netwọk Zcash bụ onye na-enyocha ya, “azịza” ahụ bụkwa data nzuzo nke Azụmahia gị.

## Ihe proof na-egosi na Azụmahia Zcash

Mgbe ị na-eziga ZEC nke e chebere echebe, e-akpa ego gị na-ewu proof n’ime ngwaọrụ gị ma tinye ya na Azụmahia ahụ. Node ọ bụla na-enyocha proof ahụ, ọ na-eme ka ha kwenye na:

- mkpụrụ ego ndị ị na-emefu dị na pool,
- i nwere ikike imefu ha,
- a naghị emefu otu mkpụrụ ego ahụ ugboro abụọ,
- ego ndị na-abata na ndị na-apụ na-adakọ.

Node ndị ahụ anaghị amụta nkọwa bụ isi ọ bụla. Proof ahụ abụghị Nzobe ederede: a na-ezo ọdịnaya Kwụọ ụhwọ, tinyere memo ya, iche iche maka onye natara ya.

## Usoro proof dị iche iche n’ime pool

| Pool | Usoro proof | Trusted setup |
|--|--|--|
| Sprout | BCTV14 n’oge mmalite, Groth16 mechaa | Ee, site n’emume 2016 |
| Sapling | Groth16 | Ee, site n’emume ọtụtụ ndị sonyere |
| Orchard | Halo 2 | Mba |
| Ironwood | Na-eji protocol Orchard ([ZIP 258](https://zips.z.cash/zip-0258)) | Lee ibe [Ironwood](/zcash-tech/ironwood) |

Trusted setup na-ewepụta randomness nzuzo nke a ga-ebibi. Ọ bụrụ na mmadụ debe ya, ha nwere ike ịmepụta proof ụgha, nke pụtara ịmepụta mkpụrụ ego n’enweghị ihe ọ bụla. Ọ gaghị ekpughe data nzuzo onye ọ bụla. Halo 2 wepụrụ ndabere a, nke bụ isi ihe mere e ji wuo Orchard n’elu ya. Sprout bụ pool ochie; lee [Sprout](/zcash-tech/sprout) na [Sapling](/zcash-tech/sapling) maka atụmatụ ochie.

### Ihe mere n’afọ 2026

Enweghị trusted setup apụtaghị na enweghị mperi. Na Mee 2026, ndị nchọpụta chọpụtara constraint na-adịghị na circuit Orchard (CVE-2026-54496) nke nwere ike, n’echiche, ikwe ka onye na-enye proof aghụghọ mepụta proof ụgha. [NU6.2](/zcash-tech/nu6-2) doziri ya, a kọpụtabeghịkwa ihe akaebe na e ji ya mee ihe n’ụzọ ọjọọ. [Ironwood (NU6.3)](/zcash-tech/ironwood) mechara mee ka Orchard bụrụ naanị maka imefu ego. Na Julaị 2026, zkSecurity bipụtara [audit nke koodu Orchard e doziri](https://reports.zksecurity.xyz/reports/zcash-orchard/) (orchard 0.14.0 na halo2_gadgets 0.5.0), nke Tachyon Foundation nyere ọrụ ya. Akụkọ ya kwuru na ihe ha chọpụtara anaghị emetụta nchekwa protocol Orchard e tinyere n’ọrụ. Ibe [Halo](/zcash-tech/halo) nwere usoro ihe niile mere.

## Mmehie A Na-emekarị

| Ihe a na-ekwenyekarị | Ihe bụ eziokwu |
|--|--|
| “zk-SNARK na-eme ka Azụmahia Zcash niile bụrụ nke nzuzo.” | Proof ahụ na-echekwa Azụmahia ndị e chebere echebe. Azụmahia metụrụ Adreesị akpa ego Oha aka ka na-ekpughe akụkụ ndị ahụ. |
| “Pool Zcash niile na-eji proof otu ụdị.” | Sprout malitere na BCTV14, Sapling na-eji Groth16, Orchard na-ejikwa Halo 2. |
| “Ọ bụrụ na trusted setup adịghị, usoro ahụ enweghị ike inwe mperi.” | Ọ na-ewepụ naanị otu ihe ize ndụ. Mperi circuit Orchard nke 2026 na-egosi na circuit ka nwere ike inwe ntụpọ. |
| “Proof ahụ bụ ihe na-ezo Kwụọ ụhwọ m.” | Proof ahụ na-egosi na ihe ahụ ziri ezi. A na-ezo ọdịnaya Kwụọ ụhwọ site na Nzobe ederede na nhazi note. |
| “Enwere ike ịtụgharị zero-knowledge proof azụ iji nwetaghachi data ahụ.” | E wuru ya ka ọ ghara ikpughe ihe ọ bụla karịrị eziokwu nke nkwupụta ahụ. |

---

## Nkọwa miri emi: otu zk-SNARKs si arụ ọrụ

Akụkụ ndị dị n’okpuru na-akọwa echiche dị n’azụ proof ndị a. Ịchọghị ha iji Zcash.

### Proof ndị a pụrụ inyocha ngwa ngwa

Proof bụ nkwupụta tinyere usoro nzọụkwụ nke na-eme ka onye ọ bụla nwee ike ikwenye na nkwupụta ahụ bụ eziokwu. Mgbakọ na mwepụ na-arụ ọrụ otu a: onye ọ bụla nwere ike inyocha n’onwe ya na akụkụ triangle niile gbakọtara ruru ogo 180, onye ahụ na-arụkwa ọrụ onye na-enyocha. Na cryptography, ma onye na-enye proof ma onye na-enyocha ya bụ algọridim.

Sayensị kọmputa na-akpọ proof ndị a pụrụ inyocha nke ọma **NP proofs**. Echiche ya bụ na azịza dị, onye na-enye proof ewetakwa ya ka onye na-enyocha ya nwee ike inyocha ya n’oge polynomial. Usoro proof dị otu a nwere njirimara abụọ:

- **Ịzu oke:** nkwupụta bụ eziokwu nwere proof, onye na-enye proof n’eziokwu nwekwara ike ime ka a nabata ya.
- **Ịdabere:** nkwupụta ụgha enweghị proof. Ọ dịghị onye na-enye proof aghụghọ nwere ike ime ka onye na-enyocha ya kwenye n’ihe ụgha.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-np-proof.svg" alt="Onye na-enye proof na-eziga witness w maka nkwupụta x nye onye na-enyocha ya, onye na-eme nlele ma nabata ma ọ bụ jụ" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

### Mkparịta ụka na randomness

Kama ịgụ otu proof, onye na-enyocha ya nwere ike ịgwa onye na-enye proof okwu n’ọtụtụ agba. Ajụjụ onye na-enyocha ya na-ajụ bụ ndị randomness họrọ, ya mere onye na-enye proof ga-enwerịrị ike ịza ajụjụ ọ bụla nke ọma. Mgbe e jikọtara mkparịta ụka na randomness, onye na-enyocha nke na-arụ ọrụ naanị n’oge polynomial nwere ike kwenye na nkwupụta ndị otu NP proof enweghị ike igosi nke ọma.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-interactive-proof.svg" alt="Onye na-enye proof na onye na-enyocha ya na-agbanwerịta azịza na ajụjụ n’ọtụtụ agba, onye na-enyocha ya e mesịa nabata ma ọ bụ jụ" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

| Ụdị nkwupụta | Ihe ọ pụtara | Otu NP proof | Interactive proof |
|--|--|--|--|
| NP | Azịza dị | Ee | Ee |
| co-NP | Azịza adịghị | Ekwetaghị na ọ ga-ekwe omume | Ee |
| #P | Ịgụ ọnụọgụ azịza dị | Ekwetaghị na ọ ga-ekwe omume | Ee |
| PSPACE | Nkwupụta na-agbanwe ibe ha | Ekwetaghị na ọ ga-ekwe omume | Ee |

### Ihe zero knowledge pụtara

Protocol bụ zero knowledge ma ọ bụrụ na onye na-enyocha ya amụtaghị ihe ọ bụla n’ime mkparịta ụka ahụ karịrị eziokwu na nkwupụta ahụ bụ eziokwu. Ihe ọ bụla onye na-enyocha ya nwere ike ịgbakọ ma e mesịa, ọ gaara enwe ike ịgbakọ tupu oge ahụ: agba ozi ndị ahụ emeghị ka ike ya bawanye.

Ndị ọkachamara cryptography na-akọwa nke a n’usoro iwu site na **simulator**, algọridim nke na-amaghị ihe nzuzo ahụ ma ka nwere ike imepụta ndekọ mkparịta ụka ndị yiri ezigbo mkparịta ụka n’etiti onye na-enye proof na onye na-enyocha ya. Echiche abụọ ahụ, nke dị adị na nke e ṅomiri, bụ **ndị a na-apụghị ịmata ọdịiche ha site na mgbakọ kọmputa** ma ọ bụrụ na algọridim ọ bụla na-arụ ọrụ nke ọma nke e nyere ọtụtụ ihe atụ enweghị ike ịmata ha iche karịa ịkọ nkịtị. N’ikwu ya n’ụzọ ọzọ, ohere ya ịkọ nke ziri ezi na-anọ na 1/2, tinyere ntakịrị ego nke na-enweghị uru.

Interactive protocol kacha baa uru mgbe naanị otu onye na-enyocha ya dị, dịka onye nyocha ụtụ isi n’ime zero-knowledge proof nke ụtụ isi.

### Gịnị bụ SNARK?

**SNARK** bụ Succinct Non-Interactive Argument of Knowledge: proof dị mkpirikpi na nkwupụta bụ eziokwu, dị mfe inyocha, ma ezigara n’otu ozi site n’aka onye na-enye proof nye onye na-enyocha ya, onye na-anabata ma ọ bụ jụ ya. **zk-SNARK** na-agbakwunye zero knowledge, ya mere proof anaghị ekpughe ihe ọ bụla gbasara data nzuzo.

Dịka ọmụmaatụ, enwere ike igosi nkwupụta bụ …amaara m ozi m nke SHA256(m) hà nhata uru e nyere… n’ekpugheghị m.

### Site na mgbakọ ruo proof

SNARK na-amalite site n’ịgbanwe nkwupụta ahụ ka ọ bụrụ nsogbu **polynomial**. Polynomial bụ nchịkọta okwu e ji constants, variables na exponents nke variables mee, dịka 3x² + 8x + 17. A na-ede mgbakọ ahụ n’onwe ya dịka **arithmetic circuit**: eserese enweghị okirikiri nwere ntụziaka, ebe node ọ bụla na-eme mgbakwunye ma ọ bụ ịmụba, dịka otu boolean circuit si ebu bits n’eriri ya, ma ọ bụ nọmba ka e ji eme ya kama.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-arithmetic-circuit.svg" alt="Arithmetic circuit: ntinye a na b na-abanye n’ọnụ ụzọ mgbakwunye, mmepụta ya na ntinye c abanye n’ọnụ ụzọ ịmụba nke na-ewepụta c ugboro a gbakwunyere b" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

N’ihe atụ a, onye na-enye proof chọrọ ime ka onye na-enyocha ya kwenye na ọ maara ụkpụrụ a, b na c nke na-emezu circuit ahụ.

1. **Commitment.** Onye na-enye proof na-etinye ụkpụrụ niile dị na circuit, nke nzuzo na nke ọha, n’ime commitment. Commitment na-ezo ntinye ya site n’iji ọrụ a na-apụghị ịtụgharị nsonaazụ ya azụ. Ọrụ hash dịka SHA-256 bụ otu ihe atụ nke ihe atụmatụ commitment nwere ike iji. Onye na-enye proof na-ezigara onye na-enyocha ya commitment ndị ahụ, onye na-enweghị ike iweghachite ụkpụrụ mbụ site na ha, ma gosizie na ọ maara ụkpụrụ dị na node ọ bụla.
2. **Enweghị mkparịta ụka.** Mgbanwe Fiat-Shamir na-ewepụ ozi na-aga n’ihu na n’azụ. Onye na-enye proof na-emepụta ajụjụ random nke onye na-enyocha ya gaara eziga site n’ịrụ ọrụ hash cryptographic, nke na-arụ ọrụ dị ka random oracle. Onye na-enye proof nwere ike iziga otu ozi nke onye na-enyocha ya ga-enyocha.
3. **Ngwa ndị bụ isi maka circuit niile.** SNARK maka circuit ọ bụla chọrọ ihe abụọ. *Functional commitment scheme* na-enye onye na-enye proof ohere itinye polynomial n’ime eriri dị mkpirikpi, nke onye na-enyocha ya nwere ike iji kwenye na ọnụ ahịa polynomial ahụ e kwuru bụ eziokwu. *Polynomial interactive oracle* na-enye onye na-enyocha ya ohere ịrịọ onye na-enye proof ka o kpughee commitment ndị ahụ n’ebe ọ họọrọ, ma na-enyocha na njirimara ahụ dị n’etiti ha.

### Setup

Usoro setup na-enyere onye na-enyocha ya aka site n’ịchịkọta nkọwa circuit ma mepụta parameters ọha. E nwere ụdị atọ:

| Setup | Otu o si arụ ọrụ | Ihe atụ |
|--|--|--|
| Trusted setup maka circuit ọ bụla | A na-eme ya otu ugboro maka circuit ọ bụla. A ga-edebe randomness nzuzo (eriri ntụaka nkịtị) na nzuzo ma bibie ya. Ọ bụrụ na mmadụ edebe ya, onye na-enye proof aghụghọ nwere ike igosi nkwupụta ụgha. | [Groth16](https://eprint.iacr.org/2016/260) |
| Trusted setup nke zuru ụwa ọnụ | A na-eme trusted setup naanị otu ugboro, e mesịa enwee ike iji ya hazie ọtụtụ circuit tupu oge eruo. | [Sonic](https://www.youtube.com/watch?v=oTRAg6Km1os), [Marlin](https://www.youtube.com/watch?v=bJDLf8KLdL0), [PLONK](https://eprint.iacr.org/2019/953) |
| Setup Oha (enweghị trusted setup) | A naghị eji randomness nzuzo ọ bụla eme nhazi tupu oge eruo. | [DARK](https://eprint.iacr.org/2019/1229), [Halo](https://eprint.iacr.org/archive/2019/1021/20200218:011907), [STARK](https://www.youtube.com/watch?v=wFZ_YIetK1o) |

Groth16 nwere proof dị mkpirikpi nke a pụrụ inyocha ngwa ngwa, ma ọ chọrọ trusted setup. Usoro Oha na-ezere trusted setup, ma proof ha na-adị ntakịrị ogologo ma ọ bụ onye na-enye proof nwere ike iwe ogologo oge iji rụọ ya.

SNARK bara uru mgbe ọtụtụ ndị na-enyocha ya kwesịrị inyocha otu proof, dịka na blockchain dịka Zcash: node ndị na-enyocha iwu ekwesịghị iso onye na-enye proof kparịta ụka n’ọtụtụ agba maka proof ọ bụla.

## Olee otu e si eji zk-SNARKs na Zcash?

Zero-knowledge proof na-eme ka omume kwụ ọtọ sie ike n’ime protocol n’ekpugheghị ozi ọ bụla. Zcash bụ blockchain ọha, ya mere node ọ bụla ga-enwerịrị ike inyocha iwu ndị ahụ. Proof ndị ahụ na-eme ka node nyochaa na Azụmahia nzuzo na-agbaso iwu consensus n’amaghị ihe ọ bụla ọzọ gbasara ya.

[Nkọwa vidiyo](https://www.youtube.com/watch?v=Kx4cIkCY2EA): n’ọmụmụ ihe a, Ariel Gabizon na-akọwa osisi commitment note Zcash, nlele polynomial zoro ezo na ajụjụ zoro ezo n’ụzọ homomorphic, na otu e si tinye ha n’ọrụ na netwọk.

Gụọ akwụkwọ [Halo 2](https://zcash.github.io/halo2/index.html) maka ozi ndị ọzọ.

---

## Ịmụkwu Ihe

- [Audit nke Zcash: Orchard (zkSecurity, Julaị 2026)](https://reports.zksecurity.xyz/reports/zcash-orchard/)
- [Ndepụta akwụkwọ gbasara Zero-Knowledge - a16z Crypto](https://a16zcrypto.com/zero-knowledge-canon/)
- [zkSNARKs na Hanh Huynh Huu](https://www.youtube.com/watch?v=zXF-BDohZjk)
- [Zcash: Halo 2 na SNARK na-enweghị Trusted Setup - Sean Bowe na Dystopia labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [Zero knowledge Proofs na Avi Wigderson - Numberphile](https://youtu.be/5ovdoxnfFVc)
- [Interactive Zero-Knowledge Proofs - edemede Chainlink](https://blog.chain.link/interactive-zero-knowledge-proofs/)
- [Ọmụmụ 1: Okwu mmalite na akụkọ ihe mere eme nke ZKP - zklearning.org](https://www.youtube.com/watch?v=uchjTIlPzFo)
- [Nkọwa dị mfe nke Arithmetic Circuits - Medium](https://medium.com/web3studio/simple-explanations-of-arithmetic-circuits-and-zero-knowledge-proofs-806e59a79785)
- [Scaling na-agwụ ike, Nzuzo anwụọla: ZK-Proofs, Gịnị ka ha bara uru na ya?](https://www.youtube.com/watch?v=AX7eAzfSB6w)

---

## Ibe Ndị Metụtara

- [Halo](/zcash-tech/halo) - usoro proof dị n’azụ Orchard, nke na-enweghị trusted setup
- [Pool Ndị E Chebere Echebe](/using-zcash/shielded-pools) - otu pool si eji proof ndị a
- [Ironwood](/zcash-tech/ironwood) - ihe mere Orchard ji bụrụ naanị maka imefu ego ugbu a
- [Sapling](/zcash-tech/sapling) - pool Groth16 na emume setup ya
- [Nchekwa Post-Quantum na Zcash](/zcash-tech/post-quantum-security) - otu ihe ize ndụ quantum n’ọdịnihu si metụta cryptography Zcash
- [Zcash Akụ Ndị E Chebere Echebe](/zcash-tech/zcash-shielded-assets) - akụ ndị a tụrụ aro ka e wuo n’elu protocol Orchard
- [Onye Nwere Ike Ịhụ Zcash Payment Gị?](/start-here/who-can-see-your-zcash-payment) - ihe na-adị n’ihu ọha, na ihe nchebe na-ezoefu
