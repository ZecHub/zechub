<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Crosslink Protocol

## A taƙaice

* Tsarin Crosslink wata shawarar ƙira ce don matakin haɗin Proof-of-Work/Proof-of-Stake (PoW/PoS) na Zcash. Yana haɗa PoW da tsarin Byzantine Fault Tolerance (BFT), yana tabbatar da kammalawar yarjejeniya muddin ko dai PoW ko PoS yana da tsaro.
* PoS mai haɗaka yana gabatar da notaries waɗanda ke tantance tubalan bayanai bisa ga ZEC da aka kulle domin samun lada — da farko a tsaye, daga baya kuma a zaɓe su bisa ga ZEC da aka kulle domin samun lada.
* Manufar Crosslink ita ce samar da littattafan bayanai guda biyu: **littafin bayanai da aka kammala (LOG_fin)** don kariya daga komawa baya, da **littafin bayanai mai ƙarancin jinkiri (LOG_ba)** wanda ke tsawaita shi da tubalan bayanai *L* ko ƙasa da haka.
* **Yanayin Tsaro** yana aiki idan littafin bayanai da aka kammala ya koma baya da tubalan bayanai sama da *L*: PoW yana ci gaba, amma ana dakatar da harkokin kuɗi har sai an warware matsalar.
* Da shigewar lokaci, masu tantancewa na PoS za su karɓi kaso mai ƙaruwa na lada, wanda zai rage kuɗin shigar masu hakar ma'adinan crypto na PoW; tsarin yana gabatar da sauye-sauye a hankali.
* Shielded Labs ne ke haɓaka tsarin, tare da taswirar hanya don haɗa Crosslink 2* cikin manhajar abokin ciniki ta Zcash ta Zebra.
* Crosslink ba ya aiki a babban network na Zcash. Yana gudana a kan Shielded Labs' Feature Net, wani network na gwaji da kowa zai iya shiga. Duba “Inda Crosslink ya tsaya” a ƙasa.

## Bayani na Asali

### Gabatarwa: PoS mai haɗaka na Zcash da tsarin Crosslink

Tsarin Crosslink wani gagarumin ci gaba ne a juyin halittar Zcash, yana jagorantar sa zuwa tsarin **Proof-of-Stake (PoS) mai haɗaka** da **Proof-of-Work (PoW)**. Ko da yake PoW na gargajiya abin dogaro ne wajen tabbatar da tsaron network, ana sukar sa saboda yawan amfani da makamashi da haɗarin mayar da iko wuri guda da hakar ma'adinan masana'antu ke haifarwa. Crosslink yana gabatar da tsarin haɗaka wanda ke haɗa tabbataccen ƙarfi na PoW da inganci da fa'idodin tsarin tafiyar da mulki na PoS.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

Wannan sauyi ya yi daidai da sauye-sauyen duniya a fannin ƙirƙirar blockchain, inda ayyuka ke karkata zuwa hanyoyin da suka dace da muhalli kuma ke rarraba iko. Tsarin yarjejeniya mai fuska biyu na Crosslinks yana tabbatar da cewa Zcash yana kiyaye ƙaƙƙarfan tabbacin sirrin bayanan sirri, yayin da yake sauyawa don fuskantar ƙalubalen zamani.

Hanyar Proof-of-Stake (PoS) mai haɗaka tana haɗa Proof-of-Work (PoW) na gargajiya da PoS, da nufin magance rauni kamar hare-haren 51% yayin da take kiyaye rarraba iko da rage amfani da makamashi. PoS mai haɗaka yana gabatar da notaries waɗanda ke tantance tubalan bayanai bisa ga ZEC da aka kulle domin samun lada. An tsara wannan tsari don inganta tsaron chain da tantance wuraren dubawa, tare da samar da madadin da ya fi ƙarfin tsarin PoW zalla.

### Me ya sa PoS/PoW mai haɗaka ya zama gwaji na farko?

