<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Project_Tachyon.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Aikin Tachyon

<FaqGlance items='[{"label":"Status","text":"Proposal in development. Not activated, and not part of NU7 (active since Nov 6, 2026)"},{"label":"Author","text":"Sean Bowe, first published April 2, 2025","href":"https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/"},{"label":"Goal","text":"Wallet sync that follows your activity, not the size of the chain"},{"label":"Long-term target","text":"More than 50,000 private payments per second"}]' />

## A takaice

- A yau, wallet mai kariya ta sirri (shielded) dole ne ta yi ƙoƙarin warware ɓoyayyen bayanai daga babban ɓangare na sarkar tubalan domin nemo mu'amalar kudinta. Wannan shi ne babban dalilin da ya sa daidaita wallet mai kariya ta sirri ke tafiya a hankali.
- Tachyon yana maye gurbin wannan da **daidaitawa ba tare da bayyana bayanai ba** (oblivious synchronization): wallet tana ɗauko abin da take buƙata ba tare da bincika komai ba kuma ba tare da gaya wa uwar garken waɗanne sassa take so ba.
- Haka kuma, yana fitar da bayanan biyan kudi daga sarkar tubalan ya saka su cikin buƙatar biyan kudi da kanta, wanda ke sauƙaƙa ƙa'idar aiki kuma ya ɗora wa wallet ƙarin nauyi.
- Wannan shawara ce, ba wani fasali da aka riga aka fitar ba, kuma tana buƙatar aikin injiniya mai girman wanda aka yi don sabunta dokokin Zcash (network upgrade) na Sapling.

## Matsalar da Tachyon ke magancewa

Zcash yana ɓoye wanda aka yi wa biyan kudi. Wannan shi ne ainihin manufarsa, amma yana jawo wata matsala mai ɗan wahala: idan babu wanda zai iya gane wanda biyan kudi ya shafa, ta yaya wallet ɗinku za ta nemo naku?

A Bitcoin wannan abu ne mai sauƙi. Ana iya ganin adireshoshin karbar kudi a fili, don haka wallet za ta iya tambayar uwar garke …menene aka aika zuwa wannan adireshi?… ta kuma samu amsa. Wallet mai kariya ta sirri ta Zcash ba za ta iya yin wannan tambayar ba, domin yin hakan zai bayyana ainihin abin da rukunin masu kariya ta sirri ke nufin ɓoyewa.

Saboda haka, Zcash yana yin wani abu dabam. Mai aikawa yana ɓoye bayanan biyan kudi ta hanyar rufaffen bayanai, sannan ya saka su cikin mu'amalar kudin da kanta. Daga nan wallet ɗinku tana bin mu'amalolin kudin da ke kan chain tana ƙoƙarin warware kowannensu. Kusan duk ƙoƙarin bai yi nasara ba, kuma waɗanda suka yi nasara su ne biyan kuɗinku. Ana kiran wannan **gwada warware ɓoyayyen bayanai** (trial decryption). Yana kiyaye sirrin kudi kuma daidai yake, amma yana tafiya a hankali.

![Today a Zcash wallet downloads every shielded transaction and tries to decrypt each one, with almost every attempt failing, to find the few payments that belong to it](/content-images/tachyon-scanning-today.svg)

Matsalar ita ce abin da aikin ke dogara da shi. Yawan aikin da wallet ɗinku ke yi yana dogara ne da girman chain, ba yawan biyan kuɗin da kuka karɓa ba. Mutumin da bai taɓa karɓar biyan kudi ba yana yin kusan irin aikin da wanda ke karɓarsu kullum yake yi. Yayin da Zcash ke ƙaruwa, lamarin yana ƙara taɓa kowa. Kamar yadda shawarar ta bayyana, …ba ya iya faɗaɗuwa yadda ya kamata kwata-kwata.…

## Abin da Tachyon ke sauyawa

Tachyon yana tunkarar matsalar daga tushe: yana daina amfani da sarkar tubalan a matsayin hanyar isar da sirrin biyan kudi.

A maimakon haka, bayanan da kuke buƙata suna zuwa tare da buƙatar biyan kudi da kanta, ta wata hanya dabam. Buƙatar biyan kudi, URI ko QR code na ɗauke da bayanin da a da ake ɓoyewa a cikin mu'amalar kudin. Sean Bowe ya bayyana wannan a matsayin karɓar **biyan kuɗi ta wata hanya dabam** (out-of-band payments) a karon farko a cikin ƙa'idar kariya ta sirri ta Zcash. Da zarar chain ya daina ɗauke da wannan bayanin, wallet ɗinku ba ta da dalilin bincika shi, kuma matsalar gwada warware ɓoyayyen bayanai ta kau.

