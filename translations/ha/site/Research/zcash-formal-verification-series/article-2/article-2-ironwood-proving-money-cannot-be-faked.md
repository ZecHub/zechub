![alt text](image-1.png)
# Ironwood: Tabbatar da Ba Za a Ƙirƙiri Kuɗi na Ƙarya Ba

### Yadda Zcash ta amsa wani kwaro da proof da na’ura ta tabbatar

> **Jerin:** *Tabbatarwa ta Ƙa’ida* · **Kashi na 3 cikin 3**
> **Masu karatu:** sababbin shiga. Kashi na 1 da na 2 sun gabatar da tabbatarwa ta ƙa’ida da kwaron Orchard; wannan kashi na ƙarshe ya nuna yadda ra’ayoyin biyu suka haɗu a cikin tsarin gaske. Za mu tuno da duk abin da ake buƙata yayin da muke tafiya.
> **Abin da za ku koya:** cikakken fahimtar abin da Zcash ta tabbatar game da sabon pool ɗinta na …Ironwood… (shielded), yadda aka tsara proof ɗin, abin da ya ƙunsa da abin da bai ƙunsa ba, yadda aka dakatar da tsohon pool cikin aminci, da dalilin da ya sa wannan ke nuna sabon mizani na gina kuɗin cryptographic.

A Kashi na 1 mun koyi abin da ake nufi da *tabbatar* da cewa tsari daidai ne. A Kashi na 2 mun ga ainihin matsalar da gwaje-gwaje suka kasa ganowa tsawon shekaru huɗu: ninkawa a kan elliptic curve da ba a takaita shi yadda ya kamata ba, wanda zai iya ba da damar ƙirƙirar kuɗin ƙarya marasa iyaka ba tare da an gano su ba. Wannan labarin ne ke warware matsalar: yadda Zcash ta mayar da martani ba da faci kawai ba, har da proof da na’ura ta tabbatar cewa an kawar da duk wannan rukunin kwaro.

---

## 1. Me ya sa ya kamata ku damu?

Idan kwaro ya yi barazana ga kuɗi, amsar da aka saba ita ce a yi masa faci a ci gaba. Zcash ta yi wani abu mafi girman buri. Tare da sabon pool mai kariya ta sirri da ake kira **Ironwood**, wanda aka kunna a ranar 28 ga Yuli, 2026, injiniyoyinta sun wallafa **proof na lissafi da na’ura ta tabbatar**, mai ɗauke da **theorems sama da 2,700** da aka rubuta a cikin **Lean**, manhajar taimaka wa proof, wanda ya tabbatar da cewa sabon pool ɗin ba zai iya ƙirƙirar tsabar kuɗi na ƙarya ba idan an cika sharuɗɗan da aka bayyana. Ana samun proof ɗin a fili, a ma’ajiyar `ironwood` mai buɗaɗɗen tushe, kuma ya ɗauki ƙungiyoyin masu bincike da cryptographers uku sama da wata guda kafin su kammala.

Wannan ya shafi abubuwa fiye da Zcash. Yana ɗaya daga cikin mafi bayyanannun misalai na zahiri da ke nuna cewa za a iya ɗaukar tsarin kuɗi mai aiki, a rubuta ainihin ma’anar “rashin ƙirƙirar kuɗin ƙarya,” sannan a *tabbatar* da shi maimakon dogara da fatan gwaje-gwajen sun isa. Yana mayar da alkawari zuwa ka’idar lissafi.

---

## 2. Babbar manufar: tabbatar da ƙa’idar, kawar da rukunin kwaro

Kashi na 2 ya ƙare da muhimmin fahimtar da ta sa wannan ya yiwu. Ku tuna da ita, domin duk abin da ke nan ya dogara da ita:

> Kwaron ƙirƙirar kuɗin ƙarya wanda ba za a iya ganowa ba zai iya kasancewa ne kawai a cikin **ƙa’idar** protocol ɗin, wato bayanin lissafi na abin da circuit ɗin dole ne ya tilasta. Duk abin da za a iya ganowa zai bayyana a lissafin jama’a. Don haka tabbatar da cewa ƙa’idar daidai ce yana kawar da duk rukunin kwaron ƙirƙirar kuɗin ƙarya a ɓoye lokaci guda.

