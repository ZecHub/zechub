<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zcash Daidaita wallet

> Daidaitawa ita ce yadda wallet ke gano kuɗaɗenta masu kariya ta sirri. Yana ɗaukar lokaci saboda Zcash ba zai iya barin uwar garke ta yi binciken ba, don haka kowace wallet sai ta yi wani ɓangare na aikin da kanta.

## A taƙaice

- Uwar garke ba za ta iya bincika ma'aunin kuɗin da aka kare ta sirri kamar yadda take yi wa Bitcoin ba, saboda mu'amalolin kudi masu kariya ta sirri suna ɓoye bayanansu.
- Wallets masu sauƙi suna sauke ƙananan tubalin bayanai masu taƙaitaccen bayani daga uwar garke kamar lightwalletd sannan su warware bayanan da suka dace a na'urar gida ta amfani da makullansu.
- Warwarewa da sarrafa waɗannan tubalin bayanai yana ɗaukar lokaci, don haka wallets suna amfani da dabaru masu sauri don ku iya kashe kuɗi da wuri.
- Yawancin waɗannan dabaru suna musanya ƙarin ƙwaƙwalwa ko ƙarfin sarrafawa don samun sauri.

## Dalilin da ya sa daidaitawa ke da wahala

Zcash na amfani da proof na zero-knowledge don ɓoye bayanan mu'amala ga waɗanda ba su da alaƙa da ita. Ku yi tunanin chain a matsayin babban ɗakin wasiƙu cike da akwatuna masu kulle. Idan kuɗi bayyane ga jama'a ne, ma'aikacin zai iya karanta alamun da ke jiki ya gaya muku waɗanne akwatuna naku ne. Amma a Zcash alamun a ɓoye suke, don haka wallet ɗinku sai ta ɗauki makullanta ta gwada akwatunan a hankali da kanta.

Wallet mai sauƙi ba ta adana cikakkiyar sarkar tubalan. Tana dogara ga uwar garke, amma uwar garken ba ta iya ganin bayanan mu'amala, don haka ba za ta iya amsa …Menene ma'aunina?… ba. Zcash na magance wannan ta hanyar raba aikin:

1. **Tubalin bayanai masu taƙaitaccen bayani.** Uwar garke kamar lightwalletd tana karɓar bayanai daga full node sannan ta bar abin da wallet ke buƙata kawai don gano mu'amalolinta. Waɗannan tubalin bayanai masu taƙaitaccen bayani sun fi cikakkun tubalan bayanai ƙanƙanta sosai.
2. **Warwarewa a na'urar gida.** Wallet tana sauke tubalin bayanai masu taƙaitaccen bayani sannan ta gwada warware kowane sakamakon kuɗi mai kariya ta sirri da makullanta. Waɗanda ta warware su ne biyan kuɗinta. Wannan shi ne gwajin warwarewa.
3. **Adana bayanai a na'urar gida.** Don kashe kuɗin Kimar kudi ta sirri, wallet tana kuma adana shaida, wato proof da ke nuna cewa Kimar kudi ta sirri tana cikin bishiyar commitment. Sabunta shaidu a kan lokaci na daga cikin aikin daidaitawa.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Bishiyar Merkle: Ana yin hash ga mu'amalolin kudi takwas ɗaya bayan ɗaya, sannan a haɗa su bibbiyu har sai an samu hash guda ɗaya na tushe" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Ko da tubalin bayanai masu taƙaitaccen bayani suna ɗaukar lokaci kafin a sarrafa su, musamman idan tubalin bayanai sun ƙunshi mu'amalolin kudi da yawa. Kowace hanya da ke ƙasa wata dabara ce ta rage wannan jinkiri. Ku duba [Nodes masu sauƙin walat](/zcash-tech/lightwallet-nodes) don bayanin ɓangaren uwar garke.

## Takaitaccen bayani kan hanyoyin

