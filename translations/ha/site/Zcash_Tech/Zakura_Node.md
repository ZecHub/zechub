<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zakura_Node.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zakura Node

Zakura manhajar full node ce ta kyauta kuma buɗaɗɗiyar tushe don Zcash, wadda aka gina domin aiki a babban sikeli. An ƙirƙire ta daga [Zebra](Zebra_Full_Node.md), kuma an haɓaka ta ta hanyar haɗin gwiwa tsakanin **Valar Group** da **Project Tachyon**, Zakura na samar da daidaita bayanai cikin sauri sosai, rage tubalin bayanai na asali, da kuma tsarin jituwa da kayan aikin software na tsohon `zcashd`. An fitar da sigar 1.0.0 a ranar 15 ga Yuli, 2026. An ci gaba da fitar da sabbin sigogi cikin sauri tun daga lokacin: sigar 1.7.0 (22 ga Oktoba, 2026) ta kunna NU7 a Mainnet, sannan jerin sigar 1.8 ya biyo baya a Nuwamba.

---

## Taƙaitaccen bayani

- Zakura **full node ne mai dacewa da yarjejeniyar nodes Zcash** — madadin Zebra da zcashd, wanda aka ƙirƙira daga Zebra.
- Daidaita bayanan sarkar tubalan yana da sauri kusan **sau 5 fiye da Zebra**; fara aiki da hoton bayanan sarkar yana ƙarewa cikin **ƙasa da mintuna 2**.
- **Rage tubalin bayanai na asali** yana ba masu sarrafa node damar tafiyar da full node da ƙarancin sararin faifai sosai (hoton bayanan da aka rage kusan 11 GB ne, idan aka kwatanta da 300 GB na full node na Zebra).
- **Yanayin jituwa da RPC na zcashd** yana ba wallets da haɗe-haɗe da ake da su damar aiki ba tare da gyare-gyare ba.
- **Tsarin jigilar bayanai na P2P na gwaji** (a kashe yake ta tsohuwa) yana nufin isar da tubalin bayanai cikin ƙasa da 500 ms ta hanyar yada bayanai mai jure wa DoS.
- Ya dace da **Ironwood (NU6.3)**, sabunta dokokin Zcash ta Zcash da aka kunna a tsakiyar 2026.
- Yana bin **NU7**: Zakura sigar 1.7.0 ce ta kunna shi a Mainnet. Kowane sabon sigar kuma yana daina aiki a wani tubalin bayanai na ƙarshen tallafi bayan wasu makonni da fitar da shi, don haka ku tsara sabunta sigar akai-akai (duba Sashe Kafin Ku Fara Amfani da Shi a ƙasa).
- **Zakura Common** (siga 1.3.0, Agusta 2026) yana hanzarta aikin sirrin da wallets ke amfani da shi wajen gina mu'amalar kudi ta sirri: daga fiye da daƙiƙa 3 zuwa ƙasa da 200 ms a lokuta da dama, bisa gwaje-gwajen ma'auni na Zakura.
- **Sean Bowe** ne ke jagorantar aikin (wanda ya kafa Zcash tare da wasu, Project Tachyon), da **Dev Ojha** (Valar Group).

---

## Mene ne Zakura?

Zakura full node ne na Zcash da aka tsara tun daga farko domin ya kasance a shirye don amfani a babban sikeli. Duk da cewa yana da yarjejeniyar nodes iri ɗaya da Zebra — ma'ana yana tabbatar da kuma bin ƙa'idodin yarjejeniyar Zcash iri ɗaya — Zakura yana kawo muhimman ingantattun hanyoyin aikin injiniya da aka tsara don sauƙaƙa tafiyar da full node na Zcash.

Aikin haɗin gwiwa ne tsakanin **Project Tachyon** (wanda Sean Bowe ke jagoranta, ɗaya daga cikin injiniyoyin sirrin bayanai na asali na Zcash) da **Valar Group** (wanda Dev Ojha ke jagoranta). Tare suna mai da hankali kan inganta yarjejeniyar Zcash ta zamani, kuma Zakura shi ne node na misali don wannan aikin.

---

## Muhimman siffofi

