<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Peeji"/>
</a>

# Full Nodes

## Nchịkọta dị mkpirikpi

- Full node na-edobe otu blockchain zuru ezu nke Zcash, na-enyochakwa block ọhụrụ na Azụmahia niile megide iwu consensus.
- Zebra (`zebrad`) bụ node a ga-etinye taa. Zakura bụ mmejuputa nke abụọ, nke e si na Zebra kewaa.
- Ewezula zcashd. Oge nkwụsị ya n’ihi njedebe nkwado ruru na 18 Julaị 2026, na ịdị elu block 3417100; node ndị ahụ anaghị amalitekwa.
- Node na e-akpa ego bụzi mmemme dị iche iche. [Zallet](https://github.com/zcash/zallet) na-arụ ọrụ n’elu node ma na-ejide igodo.
- Ịrụ node nke gị na-enye gị nkwenye onwe gị ma wepụ mkpa ịtụkwasị sava onye ọzọ obi.

## Ụdị na mmelite netwọk

Na-etinye **ụdị ọhụrụ kacha ọhụrụ** mgbe niile site na ibe mwepụta GitHub nke ọrụ ahụ. Mwepụta Zebra na Zakura na-akwụsị ịrụ ọrụ na Mainnet mgbe ha ruru ịdị elu block njedebe nkwado e tinyere n’ime ha (ọtụtụ mgbe izu ole na ole ka e wepụtara ha), ya mere nọmba ụdị e depụtaghachiri na ntuziaka na-aghọ ihe mgbe ochie.

- Mwepụta [Zebra](https://github.com/ZcashFoundation/zebra/releases)
- Mwepụta [Zakura](https://github.com/zakura-core/zakura/releases)

> **Mmelite NU8**  
> NU8 ga-arụ ọrụ na Mainnet na block **3,685,000** (ihe dị ka 03:22 UTC na 17 Disemba 2026).  
> - Zebra 8.0.0 na ụdị ndị ka ọhụrụ na-akwado ya. Node Mainnet ga na-agba ụdị na-akwado NU8 iji soro chain consensus mgbe ha gafere ịdị elu ahụ.  
> - Zakura 1.10.0 na ụdị ndị ka ọhụrụ na-akwado ya.  
>  
> NU8 na-agbakwunye Azụmahia V7 na ịkwụ ụgwọ Oha na-eguzogide kọmputa quantum (Bonsai signatures). A ka nwere ike ịkpọpụ ego dị na Sapling, mana enweghị uru ọhụrụ ga-abanye na pool Sapling.  
>  
> **Ebe nchekwa data (Zebra):** Zebra 8.0.0 na-ebufe nchekwa data steeti site n’ụdị v29 gaa v30 na mmalite mbụ (ọ dịghị mkpa ime resync). Nbufe a bụ naanị otu ụzọ — mwepụta ndị gara aga enweghị ike ịgụ v30. Mee ndabere `state/v29` (n’èzí ndekọ cache) tupu i kwalite. Ikwalite ozugbo site na Zebra 6.x chọrọ resync zuru ezu.  
>  
> Lelee ibe mwepụta ndị dị n’elu maka ụdị dị ugbu a na ụbọchị njedebe nkwado ndị ọzọ ga-abịa.

## Nkọwa bụ isi

Full node bụ sọftụwia na-arụ otu blockchain cryptocurrency zuru ezu, na-enye gị ohere iji atụmatụ protocol.

Ọ na-edobe ndekọ zuru ezu nke Azụmahia niile mere kemgbe mmalite, ya mere ọ nwere ike ịchọpụta ma Azụmahia na block ọhụrụ a na-agbakwunye na blockchain ọ dị mma.

## Mmejuputa Node

### Zebra

Zebra bụ mmejuputa full node kwụụrụ onwe ya, dị njikere maka mmepụta, nke protocol Zcash; Zcash Foundation mepụtara ya, e dekwara ya na Rust. Ebe e wepụla zcashd, Zebra (`zebrad`) bụ full node a tụrụ aro maka ntinye ọhụrụ.

Zebra na-enyocha block na Azụmahia, na-esonye na netwọk peer-to-peer, ma na-enye ngwa interface RPC. E-akpa ego bụ akụkụ dị iche: [Zallet](https://github.com/zcash/zallet) na-arụ ọrụ n’elu node Zebra ma na-elekọta igodo na nguzozi. Nke a nọchiri zcashd, nke jikọtara node na e-akpa ego n’otu usoro.

Iji nye e-akpa ego dị mfe nke nke e chebere echebe, node na-arụkọ ọrụ na indexer, ma ọ bụ nke ochie [lightwalletd](https://github.com/zcash/lightwalletd) ma ọ bụ nke ọhụrụ [Zaino](/zcash-tech/zaino).

[GitHub](https://github.com/ZcashFoundation/zebra/)  
[Akwụkwọ Zebra](https://zebra.zfnd.org)  
[Zebra Full Node](/zcash-tech/zebra-full-node) — usoro itinye, nhazi, na ihe achọrọ maka ngwaike

### Zakura

Zakura bụ full node nke abụọ kwekọrọ na consensus, nke e si na Zebra kewaa, Valar Group mepụtara ya na Project Tachyon. Ọ na-agbaso otu iwu protocol ahụ ma na-agbakwunye mmekọrịta ngwa ngwa, mkpụchapụ block, na oyi akwa ndakọrịta RPC zcashd. Lee [Zakura Node](/zcash-tech/zakura-node).

### zcashd (ewepụla ya)

> **Rịba ama:** Ewepụla zcashd. Electric Coin Company [kwuputara iwepụ ya](https://z.cash/support/zcashd-deprecation/), nkwụsị akpaka n’ihi njedebe nkwado rụkwara na 18 Julaị 2026, na ịdị elu block 3417100. Node zcashd 6.20.0 niile a na-agbanwebeghị kwụsịrị n’ịdị elu ahụ, ha jụkwara ịmalite ọzọ. Sọftụwia ahụ anaghị akwado NU6.3. Jiri Zebra. Ọ bụrụ na ị nwere zcashd `wallet.dat`, soro [Ntuziaka Mbugharị: zcashd gaa na zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd bụ mmejuputa full node mbụ maka Zcash, Electric Coin Company mepụtara ma na-elekọta ya. Enweghịzi ike iji ya na mainnet.

[Akwụkwọ zcashd](https://zcash.github.io/zcash/) (nke akụkọ ihe mere eme)  
[Akwụkwọ RPC](https://zcash.github.io/rpc/) (nke akụkọ ihe mere eme)

## Mmetụta bara uru

### Netwọk

Mgbe ị na-arụ full node, ị na-enyere aka ime ka netwọk Zcash sie ike site n’ịkwado nkesa ya. Nke a na-enyere aka igbochi njikwa ọjọọ ma na-eme ka netwọk nwee ike iguzogide ụfọdụ ụdị nkwụsị ọrụ.

Ndị na-enye DNS seed na-egosi ndepụta node ndị ọzọ a pụrụ ịtụkwasị obi. Ndị na-enye seed nke Zcash Foundation na-arụ [Zeeder](https://github.com/ZcashFoundation/zeeder), DNS seeder e dere na Rust nke nọchiri dnsseeder nke dabeere na CoreDNS. A na-ebipụta onyonyo ya dịka `zfnd/zeeder`; a na-ewepụ aha ochie `zfnd/dnsseeder`.

### Ndekọ Netwọk

Ụfọdụ ikpo okwu na-enye ohere ịnweta data netwọk Zcash:

- Dashboard [ZecHub](https://zechub.wiki/dashboard)
- Ndekọ Chain [ZecHub](https://zechub.wiki/chain-stats)
- [ZEC Stats](https://zecstats.com/)
- Data netwọk [Coin Metrics](https://docs.coinmetrics.io/network-data/network-data-overview)

Ị nwekwara ike inye aka site n’ịrụ ule, ịtụ aro mmezi, ma ọ bụ inye metrics.

### Ịgụpụta

Ndị na-egwuputa ego chọrọ full node iji nweta RPC metụtara ịgụpụta dịka `getblocktemplate` na `getmininginfo`.

Gụọ [Ntuziaka Ịgụpụta](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) ma ọ bụ sonye na ngalaba ọgbakọ [Zcash Miners](https://forum.zcashcommunity.com/c/mining/13).

### Nzuzo

Ịrụ full node na-enye gị ohere iji aka gị nyochaa Azụmahia na block niile dị na netwọk Zcash, ma na-ezere ụfọdụ ihe ize ndụ Nzuzo metụtara ọrụ ndị ọzọ.

Ị nwekwara ike ijikọ na netwọk site na [Tor](https://zcash.github.io/zcash/user/tor.html), nke na-enye ndị ọrụ ndị ọzọ ohere iru node gị n’Adreesị akpa ego `.onion` ya.

## Mmejọ Ndị A Na-ahụkarị

- Iji ntuziaka ochie wuo zcashd ma tụọ anya node na-arụ ọrụ. Mmemme binary ndị ahụ na-akwụsị n’ịdị elu mwepụ.
- Ịrụ node ma chee na e-akpa ego mkpanaka gị na-eji ya ugbu a. E-akpa ego dị mfe na-aga n’ihu ịgwa sava ọ bụla ahaziri ya ka ọ jiri okwu ruo mgbe ị duziri ya na nke gị. Lee [Node E-akpa Ego Dị Mfe](/zcash-tech/lightwallet-nodes).
- Ịrụ naanị `zebrad` ma tụọ anya ka e-akpa ego dị mfe jikọọ. Node chọrọ indexer n’akụkụ ya, ma ọ bụ lightwalletd ma ọ bụ [Zaino](/zcash-tech/zaino).
- Ịchọ RPC e-akpa ego na node. Ebugala igodo na nguzozi na Zallet.

## Ntuziaka Ndị Metụtara Ya

**Ntọala na ụdị dị iche iche**
- [Zebra Full Node](/zcash-tech/zebra-full-node) — tinye, hazie, ma rụọ node a tụrụ aro
- [Rụọ Full Node na Raspberry Pi 4 (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Full Node Zebra e wusiri ike](/guides/hardened-zebrad) — sandboxing systemd
- [Ngwakọta Z3](/zcash-tech/z3-stack) — Zebra + Zallet e jikọtara ọnụ (+ Zaino nhọrọ)
- [Ịrụ Ọrụ Zcash na NixOS](/guides/zcash-nixos)
- [Node Zakura](/zcash-tech/zakura-node)

**Mbugharị na ọrụ**
- [Ntuziaka Mbugharị: zcashd gaa na zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Ntuziaka Bara Uru: RPC Node Zcash na Ndepụta Blockchain](/guides/zcash-node-rpc-and-indexing)
- [Zcash Stack](/guides/zcash-stack) — Ntinye Kubernetes / Docker Compose

**Akụkụ ndị metụtara ya**
- [Node E-akpa Ego Dị Mfe](/zcash-tech/lightwallet-nodes)
- [Zaino](/zcash-tech/zaino)
- [Zinder](/zcash-tech/zinder)
- [Zallet](/zcash-tech/zallet)
- [ZcashMmekọrịta E-akpa Ego](/zcash-tech/zcash-wallet-syncing)
- [ZcashNtuziaka Ịgụpụta](/using-zcash/zcash-mining-guide)

## Ịmụtakwu

- [Akwụkwọ Nkwado](https://zcash.readthedocs.io/en/latest/)
- Sava [Discord](https://discord.gg/zcash)
- [X](https://x.com/ZecHub)
