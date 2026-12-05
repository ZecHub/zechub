<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Sapling

> Sapling ya fara aiki a mainnet na Zcash a tubalin bayanai na 419,200 (29 ga Oktoba, 2018, 02:15 UTC).

Abin da za ku koya: Sapling ya sa Zcash payments masu zaman kansu suka zama masu sauri da sauƙi, har za a iya sarrafa su a waya ko wallet na na'urar ajiya.

Sapling shi ne sabunta dokokin Zcash (network upgrade) ta biyu mafi girma a cibiyar sadarwar Zcash, kuma ta fara aiki a cika shekara ta biyu da Zcash. Wannan hard fork ne na yarjejeniyar nodes wanda ya sake gina yadda ake haɗa mu'amalolin kudi masu kariya ta sirri (private). An bayyana yadda za a aiwatar da ita a cikin ZIP 205, sabbin ƙa'idojin tabbacin dijital na mu'amalar kudi kuma a cikin ZIP 243, kuma dukkansu sun ginu ne bisa ZIP 200, tsarin sabunta dokokin Zcash. Cikakkun bayanai suna cikin Ƙayyadaddun Tsarin Zcash. Electric Coin Company ne suka gina wannan sabuntawa kuma suka fitar da sigar farko mai goyon bayanta, zcashd 2.0.0, a watan Agusta 2018. A kan blockchain, cibiyar sadarwar tana gano ƙa'idojin Sapling ta hanyar lambar reshen yarjejeniyar nodes.

Dalilin da ya sa wannan yake da muhimmanci. Kafin Sapling, yin biyan kudi na sirri na gaske yana nufin jira na mintuna, yayin da kwamfutarka ke amfani da gigabytes na ƙwaƙwalwa don ƙirƙirar proof. Wannan ya yi jinkiri sosai kuma ya yi nauyi ga yawancin mutane, saboda haka masu amfani da yawa, dandalan ciniki da shaguna sun guji mu'amalar kudi masu kariya ta sirri, suka aika ZEC a fili maimakon haka. Sapling ya rage aikin zuwa ƴan daƙiƙa da kusan megabytes 40 na ƙwaƙwalwa. Wannan sauyi guda ɗaya ne ya sa amfani da ZEC masu kariya ta sirri ya dace da rayuwar yau da kullum, a wayoyin da aka saba amfani da su da kuma wallet na na'urar ajiya.

## A taƙaice