* Yana kawo ci gaba zuwa PoS zalla.
* Yana ba da damar amfani da hakar kudaden dijital da kulle kudin crypto domin samun lada a lokaci guda, tare da haɗin gwiwar tsarin muhalli.
* Yana rage yiwuwar matsalolin tsaro a tsarin PoS har sai kaso mai yawa na masu tantancewa sun kulle kuɗi, kuma an samu ƙarin amincewa.
* Ethereum ya riga ya nuna cewa wannan tsarin na gama-gari yana aiki a aikace.

### Menene Crosslink?

Tsarin Crosslink wata shawarar ƙira ce don matakin haɗin Proof-of-Work/Proof-of-Stake (PoW/PoS) na Zcash. Yana haɗa PoW da tsarin Byzantine Fault Tolerance (BFT), yana tabbatar da kammalawar yarjejeniya muddin ko dai PoW ko PoS yana da tsaro. Ƙirar tana da niyyar ƙarfafa tsaron network da rarraba iko ta hanyar haɗa tantancewa bisa kuɗin da aka kulle, tare da ci gaba da sa masu hakar ma'adinan crypto cikin aiki. Wani muhimmin fasalin shawarar, mai suna Crosslink 2, yana sauƙaƙa tsarin ta hanyar haɗa masu gabatar da shawarwarin BFT da masu hakar ma'adinan crypto. Wannan hanya mai sauƙi tana rage sauye-sauyen tsarin kuma tana ba da damar amfani da wani tsarin BFT na “dummy”, wanda ke sauƙaƙa ƙirƙirar samfurin gwaji da fitar da shi, tare da kiyaye ƙaƙƙarfan matakan tsaro.