Me ya sa “a cikin ƙa’ida kawai”? Domin kowane tubalin bayanai yana adana dindindin cikakken bayanin kowace mu'amalar kudi, har da proofs ɗinta. Idan *software* ta amince da mu'amalar kudi mara kyau bisa kuskure, kowa zai iya sake sarrafa tarihin ta amfani da software da aka gyara ya gano hakan. Shaidar nan tana nan har abada kuma jama’a na iya ganinta. Matsala a cikin *lissafin tushe* ne kawai za ta iya ɓuya har abada, domin babu “sigar daidai” da za a gwada a kanta. Wannan ce matsalar da tabbatarwa ta ƙa’ida ke nufi.

Gwaji yana bincika *halayya a kan wasu shigarwar da aka zaɓa*, kuma kwaron Orchard ya ɓuya ne daidai domin babu wata shigarwa da aka zaɓa da ta taɓa jawo shi. Proof game da ƙa’idar ya shafi **duk** shigarwa lokaci guda, har da yanayin ƙarshe da babu wanda zai yi tunanin gwadawa. Wannan ita ce irin tabbacin da ya isa a dakatar da amfani da wata matsala marar ganuwa mai shekara huɗu cikin kwarin gwiwa.

![alt text](image-2.png)

---

## 3. Abin da aka tabbatar dalla-dalla

Proof ɗin ya tabbatar da wata muhimmiyar sifa guda ɗaya, wadda aka gina a kan wata sifa mafi zurfi.

### Ingancin ma'auni (babbar sifa)

> **Ingancin ma'auni:** adadin da aka ɓoye a cikin pool mai kariya ta sirri ba ya taɓa wuce jimillar adadin kuɗin jama’a da aka shigar cikinsa, bayan an cire waɗanda suka fita.

Wannan ita ce siffar hana ƙirƙirar kuɗin ƙarya a sarari. Kuɗi na iya shiga pool ɗin (ana iya gani a fili) kuma su fita (ana iya gani a fili), amma a cikinsa, inda aka ɓoye adadi, ba za a iya ƙirƙirar kuɗi daga babu ba. Ga ƙaramin misali na littafin lissafi (lissafi da aka tabbatar):

- **Mu'amalar kudi ta gaskiya:** shigarwar da darajarsu `5 + 3 = 8` ta samar da fitarwa mai darajar `4 + 4 = 8`. Darajar da ta shiga ta yi daidai da wadda ta fita. Ingancin ma'auni ya tabbata. ✓
- **Ƙoƙarin ƙirƙirar kuɗin ƙarya:** shigarwar iri ɗaya mai darajar `8`, amma fitarwa mai darajar `4 + 4 + 2 = 10`. Wannan zai ƙirƙiri raka'o'in `2` daga babu. Ingancin ma'auni **ya hana** hakan: pool ɗin ba zai taɓa fitar da fiye da abin da ya shiga ba. ✗

Ingancin ma'auni ita ce magana ta lissafi cewa yanayi na biyu ba zai taɓa samar da sahihiyar mu'amalar kudi ba.

### Ingancin sanin sirri (tushe a ƙarƙashinsa)

Domin tabbatar da ingancin ma'auni, masu binciken sun fara tabbatar da wata sifa mafi zurfi kuma mafi rikitarwa game da tsarin proof na zero-knowledge da kansa. Ingancin sauti na yau da kullum (a Kashi na 2: “maganganun gaskiya ne kawai ke da shaida”) bai isa ga pool mai kariya ta sirri ba, saboda wani dalili mai ban sha’awa: mu'amalar kudi da aka ɓoye na iya ƙunsar komai, don haka kusan kowace magana a zahiri tana da wata shaida. Saboda haka masu binciken sun tabbatar da wata sifa mafi ƙarfi:

> **Ingancin sanin sirri:** duk wanda zai iya samar da ingantaccen proof na mu'amalar kudi dole ne a zahiri ya mallaki sahihiyar shaida, wato tsabar kuɗi na gaske, da aka samo su yadda ya dace, a adireshin karbar kudi da ya dace.

