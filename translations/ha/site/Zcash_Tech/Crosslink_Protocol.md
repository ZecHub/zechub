<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslink Protocol

Crosslink wani tsari ne da aka gabatar domin mataki na gaba na yarjejeniyar nodes [consensus] ta Zcash: haɗaɗɗiyar hanyar Proof-of-Work (PoW) da Proof-of-Stake (PoS). Masu hakar ma'adinan crypto [miners] suna ci gaba da samar da tubalan bayanai [blocks], kuma rukuni na masu tabbatarwa da suka kulle kuɗi suna ƙara wani mataki na biyu wanda ke tabbatar da tubalan bayanai a karshe. Shielded Labs ne ke haɓaka shi.

> **Matsayi:** Crosslink shawara ce. Ba ya aiki a babban hanyar sadarwa [mainnet] ta Zcash, kuma sai an bi tsarin tafiyar da mulki [governance] na yau da kullum na Zcash tukuna. A yau yana aiki a Shielded Labs' Feature Net, wata hanyar sadarwar gwaji ta jama'a.

## A taƙaice

| | |
|---|---|
| **Menene shi** | Haɗaɗɗiyar ƙirar PoW/PoS da ke haɗa PoW da tsarin Byzantine Fault Tolerance (BFT) |
| **Babban tabbaci** | Tabbacin karshe muddin ko dai PoW ko PoS ya kasance cikin aminci |
| **Littattafan rajista guda biyu** | Littafin rajista da aka tabbatar a karshe (`LOG_fin`) da littafin rajista mai ƙarancin jinkiri (`LOG_ba`) |
| **Tsarin kariya** | Yanayin Tsaro yana dakatar da ayyukan tattalin arziki idan tabbatarwa ta karshe ta ja baya sosai |
| **Raba lada (shawara ta yanzu)** | 40% ga masu hakar ma'adinan crypto / 40% ga PoS (36% ga masu kulle kuɗi, 4% ga masu tabbatar da karshe) / 20% ga Dev Fund |
| **Wa yake gina shi** | Shielded Labs, tare da abokan hulɗa kamar ZODL |
| **Inda yake aiki** | Crosslink Feature Net (hanyar sadarwar gwaji) |

## Me ya sa ƙira haɗaɗɗiya

- **Rage dogaro da kayan aikin hakar kudaden dijital.** Kulle kudin crypto domin samun lada [staking] yana ba ƙarin masu riƙe da tsabar kuɗi damar taimakawa wajen kare hanyar sadarwa, maimakon masu gudanar da ASIC na musamman kawai.
- **Ingantaccen tsaro.** Masu tabbatarwa da suka kulle kuɗi suna ƙara kariya daga sake tsara chain da hare-haren 51%.
- **Rage amfani da makamashi.** Wani ɓangare na tsaro yana motsawa daga lissafi zuwa kuɗin da aka kulle.
- **Hanya a hankali.** Haɗaɗɗiyar hanya mataki ne na farko zuwa PoS tsantsa. Tana ba hakar kudaden dijital da kulle kudin crypto domin samun lada damar kasancewa tare, kuma tana iyakance haɗari yayin da kuɗin masu tabbatarwa da amincewa ke ƙaruwa. Ethereum ya gudanar da makamanciyar hanya a samarwa.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Yadda yake aiki

Crosslink yana bai wa Zcash ra'ayoyi biyu na chain ɗaya:

- **Littafin rajista da aka tabbatar a karshe (`LOG_fin`).** Da zarar tubalin bayanai yana cikinsa, ba zai koma baya ba, muddin ko dai tsarin BFT ko PoW chain ya kasance cikin aminci. Yana ci gaba da aiki har ma yayin rarrabuwar hanyar sadarwa, tare da jinkirin da ya ɗan fi ninkin jinkirin sarkar tubalan [blockchain] ta Zcash yanzu don tabbatattun ma'amaloli iri ɗaya.
- **Littafin rajista mai ƙarancin jinkiri (`LOG_ba`).** Wannan shi ne ra'ayi mai sauri. Yana ƙara wa littafin rajista da aka tabbatar a karshe ba fiye da tubalan bayanai *L* ba, kuma tsaronsa da jinkirinsa ba su fi na Zcash na yau muni ba. A cikin sauƙaƙaƙƙen ƙirar Crosslink 2*, PoW chain ne.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Masu tabbatar da karshe [Finalizers].** Masu tabbatarwa da ake kira masu tabbatar da karshe suna sanya hannu kan tubalan bayanai bisa ZEC da aka kulle. Masu kulle kuɗi suna wakilta tsabar kuɗinsu ga mai tabbatar da karshe, kuma masu tabbatar da karshe masu mafi yawan kuɗin da aka kulle suna kaɗa kuri'a don tabbatar da tubalan bayanai a karshe. Tsofaffin takardu suna kiran su notaries. Matakan farko suna amfani da tsayayyen rukuni, sannan matakai na gaba suna zaɓensu bisa kuɗin da aka kulle.

