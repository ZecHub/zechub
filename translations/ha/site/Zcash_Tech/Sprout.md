<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Sprout

> An ƙaddamar da Zcash a ranar 28 ga Oktoba, 2016, tare da pool mai kariya ta sirri na Sprout.

> **Gargaɗi:** An kunna NU7 a mainnet a tsayin tubali 3,543,405 a ranar 6 ga Nuwamba, 2026 (UTC; duba [ZIP 259](https://zips.z.cash/zip-0259)). Tun daga lokacin, ZEC da ya rage a cikin pool na Sprout ba za a iya kashewa ba saboda mu'amalar kudi ta sigar 4 ba ta da inganci kuma (ZIP 2003). Don ƙarin bayani kan hanyoyin dawo da kuɗi, karanta [Maido da kuɗi](/using-zcash/recovering-funds).

## A taƙaice

* Sprout ta ƙaddamar da Zcash, wadda take aiki tun tubalin bayanai na farko a ranar 28 ga Oktoba, 2016.
* Ta fitar da mu'amalolin kudi na farko masu kariya ta sirri (shielded) masu amfani da zk-SNARK: ana ɓoye mai aikawa, mai karɓa da adadin kuɗi, kuma cibiyar sadarwa za ta iya tabbatar da mu'amalar kudin.
* Ma'aunanta na jama'a sun samo asali ne daga Taron, wani tsarin kafa ma'aunai na mutane 6 da ke nan lafiya muddin ko da mutum 1 daga cikin mahalarta ya lalata ɓangaren sirrinsa.
* Sprout shi ne ma'aunin tushe ga duk sabuntawa na gaba. ZIP 200 yana sanya wa dokokinsa lambar reshen yarjejeniyar nodes 0.
* Tun daga NU7, ZEC da aka bari a cikin pool na Sprout ba za a iya kashe su ba. Ba a ƙona kuɗaɗen ba. Duba [Maido da kuɗaɗe](/using-zcash/recovering-funds).

## Babban Bayani

Abin da za ku koya: Sprout ita ce inda Zcash ya fara, kuma ita ce ta farko da kuɗi masu sirri, amma za a iya tantance ingancinsu, suka yi aiki a kan sarkar tubalan kai tsaye.

Sprout shi ne ƙaddamarwar asali ta hanyar sadarwar Zcash, ba wata sabuntawar dokokin Zcash ta baya ba ta hanyar sadarwar[](/start-here/network-upgrades). Ta fara aiki a tubalin bayanai na farko a ranar 28 ga Oktoba, 2016. Babu wata ZIP mai lamba da ta ayyana Sprout: tsarin ZIP ya fara daga baya da Overwinter, saboda haka ana bayyana Sprout bisa ga Ƙayyadaddun Ka'idojin Zcash na asali da ginin Zerocash da aka yi amfani da shi wajen gina ta. [Electric Coin Company](/zcash-organizations/electric-coin-company) (wanda a lokacin ake kira Zerocoin Electric Coin Company), ƙarƙashin jagorancin Zooko Wilcox, ne suka gina ta kuma suka fitar da ita. Sprout ya gabatar da mu'amalar kudin da aka fara aiwatarwa a aikace ta farko mai kariya ta sirri zk-SNARK da kuma rukunin pool na asali mai kariya ta sirri, don mutane su iya aika ZEC yayin da aka ɓoye mai aikawa, mai karɓa da adadin kuɗin, amma cibiyar sadarwar har yanzu tana tabbatar da cewa jimillar ma'aunan ta yi daidai. Sunan ya nuna chain matashi mai tasowa wanda ƙungiyar ke sa ran zai bunƙasa.

Dalilin da ya sa wannan yake da muhimmanci. Kafin Sprout, dukkan sarkokin tubalan na jama'a suna nuna biyan kuɗinku ga kowa: kowa zai iya ganin wanda ya biya wa wani da kuma adadin kuɗin. Sprout ita ce hanyar sadarwa ta farko mai aiki, ba tare da izini ba, da ta ɓoye waɗannan bayanai, amma har yanzu ta tabbatar da cewa babu wanda ke zamba. Wannan yana da muhimmanci ga sirrin kudi (privacy) na yau da kullum, irin wanda kuke tsammani daga kuɗin hannu ko takardar bayanan banki da babu wani da zai iya karantawa. Haka kuma, ta tabbatar da cewa ana iya amfani da sirrin kudi mai ƙarfi a kan blockchain a aikace, ba wai a matsayin zane kawai ba. Taron kafa amintattun ma'aunai da ya sa hakan ya yiwu ya zama abin koyi ga ayyukan cryptography na gaba, kuma tsarin tabbatarwa mai jinkiri, mai buƙatar ƙwaƙwalwa da Sprout ta zo da shi ne ya sa ƙungiyar ta gina Sapling bayan shekaru biyu.

### Pool na farko mai kariya ta sirri

Sprout ta ƙirƙiri nau'ikan adireshoshin karbar kudi biyu. Adireshoshin karbar kudi na bayyane (t-addresses) suna aiki kamar na Bitcoin, inda bayanai ke bayyane a kundin bayanan jama'a. Adireshoshin karbar kudi masu kariya ta sirri (z-addresses) suna aika kuɗi zuwa cikin Sprout [pool mai kariya ta sirri](/using-zcash/shielded-pools), inda ake ɓoye mai aikawa, mai karɓa da adadin kuɗi. Sirrin yana cikin [zk-SNARKs](/zcash-tech/zk-snarks), wato proofs na zero-knowledge da ke ba mu'amalar kudi damar nuna cewa tana da inganci, babu kashe kuɗi sau biyu, kuma ma'aunai sun yi daidai, ba tare da bayyana ko ɗaya daga cikin bayanan ba. Sprout ita ce ta farko da aka yi amfani da wannan a cikin ainihin aiki a kan cryptocurrency mai aiki.

![Transparent transactions expose sender, receiver, and amount, while Sprout shielded transactions hide all three yet stay verifiable](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### Taron

zk-SNARKs da ke cikin Sprout na buƙatar jerin sigogin jama'a, kuma samar da su cikin aminci ya buƙaci wani tsari na lokaci ɗaya da ake kira Taron. Mahalarta shida, a wurare daban-daban masu nisa, kowannensu ya samar da wani ɓangaren sirri da ake kira tarkacen guba. Idan wani ya sake haɗa dukkan ɓangarorin, zai iya ƙirƙirar ZEC daga babu komai. Tsarin ya mayar da wannan haɗari zuwa ƙa'ida mai sauƙi: muddin aƙalla mahalarta ɗaya ya lalata nasa ɓangaren, ba za a iya sake gina cikakken sirrin ba, don haka ba zai yiwu a ƙirƙiri kuɗin bogi ba. Mahalarta da aka bayyana sunayensu a bainar jama'a sun haɗa da Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh, Peter Todd, da Derek Hinch na NCC Group. Wani mahalarta ya zaɓi ya kasance ba a bayyana sunansa ba.

![The Ceremony: six participants generate private shards, then destroy the toxic waste, leaving only the public Sprout parameters](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### Asali

Sprout ita ce tushen da aka gina dukkan sauye-sauyen baya a kai. Lokacin da tsarin sabunta dokokin hanyar sadarwa ya zo tare da Overwinter, ya sanya dokokin asali a matsayin consensus branch ID 0, wanda ke nufin kawai cewa ba a yi wani sabuntawa ba tukuna. Duk abin da ya biyo baya (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6, da sauransu) yana kan chain ɗin da Sprout ta fara. An sanar da ƙaddamarwar a watan Agusta, 2016, inda aka tsara tubalin farko don ranar 28 ga Oktoba; an gudanar da Taron a cikin makonnin da suka gabata, kuma tambarin lokaci da aka saka kai tsaye a cikin tubalin farko ya nuna 28 ga Oktoba, 2016, da ƙarfe 07:56 UTC.

![Timeline from the August 2016 announcement through the parameter Ceremony to the October 28, 2016 Sprout launch](/content-images/sprout-timeline-348766352a.webp)

## Kwatanci / Misali

Sprout tana kama da gidan waya na farko mai bangon gilashi. Kowa na iya kallon wasiƙu yayin shigarsu da fitarsu, kuma kowa na iya tabbatar da cewa an biya kuɗin tambarin wasiƙa. Amma babu wanda zai iya karanta sunayen da ke kan ambulan ko ganin abin da ke ciki.

Taron yana kama da ƙirar babban tambari da aka yanka gida shida aka ba mutane shida a garuruwa daban-daban. Kowa yana narkar da nasa ɓangaren bayan an gama aikin. Idan ko ɓangare ɗaya ya ɓace, babu wanda zai iya sake gina ƙirar ya buga tambarin bogi.

## Kurakurai da Aka Saba Yi

- **Kiran Sprout sabunta dokokin hanyar sadarwa.** Sprout ita ce ƙaddamarwar kanta. Tana aiki tun daga tubali na 0, don haka ba ta da tsayin kunna ta.
- **Neman wani lamba na Sprout ZIP.** Tsarin ZIP ya fara daga baya tare da Overwinter. Ana bayyana Sprout a cikin Bayanin Ka'idojin Zcash da tsarin ginin Zerocash.
- **Zaton cewa sai an amince da dukkan mahalarta shida na Taron.** Mahalarta ɗaya mai gaskiya da ya lalata nasa ɓangaren ya isa ya tabbatar da cewa ba za a ƙirƙiri ZEC na bogi ba.
- **Zaton cewa wallet ɗinku na amfani da pool na Sprout a yau.** Yawancin wallets suna amfani da pools masu kariya ta sirri na baya-bayan nan, daga Sapling zuwa gaba.
- **Tsamanin cewa za ku iya fitar da ZEC daga Sprout bayan NU7.** Mu'amalar kudi ta sigar 4 ba ta da inganci kuma, don haka ba za a iya kashe kuɗin Sprout a kan hanyar sadarwa ta yanzu ba.

## Abin da ya faru da Sprout a 2026

Sprout ta daina karɓar sabon ƙima lokacin da aka kunna [Canopy](/zcash-tech/canopy) a 2020. Daga baya, NU7 ta rufe hanya ta ƙarshe ta kashe kuɗin da ya rage.

1. **Satumba 2026:** A zaɓen masu riƙe da kuɗi na NU7, masu zaɓe sun goyi bayan kashe mu'amalolin kudi na Sprout. Duba [Zaɓen Masu Riƙe da Kuɗin Shielded](/zcash-tech/shielded-coinholder-voting).
2. **6 ga Nuwamba, 2026:** An kunna NU7 a tubali na 3,543,405. Yana ƙin mu'amalolin kudi na sigar 4, tsarin mu'amalar kudi kaɗai da zai iya kashe kuɗin Sprout ([ZIP 2003](https://zips.z.cash/zip-2003)).
3. **Bayan haka:** Kimanin ZEC 12,224 ne suka rage a cikin pool, bisa ga ZecStats da [CoinCentral](https://coincentral.com/zcash-nu7-mainnet-activation-sprout-freeze) ta kawo. Mako guda kafin haka, kusan ZEC 22,263 ne, bisa ga [CoinDesk](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool).

Ba za a iya kashe waɗannan kuɗin bisa ƙa'idojin yanzu ba, ko da wanda yake da makullin da suka dace ne. Ba a ƙone su ba, kuma suna nan cikin jimillar kuɗin da aka fitar. ZIP 2003 ya bar yiwuwar maido da damar yin amfani da kuɗin a wani sabuntawa na gaba, amma ya yi gargaɗin cewa ba za a sake ba da damar kashe su ba. Sean Bowe ta gabatar da tsarin dawo da kuɗi wanda masu su ke tabbatar da mallakarsu su mayar da kuɗin zuwa pool da ake goyon baya, amma ba a amince da wata hanya ta dawo da kuɗi ba. Adireshoshin Sprout suna farawa da …zc…, wanda ke taimakawa wajen tantance tsoffin bayanan wallet.

## Ƙamus

| Kalma | Ma'ana a sauƙaƙe |
|---|---|
| zk-SNARK | Wani zero-knowledge proof da ke nuna cewa mu'amalar kudi tana da inganci ba tare da bayyana mai aikawa, mai karɓa ko adadin kuɗi ba |
| Pool mai kariya ta sirri | Bangaren Zcash mai sirri, inda ake ɓoye adadin kuɗi da ɓangarorin da ke mu'amala. Pool na Sprout shi ne na farko |
| z-address da t-address | z-address adireshin karbar kudi ne mai kariya ta sirri, wanda ke ɓoye bayanai. t-address adireshin karbar kudi ne bayyane ga jama'a, wanda ke nuna bayanai a kundin jama'a |
| Taron | Tsarin kafa amintattun ma'aunai na mahalarta da yawa a 2016, wanda ya samar da sigogin jama'a na Sprout sannan ya lalata tarkacen guba |
| Tarkacen guba | Guntayen makullin sirri daga Taron da ya zama dole a lalata don kada a iya ƙirƙirar ZEC na bogi |
| Consensus branch id 0 | Alamar dokokin Sprout, ma'ana tushen dokoki kafin wani sabunta dokokin hanyar sadarwa |

## Tambayoyin da Aka Saba Yi

Shin Sprout yana sauya ZEC ko sirrin kuɗina a yau? Sai dai idan har yanzu kuna riƙe da ZEC a cikin pool na Sprout. NU7 ne ya sa ba za a iya kashe wannan ZEC ba a ranar 6 ga Nuwamba, 2026. Ba a shafi ZEC da ke cikin sababbin pools ba, kuma sirrin kuɗinku a can ya danganta da wallet da pool ɗin da kuke amfani da su yanzu.

Shin har yanzu zan iya dawo da ZEC da ya rage a cikin Sprout? Ba a yau ba. Ba a amince da wata hanya ta dawo da kuɗi ba. ZIP 2003 ya bar yiwuwar dawo da damar yin amfani da su a wani sabuntawa na gaba, amma ya yi gargaɗin cewa hakan ba zai taɓa faruwa ba; kuma Sean Bowe ta gabatar da tsarin dawo da kuɗi. Ba a ƙone kuɗin ba.

Me ya sa babu lambar ZIP ga Sprout? An fara tsarin ZIP daga baya, tare da sabuntawar Overwinter. Sprout ita ce ƙaddamarwar asali, wadda aka bayyana a cikin Bayanin Ka'idojin Zcash da tsarin ginin Zerocash da aka yi amfani da shi a matsayin tushe. ZIP 200 ne kawai ya ambaci Sprout daga baya, a matsayin consensus branch ID 0, wato tushen dokoki kafin wani sabuntawa.

Shin sai na amince da mutanen shida da suka halarci Taron? An tsara tsarin ne domin mutum ɗaya daga cikinsu mai gaskiya ya isa. Kowannensu ya riƙe wani ɓangaren sirri, kuma muddin mahalarta ɗaya ya lalata nasa, ba za a taɓa iya sake gina cikakken sirrin ba, kuma babu wanda zai iya ƙirƙirar ZEC na bogi. An bayyana sunayen mahalarta biyar a bainar jama'a, yayin da ɗaya ya kasance ba a bayyana sunansa ba.

Shin pool na Sprout ne wallet ɗina ke amfani da shi yanzu? Wataƙila a'a. Sprout shi ne pool na farko mai kariya ta sirri, amma sabuntawa na baya kamar Sapling sun kawo tsarin kariya ta sirri mafi sauri, kuma yawancin wallets suna amfani da sababbin pools a yau. Har yanzu Sprout yana da muhimmanci domin aikin da ya tabbatar da cewa ana iya amfani da mu'amalolin kudi masu sirri, amma za a iya tantance ingancinsu, a kan hanyar sadarwa mai aiki.

Me ya bambanta Sprout da Bitcoin? Bitcoin yana sanya kowane biyan kuɗi a kundin jama'a, inda adadin kuɗi da adireshoshin karbar kudi suke bayyane. Sprout ta ƙara mu'amalolin kudi masu kariya ta sirri, waɗanda ke ɓoye mai aikawa, mai karɓa da adadin kuɗi, amma suna ba hanyar sadarwa damar tabbatar da cewa mu'amalar tana da inganci. Ta kuma riƙe adireshoshin karbar kudi na bayyane, don haka ana iya amfani da waɗannan hanyoyi biyu a kan chain guda.

## Gwada fahimtarku

Ana yawan kiran Sprout sabunta dokokin hanyar sadarwa mai tsayin kunnawa. Me ya sa wannan ba daidai ba ne sosai?

<details>
<summary>Amsa</summary>

Sprout ita ce ƙaddamarwar asali ta Zcash, ba sabuntawa ta baya ba. Tana aiki tun daga tubalin farko (tubali na 0) a ranar 28 ga Oktoba, 2016, don haka babu tsayin kunnawa da za a nuna. Tsarin sabunta dokokin hanyar sadarwa ya zo daga baya, kuma ya sanya dokokin Sprout a matsayin consensus branch ID 0, wato tushen dokoki kafin wani sabuntawa.
</details>

### Albarkatu

[ZIP 200: Tsarin Sabunta Dokokin Hanyar Sadarwa](https://zips.z.cash/zip-0200)

[Zcash sabunta dokokin hanyar sadarwa](https://z.cash/upgrade/)

[Electric Coin Company: ƙaddamarwar Zcash Sprout](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: Tsarin Taron](https://electriccoin.co/blog/the-design-of-the-ceremony/)

[ZIP 2003](https://zips.z.cash/zip-2003)

[CoinDesk: Zcash na dab da kulle dala miliyan 16 a cikin pool ɗin sirrin kuɗi mafi tsufa](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool)

### Duba kuma

[Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools)

[zk-SNARKs](/zcash-tech/zk-snarks)

[Zcash Sabuntawar Dokokin Hanyar Sadarwa](/start-here/network-upgrades)

[Menene ZEC da Zcash](/start-here/what-is-zec-and-zcash)

[Electric Coin Company](/zcash-organizations/electric-coin-company)

## Shafuka Masu Alaƙa

- [Overwinter](/zcash-tech/overwinter): Sabuntawar dokokin hanyar sadarwa ta farko bayan Sprout.
- [Sapling](/zcash-tech/sapling): Tsarin kariya ta sirri mafi sauri da ya biyo bayan Sprout.
- [zk-SNARKs](/zcash-tech/zk-snarks): Proofs da ke sa mu'amalolin kudi na Sprout su kasance masu sirri kuma za a iya tantance ingancinsu.
- [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools): yadda pool na Sprout ya bambanta da pools da ake amfani da su a yau.
- [NU7](/zcash-tech/nu7): Sabuntawar da ta kawo ƙarshen kashe kuɗi daga pool na Sprout.
- [Maido da Kuɗi](/using-zcash/recovering-funds): Bayani kan hanyoyin da za a bi game da tsoffin ma'aunai.

---

Jeri: Fihirisar [Sabuntawar Dokokin Hanyar Sadarwa](/start-here/network-upgrades) · Na gaba: [Overwinter](/zcash-tech/overwinter)
