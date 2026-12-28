<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Blossom.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Blossom

Blossom ya sa tubalan bayanai (block) na Zcash su zo da kusan ninki biyu cikin sauri, ba tare da canza yawan ZEC da cibiyar sadarwa ke ƙirƙira a kan lokaci ba. Ya fara aiki a kan mainnet a tubalin bayanai 653,600 a ranar 11 ga Disamba, 2019 (UTC).

> **Bayanan tarihi.** Wannan shafi ya bayyana Blossom kamar yadda yake a lokacin da ya fara aiki a ranar 11 ga Disamba, 2019. Sabunta dokokin Zcash (network upgrade) na gaba na iya canza waɗannan dokoki. Don halin yanzu, duba [Sabunta Dokokin Zcash](/start-here/network-upgrades).

## Kallo a taƙaice

| | Kafin Blossom | Bayan Blossom |
|---|---|---|
| **Lokacin da ake nema tsakanin tubalan bayanai** | daƙiƙa 150 | daƙiƙa 75 |
| **Ladan tubalin bayanai** | Cikakken lada | Rage da rabi |
| **Tazarar rage ladan toshe da rabi (halving)** | 840,000 tubalan bayanai | 1,680,000 tubalan bayanai |
| **ZEC da ake ƙirƙira a kowace raka'a na lokaci** | Ba a canza ba | Ba a canza ba |

