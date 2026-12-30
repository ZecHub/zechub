<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/zk_SNARKS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# zk-SNARKs

zk-SNARK gajeren proof ne da ke nuna cewa magana gaskiya ce. Kowa na iya tantance shi cikin sauri, kuma ba ya bayyana komai sai dai cewa maganar gaskiya ce. Zcash na amfani da waɗannan proofs domin network ɗin ya iya tantance mu'amalar kudi mai kariya ta sirri (shielded) ba tare da sanin wanda ya aika ta, wanda ya karɓa ko adadin kuɗin da ta ƙunsa ba.

## A taƙaice

- **zk-SNARK** na nufin Zero-Knowledge Succinct Non-Interactive Argument of Knowledge.
- Yana ba ku damar tabbatar da cewa kun san wani abu ba tare da bayyana shi ba. “Succinct” na nufin proof ɗin ƙarami ne kuma ana iya tantance shi da sauri.
- A cikin Zcash, proof ɗin yana nuna cewa mu'amalar kudi mai kariya ta sirri tana da inganci (kuɗin suna nan, kuna da izinin kashe su, kuma adadin kuɗin ya daidaita) ba tare da bayyana cikakkun bayanai ba.
- Kowane pool na Zcash yana da nasa tsarin proof. Sprout ya fara da BCTV14, kuma Sapling na amfani da Groth16, kuma duka biyun suna buƙatar taron kafa amintattun ma'aunai. Orchard na amfani da Halo 2, wanda ba ya buƙatar haka.
- Tsarin proof na iya kasancewa da kurakurai. A 2026, an gano wani ƙuntatawa da ya ɓace a cikin da'irar Orchard kuma aka gyara shi; Orchard tun daga Ironwood (NU6.3) ana iya kashe kuɗi kawai.

---

## Misali na gani / Kwatanci

### Sudoku da aka warware

A ce kun yi iƙirarin cewa kun warware Sudoku mai matuƙar wahala. Kuna iya nuna grid ɗin da kuka cika, amma hakan zai sa mai tantancewa ya koyi amsar ku kuma ya iya kwafa ta. Proof na zero-knowledge kamar ba wa mai tantancewa ɗan takardar shaida ne da ke gamsar da shi cewa akwai ingantacciyar amsa, alhali grid ɗin kansa yana nan a ɓoye.

Ainihin proofs lissafi ne, ba takarda ba, amma ra'ayin ɗaya ne. Network ɗin Zcash shi ne mai tantancewa, kuma “amsar” ita ce bayanan sirri na mu'amalar ku.

## Abin da proof ke nunawa a cikin mu'amalar kudi ta Zcash

Idan kuka aika ZEC masu kariya ta sirri, wallet ɗinku yana gina proof a kan na'urarku kuma ya haɗa shi da mu'amalar kudin. Kowanne node yana tantance proof ɗin, kuma yana gamsar da su cewa:

- kuɗin da kuke kashewa suna cikin pool ɗin,
- kuna da izinin kashe su,
- ba a kashe kuɗin guda sau biyu ba,
- adadin kuɗin da ke shiga da wanda ke fita sun daidaita.

Nodes ɗin ba sa sanin ko kaɗan daga cikin cikakkun bayanan da ke ƙasa. Proof ɗin ba rufaffen bayanai ba ne: ana ɓoye abubuwan da ke cikin biyan kudi, har da sakon sirrinsa, dabam domin wanda zai karɓa.

## Tsarin proofs bisa ga pool

