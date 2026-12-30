<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Road_To_Quantum_Safe_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Peeji"/>
</a>

# Ụzọ Gaa na ZEC Nkeonwe Echebere pụọ na Kọmpụta Quantum, Kọwaa Ya N’Ụzọ Dị Mfe

*Site na mkpọchi ọhụrụ ruo n’ụlọ ọhụrụ*

> **Ka ọ na-erule Dec 20:** NU8 malitere ịrụ ọrụ na Mainnet na Dec 17, 2026 (block 3,685,000). Ironwood anọwo na-arụ ọrụ kemgbe July 2026. Tachyon ka bụ atụmatụ a na-atụ aro. Ọrụ na-aga n’ihu n’ihe ngwọta post-quantum.

## Nchịkọta dị mkpirikpi

- Kọmpụta quantum nwere ike otu ụbọchị imebi cryptography na-echebe akụ dijitalụ anyị. Zcash amalitelarị ileba anya n’ihe a.
- **Emechaala:** NU8 ewebatala **Bonsai** (usoro signature na-eguzogide quantum) maka ZEC nke Oha. Sapling bụzi naanị maka iwepụ ego. Ironwood (pool nkeonwe ọhụrụ) na-eme ka o kwe omume iweghachite ego ma ọ bụrụ na quantum emebie nchekwa.
- **Ihe na-esote:** ịgbakwunye Nzuzo post-quantum na Kwụọ ụhwọ nke e chebere echebe na iweta pool nke e chebere echebe post-quantum ọhụrụ. Atụmatụ ụzọ ZODL gụnyere usoro abụọ a, ebe [ZIP 219](https://zips.z.cash/zip-0219) na-ezo aka na pool ọhụrụ ahụ.
- **Tachyon** lekwasịrị anya n’ime ka Zcash nwekwuo ike ịgbasa na n’inye Nzuzo post-quantum zuru oke.

---

![Infographic: the road to quantum-safe private ZEC in three steps drawn as houses. Step one, Live now: a house with a bonsai lock on the glass shopfront (NU8, transparent ZEC), an exit-only Sapling door and the Ironwood safe, whose funds can be recovered later (ZIP 2005). A note says Ironwood alone does not make Zcash quantum-safe. Step two, Migration and preparation: the same house with a shield-marked lock, and planned post-quantum encryption inside the existing shielded protocol to protect newly created shielded transactions. Step three, Ultimate goal: a castle for a new shielded pool that protects both the security and the privacy of funds against quantum-capable attackers, with designs in progress including Tachyon, not yet activated. A corner box recommends moving Sapling funds to Ironwood with your wallet, in small steps. The bottom line reads: Status as of Dec 20, 2026: plans and drafts. Sources: ZIP 2005, ZIP 219, ZIP 280, Zcash Community Forum.](/content-images/quantum-safe-roadmap.webp)

## Onye e dere nke a maka ya

Nke a bụ ntuziaka maka ndị ji ZEC nụrụla banyere Ironwood, Tachyon, Bonsai na mmelite post-quantum, ma ha ejighị n’aka nke ọma otu ihe ndị a si arụkọ ọrụ.

<br/>

## Nsogbu ahụ n’otu eserese

Iji kọwaa ya: were mkpụrụ ego gị dị ka ihe bara uru n’ụlọ akpọchiri akpọchi (cryptography nke elliptic curve). Kọmpụta quantum nwere ike zuru oke nwere ike imebi mkpọchi ndị ahụ, ya mere anyị kwesịrị imeziwanye ha.

Nsogbu ndị bụ isi bụ izu ohi, imepụta adịgboroja na ikpughe Kwụọ ụhwọ nkeonwe. A na-eleba nke ọ bụla anya iche, ha chọkwara ọtụtụ mmelite.

<br/>

## Ebe anyị nọ ugbu a

### ZEC nke Oha: Bonsai (na-arụ ọrụ)

NU8 webatara ụdị Adreesị akpa ego Oha ọhụrụ. A na-echebe mkpụrụ ego e zigara na Adreesị ndị a site na **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)), usoro signature dabere na hash. Iji Bonsai bụ nhọrọ. Adreesị ochie ka na-arụ ọrụ; ị ga-enweta nchebe mgbakwunye ma ọ bụrụ na i bugharịa mkpụrụ ego gị gaa na Adreesị Bonsai ma e-akpa ego gị akwado ya. Maka ozi ndị ọzọ, lee ọkwa ọkwa [Zcash Foundation](https://forum.zcashcommunity.com/t/60258).

### Sapling: naanị maka iwepụ ego (na-arụ ọrụ)

Mgbe NU8 gasịrị, ị gaghị enwe ike itinye mkpụrụ ego ọhụrụ na pool Sapling, mana ị ka nwere ike imefu ma wepụ mkpụrụ ego Sapling ndị dị ugbu a ([ZIP 219](https://zips.z.cash/zip-0219)).

### Ironwood: pool a pụrụ iweghachite ego na ya (na-arụ ọrụ)

Ironwood bụ pool nke anọ nke Zcash nke e chebere echebe, ọ na-emekwa ka o kwe omume iweghachite ego ma ọ bụrụ na quantum emebie nchekwa, site na protocol iweghachite ego ([ZIP 2005](https://zips.z.cash/zip-2005)). N’ụzọ bụ isi, ọ bụ nkwado ndabere echekwara nke ọma.

Ihe abụọ a ga-eburu n’uche gbasara ZIP 2005:
- Ironwood naanị ya anaghị eme ka protocol ahụ bụrụ nke e chebere pụọ na quantum. Ọ bụ naanị otu nzọụkwụ n’ụzọ ahụ.
- Nkọwa atụmatụ ya ka sara mbara nke ukwuu, ọtụtụ mkpebi imewe ka na-echere ka e mee.

Ị gaghị enwe ike iji usoro ahụ nwetaghachi ego gị dị na Sprout, Sapling ma ọ bụ Orchard. Atụmatụ ahụ bụ ịkwaga ha na Ironwood.

<br/>

## Ihe na-esote

### Usoro atọ

ZODL kọwara mgbanwe ahụ dịka usoro network upgrade ([Zcash’s Transition to Post-Quantum Security](https://forum.zcashcommunity.com/t/59915)):

1. **Ime ka nchekwa sikwuo ike.** Ịgbakwunye signature post-quantum na Azụmahia nke Oha, ịkwụsị iji pool ochie ndị e chebere echebe, na ịkwado maka network upgrade ndị ọzọ. NU8 bụ akụkụ nke usoro a ([ZIP 280](https://zips.z.cash/zip-0280)).
2. **Nzuzo.** Nzobe ederede post-quantum maka Azụmahia ọhụrụ ndị e chebere echebe.
3. **Protocol e chebere echebe post-quantum.** A ga-ewepụta pool ọhụrụ e chebere echebe nke nchekwa na Nzuzo bụ isi ihe e ji wuo ya. [ZIP 219](https://zips.z.cash/zip-0219) kwuru banyere Ironwood na Tachyon dịka usoro ndị na-eduga n’ebe ahụ.

A ka ga-arụpụta nkọwa na usoro oge ya, ya mere enweghị ụbọchị a kara aka ugbu a.

### Ebe Tachyon dabara

Tachyon (otu Sean Bowe) lekwasịrị anya n’ime ka Zcash nwekwuo ike ịgbasa. Ọ na-eme nke a site n’ibelata nha Azụmahia okpukpu 100 na igbochi ndị na-akwado netwọk ịnagide state nke na-abawanye mgbe niile. Nzuzo post-quantum zuru oke bụ uru ọzọ ([Project Tachyon](https://tachyon.z.cash/)). Ọ na-ewebatakwa ụzọ ọhụrụ e-akpa ego ga-esi mekọrịta onwe ha na blockchain (mekọrịta n’enweghị ikpughe ozi; lee post [Sean Bowe](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)). Enwere ozi ndị ọzọ gbasara akụkụ scaling na peeji [Project Tachyon](/zcash-tech/project-tachyon).

<br/>

## Ihe ị kwesịrị ime

1. Ọ bụrụ na ị nwere mkpụrụ ego na pool Sapling, bugharịa ha gaa na Ironwood site na iji ngwá ọrụ ịkwaga e-akpa ego. Ọ kacha mma ime nke a n’obere akụkụ ka oge na-aga, ebe ịkwaga ha niile otu mgbe nwere ike ikpughe ozi ndị ọzọ.
2. Chere ruo mgbe e-akpa ego gị ga-akwado atụmatụ ndị a chọrọ maka mkpụrụ ego Oha. Na-elele mgbe niile ma e-akpa ego gị dakọtara tupu i mee mgbanwe ọ bụla.

<br/>

## Mmejọ ndị a na-emekarị

- **«NU8 emeela ka ZEC nkeonwe niile bụrụ nke e chebere pụọ na quantum.»** NU8 na-emetụta naanị akụkụ Oha. A ga-eleba anya n’akụkụ e chebere echebe ma emechaa.
- **«Ironwood na Tachyon bụ otu ihe.»** Ironwood anọwo na-arụ ọrụ kemgbe July 2026. Tachyon bụ atụmatụ dị iche gbasara scaling.
- **«Ị nwere ike iweghachite ego pụtara na e chebere ya pụọ na quantum.»** Ọ pụtara naanị na ị nwere ike iweghachite ego gị. ZIP 2005 mere ka o doo anya na Ironwood naanị ya ezughị.
- **«Aghaghị m ịkwaga ihe niile ugbu a.»** Ịkwesịghị ime ọsọ ọsọ, ọ dịghịkwa mkpa ịkwaga ego gị niile otu mgbe. Ị nwere ike ịnọgide na-emefu mkpụrụ ego ochie gị ma bugharịa ha mgbe ọ bụla masịrị gị site n’iji ngwá ọrụ e-akpa ego gị.

<br/>

## Nkọwa okwu

| Okwu | Ihe ọ pụtara n’asụsụ dị mfe |
|---|---|
| Post-quantum | E wuru ya ka ọ nọgide na-echebe nke ọma ọbụna megide kọmpụta quantum |
| Bonsai | Signature dabere na hash nke na-echebe Adreesị Oha ọhụrụ (ZIP 274) |
| Ironwood | Pool ọhụrụ e chebere echebe, nke note dị n’ime ya nwere ike iweghachite mgbe quantum mebiri nchekwa (ZIP 2005) |
| Sapling | Pool ochie e chebere echebe, nke a na-eji ugbu a naanị maka iwepụ ego |
| Tachyon | Atụmatụ scaling a tụrụ aro maka Zcash nke na-eweta Nzuzo post-quantum dịka uru ọzọ |
| Oblivious synchronization | Ụzọ ọhụrụ e-akpa ego si emekọrịta na chain, nke Tachyon na-eji |
| Recovery protocol | Protocol a ga-emepụta n’ọdịnihu iji nwetaghachi ego site na note Ironwood mgbe quantum mebiri nchekwa |

<br/>

## Akụrụngwa

- [ZIP 2005: Ironwood Quantum Recoverability](https://zips.z.cash/zip-2005)
- [ZIP 219: Ịkwụsị itinye Uru Ọhụrụ na Sapling Chain Value Pool](https://zips.z.cash/zip-0219)
- [ZIP 280: Ibugharị NU8 Network Upgrade](https://zips.z.cash/zip-0280)
- [ZIP 274: Bonsai, Usoro Signature Oha Post-Quantum](https://zips.z.cash/zip-0274)
- [Zcash Community Forum: Mgbanwe Zcash gaa na Nchekwa Post-Quantum (ZODL, Dec 4, 2026)](https://forum.zcashcommunity.com/t/59915)
- [Zcash Community Forum: NU8 na-arụ ọrụ (Zcash Foundation, Dec 17, 2026)](https://forum.zcashcommunity.com/t/60258)
- [Zcash Community Forum: Injinia dị n’azụ Ironwood na ihe ndị ọzọ (Dec 17, 2026)](https://forum.zcashcommunity.com/t/60255)
- [Project Tachyon](https://tachyon.z.cash/)
- [Sean Bowe: Tachyon, Ime ka Zcash nwee ike ịgbasa site na Mmekọrịta n’enweghị ikpughe ozi (Apr 2, 2025)](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)

<br/>

## Peeji ndị metụtara ya

- [NU8, Kọwaa Ya N’Ụzọ Dị Mfe](/zcash-tech/nu8)
- [Bonsai, Kọwaa Ya N’Ụzọ Dị Mfe](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Sapling](/zcash-tech/sapling)
- [Ọ̀ bụ Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum)
- [Nchekwa Post-Quantum](/zcash-tech/post-quantum-security)

[Olly Okeev](https://x.com/OllyOkeev) dere nke a maka ZecHub.
