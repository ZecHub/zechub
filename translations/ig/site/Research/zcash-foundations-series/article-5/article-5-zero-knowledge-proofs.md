# Ihe akaebe Zero-Knowledge: Igosipụta na I kwuru eziokwu n’Ekpugheghị Ihe Mere O Ji Dị
##### Nnyocha mbụ sitere na [Annkkitaaa](https://github.com/Annkkitaaa)

![alt text](/content-images/image-23-71534bece9.webp)

### Ákwà mgbochi na-eme ka ụwa nyochaa ihe ọ na-agaghị ahụ anya

> **Usoro:** *Zcash sitere n’Ụkpụrụ Mbụ* . **Isiokwu 5 . Ihe akaebe Zero-Knowledge**
> **Ndị a na-echere:** ndị ọhụrụ n’isiokwu a. Anyị na-adabere n’ihe ndị e kwuru n’isiokwu niile bu nke a ụzọ (ogige nwere ọnụ ọgụgụ nwere njedebe, akụkụ gbagọrọ agbagọ, commitments, osisi Merkle), ma anyị ga-echetara unu echiche nke ọ bụla mgbe ọ dị mkpa.
> **Ihe unu ga-amụta:** nghọta doro anya ma zie ezi banyere ihe ihe akaebe zero-knowledge bụ, nkwa atọ ọ na-enye, otu esi egosi nkwupụta dị iche iche, na ihe na-enye Zcash Sapling na Orchard ike.

Isiokwu a bụ ebe usoro isiokwu a dum na-eduga. Site na [Isiokwu 0](../article-0/article-0-shielded-transaction) gawa, anyị nọ na-ekwu na a na-enyocha Kwụọ ụhwọ (payment) …n’azụ ákwà mgbochi, na-egosi na ọ ziri ezi ma ghara ikpughe ihe ọ bụla. Ihe akaebe zero-knowledge bụ ákwà mgbochi ahụ. Ọ bụ ihe ga-emecha dozie mgbagwoju anya anyị jiri malite: *Olee otú ọha mmadụ ga-esi nyochaa Azụmahia nke ekweghị ka ha hụ?*

---

## 1. Gịnị mere o ji kwesị unu?

Cheta ihe megidere onwe ya nke dị n’obi Zcash:

- A pụrụ ịtụkwasị blockchain obi n’ihi na **onye ọ bụla nwere ike nyochaa ya n’ihu ọha**.
- Zcash payments bụ **nke nzuzo kpamkpam**: ego ole, onye zitere ya, onye natara ya, ha niile zoro ezo.

Ihe ndị a yiri ka ha enweghị ike ịdịkọ. Nnyocha yiri ka ọ *chọrọ* ile anya. Nzuzo *na-amachibido* ile anya. Ọ bụrụ na unu enweghị ike idozi esemokwu a, unu agaghị enwe ego nzuzo onye ọ bụla nwere ike ịtụkwasị obi.

**Ihe akaebe zero-knowledge (ZKP)** na-edozi esemokwu a. Ọ na-eme ka **onye na-egosi ihe akaebe** kwenye **onye na-enyocha ya** na nkwupụta bụ eziokwu **n’ekpugheghị ihe ọ bụla gafere eziokwu ahụ n’onwe ya.** Ọnụ ego ọ bụla. Njirimara ọ bụla. Note ọ bụla. Naanị: *…ihe niile dị ebe a na-agbaso iwu.…* Ka anyị buru ụzọ ghọta echiche ya tupu anyị abanye n’ihe dị mgbagwoju anya.

---

## 2. Nghọta ya: ihe akaebe atọ a na-ahụ kwa ụbọchị

**Ihe akaebe na ị maara okwuntughe, n’ekwughị ya.** Weebụsaịtị nwere ike ịchọpụta na unu maara okwuntughe unu site n’ikiri ka unu si kpọghee ihe okwuntughe ahụ naanị ya nwere ike ịkpọghe, n’ahụghị okwuntughe ahụ n’onwe ya. Unu na-egosi *na unu maara ya* n’*ekpugheghị* ya.

