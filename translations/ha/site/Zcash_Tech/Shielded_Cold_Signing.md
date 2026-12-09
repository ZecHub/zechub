# Sa hannu na sanyi mai kariya ta sirri

> **Muhimmin ra'ayi:** wallet na rakiyar yana ganin abin da yake buƙata don ƙirƙira da sa ido kan mu'amalar kudi mai kariya ta sirri. Wallet na na'urar ajiya ne kaɗai ke riƙe da ikon amincewa da kashe kuɗi. Wannan rarrabuwar ita ce ainihin manufar sa hannu na sanyi mai kariya ta sirri.

## A taƙaice

- Sa hannu na sanyi yana barin maballin kashe kudi a kan wallet na na'urar ajiya, yayin da wallet na rakiyar da ke kan intanet ke yin komai dabam.
- Wallet na rakiyar yana riƙe da viewing key (UFVK). Yana iya ganin ayyukan ku masu kariya ta sirri kuma ya shirya mu'amalar kudi, amma ba zai iya sanya hannu don kashe kuɗi ba.
- Ana musayar mu'amalar kudi tsakanin su a matsayin PCZT (Partially Created Zcash Transaction). Na'urar tana dubawa, ta sanya hannu, sannan ta mayar da shi.
- A yau, sa hannu na sanyi mai kariya ta sirri yana aiki da Ledger, Keystone da Hito, kuma dukkansu ukun suna daidaitawa da Ironwood.

## Matsayi bisa na'ura

| Na'ura | Wallet na rakiya | Haɗi da wallet na rakiya | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; ana janye tsohuwar manhajar Zondax | USB ko Bluetooth | Ironwood kawai |
| Keystone 3 Pro | Zodl, Vizor, Noir | Lambobin QR (ba tare da haɗin kai tsaye ba) | Firmware 3.0.2 ko sabo |
| Hito | Wallet ɗin Hito na kansa, Android | Lambobin QR da Bluetooth | Ana haɓakawa |

## Dalilin raba aikin

Mu'amalar kudi mai kariya ta sirri ta fi wadda take bayyane ga jama'a nauyi. Tana ƙunshe da kimomin kudi na sirri, alamomin hana sake kudi, zero-knowledge proofs da tabbacin dijital. Wallet na na'urar ajiya yana da ƙarancin ƙwaƙwalwa da ƙarfin sarrafawa, don haka bai kamata ya yi dukkan aikin ba. Sa hannu na sanyi yana raba aikin bisa abin da ake buƙatar amincewa da shi:

| Mataki | Abin da yake yi | Inda yake gudana |
|---|---|---|
| Ƙirƙira | Zaɓar kimomin kudi na sirri da za a kashe, saita bayanan shigarwa da fitarwa da kuɗaɗen sarrafa mu'amalar, da samo alamomin hana sake kudi | Wallet na rakiya |
| Samar da proof | Samar da zero-knowledge proof (Halo 2 na Orchard da Ironwood, Groth16 na Sapling) | Wallet na rakiya |
| Sa hannu | Samar da tabbacin dijital da ke ba da izinin kashe kuɗi | Wallet na na'urar ajiya |

Samar da proof da sa hannu abubuwa ne mabambanta. Proof yana nuna cewa mu'amalar kudi ta bi ƙa'idojin yarjejeniya. Tabbacin dijital yana nuna cewa mai shi ya amince da wannan takamaiman canja wurin. Samar da proof yana da tsada kuma baya buƙatar wani sirrin iko. Sa hannu ba ya da tsada, amma yana buƙatar maballin kashe kudi, shi ya sa ya dace a yi shi a kan na'urar.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Maballai: abin da wallet na rakiya zai iya ko ba zai iya riƙewa ba

Kowane pool mai kariya ta sirri yana samo maballansa a matsayin reshe daga tushe guda. Ikon kashe kuɗi da ikon duba bayanai rassa ne biyu dabam, kuma samo maballi yana tafiya hanya ɗaya kawai: ba za a iya mayar da viewing key zuwa maballin kashe kudi ba.

