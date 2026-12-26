# Hashing da Alkawuran Sirri: Sihirtaccen Ambulan da Aka Rufe
##### Bincike na Asali daga [Annkkitaaa](https://github.com/Annkkitaaa)

![alt text](/content-images/image-15-0c16784b27.webp)

### Yadda ake kulle sirri a bainar jama'a ba tare da yiwuwar yin ƙarya a kansa ba

> **Jerin:** *Zcash daga Tushen Farko* . **Makala ta 3 . Hashing da Alkawuran Sirri**
> **Masu sauraro:** sabbin masu koyo. Za mu gina a kan [Makala ta 1 (filayen ƙididdiga masu iyaka)](../article-1/article-1-finite-fields) da [Makala ta 2 (lanƙwasassun layuka)](../article-2/article-2-elliptic-curves), amma ana iya fahimtar ainihin manufar ita kaɗai.
> **Abin da za ku fahimta:** bayyanannen fahimtar ayyukan hash, ainihin ma'anar “ɓoyewa” da “ɗaurewa”, da yadda Zcash ke gina alkawuran sirrin kimar kudi ta sirri waɗanda ke zama tushen kowane biyan kudi na sirri.

A cikin [Makala ta 0](../article-0/article-0-shielded-transaction) mun bayyana “ambulan sihirtacce da aka rufe”: wani abu da za ku iya manna wa a kan allo na jama'a wanda ke tabbatar da cewa ambulan yana nan yayin da yake ɓoye abin da ke ciki, kuma ba za ku iya musanya shi daga baya ba. Mun yi alƙawarin bayyana yadda hakan zai yiwu. Wannan ita ce makalar. Muna buƙatar abubuwa biyu: **ayyukan hash** da **commitment**.

---

## 1. Me ya sa ya kamata ku damu?

Ku yi tunanin kun yi hasashen sakamakon zaɓe kuma kuna son tabbatarwa, *daga baya*, cewa kun faɗi hasashen tun da wuri. Ba za ku iya kawai sanar da hasashenka ba (domin hakan na iya shafar mutane, ko ya jawo zargin cewa kun canza shi). Kuma ba za ku iya ɓoye shi gaba ɗaya ba (domin ba za ku iya tabbatar da komai daga baya ba).

Abin da kuke buƙata shi ne hanyar da za ku **kulle ƙima yanzu a bainar jama'a, ta yadda:**

- babu wanda zai iya gano abin da kuka kulle (zai kasance sirri a yanzu), kuma
- daga baya, idan kuka bayyana shi, **ba za ku iya yin ƙarya** game da abin da yake ba.

Ana kiran wannan na'ura ta “kulle yanzu, bayyana daga baya, ba tare da ƙarya ba” **alkawarin sirri**, kuma tana ko'ina a cikin Zcash. Ana kulle ƙimar Kimar kudi ta sirri da mai ita cikin alkawarin sirri a daidai lokacin da aka ƙirƙiri Kimar kudi ta sirri. Don gina alkawuran sirri, da farko muna buƙatar babban kayan aikinsu: aikin hash.

---

## 2. Fahimtar asali: sawun yatsa na bayanai

**Aikin hash** yana ɗaukar kowane irin bayanai, ko harafi guda ne ko ɗakin karatu gaba ɗaya, sannan ya matse su zuwa gajeriyar jerin haruffa masu tsayayyen tsawo da ake kira **digest** ko **hash**. Ku ɗauke shi a matsayin **sawun yatsa na bayanai.**

![alt text](/content-images/image-16-52fdf62c87.webp)

Kyakkyawan sawun yatsa na ƙididdigar sirri yana da siffofi huɗu. Ku ɗauke su a matsayin fahimta ta asali, ba ƙa'idojin lissafi ba:

