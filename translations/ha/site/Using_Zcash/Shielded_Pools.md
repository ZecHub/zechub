<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Pool na Ƙima

## A taƙaice

- Zcash yana da **pool na ƙima guda biyar [value pools]**: na bayyane ga jama'a [Transparent], Sprout, Sapling, Orchard da Ironwood.
- **Ironwood** shi ne sabon pool mai kariya ta sirri [shielded]. An kunna shi tare da NU6.3 a ranar 28 Yuli 2026, a tubalin bayanai na 3,428,143, kuma sabon ƙimar da aka kare ta sirri tana shiga cikinsa.
- **Orchard** na **kashe kudi kawai**: ba za a iya shigar da sabon ƙima cikinsa ba, amma ana iya kashe kuɗin da ke cikinsa ko a ƙaura da su zuwa Ironwood.
- **Sapling** (adireshoshin da ke farawa da `zs`) har yanzu ana karɓarsa kuma ana samun goyon baya gare shi sosai.
- **Sprout** shi ne asalin pool mai kariya ta sirri daga 2016. Sabbin wallets sun fi mayar da hankali kan Sapling da Ironwood.
- Adireshoshin na bayyane ga jama'a (`t...`) suna aiki kamar na Bitcoin: komai a bayyane yake ga kowa.
- Ana iya ganin ƙaura tsakanin pools a fili, kuma tsarin daidaita kudin shiga da fita [turnstile] yana ƙirga ta. Biyan kuɗi mafi sirri yana kasancewa a cikin pool mai kariya ta sirri.

## Menene pool na ƙima?

Zcash yana ajiye kuɗi a tsarin lissafi daban-daban da ake kira **pool na ƙima**. Kowanne pool yana da nasa ƙa'idojin sirri na lissafi da kuma nasa siffofin sirrin kudi [privacy]. Tsarin dokokin yana bin diddigin yawan ƙimar da ke cikin kowane pool, kuma yana bincika duk wata ƙaura tsakaninsu, don haka matsala a pool ɗaya ba za ta iya ƙirƙirar tsabar kuɗi a wani pool ba.

| Pool | Sirrin kudi | Bayani |
| --- | --- | --- |
| Na bayyane ga jama'a | Babu | A bayyane yake ga kowa, kamar Bitcoin. Adireshoshin suna farawa da `t`. |
| Sprout | Mai kariya ta sirri | Asalin pool, wanda aka ƙaddamar a ranar 28 Oktoba 2016. |
| Sapling | Mai kariya ta sirri | An gabatar da shi a ranar 28 Oktoba 2018. Adireshoshin suna farawa da `zs`. |
| Orchard | Mai kariya ta sirri | An kunna shi a ranar 31 Mayu 2022 tare da NU5. Bayan Ironwood, kashe kudi kawai ake iya yi daga cikinsa. |
| Ironwood | Mai kariya ta sirri | An kunna shi a ranar 28 Yuli 2026 tare da NU6.3. Sabuwar ƙimar da aka kare ta sirri tana shiga cikinsa. |

Ba kasafai kuke zaɓar pool da kanku ba. **Adireshin haɗaka** (`u1...`) yana haɗa masu karɓa da dama, kuma wallet ɗinku yana zaɓar pool ɗin da ya dace ga kowane biyan kuɗi.

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Hoto na 1: Pools guda uku masu kariya ta sirri (Sprout, Sapling da Orchard) har zuwa 29 Oktoba 2025, kafin a kunna Ironwood

## Pools ɗin

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

An kunna Ironwood a ranar 28 Yuli 2026, a tubalin bayanai na 3,428,143, a matsayin wani ɓangare na sabunta dokokin Zcash [network upgrade] na NU6.3.

