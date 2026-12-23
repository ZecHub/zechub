# Zcash Mayar da kuɗin wallet da ya ɓace

> **An kunna NU7 a Mainnet a ranar 6 ga Nuwamba, 2026 (UTC), a tubalin bayanai na 3,543,405.** Yana hana mu'amalar kudi ta sigar 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), kuma ana iya kashe kuɗin Sprout ne kawai a mu'amalar kudi ta sigar 4, saboda haka hanyar ƙaura daga tsohon pool na Sprout ba ta aiki kuma.
>
> **Sprout yanzu ya daskare.** Kayan aikin da ake da su ba za su iya matsar da kuɗin Sprout zuwa Sapling, adireshoshin bayyane ga jama'a, ko wani wurin da za a kai ba. ZIP 2003 ba ya ƙona kuɗin Sprout kuma yana barin yiwuwar wata hanyar dawo da kuɗi a nan gaba, amma babu wadda aka shirya a halin yanzu. Idan kuna da maballan Sprout, ku adana su lafiya.

Wace hanyar dawo da kuɗi ce za ta yi aiki ya danganta da abin da har yanzu kuke da shi da kuma inda kuɗin suke. Jumlolin dawowa da wallet, maballan kashe kudi, viewing keys, da fayilolin wallet ba sa maye gurbin juna. Jumlar dawowa da wallet na iya samar da maballan wallet da yawa, amma ba ta maye gurbin kowane tsohon maballi ko fayil ɗin wallet ba. Viewing key na iya bayyana ayyukan sirri, amma ba zai ba da izinin kashe kuɗi ba.

## Tsaro da alhaki

Yana da muhimmanci masu amfani su fahimci haɗarin da ke tattare da mu'amala da maballan sirri, kuma su kare waɗannan maballan daga samun izinin shiga ba tare da izini ba. Tsaron kuɗi ya danganta da alhakin mai amfani na kiyaye maballan sirrinsa. Dawo da kuɗi ya danganta da samun izinin kashe kuɗi da ya dace da kuma hanyar da ake tallafawa a halin yanzu don pool ɗin da ke riƙe da kuɗin. Ku ɓoye kayan dawo da kuɗi, kuma kada ku taɓa raba jumlolin dawowa da wallet, maballan kashe kudi, ko fayilolin wallet da wanda ba ku amince da shi ba.

## Fara da abin da kuke da shi

> **Kafin ku fara:** da farko ku tantance **abin da kuke son dawo da shi da kuma kayan dawo da kuɗi da har yanzu kuke da su**. Seed na wallet na yanzu ko maballin kashe kudi da ake tallafawa wanda ba na Sprout ba na iya buƙatar maido da wallet na yau da kullum kawai. Tsofaffin bayanai — kamar seed na Zecwallet Lite, tsohon `wallet.dat`, ko maballin kashe kudi na Sapling ko Sprout shi kaɗai — na iya buƙatar wata takamaiman hanyar dawo da kuɗi.
>
> Idan kuna zaton kuɗin suna cikin **Sprout**, ku tabbatar har yanzu kuna da izinin kashe su kafin ku ba da lokaci wajen dawo da su. Adireshin `zc...` ko kayan viewing kaɗai ba su isa a matsar da kuɗin ba.
>
> **YWallet ba ya tallafa wa Zcash bayan Ironwood.** Ku yi amfani da **Zkool** don maido da wallet na yau da kullum waɗanda ba na Sprout ba, daga seeds da maballan da ake tallafawa. Ku yi amfani da **Argos** 2.0.0 ko na baya-bayan nan don dawo da Zecwallet Lite, tsoffin fayilolin wallet, da maballan kashe kudi na Sapling su kaɗai. Ba za a iya matsar da kuɗin Sprout ba tun daga NU7 (duba bayanin da ke sama); Argos har yanzu yana gano bayanan Sprout a cikin fayil ɗin wallet, amma ba ya bincikarsu ko kashe kuɗinsu kuma.
>
> Ku yi amfani da teburin da ke ƙasa bisa **abin da kuke da shi da gaske**, ba bisa kayan aikin dawo da kuɗi da kuka tuna amfani da su ba.

