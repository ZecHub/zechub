# Ibinye akaebe echebe n’achọghị ịntanetị

> **Isi echiche:** e-akpa ego ibe ya na-ahụ ihe ọ chọrọ iji wuo ma nyochaa Azụmahia nke e chebere echebe. Naanị hardware wallet na-ejide ikike ịkwado mmefu. Nkewa ahụ bụ isi ihe dị n’ịbinye aka n’azụmahịa nke e chebere echebe n’achọghị ịntanetị.

## Na nkenke

- Ịbinye aka n’azụmahịa n’achọghị ịntanetị na-eme ka Igodo ego nọrọ na hardware wallet, ebe ọ na-ahapụ e-akpa ego ibe ya dị n’ịntanetị ka ọ rụọ ihe ndị ọzọ niile.
- E-akpa ego ibe ya nwere viewing key (UFVK). Ọ nwere ike ịhụ ihe omume gị nke e chebere echebe ma kwadebe Azụmahia, mana ọ nweghị ike ịbinye aka n’ime mmefu.
- Azụmahịa na-aga n’etiti ha abụọ dịka PCZT (Azụmahia Zcash Emechara N’Akụkụ). Ngwaọrụ ahụ na-enyocha ya, binye aka na ya, ma weghachite ya.
- Ugbu a, ịbinye aka n’azụmahịa nke e chebere echebe n’achọghị ịntanetị na-arụ ọrụ na Ledger, Keystone na Hito, ha atọ na-agbanwekwa ka ha kwekọọ na Ironwood.

## Ọnọdụ dịka ngwaọrụ si dị

| Ngwaọrụ | E-akpa ego ibe ya | Njikọ na e-akpa ego ibe ya | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; a na-ewepụ ngwa ochie Zondax | USB ma ọ bụ Bluetooth | Naanị Ironwood |
| Keystone 3 Pro | Zodl, Vizor, Noir | Koodu QR (na-enweghị njikọ na netwọk) | Firmware 3.0.2 ma ọ bụ nke ọhụrụ karịa |
| Hito | E-akpa ego Android nke Hito n’onwe ya | Koodu QR na Bluetooth | A ka na-emepụta ya |

## Ihe mere e ji kewaa ọrụ ahụ

Azụmahia nke e chebere echebe dị arọ karịa nke Oha. Ọ gụnyere note, nullifier, proof nke zero-knowledge na signature. Hardware wallet nwere obere ebe nchekwa na ike mgbakọ, ya mere o kwesịghị ịrụ ihe niile. Ịbinye aka n’azụmahịa n’achọghị ịntanetị na-ekewa ọrụ ahụ dịka ihe a ga-atụkwasị obi chọrọ:

| Nzọụkwụ | Ihe ọ na-eme | Ebe ọ na-arụ ọrụ |
|---|---|---|
| Ịrụpụta | Ahọrọ note ndị a ga-emefu, hazie ntinye, mmepụta na ugwo, gbakọọ nullifier | E-akpa ego ibe ya |
| Ịmepụta proof | Mepụta proof nke zero-knowledge (Halo 2 maka Orchard na Ironwood, Groth16 maka Sapling) | E-akpa ego ibe ya |
| Ịbinye aka | Mepụta signature nke na-enye ikike maka mmefu ahụ | Hardware wallet |

Ịmepụta proof na ịbinye aka bụ ihe abụọ dị iche. Proof na-egosi na Azụmahia ahụ na-agbaso iwu protocol. Signature na-egosi na onye nwe ya kwadoro mbufe a kpọmkwem. Ịmepụta proof na-eri nnukwu akụrụngwa, ọ chọghịkwa ikike nzuzo. Ịbinye aka adịghị eri nnukwu akụrụngwa, ọ chọkwara Igodo ego, nke mere o ji kwesị ịdị na ngwaọrụ ahụ.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Igodo: ihe e-akpa ego ibe ya nwere ike na enweghị ike ịnwe

