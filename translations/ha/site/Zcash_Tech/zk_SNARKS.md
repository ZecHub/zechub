<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/zk_SNARKS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# ZKP & ZK-SNARKS

## A takaice

- **zk-SNARKs** = Takaitattun Hujjojin Ilimi Marasa Mu'amala na Sifili-Ilimi
- Suna ba wani ɓangare damar **tabbatar da cewa ya san wani abu** ba tare da bayyana bayanin da kansa ba
- Zcash yana amfani da zk-SNARKs don tabbatar da cewa mu'amalar kudi ta inganta (adadin ya yi daidai, ba a kashe abubuwan shigarwa ba) **ba tare da bayyana mai aikawa, mai karɓa, ko adadin ba**
- “Takaitacce” yana nufin proof ɗin ƙarami ne kuma ana iya tantance shi da sauri, har ma idan bayanin yana da sarƙaƙiya
- Pool na Orchard yana amfani da Halo 2, wani tsarin zk-SNARK da **ba ya buƙatar taron kafa amintattun ma'aunai**

---

## Mene ne Proof?

Proofs su ne tushen dukkan lissafi. Proof ikirari ne ko ka'idar da kuke ƙoƙarin tabbatarwa, tare da jerin matakan samo sakamako da ake amfani da su wajen nuna cewa an tabbatar da ka'idar. Misali, kowa zai iya tantancewa da kansa cewa kusurwoyin alwatika sun kai jimillar 180° (mai tantancewa).

**Proofs** 

Mai tabbatarwa ---> Ya gabatar da ikirari ---> Mai tantancewa ya zaɓa ---> Karɓa/Ƙi 

(Dukansu, mai tabbatarwa da mai tantancewa, algorithms ne)

A kimiyyar kwamfuta, ana kiran proofs da za a iya tantancewa yadda ya kamata da NP proofs. Ana iya tantance waɗannan gajerun proofs cikin lokaci na polynomial. Babban ra'ayin shi ne “Akwai mafita ga wata ka'ida, kuma ana miƙa ta ga mai tantancewa don ya bincika”


<a href="">
    <img width="853" height="396" alt="NPlanguage1" src="/content-images/d25345cf-e958-4ce2-b01d-f4e7f2db9551-1ac56e56d7.webp" alt="" width="600" height="400"/>
</a>


A cikin yaren NP = dole ne sharuɗɗa biyu su cika: 

Cikawa: Mai tantancewa zai karɓi ikirari na gaskiya (yana ba masu tabbatarwa masu gaskiya damar samun tantancewa)

Ingancin tabbaci: Ikirari na ƙarya ba za su sami proofs ba (duk wata dabara ta yaudarar mai tabbatarwa ba za ta iya tabbatar da ingancin ikirari na ƙarya ba).


### Proofs na Mu'amala da na Yiwuwa

**Mu'amala**: Maimakon karanta proof kawai, mai tantancewa yana yin mu'amala da mai tabbatarwa ta hanyar musayar saƙonni a zagaye da dama.

**Bazuwar**: Ana zaɓar buƙatun mai tantancewa ga mai tabbatarwa bisa bazuwar, kuma mai tabbatarwa dole ne ya iya amsa kowannensu daidai. 


<a href="">
 <img width="855" height="399" alt="IPmodel1" src="/content-images/1542be12-d3fd-4934-8413-0d16f95b8d10-58bfcb4059.webp" alt="" width="600" height="400"/>
</a>


Ta hanyar haɗa mu'amala da bazuwar, ana iya tabbatar da ikirari ga mai tantancewa marar sani cikin Lokacin Polynomial na Yiwuwa (PPT). 

Shin Interactive Proofs na iya tantance fiye da NP proofs yadda ya kamata?

NP Proofs da IP proofs:

|  Bayani   |    NP     | IP    |
|--------------|-----------|--------|
|    NP        |  eh      |  eh   |
|    CO-NP     |  a'a       |  eh   |
|    #P        |  a'a       |  eh   |
|    PSPACE    |  a'a       |  eh   |


