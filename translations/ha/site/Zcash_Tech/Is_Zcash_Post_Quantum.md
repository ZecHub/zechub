<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Is_Zcash_Post_Quantum.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara shafi"/>
</a>

# Shin Zcash ya zama mai jure hare-haren quantum?

## Amsa a taƙaice

A'a, ba tukuna ba.

Tun bayan sabunta dokokin Zcash [network upgrade] na Ironwood, ana iya **kwato Zcash idan aka yi amfani da kwamfutar quantum** [quantum-recoverable] idan kudin suna cikin pool na Ironwood. Wannan babban ci gaba ne, amma ba daidai yake da kasancewa amintacce daga hare-haren quantum ba. Bayanin fasaha na ZIP 2005 da ke bayan wannan ya faɗi hakan kai tsaye: wannan sauyin “ba ya sa ka'idar ta zama amintacciya daga masu kai hari ta amfani da quantum da kansa”. Yana shirya kudaden Ironwood domin a iya motsa su ta hanyar Ka'idar Kwato Kudi ta gaba bayan an kashe tsarin ɓoye bayanai na yanzu.

Wannan shafi ya bambanta abin da Zcash ke karewa a yau, abin da Ironwood ya sauya, abin da har yanzu ke cikin haɗari, da kuma abin da shawara ce kawai. Teburin matsayi na [status table](#status-table) kusa da ƙarshen shafin yana nuna matsayin kowane ɓangare da lokacin da aka bincika shi na ƙarshe.

<br/>

## Ga wa aka rubuta wannan

- Duk wanda ya ga “ana iya kwato shi da kwamfutar quantum” [quantum-recoverable] ya ɗauka yana nufin “kwamfutar quantum ba za ta iya karya shi ba” [quantum-proof]
- Masu riƙe da kuɗi da ke yanke shawarar ko za su matsar da kuɗi zuwa Ironwood
- Marubuta da masu gudanarwa da ke buƙatar amsa mai tushe da za su nuna wa mutane

Don samun bayanin farko game da kwamfutocin quantum, ku fara da [Tsaron Bayan-Quantum a cikin Zcash](/zcash-tech/post-quantum-security).

<br/>

## Dalilin da ya sa tambayar ke da ruɗani

Ana amfani da “bayan-quantum” [post-quantum] kamar wata sifa guda ce. Ga Zcash, akwai aƙalla tambayoyi huɗu dabam-dabam, kuma kowannensu yana da amsa dabam:

1. **Sirrin kudi.** Shin mai hari da ke amfani da kwamfutar quantum zai iya ganin wanda ya biya wa wani da nawa?
2. **Kashe kuɗi.** Shin mai hari da ke amfani da kwamfutar quantum zai iya kashe kuɗin da ba nasa ba?
3. **Ƙirƙirar kuɗi ba bisa ƙa'ida ba.** Shin mai hari da ke amfani da kwamfutar quantum zai iya ƙirƙirar ZEC daga babu?
4. **Kwato kuɗi.** Idan ya zama dole a kashe tsarin ɓoye bayanai na yanzu, shin masu amfani na gaskiya za su iya fitar da kuɗinsu?

Ironwood yana sauya amsar tambaya ta huɗu kawai, kuma ga Kimar kudi ta sirri [note] da ke cikin pool na Ironwood kawai.

Barazanar da ke tattare da waɗannan duka ita ce mai hari da zai iya lissafa logarithms na sirri a kan lanƙwasar elliptic da Zcash ke amfani da ita. Babbar kwamfutar quantum da ke gudanar da tsarin Shor za ta iya yin hakan. ZIP 2005 ya nuna cewa gano **logarithm guda ɗaya** na iya isa ya haifar da ƙirƙirar kuɗi ba bisa ƙa'ida ba ko satar kuɗi.

<br/>

## Abin da Zcash ke karewa a yau

Wannan tebur yana bayyana yadda ka'idar ke aiki a yanzu, idan aka fuskanci mai hari da zai iya karya lissafin logarithms na sirri. Ya shafi kowane pool mai kariya ta sirri, har da Ironwood, domin Ironwood yana amfani da da'irar Orchard iri ɗaya, proofs na Halo 2 da sa hannun RedPallas kamar Orchard.

| Sifa | Matsayinta a yau idan mai hari yana amfani da kwamfutar quantum | Abin da Ironwood ya sauya |
|---|---|---|
| Sirrin kudi | Yana nan daram idan mai hari bai san adireshin karbar kudi mai kariya ta sirri naka ba. Proofs da sa hannun da aka sake bazuwar su ba sa fallasa ƙarin bayani. Idan mai hari ya san adireshin, zai iya warware bayanan Kimar kudi ta sirri da aka aika zuwa gare shi, har da tsofaffin bayanan da aka adana daga blockchain. | Babu komai. ZIP 2005: “Halin da ya shafi Sirrin kudi bai sauya ba ga kowane pool.” |
| Kashe kuɗi | Ba a kare shi ba. Mai hari zai iya ƙirƙirar proofs na bogi ko sa hannun kashe kuɗi ya sace kuɗi daga kowane pool mai kariya ta sirri, har ma ga adireshoshin da bai taɓa gani ba. | Ba tukuna ba. Kariyar za ta zo ne bayan an sauya zuwa Ka'idar Kwato Kudi a nan gaba. |
| Ƙirƙirar kuɗi ba bisa ƙa'ida ba | Ba a kare shi ba. Mai hari zai iya ƙirƙirar proof mai kama da ingantacce ya ƙirƙiri ZEC a cikin kowane pool mai kariya ta sirri, wataƙila ba wanda zai lura ba. Iyakar kawai ita ce [tsarin daidaita kudin shiga da fita](/zcash-tech/the-turnstile): babu pool da zai iya fitar da kuɗi fiye da ma'aunin da aka rubuta masa. | Ba tukuna ba. Kimar kudi ta sirri ta Ironwood yanzu suna ɗauke da alkawarin duk abin da ke cikinsu ta hanyar da mai hari da ke amfani da kwamfutar quantum bai kamata ya iya ƙirƙirar ta ta bogi ba. Wannan ne Ka'idar Kwato Kudi ta gaba ke buƙata domin adadin kuɗi ya kasance sahihi. |
| Kwato kuɗi | Kimar kudi ta sirri ta Sprout, Sapling da Orchard ba su da hanyar kwato kuɗi. Da zarar an kashe ƙa'idojinsu, duk abin da ya rage a cikinsu ba zai iya samuwa ba. | Ana iya kwato kowace Kimar kudi ta sirri ta Ironwood a ka'ida. Ba za a iya kwato Kimar kudi ta sirri ta Sapling ko Orchard ba. |

Kudin da ake iya gani ga jama'a na ZEC lamari ne dabam. Ana iya ƙirƙirar sa hannun ECDSA na bogi bayan an san maballin jama'a. Ga adireshin karbar kudi na bayyane ga jama'a na yau da kullum, hakan na faruwa a karon farko da aka kashe kuɗi daga gare shi. Haka kuma, akwai ɗan gajeren lokaci yayin da mu'amalar kudi ke jiran tabbatarwa a cikin ma'ajiyar mu'amaloli. ZIP 2005 bai sauya ɗaya daga cikin waɗannan ba.

<br/>

## Abin da Ironwood ya sauya

Ironwood shi ne sabunta dokokin Zcash na NU6.3. An kunna shi a Mainnet a tubalin bayanai na 3,428,143 a ranar 28 ga Yuli 2026. Babban manufarsa ita ce tabbatar da sahihancin adadin kuɗi bayan matsalar sahihancin Orchard (duba shafin [Ironwood](/zcash-tech/ironwood)). An kuma fitar da yiwuwar kwato kuɗi ta quantum daga ZIP 2005 a matsayin wani ɓangare nasa.

- **Sabon tsarin Kimar kudi ta sirri.** Kowace Kimar kudi ta sirri mai fita ta Ironwood tana amfani da tsarin da za a iya kwato idan aka yi amfani da kwamfutar quantum (byte na farko na rubutaccen bayanin Kimar kudi ta sirri shi ne `0x03`). Yanzu ana samo bazuwar Kimar kudi ta sirri daga dukkan filayenta, don haka hash ne ke ɗaure ta da abin da ke cikinta maimakon lissafin lanƙwasar elliptic kawai.
- **Hanyar kwato Kimar kudi ta sirri ta Ironwood kawai.** ZIP 326 ya bayyana sarai cewa ana iya kwato kowace Kimar kudi ta sirri ta Ironwood, amma ba za a iya kwato Kimar kudi ta sirri ta Orchard ba. Saitin wallet ba ya sauya wannan.
- **An daina karɓar sabon ƙima a Orchard.** Ba za a iya tura lada ta Coinbase zuwa Orchard ba, kuma Orchard ba zai iya aikawa zuwa wani adireshin karbar kudi na Orchard ba. Saboda haka, sabon ƙimar kuɗi mai kariya ta sirri yana shiga Ironwood.
- **An shawarci wallet da su matsar da komai.** ZIP 2005 ya ce wallet YA KAMATA su matsar da duk kuɗin da suke sarrafawa, har da kuɗin bayyane ga jama'a, Sprout da Sapling, zuwa Kimar kudi ta sirri ta Ironwood da zarar hakan ya yiwu, sannan su ci gaba da yin haka idan sababbin kuɗi sun shigo.

Abubuwan da Ironwood bai sauya ba: tsarin ɓoye bayanai da ake amfani da shi wajen kashe kuɗi da samar da proofs a yau, ɓoye bayanan Kimar kudi ta sirri, da duk wani abu game da kuɗin bayyane ga jama'a na ZEC.

<br/>

## Iyakokin da har yanzu suke nan

**Akwai lokacin fallasa ga haɗari.** Daga lokacin da aka kunna Ironwood har sai an kashe ƙa'idojin da suka gabata, mai hari da ke amfani da kwamfutar quantum zai iya satar kuɗi, ƙirƙirar kuɗi ba bisa ƙa'ida ba ko hana amfani da kuɗi a kowane pool mai kariya ta sirri. ZIP 2005 ya kira wannan “lokacin fallasa mai tsanani” kuma ya yi gargaɗin cewa hari a wannan lokacin zai iya hana mai kuɗi damar kwato su daga baya. Shi ya sa ya ce Zcash dole ne ta kashe Orchard, Sapling da Sprout **kafin** hare-haren quantum su zama masu yiwuwa.

**Ba a kayyade lokacin kashewa ba, sai ga Sprout.** Babu ZIP da ya tsara kashe Orchard ko Sapling. Sprout ya bambanta: [ZIP 259](https://zips.z.cash/zip-0259) ya lissafa ZIP 2003 cikin sauye-sauyen da NU7 ke aiwatarwa. Saboda haka, tun lokacin da aka kunna NU7, mu'amaloli na sigar 4 ba su da inganci, kuma duk wani ZEC da ya rage a pool na Sprout ba za a iya kashewa ba. An kunna NU7 a Mainnet a tubalin bayanai na 3,543,405 a ranar 6 ga Nuwamba 2026 UTC ([ZIP 259](https://zips.z.cash/zip-0259), sanarwar [dandalin tattaunawa](https://forum.zcashcommunity.com/t/nu7-timeline/57655)). An fara tattaunawa a dandalin tattaunawa a watan Afrilu 2026 game da Sapling da ke ba da damar cire kuɗi kawai.

**Ba a kammala Ka'idar Kwato Kudi ba.** ZIP 2005 ya zana ta a taƙaice kawai, kuma ya ce cikakkun bayananta “na iya sauyawa”. Ba a aiwatar da wani ɓangare nata ba.

**Adana yanzu, warware daga baya.** Rubutattun bayanan sirri na Kimar kudi ta sirri na Ironwood, Orchard, Sapling da Sprout duk a bayyane suke a kan blockchain. Wani zai iya adana su yau ya warware su daga baya, idan ya san adireshin karbar kudin da aka aika musu. Duk adireshin da kuka wallafa ko kuka bayar yana cikin wannan haɗari. ZIP 2005 ya ce “ana duba wasu sauye-sauyen ka'ida” don tura kuɗi a nan gaba.

**Ba a rufe kuɗin bayyane ga jama'a a cikin wannan ba.** Adireshoshin da aka taɓa kashe kuɗi daga gare su ko aka sake amfani da su sun fallasa maballan jama'arsu. Yiwuwa a kwato kuɗi daga wasu adireshoshin bayyane ga jama'a ra'ayi ne kawai a yanzu (ZIP 2007, duba ƙasa).

**Tsarin FROST yana da ƙarin sharadi.** Tare da FROST, kowane mai shiga yana riƙe da maballin kashe kuɗi na quantum (`qsk`), kuma mai hari da ke amfani da kwamfutar quantum da ya mallake shi na iya satar kuɗi. ZIP 2005 ya ba da shawarar a matsar da kuɗin FROST zuwa cikakkiyar ƙa'ida ta bayan-quantum mai goyon bayan raba iko, da zarar an samar da ita.

<br/>

## Shawarwari da bincike

Babu ɗaya daga cikin waɗannan da aka fara amfani da shi.

- **Ka'idar Kwato Kudi.** Tsarin da zai ba da damar kashe kuɗin Ironwood bayan sauyawa. An zana ta a taƙaice a cikin ZIP 2005, amma ba a fayyace ta ba.
- **ZIP 2007, yiwuwar kwato kuɗi daga wasu adireshoshin bayyane ga jama'a.** Lambar ZIP da aka keɓe kawai, tare da tattaunawa a [zips#1302](https://github.com/zcash/zips/issues/1302). Ra'ayin shi ne cewa za a iya kwato sakamakon P2PKH da P2SH waɗanda ba a taɓa bayyana maballan jama'arsu ba, amma tabbacin zai fi rauni fiye da na Ironwood.
- **Sirrin kudi na bayan-quantum ga sanannun adireshoshi.** An buɗe batun tun 2022 a [zips#1133](https://github.com/zcash/zips/issues/1133). Ya lura cewa Zcash “an riga an tsara shi ya kare sirrin kudi daga quantum” idan aka ɓoye adireshoshin, sannan ya tambayi yadda za a faɗaɗa wannan kariya zuwa sanannun adireshoshi, misali da tsarin musayar maballi na bayan-quantum kamar Kyber (yanzu ML-KEM). A watan Yuni 2026, [zips#1307](https://github.com/zcash/zips/issues/1307) ya gabatar da ZIP don bayyana halin sirrin kudi na yanzu da yiwuwar gyara.
- **Aikin Tachyon.** Shawarar sabunta tsarin ƙara ƙarfin sarrafa mu'amaloli. Shafinsa ya ce zai samu “cikakken sirrin kudi na bayan-quantum” a matsayin sakamako na gefe, ta hanyar cire isar da biyan kuɗi daga blockchain da amfani da musayar maballi na bayan-quantum. An bayyana laburarinsa na bayanan da ke ɗauke da proof, Ragu, a matsayin “har yanzu ana ginawa”. Duba [Aikin Tachyon](/zcash-tech/project-tachyon).
- **Cikakkiyar ka'idar Zcash ta bayan-quantum.** Proofs, sa hannu da commitment na bayan-quantum tare. Ana sa ido a kai a [zips#1134](https://github.com/zcash/zips/issues/1134), wanda aka buɗe tun 2016. Babu takamaiman bayani ko jadawali.

<br/>

## Teburin matsayi

An bincika ƙarshe a ranar 13 ga Satumba 2026, ban da layin Sprout, wanda aka sabunta a ranar 13 ga Nuwamba 2026 bayan an kunna NU7. Matsayin taken bayanin fasaha na ZIP da matsayinsa a kan hanyar sadarwa abubuwa ne dabam: har yanzu taken ZIP 2005 yana cewa “An gabatar” duk da cewa an fara aiwatar da ƙa'idodinsa a Mainnet tun Yuli 2026.

| Abu | Matsayin ZIP | Matsayi a kan hanyar sadarwa | Kwanan wata | Tushe |
|---|---|---|---|---|
| Pool na Ironwood mai ɗauke da Kimar kudi ta sirri da za a iya kwato ta quantum (NU6.3) | An gabatar da ZIP 2005, daftarin ZIP 229 da ZIP 258 | **An kunna** a Mainnet | 28 Yuli 2026, tubalin bayanai na 3,428,143 | [ZIP 2005](https://zips.z.cash/zip-2005), [ZIP 258](https://zips.z.cash/zip-0258) |
| An rufe Orchard ga sabon ƙima | An tanadi ZIP 2006, ƙa'idoji a cikin ZIP 258 | **An kunna** a Mainnet | 28 Yuli 2026 | [ZIP 258](https://zips.z.cash/zip-0258) |
| Wallet na matsar da kuɗi zuwa Ironwood | Jagora a cikin ZIP 2005, ZIP 318 da ZIP 326 (Daftarin) | An ba da shawarar, ya danganta da wallet ɗinku | Tun 28 Yuli 2026 | [ZIP 318](https://zips.z.cash/zip-0318), [ZIP 326](https://zips.z.cash/zip-0326) |
| Ka'idar Kwato Kudi | An zana ta a taƙaice a cikin ZIP 2005 kawai | **Ba a aiwatar da ita ba** | Babu kwanan wata | [ZIP 2005](https://zips.z.cash/zip-2005) |
| Kashe Orchard da Sapling | Babu ZIP | **Ba a tsara lokacin ba** | Sapling Tattaunawa tun Afrilu 2026 | [Dandalin tattaunawa](https://forum.zcashcommunity.com/t/sapling-withdraw-only-discussion-kickoff/55223) |
| Kashe kashe kuɗin Sprout (ZIP 2003) | An gabatar, NU7 ya aiwatar bisa ga ZIP 259 (An gabatar) | **An kunna** a Mainnet | 6 Nuwamba 2026, tubalin bayanai na 3,543,405 | [ZIP 2003](https://zips.z.cash/zip-2003), [ZIP 259](https://zips.z.cash/zip-0259) |
| Yiwuwar kwato kuɗi daga bayyane ga jama'a (ZIP 2007) | An tanada | **Shawara** | An tanadi ZIP a ranar 5 Yuli 2025, an buɗe tattaunawa a ranar 17 Yuni 2026 | [zips#1302](https://github.com/zcash/zips/issues/1302) |
| Sirrin kudi na bayan-quantum ga sanannun adireshoshi | Batutuwa a buɗe, babu ZIP | **Bincike** | An buɗe #1133 a ranar 18 Agusta 2022, an buɗe #1307 a ranar 23 Yuni 2026 | [zips#1133](https://github.com/zcash/zips/issues/1133), [zips#1307](https://github.com/zcash/zips/issues/1307) |
| Aikin Tachyon | Babu ZIP | **Shawara**, ana ci gaba da haɓakawa | An fara wallafa shi a Afrilu 2025 | [tachyon.z.cash](https://tachyon.z.cash/roadmap/) |
| Cikakkiyar ka'idar bayan-quantum | Batu a buɗe, babu ZIP | **Aikin gaba** | An buɗe #1134 a ranar 28 Maris 2016 | [zips#1134](https://github.com/zcash/zips/issues/1134) |

A zaɓen ra'ayin al'umma na Zcash Foundation kan NU7 (Fabrairu 2026), kashi 90.5% na ZCAP da kashi 94.6% na masu kuɗi sun goyi bayan yiwuwar kwato kuɗi ta quantum, sannan kusan kowa ya goyi bayan Tachyon. Zaɓen ra'ayi ne kawai, ba yanke shawara ba game da abin da zai shiga NU7.

<br/>

## Abin da za ku iya yi yanzu

- **Matsar da kuɗinku zuwa Ironwood.** Ba za a taɓa iya kwato Kimar kudi ta sirri ta Sapling da Orchard ba. Motsa ƙima tsakanin pools yana nuna adadin a kan blockchain. Saboda haka, ZIP 318 ya ba da shawarar wallet su raba ma'auni zuwa ƙayyadaddun adadi su aika su a hankali cikin lokaci. Ku bar wallet ɗinku ya yi hakan maimakon matsar da komai lokaci guda.
- **Kada ku wallafa adireshoshin karbar kudi masu kariya ta sirri da ba ku buƙata.** Kariyar sirrin kudi daga mai hari na gaba da ke amfani da kwamfutar quantum ya danganta da rashin sanin adireshinku. Ba ya da tsada ƙirƙirar adireshoshin karbar kudi na haɗaka, don haka ku ba kowane mai biya sabon adireshi. ZIP 229 ya ba da shawarar a riƙa sauya adireshi saboda wannan dalili.
- **Kada ku sake amfani da adireshoshin bayyane ga jama'a.** Da zarar kun kashe kuɗi daga ɗaya, maballin jama'arsa zai kasance a kan blockchain har abada.
- **Ku kiyaye jumlolin dawowa da wallet ɗinku.** A tsarin Ka'idar Kwato Kudi da aka zayyana, kashe kuɗi don kwato su yana buƙatar ku tabbatar da cewa kun san maballin kashe kuɗinku. Wallet na yau da kullum suna samo wannan maballi daga jumlolin dawowa da wallet.
- **Ku yi watsi da ikirarin cewa “Zcash ba ta da kariya daga quantum”.** Ba haka take ba tukuna, kuma masu rubuta takamaiman bayanai sun faɗi hakan.

<br/>

## Rashin fahimta da aka saba yi

- **“Ironwood tsarin bayan-quantum ne.”** A'a. Yana amfani da tsarin ɓoye bayanai na Orchard iri ɗaya, kuma ZIP 2005 ya ce wannan fasalin “ba ya sa ka'idar Orchard ta zama amintacciya daga hare-haren quantum”.
- **“Ana iya kwato kuɗi ta quantum yana nufin suna da kariya daga kwamfutocin quantum a yau.”** A'a. Yana nufin za a iya kwato kuɗin Ironwood bayan sauyawa a nan gaba, idan an yi wannan sauyin a kan lokaci.
- **“Kimar kudi ta sirri mai kariya ta sirri ta Zcash ta riga ta kare sirrin kudi daga quantum.”** Sai dai idan mai hari bai san adireshinku ba. Sanannun adireshoshi suna cikin haɗari a kowane pool.
- **“Tachyon ta riga ta ƙara sirrin kudi na bayan-quantum.”** Tachyon shawara ce. Ba a fara amfani da komai daga cikinta ba.
- **“Kwamfutocin quantum suna karya kowane ɓangare na Zcash.”** Hare-haren quantum da aka sani suna raunana ayyukan hash ne kawai, ba sa karya su gaba ɗaya. Yiwuwar kwato kuɗi ta quantum ta dogara ne a kan wannan bambanci.

<br/>

## Shafuka masu alaƙa

- [Tsaron Bayan-Quantum a cikin Zcash](/zcash-tech/post-quantum-security)
- [Ironwood](/zcash-tech/ironwood)
- [Tsarin daidaita kudin shiga da fita](/zcash-tech/the-turnstile)
- [Aikin Tachyon](/zcash-tech/project-tachyon)
- [FROST](/zcash-tech/frost)
- [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools)

<br/>

## Tushe

- [ZIP 2005: Dawowar bayanai bayan ɓarnar kwamfuta mai ƙididdiga ta Quantum RecoverabilityIronwood](https://zips.z.cash/zip-2005)
- [ZIP 229: Tsarin mu'amalar kudi na sigar 6](https://zips.z.cash/zip-0229)
- [ZIP 258: Aiwatar da sabunta dokokin Zcash na NU6.3](https://zips.z.cash/zip-0258)
- [ZIP 318: Hijira daga Orchard zuwa Ironwood](https://zips.z.cash/zip-0318)
- [ZIP 326: Sakamakon NU6.3 ga wallets](https://zips.z.cash/zip-0326)
- [ZIP 2003: Hana mu'amalolin kudi na sigar 4](https://zips.z.cash/zip-2003)
- [ZIP 209: Hana ma'aunin pool na ƙimar chain mai kariya ta sirri zama ƙasa da sifili](https://zips.z.cash/zip-0209)
- [zips#1302: Dawowar bayanai bayan ɓarnar kwamfuta mai ƙididdiga a wani ɓangare na ƙa'idar bayyane ga jama'a](https://github.com/zcash/zips/issues/1302)
- [zips#1133: Sirrin kudi bayan zamanin kwamfuta mai ƙididdiga ga Zcash](https://github.com/zcash/zips/issues/1133)
- [zips#1307: Sirrin kudi na Zcash daga maharan kwamfuta mai ƙididdiga da masu iya karya tsarin lissafin logarithm mai zaman kansa](https://github.com/zcash/zips/issues/1307)
- [zips#1134: Zcash mai cikakken kariya daga kwamfuta mai ƙididdiga](https://github.com/zcash/zips/issues/1134)
- [Taswirar hanya ta Project Tachyon](https://tachyon.z.cash/roadmap/)
- [NU7 Sakamakon ƙuri'ar jin ra'ayi: Abin da muka ji da inda za mu dosa daga nan](https://forum.zcashcommunity.com/t/nu7-polling-results-what-we-heard-and-where-we-go-from-here/54775)
- [Tubalin bayanai mai lamba 3,428,143 a kan ZecBlock](https://zecblock.com/block/3428143)
- [Tambayar dandalin tattaunawa: Shin Zcash yana da kariya daga kwamfuta mai ƙididdiga?](https://forum.zcashcommunity.com/t/is-zcash-post-quantum-help-wanted-d-proposal/57154)
