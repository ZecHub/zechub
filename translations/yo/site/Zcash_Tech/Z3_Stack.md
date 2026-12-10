<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Z3_Stack.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ìdìpò Z3

Awọn ** Z3 Stack** ni awọn Zcash Foundation ká ti a fi sori ẹrọ node Syeed: ** Zebra ** (pupọ-node) + ** Zallet ** (pipa owo kikun), pẹlu kan aṣayan ** Zaino ** indexer. O jẹ yiyan rọpo fun iduroṣinṣin ọkan `zcashd` ilana, eyi ti o ṣe idapọ ifọkanbalẹ ati apamọwọ ni alakomeji kan ki o de opin igbesi aye lori 18 Keje 2026.

Awọn itọkasi imuse ni awọn Docker Kọ ise agbese ni [github.com/ZcashFoundation/z3](https://github.com/ZcashFoundation/z3).

> **Ipò, 14 Oṣù kọkànlá 2026: àwọn pin àìyípadà aiyipada ti wà tipẹ́ ṣáájú NU7.** Ìyípadà tó kẹ́yìn sí `docker-compose.yml` Z3 ṣẹlẹ̀ ní 10 Oṣù kẹjọ 2026. Ó ṣì ń pin `zfnd/zebra:6.2.3` àti `zodlinc/zallet:v0.1.0-beta.1`, ó sì bẹ̀rẹ̀ gẹ́gẹ́ bí fáìlì alágbékalẹ̀ `zallet-zaino`. [NU7](NU7.md) ṣiṣẹ́ lórí Mainnet ní Búlọ́ọ̀kù 3,543,405 ní 6 Oṣù kọkànlá 2026, àti pé Zebra 7.0.0 tàbí èyí tó tẹ̀ lé e nìkan ló ń tẹ̀ lé e: 6.x Zebra ṣì ń lo àwọn òfin àtijọ́, yóò sì já kúrò nínú chain gidi. Zallet v0.1.0-beta.4, ìtújáde àkọ́kọ́ tó ń tẹ̀ lé NU7, kò tún ní `zallet-zaino` rárá. Ṣàyẹ̀wò ibi ìpamọ́ kóòdù fún àwọn pin tuntun sí i kí o tó ṣe ìfihàn. Tí o bá yí àwọn àwòrán náà padà fúnra rẹ, ṣàkíyèsí pé ẹ̀yìn iṣẹ́ `zebra` tó ṣì kù ti Zallet ń ka àkójọ-ipò Zebra ní tààrà, nítorí náà Zallet gbọ́dọ̀ ṣiṣẹ́ lórí kọ̀ǹpútà agbalejò kan náà, kí ó sì lè wọlé sí àkójọ yẹn ([Zallet](Zallet.md)).

---

## TL;DR

* Z3 **kì í ṣe oníbàárà Ìfohùnṣọ̀kan tuntun**. Ó jẹ́ ọ̀nà tí o fi ń ṣiṣẹ́ pẹ̀lú àkójọpọ̀ lẹ́yìn-`zcashd` papọ̀: Zebra ń fìdí chain múlẹ̀, Zallet ń tọ́jú àwọn kọ́kọ́rọ́, ó sì ń pèsè wallet RPC, àti Zaino (àṣàyàn) ń lo ìlànà gRPC ti lightwalletd.
* `zcashd` so nódù àti Àpò Owó pọ̀. Z3 **ń pín àwọn ojúṣe wọ̀nyí**. Àwọn Ilé paṣípààrọ̀, àwọn Púùlù mining àti àwọn olùṣiṣẹ́ Àpò Owó nódù kíkún mìíràn ń lọ sí àpapọ̀ yìí dípò sí Zebra nìkan.
* Àwọn iṣẹ́ Compose mẹ́ta tí a yà sọ́tọ̀ lè ṣiṣẹ́ lórí kọ̀ǹpútà agbàlejò kan: **mainnet**, **testnet**, àti **regtest**.
* Ìṣiṣẹ́ ìbẹ̀rẹ̀ mainnet máa ń gba nǹkan bí **24–72 wákàtí** àti nǹkan bí **300 GB**. Regtest máa ń bẹ̀rẹ̀ láàárín ìṣẹ́jú-àáyá díẹ̀, ó sì yẹ fún kíkẹ́kọ̀ọ́ bí àkójọpọ̀ náà ṣe ń ṣiṣẹ́.
* Nínú àwòrán Z3 tí a dì mọ́ ẹ̀yà kan, Zallet ń lo ẹ̀yìn-ètò `zallet-zaino` rẹ̀ (àwọn ilé ìkàwé atọ́ka ti Zaino), ó sì ń bá Zebra sọ̀rọ̀ lórí JSON-RPC. Zallet yọ ẹ̀yìn-ètò yẹn kúrò ní v0.1.0-beta.4; Zallet lọ́wọ́lọ́wọ́ ń ka ipò Zebra ní tààrà. Iṣẹ́ Zaino tí ó dá dúró ni a nílò nìkan bí o bá fẹ́ ibi ìparí tó bá lightwalletd mu fún àwọn Àpò Owó òde.
* Zallet ṣì wà ní **beta**. Àwọn àyípadà tó lè ba ìbámu jẹ́ lè béèrè pé kí o pa Àpò Owó rẹ́, kí o sì tún dá a sílẹ̀. Má ṣe kà á sí sọ́fítíwè ìtọ́jú owó tí ó ti pé fún àwọn àpapọ̀ owó ńlá.

---

## Ìdí tí Z3 fi wà

Ní gbogbo ìgbà tí Zcash fi wà láàyè, `zcashd` ni mejeeji awọn itọkasi kikun node ati nikan gbóògì pipe-node apamọwọ. ti apẹrẹ jẹ ohun paṣipaarọ, adagun, ki o si custodians integrated lodi si.

`zcashd` ti fi sípò. ìfohùnṣọ̀kan yí padà sí [Zebra](/zcash-tech/zebra-full-node) (àti nísinsìnyí pẹ̀lú) [Zakura](/zcash-tech/zakura-node)A gbe apamọwọ ti a fi sinu rẹ si: [Zallet](https://github.com/zcash/zallet)Ìránṣẹ́ owó-ìmọ̀ràn ń ṣí lọ láti ibùdó ìsọfúnni. [lightwalletd](/zcash-tech/lightwallet-nodes) to [Zaino](/zcash-tech/zaino).

Those three pieces are separate repositories, separate release trains, and separate configs. Z3 is the glue: pinned images, health checks that keep the wallet down until the node is synced, per-network ports and volumes, and a documented operator path.

Orukọ naa jẹ ọna-ọna ti o ni imọran  Zebra, Zaino, Zallet  biotilejepe faili Ṣeto aiyipada nikan bẹrẹ Zebra ati Zallet. Zaino jẹ profaili Kọwe kan, kii ṣe ilana kẹta to nilo.

---

## Ìṣẹ̀dá ilé-ìkọ́lé

```
                    ┌──────────────────────── Z3 (per network) ────────────────────────┐
                    │                                                                  │
  peers ◄──P2P──►  Zebra (zebrad)  ──JSON-RPC──►  Zallet                                │
                    │   full node                    │  embeds Zaino libraries          │
                    │                                │  wallet RPC for operators        │
                    │                                └─────────────────────────────────┤
                    │                                                                  │
                    │   Zaino (optional, --profile indexer)                            │
                    │     lightwalletd-compatible gRPC + JSON-RPC proxy                │
                    │            │                                                     │
                    └────────────┼─────────────────────────────────────────────────────┘
                                 ▼
                        light wallets / explorers
```

| Ẹ̀ka | Ipa rẹ̀ nínú Z3 | Ṣé ó pọndandan? |
| --- | --- | --- |
| **Zebra** | Ó ń mú chain bá ìgbà mu, ó ń fìdí rẹ̀ múlẹ̀, ó ń pín ìròyìn ká, ó ń pèsè JSON-RPC àti ojú-ọ̀nà àyẹ̀wò ìlera | Bẹ́ẹ̀ni |
| **Zallet** | Àpò Owó fún Nódù Kíkún. Àwòrán beta tí a ti dì mọ́.1 ń lo ẹ̀yìn ìṣiṣẹ́ ilé-ìkàwé Zaino (`zallet-zaino`, tí a yọ kúrò nínú beta Zallet.4) ó sì ń sopọ̀ tààrà mọ́ JSON-RPC Zebra. Kò **pe** àpótí Zaino olómìnira | Bẹ́ẹ̀ni |
| **Zaino** | Atọ́kasí olómìnira. gRPC tó bá lightwalletd mu fún àwọn light client òde, àti aṣojú JSON-RPC fún àwọn olùwò àti àwọn faucet | Rárá — `--profile indexer` |

Awọn ẹya aworan Z3 pin ni: `docker-compose.yml`. Ṣàtúnṣe pẹlú `Z3_ZEBRA_IMAGE`, `Z3_ZAINO_IMAGE`, or `Z3_ZALLET_IMAGE` tó o bá nílò àmì mìíràn.

---

## Bawo ni yi yatọ lati zcashd

| | zcashd | Z3 |
| --- | --- | --- |
| Èdè | C++ (Bitcoin fork) | Rust services, tí a ṣètò pẹ̀lú Docker Compose |
| Àwòṣe ìṣiṣẹ́ | Bínárì kan: nódù + Àpò Owó | Àwọn àpótí nódù àti Àpò Owó ọ̀tọ̀ọ̀tọ̀ |
| Ìfohùnṣọ̀kan | Ti fẹ̀yìntì (EOS 18 July 2026) | Zebra (tàbí nódù mìíràn tó bá mu) |
| Àpò Owó | `wallet.dat` tó wà nínú rẹ̀ | Zallet, datadir tí a fi age ṣe ìṣàmìpamọ́ |
| Àwọn oníbàárà fẹ́ẹ̀rẹ́ | lightwalletd ọ̀tọ̀ọ̀tọ̀ ni wọ́n sábà máa ń jẹ́ | Àṣàyàn profaili Zaino |
| Ìṣètò | `zcash.conf` | Àwọn fáìlì fún nẹ́tíwọ́ọ̀kì kọ̀ọ̀kan lábẹ́ `config/<network>/` pẹ̀lú àwọn fáìlì env Compose |
| Àwọn nẹ́tíwọ́ọ̀kì lórí kọ̀ǹpútà agbàlejò kan | Ìkọlù àwọn èbúté tó ń fa ìṣòro | Ó wà gẹ́gẹ́ bí ohun pàtàkì: `z3-mainnet`, `z3-testnet`, `z3-regtest` |

Tó o bá ṣì ní àpò kan tó ń gba omi ara rẹ, `zcashd` wallet, use ZecHub’s [ìwé tó ń darí ìrìn àjò-àjò.](/guides/migration-guide-zcashd-to-zebrad-zallet) and Zallet’s `migrate-zcashd-wallet` pàṣẹ dípò kó o ṣe àdàkọ rẹ̀ `wallet.dat` sinu iwọn didun Z3.

---

## Àwọn ẹ̀rọ-ìpèsè

Z3 jẹ́ iṣẹ́ kọ̀ǹpútà tí ó dá dúró. Wọn kò pín àwọn èbúté tàbí ìmúlò wọn.

| Nẹ́ẹ̀tìwọ́ọ̀kì | Orúkọ iṣẹ́ náà | Lò ó fún | Ìmúṣiṣẹ́pọ̀ àkọ́kọ́ | Awọn owo gidi |
| --- | --- | --- | --- | --- |
| **àkójọpọ̀** | `z3-mainnet` | Ìṣẹ̀dá | Wákàtí 24–72 | Bẹ́ẹ̀ni |
| **nẹ́ẹ̀tì ìdánwò** | `z3-testnet` | Ṣíṣe àgbékalẹ̀ lórí nẹ́tíwọ́ọ̀kì ìdánwò gbogbogbò | Wákàtí 2–12 | Rárá (dánwò ZEC) |
| **ìforúkọsílẹ̀** | `z3-regtest` | Iṣẹ́ àdúgbò: àwọn ìdènà lẹ́sẹ̀kẹsẹ̀, kò sí àwọn ẹlẹgbẹ́ | Awọn iṣẹ́jú-àáyá | No |

Àwọn oníṣẹ́ tuntun ní láti bẹ̀rẹ̀ sí í ṣe àyẹwò padà, kí wọ́n fìdí ìtòlẹ́sẹẹsẹ RPC àti ìṣàn owó alágbèéká múlẹ̀, lẹ́yìn náà ni kí wọn lọ sórí ẹ̀rọ ìdánrawò tàbí orí ère.

---

## Àwọn èbúté onílé tí ó wà ní àlàfo

Gbogbo awọn mẹta nẹtiwọki ti wa ni o kan lati coexist lori ọkan ẹrọ. iye isalẹ jẹ awọn atejade aiyipada; kọọkan ọkan ni overridable nipasẹ awọn baramu `Z3_*` Àwòrán ìlà àwọn àdàkọ ni: [`z3-contract.yaml`](https://github.com/ZcashFoundation/z3/blob/main/z3-contract.yaml).

| Iṣẹ́ | Mainnet | Nẹ́ẹ̀tìwọ́ọ̀kì ìdánwò | Ìforúkọsílẹ̀ |
| --- | --- | --- | --- |
| Zebra JSON-RPC | 8232 | 18232 | 29232 |
| Zebra P2P | 8233 | 18233 | (kò ṣe àtẹ̀jáde) |
| Ìlera Zebra (`/ready`) | 8080 | 18080 | 28080 |
| Zaino gRPC (profaili atọka) | 8137 | 18137 | 28137 |
| Zaino JSON-RPC (profaili atọka) | 8237 | 18237 | 28237 |
| RPC Zallet | 28232 | 40232 | 50232 |

Láàárín ẹ̀rọ Compose, àwọn iṣẹ́ máa ń yanjú nípasẹ̀ orúkọ (`zebra`, `zaino`, `zallet`).

---

## Àwọn ìsọfúnni àti ààbò wọn

| Iwọn didun | Ohun tí ó ń mú | Ṣe àtìlẹ́yìn rẹ̀? |
| --- | --- | --- |
| `z3-<network>-chain` | Ipò ẹ̀wọ̀n Zebra (~300 GB mainnet) | Àṣàyàn — a lè tún ṣe àtúnṣe |
| `z3-<network>-zallet` | Ibi ipamọ data apamọwọ ti a fi pamọ **ati** idanimọ ọjọ-ori ti o ṣii rẹ | **Bẹ́ẹ̀ni — èyí nìkan ni ohùn tí a gbọ́dọ̀ fi ṣe àtìlẹ́yìn** |
| `z3-<network>-zaino` | Ipò olùtọ́ka (pẹ̀lú ìṣàfihàn olùtọ́ka nìkan) | Àṣàyàn — a lè tún un kọ́ |
| `z3-<network>-cookie` | Kúkì RPC Zebra | Rárá — àtúnṣe |

Lati fi ipo ẹ̀rọ-ìmọ́lẹ̀ sórí àwo mìíràn kí o tó bẹ̀rẹ̀:

```bash
export Z3_CHAIN_DATA_PATH=/mnt/ssd/zebra-state
./scripts/fix-permissions.sh zebra /mnt/ssd/zebra-state
```

`docker compose --env-file .env.<network> --profile "*" down` ó dá ìdìpọ̀ náà dúró, tó sì ń pa àwọn àdàkọ rẹ̀ mọ́. `-v` ó pa wọ́n mọ́, tó sì mú kí a tún àtúnṣe ìsopọ̀ náà ṣe. `--profile "*"` nítorí náà, àwọn iṣẹ́ tó ní í ṣe pẹ̀lú ìsọfúnni (ìwé-àkójọpọ̀, àbójútó) ni a máa ń tú ká.

---

## Bí a ṣe bẹ̀rẹ̀ sí í ṣiṣẹ́.

Àwọn ohun tí ó pọn dandan: Docker Engine, Docker Compose v2.24.4+, Git. `openssl` kìkì fún ìwádìí àyẹ̀wò ìṣègùn ni wọ́n nílò.

### Regtest (ọ̀nà tó yá jùlọ láti rí àpò)

```bash
git clone https://github.com/ZcashFoundation/z3 && cd z3
./scripts/regtest-init.sh
docker compose --env-file .env.regtest up -d
```

Wo àwọn ojúewé yìí: [àwọn ìwé/àtúnṣe-ìdánwò.md](https://github.com/ZcashFoundation/z3/blob/main/docs/regtest.md) fún àwọn àṣẹ ìdánwò.

### Mainnet (ìdáná ìpele-meji)

Zebra gbọdọ pari isọdọkan ki Zallet to wulo. Ṣíṣe Zallet ni kutukutu jẹ ki o tun bẹrẹ-akopọ titi di igba ti a fi le lohun naa lati ṣe atunṣe rẹ fun awọn ohun elo miiran, ṣugbọn kii yoo ṣiṣẹ bi ẹnipe wọn ko mọ ọ daradara. `/ready` òótọ́ ni.

```bash
git clone https://github.com/ZcashFoundation/z3 && cd z3

# 1. One-time setup: local config + Zallet wallet identity
./scripts/setup-network.sh mainnet

# 2. Start Zebra and wait until it is synced
docker compose --env-file .env.mainnet up -d zebra
./scripts/check-zebra-readiness.sh

# 3. Start Zallet (and anything else in the default profile)
docker compose --env-file .env.mainnet up -d
```

Testnet ni kanna sisan pẹlu awọn ti o ba wa ni a ṣe akiyesi. `.env.testnet` àti pé, `./scripts/check-zebra-readiness.sh 18080`.

Àwọn àtúnṣe lábẹ́: `config/<network>/` dúró sí àdúgbò kí o sì yè é. `git pull`.

### Àwọn àwòkọ tí a kò lè yàn

```bash
# Lightwalletd-compatible gRPC + JSON-RPC proxy
docker compose --env-file .env.mainnet --profile indexer up -d

# Prometheus, Grafana, Jaeger, Alertmanager
docker compose --env-file .env.mainnet --profile monitoring up -d
```

Awọn ibudo Grafana aiyipada jẹ 3000 (mainnet), 13000 (testnet), 23000 (regtest).

---

## Àwọn àlàyé fún oníṣe-òwò náà

* **Àwòrán tí a dì mọ́.** Z3 kì í yí lọ sí `:latest` láìsọ̀rọ̀. Ṣe àtúnṣe pin kan nínú ìyípadà tí a ti ṣe àyẹ̀wò, tàbí ṣètò `Z3_<SERVICE>_IMAGE`. Àwọn pin náà kò tíì yí padà láti oṣù Kẹjọ 2026, nítorí náà wọ́n ti wà ṣáájú NU7 (wo àkọsílẹ̀ ipò tó wà ní òkè).
* **Àwọn àpótí tí kì í lo root.** A ti yọ àwọn agbára Linux kúrò. Àwọn àyẹ̀wò ìlera dá Àpò Owó dúró títí Zebra yóò fi múra tán. Ìlànà ìbẹ̀rẹ̀ àtúnṣe wà ní títì láìyí ohunkóhun padà.
* **Àkọsílẹ̀ iṣẹ́.** Z3 kì í dì awakọ́ àkọsílẹ̀ mọ́. Ṣètò ààlà ìwọ̀n nínú ìṣètò daemon Docker, bí bẹ́ẹ̀ kọ́ àwọn àkọsílẹ̀ yóò máa pọ̀ sí i láìlópin lórí nódù 24/7.
* **P2P.** Mainnet àti testnet ń tẹ̀jáde pọ́ọ̀tù P2P ti Zebra. Tí o bá wà lẹ́yìn NAT, ṣètò `ZEBRA_NETWORK__EXTERNAL_ADDR` sí Àdírẹ́sì Kírípítò tí àwọn ẹlẹgbẹ́ yẹ kí wọ́n pe. Regtest kò ní ẹlẹgbẹ́.
* **Zaino lórí ARM.** Àwòrán Zaino òkè-ṣàn jẹ́ ti `linux/amd64` nìkan. Lórí Apple Silicon, ó ń ṣiṣẹ́ lábẹ́ àfarawé àyàfi tí o bá kọ́ ọ láti orísun. Zebra àti Zallet jẹ́ ti ọ̀pọ̀ faaji.
* **Àwọn olùgbàlejò tí a pín.** A kò ṣètò ààlà CPU tàbí ìrántí ní àìyípadà. Fi `deploy.resources.limits` kún fáìlì àfikún bí ẹ̀rọ náà kò bá jẹ́ ti nódù nìkan.

Àtòjọ àyẹ̀wò tí ó ní ìrísí ìṣẹ́ àti FAQ: [àwọn ìwé/ìwé-ẹ̀rí.md](https://github.com/ZcashFoundation/z3/blob/main/docs/faq.md), [docs/docker-architecture.md](https://github.com/ZcashFoundation/z3/blob/main/docs/docker-architecture.md).

---

## Ta ló yẹ kó máa darí Z3?

Ó bá mi mu dáadáa.

* Awọn paṣipaarọ, awọn alabojuto ati awọn adagun iwakusa ti o lo `zcashd` gẹ́gẹ́ bí node-plus-wallet
* Awọn oniṣẹ ti o fẹ atilẹyin apamọwọ kikun-node RPC lodi si Zebra alailẹgbẹ kan
* Àwọn olùdásílẹ̀ tó nílò mainnet, testnet àti regtest lẹ́gbẹ̀ẹ́ ara wọn
* Ẹnikẹni ti o n duro soke a ikọkọ lightwalletd-agbekalẹ opin nipasẹ awọn Zaino profaili

**Gbogbo ìgbà ni irinṣẹ́ tí kò tọ̀nà**

* Àwọn olùlò ìkẹyìn tí wọ́n kàn nílò láti fi ZEC ránṣẹ́ àti láti gbà á — lo àpò ìmọ́lẹ̀ bíi ZODL / Zashi, Zingo, tàbí Zkool (ẹni tí a ń tọ́jú, tó rọ́pò YWallet)
* Àwọn ènìyàn tí wọ́n kàn fẹ́ fìdí chain múlẹ̀ — ṣiṣẹ́ Zebra (tàbí Zakura) nìkan
* Àwọn ènìyàn tí wọ́n kàn fẹ́ pèsè àwọn búlọ́ọ̀kù kéékèèké — ṣiṣẹ́ Zebra + Zaino, tàbí Zebra + lightwalletd, láìsí Zallet

---

## Àwọn ojúewé tó ní í ṣe pẹ̀lú rẹ̀

* [Zebra Ìkànnì Pípéye](/zcash-tech/zebra-full-node)  ìsopọ̀ àjùmọ̀tọ́ Z3 wrapps
* [Zaino](/zcash-tech/zaino)  Àkọsílẹ̀ àdàkọ tí kò bá pọn dandan
* [Àwọn Ìkànnì Pípéye](/zcash-tech/full-nodes)  Zebra, Zakura àti àwọn tí wọ́n ti fẹ̀yìn tì lẹ́nu iṣẹ́ zcashd
* [Àwọn Ìkànnì Lightwallet Nodes](/zcash-tech/lightwallet-nodes)  àwọn tí ọ̀ràn kàn tó ń báni sọ̀rọ̀.
* [Ìkànnì Zakura](/zcash-tech/zakura-node)  ìyípadà ojú-ìpín; kìí ṣe ohun tí Z3 ń gbé kiri lónìí.
* [Itọsọna Iṣilọ: zcashd to Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
* [Àwọn Ìpèsè fún Oníṣètò](/start-here/developer-resources)

---

## Àwọn Owó-ìṣúnná owó

* [Ibi ìpamọ́ Z3](https://github.com/ZcashFoundation/z3)
* [Àdéhùn Z3 (àwọn èbúté, àwọn ìdìpọ̀ omi, orúkọ iṣẹ́)](https://github.com/ZcashFoundation/z3/blob/main/z3-contract.yaml)
* [Zebra](https://github.com/ZcashFoundation/zebra) · [Ìwé Zebra náà](https://zebra.zfnd.org/)
* [Zaino](https://github.com/zingolabs/zaino)
* [Zallet](https://github.com/zcash/zallet) · [Ìwé Zallet](https://zcash.github.io/zallet/)
* [Àjọ Ìgbìmọ̀ Zcash  Àwọn àtúnṣe sí Z3](https://forum.zcashcommunity.com/t/zcash-z3-updates-formerly-zcashd-deprecation/48965)
* [Olùgbéejáde Z3](https://github.com/Jubrilabdulazeez/z3-launcher)  Àwòrán àkóso àwùjọ lórí ìdìpọ̀ Compose (ZecHub Hackathon)