NP - Akwai mafita ga wani bayani

CO-NP - Tabbatar da cewa babu mafita ga wani bayani

#P - Ƙirga yawan mafita da ke akwai ga wani bayani

PSPACE  - Tabbatar da musayar jere tsakanin bayanai daban-daban

### Mene ne Zero Knowledge?

Abin da mai tantancewa zai iya ƙididdigewa bayan mu'amala daidai yake da abin da zai iya tabbatarwa tun kafin mu'amalar. Mu'amalar zagaye-zagaye da dama tsakanin mai tabbatarwa da mai tantancewa ba ta ƙara ƙarfin lissafi na mai tantancewa ba.

**Gwajin Kwaikwayo Paradigm**

Ana amfani da wannan gwaji a duk fannin cryptography. Yana gabatar da “Ra'ayi na Gaskiya” da “Ra'ayi da aka Kwaikwaya”. 

Ra'ayi na Gaskiya: Duk tarihin mu'amala mai yiwuwa tsakanin mai tabbatarwa da mai tantancewa (P,V)

Ra'ayi da aka Kwaikwaya: Mai tantancewa yana kwaikwayon duk mu'amala mai yiwuwa tsakanin mai tabbatarwa da mai tantancewa 

<a href="">
    <img width="850" height="397" alt="simulation1" src="/content-images/0e68649d-a231-44d8-a76a-25a307f68b9e-ba1f0027cf.webp"  alt="" width="600" height="400"/>
</a>

Mai bambancewa na lokacin polynomial yana ƙoƙarin gano ko yana kallon ra'ayi na gaskiya ko wanda aka kwaikwaya, kuma ya riƙa neman samfur daga duka biyun.

Ana cewa ra'ayoyin biyu “ba za a iya bambance su ta fuskar lissafi” idan ga duk algorithms/dabarun bambancewa, ko da sun karɓi adadin samfurori na polynomial daga na gaskiya ko wanda aka kwaikwaya, yiwuwar ita ce >1/2. 

**Hujjojin Ilimi na Zero-Knowledge**

Wata yarjejeniya ta mu'amala (P,V) zero-knowledge ce idan akwai kwaikwayo (algorithm) wanda, ga kowane mai tantancewa na lokacin polynomial na yiwuwa (idan ka'idar daidai ce), rarrabuwar yiwuwar da ke bayyana ra'ayi na gaskiya da wanda aka kwaikwaya ba za a iya bambance ta ta fuskar lissafi ba. 

Yarjejeniyoyin mu'amala suna da amfani idan mai tantancewa guda ɗaya ne. Misali, mai duba haraji a manhajar “proof na haraji” ta zero-knowledge.

## Mene ne SNARK?

**Takaitacciyar Hujjar Ilimi Marar Mu'amala**

Ma'ana ta gaba ɗaya - Gajeren proof ne cewa bayani gaskiya ne. Dole ne proof ɗin ya zama gajere kuma mai saurin tantancewa. A cikin SNARKS, ana aika saƙo guda daga mai tabbatarwa zuwa mai tantancewa. Daga nan mai tantancewa zai iya zaɓar karɓa ko ƙi. 

Misalin bayani: “Na san saƙo (m) wanda SHA256(m)=0”

A cikin zk-SNARK, proof ɗin ba ya bayyana komai game da saƙon (m).

**Polynomials**: Jimillar kalmomi masu ɗauke da ƙima ta dindindin (kamar 1,2,3), masu canzawa (kamar x,y,z), da ƙarfin masu canzawa (kamar x², y³). 

Misali: “3x² + 8x + 17”

**Da'irar Lissafi**: Samfuri ne na ƙididdigar polynomials. A faɗaɗɗiyar ma'ana, ana iya ayyana ta a matsayin Directed Acyclic Graph, inda ake aiwatar da aikin lissafi a kowane node na jadawalin. Da'irar ta ƙunshi ƙofofin ƙari, ƙofofin ninkawa da wasu ƙofofin ƙima ta dindindin. Kamar yadda Boolean circuits ke ɗaukar bits a cikin wayoyi, Arithmetic circuits suna ɗaukar integers.


