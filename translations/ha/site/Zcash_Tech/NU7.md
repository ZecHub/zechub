<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# NU7

> An kunna NU7 a kan Zcash Mainnet a tubalin bayanai na 3,543,405 a ranar 6 ga Nuwamba, 2026 (02:34 UTC; yammacin 5 ga Nuwamba a yankunan lokaci na Amurka), kuma tana aiki tun daga lokacin.

Abin da za ku koya: abin da NU7 ya sauya (tubalan bayanai masu sauri, iyakokin ayyukan kariya ta sirri, sake amfani da kudin sarrafa mu'amalar, da kawo karshen mu'amalolin kuɗi na sigar 4), abin da bai sauya ba, da abin da masu gudanar da node, wallet, dandalan musayar kuɗi da masu hakar ma'adinan crypto suka yi.

NU7 sabunta dokokin Zcash ne na Zcash [](../start-here/network-upgrades), wanda [ZIP 259](https://zips.z.cash/zip-0259) ya aiwatar. Ya rage lokacin da ake jira tsakanin tubalan bayanai daga daƙiƙa 75 zuwa daƙiƙa 25, ya kayyade yawan ayyukan kariya ta sirri da za su iya shiga tubalin bayanai guda, ya fara cire kashi 60% na kudin sarrafa mu'amalar daga yawo domin a sake bayar da su ga masu hakar ma'adinan nan gaba, kuma ya sa mu'amalolin kuɗi na sigar 4 su zama marasa inganci, ta haka ya yi ritayar tsohon pool na Sprout. Bai gabatar da sabon tsarin mu'amalar kudi ba. ID ɗin reshen yarjejeniyar nodes ɗinsa shi ne `0x77190ad9`.

Dalilin da ya sa wannan yake da muhimmanci. Kafin NU7, ana jira daƙiƙa 75 a matsakaici kafin samun tabbaci na farko, wanda ke jinkirta ciniki a shago, ajiya a dandalin cinikin kudaden dijital ko swap tsakanin blockchain daban-daban. NU7 ya rage lokacin zuwa kusan daƙiƙa 25 ba tare da samar da ƙarin ZEC ba: an rage ladan kowane tubalin bayanai zuwa kashi ɗaya bisa uku, don haka yawan bayarwa a kowace rana ya kasance iri ɗaya. Haka kuma, ita ce sabuntawa ta farko da ta ƙara wata hanya da aka tsara domin biyan kuɗin tsaron network bayan raguwar ladan tubalan bayanai.

Sabon shiga Zcash ne? Ku fara da [Menene ZEC da Zcash](../start-here/what-is-zec-and-zcash) da [Rukunin ZEC masu kariya ta sirri](../using-zcash/shielded-pools), sannan ku dawo nan.

## A taƙaice

A sauƙaƙe: yanzu tubalan bayanai suna zuwa duk bayan daƙiƙa 25, adadin sabon ZEC da ake bayarwa a kowace rana bai sauya ba, ana ajiye wani ɓangare na kowane kudin sarrafa mu'amalar domin masu hakar ma'adinan nan gaba, kuma an rufe tsohon pool na Sprout.

- **Tubalan bayanai na daƙiƙa 25** ([ZIP 218](https://zips.z.cash/zip-0218)): tabbaci na farko cikin kusan daƙiƙa 25 maimakon 75. An rage ladan tubalin bayanai daga 1.5625 zuwa 0.52083333 ZEC, don haka har yanzu ana bayar da kusan 1,800 ZEC a kowace rana.
- **Iyakokin ayyukan kariya ta sirri** (ZIP 218): aƙalla ayyukan kariya ta sirri 330 a kowane tubalin bayanai a duk pools, tare da iyaka ga kowane pool, domin rage mafi girman lokacin tantance tubalin bayanai da daidaita wallet fiye da yadda suke a da.
- **Tsarin Dorewar Network** ([ZIP 235](https://zips.z.cash/zip-0235) + [ZIP 237](https://zips.z.cash/zip-0237)): kashi 60% na kudin sarrafa mu'amalar na kowane tubalin bayanai suna fita daga yawo, kuma daga baya za a sake bayar da su ga masu hakar ma'adinan. Wannan zai fara daga tubalin bayanai na 8,939,664 (ana hasashen kusan Fabrairu 2031). Iyakar jimillar 21 miliyan ba ta sauya ba.
- **Mu'amalolin kuɗi na sigar 4 ba su da inganci** ([ZIP 2003](https://zips.z.cash/zip-2003)): dole ne wallet su gina mu'amalolin kuɗi na v5 ko v6. Za a iya kashe Sprout ne kawai da v4, saboda haka kuɗin da har yanzu ke cikin Sprout sun daskare.
- **Manhaja**: [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) da na baya suna bin NU7. Babu wani sakin `zcashd` mai tallafin NU7.

## Misali na gani

Ku ɗauki chain a matsayin layin jirgin ƙasa. Kafin NU7, jirgin ƙasa na tashi duk bayan daƙiƙa 75, kuma yana iya ɗaukar fasinjoji gwargwadon waɗanda suka iya shiga cikin 2 MB. NU7 na tafiyar da jirgin ƙasa duk bayan daƙiƙa 25, yana biyan kowane direba kashi ɗaya bisa uku na tsohon kuɗin tafiya, don jimillar kuɗin yau da kullum ta kasance iri ɗaya. Haka kuma yana kayyade yawan fasinjoji mafi nauyi (ayyukan kariya ta sirri) da za su iya shiga jirgi ɗaya, ta yadda ba za a ɗauki lokaci mai tsawo wajen tantance kowane jirgi ba.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## Abin da NU7 ya sauya

### Tazarar da ake nufi tsakanin tubalan bayanai: daƙiƙa 25 (ZIP 218)

- Yanzu gyaran wahalar hakar ma'adinan kudaden dijital yana nufin tubalin bayanai ɗaya duk bayan **daƙiƙa 25** maimakon 75, saboda haka tubalan bayanai suna zuwa sau uku fiye da da.
- An raba ladan tubalin bayanai da uku: **0.52083333 ZEC** ga kowane tubalin bayanai a wannan zangon rage ladan toshe da rabi (a da ya kasance 1.5625 ZEC). Yawan bayarwa a kowace rana ya kasance kusan 1,800 ZEC (tubalan bayanai 3,456 a kowace rana maimakon 1,152).
- Har yanzu ana rage ladan toshe da rabi duk bayan shekaru huɗu. Saboda tubalan bayanai sun fi sauri, an matsar da rage lada na gaba zuwa tubalin bayanai na **6,132,390**, ana hasashen zai faru a ƙarshen Nuwamba 2028 idan tazarar ta kasance daƙiƙa 25 (ZIP 259).
- An ƙara taga matsakaicin wahala daga tubalan bayanai 17 zuwa **102**, don gyaran ya ci gaba da duba tsawon lokaci makamancin na da.
- An ƙara ƙarewar tsohuwar mu'amalar kuɗi daga tubalan bayanai 40 zuwa **120**, wanda ke riƙe ta a kusan mintuna 50.

### Iyakokin ayyukan kariya ta sirri (ZIP 218)

Yanzu kowane tubalin bayanai yana da kasafin bai ɗaya da iyaka ga kowane pool:

| Iyaka | Ga kowane tubalin bayanai |
|---|---|
| Dukkan ayyukan kariya ta sirri a duk pools | 330 |
| Ayyukan Orchard | 330 |
| Ayyukan Ironwood | 330 |
| Abubuwan shigarwa + fitarwa na Sapling | 300 |
| Sprout JoinSplits | Ba a yarda da su ba |

Kafin NU7, tubalin bayanai cikakke mai girman 2 MB zai iya ɗaukar kusan Orchard 617 ko ayyukan Ironwood ko kuma kusan fitarwa 2,107 na Sapling, ba tare da iyaka ga kowane pool ba. ZIP 218 ya kafa sabbin iyakokin ta yadda, duk da tubalan bayanai sun ninka sau uku, mafi munin yanayi ga nodes da daidaita wallet zai yi ƙasa da na da (misali, iyakar bandwidth ɗin daidaita kariya ta sirri ta wallet Mai sauƙi ta ragu daga kusan 271 zuwa 169 MB a kowace rana), yayin da yawan sarrafa mu'amaloli bisa ƙa'idar Orchard ya ninka fiye da sau biyu (daga kusan mu'amaloli 2.9 zuwa 6.6 a sakan ɗaya ga mu'amaloli masu ayyuka 2).

### Tsarin Dorewar Network (ZIP 235 + ZIP 237)

- **Cire kudin sarrafa mu'amalar (ZIP 235):** Ana cire kashi 60% na kudin sarrafa mu'amalar da ke cikin kowane tubalin bayanai daga yawo; sauran kashi 40% na zuwa ga mai hakar ma'adinan kamar yadda aka saba. Ba kamar ƙonawa ba, ana bin diddigin ZEC da aka cire domin a sake bayar da shi daga baya.
- **Sake bayarwa (ZIP 237):** Ana ajiye ZEC da aka cire a cikin wata sanarwar jama'a ta yarjejeniyar nodes da ake kira Ma'aunin Darajar NSM. An fara cika shi a NU7 da kuɗin da masu hakar ma'adinan suka bari ba tare da sun nema ba a baya. Daga tubalin bayanai na **8,939,664** (ana hasashen kusan Fabrairu 2031), kowane tubalin bayanai zai bayar da wani tsayayyen kaso na wannan ma'auni bisa ga tsarin rage ladan toshe da rabi na yau da kullum.
- Iyakar jimillar kuɗi ba ta ƙaruwa. Idan ma'aunin ya zama sifili, bayar da kuɗi zai bi daidai tsarin rage ladan toshe da rabi na da.
- NU7 bai **aiwatar da** [ZIP 233](https://zips.z.cash/zip-0233) (cire kuɗi da masu amfani suka zaɓa da kansu) ko [ZIP 234](https://zips.z.cash/zip-0234) (musanya tsarin rage ladan toshe da rabi da lanƙwasa mai santsi) ba. Masu riƙe da kuɗi sun zaɓi tsarin da ke kiyaye rage ladan toshe da rabi a cikin ZIP 237.
- Ana samun ƙididdigar (kuɗin farko na 368.58 ZEC, kaso na sake bayarwa ga kowane tubalin bayanai, da dalilin farawa daga tubalin bayanai na 8,939,664) a shafin [Tsarin Dorewar Network](./Network_Sustainability_Mechanism.md).

### Hana mu'amalolin kuɗi na sigar 4 (ZIP 2003)

- Daga NU7 zuwa gaba, kowace mu'amalar kuɗi ta sigar 4 ba ta da inganci: ba wai canja wurin Sprout kaɗai ba, har da mu'amalolin kuɗi na bayyane ga jama'a kaɗai da na Sapling da aka gina da tsarin v4. Mu'amalolin kuɗi na sigar 5 (NU5) da ta sigar 6 ([Ironwood](../zcash-tech/ironwood)) ba su sauya ba.
- Canja wurin Sprout na samuwa ne kawai a tsarin v4, don haka ba za a iya kashe kuɗin da ke cikin pool na [Sprout](../zcash-tech/sprout) ba kuma. Ku duba [Maido da Kuɗi](../using-zcash/recovering-funds).

### Ƙananan abubuwa

- An sabunta dokokin asusun ci gaba domin hanyoyin tallafi su yi aiki da tubalan bayanai na daƙiƙa 25 ([ZIP 207](https://zips.z.cash/zip-0207) Bita ta 2, [ZIP 214](https://zips.z.cash/zip-0214) Bita ta 3), kuma an sabunta jerin adireshoshin karɓar kuɗi na hanyoyin tallafi ([ZIP 2008](https://zips.z.cash/zip-2008)).
- Nodes na NU7 suna sanar da sigar yarjejeniyar network **170190** a Mainnet kuma suna cire tsofaffin nodes bayan kunnawa.

## Abin da NU7 bai yi ba

- **Babu sabon tsarin mu'amalar kuɗi.** Da gangan NU7 ya guji sake sauya wallet da masu nazarin bayanai jim kaɗan bayan da Ironwood ya gabatar da mu'amalolin kuɗi na v6.
- **Babu sauyi ga iyakar jimillar kuɗi ko tsarin rage ladan toshe da rabi na kowace shekara huɗu.**
- **Babu sauyi ga lokacin da ake jira kafin a iya kashe kuɗin coinbase.** Har yanzu sai an jira tubalan bayanai 100 kafin a iya kashe kuɗin da aka haƙa (yanzu kusan mintuna 42 maimakon kusan sa'o'i 2).
- **Babu sabon pool mai kariya ta sirri.** Ironwood (NU6.3) shi ne sabon pool; Orchard yana nan a yanayin kashe kuɗi kawai, kamar yadda yake tun daga Ironwood.

## Abin da kowane rukuni ya yi

- **Masu gudanar da node:** Su yi amfani da [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) ko sabon sigar da ta biyo baya. Zebra 7 yana sauya tsarin bayanansa daga v28 zuwa v29 a farkon kunnawa, kuma Zebra 6.x ba zai iya karanta v29 ba; saboda haka ku yi wa `state/v28` kwafin ajiya kafin sabuntawa. `zcashd` ba shi da sakin NU7 (sabon sigarsa ita ce 6.20.0, ta watan Yuni 2026); jagorar sauya API ta Zebra book mai suna [zcashd](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) ta nuna yadda kowane RPC na `zcashd` zai koma Zebra, [Zallet](../zcash-tech/zallet) ko madadinsa. Ku duba [Full Nodes](../zcash-tech/full-nodes) da jagorar [Hardened Zebra](../guides/hardened-zebrad).
- **Wallet:** Ku daina gina mu'amalolin kuɗi na v4, ku yi amfani da ƙarewar da aka saita ta tsohuwa ta tubalan bayanai 120, ku ci gaba da amfani da zurfin anga na tubalan bayanai 3 (yanzu kusan mintuna 1.25), kuma ku bi iyakokin ayyuka na kowane tubalin bayanai. Ba za a iya haƙa mu'amalar kuɗi da ta karya wata iyaka ita kaɗai ba.
- **Masu amfani da wallet na na'urar ajiya:** Na'urar sanya hannu ma tana buƙatar tallafin NU7, ba manhajar waya ko kwamfuta kaɗai ba. Keystone ba ta iya sanya hannu kan mu'amalolin kuɗi na Zcash bayan kunnawa har sai an fitar da firmware na [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 ga Nuwamba, 2026); ku duba jagorar [Keystone](../guides/keystone-zashi).
- **Dandalan musayar kuɗi da ayyukan biyan kuɗi:** Tabbaci yanzu yana ɗaukar daƙiƙa 25, don haka adadin tabbaci iri ɗaya yana ɗaukar kashi ɗaya bisa uku na tsohon lokacin. Ku sake duba adadin tabbacin da ake buƙata don ajiyar kuɗi bisa ga lokacin da tsaron da kuke so, maimakon riƙe tsohon adadin kawai saboda al'ada.
- **Masu hakar ma'adinan crypto da pools:** Dole ne manhajar hakar ma'adinan kudaden dijital da samfura su yi amfani da sabon lada, rabon kudin sarrafa mu'amalar da iyakokin ayyuka; za a ƙi tubalan bayanai da aka gina bisa tsoffin dokoki.

## Kurakurai da aka saba yi

- **“Tsohon node dina har yanzu yana aiki, don haka babu matsala.”** A wannan NU7 kaɗai, ZIP 259 ya yi watsi da dokar da aka saba, wadda ke sa manhajar da ta gabaci sabuntawa ta dakatar da kanta kafin kunnawa. Zebra 6.x ko node na `zcashd` zai iya ci gaba da aiki bisa tsoffin dokoki kuma ya kauce daga ainihin chain a ɓoye. Ku tabbatar node ɗinku ya nuna tsayi sama da 3,543,405 kuma ya yi daidai da mai binciken tubalan bayanai.
- **“Tubalan bayanai masu sauri suna nufin ana samar da ƙarin ZEC.”** A'a. An rage ladan kowane tubalin bayanai zuwa kashi ɗaya bisa uku, don haka yawan bayarwa a kowace rana bai sauya ba.
- **“Ana ƙona kashi 60% na kudin sarrafa mu'amalar har abada.”** A'a. Ana cire su, sannan NSM ta sake bayar da su ga masu hakar ma'adinan daga baya; iyakar jimillar kuɗi ba ta sauya ba.
- **“Masu amfani da Sprout kaɗai abin ya shafa da sauyin v4.”** Duk wallet ko rubutun kwamfuta da har yanzu yake samar da mu'amalolin kuɗi na v4, har da na bayyane ga jama'a kaɗai da na Sapling, ya daina aiki. Mu'amalolin kuɗi na v4 da ke jiran kammalawa sun zama marasa inganci lokacin kunnawa, kuma sake sanya hannu kaɗai ba zai sa su inganta ba.
- **“Saitunan da aka ƙayyade da yawan tubalan bayanai za su ci gaba da aiki kamar dā.”** Yanzu duk abin da aka auna da yawan tubalan bayanai (tabbaci, ƙarewa, lokutan kullewa, ƙayyadaddun lokuta) yana tafiya sau uku da sauri a ainihin lokaci.

## Ma'anar kalmomi

| Kalma | Ma'ana a sauƙaƙe |
|---|---|
| Block target spacing | Matsakaicin lokacin da ake nufi tsakanin tubalan bayanai ta hanyar gyaran wahala: daƙiƙa 25 tun daga NU7 |
| Block subsidy | Sabon ZEC da aka samar a kowane tubalin bayanai, wanda ake rabawa tsakanin mai hakar ma'adinan da hanyoyin asusun ci gaba |
| Shielded action | Ɗaya daga cikin ayyukan kariya ta sirri a mu'amalar kuɗi (aikin Orchard ko Ironwood, ko abin shigarwa ko fitarwa na Sapling) |
| Network Sustainability Mechanism (NSM) | Dokokin da ke cire wani ɓangare na kudin sarrafa mu'amalar daga yawo, sannan su sake bayar da su ga masu hakar ma'adinan nan gaba |
| NSM Value Balance | Jimillar ZEC da aka cire daga yawo kuma ake jira a sake bayarwa |
| Version 4 transaction | Tsarin mu'amalar kuɗi na Sapling, wanda NU7 ya sa ya zama marar inganci; v5 da v6 har yanzu suna da inganci |
| Consensus branch ID | Lambar da ke gano wani rukuni na dokokin yarjejeniyar nodes; ana haɗa tabbacin dijital da ita, don haka mu'amalar kuɗi da aka sanya wa hannu bisa tsoffin dokoki ba ta da inganci bisa sababbi |

## Tambayoyi da amsoshi

**Yaushe aka kunna NU7?** A Mainnet, a tubalin bayanai na 3,543,405 ranar 6 ga Nuwamba, 2026 da ƙarfe 02:34 UTC. An kunna Testnet tun da wuri, a tubalin bayanai na 4,465,026 ranar 4 ga Oktoba, 2026.

**Shin ladan tubalin bayanai ya sauya?** Ga kowane tubalin bayanai, eh: 0.52083333 ZEC maimakon 1.5625 ZEC. Ga kowace rana, a'a: kusan 1,800 ZEC a kowane hali.

**Shin Sprout ZEC dina ya ɓace?** Ba za a iya motsa shi ba kuma, domin kashe Sprout yana buƙatar mu'amalolin kuɗi na v4, kuma yanzu ba su da inganci. Ku duba [Maido da Kuɗi](../using-zcash/recovering-funds) don sanin abin da hakan ke nufi a aikace.

**Ina buƙatar sabon wallet?** Kuna buƙatar sigar wallet mai tallafin NU7. Shafin ZecHub mai suna [Wallets](../using-zcash/wallets) ya nuna wallet da suka dace da NU7.

**Yaushe za a fara sake bayar da kudin sarrafa mu'amalar?** A Mainnet, daga tubalin bayanai na 8,939,664, ana hasashen hakan zai kasance kusan Fabrairu 2031 idan matsakaicin tazarar tubalan bayanai ya ci gaba da kasancewa daƙiƙa 25.

**Me ya sa NU7 ya tsallake sabon tsarin mu'amalar kuɗi?** Domin ya rage wa wallet da masu nazarin bayanai wahalar yin wani sauyi na biyu jim kaɗan bayan tsarin v6 na Ironwood, kuma ana ƙididdige rabon kudin sarrafa mu'amalar bisa kowane tubalin bayanai, don haka ba a buƙatar sabon filin bayanai a cikin mu'amalar kuɗi.

## Gwada fahimtarku

1. Me ya sa yawan bayar da ZEC a kowace rana ya kasance iri ɗaya bayan NU7?
2. Me ke faruwa da kashi 60% na kudin sarrafa mu'amalar da aka cire daga yawo?
3. Me ya sa ba za a iya kashe kuɗin Sprout ba bayan NU7?
4. Me ya sa node da ba a taɓa sabunta shi ba yake da haɗari musamman a wannan sabuntawa?

Amsoshi: (1) an rage ladan kowane tubalin bayanai zuwa kashi ɗaya bisa uku yayin da yawan tubalan bayanai ya ninka sau uku; (2) suna shiga Ma'aunin Darajar NSM, sannan a sake bayar da su ga masu hakar ma'adinan daga tubalin bayanai na 8,939,664; (3) kashe kuɗin Sprout yana samuwa ne kawai a tsarin v4, wanda NU7 ya sa ya zama marar inganci; (4) ZIP 259 ya yi watsi da dakatarwar atomatik, don haka tsohon node zai iya ci gaba da aiki a kan chain marar inganci.

### Bayanai masu amfani

[ZIP 259: Aiwatar da Sabunta Dokokin Network na NU7](https://zips.z.cash/zip-0259)

[ZIP 218: Tazarar da ake nufi tsakanin tubalan bayanai: daƙiƙa 25](https://zips.z.cash/zip-0218)

[ZIP 235: Cire kashi 60% na kudin sarrafa mu'amala daga yawo](https://zips.z.cash/zip-0235)

[ZIP 237: Tsarin Dorewar Network: Bayar da kuɗi tare da kiyaye rage ladan toshe da rabi](https://zips.z.cash/zip-0237)

[ZIP 2003: Hana mu'amalolin kuɗi na sigar 4](https://zips.z.cash/zip-2003)

[Zebra Bayanan sakin 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)

[Zcash Taron Al'umma: NU7 Jadawalin lokaci](https://forum.zcashcommunity.com/t/nu7-timeline/57655)

## Shafuka masu alaƙa

| Shafi | Dalilin alaƙarsa |
|---|---|
| [Ironwood](./Ironwood.md) | sabuntawar da ta gabace ta a jerin, wadda ta gabatar da mu'amalolin kuɗi na v6 |
| [Abin da Tubalan Bayanai na Daƙiƙa 25 Suke Sauyawa a Haƙiƙa](../research/what-25-second-blocks-actually-change) | cikakken bayani kan saurin tubalan bayanai |
| [Tsarin Dorewar Network](./Network_Sustainability_Mechanism.md) | yadda cire kudin sarrafa mu'amalar da sake bayarwarsu NU7 suka fara aiki, tare da ƙididdigar |
| [Sprout](./Sprout.md) | pool ɗin da aka yi ritaya NU7 |
| [Maido da Kuɗi](../using-zcash/recovering-funds) | abin da daskarar da Sprout ke nufi ga tsoffin kuɗi |
| [Mu'amalolin Kuɗi](../using-zcash/transactions) | ƙarewa da tabbaci bayan NU7 |

---

Jeri: fihirisar [Sabunta Dokokin Network](../start-here/network-upgrades) · Na baya: [Ironwood](../zcash-tech/ironwood)
