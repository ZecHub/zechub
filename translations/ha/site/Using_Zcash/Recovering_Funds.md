<a href="https://github.com/Zechub/zechub/edit/main/site/Using_Zcash/Recovering_Funds.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zcash Maido da Kuɗi daga Wallet

**Me ya sa za ku adana kayan dawo da wallet?**

Jumlar seed, maballan kashe kudi, viewing keys, da fayilolin wallet ba sa maye gurbin juna. Jumlolin dawowa da wallet na iya samar da maballan wallet da yawa, amma ba sa maye gurbin kowane tsohon maballi ko fayil ɗin wallet. Viewing key na iya bayyana ayyukan da ke cikin Mai kariya ta sirri, amma ba zai iya ba da izinin kashe kuɗi ba.

Dawo da kuɗi ya dogara ne da samun ikon kashe kuɗi da ya dace da kuma hanyar da ake tallafawa a halin yanzu ga pool ɗin da ke riƙe da kuɗin. Ku adana kayan dawo da wallet a sirrance, kuma kada ku taɓa raba jumlolin dawo da wallet, maballan kashe kuɗi, ko fayilolin wallet da wanda ba ku amince da shi ba.

# Tsaro da Nauyi

Yana da matuƙar muhimmanci masu amfani su fahimci haɗurran da ke tattare da amfani da maballan sirri, kuma su kare waɗannan maballan daga shiga ba tare da izini ba. Tsaron kuɗi ya dogara da alhakin mai amfani na kiyaye maballan sirrinsa.

## Kuɗin da ke cikin tsofaffin pools masu kariya ta sirri: Sprout, Sapling da Orchard

Ana iya buƙatar ƙaura da tsohon ZEC Mai kariya ta sirri [shielded] a matsayin wani ɓangare na dawo da kuɗi. Hanyar ta danganta da pool mai kariya ta sirri [shielded pool] da ke riƙe da kuɗin a yanzu.

> **NU7 ya fara aiki a Mainnet a ranar 6 ga Nuwamba, 2026 (UTC), a tubalin bayanai na 3,543,405.** Yana hana mu'amalar kudi ta sigar 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), kuma ana iya kashe kuɗin Sprout ne kawai a mu'amalar kudi ta sigar 4, don haka hanyar ƙaura daga tsohon pool na Sprout ba ta aiki yanzu.
>
> **Sprout yanzu ya makale har abada.** Kayan aikin software da ake da su ba za su iya ƙara matsar da kuɗin Sprout zuwa Sapling, adireshoshin bayyane ga jama'a, ko wani wurin da za a aika su ba. ZIP 2003 ba ya ƙona kuɗin Sprout, kuma yana barin yiwuwar wata hanyar dawo da su a nan gaba, amma babu wata da aka tsara a halin yanzu. Idan kuna riƙe da maballan Sprout, ku adana su lafiya.

## Amsa a shafi guda

| Kuɗin ku na cikin | Hanyar ƙaura | Abin da za ku yi |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Idan kuna da `wallet.dat` ko maballin kashe kuɗi na Sprout shi kaɗai, fara gwada hanyar dawo da kuɗi ta Argos ta yanzu. Idan Argos bai dace ba, ku yi amfani da hanyar tsohon sidecar da ke cikin cikakken jagorar aiki. Dole ne Sprout ya fara shiga Sapling, sannan a matsar da shi zuwa Ironwood. Tun bayan fara aikin NU7 (tubalin bayanai na 3,543,405), ba za a iya matsar da kuɗin Sprout a Mainnet ba; duba bayanin da ke sama. |
| **Sapling** | **Sapling → Ironwood** | Ba a buƙatar yanayin dawo da kuɗi na Sprout. Ku yi amfani da wallet na yanzu da zai iya dawo da takamaiman asusunku na Sapling ko kashe kuɗi daga gare shi, kuma ya samar da mu'amalar kudi ta Ironwood. Samun tallafin Ironwood kaɗai ba ya tabbatar da tallafin dawo da tsohon Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard hanya ce ta fita kawai. Ku yi amfani da tsarin ƙaura na Orchard-zuwa-Ironwood da aka gina cikin wallet na yanzu mai jituwa. Duba [Kuɗin da aka dawo da su da pool na Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Matakan yanke shawara ta tambayoyi biyar

