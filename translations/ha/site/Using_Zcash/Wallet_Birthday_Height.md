<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Wallet_Birthday_Height.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Tsayin Fara Neman Bayanai na wallet

> Tubalin bayanai da wallet ɗinku ke fara nema daga gare shi idan yana sake gina ma'aunin kuɗinku. Ku rubuta shi kusa da jumlolin dawowa da wallet ɗinku.

Abin da za ku koya: ma'anar tsayin fara neman bayanai, dalilin da ya sa wallet masu kariya ta sirri suke buƙatarsa, abin da ke faruwa idan ya yi nisa gaba ko baya, da yadda za ku nemo shi, ƙiyasta shi ko gyara shi a cikin ZODL, Zkool, zingo-cli da Zallet.

Tsayin fara neman bayanai na wallet lambar tubali ce: wurin da wallet ke fara duba chain don neman mu'amalar kudinsa. [ZIP 326](https://zips.z.cash/zip-0326) ya ayyana shi a matsayin iyakar ƙasa da wallet ya sani, wato tubalin farko da asusun zai iya karɓar kuɗi a cikinsa. Idan kuka ƙirƙiri wallet, manhajar tana adana ranar farawa a gare ku. Idan kuka dawo da wallet daga jumlolin dawowa da wallet ko viewing key, yawanci sai kun sake shigar da ita, domin jumlolin ba su ƙunshi wannan bayanin ba.

Dalilin da ya sa wannan yake da muhimmanci. Idan ranar farawa ta yi nisa gaba, wallet ɗin da aka dawo da shi zai nuna ma'aunin kuɗi ƙasa da na ainihi, ko sifili, duk da cewa kuɗin suna nan lafiya a kan chain. Idan ta yi nisa sosai baya, aikin dawowa da zai iya ɗaukar mintuna na iya ɗaukar sa'o'i. Rubuta lambar lokacin da kuke adana kwafin jumlolin dawowa da wallet yana ɗaukar ƴan daƙiƙa kaɗan kuma yana hana waɗannan matsalolin biyu.

## A taƙaice

