# Zcash Maido da Kuɗin Wallet

> **An kunna NU7 a Mainnet a ranar 6 ga Nuwamba, 2026 (UTC), a tubalin bayanai na 3,543,405.** Ba ya ba da damar mu'amalar kudi ta sigar 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), kuma kuɗin Sprout ana iya kashe su ne kawai a mu'amalar kudi ta sigar 4, don haka hanyar ƙaura daga tsohon pool na Sprout ba ta aiki kuma.
>
> **Yanzu an kulle Sprout a cikin kankara.** Kayan aikin da ake da su ba za su iya matsar da kuɗin Sprout zuwa Sapling, adireshoshin bayyane ga jama'a, ko wani wurin da za a tura su ba. ZIP 2003 ba ya ƙona kuɗin Sprout kuma yana barin yiwuwar wata hanyar maidowa a nan gaba a buɗe, amma ba a shirya wata hanya a halin yanzu ba. Idan kuna da maballan Sprout, ku adana su lafiya.

Hanyar maidowa da za ta yi aiki ta danganta da abin da har yanzu kuke da shi da kuma inda kuɗin suke. Jumlolin dawowa da wallet, maballan kashe kudi, viewing keys, da fayilolin wallet ba sa musanya juna. Jumlolin dawowa da wallet na iya samar da maballan wallet don wallet da dama, amma ba sa maye gurbin kowane tsohon maballi ko fayil ɗin wallet. Viewing key na iya bayyana ayyukan kuɗi masu kariya ta sirri amma ba zai iya ba da izinin kashe kuɗi ba.

## Tsaro da alhaki

Yana da muhimmanci masu amfani su fahimci haɗarin da ke tattare da amfani da maballan sirri, kuma su kare waɗannan maballan daga shiga hannun waɗanda ba su da izini. Tsaron kuɗi ya danganta da alhakin mai amfani na kiyaye maballan sirrinsa. Maidowa ya danganta da samun ikon kashe kuɗi da ya dace da kuma hanyar da ake tallafawa a halin yanzu don pool ɗin da ke riƙe da kuɗin. Ku ɓoye bayanan maidowa, kuma kada ku taɓa ba wanda ba ku amince da shi jumlolin dawowa da wallet, maballan kashe kudi, ko fayilolin wallet.

## Ku fara da abin da kuke da shi

> **Kafin ku fara:** ku fara tabbatar da **abin da kuke maidowa da irin bayanan maidowa da har yanzu kuke da su**. Seed na wallet na yanzu ko maballin kashe kudi da ake tallafawa wanda ba na Sprout ba na iya buƙatar dawo da wallet na yau da kullum kawai. Tsoffin bayanai — kamar seed na Zecwallet Lite, tsohon `wallet.dat`, ko maballin kashe kudi na Sapling ko Sprout shi kaɗai — na iya buƙatar wata takamaiman hanyar maidowa.
>
> Idan kuna tunanin kuɗin suna cikin **Sprout**, ku tabbatar har yanzu kuna da ikon kashe su kafin ku sadaukar da lokaci wajen maidowa. Adireshin `zc...` ko bayanan kallon kuɗi kaɗai ba su isa su motsa kuɗin ba.
>
> **YWallet ba ya tallafa wa Zcash tun bayan Ironwood.** Ku yi amfani da **Zkool** don dawo da wallet na yau da kullum daga seed da maballan da ake tallafawa waɗanda ba na Sprout ba. Ku yi amfani da **Argos** don dawo da Zecwallet Lite, tsoffin fayilolin wallet, da maballan kashe kudi na Sapling/Sprout su kaɗai. Don Sprout, ku fara gwada Argos; cikakken jagorar aikin ya ƙunshi madadin hanyar legacy sidecar.
>
> Ku yi amfani da teburin da ke ƙasa bisa **abin da kuke da shi a zahiri**, ba bisa kayan aikin maidowa da kuke tunawa kun yi amfani da su ba.

