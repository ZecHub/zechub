# ZIP 218: Abin da Tubalan Bayanai na Daƙiƙa 25 Ke Sauyawa a Haƙiƙa

A zaɓen masu riƙe da kuɗin NU7 da aka rufe a ranar 14 ga Satumba 2026, kusan 2,397,669 ZEC sun zaɓi ZIP 218, yayin da 141.6 ZEC suka ƙi, sakamakon goyon baya na 99.9%. Yawancin labarai sun taƙaita batun da cewa “tubalan bayanai na Zcash za su fi sauri.” Hakan gaskiya ne, amma bai bayyana yawancin abin da shawarar ke yi ba, da kuma yawancin abin da take barin yadda yake da gangan.

Wannan shafi ya yi bayanin ZIP 218 bisa rubutunta: abin da ke sauyawa, abin da ba ya sauyawa, da kuɗin da hakan ke jawowa.

## Taƙaitaccen bayani

| | Kafin NU7 | Bayan ZIP 218 (NU7) |
|---|---|---|
| Tazarar da ake sa ran tubalin bayanai zai samu | daƙiƙa 75 | daƙiƙa 25 |
| Tubalan bayanai a kowace rana | 1,152 | 3,456 |
| Tallafin tubalin bayanai (zamanin rage ladan toshe da rabi na yanzu) | 1.5625 ZEC | 0.52083333 ZEC |
| Sabbin ZEC a kowace rana | bai sauya ba | bai sauya ba |
| Tazarar rage ladan toshe da rabi | tubalan bayanai 1,680,000 | tubalan bayanai 5,040,000 |
| Iyakokin ayyukan kariya ta sirri a kowane tubalin bayanai | babu (iyakar girman 2 MB kaɗai) | 330 gaba ɗaya, tare da iyaka ga kowane pool |
| Yawan mu'amalar Orchard (mu'amalar kudi mai ayyuka 2) | kusan 2.9 a cikin daƙiƙa | kusan 6.6 a cikin daƙiƙa |

![ZIP 218 cuts block target spacing from 75 seconds to 25, tripling daily blocks from 1,152 to 3,456, while dividing the per-block subsidy by the same factor of three from 1.5625 to 0.52083333 ZEC, so daily issuance stays at 1,800 ZEC and the halving interval stretches from 1,680,000 to 5,040,000 blocks to hold halving dates fixed](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-block-timing.png)

Tubalan bayanai sun ninka sau uku, amma kowannensu yana bayar da sulusin tallafin da yake bayarwa a baya. Jadawalin samar da kuɗi bai sauya ba.

## Dalilin sauya lokacin tubalin bayanai

Babban buri shi ne **rage lokacin jira**. Kafin NU7, biyan kuɗi yana jira daƙiƙa 75 a matsakaici kafin tabbatarwarsa ta farko, ko mene ne nauyin hanyar sadarwar. Da tazarar daƙiƙa 25, lokacin jiran ya koma daƙiƙa 25 a matsakaici. ZIP ya ambaci biyan kuɗi a wurin sayarwa, ajiyar kuɗi a dandalan cinikin kuɗaɗen dijital da gadojin musayar kadarorin blockchain daban-daban a matsayin ayyukan da wannan sauyi ya fi tasiri a kansu.

Ka kiyaye waɗannan muhimman bayanai guda biyu daga ZIP:

- **Ba ya gaya wa kowa ya rage adadin tabbaci.** Ga masu amfani da ke riƙe da irin wannan haƙurin haɗarin juyar da mu'amala da suke da shi a yau, ZIP na sa ran lokacin tabbaci zai inganta da ƙasa da ninki uku kaɗan.
- **Ba ya maye gurbin aikin ƙarshe tabbatacce.** ZIP ya bayyana cewa yana haɗa kai da hanyoyin ƙarshe tabbatacce kamar Crosslink. Tubalan bayanai masu sauri a ginshiƙin asali suna taimakawa ko an ƙara wani matakin ƙarshe tabbatacce daga baya ko ba a ƙara ba.

