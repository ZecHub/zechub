<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Threshold_Custody.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie ibe"/>
</a>

# FROST na Nlekọta Dabere n’Oke maka ZEC E Chebere Echebe

Nlekọta dabere n’oke FROST na-apụta ugboro ugboro na mkparịta ụka Zcash, mana ọ bụghị mgbe niile ka a na-akọwa echiche a n’asụsụ dị mfe. Ibe a na-akọwa ihe ọ pụtara, oge ị chọrọ ya n’ezie, uru na ọghọm ya, na ngwá ọrụ ndị na-akwado ya taa. Maka nkọwa gbasara cryptography dị n’azụ ya, lee ibe teknụzụ [FROST](/zcash-tech/frost).

## Olee mgbe ka i kwesịrị iji nlekọta dabere n’oke?

Nlekọta dabere n’oke bara uru mgbe **ịlafu otu igodo ma ọ bụ otu onye ekwesịghị ịpụta na ego ahụ ga-efu**.

| Ọnọdụ | Ihe mere nlekọta dabere n’oke ji enyere aka |
|-----------|----------------------------|
| **Ebe nchekwa ego DAO ma ọ bụ otu ọrụ** | Ọ dịghị otu onye nchịkwa nwere ike iwepụ ego naanị ya; ọ chọrọ nkwenye |
| **Exchange ma ọ bụ onye na-elekọta ego** | Ọ na-ekesa ihe ize ndụ igodo n’etiti mpaghara nchekwa ma ọ bụ ndị ọrụ |
| **Nchekwa oyi nkeonwe (ya na ezinụlọ a tụkwasịrị obi)** | 2-n’ime-3 n’etiti gị na mmadụ abụọ n’ezinụlọ — ọ bụrụ na ị nwụọ ma ọ bụ tufuo ohere ịbanye, ego agaghị efu |
| **Escrow** | Onye zụrụ ahịa, onye rere ahịa, na onye ikpe ikpe ọ bụla na-ejide otu akụkụ; a na-ewepụta ego mgbe mmadụ abụọ kwenyere |
| **Ịkwụpụta ikike nnukwu ego** | Ụdị ZCG: ọ chọrọ ọtụtụ ndị bịanyere aka n’onwe ha tupu e kwụọ ego |
| **Ijikwa igodo onye mmepụta** | Gbochie ihe iyi egwu sitere n’ime otu; ọ dịghị otu injinia nwere ike iwepụ ego protocol |

O nwere ike ịbụ na **ịchọghị** nlekọta dabere n’oke maka e-akpa ego (wallet) nkeonwe nke naanị gị na-achịkwa, maka obere ego, ma ọ bụ n’ọnọdụ ebe ọrụ nhazi ndị ọzọ karịrị mbelata ihe ize ndụ a na-enweta.

## Gịnị bụ FROST n’asụsụ dị mfe?

Were ya na onye ọ bụla n’ime ndị mmekọ azụmahịa atọ nwere otu akụkụ nke igodo. Iji mefuo ego dị na e-akpa ego ha na-ekekọrịta, mmadụ abụọ n’ime ha atọ ga-ekwenyerịrị ma bịanye aka ọnụ. Azụmahia (transaction) si na ya pụta na-adị ka izipu ego nke otu onye na-eme — ọ dịghị onye na-ekiri ihe nwere ike ịma site na blockchain (ụdị ndekọ dijitalụ ekesara) na ọtụtụ mmadụ so na ya.

FROST (**Flexible Round-Optimized Schnorr Threshold Signatures**) bụ protocol cryptography na-eme ka nke a kwe omume maka Zcash e chebere echebe. Chelsea Komlo (University of Waterloo / Zcash Foundation) na Ian Goldberg mepụtara ya.

Njirimara ndị bụ isi:

- **Dabere n’oke**: naanị t-n’ime-n ndị bịanyere aka ga-esonye (dịka 2-n’ime-3, 3-n’ime-5)
- **E chebere echebe**: ọ na-arụ ọrụ n’ime pool Nzuzo Orchard — ego ole, onye zitere ya, na onye natara ya na-adị na nzuzo
- **A pụghị ịmata ọdịiche ya**: signature ikpeazụ na-adị ka nke Azụmahia Zcash ọzọ e chebere echebe
- **Ọ bụghị nke onye na-elekọta ya**: ọ dịghị otu onye na-ejide igodo ahụ dum — ọbụna onye nhazi anaghị ejide ya

