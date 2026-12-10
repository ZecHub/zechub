<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sapling

Sapling ya fara aiki a mainnet na Zcash a tubalin bayanai na 419,200 (29 ga Oktoba, 2018, 02:15 UTC).

> **Tarihin abin da ya faru.** Wannan shafi yana bayyana Sapling yadda yake a lokacin da aka kunna shi a ranar 29 ga Oktoba, 2018. Sabunta dokokin Zcash na baya na iya canza waɗannan ƙa'idoji. Don ganin halin da ake ciki yanzu, duba [Sabunta Dokokin Zcash](/start-here/network-upgrades).

Sapling shi ne sabunta dokokin Zcash na biyu mafi girma na Zcash, kuma an kunna shi a bikin cikar shekaru 2 da Zcash. Wannan hard fork ne na yarjejeniyar nodes wanda ya sake tsara yadda ake haɗa mu'amalar kudi masu kariya ta sirri (shielded). An bayyana yadda za a aiwatar da shi a cikin ZIP 205, sabbin ƙa'idojin tabbacin dijital na mu'amalar kudi kuma suna cikin ZIP 243, kuma duka biyun sun ginu ne a kan ZIP 200, wato tsarin sabunta dokokin Zcash. Cikakkun bayanai suna cikin Takardar Bayanin Tsarin Zcash. Electric Coin Company ne ya gina wannan sabuntawa kuma ya fitar da sigar farko da ta goyi bayansa, wato zcashd 2.0.0, a watan Agusta 2018. A kan chain, cibiyar sadarwar tana gane ƙa'idojin Sapling ta amfani da consensus branch id ɗinta.

## A taƙaice