**Enyi nke na-enweghị ike ịmata agba na bọọlụ abụọ.** Unu ji bọọlụ uhie na bọọlụ akwụkwọ ndụ akwụkwọ ndụ yiri otu n’anya enyi unu nke na-enweghị ike ịmata agba. Unu chọrọ ime ka o kwenye na ha bụ *agba dị iche iche* n’ekwughị ya nke bụ nke. Ọ na-ezo ha abụọ n’azụ ya, ọ nwere ike ịgbanwe ebe ha nọ, ma gosi unu otu. Unu na-ekwu ma ọ gbanwere ha. Ọ bụrụ na bọọlụ ndị ahụ dị iche n’ezie, unu na-aza nke ọma mgbe niile. Ọ bụrụ na ha bụ otu, unu ga na-eche, unu ga-azakwa nke ọma naanị ọkara oge. Mgbe agba 20 gasịrị, usoro azịza ziri ezi unu na-akwụsịghị ga-eme ka o kwenye na agba ha dị iche, ma ọ gaghị ama nke bụ bọọlụ uhie. **O kwenyere n’eziokwu ma ọ mụtaghị ihe ọzọ.** Nke ahụ bụ zero-knowledge n’ụdị dị mfe.

**Ọgba ahụ.** Ọgba dị okirikiri nwere ọnụ ụzọ anwansi n’azụ ya nke na-emeghe naanị site n’okwu nzuzo. Unu na-ekwu na unu maara okwu ahụ. Iji gosi ya n’ekpugheghị ya: onye na-enyocha ihe akaebe na-eche n’èzí ka unu bata n’ime ọgba ma họrọ n’amaghị ama ụzọ aka ekpe ma ọ bụ aka nri. Onye na-enyocha ya ewee tie mkpu, gwa unu akụkụ ọ chọrọ ka unu si na ya *pụta*. Ọ bụrụ na unu maara okwu ahụ n’ezie, unu nwere ike ime ihe a rịọrọ mgbe niile (unu nwere ike imeghe ọnụ ụzọ ahụ iji gbanwee akụkụ ma ọ bụrụ na ọ dị mkpa). Ọ bụrụ na unu na-eme ka hà bụ eziokwu, unu nwere ike isi n’akụkụ ziri ezi pụta naanị ma chi dịrị unu mma, ohere 50/50 n’otu agba ọ bụla. Tinyegharịa ya ugboro 20, ohere onye na-eme ka hà bụ eziokwu ga-eji lanarị erughị otu n’ime otu nde.

Akụkọ ọgba ahụ na-egosi nwayọ **nkwa atọ** ihe akaebe zero-knowledge ọ bụla ga-emezu.

---

## 3. Nkwa atọ ahụ

![alt text](/content-images/image-24-b559d31849.webp)

| Nkwa | N’akụkọ ọgba ahụ | Na Zcash |
|---|---|---|
| **Ịzuoke** | Ọ bụrụ na unu maara okwu ahụ, unu na-apụta n’akụkụ ziri ezi mgbe niile | Azụmahia ziri ezi na-ewepụta ihe akaebe a nabatara mgbe niile |
| **Izi ezi** | A na-ejide onye na-eme ka hà bụ eziokwu n’ụzọ doro anya | Azụmahia aghụghọ (ego e mepụtara n’ụzọ adịgboroja, itinye ego ahụ ugboro abụọ) enweghị ike iwepụta ihe akaebe a nabatara |
| **Zero-knowledge** | Onye na-enyocha ihe akaebe anaghị anụ okwu nzuzo ahụ | Netwọk anaghị amata ego ole, Adreesị akpa ego, ma ọ bụ note nke a na-ekwu maka ya |

Ọ bụrụ na otu n’ime ihe ndị a adịghị, usoro ahụ ga-ada: ma ọ bụrụ na enweghị ịzuoke, a ga-ajụ ndị ọrụ na-eme ihe n’eziokwu; ma ọ bụrụ na enweghị izi ezi, ndị na-emepụta ego adịgboroja ga-ebipụta ego; ma ọ bụrụ na enweghị zero-knowledge, nzuzo ga-apụ n’anya.

---

## 4. Site n’ọgba ruo *nkwupụta ọ bụla*: circuits na witnesses

