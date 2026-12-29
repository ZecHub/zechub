<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara shafi"/>
</a>

# Ka'idar Crosslink

Crosslink tsari ne da aka gabatar don mataki na gaba na yarjejeniyar nodes ta Zcash: haɗin Proof-of-Work (PoW) da Proof-of-Stake (PoS). Masu hakar ma'adinan crypto suna ci gaba da samar da tubalan bayanai, sannan rukunin masu tabbatarwa da aka kulle wa ladan crypto su ƙara wani mataki na biyu da ke tabbatar da tubalan bayanai na ƙarshe. Shielded Labs ne ke haɓaka shi.

> **Matsayi:** Crosslink shawara ce. Ba ta aiki a babban network na Zcash, kuma sai ta bi tsarin tafiyar da mulki na Zcash na yau da kullum kafin a fara amfani da ita. A halin yanzu tana aiki a kan Shielded Labs' Feature Net, wani network na gwaji na jama'a.

## A taƙaice

| | |
|---|---|
| **Menene shi** | Tsarin haɗin PoW/PoS da ke haɗa PoW da ka'idar Byzantine Fault Tolerance (BFT) |
| **Babban tabbaci** | Tabbacin kammalawa muddin ko dai PoW ko PoS na nan cikin tsaro |
| **Littattafan bayanai biyu** | Littafin bayanai da aka tabbatar (`LOG_fin`) da littafin bayanai mai saurin jinkiri (`LOG_ba`) |
| **Matakin kariya idan an samu matsala** | Yanayin Tsaro yana dakatar da ayyukan kuɗi idan tabbatarwa ta yi nisa sosai a baya |
| **Rabon lada (shawarwarin yanzu)** | 40% ga masu hakar ma'adinan crypto / 40% ga PoS (36% ga masu kulle kuɗi, 4% ga masu tabbatar da karshe) / 20% ga Asusun Ci Gaba |
| **Wanda ke gina shi** | Shielded Labs, tare da abokan hulɗa kamar ZODL |
| **Inda yake aiki** | Crosslink Feature Net (network na gwaji) |

## Dalilin amfani da tsarin haɗaka

- **Rage dogaro ga kayan aikin hakar ma'adinai.** Kulle kuɗi yana bai wa ƙarin masu kuɗi damar taimakawa wajen kare network, maimakon masu amfani da ASIC na musamman kaɗai.
- **Ƙarin tsaro.** Masu tabbatarwa da suka kulle kuɗi suna ƙara kariya daga sake tsara chain da hare-haren 51%.
- **Rage amfani da makamashi.** Wani ɓangare na tsaro ya koma daga lissafi zuwa kuɗin da aka kulle.
- **Sauyin mataki-mataki.** Tsarin haɗaka shi ne mataki na farko zuwa PoS tsantsa. Yana ba da damar hakar kudaden dijital da kulle kuɗi su yi aiki tare, tare da rage haɗari yayin da kuɗin masu tabbatarwa da amincewa ke ƙaruwa. Ethereum ya yi amfani da irin wannan tsari a aikace.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Yadda yake aiki

Crosslink yana ba Zcash ra'ayoyi biyu game da chain ɗaya:

- **Littafin bayanai da aka tabbatar (`LOG_fin`).** Da zarar tubalin bayanai ya shiga cikinsa, ba za a mayar da shi baya ba, muddin ko dai ka'idar BFT ko sarkar PoW na nan cikin tsaro. Yana ci gaba da aiki ko da network ya rabu, kuma jinkirinsa ya ɗan zarce ninki biyu na blockchain na Zcash na yanzu don adadin tabbatarwa iri ɗaya.
- **Littafin bayanai mai saurin jinkiri (`LOG_ba`).** Wannan shi ne ra'ayi mai sauri. Yana tsawaita littafin bayanai da aka tabbatar da tubalan bayanai *L* kawai ko ƙasa da haka, kuma tsaro da jinkirinsa ba su fi na Zcash na yanzu muni ba. A tsarin Crosslink 2* da aka sauƙaƙa, wannan sarkar PoW ce.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Masu tabbatar da karshe.** Masu tabbatarwa da ake kira masu tabbatar da karshe suna sa hannu kan tubalan bayanai bisa ga kuɗin ZEC da aka kulle. Masu kulle kuɗi suna wakilta kuɗinsu ga mai tabbatar da karshe, kuma masu tabbatar da karshe da suka fi yawan kuɗin da aka kulle su ne ke kaɗa ƙuri'ar tabbatar da tubalan bayanai. Tsofaffin takardu suna kiransu notaries. A matakan farko ana amfani da tsayayyen rukuni, daga baya kuma ana zaɓe su bisa ga yawan kuɗin da aka kulle.

**Crosslink 2.** Wannan tsari mai sauƙaƙa yana haɗa masu gabatar da BFT da masu hakar ma'adinan crypto. Hakan yana nufin ƙarancin sauye-sauye ga tsarin, kuma yana ba da damar amfani da wani matakin BFT na “kwaikwayo”, wanda ke sauƙaƙa gwaji da ƙaddamarwa.

