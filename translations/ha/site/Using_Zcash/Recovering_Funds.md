# Zcash Maido da Kuɗin Wallet

> **An kunna NU7 akan Mainnet a ranar 6 Nuwamba 2026 (UTC), a tubalin bayanai (block) na 3,543,405.** Yana hana mu'amalolin kudi (transaction) na sigar 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), kuma ana iya kashe kuɗin Sprout ne kawai a cikin mu'amalolin kudi na sigar 4, don haka hanyar ƙaura daga tsohon pool na Sprout ba ta ƙara aiki.
>
> **An daskare Sprout cikin ƙanƙara yanzu.** Kayan aikin software (tools) na yanzu ba za su ƙara iya matsar da kuɗin Sprout zuwa Sapling, adireshoshin karbar kuɗi na bayyane ga jama'a (transparent), ko wata makoma ba. ZIP 2003 ba ya ƙone kuɗin Sprout kuma yana barin buɗaɗɗen yiwuwar wata hanyar maidowa nan gaba, amma babu wanda aka shirya a halin yanzu. Idan kuna riƙe da maballan Sprout, kiyaye su.

Wace hanyar maidowa za ta yi aiki ya dogara da abin da kuke da shi har yanzu da kuma inda kuɗin yake. Jumlolin dawowa da wallet, maballan kashe kudi (spending key), viewing key, da fayilolin wallet ba su canzawa da juna. Jumlolin dawowa da wallet (seed phrase) na iya fitar da maballan wallet don wallet da yawa, amma ba ya maye gurbin kowane tsohon maballi ko fayil na wallet. Viewing key na iya bayyana ayyukan mai kariya ta sirri (shielded) amma ba zai iya ba da izinin kashe kuɗi ba.

## Tsaro da nauyi

Yana da mahimmanci ga masu amfani su fahimci haɗarin da ke tattare da mu'amala da maballan sirri da kuma kiyaye waɗannan maballan daga samun dama mara izini. Tsaron kuɗi ya dogara da nauyin mai amfani na kiyaye maballan sirrinsa. Maidowa ya dogara da samun ingantaccen ikon kashe kuɗi da kuma hanyar da ake tallafawa a halin yanzu don pool ɗin da ke riƙe da kuɗin. Kiyaye kayan maidowa a sirrance kuma kada ku taɓa raba jumlolin dawowa da wallet, maballan kashe kudi, ko fayilolin wallet da duk wanda ba ku amince da shi ba.

## Fara da abin da kuke da shi

> **Kafin ku fara:** da farko gano **abin da kuke maidowa da kuma kayan maidowa da kuke da su har yanzu**. Jumlolin dawowa da wallet na yanzu ko maballin kashe kudi na marasa-Sprout da ake tallafawa na iya buƙatar maidowa ta al'ada kawai. Tsofaffin kayan — kamar jumlolin dawowa da wallet na Zecwallet Lite, tsohon `wallet.dat`, ko maballin kashe kudi na Sapling ko Sprout mai zaman kansa — na iya buƙatar keɓaɓɓiyar hanyar maidowa.
>
> Idan kuna tunanin kuɗin yana cikin **Sprout**, tabbatar cewa kuna da ikon kashe kuɗi har yanzu kafin ku ba da lokaci ga maidowa. Adireshin karbar kuɗi na `zc...` ko kayan viewing kaɗai bai isa ba don matsar da kuɗin.
>
> **YWallet ba ya ƙara tallafawa Zcash bayan Ironwood.** Yi amfani da **Zkool** don maidowa na yau da kullum na marasa-Sprout daga jumlolin dawowa da wallet da maballan da ake tallafawa. Yi amfani da **Argos** don maidowar Zecwallet Lite, tsoffin fayilolin wallet, da maballan kashe kudi na Sapling/Sprout masu zaman kansu. Don Sprout, Argos ita ce hanya ta farko da za a gwada; cikakken jagorar fili ya shafi madadin sidecar na gargajiya.
>
> Yi amfani da teburin da ke ƙasa bisa ga **abin da kuke da shi da gaske**, ba kayan aikin software na maidowa da kuke tunawa kuka yi amfani da su ba.

