<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# Zcash Ịmekọrịta e-akpa ego

> Imekọrịta bụ otu e-akpa ego si achọta ego nke ya nke e chebere echebe. Ọ na-ewe oge n'ihi na Zcash enweghị ike ikwe ka sava mee nchọta ahụ, ya mere e-akpa ego ọ bụla ga-arụrịrị ụfọdụ ọrụ ahụ n'onwe ya.

## Na nkenke

- Sava enweghị ike ịchọpụta nguzozi nke ego e chebere echebe dịka o nwere ike ime maka Bitcoin, n'ihi na azụmahịa ndị e chebere echebe na-ezo nkọwa ha.
- E-akpa ego dị mfe na-ebudata obere block kọmpat site na sava dịka lightwalletd ma jiri igodo ha mepee ma ghọta data dị mkpa n'ime ngwaọrụ ha.
- Imepe na ịhazi block ndị a na-ewe oge, ya mere e-akpa ego na-eji ụzọ ngwa ngwa ka i wee nwee ike imefu ego ngwa ngwa.
- Ọtụtụ n'ime ụzọ ndị a na-agbanwekwu ebe nchekwa ma ọ bụ ike nhazi maka ọsọ.

## Ihe mere imekọrịta ji sie ike

Zcash na-eji proof zero-knowledge iji zoo nkọwa azụmahịa n'aka ndị nọ n'èzí. Were chain ahụ dịka nnukwu ụlọ nnabata ozi jupụtara na igbe akpọchiri akpọchi. Site na mkpụrụ ego Oha, onye na-ahụ maka igbe ozi nwere ike ịgụ akara ma gwa gị igbe ndị bụ nke gị. Site na Zcash, a na-ezo akara ndị ahụ, ya mere e-akpa ego gị ga-eji igodo ya nwaa imepe igbe ndị ahụ nwayọ nwayọ n'onwe ya.

E-akpa ego dị mfe anaghị echekwa blockchain niile. Ọ na-adabere na sava, mana sava ahụ enweghị ike ịhụ nkọwa azụmahịa, ya mere ọ nweghị ike ịza … gịnị bụ nguzozi m? … Zcash na-edozi nke a site n'ịkekọrịta ọrụ ahụ:

1. **Block kọmpat.** Sava dịka lightwalletd na-ewe data n'aka full node ma debe naanị ihe e-akpa ego chọrọ iji mata azụmahịa ya. Block kọmpat ndị a pere mpe nke ukwuu karịa block zuru ezu.
2. **Imepe n'ime ngwaọrụ.** E-akpa ego na-ebudata block kọmpat ma jiri igodo nke ya nwaa imepe mmepụta ọ bụla nke e chebere echebe. Ndị nke mepere bụ ụgwọ ya. Nke a bụ ịnwale imeghe.
3. **Idobe ndekọ n'ime ngwaọrụ.** Iji mefuo note, e-akpa ego na-edobekwa witness, proof na note ahụ dị n'ime osisi commitment. Idobe witnesses ka ọhụrụ bụ akụkụ nke ọrụ mmekọrịta.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Osisi Merkle: a na-eme hash azụmahịa asatọ n'otu n'otu, emesịa abụọ abụọ, ruo hash mgbọrọgwụ otu" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Ọbụna block kọmpat na-ewe oge ịhazi, karịsịa mgbe block nwere ọtụtụ azụmahịa. Ụzọ ọ bụla dị n'okpuru bụ ụzọ dị iche isi belata oge ichere ahụ. Lee [Ọdụ Node E-akpa Ego Dị Mfe](/zcash-tech/lightwallet-nodes) maka akụkụ sava.

## Ụzọ dị iche iche n'otu nlele

