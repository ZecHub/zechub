<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Ironwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Ironwood

> An kunna Ironwood a Zcash mainnet a tubalin bayanai na 3,428,143 a ranar 28 ga Yuli, 2026 UTC, kuma yana aiki tun daga lokacin.

Abin da za ku koya: abin da Ironwood ke sauyawa, dalilin da ya sa kwaro a kuɗin da ke ɓoye yake da tsanani, da yadda tsarin daidaita kudin shiga da fita ke ba kowa damar tabbatar da cewa ba a ƙirƙiri ZEC na bogi ba.

Ironwood sabuwar Zcash [sabunta dokokin Zcash](../start-here/network-upgrades) ce, wadda aka tsara a hukumance a NU6.3, kuma tana gabatar da sabon pool mai kariya ta sirri mai suna iri ɗaya. [Mai kariya ta sirri](../using-zcash/shielded-pools) pool shi ne tarin kuɗaɗen da adadinsu da masu su ke ɓoye ta amfani da [zero-knowledge](../zcash-tech/zk-snarks). An ƙirƙiri Ironwood ne don ɗauke da kuma tantance kwaron tabbatar da inganci da aka gano a cikin Orchard pool mai kariya ta sirri, da kuma bai wa al'umma hanya mafi ƙarfi ta tabbatar da cewa jimillar kuɗin ZEC ta dace. An fayyace dokokin yarjejeniyar nodes ɗinta a cikin [ZIP 258](https://zips.z.cash/zip-0258).

Dalilin da ya sa wannan yake da muhimmanci. Idan kuɗi bayyane ga jama'a ne kamar na Bitcoin, kowa na iya duba littafin bayanan jama'a don tabbatar da cewa ba a ƙirƙiri tsabar kuɗi na bogi ba. Kuɗin da ke da kariya ta sirri yana ɓoye adadinsa, saboda haka ba za ku iya gani kawai ku tabbatar ba. Maimakon haka, dole ne tsarin cryptography ɗin kansa ya tabbatar da cewa babu wanda zai iya ƙirƙirar kuɗi a ɓoye. Ironwood yana da muhimmanci domin an gano kwaro a wannan tabbacin ga Orchard pool. Sabuntawar ta rufe wannan gibi kuma ta bai wa kowa hanya don tabbatar da cewa jimillar kuɗin ZEC har yanzu ta dace.

Sabon shiga Zcash ne? Ku fara da [Menene ZEC da Zcash](../start-here/what-is-zec-and-zcash) da kuma [Rukunin ZEC masu kariya ta sirri](../using-zcash/shielded-pools), sannan ku dawo nan.

![Ironwood value migration flow: value leaves the Orchard pool, passes through the turnstile checkpoint, and enters the new Ironwood pool](/content-images/ironwood-flow-8af7a58b99.webp)

## Dalilin da ya sa ake buƙatar Ironwood

A ƙarshen Mayu 2026, mai binciken tsaro mai zaman kansa Taylor Hornby ya sanar da gano kwaron tabbatar da inganci a cikin pool mai kariya ta sirri na Orchard, cikin gaskiya, yayin gudanar da binciken tsarin don [Shielded Labs](../zcash-organizations/shielded-labs). A lokacin, Orchard shi ne sabon pool mai kariya ta sirri na Zcash, kuma matsalar tana cikin wani ɓangare na elliptic curve na da'irar zero-knowledge ɗinsa, wadda ke amfani da tsarin tabbatarwa na [Halo](../zcash-tech/halo) 2.

1. Kwaron tabbatar da inganci yana nufin lissafin da ke tabbatar da ingancin mu'amalar kudi bai bayar da cikakken tabbaci ba.
2. A ka'ida, maharin zai iya amfani da wannan matsala don ƙirƙirar ƙima ta bogi a cikin Orchard pool, sannan ya kashe kuɗaɗen da ba nasa ba da gaske, ba tare da barin wata alama da node na yau da kullum zai gano ba.
3. Tsarin daidaita kudin shiga da fita na Zcash har yanzu ya iyakance yawan ƙimar da za ta iya fita daga Orchard, don haka jimillar kuɗin ba za ta ƙaru ba. Amma cryptography ɗin pool ɗin ba ya tabbatar da cewa kowane kuɗin da ke ɓoye a cikinsa na gaske ne.

