# Filayen Ƙarshe: Tsarin Lambobin da Ɓoyayyen Rubutu ke Aiki a Cikinsa
##### Bincike na Asali daga [Annkkitaaa](https://github.com/Annkkitaaa)

![alt text](/content-images/image-5-6e8a8950f8.webp)

### Me ya sa “zagaye zuwa farko” shi ne ginshiƙin sirrin kudi na Zcash

> **Jerin:** *Zcash daga Tushen Farko* . **Maqala ta 1 . Filayen Ƙarshe**
> **Masu karatu:** sababbin masu koyo. Muna ɗauka kun san lissafin makaranta na yau da kullum kawai (ƙari, ninkawa, rabawa). Ba a buƙatar kun san ɓoyayyen rubutu ko babban lissafi a baya ba.
> **Abin da za ku koya:** fahimta mai sauƙi kuma daidai game da filayen ƙarshe, dalilin da ya sa masana ɓoyayyen rubutu ke amfani da su, da kuma inda suke bayyana a cikin Zcash.

A cikin [Maqala ta 0](../article-0/article-0-shielded-transaction) mun haɗu da abubuwa biyar: Kimar kudi ta sirri, commitment, bishiyar commitment ta Kimar kudi ta sirri, alamar hana sake kudi, da proof na zero-knowledge. Mun bar wata tambaya a buɗe: *Daga ina makullai da girke-girken sirri suke fitowa?* Daga lambobi suke fitowa. Amma ba lambobin yau da kullum da kuka saba da su ba. Suna fitowa ne daga wani tsarin lambobi na musamman, wanda yake cikakke a kansa, mai suna **filin ƙarshe** (finite field), kuma kusan dukkan sassan ɓoyayyen rubutu na Zcash an gina su a kansa.

Wannan maqala za ta bayyana wannan ra'ayi a hankali. Kamar yadda aka yi alkawari, fahimta da farko. Ba za mu yi amfani da dabaru ba sai sun zama masu amfani.

---

## 1. Me ya sa ya kamata ku damu?

Lambobi na yau da kullum suna da matsala ga ɓoyayyen rubutu: ba su da iyaka, kuma suna fitar da bayanai.

Ku yi tunanin abin da ke faruwa idan lamba ta *ƙaru*. Idan na gaya muku cewa wani lissafin sirri ya samar da `8,142,067`, kun riga kun san abubuwa da yawa: lamba ce mai lambobi bakwai, mara-ma'aurata ce, kuma “babbar lamba ce sosai.” Girma alama ce. Kuma alamomi su ne ainihin abin da tsarin sirrin kudi ba zai iya bayarwa ba.

Ɓoyayyen rubutu yana buƙatar tsarin lambobi wanda:

- yake da **ƙimomi masu iyaka**, domin kwamfuta ta adana kowannensu daidai ba tare da zagayawa ko wuce iyaka ba,
- **ƙimomin ba sa bayyana girmansu**, domin tsarin ba shi da ainihin ma'anar “babba,”
- za ku iya **ƙara, rage, ninka, da rabawa** cikin sauƙi kuma ta yadda za a iya mayar da lissafin baya, domin girke-girken ɓoyayyen rubutu suna buƙatar aljabara ta gaske don su yi aiki, kuma
- za a iya sa sararin ya zama **mai girma fiye da kima**, ta yadda hasashe ba zai yiwu ba.

Ana kiran wannan jerin buƙatu **filin ƙarshe**. Bari mu fara gina fahimta game da shi kafin mu rubuta wata alama.

---

## 2. Fahimta: agogo

Kun riga kun yi amfani da filin ƙarshe kowace rana. Agogon da ke bangonku ne.

A agogon awa 12, lambobi *suna zagayawa zuwa farko*. Ku fara daga ƙarfe 10, ku ƙara awanni 5, ba za ku isa “ƙarfe 15” ba, za ku isa **ƙarfe 3**. Agogon yana da wurare goma sha biyu kawai, kuma idan an ci gaba da kirgawa bayan na ƙarshe, ana komawa farko.

![alt text](/content-images/image-9-30b39f4cc5.webp)

Abubuwa uku sun faru yanzu, kuma su ne ainihin manufar wannan maqala:

1. **Duniyar tana da iyaka.** Akwai wurare goma sha biyu daidai, ko da tsawon lokacin da kuka yi ana ƙirga.
2. **Ƙari yana aiki yadda ya kamata.** Kuna iya ƙara awanni har tsawon yini; kullum za ku sauka a wani wuri na agogo.
3. **Girma ya daina da muhimmanci.** “Ƙarfe 3” ba ya nuna ko kun ƙirga awanni 3 ko 15 ko 27. Zagayawar zuwa farko ta *share bayanin girman*. Wannan gogewar ita ce ainihin halayyar da muke so domin kare sirrin kudi.

Ana kiran wannan lissafin zagayawa da suna na fasaha: **lissafin modulo** (modular arithmetic). Agogon yana aiki “modulo 12,” wanda ake rubutawa **mod 12**. Masana lissafi sun fi son ƙirga wurare daga 0, don haka agogon “mod 12” yana da wurare `0, 1, 2, ..., 11`. Agogon mod 7 kuwa yana da wurare daga `0` zuwa `6`.

> **Doka guda:** don lissafa wani abu “mod p,” ku yi lissafin yau da kullum, sannan ku raba da `p` ku riƙe ragowar kawai.
> Misali mod 7: `5 + 4 = 9`, kuma `9` yana barin ragowar `2` bayan an raba shi da `7`, don haka `5 + 4 = 2 (mod 7)`.

---

## 3. Daga agogo zuwa filin

Agogo yana ba mu damar yin ƙari. **Filin** shi ne ci gaba: tsarin lambobi inda dukkan ayyukan lissafi huɗu suke aiki, har da mai wahala, wato rabawa.

A sauƙaƙe, **filin** tarin “lambobi” ne da za ku iya **ƙara, rage, ninka, da rabawa** (da komai sai sifili), kuma duk sanannun ƙa'idoji suna aiki: tsarin ba ya da muhimmanci wajen ƙari ko ninkawa, ana iya sake tsara baka, akwai `0` da `1`, kuma kowace lamba tana da akasinta da kuma (sai `0`) kishiyarta wajen ninkawa.

Lambobin masu rabawa cikakku filin ne. Lambobin gaske filin ne. Abin da muke so shi ne filin *mai iyaka*.

Ga babban sakamakon, kuma yana da kyau ƙwarai:

> **Ku ɗauki dukkan lambobin cikakku `0, 1, ..., p-1`, ku yi dukkan lissafi mod `p`. Idan `p` lamba ce ta asali, sakamakon filin ƙarshe ne.** Muna rubuta shi `F_p` (karanta “F ƙaramin p”).

Saboda haka `F_7 = {0, 1, 2, 3, 4, 5, 6}` tare da lissafin salon agogo mod 7 filin ƙarshe ne na gaske. Bari mu ga yadda yake aiki.

### Ninkawa a cikin F_7 (an tabbatar)

Kowane shigarwa `(row x column) mod 7` ne:

| x | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| **0** | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| **1** | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| **2** | 0 | 2 | 4 | 6 | 1 | 3 | 5 |
| **3** | 0 | 3 | 6 | 2 | 5 | 1 | 4 |
| **4** | 0 | 4 | 1 | 5 | 2 | 6 | 3 |
| **5** | 0 | 5 | 3 | 1 | 6 | 4 | 2 |
| **6** | 0 | 6 | 5 | 4 | 3 | 2 | 1 |

Ku kalli layukan `1` zuwa `6`: kowannensu yana ɗauke da dukkan ƙimomin da ba sifili ba `1..6` sau ɗaya tak. Wannan tsari na “ba a maimaita komai, babu abin da ya ɓace” shi ne alamar filin da ake iya gani.

### Rabawa: sihiri da ke buƙatar lambar asali

Rabawa kawai “ninkawa da kishiya” ne. A cikin `F_7`, kishiyar (ko **invers**) ta lamba `a` ita ce ƙimar `a^(-1)` wadda `a x a^(-1) = 1`. Daga teburin za mu iya karanta su kai tsaye:

| `a` | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| `a⁻¹` | 1 | 4 | 5 | 2 | 3 | 6 |

Ku gwada ɗaya: `2 x 4 = 8 = 1 (mod 7)`. Don haka “rabawa da 2” a cikin `F_7` na nufin “ninkawa da 4.” Kowace ƙima marar sifili tana da abokiyar lissafi. **Wannan ne ke sa `F_7` ya zama filin.**

---

