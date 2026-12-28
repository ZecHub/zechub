<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Security.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara shafi"/>
</a>

# Tsaron bayan zamanin quantum a Zcash

## Taƙaitaccen bayani

- Kwamfutocin quantum na iya zama barazana a nan gaba, domin za su iya karya wasu hanyoyin ɓoye bayanai na maɓallan jama'a da ake amfani da su a blockchain a yau.
- “Bayan zamanin quantum” na nufin hanyoyin ɓoye bayanai da ke aiki a kwamfutoci na yau da kullum, amma an tsara su don su iya jure hare-haren kwamfutocin quantum na gaba.
- Zcash bai kai ga cikakken tsaro bayan zamanin quantum ba a yau.
- Amfani da Zcash mai kariya ta sirri yana rage yawan bayanan mu'amalar kudi na jama'a da maharan nan gaba za su iya nazari, amma amfani da kariyar sirri ba iri ɗaya yake da cikakken juriya ga quantum ba.
- Zcash na yin shiri ta hanyar bincike, ZIPs, da shawarwarin sabuntawa kamar ZIP 2005, Project Tachyon, shawarar sa hannu ta **Bonsai** ta gajeren lokaci ga pool bayyane ga jama'a, da aikin **Epoch** na dogon lokaci don ɓoyayyen bayanai na zamanin bayan quantum masu kariya ta sirri.
- Dole ne ƙaura mai aminci zuwa tsaro bayan zamanin quantum ta kare kuɗi, sirrin kudi, wallet, dandalan musayar kuɗi, da dokokin yarjejeniya a lokaci guda.

Don ganin abin da Ironwood ya sauya da kuma matsayin kowane ɓangare bisa kwanan wata, duba [Shin Zcash yana da tsaro bayan zamanin quantum?](/zcash-tech/is-zcash-post-quantum).

## Mene Ne Ƙididdigar Quantum?

Kwamfuta ta yau da kullum tana adana bayanai a matsayin bits. Kowane bit yana zama `0` ko `1`.

Kwamfutar quantum tana amfani da bits na quantum, waɗanda ake kira qubits. Ana iya amfani da qubits a wasu algorithms na musamman da ke warware wasu matsalolin lissafi da sauri fiye da kwamfutoci na yau da kullum.

Wannan ba yana nufin kwamfutar quantum ta fi sauri a komai ba. Barazanar ta takamaimai ce. Wasu hanyoyin ɓoye bayanai sun dogara ne da matsalolin lissafi waɗanda ke da matuƙar wahala ga kwamfutoci na yau da kullum, amma suka fi sauƙi ga kwamfutar quantum mai isasshen ƙarfi.

Ga blockchain, muhimmin misali shi ne ɓoye bayanai na maɓallan jama'a. Ana amfani da maɓallan jama'a da tabbacin dijital don tabbatar da cewa an ba wa mai amfani izinin kashe tsabar kuɗi.

## Me Ya Sa Blockchain Suka Damu?

Blockchain suna amfani da hanyoyin ɓoye bayanai don ayyuka daban-daban:

| Kayan ɓoye bayanai | Abin da yake yi | Tasirin quantum |
| --- | --- | --- |
| Tabbacin dijital | Yana tabbatar da cewa mai tsabar kuɗi ya ba da izinin kashewa | Babbar barazana ce ga tsarin elliptic-curve da aka fi amfani da su |
| Ayyukan hash | Gina adireshoshin karɓar kuɗi, commitments, bishiyoyin Merkle, da ƙalubale | Ƙaramar barazana ce, amma girman matakan tsaro yana da muhimmanci |
| Tabbatarwar zero-knowledge | Tabbatar da cewa mu'amalar kudi masu kariya ta sirri suna da inganci ba tare da bayyana bayanai ba | Ya danganta da tsarin proof da zato da aka gina a kai |
| Yarjejeniyar maɓalli | Taimaka wa wallet su ɓoye bayanan Kimar kudi ta sirri ga masu karɓa | Yana buƙatar nazari mai kyau a yanayin barazanar quantum |

Kwamfutar quantum mai isasshen ƙarfi za ta iya yi wa yawancin tsarin sa hannu da ake amfani da su a yau barazana, har da sa hannun elliptic-curve. Wannan yana da muhimmanci domin sa hannu ne yake sanar da network cewa maɓalli da ya dace ne ya ba da izinin mu'amalar kudi.

