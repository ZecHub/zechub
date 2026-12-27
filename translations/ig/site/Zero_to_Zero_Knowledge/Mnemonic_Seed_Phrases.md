# Zero to Zero Knowledge: Mkpụrụ Okwu Ncheta

**Usoro:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Mkpụrụ okwu ncheta, nke a na-akpọkwa mkpụrụ okwu mgbake (recovery phrase), bụ ndepụta okwu na-edobe nzuzo nke e-akpa ego (wallet) si na ya ewepụta igodo ya niile. Onye ọ bụla ji mkpụrụ okwu ndị ahụ na-achịkwa ego ahụ, nke mere ha ji bụrụ ntọala nke ijide akụ n'onwe onye. Ibe a na-akọwa otú e si emepụta mkpụrụ okwu ndị a, otú ha si aghọ igodo na Adreesị akpa ego, na otú e si echekwa ha n'enweghị ihe ize ndụ.

## Ihe mkpụrụ okwu mgbake bụ

Ọtụtụ e-akpa ego na-agbaso ụkpụrụ **BIP-39**. Mkpụrụ okwu na-amalite site na data a na-amaghị ama, nke a na-akpọ entropy. Ka entropy na-abawanye, ka mkpụrụ okwu ahụ na-esiwanye ike:

| Entropy | Nọmba nlele | Okwu |
|---|---|---|
| 128 bits | 4 bits | 12 |
| 256 bits | 8 bits | 24 |

BIP-39 na-akọwakwa ogologo ndị dị n'etiti ndị a. Ọtụtụ e-akpa ego Zcash na-eji okwu 24; lelee e-akpa ego gị ka ị mara ogologo o mepụtara.

## Otu esi emepụta mkpụrụ okwu nwere okwu 12

1. **Mepụta entropy.** E-akpa ego na-emepụta bits 128 site n'ebe data enweghị usoro si abịa nke e chebere nke ọma.
2. **Tinye checksum.** Ọ na-eji SHA-256 mepụta hash nke entropy ahụ, tinyezie bits 4 mbụ nke hash ahụ. Checksum na-enyere e-akpa ego aka ịchọpụta ọtụtụ mmejọ ide mkpụrụ okwu mgbe ị na-eweghachi ya.
3. **Kewaa ya n'ìgwè bits 11.** Bits 132 ahụ (128 + 4) na-ekewa gaa n'ìgwè iri na abụọ nke bits 11.
4. **Jikọta ha na okwu.** Otu ọ bụla bụ ọnụọgụ sitere na 0 ruo 2047, nke na-ahọrọ okwu n'ime ndepụta okwu BIP-39 nwere kpọmkwem okwu 2,048. Ndepụta okwu dị n'ọtụtụ asụsụ.

Ihe si na ya pụta bụ mkpụrụ okwu mmadụ nwere ike ịgụ, nke a pụrụ idepụta ma tinyeghachi ọzọ.

## Site na mkpụrụ okwu gaa na seed, wee gaa na Adreesị akpa ego

1. **Mkpụrụ okwu gaa na seed.** BIP-39 na-agbatị mkpụrụ okwu ahụ ka ọ bụrụ seed byte 64 (bits 512) site na PBKDF2 (HMAC-SHA512, ugboro 2,048). Enwere ike ịgwakọta passphrase n'ime ya; passphrase dị iche na-emepụta e-akpa ego dị iche kpamkpam.
2. **Seed gaa na igodo nna ukwu.** Maka Zcash, ZIP 32 na-emepụta igodo nna ukwu na koodu chain site na seed ahụ site na iji BLAKE2b. Koodu chain na-enyere e-akpa ego aka iwepụta igodo ụmụaka n'usoro ọkwa.
3. **Igodo gaa na Adreesị akpa ego.** Site na Igodo ego ọ bụla, e-akpa ego na-ewepụta viewing key kwekọrọ na ya na ọtụtụ Adreesị akpa ego ịkwụ ụgwọ ọ chọrọ.

Ịmepụta igodo na-agbaso otu usoro mgbe niile: otu mkpụrụ okwu ahụ na-emepụta otu igodo ndị ahụ mgbe niile, n'otu usoro. Nke a na-eme ka o kwe omume iweghachi ha n'iji e-akpa ego ọ bụla dabara adaba.

## Ihe pụrụ iche gbasara Zcash

ZIP 32 na-akọwa iwepụta igodo n'usoro ọkwa maka pool ndị e chebere echebe nke Zcash. Ebe ọ bụ na a na-ewepụta igodo n'alaka osisi, enwere ike inye ikike **ikiri** na **imefu** n'ebe dị iche iche maka akụkụ osisi ahụ, n'ekpugheghị seed nna ukwu. Site na Igodo ego, e-akpa ego na-ewepụta:

- **igodo ikiri zuru ezu**, nke na-ahụ Azụmahịa ndị na-abata na ndị na-apụ apụ,
- **igodo ikiri ndị na-abata**, nke na-ahụ naanị Azụmahịa ndị na-abata,
- otu **Adreesị akpa ego ịkwụ ụgwọ** maka pool Sapling na Orchard.

E-akpa ego na-ewepụtakwa Adreesị akpa ego *ime* maka ọrụ nke ha, dịka ịnata ego a na-eweghachi ma ọ bụ izochi ego Oha na-akpaghị aka; ndị a dị iche na Adreesị akpa ego ị na-enye ndị na-eziga ego.

## Ụbọchị ọmụmụ e-akpa ego

E-akpa ego Zcash ga-enyocha blockchain iji chọta note gị. **Elu ụbọchị ọmụmụ** bụ block e mepụtara e-akpa ego na ya. Debe ya na mkpụrụ okwu ahụ: iweghachi ya site n'iji ụbọchị ọmụmụ ziri ezi na-ezere inyocha chain dum, ebe ụbọchị ọmụmụ gafere oge e kere ya nwere ike ime ka a ghara ịhụ ụfọdụ ego.

## Otu esi echekwa mkpụrụ okwu mgbake n'enweghị ihe ize ndụ

- **Dee ya n'akwụkwọ ma ọ bụ n'ígwè** ma debe ya n'ebe na-anọghị n'ịntanetị, n'ihe karịrị otu ebe dị nchebe.
- **Ekekọrịtala ya ma ọlị**, etinyela ya na weebụsaịtị, ezipụkwala ya n'ozi. Ọ dịghị ndị otu e-akpa ego ma ọ bụ onye ọrụ nkwado kwesịrị ịnweta ya.
- **Echekwala ya ma ọlị** n'foto, ngwa ndetu ma ọ bụ nchekwa igwe ojii.
- **Nwalee ndabere ahụ** site n'iweghachi ya na e-akpa ego ọhụrụ nwere obere ego tupu ịdabere na ya.
- **Chekwaa passphrase ahụ** iche ma ọ bụrụ na ị na-eji otu; ọ bụrụ na ọ funahụ, ego ahụ ga-efunahụkwa.

## Gụọkwuo

- [ZIP 32: E-akpa ego ndị nwere usoro igodo e chebere echebe nke a na-ekpebi n'ụzọ doro anya](https://zips.z.cash/zip-0032)
- [Zcash Nkọwapụta Protocol](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Koodu ncheta maka imepụta igodo ndị a na-ekpebi n'ụzọ doro anya](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Iweghachi ego](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): usoro zuru ezu
