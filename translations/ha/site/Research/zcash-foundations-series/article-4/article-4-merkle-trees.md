# Merkle Bishiyoyi: Yadda Sarkar Tubalan Ke Tunawa da Kowace Kimar Kudi ta Sirri
##### Bincike na Asali daga [Annkkitaaa](https://github.com/Annkkitaaa)

![alt text](/content-images/image-19-cfbdcf8f78.webp)

### Taƙaita miliyoyin commitments zuwa sawun yatsa guda mai ƙanƙanta

> **Jeri:** *Zcash daga Tushen Farko* . **Makala ta 4 . Bishiyoyin Merkle**
> **Masu karatu:** sababbin masu koyo. Za mu gina kan [Makala ta 3 (hashing da commitments)](../article-3/article-3-hashing-commitments). Idan kun san ma’anar sawun yatsa da commitment, kun shirya.
> **Abin da za ku koya:** fahimta mai sauƙi kuma daidai game da bishiyoyin Merkle, yadda za ku tabbatar da kasancewar wani abu ba tare da bayyana wane abu kuke nufi ba, da kuma yadda wannan ya zama bishiyar commitment ta Zcash ta Kimar kudi ta sirri.

[Makala ta 0](../article-0/article-0-shielded-transaction) ta bayyana wani “allon jama’a” da ke riƙe da kowace Kimar kudi ta sirri da aka taɓa ƙirƙira, kuma ba ya daina girma. Zuwa yanzu za ku iya hasashen abin da aka manna a kansa: **commitments** (Makala ta 3), wato ambulan da aka rufe. Amma ainihin allo zai riƙe *daruruwan miliyoyi* daga cikinsu. Ta yaya cibiyar sadarwa ke adana su, tabbatar da ingancinsu, kuma ta ba ku damar tabbatar da cewa ambulan naku yana kan allon ba tare da nuna shi ba? Amsar ita ce ɗaya daga cikin tsare-tsare mafi ƙayatarwa a ilimin kwamfuta: **bishiyar Merkle.**

---

## 1. Me ya sa ya kamata ku damu?

Matsaloli biyu suna bayyana da zarar kuna da babban jerin commitments na jama’a.

**Matsala ta ɗaya: tabbatar da inganci a babban sikeli.** Idan jerin yana da abubuwa miliyan 300, ta yaya wani zai tabbatar cewa *ba a sauya ko guda ɗaya a ɓoye ba*? Sake duba abubuwa miliyan 300 a duk lokacin da aka kalla ba zai yiwu ba.

**Matsala ta biyu: tabbatar da kasancewa cikin sirri.** Don kashe Kimar kudi ta sirri (Makala ta 0), dole ne ku tabbatar cewa commitment ɗinku yana cikin allon da gaske. Amma idan kuka nuna shi (“yana lamba ta 4,201,337!”), kun bayyana kanku. Kuna buƙatar tabbatar da cewa *“ambulan na yana wani wuri a wannan allon”* ba tare da bayyana **wane** ba.

Bishiyar Merkle tana magance matsalolin duka a lokaci guda. Tana matse jerin gaba ɗaya zuwa sawun yatsa guda, kuma tana ba ku damar tabbatar da kasancewa a cikinsa da ƙaramin proof da ba ya bayyana matsayi.

---

## 2. Fahimtar farko: gasar bugun fenariti ta sawun yatsu

Ku yi tunanin jadawalin gasar fitar da ’yan wasa, amma maimakon ’yan wasa su tsallake mataki, **ana haɗa sawun yatsu.**

- A ƙasa, kowane yanki na bayanai yana samun sawun yatsansa (hash ɗinsa daga Makala ta 3). Waɗannan su ne **ganyayyaki.**
- Ku haɗa su bibbiyu. Ana hash ɗin sawun yatsu biyu na kowane ma’aurata *tare* don samar da sawun yatsan iyaye guda.
- Ku haɗa iyayen bibbiyu, ku hash kowane ma’aurata tare, sannan ku ci gaba.
- Ku ci gaba har sai **sawun yatsa guda** ya kasance a saman. Wannan zakaran shi ne **tushen Merkle.**

![alt text](/content-images/image-20-f5d57e425a.webp)

Muhimmin sifa guda ɗaya ta samo asali kai tsaye daga tasirin avalanche (Makala ta 3):

> **Tushen sawun yatsa ne na *duk abin da ke ƙasansa*.** Idan kuka sauya kowane ganye, ko da da bit guda ɗaya ne, sawun yatsansa zai canza, wanda zai sauya na iyayensa, sannan ya sauya na iyayen nan, har zuwa sama. **Tushen zai canza.** Don haka ƙimar tushe guda ƙarama tana tabbatar da ingancin jerin gaba ɗaya. Hakan yana magance Matsala ta ɗaya.

