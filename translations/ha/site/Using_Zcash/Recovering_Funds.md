# Zcash Maido da Kuɗaɗen Wallet

> **NU7 ya fara aiki a Mainnet a ranar 6 ga Nuwamba, 2026 (UTC), a tubalin bayanai na 3,543,405.** Yana hana mu'amalar kudi ta sigar 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), kuma za a iya kashe kuɗaɗen Sprout ne kawai ta mu'amalar kudi ta sigar 4, don haka hanyar ƙaura daga tsohon pool na Sprout ba ta aiki kuma.
>
> **Sprout yanzu ya daskare a kankara.** Kayan aikin da ake da su ba za su iya matsar da kuɗaɗen Sprout zuwa Sapling, adireshoshin bayyane ga jama'a, ko wani wurin da za a aika su ba. ZIP 2003 ba ya ƙona kuɗaɗen Sprout kuma yana barin yiwuwar wata hanyar dawo da su a nan gaba, amma babu wata da aka tsara a yanzu. Idan kuna riƙe da makullan Sprout, ku kiyaye su.

Hanyar dawo da kuɗaɗen da za ta yi aiki ta danganta da abin da kuke da shi da kuma inda kuɗaɗen suke. Jumlolin dawowa da wallet, makullan kashe kudi, viewing key, da fayilolin wallet ba abu ɗaya ba ne. Jumlolin dawowa da wallet na iya samar da makullan wallet da yawa, amma ba sa maye gurbin kowane tsohon maɓalli ko fayil ɗin wallet. Viewing key na iya bayyana ayyukan kuɗi masu kariya ta sirri, amma ba zai iya ba da izinin kashe kuɗi ba.

## Tsaro da alhaki

Yana da matuƙar muhimmanci masu amfani su fahimci haɗurran da ke tattare da mu'amala da makullan sirri, kuma su kiyaye waɗannan makullan daga shiga hannun marasa izini. Tsaron kuɗaɗe ya danganta da alhakin mai amfani na kare makullan sirrinsa. Dawo da kuɗaɗe ya danganta da samun ikon kashe kuɗi da ya dace, da kuma hanyar da ake tallafawa a yanzu don pool ɗin da ke riƙe da kuɗaɗen. Ku kiyaye bayanan dawo da kuɗaɗe a sirrance, kuma kada ku taɓa raba jumlolin dawowa da wallet, makullan kashe kudi, ko fayilolin wallet da wanda ba ku amince da shi ba.

## Fara da abin da kuke da shi

> **Kafin ku fara:** Da farko ku tabbatar **da abin da kuke son dawo da shi da kuma irin bayanan dawo da kuɗaɗen da har yanzu kuke da su**. Jumlolin dawowa da wallet na yanzu ko maballin kashe kudi da ake tallafawa wanda ba na Sprout ba na iya buƙatar dawo da wallet na yau da kullum kawai. Tsofaffin bayanai — kamar jumlolin dawowa da wallet na Zecwallet Lite, tsohon `wallet.dat`, ko maballin kashe kudi na Sapling ko Sprout kaɗai — na iya buƙatar wata hanyar dawo da kuɗaɗe ta musamman.
>
> Idan kuna zaton kuɗaɗen suna cikin **Sprout**, ku tabbatar har yanzu kuna da ikon kashe su kafin ku ɓata lokaci wajen ƙoƙarin dawo da su. Adireshin karbar kudi na `zc...` ko bayanan duba kuɗaɗe kaɗai ba su isa a matsar da kuɗaɗen ba.
>
> **YWallet ba ya ƙara tallafa wa Zcash bayan Ironwood.** Ku yi amfani da **Zkool** wajen dawo da wallet na yau da kullum daga jumlolin dawowa da wallet da makullan da ake tallafawa, waɗanda ba na Sprout ba. Ku yi amfani da **Argos** 2.0.0 ko sabo don dawo da Zecwallet Lite, tsofaffin fayilolin wallet, da makullan kashe kudi na Sapling kaɗai. Ba za a iya matsar da kuɗaɗen Sprout ba tun daga NU7 (duba bayanin da ke sama); har yanzu Argos yana gano bayanan Sprout a cikin fayil ɗin wallet, amma ba ya ƙara bincika ko kashe su.
>
> Ku yi amfani da teburin da ke ƙasa bisa ga **abin da kuke da shi a zahiri**, ba bisa ga kayan aikin dawo da kuɗaɗe da kuke tuna amfani da su ba.

