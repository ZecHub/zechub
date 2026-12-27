<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Bonsai.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Peeji"/>
</a>

# Bonsai, Kọwaa n'ụzọ dị mfe

## Ihe kacha mkpa

- **Bonsai** bụ usoro signature ọhụrụ e tụrụ aro maka adreesị **Oha** Zcash, akụkụ ọha nke Zcash nke na-arụ ọrụ dịka Bitcoin.
- E si naanị ọrụ hash SHA-2 wuo ya. Ndị nchọpụta amaghị usoro quantum ọ bụla nwere ike iji mebie hash dị mma ngwa ngwa.
- N’elu Ledger Nano S Plus, ọ na-ewe ihe dịka sekọnd 24 iji bịanye aka, signature nke ọ bụla na-ewe byte 7,812.
- Ndị otu Zakura bipụtara ya na Disemba 3, 2026, na ebumnuche izipu ya n’ime izu ole na ole. Ebe ụbọchị mmalite ya akabeghị.
- ZEC nke e chebere echebe nwere atụmatụ nke ya: pool Ironwood na-emepụta note ndị nwere ike ịbanye na protocol post-quantum ga-abịa n’ọdịnihu.

---

![Infographic: on the left, a padlock and a quantum computer show that spending from a transparent address reveals the public key; in the center, a bonsai tree built from hash nodes reads "One-Way Hash Blender, built on SHA-2 hashes"; on the right, Bonsai signatures are 7,812 bytes against 16,224 for SLH-DSA SHA2-192s, sign in about 24 seconds against about 11 minutes on a Ledger Nano S Plus, and allow 2.9 million signatures per key, or 462 million for high-volume users; the bottom strip says Bonsai covers transparent t-addresses, shielded ZEC follows the Ironwood path, and the status is proposed on December 3, 2026 by Zakura with no activation date yet](/content-images/bonsai-explained.webp)

## Onye e mere nke a maka ya

- Ndị ọhụrụ hụrụ …Zcash echekwara pụọ na quantum… n’akụkọ ma chọọ nkọwa dị nkenke
- Onye ọ bụla na-edobe ZEC na adreesị Oha ma ọ bụ na hardware wallet
- Ndị odee na ndị nhazi chọrọ otu peeji ha ga-ejikọta

<br/>

## Mkpọchi nwere oghere igodo a na-ahụ anya

Ịkwụ Ụgwọ crypto ọ bụla na-ebu signature dijitalụ. Ọ na-egosi na onye nwe ego ahụ kwadoro ịkwụ ụgwọ ahụ.

Adreesị akpa ego Oha Zcash na-edobe hash nke igodo ọha gị. Igodo ọha n’onwe ya na-anọ n’ezoghị ezo ruo mgbe ị mefuru ego si na adreesị ahụ. N’oge ahụ, ọ na-apụta na blockchain ka mmadụ niile hụ ya.

Signature Oha taa na-eji mgbakọ elliptic-curve. Kọmputa nkịtị ga-ewe oge na-enweghị atụ iji si n’ụzọ azụ pụọ na igodo ọha ruo n’igodo nzuzo. Kọmputa quantum buru ibu nwere ike ime ya ngwa ngwa karịa site n’usoro a na-akpọ algọridim Shor. Igwe dị otú ahụ adịghị taa. Ọ bụrụ na ọ pụta otu ụbọchị, adreesị ndị ekpugherela igodo ọha ha ga-abụ ihe mbụ a ga-elekwasị anya na ya.

<br/>

## Igwekota na-arụ ọrụ naanị otu ụzọ

Bonsai na-eji ọrụ hash dịka naanị ihe e ji wuo ya. Hash na-arụ ọrụ dịka igwekota. A na-etinye mkpụrụ osisi, ihe ọṅụṅụ a gweriri agwakọta apụta n’ime sekọnd. Ọ dịghị onye nwere ike iweghachi ya ka ọ bụrụ otu mkpụrụ osisi ahụ.

Signature ndị sitere na hash bụ echiche a mụọla nke ọma. N’Ọgọstụ 2024, NIST, ụlọ ọrụ ọkọlọtọ nke U.S., kwadoro otu a na-akpọ SLH-DSA (FIPS 205). Ọ so n’ezinụlọ atụmatụ a na-akpọ SPHINCS, Bonsai sokwa n’otu ezinụlọ ahụ. N’ime ya, signature Bonsai bụ otu obere osisi e ji hash wuo, nke dabara na aha ya.

<br/>

## Obere osisi, mgbọrọgwụ siri ike

Na hardware wallet, ntọala SLH-DSA ọkọlọtọ na-adị nwayọ ma ọ bụ buru ibu. Zakura haziri oke ọnụọgụ ya maka ojiji blockchain: ọkwa nchekwa bit 160 nke ga-adị nchebe ruo ọtụtụ iri afọ, signature dị obere, usoro ịbịanye aka hardware wallet nwere ike ijikwa, na nyocha dị ọnụ ala maka node ọ bụla.

| | Bonsai | SLH-DSA SHA2-192s |
|---|---|---|
| Ogo signature | byte 7,812 | byte 16,224 |
| Ịbịanye aka na Ledger Nano S Plus (9 nnwale n’ime 10) | ihe dịka sekọnd 24 | ihe fọrọ nke nta ka ọ bụrụ nkeji 11 |
| Ọrụ node iji nyochaa | ugboro 4 dị obere | ntọala atụnyere |

