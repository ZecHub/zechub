<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# Full node

Full node na-edobe otu blockchain Zcash zuru ezu ma na-enyocha block ọhụrụ na Azụmahia ọ bụla megide iwu consensus. Iji nke gị arụ ọrụ pụtara na ị na-enyocha chain ahụ n'onwe gị kama ịtụkwasị server onye ọzọ obi.

## Nchịkọta ngwa ngwa

<FaqGlance items='[{"label":"Zebra · Akwadoro","text":"Zcash Foundation, nke e ji Rust dee. Mmejuputa nwere onwe ya. E-akpa ego dị iche (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Nhọrọ ọzọ","text":"Valar Group nke Project Tachyon. Alaka Zebra nke kwekọrọ na consensus; e-akpa ego dị iche.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Ewepụrụla n'ọrụ","text":"Electric Coin Company. Mmejuputa mbụ nke jikọtara e-akpa ego n'ime ya. Ọ kwụsịrị ịrụ ọrụ na 18 Julaị 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Nke ị ga-eji:** wụnye Zebra (`zebrad`) taa. zcashd akwụsịla: nkwụsị ọrụ ya na njedebe nkwado ruru na 18 Julaị 2026 na block height 3417100, node ndị ahụ anaghịkwa amalite ọzọ. Node na e-akpa ego bụzi mmemme abụọ dị iche, Zallet na-arụkwa ọrụ megide node ma na-echekwa igodo.

## Mmekọrịta na ihe achọrọ

