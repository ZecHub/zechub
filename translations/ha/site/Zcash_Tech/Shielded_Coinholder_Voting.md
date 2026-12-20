<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Shielded_Coinholder_Voting.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zaɓen masu riƙe da kuɗin sirri (Shielded Coinholder Voting)

> A watan Agusta na 2026, Zcash ta gudanar da ƙuri'ar masu riƙe da kuɗi, inda aka ɓoye ƙuri'u ta hanyar ɓoyayyen bayanai kuma aka bayyana jimillar ƙarshe kawai, ta amfani da ƙa'idar zaɓe mai kariya ta sirri da Valar Group ta gina.

Abin da za ku koya: Yadda za a iya auna nauyin ƙuri'a da yawan ZEC da kuke riƙe da shi, a ɓoye shi, amma har yanzu a ƙirga shi daidai, ba tare da kowa ya san yadda kuka yi ƙuri'a ko yawan abin da kuke mallaka ba.

Zaɓen masu riƙe da kuɗin kariya ta sirri yana bai wa masu riƙe da Zcash damar yin zaɓe kan batutuwan muhalli ta amfani da ZEC nasu mai kariya ta sirri. Babu wanda ke sanin yadda wani mutum ya yi ƙuri'a ko yawan ZEC da yake riƙe da su, amma kowa na iya tantance cewa jimillar ƙuri'un daidai ce. Yana aiki a kan wani keɓaɓɓen chain na zaɓe da Valar Group ta gina, dabam da babban sarkar Zcash (mainnet) ta Zcash, don haka ainihin kuɗin ku ba sa motsi. Don sanin yadda Zcash ke yanke shawara gabaɗaya, duba bayyani na [Zcash Kuɗaɗe da tsarin tafiyar da mulki](/zcash-community/zcash-governance). Wannan shafi ya shafi ƙa'idar zaɓe ta sirrin lissafi kawai.

Sabon zuwa Zcash? Ku fara da [Menene ZEC da Zcash](/start-here/what-is-zec-and-zcash), [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools), da [zk-SNARKs](/zcash-tech/zk-snarks), sannan ku dawo nan.

![Shielded voting flow: a voter proves their Ironwood balance at a snapshot, casts an encrypted ballot split into shares, which are homomorphically tallied and then threshold-decrypted into totals only](/content-images/shielded-voting-flow.webp)

## A taƙaice

<FaqGlance items='[{"label":"Menene shi","text":"Ƙuri'ar masu riƙe da ZEC masu kariya ta sirri, wadda aka auna ta hannun jari kuma aka ɓoye"},{"label":"Nauyi","text":"Ɗaya Ironwood ZEC a tubalin bayanan snapshot yana daidai da ƙuri'a ɗaya"},{"label":"Wanda ya gina shi","text":"Valar Group, a kan keɓaɓɓen chain na zaɓe"},{"label":"Ƙuri'ar NU7","text":"Ƙuri'ar batun NU7, an wallafa sakamakonta a watan Satumba na 2026"}]' />

## Sakamakon ƙuri'ar NU7

An rufe ƙuri'ar NU7 a ranar 14 ga Satumba, 2026. Bisa ga [CoinDesk](https://www.coindesk.com/tech/2026/09/16/zcash-holders-overwhelmingly-back-faster-transactions-and-bitcoin-style-halvings), kusan 2.4 miliyan ZEC ne suka shiga, kusan kashi biyu bisa uku na 3.6 miliyan ZEC da suka cancanta a lokacin snapshot. Wannan ya zarce ƙwarai mafi ƙarancin yawan masu shiga na 1,000,000 ZEC.

| Tambaya | Sakamako |
|---|---|
| Lokacin tubalin bayanai | Kashi 99.9% sun goyi bayan rage shi daga sakan 75 zuwa sakan 25 |
| Rage ladan toshe da rabi | Kashi 98.9% sun zaɓi a ci gaba da rage ladan toshe da rabi irin na Bitcoin maimakon tsarin fitar da kuɗi mai santsi |
| Sake fitar da kudin sarrafa mu'amalar (Tsarin Dorewar Sadarwa) | Kashi 96.6% sun zaɓi a jinkirta sake fitar da kudin sarrafa mu'amalar da aka tara har zuwa Fabrairu na 2031 |
| Lokacin NU7 | Kusan kashi 99.3% sun zaɓi a fitar da NU7 da wuri-wuri, tare da cire duk wani fasali da bai shirya zuwa ranar ƙarshe ta 30 ga Satumba ba |
| Sprout | Masu zaɓe sun goyi bayan kashe mu'amalar kudi ta Sprout (ba a bayar da kaso ba) |