| Hanya | Babban ra'ayi | Inda ake amfani da ita | Matsayi |
|---|---|---|---|
| Bincike mara bin layi da kashe kuɗi kafin daidaitawa | Fara bincika zangunan da ake sa ran suna da bayanan kuɗi da za a iya kashewa | Zcash Android SDK (fasali mara tabbas), Zingo's [Pepper Daidaitawa](/zcash-tech/pepper-sync) | An wallafa Pepper Sync; fasalin SDK yana ci gaba da haɓakawa kamar yadda README ɗinsa ya bayyana |
| Slipstream | Sauke tubalin bayanai a layi daya, bishiyar commitment mai kaɗan, da adana bayanai a baya | Znewco, kamfanin da ke bayan Zodl, ne ya wallafa shi (AGPL-3.0) | An wallafa; alkaluman gwaji rahoton masu aikin ne |
| Daidaitawar Warp | Sake aiwatar da gwajin warwarewa, rage kuɗin sabunta shaidu, da matatar saƙonnin banza a uwar garke | Ywallet, da Zkool (…Daidaitawar Warp 2…) | Ba a kula da Ywallet kuma; ikirarin Zkool nasu ne |
| Daidaitawar Blaze | Bincika baya daga tubalin bayanai mafi sabo, sannan gudanar da matakan daidaitawa a layi daya | Zecwallet | Na tarihi: mai kula da shi ya ja da baya a 2022 |
| DAGSync | Bi jerin kashe kuɗi daga sanannun Kimar kudi ta sirri zuwa Kimar kudi ta sirri da ba a kashe ba a yanzu | Shawarar Jack Grigg (str4d), Yuli 2022 | Shawara; ba a tabbatar da fitar da ita ba |
| Neman bayanai a ɓoye | Ɗauko bayananku kaɗai tare da ɓoye abin da kuka nema | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Bincike |

## Kashe kuɗi kafin daidaitawa da bincike mara bin layi

Kashe kuɗi kafin daidaitawa yana ba ku damar kashe kuɗi jim kaɗan bayan buɗe wallet, ba tare da jiran cikakken daidaitawa ba. Yana aiki ta hanyar bincika tubalan bayanai ba tare da bin layi ba. Maimakon sarrafa chain daga mafi tsufa zuwa mafi sabo, wallet tana bincika zanguna da dama, galibi tana neman mu'amalolin kudi na baya-bayan nan yayin da tsofaffin tubalan bayanai ke ci gaba da saukowa. Idan ta sami Kimar kudi ta sirri da ba a kashe ba, za a iya kashe ta nan take. Farashin wannan shi ne ɗan ƙarin ƙwaƙwalwa da ƙarfin sarrafawa.

README na Zcash Android SDK ya lissafa wata hanya mai suna …Spend-before-Sync… a cikin fasalolinsa marasa tabbas, ya ce mai sarrafa tubalin bayanai masu taƙaitaccen bayani yana sarrafa tubalan bayanai daga uwar garken lightwalletd ba tare da bin layi ba, sannan ya ce fasalin yana ci gaba da haɓakawa. README ɗin ya kuma ƙunshi sanarwar ƙarshen tallafi da ta ambaci sigar 4.0.0 a matsayin sigar ƙarshe ta SDK, don haka ku bincika SDK ɗin da wallet ɗinku ke amfani da shi.

Zingo's [Pepper Daidaitawa](/zcash-tech/pepper-sync) wani aiwatarwa ne da aka wallafa na wannan ra'ayi. Crate ɗinsa yana ba zangunan tubalin bayanai fifiko, ya fara da wanda ya fi fifiko, kuma ana iya dakatar da shi a ci gaba daga baya.

## Slipstream

Slipstream injin daidaitawa ne na buɗaɗɗen lambar tushe don wallets masu sauƙi na Zcash, an rubuta shi da Rust, kuma Znewco, Inc. (Zcash Open Development Lab) ne ke kula da shi a ƙarƙashin ƙungiyar zodl-inc a GitHub. Yana barin ɓangaren sirrin lissafi da dabarun wallet ga crates na librustzcash da ba a canza ba, sannan yana kula da tsara ayyukan: sauke tubalin bayanai a layi daya, bishiyar commitment mai kaɗan, adana bayanai a baya, bin sabbin bayanan ƙarshe, da ƙa'idar jigilar Tor. README ɗinsa ya ce yana samar da ma'ajiyar bayanan wallet iri ɗaya da hanyar tunani.