Kayan aikin lissafi na wannan shi ne **extractor**: wata hanya da za ta iya cire ainihin shaidar daga duk wanda zai iya shawo kan mai tantancewa. Idan ana iya cire shaida a kowane lokaci, to tabbas wanda ya shawo kan mai tantancewa yana da ita da gaske. A kalmomin Kashi na 2, ingancin sanin sirri shi ne alkawarin ƙa’ida cewa **babu gibi a ingancin sauti**, wato babu wata ƙa’ida da ta ɓace da za ta bari magana ta ƙarya ta wuce. Rashinsa ne ainihin kwaron Orchard. Tabbatar da samuwarsa ga duk masu iya ƙirƙirar proofs shi ne ya rufe wannan ƙofa.

![alt text](image-3.png)

---

## 4. Yadda aka gina proof ɗin

Tabbatarwar ta buƙaci babban ƙoƙarin mutane; ba wani aiki ne da aka yi da dannawa ɗaya ba:

- An rubuta shi a cikin manhajar taimaka wa proof ta **Lean** (daga Kashi na 1: na’ura ce da ke bincika kowane mataki na tunani).
- Ya ƙunshi **theorems sama da 2,700**, ana samun su a fili a ma’ajiyar `ironwood`.
- **Ƙungiyoyi uku** na masu bincike da cryptographers ne suka samar da shi cikin **sama da wata guda**, ciki har da aikin da Tal Derei na Project Tachyon ya jagoranta, da gudummawar Gregor Mitscha-Baude na zkSecurity da Daira-Emma Hopwood na Zcash Open Development Lab, tare da wani proof na ingancin sauti mai zaman kansa da wasu cryptographers suka yi a layi daya.

Domin yin tunani game da wannan sifa, samfurin Lean yana bayyana **littafin lissafi** gaba ɗaya a matsayin jerin mu'amaloli, kowacce tana ɗauke da ayyukanta, adadin jama’a da ta bayyana, da tabbacin dijital ɗinta. Wata ƙa’ida da masu binciken ke kira **ValidLedger** tana rubuta ƙa’idojin yarjejeniyar nodes na network ɗin kai tsaye: shaidar kowane aiki dole ne ta cika sharuɗɗan da ake buƙata, alamar hana sake kudi ba za ta bayyana sau biyu ba, kowane yanayin bishiyar da aka ambata dole ne ya kasance wanda tsarin ya taɓa kaiwa gare shi da gaske, kuma dole ne a tabbatar da kowane tabbacin dijital. Daga nan theorems ɗin suna yin magana game da **kowane** ingantaccen littafin lissafi. Wannan jimlar, “kowane ingantaccen littafin lissafi,” ita ce ainihin manufar: ba wasu misalai ba, dukkansu, har da waɗanda suka fi duk abin da maharin gaske zai iya haɗawa.

An tattara sakamakon ingancin ma'auni daga theorems da dama na matakin littafin lissafi, kowanne yana tabbatar da cewa an rufe wata hanya ta ƙirƙirar kuɗin ƙarya: kowace kashewa tana da alaƙa da wani fitarwa na gaskiya da ya gabata, ana kiyaye jimillar daraja, Kimar kudi ta sirri da aka karɓa tana ci gaba da kasancewa abin kashewa kuma ba za a iya sace ta ba, kuma kashewa na buƙatar izini da ya dace. Wani sashe dabam, **tabbacin dijital mai ɗaurewa**, yana haɗa adadin kuɗin da aka ɓoye a kowace mu'amalar kudi da adadin jama’a da ta bayyana, ta yadda lissafin ɓoye da na jama’a ba za su iya saɓawa a ɓoye ba.

---

## 5. Inda lissafi ya haɗu da software

Tambaya mai muhimmanci kuma ta gaskiya: proof ɗin yana game da samfurin lissafi, amma network ɗin yana gudanar da *lambar Rust*. Ta yaya muka san lambar ta yi daidai da samfurin?

Ƙungiyar ta zana iyaka cikin kulawa wadda ta kira **sawun tantancewa** na mai tantancewa. A sama da iyakar, proofs na Lean suna yin tunani game da mai tantancewa a matsayin wani abu na lissafi da aka fayyace daidai. A ƙasan iyakar kuwa akwai aiwatarwar Rust ta yau da kullum. Babbar hujjar ita ce dai wadda muka gani a Kashi na 2:

