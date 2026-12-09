<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Ironwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ironwood

An fara amfani da Ironwood a Zcash mainnet a tubalin bayanai mai lamba 3,428,143 a ranar 28 ga Yuli, 2026 UTC, kuma yana aiki tun daga lokacin.

> **Sabuntawar yanzu.** Kayan aikin ƙaura na wallet suna ci gaba da canzawa, don haka ku bi jagorar wallet ɗinku.

Ironwood sabuntawar dokokin Zcash ce ta Zcash [sabunta dokokin Zcash](../start-here/network-upgrades) [network upgrade], wadda a hukumance take NU6.3, kuma ta ƙaddamar da sabon pool mai kariya ta sirri [shielded pool] mai suna iri ɗaya. [Pool mai kariya ta sirri](../using-zcash/shielded-pools) tarin kuɗi ne wanda adadinsu da masu su ke ɓoye ta amfani da [boye-boye na zero-knowledge](../zcash-tech/zk-snarks). Ironwood yana nan ne domin takaita da bincika kuskuren ingancin tabbatarwa da aka gano a cikin Orchard pool mai kariya ta sirri, da kuma bai wa al'umma hanya mafi ƙarfi ta tabbatar da cewa jimillar kuɗin ZEC gaskiya ce. An fayyace dokokin yarjejeniyar nodes ɗinsa a cikin [ZIP 258](https://zips.z.cash/zip-0258).

## A taƙaice