Ọgba ahụ na-egosi naanị otu eziokwu na-atọ ụtọ. Zcash kwesịrị igosi nkwupụta sara mbara: *…Amaara m note na-ejibeghị eme ihe dị n’ime osisi ahụ, enyere m ikike imefu ya, a gbakọtara nullifier ya nke ọma, ọnụ ọgụgụ ihe m tinyere na nke m nwetara hà nhata.…* Olee otú anyị ga-esi si n’akụkọ bọọlụ na ọgba rute ebe ahụ?

Ihe jikọtara ha bụ echiche jikọtara usoro isiokwu a dum:

> **A pụrụ ideghachi nkwupụta ọ bụla a pụrụ iji ngụkọta nyochaa ka ọ bụrụ arithmetic circuit:** usoro mgbakwunye na ịmụba n’elu ogige nwere ọnụ ọgụgụ nwere njedebe (Isiokwu 1).

Were circuit ahụ dị ka ndepụta iwu mgbakọ na mwepụ nke *ga-emezu naanị ma ọ bụrụ na nkwupụta ahụ bụ eziokwu.* Ihe nzuzo a na-etinye n’ime ya nke na-eme ka ihe niile kwekọọ—note unu, igodo unu, ụzọ Merkle—ka a na-akpọ **witness.**

![alt text](/content-images/image-25-2479377e43.webp)

N’ihi ya ka anyị ji wepụta Isiokwu 1 maka ogige nwere ọnụ ọgụgụ nwere njedebe, na Isiokwu 3 maka hashes dabara na ZK: circuit na-arụ ọrụ site na mgbakọ n’ogige, ya mere a ga-egosipụta ọrụ ọ bụla dị n’ime nkwupụta ahụ (gụnyere hashing na ịrịgo n’osisi Merkle nke Isiokwu 4) n’ụdị ahụ. Ka ọrụ nke ọ bụla dịrị mfe igosipụta, otú ahụ ka ihe akaebe ga-adị obere ma dị ngwa.

---

## 5. Ime ka ọ baa uru: enweghị mkparịta ụka na ịdị nkenke

Ọgba ahụ chọrọ ọtụtụ agba nke ịjụ ajụjụ na ịza. Nke a agaghị arụ ọrụ nke ọma maka blockchain, ebe a ga-ebipụta ihe akaebe otu ugboro ma onye ọ bụla nyochaa ya ruo mgbe ebighị ebi. Nkwalite abụọ na-edozi nke a.

**Enweghị mkparịta ụka (echiche Fiat-Shamir).** Kama ka onye na-enyocha ihe akaebe nọrọ ebe ahụ na-eti mkpu ihe ịma aka na-enweghị isi, onye na-egosi ihe akaebe na-ewepụta …ihe ịma aka ndị na-enweghị isi… ahụ n’onwe ya site na *ịme hash* nke ihe akaebe o mepụtalarị. Ebe ọ bụ na hash dị mma enweghị ike ibu amụma (Isiokwu 3), onye na-egosi ihe akaebe enweghị ike ịhazi ihe ịma aka ndị ahụ ka ha baara ya uru. Mkparịta ụka ahụ na-aga n’ihu na-aga n’ihu na-aghọ **otu ihe akaebe zuru oke n’onwe ya** nke onye ọ bụla nwere ike nyochaa ma emechaa, na-enweghị mkparịta ụka.

**Nkenke.** Usoro kacha mma na-eme ka ihe akaebe **dị obere ma dị ngwa inyocha, n’agbanyeghị otú nkwupụta ahụ hà.** Nke a bụ akụkụ na-eju anya n’ezie.

> Ihe akaebe Groth16 (usoro Sapling na-eji) dị ihe dị ka **192 bytes**, a na-enyochakwa ya n’ime millisecond ole na ole, *ma nkwupụta ọ na-egosi ọ̀ dị obere ma ọ bụ dị nnukwu nke ukwuu.* Narị bytes ole na ole nwere ike igosi na e mere ngụkọta nwere ọtụtụ puku iwu.

Jikọta ihe ndị a, unu enwee ndebiri mkpụrụedemede unu ga-ahụ ebe niile:

