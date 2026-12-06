<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zcash Rukunin ƙimar kudi 

## A taƙaice

- A halin yanzu, Zcash yana da **rukunin ƙimar kudi 5**: Sprout (na baya), Sapling, Orchard (na kashewa kawai), Ironwood, da na Bayyane.
- **Ironwood** shi ne babban rukunin ZEC mai kariya ta sirri na yanzu, kuma yana aiki tun sabuntawar NU6.3 a ranar 28 ga Yuli, 2026.
- **Orchard** yanzu na **kashewa kawai**: babu sabuwar ƙima da za ta iya shiga cikinsa, kuma ana ƙaura da kuɗin da ke cikinsa zuwa Ironwood.
- **Sapling** (adireshoshin karbar kudi masu farawa da `zs`) har yanzu ana tallafa masa sosai kuma yana ci gaba da kare muhimman adadin ZEC masu kariya ta sirri.
- Adireshoshin Bayyane (t...) ba sa ba da sirrin mu'amalar kudi kuma suna aiki kamar na Bitcoin.
- **Sprout** tsohon rukunin ZEC ne mai kariya ta sirri da aka dakatar da amfani da shi.
- Ana ci gaba da ƙaurar kuɗi daga Orchard zuwa Ironwood, kuma tsarin daidaita kudin shiga da fita yana tantance ta a bainar jama'a.
- Don samun mafi ƙarfi na kariyar sirri, masu amfani su ci gaba da fifita mu'amaloli daga adireshin mai kariya ta sirri zuwa wani adireshin mai kariya ta sirri (z → z) a duk lokacin da hakan zai yiwu.


<br/>

## Fahimtar Zcash Rukunin ƙimar kudi

Zcash yana raba kuɗi zuwa tsarin lissafi daban-daban da ake kira rukunin ƙimar kudi. Kowane pool yana da nasa ƙa'idojin cryptography da siffofin sirri, yayin da protocol ke bin jimillar ƙimar da ke motsawa tsakaninsu.

A yau, cibiyar sadarwar tana da manyan rukunin ƙimar kudi guda biyar:

- Na Bayyane — A bayyane ga jama'a kuma ana iya ganin komai a kan blockchain.
- Sapling — Rukunin farko na zamani mai kariya ta sirri da aka karɓa sosai, kuma har yanzu yana aiki.
- Orchard — Tsohon babban rukunin mai kariya ta sirri, yanzu na kashewa kawai.
- Ironwood — Babban rukunin mai kariya ta sirri na yanzu, wanda NU6.3 ya gabatar.
- Sprout — Asalin rukunin mai kariya ta sirri da aka ƙaddamar tare da Zcash a 2016.
  


Yayin da Zcash ke ci gaba da haɓaka, ana iya gabatar da sababbin rukunin ƙimar kudi masu kariya ta sirri don inganta tsaro, sirri, sauƙin amfani, da iya tantance lissafi, tare da kiyaye dacewa da kuɗin da ake da su.

<br/>

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Hoto na 1: Jadawali da ke nuna rukunin ƙimar kudi uku masu kariya ta sirri (Sprout, Sapling da Orchard) har zuwa 29 ga Oktoba, 2025, kafin Ironwood ya fara aiki

<br/>

## Rukunin ƙimar kudi masu kariya ta sirri 


1. <h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood Pool</h3>

Ironwood shi ne babban rukunin ƙimar kudi mai kariya ta sirri na yanzu. Ya fara aiki a ranar 28 ga Yuli, 2026 a tubalin bayanai na 3,428,143, a matsayin wani ɓangare na sabunta dokokin Zcash na NU6.3, kuma a cikinsa ne sabuwar ƙimar kudi mai kariya ta sirri ke kasancewa yanzu.

