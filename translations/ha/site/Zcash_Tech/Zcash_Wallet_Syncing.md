<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zcash Daidaita wallet

> Daidaitawa ita ce yadda wallet ke gano kuɗaɗen kansa masu kariya ta sirri. Yana tafiyar hawainiya saboda Zcash ba zai iya barin sabar ta nemo su ba, don haka kowane wallet sai ya yi wani ɓangare na aikin da kansa.

## A taƙaice

- Sabar ba za ta iya nemo ma'aunin kuɗin da ke da kariya ta sirri kamar yadda take yi wa Bitcoin ba, domin mu'amalolin kudi masu kariya ta sirri suna ɓoye bayanansu.
- Wallets marasa nauyi suna sauke ƙananan tubalan bayanai (compact blocks) daga sabar kamar lightwalletd, sannan su warware bayanan da suka dace a cikin na'urar ta amfani da makullansu.
- Warwarewa da sarrafa waɗannan tubalan bayanai yana ɗaukar lokaci, don haka wallets suna amfani da dabaru masu sauri domin ku iya kashe kuɗi da wuri.
- Mafi yawan waɗannan dabaru suna musanya ƙarin ƙwaƙwalwar ajiya ko ƙarfin sarrafawa da sauri.

## Dalilin da ya sa daidaitawa ke da wuya

Zcash na amfani da proof na zero-knowledge don ɓoye bayanan mu'amalolin kudi daga waɗanda ba su da alaƙa da su. Ku yi tunanin chain a matsayin babban ɗakin wasiku cike da kwalaye a kulle. Idan kuɗin bayyane ga jama'a ne, ma'aikacin zai iya karanta lakabin ya gaya muku waɗanne kwalaye naku ne. A Zcash, lakabin suna ɓoye, don haka wallet ɗinku sai ya ɗauki makullansa ya gwada kwalayen a hankali da kansa.

Wallet marar nauyi ba ya adana cikakkiyar sarkar tubalan. Yana dogara ne da sabar, amma sabar ba za ta iya ganin bayanan mu'amalar kudi ba, don haka ba za ta iya amsa tambayar …menene ma'aunina?… ba. Zcash na magance wannan ta hanyar raba aikin:

1. **Ƙananan tubalan bayanai.** Sabar kamar lightwalletd tana karɓar bayanai daga full node, ta adana kawai abin da wallet ke buƙata domin gano mu'amalolinsa. Waɗannan ƙananan tubalan bayanai sun fi cikakkun tubalan bayanai ƙanƙanta sosai.
2. **Warwarewa a cikin na'urar.** Wallet ɗin yana sauke ƙananan tubalan bayanan kuma yana gwada warware kowace fitarwa mai kariya ta sirri ta amfani da makullansa. Waɗanda aka warware su ne kuɗin da aka biya masa. Wannan ita ce gwada warwarewa.
3. **Rikodin bayanai a cikin na'urar.** Domin kashe Kimar kudi ta sirri, wallet ɗin yana kuma adana shaidar kasancewa (witness), wato proof cewa Kimar kudi ta sirri tana cikin bishiyar commitment. Ci gaba da sabunta shaidun kasancewa wani ɓangare ne na aikin daidaitawa.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Bishiyar Merkle: Ana yin hash ga mu'amalolin kudi 8 ɗaiɗaiku, sannan a haɗa su bibbiyu, har a samu hash guda ɗaya na tushe" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Ko da ƙananan tubalan bayanai suna ɗaukar lokaci kafin a sarrafa su, musamman idan tubalan bayanan suna ɗauke da mu'amalolin kudi da yawa. Kowace hanya da ke ƙasa wata dabara ce ta rage wannan jira. Ku duba [Masu Kula da Lightwallet](/zcash-tech/lightwallet-nodes) domin bayanin ɓangaren sabar.

## Dabaru a taƙaice