| Abin da kuke da shi | Fara a nan |
| --- | --- |
| Jumlolin dawowa da wallet ko **maballin kashe kudi na marasa-Sprout** da ake tallafawa daga wallet na yanzu ko wanda aka kula da shi kwanan nan, gami da tsohon kayan YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Viewing key kaɗai** | Zkool na iya shigo da viewing key ɗin da ake tallafawa don shiga karatu kawai, amma viewing key ba zai iya ba da izinin kashe kuɗin maidowa ba. Nemo jumlolin dawowa da wallet ko maballin kashe kudi da suka dace. |
| Jumlolin dawowa da wallet na **Zecwallet Lite** mai kalmomi 24 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite ko zcashd `wallet.dat`, ko maballin kashe kudi na Sapling / Sprout mai zaman kansa | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Tun daga 18 Satumba 2026, v1.3.0 na yanzu kuma an fi so; yi amfani da v1.2.0 ko bayansa don maidowar `wallet.dat` da Sprout. |
| Kayan Sprout da Argos ba zai iya sarrafawa ba, ko maidowar da kuke son sassan gargajiya su kasance ƙarƙashin ikon ku | Yi amfani da hanyar sidecar ta gargajiya a cikin [cikakken jagorar fili](/research/zec-pool-migration/view). |
| Babu jumlolin dawowa da wallet ko maballin kashe kudi mai aiki, amma na'ura da aka kulle, kalmar sirri da aka manta, ko faifai da ya lalace | [Maidowa na ƙwararru](#professional-recovery-when-you-do-not-have-the-seed). Kada ku taɓa aika jumlolin dawowa da wallet ko maballin kashe kudi mai aiki ga wanda ya tuntuɓe ku ba tare da ku nema ba. |

## Tsoffin kuɗaɗen mai kariya ta sirri: Sprout, Sapling da Orchard

Tsofaffin ZEC masu kariya ta sirri na iya buƙatar ƙaura a matsayin wani ɓangare na maidowa. Hanyar ta dogara da wane pool mai kariya ta sirri ne ke riƙe da kuɗin a halin yanzu.

### Wace hanya ga wane pool

| Kuɗin ku yana cikin | Hanyar ƙaura | Abin da za a yi |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Idan kuna da `wallet.dat` ko maballin kashe kudi na Sprout mai zaman kansa, gwada hanyar maidowar Argos ta yanzu da farko. Idan Argos bai dace ba, yi amfani da hanyar sidecar ta gargajiya a cikin cikakken jagorar fili. Dole ne Sprout ya sauka a Sapling da farko, sannan ya ci gaba zuwa Ironwood. Tun lokacin da aka kunna NU7 (tubalin bayanai na 3,543,405), ba za a iya matsar da kuɗin Sprout a Mainnet ba; duba bayanin da ke sama. |
| **Sapling** | **Sapling → Ironwood** | Ba a buƙatar yanayin maidowar Sprout ba. Yi amfani da wallet na yanzu wanda zai iya duka maidowa ko kashe takamaiman asusun Sapling naku da kuma gina mu'amalolin kudi na Ironwood. Tallafin Ironwood kaɗai ba ya tabbatar da tallafin maidowar tsohon-Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard fita kawai ne. Yi amfani da kwararar ƙaura ta Orchard-zuwa-Ironwood da ke cikin wallet mai dacewa na yanzu. Duba [Kuɗaɗen da aka maido da pool ɗin Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Kwararar yanke shawara ta tambayoyi biyar

