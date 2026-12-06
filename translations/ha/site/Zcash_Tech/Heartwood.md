<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Heartwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Heartwood

> Heartwood ya fara aiki a Zcash mainnet a tubalin bayanai na 903,000 (16 ga Yuli, 2020 UTC).

Abin da za ku koya: yadda Heartwood ya ba masu hakar ma'adinan crypto damar karɓar ladan tubalin bayanai kai tsaye zuwa adireshoshin masu kariya ta sirri, da kuma yadda ya sa za a iya tantance proof-of-work na Zcash ta wallet masu sauƙi.

Heartwood sabunta dokokin Zcash ce ta Zcash [](../start-here/network-upgrades), wato hard fork na dokokin yarjejeniyar nodes wanda aka ayyana yadda za a aiwatar da shi a [ZIP 250](https://zips.z.cash/zip-0250). Ta haɗa canje-canjen fasali guda biyu: [ZIP 213](https://zips.z.cash/zip-0213) (Coinbase masu kariya ta sirri) da [ZIP 221](https://zips.z.cash/zip-0221) (FlyClient). Heartwood ita ce sabunta dokokin Zcash ta huɗu mafi girma ta Zcash, kuma [Electric Coin Company](../zcash-organizations/electric-coin-company) da [Zcash Foundation](../zcash-organizations/zcash-foundation) sun goyi bayanta tare. Kamar kowace sabunta dokokin Zcash ta Zcash, ta kafa sabon ID na reshen yarjejeniyar nodes, alama ce da ke ba da kariya daga sake amfani ta hanyoyi biyu, don kada a sake amfani da mu'amalar kudi da aka gina bisa sabbin dokoki a tsohuwar chain, kuma haka nan a akasin haka.

Heartwood tana kunnawa a wani tsayayyen tsayin tubalin bayanai (903,000), ba a wani ƙayyadadden lokacin agogo ba, don haka ainihin mintin da za ku gani a shafin takaitaccen bayanai na iya ɗan bambanta daga wuri zuwa wuri. Tubalin bayanan da kuma lokacin duk ɗaya ne.

Dalilin da ya sa wannan yake da muhimmanci. Masu hakar ma'adinan crypto suna samun sabbin ZEC da aka ƙirƙira a duk lokacin da suka haƙo tubalin bayanai. Kafin Heartwood, sai an tura wannan kuɗin shiga zuwa adireshin bayyane ga jama'a. Kowa zai iya ganin yawan kuɗin da Mai hakar ma'adinan crypto ya samu da inda kuɗin suka tafi daga baya. Heartwood ta ba da damar tura wannan lada kai tsaye zuwa adireshin Mai kariya ta sirri, don haka albashin Mai hakar ma'adinan crypto zai iya kasancewa a ɓoye. Haka kuma ta ba wallet masu sauƙi da sauran blockchain damar tantance proof-of-work na Zcash ba tare da sauke dukkan chain ba.

## Coinbase mai kariya ta sirri

Mu'amalar kudi ta coinbase ita ce mu'amalar kudi ta musamman da ke biyan ladan tubalin bayanai. Kafin Heartwood, dole ne abubuwan da take fitarwa su kasance bayyane ga jama'a, don haka sabbin ZEC da aka ƙirƙira wa Mai hakar ma'adinan crypto suna fara kasancewa a adireshin jama'a. Heartwood ta sauya dokokin yarjejeniyar nodes ta yadda, a kalaman ZIP 213, mu'amalolin kudi na coinbase za su iya ƙunsar abubuwan fitarwa na Sapling. A taƙaice, yanzu masu hakar ma'adinan crypto za su iya karɓar lada kai tsaye zuwa adireshoshin Sapling masu kariya ta sirri. Har yanzu ana goyon bayan abubuwan fitarwa na coinbase da ke bayyane ga jama'a, don haka wannan sabon zaɓi ne, ba tilas ba.

![Before Heartwood a miner's block reward had to go to a transparent public address. After Heartwood coinbase transactions may contain Sapling outputs, so the reward can go straight to a shielded address](/content-images/heartwood-shielded-coinbase-3bf38ae60d.webp)

## Me ya sa aka fara da Sapling

Coinbase mai kariya ta sirri ta shafi abubuwan fitarwa na Sapling ne musamman, kuma akwai dalili. ZIP 213 ya bayyana cewa sabunta dokokin Sapling ta kawo sauye-sauyen gine-gine da ingantuwar aiki waɗanda suka sa ya yiwu a kare kuɗi kai tsaye a cikin mu'amalar kudi ta coinbase. Pool mai kariya ta sirri na asali na Sprout yana buƙatar albarkatu masu yawa sosai don a kare kuɗi a cikin coinbase ɗin. Ingantaccen tsarin tabbatarwa da tsarin Kimar kudi ta sirri na Sapling sun sa hakan ya zama mai amfani. Ita kanta Sapling ta faɗaɗa tsohuwar doka da ta hana abubuwan fitarwa na coinbase masu kariya ta sirri, ta yadda dokar ta shafi abubuwan fitarwa na Sapling ma. Heartwood kuma ta sassauta dokar don a ba su dama. Wannan misali ne mai kyau na yadda sabunta dokokin Zcash ke ginuwa a kan juna: kayan aikin cikin gida na sabunta dokoki ɗaya sukan zama ginshiƙin sabuwa ta gaba.

## FlyClient

Heartwood ta kuma sauya abin da kanun tubalin bayanai ke ɗauka a matsayin commitment. An sake amfani da filin kanun bayanai mai suna hashFinalSaplingRoot, sannan aka sake masa suna zuwa hashLightClientRoot. Yanzu yana ɗauke da tushen wani Mountain Range (MMR) na Merkle, tsari ne mai ci gaba da aka gina bisa bayanan kanun bayanai da ƙarin bayanan tubalan bayanai na baya, kamar tambarin lokaci, maƙasudan wahalar hakar kudaden dijital, tushen Sapling, jimillar aikin hakar kudaden dijital da aka tara, da adadin mu'amalolin kudi. Wannan commitment yana ba wallet mai sauƙi ko wata blockchain damar tantance proof-of-work na Zcash ta amfani da ƙaramin proof wanda girmansa ke ƙaruwa ne kawai a hankali idan tsawon chain ya ƙaru. Amfanin hakan shi ne ingantattun wallet na masu amfani da wallet masu sauƙi da kuma sauƙaƙa haɗin wasu ɓangarori da na tsakanin blockchain daban-daban, domin wallet ba sai ta sauke kowane tubalin bayanai ba kafin ta amince da aikin da ke bayan chain.

![FlyClient flow: each block's header data is committed into a Merkle Mountain Range root (hashLightClientRoot), which lets a light client verify proof-of-work with a small logarithmic-size proof](/content-images/heartwood-flyclient-0c6b5bda0d.webp)

## Matsayin Heartwood

Heartwood mataki ɗaya ne a cikin jerin sabunta dokokin Zcash, kowacce tana ƙara wani ɓangare da wadda za ta biyo baya za ta dogara da shi. Overwinter da Sapling sun zo a 2018, Blossom a 2019, sai Heartwood a 2020 a tubalin bayanai na 903,000. Daga baya Canopy ta biyo a 2020 a tubalin bayanai na 1,046,400. Sapling ita ce muhimmiyar mahada a wannan jerin ga Heartwood: Ingantattun kayan aikin mu'amalolin kudi masu kariya ta sirri da ta kawo su ne sharadin fasaha da ya ba da damar coinbase mai kariya ta sirri.

![Timeline of Zcash upgrades: Overwinter and Sapling in 2018, Blossom in 2019, and Heartwood in 2020](/content-images/heartwood-timeline-99bc79b6e9.webp)

## A taƙaice

- An kunna Heartwood a tubalin bayanai na 903,000 a mainnet (16 ga Yuli, 2020 UTC), bisa ZIP 250, tare da sabon ID na reshen yarjejeniyar nodes don kariya daga sake amfani ta hanyoyi biyu.
- ZIP 213 (Coinbase mai kariya ta sirri): Mu'amalolin kudi na coinbase za su iya ƙunsar abubuwan fitarwa na Sapling, don haka masu hakar ma'adinan crypto za su iya karɓar ladan tubalin bayanai kai tsaye zuwa adireshin Mai kariya ta sirri.
- ZIP 221 (FlyClient): hashLightClientRoot na kanun bayanai yanzu yana ɗauke da commitment na Mountain Range na Merkle, wanda ke ba wallet masu sauƙi damar tantance proof-of-work da proof da girmansu ke ƙaruwa ne kawai a hankali.
- Har yanzu ana goyon bayan abubuwan fitarwa na coinbase da ke bayyane ga jama'a sosai — coinbase mai kariya ta sirri sabon zaɓi ne, ba tilas ba.
- Ana kunnawa ne a wani tsayin tubalin bayanai, ba a wani lokacin agogo ba, don haka ainihin mintin ya bambanta tsakanin shafukan takaitaccen bayanai da yankunan lokaci.

## Bayani na Asali

Kafin Heartwood, sai sabbin ZEC da aka ƙirƙira wa Mai hakar ma'adinan crypto sun fara kasancewa a adireshin bayyane ga jama'a, don haka kowa zai iya lura da kuɗin shigar Mai hakar ma'adinan crypto kuma ya bi sawun inda suka tafi. ZIP 213 ta sassauta dokar yarjejeniyar nodes don mu'amalar kudi ta coinbase ta iya biyan abubuwan fitarwa na Sapling, ta yadda albashin Mai hakar ma'adinan crypto zai kasance a ɓoye tun daga farkon samuwarsa. Ta shafi Sapling ne musamman saboda ingantaccen tsarin tabbatarwa na Sapling ya sa kare kuɗi a cikin coinbase ya zama mai amfani; proof masu nauyi na Sprout ba su dace da hakan ba.

ZIP 221 ta sake amfani da filin kanun bayanai hashFinalSaplingRoot a matsayin hashLightClientRoot. Yanzu yana ɗauke da commitment na Mountain Range na Merkle da aka gina bisa bayanan kanun tubalan bayanai na baya — tambarin lokaci, maƙasudan wahalar hakar kudaden dijital, tushen Sapling, jimillar aikin da aka tara, da adadin mu'amalolin kudi. Ta haka, wallet mai sauƙi ko wata blockchain za ta iya tantance proof-of-work na Zcash da ƙaramin proof maimakon sauke kowane tubalin bayanai.

## Misalin kwatanci

Kafin: Ana manna ranar albashin kowane Mai hakar ma'adinan crypto a allon sanarwa na jama'a — kowa zai iya karanta adadin da kuma sawun kuɗin. Bayan: Ana iya karɓar albashin a cikin ambulan da aka rufe. Kuma kowane sabon tubalin bayanai yanzu yana ɗauke da ƙaramin hatimin kakin zuma da ke taƙaita dukkan tubalan bayanai da suka gabata, don baƙo ya iya tabbatar da dukkan jerin aikin da kallo ɗaya, maimakon karanta kowane shafi.

## Cikakken Bayani

Canjin dokar yana da tarihi: Sapling ta faɗaɗa dokar hana coinbase mai kariya ta sirri ta asali don ta shafi abubuwan fitarwa na Sapling ma, sannan Heartwood ta ɗage wannan takunkumi don a ba su dama — misali ne mai kyau na yadda kayan aikin cikin gida na sabunta dokoki ɗaya suka zama ginshiƙin sabunta dokoki ta gaba. Commitment na MMR yana kawo amfani ga wallet masu sauƙi da haɗin tsakanin blockchain daban-daban, inda a da tantance aikin Zcash ke buƙatar sauke dukkan chain. ID na reshen yarjejeniyar nodes da aka ƙara lokacin kunnawa yana ba da kariya daga sake amfani ta hanyoyi biyu: Ba za a iya sake amfani da mu'amalar kudi da aka gina bisa sabbin dokoki a tsohuwar chain ba, kuma haka nan a akasin haka.

## Kuskuren da aka saba yi

- **Zaton cewa coinbase mai kariya ta sirri ya zama tilas.** Abubuwan fitarwa na coinbase da ke bayyane ga jama'a har yanzu suna aiki; masu hakar ma'adinan crypto ne ke zaɓi.
- **Zaton cewa Sprout na iya karɓar coinbase mai kariya ta sirri.** Abubuwan fitarwa na Sapling ne kawai aka yarda da su — tsarin tabbatarwa na Sprout yana buƙatar albarkatu masu yawa sosai.
- **Yarda da cewa FlyClient ya kawar da buƙatar full node.** Yana yi wa wallet masu sauƙi da masu tantancewa tsakanin blockchain daban-daban hidima; full node har yanzu su ne ginshiƙin network.
- **Neman ƙayyadadden lokacin agogo na kunnawa.** An ayyana kunnawa a tubalin bayanai na 903,000, don haka mintin da agogo ya nuna yana bambanta.
- **Rikita hashLightClientRoot da tsohon hashFinalSaplingRoot.** An sake amfani da wannan filin kuma aka sake masa suna.

## Ƙamus

| Kalma | Ma'ana a sauƙaƙe |
|---|---|
| Sabunta dokokin Zcash (NU) | Sauyin dokokin yarjejeniyar nodes na Zcash da aka tsara tare, wanda ake kunnawa a wani tsayayyen tsayin tubalin bayanai |
| Mu'amalar kudi ta Coinbase | Mu'amalar kudi ta musamman a kowane tubalin bayanai da ke biyan ladan tubalin |
| Adireshin Sapling mai kariya ta sirri | Nau'in adireshin Zcash na sirri da aka gabatar a sabunta dokokin Sapling |
| Coinbase mai kariya ta sirri | Canjin Heartwood da ke ba da damar biyan ladan tubalin bayanai zuwa adireshoshin Sapling masu kariya ta sirri |
| FlyClient | Hanya ce da ke ba wallet masu sauƙi damar tantance proof-of-work ta amfani da ƙananan proof |
| Mountain Range (MMR) na Merkle | Takaitaccen bayani da ke ci gaba da wakiltar tubalan bayanai na baya, wanda kanun tubalin bayanai ke ɗauke da commitment ɗinsa |
| ID na reshen yarjejeniyar nodes | Alama ce da ke nuna dokokin sabunta dokoki da mu'amalar kudi ke bi, kuma ana amfani da ita don kariya daga sake amfani |

## Tambayoyi da Amsoshi

Shin Heartwood tana sauya ZEC nawa ko sirrin kudina? A'a. Heartwood ba ta taɓa kuɗin da kuke da su ba. Ta ƙara wa masu hakar ma'adinan crypto zaɓin karɓar lada zuwa adireshoshin masu kariya ta sirri, kuma ta inganta tallafi ga wallet masu sauƙi. Ba ta shafi ma'aunin kuɗin ku ko mu'amalolin kudi masu kariya ta sirri ba.

Menene coinbase mai kariya ta sirri? Coinbase ita ce mu'amalar kudi da ke biyan ladan tubalin bayanai. Heartwood tana ba da damar tura wannan lada zuwa adireshin Sapling mai kariya ta sirri maimakon adireshin bayyane ga jama'a, don haka kuɗin shigar masu hakar ma'adinan crypto zai iya kasancewa a ɓoye.

Shin dole ne masu hakar ma'adinan crypto su karɓi lada ta hanyar kariya ta sirri yanzu? A'a. Coinbase mai kariya ta sirri zaɓi ne. Har yanzu ana goyon bayan abubuwan fitarwa na coinbase da ke bayyane ga jama'a, don haka masu hakar ma'adinan crypto za su iya zaɓar ɗaya daga cikinsu.

Me ya sa coinbase mai kariya ta sirri ke amfani da Sapling maimakon tsohon pool na Sprout? Saboda ingantaccen tsarin Sapling ya sa kare kuɗi kai tsaye a cikin coinbase ya zama mai amfani. Pool na Sprout na baya yana buƙatar albarkatu masu yawa sosai don yin hakan.

Me ya sauya ga wallet masu sauƙi? Yanzu kanun tubalin bayanai yana ɗauke da commitment na Mountain Range na Merkle bisa tubalan bayanai na baya ta hanyar filin hashLightClientRoot. Wannan yana ba wallet masu sauƙi da sauran blockchain damar tantance proof-of-work na Zcash da ƙananan proof masu girman logarithmic maimakon sauke dukkan chain.

## Gwada fahimtarku

Kafin Heartwood, me ya sa ladan tubalin bayanan da ake biyan Mai hakar ma'adinan crypto yake bayyana ga jama'a, kuma me Heartwood ta sauya?

<details>
<summary>Amsa</summary>

Dole ne abubuwan fitarwa na Coinbase su kasance bayyane ga jama'a, don haka ladan da aka ƙirƙira wa Mai hakar ma'adinan crypto yana sauka a adireshin bayyane ga jama'a wanda kowa zai iya dubawa. Heartwood ta sauya dokokin yarjejeniyar nodes (ZIP 213) don mu'amalolin kudi na coinbase su iya ƙunsar abubuwan fitarwa na Sapling, ta ba masu hakar ma'adinan crypto damar karɓar ladansu kai tsaye zuwa adireshoshin masu kariya ta sirri.
</details>

### Albarkatu

[ZIP 250: Aiwayar sabunta dokokin Heartwood](https://zips.z.cash/zip-0250)

[ZIP 213: Coinbase mai kariya ta sirri](https://zips.z.cash/zip-0213)

[ZIP 221: FlyClient - Sauye-sauye a matakin yarjejeniyar nodes](https://zips.z.cash/zip-0221)

[Heartwood sabunta dokokin Zcash](https://z.cash/upgrade/heartwood/)

### Duba kuma

[Zcash Sabunta dokokin Zcash](../start-here/network-upgrades)

[Rukunin ZEC masu kariya ta sirri](../using-zcash/shielded-pools)

[Wallet](../using-zcash/wallets)

[zk-SNARKs](../zcash-tech/zk-snarks)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

[Zcash Foundation](../zcash-organizations/zcash-foundation)

---

## Shafuka Masu Alaƙa

- [Sapling](./Sapling.md) — ingantattun kayan aikin da suka sa coinbase mai kariya ta sirri ta yiwu
- [Canopy](./Canopy.md) — sabunta dokoki ta gaba a cikin jerin
- [Full Nodes](./Full_Nodes.md) — abin da cikakken tantancewa ke ci gaba da bayarwa
- [Abin da Mai Binciken Tubalin Bayanai Zai Iya Gani](./What_a_Block_Explorer_Can_See.md) — abin da coinbase da ke bayyane ga jama'a ko mai kariya ta sirri ke bayyanawa


Jeri: [Fihirisar sabunta dokokin Zcash](../start-here/network-upgrades) · Na baya: [Blossom](../zcash-tech/blossom) · Na gaba: [Canopy](../zcash-tech/canopy)
