<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zakura_Node.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zakura Node

Zakura wani cikakken node (full node) ne mai kyauta kuma buɗaɗɗen tushe don Zcash, wanda aka gina domin sarrafawa a babban ma'auni. An samo shi daga [Zebra](/zcash-tech/zebra-full-node), kuma an haɓaka shi ta hanyar haɗin gwiwa tsakanin **Valar Group** da **Project Tachyon**, Zakura yana samar da daidaitawa cikin sauri sosai, yanke tsoffin tubalan bayanai, da kuma tsarin daidaitawa da tsofaffin kayan aikin `zcashd`. An fitar da sigar 1.0.0 a ranar 15 ga Yuli, 2026, kuma sigar 1.7.0 (22 ga Oktoba, 2026) ta ƙara tallafin NU7. Ana fitar da sabbin sigogi akai-akai, don haka ku duba sakin [Zakura](https://github.com/zakura-core/zakura/releases) don samun na yanzu. Tun daga lokacin, an ci gaba da fitar da sabbin sigogi cikin sauri: sigar 1.7.0 (22 ga Oktoba, 2026) ta kunna NU7 a Mainnet, sannan jerin sigar 1.8 suka biyo baya a Nuwamba.

---

## A taƙaice

- Zakura cikakken node ne na Zcash da aka rubuta da Rust, wanda aka samo daga Zebra kuma ya dace da shi ta fuskar yarjejeniyar nodes.
- An kunna NU7 a ranar 6 ga Nuwamba, 2026. Nodes na Mainnet suna buƙatar Zakura 1.7.0 ko sabuwar siga, ko Zebra 7.0.0 ko sabuwar siga.
- Yanke tubalan bayanai na asali da hotunan sarkar da aka wallafa suna rage amfani da faifan ajiya da lokacin daidaitawa, bisa ga alkaluman aikin da kansa.
- Yanayin daidaitawa na zaɓi yana kwaikwayon tsohon tsarin RPC na zcashd.
- An kashe jigilar P2P ta gwaji ta tsohuwa, kuma har yanzu ba a ƙarfafa ta don amfani a samarwa ba.

---

## Menene Zakura?

Zakura cikakken node ne na Zcash wanda aka tsara tun daga tushe domin ya kasance a shirye don amfani a samarwa a babban ma'auni. Ko da yake ya dace da Zebra ta fuskar yarjejeniyar nodes — ma'ana yana ingantawa kuma yana bin ƙa'idojin yarjejeniyar Zcash iri ɗaya — Zakura yana kawo manyan gyare-gyaren injiniya da nufin sauƙaƙa gudanar da cikakken node na Zcash.

Wannan aikin haɗin gwiwa ne tsakanin **Project Tachyon** (wanda Sean Bowe ke jagoranta, ɗaya daga cikin injiniyoyin sirrin bayanai na asali na Zcash) da **Valar Group** (wanda Dev Ojha ke jagoranta). Tare suke mai da hankali kan gyare-gyaren yarjejeniyar Zcash na zamani, kuma Zakura ne node ɗin misali na wannan aiki.

---

## Muhimman Abubuwa

### Daidaita Sarkar Sau 5 da Sauri

Zakura yana daidaita sarkar tubalan da sauri kusan sau 5 fiye da Zebra. Wannan yana sa ya fi sauƙi sosai ga masu gudanarwa waɗanda ke buƙatar ƙaddamar da node cikin sauri ko dawo da shi bayan katsewar aiki.

### Fara Aiki da Hoton Sarkar

Zakura yana wallafa hotunan sarkar da aka riga aka gina, waɗanda ke rage lokacin daidaitawa na farko. Lokutan da ke ƙasa alkaluman aikin da kansa ne:

| Hanyar Bootstrap | Lokaci |
|-----------------|------|
| Hoton ajiyar tarihi | ~37 minutes |
| Hoton sarkar da aka yanke | **Ƙasa da mintuna 2** |
| Zebra (cikakken daidaitawa) | ~20 hours |

Hotunan sarkar da aka yanke sun kai kusan **11 GB**, wanda ke ba da damar fara node cikin sauri **sau 680** idan aka kwatanta da daidaitawa tun daga farkon sarkar.

### Yanke Tubalan Bayanai na Asali

