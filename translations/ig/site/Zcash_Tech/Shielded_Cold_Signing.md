# Mbinye aka jụrụ oyi nke zoro ezo

> **Isi echiche:** e-akpa ego ibe ya na-ahụ naanị ihe ọ chọrọ iji wuo ma nyochaa Azụmahia nke e chebere echebe. Naanị hardware wallet na-ejide ikike ịkwado mmefu ego. Nkewa a bụ isi ihe dị na mbinye aka jụrụ oyi nke zoro ezo.

## Nchịkọta dị nkenke

- Mbinye aka jụrụ oyi na-edobe Igodo ego n'ime hardware wallet, ma hapụ e-akpa ego ibe ya dị n'ịntanetị ka ọ rụọ ihe ndị ọzọ niile.
- E-akpa ego ibe ya na-ejide viewing key (UFVK). Ọ nwere ike ịhụ ihe omume gị nke e chebere echebe ma kwadebe Azụmahia, mana ọ pụghị ịbanye aka n'akwụkwọ maka mmefu ego.
- Azụmahia na-agafe n'etiti ha abụọ dịka PCZT (Partially Created Zcash Transaction). Ngwaọrụ ahụ na-enyocha ya, na-abịanye aka na ya, ma na-eweghachite ya.
- Taa, mbinye aka jụrụ oyi nke zoro ezo na-arụ ọrụ na Ledger, Keystone na Hito, ha atọ na-eme mgbanwe iji kwekọọ na Ironwood.

## Ọnọdụ dịka ngwaọrụ si dị

| Ngwaọrụ | E-akpa ego ibe ya | Njikọ na e-akpa ego ibe ya | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; a na-ewepụ ngwa ochie Zondax | USB ma ọ bụ Bluetooth | naanị Ironwood |
| Keystone 3 Pro | Zodl, Vizor, Noir | Koodu QR (enweghị njikọ na netwọk) | Firmware 3.0.2 ma ọ bụ nke ọhụrụ |
| Hito | e-akpa ego Android nke Hito n'onwe ya | Koodu QR na Bluetooth | A ka na-emepụta ya |

## Ihe mere e ji kewaa ọrụ ahụ

Azụmahia nke e chebere echebe dị mgbagwoju anya karịa nke Oha. Ọ gụnyere note, nullifier, proof zero-knowledge na signature. Hardware wallet nwere obere ebe nchekwa na obere ike kọmputa, ya mere o kwesịghị ịrụ ọrụ ahụ niile. Mbinye aka jụrụ oyi na-ekewa ọrụ dịka ihe a ga-atụkwasị obi si dị:

| Nzọụkwụ | Ihe ọ na-eme | Ebe ọ na-arụ ọrụ |
|---|---|---|
| Mwube | Ahọrọ note ndị a ga-emefu, tinye ntinye, mmepụta na ugwo, wepụta nullifier | E-akpa ego ibe ya |
| Ime proof | Mepụta proof zero-knowledge (Halo 2 maka Orchard na Ironwood, Groth16 maka Sapling) | E-akpa ego ibe ya |
| Ịbanye aka | Mepụta signature nke na-enye ikike maka mmefu ego | Hardware wallet |

Ime proof na ịbanye aka bụ ihe abụọ dị iche. Proof na-egosi na Azụmahia ahụ na-agbaso iwu protocol. Signature na-egosi na onye nwe ya kwadoro nnyefe a kpọmkwem. Ime proof na-eri nnukwu ihe ma ọ chọghị ikike nzuzo. Ịbanye aka dị mfe ma chọọ Igodo ego, ya mere ọ bụ n'ime ngwaọrụ ka o kwesịrị ịdị.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Igodo: ihe e-akpa ego ibe ya nwere ike ma ghara inwe

Pool nke ọ bụla nke zoro ezo na-enweta igodo ya dị ka alaka sitere n'otu mgbọrọgwụ. Ikike imefu ego na ikike ilele bụ alaka abụọ dị iche, usoro iwepụta igodo na-agakwa naanị otu ụzọ: a pụghị ịtụgharị viewing key ka ọ bụrụ Igodo ego.