Shirin aiwatarwa ya haɗa da taswirar hanya mai ƙiyasin kuɗin aikin injiniya don haɗa Crosslink 2* cikin manhajar abokin ciniki ta Zcash ta Zebra. Wannan aiwatarwa a matakai yana mai da hankali kan daidaita abubuwan da ke ƙarfafa masu ruwa da tsaki, rage katsewa, da yin daidai da manufofin Zcash game da ƙara ƙarfin sarrafawa, sauƙin amfani da rarraba iko. Ƙarin amincewa da ƙaƙƙarfan halayen tsaro na tsarin yana ƙara tabbatar da yiwuwar zama muhimmin mataki a juyin halittar Zcash. Ta hanyar magance ingancin makamashi da inganta hanyoyin yarjejeniya, Crosslink yana samar da mafita mai hangen nesa ga ƙalubalen blockchain da ke sauyawa. Don ƙarin bayani, duba ma'ajiyar [GitHub](https://github.com/ShieldedLabs/zebra-crosslink) da [Zcash Dandalin Al'ummar](https://forum.zcashcommunity.com).

### Manufofi da Burikan Crosslink

An tsara Tsarin Crosslink don cimma wasu muhimman manufofi na dabaru da ke da muhimmanci ga makomar Zcash:

1. **Rarraba iko**:
   * Ta hanyar haɗa PoS, Zcash yana rage dogaro da na'urorin PoW na musamman (ASICs), waɗanda galibi ke tattara ikon hakar ma'adinan crypto a hannun wasu manyan masu gudanarwa.
   * PoS yana ba da damar shiga ga jama'a da yawa, inda masu riƙe da kuɗi ke kulle kadarorinsu domin tsare network, don tabbatar da yarjejeniya mai rarraba iko sosai.
   * Ta hanyar gabatar da tantancewa bisa kuɗin da aka kulle, tsarin yana tabbatar da cewa masu ruwa da tsaki na tattalin arziki suna taka rawa kai tsaye a yarjejeniya, yana rage dogaro ga hakar ma'adinan crypto kaɗai.
2. **Ingantaccen tsarin tafiyar da mulki**:
   * Masu riƙe da kuɗi suna samun haƙƙin kaɗa ƙuri'a ta hanyar kulle kuɗi, wanda ke ba su damar tasiri ga shawarwari game da sabunta dokokin network, rabon kuɗaɗe da muhimman abubuwan da tsarin muhalli zai mayar da hankali a kansu. Wannan tsarin dimokuraɗiyya yana daidaita juyin halittar tsarin da muradun al'umma.
3. **Ingancin makamashi**:
   * Sauyawa zuwa PoS a wani ɓangare yana rage buƙatar makamashi sosai, yana daidaita Zcash da shirye-shiryen dorewar duniya. PoS ba ya cin albarkatu sosai idan aka kwatanta da PoW mai nauyin lissafi. Tsarin haɗaka na da niyyar rage amfani da makamashi idan aka kwatanta da tsarin PoW kaɗai, tare da kiyaye babban matakin tsaro.
4. **Tsaron tattalin arziki da dorewa**:
   * Haɗa PoW da PoS yana bambanta abubuwan ƙarfafa masu shiga network, yana tabbatar da ƙaƙƙarfan tsaro ba tare da dogaro fiye da kima ga hanya guda ba.
   * Kulle kuɗi kuma yana samar da tsarin lada mai iya hasashe ga masu shiga, wanda ke zama abin jan hankali ga masu zuba jari na dogon lokaci.
5. **Ƙarin tsaro**: Crosslink yana da niyyar ƙara juriyar network ga hare-haren sake tsara chain ta hanyar haɗa PoS da PoW.

## Misali / Kwatanci

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Ku yi tunanin wani kamfanin isar da kaya da ke bayar da takardu iri biyu don isar da kaya guda. Na farko shi ne hoton bin diddigi: yana bayyana da sauri, yana nuna inda kayan suke da alama, kuma ana iya gyara shi lokaci-lokaci. Na biyu kuma shi ne takardar karɓar kaya mai sa hannu: tana zuwa daga baya, amma da zarar ta bayyana babu wanda ke musanta ta.

Littafin bayanai mai ƙarancin jinkiri shi ne hoton bin diddigi, littafin bayanai da aka kammala kuma shi ne takardar karɓar kaya mai sa hannu. Dukansu suna bayyana jerin abubuwan da suka faru a chain guda; bambancinsu shi ne saurin bayyana su da kuma ƙarfin tabbacin da suke da shi.

Yanayin Tsaro shi ne abin da rumbun kaya ke yi idan takardun karɓar kaya masu sa hannu sun daina zuwa, alhali kuwa hotunan bin diddigi suna ci gaba da taruwa. Har yanzu ana jigilar kaya a cikin ginin — amma ofishin yana dakatar da biyan kuɗi bisa hotunan bin diddigi kaɗai har sai an samu sa hannun da ya dace.

## Cikakken Bayani

### Manufofin Tsaro da Aiki na Crosslink

Tsarin Crosslink yana da niyyar samar da nau'ikan littattafan bayanai guda biyu don Zcash: **littafin bayanai da aka kammala (LOG_fin)** da **littafin bayanai mai ƙarancin jinkiri (LOG_ba)**. Littafin bayanai da aka kammala yana tabbatar da kariya daga komawa baya bisa zato mai ma'ana game da ko dai tsarin Byzantine Fault Tolerance (BFT) ko tsarin blockchain (BC). An tsara shi don ci gaba da aiki cikin tsaro ko da network ya rabu, tare da jinkiri da ya ɗan fi ninki biyu na blockchain na Zcash na yanzu idan ana tabbatar da tubalan bayanai iri ɗaya.

Littafin bayanai mai ƙarancin jinkiri yana tsawaita littafin bayanai da aka kammala da tubalan bayanai *L* ko ƙasa da haka. Yana tabbatar da kariya daga komawa baya bisa tsarin blockchain kaɗai, kuma yana kiyaye aiki da tsaro a matakin da bai gaza na tsarin Zcash na yanzu ba. A cikin sauƙaƙƙiyar ƙirar Crosslink 2*, littafin bayanai mai ƙarancin jinkiri yana sauƙaƙa haɓakawa da karɓuwa ta hanyar aiki a matsayin chain na PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

### Samuwa Mai Iyaka da Yanayin Tsaro

Crosslink yana haɗa **Yanayin Tsaro** don magance haɗarin da ke tasowa idan littafin bayanai mai ƙarancin jinkiri ya yi nisa sosai fiye da littafin bayanai da aka kammala. Wannan yana hana saɓani, kamar rashin daidaiton yanayin asusun ko giɓin tsaro da ba a tantance ba a mafita na ɗan lokaci da masu samar da sabis ke bayarwa. Yanayin Tsaro yana aiki idan littafin bayanai da aka kammala ya koma baya da tubalan bayanai fiye da ƙayyadadden adadi *L*. A wannan yanayi, blockchain yana ci gaba da ayyukan PoW (don tabbatar da tsaro na asali), amma ana dakatar da harkokin kuɗi har sai an warware matsalar. An tsara wannan tsari don murmurewa daga yanayi na musamman kamar manyan hare-hare, tare da tallafa wa manufofin komawa baya bisa tsarin tafiyar da mulki.

### Cikakkun Bayanan Fasaha da Fitarwa

Crosslink na ci gaba da haɓakawa da fitarwa daga Shielded Labs tare da haɗin gwiwar muhimman abokan tsarin muhalli kamar ZODL. Ayyukan aiwatar da tsarin sun haɗa da:

* Kafa amintattun hanyoyin kulle kuɗi ga masu shiga PoS.
* Gyara tsarin lada don daidaita abubuwan ƙarfafa masu hakar ma'adinan crypto da masu kulle kuɗi.
* Tabbatar da dacewa da tsofaffin nau'ikan manhaja da sauƙin amfani yayin sauyi.
* Tsarin Notary: Tsarin yana haɗa notaries waɗanda ke amincewa da tubalan bayanai ta hanyar sa hannu. Da farko ana amfani da notaries na tsaye, sannan a koma tsarin da ke canzawa inda ake zaɓar notaries bisa ZEC da aka kulle domin samun lada.
* Dabarar Kunna: Gabatar da Crosslink na buƙatar sauye-sauye ga dokokin yarjejeniya na Zcash, ciki har da ayyana yadda ake rarraba kuɗin da aka kulle da sabunta dokokin yarjejeniyar network don tallafa wa yarjejeniya mai haɗaka.
* Fitarwa a Matakai: Za a fitar da tsarin a matakai don tabbatar da daidaiton network da karɓuwarsa a cikin al'umma. Matakan farko za su mayar da hankali kan aiwatar da fasaha, sannan a haɗa tsarin tafiyar da mulki don zaɓar notaries.

Samfurin gwaji na farko da takardunsa suna cikin ma'ajiyar [zebra-crosslink a kan GitHub](https://github.com/ShieldedLabs/zebra-crosslink), wadda aka dakatar da amfani da ita a ranar 12 Nuwamba 2026, da kuma [Littafin zebra-crosslink](https://shieldedlabs.github.io/zebra-crosslink/). An bayyana aikin yanzu a sashe na gaba.

### Inda Crosslink ya tsaya

Crosslink har yanzu shawara ce. Shielded Labs' [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) ya ce “dole ne ta bi tsarin tafiyar da mulkin Zcash na yau da kullum” kafin a kunna ta a babban network.

Abin da ake da shi a yau shi ne **Feature Net**: network na gwaji da Shielded Labs ke gudanarwa, mai kuɗin gwaji nasa cTAZ, inda kowa zai iya hakar kudaden dijital, kulle kuɗi da gudanar da mai tabbatar da karshe. [Siga ta 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), wadda aka fitar a ranar 1 Oktoba 2026, ta fara a matsayin PoW zalla kuma ta kunna Crosslink a matakai: kulle kuɗi daga tubalin bayanai na 20,736, jerin farko na masu tabbatar da karshe daga tubalin bayanai na 34,560, sannan kammalawar BFT daga tubalin bayanai na 36,288 ([tushe](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/librustzcash/zcash_primitives/src/bft.rs#L546-L555)). Fitowar baya suna sabunta network ɗin nan ɗaya: [siga ta 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) a tsayin PoW na 55,296, [siga ta 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 Nuwamba 2026) a tsayin 165,000, da [siga ta 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 Nuwamba 2026) a tubalin bayanai na 189,000. Tun daga [siga ta 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), kowace siga tana daina aiki makonni biyu bayan fitar da ita, saboda haka a riƙa amfani da [sabuwar sigar da aka fitar](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest) koyaushe.

Abubuwa biyu a wannan shafi sun sauya tun lokacin da aka rubuta shi:

* **Matsayin da ake kira notary a nan ana kiransa mai tabbatar da karshe** a manhajar Shielded Labs da bayanan fitowar siga. Masu kulle kuɗi suna wakilta kuɗaɗensu ga mai tabbatar da karshe, kuma masu tabbatar da karshe waɗanda suka fi kowa yawan kuɗin da aka kulle suna kaɗa ƙuri'a don kammala tubalan bayanai.
* **An matsar da lambar manhajar.** An dakatar da ma'ajiyar zebra-crosslink da ke sama a ranar 12 Nuwamba 2026, kuma README ɗinta yanzu yana nuni zuwa shafin [Shielded Labs' Crosslink](https://shieldedlabs.net/crosslink). Ana fitar da sigogin Feature Net daga [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), kuma an rubuta bayanin ƙirar a cikin [Crosslink littafin](https://shieldedlabs.github.io/crosslink_book/).

Don gwada shi da kanku, ku bi jagorar [Crosslink Feature Net](/guides/crosslink-feature-net). Don kallon network ba tare da gudanar da komai ba, ku buɗe shafin Crosslink a [ZecHub Kayan aikin](https://zechub.wiki/tools?tool=crosslink).

## Abubuwan Da Ake Yi A Aikace

### Tasirin ga Kuɗin Shigar Masu Hakar Ma'adinan Crypto na PoW

Crosslink ya amince da muhimmiyar rawar da masu hakar ma'adinan crypto na PoW suka taka a farkon ci gaban Zcash, yayin da yake shirin yin sauyi a hankali:

* **Rage Ladon Tubalin Bayanai**:
  * Da shigewar lokaci, masu tantancewa na PoS za su karɓi kaso mai ƙaruwa na lada, wanda zai rage kuɗin shigar masu hakar ma'adinan crypto na PoW. Wannan sake rarrabawa yana nuna raguwar rawar PoW a tsarin haɗaka.
* **Sauyi Mai Adalci**:
  * Tsarin yana gabatar da sauye-sauye a hankali, yana ba masu hakar ma'adinan crypto isasshen lokaci su saba ko su binciki sababbin matsayi a tsarin muhalli na Zcash, kamar komawa ga kulle kuɗi ko ba da gudummawa ga wasu ayyukan network.
* **Rage Haɗarin Mayar da Iko Wuri Guda**:
  * An tsara rukunin kulle kuɗi na PoS don hana tattara iko, tare da bai wa ƙananan masu shiga dama su shiga cikin sharudda iri ɗaya. Wannan hanya mai haɗa kowa tana magance yadda ake tattara iko a halin yanzu a hakar ma'adinan crypto bisa ASIC.
* Masu hakar ma'adinan crypto na PoW za su ga kuɗin shigarsu ya ragu yayin da ake karkatar da wani ɓangare na ladon tubalin bayanai zuwa ga masu tantancewa na PoS. Wannan sake karkatarwa yana tabbatar da tsarin ƙarfafawa mai daidaito, yana ba masu hakar ma'adinan crypto da masu kulle kuɗi lada bisa kare network.
* An tsara sauyi a hankali don rage tasirin tattalin arziki ga masu hakar ma'adinan crypto, tare da ƙarfafa shigar masu ruwa da tsaki.

Wannan tsarin yarjejeniya mai fuska biyu yana ƙarfafa jajircewar Zcash ga sirrin kudi, dorewa da rarraba iko, yana mai da shi jagora mai hangen nesa a fannin blockchain.

## Kurakurai Da Aka Saba Yi

**Karanta Crosslink a matsayin dokar yarjejeniya mai aiki**. Wannan shafi yana bayyana shawarar ƙira mai shirin aiwatarwa a matakai. Gabatar da ita yana buƙatar sauye-sauye ga dokokin yarjejeniya na Zcash, wanda shi ne dalilin da ya sa aka tsara taswirar hanya da aikin haɗa Zebra.

**Zaton cewa PoS zai maye gurbin hakar ma'adinan crypto**. Crosslink ƙira ce mai haɗaka: samar da tubalan bayanai na PoW yana ci gaba tare da tantancewa bisa kuɗin da aka kulle. Ko a Yanayin Tsaro ma, blockchain yana ci gaba da ayyukan PoW yayin da ake dakatar da harkokin kuɗi.

**Ɗaukar “kammalawar yarjejeniya” a matsayin tabbatarwa mafi sauri**. An tsara littafin bayanai da aka kammala don samun jinkiri da ya ɗan fi ninki biyu na blockchain na Zcash na yanzu idan ana tabbatar da tubalan bayanai iri ɗaya. Abin da yake ƙara shi ne kariya daga komawa baya, ba sauri ba — littafin bayanai mai ƙarancin jinkiri ne ra'ayi mai sauri.

**Rikita littattafan bayanai biyun**. LOG_ba ba wani chain dabam ba ne: yana tsawaita littafin bayanai da aka kammala da tubalan bayanai *L* ko ƙasa da haka, kuma a ƙirar Crosslink 2* yana aiki a matsayin chain na PoW.

## Shafuka Masu Alaƙa

- [Crosslink Feature Net](/guides/crosslink-feature-net) — ku girka manhajar tebur ta Feature Net, ku wakilta kuɗi ga mai tabbatar da karshe sannan ku duba matsayinku.
- [Zebra Full Node](/zcash-tech/zebra-full-node) — abokin ciniki da ake shirin haɗa Crosslink 2* a cikinsa.
- [Full Nodes](/zcash-tech/full-nodes) — yadda nodes ke tantance dokokin yarjejeniya a yau, kafin duk wani sauyi zuwa yarjejeniya mai haɗaka.
- [Sabunta dokokin network](/start-here/network-upgrades) — yadda sauye-sauyen dokokin yarjejeniya ke isa ga network na Zcash.
- [Zcash Manufofin Kuɗi](/start-here/zcash-monetary-policy) — tsarin ladon tubalin bayanai da Crosslink zai sake rarrabawa.

## Ƙarin Bayanai

- Tattaunawar al'umma: [Crosslink: Feature Net Mai Ƙarfafa Ƙwazo, a Dandalin Al'ummar Zcash](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- Sabbin bayanai na hukuma: [Crosslink a Shielded Labs](https://shieldedlabs.net/crosslink/) da fitowar siga na [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- Bayanin ƙira: [Littafin Crosslink](https://shieldedlabs.github.io/crosslink_book/)

  Bayani:

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
     <iframe
       className="w-full h-full"
       src="https://www.youtube.com/embed/O4wQi_i7k0I"
       title="Crosslink"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       allowFullScreen
       loading="lazy"
     />
</div>