- Tsayin fara neman bayanai shi ne tubalin bayanai da wallet ɗinku ke fara bincikawa daga gare shi. Ya kamata ya kasance a daidai ko kafin tubalin bayanan mu'amalar kuɗi ta farko ta wallet.
- Idan ya yi nisa gaba: ba za a gano biyan kuɗin da aka karɓa kafin wannan lokaci ba, kuma ma'aunin kuɗin zai yi kuskure. Kuɗin suna nan; ku dawo da wallet ko ku sake bincika ta da tsayin da ya fi baya.
- Idan ya yi nisa baya: ba za a rasa komai ba, amma daidaitawa ta farko za ta ɗauki tsawon lokaci.
- Jumlolin dawowa da wallet ɗinku ba su ƙunshi wannan bayanin ba. ZODL yana nuna shi a allon jumlolin dawowa da wallet, Zkool yana kiransa “Tsayin Haihuwa”, zingo-cli yana amfani da `--birthday`, kuma Zallet na buƙatar `birthday_height` don dawo da asusu.
- Idan ba ku san shi ba, ku zaɓi tsayin da kuka tabbatar yana gabansu: ƙiyasin wata-wata na ZODL, kayan aikin ƙiyasta Ranar Fara wallet[](https://zechub.wiki/tools?tool=wallet-birthday) a wiki, ko tsayin sabunta dokokin Zcash da ya faru kafin ku fara amfani da wallet ɗin.

## Misali na gani

Ku yi tunanin kuna neman a ɗakin rarraba wasiƙu a nemo duk wasiƙun da aka taɓa aiko muku. Babu suna a wajen ambulan, don haka ma'aikacin dole ne ya gwada mabuɗinku a kan kowane ambulan da ke cikin kundin. Ku ce “a fara daga ranar da na ƙaura zuwa nan” kuma binciken zai yi sauri kuma ya cika. Ku ce “a fara daga watan da ya gabata” kuma ba za a taɓa duba tsofaffin wasiƙun ba. Ku ce “a fara daga ranar da aka buɗe ginin” kuma ba za a rasa komai ba, amma binciken zai ɗauki lokaci mai tsawo sosai.

## Dalilin da ya sa wallet masu kariya ta sirri ke buƙatar wurin farawa

Ana ɓoye biyan kuɗi masu kariya ta sirri ga wanda zai karɓa, kuma babu abin da ke kan chain da ke nuna wane ne mamallakin kowace fitarwa. Wallet na gano kuɗinsa ta hanyar gwada warware ɓoyayyen bayanai: yana ƙoƙarin warware kowane fitarwa mai kariya ta sirri da viewing keys ɗinsa, sannan ya riƙe waɗanda suka yi nasara ([ZIP 307](https://zips.z.cash/zip-0307)). Haka kuma, wallet mai sauƙi dole ne ya sauke waɗannan bayanai daga sabar wallet mai sauƙi don kowane tubalin bayanan da yake bincikawa, don haka binciken yana cin bandwidth da lokaci.

Ranar farawa tana gaya wa wallet inda zai iya farawa cikin aminci. Takardun Zkool sun bayyana cewa yana tsallake tubalan bayanan da ke gaban tsayin haihuwa domin akwai yiwuwar miliyoyin mu'amalar kudi da za a bincika a cikinsu. Wallet ɗin kuma yana riƙe da yanayin bishiyar commitment ta Kimar kudi ta sirri kamar yadda take a tubalin bayanan da ya gabaci ranar farawa kai tsaye, don ya iya gina hanyoyin Merkle da yake buƙata don kashe Kimar kudi ta sirri da ya gano daga baya. A cikin ɗakunan karatu na wallet na Zcash, wannan yanayin bishiya yana cikin bayanan ranar farawa ([`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html)).

Jumlolin dawowa da wallet ba za su iya ɗauke da ranar farawa ba. Jumlolin [BIP 39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki) suna ƙunshe da bazuwar bayanai da lambar tantancewa kawai, saboda haka dole ne a adana ranar farawa dabam. ZODL ya bayyana cewa kwafinsa na ajiya ya ƙunshi kalmomi 24 tare da tsayin tubali na zaɓi, wato ranar fara wallet ([ZODL goyon bayan](https://support.zodl.com/article/12-backing-up-zodl)).

## Idan ya yi nisa gaba ko baya

| Ranar farawa da kuka shigar | Abin da zai faru | Abin da za ku yi |
|---|---|---|
| A daidai ko kaɗan kafin mu'amalar kudi ta farko | Za a gano komai kuma daidaitawa za ta ɗauki mafi ƙarancin lokaci | Babu komai |
| Tun da wuri sosai kafin mu'amalar kudi ta farko | Za a gano komai, amma daidaitawa ta farko za ta ɗauki tsawon lokaci kuma ta yi amfani da ƙarin bayanai | Babu komai, ko ku jira ta kammala |
| Bayan mu'amalar kudi ta farko | Ba za a gano kuɗin da aka karɓa kafin ranar farawa ba, don haka ma'aunin kuɗi da tarihin mu'amala za su yi kuskure | Ku dawo da wallet ko ku sake bincika ta da tsayin da ya fi baya (duba ƙasa) |

ZIP 326 ya lura cewa a al'adance, yana da aminci wallet ya yi amfani da tsayin ranar farawa da aka zaɓa da wuri domin yin taka-tsantsan. Jagorar Zkool ma ta bayyana haka daga mahangar mai amfani: ba lallai ne ƙimar ta zama daidai ba, amma dole ne ta yi ƙasa da ainihin tsayin haihuwa.

Kuɗin da ranar farawa ta makara ta ɓoye ba su ɓace ba. Suna nan a kan chain, kuma makullanku ne ke sarrafa su har yanzu; wallet ɗin kawai bai taɓa duba waɗannan tubalan bayanan ba.

Wallet kuma suna amfani da ranar farawa wajen yanke shawarar waɗanne pool za su bincika. ZIP 326, wanda har yanzu daftari ne, ya umurci wallet kada su bincika pool na Orchard ko kaɗan ga asusun da ranar farawarsa ta biyo bayan sabunta dokokin Zcash ta Ironwood (NU6.3, tubalin bayanai na 3,428,143), domin asusun da aka ƙirƙira bayan wannan sabuntawa ba zai iya karɓar kuɗi a pool na Orchard ba.

## Nemo tsayin ranar farawa

- **ZODL.** Ana nuna tsayin ranar farawa a allon kwafin jumlolin dawowa da wallet ([ZODL goyon bayan](https://support.zodl.com/article/13-recovering-your-zodl-wallet)). Kuna iya buɗe wannan allon a kowane lokaci daga menu na “...” ta zaɓar Ƙari > Saitunan Ci-gaba > Zodl Jumlolin Dawowa da wallet ([ZODL goyon bayan](https://support.zodl.com/article/12-backing-up-zodl)).
- **Zkool.** Kowane asusu yana da tsayin haihuwa, wanda za ku iya gani kuma ku canza a shafin gyaran asusun ([Zkool takardun bayanai](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** Umarnin `birthday` yana nuna shi, kuma `recovery_info` yana nuna jumlolin dawowa da wallet tare da ranar farawa da adadin asusu ([zingo-cli umarni](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/src/commands.rs)).
- **Zallet.** Jagorar adana kwafi tana neman ku rubuta, ga kowane asusu, lambar gano zuriyar makulli, ZIP lambar asusun 32, sunan asusun da tsayin ranar farawa ([Zallet littafi](https://zcash.github.io/zallet/guide/backup.html)).
- **Sauran wallet.** Ku duba allon adana kwafi ko saituna don neman “ranar farawa”, “tsayin haihuwa” ko tsayin tubalin bayanai. Idan wallet ɗinku bai nuna ko ɗaya ba, ku rubuta ranar da kuka ƙirƙire shi.
- **Kayan aikin wiki.** Kayan aikin ƙiyasta Ranar Fara wallet[](https://zechub.wiki/tools?tool=wallet-birthday) yana ƙiyasta tsayi daga ranar da kuka shigar.

## Idan ba ku san shi ba

1. Ku nemo farkon ranar da wallet zai iya karɓar ZEC: janyewar farko daga dandali na cinikin kudaden dijital, tsohon biyan kuɗi, ko ranar da kuka girka manhajar.
2. Ku yi amfani da kayan aikin ƙiyasta Ranar Fara wallet[](https://zechub.wiki/tools?tool=wallet-birthday) a wiki: shigar da ranar da kuka ƙiyasta, sai ya dawo da tsayin tubalin bayanai.
3. A cikin ZODL, ku yi amfani da **Ƙiyasta tsayin tubalin bayanai** yayin dawo da wallet, sannan ku zaɓi shekara da wata da kuka fara amfani da wallet ([ZODL goyon bayan](https://support.zodl.com/article/13-recovering-your-zodl-wallet)).
4. Idan ba haka ba, ku yi amfani da tsayin sabunta dokokin Zcash da ya faru kafin wannan rana. Duk wani tubalin bayanai da ya gabaci mu'amalar kuɗi ta farko zai yi, kuma waɗannan suna da sauƙin samu:

| Sabunta dokokin Zcash | Tsayin tubalin bayanai | Ranar (UTC) |
|---|---|---|
| Sapling | 419,200 | Oktoba 29, 2018 |
| Canopy | 1,046,400 | Nuwamba 18, 2020 |
| NU5 | 1,687,104 | Mayu 31, 2022 |
| NU6 | 2,726,400 | Nuwamba 23, 2024 |
| NU6.1 | 3,146,400 | Nuwamba 24, 2025 |
| Ironwood (NU6.3) | 3,428,143 | Yuli 28, 2026 |
| NU7 | 3,543,405 | Nuwamba 6, 2026 |

An samo tsayin daga shafin kowace sabunta dokokin Zcash mai ZIP, kuma shafin [Sabunta Dokokin Zcash](../start-here/network-upgrades) ya jera su duka. Don samun ƙiyasin da ya fi kusa, ku ƙirga baya daga wani sanannen tsayi: an ƙayyade tazarar da ake so da daƙiƙa 75 ga kowane tubalin bayanai tun daga Blossom a Disamba 2019, kusan tubalan bayanai 1,152 a rana ([ZIP 208](https://zips.z.cash/zip-0208)), da daƙiƙa 25 tun daga NU7, kusan 3,456 a rana ([ZIP 218](https://zips.z.cash/zip-0218)). Ainihin lokutan tubalan bayanai suna bambanta, saboda haka ku zagaye da tazarar da ta dace zuwa tubalan da suka fi baya.

5. Idan ba ku da wata masaniya ko kaɗan, tsayin fara aiki na Sapling, wato 419,200, ya yi wuri don kuɗaɗen kariya ta sirri na duk wani wallet da aka dawo da shi daga jumlolin dawowa da wallet. Makullan kariya ta sirri da aka samo daga zuriyar makulli ([ZIP 32](https://zips.z.cash/zip-0032)) suna farawa daga Sapling, domin ba a taɓa amfani da tsarin samo zuriyar makulli da aka ƙayyade wa Sprout ba. Amma bincikawa daga can na ɗaukar lokaci mai tsawo a waya. zingo-cli kuma yana karɓar `--birthday 0` don bincika daga farkon chain, wanda fayil ɗin README ɗinsa ya bayyana cewa yana ɗaukar lokaci mai tsawo. Adireshoshin bayyane ga jama'a sun wanzu tun lokacin ƙaddamarwa, kuma wallet na zcashd na iya kasancewa tun kafin Sapling ma; littafin Zallet ya ambaci wannan yayin bayanin yadda ƙaura ta zcashd ke zaɓar ranar farawa.

## Gyara ranar farawa da ta yi nisa gaba

- **ZODL.** Ku sake dawo da wallet ta amfani da ranar farawa da ta fi baya. Ku tabbatar cewa an adana kwafin jumlolin dawowa da wallet, ku sake saita manhajar daga menu na “...” ta zaɓar Ƙari > Saitunan Ci-gaba > Sake Saita Zodl, sannan ku dawo da wallet ta amfani da tsayin da ya fi baya. Labarin goyon bayan ZODL game da sake binciken asusun Keystone yana amfani da waɗannan matakai ([ZODL goyon bayan](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)).
- **Keystone tare da ZODL.** Idan kuka haɗa Keystone da ke ɗauke da ZEC da sabon shigarwar ZODL, ZODL yana nuna kuɗin Keystone ne kawai daga lokacin da kuka haɗa su. Hanyar warware matsalar a wannan labarin ita ce: sake saitawa, dawo da wallet da ranar farawa da ta gabaci lokacin da kuka fara saka kuɗi a Keystone, nan take ku sa wayar a yanayin jirgin sama, ku haɗa Keystone, sannan ku kashe yanayin jirgin sama ku bar wallet ta daidaita.
- **Zkool.** Ku canza tsayin haihuwa a shafin gyaran asusun. Daga nan Zkool zai share bayanan daidaita asusun sannan ya sake daidaitawa daga sabon tsayin; kuɗinku ba za su ɓace ba ([Zkool takardun bayanai](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** `rescan` yana share bayanan chain sannan ya sake daidaitawa daga ranar farawa da aka adana. Don amfani da ranar farawa da ta fi baya, ku dawo da wallet a sabon `--data-dir` mai ƙananan `--birthday`, domin ƙoƙarin dawo da wallet a kundin adireshi da tuni yake ɗauke da wallet ba ya aiki ([zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)).

## Ƙaura da wallet na zcashd zuwa Zallet

Idan Zallet ya ƙaura da wallet na zcashd, yana ƙiyasta ranar farawa daga mu'amalar kudin wallet ɗin da kansa. Littafin Zallet ya yi gargaɗin cewa idan zebrad bai daidaita bayan tubalan bayanan da ke ɗauke da waɗannan mu'amalar kudi ba, a wasu lokuta ƙaurar na iya zaɓar ranar farawa da ta zo bayan tarihin wallet ba tare da nuna kuskure ba, misali idan mu'amalar farko ta faru kafin Overwinter. Ku jira har sai zebrad ya kai ƙarshen chain kafin ku yi ƙaura ([Zallet littafi](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)). Jagorar ƙaura ta [](../guides/migration-guide-zcashd-to-zebrad-zallet) ta ƙunshi sauran matakan ƙaurar.

## Ajiye shi tare da kwafin ajiyarku

- Ku rubuta tsayin ranar farawa kusa da jumlolin dawowa da wallet, tare da sunan manhajar wallet. ZODL yana ɗaukar kalmomi 24 da tsayin tubalin bayanai a matsayin kwafi ɗaya na ajiya.
- Idan kuka ƙara asusu daga baya, ku rubuta ranar farawa ta kowanne. Zallet yana adana ɗaya ga kowane asusu, haka kuma Zkool yana adana ɗaya ga kowane asusu.
- Ranar farawa lambar tubalin bayanai ce kawai. Ba za ta iya kashe kuɗi ko bayyana wani abu ba, sai dai ta iya nuna lokacin da aka ƙirƙiri wallet, amma ana buƙatar ta wajen dawo da wallet, don haka ku ajiye ta tare da jumlolin dawowa da wallet.

## Kurakurai da Aka Fi Sani

- Dawo da tsohon wallet ba tare da shigar da ranar farawa ba. Misali, Zkool yana amfani da tsayin yanzu idan kuka dawo da wallet kuka bar filin babu komai (yana neman ku tabbatar da farko), saboda haka za a tsallake duk bayanan da suka gabata.
- Ƙiyasta ranar farawa daga kwanan wata sannan a zagaye ta ta hanyar da ba daidai ba. Koyaushe ku zagaye zuwa tubalin da ya fi baya, kada ku zaɓi wanda ya fi gaba.
- Zaton cewa ma'aunin kuɗi sifili bayan dawo da wallet yana nufin kuɗin sun ɓace. Ku fara duba ranar farawa.
- Farawa daga tubalin bayanai na 0 ko daga Sapling a waya alhali kun san kusan lokacin da kuka fara. Hakan yana aiki, amma daidaitawar na iya ɗaukar lokaci mai tsawo fiye da yadda ake buƙata.
- Rubuta jumlolin dawowa da wallet amma ba ranar farawa ba.

## Ƙamus

| Kalma | Ma'anarta a sauƙaƙe |
|---|---|
| Birthday height | Tubalin bayanan da wallet ke fara bincikawa daga gare shi; ya kamata ya kasance a daidai ko kafin mu'amalar kudi ta farko ta wallet |
| Block height | Lambar tubalin bayanai a cikin chain, ana ƙirgawa daga tubalin farko na chain, wanda lambar tasa ita ce 0 |
| Trial decryption | Ƙoƙarin warware kowane fitarwa mai kariya ta sirri da makullanku domin a gano waɗanda suke naku |
| Rescan | Share bayanan da aka daidaita a wallet da sake bincika chain daga wani tsayin da aka zaɓa |
| Note commitment tree | Bayanin Kimar kudi ta sirri da ke kan blockchain; wallet na buƙatar yanayinta don tabbatar da cewa Kimar kudi ta sirri tana wanzuwa yayin kashe ta |

## Tambayoyi da Ake Yawan Yi

Shin ranar farawa tana cikin jumlolin dawowa da wallet? A'a. Jumlolin BIP 39 suna ƙunshe da bazuwar bayanai da lambar tantancewa kawai. Ku rubuta ranar farawa dabam.

Na dawo da wallet, amma ma'aunin kuɗin sifili ne. Kuɗina sun ɓace? Ba lallai ba ne. Idan ranar farawa da kuka shigar ta zo bayan biyan kuɗin da kuka karɓa, wallet bai taɓa bincika waɗannan tubalan bayanan ba. Ku dawo da wallet ko ku sake bincika ta da tsayin da ya fi baya, kamar yadda aka bayyana a sama.

Shin wallet ɗin kallo-kawai ma yana buƙatar ranar farawa? Eh. Zkool yana neman tsayin haihuwa lokacin da kuka dawo da asusu daga makulli, kuma zingo-cli yana buƙatar `--birthday` tare da `--viewkey`. Ku duba [Viewing Keys](../zcash-tech/viewing-keys).

Shin matsala ce idan ranar farawata ta yi nisa sosai baya? Ga lokaci da bayanai kawai. Ba za a rasa komai ba.

Shin wani zai iya amfani da tsayin ranar farawata don cutar da ni? Ita kaɗai lambar tubalin bayanai ce kawai. Ba ta ba da damar samun kuɗi ko mu'amalar kudi ba; a mafi yawa tana iya nuna lokacin da kuka fara amfani da wallet.

## Gwada fahimtarku

Kun dawo da wallet da kuka fara amfani da shi a Maris 2024, sannan kuka shigar da tsayin NU6, wato 2,726,400, a matsayin ranar farawa. Me za ku gani?

<details>
<summary>Amsa</summary>

An kunna NU6 a Nuwamba 2024, bayan biyan kuɗinku na farko, saboda haka duk abin da aka karɓa kafin tubalin bayanai na 2,726,400 zai ɓace daga ma'aunin kuɗi da tarihin mu'amala. Tsayin NU5, wato 1,687,104 (Mayu 2022), da ya kasance zaɓi mai aminci. Ku sake dawo da wallet ta amfani da wannan tsayi ko wani tsayin da ya gabaci Maris 2024.
</details>

### Albarkatu

- [ZIP 326: NU6.3 Sakamakon da Ya Shafi Wallet](https://zips.z.cash/zip-0326), ma'anar tsayin ranar farawa da ƙa'idojin binciken pool na Orchard da Ironwood (daftari)
- [ZIP 307: Ƙa'idar Wallet Mai Sauƙi don Gano Biyan Kuɗi](https://zips.z.cash/zip-0307)
- [ZIP 32: Wallet Masu Kariyar Sirri Masu Makullin Da Aka Ƙayyade Daga Zuriyar Makulli](https://zips.z.cash/zip-0032)
- [BIP 39: Lambar Tunawa don Samar da Makullan da Aka Ƙayyade](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [ZODL goyon bayan: Adana kwafin Zodl jumlolin dawowa da wallet](https://support.zodl.com/article/12-backing-up-zodl)
- [ZODL goyon bayan: Dawo da wallet ɗin Zodl](https://support.zodl.com/article/13-recovering-your-zodl-wallet)
- [ZODL goyon bayan: Sake binciken wallet na Keystone da ke akwai](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)
- [Zkool takardun bayanai: Manajan Asusu](https://hhanh00.github.io/zkool2/guide/accounts.html) da [Gyara Asusu](https://hhanh00.github.io/zkool2/recipe/account.html)
- [zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)
- [Zallet littafi: Adana Kwafi](https://zcash.github.io/zallet/guide/backup.html) da [Ƙaura da wallet na zcashd](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)
- [`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html) a cikin zcash_client_backend
- Tsayin fara aiki: [ZIP 205](https://zips.z.cash/zip-0205), [ZIP 251](https://zips.z.cash/zip-0251), [ZIP 252](https://zips.z.cash/zip-0252), [ZIP 253](https://zips.z.cash/zip-0253), [ZIP 255](https://zips.z.cash/zip-0255), [ZIP 258](https://zips.z.cash/zip-0258), [ZIP 259](https://zips.z.cash/zip-0259)
- Kayan aikin ƙiyasta Ranar Fara wallet[](https://zechub.wiki/tools?tool=wallet-birthday) a wiki na ZecHub

### Duba kuma

[Zcash Daidaita Wallet](../zcash-tech/zcash-wallet-syncing)

[Dawo da Kuɗi](../using-zcash/recovering-funds)

[Jumlolin Zuriyar Makulli na Tunawa](../zero-to-zero-knowledge/mnemonic-seed-phrases)

[Viewing Keys](../zcash-tech/viewing-keys)

[Sabunta Dokokin Zcash](../start-here/network-upgrades)

[Wallet](../using-zcash/wallets)

[Kayan aikin ƙiyasta ranar fara wallet](https://zechub.wiki/tools?tool=wallet-birthday)
