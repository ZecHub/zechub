<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Project_Tachyon.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Aikin Tachyon

## Taƙaitaccen bayani

- Tachyon tsari ne da aka gabatar domin sake tsara yadda wallet na Zcash ke gano kuɗaɗen sirri da kashe su, da nufin bai wa hanyar sadarwa damar bunƙasa har ta kai ga yawan masu amfani sosai
- A yau, wallet dole ne ya yi ƙoƙarin warware ɓoyayyen bayanan kaso mai yawa na sarkar tubalan domin gano biyan kuɗin da aka aika masa, kuma wannan shi ne babban dalilin da ya sa daidaita wallet mai kariya ta sirri ke ɗaukar lokaci
- Tachyon yana maye gurbin wannan da **daidaitawa ba tare da bayyana bayanan da ake nema ba**, ta yadda wallet zai samo abin da yake buƙata ba tare da bincika komai ba, kuma ba tare da sanar da uwar garke waɗanne sassa yake nema ba
- Haka kuma, yana fitar da bayanan biyan kuɗi daga sarkar tubalan ya saka su cikin buƙatar biyan kuɗin kanta, wanda ke sauƙaƙa ƙa'idar amma yana ɗora ƙarin alhaki a kan wallet
- Shawara ce da aka fara wallafawa a watan Afrilu na 2025. **Ba ta cikin NU7** kuma **ba a fitar da ita ba**, kuma tana buƙatar ƙoƙarin aikin injiniya mai girma kamar sabuntawar Sapling

<br/>

## Waɗanda wannan ya shafa

- Duk wanda ya taɓa kallon wallet mai kariya ta sirri yana daidaitawa ya yi mamakin dalilin da ya sa yake ɗaukar lokaci mai tsawo
- Sabbin masu koyo da ke yawan ganin an ambaci Tachyon tare da NU7 da ƙara ƙarfin sarrafa mu'amaloli na Zcash
- Masu karatu da ke son fara fahimtar ra'ayin kafin nazarin sirrin ƙididdiga

<br/>

## Matsalar da Tachyon ke warwarewa

Zcash yana ɓoye wanda aka yi wa biyan kuɗi. Wannan shi ne ainihin manufarsa, kuma hakan yana haifar da matsala mai wuya: Idan babu wanda zai iya gane wanda aka yi wa biyan kuɗi, ta yaya wallet ɗinku zai gano na ku?

A Bitcoin wannan abu ne mai sauƙi. Ana iya ganin adireshoshi a fili, don haka wallet zai iya tambayar uwar garke …Me aka aika zuwa wannan adireshin?… ya kuma sami amsa. Wallet na Zcash ba zai iya yin wannan tambayar ba, domin yin hakan zai bayyana ainihin abin da rukunin pool mai kariya ta sirri aka tsara ya ɓoye.

Saboda haka Zcash yana yin wani abu dabam. Mai aikawa yana rufe bayanan biyan kuɗin da ɓoyayyen bayanai, sannan ya saka su cikin mu'amalar kuɗin kanta. Daga nan wallet ɗinku yana bi ta mu'amalolin kuɗi a kan chain, yana ƙoƙarin warware kowacce. Kusan dukkan ƙoƙarin ba ya nasara. Ƙalilan da suka yi nasara su ne biyan kuɗin da aka aika muku. Ana kiran wannan **gwajin warware ɓoyayyen bayanai**, kuma hanya ce mai sirri, daidai, amma a hankali.

![Today a Zcash wallet downloads every shielded transaction and tries to decrypt each one, with almost every attempt failing, to find the few payments that belong to it](/content-images/tachyon-scanning-today.svg)

Matsalar ita ce yawan aikin ya dogara da me. Yawan aikin da wallet ɗinku yake yi ya danganta da girman chain, ba yawan biyan kuɗin da kuka karɓa ba. Mutumin da bai taɓa karɓar ko da biyan kuɗi ɗaya ba yana yin kusan aikin da wanda ke karɓar su kullum yake yi. Yayin da Zcash ke girma, wannan yana ƙara tsananta wa kowa. Kamar yadda shawarar ta bayyana, …ba ya iya bunƙasa yadda ya kamata.

<br/>

## Abin da Tachyon ke sauyawa