An ƙirƙire shi ne saboda an gano raunin tsaro a tsarin samar da proof na Orchard a watan Mayu 2026. Babu wata shaida da ke nuna an taɓa amfani da wannan raunin, amma kuskuren ya sa proofs kaɗai ba za su iya tabbatar da ingancin jimillar kuɗin da ke cikin pool mai kariya ta sirri ba. Maimakon a gyara shi a wurin, cibiyar sadarwar ta ƙirƙiri sabon pool mai ingantaccen circuit, sannan ta ƙaura da ƙima ta hanyar tsarin daidaita kudin shiga da fita wanda ke ƙirga kowace tsabar kuɗi a fili. Wannan lissafin ya dawo da tabbacin cewa duk kuɗin da ke cikin pool mai kariya ta sirri yana da cikakken tallafi.

Ironwood yana sake amfani da tsarin Actions na Orchard da proofs na Halo 2, saboda haka yana aiki iri ɗaya a amfani na yau da kullum. Akwai sababbin abubuwa biyu:

- Mu'amalolin kudi [transaction] suna amfani da tsarin v6.
- Kimar kudi ta sirri [note] ta Ironwood **ana iya dawo da ita ta hanyar lissafin quantum** bisa ga [ZIP 2005](https://zips.z.cash/zip-2005): bayanin tsabar kuɗi a kan blockchain [on-chain] yana ci gaba da kasancewa mai iya dawo da shi idan kwamfuta mai amfani da quantum ta gaba ta karya tsarin ɓoyayyen bayanan da ake amfani da shi a yau. Wannan hanya ce ta dawo da bayanai, ba kariya daga quantum ba, kuma ba ta shafi tsofaffin pools.

Ba kwa buƙatar sabon adireshin karɓar kuɗi. Duba [Ironwood](/zcash-tech/ironwood) don bayanin sabuntawar.

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Hoto na 2: Pool na Orchard har zuwa 29 Oktoba 2025, kafin a kunna Ironwood

An kunna Orchard a ranar 31 Mayu 2022 tare da sabunta dokokin Zcash na NU5. Ya gabatar da wata yarjejeniya mai kariya ta sirri wadda ba ta buƙatar taron kafa amintattun ma'aunai [trusted setup], kuma ta dogara da **Actions** maimakon raba abubuwan shigarwa da fitarwa masu kariya ta sirri. Haka kuma, ya zama babban pool da adireshoshin haɗaka ke amfani da shi.

Tun da aka kunna Ironwood, **ana iya kashe kuɗi daga Orchard kawai**. Ba za a iya shigar da sabon ƙima cikinsa ba. Har yanzu ana iya kashe kuɗin da ke cikinsa, kuma ana tura su zuwa Ironwood ta tsarin daidaita kudin shiga da fita. Wallets ne ke kula da wannan ƙaura, kuma yawancinsu suna ba ku damar sarrafa saurin aiwatar da ita. Ana nuna adadin kowace ƙaura daga Orchard a kan blockchain, don haka yadda wallet ke rarraba ƙaura da kuma lokacin da yake aiwatar da ita suna da tasiri ga sirrin kudi.

Idan kuna da kuɗin Orchard, duba [Ironwood](/zcash-tech/ironwood) don sanin abin da ƙaurar ke nufi a aikace.

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Hoto na 3: Pool na Sapling har zuwa 29 Oktoba 2025, kafin a kunna Ironwood

An gabatar da [Sapling](https://z.cash/upgrade/sapling) a ranar 28 Oktoba 2018. Ya sa ƙirƙirar mu'amaloli masu kariya ta sirri ta yi saurin da ta dace da amfani na yau da kullum, alhali kuwa ƙirƙirar mu'amalolin Sprout tana da jinkiri kuma tana buƙatar albarkatu masu yawa.

Abubuwan da Sapling ya ƙara:

- Ƙirƙirar mu'amaloli masu kariya ta sirri cikin sauri sosai.
- Viewing keys, domin ku iya nuna ayyukan kuɗin da suka shigo da waɗanda suka fita ba tare da fallasa maballin kashe kudinku ba.
- Maballai daban-daban da ke ba wa wallets na na'urar ajiya damar sa hannu kan mu'amaloli masu kariya ta sirri.

Adireshoshin Sapling suna farawa da `zs`. Sapling bai shafi rufe Orchard don kashe kudi kawai ba: har yanzu yana karɓar kuɗi, kuma wallets masu kariya ta sirri suna goyon bayansa.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Hoto na 4: Pool na Sprout har zuwa 29 Oktoba 2025, kafin a kunna Ironwood

Sprout ita ce yarjejeniya ta farko ta sirrin kudi mai amfani da zero-knowledge wadda ke buɗe kuma ba ta buƙatar izini. An ƙaddamar da ita a ranar 28 Oktoba 2016, kuma adireshoshinta suna farawa da `zc`. Sunan ya nuna cewa manhajar sabuwa ce kuma har yanzu tana ci gaba da haɓaka.

Sprout ita ce pool da aka yi amfani da ita a lokacin [lokacin fara hakar kudaden dijital a hankali](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/) wanda ya tsara yadda aka rarraba ZEC a farkon lokaci.

Yayin da amfani da kariyar sirri ya ƙaru, an gano cewa Sprout tana da jinkiri, kuma tana da iyaka ta fuskar sirrin kudi da ƙara ƙarfin sarrafa mu'amaloli. Wannan ya haifar da sabuntawar Sapling. Idan har yanzu kuna da kuɗin Sprout, ku ƙaura da su zuwa sabon pool ta amfani da wallet da ke goyon bayan hakan.

<h3 id="transparent" class="text-3xl font-bold my-4">Na bayyane ga jama'a</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Hoto na 5: Pool na bayyane ga jama'a har zuwa 29 Oktoba 2025, kafin a kunna Ironwood

Pool na bayyane ga jama'a ba ya da sirri. Adireshoshinsa suna farawa da `t`, kuma mu'amalolinsa suna aiki kamar na Bitcoin: goyon bayan sa hannun mutane da dama, adireshoshin da kowa zai iya gani, da kuma ganin kowane mai aikawa, mai karɓa da adadi a kan blockchain.

Dandalan cinikin kuɗi na tsakiya da dama suna amfani da adireshoshin da ake iya gani ga jama'a don ajiyar kuɗin ZEC da cire kuɗi. Saboda haka, biyan kuɗin da ya taɓa ɗaya daga cikin waɗannan adireshoshin yana bayyane ga jama'a a wannan ɓangaren. Ƙirƙirar mu'amaloli masu kariya ta sirri na buƙatar ƙarin lissafi fiye da na mu'amaloli bayyane ga jama'a, shi ya sa wasu ayyuka har yanzu suke zaɓar adireshoshin bayyane ga jama'a.

## Ƙaurar ƙima tsakanin pools

| Ƙaura | Suna | Sirrin kudi |
| --- | --- | --- |
| Daga pool mai kariya ta sirri zuwa wani pool mai kariya ta sirri | z zuwa z | Mafi sirri. Mai aikawa, mai karɓa da adadin suna ɓoye. |
| Daga pool mai kariya ta sirri zuwa pool na bayyane ga jama'a | Cire kariyar sirri | Ana iya ganin adadin da adireshin mai karɓa na bayyane ga jama'a a kan blockchain. |
| Daga pool na bayyane ga jama'a zuwa pool mai kariya ta sirri | Sanya kariyar sirri | Ana iya ganin ɓangaren bayyane ga jama'a, haka kuma adadin da aka ƙaura. |
| Daga pool na bayyane ga jama'a zuwa wani pool na bayyane ga jama'a | t zuwa t | A bayyane yake ga kowa gaba ɗaya. |

Don samun ƙaƙƙarfan sirrin kudi, ku ajiye kuɗi a cikin pool mai kariya ta sirri kuma ku aika daga wannan pool zuwa wani pool mai kariya ta sirri a duk lokacin da za ku iya.

## Orchard zuwa Ironwood

An rufe Orchard ga sabbin ajiyar kuɗi, kuma ana ƙaura da ƙimar da ta riga ta kasance cikinsa zuwa Ironwood ta tsarin daidaita kudin shiga da fita. Kuna iya bibiyar jimillar kuɗin a [ironwood.live](https://ironwood.live/).

Abin da wannan ke nufi a gare ku:

1. **Sabbin ayyukan da ke da kariyar sirri** suna shiga Ironwood kai tsaye. Ba kwa buƙatar yin komai.
2. **Kuɗin Orchard da ke akwai** suna buƙatar ƙaura. Wallets masu goyon bayan Ironwood za su yi muku wannan, yawanci a matakai.
3. **Ba a shafi Sapling ba.** Orchard kaɗai aka rufe.
4. **Tsarin daidaita kudin shiga da fita yana ƙirga kowane sauyin pool**, wanda ke nuna cewa ba a ƙirƙiri wata tsabar kuɗi a hanya ba.

> **Ɗaya daga cikin abubuwan da ya kamata a kula da su game da sirrin kudi.** Tsarin daidaita kudin shiga da fita yana wallafa *adadin* da ya sauya daga wani pool zuwa wani, tare da tsayin tubalin bayanai. Mai aikawa da mai karɓa suna ɓoye, amma ana iya danganta wani adadi na musamman da ku. Shi ya sa wallets ke yin ƙaura a matakai, suna amfani da adadin da aka saba amfani da su maimakon matsar da dukkan ma'auni a lokaci guda ta hanyar da za a iya gane ta. Ku bar wallet ɗinku ya tsara saurin ƙaura, kuma ku yi la'akari da amfani da Tor ko VPN don kada a danganta adireshin IP ɗinku da adadin da kuke ƙaura.

Duba [The Turnstile](/zcash-tech/the-turnstile) don sanin yadda lissafin ke aiki.

## Kurakurai da aka saba yi

- **Aika daga adireshin t zuwa wani adireshin t.** Komai a bayyane yake ga kowa. Ku fara sanya kuɗin a pool mai kariya ta sirri.
- **Zaton cewa Orchard har yanzu yana karɓar kuɗi.** Tun daga 28 Yuli 2026, kashe kudi kawai ake iya yi daga cikinsa. Ana iya fitar da ƙima, amma ba za a iya shigar da sabon ƙima ba.
- **Rikita Sapling da adireshoshin haɗaka.** Adireshoshin Sapling suna farawa da `zs`. Adireshoshin haɗaka suna farawa da `u1` kuma suna haɗa masu karɓa da dama, don haka pool ɗin da biyan kuɗinku zai shiga ya danganta da masu karɓar da ke cikin adireshin.
- **Barin kuɗi a cikin Sprout.** Ku ƙaura da su zuwa sabon pool.
- **Zaton cewa ƙaura ba za ta bayyana ba.** Adadin da ya wuce ta tsarin daidaita kudin shiga da fita yana bayyane ga jama'a, ko da yake mai aikawa da mai karɓa ba sa bayyana.
- **Zaton cewa sanya kariyar sirri yana sa komai ya zama sirri gaba ɗaya.** Ana iya ganin aikin sanya kariyar sirri a kan blockchain. Ba a iya ganin abin da ke faruwa daga baya a cikin pool mai kariya ta sirri.

## Shafuka masu alaƙa

- [Ironwood](/zcash-tech/ironwood): sabuntawar da ta ƙirƙiri sabon pool
- [The Turnstile](/zcash-tech/the-turnstile): yadda ake tantance ƙimar da ke ƙaura tsakanin pools
- [Wallets](/using-zcash/wallets): waɗanne wallets ne ke goyon bayan waɗanne pools
- [Transactions](/using-zcash/transactions): yadda ake aika mu'amaloli masu kariya ta sirri
- [Siyan ZEC](/using-zcash/buying-zec): yadda ake samo ZEC kafin amfani da shi a cikin pools
- [zk-SNARKs](/zcash-tech/zk-snarks): ilimin ɓoyayyen bayanai da ke bayan pools masu kariya ta sirri
- [Zcash Basics](/start-here/what-is-zec-and-zcash): bayanan tushe game da sirrin kudi na Zcash