- **Maballin kashe kudi.** Yana ba da izinin kashe kuɗi. A sa hannu na sanyi, yana kasancewa cikin wallet na na'urar ajiya kuma ba a taɓa fitar da shi ba.
- **Cikakken viewing key (FVK), wanda ake rabawa a matsayin Unified Full Viewing Key (UFVK).** Ana samunsa daga maballin kashe kudi. Yana ba manhaja damar gano da warware ɓoyayyen bayanan ayyukan wallet masu kariya ta sirri, ciki har da kuɗin da aka aika, da kuma ƙididdige ma'auni. Ba zai iya ba da izinin kashe kuɗi ba.
- **Adireshoshin da aka bambanta.** Adireshoshi da yawa waɗanda baza'a iya danganta su da juna ba suna raba viewing key guda, don haka samar da ƙarin adireshoshi ba ya ƙara aikin bincike.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Samo maballi a cikin Sapling da Orchard: maballin kashe kudi ya rabu zuwa maballin ba da izinin kashe kuɗi da cikakken viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash ta riga ta raba su a matakin yarjejeniya, don haka masu ƙera wallet na na'urar ajiya suna amfani da tsarin da ake da shi maimakon ƙirƙirar nasu.

> **Lura game da sirrin kudi.** Wallet na rakiya da ke riƙe da UFVK ba zai iya satar kuɗaɗen ku ba, amma yana iya ganin duk ayyukan ku masu kariya ta sirri. Yana da ikon duba bayanai, ba wai kawai samun “bayanan jama'a” ba. Ku girka manhajar rakiya da kuka amince da ita.

## Keɓe maballi

Keɓe maballi yana nufin cewa maballan da za su iya ba da izinin kashe kuɗi ba sa barin wallet na na'urar ajiya. Idan an kutsa cikin kwamfuta ko waya da ke tafiyar da wallet na rakiya, maharin na iya samun damar kallon abin da kuke yi ko sauya mu'amalar kudi da ba a sanya wa hannu ba kafin a sanya mata hannu, amma ba zai iya fitar da maballin kashe kudi daga na'urar ba. Shi ya sa dole na'urar ta nuna muku abin da take shirin sa wa hannu kuma ta tantance shi da kanta, maimakon sanya wa duk abin da wallet na rakiya ya aiko hannu.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Keɓe maballi: wallet na rakiya yana shirya mu'amalar kudi, kuma wallet na na'urar ajiya ne kaɗai zai iya sanya mata hannu" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: tsarin musayar bayanai

PCZT na nufin Partially Created Zcash Transaction. Wani daidaitaccen akwati ne da ke ɗaukar mu'amalar kudi tsakanin mahalarta da ke ƙirƙirar ta, ta yadda kwamfuta mai ƙarfi za ta iya haɗa mu'amalar kudi kuma ta samar da proof, yayin da na'urar da ke da ƙuntatawa za ta duba kawai ta sanya hannu.

| # | Matsayi | Abin da yake yi |
|---|---|---|
| 1 | Mai ƙirƙira | Fara PCZT da bayanan duniya baki ɗaya kamar sigar mu'amalar kudi, id na reshen yarjejeniya da tutocin pool |
| 2 | Mai tsara | Ƙara bayanan shigarwa da fitarwa da aka nufa a cikin rukunin bayyane ga jama'a, Sapling, Orchard ko Ironwood |
| 3 | Mai kammala bayanan shigarwa da fitarwa | Bayyana cewa bayanan shigarwa da fitarwa sun kammala, ƙididdige bayanan tabbacin dijital mai ɗaurewa da sanya wa kashe-kuɗin bogi hannu inda ake buƙata |
| 4 | Mai sabuntawa | Haɗa mahallin da matsayi na gaba za su buƙata, kamar viewing keys, anchors da shaidun Merkle |
| 5 | Mai samar da proof da mai sanya hannu | Samar da proof da tabbatun dijital. A sigogin PCZT na yanzu, waɗannan matsayi biyu masu zaman kansu ne kuma za a iya gudanar da su a jere ko lokaci guda |
| 6 | Mai haɗawa | Haɗa PCZTs idan na'urori daban-daban suna aiki a kan mu'amalar kudi guda |
| 7 | Mai kammala kashe kuɗi da mai cire bayanai | Duba cewa duk abin da ake buƙata yana nan, cire bayanan wucin gadi sannan ya samar da mu'amalar kudi ta ƙarshe da aka shirya don watsawa |

Mai sanya hannu ba zai iya karɓar kowane irin tarin bayanai ya sanya masa hannu kawai ba. Yana buƙatar isassun bayanai don tabbatar da cewa abin da yake sa wa hannu ya yi daidai da abin da kuke son amincewa da shi, kamar adadin kuɗi da adireshoshin masu karɓa, tare da kiyaye tsauraran iyakoki kan ƙwaƙwalwa da girman firmware. Miƙa aikin samar da proof kuma yana nufin cewa mai samar da proof yana ganin ƙimar kimomin kudi na sirri, masu karɓa da commitments, ko da yake ba ya samun ikon kashe kuɗi.

