<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Threshold_Custody.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST da Ajiyar da Aka Raba Tsakanin Masu Riƙe da Maɓalli don ZEC Masu Kariya ta Sirri

> Don cikakkun bayanan ƙirƙirar sirri na ƙa'idar FROST, duba shafin fasaha na [FROST](FROST.md).

FROST Ajiyar da aka raba tsakanin masu riƙe da maɓalli na ci gaba da fitowa a tattaunawar Zcash — ita ce babban jigo a ZecHub Hackathon 2026 — amma ba a ko da yaushe ake bayyana manufar cikin sauƙin fahimta ba. Wannan shafi ya bayyana ma'anarta, lokacin da kuke buƙatarta a zahiri, abubuwan da ake samu da waɗanda ake sadaukarwa, da kayan aikin software da ke tallafa mata a yau.

---

## A taƙaice

- **FROST** yana ba ƙungiyar masu riƙe da maɓalli damar sarrafa adireshin karɓar kudi na Zcash masu kariya ta sirri tare, ba tare da wani mutum guda ya riƙe cikakken maɓallin sirri ba.
- Ƙa'idar **t-of-n** na nufin cewa: dole ne mutane t su sanya hannu tare don kashe kuɗi; mutane t-1 ko ƙasa da haka ba za su iya matsar da kuɗin su kaɗai ba.
- Mu'amalar kudi tana kama da kowace mu'amalar kudi mai kariya ta sirri — babu wata alama a kan blockchain da ke bayyana cewa an yi amfani da sanya hannu tare bisa ƙa'idar threshold.
- Wannan ya sha bamban ƙwarai da multisig na bayyane ga jama'a (wanda ake iya gani a fili a kan blockchain kuma Zcash ta daɗe tana tallafawa) — FROST yana aiki a cikin pool mai kariya ta sirri.
- Yana da amfani ga DAOs, dandalan cinikin kudaden dijital, ayyukan ajiyar kuɗi, tanadin haɗin gwiwa, da taskokin kuɗin ƙungiyoyi — duk inda ba za a yarda da haɗarin da ke tattare da maɓalli guda ɗaya ba.

---

## Menene FROST a sauƙaƙe?

Ka yi tunanin abokan kasuwanci uku, kowannensu yana riƙe da wani ɓangare na maɓalli. Don kashe kuɗi daga wallet ɗinsu na haɗin gwiwa, dole ne biyu daga cikin ukun su amince su kuma sanya hannu tare. Mu'amalar kudin da ta samu tana kama da aika kuɗi na mutum ɗaya na yau da kullum — babu mai sa ido da zai iya gane daga sarkar tubalan cewa mutane da yawa ne suka shiga.

FROST (**Sa hannun Threshold Mai Daidaita Zagaye Cikin Sauƙi** [Flexible Round-Optimized Schnorr Threshold Signatures]) ita ce ƙa'idar ƙirƙirar sirri da ke sa hakan ya yiwu ga Zcash masu kariya ta sirri. Chelsea Komlo (Jami'ar Waterloo / Zcash Foundation) da Ian Goldberg ne suka ƙirƙire ta.

Muhimman siffofinta:

- **Threshold**: masu sanya hannu t-of-n ne kawai ake buƙatar su shiga (misali, 2-of-3, 3-of-5)
- **Mai kariya ta sirri**: tana aiki a cikin pool na sirrin kudi na Orchard — adadi, mai aikawa, da mai karɓa suna kasancewa a ɓoye
- **Ba a iya bambancewa**: sa hannun ƙarshe yana kama da kowace mu'amalar kudi mai kariya ta sirri ta Zcash
- **Ba a ba wani ajiyar kuɗi**: babu wani ɓangare da zai taɓa riƙe cikakken maɓalli — har da mai tsara aiki

---

## Yaushe ya kamata ku yi amfani da ajiyar da aka raba tsakanin masu riƙe da maɓalli?

