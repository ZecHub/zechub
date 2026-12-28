# Sa hannun sanyi mai kariya ta sirri [Shielded Cold Signing]

> **Muhimmin ra'ayi:** wallet ɗin abokin aiki yana ganin abin da yake buƙata don ginawa da sa ido kan mu'amalar kudi mai kariya ta sirri. Wallet na na'urar ajiya ne kaɗai ke riƙe da ikon amincewa da kashe kuɗi. Wannan rarrabuwar ita ce ainihin manufar sa hannun sanyi mai kariya ta sirri.

## Taƙaitaccen bayani

- Sa hannun sanyi yana barin maballin kashe kudi a cikin wallet na na'urar ajiya, yayin da wallet ɗin abokin aiki mai haɗin intanet ke yin sauran komai.
- Abokin aikin yana riƙe da viewing key (UFVK). Zai iya ganin ayyukan ku masu kariya ta sirri kuma ya shirya mu'amalolin kudi, amma ba zai iya sa hannu kan kashe kuɗi ba.
- Ana aika mu'amalolin kudi tsakanin su a matsayin PCZT (Mu'amalar kudi da aka ƙirƙira wani ɓangare [Partially Created Zcash Transaction]). Na'urar tana duba ta, ta sa hannu a kanta, sannan ta mayar da ita.
- A halin yanzu, sa hannun sanyi mai kariya ta sirri yana aiki da Ledger, Keystone da Hito, kuma dukkansu uku suna dacewa da Ironwood.

## Matsayi bisa na'ura

| Na'ura | Abokin aiki | Haɗin kai da abokin aikin | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; ana daina samar da tsohuwar manhajar Zondax | USB ko Bluetooth | Ironwood kawai |
| Keystone 3 Pro | Zodl, Vizor, Noir | Lambobin QR (ba tare da haɗin yanar gizo ba) | Firmware 3.0.2 ko sabo |
| Hito | Wallet na Hito na kansa Android | Lambobin QR da Bluetooth | Ana haɓakawa |

## Dalilin raba aikin

Mu'amalar kudi mai kariya ta sirri ta fi ta bayyane ga jama'a nauyi. Tana ƙunshe da Kimar kudi ta sirri, alamomin hana sake kudi, zero-knowledge proofs da tabbacin dijital. Wallet na na'urar ajiya tana da ƙarancin ƙwaƙwalwa da ƙarfin kwamfuta, don haka bai kamata ta yi komai ita kaɗai ba. Sa hannun sanyi yana raba aikin bisa ga abin da ake buƙatar amincewa da shi:

| Mataki | Abin da yake yi | Inda ake gudanar da shi |
|---|---|---|
| Ginawa | Zaɓar Kimar kudi ta sirri da za a kashe, saita bayanan shigarwa da fitarwa da kudin sarrafa mu'amalar, ƙirƙirar alamomin hana sake kudi | Wallet ɗin abokin aiki |
| Ƙirƙirar proof | Samar da proof na zero-knowledge (Halo 2 don Orchard da Ironwood, Groth16 don Sapling) | Wallet ɗin abokin aiki |
| Sa hannu | Samar da tabbacin dijital da ke ba da izinin kashe kuɗi | Wallet na na'urar ajiya |

Ƙirƙirar proof da sa hannu abubuwa ne daban. Proof yana nuna cewa mu'amalar kudi ta bi ƙa'idojin yarjejeniya. Tabbacin dijital yana nuna cewa mai ita ya amince da wannan takamaiman canja wuri. Ƙirƙirar proof tana buƙatar ƙarfi mai yawa, kuma ba ta buƙatar wani sirrin iko. Sa hannu yana da sauƙi, amma yana buƙatar maballin kashe kudi, shi ya sa ya kamata a yi shi a na'urar.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Maballan: abin da abokin aikin zai iya mallaka da wanda ba zai iya ba

Kowane pool mai kariya ta sirri yana ƙirƙirar maballansa a matsayin reshe-reshe daga tushe guda. Ikon kashe kuɗi da ikon duba bayanai rassa ne biyu daban, kuma ƙirƙirar su hanya ɗaya ce kawai: ba za a iya mayar da viewing key zuwa maballin kashe kudi ba.

