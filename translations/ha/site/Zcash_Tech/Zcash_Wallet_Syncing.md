<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Daidaita Wallet na Zcash

## A Taƙaice

* Tun da mu'amalolin kuɗi na Zcash masu kariya ta sirri suna ɓoye bayanansu, uwar garke ba zai iya duba ma'aunin wallet kawai ba kamar yadda zai iya yi wa kuɗaɗen da suke bayyane ga jama'a kamar na Bitcoin ko Ethereum.
* Wallets masu sauƙi suna sauke ƙananan …compact blocks… daga uwar garke na musamman (lightwalletd), sannan su warware bayanan da suka dace da kansu ta amfani da makullansu na sirri.
* Warwarewa da sarrafa waɗannan tubalan bayanai yana ɗaukar lokaci, don haka wallets suna amfani da hanyoyin daidaitawa masu sauri don ku iya amfani da kuɗaɗenku da wuri.
* Hanyoyi sanannu: Warp Sync (YWallet), Spend-before-sync (Zcash), Blaze Sync (Zecwallet), da DAGSync da aka tsara.
* Waɗannan hanyoyin galibi suna musayar ƙarin amfani da ƙwaƙwalwa ko ƙarfin sarrafawa da saurin daidaitawa.

## Bayani na Asali

### Yadda daidaita Zcash ke aiki

Zcash yana amfani da zero-knowledge proofs domin kare bayanan mu'amalar kudi daga waɗanda ba su da izini. Wannan sirrin kudi yana sa daidaitawa ya fi wahala ga wallets masu sauƙi, domin ba sa adana cikakkiyar sarkar tubalan a na'urar, kuma a maimakon haka suna dogara ga sabar don samun bayanan da ake buƙata. Da Bitcoin ko Ethereum, sabar na iya tsara bayanan sarkar tubalan da sauri ta dawo da bayanan asusu. Amma da Zcash, sabar ba za ta iya ganin bayanan mu'amalar kudi ba. To, ta yaya wallet mai sauƙi zai daidaita ma'auninsa da tarihin kuɗinsa ba tare da sauke da warware cikakkiyar sarkar tubalan da kansa ba?

Zcash yana magance wannan matsala ta hanyar haɗa hanyoyi da dama. Yana da sabar ta musamman, lightwalletd, wadda ke tace bayanai daga full node kuma ta adana abin da ake buƙata kawai domin gano mu'amalar kudi. Ana kiran waɗannan bayanai ƙananan tubalan bayanai, kuma sun fi ainihin tubalan bayanai ƙanƙanta sosai. Da farko, wallets masu sauƙi suna sauke waɗannan ƙananan tubalan bayanai daga sabar lightwalletd, sannan su warware su da maɓallan sirrinsu.

Ko da warware waɗannan ƙananan tubalan bayanai da sarrafa su na iya ɗaukar lokaci mai tsawo, musamman idan akwai mu'amalar kudi da yawa a kowane tubalin bayanai. Don haka, wallets suna amfani da hanyoyi daban-daban don hanzarta daidaitawa da kuma ba ku damar amfani da kuɗinku da wuri-wuri.

## Misali

Ku yi tunanin sarkar tubalan kamar babban ɗakin wasiƙu cike da akwatuna masu kulle. Da tsabar kuɗi bayyane ga jama'a, ma'aikacin ɗakin wasiƙu zai iya karanta alamomi kuma ya gaya muku nan take waɗanne akwatuna ne naku. Da Zcash, alamomin a ɓoye suke — don haka wallet ɗinku sai ya ɗauki maɓallansa ya duba akwatunan a hankali don gano waɗanda zai iya buɗewa. Hanyoyin daidaitawa da ke ƙasa dabaru ne daban-daban na duba waɗannan akwatuna da sauri.

## Cikakken Bayani

### Warp Sync

Warp sync wani fasali ne na YWallet wanda ke tsallake matakan tsaka-tsaki na warwarewa da sarrafa kowane ƙaramin tubalin bayanai, ya tsallake kai tsaye zuwa sakamakon ƙarshe.

Don yin haka, yana amfani da lissafi da cryptography wajen ƙididdige sakamakon ƙarshe ba tare da bin kowane mataki ba.

Warp sync na iya sarrafa dubban tubalan bayanai a cikin daƙiƙa guda, fiye da hanyar daidaitawa ta yau da kullum da sauri sosai. Wannan yana nufin cewa masu amfani da YWallet za su iya jin daɗin aiki mai sauri da santsi, ko da asusunsu na da daruruwan dubban mu'amalar kudi da kuɗaɗen sirri da aka karɓa.

Baya ga wannan dabarar tsallake matakai, YWallet na iya sarrafa tubalan bayanai da yawa lokaci guda, yana rarraba nauyin aiki a kan kayan aikin da kuke da su domin ƙara saurin aiwatarwa.