![The bug explained: a transaction puts in 5 ZEC, but the flawed proof still passes when 7 ZEC come out, creating 2 ZEC from nothing](/content-images/ironwood-bug-8f689d6f61.webp)

Lambobin da ke sama misali ne mai sauƙaƙa al'amarin. Ainihin matsalar tana cikin wani takamaiman ɓangaren lissafin da'irar, ba wai ƙidayar tsabar kuɗin da ke shiga da fita kai tsaye ba. Abin da ya kamata ku fahimta kawai shi ne, kwaron tabbatar da inganci na iya sa a ƙirƙiri ƙima a cikin pool ba tare da an gano ba.

Abu mai muhimmanci shi ne, babu wata shaida cewa an taɓa amfani da wannan kwaro, babu shaida cewa an shafi kuɗin masu amfani, kuma babu shaida cewa jimillar kuɗin ZEC ta sauya. An gano shi ne ta hanyar binciken tsaro, kuma an gyara shi kafin a san cewa ya jawo wata illa.

## Matakan da aka ɗauka

Al'ummar Zcash ta fitar da gyare-gyare a matakai maimakon lokaci guda.

![Ironwood response timeline: the Orchard bug is found in May 2026, the pool is paused in June 2026, the circuit is fixed in NU6.2, and Ironwood activated at block 3,428,143 on July 28, 2026](/content-images/ironwood-timeline-36243f0cd7.webp)

1. A farkon Yuni 2026, an ɗauki matakin wucin gadi na kashe pool na Orchard yayin da ake shirya cikakken gyara.
2. Sabuntawar NU6.2 ta gyara da'irar Orchard kanta, ta kuma rufe tushen raunin tabbatar da inganci.
3. Sabuntawar NU6.3, Ironwood, tana gabatar da sabon pool mai kariya ta sirri da kuma wurin bincike na jama'a domin a iya fitar da ƙima daga tsohon pool na Orchard tare da cikakken bincike.

![The fix in NU6.2: the corrected proof requires inputs to equal outputs, so a valid 5 ZEC output passes while an attempt to output 7 ZEC is rejected](/content-images/ironwood-fix-bb4f70ddc9.webp)

## Abin da pool na Ironwood yake yi

NU6.2 ta tabbatar da tsaron da'irar Orchard ga duk sabbin mu'amaloli, amma ƙimar da aka ƙirƙira bisa tsoffin dokoki har yanzu tana cikin pool na Orchard. Ironwood ta samar wa wannan ƙimar sabon wurin zuwa, da kuma hanyar tantance ta yayin da take motsi.

Pool na Ironwood shi ne pool na ƙima mai kariya ta sirri da NU6.3 ta ƙirƙira a tubalin bayanai na 3,428,143. An gina shi bisa da'irar da aka gyara, kuma yana amfani da tsarin Kimar kudi ta sirri da za a iya farfaɗowa ta kwamfuta mai ƙididdigar quantum (tsarin da ke ba da damar dawo da kuɗi idan [quantum computers](../zcash-tech/post-quantum-security) suka taɓa karya cryptography na yau), wanda aka fayyace a cikin [ZIP 2005](https://zips.z.cash/zip-2005).

1. Bayan kunna shi, pool na Orchard zai zama na kashe kuɗi kawai, don haka ba za a ƙara shigar da sabuwar ƙima cikinsa ba.
2. Sabuwar ƙima mai kariya ta sirri za ta shiga Ironwood maimakon haka.
3. A cikin Ironwood, ZEC masu kariya ta sirri suna kiyaye sirrin da ke ɓoye mai aikawa, mai karɓa, da adadin kuɗi. Motsa ZEC daga Orchard zuwa Ironwood yana nuna adadin da aka motsa.

## Tsarin daidaita kudin shiga da fita

