<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# Zallet

Zallet bụ e-akpa ego full-node [full-node wallet] Zcash e dere na Rust. Ọ bụ ihe nọchiri e-akpa ego e tinyebu n'ime `zcashd`. Mgbe `zcashd` kwụsịrị nkwado ya na 18 July 2026 n'ogo block 3417100, e kewara ọrụ consensus na nke e-akpa ego: **Zebra** ma ọ bụ **Zakura** na-enyocha chain, ebe **Zallet** na-ejide igodo, na-enyocha note, ma na-enye JSON-RPC e-akpa ego.

Zallet ka nọ ugbu a na **beta**. E nyochabeghị ya nke ọma. Mgbanwe ndị nwere ike imebi ihe nwere ike ịchọ ka ihichapụ e-akpa ego ma mepụta ya ọzọ. Ejila ya dịka ebe nchekwa ego nke mmepụta maka nnukwu ego ZEC tupu ị gụọ ịdọ aka ná ntị nchekwa dị na [AkwụkwọZallet](https://zcash.github.io/zallet/).

---

## TL;DR

- Zallet bụ **e-akpa ego RPC full-node**, ọ bụghị e-akpa ego mobile light, ọ bụghịkwa consensus node.
- Ọ na-anọchi akụkụ e-akpa ego nke `zcashd`. Akụkụ node bụ [Zebra](/zcash-tech/zebra-full-node) ma ọ bụ [Zakura](/zcash-tech/zakura-node).
- E dere ya na **Rust**, ikike iji ya abụọ bụ MIT / Apache-2.0, a na-elekọta ya na [zcash/zallet](https://github.com/zcash/zallet).
- Mwepụta kacha ọhụrụ e bipụtara: **v0.1.0-beta.4** (2 November 2026). Ọ na-eso [NU7](NU7.md) ma chọọ `zebrad` **7.0.0 ma ọ bụ nke ọhụrụ**.
- Ọ na-agụ data chain site n'otu backend, **zebra**: `ReadStateService` megide ndekọ ọnọdụ nke `zebrad` dị n'otu igwe, yana JSON-RPC nke Zebra. E wepụrụ backend Zaino na v0.1.0-beta.4.
- Ọ na-enye akụkụ JSON-RPC dakọtara na **zcashd**. Ụfọdụ ụzọ gbanwere; e wepụrụ ụfọdụ n'ebumnobi.
- A na-eji **age** ezobe ihe igodo mgbe niile. Akụkọ azụmahịa, adreesị, na igodo nlele ka dị n'ezoghị ezo na `wallet.db`.
- E tinyere binary abụọ n'otu archive e binyere aka: `zallet` (launcher) na `zallet-zebra`. Maka ịmekọrịta e-akpa ego, **Linux naanị**: ọ dịghị chain backend na-arụ ọrụ na macOS ma ọ bụ Windows ugbu a.
- `zallet backup` (ọhụrụ na beta.4) na-ewere snapshot na-agbanwebeghị nke e-akpa ego na-arụ ọrụ ma ọ bụ kwụsịrị.
- Akwụkwọ ntuziaka gọọmentị: [AkwụkwọZallet](https://zcash.github.io/zallet/).

---

## Ihe mere Zallet ji dị

`zcashd` chịkọtara consensus node sitere na Bitcoin Core na e-akpa ego n'otu usoro. Nhazi ahụ adịkwaghị.

| Ọrụ | Ngwakọta ochie | Ngwakọta ugbu a |
|------|-----------|---------------|
| Consensus / P2P | `zcashd` | Zebra (`zebrad`) ma ọ bụ Zakura |
| E-akpa ego / igodo / ego fọdụrụ | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Light-client indexer | `lightwalletd` | Zaino ma ọ bụ `lightwalletd` |

Ịwepụ e-akpa ego na node pụtara na:

- Enwere ike ịgbanwe ngwanrọ node (Zebra na Zakura) n'emebughị igodo.
- Nyocha e-akpa ego na ikike imefu ego na-adị n'ime usoro a pụrụ ichekwa iche.
- Ihe RPC pụtara nwere ike ịgbanwe gaa n'iji akaụntụ 32 nke ZIP, Unified Addresses, na PCZT kama ịnọgide na njirimara ochie nke `zcashd`.

Zallet bụ e-akpa ego e mere maka ndị na-arụ ọrụ bụbu ndị na-eji `zcashd` dịka e-akpa ego hot, backend exchange, faucet, ma ọ bụ e-akpa ego na-akwụ ụgwọ mining.

---

## Ọnọdụ

Zallet nọ na **beta**. Edepụtara Zallet v0.1.0-beta.2 (July 28, 2026) dịka nke nwere Ironwood na ndepụta nyochaa e-akpa ego [Zcash Community Forum](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Ndepụta ahụ ma ọ bụ Akwụkwọ Zallet ekwughị NU7.

Ihe nke a pụtara n'omume:

- Mgbanwe nwere ike imebi ihe nwere ike ịpụta na beta ọ bụla. Ị nwere ike ihichapụ ndekọ data ma malite ọzọ.
- Ebugabeghị RPC e-akpa ego `zcashd` niile.
- Ihe ụfọdụ ụzọ ebugara pụtara dị iche na `zcashd`. Ngwakọta ga-agụ [ibe altered-semantics](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- A ka na-arụpụta crates, e nyochabeghịkwa ha nke ọma.
- Zallet **abụghị** ọba akwụkwọ Rust. Enweghị nkwa ma ọ bụrụ na i dabere na ya dịka ọba akwụkwọ.

Zipu nzaghachi na nsogbu [GitHub](https://github.com/zcash/zallet/issues/new) ma ọ bụ ọwa `#wallet-dev` dị na [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

A na-eme atụmatụ ịbanye n'ọkwa stable ma emechaa, mgbe ụzọ RPC e bu n'obi dị. Mgbe ahụ, a ga-atụ anya ka ndị na-akpọ ya kwaga n'ụzọ Zallet, tinyere ndịiche ihe ha pụtara e depụtara n'akwụkwọ.

---

## Nhazi

E kewara Zallet n'ọtụtụ Cargo workspaces ka backend chain ọ bụla nwee ike ịgbaso dependency graph nke ya. Kemgbe v0.1.0-beta.4, naanị backend zebra ka a na-ebunye.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Binary abụọ ahụ na-emeghe otu `wallet.db`. Ruo v0.1.0-beta.3, backend `zallet-zaino` dịkwa. Ọ bụrụ na `zallet.toml` gị na-ekwu `backend = "zaino"`, gbanwee ya ka ọ bụrụ `backend = "zebra"`. Ọ dịghị mkpa ịkwaga nchekwa data e-akpa ego, a pụkwara ihichapụ folda ochie `zaino` dị na ndekọ data.

Backend zebra na-agụ nchekwa data ọnọdụ nke `zebrad` ozugbo, ya mere ọ chọrọ `zebrad` e ji atụmatụ `indexer` wuo, yana ndekọ ọnọdụ ya **n'otu igwe**. Zallet dị n'otu container na `zebrad` dị n'ọzọ na-ekwu okwu n'ofe netwọk enweghị nhazi a kwadoro ruo mgbe backend na-eji netwọk naanị pụta ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Nhazi nkịtị:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet bụ **e-akpa ego full-node**: ọ na-atụ anya node mpaghara na-enyocha azụmahịa. Ọ bụghị light client. Maka e-akpa ego light na sava compact-block, lee [Zaino](/zcash-tech/zaino) na [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

Ngwakọta Zcash Foundation[Z3](https://github.com/ZcashFoundation/z3) na-agba Zebra + Zallet ọnụ, tinyere Zaino kwụụrụ onwe ya ma ọ bụrụ na ndị light client si n'èzí chọrọ ya. E sere onyonyo ya e tinyere aha ụdị ha tupu NU7 na Zallet beta.4: lee [Z3 Stack](Z3_Stack.md) tupu i jiri ya.

---

## Akaụntụ, adreesị, na igodo

E wuru Zallet gburugburu akaụntụ 32 nke ZIP, ọ bụghị otu akaụntụ zoro ezo nke `zcashd`.

- E-akpa ego nwere ike ijide **mnemonic BIP 39 karịrị otu**. Mnemonic nke ọ bụla bụ mgbọrọgwụ ikike imefu ego nke ya, a na-amata ya site na **mkpisiaka seed** (`zip32seedfp1…`).
- A na-enweta **akaụntụ** site na seed site n'iji index akaụntụ 32 nke ZIP. N'ime otu Zallet, ha nwekwara **UUID** nke mpaghara. Ihe e ji amata akaụntụ ebe ọ bụla bụ `(seedfp, account index)`.
- Adreesị bụ **Unified Addresses nke ZIP 316**, nke `z_getaddressforaccount` na-emepụta. Otu akaụntụ nwere ike inwe ọtụtụ adreesị dị iche iche; enweghị ike ijikọ ndị na-anata ego e chebere echebe na on-chain.
- Igodo imefu ego e bubatara (`z_importkey`) na adreesị nlele naanị (`z_importaddress`) na-aghọ akaụntụ UUID nke mnemonic ọ bụla na-adịghị ekpuchi.
- Enwere ike mbupụ na ibubata igodo nlele (`z_exportviewingkey`, `z_importviewingkey`), gụnyere igodo nlele zuru ezu jikọtara ọnụ na igodo nlele mbata.

E tinyebeghị `getnewaddress` n'ọrụ. Jiri `z_getnewaccount` na `z_getaddressforaccount`.

Ọ bụrụ na `keystore.require_backup` agbanyere (ụdị e si kwaga nke `zcashd` `walletrequirebackup`), Zallet anaghị ekwe ka e nweta ikike imefu ego ọhụrụ site na mnemonic nke egosibeghị na akwadoro ndabere ya.

---

## Nzobe ederede na ndabere

A na-ezobe ihe igodo **mgbe niile**. Enweghị ọnọdụ na-enweghị nzobe ederede, enweghịkwa RPC `encryptwallet` — akwadoghị ụzọ `zcashd` ahụ nke ọma.

- Nhazi mbụ na-emepụta njirimara **age**, ụzọ ndabere ya bụ `{datadir}/encryption-identity.txt`.
- A na-echekwa mnemonic na igodo imefu ego e bubatara dịka ederede nzobe age na `wallet.db`.
- A naghị ezobe akụkụ ndị ọzọ nke nchekwa data. Onye nwetara faịlụ ahụ nwere ike ịgụ akụkọ, adreesị, na igodo nlele.
- Enwere ike iji passphrase kechie njirimara ahụ (`generate-encryption-identity -p`). Mepee ya site na RPC `walletpassphrase`; kpọchie ya site na `walletlock`.
- Ọ bụrụ na faịlụ njirimara ma ọ bụ passphrase ya efunahụ, agaghị enwe ike iweghachite igodo imefu ego. Chekwaa njirimara ahụ, mnemonic niile, na (nke ezoro iche) oyiri `wallet.db` ọ bụla i debere.

Iji aka depụta `wallet.db` mgbe Zallet na-arụ ọrụ abụghị ndabere nchekwa: SQLite nwere ike imebi. Kemgbe v0.1.0-beta.4, jiri iwu [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Ọ na-emepụta snapshot nke azụmahịa kwekọrọ, nke enyochara iguzosi ike n'ezi ihe, site na e-akpa ego na-arụ ọrụ ma ọ bụ kwụsịrị. Ọ bụrụ na e nye ya ndekọ nchekwa, ọ na-akpọ faịlụ ahụ `zallet-wallet-backup-<UTC time>.db`, ọ naghịkwa edegharị faịlụ dị adị. Ọ bụrụ na ide ihe e-akpa ego na-aga n'ihu (dịka n'oge mmekọrịta mbụ) na-eme ka ọ malitegharị iṅomi ugboro ugboro, ọ ga-akwụsị nke ọma mgbe nkeji iri gachara: nwaa ọzọ ma emechaa, ma ọ bụ buru ụzọ kwụsị e-akpa ego. Ndabere ahụ **anaghị etinye faịlụ njirimara age**. Chekwaa faịlụ ahụ otu ugboro ma debe ya iche na ndabere nchekwa data, n'ihi na onye nwere ha abụọ nwere ike iwepụ nzobe igodo.

---

## JSON-RPC

Zallet na-arụ ọrụ na akụkụ RPC e-akpa ego nke `zcashd` site na HTTP na Basic auth. Kee ya na loopback. Ojiji dịpụrụ adịpụ kwesịrị ịgafe n'ọwara e zoro ezo. `rpc.allow_insecure_remote_bind` dị, ọ dịkwa ize ndụ.

Ndịiche pụtara ìhè na `zcashd`:

- Ogige ego fọdụrụ na `getwalletinfo` tọgbọ chakoo. Jiri `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Ugwo na-agbaso **ZIP 317**. Enweghị `settxfee`.
- A na-akwaga iwu imefu ego gaa na **PCZT** (Azụmahịa Zcash E Mepụtara N'akụkụ, ZIP 374). RPC PCZT batara n'usoro beta.
- **Mkpọchi mmekọrịta** zuru ụwa ọnụ na-egbochi RPC ego fọdụrụ na imefu ego mgbe e-akpa ego na-anwa iru n'oge a ma ọ bụ na-agbake site na reorg (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Ụzọ e wepụrụ n'ebumnobi gụnyere `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, na `encryptwallet`. Edere ụzọ ndị nọchiri ha na Akwụkwọ [Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Ihe achọrọ na nsogbu amaara

Site na ibe akwụkwọ [Zebra gbasara Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Jikọta ụdị ndị dakọtara.** Zallet 0.1.0-beta.3 na-agụ ụdị nchekwa data 28, nke Zebra 6.x na-ede. Zebra 7.0.0 na-ede ụdị 29, ya mere backend `zebra` nke beta.3 enweghị ike ịgụ ọnọdụ ya (ntuziaka nkwalite Zebra na-ekwu na backend `zaino` adịghị emetụta). NU7 chọrọ Zebra 7.0.0 ma ọ bụ nke ọhụrụ, ya mere lelee ndetu mwepụta Zallet maka ụdị Zebra a kwadoro tupu ịkwalite nke ọ bụla n'ime ha.
- **Otu igwe.** Zallet na-agụ ndekọ cache zebrad ozugbo, ya mere ọ ga-arụ ọrụ n'otu igwe na zebrad. Backend dịpụrụ adịpụ bụ naanị atụmatụ ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Nhazi indexer.** A ga-eji atụmatụ `indexer` wuo zebrad. Binary mwepụta na onyonyo Docker e bipụtara enweghị ya. Ọ bụrụ na ọ dịghị, Zallet na-amalite ma na-agụ index azụmahịa imefu ego efu.
- **Debe indexer na nzuzo.** Ọrụ gRPC indexer enweghị nyocha onye ọrụ. Kee ya na loopback (akwụkwọ ahụ ji 127.0.0.1:8230, ebe JSON-RPC dị na 127.0.0.1:8232).
- **Backends.** Akwụkwọ ahụ na-ekwu na malite na mwepụta sochiri beta.3, Zebra bụ naanị backend chain nke Zallet. Backend Zaino a kọwara n'okpuru bụ nke beta.3 na ndị bu ya ụzọ.

---

## Ịmalite

Ụzọ nrụnye gọọmentị (ngwugwu Debian, Docker, binary mwepụta) dị na [ntuziaka nrụnye](https://zcash.github.io/zallet/guide/installation/index.html). A na-akpọ archive mwepụta `zallet-v<version>-linux-<amd64|arm64>.tar.gz`, ha nwekwara `zallet` na `zallet-zebra`. A na-ebipụta onyonyo Docker dịka `zodlinc/zallet`.

Usoro kacha nta maka e-akpa ego ọhụrụ:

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

Tọọ `[indexer]` ka o jiri endpoint JSON-RPC mpaghara nke `zebrad` site na `validator_address`. Ọ dị mkpa, ọ naghịkwa eji localhost dịka ndabara. Backend zebra chọkwara `[indexer.read_state_service]` na `zebrad` 7.0.0 ma ọ bụ nke ọhụrụ, nke e ji atụmatụ `indexer` wuo, nke ndekọ ọnọdụ ya dị n'otu igwe, ka Zallet nwee ike ịgụ ọnọdụ chain ozugbo. `indexer.db_path` haziri naanị backend Zaino e wepụrụ: a na-eleghara ya anya ugbu a ma nye ịdọ aka ná ntị.

Enwere ike iji [StageX](https://codeberg.org/stagex/stagex/) wuo onyonyo a pụrụ imepụta ọzọ (Docker 25+, ebe nchekwa onyonyo containerd, GNU Make).

---

## Ịkwaga site na zcashd

Debe datadir `zcashd` ochie ruo mgbe i kwadoro ego fọdụrụ ma nwalee iweghachite ya.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` dị naanị n'ụdị e jiri atụmatụ `zcashd-import` wuo. Ịgụ `wallet.dat` chọrọ `db_dump` sitere na **Berkeley DB 6.2**, ụdị `zcashd` ji.

Ntuziaka onye na-arụ ọrụ nke nzọụkwụ site na nzọụkwụ: [Ntuziaka Ịkwaga: zcashd gaa na Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Mmekọrịta Zallet na ngwanrọ ndị ọzọ

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Ihe ọ bụ | E-akpa ego RPC full-node | Sava e-akpa ego na-ebute nke e chebere echebe ụzọ | E-akpa ego onye ọrụ ikpeazụ | Consensus node | Indexer / ihe nọchiri lightwalletd |
| Ihe ọ na-anọchi | E-akpa ego `zcashd` | Ọ bụghị clone `zcashd` a pụrụ itinye ozugbo | Ngwa mobile/desktop | Node `zcashd` | `lightwalletd` |
| Ọ chọrọ node mpaghara | Ee | Ee (Zebra dịka ndabara) | Mba (light client) | Ya onwe ya bụ node | Ee |
| Ndakọrịta RPC zcashd | E mere ya ka ọ bụrụ ụzọ ndakọrịta | Naanị obere akụkụ ahọpụtara | Adịghị mkpa | Ụfọdụ / ọnọdụ ndakọrịta Zakura | API dị iche |
| Ụdị njide ego | Onye na-arụ ọrụ na-ejide igodo na `wallet.db` | Sava a pụrụ iji seed weghachite | Igodo dị na ngwaọrụ onye ọrụ | Enweghị e-akpa ego | Enweghị igodo |

Zallet na **zecd** nwere ike ịnọ n'ihu Zebra. Họrọ Zallet mgbe ịchọrọ ihu RPC e-akpa ego `z_*` na ụzọ ịkwaga site na `wallet.dat`. Họrọ zecd mgbe ịchọrọ sava na-ebute nke e chebere echebe ụzọ, nke a kọwara n'ụzọ doro anya na ọ bụghị clone `zcashd`.

E nwekwara ngwaahịa maka ndị ahịa na [zallet.io](https://www.zallet.io/) nke jiri otu aha ahụ. Ngwa ahụ abụghị ọrụ a.

---

## Ibe ndị metụtara ya

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura, na node `zcashd` a kwụsịrị iji
- [Zebra Full Node](/zcash-tech/zebra-full-node) — node nke e-akpa ego Zallet na-agụ backend ndabara ya
- [Zakura Node](/zcash-tech/zakura-node) — node ọzọ na-enyocha azụmahịa
- [Zaino](/zcash-tech/zaino) — indexer na sava light-client (ọ bụghịzi backend Zallet kemgbe beta.4)
- [Z3 Stack](Z3_Stack.md) — ngwakọta Zebra + Zallet
- [zecd](/zcash-tech/zecd) — ụdị nhazi sava e-akpa ego ọzọ na librustzcash
- [ZcashỊmekọrịta E-akpa Ego](/zcash-tech/zcash-wallet-syncing) — otu e-akpa ego e chebere echebe si enyocha chain
- [Igodo Nlele](/zcash-tech/viewing-keys)

## Ihe ndị e ji enyere aka

- [AkwụkwọZallet](https://zcash.github.io/zallet/)
- [zcash/zallet na GitHub](https://github.com/zcash/zallet)
- [Mwepụta](https://github.com/zcash/zallet/releases) · [ndetu mgbanwe v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [ihe JSON-RPC pụtara agbanweela](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub ntuziaka ịkwaga](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Ntuziaka Pi Raspberry (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (ngwakọta Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