**Crosslink 2.** Wannan sauƙaƙaƙƙen ƙira tana haɗa masu gabatar da BFT da masu hakar ma'adinan crypto. Wannan yana nufin ƙarancin sauye-sauyen tsari, kuma yana ba da damar matakin BFT na “dummy”, wanda ke sauƙaƙa ƙirƙirar samfurin gwaji da turawa.

### Yanayin Tsaro

Idan littafin rajista da aka tabbatar a karshe ya ja baya ga littafin rajista mai ƙarancin jinkiri da fiye da tubalan bayanai *L*, Crosslink yana shiga **Yanayin Tsaro**. Samar da tubalan bayanai na PoW yana ci gaba, saboda haka tsaro na asali yana nan, amma ayyukan tattalin arziki suna tsayawa har sai tabbatarwa ta karshe ta kai. Wannan yana kare littafin rajista mai sauri daga yin nisa sosai gaban abin da aka tabbatar a karshe, kuma yana tallafawa murmurewa daga abubuwan ban mamaki kamar babban hari.

## Misali

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Sabis na isar da kaya yana bayar da takardu biyu don isarwa ɗaya. **Binciken bin diddigi** yana bayyana da sauri kuma ana gyara shi lokaci-lokaci. **Rasitin isarwa mai sa hannu** yana zuwa daga baya, amma da zarar ya wanzu babu wanda yake jayayya da shi. Littafin rajista mai ƙarancin jinkiri shi ne binciken, kuma littafin rajista da aka tabbatar a karshe shi ne rasitin. Yanayin Tsaro kamar ma'ajiyar kaya ce da ta ƙi biyan kuɗi bisa bincike kawai yayin da rasitocin da aka sanya hannu suka daina zuwa.

## Matsayin Crosslink

Crosslink har yanzu shawara ce. FAQ na Shielded Labs' [Crosslink](https://shieldedlabs.net/crosslink-faq/) ya ce “zai buƙaci bi tsarin tafiyar da mulki na yau da kullum na Zcash” kafin ya iya aiki a babban hanyar sadarwa.

Abin da yake akwai a yau shi ne **Feature Net**: hanyar sadarwar gwaji da Shielded Labs ke gudanarwa, mai tsabar gwajinta, cTAZ, inda kowa zai iya yin hakar kudaden dijital, kulle kuɗi, da gudanar da mai tabbatar da karshe. [Version 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), wanda aka saki ranar 1 Oktoba 2026, ya fara ne a matsayin proof-of-work kawai sannan ya kunna Crosslink a matakai: kulle kuɗi daga tubalin bayanai na 20,736, rukuni na farko na masu tabbatar da karshe da aka ɗauka a tubalin bayanai na 34,560, da tabbatarwa ta karshe ta BFT daga tubalin bayanai na 36,288. Sake-sake na gaba suna sabunta wannan hanyar sadarwa ɗaya: [version 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) a tsayin PoW na 55,296, [version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 Nuwamba 2026) a tsayi na 165,000, da [version 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 Nuwamba 2026) a tubalin bayanai na 189,000. Sigogin [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 Nuwamba), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 Disamba), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 Disamba) da [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 Disamba 2026) sun biyo baya a wannan hanyar sadarwa ɗaya ba tare da sabbin tsayin sabuntawa ba, kowannensu yana iya magana da nodes na sigar da ta gabace shi. Siga ta 22 tana sabunta bayanan node a karon farko da ta fara, saboda haka ku yi ajiyar kwafi kafin sabuntawa. Tana tsayawa a tubalin bayanai na 342,376, kusan 7 Janairu 2027. Farawa da [version 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), kowace siga tana daina aiki makonni biyu bayan fitowarta, saboda haka koyaushe ku gudanar da [latest release](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest).

Wasu abubuwa kaɗan a wannan shafin sun sauya tun lokacin da aka rubuta shi:

- **Matsayin da ake kira notary a nan ana kiransa mai tabbatar da karshe** a software da bayanan fitarwa na Shielded Labs. Masu kulle kuɗi suna wakilta tsabar kuɗinsu ga mai tabbatar da karshe, kuma masu tabbatar da karshe masu mafi yawan kuɗin da aka kulle suna kaɗa kuri'a don tabbatar da tubalan bayanai a karshe.
- **Lambar ta koma wani wuri.** An daina amfani da ma'ajiyar zebra-crosslink ranar 12 Nuwamba 2026. Fitarwar Feature Net tana fitowa daga [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), kuma an rubuta ƙirar a cikin littafin [Crosslink](https://shieldedlabs.github.io/crosslink_book/).
- **Kulle kudin crypto domin samun lada yana amfani da Ironwood pool.** FAQ na [Crosslink](https://shieldedlabs.net/crosslink-faq/) har yanzu ya ce masu riƙe suna kulle kuɗi daga Orchard, amma Orchard ya zama na kashewa kawai tun lokacin da [Ironwood](/zcash-tech/ironwood) ya fara aiki, kuma Shielded Labs ya tabbatar da cewa yanzu ana yin kulle kudin crypto domin samun lada daga Ironwood. Masu kulle kuɗi suna bayyana girman kuɗin da suka kulle kawai, wanda aka zagaye zuwa ƙarfi na 10.
- **An kayyade rabon lada a cikin shawara ta yanzu,** ba a raba shi zuwa matakai bisa lokaci ba: 40% ga masu hakar ma'adinan crypto, 40% ga ladan proof-of-stake (an raba 90/10 tsakanin masu kulle kuɗi da masu tabbatar da karshe, wato 36% da 4%), da 20% ga Dev Fund. Ba a ƙirƙirar sabbin tsabar kuɗi.
- **Ba a yanke lokacin tabbatarwa ta karshe ba.** Wani abu kamar tubalan bayanai 10 misali ne mai ma'ana, amma Shielded Labs bai ɗauki alƙawarin lamba ba. Crosslink an gina shi da farko a matsayin tsarin tsaro; tabbatarwa mafi sauri abin maraba ne amma ba shi ne fifiko ba.
- **Masu amfani ne ke kula da masu tabbatar da karshe masu halayen da ba su dace ba.** Ƙirar tana dogara da yanke lada da masu amfani suka kunna: masu amfani za su iya daidaita hard fork wanda zai ƙone duk kuɗin da aka wakilta ga mai tabbatar da karshe mai halayen da ba su dace ba, don haka masu kulle kuɗi suna raba alhakin mai tabbatar da karshe da suka zaɓa. Shielded Labs ya tsara wani fasali a software ɗinsa don sauƙaƙa wannan daidaitawar.

Waɗannan batutuwa an tantance su tare da Shielded Labs a watan Disamba 2026, kuma an kuma bayyana su a cikin [wani bayani na dandalin tattaunawa da Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102) suka duba.

Don gwada shi, ku bi jagorar [Crosslink Feature Net](/guides/crosslink-feature-net). Don kallon hanyar sadarwa ba tare da gudanar da komai ba, ku buɗe shafin Crosslink a [ZecHub kayan aikin software](https://zechub.wiki/tools?tool=crosslink).

## Abin da yake nufi ga masu hakar ma'adinan crypto

A ƙarƙashin shawara ta yanzu, masu hakar ma'adinan crypto za su karɓi 40% na kowace ladan tubalin bayanai, yayin da wani 40% zai tafi ga ladan proof-of-stake (36% ga masu kulle kuɗi, 4% ga masu tabbatar da karshe) kuma 20% ga Dev Fund. Ladoji suna zuwa daga fitarwa da take akwai, saboda haka iyakar miliyan 21 ba ta canza ba. Masu hakar ma'adinan crypto suna ci gaba da samar da tubalan bayanai. Kowa, har da masu hakar ma'adinan crypto, zai iya kulle ZEC ko gudanar da mai tabbatar da karshe. PoW kansa ba ya gushewa: har ma a Yanayin Tsaro, hakar kudaden dijital tana ci gaba.

## Kurakurai na yau da kullum

- **Ɗaukarsa a matsayin mai aiki.** Shawara ce mai hanyar sadarwar gwaji, ba dokar babban hanyar sadarwa ba.
- **Zaton PoS yana maye gurbin hakar kudaden dijital.** Haɗaɗɗiyar hanya ce. Samar da tubalan bayanai na PoW yana ci gaba tare da tantancewar masu kulle kuɗi.
- **Daukar tabbatarwa ta karshe a matsayin tabbatarwa mafi sauri.** Tabbatarwa ta karshe tana ƙara tsaron komawa baya, ba sauri ba. Littafin rajista mai ƙarancin jinkiri shi ne ra'ayi mai sauri.
- **Rikita littattafan rajista biyu.** `LOG_ba` ba chain daban ba ne: yana ƙara wa littafin rajista da aka tabbatar a karshe iyakar tubalan bayanai *L*.

## Shafuka masu alaƙa

- [Crosslink Feature Net](/guides/crosslink-feature-net): Shigar da manhajar kwamfuta, ku kulle kuɗi ga mai tabbatar da karshe kuma ku duba matsayinku.
- [Zebra Full Node](/zcash-tech/zebra-full-node): Abokin ciniki wanda aka shirya haɗa Crosslink 2* a cikinsa.
- [Full Nodes](/zcash-tech/full-nodes): Yadda nodes ke tantance dokokin yarjejeniyar nodes a yau.
- [Network Upgrades](/start-here/network-upgrades): Yadda sauye-sauyen dokokin yarjejeniyar nodes ke isa hanyar sadarwa.
- [Zcash Monetary Policy](/start-here/zcash-monetary-policy): Tsarin ladan tubalin bayanai wanda Crosslink zai sake rarrabawa.

## Albarkatu

- [Crosslink: Incentivized Feature Net (Dandalin Jama'ar Zcash)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink a Shielded Labs](https://shieldedlabs.net/crosslink/) da fitarwar [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Littafin Crosslink](https://shieldedlabs.github.io/crosslink_book/)

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
     <iframe
       className="w-full h-full"
       src="https://www.youtube.com/embed/O4wQi_i7k0I"
       title="Crosslink"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       allowFullScreen
       loading="lazy"
     />
</div>
