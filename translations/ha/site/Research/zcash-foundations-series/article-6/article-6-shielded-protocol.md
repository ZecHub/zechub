# Ƙa’idar Kariyar Sirri, Daga Farko Har Ƙarshe
##### Binciken Asali daga [Annkkitaaa](https://github.com/Annkkitaaa)

![alt text](/content-images/image-27-4094293ec0.webp)

### Haɗa dukkan sassa zuwa mu'amalar kudi mai sirri Zcash

> **Jerin:** *Zcash daga Ka’idojin Farko* . **Maqala ta 6 . Ƙa’idar Kariyar Sirri** (ƙarshen jerin)
> **Masu karatu:** sababbin masu koyo da suka karanta Maƙaloli 0 zuwa 5. A nan ne komai ya haɗu.
> **Abin da za ku fahimta:** cikakken ingantaccen tsarin fahimtar mu'amalar kudi ta Zcash Mai kariya ta sirri, inda kowane ra’ayi daga jerin yake a inda ya dace, kuma aka warware dukkan tambayoyin da aka buɗe a Maƙala ta 0.

Mun fara ne a [Maƙala ta 0](../article-0/article-0-shielded-transaction) da wani saɓani da labarin ambulan da aka rufe a kan allo na jama'a. Sannan muka shafe maƙaloli biyar muna gina sassan: filayen ƙididdiga masu iyaka, lanƙwasassun ellips, commitment, Merkle bishiyoyi, da proofs na zero-knowledge. Yanzu za mu haɗa su wuri guda mu ga yadda ainihin biyan kudi mai sirri ke aiki, tun daga farko har ƙarshe.

---

## 1. Me ya sa ya kamata ku damu?

Idan aka duba ɗaya-ɗaya, kowane sashe da kuka koya yana da dabara. Amma *sihirin* Zcash yana cikin yadda suke haɗuwa. Alamar hana sake kudi ita kaɗai ba ta samar da sirrin kudi. Commitment ita kaɗai ba ta hana jabun kuɗi. Proof ita kaɗai ba ta tabbatar da wani abu mai amfani. **Haɗa su** ne ke mayar da waɗannan sassa biyar kuɗi da yake da sirri kuma abin dogaro a lokaci guda.

Wannan maƙala ce ta haɗa sassan. Zuwa ƙarshe, jimlar *“cibiyar sadarwa tana tantance mu'amalar kudi da ba ta iya gani”* za ta daina zama saɓani; za ta zama sakamakon da ya fito fili daga sassan da kuka riga kuka fahimta.

---

## 2. Sassan da aka sake haɗawa

Ga jerin duka a shafi guda, inda aka danganta labarin Maƙala ta 0 da ainihin tsarin.

| Abin da ya faru a labarin Maƙala ta 0 | Haƙiƙanin sashe | Abin da aka gina shi da shi |
|---|---|---|
| Kuɗin da ke cikin ambulan | **Kimar kudi ta sirri** (ƙima, mai karɓa, bazuwar bayanai) | an ɓoye shi a matsayin abubuwan filin ƙididdiga (Maƙala ta 1) |
| Ambulan da aka rufe, marar haske | **Commitment na kuɗin sirri** | Pedersen / commitment na Sinsemilla (Maƙaloli 2, 3) |
| Allon jama'a | **Bishiyar commitments na kuɗin sirri** (anchor = tushe) | bishiyar Merkle mai ƙaruwa (Maƙala ta 4) |
| Alamar da ke nuna babu kuɗi | **Alamar hana sake kudi** | zubin ZK mai dacewa da bayanin sirri na kuɗin sirri + maballin sirri (Maƙaloli 2, 3) |
| “Kuɗin da ya shiga ya yi daidai da wanda ya fita” | **Value commitments + duba ma'auni** | commitments na Pedersen masu aiki da haɗawa (Maƙaloli 2, 3) |
| Sihiri a bayan labule | **Proof na Zero-knowledge** | zk-SNARK a kan da'irar lissafi (Maƙala ta 5) |
| “Kai kaɗai ne za ka iya karanta ambulan ɗinka” | **Sakon kuɗi na sirri mai ɓoye + viewing keys** | rufaffen bayanai + tsarin maballai (wannan maƙala) |

---

## 3. Daga ina maballai suke fitowa?