Ajiyar da aka raba tsakanin masu riƙe da maɓalli ta dace idan **rasa maɓalli ɗaya ko mutum ɗaya bai kamata ya sa kuɗin su ɓace ba**.

| Yanayi | Dalilin da ya sa ajiyar da aka raba tsakanin masu riƙe da maɓalli ke taimakawa |
|-----------|----------------------------|
| **Taskar kuɗin DAO ko ƙungiya** | Babu mai gudanarwa guda da zai iya kwashe kuɗi shi kaɗai; ana buƙatar yarjejeniya |
| **Dandalin cinikin kudaden dijital ko mai kula da kuɗi** | Yana rarraba haɗarin maɓalli tsakanin wuraren tsaro ko ma'aikata |
| **Ajiya ta kai a wuri mai sanyi (tare da iyali amintattu)** | 2-of-3 tsakaninku da 'yan uwa biyu — idan kun mutu ko kuka rasa damar shiga, kuɗin ba sa ɓacewa |
| **Ajiya ta ɓangare na uku** | Mai saye, mai sayarwa, da mai sasanci kowannensu yana riƙe da wani kaso; ana sakin kuɗin idan biyu sun amince |
| **Bayar da tallafin kudi mai yawa** | Irin na ZCG: ana buƙatar masu sanya hannu masu zaman kansu da dama kafin a biya kuɗin |
| **Gudanar da maɓallan masu habbaka manhaja** | Yana hana barazanar ma'aikacin ciki — babu injiniya guda da zai iya kwashe kuɗin ƙa'ida |

Wataƙila **ba** ku buƙatar ajiyar da aka raba tsakanin masu riƙe da maɓalli don wallet na kanku da kuke sarrafawa ku kaɗai, ƙananan kuɗi, ko yanayin da ƙarin wahalar haɗa kai ta fi fa'idar rage haɗari.

---

## Ta yaya ta bambanta da multisig na bayyane ga jama'a?

Zcash ta daɗe tana tallafawa multisig na bayyane ga jama'a — ana buƙatar maɓallai da yawa don kashe kuɗi daga adireshin t. Amma multisig na bayyane ga jama'a yana da babbar illa ga sirrin kudi: **ana iya ganin tsarin multisig, duk maɓallan jama'a, da duk masu sanya hannu a kan blockchain**.

FROST tana magance wannan ta hanyar aiki a cikin pool mai kariya ta sirri:

| | Multisig na bayyane ga jama'a | Threshold na FROST (mai kariya ta sirri) |
|--|---------------------|--------------------------|
| Pool | Na bayyane ga jama'a (a fili) | Orchard (mai kariya ta sirri) |
| Ana iya ganin masu sanya hannu a kan blockchain | Eh — ana bayyana duk maɓallan jama'a | A'a — ba a iya bambance shi da kashe kuɗi ta mai sanya hannu guda |
| Ana iya ganin adadi | Eh | A'a |
| Haɗin kai da ake buƙata | Rubutun da ke kan blockchain | Zagayen sadarwa a wajen blockchain |
| Sirrin kudi | Babu | Cikakken sirrin kudi na masu kariya ta sirri |

---

## Abubuwan da ake samu da waɗanda ake sadaukarwa, da iyakoki

FROST tana da ƙarfi, amma tana da abubuwan da ake sadaukarwa na gaske waɗanda ya kamata ku fahimta kafin amfani da ita:

### Ƙarin buƙatar haɗin kai
Dole ne masu sanya hannu su kasance a kan layi lokaci guda (ko kusan haka) don kammala zagayen sanya hannu. Idan masu sanya hannu t ɗinku suna wurare masu saɓanin yankunan lokaci ko suna da hanyoyin haɗi marasa tabbas, kashe kuɗi yana buƙatar haɗin kai wanda wallet na mutum ɗaya ba ya buƙata.