### Daidaita sarkar cikin sauri sau 5

Zakura yana daidaita bayanan sarkar tubalan da sauri kusan sau 5 idan aka kwatanta da Zebra. Wannan yana sauƙaƙa wa masu aiki waɗanda ke buƙatar kunna node cikin sauri ko dawo da shi bayan dakatarwar aiki.

### Fara aiki da hoton bayanan sarkar

Zakura yana wallafa hotunan bayanan sarkar da aka riga aka gina, waɗanda ke rage lokacin daidaitawa na farko sosai:

| Hanyar Bootstrap | Lokaci |
|-----------------|------|
| Hoton bayanan cikakke | ~minti 37 |
| Hoton bayanan da aka rage | **Ƙasa da mintuna 2** |
| Zebra (daidaitawa cikakke) | ~sa'o'i 20 |

Hotunan bayanan da aka rage suna da kusan **11 GB**, kuma suna ba da damar fara node cikin sauri **sau 680** idan aka kwatanta da daidaitawa tun daga farkon sarkar.

### Rage tubalin bayanai na asali

Zakura yana tallafa wa rage tubalin bayanai yadda za a iya daidaita shi, don ba masu sarrafa node damar ayyana yawan tarihin sarkar da za a adana. Wannan yana sa tafiyar da full node a kan na'ura mai ƙarancin ma'ajiyar bayanai ta zama mai yiwuwa — abin amfani ga masu tabbatarwa, masu haɓaka manhaja, da masu samar da ababen more rayuwa waɗanda ba sa buƙatar cikakken tarihin sarkar.

### Yanayin jituwa da RPC na zcashd

Zakura ya ƙunshi yanayin jituwa da ke kwaikwayon tsohon tsarin JSON-RPC na `zcashd`. Wallets, dandalan cinikin kudaden dijital da haɗe-haɗen da ke amfani da RPC na `zcashd` na iya komawa amfani da Zakura ba tare da buƙatar canje-canje ga lambar manhaja ba.

### Tsarin jigilar bayanai na P2P na gwaji

Zakura ya zo da tsarin jigilar bayanai na tsara ta gaba tsakanin takwarorinsu, wanda a halin yanzu **a kashe yake ta tsohuwa**. Idan aka kunna shi, yana nufin cimma waɗannan:

- Isar da tubalin bayanai a tsakanin cibiyar sadarwa cikin ƙasa da 500 ms a mafi munin yanayi
- Haɗa bayanan mempool don isar da mu'amalar kudi cikin inganci
- Yarjejeniyar yada bayanai mai jure wa DoS don ƙara ƙarfin jure matsalolin cibiyar sadarwa

Wannan tsarin yana nuna samfoti na ingantattun sauye-sauyen matakin cibiyar sadarwa na Zcash a nan gaba, waɗanda ake haɓakawa a ƙarƙashin Project Tachyon.

### Mai dacewa da Ironwood (NU6.3)

Zakura ya dace sosai da sabunta dokokin Zcash na cibiyar sadarwa ta Ironwood (NU6.3), wadda aka kunna a Mainnet na Zcash a tsakiyar 2026.

### NU7