Duk abin da mai amfani zai iya yi yana farawa ne daga sirri guda, **maballin kashe kudi**, ta hanyar jerin matakai na hanya ɗaya (kowane kibiya tana nuna hanyar samo bayanai da ba za a iya juyawa ba, saboda trapdoors na Maƙaloli 2 da 3):

![alt text](/content-images/image-32-f443f9bb72.webp)

Abubuwa biyu ya dace ku lura da su, waɗanda dukansu sakamakon maƙalolin da suka gabata ne:

- Rarrabawar tana ba ku damar miƙa **viewing key** (misali, ga mai binciken kuɗi) wanda ke bayyana mu'amalolin kudinku **ba tare da** ba shi ikon kashe kuɗi ba. Sirrin kudi na zaɓi ne, ba dole sai komai ya kasance a ɓoye ba ko kuma a bayyana shi duka.
- Kowace hanya ta samo key tana tafiya ne **ta hanya ɗaya**: wanda ke da viewing key ba zai taɓa iya dawo da maballin kashe kudi ba, saboda trapdoor na lanƙwasasshen ellips daga Maƙala ta 2 ne yake yin aikinsa.

---

## 4. Kashe kuɗin sirri: da'awoyi huɗu

Don kashe kuɗin sirri, dole ne ku gamsar da cibiyar sadarwa da abubuwa huɗu lokaci guda **ba tare da bayyana kuɗin sirri, ƙimarsa, wurin da yake, ko ko wanene ku ba.** Kowace da'awa tana amfani da wani sashe da kuka riga kuka sani.

![alt text](/content-images/image-31-86309af194.webp)

Proof ɗin ba ya bayyana **ko ɗaya** daga cikin hujjojin da ke ƙasa (wace kimar kuɗi ce, maballin wa ne, ko mene ne ƙimar). Yana bayyana ne kawai cewa *dukkan da'awoyin huɗun sun cika.* Wannan ita ce dabarar duka ta mu'amalar kudi mai kariya ta sirri Zcash, an bayyana ta a zane guda.

---

## 5. Dabarar daidaita ƙima (sakamakon da muka ajiye)

A baya, a Maƙaloli 2 da 3 mun lura cewa commitments na Pedersen **suna haɗuwa**: commitment ga `v_1` tare da commitment ga `v_2` yana zama commitment ga `v_1 + v_2`. Ga inda wannan ke da amfani.

Kowace kimar kuɗi ta shigarwa da ta fitarwa tana ɗauke da **value commitment**: commitment na Pedersen `v.G + r.H` da ke ɓoye adadinta `v`. Da yake ana iya haɗa su, cibiyar sadarwa za ta iya ƙididdigewa:

```
(sum of input value commitments) − (sum of output value commitments)
```

Idan mu'amalar kudi ta daidaita (ba a ƙirƙiri kuɗi ko lalata shi ba), sassan `v` suna soke juna daidai, sai commitment na **ƙima sifili** kawai ya rage, bazuwar bayanan da suka rage kuma suka ɓoye shi. Mai aikawa yana tabbatar da cewa ya san wannan bazuwar bayanin ta hanyar samar da wata ƙaramar tabbaci ta dijital da ake kira **tabbacin dijital mai ɗaurewa.** Tabbacin dijital mai ɗaurewa mai inganci zai yiwu ne kawai idan ƙimomin sun daidaita da gaske, **amma ba a bayyana ko da adadi guda ba.**

> Wannan shi ne misali mafi bayyana a cikin jerin gaba ɗaya da ke nuna *dalilin* da ya sa muke buƙatar commitments masu haɗuwa na kan lanƙwasasshen ellips. Ana aiwatar da ƙa'idar “kuɗin da ya shiga ya yi daidai da wanda ya fita” ta hanyar **haɗa ambulan da aka rufe tare** da duba ko sakamakon yana rufe zuwa sifili.

---

## 6. Cikakkiyar mu'amalar kudi, daga farko har ƙarshe

Bari mu haɗa tsarin yadda Alice ke biyan Bob. Za mu yi amfani da tsararren bayani na Sapling mai “ɓangaren kashewa / ɓangaren fitarwa” a matsayin misalin koyarwa.

**Mu'amalar kudi mai kariya ta sirri tana haɗa nau'ikan bayanai guda biyu:**

