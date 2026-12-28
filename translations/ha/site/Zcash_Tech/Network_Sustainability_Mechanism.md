<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Network_Sustainability_Mechanism.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Tsarin Dorewar Sadarwa (NSM)

> NSM ya kasance wani ɓangare na yarjejeniyar nodes na Zcash tun lokacin da aka kunna [NU7](./NU7.md) a Mainnet, tubalin bayanai na 3,543,405, a ranar 6 ga Nuwamba, 2026. Ana ware kudaden sarrafa mu'amalar yanzu; za a fara mayar da su ga masu hakar ma'adinan crypto a tubalin bayanai na 8,939,664 (ana hasashen kusan Fabrairu 2031).

Abin da za ku koya: abin da Tsarin Dorewar Sadarwa ke yi, nawa daga cikin kudin sarrafa mu'amalar kowane tubalin bayanai yake cirewa, inda wannan ZEC yake zuwa, yaushe kuma da wane sauri yake dawowa a matsayin ladan tubalin bayanai, da kuma dalilin da ya sa iyakar ZEC miliyan 21 da jadawalin rage ladan toshe da rabi ba su canza ba.

Tsarin Dorewar Sadarwa (NSM) tarin dokokin yarjejeniyar nodes ne da ke cire wasu ZEC daga zagayawa, sannan ya biya su ga masu hakar ma'adinan crypto daga baya, a hankali cikin shekaru da dama. NU7 ya aiwatar da sassa biyu na tsarin: [ZIP 235](https://zips.z.cash/zip-0235), wanda ke cire kashi 60% na kudin sarrafa mu'amalar kowane tubalin bayanai daga zagayawa, da kuma [ZIP 237](https://zips.z.cash/zip-0237), wanda ke mayar da ZEC da aka cire a kan tallafin tubalin bayanai na yau da kullum bisa tsari mai santsi. An kunna duka biyun ta [ZIP 259](https://zips.z.cash/zip-0259).

Dalilin da ya sa wannan yake da muhimmanci. Zcash yana biyan kuɗin tsaronsa da sabbin ZEC a kowane tubalin bayanai, kuma wannan tallafi yana raguwa da rabi kusan duk bayan shekaru huɗu. Idan ya yi ƙanƙanta, masu hakar ma'adinan crypto za su dogara galibi da kudin sarrafa mu'amalar. NSM mataki ne na farko zuwa wannan makoma: yana adana wani ɓangare na kudin sarrafa mu'amalar na yau kuma yana biya su ga masu hakar ma'adinan crypto na gaba, ba tare da ƙara iyakar wadatar kuɗi ko canza jadawalin rage ladan toshe da rabi da mutane suka riga suka dogara da shi ba.

## Taƙaitaccen bayani

- **Cirewa ([ZIP 235](https://zips.z.cash/zip-0235)):** A kowane tubalin bayanai, kashi 60% na jimillar kudin sarrafa mu'amalar (ana zagayawa ƙasa, don amfanin mai hakar ma'adinan crypto) yana fita daga zagayawa. Mai hakar ma'adinan crypto yana riƙe da sauran kashi 40%.
- **Ma'aunin Darajar NSM:** Jimillar da ake sabuntawa a fili ta ZEC da aka cire daga zagayawa amma ba a mayar da su ba tukuna. Wannan bayanin yarjejeniyar nodes ne, ba pool da kowa zai iya kashewa ba.
- **Asalin kuɗin:** A lokacin kunna NU7, ma'aunin ya fara da **368.58445520 ZEC**, wato ladan tubalin bayanai da kudin sarrafa mu'amalar da masu hakar ma'adinan crypto na farko suka bari ba a karɓa ba kafin NU6.
- **Mayarwa ([ZIP 237](https://zips.z.cash/zip-0237)):** Daga tubalin bayanai na **8,939,664**, kowane tubalin bayanai yana ƙara wani kaso tsayayye (0.00001375%) na ma'aunin zuwa tallafin tubalin bayanai. Wannan yana biyan kusan rabin ma'aunin a kowane zangon rage ladan toshe da rabi na shekaru huɗu.
- **Abin da ya kasance yadda yake:** Jadawalin rage ladan toshe da rabi, da kuma iyakar ZEC ZEC miliyan 21. Idan ma'aunin ya taɓa zama sifili, fitar da kuɗi zai bi daidai tsohon jadawali.

## Misalin gani

Ku yi tunanin kwalbar ajiya a gefen wurin biyan kuɗi. Duk lokacin da aka haƙo tubalin bayanai, kashi 60% na tukuicin (kudin sarrafa mu'amalar) yana shiga kwalbar maimakon aljihun mai hakar ma'adinan crypto. Babu wanda zai iya cire kuɗi daga kwalbar da hannu. Daga 2031 zuwa gaba, ana ƙara ƙaramin kaso tsayayye na duk abin da ke cikin kwalbar ga ladan kowane tubalin bayanai, don haka kwalbar tana zubewa a hankali: kusan rabinta duk bayan shekaru huɗu, daidai da zagayowar rage ladan toshe da rabi.

## Yadda cirewa ke aiki (ZIP 235)

- Dokar tana aiki ga kowane tubalin bayanai, ba ga kowace mu'amala ba. Ga tubalin bayanai da jimillar kudin sarrafa mu'amalar sa ta kai `F` (a zatoshi), adadin da aka cire shi ne `floor(6 × F / 10)`, kuma mai hakar ma'adinan crypto zai iya karɓar `F` in an cire wannan adadin.
- Ana yin zagayawa sau ɗaya ga tubalin bayanai gaba ɗaya, kuma koyaushe don amfanin mai hakar ma'adinan crypto. Yin zagayawa ga kowace mu'amala zai cire ƙasa da kashi 60% idan aka tara (kudin sarrafa mu'amalar guda biyu na zatoshi 1 kowanne za su bayar da 0 kowanne).
- Misali: Idan mu'amalolin tubalin bayanai suka biya zatoshi 50,000 (0.0005 ZEC) a matsayin kudin sarrafa mu'amalar, za a cire zatoshi 30,000 kuma a biya mai hakar ma'adinan crypto 20,000. Idan kudin sarrafa mu'amalar tubalin bayanai ya kai zatoshi 15, za a cire 9 kuma a biya mai hakar ma'adinan crypto 6.
- Ba a buƙatar wani fage a cikin mu'amala. Kowane node yana ƙididdige adadin daga kudin sarrafa mu'amalar da ya riga ya tantance, kuma [ZIP 236](https://zips.z.cash/zip-0236) yana sa mu'amalar coinbase ta nemi daidai abin da ake bin mai hakar ma'adinan crypto, don haka mai hakar ma'adinan crypto ba zai iya cire ƙasa ko karɓar fiye da abin da ya dace ba.
- Girman: ZIP 235 ya ƙiyasta cewa, bisa zirga-zirgar kafin NU7, kudin sarrafa mu'amalar zai kai kusan 370 ZEC a shekara, don haka za a cire kusan 222 ZEC a shekara. A yau kudin sarrafa mu'amalar ƙanana ne idan aka kwatanta da tallafin tubalin bayanai, shi ya sa marubutan suka yi tsammanin ba zai yi tasiri sosai ga masu hakar ma'adinan crypto ba.

### Duba tubalin bayanai na farko na NU7

A tsayin Mainnet na **3,543,405**, tallafin da aka tsara shi ne 0.52083333 ZEC. Mai binciken yana nuna 0.45953334 ZEC a cikin fitarwar coinbase da ƙarin 0.51903333 ZEC a cikin wadatar kuɗin da aka fitar. Za ku iya daidaita waɗannan adadi ukun ta amfani da kudin sarrafa mu'amalar tubalin bayanan da hanyoyin tallafi. ZEC ɗaya daidai yake da zatoshi 100,000,000. [Taƙaitaccen bayanin tubalin bayanai](https://api.blockchair.com/zcash/dashboards/block/3543405) ([ZecBlock](https://api.zecblock.com/v1/network/accounting/history?before=3543406&limit=2))

| Abin da ya faru a wannan tubalin bayanai | Zatoshi |
| --- | ---: |
| Kudin sarrafa mu'amalar da mu'amaloli shida marasa coinbase suka biya | 300,000 |
| Kudin sarrafa mu'amalar da aka ƙara wa ma'aunin NSM (60%) | 180,000 |
| Kudin sarrafa mu'amalar da aka biya wa mai hakar ma'adinan crypto (ragowar 40%) | 120,000 |
| Fitarwar coinbase ta farko, rabon tallafin 41,666,668 na mai hakar ma'adinan crypto da kudin sarrafa mu'amalar sa | 41,786,668 |
| Fitarwar coinbase ta biyu, rafin tallafin Zcash Community Grants | 4,166,666 |
| Tallafin da aka ƙirga a ma'ajiyar kulle ta asusun ci gaba | 6,249,999 |

Jimillar fitarwar biyu ita ce **zatoshi 45,953,334**. Ana tara kuɗin ma'ajiyar kulle daban a cikin bayanin yarjejeniyar nodes. Tubalin bayanan ya fitar da sabbin zatoshi 52,083,333, sannan ya cire zatoshi 180,000 na kudin sarrafa mu'amalar da suka riga suka kasance a zagayawa. Saboda haka wadatar kuɗin da aka fitar ta ƙaru da **zatoshi 51,903,333**. [Coinbase fitarwa](https://api.blockchair.com/zcash/raw/transaction/e3ae207bcfe28f6ed6cc7a7a9698df3632f3fd716bcd86a34fabd37c56931c8c) ([ZecBlock](https://api.zecblock.com/v1/transactions/e3ae207bcfe28f6ed6cc7a7a9698df3632f3fd716bcd86a34fabd37c56931c8c)) da [dokokin rafin tallafi](https://zips.z.cash/zip-0214)

Don duba sakamakon, buɗe tubalin bayanan da aka warware, sannan ku nemo `chainSupply.valueDeltaZat`. Shigarwar `lockbox` a cikin `valuePools` tana nuna ƙarin ma'ajiyar kulle a cikin `valueDeltaZat`. Don kwatantawa, tubalin bayanai na 3,620,000 yana ɗauke da mu'amalar coinbase kawai. Ba shi da kudin sarrafa mu'amalar, kuma wadatar kuɗin da aka fitar ta ƙaru da dukkan zatoshi 52,083,333. [Tubalin bayanan kunna tsarin da aka warware](https://api.blockchair.com/zcash/raw/block/3543405) da kuma [tubalin bayanan da aka warware mai kudin sarrafa mu'amala sifili](https://api.blockchair.com/zcash/raw/block/3620000) ([ZecBlock](https://api.zecblock.com/v1/network/accounting/history?before=3620001&limit=2))

## Yadda mayarwa ke aiki (ZIP 237)

- **Ma'aunin.** `NSMValueBalance` yana farawa da 368.58445520 ZEC (zatoshi 36,858,445,520) lokacin kunna NU7. Kowane tubalin bayanai yana ƙara abin da ZIP 235 ya cire, sannan ya rage abin da aka mayar. Tubalin bayanan da zai sa ma'aunin ya zama ƙasa da sifili ba ya inganta.
- **Inda asalin kuɗin ya fito.** Kafin NU6, mu'amalar coinbase na iya karɓar ƙasa da cikakken ladan tubalin bayanai da kudin sarrafa mu'amalar. A cikin tubalan bayanai 2,726,400 na farko na chain, masu hakar ma'adinan crypto sun bar 368.58445520 ZEC ba a karɓa ba: tallafin da aka tsara har zuwa wannan tsayin shi ne 15,750,000 ZEC, kuma wadatar kuɗin da aka fitar ita ce 15,749,631.41554480 ZEC. ZIP 237 ya sanya wannan darajar cikin NSM domin a biya ta maimakon a rasa.
- **Ba za a fara mayarwa ba sai tubalin bayanai na 8,939,664.** Tsakanin NU7 da wannan tsayin, ma'aunin yana ƙaruwa kawai.
- **Tsarin lissafi.** Daga tubalin bayanai na 8,939,664, ana ƙara `ceiling(0.0000001375 × NSMValueBalance)` a kan tallafin kowane tubalin bayanai, ana ƙididdige shi daga ma'aunin bayan tubalin bayanan da ya gabata. Ƙaramin kaso shi ne `floor(LN2_SCALED / HalvingInterval) / 10^10` = 1375 / 10,000,000,000, tare da tazarar rage ladan toshe da rabi ta NU7 ta tubalan bayanai 5,040,000.
- **Dalilin wannan ƙaramin kaso.** `(1 − 0.0000001375)^5,040,000 ≈ 0.5`, don haka idan ba a ƙara cire wani sabon abu ba, ana mayar da kusan rabin ma'aunin a kowane zangon rage ladan toshe da rabi. Wannan raguwar ƙa'ida ce ta ninka, wadda ake amfani da ita ga ma'aunin NSM kawai, a kan matakan rage ladan toshe da rabi da ba su canza ba.
- **Misalin lissafi.** Idan ma'aunin har yanzu ya ƙunshi asalin kuɗin ZEC 368.58 kawai a tubalin bayanai na 8,939,664, tubalin bayanai na farko zai mayar da zatoshi 5,069 (kusan 0.00005 ZEC), wato kusan 0.175 ZEC a rana idan ana da tubalan bayanai 3,456 a rana. A zahiri, adadin zai fi haka gwargwadon kudin sarrafa mu'amalar da aka cire kafin lokacin.
- **Dalilin tubalin bayanai na 8,939,664.** ZIP 237 ya zaɓi wannan tsayi ta ƙa'ida tsayayye, ba tare da la'akari da ainihin adadin da aka cire ba: tubalin bayanai na farko bayan rage ladan toshe da rabi na uku (tubalin bayanai na 6,132,390, ana hasashen kusan Nuwamba 2028) inda amfani da kaso na NSM ga dukkan ZEC da ba a tsara fitar da su ba tukuna zai biya ƙasa da tallafin tubalin bayanai na yau da kullum (0.26041666 ZEC a wannan zangon). Ƙuri'un masu riƙe da NU7 da na al'umma ba su cimma matsaya ɗaya kan lokacin da ya kamata a fara mayarwa ba, don haka ZIP 259 ya yi amfani da wannan wurin da tallafin NSM ya fara yin ƙasa da na yau da kullum.

## Abin da bai canza ba

- **Jadawalin rage ladan toshe da rabi.** ZIP 237 ya kiyaye matakan rage ladan toshe da rabi na shekaru huɗu. Madadin da aka ƙi, [ZIP 234](https://zips.z.cash/zip-0234), da ya maye gurbinsu da tsarin fitar da kuɗi mai santsi; ƙuri'un Agusta da Satumba 2026 na NU7 sun tambayi ko a kiyaye rage ladan toshe da rabi ko a daidaita fitar da kuɗi, kuma NU7 ya fitar da tsarin da ke kiyaye rage ladan toshe da rabi.
- **Iyakar wadatar kuɗi.** Jimillar wadatar kuɗin da aka fitar da Ma'aunin Darajar NSM suna ƙaruwa da daidai adadin tallafin tubalin bayanai da aka tsara a kowane tubalin bayanai, don haka fitar da kuɗi ba zai taɓa wuce iyakar ba. A zahiri, iyakar ta ragu kaɗan: zagayawar da ZIP 218 ya yi ga tallafin bayan NU7 ta rage jimillar fitar da kuɗi da kusan 0.50 ZEC, kuma NSM ba ya mayar da wannan gibin.
- **Cirewa bisa son rai.** Ba a aiwatar da [ZIP 233](https://zips.z.cash/zip-0233) ba, wanda zai ba kowa damar aika ZEC zuwa NSM ta hanyar fage na musamman a mu'amala, a cikin NU7. A yau kudin sarrafa mu'amalar ne kaɗai tushen cirewa. ZIP 237 ya ba ZIPs na gaba damar ƙara wasu hanyoyin.
- **Sirrin kudi.** Ana ƙididdige ma'aunin da ƙarin tallafin daga bayanan da suka riga sun kasance a fili, don haka NSM ba ya bayyana wani sabon bayani game da mu'amaloli.

## Kurakurai da aka saba yi

- **…An ƙone kashi 60% na kudin sarrafa mu'amalar.…** Ba na dindindin ba ne. Ba kamar ƙonawa ba (EIP-1559 na Ethereum shi ne misalin da aka saba kwatantawa da shi), ana bin diddigin ZEC da aka cire, sannan a mayar da su ga masu hakar ma'adinan crypto na gaba.
- **…NSM yana buga ƙarin ZEC.…** A'a. Yana mayar da darajar da aka cire ko ba a taɓa karɓa ba kawai; jimillar fitar da kuɗi tana nan a ƙarƙashin iyakar da ake da ita.
- **…An fara mayar da kuɗi.…** Ba tukuna ba. Har sai tubalin bayanai na 8,939,664, ma'aunin zai ci gaba da taruwa kawai.
- **…NSM wani asusu ne da wani ke sarrafawa.…** A'a. Lamba ce a cikin bayanin yarjejeniyar nodes, kuma darajar tana fita daga cikinsa ne kawai ta tsarin lissafin tallafin tubalin bayanai.
- **…An daina rage ladan toshe da rabi.…** A'a. Wannan shi ne tsarin ZIP 234, wanda NU7 bai aiwatar ba.

## Ma'anar kalmomi

| Kalma | Ma'anarta cikin sauƙaƙan Hausa |
|---|---|
| Network Sustainability Mechanism (NSM) | Dokokin yarjejeniyar nodes da ke cire ZEC daga zagayawa, sannan su mayar da su ga masu hakar ma'adinan crypto daga baya |
| NSM Value Balance | Jimillar ZEC da aka cire daga zagayawa (ko ba a taɓa karɓa ba) amma ba a mayar da su ba tukuna |
| Removal from circulation | Cire ZEC daga wadatar kuɗin da aka fitar zuwa Ma'aunin Darajar NSM; tun daga NU7 wannan yana nufin kashi 60% na kudin sarrafa mu'amalar kowane tubalin bayanai |
| Reissuance | Biyan ZEC daga Ma'aunin Darajar NSM a matsayin ƙarin tallafin tubalin bayanai, daga tubalin bayanai na 8,939,664 |
| Issued Supply | Dukkan ZEC da ke cikin rukunonin darajar kuɗi na chain; ba ta haɗa da Ma'aunin Darajar NSM |
| Block subsidy | Sabbin ZEC da ake ƙirƙira a kowane tubalin bayanai, ana rabawa tsakanin mai hakar ma'adinan crypto da rafukan asusun ci gaba |
| Halving interval | Adadin tubalan bayanai tsakanin raguwar ladan toshe da rabi: 5,040,000 tun daga NU7 (kusan shekaru huɗu idan tubalan bayanai suna zuwa duk bayan daƙiƙa 25) |

## Tambayoyin da ake yawan yi

**Nawa ne ke cikin NSM a yau?** Asalin kuɗin 368.58445520 ZEC tare da kashi 60% na kudin sarrafa mu'amalar kowane tubalin bayanai tun daga tubalin bayanai na 3,543,405. Bayanin yarjejeniyar nodes ne da kowane full node ke sa ido a kai.

**Wa ke samun ZEC da aka mayar?** Ana ƙara shi ga tallafin tubalin bayanai, don haka ana raba shi kamar yadda aka saba: rafukan asusun ci gaba suna samun kaso tsayayye na jimillar tallafin (wanda aka tsara tare da wanda aka mayar), mai hakar ma'adinan crypto kuma yana samun ragowar.

**Yaushe za a fara mayar da kuɗi?** A tubalin bayanai na 8,939,664 a Mainnet, ana hasashen kusan Fabrairu 2031 idan tubalan bayanai suna ci gaba da matsakaicin daƙiƙa 25. A Testnet, tsayin zai bi ƙa'ida ɗaya daga tsayin kunna NU7 na Testnet.

**Shin kudin sarrafa mu'amalar zai ƙaru saboda NSM?** A'a. Yana canza inda kudin sarrafa mu'amalar ke zuwa ne, ba nawa ne mu'amala ke biya ba.

**Shin rabon 60/40 zai iya canzawa?** Sai ta hanyar wata ZIP ta gaba da sabunta dokokin Zcash. ZIP 235 ya ce za a iya sake duba rabon idan kudin sarrafa mu'amalar sun ƙaru, misali idan suka zarce tallafin tubalin bayanai.

## Gwada fahimtarku

1. Mu'amalolin tubalin bayanai sun biya zatoshi 100,000 a matsayin kudin sarrafa mu'amalar. Nawa ne mai hakar ma'adinan crypto zai riƙe?
2. Daga ina ma'aunin farawa na NSM ya fito?
3. Kusan wane kaso na ma'aunin NSM ake mayarwa a kowane zangon rage ladan toshe da rabi idan ba a ƙara cire wani sabon abu ba?
4. Me ya sa mayar da kuɗi ba ya sa jimillar fitar da kuɗi ta wuce ZEC miliyan 21 ZEC?

Amsoshi: (1) Zatoshi 40,000; an cire zatoshi 60,000; (2) ladan tubalin bayanai da kudin sarrafa mu'amalar da mu'amalolin coinbase suka bari ba a karɓa ba kafin NU6, wato 368.58445520 ZEC; (3) kusan rabin; (4) mayar da kuɗi yana biyan darajar da aka cire ko ba a taɓa karɓa ba kawai, don haka wadatar kuɗin da aka fitar da ma'aunin NSM suna ƙaruwa da daidai tallafin da aka tsara ga kowane tubalin bayanai.

### Albarkatu

[ZIP 235: Cire kashi 60% na Kudin Sarrafa Mu'amala daga Zagayawa](https://zips.z.cash/zip-0235)

[ZIP 237: Tsarin Dorewar Sadarwa: Fitar da Kuɗi da ke Kiyaye Rage Ladan Toshi da Rabi](https://zips.z.cash/zip-0237)

[ZIP 259: Aiwatar da Sabunta Dokokin Sadarwa ta NU7](https://zips.z.cash/zip-0259)

[ZIP 234: Tsarin Dorewar Sadarwa: Daidaita Fitar da Kuɗi (ba a aiwatar ba)](https://zips.z.cash/zip-0234)

[ZIP 233: Tsarin Dorewar Sadarwa: Cire Kuɗi daga Zagayawa (ba a aiwatar ba)](https://zips.z.cash/zip-0233)

[ZIP 236: Ya kamata tubalan bayanai su daidaita daidai](https://zips.z.cash/zip-0236)

## Shafuka masu alaƙa

| Shafi | Dalilin alaƙarsa |
|---|---|
| [NU7](./NU7.md) | sabunta dokokin sadarwar da ta kunna NSM |
| [Zcash Manufar Kuɗi](../start-here/zcash-monetary-policy) | jadawalin rage ladan toshe da rabi da iyakar wadatar kuɗi da NSM ke kiyayewa |
| [Abin da Tubalan Bayanai na Daƙiƙa 25 Ke Canzawa a Haƙiƙa](../research/what-25-second-blocks-actually-change) | dalilin da ya sa tallafi da tazarar rage ladan toshe da rabi suka canza a NU7 |
| [Asusun Ci Gaba](../start-here/development-fund) | yadda ake raba tallafin tubalin bayanai |
| [Mu'amaloli](../using-zcash/transactions) | yadda ake saita kudin sarrafa mu'amala |

---