<a href="">
<img width="785" height="368" alt="circuit1" src="/content-images/be1de1d6-60d3-4fd1-b9a2-5094c65d696f-dbd3177247.webp" alt="" width="300" height="200"/>
</a>

A wannan misalin, mai tabbatarwa yana son shawo kan mai tantancewa cewa ya san mafita ga da'irar lissafin.  

**Commitments**: Don yin haka, mai tabbatarwa zai saka duk ƙimomin da ke da alaƙa da da'irar, na sirri da na jama'a, cikin commitment. Commitments suna ɓoye abubuwan da aka saka ta amfani da wani aiki wanda ba za a iya juya sakamakonsa ba.

Sha256 misali ne na aikin hashing da za a iya amfani da shi a tsarin commitment.

Bayan mai tabbatarwa ya yi commitment ga ƙimomin, ana aika commitments ga mai tantancewa (da tabbacin cewa ba zai iya gano ko ɗaya daga cikin ƙimomin asali ba). Daga nan mai tabbatarwa zai iya nuna wa mai tantancewa cewa ya san kowace ƙima a nodes na jadawalin. 

**Canjin Fiat-Shamir**

Don mayar da yarjejeniyar *marar mu'amala*, mai tabbatarwa yana samar da bazuwar (da ake amfani da ita a matsayin ƙalubalen ɓoye) a madadin mai tantancewa, ta amfani da aikin cryptographic hash. Ana kiran wannan random oracle. Daga nan mai tabbatarwa zai iya aika saƙo guda ga mai tantancewa, wanda zai iya bincika ko daidai ne. 

Don samar da SNARK da za a iya amfani da shi ga da'irori na gaba ɗaya, ana buƙatar abubuwa biyu:

Tsarin commitment na aiki: Yana ba mai yin commitment damar yin commitment ga polynomial da gajeren rubutu, wanda mai tantancewa zai iya amfani da shi don tabbatar da ƙimomin da aka yi ikirarin samu daga polynomial ɗin da aka yi commitment gare shi.

Polynomial interactive oracle: Mai tantancewa yana tambayar mai tabbatarwa (algorithm) ya buɗe duk commitments a wurare daban-daban da ya zaɓa, ta amfani da tsarin polynomial commitment, sannan ya bincika ko alaƙar da ke tsakaninsu gaskiya ce.

**Saita**

Hanyoyin saiti suna taimaka wa mai tantancewa ta hanyar taƙaita da'ira da samar da sigogin jama'a. 

<a href="">
<img width="845" height="398" alt="setup1" src="/content-images/c41212ca-b5e9-4ac8-8695-be612c45a679-80a6a87752.webp" alt="" width="600" height="300"/>
</a>

**Nau'ikan saitin kafin aiwatarwa**:

Taron kafa amintattun ma'aunai na kowace da'ira - Ana gudanar da shi dabam ga kowace da'ira. Common reference string (CRS) da aka samar yana ƙunshe da sigogin jama'a da masu tabbatarwa da masu tantancewa ke amfani da su. Abin da dole ne a ɓoye kuma a lalata shi shi ne kayan sirrin saitin da ake samarwa a tsakani (“sharar guba”), ba CRS ba. Bayanin sigogin jama'a na ECC[](https://zodl.com/snark-parameters/) ya bambanta waɗannan biyun.

Idan aka adana ko aka sake gano kayan sirrin saitin da ake buƙata, mai tabbatarwa marar gaskiya zai iya samar da proofs na bayanan ƙarya. A bikin MPC, tsaro na iya dogara ga aƙalla mahalarci ɗaya da ke bin yarjejeniya tare da lalata gudummawar sirrinsa.

