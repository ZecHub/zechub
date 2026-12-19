# Zinder Nuŋlɔɖoɖola [Indexer]

Zinder nye Zcash ƒe nuŋlɔɖoɖola si wòate ŋu adzra ɖe wò ŋutɔ ƒe dɔwɔƒe, si woŋlɔ le Rust me eye Zcash Foundation ɖee fia. Exlẽ ɖoɖonu [chain] la zi ɖeka tso Zebra alo Zakura ɣaɣla dzesi ŋɔŋlɔ blibo [full node] me, edzra ŋutinya ɖeka si le ɖoɖo me tso eŋu, eye etsɔ ŋutinya ma na gakotokuwo [wallet], dɔwɔnuwo kple dzodzemɔnuwo geɖe le ɣeyiɣi ɖeka me. Gakotoku kpui siwo li xoxo ate ŋu ade eŋu to adapter si sɔ kple lightwalletd dzi. Le 2026-12-01 dzi la, Zcash Foundation ʋu Mainnet kple Testnet ƒe ɖoƒe siwo amewo katã ate ŋu azã, ale be gakotokuwo kple dɔwɔnuwo ate ŋu atsi Zinder ŋu evɔ womadzra ɖe wo ŋutɔ ƒe dɔwɔƒe o.

> **Zinder le alpha ƒe ɖoƒe.** Eƒe README ŋutɔ gblɔ be eƒe dzɔtso API, lightwalletd ƒe ɖoɖo si wòate ŋu akpe ɖo, nudzraɖoƒe ƒe ɖoɖowo kple edɔwɔ ƒe ɖoɖo atrɔ, eye be version si wode dzesi na ƒe dedeɖe le eme menye ŋugbedodo be eƒe nɔnɔme matɔ o. Tsi tre ɖe version tututuwo ŋu eye nɔ klalo na yɔyɔ siwo ate ŋu aɖe nuwo ƒe dɔwɔwɔ ɖa.

## Nya veviwo le kpukpui me

* **Zebra** alo **Zakura** kpɔa ɖoɖonu la ƒe nyateƒenyenye ɖa. **Zinder** wɔa nuŋlɔɖoɖo na nu siwo le ɣaɣla dzesi ŋɔŋlɔ la me eye etsɔa wo na dɔzãlawo.
* Mɔ eve li siwo dzi woato ade eme: Zinder ƒe `WalletQuery` gRPC API ŋutɔ, kple adapter bubu si ƒoa nu le lightwalletd ƒe `CompactTxStreamer` ɖoɖo me, ale be gakotoku siwo wowɔ na lightwalletd ate ŋu atsi eŋu evɔ womatrɔ woƒe code o.
* Wodea xexlẽ ɖesiaɖe ɖe ɖoɖonu ƒe nɔnɔme ɖeka ("epoch") ŋu, ale be ɣeyiɣi si wowɔa sync na nyatakaka ƒe ƒuƒoƒo la, womakɔ nyatakaka tso ɖoɖonu ƒe nuwuwu eve siwo le tsitre ɖe wo nɔewo ŋu o. Ŋɔŋlɔdzesiwo kple ɣaɣla gaɖoɖowo [shielded] ƒe didi nɔa gakotoku la me.
* Wowɔe na dɔwɔla ɖeka si ƒoa ɣaɣla dzesi ŋɔŋlɔ ɖeka eye wònaa dɔzãla geɖe dɔwɔƒe. Ne èle ɖoƒe siwo amewo katã ate ŋu azã ɖe go la, tsɔ wò ŋutɔ ƒe TLS, amenyenye ƒe dzedze kple biabia ƒe sewo ɖe wo ŋgɔ. Foundation hã ƒoa TLS ɖoƒe siwo amewo katã ate ŋu azã na lightwalletd ɖoɖo la kple dzɔtso API la siaa.
* Version yeyewo dzea afia kaba (0.7.0 va se ɖe 0.12.0 dome le 2026-11-10 kple 2026-11-14 dome), eye wo dometɔ geɖe trɔ nuwo ale gbegbe be xoxoawo megawɔa dɔ o. Xlẽ nu siwo trɔ ƒe ŋlɔɖi hafi nèwɔ yɔyɔ ɖesiaɖe.
* Le Foundation ƒe Mainnet dodokpɔwo me la, Zinder na gakotokuwo ƒe gbugbɔɖoɖo siwo le edzi le ɣeyiɣi ɖeka me wòle abe zi 8 sɔŋu wu Go lightwalletd ene, eye ewɔ eƒe nuŋlɔɖoɖo le aɖabaƒoƒo 42 me (abe zi 6 kabakaba wu Go lightwalletd ene).