### Nhazi abụọ, otu usoro

- Nhazi nkịtị bụ maka ekwentị na hardware wallet. Otu igodo na-ejikwa signature ihe dịka nde 2.9.
- Nhazi nnukwu olu bụ maka exchange, pool ịgwụputa na sava ndị ọzọ na-arụsi ọrụ ike. Otu igodo na-ejikwa signature ihe dịka nde 462, sava na-ewekwa ihe dịka sekọnd 0.14 iji bịanye aka.

Nhazi abụọ a na-ewepụta otu signature byte 7,812. Igodo ọ bụla na-abịa na oke signature, signature ọ bụla dị n’okpuru oke ahụ na-edobekwa ọkwa nchekwa bit 160 zuru ezu. Maka otu onye, nde signature 2.9 karịrị ịkwụ Ụgwọ ọ ga-eme n’oge ndụ ya niile.

<br/>

## Gịnị banyere ZEC nke e chebere echebe?

Bonsai metụtara naanị adreesị Oha. ZEC nke e chebere echebe na-aga n’ụzọ dị iche.

Nkwalite [Ironwood](/zcash-tech/ironwood) malitere ọrụ na Julaị 28, 2026. A na-emepụta ego ọhụrụ dị na pool Ironwood ka ọ bụrụ note ndị a pụrụ iweghachite site na quantum. Ọ bụrụ na a ga-agbanyụ protocol elliptic-curve dị ugbu a, a ga-ebuga note ndị a na protocol post-quantum ga-abịa n’ọdịnihu.

<br/>

## Ihe mere ugbu a

E bipụtara Bonsai otu ụbọchị ka National Security Agency nke U.S. kpọchara oku ka e mee ngwa ngwa n’ịgbanwe gaa na cryptography post-quantum. Zakura na-ezube izipu ya n’ime izu ole na ole, ka ndị na-eji Oha nweta nhọrọ echekwara pụọ na quantum ogologo oge tupu kọmputa quantum buru ibu apụta.

<br/>

## Mmejọ a na-emekarị

- **…Bonsai na-eme ka Zcash niile bụrụ post-quantum.…** Ọ metụtara adreesị Oha. ZEC nke e chebere echebe nwere atụmatụ nke ya site na Ironwood.
- **…Kọmputa quantum nwere ike izu ohi ZEC taa.…** Igwe nwere ike ime nke a adịbeghị. Bonsai bụ nkwadebe.
- **…Bonsai amalitela ọrụ.…** A tụrụ aro ya na Disemba 3, 2026. Chọọ ụbọchị mmalite na nkwado e-akpa ego.
- **…Nke a bụ akwụkwọ Bonsai sitere na Commonware.…** Akwụkwọ nyocha 2026 a na-akpọ …Bonsai: Ịkwụ Ụgwọ Nzuzo A Pụrụ Ịmụba… nwere otu aha ahụ ma kọwaa usoro dị iche.
- **…Oke signature pụtara na igodo adịghị ike.…** Oke ahụ bụ akụkụ nke nhazi ahụ. Signature ọ bụla dị n’okpuru ya na-edobe nchekwa bit 160.

<br/>

## Otu esi eme ya

1. Debe ego nchekwa ogologo oge [e chebere echebe](/using-zcash/shielded-pools). Ego ọhụrụ dị na pool Ironwood ejirila usoro a pụrụ iweghachite site na quantum.
2. Ọ bụrụ na ị na-eji adreesị Oha, họrọ e-akpa ego na-eziga ego fọdụrụ gị na adreesị ọhụrụ mgbe ịkwụ Ụgwọ ọ bụla gasịrị. Adreesị a na-ejibeghị emefu ego na-edobe igodo ọha ya n’ezoghị ezo.
3. Mgbe Bonsai malitere ọrụ, melite e-akpa ego gị na firmware hardware wallet gị, soro usoro nkwalite nke e-akpa ego ahụ.

<br/>

## Ihe enyemaka

- [Zakura: Bonsai, signature post-quantum maka Zcash Oha](https://bonsai.zakura.com/)
- [CoinDesk: Ndị mmepe Zcash kwadoro nkwalite Bonsai nke na-eguzogide quantum (Disemba 2026)](https://www.coindesk.com/tech/2026/12/03/zcash-developers-line-up-quantum-resistant-upgrades-as-nsa-urges-faster-shift)
- [Crypto Briefing: Ndị mmepe Zcash kpughere Bonsai (Disemba 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)
- [Ironwood akwụkwọ: Ike Iweghachite Site na Quantum](https://zcash.github.io/ironwood/concepts/quantum-recoverability.html)
- [Ọkọlọtọ NIST FIPS 205: Ọkọlọtọ Signature Dijitalụ Dabeere na Hash Na-enweghị Steeti (Ọgọstụ 2024)](https://csrc.nist.gov/pubs/fips/205/final)

<br/>

## Peeji ndị metụtara ya

- [Nchekwa Post-Quantum na Zcash](/zcash-tech/post-quantum-security)
- [Zcash ọ bụ Post-Quantum?](/zcash-tech/is-zcash-post-quantum)
- [Ironwood](/zcash-tech/ironwood)
- [Zakura Node](/zcash-tech/zakura-node)
- [Atụmatụ Tachyon](/zcash-tech/project-tachyon)
- [Pool ndị e chebere echebe](/using-zcash/shielded-pools)
