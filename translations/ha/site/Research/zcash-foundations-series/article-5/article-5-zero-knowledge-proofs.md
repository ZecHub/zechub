# Proof na sifili-sani (zero-knowledge): Tabbatar da cewa kana da gaskiya ba tare da bayyana dalili ba
##### Bincike na asali daga [Annkkitaaa](https://github.com/Annkkitaaa)

![alt text](/content-images/image-23-71534bece9.webp)

### Labulen da ke ba duniya damar tabbatar da abin da ba za ta taɓa iya gani ba

> **Jeri:** *Zcash daga Ka’idojin Farko* . **Makala ta 5 . Proof na sifili-sani**
> **Masu karatu:** Sababbin masu koyo. Za mu yi amfani da dukkan makalolin da suka gabata (filayen ƙarewa, masu lankwasawa, commitment, Merkle bishiyoyi), amma za mu sake tuna kowace fahimta a lokacin da muke buƙatarta.
> **Abin da za ku koya:** Fahimta mai sauƙi kuma daidai game da ma’anar proof na sifili-sani, tabbaci uku da yake bayarwa, yadda ake tabbatar da kowace irin magana, da abin da ke ba da ƙarfi ga Zcash's Sapling da Orchard.

Wannan ita ce makalar da dukkan jerin makalolin suka dosa. Tun daga [Makala ta 0](../article-0/article-0-shielded-transaction), muna ta cewa ana tantance biyan kudi “a bayan labule,” ana tabbatar da ingancinsa ba tare da bayyana komai ba. Proof na sifili-sani shi ne wannan labulen. Shi ne abin da a ƙarshe ke warware saɓanin da muka fara da shi: *Ta yaya jama’a za su tabbatar da mu'amalar kudi da ba a yarda su gani ba?*

---

## 1. Me ya sa ya kamata ku kula?

Ku tuna da saɓanin da ke zuciyar Zcash:

- Sarkar tubalan abin dogaro ce domin ana iya **tantance ta a bainar jama’a**.
- Zcash payments **suna da sirri gaba ɗaya**: adadi, mai aikawa, mai karɓa, duk a ɓoye.

Waɗannan abubuwa biyu suna kama da ba za su iya kasancewa tare ba. Tabbatarwa tana kama da *buƙatar* dubawa. Sirrin kudi kuma *yana hana* dubawa. Idan ba za ku iya warware wannan saɓani ba, ba za ku iya samun kuɗi masu sirri da kowa zai amince da su ba.

**Proof na sifili-sani (zero-knowledge proof, ZKP)** shi ne mafita. Yana ba **mai tabbatarwa** damar shawo kan **mai tantancewa** cewa magana gaskiya ce **ba tare da bayyana wani abu fiye da gaskiyar maganar ba.** Babu adadi. Babu bayanan ainihi. Babu Kimar kudi ta sirri. Sai dai: *“Komai a nan yana bin ƙa’idoji.”* Bari mu gina fahimta kafin mu shiga kowace irin fasaha.

---

## 2. Fahimta ta sauƙi: misalai uku na yau da kullum

**Proof cewa kun san kalmar sirri, ba tare da faɗinta ba.** Shafin yanar gizo zai iya tantance cewa kun san kalmar sirrinku ta hanyar kallonku kuna buɗe wani abu da kalmar sirrin kaɗai za ta iya buɗewa, ba tare da ganin kalmar sirrin kanta ba. Kuna tabbatar da *sani* ba tare da *bayyanawa* ba.

**Abokin da ba ya bambance launuka da ƙwallo biyu.** Kuna riƙe da ƙwallo ja da kore waɗanda suke kama da juna ga abokinku da ba ya bambance launuka. Kuna son shawo kansa cewa suna da *launuka dabam* ba tare da gaya masa wacce ce wace ba. Ya ɓoye su a bayansa, yana iya sauya musu wuri idan ya ga dama, sannan ya nuna muku ɗaya. Kuna faɗin ko ya sauya musu wuri. Idan ƙwallayen da gaske sun bambanta, koyaushe za ku amsa daidai. Idan kuwa iri ɗaya ne, sai dai ku yi hasashe, kuma za ku yi daidai rabin lokaci ne kawai. Bayan zagaye 20, jerin amsoshinku da ba su taɓa yin kuskure ba zai shawo kansa cewa sun bambanta, amma ba zai taɓa sanin wacce ce ja ba. **Ya gamsu da gaskiya guda, alhali bai koyi wani abu ba.** Wannan shi ne misalin sifili-sani a taƙaice.