## 4. Me ya sa dole ne ma'aunin rabo ya zama lambar asali?

Wannan shi ne mafi muhimmancin ra'ayi guda ɗaya a cikin maqalar, don haka bari mu bayyana shi a aikace maimakon a ka'ida kawai.

Ku ga abin da ke lalacewa idan muka yi ƙoƙarin gina “filin” mod `6` ba tare da tunani ba (kuma `6` *ba* lambar asali ba ce):

> Shin akwai wani `x` da `2 x x = 1 (mod 6)`? Idan muka duba dukkansu: `2x0=0, 2x1=2, 2x2=4, 2x3=0, 2x4=2, 2x5=4`. **Ba a samun amsar `1` ko kaɗan.** Don haka `2` ba ta da kishiya a mod 6. Abin da ya fi muni, `2 x 3 = 6 = 0 (mod 6)`: an ninka lambobi biyu marasa sifili aka samu sifili.

Wannan jimla ta biyu babbar matsala ce ga lissafi. Idan abubuwa biyu marasa sifili suka ninka juna suka zama sifili (ana kiran su **masu samar da sifili** (zero divisor)), rabawa ya lalace, kuma tsarin da rabawarsa ta lalace ba filin ba ne. Wannan yana faruwa ne daidai saboda `6` ana iya raba shi zuwa `2 x 3`.

A bisa ma'ana, lambar asali ba ta da irin waɗannan abubuwan da suka raba ta. Don haka a mod lambar asali, ba za a sami masu samar da sifili ba, kowace ƙima marar sifili za ta sami kishiya mai kyau, kuma tsarin zai zama cikakken filin.

![alt text](/content-images/image-8-573914db92.webp)

> **Gajeriyar magana da za a iya sake amfani da ita a maqala:** *Ma'aunin rabo lambar asali, rabawa mai kyau.*

---

## 5. Dabaran lissafi guda da ta dace a koya: yadda kwamfutoci ke nemo kishiyoyi

Mun karanta kishiyoyi daga teburin `F_7`, amma lambar asali ta Zcash tana da ɗaruruwan lambobi; ba zai yiwu a yi tebur ba. Akwai wata hanya ta gargajiya mai sauri, kuma ita ce dabara guda ɗaya da ke cikin wannan maqala.

**Ƙaramar Ka'idar Fermat** (Fermat's Little Theorem) ta ce ga lambar asali `p` da kowace ƙima marar sifili `a`:

```
a^(p-1) = 1   (mod p)
```

Ku sake tsara ta (ku cire abu guda na `a`) sai ku samu kishiyar kyauta:

```
a^(-1) = a^(p-2)   (mod p)
```

Ku gwada a cikin `F_7` (`p = 7`, don haka `p - 2 = 5`): kishiyar `2` ya kamata ta zama `2^5 = 32 = 4 (mod 7)`. Kuma hakika teburinmu ya nuna `2^(-1) = 4`. Kwamfutoci suna iya ɗaga lamba zuwa manyan ƙarfin da sauri sosai, don haka wannan yana mai da “nemo kishiya” lissafi mai sauri kuma daidai, har ma ga lambobin asali masu girma ƙwarai.

Ba ku buƙatar haddace wannan. Abin da ya kamata ku sani shi ne **rabawa a cikin filin ƙarshe aiki ne mai sauri kuma daidai**, kuma wannan ne ainihin dalilin da ya sa masana ɓoyayyen rubutu ke son gina abubuwa a kansa.

---

## 6. Me ya sa ɓoyayyen rubutu ya ƙaunaci filayen ƙarshe

Idan muka haɗa fahimtar, ga cikakken bayani a shafi guda.

| Halayyar `F_p` | Dalilin da ya sa tsarin sirrin kudi ke buƙatar ta |
|---|---|
| **Mai iyaka** | Kwamfuta tana adana kowace ƙima daidai; babu zagayawa, babu wuce iyaka, babu kuskuren lambobin da ke da maki goma |
| **Zagayawa zuwa farko** | Yana share “girman,” don haka ƙima ba ta fitar da bayanin yadda aka samar da ita |
| **Dukkan ayyukan lissafi huɗu suna aiki** | Girke-girken ɓoyayyen rubutu (makullai, commitment, proofs) suna buƙatar aljabara ta gaske, ba ƙirga kawai ba |
| **Za a iya zaɓar girmansa** | Ku zaɓi lambar asali mai bit 255 ko 381, filin zai sami ƙimomi fiye da ƙwayoyin zarra da ke cikin sararin samaniya da ake iya gani; hasashe ba zai yiwu ba |
| **Daidai kuma tabbatacce** | Mutane biyu masu gaskiya da suka lissafa abu ɗaya koyaushe suna samun sakamako iri ɗaya, kuma proofs sun dogara da hakan |

