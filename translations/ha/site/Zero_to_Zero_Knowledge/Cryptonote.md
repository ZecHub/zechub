# Zero to Zero Knowledge: Protocol na CryptoNote

**Jeri:** Zero to Zero Knowledge

Wani batu mai ban sha'awa a yau!  
Protocol na **CryptoNote** yana ba da damar samun sirrin kudi mai ƙarfi a kan blockchain. A yau za mu koyi muhimman fasalolinsa da yadda aka aiwatar da shi a wasu fitattun ayyukan sirrin kudi.

![CryptoNote intro](/content-images/FrXr5P8WIAAvx36-88db0c8250.webp)

---

## Tarihi

An wallafa farar takardar asali ta CryptoNote da sunan ƙirƙira **"Nicolas van Saberhagen"**.  

**Bytecoin** ita ce kuɗin dijital ta farko da ta aiwatar da wannan protocol. Aikin da aka fi sani da amfani da shi a yau shi ne **Monero (XMR)**. An kuma yi amfani da shi a TurtleCoin, Aeon, da wasu da dama.

---

## Muhimman Fasalolin CryptoNote

Protocol na CryptoNote yana da manyan fasaloli 3:

1. **Rashin iya gano tushe da rashin iya danganta juna** na mu'amalar kudi
2. **Tabbacin Aikin da ya dace da kowa** (mai jure wa ASIC)
3. **Sakin sabbin kuɗi mai sauyawa**

---

## 1. Rashin iya gano tushe - Sa hannun zobe

Ana samun rashin iya gano tushe musamman ta amfani da **Sa hannun zobe**.

Lokacin aika mu'amalar kudi, ana haɗa ainihin maɓallin jama'a na ku da wasu maɓallan yaudara (…zoben…) - duk suna ɗauke da adadin kuɗi iri ɗaya. Wannan yana sa gano wanda ya aiko kuɗin ya zama da matuƙar wahala.

**Girman zobe** yana shafar yawan waɗanda za a iya ɓoye cikin su sosai. Zobba mafi girma suna ƙara sirrin kudi.

![Ring Signatures explanation](/content-images/FrXteGHXgAANE0F-f11593a0d9.webp)

**Kwatantawa da Zcash**:  
Yawan waɗanda za a iya ɓoye cikin su na Zcash ya ƙunshi jimillar mu'amalar kudi da aka taɓa yi a wani takamaiman pool mai kariya ta sirri (ya fi girman zobban CryptoNote na yau da kullum sosai).

---

## Ring CT (Mu'amalar kudi ta sirri)

Tsarin **Ring CT** ya inganta sirrin kudi sosai a cikin kuɗaɗen da suka ginu a kan CryptoNote.

Maimakon ɓoye mai aikawa kaɗai, Ring CT yana kuma **ɓoye adadin mu'amalar kudi** tsakanin mai aikawa da mai karɓa.

![Ring CT diagram](/content-images/FrXuivgWYAAze7B-260071c1b3.webp)

Yana amfani da:
- Ƙididdigar Lanƙwasar Zobe
- Commitments na Pedersen
- Rufaffen Bayanai Mai Aiki tare da Ƙari

Ana amfani da **proofs** don nuna cewa adadin ya fi 0 kuma yana cikin iyakokin da aka amince da su **ba tare da bayyana ainihin ƙimomin ba**.

**Adireshoshin ɓoye** suna ƙara adireshin karɓa na amfani sau ɗaya.

![Stealth Addresses + Proofs](/content-images/FrXut5aWAAMhuRb-f3ce8ea3fd.webp)

---

## 2. Tabbacin Aikin da ya dace da kowa (ePoW)

CryptoNote na da niyyar samar da tsarin hakar kudaden dijital mafi adalci ta hanyar jure wa ASIC.

Yana amfani da algorithm na **CryptoNight** (aikin da ke buƙatar ƙwaƙwalwa sosai). Ba kamar SHA256 na Bitcoin ba, an tsara CryptoNight don rage bambancin ƙarfin masu hakar ma'adinan crypto na CPU, GPU, da ASIC.

**Matakan CryptoNight:**
1. Shirya babban yanki na ƙwaƙwalwa (scratchpad) da bayanan bazuwar da aka ƙirƙira ta hanyar tsari
2. Gudanar da ayyukan karantawa/rubutawa da dama a kan scratchpad
3. Yi hash ga dukkan scratchpad don samar da ƙimar ƙarshe

![CryptoNight mining](/content-images/FrXvNs3XsAA37LG-5779657f5c.webp)

(Lura: Tun daga lokacin, Monero ya daina amfani da CryptoNight, ya koma wasu algorithms.)

---

## 3. Sakin sabbin kuɗi mai sauyawa

Maimakon raguwar lada kwatsam da rabi (kamar ta Bitcoin), CryptoNote yana amfani da **ladar tubalin bayanai da ke raguwa a hankali**.

Wannan yana samar da lanƙwasar sakin sabbin kuɗi mai laushi sosai a kan lokaci.

![Dynamic emission curve](/content-images/FrXv8wpXoAEjUxW-e2bbaebced.webp)

**Dangantaka da Zcash**:  
Masu habbaka manhaja na Zcash sun tattauna aiwatar da lanƙwasar sakin sabbin kuɗi mai laushi a nan gaba, wataƙila ta hanyar …Asusun Gadon Zuriya na Zcash….

---

## Kammalawa

CryptoNote ya tabbatar da cewa hanya ce mai ƙarfi, wadda aka gwada sosai, don samun sirrin kudi a kan blockchain. Sabbin dabarunsa da dama sun yi tasiri ga faɗaɗɗen tsarin kuɗaɗen dijital masu kare sirri.

Wasu masu bincike suna ganin za a iya haɗa fasalolin CryptoNote nan gaba da rukunin ZEC masu kariya ta sirri na zero-knowledge marasa buƙatar amincewa.

---

**Zaren asali na ZecHub (@ZecHub)**  
https://x.com/ZecHub/status/1636473585781948416

---

*An tattara wannan shafi daga zaren asali na Zero to Zero Knowledge domin wiki na ZecHub.*