Har yanzu wallet ɗinku tana buƙatar sanin halin da chain yake ciki a yanzu domin yin kashe kuɗi. Wannan shi ne ɓangare na biyu na tsarin, **daidaitawa ba tare da bayyana bayanai ba**: hanya ce da wallet za ta ɗauko takamaiman abubuwan da take buƙata ba tare da bayyana wa uwar garke waɗanne abubuwa ta nema ba.

![With Tachyon the sender passes payment details to the recipient out of band, and the wallet uses oblivious synchronization to retrieve only the data it needs instead of scanning the whole chain](/content-images/tachyon-oblivious-sync.svg)

## Ma'anar hakan ga mai amfani da wallet

- **Daidaitawa ba zai ƙara tsawo tare da chain ba.** Lokacin da wallet ɗinku ke ɗauka wajen sabunta bayananta zai dogara da ayyukanku, ba girman Zcash ba.
- **Biyan kuɗi zai yi kama da miƙa wa wani takardar biyan kuɗi.** Buƙatar biyan kudi tana ɗauke da abin da mai karɓa ke buƙata, don haka mu'amala tsakanin mai aikawa da mai karɓa za ta fi muhimmanci fiye da yadda take a yau.
- **Wallet za su ɗauki ƙarin nauyi.** Tun da chain ba zai ƙara riƙe kwafin bayanan biyan kuɗinku da aka ɓoye ba, rasa bayanan wallet ɗinku zai fi zama babban al'amari. Ajiya ta madadin da dawo da bayanai za su daina zama fasalin ƙa'idar aiki, su koma abubuwan da manhajar wallet dole ta aiwatar da su yadda ya kamata.
- **Wasu sanannun sassa za su sauya matsayinsu.** Tachyon yana cire rarraba maɓallai, viewing keys da adireshoshin karbar kudi daga ainihin ƙa'idar aiki ya bar su ga ɓangaren wallet. Wannan na daga cikin muhimman sassan shawarar, kuma har yanzu ana ci gaba da tattauna shi.

## Abubuwan da suka faru tun bayan gabatar da shawarar

