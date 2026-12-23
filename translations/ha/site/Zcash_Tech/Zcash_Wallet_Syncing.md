<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zcash Daidaita wallet

> Daidaitawa ita ce hanyar da wallet ke gano kudaden sirri nata masu kariya ta sirri [shielded]. Yana ɗaukar lokaci saboda Zcash ba zai iya barin uwar garke ta yi binciken ba, don haka kowace wallet dole ta yi wani ɓangare na aikin da kanta.

## Taƙaitaccen bayani

- Uwar garke ba za ta iya duba ma'aunin kudin sirri masu kariya ta sirri kamar yadda take yi wa Bitcoin ba, domin mu'amalolin kudi masu kariya ta sirri suna ɓoye bayanansu.
- Wallets masu sauƙi suna sauke ƙananan tubalan bayanai [compact blocks] daga uwar garke kamar lightwalletd, sannan su warware bayanan da suka dace a na'urar gida da makullansu.
- Warwarewa da sarrafa waɗannan tubalan bayanai na ɗaukar lokaci, don haka wallets suna amfani da dabaru masu sauri don ku iya kashe kuɗi da wuri.
- Galibin waɗannan dabarun suna musanya ƙarin ƙwaƙwalwa ko ƙarfin sarrafawa da sauri.

## Me ya sa daidaitawa ke da wahala

Zcash na amfani da hujjojin zero-knowledge [zero-knowledge proofs] don ɓoye bayanan mu'amalar kudi daga waɗanda ba su da alaƙa. Ku ɗauki chain a matsayin babban ɗakin wasiƙu mai cike da akwatuna masu kulle. Idan kuɗi bayyane ga jama'a ne, ma'aikacin zai iya karanta lakabi ya gaya muku waɗanne akwatuna naku ne. A Zcash kuwa, lakaban suna ɓoye, don haka wallet ɗinku dole ta ɗauki makullanku ta gwada akwatunan a hankali da kanta.

Wallet mai sauƙi ba ta adana cikakkiyar sarkar tubalan ba. Tana dogara da uwar garke, amma uwar garken ba ta iya ganin bayanan mu'amalar kudi, don haka ba za ta iya amsa “menene ma'aunin kuɗina?” ba. Zcash na magance wannan ta raba aikin:

1. **Ƙananan tubalan bayanai.** Uwar garke kamar lightwalletd tana karɓar bayanai daga full node, ta bar kawai abin da wallet ke buƙata don gane mu'amalolinta. Waɗannan ƙananan tubalan bayanai sun fi cikakkun tubalan bayanai ƙanƙanta sosai.
2. **Warwarewa a na'urar gida.** Wallet tana sauke ƙananan tubalan bayanan, sannan ta gwada warware kowane fitarwa mai kariya ta sirri da makullanta. Waɗanda aka warware su ne biyan kudadenta. Wannan ita ce gwada warwarewa.
3. **Adana bayanai a na'urar gida.** Don kashe kimar kudi ta sirri, wallet ɗin kuma tana adana shaida, wato proof cewa kimar kudi ta sirri tana cikin bishiyar commitment. Sabunta shaidu a kai a kai wani ɓangare ne na aikin daidaitawa.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Bishiyar Merkle: ana yin hash ga mu'amalolin kudi guda takwas ɗaya bayan ɗaya, sannan a haɗa su bibbiyu, har a samu hash na tushe guda ɗaya" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Ko ƙananan tubalan bayanai suna ɗaukar lokaci kafin a sarrafa su, musamman idan tubalan bayanan suna ɗauke da mu'amalolin kudi da yawa. Kowace hanya da ke ƙasa wata dabara ce dabam ta rage wannan jira. Ku duba [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) don ɓangaren uwar garke.

## Hanyoyi a taƙaice