> **zk-SNARK** = **z**ero-**k**nowledge **S**uccinct **N**on-interactive **AR**gument of **K**nowledge. Zero-knowledge (ọ naghị ekpughe ihe ọ bụla), succinct (dị obere ma dị ngwa), enweghị mkparịta ụka (otu oge), argument of knowledge (onye na-egosi ihe akaebe *maara n’ezie* witness ziri ezi).

---

## 6. Otu nsogbu dị: trusted setup

Enweghị nri ehihie efu. Ọtụtụ SNARK chọrọ **setup** a na-eme otu ugboro iji mepụta parampat ọha maka circuit ahụ. Setup na-ewepụta ọnụọgụ nzuzo na-enweghị isi dịka ihe na-esochi ya, a ghaghịkwa **ibibi ọnụọgụ nzuzo ahụ.** Ọ bụrụ na onye ọ bụla debe ya, ha nwere ike imepụta ihe akaebe adịgboroja, ya bụ, **imepụta ego adịgboroja** (ma, nke dị mkpa, ha ka *agaghị* enwe ike imebi nzuzo).

A na-akpọkarị ihe nzuzo fọdụrụnụ a **ihe mkpofu na-egbu egbu (toxic waste).** Iji tụfuo ya n’ụzọ dị nchebe, Zcash haziri **emume ọtụtụ ndị sonyere** dị mgbagwoju anya ebe ọtụtụ ndị sonyere nọọrọ onwe ha tinyere ọnụọgụ na-enweghị isi nke ha; ọ bụrụhaala na *ọbụlagodi otu onye* bibiri nke ya n’eziokwu, a gaghị enwe ike nwetaghachi ihe mkpofu na-egbu egbu ahụ.

![alt text](/content-images/image-26-cdad6625cd.webp)

Usoro ọhụrụ ewepụla mkpa a kpamkpam, nke bụ otu n’ime nnukwu ihe mere Zcash ji gbanwee usoro ihe akaebe ya ka oge na-aga.

---

## 7. Ebe nke a dị na Zcash

| Nhazi | Usoro ihe akaebe | Ọ chọrọ trusted setup? | Ihe e ji wuo ya |
|---|---|---|---|
| **Sprout** (nke mbụ) | zk-SNARK mbụ | Ee | emume mbụ |
| **Sapling** | **Groth16** | Ee (emume ọtụtụ ndị sonyere “Powers of Tau” + emume Sapling) | **BLS12-381** (Isiokwu 2) |
| **Orchard** (nke ugbu a) | **Halo 2** | **Enweghị trusted setup** | **Pallas / Vesta** (Isiokwu 2) |

Njem site na Sprout gaa na Sapling ruo na Orchard bụkarị akụkọ banyere ihe akaebe na-aghọwanye obere, ngwa ngwa, ma na-ewepụ trusted setup. **Halo 2**, nke Orchard na-eji, achọghị emume ọ bụla ma e wuru ya ka o nwee ike ịkwado *recursion* (ihe akaebe na-enyocha ihe akaebe ndị ọzọ). Ọ bụ ya mere Orchard ji eji **cycle** nke akụkụ gbagọrọ agbagọ Pallas/Vesta sitere na Isiokwu 2: e megharịrị akụkụ nke ọ bụla ka o nyochaa ihe akaebe e dere n’elu nke ọzọ.

Nke a mechiri nnukwu okirikiri anyị malitere n’Isiokwu 0. Ime anwansi …n’azụ ákwà mgbochi… bụ **zk-SNARK**: ọ na-egosi na Azụmahia unu mezuru arithmetic circuit nwere iwu niile, ma ọ naghị ekpughe ihe ọ bụla ma e wezụga ntakịrị ozi …ziri ezi.…

---

## 8. Nkọwa eziokwu

