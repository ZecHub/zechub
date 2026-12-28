<a href="https://github.com/ZecHub/zechub/edit/main/site/Privacy_Tools/Nym_Zcash_Anonymity.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie ibe"/>
</a>


# Amaghị aha site na netwọkụ ngwakọta (mixnet) nke Nym maka Zcash

pool nke e chebere echebe nke Zcash na-ezochi ego ole, ndị zitere ya, na ndị natara ya na on-chain. Ha anaghị ezochi ụzọ netwọkụ dị n’etiti e-akpa ego [wallet] na sava lightwallet. Netwọkụ ngwakọta nke Nym na-agbakwunye nchedo Nzuzo [privacy] ahụ na-efu n’ogo netwọkụ. Dị ka ọkwa Nym si dị, njikọ a arụlarị ọrụ na e-akpa ego ndị a na-eji eme ihe n’ezi ọrụ (Zingo, Zkool).

> **Isi mmalite:** [Otu Nym si agbakwunye amaghị aha na e-akpa ego Zcash](https://nym.com/blog/zcash-mixnet-anonymity) (Nym, 13 Ọktoba 2026).

## Ihe a na-echebe

Nym na-ekewa ngwugwu Azụmahia [transaction] (nke na-abụkarị 7–15 KB nke data mmefu na proof ZK) ka ha bụrụ ngwugwu Sphinx ma zipụ ha n’ụzọ mixnet. Nke a:

- Na-ezochi adreesị IP onye zitere ya n’aka sava lightwallet
- Na-agwakọta okporo ụzọ ahụ na okporo ụzọ ndị ọzọ nke Nym
- Na-enye ihe dị ka bits 17 nke entropy na ntọala ndabara, ebe e kwuru na ìgwè ndị nwere ike ịgwakọta aha ha karịrị ndị ọrụ 100,000

Kwụọ ụhwọ na arịrịọ ọnụahịa na Zingo v7 na-agbaso ụzọ a na ndabara.

## Ihe a na-adịghị echebe

Mmekọrịta data chain, ajụjụ nullifier, ibudata Azụmahia, na okporo ụzọ mempool na-eji njikọ indexer nkịtị ugbu a. Metadata dị n’ogo ngwaọrụ ma ọ bụ ngwa, nke na-adịghị n’ime ngwugwu agwakọtara, esoghịkwa n’ọrụ Nym.

Ọ bụrụ na ụdị iyi egwu unu chọrọ izochi okporo ụzọ mmekọrịta data, jikọta e-akpa ego nwere mixnet nke e tinyere n’ime ya na NymVPN n’ogo sistemụ. Lee [Nym VPN](/guides/nym-vpn).

## E-akpa ego

| E-akpa ego | Ọnọdụ | Ihe ndị a ga-ama |
| --- | --- | --- |
| Zingo v7 | Na-arụ ọrụ, ndabara | `makers run-cli` na-ejikọta `nym-proxy`. Oge nnọkọ na-amalite mgbe ọ na-anọghị n’ịntanetị; `--online`, `--remember-online`, ma ọ bụ `--server` na-enye nkwenye. |
| Zkool | Na-arụ ọrụ | Njikọ mixnet nke e tinyere n’ime ya. |
| Ndị ọzọ | Site na NymVPN | Na-ebugharị e-akpa ego ahụ site na ọnọdụ Mixnet nke sistemụ. |

Nkọwa nhazi maka ụzọ dị n’ogo e-akpa ego dị na [Bugharịa okporo ụzọ e-akpa ego Zcash gafee Mixnet nke Nym](/guides/nym-mixnet-wallet-setup).

## Mgbanwe ọsọ

| Ụzọ | Nkwụsịtụ n’ogo atụnyere | Ngwakọta | Ihe edeturu |
| --- | --- | --- | --- |
| Clearnet | 1× | Ọ dịghị | Ọkwa ntụnyere |
| Tor | ~3.7× | Ọ dịghị (iyi FIFO) | Onye iro zuru ụwa ọnụ ka nwere ike ijikọta okporo ụzọ ndị ahụ |
| Mixnet nke Nym | ~12.5× (~3.4 s maka mgbasa ozi ọ bụla) | Ee | Nke kacha nwayọ, ma nwee nchedo siri ike karịa |

Ịba ụba nke ndị ọrụ Nym na-eji ọnụ na-eme ka amaghị aha bawanye karịa itinyekwu oge nkwụsịtụ.

## Ịdị ọcha n’ogo ngwa: nym-swizzle-zcash

Nchedo n’ogo netwọkụ ezughị. Ọbụna na mixnet ma ọ bụ VPN zuru oke, sava lightwallet ka nwere ike ijikọ oge nnọkọ site n’ịhụ usoro ndị dị n’ogo ngwa:

- Ịjikọta ebe a maliteghachiri: ndị ahịa na-amaliteghachi mmekọrịta data kpọmkwem site na `previous end + 1`, ya mere sava ahụ nwere ike ijikọ oge nnọkọ site n’ịdabere naanị n’ogo block.
- Mekọrịta data wee zipụ: e-akpa ego na-emekọrịta data ozugbo tupu ha agbasa ozi, nke na-enye sava ahụ ohere ịmata na Azụmahia sitere n’oge nnọkọ mmekọrịta data gara aga.

Ngwugwu [`nym-swizzle-zcash`](https://nym.com/docs/developers/swizzle/zcash) na-etinye iwu ịdị ọcha pụrụ iche maka Zcash nke na-eleba anya n’ihe abụọ ahụ. Ọ na-achịkọta ihe ndị bụ isi `nym-swizzle` n’ozuzu ka ha bụrụ iwu na-amata chain maka light client.

### Oke mmekọrịta data a haziri n’usoro

A na-agbasawanye arịrịọ ndị ahụ ka ha kwekọọ n’usoro zuru netwọkụ nke nwere mkpụrụ ndụ nha otu ụbọchị. A na-eme ka mmalite gbadaa, ebe a na-eme ka njedebe gbagoo. Oke ndị ahụ na-agbaso otu iwu, na-arịgo n’usoro, anaghịkwa ekpuchita ibe ha. Nyocha reorg na-anọ n’ime oke agbasawanyere ka ọ ghara ikpughe kpọmkwem ebe e malitegharịrị. Amaghị aha na-esite n’ịdakọrịta (ọtụtụ e-akpa ego na-ezipụ otu oke ahụ) kama n’ịgbakwunye mkpọtụ.

### Mgbasa ozi ndị kewapụrụ iche

A na-eyigharị izipu Azụmahia site na nkesa exponential (nkezi blocks 144 ≈ awa 3, oke blocks 576 ≈ awa 12) nke kwekọrọ na nhazi mbufe ZIP 318. Nkwụsịtụ ndị ahụ na-agafe ogologo ndụ usoro a na-ahụkarị, ya mere a na-echekwa nhazi oge ha. A na-arụ Azụmahia ahụ naanị mgbe oge izipu ruru, dabere na tip ọhụrụ. Mmekọrịta data na mgbasa ozi kwesịrị iji sava dị iche iche.

Ngwugwu ahụ na-enye traits `BlockSource` na `TxBroadcaster`, na-arụ ọrụ maka `wasm32-unknown-unknown`, ọ nweghịkwa network stack nke ya. Lee akwụkwọ [Nym](https://nym.com/docs/developers/swizzle/zcash) maka API zuru ezu na ihe atụ.

## Isi mmalite

- [Otu Nym si agbakwunye amaghị aha na e-akpa ego Zcash](https://nym.com/blog/zcash-mixnet-anonymity) — Nym, 13 Ọktoba 2026
- [nym-swizzle-zcash: Iwu Ịdị Ọcha maka Light Client Zcash](https://nym.com/docs/developers/swizzle/zcash) — Akwụkwọ Nym
- [Zingo + Nym](https://zingolabs.org/zingo/blog/zingo-nym/) — Zingo Labs
- [Bugharịa okporo ụzọ e-akpa ego Zcash gafee Mixnet nke Nym](/guides/nym-mixnet-wallet-setup) — ZecHub
- [Nym VPN](/guides/nym-vpn) — ZecHub