| Ụzọ | Echiche bụ isi | Ebe ọ pụtara | Ọnọdụ |
|---|---|---|---|
| Nyocha na-esoghị usoro ahịrị na imefu tupu mmekọrịta | Buru ụzọ nyochaa akụkụ yikarịrị ka ha nwere note a pụrụ imefu | Zcash Android SDK (njirimara na-akwụsighị ike), Zingo's [Pepper Sync](/zcash-tech/pepper-sync) | E bipụtala Pepper Sync; njirimara SDK ka nọ na mmepe dịka README ya si kwuo |
| Slipstream | Ibudata block n'otu oge, osisi commitment dị ụkọ na ide data na nchekwa n'azụ | Znewco, ụlọ ọrụ na-arụ ọrụ n'azụ Zodl (AGPL-3.0), bipụtara ya | E bipụtara ya, ọrụ nha ọsọ bụ nke ha kọrọ |
| Warp Sync | Ịrụgharị nnwale imeghe, ime ka mmelite witness dị ọnụ ala na nzacha spam n'akụkụ sava | Ywallet, na Zkool (…Warp Sync 2…) | Akwụsịla mmezi Ywallet; nkwupụta Zkool bụ nke ha |
| Blaze Sync | Nyochaa azụ site na block kacha ọhụrụ ma mee usoro mmekọrịta n'otu oge | Zecwallet | Nke akụkọ ihe mere eme: onye na-elekọta ya kwụsịrị ọrụ na 2022 |
| DAGSync | Soro chain nke mmefu site na note ndị a maara ruo note ndị a na-emefubeghị ugbu a | Atụmatụ Jack Grigg (str4d), Julaị 2022 | Atụmatụ; ekwenyebeghị na e tinyela ya n'ọrụ |
| Nweta data n'amaghị ama | Nweta naanị data nke gị mgbe ị na-ezo ihe ị rịọrọ | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Nnyocha |

## Imefu tupu mmekọrịta na nyocha na-esoghị usoro ahịrị

Imefu tupu mmekọrịta na-eme ka i nwee ike imefu ego obere oge ka i meghere e-akpa ego, n'ebughị ụzọ chere ka mmekọrịta zuru ezu gwụ. Ọ na-arụ ọrụ site n'inyocha block n'usoro na-esoghị ahịrị. Kama ịhazi chain ahụ site na nke kacha ochie ruo nke kacha ọhụrụ, e-akpa ego na-enyocha akụkụ dị iche iche, na-achọkarị azụmahịa ndị ọhụrụ mgbe block ochie ka na-ebudata. Ọ bụrụ na ọ chọta note ọhụrụ a na-emefubeghị, note ahụ na-adị njikere imefu ozugbo. Ihe a na-akwụ bụ ntakịrị ebe nchekwa na ike nhazi karị.

README nke Zcash Android SDK depụtara algọridim …Spend-before-Sync… n'etiti njirimara ya na-akwụsighị ike, kwuo na nhazi block kọmpat ya na-edozi block sitere na sava lightwalletd n'usoro na-esoghị ahịrị, ma kwuo na njirimara ahụ ka nọ na mmepe. README ahụ nwekwara ọkwa njedebe nkwado nke kpọrọ ụdị 4.0.0 ntọhapụ ikpeazụ SDK ahụ, ya mere lelee SDK e-akpa ego gị na-eji.

Zingo's [Pepper Sync](/zcash-tech/pepper-sync) bụ mmejuputa echiche ahụ e bipụtara. Ngwungwu ya na-enye akụkụ block ọ bụla mkpa ma na-enyocha nke kacha mkpa mbụ, a pụkwara ịkwụsị ya ma malitegharịa.

## Slipstream

Slipstream bụ injin mmekọrịta nwere koodu mepere emepe maka e-akpa ego dị mfe nke Zcash, e ji Rust dee ya, Znewco, Inc. (Zcash Open Development Lab) na-elekọta ya n'okpuru nzukọ zodl-inc na GitHub. Ọ na-ahapụ cryptography na echiche e-akpa ego nye ngwungwu librustzcash na-agbanwebeghị, ma na-ahụ maka ịhazi ọrụ: ibudata block n'otu oge, osisi commitment dị ụkọ, ide data na nchekwa n'azụ, iso ọnụ chain na amụma njem Tor. README ya kwuru na ọ na-emepụta otu nchekwa data e-akpa ego ahụ dịka ụzọ ntụaka.