| | |
|---|---|
| **Fara aiki** | Tubalin bayanai na mainnet mai lamba 3,428,143, 28 ga Yuli, 2026 (UTC) |
| **Sunan hukuma** | NU6.3, wanda aka fayyace a cikin [ZIP 258](https://zips.z.cash/zip-0258) |
| **Sabon pool** | Ironwood, mai tsarin adireshin karɓar kuɗi iri ɗaya da na Orchard, don haka adireshoshin da ake da su za su iya tura kuɗi cikinsa |
| **Orchard** | Na kashe kuɗi kawai: ana iya fitar da ƙima daga cikinsa, amma ba za a iya shigar da sabuwar ƙima cikinsa ba |
| **Kimar kuɗi ta sirri** | Kimar kuɗi ta sirri ta Ironwood tana amfani da tsari da za a iya dawo da ita ta hanyar kwamfutocin quantum ([ZIP 2005](https://zips.z.cash/zip-2005)) |
| **Dalili** | An gano kuskuren tabbatar da inganci a cikin da'irar Orchard a ƙarshen Mayu 2026 (CVE-2026-54496), kuma an gyara shi a cikin NU6.2 |
| **Amfani da raunin** | Babu wata shaida da ke nuna cewa an taɓa amfani da shi, kuma jimillar wadatar ba ta canza ba |
| **Matsar da ƙima** | A hankali. Adadin da ya ƙetare daga Orchard zuwa Ironwood a bayyane yake ga jama'a |

## Dalilin da ya sa yake da muhimmanci

Da kuɗi bayyane ga jama'a (transparent) kamar Bitcoin, kowa zai iya tabbatar da cewa ba a ƙirƙiri tsabar kuɗi ta bogi ba ta hanyar karanta rajistar jama'a. Kuɗin da ke da kariyar sirri yana ɓoye adadin, don haka ba za ku iya ganinsa kawai ba. Maimakon haka, dole ne tsarin ɓoyewar bayanai da kansa ya tabbatar da cewa babu wanda zai iya ƙirƙirar kuɗi a ɓoye. Ironwood yana da muhimmanci domin an gano kuskure a wannan tabbaci a cikin pool na Orchard. Sabuntawar ta rufe wannan gibi, kuma ta bai wa kowa hanya ta tabbatar da cewa jimillar wadatar ZEC har yanzu ingantacciya ce.

Sabon shiga Zcash ne? Ku fara da [Menene ZEC da Zcash](../start-here/what-is-zec-and-zcash) da kuma [Rukunin ZEC masu kariya ta sirri](../using-zcash/shielded-pools), sannan ku dawo nan.

![Ironwood value migration flow: value leaves the Orchard pool, passes through the turnstile checkpoint, and enters the new Ironwood pool](/content-images/ironwood-flow-8af7a58b99.webp)

## Dalilin da ya sa ake buƙatar Ironwood

A ƙarshen Mayu 2026, mai binciken tsaro mai zaman kansa Taylor Hornby ya bayyana wani kuskuren tabbatar da inganci a cikin pool na Orchard mai kariya ta sirri cikin amana, a yayin binciken tsarin yarjejeniya don [Shielded Labs](../zcash-organizations/shielded-labs). A lokacin, Orchard shi ne sabon pool mai kariya ta sirri na Zcash, kuma matsalar tana cikin wani ɓangaren elliptic-curve na da'irar zero-knowledge, wadda ke amfani da tsarin tabbatarwa na [Halo](../zcash-tech/halo) 2.

1. Kuskuren tabbatar da inganci yana nufin cewa lissafin da ke tabbatar da ingancin mu'amalar kudi (transaction) bai bayar da cikakken tabbaci ba.
2. A ka'ida, maharin zai iya amfani da wannan matsalar wajen ƙirƙirar ƙima marar inganci a cikin pool na Orchard, ya kuma kashe kuɗin da ba nasa ba, ba tare da barin wata alama da node na yau da kullum zai gano ba.
3. Tsarin daidaita kudin shiga da fita na Zcash har yanzu yana iyakance yawan ƙimar da za ta iya fita daga Orchard, don haka ba za a iya ƙara jimillar wadatar ba, amma tsarin ɓoyewar bayanai na pool ɗin kansa bai ƙara tabbatar da cewa kowane tsabar kuɗi da ke ɓoye a cikinsa na gaske ne ba.

![The bug explained: a transaction puts in 5 ZEC, but the flawed proof still passes when 7 ZEC come out, creating 2 ZEC from nothing](/content-images/ironwood-bug-8f689d6f61.webp)

Lambobin da ke sama misali ne mai sauƙaƙa. Ainihin matsalar tana cikin wani takamaiman ɓangaren lissafin da'irar, ba ƙidayar tsabar kuɗi ta zahiri da ke shiga da fita ba. Abin da ya kamata a fahimta kawai shi ne cewa kuskuren tabbatar da inganci na iya sa a ƙirƙiri ƙima a cikin pool ba tare da an gano ta ba.

Abu mafi muhimmanci shi ne, babu wata shaida da ke nuna cewa an taɓa amfani da kuskuren, ko cewa ya yi tasiri ga kuɗin masu amfani, ko kuma cewa jimillar wadatar ZEC ta canza. An gano shi yayin binciken tsaro, kuma an gyara shi kafin a san an yi wata illa.

## Matakin da aka ɗauka

Al'ummar Zcash ta fitar da gyare-gyare a matakai, maimakon fitar da su gaba ɗaya.

![Ironwood response timeline: the Orchard bug is found in May 2026, the pool is paused in June 2026, the circuit is fixed in NU6.2, and Ironwood activated at block 3,428,143 on July 28, 2026](/content-images/ironwood-timeline-36243f0cd7.webp)

1. A ranar 2 ga Yuni, 2026, an dakatar na ɗan lokaci da mu'amalolin Orchard ta hanyar soft fork na gaggawa, yayin da ake shirya cikakken gyara.
2. A ranar 3 ga Yuni, hard fork na NU6.2 ya gyara da'irar Orchard da kanta, tare da rufe ainihin raunin tabbatar da inganci.
3. Sabuntawar NU6.3, Ironwood, ta ƙaddamar da sabon pool mai kariya ta sirri da kuma wurin duba jama'a, don a iya fitar da ƙima daga tsohon pool na Orchard tare da cikakken bincike.

![The fix in NU6.2: the corrected proof requires inputs to equal outputs, so a valid 5 ZEC output passes while an attempt to output 7 ZEC is rejected](/content-images/ironwood-fix-bb4f70ddc9.webp)

## Abin da pool na Ironwood yake yi

NU6.2 ya ƙarfafa da'irar Orchard ga duk sabbin mu'amaloli, amma ƙimar da aka ƙirƙira a ƙarƙashin tsoffin dokoki har yanzu tana cikin pool na Orchard. Ironwood ya samar wa wannan ƙimar sabon wurin da za ta koma, da kuma hanyar bincikar ta yayin da take motsawa.

Pool na Ironwood shi ne pool ɗin ƙimar da ke da kariyar sirri wanda NU6.3 ya ƙirƙira a tubalin bayanai mai lamba 3,428,143. An gina shi bisa da'irar da aka gyara, kuma yana amfani da tsarin Kimar kudi ta sirri da za a iya dawo da ita ta hanyar kwamfutocin quantum (matakin da aka ɗauka domin dacewa da canje-canje na gaba: idan kwamfutocin [quantum](../zcash-tech/post-quantum-security) suka taɓa karya tsarin elliptic-curve na yau, hakan zai bai wa network damar tabbatar da cewa Kimar kudi ta sirri da aka dawo da ita ta yi daidai da ta gaske, ba ta bogi ba. Wannan ba ya sa kashe kuɗi ya zama amintacce daga hare-haren quantum, kuma har yanzu ba a fayyace yadda za a gudanar da aikin dawo da kuɗin ba), wanda aka fayyace a cikin [ZIP 2005](https://zips.z.cash/zip-2005).

1. Bayan fara aiki, tsohon pool na Orchard zai zama na kashe kuɗi kawai, don haka ba za a iya shigar da sabuwar ƙima cikinsa ba.
2. Sabuwar ƙimar da aka ba kariyar sirri za ta shiga Ironwood a maimakon haka.
3. A cikin Ironwood, kariyar sirrin ZEC tana ci gaba da ɓoye mai aikawa, mai karɓa, da adadin kuɗi. Matsar da ZEC daga Orchard zuwa Ironwood yana bayyana adadin da aka matsar.

## Tsarin daidaita kudin shiga da fita

Babban ra'ayin da ke cikin Ironwood shi ne tsarin daidaita kudin shiga da fita, wani wurin binciken lissafi da kowane tsabar kuɗi dole ne ya ratsa yayin da yake motsawa daga tsohon pool na Orchard zuwa Ironwood.

> Tsarin daidaita kudin shiga da fita yana yi wa kuɗin da aka ɓoye abin da ƙofar gilashi ke yi wa ma'ajiyar banki. Har yanzu ba za ku iya ganin abin da ke ciki ba, amma za ku iya ƙidaya daidai abin da ya shiga da abin da ya fita.

1. Ana ƙirga kuɗin da ke fita daga Orchard a wurin tantancewa na jama'a kafin su shiga Ironwood.
2. Wannan yana ba kowa damar tantance yawan ZEC da ke ƙaura, yana ƙarfafa amincewa da ainihin adadin da ke yawo.
3. Idan da an ƙirƙiri wani ZEC na jabu ta hanyar kuskuren da ya gabata, wannan lissafin ƙaura ne inda hakan zai bayyana.

Tsarin daidaita kudin shiga da fita ba sabon abu ba ne ga Zcash. Network ɗin ya taɓa amfani da shi a kan iyakokin pools na Sprout, Sapling da Orchard, don a iya bincikar ƙimar da ke motsawa tsakanin pools kuma babu pool da zai iya fitar da ƙima fiye da wadda ta shiga cikinsa ta hanyar da ta dace.

Dokokin yarjejeniyar nodes kuma suna buƙatar ma'aunin ƙimar Orchard kada ya taɓa zama ƙasa da sifili, kuma wannan ne ke hana sabuwar ƙima shiga cikinsa.

## Abin da masu amfani za su yi

Wallet da manhajar node suna sarrafa yawancin wannan kai tsaye, amma matakin da za a ɗauka a aikace yana da sauƙi: a hankali, ku matsar da kuɗaɗen da ke da kariyar sirri daga tsohon pool na Orchard ta tsarin daidaita kudin shiga da fita zuwa pool na Ironwood. Kowane motsi yana nuna adadinsa a kan sarkar tubalan. Wasu wallet, kamar Cake Wallet, suna raba ma'aunin kuɗi zuwa adadi zagaye-zagaye, sannan su shimfiɗa motsin a kan lokaci domin ya yi wuya a danganta su da juna. Ku bi jagorar mai samar da wallet ɗinku, kuma ku tabbatar manhajarku tana kan sigar da ake tallafawa.

## Ƙamus

| Kalma | Ma'anarta a sauƙaƙe |
|---|---|
| Pool mai kariya ta sirri | Tarin kuɗaɗen da tsarin ɓoyewar zero-knowledge ke ɓoye adadinsu da masu su |
| Kuskuren tabbatar da inganci | Matsalar da ke sa mu'amalar kudi marar inganci ta wuce binciken proof kamar dai tana da inganci |
| Tsarin daidaita kudin shiga da fita | Wurin binciken jama'a da ke ƙidaya ƙimar da ke motsawa tsakanin pools, don a iya bincikar wadatar |
| Na kashe kuɗi kawai | Pool da za ku iya kashe kuɗi daga cikinsa, amma ba za ku iya ƙara sabuwar ƙima cikinsa ba |
| Sabunta dokokin Zcash (NU) | Canji da aka tsara tare ga dokokin yarjejeniyar nodes na Zcash, wanda ke fara aiki a wani takamaiman tsayin tubalin bayanai |
| Kimar kudi ta sirri da za a iya dawo da ita ta hanyar kwamfutocin quantum | Tsarin Kimar kudi ta sirri da zai ba network damar bincika daga baya ko kuɗin da aka dawo da su sun yi daidai da na gaske idan kwamfutocin quantum suka karya tsarin ɓoyewar bayanai na yau. Har yanzu ba a fayyace yadda za a gudanar da aikin dawo da kuɗin ba |

## Tambayoyin da ake yawan yi

<FaqItem q="Shin an shafi ZEC na?">

A'a. Babu wata shaida da ke nuna cewa an taɓa amfani da kuskuren, ba a sami tasiri ga kuɗin masu amfani ba, kuma jimillar wadatar ba ta canza ba.

</FaqItem>

<FaqItem q="Shin akwai abin da ya kamata in yi?">

Ku tabbatar wallet da manhajar node ɗinku suna kan sigar da ake tallafawa. Kashe kuɗin Orchard yana matsar da su zuwa Ironwood, kuma adadin da ya ƙetare a bayyane yake ga jama'a. Wasu wallet suna ba da zaɓin ƙaura da ke aika da adadi na yau da kullum a kan lokaci, don ya yi wuya a danganta ma'aunin kuɗinku da ku. Ku bi jagorar mai samar da wallet ɗinku.

</FaqItem>

<FaqItem q="Zan iya barin ZEC na a cikin Orchard?">

Kuɗin da ke cikin Orchard naku ne kuma za ku iya fitar da su ta hanyar kashewa, amma ba za a iya shigar da sabuwar ƙima cikinsa ba. Majiyoyin da aka bincika don wannan shafi ba su ambaci wa'adin ƙaura ba, don haka ku duba jagorar wallet ɗinku.

</FaqItem>

<FaqItem q="Shin Zcash har yanzu yana da sirrin kudi?">

I, biyan kuɗi a cikin Ironwood yana ɓoye mai aikawa, mai karɓa, da adadin kuɗi, kamar yadda biyan kuɗi na Orchard ya yi. Adadin da ke motsawa tsakanin pools, kamar daga Orchard zuwa Ironwood, a bayyane yake ga jama'a. Wannan sabuntawar tana da nasaba da ingancin wadatar kuɗi.

</FaqItem>

<FaqItem q="An taɓa amfani da kuskuren?">

Babu wata shaida da ke nuna an yi amfani da shi. An gano shi yayin binciken tsaro, an bayyana shi cikin amana, kuma an gyara shi kafin a san an yi wata illa.

</FaqItem>

<FaqItem q="Me zai faru da tsohon pool na Orchard?">

Zai zama na kashe kuɗi kawai. Ba za a iya shigar da sabuwar ƙima cikinsa ba, kuma za a matsar da ƙimar da ta riga ta cikinsa zuwa Ironwood ta tsarin daidaita kudin shiga da fita, inda za a binciki ƙaurar a bainar jama'a.

</FaqItem>

## Gwada fahimtarku

**Idan an ɓoye ZEC a cikin pools masu kariya ta sirri, ta yaya kowa zai tabbatar da cewa kuskuren Orchard bai ƙara jimillar wadatar a ɓoye ba?**

Ta hanyar tsarin daidaita kudin shiga da fita. Ana ƙidaya kowane tsabar kuɗi da ke fita daga tsohon pool na Orchard a wurin binciken jama'a yayin da yake shiga Ironwood. Idan aka yi ƙoƙarin fitar da ƙima fiye da wadda ta shiga ta hanyar da ta dace, lissafin ba zai daidaita ba, don haka duk wata tsabar kuɗi ta bogi da kuskuren zai iya ƙirƙirawa za ta bayyana a wannan ƙofar.

## Bayanai

- [ZIP 258: Ƙaddamar da Sabunta Dokokin NU6.3](https://zips.z.cash/zip-0258)
- [ZIP 257: Ƙaddamar da Matakan Rage Tasirin Rauni na Wucin Gadi na Orchard da Sabunta Dokokin NU6.2](https://zips.z.cash/zip-0257)
- [ZIP 2005: IronwoodƘarfin Dawo da Kuɗin Quantum](https://zips.z.cash/zip-2005)
- [Takardun bayani na Ironwood](https://zcash.github.io/ironwood/)
- [ZIP 229: Tsarin Mu'amalar Kudi na Siga ta 6](https://zips.z.cash/zip-0229)
- [Ironwood: Wani Sabon Pool Mai Kariya ta Sirri don Zcash](https://zodl.com/ironwood-a-new-shielded-pool-for-zcash/)

## Duba kuma

- [Sabunta Dokokin Zcash](../start-here/network-upgrades)
- [Rukunin ZEC masu kariya ta sirri](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Tsaro Bayan Zamanin Quantum](../zcash-tech/post-quantum-security)
- [Shielded Labs](../zcash-organizations/shielded-labs)
- [Menene ZEC da Zcash](../start-here/what-is-zec-and-zcash)

---

Jerin: [Fihirisar Sabunta Dokokin](../start-here/network-upgrades) · Na baya: [NU6.2](../zcash-tech/nu6-2) · Na gaba: [NU7](../zcash-tech/nu7)