Zakura yana tallafa wa yanke tubalan bayanai bisa saitin da za a iya canzawa, yana ba masu gudanar da node damar ayyana yawan tarihin chain da za a riƙe. Wannan yana sa gudanar da cikakken node ya dace da na'urorin da ke da ƙarancin wurin ajiya — abin da ke da amfani ga masu tabbatarwa, masu habbaka manhaja, da masu samar da ababen more rayuwa waɗanda ba sa buƙatar cikakken tarihin chain.

### Yanayin Dacewa da RPC na zcashd

Zakura ya ƙunshi yanayin daidaitawa wanda ke kwaikwayon tsohon tsarin JSON-RPC na `zcashd`. Wallets, dandalan musayar kuɗi, da haɗe-haɗe da ake da su waɗanda suka dogara da RPC na `zcashd` za su iya komawa zuwa Zakura ba tare da buƙatar sauya lambar shiri ba.

### Tsarin Jigilar P2P na Gwaji

Zakura yana zuwa da tsarin jigilar bayanai tsakanin takwarorinsu na zamani, wanda a halin yanzu **ake kashewa ta tsohuwa**. Idan aka kunna, yana da waɗannan manufofi:

- Isar da tubalan bayanai cikin ƙasa da 500ms a mafi munin yanayi a duk faɗin hanyar sadarwa
- Haɗa bayanan mempool domin isar da mu'amalar kudi cikin inganci

README ya yi gargaɗin cewa wannan tsarin yana da sanannun haɗurran hana sabis, kuma har yanzu ba a ƙarfafa shi don amfani a samarwa ba. A sigar 1.7.0 an koma ga jigilar bayanai ta Zakura mallaka, wato QUIC (`zakura-quic`), yayin da tsofaffin sigogi ke haɗuwa da shi ne kawai ta tsohuwar yarjejeniyar Zcash.

Wannan tsarin yana ba da hangen nesa na gyare-gyaren matakin hanyar sadarwa na Zcash da ake haɓakawa a ƙarƙashin Project Tachyon.

### NU7 da Ironwood

Zakura ya dace da Ironwood (NU6.3), wanda aka kunna a Mainnet a ranar 28 ga Yuli, 2026. Siga ta 1.7.0, wadda aka fitar a ranar 22 ga Oktoba, 2026, tana kunna NU7 a Mainnet a tubalin bayanai na 3,543,405. Bisa ga bayanan sakin, tsofaffin sigogi suna dakata da gangan kafin NU7, kuma tsofaffin ƙarin tsarin da suka dace da zcashd suna daina bin chain idan aka kunna NU7. An kiyasta cewa tallafin Mainnet ga jerin sigar da ta gabata zai ƙare a tubalin bayanai na 3,640,098, a ranar 4 ga Disamba, 2026 (UTC).

#### Haɓakawa zuwa sigar 1.7.0

Bayanan sakin sun lissafa sauye-sauyen da ka iya hana node farawa. Ku duba su kafin haɓakawa:

- `nat_traversal = true` da `qlog_dir` a ƙarƙashin `[network.zakura]` yanzu suna sa farawa ya gaza. Ku saita `nat_traversal` zuwa false ko ku cire shi.
- An cire `tracing.endpoint_addr`. Ku saita `tracing.filter` kafin farawa maimakon haka.
- Ana ƙin tsawon lokaci da aka bayyana da makonni, watanni ko shekaru. Ku rubuta su da kwanaki ko ƙananan raka'a.
- Ana ƙin jerin TOML da aka yi amfani da su a matsayin sassan saituna, kamar `rpc = []`.
- An sauya wuraren rajista daga `iroh` zuwa `zakura_quic`, saboda haka ku sabunta matatun tracing.
- Rumbunan bayanai da aka yanke ba sa riƙe fihirisar adireshoshin bayyane ga jama'a da masu aika kuɗi. Daga nan, tambayoyin ma'aunin adireshi, UTXO da tarihin kudi suna mayar da kuskuren rashin samuwa a sarari. Ana sabunta rumbun bayanan a wurin, kuma tsofaffin binaries ba za su iya buɗe yanayin da aka sabunta ba.

