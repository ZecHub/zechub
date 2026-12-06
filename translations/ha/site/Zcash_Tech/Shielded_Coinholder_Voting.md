<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Shielded_Coinholder_Voting.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zaɓen Masu Riƙe da Kuɗin Sirri

> A watan Agusta 2026, Zcash ya gudanar da ƙuri'ar masu riƙe da kuɗi, inda ƙuri'u suka kasance a rufaffe kuma aka bayyana jimillar ƙarshe kawai, ta amfani da ƙa'idar zaɓe mai kariya ta sirri da Valar Group ya gina.

Abin da za ku koya: yadda za a iya auna ƙuri'a gwargwadon yawan ZEC da kuke riƙe da shi, a ɓoye ta, sannan a ƙirga ta daidai, ba tare da kowa ya san yadda kuka zaɓa ko yawan abin da kuka mallaka ba.

Zaɓen masu riƙe da kuɗi mai kariya ta sirri yana ba masu riƙe da Zcash damar zaɓe kan batutuwan tsarin muhalli ta amfani da ZEC nasu mai kariya ta sirri. Babu wanda zai san abin da kowane mutum ya zaɓa ko yawan ZEC da yake riƙe da su, amma kowa zai iya tantance cewa an ƙirga jimillar daidai. Yana gudana a kan keɓantacciyar voting chain da Valar Group ya gina, dabam da mainnet na Zcash, don haka kuɗaɗenku na gaske ba sa motsi. Don sanin yadda Zcash ke yanke shawara a faɗaɗe, duba taƙaitaccen bayani kan [Zcash Kuɗaɗe da Tsarin Tafiyar da Mulki](../zcash-community/zcash-governance). Wannan shafi ya shafi ƙa'idar zaɓe ta sirrin bayanan lissafi kawai.

Sabon shiga Zcash? Ku fara da [Menene ZEC da Zcash](../start-here/what-is-zec-and-zcash), [Rukunin ZEC masu kariya ta sirri](../using-zcash/shielded-pools), da [zk-SNARKs](../zcash-tech/zk-snarks), sannan ku dawo nan.

![Shielded voting flow: a voter proves their Ironwood balance at a snapshot, casts an encrypted ballot split into shares, which are homomorphically tallied and then threshold-decrypted into totals only](/content-images/shielded-voting-flow.webp)

## Dalilin da ya sa zaɓe na sirri yake da wahala

Kyakkyawar ƙuri'ar masu riƙe da kuɗi tana buƙatar abubuwa huɗu lokaci guda, kuma hanyoyin da suka fi bayyana na cimma su suna cin karo da juna.

1. Auna ƙuri'a bisa yawan kuɗin da aka saka, ta yadda riƙe ƙarin ZEC zai ƙara nauyin ƙuri'a.
2. Sirrin zaɓi, ta yadda babu wanda zai san yadda kuka zaɓa.
3. Sirrin ma'auni, ta yadda babu wanda zai san yawan ZEC da kuke riƙe da shi.
4. Ƙirga daidai da za a iya tantancewa, wanda kowa zai iya dubawa.

Don auna ƙuri'a bisa kuɗin da aka saka, kamar ana buƙatar sanin ma'aunin kowa. Don ƙirga ƙuri'u, kamar ana buƙatar buɗe su. Yin ɗaya daga cikin waɗannan ta hanya mafi sauƙi yana fallasa ainihin bayanan sirrin da [pool mai kariya ta sirri](../using-zcash/shielded-pools) ke karewa, kuma ƙuri'un masu riƙe da kuɗi na baya sun fallasa bayanan ma'auni saboda wannan dalili. Zaɓe mai kariya ta sirri yana warware wannan sabani da kayan aikin da ke ba da damar biyan kuɗi mai kariya ta sirri: [zero-knowledge proofs](../zcash-tech/zk-snarks), alamomin hana sake kuɗi, da rufaffen bayanai.

## Fahimtar tsarin: akwatin ƙuri'a mai ƙirga da kansa

> Tsarin daidaita kuɗin shiga da fita yana ba ku damar ƙirga abin da ya shiga cikin rumbun banki ba tare da ganin abin da ke ciki ba. Akwatin ƙuri'a mai kariya ta sirri ya wuce wannan mataki ɗaya: yana tara ƙuri'un da aka rufe ba tare da buɗe su ba.

