# Zinder Atọ́ka

Zinder jẹ́ atọ́ka Zcash tí o lè gbàlejò fúnra rẹ, tí a kọ ní Rust, tí Zcash Foundation sì tẹ̀ jáde. Ó máa ń ka chain lẹ́ẹ̀kan láti inú Nódù Kíkún (full node) Zebra tàbí Zakura, ó máa ń tọ́jú àwòrán kan ṣoṣo tó bá ara rẹ mu nípa rẹ̀, ó sì máa ń pèsè àwòrán yẹn fún ọ̀pọ̀ Àpò Owó (wallet), àpù àti irinṣẹ́ ìwádìí lẹ́ẹ̀kan náà. Àwọn Àpò Owó fẹ́ẹ́rẹ́fẹ́ tó ti wà lè sopọ̀ mọ́ ọn nípasẹ̀ ohun ìbámu tó bá lightwalletd mu. Ní 1 December 2026, Zcash Foundation ṣe ìfilọ́lẹ̀ àwọn endpoint Mainnet àti Testnet fún gbogbo ènìyàn, kí Àpò Owó àti àpù lè tọ́ka sí Zinder láì ní láti gbàlejò rẹ̀ fúnra wọn.

> **Zinder ṣì wà ní ìpele alpha.** README tirẹ̀ sọ pé API abinibi rẹ̀, ìbámu lightwalletd, ètò ìtọ́jú dátà àti bí a ṣe ń gbé e kalẹ̀ yóò yí padà, àti pé fífi àmì sí ẹ̀yà kan kì í ṣe ìlérí pé yóò dúró ṣinṣin. Lo nọ́mbà ẹ̀yà pàtó, kí o sì retí àwọn ìmúdójúìwọ̀n tó lè ba ìbámu jẹ́.

## Ní ṣókí

* **Zebra** tàbí **Zakura** máa ń jẹ́rìí sí chain. **Zinder** máa ń ṣe atọ́ka ohun tí nódù ní, ó sì máa ń pèsè rẹ̀ fún àwọn oníbàárà.
* Ọ̀nà 2 ni o lè gbà wọlé: gRPC API `WalletQuery` tí Zinder fúnra rẹ̀ ní, àti ohun ìbámu mìíràn tó ń sọ èdè protocol `CompactTxStreamer` ti lightwalletd, kí Àpò Owó tí a kọ fún lightwalletd lè tọ́ka sí i láì yí kóòdù wọn padà.
* Gbogbo ìkà dátà ni a so mọ́ ipò chain kan ṣoṣo (“epoch”), nítorí náà ìdìpọ̀ dátà ìṣiṣẹ́pọ̀ kì í da dátà láti orí chain 2 tó ń figagbága pọ̀. Àwọn kọ́kọ́rọ́ àti ìṣàyẹ̀wò dátà Tí a dáàbò bò (shielded) máa ń wà nínú Àpò Owó.
* A kọ ọ́ fún olùṣiṣẹ́ kan tó ń ṣiṣẹ́ nódù kan, tó sì ń pèsè iṣẹ́ fún ọ̀pọ̀ olùlò. Gbé àwọn endpoint gbogbo ènìyàn sí ẹ̀yìn TLS, ìmúdájú ìdánimọ̀ àti ààlà iye ìbéèrè tirẹ. Foundation náà tún ń ṣiṣẹ́ àwọn endpoint TLS fún gbogbo ènìyàn, fún protocol lightwalletd àti API abinibi.
* Àwọn ẹ̀yà tuntun ń jáde kíákíá (láti 0.7.0 sí 0.12.0 láàárín November 10 àti 14, 2026), ọ̀pọ̀ nínú wọn sì ba ìbámu jẹ́. Ka àkọsílẹ̀ àwọn ìyípadà ṣáájú gbogbo ìmúdójúìwọ̀n.
* Nínú àwọn ìdánwò Mainnet ti Foundation, Zinder ṣiṣẹ́ ìmúpadàbọ̀sípò ọ̀pọ̀ Àpò Owó lẹ́ẹ̀kan náà ní ìwọ̀n tó fẹ́rẹ̀ẹ́ jẹ́ ìlọ́po 8 ti Go lightwalletd, ó sì kọ atọ́ka rẹ̀ láàárín ìṣẹ́jú 42 (tó fẹ́rẹ̀ẹ́ jẹ́ ìlọ́po 6 yára ju Go lightwalletd lọ).

