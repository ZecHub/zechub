<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ka'idar Crosslink

Crosslink wani tsari ne da aka gabatar domin mataki na gaba na yarjejeniyar nodes (consensus) ta Zcash: haɗin proof na aiki (Proof-of-Work, PoW) da proof na kulle kudin crypto domin samun lada (Proof-of-Stake, PoS). Masu hakar ma'adinan crypto (miners) suna ci gaba da samar da tubalan bayanai (blocks), kuma rukuni na masu tabbatarwa (validators) da suka kulle kudi suna ƙara wani salo na biyu wanda ke sa tubalan bayanai su zama na ƙarshe. Shielded Labs ce ke haɓaka shi.

> **Matsayi:** Crosslink shawara ce. Ba ya aiki a kan mainnet ta Zcash kuma zai fara wucewa ta daidaitaccen tsarin tafiyar da mulki (governance) na Zcash. A yau yana aiki a kan Feature Net ta Shielded Labs, hanyar sadarwar gwaji (test network) ta jama'a.

## A taƙaice

| | |
|---|---|
| **Menene shi** | Wata ƙira ta haɗin PoW/PoS wadda ta haɗa PoW da ka'idar Byzantine Fault Tolerance (BFT) |
| **Babban tabbaci** | Tabbacin ƙarshe (finality) da aka tabbatar muddin ko PoW ko PoS ya kasance cikin tsaro |
| **Littattafan rikodi biyu** | Wani littafin rikodi da aka tabbatar (finalized ledger) (`LOG_fin`) da wani littafin rikodi mai ƙarancin jinkiri (lower-latency ledger) (`LOG_ba`) |
| **Kariya daga gazawa** | Yanayin Tsaro yana dakatar da ayyukan tattalin arziki idan tabbacin ƙarshe ya yi nisa a baya |
| **Wanene ke gina shi** | Shielded Labs, tare da abokan haɗin gwiwa irin su ZODL |
| **A ina yake aiki** | Feature Net na Crosslink (hanyar sadarwar gwaji) |

## Me ya sa aka zaɓi tsarin haɗaka

- **Ƙarancin dogaro ga kayan aikin hakar kudaden dijital (mining hardware).** Kulle kudin crypto domin samun lada (staking) yana ba da damar masu riƙe kuɗi da yawa su taimaka wajen tabbatar da hanyar sadarwa, maimakon masu amfani da na'urorin ASIC na musamman kawai.
- **Ƙarfafan tsaro.** Masu tabbatarwa da suka kulle kudi suna ƙara kariya daga sake tsara chain da hare-haren kashi 51%.
- **Ƙarancin amfani da makamashi.** Wani ɓangare na tsaron yana ƙaura daga lissafi zuwa kudin da aka kulle.
- **Hanya a hankali.** Haɗaka mataki ne na farko zuwa ga cikakken PoS. Yana barin hakar kudaden dijital da kulle kudin crypto domin samun lada su kasance tare, kuma yana takaita haɗari yayin da kudin da masu tabbatarwa suka kulle da kwarin gwiwa ke ƙaruwa. Ethereum yana amfani da irin wannan hanya a cikin samarwa.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Yadda yake aiki

Crosslink yana ba Zcash hangen nesa biyu na chain ɗaya:

- **Littafin rikodi da aka tabbatar (`LOG_fin`).** Da zarar tubalin bayanai ya shiga cikinsa, ba zai koma baya ba, muddin ko ka'idar BFT ko chain ɗin PoW ya kasance cikin tsaro. Yana ci gaba da aiki ko a lokacin rabuwar hanyar sadarwa, tare da jinkirin da ya ɗan fi ninki biyu na sarkar tubalan ta Zcash na yanzu don tabbaci daidai.
- **Littafin rikodi mai ƙarancin jinkiri (`LOG_ba`).** Hangen nesa mai sauri. Yana ƙara wa littafin da aka tabbatar da bai wuce *L* tubalan bayanai ba, kuma tsaron sa da jinkirin sa ba su fi na Zcash na yau ba. A cikin sauƙaƙaɓɓiyar ƙirar Crosslink 2*, chain ɗin PoW ne.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Masu tabbatar da karshe.** Masu tabbatarwa da ake kira masu tabbatar da karshe suna sa hannu kan tubalan bayanai bisa ga ZEC da aka kulle. Masu kulle kudi suna ba da kuɗinsu ga mai tabbatar da karshe, kuma masu tabbatar da karshe da suka fi yawan kudin da aka kulle su ne ke jefa ƙuri'a don tabbatar da tubalan bayanai. Tsofaffin takardu suna kiran su da notaries. Matakan farko suna amfani da ƙayyadadden rukuni, matakan baya kuma suna zaɓar su bisa ga yawan kudin da aka kulle.

**Crosslink 2.** Wannan sauƙaƙaɓɓiyar ƙira tana haɗa masu gabatar da BFT da masu hakar ma'adinan crypto. Wannan yana nufin ƙarancin sauye-sauyen tsari kuma yana ba da damar wani salo na BFT na “dummy”, wanda ke sauƙaƙa yin samfuri da turawa.

### Yanayin Tsaro

Idan littafin rikodi da aka tabbatar ya yi nisa a bayan littafin rikodi mai ƙarancin jinkiri da fiye da *L* tubalan bayanai, Crosslink yana shiga **Yanayin Tsaro**. Samar da tubalan bayanai na PoW yana ci gaba, don haka tsaron asali yana nan, amma ayyukan tattalin arziki suna tsayawa har sai tabbacin ƙarshe ya zo daidai. Wannan yana karewa daga littafin mai sauri ya wuce gaban abin da aka tabbatar da nisa, kuma yana tallafa wa murmurewa daga abubuwan da ba su saba ba kamar babban hari.