| Dabara | Babban ra'ayi | Inda ake amfani da ita | Matsayi |
|---|---|---|---|
| Bincike marar bin tsari da kashe kuɗi kafin daidaitawa | Fara bincika zangunan da suka fi yiwuwa su ƙunshi Kimar kudi ta sirri da za a iya kashewa | Zcash Android SDK (fasalin da bai tabbata ba), Zingo's [Pepper Sync](/zcash-tech/pepper-sync) | An wallafa Pepper Sync; fasalin SDK yana ci gaba da haɓakawa bisa ga README ɗinsa |
| Slipstream | Sauke tubalan bayanai a layi ɗaya, bishiyar commitment marar cika da adanawa ta jinkiri | Znewco, kamfanin da ke ƙera Zodl ne ya wallafa shi (AGPL-3.0) | An wallafa shi, amma ƙungiyar aikin ce ta auna sakamakon gwaje-gwajen |
| Warp Sync | Sake aiwatar da gwada warwarewa, rage tsadar sabunta shaidun kasancewa da tace saƙonnin banza a gefen sabar | Ywallet, da Zkool (…Warp Sync 2…) | Ba a ƙara kula da Ywallet; ikirarin Zkool nasu ne |
| Blaze Sync | Bincika daga tubalin bayanai mafi sabo zuwa baya, tare da gudanar da matakan daidaitawa a layi ɗaya | Zecwallet | Na tarihi: wanda ke kula da shi ya ja da baya a 2022 |
| DAGSync | Bi sarkar kashe kuɗi daga sanannun ƙimomin kuɗi zuwa ƙimomin kuɗi na yanzu da ba a kashe ba | Shawarar Jack Grigg (str4d), Yuli 2022 | Shawara; ba a tabbatar da cewa an ƙaddamar da ita ba |
| Samowa ba tare da bayyana bayanai ba | Samo bayananku kaɗai ba tare da bayyana abin da kuka nema ba | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Bincike |

## Kashe kuɗi kafin daidaitawa da bincike marar bin tsari

Kashe kuɗi kafin daidaitawa yana ba ku damar kashe kuɗi jim kaɗan bayan buɗe wallet, ba tare da jiran cikakken daidaitawa ba. Yana aiki ta hanyar bincika tubalan bayanai ba bisa tsari madaidaiciya ba. Maimakon sarrafa chain daga mafi tsufa zuwa mafi sabo, wallet ɗin yana bincika zango-zango da dama, yawanci yana neman mu'amalolin kudi na baya-bayan nan yayin da ake ci gaba da sauke tsofaffin tubalan bayanai. Idan ya gano Kimar kudi ta sirri da ba a kashe ba ta kwanan nan, za a iya kashe wannan Kimar kudi ta sirri nan take. Abin da ake kashewa shi ne ɗan ƙarin ƙwaƙwalwar ajiya da ƙarfin sarrafawa.

README na Zcash Android SDK ya lissafo wata dabarar …Spend-before-Sync… cikin fasalolin da ba su tabbata ba, ya ce mai sarrafa ƙananan tubalan bayanansa na sarrafa tubalan bayanai daga sabar lightwalletd ba bisa tsari madaidaiciya ba, kuma ya ce fasalin yana ci gaba da haɓakawa. Haka kuma, wannan README ɗin yana ɗauke da sanarwar ƙarshen tallafi wadda ta bayyana cewa sigar 4.0.0 ita ce sigar ƙarshe ta SDK ɗin, don haka ku duba wane SDK ne wallet ɗinku ke amfani da shi.

Zingo's [Pepper Sync](/zcash-tech/pepper-sync) aiwatarwa ce da aka wallafa ta wannan ra'ayi. Kunshin ta yana ba wa zangunan tubalan bayanai fifiko, sannan ya fara bincika wanda ya fi fifiko, kuma ana iya dakatar da ita a ci gaba daga baya.

## Slipstream

Slipstream injin daidaitawa ne na buɗaɗɗen tushe don wallets marasa nauyi na Zcash, an rubuta shi da Rust kuma Znewco, Inc. (Zcash Open Development Lab) ne ke kula da shi a ƙarƙashin ƙungiyar zodl-inc a GitHub. Yana barin ɓangaren cryptography da dabarun wallet ga kunkunan librustzcash waɗanda ba a canza su ba, kuma shi ke kula da tsara ayyukan: sauke tubalan bayanai a layi ɗaya, bishiyar commitment marar cika, adanawa ta jinkiri, bin tubalin bayanai na ƙarshe da manufar jigilar Tor. README ɗinsa ya ce yana samar da irin wannan ma'ajiyar bayanan wallet ɗin da hanyar tunani take samarwa.