Ayyukan hash sun bambanta. Algorithm na Grover na iya hanzarta binciken ƙarfi, amma ba ya karya ayyukan hash kai tsaye ta wannan hanya. Ƙara girman matakan tsaro na iya taimakawa.

## Mene Ne Ɓoyewar Bayanai Bayan Zamanin Quantum?

Ɓoyewar bayanai bayan zamanin quantum ita ce ɓoyewa da aka tsara don ta ci gaba da kasancewa amintacciya a kan kwamfutoci na yau da kullum da na quantum na gaba.

Ba yana nufin ɓoyewar bayanai tana amfani da kwamfutar quantum ba. Yana nufin tsarin ya dogara ne da wasu matsalolin lissafi daban-daban masu wahalar warwarewa.

A 2024, NIST ta fitar da ƙa'idojin farko na ƙarshe na ɓoyewar bayanai bayan zamanin quantum:

- **ML-KEM** don kafa maɓalli
- **ML-DSA** don tabbacin dijital
- **SLH-DSA** don tabbacin dijital na tushen hash

Waɗannan ƙa'idoji babban ci gaba ne, amma blockchain ba zai iya sauya algorithm ɗaya da wani kawai cikin dare ɗaya ba. Dole ne a yi la'akari da dokokin yarjejeniya, wallet, wallet na na'urar ajiya, girman mu'amalar kudi, kudin sarrafa mu'amalar, da sirrin kudi.

## Yadda Barazanar Quantum Ke Bayyana a Kan blockchain

Hanya mai sauƙi ta fahimtar barazanar ita ce:

1. Mai amfani ya ƙirƙiri maɓallai biyu masu alaƙa.
2. Maɓallin jama'a ko bayanan sa hannu na iya bayyana a kan blockchain.
3. Wani maharin quantum na gaba zai iya amfani da waɗannan bayanan na jama'a don gano maɓallin sirri.
4. Idan har yanzu wannan maɓalli ne ke sarrafa kuɗi, kuɗin na iya kasancewa cikin barazana.

Blockchain na jama'a suna bayyana bayanai da yawa bisa ƙira. Adireshoshin karɓar kuɗi, adadin kuɗi, da alaƙar mu'amalar kudi na jama'a ne. Bayanan maɓalli na jama'a ma na iya bayyana lokacin da ake kashe tsabar kuɗi.

Wannan yana daga cikin dalilan da ya sa maimaita amfani da adireshin karɓar kuɗi ke da illa. Maimaita amfani yana ba masu sa ido ƙarin bayanan haɗawa a yau, kuma yana ba maharan nan gaba ƙarin tsoffin bayanai da za su nazarta.

## Mene Ne Ya Bambanta da Zcash?

Zcash yana tallafa wa mu'amalar kudi na bayyane ga jama'a da masu kariya ta sirri.

Zcash na bayyane ga jama'a yana aiki kamar amfani da blockchain na jama'a irin na Bitcoin. Ana iya ganin adireshoshin karɓar kuɗi, adadin kuɗi, da alaƙar mu'amalar kudi.

Zcash mai kariya ta sirri ya bambanta. Mu'amalar kudi masu kariya ta sirri suna amfani da tabbatarwar zero-knowledge domin network ya iya tabbatar da cewa mu'amala tana bin dokoki ba tare da bayyana wanda ya aika, wanda ya karɓa, ko adadin kuɗin ba.

Wannan yana bai wa Zcash muhimmiyar fa'ida ta sirrin kudi:

- Ana wallafa ƙarancin bayanan mu'amalar kudi ga kowa ya gani.
- Masu amfani suna guje wa ƙirƙirar taswirar biyan kuɗi ta jama'a idan suna amfani da kariyar sirri.
- Masu sa ido na gaba suna samun ƙarancin tarihin kuɗi na jama'a da za su nazarta.
- Ana iya bayyana zaɓaɓɓun bayanai ta hanyar viewing keys maimakon bayanan da kowa zai iya gani tun farko.