Pool nke ọ bụla nke e chebere echebe na-enweta igodo ya dịka osisi si n’otu mgbọrọgwụ. Ikike imefu na ikike ilele bụ alaka abụọ dị iche, usoro mmepụta igodo na-agakwa naanị otu ụzọ: enweghị ike ịtụgharị viewing key ka ọ bụrụ Igodo ego.

- **Igodo ego.** Na-enye ikike imefu. N’ịbinye aka n’azụmahịa n’achọghị ịntanetị, ọ na-anọ n’ime hardware wallet, a naghị ebupụkwa ya.
- **Full viewing key (FVK), nke a na-ekekọrịta dịka Unified Full Viewing Key (UFVK).** A na-enweta ya site na Igodo ego. Ọ na-eme ka sọftụwia nwee ike ịchọpụta ma mepee ọrụ e-akpa ego nke e chebere echebe, gụnyere Kwụọ ụhwọ ndị a na-eziga, ma gbakọọ ego fọdụrụ. Ọ naghị enye ikike imefu.
- **Adreesị dị iche iche.** Ọtụtụ Adreesị akpa ego na-enweghị ike ijikọ ọnụ na-eji otu viewing key, ya mere ịmepụta ọtụtụ n’ime ha anaghị eme ka ọrụ nyocha bawanye.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Mmepụta igodo na Sapling na Orchard: Igodo ego na-alaka gaa na igodo na-enye ikike imefu na full viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash ekewala ha abụọ ugbua n’ọkwa protocol, ya mere ndị na-emepụta hardware wallet na-eji nhazi dị adị arụ ọrụ kama imepụta nke ha.

> **Ịdọ aka na ntị gbasara Nzuzo.** E-akpa ego ibe ya nke nwere UFVK enweghị ike izuru ego gị, mana ọ nwere ike ịhụ ihe omume gị niile nke e chebere echebe. O nwere ikike ilele, ọ bụghị naanị …ozi ọha…. Wụnye sọftụwia ibe gị nke ị tụkwasịrị obi.

## Ikewapụ igodo

Ikewapụ igodo pụtara na igodo ndị nwere ike inye ikike imefu anaghị apụ n’ime hardware wallet. Ọ bụrụ na emebie kọmputa ma ọ bụ ekwentị na-arụ e-akpa ego ibe ya, onye mwakpo nwere ike ile ihe ị na-eme ma ọ bụ gbanwee Azụmahia a na-ebinyebeghị aka tupu e binye aka na ya, mana ọ gaghị enwe ike iwepụ Igodo ego na ngwaọrụ ahụ. Ọ bụ ya mere ngwaọrụ ahụ ga-eji gosi gị ihe ọ na-achọ ibinye aka na ya ma nyochaa ya n’onwe ya, kama ịbinye aka n’ihe ọ bụla e-akpa ego ibe ya zitere.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Ikewapụ igodo: e-akpa ego ibe ya na-akwadebe Azụmahia ahụ, naanị hardware wallet nwekwara ike ịbinye aka na ya" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: usoro nnyefe

PCZT pụtara Azụmahia Zcash Emechara N’Akụkụ. Ọ bụ akpa ọkọlọtọ nke na-ebufe Azụmahia n’etiti ndị sonyere na-arụpụta ya, ka kọmputa nwere ike nwee ike kpọkọta ma mepụta proof nke Azụmahia ahụ, ebe ngwaọrụ nwere obere ike na-enyocha ma binye aka naanị.