README ɗin ya ƙunshi sakamakon gwaje-gwajen wallet guda ɗaya a kan na'urori 4. A MacBook Pro mai guntu M4, ya nuna daidaitawa cikin kusan daƙiƙa 20 idan aka kwatanta da mintuna 22 da daƙiƙa 30 na SDK ɗin tunani, kuma a kan iPad na 2016 ya ɗauki mintuna 4 da daƙiƙa 43 idan aka kwatanta da awa 1 da mintuna 4. Waɗannan ma'aunai ne na aikin da kansa, ba gwaje-gwaje masu zaman kansu ba, kuma sun danganta da wallet da na'urar. An ba aikin lasisi AGPL-3.0-only, kuma akwai lasisin kasuwanci.

A wani rahoto dabam, jariar labarai ta ZecHub ta ranar 25 ga Yuni, 2026 ta ce Zodl 3.6.0 yana daidaita sabbin wallets daga kan tip ɗin chain na yanzu, kuma yana tsallake binciken da ba dole ba.

## Warp Sync

Warp injin daidaitawa ne na Hanh, mai habbaka manhaja na Ywallet, wanda aka sanar a matsayin sigar samun dama ta farko a Zcash Community Forum a ranar 6 ga Satumba, 2024 domin maye gurbin injin da ke cikin Ywallet. A cewar waɗannan saƙonnin, ya sake aiwatar da gwada warwarewa, ya daina aikawa da yin hash na commitments na saƙonnin banza domin sabunta shaidun kasancewa kawai, kuma yana amfani da matattarar saƙonnin banza a gefen sabar wadda ke watsar da mu'amalolin kudi masu fitarwa sama da 32. Haka kuma yana raba zangunan tubalan bayanai masu nauyi zuwa ƙananan sassa.