README ɗin ya ƙunshi alkaluman gwaji daga wallet guda a na'urori huɗu. A kan MacBook Pro mai guntu M4, ya nuna cewa daidaitawa ya ɗauki kusan daƙiƙa 20 idan aka kwatanta da mintuna 22 da daƙiƙa 30 na SDK ɗin tunani; a kan iPad na 2016 kuwa, mintuna 4 da daƙiƙa 43 idan aka kwatanta da awa 1 da mintuna 4. Waɗannan ma'aunin aikin ne suka tattara da kansu, ba gwaje-gwaje masu zaman kansu ba, kuma sun danganta da wallet da na'urar. Lasisin aikin AGPL-3.0-only ne, kuma akwai lasisin kasuwanci.

A wani labari dabam, jariar labarai ta ZecHub ta ranar 25 ga Yuni, 2026 ta ruwaito cewa daidaita Zodl 3.6.0 yana fara sabbin wallets daga sabon tubalin bayanai na yanzu a chain, sannan ya tsallake binciken da ba dole ba.

## Daidaitawar Warp

Warp injin daidaitawa ne da Hanh, mai habbaka manhajar Ywallet, ya ƙirƙira. An sanar da shi a matsayin samfurin samun dama da wuri a Zcash Dandalin Al'umma a ranar 6 ga Satumba, 2024 don maye gurbin injin da ke cikin Ywallet. Bisa ga waɗannan rubuce-rubucen, ya sake aiwatar da gwajin warwarewa, ya daina aika da commitment na Kimar kudi ta sirri ta saƙonnin banza da yin musu hash don kawai sabunta shaidu, sannan yana amfani da matatar saƙonnin banza a uwar garke wadda ke watsar da mu'amalolin kudi masu sakamakon kuɗi sama da 32. Haka kuma yana raba zangunan tubalin bayanai masu nauyi zuwa ƙananan sassa.

A gwajin marubucin da kansa, daidaita wallet daga kunna Sapling ya ɗauki kusan mintuna 5 a Mac Air M1 mai uwar garke ta gida, idan aka kwatanta da awa 1 da mintuna 26 ba tare da matatar saƙonnin banza ba. Wani mai amfani da dandalin ya bayar da rahoton kusan mintuna 8 a kan Intel i7 mai uwar garke na nesa. Matatar ta kuma watsar da mu'amalolin kudi 7 bisa kuskure a wannan gwajin, abin da ke nuna abin da ake sadaukarwa yayin tacewa. Waɗannan alkaluma na mai habbaka manhajar da mai amfani ne suka bayar, ba gwaji mai zaman kansa ba. Ku duba [zaren dandalin](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) da [Daidaitawar Warp](https://ywallet.app/warp/).

> Ba a kula da Ywallet kuma, kuma ba za a sabunta shi don Ironwood ba, don haka ba wallet ba ce da ya kamata a girka a yau. Magajiyarta ita ce Zkool, wadda ta bayyana kanta a matsayin magajiyar Ywallet kuma ta ce tana daidaitawa da …Warp Sync 2…. Wannan ikirarin saurin daga masu haɓaka ne.

## Daidaitawar Blaze