- **Maballin kashe kudi.** Yana ba da izinin kashe kuɗi. A sa hannun sanyi, yana zama a cikin wallet na na'urar ajiya kuma ba a taɓa fitar da shi ba.
- **Cikakken maballin duba bayanai (FVK), wanda ake rabawa a matsayin Unified Full Viewing Key (UFVK).** Ana ƙirƙirarsa daga maballin kashe kudi. Yana ba manhaja damar gano da warware ayyukan wallet ɗin masu kariya ta sirri, har da kuɗin da aka aika, da kuma ƙididdige ma'auni. Ba ya ba da izinin kashe kuɗi.
- **Adireshoshin da aka bambanta.** Adireshoshi da yawa da ba za a iya danganta su da juna ba suna amfani da viewing key guda, don haka samar da ƙarin adireshoshi ba ya ƙara aikin bincike.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Ƙirƙirar maballi a cikin Sapling da Orchard: maballin kashe kudi yana rabuwa zuwa maballin da ke ba da izinin kashe kuɗi da cikakken maballin duba bayanai" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash ya riga ya raba su a matakin yarjejeniya, don haka masu ƙera wallet na na'urorin ajiya suna amfani da tsarin da ake da shi maimakon ƙirƙirar nasu.

> **Bayani kan sirrin kudi.** Wallet ɗin abokin aiki da ke riƙe da UFVK ba zai iya satar kuɗin ku ba, amma zai iya ganin duk ayyukan ku masu kariya ta sirri. Yana da ikon duba bayanai, ba wai samun “bayanan jama'a” kawai ba. Ku girka manhajar abokin aiki da kuka amince da ita.

## Keɓe maballi

Keɓe maballi yana nufin cewa maballan da za su iya ba da izinin kashe kuɗi ba sa barin wallet na na'urar ajiya. Idan an kutsa cikin kwamfuta ko waya da ke gudanar da wallet ɗin abokin aiki, maharin na iya iya kallon abin da kuke yi ko sauya mu'amalar kudi marar sa hannu kafin a sa hannu a kanta, amma ba zai iya fitar da maballin kashe kudi daga na'urar ba. Shi ya sa na'urar dole ta nuna muku abin da take shirin sa wa hannu kuma ta tantance shi da kanta, maimakon ta sa hannu a kan duk abin da abokin aikin ya aika.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Keɓe maballi: wallet ɗin abokin aiki tana shirya mu'amalar kudi, kuma wallet na na'urar ajiya ce kaɗai za ta iya sa hannu a kanta" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: tsarin miƙa mu'amala

PCZT na nufin Mu'amalar kudi da aka ƙirƙira wani ɓangare [Partially Created Zcash Transaction]. Wani ma'auni ne na ɗaukar mu'amalar kudi tsakanin mahalarta da ke ginata, ta yadda kwamfuta mai ƙarfi za ta iya haɗawa da ƙirƙirar proof na mu'amalar, yayin da na'ura mai iyakacin ƙarfi za ta duba ta kawai kuma ta sa hannu a kanta.

| # | Matsayi | Abin da yake yi |
|---|---|---|
| 1 | Mai ƙirƙira | Fara PCZT da bayanan gama-gari kamar sigar mu'amalar kudi, lambar reshen yarjejeniyar da alamomin pool |
| 2 | Mai gina mu'amala | Ƙara bayanan shigarwa da fitarwa da aka yi niyya a cikin pool na bayyane ga jama'a, Sapling, Orchard ko Ironwood |
| 3 | Mai kammala bayanan shigarwa da fitarwa | Bayyana cewa bayanan shigarwa da fitarwa sun cika, ƙididdige bayanan tabbacin dijital mai ɗaurewa, da sa hannu kan kashe kuɗi na ƙarya idan ana buƙata |
| 4 | Mai sabuntawa | Haɗa mahallin da matsayi na gaba za su buƙata, kamar viewing keys, anchors da shaidun Merkle |
| 5 | Masu ƙirƙirar proof da masu sa hannu | Samar da proof da tabbacin dijital. A sigogin PCZT na yanzu, waɗannan matsayi biyu masu zaman kansu ne kuma ana iya gudanar da su a jere ko a lokaci guda |
| 6 | Mai haɗawa | Haɗa PCZTs idan na'urori daban-daban suna aiki a kan mu'amalar kudi guda |
| 7 | Mai kammala kashe kuɗi da mai fitarwa | Duba cewa duk abin da ake buƙata yana nan, cire bayanan wucin gadi sannan samar da mu'amalar kudi ta ƙarshe da ke shirye don watsawa |

Mai sa hannu ba zai iya karɓar wani gungu na bayanai ba gaira ba dalili ya sa hannu a kansa. Yana buƙatar isassun bayanai don tabbatar da cewa abin da yake sa wa hannu ya yi daidai da abin da kuke son amincewa da shi, kamar adadin kuɗi da adireshoshin masu karɓa, tare da bin ƙaƙƙarfan iyakoki kan ƙwaƙwalwa da girman firmware. Ba da aikin ƙirƙirar proof ga wani kuma yana nufin cewa mai ƙirƙirar proof yana ganin ƙimar Kimar kudi ta sirri, masu karɓa da commitments, ko da yake ba ya samun ikon kashe kuɗi.