| Sifa | Ma'ana a sauƙaƙe | Dalilin muhimmancinta |
|---|---|---|
| **Mai ba da sakamako iri ɗaya** | Shigarwa iri ɗaya koyaushe tana ba da sawun yatsa iri ɗaya | Za ku iya sake duba sawun yatsa a kowane lokaci |
| **Mai saurin lissafawa** | Lissafa sawun yatsan yana da sauri | Yana da amfani a aikace a ko'ina |
| **Mai hanya ɗaya (mai jure gano shigarwa ta asali)** | Idan aka ba ku sawun yatsa, ba za ku iya gano shigarwar da ta samar da shi ba | Yana ɓoye ainihin bayanan |
| **Mai jure haɗuwa** | Ba za ku iya gano shigarwa biyu mabambanta masu sawun yatsa iri ɗaya ba | Babu wanda zai iya ƙirƙirar daidaiton ƙarya |

Akwai kuma wani hali guda ɗaya da ke sa sawun yatsa ya zama kamar sihiri:

### Tasirin bala'i (wanda aka tabbatar)

Ku canza shigarwar da ɗan ƙaramin abu, sai sawun yatsan ya **canza gaba ɗaya**, ba tare da kamanceceniya da na baya ba. Ga ainihin sawun yatsan SHA-256 guda biyu na saƙonni da suka bambanta da harafi guda:

```
H("Pay Bob 5 ZEC") = 6e2dc1a954c70cc865f18ea8cb70b7b56eeaf6ca42b380824a55d65dc342f34b
H("Pay Bob 6 ZEC") = 76abc346d8d3053f76a9ae18b617af71f02729a73ec6a51732d2d94934e4217f
```

Daga cikin lambobin hexadecimal 64, **59 sun bambanta.** An shigar da harafi guda, sai aka samu sawun yatsa marar alaƙa ko kaɗan. Wannan ne ya sa ba za ku iya tura shigarwa a hankali zuwa wani sawun yatsa da kuke so ba: babu wata alama ta “ƙara kusanto / ƙara nisa” da za ku bi.

---

## 3. Daga sawun yatsa zuwa alkawarin sirri

Ga wata dabara mai jan hankali amma ba ta aiki: don yin alkawari kan ƙimar sirri `v`, kawai ku wallafa sawun yatsanta `H(v)`.

