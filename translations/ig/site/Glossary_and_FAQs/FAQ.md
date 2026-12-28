# Ajụjụ A Na-ajụkarị

Ndepụta ajụjụ ndị a na-ajụkarị gbasara Zcash. Maka idozi nsogbu dị na client Zcash, biko lee [ntuziaka gọọmentị maka idozi nsogbu](https://zcash.readthedocs.io/en/latest/rtd_pages/troubleshooting_guide.html).

## Azịza ngwa ngwa

<FaqGlance items='[{"label":"Zụta ZEC","text":"N’ebe exchange, DEX ma ọ bụ nyiwe Mgbawe dị.","href":"#how-can-i-acquire-zcash"},{"label":"Nzuzo [privacy]","text":"Azụmahia [transaction] nke e chebere echebe [shielded] na-ezobe onye zitere ya, ego ole e zitere na onye natara ya.","href":"#is-zcash-really-private"},{"label":"zcashd","text":"Akwụsịla iji ya. Kama nke ahụ, mee Zebra, Zaino na Zallet.","href":"#zcashd-stopped-working-what-do-i-run-now"},{"label":"Ironwood","text":"Ọ na-arụ ọrụ kemgbe 28 Julaị 2026. Ego e chebere echebe nwere ike ịdị mkpa ịkwaga.","href":"#what-is-ironwood-and-do-i-need-to-do-anything"}]' />

## Ihe ndị bụ isi

<FaqItem q="Gịnị bụ Zcash?">

Zcash bụ ego dijitalụ nwere Azụmahia ngwa ngwa, nke nzuzo, na ugwo dị ala. Nzuzo bụ atụmatụ bụ isi nke Zcash. Ọ bụ ya butere ụzọ n’iji proof zero-knowledge ezobe Azụmahia niile.

E nwere ọtụtụ e-akpa ego maka ịkwụ ụgwọ ngwa ngwa, nke ekwentị, echekwara nke ọma, na nke nzuzo: [E-akpa ego](/using-zcash/wallets)

</FaqItem>

<FaqItem q="Kedu ka m ga-esi nweta Zcash?">

Ị nwere ike ịzụta ZEC na [exchange ndị Onye nlekota](/using-zcash/custodial-exchanges), [DEX](/using-zcash/dex), ma ọ bụ [nyiwe Mgbawe etiti](/using-zcash/centralized-swaps).

Ị nwekwara ike ịzụta Zcash n’aka onye ọzọ ozugbo ma ọ bụ nweta ya site n’ịgwụputa.

</FaqItem>

<FaqItem q="Kedu ihe dị iche n’etiti Zcash na ego dijitalụ ndị ọzọ?">

Zcash nwere Nzuzo ka ukwuu nke ukwuu karịa Bitcoin ma ọ bụ Ethereum. Ọ na-enye oge block dị ngwa (sekọnd 25 kemgbe e tinyere NU7 n’ọrụ na Nọvemba 2026, nke belatara site na sekọnd 75), ugwo dị ala, na mmelite oge niile.

Ndị ọrụ nwere ike ịhọrọ n’etiti Azụmahia **Oha [transparent]** ma ọ bụ **nke e chebere echebe**. Maka nkọwa ndị ọzọ, lee [Ecosystem E Chebere Echebe](https://electriccoin.co/blog/shielded-ecosystem).

</FaqItem>

<FaqItem q="Zcash ọ bụ n’ezie nke Nzuzo?">

**Ee.** Zcash na-ezobe data onye zitere, ego ole e zitere, na onye natara ya n’ime Azụmahia ndị e chebere echebe.

Zcash **anaghị**:

- Ezobe Azụmahia ndị nwere ọtụtụ mbinye aka (njikọta FROST ka na-echere)
- Chebe megide njikọ ya na Azụmahia Oha
- Zoo Adreesị IP

Gụkwuo: [Ecosystem E Chebere Echebe](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)

</FaqItem>

<FaqItem q="Kedu ka e si achị protocol Zcash?">

A na-achị protocol ahụ site na usoro **Atụmatụ Mmelite Zcash (ZIP)**. Onye ọ bụla nwere ike itinye ZIP nke mbụ. Ndị obodo na-arụrịta ụka gbasara ihe ndị e depụtara, ndị editọ ZIP na-anabatakwa ma ọ bụ jụ ha:

- [Daira Hopwood](https://twitter.com/feministPLT) (Electric Coin Company)
- [Deirdre Connolly](https://twitter.com/durumcrustulum) (Zcash Foundation)

A na-edekọ mkpebi n’ime nkọwa zuru ezu, a na-akwado ha na on-chain mgbe network nakweere ha.

</FaqItem>

## Izipu na ịnata

<FaqItem q="Ebee ka Azụmahia m dị?">

Buru ụzọ gụọ [ntuziaka anyị gbasara ndị na-enyocha block](/guides/blockchain-explorers). Mgbe ahụ lelee [Zcash Onye Na-enyocha Block](https://mainnet.zcashexplorer.app).

Ọ dịghị oge ngafe a kapịrị ọnụ nke nkeji 25 ma ọ bụ oge ngụ oge nkwụghachi ego na-eme n’onwe ya. Lelee ịdị elu ngafe nke e dekọrọ na e-akpa ego gị na ma e tinyere ụgwọ mbụ ahụ n’ime mining. Ọ bụrụ na ọ kubie ume tupu e tinye ya n’ime mining, akwụghị ya na on-chain; ngafe oge anaghị emepụta Azụmahia nkwụghachi ego. Kwe ka e-akpa ego gị mekọrịta tupu i soro ntuziaka ya maka ịnwale ọzọ. Lee [idozi nsogbu Azụmahia](/using-zcash/transactions#troubleshooting-stuck-transactions) na [ZIP 203](https://zips.z.cash/zip-0203).

**Ihe ndị a na-emekarị nwere ike ime ka Azụmahia ghara ịpụta:**

- Enweghị njikọ
- Ugwo Azụmahia dị ala nke ukwuu
- Network jupụtara n’ọrụ
- Ndenye Oha karịrị akarị (nha buru oke ibu)

**Ndụmọdụ iji mee ka o gaa nke ọma:**

- Jiri njikọ kwụsiri ike
- Kwụọ ugwo ọkọlọtọ (ma ọ bụ nke ka elu ma ọ bụrụ na ịchọrọ ka e buru ụzọ hazie ya)
- Chere ma nwaa ọzọ ma emechaa
- Jiri ndenye ole na ole ka Azụmahia ahụ ghara ibu nnukwu nha

</FaqItem>

## Ngwanrọ na mmelite

<FaqItem q="zcashd akwụsịla ịrụ ọrụ, gịnị ka m ga-arụ ugbu a?">

Akwụsịla iji zcashd. Version 6.20.0 kwụsịrị ọrụ n’onwe ya na block 3417100 na 18 Julaị 2026, ọ dịghịkwa mgbe ọ kwadoro Ironwood (NU6.3), ya mere, o nweghị version ọzọ a ga-emelite gaa na ya.

Kama nke ahụ, rụọ Z3 stack. Mmemme atọ na-ekewa ọrụ ahụ nke zcashd na-arụbu naanị ya:

- **[Zebra](/zcash-tech/zebra-full-node)** na-akwado chain ahụ
- **[Zaino](/zcash-tech/zaino)** na-edepụta ya ma na-eziga data e-akpa ego
- **[Zallet](/zcash-tech/zallet)** na-edebe ego gị

[Zakura](/zcash-tech/zakura-node) bụ full node ọzọ a pụrụ iji. Ọ na-arụkwa zcashd n’elu ya, nke na-enyere aka ma ọ bụrụ na ngwanrọ ndị ọzọ ka na-atụ anya interface ochie ahụ.

Malite na [ntuziaka maka ịkwaga](/guides/migration-guide-zcashd-to-zebrad-zallet).

</FaqItem>

<FaqItem q="Kedu ka m ga-esi bugharịa e-akpa ego zcashd m gaa na Zallet?">

Zallet na-ebuga `wallet.dat` dị adị, ya mere ị ga-edobe ego gị na Adreesị gị.

Buru ụzọ chekwaa ndabere nke `wallet.dat`, wee soro [ntuziaka maka ịkwaga](/guides/migration-guide-zcashd-to-zebrad-zallet). Debe ndabere ahụ ruo mgbe i kwadoro ego fọdụrụ na Zallet.

[Zalletntụaka ngwa ngwa](/using-zcash/zallet-quick-reference-guide) na-akọwa iwu ndị a na-eji kwa ụbọchị mgbe i kwagara.

</FaqItem>

<FaqItem q="Gịnị bụ Ironwood, ọ dịkwa m mkpa ime ihe ọ bụla?">

Ironwood bụ network upgrade NU6.3, nke na-arụ ọrụ na mainnet kemgbe block 3,428,143 na 28 Julaị 2026. Ọ na-agbakwunye pool e chebere echebe nke e wuru na circuit e meziri, ma mechie pool [Orchard](/using-zcash/shielded-pools) ochie, ka onye ọ bụla nwee ike ịchọpụta na e mepụtaghị ZEC n’ụzọ aghụghọ.

**Ọ bụrụ na ị nwere ego e chebere echebe, o nwere ike ịdị mkpa ka ị bugharịa ya.** Uru na-ahapụ Orchard naanị site na [turnstile](/zcash-tech/the-turnstile), e-akpa ego dị iche iche na-edozi ịkwaga ya n’oge na ụzọ dị iche iche. Jụọ onye na-enye e-akpa ego gị tupu i jiri aka gị bugharịa ihe ọ bụla.

Gụọ [Ironwood](/zcash-tech/ironwood) ka ị mata ihe gbanwere na ihe kpatara ya.

</FaqItem>

<FaqItem q="Kedu full node ka m kwesịrị ịrụ?">

**[Zebra](/zcash-tech/zebra-full-node)** bụ nnọchi kpọmkwem nke zcashd, ọ bụkwa node nke ntuziaka maka ịkwaga chere na ị ga-eji. Họrọ ya ma ọ bụrụ na i nweghị ihe mere ị ga-eji họrọ nke ọzọ.

**[Zakura](/zcash-tech/zakura-node)** bụ mmejuputa nke abụọ e mere maka ibu ọrụ buru ibu, nke na-emekọrịta ngwa ngwa ma nwee ike ibelata blocks n’ime ya. Họrọ ya ma ọ bụrụ na ihe ndị ahụ dị gị mkpa, ma ọ bụ ọ bụrụ na ị dabere na ngwanrọ ka na-ekwurịta okwu na zcashd.

Ha abụọ na-akwado otu chain, ya mere nke a bụ nhọrọ gbasara arụmọrụ, ọ bụghị nke consensus.

</FaqItem>

<FaqItem q="Ebee ka m ga-achọ okwu dị n’akwụkwọ ndekọ mwepụta?">

Lee [Zcash Ụlọ Ọbá Akwụkwọ](/glossary-and-faqs/zcash-library). Ọ na-akọwa ngwanrọ node na e-akpa ego, pool ndị e chebere echebe, na nọmba ZIP ndị a na-ahụkarị.

</FaqItem>

## Echiche na-ezighị ezi ole na ole a na-enwekarị

| Echiche na-ezighị ezi | Azịza ziri ezi |
| --- | --- |
| Zcash ọ bụ mkpụrụ ego nke otu etiti na-achị? | Mba. Nkwekọrịta ụghalaahịa na-egbochi Zcash Foundation ma ọ bụ ECC ime ihe megidere consensus ndị obodo. E gosila na Gọọmentị bụ decentralized (lee [Messari akụkọ](https://messari.io/report/decentralizing-zcash)). Ntuli aka ndị obodo, ZecHub, na Zcash Foundation A/V Club na-enye ohere ka ọtụtụ mmadụ sonye. |
| Zcash nwere ụzọ nzuzo e zoro ezo? | Mba. Ma Zcash ma ọ bụ ngwanrọ cryptographic ọ bụla anyị wuru enweghị ụzọ nzuzo e zoro ezo, ọ gaghịkwa enwe ya ma ọlị. |
| Otu ụlọ ọrụ ọ na-achị Zcash? | Nke ahụ ezighị ezi. Ọ bụ ezie na anyị na ụlọ ọrụ na-arụkọ ọrụ na nyocha, Zcash ka kwenyesiri ike na decentralized. Ọtụtụ òtù kwụụrụ onwe ha na-arụkọ ọrụ iji kwalite njide onwe onye na ikike Nzuzo. |
| Nzuzo Zcash dị ntakịrị ma e jiri ya tụnyere mkpụrụ ego Nzuzo ndị ọzọ | Mba. Nzuzo Monero/ụdị Grin na-adabere na ihe na-adọpụ uche (nke a pụrụ imeri). Zcash na-ezobe data Azụmahia niile e chebere echebe, nke mere na a pụghị ịmata ọdịiche dị n’etiti Azụmahia ọ bụla dị na pool. Lee [Nzuzo Hà Adịghị Ezu?](https://electriccoin.co/blog/not-private-enough-mixers-and-decoys-wont-protect-you-for-long/). |

**Emelitere ikpeazụ:** Ọktoba 2026
**Ị chọrọ inye aka?** [Dezie ibe a na GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/FAQ.md)
