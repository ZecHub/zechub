# Sa hannu na sanyi mai kariya ta sirri

> **Muhimmin ra'ayi:** wallet na aboki yana ganin abin da yake buƙata don gina mu'amalar kudi mai kariya ta sirri da sa ido a kanta. Wallet na na'urar ajiya ne kaɗai ke riƙe da ikon amincewa da kashe kuɗi. Wannan rarrabuwar ita ce ainihin manufar sa hannun sanyi mai kariya ta sirri.

## A taƙaice

- Sa hannun sanyi yana ajiye maballin kashe kudi a cikin wallet na na'urar ajiya, sannan ya bar wallet na aboki mai haɗin intanet ya yi sauran ayyuka.
- Wallet na aboki yana riƙe da viewing key (UFVK). Yana iya ganin ayyukan ku masu kariya ta sirri kuma ya shirya mu'amalar kudi, amma ba zai iya sanya hannu don kashe kuɗi ba.
- Mu'amalar kudi tana tafiya tsakanin su a matsayin PCZT (Partially Created Zcash Transaction). Na'urar tana tantance ta, ta sanya hannu, sannan ta mayar da ita.
- A yau sa hannun sanyi mai kariya ta sirri yana aiki da Ledger, Keystone da Hito, kuma dukkansu ukun suna daidaitawa da Ironwood.

## Matsayi bisa na'ura

| Na'ura | Wallet na aboki | Haɗi da wallet na aboki | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; ana dakatar da tsohuwar manhajar Zondax | USB ko Bluetooth | Ironwood kawai |
| Keystone 3 Pro | Zodl, Vizor, Noir | Lambobin QR (ba tare da haɗin kai tsaye ba) | Firmware 3.0.2 ko sabo |
| Hito | Wallet na Hito na kansa na Android | Lambobin QR da Bluetooth | Ana haɓakawa |

## Dalilin raba aikin

Mu'amalar kudi mai kariya ta sirri ta fi wadda take bayyane ga jama'a nauyi. Tana ƙunshe da Kimar kudi ta sirri, alamar hana sake kudi, zero-knowledge proofs da tabbacin dijital. Wallet na na'urar ajiya ba ta da yawan ƙwaƙwalwa da ƙarfin sarrafa bayanai, don haka bai kamata ta yi dukkan aikin ba. Sa hannun sanyi yana raba aikin bisa abin da ake buƙatar amincewa da shi:

| Mataki | Abin da yake yi | Inda yake gudana |
|---|---|---|
| Gina | Zaɓar Kimar kudi ta sirri da za a kashe, saita abubuwan shigarwa, abubuwan fitarwa da kudin sarrafa mu'amalar, sannan ya samo alamun hana sake kudi | Wallet na aboki |
| Ƙirƙirar proof | Ƙirƙirar zero-knowledge proof (Halo 2 don Orchard da Ironwood, Groth16 don Sapling) | Wallet na aboki |
| Sa hannu | Samar da tabbacin dijital da ke ba da izinin kashe kuɗi | Wallet na na'urar ajiya |

Ƙirƙirar proof da sa hannu abubuwa ne daban. Proof yana nuna cewa mu'amalar kudi ta bi ƙa'idojin yarjejeniya. Tabbacin dijital yana nuna cewa mai shi ya amince da wannan takamaiman canja wuri. Ƙirƙirar proof tana da tsada kuma ba ta buƙatar wani sirrin izini. Sa hannu ba ya da tsada kuma yana buƙatar maballin kashe kudi, shi ya sa ya kamata a yi shi a kan na'urar.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Maballai: abin da wallet na aboki zai iya ko ba zai iya samu ba

Kowane pool mai kariya ta sirri yana samo maballan sa a matsayin reshe-reshe daga tushe guda. Ikon kashe kuɗi da ikon duba bayanai rassa ne biyu dabam, kuma ana iya samo su ta hanya ɗaya kawai: ba za a iya mayar da viewing key zuwa maballin kashe kudi ba.