A taƙaice, filin ƙarshe **filin wasa ne na lissafi wanda yake rufe kansa gaba ɗaya, daidai ƙwarai, kuma mai girma ƙwarai.** An gina sauran abubuwan da ke cikin Zcash ta hanyar yin lissafi a cikinsa.

---

## 7. Inda wannan yake a cikin Zcash

Ba sai kun yarda da cewa “Zcash yana amfani da filayen ƙarshe” kawai don mun faɗa ba. Ga taswirar aikace-aikace (cikakken tsarin zai zo a maqala ta gaba; wannan don nuna cewa alamomin sun tabbata ne kawai).

- **Sapling** (wani tsohon ƙirar kariya ta sirri) yana gina proofs ɗinsa a kan wata lanƙwasar da ake kira **BLS12-381**, wadda filin tushenta ke amfani da lambar asali mai tsawon bit **381**. Kowace coordinate, makulli, da ƙimar proof ƙima ce a cikin filin ƙarshe da aka gina a kan wannan lambar asali.
- **Orchard** (ƙirar kariya ta sirri ta yanzu) yana amfani da lanƙwasa biyu da ake kira **Pallas da Vesta** (lanƙwasar “Pasta”), waɗanda filayensu ke amfani da lambobin asali masu tsawon kusan bit **255**.
- **Commitment na Kimar kudi ta sirri**, **alamar hana sake kudi**, da lambobin da ke cikin **proof na zero-knowledge** daga Maqala ta 0 duk, a ƙarshe, ƙimomi ne a cikin ɗaya daga cikin waɗannan filayen ƙarshe. Idan yarjejeniya ta ce “lissafa wannan commitment,” tana nufin “yi wannan lissafin mod wannan lambar asali.”

![alt text](/content-images/image-7-c81fe982f0.webp)

Saboda haka amsar tambayar da ta rage a buɗe a Maqala ta 0, *“Daga ina girke-girken sirri suke fitowa?”*, ta fara ne a nan: **komai yana farawa da lissafi a cikin filin ƙarshe.** A maqala ta gaba za mu ɗauki wannan filin mu gina ainihin abubuwa, wato maki a kan lanƙwasar eliptik, waɗanda za su zama makullai da commitment.

---

## 8. Bayanin gaskiya

Domin sauƙaƙa wa sababbin masu koyo, mun taƙaita wasu abubuwa na gaskiya. Filayen ƙarshe ba su zo a nau'in `F_p` kaɗai ba; za a iya gina filaye masu `p^n` ƙima (ana kiran su **filayen faɗaɗawa**), kuma suna da muhimmanci ga “haɗa lanƙwasar” da tsarin proof na Sapling ya dogara da shi. Mun kuma tsallake cikakken jerin ƙa'idojin filin, kuma ba mu bayyana yadda ake zaɓar lambobin asali masu girman nan da tabbatar da su ba. Babu ɗaya daga cikin waɗannan da ke sauya fahimtar da kuka samu yanzu; kawai suna ƙara mata cikakken bayani ne. Za mu dawo da cikakken bayani, tare da alamun gargadi, idan wata maqala ta gaba ta buƙace shi.

---

## 9. Taƙaitawa

- Ɓoyayyen rubutu yana buƙatar tsarin lambobi mai **iyaka, daidai, marar bayyana girma, mai cikakken kishiya, kuma babba ƙwarai.** Wannan tsarin shi ne **filin ƙarshe**.
- Fahimtarsa ita ce **agogo**: lissafi da yake **zagaye zuwa farko** (lissafin modulo), wanda ke share “girman” lamba.
- Yin lissafi da lambobin `0..p-1` mod wata **lambar asali** `p` yana samar da filin gaske `F_p`, inda za ku iya **rabawa** domin kowace ƙima marar sifili tana da kishiya.
- Ma'aunin rabo **dole ne ya zama lambar asali**: ma'auni mai haɗaka yana samar da masu samar da sifili (kamar `2 x 3 = 0 mod 6`) kuma yana lalata rabawa.
- Kwamfutoci suna nemo kishiyoyi da sauri ta amfani da **Ƙaramar Ka'idar Fermat** (`a^(-1) = a^(p-2)`).
- A cikin **Zcash**, kowane makulli, commitment, alamar hana sake kudi, da ƙimar proof a ƙarshe ƙima ce a cikin babban filin ƙarshe (filayen Pasta masu bit 255 na Orchard, da filin mai bit 381 na BLS12-381 na Sapling).