> Duk wata hanya da ainihin software za ta iya bambanta da samfurin da aka tabbatar za ta zama kwaron *aiwatarwa*, kuma kwarorin aiwatarwa za su iya haifar da ƙirƙirar kuɗin ƙarya da za a *iya ganowa* kawai, domin ana adana kowane proof da aka karɓa har abada kuma za a iya sake sarrafa shi ta amfani da software da aka gyara.

Don haka proof ɗin yana magance rukunin da ba za a iya ganowa ba (ƙa’ida), yayin da cikakken tarihin jama’a na dindindin yake magance rukunin da za a iya ganowa (aiwatarwa). Tsakaninsu, babu inda kwaron ƙirƙirar kuɗin ƙarya da *ba za a iya ganowa ba* zai ɓuya. Ƙungiyar ta kuma yi bincike ta kwatanta sakamakon, ta gudanar da ainihin mai tantancewa kuma ta tabbatar yana fitar da sawun daidai a kan bayanan da aka kama.

---

## 6. Muhimmin gargadi: “idan an cika sharuɗɗan da aka bayyana”

Kashi na 1 ya jaddada cewa proof yana tabbatar da cewa tsarin ya cika ƙa’idar *idan an cika sharuɗɗan da aka bayyana*, kuma ba ya nufin “babu kwaro ko kaɗan.” Ƙungiyar Zcash ta bayyana wannan daidai kuma a sarari, kuma ya kamata rubutun ilimantarwa na gaskiya ya yi haka ma.

Proof ɗin yana jingina tsaron Ironwood ga wasu ƙalilan sanannun sharuɗɗan da aka bayyana a sarari. Musamman, ingancin sautinsa ya dogara da wahalar **matsalar logarithm mai zaman kansa** a kan elliptic curve da Ironwood ke amfani da ita (wannan sharaɗi ne da aka yi nazari sosai, inda sanannen hari mafi inganci zai buƙaci kusan ayyukan `2^126`, adadin da ya fi ƙarfin kowace lissafi mai yiwuwa), tare da sharuɗɗan samfurin da aka saba amfani da su ga aikin hash. Akwai iyakoki biyu da ya kamata a bayyana a sarari:

- **Yana aiki ne idan an cika waɗannan sharuɗɗan cryptographic.** Idan aka karya wani sharaɗi na tushe, tabbacin zai daina aiki. Wannan abu ne da aka saba da shi kuma ba za a iya kauce masa ba; kusan duk cryptography da ake amfani da ita tana dogara da irin waɗannan sharuɗɗa.
- **Yana tabbatar da ingancin ma'auni, ba sirrin kudi ba.** Proof ɗin yana magana ne game da ingancin samar da kuɗi (babu kuɗin ƙarya). **Ba** ya da’awar tabbatar da wasu tabbacin sirrin kudi na pool ɗin, domin wata sifa ce dabam mai hujjoji dabam.

Bayyana waɗannan iyakoki ba ya rage darajar nasarar; shi ne ke sa a yarda da ita. Da’awar ainihin ita ce: *idan an cika sharuɗɗan cryptographic na yau da kullum, wannan pool ba zai iya ƙirƙirar tsabar kuɗi na ƙarya da ba za a iya ganowa ba.* Ka’idar lissafi ce wannan, ba fata ba, kuma an bayyana iyakarta dalla-dalla a fili.

![alt text](image-4.png)

---

## 7. Dakatar da tsohon pool cikin aminci: tsarin daidaita kudin shiga da fita

Tabbatar da cewa sabon pool ba shi da matsala har yanzu yana barin tambaya: me game da tsohon pool na Orchard, inda matsalar ta kasance tsawon shekaru huɗu? Ba za ku iya ɓoye abin da ya riga ya faru ba. Amma za ku iya takaita abin da zai faru nan gaba.

Zcash ta ƙaddamar da wata hanya da ake kira **tsarin daidaita kudin shiga da fita**. Ƙa’idar mai sauƙi ce kuma mai ƙarfi:

> Daraja na iya fita daga tsohon pool ne kawai har zuwa adadin da aka tabbatar ya shiga cikinsa.

