<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Heartwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Heartwood

Heartwood ya fara aiki a kan mainnet na Zcash a tubalin bayanai na 903,000 (16 ga Yuli, 2020 UTC).

> **Tarihin da aka adana.** Wannan shafi yana bayyana Heartwood kamar yadda yake a lokacin da aka fara amfani da shi a ranar 16 ga Yuli, 2020. Sabbin sabunta dokokin Zcash na baya na iya sauya waɗannan ƙa'idoji. Don ganin halin da ake ciki yanzu, duba [Sabunta Dokokin Zcash](/start-here/network-upgrades).

Heartwood wata Zcash [sabunta dokokin Zcash](../start-here/network-upgrades) [network upgrade] ce, rarrabuwar chain mai tsauri bisa ƙa’idojin yarjejeniyar nodes [consensus], wadda aka ayyana yadda za a aiwatar da ita a cikin [ZIP 250](https://zips.z.cash/zip-0250). Ta haɗa sauye-sauyen fasali guda 2: [ZIP 213](https://zips.z.cash/zip-0213) (Mai kariya ta sirri [Shielded] Coinbase) da [ZIP 221](https://zips.z.cash/zip-0221) (FlyClient). Heartwood ita ce sabunta dokokin Zcash ta huɗu mafi girma ta Zcash, kuma [Electric Coin Company](../zcash-organizations/electric-coin-company) da [Zcash Foundation](../zcash-organizations/zcash-foundation) sun goyi bayanta tare. Kamar kowace sabuntawa ta Zcash, ta kafa sabon ID na reshen yarjejeniyar nodes, wata alama da ke ba da kariya daga sake aiwatarwa ta hanyoyi biyu, ta yadda ba za a iya sake aiwatar da mu'amalar kudi [transaction] da aka gina bisa sabbin dokoki a kan tsohuwar chain ba, kuma haka ma akasin haka.

An kunna Heartwood a takamaiman tsayin tubalin bayanai (903,000), ba a wani takamaiman lokacin agogo ba.

## A taƙaice

| | |
|---|---|
| **An kunna** | Tubalin bayanai na Mainnet 903,000, 16 ga Yuli, 2020 (UTC) |
| **Wanda ya tura** | [ZIP 250](https://zips.z.cash/zip-0250) |
| **ID ɗin reshen yarjejeniyar nodes** | f5b9230b |
| **Coinbase mai kariya ta sirri** | [ZIP 213](https://zips.z.cash/zip-0213): Ana iya biyan masu hakar ma'adinan crypto zuwa outputs na Sapling. Adireshin karbar kudi da ƙimar kuɗin bayyane suke ga jama'a. |
| **FlyClient** | [ZIP 221](https://zips.z.cash/zip-0221): Headers na tubalin bayanai suna ɗauke da commitment ga Merkle Mountain Range domin proofs na wallet Mai sauki su kasance ƙanana |
| **Wanda ya tallafa** | Electric Coin Company da Zcash Foundation |
| **Coinbase bayyane ga jama'a** | Har yanzu an yarda da shi, saboda haka biyan kudi mai kariya ta sirri zaɓi ne |

## Muhimmancinsa

Masu hakar ma'adinan crypto suna samun sabbin ZEC da ake ƙirƙira duk lokacin da suka haƙo tubalin bayanai. Kafin Heartwood, dole ne a saka wannan kuɗin shiga a adireshin karɓar kuɗi bayyane ga jama'a. Kowa zai iya kallon adadin kuɗin da mai haƙar ma'adinan crypto ya samu da kuma inda kuɗin suka tafi daga baya. Heartwood ta ba da damar saka wannan lada a adireshin karɓar kuɗi na Sapling mai kariya ta sirri maimakon haka. Ba a ɓoye ladan kanta: ZIP 213 na buƙatar adireshin karɓar kuɗi da ƙimar kuɗin su kasance bayyane ga jama'a. Abin da kariyar sirri ke sauyawa shi ne, kashe kuɗin daga baya ba zai bayyana lokacin da aka motsa su ba. Heartwood ta kuma sauya kanun tubalin bayanai domin su tallafa wa FlyClient, wanda ke ba wallet Mai sauki damar tabbatar da proof-of-work ta amfani da ƙananan proofs sosai.

## Coinbase mai kariya ta sirri

Mu'amalar kudi ta coinbase ita ce mu'amala ta musamman da ke biyan ladan tubalin bayanai. Kafin Heartwood, dole ne sakamakonta ya kasance bayyane ga jama'a, don haka sabbin ZEC da aka ƙirƙira wa mai haƙar ma'adinan crypto koyaushe suna fara rayuwarsu a adireshin karɓar kuɗi na jama'a. Heartwood ta sauya ƙa'idojin yarjejeniyar nodes ta yadda, kamar yadda ZIP 213 ya bayyana, mu'amalolin kudi na coinbase za su iya ƙunsar sakamakon Sapling. A sauƙaƙe, yanzu masu hakar ma'adinan crypto za su iya karɓar lada kai tsaye a adireshoshin Sapling masu kariya ta sirri. Har yanzu ana tallafa wa sakamakon coinbase bayyane ga jama'a, don haka wannan sabon zaɓi ne, ba sauyin tilas ba. Sai dai ba a ɓoye sabon sakamakon: ZIP 213 na buƙatar a iya dawo da shi ta amfani da tsayayyen viewing key na fita, don haka adireshoshin karɓar kuɗi da ƙimomin kuɗinsu a bayyane suke ga jama'a, kuma masu hakar ma'adinan crypto za su iya saka rubutun da ke gane su a filin sakon sirri. Sai kashe ladan daga baya ne ba ya da alaƙa da asalin sa. Bayan NU5, adireshoshin Orchard ma sun fara aiki da coinbase.

![Before Heartwood a miner's block reward had to go to a transparent public address. After Heartwood coinbase transactions may contain Sapling outputs, so the reward can go straight to a shielded address](/content-images/heartwood-shielded-coinbase-3bf38ae60d.webp)

## Dalilin da ya sa aka fara da Sapling

Coinbase mai kariya ta sirri na nufin sakamakon Sapling ne kawai, kuma akwai dalilin haka. ZIP 213 ya bayyana cewa sabunta dokokin Zcash ta Sapling ta kawo sauye-sauyen tsarin gini da ingantattun ayyuka waɗanda suka sa ya yiwu a kare kuɗi ta sirri kai tsaye a cikin mu'amalar kudi ta coinbase. An hana coinbase mai kariya ta sirri a baya, a wani ɓangare domin sauƙaƙa aiwatarwa da kuma saboda mu'amalolin kudi masu kariya ta sirri suna buƙatar albarkatu masu yawa. Ingantattun ayyukan Sapling sun sa hakan ya yiwu. Ita kanta Sapling ta faɗaɗa tsohuwar ƙa'idar da ta hana sakamakon coinbase mai kariya ta sirri, ta yadda ta shafi sakamakon Sapling ma, kuma Heartwood ta sassauta wannan ƙa'ida domin a yarda da su. Wannan kyakkyawan misali ne na yadda sabunta dokokin Zcash na Zcash ke ginuwa a kan juna: tsarin aikin sabuntawa ɗaya ya zama tubalin ginin na gaba.

## FlyClient

Heartwood ta kuma sauya abin da kanun tubalin bayanai ke ɗauke da commitment. An sake amfani da filin kanun bayanai mai suna hashFinalSaplingRoot, aka kuma sauya masa suna zuwa hashLightClientRoot. Yanzu yana ɗauke da tushen Mountain Range Merkle (MMR), wani tsari mai ci gaba da aka gina bisa bayanan kanun tubalin bayanai da metadata na tubalan bayanai tun lokacin da sabunta dokokin Zcash ta baya ta fara aiki, kamar tambura na lokaci, ƙimomin wahalar hakar ma'adinai, tushen Sapling, aikin da aka tara, da ƙididdigar mu'amalolin kudi. ZIP 221 ya ce wannan yana rage yawan kanun bayanai da wallet Mai sauki ke buƙata daga adadin da ya ƙaru daidai da tsawon chain zuwa adadin da ke ƙaruwa a hankali, tare da tabbatarwa da ke da babban yiwuwar zama daidai. Ya kuma lura cewa ƙananan proofs na iya ba da damar Zcash SPV proofs a wasu chain. Daga baya NU5 ta sake sauya sunan filin zuwa hashBlockCommitments (ZIP 244).

![FlyClient flow: each block's header data is committed into a Merkle Mountain Range root (hashLightClientRoot), which lets a light client verify proof-of-work with a small logarithmic-size proof](/content-images/heartwood-flyclient-0c6b5bda0d.webp)

## Matsayin Heartwood

Heartwood mataki ɗaya ne a jerin sabunta dokokin Zcash na Zcash, inda kowace ke ƙara wani ɓangare da na gaba zai dogara da shi. Overwinter da Sapling sun zo a 2018, Blossom a 2019, sannan Heartwood a 2020 a tubalin bayanai na 903,000. Canopy ta biyo baya a ƙarshen 2020 a tubalin bayanai na 1,046,400. Sapling ita ce muhimmiyar mahaɗa a cikin wannan jerin dangane da Heartwood: ingantattun ayyukanta ne ZIP 213 ya ambata a matsayin abin da ya sa coinbase mai kariya ta sirri ya yiwu.

![Timeline of Zcash upgrades: Overwinter and Sapling in 2018, Blossom in 2019, and Heartwood in 2020](/content-images/heartwood-timeline-99bc79b6e9.webp)

## Bayani na Asali

Kafin Heartwood, sabbin ZEC da aka ƙirƙira wa mai haƙar ma'adinan crypto dole ne su fara rayuwarsu a adireshin karɓar kuɗi bayyane ga jama'a, don haka kowa zai iya kallon kuɗin shigar mai haƙar ma'adinan crypto da bin diddigin inda kuɗin suka tafi. ZIP 213 ta sassauta ƙa'idar yarjejeniyar nodes domin mu'amalar kudi ta coinbase ta iya biyan sakamakon Sapling, ta yadda kuɗin da mai haƙar ma'adinan crypto ya samu za su kasance na sirri tun daga farkon samuwarsu. Ta shafi Sapling ne kawai domin ingantaccen tsarin samar da proof na Sapling ya sa kare kuɗi ta sirri a cikin coinbase ya zama mai yiwuwa; proofs masu tsadar albarkatu na Sprout ba su dace da hakan ba.

ZIP 221 ta sake amfani da filin kanun bayanai hashFinalSaplingRoot a matsayin hashLightClientRoot. Yanzu yana ɗauke da commitment na Mountain Range Merkle da aka gina bisa bayanan kanun tubalan bayanai na baya — tambura na lokaci, ƙimomin wahalar hakar ma'adinai, tushen Sapling, aikin da aka tara, da ƙididdigar mu'amalolin kudi. Hakan yana ba wallet Mai sauki ko wata chain damar tabbatar da proof-of-work na Zcash ta amfani da ƙaramin proof maimakon sauke kowane tubalin bayanai.

## Misalin gani

Kafin: Ana liƙa ranar albashin kowane mai haƙar ma'adinan crypto a allon sanarwa na jama'a — kowa zai iya karanta adadin kuɗin da kuma sawun inda suka tafi. Bayan: Ana iya karɓar albashi a cikin ambulan da aka rufe. Kuma yanzu kowane sabon tubalin bayanai yana ɗauke da ƙaramin hatimin kakin zuma da ke taƙaita dukkan tubalan bayanan da suka gabace shi, don baƙo ya iya tabbatar da dukkan jerin aikin ta kallo ɗaya maimakon karanta kowane shafi.

## Ƙarin Bincike

Wannan sauyin ƙa'ida yana da tarihi: Sapling ta faɗaɗa haramcin farko na coinbase mai kariya ta sirri, ta yadda ya shafi sakamakon Sapling ma, sannan Heartwood ta ɗage wannan takaitawar domin a yarda da su — kyakkyawan misali ne na yadda tsarin aikin sabuntawa ɗaya ke zama tubalin ginin sabuntawa na gaba. Commitment na MMR yana da amfani ga wallet masu sauƙi da haɗin kai tsakanin blockchain daban-daban, inda tabbatar da aikin Zcash a baya ke buƙatar sauke dukkan chain. Lambar reshen yarjejeniyar nodes da aka ƙara lokacin kunnawa tana ba da kariyar sake aika mu'amala ta hanyoyi biyu: ba za a iya sake aika mu'amalar kudi da aka gina bisa sabbin ƙa'idoji a kan tsohuwar chain ba, haka ma akasin haka.

## Kurakurai da aka saba yi

- **Zaton cewa an wajabta coinbase mai kariya ta sirri.** Har yanzu ana iya amfani da sakamakon coinbase bayyane ga jama'a; masu hakar ma'adinan crypto ne ke zaɓa.
- **Zaton cewa Sprout na iya karɓar coinbase mai kariya ta sirri.** Sakamakon Sapling ne kawai aka yarda da shi — samar da proof na Sprout yana buƙatar albarkatu masu yawa sosai.
- **Zaton cewa FlyClient na kawar da buƙatar full nodes.** Yana taimaka wa wallet masu sauƙi da masu tabbatarwa tsakanin blockchain daban-daban; full nodes har yanzu su ne ginshiƙin cibiyar sadarwa.
- **Neman takamaiman lokacin agogo na kunnawa.** An ayyana kunnawar a tubalin bayanai na 903,000, saboda haka lokacin da agogo ke nunawa ya bambanta.
- **Rudani tsakanin hashLightClientRoot da tsohon hashFinalSaplingRoot.** An sake amfani da filin ɗaya kuma aka sauya masa suna.

## Ƙamus

| Kalma | Ma'anarta a sauƙaƙe |
|---|---|
| Sabunta dokokin Zcash (NU) | Sauyin da aka tsara tare ga ƙa'idojin yarjejeniyar nodes na Zcash, wanda ake kunnawa a takamaiman tsayin tubalin bayanai |
| Mu'amalar kudi ta Coinbase | Mu'amala ta musamman a kowane tubalin bayanai da ke biyan ladan tubalin bayanai |
| Adireshin Sapling mai kariya ta sirri | Nau'in adireshin karɓar kuɗi mai zaman kansa na Zcash, wanda sabunta dokokin Zcash ta Sapling ta gabatar |
| Coinbase mai kariya ta sirri | Sauyin Heartwood da ke ba da damar biyan ladan tubalin bayanai zuwa adireshoshin Sapling masu kariya ta sirri |
| FlyClient | Hanya da ke ba wallet masu sauƙi damar tabbatar da proof-of-work ta amfani da ƙananan proofs |
| Mountain Range Merkle (MMR) | Taƙaitaccen bayanin tubalan bayanai na baya da kanun tubalin bayanai ke ɗauke da commitment ɗinsa |
| Lambar reshen yarjejeniyar nodes | Alamar da ke nuna ƙa'idojin sabuntawa da mu'amalar kudi ke bi, wadda ake amfani da ita don kariyar sake aika mu'amala |

## Tambayoyin da aka saba yi

<FaqItem q="Shin Heartwood zai sauya ZEC na ko sirrin kudina?">

A'a. Heartwood bai taɓa kuɗin da kuke da su ba. Ya ƙara wa masu hakar ma'adinan crypto zaɓin karɓar lada cikin adireshoshin karɓar kuɗi masu kariya ta sirri, kuma ya inganta tallafin wallet masu sauƙi. Ba a shafi ma'aunin kuɗin ku da mu'amalolin kudinku masu kariya ta sirri ba.

</FaqItem>

<FaqItem q="Menene coinbase mai kariya ta sirri?">

Coinbase ita ce mu'amalar kudi da ke biyan ladan tubalin bayanai. Heartwood ta ba da damar saka wannan lada a adireshin Sapling mai kariya ta sirri maimakon adireshin karɓar kuɗi bayyane ga jama'a. Adireshin karɓar kuɗi da ƙimar kuɗin sakamakon suna bayyane ga jama'a.

</FaqItem>

<FaqItem q="Shin dole ne masu hakar ma'adinan crypto su karɓi lada cikin adireshoshin masu kariya ta sirri yanzu?">

A'a. Coinbase mai kariya ta sirri na zaɓi ne. Har yanzu ana tallafa wa sakamakon coinbase bayyane ga jama'a, don haka masu hakar ma'adinan crypto za su iya zaɓar ko wanne.

</FaqItem>

<FaqItem q="Me ya sa coinbase mai kariya ta sirri ke amfani da Sapling maimakon tsohon pool na Sprout?">

Domin ingantattun ayyukan Sapling sun sa hakan ya yiwu. An kuma faɗaɗa haramcin farko na coinbase mai kariya ta sirri ya shafi sakamakon Sapling, domin sauƙaƙa sabuntawar da ta gabata, sannan Heartwood ta ɗage haramcin.

</FaqItem>

<FaqItem q="Me ya sauya wa wallet masu sauƙi?">

Yanzu kanun tubalin bayanai yana ɗauke da commitment na Mountain Range Merkle kan tubalan bayanai na baya ta hanyar filin hashLightClientRoot. Wannan yana ba wallet masu sauƙi da wasu chain damar tabbatar da proof-of-work na Zcash ta amfani da proofs masu girman logarithmic maimakon buƙatar kowane kanun tubalin bayanai.

</FaqItem>

## Gwada fahimtarku

**Kafin Heartwood, me ya sa ladan tubalin bayanai da aka biya wa mai haƙar ma'adinan crypto yake bayyana ga jama'a, kuma me Heartwood ta sauya?**

Dole ne sakamakon Coinbase ya kasance bayyane ga jama'a, don haka sabon ladan da aka ƙirƙira wa mai haƙar ma'adinan crypto koyaushe yana shiga adireshin karɓar kuɗi na jama'a bayyane ga jama'a wanda kowa zai iya dubawa. Heartwood ta sauya ƙa'idojin yarjejeniyar nodes (ZIP 213) ta yadda mu'amalolin kudi na coinbase za su iya ƙunsar sakamakon Sapling, wanda ke ba masu hakar ma'adinan crypto damar karɓar ladansu kai tsaye a adireshoshin karɓar kuɗi masu kariya ta sirri.

## Bayanai da albarkatu

- [ZIP 250: Yadda aka aiwatar da sabunta dokokin Zcash ta Heartwood](https://zips.z.cash/zip-0250)
- [ZIP 213: Coinbase Coinbase mai kariya ta sirri](https://zips.z.cash/zip-0213)
- [ZIP 221: FlyClient - Sauye-sauyen matakin yarjejeniyar nodes](https://zips.z.cash/zip-0221)
- [Heartwood sabunta dokokin Zcash](https://z.cash/upgrade/heartwood/)

## Duba kuma

- [Zcash Sabunta Dokokin Zcash](../start-here/network-upgrades)
- [Rukunin ZEC masu kariya ta sirri](../using-zcash/shielded-pools)
- [Wallet](../using-zcash/wallets)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Electric Coin Company](../zcash-organizations/electric-coin-company)
- [Zcash Foundation](../zcash-organizations/zcash-foundation)

## Shafuka Masu Alaƙa

- [Sapling](./Sapling.md) — ingantaccen tsarin aikin da ya sa coinbase mai kariya ta sirri ya yiwu
- [Canopy](./Canopy.md) — sabuntawa ta gaba a cikin jerin
- [Full Nodes](./Full_Nodes.md) — abin da cikakkiyar tantancewa ke ci gaba da bayarwa
- [Abin da Mai Binciken Block Zai Iya Gani](./What_a_Block_Explorer_Can_See.md) — abin da coinbase bayyane ga jama'a da coinbase mai kariya ta sirri ke bayyana

---

Jeri: [Fihirisar Sabunta Dokokin Zcash](../start-here/network-upgrades) · Na baya: [Blossom](../zcash-tech/blossom) · Na gaba: [Canopy](../zcash-tech/canopy)