| # | Ọrụ | Ihe ọ na-eme |
|---|---|---|
| 1 | Onye malitere | Malite PCZT jiri data zuru ụwa ọnụ dịka ụdị Azụmahia, consensus branch id na akara pool |
| 2 | Onye na-ewu | Tinye ntinye na mmepụta e zubere n’ofe pool nke Oha, Sapling, Orchard ma ọ bụ Ironwood |
| 3 | Onye mechiri IO | Kwupụta na ntinye na mmepụta zuru ezu, gbakọọ data signature njikọ ma binye aka na mmefu nnwale ebe ọ dị mkpa |
| 4 | Onye na-emelite | Tinye ihe gbara ya gburugburu maka ọrụ ndị na-esote, dịka viewing key, anchor na ihe akaebe Merkle |
| 5 | Onye na-emepụta proof na onye na-binye aka | Mepụta proof na signature. N’ụdị PCZT ndị a na-eji ugbu a, ọrụ abụọ a nọọrọ onwe ha, ha nwekwara ike ịrụ n’usoro ma ọ bụ n’otu oge |
| 6 | Onye na-ejikọta | Jikọta PCZT mgbe ngwaọrụ dị iche iche na-arụ ọrụ n’otu Azụmahia |
| 7 | Onye mechiri mmefu na onye wepụta | Lelee na ihe niile achọrọ dị, wepụ data etiti ma mepụta Azụmahia ikpeazụ dị njikere ikesa |

Onye na-binye aka enweghị ike ịnabata blob ọ bụla masị ya ma binye aka na ya. Ọ chọrọ data zuru ezu iji gosi na ihe ọ na-abinye aka na ya kwekọrọ n’ihe i bu n’obi ịkwado, dịka ego ole na Adreesị akpa ego ndị nnata, ma na-agbasokwa oke siri ike gbasara ebe nchekwa na nha firmware. Ịnyefe ọrụ imepụta proof pụtakwara na onye na-emepụta proof na-ahụ ọnụ ahịa note, ndị nnata na commitment, n’agbanyeghị na ọ naghị enweta ikike imefu.

Atụmatụ abụọ na-achọ idozi otu mmachi ahụ site n’akụkụ dị iche iche: ikike nyocha maka usoro imepụta proof na-arụ ọrụ oge niile maka hardware wallet ndị nwere koodu mepere emepe ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) na atụmatụ [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), onye na-binye aka nwere koodu mepere emepe nke na-arụ ọrụ na-enweghị njikọ netwọk ma na-agafe PCZT n’ofe oghere njikọ. Ha abụọ bụ atụmatụ, ọ bụghị ngwaahịa ewepụtara.