| Hanya | Babbar manufa | Inda ake amfani da ita | Matsayi |
|---|---|---|---|
| Bincike marar bin jere da kashe kuɗi kafin daidaitawa | A fara bincika yankunan da suka fi yiwuwa su ƙunshi kimar kudi ta sirri da za a iya kashewa | Zcash Android SDK (fasalin da ba a kammala ba), Zingo's [Pepper Sync](/zcash-tech/pepper-sync) | An wallafa Pepper Sync; fasalin SDK yana kan ci gaba a README ɗinsa |
| Slipstream | Sauke tubalan bayanai a lokaci guda, bishiyar commitment marar cika, da adana bayanai daga baya | Znewco ce ta wallafa shi, kamfanin da ke bayan Zodl (AGPL-3.0) | An wallafa; ma'aunin gwaji na masu aikin ne |
| Warp Sync | Sake aiwatar da gwada warwarewa, rage kuɗin sabunta shaidu, da tace saƙonnin banza a ɓangaren uwar garke | Ywallet, da Zkool (“Warp Sync 2”) | Ba a ƙara kula da Ywallet; ikirarin Zkool na masu aikin ne |
| Blaze Sync | Bincika baya daga sabon tubalin bayanai, sannan a gudanar da matakan daidaitawa a lokaci guda | Zecwallet | Na tarihi: mai kula da shi ya ja da baya a 2022 |
| DAGSync | Bi sarkar kashe kuɗi daga sanannun kimar kudi ta sirri zuwa kimar kudi ta sirri na yanzu da ba a kashe ba | Shawarar Jack Grigg (str4d), Yuli 2022 | Shawara; ba a tabbatar da fitar da ita ba |
| Samun bayanai ba tare da bayyana buƙata ba | Samo bayanan kanku kawai tare da ɓoye abin da kuka nema | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Bincike |

## Kashe kuɗi kafin daidaitawa da bincike marar bin jere

Kashe kuɗi kafin daidaitawa yana ba ku damar kashe kuɗi jim kaɗan bayan buɗe wallet, ba tare da jiran cikakkiyar daidaitawa ba. Yana aiki ta hanyar bincika tubalan bayanai ba tare da bin jere ba. Maimakon sarrafa chain daga mafi tsoho zuwa mafi sabo, wallet tana bincika yankuna da dama, yawanci tana neman mu'amalolin kudi na baya-bayan nan yayin da tsofaffin tubalan bayanai suke ci gaba da saukewa. Idan ta gano kimar kudi ta sirri na baya-bayan nan da ba a kashe ba, ana iya kashe wannan kimar kudi ta sirri nan take. Abin da ake biya shi ne ɗan ƙarin ƙwaƙwalwa da ƙarfin sarrafawa.

README na Zcash Android SDK ya lissafa wata hanya mai suna “Spend-before-Sync” cikin fasalolinsa da ba a kammala ba, ya ce mai sarrafa ƙananan tubalan bayanai yana sarrafa tubalan bayanai daga uwar garken lightwalletd ba tare da bin jere ba, kuma ya ce fasalin yana kan ci gaba. README ɗin yana kuma da sanarwar ƙarshen tallafi da ta ambaci sigar 4.0.0 a matsayin sigar ƙarshe ta SDK, don haka ku duba wane SDK wallet ɗinku ke amfani da shi.

Zingo's [Pepper Sync](/zcash-tech/pepper-sync) aiwatarwa ce da aka wallafa ta wannan dabara. Kunshin code ɗinta yana ba yankunan tubalan bayanai fifiko, yana fara bincika waɗanda ke da fifiko mafi girma, kuma ana iya dakatar da ita sannan a ci gaba.

## Slipstream

Slipstream injin daidaitawa ne mai buɗaɗɗen tushe don wallets masu sauƙi na Zcash, an rubuta shi da Rust kuma Znewco, Inc. (Zcash Open Development Lab) ke kula da shi a ƙarƙashin ƙungiyar zodl-inc a GitHub. Yana barin cryptography da dabarun wallet ga kunshin librustzcash da ba a canza ba, shi kuma yana tafiyar da ayyukan: sauke tubalan bayanai a lokaci guda, bishiyar commitment marar cika, adana bayanai daga baya, bin sabon ƙarshen chain, da tsarin jigilar bayanai na Tor. README ɗinsa ya ce yana samar da ma'ajiyar bayanan wallet iri ɗaya da hanyar tunani.

