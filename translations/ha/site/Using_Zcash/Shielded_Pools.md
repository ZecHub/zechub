<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Rukunin Ƙima

## Taƙaitaccen bayani

- Zcash yana da **rukunin ƙima biyar**: Bayyane ga jama'a, Sprout, Sapling, Orchard da Ironwood.
- **Ironwood** shi ne sabon rukunin ZEC masu kariya ta sirri. An kunna shi tare da NU6.3 a ranar 28 ga Yuli, 2026 a tubalin bayanai na 3,428,143, kuma sabon ƙimar da ke da kariya ta sirri yana shiga cikinsa.
- **Orchard** rukunin kashe kuɗi kawai ne: babu sabuwar ƙima da za ta iya shiga cikinsa, kuma ana iya kashe kuɗin da ke cikinsa da kuma ƙaura da su zuwa Ironwood.
- **Sapling** (adireshoshin da suka fara da `zs`) har yanzu ana karɓarsu kuma ana tallafa musu sosai.
- **Sprout** shi ne asalin rukunin da ke da kariya ta sirri na shekarar 2016. Sabbin wallets sun fi mai da hankali kan Sapling da Ironwood.
- Adireshoshin Bayyane ga jama'a (`t...`) suna aiki kamar na Bitcoin: komai a bayyane yake ga jama'a.
- Ana iya ganin ƙaura ƙima tsakanin rukuni a bainar jama'a, kuma tsarin daidaita kuɗin shiga da fita (turnstile) yana ƙirga ta. Biyan kuɗin da ya fi kare sirri yana kasancewa cikin rukunin da ke da kariya ta sirri.

## Menene rukunin ƙima?

Zcash yana adana kuɗi a tsarin lissafi daban-daban da ake kira **value pools**. Kowane pool yana da nasa ƙa'idojin cryptographic da halayen sirri nasa. Ka'idar sadarwar tana bibiyar yawan ƙimar da ke cikin kowane pool, kuma tana bincika duk wani motsi tsakaninsu, don haka matsala a pool ɗaya ba za ta iya samar da tsabar kuɗi a wani pool ba.

| Pool | Sirrin kudi | Bayani |
| --- | --- | --- |
| Bayyane ga jama'a | Babu | A bayyane ga jama'a, kamar Bitcoin. Adireshoshin suna farawa da `t`. |
| Sprout | Mai kariya ta sirri | Asalin pool, wanda aka ƙaddamar a ranar 28 ga Oktoba, 2016. |
| Sapling | Mai kariya ta sirri | An gabatar da shi a ranar 28 ga Oktoba, 2018. Adireshoshin suna farawa da `zs`. |
| Orchard | Mai kariya ta sirri | An kunna shi a ranar 31 ga Mayu, 2022 tare da NU5. An takaita shi ga kashe kuɗi kawai bayan Ironwood. |
| Ironwood | Mai kariya ta sirri | An kunna shi a ranar 28 ga Yuli, 2026 tare da NU6.3. Sabon ƙimar da ke da kariya ta sirri yana shiga cikinsa. |

Ba kasafai kuke zaɓar pool da kanku ba. **Adireshin bai ɗaya** (`u1...`) yana haɗa masu karɓa da dama, kuma wallet ɗinku yana zaɓar pool ɗin da ya dace da kowane biyan kuɗi.

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Hoto na 1: Rukunin uku masu kariya ta sirri (Sprout, Sapling da Orchard) har zuwa 29 ga Oktoba, 2025, kafin a kunna Ironwood

## Rukunonin

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

An kunna Ironwood a ranar 28 ga Yuli, 2026 a tubalin bayanai na 3,428,143 a matsayin wani ɓangare na sabunta dokokin Zcash na NU6.3.