Ƙungiyar Zecwallet ce ta ƙirƙiri Daidaitawar Blaze, wadda ta bincika sarkar tubalan daga baya, ta fara da tubalin bayanai mafi sabo. Hakan yana ba wallet damar gano Kimar kudi ta sirri da aka kashe kafin waɗanda aka karɓa, sannan ta sa Kimar kudi ta sirri da ba a kashe ba su kasance a shirye ba tare da jiran cikakken daidaitawa ba. Ta kuma raba matakan daidaitawa (sauke tubalin bayanai, gwajin warwarewa da sabunta shaidu) ta gudanar da su a layi daya, wanda ya ƙara buƙatar ƙwaƙwalwa da CPU don samun sauri. Wannan bayani ne na tarihi: a watan Mayu 2022 mai kula da Zecwallet ya sanar cewa yana ja da baya, ya kuma ce za a daina tallafa wa wallet ɗin a cikin watanni shida masu zuwa idan ba a samu sabuwar ƙungiya ba ([zaren dandalin](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Wani cokali na al'umma ya fito a ƙarƙashin ƙungiyar zingolabs a watan Yuni 2022.

## DAGSync

DAGSync wata hanyar daidaita wallet ce da Jack Grigg (str4d) ya gabatar a ranar 20 ga Yuli, 2022. Mu'amalolin kudi na wallet suna samar da jadawali mai karkata marar madauwari (DAG): kuɗi na gudana daga mu'amalolin kudi na tushe ta hanyar kashe kuɗi zuwa Kimar kudi ta sirri da ba a kashe ba. Maimakon bincika chain a layi ɗaya, DAGSync na bin wannan jerin kashe kuɗi daga sanannun Kimar kudi ta sirri zuwa Kimar kudi ta sirri da wallet ɗin ke da su a yanzu waɗanda ba a kashe ba, ta amfani da warwarewa mai niyya. Manufar ita ce a samar da ƙaramin ma'aunin kuɗin da za a iya kashewa da wuri, sannan a tabbatar da cikakken ma'aunin daga baya. Lokacin da aka wallafa shi, rubutun ya ce ƙungiyar ECC mai kula da asali tana aiki kan aiwatar da shi a crates na Zcash Rust. Rubutun bai bayyana ko an fitar da shi ba, kuma wannan shafi bai iya tabbatar da hakan ba. Ku duba [rubutun asali](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Jadawali mai karkata marar madauwari mai nodes biyar, daga a zuwa e, inda kibiyoyi ke nuna gaba kawai kuma ba sa komawa ga node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Shin tubalin bayanai na daƙiƙa 25 suna rage saurin daidaitawa?

NU7 ta rage lokacin tubalin bayanai da aka sa a gaba daga daƙiƙa 75 zuwa 25, don haka wallets suna ganin tubalin bayanai ninki uku. Wani gwajin al'umma da aka wallafa kan shawarar daƙiƙa 25 ya auna lokacin bincike a cikin Swift SDK na Zodl (v0.18.1-beta) a na'urar kwaikwayon iPhone 17, ta amfani da lightwalletd na kwaikwayo mai ɗauke da mu'amalolin kudi na ainihin mainnet. Da yawan ayyukan Orchard ɗaya, ninka adadin tubalin bayanai sau uku ya ƙara kusan millisecond 18 (kimanin 2%) ga lokacin bincike, kuma marubucin ya kammala da cewa kuɗin bincike ya danganta da yawan ayyuka maimakon yawan tubalin bayanai. Marubucin ya taimaka wajen rubuta shawarar, ya gwada a na'urar kwaikwayo maimakon na'urar gaske, kuma bai auna lokacin saukewa ba, don haka ku ɗauke shi a matsayin sakamako mai iyaka ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Bayan saurin bincike

Ko bincike mai sauri yana nufin wallet tana sarrafa bayanai da yawa. Akwai ɓangarori biyu na aiki da ke ƙoƙarin kauce wa hakan.

- **Samun bayanai ta hanyar da ba a iya lura da ita ba.** Zcash Foundation ya yi nazarin [Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) don ganin ko zai iya magance matsalolin aiki na baya-bayan nan da suka shafi masu amfani da wallet. [Samo bayanai ba tare da bayyana su ba](/zcash-tech/private-information-retrieval) yana ba wallet damar debo abu ba tare da uwar garke ta san wanne ne ba.
- **Matsar da bayanan biyan kudi daga chain.** [Shirin Tachyon](/zcash-tech/project-tachyon) shawara ce ta daina amfani da blockchain wajen isar da sirrikan biyan kudi, don haka wallet ba za su bukaci gwada warware boyayyen bayani ba kwata-kwata. Ba a fara amfani da shi ba.

Rubutun Zcash Security kan [saƙonnin sirri masu faɗaɗuwa](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) ya bayyana irin wannan matsalar. Wasu wallets kuma suna sauke dukkan bayanan sakon sirri sai dai waɗanda suka shafi adireshi guda, abin da ke ƙara sirrin kudi amma yana buƙatar ƙarin albarkatu.

## Kurakuran da aka saba yi

- **Zaton cewa uwar garke ta san ma'aunin kuɗinku.** Aikinta shi ne isar da tubalin bayanai masu taƙaitaccen bayani kawai. Wallet ɗinku ce ke warware su da fassara su a na'urar gida ta amfani da makullanku.
- **Dakatar da daidaitawa da wuri.** Wasu hanyoyi suna sa kuɗin da za a iya kashewa na baya-bayan nan su kasance a shirye kafin daidaitawa ya ƙare, amma tsohon tarihin mu'amala da bayanan kuɗi na iya ci gaba da sarrafuwa.
- **Kwatanta daidaitawar Zcash da daidaitawar chain mai bayyane ga jama'a.** Hanya mai jinkiri na iya zama farashin kiyaye sirrin kudi. Wallet tana yin aikin da uwar garken kuɗi na jama'a za ta yi ta hanyar karanta asusunku a fili.

## Tambayoyin da ake yawan yi

<FaqItem q="Me ya sa wallet ɗina ke ɗaukar lokaci mai tsawo wajen daidaitawa?">

Wallet ɗin sai ta gwada warware sakamakon kuɗi masu kariya ta sirri da kanta, kuma ƙoƙarin da ake buƙata ya danganta da girman chain, ba yawan biyan kuɗin da kuka karɓa ba. Wallet da ba a buɗe ta na ɗan lokaci tana da ƙarin bayanai da za ta kamo.

</FaqItem>

<FaqItem q="Shin uwar garke tana koyon ma'aunin kuɗina idan na daidaita wallet?">

A'a. Uwar garken tana aika tubalin bayanai masu taƙaitaccen bayani kuma ba ta ga waɗanne sakamakon kuɗi ne kuka iya warwarewa ba. Abin da uwar garken wallet mai sauƙi za ta iya gani har yanzu an yi bayani a shafin [Nodes masu sauƙin walat](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Zan iya kashe kuɗi kafin daidaitawa ya ƙare?">

A cikin wallets da ke bincika ba tare da bin layi ba, eh, idan wallet ɗin ta riga ta gano Kimar kudi ta sirri. Ana iya ci gaba da loda tsohon tarihin mu'amala.

</FaqItem>

<FaqItem q="Shin daidaitawa zai ƙara sauri?">

Ƙungiyoyi da dama suna aiki a kan hakan, kuma wasu suna wallafa alkaluman gwaji, amma waɗannan alkaluman na ayyukan ne da kansu. Hanyoyin da ke kauce wa bincike gaba ɗaya, kamar neman bayanai a ɓoye da Tachyon, bincike ne ko shawarwari kuma ba a fara amfani da su ba.

</FaqItem>

## Shafuka masu alaƙa

- [Nodes masu sauƙin walat](/zcash-tech/lightwallet-nodes) - ababen more rayuwa na lightwalletd da wallets masu sauƙi ke dogaro da su
- [Viewing Keys](/zcash-tech/viewing-keys) - makullan da wallets ke amfani da su don gano da warware Kimar kudi ta sirri tasu
- [Pepper Daidaitawa](/zcash-tech/pepper-sync) - injin daidaitawa na Zingo, mai bincike mara bin layi
- [Neman Bayanai a Ɓoye](/zcash-tech/private-information-retrieval) - ɗauko bayanai ba tare da bayyana abin da kuka nema ba
- [Aikin Tachyon](/zcash-tech/project-tachyon) - shawarar cire gwajin warwarewa
- [Tsayin Ranar Fara Wallet](/using-zcash/wallet-birthday-height) - tubalin bayanai da wallet ke farawa bincike daga gare shi idan kun dawo da ita
- [FROST](/zcash-tech/frost) - ikon sanya hannu da aka rarraba don ZEC masu kariya ta sirri

## Albarkatu

- [Slipstream a kan GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: wallets na Zcash masu fahimtar jadawali](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Neman Saƙonni a Ɓoye](https://zfnd.org/oblivious-message-retrieval/)
- [Kuɗi masu sirri masu faɗaɗuwa suna buƙatar saƙonni masu sirri masu faɗaɗuwa](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