ZIP ya kuma lura cewa da an iya samun ƙarin yawan mu'amala ta hanyar ƙara girman tubalin bayanai kaɗai. Dalilin zaɓar gajerun tazarar tubalan bayanai shi ne rage jinkiri.

## Abin da ke sauyawa

### Samar da kuɗi: ZEC iri ɗaya a kowace rana

Ninka yawan tubalan bayanai sau uku zai ninka kuɗin da ake samarwa a kowace rana sau uku idan babu wani sauyi. ZIP 218 ta hana hakan ta hanyar sake raba tallafin kowane tubalin bayanai da uku da zarar NU7 ya fara aiki.

A zamanin rage ladan toshe da rabi na yanzu, hakan yana rage tallafin tubalin bayanai daga **1.5625 ZEC zuwa 0.52083333 ZEC** (52,083,333 zatoshi). Tun da 156,250,000 zatoshi ba ya rabuwa da uku daidai, ana rage sulusin zatoshi daga tallafin kowane tubalin bayanai ta hanyar zagayawa ƙasa. A tsawon tazarar rage ladan toshe da rabi ta tubalan bayanai 5,040,000, jimillar wannan kusan 0.0168 ZEC ce.

Tallafin shi ne jimillar sabbin ZEC da ake ƙirƙira a kowane tubalin bayanai. Ana ci gaba da cire kaso na kuɗin gudanarwar ci gaba daga cikinsa, saboda haka masu hakar ma'adinan crypto suna karɓar ƙasa da cikakken adadin, kamar yadda yake a yau.