Ku yi tunanin akwatin ƙuri'a mai iko uku da ba a saba gani ba. Zai iya haɗa ambulan da aka rufe da jimillar da ake tarawa ba tare da buɗe ambulan ɗin ba. Daga baya, gungun jami'ai, waɗanda babu ɗayansu da ke riƙe da mabudin shi kaɗai, za su bayyana jimillar ƙarshe kawai. Kuma kafin ku iya saka ambulan, za ku tabbatar a ɓoye cewa kun riƙe ZEC a wani takamaiman lokaci a baya kuma ba ku riga kun zaɓa ba, ba tare da nuna tsabar kuɗin da kuka mallaka ba. Abin da ke ƙasa ya bayyana yadda aka gina wannan akwatin a zahiri.

## Cancanta da lokacin ɗaukar hoto

A kowane zagayen zaɓe, ana kayyade tsayin lokacin ɗaukar hoto, wato tubalin bayanai guda ɗaya na mainnet na Zcash, kuma nauyin ƙuri'arku shi ne ma'aunin kuɗin da za ku iya kashewa a cikin pool mai kariya ta sirri na [Ironwood](../zcash-tech/ironwood) a wannan tubalin bayanai. Ƙa'idar ita ce tsabar Ironwood ZEC ɗaya a lokacin ɗaukar hoton ta zama ƙuri'a ɗaya. A zaɓen iyakar NU7, an ɗauki hoton a tubalin bayanai na mainnet mai lamba 3,459,350, kusan 24 ga Agusta, 2026 da ƙarfe 19:00 UTC, kuma an buɗe zaɓe har zuwa 14 ga Satumba, 2026 da ƙarfe 19:00 UTC. Ana kula da ZEC na bayyane ga jama'a daban ta tsohuwar hanya, ba ta wannan ƙa'idar ba.

1. Kuɗaɗenku ba sa motsi kuma ba a kulle su. Ana kayyade cancanta a lokacin ɗaukar hoto, don haka za ku iya kashe ko motsa ZEC nan take bayan haka ba tare da shafar ƙuri'arku ba.
2. Babu matakin yin rajista. Ana buƙatar tsayin lokacin ɗaukar hoto kawai, wanda ke sa tsarin ya kasance mai sauƙi kuma ya hana bayyana waɗanda ke da niyyar zaɓe.

## Tabbatar da ma'aunin kuɗinku ba tare da bayyana shi ba

Lokacin da kuka zaɓa, wallet ɗinku yana samar da zero-knowledge proof da ke tabbatar da cewa a lokacin ɗaukar hoto kuna da ikon sarrafa wasu ZEC da ba a kashe ba, masu kariya ta sirri. Wannan yana tabbatar wa tsarin ƙirga na sirri cewa ma'aunin kuɗinku yana da inganci kuma ya kai wani adadi, amma ba ya bayyana Kimar kuɗi ta sirri ko samar da mu'amalar kudi a mainnet na Zcash.

Wannan proof yana ƙirƙirar kuɗin ƙuri'a a kan voting chain wanda ya yi daidai da ma'aunin kuɗinku a lokacin ɗaukar hoto, kuma sabon mabudin zaɓe da wallet ɗinku ya ƙirƙira don wannan zagaye kawai ne ke mallakarsa. Saboda sabon mabudin ba ya da alaƙa da Zcash adireshoshinku, babu abin da ke kan voting chain da za a iya bi har zuwa Kimar kuɗi ta sirri ɗinku na gaske. An tsara tsarin ne ta yadda ba za a iya danganta ainihin ku na kan blockchain da ƙuri'arku ba.

## Hana zaɓe sau biyu a ɓoye

Don hana kowa zaɓe sau biyu da tsabar kuɗi iri ɗaya, dole ne tsarin ya tabbatar cewa ba a kashe Kimar kuɗi ta sirri da ke bayan ma'aunin kuɗinku ba a lokacin ɗaukar hoto. A mainnet, ana yin haka ta hanyar bayyana alamar hana sake kuɗi ta Kimar kuɗi ta sirri, wato wata alama ta musamman da ke nuna an kashe ta, wadda full nodes ke bincika don hana sake amfani da ita. Amma bayyana alamar hana sake kuɗin ku a nan zai danganta ƙuri'arku kai tsaye da Kimar kuɗi ta sirri ɗinku.

