# Zero to Zero Knowledge: Oha na Nke e chebere echebe Azụmahia na Adreesị jikọtara ọnụ

**Usoro:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash nwere ụdị Azụmahia abụọ, nke Oha na nke e chebere echebe, yana ụzọ isi jikọta Adreesị ha, ya bụ Adreesị jikọtara ọnụ (Unified Address). Ibe a na-akọwa ọdịiche ha, otu esi arụ Adreesị jikọtara ọnụ, na ihe ị ga-ele anya na e-akpa ego.

## Azụmahia Oha na nke e chebere echebe

| | Oha | Nke e chebere echebe |
|---|---|---|
| Adreesị | t-addresses (Base58Check) | Adreesị maka pool e chebere echebe (Sapling, Orchard, na pool ndị mechara) |
| Ihe a na-ahụ n'ihu ọha | Onye zitere, onye natara na ego ole, dị ka ọ dị na Bitcoin | Ọ dịghị ihe ọzọ karịa proof na Azụmahia ahụ ziri ezi |
| Otu Nzuzo si arụ ọrụ | Ọ dịghị | Ihe akaebe zero-knowledge |

…Azụmahia e chebere echebe… pụtara Azụmahia ọ bụla nke Adreesị ya so na pool e chebere echebe. Ịbufe uru n'etiti pool nwere ike ime ka onye na-ekiri si n'èzí mata ego ole e bufere; nke a bụ ihe mere e ji edekọ nguzozi pool (lee [The turnstile](/zcash-tech/the-turnstile)).

## Ụdị Adreesị

| Ụdị | Ụzọ nzuzo | Ihe edeturu |
|---|---|---|
| Oha | Base58Check | Ọha, dị ka Bitcoin |
| Sapling | Bech32 | Nke e chebere echebe |
| Adreesị jikọtara ọnụ (UA) | Bech32m | Na-etinye ọtụtụ ndị nnata n'otu Adreesị |

Ụdị ọ bụla na-esote na-adị ogologo karịa nke gara aga, ya mere koodu QR na-etokwa.

## Otu Adreesị jikọtara ọnụ si arụ ọrụ

UA bụ otu Adreesị nwere otu Adreesị nnata maka pool ọ bụla onye nwe ya na-akwado. E-akpa ego onye zitere na-ahọrọ Adreesị nnata kacha mma ọ nwere ike iji, ya mere onye zitere ekwesịghị ịhọrọ pool.

N'ime ya (ZIP 316):

- A na-edobe Adreesị nnata ọ bụla dịka **typecode**, **ogologo** na **data Adreesị**.
- Typecode ndị ahụ bụ: `0x00` Oha (P2PKH), `0x01` Oha (P2SH), `0x02` Sapling, `0x03` Orchard.
- A na-ejikọta Adreesị nnata ndị ahụ ọnụ, e mesịa jiri Bech32m dozie ha.
- UA ga-enwe opekata mpe otu Adreesị nnata e chebere echebe, ya mere Nzuzo na-adị mgbe niile. Adreesị Sprout enweghị ike ịbụ akụkụ nke UA.

Nkọwa zuru ezu: [ZIP 316: Adreesị jikọtara ọnụ](https://zips.z.cash/zip-0316). Hụkwa [Adreesị jikọtara ọnụ](/zcash-tech/unified-addresses).

## Ihe mere Adreesị jikọtara ọnụ ji dị mkpa

- **Dị mfe maka exchange na ndị ahịa.** Otu Adreesị nwere ike ịnata ego e tinyere n'ụzọ e chebere echebe n'enweghị nsogbu, na-enweghị usoro dị iche maka pool ọ bụla.
- **Kwadoro ihe ga-abịa n'ọdịnihu.** Enwere ike itinye pool ọhụrụ dịka Adreesị nnata ọhụrụ, n'enweghị imebi e-akpa ego ndị dị adị ma ọ bụ ime ka Adreesị ndị mmadụ jirila ghara ịdị irè.
- **E chebere echebe na ndabara.** Ebe UA ọ bụla nwere Adreesị nnata e chebere echebe, iji ya na-eme ka uru banye n'akụkụ pool ndị e chebere echebe.

## Orchard na Actions

Pool Orchard webatara **Actions**. Action na-ejikọta ihe Sapling na-ahazi dịka Spend na Output dị iche iche, ka ha bụrụ otu value commitment. Uru abụọ na-eso nke a:

- Actions niile dị n'ime Azụmahia na-ekekọrịta **otu anchor**, nke na-ebelata mgbapụta ozi metadata.
- Nhazi a jikọtara ọnụ na-eme ka e nwee ike ịhazi usoro proof Halo 2 nke ọma.

Daira-Emma Hopwood na-akọwa ọnọdụ Anchor na [Ịkọwa nchekwa nke Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Kemgbe nkwalite NU6.3, emechiela pool Orchard ka a ghara itinye ego ọhụrụ n'ime ya, e-akpa ego nwekwara ike ịkwaga ego gaa na pool Ironwood. Maka ọnọdụ pool ọ bụla, lee [Pool ndị e chebere echebe](/using-zcash/shielded-pools).

## Nguzozi uru na Nzuzo

N'ọnọdụ ụfọdụ, dịka Azụmahia n'etiti pool, onye na-ekiri si n'èzí nwere ike ịhụ ego ole e bufere. Pool ọ bụla nwere nguzozi uru, nke e wuru site na commitment homomorphic, nke na-egosi mkpokọta uru dị na pool ma gbochie imepụta ego adịgboroja. Lee [ZIP 209: Machibido nguzozi uru pool chain nke karịrị oke](https://zips.z.cash/zip-0209).

## Ịhọrọ e-akpa ego

Họrọ e-akpa ego a ka na-elekọta nke na-egosi ihe Azụmahia ga-ekpughe tupu izipu ya. Ntụnyere e-akpa ego dị na ibe [E-akpa ego](/wallets) depụtara e-akpa ego ndị a ka na-elekọta na ndị na-akwado pool ọhụrụ. E-akpa ego ndị a naghị elekọtazi enweghị ike iso network upgrade, e kwesịghịkwa iji ha maka ego ọhụrụ.

## Ịgụkwu ihe

- [Adreesị jikọtara ọnụ](/zcash-tech/unified-addresses)
- [Pool ndị e chebere echebe](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): usoro ahụ dum