| Kwanan wata | Abu |
|---|---|
| 2 ga Afrilu, 2025 | Sean Bowe ya wallafa shawarar, [Tachyon: Faɗaɗa Zcash ta amfani da daidaitawa ba tare da bayyana bayanai ba](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| 15 ga Mayu, 2025 | Rubutun da ya biyo baya, [Tachyaction a Nesa](https://seanbowe.com/blog/tachyaction-at-a-distance/), ya yi bayani dalla-dalla kan tasirin yarjejeniyar nodes da ƙa'idar aiki |
| Yuli 2026 | An fitar da [Zakura](/zcash-tech/zakura-node), wani full node da ƙungiyar Tachyon da Valar Group suka gina tare |
| 17 ga Satumba, 2026 | Abin da aka amince zai ƙunsa a cikin NU7 bai haɗa da Tachyon ba ([ZIP 259](https://zips.z.cash/zip-0259)) |
| 28 ga Satumba, 2026 | An fitar da Udon, wani ɓangaren da aka fara ƙerawa don Tachyon, a cikin Zakura Common, wani ɗakin karatu na rufaffen bayanai da ake rabawa ([CoinDesk](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan)) |
| 6 ga Nuwamba, 2026 | NU7 ya fara aiki a tubalin bayanai na 3,543,405, tare da tubalan bayanai masu wa'adin daƙiƙa 25, ba tare da sabon tsarin mu'amalar kudi ba ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)) |

Rahoton CoinDesk game da fitar da Udon ya yi taka-tsantsan wajen bayyana iyakokinsa: ya ce Udon ba ya nuna saurin Tachyon, kuma sabuntawar har yanzu tana buƙatar ƙarin haɓakawa da bitar tsaro kafin a yi la'akari da kunna ta. Rahoton ya kuma bayyana burin dogon zango da Sean Bowe da Dev Ojha suka tsara, wanda shi ne fiye da biyan kuɗi masu zaman kansu 50,000 a cikin daƙiƙa guda.

A cewar taƙaitaccen bayani daga BigGo Finance kan kalaman Bowe da Ojha, wata majiya ta biyu, shirin yana da ɓangarori uku: proofs masu maimaituwa domin node ya bincika proof guda ɗaya a kowane tubalin bayanai maimakon proof guda ɗaya ga kowace mu'amalar kudi mai kariya ta sirri, matse saitin alamomin hana sake kudi, da kuma neman bayanai a keɓe domin wallet su nemo biyan kuɗinsu ba tare da bayyana waɗanne ne ba. Ku ɗauki wannan a matsayin bayanin manufar shirin, ba ƙayyadadden tsarin fasaha ba.

## Ƙarin bayani ga masu karatu masu fasaha

An bayyana Tachyon a matsayin sauyi mai dacewa da sigogin baya ga ƙa'idar aiki ta Orchard. Ana iya aiwatar da shi ko dai a matsayin sabuntawa ga pool mai kariya ta sirri na yanzu na Orchard, ko kuma a matsayin wani pool mai kariya ta sirri dabam da ake isa gare shi ta hanyar [tsarin daidaita kudin shiga da fita](/zcash-tech/the-turnstile), irin tsarin da Zcash ya yi amfani da shi don Ironwood. Zaɓin yana shafar yadda za a aiwatar da shi, ba tsarin kansa ba.

Yana riƙe da abubuwa da dama daga Orchard: sake bazuwar maɓallan RedPallas, commitment na ƙima mai bin ƙa'idar homomorphic da tabbacin dijital mai ɗaurewa, da tsarin maɓallan da aka raba wanda ke ba na'ura damar ba da izinin samar da proofs ba tare da miƙa ikon kashe kuɗi ba.

Aikin faɗaɗa yana dogara da **bayanai masu ɗauke da proof** (proof-carrying data), wata dabara da bayanai ke tafiya tare da proof na ingancinsu, ta yadda haɗa su da wasu bayanai masu ɗauke da proofs ke samar da wani abu da ke gadon waɗannan proofs tare da ƙara musu. Wannan ne ke ba da damar matse babban aikin da aka tantance zuwa ƙaramin abu mai saurin bincikawa. Halo, wanda ƙungiyar da ta ƙirƙiri Zcash ta gano, shi ne ya sa bayanai masu ɗauke da proofs suka zama masu amfani sosai har za a iya gina wani abu a kansu.

Zare na uku shi ne **tarin mu'amalolin kudi masu kariya ta sirri**, wanda ke sauya yadda ake sanar da canje-canjen yanayin bayanai masu kariya ta sirri, kuma yana da tasiri ga yadda sa hannu ke aiki.

## Matsayin aikin a yanzu

Tachyon **shawara ce, ba fasalin da aka riga aka fitar ba**. An ambace shi a matsayin ɗan takarar NU7, amma NU7 yanzu yana aiki kuma ya ƙunshi wasu abubuwa dabam: tubalan bayanai masu wa'adin daƙiƙa 25, sabon rabon kudin sarrafa mu'amalar, da kawo ƙarshen mu'amalolin kudi na sigar 4. Ba a saita ranar fara aiki ga Tachyon ba, kuma marubucin shawarar ya bayyana ta a matsayin shiri da za a iya aiwatarwa wanda ke buƙatar aikin injiniya mai kama da na Sapling, tare da barin wasu tambayoyi masu wahala da gangan domin a warware su daga baya.

Ana iya ganin wasu ayyukan da ke da alaƙa da wannan. [Zakura](/zcash-tech/zakura-node) yana nuna wasu sauye-sauyen matakin hanyar sadarwa, kuma binciken [neman bayanai a keɓe](/zcash-tech/private-information-retrieval) yana ƙoƙarin magance wannan matsalar cunkoson bincike ta wata hanya dabam.

## Fahimtar da ba daidai ba da aka saba yi

- **Tachyon bai fara aiki ba.** Babu wallet da ke amfani da shi a yau, kuma babu sabuntawa da ta kunna shi.
- **Tachyon ba ya cikin NU7.** An kunna NU7 a ranar 6 ga Nuwamba, 2026 ba tare da shi ba. Ya ƙunshi gajerun tubalan bayanai, sake amfani da kudin sarrafa mu'amalar da kawo ƙarshen mu'amalolin kudi na sigar 4.
- **Tachyon ba ɗaya yake da Ironwood ba.** An kunna Ironwood a Yuli 2026, kuma ya shafi pool na Orchard da tsarin daidaita kudin shiga da fita. Tachyon wata shawara ce dabam da aka gabatar daga baya game da faɗaɗawa.
- **Tachyon ba rage sirrin kudi ba ne.** Manufar ita ce a ci gaba da ɓoye bambancin bayanan ledger yayin kawar da kuɗin faɗaɗawa, ba musanya sirrin kudi da sauri ba.
- **Tabbatar da zk-SNARK ba ta taɓa zama abin da ke kawo cikas ba.** Shawarar ta fayyace cewa jinkirin yana faruwa ne a yadda wallet ke gano yanayin bayanai da daidaita shi, ba a kuɗin binciken proofs ba.
- **Udon ba Tachyon ba ne.** Ɗaya ne daga cikin sassan da aka gina don Tachyon kuma aka fitar da wuri a cikin manhajar da ake rabawa. Ba ya kunna komai a hanyar sadarwa.

## Ƙamus

| Kalma | Ma'ana |
|---|---|
| Gwada warware ɓoyayyen bayanai | Ƙoƙarin warware mu'amalolin kudi ɗaya bayan ɗaya domin nemo waɗanda aka aika zuwa gare ku |
| Rarraba sirri ta cikin mu'amala | Saka sirrin biyan kudi cikin mu'amalar kudin da ke kan blockchain, kamar yadda Zcash yake yi a yau |
| Biyan kudi ta wata hanya dabam | Isar da bayanan biyan kudi kai tsaye tsakanin mai aikawa da mai karɓa maimakon ta chain |
| Daidaitawa ba tare da bayyana bayanai ba | Ɗauko bayanan chain da wallet ke buƙata ba tare da bayyana waɗanne bayanai aka nema ba |
| Bayanai masu ɗauke da proof (PCD) | Bayanai da ke tafiya tare da proof na ingancinsu, ta yadda za a iya haɗa proofs a matse su |
| Tarin mu'amalolin kudi masu kariya ta sirri | Hanyar da Tachyon ke haɗa canje-canjen yanayin bayanai masu kariya ta sirri, wadda ke sauya yadda ake sanar da su da sanya musu hannu |
| Rashin iya bambance Ledger | Siffar da ke nuna cewa ba za a iya bambance mu'amalolin kudi masu kariya ta sirri da juna ba |

## Tambayoyin da ake yawan yi

<FaqItem q="Shin wannan zai sa wallet ɗina ta daidaita bayananta da sauri?">
Wannan ita ce manufar. Lokacin daidaitawa zai dogara da ayyukanku maimakon girman chain. Ba a fitar da komai ba tukuna, don haka babu adadin da aka auna da za a iya ambata.
</FaqItem>

<FaqItem q="Shin akwai abin da ya kamata in yi yanzu?">
A'a. Tachyon shawara ce. Idan aka amince da ita, za ta zo ta hanyar sabunta dokokin hanyar sadarwa tare da sanarwar da aka saba bayarwa.
</FaqItem>

<FaqItem q="Shin cire viewing keys yana nufin rasa damar bai wa wani damar karantawa?">
Shawarar tana fitar da wannan damar daga ainihin ƙa'idar aiki ta mayar da ita cikin ɓangaren wallet. Yadda wannan zai kasance a aikace na daga cikin tambayoyin da ba a warware ba tukuna.
</FaqItem>

<FaqItem q="Shin kuɗina suna cikin haɗari idan aka fitar da Tachyon?">
Za a aiwatar da shi ta hanyar sabuntawa ga Orchard ko kuma ta hanyar tsarin daidaita kudin shiga da fita, waɗanda aka tsara su ta yadda ƙima za ta motsa bisa ƙa'idojin lissafin kuɗi na jama'a. Shafin [Ironwood](/zcash-tech/ironwood) ya bayyana yadda ake amfani da tsarin daidaita kudin shiga da fita.
</FaqItem>

## Shafuka masu alaƙa

- [Neman Bayanai a Keɓe](/zcash-tech/private-information-retrieval) - wata hanya dabam ta magance matsalar cunkoson binciken wallet ɗin
- [Zakura Node](/zcash-tech/zakura-node) - wani node da ƙungiyar Tachyon da Valar Group suka gina tare
- [Ironwood](/zcash-tech/ironwood) - sabuntawar da aka kunna a Yuli 2026, wadda ake yawan rikita ta da Tachyon
- [Tsarin daidaita kudin shiga da fita](/zcash-tech/the-turnstile) - tsarin da Tachyon zai iya amfani da shi idan aka tura shi a matsayin pool na kansa
- [Tsaron bayan zaman quantum](/zcash-tech/post-quantum-security) - aikin ƙa'idar aiki na dogon zango
- [Yadda Aka Tsara Zcash](/start-here/how-zcash-is-organized) - waɗanda ke gudanar da wannan aiki da yadda abubuwan da ke cikin al'ummar ke haɗuwa

## Albarkatu

- [Tachyon: Faɗaɗa Zcash ta amfani da daidaitawa ba tare da bayyana bayanai ba](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) - Sean Bowe, 2 ga Afrilu, 2025, ainihin shawarar
- [Tachyaction a Nesa](https://seanbowe.com/blog/tachyaction-at-a-distance/) - Sean Bowe, 15 ga Mayu, 2025, tasirin yarjejeniyar nodes da ƙa'idar aiki
- [Bulogin Sean Bowe](https://seanbowe.com/blog/) - inda ake wallafa jerin rubuce-rubucen Tachyon
- [tachyon.z.cash](https://tachyon.z.cash/) - shafin aikin
- [CoinDesk, 29 ga Satumba, 2026](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan) - an fitar da Udon a cikin Zakura Common
- [CoinDesk, 6 ga Nuwamba, 2026](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments) - NU7 ya fara aiki