Shawarwari biyu suna nufin magance ƙuntatawa guda daga ɓangarori mabambanta: tallafin bincike kan tsarin samar da proof mai daidaitaccen lokaci ga wallet na na'urar ajiya masu buɗaɗɗen tushe ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) da shirin [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), mai sanya hannu mai buɗaɗɗen tushe da ke aiki ba tare da haɗin kai tsaye ba, wanda ke aika PCZT ta tsallaken tazarar haɗin kai. Dukansu shawarwari ne, ba kayayyakin da aka fitar ba.

Wata shawara ta Yuni 2026 kan rukunin gwajin interoperability na bai ɗaya na PCZT ba ta samu tallafin kudi daga Zcash Community Grants ba, don haka babu rukunin gwaji na bai ɗaya a tsakanin aiwatarwa a yau ([zaren tattaunawa](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Na'urorin Ledger suna da Secure Element da ke keɓe kayan maballi daga na'urar mai masaukin baki. Na'urar Ledger tana buƙatar manhaja ta kowace kuɗi, kuma Zcash ta taɓa samun guda biyu.

**Tsohuwar manhaja: Zondax …Zcash Shielded”.** Zondax, mai haɓaka na ɓangare na uku, ne ya gina ta, kuma ana amfani da ita tare da wallet na rakiya kamar Zkool. Ledger ta sanar cewa za ta daina bayar da ita a ranar 5 ga Nuwamba, 2026, kuma ta shawarci masu amfani da su matsar da kuɗaɗe kafin wannan ranar. Ku duba shafukan tallafin Ledger don sanin halin da take ciki a yanzu.

**Tallafin asali: Ledger Wallet Desktop.** Tun daga Satumba 2026, Ledger Wallet Desktop tana tallafa wa Zcash masu kariya ta sirri kai tsaye, kuma ana amincewa da kowane canja wuri a kan na'urar Ledger. Tana aiki da ZEC da ke cikin Ironwood kawai. Ba ta nuna ko sarrafa kuɗaɗen Orchard ko Sapling. Bisa ga shafin asali, tana buƙatar Ledger Wallet Desktop 4.21 ko sabo da manhajar na'urar Zcash 3.9.4 ko sabo, kuma tana tallafa wa canja wurin sirri-zuwa-sirri, kariya ta sirri, cire kariya ta sirri da sakonnin sirri. ZEC masu kariya ta sirri ba su samu ba tukuna a manhajar wayar hannu ta Ledger.

**Abin da ke fita daga na'urar.** Manhajar Ledger Zcash za ta iya fitar da viewing key, ko dai UFVK ko FVK na Orchard. Ba ta da wani aiki da ke mayar da maballin kashe kudi. Kwamfuta tana adana UFVK don daidaita wallet da bin diddigin ma'auni. Na'urar ce ke samar da tabbacin dijital na izinin kashe kuɗi, kuma kwamfutar mai masaukin baki tana karɓar wannan tabbacin dijital kawai. Kwamfutar mai masaukin baki ce ke gudanar da samar da proof, tabbacin dijital mai ɗaurewa da haɗa bayanan ƙarshe.

**Dacewar asusu.** Tsohuwar manhajar tana amfani da wani tsarin samo maballi dabam don asusun masu kariya ta sirri, don haka ba za a iya sake ƙirƙirar asusun Sapling ɗinta kai tsaye da sabuwar manhaja ba. Wannan ne ya sa janyewar tsohuwar manhajar ta shafi duk wanda ya yi amfani da ita.

**Zkool.** Zkool ita ce magajin Ywallet, wadda ta daina samun sabuntawa, kuma ta dogara da manhajar Zondax don sadarwa da na'urorin Ledger. Majiyoyin da na iya buɗewa ba su bayyana yadda Zkool za ta haɗu da na'urorin Ledger bayan an janye tsohuwar manhajar ba.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone da Hito: abin da wallet na rakiya ke karɓa da abin da ke kasancewa a na'urar" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone wallet ne na na'urar ajiya da ke aiki ba tare da haɗin kai tsaye ba: yana musayar bayanai da wallet na rakiya ta lambobin QR kawai, ba ta waya ko hanyar sadarwa mara waya ba yayin sa hannu.

Idan kuka haɗa Keystone da wallet na rakiya kamar Zodl (wanda a da ake kira Zashi), ana tura UFVK daga Keystone zuwa manhajar. Manhajar tana amfani da shi don gano mu'amalolin kudi masu shigowa masu kariya ta sirri, ƙididdige ma'auni da karanta ayyukan da ke da kariya ta sirri. Seed da maballan kashe kudi suna kasancewa a cikin Keystone, kuma babu wani abu da ke fita daga na'urar da ya isa a matsar da kuɗaɗe. Wannan shi ne dalilin da ya sa wannan haɗin ake ɗauka a matsayin ajiyar sanyi mai kariya ta sirri.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone tana aika viewing key zuwa manhajar rakiya a matsayin lambar QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Don kashe kuɗi, wallet na rakiya yana gina mu'amalar kudi sannan ya nuna lambar QR marar sa hannu. Keystone tana bincika ta, tantance ta, nuna bayanan a allonta don ku duba, sanya mata hannu, sannan ta mayar da sakamakon da aka sa wa hannu a matsayin lambar QR domin manhajar ta watsa shi.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Tsarin kashe kuɗi na Keystone: ana aika QR marar sa hannu zuwa na'urar, sannan QR mai sa hannu ya koma manhajar" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Game da Ironwood, jagorar ƙaura ta Keystone tana buƙatar firmware 3.0.2 ko sabo a kan Keystone 3 Pro, wato firmware na Cypherpunk. Ba za ku iya komawa firmware na Multi-Coin ko Bitcoin-Only bayan kun ƙaura zuwa gare shi ba. Firmware 3.0.2 tana ƙara sa hannu na rukuni na PCZT don Zcash. Jagorar ta ambaci Zodl 3.9.0 ko sabo, Vizor 0.0.39 ko sabo, da Noir a matsayin wallet na rakiya, kuma ta ce kuɗaɗen Orchard ba sa ƙarewa kuma babu wa'adin ƙaura. Ku duba jagorar ƙaura ta Keystone[Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito tana amfani da irin wannan tsari, amma tana zuwa da wallet nata na Android. Yayin saita asusun na'urar ajiya, manhajar tana karɓar UFVK, Unified Address, hoton sawun yatsa na seed na ZIP-32 da hanyar sadarwa. Hoton sawun yatsa na seed yana nuna asusun da ya dace ne kawai, kuma ba ya ba da ikon kashe kuɗi. Manhajar ba ta taɓa karɓar seed ko maballan kashe kuɗi ba.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Saita Hito: manhajar Android tana karɓar viewing key, adireshin karbar kudi, hoton sawun yatsa na seed da hanyar sadarwa" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Bisa ga matakan ci gaban da Hito ta wallafa, tsarin ƙirƙirar PCZT marar sa hannu, fitar da shi, sanya masa hannu ba tare da haɗin kai tsaye ba da shigo da PCZT mai sa hannu ya koma yana aiki, tare da jigilar Bluetooth da fitar da PCZT mai sa hannu ta lambar QR ta BBQr. Ana ci gaba da aikin firmware mai ɗorewa da fitar da sigar da ta fi yaɗuwa a lokacin da aka sake duba wannan shafi na ƙarshe.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Tsarin sa hannu na Hito: manhajar tana ƙirƙirar PCZT, Hito tana sanya hannu ba tare da haɗin kai tsaye ba, manhajar tana shigo da PCZT mai sa hannu" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Abin da Ironwood ta sauya ga masu sanya hannu

An kunna Ironwood (NU6.3) a ranar 28 ga Yuli, 2026, a tubalin bayanai na 3,428,143. Wani sabon pool ne mai kariya ta sirri da aka gina bisa yarjejeniyar Orchard, mai nasa bishiyar commitments, jerin alamomin hana sake kudi da pool na ƙimar kuɗi. Orchard ya koma na kashe kuɗi kawai, don haka sabbin kuɗaɗe masu kariya ta sirri suna shiga Ironwood. Ku duba [Ironwood](/zcash-tech/ironwood) don sanin dalili.

Ga wallet na na'urar ajiya, wannan yana nufin:

- **Viewing keys suna ci gaba da aiki.** [ZIP 326](https://zips.z.cash/zip-0326) yana danganta mai karɓa da incoming viewing key ɗinsa da yarjejeniyar Orchard maimakon pool guda, don haka maballi ɗaya yana warware bayanan kimomin kudi na sirri na Orchard da Ironwood. Har yanzu wallet da na'urori suna buƙatar sabuntawa don tallafa wa sabon pool.
- **Sabuwar sigar PCZT.** Bisa ga shafin asali, Ironwood ta ƙara PCZT v2 tare da wani rukunin Ironwood na daban, mu'amalolin kudi na sigar 6 da sabon sighash. A cikin wannan sighash, an cire anchors na Orchard da Ironwood, don haka na'urar dole ta sake ƙididdige sighash da kanta maimakon amincewa da bayanin wallet na rakiya game da abin da take amincewa da shi. Tsarin keɓewa bai canza ba: na'urar tana mayar da tabbacin dijital na izinin kashe kuɗi kawai.
- **Ƙaura tana buƙatar sanya hannu sau da yawa.** Adadin da ke wucewa tsakanin pools bayyane yake, don haka wallet na iya raba ƙaura zuwa mu'amalolin kudi da dama a tsawon lokaci. Shi ya sa sa hannu na rukuni na PCZT yake da muhimmanci ga wallet na na'urar ajiya. Jagorar Keystone ta bayyana zaɓin “Migrate with Privacy” na Zodl, wanda ke raba ma'auni zuwa daidaitattun adadi sannan ya watsa su a lokuta mabambanta, kuma ta lura cewa ƙaurar dukkan ma'auni a mu'amalar kudi guda tana bayyana cikakken adadin.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Yadda tallafin wallet na na'urar ajiya ya sauya daga Sapling zuwa Orchard zuwa Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Tambayoyin da aka saba yi

<FaqItem q="Shin wallet na rakiya zai iya kashe kuɗaɗena?">

A'a. Yana riƙe da viewing key, wanda zai iya ganin ayyuka amma ba zai iya samar da tabbacin dijital na izinin kashe kuɗi ba. Wallet na na'urar ajiya ne kaɗai zai iya yin hakan.

</FaqItem>

<FaqItem q="Shin wallet na rakiya zai iya ganin ma'auni da mu'amalar kudi na?">

Eh. UFVK yana bayyana duk ayyukan da ke da kariya ta sirri a cikin pools da ya shafa, ciki har da kuɗin da aka aika. Sa hannu na sanyi yana kare kuɗaɗen ku, ba sirrin kuɗin ku daga manhajar rakiya ba.

</FaqItem>

<FaqItem q="Idan kwamfuta ta kamu da manhajar leƙen asiri fa?">

Maharin na iya kallon abin da kuke yi ko sauya mu'amalar kudi da ba a sanya wa hannu ba. Allon na'urar ne ke ba da kariya: ku duba adadin kuɗi da mai karɓa a wurin, domin na'urar tana tantancewa da sanya hannu da kanta.

</FaqItem>

<FaqItem q="Me ya sa wallet na na'urar ajiya ba zai iya yin komai ba?">

Proofs masu kariya ta sirri suna buƙatar ƙarin ƙwaƙwalwa da ƙarfin sarrafawa fiye da abin da na'urar sa hannu ke da shi. Samar da proof ba ya buƙatar wani sirrin iko, don haka wallet na rakiya ne ke yin sa, na'urar kuma tana sanya hannu kawai.

</FaqItem>

<FaqItem q="Shin akwai abin da ya kamata in yi game da sauyin manhajar Ledger?">

Idan kun yi amfani da tsohuwar manhajar Zondax …Zcash Shielded”, Ledger ta ce za ta daina bayar da ita a ranar 5 ga Nuwamba, 2026, kuma ta shawarci a matsar da kuɗaɗe kafin wannan ranar. Ledger Wallet Desktop tana tallafa wa Ironwood ZEC kawai, don haka ku duba shafukan tallafin Ledger kafin matsar da kuɗaɗen Sapling ko Orchard.

</FaqItem>

## Albarkatu

- [Keystone: Jagorar ƙaura ta Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: Yadda ake amfani da ma'aunin ZEC na sirri a cikin Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Hanyar gaba ga Ledger da Zcash (dandalin tattaunawa)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: Wallet da ɗakunan karatu da aka sabunta (dandalin tattaunawa)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito Aikace-aikacen tallafin kudi na wallet na na'urar ajiya (dandalin tattaunawa)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Shafuka masu alaƙa

- [Maballan Viewing](/zcash-tech/viewing-keys) - Abin da viewing key zai iya ko ba zai iya yi ba
- [Ironwood](/zcash-tech/ironwood) - Pool ɗin da karɓuwarsa ta sauya tallafin wallet na na'urar ajiya
- [Halo](/zcash-tech/halo) - Tsarin proof da ke bayan Orchard da Ironwood
- [Zcash Daidaita Wallet](/zcash-tech/zcash-wallet-syncing) - Yadda wallet na rakiya ke gano kimomin kudi na sirri}
