<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transparent_Exchange_Addresses.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Menene Adireshoshin TEX na Zcash?

## A Taƙaice

* Adireshin TEX adireshin Zcash bayyane ga jama'a ne da aka rubuta a wani tsari dabam. Yana farawa da `tex1`, kuma an fayyace shi a cikin [ZIP 320](https://zips.z.cash/zip-0320).
* Yana gaya wa wallet ɗinku abu guda: ku biya wannan adireshin da kuɗin bayyane ga jama'a kawai.
* Idan ma'auninku yana cikin Mai kariya ta sirri, wallet mai dacewa yana yi muku matakai 2. Yana matsar da adadin zuwa adireshin bayyane ga jama'a na wucin gadi, sannan ya aika shi zuwa adireshin TEX.
* A 2023, Binance ya nemi al'ummar Zcash hanyar ƙin karɓar kuɗin da aka tura daga Mai kariya ta sirri da kuma mayar da su. Adireshoshin TEX su ne amsar, kuma Binance shi ne dandali na cinikin kudaden dijital a jerin ZecHub [Dandalan musayar kuɗi masu kula da kadarori](/using-zcash/custodial-exchanges) da ke karɓar kuɗin TEX.
* Tallafi ya ƙaru a ɓangaren aikawa ma: Coinbase yana ba masu amfani da shi damar aika ZEC zuwa adireshoshin TEX, kuma kayan aikin wallet sun fara ƙara tallafin ZIP 320.
* Biyan kuɗi zuwa adireshin TEX na bayyane ne a kan sarkar tubalan, kamar kowane biyan kuɗi na bayyane ga jama'a. Sauran ma'aunin ku na Mai kariya ta sirri yana zaman sirri.

## Bayani na Asali

Adireshin TEX na Zcash wani nau'in adireshin karɓa na musamman ne. TEX na nufin …Transparent Exchange… (Dandalin musayar kuɗi na bayyane ga jama'a). Sake-ƙodawa ne na adireshin Transparent p2pkh guda ɗaya ta amfani da Bech32m. Adireshoshin TEX suna farawa da `tex1`, kuma wani nau'i ne dabam da Unified Addresses.

Adireshin TEX yana gaya wa wallet mai dacewa ya yi mu'amalar kudi ta bayyane kawai (T -> T).

Ga yadda yake aiki: Idan wallet mai dacewa ya gano adireshin TEX, yana warware ƙodarsa don samo adireshin karɓar bayyane ga jama'a da ke cikinsa. Sai wallet ɗin ya aika kuɗin da ake buƙata don mu'amalar kudi daga pool mai kariya ta sirri zuwa wani adireshin bayyane ga jama'a na wucin gadi, na ɗan lokaci, wanda mai amfani ke sarrafawa (Z -> T). Sannan ya aika kuɗin zuwa adireshin karɓar bayyane ga jama'a da aka warware daga adireshin TEX (T -> T).