E nyeghị ego maka atụmatụ June 2026 nke chọrọ imepụta usoro ule mmekọrịta nke PCZT jikọrọ ọnụ site na Zcash Community Grants, ya mere enweghị usoro ule jikọrọ ọnụ n’etiti mmejuputa dị iche iche ugbu a ([mkparịta ụka ọgbakọ](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Ngwaọrụ Ledger nwere Secure Element nke na-ekewapụ ihe igodo n’aka onye na-elekọta ya. Ngwaọrụ Ledger chọrọ ngwa maka ego dijitalụ nke ọ bụla, Zcash enwewokwa ngwa abụọ.

**Ngwa ochie: Zondax …Zcash Shielded….** Onye mmepụta nke atọ, Zondax, wuru ya, a na-ejikwa ya na e-akpa ego ibe ya dịka Zkool. Ledger kwupụtara na ọ ga-akwụsị inye ya na November 5, 2026, ma gwa ndị ọrụ ka ha bufee ego tupu ụbọchị ahụ. Lelee ibe nkwado Ledger maka ọnọdụ ya ugbu a.

**Nkwado e wuru n’ime ya: Ledger Wallet Desktop.** Kemgbe September 2026, Ledger Wallet Desktop na-akwado Zcash nke e chebere echebe ozugbo, a na-akwado mbufe ọ bụla na ngwaọrụ Ledger. Ọ na-ekpuchi naanị ZEC ndị dị na Ironwood. Ọ naghị egosi ma ọ bụ jikwaa ego Orchard ma ọ bụ Sapling. Dịka ibe mbụ si kwuo, ọ chọrọ Ledger Wallet Desktop 4.21 ma ọ bụ nke ọhụrụ karịa na ngwa ngwaọrụ Zcash 3.9.4 ma ọ bụ nke ọhụrụ karịa, ma na-akwado mbufe nke e chebere echebe gaa na nke e chebere echebe, ichekwa ego, iwepụ nchedo ego na memo. ZEC nke e chebere echebe adịghị na ngwa ekwentị Ledger.

**Ihe na-apụ na ngwaọrụ.** Ngwa Ledger Zcash nwere ike ibupụ viewing key, ma ọ bụ UFVK ma ọ bụ Orchard FVK. O nweghị ọrụ na-eweghachite Igodo ego. Kọmputa na-echekwa UFVK iji mekọrịta ma soro ego fọdụrụ. Ngwaọrụ ahụ na-emepụta signature ikike imefu, onye na-elekọta ya na-enwetakwa naanị signature ahụ. Onye na-elekọta ya na-ahụ maka imepụta proof, signature njikọ na ikpokọta ihe ikpeazụ.

**Ndakọrịta akaụntụ.** Ngwa ochie ahụ ji usoro mmepụta igodo dị iche maka akaụntụ nke e chebere echebe, ya mere enweghị ike imepụtaghachi akaụntụ Sapling ya na ngwa ọhụrụ ahụ ozugbo. Nke a bụ ihe mere iwepụ ngwa ochie ji dị mkpa nye onye ọ bụla ji ya.

**Zkool.** Zkool bụ onye nọchiri Ywallet, nke kwụsịrị ịnata mmelite, ma ọ dabere n’ngwa Zondax iji soro ngwaọrụ Ledger kwurịta okwu. Isi mmalite m nwere ike imeghe ekwughị otu Zkool ga-esi jikọọ na ngwaọrụ Ledger mgbe ngwa ochie kwụsịrị ịdị.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone na Hito: ihe e-akpa ego ibe ya na-enweta na ihe na-anọ n’ime ngwaọrụ" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone bụ hardware wallet na-arụ ọrụ na-enweghị njikọ netwọk: ọ na-agbanwe data na e-akpa ego ibe ya naanị site na koodu QR, ọ dịghịkwa eji eriri ma ọ bụ njikọ ikuku n’oge ịbinye aka.

Mgbe ị jikọtara Keystone na e-akpa ego ibe ya dịka Zodl (nke bụbu Zashi), a na-ebufe UFVK site na Keystone gaa n’ngwa ahụ. Ngwa ahụ na-eji ya achọta Azụmahia ndị na-abata nke e chebere echebe, chọpụta ego fọdụrụ ma gụọ ọrụ e chebere echebe. Mkpụrụokwu na igodo ego na-anọ na Keystone, ọ dịghịkwa ihe na-apụ na ngwaọrụ ahụ zuru ezu iji nyefee ego. Ọ bụ ya mere e ji were njikọ a dịka nchekwa ego nke e chebere echebe n’achọghị ịntanetị.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone na-eziga viewing key ya n’ngwa ibe ya dịka koodu QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Iji mefu ego, e-akpa ego ibe ya na-ewu Azụmahia ahụ ma gosipụta koodu QR nke a na-ebinyebeghị aka na ya. Keystone na-enyocha ya, kọwaa ya, gosi nkọwa ya na ihuenyo ka i nyochaa, binye aka na ya, ma weghachite ihe e binyere aka na ya dịka koodu QR ka ngwa ahụ kesaa ya.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Usoro imefu ego Keystone: koodu QR na-enweghị signature gaa na ngwaọrụ, koodu QR nwere signature laghachi n’ngwa" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Maka Ironwood, ntuziaka mbufe nke Keystone chọrọ firmware 3.0.2 ma ọ bụ nke ọhụrụ karịa na Keystone 3 Pro, nke bụ firmware Cypherpunk. Ị gaghị enwe ike ịlaghachi na firmware Multi-Coin ma ọ bụ Bitcoin-Only mgbe ị gbanwere gaa na nke a. Firmware 3.0.2 na-agbakwunye ịbinye aka n’otu oge na PCZT maka Zcash. Ntuziaka ahụ kpọrọ Zodl 3.9.0 ma ọ bụ nke ọhụrụ karịa, Vizor 0.0.39 ma ọ bụ nke ọhụrụ karịa, na Noir dịka e-akpa ego ibe ya, ma kwuo na ego Orchard anaghị agwụ, ọ dịghịkwa oge ngwụcha maka mbufe. Lee ntuziaka mbufe [Ironwood nke Keystone](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito na-agbaso ụdị ọrụ yiri nke a, mana ọ na-abịa na e-akpa ego Android nke ya. Mgbe a na-edozi akaụntụ hardware, ngwa ahụ na-enweta UFVK, Unified Address, mkpisiaka mkpụrụokwu ZIP-32 na netwọk. Mkpisiaka mkpụrụokwu na-egosi naanị akaụntụ nke bụ nke onye, ọ naghị enye ikike imefu. Ngwa ahụ anaghị enweta mkpụrụokwu ma ọ bụ igodo ego.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Ntọala mbụ Hito: ngwa Android na-enweta viewing key, Adreesị, mkpisiaka mkpụrụokwu na netwọk" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Dịka usoro mmepe e bipụtara nke Hito si kwuo, usoro ọrụ nke imepụta PCZT a na-ebinyebeghị aka, ibupụ ya, ịbinye aka na ya n’ọpụghị n’ịntanetị na ibubata PCZT e binyere aka na ya azụ na-arụ ọrụ, tinyere ibufe Bluetooth na ibupụ PCZT e binyere aka na ya dịka koodu QR BBQr. Firmware kwụsiri ike na mwepụta sara mbara ka nọ n’ọrụ mmepe mgbe e nyochara ibe a ikpeazụ.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Usoro ịbinye aka Hito: ngwa ahụ na-emepụta PCZT, Hito na-abinye aka na ya n’ọpụghị n’ịntanetị, ngwa ahụ na-ebubata PCZT e binyere aka na ya" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ihe Ironwood gbanwere maka ndị na-binye aka

Ironwood (NU6.3) malitere ọrụ na July 28, 2026 na block 3,428,143. Ọ bụ pool ọhụrụ nke e chebere echebe, nke e wuru site na protocol Orchard, nke nwere osisi commitment, otu nullifier na pool uru nke ya. Orchard ghọrọ nke a na-eji naanị emeefu, ya mere ego ọhụrụ nke e chebere echebe na-aga na Ironwood. Lee [Ironwood](/zcash-tech/ironwood) maka ihe kpatara ya.

Maka hardware wallet, nke a pụtara:

- **Viewing key ka na-arụ ọrụ.** [ZIP 326](https://zips.z.cash/zip-0326) na-ejikọta onye nnata na incoming viewing key ya na protocol Orchard kama ijikọ ha na otu pool, ya mere otu igodo ahụ na-emeghe note Orchard na Ironwood abụọ. E-akpa ego na ngwaọrụ ka kwesịrị imelite ka ha nwee ike ijikwa pool ọhụrụ ahụ.
- **Ụdị PCZT ọhụrụ.** Dịka ibe mbụ si kwuo, Ironwood gbakwunyere PCZT v2 nke nwere ngwugwu Ironwood dị iche, Azụmahia ụdị 6 na sighash ọhụrụ. N’ime sighash ahụ, a naghị etinye anchor Orchard na Ironwood, ya mere ngwaọrụ ahụ ga-agbakọọ sighash n’onwe ya kama ịtụkwasị obi n’ihe e-akpa ego ibe ya kwuru na ọ na-akwado. Ụdị ikewapụ ahụ agbanwebeghị: ngwaọrụ ahụ ka na-eweghachite naanị signature ikike imefu.
- **Mbufe chọrọ ọtụtụ signature.** Ego a na-ebufe n’etiti pool bụ nke ọha, ya mere e-akpa ego nwere ike kewaa mbufe ahụ n’ọtụtụ Azụmahia n’oge dị iche iche. Ọ bụ ya mere ịbinye aka n’otu oge na PCZT ji dị mkpa maka hardware wallet. Ntuziaka Keystone kọwara nhọrọ …Jiri Nzuzo Bufe… nke Zodl, nke na-ekewa ego fọdụrụ gaa n’ego ọkọlọtọ ma na-ewepụta mbufe ndị ahụ n’oge dị iche iche, ma kwuo na mbufe ego niile n’otu Azụmahia na-ekpughe ego niile ahụ.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Otu nkwado hardware wallet si gbanwee site na Sapling gaa na Orchard ruo na Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ajụjụ ndị a na-ajụkarị

<FaqItem q="E-akpa ego ibe ya nwere ike imefu ego m?">

Mba. O nwere viewing key, nke nwere ike ịhụ ihe omume mana ọ nweghị ike ịmepụta signature ikike imefu. Naanị hardware wallet nwere ike ime nke a.

</FaqItem>

<FaqItem q="E-akpa ego ibe ya nwere ike ịhụ ego fọdụrụ m na Azụmahia m?">

Ee. UFVK na-ekpughe ọrụ niile nke e chebere echebe n’ime pool ndị ọ na-ekpuchi, gụnyere Kwụọ ụhwọ ndị a na-eziga. Ịbinye aka n’azụmahịa n’achọghị ịntanetị na-echekwa ego gị, ọ naghị echebe Nzuzo gị n’aka ngwa ibe ya.

</FaqItem>

<FaqItem q="Gịnị ga-eme ma kọmputa m nwee malware?">

Onye mwakpo nwere ike ile ihe ị na-eme ma ọ bụ gbanwee Azụmahia a na-ebinyebeghị aka. Ihe nchebe bụ ihuenyo ngwaọrụ ahụ: lelee ego na onye a na-ezigara ya ebe ahụ, n’ihi na ngwaọrụ ahụ na-enyocha ma na-abinye aka n’onwe ya.

</FaqItem>

<FaqItem q="Gịnị mere hardware wallet enweghị ike ịrụ ihe niile?">

Proof nke e chebere echebe chọrọ ebe nchekwa na ike mgbakọ karịrị nke ngwaọrụ ịbinye aka nwere. Ịmepụta proof achọghị ikike nzuzo, ya mere e-akpa ego ibe ya na-eme ya, ngwaọrụ ahụ na-abinye aka naanị.

</FaqItem>

<FaqItem q="Ọ dị m mkpa ime ihe gbasara mgbanwe ngwa Ledger?">

Ọ bụrụ na i jiri ngwa ochie Zondax …Zcash Shielded…, Ledger kwuru na ọ ga-akwụsị inye ya na November 5, 2026, ma dụọ ọdụ ka e bufee ego tupu mgbe ahụ. Ledger Wallet Desktop na-akwado naanị Ironwood ZEC, ya mere lelee ibe nkwado Ledger tupu ịkwaga ego Sapling ma ọ bụ Orchard.

</FaqItem>

## Ihe ndị ọzọ

- [Keystone: ntuziaka mbufe Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: otu esi eji ego ZEC nkeonwe gị na Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Ụzọ aga n’ihu maka Ledger na Zcash (ọgbakọ)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: e-akpa ego na ọbaakwụkwọ emelitere (ọgbakọ)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito ngwa ikike hardware wallet (ọgbakọ)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Ibe ndị metụtara ya

- [Igodo Nlele](/zcash-tech/viewing-keys) - ihe viewing key nwere ike na enweghị ike ime
- [Ironwood](/zcash-tech/ironwood) - pool nke nnabata ya gbanwere nkwado hardware wallet
- [Halo](/zcash-tech/halo) - usoro proof dị n’azụ Orchard na Ironwood
- [Zcash](/zcash-tech/zcash-wallet-syncing) - otu e-akpa ego ibe ya si achọta note gị