Ihe akaebe zero-knowledge bụ ngalaba miri emi, anyị kpachapụrụ anya nọrọ n’ọkwa nghọta izugbe. Anyị akọwaghị oke puru omume ziri ezi dị na izi ezi, ụdị arithmetic circuit ziri ezi (R1CS, PLONKish, na ihe ndị ọzọ), otú polynomials na commitments si eme ka circuit ghọọ ihe akaebe dị mkpirikpi, ma ọ bụ ihe na-eme n’ime Groth16 na Halo 2 n’ezie. Akụkọ ọgba ahụ bụ ihe akaebe *nwere mkparịta ụka*; usoro ndị a na-eji eme ihe n’ezie enweghị mkparịta ụka, ha dịkwa mgbagwoju anya karịa nke ukwuu. Ọ dịghị nke ọ bụla n’ime ihe ndị ahụ na-agbanwe isi ihe a: igosi na circuit mezuru site na witness nzuzo, n’ụzọ zuru ezu, nke ziri ezi, na-ekpugheghị ihe ọ bụla. Ngwaọrụ dị n’ime ya bụ usoro isiokwu dum nke ya.

---

## 9. Nchịkọta

- **Ihe akaebe zero-knowledge** na-eme ka onye na-egosi ihe akaebe kwenye onye na-enyocha ya na nkwupụta bụ eziokwu **ma ọ naghị ekpughe ihe ọzọ**, na-edozi esemokwu dị n’etiti nyocha na nzuzo.
- Ọ ga-emezu nkwa atọ: **ịzuoke** (nkwupụta ndị bụ eziokwu na-eme ka ndị mmadụ kwenye), **izi ezi** (nkwupụta ụgha enweghị ike ime nke a), na **zero-knowledge** (onye na-enyocha ya na-amụta naanị na …ọ bụ eziokwu.…).
- A na-atụgharị nkwupụta dị iche iche ka ọ bụrụ **arithmetic circuits** n’elu ogige nwere ọnụ ọgụgụ nwere njedebe; ihe nzuzo na-eme ka circuit ahụ mezuo bụ **witness**. Ọ bụ ya mere ogige nwere ọnụ ọgụgụ nwere njedebe na hashes dabara na ZK ji dị mkpa.
- **Fiat-Shamir** na-eme ka ihe akaebe **ghara ịchọ mkparịta ụka** (otu oge); usoro kacha mma na-adịkwa **nkenke** (ihe akaebe Groth16 dị ihe dị ka **192 bytes**, a na-enyochakwa ya n’ime millisecond ole na ole n’agbanyeghị nha nkwupụta ahụ). Ha abụọ jikọtara ọnụ: **zk-SNARK**.
- Ụfọdụ SNARK chọrọ **trusted setup**, a ga-ebibikwa **ihe mkpofu na-egbu egbu** fọdụrụnụ (site n’emume ọtụtụ ndị sonyere); imebi ya ga-eme ka o kwe omume imepụta ego adịgboroja ma **ọ gaghị** emebi nzuzo.
- **Sapling** na-eji **Groth16** (trusted setup, BLS12-381); **Orchard** na-eji **Halo 2** (enweghị trusted setup, Pallas/Vesta, dabara maka recursion).

---

## Nkọwa okwu

| Okwu | Ihe ọ pụtara n’asụsụ dị mfe |
|---|---|
| **Zero-knowledge proof** | Ime ka mmadụ kwenye na nkwupụta bụ eziokwu n’ekpugheghị ihe ọzọ |
| **Prover / Verifier** | Onye na-enye ihe akaebe / onye na-enyocha ya |
| **Completeness** | A na-anabata nkwupụta ndị bụ eziokwu mgbe niile (ma ọ bụrụ na onye na-egosi ihe akaebe na-eme ihe n’eziokwu) |
| **Soundness** | A na-ajụ nkwupụta ụgha (ndị na-aghọ aghụghọ enweghị ike imeri ma e wezụga ma chi dịrị ha mma) |
| **Witness** | Ihe nzuzo a na-etinye n’ime ya nke na-eme ka nkwupụta ahụ bụrụ eziokwu |
| **Arithmetic circuit** | Nkwupụta e degharịrị ka ọ bụrụ mgbakwunye na ịmụba n’elu ogige nwere ọnụ ọgụgụ nwere njedebe |
| **Non-interactive (Fiat-Shamir)** | Ihe akaebe otu oge nke na-achọghị mkparịta ụka ozugbo |
| **Succinct** | Ihe akaebe ahụ dị obere ma dịkwa ngwa inyocha n’agbanyeghị nha nkwupụta ahụ |
| **zk-SNARK** | Zero-knowledge Succinct Non-interactive ARgument of Knowledge |
| **Trusted setup / toxic waste** | Ịmepụta parampat otu ugboro, nke a ga-ebibikwa ihe nzuzo fọdụrụnụ |

