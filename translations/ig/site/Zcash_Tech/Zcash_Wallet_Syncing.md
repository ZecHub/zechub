<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Peeji"/>
</a>

# Zcash Mmekọrịta e-akpa ego

> Mmekọrịta bụ otu e-akpa ego si achọta ego nke e chebere echebe (shielded) nke ya. Ọ na-ewe oge n'ihi na Zcash enweghị ike ikwe ka sava chọọ ya, ya mere e-akpa ego ọ bụla ga-arụrịrị ụfọdụ ọrụ ahụ n'onwe ya.

## Na nkenke

- Sava enweghị ike ịchọpụta ego nke e chebere echebe otú o nwere ike isi mee maka Bitcoin, n'ihi na Azụmahia e chebere echebe na-ezochi nkọwa ha.
- E-akpa ego dị mfe na-ebudata obere block ndị kọmpat site na sava dịka lightwalletd, jirizie igodo ha mepee data dị mkpa n'ime ngwaọrụ ahụ.
- Imepe na nhazi block ndị ahụ na-ewe oge, ya mere e-akpa ego na-eji ụzọ ndị dị ngwa iji mee ka ị nwee ike imefu ngwa ngwa.
- Ọtụtụ n'ime ụzọ ndị a na-eji ebe nchekwa ma ọ bụ ike nhazi karịa iji nweta ọsọ.

## Ihe mere mmekọrịta ji sie ike

Zcash na-eji proof nke zero-knowledge (zero-knowledge proofs) ezobe nkọwa Azụmahia n'aka ndị na-abụghị akụkụ ya. Chee echiche banyere chain ahụ dị ka nnukwu ụlọ nnata ozi jupụtara n'igbe akpọchiri. N'ihe metụtara mkpụrụ ego Oha, onye na-elekọta ya nwere ike ịgụ aha ndị e dere n'igbe ma gwa gị nke bụ nke gị. Ma na Zcash, aha ndị ahụ zoro ezo, ya mere e-akpa ego gị ga-eji igodo ya nwalee imeghe igbe ndị ahụ nwayọọ nwayọọ n'onwe ya.

E-akpa ego dị mfe anaghị echekwa blockchain niile. Ọ na-adabere na sava, ma sava ahụ enweghị ike ịhụ nkọwa Azụmahia, ya mere ọ nweghị ike ịza ajụjụ …ego ole ka m nwere?…. Zcash na-edozi nke a site n'ikewa ọrụ ahụ:

1. **Block kọmpat.** Sava dịka lightwalletd na-ewe data site na full node ma debe naanị ihe e-akpa ego chọrọ iji mata Azụmahia nke ya. Block kọmpat ndị a pere mpe nke ukwuu karịa full block.
2. **Imepe data n'ime ngwaọrụ.** E-akpa ego na-ebudata block kọmpat ndị ahụ ma jiri igodo nke ya nwaa imepe output nke ọ bụla nke e chebere echebe. Ndị meghere bụ Kwụọ ụhwọ ya. Nke a bụ ịnwale imepe data (trial decryption).
3. **Idebe ndekọ n'ime ngwaọrụ.** Iji mefu note, e-akpa ego na-echekwa witness, proof na-egosi na note ahụ dị n'ime commitment tree. Idebe witness ka ọ dị ọhụrụ so n'ọrụ mmekọrịta ahụ.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Osisi Merkle: a na-hash Azụmahia asatọ n'otu n'otu, e mesịzie jikọta ha abụọ abụọ, ruo mgbe e nwetara root hash naanị ya" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Ọbụna nhazi block kọmpat na-ewe oge, karịsịa mgbe block nwere ọtụtụ Azụmahia. Ụzọ ọ bụla dị n'okpuru bụ ụzọ dị iche iche isi belata oge nchere ahụ. Lee [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) maka akụkụ sava.

## Nlele ngwa ngwa nke ụzọ dị iche iche