Blossom [sabunta dokokin Zcash](../start-here/network-upgrades) ne na Zcash, wanda [ZIP 206](https://zips.z.cash/zip-0206) suka tura. Babban canjin yarjejeniyar nodes (consensus) nasa an bayyana shi a cikin [ZIP 208](https://zips.z.cash/zip-0208). Electric Coin Company suka jagoranci kuma suka sanar da shi.

## Me ya sa yake da muhimmanci

Idan kun aika ZEC, kuna jira tubalin bayanai don tabbatar da shi. Blossom ya rage tsammanin jira na farkon tabbacin da rabi kuma ya ba chain damar ɗaukar ƙarin mu'amaloli (transaction) a cikin lokaci guda. Ya yi haka ba tare da ƙirƙirar ƙarin ZEC ba kuma ba tare da canza lokacin rage ladan toshe da rabi nan gaba ba.

## Tubalan bayanai masu sauri

Tazarar da ake nema tsakanin tubalan bayanai ita ce lokacin da cibiyar sadarwa ke nema tsakanin tubali ɗaya da na gaba. Blossom ya saukar da ita daga daƙiƙa 150 zuwa daƙiƙa 75 ([ZIP 208](https://zips.z.cash/zip-0208)). Ana samun tubalan bayanai ta hanyar proof of work, don haka tazarar ainihi tana bambanta, amma manufar ita ce yanzu tubali ɗaya kusan kowane daƙiƙa 75.

Abubuwa biyu suna biye:

1. **Ƙarin ƙarfi.** Tubalan bayanai suna zuwa kusan ninki biyu sau da yawa, don haka chain na iya ɗaukar kusan ninki biyu na mu'amaloli a kowace raka'a na lokaci.
2. **Farkon tabbaci cikin sauri.** Ba ku jira daɗewa sosai don tubali na gaba ba.

![Before Blossom the block target was 150 seconds with slower confirmations and lower throughput. After Blossom the target is 75 seconds with faster confirmations and roughly double the throughput](/content-images/blossom-block-spacing-50b6bfbacc.webp)

## Kiyaye fitarwa a daidai

Tubalan bayanai masu sauri suna tayar da tambaya: idan Zcash ya yi ninki biyu na tubalan kuma kowanne har yanzu yana biyan lada iri ɗaya, cibiyar sadarwa za ta ƙirƙiri ZEC da ninki biyu cikin sauri. Blossom yana guje wa hakan ta matakai biyu:

1. Ya **rage ladan toshe da rabi** da ake biya a kowane tubali.
2. Ya **ninka tazarar rage ladan toshe da rabi**, daga tubalan bayanai 840,000 zuwa 1,680,000 ([ZIP 208](https://zips.z.cash/zip-0208)).

Ninki biyu na tubalan, kowanne yana biya rabi, suna haɗuwa zuwa ZEC iri ɗaya a kowace raka'a na lokaci. Jadawalin samarwa da lokacin rage ladan toshe da rabi nan gaba, a ainihin lokaci, ba su canza ba.

![How Blossom keeps issuance steady: 75 second blocks arrive twice as often, the per-block reward is halved, the halving interval is doubled, so total emission over time stays the same](/content-images/blossom-emission-balance-f2443e29ab.webp)

## Sabunta dokokin Zcash na tilas

Blossom canjin yarjejeniyar nodes ne na gefe biyu, don haka kowane node dole ne ya sabunta domin ya ci gaba da bin chain ɗin ([ZIP 206](https://zips.z.cash/zip-0206)). Ya fara aiki a tubalin bayanai 653,600 kuma yana ɗauke da nasa branch id na yarjejeniyar nodes (consensus branch id), tambari da ke ba nodes da mu'amaloli damar tabbatar da cewa suna bin dokokin Blossom. Ya yi amfani da hanyar sabunta dokokin Zcash ta yau da kullum ta Zcash ([ZIP 200](https://zips.z.cash/zip-0200)).

## Inda Blossom ya shiga

Blossom shine sabunta dokokin Zcash na uku na Zcash, bayan Overwinter da Sapling kuma kafin Heartwood da Canopy. Sapling ya sake fasalin fasahar kariyar sirri (shielded cryptography). Blossom ya shafi ƙarfin sarrafa mu'amaloli (scaling) da sauri, kuma bai ƙara sabbin fasalolin sirrin kudi (privacy) ba.

## Ƙamus na kalmomi

| Kalma | Bayani cikin sauƙi |
|---|---|
| Tazarar da ake nema tsakanin tubalan bayanai | Lokacin da cibiyar sadarwa ke nema tsakanin tubali ɗaya da na gaba |
| Ladan tubalin bayanai | Sabbin ZEC da ake ƙirƙira kuma ake biya yayin da ake hakar kowane tubali (mining) |
| Tazarar rage ladan toshe da rabi | Yawan tubalan bayanai da ke wucewa tsakanin kowace ragewa da rabi na ladan tubalin bayanai |
| Branch id na yarjejeniyar nodes | Tambari da ke nuna waɗanne dokokin cibiyar sadarwa ne node ko mu'amalar kudi ke bi |
| Canjin yarjejeniyar nodes na gefe biyu | Canjin doka wanda kowane node dole ne ya karɓa domin ya ci gaba da kasancewa a cibiyar sadarwa |
| Sabunta dokokin Zcash (NU) | Canji mai haɗin kai ga dokokin yarjejeniyar nodes na Zcash, wanda ake kunna shi a wani tsayin tubali da aka tsara |

## Tambayoyi na yau da kullum

<FaqItem q="Shin Blossom yana canza yawan ZEC da ke wanzu ko lokacin da rage ladan toshe da rabi ke faruwa?">

A'a. An rage ladan kowane tubali da rabi kuma an ninka tazarar rage ladan toshe da rabi a lokaci guda, don haka adadin ZEC da ake ƙirƙira a kowace raka'a na lokaci, da lokacin rage ladan toshe da rabi nan gaba, sun kasance iri ɗaya.

</FaqItem>

<FaqItem q="Shin Blossom yana canza ZEC na ko sirrin kudi na?">

A'a. Blossom ya canza lokacin tubalan bayanai da lissafin lada. Bai taɓa ma'aunin ku ba ko mu'amalolin ku masu kariya ta sirri.

</FaqItem>

<FaqItem q="Menene daƙiƙa 75 ke nufi da gaske?">

Manufa ce, ba tabbaci ba. Ana samun tubalan bayanai ta hanyar proof of work, don haka tazarar ainihi tsakanin tubalan bayanai tana bambanta. Cibiyar sadarwa tana neman ɗaya kusan kowane daƙiƙa 75 maimakon kowane daƙiƙa 150.

</FaqItem>

<FaqItem q="Shin dole ne in yi wani abu sa'ad da Blossom ya fara aiki?">

Idan kun gudanar da full node, dole ne ku sabunta shi, saboda Blossom ya kasance tilas. Idan kun yi amfani da wallet, kuna buƙatar sigar da ke goyan bayan sabbin dokokin.

</FaqItem>

<FaqItem q="Me ya sa ake rage ladan tubalin bayanai da rabi kwata-kwata?">

Saboda tubalan bayanai yanzu suna zuwa da ninki biyu cikin sauri. Rage ladan kowane tubali da rabi yana hana cibiyar sadarwa ƙirƙirar ZEC da ninki biyu cikin sauri.

</FaqItem>

## Gwada fahimtarku

**Blossom ya sa tubalan bayanai na Zcash su zo kusan ninki biyu sau da yawa. Me ya sa hakan bai ninka adadin da ake ƙirƙirar sabbin ZEC ba?**

Saboda Blossom ya kuma rage ladan da ake biya a kowane tubali da rabi kuma ya ninka tazarar rage ladan toshe da rabi. Ninki biyu na tubalan, kowanne yana biya rabi, suna haɗuwa zuwa adadin ZEC iri ɗaya a kowace raka'a na lokaci.

## Albarkatu

- [ZIP 208: Tazarar da ake nema tsakanin tubalan bayanai gajere](https://zips.z.cash/zip-0208)
- [ZIP 206: Sanya Sabunta Dokokin Zcash na Blossom](https://zips.z.cash/zip-0206)
- [Blossom Sabunta Dokokin Zcash](https://z.cash/upgrade/blossom/)
- [Blossom Sabunta Yana Inganta Sauri, Ƙarfin Sarrafa Mu'amaloli, da Ƙarfi (Electric Coin Company)](https://electriccoin.co/blog/blossom-upgrade-improves-speed-scalability-capacity/)

## Duba kuma

- [Zcash Sabunta Dokokin Zcash](../start-here/network-upgrades)
- [Zcash Manufar Kuɗi](../start-here/zcash-monetary-policy)
- [Menene ZEC da Zcash](../start-here/what-is-zec-and-zcash)
- [Full Nodes](../zcash-tech/full-nodes)
- [NU6.1](../zcash-tech/nu6-1)

---

Jerin: [Index na Sabunta Dokokin Zcash](../start-here/network-upgrades) · Na baya: [Sapling](../zcash-tech/sapling) · Na gaba: [Heartwood](../zcash-tech/heartwood)
