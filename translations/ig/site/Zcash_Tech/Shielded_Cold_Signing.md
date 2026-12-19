# Ịbanye aka n’oyi nke ihe e chebere echebe

> **Echiche bụ isi:** e-akpa ego ibe ya na-ahụ naanị ihe ọ chọrọ iji wuo ma nyochaa Azụmahia nke e chebere echebe. Naanị hardware wallet nwere ikike ịkwado imefu ego. Nkewa ahụ bụ ihe niile mere e ji eji ịbanye aka n’oyi nke ihe e chebere echebe.

## Nkọwa dị mkpirikpi

- Ịbanye aka n’oyi na-eme ka Igodo ego nọrọ na hardware wallet, ebe e-akpa ego ibe ya nke dị n’ịntanetị na-arụ ihe ndị ọzọ niile.
- E-akpa ego ibe ya nwere viewing key (UFVK). Ọ nwere ike ịhụ ihe omume gị nke e chebere echebe ma kwadebe Azụmahia, mana ọ pụghị ịbanye aka n’imefu ego.
- Azụmahịa na-agafe n’etiti ha abụọ dịka PCZT (Azụmahia Zcash E Keere Ekere). Ngwaọrụ ahụ na-enyocha ya, na-abanye aka na ya, ma zighachikwa ya.
- Ugbu a, ịbanye aka n’oyi nke ihe e chebere echebe na-arụ ọrụ na Ledger, Keystone na Hito, ha atọ na-eme mgbanwe iji kwekọọ na Ironwood.

## Ọnọdụ dị ka ngwaọrụ si dị

| Ngwaọrụ | E-akpa ego ibe ya | Njikọ na e-akpa ego ibe ya | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; a na-ewepụ ngwa ochie Zondax n’ọrụ | USB ma ọ bụ Bluetooth | naanị Ironwood |
| Keystone 3 Pro | Zodl, Vizor, Noir | Koodu QR (enweghị njikọ ikuku) | Firmware 3.0.2 ma ọ bụ nke ọhụrụ |
| Hito | e-akpa ego Android nke Hito n’onwe ya | Koodu QR na Bluetooth | A ka na-emepụta ya |

## Ihe mere e ji kewaa ọrụ ahụ

Azụmahia nke e chebere echebe dị arọ karịa nke Oha. Ọ gụnyere note, nullifier, zero-knowledge proofs na signature. Hardware wallet nwere obere ebe nchekwa na ike ịgbakọ, ya mere o kwesịghị ịrụ ọrụ niile. Ịbanye aka n’oyi na-ekewa ọrụ ahụ dabere n’ihe a ga-atụkwasị obi:

| Nzọụkwụ | Ihe ọ na-eme | Ebe ọ na-arụ ọrụ |
|---|---|---|
| Ịrụ ya | Na-ahọrọ note a ga-emefu, na-ahazi ntinye, ihe a ga-ezipụ na ugwo, na-enweta nullifier | E-akpa ego ibe ya |
| Ime proof | Na-emepụta zero-knowledge proof (Halo 2 maka Orchard na Ironwood, Groth16 maka Sapling) | E-akpa ego ibe ya |
| Ịbanye aka | Na-emepụta signature nke na-enye ikike imefu ego | Hardware wallet |

Ime proof na ịbanye aka bụ ihe abụọ dị iche. Proof na-egosi na Azụmahia ahụ na-agbaso iwu protocol. Signature na-egosi na onye nwe ya kwadoro mbufe a kpọmkwem. Ime proof na-eri nnukwu ike ịgbakọ, ọ chọghịkwa ikike nzuzo. Ịbanye aka dị ọnụ ala, ma chọọ Igodo ego, ya mere ọ bụ nke kwesịrị ịdị na ngwaọrụ ahụ.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Igodo: ihe e-akpa ego ibe ya nwere na ihe ọ na-enweghị