| Ụzọ | Isi echiche | Ebe ọ pụtara | Ọnọdụ |
|---|---|---|---|
| Nyocha na-abụghị n'usoro na imefu tupu mmekọrịta agwụ | Buru ụzọ nyochaa akụkụ ndị nwere ike ịnwe note a pụrụ imefu | Zcash Android SDK (atụmatụ na-adịghị akwụsi ike), Zingo's [Pepper Sync](/zcash-tech/pepper-sync) | E bipụtala Pepper Sync; atụmatụ SDK ka nọ na mmepe dịka README ya si kwuo |
| Slipstream | Ibudata block n'otu oge, commitment tree dị warara na idebe data ka ọ dị njikere tupu oge eruo | Znewco, ụlọ ọrụ mepụtara Zodl, bipụtara ya (AGPL-3.0) | E bipụtala ya; ndị mepụtara ya n'onwe ha nyere nsonaazụ ule ọsọ |
| Warp Sync | Imegharị trial decryption, ime ka mmelite witness dị ọnụ ala, na nzacha spam n'akụkụ sava | Ywallet, na Zkool (…Warp Sync 2…) | Ywallet anaghịzi enweta mmezi; nkwupụta Zkool bụ nke ha n'onwe ha |
| Blaze Sync | Iji block ọhụrụ malite nyocha azụ, ma mee usoro mmekọrịta ahụ n'otu oge | Zecwallet | Nke mere n'oge gara aga: onye na-elekọta ya kwụsịrị ọrụ ya na 2022 |
| DAGSync | Soro chain nke mmefu site na note ndị a ma ama ruo note ndị a na-emefubeghị ugbu a | Atụmatụ Jack Grigg (str4d), Julaị 2022 | Atụmatụ; ekwenyeghị na e tinyela ya n'ọrụ |
| Nweta data n'amaghị ama | Nweta naanị data nke gị ma zoo ihe ị rịọrọ | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Nnyocha |

## Imefu tupu mmekọrịta agwụ na nyocha na-abụghị n'usoro

Imefu tupu mmekọrịta agwụ na-eme ka ị nwee ike imefu ego obere oge ka ị mepechara e-akpa ego, n'ebughị ụzọ chere ka mmekọrịta zuru ezu. Ọ na-arụ ọrụ site n'ịtụle block n'usoro na-abụghị nke nkịtị. Kama ịhazi chain site na nke kacha ochie ruo nke kacha ọhụrụ, e-akpa ego na-enyocha ọtụtụ akụkụ, na-achọkarị Azụmahia ndị ọhụrụ mgbe a ka na-ebudata block ochie. Ọ bụrụ na ọ chọta note ọhụrụ nke a na-emefubeghị, note ahụ ga-adị njikere imefu ozugbo. Ihe a na-akwụ maka ya bụ ntakịrị ebe nchekwa na ike nhazi ọzọ.

README nke Zcash Android SDK depụtara algọridim …Spend-before-Sync… n'etiti atụmatụ ya na-adịghị akwụsi ike, kwuo na onye nhazi block kọmpat ya na-ahazi block sitere na sava lightwalletd n'usoro na-abụghị nke nkịtị, ma kwuo na atụmatụ ahụ ka nọ na mmepe. Otu README ahụ nwere ọkwa na nkwado agwụla, na-akpọ ụdị 4.0.0 dịka mwepụta ikpeazụ SDK ahụ, ya mere lelee SDK nke e-akpa ego gị na-eji.

Zingo's [Pepper Sync](/zcash-tech/pepper-sync) bụ mmejuputa echiche a e bipụtara. Crate ya na-enye akụkụ block ọ bụla ọkwa mkpa ma buru ụzọ nyochaa nke kacha mkpa, a pụkwara ịkwụsị ya ma maliteghachi.

## Slipstream

Slipstream bụ ngwa mmekọrịta mepere emepe maka e-akpa ego dị mfe nke Zcash, e ji Rust dee ya, Znewco, Inc. (Zcash Open Development Lab) na-elekọtakwa ya n'okpuru nzukọ zodl-inc na GitHub. Ọ na-ahapụ cryptography na mgbagha e-akpa ego ka dị n'aka crate librustzcash a na-agbanwebeghị, ma na-ahụ maka ịhazi usoro ọrụ: ibudata block n'otu oge, commitment tree dị warara, idebe data ka ọ dị njikere tupu oge eruo, ịgbaso ọnụ chain ugbu a, na iwu njem data nke Tor. README ya kwuru na ọ na-emepụta otu database e-akpa ego ahụ ụzọ ntụaka si emepụta.