- **Igodo ego.** Na-enye ikike imefu ego. N'ime mbinye aka jụrụ oyi, ọ na-anọ n'ime hardware wallet, ọ dịghịkwa mgbe a na-ebupụ ya.
- **Full viewing key (FVK), nke a na-ekekọrịta dịka Unified Full Viewing Key (UFVK).** A na-enweta ya site na Igodo ego. Ọ na-eme ka ngwa ngwanrọ nwee ike ịchọpụta ma mepee ozi ezoro ezo banyere ihe omume e-akpa ego, gụnyere Kwụọ ụhwọ na-apụ apụ, ma gbakọọ nguzozi. Ọ pụghị inye ikike imefu ego.
- **Adreesị akpa ego dị iche iche.** Ọtụtụ adreesị akpa ego na-enweghị njikọ na-ekekọrịta otu viewing key, ya mere imepụta ọtụtụ n'ime ha anaghị agbakwunye ọrụ nyocha.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Iwepụta igodo na Sapling na Orchard: Igodo ego kewara gaa na igodo na-enye ikike imefu ego na full viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash ekewala ha abụọ ugbua n'ọkwa protocol, ya mere ndị na-emepụta hardware wallet na-arụ ọrụ n'usoro dị adị kama ichepụta nke ha.

> **Ihe gbasara Nzuzo.** E-akpa ego ibe ya nke na-ejide UFVK enweghị ike izuru ego gị, mana ọ nwere ike ịhụ ihe omume gị niile nke e chebere echebe. O nwere ikike ilele, ọ bụghị naanị "ozi ọha na eze". Wụnye ngwa e-akpa ego ibe ya ị tụkwasịrị obi.

## Ikewapụ igodo

Ikewapụ igodo pụtara na igodo ndị nwere ike inye ikike imefu ego anaghị ahapụ hardware wallet. Ọ bụrụ na emebie kọmputa ma ọ bụ ekwentị na-arụ ngwa e-akpa ego ibe ya, onye mwakpo nwere ike ile ihe ị na-eme ma ọ bụ gbanwee Azụmahia a na-etinyebeghị aka tupu e tinye aka na ya, mana ọ pụghị iwepụta Igodo ego na ngwaọrụ ahụ. Ọ bụ ya mere ngwaọrụ ahụ ga-eji gosi gị ihe ọ na-achọ ịbanye aka na ya ma nyochaa ya n'onwe ya, kama ịbanye aka n'ihe ọ bụla e-akpa ego ibe ya zitere.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Ikewapụ igodo: e-akpa ego ibe ya na-akwadebe Azụmahia, naanị hardware wallet nwere ike ịbanye aka na ya" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: usoro nnyefe

PCZT pụtara Partially Created Zcash Transaction. Ọ bụ akpa ọkọlọtọ na-ebuga Azụmahia n'etiti ndị sonyere na-ewu ya, ka kọmputa dị ike nwee ike ịchịkọta ma mepụta proof Azụmahia ahụ, ebe ngwaọrụ nwere obere ike na-enyocha ma na-abịanye aka naanị.

| # | Ọrụ | Ihe ọ na-eme |
|---|---|---|
| 1 | Onye mepụtara | Malite PCZT na data zuru ụwa ọnụ dịka ụdị Azụmahia, consensus branch id na ọkọlọtọ pool |
| 2 | Onye na-ewu | Tinye ntinye na mmepụta ezubere n'ime pool Oha, Sapling, Orchard ma ọ bụ Ironwood |
| 3 | Onye na-emecha IO | Kwuo na ntinye na mmepụta zuru ezu, gbakọọ data binding signature ma binye aka n'elu mmefu efu ebe ọ dị mkpa |
| 4 | Onye na-emelite | Tinye ihe gbara ya gburugburu maka ọrụ ndị ga-esote, dịka viewing key, anchors na Merkle witnesses |
| 5 | Ndị na-eme proof na ndị na-abịanye aka | Mepụta proof na signature. Na ụdị PCZT dị ugbu a, ọrụ abụọ a anaghị adabere na ibe ha, enwere ike ịrụ ha n'usoro ma ọ bụ n'otu oge |
| 6 | Onye na-ejikọta | Jikọta PCZT mgbe ngwaọrụ dị iche iche na-arụ ọrụ n'otu Azụmahia |
| 7 | Onye na-emecha mmefu ego na onye na-ewepụta | Nyochaa na ihe niile achọrọ dị, wepụ data etiti ma mepụta Azụmahia ikpeazụ dị njikere ibusa |

Onye na-abịanye aka enweghị ike ịnata data ọ bụla wee binye aka na ya ozugbo. Ọ chọrọ data zuru ezu iji kwenye na ihe ọ na-abịanye aka na ya kwekọrọ n'ihe ị chọrọ ịkwado, dịka ego na Adreesị akpa ego ndị nnata, ma na-agbaso oke siri ike gbasara ebe nchekwa na nha firmware. Ịnyefe ọrụ ime proof pụtakwara na onye na-eme proof na-ahụ uru note, ndị nnata na commitment, n'agbanyeghị na ọ dịghị mgbe ọ na-enweta ikike imefu ego.