Babban ra'ayi a cikin Ironwood shi ne tsarin daidaita kudin shiga da fita, wurin binciken lissafi da kowane tsabar kuɗi dole ne ya ratsa yayin motsi daga tsohon pool na Orchard zuwa Ironwood.

> Tsarin daidaita kudin shiga da fita yana yi wa kuɗin da ke ɓoye abin da ƙofar gilashi ke yi wa rumbun ajiyar kuɗi. Har yanzu ba za ku iya ganin abin da ke ciki ba, amma za ku iya ƙidaya ainihin abin da ya shiga da abin da ya fita.

1. Ana ƙidaya kuɗaɗen da suka fita daga Orchard a wurin tantancewa na jama'a kafin su shiga Ironwood.
2. Wannan yana bai wa kowa damar tantance yawan ZEC da aka ƙaura, yana ƙarfafa amincewa da ainihin yawan kuɗin da ke yawo.
3. Idan an ƙirƙiri wani ZEC na bogi ta hanyar kwaron da ya gabata, lissafin wannan ƙaura ne zai nuna shi.

Tsarin daidaita kudin shiga da fita ba sabon abu ba ne ga Zcash. Cibiyar sadarwar ta taɓa amfani da shi a baya, a iyakokin pool na Sprout, Sapling, da Orchard, domin a iya tantance ƙimar da ke motsi tsakanin pool kuma kada wani pool ya fitar da fiye da abin da ya shiga bisa ƙa'ida.

Dokokin yarjejeniyar nodes suna kiyaye kowane pool na ƙima, har da Ironwood, a cikin iyakar kuɗin da cibiyar sadarwar ta amince da ita, don haka ma'aunin pool ba zai taɓa zama ƙasa da sifili ba.

## Abin da masu amfani za su yi