| Abin da kuke da shi | Ku fara nan |
| --- | --- |
| Jumlolin dawowa da wallet ko **maballin kashe kudi wanda ba na Sprout ba** wanda ake tallafawa daga wallet na yanzu ko wanda aka kula da shi kwanan nan, har da tsoffin bayanan YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Viewing key kawai** | Zkool na iya shigo da viewing key da ake tallafawa don damar karanta bayanai kawai, amma viewing key ba zai iya ba da izinin kashe kuɗi yayin dawo da su ba. Ku nemo jumlolin dawowa da wallet ko maballin kashe kudi mai dacewa. |
| Jumlolin dawowa da wallet na **Zecwallet Lite** mai kalmomi 24 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite ko zcashd `wallet.dat`, ko maballin kashe kudi na Sapling kaɗai | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Ku yi amfani da [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 ga Nuwamba, 2026) ko sabo: wannan shi ne sigar NU7, kuma ƙungiyar Argos na roƙon masu amfani da sigar 1.6.1 ko tsohuwa su sabunta kafin su sake yin sweep. |
| Bayanai na Sprout (ma'aunin kuɗin `zc...` a cikin `wallet.dat`, ko maballin kashe kudi na Sprout) | Babu wani kayan aiki da zai iya matsar da kuɗaɗen tun daga NU7; duba bayanin da ke saman wannan shafi. Ku kiyaye su. Hanyar tsohon sidecar da ke cikin [cikakken jagorar filin](/research/zec-pool-migration/view) ba ta aiki a Mainnet kuma. |
| Babu jumlolin dawowa da wallet ko maballin kashe kudi da ke aiki, amma kuna da na'ura da ta kulle, kalmar sirri da kuka manta, ko diski da ya lalace | [Dawo da kuɗaɗe ta ƙwararru](#professional-recovery-when-you-do-not-have-the-seed). Kada ku taɓa aika jumlolin dawowa da wallet ko maballin kashe kudi da ke aiki ga wanda ya tuntube ku ba tare da kun nema ba. |

## Tsofaffin kuɗaɗe masu kariya ta sirri: Sprout, Sapling da Orchard

Tsofaffin kuɗaɗe masu kariya ta sirri na ZEC na iya buƙatar a ƙaura da su yayin dawo da su. Hanyar za ta danganta da pool mai kariya ta sirri da ke riƙe da kuɗaɗen a yanzu.

### Wace hanya ce ta dace da wane pool

| Kuɗaɗenku suna cikin | Hanyar ƙaura | Abin da za ku yi |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (ba zai yiwu kuma ba) | Tun da aka fara aikin NU7 (tubalin bayanai na 3,543,405), ba za a iya matsar da kuɗaɗen Sprout a Mainnet ba; duba bayanin da ke sama. Ku kiyaye maballin kashe kudi na `wallet.dat` ko Sprout. Argos 2.0.0 ya cire bincike da kashe kuɗaɗen Sprout, kuma tsohuwar hanyar sidecar ta dogara da mu'amalar kudi ta sigar 4, wadda NU7 ke hanawa. |
| **Sapling** | **Sapling → Ironwood** | Ba a buƙatar yanayin dawo da kuɗaɗe na Sprout. Ku yi amfani da wallet na yanzu da zai iya dawo da ko kashe kuɗaɗen takamaiman asusun Sapling ɗinku, tare da gina mu'amalar kudi ta Ironwood. Tallafin Ironwood kaɗai ba ya tabbatar da cewa ana tallafa wa dawo da tsohon Sapling. |
| **Orchard** | **Orchard → Ironwood** | Ana iya fitar da kuɗaɗen Orchard ne kawai. Ku yi amfani da tsarin ƙaura daga Orchard zuwa Ironwood da aka gina a cikin wallet na yanzu mai jituwa. Duba [Kuɗaɗen da aka dawo da su da pool na Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Tsarin yanke shawara mai tambayoyi biyar

1. **Shin Sprout ne?** Jumlolin dawowa da wallet kaɗai suna nuna hanyar dawo da kuɗaɗe ta zamanin Sapling/Orchard na baya, ba ta Sprout ba. Adireshin karbar kudi na `zc...`, ko wallet da aka dawo da shi wanda ya nuna ma'aunin kuɗin Sprout, yana nuna Sprout.
2. **Wane irin bayanan dawo da kuɗaɗe kuke da su?** Ku nemo `wallet.dat`, tsohuwar kwamfuta ko datadir, madadin `z_exportwallet`, ko maballin kashe kudi na Sprout da aka fitar. Adireshin karbar kudi na `zc...` kaɗai bai isa ba.
3. **Argos ko tsohuwar hanyar sidecar?** Game da Sprout, babu ɗaya daga cikinsu da ke aiki tun daga NU7: ku riƙe makullan kuma ku tsaya a nan. Don kuɗaɗen bayyane ga jama'a, ko kuɗaɗen Sapling ko Orchard a cikin `wallet.dat`, ku yi amfani da jumlolin dawowa da wallet ko fayil na Zecwallet Lite, ko maballin kashe kudi na Sapling kaɗai, tare da [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 ko sabo.
4. **Shin kuna da datadir na zcashd da ya daidaita kuma ba a yanke tsofaffin bayanansa ba?** Wannan yana da muhimmanci ne kawai ga tsohuwar hanyar sidecar. Ku kwafi bayanan node da ake da su ne kawai bayan an rufe shi yadda ya kamata; in ba haka ba, jagorar filin ta ƙunshi zaɓuɓɓukan amfani da snapshot ko farawa daga farko.
5. **Ina kuɗaɗen za su ƙare?** **Ironwood.** Sprout yana bi ta Sapling da farko saboda babu mu'amalar kudi guda ɗaya kai tsaye daga Sprout zuwa Ironwood. Kada ku tsaya a Sapling.

### Cikakken Jagorar Ƙaura daga Pool na ZEC

Don cikakken bayani kan ƙaura, har da hanyoyin dawo da kuɗaɗe dalla-dalla, umarni, kuɗin sarrafa mu'amalar, buƙatun na'urori, la'akarin sirri, warware matsaloli, da bayanan tushe, ku karanta cikakkiyar jagorar.

**Siga ta 1.1 · An sabunta 18 ga Satumba, 2026**

[Karanta cikakkiyar Jagorar Ƙaura daga Pool na ZEC a cikin ZecHub](/research/zec-pool-migration/view)

## Dawo da Kuɗaɗe da Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) shi ne magajin Zcash da ake kula da shi na YWallet, daga mai habbaka manhaja ɗaya. Yana tallafa wa hanyoyin dawo da kuɗaɗen bayyane ga jama'a da na zamani masu kariya ta sirri, har da tsofaffin makullan Sapling, amma **ba Sprout ba**.

An tattauna yanayi biyu a nan:

1. **Dawo da asusu** daga jumlolin dawowa da wallet, maballin sirri, ko viewing key
2. **Yin sweep da kuɗaɗe** daga wallet da ya taɓa tallafa wa adireshoshin bayyane ga jama'a kawai

### 1) Dawo da Asusu

1. Ku shigar da Zkool daga shafin [sakin sigogi](https://github.com/hhanh00/zkool2/releases), sannan ku buɗe shi
2. A kan **Manajan Asusu** (babban shafi), ku taɓa maɓallin **+** don zuwa allon **Sabon Asusu**
3. Ku shigar da **Sunan Asusu** don gane wannan asusu
4. Ku kunna **Dawo da Asusu?**. Hakan zai nuna filayen maɓalli da tsayin tubali na farko
5. Ku liƙa maɓallinku a cikin **Maɓalli (Jumlolin Dawowa da Wallet, Maballin Sirri, ko Viewing Key)**. Zkool yana karɓar jumlolin dawowa da wallet, makullan sirri na Sapling, makullan faɗaɗa na bayyane ga jama'a, da viewing key da ake tallafawa. Viewing key na karanta bayanai kawai, kuma ba zai iya ba da izinin kashe kuɗi ba.
6. Ku shigar da **Tsayin Tubalin Farko** na tsohon asusu. Zkool ba ya bincika tubalan da suka gabaci wannan tsayi, don haka idan ba ku da tabbas, ku zaɓi tsayin da ya gabaci farkon aikin wallet ɗin. Idan kun sa tsayin tubalin farko ya yi nisa, hakan na iya sa mu'amalar kudi ta gaske ta ɓace daga gani.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Ku adana asusun, sannan ku daidaita shi

### Dawo da jumlolin dawowa da wallet daga wani wallet

Idan jumlolin dawowa da wallet ɗin sun fito ne daga wallet mai bin ZIP 316 — har da ZODL (wanda a da ake kira Zashi), Zingo, ko zcashd — ku kunna **Zaɓuɓɓukan Ci-gaba** sannan ku kunna **Yi Amfani da Canjin Ciki** kafin adanawa.

ZIP 316 yana amfani da adireshin canjin ciki dabam. Dawo da ɗaya daga cikin waɗannan asusu ba tare da kunna **Yi Amfani da Canjin Ciki** ba na iya sa kuɗaɗen canji su ɓace daga gani duk da cewa har yanzu suna nan.

Akwai wasu filaye biyu a ƙarƙashin **Zaɓuɓɓukan Ci-gaba**:

- **Ƙarin Kalmar Sirri (na zaɓi)**, idan kawai wallet ɗin asali ya yi amfani da ita
- **Fihirisar Asusu**, idan wallet ɗin asali ya ƙunshi asusu da dama a jumlolin dawowa da wallet guda. Kuɗaɗen na iya kasancewa a wata fihirisa

> **Waɗannan biyun suna bayyana ne kawai idan akwai ingantattun jumlolin dawowa da wallet a filin Maɓalli.** Idan filin babu komai, ko yana ɗauke da maballin sirri ko viewing key, Zkool yana nuna **Yi Amfani da Canjin Ciki** da **H/W Ledger** kawai. Da farko ku liƙa jumlolin dawowa da wallet, sannan ku buɗe Zaɓuɓɓukan Ci-gaba.

### 2) Yin Sweep da Kuɗaɗe daga Wallet Mai Bayyane ga Jama'a Kawai

Idan tsohon wallet ko asusu ya riƙe **kuɗaɗen bayyane ga jama'a na ZEC kawai**, ku fara dawo da asusun, ku nemo duk adireshoshin bayyane ga jama'a da aka yi amfani da su, sannan ku matsar da kuɗaɗen zuwa wurin da ake karɓar kuɗaɗe masu kariya ta sirri a yanzu wanda kuke da iko da shi. Kada ku ɗauka cewa tsohuwar alamar kasuwancin wallet ta kasance mai bayyane ga jama'a kawai koyaushe; wasu kayayyaki sun ƙara tallafin kuɗaɗe masu kariya ta sirri a sigogi na baya.

1. Ku dawo da asusun ta amfani da matakan da ke sama
2. Ku buɗe asusun, sannan ku je shafin **Karɓi Kuɗaɗe**
3. Ku taɓa gilashin ƙara girma da ke saman mashaya (**Nemo wasu adireshoshin bayyane ga jama'a**). Wallets masu sauya adireshoshin karɓar kuɗi, kamar Ledger da Exodus, suna samar da adireshoshin bayyane ga jama'a da yawa daga jumlolin dawowa da wallet guda, kuma wannan aikin yana nemo waɗanda ke ɗauke da kuɗaɗe
4. **Ku sake saita asusun sannan ku daidaita shi.** Adireshoshin da aka gano yanzu za su nuna ma'auninsu ne kawai a bincike na gaba, don haka tsallake wannan matakin zai sa a yi tunanin sweep ɗin bai gano komai ba
5. Ku je shafin **Aika**. Kusa da ma'aunin kuɗin za ku ga maɓallan gumaka uku. Ba su da alamun rubutu, don haka ku nuna musu linzamin kwamfuta ko ku riƙe su na ɗan lokaci don ganin sunayensu:
   - **Kare Ɗaya** (garkuwa mai zane kawai) yana matsar da kuɗaɗen adireshin bayyane ga jama'a ɗaya a kowane lokaci
   - **Kare Duka** (garkuwa cike) yana matsar da komai daga dukkan adireshoshin bayyane ga jama'a lokaci guda
   - **Cire Kariya Duka** (makulli a buɗe) yana matsar da kuɗaɗe ta wata hanya, zuwa adireshin bayyane ga jama'a

> **Kare Ɗaya shi ne zaɓin da ya fi kiyaye sirri.** Kare adireshoshi da yawa a mu'amalar kudi guda yana bayyana wa jama'a cewa mutum ɗaya ne ya mallake su. Zkool yana yin gargaɗi game da wannan da kansa kafin ya kunna Kare Duka.

6. Ku duba mu'amalar kudi, sannan ku aika ta

Cire Kariya Duka yana da amfani idan ana cire kuɗaɗe zuwa dandali na cinikin kudaden dijital da ke karɓar adireshoshin bayyane ga jama'a kawai. Maɓallan kariya suna bayyana ne kawai idan asusun yana da adireshin karɓar kuɗi mai kariya ta sirri, kuma Cire Kariya Duka yana bayyana ne kawai idan yana da adireshin bayyane ga jama'a.

## Zecwallet Lite da dawo da tsohon wallet da Argos

Ba a ƙara kula da [Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite), kuma an adana ma'ajiyar lambobinsa a matsayin tsohuwar ma'ajiya. Yadda yake samar da makullai daga jumlolin dawowa da wallet ya bambanta da tsarin da wallets na yanzu ke amfani da shi, don haka shigo da jumloli iri ɗaya cikin wallet na zamani na iya kasa gano kuɗaɗen da ke cikin ƙarin adireshoshin da Zecwallet Lite ya samar. [Argos](https://argos.sovright.com), daga Sovright, shiri ne na kwamfutar tebur don dawo da kuɗaɗe a irin wannan yanayi da sauran tsofaffin yanayen dawo da kuɗaɗe.

Argos yana karanta jumlolin dawowa da wallet da fayilolin wallet na Zecwallet Lite, zcashd `wallet.dat`, da makullan kashe kudi na Sapling faɗaɗa kaɗai, sannan yana dawo da kuɗaɗen bayyane ga jama'a, na Sapling da Orchard daga gare su. Tun daga sigar 2.0.0, ba ya ƙara bincika ko kashe kuɗaɗen Sprout: idan fayil ɗin wallet yana ɗauke da bayanan Sprout, Argos yana gano su, yana bayyana ƙuntatawar NU7, sannan yana dawo da sauran makullan. Argos kayan aikin dawo da kuɗaɗe ne, ba wallet na yau da kullum ba: ku bincika bayanan asali a kwamfutarku, ku bincika, sannan ku tura kuɗaɗen zuwa wallet da ake kula da shi wanda kuke da iko da shi.

Least Authority [ya tantance](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) kayan aikin. Dawo da kuɗaɗe kyauta ne. Yayin sweep, ana iya ba da zaɓi na bayar da gudummawa ga Sovright.

> **Kada ku taɓa shigar da jumlolin dawowa da wallet a gidan yanar gizo.** Shafin Argos don sauke shirin da [jagorar mai amfani](https://argos.sovright.com/guide.html) ne kawai. Makullan suna nan a cikin shirin kwamfutar tebur mai sa hannun dijital. Ana tantance sahihanci a cikin na'urar ta amfani da lambar binciken BIP-39. Filin jumlolin dawowa da wallet yana sharewa da zarar binciken ya fara. Duk wanda ya turo muku saƙo yana neman jumlolin dawowar don …taimakawa wajen dawo da kuɗaɗenku… zamba yake yi muku.

### Kafin ku buɗe Argos

1. Ku sauke shirin kwamfutar tebur daga [shafin hukuma na Argos](https://argos.sovright.com) ko shafin sakin sigogin [GitHub](https://github.com/sovright/argos/releases). Ku tantance lambobin bincike ko sa hannun dijital idan an wallafa su.
2. Ku yi amfani da **Argos 2.0.0 ko sabo**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 ga Nuwamba, 2026) yana sabunta jadawalin yarjejeniyar nodes na NU7, har da zaɓin reshen mu'amalar kudi, lokacin ƙarewa da iyakokin ayyukan kuɗi masu kariya ta sirri, kuma yana raba manyan sweep zuwa rukuni-rukuni. Masu amfani da sigar 1.6.1 ko tsohuwa su sabunta kafin su sake yin sweep. Idan dawo da kuɗaɗe ya tsaya cak a tsohuwar sigar, ku riƙe ainihin fayil ɗin wallet da tsoffin bayanan dawo da kuɗaɗe: sabuntawa ba ya sa tsofaffin mu'amalar kudi masu sa hannun dijital su zama ingantattu. Ku duba matsayin mu'amalar kudi da aka adana, sannan ku sake yin sabon bincike ku duba shawarar kafin sake yin sweep.
3. Ku yi aiki a kan kwamfutar da kuka amince da ita. Zai fi kyau a rufaffen bayanan dukkan diski. Kada ku raba allonku yayin da jumlolin dawowa da wallet, kalmar sirri, ko maballin kashe kudi ke bayyane.
4. Ku shirya Unified Address na inda za a aika kuɗaɗe daga wallet da ake kula da shi wanda kuke da iko da shi, kamar [ZODL](https://zodl.com/). Ku tabbatar da adireshin a cikin wallet ɗin kafin ku liƙa shi a cikin Argos.

### Dawo da kuɗaɗe daga jumlolin dawowa da wallet

1. Ku buɗe Argos, sannan ku zaɓi **Ina da jumlolin dawowa da wallet na kalmomi 24**. Ba a buƙatar fayil ɗin wallet don dawo da kuɗaɗe daga jumlolin dawowa da wallet.
2. Ku liƙa jumlolin, sannan ku danna **Tabbatar da jumlolin dawowa da wallet**. Idan ya ce jumlolin dawowar suna da inganci, ku ci gaba.
3. Ku shigar da **tsayin tubalin ranar haihuwa**, ko mafi kusancin ƙiyasin lokacin da aka ƙirƙiri wallet ɗin. Zaɓin tsayi da ya gabata yana ɗaukar lokaci mai tsawo, amma ya fi aminci fiye da ƙiyasin tsayi da ya yi nisa.
4. A ƙarƙashin sarrafawar uwar garken, ku yi amfani da saitin uwar garken na yanzu, ko ku shigar da URLs na lightwalletd. Ana gwada URLs da aka raba da waƙafi bisa jerinsu. Misalan jama'a:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Ku liƙa Unified Address ɗin da za a aika kuɗaɗe zuwa gare shi.
6. Ku danna **fara bincike**. Wannan na iya ɗaukar mintuna ko kwanaki bisa ga tsayin ranar haihuwa. Kuna iya fita ku sake buɗe wannan wurin aiki; binciken zai ci gaba.
7. Bayan binciken ya ƙare, ku duba ma'aunan kuɗaɗe, ƙiyasin kuɗin sarrafa mu'amalar, da adireshin da za a aika kuɗaɗe zuwa gare shi, sannan ku danna **yi sweep**.

Aika sweep ba za a iya warwarewa ba. Ku riƙe ainihin fayil ɗin wallet har sai an yi sweep ga duk pool ɗin da ya dace, kuma wallet ɗin da za a aika kuɗaɗe zuwa gare shi ya nuna kuɗaɗen da ake tsammani. Bayan an gama dawo da kuɗaɗe, ku daina amfani da tsofaffin bayanan sirri maimakon ci gaba da amfani da su don sabbin ayyuka.

### Fayilolin wallet da makullan kaɗai

A allon maraba, **Ina da fayil ɗin wallet** ya shafi fayil na Zecwallet Lite, zcashd `wallet.dat`, ko makullan kashe kudi na Sapling faɗaɗa kaɗai. Ba za a iya sake yin sweep da makullan kashe kudi na Sprout kaɗai ba (duba bayanan [Sprout](#sprout-notes)).

Argos yana karanta fayilolin wallet ba tare da gyara su ba. Idan an ɓoye wallet ɗin, ku shigar da kalmar sirri idan an tambaye ku; ana amfani da ita a ƙwaƙwalwar kwamfuta kuma ba a rubuta ta a faifai. Ku duba adadin makullan bayyane ga jama'a, na Sapling, da na Sprout kafin ku fara bincike.

Ba a karɓar viewing key don sweep saboda ba za su iya ba da izinin kashe kuɗi ba.

### Bayanan Sprout

Argos 1.x na iya bincika kuɗaɗen Sprout da yin sweep da su zuwa Sapling. NU7 yana hana mu'amalar kudi ta sigar 4, wadda ita ce hanya kaɗai da za a iya kashe kuɗaɗen Sprout, saboda haka [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) ya cire bincike da kashe kuɗaɗen Sprout. Shigo da wallet har yanzu yana gano bayanan Sprout kuma yana bayyana ƙuntatawar yayin da yake dawo da makullan da ake tallafawa.

Idan kuna riƙe da kuɗaɗen Sprout, ku kiyaye `wallet.dat`, maballin kashe kudi na Sprout da duk wani wurin binciken da zai iya kashe kuɗaɗe wanda tsohon Argos ya rubuta. ZIP 2003 ba ya ƙona kuɗaɗen Sprout kuma yana barin yiwuwar wata hanyar dawo da kuɗaɗe a nan gaba, ko da yake babu wadda aka tsara a yanzu.

## Kuɗaɗen da aka dawo dasu da pool na Ironwood

Tun lokacin da aka kunna sabuntawar Ironwood (NU6.3) a ranar 28 ga Yuli, 2026, ana iya kashe kuɗi ne kawai daga pool na Orchard. Ba za a iya shigar da sabon ƙima cikinsa ba, kuma ƙimar da ke cikinsa tana fita ta tsarin daidaita kudin shiga da fita zuwa Ironwood.

Idan kuɗaɗen da kuka dawo dasu suna cikin Orchard, ku matsar da su zuwa Ironwood ta amfani da **tsarin ƙaura da aka gina a cikin wallet na yanzu**. Orchard ana iya fitar da kuɗi daga cikinsa kawai tun bayan NU6.3.

Zkool 6.37.0 shi ne na yanzu tun daga 12 ga Nuwamba, 2026, kuma yana tallafa wa Ironwood. Ku yi amfani da sigar 6.35.0 ko wadda ta fi sabuwa: tsofaffin sigogi ba su san tsayin tubalin bayanai na kunna NU7 a Mainnet ba (tubalin bayanai na 3,543,405), don haka suna gina mu'amalar kudi bisa ƙa'idodin kafin NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Tsarin ƙaurarsa yana mai da hankali kan sirri, amma ba daidai yake da tabbatar da bin ƙa'idar ZIP 318 ba. Wasu wallet na yanzu na iya amfani da tsarin ƙaura a matakai irin na ZIP 318. Ku bi allon ƙaura da bayanan sakin sigar wallet ɗin da aka girka, maimakon ƙirƙirar adadin kuɗi ko jadawalin da ba a bayar ba.

Ƙaura a matakai na iya buƙatar mu'amalar kudi da dama, don haka jimillar kudin sarrafa mu'amalar na iya fin ta canja wurin kuɗi sau ɗaya.

> **Ana iya ganin adadin kuɗin ƙaura ga jama'a.** Idan ƙima ta ratsa tsarin daidaita kudin shiga da fita, ana iya ganin adadin da tsayin tubalin bayanai a kan chain duk da cewa mai aikawa da mai karɓa suna da kariya ta sirri. Ku yi amfani da tsarin ƙaura na sirri ko na matakai da aka gina a cikin wallet idan sirri yana da muhimmanci, kuma ku yi amfani da sirrin matakin hanyar sadarwa kamar Tor ko wani amintaccen tsarin kare sirri idan ya dace. Sirrin hanyar sadarwa na iya ɓoye alaƙar IP ɗinku; ba ya ɓoye adadin kuɗin da aka nuna ga jama'a a lokacin ketarewar.

## Cikakken dawo da kuɗi da ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) wani aikin dawo da kuɗi na Zingo Labs **da ake ci gaba da yi** ne, wanda a halin yanzu ya fi mayar da hankali kan fayilolin wallet na Zecwallet Lite da ƙaura tsakanin tsarin wallet. A halin yanzu, README ɗinsa yana umartar masu neman dawo da kuɗi da su yi amfani da zaɓin fitarwa na **Zingolib** yayin da ake ci gaba da haɓaka cikakken tallafin ZeWIF.

Ku ɗauke shi a matsayin kayan aiki na ci gaba ko na yanayi na musamman, maimakon hanyar dawo da kuɗi ta farko. Ga jumlolin dawowa da wallet na Zecwallet Lite na yau da kullum, fayilolin wallet, zcashd `wallet.dat`, da maballan kashe kudi masu zaman kansu da ake tallafawa, ku fara gwada Argos. Ku tabbatar da duk abin da aka dawo da shi ta ZExCavator a cikin wallet da ake kulawa da shi kafin ku dogara da shi.

## Dawo da kuɗi ta ƙwararru idan ba ku da jumlolin dawowa

Idan jumlolin dawowa ko maballi sun ɓace, ba za a iya fara mayarwa da kanku ba. Wasu mutane a irin wannan yanayi suna amfani da kamfanin dawo da kuɗi na ƙwararru don kalmomin sirri da aka manta, matsalar kayan aiki, ko fayafai da ba za a iya karantawa ba.

Wannan hanyar ba ɗaya take da dawo da kuɗi da jumlolin dawowa da kuke da su ba. Kada ku ba duk wanda ya ce zai “dawo muku da kuɗi” jumlolin dawowa masu aiki. Wannan nau'in damfara ya zama ruwan dare.

[Unciphered](https://unciphered.com) wani kamfani ne da ke yin wannan aiki da ma'aikatansa, kuma an yi rubuce-rubuce game da shi a wurare kamar Wired. Kamfani ne na dawo da kuɗaɗen crypto iri-iri, ba kayan aiki na musamman ga Zcash ba, kuma yana karɓar kuɗin aikin. ZecHub ba ya amincewa da kowane kamfanin dawo da kuɗi. Idan kuka zaɓi wannan hanya, ku tabbatar da sunan yankin hukuma da kanku, kuma ku ɗauka cewa duk wanda ya fara aiko muku da saƙon sirri mai zaman kansa damfara ne.

Idan har yanzu kuna da jumlolin dawowa ko maballin kashe kudi masu aiki, ku fara da hanyar dawo da kuɗi da kanku, kamar Zkool ko Argos, a kan na'urar ku.

## Ba a ƙara kula da YWallet

An daɗe ana ba da shawarar YWallet a matsayin kayan aikin dawo da kuɗi a wannan shafi, kuma jagorori da dama na da suna ci gaba da ambatonsa.

Mai habbaka manhajarsa yanzu ya bayyana cewa YWallet ba ya ƙara tallafa wa Zcash tun bayan sabuntawar Ironwood, kuma yana jagorantar masu amfani da Zcash zuwa **Zkool**, magajinsa da ake ci gaba da kula da shi. Ku adana tsoffin kayan jumlolin dawowa/maballi na YWallet, amma kada ku fara sabon ƙaura na Zcash a cikin YWallet.

Idan kun riga kuna da kayan dawo da kuɗi na Zcash daga YWallet, ku mayar da su a cikin Zkool ta hanyar jumlolin dawowa/maballi da ake tallafawa da aka bayyana a sama.

## Shafuka masu alaƙa

- [Wallets](/using-zcash/wallets) - wallet ɗin da ake kula da su da shirye-shiryensu na Ironwood, ciki har da Argos
- [Ironwood](/zcash-tech/ironwood) - abin da sabuntawar ta sauya da dalilin ƙaurar kuɗi
- [Memos](/using-zcash/memos) - yadda sakonnin sirri masu rufaffen bayanai ke aiki
- [Viewing Keys](/zcash-tech/viewing-keys) - damar karantawa kawai ba tare da ikon kashe kuɗi ba
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - wuraren haɗin lightwalletd na jama'a da Argos za su iya amfani da su
- [Argos jagorar mai amfani](https://argos.sovright.com/guide.html) - cikakken bayani daga hukuma daga Sovright
- [Naomi Brockwell kan kayan aikin dawo da kuɗi](https://x.com/naomibrockwell/status/2079146521405333526) - bayanin yadda ake amfani da Argos da bayani kan dawo da kuɗi ta ƙwararru