> **Bayani game da adadin 0.26041666 ZEC.** Bayanin ƙarin haske a daftarin ZIP ya nuna tallafin bayan NU7 a matsayin floor(156250000 / 6) = 0.26041666 ZEC, kuma wasu rahotannin labarai sun maimaita wannan adadin. Wannan bayanin ya yi kuskure da ninki biyu: 156,250,000 zatoshi shi ne tallafin bayan Blossom tuni, don haka raba shi da shida yana sake amfani da rabon Blossom na biyu, sannan a kan rabon NU7 na uku. Ƙa'idar lissafin da dole a bi tana bayar da floor(1,250,000,000 / (2 · 3 · 4)) = 52,083,333 zatoshi a ma'aunin rage ladan toshe da rabi na yanzu. Batun aiwatar da wannan sauyi na Zebra ([#11463](https://github.com/ZcashFoundation/zebra/issues/11463)) ya rubuta cewa bayanin ya ƙirga rabon Blossom sau biyu, ya gaya wa masu aiwatarwa su “aiwatar da ƙa'idar lissafin, ba bayanin ba,” sannan ya ce an shigar da gyara kan ZIP. Adadin da ya dace a lokacin fara aiki shi ne **0.52083333 ZEC**.

### Lokutan rage ladan toshe da rabi sun kasance iri ɗaya

Tazarar rage ladan toshe da rabi ta ninka sau uku, daga tubalan bayanai 1,680,000 zuwa tubalan bayanai 5,040,000. Tunda tubalan bayanai suna zuwa sau uku da sauri, rage ladan toshe da rabi zai ci gaba da faruwa kusan a irin wannan lokacin da zai faru idan ba a yi sauyin ba. Ba a taɓa iyakar jimillar samar da kuɗi ba.

Wannan ya bambanta da wata tambayar samar da kuɗi a zaɓen NU7, inda masu riƙe da kuɗin suka zaɓi a ci gaba da rage ladan toshe da rabi maimakon maye gurbinsa da lanƙwasa mai sauƙaƙe sauyi. ZIP 218 tana aiki tare da tsarin rage ladan toshe da rabi na yanzu, kuma ba ta sauya shi.

### Sabbin iyakokin ayyukan kariya ta sirri a kowane tubalin bayanai

ZIP 218 ta ƙara iyakokin adadin ayyukan kariya ta sirri da tubalin bayanai guda zai iya ɗauka:

| Iyaka | Mafi yawa a kowane tubalin bayanai |
|---|---|
| Dukkan pool masu kariya ta sirri a haɗe | 330 (kowanne Sprout JoinSplit ana ƙirgarsa a matsayin 2) |
| Ayyukan Orchard | 330 |
| Abubuwan shigarwa da fitarwa na Sapling | 300 |
| Sprout JoinSplits | 25 |

Ba a shafi sassan mu'amalar kudi na bayyane ga jama'a ba, kuma iyakar girman tubalin bayanai ta 2 MB tana nan.

An ƙirƙiro waɗannan iyakoki ne domin yawan tubalan bayanai zai ƙara wa wallet da node aiki idan ba a sanya iyaka ba. Da iyakokin, mummunan yanayin da zai iya faruwa a zahiri ya fi na yau **kyau**, duk da cewa tubalan bayanai sun ninka sau uku:

- **Daidaita wallet:** mafi yawan bayanan da za a iya tilasta wa wallet mai sauƙi ya sauke a rana ya ragu daga kusan 271 MB zuwa kusan 169 MB, wato raguwar kusan 38%. Mafi yawan gwaje-gwajen buɗe ɓoyayyen bayanai yana raguwa daga kusan miliyan 4.8 zuwa kusan miliyan 2.3 a kowace rana.
- **Tabbatar da tubalin bayanai:** gwaje-gwajen ZIP sun nuna cewa tabbatar da tubalin bayanai na Orchard a mummunan yanayi zai ɗauki kusan 432 ms a ƙarƙashin sabbin iyakokin, idan aka kwatanta da kusan 770 ms a mummunan yanayin yau. Ga Sapling raguwar ta fi girma, daga kusan 3,175 ms zuwa kusan 272 ms.

An sanya iyakokin Sapling da Sprout ƙanƙanta da gangan. A watan Mayu 2026, Orchard na da kashi 87.9% na ZEC masu kariya ta sirri, Sapling na da kashi 11.6%, sannan Sprout na da kashi 0.5%. Wannan ya ba ƙananan pool isasshen sarari don ainihin amfaninsu, tare da rage damar da maharin zai samu na cin zarafi. Tun da kuɗin ZIP 317 suna cajin kuɗi iri ɗaya ga kowane aiki mai ma'ana a dukkan pool, maharin ba ya samun wata riba idan ya yi ta aika mu'amala a pool guda maimakon wani.

### Yawan mu'amala

Da ayyukan Orchard 330 a kowane tubalin bayanai, mu'amalar kudi ta Orchard mai ayyuka 2 tana shiga sau ⌊330 / 2⌋ = 165 a kowane tubalin bayanai. Idan ana samun tubalin bayanai sau ɗaya a kowane daƙiƙa 25, wannan ya kai kusan **mu'amaloli 6.6 a cikin daƙiƙa**, daga kusan 2.9 a yau — ZIP ya kira wannan ƙaruwa ninki 2.3 a yawan mu'amalar Orchard ta yau da kullum. Sapling ya kai kusan mu'amaloli 3.0 a cikin daƙiƙa, har yanzu fiye da abin da Orchard ke iya sarrafawa a yau.

### Daidaita wahalar hakar kuɗaɗen dijital

Algoritim ɗin wahala yana ɗaukar matsakaicin wahalar tubalan bayanai na baya-bayan nan a cikin wani zangon. ZIP 218 ta ƙara wannan zango daga tubalan bayanai 17 zuwa 102, don haka har yanzu yana rufe kusan daƙiƙa 2,550 na ainihin lokaci, wato daidai da zangon da yake rufewa lokacin da aka ƙaddamar da Zcash da tubalan bayanai na daƙiƙa 150. ZIP ya ba da dalilai biyu: kauce wa sauƙaƙa hare-haren sarrafa wahalar hakar kuɗaɗen dijital (ya ambaci faruwar MWEB ta Litecoin a watan Afrilu 2026), da kuma sassauta sauye-sauyen ɗan gajeren lokaci a lokacin tubalan bayanai.

Nan da nan bayan an fara aiwatar da sauyin, zai ɗauki ɗan lokaci kafin lokacin tubalan bayanai ya daidaita da sabon burin. Ana sa ran haka, kuma ya yi kama da abin da ya faru a Blossom, lokacin da Zcash ya sauya daga daƙiƙa 150 zuwa 75.

### Tsoffin saituna na node da wallet

Waɗannan shawarwari ne ga masu aiwatarwa, ba ƙa'idojin yarjejeniya ba:

- **Ƙarewar mu'amalar kudi:** an ƙara tsohuwar ƙayyadaddiyar ƙarewa daga tubalan bayanai 40 zuwa 120, don kiyaye kusan mintuna 50.
- **Matsakaicin zurfin sake tsara chain:** an ƙara iyakar Zebra daga tubalan bayanai 99 zuwa 600, wato kusan sa'o'i 4.2 idan kowace tazarar tubalin bayanai daƙiƙa 25 ce; wannan daidai yake da lokacin da iyakar ta rufe lokacin ƙaddamarwa.
- **Zurfin anchor na mu'amaloli masu kariya ta sirri:** ya tsaya a tubalan bayanai 3, don haka jinkirin ya ragu daga mintuna 3.75 zuwa minti 1.25. ZIP ya bi ƙa'idar Blossom a wannan batu.
- **Wasu ƙayyadaddun saitunan sadarwa** da ake auna su da tubalan bayanai an ninka su sau uku don su rufe adadin lokaci iri ɗaya.

## Abin da yake nan yadda yake

- ZEC da ake samarwa a kowace rana, jadawalin rage ladan toshe da rabi da iyakar samar da kuɗi
- Iyakar girman tubalin bayanai ta 2 MB
- Mu'amaloli na bayyane ga jama'a, waɗanda sabbin iyakokin ayyuka ba sa shafa
- Balagar Coinbase a tubalan bayanai 100. A lura cewa yanzu wannan yana nufin kusan mintuna 42 maimakon kusan mintuna 125, domin ana ƙirga tubalan bayanai ne, ba lokaci ba.

## Sakamakon da ake biya: ƙarin tubalan bayanai da ba sa shiga chain

Gajerun lokutan tubalan bayanai ba sa zuwa kyauta. Tubalin bayanai da ba ya shiga chain shi ne ingantaccen tubalin bayanai da ya sha kaye a gasar shiga chain saboda wani tubalin bayanai ya fara isa ga hanyar sadarwar. Idan tazarar da ke tsakanin tubalan bayanai ta ƙara gajarta, hakan na faruwa akai-akai, kuma ZIP ya danganta yawan tubalan da ba sa shiga chain da saurin yaɗuwar tubalin bayanai, lokacin tabbatarwa da haɗarin tattaruwar ikon hakar kuɗaɗen dijital.

- **Kafin NU7:** kusan kashi 0.4%. ZIP ya lura cewa wannan ƙiyasin na iya zama ƙasa da ainihin adadin, domin ikon hash ya tattaru a pool.
- **Ƙiyasin lissafi na daƙiƙa 25:** kusan kashi 3.26%, bisa ma'aunin jinkirin yaɗuwar Zcash.
- **Gwajin Devnet:** node Zebra 99 da ke wurare daban-daban sun samar da cikakkun tubalan bayanai 2 MB a tazarar daƙiƙa 25. An auna kashi 4.86% na tubalan bayanai da ba su shiga chain, da kashi 0.37% na rabuwar forks. Canjin da aka buƙata kaɗai shi ne saitin TCP. Tun da wannan Devnet ta fi mainnet ta yau rarraba iko, ZIP ya ɗauki waɗannan adadin a matsayin kusan mafi munin yanayi.
- **Mizanin kwatantawa:** ZIP ya yi amfani da kashi 5.4% na tarihi na tubalan bayanai da ba su shiga chain a tsarin tabbatar da proof-of-work na Ethereum a matsayin iyakar aminci. Adadin gwaje-gwajen Devnet biyu sun yi ƙasa da wannan.

Akwai wasu ƙananan kuɗaɗen da za a biya guda biyu. Wallet masu sauƙi za su sauke ƙarin kusan 200 KB na bayanan kanun tubalan bayanai masu taƙaitaccen bayani a kowace rana. Kuma saboda tubalan bayanai sun ninka sau uku, full node da ya daɗe a kashe zai sami ƙarin tubalan bayanai da zai sarrafa idan ya dawo ya daidaita, ko da yake tabbatar da kowane tubalin bayanai ya fi sauƙi. ZIP ya amince da waɗannan biyun.

## Matsayi da jadawalin lokaci

- **Matsayin ZIP:** An gabatar da shi. Masu shi su ne Dev Ojha da Evan Forbes; an ƙirƙire shi a ranar 13 ga Maris 2026.
- **Zaɓen masu riƙe da kuɗi:** an rufe shi a ranar 14 ga Satumba 2026, tare da goyon bayan kashi 99.9%. Zaɓen yana nuna fifiko; ba ya sauya ƙa'idojin yarjejeniya shi kaɗai.
- **Jadawalin lokaci:** a sanarwar Zcash Community Forum a ranar 17 ga Satumba, ƙungiyoyin ci gaba sun amince da jadawalin kammala lambar kwamfuta kafin ranar 30 ga Satumba, NU7 a testnet a ranar 6 ga Oktoba, da yanke hukunci na ƙarshe a ranar 20 ga Oktoba. An fara aiwatar da NU7 a mainnet a tsayin tubalin bayanai 3,543,405 ([ZIP 259](https://zips.z.cash/zip-0259)) a ranar 6 ga Nuwamba 2026 (UTC), don haka burin daƙiƙa 25 ya fara aiki.
- **Aiwatarwa:** ana bibiyarsa a Zebra ([#11440](https://github.com/ZcashFoundation/zebra/issues/11440)) da kuma a Zakura ([PR #1066](https://github.com/zakura-core/zakura/pull/1066)).

## Abin da wannan ke nufi a gare ku

- **Riƙe ZEC:** babu abin da za ku yi. Ba a shafi ma'aunin kuɗinku da jadawalin samar da kuɗi ba.
- **Amfani da wallet:** ku sabunta ta idan wallet ɗinku ta fitar da tallafin NU7. Tabbaci na farko zai zo kusan sau uku da sauri.
- **Gudanar da node, dandali na cinikin kuɗaɗen dijital ko wani sabis:** ku shirya sabuntawa kafin a fara aiwatar da sauyin, kuma ku duba duk saitunan da ake auna su da tubalan bayanai, domin ƙayyadadden adadin tubalan bayanai yanzu yana rufe sulusin lokacin da yake rufewa a baya.

## Majiyoyi

- [ZIP 218: Tazarar Burin Tubalin Bayanai ta Daƙiƙa 25](https://zips.z.cash/zip-0218)
- [ZIP 208: Gajeriyar Tazarar Burin Tubalin Bayanai](https://zips.z.cash/zip-0208), ƙa'idar Blossom
- [Forum: Shawara — Rage Tazarar Burin Tubalin Bayanai na Zcash zuwa Daƙiƙa 25](https://forum.zcashcommunity.com/t/proposal-lower-zcash-block-target-spacing-to-25s/54577)
- [Forum: Raguwar Lokacin Tubalin Bayanai na Zcash Ta Bayyana Lafiya ga NU7 tare da Devnet mai Zebra kaɗai](https://forum.zcashcommunity.com/t/zcash-block-time-reduction-appears-safe-for-nu7-w-zebra-only-devnet/55586)
- [Zebra batun #11463](https://github.com/ZcashFoundation/zebra/issues/11463), tazarar rage ladan toshe da rabi da tallafi bayan NU7
- [Zebra batun #11440](https://github.com/ZcashFoundation/zebra/issues/11440), bibiyar aiwatar da ZIP 218
- NU7 sakamakon zaɓe da jadawalin lokaci kamar yadda Bitcoin.com News, crypto.news da KuCoin suka ruwaito (16–19 Satumba 2026)
