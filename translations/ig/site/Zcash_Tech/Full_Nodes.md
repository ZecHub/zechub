<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Full Nodes

Full node na-edobe otu blockchain Zcash zuru ezu ma na-enyocha block na Azụmahia [transaction] ọhụrụ ọ bụla megide iwu consensus. Iji nke aka Gị eme ihe pụtara na Gị onwe Gị na-enyocha chain ahụ, kama ịtụkwasị sava onye ọzọ obi.

## Na nlele mbụ

<FaqGlance items='[{"label":"Zebra · Recommended","text":"Zcash Foundation, written in Rust. Independent implementation. Wallet is separate (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Alternative","text":"Valar Group with Project Tachyon. Consensus-compatible fork of Zebra, wallet separate.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Retired","text":"Electric Coin Company. Original implementation with the wallet built in. Halted on 18 July 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Kedu nke a ga-eji:** wụnye Zebra (`zebrad`) taa. zcashd agaghịzi arụ ọrụ: oge nkwụsị ya n’ihi ngwụcha nkwado ruru na 18 July 2026, n’ogo block 3417100, node ndị ahụ anaghị amalitekwa ọzọ. Ugbu a, node na e-akpa ego [wallet] bụ mmemme dị iche iche, Zallet na-arụkwa ọrụ site na node ma na-echekwa igodo.

## Mmekọrịta na ihe achọrọ