| Abin da kuke da shi | Fara nan |
| --- | --- |
| Jumlar dawowa da wallet ko maballin kashe kudi da ake tallafawa wanda ba na **Sprout** ba, daga wallet na yanzu ko wanda aka kula da shi kwanan nan, har da tsofaffin bayanan YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Viewing key kaɗai** | Zkool na iya shigo da viewing keys da ake tallafawa don karatu kawai, amma viewing key ba zai ba da izinin kashe kuɗi don dawo da su ba. Ku nemo seed ko maballin kashe kudi da ya dace. |
| Seed mai kalmomi 24 na **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite ko zcashd `wallet.dat`, ko maballin kashe kudi na Sapling shi kaɗai | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Ku yi amfani da [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 ga Nuwamba, 2026) ko na baya-bayan nan: wannan ita ce sigar NU7, kuma ƙungiyar Argos tana roƙon masu amfani da sigar 1.6.1 da na baya su sabunta kafin su sake yin wani sabon sweep. |
| Kayan Sprout (ma'aunin kuɗin `zc...` a cikin `wallet.dat`, ko maballin kashe kudi na Sprout) | Babu kayan aiki da zai iya matsar da su tun daga NU7; duba bayanin da ke saman wannan shafi. Ku adana su lafiya. Hanyar tsohon sidecar a cikin [cikakken jagorar fage](/research/zec-pool-migration/view) ba ta aiki a Mainnet kuma. |
| Babu seed ko maballin kashe kudi mai aiki, amma kuna da na'urar da ke kulle, kalmar sirri da kuka manta, ko faifan ajiya da ya lalace | [Maido da kuɗi ta ƙwararru](#professional-recovery-when-you-do-not-have-the-seed). Kada ku taɓa aika seed ko maballin kashe kudi mai aiki ga wanda ya tuntube ku ba tare da kun nemi hakan ba. |

## Tsofaffin kuɗin sirri: Sprout, Sapling da Orchard

Ana iya buƙatar ƙaurar da tsoffin kuɗin sirri na ZEC a matsayin wani ɓangare na dawo da kuɗi. Hanyar ta danganta da pool ɗin sirri da ke riƙe da kuɗin a halin yanzu.

### Wace hanya ta dace da wane pool

| Kuɗinku suna cikin | Hanyar ƙaura | Abin da za ku yi |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (ba zai yiwu kuma ba) | Tun da aka kunna NU7 (tubalin bayanai na 3,543,405), ba za a iya matsar da kuɗin Sprout a Mainnet ba; duba bayanin da ke sama. Ku adana maballin kashe kudi na `wallet.dat` ko Sprout lafiya. Argos 2.0.0 ya cire bincike da kashe kuɗin Sprout, kuma hanyar tsohon sidecar ta dogara da mu'amalar kudi ta sigar 4 da NU7 ke hanawa. |
| **Sapling** | **Sapling → Ironwood** | Ba a buƙatar yanayin dawo da kuɗi na Sprout. Ku yi amfani da wallet na yanzu da zai iya dawo da ko kashe kuɗin asusunku na Sapling na musamman, sannan ya gina mu'amalar kudi ta Ironwood. Tallafin Ironwood kaɗai ba ya tabbatar da tallafin dawo da kuɗin tsohon Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard na fita ne kawai. Ku yi amfani da tsarin ƙaura daga Orchard zuwa Ironwood da ke cikin wallet na yanzu mai dacewa. Duba [Kuɗin da aka dawo da su da kuma pool na Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Tsarin yanke shawara na tambayoyi biyar

1. **Shin kuɗin Sprout ne?** Jumlar dawowa da wallet kaɗai tana nuna hanyar dawo da kuɗin zamani ta Sapling/Orchard, ba ta Sprout ba. Adireshin `zc...`, ko wallet da aka maido da shi wanda ke nuna ma'aunin kuɗin Sprout, yana nuna Sprout.
2. **Wane kayan dawo da kuɗi kuke da shi?** Ku nemo `wallet.dat`, tsohuwar kwamfuta ko datadir, ajiyar `z_exportwallet`, ko maballin kashe kudi na Sprout da aka fitar. Adireshin `zc...` shi kaɗai bai isa ba.
3. **Argos ko tsohon sidecar?** Ga Sprout, babu ɗayansu da ke aiki tun daga NU7: ku adana maballan ku tsaya a nan. Ga kuɗin bayyane ga jama'a, Sapling ko Orchard da ke cikin `wallet.dat`, seed ko fayil na Zecwallet Lite, ko maballin kashe kudi na Sapling shi kaɗai, ku yi amfani da [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 ko na baya-bayan nan.
4. **Shin kuna da datadir na zcashd da aka daidaita kuma ba a rage bayanansa ba?** Wannan yana da muhimmanci ne kawai ga hanyar tsohon sidecar. Ku kwafi bayanan node da suke akwai bayan an kashe shi yadda ya kamata; in ba haka ba, jagorar fage ta ƙunshi zaɓin snapshot ko farawa daga farko.
5. **A ina kuɗin za su ƙare?** **Ironwood.** Sprout ya fara wucewa ta Sapling domin babu mu'amalar kudi guda ɗaya kai tsaye daga Sprout zuwa Ironwood. Kada ku tsaya a Sapling.

### Cikakken Jagorar Ƙaurar Pool na ZEC

Don cikakken jagorar ƙaura, ciki har da cikakkun hanyoyin dawo da kuɗi, umarni, kuɗin sarrafa mu'amalar, buƙatun kayan aiki, la'akari game da sirrin kudi, warware matsaloli, da bayanan tushe, ku karanta cikakkiyar jagorar.

**Sigar 1.1 · An sabunta a ranar 18 ga Satumba, 2026**

[Karanta cikakkiyar Jagorar Ƙaurar Pool na ZEC a ZecHub](/research/zec-pool-migration/view)

## Dawo da Kuɗi da Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) shi ne maye gurbin YWallet da mai habbaka manhaja ɗaya ke kula da shi, kuma ya dace da Zcash. Yana tallafa wa hanyoyin dawo da kuɗi na bayyane ga jama'a da na sirri na zamani, har da tsofaffin maballan Sapling, amma **ba ya tallafa wa Sprout**.

An yi bayani kan yanayi biyu a nan:

1. **Maido da asusu** daga jumlar dawowa da wallet, maballin sirri, ko viewing key
2. **Kwashe kuɗi** daga wallet da ke tallafa wa adireshoshin bayyane ga jama'a kawai

### 1) Maido da Asusu

1. Ku girka Zkool daga [shafin sakin sigogi](https://github.com/hhanh00/zkool2/releases), sannan ku buɗe shi
2. A shafin **Account Manager** (babban shafi), ku taɓa maɓallin **+** don zuwa shafin **New Account**
3. Ku shigar da **Account Name** don gane wannan asusun
4. Ku kunna **Restore Account?**. Wannan zai nuna filayen maballi da tsayin tubalin bayanai na farkon wallet
5. Ku manna maballinku a **Key (Seed Phrase, Private Key, ko Viewing Key)**. Zkool na karɓar jumlolin dawowa da wallet, maballan sirri na Sapling, extended keys na bayyane ga jama'a, da viewing keys da ake tallafawa. Viewing key na karatu kawai ne kuma ba zai ba da izinin kashe kuɗi ba.
6. Ku shigar da **Birth Height** na tsohon asusu. Zkool ba ya bincika tubalan bayanai kafin wannan tsayi, saboda haka ku zaɓi tsayi da ya gabaci farkon amfani da wallet idan ba ku da tabbas. Idan an saita tsayin farkon wallet ya yi latti, hakan na iya sa a ga kamar wasu mu'amalar kudi sun ɓace.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Ku ajiye asusun, sannan ku daidaita shi

### Maido da seed daga wani wallet

Idan seed ɗin ya fito daga wallet da ke bin ZIP 316 — har da ZODL (wanda a da ake kira Zashi), Zingo, ko zcashd — ku kunna **Advanced Options** sannan ku zaɓi **Use Internal Change** kafin ajiyewa.

ZIP 316 yana amfani da wani adireshin ciki na canji na musamman. Maido da ɗaya daga cikin waɗannan asusu ba tare da kunna **Use Internal Change** ba na iya sa kamar sakamakon canji ya ɓace duk da cewa kuɗin suna nan.

Akwai wasu filaye biyu a ƙarƙashin **Advanced Options**:

- **Extra Passphrase (na zaɓi)**, idan wallet na asali ya yi amfani da ɗaya kawai
- **Account Index**, idan wallet na asali yana da asusu da dama a seed ɗaya. Kuɗin na iya kasancewa ƙarƙashin wani index dabam

> **Waɗannan biyun suna bayyana ne kawai idan akwai ingantacciyar jumlar dawowa da wallet a filin Key.** Idan filin babu komai, ko yana ɗauke da maballin sirri ko viewing key, Zkool yana nuna **Use Internal Change** da **H/W Ledger** kawai. Ku fara manna seed ɗin, sannan ku buɗe Advanced Options.

### 2) Kwashen Kuɗi daga Wallet Mai Bayyane Kawai

Idan tsohon wallet ko asusun yana riƙe da **ZEC na bayyane ga jama'a kawai**, ku fara maido da asusun, ku nemo kowane adireshin bayyane ga jama'a da aka yi amfani da shi, sannan ku matsar da kuɗin zuwa wurin sirri na yanzu da kuke da iko da shi. Kada ku ɗauka cewa wata tsohuwar alamar kasuwanci ta wallet ta kasance mai bayyane ga jama'a kawai; wasu kayayyaki sun ƙara tallafin kuɗin sirri a sigogin baya.

1. Ku maido da asusun ta amfani da matakan da ke sama
2. Ku buɗe asusun, sannan ku je shafin **Receive Funds**
3. Ku taɓa alamar ƙara girma a saman mashaya (**Find other transparent addresses**). Wallets da ke sauya adireshi, kamar Ledger da Exodus, suna samar da adireshoshin bayyane ga jama'a da yawa daga seed ɗaya, kuma wannan yana gano waɗanda ke riƙe da kuɗi
4. **Ku sake saita asusun sannan ku daidaita shi.** Sabbin adireshoshin da aka gano za su nuna ma'auninsu ne kawai a bincike na gaba, saboda haka tsallake wannan mataki zai sa kamar aikin kwashe kuɗi bai gano komai ba
5. Ku je shafin **Send**. Kusa da ma'aunin kuɗi za ku ga maɓallan gumaka uku. Ba su da sunaye a rubuce, saboda haka ku ɗora linzamin kwamfuta a kansu ko ku danna su na ɗan lokaci don ganin sunayensu:
   - **Shield One** (garkuwa mai layin waje) yana matsar da adireshin bayyane ga jama'a guda ɗaya a kowane lokaci
   - **Shield All** (garkuwa cikakkiya) yana matsar da komai daga dukkan adireshoshin bayyane ga jama'a lokaci ɗaya
   - **Unshield All** (makulli buɗe) yana matsar da kuɗi ta ɗayan hanyar, zuwa adireshin bayyane ga jama'a

> **Shield One shi ne zaɓin da ya fi kare sirri.** Kariya ta sirri ga adireshoshi da dama a mu'amalar kudi ɗaya tana bayyana wa jama'a cewa mutum ɗaya ne ke da su. Zkool yana gargadin wannan da kansa kafin gudanar da Shield All.

6. Ku duba mu'amalar kudi, sannan ku aika ta

Unshield All yana da amfani idan ana cire kuɗi zuwa dandali na cinikin kudaden dijital da ke karɓar adireshoshin bayyane ga jama'a kawai. Maɓallan kariya ta sirri suna bayyana ne kawai idan asusun yana da adireshin sirri, kuma Unshield All yana bayyana ne kawai idan yana da adireshin bayyane ga jama'a.

## Zecwallet Lite da dawo da tsohon wallet da Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) ba a kula da shi kuma, kuma an adana ma'ajiyar lambar sa. Yadda yake samar da maballan daga seed ya bambanta da tsarin da wallets na yanzu ke amfani da shi, saboda haka shigo da jumla ɗaya cikin wallet na zamani na iya kasa samun kuɗin da ke riƙe a ƙarin adireshoshin da Zecwallet Lite ke samarwa. [Argos](https://argos.sovright.com), daga Sovright, wurin dawo da kuɗi ne na kwamfuta da aka gina don wannan da sauran yanayin dawo da tsofaffin kuɗi.

Argos yana karanta seeds da fayilolin wallet na Zecwallet Lite, zcashd `wallet.dat`, da extended spending keys na Sapling shi kaɗai, kuma yana dawo da kuɗin bayyane ga jama'a, na Sapling da na Orchard daga gare su. Tun daga sigar 2.0.0, ba ya bincika ko kashe kuɗin Sprout: idan fayil ɗin wallet yana riƙe da bayanan Sprout, Argos yana gano su, ya bayyana takunkumin NU7, sannan ya dawo da sauran maballan. Argos kayan aikin dawo da kuɗi ne, ba wallet na yau da kullum ba: ku bincika kayan asali a na'urar ku, ku yi scan, sannan ku kwashe kuɗi zuwa wallet da ake kula da shi wanda kuke da iko da shi.

Least Authority [an tantance](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) kayan aikin. Dawo da kuɗi kyauta ne. Za a iya ba da gudummawa ga Sovright da zaɓinku yayin kwashe kuɗi.

> **Kada ku taɓa shigar da seed a wani shafin yanar gizo.** Shafin Argos na sauke manhaja da [jagorar mai amfani](https://argos.sovright.com/guide.html) kawai ne. Maballan suna nan cikin manhajar kwamfuta mai sa hannun dijital. Ana tantance seed a na'urar ku bisa lambar duba BIP-39. Filin seed yana gogewa da zarar scan ya fara. Duk wanda ya aiko muku da saƙo yana neman seed ɗin nan …don ya taimaka wajen dawo da kuɗinku… yana zamba.

### Kafin ku buɗe Argos

1. Ku sauke manhajar kwamfuta daga [shafin Argos na hukuma](https://argos.sovright.com) ko shafin sakin sigogi na [GitHub](https://github.com/sovright/argos/releases). Ku tantance checksum ko sa hannun dijital idan an wallafa su.
2. Ku yi amfani da **Argos 2.0.0 ko na baya-bayan nan**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 ga Nuwamba, 2026) ya sabunta jadawalin yarjejeniyar nodes na NU7, har da zaɓin reshen mu'amalar kudi, lokacin ƙarewa da iyakokin ayyukan sirri, kuma yana raba kwashe manyan kuɗi zuwa rukuni-rukuni. Masu amfani da sigar 1.6.1 da ta gabace ta su sabunta kafin su sake yin wani sabon aikin kwashe kuɗi. Idan aikin dawo da kuɗi ya katse a tsohuwar siga, ku ajiye ainihin wallet da tsoffin bayanan dawo da kuɗi: sabuntawa ba zai sa tsoffin mu'amalar kudi da aka sa wa hannu su zama masu inganci ba. Ku duba matsayin mu'amalar kudi da aka ajiye, sannan ku sake yin scan ku duba shirin kafin sake kwashe kuɗi.
3. Ku yi amfani da kwamfutar da kuka amince da ita. Ku fi son rufaffen faifai gaba ɗaya. Kada ku raba allon yayin da seed, jumlar sirri, ko maballin kashe kudi ke bayyane.
4. Ku shirya Unified Address na wurin karɓar kuɗi daga wallet na yanzu da ake kula da shi wanda kuke da iko da shi, kamar [ZODL](https://zodl.com/). Ku tabbatar da adireshin a cikin wannan wallet kafin ku manna shi a Argos.

### Dawo da kuɗi ta seed

1. Ku buɗe Argos, sannan ku zaɓi **I have my 24-word seed phrase**. Ba a buƙatar fayil ɗin wallet don dawo da kuɗi ta seed.
2. Ku manna jumlar, sannan ku danna **Validate seed**. Idan ya nuna seed ɗin ingantacce ne, ku ci gaba.
3. Ku shigar da [**tsayin tubalin bayanai na ranar haihuwa**](../using-zcash/wallet-birthday-height), ko ƙiyasin mafi kusa da lokacin da aka ƙirƙiri wallet ɗin. Tsayi da ya gabata zai ɗauki lokaci, amma ya fi aminci da zato na latti.
4. A ƙarƙashin sarrafa sabar, ku yi amfani da saitin sabar na yanzu, ko ku shigar da URLs na lightwalletd. Ana gwada URLs da aka raba da waƙafi bisa jerin da aka jera su. Misalan jama'a:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Ku manna Unified Address na wurin karɓar kuɗi.
6. Ku danna **start scan**. Wannan na iya ɗaukar mintuna ko kwanaki bisa tsayin ranar haihuwa. Kuna iya fita, sannan ku sake buɗe wurin aikin ɗaya; scan ɗin zai ci gaba.
7. Idan scan ya ƙare, ku duba ma'aunin kuɗi, ƙiyasin kuɗin sarrafa mu'amalar, da adireshin inda za a aika, sannan ku danna **sweep**.

Aika aikin kwashe kuɗi ba ya juyuwa. Ku ajiye ainihin fayil ɗin wallet har sai an kwashe kuɗin daga dukkan pool ɗin da ya shafa, kuma wallet ɗin wurin karɓar kuɗi ya nuna adadin da ake tsammani. Da zarar an kammala dawo da kuɗi, ku daina amfani da tsoffin sirrikan don sababbin ayyuka.

### Fayilolin wallet da maballan su kaɗai

A shafin maraba, **I have a wallet file** yana nufin fayil na Zecwallet Lite, zcashd `wallet.dat`, ko extended spending keys na Sapling su kaɗai. Ba za a iya kwashe kuɗi da maballan kashe kudi na Sprout su kaɗai kuma ba (duba bayanan [Sprout](#sprout-notes)).

Argos yana karanta fayilolin wallet ba tare da gyara su ba. Idan an rufaffen wallet, ku shigar da jumlar sirri idan an tambaye ku; ana amfani da ita a ƙwaƙwalwar na'urar kuma ba a rubuta ta a faifai. Ku duba adadin maballan bayyane ga jama'a, na Sapling, da na Sprout kafin ku fara scan.

Ba a karɓar viewing keys don kwashe kuɗi domin ba sa ba da izinin kashe su.

### Bayanan Sprout

Argos 1.x na iya bincika Kimar kudi ta sirri na Sprout sannan ya kwashe su zuwa Sapling. NU7 yana hana mu'amalar kudi ta sigar 4, ita ce kawai tsarin da zai iya kashe kuɗin Sprout, saboda haka [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) ya cire bincike da kashe kuɗin Sprout. Shigo da wallet har yanzu yana gano bayanan Sprout kuma yana bayyana takunkumin yayin da yake dawo da maballan da ake tallafawa.

Idan kuna da kuɗin Sprout, ku adana `wallet.dat`, maballin kashe kudi na Sprout da duk wani checkpoint da zai iya kashe kuɗi wanda tsohon Argos ya rubuta. ZIP 2003 ba ya ƙona kuɗin Sprout kuma yana barin yiwuwar hanyar dawo da kuɗi a nan gaba, duk da cewa babu wadda aka shirya.

## Kuɗaɗen da aka dawo da su da pool na Ironwood

Tun bayan da sabuntawar Ironwood (NU6.3) ta fara aiki a ranar 28 ga Yuli 2026, pool na Orchard yana karɓar kashe kuɗi kawai. Ba za a iya shigar da sabon ƙima cikinsa ba, kuma ƙimar da ke cikinsa tana fita ta tsarin daidaita kudin shiga da fita [turnstile] zuwa Ironwood.

Idan kuɗaɗen da kuka dawo da su suna cikin Orchard, ku matsar da su zuwa Ironwood ta amfani da **tsarin ƙaura da aka gina a cikin wallet na yanzu**. Orchard yana ba da damar fita kawai bayan NU6.3.

Zkool 6.37.0 shi ne na yanzu tun daga 12 ga Nuwamba 2026, kuma yana tallafa wa Ironwood. Ku yi amfani da 6.35.0 ko na baya-bayansa: tsofaffin sigogi ba su san tsayin tubalin bayanai da aka kunna Mainnet na NU7 (block 3,543,405) ba, don haka suna gina mu'amalar kudi bisa ƙa'idojin kafin NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). An tsara ƙaurarsa bisa sirrin kudi, amma ba daidai yake da bin ƙa'idar ZIP 318 ba. Wasu wallet na yanzu na iya amfani da ƙaura ta matakai irin ta ZIP 318. Ku bi umarnin ƙaura na yanzu da ke cikin wallet ɗin da aka girka da bayanan sabbin sigoginsa, maimakon ƙirƙirar adadi ko jadawali na hannu.

Ƙaura ta matakai na iya amfani da mu'amalar kudi da yawa, don haka jimillar kudin sarrafa mu'amalar na iya wuce na tura kuɗi sau ɗaya.

> **Ana iya ganin adadin kuɗin da ake ƙaurawa.** Idan ƙima ta tsallaka tsarin daidaita kudin shiga da fita, ana iya ganin adadin da tsayin tubalin bayanai a kan blockchain, duk da cewa adireshin karbar kudi na mai aikawa da na mai karɓa suna nan Mai kariya ta sirri [shielded]. Ku yi amfani da tsarin ƙaura na sirri/na matakai da aka gina a cikin wallet idan sirrin kudi yana da muhimmanci, sannan ku yi amfani da sirrin hanyar sadarwa kamar Tor ko wani amintaccen tsarin kare sirri inda ya dace. Sirrin hanyar sadarwa na iya ɓoye alaƙar adireshin IP ɗinku; ba ya ɓoye adadin da ya tsallaka wanda jama'a za su iya gani.

## Cikakken Maido da Kuɗi da ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) wani aikin maido da kuɗi ne na **ci gaba da aiki a kai** na Zingo Labs, wanda a halin yanzu ya fi mai da hankali kan fayilolin wallet na Zecwallet Lite da ƙaurar tsarin fayilolin wallet. A halin yanzu, fayil ɗin README ɗinsa yana umartar masu son dawo da kuɗi su yi amfani da zaɓin fitarwa na **Zingolib**, yayin da ake ci gaba da gina cikakken tallafin ZeWIF.

Ku ɗauke shi a matsayin kayan aiki na ci-gaba/na yanayi na musamman, ba hanyar maido da kuɗi ta farko ba. Game da seed na Zecwallet Lite na yau da kullum, fayilolin wallet, zcashd `wallet.dat`, da maballan kashe kudi masu zaman kansu da ake tallafawa, ku fara gwadawa da Argos. Ku tabbatar da duk abin da aka dawo da shi ta ZExCavator a cikin wallet da ake kula da shi kafin ku dogara da shi.

## Maido da kuɗi ta ƙwararru idan ba ku da seed

Idan seed ko maballi ya ɓace, ba za a iya fara maido da kuɗi da kuka shirya da kanku ba. Wasu mutanen da ke cikin wannan hali suna amfani da kamfanin ƙwararru don dawo da kalmomin sirri da suka manta, matsalolin na'urorin ajiya, ko fayafai da ba za a iya karantawa ba.

Wannan hanyar ba iri ɗaya ba ce da dawo da seed da kuke da shi. Kada ku miƙa seed mai aiki ga duk wanda ya ce zai “dawo muku da shi”. Yaudara ta wannan hanyar hidima ta zama ruwan dare.

[Unciphered](https://unciphered.com) wani kamfani ne da ke gudanar da wannan aikin da ma'aikatansa, kuma an yi rubutu game da shi a wurare kamar Wired. Kamfani ne na dawo da kuɗaɗen crypto gabaɗaya, ba kayan aiki na musamman ga Zcash ba, kuma yana cajin kuɗin aikin. ZecHub ba ya amincewa da wani kamfanin dawo da kuɗi. Idan kun zaɓi wannan hanya, ku tabbatar da yankin yanar gizon hukuma da kanku, kuma ku ɗauka cewa duk wanda ya fara turo muku saƙon sirri yaudara ne.

Idan har yanzu kuna da seed ko maballin kashe kudi mai aiki, ku fara da hanyar maido da kuɗi da kuka shirya da kanku, kamar Zkool ko Argos a kan na'urarku.

## Ba a ƙara kula da YWallet

YWallet shi ne kayan aikin maido da kuɗi da aka ba da shawara a wannan shafi na dogon lokaci, kuma tsofaffin jagorori da yawa har yanzu suna nuna shi.

Mai habbaka manhajarsa yanzu ya bayyana cewa YWallet ba ya ƙara tallafa wa Zcash tun bayan sabuntawar Ironwood, kuma yana tura masu amfani da Zcash zuwa **Zkool**, magajinsa da ake ci gaba da kula da shi. Ku adana tsoffin kayan seed/maballi na YWallet, amma kada ku fara sabon ƙaurar Zcash a cikin YWallet.

Idan kun riga kuna da kayan dawo da kuɗin Zcash daga YWallet, ku dawo da su a cikin Zkool ta amfani da hanyar seed/maballi mai tallafi da aka bayyana a sama.

## Shafuka masu alaƙa

- [Wallets](/using-zcash/wallets) - waɗanne wallet ake kula da su da kuma shirye-shiryensu na Ironwood, ciki har da Argos
- [Ironwood](/zcash-tech/ironwood) - abin da haɓakawar ta sauya da kuma dalilin ƙaura kuɗi
- [Memos](/using-zcash/memos) - yadda sakonnin sirri masu rufaffen bayanai ke aiki
- [Viewing Keys](/zcash-tech/viewing-keys) - damar karantawa kawai ba tare da ikon kashe kuɗi ba
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - wuraren haɗin lightwalletd na jama'a da Argos zai iya amfani da su
- [Argos jagorar mai amfani](https://argos.sovright.com/guide.html) - cikakken jagorar amfani daga Sovright
- [Naomi Brockwell on recovery tools](https://x.com/naomibrockwell/status/2079146521405333526) - jagorar amfani ta Argos da bayani kan dawo da kuɗi ta ƙwararru
- [Where's My ZEC](https://cryppit.github.io/wheres-my-zec/) - bibiyi mu'amalar kudi ta ZEC ta cikin swap na THORChain ko gadar musayar kadarorin Blockchain ta NEAR (kyauta, ba ya buƙatar maballi, karantawa kawai)
- [Zcash Refund Helper](https://cryppit.github.io/zec-refund-helper/) - matakan mayar da kuɗi na gadar musayar kadarorin Blockchain ta NEAR don ajiyar ZEC da ba ta taɓa ƙididdigewa ba (kyauta, ba ya buƙatar maballi, karantawa kawai)