README ɗin ya ƙunshi ma'aunin gwaji daga wallet guda a na'urori huɗu. A MacBook Pro mai guntu M4, ya nuna daidaitawa cikin kusan daƙiƙa 20 idan aka kwatanta da minti 22 da daƙiƙa 30 na SDK ɗin tunani; a iPad na 2016 kuwa, minti 4 da daƙiƙa 43 idan aka kwatanta da awa 1 da minti 4. Waɗannan ma'aunai na masu aikin aikin ne, ba gwaje-gwaje masu zaman kansu ba, kuma sun danganta da wallet da na'ura. Lasisin aikin AGPL-3.0-only ne, kuma akwai lasisin kasuwanci.

A wani rahoto dabam, wasiƙar labarai ta ZecHub ta ranar 25 ga Yuni, 2026 ta ce Zodl 3.6.0 tana daidaita sabbin wallets daga ƙarshen chain na yanzu kuma tana tsallake binciken da ba dole ba.

## Warp Sync

Warp injin daidaitawa ne na Hanh, mai habbaka manhaja na Ywallet, wanda aka sanar a matsayin samuwa da wuri a Zcash Community Forum ranar 6 ga Satumba, 2024, don maye gurbin injin da ke cikin Ywallet. A cewar waɗannan saƙonni, an sake aiwatar da gwada warwarewa, an daina aika da yin hash ga commitments na sakonnin banza don sabunta shaidu kawai, kuma ana amfani da matatar sakonnin banza a ɓangaren uwar garke wadda ke watsar da mu'amalolin kudi masu fitarwa sama da 32. Haka kuma tana raba manyan yankunan tubalan bayanai zuwa ƙananan sassa.

