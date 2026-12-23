# Lanƙwasa Elliptic: Inda Ake Samar Da Maɓallan Zcash da Commitments
##### Bincike na Asali daga [Annkkitaaa](https://github.com/Annkkitaaa)

![alt text](/content-images/image-10-c1097b22d7.webp)

### Hanya ta hanya ɗaya da aka gina daga maki a kan lanƙwasa

> **Jerin:** *Zcash daga Ka’idoji na Asali* . **Makala ta 2 . Lanƙwasar Elliptic**
> **Masu sauraro:** masu farawa. Abin da muka ɗauka kun sani kawai shi ne [Makala ta 1 (filayen ƙarshe)](../article-1/article-1-finite-fields): lissafin da ke zagayawa a ma’aunin wani adadi na farko. Ba a buƙatar wani ilimi na baya.
> **Abin da za ku koya:** fahimta mai sauƙi amma daidai game da lanƙwasar elliptic, “ƙofar tarko” da ke sa ta amfani, da kuma yadda Zcash ke mayar da ita maɓallai da commitments.

[Makala ta 1](../article-1/article-1-finite-fields) ta ba mu ingantaccen filin gwaji na lissafi: filin ƙarshe. Amma filin shi kaɗai lambobi ne kawai. Domin gina maɓallai da “ambulan da aka rufe” na [Makala ta 0](../article-0/article-0-shielded-transaction), Zcash na buƙatar wani abu mai irin wahalar da hanya ɗaya ke da ita: mai sauƙin lissafawa zuwa gaba, amma kusan ba zai yiwu a juya baya ba. Wannan abin shi ne **lanƙwasar elliptic**. Wannan makala za ta gina ta tun daga tushe, fahimta kafin algebra.

---

## 1. Me ya sa ya kamata ku damu?

Kowane tsarin sirrin kudi yana buƙatar **hanya ta hanya ɗaya**: aiki mai sauƙin bi zuwa gaba, amma kusan ba zai yiwu a bi shi zuwa baya ba.

Ga dalili. **Maɓallin sirrinku** lamba ce da kuke ɓoyewa. Ana samar da **maɓallin jama'a** (da adireshin karɓar kuɗi) daga gare ta, sannan a nuna wa kowa. Tsaron tsarin gaba ɗaya ya ta’allaka ne kan abu guda: *idan an ba mutum maɓallin jama'a, babu wanda zai iya yin lissafin baya har ya gano maɓallin sirrinku.* Idan za su iya, za su iya kashe kuɗinku.

Don haka muna buƙatar aiki na lissafi inda:

- zuwa **gaba** (sirri -> jama'a) yake da sauri da sauƙi, amma
- zuwa **baya** (jama'a -> sirri) yake da wuya matuƙa, ta yadda duk kwamfutocin duniya za su kasa kammala shi ko da sun yi aiki har ƙarshen rayuwar sararin samaniya.

Yawaita lambobi a filin ƙarshe na yau da kullum bai isa ba; rarrabawa tana warware shi nan take (wannan shi ne ainihin dalilin Makala ta 1). Muna buƙatar abu marar maɓallin “warwarewa” mai sauƙi. Lanƙwasar elliptic tana samar da wannan daidai, kuma a matsayin ƙari, makanta ta haɗu ta hanyar da ta dace ƙwarai da gina commitments. Mu ga yadda.

---

## 2. Fahimtar farko: lanƙwasar da za ku iya “haɗa” makanta

Ku manta da sirrin lissafi na ɗan lokaci. **Lanƙwasar elliptic** ita ce tarin maki `(x, y)` da ke cika wata ma'auni mai kama da:

```
y^2 = x^3 + ax + b
```

A kan lambobi na yau da kullum tana kama da lanƙwasa mai santsi, saukarwa da tashi, sau da yawa da madauwari mai zagaye da wutsiyoyi biyu:

![alt text](/content-images/image-14-1d2e8c25d2.webp)

Abin da ke ba da mamaki da gaske shi ne: **za ku iya “haɗa” maki biyu a kan wannan lanƙwasa ku sami maki na uku a kan lanƙwasa ɗin.** Wannan ba haɗa ma'aunan maki na yau da kullum ba ne. Ƙa'ida ce ta zane, kuma ta fi sauƙin *gani* fiye da bayyanawa.

### Ƙa’idar layin haɗi (haɗa maki biyu mabambanta)

Domin haɗa `P + Q`:

1. Zana madaidaicin layi da ya ratsa `P` da `Q`.
2. Wannan layin zai taɓa lanƙwasar a wani wuri guda ɗaya. A kira shi `R*`.
3. **Mayar da siffar `R*` ta haye layin kwance.** Wannan siffar da aka mayar ita ce amsar, `P + Q`.

![alt text](/content-images/image-11-61f3df1989.webp)

### Ƙa’idar layin tangent (haɗa maki da kansa)

Domin lissafa `P + P` (wanda ake rubutawa `2P`), babu maki na biyu da za a zana layi ya ratsa, saboda haka sai a yi amfani da layin **tangent** a `P`, sannan a bi irin tsarin “maki na uku, sai a mayar da siffarsa.”

Wannan shi ne duk aikin. Ƙa’idojin zane guda biyu. Da su, maki na lanƙwasar elliptic suna samar da abin da masana lissafi ke kira **rukuni**: tarin abubuwa masu “haɗawa” mai bin ƙa’ida. Har ma yana da “sifili.”

### Maki a marar iyaka (sifilin lanƙwasa)

Kowane tsarin lambobi yana buƙatar `0`, abin da ba ya canza komai idan aka haɗa shi da wani abu. A kan lanƙwasar elliptic, wani maki na musamman da ake kira **maki a marar iyaka** ne ke yin wannan aiki, kuma ana rubuta shi `O`. Kuna iya tunaninsa a matsayin “mai nisa marar iyaka zuwa sama,” inda layukan tsaye suke haɗuwa. Haɗa `O` da kowane maki ba ya sauya shi, kamar dai an haɗa `0`.

---

## 3. Daga zane zuwa filin ƙarshe

Lanƙwasa mai santsi da ke sama ita ce *fahimtar farko*. Amma Zcash ba ya amfani da lambobi na gaske (suna zagayawa kuma suna bayyana girma, kamar yadda aka faɗa a Makala ta 1). Yana amfani da lanƙwasar elliptic **a kan filin ƙarshe**: ma'auni ɗaya `y^2 = x^3 + ax + b`, amma ana yin duk lissafi bisa saura idan an raba da adadi na farko.

Idan aka yi haka, kyakkyawar lanƙwasar tana tarwatsewa ta zama **warwatsewar ɗigo-ɗigo da ba su haɗu ba**, ɗigo ɗaya ga kowane `(x, y)` nau'i-nau'i da ke cika ma'aunin bayan an yi lissafi bisa mod `p`. Ba ta ƙara kama da lanƙwasa ko kaɗan. Amma ga muhimmin abu:

> **Algebra na ƙa’idar layin haɗi da tangent har yanzu yana aiki daidai.** Waɗannan ma’aunai guda ɗaya da suka gano `P + Q` ta hanyar zane yanzu suna lissafa shi ta hanyar amfani da filin ƙarshe. Ɗigogin har yanzu suna samar da rukuni, mai `0` ɗaya (maki a marar iyaka).

Mu ga misali ƙarami da aka tabbatar sarai.

### Cikakkiyar lanƙwasa, lissafinta daidai

A ɗauki `y^2 = x^3 + 2x + 2` a kan filin ƙarshe `F_17`. Idan aka lissafa kowane maki da ya dace, ana samun **maki 18, tare da maki a marar iyaka = jimilla 19.** Ga wasu daga cikinsu:

```
(0,6) (0,11) (3,1) (3,16) (5,1) (5,16) (6,3) (6,14) (7,6) (7,11) ...
```

Yanzu zaɓi maki `G = (5, 1)`, sannan ku ci gaba da haɗa shi da kansa. Ku lura da abin da ke faruwa (an lissafa kowane layi da ke ƙasa, ba a yi zato ba):

| Mataki | Maki | Mataki | Maki |
|---|---|---|---|
| `1G` | (5, 1) | `11G` | (13, 10) |
| `2G` | (6, 3) | `12G` | (0, 11) |
| `3G` | (10, 6) | `13G` | (16, 4) |
| `4G` | (3, 1) | `14G` | (9, 1) |
| `5G` | (9, 16) | `15G` | (3, 16) |
| `6G` | (16, 13) | `16G` | (10, 11) |
| `7G` | (0, 6) | `17G` | (6, 14) |
| `8G` | (13, 7) | `18G` | (5, 16) |
| `9G` | (7, 6) | `19G` | **O (marar iyaka)** |
| `10G` | (7, 11) | | |

Abubuwa biyu da ya kamata ku lura da su:

- Yana **ziyartar dukkan maki 18 na zahiri, sannan ya sauka a kan `O` a mataki na 19**, daga nan zai maimaita har abada. Maki na farawa `G` yana “samar da” rukunin gaba ɗaya, saboda haka muna kiransa **janareta**.
- Rukunin yana da ingantaccen tsari: misali `1G + 2G = (5,1) + (6,3) = (10,6)`, wanda yake daidai da `3G`. Haɗawar tana da daidaito a ciki, kamar yadda tsarin rukuni yake buƙata.

---

## 4. Ƙofar tarko: ninkawa ta scalar

Wannan tebur na `1G, 2G, 3G, ...` shi ne zuciyar komai. Maimaita haɗa maki da kansa ana kiransa **ninkawa ta scalar**: maki `kG` na nufin “an haɗa `G` da kansa sau `k`.”

Ga abin mamaki. Ku yi la’akari da hanyoyi biyu:

| Hanya | Tambaya | Wahala |
|---|---|---|
| **Gaba** | Idan aka ba da `k` da `G`, a lissafa `kG` | **Mai sauƙi.** Ko da `k` sun kai girma na ban mamaki, wata dabara mai suna *ninka da ƙara* tana kaiwa ga sakamakon cikin matakai ɗari kaɗan |
| **Baya** | Idan aka ba da `G` da `kG`, a gano `k` | **Kusan ba zai yiwu ba** a kan lanƙwasar sirrin lissafi ta zahiri |

Wannan bambancin shi ne **hanya ta hanya ɗaya** da muke buƙata a Sashe na 1. Matsalar baya (“wane `k` ne ya samar da wannan maki?”) ana kiranta **Matsalar Logarithm Mai Wuya ta Lanƙwasar Elliptic (ECDLP)**, kuma a kan lanƙwasar da Zcash ke amfani da ita, babu wata sananniyar hanya da za ta warware ta kafin ƙarshen rayuwar sararin samaniya.

![alt text](/content-images/image-12-86b9ace6cb.webp)

> A kan lanƙwasar `F_17` ta wasan yara, za ku iya kawai karanta `k` daga tebur, domin tana da maki 19 kaɗai. Lanƙwasar zahiri tana da kusan maki `2^(255)`. Teburin zai fi yawan layukansa adadin zarra a sararin samaniya, saboda haka “karanta sakamakon daga tebur” ba zaɓi ba ne. Ƙaramin girman ne ke sa lanƙwasar wasan yara ta zama abin koyarwa, kuma shi ne ya sa ba ta da tsaro.

---

## 5. Yadda ake samar da maɓallai (sakamakon ƙarshe)

Yanzu muna da duk abin da ake buƙata don bayyana maɓallin sirrin lissafi na zahiri, kuma abin yana da sauƙin ban mamaki:

> **Zaɓi lambar sirri `k`. Buga maki `kG`. Shi ke nan.**
> `k` shi ne **maɓallin sirrinku**. `kG` shi ne **maɓallin jama'arku**. Hanya ta hanya ɗaya (ECDLP) tana tabbatar da cewa babu wanda zai iya mayar da `kG` zuwa `k`.

Wannan ra’ayi guda ɗaya, *maɓallin jama'a scalar ne na sirri da aka ninka da tsayayyen janareta*, shi ne tushen maɓallan kashe kuɗi na Zcash, viewing keys, da adireshoshin karɓar kuɗi. Cikakken tsarin maɓalli yana ƙara wasu matakai a kansa, amma kowane reshe yana girma daga wannan tushe.

### Ƙari: dalilin da ya sa maki na lanƙwasa suka dace da commitments

Ku tuna da “ambulan da aka rufe” (commitment) na Makala ta 0, wanda ya kamata ya **ɓoye** abin da ke cikinsa amma kuma ya kasance **ba zai yiwu a ƙirƙira na bogi ba**. Lanƙwasar elliptic tana ba mu hanya mai sauƙi ta gina ɗaya. A ɗauki maki biyu na janareta da aka zaɓa tun farko kuma aka bayyana ga kowa `G` da `H`, wata ƙima ta sirri `v`, da lambar ɓoye ta bazata `r`, sannan a samar da:

```
Commitment  =  v.G  +  r.H
```

Wannan **commitment na Pedersen** ne, kuma yana da halaye biyu da muke so:

- **Ɓoyewa:** `r` ta bazata tana yaɗa sakamakon a ko’ina cikin lanƙwasar, don haka maki ba ya bayyana komai game da `v`.
- **Kullewa:** ECDLP yana sa kusan ba zai yiwu a sami wata `(v, r)` dabam da za ta ba da maki ɗaya ba, saboda haka ba za ku iya sauya ra’ayinku game da abin da kuka kulle ba.

Wani ƙarin amfani kuma zai zama mai matuƙar daraja daga baya: waɗannan commitments **ana iya haɗa su**. Commitment na `v_1` da commitment na `v_2` suna zama ingantaccen commitment na `v_1 + v_2`. Wannan hali na “homomorphic” shi ne yadda Zcash za ta tabbatar daga baya cewa kuɗin da ke **shiga** mu'amalar kudi ya yi daidai da kuɗin da ke **fita**, ba tare da bayyana wani adadi ba. Za mu yi amfani da wannan a kusan Makala ta 6.

---

## 6. Inda wannan yake a cikin Zcash

Alamun yatsu suna da tabbatattun misalai da za a iya bincikawa.

| Tsarin Zcash | Lanƙwasar da ake amfani da ita | Aiki |
|---|---|---|
| **Sapling** (na baya) | **BLS12-381** tare da wata lanƙwasa da aka saka a cikinta mai suna **Jubjub** | BLS12-381 yana ɗauke da tsarin proof; an gina Jubjub bisa scalar field na BLS12-381 domin ayyukan maɓalli da commitment su kasance marasa tsada *a cikin* proof na zero-knowledge |
| **Orchard** (na yanzu) | **Pallas** da **Vesta** (zagaye na “Pasta”) | Pallas yana ɗauke da maɓallai da commitments na Orchard; an tsara haɗin Pallas/Vesta musamman domin sa proofs na ci gaba su yi aiki cikin inganci |

Dalilan da ya sa ake “saka” lanƙwasa ɗaya a cikin filin wata lanƙwasa, da kuma dalilin da ya sa *zagaye* na lanƙwasa biyu yake da amfani, suna da muhimmanci ƙwarai, amma za a yi bayani a kansu a makalolin tsarin proof. A yanzu, muhimmin sakon a bayyane yake: **kowane maɓallin Zcash scalar ne da aka ninka da janareta, kuma kowane commitment na Zcash jimillar maki ne na lanƙwasa**, a kan ɗaya daga cikin waɗannan lanƙwasar da aka ambata.

![alt text](/content-images/image-13-ffdd703c60.webp)

---

## 7. Bayani na gaskiya game da sauƙaƙawar da aka yi

Mun yi wasu sauƙaƙawa domin a karanta wannan cikin sauƙi. Mun yi amfani da tsarin **short Weierstrass** (`y^2 = x^3 + ax + b`); ana yawan rubuta lanƙwasar Zcash a wasu siffofi makamantansu (Jubjub lanƙwasa ce ta *twisted Edwards*) da aka zaɓa saboda inganci da tsaro, amma ra’ayin rukuni iri ɗaya ne. Ba mu bayyana ma’aunai na ainihi na haɗa maki ba (su ne sigar algebra ta “maki na uku, sai a mayar da siffarsa”), kuma mun bar wasu batutuwa kamar tsarin maki na lanƙwasa, cofactors, da “pairings,” waɗanda suke da muhimmanci a makalolin tsarin proof. Babu ɗaya daga cikin waɗannan da ke sauya fahimtar farko; suna ƙara fayyace ta ne.

---

## 8. Taƙaitawa

- Tsarin sirrin kudi yana buƙatar **hanya ta hanya ɗaya**: mai sauƙi zuwa gaba, mai wuya matuƙa zuwa baya. Lanƙwasar elliptic tana samar da ɗaya.
- **Lanƙwasar elliptic** ita ce tarin maki masu cika `y^2 = x^3 + ax + b`, kuma ana iya **haɗa** makantunta bisa ƙa’idar zane ta **layin haɗi da tangent**, tare da **maki a marar iyaka** na musamman da ke aiki a matsayin sifili.
- A kan **filin ƙarshe**, lanƙwasar tana zama warwatsewar ɗigo-ɗigo, amma haɗawar iri ɗaya tana aiki kuma maki suna samar da **rukuni**. (Misali tabbatacce: `y^2 = x^3 + 2x + 2` a kan `F_17` tana da maki 19, kuma `G = (5,1)` yana samar da su duka.)
- **Ninkawa ta scalar** `kG` mai sauƙin lissafawa ce amma kusan ba zai yiwu a juya ta ba: **ECDLP**. Wannan ita ce ƙofar tarko.
- **Maɓallai:** maɓallin sirri `k`, maɓallin jama'a `kG`. **Commitments:** Pedersen suna samar da `v.G + r.H`, wanda ke ɓoyewa, kullewa, kuma ana iya **haɗa shi**.
- A cikin **Zcash**, Sapling yana amfani da **BLS12-381 + Jubjub**, sannan Orchard yana amfani da lanƙwasar **Pallas/Vesta (Pasta)**; kowane maɓalli da commitment yana kan waɗannan.

---

## Ƙamus

| Kalma | Ma'ana cikin Turanci mai sauƙi |
|---|---|
| **Elliptic curve** | Maki da ke cika `y^2 = x^3 + ax + b`, tare da wata “haɗawa” ta musamman ta maki |
| **Point addition** | Ƙa’idar layin haɗi da tangent: layi tsakanin maki biyu, a ɗauki inda ya taɓa a karo na uku, sannan a mayar da siffa |
| **Point at infinity (`O`)** | “Sifili” na lanƙwasa; haɗa shi ba ya sauya komai |
| **Generator (`G`)** | Maki na tushe wanda ninkawarsa a kai a kai ke rufe rukunin gaba ɗaya |
| **Scalar multiplication (`kG`)** | Haɗa `G` da kansa sau `k`; mai sauƙi zuwa gaba, mai wuya a juya |
| **ECDLP** | Matsala mai wuya ta gano `k` daga `kG`; tushen tsaro |
| **Pedersen commitment** | `v.G + r.H`; ambulan da aka rufe wanda ke ɓoyewa, kullewa, kuma ana iya haɗa shi |

---

## Tambayoyi da Amsoshi

**Me ya sa lanƙwasa, maimakon manyan lambobi bisa mod na adadi na farko kawai?**
Dukansu na iya samar da hanya ta hanya ɗaya, amma lanƙwasar elliptic tana samun tsaro iri ɗaya da ƙananan maɓallai da ayyuka masu sauri, kuma lissafin maki ya dace ƙwarai da commitments.

**An tabbatar da cewa ECDLP yana da wuya?**
Ba a *tabbatar* da cewa ba zai yiwu ba, amma shekaru da dama na bincike mai zurfi ba su gano wata hanya mai inganci ta kai hari kan lanƙwasar da aka zaɓa da kyau ba. Tsaron yana dogara da wannan zato da aka gwada sosai.

**Shin kwamfuta mai ƙididdigar quantum za ta iya karya wannan?**
Kwamfuta mai ƙididdigar quantum mai ƙarfi sosai za ta iya karya ECDLP. Wannan damuwa ce da aka sani a nan gaba a faɗin masana’antar, kuma fannin bincike ne mai aiki; lanƙwasar yau har yanzu tana da tsaro daga kwamfutocin gargajiya.

**Me ya sa Zcash ke amfani da lanƙwasa fiye da ɗaya?**
Ayyuka mabambanta. Lanƙwasa ɗaya tana ɗauke da tsarin proof na zero-knowledge; wata kuma (da aka saka a cikin filin ta farko) tana sa ayyukan maɓalli da commitment a cikin proof su yi inganci. Makaloli na gaba za su bayyana dalilin da ya sa wannan haɗin yake da muhimmanci.

---

### Gwada fahimtarku

Ta amfani da teburin da aka tabbatar a Sashe na 3, menene `9G + 10G` a kan lanƙwasarmu ta wasan yara? Kuma mene ne amsar ke gaya muku game da `G`? *(Amsa tana ƙasa.)*

<details><summary>Amsa</summary>

`9 + 10 = 19`, kuma mun ga cewa `19G = O`, wato maki a marar iyaka. Saboda haka `9G + 10G = O`. Wannan yana nufin `10G` shi ne **korau** (kishiyar haɗawa) na `9G`: maki biyu da haɗawarsu ke ba da maki “sifili.” A kan lanƙwasa, korau na maki shi ne siffarsa da aka madubi ta haye layin x, kuma hakika `9G = (7,6)` da `10G = (7,11)` suna da `x` iri ɗaya, kuma ƙimomin `y` nasu idan aka haɗa suna ba da `17 = 0 (mod 17)`. Tsarin yana da daidaito ƙwarai, kuma wannan shi ne ainihin abin da “rukuni ne” yake tabbatarwa.
</details>

---

### Abin da ke gaba

**Makala ta 3 . Hashing da commitments:** za mu buɗe “ambulan sihiri da aka rufe” yadda ya kamata. Yanzu kun ga wata hanya ta gina commitment daga maki na lanƙwasa; a gaba za mu tambayi abin da ɓoyewa da kullewa ke nufi, mu san ayyukan hash, sannan mu danganta su da commitments na note da ke zama ginshiƙin kowace Zcash payment.

*Wannan na cikin jerin* Zcash daga Ka’idoji na Asali *na* [ZecHub](https://zechub.org). *An ba da lasisi ƙarƙashin CC BY-SA 4.0.*