[Decrypt](https://decrypt.co/378460/zcash-closes-on-1400-after-coinholders-vote-to-keep-bitcoin-style-halvings) ta ruwaito sakamako iri ɗaya, tare da lura cewa kwamitocin ba da shawara sun fi son fara sake fitar da kuɗin sarrafa mu'amalar da wuri. An kunna NU7 a ranar 6 ga Nuwamba, 2026, tare da tubalan bayanai masu lokacin manufa na sakan 25 da raba kudin sarrafa mu'amalar da ke ciyar da ajiyar kuɗi wadda za ta fara kusan Fabrairu na 2031 ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)). Duba [NU7](/start-here/network-upgrades) don bayani kan sabuntawar.

## Dalilin da ya sa zaɓe na sirri yake da wahala

Zaɓen masu riƙe da kuɗi nagari yana buƙatar abubuwa huɗu a lokaci guda, kuma hanyoyin da suka fi bayyana don cimma su suna cin karo da juna.

1. Auna nauyi da yawan kuɗin da aka saka, ta yadda riƙe ƙarin ZEC zai ba da ƙarin nauyi.
2. Sirrin zaɓi, don kada kowa ya san yadda kuka yi ƙuri'a.
3. Sirrin ma'auni, don kada kowa ya san yawan ZEC da kuke riƙe da su.
4. Ƙirga ƙuri'u daidai, tare da damar kowa ya tantance sakamakon.

Don auna nauyi da yawan kuɗin da aka saka, da alama ana buƙatar sanin ma'aunin kowa. Don ƙirga ƙuri'u kuma, da alama ana buƙatar buɗe su. Yin waɗannan ta hanya marar inganci zai fallasa ainihin bayanan sirrin da [rukunin pool mai kariya ta sirri](/using-zcash/shielded-pools) yake karewa, kuma zaɓukan masu riƙe da kuɗi na baya sun fallasa bayanan ma'auni saboda wannan dalili. Zaɓe mai kariya ta sirri yana warware wannan saɓani da kayan aikin da ake amfani da su wajen biyan kuɗi masu kariya ta sirri: [proofs na zero-knowledge](/zcash-tech/zk-snarks), alamomin hana sake amfani da kuɗi, da rufaffen bayanai.

## Fahimtar yadda yake aiki: akwatin ƙuri'a da ke ƙirga da kansa

> Tsarin daidaita kudin shiga da fita yana ba ku damar ƙirga abin da ya ratsa ta cikin taskar banki ba tare da ganin abin da ke cikinta ba. Akwatin ƙuri'a mai kariya ta sirri ya wuce wannan mataki: Yana tara ƙuri'un da aka rufe ba tare da buɗe su ba.

Ku yi tunanin akwatin ƙuri'a mai iko uku na musamman. Yana iya ƙara ambulaf ɗin da aka rufe a cikin jimillar da ake tarawa ba tare da buɗe shi ba. Daga baya, ƙungiyar jami'ai, ba tare da wani mutum guda da ke riƙe da makullin ba, suna bayyana jimillar ƙarshe kawai. Kuma kafin a bar ku ku saka ambulaf, kuna tabbatar a ɓoye cewa kuna riƙe da ZEC a wani ƙayyadadden lokaci da ya wuce, kuma ba ku riga kun yi zaɓe ba, ba tare da bayyana waɗanne kuɗin naku ba. Duk abin da ke ƙasa yana bayyana yadda aka gina wannan akwatin a zahiri.

## Cancantar zaɓe da snapshot

Zagayen zaɓe yana ƙayyade tsayin snapshot, wato tubalin bayanai guda ɗaya na babban sarkar Zcash (mainnet) ta Zcash, kuma nauyin ƙuri'arku shi ne ma'aunin kuɗin ku masu kariya ta sirri da za ku iya kashewa a cikin pool na [Ironwood](/zcash-tech/ironwood) a wannan tubalin bayanan. Ƙa'idar ita ce: Ɗaya Ironwood ZEC a lokacin snapshot yana daidai da ƙuri'a ɗaya. A ƙuri'ar batun NU7, snapshot ɗin shi ne tubalin bayanai na 3,459,350 na babban sarkar, kusan ƙarfe 19:00 UTC na ranar 24 ga Agusta, 2026, kuma an buɗe zaɓe har zuwa ƙarfe 19:00 UTC na ranar 14 ga Satumba, 2026. Kuɗin kariya ta sirri da za a iya kashewa kawai ake ƙirga, don haka ZEC na bayyane ga jama'a ba sa shiga.

1. Kuɗin ku ba sa motsi kuma ba a kulle su. Ana ƙayyade cancanta a lokacin snapshot, saboda haka za ku iya kashewa ko matsar da ZEC nan da nan bayan wannan ba tare da shafar ƙuri'arku ba.
2. Babu matakin yin rajista. Tsayin snapshot kaɗai ake buƙata, abin da ke sa tsarin ya kasance mai sauƙi kuma ya hana fallasa waɗanda ke niyyar yin zaɓe.

## Tabbatar da ma'aunin ku ba tare da fallasa shi ba

Lokacin da kuka yi zaɓe, wallet ɗinku yana samar da proof na zero-knowledge wanda ke tabbatar da cewa a lokacin snapshot kuna da iko kan wani ZEC mai kariya ta sirri da ba a kashe ba. Yana tabbatar wa tsarin ƙirga kuɗi na sirri cewa ma'aunin yana aiki kuma yana nuna girmansa, amma ba ya fallasa Kimar kudi ta sirri, kuma ba ya samar da mu'amalar kudi a babban sarkar Zcash (mainnet) ta Zcash.

Wannan proof yana ƙirƙirar kuɗin zaɓe a kan voting chain da ya yi daidai da ma'aunin ku a lokacin snapshot, kuma sabon maɓallin zaɓe da wallet ɗinku ya samar musamman don wannan zagayen ne ke mallakarsa. Saboda maɓallin sabo ne kuma ba shi da alaƙa da Zcash adireshoshin ku, babu abin da ke kan voting chain da za a iya bibiyarsa har zuwa ainihin kuɗin sirrinku. An tsara tsarin ne ta yadda ba za a iya danganta ainihin ku a kan blockchain da ƙuri'arku da juna ba.

## Hana yin ƙuri'a sau biyu a ɓoye

Don hana kowa yin ƙuri'a sau biyu da kuɗi iri ɗaya, dole ne tsarin ya tabbatar cewa ba a kashe Kimar kudi ta sirri da ke bayan ma'auninku a lokacin snapshot ba. A babban sarkar, ana yin hakan ta hanyar bayyana alamar hana sake amfani da kuɗi ta Kimar kudi ta sirri, wato alamar musamman da ke nuna an kashe kuɗin, wadda full nodes ke tantancewa don gano sake amfani da ita. Amma bayyana alamar hana sake amfani da kuɗin ku a nan zai danganta ƙuri'arku kai tsaye da Kimar kudi ta sirrinku.

![Private double-vote prevention: instead of revealing a nullifier, the wallet uses Private Information Retrieval to fetch proof material while hiding which nullifier it asked about, then proves the note was unspent](/content-images/shielded-voting-pir.webp)

Don haka, ƙa'idar tana tabbatar da akasin haka a ɓoye. Tana gina jerin dukkan alamomin hana sake amfani da kuɗi da aka yi amfani da su kafin lokacin snapshot, sannan wallet ɗinku yana tabbatar ta hanyar zero-knowledge cewa alamar hana sake amfani da kuɗin Kimar kudi ta sirrinku ba ta cikin jerin, yana nuna cewa ba a kashe kuɗin ba tare da bayyana wace Kimar kudi ta sirri ce ba.

Akwai sauran matsala guda ɗaya. Neman ɓangaren da ake buƙata na jerin daga uwar garke zai fallasa alamar hana sake amfani da kuɗin ku ga uwar garken, kuma jerin gaba ɗaya yana da girma. [Neman Bayanai Masu zaman kansu (Private Information Retrieval, PIR)](/zcash-tech/private-information-retrieval) yana magance matsalolin biyu: Wallet ɗinku yana samo ainihin bayanan da yake buƙata, tare da ɓoye ta hanyar lissafi wane bayani ya nema. Ana tantance sakamakon da taƙaitaccen bayani da aka wallafa na jerin alamomin hana sake amfani da kuɗi, don haka uwar garke marar gaskiya ba za ta iya ƙirƙirar sakamakon ƙarya ba.

## Yin ƙuri'a mai rufaffen bayanai

Ga kowace tambaya, wallet ɗinku yana yin abubuwa uku.

1. Yana ɓoye nauyin ƙuri'arku ga kwamitin ƙirga ƙuri'u ta amfani da rufaffen bayanai mai haɗawa (homomorphic encryption), wato nau'in rufaffen bayanai da ke ba da damar tara ciphertexts ba tare da warware rufin bayanan ba. Wannan ne ke sa akwatin ya iya tara ƙuri'un da ba zai iya karantawa ba.
2. Yana raba ƙuri'arku zuwa kaso 16 daban-daban, don ko da kwamitin ya haɗa baki gaba ɗaya, zai yi masa wuya ya gano nawa wani mutum ya yi ƙuri'a da shi.
3. Yana aika waɗannan kaso a lokuta bazuwar ta uwar garke da dama, don mai sa ido ba zai iya gane cewa kaso ɗin na mai zaɓe ɗaya ne bisa lokacin isowarsu ba.

Kowace kaso tana ɗauke da nata proof na zero-knowledge wanda ke tabbatar da cewa ɓangare ne na halal na ingantacciyar ƙuri'a, don kada kowa ya ƙara ƙuri'un da ba su da tushe. Ana tara kaso da aka tantance ta hanyar rufaffen bayanai mai haɗawa a cikin jimillar rufaffen bayanai da ke ci gaba da taruwa don amsar da kuka zaɓa.

## Ƙirga ba tare da buɗe wata ƙuri'a ba

Wata hukumar zaɓe mai rarrabawa ce ke ƙirga ƙuri'un: Akalla validators 10 na voting chain, ba tare da wani guda ɗaya da zai iya warware rufin bayanai ba. A farkon zagaye, suna gudanar da bikin samar da maɓalli tare, wanda ke samar da maɓallin rufaffen bayanai, yayin da maɓallin da ya dace don warware rufin bayanan yake rabuwa tsakanin dukkaninsu kuma ba a taɓa haɗa shi wuri guda ba.

> Babu wani jami'i guda da ke riƙe da maɓallin. Akwatin yana buɗewa ne kawai idan kashi biyu bisa uku na jami'an suka haɗa maɓallan nasu, kuma ko a lokacin ma jimillar ƙarshe kawai yake bayyana.

Idan an rufe zagayen, tuni akwai jimillar rufaffen bayanai da aka samar ta hanyar tara bayanan da ke sama. Kowanne validator yana wallafa ɓangaren warware rufin bayanai tare da proof cewa ya warware shi daidai. Da zarar akalla kashi biyu bisa uku sun bayar da nasu ɓangarorin, ana haɗa su don samar da jimillar bayyananniya ta ƙarshe ga kowace tambaya, kuma ba a taɓa warware wani abu ba. Daga nan, kowane full node zai iya tantance proof na haɗin da ya tabbatar da daidaito, don haka jama'a za su iya tabbatar da ƙirga ƙuri'un ba tare da dogaro da validators ba.

## Wa ke tafiyar da shi, kuma me ba za su iya yi ba

Tsarin ya raba ayyuka biyu don kada wata ƙungiya ta sami iko fiye da kima.

![Separation of powers: a coordinator multisig sets which questions appear but cannot see votes, while a validator set counts but cannot read individual ballots or forge a tally](/content-images/shielded-voting-roles.webp)

Ƙungiyar multisig mai kula da daidaita aiki tana da mutane 5, kuma ana buƙatar 2 daga cikinsu su amince; wakilai daga Project Tachyon, [Zcash Foundation](/zcash-organizations/zcash-foundation), ZODL, [Shielded Labs](/zcash-organizations/shielded-labs), da Valar Group ne suke cikinta. Tana yanke shawarar tambayoyin da za su shiga chain, kuma tana tabbatar da maɓallin rufaffen bayanai na kowane zagaye, amma ba za ta iya gani, sauya ko hana ƙuri'ar kowane mutum ba. Duk wanda bai gamsu da tambayoyin ba zai iya tafiyar da nasa voting chain, domin software ɗin buɗaɗɗe ne kuma ba ya buƙatar izini.

Validators ɗin su ne nodes 10 ko fiye da ke riƙe da rababben maɓallin warware rufin bayanai kuma suke gudanar da warwarewar da ke buƙatar haɗin masu riƙe da maɓalli. Ba za su iya warware ƙuri'ar mutum ɗaya ko ƙirƙirar jimilla ta ƙarya ba, domin kowace warwarewar bayanai tana zuwa da proof na jama'a da ke tabbatar da daidaito.

## Dalilin da ya sa ake buƙatar mafi ƙarancin masu shiga

Masu shirya zaɓen suna ƙayyade mafi ƙarancin adadin masu shiga: Ana ɗaukar sakamakon ƙuri'ar a matsayin wakilin ra'ayin masu riƙe da kuɗi ne kawai idan akalla 1,000,000 ZEC sun shiga aƙalla tambaya guda, har da waɗanda suka ƙaurace wa zaɓe. Mafi ƙarancin adadin masu shiga ba ya yanke shawarar kowace tambaya, kuma ba a yi amfani da shi ga kowace tambaya dabam ba. Tantancewa guda ɗaya ce ga ƙuri'ar gaba ɗaya, don haka ana ɗaukar sakamako da muhimmanci ne kawai idan adadi mai yawa na ZEC ya shiga. Idan adadin ya yi ƙasa da wannan, ba a ɗaukar sakamakon a matsayin muhimmin alama.

## Abin da wannan ƙa'ida ba ta karewa

Fahimtar iyakokinta wani ɓangare ne na fahimtar yadda aka tsara ta.

1. Alama ce, ba hukunci mai ɗaurewa ba. Ƙuri'ar masu riƙe da kuɗi tana auna ra'ayin jama'a bisa yawan kuɗin da aka saka, kuma tana taimakawa wajen tsarin tafiyar da mulki na yau da kullum na Zcash[maimakon maye gurbinsa](/zcash-community/zcash-governance).
2. Ana auna nauyin ƙuri'a da kuɗi, don haka tasiri yana bin yawan abin da mutum ke riƙe da shi. Rage wahalar shiga na iya ƙara yawan masu jefa ƙuri'a, amma ba ya sauya yadda ZEC ya tattaru a hannun wasu.
3. Ƙungiyar multisig mai kula da daidaita aiki ce ke tsara batutuwan da za a tattauna, kuma ita ce ke zaɓar tambayoyin da za su bayyana. Ba za ta iya taɓa ƙuri'u ba, kuma kowa zai iya tafiyar da chain mai gasa, amma tsara batutuwan da za a tattauna har yanzu wata hanya ce ta samun tasiri.
4. Ƙirga ƙuri'u yana buƙatar validators su kasance a kan layi. Samar da jimillar ƙarshe yana buƙatar akalla kashi biyu bisa uku su yi aiki tare, don haka babban katsewar aiki ko ƙin haɗin gwiwa na bai ɗaya na iya jinkirta sakamako.
5. Kare sirrin ma'auni idan kowa ya haɗa baki kariya ce mai matakai da dama, ba tabbacin ka'ida ba. Idan dukan kwamitin ya haɗa baki ya sake gina maɓallin a ɓoye, rarraba kaso da aika su a lokuta daban-daban su ne ke kare ma'auninku, kuma masu tsara tsarin sun yarda cewa waɗannan hanyoyin ba su da ƙarfi sosai idan aka haɗa baki. Nazarin zirga-zirga mai zurfi har yanzu haɗari ne.
6. Ya ƙunshi ƙarin sassa masu motsi fiye da tsohon tsarin. Uwar garken PIR, uwar garken aika ƙuri'u, sabon maɓallin zaɓe, da proofs masu matakai da dama, kowannensu na iya samun kurakurai ko kuskuren saitawa. Tushen tsarin a buɗe yake kuma an tantance wasu sassa da kansu, abin da ke sarrafa wannan haɗari maimakon kawar da shi.

Abin da yake karewa da ƙarfi kuma za a iya tantancewa su ne muhimman abubuwa biyu: Ba za a iya danganta ƙuri'arku da ainihin ku ba, kuma jimillar ƙarshe kawai ake bayyanawa.

## Kamus

| Kalma | Ma'anarta a sauƙaƙe |
|---|---|
| Voting chain | Keɓaɓɓiyar sarkar tubalan da Valar Group ta gina, wadda ke tafiyar da zaɓen; Kimar kudi ta sirri ta Zcash ba ta taɓa shiga cikinta |
| Tsayin snapshot | Tubalin bayanai na mainnet wanda ma'auninsa ke ƙayyade nauyin zaɓe (tubalin bayanai na 3,459,350 a ƙuri'ar NU7) |
| Alamar hana sake amfani da kuɗi | Alama ta musamman da ke nuna an kashe Kimar kudi ta sirri; bayyana ta zai danganta ƙuri'a da Kimar kudi ta sirri, don haka zaɓe yana tabbatar da rashin kasancewarta a jerin maimakon haka |
| Neman Bayanai Masu zaman kansu (Private Information Retrieval, PIR) | Samun bayanai daga uwar garke yayin da ake ɓoye bayanan da kuka nema |
| Rufaffen bayanai mai haɗawa | Rufaffen bayanai wanda ciphertexts ɗinsa za a iya tarawa ba tare da warware rufin bayanan ba |
| Ƙungiyar multisig mai kula da daidaita aiki | Ƙungiyar mutane 5, inda ake buƙatar 2 su amince, wadda ke ba da izinin tambayoyi da maɓallin zagaye, amma ba za ta iya gani ko sauya ƙuri'u ba |
| Hukumar zaɓe | Validators 10 ko fiye da ke riƙe tare da rababben maɓallin warware rufin bayanai, kuma suke bayyana jimillar ƙarshe kawai |
| Warware rufin bayanai bisa ƙa'idar adadi | Samun sakamako ne kawai idan isassun masu riƙe da rabon maɓalli, a nan kashi biyu bisa uku, suka yi aiki tare |
| Mafi ƙarancin masu shiga | Mafi ƙarancin yawan masu shiga na 1,000,000 ZEC da ake buƙata don a ɗauki ƙuri'ar a matsayin wakiliya |