Tun da motsin kuɗi zuwa da daga pool mai kariya ta sirri yana bayyane ga jama’a (aikin da ke *ciki* ne kawai ake ɓoyewa), tsarin daidaita kudin shiga da fita yana ba wa network gaba ɗaya damar tabbatar da cewa ba a taɓa fitar da fiye da abin da ya shiga ba. Idan an ƙirƙiri kuɗin ƙarya a cikin tsohon pool, za su kai ga wannan iyaka kuma su kasa fita. Yayin da kuɗaɗen gaskiya ke fita kuma babu wani ƙari da ya bayyana, al'umma tana samun kwararan hujjoji na jama’a cewa ba a taɓa amfani da matsalar ba. Wannan ita ce hanya mafi kusa da binciken samar da kuɗin pool mai zaman kansa ba tare da karya sirrinsa ba, kuma tana kusantar da ingancin samar da kuɗi ga tsarin bayyane na chain kamar Bitcoin tare da kiyaye sirrin kudi na Zcash.

![alt text](image-5.png)

Ironwood da kanta tana sake amfani da circuit na proof da aka *gyara*, tana farawa daga farko da pool marar komai, sannan ta ƙara kariyoyin da ke kallon gaba (ciki har da tanade-tanade da za su ba da damar dawo da kuɗi idan kwamfutocin quantum na gaba suka yi barazana ga cryptography da ake amfani da ita a yau). Sabon aiki mai kariya ta sirri yanzu yana gudana ta Ironwood, yayin da aka taƙaita tsohon pool na Orchard ga fitar da kuɗi kawai.

---

## 8. Babban hoto: cryptography mai babban tabbaci

Ironwood na cikin wani babban sauyi a yadda Zcash ke ginawa. Aikinta na ƙara ƙarfin sarrafa mu'amaloli na ƙarni na gaba (wani tsarin da ake kira **Tachyon**, wanda aka gina a kan proofs masu maimaituwa da kayan aikin Ragu) ana haɓaka shi bisa falsafar da ake kira wani lokaci **cryptography mai babban tabbaci**: ɗaukar tabbatarwa ta ƙa’ida da na’ura ke tantancewa a matsayin wani ɓangare na yau da kullum na ƙaddamar da sabbin tsarin cryptographic, maimakon jira sai daga baya.

Dalilin yana da ƙarfi. Cryptography ta gaba-gaba ita ce ainihin wurin da tunanin ɗan Adam ya fi rauni, kuma inda wata ƙaramar matsala da ba a gwada ba za ta iya ɓuya tsawon shekaru, kamar yadda Orchard ya nuna. Tabbatar da ƙa’ida ita ce hanya guda da za ta iya faɗaɗa zuwa “duk shigarwar da za a iya samu” tare da rufe waɗannan gibba tun daga gini. Ƙungiyar ta nuna cewa tana niyyar faɗaɗa wannan bincike a kan lokaci, zuwa aiwatarwa da ma fiye da haka. Ku sa ran ganin an karɓi wannan mizani sosai, a cikin Zcash da wajenta.

---

## 9. Bayanin gaskiya

Mun sauƙaƙa bayanin domin ya zama a sarari. Aikin Lean na ainihi ya fi wannan zane dalla-dalla sosai, yana da cikakkun ma’anoni na ayyuka, maganganu, commitment, alamar hana sake kudi da tabbacin dijital; “ingancin ma'auni” da “ingancin sanin sirri” suna da cikakkun ma’anoni na ƙa’ida waɗanda muka bayyana da kalmomi kawai; rage matsalar zuwa wahalar logarithm mai zaman kansa yana bi ta wasu samfura na tsaka-tsaki (samfurin algebraic na mai samar da proof da samfurin random-oracle na hash) waɗanda muka taƙaita da “sharuɗɗan da aka saba”; sannan mun bayyana sawun tantancewa da tsarin daidaita kudin shiga da fita a matakin ra’ayi. Babu ɗaya daga cikin waɗannan da ke sauya ainihin labarin: ƙa’idar “rashin ƙirƙirar kuɗin ƙarya,” proof da na’ura ta tabbatar a kan duk ingantattun littattafan lissafi, bayyanannen bayani na gaskiya game da iyaka da sharuɗɗa, da kuma dakatar da pool mai matsala cikin aminci. Don cikakken bayani mai tushe, duba rubuce-rubucen tabbatarwa da Project Tachyon ya wallafa da ma’ajiyar proof ta `ironwood`.