Tachyon yana kai wa tushen matsalar hari: Yana daina amfani da sarkar tubalan a matsayin hanyar isar da sirrin biyan kuɗi.

Maimakon haka, bayanan da kuke buƙata suna tafiya tare da buƙatar biyan kuɗin kanta, ta wata hanya dabam. Buƙatar biyan kuɗi, URI, ko lambar QR tana ɗauke da bayanin da a da ake ɓoyewa a cikin mu'amalar kuɗin. Sean Bowe ya bayyana wannan a matsayin rungumar **biyan kuɗi ta wata hanya dabam** a karon farko a cikin wata ƙa'idar Zcash mai kariya ta sirri.

Da zarar sarkar ba ta ƙara ɗauke da wannan bayanin ba, wallet ɗinku ba zai ƙara buƙatar bincikenta ba, kuma matsalar gwajin warware ɓoyayyen bayanai ta kau.

Duk da haka, wallet ɗinku har yanzu yana buƙatar sanin halin da chain yake ciki a yanzu domin ya iya aika kuɗi. Wannan shi ne ɓangare na biyu na ƙirar, **daidaitawa ba tare da bayyana bayanan da ake nema ba**: Hanya ce da wallet ke samo takamaiman abubuwan da yake buƙata ba tare da bayyana wa uwar garke waɗanne abubuwa ya nema ba.

![With Tachyon the sender passes payment details to the recipient out of band, and the wallet uses oblivious synchronization to retrieve only the data it needs instead of scanning the whole chain](/content-images/tachyon-oblivious-sync.svg)

<br/>

## Ma'anarsa ga masu amfani da wallet

- **Daidaitawar wallet ba za ta ƙara tsawaita tare da girman chain ba.** Lokacin da wallet ɗinku ke ɗauka kafin ya daidaita zai danganta da ayyukanku, ba girman Zcash ba.
- **Biyan kuɗi zai zama kamar miƙa wa wani takardar kuɗi.** Buƙatar biyan kuɗi tana ɗauke da abin da mai karɓa yake buƙata, don haka hulɗar mai aikawa da mai karɓa za ta fi muhimmanci fiye da yadda take a yau.
- **Wallet zai ɗauki ƙarin alhaki.** Da yake sarkar ba ta ƙara adana kwafin bayanan biyan kuɗinku a ɓoye ba, rasa bayanan wallet ɗinku zai fi zama babbar matsala. Ajiyar bayanai da dawo da su za su zama abubuwan da manhajar wallet dole ta kula da su yadda ya kamata, maimakon su zama wani ɓangare na ƙa'idar.
- **Wasu abubuwan da aka saba da su za su sauya matsayi ko su ɓace.** Tachyon yana fitar da bambance-bambancen maɓalli, maɓallan viewing key, da adireshoshin biyan kuɗi daga ainihin ƙa'idar, ya bar su ga ɓangaren wallet. Wannan na daga cikin sassan shawarar da za su fi kawo canji, kuma ana ci gaba da nazarinsu.

<br/>

## Ƙarin bayani ga masu karatu masu fasaha

An bayyana Tachyon a matsayin sauyi da ya dace da baya ga ƙa'idar Orchard. Ana iya aiwatar da shi ko dai a matsayin sabuntawa ga pool na Orchard da ake da shi, ko kuma a matsayin wani pool mai kariya ta sirri dabam da ake isa gare shi ta hanyar [tsarin daidaita kudin shiga da fita](https://zechub.wiki/zcash-tech/the-turnstile), wato irin hanyar da Zcash ya yi amfani da ita wajen Ironwood. Zaɓin yana shafar yadda za a aiwatar da shi, ba ƙirar ba.

Yana riƙe da abubuwa da dama daga Orchard: Sake bazuwar maɓallan RedPallas, commitment na ƙima mai lissafi a cikin rufaffen bayanai da tabbacin dijital mai ɗaure su, da tsarin maɓalli mai rarrabuwa wanda ke bai wa na'ura damar ba wani ikon samar da proof ba tare da miƙa masa ikon kashe kuɗi ba.