## Tambayoyin da ake yawan yi

<FaqItem q="Shin kuɗina za su motsa ko a kulle su idan na yi zaɓe?">

A'a. Ana auna cancanta a tubalin bayanan snapshot, don haka ZEC ɗinku na nan yadda yake, kuma za ku iya kashe shi. Zaɓe yana samar da proofs a kan keɓaɓɓiyar chain, ba mu'amalar kudi ta Zcash ba.

</FaqItem>

<FaqItem q="Shin wani zai iya sanin yadda na yi ƙuri'a ko yawan abin da nake riƙe da shi?">

A'a. Ana ɓoye ƙuri'u, kuma jimillar da aka tara kawai ake warwarewa. Ba za a iya danganta ƙuri'arku da ainihin ku ba, kuma ana raba ma'auninku zuwa kaso 16 da ake aikawa a lokuta daban-daban don kare shi ko da kwamitin ya haɗa baki.

</FaqItem>

<FaqItem q="Me ke hana wani yin ƙuri'a sau biyu, ko yin ƙuri'a da kuɗin da ba shi da su?">

Kowace ƙuri'a tana ɗauke da proofs na zero-knowledge da ke tabbatar da cewa tana da goyon bayan ma'aunin kuɗi na snapshot na gaske wanda ba a kashe ba, sannan proof na rashin kasancewa a jerin da ya dogara da PIR yana nuna cewa ba a riga an kashe Kimar kudi ta sirri da ke bayanta ba, ba tare da bayyana wace Kimar kudi ta sirri ce ba.