## Olee otú o si dị iche na multisig Oha

Zcash anọwo na-akwado multisig Oha ogologo oge — a chọrọ ọtụtụ igodo iji mefuo ego si na adreesị t. Mana multisig Oha na-ebelata Nzuzo nke ukwuu: **a na-ahụ nhazi multisig, igodo ọha niile, na ndị niile bịanyere aka na blockchain**.

FROST na-edozi nke a site n’ịrụ ọrụ n’ime pool nke e chebere echebe:

<div className="hidden md:block">

| | Multisig Oha | FROST dabere n’oke (e chebere echebe) |
|--|---------------------|--------------------------|
| Pool | Oha (ọha) | Orchard (e chebere echebe) |
| Ndị bịanyere aka a na-ahụ na on-chain | Ee — a na-ekpughe igodo ọha niile | Mba — a pụghị ịmata ọdịiche ya na mmefu nke otu onye bịanyere aka |
| A na-ahụ ego ole | Ee | Mba |
| Nhazi a chọrọ | Script on-chain | Oge nkwurịta okwu off-chain |
| Nzuzo | Ọ dịghị | Nzuzo zuru oke nke ihe e chebere echebe |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Pool**

Multisig Oha: Oha (ọha)

FROST dabere n’oke (e chebere echebe): Orchard (e chebere echebe)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Ndị bịanyere aka a na-ahụ na on-chain**

Multisig Oha: Ee — a na-ekpughe igodo ọha niile

FROST dabere n’oke (e chebere echebe): Mba — a pụghị ịmata ọdịiche ya na mmefu nke otu onye bịanyere aka

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**A na-ahụ ego ole**

Multisig Oha: Ee

FROST dabere n’oke (e chebere echebe): Mba

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Nhazi a chọrọ**

Multisig Oha: Script on-chain

FROST dabere n’oke (e chebere echebe): Oge nkwurịta okwu off-chain

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Nzuzo**

Multisig Oha: Ọ dịghị

FROST dabere n’oke (e chebere echebe): Nzuzo zuru oke nke ihe e chebere echebe

</div>

</div>

## Otu nnọkọ itinye signature si arụ ọrụ

1. **Ntọala (otu ugboro):** Ndị niile n sonyere na-eme emume nkesa imepụta igodo (DKG). Onye ọ bụla na-enweta akụkụ igodo nkeonwe; a na-esite na ya nweta igodo ọha ha na-ekekọrịta. Ọ dịghị onye maara igodo nkeonwe ahụ dum.

2. **Hazie ndị ga-etinye signature:** Mgbe e kwesịrị imefu ego, onye nhazi (onye nwere ike ịbụ otu n’ime ndị ga-etinye signature) na-anakọta commitments n’aka ndị sonyere t dị njikere itinye signature.

3. **Agba nke 1:** Onye ọ bụla sonyere na-emepụta nonce ma gbasaa commitment (nke ọha, nke na-enweghị mmetụta nchekwa).

4. **Agba nke 2:** Onye ọ bụla sonyere na-eji akụkụ igodo nkeonwe ya gbakọọ signature akụkụ ya ma gbasaa ya.

5. **Ịchịkọta:** Onye nhazi na-ejikọta signatures akụkụ t ahụ ka ọ bụrụ signature Schnorr ikpeazụ — nke a na-apụghị ịmata ọdịiche ya na signature otu onye na on-chain.

6. **Ịgbasa:** A na-agbasa Azụmahia ahụ na netwọk Zcash dịka ọ na-adị.

Ọ bụrụ na onye ọ bụla zitere signature akụkụ na-ezighi ezi, protocol na-amata onye mere ya ma kwụsị ọrụ ahụ (a na-ewepụ onye ahụ na nnọkọ ndị ga-eme n’ọdịnihu). Nhazi na-eme off-chain — naanị Azụmahia ikpeazụ ka blockchain na-ahụ.