- **Maballin kashe kudi.** Yana ba da izinin kashe kuɗi. A tsarin sa hannun sanyi, yana kasancewa cikin wallet na na'urar ajiya kuma ba a taɓa fitar da shi ba.
- **Cikakken viewing key (FVK), wanda ake rabawa a matsayin Unified Full Viewing Key (UFVK).** Ana samo shi daga maballin kashe kudi. Yana ba manhaja damar gano da buɗe bayanan ayyukan wallet masu kariya ta sirri, ciki har da biyan kuɗin da aka aika, da kuma ƙididdige ma'auni. Ba ya ba da izinin kashe kuɗi.
- **Adireshoshin da aka bambanta.** Adireshoshin da yawa waɗanda baza'a iya danganta su da juna ba suna amfani da viewing key guda, don haka samar da ƙarin adireshoshi ba ya ƙara aikin bincike.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Samar da maballai a Sapling da Orchard: maballin kashe kudi yana rabuwa zuwa maballin ba da izinin kashe kuɗi da cikakken viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash ya riga ya raba su a matakin yarjejeniya, don haka masu kera wallet na na'urorin ajiya suna amfani da tsarin da ake da shi maimakon ƙirƙirar nasu.

> **Gargadi game da sirrin kudi.** Wallet na aboki da ke riƙe da UFVK ba zai iya satar kuɗin ku ba, amma yana iya ganin duk ayyukan ku masu kariya ta sirri. Yana da ikon duba bayanai, ba wai kawai samun "bayanan jama'a" ba. Ku girka manhajar aboki da kuka amince da ita.

## Ware maballan

Ware maballan yana nufin maballan da za su iya ba da izinin kashe kuɗi ba sa fita daga wallet na na'urar ajiya. Idan kwamfuta ko waya da ke gudanar da wallet na aboki ta kamu da matsala, maharin zai iya sa ido kan abin da kuke yi ko ya sauya mu'amalar kudi marar sa hannu kafin a sanya mata hannu, amma ba zai iya cire maballin kashe kudi daga na'urar ba. Shi ya sa dole ne na'urar ta nuna muku abin da take shirin sa wa hannu kuma ta tantance shi da kanta, maimakon sanya hannu a kan duk abin da wallet na aboki ya aika.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Ware maballan: wallet na aboki tana shirya mu'amalar kudi, kuma wallet na na'urar ajiya ce kaɗai za ta iya sa mata hannu" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: tsarin miƙa bayanai

PCZT na nufin Partially Created Zcash Transaction. Ma'aunin kwantena ne da ke ɗaukar mu'amalar kudi tsakanin mahalarta da ke gina ta, ta yadda kwamfuta mai ƙarfi za ta iya tattarawa da samar da proof na mu'amalar, yayin da na'urar mai ƙarancin ƙarfi take tantancewa da sanya hannu kawai.

| # | Matsayi | Abin da yake yi |
|---|---|---|
| 1 | Mai ƙirƙira | Yana fara PCZT da bayanan gama-gari kamar sigar mu'amalar kudi, ID na reshen yarjejeniya da alamomin pool |
| 2 | Mai gini | Yana ƙara abubuwan shigarwa da fitarwa da aka nufa a cikin pool na bayyane ga jama'a, Sapling, Orchard ko Ironwood |
| 3 | Mai kammala IO | Yana bayyana cewa an kammala abubuwan shigarwa da fitarwa, yana ƙididdige bayanan tabbacin dijital mai ɗaurewa, sannan ya sa hannu kan kashe kuɗin gwaji idan an buƙata |
| 4 | Mai sabuntawa | Yana haɗa bayanan mahalli don matsayin da za su biyo baya, kamar viewing keys, anchors da shaidun Merkle |
| 5 | Mai samar da proof da mai sa hannu | Suna samar da proof da tabbacin dijital. A sigogin PCZT na yanzu, waɗannan ayyuka biyu masu zaman kansu ne kuma ana iya gudanar da su a jere ko a lokaci guda |
| 6 | Mai haɗawa | Yana haɗa PCZTs idan na'urori daban-daban suna aiki a kan mu'amalar kudi guda |
| 7 | Mai kammala kashe kuɗi da mai fitarwa | Yana tantance cewa duk abin da ake buƙata yana nan, yana cire bayanan wucin gadi kuma yana samar da mu'amalar kudi ta ƙarshe da aka shirya don watsawa |

Mai sa hannu ba zai iya karɓar duk wani guntun bayanai ya sa masa hannu ba. Yana buƙatar isassun bayanai don tabbatar da cewa abin da yake sa wa hannu ya yi daidai da abin da kuke nufin amincewa da shi, kamar adadi da adireshoshin masu karɓa, tare da kiyaye tsauraran iyakokin ƙwaƙwalwa da girman firmware. Ba da aikin samar da proof ga wani kuma yana nufin cewa mai samar da proof yana ganin ƙimar Kimar kudi ta sirri, masu karɓa da commitment, ko da yake ba ya samun ikon kashe kuɗi.