README ahụ nwere nha ọsọ sitere n'otu e-akpa ego n'elu ngwaọrụ anọ. Na MacBook Pro nwere mgbawa M4, ọ na-akọ na mmekọrịta were ihe dịka sekọnd 20 ma e jiri ya tụnyere nkeji 22 na sekọnd 30 maka SDK ntụaka; na iPad 2016, ọ were nkeji 4 na sekọnd 43 ma e jiri ya tụnyere elekere 1 na nkeji 4. Ndị a bụ nha ọrụ ahụ n'onwe ya, ọ bụghị ule ndị ọzọ mere, ha daberekwa na e-akpa ego na ngwaọrụ a na-eji. Ikikere ọrụ ahụ bụ AGPL-3.0-only, e nwekwara ikikere azụmahịa.

N'akụkụ nke ọzọ, Akwụkwọ Akụkọ ZecHub nke June 25, 2026 kọrọ na mmekọrịta Zodl 3.6.0 na-amalite e-akpa ego ọhụrụ site n'ọnụ chain dị ugbu a ma na-ahapụ nyocha na-adịghị mkpa.

## Warp Sync

Warp bụ injin mmekọrịta nke Hanh, onye mmepụta nke Ywallet, kwupụtara dị ka nnweta mmalite na Zcash Community Forum na September 6, 2024 iji dochie injin dị na Ywallet. Dịka ozi ndị ahụ si kwuo, ọ rụgharịrị nnwale imeghe, kwụsị iziga na ime hash commitment note spam naanị iji melite witnesses, ma jiri nzacha spam n'akụkụ sava nke na-atụfu azụmahịa nwere ihe karịrị mmepụta 32. Ọ na-ekewakwa akụkụ block ndị buru ibu gaa n'akụkụ nta.