1. **Sprout ne?** Jumlolin dawowa da wallet kaɗai suna nuni zuwa hanyar maidowar Sapling/Orchard ta baya, ba Sprout ba. Adireshin karbar kuɗi na `zc...`, ko wallet da aka maido da ke bayar da rahoton ma'aunin Sprout, suna nuni zuwa Sprout.

2. **Wane kayan maidowa kuke da shi?** Nemo `wallet.dat`, tsohuwar kwamfuta ko datadir, ajiyar `z_exportwallet`, ko maballin kashe kudi na Sprout da aka fitar. Adireshin karbar kuɗi na `zc...` kaɗai bai isa ba.

3. **Argos ko sidecar na gargajiya?** Idan kuna da `wallet.dat` ko maballin kashe kudi na Sprout mai zaman kansa kuma kawai kuna son kuɗin ya fita, gwada [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) da farko. Yi amfani da hanyar sidecar ta gargajiya a cikin cikakken jagorar fili idan Argos ba zai iya sarrafa kayan ba ko idan kuna son cikakken tsarin maidowa ya kasance ƙarƙashin ikon ku.

4. **Kuna da datadir na zcashd da aka daidaita, wanda ba a yanke ba?** Wannan yana da mahimmanci kawai ga hanyar sidecar ta gargajiya. Kwafi bayanan node ɗin da ke akwai kawai bayan an kashe shi da kyau; in ba haka ba jagorar fili ta shafi zaɓuɓɓukan snapshot/daga-sifili.

5. **Ina kuɗin zai ƙarƙare?** **Ironwood.** Sprout yana wucewa ta Sapling da farko domin babu mu'amalar kudi kai tsaye ta Sprout-zuwa-Ironwood guda ɗaya. Kada ku tsaya a Sapling.

### Cikakken Jagorar Fili na Ƙaurar Pool ɗin ZEC

Don cikakken bayanin ƙaura, gami da cikakkun hanyoyin maidowa, umarni, kudaden sarrafa mu'amalar, bukatun kayan aiki, la'akari da sirrin kudi (privacy), magance matsaloli, da bayanan tushe, karanta cikakken jagorar.

**Sigar 1.1 · An sabunta 18 Satumba 2026**

[Karanta cikakken Jagorar Fili na Ƙaurar Pool ɗin ZEC a ZecHub](/research/zec-pool-migration/view)

## Maido da Kuɗi da Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) shine Zcash da ake kula da shi wanda ya gaji YWallet daga wannan mai habbaka manhaja (developer). Yana tallafawa hanyoyin maidowa na bayyane ga jama'a da na zamani mai kariya ta sirri, gami da tsoffin maballan Sapling, amma **ba Sprout ba**.

Yanayi biyu an rufe su a nan:

1. **Maido da asusu** daga jumlolin dawowa da wallet, maballin sirri, ko viewing key
2. **Kwashe kuɗi** daga wallet wanda ya taɓa tallafawa adireshoshin karbar kuɗi na bayyane ga jama'a kawai

### 1) Maido da Asusu