| Bayanin kashewa (yana cinye kuɗin sirri) | Bayanin fitarwa (yana ƙirƙirar kuɗin sirri) |
|---|---|
| value commitment na kuɗin sirrin shigarwa | value commitment na kuɗin sirrin fitarwa |
| **anchor** da ake tabbatarwa da shi (tushen bishiya) | sabon **commitment na kuɗin sirri** (sabon ganye) |
| **alamar hana sake kudi** ta kuɗin sirrin da aka kashe | **maballin wucin gadi** don rufaffen bayanai |
| maballin jama'a da aka sake bazuwar sa + tabbacin dijital na izinin kashewa | **kuɗin sirri da aka ɓoye** (ciphertext ga mai karɓa) |
| **zk-SNARK** da ke tabbatar da da'awoyi huɗun | **zk-SNARK** da ke tabbatar da cewa fitarwar tana da ingantaccen tsari |

Ƙari ga haka, akwai **tabbacin dijital mai ɗaurewa** a kan dukan bayanan, wanda ke tilasta daidaiton ƙima (Sashe na 5).

![alt text](/content-images/image-30-98511eb2d0.webp)

Ku bi sawun sirrin kudi: cibiyar sadarwa ta duba anchor, ta duba cewa alamar hana sake kudi sabuwa ce, ta tantance proof, sannan ta tabbatar da daidaito. Ta karɓi ingantaccen biyan kuɗi **ba tare da sanin adadi, adireshin karbar kudi, ko kuɗin sirrin da aka kashe ba.** A lokaci guda, **alamar hana sake kudi** ta kuɗin sirrin da aka kashe (mutuwarsa) da sabon **commitment** na Bob (haihuwar kuɗinsa) suna cikin tsarin jama'a biyu mabambanta, ba tare da wata alaƙa da za a iya gani a tsakaninsu ba; wannan ita ce alaƙar da aka yanke a Maƙala ta 0.

---

## 7. Warware duk tambayoyin da aka buɗe a Maƙala ta 0

Da gangan muka bar wasu tambayoyi a buɗe a Maƙala ta 0. Ga su duka, an warware su.

| Tambayar da aka buɗe a Maƙala ta 0 | Yadda aka warware ta |
|---|---|
| Ta yaya zai yiwu a sami ambulan da aka rufe amma ba za a iya ƙirƙirar na bogi ba? | Commitments: suna ɓoye ta hanyar bazuwar bayanai, suna ɗaurewa ta hanyar juriya ga karo / trapdoor na lanƙwasasshen ellips (Maƙala ta 3) |
| Daga ina maballai da girke-girken sirri suke fitowa? | Lissafin filin ƙididdiga da ninka scalar na lanƙwasasshen ellips (Maƙaloli 1, 2) |
| Mene ne ainihin “allon”? | Bishiyar Merkle mai ƙaruwa ta commitments na kuɗin sirri; tushenta shi ne anchor (Maƙala ta 4) |
| Me ya sa ba za a iya danganta alamar da ke nuna babu kuɗi da ambulan ɗinta ba? | Ana samar da alamar hana sake kudi da zubin hash mai maballin, kuma ana ajiye ta dabam da commitments (Maƙaloli 2, 3, 4) |
| Ta yaya za ku tabbatar da inganci ba tare da bayyana komai ba? | zk-SNARK a kan da'irar lissafi da ke ƙunshe da duk da'awoyi huɗun (Maƙala ta 5) |
| Ta yaya mai karɓa zai san an biya shi? | Ana ɓoye kuɗin sirri zuwa adireshin karbar kudinsa; yana gwada buɗe rufaffen bayanan da viewing key (wannan maƙala) |
| Ta yaya za a tabbatar da “kuɗin da ya shiga = kuɗin da ya fita” a ɓoye? | Value commitments masu haɗuwa + tabbacin dijital mai ɗaurewa (Sashe na 5) |

Saɓanin da ya fara a shafi na farko, *tantance abin da ba za ku iya gani ba*, yanzu ya warware gaba ɗaya. Cibiyar sadarwa tana tantance **da'awoyi game da bayanan da aka ɓoye**, ba bayanan kansu ba.

---

## 8. Sapling da Orchard, a taƙaice

Mun koyar da tsarin Sapling saboda rabonsa ya fi bayyana. Tsarin yanzu, **Orchard**, yana inganta waɗannan ra'ayoyi ne maimakon maye gurbinsu:

| | **Sapling** | **Orchard** |
|---|---|---|
| Rukunin mu'amalar kudi | bayanan **Spend** da **Output** dabam | **Actions** da aka haɗa (kowanne yana kashe kuɗi guda ɗaya kuma yana fitar da guda ɗaya) |
| Tsarin proof | **Groth16** (taron kafa amintattun ma'aunai) | **Halo 2** (babu taron kafa amintattun ma'aunai) |
| Lanƙwasassun ellips | BLS12-381 + Jubjub | Pallas / Vesta (Pasta) |
| Hash na commitment | Pedersen | Sinsemilla |

Kowane ra'ayi a cikin wannan maƙala yana aiki kai tsaye a sabon tsarin; Orchard yana haɗa kashewa da fitarwa ne kawai, kuma yana amfani da tsarin proof wanda ba ya buƙatar wani biki. Ginshiƙai biyar ɗin ba su canza ba.

---

## 9. Bayanin iyakokin wannan bayani

Wannan shi ne cikakken hoto mafi kyau a cikin jerin, amma har yanzu samfuri ne. Mun taƙaita ainihin yadda ake ɓoye bayanan filin ƙididdiga na kuɗin sirri, takamaiman dabarun samar da maballai, sake bazuwar maballin kashewa, adireshoshin karbar kudi masu bambance-bambance, filayen sakon sirri, sarrafa kudin sarrafa mu'amalar, cikakken bambanci tsakanin value commitments da commitments na kuɗin sirri, da ainihin aikin kowace tabbaci ta dijital. Mun kuma nuna hanya guda ta yau da kullum; ainihin mu'amalolin kudi na iya ƙunsar kashewa da fitarwa masu yawa a lokaci guda, kuma su haɗa sassan bayyane ga jama'a da masu kariya ta sirri. Tushen hukuma shi ne Takardar ƙayyadaddun Ƙa'idar Zcash. Abin da kuka fahimta yanzu shi ne ingantaccen tsarin; takardar ƙayyadaddun ƙa'idar tana cika kowane bayani.

---

## 10. Taƙaitawa

