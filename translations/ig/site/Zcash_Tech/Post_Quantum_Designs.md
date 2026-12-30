<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Designs.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Nhazi Mgbe-Kwantum

## Nchịkọta dị mkpirikpi

- Ebe nrụọrụ [Post-Quantum Zcash](https://zcash.github.io/pqzcash/) bụ ebe ọha na eze na-achịkọta nyocha gbasara atụmatụ ndị nwere ike ime ka usoro Zcash e chebere echebe [shielded] bụrụ nke nchebe ya na-eguzogide mwakpo kwantum.
- Ọ na-edekọ ma na-atụnyere usoro proof na atụmatụ commitment (gụnyere ọrụ metụtara Ragu na Project Tachyon).
- Atụmatụ ndị kacha aga n’ihu gụnyere **Kishu** nke dabeere na lattice, na **Hinoki** na **Tanuki** ndị dabeere na hash. Hinoki nwere ụdị nnwale; ndị nke ọzọ bụ ụdị atụ arụmọrụ ugbu a.
- Emebeghị mkpebi ọ bụla gbasara iji ha eme ihe. Mgbanwe ọ bụla ga-achọ consensus nke obodo, ZIP, na network upgrade.
- Ọrụ a na-akwado usoro ndị amalitelarị: note ndị a pụrụ iweghachite site na mgbakọ kwantum na Ironwood (ZIP 2005) na signature Oha na-eguzogide kwantum site na Bonsai (NU8).

## Ihe ọ bụ

Ebe [Post-Quantum Zcash](https://zcash.github.io/pqzcash/) malitere dịka akwụkwọ na-akọwa atụmatụ Daira-Emma Hopwood, ma too ghọọ ebe ọtụtụ ụlọ ọrụ na-achịkọta nyocha. Akwụkwọ bụ isi bụ nke e bipụtara site na ebe nchekwa koodu ahụ. Ụdị atụ nkwado, data, na ndetu dịkwa n’akụkụ ya.

Ebe nrụọrụ ahụ na-akọwapụta na nke a bụ nyocha na nkọwa. Ọ bụghị atụmatụ niile ka a pụrụ itinye n’ọrụ n’ụzọ bara uru, mgbanwe dị n’etiti uru na ọghọm ha nwekwara ike ịgbanwe ka ihe ọmụma banyere adịghị ike nke discrete logarithm na-etolite. A na-eme atụmatụ itinye nkwenye iwu na-egosi na ihe e kwuru gbasara atụmatụ ndị a ziri ezi n’ọdịnihu.

Ebe nchekwa koodu mbụ: [github.com/zcash/pqzcash](https://github.com/zcash/pqzcash)

## Atụmatụ ndị kacha aga n’ihu

A na-egosipụta ụdị atọ nke usoro proof ugbu a:

- **Kishu** — nke dabeere na lattice
- **Hinoki** — nke dabeere na hash (e nwere mmemme ụdị nnwale)
- **Tanuki** — nke dabeere na hash (naanị ụdị atụ arụmọrụ dị)

Akwụkwọ ahụ na-enyochakwa atụmatụ commitment ndị dabara maka ihe owuwu dịka Ragu (atụmatụ proof-carrying-data jikọtara na Project Tachyon), ma na-atụnyere nhọrọ ndị dabeere na lattice na ndị dabeere na hash megide ntọala e ji eme ihe ugbu a tupu oge kwantum.

## Otu o si daba na atụmatụ mmepe

Mgbanwe Zcash gaa n’ihe na-eguzogide kwantum na-aga n’usoro:

1. **E tinyelarị n’ọrụ** — Ironwood (NU6.3) webatara note ndị a pụrụ iweghachite site na mgbakọ kwantum (ZIP 2005). Nke a na-enye ndị nwere note n’ime pool Ironwood ụzọ isi nwetaghachi ha ma ọ bụrụ na echiche nchekwa nke elliptic curve aghọkwaghị nke a pụrụ ịtụkwasị obi. Nke a bụ ikike iweghachite, ọ bụghị nchebe zuru ezu pụọ na kwantum.
2. **N’oge na-adịghị anya** — Bonsai na-enye signature (nke dabeere na hash) na-eguzogide kwantum maka adreesị Oha, e zubere ka ọ dịrị njikere na NU8.
3. **N’ọdịnihu dị anya** — Ihe owuwu e chebere echebe nke na-eguzogide kwantum n’uju (proof, signature, na commitment na-eguzogide ndị iro nwere kwantum). Atụmatụ ndị e dere na Post-Quantum Zcash na-elekwasị anya n’usoro a.

Ọrụ ndị metụtara ya gụnyere Project Tachyon (scaling tinyere Nzuzo na-eguzogide kwantum dịka nsonaazụ so ya) na Epoch (nnyocha cryptography na-eguzogide kwantum nwere mmesi obi ike dị elu na Shielded Labs).

## Ibe ndị metụtara ya

- [Nchebe megide Kwantum na Zcash](/zcash-tech/post-quantum-security)
- [Ì Zcash ọ na-eguzogide Kwantum?](/zcash-tech/is-zcash-post-quantum)
- [Bonsai](/zcash-tech/bonsai)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Ironwood](/zcash-tech/ironwood)
- [Halo](/zcash-tech/halo)

## Njikọ mpụga

- [Akwụkwọ Post-Quantum Zcash](https://zcash.github.io/pqzcash/)
- [Ebe nchekwa koodu pqzcash](https://github.com/zcash/pqzcash)
- [ZIP 2005](https://zips.z.cash/zip-2005) (ikike iweghachite site na kwantum)
- [Bonsai](https://bonsai.zakura.com/)
- [Project Tachyon](https://tachyon.z.cash/)