---

## 10. Taƙaitawa

- Zcash ta amsa kwaron Orchard ba da faci kawai ba, har da **proof da na’ura ta tabbatar** (theorems sama da **2,700** a cikin **Lean**, ana samunsu a fili) na sabon pool ɗinta na **Ironwood**.
- Proof ɗin ya tabbatar da **ingancin ma'auni** (pool ɗin ba ya fitar da fiye da abin da aka shigar a fili), bisa **ingancin sanin sirri** (ingantaccen proof yana buƙatar mai samar da proof ya mallaki sahihiyar shaida da gaske, kuma ana tabbatar da hakan ta amfani da **extractor**). Ingancin sanin sirri shi ne ainihin siffar da gibinsa ya haifar da kwaron Orchard.
- Yana yin tunani game da **kowane ingantaccen littafin lissafi**, ba wasu misalan da aka zaɓa ba. Wannan ne ke kawar da rukunin kwaron ƙirƙirar kuɗin ƙarya a ɓoye da gwaji ya kasa ganowa.
- An magance gibin da ke tsakanin lissafi da software ta hanyar iyakar **sawun tantancewa**: proof ɗin yana kawar da kwarorin da ba za a iya ganowa ba, kuma duk wani bambancin aiwatarwa za a **iya ganowa** a tarihin jama’a na dindindin.
- An bayyana tabbacin dalla-dalla: yana aiki ne idan aka cika **sharuɗɗan wahalar logarithm mai zaman kansa da na hash na yau da kullum**, kuma yana tabbatar da **rashin ƙirƙirar kuɗin ƙarya, ba sirrin kudi ba**. Wannan gaskiyar ƙarfi ce, ba rauni ba.
- **Tsarin daidaita kudin shiga da fita** yana dakatar da tsohon pool cikin aminci ta takaita abin da zai iya fitarwa da kuɗaɗen da aka tabbatar sun shiga, yana fallasa duk kuɗin ƙarya kuma yana gina hujjojin jama’a na ingancin samar da kuɗi.
- Ironwood na nuna sauyi zuwa **cryptography mai babban tabbaci**, inda tabbatarwa ta ƙa’ida ta zama mataki na yau da kullum wajen gina sabbin kuɗin cryptographic.

---

## Ƙamus

| Kalma | Ma’ana a sauƙaƙe |
|---|---|
| **Ironwood** | Sabon pool mai kariya ta sirri na Zcash (2026), wanda ya maye gurbin pool na Orchard mai matsala |
| **Balance integrity** | Pool ɗin ba ya fitar da darajar da ta fi wadda aka shigar a fili |
| **Knowledge soundness** | Ingantaccen proof yana buƙatar mai samar da proof ya mallaki sahihiyar shaida |
| **Extractor** | Hanya da ke cire shaidar daga duk mai iya samar da proof mai gamsarwa |
| **Lean** | Manhajar taimaka wa proof da aka yi amfani da ita wajen tantance tabbatarwar da na’ura |
| **ValidLedger** | Samfurin ƙa’ida na yarjejeniyar nodes da theorems suke yin tunani a kansa |
| **Fingerprint** | Iyaka tsakanin lissafin da aka tabbatar da software na Rust mai aiki |
| **Under stated assumptions** | Proof ɗin yana aiki idan aka cika sharuɗɗan cryptographic da aka ambata |
| **Turnstile** | Ƙa’ida da ke takaita fitar kuɗi daga pool da kuɗaɗen da aka tabbatar sun shiga |
| **High-assurance cryptography** | Gina crypto ta hanyar ɗaukar tabbatarwa ta ƙa’ida a matsayin mataki na yau da kullum |

---

## Tambayoyi da Amsoshi

**Shin proof ɗin yana nufin cewa Ironwood ba ta da kwaro?**
A’a, kuma ba haka yake da’awa ba. Yana tabbatar da wata takamaimiyar sifa, ingancin ma'auni, idan an cika sharuɗɗan da aka bayyana. Yana kawar da ƙirƙirar kuɗin ƙarya da ba za a iya ganowa ba, ba kowane irin kwaro da za a iya tunani ba.

