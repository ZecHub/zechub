# Kwatancen Ma'aunin Aikin Indexer: Zaino da Ztreamer

Zaino da Ztreamer wasu indexer ne guda biyu da ke samar da ka'idar lightwallet gRPC, API ɗin da wallet na Zcash masu sauƙi ke amfani da shi don daidaita bayanansu. Wannan shafi yana taƙaita kwatancen su mai zaman kansa kuma mai sauƙin maimaitawa: ko suna mayar da amsoshi iri ɗaya, tsawon lokacin gina index ɗinsu, da saurin da suke ba wallet sabis.

## Taƙaitawa

* Duk indexer ɗin biyu suna mayar da sahihan bayanan chain. Duk amsoshin da za a iya tabbatarwa da Zebra sun yi daidai, don haka wallet na iya amfani da kowane ɗaya.
* Bambance-bambancen da aka samu sun shafi ƙa'idoji da keɓantattun yanayi: lambobin kuskure, tsarin jere na bytes na hash ɗaya, yadda ake ƙirga adireshin da aka maimaita, da wasu siffofin amsoshin JSON-RPC.
* Ztreamer yana gina index ɗinsa da sauri kusan sau 6 a kan CPU iri ɗaya. Zaino yana fara amsawa bayan daƙiƙa 6 ta hanyar tura buƙatu zuwa Zebra yayin da yake gina index.
* Ztreamer yana bayar da sabis da sauri a kowane yanayin da aka auna: tubalin bayanai 13–17× mafi yawa a sakan ɗaya yayin sauke cikakken wallet.
* Babban ɓangare na jinkirin Zaino yana fitowa daga saitin socket guda ɗaya da ya ɓace (`TCP_NODELAY`), wanda ke ƙara kusan 40 ms ga buƙatu da yawa. Gyaran layi ɗaya ne.

## Abin da Aka Kwatanta

| Gina | Node mai bayar da bayanai | Dalili |
|:--|:--|:--|
| Zaino 0.10.1 | Zebra 6.4.2 (backend na `direct`) | Sabon sigar Zaino mai kwanciyar hankali |
| Zaino 0.9.0 | Zebra 6.4.2 (backend na `direct`) | Sigar da aka auna a kwatancen da Ztreamer suka wallafa |
| Ztreamer v0.1.0 | Node na Zakura da aka saka a ciki | Sabon tag na Ztreamer |
| Ztreamer master | Zakura 1.5.1 da aka saka a ciki | Abin da umarnin shigarwa na Ztreamer ke ginawa |

Tsarin waɗannan biyun ya bambanta:

* **Zaino** yana aiki a matsayin wani tsari dabam kusa da full node na [Zebra](Zebra_Full_Node.md), yana karanta yanayin Zebra, kuma yana riƙe da index na kansa. Shi ne indexer a cikin tsarin [Z3](Z3_Stack.md). Duba [Zaino](Zaino.md).
* **Ztreamer** yana saka node na [Zakura](Zakura_Node.md) (fork na Zebra) a cikin tsari ɗaya, kuma yana riƙe da index na compact-block.

## Yadda Aka Auna

* **Bayanan iri ɗaya ga kowa.** Kowace siga ta fara ne da hoton gwajin Zcash Foundation iri ɗaya, wanda aka kulle a tsayi 4,382,897, don haka duk sun yi index ɗin chain iri ɗaya.
* **Kowa na iya maimaita gwajin.** Ana gudanar da komai a kan na'urorin gudanarwa na GitHub kyauta: a ƙirƙiri fork na ma'ajiyar lambar, sannan a gudanar da workflow ɗaya.
* **Gudanarwa 3 ga kowace siga**, kowanne daga index marar komai. Uwar garken da na'urar samar da kaya sun yi aiki a kan CPU cores dabam.
* **Daidaituwar aiki:** an kwatanta duk hanyoyin gRPC 20 na lightwallet-protocol (gwaje-gwaje 274) byte da byte tsakanin sigogi, kuma an tantance su da JSON-RPC na Zebra. An kuma tantance hanyoyin JSON-RPC 28 da Zaino ke bayarwa.
* **Aiki:** lokaci da albarkatun da ake amfani da su wajen gina index, jinkirin kowace buƙata, yawan tubalin bayanai na kewayon tubalan, abokan ciniki 1 zuwa 128 a lokaci guda, da cikakken saukar da wallet daga kunna Sapling zuwa saman chain.

## Sakamako

### Gina index

Matsakaicin tsakiyar gudanarwa 3:

| Gina | An kammala index | Amsa ta farko | Girman index a faifai |
|:--|--:|--:|--:|
| Zaino 0.10.1 | 1,395 s | 6 s | 22.06 GiB |
| Zaino 0.9.0 | 1,211 s | 6 s | 22.06 GiB |
| Ztreamer v0.1.0 | 216 s | 210 s | 1.44 GiB |
| Ztreamer master | 159 s | 158 s | 1.44 GiB |

