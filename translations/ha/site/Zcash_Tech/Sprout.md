<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara shafi"/>
</a>

# Sprout

> An ƙaddamar da Zcash a ranar 28 ga Oktoba, 2016, tare da pool mai kariya ta sirri na Sprout.

> **Gargaɗi:** An kunna NU7 a babban hanyar sadarwa a tsayin 3,543,405 a ranar 6 ga Nuwamba, 2026 (UTC; duba [ZIP 259](https://zips.z.cash/zip-0259)). Tun daga lokacin, ZEC da ke cikin pool na Sprout ba za a iya kashe su ba saboda mu'amalar kudi ta sigar 4 ba ta da inganci kuma (ZIP 2003). Don ƙarin bayani kan zaɓuɓɓukan dawo da kuɗi, karanta [Maido da kuɗi](../using-zcash/recovering-funds).

## A taƙaice

* An ƙaddamar da Sprout Zcash, kuma yana aiki tun daga tubalin farko a ranar 28 ga Oktoba, 2016.
* Ya ƙaddamar da mu'amalar kudi ta farko mai kariya ta sirri ta zk-SNARK da za a iya amfani da ita a aikace: bayanan mai aikawa, mai karɓa, da adadin kuɗi suna ɓoye, kuma hanyar sadarwa na iya tabbatar da mu'amalar kudi.
* An samo sigogin jama'arsa daga Taron, wato kafa ma'aunai da mutane shida suka yi, wanda ke nan cikin aminci idan ko mutum ɗaya ya lalata nasa ɓangaren sirri.
* Sprout shi ne tushe ga duk sabuntawa na gaba. ZIP 200 ya sanya dokokinsa a matsayin lambar reshen yarjejeniyar nodes 0.
* Tun bayan NU7, ZEC da suka rage a pool na Sprout ba za a iya kashe su ba. Ba a ƙone kuɗaɗen ba. Duba [Maido da kuɗi](/using-zcash/recovering-funds).

## Bayani na asali

Abin da za ku koya: Sprout shi ne inda Zcash ya fara, karo na farko da kuɗi mai sirri da za a iya tantancewa suka yi aiki a kan sarkar tubalan ta gaske.

Sprout shi ne ainihin ƙaddamar da hanyar sadarwar Zcash, ba wani [sabunta dokokin Zcash](../start-here/network-upgrades) da ya zo daga baya ba. Ya fara aiki a tubalin farko a ranar 28 ga Oktoba, 2016. Babu wani ZIP mai lamba da ke bayyana Sprout: tsarin ZIP ya fara daga baya tare da Overwinter, saboda haka ana bayyana Sprout ta takardar ƙayyadaddun ka'idojin Protocol ta asali ta Zcash da tsarin Zerocash da aka gina shi a kansa. [Electric Coin Company](../zcash-organizations/electric-coin-company) (wanda a lokacin ake kira Zerocoin Electric Coin Company), ƙarƙashin jagorancin Zooko Wilcox, ne suka gina shi kuma suka ƙaddamar da shi. Sprout ya gabatar da mu'amalar kudi ta farko mai kariya ta sirri ta zk-SNARK da ainihin pool mai kariya ta sirri, don mutane su iya aika ZEC tare da ɓoye mai aikawa, mai karɓa, da adadin kuɗi, alhali hanyar sadarwa na ci gaba da tabbatar da cewa jimillar ma'aunan kuɗin ta yi daidai. Sunan ya nuna wani ƙaramin chain mai tasowa wanda ƙungiyar ta sa ran zai girma.

Dalilin da ya sa wannan yake da muhimmanci. Kafin Sprout, duk sarkokin tubalan na jama'a suna nuna biyan kuɗinku ga kowa: kowa na iya ganin wanda ya biya wa wani da nawa. Sprout ita ce hanyar sadarwa ta farko da ke aiki a zahiri, ba tare da izini ba, wadda ta ɓoye waɗannan bayanai amma har yanzu tana tabbatar da cewa babu wanda ke yin zamba. Wannan yana da muhimmanci ga sirrin kuɗi na yau da kullum, irin wanda kuke tsammani daga kuɗin hannu ko bayanin asusun banki da babu wani da zai iya karantawa. Haka kuma, ya tabbatar da cewa sirri mai ƙarfi a kan blockchain na iya aiki a aikace, fiye da kasancewa a matsayin ƙira a takarda. Taron kafa amintattun ma'aunai da ya sa hakan ya yiwu ya zama abin koyi ga ayyukan cryptography na baya, kuma tsarin tabbatarwa mai jinkiri, mai cin ƙwaƙwalwa da aka ƙaddamar tare da Sprout shi ne ainihin abin da ya sa ƙungiyar ta gina Sapling bayan shekaru biyu.

### Pool na farko mai kariya ta sirri

Sprout ya ƙirƙiri nau'ikan adireshoshin karɓar kuɗi guda biyu. Adireshoshin karɓar kuɗi na bayyane (t-addresses) suna aiki kamar na Bitcoin, inda bayanai suke a bayyane a kundin bayanan jama'a. Adireshoshin karɓar kuɗi masu kariya ta sirri (z-addresses) suna aika kuɗi zuwa cikin Sprout [pool mai kariya ta sirri](../using-zcash/shielded-pools), inda mai aikawa, mai karɓa, da adadin kuɗi suke ɓoye. Dabarar ita ce [zk-SNARKs](../zcash-tech/zk-snarks), wato proofs na zero-knowledge da ke ba mu'amalar kudi damar nuna cewa tana da inganci, babu kashe kuɗi sau biyu, kuma jimillar ma'aunan kuɗin ta yi daidai, ba tare da bayyana ko ɗaya daga cikin bayanan ba. Sprout shi ne karo na farko da aka yi amfani da wannan a aikace a kan cryptocurrency mai aiki.

![Transparent transactions expose sender, receiver, and amount, while Sprout shielded transactions hide all three yet stay verifiable](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### Taron kafa ma'aunai

zk-SNARKs na Sprout yana buƙatar saitin sigogin jama'a, kuma samar da su cikin aminci yana buƙatar kafa su sau ɗaya ta hanyar wani tsari da ake kira Taron. Mahalarta shida a wurare daban-daban masu nisa sun samar da wani ɓangaren sirri kowannensu, wanda ake kira toxic waste. Idan wani ya sake haɗa dukkan ɓangarorin, zai iya ƙirƙirar ZEC daga babu komai. Ƙirar ta mayar da wannan haɗari zuwa wata ƙa'ida mai sauƙi: muddin aƙalla mahalarci ɗaya ya lalata nasa ɓangaren, ba za a iya sake gina cikakken sirrin ba, don haka ƙirƙirar kuɗin jabu ba zai yiwu ba. Mahalarta da aka ambata a bainar jama'a sun haɗa da Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh, Peter Todd, da Derek Hinch na NCC Group. Wani mahalarci ya zaɓi ya kasance ba a san sunansa ba.

![The Ceremony: six participants generate private shards, then destroy the toxic waste, leaving only the public Sprout parameters](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### Asali

Sprout shi ne tushe da kowane canji na gaba yake ginuwa a kansa. Lokacin da tsarin sabunta dokokin hanyar sadarwa ya zo tare da Overwinter, ya sanya dokokin asali a matsayin lambar reshen yarjejeniyar nodes 0, wadda ke nufin kawai cewa ba a yi wani sabuntawa ba tukuna. Duk abin da ya biyo baya (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6, da sauransu) yana kan chain ɗin da Sprout ya fara. An sanar da ƙaddamarwar a watan Agusta na 2016, tare da shirya tubalin farko a ranar 28 ga Oktoba; an gudanar da Taron a makonnin da suka gabata, kuma lokacin da aka riga aka saka a cikin tubalin farko ya nuna 28 ga Oktoba, 2016, da ƙarfe 07:56 UTC.

![Timeline from the August 2016 announcement through the parameter Ceremony to the October 28, 2016 Sprout launch](/content-images/sprout-timeline-348766352a.webp)

## Hoto / Misali

Sprout yana aiki kamar ofishin gidan waya na farko mai bangon gilashi. Kowa na iya kallon wasiƙu suna shiga da fita, kuma kowa na iya tabbatar da cewa an biya kuɗin hatimin kowace wasiƙa. Babu wanda zai iya karanta sunayen da ke kan ambulan ko ganin abin da ke ciki.

Taron yana kama da ƙirar hatimi ta musamman da aka raba gida shida, aka miƙa kowane ɓangare ga mutum a wani birni dabam. Kowanne mutum yana narkar da nasa ɓangaren bayan an gama aikin. Idan ko ɓangare guda ɗaya ya ɓace, babu wanda zai iya sake gina ƙirar ko buga hatimai na jabu.

## Kurakurai na yau da kullum

- **Kiran Sprout sabunta dokokin hanyar sadarwa.** Sprout ita ce ƙaddamarwar kanta. Ta fara aiki tun daga tubali na 0, don haka ba ta da tsayin kunna ta.
- **Neman wata lambar Sprout ZIP.** Tsarin ZIP ya fara daga baya tare da Overwinter. Ana bayyana Sprout a cikin takardar ƙayyadaddun ka'idojin Protocol ta Zcash da tsarin Zerocash.
- **Tunanin cewa dole ne ku amince da duk mahalarta shida na Taron.** Mahalarta guda ɗaya mai gaskiya da ta lalata nata ɓangaren ta isa ta tabbatar da cewa ba za a iya ƙirƙirar ZEC na jabu ba.
- **Zaton cewa wallet ɗinku yana amfani da pool na Sprout a yau.** Yawancin wallet suna amfani da sababbin pool masu kariya ta sirri tun daga Sapling.
- **Tsammanin cewa za ku iya fitar da ZEC daga Sprout bayan NU7.** Mu'amalar kudi ta sigar 4 ba ta da inganci kuma, don haka ba za a iya kashe kuɗin Sprout a hanyar sadarwar da ake amfani da ita yanzu ba.

## Ma'anar kalmomi

| Kalma | Ma'ana a sauƙaƙe |
|---|---|
| zk-SNARK | Wani proof na zero-knowledge da ke nuna cewa mu'amalar kudi tana da inganci ba tare da bayyana mai aikawa, mai karɓa, ko adadin kuɗi ba |
| Shielded pool | Bangaren sirri na Zcash inda ake ɓoye adadin kuɗi da masu mu'amala. Pool na Sprout shi ne na farko |
| z-address and t-address | z-address adireshi ne mai kariya ta sirri wanda ke ɓoye bayanai. t-address adireshi ne bayyane ga jama'a wanda ke nuna bayanai a kundin jama'a |
| The Ceremony | Tsarin kafa ma'aunai na 2016 da mahalarta da dama suka yi, wanda ya samar da sigogin jama'a na Sprout sannan ya zubar da toxic waste |
| Toxic waste | Ɓangarorin maɓallin sirri daga Taron da dole ne a lalata don kada a iya ƙirƙirar ZEC na jabu |
| Consensus branch id 0 | Sunan dokokin Sprout, wanda ke nufin tushe kafin kowane sabunta dokokin hanyar sadarwa |

## Tambayoyin da ake yawan yi

Shin Sprout yana sauya ZEC ko sirrin kudina a yau? A'a. Sprout tarihi ne, ƙaddamarwar da ta fara chain ɗin da ZEC ɗinku ke kai a kai. Kuɗaɗenku da sirrin kudinku a yau sun dogara da wallet da pool mai kariya ta sirri da kuke amfani da su yanzu, ba ga wani abu da kuke buƙatar yi game da Sprout ba.

Me ya sa babu lambar ZIP ta Sprout? Tsarin ZIP ya fara daga baya, tare da sabuntawar Overwinter. Sprout ita ce ainihin ƙaddamarwa, wadda aka bayyana a cikin takardar ƙayyadaddun ka'idojin Protocol ta Zcash da tsarin Zerocash da aka gina ta a kansa. ZIP 200 ya ambaci Sprout ne kawai daga baya, a matsayin lambar reshen yarjejeniyar nodes 0, tushen dokoki kafin kowane sabuntawa.

Shin sai na amince da mutane shida na Taron? An tsara tsarin ne ta yadda mutum ɗaya mai gaskiya a cikinsu ya isa. Kowannensu ya riƙe wani ɓangaren sirri, kuma muddin mahalarci guda ɗaya ya lalata nasa ɓangaren, ba za a iya sake gina cikakken sirrin ba, kuma babu wanda zai iya ƙirƙirar ZEC na jabu. An ambaci mahalarta biyar a bainar jama'a, ɗaya kuma ya kasance ba a san sunansa ba.

Shin pool na Sprout ne wallet ɗina ke amfani da shi yanzu? Wataƙila a'a. Sprout shi ne pool na farko mai kariya ta sirri, amma sabuntawa na baya kamar Sapling sun gabatar da ƙira mai sauri mai kariya ta sirri, kuma yawancin wallet suna amfani da sabbin pool a yau. Sprout har yanzu yana da muhimmanci domin aikin da ya tabbatar cewa mu'amalar kudi mai sirri da za a iya tantancewa na iya aiki a kan hanyar sadarwa ta gaske.

Me ya bambanta Sprout da Bitcoin? Bitcoin yana nuna kowane biyan kuɗi a kundin jama'a inda ake iya ganin adadin kuɗi da adireshoshin karɓar kuɗi. Sprout ya ƙara mu'amalar kudi masu kariya ta sirri da ke ɓoye mai aikawa, mai karɓa, da adadin kuɗi, alhali suna ba hanyar sadarwa damar tabbatar da ingancin mu'amalar kudi. Haka kuma ya ci gaba da kasancewa da adireshoshin karɓar kuɗi na bayyane, don haka salon biyu suna kan chain ɗaya.

## Gwada fahimtarku

Ana yawan kiran Sprout sabunta dokokin hanyar sadarwa mai tsayin kunnawa. Me ya sa hakan bai dace sosai ba?

<details>
<summary>Amsa</summary>

Sprout ita ce ainihin ƙaddamarwar Zcash, ba wani sabuntawa na baya ba. Ta fara aiki tun daga tubalin farko (tubali na 0) a ranar 28 ga Oktoba, 2016, don haka babu tsayin kunnawa da za a nuna. Tsarin sabunta dokokin hanyar sadarwa ya zo daga baya, ya kuma sanya dokokin Sprout a matsayin lambar reshen yarjejeniyar nodes 0, tushen dokoki kafin kowane sabuntawa.
</details>

### Albarkatu

[ZIP 200: Tsarin Sabunta Dokokin Hanyar Sadarwa](https://zips.z.cash/zip-0200)

[Sabunta dokokinZcash hanyar sadarwa](https://z.cash/upgrade/)

[Electric Coin Company: Ƙaddamarwar Zcash Sprout](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: Ƙirar Taron](https://electriccoin.co/blog/the-design-of-the-ceremony/)

### Duba kuma

[Pool masu kariya ta sirri](../using-zcash/shielded-pools)

[zk-SNARKs](../zcash-tech/zk-snarks)

[Zcash Sabunta dokokin hanyar sadarwa](../start-here/network-upgrades)

[Mene ne ZEC kuma Zcash](../start-here/what-is-zec-and-zcash)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

## Shafuka masu alaƙa

- [Overwinter](/zcash-tech/overwinter): sabuntawar dokokin hanyar sadarwa ta farko bayan Sprout.
- [Sapling](/zcash-tech/sapling): ƙirar da ta biyo bayan Sprout mai kariya ta sirri kuma take da sauri.
- [zk-SNARKs](/zcash-tech/zk-snarks): proofs ɗin da ke sa mu'amalar kudi ta Sprout ta kasance mai sirri kuma ana iya tantance ta.
- [Pool masu kariya ta sirri](/using-zcash/shielded-pools): yadda pool na Sprout ya bambanta da pool da ake amfani da su a yau.
- [NU7](/zcash-tech/nu7): sabuntawar da ta kawo ƙarshen kashe kuɗi daga pool na Sprout.
- [Maido da Kuɗi](/using-zcash/recovering-funds): bayani kan hanyoyin da za a bi game da tsoffin ma'aunan kuɗi.

---

Jeri: [Fihirisar Sabunta Dokokin Hanyar Sadarwa](../start-here/network-upgrades) · Na gaba: [Overwinter](../zcash-tech/overwinter)