An ƙirƙire shi ne saboda an gano rauni a tsarin tabbatarwa na Orchard a watan Mayu, 2026. Babu wata shaida da ke nuna an taɓa cin gajiyar wannan rauni, amma lahani ya sa ba za a iya tabbatar da ingancin adadin kuɗin da ke kariya ta sirri ta amfani da proofs kaɗai ba. Maimakon gyara tsohon tsarin, cibiyar sadarwar ta ƙirƙiri sabon pool mai gyararren circuit, sannan ta matsar da ƙima ta tsarin daidaita kudin shiga da fita, wanda ke ƙirga kowane kuɗi a bainar jama'a. Wannan lissafin ne ke dawo da tabbacin cewa an tallafa wa duk adadin kuɗin da ke kariya ta sirri.

Ironwood ya sake amfani da tsarin Actions na Orchard da proofs na Halo 2, don haka yana aiki kamar yadda aka saba a kullum. Akwai sababbin abubuwa biyu: mu'amaloli suna amfani da tsarin v6, kuma Kimar kudi ta sirri na Ironwood na iya **dawo da ita ta amfani da quantum** a ƙarƙashin [ZIP 2005](https://zips.z.cash/zip-2005), ma'ana za a iya dawo da rikodin kuɗi a kan blockchain idan kwamfutar quantum ta gaba ta karya cryptography na yau. Wannan hanyar dawo da bayanai ce, ba kariya daga quantum ba, kuma ba ta shafi tsoffin rukunin ba.

Ba kwa buƙatar sabon adireshin karbar kudi. Adireshoshin haɗaɗɗu suna haɗa masu karɓa da dama, kuma wallet ɗinku zai zaɓi rukunin da ya dace muku.

____

2. <h3 id="orchard" class="text-3xl font-bold my-4">Orchard Pool</h3>