| | Zebra | Zakura |
|---|---|---|
| **Ntọhapụ kacha ọhụrụ** | 7.0.0 (30 Oct 2026) | 1.8.3 (5 Nov 2026) |
| **Mmekọrịta mbụ** | Site na mmalite, ihe dị ka awa 20, dịka ntụnyere nke Zakura mere | Ihe dị ka okpukpu 5 ngwa ngwa, dịka Zakura si kwuo |
| **Malite ngwa ngwa** | Ọ dịghị | Nseta chain: archive na-ewe ihe dị ka nkeji 37, nke e bepụrụ na-erughị nkeji 2 |
| **Oghere diski (mainnet)** | Ihe dị ka 300 GB, ọ na-arịkwa elu | Ihe dị ka 11 GB jiri nseta nke e bepụrụ |
| **Ngwaike** | A na-atụ aro cores 4, RAM 16 GB (opekempe cores 2, 4 GB) | Lee [ntuziaka nbudata](https://zakura.com/download/) |
| **Ports** | 8233 mainnet, 18233 testnet | Otu ports protocol ahụ |
| **Ọzọ** | [Zebra Full Node](/zcash-tech/zebra-full-node) | [Zakura Node](/zcash-tech/zakura-node) |

Ọsọ mmekọrịta na oge nseta maka Zakura bụ ọnụ ọgụgụ nke ọrụ ahụ n’onwe ya nyere, ọ bụghị nsonaazụ ule ndị ọzọ mere.

> **Nkwalite NU7:** NU7 malitere ịrụ ọrụ na mainnet na November 6, 2026, n’ogo block 3,543,405, Zebra 7.0.0 na-akwado ya. Node mainnet ga-eji ụdị na-akwado NU7 ka ha wee soro consensus chain. Zebra 7 na-agbanwekwa nchekwa data ya site n’ụdị v28 gaa na v29 mgbe mbụ ọ malitere, n’enweghị ịmekọrịta ọzọ, mana Zebra 6.x enweghị ike ịgụ v29, ya mere ịlaghachi n’ụdị ochie pụtara ime mmekọrịta zuru ezu ọzọ. Chekwaa ndabere nke ndekọ aha `state/v28` tupu ịkwalite. Lelee [Zebra ntọhapụ](https://github.com/ZcashFoundation/zebra/releases) iji chọpụta ụdị dị ugbu a.

## Ihe full node na-eme

Full node na-arụ ọrụ na otu blockchain zuru ezu, ma nye Gị ohere iji atụmatụ protocol ahụ. Ọ na-edobe ndekọ zuru ezu nke Azụmahia ọ bụla kemgbe mmalite, ya mere ọ nwere ike ịchọpụta na Azụmahia na block ọhụrụ ziri ezi ka a na-agbakwunye ha.

## Ụdị mmejuputa

### Zebra

Zebra bụ full node nọọrọ onwe ya, dị njikere maka iji n’ọrụ n’ezie, nke Zcash Foundation mepụtara ma dee na Rust. Ọ na-enyocha block na Azụmahia, sonye na netwọk peer-to-peer ma nye ngwa ohere iji ihu RPC.

E-akpa ego bụ akụkụ dị iche: [Zallet](https://github.com/zcash/zallet) na-arụ ọrụ site na node Zebra ma na-ejikwa igodo na ego fọdụrụ. Nke a na-anọchi zcashd, nke jikọtara node na e-akpa ego n’otu usoro.

Iji nye e-akpa ego dị mfe nke nke e chebere echebe [shielded] ọrụ, node na-arụkọ ọrụ na indexer: [lightwalletd](https://github.com/zcash/lightwalletd) nke e ji mara nke ọma, ma ọ bụ [Zaino](/zcash-tech/zaino) nke ọhụrụ.

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [Akwụkwọ Zebra](https://zebra.zfnd.org), maka ntụziaka nhazi
- [Zebra Full Node](/zcash-tech/zebra-full-node): usoro ntinye, nhazi na ihe ngwaike achọrọ

### Zakura

Zakura bụ full node nke abụọ dakọtara na consensus, e kewapụrụ ya na Zebra ma Valar Group mepụtara ya yana Project Tachyon. Ọ na-agbaso otu iwu protocol ahụ ma na-agbakwunye mmekọrịta ngwa ngwa, ibelata block echekwara na oyi akwa dakọtara na zcashd RPC. Lee [Zakura Node](/zcash-tech/zakura-node).

### zcashd (akwụsịla iji ya)

> **Akwụsịla iji zcashd.** Electric Coin Company [kwupụtara na a ga-akwụsị iji ya](https://z.cash/support/zcashd-deprecation/). Oge nkwụsị akpaghị aka n’ihi ngwụcha nkwado ruru na 18 July 2026, n’ogo block 3417100: node zcashd 6.20.0 ọ bụla a na-agbanwebeghị mechiri n’ogo ahụ ma jụ ịmalite ọzọ, sọftụwia ahụ anaghịkwa akwado NU6.3. Jiri Zebra. Ọ bụrụ na i nwere zcashd `wallet.dat`, soro [Ntuziaka Mbugharị: zcashd gaa na zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd bụ full node mbụ maka Zcash, Electric Coin Company mepụtara ma na-elekọta ya, ọ na-enyekwa ngwa ohere iji ọrụ ya site na ihu RPC. [lightwalletd](https://github.com/zcash/lightwalletd) bụ ihe atụ nke ngwa e wuru n’elu full node ka ndị na-emepụta wee nye e-akpa ego dị mfe nke nke e chebere echebe maka ekwentị, n’enweghị mkpa ka ha na node kparịta ụka ozugbo. Isi mmalite: [Akwụkwọ zcashd](https://zcash.github.io/zcash/).

## Ihe mere a ga-eji rụọ node nke aka Gị

- **Ahụike netwọk.** Node ọ bụla na-akwado decentralized, na-enyere aka igbochi njikwa ndị iro ma na-eme ka netwọk nagide ụfọdụ ụdị nkwụsị ọrụ. DNS seeders na-egosi ndepụta node ndị a pụrụ ịtụkwasị obi ka Azụmahia wee gbasaa.
- **Nyocha onwe onye.** Gị onwe Gị na-enyocha Azụmahia na block ọ bụla, nke na-ezere ụfọdụ ihe ize ndụ Nzuzo [privacy] nke iji ọrụ ndị ọzọ nyocharaara Gị.
- **Njikọ nzuzo.** Node nke aka Gị nwere ike ijikọ na netwọk site na [Tor](https://zcash.github.io/zcash/user/tor.html), ndị ọrụ ndị ọzọ nwekwara ike iru node Gị na nzuzo site na adreesị .onion ya.
- **Ịgwụputa [mining].** Ndị na-egwụputa [miners] chọrọ full node maka RPC ịgụpụta dịka `getblocktemplate` na `getmininginfo`. Lee [Ntuziaka Ịgụpụta](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) ma ọ bụ ibe Community Forum maka [Zcash Ndị Na-egwụputa](https://forum.zcashcommunity.com/c/mining/13).
- **Data netwọk.** Ihe atụ nyiwe: [Zcash Block Explorer](https://mainnet.zcashexplorer.app) na [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). Ị nwekwara ike inye aka site n’ịgba ule, ịtụpụta nkwalite na inye metrics.

## Mmejọ ndị a na-emekarị

- Iwu ma ọ bụ wụnye zcashd ma chee na node ga-arụ ọrụ. zcashd kwụsịrị ọrụ mgbe o ruru ogo nkwụsị n’ihi ngwụcha nkwado, ọ gaghị amalitekwa ọzọ.
- Ịrụ node ma chee na e-akpa ego ekwentị Gị na-eji ya ugbu a. E-akpa ego dị mfe na-aga n’ihu ịkparịta ụka na sava e haziri ya iji ruo mgbe Gị họpụtara nke Gị. Lee [Node E-akpa Ego Dị Mfe](/zcash-tech/lightwallet-nodes).
- Ịrụ naanị `zebrad` ma chee na e-akpa ego dị mfe ga-enwe ike ijikọ. Node chọrọ indexer n’akụkụ ya, ma ọ bụ lightwalletd ma ọ bụ [Zaino](/zcash-tech/zaino).
- Ịchọ RPC e-akpa ego na node. Ebugala igodo na ego fọdụrụ na Zallet.

## Ibe ndị metụtara ya

- [Zebra Full Node](/zcash-tech/zebra-full-node) - wụnye, hazie ma rụọ node a tụrụ aro
- [Zakura Node](/zcash-tech/zakura-node) - mmejuputa node nke abụọ, nke e kewapụrụ na Zebra
- [Node E-akpa Ego Dị Mfe](/zcash-tech/lightwallet-nodes) - sava ndị e-akpa ego dị mfe na-ajụ ajụjụ
- [Zaino](/zcash-tech/zaino) - indexer Rust na-enye e-akpa ego dị mfe ọrụ
- [Zinder](/zcash-tech/zinder) - indexer alpha Zcash Foundation maka Zebra na Zakura
- [Ịrụ Ọrụ Zcash na NixOS](/guides/zcash-nixos) - Zebra, Zakura na indexer dị ka ọrụ NixOS nọ n’ime sandbox, jiri zcash.nix
- [Zcash Mmekọrịta E-akpa Ego](/zcash-tech/zcash-wallet-syncing) - ihe mere mmekọrịta ji arụ ọrụ otú ọ na-arụ

## Ịmụtakwu

- [Akwụkwọ nkwado](https://zcash.readthedocs.io/en/latest/)
- [Sava Discord](https://discord.gg/zcash), ma ọ bụ kpọtụrụ anyị na [X](https://X.com/ZecHub)