---

## 3. Bishiya ta gaske, an lissafta ta daidai

Bari mu gina bishiyar mai ganye huɗu da ke sama da ainihin sawun yatsun SHA-256 kan ganyayyakin `A, B, C, D` (an taƙaita digests don sauƙin karantawa):

```
hA = 559aead08264...     hB = df7e70e50215...
hC = 6b23c0d5f35d...     hD = 3f39d5c348e5...

hAB = H(hA , hB) = 63956f0ce48e...
hCD = H(hC , hD) = 98a2fbfddbc7...

ROOT = H(hAB , hCD) = 1b3faa3fcc5e...
```

Komai kawai “hash wani abu, sannan hash ma’auratan hashes.” Babu wani abu mai sarƙaƙiya fiye da na Makala ta 3, sai dai an tsara shi a bishiya.

---

## 4. Dabaran: tabbatar da kasancewa ba tare da bayyana matsayi ba

Yanzu ga Matsala ta biyu. A ce kuna son tabbatar wa wani cewa ganye `C` yana cikin bishiyar, alhali shi ya san **tushen** kawai. Ba za ku ba shi bishiyar gaba ɗaya ba. Za ku ba shi sawun yatsun da ake buƙata kawai don hawa daga `C` zuwa tushen; ana kiran wannan **hanyar tantancewa** (ko **proof na bishiyar Merkle**):

> Don tabbatar da cewa `C` yana cikin bishiyar, ku bayar da:
> - ganyensa na abokin tarayya `hD`, da
> - kawunsa `hAB`.

Mai tantancewa, wanda tushen kawai ya sani, zai sake lissafa hanyar hawan:

```
step 1:  H(hC , hD)        = hCD       (combine C with its sibling)
step 2:  H(hAB , hCD)      = ROOT?     (combine with the uncle)
```

An lissafa shi da gaske: wannan yana samar da `1b3faa3fcc5e...`, wanda **ya yi daidai da tushen.** An tabbatar cewa ganyen yana cikin bishiyar.

![alt text](/content-images/image-21-d9e5d6eaf6.webp)

Abubuwa biyu ne ke sa wannan ya zama mai ƙarfi:

- **Ƙarami ne.** Ga ganye 4, kun bayar da hashes 2. Ga bishiyar mai ganye `n`, kuna bayar da hashes kusan **log_2(n)** kawai. Ga ganye biliyan ɗaya, hakan kusan **hashes 30** ne, ba biliyan ɗaya ba. Proof ɗin kusan ba ya ƙaruwa yayin da bishiyar ke ƙara girma.
- **Shi ne tushen sirri.** Proof ɗin yana nuna cewa ganyenku yana *wani wuri* a bishiyar. Idan aka gudanar da wannan tantancewa *a cikin proof na zero-knowledge* (Makala ta 5), hatta hanyar kanta tana ɓoye; saboda haka kuna tabbatar da cewa “Kimar kudi ta sirri tawa tana cikin bishiyar” ba tare da bayyana Kimar kudi ta sirri ko matsayinta ba. Hakan yana magance Matsala ta biyu gaba ɗaya.

---

## 5. Daga bishiyar Merkle zuwa bishiyar commitment ta Kimar kudi ta sirri ta Zcash

Yanzu za mu iya bayyana daidai abin da “allon jama’a” na Makala ta 0 yake:

> **Bishiyar commitment ta Kimar kudi ta sirri** bishiyar Merkle ce wadda **ganyayyikinta su ne commitments na Kimar kudi ta sirri.** Duk lokacin da aka ƙirƙiri Kimar kudi ta sirri a ko’ina a duniya, ana ƙara commitment ɗinta a matsayin ganye na gaba, sannan a sabunta tushen.

Ga wasu takamaiman bayanai na zahiri:

- **Tana ƙara girma ne kawai.** Ana ƙara ganyayyaki, ba a taɓa cire su ba. Ana kiran wannan **bishiyar Merkle mai ƙara ganye.** (Wannan ya yi daidai da maganar Makala ta 0 cewa “allon ba ya rushe komai.”)
- **Ana kiran tushen *anchor*.** Lokacin da kuke kashewa, mu'amalar kudinku tana nuni da anchor na baya-bayan nan, kuma tana tabbatar da cewa commitment ɗin Kimar kudi ta sirri ɗinku yana cikin bishiyar da ke da wannan tushen, ta hanyar zero-knowledge.
- **Zurfi tsayayye ne.** Bishiyoyin kariya ta sirri na Zcash suna da zurfi **32**, ma’ana za su iya riƙe har zuwa `2^(32)` (sama da Kimar kudi ta sirri biliyan huɗu).
- **Hashing da ya dace da ZK.** Ba a gina bishiyar da SHA-256 ba. Sapling tana hash bishiyar da **hashes na Pedersen**, kuma Orchard tana amfani da **Sinsemilla** (duka daga Makala ta 3), domin yin proof na hanyar kasancewa cikin bishiyar ya yi arha a cikin circuit.

![alt text](/content-images/image-22-518354b8d5.webp)

### Abu ɗaya da bishiyar *ba ta* magancewa: kashewa sau biyu

Bishiyar tana tabbatar da cewa Kimar kudi ta sirri **tana nan**. Ita kaɗai ba ta hana ku kashe Kimar kudi ta sirri ɗaya sau biyu ba. Wannan aikin na **saitin alamar hana sake kudi** ne daga Makala ta 0: wani tarin “alamar kuɗi da aka soke” dabam. Idan kuka kashewa, kuna wallafa alamar hana sake kudi ta Kimar kudi ta sirri, kuma cibiyar sadarwa tana ƙin duk wata alamar hana sake kudi da ta taɓa gani.

Don haka tsare-tsaren jama’a biyu suna da ayyukan da suka cika juna; ware su ne ke yanke alaƙar haihuwar Kimar kudi ta sirri da mutuwarta:

| Tsari | Tambayar da yake amsawa | Yaushe ake sabunta shi |
|---|---|---|
| **Bishiyar commitment ta Kimar kudi ta sirri** | “Shin wannan Kimar kudi ta sirri tana nan?” | Ana **ƙirƙirar** Kimar kudi ta sirri (an ƙara commitment) |
| **Saitin alamar hana sake kudi** | “An riga an kashe wannan Kimar kudi ta sirri?” | Ana **kashe** Kimar kudi ta sirri (an wallafa alamar hana sake kudi) |

---

## 6. Bayanin gaskiya

Kamar yadda aka saba, mun sauƙaƙa wasu abubuwa. Bishiyoyin Merkle na gaske masu ƙara ganye suna bin diddigin nodes na “iyakar da ke gaba” domin a sabunta tushen ba tare da sake gina komai ba; cibiyar sadarwa tana riƙe da jerin anchors na baya-bayan nan, ba na baya-bayan nan kawai ba, don kada wallets su lalace da kowane sabon tubalin bayanai; kuma ganyayyaki marasa komai suna amfani da ƙimar cike gibi da aka ayyana. Mun kuma zana bishiyoyi masu rassan biyu da adadin ganye da ya ninka da kansa. Babu ɗaya daga cikin waɗannan da ke sauya fahimtar farko: ganyayyakin commitments ne, ana hash su bibbiyu har zuwa tushe guda, tare da gajerun proofs na kasancewa. Za a yi bayani dalla-dalla kan ainihin tsarin lissafin a makalar protocol.

---

## 7. Taƙaitawa

- **Bishiyar Merkle** tana hash bayanai zuwa **ganyayyaki**, sannan ta hash **ma’aurata zuwa sama** har sai tushe **guda** ya rage.
- Godiya ga tasirin avalanche, **tushen sawun yatsa ne na jerin gaba ɗaya**: sauya ganye guda yana sauya tushen. Ƙima guda ƙarama tana tabbatar da babban tarin bayanai.
- **Proof na kasancewa (hanyar tantancewa)** sawun yatsun ganyayyakin abokan tarayya ne kawai a hanyar hawa zuwa tushen, kusan hashes **log_2(n)**; saboda haka proofs suna nan ƙarami ko da bishiyar tana da ganye biliyoyi.
- Idan aka yi wannan tantancewar **a cikin proof na zero-knowledge**, tana ɓoye *wane* ganye kuke nufi; tana tabbatar da cewa “Kimar kudi ta sirri tawa tana cikin bishiyar” ba tare da bayyana Kimar kudi ta sirri ko matsayinta ba.
- Bishiyar **commitment ta Kimar kudi ta sirri** ta Zcash bishiya ce ta Merkle mai ƙara ganye wadda ta ƙunshi commitments na Kimar kudi ta sirri, zurfinta **32** ne, tushenta kuma shi ne **anchor**; Sapling tana hash ta da **Pedersen**, kuma Orchard tana amfani da **Sinsemilla**.
- Bishiyar tana tabbatar da **kasancewa**; keɓaɓɓen **saitin alamar hana sake kudi** yana hana **kashewa sau biyu**. Ware su ne ke yanke alaƙar haihuwar Kimar kudi ta sirri da mutuwarta.

