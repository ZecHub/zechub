<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Peeji"/>
</a>

# Zcash Mmekọrịta e-akpa ego (Wallet Syncing)

> Mmekọrịta bụ otu e-akpa ego si achọta ego nke e chebere echebe nke ya. Ọ na-ewe oge n'ihi na Zcash enweghị ike ikwe ka sava chọọ ya, ya mere e-akpa ego ọ bụla ga-arụrịrị ụfọdụ ọrụ ahụ n'onwe ya.

## TL;DR

- Sava enweghị ike ịchọpụta ego fọdụrụ nke e chebere echebe otú ọ pụrụ isi mee ya maka Bitcoin, n'ihi na Azụmahia nke e chebere echebe na-ezo nkọwa ha.
- E-akpa ego dị mfe na-ebudata obere block kọmpat site na sava dịka lightwalletd ma jiri igodo ha mepee data dị mkpa n'ime ngwaọrụ ha.
- Imepe na nhazi block ndị ahụ na-ewe oge, ya mere e-akpa ego na-eji ụzọ dị ngwa iji mee ka unu nwee ike imefu ego ngwa ngwa.
- Ọtụtụ n'ime ụzọ ndị a na-agbanwe ebe nchekwa ma ọ bụ ike nhazi ọzọ maka ọsọ.

## Ihe mere mmekọrịta ji sie ike

Zcash na-eji proof nke zero-knowledge ezobe nkọwa Azụmahia n'aka ndị si n'èzí. Chee echiche banyere chain ahụ dịka nnukwu ụlọ ozi jupụtara na igbe akpọchiri akpọchi. Maka mkpụrụ ego Oha, onye ọrụ nwere ike ịgụ akara ma gwa unu igbe ndị bụ nke unu. Maka Zcash, akara ndị ahụ ezoro ezo, ya mere e-akpa ego unu ga-eji igodo ya nwalee igbe ndị ahụ n'onwe ya nwayọ.

E-akpa ego dị mfe anaghị echekwa blockchain zuru ezu. Ọ na-adabere na sava, mana sava ahụ enweghị ike ịhụ nkọwa Azụmahia, ya mere ọ nweghị ike ịza …ego ole ka m nwere?…. Zcash na-edozi nke a site n'ikewa ọrụ ahụ:

1. **Block kọmpat.** Sava dịka lightwalletd na-ewere data sitere na full node ma debe naanị ihe e-akpa ego chọrọ iji mata Azụmahia ya. Block kọmpat ndị a pere mpe nke ukwuu karịa block zuru ezu.
2. **Imepe data n'ime ngwaọrụ.** E-akpa ego na-ebudata block kọmpat ma jiri igodo nke ya nwaa imepe output nke e chebere echebe ọ bụla. Ndị meghere bụ Kwụọ ụhwọ ya. Nke a bụ imepe data site n'ịnwale.
3. **Idebe ndekọ n'ime ngwaọrụ.** Iji mefu note, e-akpa ego na-echekwa witness, proof na note ahụ dị n'ime commitment tree. Idebe witness ka ọ dị ọhụrụ bụ akụkụ nke ọrụ mmekọrịta.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Osisi Merkle: a na-eme hash nke Azụmahia asatọ n'otu n'otu, emesịa abụọ abụọ, ruo mgbe ha ruru otu root hash" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Ọbụna block kọmpat na-ewe oge ịhazi, karịsịa mgbe block nwere ọtụtụ Azụmahia. Ụzọ ọ bụla dị n'okpuru bụ ụzọ dị iche iche isi belata oge ichere ahụ. Lee [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) maka akụkụ sava.

## Ụzọ dị iche iche n'otu nlele

