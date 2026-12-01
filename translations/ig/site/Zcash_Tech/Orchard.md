<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Orchard.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Peeji"/>
</a>

# Orchard

> Orchard bụ protocol ịkwụ ụgwọ nke e chebere echebe [shielded] nke NU5 webatara na block 1,687,104 (Mee 31, 2022 UTC). Pool Orchard bụ pool nke e chebere echebe bụ isi nke Zcash ruo mgbe NU6.3 (Ironwood) mere ka a na-eji ya emefu ego naanị na Julaị 28, 2026.

Ihe ị ga-amụta: otu esi ahazi Azụmahia [transaction] Orchard, ihe gbanwere ma e jiri ya tụnyere Sapling, na ihe mere …Orchard… ji bụrụ aha protocol a ka na-eji na pool a pụrụ isi na ya wepụ ego naanị.

Orchard bụ protocol nke atọ nke Zcash maka ego e chebere echebe, ka [Sprout](../zcash-tech/sprout) na [Sapling](../zcash-tech/sapling) gachara. Akọwapụtara ya na [ZIP 224](https://zips.z.cash/zip-0224) nakwa, n’ụzọ zuru ezu, na [Zcash Protocol Specification](https://zips.z.cash/protocol/protocol.pdf). Ọ malitere ịrụ ọrụ na [NU5](../zcash-tech/nu5), yana usoro nhazi Azụmahia ụdị 5 ([ZIP 225](https://zips.z.cash/zip-0225)) na adreesị jikọtara ọnụ ([ZIP 316](https://zips.z.cash/zip-0316)). ZIP 224 kwuru na Ying Tong Lai bụ onye dere ya mbụ, ebe Daira-Emma Hopwood, Jack Grigg, Sean Bowe na Kris Nuttycombe bụ ndị nwe ya. Mmejuputa ntụaka bụ crate [`orchard`](https://github.com/zcash/orchard) Rust, a na-ejikwa [Halo](../zcash-tech/halo) 2 emepụta proofs ya.

Ihe mere nke a ji dị mkpa. ZIP 224 nyere ihe abụọ mere Zcash ji chọọ protocol ọhụrụ maka ego e chebere echebe. Proofs Sprout na Sapling dabere na parameters sitere na mmemme trusted setup, onye ọ bụla mụtara ihe nzuzo dị n’azụ parameters ndị ahụ nwekwara ike ime proofs ụgha na ZEC adịgboroja. Protocol abụọ ahụ adabaghịkwa n’ụzọ dị irè a ma ama e si ewu proofs recursive, nke Zcash chọrọ maka scaling n’ọdịnihu. Orchard na-edozi nsogbu abụọ ahụ: Halo 2 achọghị trusted setup, a họpụtakwara curves Orchard ka recursion kwe omume na nkwalite n’ọdịnihu. Tụkwasị na nke ahụ, Azụmahia Orchard na-ekpughe obere ihe gbasara ụdị nhazi ya karịa nke Sapling. Pool Orchard anaghịzi anabata nkwụnye ego ọhụrụ, ma protocol ahụ ka na-aga n’ihu: pool [Ironwood](../zcash-tech/ironwood) na-eji ya arụ ọrụ na circuit e mezigharịrị.

## TL;DR

- Orchard malitere ịrụ ọrụ na NU5 na block 1,687,104 (Mee 31, 2022 UTC). ZIP 224 depụtara mgbanwe ọ na-eweta ma e jiri ya tụnyere Sapling.
- Azụmahia Orchard nwere otu mkpọ **actions**. Action nke ọ bụla na-emefu otu note ma mepụta otu note, akụkụ abụọ ahụ nwekwara ike ịbụ dummy nwere uru efu. Otu proof Halo 2 na-ekpuchi mkpọ ahụ dum.
- Ọ na-eji Halo 2 na usoro curves Pallas/Vesta dochie proofs Groth16 na curves BLS12-381/Jubjub nke Sapling, ya mere trusted setup adịghị mkpa.
- Adreesị Orchard nke naanị ya adịghị. Ndị nnata Orchard dị n’ime adreesị jikọtara ọnụ (`u1…`).
- Kemgbe NU6.3 (Julaị 28, 2026), a na-eji pool Orchard emefu ego naanị. Protocol Orchard na-aga n’ihu na pool Ironwood, e-akpa ego dị ugbu a nke na-akwụ onye nnata Orchard na-eziga ego ahụ n’ime Ironwood.

## Ihe atụ anya

Azụmahia Sapling dị ka ụlọ ọrụ nzipu ozi nwere tebụl ọrụ abụọ: otu maka ngwugwu a na-ezipụ, nke ọzọ maka ndị a na-anata. Ọ dịghị onye pụrụ ileba anya n’ime ngwugwu ndị ahụ, ma onye ọ bụla nọ n’ahịrị nwere ike ịgụ mmadụ ole ji tebụl ọrụ nke ọ bụla. Orchard na-eji ahịrị ọnụ ụlọ ọrụ yiri ibe ha dochie tebụl ndị ahụ. N’ọnụ ụlọ nke ọ bụla, ị na-enyefe otu ngwugwu mechiri emechi ma nata otu ọzọ, ụfọdụ n’ime ngwugwu ndị ahụ adịghịkwa ebu ihe n’ebumnobi. Site n’èzí, ị nwere ike ịgụ ọnụ ụlọ ole dị, ma ị gaghị ama ole n’ime ngwugwu ndị ahụ bụ ezigbo ngwugwu.

## Protocol na pool

Kemgbe NU6.3, ZIPs na-eji otu aha ahụ akọwa ihe abụọ dị iche iche ([ZIP 229](https://zips.z.cash/zip-0229)):

| Okwu | Ihe ọ pụtara |
|---|---|
| Orchard protocol | Nhazi cryptographic: curves Pallas na Vesta, hash Sinsemilla, Action circuit, na otu notes, note commitments, nullifiers, igodo na Nzobe ederede nke notes si arụ ọrụ |
| Orchard pool | Pool uru nke NU5 mepụtara, nke nwere osisi note commitment nke ya, anchors na nguzozi uru pool dị na chain. A na-eji ya emefu ego naanị kemgbe NU6.3 |
| Ironwood pool | Pool nke abụọ nke protocol Orchard, nke NU6.3 mepụtara, nwere osisi na nguzozi nke ya |

Peeji a gbasara protocol. Maka ọnọdụ pool na ịkwaga na Ironwood, lee [Ironwood](../zcash-tech/ironwood) na [Shielded Pools](../using-zcash/shielded-pools).

## Otu Orchard si arụ ọrụ

A na-eji **nkọwa actions** ewu Azụmahịa Orchard. Action nke ọ bụla jikọtara otu imefu ego na otu nsonaazụ: ọ na-ewepụ otu note ma mepụta otu. Akụkụ ọ bụla nwere ike ịbụ dummy, ya bụ note na-enweghị uru nke na-ejupụta oghere ahụ naanị. Actions niile dị n’ime Azụmahia na-eme ka Orchard bundle ya.

Sapling na-arụ ọrụ n’ụzọ dị iche. O nwere nkọwa Spend na Output dị iche iche, ya mere onye ọ bụla nwere ike ịgụ spends na outputs ole dị na Azụmahia. [Orchard design notes](https://zcash.github.io/orchard/design/actions.html) kọwara ihe a na-enweta na ihe a na-ahapụ. Sprout’s JoinSplits zoro akụkụ ụfọdụ nke nhazi Azụmahia, ma ha buru ibu. Nkewa Sapling mere ka ọ dị ọnụ ala karịa ịmepụta outputs, ma gosipụta nhazi ahụ, ya mere onye na-ewu Azụmahia na-agbakwunye ihe mkpuchi ka Azụmahia ọ bụla nwee opekata mpe spend otu na outputs abụọ. Actions na-eweghachite izochi nhazi ahụ ma ka na-eme ka uru guzozie site na value commitments ụdị Sapling. E-akpa ego na-ejupụta akụkụ ndị a na-ejighị n’ọrụ na dummies, nwekwara ike itinye actions dummy zuru ezu, ka ọnụ ọgụgụ actions ghara ikpughe spends na outputs ole dị adị n’ime Azụmahia.

Bundle Orchard na-ebu **otu proof Halo 2 nke na-ekpuchi action niile dị na bundle ahụ**, nodes na-enyochakwa ya megide igodo nyocha Orchard. Tinyere ihe ndị ọzọ, proof ahụ na-egosi na note ọ bụla dị adị a na-emefu dị n’ime osisi note commitment. Ụzọ Merkle nke na-egosi nke a bụ input nzuzo n’ime proof, a naghị ebipụta ya ma ọlị. Action niile dị n’otu bundle na-eji otu **anchor**, nke bụ mgbọrọgwụ sitere n’osisi note commitment Orchard dị na block gara aga.

Action nke ọ bụla na-edepụta ubi ndị a na chain ([ZIP 225](https://zips.z.cash/zip-0225)):

| Ubi | Nha | Ihe ọ na-eme |
|---|---|---|
| Value commitment (`cv`) | byte 32 | Ọ na-ekwe nkwa uru note e mefuru ewezuga uru note ọhụrụ, ka bundle wee nwee ike ịhazi uru n’otu n’ebughị ụzọ gosi ego ole |
| Nullifier (`nf`) | byte 32 | Ọ na-akara note e mefuru dị ka nke e jiworị mee ihe, n’ekpugheghị note ọ bụ |
| Randomized verification key (`rk`) | byte 32 | Igodo a na-eji enyocha signature ikike imefu ego nke action ahụ |
| Note commitment (`cmx`) | byte 32 | Commitment nke note ọhụrụ, a na-agbakwunye ya n’osisi note commitment |
| Ephemeral key | byte 32 | Igodo ọha Pallas a na-eji otu ugboro iji zoo note ọhụrụ |
| Note ciphertext (`encCiphertext`) | byte 580 | Note ọhụrụ na ubi memo ya, e zoro ezo nye onye nnata |
| Outgoing ciphertext (`outCiphertext`) | byte 80 | Ọ na-eme ka onye zitere nwee ike imeghe ihe o zitere ma emechaa site na [outgoing viewing key](../zcash-tech/outgoing-view-keys) ya |

N’èzí actions ndị ahụ, bundle ahụ nwere byte flags nke na-eme ka spends na outputs rụọ ọrụ ma ọ bụ kwụsị maka bundle ahụ dum, uru net na-abanye ma ọ bụ na-apụ na pool (`valueBalanceOrchard`), anchor, proof, signature ikike imefu ego byte 64 maka action nke ọ bụla, na signature binding nke na-ejikọta value commitments na `valueBalanceOrchard`. Action nke ọ bụla dị byte 820, proof ahụ dịkwa byte 2,720 gbakwunyere byte 2,272 maka action nke ọ bụla. ZIP 225 na ngalaba Action Descriptions nke nkọwa protocol nwere nhazi zuru ezu.

## Ihe gbanwere site na Sapling

ZIP 224 na-akọwa Orchard dị ka nke sochiri nhazi Sapling nke ọma, ma nwee ọdịiche ndị a:

| | Sapling | Orchard |
|---|---|---|
| Sistemụ imepụta proof | Groth16, nwere parameters sitere na emume ọtụtụ ndị sonyere | Halo 2 na PLONKish arithmetization, enweghị trusted setup |
| Curves | BLS12-381, nke e tinyere Jubjub n’ime ya | Pallas na Vesta, bụ́ ndị na-eme usoro cycle |
| Akụkụ Azụmahia | Nkọwa Spend na Output dị iche iche | Actions, nke ọ bụla bụ otu spend tinyere otu output |
| Proofs | Otu maka spend ọ bụla na otu maka output ọ bụla | Otu maka bundle ọ bụla |
| Hash maka note commitments na osisi ahụ | Bowe–Hopwood Pedersen hash | Sinsemilla |
| Ọrụ nullifier | BLAKE2s | Poseidon, tinyere isi curve |
| Signatures | RedJubjub | RedPallas |
| Diversifiers | Ọ bụ naanị ụfọdụ diversifiers na-enye Adreesị akpa ego ziri ezi | Diversifier niile na-enye Adreesị akpa ego ziri ezi |
| Nhazi Adreesị akpa ego | Adreesị `zs…` Sapling | Enweghị eriri Adreesị akpa ego nke naanị ya; ndị nnata Orchard dị n’ime adreesị jikọtara ọnụ (`u1…`) |
| Nweta igodo ZIP 32 | Nzọụkwụ hardened na non-hardened | Nzọụkwụ hardened naanị |

Ụfọdụ n’ime ihe ndị a chọrọ nkọwa nta:

- **Pallas na Vesta.** Ọnụ ọgụgụ isi ihe dị na curve nke ọ bụla hà nhata nha base field nke curve nke ọzọ, nke a na-eme ka ha bụrụ ụzọ abụọ nwere cycle. Pallas bụ …application curve… nke igodo, notes na signatures Orchard na-eji. Vesta bụ …circuit curve… a na-eji gbakọọ proofs Halo 2. ZIP 224 na-eji naanị ọkara cycle ahụ. A hapụrụ cycle zuru ezu, dị ka nkwado recursive proofs nke Halo 2, maka nkwalite n’ọdịnihu; proofs Orchard abụghị recursive.
- **Sinsemilla.** Hash e mere ka ọ dị ọnụ ala iji rụọ ọrụ n’ime circuits Halo 2. Orchard na-eji ya maka note commitments, viewing key na-abata, na osisi note commitment.
- **Group hash na-adaghị ada.** Sapling jiri hash nke nwere ike ịda iji nweta isi Adreesị akpa ego, ọ bụ ya mere naanị ụfọdụ diversifiers ji arụ ọrụ. Orchard na-etinye hash na curve site n’usoro …simplified SWU…, nke na-aga nke ọma mgbe niile, ya mere diversifier niile na-enye Adreesị akpa ego ziri ezi.

## Igodo na adreesị

Osisi igodo Orchard yiri nke Sapling nke ukwuu, tinyere mmegharị dị mfe e depụtara na ZIP 224 na [Orchard design notes gbasara igodo](https://zcash.github.io/orchard/design/keys.html):

- Igodo ego na-enye **igodo ikike imefu ego** (maka ịbanye signature), **igodo na-ewepụta nullifier** (`nk`) na randomizer a na-akpọ `rivk`. **Full viewing key** nwere igodo na-akwado imefu ego `ak`, `nk` na `rivk`.
- **Incoming viewing key** bụ commitment Sinsemilla nke `ak` na `nk`, a na-enwetakwa **outgoing viewing key** site na full viewing key kama idowe ya n’akụkụ ya.
- Ihe nzuzo nullifier agbakwunyere nke Sapling, `nsk`, apụọla. Ọ bụ ihe nchekwa ma ọ bụrụ na e merie usoro signature, ma ndị haziri ya kwuru na a ga-ewu proofs Sapling n’otu ngwaọrụ ahụ mepụtara Azụmahia, ọ bụghị n’ihe dị nta dịka hardware wallet, ya mere n’omume, a na-echekwa `nsk` n’ogo nchekwa yiri nke full viewing key.
- Diversifier niile na-enye Adreesị akpa ego ziri ezi, ya mere otu akaụntụ nwere ike inye ndị ọzọ adreesị [diversified addresses](../zcash-tech/detecting-shielded-payments) na-enweghị njikọ, ole ọ bụla ọ chọrọ.

ZIP 224 akọwaghị Bech32 encoding maka Adreesị akpa ego Orchard nke naanị ya, incoming viewing key ma ọ bụ full viewing key. Ha na-apụta naanị n’ime unified encodings nke ZIP 316, ebe onye nnata Orchard nwere typecode `0x03`. Igodo ego Orchard bụ ndị pụrụ iche, ha nwekwara Bech32m encoding nke ha. Iji hụ otu akụkụ adreesị jikọtara ọnụ si adakọ ọnụ, lee [Visualizing Zcash Addresses](../guides/visualizing-zcash-addresses).

[ZIP 32](https://zips.z.cash/zip-0032) na-enweta igodo Orchard site na seed site n’iji naanị usoro hardened, n’ụzọ `m_Orchard / 32' / coin_type' / account'`. Ụdị mkpụrụ ego bụ nke edebanyere aha na SLIP 44; ọ bụ 133 maka Zcash, netwọk ule niile na-ejikwa 1. ZIP 32 na-akọwakwa igodo ime maka akaụntụ nke ọ bụla, ka ego mgbanwe wee gaa n’Adreesị akpa ego nke e-akpa ego anaghị enye ndị ọzọ.

## Notes, nullifiers na osisi commitment

Note Orchard na-edekọ Adreesị akpa ego onye nnata, uru, uru a na-akpọ rho, ụfọdụ randomness, na randomness maka commitment ya. Dịka notes Sapling si dị mgbe [ZIP 212](https://zips.z.cash/zip-0212) gasịrị, a na-enweta randomness ahụ site na seed random.

A na-eme rho ka ọ bụrụ nullifier nke note e mefuru n’otu action ahụ. Nullifiers anaghị eme ugboro ugboro, ya mere note ọhụrụ ọ bụla na-enweta rho pụrụ iche. Nke a na-arụ ọrụ n’ihi na output ọ bụla na-ekerịta action ya na spend, ọbụna mgbe spend ahụ bụ dummy. [Orchard design notes gbasara nullifiers](https://zcash.github.io/orchard/design/nullifiers.html) depụtara iguzogide mwakpo ndị na-eme ka anabata notes a na-apụghị imefu n’etiti àgwà ndị nhazi ahụ chọrọ.

A na-agbakọ nullifier site na `nk`, rho, randomness note ahụ na commitment ya, site na iji hash Poseidon na isi curve a kapịrị ọnụ. Enweghị `nk`, ọ dịghị onye pụrụ ijikọ nullifier na note ọ na-emefu. Ebe `nk` so na full viewing key ma ọ bụghị na incoming viewing key, incoming viewing key nwere ike ịhụ ịkwụ ụgwọ ka ha na-abata, ma ọ gaghị ama mgbe e mefuru ha.

Orchard na-edobe ụdị osisi Sapling: otu osisi note commitment zuru ụwa ọnụ nke omimi ya bụ 32, a na-agbakwunye commitments n’usoro block. Anchor ziri ezi bụ mgbọrọgwụ osisi ahụ n’ókè block. Ihe dị iche bụ na a na-eji Sinsemilla hash osisi ahụ ([Orchard design notes gbasara osisi commitment](https://zcash.github.io/orchard/design/commitment-tree.html)).

## turnstile dị n’ọnụ nsọtụ pool

Uru na-abanye ma ọ bụ na-apụ na pool Orchard naanị site n’ubi `valueBalanceOrchard`. Nke a, tinyere iwu consensus na ọ dịghị pool nwere ike inwe nguzozi na-erughị efu ([ZIP 209](https://zips.z.cash/zip-0209)), na-eme ka ọ bụrụ turnstile. ZIP 224 kọwara mmetụta ya nke ọma: njehie imepụta ego adịgboroja na Orchard na-anọ n’ime pool Orchard, njehie dị otu a n’ime pool ochie enweghịkwa ike ime ka Orchard bawanye. Ihe a na-efunahụ bụ na iziga uru site na Orchard gaa n’ihe ọ bụla na-abụghị Orchard na-egosi ego ahụ na chain, ZIP 224 na-arịọkwa e-akpa ego ka ha mee ka nke a doo ndị ọrụ ha anya. Lee [Turnstile](../zcash-tech/the-turnstile) ka ịmata otú e si enyocha nguzozi pool.

## Orchard taa

[NU6.2](../zcash-tech/nu6-2) meziri sekit Orchard na June 2026 ([ZIP 257](https://zips.z.cash/zip-0257)). Na NU6.3, block 3,428,143 na July 28, 2026, pool Orchard ghọrọ nke a na-eji naanị emefu ego ([ZIP 258](https://zips.z.cash/zip-0258), [ZIP 2006](https://zips.z.cash/zip-2006)):

- Ọ dịghị Azụmahia nwere ike ime ka nguzozi pool Orchard bawanye.
- Omume ọ bụla nke pool Orchard ga-ezigarịrị mmepụta ya n’aka onye nnata ahụ note ọ na-emefu so na ya. Ị nwere ike ịkwaga ma ọ bụ hazigharịa ego nke gị, mana ị gaghị akwụ onye ọzọ ụgwọ n’ime pool ahụ.
- Azụmahia Coinbase enweghị ike inwe omume pool Orchard.

Pool [Ironwood](../zcash-tech/ironwood) na-eji protocol Orchard na sekit e meziri, Azụmahia ụdị 6 na note ndị a pụrụ iweghachite site n’iji quantum ([ZIP 2005](https://zips.z.cash/zip-2005)). Adreesị jikọtara ọnụ ka na-arụ ọrụ: onye nnata bụ nke protocol Orchard, ọ bụghị nke pool, viewing key mbata ahụkwa na-achọta note n’ime pool abụọ ahụ. E-akpa ego nke na-akwado NU6.3 na-eziga Kwụọ ụhwọ ọ bụla e mere maka onye nnata Orchard n’ime pool Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).

Enweghị ihe akaebe ọha na-egosi na e ji njehie sekit mepụta ZEC, mana a pụghị igosi nke ahụ site n’ime pool Orchard. Ọ bụ ya mere uru Orchard ji apụ ugbu a site na [turnstile](../zcash-tech/the-turnstile), ebe a na-agụta ngụkọta ya.

## Ihe Orchard na-emeghị

- **Recursion.** Halo 2 na okirikiri Pallas/Vesta na-akwado proof recursion, mana Orchard anaghị eji ya. ZIP 224 kpachaara anya hapụ recursion maka oge ọzọ, kama itinye atụmatụ scaling zuru ezu n’ime nkwalite otu.
- **Akụ ndị ọzọ.** [Zcash Shielded Assets](../zcash-tech/zcash-shielded-assets) kọwara dị ka OrchardZSA, ndọtị protocol Orchard ([ZIP 226](https://zips.z.cash/zip-0226) na ZIP 227) nke note ya na-echekwa ntọala akụ. ZIP abụọ ahụ ka bụ akwụkwọ edemede, note Orchard nkịtị na-ebukwa naanị ZEC.
- **Izobe ịgafe n’etiti pool.** Ịkwaga uru site na Orchard banye na Ironwood, Sapling ma ọ bụ Adreesị Oha na-egosi ego ahụ, dịka akọwara n’elu.

## Mmejọ Ndị A Na-emekarị

- **…Orchard apụla.…** A na-eji pool Orchard naanị emefu ego, mana protocol Orchard ka na-arụ ọrụ n’ime pool Ironwood.
- **…Omume ọ bụla nwere proof nke ya.…** Otu proof Halo 2 na-ekpuchi ngwugwu ahụ dum.
- **…Omume anọ pụtara ịkwụ ụgwọ anọ.…** A na-etinye spends na outputs adịgboroja n’ime ngwugwu iji mejupụta ya, ya mere ọnụọgụ ahụ anaghị agwa gị ole ndị dị adị.
- **…Orchard nwere usoro Adreesị nke ya.…** O nweghị. Ndị nnata Orchard na-apụta naanị n’ime Adreesị jikọtara ọnụ.
- **…Enweghị trusted setup pụtara na enweghị njehie.…** Halo 2 na-ewepụ emume ahụ, mana proof nwere ntụkwasị obi naanị ka sekit dị n’azụ ya si zie ezi. Nsogbu nchekwa nke 2026 dị na mmejuputa sekit Orchard.
- **…Ịkwụ ụgwọ na Adreesị m jikọtara ọnụ nke ochie na-etinye ego n’ime pool mechiri emechi.…** E-akpa ego dị ugbu a na-eziga Kwụọ ụhwọ maka onye nnata Orchard n’ime pool Ironwood.

## Nkọwa Okwu

| Okwu | Nkọwa dị mfe n’asụsụ Bekee |
|---|---|
| Action | Otu emefu ego na otu mmepụta e ji dịka otu ihe; akụkụ nke ọ bụla nwere ike ịbụ nke adịgboroja |
| Bundle | Omume Orchard niile dị n’ime Azụmahia, nwere otu proof na otu signature njikọ |
| Dummy note | Note na-enweghị uru nke na-ejupụta ọkara nke action ka ọdịdị ezigbo Azụmahia ghara ịpụta |
| Nullifier | Akara pụrụ iche a na-ebipụta mgbe e mefuru note, ka a ghara imefu otu note ugboro abụọ |
| Anchor | Mgbọrọgwụ osisi commitment note nke proof ngwugwu na-ezo aka na ya |
| Pallas and Vesta | Ụzọ abụọ na-akwado Orchard: Pallas maka igodo na note, Vesta maka proof |
| Sinsemilla | Ọrụ hash dị ọnụ ala ịgbakọ n’ime sekit Halo 2 |
| Spend-only | Pool ebe ego nwere ike isi pụọ mana ọ gaghị abanye |

## Ajụjụ Ndị A Na-ajụkarị

Ndị mmadụ ka nwere ike ịkwụ ụgwọ na Adreesị jikọtara ọnụ m? Ee. Ndị nnata bụ nke protocol Orchard, ya mere e-akpa ego nke na-akwado NU6.3 na-eziga Kwụọ ụhwọ maka onye nnata Orchard gị n’ime pool Ironwood, e-akpa ego gị achọtakwara ya site n’iji otu viewing key mbata ahụ. Na-eme ka e-akpa ego gị dị ọhụrụ.

Nzuzo ọ na-emetụta mgbe ego si na Orchard pụọ? Mbugharị ọ bụla si na Orchard na-egosi ego ya na chain, n’agbanyeghị ebe ego ahụ na-aga. Ego ọha ahụ bụ nke turnstile na-agụta. E-akpa ego na-agbaso [ZIP 318](https://zips.z.cash/zip-0318) na-ekewa mbugharị ahụ ka ọ bụrụ note nwere ego ndị a tụrụ anya, ma na-eziga ha n’otu n’otu site na Azụmahia dị iche iche ka oge na-aga. Nke a na-eme ka o sie ike ịhụ nguzozi dum. A na-ezobe onye zitere na onye nnata. Lee [Turnstile](../zcash-tech/the-turnstile) na [Viewing Keys](../zcash-tech/viewing-keys).

Gịnị mere Orchard anaghị achọ trusted setup? Groth16, nke Sapling na-eji, chọrọ eriri ntụaka ahaziri ahazi: otu usoro paramita nwere nzuzo zoro n’ime ya, nke emume ga-ebibi. Halo 2 anaghị eji nke ahụ, ya mere enweghị nzuzo dị otu a.

Orchard ọ bụ otu ihe ahụ na Halo 2? Mba. Orchard bụ protocol nke e chebere echebe: note, igodo, Adreesị na iwu e ji emefu ha. Halo 2 bụ usoro proof Orchard na-eji egosi na Azụmahia na-agbaso iwu ndị ahụ.

Orchard ọ nọchiri Sapling? Ọ bụghị kpamkpam. Sapling bụ pool dị iche nke ka na-arụ ọrụ ma na-anabatakwa ego. ZIP 224 rịọrọ e-akpa ego ka ha bugharịa ego ndị ọrụ ha n’ime Orchard; kemgbe NU6.3, ọrụ ahụ bụ nke Ironwood.

## Nwalee Ihe Ị Ghọtara

Onye na-enyocha block hụrụ Azụmahia nke ngwugwu Orchard ya nwere omume anọ. Onye zitere ego ahụ ọ kwụrụ mmadụ anọ ụgwọ?

<details>
<summary>Azịza</summary>

Ọ bụchaghị. Action ọ bụla na-ejikọta spend nwere ike ịbụ nke adịgboroja na output nwekwara ike ịbụ nke adịgboroja, e-akpa ego na-etinyekwa note adịgboroja iji mejupụta ngwugwu. Omume anọ nwere ike ịbụ otu Kwụọ ụhwọ na ego nlọghachi, nke fọdụrụ bụrụ ihe e tinyere iji mejupụta ngwugwu. Otu proof Halo 2 na-ekpuchi omume anọ niile, a na-ezobekwa ego na ndị nnata.
</details>

### Ihe Ndị E Ji Eme Ntụaka

- [ZIP 224: Orchard Shielded Protocol](https://zips.z.cash/zip-0224)
- [ZIP 225: Usoro Azụmahia Ụdị 5](https://zips.z.cash/zip-0225)
- [ZIP 316: Adreesị Jikọtara Ọnụ na Viewing Keys Jikọtara Ọnụ](https://zips.z.cash/zip-0316)
- [ZIP 32: E-akpa Ego Hierarchical Deterministic E Chebere Echebe](https://zips.z.cash/zip-0032)
- [ZIP 229: Usoro Azụmahia Ụdị 6](https://zips.z.cash/zip-0229), nke kọwara …protocol Orchard…, …pool Orchard… na …pool Ironwood…
- [ZIP 2006: Ịmachibido Ịnyefe Ego n’ime Pool Orchard](https://zips.z.cash/zip-2006)
- [ZIP 326: Ihe NU6.3 Pụtara Maka E-akpa Ego](https://zips.z.cash/zip-0326)
- [Zcash Nkọwapụta Protocol](https://zips.z.cash/protocol/protocol.pdf)
- [Akwụkwọ Orchard (ndetu nhazi)](https://zcash.github.io/orchard/)
- [Akwụkwọ Halo 2](https://zcash.github.io/halo2/)

### Lee Ndị A

- [Pools Nke E Chebere Echebe](../using-zcash/shielded-pools)
- [NU5](../zcash-tech/nu5)
- [Halo](../zcash-tech/halo)
- [Sapling](../zcash-tech/sapling)
- [NU6.2](../zcash-tech/nu6-2)
- [Ironwood](../zcash-tech/ironwood)
- [Turnstile](../zcash-tech/the-turnstile)
- [Viewing Keys](../zcash-tech/viewing-keys)
- [Ileba Adreesị Zcash](../guides/visualizing-zcash-addresses)

---

## Ibe Ndị Metụtara Ya

- [Sapling](./Sapling.md) — e mere protocol nke e chebere echebe Orchard n’ụdị ya
- [NU5](./NU5.md) — nkwalite mere ka Orchard rụọ ọrụ
- [Halo](./Halo.md) — usoro proof dị n’azụ proof Orchard
- [Ironwood](./Ironwood.md) — pool nke na-arụ protocol Orchard ugbu a
- [Ịchọpụta Kwụọ Ụhwọ E Chebere Echebe](./Detecting_Shielded_Payments.md) — iji nwalee decryption na Adreesị dị iche iche n’omume