## Kwatance

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Wani kamfanin jigilar kaya yana fitar da takardu biyu don jigila ɗaya. **Binciken bin diddigin** yakan bayyana da wuri kuma wani lokaci ana gyara shi. **Takardar karɓa da aka sa hannu** takan zo daga baya, amma da zarar ta wanzu babu wanda ke jayayya da ita. Littafin rikodi mai ƙarancin jinkiri shi ne binciken, littafin rikodi da aka tabbatar kuma shi ne takardar karɓa. Yanayin Tsaro shi ne ajiyar kaya da ya ƙi biya bisa bincike kawai yayin da takardun karɓa da aka sa hannu suka daina zuwa.

## Matsayin Crosslink

Crosslink har yanzu shawara ce. Shielded Labs' [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) ta ce “zai buƙaci wucewa ta daidaitaccen tsarin tafiyar da mulki na Zcash” kafin ya iya aiki a kan mainnet.

Abin da ke akwai a yau shi ne **Feature Net**: hanyar sadarwar gwaji da Shielded Labs ke gudanarwa, tana da nata kuɗin gwaji, cTAZ, inda kowa zai iya yin hakar kudaden dijital, kulle kudin crypto domin samun lada da kuma gudanar da mai tabbatar da karshe. An gina ta daga [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), kuma ana fitar da sabbin fitowa masu lamba kowane 'yan makonni. Sigar 16 ita ce sabuwar fitowa mai tsayawa a ranar 2 ga Nuwamba 2026, kuma Sigar 17 tana cikin matakin farko a ranar 5 ga Nuwamba tare da sabunta dokokin Zcash na Feature Net da aka tsara.

Kowace fitowa tana farawa ne da proof na aiki kawai sannan tana kunna Crosslink mataki-mataki: kulle kudin crypto domin samun lada da farko, sannan jerin farko na masu tabbatar da karshe, sannan tabbacin ƙarshe na BFT. Tsayin tubalan bayanai na musamman yana canzawa daga fitowa zuwa fitowa, don haka ku karanta bayanan fitowar kafin ku shiga.

A kunna Crosslink a kan mainnet kuma zai buƙaci sauye-sauyen yarjejeniyar nodes (ayyana rarraba kudin da aka kulle da sabunta dokokin hanyar sadarwa don yarjejeniyar nodes ta haɗaka), tsarin lada da aka sake gyarawa, da fitarwa mataki-mataki. Samfurin farko yana cikin [ma'ajiyar zebra-crosslink](https://github.com/ShieldedLabs/zebra-crosslink) da [littafinsa](https://shieldedlabs.github.io/zebra-crosslink/). Tsarin na yanzu kuma yana cikin littafin [Crosslink](https://shieldedlabs.github.io/crosslink_book/).

Don gwada shi, ku bi jagorar [Crosslink Feature Net](/guides/crosslink-feature-net). Don kallon hanyar sadarwa ba tare da gudanar da komai ba, ku buɗe shafin Crosslink a kan [ZecHub Kayan aikin software](https://zechub.wiki/tools?tool=crosslink).

## Abin da yake nufi ga masu hakar ma'adinan crypto

A tsawon lokaci, ƙarin kaso na ladan tubalin bayanai zai je ga masu kulle kudi, don haka masu hakar ma'adinan crypto na PoW za su sami ƙasa. Ƙirar tana gabatar da wannan sannu-sannu, don haka masu hakar ma'adinan crypto suna da lokacin daidaitawa, misali ta hanyar kulle kudi ko ta wasu ayyuka a hanyar sadarwa. PoW kansa ba ya ɓacewa: ko a cikin Yanayin Tsaro, hakar kudaden dijital na ci gaba.

## Kuskuren da aka saba yi

- **Ɗaukarsa a matsayin mai aiki.** Shawara ce da ke da hanyar sadarwar gwaji, ba ka'idar mainnet ba.
- **Zaton cewa PoS zai maye gurbin hakar kudaden dijital.** Haɗaka ne. Samar da tubalan bayanai na PoW na ci gaba tare da tabbatarwa ta hanyar kudin da aka kulle.
- **Fassara tabbacin ƙarshe a matsayin tabbaci mai sauri.** Tabbacin ƙarshe yana ƙara kariya daga komawa baya, ba sauri ba. Littafin rikodi mai ƙarancin jinkiri shi ne hangen nesa mai sauri.
- **Rikita littattafan rikodi biyu.** `LOG_ba` ba wata chain daban ba ce: tana ƙara wa littafin da aka tabbatar da bai wuce *L* tubalan bayanai ba.

## Shafukan da suka danganci

- [Crosslink Feature Net](/guides/crosslink-feature-net): shigar da manhajar kwamfuta, kulle kudi ga mai tabbatar da karshe sannan ku duba matsayinku.
- [Zebra Full Node](/zcash-tech/zebra-full-node): abokin ciniki da aka tsara a haɗa Crosslink 2* ciki.
- [Full Nodes](/zcash-tech/full-nodes): yadda nodes suke tabbatar da dokokin yarjejeniya a yau.
- [Sabunta dokokin Zcash](/start-here/network-upgrades): yadda canje-canjen dokokin yarjejeniya suke isa ga hanyar sadarwa.
- [Zcash Manufofin Kuɗi](/start-here/zcash-monetary-policy): tsarin ladan tubalin bayanai da Crosslink zai sake rarrabawa.

## Albarkatu

- [Crosslink: Feature Net mai ƙarfafawa (Zcash Community Forum)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink a Shielded Labs](https://shieldedlabs.net/crosslink/) da fitowar [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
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
