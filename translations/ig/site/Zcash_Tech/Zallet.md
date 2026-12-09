<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie ibe"/>
</a>

# Zallet

Zallet bụ e-akpa ego full-node Zcash e dere na Rust. Ọ nọchiri e-akpa ego e tinyeburu n'ime `zcashd`. Mgbe `zcashd` kwụsịrị nkwado ya na 18 July 2026 n'ogo block 3417100, e kewara ọrụ consensus na nke e-akpa ego: **Zebra** ma ọ bụ **Zakura** na-akwado chain, ebe **Zallet** na-ejide igodo, na-enyocha note, ma na-enye JSON-RPC nke e-akpa ego.

Zallet ka nọ na **beta**. E nyochabeghị ya nke ọma. Mgbanwe ndị na-emebi ndakọrịta nwere ike ime ka a hichapụ e-akpa ego ma mepụta ya ọzọ. Ejila ya dị ka ebe nchekwa ego maka nnukwu ego ZEC ma ọ bụrụ na ị gụghị ịdọ aka ná ntị gbasara nchekwa dị na [AkwụkwọZallet](https://zcash.github.io/zallet/).

---

## Nchịkọta dị mkpirikpi

- Zallet bụ **e-akpa ego RPC full-node**, ọ bụghị e-akpa ego light nke ekwentị ma ọ bụ node consensus.
- Ọ nọchiri akụkụ e-akpa ego nke `zcashd`. Akụkụ node bụ [Zebra](/zcash-tech/zebra-full-node) ma ọ bụ [Zakura](/zcash-tech/zakura-node).
- E dere ya na **Rust**, ikike iji ya dịkwa n'okpuru MIT / Apache-2.0; a na-elekọta ya na [zcash/zallet](https://github.com/zcash/zallet).
- Mbipụta ọhụrụ e wepụtara: **v0.1.0-beta.4** (2 November 2026). Ọ na-arụ ọrụ na [NU7](NU7.md) ma chọọ `zebrad` **7.0.0 ma ọ bụ nke ka ọhụrụ**.
- Ọ na-agụ data chain site n'otu backend, **zebra**: `ReadStateService` megide ndekọ ọnọdụ nke `zebrad` dị n'otu igwe, tinyere JSON-RPC nke Zebra. E wepụrụ backend Zaino na v0.1.0-beta.4.
- Ọ na-enye akụkụ nke **JSON-RPC dakọtara na zcashd**. Ụfọdụ ụzọ agbanweela; a hapụrụ ụfọdụ n'ebumnobi.
- A na-eji **age** ezobe ihe ọmụma igodo mgbe niile. Akụkọ Azụmahia, Adreesị, na igodo nlele na-edobeghị nzobe dị na `wallet.db`.
- Ọ na-ewepụta faịlụ mmemme abụọ n'otu ebe nchekwa e binyere aka: `zallet` (mmalite mmemme) na `zallet-zebra`. **Linux naanị** maka imekọrịta e-akpa ego: ọ dịghị chain backend na-agba na macOS ma ọ bụ Windows ugbu a.
- `zallet backup` (agbakwunyere na beta.4) na-ewere foto data na-agbanwe agbanwe nke e-akpa ego na-agba ọsọ ma ọ bụ kwụsịrị.
- Akwụkwọ ntuziaka gọọmentị: [AkwụkwọZallet](https://zcash.github.io/zallet/).

---

## Ihe mere Zallet ji dị

`zcashd` jikọtara node consensus sitere na Bitcoin Core na e-akpa ego n'otu usoro mmemme. Nhazi ahụ adịghịzi.

| Ọrụ | Nhazi ochie | Nhazi ugbu a |
|------|-------------|---------------|
| Consensus / P2P | `zcashd` | Zebra (`zebrad`) ma ọ bụ Zakura |
| E-akpa ego / igodo / ego fọdụrụ | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Ndekọ light-client | `lightwalletd` | Zaino ma ọ bụ `lightwalletd` |

Ịkewapụ e-akpa ego na node pụtara na:

- Enwere ike ịgbanwe mmemme node (Zebra ma e jiri ya tụnyere Zakura) n'ebughị igodo.
- Nyocha e-akpa ego na ikike imefu ego dị n'usoro mmemme a pụrụ ichekwa iche.
- Ihe RPC pụtara nwere ike ịgbanwe gaa n'akụkụ akaụntụ ZIP 32, Unified Addresses, na PCZT kama ịnọgide n'iwu ochie nke `zcashd`.

Zallet bụ e-akpa ego e zubere maka ndị na-arụ ọrụ ndị na-ejibu `zcashd` dị ka e-akpa ego na-eji igodo mgbe niile, backend exchange, faucet, ma ọ bụ e-akpa ego a na-eji akwụ ụgwọ ịgwụputa.

---

## Ọnọdụ

Zallet nọ na **beta**. E depụtara Zallet v0.1.0-beta.2 (July 28, 2026) dị ka nke nwere ike ịrụ ọrụ na Ironwood n'ime ihe ndekọ e-akpa ego nke [Zcash Community Forum](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Ma ihe ndekọ ahụ ma AkwụkwọZallet ekwughị maka NU7.

Ihe nke a pụtara n'omume:

- Mgbanwe ndị na-emebi ndakọrịta nwere ike ịpụta na beta ọ bụla. Ị nwere ike ihichapụ ndekọ data ma malite ọzọ.
- Ebugabeghị ụzọ RPC niile nke e-akpa ego `zcashd`.
- Ihe ụfọdụ ụzọ e bufere pụtara dị iche na `zcashd`. Ndị jikọtara mmemme ha na ya ga-agụ ibe [ihe pụtara agbanweela](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- A ka na-arụ ọrụ na crates, e nyochabeghịkwa ha nke ọma.
- Zallet **abụghị** ọba akwụkwọ Rust. Enweghị nkwa ọ bụla ma ọ bụrụ na ị dabere na ya dị ka ọba akwụkwọ.

Zipụ nzaghachi na nsogbu [GitHub](https://github.com/zcash/zallet/issues/new) ma ọ bụ n'ọwa `#wallet-dev` dị na [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

A na-eme atụmatụ ịbanye n'ọkwa kwụsiri ike ma emechaa, mgbe ụzọ RPC e zubere dị. A ga-atụ anya ka ndị na-akpọ ya gbanwee gaa n'ụzọ nke Zallet, gụnyere ọdịiche ihe pụtara e depụtara.

---

## Nhazi

E kewara Zallet n'ọtụtụ Cargo workspace ka backend chain nke ọ bụla nwee ike iso usoro dependency nke ya. Kemgbe v0.1.0-beta.4, ọ bụ naanị backend zebra ka a na-enye.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Mmemme abụọ ahụ na-emepe otu `wallet.db`. Ruo na v0.1.0-beta.3, e nwekwara backend `zallet-zaino`. Ọ bụrụ na `zallet.toml` gị kwuru `backend = "zaino"`, gbanwee ya ka ọ bụrụ `backend = "zebra"`. Ọ dịghị mkpa ịgbanwe ndekọ e-akpa ego, a pụkwara ihichapụ folda ochie `zaino` dị na ndekọ data.

Backend zebra na-agụ ndekọ ọnọdụ nke `zebrad` ozugbo, ya mere ọ chọrọ `zebrad` e ji njirimara `indexer` wuo, tinyere ndekọ ọnọdụ ya **n'otu igwe**. Zallet dị n'otu akpa mmemme nke na-ekwurịta okwu na `zebrad` dị n'akpa mmemme ọzọ site na netwọk enweghị nhazi a na-akwado ruo mgbe e wepụtara backend netwọk naanị ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Nhazi a na-ejikarị:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet bụ **e-akpa ego full-node**: ọ na-atụ anya node mpaghara na-akwado chain. Ọ bụghị light client. Maka e-akpa ego light na sava compact-block, lee [Zaino](/zcash-tech/zaino) na [Node Lightwallet](/zcash-tech/lightwallet-nodes).

Ngwakọta Z3 nke Zcash Foundation[](https://github.com/ZcashFoundation/z3) na-agba Zebra + Zallet ọnụ, tinyere Zaino nwere ike ịrụ ọrụ naanị ya maka light client ndị si n'èzí. Foto mmemme ọ kpara akpa tupu NU7 na Zallet beta.4: gụọ [Nhazi Z3](Z3_Stack.md) tupu i jiri ya.

---

## Akaụntụ, Adreesị, na igodo

E wuru Zallet gburugburu akaụntụ ZIP 32, ọ bụghị otu akaụntụ zoro ezo nke `zcashd`.

- E-akpa ego nwere ike ịnwe **okwu ncheta BIP 39 ọtụtụ**. Okwu ncheta nke ọ bụla bụ mgbọrọgwụ imefu ego nke ya, a na-amata ya site na **mbipụta mkpịsị aka seed** (`zip32seedfp1…`).
- A na-ewepụta **akaụntụ** site na seed site n'iji nọmba ndeksi akaụntụ ZIP 32. N'ime otu ihe Zallet, ha nwekwara **UUID** nke mpaghara. Ihe a na-eji amata akaụntụ n'ebe dị iche iche bụ `(seedfp, account index)`.
- Adreesị bụ **Unified Addresses nke ZIP 316**, a na-emepụta ha site na `z_getaddressforaccount`. Otu akaụntụ nwere ike inwe ọtụtụ Adreesị dị iche iche; enweghị ike ijikọ ndị nnata e chebere echebe na chain.
- Igodo imefu ego e bubatara (`z_importkey`) na Adreesị e ji ele naanị (`z_importaddress`) na-aghọ akaụntụ UUID nke okwu ncheta ọ bụla anaghị ekpuchi.
- Enwere ike ibupụ ma bubata igodo nlele (`z_exportviewingkey`, `z_importviewingkey`), gụnyere igodo nlele zuru ezu jikọtara ọnụ na igodo nlele nke mbata.

E mebeghị `getnewaddress`. Jiri `z_getnewaccount` na `z_getaddressforaccount`.

Ọ bụrụ na agbanyere `keystore.require_backup` (ụdị e bufere nke `zcashd`’s `walletrequirebackup`), Zallet anaghị anabata iwepụta ikike imefu ego ọhụrụ site na mnemonic nke ekwenyebeghị na ndabere ya.

---

## Nzobe ederede na ndabere data

A na-ezobe ihe ọmụma igodo **mgbe niile**. Enweghị ọnọdụ a na-ejighị nzobe, enweghịkwa RPC `encryptwallet` — a kwadobeghị usoro `zcashd` ahụ nke ọma.

- Mgbe a na-ahazi ya, a na-emepụta njirimara **age**, ụzọ ndabere ya bụ `{datadir}/encryption-identity.txt`.
- A na-echekwa okwu ncheta na igodo imefu ego e bubatara dị ka ederede age ezoro ezo na `wallet.db`.
- A naghị ezobe akụkụ ndị ọzọ nke ndekọ data. Onye nwetara faịlụ ahụ nwere ike ịgụ akụkọ, Adreesị, na igodo nlele.
- Enwere ike iji passphrase kpuchie faịlụ njirimara ahụ (`generate-encryption-identity -p`). Mepee ya site na RPC `walletpassphrase`; kpọchie ya site na `walletlock`.
- Ọ bụrụ na faịlụ njirimara ma ọ bụ passphrase ya efunahụ, a gaghị enwe ike iweghachite igodo imefu ego. Debe ndabere nke faịlụ njirimara ahụ, okwu ncheta niile, na (nke e zoro iche) oyiri `wallet.db` ọ bụla i debere.

Iji aka detuo `wallet.db` mgbe Zallet ka na-agba ọsọ abụghị ụzọ nchekwa ndabere a pụrụ ịtụkwasị obi: SQLite nwere ike imebi. Kemgbe v0.1.0-beta.4, jiri iwu [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Ọ na-ede foto data nke Azụmahia ya dakọtara ma nyochaa iguzosi ike n'ezi ihe, ma e-akpa ego na-agba ọsọ ma ọ bụ kwụsịrị. Ọ bụrụ na i nye ya ndekọ, ọ na-akpọ faịlụ ahụ `zallet-wallet-backup-<UTC time>.db`, ọ dịghịkwa mgbe ọ na-edegharị faịlụ dị adị. Ọ bụrụ na ide data e-akpa ego na-aga n'ihu (dịka mgbe a na-eme mmekọrịta mbụ) na-eme ka o malitegharịa ọrụ iṅomi ahụ ugboro ugboro, ọ ga-akwụsị mgbe nkeji iri gasịrị: gbalịa ọzọ ma emechaa ma ọ bụ buru ụzọ kwụsị e-akpa ego. Ndabere data ahụ **anaghị** agụnye faịlụ njirimara age. Chekwaa faịlụ ahụ otu ugboro, debe ya iche na ndabere ndekọ data, n'ihi na onye ji ha abụọ nwere ike ịkọwa igodo ndị ezoro ezo.

---

## JSON-RPC

Zallet na-akwado akụkụ ụfọdụ nke RPC e-akpa ego `zcashd` site na HTTP na Basic auth. Jikọta ya na loopback. Ekwesịrị iji ọwara e zoro ezo mee njikọ site n'ebe dị anya. `rpc.allow_insecure_remote_bind` dị, ọ dịkwa ize ndụ.

Ọdịiche ndị dị mkpa ma e jiri ya tụnyere `zcashd`:

- Ubi ego fọdụrụ na `getwalletinfo` tọgbọ chakoo. Jiri `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- A na-agbakọ ugwo dịka **ZIP 317** si dị. Enweghị `settxfee`.
- A na-agbanwe usoro iwu imefu ego gaa n'iji **PCZT** (Azụmahia Zcash E Kere N'akụkụ, ZIP 374). E tinyela RPC PCZT na usoro beta.
- **Mkpọchi mmekọrịta** zuru ụwa ọnụ na-egbochi RPC ego fọdụrụ na imefu ego mgbe e-akpa ego na-agbalị iru eru ma ọ bụ na-agbake site na reorg (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Ụzọ ndị a hapụrụ n'ebumnobi gụnyere `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, na `encryptwallet`. E depụtara ụzọ ndị nọchiri ha na Akwụkwọ[Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Ihe achọrọ na nsogbu ndị amaara

Site na ibe akwụkwọ [Zebra gbasara Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Dakọtara ụdị nsụgharị.** Zallet 0.1.0-beta.3 na-agụ usoro ndekọ data 28, nke Zebra 6.x na-ede. Zebra 7.0.0 na-ede usoro 29, ya mere backend `zebra` nke beta.3 enweghị ike ịgụ ọnọdụ ya (ntuziaka nkwalite nke Zebra kwuru na backend `zaino` anaghị emetụta). NU7 chọrọ Zebra 7.0.0 ma ọ bụ nke ka ọhụrụ, ya mere lelee ihe ndekọ mbipụta nke Zallet maka ụdị Zebra a na-akwado tupu i kwalite nke ọ bụla.
- **Otu igwe.** Zallet na-agụ ndekọ nchekwa nke zebrad ozugbo, ya mere ọ ga-agba n'otu igwe ahụ na zebrad. Backend dị n'ebe dị anya bụ naanị atụmatụ ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Iwulite indexer.** A ga-eji njirimara `indexer` wuo zebrad. A naghị etinye ya na mmemme mbipụta ma ọ bụ foto Docker e bipụtara. Ọ bụrụ na e tinyeghị ya, Zallet ga-amalite ma gụọ ndekọ Azụmahia imefu ego tọgbọ chakoo.
- **Debe indexer na nzuzo.** Ọrụ indexer gRPC enweghị nyocha ikike. Jikọta ya na loopback (akwụkwọ ahụ na-eji 127.0.0.1:8230, ebe JSON-RPC dị na 127.0.0.1:8232).
- **Backend.** Akwụkwọ ahụ kwuru na site na mbipụta na-esochi beta.3, Zebra bụ naanị backend chain nke Zallet. Backend Zaino a kọwara n'okpuru metụtara beta.3 na ndị bu ya ụzọ.

---

## Malite iji ya

Ụzọ ntinye gọọmentị (ngwugwu Debian, Docker, faịlụ mmemme e wepụtara) dị na [ntuziaka ntinye](https://zcash.github.io/zallet/guide/installation/index.html). A na-akpọ ebe nchekwa mbipụta `zallet-v<version>-linux-<amd64|arm64>.tar.gz` ma nwee `zallet` na `zallet-zebra`. A na-ebipụta foto mmemme Docker dịka `zodlinc/zallet`.

Usoro kacha nta iji mepụta e-akpa ego ọhụrụ:

```bash
# data directory; default is $HOME/.zallet
zallet -d /path/to/zallet/datadir example-config > /path/to/zallet/datadir/zallet.toml
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

Jiri `validator_address` gosi `[indexer]` ebe njedebe JSON-RPC mpaghara nke `zebrad` dị. Achọrọ ya; adịghịkwa etinye localhost dịka uru ndabere. Backend zebra chọkwara `[indexer.read_state_service]` na `zebrad` 7.0.0 ma ọ bụ nke ka ọhụrụ e ji njirimara `indexer` wuo, nke ndekọ ọnọdụ ya dị n'otu igwe, ka Zallet nwee ike ịgụ ọnọdụ chain ozugbo. `indexer.db_path` haziri naanị backend Zaino e wepụrụ: a na-eleghara ya anya ugbu a ma nye ịdọ aka ná ntị.

Enwere ike iji [StageX](https://codeberg.org/stagex/stagex/) wuo foto mmemme a pụrụ imepụta otu ihe ugboro ugboro (Docker 25+, ebe nchekwa foto image nke containerd, GNU Make).

---

## Isi na zcashd

Debe datadir ochie nke `zcashd` ruo mgbe i kwadoro ego fọdụrụ ma nwalee iweghachite ndabere data.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` dị naanị n'ụdị mmemme e ji njirimara `zcashd-import` wuo. Ịgụ `wallet.dat` chọrọ `db_dump` sitere na **Berkeley DB 6.2**, ụdị `zcashd` ji.

Ntuziaka usoro maka ndị na-arụ ọrụ: [Ntuziaka Mbugharị: zcashd gaa na Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Mmekọrịta Zallet na mmemme ndị ọzọ

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Ihe ọ bụ | E-akpa ego RPC full-node | Sava e-akpa ego e bu ụzọ chebe | E-akpa ego onye ọrụ ikpeazụ | Node consensus | Indexer / nnọchi lightwalletd |
| Ihe ọ nọchiri | E-akpa ego `zcashd` | Ọ bụghị oyiri `zcashd` a pụrụ itinye ozugbo | Ngwa ekwentị/kọmputa | Node `zcashd` | `lightwalletd` |
| Ọ chọrọ node mpaghara | Ee | Ee (Zebra na ndabara) | Mba (light client) | Ọ bụ node n'onwe ya | Ee |
| Ndakọrịta RPC nke zcashd | E mere ya ka ọ bụrụ ụzọ ndakọrịta | Naanị akụkụ ole na ole ahọpụtara | Adịghị mkpa | Ụfọdụ / ọnọdụ ndakọrịta Zakura | API dị iche |
| Ụdị njide igodo | Onye na-arụ ọrụ na-ejide igodo na `wallet.db` | Sava a pụrụ iweghachite site na seed | Igodo ngwaọrụ onye ọrụ | Enweghị e-akpa ego | Enweghị igodo |

Zallet na **zecd** nwere ike ịnọ n'ihu Zebra. Họrọ Zallet ma ọ bụrụ na ịchọrọ ihu RPC e-akpa ego `z_*` na ụzọ isi si na `wallet.dat` kwaga. Họrọ zecd ma ọ bụrụ na ịchọrọ sava e bu ụzọ chebe nke na-abụghị n'ụzọ doro anya oyiri `zcashd`.

E nwekwara ngwaahịa maka ndị ahịa na [zallet.io](https://www.zallet.io/) nke ji otu aha ahụ. Ngwa ahụ abụghị ọrụ a.

---

## Ibe ndị metụtara ya

- [Node Full](/zcash-tech/full-nodes) — Zebra, Zakura, na node ochie `zcashd`
- [Zebra Node Full](/zcash-tech/zebra-full-node) — backend ndabere node Zallet na-agụ
- [Zakura Node](/zcash-tech/zakura-node) — node ọzọ na-akwado chain
- [Zaino](/zcash-tech/zaino) — indexer na sava light-client (abụghịzi backend Zallet kemgbe beta.4)
- [Nhazi Z3](Z3_Stack.md) — ngwakọta Zebra + Zallet
- [zecd](/zcash-tech/zecd) — ụdị nhazi sava e-akpa ego ọzọ na librustzcash
- [ZcashImekọrịta E-akpa Ego](/zcash-tech/zcash-wallet-syncing) — otú e-akpa ego e chebere echebe si enyocha chain
- [Igodo Nlele](/zcash-tech/viewing-keys)

## Ihe enyemaka

- [AkwụkwọZallet](https://zcash.github.io/zallet/)
- [zcash/zallet na GitHub](https://github.com/zcash/zallet)
- [Mbipụta](https://github.com/zcash/zallet/releases) · [Ndekọ mgbanwe v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Ihe JSON-RPC pụtara agbanweela](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub ntuziaka mbugharị](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub ntuziaka Pi nke Raspberry (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (ngwakọta Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