![Private double-vote prevention: instead of revealing a nullifier, the wallet uses Private Information Retrieval to fetch proof material while hiding which nullifier it asked about, then proves the note was unspent](/content-images/shielded-voting-pir.webp)

Saboda haka, ƙa'idar tana tabbatar da akasin haka a ɓoye. Tana gina jerin dukkan alamomin hana sake kuɗi da aka riga aka yi amfani da su kafin lokacin ɗaukar hoto, sannan wallet ɗinku ya tabbatar ta zero-knowledge proof cewa alamar hana sake kuɗin Kimar kuɗi ta sirri ɗinku ba ta cikin jerin, yana nuna cewa ba a kashe Kimar kuɗin ba tare da bayyana wace Kimar kuɗi ta sirri ce ba.

Har yanzu akwai matsala guda. Karɓo ɓangaren jerin da ake buƙata daga sabar zai bayyana wa sabar alamar hana sake kuɗin ku, kuma jerin duka yana da girma, kusan 2 GB na bayanan zamanin Orchard kuma ya fi haka sosai yayin da Zcash ke ƙaruwa. [Private Information Retrieval](../zcash-tech/private-information-retrieval) (PIR) yana magance duka biyun: wallet ɗinku yana karɓo ainihin bayanan da yake buƙata, yayin da yake ɓoye ta hanyar sirrin bayanan lissafi wane bayani ya nema. Ana duba sakamakon bisa ga taƙaitaccen bayanin jerin alamomin hana sake kuɗi da aka wallafa, don haka sabar marar gaskiya ba za ta iya ƙirƙirar sakamakon ƙarya ba.

## Jefa ƙuri'ar da aka rufaffe

Ga kowace tambaya, wallet ɗinku yana yin abubuwa uku.

1. Yana rufaffen nauyin ƙuri'arku ga kwamitin ƙirga ta amfani da rufaffen bayanai na homomorphic, wani nau'in rufaffen bayanai da ke ba da damar haɗa rubutattun bayanan da aka rufaffe ba tare da buɗe su ba. Wannan ne ke ba akwatin damar tara ƙuri'u waɗanda ba zai iya karantawa ba.
2. Yana raba ƙuri'arku zuwa kaso 16 dabam-dabam, ta yadda ko da kwamitin ya haɗa kai gaba ɗaya, zai yi masa wuya ya sake haɗa yawan ƙuri'ar da mutum ɗaya ya bayar.
3. Yana aika waɗannan kaso a lokuta da aka bazu cikin bazata ta sabarori da yawa, don kada mai sa ido ya iya gane cewa kaso na mai zaɓe ɗaya ne bisa lokacin da suka iso.

Kowane kaso yana ɗauke da nasa zero-knowledge proof da ke tabbatar da cewa wani ɓangare ne na ƙuri'a mai inganci, don haka babu wanda zai iya ƙara ƙuri'un da ba su da tushe. Ana haɗa kaso da aka tantance ta hanyar homomorphic cikin jimillar ƙuri'u da aka rufaffe, don amsar da kuka zaɓa.

## Ƙirga ba tare da buɗe kowace ƙuri'a ba

Hukumar zaɓe mai rarraba ce ke gudanar da ƙirga: aƙalla masu tantance voting chain 10, waɗanda babu ɗayansu da zai iya warware wani abu shi kaɗai. A farkon zagaye, suna gudanar da bikin samar da mabudi tare, wanda ke samar da mabudin rufaffen bayanai, yayin da mabudin buɗewa mai dacewa da shi aka raba tsakanin dukkaninsu kuma ba a taɓa haɗa shi wuri guda ba.

> Babu wani jami'i guda da ke riƙe da mabudin. Akwatin yana buɗewa ne kawai idan kashi biyu bisa uku na jami'an sun haɗa mabudansu, kuma ko a lokacin ma jimillar kawai yake bayyanawa.