| Ụzọ | Echiche bụ isi | Ebe ọ pụtara | Ọnọdụ |
|---|---|---|---|
| Nyocha na-abụghị nke ahịrị kwụ ọtọ na imefu tupu mmekọrịta | Buru ụzọ nyochaa akụkụ ndị nwere ike ịnwe note a pụrụ imefu | Zcash Android SDK (atụmatụ na-akwụsighị ike), Zingo's [Pepper Sync](/zcash-tech/pepper-sync) | E bipụtala Pepper Sync; atụmatụ SDK ahụ ka nọ na mmepe dịka README ya siri kwuo |
| Slipstream | Ibudata block n'otu oge, commitment tree nke na-adịghị juputara na nchekwa na-eme n'azụ | Znewco bipụtara ya, ụlọ ọrụ dị n'azụ Zodl (AGPL-3.0) | E bipụtara ya; ọnụ ọgụgụ arụmọrụ bụ nke ndị mepụtara ya kwuru |
| Warp Sync | Emegharịrị imepe data site n'ịnwale, ime mmelite witness dị ọnụ ala, na nzacha spam n'akụkụ sava | Ywallet, na Zkool (…Warp Sync 2…) | Ywallet anaghịzi enweta mmezi; nkwupụta Zkool bụ nke ha |
| Blaze Sync | Nyochaa site na block kacha ọhụrụ gaa azụ, ma mee usoro mmekọrịta n'otu oge | Zecwallet | Nke akụkọ gara aga: onye na-elekọta ya kwụsịrị ọrụ ahụ na 2022 |
| DAGSync | Soro chain nke imefu site na note ndị a maara ruo note ndị a na-emefubeghị ugbu a | Atụmatụ Jack Grigg (str4d), Julaị 2022 | Atụmatụ; ekwenyeghị na e tinyela ya n'ọrụ |
| Nweta data n'amaghị ama | Nweta naanị data nke gị ma zoo ihe ị rịọrọ | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Nnyocha |

## Imefu tupu mmekọrịta na nyocha na-abụghị nke ahịrị kwụ ọtọ

Imefu tupu mmekọrịta na-eme ka unu nwee ike imefu ego obere oge ka unu mepechara e-akpa ego, n'ebughị ụzọ chere ka mmekọrịta zuru ezu gwụ. Ọ na-arụ ọrụ site n'ịgụnye block n'usoro na-abụghị nke ahịrị kwụ ọtọ. Kama ịhazi chain ahụ site na nke ochie ruo nke ọhụrụ, e-akpa ego na-enyocha ọtụtụ akụkụ, na-achọkarị Azụmahia ndị ọhụrụ ebe block ochie ka na-ebudata. Ọ bụrụ na ọ chọta note ọhụrụ a na-emefubeghị, a pụrụ imefu note ahụ ozugbo. Ihe a na-akwụ bụ ntakịrị ebe nchekwa na ike nhazi ọzọ.

README Zcash Android SDK depụtara algọridim …Spend-before-Sync… n'okpuru atụmatụ ya na-akwụsighị ike, kwuo na onye nhazi block kọmpat ya na-ahazi block sitere na sava lightwalletd n'usoro na-abụghị nke ahịrị kwụ ọtọ, ma kwuo na atụmatụ ahụ ka nọ na mmepe. Otu README ahụ nwekwara ọkwa njedebe nkwado nke kpọrọ ụdị 4.0.0 dịka mwepụta ikpeazụ SDK ahụ, ya mere lelee SDK e-akpa ego unu na-eji.

Zingo's [Pepper Sync](/zcash-tech/pepper-sync) bụ mmejuputa echiche a e bipụtara. Ngwugwu ya na-enye akụkụ block ọ bụla ọkwa mkpa ma buru ụzọ nyochaa nke kacha mkpa, a pụkwara ịkwụsị ya ma malitegharịa.

## Slipstream

Slipstream bụ injin mmekọrịta nwere isi mmalite mepere emepe maka e-akpa ego dị mfe Zcash, e dere ya na Rust, Znewco, Inc. (Zcash Open Development Lab) na-elekọtakwa ya n'okpuru nzukọ zodl-inc na GitHub. Ọ na-ahapụ ihe gbasara cryptography na mgbagha e-akpa ego n'aka ngwugwu librustzcash a na-agbanwebeghị, ma na-ahazi ihe ndị ọzọ: ibudata block n'otu oge, commitment tree na-adịghị juputara na nchekwa nke na-eme n'azụ, iso isi chain, na iwu njem data Tor. README ya kwuru na ọ na-emepụta otu nchekwa data e-akpa ego ahụ dị ka ụzọ ntụaka.