**Kogon.** Akwai ƙofa mai sihiri a bayan wani kogo mai siffar zobe, wadda kalmar sirri ce kaɗai ke buɗewa. Kuna da’awar kun san kalmar. Don tabbatar da hakan ba tare da bayyana ta ba: mai tantancewa yana jira a waje, yayin da kuke shiga ku zaɓi hanyar hagu ko dama bisa sa’a. Sai mai tantancewar ya kira wace hanya yake son ku *fito* ta. Idan da gaske kun san kalmar, koyaushe kuna iya yin abin da ya nema (za ku iya buɗe ƙofar ku sauya hanya idan ya zama dole). Idan kuna yaudara, za ku iya fitowa ta hanyar da ta dace bisa sa’a kawai, da yiwuwar 50/50 a kowane zagaye. Ku maimaita sau 20, yiwuwar mai yaudara ya tsira ta ragu ƙasa da ɗaya cikin miliyan.

Wannan labarin kogon yana nuna a ɓoye **tabbaci uku** da kowane proof na sifili-sani dole ne ya bayar.

---

## 3. Tabbaci ukun

![alt text](/content-images/image-24-b559d31849.webp)

| Tabbaci | A cikin labarin kogon | A cikin Zcash |
|---|---|---|
| **Cikawuwa** | Idan kun san kalmar, koyaushe za ku fito ta hanyar da ta dace | Ingantacciyar mu'amalar kudi koyaushe tana samar da proof da aka amince da shi |
| **Ingancin hana yaudara** | Ana kama mai yaudara da yiwuwar da ta yi yawa sosai | Mu'amalar kudi ta zamba (ƙirƙirar kuɗi na bogi, kashewa sau biyu) ba za ta iya samar da proof da aka amince da shi ba |
| **Sifili-sani** | Mai tantancewa ba ya jin kalmar sirrin | Cibiyar sadarwa ba ta san adadi, adireshoshin, ko wace Kimar kudi ta sirri ba |

Idan ɗaya daga cikin waɗannan ya gaza, tsarin ya lalace: idan babu cikawuwa, ana ƙin karɓar mu'amalolin kudi na masu gaskiya; idan babu ingancin hana yaudara, masu jabun kuɗi za su ƙirƙiri kuɗi; idan babu sifili-sani, sirrin kudi zai ɓace.

---

## 4. Daga kogo zuwa *kowace magana*: circuits da shaidu

Kogon yana tabbatar da wata magana guda mai ban sha’awa. Zcash na buƙatar tabbatar da magana mai faɗi: *“Na san Kimar kudi ta sirri da ba a kashe ba a cikin bishiyar, an ba ni izinin kashe ta, an lissafa alamar hana sake kudi ta daidai, kuma jimillar abubuwan shigarwa na ta yi daidai da ta fitarwa.”* Ta yaya za mu wuce daga ƙwallo da kogo zuwa wannan?

Gadar da ke haɗa su ita ce fahimtar da ta ɗaure wannan jerin makaloli gaba ɗaya:

> **Ana iya sake rubuta kowace magana da za a iya tantancewa da lissafi a matsayin arithmetic circuit:** jerin ƙari da ninkawa a kan finite field (Makala ta 1).

Ku ɗauki circuit a matsayin jerin ƙa’idojin lissafi waɗanda *duk sai sun cika idan maganar gaskiya ce.* Abubuwan shigarwa na sirri da ke sa komai ya yi daidai—Kimar kudi ta sirrinku, makullinku, hanyar Merkle—ana kiran su **shaida (witness).**

![alt text](/content-images/image-25-2479377e43.webp)

Shi ya sa muka ware Makala ta 1 ga finite fields, da Makala ta 3 ga zashes masu dacewa da ZK: circuit yana aiki da lissafin filin, saboda haka dole ne a bayyana kowace aiki da ke cikin maganar (har da hash da hawan bishiyar Merkle a Makala ta 4) a wannan sigar. Yayin da aiki yake da sauƙin bayyana, proof ɗin zai fi ƙarami da sauri.