Idan zagayen ya rufe, jimillar da aka rufaffe ta riga ta kasance sakamakon haɗawa ta hanyar homomorphic da aka bayyana a sama. Kowane mai tantancewa yana wallafa ɓangaren buɗewa tare da proof da ke tabbatar da cewa ya buɗe shi daidai. Da zarar aƙalla kashi biyu bisa uku sun bayar da nasu, ana haɗa ɓangarorinsu don samar da jimillar ƙarshe bayyananniya ga kowace tambaya, kuma ba a taɓa buɗe wani abu dabam ba. Daga nan kowane full node zai iya duba proof ɗin ingancin haɗin, don jama'a su tabbatar da ƙirga ba tare da dogara ga masu tantancewa ba.

## Wa ke gudanar da shi, da abin da ba za su iya yi ba

Tsarin ya raba ayyuka biyu don kada wani rukuni ya sami iko mai yawa.

![Separation of powers: a coordinator multisig sets which questions appear but cannot see votes, while a validator set counts but cannot read individual ballots or forge a tally](/content-images/shielded-voting-roles.webp)

Multisig na mai gudanarwa rukuni ne na 2 cikin 5, wanda ke da wakilai daga Project Tachyon, [Zcash Foundation](../zcash-organizations/zcash-foundation), ZODL, [Shielded Labs](../zcash-organizations/shielded-labs), da Valar Group. Yana yanke shawarar tambayoyin da za su shiga cikin chain kuma yana tabbatar da mabudin rufaffen bayanai na kowane zagaye, amma ba zai iya gani, canza, ko hana ƙuri'ar kowane mutum ba. Duk wanda bai yarda da tambayoyin ba zai iya gudanar da nasa voting chain, domin manhajar a buɗe take kuma kowa na iya amfani da ita ba tare da izini ba.

Masu tantancewa su ne node 10 ko fiye da ke riƙe da mabudin buɗewa da aka raba, kuma suke yin buɗewar bisa ƙa'idar iyaka. Ba za su iya buɗe ƙuri'un mutum ɗaya ko ƙirƙirar ƙirga ta ƙarya ba, domin kowane buɗewa yana zuwa da proof na inganci na jama'a.

## Abin da quorum ke nufi

Masu shirya zaɓen suna kayyade mafi ƙarancin adadin masu halarta: ana ɗaukar sakamakon ƙuri'ar a matsayin wakilin masu riƙe da kuɗi ne kawai idan aƙalla ZEC 1,000,000 sun shiga cikin aƙalla tambaya ɗaya, har da waɗanda suka ƙaurace wa zaɓe. Quorum ba ya yanke shawarar kowace tambaya kuma ba a tantance shi ga kowace tambaya dabam. Duba guda ɗaya ne ga ƙuri'ar gaba ɗaya, don a ɗauki sakamako da muhimmanci ne kawai idan adadi mai yawa na ZEC ya shiga. Idan adadin bai kai wannan matakin ba, ba a ɗaukar sakamakon a matsayin sahihiyar alama.

## Abubuwan da wannan ƙa'ida ba ta karewa daga gare su

Fahimtar iyakokin tsarin na daga cikin fahimtar yadda aka tsara shi.

1. Alama ce, ba hukunci mai ɗaurewa ba. Ƙuri'ar masu riƙe da kuɗi tana auna ra'ayi bisa yawan kuɗin da aka saka, kuma tana taimaka wa tsarin Zcash na yau da kullum na [tsarin tafiyar da mulki](../zcash-community/zcash-governance) maimakon maye gurbinsa.
2. Ana auna ƙuri'a bisa kuɗin da aka riƙe, don haka tasiri yana bin yawan abin da aka mallaka. Sauƙaƙa shiga na iya ƙara masu jefa ƙuri'a amma ba ya canza yadda ZEC suka tattaru.
3. Multisig na mai gudanarwa ne ke tsara jerin tambayoyi, yana zaɓar waɗanda za su bayyana. Ba zai iya taɓa ƙuri'u ba, kuma kowa zai iya gudanar da chain mai fafatawa, amma tsara tambayoyin har yanzu hanyar samun tasiri ce.
4. Don ƙirga ana buƙatar masu tantancewa su kasance a kan layi. Samar da jimillar ƙarshe yana buƙatar aƙalla kashi biyu bisa uku su haɗa kai, don haka babban katsewa ko ƙin haɗa kai bisa tsari na iya jinkirta sakamako.
5. Sirrin ma'auni idan kowa ya haɗa kai kariya ce mai matakai da yawa, ba tabbatacciyar ka'ida ba. Idan kwamitin gaba ɗaya ya sake haɗa mabudin a ɓoye, rabon kaso da aika su a lokuta daban-daban ne ke kare ma'aunin kuɗinku, kuma masu tsara tsarin sun yarda cewa waɗannan kariyoyi sun fi rauni idan an haɗa kai. Binciken zirga-zirga na zamani yana nan a matsayin ragowar haɗari.
6. Yana da ƙarin sassa masu motsi fiye da tsohon tsarin. Sabarorin PIR, sabarorin aika ƙuri'u, sabon mabudin zaɓe, da proofs na matakai da yawa duk wurare ne da kurakurai ko saitin da bai dace ba za su iya faruwa. Tsarin a buɗe yake, kuma an binciki wasu sassa da kansu, wanda ke sarrafa haɗarin amma ba ya kawar da shi.