---

## Ajụjụ ndị a na-ajụkarị

**Ọ bụrụ na ihe akaebe ahụ ekpugheghị ihe ọ bụla, olee otú inyocha ya si baa uru?**
N’ihi na e haziri mgbakọ na mwepụ ahụ ka naanị witness bụ ezie ma dị mma nwee ike iwepụta ihe akaebe gafere nyocha. Ịgafe nyocha ahụ n’onwe ya bụ ihe akaebe, ọ dịghị mkpa ikpughe ihe ọ bụla.

**Mmadụ nwere ike imepụta ihe akaebe adịgboroja?**
Izi ezi na-eme ka nke a ghara ịbụ ihe a pụrụ ime n’ụzọ dị mfe. Nanị ihe pụrụ iche bụ SNARK nke e debere ihe mkpofu na-egbu egbu sitere na trusted setup ya; nke a bụ kpọmkwem ihe mere emume ibibi ya ji dị mkpa.

**Ọ bụrụ na trusted setup mebiri emebi, ọ ga-ekpughe data nzuzo m?**
Mba. Ọ ga-ekwe ka onye mwakpo mepụta ego *ọhụrụ* n’ụzọ adịgboroja, ma ọ **gaghị** ekpughe ego ole, Adreesị akpa ego, ma ọ bụ notes. Nzuzo na izi ezi bụ nkwa dị iche iche.

**Gịnị mere Zcash ji gbanwee usoro ihe akaebe ka oge na-aga?**
Iji nweta ihe akaebe dị obere ma dị ngwa, nakwa, site na Halo 2, iwepụ trusted setup kpamkpam na ime ka recursion kwe omume.

---

### Nwalee nghọta unu

N’akụkọ ọgba ahụ, gịnị mere o ji dị mkpa na onye na-enyocha ihe akaebe na-ahọrọ akụkụ ụzọ ọ ga-esi apụta *mgbe* onye na-egosi ihe akaebe banyelarị n’ime, kama ikwupụta ya tupu oge eruo? *(Azịza dị n’okpuru.)*

<details><summary>Azịza</summary>

Ọ bụrụ na onye na-enyocha ihe akaebe ekwupụta akụkụ ahụ ụzọ, onye na-eme ka hà bụ eziokwu nke na-amaghị okwu ahụ nwere ike isi ná mmalite bata n’akụkụ ahụ ma pụtakwa n’otu akụkụ ahụ, n’enweghị mkpa ọnụ ụzọ ahụ. Ịhọrọ *mgbe* onye na-egosi ihe akaebe kpebisiri ike n’ụzọ ọ ga-esi eje na-amanye onye na-eme ka hà bụ eziokwu ịdabere n’ụfọdụ chi (50/50 n’agba ọ bụla), nke bụ ihe na-eme ka agba ugboro ugboro kwenye ndị mmadụ. Usoro a nke …ibu ụzọ kpebie ụzọ, e mesịa enweta ihe ịma aka… bụ kpọmkwem ihe Fiat-Shamir na-echekwa site n’inweta ihe ịma aka ahụ site na hash nke ihe akaebe onye na-egosi ihe akaebe kpebisilarị ike.
</details>

---

### Ihe na-esote

**Isiokwu 6 . Protocol nke e chebere echebe, site ná mmalite ruo ná ngwụcha:** isi njedebe nke usoro ahụ. Anyị ga-ewere ihe niile—notes, commitments, osisi note commitment, nullifiers, nguzozi uru, na ihe akaebe zero-knowledge—jikọta ha ọnụ ka ha bụrụ Azụmahia Zcash nke e chebere echebe zuru ezu, na-emechi okirikiri ọ bụla e meghere n’Isiokwu 0.

*Akụkụ nke usoro isiokwu* Zcash *sitere n’Ụkpụrụ Mbụ maka [ZecHub](https://zechub.org). Ikikere CC BY-SA 4.0.*