![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Hoto na 2: Jadawali da ke nuna pool na Orchard har zuwa 29 ga Oktoba, 2025, kafin Ironwood ya fara aiki

<br/>

An kunna Rukunin ZEC mai kariya ta sirri na Orchard a ranar 31 ga Mayu, 2022 a matsayin wani ɓangare na sabunta dokokin Zcash na NU5. Orchard ya gabatar da sabon [shielded protocol](/zcash-tech/orchard) wanda ya kawar da buƙatar taron kafa amintattun ma'aunai, kuma ya zama babban rukunin ƙimar kudi mai kariya ta sirri da Adireshoshin Haɗaɗɗu (UAs) ke amfani da shi.

Orchard ya inganta sauƙin amfani, inganci, da sirri sosai ta hanyar rage zubewar bayanan mu'amala da kuma gabatar da tsarin mu'amala mai sassauci wanda ya dogara da Actions maimakon tsoffin abubuwan shigarwa da fitarwa masu kariya ta sirri.

Tun bayan fara aiki na sabunta dokokin Zcash na Ironwood a ranar 28 ga Yuli, 2026, **Orchard na kashewa kawai ne**. Babu sabuwar ƙima da za ta iya shiga pool ɗin. Har yanzu ana iya kashe kuɗin da ke ciki, kuma ana ƙaura da su zuwa Ironwood ta tsarin daidaita kudin shiga da fita. Wallets suna kula da wannan a madadinku, ko da yake yawancinsu suna ba ku damar sarrafa saurin ƙaurar. Kowane motsi na kuɗi daga Orchard yana nuna adadinsa a kan blockchain, don haka yadda wallet ke raba ƙaurar da tsara lokacinta yana da muhimmanci ga sirrin kudi.

Idan kuna da kuɗin Orchard, duba [Ironwood](/zcash-tech/ironwood) don fahimtar abin da ƙaurar ke nufi a aikace.

____

3. <h3 id="sapling" class="text-3xl font-bold my-4">Sapling Pool</h3>


![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Hoto na 3: Jadawali da ke nuna pool na Sapling har zuwa 29 ga Oktoba, 2025, kafin Ironwood ya fara aiki

<br/>

[Zcash Sapling](https://z.cash/upgrade/sapling) sabuntawa ce ga protocol na Zcash da aka gabatar a ranar 28 ga Oktoba, 2018. Babbar ingantawa ce a kan sigar da ta gabata da aka sani da Sprout, wadda ke da wasu iyakoki ta fuskar sirrin kudi, inganci, da sauƙin amfani. 

Wasu daga cikin abubuwan da aka inganta sun haɗa da ingantaccen aiki ga adireshoshin karbar kudi masu kariya ta sirri, ingantattun viewing keys don bai wa masu amfani damar duba mu'amalolin shigowa da fita ba tare da bayyana private keys ɗinsu ba, da kuma Independent Zero Knowledge keys ga wallet na na'urar ajiya yayin sanya tabbacin dijital kan mu'amala. 

Zcash Sapling yana ba masu amfani damar yin mu'amaloli masu zaman kansu cikin ƴan daƙiƙa kaɗan, idan aka kwatanta da tsawon lokacin da hakan ke ɗauka a cikin jerin Sprout. 

Kare mu'amaloli yana ƙarfafa sirrin kudi, yana mai da ba zai yiwu ɓangarori na uku su haɗa mu'amaloli ko tantance adadin ZEC da ake turawa ba. Sapling kuma yana inganta sauƙin amfani ta hanyar rage ƙarfin kwamfuta da ake buƙata don samar da mu'amaloli masu zaman kansu, wanda ke sa su fi sauƙin isa ga masu amfani.

Adireshoshin wallet na Sapling suna farawa da "zs", kuma ana iya ganin haka a duk wallet mai kariya ta sirri na Zcash da ake tallafawa (Zkool, Wallet na Zingo da sauransu) waɗanda ke da adireshoshin Sapling a ciki. Zcash Sapling na nuna gagarumin ci gaba a fasaha ta fuskar sirrin kudi da ingancin mu'amaloli, wanda ya sa Zcash ta zama kudin dijital mai amfani kuma ingantacce ga masu amfani da ke daraja sirri da tsaro.

____

4. <h3 id="sprout" class="text-3xl font-bold my-4">Sprout Pool</h3>


![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Hoto na 4: Jadawali da ke nuna pool na Sprout har zuwa 29 ga Oktoba, 2025, kafin Ironwood ya fara aiki

Sprout shi ne protocol na sirrin kudi na Zero Knowledge na farko da aka ƙaddamar a buɗe kuma ba tare da izini ba. An ƙaddamar da shi a ranar 28 ga Oktoba, 2016.

Ana gane adireshoshin Sprout ta haruffa biyu na farko, waɗanda koyaushe suke “zc”. An sanya masa suna “Sprout” ne musamman don jaddada cewa software ɗin matashiyar sarkar tubalan ce mai tasowa, mai babban damar haɓaka kuma a buɗe take ga ci gaba. 

An yi amfani da Sprout a matsayin kayan aiki na farko don [Zcash hakar kudaden dijital ta farkon tafiya a hankali](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/), wanda ya samar da rabon ZEC da ladan tubalan bayanai ga masu hakar ma'adinan crypto. 

Yayin da yanayin Zcash ke ci gaba da faɗaɗa tare da ƙaruwa yawan mu'amaloli masu kariya ta sirri, an lura cewa jerin Zcash Sprout sun zama masu iyaka da rashin inganci wajen kare sirrin masu amfani, ƙara ƙarfin sarrafa mu'amaloli, da sarrafa su. Wannan ya haifar da gyaran cibiyar sadarwa da sabuntawar Sapling. 

---
5. <h3 id="transparent" class="text-3xl font-bold my-4">Pool na Bayyane</h3>
<br/>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Hoto na 5: Jadawali da ke nuna pool na Bayyane har zuwa 29 ga Oktoba, 2025, kafin Ironwood ya fara aiki

<br/>

Pool na Bayyane na Zcash ba shi da kariya ta sirri kuma ba ya kiyaye sirri. Adireshin wallet na Bayyane a kan Zcash yana farawa da harafin “t”, kuma sirrin kudi ya yi ƙasa sosai idan aka yi amfani da irin wannan adireshin wajen mu'amaloli.

Mu'amalolin Bayyane a cikin Zcash suna kama da mu'amalolin Bitcoin, waɗanda ke tallafa wa mu'amaloli masu sa hannun dijital da yawa kuma suke amfani da daidaitattun adireshoshin jama'a.

Yawanci, masu amfani da Zcash na Bayyane su ne dandalan musayar kuɗi na tsakiya don tabbatar da cewa akwai babban matakin bayyananniyar mu'amala da tabbatarwa a cibiyar sadarwa yayin aikawa da karɓar ZEC tsakanin masu amfani.

Yana da muhimmanci a lura cewa duk da cewa adireshoshin Zcash masu kariya ta sirri suna ba da babban matakin sirrin kudi yayin mu'amaloli, suna kuma buƙatar ƙarin ƙarfin sarrafa kwamfuta don aiwatar da mu'amaloli. Saboda haka, wasu masu amfani na iya zaɓar adireshoshin Bayyane don mu'amalolin da ba sa buƙatar irin wannan matakin sirri.

<br/>

## Hanyar da aka ba da shawarar don canja wurin tsakanin pools

Idan ana son samun babban matakin sirrin kudi yayin mu'amala a kan Cibiyar Sadarwar Zcash, ana ba da shawarar ku bi waɗannan hanyoyin;

Mu'amalolin da ke faruwa tsakanin wallets na “z zuwa z” a kan blockchain na Zcash galibi suna da kariya ta sirri, kuma wani lokaci ana kiransu Mu'amaloli Masu Zaman Kansu saboda babban matakin sirrin kudi da suke samarwa. Wannan yawanci ita ce hanya mafi kyau kuma aka fi ba da shawarar aikawa da karɓar $ZEC idan ana buƙatar sirrin kudi. 

---

Idan kuka aika ZEC daga “Z-address” zuwa “T-address”, wannan yana nufin wani nau'in mu'amala ne na cire kariyar sirri. A irin wannan mu'amala, matakin sirrin kudi ba koyaushe yake da yawa ba, domin wasu bayanai za su bayyana a kan blockchain sakamakon aikawa da ZEC zuwa Adireshin Bayyane. Ba koyaushe ake ba da shawarar cire kariyar sirri ba idan ana buƙatar babban sirrin kudi. 

---

Canja wurin ZEC daga Adireshin Bayyane (T-address) zuwa Z-address ana kiransa sanya kariyar sirri. A irin wannan mu'amala, matakin sirrin kudi ba koyaushe yake kai na mu'amalar z-z ba, amma ana kuma ba da shawarar sa idan ana buƙatar sirrin kudi. 

---

Aika ZEC daga Adireshin Bayyane (T-address) zuwa wani Adireshin Bayyane (T-address) a kan Cibiyar Sadarwar Zcash (mu'amalar T-T) yana kama sosai da mu'amalar Bitcoin. Wannan ne ya sa ake kiran mu'amalolin T-T a kan Zcash mu'amalolin Jama'a koyaushe, domin bayanan mu'amala na mai aikawa da mai karɓa suna bayyana ga jama'a, wanda ke sa sirrin kudi ya yi ƙasa sosai a irin wannan mu'amala. 

Yawancin dandalan cinikin kudaden dijital na tsakiya suna amfani da Adireshin Bayyane (“T-address”) don mu'amala a kan blockchain na Zcash, amma irin wannan mu'amala (T-T) ba ta da siffofin sirri.

<br/>

## Ƙaurar kuɗi daga Orchard zuwa Ironwood

Ana ci gaba da ƙaura yanzu. An kulle Orchard don hana sababbin ajiya, kuma ana matsar da ƙimar da har yanzu ke cikinsa zuwa Ironwood a mu'amala ɗaya bayan ɗaya. Kuna iya duba jimillar a [ironwood.live](https://ironwood.live/).

Abin da wannan ke nufi ya danganta da inda kuɗinku suke:

1. **Sabbin mu'amaloli masu kariya ta sirri** suna shiga Ironwood kai tsaye. Ba kwa buƙatar yin komai.
2. **Kuɗin Orchard da ke ciki** suna buƙatar ƙaura. Wallets da ake kula da su suna yin wannan a madadinku, yawanci a matakai maimakon lokaci guda.
3. **Ba a shafi Sapling ba**, kuma har yanzu yana karɓar kuɗi. Orchard ne kawai aka kulle.
4. **Tsarin daidaita kudin shiga da fita yana ƙirga duk abin da ke wucewa** tsakanin pools, kuma hakan ne ke tabbatar da cewa ba a ƙirƙiri kuɗi a hanya ba.

> **Abin lura game da sirrin kudi.** Tsarin daidaita kudin shiga da fita yana wallafa *adadin* da ke wucewa tsakanin pools, tare da tsayin tubalin bayanai. Ana ɓoye mai aikawa da mai karɓa kamar yadda aka saba, amma ana iya danganta adadi na musamman da ku. Wannan ne ya sa wallets ke yin ƙaura a matakai ta amfani da adadi na yau da kullum, maimakon matsar da duk ma'aunin kuɗinku a lokaci guda cikin adadin da za a iya gane shi. Ku bar wallet ɗinku ya tsara saurin ƙaurar, kuma ku yi la'akari da amfani da Tor ko VPN don kada a danganta adireshin IP ɗinku da adadin da kuke matsarwa.

Duba [Ironwood](/zcash-tech/ironwood) don bayani game da sabuntawar kanta, da kuma [Tsarin daidaita kudin shiga da fita](/zcash-tech/the-turnstile) don fahimtar yadda lissafin ke aiki.

<br/>

## Kurakurai na yau da kullum da ya kamata a guje musu

- **Aikawa daga t-address zuwa t-address** — komai a bayyane yake ga jama'a, babu sirrin kudi. Koyaushe ku fara sanya kariyar sirri ga kuɗin.
- **Zaton cewa Orchard har yanzu yana karɓar kuɗi** — tun 28 ga Yuli, 2026 na kashewa kawai ne. Ana iya fitar da ƙima, amma ba za a iya saka sabuwar ƙima ba
- **Rikita Sapling da adireshoshin Haɗaɗɗu** — adireshoshin Sapling suna farawa da `zs`. Adireshoshin Haɗaɗɗu suna farawa da `u1` kuma suna haɗa masu karɓa da dama, don haka pool ɗin da biyan kuɗinku ya shiga ya danganta da masu karɓar da adireshin ya ƙunsa
- **Barin kuɗi a cikin pool na Sprout** — an daina amfani da Sprout tun shekaru da suka wuce; ku fitar da kuɗin daga ciki
- **Zaton cewa ƙaura ba za ta bayyana ko kaɗan ba** — adadin da ke wucewa ta tsarin daidaita kudin shiga da fita a bayyane yake ga jama'a, ko da yake ba a bayyana mai aikawa da mai karɓa ba
- **Zaton cewa sanya kariyar sirri (t → z) yana ba da cikakken sirri** — aikin sanya kariyar sirri yana bayyana a kan blockchain, amma ba a bayyana abubuwan da ke ciki ba

---

## Shafuka masu alaƙa

- [Ironwood](/zcash-tech/ironwood) — Sabuntawar da ta ƙirƙiri rukunin ƙimar kudi na yanzu
- [Tsarin daidaita kudin shiga da fita](/zcash-tech/the-turnstile) — Yadda ake tantance motsin ƙima tsakanin pools
- [Wallets](/using-zcash/wallets) — Wallets da ake kula da su da waɗanda suke Ironwood a shirye
- [Mu'amalolin kudi](/using-zcash/transactions) — Yadda ake aika mu'amaloli masu kariya ta sirri
- [Siyan ZEC](/using-zcash/buying-zec) — Samun ZEC kafin amfani da shi a cikin pools
- [zk-SNARKs](/zcash-tech/zk-snarks) — Tushen cryptography na rukunin ƙimar kudi masu kariya ta sirri
- [Menene ZEC da Zcash](/start-here/what-is-zec-and-zcash) — Bayanin asali game da sirrin kudi na Zcash
