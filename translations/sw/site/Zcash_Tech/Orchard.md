<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Orchard.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Orchard

> Orchard ni itifaki ya malipo ya faragha ambayo NU5 ilianzisha kwenye block 1,687,104 (Mei 31, 2022 UTC). Bwawa la Orchard lilikuwa bwawa kuu la faragha la Zcash hadi NU6.3 (Ironwood) lilipolifanya liwe la matumizi ya pesa pekee mnamo Julai 28, 2026.

Utajifunza: jinsi muamala wa Orchard unavyoundwa, mabadiliko yake ikilinganishwa na Sapling, na kwa nini “Orchard” sasa ni jina la itifaki ambayo bado inatumika na bwawa ambalo fedha zinaweza tu kutoka.

Orchard ni itifaki ya tatu ya faragha ya Zcash, baada ya [Sprout](../zcash-tech/sprout) na [Sapling](../zcash-tech/sapling). Imefafanuliwa katika [ZIP 224](https://zips.z.cash/zip-0224) na kwa maelezo kamili katika [Zcash Maelezo ya Itifaki](https://zips.z.cash/protocol/protocol.pdf). Ilianza kutumika pamoja na [NU5](../zcash-tech/nu5), kwa wakati mmoja na umbizo la muamala la toleo la 5 ([ZIP 225](https://zips.z.cash/zip-0225)) na anwani za umoja ([ZIP 316](https://zips.z.cash/zip-0316)). ZIP 224 inamtaja Ying Tong Lai kama mwandishi wake wa awali, na Daira-Emma Hopwood, Jack Grigg, Sean Bowe na Kris Nuttycombe kama wasimamizi wake. Utekelezaji wa marejeo ni crate ya [`orchard`](https://github.com/zcash/orchard) Rust, na mathibitisho yake hutengenezwa kwa kutumia [Halo](../zcash-tech/halo) 2.

Kwa nini hili ni muhimu. ZIP 224 inatoa sababu mbili zilizofanya Zcash ihitaji itifaki mpya ya faragha. Mathibitisho ya Sprout na Sapling hutegemea vigezo kutoka kwenye hafla za usanidi unaoaminika, na mtu yeyote aliyejua siri iliyotumika kuunda vigezo hivyo angeweza kutengeneza mathibitisho bandia na ZEC ghushi. Itifaki zote mbili pia haziendani na njia bora zinazojulikana za kuunda mathibitisho rejeshi, ambazo Zcash ilizitaka kwa ajili ya kupanua uwezo baadaye. Orchard inashughulikia yote mawili: Halo 2 haihitaji usanidi unaoaminika, na mikunjo ya Orchard ilichaguliwa ili kuruhusu urudishaji katika maboresho yajayo. Zaidi ya hayo, muamala wa Orchard hufichua maelezo machache zaidi kuhusu muundo wake kuliko muamala wa Sapling. Bwawa la Orchard halipokei tena amana mpya, lakini itifaki inaendelea kutumika: bwawa la [Ironwood](../zcash-tech/ironwood) huiendesha kwa kutumia sakiti iliyosahihishwa.

## Kwa ufupi

- Orchard ilianza kutumika pamoja na NU5 kwenye block 1,687,104 (Mei 31, 2022 UTC). ZIP 224 inaorodhesha mabadiliko yake ikilinganishwa na Sapling.
- Muamala wa Orchard una mkusanyiko wa **vitendo**. Kila kitendo hutumia dokezo moja na kuunda dokezo moja, na upande wowote unaweza kuwa wa kubuniwa na kuwa na thamani sifuri. Thibitisho moja la Halo 2 hushughulikia mkusanyiko mzima.
- Unachukua nafasi ya mathibitisho ya Groth16 na mikunjo ya BLS12-381/Jubjub ya Sapling kwa kutumia Halo 2 na mzunguko wa mikunjo ya Pallas/Vesta, kwa hiyo hakuna usanidi unaoaminika.
- Hakuna anwani ya Orchard ya pekee. Vipokezi vya Orchard vimo ndani ya anwani za umoja (`u1…`).
- Tangu NU6.3 (Julai 28, 2026), bwawa la Orchard ni la matumizi ya pesa pekee. Itifaki ya Orchard inaendelea kutumika katika bwawa la Ironwood, na pochi ya sasa inayolipa kipokezi cha Orchard hutuma fedha kwenye Ironwood.

## Mfano wa kuona

Muamala wa Sapling ni kama ofisi ya posta yenye kaunta mbili, moja ya vifurushi vinavyotoka na nyingine ya vinavyoingia. Hakuna anayeweza kutazama ndani ya vifurushi, lakini yeyote aliye kwenye foleni anaweza kuhesabu watu wangapi wametumia kila kaunta. Orchard hubadilisha kaunta hizo kwa safu ya vibanda vinavyofanana. Katika kila kibanda unakabidhi kifurushi kimoja kilichofungwa na kuchukua kingine, na baadhi ya vifurushi huwa vitupu kimakusudi. Ukiwa nje unaweza kuhesabu vibanda, lakini huwezi kujua ni vifurushi vingapi vilikuwa halisi.

## Itifaki na bwawa

Tangu NU6.3, ZIP hutumia jina hilo kurejelea vitu viwili tofauti ([ZIP 229](https://zips.z.cash/zip-0229)):

| Neno | Maana yake |
|---|---|
| Orchard protocol | Muundo wa kriptografia: mikunjo ya Pallas na Vesta, heshi ya Sinsemilla, sakiti ya Action, na jinsi madokezo, commitments za madokezo, nullifiers, funguo na usimbaji fiche wa madokezo vinavyofanya kazi |
| Orchard pool | Bwawa la thamani lililoundwa na NU5, lenye mti wake wa commitment za madokezo, anchors na salio la bwawa la thamani la mnyororo. Ni la matumizi ya pesa pekee tangu NU6.3 |
| Ironwood pool | Bwawa la pili la itifaki ya Orchard, lililoundwa na NU6.3, lenye mti na salio lake |

Ukurasa huu unahusu itifaki. Kwa maelezo kuhusu hali ya bwawa na uhamishaji kwenda Ironwood, tazama [Ironwood](../zcash-tech/ironwood) na [Mabwawa ya Faragha](../using-zcash/shielded-pools).

## Jinsi Orchard inavyofanya kazi

Miamala ya Orchard hujengwa kutokana na **maelezo ya vitendo**. Kila kitendo ni matumizi moja yaliyounganishwa na toleo moja: hutumia dokezo moja na kuunda jingine. Nusu yoyote inaweza kuwa ya kubuniwa, yaani dokezo lenye thamani sifuri linalojaza nafasi tu. Vitendo vyote kwenye muamala kwa pamoja huunda kifurushi chake cha Orchard.

Sapling hufanya kazi kwa njia tofauti. Ina maelezo tofauti ya Matumizi na Tokeo, kwa hiyo yeyote anaweza kuhesabu matumizi na matokeo katika muamala. [Orchard Madokezo ya Muundo](https://zcash.github.io/orchard/design/actions.html) yanaeleza mabadilishano hayo. Maelezo ya Sprout ya JoinSplits yalificha sehemu ya muundo wa muamala lakini yalikuwa makubwa. Mgawanyo wa Sapling ulifanya uundaji wa matokeo kuwa nafuu zaidi, lakini ulionyesha muundo, kwa hiyo kijenzi chake cha miamala huongeza vipengele vya kujaza ili kila muamala uwe na angalau matumizi moja na matokeo mawili. Vitendo hurejesha ufichaji wa muundo huku vikisawazisha thamani kwa kutumia commitments za thamani za mtindo wa Sapling. Pochi hujaza nusu zisizotumika kwa vipengele vya kubuniwa na inaweza kuongeza vitendo vizima vya kubuniwa, kwa hiyo idadi ya vitendo haifichui ni matumizi na matokeo mangapi halisi ambayo muamala una.

Kifurushi cha Orchard kina **thibitisho moja la Halo 2 linaloshughulikia kila kitendo kwenye kifurushi**, na nodes hulikagua kwa kutumia ufunguo wa uthibitishaji wa Orchard. Miongoni mwa mambo mengine, thibitisho huonyesha kwamba kila dokezo halisi linalotumika limo kwenye mti wa commitment za madokezo. Njia ya Merkle inayothibitisha hili ni ingizo la faragha la thibitisho na haichapishwi kamwe. Kila kitendo kwenye kifurushi hutumia **anchor** moja, yaani mzizi wa mti wa commitment za madokezo ya Orchard kutoka kwenye block ya awali.

Kila kitendo huweka sehemu hizi on-chain ([ZIP 225](https://zips.z.cash/zip-0225)):

| Sehemu | Ukubwa | Kazi yake |
|---|---|---|
| Value commitment (`cv`) | baiti 32 | Huunganisha thamani ya dokezo lililotumika na thamani ya dokezo jipya, ili kifurushi kiweze kusawazishwa bila kuonyesha kiasi |
| Nullifier (`nf`) | baiti 32 | Huashiria kuwa dokezo lililotumika limetumika, bila kuonyesha lilikuwa dokezo gani |
| Randomized verification key (`rk`) | baiti 32 | Ufunguo ambao hutumika kukagua sahihi ya idhini ya matumizi ya kitendo |
| Note commitment (`cmx`) | baiti 32 | Commitment ya dokezo jipya, inayoongezwa kwenye mti wa commitment za madokezo |
| Ephemeral key | baiti 32 | Ufunguo wa umma wa Pallas wa matumizi ya mara moja unaotumika kusimba dokezo jipya kwa njia fiche |
| Note ciphertext (`encCiphertext`) | baiti 580 | Dokezo jipya na sehemu yake ya ujumbe, vilivyosimbwa kwa njia fiche kwa ajili ya mpokeaji |
| Outgoing ciphertext (`outCiphertext`) | baiti 80 | Humwezesha mtumaji kusimbua baadaye alichotuma kwa kutumia [ufunguo wa kutazama unaotoka](../zcash-tech/outgoing-view-keys) wake |

Nje ya vitendo, kifurushi kina baiti ya bendera inayowasha au kuzima matumizi na matokeo kwa kifurushi kizima, thamani halisi inayoingia au kutoka kwenye bwawa (`valueBalanceOrchard`), anchor, thibitisho, sahihi moja ya idhini ya matumizi ya baiti 64 kwa kila kitendo, na sahihi moja ya kufunga inayounganisha commitments za thamani na `valueBalanceOrchard`. Kila kitendo kinachukua baiti 820, na thibitisho linachukua baiti 2,720 pamoja na baiti 2,272 kwa kila kitendo. ZIP 225 na sehemu ya Maelezo ya Vitendo katika maelezo ya itifaki zina muundo kamili.

## Mabadiliko kutoka Sapling

ZIP 224 inaeleza kwamba Orchard inafuata kwa karibu muundo wa Sapling, ikiwa na tofauti hizi:

| | Sapling | Orchard |
|---|---|---|
| Mfumo wa kuthibitisha | Groth16, yenye vigezo kutoka kwenye hafla ya wahusika wengi | Halo 2 yenye arithmetization ya PLONKish, bila usanidi unaoaminika |
| Mikunjo | BLS12-381, ikiwa na Jubjub iliyoingizwa ndani yake | Pallas na Vesta, zinazounda mzunguko |
| Sehemu za muamala | Maelezo tofauti ya Matumizi na Tokeo | Vitendo, kila kimoja kikiwa na matumizi moja pamoja na toleo moja |
| Mathibitisho | Thibitisho moja kwa kila matumizi na moja kwa kila toleo | Thibitisho moja kwa kila kifurushi |
| Heshi ya commitments za madokezo na mti | Heshi ya Pedersen ya Bowe–Hopwood | Sinsemilla |
| Kazi ya nullifier | BLAKE2s | Poseidon, pamoja na nukta ya mkunjo |
| Sahihi | RedJubjub | RedPallas |
| Vigeuzi vya anwani | Baadhi tu ya vigeuzi vya anwani hutoa anwani halali | Kila kigeuzi cha anwani hutoa anwani halali |
| Umbizo la anwani | Anwani za `zs…` Sapling | Hakuna mfuatano wa anwani wa pekee; vipokezi vya Orchard vimo ndani ya anwani za umoja (`u1…`) |
| Utoaji wa funguo wa ZIP 32 | Hatua ngumu na zisizo ngumu | Hatua ngumu pekee |

Baadhi ya mambo haya yanahitaji maelezo mafupi:

- **Pallas na Vesta.** Idadi ya nukta kwenye kila mkunjo ni sawa na ukubwa wa uga msingi wa mkunjo mwingine, na hilo ndilo linalofanya jozi hiyo kuwa mzunguko. Pallas ni “mkunjo wa programu” unaotumiwa na funguo, madokezo na sahihi za Orchard. Vesta ni “mkunjo wa sakiti” ambao juu yake mathibitisho ya Halo 2 hukokotolewa. ZIP 224 hutumia nusu moja tu ya mzunguko huo. Mzunguko mzima, kama vile uwezo wa Halo 2 wa kutumia mathibitisho rejeshi, uliwekwa kwa ajili ya maboresho yajayo, na mathibitisho ya Orchard si rejeshi.
- **Sinsemilla.** Ni heshi iliyoundwa ili iwe nafuu ndani ya sakiti za Halo 2. Orchard huitumia kwa commitments za madokezo, ufunguo wa kutazama unaoingia na mti wa commitment za madokezo.
- **Heshi ya kikundi isiyoshindwa.** Sapling ilitumia heshi inayoweza kushindwa kupata nukta za anwani, ndiyo maana ni baadhi tu ya vigeuzi vya anwani vilivyofanya kazi. Orchard hutumia mbinu ya “simplified SWU” kupata nukta kwenye mkunjo, ambayo hufaulu kila mara, kwa hiyo kila kigeuzi cha anwani hutoa anwani halali.

## Funguo na anwani

Mti wa funguo wa Orchard unafanana sana na wa Sapling, ukiwa na urahisishaji ulioorodheshwa katika ZIP 224 na [Orchard Madokezo ya Muundo kuhusu Funguo](https://zcash.github.io/orchard/design/keys.html):

- Ufunguo wa kutumia pesa hutoa **ufunguo wa kuidhinisha matumizi** (kwa ajili ya kutia sahihi), **ufunguo wa kutoa nullifier** (`nk`) na kibadilishaji nasibu kinachoitwa `rivk`. **Ufunguo kamili wa kutazama** unajumuisha ufunguo wa kuthibitisha matumizi `ak`, `nk` na `rivk`.
- **Ufunguo wa kutazama unaoingia** ni commitment ya Sinsemilla ya `ak` na `nk`, na **ufunguo wa kutazama unaotoka** hutolewa kutoka kwenye ufunguo kamili wa kutazama badala ya kuwekwa kando yake.
- Siri ya ziada ya nullifier ya Sapling, `nsk`, imeondolewa. Ilikuwa kinga ya ziada iwapo mfumo wa sahihi ungekuwa umevunjwa, lakini wabunifu wanaeleza kuwa mathibitisho ya Sapling yalihitaji kujengwa kwenye kifaa kilekile kinachounda muamala, si kwenye kifaa kidogo kama hardware wallet, kwa hiyo kwa vitendo `nsk` ilihifadhiwa kwa usalama unaokaribiana na wa ufunguo kamili wa kutazama.
- Kila kigeuzi cha anwani hutoa anwani halali, kwa hiyo akaunti moja inaweza kutoa anwani nyingi kadiri inavyotaka za [anwani zilizobadilishwa](../zcash-tech/detecting-shielded-payments) zisizoweza kuhusishwa.

ZIP 224 haifafanui usimbaji wa Bech32 wa anwani moja ya Orchard, ufunguo wa kutazama unaoingia au ufunguo kamili wa kutazama. Huonekana tu ndani ya usimbaji wa umoja wa ZIP 316, ambamo kipokezi cha Orchard kina msimbo wa aina `0x03`. Funguo za kutumia pesa za Orchard ndizo pekee ambazo ni tofauti, nazo zina usimbaji wake wa Bech32m. Ili kuona jinsi sehemu za anwani ya umoja zinavyoungana, tazama [Kuonyesha Anwani za Zcash kwa Picha](../guides/visualizing-zcash-addresses).

[ZIP 32](https://zips.z.cash/zip-0032) hutoa funguo za Orchard kutoka kwenye mbegu kwa kutumia hatua ngumu pekee, kufuata njia ya `m_Orchard / 32' / coin_type' / account'`. Aina ya coin ni ile iliyosajiliwa katika SLIP 44, ambayo ni 133 kwa ajili ya Zcash; kila testnet hutumia 1. ZIP 32 pia hufafanua ufunguo wa ndani kwa kila akaunti, ili chenji iende kwenye anwani ambayo pochi haitoi kwa wengine.

## Madokezo, nullifiers na mti wa commitment

Dokezo la Orchard huhifadhi anwani ya mpokeaji, thamani, thamani inayoitwa rho, nasibu fulani na thamani ya nasibu ya commitment yake. Kama ilivyo kwa madokezo ya Sapling baada ya [ZIP 212](https://zips.z.cash/zip-0212), thamani ya nasibu hutolewa kutoka kwenye mbegu ya nasibu.

Rho huwekwa kuwa nullifier ya dokezo lililotumika katika kitendo hicho hicho. Nullifiers hazirudiiwi, kwa hiyo kila dokezo jipya hupata rho ya kipekee. Hili hufanya kazi kwa sababu kila toleo hushiriki kitendo chake na matumizi, hata matumizi hayo yanapokuwa ya kubuniwa. [Orchard Madokezo ya Muundo kuhusu Nullifiers](https://zcash.github.io/orchard/design/nullifiers.html) yanaorodhesha uwezo wa kustahimili mashambulizi yanayolenga kufanya madokezo yasiyoweza kutumika yakubalike miongoni mwa sifa zinazolengwa na muundo huu.

Nullifier hukokotolewa kutoka `nk`, rho, thamani ya nasibu ya dokezo na commitment yake, kwa kutumia heshi ya Poseidon na nukta ya mkunjo isiyobadilika. Bila `nk`, hakuna anayeweza kuhusisha nullifier na dokezo linalotumika. Kwa kuwa `nk` ni sehemu ya ufunguo kamili wa kutazama lakini si ya ufunguo wa kutazama unaoingia, ufunguo wa kutazama unaoingia unaweza kuona malipo yakipokelewa lakini hauwezi kujua yanapotumika.

Orchard hudumisha muundo wa mti wa Sapling: mti mmoja wa kimataifa wa commitment za madokezo wenye kina kisichobadilika cha 32, ambapo commitments huongezwa kwa mpangilio wa block. Anchor halali ni mzizi wa mti katika mpaka wa block. Tofauti ni kwamba mti huo hupewa heshi kwa kutumia Sinsemilla ([Orchard Madokezo ya Muundo kuhusu Mti wa Commitment](https://zcash.github.io/orchard/design/commitment-tree.html)).

## Turnstile kwenye ukingo wa bwawa

Thamani huingia au kutoka kwenye bwawa la Orchard kupitia uga wa `valueBalanceOrchard` pekee. Pamoja na kanuni ya makubaliano kwamba salio la bwawa lolote haliwezi kuwa hasi ([ZIP 209](https://zips.z.cash/zip-0209)), hii huunda turnstile. ZIP 224 inaeleza athari yake: hitilafu ya kutengeneza sarafu ghushi katika Orchard hubaki ndani ya bwawa la Orchard, na hitilafu ya kutengeneza sarafu ghushi katika bwawa la zamani haiwezi kuongeza kiasi cha Orchard. Gharama yake ni kwamba kutuma thamani kutoka Orchard kwenda popote ambapo si Orchard huonyesha kiasi hicho on-chain, na ZIP 224 inaagiza pochi ziwaeleze wazi watumiaji wake kuhusu hilo. Tazama [Turnstile](../zcash-tech/the-turnstile) ili kujua jinsi salio la mabwawa linavyokaguliwa.

## Orchard leo

Mzunguko wa Orchard ulirekebishwa na [NU6.2](../zcash-tech/nu6-2) mwezi Juni 2026 ([ZIP 257](https://zips.z.cash/zip-0257)). Katika NU6.3, kwenye block 3,428,143 ya tarehe 28 Julai 2026, bwawa la Orchard likawa la matumizi ya kutoa pesa pekee ([ZIP 258](https://zips.z.cash/zip-0258), [ZIP 2006](https://zips.z.cash/zip-2006)):

- Hakuna muamala unaoweza kuongeza salio la bwawa la Orchard.
- Kila kitendo cha bwawa la Orchard lazima kitume matokeo yake kwa mpokeaji yuleyule wa dokezo linalotumia. Unaweza kuhamisha au kusawazisha upya fedha zako mwenyewe, lakini huwezi kumlipa mtu mwingine yeyote ndani ya bwawa hilo.
- Miamala ya Coinbase haiwezi kuwa na vitendo vya bwawa la Orchard.

Bwawa la [Ironwood](../zcash-tech/ironwood) linatumia itifaki ya Orchard yenye mzunguko uliorekebishwa, miamala ya toleo la 6 na madokezo yanayoweza kurejeshwa kwa kompyuta za quantum ([ZIP 2005](https://zips.z.cash/zip-2005)). Anwani zilizounganishwa zinaendelea kufanya kazi: mpokeaji ni wa itifaki ya Orchard, si wa bwawa, na ufunguo uleule wa kuingia wa kutazama hupata madokezo katika mabwawa yote mawili. Pochi inayotumia NU6.3 hutuma malipo yoyote ya mpokeaji wa Orchard kwenye bwawa la Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).

Hakuna ushahidi wa umma kwamba hitilafu ya mzunguko ilitumiwa kutengeneza ZEC, lakini hilo haliwezi kuthibitishwa kutoka ndani ya bwawa la Orchard. Ndiyo sababu thamani ya Orchard sasa hutoka kupitia [turnstile](../zcash-tech/the-turnstile), ambako jumla yake huhesabiwa.

## Mambo ambayo Orchard haifanyi

- **Urudufishaji.** Halo 2 na mzunguko wa Pallas/Vesta huunga mkono mathibitisho ya urudufishaji, lakini Orchard haizitumii. ZIP 224 iliacha urudufishaji kwa baadaye kimakusudi, badala ya kusambaza muundo mzima wa kupanua uwezo katika maboresho moja.
- **Raslimali nyingine.** [Zcash Raslimali za Faragha](../zcash-tech/zcash-shielded-assets) zimeainishwa kama OrchardZSA, upanuzi wa itifaki ya Orchard ([ZIP 226](https://zips.z.cash/zip-0226) na ZIP 227) ambao madokezo yake pia huhifadhi msingi wa raslimali. ZIP zote mbili bado ni rasimu, na madokezo ya kawaida ya Orchard hubeba ZEC pekee.
- **Kuficha kuvuka kwa mabwawa.** Kuhamisha thamani kutoka Orchard kwenda Ironwood, Sapling au anwani ya uwazi huonyesha kiasi hicho, kama ilivyoelezwa hapo juu.

## Makosa ya Kawaida

- **“Orchard haipo tena.”** Bwawa la Orchard ni la matumizi ya kutoa pesa pekee, lakini itifaki ya Orchard inaendelea kufanya kazi katika bwawa la Ironwood.
- **“Kila kitendo kina thibitisho lake.”** Thibitisho moja la Halo 2 huthibitisha kifurushi kizima.
- **“Vitendo vinne humaanisha malipo manne.”** Vifurushi hujazwa vitendo bandia vya kutumia pesa na matokeo, kwa hiyo idadi hiyo haionyeshi ni vingapi vilivyo halisi.
- **“Orchard ina muundo wake wa anwani.”** Haina. Wapokeaji wa Orchard huonekana tu ndani ya anwani zilizounganishwa.
- **“Kutokuwepo kwa usanidi unaoaminika humaanisha hakuna hitilafu.”** Halo 2 huondoa sherehe ya usanidi, lakini uthabiti wa thibitisho hutegemea mzunguko ulio nyuma yake. Athari ya kiusalama ya mwaka 2026 ilikuwa kwenye utekelezaji wa mzunguko wa Orchard.
- **“Kulipa anwani yangu ya zamani iliyounganishwa huweka fedha kwenye bwawa lililofungwa.”** Pochi ya sasa hutuma malipo ya mpokeaji wa Orchard kwenye bwawa la Ironwood.

## Kamusi ya istilahi

| Istilahi | Maana kwa lugha rahisi |
|---|---|
| Action | Kitendo kimoja cha kutumia pesa na matokeo moja kinachoshughulikiwa kama kipengele kimoja; upande wowote unaweza kuwa bandia |
| Bundle | Vitendo vyote vya Orchard katika muamala, pamoja na thibitisho moja na sahihi moja ya kufunga |
| Dummy note | Dokezo lisilo na thamani linalojaza nusu ya kitendo ili umbo halisi la muamala libaki limefichwa |
| Nullifier | Lebo ya kipekee inayochapishwa dokezo linapotumiwa, ili dokezo hilo hilo lisitumike mara mbili |
| Anchor | Mzizi wa mti wa commitment ya madokezo unaorejelewa na thibitisho la kifurushi |
| Pallas and Vesta | Jozi ya mikunjo iliyo nyuma ya Orchard: Pallas kwa funguo na madokezo, Vesta kwa mathibitisho |
| Sinsemilla | Kazi ya hash ambayo ni rahisi kukokotoa ndani ya mizunguko ya Halo 2 |
| Spend-only | Bwawa ambalo fedha zinaweza kutoka lakini haziwezi kuingia |

## Maswali Yanayoulizwa Mara kwa Mara

Je, watu bado wanaweza kulipa anwani yangu iliyounganishwa? Ndiyo. Wapokeaji ni wa itifaki ya Orchard, kwa hiyo pochi inayotumia NU6.3 hutuma malipo ya mpokeaji wako wa Orchard kwenye bwawa la Ironwood, na pochi yako huyapata kwa kutumia ufunguo uleule wa kuingia wa kutazama. Hakikisha pochi yako imesasishwa.

Je, faragha huathirika fedha zinapotoka Orchard? Kila uhamisho kutoka Orchard huonyesha kiasi chake on-chain, fedha ziende popote. Kiasi hicho cha umma ndicho kinachohesabiwa na turnstile. Pochi zinazofuata [ZIP 318](https://zips.z.cash/zip-0318) hugawanya uhamishaji wa fedha kuwa madokezo ya thamani zisizobadilika na kuyatuma moja baada ya jingine kwa miamala tofauti kwa muda, jambo linalofanya iwe vigumu zaidi kutambua salio lote. Mtumaji na mpokeaji hubaki wamefichwa. Tazama [Turnstile](../zcash-tech/the-turnstile) na [Funguo za Kutazama](../zcash-tech/viewing-keys).

Kwa nini Orchard haihitaji usanidi unaoaminika? Groth16, ambayo Sapling hutumia, inahitaji mfuatano wa marejeleo uliopangwa: seti ya vigezo yenye siri iliyofichwa ndani yake, ambayo lazima iharibiwe katika sherehe ya usanidi. Halo 2 haitumii mfuatano huo, kwa hiyo hakuna siri ya aina hiyo.

Je, Orchard ni sawa na Halo 2? Hapana. Orchard ni itifaki ya faragha: madokezo, funguo, anwani na kanuni za kuyatumia. Halo 2 ni mfumo wa kutoa mathibitisho ambao Orchard hutumia kuonyesha kwamba muamala unafuata kanuni hizo.

Je, Orchard ilichukua nafasi ya Sapling? Si kabisa. Sapling ni bwawa tofauti ambalo bado linafanya kazi na bado linapokea fedha. ZIP 224 iliagiza pochi zihamishe fedha za watumiaji wake kwenda Orchard; tangu NU6.3, jukumu hilo ni la Ironwood.

## Jipime

Kichunguzi cha block kinaonyesha muamala ambao kifurushi cha Orchard kina vitendo vinne. Je, mtumaji aliwalipa watu wanne?

<details>
<summary>Jibu</summary>

Si lazima. Kila kitendo huunganisha kitendo kimoja cha kutumia pesa ambacho huenda ni bandia na tokeo moja ambalo huenda ni bandia, na pochi hujaza vifurushi kwa madokezo bandia. Vitendo vinne vinaweza kuwa malipo moja pamoja na chenji, huku vingine vikijaza nafasi. Thibitisho moja la Halo 2 huthibitisha vitendo vyote vinne, na kiasi pamoja na wapokeaji hubaki vimesimbwa.
</details>

### Rasilimali

- [ZIP 224: Orchard Itifaki ya Faragha](https://zips.z.cash/zip-0224)
- [ZIP 225: Muundo wa Muamala wa Toleo la 5](https://zips.z.cash/zip-0225)
- [ZIP 316: Anwani Zilizounganishwa na Funguo Zilizounganishwa za Kutazama](https://zips.z.cash/zip-0316)
- [ZIP 32: Pochi za Hierarkia za Deterministi zenye Faragha](https://zips.z.cash/zip-0032)
- [ZIP 229: Muundo wa Muamala wa Toleo la 6](https://zips.z.cash/zip-0229), unaofafanua “itifaki ya Orchard”, “bwawa la Orchard” na “bwawa la Ironwood”
- [ZIP 2006: Kuzuia Uhamisho Kuingia kwenye Bwawa la Orchard](https://zips.z.cash/zip-2006)
- [ZIP 326: Matokeo ya NU6.3 kwa Pochi](https://zips.z.cash/zip-0326)
- [Zcash Vipimo vya Itifaki](https://zips.z.cash/protocol/protocol.pdf)
- [Kitabu cha Orchard (maelezo ya usanifu)](https://zcash.github.io/orchard/)
- [Kitabu cha Halo 2](https://zcash.github.io/halo2/)

### Tazama pia

- [Mabwawa ya Faragha](../using-zcash/shielded-pools)
- [NU5](../zcash-tech/nu5)
- [Halo](../zcash-tech/halo)
- [Sapling](../zcash-tech/sapling)
- [NU6.2](../zcash-tech/nu6-2)
- [Ironwood](../zcash-tech/ironwood)
- [Turnstile](../zcash-tech/the-turnstile)
- [Viewing Keys](../zcash-tech/viewing-keys)
- [Kutazama Anwani za Zcash](../guides/visualizing-zcash-addresses)

---

## Kurasa Zinazohusiana

- [Sapling](./Sapling.md) — ambayo itifaki ya faragha ya Orchard iliigwa kwa mfano wake
- [NU5](./NU5.md) — maboresho yaliyoamilisha Orchard
- [Halo](./Halo.md) — mfumo wa kutoa mathibitisho ulio nyuma ya mathibitisho ya Orchard
- [Ironwood](./Ironwood.md) — bwawa ambalo sasa linaendesha itifaki ya Orchard
- [Kutambua Malipo Yenye Faragha](./Detecting_Shielded_Payments.md) — usimbuaji wa majaribio na anwani zilizotofautishwa katika matumizi halisi
