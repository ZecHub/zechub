# Zero to Zero Knowledge: Yarjejeniyar CryptoNote

**Jeri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

CryptoNote yarjejeniya ce ta kuɗin dijital masu sirri. Tana ɓoye wanda ya aika da biyan kuɗi, wanda ya karɓa da kuma, a sigogin baya, adadin da aka aika. Ita ce ginshiƙin ƙira ta Monero da wasu tsabar kuɗin sirri da dama, kuma hanyarta ta kare sirrin kudi ta bambanta da ta Zcash. Wannan shafi ya yi bayani kan manyan ra’ayoyinta da yadda suka bambanta.

## Tarihi

An wallafa takardar bayanai ta CryptoNote a shekarar 2013, ƙarƙashin sunan ɓoye “Nicolas van Saberhagen”. Bytecoin ce cryptocurrency ta farko da aka ƙaddamar bisa wannan yarjejeniya. Monero (XMR) ita ce sananniyar manhajar da aka gina a kanta; Aeon da wasu ma sun yi amfani da ita.

## Abubuwan da CryptoNote ke samarwa

| Siffa | Abin da take yi |
|---|---|
| Mu'amalar kudi da ba za a iya gano inda suka fito ko danganta su da juna ba | Tabbacin dijital na zobe yana ɓoye mai aikawa; adireshoshin ɓoye na amfani sau ɗaya suna ɓoye mai karɓa |
| Tabbacin aiki na adalci ga kowa | Algoritm ɗin hakar kudaden dijital mai buƙatar ƙwaƙwalwar ajiya, wanda aka tsara don sa CPU da GPU su iya yin gogayya da ASIC |
| Samar da kuɗi mai sauyawa | Ladan tubalin bayanai yana raguwa a hankali maimakon raguwa da rabi a matakai |

## Ɓoye mai aikawa: Tabbacin dijital na zobe

Tabbacin dijital na zobe yana tabbatar da cewa ɗaya daga cikin mambobin rukunin makullai ne ya sanya hannu kan mu'amalar kudi, ba tare da bayyana wanne ba. Idan kun kashe kuɗi, ana haɗa ainihin fitarwar ku da wasu fitarwa na bogi da aka ɗauko daga sarkar tubalan. Mai sa ido yana ganin zoben gaba ɗaya, amma ba zai iya gane wanne mamba ne na gaske ba.

Akwai muhimman bayanai guda biyu:

- **Hotunan makulli.** Kowace fitarwa da aka kashe tana samar da hoton makulli na musamman. Cibiyar sadarwa tana ƙin karɓar hoton makulli da aka maimaita, wanda ke hana kashe kuɗi sau biyu ba tare da gano mai kashewa ba.
- **Girman zobe.** Yawan fitarwa na bogi ma'aunin yarjejeniya ne. Zobe mafi girma yana samar da ƙarin yiwuwar masu aikawa, amma yana sa kowace mu'amalar kudi ta fi girma. Monero tana amfani da zobe mai mambobi 16 tsayayye: ainihin fitarwa da fitarwa 15 na bogi.

## Ɓoye adadi: Ring CT

Yarjejeniyar asali tana ɓoye mai aikawa amma tana barin adadin a bayyane ga jama'a, don haka dole ne fitarwa na bogi su kasance da adadi iri ɗaya. Ring Confidential Transactions (Ring CT) ya magance wannan gibin:

- Ana maye gurbin adadi da **commitment na Pedersen**. Commitment yana ɓoye ƙimar amma ana iya haɗa shi da kwatanta shi, don haka cibiyar sadarwa za ta iya tabbatar da cewa abubuwan shigarwa sun yi daidai da abubuwan fitarwa.
- **Range proof** yana nuna cewa kowane adadin da aka ɓoye yana cikin ingantaccen zangon ƙima, don haka babu wanda zai iya ƙirƙirar ƙima ta hanyar ɓoye lamba mara kyau. Monero tana amfani da range proof na Bulletproofs+ don wannan.
- **Adireshoshin ɓoye** suna ba wa mai karɓa sabon adireshin amfani sau ɗaya ga kowane biyan kuɗi, don haka ba za a iya danganta fitarwa da adireshin jama'a ba.

## Tabbacin aiki na adalci ga kowa