Atụmatụ abụọ na-eleba otu oke ahụ anya site n'akụkụ dị iche iche: ikike nyocha maka pipeline ime proof na oge na-agbanweghi agbanwe maka hardware wallet mepere emepe ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) na atụmatụ [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), onye na-abịanye aka mepere emepe nke na-enweghị njikọ na netwọk, nke na-ebufe PCZT gafee oghere ikuku. Ha abụọ bụ atụmatụ, ọ bụghị ngwaahịa e wepụtara.

Atụmatụ June 2026 maka ngwa nyocha ndakọrịta PCZT nke ọtụtụ ndị ga-eji ọnụ enwetaghị ego n'aka Zcash Community Grants, ya mere taa enweghị ngwa nyocha nkịtị maka mmejuputa dị iche iche ([mkparịta ụka na forum](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Ngwaọrụ Ledger nwere Secure Element nke na-edobe ihe igodo iche na ngwaọrụ bụ isi. Ngwaọrụ Ledger chọrọ ngwa dị iche maka ego nke ọ bụla, Zcash enwewokwa abụọ.

**Ngwa ochie: Zondax "Zcash Shielded".** Zondax, onye mmepụta nke atọ, wuru ya, a na-ejikwa ya na e-akpa ego ibe ya dịka Zkool. Ledger kwupụtara na ọ ga-akwụsị inye ya na November 5, 2026, ma gwa ndị ọrụ ka ha bufee ego tupu ụbọchị ahụ. Lelee ibe nkwado Ledger maka ọnọdụ ya ugbu a.

**Nkwado nke dị n'ime: Ledger Wallet Desktop.** Kemgbe September 2026, Ledger Wallet Desktop na-akwado Zcash nke e chebere echebe ozugbo, a na-akwadokwa nnyefe ọ bụla na ngwaọrụ Ledger. Ọ na-ekpuchi naanị ZEC echekwara n'ime Ironwood. Ọ naghị egosi ma ọ bụ jikwaa ego Orchard ma ọ bụ Sapling. Dịka ibe mbụ si kwuo, ọ chọrọ Ledger Wallet Desktop 4.21 ma ọ bụ nke ọhụrụ na ngwa ngwaọrụ Zcash 3.9.4 ma ọ bụ nke ọhụrụ, ma na-akwado nnyefe nkeonwe gaa nkeonwe, ikpuchi ego, iwepụ mkpuchi na memo. ZEC nke e chebere echebe adịghị na ngwa ekwentị Ledger.

**Ihe na-ahapụ ngwaọrụ ahụ.** Ngwa Ledger Zcash nwere ike ibupụ viewing key, ma UFVK ma ọ bụ FVK nke Orchard. O nweghị ọrụ na-eweghachite Igodo ego. Kọmputa na-echekwa UFVK iji mekọrịta ma soro nguzozi. Ngwaọrụ ahụ na-emepụta signature nke na-enye ikike imefu ego, ngwaọrụ bụ isi na-anatakwa signature ahụ naanị. Ngwaọrụ bụ isi na-arụ ọrụ ime proof, binding signature na mkpokọta ikpeazụ.

**Ndakọrịta akaụntụ.** Ngwa ochie ahụ ji usoro iwepụta igodo dị iche maka akaụntụ ndị e chebere echebe, ya mere a pụghị imepụtaghachi akaụntụ Sapling ya site na ngwa ọhụrụ naanị. Ọ bụ ya mere njedebe ngwa ochie ji dị mkpa nye onye ọ bụla jiri ya.

**Zkool.** Zkool bụ onye nọchiri Ywallet, nke kwụsịrị ịnata mmelite, ọ daberekwa na ngwa Zondax iji kparịta ụka na ngwaọrụ Ledger. Isi mmalite ndị m nwere ike imepe ekwughị otu Zkool ga-esi jikọọ na ngwaọrụ Ledger ozugbo ngwa ochie kwụsịrị ịdị.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone na Hito: ihe e-akpa ego ibe ya na-enweta na ihe na-anọ n'ime ngwaọrụ" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone bụ hardware wallet nke na-enweghị njikọ na netwọk: ọ na-agbanwe data na e-akpa ego ibe ya naanị site na koodu QR, ọ dịghịkwa mgbe ọ na-eji eriri ma ọ bụ njikọ ikuku mgbe a na-abịanye aka.