An bayyana ƙudurin fasaha na adireshoshin TEX a cikin Zcash [ZIP 320](https://zips.z.cash/zip-0320), wanda ya fayyace nau'in adireshi da aka keɓe don karɓar kuɗi daga adireshoshin bayyane ga jama'a.

![TEX](/content-images/ZashiTex-b1cbec5f07.webp)

### Yaya yawan amfani da adireshoshin TEX yake?

Amfani da su bai cika ko'ina ba tukuna, amma yanzu ba ya tsaya ga dandali guda ɗaya kawai. Ya kamata a bambanta muhimman ayyuka guda 2:

* **Bayar da adireshoshin TEX don ajiye kuɗi.** Binance shi ne dandali na cinikin kudaden dijital a jerinmu na [Dandalan musayar kuɗi masu kula da kadarori](/using-zcash/custodial-exchanges) da ke bayar da adireshin TEX don ajiye kuɗi, domin kuɗin su iso daga tushe bayyane ga jama'a ([ZIP 320, Bayani na asali](https://zips.z.cash/zip-0320#background)). ZIP 320 bai yi tsammanin sauran dandalan musayar kuɗi za su bayar da adireshoshin TEX ba, sai dai idan suna buƙatar sanin adireshin da aka aika biyan kuɗi daga gare shi.
* **Aika kuɗi zuwa adireshoshin TEX.** Wannan shi ne ɓangaren da ya haɓaka. A Oktoba 2024, Coinbase ya sanar da cewa masu amfani da Coinbase.com za su iya aika Zcash zuwa adireshoshin TEX ([Coinbase Sanarwar kadarori](https://x.com/CoinbaseAssets/status/1844428577921507416)). Kayan aikin wallet ma sun fara ƙara tallafin ZIP 320: KeepKey ya ƙara sa hannun mu'amalolin TEX a firmware 7.15 ([keepkey/hdwallet #75](https://github.com/keepkey/hdwallet/pull/75)), kuma an gyara ɗakin karatu na XChainJS `zcash-js` bayan ya ƙi karɓar adireshoshin `tex1` masu inganci (duba ƙarin bayani a ƙasa).

Saboda haka, ba kowa ke amfani da adireshoshin TEX ba tukuna, amma masu karatu kada su ɗauka cewa Binance ne kaɗai wurin da ake samun su.

### Yaushe Nake Buƙatar Adireshin TEX

#### Kuna buƙatar adireshin TEX idan kuna aika kuɗi zuwa adireshin bayyane ga jama'a ta wallet ɗin da ba ya tallafa wa aika kuɗi kai tsaye zuwa adireshin bayyane ga jama'a.

Wasu wallet ba sa ba da damar aika kuɗi kai tsaye zuwa adireshin bayyane ga jama'a, kuma mai karɓa na iya rashin samar da daidai irin wannan adireshin a tsarin TEX. Don haka, wani lokaci yana iya zama dole a sauya adireshin bayyane ga jama'a zuwa adireshin TEX. Ana iya yin hakan da hannu ta hanyar gudanar da aiwatarwa na asali da aka bayyana a cikin [zip-320](https://zips.z.cash/zip-0320#reference-implementation).

#### Kuna buƙatar adireshin TEX idan kuna aika kuɗi zuwa dandali na musayar kuɗi na tsakiya wanda ke buƙatar kuɗin su fito daga tushe bayyane ga jama'a.

[Binance](https://www.binance.com/) shi ne dalilin da ya sa aka ƙirƙiri adireshoshin TEX. A Nuwamba 2023, ya sanar da al'ummar Zcash cewa ana iya cire ZEC daga jerin dandalan musayar kuɗi, sai dai idan an samar da hanyar ƙin karɓar kuɗin da aka tura daga adireshoshin Mai kariya ta sirri da mayar da su ga wanda ya turo ([ZIP 320, Bayani na asali](https://zips.z.cash/zip-0320#background)). ZIP 320 bai yi tsammanin sauran dandalan musayar kuɗi za su bayar da adireshoshin TEX ba, sai dai idan suna buƙatar sanin adireshin da aka aika biyan kuɗi daga gare shi. Binance shi ne dandali na cinikin kudaden dijital a jerinmu na [Dandalan musayar kuɗi masu kula da kadarori](/using-zcash/custodial-exchanges) da ke karɓar kuɗi zuwa adireshin TEX.
Adireshoshin TEX suna sanar da wallet mai dacewa cewa duk kuɗin da aka aika zuwa wannan adireshin dole ne su kasance bayyane ga jama'a, kuma kada a aika kowane ƙimar kuɗi ta Mai kariya ta sirri zuwa gare shi.
Idan wani dandali kamar Binance ya ƙi karɓar kuɗin da aka tura, yana da hanyoyin da ake buƙata don mayar da kuɗin zuwa adireshin da suka fito. Hakan kuma yana taimaka wa ƙungiyoyi kamar Binance su bi dokoki da ƙa'idojin da gwamnatoci ko wasu hukumomi suka kafa.

### Waɗanne wallet ne ke tallafa wa adireshoshin TEX?

Kuna iya duba jerin da aka sabunta kwanan nan a shafinmu na [wallets](/using-zcash/wallets). Ku yi amfani da matatar adireshin TEX.

## Misali / Kwatanci

Ku yi tunanin ma'aunin ku na Mai kariya ta sirri kamar kuɗi ne a cikin amintaccen akwatin ƙarfe da aka kulle a gidanku. Babu wanda yake waje da zai iya ganin nawa ne a ciki.

Wani dandali kamar Binance yana da alama a kan teburinsa: Ana karɓar kuɗi ne kawai a cikin ambulaf mai haske, domin mai karɓar kuɗi ya ga inda kuɗin suka fito kuma ya mayar da su idan an buƙata. Adireshin TEX shi ne wannan alamar.

Idan wallet ɗinku ya ga alamar, yana fitar da adadin kuɗin daga akwatin, ya saka su cikin ambulaf mai haske da ke ɗauke da adireshin dawowarku (adireshin bayyane ga jama'a na wucin gadi), sannan ya kai ambulaf ɗin zuwa teburin. Akwatin yana nan a kulle, kuma babu wanda ya san abin da ke cikinsa.

## Ƙarin Bayani

### Yadda ake ƙirƙirar adireshin TEX

Adireshin bayyane ga jama'a na yau da kullum da ke farawa da `t1` yana ɗauke da hash na maɓalli mai tsawon bytes 20, wanda aka rubuta da Base58Check. Adireshin TEX yana ɗauke da bytes 20 iri ɗaya, amma an sake ƙodawa da Bech32m tare da kari `tex` (`textest` a testnet). Sauya ɗaya zuwa ɗayan yana buƙatar layukan lamba kaɗan, kamar yadda ZIP 320 ya nuna a aiwatarwarsa na asali.

Ƙirar mai sauƙi ta kasance buƙata daga Binance: sauyawar dole ne ta yi aiki da ɗakunan karatu na Base58Check da Bech32m kawai a cikin lambar ɓangaren gaban dandali na musayar kuɗi. An cire wani daftarin farko na ZIP 320 da ya haɗa wannan ra'ayi cikin Unified Addresses saboda wannan dalili.

Adireshoshin TEX sun ara tsarin ƙodawa na Bech32m daga tsarin Unified Address, amma ba su riƙe kusan komai daga tsarinsa ba. Idan ba ku saba da Bech32m da yadda ake tantance adireshoshin Zcash ba, shafin [Unified Addresses](/using-zcash/unified-addresses) ya bayyana muhimman bayanai ƙarƙashin [ZIP 316](https://zips.z.cash/zip-0316). Adireshin TEX ya bambanta da Unified Address ta hanyoyi 4 bayyanannu:

| | Unified Address (ZIP 316) | Adireshin TEX (ZIP 320) |
|---|---|---|
| Abin da yake ɗauke da shi | adireshoshin karɓa da dama da aka haɗa wuri guda | adireshin karɓar P2PKH guda ɗaya, bayyane ga jama'a |
| Kari da mutum zai iya karantawa (HRP) | `u` (mainnet) | `tex` (`textest` a testnet) |
| Ruɗarwa ta F4Jumble | eh | a'a |
| Lambobin nau'i na kowane adireshin karɓa | eh | a'a |

A taƙaice, adireshin TEX shi ne mafi sauƙin murfin Bech32m da za a iya yi: hash na maɓalli guda ɗaya na bayyane ga jama'a, kari na `tex`, kuma babu wani abu.

### Dokokin kulawa ga wallet da masu haɗa tsarin

Wannan shi ne abin da aiwatarwa da dama suka yi ba daidai ba, don haka ya dace a bayyana shi kai tsaye. Idan wallet ko mai haɗa tsarin ya gano adireshin TEX, **kada ya aika daga pool mai kariya ta sirri kai tsaye zuwa adireshin TEX.** ZIP 320 yana buƙatar dukkan abubuwan shigar da ake amfani da su wajen biyan kuɗi zuwa TEX su kasance bayyane ga jama'a, don haka ana yin biyan kuɗin a matakai 2:

1. **Fitar da kuɗi daga Mai kariya ta sirri.** Matsar da adadin daga pool mai kariya ta sirri zuwa sabon adireshin bayyane ga jama'a na wucin gadi wanda wallet ɗin ku ke da shi kuma kuke sarrafawa (Z -> T).
2. **Aika daga adireshin bayyane ga jama'a zuwa wani makamancinsa.** A aika kuɗin da aka fitar zuwa adireshin karɓar P2PKH da aka warware daga adireshin TEX (T -> T).

Akwai wasu ƙa'idoji da ke sa wannan hanya ta kasance lafiya, duk daga ZIP 320:

* Ya kamata a samo adireshin wucin gadi daga jumlolin dawowa da wallet, domin idan dandalin musayar kuɗi ya mayar da kuɗin, wallet ɗinku zai iya samowa da kashe su.
* Ya kamata a yi amfani da sabon adireshin wucin gadi a kowane lokaci, domin kada a iya haɗa biyan kuɗi daban-daban da juna.
* Mu'amalar kudi ta biyu ta kashe kuɗin bayyane ga jama'a kawai, domin dandalin musayar kuɗi ya ga ajiya bayyananniya daga adireshin bayyane ga jama'a zuwa makamancinsa.

An nuna yadda ake sauyawa da kwararar matakai 2 a cikin [ZIP Aiwarwa ta asali ta 320](https://zips.z.cash/zip-0320#reference-implementation). Wannan kuskure matsala ce ta gaske da ta faru kwanan nan: A Oktoba 2026, ɗakin karatu na XChainJS `zcash-js` ya ƙi karɓar adireshoshin `tex1` masu inganci, yana ba da kuskuren …Invalid 'to' address…, domin mai tantancewa ya karɓi tsarin Base58Check na `t1` kawai. Wannan ya hana ajiya zuwa ZEC a ayyukan da ke wallafa adireshin `tex1` ([issue #1782](https://github.com/xchainjs/xchainjs-lib/issues/1782)). An gyara hakan ta hanyar koyar da mai tantancewar ya karɓi tsarin ƙodawa na ZIP 320 ([PR #1783](https://github.com/xchainjs/xchainjs-lib/pull/1783)).

### Abin da aikawa ta TEX ke bayyana

Biyan kuɗi ta TEX biyan kuɗi ne bayyane ga jama'a, don haka ana iya ganinsa. Amma yana da kyau a fayyace abin da mai lura zai iya gani da wanda ba zai iya gani ba.

Abin da yake **bayyane** a kan blockchain:

* Adireshin bayyane ga jama'a na wucin gadi, domin yana bayyana a matsayin kuɗin da aka fitar a matakin farko da kuma kuɗin da aka kashe wajen aikawa ta ƙarshe.
* Adadin kuɗin biyu: ƙimar da ta fita daga pool mai kariya ta sirri a matakin Z -> T, da kuma ƙimar da aka aika a matakin T -> T.
* Adireshin karɓar bayyane ga jama'a na dandalin musayar kuɗi, wato adireshin P2PKH da aka ƙodawa a cikin adireshin TEX.

Abin da yake **ɓoye**:

* Sauran ma'aunin ku na Mai kariya ta sirri, da kuma waɗanne takardun kuɗi na sirri ne suka biya kuɗin. Matakin fitar da kuɗi daga Mai kariya ta sirri yana bayyana cewa *wani* ƙima ta fita daga pool zuwa adireshin wucin gadi, amma ba ya bayyana inda take a cikin pool.

Saboda haka, mai lura zai iya danganta adireshin wucin gadi da biyan kuɗin dandalin musayar kuɗi (kuɗi iri ɗaya ne, daga adireshin bayyane ga jama'a zuwa makamancinsa) kuma ya ga cewa an ƙara masa kuɗi daga cire kuɗi daga Mai kariya ta sirri. Ba zai iya danganta shi da sauran kuɗaɗen sirrinku ko ayyukanku na sirri ba. Babu wani abu a kan blockchain da ya nuna cewa biyan kuɗin …aika ta TEX… ne: Kamar yadda ZIP 320 ya bayyana, biyan kuɗi zuwa adireshin TEX ba ya bambanta da biyan kuɗi zuwa adireshin `t1` da ya dace da shi, domin dokokin yarjejeniyar nodes ba su canza ba kuma dokar gaba ɗaya tana cikin wallet.

![On-chain footprint of a TEX send: funds leave the shielded pool to an ephemeral transparent address, then go transparent-to-transparent to the exchange; the ephemeral address, both amounts and the exchange address are visible, while the rest of the shielded balance stays hidden](/content-images/tex-onchain-footprint.webp)

### Abin da sarkar tubalan ke nunawa

Dokar TEX tana cikin wallet. Nodes ba sa bincika ta, don haka dokokin yarjejeniyar nodes suna nan yadda suke. A kan blockchain, biyan kuɗi zuwa adireshin TEX yana kama da biyan kuɗi zuwa adireshin `t1` da ya dace da shi. Adadin kuɗin, adireshin wucin gadi, da adireshin dandalan musayar kuɗi duk a bayyane suke, kamar kowane mu'amalar kudi ta bayyane ga jama'a.

## Shafuka Masu Alaƙa

- [Unified Addresses](/using-zcash/unified-addresses): tsarin adireshi na `u1` ƙarƙashin ZIP 316, da muhimman bayanan Bech32m da adireshin TEX yake amfani da su.
- [Dandalan musayar kuɗi masu kula da kadarori](/using-zcash/custodial-exchanges): waɗanne dandalan musayar kuɗi ke karɓar waɗanne nau'ikan adireshi, ciki har da ajiya ta TEX na Binance.
- [Wallets](/using-zcash/wallets): Ku yi amfani da matatar adireshin TEX don nemo wallet da za su iya aika kuɗi zuwa adireshin TEX.
- [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools): wurin da ma'aunin ku na sirri yake kafin biyan kuɗi ta TEX ya fitar da wani ɓangare daga cikinsa.
- [Wa Zai Iya Ganin Zcash Payment](/start-here/who-can-see-your-zcash-payment): abin da yake bayyana bayan kuɗi sun fita daga pool mai kariya ta sirri.
- [Abin da Mai Binciken Block Zai Iya Gani](/zcash-tech/what-a-block-explorer-can-see): yadda biyan kuɗi na bayyane ga jama'a yake bayyana a kan blockchain.
- [Zcash Payment Request URIs](/using-zcash/payment-request-uris): wani ma'aunin wallet na cike bayanan biyan kuɗi tun farko.

**An sabunta ta ƙarshe:** Oktoba 2026
