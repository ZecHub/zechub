# Zinder Ìtọ́kasí

Zinder jẹ́ ọ̀kan lára àwọn ìtọ́kasí Zcash tí o lè gbàlejò fúnra rẹ, tí a kọ ní Rust tí Zcash Foundation sì tẹ̀ jáde. Ó ka chain lẹ́ẹ̀kan ṣoṣo láti ọ̀dọ̀ Zebra tàbí Nódù Kíkún Zakura, ó tọ́jú ìwòye kan ṣoṣo tó dúró ṣinṣin nípa rẹ̀, ó sì pín ìwòye yẹn fún ọ̀pọ̀ Àpò Owó, àwọn ohun èlò àti àwọn olùṣàwárí ní àkókò kan náà. Àwọn Àpò Owó fẹ́ẹ̀rẹ́ tó ti wà tẹ́lẹ̀ lè dé ọ̀dọ̀ rẹ̀ nípasẹ̀ ohun èlò ìbáramu lightwalletd.

> **Zinder ṣì wà ní ìpele alpha.** README tirẹ̀ sọ pé API abẹ́lé, ojú-ọ̀nà ìbáramu lightwalletd, àwọn ìṣètò ìpamọ́ àti ọ̀nà fífi sílẹ̀ yóò yí padà, àti pé ìtẹ̀jáde tó ní àmì ẹ̀yà pàtó kì í ṣe ìlérí pé ó dúró ṣinṣin. Yan àwọn ẹ̀yà pàtó, kí o sì retí àwọn ìmúdójúìwọ̀n tó lè ba ìbáramu jẹ́.

## Ní ṣókí

* **Zebra** tàbí **Zakura** ló ń fọwọ́sí chain. **Zinder** ló ń tọ́ka sí ohun tó wà ní ọ̀dọ̀ nódù, tó sì ń pín in fún àwọn oníbàárà.
* Ọ̀nà méjì ló wà láti sopọ̀: API gRPC `WalletQuery` ti Zinder fúnra rẹ̀, àti ohun èlò ìyàsọ́tọ̀ tó ń sọ èdè ìlànà `CompactTxStreamer` ti lightwalletd, kí àwọn Àpò Owó tí a kọ́ fún lightwalletd lè sopọ̀ mọ́ ọn láìsí àyípadà kóòdù.
* Gbogbo ìkàwé dá lórí ipò chain kan ṣoṣo (“epoch”), nítorí náà ìdìpọ̀ ìmúṣiṣẹpọ̀ kì í da dátà láti orí chain méjì tó ń díje pọ̀. Àwọn kọ́kọ́rọ́ àti ṣíṣàyẹ̀wò ohun tó dáàbò bò wà nínú Àpò Owó.
* A ṣe é fún olùṣiṣẹ́ kan tó ń ṣiṣẹ́ nódù kan, tó sì ń pèsè iṣẹ́ fún ọ̀pọ̀ oníbàárà. Fi àwọn ojú-ọ̀nà gbogbogbò sí ẹ̀yìn TLS, ìfìdímúlẹ̀ àti ààlà ìbéèrè tí ìwọ fúnra rẹ ṣàkóso.
* Àwọn ìtẹ̀jáde máa ń jáde kíákíá (0.7.0 sí 0.12.0 láàárín Oṣù Kọkànlá 10 àti 14, 2026), ọ̀pọ̀ nínú wọn sì ní àwọn àyípadà tó lè ba ìbáramu jẹ́. Ka àkọsílẹ̀ ìyípadà kí o tó ṣe gbogbo ìmúdójúìwọ̀n.

## Ibi tí Zinder ti bá mu

Àwọn Àpò Owó fẹ́ẹ̀rẹ́ kì í bá Nódù Kíkún sọ̀rọ̀ tààrà. Wọ́n ń béèrè lọ́wọ́ ìtọ́kasí fún àwọn Búlọ́ọ̀kù kéékèèké, àwọn ipò igi àti dátà Ìṣípò Owó (wo [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes)). Àyíká Zcash ní ọ̀pọ̀ ìtọ́kasí báyìí tó lè ṣe èyí:

| Ìtọ́kasí | Èdè | Olùtọ́jú | Ó ń bá sọ̀rọ̀ | Àwọn àlàyé |
|:--|:--|:--|:--|:--|
| lightwalletd | Go | ECC / àwùjọ Zcash | Zebra tàbí zcashd | Sẹ́fà ìpilẹ̀ṣẹ̀ fún Àpò Owó fẹ́ẹ̀rẹ́ |
| [Zaino](/zcash-tech/zaino) | Rust | Zingo Labs | Zebra tàbí zcashd | Profaili ìtọ́kasí àṣàyàn nínú àkójọpọ̀ Z3 |
| [Ztreamer](https://github.com/zcashlabs/ztreamer) | Rust | zcashlabs | Nódù Zakura tí a fi sínú rẹ̀ | Wo ìdánwò ìfiwéra [Zaino sí Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer) |
| **Zinder** | Rust | Zcash Foundation | Zebra 7.0.0 tàbí Zakura 1.8.6 (nódù àkọsílẹ̀ ìtàn) | Alpha. API abẹ́lé pẹ̀lú ohun èlò ìbáramu lightwalletd àti ìkàwé àṣàyàn fún olùṣàwárí |

Àkọsílẹ̀ Zinder sọ ní kedere ìgbà tí ó yẹ kí o yàn án: ó dára jù nígbà tí ó bá yẹ kí àǹfààní dé sí chain kọjá ìgbà tí ìlànà Àpò Owó kan ń ṣiṣẹ́, ṣiṣẹ́ fún ọ̀pọ̀ oníbàárà olómìnira, tàbí yà sí kóòdù Àpò Owó kan. Fún Àpò Owó kan tó so àwọn nǹkan pọ̀ mọ́ ara wọn gidigidi, ìtọ́kasí tí a fi sínú rẹ̀ lè rọrùn jù; oníbàárà tó nílò dátà tí nódù ti ní tẹ́lẹ̀ nìkan sì lè lo RPC ti Zebra tààrà.

## Bí a ṣe kọ ọ́

Zinder pín iṣẹ́ sí àwọn ìlànà ọ̀tọ̀ọ̀tọ̀, tí ọ̀kọ̀ọ̀kan sì ní ojúṣe kan:

| Àkókò ìṣiṣẹ́ | Ipa |
|:--|:--|
| `zinder-ingest` | Ẹyọ kan ṣoṣo tó ń kọ sínú ibi ìpamọ́ chain àkọ́kọ́ (RocksDB). Ó ń tẹ̀lé nódù, ó ń bójú tó àwọn àtúnṣètò chain, ó sì ń tọ́jú ipò mempool tó ń lọ lọ́wọ́ |
| `zinder-projector` | Ẹyọ kan ṣoṣo tó ń kọ sínú ibi ìpamọ́ Àpò Owó. Ó ń kọ́ ìwòye chain tó bá Àpò Owó mu, ó sì ń tẹ̀lé e |
| `zinder-query` | Ó ń pèsè API gRPC abẹ́lé `WalletQuery` |
| `zinder-compat-lightwalletd` | Ó ń pèsè API `CompactTxStreamer` ti lightwalletd lórí dátà kan náà |

Pẹpẹ àṣàyàn fún olùṣàwárí (`zinder-explorer` pẹ̀lú `ExplorerQuery`) ń pèsè àkótán Búlọ́ọ̀kù, àlàyé Ìṣípò Owó, ìwòye mempool àti ìwá kiri; ohun èlò ìbáramu àṣàyàn kan sì ń pèsè API REST àti WebSocket ti olùṣàwárí CipherScan. Kò sí ọ̀kan nínú wọn tó wà nínú àwọn àwòrán ìtẹ̀jáde.

Gbogbo àkókò ìṣiṣẹ́ ń ṣí `/healthz`, `/readyz` àti `/metrics`. Àwọn ohun èlò kíkà kì í ròyìn pé wọ́n ti ṣetán títí àwọn ẹ̀dà ibi ìpamọ́ chain àti ibi ìpamọ́ Àpò Owó wọn yóò fi tọ́ka sí ipò chain kan náà gan-an.

## Àwọn ọ̀nà ìsopọ̀

* **Àwọn Àpò Owó fẹ́ẹ̀rẹ́ tó ti wà tẹ́lẹ̀** máa ń pa ìsopọ̀ lightwalletd wọn mọ́, wọ́n sì máa ń tọ́ka sí `zinder-compat-lightwalletd`. Àkọsílẹ̀ Zinder ya ìbáramu ìlànà sọ́tọ̀ kúrò ní ìtìlẹ́yìn: Àpò Owó kan tí a dárúkọ kì í kà sí ohun tí a ń ṣètìlẹ́yìn fún títí ìtẹ̀jáde rẹ̀ lọ́wọ́lọ́wọ́ yóò fi kọjá ìfọwọ́sí láti ìbẹ̀rẹ̀ dé òpin. Ìtẹ̀jáde 0.10.0 tún ààyè ẹ̀yà ìlànà `GetLightdInfo` ṣe kí Zingo lè ṣe ìmúṣiṣẹpọ̀.
* **Àwọn oníbàárà abẹ́lé** ń pe `zinder-query` fún ìkàwé tó dá lórí ipò chain pàtó, àwọn Búlọ́ọ̀kù kéékèèké, àwọn ìṣàn ìṣẹ̀lẹ̀ chain àti mempool, àti àbájáde ìtújáde pẹ̀lú àwọn ìdí ìkọ̀sílẹ̀ tó ní irú pàtó.
* **Àwọn ohun èlò Rust** ń lo àkójọpọ̀ crate `zinder-client`, SDK tó dojú kọ́ ìsopọ̀ latọ̀nà jijìn, tó ń sopọ̀ mọ́ `zinder-query` láì so àkójọpọ̀ ibi ìpamọ́ pọ̀ mọ́ ọn.
* **Àwọn olùṣàwárí àti àwọn ẹ̀yìn iṣẹ́** ń so àwọn ìkàwé Àpò Owó pọ̀ mọ́ pẹpẹ `ExplorerQuery` àṣàyàn.

## Ṣíṣiṣẹ́ rẹ̀

Ìtọ́sọ́nà ìbẹ̀rẹ̀ kíákíá ti iṣẹ́ òkè ń bẹ̀rẹ̀ nípa ṣíṣiṣẹ́ nódù pẹ̀lú [àkójọpọ̀ Z3](/zcash-tech/z3-stack), lẹ́yìn náà ó sì Zinder pẹ̀lú Docker Compose láti inú ẹ̀dà ibi ìpamọ́ Zinder:

```bash
# In the Z3 checkout
Z3_NETWORK=testnet docker compose up -d

# In the Zinder checkout
docker compose --env-file deploy/.env.testnet \
  -f deploy/docker-compose.yml up -d --build
```

Àwọn fáìlì àyíká fún Mainnet àti fún nódù Zakura kan (`deploy/.env.zakura-mainnet`, `deploy/.env.zakura-testnet`) wà lẹ́gbẹ̀ẹ́ rẹ̀. Láti ìgbà 0.11.0, fáìlì Compose kò tún rò pé Z3 ni a ń lò: fáìlì àyíká gbọ́dọ̀ sọ nẹ́tíwọ́ọ̀kì nódù, ìwọ̀n cookie àti àdírẹ́sì RPC rẹ̀.

Àwọn páìpù agbègbè agbègbè tó jẹ́ ààyè àkọ́kọ́ (Testnet fi 10000 kún un):

| Iṣẹ́ | Mainnet | Testnet |
|:--|:--|:--|
| gRPC abẹ́lé `WalletQuery` | 9102 | 19102 |
| gRPC tó bá lightwalletd mu | 9067 | 19067 |
| Ìmúrasílẹ̀: ingest / projector / query / compat | 9105 / 9110 / 9106 / 9107 | 19105 / 19110 / 19106 / 19107 |

Àwọn páìpù Àpò Owó méjèèjì so mọ́ loopback. Ṣàyẹ̀wò wọn pẹ̀lú:

```bash
grpcurl -plaintext -d '{}' 127.0.0.1:19102 zinder.v1.wallet.WalletQuery/ServerInfo
grpcurl -plaintext -d '{}' 127.0.0.1:19067 cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLightdInfo
```

Àwọn ọ̀nà ìfìdílé míì:

* **Àwọn àwòrán ìtẹ̀jáde** lórí `ghcr.io/zcashfoundation/`: àwọn àkókò ìṣiṣẹ́ mẹ́rin, pẹ̀lú `zinder-wallet-serving` (ingest, projector àti native query nínú kọ́ǹténà kan fún àwọn agbàlejò tó lè so ìwọ̀n kan mọ́ kọ́ǹténà kan; kò ní ohun èlò ìbáramu lightwalletd) àti `zinder-canonical-runtime` (ingest nìkan).
* **Àwọn fáìlì aláṣẹ Linux** fún x86-64 (ó nílò CPU x86-64-v3) àti AArch64, pẹ̀lú glibc 2.34 tàbí tuntun jù. Debian 12 ni ìpele ìpilẹ̀ tí a fọwọ́sí. Gbogbo ìtẹ̀jáde ní SBOM àti ẹ̀rí orísun ìkọ̀wé SLSA tí a fọwọ́sí pẹ̀lú ìbuwọ́lu.

### Ohun tí nódù gbọ́dọ̀ pèsè

* **Nódù àkọsílẹ̀ ìtàn**. Láti ìgbà 0.11.0, `zinder-ingest` kọ̀ láti bẹ̀rẹ̀ lórí nódù tí a ti gé díẹ̀ lára ìtàn rẹ̀ kúrò.
* Zebra **7.0.0** tàbí Zakura **1.8.6**. Àwọn wọ̀nyí ni ẹ̀yà nódù méjì tí àwọn ẹ̀ka ìtẹ̀jáde ń fọwọ́sí.
* Fún àwòrán `zinder-wallet-serving`, **ojú-ọ̀nà gRPC ìtọ́kasí** nódù (`ZINDER_NODE__INDEXER_GRPC_ADDR`, `indexer_listen_addr` ti Zebra, páìpù 8155 lórí Mainnet). Ìtọ́kasí Zakura tó wà lórí àdírẹ́sì tí kì í ṣe loopback nílò TLS alápá méjèèjì, èyí tí Zinder ti ń ṣe àtìlẹ́yìn fún láti ìgbà 0.11.0.

### Ìwọ̀n Mainnet

Láti inú ìtọ́sọ́nà iṣẹ́ fún pípèsè Àpò Owó:

* Ó kéré tán **8 GB ti ìrántí**. Àwọn òkè tí a díwọ̀n: ingest tó fẹ́rẹ̀ẹ́ jẹ́ 2.6 GiB, projector tó fẹ́rẹ̀ẹ́ jẹ́ 2.7 GiB nígbà ìkọ́lé, query tó lè dé 1.4 GiB.
* Fi tó **130 GB sílẹ̀** lórí ìwọ̀n nígbà tí a bá ń kọ́ ibi ìpamọ́ Àpò Owó Mainnet.
* Ìkọ́lé Mainnet kan tí a díwọ̀n láti genesis gba nǹkan bíi **wákàtí mẹ́rin** fún ibi ìpamọ́ chain (ìpamọ́ ìgbà díẹ̀ tó sún mọ́ 310 GB) àti **ó ju wákàtí méjì lọ** fún ibi ìpamọ́ Àpò Owó. Àkókò ìparí ìkọ́lé tí a pèsè bá Testnet nìkan mu: gbé wọn sókè sí ó kéré tán 24 h àti 12 h fún Mainnet, bí bẹ́ẹ̀ kọ́ ìkọ́lé yóò tún bẹ̀rẹ̀, kò sì ní parí.

## Àkọsílẹ̀ ìtẹ̀jáde tó yẹ kí o mọ̀

| Ẹ̀yà | Ọjọ́ | Àyípadà fún àwọn olùṣiṣẹ́ |
|:--|:--|:--|
| 0.7.0 | 2026-11-10 | A gbé ààlà àtúnṣètò chain àkọ́kọ́ sókè sí Búlọ́ọ̀kù 1000, ìjìnnà tí Zebra 7 àti Zakura ti ń fi Búlọ́ọ̀kù múlẹ̀. Kò ṣeé yí padà: àwọn ìtẹ̀jáde àtijọ́ kò lè ṣí àwọn ibi ìpamọ́ tí a gbé sókè |
| 0.9.0 | 2026-11-12 | Àwọn àwòrán tuntun fún `zinder-wallet-serving` àti `zinder-canonical-runtime` |
| 0.10.0 | 2026-11-13 | **Ìtẹ̀jáde àkọ́kọ́ tó ń tú àwọn Búlọ́ọ̀kù NU7 kà.** 0.9.0 àti gbogbo àwọn tó ṣáájú dúró ní Búlọ́ọ̀kù NU7 àkọ́kọ́. Àtúnyẹ̀wò ìlànà abẹ́lé 8: ṣe ìmúdójúìwọ̀n ingest àti query papọ̀, àti àwọn oníbàárà abẹ́lé pẹ̀lú wọn |
| 0.11.1 | 2026-11-14 | A fọwọ́sí Zakura 1.8.6 lẹ́gbẹ̀ẹ́ Zebra 7.0.0; TLS alápá méjèèjì sí ìtọ́kasí nódù; a kọ̀ àwọn nódù tí a gé díẹ̀ lára ìtàn wọn kúrò. 0.11.0 wá gẹ́gẹ́ bí crates nìkan, nítorí náà fi 0.11.1 sílẹ̀ |
| 0.12.0 | 2026-11-14 | Àwọn àtúnṣe ìmúrasílẹ̀ àti ìdádúró iṣẹ́; ìtúnṣeré olùṣàwárí yára sí i, ó sì dúró nígbà tí ààyè disk bá dín kù |

## Àṣìṣe tí ó wọ́pọ̀

**Lílo rẹ̀ bíi pé ó ti ṣetán fún iṣẹ́ gidi.** Iṣẹ́ náà pe ara rẹ̀ ní alpha. Ní ọ̀rọ̀ tirẹ̀, ìfìdílé Compose àgbègbè tó ṣàṣeyọrí “kò túmọ̀ sí fúnra rẹ̀ pé a fọwọ́sí rẹ̀ fún iṣẹ́ gidi”.

**Sísopọ̀ mọ́ nódù tí a gé díẹ̀ lára ìtàn rẹ̀ kúrò.** Ingest yóò dáwọ́ dúró nígbà ìbẹ̀rẹ̀. Lo nódù Zebra tàbí Zakura tó ní gbogbo ìtàn.

**Ṣíṣí àwọn páìpù gRPC síta tààrà.** Àwọn páìpù Àpò Owó méjèèjì so mọ́ loopback fún ìdí kan. Fi TLS, ìfìdímúlẹ̀, ààlà ìbéèrè àti ààlà lílo sínú aṣojú tí ìwọ ń ṣàkóso kí o tó ṣí wọn sí Íńtánẹ́ẹ̀tì.

**Ṣíṣe ìmúdójúìwọ̀n àkókò ìṣiṣẹ́ kan lẹ́ẹ̀kọ̀ọ̀kan.** Ọ̀pọ̀ ìtẹ̀jáde ń yí àtúnyẹ̀wò ìlànà abẹ́lé tàbí ìṣètò ibi ìpamọ́ padà. Ṣe ìmúdójúìwọ̀n àwọn iṣẹ́ Zinder papọ̀, kí o sì tún àwọn oníbàárà abẹ́lé ṣe ní ìgbà ìyípadà kan náà.

**Rírò pé a ń ṣètìlẹ́yìn fún Àpò Owó kan nítorí pé a ń ṣètìlẹ́yìn fún ìlànà rẹ̀.** Ohun èlò ìbáramu lightwalletd ń sọ èdè ìlànà náà, ṣùgbọ́n Zinder kì í sọ pé a ń ṣètìlẹ́yìn fún Àpò Owó tí a dárúkọ títí a ó fi fọwọ́sí ìtẹ̀jáde rẹ̀ lọ́wọ́lọ́wọ́ láti ìbẹ̀rẹ̀ dé òpin.

## Àwọn ojú-ewé tó jọ mọ́ ọn

* [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes) — ohun tí sẹ́fà Àpò Owó fẹ́ẹ̀rẹ́ ń ṣe àti ohun tó lè rí
* [Zaino](/zcash-tech/zaino) — ìtọ́kasí Rust ti Zingo Labs
* [Ìdánwò Ìfiwéra Ìtọ́kasí: Zaino sí Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer)
* [Àkójọpọ̀ Z3](/zcash-tech/z3-stack) — Zebra + Zallet, ètò nódù tí ìtọ́sọ́nà ìbẹ̀rẹ̀ kíákíá Zinder ń lò
* [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) àti [Zakura Nódù](/zcash-tech/zakura-node) — àwọn nódù méjì tí Zinder ń fọwọ́sí

## Níbo ni mo ti lè kẹ́kọ̀ọ́ sí i?

* [Zinder ibi ìpamọ́ GitHub](https://github.com/ZcashFoundation/zinder)
* [Àwọn ìtẹ̀jáde Zinder](https://github.com/ZcashFoundation/zinder/releases) àti [àkọsílẹ̀ ìyípadà](https://github.com/ZcashFoundation/zinder/blob/main/CHANGELOG.md)
* [Bí Zinder ṣe ń ṣiṣẹ́](https://github.com/ZcashFoundation/zinder/blob/main/docs/architecture/overview.md)
* [Fífi Zinder](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying.md) sílẹ̀ àti [fífi sílẹ̀ lórí VM](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying-on-a-vm.md)

**Ìgbà ìmúdójúìwọ̀n tó kẹ́yìn:** Oṣù Kọkànlá 2026