Pool nke ọ bụla nke e chebere echebe na-enweta igodo ya dịka osisi si n’otu mgbọrọgwụ. Ikike imefu ego na ikike ilele bụ ngalaba abụọ dị iche, a pụkwara isi n’otu gaa n’ọzọ naanị otu ụzọ: enweghị ike ịtụgharị viewing key ka ọ bụrụ Igodo ego.

- **Igodo ego.** Na-enye ikike imefu ego. N’ịbanye aka n’oyi, ọ na-anọ n’ime hardware wallet, a naghịkwa ebupụ ya.
- **Full viewing key (FVK), nke a na-ekekọrịta dịka Unified Full Viewing Key (UFVK).** A na-enweta ya site na Igodo ego. Ọ na-eme ka sọftụwia chọpụta ma kọwaa ihe omume e chebere echebe nke e-akpa ego, gụnyere ego e zigara, ma gbakọọ nguzozi. Ọ naghị enye ikike imefu ego.
- **Adreesị dị iche iche.** Ọtụtụ Adreesị akpa ego na-enweghị ike ijikọ ọnụ na-eji otu viewing key, ya mere ịmepụta ndị ọzọ anaghị eme ka ọrụ nyocha bawanye.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Otu e si enweta igodo na Sapling na Orchard: Igodo ego na-ekewa gaa na igodo na-enye ikike imefu ego na full viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash ekewala ha abụọ na ọkwa protocol ugbua, ya mere ndị na-emepụta hardware wallet na-eji nhazi dị adị arụ ọrụ kama imepụta nke ha.

> **Ntụaka gbasara Nzuzo.** E-akpa ego ibe ya nke nwere UFVK enweghị ike izu ohi ego gị, mana ọ nwere ike ịhụ ihe omume gị niile nke e chebere echebe. O nwere ikike ilele, ọ bụghị naanị “ozi ọha”. Wụnye sọftụwia e-akpa ego ibe ya ị tụkwasịrị obi.

## Ikewapụ igodo

Ikewapụ igodo pụtara na igodo ndị nwere ike inye ikike imefu ego anaghị ahapụ hardware wallet. Ọ bụrụ na e mebie kọmputa ma ọ bụ ekwentị na-arụ e-akpa ego ibe ya, onye mwakpo nwere ike ile ihe ị na-eme ma ọ bụ gbanwee Azụmahia a na-abanyeghị aka na ya tupu abanye aka, mana ọ gaghị enwe ike wepụta Igodo ego na ngwaọrụ ahụ. Ọ bụ ya mere ngwaọrụ ahụ ga-eji gosi gị ihe ọ na-achọ ịbanye aka na ya, nyochakwa ya n’onwe ya, kama ịbanye aka n’ihe ọ bụla e-akpa ego ibe ya zitere.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Ikewapụ igodo: e-akpa ego ibe ya na-akwadebe Azụmahia, naanị hardware wallet nwekwara ike ịbanye aka na ya" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: usoro e si enyefe Azụmahia

PCZT pụtara Partially Created Zcash Transaction. Ọ bụ akpa ọkọlọtọ na-eburu Azụmahia n’etiti ndị sonyere na-arụ ya, ka kọmputa nwere nnukwu ike nwee ike ịchịkọta ma mepụta proof nke Azụmahia ahụ, ebe ngwaọrụ nwere obere ike na-enyocha ma na-abanye aka naanị.