README ahụ nwere ọnụọgụ arụmọrụ sitere n'otu e-akpa ego n'ime ngwaọrụ anọ. Na MacBook Pro nwere mgbawa M4, ọ na-akọ na mmekọrịta were ihe dịka sekọnd 20 ma e jiri ya tụnyere nkeji 22 na sekọnd 30 maka SDK ntụaka; na iPad 2016, ọ were nkeji 4 na sekọnd 43 ma e jiri ya tụnyere elekere 1 na nkeji 4. Ndị a bụ nha nke ọrụ ahụ n'onwe ya, ọ bụghị nnwale onwe ha, ha na-adaberekwa na e-akpa ego na ngwaọrụ. Ikikere ọrụ ahụ bụ AGPL-3.0-only, a na-enwetakwa ikikere azụmahịa.

N'akụkụ ọzọ, Akwụkwọ Akụkọ ZecHub nke June 25, 2026 kọrọ na Zodl 3.6.0 na-emekọrịta e-akpa ego ọhụrụ site n'isi chain dị ugbu a ma na-amafe nyocha na-adịghị mkpa.

## Warp Sync

Warp bụ injin mmekọrịta nke onye mmepụta Ywallet, Hanh, kwupụtara dị ka nnwale ohere mbụ na Zcash Community Forum na Septemba 6, 2024 iji dochie injin dị na Ywallet. Dịka ozi ndị ahụ siri kwuo, ọ megharịrị imepe data site n'ịnwale, kwụsị izipu na ime hash nke commitment spam note naanị iji melite witness, ma jiri nzacha spam n'akụkụ sava na-atụfu Azụmahia nwere output karịrị 32. Ọ na-ekewakwa akụkụ block dị arọ gaa na obere ngalaba.

N'ime nnwale onye dere ya, ọ mekọrịtara e-akpa ego site na mgbe Sapling malitere n'ihe dịka nkeji 5 na Mac Air M1 nwere sava dị n'ime, ma e jiri ya tụnyere elekere 1 na nkeji 26 n'enweghị nzacha spam. Onye ọrụ forum kọrọ ihe dịka nkeji 8 na Intel i7 nwere sava dịpụrụ adịpụ. Nzacha ahụ tụfuru Azụmahia 7 n'ụzọ na-ezighị ezi na nnwale ahụ, nke na-egosi ihe a na-atụfu mgbe a na-eji nzacha. Ọnụọgụ ndị a bụ nke onye mmepụta na onye ọrụ kwuru, ọ bụghị nsonaazụ nyocha onwe ya. Lee [eriri mkparịta ụka forum](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) na [Warp Sync](https://ywallet.app/warp/).

> Ywallet anaghịzi enweta mmezi, a gaghị emelitekwa ya maka Ironwood, ya mere ọ bụghị e-akpa ego a ga-etinye taa. Onye nọchiri ya bụ Zkool, nke kọwara onwe ya dịka onye nọchiri Ywallet ma kwuo na ọ na-emekọrịta site na …Warp Sync 2…. Nkwupụta ọsọ ahụ bụ nke ndị mmepe kwuru.

## Blaze Sync