N'ule onye dere ya n'onwe ya, ọ mekọrịtara e-akpa ego site na mgbe Sapling malitere n'ihe dịka nkeji 5 na Mac Air M1 nwere sava dị n'ime, ma e jiri ya tụnyere elekere 1 na nkeji 26 n'enweghị nzacha spam. Onye ọrụ forum kọrọ ihe dịka nkeji 8 na Intel i7 nwere sava dịpụrụ adịpụ. Nzacha ahụ tụfukwara azụmahịa 7 n'amaghị ama n'ule ahụ, nke na-egosi ihe a na-ahapụ n'azụ mgbe a na-enyocha. Nọmba ndị a bụ nke onye mmepụta na onye ọrụ kọrọ, ọ bụghị nha ọsọ nnwere onwe. Lee [eriri mkparịta ụka forum](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) na [Warp Sync](https://ywallet.app/warp/).

> Ywallet anaghịzi enweta mmezi, a gaghị emelitekwa ya maka Ironwood, ya mere ọ bụghị e-akpa ego a ga-etinye taa. Onye nọchiri ya bụ Zkool, nke kọwara onwe ya dịka onye nọchiri Ywallet ma kwuo na ọ na-arụ ọrụ na …Warp Sync 2…. Nkwupụta ọsọ ahụ bụ nke ndị mmepe ya.

## Blaze Sync

Ndị otu Zecwallet mepụtara Blaze Sync, nke na-enyocha blockchain azụ, malite na block kacha ọhụrụ. Nke a na-eme ka e-akpa ego chọta note e mefuru tupu note a natara ma mee ka note a na-emefubeghị dịrị njikere n'ebughị ụzọ chere mmekọrịta zuru ezu. Ọ kewakwara usoro mmekọrịta (ibudata block, nnwale imeghe na imelite witnesses) ma mee ha n'otu oge, nke ji ebe nchekwa na CPU karịa maka ọsọ. Nke a bụ nke akụkọ ihe mere eme: na Mee 2022, onye na-elekọta Zecwallet kwupụtara na ọ na-akwụsị ọrụ ma kwuo na a ga-ahapụ e-akpa ego ahụ n'ime ọnwa isii sochirinụ ma ọ bụrụ na otu ọhụrụ apụtaghị ([eriri mkparịta ụka forum](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Otu obodo wepụrụ ma gaa n'ihu na mmepe ya n'okpuru nzukọ zingolabs na June 2022.

## DAGSync

DAGSync bụ algọridim mmekọrịta e-akpa ego nke Jack Grigg (str4d) tụpụtara na July 20, 2022. Azụmahịa e-akpa ego na-etolite eserese enweghị okirikiri nwere ntụziaka (DAG): ego na-aga site na azụmahịa isi mmalite gafee mmefu ruo note a na-emefubeghị. Kama inyocha chain n'usoro ahịrị, DAGSync na-eso chain nke mmefu ahụ site na note a maara ruo note e-akpa ego na-emefubeghị ugbu a, na-eji imeghe ezubere iche. Ebumnuche ya bụ inye ala kacha nta nke nguzozi a pụrụ imefu ngwa ngwa, ma mechaa dozie nguzozi zuru ezu. Mgbe e bipụtara ya, ozi ahụ kwuru na ndị otu bụ isi ECC na-arụ ọrụ itinye ya n'ọrụ n'ime ngwungwu Zcash Rust. Ozi ahụ ekwughị ma e tinyela ya n'ọrụ, ibe a enweghịkwa ike ikwenye nke ahụ. Lee [ozi mbụ](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Eserese enweghị okirikiri nwere ntụziaka nke nwere node ise, a ruo e, ebe akụ na-aga n'ihu naanị ma ghara ịlaghachi na node ọ bụla" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Block 25-sekọnd ọ na-eme ka mmekọrịta jiri nwayọ?

NU7 belatara oge ebumnuche block site na sekọnd 75 ruo sekọnd 25, ya mere e-akpa ego na-ahụ block okpukpu atọ. Nha ọsọ obodo bipụtara maka atụmatụ sekọnd 25 tụrụ oge nyocha na Swift SDK nke Zodl (v0.18.1-beta) n'ime simulator iPhone 17, jiri lightwalletd e mere ka ọ yie nke bụ isi nwere azụmahịa mainnet n'ezie. N'otu ọnụ ọgụgụ omume Orchard, ịmụba ọnụ ọgụgụ block ugboro atọ tinyere ihe dịka millisekọnd 18 (ihe dịka 2%) na oge nyocha, onye dere ya kwubiri na ọnụ ego nyocha na-esochi ọnụ ọgụgụ omume kama ọnụ ọgụgụ block. Onye dere ya so dee atụmatụ ahụ, nwalee ya na simulator ọ bụghị ngwaike n'ezie, atụghịkwa oge nbudata, ya mere were ya dịka nsonaazụ nwere oke ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## E wezụga nyocha ngwa ngwa

Nyocha ngwa ngwa ka pụtara na e-akpa ego na-emetụ ọtụtụ data aka. E nwere ụzọ ọrụ abụọ na-anwa izere nke ahụ.

- **Nweta data n'amaghị ama.** Zcash Foundation enyochala [Nweta Ozi n'Amaghị Ama (OMR)](https://zfnd.org/oblivious-message-retrieval/) iji hụ ma ọ nwere ike idozi nsogbu arụmọrụ ọhụrụ na-emetụta ndị na-eji e-akpa ego. [Nweta Ozi nkeonwe](/zcash-tech/private-information-retrieval) na-eme ka e-akpa ego nwee ike inweta otu ihe n'amaghị ka sava mata nke ọ bụ.
- **Ịbufe nkọwa ịkwụ ụgwọ n'èzí chain.** [Atụmatụ Tachyon](/zcash-tech/project-tachyon) bụ atụmatụ ịkwụsị iji blockchain bufee nzuzo ịkwụ ụgwọ, ka e-akpa ego ghara ịchọ nnwale imeghe ma ọlị. Ọ dịbeghị ndụ.

Ozi Zcash Security banyere [ozi nzuzo nwere ike ịbawanye nha](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) na-akọwa otu nsogbu ahụ. Ụfọdụ e-akpa ego na-ebudatakwa data memo niile ma e wezụga nke metụtara Adreesị, nke na-eme ka Nzuzo dị mma ma jiri ihe ndị ọzọ.

## Mmejọ a na-emekarị

- **Iche na sava maara nguzozi gị.** Ọ na-ebunye naanị block kọmpat. E-akpa ego gị na-eji igodo nke gị mepee ma kọwaa ha n'ime ngwaọrụ gị.
- **Ịkwụsị mmekọrịta tupu oge eruo.** Ụfọdụ ụzọ na-eme ka ego ọhụrụ a pụrụ imefu dịrị tupu mmekọrịta agwụ, mana akụkọ ochie na note ka nwere ike ịdị na nhazi.
- **Iji mmekọrịta Zcash tụnyere mmekọrịta chain Oha.** Ụzọ dị nwayọ nwere ike ịbụ ụgwọ ichekwa Nzuzo. E-akpa ego na-arụ ọrụ nke sava mkpụrụ ego ọha ga-arụ site n'ịgụ akaụntụ gị n'ihu ọha.

## Ajụjụ ndị a na-ajụkarị

<FaqItem q="Gịnị mere e-akpa ego m ji ewe ogologo oge iji mekọrịta?">

E-akpa ego ga-anwa imepe mmepụta ndị e chebere echebe n'onwe ya, ọrụ ahụ na-esochi nha chain, ọ bụghị ọnụ ọgụgụ ụgwọ ị natara. E-akpa ego a mechiri nwa oge nwere ọtụtụ ihe ọ ga-enweta.

</FaqItem>

<FaqItem q="Sava ọ na-amata nguzozi m mgbe m na-eme mmekọrịta?">

Mba. Sava na-eziga block kọmpat ma ọ naghị ahụ mmepụta ndị meghere maka gị. Ihe sava e-akpa ego dị mfe ka nwere ike ịhụ ka akọwara na ibe [Ọdụ Node E-akpa Ego Dị Mfe](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Enwere m ike imefu tupu mmekọrịta agwụ?">

Ee, n'ime e-akpa ego na-enyocha n'usoro na-esoghị ahịrị, maka note e-akpa ego ahụ achọtalarị. Akụkọ ochie ka nwere ike na-ebudata.

</FaqItem>

<FaqItem q="Mmekọrịta ọ ga-adị ngwa ngwa?">

Ọtụtụ otu na-arụ ọrụ na ya, ụfọdụ na-ebipụtakwa nha ọsọ, mana ọnụọgụ ndị ahụ bụ nke ọrụ ndị ahụ n'onwe ha. Ụzọ na-ezere nyocha kpamkpam, dịka inweta data n'amaghị ama na Tachyon, bụ nyocha ma ọ bụ atụmatụ, ha adịghịkwa ndụ.

</FaqItem>

## Ibe ndị metụtara ya

- [Ọdụ Node E-akpa Ego Dị Mfe](/zcash-tech/lightwallet-nodes) - akụrụngwa lightwalletd nke e-akpa ego dị mfe na-adabere na ya
- [Igodo Nlele](/zcash-tech/viewing-keys) - igodo e-akpa ego na-eji achọpụta ma mepee note nke ya
- [Pepper Sync](/zcash-tech/pepper-sync) - injin mmekọrịta nke Zingo, nwere nyocha na-esoghị usoro ahịrị
- [Nweta Ozi nkeonwe](/zcash-tech/private-information-retrieval) - inweta data n'ekpugheghị ihe ị rịọrọ
- [Atụmatụ Tachyon](/zcash-tech/project-tachyon) - atụmatụ iwepụ nnwale imeghe
- [Ogologo Mmalite E-akpa Ego](/using-zcash/wallet-birthday-height) - block e-akpa ego si na ya amalite nyocha mgbe ị weghachiri ya
- [FROST](/zcash-tech/frost) - ikike ịbịanye aka ekesara maka ZEC e chebere echebe

## Ihe enyemaka

- [Slipstream na GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: E-akpa ego Zcash maara eserese](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Nweta Ozi n'Amaghị Ama](https://zfnd.org/oblivious-message-retrieval/)
- [Ego nzuzo nwere ike ịbawanye nha chọrọ ozi nzuzo nwere ike ịbawanye nha](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