### Ba za a iya sanya hannu idan ba a samu adadin da ake buƙata ba
Idan ba a samu isassun masu riƙe da maɓalli ba (suna jinya, suna tafiya, ko ba sa amsawa), ba za a iya kashe kuɗi na ɗan lokaci ba. Ku zaɓi ƙa'idar threshold da adadin kaso a hankali — 2-of-3 ya fi jure matsala fiye da 2-of-2.

### Taron samar da maɓalli
Kafa FROST yana buƙatar taron samar da maɓalli a rarrabe (DKG) inda duk mahalarta n suke kan layi tare. Ana yin wannan sau ɗaya kawai, amma dole ne a yi shi a hankali — idan an kutsa wa na'urorin mahalarta yayin DKG, tsaro zai raunana.

### Kayan aikin software suna ci gaba da ingantawa
FROST na Zcash masu kariya ta sirri sabo ne. Ma'aunin IETF (draft-irtf-cfrg-frost) ya balaga, amma haɗa shi da wallet yana da iyaka. Ku yi tsammanin samun wasu matsaloli idan aka kwatanta da daidaitaccen wallet mai maɓalli guda.

### Wahalar murmurewa
Rasa wani ɓangaren maɓalli ba ƙarshen komai ba ne (wannan ne amfanin tsarin threshold), amma dole ne a tsara shirin murmurewa a rubuce tun da wuri. Wa ke riƙe da madadin? Me zai faru idan aka rasa ɓangarori biyu a lokaci guda?

---

## Wa ke gina da FROST a kan Zcash?

### Zcash Foundation — frost.zfnd.org
Zcash Foundation ta fitar da aiwatarwar FROST mai aiki da shafin gwaji. Wannan ita ce aiwatarwar tunani da ake amfani da ita wajen gwaji da haɓakawa.

### Gwajin Ywallet FROST
Ywallet tana da haɗin gwaji na farko na FROST, wanda aka yi bayani a cikin jagorar Gwajin [Ywallet FROST](/guides/Ywallet_FROST_Demo). Ba a ƙara kula da Ywallet kuma ba za a sabunta ta don Ironwood ba, don haka ku karanta jagorar a matsayin bayani na baya, ba wani abu da za ku yi amfani da shi a yau ba. Zkool, wanda mai habbaka manhaja ɗaya ne ya ƙirƙira, shi ne sabon samfurin da ake kula da shi kuma ya lissafa multisig na FROST cikin siffofinsa.

### ZecHub Hackathon 2026 — Ayyukan Fannin FROST

Fannin FROST ne ya fi samun gasa a ZecHub Hackathon 2026. Ga wasu muhimman ayyuka:

- **ZecVault** — an kammala ajiya ta ɓangare na uku mai kariya ta sirri ta 2-of-3 a babban network (threshold na FROST)
- **Steward** — ajiyar da aka raba tsakanin masu riƙe da maɓalli don Zcash masu kariya ta sirri, tare da UX da aka mayar da hankali kan murmurewa

### Coinbase
Coinbase ta gina aiwatarwar FROST don tsarin sanya hannu bisa threshold ɗinsu na aiki (na Bitcoin), tare da gyare-gyaren da ke cire matakin shiri na farko kuma ke rarraba aikin mai tara sakamako tsakanin duk mahalarta. Ƙwarewarsu tana tabbatar da ingancin tsarin tsaro na FROST a ma'aunin aiki na gaske.

---

## Yadda zaman sanya hannu ke gudana (a taƙaice)

1. **Saita (sau ɗaya):** Dukkan mahalarta n suna gudanar da taron samar da maɓalli a rarrabe (DKG). Kowanne yana samun wani ɓangaren maɓalli na sirri; ana samar da maɓallin jama'a na haɗin gwiwa. Babu wani ɓangare da ya san cikakken maɓallin sirri.

2. **Haɗa masu sanya hannu:** Idan ana buƙatar kashe kuɗi, mai tsara aiki (wanda zai iya zama ɗaya daga cikin masu sanya hannu) yana tattara commitments daga mahalarta t da suke son sanya hannu.

