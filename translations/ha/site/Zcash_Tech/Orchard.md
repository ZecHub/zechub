<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Orchard.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Orchard

> Orchard ita ce yarjejeniyar biyan kuɗi mai kariya ta sirri [shielded], wadda NU5 ya gabatar a tubalin bayanai na 1,687,104 (May 31, 2022 UTC). Pool ɗin Orchard shi ne babban pool mai kariya ta sirri na Zcash har zuwa lokacin da NU6.3 (Ironwood) ya mayar da shi mai kashe kuɗi kawai a July 28, 2026.

Abin da za ku koya: yadda ake gina mu'amalar kudi ta Orchard, abin da ya canza idan aka kwatanta da Sapling, da kuma dalilin da ya sa “Orchard” yanzu ke nufin duka yarjejeniyar da har yanzu ake amfani da ita da kuma pool ɗin da kuɗi za su iya fita daga gare shi kawai.

Orchard ita ce yarjejeniyar sirri ta uku ta Zcash, bayan [Sprout](../zcash-tech/sprout) da [Sapling](../zcash-tech/sapling). An bayyana ta a cikin [ZIP 224](https://zips.z.cash/zip-0224) da kuma dalla-dalla a cikin Takardar Bayanin Yarjejeniyar [Zcash](https://zips.z.cash/protocol/protocol.pdf). Ta fara aiki tare da [NU5](../zcash-tech/nu5), tare da tsarin mu'amala na sigar 5 ([ZIP 225](https://zips.z.cash/zip-0225)) da adireshoshin haɗaka ([ZIP 316](https://zips.z.cash/zip-0316)). ZIP 224 ya ambaci Ying Tong Lai a matsayin marubucinta na asali, tare da Daira-Emma Hopwood, Jack Grigg, Sean Bowe da Kris Nuttycombe a matsayin masu kula da ita. Aikin aiwatarwa na tunani shi ne crate na [`orchard`](https://github.com/zcash/orchard) Rust, kuma ana samar da proofs ɗinta da [Halo](../zcash-tech/halo) 2.

Dalilin da ya sa wannan yake da muhimmanci. ZIP 224 ya ba da dalilai biyu da suka sa Zcash ke buƙatar sabuwar yarjejeniyar sirri. Proofs na Sprout da Sapling sun dogara da ma'aunai daga tarukan kafa amintattun ma'aunai, kuma duk wanda ya san sirrin da ke bayan waɗannan ma'aunai zai iya ƙirƙirar proofs na bogi da jabun ZEC. Haka kuma, babu ɗaya daga cikin yarjejeniyoyin biyu da ke aiki da sanannun hanyoyi masu inganci na gina proofs masu maimaituwa, waɗanda Zcash ke so don ƙara ƙarfin sarrafa mu'amaloli daga baya. Orchard ta magance waɗannan duka: Halo 2 ba ya buƙatar taron kafa amintattun ma'aunai, kuma an zaɓi lanƙwasan Orchard ta yadda maimaita proofs zai yiwu a wani haɓakawa na gaba. Ƙari ga haka, mu'amalar kudi ta Orchard tana bayyana ƙarancin bayanai game da tsarinta fiye da ta Sapling. Pool ɗin Orchard ba ya karɓar sabbin ajiya, amma yarjejeniyar tana ci gaba da aiki: pool ɗin [Ironwood](../zcash-tech/ironwood) yana amfani da ita tare da gyararren circuit.

## A taƙaice

- An fara amfani da Orchard tare da NU5 a tubalin bayanai na 1,687,104 (May 31, 2022 UTC). ZIP 224 ya lissafa canje-canjen da ta kawo idan aka kwatanta da Sapling.
- Mu'amalar kudi ta Orchard tana ƙunshe da tarin **ayyuka**. Kowane aiki yana kashe Kimar kudi ta sirri ɗaya kuma ya ƙirƙiri wata, kuma ɗaya daga cikinsu na iya zama ƙimar bogi ta sifili. Proof ɗaya na Halo 2 yana rufe dukan tarin.
- Ta maye gurbin proofs na Groth16 da lanƙwasan BLS12-381/Jubjub na Sapling da Halo 2 da tsarin lanƙwasan Pallas/Vesta, don haka ba a buƙatar taron kafa amintattun ma'aunai.
- Babu adireshin Orchard na kansa. Masu karɓar Orchard suna cikin adireshoshin haɗaka (`u1…`).
- Tun daga NU6.3 (July 28, 2026), ana iya kashe kuɗi daga pool ɗin Orchard kawai. Yarjejeniyar Orchard tana ci gaba a pool ɗin Ironwood, kuma wallet na yanzu da ke biyan mai karɓar Orchard yana tura kuɗin zuwa Ironwood.

## Misalin kwatanci

Mu'amalar kudi ta Sapling tana kama da gidan waya mai tagogi biyu, ɗaya don fakitin da ake aikawa da ɗaya don fakitin da ake karɓa. Ba wanda zai iya duba cikin fakitin, amma duk wanda ke cikin jerin gwano zai iya ƙirga yawan mutanen da suka yi amfani da kowane taga. Orchard ya maye gurbin tagogin da jere na rumfuna iri ɗaya. A kowace rumfa, za ku miƙa fakiti a rufe ku karɓi wani. Wasu fakitin kuma babu komai a cikinsu da gangan. Daga waje, za ku iya ƙirga rumfunan, amma ba za ku iya sanin fakitin nawa ne na gaske ba.

## Yarjejeniyar da pool

Tun daga NU6.3, ZIPs suna amfani da wannan suna don abubuwa biyu daban-daban ([ZIP 229](https://zips.z.cash/zip-0229)):

| Kalma | Ma'anarta |
|---|---|
| Orchard protocol | Tsarin sirri na lissafi: lanƙwasan Pallas da Vesta, hash ɗin Sinsemilla, Action circuit, da yadda Kimar kudi ta sirri, commitments na Kimar kudi ta sirri, alamun hana sake kudi, maɓallai da rufaffen bayanan Kimar kudi ta sirri ke aiki |
| Orchard pool | Pool ɗin ƙima da NU5 ya ƙirƙira, mai nasa bishiyar commitments na Kimar kudi ta sirri, anchors da ma'aunin ƙimar pool a kan chain. Ana iya kashe kuɗi daga gare shi kawai tun daga NU6.3 |
| Ironwood pool | Pool na biyu na yarjejeniyar Orchard, wanda NU6.3 ya ƙirƙira, mai nasa bishiya da ma'auni |

Wannan shafi yana magana ne game da yarjejeniyar. Don sanin halin pool da ƙaura zuwa Ironwood, duba [Ironwood](../zcash-tech/ironwood) da [Rukunin ZEC masu kariya ta sirri](../using-zcash/shielded-pools).

## Yadda Orchard ke aiki

Ana gina mu'amalolin kudi na Orchard daga **bayanin ayyuka**. Kowane aiki haɗaɗɗen kashewa ɗaya ne da fitarwa ɗaya: yana amfani da Kimar kudi ta sirri ɗaya kuma ya ƙirƙiri wata. Kowane ɓangare na iya zama na bogi, wato Kimar kudi ta sirri marar ƙima da ke cike gurbin kawai. Dukkan ayyukan da ke cikin mu'amalar kudi tare su ne tarin Orchard.

Sapling yana aiki dabam. Yana da bayanan Spend da Output dabam-dabam, don haka kowa zai iya ƙirga yawan kashewa da fitarwa a cikin mu'amalar kudi. Bayanan ƙira na [Orchard](https://zcash.github.io/orchard/design/actions.html) sun bayyana musayar da aka yi. Sprout ya ɓoye wani ɓangare na tsarin mu'amalar kudi da JoinSplits, amma proofs ɗinsa suna da girma. Rarrabawar Sapling ta rage tsadar ƙirƙirar fitarwa sosai, amma ta bayyana tsarin, don haka mai gina mu'amalolin kudinsa yana ƙara cikawa har sai kowace mu'amala ta ƙunshi aƙalla kashewa ɗaya da fitarwa biyu. Ayyuka sun dawo da ɓoye tsarin, tare da daidaita ƙima ta hanyar commitments na ƙima irin na Sapling. Wallet yana cike ɓangarorin da ba a yi amfani da su ba da na bogi, kuma yana iya ƙara ayyukan bogi cikakku, don haka yawan ayyukan ba ya bayyana yawan kashewa da fitarwa na gaske a mu'amalar kudi.

Tarin Orchard yana ƙunshe da **proof ɗaya na Halo 2 wanda ya rufe kowane aiki a cikin tarin**, kuma nodes suna tantance shi da maballin tantancewa na Orchard. Daga cikin wasu abubuwa, proof ɗin yana nuna cewa kowane Kimar kudi ta sirri na gaske da ake kashewa yana cikin bishiyar commitments na Kimar kudi ta sirri. Hanyar Merkle da ke tabbatar da hakan shigarwar sirri ce ga proof ɗin kuma ba a taɓa wallafa ta ba. Kowane aiki a cikin tarin yana amfani da **anchor** iri ɗaya, wato tushen bishiyar commitments na Kimar kudi ta sirri ta Orchard daga wani tubalin bayanai na baya.

Kowane aiki yana saka waɗannan filaye a kan blockchain ([ZIP 225](https://zips.z.cash/zip-0225)):

| Fage | Girma | Aikinsa |
|---|---|---|
| Value commitment (`cv`) | bytes 32 | Yana ɗaure ƙimar Kimar kudi ta sirri da aka kashe da ragowar ƙimar bayan an ƙirƙiri sabuwar Kimar kudi ta sirri, don a iya daidaita tarin ba tare da bayyana adadin ba |
| Nullifier (`nf`) | bytes 32 | Yana nuna cewa an yi amfani da Kimar kudi ta sirri da aka kashe, ba tare da bayyana wace ce ba |
| Randomized verification key (`rk`) | bytes 32 | Maballin da ake amfani da shi wajen tantance tabbacin dijital na izinin kashewa na aikin |
| Note commitment (`cmx`) | bytes 32 | Commitment ga sabuwar Kimar kudi ta sirri, wadda ake ƙarawa cikin bishiyar commitments na Kimar kudi ta sirri |
| Ephemeral key | bytes 32 | Maballin jama'a na Pallas na amfani sau ɗaya, wanda ake amfani da shi don rufaffen bayanai na sabuwar Kimar kudi ta sirri |
| Note ciphertext (`encCiphertext`) | bytes 580 | Sabuwar Kimar kudi ta sirri da filin sakon sirrinta, an rufaffe bayanansu zuwa ga mai karɓa |
| Outgoing ciphertext (`outCiphertext`) | bytes 80 | Yana ba mai aikawa damar buɗe bayanan abin da ya aika daga baya, ta amfani da [maballin kallon fita](../zcash-tech/outgoing-view-keys) |

A wajen ayyukan, tarin yana da byte na alamomi da ke kunna ko kashe kashewa da fitarwa ga tarin gaba ɗaya, ƙimar net da ke shiga ko fita daga pool (`valueBalanceOrchard`), anchor, proof, tabbacin dijital ɗaya na izinin kashewa mai bytes 64 ga kowane aiki, da tabbacin dijital guda ɗaya da ke ɗaure commitments na ƙima da `valueBalanceOrchard`. Kowane aiki yana da bytes 820, kuma proof ɗin yana da bytes 2,720 tare da ƙarin bytes 2,272 ga kowane aiki. ZIP 225 da sashe na Action Descriptions a cikin takardar bayanin yarjejeniyar sun ba da cikakken tsari.

## Abin da ya canza daga Sapling

ZIP 224 ya bayyana cewa Orchard ya bi ƙirar Sapling sosai, tare da waɗannan bambance-bambancen:

| | Sapling | Orchard |
|---|---|---|
| Tsarin samar da proofs | Groth16, tare da ma'aunai daga taron mutane da yawa | Halo 2 tare da tsarin lissafi irin na PLONK, ba tare da taron kafa amintattun ma'aunai ba |
| Lanƙwasan lissafi | BLS12-381, tare da Jubjub a cikinsa | Pallas da Vesta, waɗanda suka samar da tsarin zagaye |
| Sassan mu'amalar kudi | Bayanan Spend da Output dabam-dabam | Ayyuka, kowanne kashewa ɗaya tare da fitarwa ɗaya |
| Proofs | Ɗaya ga kowane kashewa da ɗaya ga kowane fitarwa | Ɗaya ga kowane tarin |
| Hash na commitments na Kimar kudi ta sirri da bishiyar | Hash na Bowe–Hopwood Pedersen | Sinsemilla |
| Aikin alamar hana sake kudi | BLAKE2s | Poseidon, tare da maki a kan lanƙwasan lissafi |
| Tabbaci na dijital | RedJubjub | RedPallas |
| Masu bambance adireshi | Wasu kaɗan ne kawai ke samar da ingantaccen adireshin | Kowanne yana samar da ingantaccen adireshin |
| Tsarin adireshi | Adireshoshin `zs…` Sapling | Babu adireshi mai suna shi kaɗai; masu karɓar Orchard suna cikin adireshoshin haɗaka (`u1…`) |
| Samar da maballin ZIP 32 | Matakai masu ƙarfi da marasa ƙarfi | Matakai masu ƙarfi kawai |

Wasu daga cikin waɗannan suna buƙatar ƙarin bayani:

- **Pallas da Vesta.** Yawan maki a kan kowane lanƙwasa daidai yake da girman filin tushe na ɗayan lanƙwasan, wanda ke sa su zama zagaye. Pallas ita ce “lanƙwasar aikace-aikace” da maɓallan, Kimar kudi ta sirri da tabbacin dijital na Orchard ke amfani da ita. Vesta ita ce “lanƙwasar circuit” da ake lissafin proofs na Halo 2 a kanta. ZIP 224 tana amfani da rabin zagayen kawai. An bar cikakken zagayen, kamar tallafin proofs masu maimaituwa na Halo 2, don haɓakawa na gaba, kuma proofs na Orchard ba masu maimaituwa ba ne.
- **Sinsemilla.** Hash ne da aka tsara domin ya yi arha a cikin circuits na Halo 2. Orchard yana amfani da shi ga commitments na Kimar kudi ta sirri, maballin kallon shigowa da bishiyar commitments na Kimar kudi ta sirri.
- **Hash ɗin rukuni marar gazawa.** Sapling ya samar da maki na adireshi daga hash da zai iya gazawa, shi ya sa wasu masu bambance adireshi kawai suke aiki. Orchard yana hash zuwa lanƙwasan ta amfani da hanyar “simplified SWU”, wadda koyaushe ke nasara, don haka kowane mai bambance adireshi yana samar da ingantaccen adireshi.

## Maɓallai da adireshoshin karɓar kuɗi

Bishiyar maɓallan Orchard tana kama sosai da ta Sapling, tare da sauƙaƙe-sauƙaƙen da aka lissafa a cikin ZIP 224 da bayanan ƙira na [Orchard kan maɓallai](https://zcash.github.io/orchard/design/keys.html):

- Maballin kashe kuɗi yana samar da **maballin izinin kashe kuɗi** (don sanya hannu), **maballin samar da alamar hana sake kudi** (`nk`) da kuma bazuwar da ake kira `rivk`. **Cikakken maballin kallo** ya ƙunshi maballin tantance kashe kuɗi `ak`, `nk` da `rivk`.
- **Maballin kallon shigowa** commitment ne na Sinsemilla ga `ak` da `nk`, kuma ana samar da **maballin kallon fita** daga cikakken maballin kallo, maimakon ya kasance a gefensa.
- Ƙarin sirrin alamar hana sake kudi na Sapling, `nsk`, ya ɓace. An saka shi a matsayin madadin idan aka taɓa karya tsarin tabbacin dijital, amma masu ƙirar sun lura cewa dole ne a gina proofs na Sapling a kan na'urar da ke ƙirƙirar mu'amalar kudi, ba a wata ƙaramar na'ura kamar wallet na na'urar ajiya ba. Saboda haka, a aikace ana kiyaye `nsk` kusan yadda ake kiyaye cikakken maballin kallo.
- Kowane mai bambance adireshi yana samar da ingantaccen adireshi, don haka asusu ɗaya zai iya bayar da adireshoshin karɓar kuɗi [masu bambance-bambance](../zcash-tech/detecting-shielded-payments) da ba za a iya danganta su da juna ba, gwargwadon yadda yake so.

ZIP 224 bai ayyana tsarin rubuta Bech32 don adireshin Orchard guda, maballin kallon shigowa ko cikakken maballin kallo ba. Suna bayyana ne kawai cikin tsarin rubuta haɗaka na ZIP 316, inda nau'in mai karɓar Orchard yake da lambar nau'i `0x03`. Maɓallan kashe kuɗi na Orchard su ne keɓantattu, domin suna da nasu tsarin rubuta Bech32m. Don ganin yadda sassan adireshin haɗaka suke haɗuwa, duba [Kallon adireshoshin Zcash](../guides/visualizing-zcash-addresses).

[ZIP 32](https://zips.z.cash/zip-0032) yana samar da maɓallan Orchard daga iri ta amfani da matakai masu ƙarfi kawai, tare da hanyar `m_Orchard / 32' / coin_type' / account'`. Nau'in kuɗin shi ne wanda aka yi rajista a SLIP 44, wato 133 ga Zcash; kowace testnet tana amfani da 1. ZIP 32 ya kuma ayyana maɓallin ciki ga kowane asusu, don a tura canjin kuɗi zuwa adireshin da wallet ba ya bayarwa.

## Kimar kudi ta sirri, alamun hana sake kudi da bishiyar commitment

Kimar kudi ta sirri ta Orchard tana adana adireshin mai karɓa, ƙimar, wata ƙima da ake kira rho, bazuwar wasu bayanai da kuma bazuwar commitment ɗinta. Kamar Kimar kudi ta sirri na Sapling bayan [ZIP 212](https://zips.z.cash/zip-0212), ana samar da bazuwar daga iri na bazuwar.

Ana saita rho zuwa alamar hana sake kudi ta Kimar kudi ta sirri da aka kashe a cikin wannan aikin. Alamun hana sake kudi ba sa maimaituwa, don haka kowace sabuwar Kimar kudi ta sirri tana samun rho na musamman. Wannan yana aiki ne domin kowace fitarwa tana cikin aiki ɗaya tare da kashewa, ko da wannan kashewar ta bogi ce. Bayanan ƙira na [Orchard kan alamun hana sake kudi](https://zcash.github.io/orchard/design/nullifiers.html) sun lissafa juriya ga hare-haren da ke sa a karɓi Kimar kudi ta sirri da ba za a iya kashewa ba, cikin abubuwan da ƙirar ke nufin cimmawa.

Ana ƙididdige alamar hana sake kudi daga `nk`, rho, bazuwar Kimar kudi ta sirri da commitment ɗinta, ta amfani da hash ɗin Poseidon da tsayayyen maki na lanƙwasan lissafi. Ba tare da `nk` ba, babu wanda zai iya danganta alamar hana sake kudi da Kimar kudi ta sirri da take kashewa. Tun da `nk` yana cikin cikakken maballin kallo amma ba cikin maballin kallon shigowa ba, maballin kallon shigowa zai iya ganin biyan kuɗi yana shigowa amma ba zai iya sanin lokacin da aka kashe su ba.

Orchard yana riƙe da tsarin bishiyar Sapling: bishiyar commitments ta duniya guda ɗaya mai zurfi tsayayye na 32, inda ake ƙara commitments bisa tsarin tubalan bayanai. Anchor mai inganci shi ne tushen bishiyar a ƙarshen wani tubalin bayanai. Bambancin shi ne ana yin hash na bishiyar da Sinsemilla ([Orchard bayanan ƙira kan bishiyar commitment](https://zcash.github.io/orchard/design/commitment-tree.html)).

## Tsarin daidaita kudin shiga da fita a gefen pool

Kima tana shiga ko fita daga pool ɗin Orchard ne ta filin `valueBalanceOrchard` kawai. Tare da dokar yarjejeniyar nodes cewa ma'aunin kowane pool ba zai iya zama ƙasa da sifili ba ([ZIP 209](https://zips.z.cash/zip-0209)), wannan yana samar da tsarin daidaita kudin shiga da fita. ZIP 224 ya bayyana tasirin hakan: idan aka sami matsalar ƙirƙirar kuɗin bogi a Orchard, za ta tsaya ne a cikin pool ɗin Orchard, kuma matsalar ƙirƙirar kuɗin bogi a tsohon pool ba za ta iya ƙara yawan Orchard ba. Abin da ake biya shi ne cewa aika kima daga Orchard zuwa duk abin da ba Orchard ba yana nuna adadin a kan blockchain, kuma ZIP 224 ya buƙaci wallet su bayyana hakan ga masu amfani da su. Duba [Tsarin daidaita kudin shiga da fita](../zcash-tech/the-turnstile) don yadda ake duba ma'aunan pool.

## Orchard a yau

An gyara da'irar Orchard ta hannun [NU6.2](../zcash-tech/nu6-2) a watan Yuni 2026 ([ZIP 257](https://zips.z.cash/zip-0257)). A NU6.3, tubalin bayanai na 3,428,143 a ranar 28 ga Yuli, 2026, pool ɗin Orchard ya koma amfani don kashe kuɗi kawai ([ZIP 258](https://zips.z.cash/zip-0258), [ZIP 2006](https://zips.z.cash/zip-2006)):

- Babu mu'amalar kudi da za ta iya ƙara ma'aunin pool ɗin Orchard.
- Kowane aiki a pool ɗin Orchard dole ne ya aika abin da ya fitar zuwa ga mai karɓa ɗaya da Kimar kudi ta sirri da aka kashe. Za ku iya matsar ko daidaita kuɗin kanku, amma ba za ku iya biyan wani a cikin pool ɗin ba.
- Mu'amalolin kudi na Coinbase ba za su iya ƙunsar ayyukan pool ɗin Orchard ba.

Pool ɗin [Ironwood](../zcash-tech/ironwood) yana amfani da tsarin Orchard tare da da'irar da aka gyara, mu'amalolin kudi na sigar 6 da Kimar kudi ta sirri da za a iya dawo da ita ta amfani da ƙididdigar ƙwayoyin halitta ([ZIP 2005](https://zips.z.cash/zip-2005)). Adireshoshin gama gari suna ci gaba da aiki: mai karɓa na tsarin Orchard ne, ba na wani pool ba, kuma viewing key mai shigowa ɗaya yana gano Kimar kudi ta sirri a dukkan pool biyun. Wallet da ke goyon bayan NU6.3 yana aika duk wani biyan kudi ga mai karɓar Orchard zuwa pool ɗin Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).

Babu wata hujja ta jama'a da ke nuna cewa an yi amfani da kuskuren da'irar wajen ƙirƙirar ZEC, amma ba za a iya tabbatar da hakan daga cikin pool ɗin Orchard ba. Wannan shi ne dalilin da ya sa ƙimar Orchard yanzu ke fita ta [tsarin daidaita kudin shiga da fita](../zcash-tech/the-turnstile), inda ake ƙirga jimillarta.

## Abubuwan da Orchard ba ya yi

- **Maimaita lissafi.** Halo 2 da tsarin Pallas/Vesta suna tallafa wa proofs masu maimaita lissafi, amma Orchard ba ya amfani da su. ZIP 224 ta bar batun maimaita lissafi da gangan zuwa gaba, maimakon tura cikakken tsarin ƙara ƙarfin sarrafa mu'amaloli a wani haɓakawa guda.
- **Sauran kadarori.** [Zcash Rukunin ZEC masu kariya ta sirri](../zcash-tech/zcash-shielded-assets) an fayyace su a matsayin OrchardZSA, ƙarin fasali ga yarjejeniyar Orchard ([ZIP 226](https://zips.z.cash/zip-0226) da ZIP 227), waɗanda notes ɗinsu ke adana tushen kadara. ZIP ɗin biyu har yanzu daftarin farko ne, kuma notes na yau da kullum na Orchard suna ɗauke da ZEC kawai.
- **Boye canja wurin kuɗi tsakanin pools.** Matsar da ƙima daga Orchard zuwa Ironwood, Sapling ko adireshin bayyane ga jama'a yana nuna adadin kuɗin, kamar yadda aka bayyana a sama.

## Kurakurai da Aka Saba Yi

- **"Orchard ya ɓace."** Pool ɗin Orchard yana amfani don kashe kuɗi kawai, amma tsarin Orchard yana ci gaba da aiki a pool ɗin Ironwood.
- **"Kowane aiki yana da nasa proof."** Proof ɗaya na Halo 2 ya ƙunshi dukan tarin ayyukan.
- **"Ayyuka huɗu na nufin biyan kudi huɗu."** Ana cike tarin ayyuka da kashe-kuɗi da abubuwan fitarwa na bogi, don haka adadin ba ya nuna yawan ainihin abubuwan.
- **"Orchard yana da nasa tsarin adireshi."** Ba haka ba ne. Masu karɓar Orchard suna bayyana ne kawai a cikin adireshoshin gama gari.
- **"Rashin taron kafa amintattun ma'aunai yana nufin babu kurakurai."** Halo 2 yana kawar da bukatar bikin kafa tsarin, amma ingancin proof yana dogara ne kawai da ingancin da'irar da ke bayansa. Raunin tsaro na 2026 yana cikin aiwatar da da'irar Orchard.
- **"Biyan kudi zuwa tsohon adireshina na gama gari yana saka kuɗi a cikin pool ɗin da aka rufe."** Wallet na yanzu yana aika biyan kudi ga mai karɓar Orchard zuwa pool ɗin Ironwood.

## Ƙamus

| Kalma | Ma'anarta a sauƙaƙe |
|---|---|
| Action | Kashe kuɗi guda da abin fitarwa guda da ake sarrafawa a matsayin raka'a ɗaya; kowane ɓangare na iya zama na bogi |
| Bundle | Dukan ayyukan Orchard a cikin mu'amalar kudi, tare da proof ɗaya da tabbacin dijital ɗaya mai ɗaurewa |
| Dummy note | Kimar kudi ta sirri mai ƙimar sifili da ke cike rabin aiki domin a ɓoye ainihin tsarin mu'amalar kudi |
| Nullifier | Alama ta musamman da ake wallafawa lokacin kashe Kimar kudi ta sirri, don kada a sake kashe Kimar kudi ta sirri ɗaya sau biyu |
| Anchor | Tushen itacen commitment na Kimar kudi ta sirri da proof na tarin ayyuka ke magana a kai |
| Pallas and Vesta | Ma'auratan lanƙwasa da ke bayan Orchard: Pallas don maballai da Kimar kudi ta sirri, Vesta don proofs |
| Sinsemilla | Aikin hash mai sauƙin lissafawa a cikin da'irorin Halo 2 |
| Spend-only | Pool da kuɗi za su iya fita daga ciki, amma ba za su iya shiga ba |

## Tambayoyin da Aka Saba Yi

Shin mutane har yanzu za su iya biyan adireshina na gama gari? I. Masu karɓa na tsarin Orchard ne, don haka wallet da ke goyon bayan NU6.3 yana aika biyan kudi ga mai karɓar Orchard ɗinku zuwa pool ɗin Ironwood, kuma wallet ɗinku yana gano shi da viewing key mai shigowa ɗaya. Ku tabbatar wallet ɗinku ya kasance na zamani.

Shin sirrin kudi yana sauyawa idan kuɗi suka fita daga Orchard? Duk wani motsi daga Orchard yana nuna adadinsa a kan blockchain, ko da inda kuɗin suka tafi. Wannan adadin da jama'a za su iya gani ne tsarin daidaita kudin shiga da fita ke ƙirga. Wallet da ke bin [ZIP 318](https://zips.z.cash/zip-0318) suna raba canja wurin zuwa Kimar kudi ta sirri mai ƙayyadaddun ƙima, sannan su aika su ɗaya bayan ɗaya a cikin mu'amalolin kudi daban-daban a tsawon lokaci, wanda ke sa gano jimillar kuɗi ya yi wahala. Ana ɓoye mai aikawa da mai karɓa. Duba [Tsarin daidaita kudin shiga da fita](../zcash-tech/the-turnstile) da [Viewing Keys](../zcash-tech/viewing-keys).

Me ya sa Orchard ba ya buƙatar taron kafa amintattun ma'aunai? Groth16, wanda Sapling ke amfani da shi, yana buƙatar structured reference string: jerin ma'aunai da ke ɗauke da sirrin ɓoye a ciki, wanda dole ne a lalata a cikin wani biki. Halo 2 ba ya amfani da irin wannan, don haka babu wannan sirri.

Shin Orchard da Halo 2 abu ɗaya ne? A'a. Orchard shi ne tsarin kariya ta sirri: Kimar kudi ta sirri, maballai, adireshoshin karbar kudi da dokokin kashe kuɗinsu. Halo 2 shi ne tsarin samar da proofs da Orchard ke amfani da shi don nuna cewa mu'amalar kudi tana bin waɗannan dokoki.

Shin Orchard ya maye gurbin Sapling? Ba gaba ɗaya ba. Sapling wani pool ne na daban da har yanzu yake aiki kuma yake karɓar kuɗi. ZIP 224 ya buƙaci wallet su matsar da kuɗin masu amfani da su zuwa Orchard; tun daga NU6.3, wannan aiki yana hannun Ironwood.

## Gwada fahimtarku

Mai binciken block ya nuna mu'amalar kudi wadda tarin ayyukan Orchard ɗinta ke da ayyuka huɗu. Shin mai aikawa ya biya mutane huɗu?

<details>
<summary>Amsa</summary>

Ba lallai ba ne. Kowane aiki yana haɗa kashe-kuɗi wanda zai iya zama na bogi da abin fitarwa wanda zai iya zama na bogi, kuma wallet suna cike tarin ayyukan da Kimar kudi ta sirri na bogi. Ayyuka huɗu na iya zama biyan kudi guda da kuɗin saura, sauran kuma cike gurbi ne. Proof ɗaya na Halo 2 ya ƙunshi dukkan ayyuka huɗun, kuma adadi da masu karɓa suna ci gaba da kasancewa cikin rufaffen bayanai.
</details>

### Albarkatu

- [ZIP 224: Orchard Tsarin Kariyar Sirri](https://zips.z.cash/zip-0224)
- [ZIP 225: Tsarin Mu'amalar Kudi na Siga ta 5](https://zips.z.cash/zip-0225)
- [ZIP 316: Adireshoshin Gama-gari da Maballai Gama-gari na Viewing](https://zips.z.cash/zip-0316)
- [ZIP 32: Wallet Masu Ma'auni na Tsarin Bishiya Masu Kariyar Sirri](https://zips.z.cash/zip-0032)
- [ZIP 229: Tsarin Mu'amalar Kudi na Siga ta 6](https://zips.z.cash/zip-0229), wanda ke ayyana "tsarin Orchard", "pool ɗin Orchard" da "pool ɗin Ironwood"
- [ZIP 2006: Ƙuntata Canja Wuri zuwa Pool ɗin Orchard](https://zips.z.cash/zip-2006)
- [ZIP 326: Sakamakon NU6.3 ga Wallet](https://zips.z.cash/zip-0326)
- [Zcash Ƙayyadaddun Tsari](https://zips.z.cash/protocol/protocol.pdf)
- [Littafin Orchard (bayanan ƙira)](https://zcash.github.io/orchard/)
- [Littafin Halo 2](https://zcash.github.io/halo2/)

### Duba kuma

- [Rukunin ZEC masu kariya ta sirri](../using-zcash/shielded-pools)
- [NU5](../zcash-tech/nu5)
- [Halo](../zcash-tech/halo)
- [Sapling](../zcash-tech/sapling)
- [NU6.2](../zcash-tech/nu6-2)
- [Ironwood](../zcash-tech/ironwood)
- [Tsarin daidaita kudin shiga da fita](../zcash-tech/the-turnstile)
- [Viewing Keys](../zcash-tech/viewing-keys)
- [Nuna Adireshoshin Zcash](../guides/visualizing-zcash-addresses)

---

## Shafuka Masu Alaƙa

- [Sapling](./Sapling.md) — an yi koyi da tsarin kariyar sirri na Orchard daga gare shi
- [NU5](./NU5.md) — sabuntawar da ta kunna Orchard
- [Halo](./Halo.md) — tsarin samar da proofs da ke bayan proofs na Orchard
- [Ironwood](./Ironwood.md) — pool ɗin da yanzu ke tafiyar da tsarin Orchard
- [Gano Biyan Kuɗi Masu Kariyar Sirri](./Detecting_Shielded_Payments.md) — gwada warware rufaffen bayanai da adireshoshin da aka bambanta a aikace