A gwajin marubucin da kansa, ya daidaita wallet daga kunna Sapling cikin kusan minti 5 a Mac Air M1 mai uwar garke ta gida, idan aka kwatanta da awa 1 da minti 26 ba tare da matatar sakonnin banza ba. Wani mai amfani a dandalin ya bayar da rahoton kusan minti 8 a Intel i7 mai uwar garke ta nesa. Matatar ta kuma watsar da mu'amalolin kudi 7 bisa kuskure a wannan gwajin, wanda ke nuna abin da ake rasa idan aka yi tacewa. Waɗannan alkaluma na mai habbaka manhajar da mai amfani ne, ba ma'aunin gwaji mai zaman kansa ba. Ku duba [tattaunawar dandalin](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) da [Warp Sync](https://ywallet.app/warp/).

> Ba a ƙara kula da Ywallet kuma ba za a sabunta shi don Ironwood ba, don haka ba wallet ba ce da za a girka a yau. Magajiyarsa ita ce Zkool, wadda ta bayyana kanta a matsayin magajiyar Ywallet kuma ta ce tana daidaitawa da “Warp Sync 2”. Ikirarin saurin na masu haɓaka ne.

## Blaze Sync

Ƙungiyar Zecwallet ce ta haɓaka Blaze Sync, wadda ta bincika blockchain daga baya, ta fara daga sabon tubalin bayanai. Wannan ya ba wallet damar gano kimar kudi ta sirri da aka kashe kafin wadda aka karɓa, da samar da kimar kudi ta sirri da ba a kashe ba ba tare da jiran cikakkiyar daidaitawa ba. Haka kuma ta raba matakan daidaitawa (sauke tubalan bayanai, gwada warwarewa da sabunta shaidu) ta gudanar da su a lokaci guda, wanda ya buƙaci ƙarin ƙwaƙwalwa da CPU domin samun sauri. Wannan na tarihi ne: a watan Mayu 2022 mai kula da Zecwallet ya sanar da cewa yana ja da baya, kuma ya ce za a daina tallafa wa wallet cikin watanni shida masu zuwa idan babu sabuwar ƙungiya ([tattaunawar dandalin](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). An ƙirƙiri wani reshe na al'umma a ƙarƙashin ƙungiyar zingolabs a watan Yuni 2022.

## DAGSync

DAGSync wata hanya ce ta daidaita wallet da Jack Grigg (str4d) ya gabatar a ranar 20 ga Yuli, 2022. Mu'amalolin kudi na wallet suna samar da jadawali mai karkata wanda ba ya komawa kansa (DAG): kuɗi suna gudana daga mu'amalolin kudi na tushe ta hanyar kashewa zuwa kimar kudi ta sirri da ba a kashe ba. Maimakon bincika chain a jere, DAGSync tana bin wannan sarkar kashe kuɗi daga sanannun kimar kudi ta sirri zuwa kimar kudi ta sirri na yanzu da ba a kashe ba, ta amfani da warwarewa da aka nufa. Manufar ita ce a samar da ƙaramin ma'aunin kuɗi da za a iya kashewa da wuri, sannan a tabbatar da cikakken ma'aunin daga baya. Lokacin da aka wallafa shi, saƙon ya ce ƙungiyar ECC tana aiki kan aiwatar da shi a cikin kunshin Zcash Rust. Saƙon bai bayyana ko an riga an fitar da shi ba, kuma wannan shafi bai iya tabbatar da hakan ba. Ku duba [saƙon asali](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Jadawali mai karkata wanda ba ya komawa kansa, mai node guda biyar, a zuwa e, inda kibiyoyi ke nuna gaba kawai kuma ba sa komawa ga node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Shin tubalan bayanai na daƙiƙa 25 suna rage saurin daidaitawa?

NU7 ta rage lokacin da aka sa a matsayin manufa na tubalin bayanai daga daƙiƙa 75 zuwa 25, don haka wallets suna ganin tubalan bayanai sau uku fiye da da. Wani ma'aunin gwaji na al'umma da aka wallafa game da shawarar daƙiƙa 25 ya auna lokacin bincike a Swift SDK na Zodl (v0.18.1-beta) a na'urar kwaikwayon iPhone 17, ta amfani da lightwalletd na kwaikwayo mai ɗauke da ainihin mu'amalolin kudi na mainnet. Tare da adadin ayyukan Orchard iri ɗaya, ninka adadin tubalan bayanai sau uku ya ƙara kusan millisecond 18 (kusan 2%) ga lokacin binciken, kuma marubucin ya kammala da cewa kuɗin bincike ya danganta da adadin ayyukan, ba adadin tubalan bayanai ba. Marubucin ya taimaka wajen rubuta shawarar, ya gwada ta a na'urar kwaikwayo ba ainihin na'ura ba, kuma bai auna lokacin saukewa ba, don haka ku ɗauki wannan a matsayin sakamako mai iyaka ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Bayan saurin bincike

Ko da bincike ya fi sauri, wallet har yanzu tana taɓa bayanai da yawa. Akwai hanyoyin aiki biyu da ke ƙoƙarin kauce wa hakan.

- **Samun bayanai ba tare da bayyana buƙata ba.** Zcash Foundation ta yi nazari kan [Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) don ganin ko za ta iya magance matsalolin aiki na baya-bayan nan da suka shafi masu amfani da wallets. [Private information retrieval](/zcash-tech/private-information-retrieval) tana ba wallet damar samo wani abu ba tare da uwar garke ta san wanne abu aka nema ba.
- **Matsar da bayanan biyan kuɗi daga kan chain.** [Project Tachyon](/zcash-tech/project-tachyon) shawara ce ta daina amfani da blockchain wajen isar da sirrin biyan kuɗi, don haka wallets ba za su buƙaci gwada warwarewa kwata-kwata ba. Har yanzu ba a fara amfani da ita ba.

Saƙon Zcash Security game da [saƙon sirri mai faɗaɗuwa da kariya ta sirri](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) ya bayyana matsala iri ɗaya. Wasu wallets kuma suna sauke duk bayanan sakon sirri, sai dai waɗanda suka shafi adireshin karbar kudi, wanda ke inganta sirrin kudi amma yana buƙatar ƙarin albarkatu.

## Kurakurai da aka saba yi

- **Zaton cewa uwar garke ta san ma'aunin kuɗinku.** Aikinta shi ne isar da ƙananan tubalan bayanai kawai. Wallet ɗinku ce ke warware su da fassara su a na'urar gida da makullanku.
- **Dakatar da daidaitawa da wuri.** Wasu hanyoyi suna samar da kuɗin da za a iya kashewa na baya-bayan nan kafin daidaitawa ta kammala, amma tsohon tarihin mu'amaloli da kimar kudi ta sirri na iya kasancewa ana sarrafa su.
- **Kwatanta daidaitawar Zcash da daidaitawar chain bayyane ga jama'a.** Hanya mai jinkiri na iya zama kuɗin da ake biya don kiyaye sirrin kudi. Wallet ɗin tana yin aikin da uwar garken kuɗi na jama'a za ta yi ta hanyar karanta bayanan asusunku a fili.

## Tambayoyin da aka saba yi

<FaqItem q="Me ya sa wallet ɗina ke ɗaukar lokaci mai tsawo tana daidaitawa?">

Wallet ɗin dole ta gwada warware fitarwa masu kariya ta sirri da kanta, kuma yawan aikin ya danganta da girman chain, ba yawan biyan kuɗin da kuka karɓa ba. Wallet da aka daɗe ba a buɗe ba tana da ƙarin abubuwan da za ta kamo.

</FaqItem>

<FaqItem q="Shin uwar garken tana sanin ma'aunin kuɗina lokacin da nake daidaitawa?">

A'a. Uwar garken tana aika ƙananan tubalan bayanai, kuma ba ta ganin waɗanne fitarwa ne aka warware muku. Abin da uwar garken wallet mai sauƙi za ta iya lura da shi an yi bayani a shafin [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Zan iya kashe kuɗi kafin daidaitawa ta ƙare?">

A cikin wallets masu bincika ba tare da bin jere ba, eh, ga kimar kudi ta sirri da wallet ɗin ta riga ta gano. Tsohon tarihi na iya kasancewa ana ɗora shi.

</FaqItem>

<FaqItem q="Shin daidaitawa za ta ƙara sauri?">

Ƙungiyoyi da dama suna aiki a kai, kuma wasu suna wallafa ma'aunin gwaji, amma waɗannan alkaluma na masu aikin ne. Hanyoyin da ke kauce wa bincike gaba ɗaya, kamar samun bayanai ba tare da bayyana buƙata ba da Tachyon, bincike ne ko shawarwari kuma ba a fara amfani da su ba.

</FaqItem>

## Shafuka masu alaƙa

- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - Kayan aikin lightwalletd da wallets masu sauƙi ke dogara da su
- [Viewing Keys](/zcash-tech/viewing-keys) - Makullin da wallets ke amfani da su don gano da warware kimar kudi ta sirri nasu
- [Pepper Sync](/zcash-tech/pepper-sync) - Injin daidaitawa na Zingo mai amfani da bincike marar bin jere
- [Private Information Retrieval](/zcash-tech/private-information-retrieval) - Samun bayanai ba tare da bayyana abin da kuka nema ba
- [Project Tachyon](/zcash-tech/project-tachyon) - Shawarar kawar da gwada warwarewa
- [FROST](/zcash-tech/frost) - Ikon sa hannu da aka rarraba don ZEC masu kariya ta sirri

## Albarkatu

- [Slipstream game da GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: Wallets na Zcash masu fahimtar jadawali](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Oblivious Message Retrieval](https://zfnd.org/oblivious-message-retrieval/)
- [Saƙon sirri mai faɗaɗuwa don kuɗi masu sirri da za su iya faɗaɗuwa](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