An samar da shi ne saboda an gano wani rauni a tsarin tabbatar da Orchard a watan Mayu, 2026. Babu wata shaida cewa an taɓa amfani da wannan rauni, amma matsalar tana nufin cewa proofs kaɗai ba za su iya tabbatar da sahihancin adadin kuɗin da ke da kariya ta sirri ba. Maimakon gyara tsohon rukunin, cibiyar sadarwar ta ƙirƙiri sabon pool mai ingantaccen circuit, sannan ta ƙaura da ƙima ta hanyar tsarin daidaita kuɗin shiga da fita wanda ke ƙirga kowace tsabar kuɗi a bainar jama'a. Wannan lissafin yana tabbatar da cewa duk ƙimar da ke da kariya ta sirri tana da cikakken goyon bayan kuɗi.

Ironwood yana sake amfani da tsarin Aiki na Orchard da proofs na Halo 2, don haka yana aiki iri ɗaya a amfani na yau da kullum. Akwai sababbin abubuwa biyu:

- Mu'amalar kuɗi suna amfani da tsarin v6.
- Kimar kudi ta sirri na Ironwood za a iya **farfaɗo da ita ta amfani da kwamfutar quantum** bisa ga [ZIP 2005](https://zips.z.cash/zip-2005): ana iya sake farfaɗo da rikodin kuɗi a kan blockchain idan kwamfutar quantum ta gaba ta karya cryptography na yau. Wannan hanyar farfaɗowa ce, ba kariya daga quantum ba, kuma ba ta shafi tsofaffin rukunoni.

Ba kwa buƙatar sabon adireshi. Duba [Ironwood](/zcash-tech/ironwood) don cikakken bayani kan sabuntawar.

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Hoto na 2: Pool ɗin Orchard har zuwa 29 ga Oktoba, 2025, kafin a kunna Ironwood

An kunna Orchard a ranar 31 ga Mayu, 2022 tare da sabunta dokokin Zcash na NU5. Ya gabatar da wata yarjejeniya mai [kariyar sirri](/zcash-tech/orchard) ba tare da taron kafa amintattun ma'aunai ba, wadda ta dogara da **Ayyuka** maimakon shigarwa da fitarwa masu kariya ta sirri daban-daban, kuma ya zama babban pool da adireshoshin bai ɗaya ke amfani da shi.

Tun lokacin da aka kunna Ironwood, **ana iya kashe kuɗi daga Orchard kawai**. Babu sabuwar ƙima da za ta iya shiga cikinsa. Har yanzu ana iya kashe kuɗin da ke cikinsa, kuma suna shiga Ironwood ta tsarin daidaita kuɗin shiga da fita. Wallets ne ke gudanar da ƙaurar, kuma yawancinsu suna ba ku damar sarrafa saurin ƙaurar. Ana nuna adadin kowane ƙaura daga Orchard a kan blockchain, don haka yadda wallet ke raba ƙaura da tsara lokacinta yana da muhimmanci ga sirrin kudi.

Idan kuna da kuɗi a Orchard, duba [Ironwood](/zcash-tech/ironwood) don fahimtar abin da ƙaura ke nufi a aikace.

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Hoto na 3: Pool ɗin Sapling har zuwa 29 ga Oktoba, 2025, kafin a kunna Ironwood

An gabatar da [Sapling](https://z.cash/upgrade/sapling) a ranar 28 ga Oktoba, 2018. Ya sa ƙirƙirar mu'amalar kuɗi masu kariya ta sirri ta yi sauri yadda za a yi amfani da su a kullum, alhali ƙirƙirar mu'amalar kuɗi ta Sprout tana jinkiri kuma tana da nauyi.

Abubuwan da Sapling ya ƙara:

- Ƙirƙirar mu'amalar kuɗi masu kariya ta sirri cikin sauri sosai.
- Viewing keys, don ku iya nuna ayyukan kuɗin da aka shigo da wanda aka fitar ba tare da bayyana maballin kashe kuɗinku ba.
- Maballan daban-daban da ke ba wallets na na'urar ajiya damar sanya hannu kan mu'amalar kuɗi masu kariya ta sirri.

Adireshoshin Sapling suna farawa da `zs`. Sapling bai shafi takaita Orchard ga kashe kuɗi kawai ba: har yanzu yana karɓar kuɗi, kuma wallets masu kariya ta sirri suna tallafa masa.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Hoto na 4: Pool ɗin Sprout har zuwa 29 ga Oktoba, 2025, kafin a kunna Ironwood

Sprout ita ce yarjejeniya ta farko ta sirrin kudi ta zero-knowledge mai buɗe ido, wadda kowa zai iya amfani da ita ba tare da izini ba. An ƙaddamar da ita a ranar 28 ga Oktoba, 2016, kuma adireshoshinta suna farawa da `zc`. Sunan ya nuna cewa manhajar sabuwa ce kuma har yanzu tana haɓaka.

Sprout ita ce pool da aka yi amfani da ita a lokacin [jinkirin fara hakar kudaden dijital](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/) wanda ya tsara yadda aka rarraba ZEC a farkon lokaci.

Yayin da amfani da kariyar sirri ya ƙaru, an tabbatar da cewa Sprout tana da jinkiri kuma tana da iyakoki ta fuskar sirri da faɗaɗawa, lamarin da ya kai ga sabuntawar Sapling. Idan har yanzu kuna da kuɗi a Sprout, ku mayar da su zuwa sabon pool ta amfani da wallet mai tallafa masa.

<h3 id="transparent" class="text-3xl font-bold my-4">Bayyane ga jama'a</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Hoto na 5: Pool ɗin Bayyane ga jama'a har zuwa 29 ga Oktoba, 2025, kafin a kunna Ironwood

Pool ɗin bayyane ga jama'a ba ya kare sirrin kudi. Adireshoshinsa suna farawa da `t`, kuma mu'amalar kuɗi suna aiki kamar na Bitcoin: tallafin sa hannun mutane da dama, adireshoshin bayyane ga jama'a, da kuma ganin kowane mai aikawa, mai karɓa da adadi a kan blockchain.

Yawancin dandalan cinikin kudaden dijital masu gudanar da harkoki a tsakiya suna amfani da adireshoshin bayyane ga jama'a don ajiya da cire kuɗin ZEC, don haka biyan kuɗin da ya shafi ɗaya daga cikin waɗannan adireshoshin yana bayyane a wannan ɓangaren. Ƙirƙirar mu'amalar kuɗi masu kariya ta sirri na buƙatar ƙarin lissafi fiye da masu bayyane ga jama'a, shi ya sa wasu ayyuka har yanzu suke zaɓar adireshoshin bayyane ga jama'a.

## Motsa ƙima tsakanin rukunoni

| Motsi | Suna | Sirrin kudi |
| --- | --- | --- |
| Mai kariya ta sirri zuwa mai kariya ta sirri | z zuwa z | Shi ne mafi kare sirri. Mai aikawa, mai karɓa da adadi suna ɓoye. |
| Mai kariya ta sirri zuwa bayyane ga jama'a | Cire kariyar sirri | Ana iya ganin adadin da mai karɓa na bayyane ga jama'a a kan blockchain. |
| Bayyane ga jama'a zuwa mai kariya ta sirri | Sanya kariyar sirri | Ana iya ganin ɓangaren bayyane ga jama'a, haka kuma adadin da aka motsa. |
| Bayyane ga jama'a zuwa bayyane ga jama'a | t zuwa t | Komai a bayyane yake ga jama'a. |

Don samun kariyar sirri mai ƙarfi, ku ajiye kuɗi a pool mai kariya ta sirri, kuma duk lokacin da za ku iya, ku aika daga pool mai kariya ta sirri zuwa wani pool mai kariya ta sirri.

## Orchard zuwa Ironwood

An rufe Orchard ga sabbin ajiya, kuma ƙimar da ta riga ta kasance a cikinsa tana shiga Ironwood ta tsarin daidaita kuɗin shiga da fita. Kuna iya bibiyar jimillar ƙimar a [ironwood.live](https://ironwood.live/).

Abin da wannan ke nufi gare ku:

1. **Sabbin ayyukan kariyar sirri** suna shiga Ironwood kai tsaye. Babu abin da za ku yi.
2. **Dole ne a ƙaura da kuɗin Orchard da ke ciki.** Wallets masu tallafa wa Ironwood suna yi muku wannan, yawanci a matakai.
3. **Sapling bai shafi wannan ba.** Orchard ne kaɗai aka rufe.
4. **Tsarin daidaita kuɗin shiga da fita yana ƙirga kowane motsi**, wanda ke nuna cewa ba a ƙirƙiri wata tsabar kuɗi a hanya ba.

> **Abin lura kan sirrin kudi.** Tsarin daidaita kuɗin shiga da fita yana bayyana *adadin* da ya wuce tsakanin rukunoni, tare da tsayin tubalin bayanai. Mai aikawa da mai karɓa suna ɓoye, amma za a iya danganta adadi na musamman da ku. Shi ya sa wallets suke ƙaura a matakai ta amfani da adadi na yau da kullum maimakon matsar da dukkan ma'auni lokaci guda ta yadda za a iya gane shi. Ku bar wallet ɗinku ya tsara saurin ƙaura, kuma ku yi la'akari da amfani da Tor ko VPN don kada a danganta adireshin IP ɗinku da adadin kuɗin da kuke motsawa.

Duba [The Turnstile](/zcash-tech/the-turnstile) don sanin yadda lissafin yake aiki.

## Kurakurai da ake yawan yi

- **Aika daga adireshin t zuwa adireshin t.** Komai a bayyane yake ga jama'a. Ku fara sanya kuɗin cikin kariyar sirri.
- **Zaton cewa har yanzu Orchard yana karɓar kuɗi.** An takaita shi ga kashe kuɗi kawai tun ranar 28 ga Yuli, 2026. Ana iya fitar da ƙima daga ciki, amma babu sabuwar ƙima da ke shiga.
- **Rikita Sapling da adireshoshin bai ɗaya.** Adireshoshin Sapling suna farawa da `zs`. Adireshoshin bai ɗaya suna farawa da `u1` kuma suna haɗa masu karɓa da dama, don haka pool ɗin da biyan kuɗinku zai shiga ya danganta da masu karɓan da adireshin ya ƙunsa.
- **Barin kuɗi a Sprout.** Ku mayar da su zuwa sabon pool.
- **Zaton cewa ba za a ga ƙaura ba.** Ana iya ganin adadin da ya wuce ta tsarin daidaita kuɗin shiga da fita, ko da yake ba a ganin mai aikawa da mai karɓa.
- **Zaton cewa sanya kariyar sirri yana ɓoye komai.** Ana iya ganin aikin sanya kariyar sirri a kan blockchain. Ba a ganin abin da ke faruwa daga baya a cikin pool mai kariya ta sirri.

## Shafuka masu alaƙa

- [Ironwood](/zcash-tech/ironwood): sabuntawar da ta ƙirƙiri sabon pool
- [The Turnstile](/zcash-tech/the-turnstile): yadda ake binciken ƙimar da ke motsawa tsakanin rukunoni
- [Wallets](/using-zcash/wallets): wallets ɗin da ke tallafa wa kowane pool
- [Mu'amalar kuɗi](/using-zcash/transactions): yadda ake aika mu'amalar kuɗi masu kariya ta sirri
- [Siyan ZEC](/using-zcash/buying-zec): yadda ake sayen ZEC kafin amfani da shi a rukunoni
- [zk-SNARKs](/zcash-tech/zk-snarks): ilimin cryptography da ke bayan rukunonin da ke da kariya ta sirri
- [Zcash Muhimman bayanai](/start-here/what-is-zec-and-zcash): bayanan tushe kan sirrin kudi na Zcash