- Mu'amalar kudi mai kariya ta sirri tana haɗa dukkan sassa biyar: **kuɗin sirri ta sirri** (ƙimar), **commitment** ɗinta a cikin **bishiyar commitments na kuɗin sirri**, **alamar hana sake kudi** don hana kashewa sau biyu, **value commitments** don daidaito, da **zk-SNARK** da ke ɗaure su wuri guda.
- Ana tabbatar da **da'awoyi huɗu lokaci guda** yayin kashe kuɗi: kuɗin sirri yana nan, kuna da izini, alamar hana sake kudi daidai ce, kuma ƙimomin sun daidaita; ana yin haka cikin **zero-knowledge**, ba tare da bayyana hujjojin da ke ƙasa ba.
- Ana tabbatar da **daidaiton ƙima** ta hanyar **haɗa commitments masu aiki da haɗawa** da duba ko sun rufe zuwa sifili, ta hanyar **tabbacin dijital mai ɗaurewa**, ba tare da bayyana adadi ba.
- Ikon mai amfani yana fitowa daga **maballin kashe kudi** guda ɗaya ta hanyar **jerin matakai na hanya ɗaya**, wanda ke ba da damar amfani da **viewing keys** don bayyana bayanai ba tare da ba da ikon kashe kuɗi ba.
- Cibiyar sadarwa tana **tantance da'awoyi game da bayanan da aka ɓoye**, ta warware saɓanin tantancewa da sirrin kudi daga Maƙala ta 0. Yanzu an warware duk tambayoyin da aka buɗe a can.
- **Orchard** yana inganta **Sapling** (Actions da aka haɗa, Halo 2 ba tare da taron kafa amintattun ma'aunai ba, lanƙwasassun ellips na Pasta, Sinsemilla) ba tare da sauya ginshiƙai biyar ɗin ba.

---

## Ƙamus

| Kalma | Ma'anarta cikin sauƙin Turanci |
|---|---|
| **Spending key** | Sirri guda ɗaya wanda shi ne asalin da ake samar da duk maballan mai amfani daga gare shi |
| **Viewing Key** | Yana bayyana mu'amalolin kudinku ga mai riƙe da shi, amma ba ya ba shi damar kashe kuɗi |
| **Spend description** | Sashen tx da ke cinye kuɗin sirri (alamar hana sake kudi, anchor, proof) |
| **Output description** | Sashen tx da ke ƙirƙirar kuɗin sirri (commitment, ciphertext, proof) |
| **Action (Orchard)** | Rukuni guda ɗaya da aka haɗa wanda ke kashe kuɗi guda ɗaya kuma ya fitar da guda ɗaya |
| **Value commitment** | Commitment na Pedersen mai haɗuwa ga adadi |
| **Binding signature** | Tabbacin dijital da ke tabbatar da daidaiton ƙimomi ba tare da bayyana su ba |
| **Anchor** | Tushen bishiya da ake amfani da shi wajen tabbatar da kasancewar kuɗin sirri |
| **Trial decryption** | Hanyar da mai karɓa ke gwada sabbin commitments don gano kuɗin sirri da aka nufa da shi |

---

## Tambayoyin da ake yawan yi

**Shin cibiyar sadarwa tana taɓa ganin adadin ko wanda ya biya wa wani?**
A'a. Tana tantance proof, sabuntar alamar hana sake kudi, anchor, da tabbacin dijital mai ɗaurewa. Duk ƙimomin sirri suna ɓoye.

**Me zai hana in kashe kuɗin sirri sau biyu?**
Alamar hana sake kudi. Ana wallafa ta lokacin kashe kuɗi; cibiyar sadarwa tana ƙin kowace alama da ta riga ta kasance a cikin rukunin alamun hana sake kudi. Kuɗin sirri ɗaya koyaushe yana samar da alama iri ɗaya.

**Ta yaya za a duba daidaito idan an ɓoye ƙimomin?**
Value commitments suna haɗuwa ta hanyar lissafi; commitments na mu'amalar kudi mai daidaito suna soke juna su zama commitment na sifili, wanda tabbacin dijital mai ɗaurewa ke tabbatarwa.

**Zan iya tabbatar wa mai binciken kuɗi mu'amalolina ba tare da rasa iko ba?**
Eh. Ku ba shi viewing key. Zai bayyana ayyukanku masu kariya ta sirri amma ba zai iya ba da izinin kashe kuɗi ba, saboda jerin matakan maballai na hanya ɗaya.

**Shin Sapling ya tsufa yanzu da yake akwai Orchard?**
Dukansu sun taɓa kasancewa a kan cibiyar sadarwar; Orchard shi ne tsarin yanzu. Ra'ayoyin suna da alaƙa, saboda haka fahimtar ɗaya za ta taimaka muku ku fahimci ɗayan.

---

### Gwada fahimtarku

Wani aboki ya ce: “Tun da proof yana ɓoye adadin, ɓarawo zai iya cewa ƙimar abin da yake fitarwa ta fi ta abin da ya shigar, ya ƙirƙiri kuɗi kyauta.” Ta amfani da Sashe na 5, ku bayyana cikin jimloli biyu dalilin da ya sa hakan ba zai yi aiki ba. *(Amsa tana ƙasa.)*

<details><summary>Amsa</summary>

An ɓoye adadin, amma kowannensu yana cikin value commitment mai haɗuwa, kuma cibiyar sadarwa tana haɗa duk commitments na shigarwa sannan ta cire duk commitments na fitarwa; idan ƙimomin da aka ɓoye ba su daidaita ba, sakamakon ba zai rufe zuwa sifili ba, kuma **ba za a iya samar da ingantaccen tabbacin dijital mai ɗaurewa ba.** ɓarawo zai iya ɓoye *adadin*, amma ba zai iya sa ƙimomin da ba su daidaita su wuce binciken daidaito ba; saboda haka ba zai iya ƙirƙirar kuɗi kyauta ba tare da a gano hakan ta lissafi ba.
</details>

---

### Jerin maƙaloli, cikakke

Yanzu kun yi tafiya daga saɓani guda zuwa cikakken tsarin biyan kuɗi mai sirri:

![alt text](/content-images/cd8bbb40-57b8-4854-b9cf-97f2485d126a-8847fae521.webp)


Mataki na gaba da ya dace shi ne zurfafa bincike: yadda Groth16 da Halo 2 suke aiki a ciki, tarukan kafa amintattun ma'aunai, da'irorin Sapling da Orchard daki-daki, samar da maballai da adireshoshin karbar kudi masu bambance-bambance, da sauye-sauyen ƙa'idar a tsawon sabunta dokokin Zcash. Amma yanzu an kafa harsashin, kuma kowane ɗayan waɗannan batutuwa yana da inda zai jingina.

*Wannan wani ɓangare ne na jerin* Zcash daga Ka’idojin Farko *na [ZecHub](https://zechub.org). An ba da lasisi ƙarƙashin CC BY-SA 4.0.*