### Yanayin Tsaro

Idan littafin bayanai da aka tabbatar ya koma baya da littafin bayanai mai saurin jinkiri da fiye da tubalan bayanai *L*, Crosslink zai shiga **Yanayin Tsaro**. Samar da tubalan bayanai na PoW yana ci gaba, don haka ana kiyaye tsaro na asali, amma ayyukan kuɗi suna tsayawa har sai tabbatarwa ta kama. Wannan yana hana littafin bayanai mai sauri yin nisa fiye da abin da aka tabbatar, kuma yana taimaka wa murmurewa daga abubuwan da ba kasafai suke faruwa ba, kamar babban hari.

## Misali

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Kamfanin jigilar kaya yana bayar da takardu biyu kan isarwa ɗaya. **Bayanan bin diddigi** suna bayyana da sauri kuma ana gyara su lokaci-lokaci. **Takardar shaidar isarwa mai sa hannu** tana zuwa daga baya, amma da zarar ta zo babu wanda ke musanta ta. Littafin bayanai mai saurin jinkiri shi ne bayanan bin diddigi, littafin bayanai da aka tabbatar kuma shi ne takardar shaidar. Yanayin Tsaro yana kama da cibiyar jigilar kaya da ta ƙi biyan kuɗi bisa bayanan bin diddigi kaɗai yayin da takardun shaida masu sa hannu suka daina zuwa.

## Matsayin Crosslink

Crosslink shawara ce har yanzu. FAQ na Shielded Labs' [Crosslink](https://shieldedlabs.net/crosslink-faq/) ya ce sai an bi “tsarin tafiyar da mulki na Zcash na yau da kullum” kafin a iya kunna shi a babban network.

Abin da ake da shi yanzu shi ne **Feature Net**: network na gwaji da Shielded Labs ke gudanarwa, tare da kuɗin gwajinsa na cTAZ, inda kowa zai iya yin hakar kudaden dijital, kulle kuɗi da gudanar da mai tabbatar da karshe. An fitar da [Siga ta 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14) a ranar 1 Oktoba 2026; ta fara a matsayin proof-of-work zalla, sannan aka kunna Crosslink a matakai: kulle kuɗi daga tubalin bayanai na 20,736, an zaɓi jerin farko na masu tabbatar da karshe a tubalin bayanai na 34,560, kuma tabbatarwar ƙarshe ta BFT ta fara daga tubalin bayanai na 36,288. Sabbin sigogi suna sabunta wannan network ɗin: [siga ta 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) a tsayin PoW na 55,296, [siga ta 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 Nuwamba 2026) a tsayin 165,000, da [siga ta 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 Nuwamba 2026) a tubalin bayanai na 189,000. Sigogi [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 Nuwamba), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 Disamba), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 Disamba) da [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 Disamba 2026) sun biyo baya a wannan network ɗin ba tare da sabon tsayin sabuntawa ba; kowannensu na iya sadarwa da nodes na sigar da ta gabace shi. Siga ta 22 tana sabunta ma'ajiyar bayanan node a farkon fara aiki, don haka ku yi ajiyar kwafi kafin sabuntawa. Tana tsayawa a tubalin bayanai na 342,376, kusan 7 Janairu 2027. Tun daga [siga ta 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), kowace siga tana daina aiki makonni biyu bayan fitowarta, saboda haka ku riƙa amfani da [siga ta baya-bayan nan](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest).

An sauya wasu abubuwa a wannan shafi tun lokacin da aka rubuta shi:

- **Ana kiran rawar da aka kira notary a nan mai tabbatar da karshe** a cikin manhajar Shielded Labs da bayanan fitar da sigogi. Masu kulle kuɗi suna wakilta kuɗinsu ga mai tabbatar da karshe, kuma masu tabbatar da karshe da suka fi yawan kuɗin da aka kulle su ne ke kaɗa ƙuri'ar tabbatar da tubalan bayanai.
- **An sauya wurin lambar.** An dakatar da ma'ajiyar zebra-crosslink a ranar 12 Nuwamba 2026. Ana fitar da sigogin Feature Net daga [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), kuma an rubuta bayanin ƙirar a cikin littafin [Crosslink](https://shieldedlabs.github.io/crosslink_book/).
- **Ana yin kulle kuɗi ta amfani da pool na Ironwood.** FAQ na [Crosslink](https://shieldedlabs.net/crosslink-faq/) har yanzu yana cewa masu kuɗi suna kulle kuɗi daga Orchard, amma ana iya kashe kuɗin Orchard kawai tun bayan da aka kunna [Ironwood](/zcash-tech/ironwood), kuma Shielded Labs ya tabbatar cewa yanzu ana kulle kuɗi daga Ironwood. Masu kulle kuɗi suna bayyana girman kuɗin da suka kulle kawai, an zagaye shi zuwa ƙarfin 10.
- **An ƙayyade rabon lada a cikin shawarar yanzu,** ba a aiwatar da shi a hankali ba: 40% ga masu hakar ma'adinan crypto, 40% ga ladar proof-of-stake (an raba 90/10 tsakanin masu kulle kuɗi da masu tabbatar da karshe, wato 36% da 4%), da 20% ga Asusun Ci Gaba. Ba a ƙirƙiri sababbin kuɗi.
- **Ba a yanke shawara kan lokacin tabbatarwa ta ƙarshe ba.** Kimanin tubalan bayanai 10 misali ne mai ma'ana, amma Shielded Labs bai tsayar da adadi ba. An gina Crosslink a matsayin matakin kariya idan an samu matsala da farko; ana maraba da saurin tabbatarwa amma ba shi ne fifiko na farko ba.
- **Masu amfani ne ke ɗaukar mataki kan masu tabbatar da karshe da suka aikata ba daidai ba.** Tsarin ya dogara da rage kuɗin da masu amfani suka amince da shi: masu amfani za su iya haɗa kai don aiwatar da hard fork da ke ƙona duk kuɗin da aka wakilta ga mai tabbatar da karshe da ya aikata ba daidai ba, don haka masu kulle kuɗi suna ɗaukar alhakin mai tabbatar da karshe da suka zaɓa. Shielded Labs ya tsara wani fasali a cikin manhajarsa don sauƙaƙa wannan haɗin kai.

An duba waɗannan bayanai tare da Shielded Labs a Disamba 2026, kuma an kuma yi bayani a kansu a cikin [wani bayani a dandalin tattaunawa da Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102) ya duba.

Don gwadawa, ku bi jagorar [Crosslink Feature Net](/guides/crosslink-feature-net). Don kallon network ba tare da gudanar da komai ba, ku buɗe shafin Crosslink a cikin Kayan aikin [ZecHub](https://zechub.wiki/tools?tool=crosslink).

## Abin da yake nufi ga masu hakar ma'adinan crypto

A ƙarƙashin shawarar yanzu, masu hakar ma'adinan crypto za su sami 40% na ladan kowane tubalin bayanai, yayin da wani 40% zai tafi ga ladar proof-of-stake (36% ga masu kulle kuɗi, 4% ga masu tabbatar da karshe), sannan 20% ga Asusun Ci Gaba. Lada na fitowa daga kuɗin da ake fitarwa yanzu, don haka iyakar kuɗi miliyan 21 ba ta canzawa. Masu hakar ma'adinan crypto suna ci gaba da samar da tubalan bayanai. Kowa, har da masu hakar ma'adinan crypto, zai iya kulle kuɗin ZEC ko gudanar da mai tabbatar da karshe. Hakar kudaden dijital ba za ta gushe ba: ko da a Yanayin Tsaro, hakar kudaden dijital na ci gaba.

## Kurakuran da aka saba yi

- **Ɗauka cewa yana aiki yanzu.** Shawara ce tare da network na gwaji, ba ƙa'idar babban network ba.
- **Zaton cewa PoS zai maye gurbin hakar kudaden dijital.** Tsarin haɗaka ne. Samar da tubalan bayanai ta PoW yana ci gaba tare da tabbatarwa ta kuɗin da aka kulle.
- **Fassara tabbatarwa ta ƙarshe a matsayin tabbatarwa mai sauri.** Tabbatarwa ta ƙarshe tana ƙara kariya daga mayarwa baya, ba sauri ba. Littafin bayanai mai saurin jinkiri shi ne ra'ayi mai sauri.
- **Rudani tsakanin littattafan bayanai biyun.** `LOG_ba` ba wata sarka dabam ba ce: tana tsawaita littafin bayanai da aka tabbatar da tubalan bayanai *L* ko ƙasa da haka.

## Shafuka masu alaƙa

- [Crosslink Feature Net](/guides/crosslink-feature-net): ku girka manhajar kwamfuta, ku kulle kuɗi ga mai tabbatar da karshe, sannan ku duba matsayin ku.
- [Zebra Full Node](/zcash-tech/zebra-full-node): abokin ciniki Crosslink 2* ne ake shirin haɗawa da shi.
- [Cikakkun Nodes](/zcash-tech/full-nodes): yadda nodes ke tabbatar da ƙa'idojin yarjejeniya a yau.
- [Sabunta Dokokin Network](/start-here/network-upgrades): yadda sauye-sauyen ƙa'idojin yarjejeniya ke isa ga network.
- [Zcash Tsarin Kuɗi](/start-here/zcash-monetary-policy): tsarin ladan tubalan bayanai da Crosslink zai sake rabawa.

## Albarkatu

- [Crosslink: Ƙarfafa Feature Net (Zcash Dandalin Al'umma)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink a Shielded Labs](https://shieldedlabs.net/crosslink/) da sigogin [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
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