Ndị otu Zecwallet mepụtara Blaze Sync; ọ na-enyocha blockchain azụ azụ, malite na block kacha ọhụrụ. Nke a na-eme ka e-akpa ego chọta note e mefuru tupu note ndị a natara ma mee ka note ndị a na-emefubeghị dịrị njikere iji tupu mmekọrịta zuru ezu agwụ. Ọ kewakwara usoro mmekọrịta (ibudata block, imepe data site n'ịnwale na imelite witness) ma mee ha n'otu oge, nke chọrọ ebe nchekwa na CPU karịa maka ọsọ. Nke a bụ akụkọ gara aga: na Mee 2022, onye na-elekọta Zecwallet kwupụtara na ọ na-ewepụ onwe ya n'ọrụ ahụ, kwuo na a ga-akwụsị e-akpa ego ahụ n'ime ọnwa isii sochirinụ ma ọ bụrụ na otu ọhụrụ apụtaghị ([eriri mkparịta ụka forum](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Ndị obodo wepụtara fork n'okpuru nzukọ zingolabs na June 2022.

## DAGSync

DAGSync bụ algọridim mmekọrịta e-akpa ego nke Jack Grigg (str4d) tụrụ aro na Julaị 20, 2022. Azụmahia e-akpa ego na-etolite eserese na-enweghị okirikiri nwere ntụziaka (DAG): ego na-aga site na Azụmahia isi mmalite gafee imefu ruo note ndị a na-emefubeghị. Kama inyocha chain n'usoro kwụ ọtọ, DAGSync na-eso chain imefu ahụ site na note ndị a maara ruo note ndị e-akpa ego ahụ na-emefubeghị ugbu a, site n'iji imepe data ezubere iche. Ebumnuche ya bụ inye obere ego fọdụrụ a pụrụ imefu ngwa ngwa, ma mechaa dozie ego fọdụrụ zuru ezu ma emechaa. Mgbe e bipụtara ya, ozi ahụ kwuru na ECC core team na-arụ ọrụ itinye ya n'ọrụ n'ime ngwugwu Zcash Rust. Ozi ahụ ekwughị ma e tinyela ya n'ọrụ, peeji a enweghịkwa ike ịchọpụta nke ahụ. Lee [ozi mbụ](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Eserese na-enweghị okirikiri nwere ntụziaka nke nwere node ise, a ruo e, ebe akụ na-atụ naanị n'ihu ma ghara ịlaghachi na node ọ bụla" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Block nke sekọnd 25 ọ na-eme ka mmekọrịta dị nwayọ?

NU7 belatara oge e zubere maka block site na sekọnd 75 ruo 25, ya mere e-akpa ego na-ahụ block ji okpukpu atọ karịa. Nnwale obodo e bipụtara maka atụmatụ sekọnd 25 tụrụ oge nyocha na Swift SDK Zodl (v0.18.1-beta) nke simulator iPhone 17, site n'iji lightwalletd e ji ṅomie nke nwere Azụmahia mainnet n'ezie. N'otu ọnụ ọgụgụ omume Orchard ahụ, ime ka ọnụ ọgụgụ block ji okpukpu atọ gbakwunyere ihe dịka milisekọnd 18 (ihe dịka 2%) na oge nyocha, onye dere ya kwubiri na ọnụ ahịa nyocha na-adabere n'ọnụ ọgụgụ omume karịa n'ọnụ ọgụgụ block. Onye dere ya so dee atụmatụ ahụ, nwalee na simulator ọ bụghị ngwaike n'ezie, ọ tụghịkwa oge nbudata, ya mere were ya dịka nsonaazụ nwere oke ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Ihe karịrị ime nyocha ngwa ngwa

Ime nyocha ngwa ngwa ka pụtara na e-akpa ego na-enyocha ọtụtụ data. Ụzọ nyocha abụọ na-anwa izere nke a.

- **Nweta data n'amaghị ama.** Zcash Foundation amụwo [Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) iji hụ ma ọ ga-edozi nsogbu arụmọrụ ọhụrụ na-emetụta ndị na-eji e-akpa ego. [Nweta ozi na nzuzo](/zcash-tech/private-information-retrieval) na-eme ka e-akpa ego nwee ike ibudata ihe n'enweghị sava ịmara nke ọ bụ.
- **Ịwepụ nkọwa Kwụọ ụhwọ na chain.** [Project Tachyon](/zcash-tech/project-tachyon) bụ atụmatụ ịkwụsị iji blockchain zipu nzuzo Kwụọ ụhwọ, nke ga-eme ka e-akpa ego ghara ịdị mkpa imepe data site n'ịnwale. Ọ kabeghị arụ ọrụ.

Ozi Zcash Security banyere [ozi nzuzo nwere ike ịgbasawanye](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) na-akọwa otu nsogbu ahụ. Ụfọdụ e-akpa ego na-ebudatakwa data memo niile ma e wezụga nke Adreesị akpa ego nwere, nke na-eme ka Nzuzo dịkwuo mma ma na-eri akụrụngwa ọzọ.

## Mmejọ ndị a na-emekarị

- **Iche na sava maara ego fọdụrụ unu.** Ọ na-ebuga naanị block kọmpat. E-akpa ego unu na-eji igodo nke unu emepe ma kọwaa ha n'ime ngwaọrụ.
- **Ịkwụsị mmekọrịta n'oge.** Ụfọdụ ụzọ na-eme ka ego ọhụrụ a pụrụ imefu dịrị tupu mmekọrịta agwụ, mana akụkọ ochie na note ka nwere ike ịdị na-aga n'ihu.
- **Iji mmekọrịta Zcash tụnyere mmekọrịta chain Oha.** Ụzọ dị nwayọ karịa nwere ike ịbụ ọnụ ahịa ichekwa Nzuzo. E-akpa ego na-arụ ọrụ sava mkpụrụ ego ọha ga-arụ site n'ịgụ akaụntụ unu n'ihu ọha.

## Ajụjụ ndị a na-ajụkarị

<FaqItem q="Why does my wallet take so long to sync?">

E-akpa ego ga-anwa imepe output nke e chebere echebe n'onwe ya, ọrụ ahụ na-adaberekwa n'ogo chain, ọ bụghị n'ọnụọgụ Kwụọ ụhwọ unu natara. E-akpa ego emechiri ogologo oge nwere ọtụtụ ihe ọ ga-enwetaghachi.

</FaqItem>

<FaqItem q="Does the server learn my balance when I sync?">

Mba. Sava na-eziga block kọmpat, ọ naghị ahụ output ndị na-emeghe maka unu. Ihe sava e-akpa ego dị mfe ka nwere ike ịhụ dị na peeji [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Can I spend before the sync finishes?">

N'ime e-akpa ego na-enyocha n'usoro na-abụghị nke ahịrị kwụ ọtọ, ee, maka note e-akpa ego ahụ chọpụtala. Akụkọ ochie ka nwere ike ịdị na-ebudata.

</FaqItem>

<FaqItem q="Will syncing get faster?">

Ọtụtụ otu na-arụ ọrụ na ya, ụfọdụ na-ebipụtakwa ọnụọgụ arụmọrụ, mana ọnụọgụ ndị ahụ bụ nke ọrụ ndị ahụ kwuru. Ụzọ na-ezere nyocha kpamkpam, dịka inweta data n'amaghị ama na Tachyon, bụ nnyocha ma ọ bụ atụmatụ, ha anaghị arụ ọrụ ugbu a.

</FaqItem>

## Peeji ndị metụtara ya

- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - akụrụngwa lightwalletd e-akpa ego dị mfe na-adabere na ya
- [Viewing Keys](/zcash-tech/viewing-keys) - igodo e-akpa ego na-eji achọpụta ma mepee note nke ya
- [Pepper Sync](/zcash-tech/pepper-sync) - injin mmekọrịta Zingo, nwere nyocha na-abụghị nke ahịrị kwụ ọtọ
- [Nweta Ozi na Nzuzo](/zcash-tech/private-information-retrieval) - ibudata data n'ekpugheghị ihe unu rịọrọ
- [Project Tachyon](/zcash-tech/project-tachyon) - atụmatụ iwepụ imepe data site n'ịnwale
- [FROST](/zcash-tech/frost) - ikike ịbinye aka ekesara maka ZEC nke e chebere echebe

## Akụrụngwa

- [Slipstream na GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: E-akpa ego Zcash maara eserese](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Nweta Ozi n'Amaghị Ama](https://zfnd.org/oblivious-message-retrieval/)
- [Ego nzuzo nwere ike ịgbasawanye chọrọ ozi nzuzo nwere ike ịgbasawanye](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