## Afi si Zinder le

Gakotoku kpuiwo meƒoa nu kple ɣaɣla dzesi ŋɔŋlɔ blibo tẽ o. Wobiaa gaɖoɖowo ƒuƒoƒe [block] kpuiwo, ati ƒe nɔnɔmewo kple gaɖoɖo [transaction] ƒe nyatakaka tso nuŋlɔɖoɖola gbɔ (kpɔ [Gakotoku kpuiwo ƒe ɣaɣla dzesi ŋɔŋlɔwo](/zcash-tech/lightwallet-nodes)). Nuŋlɔɖoɖola geɖe li azɔ le Zcash ƒe xexeme si ate ŋu awɔ esia:

| Nuŋlɔɖoɖola | Gbe si me woŋlɔe | Ame si kpɔa edzi | Nu si ŋu wòƒoa nu | Ŋlɔɖiwo |
|:--|:--|:--|:--|:--|
| lightwalletd | Go | ECC / Zcash ƒe dukɔme | Zebra alo zcashd | Gakotoku kpui ƒe server gbãtɔ |
| [Zaino](/zcash-tech/zaino) | Rust | Zingo Labs | Zebra alo zcashd | Nuŋlɔɖoɖola ƒe tiatia si wòate ŋu atsɔ akpe ɖe Z3 stack ŋu |
| [Ztreamer](https://github.com/zcashlabs/ztreamer) | Rust | zcashlabs | Zakura ɣaɣla dzesi ŋɔŋlɔ si de eme | Kpɔ [Zaino kple Ztreamer ƒe dodokpɔ ƒe sɔsɔ](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer) |
| **Zinder** | Rust | Zcash Foundation | Zebra 7.1.0 alo Zakura 1.9.0 (archive ɣaɣla dzesi ŋɔŋlɔ) | Alpha. Dzɔtso API kple lightwalletd adapter, eye ne èdi la, dzodzemɔnu ƒe xexlẽwo hã. Ɖoƒe siwo amewo katã ate ŋu azã le dɔ wɔm. |

Zinder ƒe nuŋlɔɖiwo gblɔe pole be ɣeyiɣi kaŋu wòanye tiatia nyui: enyo wu ne ele be ɖoɖonu ƒe nyatakaka kpɔkpɔ nanɔ anyi ne gakotoku ɖeka ƒe dɔwɔɖoɖo nu hã va, nana dɔzãla vovovo geɖe nu, alo nana esrɔ̃ ɖe gakotoku ɖeka ƒe code ŋu o. Le gakotoku ɖeka si ƒe akpawo bla ɖe wo nɔewo ŋu ŋutɔ gome la, nuŋlɔɖoɖola si de eme ate ŋu anɔ bɔbɔe wu; eye dɔzãla si hiã nyatakaka si le ɣaɣla dzesi ŋɔŋlɔ la ŋutɔ gbɔ ko ate ŋu azã Zebra ƒe RPC tẽ.

## Ale si wowɔe

Woɖe Zinder fia abe dɔwɔ ƒe vevietɔ kple pluginwo ƒe ƒuƒoƒo ene. Dɔwɔ ƒe vevietɔ la xlẽa ɖoɖonu la tso ɣaɣla dzesi ŋɔŋlɔ me zi ɖeka, wɔa nuŋlɔɖoɖo si woɖo kpe edzi, eye wòkpɔa eŋu be wòanɔ nyateƒe ne gaɖoɖowo ƒuƒoƒe yeyewo va (ne ɖoɖonu la trɔ emegbe hã). Nu ɖesiaɖe si ƒoa nu kple gakotoku, dzodzemɔnu alo dɔwɔnu bubu nye plugin si xlẽa nu tso nuŋlɔɖoɖo ɖeka ma me: lightwalletd plugin la ƒoa nu le `CompactTxStreamer` me, dzɔtso `WalletQuery` API la naa ŋusẽ siwo sɔ gbɔ wu, eye dzodzemɔnu / CipherScan plugin siwo wòate ŋu atsɔ akpe ɖe eŋu naa mɔ bubuwo. Pluginwo ƒe xexlẽme meɖo se o: wo katã ate ŋu azã nuŋlɔɖoɖo ɖeka ma.

Zinder ma dɔ la ɖe dɔwɔɖoɖo vovovowo me; ɖe sia ɖe wɔa dɔ ɖeka:

| Dɔwɔɖoɖo | Eƒe dɔ |
|:--|:--|
| `zinder-ingest` | Eya ɖeɖe ko ŋlɔa nu ɖe ɖoɖonu ƒe nudzraɖoƒe si woɖo kpe edzi (RocksDB) me. Edzea ɣaɣla dzesi ŋɔŋlɔ la yome, kpɔa ɖoɖonu ƒe tɔtrɔwo gbɔ, eye wòdzraa mempool ƒe nɔnɔme si le dɔ wɔm ɖo |
| `zinder-projector` | Eya ɖeɖe ko ŋlɔa nu ɖe gakotoku ƒe nudzraɖoƒe me. Ewɔa ɖoɖonu ƒe ŋutinya si sɔ na gakotokuwo eye wòdzea eyome |
| `zinder-query` | Enaa dzɔtso `WalletQuery` gRPC API la dɔwɔƒe |
| `zinder-compat-lightwalletd` | Enaa lightwalletd ƒe `CompactTxStreamer` API la dɔwɔƒe le nyatakaka ɖeka ma dzi |

Dzodzemɔnu ƒe akpa si wòate ŋu atsɔ akpe ɖe eŋu (`zinder-explorer` kple `ExplorerQuery`) naa gaɖoɖowo ƒuƒoƒe ƒe nya ƒoƒo, gaɖoɖowo ƒe nyatakaka tsitotsito, mempool ƒe ŋutinya kple didi; eye adapter bubu si wòate ŋu atsɔ akpe ɖe eŋu naa CipherScan dzodzemɔnu ƒe REST kple WebSocket API dɔwɔƒe. Wo dometɔ aɖeke mele version siwo woɖe ɖa ƒe imagewo me o.

Dɔwɔɖoɖo ɖesiaɖe naa `/healthz`, `/readyz` kple `/metrics`. Xexlẽlawo gblɔa be yewo le klalo ne ɖoɖonu ƒe nudzraɖoƒe kple gakotoku ƒe nudzraɖoƒe ƒe kɔpi siwo le wo gbɔ la fia ɖoɖonu ƒe nɔnɔme ɖeka tututu ko.

Gakotoku siwo le browser me ate ŋu ade eŋu tẽ: gRPC API ɖesiaɖe xɔa gRPC-Web le gɔmedzedze me, eye wònaa browserwo dɔwɔƒe ne woɖo `cors_origins`. Nuŋlɔɖoɖola la yi edzi be wòɖo biabiawo si ƒe nyatakaka le nudzraɖoƒe me ŋu ne ɣaɣla dzesi ŋɔŋlɔ ɖeka ƒe dɔ tɔ hã, eye wòate ŋu atrɔ ayi ɣaɣla dzesi ŋɔŋlɔ siwo woɖo kpe edzi ŋu na nyatakaka ƒe xɔxɔ kple gaɖoɖo ƒe ɖeɖe ɖa. Le archive ɣaɣla dzesi ŋɔŋlɔ ƒe nuŋlɔɖoɖo gbãtɔ megbe la, ate ŋu adze ɣaɣla dzesi ŋɔŋlɔ siwo woɖe woƒe xoxoƒe nyatakaka ɖa yome; nudzraɖoƒe si wowɔ le gaɖoɖowo ƒuƒoƒe blibo ƒe dzradzraɖo te la yi edzi be wònaa ŋutinya blibo la.

## Mɔ siwo dzi nàto ade eme

### Foundation ƒe ɖoƒe siwo amewo katã ate ŋu azã

Zcash Foundation ƒoa TLS ɖoƒe siwo amewo katã ate ŋu azã, eye wòate ŋu azã wo evɔ mèhiã be nàɖo naneke ɖe dɔwɔƒe o:

| Nu si le wò wɔm | Mainnet | Testnet |
|:--|:--|:--|
| Gakotoku si ƒoa nu le lightwalletd me | https://lwd.zfnd.org:443 | https://testnet.lwd.zfnd.org:443 |
| Dɔwɔnu si zãa Zinder ƒe dzɔtso API | https://zinder.zfnd.org:443 | https://testnet.zinder.zfnd.org:443 |

Ne wò gakotoku la ɖe mɔ na wò be nàtia server la, de lightwalletd ƒe URL eme eye nàzãe abe ale si nèzãa server bubuwo ene.

* **Gakotoku kpui siwo li xoxo** yi edzi be woazã woƒe lightwalletd ƒe kadodo, eye woatsɔe atsi `zinder-compat-lightwalletd` ŋu. Zinder ƒe nuŋlɔɖiwo ma ɖoɖo ƒe sɔsɔ kple gakotoku ƒe dekɔpɔ ɖa: woyɔa gakotoku si woɖe ŋkɔ be wode kɔpɔ na ko ne eƒe version si le dɔ wɔm azɔ to dodokpɔ tso gɔme va se ɖe nuwuwu eye woɖo kpe edzi. Version 0.10.0 ɖɔ `GetLightdInfo` ɖoɖo ƒe version ƒe akpa, ale be Zingo ate ŋu awɔ sync.
* **Dzɔtso dɔzãlawo** ƒoa nu kple `zinder-query` na xexlẽ siwo wode ɖe nɔnɔme ɖeka ŋu, gaɖoɖowo ƒuƒoƒe kpuiwo, ɖoɖonu kple mempool ƒe nu siwo le dzɔdzɔm ƒe dzidziwo, kple gaɖoɖo ƒe ɖeɖe ɖa ƒe ŋuɖoɖo siwo ɖea mɔ si ta wogbee fia le ƒome vovovowo me.
* **Rust dɔwɔnuwo** zãa `zinder-client` crate la, SDK si wowɔ be wòade kadodo kple dɔwɔƒe si le adzɔge gbã, eye wòade `zinder-query` ŋu evɔ wòmebla nudzraɖoƒe ƒe stack ɖe eŋu o.
* **Dzodzemɔnuwo kple megbedɔwɔƒewo** ƒoa gakotoku ƒe xexlẽwo kple `ExplorerQuery` ƒe akpa si wòate ŋu atsɔ akpe ɖe eŋu ɖe nu ɖeka me.

## Ale si nàwɔe dɔ

Gɔmedzedze ƒe mɔfiame si tso eƒe wɔlawo gbɔ dzea ɣaɣla dzesi ŋɔŋlɔ ɖeka gɔme kple [Z3 stack](/zcash-tech/z3-stack), eye emegbe wòdzea Zinder gɔme kple Docker Compose tso Zinder ƒe checkout me:

```bash
# In the Z3 checkout
Z3_NETWORK=testnet docker compose up -d

# In the Zinder checkout
docker compose --env-file deploy/.env.testnet \
  -f deploy/docker-compose.yml up -d --build
```

Env filewo na Mainnet kple Zakura ɣaɣla dzesi ŋɔŋlɔ (`deploy/.env.zakura-mainnet`, `deploy/.env.zakura-testnet`) le egbɔ. Tso 0.11.0 me la, Compose file la megaxɔe se be Z3 koe wòle zãm o: ele be env file la nagblɔ ɣaɣla dzesi ŋɔŋlɔ la ƒe network, cookie ƒe volume kple RPC ƒe ɖoƒe.

Host ƒe port siwo wowɔna zã (Testnet kpea 10000 ɖe wo ŋu):

| Dɔwɔƒe | Mainnet | Testnet |
|:--|:--|:--|
| Dzɔtso `WalletQuery` gRPC | 9102 | 19102 |
| gRPC si sɔ kple lightwalletd | 9067 | 19067 |
| Klalonyenye: ingest / projector / query / compat | 9105 / 9110 / 9106 / 9107 | 19105 / 19110 / 19106 / 19107 |

Gakotoku ƒe port eveawo siaa bla ɖe loopback ŋu. Kpɔ wo ɖa kple:

```bash
grpcurl -plaintext -d '{}' 127.0.0.1:19102 zinder.v1.wallet.WalletQuery/ServerInfo
grpcurl -plaintext -d '{}' 127.0.0.1:19067 cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLightdInfo
```

Mɔ bubu siwo dzi nàto aɖo ɖe dɔwɔƒe:

* **Version imagewo** le `ghcr.io/zcashfoundation/` dzi: dɔwɔɖoɖo eneawo, kpe ɖe `zinder-wallet-serving` ŋu (ingest, projector kple dzɔtso query le container ɖeka me na host siwo ate ŋu atsɔ volume ɖeka ade container ɖeka ŋu; lightwalletd adapter mele eme o) kple `zinder-canonical-runtime` (ingest ko).
* **Linux binarywo** na x86-64 (ehiã x86-64-v3 CPU) kple AArch64, kple glibc 2.34 alo si nye yeye wu. Debian 12 nye ɖoɖo si woɖo kpe edzi na dodokpɔ. Version ɖesiaɖe va kple SBOM kple SLSA provenance si woŋlɔ asi ɖe eŋu.

### Nu siwo ele be ɣaɣla dzesi ŋɔŋlɔ la nana

* **Archive ɣaɣla dzesi ŋɔŋlɔ.** Tso 0.11.0 me la, `zinder-ingest` gbea be yeamadze dɔ gɔme kple ɣaɣla dzesi ŋɔŋlɔ si woɖe eƒe xoxoƒe nyatakaka ɖa o. Le nuŋlɔɖoɖo gbãtɔ megbe la, Zinder ate ŋu adze ɣaɣla dzesi ŋɔŋlɔ ma tɔgbi yome; nudzraɖoƒe si wowɔ le gaɖoɖowo ƒuƒoƒe blibo ƒe dzradzraɖo te ko ate ŋu ana gaɖoɖowo ƒe nyatakaka blibo si ɣaɣla dzesi ŋɔŋlɔ la ɖe ɖa emegbe.
* Zebra **7.1.0** alo Zakura **1.9.0**. Esiawo nye ɣaɣla dzesi ŋɔŋlɔ ƒe version eve siwo ƒe dɔwɔmɔwo wodo kpɔ eye woɖo kpe edzi.
* Na `zinder-wallet-serving` image la, ɣaɣla dzesi ŋɔŋlɔ la ƒe **indexer gRPC ɖoƒe** (`ZINDER_NODE__INDEXER_GRPC_ADDR`, Zebra ƒe `indexer_listen_addr`, port 8155 le Mainnet dzi). Zakura nuŋlɔɖoɖola si le ɖoƒe si menye loopback o hiã mutual TLS, eye Zinder kpea ɖe esia ŋu tso 0.11.0 me.
* Woate ŋu atrɔ ayi ɣaɣla dzesi ŋɔŋlɔ bubu ŋu ne ɖeka ƒe dɔ tɔ: nuŋlɔɖoɖola la yi edzi be wòɖo biabiawo si ƒe nyatakaka le nudzraɖoƒe me ŋu, eye wòate ŋu atrɔ ingest kple gaɖoɖo ƒe ɖeɖe ɖa ayi ɣaɣla dzesi ŋɔŋlɔ siwo woɖo kpe edzi ŋu.

### Mainnet ƒe didime

Tso gakotokuwo ƒe dɔwɔƒe mɔfiame me:

* Ehiã **memory 8 GB** tututu. Didime siwo wole dzidzime kpɔ: ingest abe 2.6 GiB ene, projector abe 2.7 GiB ene le nuŋlɔɖoɖo ƒe wɔwɔ me, eye query ate ŋu ava se ɖe abe 1.4 GiB ene.
* Na ƒeƒe **130 GB** nanɔ volume la dzi ne wowɔ Mainnet ƒe gakotoku nudzraɖoƒe.
* Mainnet ƒe nuŋlɔɖoɖo ɖeka si wowɔ tso gɔmedzedze me xɔ abe **gaƒoƒo ene** na ɖoɖonu ƒe nudzraɖoƒe (ɣeyiɣi aɖe me wòɖo abe 310 GB ene) kple **gaƒoƒo eve wu** na gakotoku ƒe nudzraɖoƒe. Ɖoɖo siwo wotsɔ ɖe eme na nuŋlɔɖoɖo ƒe ɣeyiɣi ƒe nuwuwu sɔ na Testnet ko: kɔ wo ɖe 24 h kple 12 h tututu na Mainnet, alo nuŋlɔɖoɖo la agbugbɔ adze gɔme zi geɖe eye womawu o. Foundation ƒe dodokpɔ siwo va emegbe kpɔ be nuŋlɔɖoɖo blibo la le klalo na dɔ le aɖabaƒoƒo 42 me.

## Versionwo ƒe ŋlɔɖi siwo ele be nànya

| Version | Ŋkeke | Nu si trɔ na dɔwɔlawo |
|:--|:--|:--|
| 0.7.0 | 2026-11-10 | Wokɔ reorg ƒe ɣeyiɣi si wowɔna zã ɖe gaɖoɖowo ƒuƒoƒe 1000, si nye gogloƒe si Zebra 7 kple Zakura ɖoa gaɖoɖowo ƒuƒoƒe ƒe nuwuwu kpe edzi le. Womate ŋu atrɔe megbe o: version xoxoawo mate ŋu aʋu nudzraɖoƒe siwo wokɔ o |
| 0.9.0 | 2026-11-12 | `zinder-wallet-serving` kple `zinder-canonical-runtime` image yeyewo |
| 0.10.0 | 2026-11-13 | **Version gbãtɔ si ɖea NU7 gaɖoɖowo ƒuƒoƒe ƒe nyatakaka gɔme.** 0.9.0 kple version siwo do ŋgɔ nɛ tɔa te le NU7 gaɖoɖowo ƒuƒoƒe gbãtɔ dzi. Dzɔtso ɖoɖo ƒe tɔtrɔ 8: wɔ yɔyɔ na ingest kple query ɖekae, eye nàwɔe na dzɔtso dɔzãlawo hã |
| 0.11.1 | 2026-11-14 | Woɖo kpe edzi Zakura 1.8.6 kple Zebra 7.0.0; mutual TLS ɖe ɣaɣla dzesi ŋɔŋlɔ ƒe indexer ŋu; wogbe ɣaɣla dzesi ŋɔŋlɔ siwo woɖe xoxoƒe nyatakaka ɖa. Cratewo ko wotsɔ 0.11.0 ɖe go, eya ta tsɔ 0.11.1 ɖo ɖe dɔwɔƒe |
| 0.12.0 | 2026-11-14 | Woɖɔ klalonyenye kple dɔtɔtɔ ƒe kuxiwo; dzodzemɔnu ƒe nyatakaka gbugbɔɖoɖo le kabakaba wu, eye wòtɔa te ne ƒeƒe le disk dzi le vɔvɔm |

Version siwo va emegbe (le Mainnet ƒe ʋuʋu le 2026-12-01 ŋu) tsɔ klalonyenye na ɖoƒe siwo amewo katã ate ŋu azã, ɣaɣla dzesi ŋɔŋlɔ ƒe tɔtrɔ ayi bubu ŋu, browser/gRPC-Web ƒe kpekpeɖeŋu kple dɔwɔ ƒe didime siwo wole kpɔe kpee ɖe eŋu. Xlẽ nu siwo trɔ ƒe ŋlɔɖi ɣesiaɣi hafi nèwɔ yɔyɔ.

## Vodadawo siwo dzɔna zi geɖe

**Nèbui be enye software si le klalo na dɔwɔƒe veviwo.** Dɔwɔnu la yɔa eɖokui be alpha. Le eya ŋutɔ ƒe nya me la, Compose ƒe ɖoɖo si dɔ le edzi le wò ŋutɔ ƒe dɔwɔƒe "menye eɖokui ko ƒe kpeɖoɖo be ele klalo na dɔwɔƒe veviwo o".

**Nètsɔe tsi ɣaɣla dzesi ŋɔŋlɔ si woɖe xoxoƒe nyatakaka ɖa ŋu.** Ingest tɔa te le gɔmedzedze. Zã archive Zebra alo Zakura ɣaɣla dzesi ŋɔŋlɔ na nuŋlɔɖoɖo gbãtɔ.

**Nèʋu gRPC portwo ɖe go tẽ.** Gakotoku ƒe port eveawo siaa bla ɖe loopback ŋu le susu aɖe ta. Tsɔ TLS, amenyenye ƒe dzedze, biabia ƒe sewo kple zãzã ƒe didimewo ɖe proxy si le wò ŋutɔ ƒe dziɖuɖu te me hafi nàʋu wo ɖe internet dzi. Tia Foundation ƒe ɖoƒe siwo amewo katã ate ŋu azã ne wokpɔa wò hiãhiãwo gbɔ.

**Nèwɔ yɔyɔ na dɔwɔɖoɖo ɖeka ko le ɣeyiɣi ɖeka me.** Version geɖe trɔa dzɔtso ɖoɖo ƒe tɔtrɔ alo nudzraɖoƒe ƒe ɖoɖo. Wɔ yɔyɔ na Zinder ƒe dɔwɔƒewo ɖekae, eye nàwɔe na dzɔtso dɔzãlawo le tɔtrɔ ɖeka ma me.

**Nèbui be woɖo kpe edzi gakotoku aɖe esi ɖoɖo la kpɔa kpekpeɖeŋu.** lightwalletd adapter la ƒoa nu le ɖoɖo la me, gake Zinder gblɔa be yeɖo kpe edzi gakotoku si woɖe ŋkɔ ko ne woɖo kpe edzi eƒe version si le dɔ wɔm azɔ le dodokpɔ tso gɔme va se ɖe nuwuwu megbe.

## Axa siwo do ƒome kple esia

* [Gakotoku kpuiwo ƒe ɣaɣla dzesi ŋɔŋlɔwo](/zcash-tech/lightwallet-nodes) — nu si gakotoku kpui ƒe server wɔna kple nu si wòate ŋu akpɔ
* [Zaino](/zcash-tech/zaino) — Zingo Labs ƒe Rust nuŋlɔɖoɖola
* [Nuŋlɔɖoɖola ƒe dodokpɔ: Zaino kple Ztreamer ƒe sɔsɔ](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer)
* [Z3 Stack](/zcash-tech/z3-stack) — Zebra + Zallet, ɣaɣla dzesi ŋɔŋlɔ ƒe ɖoɖo si Zinder ƒe gɔmedzedze ƒe mɔfiame zãa
* [Zebra ɣaɣla dzesi ŋɔŋlɔ blibo](/zcash-tech/zebra-full-node) kple [Zakura ɣaɣla dzesi ŋɔŋlɔ](/zcash-tech/zakura-node) — ɣaɣla dzesi ŋɔŋlɔ eve siwo Zinder ɖoa kpe edzi

## Afika mate ŋu asrɔ̃ nu geɖe wu?

* [Zinder ƒe GitHub repository](https://github.com/ZcashFoundation/zinder)
* [Zinder ƒe version siwo woɖe ɖa](https://github.com/ZcashFoundation/zinder/releases) kple [nu siwo trɔ ƒe ŋlɔɖi](https://github.com/ZcashFoundation/zinder/blob/main/CHANGELOG.md)
* [Ale si Zinder wɔa dɔ](https://github.com/ZcashFoundation/zinder/blob/main/docs/architecture/overview.md)
* [Zinder ƒe ɖoɖo ɖe dɔwɔƒe](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying.md) kple [eƒe ɖoɖo ɖe VM dzi](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying-on-a-vm.md)
* [Foundation ƒe gbeƒãɖeɖe (2026-12-01)](https://zfnd.org/zinder-one-index-for-every-wallet-explorer-and-operator/)
* [Dɔwɔ ƒe didime siwo wotsɔ ɖe go](https://perf.zinder.zfnd.org/)

**Zi mamlɛtɔ si woɖɔe:** 2026-12