Kara Karantawa game da [Warp Sync](https://ywallet.app/warp/)

> An bayyana Warp sync a nan a matsayin dabarar daidaitawa. Ywallet ba a kula da shi kuma, kuma ba za a sabunta shi don Ironwood ba, don haka ba wallet ba ne da za a girka a yau.

### Kashe kuɗi kafin daidaitawa

Kashe kuɗi kafin daidaitawa wani sabon fasali ne a cikin Zcash Mobile Wallet SDK V2 wanda ke ba masu amfani damar kashe kuɗi nan take bayan buɗe wallet ɗinsu, ba tare da jiran cikakkiyar daidaitawar wallet ba. Wannan fasalin yana hanzarta gano ma'aunin kuɗin da za a iya kashewa a wallet, kuma yana inganta ƙwarewar mai amfani.

Kashe kuɗi kafin daidaitawa yana aiki ta hanyar amfani da tsarin daidaita ƙananan tubalan bayanai wanda ke sarrafa tubalan bayanai daga sabar lightwalletd ba bisa tsari na layi ba. Wannan yana nufin cewa maimakon jiran a gama sarrafa tubalin bayanai ɗaya kafin a ci gaba, wallets za su iya amfani da ɗan ƙarin ƙwaƙwalwa da ƙarfin sarrafawa domin bincika sassa daban-daban na sarkar tubalan. Yawanci, yana bincika jeri daban-daban, yana neman sabbin mu'amalar kudi yayin da ake saukewa da sarrafa tsofaffin tubalan bayanai. Idan aka gano Kimar kudi ta sirri ta baya-bayan nan wadda ba a kashe ba, za a samar da ita nan take.

<a href="">
    <img src="/content-images/363d08df-b7b7-461b-a386-251d9ad702ca-a857cd8385.webp" alt="" width="140" height="150"/>
</a>

### Blaze Sync

Ƙungiyar Zecwallet ce ta ƙirƙira Blaze sync, tsarin daidaitawa ne ga wallets masu sauƙi wanda ke bincika sarkar tubalan daga baya zuwa gaba, yana farawa daga tubalin bayanai mafi girma kuma mafi sabo, sannan ya ci gaba da komawa baya.

Wannan yana ba wallet damar gano kuɗaɗen sirri da aka kashe kafin waɗanda aka karɓa, tare da samar da kuɗaɗen sirri da ba a kashe a baya ba, ba tare da jiran kammala cikakken aikin daidaitawa ba.

Baya ga haka, yana amfani da Daidaitawa Ba Bisa Tsari ba ta hanyar raba sassan daidaitawa da juna — sauke tubalan bayanai, yin gwajin warware bayanai, da sabunta shaidu — sannan ya sarrafa su a layi daya. Wannan yana buƙatar ƙarin ƙwaƙwalwa da albarkatun CPU, amma yana ƙara saurin daidaitawa sau 5.

### DAGSync

DAGSync wani tsarin daidaitawa ne da aka gabatar, wanda ke da nufin inganta ƙwarewar masu amfani da wallets masu kariya ta sirri na Zcash ta hanyar hanzarta daidaitawa.

Yana amfani da [Directed Acyclic Graph (DAG)](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/) domin wakiltar alaƙar dogaro tsakanin kuɗaɗen sirri, shaidu, da alamomin hana sake kudi a wallet na Zcash.

DAG wani tsarin bayanai ne da ya ƙunshi nodes da gefuna, inda kowanne gefe ke da wata alkibla da ke nuna alaƙa tsakanin nodes biyu. DAG ba shi da zagaye, ma'ana babu yadda za a fara daga node sannan a bi gefuna a koma ga node ɗin da aka fara.

<a href="">
    <img src="/content-images/eee7e08d-5c98-4c88-a48e-12f7a92a195f-316493530f.webp" alt="" width="110" height="230"/>
</a>

## Tasirin Aiki

Abin sha'awa, duk waɗannan hanyoyin suna nufin magance tambayoyin da Zcash Security ta gabatar a rubutunta game da [Saƙonnin Sirri Masu Ƙarfin Faɗaɗa](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) da alaƙarsu da tsarin biyan kuɗi na sirri. Wasu ma suna ƙara ɗaukar matakin sauke duk bayanan sakon sirri daga sabar, ban da bayanan da suka keɓanta da adireshin karɓar kuɗi, suna ƙara sirrin kudi da ɗan ƙarin amfani da albarkatu.

Haka kuma, Zcash Foundation ya duba wasu hanyoyi dabam don inganta aikin wallets masu sauƙi. Misali ɗaya shi ne [Dawo da Saƙo Ba Tare da Bayyana Shi ba (OMR)](https://zfnd.org/oblivious-message-retrieval/), wani tsari da gidauniyar ta yi nazari a kansa “don tantance ko yana ba da yiwuwar mafita ga matsalolin aikin kwanan nan da suka shafi masu amfani da wallet na Zcash.”

## Kurakurai da Aka Fi Yi

**Zaton cewa sabar lightwalletd ta san ma'aunin kuɗinku.** Sabar tana isar da ƙananan tubalan bayanai ne kawai; wallet ɗinku ne ke warware su da kuma fassara su a na'urar, ta amfani da maɓallan ku.

**Dakatar da daidaitawa da wuri.** Wasu hanyoyi na samar da kuɗin da za a iya kashewa kwanan nan kafin kammala daidaitawa gaba ɗaya, amma tsohon tarihi da kuɗaɗen sirri na iya kasancewa ana sarrafa su.

**Kwatanta daidaitawar Zcash kai tsaye da daidaita chain bayyane ga jama'a.** Hanya mai hankali tana iya zama kuɗin kiyaye sirrin kudi, ba wata matsala ba — wallet ɗin yana yin aikin da sabar tsabar kuɗi ta jama'a za ta yi ta hanyar karanta asusunku a fili.


## Shafuka Masu Alaƙa

- [Nodes na Lightwallet](/zcash-tech/lightwallet-nodes) — kayayyakin more rayuwa na lightwalletd da wallets masu sauƙi ke dogaro da su.
- [Viewing Keys](/zcash-tech/viewing-keys) — maɓallan da wallets ke amfani da su don gano da warware nasu kuɗaɗen sirri.
- [Pepper Daidaitawa](/zcash-tech/pepper-sync) — wata hanya dabam ta daidaita wallet na Zcash.
- [FROST](/zcash-tech/frost) — ikon sa hannu da aka rarraba don ZEC masu kariya ta sirri.