## Ịhọrọ oke gị

| Nhazi | Ike iguzogide nsogbu | Ihe ize ndụ |
|-------|-----------|------|
| 1-n’ime-1 | Enweghị ike iguzogide nsogbu — otu ebe ọdịda | Ịlafu igodo = ịlafu ego ruo mgbe ebighị ebi |
| 2-n’ime-2 | A ghaghị inwe ndị abụọ ga-etinye signature — enweghị nnabata ọdịda | Otu onye anọghị = ego akpọchiri |
| 2-n’ime-3 | Enwere ike ịlafu otu akụkụ igodo ma ọ bụ ghara inweta ya | Nchedo ya adịghị ike ka nke 3-n’ime-5 |
| 3-n’ime-5 | Enwere ike ịlafu akụkụ igodo abụọ; nchekwa siri ike | Ọrụ nhazi ka ukwuu |
| 3-n’ime-7 | Ọkwa ụlọ ọrụ; ọ na-anagide ọdịda abụọ | Ọnụ ọrụ nhazi dị elu |

Mmalite bara uru maka ọtụtụ otu ọrụ: **2-n’ime-3** (na-anagide nsogbu, nhazi pere mpe) ma ọ bụ **3-n’ime-5** (ọkwa ụlọ ọrụ, nchekwa ka elu).

## Uru na ọghọm yana oke ya

- **Ọrụ nhazi ọzọ.** Ndị ga-etinye signature ga-anọrịrị na ntanetị n’otu oge (ma ọ bụ ihe fọrọ nke nta ka ọ bụrụ otu oge) iji mechaa agba itinye signature. Ọ bụrụ na ndị t gị ga-etinye signature nọ n’ógbè oge dị iche iche ma ọ bụ na njikọ ha adịghị ntụkwasị obi, imefu ego chọrọ nhazi nke e-akpa ego otu onye na-achọghị.
- **Enweghị ike itinye signature ma ọ bụrụ na quorum adịghị.** Ọ bụrụ na ndị nwere igodo zuru ezu anọghị (ha na-arịa ọrịa, na-eme njem, ma ọ bụ na-azaghị oku), a gaghị enwe ike imefu ego nwa oge. Họrọ oke gị na ọnụ ọgụgụ akụkụ igodo nke ọma — 2-n’ime-3 na-anagide nsogbu karịa 2-n’ime-2.
- **Emume imepụta igodo.** Ịtọlite FROST chọrọ emume nkesa imepụta igodo (DKG), ebe ndị niile sonyere n ga-anọrịrị na ntanetị ọnụ. Nke a na-eme otu ugboro, mana a ga-eme ya nke ọma — ọ bụrụ na e mebie nchekwa ndị sonyere n’oge DKG, nchekwa usoro ahụ na-ada.
- **Ngwá ọrụ ka na-etolite.** FROST maka Zcash e chebere echebe ka dị ọhụrụ. FROST bụ ọkọlọtọ e bipụtara ([RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), June 2024), mana njikọta e-akpa ego dị ole na ole. Tụọ anya na a ka nwere ntụpọ ụfọdụ ma e jiri ya tụnyere e-akpa ego ọkọlọtọ nke nwere otu igodo.
- **Mgbagwoju anya n’ịweghachite.** Ịlafu akụkụ igodo abụghị njedebe ụwa (ọ bụ ya mere e ji eji oke), mana a ga-edepụta atụmatụ mgbake tupu oge eruo. Ònye na-ejide mbipụta ndabere? Gịnị ga-eme ma ọ bụrụ na akụkụ igodo abụọ efuo n’otu oge?

## Ònye na-eji FROST

<div className="hidden md:block">