---

## 5. Yadda ake amfani da shi a aikace: mara hulɗa da taƙaitacce

Kogon yana buƙatar zagaye da dama na mu’amala. Wannan bai dace da sarkar tubalan ba, domin dole ne a wallafa proof sau ɗaya, kuma kowa ya tantance shi har abada. Gyare-gyare biyu ne ke magance wannan.

**Mara hulɗa (ra’ayin Fiat-Shamir).** A maimakon mai tantancewa na zahiri ya yi kira ga ƙalubalen bazuwar, mai tabbatarwa da kansa yana samar da “ƙalubalen bazuwar” ta hanyar yin *hash* na proof ɗin da ya riga ya gina. Tun da hash mai kyau ba ya iya hango sakamakonsa (Makala ta 3), mai tabbatarwa ba zai iya shirya ƙalubalen don su fifita shi ba. Tattaunawar da ke da mu’amala da yawa ta koma **proof guda cikakke** da kowa zai iya tantancewa daga baya, ba tare da hulɗa ba.

**Taƙaitacce.** Mafi kyawun tsare-tsare suna sa proof ya zama **ƙarami kuma mai saurin tantancewa, komai girman maganar.** Wannan shi ne abin ban mamaki ƙwarai.

> Proof na Groth16 (tsarin da Sapling ke amfani da shi) yana da kusan **bytes 192**, kuma ana tantance shi cikin millise seconds, *ko maganar da yake tabbatarwa ƙarama ce ko babba sosai.* Ɗarurruwan bytes kaɗan na iya tabbatar da lissafin da ya ƙunshi ƙa’idoji dubu da yawa.

Idan aka haɗa waɗannan, za ku sami gajeriyar kalmar da za ku gani ko’ina:

> **zk-SNARK** = **z**ero-**k**nowledge **S**uccinct **N**on-interactive **AR**gument of **K**nowledge. Zero-knowledge (ba ya bayyana komai), succinct (ƙarami da sauri), non-interactive (sau ɗaya), argument of knowledge (mai tabbatarwa da gaske *ya san* ingantacciyar shaida).

---

## 6. Matsala guda: kafa amintattun ma'aunai

Ba a samun komai kyauta. SNARK da yawa suna buƙatar **kafa** sau ɗaya domin samar da sigogin jama’a na circuit. Wannan kafa tana samar da bazuwar sirri a matsayin abin da ke biyo baya, kuma dole ne a **halaka** wannan sirrin. Idan wani ya riƙe shi, zai iya ƙirƙirar proofs na bogi, wato **ƙirƙirar kuɗi na bogi** (amma, abin lura, har yanzu ba zai iya karya sirrin kudi ba).

Ana yi wa wannan sirrin da ya rage laƙabin **sharar guba.** Don zubar da shi cikin aminci, Zcash ta gudanar da manyan **taron kafa tare da mahalarta da yawa**, inda mahalarta masu zaman kansu da yawa suka bayar da gudummawar bazuwar bayanai; muddin *ko mutum ɗaya* ya halaka nasa ɓangaren da gaskiya, ba za a iya dawo da sharar gubar ba.

![alt text](/content-images/image-26-cdad6625cd.webp)

Sabbin tsare-tsare sun cire wannan buƙata gaba ɗaya, kuma wannan na daga cikin manyan dalilan da ya sa Zcash ta inganta tsarin proof ɗinta a tsawon lokaci.

---

## 7. Inda wannan yake a cikin Zcash

| Tsari | Tsarin proof | Ana buƙatar kafa amintattun ma'aunai? | An gina shi a kan |
|---|---|---|---|
| **Sprout** (na farko-farko) | zk-SNARK na farko | I | taron kafa na asali |
| **Sapling** | **Groth16** | I (taron mahalarta da yawa na “Powers of Tau” + taron Sapling) | **BLS12-381** (Makala ta 2) |
| **Orchard** (na yanzu) | **Halo 2** | **Ba a buƙatar kafa amintattun ma'aunai** | **Pallas / Vesta** (Makala ta 2) |