Tushe: Bayanan sakin [Zakura v1.7.0](https://github.com/zakura-core/zakura/releases/tag/v1.7.0).

---

## Zakura Common: Sirrin Bayanai na Wallet Cikin Sauri

A watan Agusta 2026, ƙungiyar Zakura ta fitar da Zakura Common, tarin rassan ɗakunan karatu na sirrin bayanai masu sauri waɗanda wallets da nodes na Zcash ke dogaro da su. Zakura ya koma amfani da sabon tsarin a sigar 1.3.0, kuma Vizor Wallet na cikin wallets na farko da suka haɗa shi.

![Private Zcash payment: zk-SNARK verification 4 to 8 times faster, transaction building from over 3 seconds to under 200 ms, proof generation over 14 times faster on mobile, hashing 21 times faster, trial decryption 1.5 times faster, and open source libraries that need no protocol upgrade](/content-images/zakuracommonspeedups.webp)

Bisa ga ma'aunin gwajin Zakura da kansa:

| Aiki | Ƙarin sauri |
|--|--|
| Ƙirƙirar Proof a wayar hannu | fiye da sau 14 (a kwamfutar tebur: fiye da sau 5) |
| Hashing na Sinsemilla | fiye da sau 21 |
| Tabbatar da zk-SNARK | sau 4–8 |
| Gwajin warware ɓoyayyen saƙo | fiye da sau 1.5 |

Ga masu amfani, abin da aka fi gani shi ne lokacin jira. A da, gina mu'amalar kudi ta sirri kan ɗauki wallet fiye da daƙiƙa 3. Da Zakura Common, hakan na iya ɗaukar ƙasa da 200 ms a lokuta da yawa. Wannan shi ne lokacin da na'urarku ke ɗauka tana shirya mu'amalar kudi, ba lokacin da hanyar sadarwa ke buƙata don tabbatar da ita ba.


---

## Dangantakar Zakura da Sauran Nodes na Zcash

Kwatancen da ke ƙasa ya dogara ne da bayanin nodes na aikin Zakura da kansa.

| | zcashd | Zebra | Zakura |
|--|--------|-------|--------|
| Harshe | C++ (an samo shi daga Bitcoin) | Rust | Rust (an samo shi daga Zebra) |
| Matsayi | An daina tallafa masa | Mai aiki | Mai aiki (v1.0.0 Jul 2026; v1.8.8 Nov 2026) |
| Saurin daidaitawa | Ma'aunin asali | Misali | Kusan sau 5 da sauri (alkaluman aikin) |
| Yanke tubalan bayanai | A'a | A'a | Eh |
| Fara aiki da hoton sarka | A'a | A'a | Eh (ƙasa da mintuna 2) |
| P2P na gwaji | A'a | A'a | Eh (na zaɓi) |

---

## Farawa

Ana samun zaɓuɓɓukan saukewa, hotunan sarkar, da takardun saituna a nan:

- **Jagorar saukewa da saitawa:** [zakura.com/download](https://zakura.com/download/)
- **Hotunan sarkar:** [zakura.com/snapshots](https://zakura.com/snapshots/)
- **Lambar tushe:** [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- **Bayanan sakin:** [github.com/zakura-core/zakura/releases](https://github.com/zakura-core/zakura/releases)

### Samar da Sabis ga Wallets Marasa Nauyi

Zakura ba uwar garken wallet mara nauyi ba ne. Ba ya aiwatar da `CompactTxStreamer`, yarjejeniyar gRPC da wallets marasa nauyi kamar Zodl (wanda a da ake kira Zashi) ke amfani da ita, don haka wallet ba zai iya haɗuwa da `zakurad` kai tsaye ba. Don samar da sabis ga wallets marasa nauyi, ku gudanar da ɗaya daga cikin waɗannan a gabansa:

- [Zaino](/zcash-tech/zaino) (wanda aka fi so)
- [lightwalletd](/zcash-tech/lightwallet-nodes)
- [Ztreamer](https://github.com/zcashlabs/ztreamer), mai fihirisar bayanai da uwar garken wallet mara nauyi na Zcash Labs, wanda ke karanta bayanan chain daga node na Zakura, ko dai wanda aka haɗa cikin nasa tsari ko wanda yake nesa da shi ta JSON-RPC

Fihirisar gRPC ta Zakura da kanta (`indexer_listen_addr` a sashen `[rpc]`, a kashe ta tsohuwa) wata keɓantacciyar hanyar sadarwa ce: rafukan tubalan bayanai, mempool da ƙarshen chain don software amintacciya da kuke gudanarwa da kanku, ba yarjejeniyar wallet mara nauyi ba. Ana ba da izinin amfani da plaintext ne kawai a loopback, kuma duk wani adireshi daban yana buƙatar mutual TLS ([nuni ga saituna](https://github.com/zakura-core/zakura/blob/v1.8.7/crates/zakura-rpc/src/config/rpc.rs)).

### Kafin Ku Gudanar da Shi

Ga wasu abubuwa daga bayanan sakin 1.8 da kan ba masu gudanarwa mamaki:

- **Sigogi suna ƙarewa.** Kowace siga ta Zakura tana da tsayin tubalin bayanai da tallafi zai ƙare a kai, kuma node na Mainnet da ke gudanar da ita zai tsaya a wannan tubalin bayanan. An ce za a “Tallafa wa sigogin 1.8.x a Mainnet har zuwa tubalin bayanai na 3,643,309, kusan 3 ga Disamba, 2026”, tare da gargaɗin haɓakawa kusan kwanaki 3 kafin wannan lokaci ([v1.8.8](https://github.com/zakura-core/zakura/releases/tag/v1.8.8)). Ku duba sabuwar siga kafin wannan ranar, kuma kada ku kulle tsohuwar siga a cikin rubutun umarni ko samfuran tura manhaja ba tare da shirin sabunta ta ba.
- **Ana buƙatar CPU mai x86-64 tun daga sigar 1.8.0.** Binaries na sakin da hotunan Docker suna amfani da umarnin BMI2/ADX, wanda ke nufin ana buƙatar Intel Broadwell, AMD Zen ko sabuwar siga. A tsohuwar CPU, `zakurad` yana fita a lokacin farawa tare da kuskuren da ke ambaton kari na umarni da ba su samuwa. Ku gina daga lambar tushe da `--features portable` domin gudanar da shi a waɗannan na'urori ([v1.8.0](https://github.com/zakura-core/zakura/releases/tag/v1.8.0)).
- **Tsoffin saituna da aka samar da su da P2P na asali.** A da, `zakurad generate` kan rubuta `peer_memory_budget_bytes = 8589934592` (8 GiB). Tun daga sigar 1.8.3, wannan yana ba da damar kusan rabin adadin haɗin P2P na asali, kuma 4 GiB ko ƙasa da haka ba zai fara node mai gudanar da P2P na asali ba. Ku ƙara `[network.zakura] peer_memory_budget_bytes` zuwa aƙalla 15 GiB, ko ku goge layin don amfani da sabon tsohon ƙimar 15 GiB ([v1.8.3](https://github.com/zakura-core/zakura/releases/tag/v1.8.3)).
- **An matsar da kayan aikin yanayi zuwa cikin `zakurad`.** Tun daga sigar 1.8.3, ba a sake haɗa binaries na `zakura-prune-state` da `zakura-rollback-state` masu zaman kansu ba, har da cikin Docker. Ku yi amfani da `zakurad prune-state` da `zakurad rollback-state` maimakon haka. Suna karɓar hujjoji iri ɗaya amma suna loda `zakura.toml`, don haka ku ba da `--cache-dir` domin nuna takamaiman kundin yanayi.

---

## Shafuka Masu Alaƙa

- [Zebra Cikakken Node](Zebra_Full_Node.md) — cikakken node na asalin Zcash wanda aka samo Zakura daga gare shi
- [Zaino Mai Fihirisar Bayanai](Zaino.md) — mai fihirisar bayanai na Rust wanda ke karanta bayanan chain daga mai tabbatarwa na Zebra
- [Cikakkun Nodes](/zcash-tech/full-nodes) — bayani kan zaɓuɓɓukan cikakken node na Zcash
- [Nodes na Lightwallet](Lightwallet_Nodes.md) — madadin abokan ciniki marasa nauyi

## Albarkatu

- [Gabatarwar Zakura — sanarwa](https://zakura.com/announcements/introducing-zakura/)
- [Zakura GitHub](https://github.com/zakura-core/zakura)
- [Zakura Yanar gizo](https://zakura.com/)
- [Zakura a X/Twitter](https://x.com/ZakuraZcash)
- [Project Tachyon](https://electriccoin.co/blog/)
- [Zakura Sanarwar Common](https://zakura.com/announcements/zakura-common/)