Aikin ƙara ƙarfin sarrafawa ya dogara da **bayanan da ke ɗauke da proof**, wata dabara da bayanai ke tafiya tare da proof na daidaitonsu, ta yadda haɗa su da wasu bayanai masu ɗauke da proof ke samar da wani abu da ke gadon waɗannan proof kuma ya faɗaɗa su. Wannan ne ke ba da damar takaita babban aikin da aka tantance zuwa ƙaramin abu mai saurin dubawa. Halo, wanda ƙungiyar da ke bayan Zcash ta gano, shi ne ya sa amfani da bayanai masu ɗauke da proof ya zama mai yiwuwa.

Zare na uku shi ne **tarin mu'amalolin kuɗi masu kariya ta sirri**, wanda ke sauya yadda ake sanar da sauye-sauyen halin pool mai kariya ta sirri, kuma hakan yana da tasiri ga yadda sa hannun dijital ke aiki.

<br/>

## Matsayin aikin a yanzu

Tachyon **shawara ce, ba fasalin da aka fitar ba**. An wallafa ta a watan Afrilu na 2025, kuma wani rubutu na gaba a watan Mayu na 2025 ya yi bayani kan tasirinta ga yarjejeniyar nodes. An ambace ta a matsayin zaɓi don NU7, sabuntawa na gaba bayan Ironwood, amma abin da aka amince a haɗa cikin NU7 a ranar 17 ga Satumba, 2026 bai haɗa da ita ba: [ZIP 259](https://zips.z.cash/zip-0259) ya lissafa abubuwan da NU7 ke aiwatarwa, kuma sanarwar [forum announcement](https://forum.zcashcommunity.com/t/nu7-timeline/57655) ta ce ba za a ƙara sabon tsarin mu'amalar kuɗi a cikinsa ba. Ba a saita ranar kunna Tachyon ba.

Mawallafin ya bayyana cewa wannan tsari ne da za a iya aiwatarwa, ba binciken zato ba, amma yana buƙatar ƙoƙarin aikin injiniya kwatankwacin Sapling, tare da barin wasu tambayoyi masu wuya da gangan domin a warware su nan gaba.

Ana iya ganin aikin da ya danganci wannan tuni. [Zakura](https://zechub.wiki/zcash-tech/zakura-node), full node da aka fitar a watan Yuli na 2026, haɗin gwiwa ne tsakanin Aikin Tachyon da Valar Group, kuma yana nuna wasu daga cikin waɗannan sauye-sauyen matakin hanyar sadarwa. Binciken [Private information retrieval](https://zechub.wiki/zcash-tech/private-information-retrieval) yana neman warware wannan matsalar binciken ta wata fuska dabam.

<br/>

## Fahimta marar kyau da aka saba yi

- **Tachyon bai fara aiki ba.** Babu wallet da yake amfani da shi a yau, kuma babu sabuntawa da ta kunna shi.
- **Tachyon ba iri ɗaya ba ne da Ironwood.** An kunna Ironwood a watan Yuli na 2026, kuma ya shafi pool na Orchard da tsarin daidaita kudin shiga da fita. Tachyon shawara ce dabam da aka gabatar daga baya game da ƙara ƙarfin sarrafawa.
- **Tachyon ba ya rage sirrin kudi.** Manufar ita ce a kiyaye rashin iya bambance mu'amalolin kuɗi a littafin bayanai tare da cire tsadar da ke hana bunƙasa, ba musanya sirrin kudi da sauri ba.
- **Tabbatar da zk-SNARK ba shi ne ya taɓa hana sauri ba.** Shawarar ta bayyana a sarari cewa jinkirin yana cikin yadda wallet ke gano halin da ake ciki da daidaita shi, ba tsadar duba proof ba.
- **Tachyon ba ya cikin NU7.** An taɓa ambatonsa a matsayin zaɓi, amma abin da aka amince a watan Satumba na 2026 ya ƙunshi tubalan bayanai na daƙiƙa 25, sake amfani da kuɗin sarrafa mu'amalar da kuma kawo ƙarshen mu'amalolin kuɗi na sigar 4, ba tare da sabon tsarin mu'amalar kuɗi ba ([ZIP 259](https://zips.z.cash/zip-0259)).

<br/>

## Ƙamus

| Kalma | Ma'ana |
|---|---|
| Trial decryption | Ƙoƙarin warware mu'amalolin kuɗi ɗaya bayan ɗaya domin gano waɗanda aka yi muku |
| In-band secret distribution | Saka sirrin biyan kuɗi cikin mu'amalar kuɗi a sarkar tubalan, kamar yadda Zcash yake yi a yau |
| Out-of-band payment | Isar da bayanan biyan kuɗi kai tsaye tsakanin mai aikawa da mai karɓa maimakon ta cikin chain |
| Oblivious synchronization | Samo bayanan chain da wallet yake buƙata ba tare da bayyana waɗanne bayanai aka nema ba |
| Proof-carrying data (PCD) | Bayanai da ke tafiya tare da proof na daidaitonsu, ta yadda za a iya haɗa proof ɗin a takaita su |
| Shielded transaction aggregate | Hanyar Tachyon ta haɗa sauye-sauyen halin pool mai kariya ta sirri, tana sauya yadda ake sanar da su da yadda ake sanya musu tabbacin dijital |
| ledger indistinguishability | Siffar da ke sa ba za a iya bambance mu'amalolin kuɗi masu kariya ta sirri da juna ba |

<br/>

## Tambayoyin da ake yawan yi

**Shin wannan zai sa wallet ɗina ya daidaita da sauri?** Wannan ita ce manufar. Lokacin daidaitawa zai bi ayyukanku maimakon girman chain. Ba a fitar da komai ba tukuna, saboda haka babu wani adadi da aka auna da za a bayar tukuna.

**Akwai abin da ya kamata in yi yanzu?** A'a. Tachyon shawara ce. Idan aka amince da ita, za a kawo ta ta hanyar sabunta dokokin hanyar sadarwa tare da sanarwa kamar yadda aka saba.

**Shin cire maɓallan viewing key yana nufin ba zan iya ba wa wasu damar karantawa ba?** Shawarar tana fitar da wannan damar daga ainihin ƙa'idar zuwa ɓangaren wallet. Yadda hakan zai kasance a aikace na daga cikin tambayoyin da ba a warware ba.

**Shin kuɗina yana cikin haɗari idan aka fitar da Tachyon?** Za a aiwatar da sabuntawar ko ta hanyar Orchard ko kuma tsarin daidaita kudin shiga da fita, kuma an tsara duka biyun yadda ƙima za ta motsa bisa ƙa'idojin lissafin jama'a. Shafin Ironwood ya yi bayani kan yadda tsarin daidaita kudin shiga da fita yake aiki.

<br/>

## Shafuka masu alaƙa

- [Samo Bayanai Ba Tare da Bayyana Su Ba](https://zechub.wiki/zcash-tech/private-information-retrieval) - wata hanya dabam ta magance matsalar binciken wallet iri ɗaya
- [Zakura Node](https://zechub.wiki/zcash-tech/zakura-node) - node da aka gina wani ɓangare da ƙoƙarin aikin injiniya na Tachyon
- [Ironwood](https://zechub.wiki/zcash-tech/ironwood) - sabuntawar da aka kunna a watan Yuli na 2026, wadda ake yawan rikita ta da Tachyon
- [Tsarin daidaita kudin shiga da fita](https://zechub.wiki/zcash-tech/the-turnstile) - hanyar da Tachyon zai iya amfani da ita idan aka fitar da shi a matsayin pool nasa
- [Tsaron Bayan Kwamfutocin Quantum](https://zechub.wiki/zcash-tech/post-quantum-security) - yadda Tachyon yake tare da aikin ƙa'idojin nan gaba
- [Yadda Aka Tsara Zcash](https://zechub.wiki/start-here/how-zcash-is-organized) - waɗanda ke gudanar da wannan aiki da yadda sassan al'umma suke haɗuwa

<br/>

## Bayanai

- [Tachyon: Ƙara ƙarfin sarrafa Zcash ta hanyar daidaitawa ba tare da bayyana bayanan da ake nema ba](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) - Sean Bowe, 2 ga Afrilu, 2025, shawarar asali
- [Aikin Tachyaction daga Nesa](https://seanbowe.com/blog/tachyaction-at-a-distance/) - Sean Bowe, 15 ga Mayu, 2025, tasiri ga yarjejeniyar nodes da ƙa'ida, an rubuta shi domin masu habbaka manhaja na ƙa'idoji
- Shafin [Sean Bowe](https://seanbowe.com/blog/) - inda ake wallafa jerin rubuce-rubucen Tachyon
- [tachyon.z.cash](https://tachyon.z.cash/) - shafin aikin