Ci gaban daga Sprout zuwa Sapling zuwa Orchard ya fi komai ba da labarin proofs da ke ƙara ƙanƙanta da sauri, tare da cire buƙatar kafa amintattun ma'aunai. **Halo 2**, wanda Orchard ke amfani da shi, ba ya buƙatar wani taro kwata-kwata, kuma an gina shi ya tallafa wa *recursion* (proofs da ke tantance wasu proofs). Wannan shi ne dalilin da ya sa Orchard ke amfani da **zagayen** masu lankwasawa na Pallas/Vesta daga Makala ta 2: an daidaita kowane lankwasawa domin tantance proofs da aka rubuta a kan ɗayan.

Wannan ya kammala babban da’irar da ta fara a Makala ta 0. Sihirin “a bayan labule” shi ne **zk-SNARK**: yana tabbatar da cewa mu'amalar kudi taka ta cika wani arithmetic circuit mai ƙunshe da dukkan ƙa’idoji, yayin da ba ya bayyana komai sai alamar “ingantacce.”

---

## 8. Bayanin gaskiya

Fannin proofs na sifili-sani yana da zurfi, kuma da gangan muka tsaya ga fahimta ta asali. Ba mu fayyace takamaiman iyakar yiwuwar da ke cikin ingancin hana yaudara ba, cikakken sigar arithmetic circuit (R1CS, PLONKish, da sauransu), yadda polynomials da commitments ke mayar da circuit zuwa gajeren proof, ko ainihin yadda Groth16 da Halo 2 suke aiki a ciki. Labarin kogon proof ne mai *hulɗa*; tsare-tsaren da ake amfani da su a aikace ba su da hulɗa, kuma sun fi rikitarwa sosai. Babu ɗaya daga cikin waɗannan da ke sauya jigon: a tabbatar da cewa circuit ya cika ta amfani da shaida ta sirri, cikakke, mai ingancin hana yaudara, kuma ba tare da bayyana komai ba. Wannan fasahar ita kaɗai ta isa ta zama cikakken jerin makaloli.

---

## 9. Taƙaitawa

- **Proof na sifili-sani** yana ba mai tabbatarwa damar shawo kan mai tantancewa cewa magana gaskiya ce **yayin da ba ya bayyana wani abu**, yana warware saɓanin tantancewa da sirrin kudi.
- Dole ne ya cika tabbaci uku: **cikawuwa** (ana gamsuwa da maganganun gaskiya), **ingancin hana yaudara** (ba za a gamsu da na ƙarya ba), da **sifili-sani** (mai tantancewa yana koyon cewa “gaskiya ce” kawai).
- Ana mayar da kowace irin magana zuwa **arithmetic circuits** a kan finite field; abubuwan shigarwa na sirri da ke cika circuit su ne **shaida (witness)**. Shi ya sa finite fields da zashes masu dacewa da ZK suke da muhimmanci.
- **Fiat-Shamir** yana sa proofs su zama **marasa hulɗa** (sau ɗaya); mafi kyawun tsare-tsare suna kuma zama **taƙaitattu** (proof na Groth16 yana da kusan **bytes 192**, kuma ana tantance shi cikin millise seconds, komai girman maganar). Idan aka haɗa: **zk-SNARK**.
- Wasu SNARK suna buƙatar **kafa amintattun ma'aunai**; dole ne a halaka **sharar guba** da ta rage (ta taron mahalarta da yawa). Idan an saci sirrin, za a iya ƙirƙirar kuɗi na bogi, amma **ba** a karya sirrin kudi ba.
- **Sapling** yana amfani da **Groth16** (ana buƙatar kafa amintattun ma'aunai, BLS12-381); **Orchard** yana amfani da **Halo 2** (ba a buƙatar kafa amintattun ma'aunai, Pallas/Vesta, yana tallafa wa recursion).

---

## Ƙamus