Wallet da manhajar node za su gudanar da yawancin wannan ta atomatik, amma sauyin da ya shafi amfani a bayyane yake: a hankali, ku matsar da kuɗaɗenku masu kariya ta sirri daga tsohon pool na Orchard ta tsarin daidaita kudin shiga da fita zuwa pool na Ironwood. Kowace motsi tana nuna adadinta a kan sarkar tubalan, don haka wallet da ke bin [ZIP 318](https://zips.z.cash/zip-0318) za su raba shi zuwa daidaitattun adadi su aika su a tsawon lokaci. Ku bi umarnin mai samar da wallet ɗinku, kuma ku tabbatar da cewa manhajarku tana kan sigar da ake tallafawa.

## Ma'anar kalmomi

| Kalma | Ma'ana a sauƙaƙe |
|---|---|
| Pool mai kariya ta sirri | Tarin kuɗaɗen da zero-knowledge cryptography ke ɓoye adadinsu da masu su |
| Kwaron tabbatar da inganci | Matsala da ke sa mu'amalar kudi mara inganci ta tsallake binciken proof kamar tana da inganci |
| Tsarin daidaita kudin shiga da fita | Wurin bincike na jama'a da ke ƙidaya ƙimar da ke motsi tsakanin pool domin a iya tantance yawan kuɗin |
| Na kashe kuɗi kawai | Pool da za ku iya kashe kuɗi daga ciki, amma ba za ku iya ƙara sabuwar ƙima cikinsa ba |
| Sabunta dokokin Zcash (NU) | Sauyin da aka tsara tare, ga dokokin yarjejeniyar nodes na Zcash, wanda ake kunnawa a takamaiman tsayin tubalin bayanai |
| Kimar kudi ta sirri da za a iya farfaɗowa ta kwamfuta mai ƙididdigar quantum | Tsarin Kimar kudi ta sirri da aka ƙera domin a iya dawo da kuɗi idan kwamfutocin quantum suka taɓa karya cryptography na yau |

## Tambayoyin da ake yawan yi

An shafi wallet ZEC nawa? A'a. Babu wata shaida cewa an taɓa amfani da kwaron, ba a shafi kuɗin masu amfani ba, kuma jimillar kuɗin ba ta sauya ba.

Akwai wani abu da nake buƙatar yi? Ku tabbatar da cewa wallet da manhajar node ɗinku suna kan sigar da ake tallafawa. Kashe kuɗin Orchard yana motsa su zuwa Ironwood, kuma adadin da ya ketare yana bayyane ga jama'a. Wasu wallet suna ba da hanyar ƙaura da ke aika daidaitattun adadi a tsawon lokaci, don haka zai fi wahala a danganta ma'aunin ku da ku. Ku bi umarnin mai samar da wallet ɗinku.

Shin Zcash har yanzu yana da sirrin kudi? Eh. Biyan kuɗi a cikin Ironwood yana ɓoye mai aikawa, mai karɓa, da adadin kuɗi, kamar yadda biyan kuɗin Orchard yake yi. Adadin da ke motsi tsakanin pool, kamar daga Orchard zuwa Ironwood, yana bayyane ga jama'a. Wannan sabuntawa tana kula da ingancin jimillar kuɗin.

An taɓa amfani da kwaron? Babu wata shaida cewa an yi hakan. An gano shi ta hanyar binciken tsaro, aka sanar da shi cikin gaskiya, kuma aka gyara shi kafin a san cewa ya jawo wata illa.

Me zai faru da tsohon pool na Orchard? Zai zama na kashe kuɗi kawai. Ba za a ƙara shigar da sabuwar ƙima cikinsa ba, kuma za a matsar da ƙimar da take cikinsa zuwa Ironwood ta tsarin daidaita kudin shiga da fita, inda za a tantance ƙaurar a bainar jama'a.

## Gwada fahimtarku

Idan an ɓoye ZEC da ke cikin pool masu kariya ta sirri, ta yaya kowa zai iya tabbatar da cewa kwaron Orchard bai ƙara jimillar kuɗin a ɓoye ba?

<details>
<summary>Amsa</summary>

Ta tsarin daidaita kudin shiga da fita. Ana ƙidaya kowane tsabar kuɗi da ya fita daga tsohon pool na Orchard a wurin bincike na jama'a yayin da yake shiga Ironwood. Idan ƙimar da ke son fita ta fi wadda ta shiga bisa ƙa'ida, lissafin ba zai daidaita ba, don haka duk wani kuɗin bogi da kwaron zai iya ƙirƙirawa zai bayyana a wannan wurin.

</details>

### Ƙarin bayani

[ZIP 258: Aiwatar da Sabuntawar Dokokin Cibiyar Sadarwar NU6.3](https://zips.z.cash/zip-0258)

[ZIP 257: Aiwatar da Matakin Wucin Gadi na Rage Rauni da Sabuntawar Dokokin Cibiyar Sadarwar Orchard NU6.2](https://zips.z.cash/zip-0257)

[ZIP 2005: Ironwood Farfaɗowar Kudi Bayan Zuwan Kwamfutocin Quantum](https://zips.z.cash/zip-2005)

[ZIP 229: Tsarin Mu'amalar Kudi na Sigar 6](https://zips.z.cash/zip-0229)

[ZIP 318: Ƙaura daga Orchard zuwa Ironwood](https://zips.z.cash/zip-0318)

[Ironwood: Sabon Pool Mai Kariya ta Sirri na Zcash](https://zodl.com/ironwood-a-new-shielded-pool-for-zcash/)

### Duba kuma

[Zcash Sabunta Dokokin Cibiyar Sadarwa](../start-here/network-upgrades)

[Rukunin ZEC masu kariya ta sirri](../using-zcash/shielded-pools)

[Halo](../zcash-tech/halo)

[zk-SNARKs](../zcash-tech/zk-snarks)

[Tsaron Bayan Zamanin Kwamfutocin Quantum](../zcash-tech/post-quantum-security)

[Shielded Labs](../zcash-organizations/shielded-labs)

[Menene ZEC da Zcash](../start-here/what-is-zec-and-zcash)

---

Jeri: [Fihirisar Sabunta Dokokin Cibiyar Sadarwa](../start-here/network-upgrades) · Na baya: [NU6.2](../zcash-tech/nu6-2) · Na gaba: [NU7](../zcash-tech/nu7)