1. **Shin Sprout ne?** Jumlar dawo da wallet ita kaɗai tana nuni da hanyar dawo da kuɗi ta zamanin Sapling/Orchard na baya, ba Sprout ba. Adireshin `zc...`, ko wallet da aka dawo da shi da ke nuna ragowar kuɗi na Sprout, yana nuni da Sprout.
2. **Wane kayan dawo da wallet kuke da shi?** Ku nemi `wallet.dat`, tsohuwar kwamfuta ko datadir, madadin `z_exportwallet`, ko maballin kashe kuɗi na Sprout da aka fitar. Adireshin `zc...` shi kaɗai bai isa ba.
3. **Argos ko tsohon sidecar?** Idan kuna da `wallet.dat` ko maballin kashe kuɗi na Sprout shi kaɗai, kuma kuna son fitar da kuɗin kawai, fara gwada [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Ku yi amfani da hanyar tsohon sidecar da ke cikin cikakken jagorar aiki idan Argos ba zai iya sarrafa kayan ba, ko kuma idan kuna son sarrafa cikakken tsarin dawo da kuɗin da kanku.
4. **Kuna da datadir na zcashd da aka daidaita kuma ba a rage shi ba?** Wannan ya shafi hanyar tsohon sidecar ne kawai. Ku kwafi bayanan node ɗin da ake da su bayan an kashe shi yadda ya kamata kawai; in ba haka ba, jagorar aiki ta bayyana zaɓuɓɓukan amfani da snapshot ko farawa daga tushe.
5. **A ina kuɗin za su ƙare?** **Ironwood.** Sprout yana bi ta Sapling da farko domin babu wata mu'amalar kudi guda ɗaya kai tsaye daga Sprout zuwa Ironwood. Kada ku tsaya a Sapling.

### Cikakken Jagorar Aikin Ƙaura tsakanin Pools na ZEC

Don cikakken jagorar ƙaura, tare da hanyoyin dawo da kuɗi dalla-dalla, umarni, kuɗin sarrafa mu'amalar, buƙatun na'urori, la'akari da sirrin kudi, warware matsaloli, da bayanan tushe, ku karanta cikakkiyar jagorar.

**Siga ta 1.1 · An sabunta ta a ranar 18 ga Satumba, 2026**

[Karanta cikakkiyar Jagorar Aikin Ƙaura tsakanin Pools na ZEC a cikin ZecHub](/research/zec-pool-migration/view)

> **Kafin ku fara:** da farko ku tabbatar **da abin da kuke dawo da shi da kuma kayan dawo da wallet ɗin da har yanzu kuke da su**. Jumlar dawo da wallet ta yanzu ko maballin kashe kuɗi da ba na Sprout ba wanda ake tallafawa na iya buƙatar dawo da wallet yadda aka saba kawai. Tsoffin kayan dawo da wallet — kamar jumlar dawo da wallet ta Zecwallet Lite, tsohon `wallet.dat`, ko maballin kashe kuɗi na Sapling ko Sprout shi kaɗai — na iya buƙatar wata hanya ta musamman.
>
> Idan kuna tsammanin kuɗin suna cikin **Sprout**, ku tabbatar har yanzu kuna da ikon kashe kuɗin kafin ku ba da lokaci wajen dawo da su. Adireshin `zc...` ko kayan duba kuɗi kaɗai ba su isa a matsar da kuɗin ba.
>
> **YWallet ba ya ƙara tallafa wa Zcash bayan Ironwood.** Ku yi amfani da **Zkool** don dawo da kuɗin da ba na Sprout ba daga jumlolin dawo da wallet da maballan da ake tallafawa. Ku yi amfani da **Argos** don dawo da kuɗin Zecwallet Lite, tsoffin fayilolin wallet, da maballan kashe kuɗi na Sapling/Sprout su kaɗai. Game da Sprout, Argos ce hanyar farko da za a gwada; cikakken jagorar aiki ta ƙunshi madadin tsohon sidecar.
>
> Ku yi amfani da teburin da ke ƙasa bisa ga **ainihin abin da kuke da shi**, ba bisa ga kayan dawo da kuɗin da kuke tuna amfani da su ba.

| Abin da kuke da shi | Ku fara nan |
| --- | --- |
| Jumlar dawo da wallet ko maballin kashe kuɗi na **ba-Sprout ba** wanda ake tallafawa, daga wallet na yanzu ko wanda aka kula da shi kwanan nan, har da tsoffin kayan YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Viewing key kawai** | Zkool na iya shigo da viewing keys da ake tallafawa don karantawa kawai, amma viewing key ba zai iya ba da izinin kashe kuɗin dawo da su ba. Ku nemo jumlar dawo da wallet ko maballin kashe kuɗi da ya dace. |
| Jumlar dawo da wallet ta **Zecwallet Lite** mai kalmomi 24 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite ko zcashd `wallet.dat`, ko maballin kashe kuɗi na Sapling / Sprout shi kaɗai | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Tun daga ranar 18 ga Satumba, 2026, v1.3.0 ce sigar yanzu kuma ita ce aka fi so; ku yi amfani da v1.2.0 ko wata sigar da ta fi sabuwa don dawo da `wallet.dat` da Sprout. |
| Kayan Sprout da Argos ba zai iya sarrafawa ba, ko dawo da kuɗi da kuke son sarrafa tsoffin sassan sa da kanku | Ku yi amfani da hanyar tsohon sidecar da ke cikin [cikakken jagorar aiki](/research/zec-pool-migration/view). |
| Ba ku da jumlar dawo da wallet ko maballin kashe kuɗi mai aiki, amma kuna da na'ura a kulle, kalmar sirri da kuka manta, ko faifan ajiya da ya lalace | [Dawo da kuɗi ta ƙwararru](#professional-recovery-when-you-do-not-have-the-seed). Kada ku taɓa aika jumlar dawo da wallet ko maballin kashe kuɗi mai aiki ga wanda ya tuntube ku ba tare da kun nema ba. |

## Dawo da Kuɗi da Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) ita ce magajin Zcash da ake kula da ita, ta maye gurbin YWallet daga mai habbaka manhaja ɗaya. Tana tallafa wa dawo da kuɗin bayyane ga jama'a da na zamani masu kariya ta sirri, har da maballan Sapling na tsofaffi, amma **ba ta tallafa wa Sprout ba**.

An rufe yanayi biyu a nan:

1. **Dawo da asusu** daga jumlar dawo da wallet, maballin sirri, ko viewing key
2. **Kwashe kuɗi** daga wallet da ya taɓa tallafa wa adireshoshin bayyane ga jama'a kawai

### 1) Dawo da Asusu

1. Sanya Zkool daga shafin [saki](https://github.com/hhanh00/zkool2/releases), sannan ku buɗe shi
2. A shafin **Mai Kula da Asusu** (babban shafi), taɓa maballin **+** don zuwa allon **Sabon Asusu**
3. Shigar da **Sunan Asusu** don gane wannan asusun
4. Kunna **A dawo da Asusu?**. Wannan zai nuna filayen maballi da tsayin tubalin farko
5. Manna maballinku a **Maballi (Jumlar Seed, Maballin Sirri, ko Viewing Key)**. Zkool na karɓar jumlolin dawo da wallet, maballan sirri na Sapling, maballan faɗaɗɗu na bayyane ga jama'a, da viewing keys da ake tallafawa. Viewing key na karantawa kawai ne kuma ba zai iya ba da izinin kashe kuɗi ba.
6. Shigar da **Tsayin Tubalin Farko** na tsohon asusu. Zkool ba ya bincika tubalan bayanai da suka gabaci wannan tsayin, don haka idan ba ku da tabbas ku zaɓi tsayi da ya gabaci farkon ayyukan wallet. Idan an saita tsayin tubalin farko ya yi nisa, a iya ganin kamar mu'amalar kudi na gaske sun ɓace.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Ajiye asusun, sannan ku daidaita shi

### Dawo da jumlar seed daga wani wallet

Idan jumlar seed ɗin ta fito daga wallet da ke bin ZIP 316 — har da ZODL (wanda a da ake kira Zashi), Zingo, ko zcashd — kunna **Zaɓuɓɓukan Ci Gaba** sannan kunna **Yi amfani da Adireshin Canji na Ciki** kafin ajiyewa.

ZIP 316 na amfani da adireshin ciki na daban don canji. Idan aka dawo da ɗaya daga cikin waɗannan asusu ba tare da **Yi amfani da Adireshin Canji na Ciki** ba, ana iya ganin kamar ragowar kuɗin da aka mayar sun ɓace duk da cewa kuɗin suna nan.

Akwai wasu filayen biyu a ƙarƙashin **Zaɓuɓɓukan Ci Gaba**:

- **Ƙarin Passphrase (na zaɓi)**, idan wallet ɗin asali ya yi amfani da ɗaya kawai
- **Fihirisar Asusu**, idan wallet ɗin asali yana da asusu da dama a jumlar seed ɗaya. Kuɗin na iya kasancewa ƙarƙashin wata fihirisa

> **Waɗannan biyun ba sa bayyana sai an shigar da ingantacciyar jumlar dawo da wallet a filin Maballi.** Idan filin babu komai, ko kuma yana ɗauke da maballin sirri ko viewing key, Zkool yana nuna **Yi amfani da Adireshin Canji na Ciki** da **H/W Ledger** kawai. Ku fara manna jumlar seed, sannan ku buɗe Zaɓuɓɓukan Ci Gaba.

### 2) Kwashe Kuɗi daga Wallet Mai Adireshoshin Bayyane ga Jama'a Kawai

Idan tsohon wallet ko asusun yana riƙe da **ZEC bayyane ga jama'a kawai**, ku fara dawo da asusun, ku nemo duk adireshoshin bayyane ga jama'a da aka taɓa amfani da su, sannan ku matsar da kuɗin zuwa wurin karɓa na yanzu mai kariya ta sirri wanda kuke sarrafawa. Kada ku ɗauka cewa alamar kasuwanci ta tsohon wallet tana nufin ana amfani da shi ne don bayyane ga jama'a kawai; wasu kayayyaki sun ƙara tallafin kariya ta sirri a sigogi na baya.

1. Dawo da asusun ta bin matakan da ke sama
2. Buɗe asusun, sannan ku je shafin **Karɓi Kuɗi**
3. Taɓa gilashin ƙara girma a saman mashigin (**Nemo sauran adireshoshin bayyane ga jama'a**). Wallets da ke sauya adireshoshin karɓar kuɗi, kamar Ledger da Exodus, suna samar da adireshoshin bayyane ga jama'a da yawa daga jumlar seed ɗaya, kuma wannan yana nemo waɗanda ke riƙe da kuɗi
4. **Sake saita asusun sannan ku daidaita shi.** Sabbin adireshoshin da aka gano za su nuna ragowar kuɗinsu ne kawai a bincike na gaba, don haka idan aka tsallake wannan matakin zai yi kamar kwashe kuɗin bai gano komai ba
5. Je shafin **Aika**. Kusa da ragowar kuɗin za ku ga maballan gumaka uku. Ba su da rubutattun sunaye, don haka ku nuna linzamin kwamfuta a kansu ko ku riƙe su na ɗan lokaci don ganin sunayensu:
   - **Kare Ɗaya** (garkuwa mai zane a waje) yana matsar da adireshin bayyane ga jama'a ɗaya a lokaci guda
   - **Kare Duka** (garkuwa cike) yana matsar da komai daga dukkan adireshoshin bayyane ga jama'a lokaci guda
   - **Cire Kariya Daga Duka** (makullin da aka buɗe) yana matsar da kuɗi zuwa akasin haka, cikin adireshin bayyane ga jama'a

> **Kare Ɗaya shi ne zaɓin da ya fi kiyaye sirrin kudi.** Kare adireshoshi da yawa a mu'amalar kudi ɗaya yana bayyana wa jama'a cewa mutum ɗaya ne ke da su. Zkool yana gargaɗi game da wannan kafin gudanar da Kare Duka.

6. Bincika mu'amalar kudi, sannan ku aika ta

Cire Kariya Daga Duka yana da amfani idan kuna cire kuɗi zuwa dandali na cinikin kudaden dijital da ke karɓar adireshoshin bayyane ga jama'a kawai. Maballan kariyar kuɗi suna bayyana ne kawai idan asusun yana da adireshin da ke cikin pool mai kariya ta sirri, sannan Cire Kariya Daga Duka yana bayyana ne kawai idan yana da adireshin bayyane ga jama'a.

## Zecwallet Lite da dawo da tsohon wallet da Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) ba a ƙara kula da shi, kuma an adana ma'ajiyar lambar sa a matsayin tsoho. Tsarin samar da maballan seed ɗinsa ya bambanta da na wallet na yanzu, don haka shigo da jumla ɗaya cikin wallet na zamani na iya kasa gano kuɗin da ke riƙe a ƙarin adireshoshin da Zecwallet Lite ya samar. [Argos](https://argos.sovright.com), daga Sovright, yanayin aiki na kwamfutar tebur ne don dawo da kuɗi, wanda aka gina domin wannan da sauran yanayin dawo da tsoffin kuɗi.

Argos na karanta seed na Zecwallet Lite da fayilolin wallet, zcashd `wallet.dat`, maballan kashe kuɗi faɗaɗɗu na Sapling su kaɗai, da kayan kashe kuɗi na Sprout. Game da Sprout, jumlar seed ta Zecwallet Lite ita kaɗai ba ta isa ba domin an samar da waɗannan maballan daban. Argos kayan aikin dawo da kuɗi ne, ba wallet na yau da kullum ba: ku bincika kayan asali a na'urarku, ku yi bincike, sannan ku kwashe kuɗi zuwa wallet da ake kula da shi wanda kuke sarrafawa.

Least Authority ta [tantance](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) kayan aikin. Dawo da kuɗi kyauta ne. Ana iya ba da gudummawa ta zaɓi ga Sovright yayin kwashe kuɗi.

> **Kada ku taɓa shigar da jumlar dawo da wallet a shafin yanar gizo.** Shafin Argos don saukewa da [jagorar mai amfani](https://argos.sovright.com/guide.html) ne kawai. Maballan suna nan a cikin manhajar kwamfutar tebur mai sa hannun dijital. Ana tantance ingancin jumlar a na'urarku bisa ga checksum na BIP-39. Ana share filin seed da zarar bincike ya fara. Duk wanda ya aiko muku da saƙo yana neman wannan jumla “don taimaka muku dawo da kuɗinku” ɗan damfara ne.

### Kafin ku buɗe Argos

1. Sauke manhajar kwamfutar tebur daga shafin [na hukuma na Argos](https://argos.sovright.com) ko shafin sakin [GitHub](https://github.com/sovright/argos/releases). Ku tabbatar da checksum ko tabbacin dijital idan an wallafa su.
2. Ku yi amfani da sakin Argos na yanzu. Tun daga ranar 18 ga Satumba, 2026, **v1.3.0** ce ta yanzu kuma ita ce aka fi so. Ku yi amfani da **v1.2.0 ko wata sigar da ta fi sabuwa don dawo da kuɗin `wallet.dat` da Sprout**. Sigogin da suka girmi 1.1.0 har yanzu suna iya yin bincike, amma suna samar da kwashe kuɗi bisa ƙa'idojin kafin-Ironwood da hanyar sadarwar ta ƙi; ku sabunta, sannan ku sake gwadawa.
3. Ku yi aiki a kan na'urar da kuka amince da ita. An fi so a rufe duk bayanan faifan ajiya da rufaffen bayanai. Kada ku raba allonku yayin da ake ganin jumlar seed, passphrase, ko maballin kashe kuɗi.
4. Ku tanadi Unified Address na wurin da za ku aika kuɗin, daga wallet da ake kula da shi wanda kuke sarrafawa, kamar [ZODL](https://zodl.com/). Ku tabbatar da adireshin a cikin wallet ɗin kafin manna shi a Argos.

### Dawo da seed

1. Buɗe Argos, sannan ku zaɓi **Ina da jumlar dawo da wallet mai kalmomi 24**. Dawo da seed baya buƙatar fayil ɗin wallet.
2. Manna jumlar, sannan ku danna **Tabbatar da seed**. Idan aka ce seed ɗin ingantacce ne, ku ci gaba.
3. Shigar da **tsayin tubalin bayanai na ranar haihuwa**, ko mafi kusancin kiyasin lokacin da aka ƙirƙiri wallet ɗin. Zaɓin tsayi da ya riga ya faru yana ɗaukar lokaci fiye da tsammani, amma ya fi aminci.
4. A ƙarƙashin sarrafa uwar garke, ku yi amfani da tsarin uwar garken yanzu, ko ku shigar da URLs na lightwalletd. Ana gwada URLs da aka raba da waƙafi bisa jerinsu. Ga wasu misalan jama'a:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Manna Unified Address na wurin da za ku aika kuɗin.
6. Danna **fara bincike**. Wannan na iya ɗaukar mintuna ko kwanaki, gwargwadon tsayin tubalin ranar haihuwa. Za ku iya fita, sannan ku sake buɗe wannan yanayin aikin; binciken zai ci gaba.
7. Idan binciken ya ƙare, duba ragowar kuɗi, kiyasin kuɗin sarrafa mu'amalar, da adireshin wurin da za a aika kuɗin, sannan ku danna **kwashe kuɗi**.

Aika mu'amalar kudi ba abin juyawa ba ne. Ku adana ainihin fayil ɗin wallet har sai an kwashe kuɗi daga kowane pool da ya dace, kuma wallet ɗin wurin da aka aika su ya nuna adadin da ake tsammani. Da zarar dawo da kuɗi ya kammala, ku daina amfani da tsoffin sirruka maimakon ci gaba da amfani da su wajen sabbin ayyuka.

### Fayilolin wallet da maballan su kaɗai

A allon maraba, zaɓin **Ina da fayil ɗin wallet** ya ƙunshi fayil ɗin Zecwallet Lite, zcashd `wallet.dat`, ko maballan kashe kuɗi faɗaɗɗu na Sapling su kaɗai. Dawo da kuɗi daga maballan kashe kuɗi na Sprout su kaɗai ana yin sa ta hanyar dawo da kuɗi/CLI na Argos mai suna Sprout.

Argos na karanta fayilolin wallet ba tare da gyara su ba. Idan an ɓoye wallet da sirri, ku shigar da passphrase idan aka tambaye ku; ana amfani da shi a ƙwaƙwalwar na'ura, ba a rubuta shi a faifan ajiya ba. Ku duba adadin maballan bayyane ga jama'a, na Sapling, da na Sprout kafin ku fara bincike.

Ba a karɓar viewing keys don kwashe kuɗi domin ba za su iya ba da izinin kashe kuɗi ba.

### Bayanan Sprout

Jumlar seed ta Zecwallet Lite ba ta samar da maballan Sprout. An samar da waɗannan maballan daban. Ku dawo da Sprout daga zcashd `wallet.dat`, ko daga maballin kashe kuɗi shi kaɗai a cikin CLI.

Idan fayil ɗin ya riga ya ƙunshi bayanan note da za a iya kashewa da cached witness, Argos na iya bayar da **Kwashe kuɗin Sprout** ba tare da binciken chain ba. In ba haka ba, yana iya gudanar da cikakken binciken tubalan da za a iya ci gaba da shi a kan hanyar sadarwar P2P. Wannan bincike yana da girma kuma yana ɗaukar lokaci. Bayanai na checkpoint da yake rubutawa suna ba da damar kashe kuɗi, don haka ku kare su kamar ainihin wallet.

Kuɗin Sprout na iya shiga Sapling ne kawai. Bayan an tabbatar da kuɗin Sapling kuma za a iya kashe su, ku matsar da su zuwa **Ironwood** da wallet na yanzu da ke tallafa wa asusun Sapling da aka dawo da shi. Kada ku tsaya a Sapling.

## Kuɗin da aka dawo da su da pool na Ironwood

Tun bayan fara sabuntawar Ironwood (NU6.3) a ranar 28 ga Yuli, 2026, pool na Orchard na karɓar kashe kuɗi kawai. Ba za a iya shigar da sabon kuɗi cikinsa ba, kuma kuɗin da ke cikinsa suna fita ta tsarin daidaita kudin shiga da fita zuwa Ironwood.

Idan kuɗin da kuka dawo da su suna cikin Orchard, ku matsar da su zuwa Ironwood ta amfani da **tsarin ƙaura da aka gina cikin wallet na yanzu**. Orchard hanya ce ta fita kawai bayan NU6.3.

Zkool 6.37.0 ita ce ta yanzu tun daga ranar 12 ga Nuwamba, 2026, kuma tana tallafa wa Ironwood. Ku yi amfani da 6.35.0 ko wata sigar da ta fi sabuwa: tsofaffin sigogi ba su san tsayin tubalin da NU7 ya fara aiki da shi a Mainnet ba (tubalin bayanai na 3,543,405), don haka suna gina mu'amalar kudi bisa ƙa'idojin kafin-NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Tsarin ƙaurarsa yana mai da hankali kan sirrin kudi, amma ba daidai yake da tabbatar da bin ƙa'idar ZIP 318 ba. Wasu wallet na yanzu na iya amfani da ƙaura a matakai bisa tsarin ZIP 318. Ku bi allon ƙaura na wallet ɗin da kuka girka da bayanan sakin sa na yanzu, maimakon ƙirƙirar adadi ko jadawali da hannu.

Ƙaura a matakai na iya amfani da mu'amalar kudi da dama, don haka jimillar kuɗin sarrafa mu'amalar na iya fi na turawa guda ɗaya.

> **Adadin kuɗin da aka ƙaura a bayyane yake.** Idan kuɗi ya bi ta tsarin daidaita kudin shiga da fita, ana iya ganin adadin da tsayin tubalin bayanai a kan chain, ko da yake mai aikawa da mai karɓa suna nan cikin kariyar sirri. Ku yi amfani da tsarin ƙaura na sirri/a matakai da ke cikin wallet idan sirrin kudi yana da muhimmanci, sannan ku yi amfani da sirrin kudi a matakin hanyar sadarwa, kamar Tor ko wani amintaccen tsarin kare sirri idan ya dace. Sirrin kudi a matakin hanyar sadarwa na iya ɓoye alaƙar da ke tsakanin adireshin IP ɗinku, amma ba ya ɓoye adadin kuɗin da ya bayyana a lokacin wucewar.

## Dawo da Kuɗi Mai Zurfi da ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) wani aikin dawo da Zingo Labs ne da **ake ci gaba da yi** a halin yanzu, wanda ya fi mayar da hankali kan fayilolin wallet na Zecwallet Lite da ƙaura tsakanin tsarin wallet. A halin yanzu, README ɗinsa yana jagorantar masu dawo da kuɗi zuwa zaɓin fitarwa na **Zingolib** yayin da ake ci gaba da haɓaka cikakken tallafin ZeWIF.

Ku ɗauke shi a matsayin kayan aiki na ci gaba ko yanayi na musamman, maimakon hanyar dawo da kuɗi ta farko. Game da jumlolin dawo da wallet na Zecwallet Lite na yau da kullum, fayilolin wallet, zcashd `wallet.dat`, da maballan kashe kuɗi su kaɗai da ake tallafawa, ku fara gwada Argos. Ku tabbatar da duk abin da aka dawo da shi ta ZExCavator a cikin wallet da ake kula da shi kafin ku dogara da shi.

## Dawo da kuɗi ta ƙwararru idan ba ku da jumlar seed

Idan jumlar seed ko maballin ya ɓace, ba za a iya fara dawo da wallet da kanku ba. Wasu mutanen da ke wannan hali suna amfani da kamfanin dawo da kuɗi na ƙwararru don kalmomin sirri da aka manta, matsalar na'ura, ko faifan ajiya da ba a iya karantawa.

Wannan hanyar ba daidai take da dawo da jumlar seed da kuke da ita ba. Kada ku ba wa duk wanda ya ce zai “dawo muku da kuɗi” jumlar seed mai aiki. Irin damfarar da ke ƙarƙashin wannan sabis ta zama ruwan dare.

[Unciphered](https://unciphered.com) wani kamfani ne da ke gudanar da wannan aiki da kansa, kuma an yi rubutu a kansa a wurare kamar Wired. Babban sabis ne na dawo da kuɗin crypto, ba kayan aiki na musamman ga Zcash ba, kuma yana cajin wannan aiki. ZecHub ba ya goyon bayan kowane kamfanin dawo da kuɗi. Idan kun zaɓi wannan hanya, ku tabbatar da sunan yankin shafin hukuma da kanku, kuma ku ɗauka duk wanda ya fara aiko muku da saƙon sirri ɗan damfara ne.

Idan har yanzu kuna da jumlar seed ko maballin kashe kuɗi mai aiki, ku fara da hanyar dawo da kuɗi da kuke sarrafawa da kanku, kamar Zkool ko Argos, a kan na'urarku.

## Ba a ƙara kula da YWallet

YWallet ya daɗe yana zama kayan dawo da kuɗi da aka ba da shawarar a wannan shafi, kuma tsofaffin jagorori da yawa har yanzu suna ambatonsa.

Mai habbaka manhajarsa yanzu ya ce YWallet ba ya ƙara tallafa wa Zcash tun bayan sabuntawar Ironwood, kuma yana tura masu amfani da Zcash zuwa **Zkool**, magajin da ake kula da shi. Ku adana tsoffin kayan seed/maballi na YWallet, amma kada ku fara sabuwar ƙaura ta Zcash a cikin YWallet.

Idan kuna da kayan dawo da kuɗi na Zcash da kuka samo daga YWallet, ku dawo da su a cikin Zkool ta hanyar da ake tallafawa ta seed/maballi da ke sama.

## Shafuka masu alaƙa

- [Wallets](/using-zcash/wallets) - wallet ɗin da ake kula da su da kuma shirinsu na Ironwood, har da Argos
- [Ironwood](/zcash-tech/ironwood) - abin da sabuntawar ta sauya da kuma dalilin ƙaura da kuɗi
- [Sakonni](/using-zcash/memos) - yadda sakonnin sirri da aka rufaffen bayanai ke aiki
- [Viewing Keys](/zcash-tech/viewing-keys) - samun damar karantawa kawai ba tare da ikon kashe kuɗi ba
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - wuraren shiga na jama'a na lightwalletd da za su iya amfani da su Argos
- [Jagorar mai amfani ta Argos](https://argos.sovright.com/guide.html) - cikakken bayani na hukuma daga Sovright
- [Jagorar Naomi Brockwell kan kayan dawo da kuɗi](https://x.com/naomibrockwell/status/2079146521405333526) - Argos cikakken bayani da kuma bayanin dawo da kuɗi ta ƙwararru