Shawarwari biyu suna nufin magance wannan ƙuntatawa daga ɓangarori daban-daban: tallafin bincike kan bututun samar da proof mai aiki a tsawon lokaci iri ɗaya don wallet na na'urorin ajiya mai buɗaɗɗen tushe ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) da shawarar [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), mai sa hannu mai buɗaɗɗen tushe wanda ba ya buƙatar haɗin kai tsaye, wanda ke wucewa da PCZT ta hanyar da babu haɗin kai. Dukansu shawarwari ne, ba kayayyakin da aka fitar ba.

Ba a ba da kuɗin shawarar Yuni 2026 ta ƙirƙirar rukunin gwaje-gwajen dacewa na bai ɗaya na PCZT ta Zcash Community Grants ba, don haka babu rukunin gwaji na gama-gari tsakanin aiwatarwa a yau ([tattaunawar dandalin](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Na'urorin Ledger suna da Secure Element da ke ware kayan maballi daga na'urar mai masaukin baki. Na'urar Ledger tana buƙatar manhaja ta kowane kuɗi, kuma Zcash ta taɓa samun guda biyu.

**Tsohuwar manhaja: Zondax "Zcash Shielded".** Zondax, mai habbaka manhaja na ɓangare na uku, ne ya gina ta, kuma ana amfani da ita da wallet na abokan aiki kamar Zkool. Ledger ta sanar cewa za ta daina bayar da ita a ranar 5 ga Nuwamba, 2026, kuma ta shawarci masu amfani su matsar da kuɗi kafin wannan lokacin. Ku duba shafukan tallafin Ledger don sanin halin da ake ciki yanzu.

**Tallafi na asali: Ledger Wallet Desktop.** Tun daga Satumba 2026, Ledger Wallet Desktop tana tallafa wa Zcash masu kariya ta sirri kai tsaye, tare da amincewa da kowane canja wuri a kan na'urar Ledger. Tana aiki da ZEC da aka ajiye a cikin Ironwood kawai. Ba ta nuna ko sarrafa kuɗin Orchard ko Sapling. Bisa ga shafin asali, tana buƙatar Ledger Wallet Desktop 4.21 ko sabo da manhajar na'urar Zcash 3.9.4 ko sabo, kuma tana tallafa wa canja wurin sirri-zuwa-sirri, kare kuɗi, cire kariya da sakonnin sirri. ZEC masu kariya ta sirri ba su samuwa tukuna a manhajar wayar hannu ta Ledger.

**Abin da ke fita daga na'urar.** Manhajar Ledger Zcash na iya fitar da viewing key, ko dai UFVK ko Orchard FVK. Ba ta da wani aiki da ke mayar da maballin kashe kudi. Kwamfuta tana adana UFVK don daidaita bayanai da sa ido kan ma'auni. Na'urar tana samar da tabbacin dijital na izinin kashe kuɗi, kuma kwamfutar mai masaukin baki tana karɓar wannan tabbaci kaɗai. Kwamfutar mai masaukin baki ce ke sarrafa samar da proof, tabbacin dijital mai ɗaurewa da haɗawa ta ƙarshe.

**Dacewar asusu.** Tsohuwar manhajar ta yi amfani da wani tsarin samo maballi na daban don asusu masu kariya ta sirri, don haka ba za a iya sake samar da asusun Sapling da sabuwar manhajar kawai ba. Wannan shi ya sa barin tsohuwar manhajar ya shafi duk wanda ya yi amfani da ita.

**Zkool.** Zkool ce magajin Ywallet, wadda ta daina samun sabuntawa, kuma ta dogara da manhajar Zondax don sadarwa da na'urorin Ledger. Majiyoyin da na iya buɗewa ba su bayyana yadda Zkool za ta haɗu da na'urorin Ledger da zarar an dakatar da tsohuwar manhajar ba.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone da Hito: abin da wallet na aboki ke karɓa da abin da ke kasancewa a na'urar" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone wallet ce ta na'urar ajiya da ba ta buƙatar haɗin kai tsaye: tana musayar bayanai da wallet na aboki ta lambobin QR kawai, ba ta amfani da kebul ko haɗin mara waya yayin sa hannu.

Idan kuka haɗa Keystone da wallet na aboki kamar Zodl (wadda a da ake kira Zashi), ana tura UFVK daga Keystone zuwa manhajar. Manhajar tana amfani da shi don nemo mu'amalolin kudi masu kariya ta sirri masu shigowa, ƙididdige ma'auni da karanta ayyukan masu kariya ta sirri. Seed da maballan kashe kuɗi suna kasancewa a cikin Keystone, kuma babu abin da ke fita daga na'urar da ya isa ya matsar da kuɗi. Wannan shi ne dalilin da ya sa haɗa su yake zama ajiyar sanyi mai kariya ta sirri.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone tana aika viewing key zuwa manhajar aboki a matsayin lambar QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Don kashe kuɗi, wallet na aboki tana gina mu'amalar kudi kuma ta nuna lambar QR marar sa hannu. Keystone tana bincika ta, ta fassara ta, ta nuna bayanan a allonta don ku tantance, ta sanya hannu, sannan ta mayar da sakamakon da aka sa wa hannu a matsayin lambar QR don manhajar ta watsa.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Tsarin kashe kuɗi na Keystone: lambar QR marar sa hannu zuwa na'urar, sannan lambar QR mai sa hannu ta koma manhajar" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Game da Ironwood, jagorar ƙaura ta Keystone tana buƙatar firmware 3.0.2 ko sabo a kan Keystone 3 Pro, wanda shi ne firmware na Cypherpunk. Ba za ku iya komawa firmware na Multi-Coin ko Bitcoin-Only ba da zarar kun koma gare shi. Firmware 3.0.2 tana ƙara sa hannun batch na PCZT don Zcash. Jagorar ta ambaci Zodl 3.9.0 ko sabo, Vizor 0.0.39 ko sabo, da Noir a matsayin wallet na abokan aiki, sannan ta ce kuɗin Orchard ba sa ƙarewa kuma babu wa'adin ƙaura. Ku duba Keystone[jagorar ƙaura ta Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito tana bin irin wannan tsarin, amma tana zuwa da wallet nata ta Android. Yayin fara amfani da asusun na'urar ajiya, manhajar tana karɓar UFVK, Unified Address, sawun yatsa na seed na ZIP-32 da cibiyar sadarwa. Sawun yatsa na seed yana gano asusun ne kawai, ba ya ba da ikon kashe kuɗi. Manhajar ba ta taɓa karɓar seed ko maballan kashe kuɗi ba.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Fara amfani da Hito: manhajar Android tana karɓar viewing key, adireshin karbar kudi, sawun yatsa na seed da cibiyar sadarwa" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Bisa ga matakan haɓakawa da Hito ta wallafa, tsarin ƙirƙirar PCZT marar sa hannu, fitar da shi, sanya masa hannu ba tare da haɗin intanet ba da shigo da PCZT mai sa hannu baya yana aiki, tare da jigilar Bluetooth da fitar da PCZT mai sa hannu ta lambar QR ta BBQr. Firmware mai karko da fitarwa ga jama'a baki ɗaya suna ci gaba a lokacin da aka sake duba wannan shafi.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Tsarin sa hannun Hito: manhajar tana ƙirƙirar PCZT, Hito tana sanya masa hannu ba tare da haɗin intanet ba, sannan manhajar tana shigo da PCZT mai sa hannu" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Abin da Ironwood ya sauya wa masu sa hannu

An kunna Ironwood (NU6.3) a ranar 28 ga Yuli, 2026 a tubalin bayanai na 3,428,143. Wani sabon pool ne mai kariya ta sirri da aka gina bisa yarjejeniyar Orchard, tare da nasa bishiyar commitment, jerin alamun hana sake kudi da pool na ƙima. Orchard ya zama na kashe kuɗi kawai, don haka ana tura sabbin kuɗi masu kariya ta sirri zuwa Ironwood. Ku duba [Ironwood](/zcash-tech/ironwood) don ƙarin bayani kan dalilin.

Ga wallet na na'urorin ajiya, wannan yana nufin:

- **Viewing keys suna ci gaba da aiki.** [ZIP 326](https://zips.z.cash/zip-0326) yana danganta mai karɓa da incoming viewing key ɗinsa da yarjejeniyar Orchard maimakon pool guda, don haka maballi guda yana buɗe duka Kimar kudi ta sirri na Orchard da Ironwood. Har yanzu wallet da na'urori suna buƙatar sabuntawa don tallafa wa sabon pool.
- **Sabuwar sigar PCZT.** Bisa ga shafin asali, Ironwood ta ƙara PCZT v2 tare da nata kunshin Ironwood, mu'amalolin kudi na sigar 6 da sabon sighash. A cikin wannan sighash, ba a haɗa anchors na Orchard da Ironwood, don haka dole ne na'urar ta sake ƙididdige sighash da kanta maimakon ta amince da bayanin wallet na aboki game da abin da take amincewa da shi. Tsarin ware maballan bai sauya ba: har yanzu na'urar tana mayar da tabbacin dijital na izinin kashe kuɗi kawai.
- **Ƙaura tana buƙatar sa hannu da yawa.** Adadin da ke wucewa tsakanin pools bayyane yake ga jama'a, don haka wallet na iya raba ƙaura zuwa mu'amalolin kudi da yawa a tsawon lokaci. Shi ya sa sa hannun batch na PCZT yake da muhimmanci ga wallet na na'urorin ajiya. Jagorar Keystone ta bayyana zaɓin …Migrate with Privacy… na Zodl, wanda ke raba ma'aunin kuɗi zuwa adadi na yau da kullum kuma yana aika su a lokuta mabambanta, sannan ta lura cewa ƙaura ta dukkan ma'auni a mu'amalar kudi guda tana bayyana cikakken adadin.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Yadda tallafin wallet na na'urorin ajiya ya sauya daga Sapling zuwa Orchard zuwa Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Tambayoyin da aka saba yi

<FaqItem q="Wallet na aboki za ta iya kashe kuɗina?">

A'a. Tana riƙe da viewing key, wanda zai iya ganin ayyuka amma ba zai iya samar da tabbacin dijital na izinin kashe kuɗi ba. Wallet na na'urar ajiya ce kaɗai za ta iya.

</FaqItem>

<FaqItem q="Wallet na aboki za ta iya ganin ma'aunina da mu'amalolin kudina?">

I, UFVK yana bayyana duk ayyukan da ke cikin pools da ya shafa, ciki har da biyan kuɗin da aka aika. Sa hannun sanyi yana kare kuɗin ku, ba sirrin ku daga manhajar aboki ba.

</FaqItem>

<FaqItem q="Me zai faru idan kwamfuta ta kamu da manhajar leƙen asiri?">

Mahari zai iya sa ido kan abin da kuke yi ko ya sauya mu'amalar kudi marar sa hannu. Allon na'urar ne ke ba da kariya: ku duba adadi da mai karɓa a wurin, domin na'urar tana tantancewa da sanya hannu da kanta.

</FaqItem>

<FaqItem q="Me ya sa wallet na na'urar ajiya ba za ta iya yin komai ba?">

Proofs na kariya ta sirri suna buƙatar ƙarin ƙwaƙwalwa da ƙarfin sarrafa bayanai fiye da abin da na'urar sa hannu ke da shi. Samar da proof ba ya buƙatar wani sirrin izini, don haka wallet na aboki ce ke yin sa, na'urar kuma tana sanya hannu kawai.

</FaqItem>

<FaqItem q="Shin ina buƙatar yin wani abu game da sauyin manhajar Ledger?">

Idan kun yi amfani da tsohuwar manhajar Zondax "Zcash Shielded", Ledger ta ce za ta daina bayar da ita a ranar 5 ga Nuwamba, 2026, kuma ta shawarci a matsar da kuɗi kafin wannan lokacin. Ledger Wallet Desktop tana tallafa wa Ironwood ZEC kawai, don haka ku duba shafukan tallafin Ledger kafin matsar da kuɗin Sapling ko Orchard.

</FaqItem>

## Albarkatu

- [Keystone: Zcash Ironwoodjagorar ƙaura](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: yadda ake amfani da ma'aunin ZEC na sirri a cikin Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Hanyar ci gaba ga Ledger da Zcash (dandalin tattaunawa)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: wallet da dakunan karatu da aka sabunta (dandalin tattaunawa)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito aikace-aikacen tallafin kudi na wallet na na'urar ajiya (dandalin tattaunawa)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Shafuka masu alaƙa

- [Viewing Keys](/zcash-tech/viewing-keys) - abin da viewing key zai iya ko ba zai iya yi ba
- [Ironwood](/zcash-tech/ironwood) - pool ɗin da karɓuwarsa ta sauya tallafin wallet na na'urorin ajiya
- [Halo](/zcash-tech/halo) - tsarin proof da ke bayan Orchard da Ironwood
- [Zcash Daidaita Wallet](/zcash-tech/zcash-wallet-syncing) - yadda wallet na aboki ke nemo Kimar kudi ta sirri ta ku һуҗ
