<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Equihash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Equihash

> Equihash ita ce ƙalubalen proof-of-work da Zcash masu hakar ma'adinan crypto ke warwarewa domin samar da tubalan bayanai. Zcash ta yi amfani da ita tare da ma'aunin n = 200 da k = 9 tun lokacin da aka ƙaddamar da chain a watan Oktoba 2016.

Abin da za ku koya: irin ƙalubalen da Mai hakar ma'adinan crypto na Equihash ke warwarewa, dalilin da ya sa warware shi ke buƙatar ƙwaƙwalwa mai yawa amma tantance shi ba ya buƙatar kusan komai, inda mafita take a cikin tubalin bayanai, yadda wahalar ke sa a samar da tubalan bayanai duk bayan daƙiƙa 25, da yadda muhawarar 2018 kan kayan aikin hakar ma'adinai ta ƙare.

Equihash tsarin proof of work ne mai tsananin buƙatar ƙwaƙwalwa, wanda Alex Biryukov da Dmitry Khovratovich na Jami'ar Luxembourg suka tsara kuma suka gabatar a taron NDSS a watan Fabrairu 2016. An gina shi bisa matsalar ranar haihuwa ta gama-gari: daga dogon jerin kirtanin bazuwar da aka ƙirƙira ta kwamfuta, a nemo ƙaramin rukuni da XOR dinsu ya zama sifili. Masu habbaka manhajar Zcash sun ƙara shi a alpha na testnet a watan Afrilu 2016, inda ya maye gurbin proof of work na SHA-256d da Bitcoin ke amfani da shi. [bayanin ƙa'idojin](https://zips.z.cash/protocol/protocol.pdf) ya taƙaita manufar: Zcash “… an yi ƙoƙarin magance matsalar mayar da hakar ma'adinai karkashin ikon 'yan kaɗan ta amfani da tsarin proof-of-work mai tsananin buƙatar ƙwaƙwalwar Equihash.”

Dalilin da ya sa wannan yake da muhimmanci. Proof of work ne ke sa sake rubuta tarihin Zcash ya yi tsada. Kowane tubalin bayanai dole ne ya ƙunshi sahihiyar mafitar Equihash, kuma nodes suna bin sarkar da ta inganta kuma ke da mafi yawan jimillar aikin da aka tara. Zaɓin ƙalubalen kuma yana ƙayyade irin kayan aikin da za su iya haƙar ma'adinai, shi ya sa Equihash ya kasance a tsakiyar ɗaya daga cikin manyan muhawarorin al'umma.

## A taƙaice

- **Abin da yake:** tsarin proof of work mai tsananin buƙatar ƙwaƙwalwa, wanda ya dogara da matsalar ranar haihuwa ta gama-gari ([Biryukov da Khovratovich, 2016](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf)).
- **Sigar Zcash:** n = 200 da k = 9 a Mainnet da Testnet. Mafita ita ce matsayi 512 a cikin jerin kirtani 2,097,152, kowannensu mai bit 200, waɗanda aka ƙirƙira da BLAKE2b daga kanun tubalin bayanai.
- **An tsara shi da bambancin buƙata:** shirye-shiryen warwarewa daga ƙalubalen masu hakar ma'adinai na Zcash a 2016 sun buƙaci aƙalla 144 MiB na RAM domin nemo kusan dukkan mafita, kuma gudu guda yana gano kusan mafita 1.88 a matsakaici. Node na tantance mafita ta hanyar sake ƙirƙirar kirtani 512 kawai.
- **Tantance tubalin bayanai:** mafitar mai girman byte 1,344 tana shiga kanun tubalin bayanai, kuma hash ɗin SHA-256d na kanun gaba ɗaya dole ne ya kai ko ya kasance ƙasa da iyakar da aka rubuta a `nBits`.
- **Wahala:** ana sake ƙididdigarta bayan kowane tubalin bayanai. Tun daga [NU7](./NU7.md), manufarta ita ce a samar da tubalin bayanai guda duk bayan daƙiƙa 25, kuma tana amfani da matsakaicin tubalan bayanai 102 na ƙarshe.
- **ASICs:** kayan aikin hakar ma'adinai na Equihash sun iso a 2018. Daga baya, kwamitin al'umma da Zcash Foundation ya gudanar ya kada kuri'a kan kada fifita juriya ga ASIC, kuma Zcash ba ta taɓa sauya tsarin proof of work dinta ba.
- **Abin da ke gaba:** [Crosslink](./Crosslink_Protocol.md), wata shawara daga Shielded Labs, za ta ƙara tabbacin kammalawa na proof-of-stake amma ta ci gaba da hakar ma'adinai ta proof-of-work. Ba ta fara aiki a Mainnet ba.

## Misali na gani

Ku yi tunanin an ba ku katuna kusan miliyan biyu, kowacce an buga mata tsari bazuwar mai alamomi 200 wanda ya danganta da tubalin bayanai da kuke son haƙar ma'adinai. Aikin ku shi ne nemo katuna 512 waɗanda tsarin alamominsu zai soke juna gaba ɗaya idan kuka jera su. Hanyar da ta dace ita ce yin aiki a zagaye-zagaye: ku haɗa katunan da suka yi daidai a alamomi 20 na farko, sannan ku haɗa waɗannan nau'i-nau'i bisa alamomi 20 na gaba, haka nan har zagaye tara. Kuna buƙatar babban teburi domin shimfiɗa katunan, kuma wannan teburin shi ne ƙwaƙwalwar. Mai tantance amsarku ba ya buƙatar tebur ko kaɗan: kuna miƙa masa lambobin katuna 512, sai ya sake buga waɗannan katunan kawai, ya kuma duba cewa alamomin sun soke juna kuma an haɗa nau'i-nau'i a jere da ya dace.

## Yadda Mai hakar ma'adinai ke nemo mafita

Ƙa'idojin suna cikin sassan 7.7.1 da 5.4.1.11 na [bayanin ƙa'idojin](https://zips.z.cash/protocol/protocol.pdf).

1. **Ɗauki kanun ba tare da mafita ba.** Abubuwan shigarwa su ne sigar tubalin bayanai, hash ɗin tubalin bayanai na baya, tushen Merkle, hash ɗin commitments na tubalin bayanai, lokaci, `nBits` da nonce mai byte 32.
2. **Ƙirƙiri jerin.** Ana amfani da BLAKE2b, wanda aka keɓance da `ZcashPoW` da ƙimomin n da k, ga waɗannan bayanan tare da lamba mai ƙaruwa. Kowane kira yana bayar da byte 50, wato kirtani biyu masu bit 200, don haka kira 1,048,576 ne ke samar da cikakken jerin kirtani 2,097,152.
3. **Nemo a cikinsa.** A nemo matsayi daban-daban 512 a jerin waɗanda XOR na kirtaninsu ya zama sifili. Equihash yana ƙara ƙa'idoji da ake kira ɗaurewa da tsarin lissafi: a cikin mafita, kowane rukuni jere na kirtani 2, 4, 8, haka nan har 256, dole ne tuni XOR dinsa ya fara da bit sifili 20, 40, 60, haka nan har 160, kuma rabi biyu na kowane rukuni dole ne su kasance cikin tsayayyen jeri. Masu tsara tsarin sun ƙara waɗannan ƙa'idoji domin hana wasu hanyoyi samar da ƙarin mafita da yawa cikin arha daga jerin guda, da kuma hana a sake miƙa matsayi iri ɗaya cikin wani jeri.
4. **Shirya shi.** Ana rubuta kowane matsayi da lamba mai bit 21. Bit 21 sau 512 ya zama byte 1,344.
5. **Gwada wahalar.** Saka mafita cikin kanun, sannan a yi hash ɗin kanun gaba ɗaya da SHA-256d. Idan sakamakon ya kai ko ya kasance ƙasa da iyakar, tubalin bayanan ya wuce tantancewar proof-of-work. Idan bai wuce ba, a canja nonce a sake farawa. Kowane gudu yana gano kusan sahihiyar mafita 1.88 a matsakaici ([Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis)), kuma kowacce tana samun nata gwajin da iyakar.

## Inda mafita take a cikin tubalin bayanai

Kanun tubalin bayanai na Zcash yana bin tsarin Bitcoin, tare da ƙarin filin commitment, nonce mafi girma da mafitar Equihash (bayanin ƙa'idoji, sashe na 7.6).

| Fili | Bytes | Abin da yake ƙunshe da shi |
|---|---|---|
| `nVersion` | 4 | Sigar tubalin bayanai, a halin yanzu 4 |
| `hashPrevBlock` | 32 | Hash na SHA-256d na kanun tubalin bayanai na baya |
| `hashMerkleRoot` | 32 | Tushen Merkle na mu'amalar kudin tubalin bayanai |
| `hashBlockCommitments` | 32 | Tun daga NU5, hash na tushen tarihin chain da tushen bayanan izini na mu'amalar kudi ([ZIP 244](https://zips.z.cash/zip-0244)); sabuntawa na baya sun yi amfani da filin don wasu tushen |
| `nTime` | 4 | Lokacin rubuta shi, bisa lokacin Unix |
| `nBits` | 4 | Ƙayyadadden iyaka a gajeriyar sigar, irin tsarin Bitcoin |
| `nNonce` | 32 | Fili marar ƙayyadadden amfani da Mai hakar ma'adinai ke canjawa tsakanin yunƙuri (byte 4 a Bitcoin) |
| `solutionSize` | 3 | Kullum 1,344 |
| `solution` | 1,344 | Mafitar Equihash |

Jimillar girman kanun guda ɗaya ita ce byte 1,487. Fili na girman dole ne ya yi amfani da mafi gajeriyar wakilci mai yiwuwa. Bayanin ƙa'idojin ya bayyana dalili: in ba haka ba Mai hakar ma'adinai zai iya gwada wakilce-wakilce da dama na mafita ɗaya da iyakar maimakon guda ɗaya.

## Dalilin da ya sa warwarewa ke buƙatar ƙwaƙwalwa amma tantancewa ba ta buƙata

- **Warwarewa.** Hanyar zagaye-zagaye (algoritm ɗin Wagner) tana riƙe da dukan jerin, da haɗaɗɗun da take ƙirƙira, a ƙwaƙwalwa kuma tana jera su a kowane zagaye. Wani [nazari da Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) suka wallafa a watan Nuwamba 2016, wanda kamfanin Zcash ya ɗauki nauyinsa, ya gano cewa shirye-shiryen warwarewa da aka gabatar ga Zcash[ƙalubalen buɗaɗɗen miner](https://zodl.com/open-source-miner-winners/) suna buƙatar aƙalla 144 MiB domin nemo kusan dukkan mafita yadda ya kamata, kuma sigar da aka takaita zuwa 128 MiB har yanzu tana iya gano kashi 97% na su.
- **Tantancewa.** Node na sake ƙirƙirar kirtani 512 da aka ambata a mafitar kawai, sannan yana duba XOR da ƙa'idojin jeri. Takardar Equihash ta kira tantancewar “nan take”, domin tana buƙatar hash guda ɗaya ga kowane kirtani a cikin mafita: guda 512 don Zcash.
- **Ƙarin ƙwaƙwalwa ba ya ƙara gudu sosai.** Sama da mafi ƙarancin adadi, ƙarin ƙwaƙwalwa tana taimakawa kaɗan ne kawai, galibi ta hanyar ba na'ura damar gudanar da shirye-shiryen warwarewa da dama a lokaci guda (Openwall).
- **Hasashe ne, ba tabbaci ba.** Masu tsara Equihash sun yi jayayya cewa amfani da ƙarancin ƙwaƙwalwa yana jawo ƙarin lissafi da yawa. Wani [bayanin 2017](https://doi.org/10.1145/3140649.3140652) na Leo Alcock da Ling Ren ya nuna cewa ba a san wani iyaka ga wannan musayar tsakanin ƙwaƙwalwa da lissafi ba, ya ce bincikensa bai nuna wata barazana ta gaggawa ba, kuma ya kammala da cewa ya kamata a ɗauki Equihash a matsayin tsarin hasashe ba tare da tabbacin tsaro da aka tabbatar a hukumance ba.

## Wahala da lokacin samar da tubalan bayanai

Ba kamar Bitcoin ba, Zcash tana sake ƙididdige iyaka, don haka wahalar ma, bayan kowane tubalin bayanai. Ƙa'idar ta dogara da DigiShield v3/v4, tare da sauƙaƙawa (bayanin ƙa'idoji, sashe na 7.7.3):

1. Ɗauki matsakaicin iyakar tubalan bayanai 102 na ƙarshe (17 kafin NU7).
2. Auna tsawon lokacin da waɗannan tubalan suka ɗauka, ta amfani da matsakaicin timestamp na tubalan 11 a kowane ƙarshen zangon maimakon timestamp guda ɗaya.
3. Rage bambancin daga lokacin da ake sa ran: kashi ɗaya cikin huɗu ne kawai ake la'akari da shi.
4. Ƙayyade sakamakon tsakanin kashi 84% da 132% na lokacin da ake sa ran. Sabuwar iyaka saboda haka ba za ta iya zama ƙasa da matsakaicin iyaka da fiye da kashi 16%, ko sama da ita da fiye da kashi 32%, ba.
5. Ninka matsakaicin iyaka da rabon lokacin da aka auna da lokacin da ake sa ran, ba tare da wuce mafi sauƙin iyakar da ƙa'idoji suka yarda da ita ba.

An sauya lokacin da ake sa ran tsakanin tubalan bayanai sau biyu:

| Daga | Tazarar da ake nufi tsakanin tubalan | Zangon matsakaici |
|---|---|---|
| Ƙaddamarwa, Oktoba 2016 | daƙiƙa 150 | tubalan bayanai 17 (daƙiƙa 2,550) |
| [Blossom](./Blossom.md), tubalin bayanai 653,600, Disamba 2019 ([ZIP 208](https://zips.z.cash/zip-0208)) | daƙiƙa 75 | tubalan bayanai 17 (daƙiƙa 1,275) |
| [NU7](./NU7.md), tubalin bayanai 3,543,405, Nuwamba 2026 ([ZIP 218](https://zips.z.cash/zip-0218)) | daƙiƙa 25 | tubalan bayanai 102 (daƙiƙa 2,550) |

[ZIP 218](https://zips.z.cash/zip-0218) ta ƙara zangon zuwa tubalan bayanai 102 domin a sake daidaita wahala bisa ainihin lokacin daƙiƙa 2,550, kamar yadda aka yi a lokacin ƙaddamarwa. Ta ba da dalilai biyu: kada a sauƙaƙa hare-haren sarrafa wahala, da rage saurin sauyin lokacin samar da tubalan bayanai.

Wasu ƙa'idojin da suka shafi masu hakar ma'adinai:

- **Lokutan rubutawa:** lokacin tubalin bayanai dole ne ya zarce matsakaicin lokaci na tubalan bayanai 11 da suka gabata kuma kada ya wuce minti 90 bayansa. Nodes kuma suna ƙin tubalan bayanai masu kwanan wata da ta wuce agogonsu da fiye da awa 2.
- **Testnet kawai:** ana iya haƙar tubalin bayanai na Testnet da mafi ƙarancin wahala idan lokacinsa ya wuce na tubalin bayanai na baya da fiye da daƙiƙa 450. Mainnet ba ta da wannan ƙa'ida.
- **Sarkar mafi kyau:** kowane tubalin bayanai yana ƙidaya a matsayin aiki bisa sabanin gwargwadon iyakarsa, kuma nodes suna bin sarkar da ta inganta mai mafi yawan jimillar aiki.

## Hakar ma'adinai a aikace

- **Pools** suna sadarwa da masu hakar ma'adinai ta amfani da sigar Zcash ta ƙa'idar Stratum, [ZIP 301](https://zips.z.cash/zip-0301). Pool na kayyade ɓangaren farko na nonce mai byte 32 ga kowace haɗi, don kada masu hakar ma'adinai su maimaita aikin juna, sannan Mai hakar ma'adinai yana canja sauran ɓangaren. Pool na aika iyaka da `mining.set_target`, kuma Mai hakar ma'adinai na miƙa kowace mafita da ta cika ƙa'idar da `mining.submit`. Waɗannan miƙawa su ne shares da pool ke ƙirga yayin biyan masu hakar ma'adinai.
- Ana auna **yawan hashi** da mafita a sakan (Sol/s) da ninkawarsu, kamar kSol/s. Ba za a iya kwatanta shi da hashi a sakan da ake amfani da shi ga kuɗaɗen SHA-256 ba.
- **Kayan aiki:** GPUs da CPUs har yanzu za su iya gudanar da shirye-shiryen warware Equihash, amma suna gogayya da ASICs na Equihash a kan wannan network. [ZcashJagorar Hakar Ma'adinai](/using-zcash/zcash-mining-guide) ta ƙunshi bayanai kan kayan aiki, pools da ribar da ake samu.

## ASICs da muhawarar 2018

- **Afrilu 2016:** rubutun Kamfanin Zcash mai taken [Me ya sa Equihash?](https://zodl.com/why-equihash/) ya ce yana ganin ba za a iya samun ASICs masu araha ba “a nan gaba da ake iya hangowa”, kuma yana iya sake sauya tsarin proof of work idan ya gano matsala a Equihash.
- **Nuwamba 2016:** nazarin [Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) ya lura cewa Equihash na buƙatar ƙwaƙwalwa sosai amma ba ya buƙatar ƙwaƙwalwar jere-jere, kuma ya yi hasashen cewa kayan aikin haƙar ma'adinai na musamman za su bayyana “idan/da zarar an ga isasshen dalilin tattalin arziki”.
- **Mayu 2018:** Bitmain [ya sanar](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash) da Antminer Z9 mini, ASIC na Equihash, wanda za a fara jigilarwa a watan Yuni. [Zcash Foundation](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/) ta ce za ta gudanar da bincike kan juriya ga ASIC kuma ta shirya ZIP idan ta ga hakan ya zama dole. Kamfanin Zcash [ya ce](https://zodl.com/zcash-company-statement-on-asics/) ba ta ɗaukar matsaya ta fasaha yayin da take jigilar Overwinter da Sapling, amma za ta yi la'akari da sabuntawa da ta bi tsarin ZIP.
- **Yuni 2018:** a Zcon0 da ke Montreal, kwamitin tsarin tafiyar da mulki na al'umma da Zcash Foundation ya gudanar ya kada kuri'a 45 da 19 kan kada fifita juriya ga ASIC, sannan 38 da 26 kan a yi bincike kan zaɓuɓɓuka na dogon lokaci ([CoinDesk](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)).
- **Sakamakon:** babu sauyi. Bayanin ƙa'idojin na yanzu har yanzu ya kayyade n = 200 da k = 9. Sauran kuɗaɗen da suka sake amfani da ma'aunin Zcash sun yi nasu zaɓin: Bitcoin Gold, alal misali, [ta sanar a watan Yuni 2018](https://www.bitcoingold.org/equihash-btg-our-new-pow-algorithm/) cewa za ta koma Equihash mai n = 144 da k = 5.

## Makomar Equihash da Zcash

- **NU7 bai sauya ƙalubalen ba.** Ga masu hakar ma'adinai, ya sauya tazarar samar da tubalan bayanai, zangon matsakaici, ladan tubalin bayanai da yadda ake raba kudin sarrafa mu'amalar. Ma'aunin Equihash bai sauya ba.
- **Crosslink ya ci gaba da hakar ma'adinai.** FAQ na Shielded Labs' [Crosslink](https://shieldedlabs.net/crosslink-faq/) ya ce Zcash “zai ci gaba da kasancewa blockchain na Proof-of-Work” bisa ƙirarsa: masu hakar ma'adinai har yanzu suna samar da tubalan bayanai, kuma masu tabbatarwa na ƙarshe da ZEC da aka kulle ke tallafawa suna ƙara matakin tabbacin kammalawa a gefensu. Crosslink har yanzu shawara ce. Za ta buƙaci ZIP da goyon baya mai ƙarfi daga al'umma da masu riƙe da kuɗin kafin ta zama wani ɓangare na sabunta dokokin Zcash.

## Kurakurai da aka saba yi

- **“Equihash aikin hash ne.”** Ƙalubalen proof-of-work ne. Yana amfani da BLAKE2b don gina jerinsa, sannan tantancewar wahala ta ƙarshe tana amfani da SHA-256d.
- **“Ba za a iya haƙar Equihash da ASICs ba.”** Ana iya. An fara sayar da ASICs na Equihash tun 2018.
- **“Ƙarin RAM yana ƙara yawan hashi.”** Sai dai har adadin da shirin warwarewa ke buƙata. Bayan haka, ƙarin ƙwaƙwalwa tana taimakawa galibi wajen gudanar da ƙarin shirye-shiryen warwarewa.
- **“Sol/s iri ɗaya ne da H/s.”** A'a. Sol/s na ƙirga mafita na Equihash, kuma gudu guda na shirin warwarewa yana gano kusan mafita 2.
- **“NU7 ta sauya algoritmin hakar ma'adinai.”** A'a. Daidaita wahala ta rage aikin kowane tubalin bayanai domin a kai ga samar da tubalan bayanai cikin daƙiƙa 25, amma masu hakar ma'adinai suna warware ƙalubale ɗaya.
- **“Crosslink zai maye gurbin masu hakar ma'adinai.”** Ba bisa bayanin masu tsara shi ba. Yana ƙara tabbacin kammalawa a kan proof of work.

## Ƙamus

| Kalma | Ma'anarta a sauƙaƙe |
|---|---|
| Proof of work (PoW) | Ƙalubale mai tsada a warwarewa amma mai sauƙin tantancewa, wanda ake amfani da shi wajen zaɓar wanda zai ƙara tubalin bayanai na gaba |
| Equihash | Tsarin proof of work mai tsananin buƙatar ƙwaƙwalwa da Zcash ke amfani da shi, tare da n = 200 da k = 9 |
| Matsalar ranar haihuwa ta gama-gari | Nemo kirtani da dama a jeri waɗanda XOR dinsu ya zama sifili; matsalar lissafi da aka gina Equihash a kanta |
| Algoritmin Wagner | Hanyar warware matsalar ranar haihuwa ta gama-gari a zagaye-zagaye |
| Ɗaurewa da tsarin lissafi | Ƙarin ƙa'idojin Equihash da ke amincewa kawai da mafita masu tsarin da hanyar zagaye-zagaye ke samarwa |
| Nonce | Fili mai byte 32 a cikin kanun da Mai hakar ma'adinai ke canjawa tsakanin yunƙuri |
| Iyakar manufa | Lambar da hash ɗin kanun bai kamata ya wuce ba; ƙaramar iyaka tana nufin babbar wahala |
| `nBits` | Gajeriyar wakilcin iyakar da aka adana a kanun kowane tubalin bayanai |
| Tazarar da ake nufi tsakanin tubalan bayanai | Matsakaicin lokacin da wahala ke nema tsakanin tubalan bayanai: daƙiƙa 25 tun daga NU7 |
| Sol/s | Mafita a sakan, ma'aunin yawan hashi na Equihash |
| Stratum | Ƙa'idar da pools da masu hakar ma'adinai ke amfani da ita wajen raba aiki ([ZIP 301](https://zips.z.cash/zip-0301)) |
| ASIC | Guntu da aka ƙera don aiki guda, a nan domin warware Equihash |

## Tambayoyi da amsoshi

**Shin Zcash ta taɓa sauya tsarin proof of work ɗinta?** A'a. Ma'aunin ya kasance n = 200 da k = 9 tun lokacin ƙaddamarwa. Blossom da NU7 sun sauya yawan zuwan tubalan bayanai ne, ba ƙalubalen ba.

**Me ya sa kanun tubalin bayanai na Zcash ya fi na Bitcoin girma sosai?** Galibi saboda mafitar Equihash mai byte 1,344, da kuma nonce mai byte 32 maimakon mai byte 4.

**Me ya sa a wasu lokuta ake samun tubalan bayanai na Testnet da kusan babu aiki?** Testnet na karɓar tubalin bayanai mai mafi ƙarancin wahala idan lokacinsa ya wuce na tubalin bayanai na baya da fiye da daƙiƙa 450. Mainnet ba ta yin haka.

**Zan iya haƙar Zcash da katin zane?** Kuna iya gudanar da shirin warwarewa na GPU, amma kuna gogayya da ASICs a kan wannan network. Ku karanta [ZcashJagorar Hakar Ma'adinai](/using-zcash/zcash-mining-guide) kuma ku fara bincika ko za ku samu riba.

**Shin Equihash yana shafar sirrin kudina?** A'a. Proof of work na tabbatar da samar da tubalan bayanai. Abin da mu'amalar kudi ke bayyana ya danganta da Rukunin ZEC masu kariya ta sirri da nau'in adireshoshin da take amfani da su; duba [Wa zai iya ganin Zcash payment](/start-here/who-can-see-your-zcash-payment).

## Gwada fahimtarku

1. Matsayi nawa ne a jerin mafitar Zcash Equihash, kuma me ya sa hakan ke zama byte 1,344?
2. Waɗanne tantancewa biyu ne proof of work na tubalin bayanai dole ne ya wuce?
3. Me ya sa NU7 ta ƙara zangon matsakaici daga tubalan bayanai 17 zuwa 102?
4. Mene ne kwamitin al'umma ya yanke shawara a watan Yuni 2018 kan juriya ga ASIC?

Amsoshi: (1) Matsayi 512 mai bit 21 kowanne, kuma 512 × 21 bit = byte 1,344; (2) mafitar dole ne ta zama sahihiyar mafitar Equihash, kuma hash ɗin SHA-256d na kanun gaba ɗaya dole ne ya kai ko ya kasance ƙasa da iyakar; (3) domin a daidaita wahala bisa ainihin lokacin daƙiƙa 2,550 tare da tazarar daƙiƙa 25, kada sauƙaƙa sarrafa wahala, kuma a rage sauyin lokacin samar da tubalan bayanai; (4) ya kada kuri'a 45 da 19 kan kada fifita juriya ga ASIC, kuma Zcash ta ci gaba da Equihash.

### Albarkatu

[Equihash: Asymmetric Proof-of-Work Based on the Generalized Birthday Problem (NDSS 2016)](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf), cikakken sigar a [Taskar Cryptology ePrint](https://eprint.iacr.org/2015/946)

[Zcash Bayanin Ƙa'idojin, sassan 7.6 da 7.7](https://zips.z.cash/protocol/protocol.pdf)

[ZIP 301: Ƙa'idar Zcash Stratum](https://zips.z.cash/zip-0301)

[ZIP 208: Gajeriyar Tazarar Tubalan Bayanai](https://zips.z.cash/zip-0208)

[ZIP 218: Tazarar Tubalan Bayanai na Daƙiƙa 25](https://zips.z.cash/zip-0218)

[Sabon Sakin Alpha: Equihash da Ladan Masu Ƙaddamarwa (Afrilu 2016)](https://zodl.com/new-alpha-release-equihash-and-founders-reward/)

[Me ya sa Equihash? (Afrilu 2016)](https://zodl.com/why-equihash/)

[Nazari kan yadda Zcash ke amfani da tsarin proof-of-work na Equihash (Openwall, Nuwamba 2016)](https://www.openwall.com/articles/Zcash-Equihash-Analysis)

[Sanar da Waɗanda Suka Yi Nasara a Ƙalubalen Buɗaɗɗen Miner (Disamba 2016)](https://zodl.com/open-source-miner-winners/)

[Bayani kan Tsaron Equihash (2017)](https://doi.org/10.1145/3140649.3140652)

[Sabon Crypto ASIC na Bitmain Zai Iya Haƙar Zcash (CoinDesk, Mayu 2018)](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash)

[Matsayin Zcash Foundation a Muhawarar Juriya ga ASIC ta Zcash (Mayu 2018, adana a rumbun tarihi)](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/)

[Sanarwar Kamfanin Zcash kan ASICs (Mayu 2018)](https://zodl.com/zcash-company-statement-on-asics/)

[Kuri'ar Zcash Kan Juriya ga ASIC Ta Zama Alheri ga Manyan Masu Hakar Ma'adinai (CoinDesk, Yuni 2018)](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)

[FAQ na Crosslink (Shielded Labs)](https://shieldedlabs.net/crosslink-faq/)

## Shafuka Masu Alaƙa

| Shafi | Dalilin alaƙarsa |
|---|---|
| [ZcashJagorar Hakar Ma'adinai](/using-zcash/zcash-mining-guide) | yadda ake haɗa kayan aikin hakar ma'adinai da pool |
| [ZcashPools na Hakar Ma'adinai](/using-zcash/zcash-mining-pools) | pools da ke karɓar masu hakar ma'adinai na Equihash |
| [NU7](./NU7.md) | sabuntawar da ta sauya tubalan bayanai zuwa daƙiƙa 25 |
| [Blossom](./Blossom.md) | sabuntawar da ta sauya tubalan bayanai daga daƙiƙa 150 zuwa 75 |
| [Abin da Tubalan Bayanai na Daƙiƙa 25 Ke Sauyawa a Haƙiƙa](/research/what-25-second-blocks-actually-change) | zangon wahala da tubalan bayanai da suka tsufa bayan NU7 |
| [CrosslinkƘa'idar](./Crosslink_Protocol.md) | matakin tabbacin kammalawa da aka tsara zai zauna kusa da proof of work |
| [Ayyukan Hash](/zero-to-zero-knowledge/hash-functions) | BLAKE2b, SHA-256 da sauran ayyukan hash da ke bayan Zcash |