Wannan yana **ɗaure** ku yadda ya kamata (ba za ku iya daga baya da'awar wata `v` daban ba, domin hakan na buƙatar samun haɗuwa). Amma **ba ya ɓoyewa.** Idan akwai ƙananan adadin ƙimomin da za a iya zaɓa, maharin zai iya lissafa sawun yatsan kowace ƙima sannan ya kwatanta su. Kuna yin alkawari kan “eh” ko “a'a”? Zai lissafa hash ɗin duka biyun kuma ya gano nan take wanda kuka zaɓa. Abin da ya taimaka mana a ɗan lokaci kaɗan, wato samun sakamako iri ɗaya koyaushe, yanzu yana tona sirrin.

Maganin yana cikin kalma ɗaya: **bazuwar ƙima.**

> **Alkawarin sirri sawun yatsan ƙimar ku ne da aka haɗa da sabuwar lambar bazuwar:**
> `commitment = H(v, r)` inda `r` ita ce ƙimar “makantarwa” ta sirri, bazuwar.

Yanzu `v` iri ɗaya yana samar da alkawarin sirri mai kamanni daban-daban a kowane lokaci, domin `r` ya bambanta. A ƙarshe, siffofin biyu da muke buƙata suna aiki:

![alt text](/content-images/image-17-3ec4617665.webp)

Don **buɗe** (bayyana) alkawarin sirrin daga baya, ku wallafa `v` da `r`; kowa zai sake lissafa `H(v, r)` ya duba ko ya yi daidai. An riga an kulle ku. Wannan shi ne ainihin ambulan sihirtacce da aka rufe na Makala ta 0.

> **Abubuwa biyu da za ku riƙe har abada:** *ɗaurewa* tana samuwa ne saboda aikin hash yana jure haɗuwa; *ɓoyewa* kuma tana samuwa ne saboda ƙimar makantarwa ta bazuwar `r`.

---

## 4. Hanyoyi biyu na gina ambulan

Akwai hanyoyi biyu da aka fi amfani da su, kuma Zcash tana amfani da su duka.

| | **Alkawarin sirri bisa hash** | **Alkawarin sirri na Pedersen** (daga Makala ta 2) |
|---|---|---|
| Hanya | `H(v, r)` | `v.G + r.H` (maki a kan lanƙwasa) |
| Abin da ke ɓoyewa | `r` na bazuwar | `r` na bazuwar |
| Abin da ke ɗaurewa | juriyar haɗuwa | tarkon lanƙwasasshen layi (ECDLP) |
| Iko na musamman | mai sauƙi kuma mai sauri | alkawuran sirrin **ana iya haɗa su** (homomorphic) |

Dalilin muhimmancin layin ƙarshe shi ne, alkawuran sirri na Pedersen suna da matuƙar muhimmanci a cikin Zcash. Domin `commit(v_1) + commit(v_2)` ingantaccen `commit(v_1 + v_2)` ne, tsarin zai iya tabbatar daga baya cewa **kuɗin da suka shiga sun yi daidai da waɗanda suka fita** ta hanyar haɗa alkawuran sirri, ba tare da bayyana ko da adadi guda ba. Za mu yi amfani da wannan bayani a Makala ta 6.

---

## 5. Wani muhimmin bayani mai dabara game da Zcash: hashing da ya dace da ZK

Ga wata fahimta da gabatarwa da yawa ke wucewa, kuma ita ce ainihin batun “lissafi ya haɗu da aikin injiniya” da ya dace a haskaka.

SHA-256 babban sawun yatsa ne don sarrafa kwamfuta na yau da kullum. Amma Zcash ba ya *lissafa* hash kawai; dole ne ya **tabbatar a cikin proof na zero-knowledge cewa an lissafa hash ɗin yadda ya dace** (Makala ta 5 za ta bayyana dalili). Ga ƙalubalen: proof na zero-knowledge yana aiki da harshen **lissafi a kan filayen ƙididdiga masu iyaka** (Makala ta 1), alhali SHA-256 an gina shi ne da ayyukan bit (matsarwa, AND, XOR). Bayyana duk waɗannan ayyukan bit ta amfani da lissafin filaye yana da tsada ƙwarai, yana sa proof ya zama babba da jinkirin aiki.

Saboda haka, ƙwararrun cryptography na Zcash sun ƙirƙiri ayyukan hash waɗanda tsarin cikinsu **tuni lissafin filaye ne**, don tabbatar da su ya zama mai araha:

![alt text](/content-images/image-18-89ade807ad.webp)

Wannan matsin aikin injiniya guda ɗaya, *“dole ne tabbatarwa ta kasance mai araha,”* shi ne dalilin da ya sa Zcash ta ƙirƙira ta kuma karɓi ayyukan hash na musamman maimakon amfani da SHA-256 a ko'ina.

---

## 6. Inda wannan yake a cikin Zcash

Zcash ta yi amfani da hash daban-daban a tsarukanta, kowannensu an zaɓe shi bisa aikin da zai yi:

| Tsari | Hash ɗin da aka yi amfani da su | Inda aka yi amfani da su |
|---|---|---|
| **Sprout** (na farko) | **SHA-256** | Alkawuran sirrin Kimar kudi ta sirri da bishiyar |
| **Sapling** | **Hash na Pedersen**, tare da **BLAKE2** | Pedersen don alkawuran sirrin Kimar kudi ta sirri da bishiyar Merkle; BLAKE2 don samar da makullai da alamomin hana sake kudi |
| **Orchard** (na yanzu) | **Sinsemilla**, tare da **Poseidon** | Sinsemilla don alkawuran sirrin Kimar kudi ta sirri da bishiyar Merkle; Poseidon don alamar hana sake kudi; an tsara dukkansu don da'irorin lissafi |

Sunayen da ya kamata ku gane su ne **Pedersen** da **Sinsemilla** (hash irin na alkawari da aka gina daga maki na lanƙwasasshen layi, don haka suna da ikon “ana iya haɗa su” kuma tabbatar da su ba ya da tsada) da kuma **Poseidon** (hash na lissafin filaye da aka ƙera musamman don da'irorin zero-knowledge). Lokacin da Makala ta 0 ta ce an rufe abin da ke cikin Kimar kudi ta sirri a cikin alkawarin sirri, *wannan* ne tsarin da ke yin rufewar.

Saboda haka, tambayar da muka bari a buɗe daga Makala ta 0, *“Ta yaya ambulan da aka rufe zai iya ɓoye abin da ke ciki amma ya zama ba zai yiwu a ƙirƙira shi da ƙarya ba?”*, yanzu an amsa ta: **ɓoyewa tana samuwa ne daga ƙimar makantarwa ta bazuwar, ɗaurewa kuma daga juriyar haɗuwa ko tarkon lanƙwasasshen layi.**

---

## 7. Bayanin gaskiya

Mun sauƙaƙa bayani domin ya kasance a sarari. Tsarukan alkawuran sirri na ainihi suna fayyace yadda ake tsara `v` da `r` da kuma waɗanne janareto ake amfani da su; “ɓoyewa” da “ɗaurewa” kowannensu yana da nau'o'i daban-daban (cikakke ko na ƙididdiga) masu takamaiman ma'anar tsaro; kuma ba mu nuna tsarin cikin Pedersen, Sinsemilla, ko Poseidon ba. Babu ɗaya daga cikin waɗannan da ke sauya ainihin fahimtar: alkawarin sirri sawun yatsa ne da bazuwar ƙima, wanda ke ɓoyewa a yanzu kuma yana ɗaurewa har abada. Za a dawo kan cikakkun bayanai, a nuna su, idan makalar tsarin ta buƙace su.

---

## 8. Taƙaitawa

- **Aikin hash** shi ne **sawun yatsa na bayanai**: yana ba da sakamako iri ɗaya koyaushe, yana da saurin lissafawa, mai hanya ɗaya ne, yana jure haɗuwa, kuma yana da **tasirin bala'i** (an shigar da bit guda, sai aka samu sawun yatsa mabambanta gaba ɗaya).
- **Alkawarin sirri** yana ba ku damar **kulle ƙima a bainar jama'a yanzu kuma ku bayyana ta daga baya ba tare da yiwuwar yin ƙarya ba.**
- Wallafa sawun yatsa kai tsaye `H(v)` yana ɗaurewa amma **ba ya ɓoyewa.** Ƙara ƙimar makantarwa ta bazuwar, `H(v, r)`, yana gyara wannan: **ɓoyewa tana samuwa ne daga `r`, ɗaurewa kuma daga juriyar haɗuwa.**
- Zcash tana amfani da alkawuran sirri **bisa hash** da na **Pedersen**; alkawuran sirri na Pedersen kuma **ana iya haɗa su**, abin da Makala ta 6 za ta yi amfani da shi don tabbatar da daidaiton ƙima a ɓoye.
- Domin dole ne a **tabbatar da** hash a cikin proof na zero-knowledge, Zcash tana amfani da hash **da ya dace da ZK** da aka gina daga lissafin filaye (**Pedersen**, **Sinsemilla**, **Poseidon**) maimakon amfani da SHA-256 a ko'ina.

---

## Ƙamus

| Kalma | Ma'anarta a sauƙaƙe |
|---|---|
| **Hash function** | Yana matse kowane irin bayanai zuwa gajeren sawun yatsa mai tsayayyen tsawo (digest) |
| **Digest** | Sawun yatsa da aikin hash ya samar |
| **Preimage resistance** | Ba za a iya juya digest don gano shigarwarsa ta asali ba (mai hanya ɗaya) |
| **Collision resistance** | Ba za a iya gano shigarwa biyu masu digest iri ɗaya ba |
| **Avalanche effect** | Ɗan canjin shigarwa yana sauya digest gaba ɗaya |
| **Commitment** | Kulle ƙima a yanzu, bayyana ta daga baya, ba tare da yiwuwar yin ƙarya ba |
| **Blinding factor (`r`)** | Sabuwar lambar bazuwar da ke sa alkawarin sirri ya ɓoye |
| **ZK-friendly hash** | Hash da aka gina daga lissafin filaye domin tabbatar da shi ya zama mai araha |

---

## Tambayoyin da ake yawan yi

**Me ya sa ba za a ɓoye ƙimar kai tsaye ba maimakon yin alkawari a kanta?**
Rufaffen bayanai yana nufin *sirrin da za ku iya warwarewa daga baya*. Alkawarin sirri yana nufin *ɗaurewa*: tabbacin cewa ba za ku iya sauya amsarku daga baya ba. Ayyuka daban-daban ne.

**Idan alkawuran sirri suna ɓoye ƙimar, ta yaya kowa zai duba ƙa'idojin?**
Wannan aikin proof na zero-knowledge ne (Makala ta 5): Yana tabbatar da cewa ƙimar da aka ɓoye ta bi ƙa'idojin ba tare da bayyana ta ba.

**Shin SHA-256 ya lalace ne, da yake Zcash ba ya amfani da shi a wasu wurare?**
A'a. SHA-256 yana da kyau kuma Zcash har yanzu tana amfani da shi. Kawai dai yana da tsada a *tabbatar da shi a cikin da'ira*, shi ya sa aka ƙirƙiri hash da ya dace da ZK don wannan takamaiman aiki.

**Daga ina ƙimar `r` ta bazuwar take fitowa, kuma wa ke riƙe da ita?**
Ana samar da ita sabuwa a lokacin da aka ƙirƙiri Kimar kudi ta sirri, kuma mai Kimar kudi ta sirri ne ya san ta. Tana cikin abubuwan da ke sa kowace Kimar kudi ta sirri ta zama ta musamman kuma mai zaman kanta.

---

### Gwada fahimtarku

Kun yi alkawari kan hasashen zaɓenku ta amfani da `H(v, r)` kuma kun wallafa shi. Wani aboki ya nace cewa ku wallafa `H(v)` kaɗai domin sauƙaƙa al'amura. A jimla guda, me ya sa wannan ba dabara ce mai kyau ba idan sakamako biyu ne kawai za a iya samu? *(Amsar tana ƙasa.)*

<details><summary>Amsa</summary>

Idan sakamako biyu ne kawai, abokinku zai iya lissafa `H("win")` da `H("lose")` da kansa kawai sannan ya kwatanta su da digest ɗin da kuka wallafa, ya gano hasashenkun nan take. Hash kai tsaye yana ɗaurewa amma ba ya ɓoyewa; ƙimar `r` ta bazuwar ce ke hana wannan hari na gwadawa da kwatantawa.
</details>

---

### Abin da ke gaba

**Makala ta 4 . Bishiyoyin Merkle:** yanzu muna da alkawuran sirri miliyoyi da suka taru. Makala ta 4 za ta nuna yadda Zcash ke tsara su cikin bishiya guda wadda ƙaramin sawun yatsan tushenta ke wakiltar dukkan tarihin, da yadda za ku iya tabbatar da cewa Kimar kudi ta sirri taku tana cikin bishiyar ba tare da bayyana wacce ce ba. Wannan shi ne ainihin kamannin “allon jama'a” na Makala ta 0.

*Wani ɓangare ne na jerin* Zcash daga Tushen Farko *don [ZecHub](https://zechub.org). An ba da lasisi a ƙarƙashin CC BY-SA 4.0.*