Saitin duniya da aka amince da shi - Taron kafa amintattun ma'aunai guda ɗaya yana samar da sigogi da za a iya amfani da su wajen samo maɓallan tabbatarwa da tantancewa ga da'irori da dama cikin iyakokin girman da ake tallafawa. Wannan har yanzu yana ɗauke da zato cewa za a lalata sirrin; “na duniya” ba yana nufin bayyane ga jama'a ba.

Saitin bayyane ga jama'a (ba tare da taron kafa amintattun ma'aunai ba) - Ana iya samar da ma'aunai na jama'a ba tare da wani sirrin ƙofa na saitin da dole ne a amince da wani ya lalata ba. Wannan ba yana nufin cewa tabbatarwa ba ta amfani da bazuwar bayanai ko kuma tsarin ba shi da ma'aunai na jama'a. Littafin [Halo 2 ](https://zcash.github.io/halo2/background/pc-ipa.html#setup) yana ba da misalin ma'aunai na rukuni na jama'a.


**Nau'ikan gine-ginen SNARK proof**:

[Groth16](https://eprint.iacr.org/2016/260): Yana buƙatar Taron kafa amintattun ma'aunai, amma proofs ɗinsa gajeru ne sosai kuma ana iya tantance su da sauri.

[Sonic](https://www.youtube.com/watch?v=oTRAg6Km1os)/[Marlin](https://www.youtube.com/watch?v=bJDLf8KLdL0)/[PLONK](https://eprint.iacr.org/2019/953): Saitin duniya da aka amince da shi.

[DARK](https://eprint.iacr.org/2019/1229)/[Halo](https://eprint.iacr.org/archive/2019/1021/20200218:011907)/[STARK](https://www.youtube.com/watch?v=wFZ_YIetK1o): Ba sa buƙatar Taron kafa amintattun ma'aunai, amma suna samar da proofs da suka ɗan fi tsawo ko kuma tabbatarwarsu na iya ɗaukar lokaci mai tsawo. 

SNARKS suna da amfani idan ana buƙatar masu tantancewa da dama, kamar a blockchain irin su Zcash ko zk-Rollup irin su [Aztec](https://docs.aztec.network), don kada nodes masu tantancewa da dama su yi mu'amala zagaye da dama da kowane proof. 

## Ta yaya ake aiwatar da zk-SNARK a Zcash?

Gabaɗaya, zero-knowledge proofs kayan aiki ne na tilasta halayya ta gaskiya a cikin yarjejeniyoyi ba tare da bayyana wani bayani ba. 

Zcash blockchain ne na jama'a da ke ba da damar mu'amaloli masu zaman kansu. Ana amfani da zk-SNARK wajen tabbatar da cewa mu'amalar kudi ta sirri ta inganta bisa ƙa'idojin yarjejeniyar hanyar sadarwar, ba tare da bayyana wasu bayanai game da mu'amalar ba. 

[Bayanin Bidiyo](https://www.youtube.com/watch?v=Kx4cIkCY2EA) - A cikin wannan lacca, Ariel Gabizon ya yi bayanin Zcash Itacen Commitment na Kimar kudi ta sirri, Kimanta Polynomial a Makance, da Ƙalubalen da Aka Ɓoye ta Hanyar Homomorphic, da yadda ake aiwatar da su a kan hanyar sadarwar. 

Karanta littafin [Halo2 don ƙarin bayani](https://zcash.github.io/halo2/index.html).

## Sauran Aikace-aikacen Zero-Knowledge 

zk-SNARKs suna ba da fa'idodi da dama a aikace-aikace iri-iri. Mu duba wasu misalai.

**Faɗaɗa ƙarfin aiki**: Ana cimma wannan ta hanyar “Fitar da Ƙididdiga Waje”. Ba lallai ne a yi amfani da zero-knowledge ba domin chain na L1 ya tantance aikin wani sabis na waje. Mu'amaloli ba lallai ne su kasance masu zaman kansu a kan zk-EVM ba.

Amfanin sabis na Rollup da ya dogara da proof (zk-Rollup) shi ne iya sarrafa rukuni na ɗaruruwa ko dubbai na mu'amaloli, sannan L1 ya tantance wani gajeren proof cewa an sarrafa dukkan mu'amaloli daidai, ta haka yana ƙara saurin sarrafa mu'amalolin hanyar sadarwar sau 100 ko 1000.

<a href="">
  <img width="606" height="336" alt="zkvm1" src="/content-images/a3cbb5c9-8767-4b34-9fcb-868ca421838f-d69b264b5b.webp" width="600" height="300"/>
</a>


**Haɗin gwiwar juna**: Ana cimma wannan a zk-Bridge ta hanyar “kulle” kadarori a kan source chain, sannan a tabbatar wa target chain cewa an kulle kadarorin (proof na yarjejeniya).

**Bin ƙa'idoji**: Ayyuka irin su [Espresso](https://www.espressosys.com/blog/decentralizing-rollups-announcing-the-espresso-sequencer) na iya tabbatar da cewa mu'amalar kudi ta sirri ta bi dokokin banki na cikin gida ba tare da bayyana bayanan mu'amalar ba. 

**Yaƙi da Yaɗa Labaran Ƙarya**: Daga cikin misalai da dama a wajen blockchain da cryptocurrency, ana iya samar da proof kan hotunan da kamfanonin labarai da kafafen yaɗa labarai suka sarrafa, domin masu kallo su iya tantance tushen hoto da dukkan ayyukan da aka yi masa da kansu. https://medium.com/@boneh/using-zk-proofs-to-fight-disinformation-17e7d57fe52f


____


Ƙarin Koyo: 

[Littafin Magana na Zero-Knowledge - a16z Crypto](https://a16zcrypto.com/zero-knowledge-canon/)

[zkSNARK's tare da Hanh Huynh Huu](https://www.youtube.com/watch?v=zXF-BDohZjk)

[Zcash: Halo 2 da SNARKs ba tare da Tarukan Kafa Amintattun Ma'aunai ba - Sean Bowe a Dystopia labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)

[Proofs na Zero-Knowledge tare da Avi Wigderson - Numberphile](https://youtu.be/5ovdoxnfFVc)

[Proofs na Zero-Knowledge na Mu'amala - Labarin Chainlink](https://blog.chain.link/interactive-zero-knowledge-proofs/)

[Lacca ta 1: Gabatarwa da Tarihin ZKP - zklearning.org](https://www.youtube.com/watch?v=uchjTIlPzFo)

[Sauƙaƙƙen Bayani kan Da'irori na Lissafi - Medium](https://medium.com/web3studio/simple-explanations-of-arithmetic-circuits-and-zero-knowledge-proofs-806e59a79785)

[Faɗaɗa Ƙarfin Aiki Ba Abin Sha'awa Ba Ne, Sirrin Kudi Ya Mutu: ZK-Proofs, Me Za A Yi Da Su?](https://www.youtube.com/watch?v=AX7eAzfSB6w)

---

## Shafuka Masu Alaƙa

- [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools) — Yadda ake amfani da zk-SNARKs a rukunin ƙimar Zcash
- [Halo](/zcash-tech/halo) — Tsarin Zcash na zk-SNARK wanda ke kawar da buƙatar tarukan kafa amintattun ma'aunai
- [Tsaron Bayan Quantum a cikin Zcash](/zcash-tech/post-quantum-security) - Yadda haɗarin quantum na gaba ke da alaƙa da cryptography na Zcash
- [Zcash Kadarori Masu Kariya Ta Sirri](/zcash-tech/zcash-shielded-assets) — ZSAs da aka gina bisa fasahar zk-SNARK
- [Mene ne ZEC da Zcash](/start-here/what-is-zec-and-zcash) — Gabatarwa ga Zcash da tsarin sirrinsa
- [Wa Zai Iya Ganin Zcash Payment ɗinku?](/start-here/who-can-see-your-zcash-payment) — Abin da ke bayyana ga jama'a da abin da kariya ke ɓoyewa