**Shin proof ɗin yana tabbatar da cewa mu'amalolin kudina za su kasance a ɓoye?**
A’a. Tabbatarwar tana magana ne game da ingancin samar da kuɗi (babu kuɗin ƙarya), ba wasu tabbacin sirrin kudi na pool ɗin ba. Ana kare waɗannan ta wata hujja dabam.

**Me ya sa za a amince da proof da mutane (da AI) suka rubuta?**
Domin na’ura ce ta tantance shi. Manhajar taimaka wa proof ta Lean tana tabbatar da kowane mataki ta hanyar inji, don haka amincewa tana dogara ne ga ƙa’ida da sharuɗɗan da aka ambata, ba ga kulawar wani mutum ko AI a kowane mataki ba.

**Me zai faru da tsabar kuɗin da ke cikin tsohon pool na Orchard?**
Ana iya cire su, amma sai dai har zuwa adadin da aka tabbatar ya shiga, bisa tilas ta tsarin daidaita kudin shiga da fita. Wannan yana kare ingancin samar da kuɗi kuma yana taimakawa nuna cewa ba a taɓa amfani da tsohuwar matsalar ba.

**Shin nan ne ƙarshen labarin?**
Wannan muhimmin mataki ne, ba ƙarshen tafiya ba. Ana gina tsarin nan gaba na Zcash (Tachyon, tare da kayan aikin Ragu) ta hanyar ɗaukar tabbatarwa ta ƙa’ida a matsayin tsarin aiki na yau da kullum, tare da faɗaɗa wannan hanya.

---

### Gwada fahimtarku

Wani ya ce: “Tun da an tabbatar da Ironwood ta ƙa’ida, yanzu ba zai yiwu wani abu ya taɓa faruwa da Zcash ba.” Ta amfani da ra’ayoyin dukkan kashi ukun, bayar da dalilai biyu dabam da ke nuna cewa wannan magana ta wuce gona da iri. *(Amsa a ƙasa.)*

<details><summary>Amsa</summary>

Na farko, proof ɗin ya shafi wata *takamaimiyar* sifa (ingancin ma'auni) idan an cika *sharuɗɗan da aka bayyana* (wahalar logarithm mai zaman kansa da tsarin samfurin hash na yau da kullum). Idan aka karya wani sharaɗin cryptographic, ko kuma wata matsala ta taso a wajen abin da aka ayyana (misali a sirrin kudi, software na wallet, ko wani ɓangaren da ba a tabbatar ba), proof ɗin ba ya cewa komai game da ita. Na biyu, tabbatarwa ta ƙa’ida tana tabbatar da cewa tsarin ya cika *ƙa’idar da aka rubuta*; idan ƙa’idar kanta ba ta ƙunshi wata muhimmiyar buƙata ta zahiri ba, proof ɗin zai tabbatar da abin da ba daidai ba cikin aminci. Waɗannan batutuwa biyu suna sake bayyana gargadin Kashi na 1: proof yana da iyaka kuma tabbatacce, kuma ƙarfinsa yana zuwa ne daga gaskiyar iyakarsa, ba daga wani tabbacin gama-gari cewa babu abin da zai taɓa faruwa ba.
</details>

---

### Jerin, a kammalē

A cikin kashi uku mun bi daga babban ra’ayi zuwa amfani na zahiri: abin da ake nufi da **tabbatar** da cewa software daidai take maimakon gwada ta (Kashi na 1), yadda circuit da ba a takaita shi yadda ya kamata ba zai iya ƙirƙirar kuɗin da ba za a iya gani ba (Kashi na 2), da yadda proof da na’ura ta tabbatar na **ingancin ma'auni** ya kawar da wannan rukunin kwaro har abada (Kashi na 3). Babban saƙon shi ne alkawari guda mai gaskiya: ba “babu kwaro ko kaɗan” ba, sai dai “wannan takamaimiyar sifa tana aiki a kowane hali, idan an cika sharuɗɗan da aka bayyana.” Ga kuɗin da ke ɓoye adadinsu, wannan shi ne ainihin alkawarin da ya dace a tabbatar.

*Wani ɓangare na jerin* Tabbatarwa ta Ƙa’ida *na [ZecHub](https://zechub.org).*