Mgbe ị jikọtara Keystone na e-akpa ego ibe ya dịka Zodl (nke bụbu Zashi), a na-ebufe UFVK site na Keystone gaa na ngwa ahụ. Ngwa ahụ na-eji ya achọta Azụmahia ndị na-abata nke e chebere echebe, chọpụta nguzozi ma gụọ ihe omume e chebere echebe. Mkpụrụokwu mmalite na igodo mmefu ego na-anọ na Keystone, ọ dịghịkwa ihe na-ahapụ ngwaọrụ ahụ nke zuru iji bufee ego. Ọ bụ ya mere njikọ a ji bụrụ nchekwa ego jụrụ oyi nke zoro ezo.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone na-eziga viewing key ya na ngwa ibe ya dịka koodu QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Iji mefuo ego, e-akpa ego ibe ya na-ewu Azụmahia ma gosi koodu QR na-enweghị mbinye aka. Keystone na-enyocha ya, tụgharịa ya, gosi nkọwa ndị ahụ n'ihuenyo ya ka ị nyochaa, binye aka, ma weghachite nsonaazụ e binyere aka dịka koodu QR ka ngwa ahụ bupụ ya.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Usoro mmefu ego Keystone: koodu QR na-enweghị mbinye aka na-aga na ngwaọrụ, koodu QR e binyere aka na-alaghachi na ngwa" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Maka Ironwood, ntuziaka ịkwaga nke Keystone chọrọ firmware 3.0.2 ma ọ bụ nke ọhụrụ na Keystone 3 Pro, nke bụ firmware Cypherpunk. Ị nweghị ike ịlaghachi na firmware Multi-Coin ma ọ bụ Bitcoin-Only ozugbo ị gbanwere gaa na nke a. Firmware 3.0.2 na-agbakwunye mbinye aka batch PCZT maka Zcash. Ntuziaka ahụ kpọrọ Zodl 3.9.0 ma ọ bụ nke ọhụrụ, Vizor 0.0.39 ma ọ bụ nke ọhụrụ, na Noir dịka ndị ibe ya, ma kwuo na ego Orchard anaghị agwụ agwụ nakwa na enweghị ụbọchị ikpeazụ ịkwaga. Lee ntuziaka ịkwaga [Ironwood nke Keystone](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito na-agbaso usoro yiri nke a, mana a na-enye ya na e-akpa ego Android nke ya. Mgbe a na-ahazi akaụntụ hardware ahụ, ngwa ahụ na-enweta UFVK, Unified Address, akara mkpisiaka mkpụrụokwu mmalite ZIP-32 na netwọk. Akara mkpisiaka mkpụrụokwu mmalite na-egosi naanị nke bụ akaụntụ nke ọ bụla, ọ naghị enye ikike imefu ego. Ngwa ahụ anaghị enweta mkpụrụokwu mmalite ma ọ bụ igodo mmefu ego.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hito: ngwa Android na-enweta viewing key, Adreesị akpa ego, akara mkpisiaka mkpụrụokwu mmalite na netwọk" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Dịka ihe mgbaru ọsọ mmepe Hito bipụtara si dị, usoro imepụta PCZT na-enweghị mbinye aka, ibupụ ya, ịbanye aka na-anọghị n'ịntanetị ma bubata PCZT e binyere aka azụ na-arụ ọrụ, yana mbufe Bluetooth na mbupụ QR BBQr nke PCZT e binyere aka. Firmware kwụsiri ike na mwepụta sara mbara ka nọ n'ọrụ mgbe e nyochachara ibe a ikpeazụ.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Usoro mbinye aka Hito: ngwa ahụ na-emepụta PCZT, Hito na-abịanye aka na-anọghị n'ịntanetị, ngwa ahụ na-ebubata PCZT e binyere aka" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ihe Ironwood gbanwere maka ndị na-abịanye aka

Ironwood (NU6.3) malitere ọrụ na July 28, 2026 na block 3,428,143. Ọ bụ pool ọhụrụ nke zoro ezo nke e wuru site na protocol Orchard, o nwekwara osisi commitment, set nullifier na pool uru nke ya. Orchard ghọrọ naanị maka mmefu ego, ya mere ego ọhụrụ e chebere echebe na-aga na Ironwood. Lee [Ironwood](/zcash-tech/ironwood) ka ị mata ihe kpatara ya.

Maka hardware wallet, nke a pụtara:

- **Viewing key ka na-arụ ọrụ.** [ZIP 326](https://zips.z.cash/zip-0326) jikọtara receiver na incoming viewing key ya na protocol Orchard kama ijikọ ya na otu pool, ya mere otu igodo ahụ na-emeghe note Orchard na Ironwood abụọ. E-akpa ego na ngwaọrụ ka kwesịrị imelite iji jikwaa pool ọhụrụ ahụ.
- **Ụdị PCZT ọhụrụ.** Dịka ibe mbụ si kwuo, Ironwood gbakwunyere PCZT v2 nke nwere ngwugwu Ironwood dị iche, ụdị Azụmahia 6 na sighash ọhụrụ. N'ime sighash ahụ, a naghị etinye anchors Orchard na Ironwood, ya mere ngwaọrụ ahụ ga-agbakọ sighash ahụ n'onwe ya kama ịtụkwasị obi n'ihe e-akpa ego ibe ya kwuru na ọ na-akwado. Ụdị ikewapụ ka dị otu: ngwaọrụ ahụ ka na-eweghachite naanị signature nke na-enye ikike imefu ego.
- **Ịkwaga ego chọrọ ọtụtụ mbinye aka.** Ego a na-ebufe n'etiti pool bụ ihe a na-ahụ anya, ya mere e-akpa ego nwere ike kewaa ịkwaga ego ahụ n'ọtụtụ Azụmahia n'oge dị iche iche. Ọ bụ ya mere mbinye aka batch PCZT ji dị mkpa maka hardware wallet. Ntuziaka Keystone na-akọwa nhọrọ "Migrate with Privacy" nke Zodl, nke na-ekewa nguzozi ahụ n'ime ego ọkọlọtọ ma na-ewepụta mgbasa ozi Azụmahia n'oge dị iche iche, ma kwuo na ịkwaga nguzozi niile n'otu Azụmahia na-ekpughe ego niile.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Otu nkwado hardware wallet si gbanwee site na Sapling gaa na Orchard ruo na Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ajụjụ a na-ajụkarị

<FaqItem q="Can the companion wallet spend my funds?">

Mba. Ọ na-ejide viewing key nke nwere ike ịhụ ihe omume mana ọ pụghị ịmepụta signature nke na-enye ikike imefu ego. Naanị hardware wallet nwere ike ime nke ahụ.

</FaqItem>

<FaqItem q="Can the companion wallet see my balance and transactions?">

Ee. UFVK na-ekpughe ihe omume niile e chebere echebe n'ime pool ndị ọ na-ekpuchi, gụnyere Kwụọ ụhwọ na-apụ apụ. Mbinye aka jụrụ oyi na-echebe ego gị, ọ naghị echebe Nzuzo gị pụọ na ngwa ibe ya.

</FaqItem>

<FaqItem q="What if my computer has malware?">

Onye mwakpo nwere ike ile ihe ị na-eme ma ọ bụ gbanwee Azụmahia na-enweghị mbinye aka. Nchedo ya bụ ihuenyo ngwaọrụ: lelee ego na onye nnata n'ebe ahụ, n'ihi na ngwaọrụ ahụ na-enyocha ma na-abịanye aka n'onwe ya.

</FaqItem>

<FaqItem q="Why can't the hardware wallet do everything?">

Proof ndị e chebere echebe chọrọ ebe nchekwa na ike kọmputa karịa nke ngwaọrụ mbinye aka nwere. Ime proof achọghị ikike nzuzo, ya mere e-akpa ego ibe ya na-arụ ya, ngwaọrụ ahụ na-abịanye aka naanị.

</FaqItem>

<FaqItem q="Do I need to do anything about the Ledger app change?">

Ọ bụrụ na i jiri ngwa ochie Zondax "Zcash Shielded", Ledger kwuru na ọ ga-akwụsị inye ya na November 5, 2026, ma dụọ ọdụ ka e bufee ego tupu ụbọchị ahụ. Ledger Wallet Desktop na-akwado naanị Ironwood ZEC, ya mere lelee ibe nkwado Ledger tupu ịkwaga ego Sapling ma ọ bụ Orchard.

</FaqItem>

## Ihe enyemaka

- [Keystone: ntuziaka ịkwaga Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: otu esi eji nguzozi ZEC nkeonwe gị na Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Ụzọ ga-aga n'ihu maka Ledger na Zcash (forum)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: e-akpa ego na ọba akwụkwọ emelitere (forum)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito ngwa ikike hardware wallet (forum)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Ibe ndị metụtara ya

- [Igodo ilele](/zcash-tech/viewing-keys) - ihe viewing key nwere ike na enweghị ike ime
- [Ironwood](/zcash-tech/ironwood) - pool nke nnabata ya gbanwere nkwado hardware wallet
- [Halo](/zcash-tech/halo) - usoro proof dị n'azụ Orchard na Ironwood
- [Zcash Ịmekọrịta e-akpa ego](/zcash-tech/zcash-wallet-syncing) - otu e-akpa ego ibe ya si achọta note gị
