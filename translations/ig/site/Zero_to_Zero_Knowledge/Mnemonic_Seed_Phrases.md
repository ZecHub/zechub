# Zero to Zero Knowledge: Mkpuru mgbake [Mnemonic Seed Phrases]

**Usoro:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Mkpuru mgbake, nke a na-akpọkwa mkpuru okwu mgbake, bụ ndepụta okwu na-edobe nzuzo nke e-akpa ego si na ya ewepụta igodo ya niile. Onye ọ bụla nwere mkpuru okwu ndị a na-achịkwa ego ahụ; ya mere, ha bụ ntọala nke ijide akụ nke onwe. Ibe a na-akọwa otu e si emepụta mkpuru okwu ndị a, otu ha si aghọ igodo na Adreesị, na otu e si echekwa ha nke ọma.

## Ihe mkpuru mgbake bụ

Ọtụtụ e-akpa ego na-agbaso ọkọlọtọ **BIP-39**. Mkpuru okwu na-amalite site na data na-enweghị usoro, nke a na-akpọ entropy. Ka entropy na-abawanye, otú ahụ ka mkpuru okwu ahụ na-esikwu ike:

| Entropy | Nchikota nyocha | Okwu |
|---|---|---|
| 128 bits | 4 bits | 12 |
| 256 bits | 8 bits | 24 |

BIP-39 na-akọwakwa ogologo ndị dị n’etiti ndị a. Ọtụtụ e-akpa ego Zcash na-eji okwu 24; lelee e-akpa ego gị ka ị mara ogologo o mepụtara.

## Otu e si emepụta mkpuru okwu nwere okwu 12

1. **Mepụta entropy.** E-akpa ego na-emepụta bits 128 site n’ebe nchekwa na-emepụta ọnụọgụ na-enweghị usoro.
2. **Tinye nchikota nyocha.** Ọ na-eji SHA-256 hash entropy ahụ ma tinye bits 4 mbụ nke hash ahụ. Nchikota nyocha a na-enyere e-akpa ego aka ịchọpụta ọtụtụ mmejọ ide mgbe ị na-eweghachite ya.
3. **Kewaa ya n’ìgwè bits 11.** Bits 132 (128 + 4) ahụ na-ekewa n’ìgwè iri na abụọ, nke ọ bụla nwere bits 11.
4. **Tụnye ha n’okwu.** Ìgwè nke ọ bụla bụ ọnụọgụ sitere na 0 ruo 2047, nke na-ahọrọ otu okwu n’ime ndepụta okwu BIP-39 nwere kpọmkwem okwu 2,048. Ndepụta okwu ndị a dị n’ọtụtụ asụsụ.

Ihe si na ya pụta bụ mkpuru okwu mmadụ nwere ike ịgụ, nke a pụrụ idekọ ma tinyeghachi.

## Site na mkpuru okwu ruo na seed, ruo na Adreesị

1. **Mkpuru okwu ruo na seed.** BIP-39 na-agbanwe mkpuru okwu ahụ ka ọ bụrụ seed nwere byte 64 (bits 512) site na iji PBKDF2 (HMAC-SHA512, ugboro 2,048). A pụrụ itinye passphrase n’ime ya; passphrase dị iche na-emepụta e-akpa ego dị iche kpamkpam.
2. **Seed ruo na igodo nna ukwu.** Maka Zcash, ZIP 32 na-ewepụta igodo nna ukwu na koodu chain site na seed ahụ site na iji BLAKE2b. Koodu chain na-eme ka e-akpa ego nwee ike iwepụta igodo ụmụ n’usoro ọkwa.
3. **Igodo ruo na Adreesị.** Site na Igodo ego nke ọ bụla, e-akpa ego na-ewepụta viewing key kwekọrọ na ya, yana Adreesị ịkwụ ụgwọ ole ọ bụla ọ chọrọ.

Ịmepụta igodo na-agbaso usoro a kapịrị ọnụ: otu mkpuru okwu ahụ na-emepụta otu igodo mgbe niile, n’otu usoro ahụ. Nke a na-eme ka o kwe omume iweghachite ya n’e-akpa ego ọ bụla dakọtara.

## Atụmatụ pụrụ iche nke Zcash

ZIP 32 na-akọwa otu e si ewepụta igodo n’usoro ọkwa maka pool nke nke e chebere echebe nke Zcash. Ebe ọ bụ na a na-ewepụta igodo n’usoro osisi, a pụrụ inyefe ikike **ikiri** na **imefu** iche iche maka akụkụ ụfọdụ nke osisi ahụ n’ekpugheghị seed nna ukwu. Site na Igodo ego, e-akpa ego na-ewepụta:

- **full viewing key**, nke na-ahụ Azụmahia na-abata na nke na-apụ,
- **incoming viewing key**, nke na-ahụ naanị Azụmahia na-abata,
- otu setị nke **Adreesị ịkwụ ụgwọ** maka pool Sapling na Orchard.

E-akpa ego na-ewepụtakwa Adreesị *ime* maka ọrụ nke aka ha, dịka ịnata ego fọdụrụ ma ọ bụ ichekwa ego Oha na-akpaghị aka, nke dị iche na Adreesị ị na-enye ndị zitere gị ego.

## Ụbọchị ọmụmụ e-akpa ego

E-akpa ego Zcash ga-enyocha blockchain iji chọta note gị. **Ogo ụbọchị ọmụmụ** bụ block e kere e-akpa ego na ya. Debe ya na mkpuru okwu ahụ: iweghachi ya site na iji ụbọchị ọmụmụ ziri ezi na-ezere inyocha chain ahụ dum, ebe iji ụbọchị ọmụmụ gafere oge kwesịrị ekwesị nwere ike ime ka a ghara ịhụ ego ụfọdụ.

## Otu e si echekwa mkpuru mgbake nke ọma

- **Dee ya n’akwụkwọ ma ọ bụ n’ígwè** ma debe ya na ebe na-anaghị ejikọta na ịntanetị, n’ihe karịrị otu ebe nchekwa.
- **Ekekọrịtala ya ma ọlị**, etinyela ya na weebụsaịtị, ezipụkwala ya n’ozi. Ọ dịghị ndị otu e-akpa ego ma ọ bụ onye ọrụ enyemaka chọrọ ya.
- **Edekwala ya** na foto, ngwa ndetu, ma ọ bụ ebe nchekwa igwe ojii.
- **Nwalee ndabere ahụ** site n’iweghachi ya n’e-akpa ego ọhụrụ nwere obere ego tupu ịdabere na ya.
- **Chekwaa passphrase ahụ** iche ma ọ bụrụ na ị na-eji ya; ọ bụrụ na i tufuo ya, ego ahụ ga-efu.

## Ihe ndị ọzọ a ga-agụ

- [ZIP 32: E-akpa ego ndị a na-echebe echebe, ndị nwere igodo n’usoro ọkwa nke a na-ekpebi](https://zips.z.cash/zip-0032)
- [Zcash Nkọwa ụkpụrụ](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Koodu mkpuru okwu maka imepụta igodo a na-ekpebi](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Iweghachite ego](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): usoro dum
