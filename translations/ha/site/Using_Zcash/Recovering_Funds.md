# Zcash Maido da Kuɗin Wallet

> **NU7 ya fara aiki a Mainnet a ranar 6 ga Nuwamba, 2026 (UTC), a tubalin bayanai na 3,543,405.** Yana hana mu'amalar kudi ta sigar 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), kuma ana iya kashe kuɗin Sprout ne kawai a mu'amalar kudi ta sigar 4, saboda haka hanyar ƙaura daga tsohon pool na Sprout ba ta aiki kuma.
>
> **Sprout yanzu ya daskare.** Kayan aikin da ake da su ba za su iya matsar da kuɗin Sprout zuwa Sapling, adireshoshin bayyane ga jama'a, ko wani wurin da za a tura su ba. ZIP 2003 ba ya ƙona kuɗin Sprout kuma yana barin yiwuwar wata hanyar maidowa a nan gaba a buɗe, amma babu wadda aka tsara a yanzu. Idan kuna da maballan Sprout, ku adana su lafiya.

Wace hanyar maidowa za ta yi aiki ya danganta da abin da har yanzu kuke da shi da kuma inda kuɗin suke. Jumlolin dawowa da wallet, maballan kashe kudi, viewing key, da fayilolin wallet ba sa maye gurbin juna. Jumlolin dawowa da wallet na iya samar da maballan wallet na wallet da dama, amma ba sa maye gurbin kowane tsohon maballi ko fayil ɗin wallet. Viewing key na iya nuna ayyukan da aka ɓoye, amma ba zai iya ba da izinin kashe kuɗi ba.

## Tsaro da alhaki

Yana da muhimmanci masu amfani su fahimci haɗarin da ke tattare da sarrafa maballan sirri kuma su kare waɗannan maballan daga shiga ba tare da izini ba. Tsaron kuɗi ya danganta da alhakin mai amfani na kiyaye maballan sirrinsa. Maidowa ya danganta da samun izinin kashe kuɗi da ya dace da kuma hanyar da ake tallafawa a yanzu don pool ɗin da ke riƙe da kuɗin. Ku kiyaye bayanan maidowa a sirrance, kuma kada ku taɓa raba jumlolin dawowa da wallet, maballan kashe kudi, ko fayilolin wallet da wanda ba ku amince da shi ba.

## Fara da abin da kuke da shi

> **Kafin ku fara:** da farko ku tabbatar da **abin da kuke maidowa da kuma irin bayanan maidowa da har yanzu kuke da su**. Jumlolin dawowa da wallet na wallet na yanzu ko maballin kashe kudi da ake tallafawa wanda ba na Sprout ba, na iya buƙatar dawo da wallet na yau da kullum kawai. Tsoffin bayanai — kamar jumlolin dawowa da wallet na Zecwallet Lite, tsohon `wallet.dat`, ko maballin kashe kudi na Sapling ko Sprout shi kaɗai — na iya buƙatar wata hanya ta musamman ta maidowa.
>
> Idan kuna tunanin kuɗin suna cikin **Sprout**, ku tabbatar har yanzu kuna da izinin kashe kuɗin kafin ku ba da lokaci wajen maidowa. Adireshin `zc...` ko bayanan viewing kaɗai ba su isa su matsar da kuɗin ba.
>
> **YWallet ba ya tallafawa Zcash bayan Ironwood.** Ku yi amfani da **Zkool** don dawo da wallet na yau da kullum wanda ba na Sprout ba, daga jumlolin dawowa da maballan da ake tallafawa. Ku yi amfani da **Argos** 2.0.0 ko na baya-bayan nan don maidowa daga Zecwallet Lite, tsoffin fayilolin wallet, da maballan kashe kudi na Sapling na kansu. Ba za a iya matsar da kuɗin Sprout ba tun daga NU7 (duba bayanin da ke sama); Argos har yanzu yana gano bayanan Sprout a cikin fayil ɗin wallet, amma ba ya sake bincika ko kashe kuɗinsu.
>
> Ku yi amfani da teburin da ke ƙasa bisa ga **abin da kuke da shi a zahiri**, ba bisa ga kayan aikin maidowa da kuka tuna kun taɓa amfani da su ba.