| Abin da kuke da shi | Ku fara nan |
| --- | --- |
| Seed ko **maballin kashe kudi wanda ba na Sprout ba** da ake tallafawa daga wallet na yanzu ko wanda aka ci gaba da kula da shi kwanan nan, ciki har da tsoffin bayanan YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Viewing key kawai** | Zkool na iya shigo da viewing keys da ake tallafawa don samun damar karatu kawai, amma viewing key ba zai iya ba da izinin kashe kuɗi yayin maidowa ba. Ku nemo seed ko maballin kashe kudin da ya dace. |
| Seed mai kalmomi 24 na **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite ko zcashd `wallet.dat`, ko maballin kashe kudi na Sapling / Sprout shi kaɗai | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Ya zuwa 18 ga Satumba, 2026, v1.3.0 shi ne na yanzu kuma aka fi so; ku yi amfani da v1.2.0 ko wanda ya fi shi sabo don dawo da `wallet.dat` da Sprout. |
| Bayanan Sprout da Argos ba zai iya sarrafawa ba, ko maidowa da kuke son ku sarrafa tsoffin sassan da kanku | Ku yi amfani da hanyar legacy sidecar a cikin [cikakken jagorar aikin](/research/zec-pool-migration/view). |
| Babu seed ko maballin kashe kudi mai aiki, amma kuna da na'ura da ta kulle, kalmar sirri da kuka manta, ko faifan ajiya da ya lalace | [Maidowa ta ƙwararru](#professional-recovery-when-you-do-not-have-the-seed). Kada ku taɓa aika seed ko maballin kashe kudi mai aiki ga wanda ya tuntube ku ba tare da kun nema ba. |

## Tsoffin kuɗi masu kariya ta sirri: Sprout, Sapling da Orchard

Tsoffin kuɗi masu kariya ta sirri na ZEC na iya buƙatar ƙaura a matsayin wani ɓangare na maidowa. Hanyar ta danganta da pool mai kariya ta sirri da ke riƙe da kuɗin a halin yanzu.

### Wace hanya za a bi ga kowane pool

| Kuɗin ku suna cikin | Hanyar ƙaura | Abin da za ku yi |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Idan kuna da `wallet.dat` ko maballin kashe kudi na Sprout shi kaɗai, ku fara gwada hanyar maidowa ta Argos ta yanzu. Idan Argos bai dace ba, ku yi amfani da hanyar legacy sidecar da ke cikin cikakken jagorar aikin. Dole ne kuɗin Sprout su fara isa Sapling, sannan a matsar da su zuwa Ironwood. Tun lokacin da aka kunna NU7 (tubalin bayanai na 3,543,405), ba za a iya matsar da kuɗin Sprout a Mainnet ba; duba bayanin da ke sama. |
| **Sapling** | **Sapling → Ironwood** | Ba a buƙatar muhallin maidowa na Sprout. Ku yi amfani da wallet na yanzu da zai iya maidowa ko kashe kuɗi daga takamaiman asusun Sapling ɗinku, kuma ya ƙirƙiri mu'amalar kudi ta Ironwood. Tallafin Ironwood kaɗai ba ya tabbatar da tallafin maidowa daga tsohon Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard hanya ce ta fitar da kuɗi kawai. Ku yi amfani da ginanniyar hanyar ƙaura daga Orchard zuwa Ironwood a cikin wallet na yanzu mai dacewa. Duba [Kuɗin da aka dawo da su da pool na Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Tsarin yanke shawara na tambayoyi biyar