| | |
|---|---|
| **An kunna** | Tubalin bayanai na 419,200 a mainnet, 29 ga Oktoba, 2018, 02:15 UTC |
| **Ana kuma kiransa** | Sabunta Dokokin Zcash na 2, sabunta dokokin Zcash na biyu na Zcash |
| **Wanda ya aiwatar da shi** | [ZIP 205](https://zips.z.cash/zip-0205), tare da [ZIP 243](https://zips.z.cash/zip-0243) don tabbacin dijital na mu'amalar kudi; an fitar da shi a cikin zcashd 2.0.0 (Agusta 2018) |
| **Consensus branch id** | 76b809bb |
| **Manyan sauye-sauye** | Da'irorin Spend da Output, adireshoshin da aka bambanta, viewing keys, raba aikin samar da proof da na sanya hannu |
| **Kudin kowace mu'amalar kudi mai kariya ta sirri** | Ɗan daƙiƙu kaɗan da kusan 40 MB na ƙwaƙwalwa, bisa ga Electric Coin Company |
| **Taron kafa amintattun ma'aunai** | Taron ɓangarori da dama mai matakai biyu (Powers of Tau, sannan Sapling MPC) |

## Dalilin da ya sa yake da muhimmanci

Kafin Sapling, yin biyan kudi mai cikakken sirri yana nufin jira na mintuna yayin da kwamfutarka ke aiki tuƙuru da gigabytes na ƙwaƙwalwa don gina proof. Wannan ya yi jinkiri kuma ya yi nauyi ga mafi yawan mutane, don haka masu amfani da yawa, dandalan cinikin kudaden dijital da shaguna sun ƙaurace wa mu'amalar kudi masu kariya ta sirri, suka aika ZEC a fili maimakon haka. Sapling ya rage aikin zuwa ɗan daƙiƙu kaɗan da kusan megabytes 40 na ƙwaƙwalwa. Wannan sauyi guda ɗaya ne ya sa amfani da ZEC masu kariya ta sirri ya zama mai yiwuwa a rayuwar yau da kullum, a wayoyin yau da kullum da kuma wallet na na'urar ajiya.

## Misali na gani

Sprout ya kasance kamar ɗan aika saƙo mai zaman kansa wanda yake ɗaukar kowace wasiƙa da hannu a ƙetare ƙasa — sirri ne ƙwarai, amma a hankali kuma yana gajiyarwa. Sapling ya mayar da wannan ɗan aika saƙo mai zaman kansa mai keke da ƙaramin jaka: har yanzu yana da sirri, amma ya yi sauri da zai iya isar da kaya a kullum. Sabbin viewing keys kuma suna kama da ba wa mai bincike taga mai haske don ya kalli littafin bayanan ɗan aika saƙon, ba tare da an miƙa masa makullan kayan da ake kaiwa ba.


## Abin da ya sauya

Jigon Sapling shi ne hanya mafi sauri ta gina zero-knowledge proof da ke kiyaye sirrin mu'amalar kudi mai kariya ta sirri. Tsarin Sprout na asali ya yi amfani da da'irar samar da proof guda ɗaya (da'irar JoinSplit), wadda take da jinkiri kuma tana cin ƙwaƙwalwa da yawa. Sapling ya maye gurbinta da da'irori biyu da aka tsara musamman don aikinsu, da'irar Spend da da'irar Output, waɗanda aka bayyana a cikin Takardar Bayanin Tsarin Zcash. Sakamakon haka, an rage kuɗin aiki sosai. Bisa ga Electric Coin Company, ana iya gina mu'amalar kudi mai kariya ta sirri cikin ɗan daƙiƙu kaɗan da kusan megabytes 40 na ƙwaƙwalwa. Tushen kwatancen Sprout kafin Sapling ya fi nauyi sosai, yana ɗaukar mintuna da gigabytes da dama na ƙwaƙwalwa (ƙididdigar ɓangaren Sprout kusantawa ce, kuma wannan shafi bai bayar da takamaiman madogara gare su ba).

![Sprout versus Sapling shielded transaction cost](/content-images/sapling-before-after-a045b0b48f.webp)

## Sabbin makullai

Sapling ya kuma ƙaddamar da sabon jerin adireshoshin da makullan masu kariya ta sirri. Maballi guda ɗaya na iya samar da adireshoshin da aka bambanta da yawa, waɗanda adireshoshin karɓar biyan kuɗi ne dabam-dabam da mai kallo daga waje ba zai iya danganta su da juna ba. Sapling ya kuma ƙara viewing keys: full ko incoming viewing key yana ba ku damar raba damar ganin bayanan mu'amalar kudi na wallet, ba tare da ba da ikon kashe kuɗin da ke cikinsa ba. Wannan yana da amfani don binciken kuɗi, lissafin kuɗi ko kuma kawai tabbatar da an biya kuɗi.

Wani sauyi mai alaƙa da wannan shi ne Sapling ya raba aikin gina proof da aikin sanya hannu kan mu'amalar kudi. Na'urar da ke gina zero-knowledge proof ba lallai ne ta zama na'urar da ke riƙe da ikon kashe kuɗi ba. Wannan rabuwa ce ke ba wallet na na'urar ajiya damar keɓe maballin kashe kudi, yayin da wata na'ura dabam ke gudanar da aikin samar da proof mafi nauyi.

![Proving device hands the proof to a separate signing device](/content-images/sapling-decoupled-spend-6fceca13a2.webp)

## Taron kafa amintattun ma'aunai

Da'irorin Sapling sun dogara ne da wasu ma'aunai na jama'a waɗanda ya zama dole a samar da su a hankali. Idan wani mutum guda ya samar da su shi kaɗai kuma ya riƙe bayanan sirrin da suka rage (“sharar mai guba”), wannan mutumin zai iya ƙirƙirar proofs na bogi. Don kauce wa hakan, an samar da ma'aunan ne ta hanyar taron ɓangarori da dama mai matakai biyu. Mataki na 1, mai suna Powers of Tau, bai dogara da wata da'ira ta musamman ba, ma'ana ba a ɗaure shi da takamaiman da'irorin Sapling ba. Mataki na 2, wato Sapling MPC, an tsara shi ne musamman don da'irar. Kowanne mataki yana nan amintacce muddin aƙalla mahalarci ɗaya ya kasance mai gaskiya kuma ya lalata sharar mai guba da ke hannunsa, don haka taron zai gaza ne kawai idan duk mahalarta suka haɗa baki.

## Yadda aka kunna shi

Sapling ya biyo bayan Overwinter, sabuntawar watan Yuni 2018 wadda ta shirya tsarin sabunta dokokin cibiyar sadarwar. Electric Coin Company ya saita tsayin kunna mainnet a cikin zcashd 2.0.0, wanda aka fitar a watan Agusta 2018, kuma cibiyar sadarwar ta koma amfani da ƙa'idojin Sapling lokacin da aka haƙo tubalin bayanai na 419,200. A kan chain, ana nuna wannan lokacin da consensus branch id na Sapling.

![Timeline from Zcash launch to Sapling activation](/content-images/sapling-timeline-6cad184c30.webp)

## Kurakuran da Aka Fi Yi

- **Zaton cewa biyan kuɗi masu kariya ta sirri sun kasance masu sauƙin amfani tun farko.** Kafin Sapling, samar da proof yana ɗaukar mintuna da gigabytes na ƙwaƙwalwa, don haka yawancin masu amfani, dandalan cinikin kudaden dijital da shaguna sun ƙaurace wa mu'amalar kudi masu kariya ta sirri gaba ɗaya.
- **Kiran adireshoshin Sapling da na Sprout abu ɗaya.** Sapling ya ƙaddamar da nasa nau'ikan adireshi da makullai (da kuma adireshoshin da aka bambanta da viewing keys); makullan Sprout ba sa aiki tare da adireshoshin Sapling.
- **Yarda cewa taron kafa amintattun ma'aunai “sirrin kamfani guda ne”.** Taron ɓangarori da dama ne: sai idan duk mahalarta suka haɗa baki ne kawai za a iya ƙirƙirar proofs na bogi.
- **Zaton cewa Sapling ya sauya adadin da ake fitarwa ko ma'aunin kuɗi.** Ya sauya yadda ake gina mu'amalar kudi masu kariya ta sirri — babu wani adadin ZEC da ya sauya.
- **Zaton cewa dole ne a samar da proof da sanya hannu a na'ura ɗaya.** Raba ayyukan da Sapling ya yi shi ne ainihin abin da ke ba wallet na na'urar ajiya damar keɓe makullan kashe kuɗi yayin da wata na'ura dabam ke gina proofs.


## Abin da ya biyo baya

Sabuntawa biyu na baya sun sauya rukunin ZEC masu kariya ta sirri da ke kewaye da Sapling:

- **Canopy (18 ga Nuwamba, 2020)** ya hana shigar da sabon ƙima cikin tsohon pool na Sprout. Duba [Canopy](/zcash-tech/canopy).
- **NU5 (31 ga Mayu, 2022)** ya ƙara pool na Orchard, wanda ba ya buƙatar taron kafa amintattun ma'aunai, da Unified Addresses waɗanda za su iya ƙunsar masu karɓar Sapling da Orchard tare. Duba [NU5](/zcash-tech/nu5).

Shafin [Halo](/zcash-tech/halo) yana bayanin tsarin proof da ke bayan Orchard.

## Ƙamus

| Kalma | Ma'anarta a sauƙaƙe |
|---|---|
| Mu'amalar kudi mai kariya ta sirri | Mu'amalar kudi ta Zcash mai zaman sirri wadda ke ɓoye mai aikawa, mai karɓa da adadin kuɗi. |
| Sprout | Asalin ƙa'idar mu'amala mai kariya ta sirri da aka ƙaddamar tare da Zcash, wadda ta fi Sapling jinkiri da nauyi. |
| Da'irorin Spend da Output | Sabbin da'irori biyu na Sapling don samar da proof waɗanda suka maye gurbin da'irar JoinSplit guda ɗaya ta Sprout. |
| Adireshin da aka bambanta | Ɗaya daga cikin adireshoshin biyan kuɗi da yawa waɗanda ba za a iya danganta su da juna ba, kuma za ku iya samar da su daga maballi guda ɗaya. |
| Viewing Key | Maballi da ke ba wani damar ganin mu'amalar kudi ta wallet ba tare da ba shi ikon kashe kuɗi daga ciki ba. |
| Consensus branch id | Gajeren lamba da ke sanar da cibiyar sadarwar ƙa'idojin sabuntawa da mu'amalar kudi ke bi. |

## Tambayoyin da aka saba yi

<FaqItem q="Shin Sapling ya sauya yawan ZEC da na mallaka?">

A'a. Sapling ya sauya yadda ake gina mu'amalar kudi masu kariya ta sirri, ba yawan ZEC da wani ke riƙe da shi ko jimillar adadin da ake da shi ba. Ba a shafi ma'aunin kuɗin ku ba.

</FaqItem>

<FaqItem q="Shin ZEC nawa har yanzu yana da sirri bayan Sapling?">

Eh, kuma ya fi sauƙin amfani. Sapling ya kiyaye ƙaƙƙarfan sirrin kudi na mu'amalar kudi masu kariya ta sirri, ya kuma sa su yi sauri da araha har za a iya amfani da su da gaske. Ana ci gaba da ɓoye kuɗin da aka kare ta sirri kamar da.

</FaqItem>

<FaqItem q="Shin akwai abin da nake buƙatar yi?">

Ba a buƙatar ku yi komai a matsayinku na mai riƙe da kuɗi. Sapling sabunta dokokin cibiyar sadarwa ne da manhajojin wallet da node suka amince da shi. Wallet na zamani sun riga sun goyi bayan adireshoshin Sapling.

</FaqItem>

<FaqItem q="Mene ne bambanci tsakanin Sprout da Sapling?">

Sprout ita ce ƙa'idar farko ta mu'amala mai kariya ta sirri, kuma ta yi amfani da da'irar samar da proof guda ɗaya mai jinkiri da cin ƙwaƙwalwa da yawa. Sapling ya maye gurbinta da da'irorin Spend da Output masu sauri, ya ƙara viewing keys da adireshoshin da aka bambanta, ya kuma sauƙaƙa mu'amalar kudi masu kariya ta sirri har wayoyi da wallet na na'urar ajiya za su iya amfani da su.

</FaqItem>

<FaqItem q="Me ya sa wasu majiyoyi ke cewa 28 ga Oktoba, wasu kuma 29 ga Oktoba?">

An saita tsayin kunna sabuntawar tun da wuri domin ya faru a ranar 28 ga Oktoba, 2018. An haƙo tubalin bayanai da ya jawo sauyin a zahiri, wato tubalin bayanai na 419,200, da sanyin safiyar ranar 29 ga Oktoba bisa agogon UTC. A yawancin yankunan agogo na cikin gida, har yanzu ranar 28 ga Oktoba ce. Tubalin bayanai ɗaya ne kuma lokaci ɗaya ne duk yadda aka duba.

</FaqItem>

<FaqItem q="Mene ne viewing key?">

Viewing key yana ba ku damar raba damar karanta bayanan wallet mai kariya ta sirri. Wanda yake da full ko incoming viewing key zai iya ganin bayanan mu'amalar kudi na wallet, amma ba zai iya kashe kuɗin da ke cikinsa ba. Duba [Viewing Keys](/zcash-tech/viewing-keys) don ƙarin bayani.

</FaqItem>

## Gwada fahimtarku

**A ƙarƙashin Sprout, me ya sa mutane da yawa suka guji mu'amalar kudi masu kariya ta sirri, kuma ta yaya Sapling ya gyara matsalar?**

A ƙarƙashin Sprout, gina mu'amalar kudi mai kariya ta sirri yana ɗaukar mintuna kuma yana amfani da gigabytes na ƙwaƙwalwa, don haka ya yi jinkiri da nauyi ga yawancin masu amfani, dandalan cinikin kudaden dijital da shaguna. Sapling ya ƙaddamar da da'irorin Spend da Output masu sauri, waɗanda suka rage aikin zuwa ɗan daƙiƙu kaɗan da kusan megabytes 40, wanda ya sa mu'amalar kudi masu kariya ta sirri suka dace da amfani a wayoyin yau da kullum da wallet na na'urar ajiya.

## Bayanai

- - [ZIP 205: Aiwatar da Sabunta Dokokin Zcash na Sapling](https://zips.z.cash/zip-0205)
- - [ZIP 243: Tabbatar da Tabbacin Dijital na Mu'amalar Kudi don Sapling](https://zips.z.cash/zip-0243)
- - Shafin sabuntawar [Zcash Sapling](https://z.cash/upgrade/sapling/)
- - [Electric Coin Company: Sanarwar Sapling](https://electriccoin.co/blog/sapling/)
- - [Electric Coin Company: Sanar da Sapling MPC](https://electriccoin.co/blog/sapling-mpc/)

## Duba kuma

- - [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools)
- - [Viewing Keys](/zcash-tech/viewing-keys)
- - [zk-SNARKs](/zcash-tech/zk-snarks)
- - [Zcash Sabunta Dokokin Zcash](/start-here/network-upgrades)
- - [Wallets](/using-zcash/wallets)
- - [Electric Coin Company](/zcash-organizations/electric-coin-company)

## Shafuka Masu Alaƙa

- [Viewing Keys](./Viewing_Keys.md) — fasalin raba bayanai don binciken kuɗi da Sapling ya ƙaddamar
- [Sprout](./Sprout.md) — asalin ƙa'idar mu'amala mai kariya ta sirri da Sapling ya maye gurbin
- [Blossom](./Blossom.md) — sabuntawa na gaba a jerin (lokacin tubalin bayanai, ba ɓoyayyen sirri ba)
- [zk_SNARKS](./zk_SNARKS.md) — fasahar zero-knowledge da ke bayan da'irorin

---

Jeri: Fihirisar [Sabunta Dokokin Zcash](/start-here/network-upgrades) · Wanda ya gabata: [Overwinter](/zcash-tech/overwinter) · Na gaba: [Blossom](/zcash-tech/blossom)