Ana iya amfani da Zaino kusan nan take domin yana tura buƙatu zuwa Zebra yayin da yake gina index. Ztreamer ba ya bayar da komai har sai an kammala index ɗinsa. A kan nau'in CPU iri ɗaya, ginin Zaino 0.10.1 ya ɗauki lokaci sau 6–6.5 fiye da Ztreamer v0.1.0, kuma ya yi amfani da lokacin CPU sau 7.5–8 (an haɗa da Zebra).

### Bayar da sabis

Matsakaicin tsakiyar gudanarwa 3, adadin tubalin bayanai a sakan ɗaya sai in an lura da wani abu:

| Yanayi | Zaino 0.10.1 | Ztreamer v0.1.0 |
|:--|--:|--:|
| Kewayon tubalin bayanai 1,000 | 11,414 | 179,486 |
| Cikakken saukar da wallet (280,000 → saman chain) | 11,124 | 189,041 |
| Kewayon tubalin bayanai 1,000, abokan ciniki 128 | 110,093 | 229,527 |
| Tubalin bayanai guda ɗaya, abokan ciniki 128 (buƙatu/s) | 6,843 | 11,044 |

Tare da abokan ciniki 128, tazarar ta ragu zuwa kusan sau 2, domin uwar garken biyu suna da iyakar CPU cores 2.

### Iyakar jinkirin 40 ms

A kan Zaino, RPC 6 cikin 12 suna da matsakaicin jinkiri kusan 40 ms, kuma kowane RPC yana da kaso na 99 kusa da 41 ms. Dalilin shi ne yadda Zaino ke saita mai sauraron gRPC ɗinsa: ba a taɓa kunna zaɓin socket na `TCP_NODELAY` ba, don haka tsarin aiki yana jinkirta ƙananan amsoshi har zuwa 40 ms.

Kunna wannan zaɓi daga waje, ba tare da canza binary na Zaino ba, ya cire wannan iyakar jinkirin. Misali, `GetTreeState` ya ragu daga 40.3 ms zuwa 0.75 ms (Ztreamer: 0.63 ms). Yawo da yawa na tubalin bayanai bai canza ba, don haka tazarar yawan aiki da aka nuna a sama gaskiya ce.

### Bambance-bambancen daidaituwar aiki

* **Zaino 0.9.0** yana haɗa bayanan bayyane ga jama'a a cikin `GetBlock` a matsayin tsohon zaɓi, alhali ka'idar ta ce tsohon zaɓin bayanan Mai kariya ta sirri ne kawai. An gyara wannan a sigar 0.10.1.
* **`GetSubtreeRoots`:** filin `completingBlockHash` yana amfani da akasin tsarin jeren bytes a kan indexer ɗin biyu. Wallet na yanzu ba sa karanta wannan filin.
* **Lambobin kuskure:** Zaino yana mayar da `INTERNAL` idan an bayar da shigarwar da ba ta dace ba; Ztreamer yana mayar da `INVALID_ARGUMENT` ko `NOT_FOUND`.
* **Adireshoshin da aka maimaita** a cikin `GetTaddressBalanceStream` ana ƙirga su sau biyu, sai a Ztreamer master.
* **JSON-RPC:** Zaino's `getrawtransaction` tare da verbosity 0 yana mayar da abu maimakon rubutun hexadecimal, sabanin Zebra da zcashd.

## Iyakoki

* **Testnet kawai.** Tubalin bayanai na Testnet sun fi na mainnet ƙanƙanta, don haka lokuta da girma na zahiri ba na mainnet ba ne. Kwatancen yana nuna bambanci ne bisa shigarwar iri ɗaya.
* **Na'urorin CI da aka raba** waɗanda ke da nau'ikan CPU da dama. Cikakken rahoton yana ba da kwatance masu amfani da CPU iri ɗaya don muhimman lambobin.
* **Ba a auna ba:** reorgs, bin saman chain kai tsaye, nauyin mempool, da TLS.

## Inda Za A Ƙara Koyo

* Cikakken rahoto: [zcash-indexer-bench/report/report.md](https://github.com/pearl-max468/zcash-indexer-bench/blob/main/report/report.md)
* Ma'ajiyar ma'aunin aiki: [github.com/pearl-max468/zcash-indexer-bench](https://github.com/pearl-max468/zcash-indexer-bench)
* Danyen bayanai: [sakin 2026-10-10](https://github.com/pearl-max468/zcash-indexer-bench/releases/tag/results-2026-10-10)
* Zaino: [github.com/zingolabs/zaino](https://github.com/zingolabs/zaino)
* Ztreamer: [ztreamer.sh](https://ztreamer.sh)