Zakura sigar 1.7.0, da aka fitar a ranar 22 ga Oktoba, 2026, ita ce sigar da ta kunna NU7 a Mainnet ([bayanan sakin siga](https://github.com/zakura-core/zakura/releases/tag/v1.7.0)). Node na buƙatar sigar 1.7.0 ko sabuwa don bin sarkar bayan sabuntawar. [NU7](NU7.md) ya yi bayani kan sauye-sauyen da sabuntawar ta kawo.

---

## Zakura Common: Inganta aikin sirrin wallet

A watan Agusta na 2026, ƙungiyar Zakura ta fitar da Zakura Common, wani tarin rassan lambar manhaja masu sauri na ɗakunan karatu na sirrin bayanai da wallets da nodes na Zcash ke amfani da su. Zakura ya koma amfani da sabon tsarin a sigar 1.3.0, kuma Vizor Wallet na cikin wallets na farko da suka haɗa shi.

![Private Zcash payment: zk-SNARK verification 4 to 8 times faster, transaction building from over 3 seconds to under 200 ms, proof generation over 14 times faster on mobile, hashing 21 times faster, trial decryption 1.5 times faster, and open source libraries that need no protocol upgrade](/content-images/zakuracommonspeedups.webp)

A cewar gwaje-gwajen ma'aunin da Zakura ya gudanar:

| Aiki | Ƙarin sauri |
|--|--|
| Samar da proof a wayar hannu | Fiye da sau 14 (na kwamfuta: fiye da sau 5) |
| Hashing na Sinsemilla | Fiye da sau 21 |
| Tabbatar da zk-SNARK | Sau 4–8 |
| Warware ɓoyayyen bayanan gwaji | Fiye da sau 1.5 |

Ga masu amfani, abin da ya fi fitowa fili shi ne lokacin jira. A da, gina mu'amalar kudi ta sirri kan ɗauki wallet fiye da daƙiƙa 3. Da Zakura Common, a lokuta da dama yana iya ɗaukar ƙasa da 200 ms. Wannan shi ne lokacin da na'urarku ke ɗauka wajen shirya mu'amalar kudi, ba lokacin da cibiyar sadarwa ke buƙata don tabbatar da ita ba.


---

## Yadda Zakura Ya Bambanta da Sauran Nodes na Zcash

| | zcashd | Zebra | Zakura |
|--|--------|-------|--------|
| Yaren shirye-shirye | C++ (an ƙirƙira shi daga Bitcoin) | Rust | Rust (an ƙirƙira shi daga Zebra) |
| Matsayi | An daina tallafa masa | Yana aiki | Yana aiki (siga 1.0.0, Yuli 2026; siga 1.8.8, Nuwamba 2026) |
| Saurin daidaitawa | Matakin asali | ~sau 1 | Ya fi sauri sau ~5 |
| Rage tubalin bayanai | A'a | A'a | Eh |
| Jituwa da RPC na zcashd | Na asali | Wani ɓangare | Eh (yanayin jituwa) |
| Fara aiki da hoton bayanan sarkar | A'a | A'a | Eh (ƙasa da mintuna 2) |
| P2P na gwaji | A'a | A'a | Eh (idan an zaɓa) |

---

## Fara amfani

Ana samun zaɓuɓɓukan saukewa, hotunan bayanan sarkar, da takardun daidaitawa a nan:

- **Jagorar saukewa da saiti:** [zakura.com/download](https://zakura.com/download/)
- **Hotunan bayanan sarkar:** [zakura.com/snapshots](https://zakura.com/snapshots/)
- **Lambar tushe:** [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- **Bayanan sakin siga:** [github.com/zakura-core/zakura/releases](https://github.com/zakura-core/zakura/releases)

### Samar da sabis ga wallet masu sauƙi

Zakura ba sabar wallet mai sauƙi ba ce. Ba ya aiwatar da `CompactTxStreamer`, yarjejeniyar gRPC da wallets masu sauƙi irin su Zodl (wanda a da ake kira Zashi) ke amfani da ita, don haka wallet ba zai iya haɗuwa da `zakurad` kai tsaye ba. Don samar da sabis ga wallets masu sauƙi, ku tafiyar da ɗaya daga cikin waɗannan a gabansa:

- [Zaino](Zaino.md) (wanda aka fi so)
- [lightwalletd](Lightwallet_Nodes.md)
- [Ztreamer](https://github.com/zcashlabs/ztreamer), mai tsara bayanan Zcash Labs da sabar wallet mai sauƙi, wanda ke karanta sarkar daga node na Zakura, ko dai a haɗe a cikin tsarinsa ko daga wani na nesa ta JSON-RPC

Indexer na gRPC na kansa na Zakura (`indexer_listen_addr` a cikin sashe na `[rpc]`, a kashe yake ta tsohuwa) wata keɓaɓɓiyar hanyar sadarwa ce: rafukan tubalin bayanai, mempool da ƙarshen sarka don software amintacciya da kuke tafiyarwa da kanku, ba yarjejeniyar wallet mai sauƙi ba. Ana ba da izinin rubutu a sarari ne kawai a kan loopback; duk wani adireshi na daban yana buƙatar TLS mai tabbatar da juna ([nuni ga saituna](https://github.com/zakura-core/zakura/blob/v1.8.7/crates/zakura-rpc/src/config/rpc.rs)).

### Kafin ku fara amfani da shi

Ga wasu bayanai daga bayanan sakin siga na 1.8 da masu aiki kan kasa lura da su:

- **Sabbin sigogi suna ƙarewa.** Kowane sakin siga na Zakura yana da lambar tubalin bayanai na ƙarshen tallafi, kuma Mainnet node da ke tafiyar da shi yana tsayawa a wannan tubalin bayanai. Sigar 1.8.x za ta kasance …Tana da tallafi a Mainnet har zuwa tubalin bayanai na 3,643,309, kusan 3 ga Disamba, 2026…; za a fara nuna gargaɗin sabuntawa kusan kwanaki 3 kafin nan ([siga v1.8.8](https://github.com/zakura-core/zakura/releases/tag/v1.8.8)). Ku duba sabuwar siga kafin wannan rana, kuma kada ku ɗaura tsohuwar siga a cikin rubutun ko samfuran tura manhaja ba tare da shirin sabunta ta ba.
- **Ana buƙatar CPU mai tsarin x86-64 tun daga sigar 1.8.0.** Fayilolin shirye-shiryen sakin siga da hotunan Docker suna amfani da umarnin BMI2/ADX, wanda ke nufin ana buƙatar Intel Broadwell, AMD Zen ko sabuwar siga. A tsohuwar CPU, `zakurad` yana fita tun lokacin farawa tare da saƙon kuskure da ke bayyana umarnin da ake buƙata amma babu. Ku gina daga lambar tushe da `--features portable` don tafiyar da shi a waɗannan na'urori ([siga v1.8.0](https://github.com/zakura-core/zakura/releases/tag/v1.8.0)).
- **Tsoffin saituna da aka ƙirƙira da P2P na asali.** A da `zakurad generate` yana rubuta `peer_memory_budget_bytes = 8589934592` (8 GiB). Tun daga sigar 1.8.3, hakan yana ba da damar haɗin P2P na asali kusan rabin adadin da ake iya yi, kuma 4 GiB ko ƙasa da haka ba zai ba node mai tafiyar da P2P na asali damar farawa ba. Ku ƙara `[network.zakura] peer_memory_budget_bytes` zuwa aƙalla 15 GiB, ko ku goge layin don amfani da sabon tsohon saitin 15 GiB ([siga v1.8.3](https://github.com/zakura-core/zakura/releases/tag/v1.8.3)).
- **An koma da kayan aikin software na yanayin aiki cikin `zakurad`.** Tun daga sigar 1.8.3, ba a ƙara haɗa shirye-shiryen `zakura-prune-state` da `zakura-rollback-state` masu zaman kansu a cikin sakin siga ba, har da cikin Docker. Ku yi amfani da `zakurad prune-state` da `zakurad rollback-state` maimakonsu. Suna karɓar hujjoji iri ɗaya amma suna loda `zakura.toml`, don haka ku aika da `--cache-dir` don nuna takamaiman kundin yanayin aiki.

---

## Shafuka masu alaƙa

- [Zebra Full Node](Zebra_Full_Node.md) — full node na sama na Zcash wanda aka ƙirƙiri Zakura daga gare shi
- [Zaino Indexer](Zaino.md) — indexer na tushen Rust wanda ya dace da Zebra da Zakura
- [Full Nodes](Full_Nodes.md) — bayyani kan zaɓuɓɓukan full node na Zcash
- [Lightwallet Nodes](Lightwallet_Nodes.md) — madadin abokan ciniki masu sauƙi

## Albarkatu

- [Gabatar da Zakura — sanarwa](https://zakura.com/announcements/introducing-zakura/)
- [Zakura GitHub](https://github.com/zakura-core/zakura)
- [Zakura Yanar gizo](https://zakura.com/)
- [Zakura a X/Twitter](https://x.com/ZakuraZcash)
- [Project Tachyon](https://electriccoin.co/blog/)
- [Zakura Sanarwar Common](https://zakura.com/announcements/zakura-common/)