| Pool | Tsarin proof | Taron kafa amintattun ma'aunai |
|--|--|--|
| Sprout | BCTV14 a lokacin ƙaddamarwa, daga baya Groth16 | I, daga wani biki na 2016 |
| Sapling | Groth16 | I, daga wani biki na mahalarta da yawa |
| Orchard | Halo 2 | A'a |
| Ironwood | Yana amfani da tsarin Orchard ([ZIP 258](https://zips.z.cash/zip-0258)) | Duba shafin [Ironwood](/zcash-tech/ironwood) |

Taron kafa amintattun ma'aunai yana samar da bazuwar sirri da dole ne a lalata. Idan wani ya riƙe ta, zai iya ƙirƙirar proofs na bogi, ma'ana ƙirƙirar kuɗi daga babu. Ba zai bayyana bayanan sirrin kowa ba. Halo 2 ya cire wannan dogaro, wanda shi ne babban dalilin da ya sa aka gina Orchard a kansa. Sprout tsohon pool ne; duba [Sprout](/zcash-tech/sprout) da [Sapling](/zcash-tech/sapling) don ƙarin bayani kan tsofaffin tsare-tsaren.

### Abin da ya faru a 2026

Rashin buƙatar taron kafa amintattun ma'aunai ba yana nufin babu kurakurai ba. A watan Mayu na 2026, masu bincike sun gano ƙuntatawa da ta ɓace a cikin da'irar Orchard (CVE-2026-54496), wadda a ka'ida za ta iya ba mai ƙirƙirar proofs na rashin gaskiya damar ƙirƙirar proof na bogi. [NU6.2](/zcash-tech/nu6-2) sun gyara shi, kuma ba a bayar da rahoton wata shaida ta amfani da wannan rauni ba. Daga baya, [Ironwood (NU6.3)](/zcash-tech/ironwood) ya sa Orchard ya zama na kashe kuɗi kawai. A watan Yuli na 2026, zkSecurity ya wallafa [binciken tsaroOrchard na lambar ](https://reports.zksecurity.xyz/reports/zcash-orchard/) da aka gyara (orchard 0.14.0 da halo2_gadgets 0.5.0), wanda Tachyon Foundation ta ba da kwangilarsa. Rahoton ya bayyana cewa abubuwan da aka gano ba su shafi tsaron tsarin Orchard da aka tura ba. Shafin [Halo](/zcash-tech/halo) yana ɗauke da cikakken tarihin abubuwan da suka faru.

## Kurakuran da aka fi yi

| Abin da aka fi yarda da shi | Haƙiƙanin abin da yake faruwa |
|--|--|
| “zk-SNARK yana sa kowace mu'amalar kudi ta Zcash ta kasance mai sirri.” | Proof ɗin yana kare mu'amalolin kudi masu kariya ta sirri. Mu'amalar kudi da ta shafi adireshin karbar kudi bayyane ga jama'a har yanzu tana bayyana waɗannan sassan. |
| “Duk rukunin ZEC masu kariya ta sirri na Zcash suna amfani da proofs iri ɗaya.” | Sprout ya fara da BCTV14, Sapling na amfani da Groth16, kuma Orchard na amfani da Halo 2. |
| “Rashin buƙatar taron kafa amintattun ma'aunai yana nufin tsarin ba zai iya samun kurakurai ba.” | Abin da kawai yake yi shi ne cire haɗari guda ɗaya. Kuskuren da'irar Orchard na 2026 ya nuna cewa da'irori har yanzu na iya kasancewa da kurakurai. |
| “Proof ɗin ne yake ɓoye biyan kudina.” | Proof ɗin yana nuna inganci. Ana ɓoye abubuwan da ke cikin biyan kudi ta hanyar rufaffen bayanai da kuma tsarin Kimar kudi ta sirri. |
| “Ana iya juya proof na zero-knowledge don dawo da bayanan.” | An gina shi ne ta yadda ba ya bayyana komai fiye da gaskiyar maganar. |

---

## Cikakken bayani: yadda zk-SNARKs ke aiki

Sassan da ke ƙasa suna bayani kan ka'idar da ke bayan proofs. Ba sai kun karanta su ba kafin amfani da Zcash.

### Proofs da za a iya tantancewa da sauri

Proof wata da'awa ce tare da jerin matakai da ke ba kowa damar tabbatar da cewa da'awar gaskiya ce. Lissafi yana aiki haka: kowa zai iya tantancewa da kansa cewa jimillar kusurwoyin alwatika digiri 180 ne; mai tantancewa shi ne ke yin wannan aiki. A fannin cryptography, mai gabatar da proof da mai tantancewa duka algorithms ne.

Kimiyyar kwamfuta tana kiran proofs da za a iya tantancewa yadda ya kamata **NP proofs**. Manufar ita ce akwai mafita, kuma mai gabatar da proof yana miƙa ta domin mai tantancewa ya bincika cikin lokacin polynomial. Tsarin proof na irin wannan yana da siffofi biyu:

- **Cikar hujja:** Da'awa ta gaskiya tana da proof, kuma mai gabatar da proof mai gaskiya na iya sa a karɓe shi.
- **Ingancin hujja:** Da'awa ta ƙarya ba ta da proof. Babu mai gabatar da proof na yaudara da zai iya gamsar da mai tantancewa game da wani abu na ƙarya.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-np-proof.svg" alt="Mai gabatar da proof yana aika shaida w don da'awa x ga mai tantancewa, wanda ke gudanar da bincike sannan ya karɓa ko ya ƙi" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

### Mu'amala da bazuwar

Maimakon karanta proof guda ɗaya, mai tantancewa na iya tattaunawa da mai gabatar da proof ta zagaye da dama. Tambayoyin mai tantancewa bazuwar ne, don haka dole ne mai gabatar da proof ya iya amsa kowace tambaya daidai. Idan aka haɗa mu'amala da bazuwar, mai tantancewa da ke aiki da lokacin polynomial mai yiwuwa kawai zai iya gamsuwa da da'awoyin da proof guda ɗaya na NP ba zai iya tabbatarwa yadda ya kamata ba.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-interactive-proof.svg" alt="Mai gabatar da proof da mai tantancewa suna musayar amsoshi da tambayoyi a zagaye da dama, sannan mai tantancewa ya karɓa ko ya ƙi" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

| Nau'in bayani | Ma'ana | Proof guda ɗaya na NP | Proof na mu'amala |
|--|--|--|--|
| NP | Akwai mafita | I | I |
| co-NP | Babu mafita | Ba a ganin hakan zai yiwu | I |
| #P | Ƙirga yawan mafita | Ba a ganin hakan zai yiwu | I |
| PSPACE | Bayanai masu musanyawa | Ba a ganin hakan zai yiwu | I |

### Ma'anar zero-knowledge

Protocol yana da zero-knowledge idan mai tantancewa bai koyi komai daga mu'amalar ba fiye da cewa da'awar gaskiya ce. Abin da mai tantancewa zai iya ƙididdigewa daga baya, tun farko ma zai iya ƙididdige shi: zagayen saƙonnin bai ƙara masa iko ba.

Masana cryptography suna bayyana wannan a hukumance da **simulator**, algorithm da bai san sirrin ba amma duk da haka zai iya samar da bayanan tattaunawa masu kama da ainihin tattaunawa tsakanin mai gabatar da proof da mai tantancewa. Ra'ayoyin biyu, na ainihi da na kwaikwayo, **ba za a iya bambance su ta lissafi ba** idan babu algorithm mai inganci da aka ba samfurori da yawa da zai iya bambance su fiye da zato. Wato, damar zaɓar wanda ya dace tana nan a 1/2, tare da ƙarin kaso mai ƙanƙanta da ba shi da wani tasiri.

Protocols na mu'amala sun fi amfani idan mai tantancewa guda ɗaya ne, kamar mai binciken haraji a proof na zero-knowledge kan haraji.

### Menene SNARK?

**SNARK** na nufin Succinct Non-Interactive Argument of Knowledge: gajeren proof da ke nuna cewa magana gaskiya ce, mai saurin tantancewa, kuma ana aikawa a saƙo guda daga mai gabatar da proof zuwa mai tantancewa, wanda daga nan zai karɓa ko ya ƙi. **zk-SNARK** yana ƙara sifar zero-knowledge, don haka proof ɗin ba ya bayyana komai game da bayanan sirri.

Misali, ana iya tabbatar da maganar “Na san saƙon m wanda SHA256(m) yake daidai da ƙimar da aka bayar” ba tare da bayyana m ba.

### Daga lissafi zuwa proof

SNARK yana farawa ne da mayar da maganar zuwa matsalar **polynomial**. Polynomial jimillar wasu kalmomi ne da aka gina daga lambobi marasa canji, masu canji da ƙarfin masu canji, kamar 3x² + 8x + 17. Ana rubuta lissafin da kansa a matsayin **da'irar lissafi**: zane mai nodes da ke da alkibla kuma ba ya zagayawa, inda kowanne node ke aiwatar da ƙari ko ninkawa; kamar yadda da'irar boolean ke ɗaukar bits a wayoyinta, sai dai a nan lambobi ake amfani da su.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-arithmetic-circuit.svg" alt="Da'irar lissafi: bayanan shigarwa a da b suna shiga ƙofar ƙari, sannan sakamakonta da bayanan shigarwa c su shiga ƙofar ninkawa wadda ke samar da c ninka a da b" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

A cikin wannan misalin, mai gabatar da proof yana son gamsar da mai tantancewa cewa ya san ƙimomin a, b da c da suka cika sharuddan da'irar.

1. **Commitments.** Mai gabatar da proof yana sanya dukkan ƙimomin da'irar, na sirri da na jama'a, a cikin commitment. Commitment yana ɓoye bayanan shigarsa ta amfani da aiki wanda ba za a iya juya sakamakonsa ba. Aikin hash kamar SHA-256 misali ne na abin da tsarin commitment zai iya amfani da shi. Mai gabatar da proof yana aika commitments ɗin ga mai tantancewa, wanda ba zai iya gano ainihin ƙimomin daga cikinsu ba, sannan ya nuna cewa ya san ƙimar da ke kowane node.
2. **Rashin mu'amala.** Canjin Fiat-Shamir yana kawar da musayar saƙonni. Mai gabatar da proof yana samar da ƙalubalen bazuwar da mai tantancewa zai aika ta hanyar gudanar da aikin hash na cryptographic, wanda ke aiki a matsayin random oracle. Daga nan mai gabatar da proof zai iya aika saƙo guda da mai tantancewa zai bincika.
3. **Abubuwan ginin da'irori na gama-gari.** SNARK na kowace da'ira yana buƙatar abubuwa biyu. *Tsarin commitment mai aiki* yana ba mai gabatar da proof damar yin commitment ga polynomial da gajeren zare, wanda mai tantancewa zai iya amfani da shi don tabbatar da ƙimomin da aka ce polynomial ɗin ya samar. *Oracle na mu'amalar polynomial* yana ba mai tantancewa damar tambayar mai gabatar da proof ya buɗe commitments a wuraren da ya zaɓa, sannan ya bincika cewa alaƙar ta tabbata a tsakaninsu.

### Kafa tsarin

Tsarin kafa yana taimaka wa mai tantancewa ta hanyar taƙaita da'ira da samar da sigogin jama'a. Akwai nau'o'i uku:

| Tsarin kafa | Yadda yake aiki | Misalai |
|--|--|--|
| Taron kafa amintattun ma'aunai ga kowace da'ira | Ana gudanar da shi sau ɗaya ga kowace da'ira. Dole ne a ɓoye bazuwar sirrin (common reference string) sannan a lalata shi. Idan wani ya riƙe shi, mai gabatar da proof marar gaskiya zai iya tabbatar da maganganun ƙarya. | [Groth16](https://eprint.iacr.org/2016/260) |
| Taron kafa amintattu na gama-gari | Ana gudanar da taron kafa amintattun ma'aunai sau ɗaya kawai, sannan za a iya amfani da shi wajen shirya da'irori da yawa. | [Sonic](https://www.youtube.com/watch?v=oTRAg6Km1os), [Marlin](https://www.youtube.com/watch?v=bJDLf8KLdL0), [PLONK](https://eprint.iacr.org/2019/953) |
| Tsarin kafa bayyane (ba tare da taron kafa amintattun ma'aunai ba) | Shirye-shiryen ba sa amfani da bazuwar sirri ko kaɗan. | [DARK](https://eprint.iacr.org/2019/1229), [Halo](https://eprint.iacr.org/archive/2019/1021/20200218:011907), [STARK](https://www.youtube.com/watch?v=wFZ_YIetK1o) |

Groth16 yana da gajerun proofs sosai da ake iya tantancewa da sauri, amma yana buƙatar taron kafa amintattun ma'aunai. Tsarukan bayyane suna kauce wa buƙatar taron kafa amintattun ma'aunai, amma hakan kan haifar da proofs masu ɗan tsawo ko kuma mai gabatar da proof ya ɗauki ƙarin lokaci wajen gudanar da shi.

SNARKs suna da amfani idan masu tantancewa da yawa suna buƙatar bincika proof iri ɗaya, kamar a kan blockchain kamar Zcash: nodes masu tantancewa ba sa buƙatar yin mu'amala da mai gabatar da proof ta zagaye da dama ga kowane proof.

## Yaya ake amfani da zk-SNARKs a cikin Zcash?

Proofs na zero-knowledge suna tilasta bin ƙa'idar gaskiya a cikin protocol ba tare da bayyana wani bayani ba. Zcash blockchain ne na jama'a, don haka kowanne node dole ne ya iya bincika ƙa'idojin. Proofs ɗin suna ba nodes damar tabbatar da cewa mu'amalar kudi mai zaman kanta tana bin ƙa'idodin yarjejeniyar nodes ba tare da sanin wani abu game da ita ba.

[Bidiyo mai bayani](https://www.youtube.com/watch?v=Kx4cIkCY2EA): A cikin wannan lacca, Ariel Gabizon ya bayyana bishiyar commitment ta Kimar kudi ta sirri ta Zcash, tantance polynomial a ɓoye da ƙalubalen da aka ɓoye ta hanyar homomorphic, da yadda aka aiwatar da su a kan network ɗin.

Karanta littafin [Halo 2](https://zcash.github.io/halo2/index.html) don ƙarin bayani.

---

## Ƙarin Koyo

- [Binciken tsaro na Zcash: Orchard (zkSecurity, Yuli 2026)](https://reports.zksecurity.xyz/reports/zcash-orchard/)
- [Littafin manazarta na Zero-Knowledge - a16z Crypto](https://a16zcrypto.com/zero-knowledge-canon/)
- [zkSNARKs tare da Hanh Huynh Huu](https://www.youtube.com/watch?v=zXF-BDohZjk)
- [Zcash: Halo 2 da SNARKs ba tare da Taron Kafa Amintattun Ma'aunai ba - Sean Bowe a Dystopia labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [Proofs na Zero-Knowledge tare da Avi Wigderson - Numberphile](https://youtu.be/5ovdoxnfFVc)
- [Proofs na Zero-Knowledge na Mu'amala - Labarin Chainlink](https://blog.chain.link/interactive-zero-knowledge-proofs/)
- [Lacca ta 1: Gabatarwa da Tarihin ZKP - zklearning.org](https://www.youtube.com/watch?v=uchjTIlPzFo)
- [Sauƙaƙaƙƙen Bayani kan Da'irorin Lissafi - Medium](https://medium.com/web3studio/simple-explanations-of-arithmetic-circuits-and-zero-knowledge-proofs-806e59a79785)
- [Ƙara Ƙarfin Sarrafawa Ba Abin Ban Sha'awa Ba Ne, Sirrin Kuɗi Ya Mutu: Proofs na ZK, Me Amfaninsu?](https://www.youtube.com/watch?v=AX7eAzfSB6w)

---

## Shafuka Masu Alaƙa

- [Halo](/zcash-tech/halo) - tsarin proof da ke bayan Orchard, ba tare da taron kafa amintattun ma'aunai ba
- [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools) - yadda pools ke amfani da waɗannan proofs
- [Ironwood](/zcash-tech/ironwood) - dalilin da ya sa yanzu Orchard ake iya kashe kuɗi kawai
- [Sapling](/zcash-tech/sapling) - pool ɗin Groth16 da bikin kafa tsarin nasa
- [Tsaron Bayan Zaman Quantum a cikin Zcash](/zcash-tech/post-quantum-security) - yadda haɗurran quantum na gaba suka shafi cryptography na Zcash
- [Zcash Kayayyakin da aka Kariya ta Sirri](/zcash-tech/zcash-shielded-assets) - kayayyakin da aka gabatar a saman protocol na Orchard
- [Wa Zai Iya Ganin Zcash Payment ɗinku?](/start-here/who-can-see-your-zcash-payment) - abin da ke kasancewa a fili, da abin da kariyar sirri ke ɓoyewa
