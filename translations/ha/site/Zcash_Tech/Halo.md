<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Halo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Halo

## A Taƙaice

Halo tsari ne na proof na zero-knowledge mai maimaituwa (ZKP) wanda aka gano ba tare da buƙatar amincewa da wani ɓangare ba, daga hannun Sean Bowe a Electric Coin Co. Yana kawar da buƙatar taron kafa amintattun ma'aunai, kuma yana sa haɗa proofs masu maimaituwa ya zama mai amfani, wanda shi ne tushen tsarin haɓaka iya aiki da tsaro na yanzu na Zcash.

- **Abin da yake:** ginin zk-SNARK mai ingantaccen maimaituwa ba tare da taron kafa amintattun ma'aunai ba.
- **Dalilin muhimmancinsa:** pool mai kariya ta sirri na Zcash ta Orchard, wanda aka kunna tare da NU5 a 2022, yana aiki da Halo 2 — aiwatarwar wannan bincike da ake amfani da ita a aikace.
- **Muhimmin fasali:** Babu “sharar guba” da taron kafa ma'aunai ke haifarwa, kuma proofs na iya tabbatar da wasu proofs kusan marasa iyaka.
- **Lasisi:** Halo 2 buɗaɗɗen tushe ne a ƙarƙashin lasisin [MIT da Apache 2.0](https://github.com/zcash/halo2#readme), don haka kowa a cikin tsarin halittu zai iya gina abu a kansa.

---

## Bayani na Asali

Halo tsari ne na proof na zero-knowledge mai maimaituwa wanda aka gano ba tare da buƙatar amincewa da wani ɓangare ba, daga hannun Sean Bowe a Electric Coin Co. Yana kawar da buƙatar taron kafa amintattun ma'aunai, kuma yana ba da damar ƙara ƙarfin sarkar tubalan ta Zcash. Halo shi ne tsarin proof na zero-knowledge na farko da yake da inganci kuma mai maimaituwa — kuma ana ɗaukarsa a matsayin babban ci gaba na kimiyya.

![halo](/content-images/_unavailable.svg "halo")

### Abubuwa biyu da suka ƙunsa

- **Tsarin commitment na gajeren polynomial.** Yana ba mai yin commitment damar yin commitment ga polynomial da ɗan gajeren rubutu, wanda mai tabbatarwa zai iya amfani da shi wajen tabbatar da ƙimomin da aka yi ikirarin cewa polynomial ɗin da aka yi wa commitment ya bayar.
- **Tabbacin Oracle na hulɗar polynomial.** Mai tabbatarwa yana tambayar mai tabbatar da hujja (algorithm) ya buɗe dukkan commitments a wuraren da ya zaɓa, ta amfani da tsarin commitment na polynomial, sannan ya duba cewa daidaiton ya tabbata a tsakaninsu.

### Babu taron kafa amintattun ma'aunai

Wasu gine-ginen zk-SNARK, kamar Groth16, suna buƙatar taron kafa amintattun ma'aunai don samar da sigogin jama'a, waɗanda galibi ake kira common reference string (CRS). Ana raba CRS da masu tabbatar da hujja da masu tabbatarwa; ba shi ne sirrin da dole ne a lalata ba. Dole ne a zubar da kayan sirrin tsaka-tsaki (“sharar guba”) da irin wannan taro ya samar. Ƙididdigar ɓangarori da yawa mai tsaro na iya rarraba wannan amana: taron zai kasance mai tsaro idan aƙalla mahalarci ɗaya ya bi ƙa'idar aiki kuma ya lalata gudummawar sirrinsa. Duba ECC [bayanin sigogin jama'a da sharar guba](https://zodl.com/snark-parameters/).

Rukunin ZEC masu kariya ta sirri na farko na Zcash, wato Sprout da na Sapling, sun yi amfani da tsarin tabbatarwa da ke buƙatar taron kafa amintattun ma'aunai, wato BCTV14 da Groth16 bi da bi. Sigogin jama'arsu har yanzu suna nan don tabbatar da hujja da tantancewa. Abin damuwa shi ne ko an riƙe kayan sirrin taron, wanda zai iya ba da damar ƙirƙirar proofs na ƙarya; wallafa CRS ɗin da kansa abu ne da ake sa ran yi, kuma hakan ba ya tona kayan sirrin.

Halo yana haɗa proofs masu maimaituwa da tsarin commitment na polynomial da ya dogara da hujjar samfurin ciki. Sigogin jama'arsa ba sa buƙatar taron kafa amintattun ma'aunai ko lalata sirrin hanyar shiga ta ɓoye. Littafin [Halo 2 ya bayyana waɗannan sigogin rukuni na jama'a](https://zcash.github.io/halo2/background/pc-ipa.html#setup). Wannan ya bambanta da mayar da tsarin reference mai tsari da taro ya samar zuwa wanda za a iya ingantawa.

Kawar da wannan buƙata ta taron kafa amintattun ma'aunai yana nufin ba a dogara da lalata kayan sirrin taro don proofs na Halo. Wannan ba ya tabbatar da cewa ba a yi wa wani taron Sprout ko Sapling na baya kutse ba, kuma ba ya tabbatar da cewa duk sauye-sauyen ƙa'idar aiki na gaba suna da tsaro. Proofs masu maimaituwa suna tabbatar da lissafin da aka tsara a cikin da'irorinsu, bisa zato na tsarin proof ɗin. Da'irori da aiwatarwa masu inganci har yanzu suna da muhimmanci; bayanin tura tsarin ECC na [Halo 2](https://zodl.com/technical-explainer-halo-on-zcash/) ya bayyana haɗarin sabbin kurakurai ko matsalolin ƙira.

[Bayanin Sean Bowe a Dystopia Labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)

---

## Misali na Hoto / Kamantawa

### Sarkar masu shaida

Ku yi tunanin proof na zk-SNARK na yau da kullum kamar takardar da aka tabbatar da hatimi: hatimi ɗaya, tantancewa ɗaya, an gama. Yanzu ku yi tunanin kuna buƙatar tabbatar da cewa tarin takardu dubu goma ingantattu ne. Idan babu maimaituwa, mai tantancewa zai duba kowane hatimi.

Halo yana mayar da kowace takardar da aka tantance zuwa hatimi a kan takarda ta *gaba*, har sai duk tarin ya koma takarda guda ɗaya mai hatimi guda ɗaya. Duba takarda ta ƙarshe ya isa a amince da dukan chain — kuma mafi muhimmanci, mai tabbatar da Halo (tsarin tabbatarwa) yana ƙirƙirar hatimominsa da kansa ba tare da buƙatar wata hukuma ta waje ta kafa masa hatimi ba.

### Dalilin da ya sa kawar da taron kafa amintattun ma'aunai yake da muhimmanci

A tsofaffin tsarin da ke buƙatar taron kafa amintattun ma'aunai, “hatimi” na jama'a (CRS) yana fitowa daga wani taro. Dole ne mahalarta su lalata kayan sirrin tsaka-tsaki nasu yayin da suke barin sigogin jama'a a wurin. Halo yana kauce wa wannan taro da sirrin hanyar shiga ta ɓoyensa. Wannan ba ya kawar da buƙatar kare maballin kashe kudi na masu amfani ko duba zato da aiwatarwar tsarin proof ɗin.

---

## Cikakken Bayani

### Proofs masu maimaituwa

Haɗa proofs masu maimaituwa yana ba proof guda ɗaya damar tabbatar da ingancin wasu proofs kusan marasa iyaka, tare da matse yawan lissafi (da bayanai) mai yawa. Wannan muhimmin ɓangare ne na haɓaka iya aiki, domin yana ba wa network damar faɗaɗa a kwance yayin da ƙananan rukunin mahalarta ke ci gaba da amincewa da ingancin sauran network ɗin.

Kafin Halo, samun damar haɗa proofs masu maimaituwa yana buƙatar kuɗin lissafi mai yawa da taron kafa amintattun ma'aunai. Ɗaya daga cikin muhimman abubuwan da aka gano ita ce dabara mai suna **raba kuɗin lissafi a matakai**: haɗa proofs masu maimaituwa ta amfani da tsarin commitment na polynomial bisa hujjar samfurin ciki, wanda ya inganta saurin aiki sosai tare da kauce wa buƙatar taron kafa amintattun ma'aunai.

Takardar [Halo](https://eprint.iacr.org/2019/1021.pdf) ta yi cikakken bayani kan wannan tsarin commitment na polynomial, kuma ta gano cewa akwai sabuwar dabara ta haɗa abubuwa a cikinsa. Wannan dabara tana ba da damar tantance proofs masu yawa da aka ƙirƙira daban-daban kusan da saurin tantance proof guda ɗaya. Ita kaɗai, wannan ta riga ta samar da madadin da ya fi na baya zk-SNARKs da aka yi amfani da shi a Zcash.

### Halo 2

Halo 2 aiwatarwa ce ta zk-SNARK mai saurin aiki, wadda aka rubuta da Rust, kuma ke kawar da buƙatar taron kafa amintattun ma'aunai tare da shimfiɗa tubalin haɓaka iya aiki a Zcash.

<a href="">
    <img src="/content-images/Halo-puzzle-03-1024x517-e034023d10.webp" alt="" width="500" height="300"/>
</a>

Ya ƙunshi faɗaɗa wannan hanya zuwa abin da ake kira **tsarin tara proofs**. Wannan tsarawa ya nuna yadda raba kuɗin lissafi a matakai ke aiki a zahiri: ta hanyar ƙara proofs cikin wani abu da ake kira **mai tara proofs**, inda kowane proof yake nazarin yanayin mai tara proofs na baya, za a iya duba dukkan proofs na baya (ta amfani da hujjar mataki-mataki) ta hanyar duba yanayin mai tara proofs na yanzu kawai.

<a href="">
    <img src="/content-images/l4HrYgE-1ea7bc32f7.webp" alt="" width="500" height="300"/>
</a>

A lokaci guda, wasu ƙungiyoyi da dama sun gano Polynomial IOPs da suka fi Sonic inganci (wanda aka yi amfani da shi a Halo 1), kamar Marlin. Mafi inganci a cikin waɗannan ƙa'idodin aiki shi ne PLONK, wanda ke ba da sassauci sosai wajen ƙera aiwatarwa masu inganci bisa buƙatun takamaiman aikace-aikace, kuma yake sa lokacin tabbatar da hujja ya fi na Sonic sau 5.

[Bayanin PLONK](https://www.youtube.com/watch?v=P1JeN30RdwQ)

### Halo a faɗin tsarin halittu

Electric Coin Company ya kulla yarjejeniya da Protocol Labs, Gidauniyar Filecoin, da Gidauniyar Ethereum don bincika ayyukan bincike da ci gaban Halo, har da yadda za a iya amfani da fasahar a network ɗinsu daban-daban. Yarjejeniyar na da nufin samar da ƙarin ƙarfin sarrafawa, haɗin kai tsakanin tsarin halittu, da sirrin kudi a faɗin tsarin halittu da Web 3.0.

Bugu da ƙari, Halo 2 yana ƙarƙashin lasisin buɗaɗɗen tushe na [MIT da Apache 2.0](https://github.com/zcash/halo2#readme), wanda ke nufin kowa a cikin tsarin halittu zai iya amfani da tsarin tabbatar da hujja wajen gina abubuwa.

**Filecoin.** Tun lokacin da aka tura shi, an fara amfani da ɗakin karatu na halo2 a ayyuka kamar zkEVM, kuma akwai yuwuwar haɗa Halo 2 cikin tsarin proof na Injin Ƙirƙira na Filecoin. Filecoin na buƙatar proofs masu tsada da dama na sararin lokaci da kuma proofs na kwafi; Halo 2 yana da muhimmiyar rawa wajen matse amfani da sarari da kuma inganta haɓaka ƙarfin network. Bidiyon Gidauniyar [Filecoin tare da Zooko](https://www.youtube.com/watch?v=t4XOdagc9xw). Haka kuma, tsarin halittun biyu za su amfana idan za a iya biyan kuɗin ajiyar Filecoin da ZEC, domin hakan zai samar da irin sirrin kudi da ake da shi a transfer masu kariya ta sirri na Zcash — har da rufaffen fayiloli a ajiyar Filecoin da tallafa wa manhajojin wayar hannu da ke haɗa kafofin watsa labarai da sakon sirri da aka rufaffen bayanansa na Zcash. Rubutun blog na [ECC × Filecoin](https://electriccoin.co/blog/ethereum-zcash-filecoin-collab/)

**Ethereum.** Ana ƙirƙirar proof na Halo 2 don ingantaccen Aikin Jinkiri da Za a Iya Tabbatarwa (VDF). VDF wata dabarar tushen sirrin lissafi ce mai amfanin aikace aikace masu yawa, ciki har da samar da bazuwar lambobi don kwangilolin dijital masu sarrafa kansu da zaɓen jagora a tsarin Proof of Stake. ECC, Gidauniyar Filecoin, Protocol Labs, da Gidauniyar Ethereum suna aiki tare da [SupraNational](https://www.supranational.net/), wani kamfani da ya ƙware kan sirrin lissafi mai amfani da hanzarin hardware, don yiwuwar haɓaka VDF ta amfani da GPU da ASIC. Ƙungiyar bincike ta [Kare Sirri da Haɓaka Iya Aiki](https://appliedzkp.org/) tana binciken ƙarin hanyoyin da proofs na Halo 2 za su inganta sirrin kudi da ƙarfin sarrafa Ethereum.

### Sauran ayyukan da ke amfani da Halo

- [Anoma](https://anoma.net/blog/hash-functions-in-plonkup) — ƙa'idar aiki ta swap atomatik tsakanin blockchains da dama, mai kare sirrin kudi
- [Orbis](https://docs.orbisprotocol.com/orbis/technology/halo-2) — zkRollup na L2 a kan Cardano
- [DarkFi](https://dark.fi/book/arch/arch.html) — sarkar tubalan ta zkEVM ta L1 mai kare sirrin kudi
- [Scroll](https://scroll.mirror.xyz/nDAbJbSIJdQIWqp9kn8J0MVS4s6pYBwHmK7keidQs-k) — zkRollup na L2 a kan Ethereum

---

## Abubuwan da Aiki Ya Haifar

**Game da Zcash kanta**

- Pool mai kariya ta sirri na Orchard, wanda aka kunna tare da NU5, shi ne aiwatar da wannan sabon tsarin proof a network na Zcash. Tsarin daidaita kudin shiga da fita ɗaya ne da aka yi amfani da shi tsakanin Sprout da Sapling, da nufin a hankali a daina amfani da tsofaffin rukunin pool masu kariya ta sirri.
- Bayan NU5 (tsakiyar 2022), haɗa proofs masu maimaituwa ya zama mai yiwuwa, kuma an samu ingantattun abubuwa da dama na sirrin kudi tare da shi — musamman gabatar da “Actions” maimakon inputs/outputs, wanda ke rage yawan metadata na mu'amalar kudi.
- Kawar da tarukan kafa amintattun ma'aunai yana cire haɗari na tsarin da in ba haka ba sai an maimaita shi a kowane babban sabuntawar ƙa'idar aiki.

**Game da masu riƙe da kuɗi da masu gudanarwa**

- Haɗa proofs masu maimaituwa na iya matse lissafi marar iyaka, ƙirƙirar tsarin rarraba bayanai da za a iya tantancewa, da inganta ƙarfin Layer 1 ga masu gudanar da full node — abin da ya dace da faɗaɗawa kamar Zcash Shielded Assets da ƙirarrakin dogon lokaci na Zcash.

---

## Kurakuran da Aka Fi Yi

| Ra'ayi na gama gari | Ainihin abin da ke faruwa |
| --- | --- |
| “Halo sabuntawa ce ta gaba da Zcash ke jira.” | Orchard, wanda ke aiki a mainnet tun NU5 (2022), ya riga ya yi aiki da Halo 2. |
| “Rashin taron kafa amintattun ma'aunai yana nufin babu sigogi ko kaɗan.” | Halo har yanzu yana amfani da sigogin jama'a. Ba sa buƙatar taron da mahalarta za su amince da su su lalata kayan sirrin kafa tsarin. |
| “Halo 2 da takardar Halo abu ɗaya ne.” | Takardar [](https://eprint.iacr.org/2019/1021.pdf) ta bayyana tsarin commitment na polynomial da raba kuɗin lissafi a matakai; Halo 2 aiwatarwar Rust ce da ake amfani da ita a aikace, mai tsarin tara proofs da tsarin lissafi na PLONKish. |
| “Maimaituwa tana taimakawa ne kawai wajen haɓaka tantance tubalan bayanai.” | Maimaituwa tana kuma matse lissafin matakin aikace-aikace — duba proofs na sararin lokaci/kwafi na Filecoin da aikin VDF na Ethereum. |

---

## Shafuka Masu Alaƙa

- [zk-SNARKs](/zcash-tech/zk-snarks) — babban rukunin fasahar da Halo yake ciki
- [Halo (takardar bincike)](https://eprint.iacr.org/2019/1021.pdf) — wallafar asali
- [Ironwood](/zcash-tech/ironwood) da [Tsarin daidaita kudin shiga da fita](/zcash-tech/the-turnstile) — yadda ake ƙaura tsakanin rukunin pool masu kariya ta sirri yayin da ake daina amfani da tsofaffi
- [Zcash Shielded Assets](/zcash-tech/zcash-shielded-assets) — faɗaɗawa da ke amfana daga proofs masu maimaituwa
- [Zebra Full Node](/zcash-tech/zebra-full-node) — aiwatarwar node da ke tantance proofs a kan chain

## Ƙarin Koyo

- [Gabatarwa ga ZKP da Halo 2 — Hanh Huynh Huu](https://www.youtube.com/watch?v=jDHWJLjQ9oA)
- [Halo 2 tare da Daira da Str4d — ZK Podcast](https://www.youtube.com/watch?v=-lZH8T5i-K4)
- [Rubutun blog mai bayanin fasahar](https://electriccoin.co/blog/technical-explainer-halo-on-zcash/)
- [Halo 2 Community Showcase — Ying Tong @ Zcon3](https://www.youtube.com/watch?v=JJi2TT2Ahp0)

**Takardun Bayani**

- [Albarkatun Halo 2](https://github.com/mhchia/awesome-halo2)
- [Takardun Halo 2](https://zcash.github.io/halo2/)
- [Halo 2 GitHub](https://github.com/zcash/halo2)