3. **Zagaye na 1:** Kowane mai sanya hannu da ke shiga yana ƙirƙirar nonce kuma ya watsa commitment (na jama'a ne, ba mai haɗari ba).

4. **Zagaye na 2:** Kowane mai sanya hannu da ke shiga yana lissafa nasa sa hannun ɓangare ta amfani da ɓangaren maɓallinsa na sirri sannan ya watsa shi.

5. **Haɗawa:** Mai tsara aiki yana haɗa sa hannun ɓangarorin t zuwa sa hannun Schnorr na ƙarshe — wanda ba a iya bambancewa a kan blockchain da sa hannun mutum ɗaya.

6. **Watsawa:** Ana watsa mu'amalar kudin zuwa network na Zcash kamar yadda aka saba.

Idan wani mai sanya hannu ya aika mummunan sa hannun ɓangare, ƙa'idar tana gano shi kuma ta dakatar da aikin (za a cire shi daga zaman da za a yi nan gaba). Haɗin kai yana gudana a wajen blockchain — blockchain yana ganin mu'amalar kudin ƙarshe kawai.

---

## Zaɓar sigogin threshold ɗinku

| Tsari | Jure matsala | Haɗari |
|-------|-----------|------|
| 1-of-1 | Babu juriya — wuri guda na gazawa | Rasa maɓalli = asara ta dindindin |
| 2-of-2 | Dole ne masu sanya hannu duka su kasance — babu juriyar gazawa | Rashin samun mutum ɗaya = kuɗi sun daskare |
| 2-of-3 | Ana iya rasa wani ɓangare guda ko kuma kada a samu shi | Ƙarancin matakin tsaro idan aka kwatanta da 3-of-5 |
| 3-of-5 | Ana iya rasa ɓangarori biyu; tsaro mai ƙarfi | Ƙarin buƙatar haɗin kai |
| 3-of-7 | Matsayin cibiyoyi; yana jure gazawar mutane biyu | Babban kuɗin haɗin kai |

Mafarin aiki mai amfani ga yawancin ƙungiyoyi: **2-of-3** (mai jure matsala, ƙaramin buƙatar haɗin kai) ko **3-of-5** (na cibiyoyi, tsaro mafi girma).

---

## Shafuka Masu Alaƙa

- [FROST — Cikakken Bayanin Fasaha](FROST.md) — bayanan ƙirƙirar sirri na ƙa'idar (DKG, zagayen sanya hannu, proofs na tsaro)
- [Ywallet Jagorar Gwajin FROST](/guides/Ywallet_FROST_Demo) — bayanin baya, ba a ƙara kula da Ywallet
- [Maɓallan Kallo](Viewing_Keys.md) — damar karatu kawai ga adireshoshin masu kariya ta sirri (ƙarin fasali ga ajiyar da aka raba tsakanin masu riƙe da maɓalli)
- [Zcash Kadarorin Masu Kariya ta Sirri](Zcash_Shielded_Assets.md) — FROST ma muhimmin ginshiƙi ne don fitar da ZSA

## Albarkatu

- Takardar bincike ta [FROST (Komlo & Goldberg, 2020)](https://eprint.iacr.org/2020/852.pdf)
- Daftarin ma'aunin [IETF FROST (draft-irtf-cfrg-frost)](https://datatracker.ietf.org/doc/draft-irtf-cfrg-frost/)
- Aiwatarwar [Zcash Foundation FROST](https://frost.zfnd.org)
- [Chelsea Komlo — Menene Sa Hannun Threshold? (Zcon3)](https://youtu.be/cAfTTfblzoU?t=110)
- [Coinbase — Sa Hannun Dijital na Threshold](https://www.coinbase.com/blog/threshold-digital-signatures)
- [ROAST — Sa Hannun Threshold na Schnorr Mai Jure Jinkirin Sadarwa (Blockstream)](https://eprint.iacr.org/2022/550.pdf)