- Sapling shi ne sabunta dokokin Zcash (network upgrade) na biyu mafi girma na Zcash, wanda ya fara aiki a tubalin bayanai 419,200 (29 ga Oktoba, 2018, 02:15 UTC) — bikin cika shekara ta biyu na Zcash.
- Ya sake gina mu'amalolin kudi masu kariya ta sirri (shielded transactions) bisa da'irori biyu da aka ƙera musamman (Spend da Output), ya maye gurbin da'irar JoinSplit guda ɗaya mai jinkiri ta Sprout (ZIP 205, ZIP 243).
- Sakamakon haka: gina proof ya ragu daga mintuna da gigabytes na ƙwaƙwalwa zuwa 'yan daƙiƙu da kusan 40 MB — wanda ya isa a yi amfani da shi a wayoyi da wallet na na'urar ajiya.
- Sabbin fasaloli: adireshoshin karbar kudi iri-iri (adireshoshin biyan kudi da yawa waɗanda baza'a iya danganta su da juna ba daga maballi ɗaya), viewing keys don samun damar dubawa kawai, da kuma raba aikin tabbatarwa da sanya hannu.
- An samo sigoginsa daga bikin haɗin gwiwar ɓangarori da yawa mai matakai biyu (Powers of Tau + Sapling MPC); tsaron yana nan idan ko da mahalarta ɗaya ne ya kasance mai gaskiya.

## Misali na gani

Sprout ɗan saƙo ne mai zaman kansa wanda yake ɗaukar kowace wasiƙa da ƙafa ya ketare ƙasar — sirri sosai, amma a hankali kuma mai gajiyarwa. Sapling ya mai da wannan ɗan saƙo ɗan keke mai ƙaramin jakar baya: har yanzu yana da sirri, amma yana da sauri isa ga isar da saƙonni na yau da kullum. Sabbin viewing keys kuma suna kama da bai wa mai bincike taga bayyananniya zuwa littafin rajistar ɗan saƙon, ba tare da miƙa masa makullan kayan da ake aikawa ba.


## Abin da ya sauya

Babban abin da ke cikin Sapling shi ne hanya mafi sauri ta ƙirƙirar zero-knowledge proof da ke kiyaye sirrin mu'amalar kudi mai kariya ta sirri. Tsarin Sprout na asali ya yi amfani da da'irar tabbatarwa guda ɗaya (da'irar JoinSplit) wadda take da jinkiri kuma tana cin ƙwaƙwalwa sosai. Sapling ya maye gurbinta da da'irori biyu na musamman, da'irar Spend da da'irar Output, waɗanda aka bayyana a cikin Ƙayyadaddun Ka'idojin Zcash. Sakamakon shi ne raguwar kuɗin sarrafawa sosai. Bisa ga Electric Coin Company, ana iya ƙirƙirar mu'amalar kudi mai kariya ta sirri cikin ƴan daƙiƙa kaɗan, ta amfani da kusan megabytes 40 na ƙwaƙwalwa. Ma'aunin asali na Sprout kafin Sapling ya fi nauyi sosai, kusan mintuna da gigabytes da dama na ƙwaƙwalwa (waɗannan alkaluman da suka shafi ɓangaren Sprout su ne kimantattun alkaluman asali da aka fi ambato).

![Sprout versus Sapling shielded transaction cost](/content-images/sapling-before-after-a045b0b48f.webp)

## Sabbin makullai

Sapling ya kuma kawo sabon tsarin adireshoshi da makullai masu kariya ta sirri. Ana iya samo adireshoshin karbar kudi iri-iri daga maballi guda, kuma waɗannan adireshoshin karɓar biyan kuɗi ne daban-daban waɗanda mai sa ido daga waje ba zai iya danganta su da juna ba. Sapling ya kuma ƙara viewing keys: cikakken viewing key ko na mai shigowa yana ba ku damar raba ikon ganin bayanan mu'amalar kudi na wallet, ba tare da ba da ikon kashe kuɗin da ke cikinsa ba. Wannan yana da amfani wajen binciken kuɗi, lissafin kuɗi, ko kuma tabbatar da cewa an yi biyan kudi.

Wani sauyi mai alaƙa da wannan shi ne yadda Sapling ya raba aikin ƙirƙirar proof da aikin sanya hannu kan mu'amalar kudi. Na'urar da ke ƙirƙirar zero-knowledge proof ba sai ita ce na'urar da ke riƙe da ikon kashe kuɗi ba. Wannan rabuwar aiki ce ke ba wallet na na'urar ajiya damar ware maballin kashe kuɗinku, yayin da wata na'ura dabam ke yin aikin ƙirƙirar proof mai nauyi.

![Proving device hands the proof to a separate signing device](/content-images/sapling-decoupled-spend-6fceca13a2.webp)

## Taron kafa amintattun ma'aunai

Da'irorin Sapling sun dogara da wasu ma'aunai na jama'a da dole ne a ƙirƙira su a hankali. Da wani ɓangare guda ya samar da su shi kaɗai sannan ya riƙe ragowar bayanan sirri (…toxic waste…), da wannan ɓangaren zai iya ƙirƙirar proofs na bogi. Don kauce wa hakan, an samar da ma'aunan ta hanyar taron kafa amintattun ma'aunai na mutane da yawa mai matakai biyu. Mataki na 1, mai suna Powers of Tau, bai dogara da wata da'ira ta musamman ba, ma'ana ba a keɓe shi ga takamaiman da'irorin Sapling ba. Mataki na 2, Sapling MPC, ya keɓanta ga da'irar da ake magana a kai. Tsaron kowane mataki yana nan muddin aƙalla ɗan takara guda ya kasance mai gaskiya kuma ya lalata bayanan toxic waste nasa, don haka taron zai gaza ne kawai idan dukkan mahalarta suka haɗa baki.

## Yadda aka fara aiki

Sapling ya biyo bayan Overwinter, sabuntawar watan Yuni 2018 da ta shirya tsarin sabunta dokokin cibiyar sadarwar. Electric Coin Company ya saita tsayin fara aiki a mainnet a cikin zcashd 2.0.0, wanda aka fitar a watan Agusta 2018, kuma cibiyar sadarwar ta koma ƙa'idojin Sapling lokacin da aka haƙo tubalin bayanai na 419,200. A kan chain, ana nuna wannan lokaci ta ID na reshen yarjejeniyar nodes na Sapling.

![Timeline from Zcash launch to Sapling activation](/content-images/sapling-timeline-6cad184c30.webp)

## Kurakurai na yau da kullum

- **Zaton cewa ana iya amfani da biyan kuɗi masu kariya ta sirri tun farko.** Kafin Sapling, ƙirƙirar proof yana ɗaukar mintuna da gigabytes na ƙwaƙwalwa, don haka yawancin masu amfani, dandalan ciniki da shaguna sun guji mu'amalar kudi masu kariya ta sirri gaba ɗaya.
- **Daukar adireshoshin Sapling a matsayin iri ɗaya da na Sprout.** Sapling ya ƙaddamar da nau'o'in adireshi da makullai nasa (da adireshoshin karbar kudi iri-iri da viewing keys); makullan Sprout ba sa aiki tare da adireshoshin Sapling.
- **Yin zaton cewa taron kafa amintattun ma'aunai sirrin kamfani guda ɗaya ne.** Taron mutane da yawa ne: proofs za su iya zama na bogi ne kawai idan dukkan mahalarta suka haɗa baki.
- **Tunanin cewa Sapling ya sauya yadda ake fitar da kuɗi ko ma'aunan kuɗi.** Ya sauya yadda ake ƙirƙirar mu'amalar kudi masu kariya ta sirri — babu wani adadin ZEC da ya sauya.
- **Zaton cewa dole ne a yi ƙirƙirar proof da sanya hannu a na'ura guda.** Raba aikin da Sapling ya yi shi ne ainihin abin da ke ba wallet na na'urar ajiya damar ware makullan kashe kuɗi, yayin da wata na'ura ke ƙirƙirar proofs.


## Ƙamus

| Kalma | Ma'anarta a sauƙaƙe |
|---|---|
| Shielded transaction | Mu'amalar kudi ta sirri ta Zcash wadda ke ɓoye mai aikawa, mai karɓa da adadin kuɗi. |
| Sprout | Asalin tsarin kariya ta sirri da aka ƙaddamar tare da Zcash, mai jinkiri da nauyi fiye da Sapling. |
| Spend and Output circuits | Sabbin da'irorin ƙirƙirar proof guda biyu na Sapling waɗanda suka maye gurbin da'irar JoinSplit guda ɗaya ta Sprout. |
| Diversified address | Ɗaya daga cikin adireshoshin karɓar biyan kuɗi da yawa da za a iya samo su daga maballi guda, waɗanda ba za a iya danganta su da juna ba. |
| Viewing Key | Maballi da ke ba wani damar ganin mu'amalar kudi ta wallet, amma ba ya ba shi ikon kashe kuɗin da ke cikinsa. |
| Consensus branch id | Gajeren lamba da ke gaya wa cibiyar sadarwar ƙa'idojin wane sabuntawa mu'amalar kudi ke bi. |

## Tambayoyin da ake yawan yi

Shin Sapling ya sauya yawan ZEC da na mallaka? A'a. Sapling ya sauya yadda ake ƙirƙirar mu'amalar kudi masu kariya ta sirri, ba yawan ZEC da wani ke riƙe da shi ko jimillar adadin da ke akwai ba. Ma'aunin kuɗin da ke walat ɗinku bai sauya ba.

Shin ZEC na har yanzu yana da sirri bayan Sapling? Ƙwarai kuwa, kuma yanzu ya fi sauƙin amfani. Sapling ya kiyaye ƙaƙƙarfan sirrin mu'amalar kudi masu kariya ta sirri kuma ya sa su yi sauri da araha har a iya amfani da su a zahiri. Kuɗin da aka ɓoye suna nan a ɓoye kamar yadda suke a da.

Shin dole ne in yi wani abu? Ba a buƙatar ku ɗauki wani mataki a matsayinku na mai riƙe da kuɗi ba. Sapling wata sabunta dokokin Zcash ce da manhajojin wallet da node suka karɓa. Wallet na zamani sun riga sun goyi bayan adireshoshin Sapling.

Menene bambanci tsakanin Sprout da Sapling? Sprout shi ne tsarin farko mai kariya ta sirri, kuma ya yi amfani da da'irar tabbatarwa guda ɗaya mai jinkiri da cin ƙwaƙwalwa sosai. Sapling ya maye gurbinsa da da'irorin Spend da Output masu sauri, ya ƙara viewing keys da adireshoshin karbar kudi iri-iri, kuma ya sa mu'amalar kudi masu kariya ta sirri su yi sauƙi har wayoyi da wallet na na'urar ajiya su iya sarrafa su.

Me ya sa wasu majiyoyi ke cewa 28 ga Oktoba, wasu kuma 29 ga Oktoba? An tsara tsayin fara aiki tun da wuri domin a fara a ranar 28 ga Oktoba, 2018. An haƙo tubalin bayanai da ya jawo sauyin, tubalin bayanai na 419,200, da sassafe ranar 29 ga Oktoba a UTC. A yankunan lokaci da dama na duniya, lokacin yana cikin ranar 28 ga Oktoba. Tubalin bayanai ɗaya ne, kuma lokaci ɗaya ne ta kowace fuska.

Menene viewing key? Viewing key yana ba ku damar raba damar karanta bayanan wallet mai kariya ta sirri. Mai cikakken viewing key ko na mai shigowa zai iya ganin bayanan mu'amalar kudi ta wallet, amma ba zai iya kashe kuɗin da ke cikinsa ba. Duba [Viewing Keys](../zcash-tech/viewing-keys) don ƙarin bayani.

## Gwada fahimtarku

A ƙarƙashin Sprout, me ya sa mutane da yawa suka guji mu'amalar kudi masu kariya ta sirri, kuma ta yaya Sapling ya magance matsalar?

<details>
<summary>Amsa</summary>
A ƙarƙashin Sprout, ƙirƙirar mu'amalar kudi mai kariya ta sirri yana ɗaukar mintuna kuma yana amfani da gigabytes na ƙwaƙwalwa, don haka ya yi jinkiri da nauyi sosai ga yawancin masu amfani, dandalan ciniki da shaguna. Sapling ya kawo da'irorin Spend da Output masu sauri waɗanda suka rage aikin zuwa ƴan daƙiƙa da kusan megabytes 40, wanda ya sa mu'amalar kudi masu kariya ta sirri suka dace da wayoyin yau da kullum da wallet na na'urar ajiya.
</details>

### Albarkatu

- [ZIP 205: Aiwatar da Sabunta Dokokin Cibiyar Sadarwar Sapling](https://zips.z.cash/zip-0205)
- [ZIP 243: Tabbatar da Sa hannun Mu'amalar Kudi don Sapling](https://zips.z.cash/zip-0243)
- [Zcash Shafin sabuntawar Sapling](https://z.cash/upgrade/sapling/)
- [Electric Coin Company: Sanarwar Sapling](https://electriccoin.co/blog/sapling/)
- [Electric Coin Company: Sanar da Sapling MPC](https://electriccoin.co/blog/sapling-mpc/)

### Duba kuma

- [Rukunin ZEC masu kariya ta sirri](../using-zcash/shielded-pools)
- [Viewing Keys](../zcash-tech/viewing-keys)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Zcash Sabunta Dokokin Cibiyar Sadarwa](../start-here/network-upgrades)
- [Wallets](../using-zcash/wallets)
- [Electric Coin Company](../zcash-organizations/electric-coin-company)

---

## Shafuka Masu Alaƙa

- [Viewing Keys](./Viewing_Keys.md) — fasalin raba damar binciken kuɗi da Sapling ya ƙaddamar
- [Sprout](./Sprout.md) — asalin tsarin kariya ta sirri da Sapling ya maye gurbin
- [Blossom](./Blossom.md) — sabuntawa na gaba a jerin (lokacin tubalin bayanai, ba tsarin sirrin kuɗi ba)
- [zk_SNARKS](./zk_SNARKS.md) — fasahar zero-knowledge da ke bayan da'irorin


Jeri: [Fihirisar Sabunta Dokokin Cibiyar Sadarwa](../start-here/network-upgrades) · Na baya: [Overwinter](../zcash-tech/overwinter) · Na gaba: [Blossom](../zcash-tech/blossom)
