<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU6.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# NU6

> NU6 ya fara aiki a Zcash mainnet a tubalin bayanai na 2,726,400 (23 ga Nuwamba, 2024 UTC).

Abin da za ku koya: yadda Zcash ke ci gaba da samar da kuɗin ci gabanta bayan rage ladan toshe da rabi, dalilin da ya sa ta ware wani asusun ajiyar kuɗi alhali ba ta san yadda za ta kashe shi ba tukuna, da yadda ta sa adadin jimillar ZEC ya zama abin iya hasashe daidai.

NU6 sabunta dokokin Zcash (Zcash [network upgrade](../start-here/network-upgrades)) ce, wadda aka aiwatar ta hanyar [ZIP 253](https://zips.z.cash/zip-0253), kuma ta fara aiki a mainnet a Nuwamba 2024 a tubalin bayanai na 2,726,400. Sabuntawar kuɗi ce kuma ta [development-funding](../start-here/development-fund): ta ci gaba da ware wani kaso na tallafin tubalin bayanai don ci gaba bayan rage ladan toshe da rabi na Nuwamba 2024, ta kafa asusun ajiyar kuɗi a cikin protocol domin al'umma ta yanke shawarar yadda za a yi amfani da shi a nan gaba, kuma ta tsaurara yadda ake ƙirga sabbin ZEC. Dukansu Electric Coin Company da Zcash Foundation sun amince da NU6.

Dalilin da ya sa wannan yake da muhimmanci. An tsara [Development Fund](../zcash-tech/canopy) na Zcash zai ƙare kusan lokacin rage ladan toshe da rabi na Nuwamba 2024, wanda shi ne na biyu a tarihinta. NU6 ta ci gaba da wannan tallafin kuɗi, amma maimakon a ba da duk kuɗaɗen ga waɗanda aka riga aka zaɓa, ta ajiye wani kaso a cikin protocol domin al'umma ta yanke shawarar abin da za a yi da shi daga baya. Haka kuma ta rufe wani gibi na ɓoye a lissafin kuɗi, don a iya hasashen ainihin jimillar ZEC da za ta taɓa wanzuwa.

## A taƙaice

- NU6 ta fara aiki a mainnet a tubalin bayanai na 2,726,400 (23 ga Nuwamba, 2024 UTC), kuma an aiwatar da ita ta hanyar ZIP 253.
- Ta ci gaba da tura kashi 20% na tallafin tubalin bayanai zuwa ci gaba bayan rage ladan toshe da rabi na Nuwamba 2024: kashi 8% zuwa Zcash Community Grants (ZCG), kashi 12% kuma zuwa sabon Deferred Dev Fund Lockbox (ZIP 2001).
- Lockbox ɗin asusun ajiyar kuɗi ne na cikin protocol wanda ba a ayyana mai kashe kuɗin ba — NU6 ta bar tsarin tafiyar da mulki a buɗe da gangan, sannan NU6.1 (2025) ya amsa tambayar daga baya.
- ZIP 236 yanzu yana buƙatar kowace mu'amalar coinbase ta daidaita daidai, don haka masu hakar ma'adinan crypto ba za su iya karɓar ƙasa da abin da ya kamata su samu su ƙona ZEC bisa kuskure ba; yanzu ana iya hasashen jimillar kuɗaɗen da za su wanzu nan gaba daidai.
- Ba a taɓa ma'aunin kuɗi, sirrin kudi, ko ƙa'idojin mu'amala ba: NU6 sabuntawa ce ta kuɗin tallafi da lissafi.

## Misali na gani

Ku yi tunanin NU6 a matsayin iyali da ke ba masu gina musu gida alawus na dindindin, kuma ta san cewa ranar biyan kuɗi za ta zo ƙarshe. Maimakon dakatar da biyan kuɗi, NU6 ta raba alawus ɗin gida biyu: wani ɓangare yana ci gaba da zuwa ga kwamitin tallafin kuɗi na al'umma, wani ɓangare kuma yana shiga cikin akwati na iyali wanda ba a sanar da hanyar buɗe shi ba tukuna. Akwatin yana riƙe da kuɗin har sai iyalin sun amince daga baya kan ƙa'idojin buɗe shi — wannan yarjejeniya ita ce NU6.1.


## Abin da NU6 ta sauya

NU6 ta ci gaba da aika kashi 20% na tallafin tubalin bayanai zuwa kuɗin tallafin ci gaba bayan rage ladan toshe da rabi na Nuwamba 2024, ƙa'idar da aka bayyana a cikin [ZIP 1015](https://zips.z.cash/zip-1015). Ta raba wannan kaso na 20% gida biyu.

1. Kashi 8% na tallafin tubalin bayanai yana zuwa ga Zcash Community Grants (ZCG), wanda ke tallafa wa ayyukan da al'umma ke yi kuma domin amfanin al'umma.
2. Kashi 12% yana shiga sabon lockbox na cikin protocol, inda za a ajiye shi don amfanin da al'umma za ta yanke shawara a kai nan gaba.

Sauran tallafin tubalin bayanai, tare da kuɗin sarrafa mu'amaloli, suna zuwa ga masu hakar ma'adinan crypto da ke tabbatar da tsaron cibiyar sadarwar. NU6 ta kuma sabunta ƙa'idojin hanyoyin kuɗin tallafi da asusun kuɗin ci gaba da ake da su (ZIP 207 da ZIP 214) domin su dace da wannan sabon tsari.

![NU6 development-fund split: 20 percent of the block subsidy goes to development, with 8 percent to Zcash Community Grants and 12 percent into the Deferred Dev Fund Lockbox](/content-images/nu6-dev-fund-split-08bc73e317.webp)

## Lockbox ɗin da aka jinkirta

Kason 12% shi ne sabon ra'ayi a cikin NU6. Maimakon a biya shi zuwa adireshin karɓar kuɗi na wani, ana saka wannan ƙimar kai tsaye cikin wani pool na cikin protocol mai suna Deferred Dev Fund Lockbox, wanda aka bayyana a cikin [ZIP 2001](https://zips.z.cash/zip-2001).

1. Lockbox ɗin sabon nau'in hanyar kuɗin tallafi ne (DEFERRED_POOL), inda ƙimar ladan tubalin bayanai ke shiga cikin protocol ɗin kansa, ba ga wani mutum ko ƙungiya ba.
2. Cibiyar sadarwar tana bin diddigin sa a matsayin ma'aunin pool na ƙimar chain na kansa, kamar yadda take bin diddigin ma'aunin rukunin ZEC masu kariya ta sirri.
3. NU6 ta ƙirƙiri lockbox ɗin da gangan amma ta bar babbar tambayar a buɗe: Wane ne ke kula da waɗannan kuɗaɗe, kuma yaya za a saki su?

Daga baya [NU6.1](../zcash-tech/nu6-1) ya amsa wannan tambayar, inda ya tsara tsarin tafiyar da mulki: ya ci gaba da tura kashi 8% na tallafin tubalin bayanai zuwa Zcash Community Grants kuma ya karkatar da kashi 12% zuwa asusun da masu riƙe da kuɗi ke sarrafawa, wanda aka ciyar da shi daga lockbox.

## Daidaita lissafin kuɗi

NU6 ta kuma rufe wani gibi a lissafin yadda ake ƙirƙirar sabbin ZEC, kamar yadda aka bayyana a cikin [ZIP 236](https://zips.z.cash/zip-0236). Mu'amalolin Coinbase mu'amaloli ne na musamman da ke biyan sabbin ZEC da kuɗin sarrafa mu'amaloli na kowane tubalin bayanai.

1. Kafin NU6, mu'amalar coinbase kawai bai kamata ta nemi fiye da abin da ake bin ta ba. Mai hakar ma'adinan crypto zai iya karɓar ƙasa da cikakken tallafin, wanda hakan zai ƙona wannan ZEC a ɓoye.
2. Bayan NU6, dole ne mu'amalar coinbase ta daidaita daidai: Jimillar ƙimar abin da aka fitar dole ta yi daidai da tallafin mai hakar ma'adinan crypto tare da kuɗin sarrafa mu'amaloli, ba ƙari ba kuma ba ƙasa ba.
3. Tun da masu hakar ma'adinan crypto ba za su iya karɓar ƙasa da abin da ya kamata su samu su ƙona ZEC bisa kuskure ba, yanzu ana iya hasashen ainihin jimillar ZEC da za ta taɓa wanzuwa.

![Coinbase balancing before and after NU6: before, coinbase could under-claim and burn ZEC so supply was not exactly predictable. After, coinbase must balance exactly so issuance is exactly predictable](/content-images/nu6-coinbase-balance-0fa2394799.webp)

## Yadda tsarin kuɗin tallafi ya bunƙasa

NU6 wani babi ne a cikin dogon tarihin yadda Zcash ke biyan kuɗin ci gabanta.

1. Canopy (2020) ya kawo ƙarshen ladan waɗanda suka kafa shi na asali, kuma ya ƙirƙiri [development fund](../start-here/development-fund).
2. NU6 (Nuwamba 2024) ya sake tsara wannan kuɗin tallafi bayan rage lada da rabi na biyu, kuma ya kafa Deferred Dev Fund Lockbox, inda aka ajiye wani kaso na sabbin kuɗaɗen da ake fitarwa domin tallafin da al'umma za ta yanke shawara a kai nan gaba.
3. NU6.1 (2025) ya amsa tambayar da NU6 ya bari a buɗe: Wane ne zai kula da kuɗaɗen da aka ajiye? Ta hanyar ci gaba da tura kashi 8% na tallafin tubalin bayanai zuwa Zcash Community Grants da kuma karkatar da kashi 12% zuwa asusun da masu riƙe da kuɗi ke sarrafawa, wanda aka ciyar da shi daga lockbox.

![How Zcash funding evolved: Canopy created the development fund, NU6 set up the lockbox, and NU6.1 set the rules for who controls it](/content-images/nu6-funding-timeline-2427db58c0.webp)

## Kurakurai da aka saba yi

- **Tunanin cewa NU6 ta sauya tsarin kuɗi.** Jadawalin fitar da sabbin kuɗi da lokacin rage lada da rabi bai canza ba; NU6 ta sauya waɗanda ke karɓar wani kaso na tallafin ne, ba yawan sabbin ZEC da ake fitarwa ba.
- **Rikita lockbox da wallet na wata gidauniya.** Deferred Dev Fund Lockbox pool ne na ƙimar chain da yarjejeniyar nodes ke bibiyarsa, ba adireshin karɓar kuɗi da wani zai iya kashe kuɗi daga gare shi ba.
- **Zaton cewa NU6.1 da NU6 sabuntawa ɗaya ce.** NU6 ta ƙirƙiri asusun ajiyar kuɗi; NU6.1 ta yanke shawarar wanda ke kula da shi — kashi 8% zuwa ZCG, kashi 12% kuma zuwa asusun da masu riƙe da kuɗi ke sarrafawa.
- **Yarda da cewa ƙa'idar daidaita adadin kuɗi (ZIP 236) tana sauya kuɗin masu amfani.** Tana sanya wa mu'amalolin coinbase takura — kuɗaɗen fitar da sabbin kuɗi na kowane tubalin bayanai — ba ma'aunin kuɗi da ake da su ko mu'amaloli na yau da kullum ba.
- **Karanta kason ci gaba na 20% kamar sabon abu ne.** Ana samar da kuɗin tallafin ci gaba na 20% tun daga Canopy; NU6 ta ci gaba da shi bayan rage lada da rabi kuma ta raba shi kashi 8% ZCG / kashi 12% lockbox.


## Ƙamus

| Kalma | Ma'ana a sauƙaƙe |
|---|---|
| Block subsidy | Sabbin ZEC da ake ƙirƙira da kowane tubalin bayanai da aka haƙa |
| Coinbase transaction | Mu'amala ta musamman da ke biyan tallafin tubalin bayanai da kuɗin sarrafa mu'amaloli |
| Deferred Dev Fund Lockbox | Asusun ajiyar kuɗi na cikin protocol da ke riƙe da wani kaso na sabbin kuɗaɗen da ake fitarwa don amfanin da al'umma za ta yanke shawara a kai nan gaba |
| Zcash Community Grants (ZCG) | Kwamitin da ke ba da tallafin kuɗi ga ayyukan da al'ummar Zcash ke yi kuma domin amfaninta |
| Consensus branch id | Alamar da nodes ke amfani da ita don gane dokokin sabuntawar da tubalin bayanai ke bi |
| Network upgrade (NU) | Sauyin da aka tsara tare kan ƙa'idojin yarjejeniyar nodes na Zcash, wanda ke fara aiki a wani tsayin tubalin bayanai da aka kayyade |

## Tambayoyin da ake yawan yi

Shin NU6 tana sauya ZEC ko sirrin kuɗi na? A'a. NU6 tana magana ne kan yadda ake samar da kuɗin ci gaba da yadda ake ƙirga kuɗaɗen da ake fitarwa, ba kan mu'amalolinku ko sirrin kuɗi ba. Ba a shafi kuɗaɗenku ko mu'amalolinku masu kariya ta sirri.

Daga ina kuɗin tallafin ke fitowa? Daga tallafin tubalin bayanai, wato sabbin ZEC da ake fitarwa yayin da ake haƙa tubalan bayanai. Ana karkatar da kashi 20% zuwa ci gaba maimakon a ba masu hakar ma'adinan crypto komai.

Menene aikin lockbox ɗin? Yana ajiye wani kaso na kuɗaɗen da ake fitarwa a cikin protocol, domin al'umma ta yanke shawarar yadda za ta yi amfani da shi nan gaba. NU6 ta ware kuɗin ajiyar, NU6.1 kuma ta tsara ƙa'idojin wanda zai kula da shi.

Shin ƙa'idar daidaita adadin kuɗi tana sauya kuɗaɗena? A'a. Abin da kawai take buƙata shi ne kowace mu'amalar coinbase ta kowane tubalin bayanai ta biya daidai abin da ya kamata a biya. Tana shafar lissafin sabbin kuɗaɗen da ake fitarwa, ba ma'aunin kuɗi da ake da su ba.

Me ke ayyana NU6 ta fuskar fasaha? Ana aiwatar da NU6 ta hanyar ZIP 253, wanda ya kayyade fara aikinta a mainnet a tubalin bayanai na 2,726,400 da ID na reshen yarjejeniyar nodes. Sauye-sauyen yarjejeniyar nodes ɗin kansu sun fito ne daga ZIP 236, ZIP 1015, da ZIP 2001, tare da sabunta ZIP 207 da ZIP 214 domin su dace.

Ta yaya NU6 ta bambanta da NU6.1? NU6 ta sake tsara kuɗin tallafi kuma ta ƙirƙiri lockbox. NU6.1 ta yanke shawarar wanda ke kula da kuɗin lockbox da yadda za a raba kason da aka ajiye.

## Gwada fahimtarku

NU6 ta kafa Deferred Dev Fund Lockbox amma ba ta bayyana wanda zai kula da shi ba. Me ya sa sabuntawa za ta ƙirƙiri asusun ajiyar kuɗi da gangan sannan ta bar tsarin tafiyar da mulkinsa zuwa wani lokaci na gaba?

<details>
<summary>Amsa</summary>

Ƙirƙirar asusun ajiyar kuɗi ta tabbatar da cewa za a ware wani kaso na kuɗaɗen da ake fitarwa a cikin protocol maimakon a biya waɗanda aka riga aka zaɓa. Yanke shawarar wanda zai kula da waɗannan kuɗaɗe da yadda za a sake su tambaya ce mafi wahala ta tsarin tafiyar da mulki. NU6 ta bar wannan tambayar a buɗe da gangan, kuma NU6.1 ta amsa ta: kashi 8% na tallafin tubalin bayanai yana ci gaba da zuwa ga Zcash Community Grants, kashi 12% kuma yana zuwa asusun da masu riƙe da kuɗi ke sarrafawa, wanda aka ciyar da shi daga lockbox.
</details>

### Abubuwan ƙarin bayani

[ZIP 253: Aiwatar da sabuntawar dokokin NU6](https://zips.z.cash/zip-0253)

[ZIP 236: Ya kamata tubalan bayanai su daidaita daidai](https://zips.z.cash/zip-0236)

[ZIP 1015: Rarraba tallafin tubalin bayanai don kuɗin tallafin ci gaba kai tsaye ba](https://zips.z.cash/zip-1015)

[ZIP 2001: Hanyoyin tallafin Lockbox](https://zips.z.cash/zip-2001)

[Sabunta dokokin 6 (NU6)](https://z.cash/upgrade/nu6/)

### Duba kuma

[Zcash Sabunta dokoki](../start-here/network-upgrades)

[Asusun Kuɗin Ci Gaba](../start-here/development-fund)

[Zcash Tsarin Kuɗi](../start-here/zcash-monetary-policy)

[NU6.1](../zcash-tech/nu6-1)

[NU6.2](../zcash-tech/nu6-2)

[Menene ZEC da Zcash](../start-here/what-is-zec-and-zcash)

---

## Shafuka masu alaƙa

| Shafi | Dalilin alaƙarsa |
|---|---|
| [Canopy](./Canopy.md) | Ya ƙirƙiri asusun kuɗin ci gaba da NU6 ta sake tsarawa |
| [NU6.1](./NU6_1.md) | Ya yanke shawarar wanda ke kula da kuɗin lockbox |
| [NU6.2](./NU6_2.md) | Sabuntawar gyaran gaggawa ta Orchard a cikin jerin ɗaya |
| [Asusun Kuɗin Ci Gaba](../start-here/development-fund) | Tarihin kuɗin tallafin da ke bayan kason 20% |


Jeri: Fihirisar [Network Upgrades](../start-here/network-upgrades) · Na baya: [NU5](../zcash-tech/nu5) · Na gaba: [NU6.1](../zcash-tech/nu6-1)