Shawarwari biyu suna nufin magance wannan ƙuntatawa daga ɓangarori daban-daban: tallafin bincike kan tsarin ƙirƙirar proof mai ɗaukar lokaci iri ɗaya ga wallet na na'urorin ajiya masu lambar tushe a bayyane ([Tallafin kudi #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)), da kuma shirin [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381) da aka gabatar, mai sa hannu mara haɗin yanar gizo mai lambar tushe a bayyane wanda ke aika PCZT ta wata kafa tsakanin na'urori. Dukansu shawarwari ne, ba kayayyakin da aka fitar ba.

Ba a ba da kuɗin shirin gwajin aiki tare na PCZT da aka gabatar a watan Yuni 2026 daga Zcash Community Grants ba, don haka a halin yanzu babu wani shirin gwaji na bai ɗaya da dukkan hanyoyin aiwatarwa ke amfani da shi ([tattaunawar dandalin](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Na'urorin Ledger suna da Secure Element da ke keɓe kayan maballi daga na'urar da ke sarrafa su. Na'urar Ledger tana buƙatar manhaja ga kowane kuɗi, kuma Zcash ta taɓa samun guda biyu.

**Tsohuwar manhaja: “Zondax Shielded” ta Zcash.** Zondax, mai haɓaka manhaja na ɓangare na uku, ne ya gina ta, kuma ana amfani da ita da wallet ɗin abokan aiki kamar Zkool. Ledger ta sanar cewa za ta daina samar da ita a ranar 5 ga Nuwamba 2026, kuma ta shawarci masu amfani da su matsar da kuɗi kafin wannan ranar. Ku duba shafukan tallafi na Ledger don sanin halin da take ciki a yanzu.

**Tallafi na asali: Ledger Wallet Desktop.** Tun daga watan Satumba 2026, Ledger Wallet Desktop tana tallafa wa Zcash masu kariya ta sirri kai tsaye, tare da amincewa da kowane canja wuri a kan na'urar Ledger. Tana aiki ne kawai da ZEC da aka riƙe a cikin Ironwood. Ba ta nuna ko sarrafa kuɗin Orchard ko Sapling. Bisa ga shafin asali, tana buƙatar Ledger Wallet Desktop 4.21 ko sabo da manhajar na'urar Zcash 3.9.4 ko sabo, kuma tana tallafa wa canja wuri daga kariya ta sirri zuwa kariya ta sirri, sanya kuɗi cikin kariya ta sirri, cire kuɗi daga kariya ta sirri da saƙonnin sirri. Ba a saka ZEC mai kariya ta sirri cikin manhajar wayar Ledger tukuna.

**Abin da ke fita daga na'urar.** Manhajar Ledger Zcash na iya fitar da viewing key, ko dai UFVK ko Orchard FVK. Ba ta da aikin dawo da maballin kashe kudi. Kwamfuta tana adana UFVK don daidaitawa da bin diddigin ma'auni. Na'urar tana samar da tabbacin dijital na izinin kashe kuɗi, kuma na'urar da ke gudanar da manhajar tana karɓar wannan tabbacin dijital kaɗai. Na'urar da ke gudanar da manhajar tana yin ƙirƙirar proof, tabbacin dijital mai ɗaurewa da haɗawa ta ƙarshe.

**Daidaituwar asusu.** Tsohuwar manhajar ta yi amfani da wata hanya dabam ta ƙirƙirar maballi ga asusun masu kariya ta sirri, don haka ba za a iya sake ƙirƙirar asusun Sapling nata da sabuwar manhaja kai tsaye ba. Wannan shi ya sa daina amfani da tsohuwar manhajar ya shafi duk wanda ya yi amfani da ita.

**Zkool.** Zkool ita ce magajin Ywallet, wadda ta daina samun sabuntawa, kuma ta dogara da manhajar Zondax don magana da na'urorin Ledger. Bayanan da na iya buɗewa ba su bayyana yadda Zkool za ta haɗu da na'urorin Ledger bayan daina amfani da tsohuwar manhajar ba.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone da Hito: abin da abokin aiki ke karɓa da abin da ke zama a cikin na'urar" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone wallet ne na na'urar ajiya mara haɗin yanar gizo: yana musayar bayanai da abokin aiki ta lambobin QR kawai, ba ta kebul ko hanyar haɗi mara waya yayin sa hannu ba.

Idan kuka haɗa Keystone da wallet ɗin abokin aiki kamar Zodl (wanda a da ake kira Zashi), ana tura UFVK daga Keystone zuwa manhajar. Manhajar tana amfani da shi don gano mu'amalolin kudi masu shigowa masu kariya ta sirri, ƙididdige ma'auni da karanta ayyukan masu kariya ta sirri. Seed da maballan kashe kudi suna nan a cikin Keystone, kuma babu wani abu da ya fita daga na'urar da zai isa a matsar da kuɗi. Shi ya sa wannan haɗin ya zama ajiyar kuɗi mai kariya ta sirri ba tare da haɗin yanar gizo ba.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone tana aika viewing key ɗinta zuwa manhajar abokin aiki a matsayin lambar QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Don kashe kuɗi, abokin aikin yana gina mu'amalar kudi kuma ya nuna lambar QR marar sa hannu. Keystone tana bincika ta, ta fassara ta, ta nuna bayanan a allonta don ku tantance su, ta sa hannu, sannan ta mayar da sakamakon da aka sa wa hannu a matsayin lambar QR don manhajar ta watsa.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Tsarin kashe kuɗi na Keystone: lambar QR marar sa hannu zuwa na'urar, sannan lambar QR mai sa hannu ta koma manhajar" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Game da Ironwood, jagorar ƙaura ta Keystone tana buƙatar firmware 3.0.2 ko sabo a kan Keystone 3 Pro, wato firmware na Cypherpunk. Ba za ku iya komawa firmware na Multi-Coin ko Bitcoin-Only ba bayan kun koma wannan. Firmware 3.0.2 tana ƙara sa hannu kan PCZT masu yawa ga Zcash. Jagorar ta ambaci Zodl 3.9.0 ko sabo, Vizor 0.0.39 ko sabo da Noir a matsayin abokan aiki, kuma ta ce kuɗin Orchard ba sa ƙarewa, kuma babu wa'adin ƙaura. Ku duba jagorar ƙaura ta Keystone [Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito tana bin irin wannan tsari, amma tana zuwa da wallet ɗin Android nata. Yayin kafa asusun na'urar ajiya, manhajar tana karɓar UFVK, Unified Address, sawun yatsa na seed na ZIP-32 da hanyar sadarwa. Sawun yatsa na seed yana tantance asusun da yake, amma ba ya ba da ikon kashe kuɗi. Manhajar ba ta taɓa karɓar seed ko maballan kashe kudi ba.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Tsarin fara amfani da Hito: manhajar Android tana karɓar viewing key, adireshi, sawun yatsa na seed da hanyar sadarwa" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Bisa ga matakan ci gaba da aka wallafa na Hito, tsarin ƙirƙirar PCZT marar sa hannu, fitar da shi, sa hannu a kai ba tare da haɗin yanar gizo ba da shigo da PCZT mai sa hannu ya koma yana aiki, tare da jigilar Bluetooth da fitar da PCZT mai sa hannu ta lambar QR ta BBQr. A lokacin da aka sake duba wannan shafi na ƙarshe, ana ci gaba da aiki kan tsayayyen firmware da fitarwa ga jama'a mafi faɗi.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Tsarin sa hannu na Hito: manhajar tana ƙirƙirar PCZT, Hito tana sa hannu ba tare da haɗin yanar gizo ba, manhajar kuma tana shigo da PCZT mai sa hannu" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Abin da Ironwood ta sauya wa masu sa hannu

Ironwood (NU6.3) ta fara aiki a ranar 28 ga Yuli 2026 a tubalin bayanai na 3,428,143. Wani sabon pool ne mai kariya ta sirri da aka gina bisa tsarin Orchard, mai nasa itacen commitment, jerin alamomin hana sake kudi da pool na ƙima. Orchard ta koma pool na kashe kuɗi kawai, don haka sabbin kuɗaɗen masu kariya ta sirri suna shiga Ironwood. Ku duba [Ironwood](/zcash-tech/ironwood) don ganin dalili.

Ga wallet na na'urorin ajiya, wannan yana nufin:

- **Viewing keys suna ci gaba da aiki.** [ZIP 326](https://zips.z.cash/zip-0326) tana danganta mai karɓa da incoming viewing key ɗinsa da tsarin Orchard maimakon pool guda, don haka maballi ɗaya yana warware Kimar kudi ta sirri ta Orchard da Ironwood. Har yanzu wallet da na'urori suna buƙatar sabuntawa don tallafa wa sabon pool.
- **Sabuwar sigar PCZT.** Bisa ga shafin asali, Ironwood ta ƙara PCZT v2 mai tarin Ironwood dabam, mu'amalolin kudi na sigar 6 da sabon sighash. A cikin wannan sighash, ba a haɗa anchors na Orchard da Ironwood ba, don haka na'urar dole ta sake ƙididdige sighash da kanta maimakon amincewa da abin da abokin aikin ya ce tana amincewa da shi. Tsarin keɓewa bai canza ba: na'urar har yanzu tana mayar da tabbacin dijital na izinin kashe kuɗi kawai.
- **Ƙaura tana buƙatar sa hannu da yawa.** Adadin da ke wucewa tsakanin pool yana bayyane ga jama'a, don haka wallet za su iya raba ƙaura zuwa mu'amaloli da dama a tsawon lokaci. Shi ya sa sa hannu kan PCZT masu yawa yake da muhimmanci ga wallet na na'urorin ajiya. Jagorar Keystone ta bayyana zaɓin “Migrate with Privacy” na Zodl, wanda ke raba ma'auni zuwa adadi na yau da kullum kuma ya warware watsa su a lokuta daban-daban, sannan ta lura cewa ƙaura da dukkan ma'auni a mu'amala guda tana bayyana cikakken adadin.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Yadda tallafin wallet na na'urar ajiya ya sauya daga Sapling zuwa Orchard zuwa Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Tambayoyin gama-gari

<FaqItem q="Shin wallet ɗin abokin aiki zai iya kashe kuɗina?">

A'a. Tana riƙe da viewing key da ke iya ganin ayyuka amma ba za ta iya samar da tabbacin dijital na izinin kashe kuɗi ba. Wallet na na'urar ajiya ce kaɗai za ta iya yin hakan.

</FaqItem>

<FaqItem q="Shin wallet ɗin abokin aiki na iya ganin ma'aunina da mu'amalolin kuɗina?">

I, UFVK tana bayyana duk ayyukan masu kariya ta sirri na pool ɗin da ta shafa, har da kuɗin da aka aika. Sa hannun sanyi yana kare kuɗin ku, amma ba ya kare sirrin ku daga manhajar abokin aiki.

</FaqItem>

<FaqItem q="Me zai faru idan kwamfuta ta na da manhajar leƙen asiri?">

Mahari na iya kallon abin da kuke yi ko sauya mu'amalar kudi marar sa hannu. Kariyar tana kan allon na'urar: ku duba adadin kuɗi da mai karɓa a can, domin na'urar tana tantancewa da sa hannu da kanta.

</FaqItem>

<FaqItem q="Me ya sa wallet na na'urar ajiya ba za ta iya yin komai ba?">

Proofs masu kariya ta sirri suna buƙatar ƙarin ƙwaƙwalwa da ƙarfin kwamfuta fiye da abin da na'urar sa hannu take da shi. Ƙirƙirar proof ba ta buƙatar wani sirrin iko, saboda haka abokin aiki ne yake yi, na'urar kuma tana sa hannu kawai.

</FaqItem>

<FaqItem q="Shin akwai abin da ya kamata in yi game da sauyin manhajar Ledger?">

Idan kun yi amfani da tsohuwar manhajar Zondax “Zcash Shielded”, Ledger ta ce za ta daina samar da ita a ranar 5 ga Nuwamba 2026 kuma ta shawarci a matsar da kuɗi kafin wannan ranar. Ledger Wallet Desktop tana tallafa wa Ironwood ZEC kawai, don haka ku duba shafukan tallafi na Ledger kafin ku matsar da kuɗin Sapling ko Orchard.

</FaqItem>

## Bayanai

- [Keystone: jagorar ƙaura ta Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: yadda za ku yi amfani da ma'aunin ZEC mai zaman kansa a cikin Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Hanyar ci gaba ga Ledger da Zcash (dandalin tattaunawa)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: wallet da dakunan karatu da aka sabunta (dandalin tattaunawa)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito neman tallafi don wallet na na'urar ajiya (dandalin tattaunawa)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Shafuka masu alaƙa

- [Maballan duba bayanai](/zcash-tech/viewing-keys) - abin da viewing key zai iya da wanda ba zai iya yi ba
- [Ironwood](/zcash-tech/ironwood) - pool ɗin da karɓuwarsa ta sauya tallafin wallet na na'urorin ajiya
- [Halo](/zcash-tech/halo) - tsarin proof da ke bayan Orchard da Ironwood
- [Zcash Daidaita wallet](/zcash-tech/zcash-wallet-syncing) - yadda wallet ɗin abokin aiki ke gano Kimar kudi ta sirri ta ku
