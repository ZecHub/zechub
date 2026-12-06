<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Blossom.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Blossom

> Blossom ya fara aiki a Zcash mainnet a tubalin bayanai na 653,600 (11 ga Disamba, 2019 UTC).

Abin da za ku koya: yadda Blossom ya sa tubalan bayanai na Zcash ke zuwa kusan sau biyu da sauri ba tare da sauya adadin ZEC da network ke ƙirƙira cikin lokaci ba.

Blossom sabunta dokokin Zcash ne na Zcash [](../start-here/network-upgrades). An aiwatar da shi ta [ZIP 206](https://zips.z.cash/zip-0206), kuma babban sauyin yarjejeniyar nodes ɗinsa an bayyana shi a [ZIP 208](https://zips.z.cash/zip-0208). Blossom sabuntawa ce ta ƙara ƙarfin sarrafawa: ta rage lokacin da aka sa a yi tsakanin tubalan bayanai daga daƙiƙa 150 zuwa daƙiƙa 75, don haka tubalan bayanai ke zuwa kusan sau biyu da yawa. Electric Coin Company ne ya jagoranci kuma ya sanar da Blossom.

Dalilin da ya sa hakan yake da muhimmanci. Idan kuka aika ZEC, kuna jiran network ya tabbatar da ita a cikin tubalin bayanai. Idan tubalan bayanai suna zuwa a hankali, za ku daɗe kuna jira. Kafin Blossom, ana sa ran sabon tubalin bayanai kusan kowane daƙiƙa 150. Blossom ya rage wannan lokacin da aka sa da rabi, zuwa daƙiƙa 75, don haka tabbaci yana zuwa da wuri kuma chain na iya ɗaukar ƙarin mu'amaloli cikin lokaci guda. An yi hakan ba tare da ƙirƙirar ƙarin ZEC ko sauya lokacin rage lada na gaba da rabi ba. (NU7, wanda aka kunna a Nuwamba 2026, daga baya ya sake rage lokacin da aka sa zuwa daƙiƙa 25 a ƙarƙashin [ZIP 218](https://zips.z.cash/zip-0218), ta amfani da hanya iri ɗaya.)

## A taƙaice

- Blossom shi ne sabunta dokokin Zcash na uku na Zcash, wanda aka kunna a tubalin bayanai na mainnet na 653,600 (11 ga Disamba, 2019 UTC), kuma aka aiwatar da shi ta ZIP 206, tare da babban sauyi a ZIP 208.
- Ya rage tazarar da aka sa tsakanin tubalan bayanai daga daƙiƙa 150 zuwa daƙiƙa 75 — tubalan bayanai sun zo kusan sau biyu da yawa, don haka ana samun tabbacin farko da wuri kuma ƙarfin sarrafawa ya kusan ninka biyu.
- Don kiyaye yawan ƙirƙirar kuɗi yadda yake, ya rage ladan kowane tubalin bayanai da rabi, sannan ya ninka tazarar rage ladan tubali da rabi daga tubalan bayanai 840,000 zuwa 1,680,000.
- Jimillar ZEC da ake ƙirƙira a kowane lokaci da ainihin lokacin rage ladan gaba da rabi ba su sauya ba.
- Wannan sauyi ne na yarjejeniyar nodes da ya zama tilas ga ɓangarorin biyu: kowane node dole ne ya sabunta don ci gaba da kasancewa a kan chain.

## Misali na gani

Blossom kamar network ɗin bas ne da ya ninka yawan tashi. Yanzu bas na zuwa kowane daƙiƙa 75 maimakon kowane daƙiƙa 150, don haka kuna jira rabin lokacin da kuke jira a baya (tabbaci da sauri), kuma network ɗin na ɗaukar fasinjoji ninki biyu (ƙarfin sarrafawa). Don kada jimillar kuɗin albashin direbobi ta sauya, ana rage kuɗin da kowane direba ke samu a kowace tafiya da rabi — jimillar kuɗin albashi ɗaya ce, kawai ana biya ne a kan tafiye-tafiye ninki biyu.


## Tubalan bayanai masu sauri

Babban sauyin da Blossom ya kawo mai sauƙi ne. Lokacin da Zcash ya sa tsakanin tubalan bayanai, wato lokacin da network ke nufin ya kasance tsakanin tubali ɗaya da na gaba, ya ragu daga daƙiƙa 150 zuwa daƙiƙa 75 ([ZIP 208](https://zips.z.cash/zip-0208)). Ana gano tubalan bayanai ta hanyar proof of work, don haka ainihin tazarar da ke tsakaninsu tana bambanta, amma yanzu network na nufin a samu tubalin bayanai kusan kowane daƙiƙa 75 maimakon kowane daƙiƙa 150.

Abubuwa biyu ne ke biyo baya:

1. Tubalan bayanai na zuwa kusan sau biyu da yawa, don haka chain na iya ɗaukar mu'amaloli kusan ninki biyu a kowane lokaci.
2. Mu'amalar kuɗinku tana samun tabbacin farko da wuri, domin ba za ku daɗe kuna jiran tubalin bayanai na gaba ba.

![Before Blossom the block target was 150 seconds with slower confirmations and lower throughput. After Blossom the target is 75 seconds with faster confirmations and roughly double the throughput](/content-images/blossom-block-spacing-50b6bfbacc.webp)

## Kiyaye yawan ƙirƙirar kuɗi yadda yake

Tubalan bayanai masu sauri suna haifar da tambaya. Idan Zcash ya samar da tubalan bayanai ninki biyu kuma ladan kowanne ya kasance iri ɗaya, network zai ƙirƙiri ZEC da sauri ninki biyu. Blossom ya hana hakan. Ya rage ladan da ake biya a kowane tubalin bayanai da rabi, sannan ya ninka tazarar rage ladan tubali da rabi daga tubalan bayanai 840,000 zuwa 1,680,000 ([ZIP 208](https://zips.z.cash/zip-0208)). Tubalan bayanai ninki biyu, kowanne yana biyan rabin lada, suna haifar da adadin ZEC iri ɗaya da ake ƙirƙira a kowane lokaci. Jadawalin jimillar wadatar kuɗi da lokacin rage lada na gaba da rabi, idan an auna da ainihin lokaci, ba su sauya ba.

![How Blossom keeps issuance steady: 75 second blocks arrive twice as often, the per-block reward is halved, the halving interval is doubled, so total emission over time stays the same](/content-images/blossom-emission-balance-f2443e29ab.webp)

## Sabuntawa tilas

Blossom sauyi ne na yarjejeniyar nodes na ɓangarorin biyu, ma'ana kowane node dole ne ya sabunta don ci gaba da bin chain ([ZIP 206](https://zips.z.cash/zip-0206)). Ba zaɓi ba ne ga mai sarrafa node da yake son ci gaba da daidaita bayanansa. An kunna Blossom a tubalin bayanai na mainnet na 653,600, kuma yana da nasa ID na reshen yarjejeniyar nodes, wata alama da ke ba nodes da mu'amaloli damar tabbatar da cewa suna bin dokokin Blossom. Sabuntawar ta yi amfani da daidaitacciyar hanyar sabunta dokokin Zcash ta Zcash ([ZIP 200](https://zips.z.cash/zip-0200)).

## Matsayin Blossom

Blossom shi ne sabunta dokokin Zcash na uku na Zcash. Ya biyo bayan Overwinter da Sapling, kuma ya zo kafin Heartwood da Canopy. Ba kamar Sapling ba, wanda ya sake fasalta fasahar ɓoye bayanan Mai kariya ta sirri ta Zcash, Blossom ya fi mayar da hankali kan ƙara ƙarfin sarrafawa da sauri. Babban aikinsa shi ne lokacin tubalan bayanai, ba ƙarin fasalolin sirrin kudi ba.

## Kurakurai da ake yawan yi

- **Zaton cewa tubalan bayanai masu sauri na nufin samun ƙarin ZEC.** Rage ladan kowane tubalin bayanai da rabi yayin da ake ninka yawan tubalan bayanai yana kiyaye yawan fitar da kuɗi iri ɗaya a kowane lokaci.
- **Zaton cewa rage lada da rabi yana faruwa da wuri a ainihin lokaci.** An ninka tazarar rage lada daga tubalan bayanai 840,000 zuwa 1,680,000, don haka ranakun rage lada da rabi a ainihin lokaci ba su sauya ba.
- **Fahimtar “daƙiƙa 75” a matsayin tabbaci.** Wannan manufa ce ta proof of work; ainihin tazarar da ke tsakanin tubalan bayanai tana bambanta.
- **Ɗaukar Blossom a matsayin sabuntawar sirrin kudi.** Aikinsa shi ne lokacin tubalan bayanai da ƙara ƙarfin sarrafawa — sabanin Sapling, bai sauya fasahar ɓoye bayanai ba.
- **Zaton cewa masu sarrafa node za su iya tsallake shi.** Blossom sauyi ne na yarjejeniyar nodes na ɓangarorin biyu; node da ba a sabunta ba zai rabu da network ɗin.


## Ƙamus

| Kalma | Ma'ana a sauƙaƙe |
|---|---|
| Block target spacing | Lokacin da network ke nufin ya kasance tsakanin tubali ɗaya da na gaba |
| Block reward | Sabon ZEC da ake ƙirƙira kuma ake biya yayin hakar kowane tubalin bayanai |
| Halving interval | Adadin tubalan bayanai da ke wucewa tsakanin kowane rage ladan tubali da rabi |
| Consensus branch id | Alamar da ke nuna dokokin network da node ko mu'amalar kuɗi ke bi |
| Bilateral consensus change | Sauyin doka da kowane node dole ne ya amince da shi don kasancewa a network |
| Network upgrade (NU) | Canji da aka tsara ga dokokin yarjejeniyar nodes na Zcash, wanda ake kunnawa a tsayin tubali da aka ƙayyade |

## Tambayoyi da amsoshi

Shin Blossom yana sauya yawan ZEC da ke wanzuwa ko lokacin da rage lada ke faruwa? A'a. An rage ladan kowane tubalin bayanai da rabi kuma aka ninka tazarar rage lada da rabi a lokaci guda, don haka yawan ZEC da ake ƙirƙira a kowane lokaci, da lokacin rage lada na gaba da rabi, sun kasance iri ɗaya.

Shin Blossom yana sauya ZEC ko sirrin kudina? A'a. Blossom ya sauya lokacin tubalan bayanai da lissafin lada. Bai taɓa ma'aunin kuɗinku ko mu'amalolin kuɗinku na Mai kariya ta sirri ba.

Menene ainihin ma'anar daƙiƙa 75? Lokaci ne da aka sa, ba tabbaci ba. Ana gano tubalan bayanai ta hanyar proof of work, don haka ainihin tazarar da ke tsakaninsu tana bambanta. Network na nufin a samu guda kusan kowane daƙiƙa 75 maimakon kowane daƙiƙa 150.

Shin sai na yi wani abu lokacin da aka kunna Blossom? Idan kuna gudanar da full node, kuna buƙatar sabunta shi, domin Blossom tilas ne. Idan kuna amfani da wallet, kuna buƙatar sigar da ke goyon bayan sababbin dokokin.

Me ya sa aka rage ladan tubali da rabi? Domin yanzu tubalan bayanai na zuwa da sauri ninki biyu. Rage ladan kowane tubalin bayanai da rabi yana hana network ƙirƙirar ZEC da sauri ninki biyu.

Yaushe aka kunna Blossom? A tubalin bayanai na mainnet na 653,600, a ranar 11 ga Disamba, 2019 UTC.

## Gwada fahimtarku

Blossom ya sa tubalan bayanai na Zcash ke zuwa kusan sau biyu da yawa. Me ya sa hakan bai ninka saurin ƙirƙirar sabon ZEC ba?

<details>
<summary>Amsa</summary>

Domin Blossom ya kuma rage ladan da ake biya a kowane tubalin bayanai da rabi, sannan ya ninka tazarar rage lada da rabi daga tubalan bayanai 840,000 zuwa 1,680,000. Tubalan bayanai ninki biyu, kowanne yana biyan rabin lada, suna taruwa su zama adadin ZEC iri ɗaya a kowane lokaci, don haka jadawalin fitar da kuɗi da aka auna da ainihin lokaci bai sauya ba.
</details>

### Majiyoyi

[ZIP 208: Gajeriyar Tazarar da Aka Sa Tsakanin Tubalan Bayanai](https://zips.z.cash/zip-0208)

[ZIP 206: Aiwatar da Sabunta Dokokin Zcash na Blossom](https://zips.z.cash/zip-0206)

[Blossom Sabunta Dokokin Zcash](https://z.cash/upgrade/blossom/)

[Blossom Sabuntawa Ta Inganta Sauri, Ƙarfin Sarrafawa da Ƙarfin Ɗaukar Bayanai (Electric Coin Company)](https://electriccoin.co/blog/blossom-upgrade-improves-speed-scalability-capacity/)

### Duba kuma

[Zcash Sabunta Dokokin Zcash](../start-here/network-upgrades)

[Zcash Manufofin Kuɗi](../start-here/zcash-monetary-policy)

[Menene ZEC da Zcash](../start-here/what-is-zec-and-zcash)

[Full Nodes](../zcash-tech/full-nodes)

[NU6.1](../zcash-tech/nu6-1)

---

## Shafuka masu alaƙa

- [Sapling](./Sapling.md) — sabuntawar da ta gabata (fasahar ɓoye bayanai, ba lokacin tubalan ba)
- [Heartwood](./Heartwood.md) — sabuntawa ta gaba a jerin
- [Full Nodes](./Full_Nodes.md) — abin da gudanar da node yayin sabuntawa tilas ya ƙunsa
- [Jerin sabunta dokokin Zcash](../start-here/network-upgrades) — cikakken jadawalin sabuntawa


Jeri: [Jerin sabunta dokokin Zcash](../start-here/network-upgrades) · Na baya: [Sapling](../zcash-tech/sapling) · Na gaba: [Heartwood](../zcash-tech/heartwood)
