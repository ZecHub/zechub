# Zinder Indexer

Zinder bụ indexer Zcash nke onye ọrụ na-elekọta n’onwe ya, e dere ya na Rust, Zcash Foundation bipụtara ya. Ọ na-agụ chain otu ugboro site na Zebra ma ọ bụ Zakura full node, chekwaa otu nlele na-agbanwe agbanwe banyere ya, ma na-ejere ọtụtụ e-akpa ego, ngwa na ndị na-enyocha ozi ozi ahụ n’otu oge. E-akpa ego ọkụ ndị dị adị nwere ike iru ya site na ihe nkwụnye dakọtara na lightwalletd. Na 1 Disemba 2026, Zcash Foundation malitere ebe njedebe Mainnet na Testnet ọha ka e-akpa ego na ngwa nwee ike jikọọ na Zinder n’enweghị ilekọta ya n’onwe ha.

> **Zinder ka nọ n’ọkwa alpha.** README nke ya na-ekwu na API obodo, ihu ndakọrịta lightwalletd, nhazi nchekwa na nhazi ebe a na-arụ ya ga-agbanwe, nakwa na mwepụta e tinyere mkpado abụghị nkwa nkwụsi ike. Kpọchie ụdị ndị ahụ kpọmkwem ma tụọ anya nkwalite ga-emebi ndakọrịta.

## Nchịkọta ngwa ngwa

* **Zebra** ma ọ bụ **Zakura** na-akwado chain. **Zinder** na-edepụta ihe node nwere ma na-ejere ya ndị ahịa ozi.
* Ụzọ abụọ e si jikọọ: API gRPC nke Zinder n’onwe ya bụ `WalletQuery`, na ihe nkwụnye dị iche nke na-eji usoro `CompactTxStreamer` nke lightwalletd, ka e-akpa ego e wuru maka lightwalletd nwee ike jikọọ na ya n’enweghị mgbanwe koodu.
* Agụmagụ ọ bụla na-ejikọta na otu ọnọdụ chain (“epoch”), ya mere otu ngwugwu mmekọrịta anaghị agwakọta data sitere n’ọnụ chain abụọ na-asọrịta mpi. Igodo na nyocha nke e chebere echebe na-anọ n’ime e-akpa ego.
* E wuru ya maka otu onye na-arụ ọrụ na-agba otu node ma na-ejere ọtụtụ ndị na-eji ya ozi. A ga-etinye ebe njedebe ọha n’azụ TLS, nyocha njirimara na oke ọnụego nke gị. Foundation na-arụkwa ebe njedebe TLS ọha maka ma usoro lightwalletd ma API obodo.
* Mwepụta na-abịa ngwa ngwa (site na 0.7.0 ruo 0.12.0 n’agbata 10 na 14 Nọvemba 2026), ọtụtụ n’ime ha mekwara mgbanwe na-emebi ndakọrịta. Gụọ ndekọ mgbanwe tupu nkwalite ọ bụla.
* N’ule arụmọrụ Mainnet nke Foundation, Zinder nyere ihe dị ka okpukpu 8 nke ọsọ iweghachi data n’otu oge ma e jiri ya tụnyere Go lightwalletd, ma wuo ndeksi ya n’ime nkeji 42 (ihe dị ka okpukpu 6 ngwa ngwa karịa Go lightwalletd).

## Ebe Zinder dabara

E-akpa ego ọkụ anaghị agwa full node okwu ozugbo. Ha na-arịọ indexer maka blocks mkpirikpi, ọnọdụ osisi na data Azụmahia (lee [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)). E nwere ọtụtụ indexer na gburugburu Zcash ugbu a nwere ike ime nke a:

| Indexer | Asụsụ | Onye na-elekọta | Ya na onye ọ na-ekwurịta | Ihe ndị ọzọ |
|:--|:--|:--|:--|:--|
| lightwalletd | Go | ECC / obodo Zcash | Zebra ma ọ bụ zcashd | Sava mbụ maka e-akpa ego ọkụ |
| [Zaino](/zcash-tech/zaino) | Rust | Zingo Labs | Zebra ma ọ bụ zcashd | Profaịlụ indexer nhọrọ n’ime nchịkọta Z3 |
| [Ztreamer](https://github.com/zcashlabs/ztreamer) | Rust | zcashlabs | Node Zakura agbakwunyere n’ime ya | Lee ule arụmọrụ [Zaino na Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer) |
| **Zinder** | Rust | Zcash Foundation | Zebra 7.1.0 ma ọ bụ Zakura 1.9.0 (archive node) | Ọkwa alpha. API obodo tinyere ihe nkwụnye lightwalletd na agụmagụ nyocha nhọrọ. Ebe njedebe ọha na-arụ ọrụ. |

Akwụkwọ nduzi Zinder na-akọwa nke ọma mgbe ọ bụ nhọrọ kwesịrị ekwesị: ọ na-akacha mma mgbe ohere iji chain kwesịrị ịdịru karịa otu usoro e-akpa ego, jeere ọtụtụ ndị nweere onwe ha ozi, ma ọ bụ nọrọ iche na koodu e-akpa ego ọ bụla. Maka otu e-akpa ego jikọtara ihe niile ọnụ nke ọma, indexer agbakwunyere nwere ike ịdị mfe karịa; onye chọrọ naanị data node nweelarị nwere ike iji RPC nke Zebra ozugbo.

## Otu e si wuo ya

E haziri Zinder ka ọ bụrụ isi na plugins. Isi ya na-agụ chain otu ugboro site na node, wuo ndeksi bụ isi, ma na-eme ka ndeksi ahụ bụrụ nke ziri ezi ka blocks ọhụrụ na-abịa (gụnyere mgbe chain na-ahazigharị). Ihe ọ bụla na-ekwurịta okwu na e-akpa ego, onye na-enyocha ozi ma ọ bụ ngwa ọzọ bụ plugin nke na-agụ n’otu ndeksi ahụ: plugin lightwalletd na-eji `CompactTxStreamer`, API gRPC obodo `WalletQuery` na-enye ikike sara mbara karị, plugins nyocha / CipherScan ndị ọzọ bụkwa nhọrọ ma na-ejere ihu ọrụ ndị ọzọ ozi. Plugins ole ọ bụla nwere ike ịkekọrịta otu ndeksi ahụ.

Zinder na-ekewa ọrụ ahụ n’usoro mmemme dị iche iche, nke ọ bụla nwekwara otu ọrụ:

| Usoro mmemme | Ọrụ |
|:--|:--|
| `zinder-ingest` | Naanị ya na-ede n’ebe nchekwa chain bụ isi (RocksDB). Ọ na-agbaso node, na-elekọta nhazigharị chain, ma na-emelite ọnọdụ mempool mgbe niile |
| `zinder-projector` | Naanị ya na-ede n’ebe nchekwa e-akpa ego. Ọ na-ewu ma na-agbaso nlele chain e mere ka ọ dabara n’e-akpa ego |
| `zinder-query` | Na-eje ozi API gRPC obodo `WalletQuery` |
| `zinder-compat-lightwalletd` | Na-eje ozi API `CompactTxStreamer` nke lightwalletd site n’iji otu data ahụ |

Akụkụ nyocha nhọrọ (`zinder-explorer` tinyere `ExplorerQuery`) na-eje ozi nchịkọta blocks, nkọwa Azụmahia, nlele mempool na ọchụchọ; ihe nkwụnye nhọrọ na-ejekwa API REST na WebSocket nke onye na-enyocha ozi CipherScan ozi. Ọ dịghị nke ọ bụla n’ime ha so n’ihe oyiyi mwepụta ahụ.

Usoro mmemme ọ bụla na-enye `/healthz`, `/readyz` na `/metrics`. Ndị na-agụ data na-akọ na ha dị njikere naanị mgbe mbipụta ha nke ebe nchekwa chain na ebe nchekwa e-akpa ego dabara kpọmkwem n’otu ọnọdụ chain ahụ.

E-akpa ego ihe nchọgharị nwere ike jikọọ ozugbo: API gRPC nke ọ bụla na-anabata gRPC-Web na ndabara, na-ejekwa ihe nchọgharị ozi ozugbo e setịpụrụ `cors_origins`. Indexer na-aga n’ihu ịza ajụjụ data echekwara mgbe node adịghị arụ ọrụ, ọ na-akwadokwa ịgbanwe gaa n’ọrụ nnata data na mgbasa ozi site n’ụzọ ndabere n’ofe nodes ndị e nyere asambodo. Mgbe e wuchara archive node mbụ, ọ nwere ike iso pruned node; ebe nchekwa e wuru ka ọ na-edobe blocks niile na-aga n’ihu na-eje ozi akụkọ ihe mere eme zuru ezu.

## Ụzọ e si jikọọ

### Ebe njedebe ọha Foundation

Zcash Foundation na-arụ ebe njedebe TLS ọha ị nwere ike iji n’etinyeghị ihe ọ bụla n’ọrụ:

| Ihe ị na-ewu | Mainnet | Testnet |
|:--|:--|:--|
| E-akpa ego na-eji lightwalletd ekwurịta okwu | https://lwd.zfnd.org:443 | https://testnet.lwd.zfnd.org:443 |
| Ngwa na-eji API obodo nke Zinder | https://zinder.zfnd.org:443 | https://testnet.zinder.zfnd.org:443 |

Ọ bụrụ na e-akpa ego gị na-enye gị ohere ịhọrọ sava, tinye URL lightwalletd ma jiri ya dị ka ọ na-adị.

* **E-akpa ego ọkụ ndị dị adị** na-edobe njikọ lightwalletd ha ma jikọọ ya na `zinder-compat-lightwalletd`. Akwụkwọ nduzi Zinder na-ekewa ndakọrịta usoro na nkwado: a na-ewere e-akpa ego a kpọrọ aha dị ka nke akwadoro naanị mgbe mwepụta ya dị ugbu a gafesịrị asambodo site na mmalite ruo na njedebe. Mwepụta 0.10.0 doziri mpaghara ụdị usoro `GetLightdInfo` ka Zingo nwee ike ime mmekọrịta.
* **Ndị ahịa obodo** na-akpọ `zinder-query` maka agụmagụ jikọtara na otu ọnọdụ, blocks mkpirikpi, iyi ihe omume chain na mempool, na nsonaazụ mgbasa ozi nwere ihe kpatara ajụjụ jụrụ nke nwere ụdị akọwapụtara.
* **Ngwa Rust** na-eji crate `zinder-client`, SDK nke na-ebute njikọ dịpụrụ adịpụ ụzọ ma na-ejikọ na `zinder-query` n’etinyeghị nchịkọta nchekwa data.
* **Ndị na-enyocha ozi na sistemụ azụ** na-ejikọta agụmagụ e-akpa ego na akụkụ `ExplorerQuery` nhọrọ.

## Ịrụ ya n’ọrụ

Ntuziaka mmalite ngwa ngwa nke ebe mmalite ya na-amalite node site na nchịkọta [Z3 stack](/zcash-tech/z3-stack) wee Zinder ya na Docker Compose site na checkout Zinder:

```bash
# In the Z3 checkout
Z3_NETWORK=testnet docker compose up -d

# In the Zinder checkout
docker compose --env-file deploy/.env.testnet \
  -f deploy/docker-compose.yml up -d --build
```

Faịlụ env maka Mainnet na maka node Zakura (`deploy/.env.zakura-mainnet`, `deploy/.env.zakura-testnet`) dị n’akụkụ ya. Kemgbe 0.11.0, faịlụ Compose anaghịzi ewere na a na-eji Z3: faịlụ env ga-akọwa netwọkụ node, olu cookie na adreesị RPC.

Ports ndabara nke kọmputa nnabata (Testnet na-agbakwunye 10000):

| Ọrụ | Mainnet | Testnet |
|:--|:--|:--|
| gRPC obodo `WalletQuery` | 9102 | 19102 |
| gRPC dakọtara na lightwalletd | 9067 | 19067 |
| Njikere: ingest / projector / query / compat | 9105 / 9110 / 9106 / 9107 | 19105 / 19110 / 19106 / 19107 |

Ports e-akpa ego abụọ ahụ jikọtara na loopback. Lelee ha site na:

```bash
grpcurl -plaintext -d '{}' 127.0.0.1:19102 zinder.v1.wallet.WalletQuery/ServerInfo
grpcurl -plaintext -d '{}' 127.0.0.1:19067 cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLightdInfo
```

Ụzọ ndị ọzọ e si tinye ya n’ọrụ:

* **Ihe oyiyi mwepụta** na `ghcr.io/zcashfoundation/`: usoro mmemme anọ ahụ, tinyere `zinder-wallet-serving` (ingest, projector na native query n’otu akpa maka kọmputa nnabata nwere ike itinye otu olu n’otu akpa; enweghị ihe nkwụnye lightwalletd) na `zinder-canonical-runtime` (ingest naanị).
* **Linux mmemme ọnụọgụ abụọ** maka x86-64 (chọrọ CPU x86-64-v3) na AArch64, nwere glibc 2.34 ma ọ bụ nke ọhụrụ. Debian 12 bụ ntọala a kwadoro. Mwepụta nke ọ bụla na-ebuga SBOM na ihe akaebe mmalite SLSA nwere akara mbinye aka.

### Ihe node ga-enyerịrị

* **Archive node.** Kemgbe 0.11.0, `zinder-ingest` na-ajụ ịmalite mgbe ejikọrọ ya na pruned node. Mgbe owuwu mbụ gasịrị, Zinder nwere ike iso pruned node; naanị ebe nchekwa e wuru ka ọ na-edobe blocks niile nwere ike ije ozi ozi Azụmahia node mechara bepụ.
* Zebra **7.1.0** ma ọ bụ Zakura **1.9.0**. Ndị a bụ ụdị node abụọ ụzọ mwepụta na-enye asambodo.
* Maka oyiyi `zinder-wallet-serving`, ebe njedebe gRPC indexer nke node (`ZINDER_NODE__INDEXER_GRPC_ADDR`, `indexer_listen_addr` nke Zebra, port 8155 na Mainnet). Indexer Zakura dị n’adreesị na-abụghị loopback chọrọ TLS nke akụkụ abụọ, nke Zinder na-akwado kemgbe 0.11.0.
* A na-akwado ịgbanwe gaa na node ọzọ ma nke mbụ daa: indexer na-aga n’ihu ịza ajụjụ data echekwara mgbe node adịghị arụ ọrụ, ma nwee ike ịgbanwe ụzọ nnata data na mgbasa ozi n’ofe nodes ndị e nyere asambodo.

### Nhazi nha Mainnet

Site n’akwụkwọ usoro ọrụ maka ije ozi e-akpa ego:

* Opekempe **8 GB nke ebe nchekwa**. Ọnụọgụ kacha elu a tụrụ: ingest ihe dị ka 2.6 GiB, projector ihe dị ka 2.7 GiB mgbe ọ na-ewu, query ruru ihe dị ka 1.4 GiB.
* Hapụ ihe dị ka **130 GB ohere efu** n’olu ahụ mgbe e wuru ebe nchekwa e-akpa ego Mainnet.
* Otu owuwu Mainnet a tụrụ site na genesis were ihe dị ka **awa anọ** maka ebe nchekwa chain (ebe a na-arụ ọrụ nwa oge dị ihe fọrọ nke nta ka ọ bụrụ 310 GB) na **ihe karịrị awa abụọ** maka ebe nchekwa e-akpa ego. Oge ngwụcha owuwu e tinyere n’ụdị e kesara dabara naanị Testnet: bulie ha ka ha bụrụ opekata mpe 24 h na 12 h maka Mainnet, ma ọ bụghị ya, owuwu ahụ ga-amalitegharị ma ọ gaghị agwụ. N’ule ndị Foundation mere ka e mesịrị, ndeksi zuru ezu dị njikere ije ozi n’ime nkeji 42.

## Ihe ndị dị mkpa ịmara gbasara mwepụta

| Ụdị | Ụbọchị | Ihe gbanwere nye ndị na-arụ ọrụ |
|:--|:--|:--|
| 0.7.0 | 2026-11-10 | Ebuliri windo nhazigharị chain ndabara ruo blocks 1000, omimi nke Zebra 7 na Zakura ji emechi blocks. Mgbanwe a enweghị ike ịlaghachi azụ: mwepụta ochie enweghị ike imepe ebe nchekwa ndị e buliri ogo ha |
| 0.9.0 | 2026-11-12 | Oyiyi `zinder-wallet-serving` na `zinder-canonical-runtime` ọhụrụ |
| 0.10.0 | 2026-11-13 | **Mwepụta mbụ nke na-atụgharị blocks NU7 ka a gụọ ha.** 0.9.0 na nke gara aga na-akwụsị na block NU7 mbụ. Ndogharị protocol obodo 8: kwalite ingest na query ọnụ, tinyere ndị ahịa obodo |
| 0.11.1 | 2026-11-14 | E nyere Zakura 1.8.6 asambodo n’akụkụ Zebra 7.0.0; TLS nke akụkụ abụọ ruo na indexer node; a jụrụ pruned nodes. E wepụtara 0.11.0 naanị dịka crates, ya mere tinye 0.11.1 n’ọrụ |
| 0.12.0 | 2026-11-14 | Ndozi njikere na mmechi; nrụgharị data onye na-enyocha ozi dị ngwa ma kwụsịtụ mgbe ohere diski na-ebelata |

Mwepụta ndị mechara (n’ihe dị ka mmalite Mainnet na 1 Disemba 2026) gbakwunyere njikere ebe njedebe ọha, ịgbanwe gaa na node ọzọ, nkwado ihe nchọgharị/gRPC-Web na njirimara arụmọrụ e tụrụ. Na-agụ ndekọ mgbanwe mgbe niile tupu nkwalite.

## Mmejọ ndị a na-emekarị

**Iwere ya dị ka sọftụwia dị njikere maka mmepụta.** Ọrụ a na-akpọ onwe ya alpha. N’okwu nke ya, “ntinye Compose mpaghara na-aga nke ọma abụghị n’onwe ya asambodo maka mmepụta”.

**Iji pruned node jikọọ ya.** Ingest na-apụ mgbe ọ malitere. Jiri archive Zebra ma ọ bụ node Zakura maka owuwu mbụ.

**Imepe ports gRPC ozugbo n’ịntanetị.** E jikọtara ports e-akpa ego abụọ ahụ na loopback n’ihi ihe kpatara ya. Tinye TLS, nyocha njirimara, oke ọnụego na oke ojiji n’ime proxy ị na-achịkwa tupu imepe ports ndị ahụ n’ịntanetị. Họrọ ebe njedebe ọha Foundation ma ọ bụrụ na ha na-egbo mkpa gị.

**Ịkwalite otu usoro mmemme n’otu oge.** Ọtụtụ mwepụta na-agbanwe ndogharị protocol obodo ma ọ bụ usoro ebe nchekwa. Kwalite ọrụ Zinder ọnụ, ma melitekwa ndị ahịa obodo n’otu oge ahụ.

**Iche na e-akpa ego na-akwado n’ihi na ọ na-eji usoro ahụ.** Ihe nkwụnye lightwalletd na-eji usoro ahụ, mana Zinder na-ekwu na ọ na-akwado e-akpa ego a kpọrọ aha naanị mgbe a kwadoro mwepụta e-akpa ego ahụ dị ugbu a site na mmalite ruo na njedebe.

## Ibe ndị metụtara ya

* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) — ihe sava e-akpa ego ọkụ na-arụ na ihe ọ nwere ike ịhụ
* [Zaino](/zcash-tech/zaino) — indexer Rust nke Zingo Labs
* [Ule arụmọrụ Indexer: Zaino megide Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer)
* [Z3 Stack](/zcash-tech/z3-stack) — Zebra + Zallet, nhazi node ntuziaka mmalite ngwa ngwa Zinder ji
* [Zebra Full Node](/zcash-tech/zebra-full-node) na [Zakura Node](/zcash-tech/zakura-node) — nodes abụọ Zinder na-enye asambodo

## Ebee ka m nwere ike ịmụtakwu?

* Ebe nchekwa GitHub [Zinder](https://github.com/ZcashFoundation/zinder)
* Mwepụta [Zinder](https://github.com/ZcashFoundation/zinder/releases) na [ndekọ mgbanwe](https://github.com/ZcashFoundation/zinder/blob/main/CHANGELOG.md)
* [Otu Zinder si arụ ọrụ](https://github.com/ZcashFoundation/zinder/blob/main/docs/architecture/overview.md)
* [Isetinye Zinder](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying.md) na [itinye ya n’ọrụ na VM](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying-on-a-vm.md)
* [Ọkwa ọkwa Foundation (1 Disemba 2026)](https://zfnd.org/zinder-one-index-for-every-wallet-explorer-and-operator/)
* [Nsonaazụ arụmọrụ ọha](https://perf.zinder.zfnd.org/)

**Emelitere ikpeazụ:** Disemba 2026