</FaqItem>

<FaqItem q="Wa ke ƙirga ƙuri'u?">

Ƙungiyar validators da aka rarraba, akalla 10, waɗanda babu ɗayansu da zai iya warware rufin bayanai shi kaɗai. Dole ne kashi biyu bisa uku su yi aiki tare don bayyana jimillar, kuma kowace warwarewar bayanai tana zuwa da proof na jama'a da ke tabbatar da daidaito.

</FaqItem>

<FaqItem q="Shin sakamakon yana ɗaurewa?">

Alama ce ta ra'ayin masu riƙe da kuɗi, wadda aka auna bisa yawan kuɗin da aka saka. Tana taimakawa tsarin tafiyar da mulki na yau da kullum na Zcash maimakon aiwatar da sauyi kai tsaye.

</FaqItem>

<FaqItem q="Zan iya tafiyar da wannan ko tantance shi da kaina?">

I, za ku iya. Valar Group ta wallafa software ɗin voting chain, circuits, tsarin PIR, da manhajar tantance jimillar ƙuri'u domin kowa ya duba su kuma ya tafiyar da su.

</FaqItem>

## Gwada fahimtarku

**Idan an ɓoye kowace ƙuri'a kuma kowane mai zaɓe ba a san ko wane ne ba, ta yaya kowa zai tabbatar cewa jimillar da aka wallafa daidai ce kuma babu wanda ya yi ƙuri'a sau biyu?**