| Kalma | Ma’ana a bayyane |
|---|---|
| **Zero-knowledge proof** | Shawo kan wani cewa magana gaskiya ce ba tare da bayyana wani abu ba |
| **Prover / Verifier** | Wanda ke samar da proof / wanda ke tantance shi |
| **Completeness** | Kullum ana amincewa da maganganun gaskiya (idan mai tabbatarwa mai gaskiya ne) |
| **Soundness** | Ana ƙin maganganun ƙarya (masu yaudara ba za su yi nasara sai da sa’a ba) |
| **Witness** | Abubuwan shigarwa na sirri da ke sa magana ta zama gaskiya |
| **Arithmetic circuit** | Sake rubuta magana a matsayin ƙari da ninkawa a kan finite field |
| **Non-interactive (Fiat-Shamir)** | Proof na sau ɗaya wanda ba ya buƙatar mu’amala kai tsaye |
| **Succinct** | Proof ɗin ƙarami ne kuma mai saurin tantancewa, komai girman maganar |
| **zk-SNARK** | Zero-knowledge Succinct Non-interactive ARgument of Knowledge |
| **Trusted setup / toxic waste** | Samar da sigogi sau ɗaya, inda dole ne a halaka sirrin da ya rage |

---

## Tambayoyi akai-akai

**Idan proof ba ya bayyana komai, ta yaya tantance shi zai zama da ma’ana?**
Domin an tsara lissafin yadda proof mai wucewa sai wanda ya samar da ingantacciyar shaida ta gaske. Wucewa tantancewa ita ce shaidar, ba tare da buƙatar bayyanawa ba.

**Shin wani zai iya ƙirƙirar proof na bogi?**
Ingancin hana yaudara yana sa hakan ba zai yiwu ba a aikace. Abin da ya keɓanta shi ne SNARK da aka riƙe sharar gubar kafa amintattun ma'aunansa; wannan ne ainihin dalilin da ya sa tarukan halaka ta suke da muhimmanci.

**Idan an lalata kafa amintattun ma'aunai, sirrina zai tonu?**
A’a. Hakan zai ba mai hari damar ƙirƙirar kuɗi *sababbi* na bogi, amma **ba** zai bayyana adadi, adireshoshin, ko Kimar kudi ta sirri ba. Sirrin kudi da ingancin hana yaudara tabbaci ne dabam-dabam.

**Me ya sa Zcash ta sauya tsarin proofs a tsawon lokaci?**
Domin proofs su ƙara ƙanƙanta da sauri, kuma tare da Halo 2, a cire buƙatar kafa amintattun ma'aunai gaba ɗaya tare da ba da damar recursion.

---

### Gwada fahimtarku

A cikin kogon, me ya sa yake da muhimmanci mai tantancewa ya zaɓi hanyar fita *bayan* mai tabbatarwa ya riga ya shiga, maimakon ya sanar da zaɓinsa tun farko? *(Amsa tana ƙasa.)*

<details><summary>Amsa</summary>

Idan mai tantancewa ya sanar da hanyar tun farko, mai yaudara da bai san kalmar ba zai iya shiga ta wannan hanyar tun farko, sannan ya dawo ta cikinta ba tare da buƙatar ƙofa ba. Zaɓi *bayan* mai tabbatarwa ya ƙuduri aniyar bin wata hanya yana tilasta wa mai yaudara dogaro da sa’a (50/50 a kowane zagaye), wanda ke sa maimaita zagayen ya zama abin gamsarwa. Wannan jerin “ka fara ƙudiri, sannan a ƙalubalance ka” shi ne ainihin abin da Fiat-Shamir ke kiyayewa ta hanyar samo ƙalubalen daga hash na proof ɗin da mai tabbatarwa ya riga ya ƙuduri aniyar bayarwa.
</details>

---

### Abin da ke gaba

**Makala ta 6 . Protocol na sirri, daga farko zuwa ƙarshe:** makala ta ƙarshe. Za mu haɗa kowace ƙulla, Kimar kudi ta sirri, commitments, bishiyar commitment na Kimar kudi ta sirri, alamar hana sake kudi, daidaiton ƙima, da proof na sifili-sani, mu gina cikakkiyar mu'amalar kudi ta sirri ta Zcash, mu kammala kowace da’ira da aka fara a Makala ta 0.

*Wannan na cikin jerin* Zcash daga Ka’idojin Farko *na* [ZecHub](https://zechub.org). *An ba da lasisi ƙarƙashin CC BY-SA 4.0.*