1. Shigar da Zkool daga [shafin fitarwa](https://github.com/hhanh00/zkool2/releases) kuma buɗe shi
2. A kan **Manajan Asusu** (babban shafin), danna maɓallin **+** don isa allon **Sabon Asusu**
3. Shigar da **Sunan Asusu** don gane wannan asusun
4. Kunna **Maido da Asusu?**. Wannan yana bayyana filayen maballi da tsayin haihuwa (birth height)
5. Manna maballin ku a cikin **Maballi (Jumlolin Dawowa da Wallet, Maballin Sirri, ko Viewing Key)**. Zkool yana karɓar jumlolin dawowa da wallet, maballan sirri na Sapling, maballan da aka faɗaɗa na bayyane ga jama'a, da viewing key ɗin da ake tallafawa. Viewing key karatu kawai ne kuma ba zai iya ba da izinin kashe kuɗi ba.
6. Shigar da **Tsayin Haihuwa** don tsohon asusu. Zkool ba ya duba tubalan bayanai kafin wannan tsayin, don haka zaɓi tsayi da ya wuce farkon ayyukan wallet ɗin idan ba ku da tabbaci. Tsayin haihuwa da aka saita a makare na iya sa ainihin mu'amalolin kudi su bayyana kamar sun ɓace.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Ajiye asusun, sannan daidaita shi

### Maido da jumlolin dawowa da wallet daga wani wallet

Idan jumlolin dawowa da wallet sun fito daga wallet da ke bin ZIP 316 — gami da ZODL (wanda a da ake kira Zashi), Zingo, ko zcashd — kunna **Zaɓuɓɓukan Ci gaba** kuma kunna **Yi Amfani da Canjin Ciki** kafin ajiyewa.

ZIP 316 yana amfani da keɓaɓɓen adireshin karbar kuɗi na ciki/canji. Maido da ɗaya daga cikin waɗannan asusun ba tare da **Yi Amfani da Canjin Ciki** ba na iya sa fitarwar canji ta bayyana kamar ta ɓace duk da cewa kuɗin yana nan.

Filaye biyu kuma suna ƙarƙashin **Zaɓuɓɓukan Ci gaba**:

- **Ƙarin Kalmar Sirri (na zaɓi)**, kawai idan ainihin wallet ɗin ya yi amfani da ɗaya
- **Fihirisar Asusu**, idan ainihin wallet ɗin ya riƙe asusu da yawa kan jumlolin dawowa da wallet guda. Kuɗin na iya kasancewa ƙarƙashin wata fihirisa daban

> **Waɗannan biyun suna bayyana ne kawai da zarar ingantaccen jumlolin dawowa da wallet ya kasance a cikin filin Maballi.** Tare da filin fanko, ko yana riƙe da maballin sirri ko viewing key, Zkool yana nuna **Yi Amfani da Canjin Ciki** da **H/W Ledger** kawai. Manna jumlolin dawowa da wallet da farko, sannan buɗe Zaɓuɓɓukan Ci gaba.

### 2) Kwashe Kuɗi daga Wallet na Bayyane ga Jama'a Kawai

Idan tsohon wallet ɗin ko asusun ya riƙe **ZEC na bayyane ga jama'a kawai**, maido da asusun da farko, nemo kowane adireshin karbar kuɗi na bayyane ga jama'a da aka yi amfani da shi, sannan matsar da kuɗin zuwa makoma mai kariya ta sirri na yanzu da kuke sarrafawa. Kada ku ɗauka cewa tsohuwar alamar kasuwanci (brand) ta wallet ta kasance koyaushe na bayyane ga jama'a kawai; wasu kayayyakin sun ƙara tallafin mai kariya ta sirri a sigogi na baya.

1. Maido da asusun ta amfani da matakan da ke sama
2. Buɗe asusun kuma je shafin **Karɓi Kuɗi**
3. Danna gilashin ƙara girma a sandar sama (**Nemo wasu adireshoshin karbar kuɗi na bayyane ga jama'a**). Wallet ɗin da ke juyawa adireshoshin karbar kuɗi, kamar Ledger da Exodus, suna samar da adireshoshin karbar kuɗi na bayyane ga jama'a da yawa daga jumlolin dawowa da wallet guda, kuma wannan yana nemo waɗanda ke riƙe da kuɗi
4. **Sake saita kuma daidaita asusun bayan haka.** Adireshoshin karbar kuɗi da aka samu sabo suna ɗaukar ma'auninsu ne kawai a dubawa na gaba, don haka yin watsi da wannan yana sa ya zama kamar kwashewar ba ta sami komai ba
5. Je shafin **Aika**. Kusa da ma'auni za ku sami maɓallan hoto guda uku. Ba su da alamun rubutu, don haka kawo kan na'urar ko danna dogon lokaci don ganin sunayensu:
   - **Shield One** (garkuwa mai layi) yana matsar da adireshin karbar kuɗi na bayyane ga jama'a ɗaya a lokaci guda
   - **Shield All** (cikakkiyar garkuwa) yana matsar da komai daga kowane adireshin karbar kuɗi na bayyane ga jama'a a lokaci guda
   - **Unshield All** (buɗaɗɗen makulli) yana tafiya zuwa wata hanya, zuwa cikin adireshin karbar kuɗi na bayyane ga jama'a

> **Shield One shine zaɓi mafi sirri.** Yin garkuwa ga adireshoshin karbar kuɗi da yawa a cikin mu'amalar kudi guda yana danganta su a fili a matsayin na mutum ɗaya. Zkool yana gargaɗi game da wannan da kansa kafin gudanar da Shield All.

6. Bita mu'amalar kudin kuma aika ta

Unshield All yana da amfani lokacin cirewa zuwa dandali na cinikin kudaden dijital (exchange) wanda ke karɓar adireshoshin karbar kuɗi na bayyane ga jama'a kawai. Maɓallan garkuwa suna bayyana ne kawai idan asusun yana da adireshin karbar kuɗi mai kariya ta sirri, kuma Unshield All ne kawai idan yana da na bayyane ga jama'a.

## Zecwallet Lite da maidowar tsohon wallet da Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) ba a ƙara kula da shi ba kuma an ajiye ma'ajiyar sa a kayan tarihi. Fitar da jumlolin dawowa da wallet ɗinsa ya bambanta da tsarin da wallet na yanzu ke amfani da shi, don haka shigo da jumla ɗaya zuwa wallet na zamani na iya rasa kuɗin da ke a ƙarin adireshoshin karbar kuɗi da aka fitar daga Zecwallet Lite. [Argos](https://argos.sovright.com), daga Sovright, wurin aiki ne na maidowa na kwamfutar tebur da aka gina don wannan da sauran al'amuran maidowar gargajiya.

Argos yana karanta jumlolin dawowa da fayilolin wallet na Zecwallet Lite, zcashd `wallet.dat`, maballan kashe kudi da aka faɗaɗa na Sapling masu zaman kansu, da kayan kashe kuɗi na Sprout. Ga Sprout, jumlolin dawowa da wallet na Zecwallet Lite kaɗai ba su isa ba domin an samar da waɗannan maballan daban. Argos kayan aikin software ne na maidowa, ba wallet na yau da kullum ba: duba kayan tushe a gida, duba, sannan kwashe zuwa wallet da ake kula da shi da kuke sarrafawa.

Least Authority [ya bincika](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) kayan aikin. Maidowa da kansa kyauta ne. Gudummawa na zaɓi ga Sovright na iya bayyana yayin kwashewar.

> **Kada ku taɓa rubuta jumlolin dawowa da wallet a cikin gidan yanar gizo.** Shafin Argos don saukewa ne kawai da [jagorar mai amfani](https://argos.sovright.com/guide.html). Maballan suna zama a cikin manhajar kwamfutar tebur da aka sa hannu. Tabbatarwa na gida ne akan binciken BIP-39. Filin jumlolin dawowa da wallet yana sharewa da zarar an fara dubawa. Duk wanda ya aika muku da saƙo yana neman wannan jumlolin dawowa da wallet “don taimakawa maido da kuɗin ku” yana zamba ne.

### Kafin ku buɗe Argos

1. Sauke manhajar kwamfutar tebur daga [shafin Argos na hukuma](https://argos.sovright.com) ko [shafin fitarwa na GitHub](https://github.com/sovright/argos/releases). Tabbatar da binciken checksum ko tabbacin dijital (signature) lokacin da aka wallafa su.
2. Yi amfani da fitarwar Argos ta yanzu. Tun daga 18 Satumba 2026, **v1.3.0** na yanzu kuma an fi so. Yi amfani da **v1.2.0 ko bayansa don maidowar `wallet.dat` da Sprout**. Gina waɗanda suka girmi 1.1.0 na iya yin dubawa har yanzu amma suna gina kwashewar kafin-Ironwood da hanyar sadarwar ta ƙi; sabunta sannan sake gwadawa.
3. Yi aiki a kan na'urar da kuka amince da ita. Fi son rufaffen bayanai (encryption) na cikakken faifai. Kada ku raba allon kallo yayin da jumlolin dawowa da wallet, kalmar sirri, ko maballin kashe kudi a bayyane suke.
4. Kasance da Adireshin Karbar Kuɗi Haɗaɗɗe (Unified Address) na makoma a shirye daga wallet da ake kula da shi da kuke sarrafawa, kamar [ZODL](https://zodl.com/). Tabbatar da adireshin karbar kuɗin a cikin wannan wallet kafin ku manna shi cikin Argos.

### Maidowar jumlolin dawowa da wallet

1. Buɗe Argos kuma zaɓi **Ina da jumlolin dawowa da wallet na mai kalmomi 24**. Maidowar jumlolin dawowa da wallet ba ya buƙatar fayil na wallet.
2. Manna jumlar kuma danna **Tabbatar da jumlolin dawowa da wallet**. Idan ya ce jumlolin dawowa da wallet suna da inganci, ci gaba.
3. Shigar da **tsayin tubalin bayanai na ranar haihuwa**, ko mafi kusancin ƙiyasin lokacin da aka ƙirƙiri wallet ɗin. Tsayi da ya wuce yana da hankali amma ya fi aminci fiye da yin hasashe a makare.
4. Ƙarƙashin sarrafa uwar garke, yi amfani da saitin uwar garke na yanzu, ko shigar da adireshoshin yanar gizo na lightwalletd. Ana gwada adireshoshin yanar gizo da aka raba da waƙafi bi da bi. Misalai na jama'a:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Manna Adireshin Karbar Kuɗi Haɗaɗɗe na makoma.
6. Danna **fara dubawa**. Wannan na iya ɗaukar mintuna ko kwanaki dangane da tsayin ranar haihuwa. Kuna iya fita sannan sake buɗe wurin aiki ɗaya; dubawar tana ci gaba.
7. Lokacin da dubawar ta gama, bita ma'auni, ƙiyasin kudin sarrafa mu'amalar (fee), da makoma, sannan danna **kwashe**.

Watsa kwashewa ba za a iya juyawa ba. Kiyaye ainihin fayil na wallet har sai an kwashe kowane pool mai dacewa kuma wallet na makoma ya nuna kuɗin da ake tsammani. Da zarar maidowa ya cika, ajiye tsoffin sirruka maimakon ci gaba da amfani da su don sabbin ayyuka.

### Fayilolin wallet da maballan masu zaman kansu

A allon maraba, **Ina da fayil na wallet** yana rufe fayil na Zecwallet Lite, zcashd `wallet.dat`, ko maballan kashe kudi da aka faɗaɗa na Sapling masu zaman kansu. Maidowar maballin kashe kudi na Sprout mai zaman kansa ana gudanar da ita ta hanyar maidowar Argos Sprout/CLI.

Argos yana karanta fayilolin wallet ba tare da gyara su ba. Idan an rufaffen wallet ɗin, shigar da kalmar sirri lokacin da aka tambaye ku; ana amfani da ita a ƙwaƙwalwar ajiya kuma ba a rubuta ta a faifai ba. Bita adadin maballan bayyane ga jama'a, Sapling, da Sprout kafin ku fara dubawa.

Ba a karɓar viewing key don kwashewa domin ba za su iya ba da izinin kashe kuɗi ba.

### Kimar kudi ta sirri na Sprout

Jumlolin dawowa da wallet na Zecwallet Lite ba ya fitar da maballan Sprout. An samar da waɗannan maballan daban. Maido da Sprout daga zcashd `wallet.dat`, ko daga maballin kashe kudi mai zaman kansa a cikin CLI.

Idan fayil ɗin yana da bayanan Kimar kudi ta sirri (note) da za a iya kashewa da kuma sheda da aka adana, Argos zai iya bayar da **Kwashe kuɗin Sprout** ba tare da dubawar chain ba. In ba haka ba zai iya gudanar da dubawar cikakken tubalin bayanai da za a iya ci gaba da ita a kan hanyar sadarwar P2P. Wannan dubawa babba ce kuma a hankali. Wurin ajiyar da yake rubutawa na iya kashe kuɗi, don haka kiyaye shi kamar ainihin wallet ɗin.

Kuɗin Sprout zai iya sauka ne kawai a Sapling. Bayan an tabbatar da kuɗin Sapling kuma za a iya kashe su, matsar da su gaba zuwa **Ironwood** da wallet na yanzu wanda ke tallafawa asusun Sapling da aka maido. Kada ku tsaya a Sapling.

## Kuɗaɗen da aka maido da pool ɗin Ironwood

Tun lokacin da aka kunna haɓakawar Ironwood (NU6.3) a ranar 28 Yuli 2026, pool ɗin Orchard na kashewa kawai. Babu sabon kuɗi da zai iya shiga ciki, kuma kuɗin da ke akwai yana fita ta tsarin daidaita kudin shiga da fita (turnstile) zuwa Ironwood.

Idan kuɗin da aka maido naku suna cikin Orchard, matsar da su zuwa Ironwood ta amfani da **kwararar ƙaura da ke cikin wallet na yanzu**. Orchard fita kawai ne bayan NU6.3.

Zkool 6.37.0 na yanzu ne tun daga 12 Nuwamba 2026 kuma yana tallafawa Ironwood. Yi amfani da 6.35.0 ko bayansa: gina waɗanda suka gabata ba su san tsayin kunna NU7 na Mainnet ba (tubalin bayanai na 3,543,405), don haka suna gina mu'amalolin kudi don ka'idojin kafin-NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Tsarin ƙaurar sa yana mai da hankali ga sirrin kudi amma ba daidai yake da iƙirarin bin ZIP 318 ba. Wasu wallet na yanzu na iya amfani da ƙaurar mataki-mataki ta salon ZIP 318. Bi allon ƙaurar wallet ɗin da aka shigar da bayanan fitarwa maimakon ƙirƙirar adadi ko jadawali na hannu.

Ƙaura ta mataki-mataki na iya amfani da mu'amalolin kudi da yawa, don haka jimillar kudin sarrafa mu'amalar na iya zama mafi girma fiye da canja wuri na lokaci ɗaya.

> **Adadin ƙaura na jama'a ne.** Lokacin da kuɗi ya ketare tsarin daidaita kudin shiga da fita, adadin da tsayin tubalin bayanai suna bayyane a kan blockchain duk da cewa mai aikawa da mai karɓa sun kasance masu kariya ta sirri. Yi amfani da manufar ƙaura ta sirrin kudi/mataki-mataki da ke cikin wallet ɗin lokacin da sirrin kudi ya shafi, kuma yi amfani da sirrin kudi na matakin hanyar sadarwa kamar Tor ko wata hanyar sirrin kudi amintacciya inda ya dace. Sirrin kudi na hanyar sadarwa na iya ɓoye haɗin IP ɗin ku; ba ya ɓoye adadin ketarewar da ke bayyane.

## Maidowa mai Zurfi da ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) **aikin da ake ci gaba da yi ne** na maidowar Zingo Labs wanda a halin yanzu ya mayar da hankali kan fayilolin wallet na Zecwallet Lite da ƙaurar tsarin wallet. README ɗinsa a halin yanzu yana jagorantar masu amfani da maidowar kuɗi zuwa zaɓin fitarwa na **Zingolib** yayin da ake ci gaba da haɓaka cikakken tallafin ZeWIF.

Yi la'akari da shi a matsayin kayan aikin software na ci gaba/na musamman maimakon hanyar maidowa ta yau da kullum. Don jumlolin dawowa da wallet na Zecwallet Lite na yau da kullum, fayilolin wallet, zcashd `wallet.dat`, da maballan kashe kudi masu zaman kansu da ake tallafawa, gwada Argos da farko. Tabbatar da duk abin da ZExCavator ya maido a cikin wallet da ake kula da shi kafin dogaro da shi.

## Maidowa na ƙwararru lokacin da ba ku da jumlolin dawowa da wallet

Idan jumlolin dawowa da wallet ko maballin sun tafi, maidowar da kai ke sarrafawa ba za ta iya farawa ba. Wasu mutane a wannan matsayi suna amfani da kamfanin maidowa na ƙwararru don kalmomin sirri da aka manta, gazawar kayan aiki, ko faifai da ba a iya karantawa.

Wannan hanyar ba daidai take da maido da jumlolin dawowa da wallet da kuke da su ba. Kada ku ba kowa da ke ba da tayin "maido" gare ku jumlolin dawowa da wallet mai aiki. Sifar zamba ta wannan sabis ɗin ta zama ruwan dare.

[Unciphered](https://unciphered.com) kamfani ne da ke yin wannan aikin a ciki kuma an yi magana game da shi a wurare kamar Wired. Sabis ne na maidowar crypto na gaba ɗaya, ba kayan aikin software na musamman na Zcash ba, kuma suna cajin kuɗi don aikin. ZecHub ba ya amincewa da kowane kamfanin maidowa. Idan kun bi wannan hanyar, tabbatar da yankin yanar gizo na hukuma da kanku kuma ɗauka cewa duk wanda ya fara aika muku da saƙo ɗan zamba ne.

Idan kuna da jumlolin dawowa da wallet ko maballin kashe kudi mai aiki har yanzu, fara da hanyar maidowa na kai kamar Zkool ko Argos a kan na'urar ku a maimakon haka.

## Ba a ƙara kula da YWallet ba

YWallet shi ne kayan aikin software na maidowa da aka ba da shawara a wannan shafi na dogon lokaci, kuma tsofaffin jagorori da yawa har yanzu suna nuni gare shi.

Mai habbaka manhajar sa yanzu ya bayyana cewa YWallet ba ya ƙara tallafawa Zcash tun daga sabuntawar Ironwood kuma yana jagorantar masu amfani da Zcash zuwa **Zkool**, magajin da ake kula da shi. Kiyaye tsoffin kayan jumlolin dawowa da wallet/maballi na YWallet, amma kada ku fara sabuwar ƙaurar Zcash a cikin YWallet.

Idan kuna da kayan maidowar Zcash daga YWallet, maido da shi a cikin Zkool ta amfani da hanyar jumlolin dawowa da wallet/maballi da ake tallafawa da ke sama.

## Shafukan da suka dace

- [Wallet](/using-zcash/wallets) - waɗanne wallet ake kula da su da shirye-shiryensu na Ironwood, gami da Argos
- [Ironwood](/zcash-tech/ironwood) - abin da haɓakawar ta canza da kuma dalilin da kuɗi ke ƙaura
- [Sakon Sirri](/using-zcash/memos) - yadda rufaffiyar sakonni ke aiki
- [Viewing Key](/zcash-tech/viewing-keys) - shiga karatu kawai ba tare da ikon kashe kuɗi ba
- [Node ɗin Lightwallet](/zcash-tech/lightwallet-nodes) - adireshoshin karshen lightwalletd na jama'a Argos za su iya amfani da su
- [Argos jagorar mai amfani](https://argos.sovright.com/guide.html) - bayanin hukuma daga Sovright
- [Naomi Brockwell kan kayan aikin software na maidowa](https://x.com/naomibrockwell/status/2079146521405333526) - Argos bayani da bayani kan maidowa na ƙwararru