| Abin da kuke da shi | Fara nan |
| --- | --- |
| Jumlolin dawowa da wallet ko maballin kashe kudi da ake tallafawa wanda ba na **Sprout** ba, daga wallet na yanzu ko wanda aka kula da shi kwanan nan, har da tsoffin bayanan YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Viewing key kaɗai** | Zkool na iya shigo da viewing key da ake tallafawa don samun damar karatu kawai, amma viewing key ba zai iya ba da izinin kashe kuɗi don maidowa ba. Nemo jumlolin dawowa da wallet ko maballin kashe kudi da ya dace. |
| Jumlolin dawowa da wallet na kalmomi 24 na **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite ko zcashd `wallet.dat`, ko maballin kashe kudi na Sapling shi kaɗai | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Ku yi amfani da [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 ga Nuwamba, 2026) ko na baya-bayan nan: wannan ita ce sigar NU7, kuma ƙungiyar Argos tana buƙatar masu amfani da sigar 1.6.1 ko ta baya su sabunta kafin wani sabon share kuɗi. |
| Bayanai na Sprout (ma'aunin `zc...` a cikin `wallet.dat`, ko maballin kashe kudi na Sprout) | Babu kayan aikin da zai iya matsar da su tun daga NU7; duba bayanin da ke saman wannan shafi. Ku adana su lafiya. Hanyar tsohon sidecar da ke cikin [cikakken jagorar aiki](/research/zec-pool-migration/view) ba ta aiki a Mainnet kuma. |
| Babu jumlolin dawowa da wallet ko maballin kashe kudi da ke aiki, amma kuna da na'urar da aka kulle, kalmar sirri da kuka manta, ko faifai da ya lalace | [Maidowa ta ƙwararru](#professional-recovery-when-you-do-not-have-the-seed). Kada ku taɓa aika jumlolin dawowa da wallet ko maballin kashe kudi mai aiki ga wanda ya tuntube ku ba tare da kun nema ba. |

## Tsoffin kuɗaɗen kariya ta sirri: Sprout, Sapling da Orchard

Tsofaffin kuɗaɗen ZEC masu kariya ta sirri na iya buƙatar ƙaura a matsayin wani ɓangare na maidowa. Hanyar ta danganta da pool mai kariya ta sirri da kuɗin suke ciki a yanzu.

### Wace hanya ta dace da kowane pool

| Kuɗin ku suna cikin | Hanyar ƙaura | Abin da za ku yi |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (ba zai yiwu kuma ba) | Tun da NU7 ya fara aiki (tubalin bayanai na 3,543,405), ba za a iya matsar da kuɗin Sprout a Mainnet ba; duba bayanin da ke sama. Ku adana maballin kashe kudi na `wallet.dat` ko Sprout lafiya. Argos 2.0.0 ya cire bincike da kashe kuɗin Sprout, kuma hanyar tsohon sidecar ta dogara da mu'amalar kudi ta sigar 4 da NU7 ya hana. |
| **Sapling** | **Sapling → Ironwood** | Ba a buƙatar yanayin maidowa na Sprout. Ku yi amfani da wallet na yanzu da zai iya maidowa ko kashe kuɗi daga asusun Sapling na musamman, kuma ya ƙirƙiri mu'amalar kudi ta Ironwood. Tallafin Ironwood kaɗai ba ya tabbatar da tallafin maidowa daga tsohon Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard hanyar fita kawai ce. Ku yi amfani da tsarin ƙaura daga Orchard zuwa Ironwood da ke cikin wallet na yanzu mai dacewa. Duba [Kuɗin da aka dawo da su da pool na Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Tsarin yanke shawara na tambayoyi biyar

1. **Shin kuɗin suna cikin Sprout?** Jumlolin dawowa da wallet kaɗai suna nuni da hanyar maidowa ta zamanin Sapling/Orchard na baya, ba ta Sprout ba. Adireshin `zc...`, ko wallet da aka dawo da shi da ke nuna ma'aunin Sprout, suna nuni da Sprout.
2. **Wane irin bayanan maidowa kuke da su?** Ku nemi `wallet.dat`, tsohuwar kwamfuta ko datadir, ajiyar baya ta `z_exportwallet`, ko maballin kashe kudi na Sprout da aka fitar. Adireshin `zc...` shi kaɗai bai isa ba.
3. **Argos ko tsohon sidecar?** Ga Sprout, babu ɗayansu da zai yi aiki tun daga NU7: ku adana maballan kuma ku tsaya a nan. Ga kuɗin bayyane ga jama'a, Sapling ko Orchard da ke cikin `wallet.dat`, jumlolin dawowa da wallet ko fayil na Zecwallet Lite, ko maballin kashe kudi na Sapling shi kaɗai, ku yi amfani da [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 ko na baya-bayan nan.
4. **Shin kuna da datadir na zcashd da aka daidaita, ba a rage shi ba, kuma tuni yake hannunku?** Wannan yana da muhimmanci ne kawai ga hanyar tsohon sidecar. Ku kwafi bayanan node ɗin da ake da su ne kawai bayan kun kashe shi yadda ya kamata; in ba haka ba, jagorar cikakken aiki ta ƙunshi zaɓin snapshot/daga farko.
5. **A ina kuɗin za su ƙare?** **Ironwood.** Sprout yana ratsawa ta Sapling da farko saboda babu mu'amalar kudi guda ɗaya ta kai tsaye daga Sprout zuwa Ironwood. Kada ku tsaya a Sapling.

### Cikakken Jagorar Ƙaura daga Pool na ZEC

Don cikakken bayani kan ƙaura, har da hanyoyin maidowa dalla-dalla, umarni, kuɗin sarrafa mu'amalar, buƙatun kayan aiki, abubuwan sirrin kudi da ya kamata a kula da su, warware matsaloli, da bayanan tushe, ku karanta cikakkiyar jagorar.

**Siga 1.1 · An sabunta 18 ga Satumba, 2026**

[Karanta cikakkiyar ZEC Jagorar Ƙaura daga Pool a ZecHub](/research/zec-pool-migration/view)

## Maido da Kuɗi da Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) shi ne wanda ake kulawa da shi, kuma magajinsa na Zcash ne bayan YWallet daga wannan mai habbaka manhaja. Yana tallafawa hanyoyin maidowa na kuɗi bayyane ga jama'a da na zamani masu kariya ta sirri, har da maballan Sapling na gado, amma **ba ya tallafawa Sprout**.

An tattauna yanayi biyu a nan:

1. **Dawo da asusu** daga jumlolin dawowa da wallet, maballin sirri, ko viewing key
2. **Share kuɗi daga wallet** wanda ya taɓa tallafawa adireshoshin bayyane ga jama'a kawai

### 1) Dawo da Asusu

1. Shigar da Zkool daga [shafin sakin siga](https://github.com/hhanh00/zkool2/releases) sannan ku buɗe shi
2. A **Manajan Asusu** (babban shafi), danna maballin **+** don zuwa allon **Sabon Asusu**
3. Shigar da **Sunan Asusu** don gane wannan asusun
4. Kunna **A Dawo da Asusu?**. Wannan zai nuna filayen maballi da tsayin tubalin bayanai na farawa
5. Manna maballin ku a **Maballi (Jumlolin Dawowa da Wallet, Maballin Sirri, ko Viewing Key)**. Zkool yana karɓar jumlolin dawowa da wallet, maballan sirrin Sapling, maballan da aka faɗaɗa na kuɗi bayyane ga jama'a, da viewing key da ake tallafawa. Viewing key na karatu kawai ne kuma ba zai iya ba da izinin kashe kuɗi ba.
6. Shigar da **Tsayin Tubalin Bayanai na Asali** don tsohon asusu. Zkool ba ya bincika tubalin bayanai kafin wannan tsayin, don haka ku zaɓi tsayi da ya gabaci farkon aikin wallet ɗin idan ba ku da tabbas. Tsayin asali da aka sa ya yi nisa gaba na iya sa mu'amalar kudi na ainihi su bayyana kamar sun ɓace.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Ajiye asusun, sannan ku daidaita shi

### Dawo da jumlolin dawowa da wallet daga wani wallet

Idan jumlolin dawowa da wallet sun fito daga wallet mai bin ZIP 316 — har da ZODL (wanda a da ake kira Zashi), Zingo, ko zcashd — kunna **Zaɓuɓɓuka na Ci Gaba** sannan ku kunna **Yi Amfani da Canjin Ciki** kafin ku ajiye.

ZIP 316 yana amfani da adireshin ciki/canji dabam. Dawo da ɗaya daga cikin waɗannan asusu ba tare da kunna **Yi Amfani da Canjin Ciki** ba, na iya sa kuɗin canji su bayyana kamar sun ɓace duk da cewa kuɗin suna nan.

Akwai ƙarin filaye biyu a ƙarƙashin **Zaɓuɓɓuka na Ci Gaba**:

- **Ƙarin Jumlar Sirri (na zaɓi)**, idan wallet na asali ne kawai ya yi amfani da ita
- **Fihirisar Asusu**, idan wallet na asali yana da asusu da dama a jumlolin dawowa da wallet guda. Kuɗin na iya kasancewa ƙarƙashin wata fihirisa dabam

> **Waɗannan biyun suna bayyana ne kawai idan an shigar da sahihan jumlolin dawowa da wallet a filin Maballi.** Idan filin babu komai, ko kuma yana ɗauke da maballin sirri ko viewing key, Zkool yana nuna **Yi Amfani da Canjin Ciki** da **H/W Ledger** kawai. Ku fara manna jumlolin dawowa da wallet, sannan ku buɗe Zaɓuɓɓuka na Ci Gaba.

### 2) Share Kuɗi daga Wallet Mai Bayyane ga Jama'a Kawai

Idan tsohon wallet ko asusu yana riƙe da **kuɗin ZEC bayyane ga jama'a kawai**, ku fara dawo da asusun, nemo kowane adireshin bayyane ga jama'a da aka taɓa amfani da shi, sannan ku matsar da kuɗin zuwa adireshin karɓar kuɗi mai kariya ta sirri na yanzu da kuke iko da shi. Kada ku ɗauka cewa tsohuwar alamar kasuwancin wallet ta kasance mai kuɗin bayyane ga jama'a kawai har abada; wasu kayayyaki sun ƙara tallafin kariya ta sirri a sigogin baya.

1. Dawo da asusun ta amfani da matakan da ke sama
2. Buɗe asusun sannan ku je shafin **Karɓi Kuɗi**
3. Danna alamar gilashin ƙara girma a saman mashaya (**Nemo wasu adireshoshin bayyane ga jama'a**). Wallets da ke sauya adireshoshi, kamar Ledger da Exodus, suna samar da adireshoshin bayyane ga jama'a da dama daga jumlolin dawowa da wallet guda, kuma wannan yana gano waɗanda ke riƙe da kuɗi
4. **Sake saita asusun sannan ku daidaita shi.** Adireshoshin da aka gano yanzu za su nuna ma'auninsu ne a bincike na gaba, don haka idan kuka tsallake wannan matakin, zai yi kama da share kuɗin bai sami komai ba
5. Je zuwa shafin **Aika**. A gefen ma'auni za ku ga maballan gumaka uku. Ba su da alamun rubutu, don haka ku ɗora linzamin kwamfuta a kansu ko ku riƙe su na ɗan lokaci don ganin sunayensu:
   - **Kare Daya** (garkuwa mai layin waje) yana matsar da adireshin kuɗi bayyane ga jama'a guda a lokaci guda
   - **Kare Duka** (garkuwa cikakke) yana matsar da komai daga dukkan adireshoshin kuɗi bayyane ga jama'a a lokaci guda
   - **Cire Kariyar Duka** (makulli a buɗe) yana matsar da kuɗin zuwa wata adireshin bayyane ga jama'a
> **Kare Daya shi ne zaɓin da ya fi kiyaye sirrin kudi.** Kare adireshoshi da dama a mu'amalar kudi guda yana bayyana wa jama'a cewa mutum ɗaya ne yake da su. Zkool yana yin gargaɗi game da wannan da kansa kafin ya gudanar da Kare Duka.

6. Duba mu'amalar kudi sannan ku aika ta

Cire Kariyar Duka yana da amfani idan za ku cire kuɗi zuwa dandali na cinikin kudaden dijital da ke karɓar adireshoshin bayyane ga jama'a kawai. Maballan kariya suna bayyana ne kawai idan asusun yana da adireshin kuɗi masu kariya ta sirri, kuma Cire Kariyar Duka yana bayyana ne kawai idan yana da adireshin kuɗi bayyane ga jama'a.

## Zecwallet Lite da maidowa daga tsohon wallet da Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) ba a sake kula da shi, kuma an taskance rumbun ajiyarsa. Hanyar samar da maballai daga jumlolin dawowa da wallet ta bambanta da tsarin da wallet na yanzu ke amfani da shi, don haka shigo da jumla iri ɗaya cikin wallet na zamani na iya kasa gano kuɗin da ke a ƙarin adireshoshin da Zecwallet Lite ya samar. [Argos](https://argos.sovright.com), daga Sovright, wurin aikin maidowa ne na kwamfuta da aka gina don wannan da wasu lokutan maidowa daga tsofaffin tsarin.

Argos yana karanta jumlolin dawowa da wallet da fayilolin wallet na Zecwallet Lite, zcashd `wallet.dat`, da maballan kashe kudi da aka faɗaɗa na Sapling su kaɗai, kuma yana maido da kuɗin bayyane ga jama'a, na Sapling da na Orchard daga cikinsu. Tun daga sigar 2.0.0, ba ya sake bincika ko kashe kuɗin Sprout: idan fayil ɗin wallet yana riƙe da bayanan Sprout, Argos yana gano su, yana bayyana takunkumin NU7, kuma yana maido da sauran maballan. Argos kayan aikin maidowa ne, ba wallet na yau da kullum ba: ku duba bayanan tushe a na'urarku, ku bincika, sannan ku share kuɗin zuwa wallet na yanzu da kuke iko da shi.

Least Authority [sun tantance](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) kayan aikin. Maidowa kanta kyauta ce. Ana iya nuna zaɓin ba da gudummawa ga Sovright yayin share kuɗi.

> **Kada ku taɓa shigar da jumlolin dawowa da wallet a wani gidan yanar gizo.** Shafin Argos na sauke kayan aikin da kuma [jagorar mai amfani ce](https://argos.sovright.com/guide.html) kawai. Maballan suna nan a cikin manhajar kwamfuta da aka sa wa hannu. Ana tantance sahihancinsu a na'urar da kanta ta amfani da checksum na BIP-39. Filin jumlolin dawowa da wallet yana gogewa da zarar an fara bincike. Duk wanda ya turo muku saƙo yana neman waɗannan jumlolin “don taimaka muku dawo da kuɗinku” ɗan damfara ne.

### Kafin ku buɗe Argos

1. Ku sauke manhajar kwamfuta daga [shafin Argos na hukuma](https://argos.sovright.com) ko shafin sakin siga na [GitHub](https://github.com/sovright/argos/releases). Ku tantance checksum ko tabbacin dijital idan an wallafa su.
2. Ku yi amfani da **Argos 2.0.0 ko na baya-bayan nan**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 ga Nuwamba, 2026) yana sabunta jadawalin yarjejeniyar nodes don NU7, har da zaɓin reshen mu'amalar kudi, lokacin ƙarewa da iyakokin ayyukan kariya ta sirri, kuma yana raba manyan share kuɗi zuwa rukuni-rukuni. Masu amfani da sigar 1.6.1 ko ta baya su sabunta kafin wani sabon share kuɗi. Idan an katse maidowa a tsohuwar sigar, ku adana ainihin wallet da tsoffin bayanan maidowa: sabuntawa ba ya sa tsoffin mu'amalar kudi da aka sa wa hannu su zama sahihai. Ku duba halin mu'amalar kudi da aka adana, sannan ku sake gudanar da bincike sabo ku duba shirin kafin sake share kuɗi.
3. Ku yi aiki da na'urar da kuka amince da ita. An fi son rufaffen bayanai na dukkan faifai. Kada ku raba allo yayin da jumlolin dawowa da wallet, ƙarin jumlar sirri, ko maballin kashe kudi ke bayyane.
4. Ku tanadi Unified Address na inda za a tura kuɗi daga wallet na yanzu da kuke iko da shi, kamar [ZODL](https://zodl.com/). Ku tabbatar da adireshin a cikin wannan wallet kafin ku manna shi a Argos.

### Maidowa daga jumlolin dawowa da wallet

1. Buɗe Argos sannan ku zaɓi **Ina da jumlolin dawowa da wallet na kalmomi 24**. Maidowa daga jumlolin dawowa da wallet ba ya buƙatar fayil ɗin wallet.
2. Manna jumlolin sannan ku danna **Tabbatar da Jumlolin Dawowa da Wallet**. Idan ya ce jumlolin dawowa da wallet sahihai ne, ku ci gaba.
3. Shigar da **tsayin tubalin bayanai na ranar haihuwa**, ko kimantawar mafi kusa da lokacin da aka ƙirƙiri wallet ɗin. Zaɓin tsayi da ya gabata yana ɗaukar lokaci mai tsawo, amma ya fi aminci fiye da hasashen da ya yi nisa gaba.
4. A ƙarƙashin sarrafa sabar, ku yi amfani da saitin sabar na yanzu, ko ku shigar da URL na lightwalletd. Za a gwada URL ɗin da aka raba da waƙafi bisa tsarinsu. Misalan jama'a:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Manna Unified Address na inda za a tura kuɗi.
6. Danna **fara bincike**. Wannan na iya ɗaukar mintuna ko kwanaki, ya danganta da tsayin tubalin bayanai na ranar haihuwa. Kuna iya fita sannan ku sake buɗe wurin aikin; binciken zai ci gaba.
7. Idan binciken ya ƙare, ku duba ma'auni, kimantawar kudin sarrafa mu'amalar, da adireshin da za a tura kuɗi, sannan ku danna **share kuɗi**.

Ba za a iya janye watsa mu'amalar kudi ta share kuɗi ba. Ku adana ainihin fayil ɗin wallet har sai an share kuɗin kowane pool da ya dace, kuma wallet ɗin da za a tura kuɗi ya nuna adadin da ake tsammani. Bayan an kammala maidowa, ku daina amfani da tsoffin bayanan sirri maimakon ci gaba da amfani da su wajen sabbin ayyuka.

### Fayilolin wallet da maballan su kaɗai

A allon maraba, **Ina da fayil ɗin wallet** ya shafi fayil ɗin Zecwallet Lite, zcashd `wallet.dat`, ko maballan kashe kudi da aka faɗaɗa na Sapling su kaɗai. Ba za a iya sake share kuɗi da maballan kashe kudi na Sprout su kaɗai ba (duba bayanan [Sprout](#sprout-notes)).

Argos yana karanta fayilolin wallet ba tare da gyara su ba. Idan wallet ɗin yana da ɓoyayyen bayanai, shigar da ƙarin jumlar sirri idan an tambaye ku; ana amfani da ita a ƙwaƙwalwa kuma ba a rubuta ta a faifai. Ku duba adadin maballan kuɗi bayyane ga jama'a, Sapling, da Sprout kafin ku fara bincike.

Ba a karɓar viewing key don share kuɗi saboda ba zai iya ba da izinin kashe kuɗi ba.

### Bayanan Sprout

Argos 1.x na iya bincika bayanan Sprout kuma ya share kuɗinsu zuwa Sapling. NU7 yana hana mu'amalar kudi ta sigar 4, ita kaɗai ce sigar da za ta iya kashe kuɗin Sprout, don haka [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) ya cire bincike da kashe kuɗin Sprout. Shigo da wallet har yanzu yana gano bayanan Sprout kuma yana bayyana takunkumin yayin dawo da maballan da ake tallafawa.

Idan kuna da kuɗin Sprout, ku adana `wallet.dat`, maballin kashe kudi na Sprout da duk wani wurin ajiyar bayanan da zai iya kashe kuɗi wanda tsohon Argos ya rubuta. ZIP 2003 ba ya ƙona kuɗin Sprout kuma yana barin yiwuwar wata hanyar maidowa a nan gaba a buɗe, ko da yake babu wadda aka tsara.

## Kuɗin da aka dawo da su da pool na Ironwood

Tun bayan kunna sabuntawar Ironwood (NU6.3) a ranar 28 ga Yuli, 2026, pool na Orchard don kashe kuɗi kawai ne. Ba za a iya shigar da sabon ƙima cikinsa ba, kuma ƙimar da ke cikinsa tana fita ta tsarin daidaita kuɗin shiga da fita [turnstile] zuwa Ironwood.

Idan kuɗin da aka dawo da kuɗin suna cikin Orchard, ku matsar da su zuwa Ironwood ta amfani da **hanyar ƙaura da aka gina cikin wallet na yanzu**. Orchard don fitar da kuɗi ne kawai bayan NU6.3.

Zkool 6.37.0 shi ne na yanzu tun daga ranar 12 ga Nuwamba, 2026, kuma yana tallafa wa Ironwood. Ku yi amfani da 6.35.0 ko wanda ya fi shi sabo: tsofaffin nau'ikan ba su san tsayin kunna NU7 a Mainnet ba (tubalin bayanai na 3,543,405), don haka suna gina mu'amalar kuɗi bisa ƙa'idojin kafin NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Tsarinsa na ƙaura ya mayar da hankali kan sirri, amma ba daidai yake da bin ƙa'idar ZIP 318 ba. Sauran wallet na yanzu na iya amfani da ƙaura mai matakai bisa tsarin ZIP 318. Ku bi umarnin ƙaura na yanzu da ke cikin wallet ɗin da aka girka da bayanan sabon sigarsa, maimakon ƙirƙirar adadin kuɗi ko jadawali da hannu.

Ƙaura mai matakai na iya amfani da mu'amalar kuɗi da yawa, saboda haka jimillar kuɗin sarrafa mu'amalar na iya haura na turawa sau ɗaya.

> **Ana iya ganin adadin kuɗin ƙaura a fili.** Lokacin da ƙima ta ratsa tsarin daidaita kuɗin shiga da fita, ana iya ganin adadin da tsayin tubalin bayanai a kan blockchain, ko da yake mai aikawa da mai karɓa suna nan a ɓoye. Ku yi amfani da tsarin wallet na ƙaura ta sirri mai matakai idan sirrin kuɗi yana da muhimmanci, sannan ku yi amfani da kariyar sirri a matakin cibiyar sadarwa kamar Tor ko wani ingantaccen tsarin kare sirri inda ya dace. Kariyar sirri ta cibiyar sadarwa na iya ɓoye alaƙar adireshin IP ɗinku; ba ta ɓoye adadin kuɗin da ya ratsa a fili.

## Cikakken dawo da kuɗi ta amfani da ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) wani aikin dawo da kuɗi ne na **ci gaba da aiki a kansa** Zingo Labs wanda a yanzu ya fi mayar da hankali kan fayilolin wallet na Zecwallet Lite da ƙaura tsakanin tsarin fayilolin wallet. A halin yanzu, README ɗinsa yana umartar masu son dawo da kuɗi da su yi amfani da zaɓin fitarwa na **Zingolib** yayin da ake ci gaba da haɓaka cikakken tallafin ZeWIF.

Ku ɗauke shi a matsayin kayan aiki na ci-gaba ko na yanayi na musamman, maimakon hanyar dawo da kuɗi ta yau da kullum. Don jumlolin dawowa da wallet na Zecwallet Lite, fayilolin wallet, zcashd `wallet.dat`, da maballan kashe kuɗi na tsaye da ake tallafawa, ku fara gwada Argos. Ku tabbatar da duk abin da aka dawo da shi ta amfani da ZExCavator a cikin wallet da ake kula da shi kafin ku dogara da shi.

## Dawo da kuɗi ta ƙwararru idan ba ku da jumlolin dawowa

Idan jumlolin dawowa ko maballi sun ɓace, ba za a iya fara dawo da kuɗin a kan na'urar da kuke sarrafawa da kanku ba. Wasu mutanen da ke cikin wannan hali kan yi amfani da kamfanin ƙwararrun dawo da kuɗi idan sun manta kalmar sirri, na'urar aiki ta lalace, ko kuma ba za a iya karanta faifai ba.

Wannan hanyar ba daidai take da dawo da kuɗi ta jumlolin dawowa da har yanzu kuke da su ba. Kada ku ba kowa jumlolin dawowa da ke aiki, ko da ya ce zai “dawo muku da su”. Yaudara ta wannan salon ta zama ruwan dare a irin wannan sabis.

[Unciphered](https://unciphered.com) kamfani ne guda da ke gudanar da wannan aiki da kansa, kuma an yi rubutu game da shi a wurare kamar Wired. Kamfani ne na dawo da kuɗin crypto gaba ɗaya, ba kayan aiki na musamman don Zcash ba, kuma yana karɓar kuɗin wannan aiki. ZecHub ba ya goyon bayan wani kamfanin dawo da kuɗi. Idan kuka zaɓi wannan hanyar, ku tabbatar da shafin yanar gizon hukuma da kanku, kuma ku ɗauka cewa duk wanda ya fara turo muku saƙon sirri mai zaman kansa ɗan damfara ne.

Idan har yanzu kuna da jumlolin dawowa ko maballin kashe kuɗi da ke aiki, ku fara da hanyar dawo da kuɗi da kuke sarrafawa da kanku, kamar Zkool ko Argos a kan na'urarku.

## Ba a ƙara kula da YWallet

YWallet ya kasance kayan aikin dawo da kuɗi da aka ba da shawarar a wannan shafi na dogon lokaci, kuma tsofaffin jagorori da yawa har yanzu suna nusar da masu karatu gare shi.

Mai habbaka manhajarsa ya bayyana cewa yanzu YWallet ba ya tallafa wa Zcash tun bayan sabuntawar Ironwood, kuma yana nusar da masu amfani da Zcash zuwa **Zkool**, magajinsa da ake ci gaba da kula da shi. Ku adana tsofaffin bayanan jumlolin dawowa/maballin YWallet, amma kada ku fara sabon ƙaurar Zcash a cikin YWallet.

Idan kuna da bayanan dawo da kuɗi na Zcash daga YWallet, ku dawo da su a cikin Zkool ta amfani da hanyar jumlolin dawowa/maballi da ake tallafawa da aka bayyana a sama.

## Shafuka masu alaƙa

- [Wallets](/using-zcash/wallets) - waɗanne wallet ake kula da su da kuma shirinsu na Ironwood, har da Argos
- [Ironwood](/zcash-tech/ironwood) - abin da haɓakawar ta sauya da kuma dalilin da ya sa kuɗi ke ƙaura
- [Memos](/using-zcash/memos) - yadda sakonnin sirri masu rufaffen bayanai ke aiki
- [Viewing Keys](/zcash-tech/viewing-keys) - damar karantawa kawai ba tare da ikon kashe kuɗi ba
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - wuraren haɗi na jama'a lightwalletd da Argos zai iya amfani da su Argos
- [Argos jagorar mai amfani](https://argos.sovright.com/guide.html) - jagorar mataki-mataki ta hukuma daga Sovright
- [Naomi Brockwell on recovery tools](https://x.com/naomibrockwell/status/2079146521405333526) - jagorar mataki-mataki ta Argos da bayani kan dawo da kuɗi ta ƙwararru