| # | Ọrụ | Ihe ọ na-eme |
|---|---|---|
| 1 | Onye malitere | Na-amalite PCZT site n’itinye data zuru ụwa ọnụ dịka ụdị Azụmahia, consensus branch id na akara pool |
| 2 | Onye na-ewu ya | Na-agbakwunye ntinye na ihe a ga-ezipụ e zubere n’ofe pool Oha, Sapling, Orchard ma ọ bụ Ironwood |
| 3 | Onye mechiri IO | Na-ekwupụta na ntinye na ihe a ga-ezipụ ezuola, na-agbakọọ data signature njikọ, ma na-abanye aka n’ime mmefu adịgboroja ebe ọ dị mkpa |
| 4 | Onye na-emelite | Na-etinye ozi gbara ya gburugburu maka ndị ọrụ na-abịa, dịka viewing key, anchor na ndị akaebe Merkle |
| 5 | Onye na-eme proof na onye na-abanye aka | Na-emepụta proof na signature. Na ụdị PCZT dị ugbu a, ọrụ abụọ a nwere onwe ha, a pụkwara ịrụ ha n’usoro ma ọ bụ n’otu oge |
| 6 | Onye na-ejikọta | Na-ejikọta PCZT mgbe ngwaọrụ dị iche iche na-arụ otu Azụmahia |
| 7 | Onye mechiri mmefu na onye na-ewepụta | Na-enyocha na ihe niile achọrọ dị, na-ewepụ data etiti, ma na-emepụta Azụmahia ikpeazụ dị njikere izisa |

Onye na-abanye aka enweghị ike ịnabata data ọ bụla ma tinye signature na ya. Ọ chọrọ data zuru ezu iji gosi na ihe ọ na-abanye aka na ya kwekọrọ n’ihe ị chọrọ ịkwado, dịka ego ole na Adreesị akpa ego ndị nnata, ma nọrọ n’ime oke siri ike gbasara ebe nchekwa na nha firmware. Inye onye ọzọ ọrụ ime proof pụtakwara na onye na-eme proof ahụ na-ahụ uru note, ndị nnata na commitment, n’agbanyeghị na ọ naghị enweta ikike imefu ego.

Atụmatụ abụọ na-eleba otu mgbochi ahụ anya site n’akụkụ dị iche iche: ikike nyocha maka pipeline ime proof na-ewe oge mgbe niile maka hardware wallet nwere isi mmalite mepere emepe ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) na [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381) a tụrụ aro, onye na-abanye aka nwere isi mmalite mepere emepe nke na-arụ ọrụ n’enweghị njikọ ikuku ma na-ebufe PCZT gafee oghere ikuku. Ha abụọ bụ atụmatụ, ọ bụghị ngwaahịa e wepụtara.