Abubuwan da yake karewa da ƙarfi kuma za a iya tantancewa su ne muhimman abubuwa biyu: ba za a iya danganta ƙuri'arku da ainihin ku ba, kuma jimillar ƙarshe kawai ake taɓa bayyanawa.

## Ƙamus

| Kalma | Ma'anar taƙaice |
|---|---|
| Voting chain | Sarkar tubalan dabam da Valar Group ya gina domin gudanar da zaɓe; Kimar kuɗi ta sirri ta Zcash ba ta taɓa shiga cikinta |
| Snapshot height | Tubalin bayanai na mainnet wanda ma'aunansa ke kayyade nauyin ƙuri'a (tubalin bayanai mai lamba 3,459,350 ga ƙuri'ar NU7) |
| Nullifier | Alamar musamman ta nuna an kashe Kimar kuɗi ta sirri; bayyana ta zai danganta ƙuri'a da Kimar kuɗi ta sirri, don haka zaɓe yana tabbatar da rashin kasancewa a jerin maimakon bayyana ta |
| Private Information Retrieval (PIR) | Karɓo bayanai daga sabar yayin ɓoye irin bayanan da kuka nema |
| Homomorphic encryption | Rufaffen bayanai waɗanda za a iya haɗa rubutattun bayanansu ba tare da buɗe su ba |
| Coordinator multisig | Rukunin 2 cikin 5 da ke ba da izinin tambayoyi da mabudin zagaye, amma ba zai iya gani ko canza ƙuri'u ba |
| Election authority | Masu tantancewa 10 ko fiye da ke riƙe tare da mabudin buɗewa da aka raba, kuma suke bayyana jimillar ƙarshe kawai |
| Threshold decryption | Samun sakamako ne kawai idan isassun masu riƙe da kaso na mabudi, a nan kashi biyu bisa uku, sun haɗa kai |
| Quorum | Mafi ƙarancin halartar ZEC 1,000,000 don a ɗauki ƙuri'ar a matsayin wakiliya |

## Tambayoyin da ake yawan yi

Shin kuɗaɗena za su motsa ko a kulle su idan na zaɓa? A'a. Ana auna cancanta a tubalin bayanai na lokacin ɗaukar hoto, don haka ZEC ɗinku yana nan a wurinsa kuma ana iya kashe shi. Zaɓe yana samar da proofs a kan wata sarkar dabam, ba mu'amalar kudi ta Zcash ba.

Shin kowa zai iya gane yadda na zaɓa ko yawan abin da na riƙe? A'a. Ana rufaffen ƙuri'u, kuma jimillar da aka tara kawai ake buɗewa. Ba za a iya danganta ƙuri'arku da ainihin ku ba, kuma an raba ma'aunin kuɗinku zuwa kaso 16 da aka aika a lokuta daban-daban don kare shi ko da kwamitin ya haɗa kai.

Me ke hana wani zaɓe sau biyu, ko zaɓe da kuɗin da ba shi da shi? Kowace ƙuri'a tana ɗauke da zero-knowledge proofs da ke tabbatar da cewa tana da goyon bayan ma'aunin kuɗi na gaskiya, wanda bai motsa ba a lokacin ɗaukar hoto, kuma proof na rashin kasancewa a jerin ta hanyar PIR yana nuna cewa ba a riga an kashe Kimar kuɗi ta sirri da ke ƙasa ba, ba tare da bayyana wace Kimar kuɗi ta sirri ce ba.

Wa ke ƙirga ƙuri'u? Rukunin masu tantancewa da aka rarraba, aƙalla 10, waɗanda babu ɗayansu da zai iya buɗe wani abu shi kaɗai. Dole ne kashi biyu bisa uku su haɗa kai don bayyana jimillar, kuma kowane buɗewa yana zuwa da proof na inganci na jama'a.

Shin sakamakon yana ɗaurewa? Alama ce ta ra'ayin masu riƙe da kuɗi, wadda aka auna bisa yawan kuɗin da aka saka. Tana taimaka wa tsarin tafiyar da mulki na yau da kullum na Zcash maimakon aiwatar da canji kai tsaye.

Zan iya gudanar da shi ko tantance shi da kaina? I. Valar Group ya wallafa manhajar voting chain, circuits, tsarin PIR, da kayan tantance jimillar ƙarshe domin kowa ya bincika kuma ya gudanar da su.

## Gwada fahimtarku

Idan an rufaffen kowace ƙuri'a kuma kowane mai jefa ƙuri'a ba a san shi ba, ta yaya kowa zai tabbatar da cewa jimillar da aka wallafa daidai ce, kuma babu wanda ya zaɓa sau biyu?

<details>
<summary>Amsa</summary>

Proofs uku ne ke tabbatar da hakan. Kowace ƙuri'a tana ɗauke da zero-knowledge proof da ke tabbatar da cewa tana da goyon bayan ma'aunin kuɗi na gaskiya a lokacin ɗaukar hoto, don kada a ƙirga ƙuri'un da ba su da tushe. Proof na rashin kasancewa a jerin ta hanyar PIR yana nuna cewa ba a kashe Kimar kuɗi ta sirri da ke bayanta ba, yana hana zaɓe sau biyu ba tare da bayyana Kimar kuɗi ta sirri ba. Kuma idan masu tantancewa suka buɗe jimillar, kowannensu yana wallafa proof na inganci, don haka kowane full node zai iya tabbatar da cewa an buɗe lambobin ƙarshe cikin gaskiya daga ƙuri'un da aka rufaffe.
</details>

## Kayan aiki

- [NU7 Sanarwar Ƙuri'ar Masu Riƙe da Kuɗi (Valar Group da Project Tachyon)](https://forum.zcashcommunity.com/t/nu7-coinholder-vote/56912) - rubutun dandalin tattaunawa da ke bayyana iyakar ƙuri'ar, tsayin lokacin ɗaukar hoto, da jadawali
- [Ƙa'idar Zaɓen Masu Riƙe da Kuɗi: Tsarin Fasaha](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925) - bayanin ƙa'idar da aka yi amfani da shi a matsayin tushen wannan shafi
- [Valar Group takardun zaɓe mai kariya ta sirri](https://valargroup.gitbook.io/shielded-vote-docs) - jagorar da ake sabuntawa don voting chain
- [Valar Group lambar zaɓe da binciken tsaro (GitHub)](https://github.com/valargroup/vote-sdk) - aiwatarwar buɗaɗɗiyar manhaja da bincikenta

## Shafuka masu alaƙa

- [Karɓo Bayanan Sirri](../zcash-tech/private-information-retrieval) - dabarar proof na rashin kasancewa a jerin da ke bayan hana zaɓe sau biyu a ɓoye
- [Ironwood](../zcash-tech/ironwood) - pool mai kariya ta sirri wanda ma'aunansa ke kayyade nauyin ƙuri'a
- [zk-SNARKs](../zcash-tech/zk-snarks) - tsarin proofs da ke bayan proofs na ma'auni da cancanta
- [Rukunin ZEC masu kariya ta sirri](../using-zcash/shielded-pools) - menene ma'auni mai kariya ta sirri da dalilin da ya sa yake kasancewa a ɓoye
- [Zcash Taƙaitaccen Bayani kan Kuɗaɗe da Tsarin Tafiyar da Mulki](../zcash-community/zcash-governance) - yadda wannan alamar ra'ayi ke shiga cikin tsarin yanke shawara na Zcash
- [Shielded Labs](../zcash-organizations/shielded-labs) - ɗaya daga cikin mambobi biyar na multisig na mai gudanarwa