Proofs uku ne ke tabbatar da hakan. Kowace ƙuri'a tana ɗauke da proof na zero-knowledge wanda ke tabbatar da cewa tana da goyon bayan ma'aunin kuɗi na snapshot na gaske, don haka ba a ƙirga ƙuri'un da ba su da tushe. Proof na rashin kasancewa a jerin da ya dogara da PIR yana nuna cewa ba a kashe Kimar kudi ta sirri da ke bayanta ba, yana hana yin ƙuri'a sau biyu ba tare da bayyana Kimar kudi ta sirri ba. Kuma idan validators suka warware jimillar rufaffen bayanai, kowannensu yana wallafa proof na daidaito, don haka kowane full node zai iya tabbatar da cewa an warware lambobin ƙarshe da gaskiya daga ƙuri'un da aka ɓoye.

## Bayanai

- [NU7 Sanarwar Ƙuri'ar Masu Riƙe da Kuɗi (Valar Group da Project Tachyon)](https://forum.zcashcommunity.com/t/nu7-coinholder-vote/56912) - rubutun dandalin da ya fayyace batun ƙuri'ar, tsayin snapshot, da jadawalin
- [The Coinholder Voting Chain: technical design](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925) - bayanin ƙa'idar fasaha da aka gina wannan shafi a kai
- [Valar Group takardun zaɓe mai kariya ta sirri](https://valargroup.gitbook.io/shielded-vote-docs) - jagorar da ake ci gaba da sabuntawa game da voting chain
- [Valar Group lambar zaɓe da tantancewar tsaro (GitHub)](https://github.com/valargroup/vote-sdk) - aiwatarwar buɗaɗɗen tushe da tantancewarta

## Shafuka masu alaƙa

- [Neman Bayanai Masu zaman kansu (Private Information Retrieval)](/zcash-tech/private-information-retrieval) - dabarar proof na rashin kasancewa a jerin da ke hana yin ƙuri'a sau biyu a ɓoye
- [Ironwood](/zcash-tech/ironwood) - pool mai kariya ta sirri wanda ma'auninsa ke ƙayyade nauyin ƙuri'a
- [zk-SNARKs](/zcash-tech/zk-snarks) - tsarin proofs da ke bayan proofs na ma'auni da cancanta
- [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools) - menene ma'aunin kuɗi mai kariya ta sirri, kuma me ya sa yake ɓoye
- [Zcash Bayyani kan Kuɗaɗe da tsarin tafiyar da mulki](/zcash-community/zcash-governance) - yadda wannan alamar ra'ayin jama'a ke shiga cikin tsarin yanke shawara mafi faɗi na Zcash
- [Shielded Labs](/zcash-organizations/shielded-labs) - ɗaya daga cikin mambobi biyar na ƙungiyar multisig mai kula da daidaita aiki