| | Zebra | Zakura |
|---|---|---|
| **Mwepụta kacha ọhụrụ** | 7.0.0 (30 Ọktoba 2026) | 1.8.3 (5 Nọvemba 2026) |
| **Mmekọrịta mbụ** | Site na mmalite, ihe dị ka awa 20 dịka ntụnyere nke Zakura mere si dị | Ihe dị ka ugboro 5 ngwa ngwa, dịka Zakura si kwuo |
| **Mmalite ngwa ngwa** | Ọ dịghị | Chain snapshots: archive n'ihe dị ka nkeji 37, pruned n'ihe na-erughị nkeji 2 |
| **Oghere diski (mainnet)** | Ihe dị ka 300 GB ma na-abawanye | Ihe dị ka 11 GB ma jiri pruned snapshot |
| **Ngwaọrụ** | A na-atụ aro cores 4, RAM 16 GB (opekempe cores 2, 4 GB) | Lee [ntuziaka nbudata](https://zakura.com/download/) |
| **Ports** | 8233 mainnet, 18233 testnet | Otu ports protocol ahụ |
| **Mara karịa** | [Zebra Full Node](/zcash-tech/zebra-full-node) | [Zakura Node](/zcash-tech/zakura-node) |

Ọsọ mmekọrịta na oge snapshot maka Zakura bụ ọnụọgụ nke ọrụ ahụ n'onwe ya nyere, ọ bụghị nsonaazụ ule ndị nọọrọ onwe ha.

> **Nkwalite NU7:** NU7 malitere ịrụ ọrụ na mainnet na 6 Nọvemba 2026 na block height 3,543,405, Zebra 7.0.0 na-akwadokwa ya. Node mainnet ga-agba ụdị nke na-akwado NU7 ka ha soro consensus chain. Zebra 7 na-agbanwekwa nchekwa data ya site na usoro v28 gaa v29 na mbido mbụ, na-enweghị ime mmekọrịta ọzọ, mana Zebra 6.x enweghị ike ịgụ v29, ya mere ịlaghachi n'ụdị ochie pụtara ime mmekọrịta zuru ezu ọzọ. Chekwaa ndabere nke folda `state/v28` tupu nkwalite. Lelee [Zebra mwepụta](https://github.com/ZcashFoundation/zebra/releases) maka ụdị dị ugbu a.

## Ihe full node na-eme

Full node na-eme otu blockchain zuru ezu ma nye gị ohere iji atụmatụ protocol ahụ. Ọ na-ejide ndekọ zuru ezu nke Azụmahia ọ bụla kemgbe mmalite, ya mere ọ nwere ike ịchọpụta na Azụmahia na block ọhụrụ ziri ezi ka a na-agbakwunye ha.

## Mmejuputa ndị dị

### Zebra

Zebra bụ full node nọọrọ onwe ya, dị njikere maka ojiji n'ezie, nke Zcash Foundation mepụtara ma jiri Rust dee. Ọ na-enyocha blocks na Azụmahia, na-esonye na netwọk peer-to-peer ma na-enye ngwa interface RPC.

E-akpa ego bụ akụkụ dị iche: [Zallet](https://github.com/zcash/zallet) na-arụ ọrụ megide node Zebra ma na-ahụ maka igodo na ego dị na ya. Nke a na-anọchi zcashd, nke jikọtara node na e-akpa ego n'otu usoro.

Iji jeere e-akpa ego ọkụ nke echebere echebe ozi, node na-arụkọ ọrụ na indexer: [lightwalletd](https://github.com/zcash/lightwalletd) nke a na-ejikarị eme ihe ma ọ bụ nke ọhụrụ [Zaino](/zcash-tech/zaino).

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [Akwụkwọ Zebra Book](https://zebra.zfnd.org), maka ntuziaka nrụnye
- [Zebra Full Node](/zcash-tech/zebra-full-node): usoro nrụnye, nhazi na ihe achọrọ maka ngwaike

### Zakura

Zakura bụ full node nke abụọ kwekọrọ na consensus, nke e si na Zebra kewaa ma Valar Group mepụtara ya na Project Tachyon. Ọ na-agbaso otu iwu protocol ahụ ma na-agbakwunye mmekọrịta ngwa ngwa, iwepụ blocks ochie na oyi akwa dakọtara na RPC nke zcashd. Lee [Zakura Node](/zcash-tech/zakura-node).

### zcashd (ewepụla n'ọrụ)

> **Ewepụla zcashd n'ọrụ.** Electric Coin Company [kwupụtara na a ga-akwụsị ya](https://z.cash/support/zcashd-deprecation/). Nkwụsị ọrụ akpaghị aka na njedebe nkwado ruru na 18 Julaị 2026 na block height 3417100: node zcashd 6.20.0 ọ bụla a na-agbanwebeghị kwụsịrị n'ogo ahụ ma jụ ịmalite ọzọ, ngwanro ahụ anaghịkwa akwado NU6.3. Jiri Zebra. Ọ bụrụ na i nwere zcashd `wallet.dat`, soro [Ntuziaka Mbugharị: zcashd gaa na zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd bụ full node mbụ maka Zcash, nke Electric Coin Company mepụtara ma lekọta, ọ na-enyekwa ngwa ohere iji ọrụ ya site na interface RPC. [lightwalletd](https://github.com/zcash/lightwalletd) bụ ihe atụ nke ngwa e wuru n'elu full node, ka ndị mmepe wee nwee ike ịnye e-akpa ego ọkụ nke echebere echebe nke dabara na ekwentị na-enweghị ịgwa node okwu ozugbo. Ntụaka: [akwụkwọ zcashd book](https://zcash.github.io/zcash/).

## Ihe mere ị ga-eji na-agba node nke gị

- **Ahụ ike netwọk.** Node ọ bụla na-akwado decentralized, na-enyere aka igbochi njikwa ọjọọ ma na-eme ka netwọk nwee ike iguzogide ụfọdụ ụdị nkwụsị. Ndị na-enye DNS seed na-egosi ndepụta node a pụrụ ịtụkwasị obi ka Azụmahia nwee ike ịgbasa.
- **Nyocha nke onwe.** Ị na-enyocha Azụmahia na block ọ bụla n'onwe gị, nke na-ezere ụfọdụ ihe ize ndụ Nzuzo dị n'iji ọrụ ndị ọzọ nyochara gị.
- **Njikọ Nzuzo.** Node nke gị nwere ike jikọọ na netwọk site na [Tor](https://zcash.github.io/zcash/user/tor.html), ndị ọrụ ndị ọzọ nwekwara ike iru node gị na Nzuzo site na adreesị .onion ya.
- **Ịgwụputa.** Ndị na-egwụputa chọrọ full node maka RPC ịgụpụta dịka `getblocktemplate` na `getmininginfo`. Lee [Ntuziaka Ịgụpụta](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) ma ọ bụ ibe Community Forum maka [Zcash Ndị na-egwụputa](https://forum.zcashcommunity.com/c/mining/13).
- **Data netwọk.** Ihe atụ nke nyiwe: [Zcash Ihe Nchọgharị Block](https://mainnet.zcashexplorer.app) na [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). Ị nwekwara ike inye aka site n'ime ule, ịtụpụta mmezi na ịnye metrics.

## Mmejọ ndị a na-emekarị

- Ịrụ ma ọ bụ wụnye zcashd ma na-atụ anya node na-arụ ọrụ. zcashd kwụsịrị n'ogo nkwụsị ya, ọ gaghị amalitekwa ọzọ.
- Ịgba node ma chee na e-akpa ego ekwentị gị na-eji ya ugbu a. E-akpa ego ọkụ na-aga n'ihu na-agwa server e haziri ya ka o jiri okwu ruo mgbe ị tụrụ ya aka na nke gị. Lee [Node E-akpa Ego Ọkụ](/zcash-tech/lightwallet-nodes).
- Ịgba naanị `zebrad` ma na-atụ anya ka e-akpa ego ọkụ jikọọ. Node ahụ chọrọ indexer n'akụkụ ya, ma ọ bụ lightwalletd ma ọ bụ [Zaino](/zcash-tech/zaino).
- Ịchọ RPC nke e-akpa ego na node. Ebugala igodo na ego dị na ya na Zallet.

## Ibe ndị metụtara ya

- [Zebra Full Node](/zcash-tech/zebra-full-node) - wụnye, hazie ma mee node akwadoro ka ọ na-arụ ọrụ
- [Zakura Node](/zcash-tech/zakura-node) - mmejuputa node nke abụọ, nke e si na Zebra kewaa
- [Node E-akpa Ego Ọkụ](/zcash-tech/lightwallet-nodes) - server ndị e-akpa ego ọkụ na-ajụ ajụjụ
- [Zaino](/zcash-tech/zaino) - indexer Rust nke na-ejere e-akpa ego ọkụ ozi
- [Zinder](/zcash-tech/zinder) - indexer alpha nke Zcash Foundation maka Zebra na Zakura
- [Ịgba Zcash Ọrụ na NixOS](/guides/zcash-nixos) - Zebra, Zakura na indexer dị ka ọrụ NixOS sandboxed nwere zcash.nix
- [Zcash Mmekọrịta E-akpa Ego](/zcash-tech/zcash-wallet-syncing) - ihe mere mmekọrịta ji arụ ọrụ otú ahụ

## Ihe ọmụmụ ọzọ

- [Akwụkwọ nkwado](https://zcash.readthedocs.io/en/latest/)
- [Discord server](https://discord.gg/zcash), ma ọ bụ kpọtụrụ ha na [X](https://X.com/ZecHub)