| Ọrụ ngo | Ihe ọ bụ | Ihe e ji ya eme |
| --- | --- | --- |
| **[ZF FROST libraries](https://frost.zfnd.org)** | Mmejuputa Rust nke [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) nke Zcash Foundation na-elekọta, nke akọwara n’akwụkwọ ZF FROST Book. | Mmejuputa ntụaka maka iwulite na ịnwale |
| **[Zkool](https://hhanh00.github.io/zkool2)** | Akaụntụ e chebere echebe nke chọrọ ọtụtụ signatures, nke e wuru na FROST, nwere nkesa imepụta igodo na enweghị onye nhazi etiti. Ọ bụ onye nọchiri Ywallet nke a ka na-elekọta. Lee ntuziaka multisig [Zkool](/guides/zkool-multisig). | Iji aka nwalee multisig na e-akpa ego |
| **[Ywallet FROST ngosi](/guides/ywallet-frost-demo)** | Njikọta FROST mbụ. A naghị elekọta Ywalletzi, a gaghị emelitekwa ya maka Ironwood. | Maka ịgụ ihe ndabere naanị |
| **Coinbase (na mpụga Zcash)** | Mmejuputa FROST eji arụ ọrụ n’ezie maka sistemụ ha nke itinye signature dabere n’oke, maka Bitcoin; ewepụla usoro nhazi tupu oge eruo, ma ndị niile sonyere na-ekekọrịta ọrụ onye nchịkọta. | Ihe akaebe na usoro a na-arụ ọrụ n’ogo mmepụta |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[ZF FROST libraries](https://frost.zfnd.org)**

Mmejuputa Rust nke [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) nke Zcash Foundation na-elekọta, nke akọwara n’akwụkwọ ZF FROST Book.

*Mmejuputa ntụaka maka iwulite na ịnwale.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[Zkool](https://hhanh00.github.io/zkool2)**

Akaụntụ e chebere echebe nke chọrọ ọtụtụ signatures, nke e wuru na FROST, nwere nkesa imepụta igodo na enweghị onye nhazi etiti. Ọ bụ onye nọchiri Ywallet nke a ka na-elekọta. Lee ntuziaka multisig [Zkool](/guides/zkool-multisig).

*Iji aka nwalee multisig na e-akpa ego.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[Ywallet FROST ngosi](/guides/ywallet-frost-demo)**

Njikọta FROST mbụ. A naghị elekọta Ywalletzi, a gaghị emelitekwa ya maka Ironwood.

*Maka ịgụ ihe ndabere naanị.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Coinbase (na mpụga Zcash)**

Mmejuputa FROST eji arụ ọrụ n’ezie maka sistemụ ha nke itinye signature dabere n’oke, maka Bitcoin; ewepụla usoro nhazi tupu oge eruo, ma ndị niile sonyere na-ekekọrịta ọrụ onye nchịkọta.

*Ihe akaebe na usoro a na-arụ ọrụ n’ogo mmepụta.*

</div>

</div>

## Ibe ndị metụtara ya

- [FROST, nkọwa miri emi gbasara teknụzụ](/zcash-tech/frost): protocol n’onwe ya (DKG, agba itinye signature, na proofs nchekwa).
- [Ywallet FROST Ntuziaka ngosi](/guides/ywallet-frost-demo): naanị ihe ndabere, a naghị elekọta Ywalletzi.
- [Viewing Keys](/zcash-tech/viewing-keys): ohere ịgụ naanị maka adreesị e chebere echebe, nke na-arụkọ ọrụ na nlekọta dabere n’oke.
- [Zcash Akụ E Chebere Echebe](/zcash-tech/zcash-shielded-assets): FROST bụkwa akụrụngwa igodo dị mkpa maka iwepụta ZSA.

## Akụrụngwa

- [FROST akwụkwọ nyocha (Komlo & Goldberg, 2020)](https://eprint.iacr.org/2020/852.pdf)
- [RFC 9591: Protocol FROST (IETF, June 2024)](https://www.rfc-editor.org/rfc/rfc9591.html)
- [Zcash Foundation Mmejuputa FROST](https://frost.zfnd.org)
- [Chelsea Komlo — Gịnị bụ Threshold Signatures? (Zcon3)](https://youtu.be/cAfTTfblzoU?t=110)
- [Coinbase — Signatures Dijitalụ Dabere n’Oke](https://www.coinbase.com/blog/threshold-digital-signatures)
- [ROAST — Signatures Threshold Schnorr Asynchronous Ndị Siri Ike (Blockstream)](https://eprint.iacr.org/2022/550.pdf)
