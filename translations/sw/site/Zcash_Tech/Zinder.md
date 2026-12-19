# Kiindeksa [Indexer] cha Zinder

Zinder ni kiindeksa cha Zcash kinachoendeshwa kwenye miundombinu yako mwenyewe, kilichoandikwa kwa Rust na kuchapishwa na Zcash Foundation. Kinasoma mnyororo [chain] mara moja kutoka kwa full node ya Zebra au Zakura, kinahifadhi taswira moja thabiti ya mnyororo huo, na kuiwasilisha kwa pochi [wallet] kadhaa, programu na vivinjari vya mnyororo kwa wakati mmoja. Pochi nyepesi zilizopo zinaweza kukifikia kupitia kiunganishi kinachoendana na lightwalletd. Tarehe 1 Desemba 2026, Zcash Foundation ilizindua sehemu za kufikia za umma za Mainnet na Testnet ili pochi na programu ziweze kuelekezwa kwa Zinder bila kuendesha huduma hiyo kwenye miundombinu yao wenyewe.

> **Zinder bado iko katika hatua ya awali ya majaribio.** README yake inasema kuwa API asilia, sehemu inayooana na lightwalletd, mipangilio ya hifadhi na muundo wa usambazaji vitabadilika, na kwamba toleo lenye lebo haliahidi uthabiti. Tumia matoleo mahususi na utarajie masasisho yanayovunja uoanifu.

## Kwa ufupi

* **Zebra** au **Zakura** huthibitisha mnyororo. **Zinder** huindeksa data iliyo kwenye node na kuiwasilisha kwa programu zinazounganishwa nayo.
* Kuna njia mbili za kuunganisha: API ya gRPC ya `WalletQuery` iliyo ya Zinder yenyewe, na kiunganishi tofauti kinachotumia itifaki ya `CompactTxStreamer` ya lightwalletd. Hivyo, pochi zilizoundwa kwa ajili ya lightwalletd zinaweza kuelekezwa kwake bila kubadili msimbo.
* Kila usomaji hutegemea hali moja ya mnyororo (“epoch”), hivyo kundi moja la data linalosawazishwa halichanganyi data kutoka ncha mbili zinazoshindana za mnyororo. Funguo na uchanganuzi wa data ya faragha [shielded] hubaki kwenye pochi.
* Imeundwa kwa mwendeshaji mmoja anayeendesha node moja na kuhudumia watumiaji wengi wa data. Weka TLS, uthibitishaji wa utambulisho na mipaka ya kiwango cha maombi unayoidhibiti mwenyewe mbele ya sehemu za kufikia za umma. Zcash Foundation pia huendesha sehemu za kufikia za umma za TLS kwa itifaki ya lightwalletd na API asilia.
* Matoleo hutolewa kwa kasi (kutoka 0.7.0 hadi 0.12.0 kati ya tarehe 10 na 14 Novemba 2026), na kadhaa yalivunja uoanifu. Soma orodha ya mabadiliko kabla ya kila sasisho.
* Katika vipimo vya utendaji vya Mainnet vya Zcash Foundation, Zinder ilirejesha pochi nyingi kwa wakati mmoja kwa kasi ya takribani mara 8 ya lightwalletd ya Go, na ilijenga indeksi yake kwa dakika 42 (takribani mara 6 kwa kasi zaidi kuliko lightwalletd ya Go).

## Nafasi ya Zinder

Pochi nyepesi haziwasiliani moja kwa moja na full node. Huomba kiindeksa block zilizofupishwa, hali za miti na data ya miamala [transaction] (tazama [Node za pochi nyepesi](/zcash-tech/lightwallet-nodes)). Mfumo wa Zcash sasa una viindeksa kadhaa vinavyoweza kufanya kazi hiyo:

| Kiindeksa | Lugha | Msimamizi | Huunganishwa na | Maelezo |
|:--|:--|:--|:--|:--|
| lightwalletd | Go | Jamii ya ECC / Zcash | Zebra au zcashd | Seva ya kwanza ya pochi nyepesi |
| [Zaino](/zcash-tech/zaino) | Rust | Zingo Labs | Zebra au zcashd | Chaguo la kiindeksa katika mfumo wa Z3 |
| [Ztreamer](https://github.com/zcashlabs/ztreamer) | Rust | zcashlabs | Node ya Zakura iliyopachikwa | Tazama [kipimo cha utendaji cha Zaino dhidi ya Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer) |
| **Zinder** | Rust | Zcash Foundation | Zebra 7.1.0 au Zakura 1.9.0 (node ya kumbukumbu) | Iko katika hatua ya awali ya majaribio. Ina API asilia, kiunganishi cha lightwalletd na usomaji wa hiari kwa vivinjari vya mnyororo. Sehemu za kufikia za umma zinapatikana. |

Nyaraka za Zinder zinaeleza wazi wakati wa kuichagua: inafaa zaidi pale ambapo ufikiaji wa mnyororo unapaswa kuendelea hata baada ya mchakato wa pochi moja kuisha, kuhudumia watumiaji kadhaa huru wa data, au kubaki tofauti na msimbo wa pochi yoyote moja. Kwa pochi moja iliyounganishwa kwa karibu na kiindeksa, kiindeksa kilichopachikwa kinaweza kuwa rahisi zaidi. Programu inayohitaji tu data ambayo node tayari inayo inaweza kutumia RPC ya Zebra moja kwa moja.

## Jinsi ilivyoundwa

Zinder imeundwa kwa sehemu kuu na viendelezi. Sehemu kuu husoma mnyororo mara moja kutoka kwa node, hujenga indeksi rasmi, na kuhakikisha indeksi hiyo inabaki sahihi block mpya zinapowasili, hata mnyororo unapopangwa upya [reorg]. Kila sehemu inayowasiliana na pochi, kivinjari cha mnyororo au programu nyingine ni kiendelezi kinachosoma indeksi hiyohiyo: kiendelezi cha lightwalletd hutumia `CompactTxStreamer`, API asilia ya `WalletQuery` ina uwezo mpana zaidi, na viendelezi vya hiari vya kivinjari cha mnyororo / CipherScan hutoa njia nyingine za kupata data. Idadi yoyote ya viendelezi inaweza kutumia indeksi hiyo moja.

Zinder hugawa kazi katika michakato tofauti, kila mmoja ukiwa na jukumu moja:

| Mchakato | Jukumu |
|:--|:--|
| `zinder-ingest` | Sehemu pekee inayoandika kwenye hifadhi rasmi ya mnyororo (RocksDB). Hufuatilia node, hushughulikia upangaji upya wa mnyororo na kudumisha hali ya sasa ya mempool |
| `zinder-projector` | Sehemu pekee inayoandika kwenye hifadhi ya pochi. Hujenga na kufuatilia taswira ya mnyororo iliyopangwa kwa mahitaji ya pochi |
| `zinder-query` | Hutoa API asilia ya gRPC ya `WalletQuery` |
| `zinder-compat-lightwalletd` | Hutoa API ya `CompactTxStreamer` ya lightwalletd kwa kutumia data hiyohiyo |

Sehemu ya hiari ya kivinjari cha mnyororo (`zinder-explorer` pamoja na `ExplorerQuery`) hutoa muhtasari wa block, maelezo ya miamala, taswira za mempool na utafutaji. Kiunganishi kingine cha hiari hutoa API za REST na WebSocket za kivinjari cha mnyororo cha CipherScan. Hakuna kati ya sehemu hizo iliyo kwenye picha za matoleo.

Kila mchakato hutoa `/healthz`, `/readyz` na `/metrics`. Sehemu zinazosoma data huripoti kuwa ziko tayari tu nakala zake za hifadhi ya mnyororo na hifadhi ya pochi zinapoelekeza kwenye hali ileile ya mnyororo.

Pochi za kivinjari zinaweza kuunganishwa moja kwa moja: kila API ya gRPC hukubali gRPC-Web kwa chaguo-msingi na huhudumia vivinjari mara `cors_origins` inapowekwa. Kiindeksa huendelea kujibu maombi ya data iliyohifadhiwa node inapokuwa haipatikani, na kinaweza kuhamishia uingizaji wa data na utangazaji wa miamala kwa node nyingine zilizoidhinishwa. Baada ya ujenzi wa kwanza kwa kutumia node ya kumbukumbu, kinaweza kufuatilia node iliyopunguzwa; hifadhi iliyojengwa kwa kutunza block kamili huendelea kutoa historia yote.

## Njia za kuunganisha

### Sehemu za kufikia za umma za Zcash Foundation

Zcash Foundation huendesha sehemu za kufikia za umma za TLS unazoweza kutumia bila kusambaza chochote:

| Unachojenga | Mainnet | Testnet |
|:--|:--|:--|
| Pochi inayotumia lightwalletd | https://lwd.zfnd.org:443 | https://testnet.lwd.zfnd.org:443 |
| Programu inayotumia API asilia ya Zinder | https://zinder.zfnd.org:443 | https://testnet.zinder.zfnd.org:443 |

Ikiwa pochi yako inakuruhusu kuchagua seva, weka URL ya lightwalletd na uitumie kama kawaida.

* **Pochi nyepesi zilizopo** huendelea kutumia muunganisho wao wa lightwalletd na kuuelekeza kwa `zinder-compat-lightwalletd`. Nyaraka za Zinder zinatofautisha uoanifu wa itifaki na usaidizi: pochi iliyotajwa huhesabiwa kuwa inaungwa mkono tu baada ya toleo lake la sasa kupita uthibitishaji wa mchakato mzima. Toleo la 0.10.0 lilirekebisha sehemu ya toleo la itifaki ya `GetLightdInfo` ili Zingo iweze kusawazisha data.
* **Programu zinazotumia API asilia** huita `zinder-query` kupata data inayotegemea hali maalumu ya mnyororo, block zilizofupishwa, mitiririko ya matukio ya mnyororo na mempool, pamoja na matokeo ya utangazaji yenye sababu za kukataa zilizoainishwa.
* **Programu za Rust** hutumia crate ya `zinder-client`, SDK iliyoundwa kuunganishwa kwanza na huduma ya mbali, inayounganishwa na `zinder-query` bila kujumuisha mfumo wa hifadhi ndani ya programu.
* **Vivinjari vya mnyororo na mifumo ya nyuma** huunganisha usomaji wa data ya pochi na sehemu ya hiari ya `ExplorerQuery`.

## Kuiendesha

Mwongozo wa kuanza haraka wa mradi huanzisha node kwa kutumia [mfumo wa Z3](/zcash-tech/z3-stack), kisha huanzisha Zinder kwa kutumia Compose ya Docker kutoka kwenye nakala ya mradi ya Zinder:

```bash
# In the Z3 checkout
Z3_NETWORK=testnet docker compose up -d

# In the Zinder checkout
docker compose --env-file deploy/.env.testnet \
  -f deploy/docker-compose.yml up -d --build
```

Faili za mazingira za Mainnet na za node ya Zakura (`deploy/.env.zakura-mainnet`, `deploy/.env.zakura-testnet`) zipo kando yake. Tangu toleo la 0.11.0, faili ya Compose haichukulii tena kuwa Z3 inatumika: faili ya mazingira lazima itaje mtandao wa node, hifadhi ya cookie na anwani ya RPC.

Porti za chaguo-msingi za kompyuta mwenyeji (Testnet huongeza 10000):

| Huduma | Mainnet | Testnet |
|:--|:--|:--|
| gRPC asilia ya `WalletQuery` | 9102 | 19102 |
| gRPC inayoendana na lightwalletd | 9067 | 19067 |
| Hali ya utayari: uingizaji / uundaji wa taswira / maombi ya data / uoanifu | 9105 / 9110 / 9106 / 9107 | 19105 / 19110 / 19106 / 19107 |

Porti zote mbili za pochi hufungwa kwenye kiolesura cha ndani. Zikague kwa kutumia:

```bash
grpcurl -plaintext -d '{}' 127.0.0.1:19102 zinder.v1.wallet.WalletQuery/ServerInfo
grpcurl -plaintext -d '{}' 127.0.0.1:19067 cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLightdInfo
```

Njia nyingine za kusambaza huduma:

* **Picha za matoleo** kwenye `ghcr.io/zcashfoundation/`: michakato minne, pamoja na `zinder-wallet-serving` (uingizaji, uundaji wa taswira na kushughulikia maombi ya data kupitia API asilia katika kontena moja kwa kompyuta mwenyeji zinazoweza kuunganisha hifadhi moja na kontena moja; hakuna kiunganishi cha lightwalletd) na `zinder-canonical-runtime` (uingizaji pekee).
* **Programu za Linux zilizo tayari kuendeshwa** kwa x86-64 (zinahitaji CPU ya x86-64-v3) na AArch64, pamoja na glibc 2.34 au mpya zaidi. Debian 12 ndiyo msingi ulioidhinishwa. Kila toleo linajumuisha SBOM na uthibitisho wa asili wa SLSA uliotiwa saini.

### Mahitaji ya node

* **Node ya kumbukumbu [archive node]**. Tangu toleo la 0.11.0, `zinder-ingest` hukataa kuanza inapounganishwa na node iliyopunguzwa [pruned node]. Baada ya ujenzi wa kwanza, Zinder inaweza kufuatilia node iliyopunguzwa; hifadhi iliyojengwa kwa kutunza block kamili pekee ndiyo inaweza kutoa maudhui ya miamala ambayo node imeyaondoa baadaye.
* Zebra **7.1.0** au Zakura **1.9.0**. Haya ndiyo matoleo mawili ya node yanayoidhinishwa katika njia za kutoa matoleo.
* Kwa picha ya `zinder-wallet-serving`, **sehemu ya kufikia ya gRPC ya kiindeksa** ya node (`ZINDER_NODE__INDEXER_GRPC_ADDR`, `indexer_listen_addr` ya Zebra, porti 8155 kwenye Mainnet). Kiindeksa cha Zakura kinachotumia anwani isiyo ya kiolesura cha ndani kinahitaji TLS ya pande zote mbili, ambayo Zinder inaunga mkono tangu toleo la 0.11.0.
* Kuhamia node nyingine node ya kwanza inaposhindwa kunaungwa mkono: kiindeksa huendelea kujibu maombi ya data iliyohifadhiwa node inapokuwa haipatikani, na kinaweza kuhamishia uingizaji wa data na utangazaji wa miamala kwa node nyingine zilizoidhinishwa.

### Mahitaji ya uwezo kwa Mainnet

Kutoka kwenye mwongozo wa kuendesha huduma ya pochi:

* Angalau **GB 8 za kumbukumbu**. Kiwango cha juu kilichopimwa: uingizaji takribani GiB 2.6, uundaji wa taswira takribani GiB 2.7 wakati wa ujenzi, na kushughulikia maombi ya data hadi takribani GiB 1.4.
* Weka takribani **GB 130 za nafasi wazi** kwenye hifadhi wakati hifadhi ya pochi ya Mainnet inajengwa.
* Ujenzi mmoja wa Mainnet uliopimwa kuanzia block ya mwanzo ulichukua takribani **saa nne** kwa hifadhi ya mnyororo (nafasi ya muda ilikaribia GB 310) na **zaidi ya saa mbili** kwa hifadhi ya pochi. Vikomo vya muda vya ujenzi vinavyotolewa vinafaa kwa Testnet pekee: viongeze hadi angalau saa 24 na saa 12 kwa Mainnet, vinginevyo ujenzi utaanza upya bila kukamilika. Vipimo vya utendaji vya Zcash Foundation vilivyofanywa baadaye vilionyesha indeksi kamili ikiwa tayari kuhudumia maombi baada ya dakika 42.

## Maelezo muhimu ya matoleo

| Toleo | Tarehe | Kilichobadilika kwa waendeshaji |
|:--|:--|:--|
| 0.7.0 | 2026-11-10 | Upeo wa chaguo-msingi wa kupanga upya mnyororo uliongezwa hadi block 1000, kina ambacho Zebra 7 na Zakura hukamilisha uthibitishaji wa block. Haiwezi kutenguliwa: matoleo ya zamani hayawezi kufungua hifadhi zilizoongezwa upeo huo |
| 0.9.0 | 2026-11-12 | Picha mpya za `zinder-wallet-serving` na `zinder-canonical-runtime` |
| 0.10.0 | 2026-11-13 | **Toleo la kwanza linaloweza kutafsiri data ya block za NU7.** Toleo la 0.9.0 na ya awali husimama kwenye block ya kwanza ya NU7. Marekebisho ya 8 ya itifaki asilia: sasisha uingizaji na sehemu ya maombi ya data pamoja, na usasishe pia programu zinazotumia API asilia |
| 0.11.1 | 2026-11-14 | Zakura 1.8.6 iliidhinishwa pamoja na Zebra 7.0.0; TLS ya pande zote mbili kwa kiindeksa cha node; node zilizopunguzwa hukataliwa. Toleo la 0.11.0 lilitolewa kama crates pekee, hivyo sambaza 0.11.1 |
| 0.12.0 | 2026-11-14 | Marekebisho ya hali ya utayari na uzimaji; kurudia uchakataji wa data kwa kivinjari cha mnyororo ni kwa kasi zaidi na husimama kwa muda nafasi ya diski inapopungua |

Matoleo ya baadaye (karibu na uzinduzi wa Mainnet wa tarehe 1 Desemba 2026) yaliongeza hali ya utayari wa sehemu za kufikia za umma, uwezo wa kuhamia node nyingine inaposhindwa, usaidizi wa vivinjari/gRPC-Web na sifa za utendaji zilizopimwa. Soma orodha ya mabadiliko kabla ya kila sasisho.

## Makosa ya kawaida

**Kuichukulia kama programu iliyo tayari kwa matumizi ya uzalishaji.** Mradi unajitaja kuwa uko katika hatua ya awali ya majaribio. Kwa maneno yake, usambazaji wa ndani wa Compose unaoonyesha hali nzuri “haujathibitishwa kwa matumizi ya uzalishaji kwa sababu hiyo pekee”.

**Kuielekeza kwa node iliyopunguzwa.** Uingizaji husimama unapoanza. Tumia node ya kumbukumbu ya Zebra au Zakura kwa ujenzi wa kwanza.

**Kuweka porti za gRPC wazi moja kwa moja.** Porti zote mbili za pochi zimefungwa kwenye kiolesura cha ndani kwa sababu maalumu. Weka TLS, uthibitishaji wa utambulisho, mipaka ya kiwango cha maombi na vikomo vya matumizi katika seva mbadala unayoidhibiti kabla ya kuzifungua kwenye intaneti. Pendelea sehemu za kufikia za umma za Zcash Foundation zinapokidhi mahitaji yako.

**Kusasisha mchakato mmoja kwa wakati mmoja.** Matoleo kadhaa hubadilisha marekebisho ya itifaki asilia au muundo wa hifadhi. Sasisha huduma za Zinder pamoja, na usasishe programu zinazotumia API asilia wakati wa mabadiliko hayohayo.

**Kudhani pochi inaungwa mkono kwa sababu itifaki inaungwa mkono.** Kiunganishi cha lightwalletd hutumia itifaki hiyo, lakini Zinder husema pochi iliyotajwa inaungwa mkono tu baada ya toleo lake la sasa kuthibitishwa katika mchakato mzima.

## Kurasa zinazohusiana

* [Node za pochi nyepesi](/zcash-tech/lightwallet-nodes) — kazi ya seva ya pochi nyepesi na data inayoweza kuona
* [Zaino](/zcash-tech/zaino) — kiindeksa cha Rust cha Zingo Labs
* [Kipimo cha utendaji cha viindeksa: Zaino dhidi ya Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer)
* [Mfumo wa Z3](/zcash-tech/z3-stack) — Zebra + Zallet, mpangilio wa node unaotumiwa na mwongozo wa kuanza haraka wa Zinder
* [Full node ya Zebra](/zcash-tech/zebra-full-node) na [Node ya Zakura](/zcash-tech/zakura-node) — node mbili ambazo Zinder huziidhinisha

## Ninaweza kujifunza zaidi wapi?

* [Hazina ya msimbo ya Zinder GitHub](https://github.com/ZcashFoundation/zinder)
* [Matoleo ya Zinder](https://github.com/ZcashFoundation/zinder/releases) na [orodha ya mabadiliko](https://github.com/ZcashFoundation/zinder/blob/main/CHANGELOG.md)
* [Jinsi Zinder inavyofanya kazi](https://github.com/ZcashFoundation/zinder/blob/main/docs/architecture/overview.md)
* [Jinsi ya kusambaza Zinder](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying.md) na [jinsi ya kusambaza kwenye mashine pepe](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying-on-a-vm.md)
* [Tangazo la Zcash Foundation (1 Desemba 2026)](https://zfnd.org/zinder-one-index-for-every-wallet-explorer-and-operator/)
* [Matokeo ya vipimo vya utendaji ya umma](https://perf.zinder.zfnd.org/)

**Ilisasishwa mwisho:** Desemba 2026