---

## Ƙamus

| Kalma | Ma’anarta a sauƙaƙe |
|---|---|
| **Merkle tree** | Bishiyar hashes; ganyayyaki sawun yatsun bayanai ne, iyayensu kuma suna hash yaran nasu |
| **Leaf** | Node na ƙasa; a cikin Zcash, commitment guda na Kimar kudi ta sirri |
| **Merkle root** | Sawun yatsa guda na sama da ke taƙaita bishiyar gaba ɗaya |
| **Authentication path / Merkle proof** | Hashes na ganyayyakin abokan tarayya da ake buƙata don tabbatar da cewa ganye yana cikin bishiyar |
| **Incremental Merkle tree** | Bishiyar Merkle ce da ake ƙara mata ganye kawai (ana ƙara ganyayyaki ne kawai) |
| **Anchor** | Tushen Merkle da mu'amalar kashe kudi ke nunawa a matsayin “yanayin bishiyar da nake amfani da shi wajen tabbatarwa” |
| **Nullifier set** | Tarin alamun kuɗin da aka kashe dabam, wanda ke hana kashewa sau biyu |

---

## Tambayoyin da ake yawan yi

**Me ya sa bishiya, ba jerin hashes mai tsawo kawai ba?**
Jeri mai shimfiɗa zai tilasta muku bayyana ko sarrafa kowane abu don tabbatar da kasancewa. Bishiya tana ba da proofs masu girman logarithmic da tushe guda don tabbatar da inganci.

**Shin mai tantancewa yana buƙatar bishiyar gaba ɗaya?**
A’a. Tushen **da** gajeriyar hanyar tantancewarku kawai yake buƙata. Wannan shi ne ainihin manufar.

**Me ya sa zurfi 32 musamman?**
Yana iyakance bishiyar zuwa kusan Kimar kudi ta sirri biliyan huɗu, adadin da ya isa ƙwarai, tare da kiyaye proof na kasancewa a girman da ba ya canzawa kuma za a iya sarrafawa.

**Idan tushen yana canzawa da kowace sabuwar Kimar kudi ta sirri, ta yaya tsoffin proofs ke ci gaba da aiki?**
Cibiyar sadarwa tana tuna jerin tushen da aka yi amfani da su kwanan nan (anchors), don haka proof da aka yi bisa anchor ɗan da ya tsufa har yanzu yana tantancewa. Makalar protocol za ta yi cikakken bayani kan wannan.

---

### Gwada fahimtarku

A cikin bishiyar ganye 4 ɗinmu, a ce wani maharin ya sauya ganye `C` a ɓoye da wata ƙima dabam, amma ya bar tushen da aka wallafa yadda yake. Me zai faru da shi, kuma me ya sa ba zai iya gyara hakan a ɓoye ba? *(Amsa tana ƙasa.)*

<details><summary>Amsa</summary>

Sauya `C` yana sauya `hC` (tasirin avalanche), wanda ke sauya `hCD = H(hC, hD)`, wanda kuma ke sauya `ROOT = H(hAB, hCD)`. Saboda haka tushen da aka sake lissafa ba zai ƙara daidaita da tushen da aka wallafa ba, kuma za a gano kutse. Don “gyara shi a ɓoye,” zai buƙaci nemo wani `C` dabam da ke samar da `hC` *ɗaya*, wato karo na hash, abin da ba zai yiwu ba a aikace bisa Makala ta 3. Ingancin bayanai ya tabbata.
</details>

---

### Abin da ke gaba

**Makala ta 5 . Proofs na zero-knowledge:** kololuwar jerin. Yanzu mun gina Kimar kudi ta sirri, commitments, da bishiyar, kuma muna ta cewa “an tabbatar ta hanyar zero-knowledge.” Makala ta 5 za ta bayyana a ƙarshe yadda za ku tabbatar da cewa wata magana gaskiya ce, cewa Kimar kudi ta sirri taku tana cikin bishiyar, cewa alamar hana sake kudi taku daidai ce, kuma cewa lissafin kuɗi ya daidaita, ba tare da bayyana ko ɗaya daga cikinsu ba.

*Wannan ɓangare ne na jerin* Zcash daga Tushen Farko *na [ZecHub](https://zechub.org). An ba da lasisi a ƙarƙashin CC BY-SA 4.0.*
