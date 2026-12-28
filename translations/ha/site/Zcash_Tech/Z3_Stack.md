<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Z3_Stack.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Z3 Stack

**Z3 Stack** shi ne dandalin node da aka haɗa cikin kunshin na Zcash Foundation: **Zebra** (full node) + **Zallet** (wallet na full node), tare da mai tsara bayanai **Zaino** na zaɓi. An ƙera shi don maye gurbin tsarin `zcashd` shi kaɗai, wanda ya haɗa yarjejeniyar nodes da wallet a cikin binary guda ɗaya, kuma ya kai ƙarshen rayuwarsa a ranar 18 Yuli 2026.

Aiwatarwar misali ita ce aikin Compose na Docker a [github.com/ZcashFoundation/z3](https://github.com/ZcashFoundation/z3).

> **Matsayi, 14 Nuwamba 2026: sigogin tsoho sun riga NU7.** An yi gyaran `docker-compose.yml` na Z3 na ƙarshe a ranar 10 Agusta 2026. Har yanzu yana amfani da `zfnd/zebra:6.2.3` da `zodlinc/zallet:v0.1.0-beta.1`, waɗanda aka fara da su a matsayin binary na `zallet-zaino`. [NU7](NU7.md) ya fara aiki a Mainnet a tubalin bayanai na 3,543,405 a ranar 6 Nuwamba 2026, kuma Zebra 7.0.0 ko wanda ya fi haka ne kawai ke bin sa: Zebra na 6.x yana nan a kan tsoffin ƙa’idoji kuma ya fita daga chain na ainihi. Zallet v0.1.0-beta.4, sigar farko da ke bin NU7, ba ta ƙara ɗauke da `zallet-zaino` ko kaɗan. Duba ma’ajiyar lambar don ganin ko akwai sababbin sigogi kafin turawa. Idan ku da kanku kuka sauya hotunan, ku lura cewa ragowar backend na `zebra` na Zallet yana karanta kundin bayanan Zebra kai tsaye, don haka dole ne Zallet ya yi aiki a kan host ɗin nan tare da damar shiga kundin ([Zallet](Zallet.md)).

---

## A taƙaice

* Z3 **ba sabon client na yarjejeniyar nodes ba ne**. Hanya ce ta tafiyar da stack na bayan `zcashd` tare: Zebra na tantance chain, Zallet na riƙe maɓallai kuma yana samar da RPC na wallet, yayin da Zaino (na zaɓi) ke amfani da yarjejeniyar gRPC ta lightwalletd.
* `zcashd` ya haɗa node da wallet. Z3 **ya raba waɗannan ayyuka**. Dandalan ciniki, pool na hakar kudaden dijital, da sauran masu tafiyar da wallet na full node suna ƙaura zuwa wannan haɗin, maimakon zuwa Zebra shi kaɗai.
* Ayyukan Compose guda uku da aka ware za su iya gudana a host ɗaya: **mainnet**, **testnet**, da **regtest**.
* Daidaita Mainnet a karon farko yakan ɗauki kusan **sa’o’i 24–72** da wajen **300 GB**. Regtest yana farawa cikin daƙiƙu, kuma shi ne wurin da ya dace don koyon stack ɗin.
* A cikin hoton Z3 da aka kulle, Zallet yana tafiyar da backend na `zallet-zaino` (ɗakunan karatu na mai tsara bayanai na Zaino) kuma yana magana da Zebra ta JSON-RPC. Zallet ya cire wannan backend a v0.1.0-beta.4; Zallet na yanzu yana karanta bayanan Zebra kai tsaye. Ana buƙatar sabis na Zaino shi kaɗai idan kuna son endpoint mai jituwa da lightwalletd don wallet na waje.
* Zallet yana cikin **beta**. Sauye-sauyen da ke karya jituwa na iya tilasta goge wallet da sake ƙirƙirarsa. Kada ku ɗauke shi a matsayin cikakkiyar manhajar kula da kadarori don manyan kuɗaɗe.

---

## Dalilin kasancewar Z3

A mafi yawan tsawon rayuwar Zcash, `zcashd` shi ne full node na misali, kuma shi kaɗai ne wallet na full node da ake amfani da shi wajen samar da ayyuka. Wannan ne tsarin da dandalan ciniki, pool, da masu kula da kadarori suka haɗa da nasu.

An dakatar da `zcashd`. An mayar da yarjejeniyar nodes zuwa [Zebra](/zcash-tech/zebra-full-node) (kuma yanzu zuwa [Zakura](/zcash-tech/zakura-node) ma). An mayar da wallet ɗin da ke ciki zuwa [Zallet](https://github.com/zcash/zallet). Ana sauya hidimar wallet mai sauƙi daga [lightwalletd](/zcash-tech/lightwallet-nodes) zuwa [Zaino](/zcash-tech/zaino).

Waɗannan sassa uku suna cikin ma’ajiyar lamba daban-daban, suna da jadawalin fitar da siga daban-daban, kuma suna da saituna daban-daban. Z3 shi ne haɗin da ke tsakaninsu: hotuna masu sigogi da aka kulle, gwajin lafiyar da ke hana wallet farawa har sai node ya daidaita, tashoshi da kundin bayanai na kowace network, da kuma hanyar gudanarwa da aka rubuta.

Sunan gajeren bayani ne da ake amfani da shi a ecosystem — Zebra, Zaino, Zallet — duk da cewa fayil ɗin Compose na tsoho yana fara Zebra da Zallet ne kawai. Zaino bayanin martaba ne na Compose, ba tsari na uku da ake buƙata ba.

---

## Gine-gine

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

| Kashi | Aikinsa a Z3 | Ana buƙatarsa? |
| --- | --- | --- |
| **Zebra** | Yana daidaita chain da tantance shi, yada bayanai, JSON-RPC, da endpoint na lafiyar aiki | Eh |
| **Zallet** | Wallet na full node. Hoton beta.1 da aka kulle yana tafiyar da backend na ɗakin karatu na Zaino (`zallet-zaino`, an cire shi a Zallet beta.4) kuma yana haɗuwa kai tsaye da JSON-RPC na Zebra. **Ba ya kiran** kwandon Zaino na tsaye | Eh |
| **Zaino** | Mai tsara bayanai na tsaye. gRPC mai jituwa da lightwalletd don wallet mai sauƙi na waje, tare da wakilin JSON-RPC don masu bincike da gidajen rabon kuɗin gwaji | A’a — `--profile indexer` |

Z3 yana kulle sigogin hotuna a cikin `docker-compose.yml`. Yi amfani da `Z3_ZEBRA_IMAGE`, `Z3_ZAINO_IMAGE`, ko `Z3_ZALLET_IMAGE` don sauya su idan kuna buƙatar wata alama daban.

---

## Bambancinsa da zcashd

| | zcashd | Z3 |
| --- | --- | --- |
| Harshen shirye-shirye | C++ (reshe daga Bitcoin) | Ayyukan Rust, waɗanda aka tsara da Compose na Docker |
| Tsarin tafiyar da ayyuka | Binary guda ɗaya: node + wallet | Kwandon node da wallet dabam |
| Yarjejeniyar nodes | An dakatar da shi (EOS 18 Yuli 2026) | Zebra (ko wani node mai jituwa) |
| Wallet | `wallet.dat` da aka gina a ciki | Zallet, kundin bayanai da aka ɓoye da age |
| Wallet mai sauƙi | Yawanci lightwalletd na daban | Bayanin martaba na Zaino na zaɓi |
| Saituna | `zcash.conf` | Fayiloli na kowace network a ƙarƙashin `config/<network>/` tare da fayilolin yanayi na Compose |
| Networks a host ɗaya | Matsalar karo na tashoshi | Na asali: `z3-mainnet`, `z3-testnet`, `z3-regtest` |

Idan har yanzu kuna da wallet na `zcashd`, ku bi ZecHub[jagorar ƙaura](/guides/migration-guide-zcashd-to-zebrad-zallet) da umarnin `migrate-zcashd-wallet` na Zallet maimakon kwafe `wallet.dat` zuwa kundin Z3.

---

## Networks

Z3 ayyukan Compose guda uku ne masu zaman kansu. Ba sa raba tashoshi ko kundin bayanai.

| Network | Sunan aikin | Amfaninsa | Daidaitawar farko | Kuɗaɗen gaske |
| --- | --- | --- | --- | --- |
| **mainnet** | `z3-mainnet` | Ayyukan samarwa | Sa’o’i 24–72 | Eh |
| **testnet** | `z3-testnet` | Gwajin shirye-shirye a test network na jama’a | Sa’o’i 2–12 | A’a (ZEC na gwaji) |
| **regtest** | `z3-regtest` | Gwaji a kwamfuta ta gida: tubalin bayanai nan take, babu abokan haɗi | Daƙiƙu | A’a |

Ya kamata sababbin masu gudanarwa su fara da **regtest**, su tabbatar da ayyukan RPC da wallet, sannan su matsa zuwa testnet ko mainnet.

---

## Tashoshin host na tsoho

An tsara dukkan networks ukun su yi aiki tare a kan na’ura ɗaya. Ƙimomin da ke ƙasa su ne waɗanda aka wallafa na tsoho; ana iya sauya kowannensu ta hanyar madaidaicin canjin yanayi na `Z3_*`. Teburin ma’auni na hukuma yana a [`z3-contract.yaml`](https://github.com/ZcashFoundation/z3/blob/main/z3-contract.yaml).

| Sabis | Mainnet | Testnet | Regtest |
| --- | --- | --- | --- |
| JSON-RPC na Zebra | 8232 | 18232 | 29232 |
| P2P na Zebra | 8233 | 18233 | (ba a wallafa ba) |
| Lafiyar aiki na Zebra (`/ready`) | 8080 | 18080 | 28080 |
| gRPC na Zaino (bayanin martabar mai tsara bayanai) | 8137 | 18137 | 28137 |
| JSON-RPC na Zaino (bayanin martabar mai tsara bayanai) | 8237 | 18237 | 28237 |
| RPC na Zallet | 28232 | 40232 | 50232 |

A cikin network ɗin Compose, ana samun sabis ta sunansu (`zebra`, `zaino`, `zallet`).

---

## Bayanai da kwafin ajiya

| Kundin bayanai | Abin da yake ɗauke da shi | A yi masa kwafin ajiya? |
| --- | --- | --- |
| `z3-<network>-chain` | Yanayin chain na Zebra (kimanin 300 GB a mainnet) | Na zaɓi — ana iya sake daidaita shi |
| `z3-<network>-zallet` | Rumbun bayanan wallet da aka ɓoye **da** asalin age da ke buɗe shi | **Eh — wannan ne kundin bayanai kaɗai da dole ne a yi wa kwafin ajiya** |
| `z3-<network>-zaino` | Yanayin mai tsara bayanai (idan bayanin martabar mai tsara bayanai kaɗai ne aka kunna) | Na zaɓi — ana iya sake gina shi |
| `z3-<network>-cookie` | Kukin RPC na Zebra | A’a — ana sake samar da shi |

Don sanya bayanan chain a wani faifai kafin farawa na farko:

```bash
export Z3_CHAIN_DATA_PATH=/mnt/ssd/zebra-state
./scripts/fix-permissions.sh zebra /mnt/ssd/zebra-state
```

`docker compose --env-file .env.<network> --profile "*" down` yana dakatar da stack kuma yana adana kundin bayanai. Ƙara `-v` yana share su kuma yana tilasta cikakkiyar sake daidaitawa. Ku haɗa da `--profile "*"` don a rushe ayyukan da aka kunna ta bayanin martaba (mai tsara bayanai, sa ido) yadda ya kamata.

---

## Farawa

Abubuwan da ake buƙata: Engine na Docker, Compose v2.24.4+ na Docker, Git. Ana buƙatar `openssl` ne kawai don regtest.

### Regtest (hanya mafi sauri don ganin stack ɗin)

```bash
git clone https://github.com/ZcashFoundation/z3 && cd z3
./scripts/regtest-init.sh
docker compose --env-file .env.regtest up -d
```

Duba [docs/regtest.md](https://github.com/ZcashFoundation/z3/blob/main/docs/regtest.md) don umarnin gwaji.

### Mainnet (farawa a matakai biyu)

Dole ne Zebra ya gama daidaitawa kafin Zallet ya fara amfani. Fara Zallet da wuri zai sa ya ci gaba da sake farawa har sai `/ready` ya zama gaskiya.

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

Testnet yana bin irin wannan tsari da `.env.testnet` da `./scripts/check-zebra-readiness.sh 18080`.

Canje-canjen da aka yi a ƙarƙashin `config/<network>/` suna nan a kwamfutarku kuma suna tsira bayan `git pull`.

### Bayanan martaba na zaɓi

```bash
# Lightwalletd-compatible gRPC + JSON-RPC proxy
docker compose --env-file .env.mainnet --profile indexer up -d

# Prometheus, Grafana, Jaeger, Alertmanager
docker compose --env-file .env.mainnet --profile monitoring up -d
```

Tashoshin Grafana na tsoho su ne 3000 (mainnet), 13000 (testnet), 23000 (regtest).

---

## Bayanan gudanarwa

* **Hotuna masu sigogi da aka kulle.** Z3 ba ya canzawa kai tsaye zuwa `:latest`. Ɗaukaka siga a cikin canjin da aka yi nazari, ko saita `Z3_<SERVICE>_IMAGE`. Ba a sauya sigogin tun Agusta 2026 ba, don haka sun riga NU7 (duba bayanin matsayi a sama).
* **Kwandon da ba ya aiki da root.** An cire damar Linux. Gwajin lafiya yana hana wallet farawa har sai Zebra ya shirya. An kunna manufar sake farawa ta tsoho.
* **Rajistan ayyuka.** Z3 ba ya kulle direban rajistan ayyuka. Saita iyakar girma a saitunan daemon na Docker ko rajistan ayyuka za su ci gaba da ƙaruwa ba iyaka a kan node mai aiki dare da rana.
* **P2P.** Mainnet da testnet suna wallafa tashar P2P ta Zebra. Idan kuna bayan NAT, saita `ZEBRA_NETWORK__EXTERNAL_ADDR` zuwa adireshin da ya kamata abokan haɗi su kira. Regtest ba shi da abokan haɗi.
* **Zaino a ARM.** Hoton Zaino na asali na `linux/amd64` ne kawai. A kan Apple Silicon, yana aiki ta kwaikwayo sai kun gina shi daga lambar tushe. Zebra da Zallet suna tallafa wa tsarin gine-gine da yawa.
* **Host ɗin da aka raba.** Ba a saita iyakar CPU ko ƙwaƙwalwa ta tsoho. Ƙara `deploy.resources.limits` a fayil ɗin sauyawa idan ba a ware na’urar don node kaɗai ba.

Jerin abubuwan dubawa da FAQ masu dacewa da ayyukan samarwa: [docs/faq.md](https://github.com/ZcashFoundation/z3/blob/main/docs/faq.md), [docs/docker-architecture.md](https://github.com/ZcashFoundation/z3/blob/main/docs/docker-architecture.md).

---

## Wa ya kamata ya tafiyar da Z3

**Ya dace da**

* Dandalan ciniki, masu kula da kadarori, da pool na hakar kudaden dijital da suka yi amfani da `zcashd` a matsayin node da wallet
* Masu gudanarwa da ke son RPC na wallet na full node da ake tallafawa, wanda ke aiki da Zebra da aka daidaita
* Masu haɓaka manhaja da ke buƙatar mainnet, testnet, da regtest su yi aiki a lokaci guda
* Duk wanda ke kafa endpoint mai zaman kansa, mai jituwa da lightwalletd, ta bayanin martabar Zaino

**Yawanci bai dace ba ga**

* Masu amfani na ƙarshe da ke buƙatar aikawa da karɓar ZEC kawai — ku yi amfani da wallet mai sauƙi kamar ZODL / Zashi, Zingo, ko Zkool (magajin YWallet da ake ci gaba da kula da shi)
* Mutanen da ke son tantance chain kawai — ku tafiyar da Zebra (ko Zakura) shi kaɗai
* Mutanen da ke son hidimar tubalan bayanai ƙanana kawai — ku tafiyar da Zebra + Zaino, ko Zebra + lightwalletd, ba tare da Zallet ba

---

## Shafuka masu alaƙa

* [Zebra Full Node](/zcash-tech/zebra-full-node) — node na yarjejeniyar nodes da Z3 ke tattarawa
* [Zaino](/zcash-tech/zaino) — bayanin martabar mai tsara bayanai na zaɓi
* [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura, da tsohon zcashd
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) — abin da wallet masu sauƙi ke magana da shi
* [Zakura Node](/zcash-tech/zakura-node) — wani full node dabam; ba shi ne abin da Z3 ke jigilarwa a yau ba
* [Jagorar Ƙaura: zcashd zuwa Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
* [Albarkatun Masu Haɓaka Manhaja](/start-here/developer-resources)

---

## Albarkatu

* [Ma’ajiyar lambar Z3](https://github.com/ZcashFoundation/z3)
* [Ƙa’idar Z3 (tashoshi, kundin bayanai, sunayen ayyuka)](https://github.com/ZcashFoundation/z3/blob/main/z3-contract.yaml)
* [Zebra](https://github.com/ZcashFoundation/zebra) · [Littafin Zebra](https://zebra.zfnd.org/)
* [Zaino](https://github.com/zingolabs/zaino)
* [Zallet](https://github.com/zcash/zallet) · [Littafin Zallet](https://zcash.github.io/zallet/)
* [Zcash Dandalin Al’umma — sabuntawar Z3](https://forum.zcashcommunity.com/t/zcash-z3-updates-formerly-zcashd-deprecation/48965)
* [Ƙaddamar da Z3](https://github.com/Jubrilabdulazeez/z3-launcher) — tsarin sarrafawa na al’umma a saman Compose stack na hukuma (ZecHub Hackathon)
