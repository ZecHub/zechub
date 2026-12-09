# Zero to Zero Knowledge: Oha [Transparent] na Azụmahia [Transaction] nke e chebere echebe [Shielded] na Adreesị jikọtara ọnụ

**Usoro:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash nwere ụdị Azụmahia abụọ, nke Oha na nke e chebere echebe, nakwa ụzọ isi jikọta Adreesị ha, nke a na-akpọ Adreesị jikọtara ọnụ. Ibe a na-akọwa ọdịiche dị n’etiti ha, otu esi ewulite Adreesị jikọtara ọnụ, na ihe ị ga-eleba anya na e-akpa ego.

## Azụmahia Oha na nke e chebere echebe

| | Oha | Nke e chebere echebe |
|---|---|---|
| Adreesị | Adreesị t (Base58Check) | Adreesị maka pool e chebere echebe (Sapling, Orchard, na pool ndị mechara) |
| Ihe a na-ahụ n'ihu ọha | Onye zitere, onye natara na ego ole, dịka ọ dị na Bitcoin | Ọ dịghị ihe ọzọ karịa proof na Azụmahia ahụ ziri ezi |
| Otú Nzuzo si arụ ọrụ | Ọ dịghị | Proof zero-knowledge |

…Azụmahia e chebere echebe… pụtara Azụmahia ọ bụla nke Adreesị ya so na pool e chebere echebe. Ịkwaga uru n’etiti pool nwere ike ime ka onye na-ekiri ihe si n’èzí mara ego ole e bugara, nke mere e ji edekọ nguzozi pool (lee [The turnstile](/zcash-tech/the-turnstile)).

## Ụdị Adreesị

| Ụdị | Usoro nzuzo | Ihe e kwesịrị ịma |
|---|---|---|
| Oha | Base58Check | A na-ahụ ya n'ihu ọha, dịka Bitcoin |
| Sapling | Bech32 | E chebere echebe |
| Adreesị jikọtara ọnụ (UA) | Bech32m | Na-etinye ọtụtụ ndị nnata n’otu Adreesị |

Ụdị nke ọ bụla na-adị ogologo karịa nke bu ya ụzọ, ya mere koodu QR na-ebuwanye ibu.

## Otu Adreesị jikọtara ọnụ si arụ ọrụ

UA bụ otu Adreesị nwere otu onye nnata maka pool nke ọ bụla onye nwe ya na-akwado. E-akpa ego onye zitere na-ahọrọ onye nnata kacha mma ọ ga-eji, ya mere onye zitere ekwesịghị ịhọrọ pool.

N’ime ya (ZIP 316):

- A na-edobe onye nnata nke ọ bụla n’ụdị **typecode**, **ogologo** na **data Adreesị**.
- Typecode ndị ahụ bụ: `0x00` Oha (P2PKH), `0x01` Oha (P2SH), `0x02` Sapling, `0x03` Orchard.
- A na-ejikọta ndị nnata ọnụ, ma mesịa jiri Bech32m debe ha.
- UA ga-enwerịrị opekata mpe otu onye nnata e chebere echebe, ka Nzuzo wee dị mgbe niile. Adreesị Sprout enweghị ike ịbụ akụkụ nke UA.

Nkọwa zuru ezu: [ZIP 316: Adreesị jikọtara ọnụ](https://zips.z.cash/zip-0316). Hụkwa [Adreesị jikọtara ọnụ](/zcash-tech/unified-addresses).

## Ihe mere Adreesị jikọtara ọnụ ji dị mkpa

- **Dị mfe karịa maka exchange na ndị ahịa.** Otu Adreesị nwere ike ịnabata ego nkwụnye e chebere echebe n’enweghị nsogbu, na-enweghị usoro dị iche maka pool nke ọ bụla.
- **Dị njikere maka ihe ga-abịa n’ọdịnihu.** A pụrụ itinye pool ọhụrụ dịka ndị nnata ọhụrụ, n’enweghị imebi e-akpa ego dị ugbu a ma ọ bụ ime ka Adreesị ndị mmadụ na-eji ghara ịdị irè.
- **E chebere echebe na ndabara.** Ebe ọ bụ na UA ọ bụla nwere onye nnata e chebere echebe, iji ya na-eme ka uru gaa n’ebe pool ndị e chebere echebe dị.

## Orchard na Actions

Pool Orchard webatara **Actions**. Action na-ejikọta ihe Sapling na-ahazi dịka Spend na Output dị iche iche, ka ha bụrụ otu value commitment. Uru abụọ na-esite na nke a:

- Actions niile dị na Azụmahia na-eji **otu anchor**, nke na-ebelata nkwụsị nke metadata.
- Nhazi ejikọtara ọnụ na-eme ka e nwee ike imezi usoro proof nke Halo 2.

Daira-Emma Hopwood na-akọwa ọnọdụ Anchor na [Na-akọwa Nchekwa nke Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Kemgbe nkwalite NU6.3, emechiela pool Orchard ka ego ọhụrụ ghara ịbanye na ya, e-akpa ego nwekwara ike ịkwaga ego banye na pool Ironwood. Maka ọnọdụ pool nke ọ bụla, lee [Pool ndị e chebere echebe](/using-zcash/shielded-pools).

## Nguzozi uru na Nzuzo

N’ọnọdụ ụfọdụ, dịka Azụmahia n’etiti pool, onye na-ekiri ihe si n’èzí nwere ike ịhụ ego ole e zigara. Pool nke ọ bụla nwere nguzozi uru, nke e si na commitment homomorphic wuo; ọ na-egosi uru niile dị na pool ma na-egbochi imepụta ego adịgboroja. Lee [ZIP 209: Machibido Nguzozi Uru Chain Pool Karịrị Oke](https://zips.z.cash/zip-0209).

## Ịhọrọ e-akpa ego

Họrọ e-akpa ego a na-elekọta nke ọma, nke na-egosi ihe Azụmahia ga-ekpughe tupu iziga ya. Ntụnyere e-akpa ego dị na ibe [E-akpa ego](/wallets) depụtara e-akpa ego ndị a ka na-elekọta na ndị na-akwado pool ọhụrụ kachasị. E-akpa ego ndị a kwụsịrị ilekọta enweghị ike iso network upgrade, e kwesịghịkwa iji ha maka ego ọhụrụ.

## Ihe ndị ọzọ a ga-agụ

- [Adreesị jikọtara ọnụ](/zcash-tech/unified-addresses)
- [Pool ndị e chebere echebe](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): usoro ahụ dum
