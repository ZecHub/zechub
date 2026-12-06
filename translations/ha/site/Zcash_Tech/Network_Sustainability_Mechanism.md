<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Network_Sustainability_Mechanism.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara shafi"/>
</a>

# Tsarin Dorewar Hanyar Sadarwa (NSM)

> NSM ya kasance ɓangare na yarjejeniyar nodes ta Zcash tun lokacin da aka kunna [NU7](./NU7.md) a Mainnet, a tubalin bayanai na 3,543,405, ranar 6 ga Nuwamba 2026. Ana ware kudaden sarrafa mu'amalar a yanzu; za a fara sake bayar da su ga Masu hakar ma'adinan crypto a tubalin bayanai na 8,939,664 (ana hasashen kusan Fabrairu 2031).

Abin da za ku koya: abin da Tsarin Dorewar Hanyar Sadarwa yake yi, kaso na kudin sarrafa mu'amalar kowane tubalin bayanai da yake cirewa, inda wannan ZEC yake zuwa, yaushe kuma da wane sauri yake dawowa a matsayin ladan tubalin bayanai, da kuma dalilin da ya sa iyakar miliyan 21 da jadawalin rage ladan toshe da rabi ba su canza ba.

Tsarin Dorewar Hanyar Sadarwa (NSM) rukuni ne na dokokin yarjejeniyar nodes da ke cire wani ɓangare na ZEC daga zagayawa, sannan ya mayar da shi ga Masu hakar ma'adinan crypto daga baya, a rarrabe shi cikin shekaru masu yawa. NU7 sun aiwatar da ɓangarorinsa biyu: [ZIP 235](https://zips.z.cash/zip-0235), wanda ke cire 60% na kudin sarrafa mu'amalar kowane tubalin bayanai daga zagayawa, da kuma [ZIP 237](https://zips.z.cash/zip-0237), wanda ke sake bayar da ZEC da aka cire a kan tallafin tubalin bayanai na yau da kullum, bisa lanƙwasa mai santsi. An kunna su biyun ta hanyar [ZIP 259](https://zips.z.cash/zip-0259).

Dalilin da ya sa wannan yake da muhimmanci. Zcash na biyan kuɗin tsaron sa da sabbin ZEC a kowane tubalin bayanai, kuma wannan tallafi yana raguwa da rabi kusan duk bayan shekaru huɗu. Idan ya yi ƙanƙanta, masu hakar ma'adinai za su dogara galibi da kudin sarrafa mu'amalar. NSM mataki ne na farko zuwa wannan makomar: yana adana wani ɓangare na kudin sarrafa mu'amalar yau, sannan ya biya su ga masu hakar ma'adinan nan gaba, ba tare da ƙara iyakar adadin da za a iya samarwa ba ko canza jadawalin rage ladan toshe da rabi da mutane suka riga suka dogara da shi.

## A taƙaice

- **Cirewa ([ZIP 235](https://zips.z.cash/zip-0235)):** a cikin kowane tubalin bayanai, kashi 60% na jimillar kudin sarrafa mu'amalar (an zagaye ƙasa, don fifita Mai hakar ma'adinan crypto) suna fita daga yawo. Mai hakar ma'adinan crypto yana riƙe da sauran kashi 40%.
- **Ma'aunin Ƙimar NSM:** jimillar ZEC da aka cire daga yawo kuma ba a sake bayarwa ba. Wannan yanayin yarjejeniyar nodes ne, ba pool ɗin da kowa zai iya cirewa daga ciki ba.
- **Jarin farko:** a NU7 ma'aunin ya fara da **368.58445520 ZEC**, ladan tubalin bayanai da kudin sarrafa mu'amalar da masu hakar ma'adinai na farko suka bari ba tare da karɓa ba kafin NU6.
- **Sake bayarwa ([ZIP 237](https://zips.z.cash/zip-0237)):** daga tubalin bayanai **8,939,664**, kowane tubalin bayanai yana ƙara wani kaso tsayayye (0.00001375%) na ma'aunin zuwa tallafin tubalin bayanai. Wannan yana fitar da kusan rabin ma'aunin a cikin kowane zangon rage ladan toshe da rabi na shekaru huɗu.
- **Abin da yake nan yadda yake:** tsarin rage ladan toshe da rabi, da iyakar miliyan 21 ta ZEC. Idan ma'aunin ya taɓa zama sifili, bayarwa zai bi tsohon jadawali daidai.

## Misalin gani

Ku yi tunanin tulun ajiyar kuɗi a gefen wurin karɓar kuɗi. Duk lokacin da aka haƙo tubalin bayanai, 60% na ƙarin kuɗin (kudin sarrafa mu'amalar) yana shiga tulun maimakon aljihun mai hakar ma'adinai. Babu wanda zai iya ɗebo kuɗi daga tulun da hannu. Daga 2031, ana ƙara ƙaramin kaso tsayayye na abin da ke cikin tulun zuwa ladan kowane tubalin bayanai, don haka tulun yana zubewa a hankali: kusan rabinsa duk bayan shekaru huɗu, daidai da tsarin rage ladan toshe da rabi.

## Yadda cirewa ke aiki (ZIP 235)

- Ana amfani da ƙa'idar ga kowane tubalin bayanai, ba ga kowace mu'amala ba. Ga tubalin bayanai mai jimillar kudin sarrafa mu'amalar `F` (a zatoshi), adadin da aka cire shi ne `floor(6 × F / 10)`, kuma mai hakar ma'adinai na iya nema `F` rage wannan adadin.
- Ana yin zagayawa sau ɗaya ga tubalin bayanai gaba ɗaya, kuma a ko da yaushe don amfanin mai hakar ma'adinai. Yin zagayawa ga kowace mu'amala zai cire ƙasa da 60% idan aka tara (kudin sarrafa mu'amalar zatoshi 1 guda biyu kowannensu zai bayar da 0).
- Misali: Idan mu'amalolin tubalin bayanai suka biya kudin sarrafa mu'amalar zatoshi 50,000 (0.0005 ZEC), za a cire zatoshi 30,000, mai hakar ma'adinai kuma ya samu 20,000. Idan kudin sarrafa mu'amalar tubalin bayanai zatoshi 15 ne, za a cire 9, a biya mai hakar ma'adinai 6.
- Ba a buƙatar wani fage a cikin mu'amala. Kowane node yana ƙididdige adadin daga kudin sarrafa mu'amalar da ya riga ya tantance, kuma [ZIP 236](https://zips.z.cash/zip-0236) yana sa mu'amalar coinbase ta nemi daidai abin da ya kamata a ba mai hakar ma'adinai, don haka mai hakar ma'adinai ba zai iya cire ƙasa ko neman fiye da abin da ya dace ba.
- Girman tasirin: ZIP 235 ya yi kiyasin cewa, bisa zirga-zirgar kafin NU7, ana samun kusan ZEC 370 na kudin sarrafa mu'amalar a shekara, don haka ana cire kusan ZEC 222 a shekara. A yau kudin sarrafa mu'amalar kaɗan ne idan aka kwatanta da tallafin tubalin bayanai, shi ya sa marubutan suka yi tsammanin tasirin ga masu hakar ma'adinai zai yi kaɗan.

## Yadda sake bayarwa ke aiki (ZIP 237)

- **Ma'aunin.** `NSMValueBalance` yana farawa da 368.58445520 ZEC (zatoshi 36,858,445,520) lokacin kunna NU7. Kowane tubalin bayanai yana ƙara abin da ZIP 235 ya cire, sannan ya rage abin da aka sake bayarwa. Duk tubalin bayanai da zai sa ma'aunin ya zama ƙasa da sifili ba ingantacce ba ne.
- **Inda adadin farawa ya fito.** Kafin NU6, mu'amalar coinbase na iya neman ƙasa da cikakken ladan tubalin bayanai da kudin sarrafa mu'amalar. A cikin tubalan bayanai 2,726,400 na farko na chain, masu hakar ma'adinai ba su nema ba 368.58445520 ZEC: tallafin da aka tsara zuwa wannan tsayin shi ne ZEC 15,750,000, yayin da jimillar kuɗin da aka bayar ta kai ZEC 15,749,631.41554480. ZIP 237 yana saka wannan ƙima cikin NSM domin a biya ta maimakon ta ɓace.
- **Ba za a sake bayarwa ba sai tubalin bayanai na 8,939,664.** Tsakanin NU7 da wannan tsayin, ma'aunin yana ƙaruwa ne kawai.
- **Tsarin lissafi.** Daga tubalin bayanai na 8,939,664, ana ƙara `ceiling(0.0000001375 × NSMValueBalance)` a tallafin kowane tubalin bayanai, bisa ma'aunin bayan tubalin bayanai na baya. Kason shi ne `floor(LN2_SCALED / HalvingInterval) / 10^10` = 1375 / 10,000,000,000, tare da zangon shekaru huɗu bayan NU7 mai tsawon tubalan bayanai 5,040,000.
- **Dalilin zaɓen wannan kaso.** `(1 − 0.0000001375)^5,040,000 ≈ 0.5`, don haka idan ba a ƙara cire wani sabon abu ba, ana sake bayar da kusan rabin ma'aunin a kowane zangon rage ladan toshe da rabi. Wannan raguwar ninkawa ce da ta shafi ma'aunin NSM kawai, an ɗora ta kan matakan rage ladan toshe da rabi waɗanda ba su canza ba.
- **Misalin lissafi.** Idan har yanzu ma'aunin ya ƙunshi adadin farawa na 368.58 ZEC kawai a tubalin bayanai na 8,939,664, tubalin bayanai na farko zai sake bayar da zatoshi 5,069 (kusan 0.00005 ZEC), kusan ZEC 0.175 a rana idan ana haƙo tubalan bayanai 3,456 a rana. A zahiri, lambobin za su fi haka saboda duk kudin sarrafa mu'amalar da aka cire kafin wannan lokacin.
- **Dalilin zaɓen tubalin bayanai na 8,939,664.** ZIP 237 ya zaɓe shi bisa ƙa'ida tsayayya, ba tare da la'akari da ainihin adadin da aka cire ba: Tubalin bayanai na farko bayan rage ladan toshe da rabi na uku (tubalin bayanai na 6,132,390, ana hasashen kusan Nuwamba 2028) wanda idan aka yi amfani da kaso na NSM ga dukkan ZEC da ba a tsara bayarwa ba tukuna, zai bayar da ƙasa da tallafin tubalin bayanai na yau da kullum (0.26041666 ZEC a wannan zangon). Kuri'un masu riƙe da NU7 da al'umma ba su cimma matsayar rinjaye guda ɗaya kan lokacin fara sake bayarwa ba, don haka ZIP 259 ya yi amfani da wannan matakin tsallakewa.

## Abubuwan da ba su canza ba

- **Jadawalin rage ladan toshe da rabi.** ZIP 237 ya ci gaba da matakan rage ladan toshe da rabi na kowace shekara huɗu. Wani zaɓin da aka ƙi, [ZIP 234](https://zips.z.cash/zip-0234), zai maye gurbin su da lanƙwasa mai santsi ta bayar da kuɗi; kuri'un Agusta da Satumba 2026 NU7 sun tambayi ko a kiyaye rage ladan toshe da rabi ko a daidaita bayar da kuɗi, kuma NU7 ya aiwatar da tsarin da ke kiyaye rage ladan toshe da rabi.
- **Iyakar adadin kuɗi.** Jimillar Kuɗin da Aka Bayar da Ma'aunin Darajar NSM suna ƙaruwa da daidai tallafin tubalin bayanai da aka tsara a kowane tubalin bayanai, don haka bayar da kuɗi ba zai taɓa wuce iyakar ba. A zahiri, iyakar ta ragu kaɗan: zagayawar tallafin bayan NU7 da ZIP 218 ta yi ya rage jimillar bayar da kuɗi da kusan ZEC 0.50, kuma NSM ba zai sake bayar da wannan gibin ba.
- **Cirewa bisa son rai.** [ZIP 233](https://zips.z.cash/zip-0233), wanda zai ba kowa damar aika ZEC zuwa NSM ta amfani da fage na musamman a cikin mu'amala, ba a aiwatar da shi a NU7 ba. A yau kudin sarrafa mu'amalar su ne kaɗai tushen cirewa. ZIP 237 yana ba ZIP na gaba damar ƙara wasu hanyoyin.
- **Sirrin kudi.** Ana lissafa ma'aunin da ƙarin tallafin daga ƙimomin da kowa ya riga ya gani, saboda haka NSM ba ya bayyana wani sabon abu game da mu'amaloli.

## Kuskuren da ake yawan yi

- **…Ana ƙona 60% na kudin sarrafa mu'amalar.…** Ba a dindindin ba. Ba kamar ƙona kuɗi ba (EIP-1559 na Ethereum shi ne kwatancen da aka fi amfani da shi), ana bin diddigin ZEC da aka cire, sannan a sake bayar da shi ga masu hakar ma'adinai na nan gaba.
- **…NSM yana buga ƙarin ZEC.…** A'a. Yana sake bayar da ƙimar da aka cire ko ba a taɓa nema ba kawai; jimillar bayar da kuɗi tana nan ƙasa da iyakar da ake da ita.
- **…An fara sake bayarwa.…** Ba tukuna ba. Har zuwa tubalin bayanai na 8,939,664, ma'aunin yana ci gaba da taruwa kawai.
- **…NSM asusu ne da wani ke iko da shi.…** A'a. Lamba ce a cikin yanayin yarjejeniya, kuma ƙima tana fita daga gare ta ne ta hanyar tsarin tallafin tubalin bayanai kawai.
- **…An kawar da rage ladan toshe da rabi.…** A'a. Wannan shi ne tsarin ZIP 234, wanda NU7 bai aiwatar ba.

## Ƙamus

| Kalma | Ma'anarta a sauƙaƙe |
|---|---|
| Network Sustainability Mechanism (NSM) | Dokokin yarjejeniya da ke cire ZEC daga zagayawa, sannan su sake bayar da shi ga masu hakar ma'adinai daga baya |
| NSM Value Balance | Jimillar ZEC da aka cire daga zagayawa (ko ba a taɓa nema ba) amma ba a sake bayarwa ba tukuna, wadda ake sabuntawa akai-akai kuma kowa na iya gani |
| Removal from circulation | Fitar da ZEC daga kuɗin da aka bayar zuwa Ma'aunin Darajar NSM; tun daga NU7, wannan shi ne 60% na kudin sarrafa mu'amalar kowane tubalin bayanai |
| Reissuance | Biyan ZEC daga Ma'aunin Darajar NSM a matsayin ƙarin tallafin tubalin bayanai, daga tubalin bayanai na 8,939,664 |
| Issued Supply | Dukkan ZEC da ke cikin pools na ƙimar chain; ba ta haɗa da Ma'aunin Darajar NSM |
| Block subsidy | Sabbin ZEC da ake samarwa a kowane tubalin bayanai, ana raba su tsakanin mai hakar ma'adinai da hanyoyin asusun ci gaba |
| Halving interval | Yawan tubalan bayanai tsakanin ragin lada da rabi: 5,040,000 tun daga NU7 (kusan shekaru huɗu idan tubalan bayanai na daƙiƙa 25 ne) |

## Tambayoyin da ake yawan yi

**Nawa ne ke cikin NSM a yau?** Adadin farawa na 368.58445520 ZEC da kuma 60% na kudin sarrafa mu'amalar kowane tubalin bayanai tun daga tubalin bayanai na 3,543,405. Yanayin yarjejeniya ne da kowane full node ke bibiyarsa.

**Wa ke samun ZEC da aka sake bayarwa?** Ana ƙara shi ga tallafin tubalin bayanai, saboda haka ana raba shi kamar yadda aka saba: Hanyoyin asusun ci gaba suna samun ƙayyadadden kaso na jimillar tallafin (wanda aka tsara tare da wanda aka sake bayarwa), mai hakar ma'adinai kuma yana samun ragowar.

**Yaushe za a fara sake bayarwa?** A tubalin bayanai na 8,939,664 a Mainnet, ana hasashen kusan Fabrairu 2031 idan matsakaicin tazarar tubalan bayanai ta kasance daƙiƙa 25. A Testnet, tsayin zai bi ƙa'ida iri ɗaya tun daga tsayin kunna NU7 na Testnet.

**Shin NSM zai sa kudin sarrafa mu'amalar su ƙaru?** A'a. Yana canza inda kudin sarrafa mu'amalar ke zuwa ne, ba adadin da ake biya a kowace mu'amala ba.

**Shin rabon 60/40 zai iya canzawa?** Sai ta hanyar ZIP da sabunta dokokin Zcash na gaba. ZIP 235 ya ce za a iya sake duba rabon idan kudin sarrafa mu'amalar sun ƙaru, misali idan suka wuce tallafin tubalin bayanai.

## Gwada fahimtar ku

1. Mu'amalolin wani tubalin bayanai sun biya zatoshi 100,000 na kudin sarrafa mu'amalar. Nawa ne mai hakar ma'adinai yake riƙewa?
2. Daga ina ma'aunin farawa na NSM ya fito?
3. Idan ba a cire wani sabon abu ba, kusan wane kaso na ma'aunin NSM ake sake bayarwa a kowane zangon rage ladan toshe da rabi?
4. Me ya sa sake bayarwa ba ya sa jimillar bayar da kuɗi ta wuce ZEC miliyan 21 ZEC?

Amsoshi: (1) Zatoshi 40,000; an cire 60,000; (2) Ladan tubalin bayanai da kudin sarrafa mu'amalar da mu'amalolin coinbase ba su nema ba kafin NU6, wato 368.58445520 ZEC; (3) Kusan rabin; (4) Sake bayarwa yana biyan ƙimar da aka cire ko ba a taɓa nema ba kawai, don haka jimillar kuɗin da aka bayar tare da ma'aunin NSM suna ƙaruwa da daidai tallafin da aka tsara a kowane tubalin bayanai.

### Bayanai

[ZIP 235: Cire 60% na Kudin Sarrafa Mu'amaloli Daga Zagayawa](https://zips.z.cash/zip-0235)

[ZIP 237: Tsarin Dorewar Hanyar Sadarwa: Bayar da Kuɗi da ke Kiyaye Rage Ladan Toshi da Rabi](https://zips.z.cash/zip-0237)

[ZIP 259: Aiwatar da Sabunta Dokokin Zcash ta NU7](https://zips.z.cash/zip-0259)

[ZIP 234: Tsarin Dorewar Hanyar Sadarwa: Daidaita Bayar da Kuɗi (ba a aiwatar ba)](https://zips.z.cash/zip-0234)

[ZIP 233: Tsarin Dorewar Hanyar Sadarwa: Cire Kuɗi Daga Zagayawa (ba a aiwatar ba)](https://zips.z.cash/zip-0233)

[ZIP 236: Tubalan bayanai su daidaita daidai](https://zips.z.cash/zip-0236)

## Shafuka Masu Alaƙa

| Shafi | Dalilin alaƙarsa |
|---|---|
| [NU7](./NU7.md) | Sabunta dokokin hanyar sadarwa da ya kunna NSM |
| [Zcash Manufar Bayar da Kuɗi](../start-here/zcash-monetary-policy) | Jadawalin rage ladan toshe da rabi da iyakar adadin kuɗi da NSM ke kiyayewa |
| [Abin da Tubalan Bayanai na Daƙiƙa 25 Ke Canzawa a Haƙiƙa](../research/what-25-second-blocks-actually-change) | Dalilin da ya sa tallafi da zangon rage ladan toshe da rabi suka canza a NU7 |
| [Asusun Ci Gaba](../start-here/development-fund) | Yadda ake raba tallafin tubalin bayanai |
| [Mu'amaloli](../using-zcash/transactions) | Yadda ake saita kudin sarrafa mu'amalar |

---
