<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Node_RPC_and_Indexing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Jagorar Aiki: Zcash RPC na Node da Fihirisar Blockchain

Wannan shafi jagora ne mai ɗauke da misalai don hulɗa da Zcash full node da ke aiki ta JSON-RPC da kuma haɗa masa na’urar fihirisa da light wallets da masu bincike za su iya tambaya. **Ba** wata jagorar girkawa ta biyu ba ce.

Don yadda za a kunna tsarin post-`zcashd` (Zebra + Zallet, Zaino na zaɓi, tashoshi, kundin ajiya, kunna shi a matakai biyu), yi amfani da shafin [Z3 Stack](/zcash-tech/z3-stack) da [ma’ajiyar lambar Z3](https://github.com/ZcashFoundation/z3). Don bayanin yarjejeniyar nodes, duba [Full Nodes](/zcash-tech/full-nodes) da [Zebra Full Node](/zcash-tech/zebra-full-node).

`zcashd` ya kai ƙarshen wa’adin amfani a ranar 18 ga Yuli 2026. Sabbin ayyukan masu gudanarwa ya kamata su mayar da hankali kan Zebra (ko [Zakura](/zcash-tech/zakura-node)) tare da wallet/fihirisa, ba `zcashd` ba.

---

## A Taƙaice

* **JSON-RPC** ita ce hanyar da masu gudanarwa da wallets ke amfani da ita don tambayar node game da saman chain, nodes na haɗin gwiwa, da (a kan tsarin wallet) ma’auni. A Z3, Zebra ce ke samar da RPC na node; Zallet kuwa tana samar da RPC na wallet.
* **Regtest** shi ne wurin da ya dace don koyon kiran umarni. rpc-router na Z3 a kan `http://127.0.0.1:8181` yana karɓar `zebra` / `zebra` kuma yana tura hanyoyin node zuwa Zebra, na wallet kuma zuwa Zallet.
* **Mainnet da testnet** suna amfani da tantancewa ta cookie a kan Zebra. Kada ku kwafi sunan mai amfani/kalmar sirrin regtest zuwa node na jama’a.
* **Fihirisa** aiki ne dabam da tantancewa. Zebra tana tantancewa. [Zaino](/zcash-tech/zaino) (Z3 `--profile indexer`) tana samar da gRPC mai jituwa da lightwalletd. [Ztreamer](https://github.com/zcashlabs/ztreamer) na’urar fihirisa ce da ke amfani da Zakura; ba ta cikin abin da Z3 ke bayarwa.
* JSON-RPC na Zaino da gRPC na na’urar fihirisa ta zaɓi ta Zebra an tanade su don loopback ko hanyar sadarwa amintacciya. Kada ku fallasa su ga intanet ba tare da tantancewa ba.

---

## Wane tsari ne ke amsa wace kira

| Abin da kuke buƙata | Yi magana da | Tashar host ta Z3 mainnet | Bayani |
| --- | --- | --- | --- |
| Saman chain, nodes na haɗin gwiwa, `getblockchaininfo` | JSON-RPC na Zebra | 8232 | Tantancewa ta cookie |
| Ma’aunin wallet, adireshoshin karbar kudi, aikawa | RPC na Zallet | 28232 | Tsari dabam; manhaja ce ta beta |
| Tubalan bayanai ƙanƙantattu don light wallets | gRPC na Zaino | 8137 | Sai da `--profile indexer`; plaintext h2c |
| Wakilin JSON-RPC na mai bincike / gidan rabon kudin gwaji | JSON-RPC na Zaino | 8237 | Hanyar sadarwa amintacciya kawai |
| Gwada duk waɗannan ba tare da daidaita bayanai ba | Z3 regtest rpc-router | 8181 | Sunan mai amfani `zebra` / kalmar sirri `zebra` |

Jadawalin tashoshi da sunayen ayyukan Compose: [Z3 Stack](/zcash-tech/z3-stack) da [`z3-contract.yaml`](https://github.com/ZcashFoundation/z3/blob/main/z3-contract.yaml).

---

## Fara gwadawa a kan regtest

Daga kwafin Z3, bayan `./scripts/regtest-init.sh` da `docker compose --env-file .env.regtest up -d`:

```bash
# Node method (Zebra)
curl -s -X POST -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","method":"getblockchaininfo","params":[],"id":1}' \
  http://127.0.0.1:8181

# Wallet method (Zallet)
curl -s -X POST -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","method":"getwalletinfo","params":[],"id":2}' \
  http://127.0.0.1:8181
```

Sakamakon `getblockchaininfo` mai kyau yana ƙunshe da `"blocks"` da taswirar `"upgrades"`. Idan curl ya tsaya cak, router bai fara aiki ba; idan kun sami `401`, kai tsaye kuna haɗuwa da Zebra maimakon router (Zebra kai tsaye a kan regtest shi ne `29232` kuma har yanzu yana buƙatar bayanan tantancewa na router sai dai idan kun canza su).

Cikakken tsarin aikin regtest, har da hakar tubalan kunna tsarin: [Z3 `docs/regtest.md`](https://github.com/ZcashFoundation/z3/blob/main/docs/regtest.md).

---

## JSON-RPC na Mainnet / testnet (tantancewa ta cookie)

A kan mainnet da testnet, Zallet da sabis na Zaino na zaɓi suna karanta **kundin ajiya na cookie da aka raba**. Ana sabunta wannan cookie idan an kunna tsarin; ba abin da ake nufin adanawa a matsayin madadin ba ne.

**Kada** ku wallafa JSON-RPC na Zebra a intanet ɗin jama’a. Ku kira shi daga hanyar sadarwar Compose (`zebra:8232`), ko daga host kawai idan kun ɗaure shi da loopback.

Gwaje-gwajen yau da kullum na mai gudanarwa bayan Zebra ya zama `/ready`:

```bash
# Wait until Zebra is synced (Z3 helper)
./scripts/check-zebra-readiness.sh

# Then start Zallet
docker compose --env-file .env.mainnet up -d
```

`getblocktemplate` / `getmininginfo` hanyoyin RPC ne na hakar kudaden dijital. Pools ɗin da har yanzu suke tsammanin tsari guda ɗaya na `zcashd` suna buƙatar Zebra (ko Zakura) don samfuran tubalan, tare da duk wallet ɗin da suke amfani da shi don coinbase. Duba [Zcash Mining Pools](/using-zcash/zcash-mining-pools) da [jagorar ƙaura](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Haɗa na’urar fihirisa

Ayyukan tantancewa da fihirisa ayyuka ne mabambanta.

### Zaino (abin da Z3 ke bayarwa)

Zaino tana karanta Zebra kuma tana samar da API na gRPC mai jituwa da lightwalletd tare da wakilin JSON-RPC. Zallet **ba** ta buƙatar akwati mai zaman kansa na Zaino; tana haɗa dakunan karatu na Zaino kuma tana magana da Zebra ta JSON-RPC. Ku fara Zaino mai zaman kansa idan kuna son light wallets na waje, masu bincike, ko gidajen rabon kudin gwaji su yi amfani da shi:

```bash
docker compose --env-file .env.mainnet --profile indexer up -d
```

Ku jira har sai an daidaita Zebra kafin ku sa abokan hulɗa su haɗu da Zaino. Na’urar fihirisa mai yawa da ke cike gibin bayanai tare da yawan haɗin fetch na iya rage saurin verifier na Zebra; ku riƙe `fetch_concurrency` a ƙananan lambobi guda ɗaya har sai na’urar fihirisa ta kama bayanan.

gRPC na regtest (plaintext; tashar `28137`):

```bash
# From the Z3 repo, after: scripts/vendor.sh zaino
# and: docker compose --env-file .env.regtest --profile indexer up -d zaino

grpcurl -plaintext \
  -import-path vendor/zaino/zaino-proto/proto \
  -proto service.proto \
  127.0.0.1:28137 \
  cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLightdInfo

grpcurl -plaintext \
  -import-path vendor/zaino/zaino-proto/proto \
  -proto service.proto \
  -d '{}' \
  127.0.0.1:28137 \
  cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLatestBlock
```

gRPC na Zaino plaintext h2c ne a dukkan hanyoyin sadarwa. Ku ƙare TLS a wani reverse proxy idan wani abu da ke wajen host zai haɗu. Ƙarin bayani: [Zaino](/zcash-tech/zaino) da [Z3 `docs/regtest.md`](https://github.com/ZcashFoundation/z3/blob/main/docs/regtest.md).

### Sauran na’urorin fihirisa (ba na Z3 ba)

* **lightwalletd** — tsohon sabar compact-block. Har yanzu ana amfani da shi a wasu wurare; Zaino ita ce hanyar da ta gaje shi don wannan aiki.
* **Ztreamer** — na’urar fihirisa da ke amfani da Zakura da aiwatarwar `CompactTxStreamer`. Ba sabis na Z3 ba ce. Duba [Ztreamer ma’ajiyar lamba](https://github.com/zcashlabs/ztreamer).
* **Zinder** — na’urar fihirisar Zcash Foundation (alpha). Tana karanta daga archive Zebra ko node na Zakura kuma tana samar da nata API na gRPC na `WalletQuery` da adaftan `CompactTxStreamer` mai jituwa da lightwalletd. Jagorar farawa da sauri ta tana aiki kusa da node na Z3, amma ba sabis na Z3 ba ce. Duba [Zinder](/zcash-tech/zinder).
* **Zebra `rpc.indexer_listen_addr`** — mai sauraron gRPC na zaɓi *a cikin* Zebra. Z3 ba ya buƙatarsa kuma ba ya wallafa shi ga host.

---

## Kurakurai da aka saba yi

**Kiran hanyoyin wallet a kan Zebra.** `getwalletinfo` da RPC na aikawa na Zallet ne (ko wani wallet), ba na node ɗin yarjejeniyar ba.

**Fara Zallet kafin Zebra ya zama `/ready`.** Zallet zai ci gaba da sake farawa. Ku yi amfani da `scripts/check-zebra-readiness.sh` a mainnet/testnet.

**Kwafar `zebra`/`zebra` na regtest zuwa mainnet.** Tantancewa ta cookie ita ce tsohuwar hanyar mainnet/testnet saboda dalili.

**Ɗaukar Zaino a matsayin full node.** Zebra (ko Zakura) ce ke tantancewa. Zaino tana yin fihirisa.

**Fallasa JSON-RPC na Zaino ko gRPC na na’urar fihirisa ta Zebra ga jama’a.** An tanadi waɗannan wuraren sadarwa don loopback ko amintacciyar hanyar sadarwa ta sirri.

**Zaton cewa kowanne light wallet yana iya magana da Zaino.** Ku duba sakin da wallet ɗin yake da shi a yanzu, ku kwatanta shi da ƙa’idar sadarwar da yake aiwatarwa.

---

## Shafuka masu alaƙa

* [Z3 Stack](/zcash-tech/z3-stack) — girkawa, tashoshi, kundin ajiya, kunna shi a matakai biyu
* [Zaino](/zcash-tech/zaino) — rawar na’urar fihirisa da bayanan mai gudanarwa
* [Full Nodes](/zcash-tech/full-nodes)
* [Zebra Full Node](/zcash-tech/zebra-full-node)
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)
* [Zcash Stack](/guides/zcash-stack) — Zebra + lightwalletd (ko Zaino) a kan Kubernetes ko Compose na Docker
* [Jagorar Ƙaura: zcashd zuwa Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
* [Zingolib da Koyarwar Zaino](/guides/zingolib-and-zaino-tutorial)

## Albarkatu

* [Ma’ajiyar lambar Z3](https://github.com/ZcashFoundation/z3)
* [Littafin girke-girken Z3 regtest (curl / grpcurl)](https://github.com/ZcashFoundation/z3/blob/main/docs/regtest.md)
* [Tambayoyi akai-akai game da Z3](https://github.com/ZcashFoundation/z3/blob/main/docs/faq.md)
* [Zebra](https://zebra.zfnd.org/)
* [Zaino](https://github.com/zingolabs/zaino)
* [Zallet Littafi](https://zcash.github.io/zallet/)
* [Ztreamer](https://github.com/zcashlabs/ztreamer)

**Sabuntawa na ƙarshe:** Satumba 2026
