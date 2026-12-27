<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Peeji"/>
</a>

# Zallet

Zallet bụ e-akpa ego Zcash nke full node, e dere ya na Rust. Ọ bụ onye nọchiri e-akpa ego ahụ a na-etinyebu n'ime `zcashd`. Mgbe `zcashd` kwụsịrị nkwado ya n'ụbọchị 18 Julaị 2026, na block height 3417100, e kewara ọrụ consensus na nke e-akpa ego: **Zebra** ma ọ bụ **Zakura** na-akwado chain, ebe **Zallet** na-ejide igodo, na-enyocha notes, ma na-enye ohere iji wallet JSON-RPC.

Zallet dị ugbu a na **beta**. E nyochabeghị ya nke ọma. Mgbanwe ndị na-akpaghasị ọrụ nwere ike ime ka a hichapụ e-akpa ego ma mepụta ya ọzọ. Agụla ya dịka ebe nchekwa ego nke mmepụta maka nnukwu ego ZEC n’ekweghị gụọ ịdọ aka ná ntị nchekwa dị na [Akwụkwọ Zallet](https://zcash.github.io/zallet/).

---

## Nchịkọta dị mkpirikpi

- Zallet bụ **e-akpa ego RPC full-node**, ọ bụghị e-akpa ego mkpanaka light wallet ma ọ bụ consensus node.
- Ọ nọchiri akụkụ e-akpa ego nke `zcashd`. Akụkụ node bụ [Zebra](/zcash-tech/zebra-full-node) ma ọ bụ [Zakura](/zcash-tech/zakura-node).
- E dere ya na **Rust**, ikike abụọ na-achịkwa ya bụ MIT / Apache-2.0, a na-elekọta ya na [zcash/zallet](https://github.com/zcash/zallet).
- Mwepụta kacha ọhụrụ e bipụtara: **v0.1.0-beta.4** (2 Novemba 2026). Ọ na-eso [NU7](NU7.md) ma chọọ `zebrad` **7.0.0 ma ọ bụ nke ka ọhụrụ**.
- Ọ na-agụ data chain site na otu backend, **zebra**: `ReadStateService` megide ndekọ ọnọdụ nke `zebrad` nọ n'otu kọmputa ahụ, yana JSON-RPC nke Zebra. E wepụrụ backend Zaino na v0.1.0-beta.4.
- Ọ na-enye akụkụ **JSON-RPC dakọtara na zcashd**. E gbanwere ụfọdụ ụzọ; e wepụrụ ụfọdụ n'ebumnobi.
- A na-ezobe ihe igodo mgbe niile site na **age**. Akụkọ azụmahịa, adreesị na viewing key na-adị n'ọnọdụ a pụrụ ịgụ na `wallet.db`.
- Ọ na-enye mmemme abụọ n'otu ebe nchekwa nwere mbinye aka: `zallet` (mmalite) na `zallet-zebra`. **Linux naanị** ka a na-eji maka ịmekọrịta e-akpa ego: ọ dịghị chain backend na-arụ ọrụ na macOS ma ọ bụ Windows ugbu a.
- `zallet backup` (ọhụrụ na beta.4) na-emepụta oyiri ọnọdụ na-agbanwebeghị nke e-akpa ego na-arụ ọrụ ma ọ bụ nke kwụsịrị.
- Akwụkwọ ntuziaka gọọmentị: [AkwụkwọZallet](https://zcash.github.io/zallet/).

---

## Ihe mere Zallet ji dị

`zcashd` jikọtara consensus node sitere na Bitcoin Core na e-akpa ego n'otu usoro. Nhazi ahụ adịghịzi.

| Ọrụ | Nhazi ochie | Nhazi ugbu a |
|------|-----------|---------------|
| Consensus / P2P | `zcashd` | Zebra (`zebrad`) ma ọ bụ Zakura |
| E-akpa ego / igodo / nguzozi | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Light-client indexer | `lightwalletd` | Zaino ma ọ bụ `lightwalletd` |

Ikewapụ e-akpa ego na node pụtara na:

- Enwere ike ịgbanwe ngwanrọ node (Zebra ma ọ bụ Zakura) n'emebughị ka a bufere igodo.
- Nyocha e-akpa ego na ikike imefu ego na-adị n'ime usoro a pụrụ iche ichechi iche.
- Nkọwa RPC nwere ike ịmalite ịkwado akaụntụ ZIP 32, Unified Addresses na PCZT, kama ịnọgide na njirimara ochie nke `zcashd`.

Zallet bụ e-akpa ego e mere maka ndị ọrụ na-arụbu `zcashd` dị ka e-akpa ego na-arụ ọrụ mgbe niile, backend exchange, faucet, ma ọ bụ e-akpa ego a na-akwụ ụgwọ ịgụpụta ego.

---

## Ọnọdụ

Zallet nọ na **beta**.

Ihe nke a pụtara n'omume:

- Mgbanwe na-emebi ndakọrịta nwere ike ịpụta na beta ọ bụla. Ị nwere ike ihichapụ ndekọ data wee malite ọzọ.
- E bugabeghị RPC e-akpa ego `zcashd` niile.
- Nkọwa nke ụfọdụ ụzọ e bugara dị iche na `zcashd`. Ngwa ndị ọzọ jikọtara na ya ga-agụ peeji [nkọwa gbanwere](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- A ka na-emepụta crates ndị a, emebeghịkwa nyocha zuru ezu na ha.
- Zallet **abụghị** ọba akwụkwọ Rust. Enweghị nkwa ma ọ bụrụ na ịdabere na ya dị ka ọba akwụkwọ.

Zipụ nzaghachi na [GitHub issues](https://github.com/zcash/zallet/issues/new) ma ọ bụ ọwa `#wallet-dev` dị na [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

A na-ezube ịbanye n'ọnọdụ kwụsiri ike ma emechaa, ozugbo ụzọ RPC ndị e zubere dị. Mgbe ahụ a ga-atụ anya ka ndị na-akpọ ya gbanwee gaa n'ụzọ Zallet, tinyere ọdịiche nkọwa e depụtara.

---

## Nhazi usoro

E kewara Zallet n'etiti ebe ọrụ Cargo dị iche iche ka backend chain ọ bụla nwee ike ịgbaso eserese ndabere nke ya. Kemgbe v0.1.0-beta.4, backend zebra naanị ka a na-enye.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Mmemme abụọ ahụ na-emepe otu `wallet.db`. Ruo v0.1.0-beta.3, e nwekwara backend `zallet-zaino`. Ọ bụrụ na `zallet.toml` gị kwuru `backend = "zaino"`, gbanwee ya ka ọ bụrụ `backend = "zebra"`. Ekwesịghị ịkwaga nchekwa data e-akpa ego, a pụkwara ihichapụ folda `zaino` ochie dị na ndekọ data.

Backend zebra na-agụ nchekwa data ọnọdụ nke `zebrad` ozugbo, ya mere ọ chọrọ `zebrad` e ji atụmatụ `indexer` wuo, yana ndekọ ọnọdụ ya **n'otu kọmputa ahụ**. Zallet dị n'otu akpa kọntena nke na-agwa `zebrad` dị n'akpa kọntena ọzọ site na netwọk enweghị nhazi akwadoro ruo mgbe backend netwọk naanị pụtara ([zallet#900](https://github.com/zcash/zallet/pull/900)).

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

Zallet bụ **e-akpa ego full-node**: ọ na-atụ anya node mpaghara na-enyocha. Ọ bụghị light client. Maka e-akpa ego light na sava compact-block, lee [Zaino](/zcash-tech/zaino) na [Nodes Lightwallet](/zcash-tech/lightwallet-nodes).

Nhazi compose nke Zcash Foundation [Z3](https://github.com/ZcashFoundation/z3) na-arụ Zebra + Zallet ọnụ, tinyere Zaino kwụụrụ onwe ya nke nhọrọ maka light client mpụga. Ihe onyonyo edoziri n'ime ya bụ nke tupu NU7 na Zallet beta.4: lee [Nhazi Z3](Z3_Stack.md) tupu i jiri ya.

---

## Akaụntụ, adreesị na igodo

E wuru Zallet gburugburu akaụntụ ZIP 32, ọ bụghị otu akaụntụ zoro ezo nke `zcashd`.

- E-akpa ego nwere ike ijide **okwu ncheta BIP 39 ọtụtụ**. Okwu ncheta nke ọ bụla bụ mgbọrọgwụ imefu ego nke ya, a na-amata ya site na **mkpịsị aka seed** (`zip32seedfp1…`).
- A na-enweta **akaụntụ** site na seed site na nọmba ndeksi akaụntụ ZIP 32. N'ime otu nrụnye Zallet, ha nwekwara **UUID** nke mpaghara. Ihe na-egosi akaụntụ n'ụdị a pụrụ ibugharị bụ `(seedfp, account index)`.
- Adreesị bụ **ZIP 316 Unified Addresses**, nke `z_getaddressforaccount` na-emepụta. Otu akaụntụ nwere ike inwe ọtụtụ adreesị dịgasị iche; a pụghị ijikọ ndị nnata e chebere echebe n'elu chain.
- Igodo imefu ego e bubatara (`z_importkey`) na adreesị e ji elele naanị (`z_importaddress`) na-aghọ akaụntụ UUID nke okwu ncheta ọ bụla anaghị ekpuchi.
- Enwere ike ibupụ ma bubata viewing key (`z_exportviewingkey`, `z_importviewingkey`), gụnyere full viewing key na incoming viewing key jikọtara ọnụ.

E mebeghị `getnewaddress`. Jiri `z_getnewaccount` na `z_getaddressforaccount`.

Ọ bụrụ na agbanyere `keystore.require_backup` (ụdị a kwagara nke `zcashd` `walletrequirebackup`), Zallet na-ajụ iwepụta ikike imefu ego ọhụrụ site na okwu ncheta nke ekwenyeghị na e debere ndabere ya.

---

## Nzobe ederede na ndabere

A na-ezobe ihe igodo **mgbe niile**. Enweghị ọnọdụ na-enweghị nzobe, ọ dịghịkwa RPC `encryptwallet` — ụzọ `zcashd` ahụ enwetụbeghị nkwado zuru oke.

- Nhazi na-emepụta njirimara **age**, ụzọ ndabara ya bụ `{datadir}/encryption-identity.txt`.
- A na-echekwa okwu ncheta na igodo imefu ego e bubatara dị ka ederede e zoro ezo age na `wallet.db`.
- A naghị ezobe akụkụ ndị ọzọ nke nchekwa data. A pụrụ ịgụ akụkọ, adreesị na viewing key ma mmadụ nweta faịlụ ahụ.
- Enwere ike iji passphrase kechie faịlụ njirimara ahụ (`generate-encryption-identity -p`). Jiri RPC `walletpassphrase` kpọghee ya; jiri `walletlock` kpọchie ya.
- Ọ bụrụ na faịlụ njirimara ma ọ bụ passphrase ya efunahụ, a gaghị enwe ike iweghachite igodo imefu ego. Debe ndabere nke njirimara ahụ, okwu ncheta niile, na (nke e zoro ezo iche) nnomi `wallet.db` ọ bụla i nwere.

Iji aka detuo `wallet.db` mgbe Zallet na-arụ ọrụ abụghị ndabere dị nchebe: SQLite nwere ike imebi. Kemgbe v0.1.0-beta.4, jiri iwu [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Ọ na-ede oyiri ọnọdụ nke azụmahịa ya dabara adaba, nke a nyochara iguzosi ike n'ezi ihe ya, nke e-akpa ego na-arụ ọrụ ma ọ bụ kwụsịrị. Ọ bụrụ na i nye ya ndekọ, ọ na-akpọ faịlụ ahụ `zallet-wallet-backup-<UTC time>.db`, ọ dịghịkwa mgbe ọ ga-edegharị faịlụ dị adị. Ọ na-akwụsị ọrụ ma nye ozi doro anya mgbe nkeji iri gachara ma ọ bụrụ na ide ihe e-akpa ego na-aga n'ihu (dịka mgbe mbụ a na-emekọrịta) na-eme ka usoro nnomi malitegharị ugboro ugboro: nwaa ọzọ ma emechaa ma ọ bụ buru ụzọ kwụsị e-akpa ego ahụ. Ndabere ahụ **anaghị** agụnye faịlụ njirimara age. Chekwaa ya iche otu ugboro, ma debe ya iche na ndabere nchekwa data, n'ihi na onye nwere ha abụọ nwere ike imeghe igodo ndị ahụ.

---

## JSON-RPC

Zallet na-arụ akụkụ ụfọdụ nke RPC e-akpa ego `zcashd` site na HTTP na Basic auth. Jikọta ya na loopback. Ojiji dịpụrụ adịpụ kwesịrị isi n'ọwara e zoro ezo gafee. `rpc.allow_insecure_remote_bind` dị, ma ọ dịghị nchebe.

Ọdịiche pụtara ìhè na `zcashd`:

- Ogige nguzozi dị na `getwalletinfo` enweghị ihe ọ bụla. Jiri `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Ugwo na-agbaso **ZIP 317**. Enweghị `settxfee`.
- A na-akwaga iwu iwu imefu ego gaa na **PCZT** (Azụmahịa Zcash Emebere N'akụkụ Ụfọdụ, ZIP 374). Ụzọ RPC PCZT pụtara na usoro beta.
- **Mkpọchi mmekọrịta** zuru ụwa ọnụ na-egbochi RPC nguzozi na imefu ego mgbe e-akpa ego na-agbalị iru data ọhụrụ ma ọ bụ na-agbake site na reorg (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Ụzọ ndị e wepụrụ n'ebumnobi gụnyere `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, na `encryptwallet`. E depụtara ihe ndị nọchiri ha na [AkwụkwọZallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Ihe achọrọ na nsogbu ndị a maara

Site na peeji akwụkwọ [Zebra gbasara Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Jikọta ụdị nsụgharị ha.** Zallet 0.1.0-beta.4 na-eso NU7, backend `zebra` ya chọkwara zebrad 7.0.0 ma ọ bụ nke ka ọhụrụ ([ndetu mwepụta](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4)). Beta ndị mbụ (0.1.0-beta.3) na-agụ usoro nchekwa data 28, nke Zebra 6.x na-ede, ha enweghịkwa ike ịgụ ọnọdụ usoro 29 nke Zebra 7.0.0 na-ede.
- **Jiri otu kọmputa.** Zallet na-agụ ndekọ cache nke zebrad ozugbo, ya mere ọ ga-arụ ọrụ n'otu kọmputa ahụ na zebrad. Backend dịpụrụ adịpụ bụ naanị atụmatụ ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Nhazi indexer.** A ga-eji atụmatụ `indexer` wuo zebrad. Mmemme mwepụta na ihe onyonyo Docker e bipụtara enweghị ya. Ọ bụrụ na atụmatụ ahụ adịghị, Zallet na-amalite ma na-agụ ndeksi azụmahịa imefu ego nke tọgbọ chakoo.
- **Debe indexer ahụ na nzuzo.** Ọrụ gRPC nke indexer enweghị nkwenye njirimara. Jikọta ya na loopback (akwụkwọ ahụ na-eji 127.0.0.1:8230, ebe JSON-RPC nọ na 127.0.0.1:8232).
- **Backends.** Site na 0.1.0-beta.4, Zebra bụ naanị backend chain nke Zallet. E wepụrụ backend Zaino.

---

## Malite

Ụzọ nrụnye gọọmentị (ngwugwu Debian, Docker, mmemme mwepụta) dị na [ntuziaka nrụnye](https://zcash.github.io/zallet/guide/installation/index.html). A na-akpọ ebe nchekwa mwepụta `zallet-v<version>-linux-<amd64|arm64>.tar.gz`, ha nwekwara `zallet` na `zallet-zebra`. A na-ebipụta ihe onyonyo Docker dị ka `zodlinc/zallet`.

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

Jiri `validator_address` gwa `[indexer]` ebe njedebe JSON-RPC nke `zebrad` dị n'ime kọmputa. Ọ dị mkpa, a naghịkwa ewere localhost dị ka uru ndabara. Backend zebra chọkwara `[indexer.read_state_service]` na `zebrad` 7.0.0 ma ọ bụ nke ka ọhụrụ, nke e ji atụmatụ `indexer` wuo, nke ndekọ ọnọdụ ya dị n'otu kọmputa ahụ, ka Zallet nwee ike ịgụ ọnọdụ chain ozugbo. `indexer.db_path` na-ahazi backend Zaino e wepụrụ naanị: a na-eleghara ya anya ugbu a ma nye ịdọ aka ná ntị.

Enwere ike iji [StageX](https://codeberg.org/stagex/stagex/) wuo ihe onyonyo a pụrụ imegharị n'otu ụzọ ahụ (Docker 25+, ebe nchekwa onyonyo containerd, GNU Make).

---

## Ịkwaga site na zcashd

Debe datadir `zcashd` ochie ruo mgbe i nyochara nguzozi ma nwalee iweghachi ya.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` dị naanị na nhazi ndị nwere atụmatụ `zcashd-import`. Ịgụ `wallet.dat` chọrọ `db_dump` sitere na **Berkeley DB 6.2**, ụdị nsụgharị `zcashd` ji.

Ndetu onye na-arụ ọrụ nke na-akọwa usoro nke nta nke nta: [Ntuziaka Ịkwaga: zcashd gaa na Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Mmekọrịta Zallet na ngwanrọ ndị ọzọ

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Ihe ọ bụ | E-akpa ego RPC full-node | Sava e-akpa ego na-ebute nke e chebere echebe ụzọ | E-akpa ego ndị ọrụ njedebe | Consensus node | Indexer / ihe nọchiri lightwalletd |
| Ihe ọ na-anọchi | E-akpa ego `zcashd` | Ọ bụghị ihe nnọchi `zcashd` a pụrụ itinye ozugbo | Ngwa mkpanaka/desktọọpụ | Node `zcashd` | `lightwalletd` |
| Ọ chọrọ node mpaghara | Ee | Ee (Zebra na ndabara) | Mba (light client) | Ọ bụ node ahụ n'onwe ya | Ee |
| Ndakọrịta RPC nke zcashd | E mere ya ka ọ bụrụ ụzọ ndakọrịta | Akụkụ nta a họọrọ naanị | Adịghị mkpa | Ụfọdụ / ọnọdụ ndakọrịta Zakura | API dị iche |
| Ụdị njide ego | Onye na-arụ ọrụ na-ejide igodo na `wallet.db` | Sava a pụrụ iweghachi site na seed | Igodo dị na ngwaọrụ onye ọrụ | Enweghị e-akpa ego | Enweghị igodo |

Zallet na **zecd** nwere ike ịnọ n'ihu Zebra abụọ ahụ. Họrọ Zallet mgbe ịchọrọ ihu RPC e-akpa ego `z_*` na ụzọ ịkwaga site na `wallet.dat`. Họrọ zecd mgbe ịchọrọ sava na-ebute nke e chebere echebe ụzọ, nke na-abụghị n'ụzọ doro anya oyiri `zcashd`.

---

## Peeji ndị metụtara ya

- [Nodes Full](/zcash-tech/full-nodes) — Zebra, Zakura na node `zcashd` a kwụsịrị iji
- [Zebra Full Node](/zcash-tech/zebra-full-node) — node nke Zallet backend ndabara ya na-agụ
- [Zakura Node](/zcash-tech/zakura-node) — node ọzọ na-enyocha
- [Zaino](/zcash-tech/zaino) — indexer na sava light-client (ọ bụghịzi backend Zallet kemgbe beta.4)
- [Nhazi Z3](Z3_Stack.md) — nhazi compose nke Zebra + Zallet
- [zecd](/zcash-tech/zecd) — ụdị nhazi sava e-akpa ego ọzọ dị na librustzcash
- [ZcashMmekọrịta e-akpa ego](/zcash-tech/zcash-wallet-syncing) — otu e-akpa ego e chebere echebe si enyocha chain
- [Igodo Nlele](/zcash-tech/viewing-keys)

## Akụrụngwa

- [AkwụkwọZallet](https://zcash.github.io/zallet/)
- [zcash/zallet na GitHub](https://github.com/zcash/zallet)
- [Mwepụta](https://github.com/zcash/zallet/releases) · [ndetu mgbanwe v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Nkọwa JSON-RPC gbanwere](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub ntuziaka ịkwaga](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Ntuziaka Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + nhazi compose Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