## Ibi tí Zinder ti wúlò

Àwọn Àpò Owó fẹ́ẹ́rẹ́fẹ́ kì í bá Nódù Kíkún sọ̀rọ̀ tààrà. Wọ́n máa ń béèrè àwọn Búlọ́ọ̀kù (block) kéékèèké, ipò àwọn igi dátà àti dátà Ìṣípò Owó (transaction) lọ́wọ́ atọ́ka (wo [Àwọn Nódù Àpò Owó Fẹ́ẹ́rẹ́fẹ́](/zcash-tech/lightwallet-nodes)). Ọ̀pọ̀ atọ́ka ló ti wà báyìí nínú ètò Zcash tí wọ́n lè ṣe èyí:

| Atọ́ka | Èdè kóòdù | Olùtọ́jú | Nódù tí ó ń bá sọ̀rọ̀ | Àwọn àlàyé |
|:--|:--|:--|:--|:--|
| lightwalletd | Go | Àwùjọ ECC / Zcash | Zebra tàbí zcashd | Sẹ́fà Àpò Owó fẹ́ẹ́rẹ́fẹ́ àkọ́kọ́ |
| [Zaino](/zcash-tech/zaino) | Rust | Zingo Labs | Zebra tàbí zcashd | Ètò atọ́ka àṣàyàn nínú àkójọpọ̀ Z3 |
| [Ztreamer](https://github.com/zcashlabs/ztreamer) | Rust | zcashlabs | Nódù Zakura tí a fi sínú rẹ̀ | Wo [ìdánwò ìṣe Zaino àti Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer) |
| **Zinder** | Rust | Zcash Foundation | Zebra 7.1.0 tàbí Zakura 1.9.0 (nódù àkójọ ìtàn) | Alpha. API abinibi pẹ̀lú ohun ìbámu lightwalletd àti ìkà dátà fún irinṣẹ́ ìwádìí tí o lè yàn. Àwọn endpoint gbogbo ènìyàn ti ń ṣiṣẹ́. |

Àkọsílẹ̀ ìtọ́nisọ́nà Zinder sọ ní kedere ìgbà tí ó yẹ kí o yàn án: ó dára jù lọ nígbà tí ìwọlé sí chain gbọ́dọ̀ máa ṣiṣẹ́ lẹ́yìn tí ìṣiṣẹ́ Àpò Owó kan bá parí, pèsè iṣẹ́ fún ọ̀pọ̀ olùlò olómìnira, tàbí wà lọ́tọ̀ kúrò nínú kóòdù Àpò Owó èyíkéyìí. Fún Àpò Owó kan ṣoṣo tí ó so mọ́ atọ́ka rẹ̀ gan-an, atọ́ka tí a fi sínú rẹ̀ lè rọrùn sí i; olùlò tó sì nílò dátà tí nódù ti ní tẹ́lẹ̀ lè lo RPC Zebra tààrà.

## Bí a ṣe kọ ọ́

A ṣètò Zinder gẹ́gẹ́ bí apá pàtàkì kan pẹ̀lú àwọn àfikún. Apá pàtàkì náà máa ń ka chain lẹ́ẹ̀kan láti inú nódù, ó máa ń kọ atọ́ka àṣẹ, ó sì máa ń pa atọ́ka náà mọ́ ní títọ́ bí àwọn Búlọ́ọ̀kù tuntun ṣe ń dé (pẹ̀lú ìyípadà ẹ̀ka chain). Gbogbo ohun tó ń bá Àpò Owó, irinṣẹ́ ìwádìí tàbí àpù mìíràn sọ̀rọ̀ jẹ́ àfikún tó ń ka láti inú atọ́ka kan náà: àfikún lightwalletd ń sọ `CompactTxStreamer`, API abinibi `WalletQuery` sì ń pèsè agbára tó pọ̀ sí i, nígbà tí àwọn àfikún irinṣẹ́ ìwádìí / CipherScan tí o lè yàn ń pèsè àwọn ọ̀nà ìwọlé míì. Àwọn àfikún iye èyíkéyìí lè lo atọ́ka kan náà pọ̀.

Zinder pín iṣẹ́ náà sí àwọn ìṣiṣẹ́ lọ́tọ̀ọ̀tọ̀, tí ọ̀kọ̀ọ̀kan ní iṣẹ́ kan:

| Ìṣiṣẹ́ | Iṣẹ́ rẹ̀ |
|:--|:--|
| `zinder-ingest` | Òun nìkan ló ń kọ sínú ibi ìtọ́jú chain àṣẹ (RocksDB). Ó ń tẹ̀lé nódù, ó ń bójú tó ìyípadà ẹ̀ka chain, ó sì ń pa ipò mempool tuntun mọ́ |
| `zinder-projector` | Òun nìkan ló ń kọ sínú ibi ìtọ́jú Àpò Owó. Ó ń kọ àwòrán chain tí Àpò Owó nílò, ó sì ń tẹ̀lé e |
| `zinder-query` | Ó ń pèsè gRPC API abinibi `WalletQuery` |
| `zinder-compat-lightwalletd` | Ó ń pèsè API `CompactTxStreamer` ti lightwalletd lórí dátà kan náà |

Apá irinṣẹ́ ìwádìí tí o lè yàn (`zinder-explorer` pẹ̀lú `ExplorerQuery`) ń pèsè àkótán àwọn Búlọ́ọ̀kù, ẹ̀kúnrẹ́rẹ́ Ìṣípò Owó, àwòrán mempool àti ìṣàwárí; ohun ìbámu mìíràn tí o lè yàn sì ń pèsè REST àti API WebSocket ti irinṣẹ́ ìwádìí CipherScan. Kò sí èyíkéyìí nínú àwọn àwòrán ẹ̀yà tí a ń tú jáde.

Gbogbo ìṣiṣẹ́ ni `/healthz`, `/readyz` àti `/metrics` wà lórí. Àwọn apá tó ń ka dátà máa ń sọ pé wọ́n ti ṣetán kìkì nígbà tí ẹ̀dà ibi ìtọ́jú chain àti ibi ìtọ́jú Àpò Owó wọn tọ́ka sí ipò chain kan náà pátápátá.

Àwọn Àpò Owó inú aṣàwákiri lè sopọ̀ tààrà: gRPC API kọ̀ọ̀kan gba gRPC-Web láì nílò àtúnṣe, ó sì ń pèsè iṣẹ́ fún aṣàwákiri nígbà tí a bá ṣètò `cors_origins`. Atọ́ka náà ṣì ń dáhùn àwọn ìbéèrè láti inú dátà tí ó ti tọ́jú nígbà tí nódù kò bá ṣiṣẹ́, ó sì lè yí ìgbàwọlé dátà àti ìkànnì ìfiránṣẹ́ padà láàárín àwọn nódù tí a ti fọwọ́ sí. Lẹ́yìn tí a bá kọ ọ́ láti inú nódù àkójọ ìtàn ní ìbẹ̀rẹ̀, ó lè tẹ̀lé nódù tí a ti yọ apá ìtàn rẹ̀ kúrò; ibi ìtọ́jú tí a kọ láti pa gbogbo Búlọ́ọ̀kù mọ́ ṣì lè pèsè gbogbo ìtàn.

## Àwọn ọ̀nà ìsopọ̀

### Àwọn endpoint Foundation fún gbogbo ènìyàn

Zcash Foundation ń ṣiṣẹ́ àwọn endpoint TLS fún gbogbo ènìyàn tí o lè lo láì gbé ohunkóhun kalẹ̀:

| Ohun tí o ń kọ | Mainnet | Testnet |
|:--|:--|:--|
| Àpò Owó tó ń sọ lightwalletd | https://lwd.zfnd.org:443 | https://testnet.lwd.zfnd.org:443 |
| Àpù tó ń lo API abinibi Zinder | https://zinder.zfnd.org:443 | https://testnet.zinder.zfnd.org:443 |

Tí Àpò Owó rẹ bá jẹ́ kí o yan sẹ́fà, tẹ URL lightwalletd sí i, kí o sì lò ó bí o ti ń ṣe tẹ́lẹ̀.

* **Àwọn Àpò Owó fẹ́ẹ́rẹ́fẹ́ tó ti wà** lè máa lo ìsopọ̀ lightwalletd wọn, kí wọ́n sì tọ́ka rẹ̀ sí `zinder-compat-lightwalletd`. Àkọsílẹ̀ ìtọ́nisọ́nà Zinder ya ìbámu protocol sọ́tọ̀ kúrò ní ìtìlẹ́yìn: a kì í sọ pé Àpò Owó kan ní ìtìlẹ́yìn títí ẹ̀yà rẹ̀ tó wà lọ́wọ́ yóò fi kọjá ìdánwò ìfọwọ́sí láti ìbẹ̀rẹ̀ dé òpin. Ẹ̀yà 0.10.0 tún pápá ẹ̀yà protocol `GetLightdInfo` ṣe, kí Zingo lè ṣiṣẹ́pọ̀.
* **Àwọn oníbàárà API abinibi** ń pe `zinder-query` fún ìkà dátà tí a so mọ́ ipò chain kan, àwọn Búlọ́ọ̀kù kéékèèké, ìṣàn ìṣẹ̀lẹ̀ chain àti mempool, àti èsì ìfiránṣẹ́ tó ní ìdí ìkọ̀sílẹ̀ ní irú dátà pàtó.
* **Àwọn àpù Rust** ń lo crate `zinder-client`, SDK tí a kọ láti kọ́kọ́ sopọ̀ láti ọ̀nà jíjìn sí `zinder-query` láì so àkójọpọ̀ ìtọ́jú dátà mọ́ kóòdù wọn.
* **Àwọn irinṣẹ́ ìwádìí àti àwọn iṣẹ́ ẹ̀yìn** ń darapọ̀ ìkà dátà Àpò Owó mọ́ apá `ExplorerQuery` tí o lè yàn.

## Bí o ṣe lè ṣiṣẹ́ ẹ

Ìtọ́nisọ́nà ìbẹ̀rẹ̀ iṣẹ́ ti iṣẹ́ àkọ́kọ́ máa ń bẹ̀rẹ̀ nódù kan pẹ̀lú [àkójọpọ̀ Z3](/zcash-tech/z3-stack), lẹ́yìn náà ó máa ń bẹ̀rẹ̀ Zinder pẹ̀lú Docker Compose láti inú ẹ̀dà Zinder:

```bash
# In the Z3 checkout
Z3_NETWORK=testnet docker compose up -d

# In the Zinder checkout
docker compose --env-file deploy/.env.testnet \
  -f deploy/docker-compose.yml up -d --build
```

Àwọn fáìlì env fún Mainnet àti fún nódù Zakura (`deploy/.env.zakura-mainnet`, `deploy/.env.zakura-testnet`) wà lẹ́gbẹ̀ẹ́ rẹ̀. Láti ẹ̀yà 0.11.0, fáìlì Compose kò tún gbà pé Z3 ni a ń lò láì béèrè: fáìlì env gbọ́dọ̀ sọ orúkọ nẹ́tíwọ́ọ̀kì nódù, volume cookie rẹ̀ àti Àdírẹ́sì (address) RPC rẹ̀.

Àwọn port host àìyípadà (Testnet fi 10000 kún wọn):

| Iṣẹ́ | Mainnet | Testnet |
|:--|:--|:--|
| gRPC abinibi `WalletQuery` | 9102 | 19102 |
| gRPC tó bá lightwalletd mu | 9067 | 19067 |
| Ìṣàyẹ̀wò ìmúrasílẹ̀: ingest / projector / query / compat | 9105 / 9110 / 9106 / 9107 | 19105 / 19110 / 19106 / 19107 |

Àwọn port Àpò Owó méjèèjì so mọ́ loopback. Ṣàyẹ̀wò wọn pẹ̀lú:

```bash
grpcurl -plaintext -d '{}' 127.0.0.1:19102 zinder.v1.wallet.WalletQuery/ServerInfo
grpcurl -plaintext -d '{}' 127.0.0.1:19067 cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLightdInfo
```

Àwọn ọ̀nà míì láti gbé e kalẹ̀:

* **Àwọn àwòrán ẹ̀yà** lórí `ghcr.io/zcashfoundation/`: àwọn ìṣiṣẹ́ 4 náà, pẹ̀lú `zinder-wallet-serving` (ingest, projector àti native query nínú container kan fún host tó lè so volume kan mọ́ container kan; kò ní ohun ìbámu lightwalletd) àti `zinder-canonical-runtime` (ingest nìkan).
* **Àwọn fáìlì ìṣiṣẹ́ Linux** fún x86-64 (ó nílò CPU x86-64-v3) àti AArch64, pẹ̀lú glibc 2.34 tàbí tuntun sí i. Debian 12 ni ìpìlẹ̀ tí a ti fọwọ́ sí. Ẹ̀yà kọ̀ọ̀kan ní SBOM àti ẹ̀rí orísun SLSA tí a fọwọ́ sí.

### Ohun tí nódù gbọ́dọ̀ pèsè

* **Nódù àkójọ ìtàn**. Láti ẹ̀yà 0.11.0, `zinder-ingest` kì í bẹ̀rẹ̀ iṣẹ́ pẹ̀lú nódù tí a ti yọ apá ìtàn rẹ̀ kúrò. Lẹ́yìn ìkọ́lé àkọ́kọ́, Zinder lè tẹ̀lé irú nódù bẹ́ẹ̀; ibi ìtọ́jú tí a kọ láti pa gbogbo Búlọ́ọ̀kù mọ́ nìkan ló lè pèsè gbogbo dátà Ìṣípò Owó tí nódù bá yọ kúrò nígbà tó bá yá.
* Zebra **7.1.0** tàbí Zakura **1.9.0**. Àwọn ẹ̀yà nódù 2 wọ̀nyí ni àwọn ìlànà ẹ̀yà tí a ń tú jáde ti fọwọ́ sí.
* Fún àwòrán `zinder-wallet-serving`, **endpoint gRPC atọ́ka** nódù (`ZINDER_NODE__INDEXER_GRPC_ADDR`, Zebra's `indexer_listen_addr`, port 8155 lórí Mainnet). Atọ́ka Zakura lórí Àdírẹ́sì tí kì í ṣe loopback nílò mutual TLS, èyí tí Zinder ti ń ṣe láti ẹ̀yà 0.11.0.
* Ó lè yí padà sí nódù mìíràn tí nódù kan bá kùnà: atọ́ka náà ṣì ń dáhùn àwọn ìbéèrè láti inú dátà tí ó ti tọ́jú nígbà tí nódù kò bá ṣiṣẹ́, ó sì lè yí ìgbàwọlé dátà àti ìkànnì ìfiránṣẹ́ padà láàárín àwọn nódù tí a ti fọwọ́ sí.

### Iwọn ohun èlò fún Mainnet

Láti inú ìtọ́nisọ́nà iṣẹ́ fún pípèsè dátà Àpò Owó:

* Ó kéré tán **8 GB iranti**. Àwọn iye tó ga jù tí a wọn: ingest tó 2.6 GiB, projector tó 2.7 GiB nígbà ìkọ́lé, query sì lè dé 1.4 GiB.
* Jẹ́ kí **130 GB ààyè òfìfo** wà lórí volume nígbà tí a bá ń kọ ibi ìtọ́jú Àpò Owó Mainnet.
* Ìkọ́lé Mainnet kan tí a wọn láti ìbẹ̀rẹ̀ chain gba tó **wákàtí 4** fún ibi ìtọ́jú chain (ìpamọ́ ìgbà díẹ̀ tó sún mọ́ 310 GB) àti **ju wákàtí 2 lọ** fún ibi ìtọ́jú Àpò Owó. Àwọn ààlà àkókò ìkọ́lé tó wá pẹ̀lú rẹ̀ bá Testnet nìkan mu: gbé wọn sókè sí 24 h àti 12 h ó kéré tán fún Mainnet, bí bẹ́ẹ̀ kọ́ ìkọ́lé náà yóò máa bẹ̀rẹ̀ padà, kò sì ní parí. Àwọn ìdánwò Foundation lẹ́yìn náà fi hàn pé atọ́ka kíkún ti ṣetán láti pèsè iṣẹ́ láàárín ìṣẹ́jú 42.

## Àwọn àlàyé ẹ̀yà tó yẹ kí o mọ̀

| Ẹ̀yà | Ọjọ́ | Ohun tó yí padà fún àwọn olùṣiṣẹ́ |
|:--|:--|:--|
| 0.7.0 | 2026-11-10 | A gbé ààlà ìyípadà ẹ̀ka chain àiyípadà sókè sí 1000 Búlọ́ọ̀kù, ìjìnlẹ̀ tí Zebra 7 àti Zakura ti ń fìdí àwọn Búlọ́ọ̀kù múlẹ̀. A kò lè dá a padà: àwọn ẹ̀yà àtijọ́ kò lè ṣí àwọn ibi ìtọ́jú tí a gbé ààlà wọn sókè |
| 0.9.0 | 2026-11-12 | Àwọn àwòrán `zinder-wallet-serving` àti `zinder-canonical-runtime` tuntun |
| 0.10.0 | 2026-11-13 | **Ẹ̀yà àkọ́kọ́ tó lè tú àwọn Búlọ́ọ̀kù NU7.** Ẹ̀yà 0.9.0 àti àwọn ẹ̀yà tó ṣáájú rẹ̀ máa ń dúró ní Búlọ́ọ̀kù NU7 àkọ́kọ́. Àtúnyẹ̀wò 8 ti protocol abinibi: mú ingest àti query dójú ìwọ̀n papọ̀, pẹ̀lú àwọn oníbàárà API abinibi |
| 0.11.1 | 2026-11-14 | A fọwọ́ sí Zakura 1.8.6 lẹ́gbẹ̀ẹ́ Zebra 7.0.0; mutual TLS sí atọ́ka nódù; a kò gba àwọn nódù tí a ti yọ apá ìtàn wọn kúrò. Crates nìkan ni a tú jáde fún 0.11.0, nítorí náà gbé 0.11.1 kalẹ̀ |
| 0.12.0 | 2026-11-14 | Àtúnṣe sí ìmúrasílẹ̀ àti bí iṣẹ́ ṣe ń parí; ìtúnṣe ìtàn irinṣẹ́ ìwádìí yára sí i, ó sì máa ń dá dúró nígbà tí ààyè disk bá dín kù |

Àwọn ẹ̀yà tó tẹ̀lé (ní àyíká ìfilọ́lẹ̀ Mainnet ti 1 December 2026) fi ìmúrasílẹ̀ endpoint gbogbo ènìyàn, yíyí padà sí nódù mìíràn tí nódù kan bá kùnà, ìtìlẹ́yìn aṣàwákiri/gRPC-Web àti àwọn àbájáde ìṣe tí a wọn kún un. Máa ka àkọsílẹ̀ àwọn ìyípadà ṣáájú ìmúdójúìwọ̀n.

## Àwọn àṣìṣe tó wọ́pọ̀

**Ṣíṣe bí ẹni pé ó ti ṣetán fún iṣẹ́ gidi.** Iṣẹ́ náà pè ara rẹ̀ ní alpha. Gẹ́gẹ́ bí ó ṣe sọ, ìṣiṣẹ́ Compose tó ń ṣiṣẹ́ dáadáa lórí ẹ̀rọ rẹ “kì í ṣe ìfọwọ́sí fún iṣẹ́ gidi fúnra rẹ̀”.

**Títọ́ka rẹ̀ sí nódù tí a ti yọ apá ìtàn rẹ̀ kúrò.** Ingest máa ń jáde ní ìbẹ̀rẹ̀ iṣẹ́. Lo nódù àkójọ ìtàn Zebra tàbí Zakura fún ìkọ́lé àkọ́kọ́.

**Ṣíṣí àwọn port gRPC sí gbogbo ènìyàn tààrà.** Ìdí kan wà tí àwọn port Àpò Owó méjèèjì fi so mọ́ loopback. Fi TLS, ìmúdájú ìdánimọ̀, ààlà iye ìbéèrè àti ààlà ìlò sínú proxy tí o ń ṣàkóso kí o tó ṣí wọn sí Íńtánẹ́ẹ̀tì (internet). Yan àwọn endpoint Foundation fún gbogbo ènìyàn tí wọ́n bá bá ohun tí o nílò mu.

**Mímú ìṣiṣẹ́ kọ̀ọ̀kan dójú ìwọ̀n ní ọ̀tọ̀ọ̀tọ̀.** Ọ̀pọ̀ ẹ̀yà yí àtúnyẹ̀wò protocol abinibi tàbí ìrísí ibi ìtọ́jú padà. Mú àwọn iṣẹ́ Zinder dójú ìwọ̀n papọ̀, kí o sì mú àwọn oníbàárà API abinibi dójú ìwọ̀n ní àkókò ìyípadà kan náà.

**Gbígbà pé Àpò Owó kan ní ìtìlẹ́yìn nítorí pé protocol rẹ̀ ní ìtìlẹ́yìn.** Ohun ìbámu lightwalletd ń sọ protocol náà, ṣùgbọ́n Zinder kì í sọ pé Àpò Owó kan ní ìtìlẹ́yìn títí a ó fi fọwọ́ sí ẹ̀yà Àpò Owó náà tó wà lọ́wọ́ láti ìbẹ̀rẹ̀ dé òpin.

## Àwọn ojúewé tó jọmọ́

* [Àwọn Nódù Àpò Owó Fẹ́ẹ́rẹ́fẹ́](/zcash-tech/lightwallet-nodes) — ohun tí sẹ́fà Àpò Owó fẹ́ẹ́rẹ́fẹ́ ń ṣe àti ohun tí ó lè rí
* [Zaino](/zcash-tech/zaino) — atọ́ka Rust ti Zingo Labs
* [Ìdánwò Ìṣe Atọ́ka: Zaino àti Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer)
* [Àkójọpọ̀ Z3](/zcash-tech/z3-stack) — Zebra + Zallet, ètò nódù tí ìtọ́nisọ́nà ìbẹ̀rẹ̀ iṣẹ́ Zinder ń lò
* [Nódù Kíkún Zebra](/zcash-tech/zebra-full-node) àti [Nódù Zakura](/zcash-tech/zakura-node) — àwọn nódù 2 tí Zinder fọwọ́ sí

## Ibo ni mo ti lè kẹ́kọ̀ọ́ sí i?

* [Ibi ìpamọ́ kóòdù Zinder GitHub](https://github.com/ZcashFoundation/zinder)
* [Àwọn ẹ̀yà Zinder](https://github.com/ZcashFoundation/zinder/releases) àti [àkọsílẹ̀ àwọn ìyípadà](https://github.com/ZcashFoundation/zinder/blob/main/CHANGELOG.md)
* [Bí Zinder ṣe ń ṣiṣẹ́](https://github.com/ZcashFoundation/zinder/blob/main/docs/architecture/overview.md)
* [Bí a ṣe ń gbé Zinder kalẹ̀](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying.md) àti [bí a ṣe ń gbé e kalẹ̀ lórí VM](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying-on-a-vm.md)
* [Ìkéde Foundation (1 December 2026)](https://zfnd.org/zinder-one-index-for-every-wallet-explorer-and-operator/)
* [Àwọn àbájáde ìṣe fún gbogbo ènìyàn](https://perf.zinder.zfnd.org/)

**Ìmúdójúìwọ̀n ìkẹyìn:** December 2026