Asalin algoritm ɗin hakar kudaden dijital na CryptoNote, CryptoNight, yana buƙatar ƙwaƙwalwar ajiya: yana cika babban wurin ajiya na wucin gadi da bayanai bazuwar na jabu, yana yin ayyukan karantawa da rubutawa da yawa a cikinsa, sannan yana samar da hash na sakamakon. Manufar ita ce rage fifikon kayan aikin ASIC na musamman. A aikace, an ƙirƙiri ASIC na CryptoNight, kuma tun daga lokacin Monero ta koma wani algoritm daban, RandomX (2019).

## Samar da kuɗi mai sauyawa

Bitcoin tana rage ladan tubalin bayanai da rabi a lokuta tsayayyu. Maimakon haka, CryptoNote tana rage ladan a hankali, wanda ke samar da jadawalin samar da kuɗi mai ci gaba maimakon matakai. Daga baya Monero ta ƙara **tail emission**, wato ƙaramin lada tsayayye ga kowane tubalin bayanai da ke ci gaba har abada, don a riƙa biyan masu hakar ma'adinan crypto koyaushe. Zcash tana bin wani jadawali daban: iyakar jimillar kuɗi tsayayya ta ZEC miliyan 21, tare da rage lada da rabi.

## Makomar Monero: FCMP++

Tabbacin dijital na zobe yana da sanannen iyaka: rukunin abubuwan da ake ɓoyewa zobe ne kawai, kuma ya danganta da yadda aka zaɓi fitarwa na bogi. Taswirar hanya ta Monero ta lissafa **FCMP++** (Full-Chain Membership Proofs) a matsayin aikin da ake ci gaba da yi. Zai maye gurbin tabbacin dijital na zobe da proof na zero-knowledge wanda ke tabbatar da cewa fitarwar da aka kashe tana cikin dukkan fitarwar da ke kan chain, wanda zai kusantar da ƙirar Monero ga tsarin pool mai kariya ta sirri da Zcash ke amfani da shi tuni. Ku bi taswirar hanyar [Monero](https://www.getmonero.org/resources/roadmap/) don sanin halin da ake ciki; akwai cibiyoyin sadarwa na gwaji, amma ba ya cikin yarjejeniyar da aka bayyana a sama har sai an kunna shi a mainnet.

## Bambancinsa da Zcash

| | CryptoNote (Monero) | Rukunin ZEC masu kariya ta sirri na Zcash |
|---|---|---|
| Sirrin mai aikawa | Tabbacin dijital na zobe kan rukunin fitarwa na bogi | Proof na zero-knowledge; babu fitarwa na bogi |
| Girman rukunin abubuwan da ake ɓoyewa | Zobe mai girma tsayayye (16) da aka zaɓa ga kowace mu'amalar kudi | Kowace Kimar kudi ta sirri a cikin rukunin pool mai kariya ta sirri |
| Adadi | An ɓoye shi da commitment na Pedersen da range proof | An ɓoye shi a cikin Kimar kudi ta sirri mai kariya |
| Tushen kimiyyar ƙididdiga | Tabbacin dijital na zobe, commitment | zk-SNARKs (Orchard tana amfani da Halo 2, ba tare da taron kafa amintattun ma'aunai ba) |
| Sirrin kudi | Na asali ne ga kowace mu'amalar kudi | Na zaɓi ne: akwai mu'amalar kudi na bayyane ga jama'a da masu kariya ta sirri |

Babban bambanci shi ne rukunin abubuwan da ake ɓoyewa. A ƙirar da ta dogara da zobe, sirrin kudi ya danganta da yadda aka zaɓi fitarwa na bogi da kuma girman zoben. A ƙirar zero-knowledge, ba za a iya bambance kashe kuɗi daga pool mai kariya ta sirri da sauran dukkan Kimar kudi ta sirri da ke cikin pool ɗin ba. Abubuwan da ake sadaukarwa a ɗaya ɓangaren su ne cewa zk-SNARKs sabbin tsare-tsaren kimiyyar ƙididdiga ne kuma sun fi rikitarwa, sannan masu amfani da Zcash dole ne su zaɓi amfani da adireshoshin da aka kare.

## Ƙarin karatu

- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): cikakken jerin
- [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools): yadda rukunin Zcash ke aiki
- [Monero ƙayyadaddun fasaha](https://docs.getmonero.org/technical-specs/): ɓangaren Monero na wannan kwatanci

*An gina bisa zaren Zero to Zero Knowledge na ZecHub a X: https://x.com/ZecHub/status/1636473585781948416*