A gwajin marubucin da kansa, an daidaita wallet daga kunna Sapling cikin kusan mintuna 5 a kan Mac Air M1 tare da sabar a cikin na'urar, idan aka kwatanta da awa 1 da mintuna 26 ba tare da matatar saƙonnin banza ba. Wani mai amfani da dandalin ya bayar da rahoton kusan mintuna 8 a kan Intel i7 tare da sabar mai nisa. Haka kuma matatar ta yi kuskuren watsar da mu'amalolin kudi 7 a wannan gwajin, abin da ke nuna abin da ake sadaukarwa yayin tacewa. Waɗannan alkaluma na mai habbaka manhaja da wani mai amfani ne, ba sakamakon gwaji mai zaman kansa ba. Ku duba [zaren tattaunawar dandalin](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) da [Warp Sync](https://ywallet.app/warp/).

> Ba a ƙara kula da Ywallet kuma ba za a sabunta shi don Ironwood ba, don haka ba wallet ba ne da ya kamata a girka a yau. Wanda ya gaje shi shi ne Zkool, wanda ya bayyana kansa a matsayin wanda ya gaji Ywallet kuma ya ce yana daidaitawa da …Warp Sync 2…. Ikirarin saurin nasa na masu haɓakawa ne.

## Blaze Sync

Ƙungiyar Zecwallet ce ta haɓaka Blaze Sync, wanda ke bincika sarkar tubalan daga sabo zuwa baya, yana farawa daga tubalin bayanai mafi sabo. Wannan yana ba wa wallet damar gano ƙimomin kuɗi da aka kashe kafin waɗanda aka karɓa, da kuma sa ƙimomin kuɗi da ba a kashe ba su kasance a shirye ba tare da jiran cikakken daidaitawa ba. Haka kuma ya raba matakan daidaitawa (sauke tubalan bayanai, gwada warwarewa da sabunta shaidun kasancewa) kuma ya gudanar da su a layi ɗaya, abin da ya ƙara amfani da ƙwaƙwalwar ajiya da CPU domin samun sauri. Wannan na tarihi ne: A watan Mayu 2022, wanda ke kula da Zecwallet ya sanar da cewa zai ja da baya, ya kuma ce za a daina tallafa wa wallet ɗin cikin watanni 6 masu zuwa sai dai idan wata sabuwar ƙungiya ta ɗauki nauyin ([zaren tattaunawar dandalin](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Wani reshe na al'umma ya bayyana a ƙarƙashin ƙungiyar zingolabs a watan Yuni 2022.

## DAGSync

DAGSync wata dabarar daidaita wallet ce da Jack Grigg (str4d) ya gabatar a ranar 20 ga Yuli, 2022. Mu'amalolin kudi na wallet suna samar da jadawali mai karkata amma marar zagaye (DAG): Kuɗi na gudana daga mu'amalolin kudi na tushe ta hanyar kashewa zuwa ƙimomin kuɗi da ba a kashe ba. Maimakon bincika chain a jere madaidaiciya, DAGSync yana bin wannan sarkar kashe kuɗi daga sanannun ƙimomin kuɗi zuwa ƙimomin kuɗi na yanzu na wallet da ba a kashe ba, ta amfani da warwarewa mai niyya. Manufar ita ce samar da ƙaramar ƙima tabbatacciya ta ma'aunin kuɗin da za a iya kashewa da wuri, sannan a tabbatar da cikakken ma'auni daga baya. Lokacin da aka wallafa shi, saƙon ya ce ƙungiyar ECC core tana aiki kan aiwatar da shi a cikin kunkunan Zcash Rust. Saƙon bai bayyana ko an ƙaddamar da shi ba, kuma wannan shafi bai iya tabbatar da hakan ba. Ku duba [saƙon asali](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Jadawali mai karkata amma marar zagaye mai nodes 5, daga a zuwa e, inda kibau ke nuna gaba kawai kuma ba sa komawa kan node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Shin tubalan bayanai na daƙiƙa 25 suna rage saurin daidaitawa?

NU7 ya rage lokacin da ake nufi kowane tubalin bayanai ya ɗauka daga daƙiƙa 75 zuwa 25, don haka wallets suna ganin tubalan bayanai sau 3 fiye da da. Wani gwajin al'umma da aka wallafa kan shawarar daƙiƙa 25 ya auna lokacin bincike a cikin Swift SDK na Zodl (v0.18.1-beta) a kan kwaikwayon iPhone 17, ta amfani da lightwalletd na kwaikwayo mai ɗauke da mu'amalolin kudi na ainihin mainnet. Da adadin ayyukan Orchard iri ɗaya, ninka adadin tubalan bayanai sau 3 ya ƙara kusan milisakan 18 (kusan 2%) ga lokacin bincike, kuma marubucin ya kammala cewa tsadar binciken tana bin adadin ayyuka ne maimakon adadin tubalan bayanai. Marubucin ya taimaka wajen rubuta shawarar, ya gwada a kan kwaikwayo ba na'ura ta gaske ba, kuma bai auna lokacin saukewa ba, don haka ku ɗauke shi a matsayin sakamako mai iyaka ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Bayan bincike mai sauri

Bincike mai sauri yana nufin wallet ɗin har yanzu yana sarrafa bayanai masu yawa. Akwai ɓangarori 2 na bincike da ke ƙoƙarin kauce wa hakan.

- **Samowa ba tare da bayyana bayanai ba.** Zcash Foundation ya yi nazarin [Samun Saƙo ba tare da Bayyana Bayanai ba (OMR)](https://zfnd.org/oblivious-message-retrieval/) don ganin ko zai iya magance matsalolin aiki na baya-bayan nan da suka shafi masu amfani da wallets. [Samun bayanai ba tare da bayyana su ba](/zcash-tech/private-information-retrieval) yana ba wallet damar samo wani abu ba tare da sabar ta san wanda aka nema ba.
- **Cire bayanan biyan kuɗi daga blockchain.** [Project Tachyon](/zcash-tech/project-tachyon) shawara ce ta dakatar da amfani da blockchain wajen isar da sirrin biyan kuɗi, ta yadda wallets ba za su buƙaci gwada warwarewa ko kaɗan ba. Ba a fara amfani da ita ba.

Saƙon Zcash Security kan [saƙonnin sirri masu iya faɗaɗawa](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) ya bayyana wannan matsala ma. Wasu wallets suna kuma sauke duk bayanan sakon sirri, ban da waɗanda suka shafi adireshin karbar kudi, wanda ke inganta sirrin kudi amma yana buƙatar ƙarin albarkatu.

## Kurakurai gama-gari

- **Zaton cewa sabar ta san ma'aunin kuɗinku.** Abin da take yi kawai shi ne isar da ƙananan tubalan bayanai. Wallet ɗinku ne ke warware su da kuma fassara su a cikin na'urar ta amfani da makullanku.
- **Dakatar da daidaitawa da wuri.** Wasu dabaru suna sa kuɗin da za a iya kashewa na baya-bayan nan su kasance a shirye kafin daidaitawa ya ƙare, amma ana iya ci gaba da sarrafa tarihin da ya gabata da wasu ƙimomin kuɗi.
- **Kwatanta daidaitawar Zcash da ta chain mai bayyane ga jama'a.** Tafiya a hankali na iya zama abin da ake sadaukarwa domin kiyaye sirrin kudi. Wallet ɗin yana yin aikin da sabar kuɗin jama'a za ta yi ta hanyar karanta asusunku a bayyane.

## Tambayoyi gama-gari

<FaqItem q="Me ya sa wallet ɗina ke ɗaukar lokaci mai tsawo yana daidaitawa?">

Wallet ɗin sai ya gwada warware fitowar kuɗi masu kariya ta sirri da kansa, kuma yawan aikin ya danganta da girman chain, ba yawan biyan kuɗin da kuka karɓa ba. Wallet ɗin da aka daɗe ba a buɗe ba yana da ƙarin abubuwan da zai biya bashi.

</FaqItem>

<FaqItem q="Shin sabar tana sanin ma'aunin kuɗina idan na daidaita wallet?">

A'a. Sabar tana aika ƙananan tubalan bayanai kuma ba ta ganin waɗanne fitowar kuɗi ne aka warware muku. Abin da sabar wallet marar nauyi za ta iya gani har yanzu an yi bayani a shafin [Masu Kula da Lightwallet](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Zan iya kashe kuɗi kafin daidaitawa ya ƙare?">

A cikin wallets da ke bincika ba bisa tsari madaidaiciya ba, eh, ga ƙimomin kuɗi da wallet ɗin ya riga ya gano. Ana iya ci gaba da loda tsohon tarihi.

</FaqItem>

<FaqItem q="Shin daidaitawa zai ƙara sauri?">

Ƙungiyoyi da dama suna aiki a kai, kuma wasu suna wallafa sakamakon gwaje-gwaje, amma waɗannan alkaluma na ayyukan kansu ne. Hanyoyin da ke guje wa bincike gaba ɗaya, kamar samowa ba tare da bayyana bayanai ba da Tachyon, bincike ne ko shawarwari kuma ba a fara amfani da su ba.

</FaqItem>

## Shafuka masu alaƙa

- [Masu Kula da Lightwallet](/zcash-tech/lightwallet-nodes) - kayayyakin more rayuwa na lightwalletd da wallets marasa nauyi ke dogara da su
- [Viewing Keys](/zcash-tech/viewing-keys) - makullan da wallets ke amfani da su wajen gano da warware Kimar kudi ta sirri tasu
- [Pepper Sync](/zcash-tech/pepper-sync) - injin daidaitawa na Zingo, tare da bincike marar bin tsari
- [Samun Bayanai ba tare da Bayyana su ba](/zcash-tech/private-information-retrieval) - samo bayanai ba tare da bayyana abin da kuka nema ba
- [Project Tachyon](/zcash-tech/project-tachyon) - shawarar cire gwada warwarewa
- [FROST](/zcash-tech/frost) - ikon sanya hannu da aka rarraba don ZEC masu kariya ta sirri

## Albarkatu

- [Slipstream a kan GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: Wallets na Zcash masu la'akari da jadawali](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Samun Saƙo ba tare da Bayyana Bayanai ba](https://zfnd.org/oblivious-message-retrieval/)
- [Kuɗi masu zaman kansu masu iya faɗaɗawa na buƙatar saƙonni masu zaman kansu masu iya faɗaɗawa](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