README ahụ nwere nsonaazụ ule ọsọ sitere n'otu e-akpa ego n'ekwentị na kọmputa anọ. Maka MacBook Pro nwere mgbawa M4, ọ kọrọ na mmekọrịta were ihe dị ka sekọnd 20 ma e jiri ya tụnyere nkeji 22 na sekọnd 30 maka SDK ntụaka; na iPad 2016, ọ were nkeji 4 na sekọnd 43 ma e jiri ya tụnyere awa 1 na nkeji 4. Ihe ndị a bụ nha nke ọrụ ahụ n'onwe ya, ọ bụghị ule ndị ọzọ nweere onwe ha mere, ha na-adaberekwa na e-akpa ego na ngwaọrụ a na-eji. Ikikere ọrụ ahụ bụ AGPL-3.0-only, ma e nwekwara ikikere azụmahịa.

N'akụkụ ọzọ, Akwụkwọ Akụkọ ZecHub nke June 25, 2026 kọrọ na Zodl 3.6.0 na-emekọrịta e-akpa ego ọhụrụ site n'ọnụ chain dị ugbu a ma na-ahapụ nyocha na-adịghị mkpa.

## Warp Sync

Warp bụ ngwa mmekọrịta nke Hanh, onye mmepụta Ywallet, mepụtara. E kwupụtara na ọ dị maka nnwale mbụ na Zcash Community Forum na September 6, 2024, iji dochie ngwa dị na Ywallet. Dị ka ozi ndị ahụ si kwuo, o megharịrị trial decryption, kwụsị izipu na hash commitment note spam naanị iji melite witness, ma jiri nzacha spam n'akụkụ sava tụfuo Azụmahia nwere output karịrị 32. Ọ na-ekewakwa akụkụ block ndị dị arọ gaa n'akụkụ nta.