---

## Ƙamus

| Kalma | Ma'ana a sauƙaƙe |
|---|---|
| **Modular arithmetic** | Lissafin da yake zagayawa zuwa farko idan an kai ƙayyadadden ƙima, kamar agogo |
| **mod p** | “A raba da `p` a riƙe ragowar” |
| **Field** | Tsarin lambobi inda ƙari, ragi, ninkawa, da rabawa duk suke aiki |
| **Finite field `F_p`** | Lambobin `0..p-1` da aka yi lissafinsu mod lambar asali `p` |
| **Inverse (reciprocal)** | Ƙimar `a^(-1)` da `a x a^(-1) = 1`; “rabawa da `a`” na nufin ninkawa da ita |
| **Zero divisor** | Ƙimomi biyu marasa sifili waɗanda samfurinsu sifili ne; abin da ke lalata ma'aunai masu haɗaka |
| **Prime** | Lamba cikakkiya mafi girma da 1 wadda ba ta da masu raba ta sai 1 da kanta |

---

## Tambayoyin da ake yawan yi

**Me ya sa ba za mu yi amfani da lambobin cikakku ko na goma kawai ba?**
Lambobin goma suna zagayawa kuma suna karkacewa; lambobin cikakku suna girma ba tare da iyaka ba, suna kuma bayyana girmansu. Filayen ƙarshe daidai ne, suna da iyaka, kuma ba sa bayyana girma, abin da ɓoyayyen rubutu ke buƙata.

**Shin “zagayawa zuwa farko” yana rasa bayanai?**
Da gangan, eh. Share girman ƙimomi na wucin gadi alheri ne ga sirrin kudi, ba kuskure ba.

**Shin lambar asali mafi girma koyaushe ta fi tsaro?**
A taƙaice, filin da ya fi girma yana nufin akwai ƙimomi da za a iya zaɓa da yawa, kuma hasashe ya fi wahala; amma tsaro ya dogara da dukkan tsarin, ba girman filin kaɗai ba. Maqaloli na gaba za su fayyace wannan.

**Me ya sa aka zaɓi waɗannan lambobin asali na musamman (bit 255 da 381) a cikin Zcash?**
An zaɓe su ne domin lanƙwasar da aka gina a kansu ta sami tsarin da ya dace da inganci ga tsarin proof. Wannan “tsarin da ya dace” shi ne batun maqaloli biyu na gaba.

---

### Gwada fahimtarku

A cikin `F_7`, menene `5 - 6`? (Ku tuna: ku tsaya a cikin `{0,...,6}` ta hanyar zagayawa zuwa farko.) *(Amsa a ƙasa.)*

<details><summary>Amsa</summary>

`5 - 6 = -1`, kuma `-1` da ya zagaya zuwa `F_7` shi ne `6` (domin `6 + 1 = 7 = 0`). Don haka `5 - 6 = 6 (mod 7)`. Ragewa ba ya fita daga filin; yana zagayawa zuwa akasin gefen ne.
</details>

---

### Abin da ke gaba

**Maqala ta 2 . Lanƙwasar eliptik:** za mu ɗauki filin ƙarshe da muka gina yanzu, mu yi amfani da shi wajen zana wani irin lanƙwasa mai ban mamaki wanda za a iya “ƙara” makinsa tare. Waɗannan maki za su zama makullai da commitment na Zcash, kuma suna ɓoye wata ƙofa ta sirri mai aiki ta hanya ɗaya wadda ke sa dukkan tsarin sirrin kudi ya yiwu. Fahimta da farko, kamar kullum.

*Wannan na cikin jerin* Zcash daga Tushen Farko *na [ZecHub](https://zechub.org). An ba da lasisi ƙarƙashin CC BY-SA 4.0.*