1. **Shin Sprout ne?** Seed kaɗai yana nuni da hanyar maidowa ta zamanin Sapling/Orchard na baya, ba Sprout ba. Adireshin `zc...`, ko wallet da aka dawo da shi yana nuna ma'aunin Sprout, yana nuni da Sprout.
2. **Wane irin bayanan maidowa kuke da su?** Ku nemi `wallet.dat`, tsohuwar kwamfuta ko datadir, madadin `z_exportwallet`, ko maballin kashe kudi na Sprout da aka fitar. Adireshin `zc...` shi kaɗai bai isa ba.
3. **Argos ko legacy sidecar?** Idan kuna da `wallet.dat` ko maballin kashe kudi na Sprout shi kaɗai, kuma kuna son fitar da kuɗin kawai, ku fara gwada [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Ku yi amfani da hanyar legacy sidecar da ke cikin cikakken jagorar aikin idan Argos ba zai iya sarrafa bayanan ba ko kuma kuna son ku sarrafa dukkan kayan aikin maidowa da kanku.
4. **Shin kuna da datadir na zcashd da aka daidaita kuma ba a datse shi ba?** Wannan yana da muhimmanci ne kawai ga hanyar legacy sidecar. Ku kwafi bayanan node da ke akwai bayan kun kashe shi yadda ya kamata; in ba haka ba jagorar aikin ta ƙunshi zaɓuɓɓukan snapshot da farawa daga tushe.
5. **A ina kuɗin za su ƙare?** **Ironwood.** Sprout yana bi ta Sapling da farko domin babu mu'amalar kudi guda ɗaya kai tsaye daga Sprout zuwa Ironwood. Kada ku tsaya a Sapling.

### Cikakken Jagorar Ƙaurar Pool na ZEC

Don cikakken bayani kan ƙaura, har da hanyoyin maidowa dalla-dalla, umarni, kuɗin sarrafa mu'amalar, buƙatun kayan aiki, batutuwan sirri, warware matsaloli, da bayanan tushe, ku karanta cikakkiyar jagorar.

**Siga ta 1.1 · An sabunta 18 ga Satumba, 2026**

[Karanta Cikakkiyar Jagorar Ƙaurar Pool na ZEC a ZecHub](/research/zec-pool-migration/view)

## Maido da Kuɗi ta Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) shi ne magajin Zcash da mai habbaka manhaja ɗaya ke kula da shi, bayan YWallet. Yana tallafa wa hanyoyin dawo da wallet na bayyane ga jama'a da na zamani masu kariya ta sirri (shielded), har da tsofaffin maballan Sapling, amma **ba Sprout ba**.

An yi bayani kan yanayi biyu a nan:

1. **Dawo da asusu** daga seed, maballin sirri, ko viewing key
2. **Kwashe kuɗi** daga wallet da ya taɓa tallafa wa adireshoshin bayyane ga jama'a kawai

### 1) Dawo da Asusu

1. Ku girka Zkool daga shafin [sakewa](https://github.com/hhanh00/zkool2/releases), sannan ku buɗe shi
2. A kan **Manajan Asusun** (babban shafi), ku taɓa maɓallin **+** domin zuwa allon **Sabon Asusu**
3. Ku shigar da **Sunan Asusu** don gane wannan asusun
4. Ku kunna **Dawo da Asusu?**. Wannan zai nuna filayen maballi da tsayin tubalin farko
5. Ku liƙa maballinku a **Maballi (Seed, Maballin Sirri, ko Viewing Key)**. Zkool yana karɓar seeds, maballan sirri na Sapling, extended keys na bayyane ga jama'a, da viewing keys da ake tallafawa. Viewing key na karatu kawai ne kuma ba zai iya ba da izinin kashe kuɗi ba.
6. Ku shigar da **Tsayin Tubalin Farko** na tsohon asusu. Zkool ba ya bincika tubalan bayanai kafin wannan tsayi, don haka ku zaɓi tsayi da ya gabaci aikin farko na wallet idan ba ku da tabbas. Idan an sanya tsayin tubalin farko da ya yi latti, zai iya sa a ga kamar wasu mu'amalar kudi sun ɓace.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Ku adana asusun, sannan ku daidaita shi

### Dawo da seed daga wani wallet

Idan seed ɗin ya fito daga wallet da ke bin ZIP 316 — har da ZODL (wanda a da ake kira Zashi), Zingo, ko zcashd — ku kunna **Zaɓuɓɓukan Ci gaba** sannan ku zaɓi **Yi Amfani da Canjin Ciki** kafin ku adana.

ZIP 316 yana amfani da wani adireshin canji na ciki dabam. Idan aka dawo da ɗaya daga cikin waɗannan asusu ba tare da kunna **Yi Amfani da Canjin Ciki** ba, za a iya ganin kamar kuɗin canji sun ɓace duk da cewa kuɗin suna nan.

Akwai ƙarin filaye biyu a ƙarƙashin **Zaɓuɓɓukan Ci gaba**:

- **Ƙarin Kalmar Shiga (na zaɓi)**, idan wallet na asali ya yi amfani da ita kawai
- **Fihirisar Asusu**, idan wallet na asali yana da asusu da dama a kan seed ɗaya. Kuɗin na iya kasancewa a wata fihirisa dabam

> **Waɗannan biyun suna bayyana ne kawai idan an shigar da seed mai inganci a filin Maballi.** Idan filin babu komai, ko yana riƙe da maballin sirri ko viewing key, Zkool yana nuna **Yi Amfani da Canjin Ciki** da **H/W Ledger** kawai. Ku fara liƙa seed ɗin, sannan ku buɗe Zaɓuɓɓukan Ci gaba.

### 2) Kwashen Kuɗi daga Wallet na Bayyane ga Jama'a Kawai

Idan tsohon wallet ko asusu yana riƙe da **ZEC na bayyane ga jama'a kawai**, ku fara dawo da asusun, ku nemo duk adireshoshin bayyane ga jama'a da aka yi amfani da su, sannan ku matsar da kuɗin zuwa adireshin karɓar kuɗi mai kariya ta sirri na yanzu da kuke sarrafawa. Kada ku ɗauka cewa alamar kasuwanci ta tsohon wallet kullum tana nufin wallet na bayyane ga jama'a kawai; wasu manhajoji sun ƙara tallafin kariya ta sirri a sigogin da suka biyo baya.

1. Ku dawo da asusun ta amfani da matakan da ke sama
2. Ku buɗe asusun sannan ku je shafin **Karɓi Kuɗi**
3. Ku taɓa alamar gilashin ƙara girma a saman mashaya (**Nemo wasu adireshoshin bayyane ga jama'a**). Wallets da ke sauya adireshoshi, kamar Ledger da Exodus, suna samar da adireshoshi masu yawa na bayyane ga jama'a daga seed guda, kuma wannan yana gano waɗanda ke riƙe da kuɗi
4. **Ku sake saita asusun kuma ku daidaita shi daga baya.** Sabbin adireshoshin da aka gano za su nuna ma'aunansu ne kawai a bincike na gaba; idan kuka tsallake wannan, zai yi kama da binciken kwashe kuɗi bai gano komai ba
5. Ku je shafin **Aika**. Za ku ga maɓallan alama guda uku kusa da ma'auni. Ba su da alamun rubutu, don haka ku ɗora linzamin kwamfuta a kansu ko ku danne su na ɗan lokaci don ganin sunayensu:
   - **Kare Daya** (garkuwa mai zane kawai) yana matsar da kuɗi daga adireshin bayyane ga jama'a guda ɗaya a lokaci
   - **Kare Duka** (garkuwa cikakke) yana matsar da komai daga dukkan adireshoshin bayyane ga jama'a lokaci guda
   - **Cire Kariyar Duka** (makulli buɗe) yana motsa kuɗi ta wata hanyar, zuwa adireshin bayyane ga jama'a

> **Kare Daya shi ne zaɓin da ya fi kiyaye sirri.** Kare adireshoshi da dama a mu'amalar kudi guda ɗaya yana bayyana wa jama'a cewa mutum ɗaya ne ya mallake su. Zkool yana yin gargaɗi game da wannan da kansa kafin ya aiwatar da Kare Duka.

6. Ku duba mu'amalar kudi sannan ku aika ta

Cire Kariyar Duka yana da amfani idan ana cire kuɗi zuwa dandali na cinikin kudaden dijital da ke karɓar adireshoshin bayyane ga jama'a kawai. Maɓallan kariya suna bayyana ne kawai idan asusun yana da adireshin mai kariya ta sirri, haka kuma Cire Kariyar Duka yana bayyana ne kawai idan yana da adireshin bayyane ga jama'a.

## Zecwallet Lite da dawo da tsohon wallet ta Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) ba a ci gaba da kula da shi kuma an adana ma'ajiyar lambar manhajarsa. Yadda yake samar da maballan daga seed ya bambanta da tsarin da wallet na yanzu ke amfani da shi, don haka shigo da jimla iri ɗaya cikin wallet na zamani na iya rasa kuɗin da ke ƙarin adireshoshin da aka samo daga Zecwallet Lite. [Argos](https://argos.sovright.com) na Sovright, wurin aikin dawo da kuɗi na kwamfutar tebur ne da aka gina don wannan da sauran yanayin dawo da tsoffin kuɗi.

Argos yana karanta seeds da fayilolin wallet na Zecwallet Lite, zcashd `wallet.dat`, extended spending keys na Sapling su kaɗai, da bayanan kashe kuɗi na Sprout. Don Sprout, seed na Zecwallet Lite kaɗai bai isa ba domin an samar da waɗannan maballan dabam. Argos kayan aikin maidowa ne, ba wallet na yau da kullum ba: ku binciki bayanan asali a na'urarku, ku bincika, sannan ku kwashe kuɗin zuwa wallet da ake kula da shi da kuke sarrafawa.

Least Authority ta [binciki](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) kayan aikin. Maidowa da kanta kyauta ce. Za a iya nuna zaɓin bayar da gudummawa ga Sovright yayin kwashe kuɗi.

> **Kada ku taɓa shigar da seed a shafin yanar gizo.** Shafin Argos na sauke manhaja ne kawai da [jagorar mai amfani](https://argos.sovright.com/guide.html). Maballan suna nan cikin manhajar kwamfutar tebur da aka sa wa hannu. Ana tantance seed a na'urar ku ta amfani da lissafin BIP-39. Filin seed yana gogewa da zarar an fara bincike. Duk wanda ya aiko muku da saƙo yana neman seed ɗin “don taimakawa wajen dawo da kuɗinku” yana damfararku.

### Kafin ku buɗe Argos

1. Ku sauke manhajar kwamfutar tebur daga [shafin hukuma na Argos](https://argos.sovright.com) ko shafin [GitHub na ](https://github.com/sovright/argos/releases). Ku tabbatar da lambobin checksum ko tabbacin dijital idan an wallafa su.
2. Ku yi amfani da sigar Argos ta yanzu. Ya zuwa 18 ga Satumba, 2026, **v1.3.0** ita ce ta yanzu kuma aka fi so. Ku yi amfani da **v1.2.0 ko wadda ta fi sabo don dawo da `wallet.dat` da Sprout**. Tsofaffin sigogi kafin 1.1.0 har yanzu suna iya bincika, amma suna ƙirƙirar mu'amalar kwashe kuɗi bisa ƙa'idojin kafin Ironwood waɗanda cibiyar sadarwa ke ƙi; ku sabunta sannan ku sake gwadawa.
3. Ku yi aiki a kan kwamfutar da kuka amince da ita. Ku fi son ɓoye dukkan faifan ajiya. Kada ku raba allonku yayin da seed, kalmar shiga, ko maballin kashe kudi yake bayyane.
4. Ku tanadi Unified Address na kai wa kuɗi daga wallet da ake kula da shi kuma kuke sarrafawa, kamar [ZODL](https://zodl.com/). Ku tabbatar da adireshin a cikin wallet ɗin kafin ku liƙa shi a Argos.

### Maido da seed

1. Ku buɗe Argos sannan ku zaɓi **Ina da seed mai kalmomi 24**. Maidowa daga seed ba ya buƙatar fayil ɗin wallet.
2. Ku liƙa jumlar sannan ku danna **Tabbatar da seed**. Idan ya ce seed ɗin yana da inganci, ku ci gaba.
3. Ku shigar da **tsayin tubalin ranar haihuwa**, ko mafi kusancin kimanta lokacin da aka ƙirƙiri wallet. Zaɓin tsayi na baya zai ɗauki lokaci mai tsawo, amma ya fi aminci fiye da zato da ya yi latti.
4. A ƙarƙashin sarrafa sabar, ku yi amfani da saitin sabar ta yanzu, ko ku shigar da URLs na lightwalletd. Za a gwada URLs ɗin da aka raba da waƙafi bisa tsarinsu. Misalan jama'a:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Ku liƙa Unified Address ɗin da za a kai kuɗin zuwa gare shi.
6. Ku danna **fara bincike**. Wannan na iya ɗaukar mintuna ko kwanaki gwargwadon tsayin tubalin ranar haihuwa. Kuna iya fita sannan ku sake buɗe wurin aikin; binciken zai ci gaba.
7. Idan binciken ya ƙare, ku duba ma'auni, kimanta kuɗin sarrafa mu'amalar, da adireshin da za a kai kuɗin, sannan ku danna **kwashe kuɗi**.

Aika mu'amalar kwashe kuɗi ba za a iya juyar da shi ba. Ku adana ainihin fayil ɗin wallet har sai an kwashe kuɗi daga dukkan pool ɗin da abin ya shafa kuma wallet ɗin da aka kai kuɗin gare shi ya nuna adadin da kuke tsammani. Bayan an kammala maidowa, ku daina amfani da tsoffin sirruka maimakon ci gaba da amfani da su don sabbin ayyuka.

### Fayilolin wallet da maballan su kaɗai

A allon maraba, **Ina da fayil ɗin wallet** ya shafi fayil ɗin Zecwallet Lite, zcashd `wallet.dat`, ko extended spending keys na Sapling su kaɗai. Maidowa daga maballin kashe kudi na Sprout shi kaɗai ana sarrafa shi ta hanyar maidowa/CLI na Argos ta Sprout.

Argos yana karanta fayilolin wallet ba tare da gyara su ba. Idan an ɓoye wallet, ku shigar da kalmar shiga idan aka tambaye ku; ana amfani da ita a ƙwaƙwalwa ba tare da rubuta ta a faifan ajiya ba. Ku duba adadin maballan bayyane ga jama'a, na Sapling, da na Sprout kafin ku fara bincike.

Ba a karɓar viewing keys don kwashe kuɗi domin ba za su iya ba da izinin kashe kuɗi ba.

### Bayanan Sprout

Seed na Zecwallet Lite ba ya samar da maballan Sprout. An samar da waɗannan maballan dabam. Ku dawo da Sprout daga zcashd `wallet.dat`, ko daga maballin kashe kudi shi kaɗai a cikin CLI.

Idan fayil ɗin ya riga ya ƙunshi bayanan note da za a iya kashewa da cached witness, Argos na iya bayar da zaɓin **Kwashe kuɗin Sprout** ba tare da binciken chain ba. Idan ba haka ba, zai iya gudanar da cikakken binciken tubalan da za a iya ci gaba da shi a kan hanyar sadarwar P2P. Wannan binciken yana da girma kuma yana ɗaukar lokaci. Bayanin checkpoint da yake rubutawa yana ba da ikon kashe kuɗi, don haka ku kare shi kamar ainihin wallet.

Ana iya kai ƙimar Sprout zuwa Sapling kawai. Bayan an tabbatar da kuɗin Sapling kuma za a iya kashe su, ku matsar da su zuwa **Ironwood** ta amfani da wallet na yanzu mai tallafa wa asusun Sapling da aka dawo da shi. Kada ku tsaya a Sapling.

## Kuɗin da aka dawo da su da pool na Ironwood

Tun lokacin da aka kunna sabuntawar Ironwood (NU6.3) a ranar 28 ga Yuli, 2026, pool na Orchard na kashe kuɗi ne kawai. Ba za a iya shigar da sabon ƙima a cikinsa ba, kuma ƙimar da ke ciki tana fita ta tsarin daidaita kudin shiga da fita zuwa Ironwood.

Idan kuɗin da kuka dawo da su suna cikin Orchard, ku matsar da su zuwa Ironwood ta amfani da **ginanniyar hanyar ƙaura a cikin wallet na yanzu**. Orchard hanya ce ta fitar da kuɗi kawai tun bayan NU6.3.

Zkool 6.37.0 ita ce ta yanzu tun daga 12 ga Nuwamba, 2026 kuma tana tallafa wa Ironwood. Ku yi amfani da 6.35.0 ko wadda ta fi sabo; tsofaffin sigogi ba su san tsayin tubalin kunnawa na NU7 a Mainnet ba (tubalin bayanai na 3,543,405), don haka suna gina mu'amalar kudi bisa ƙa'idojin kafin NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)) waɗanda ba su dace ba. An tsara hanyar ƙaurarsa domin sirrin kudi, amma ba ɗaya take da tabbatar da bin ƙa'idar ZIP 318 ba. Sauran wallet na yanzu na iya amfani da ƙaura a matakai bisa tsarin ZIP 318. Ku bi allon ƙaura da bayanan sigar wallet ɗin da kuka girka a halin yanzu maimakon ƙirƙiro adadi ko jadawalin ku da kanku.

Ƙaura a matakai na iya amfani da mu'amalar kudi da dama, don haka jimillar kuɗin sarrafa mu'amalar na iya haura kuɗin canja wuri guda ɗaya.

> **Ana iya ganin adadin kuɗin ƙaura a fili.** Idan ƙima ta wuce ta tsarin daidaita kudin shiga da fita, adadin da tsayin tubalin bayanai za su kasance a bayyane a kan chain, duk da cewa wanda ya aika da wanda aka aika wa har yanzu suna da kariya ta sirri. Ku yi amfani da ƙa'idar ƙaura ta sirri/a matakai da ke cikin wallet idan sirrin kudi yana da muhimmanci, sannan ku yi amfani da sirrin kudi a matakin cibiyar sadarwa kamar Tor ko wani layin kariya ta sirri da kuka amince da shi idan ya dace. Sirrin kudi a matakin cibiyar sadarwa na iya ɓoye alaƙar IP ɗinku; ba ya ɓoye adadin kuɗin da ya bayyana a fili lokacin wucewa.

## Maidowa Mai Zurfi ta ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) aikin maidowa na Zingo Labs ne da ake kan ginawa, kuma a halin yanzu yana mai da hankali kan fayilolin wallet na Zecwallet Lite da ƙaura tsakanin tsarin fayilolin wallet. A halin yanzu README ɗinsa na tura masu amfani da ke son dawo da kuɗi zuwa zaɓin fitarwa na **Zingolib** yayin da ake ci gaba da gina cikakken tallafin ZeWIF.

Ku ɗauke shi a matsayin kayan aikin ci gaba ko na yanayi na musamman maimakon hanyar maidowa ta yau da kullum. Don seeds na Zecwallet Lite na yau da kullum, fayilolin wallet, zcashd `wallet.dat`, da maballan kashe kudi na kansu da ake tallafawa, ku fara gwada Argos. Ku tabbatar da duk abin da kuka dawo da shi ta ZExCavator a cikin wallet da ake kula da shi kafin ku dogara da shi.

## Maidowa ta ƙwararru idan ba ku da seed

Idan seed ko maballi ya ɓace, ba za a iya fara maidowa da kanku ba. Wasu mutane a wannan hali suna amfani da kamfanin maidowa na ƙwararru don dawo da kalmomin sirri da aka manta, gyaran matsalolin kayan aiki, ko faifan ajiya da ba za a iya karantawa ba.

Wannan hanyar ba ɗaya take da dawo da seed da har yanzu kuke da shi ba. Kada ku ba kowa seed mai aiki idan ya ce zai “dawo muku da shi”. Ana yawan samun irin wannan damfarar da ake kira hidimar maidowa.

[Unciphered](https://unciphered.com) wani kamfani ne da ke gudanar da wannan aiki da kansa, kuma kafafen watsa labarai kamar Wired sun yi rubutu a kansa. Hidimar maidowa ce ta kuɗaɗen dijital gaba ɗaya, ba kayan aikin da aka keɓe ga Zcash ba, kuma tana cajin kuɗin aiki. ZecHub ba ya amincewa da kowane kamfanin maidowa. Idan kuka zaɓi wannan hanya, ku tabbatar da yankin shafin hukuma da kanku, kuma ku ɗauka cewa duk wanda ya fara turo muku saƙon sirri mai zaman kansa mai damfara ne.

Idan har yanzu kuna da seed ko maballin kashe kudi mai aiki, ku fara da hanyar maidowa da kuke sarrafawa da kanku, kamar Zkool ko Argos a kan kwamfutarku.

## Ba a ci gaba da kula da YWallet ba

YWallet ya daɗe yana zama kayan aikin maidowa da aka fi ba da shawara a wannan shafin, kuma tsofaffin jagorori da dama har yanzu suna nuna shi.

Mai habbaka manhajarsa yanzu ya bayyana cewa YWallet ba ya tallafa wa Zcash tun bayan sabuntawar Ironwood, kuma yana tura masu amfani da Zcash zuwa **Zkool**, magajinsa da ake ci gaba da kula da shi. Ku adana tsoffin bayanan seed/maballin YWallet, amma kada ku fara sabuwar ƙaura ta Zcash a cikin YWallet.

Idan kuna da bayanan maidowa na Zcash da kuka samo daga YWallet, ku dawo da su a cikin Zkool ta amfani da hanyar seed/maballi da ake tallafawa da aka bayyana a sama.

## Shafuka masu alaƙa

- [Wallet](/using-zcash/wallets) - Waɗanne wallet ake kula da su da kuma shirye-shiryensu na Ironwood, har da Argos
- [Ironwood](/zcash-tech/ironwood) - Abin da sabuntawar ta canza da dalilin ƙaura kuɗi
- [Sakonni](/using-zcash/memos) - Yadda sakonnin da aka rufaffen bayanansu ke aiki
- [Viewing Keys](/zcash-tech/viewing-keys) - Samun damar karantawa kawai ba tare da ikon kashe kuɗi ba
- [Nodes na Lightwallet](/zcash-tech/lightwallet-nodes) - Ƙarshen haɗin jama'a lightwalletd da Argos za su iya amfani da su
- [Argos jagorar mai amfani](https://argos.sovright.com/guide.html) - Jagorar mataki-mataki ta hukuma daga Sovright
- [Naomi Brockwell kan kayan aikin dawo da kuɗi](https://x.com/naomibrockwell/status/2079146521405333526) - Jagorar mataki-mataki ta Argos da bayani kan dawo da kuɗi ta ƙwararru