N'ule onye dere ya mere n'onwe ya, ọ mekọrịta e-akpa ego malite na mgbe Sapling malitere n'ihe dị ka nkeji 5 na Mac Air M1 nwere sava dị n'ime, ma e jiri ya tụnyere awa 1 na nkeji 26 n'enweghị nzacha spam. Onye ọrụ forum kọrọ na o were ihe dị ka nkeji 8 na Intel i7 nwere sava dịpụrụ adịpụ. Nzacha ahụ tụfuru Azụmahia 7 n'ụzọ na-ezighi ezi n'ule ahụ, nke na-egosi ihe a na-atụfu mgbe a na-eji nzacha. Nọmba ndị a sitere n'aka onye mmepụta na otu onye ọrụ, ọ bụghị ule ọsọ nweere onwe ya. Lee [forum thread](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) na [Warp Sync](https://ywallet.app/warp/).

> Ywallet anaghịzi enweta mmezi, a gaghị emelitekwa ya maka Ironwood, ya mere ọ bụghị e-akpa ego a ga-etinye taa. Onye nọchiri ya bụ Zkool, nke kọwara onwe ya dịka onye nọchiri Ywallet ma kwuo na ọ na-eji …Warp Sync 2… emekọrịta. Nkwupụta ọsọ ahụ bụ nke ndị mmepe ya n'onwe ha.

## Blaze Sync

Ndị otu Zecwallet mepụtara Blaze Sync; ọ na-enyocha blockchain azụ, malite na block kacha ọhụrụ. Nke a na-eme ka e-akpa ego chọta note ndị e mefuru tupu note ndị a natara, ma mee ka note ndị a na-emefubeghị dịrị njikere n'ebughị ụzọ chere mmekọrịta zuru ezu. Ọ kewakwara usoro mmekọrịta (ibudata block, trial decryption na imelite witness) ma mee ha n'otu oge, nke chọrọ ebe nchekwa na CPU karịa iji nweta ọsọ. Nke a bụ ihe mere n'oge gara aga: na Mee 2022, onye na-elekọta Zecwallet kwupụtara na ọ na-ahapụ ọrụ ya ma kwuo na a ga-akwụsị mmepe e-akpa ego ahụ n'ime ọnwa isii sochirinụ ma ọ bụrụ na otu ọhụrụ ebiliteghị ([forum thread](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). N'ime June 2022, otu obodo mepụtara fork n'okpuru nzukọ zingolabs.

## DAGSync

DAGSync bụ algọridim mmekọrịta e-akpa ego Jack Grigg (str4d) tụpụtara na July 20, 2022. Azụmahia e-akpa ego na-etolite eserese na-enweghị okirikiri nke nwere ntụziaka (DAG): ego na-esi na Azụmahia mmalite gafee mmefu ruo note ndị a na-emefubeghị. Kama inyocha chain n'usoro kwụ ọtọ, DAGSync na-eso chain mmefu ahụ site na note ndị a ma ama ruo note ndị e-akpa ego na-emefubeghị ugbu a, jiri imepe data ezubere iche. Ebumnuche ya bụ ime ka e nwee obere ego a pụrụ imefu ngwa ngwa, ma dozie ego niile mgbe e mesịrị. Mgbe e bipụtara ya, post ahụ kwuru na ndị otu bụ isi nke ECC nọ na-arụ ọrụ imejuputa ya n'ime crate Zcash Rust. Post ahụ ekwughị ma etinyela ya n'ọrụ, ibe a enweghịkwa ike ịchọpụta nke ahụ. Lee [original post](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Eserese na-enweghị okirikiri nke nwere ntụziaka, nwere node ise, a ruo e, ebe akụ na-aga n'ihu naanị, ha anaghị alaghachi na node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Ngọngọ nke sekọnd 25 ọ̀ na-eme ka mmekọrịta jiri nwayọọ?

NU7 belatara oge e zubere maka block site na sekọnd 75 ruo 25, ya mere e-akpa ego na-ahụ block ji okpukpu atọ. Nnwale ọsọ obodo bipụtara maka atụmatụ sekọnd 25 tụrụ oge nyocha na Swift SDK nke Zodl (v0.18.1-beta) n'ihe atụ iPhone 17, jiri lightwalletd e mere ka ọ yie nke bụ́ isi netwọk nke nwere Azụmahia mainnet n'ezie. Mgbe ọnụọgụ omume Orchard bụ otu, ime ka ọnụọgụ block mụbaa okpukpu atọ gbakwunyere ihe dị ka millisekọnd 18 (ihe dị ka 2%) na oge nyocha, onye dere ya wee kwubie na ọnụ ọrụ nyocha na-adabere n'ọnụọgụ omume, ọ bụghị ọnụọgụ block. Onye dere ya sokwa dee atụmatụ ahụ, nwalee ya n'ihe atụ ma ọ bụghị ngwaọrụ n'ezie, ọ tụghịkwa oge nbudata, ya mere were nke a dịka nsonaazụ nwere oke ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Ihe karịrị ime nyocha ngwa ngwa

Ime nyocha ngwa ngwa ka pụtara na e-akpa ego na-emetụ ọtụtụ data aka. E nwere ụzọ ọrụ abụọ na-anwa izere nke ahụ.

- **Nweta data n'amaghị ama.** Zcash Foundation amụla [Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) iji chọpụta ma ọ ga-edozi nsogbu arụmọrụ ọhụrụ na-emetụta ndị ọrụ e-akpa ego. [Private information retrieval](/zcash-tech/private-information-retrieval) na-eme ka e-akpa ego nweta ihe na-enweghị ka sava mara ihe ọ bụ.
- **Ịbufe nkọwa Kwụọ ụhwọ pụọ na chain.** [Project Tachyon](/zcash-tech/project-tachyon) bụ atụmatụ ịkwụsị iji blockchain eziga nzuzo Kwụọ ụhwọ, ka e-akpa ego ghara ịchọ trial decryption ma ọlị. Ọ ka arụ ọrụ.

Post Zcash Security gbasara [scalable private messaging](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) na-akọwa otu nsogbu ahụ. Ụfọdụ e-akpa ego na-ebudata data memo niile ma e wezụga nke Adreesị akpa ego nwere, nke na-eme ka Nzuzo ka mma ma na-eri akụrụngwa ọzọ.

## Mmejọ a na-emekarị

- **Iche na sava maara ego ole i nwere.** Ọ na-enye naanị block kọmpat. E-akpa ego gị na-eji igodo nke gị mepee ma kọwaa ha n'ime ngwaọrụ gị.
- **Ịkwụsị mmekọrịta ngwa ngwa.** Ụfọdụ ụzọ na-eme ka ego ndị e nwetara ọhụrụ nke a pụrụ imefu dịrị njikere tupu mmekọrịta agwụ, ma akụkọ ochie na note ka nwere ike ịdị na nhazi.
- **Iji mmekọrịta Zcash tụnyere mmekọrịta chain Oha.** Ụzọ dị nwayọọ nwere ike ịbụ ihe a ga-akwụ iji chekwaa Nzuzo. E-akpa ego na-arụ ọrụ sava mkpụrụ ego ọha ga-arụ site n'ịgụ akaụntụ gị n'ihu ọha.

## Ajụjụ a na-ajụkarị

<FaqItem q="Gịnị mere mmekọrịta e-akpa ego m ji ewe ogologo oge?">

E-akpa ego ga-eji aka ya nwaa imepe output ndị e chebere echebe, ọrụ ahụ na-adaberekwa n'ogo chain, ọ bụghị ọnụọgụ Kwụọ ụhwọ ị natara. E-akpa ego a na-emechiri ogologo oge nwere ọtụtụ ihe ọ ga-enyocha.

</FaqItem>

<FaqItem q="Sava ọ̀ na-amụta ego ole m nwere mgbe m na-emekọrịta?">

Mba. Sava na-eziga block kọmpat, ọ naghị ahụkwa output ndị na-emeghe maka gị. Ihe sava e-akpa ego dị mfe ka nwere ike ịhụ ka akọwara na peeji [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Enwere m ike imefu tupu mmekọrịta agwụ?">

Ee, n'ime e-akpa ego ndị na-enyocha n'usoro na-abụghị nke nkịtị, maka note e-akpa ego ahụ chọtarala. Akụkọ ochie ka nwere ike na-ebudata.

</FaqItem>

<FaqItem q="Mmekọrịta ọ̀ ga-adị ngwa ngwa n'ọdịnihu?">

Otu dị iche iche na-arụ ọrụ na ya, ụfọdụ na-ebipụta nsonaazụ ule ọsọ, mana ọnụọgụ ndị ahụ sitere n'aka ọrụ ndị ahụ n'onwe ha. Ụzọ ndị na-ezere nyocha kpamkpam, dịka inweta data n'amaghị ama na Tachyon, bụ ọrụ nnyocha ma ọ bụ atụmatụ, ha arụbeghịkwa ọrụ.

</FaqItem>

## Ibe ndị metụtara ya

- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - akụrụngwa lightwalletd e-akpa ego dị mfe na-adabere na ya
- [Viewing Keys](/zcash-tech/viewing-keys) - igodo e-akpa ego na-eji achọpụta ma mepee note nke ya
- [Pepper Sync](/zcash-tech/pepper-sync) - ngwa mmekọrịta nke Zingo, nwere nyocha na-abụghị n'usoro
- [Private Information Retrieval](/zcash-tech/private-information-retrieval) - inweta data n'ekpugheghị ihe ị rịọrọ
- [Project Tachyon](/zcash-tech/project-tachyon) - atụmatụ iwepụ trial decryption
- [FROST](/zcash-tech/frost) - ikike ịbanye aka n'ịbịanye aka nke ekesara maka ZEC e chebere echebe

## Akụrụngwa

- [Slipstream na GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: E-akpa ego Zcash maara eserese](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Oblivious Message Retrieval](https://zfnd.org/oblivious-message-retrieval/)
- [Ego nzuzo nwere ike ito eto chọrọ ozi nzuzo nwere ike ito eto](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