Atụmatụ nke June 2026 maka usoro nnwale njikọta PCZT nke a ga-ekekọrịta enwetaghị ego n’aka Zcash Community Grants, ya mere taa enweghị usoro nnwale a na-ejikarị eme ihe n’etiti mmejuputa dị iche iche ([mkparịta ụka ọgbakọ](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Ngwaọrụ Ledger nwere Secure Element nke na-eme ka ihe ndị dị n’igodo ghara ịgwakọta na sistemụ nnabata. Ngwaọrụ Ledger chọrọ ngwa maka mkpụrụ ego nke ọ bụla, Zcash nwekwara ngwa abụọ.

**Ngwa ochie: Zondax “Zcash Shielded”.** Zondax, onye mmepụta nke ndị ọzọ, rụrụ ya; a na-ejikwa ya na e-akpa ego ibe ya dịka Zkool. Ledger kwupụtara na ọ ga-akwụsị inye ya na November 5, 2026, ma gwa ndị ọrụ ka ha bufee ego tupu ụbọchị ahụ. Lelee ibe nkwado Ledger maka ọnọdụ ya ugbu a.

**Nkwado dị n’ime: Ledger Wallet Desktop.** Kemgbe September 2026, Ledger Wallet Desktop na-akwado Zcash nke e chebere echebe ozugbo, a na-akwado mbufe nke ọ bụla na ngwaọrụ Ledger. Ọ na-arụ ọrụ naanị na ZEC dị na Ironwood. Ọ naghị egosi ma ọ bụ jikwaa ego Orchard ma ọ bụ Sapling. Dịka ibe mbụ si kwuo, ọ chọrọ Ledger Wallet Desktop 4.21 ma ọ bụ nke ọhụrụ na ngwa ngwaọrụ Zcash 3.9.4 ma ọ bụ nke ọhụrụ, ọ na-akwadokwa mbufe nzuzo gaa na nzuzo, ikpuchi ego, iwepụ ihe mkpuchi na memo. ZEC nke e chebere echebe adịghị na ngwa ekwentị Ledger.

**Ihe na-ahapụ ngwaọrụ ahụ.** Ngwa Ledger Zcash nwere ike ibupụ viewing key, ma ọ bụ UFVK ma ọ bụ FVK Orchard. O nweghị ọrụ na-eweghachi Igodo ego. Kọmputa na-echekwa UFVK iji mekọrịta ma soro nguzozi ahụ. Ngwaọrụ ahụ na-emepụta signature ikike imefu ego, onye nnabata na-anata naanị signature ahụ. Onye nnabata na-arụ ọrụ ime proof, signature njikọ na nchịkọta ikpeazụ.

**Ndakọrịta akaụntụ.** Ngwa ochie ahụ ji usoro nweta igodo dị iche maka akaụntụ ndị e chebere echebe, ya mere enweghị ike imepụta akaụntụ Sapling ya site na ngwa ọhụrụ naanị. Ọ bụ ya mere iwepụ ngwa ochie ji dị mkpa nye onye ọ bụla ji ya.

**Zkool.** Zkool bụ onye nọchiri Ywallet, nke kwụsịrị ịnata mmelite, ọ daberekwa na ngwa Zondax iji kparịta ụka na ngwaọrụ Ledger. Isi mmalite m nwere ike imepe anaghị akọwa otu Zkool ga-esi jikọọ na ngwaọrụ Ledger ozugbo e wepụrụ ngwa ochie.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone na Hito: ihe e-akpa ego ibe ya na-enweta na ihe na-anọ n’ime ngwaọrụ" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone bụ hardware wallet na-enweghị njikọ ikuku: ọ na-agbanwe data na e-akpa ego ibe ya naanị site na koodu QR, ọ dịghịkwa eji eriri ma ọ bụ njikọ ikuku n’oge ịbanye aka.

Mgbe ị jikọtara Keystone na e-akpa ego ibe ya dịka Zodl (nke a na-akpọbu Zashi), a na-ebufe UFVK site na Keystone gaa na ngwa ahụ. Ngwa ahụ na-eji ya achọta Azụmahịa ndị e chebere echebe na-abata, chọpụta nguzozi ma gụọ ihe omume ndị e chebere echebe. Mkpụrụokwu nzuzo na igodo imefu ego na-anọ na Keystone, ọ dịghịkwa ihe na-ahapụ ngwaọrụ ahụ nke ga-ezuru iji nyefee ego. Ọ bụ ya mere njikọta a ji bụrụ nchekwa oyi nke ihe e chebere echebe.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone na-eziga viewing key ya na ngwa ibe ya dịka koodu QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Iji mefu ego, e-akpa ego ibe ya na-ewu Azụmahia ma gosipụta koodu QR a na-abanyeghị aka na ya. Keystone na-enyocha ya, kọwaa ya, gosipụta nkọwa ya na ihuenyo ka i nyochaa, tinye signature, ma weghachite nsonaazụ nke e tinyere signature na ya dịka koodu QR ka ngwa ahụ nwee ike izisa ya.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Usoro imefu ego Keystone: koodu QR a na-abanyeghị aka na ya gaa na ngwaọrụ, koodu QR e tinyere signature na ya laghachi na ngwa" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Maka Ironwood, ntuziaka mbugharị Keystone chọrọ firmware 3.0.2 ma ọ bụ nke ọhụrụ na Keystone 3 Pro, nke bụ firmware Cypherpunk. Ị nweghị ike ịlaghachi na firmware Multi-Coin ma ọ bụ Bitcoin-Only ozugbo ị gbanwere gaa na ya. Firmware 3.0.2 na-agbakwunye ịbanye aka n’ọtụtụ PCZT maka Zcash. Ntuziaka ahụ kpọrọ Zodl 3.9.0 ma ọ bụ nke ọhụrụ, Vizor 0.0.39 ma ọ bụ nke ọhụrụ, na Noir dịka e-akpa ego ibe ya, ma kwuo na ego Orchard anaghị agwụ ma ọ dịghịkwa oge ngwụcha mbugharị. Lee ntuziaka mbugharị [Ironwood nke Keystone](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito na-agbaso usoro yiri nke a, mana a na-ewepụta ya na e-akpa ego Android nke ya. Mgbe a na-edozi akaụntụ hardware ahụ, ngwa ahụ na-anata UFVK, Unified Address, mkpịsị aka mkpụrụokwu nzuzo ZIP-32 na netwọkụ. Mkpịsị aka mkpụrụokwu nzuzo na-egosi naanị akaụntụ nke bụ nke, ọ naghị enye ikike imefu ego. Ngwa ahụ anaghị enweta mkpụrụokwu nzuzo ma ọ bụ igodo imefu ego ma ọlị.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Ntọlite Hito: ngwa Android na-enweta viewing key, Adreesị, mkpịsị aka mkpụrụokwu nzuzo na netwọkụ" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Dịka ihe ndị e bipụtara gbasara ọkwa mmepe Hito si kwuo, usoro ịmepụta PCZT a na-abanyeghị aka na ya, ibupụ ya, ịbanye aka na ya na-anọghị n’ịntanetị, na ibubata PCZT e tinyere signature na ya azụ na-arụ ọrụ, gụnyere mbufe Bluetooth na mbupụ PCZT e tinyere signature na ya site na koodu QR BBQr. Firmware kwụsiri ike na mwepụta sara mbara ka nọ na mmepe mgbe e nyochachara ibe a ikpeazụ.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Usoro ịbanye aka Hito: ngwa ahụ na-emepụta PCZT, Hito na-abanye aka na ya n’enweghị njikọ, ngwa ahụ na-ebubata PCZT e tinyere signature na ya" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ihe Ironwood gbanwere nye ndị na-abanye aka

Ironwood (NU6.3) malitere ịrụ ọrụ na July 28, 2026 na block 3,428,143. Ọ bụ pool ọhụrụ nke e chebere echebe, e wuru site na protocol Orchard, ma nwee osisi commitment, usoro nullifier na pool uru nke ya. Orchard ghọrọ nke e ji emefu ego naanị, ya mere ego ọhụrụ nke e chebere echebe na-aga na Ironwood. Lee [Ironwood](/zcash-tech/ironwood) maka ihe kpatara ya.

Maka hardware wallet, nke a pụtara:

- **Viewing key ka na-arụ ọrụ.** [ZIP 326](https://zips.z.cash/zip-0326) na-ejikọta receiver na incoming viewing key ya na protocol Orchard kama ijikọ ha na otu pool, ya mere otu igodo ahụ na-akọwa note Orchard na Ironwood abụọ. E-akpa ego na ngwaọrụ ka ga-emelite ka ha nwee ike ijikwa pool ọhụrụ ahụ.
- **Ụdị PCZT ọhụrụ.** Dịka ibe mbụ si kwuo, Ironwood gbakwunyere PCZT v2 nke nwere ngwugwu Ironwood dị iche, Azụmahịa ụdị 6 na sighash ọhụrụ. N’ime sighash ahụ, a naghị etinye anchor Orchard na Ironwood, ya mere ngwaọrụ ahụ ga-agbakọọ sighash n’onwe ya kama ịtụkwasị obi n’ihe e-akpa ego ibe ya kwuru na ọ na-akwado. Usoro ikewapụ agbanwebeghị: ngwaọrụ ahụ ka na-eweghachi naanị signature ikike imefu ego.
- **Mbugharị chọrọ ọtụtụ signature.** A na-ahụ n’ihu ọha ego a na-ebufe n’etiti pool, ya mere e-akpa ego nwere ike kewaa mbugharị n’ọtụtụ Azụmahia n’oge dị iche iche. Ọ bụ ya mere ịbanye aka n’ọtụtụ PCZT ji dị mkpa maka hardware wallet. Ntuziaka Keystone kọwara nhọrọ “Jiri Nzuzo Bugharịa” nke Zodl, nke na-ekewa nguzozi ahụ n’ego ọkọlọtọ ma gbasasịa oge izisa ha, ma kwuo na mbugharị nguzozi niile n’otu Azụmahia na-ekpughe ego niile.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Otu nkwado hardware wallet si gbanwee site na Sapling gaa na Orchard ruo na Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ajụjụ a na-ajụkarị

<FaqItem q="E-akpa ego ibe ya nwere ike imefu ego m?">

Mba. O nwere viewing key nke nwere ike ịhụ ihe omume, mana ọ pụghị ịmepụta signature ikike imefu ego. Naanị hardware wallet nwere ike ime nke ahụ.

</FaqItem>

<FaqItem q="E-akpa ego ibe ya nwere ike ịhụ nguzozi na Azụmahịa m?">

Ee. UFVK na-ekpughe ihe omume niile e chebere echebe nke pool ndị ọ gụnyere, gụnyere ego e zigara. Ịbanye aka n’oyi na-echekwa ego gị, ọ bụghị Nzuzo gị pụọ n’ebe ngwa e-akpa ego ibe ya nọ.

</FaqItem>

<FaqItem q="Gịnị ma ọ bụrụ na kọmputa m nwere malware?">

Onye mwakpo nwere ike ile ihe ị na-eme ma ọ bụ gbanwee Azụmahia a na-abanyeghị aka na ya. Ihe nchebe bụ ihuenyo ngwaọrụ ahụ: lelee ego ole na onye nnata n’ebe ahụ, n’ihi na ngwaọrụ ahụ na-enyocha ma na-abanye aka n’onwe ya.

</FaqItem>

<FaqItem q="Gịnị mere hardware wallet enweghị ike ịrụ ihe niile?">

Proof ndị e chebere echebe chọrọ ebe nchekwa na ike ịgbakọ karịrị nke ngwaọrụ ịbanye aka nwere. Ime proof achọghị ikike nzuzo, ya mere e-akpa ego ibe ya na-arụ ya, ngwaọrụ ahụ abanye aka naanị.

</FaqItem>

<FaqItem q="Ọ dị ihe m kwesịrị ime maka mgbanwe ngwa Ledger?">

Ọ bụrụ na i jiri ngwa ochie Zondax “Zcash Shielded”, Ledger kwuru na ọ ga-akwụsị inye ya na November 5, 2026 ma dụọ ndị ọrụ ọdụ ka ha bufee ego tupu ụbọchị ahụ. Ledger Wallet Desktop na-akwado naanị Ironwood ZEC, ya mere lelee ibe nkwado Ledger tupu i bugharịa ego Sapling ma ọ bụ Orchard.

</FaqItem>

## Ihe enyemaka

- [Keystone: ntuziaka mbugharị Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: otu esi eji nguzozi ZEC nkeonwe gị na Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Ụzọ ga-aga n’ihu maka Ledger na Zcash (ọgbakọ)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: e-akpa ego na ọbaakwụkwọ e melitere (ọgbakọ)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito ngwa ikike hardware wallet (ọgbakọ)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Ibe ndị metụtara ya

- [Igodo Nlele](/zcash-tech/viewing-keys) - ihe viewing key nwere ike na enweghị ike ime
- [Ironwood](/zcash-tech/ironwood) - pool mgbanwe nnabata ya gbanwere nkwado hardware wallet
- [Halo](/zcash-tech/halo) - usoro proof dị n’azụ Orchard na Ironwood
- [Zcash Mmekọrịta E-akpa Ego](/zcash-tech/zcash-wallet-syncing) - otu e-akpa ego ibe ya si achọta note gị