Amma Zcash mai kariya ta sirri ba ya zama mai tsaro bayan zamanin quantum kai tsaye. Rukunin pool masu kariya ta sirri har yanzu suna dogara ne da zato na ɓoyewar bayanai. Izinin kashe kuɗi, commitments na Kimar kudi ta sirri, alamar hana sake kudi, tsarin proof, rufaffen bayanai, da maɓallan wallet duk suna buƙatar nazari mai kyau.

Taƙaitбалгаар:

> Amfani da kariyar sirri yana rage yawan bayanan da ake bayyanawa ga jama'a, amma Zcash har yanzu yana buƙatar sabuntawa da gangan don tsaro bayan zamanin quantum.

## Taswirar Barazanar Zcash

| Fanni | Bayanin mai farawa | Damuwar tsaro bayan zamanin quantum |
| --- | --- | --- |
| Adireshoshin karɓar kuɗi na bayyane ga jama'a | Adireshoshin jama'a da taswirar mu'amalar kudi ta jama'a | Barazanar ta yi kama da ta sauran blockchain na bayyane ga jama'a |
| Izinin kashe kuɗi | Tabbacin cewa an ba mai amfani izinin kashe kuɗi | Ana iya buƙatar sauya tsarin sa hannu ko yin ƙaura |
| Kimar kudi ta sirri | Bayanan sirri na ƙimar kuɗi a cikin rukunin pool masu kariya ta sirri | Wasu ɓangarori na iya buƙatar sababbin zato ko kayan aikin dawo da kuɗi |
| zk-SNARKs | Tabbatarwa cewa mu'amalar kudi masu kariya ta sirri suna da inganci | Ana buƙatar nazarin zato na tsarin proof |
| Binciken wallet | Yadda wallet ke gano da warware rufaffen bayanan Kimar kudi ta sirri da aka karɓa | Ana buƙatar nazarin yarjejeniyar maɓalli da rufaffen bayanan Kimar kudi ta sirri |
| Ƙaura | Matsar da kuɗi zuwa ɓoyewar bayanai mafi aminci | Dole ne a guji asarar kuɗi da kuma zubar da sirrin kudi |

## Yadda Zcash Ke Yin Shiri

### Zcash Yana Da Tsarin Sabunta Network

Zcash ya taɓa sauya hanyoyin ɓoye bayanansa. Sapling ya sauƙaƙa amfani da mu'amalar kudi masu kariya ta sirri. NU5 ya kawo Orchard, Unified Addresses, da Halo 2.

Wannan yana da muhimmanci domin shirin tsaro bayan zamanin quantum ba gyaran layi ɗaya na software ba ne. Yana buƙatar sabuntawar network mai haɗin kai, sauye-sauyen wallet, binciken tsaro, da ba masu amfani lokaci su yi ƙaura.

Sabuntawar Zcash da aka yi a baya sun nuna cewa tsarin halittu yana da ƙwarewar sauyawa daga tsofaffin hanyoyin ɓoye bayanai zuwa sababbin ƙira.

### Halo Da Orchard Sun Rage Dogaro da Tsoffin Zato

Ana amfani da Halo 2 a Orchard, wato rukunin pool na zamani mai kariya ta sirri na Zcash. Muhimmin ci gaba shi ne cewa Halo ya cire buƙatar taron kafa amintattun ma'aunai don tsarin proof na Orchard.

Wannan ba ɗaya yake da tsaro bayan zamanin quantum ba. Har yanzu yana da muhimmanci domin yana nuna cewa Zcash na iya sauya muhimman ginshiƙan ɓoyewar bayanai idan aka samar da ƙira mafi inganci.

### ZIP 2005 Ya Mayar da Hankali ga Dawo da Kuɗi Bayan Barazanar Quantum

Taken ZIP 2005 shi ne “Dawo da Kuɗi Bayan Barazanar Quantum na Orchard.” Yana ba da shawarar sauye-sauyen da aka yi niyyar taimaka wa masu amfani da Orchard su dawo da kuɗi ko su yi ƙaura idan hare-haren quantum kan tsoffin zato suka zama masu amfani a aikace.

Dawo da kuɗi ba ɗaya yake da cikakken tsaro bayan zamanin quantum ba. Fanninsa ya fi takaita, amma har yanzu yana da amfani:

- Cikakken tsaro bayan zamanin quantum yana ƙoƙarin hana hare-haren quantum yin tasiri.
- Dawo da kuɗi yana bai wa masu amfani na gari hanya mafi kyau idan tsohuwar ɓoyewar bayanai ta zama marar aminci.

Ga masu farawa, ku ɗauki wannan a matsayin shirin hanyar fita ta gaggawa. Ba ya maye gurbin dukan ginin, amma yana taimaka wa mutane su fita daga tsohon ɗaki cikin aminci idan tsohon makulli ya raunana.

Ironwood (NU6.3) ya fitar da Kimar kudi ta sirri (notes) da za a iya dawo da su idan kwamfuta mai ƙididdigar quantum ta kai hari, a matsayin gadar musayar kadarorin Blockchain. Wannan yana ba masu riƙe da mafi yawan ZEC masu kariya ta sirri (shielded) hanyar dawo da kuɗinsu idan zato game da elliptic curve ya zama mara aminci, yayin da ake haɓaka ƙiraran tsarin bayan quantum na dogon lokaci.

### Bonsai: Sa hannun bayan zamanin NEAR na ƙarshe bayan zamanin quantum ga pool bayyane ga jama'a

A farkon Disamba 2026, Zakura (aikin full-node na Zcash da Project Tachyon da Valar Group suka haɓaka) ya gabatar da **Bonsai**, wata hanya ta tabbacin dijital da aka tsara don zamanin bayan ƙididdigar quantum, wadda aka keɓe musamman ga pool mai bayyane ga jama'a na Zcash.

Bonsai sigar tsaro ce mai bit 160 ta dangin SPHINCS na tabbacin dijital bisa hash (mai lambar fasaha ZPQ-SHA2-160). An tsara ta bisa ra’ayoyin da ke cikin ƙa’idar NIST ta SLH-DSA (FIPS 205), amma an daidaita sigoginta don amfani da sarkar tubalan. Muhimman siffofinta sun haɗa da:

- Girman maɓallin jama'a: 40 bytes
- Girman tabbacin dijital: 7,812 bytes (kusan rabin girman wasu saitin ma'aunai da aka daidaita masu kamanceceniya)
- Gudun sa hannu mai amfani a kan wallet na na'urar ajiya da na'urorin hannu
- Bayanan martaba guda 2: na yau da kullum wanda ya dace da masu amfani na yau da kullum da wallet na na'urar ajiya (yana tallafa wa sa hannun miliyoyi a kowane maɓalli) da kuma na yawan amfani ga dandalan musayar kuɗi, pool na hakar kudaden dijital, da makamantansu

Zakura ya bayyana burin fitar da Bonsai zuwa Zcash cikin makonni. A ranar sanarwar, an ruwaito cewa akwai yarjejeniya mai yawa tsakanin injiniyoyi da masana kimiyyar ɓoye bayanai a duk faɗin tsarin don tura wani tsari irin na SPHINCS kamar Bonsai a watan Disamba na 2026.

**Muhimman bayanai kan matsayinsa**: Bonsai a halin yanzu shawara ce ta bincike. A farkon Disamba 2026, ba shi da cikakken proof na tsaro, babu wani bita mai zaman kansa daga waje, babu ZIP, kuma babu tsayin kunnawa. Ko da bayan ƙaddamar da shi, masu riƙe da kuɗi a bayyane ga jama'a za su buƙaci su matsar da kuɗinsu da kansu zuwa sabbin adireshoshin da Bonsai ke karewa; sabuntawar ba za ta kare kuɗaɗen da ke bayyane ga jama'a a yanzu ta atomatik ba.

Adireshoshin Bonsai suna magance haɗarin transparent-pool (sa hannun elliptic-curve) cikin ɗan gajeren lokaci. Ba su shafi mu'amalolin kudi masu kariya ta sirri ba.

### Epoch: Ɗaukar matakan dogon lokaci na ɓoyayyen bayanai bayan quantum don Zcash Mai kariya ta sirri (Shielded)

A watan Oktoba na 2026, Shielded Labs ta sanar da **Epoch**, wani aikin bincike da injiniyanci na musamman don haɓaka fasahar ɓoye bayanai ta bayan zamanin quantum wadda aka shirya don amfani a aikace kuma mai ingantaccen tabbaci, domin Zcash.

Manufar Epoch ita ce tabbatar da cewa Zcash zai ci gaba da kasancewa amintacce a nan gaba daga sarrafa bayanai ta quantum, AI mai ƙara ƙwarewa, ƙwararrun masu kutse, da gwamnatocin maƙiya. Aikin yana da burin samar da aiwatarwar ƙididdigar sirri da ta shirya don amfani a zahiri kafin ƙarshen 2027, wadda za ta bayar da aƙalla bits 128 na tsaro ga sirri da ingancin tabbaci, ta dogara da zato kaɗan kuma sanannu, sannan ta haɗa da tantancewa ta ƙa'ida. An tsara shi don ya dace da sauran ayyuka (ciki har da Project Tachyon) kuma ya sa rashin tabbas game da lokacin zuwan quantum ya zama kusan ba shi da tasiri ga kuɗi da sirrin kudi na masu amfani da Zcash.

Ƙungiyar cryptography ta Epoch ta ƙunshi Ulrich Haböck (Babban Masanin Cryptography), Luke Edwards, da Suyash Bagad.

### Project Tachyon Yana Nuni ga Manyan Ingantattun Ka'idojin Protocol

Project Tachyon shawarwari ne na sabunta Zcash da ya mayar da hankali kan faɗaɗawa, daidaita aiki, da haɓakar bayanan yanayi. Shafinsa na jama'a ya ce shawarar tana da nufin rage girman mu'amalar kudi, rage haɓakar bayanan yanayi na masu tabbatarwa, da kuma samun cikakken sirri mai kariya ta sirri bayan zamanin quantum a matsayin sakamako na gefe.

Tun da Tachyon shawara ce, har yanzu tana dogara ne da aikin injiniya, nazari, da amincewar al'umma kafin a kunna ta. Zai fi kyau a fahimce ta a matsayin wani ɓangare na bincike da alkiblar sabuntawa da Zcash ke bi a yanzu, ba a matsayin fasalin da masu amfani ke da shi tuni ba.

### Bincike Da Ƙa'idoji Suna Ci Gaba

Haka nan duniyar ɓoyewar bayanai gaba ɗaya tana samun ci gaba. Ƙa'idojin ɓoyewar bayanai bayan zamanin quantum na NIST suna ba masu aiwatar da tsarin ginshiƙai mafi inganci na sa hannu da kafa maɓalli. Masu binciken zero-knowledge suna ci gaba da nazarin tsarin proof da za su iya jure zato na quantum.

Zcash na iya amfana da wannan aiki, amma har yanzu dole ne ya daidaita shi da blockchain mai kare sirrin kudi.

## Hanyoyin Sabuntawa Masu Yiwuwar Zama a Gaba

### Izinin Kashe Kuɗi Bayan Zamanin Quantum

A ƙarshe, Zcash na iya buƙatar izinin kashe kuɗi da bai dogara da tsarin sa hannu mai rauni ga quantum ba.

Ana iya amfani da sa hannun bayan zamanin quantum, sa hannu na haɗaka, ko wata ƙira. Ƙirar haɗaka tana amfani da gwaje-gwajen na gargajiya da na bayan zamanin quantum tare yayin lokacin sauyi, don kada tsarin ya dogara da zato guda ɗaya.

Ƙalubalen shi ne girma da tsada. Sa hannun bayan zamanin quantum na iya fi sa hannun yau girma, abin da ke shafar girman mu'amalar kudi, bandwidth, kudin sarrafa mu'amalar, wallet na wayoyin hannu, da wallet na na'urar ajiya.

Bonsai misali ne na zahiri na nan kusa da ke nuna amfani da wannan hanya a pool bayyane ga jama'a: tsarin tabbacin dijital mai tushen hash da aka ƙera don sa hannu a aikace a kan wallet na na'urar ajiya da kuma samun girman tabbaci mai ma'ana a kan blockchain.

### Sabbin Tsare-tsaren Adireshoshi Da Maɓallai

Sabuwar ɓoyewar bayanai sau da yawa tana buƙatar sabbin maɓallai da adireshoshin karɓar kuɗi. Masu amfani za su buƙaci bayyananniyar hanyar ƙaura daga tsofaffin tsare-tsare zuwa waɗanda suka fi aminci.

Ya kamata ƙaura ta kasance mai sauƙi a cikin wallet. Yawancin masu amfani bai kamata su fahimci kowane dalla-dalla na ɓoyewar bayanai ba kafin su kasance cikin aminci.

### Ƙaura Mai Kare Sirrin Kudi

Ƙaura tana da matuƙar muhimmanci ga Zcash. Idan masu amfani da yawa suka matsar da kuɗi daga tsofaffin rukunin pool zuwa sababbi a bayyane, ƙaurar kanta na iya fallasa bayanai.

Kyakkyawan shirin ƙaura yana buƙatar kare:

- Kuɗin masu amfani
- Sirrin kudi na masu amfani
- Dacewar wallet
- Tallafin dandalan musayar kuɗi
- Tallafin wallet na na'urar ajiya
- Amincin dokokin yarjejeniyar network

### Nazarin Tsarin Proof Bayan Zamanin Quantum

Sauya sa hannu bai isa ba. Ƙirar kariyar sirri ta Zcash ma ta dogara da tabbatarwar zero-knowledge da commitments.

Aikin gaba na iya buƙatar nazari ko sauya:

- Zato na zk-SNARK
- Commitments na polynomial
- Hash na ƙalubalen Fiat-Shamir
- Commitments na Kimar kudi ta sirri
- Gina alamomin hana sake kudi
- Zato na bishiyar Merkle
- Rufaffen bayanan Kimar kudi ta sirri da yadda viewing key ke aiki

Wasu sassa na iya zama masu karɓuwa idan aka daidaita ma'aunansu. Wasu sassan kuma na iya buƙatar sabbin tsare-tsare. Ayyuka kamar Epoch sun mai da hankali kan waɗannan ƙalubalen kariya ta sirri na dogon lokaci.

## Misalai Ga Masu Farawa

### Misali 1: Tsohon Makulli

Ku yi tunanin akwai akwati mai makulli wanda yake da ƙarfi a yau. Sabuwar na'urar da aka ƙirƙira a nan gaba za ta iya buɗe wannan tsohon makulli da sauri.

Ɓoyewar bayanai bayan zamanin quantum kamar sauya makullin ne da wata ƙira da ake sa ran sabuwar na'urar ba za ta iya karya ba.

Ga blockchain, sauya makulli yana da wahala domin kowane wallet, node, dandali na cinikin kudaden dijital, da na'urar ajiya dole su fahimci sabuwar ƙirar.

### Misali 2: Akwatin Rasit na Jama'a

Bayanan blockchain na bayyane ga jama'a kamar saka kowane rasit a akwatin jama'a ne har abada. Ko da yake babu wanda zai iya karanta kowace alaƙa a yau, na'urorin gaba na iya gano ƙarin bayanai daga baya.

Zcash mai kariya ta sirri yana ƙoƙarin hana wallafa waɗannan rasit tun farko. Wannan yana taimaka wa sirrin kudi na dogon lokaci, amma har yanzu dole ne a nazarci makullin da ke kare tsarin mai kariya ta sirri domin zamanin quantum na gaba.

### Misali 3: Shirin Hanyar Fita

Dawo da kuɗi kamar tsara hanyar fita ne kafin gobara ta tashi. Kuna fatan ba za ku buƙace ta ba, amma ya fi aminci a tsara ta da wuri maimakon lokacin gaggawa.

ZIP 2005 ya dace da wannan tunani game da Kimar kudi ta sirri ta Orchard.

## Abin Da Masu Amfani Za Su Iya Yi A Yau

Masu amfani ba sa buƙatar firgita. Manyan kwamfutocin quantum da za su iya karya ɓoyewar bayanai na blockchain da ake amfani da ita a yau ba su samuwa.

Kyakkyawan ɗabi'u har yanzu suna taimakawa:

- Ku fi son amfani da Zcash mai kariya ta sirri idan zai yiwu.
- Ku guji sake amfani da adireshoshin karɓar kuɗi.
- Ku sabunta wallet.
- Ku bi sanarwar sabunta network ta Zcash.
- Ku sa ido kan ZIPs da jagorar wallet game da dawo da kuɗi ko ƙaura.
- Kada ku ɗauka cewa ayyukan da ake yi a bayyane ga jama'a sirri ne.
- Kada ku matsar da kuɗi bisa jita-jita; ku jira jagora bayyananne daga amintattun masu habbaka manhaja na Zcash da ƙungiyoyin wallet.

## Ƙalubale

Sabuntawa zuwa tsaro bayan zamanin quantum na da wahala ga kowane blockchain.

Ƙalubalen da aka saba fuskanta sun haɗa da:

- Manyan maɓallai da sa hannu
- Manyan mu'amalar kudi
- Ƙarin kuɗin tabbatarwa
- Ƙarin amfani da bandwidth
- Sabbin binciken tsaro
- Tallafin wallet na na'urar ajiya
- Aikin wallet na wayoyin hannu
- Haɗa dandalan musayar kuɗi da ayyukan ajiyar kadarori
- Zubar da sirrin kudi yayin ƙaura
- Yarjejeniyar al'umma kan sauye-sauyen dokokin yarjejeniya

Ga Zcash, abu mafi wahala ba wai kawai tabbatar da cewa ana iya kashe tsabar kuɗi ba ne. Abu mafi wahala shi ne tabbatar da cewa ana iya kashe kuɗi tare da kiyaye sirrin kudi da ke bambanta Zcash.

## Taƙaitawa

Kwamfutocin quantum na iya zama barazana a nan gaba ga wasu hanyoyin ɓoye bayanai da blockchain ke amfani da su. Ɓoyewar bayanai bayan zamanin quantum ita ce mafita ta dogon lokaci, amma dole ne a aiwatar da ita cikin taka-tsantsan.

Zcash ba ta cika sharuddan post-quantum ba a yau. Duk da haka, Zcash yana da muhimman ƙarfi: Mu’amalolin kudi masu kariya ta sirri (shielded transactions) suna rage fallasar bayanai ga jama'a, cibiyar sadarwar tana da tarihin sabunta ƙa’idojin sirri, kuma bincike da shawarwari na yanzu—ciki har da ZIP 2005 / Ironwood na dawo da bayanai, shawarar sa hannun bayyane ta Bonsai, Project Tachyon, da aikin Epoch—tuni suna mai da hankali kan haɗurran quantum na gaba.

Ga masu farawa, babban ra'ayin mai sauƙi ne: sirrin kudi a yau yana rage yawan bayanan da za a iya gani a nan gaba, kuma sabuntawa cikin taka-tsantsan na iya taimaka wa Zcash ya koma ga tsaro mafi ƙarfi na zamanin quantum ba tare da rasa sauƙin amfani ba.

## Shafuka Masu Alaƙa

- [Shin Zcash yana da tsaro bayan zamanin quantum?](/zcash-tech/is-zcash-post-quantum) - Abin da Ironwood ya sauya, abin da har yanzu yake a bayyane, da teburin matsayi bisa kwanan wata
- [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools) - Yadda mu'amalar kudi masu kariya ta sirri ta Zcash ke kare bayanan mu'amalar kudi
- [Halo](/zcash-tech/halo) - Tsarin proof na Zcash ba tare da taron kafa amintattun ma'aunai ba
- [ZKP & zk-SNARKs](/zcash-tech/zk-snarks) - Yadda tabbatarwar zero-knowledge ke aiki a Zcash
- [Viewing Keys](/zcash-tech/viewing-keys) - Yadda bayyana zaɓaɓɓun bayanai ke aiki ga Zcash masu kariya ta sirri
- [Zcash Kadarori Masu Kariya Ta Sirri](/zcash-tech/zcash-shielded-assets) - Kadarorin gaba masu kariya ta sirri da tallafin kadarori masu sirri

## Manazarta

- [NIST: Ka'idojin farko na rufaffen bayanai bayan zamanin quantum da aka kammala](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)
- [Aikin NIST kan Cryptography Bayan Zamanin Quantum](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [ZIP 2005: Orchard Iya Farfadowa daga Quantum](https://zips.z.cash/zip-2005)
- [Aiki Tachyon](https://tachyon.z.cash/)
- [Bonsai (Zakura shawara)](https://bonsai.zakura.com/)
- [Epoch: Cryptography mai karewa daga haɗarin gaba don Zcash (Shielded Labs)](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/)
- [Zcash Bayanin Ka'ida](https://zips.z.cash/protocol/protocol.pdf)
- [Halo Littafi na 2](https://zcash.github.io/halo2/)
