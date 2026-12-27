<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Shielded_Coinholder_Voting.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri ukurasa"/>
</a>

# Upigaji Kura wa Wamiliki wa Sarafu kwa Faragha

> Mnamo Agosti 2026, Zcash iliendesha kura ya maoni ya wamiliki wa sarafu ambapo kura zilibaki zimesimbwa fiche na jumla ya mwisho pekee ndiyo iliyofichuliwa, kwa kutumia itifaki ya upigaji kura wa faragha iliyoundwa na Valar Group.

Utajifunza jinsi kura inavyoweza kupewa uzito kulingana na kiasi cha ZEC unachomiliki, ikabaki ya faragha, na bado ihesabiwe kwa usahihi, bila mtu yeyote kujua ulivyopiga kura au kiasi unachomiliki.

Upigaji kura wa wamiliki wa sarafu kwa faragha huwawezesha wamiliki wa Zcash kupiga kura kuhusu masuala ya mfumo ikolojia kwa kutumia ZEC zao za faragha. Hakuna anayejua mtu yeyote alipiga kura gani au anamiliki kiasi gani cha ZEC, ilhali mtu yeyote anaweza kukagua na kuthibitisha kuwa jumla ni sahihi. Unaendeshwa kwenye mnyororo maalumu wa upigaji kura ulioundwa na Valar Group, tofauti na mtandao mkuu wa Zcash, kwa hivyo fedha zako halisi hazihamishwi kamwe. Ili kuelewa jinsi Zcash inavyofanya maamuzi kwa upana zaidi, tazama muhtasari wa [Zcash Ufadhili na Utawala](/zcash-community/zcash-governance). Ukurasa huu unahusu itifaki ya upigaji kura ya kriptografia pekee.

Je, wewe ni mgeni kwenye Zcash? Anza kwa kusoma [ZEC ni nini na Zcash](/start-here/what-is-zec-and-zcash), [Mabwawa ya Faragha](/using-zcash/shielded-pools), na [zk-SNARKs](/zcash-tech/zk-snarks), kisha urudi hapa.

![Shielded voting flow: a voter proves their Ironwood balance at a snapshot, casts an encrypted ballot split into shares, which are homomorphically tallied and then threshold-decrypted into totals only](/content-images/shielded-voting-flow.webp)

## Kwa Muhtasari

<FaqGlance items='[{"label":"What it is","text":"A private, stake-weighted poll of shielded ZEC holders"},{"label":"Weight","text":"One Ironwood ZEC at the snapshot block equals one vote"},{"label":"Built by","text":"Valar Group, on a separate voting chain"},{"label":"NU7 poll","text":"NU7 scope poll, results published in September 2026"}]' />

## Matokeo ya kura ya maoni ya NU7

Kura ya maoni ya NU7 ilifungwa mnamo Septemba 14, 2026. Kulingana na [CoinDesk](https://www.coindesk.com/tech/2026/09/16/zcash-holders-overwhelmingly-back-faster-transactions-and-bitcoin-style-halvings), takriban 2.4 milioni za ZEC zilishiriki, ambazo ni karibu theluthi mbili ya milioni 3.6 za ZEC zilizostahiki wakati wa snapshot. Idadi hiyo ni kubwa zaidi ya akidi ya ZEC 1,000,000.

| Swali | Matokeo |
|---|---|
| Muda wa block | 99.9% waliunga mkono kuupunguza kutoka sekunde 75 hadi 25 |
| Kupunguzwa kwa nusu | 98.9% walipiga kura ya kudumisha kupunguzwa kwa nusu kwa mtindo wa Bitcoin badala ya mkondo wa utoaji wa sarafu ulio laini zaidi |
| Utoaji upya wa ada (Utaratibu wa Uendelevu wa Mtandao) | 96.6% walipiga kura ya kuchelewesha utoaji upya wa ada zilizokusanywa hadi Februari 2031 |
| Muda wa NU7 | Takriban 99.3% walipiga kura ya kusambaza NU7 haraka iwezekanavyo, na kuondoa kipengele chochote ambacho hakitakuwa tayari kufikia tarehe ya mwisho ya Septemba 30 |
| Sprout | Wapiga kura waliunga mkono kuzima miamala ya Sprout (asilimia haikuripotiwa) |

[Decrypt](https://decrypt.co/378460/zcash-closes-on-1400-after-coinholders-vote-to-keep-bitcoin-style-halvings) inaripoti matokeo yaleyale na kubainisha kuwa kamati za ushauri zilikuwa zimependekeza kuanza utoaji upya wa ada mapema zaidi. NU7 ilianza kutumika mnamo Novemba 6, 2026 ikiwa na muda lengwa wa sekunde 25 kwa kila block na mgawanyo wa ada za miamala unaoelekeza sehemu ya ada kwenye akiba kuanzia takriban Februari 2031 ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)). Tazama [NU7](/start-here/network-upgrades) kuhusu uboreshaji wenyewe.

## Kwa nini upigaji kura wa faragha ni mgumu

Kura nzuri ya wamiliki wa sarafu inahitaji mambo manne kwa wakati mmoja, na njia zilizo wazi za kuyatimiza zinakinzana.

1. Pima kwa kiasi cha sarafu zinazomilikiwa, ili kumiliki ZEC nyingi zaidi kuwe na uzito mkubwa zaidi.
2. Faragha ya chaguo, ili mtu yeyote asijue ulivyopiga kura.
3. Faragha ya salio, ili mtu yeyote asijue unamiliki kiasi gani cha ZEC.
4. Hesabu sahihi inayoweza kukaguliwa na kuthibitishwa na mtu yeyote.

Ili kupima kwa kiasi cha sarafu zinazomilikiwa, inaonekana unahitaji salio la kila mtu. Ili kuhesabu kura, inaonekana unahitaji kuzifungua. Kufanya mojawapo ya mambo hayo kwa njia ya kijuujuu kunafichua hasa taarifa za faragha ambazo [bwawa la faragha](/using-zcash/shielded-pools) linalenga kulinda, na kura za awali za wamiliki wa sarafu zilifichua taarifa za salio kwa sababu hii. Upigaji kura wa faragha hutatua mgongano huo kwa kutumia vifaa vilevile vinavyowezesha malipo ya faragha: [mathibitisho ya maarifa sifuri](/zcash-tech/zk-snarks) [zero-knowledge proofs], nullifier, na usimbaji fiche.

## Wazo kuu: sanduku la kura linalojihesabu lenyewe

> Turnstile hukuwezesha kuhesabu kinachopita kwenye ghala la benki bila kuona kilicho ndani. Sanduku la kura la faragha hufanya jambo moja zaidi: hujumlisha kura zilizofungwa bila kuzifungua kamwe.

Wazia sanduku la kura lenye uwezo wa ajabu mara tatu. Linaweza kuongeza bahasha iliyofungwa kwenye jumla inayoendelea bila kuifungua. Baadaye, kikundi cha maafisa, ambapo hakuna hata mmoja anayeshikilia ufunguo peke yake, hufichua jumla ya mwisho pekee. Na kabla hujaweka bahasha ndani, unathibitisha kimyakimya kuwa ulimiliki ZEC wakati fulani maalumu uliopita na kwamba hujapiga kura tayari, bila kuonyesha sarafu zipi ni zako. Kila kitu kilicho hapa chini kinaeleza jinsi sanduku hilo linavyojengwa kwa uhalisia.

## Ustahiki na snapshot

Mzunguko wa upigaji kura huweka urefu wa snapshot, yaani block moja tu ya mtandao mkuu wa Zcash, na uzito wa kura yako ni salio lako linaloweza kutumika la faragha katika bwawa la [Ironwood](/zcash-tech/ironwood) kwenye block hiyo. Kanuni ni rahisi: Ironwood ZEC moja katika snapshot ni sawa na kura moja. Kwa kura ya maoni ya upeo wa NU7, snapshot ilikuwa block 3,459,350 ya mtandao mkuu, karibu saa 19:00 UTC mnamo Agosti 24, 2026, na upigaji kura uliendelea hadi saa 19:00 UTC mnamo Septemba 14, 2026. Fedha za faragha zinazoweza kutumika pekee ndizo zinazohesabiwa, kwa hivyo ZEC za uwazi hazishiriki.

1. Fedha zako hazihamishwi wala kufungwa kamwe. Ustahiki huamuliwa wakati wa snapshot, kwa hivyo unaweza kutumia au kuhamisha ZEC mara tu baada ya hapo bila kuathiri kura yako.
2. Hakuna hatua ya kujisajili. Urefu wa snapshot pekee ndio unaohitajika, jambo linalorahisisha mchakato na kuepusha kufichua ni nani anayekusudia kupiga kura.

## Kuthibitisha salio lako bila kulifichua

Unapopiga kura, pochi yako hutengeneza thibitisho la maarifa sifuri linalothibitisha kuwa wakati wa snapshot ulidhibiti ZEC fulani za faragha ambazo hazikutumika. Huthibitisha salio halali na kiasi chake kwa mfumo wa kuhesabu wa faragha, lakini halifichui madokezo yoyote wala halitengenezi muamala kwenye mtandao mkuu wa Zcash.

Thibitisho hilo hutengeneza salio la kura kwenye mnyororo wa upigaji kura, lililo sawa na salio lako wakati wa snapshot, na kumilikiwa na ufunguo mpya wa upigaji kura ambao pochi yako hutengeneza mahsusi kwa mzunguko huu. Kwa kuwa ufunguo huo ni mpya na hauhusiani na anwani zako za Zcash, hakuna kitu kwenye mnyororo wa upigaji kura kinachoweza kufuatiliwa hadi kwenye madokezo yako halisi. Utambulisho wako wa on-chain na kura yako haviwezi kuhusishwa kwa muundo wenyewe.

## Kuzuia upigaji kura mara mbili kwa faragha

Ili kuzuia mtu yeyote kupiga kura mara mbili kwa kutumia sarafu zilezile, mfumo lazima uthibitishe kuwa madokezo yanayotegemeza salio lako hayakuwa yametumika wakati wa snapshot. Kwenye mainnet, hili hufanywa kwa kufichua nullifier ya dokezo, yaani alama yake ya kipekee ya matumizi, ambayo full node hukagua ili kubaini kama imetumika tena. Lakini kufichua nullifier yako hapa kungeunganisha kura yako moja kwa moja na madokezo yako.

![Private double-vote prevention: instead of revealing a nullifier, the wallet uses Private Information Retrieval to fetch proof material while hiding which nullifier it asked about, then proves the note was unspent](/content-images/shielded-voting-pir.webp)

Kwa hiyo itifaki huthibitisha jambo la kinyume kwa faragha. Hutengeneza orodha ya kila nullifier iliyokwisha tumika kufikia wakati wa snapshot, na pochi yako huthibitisha kwa maarifa sifuri kwamba nullifier ya dokezo lako haipo kwenye orodha hiyo, ikionyesha kuwa dokezo halikutumika bila kufichua ni dokezo lipi.

Tatizo moja linabaki. Kupata sehemu inayohitajika ya orodha hiyo kutoka kwenye seva kungefichua nullifier yako kwa seva, na orodha nzima ni kubwa. [Upatikanaji wa Taarifa za Faragha](/zcash-tech/private-information-retrieval) (PIR) hutatua matatizo yote mawili: pochi yako hupata data inayohitaji pekee huku ikificha kwa njia ya kriptografia data iliyoombwa. Matokeo hukaguliwa dhidi ya muhtasari uliochapishwa wa orodha ya nullifier, kwa hivyo seva isiyo mwaminifu haiwezi kutengeneza jibu bandia.

## Kupiga kura iliyosimbwa fiche

Kwa kila swali, pochi yako hufanya mambo matatu.

1. Husimba kwa fiche uzito wa kura yako kwa ajili ya kamati ya kuhesabu kwa kutumia usimbaji fiche wa homomorphic, aina ya usimbaji fiche ambayo maandishi fiche yanaweza kujumlishwa bila kufumbuliwa. Hili ndilo linalowezesha sanduku kujumlisha kura ambazo haliwezi kuzisoma.
2. Hugawanya kura yako katika sehemu 16 tofauti, ili hata kamati inayoshirikiana kikamilifu iwe na ugumu wa kuunganisha upya na kubaini kiasi cha kura cha mtu mmoja.
3. Huwasilisha sehemu hizo kwa nyakati zilizochaguliwa kwa nasibu kupitia seva nyingi, ili mtazamaji asiweze kubaini kuwa sehemu hizo zinatoka kwa mpiga kura yuleyule kwa kuangalia muda zilipowasili.

Kila sehemu ina thibitisho lake la maarifa sifuri linalothibitisha kuwa ni sehemu halali ya kura halali, ili mtu yeyote asiweze kuongeza kura zisizoungwa mkono. Sehemu zilizothibitishwa hujumlishwa kwa njia ya homomorphic kwenye jumla fiche inayoendelea ya jibu ulilochagua.

## Kuhesabu bila kufungua kura yoyote

Hesabu hiyo hufanywa na mamlaka ya uchaguzi iliyosambazwa: angalau wathibitishaji 10 wa mnyororo wa upigaji kura, ambao hakuna hata mmoja wao anayeweza kufumbua chochote peke yake. Mwanzoni mwa mzunguko, wanaendesha kwa pamoja sherehe ya kutengeneza ufunguo, ambayo huzalisha ufunguo wa usimbaji fiche huku ufunguo wake unaolingana wa kufumbua ukigawanywa kati yao wote na usikusanywe mahali pamoja kamwe.

> Hakuna afisa hata mmoja anayeshikilia ufunguo. Sanduku hufunguka tu pale theluthi mbili yao wanapounganisha funguo zao, na hata wakati huo jumla pekee ndiyo inayofichuliwa.

Mzunguko unapofungwa, jumla fiche huwa tayari ipo kutokana na uongezaji wa homomorphic ulioelezwa hapo juu. Kila mthibitishaji huchapisha sehemu ya ufumbuaji pamoja na thibitisho kwamba aliifumbua kwa usahihi. Mara tu angalau theluthi mbili wanapochangia, sehemu zao huunganishwa na kutoa hesabu ya mwisho iliyo wazi kwa kila swali, na hakuna kitu kingine kinachofumbuliwa kamwe. Full node yoyote inaweza kisha kukagua thibitisho la pamoja la usahihi, ili umma uweze kuthibitisha hesabu bila kuwaamini wathibitishaji.

## Nani anayeendesha mfumo huu, na hawawezi kufanya nini

Muundo huu hutenganisha majukumu mawili ili kuzuia kikundi chochote kuwa na mamlaka makubwa kupita kiasi.

![Separation of powers: a coordinator multisig sets which questions appear but cannot see votes, while a validator set counts but cannot read individual ballots or forge a tally](/content-images/shielded-voting-roles.webp)

Multisig ya mratibu ni kikundi cha 2-kati-ya-5 chenye wawakilishi kutoka Project Tachyon, [Zcash Foundation](/zcash-organizations/zcash-foundation), ZODL, [Shielded Labs](/zcash-organizations/shielded-labs), na Valar Group. Huamua ni maswali yapi yataingizwa kwenye mnyororo na kuthibitisha ufunguo wa usimbaji fiche wa kila mzunguko, lakini haiwezi kuona, kubadilisha wala kuzuia kura za watu binafsi. Mtu yeyote asiyeridhishwa na maswali anaweza kuendesha mnyororo wake wa upigaji kura, kwa kuwa programu hiyo iko wazi na inapatikana bila ruhusa.

Wathibitishaji ni node 10 au zaidi zinazoshikilia ufunguo wa ufumbuaji uliogawanywa na kutekeleza ufumbuaji wa kizingiti. Hawawezi kufumbua kura za watu binafsi au kubuni hesabu ya uongo, kwa sababu kila ufumbuaji huambatana na thibitisho la umma la usahihi.

## Madhumuni ya akidi

Waandaaji huweka kizingiti cha ushiriki: matokeo ya kura ya maoni huchukuliwa kuwa yanawakilisha wamiliki wa sarafu ikiwa tu angalau ZEC 1,000,000 hushiriki katika angalau swali moja, huku walioamua kutopiga kura wakijumuishwa. Akidi haiamui swali lolote wala haitumiki kwa kila swali kivyake. Ni ukaguzi mmoja tu wa kura nzima ya maoni, kwa hivyo matokeo huchukuliwa kwa uzito pale tu ambapo kiasi kikubwa cha ZEC kinashiriki. Ushiriki ukiwa chini ya kiwango hicho, matokeo hayachukuliwi kuwa ishara yenye maana.

## Mambo ambayo itifaki hii hailindi dhidi yake

Kuelewa wazi mipaka ya mfumo ni sehemu ya kuelewa muundo wake.

1. Ni ishara, si uamuzi wa lazima. Kura ya maoni ya wamiliki wa sarafu hupima maoni kwa kuzingatia kiasi cha sarafu zinazomilikiwa na kuchangia katika mchakato wa kawaida wa Zcash wa [utawala](/zcash-community/zcash-governance) badala ya kuuchukua nafasi.
2. Kura hupimwa kwa kiasi cha sarafu, kwa hivyo ushawishi hutegemea kiasi kinachomilikiwa. Kupunguza vikwazo kunaweza kuongeza ushiriki lakini hakubadilishi mkusanyiko wa ZEC.
3. Ajenda huwekwa na multisig ya mratibu, ambayo huchagua maswali yatakayojumuishwa. Haiwezi kugusa kura, na mtu yeyote anaweza kuendesha mnyororo pinzani, lakini kuweka ajenda bado ni njia ya kuwa na ushawishi.
4. Kuhesabu kunahitaji wathibitishaji wawe mtandaoni. Kutayarisha hesabu kunahitaji angalau theluthi mbili yao washirikiane, kwa hivyo hitilafu kubwa ya huduma au kukataa kwa pamoja kunaweza kuchelewesha matokeo.
5. Faragha ya salio iwapo wote watashirikiana ni safu ya ziada ya ulinzi, si jambo lililothibitishwa kimantiki. Ikiwa kamati nzima ingeunganisha funguo kwa siri, kugawa kura katika sehemu na kuziwasilisha kwa nyakati tofauti ndiko kungekuwa kunalinda salio lako, na wabunifu wanakiri kuwa ulinzi huu ni dhaifu zaidi wanaposhirikiana. Uchambuzi wa hali ya juu wa trafiki ni hatari iliyobaki.
6. Mfumo huu una vipengele vingi zaidi kuliko muundo wa zamani. Seva za PIR, seva za uwasilishaji, ufunguo mpya wa upigaji kura na mathibitisho ya hatua nyingi, kila kimoja kinaweza kuwa na hitilafu au mipangilio isiyo sahihi. Mfumo huu ni programu huria na sehemu zake zimekaguliwa kwa kujitegemea, jambo linalosimamia hatari hiyo badala ya kuiondoa.

Mambo ambayo mfumo hulinda kwa nguvu na yanayoweza kuthibitishwa ni yale mawili muhimu zaidi: kura yako haiwezi kuhusishwa na utambulisho wako, na jumla ya mwisho pekee ndiyo inayofichuliwa.

## Kamusi ya Istilahi

| Istilahi | Maana kwa lugha rahisi |
|---|---|
| Mnyororo wa upigaji kura | blockchain tofauti, iliyoundwa na Valar Group, inayoendesha upigaji kura; madokezo yako ya Zcash hayahamishwi kamwe hadi humo |
| Urefu wa snapshot | Block ya mainnet ambayo salio lake huamua uzito wa kura (block 3,459,350 kwa kura ya maoni ya NU7) |
| Nullifier | Alama ya kipekee ya matumizi ya dokezo; kuifichua kungeunganisha kura na dokezo, kwa hivyo upigaji kura huthibitisha badala yake kuwa nullifier haimo kwenye orodha |
| Upatikanaji wa Taarifa za Faragha (PIR) | Kupata data kutoka kwenye seva huku ukificha data uliyoomba |
| Usimbaji fiche wa homomorphic | Usimbaji fiche ambao maandishi yake fiche yanaweza kujumlishwa bila kufumbuliwa |
| Multisig ya mratibu | Kikundi cha 2-kati-ya-5 kinachoidhinisha maswali na ufunguo wa mzunguko, lakini hakiwezi kuona au kubadilisha kura |
| Mamlaka ya uchaguzi | Wathibitishaji 10 au zaidi wanaoshikilia kwa pamoja ufunguo wa ufumbuaji uliogawanywa na kufichua hesabu ya mwisho pekee |
| Ufumbuaji wa kizingiti | Kupata matokeo pale tu ambapo idadi ya kutosha ya wenye sehemu za ufunguo, hapa theluthi mbili, wanashirikiana |
| Akidi | Kiwango cha chini cha ushiriki cha ZEC 1,000,000 ili kura ya maoni ichukuliwe kuwa inawakilisha washiriki |

## Maswali ya Kawaida

<FaqItem q="Je, sarafu zangu huhamishwa au kufungwa ninapopiga kura?">

Hapana. Ustahiki hupimwa wakati wa block ya snapshot, kwa hivyo ZEC yako hubaki pale ilipo na unaweza kuitumia. Upigaji kura hutengeneza mathibitisho kwenye mnyororo tofauti, si muamala wa Zcash.

</FaqItem>

<FaqItem q="Je, kuna mtu yeyote anayeweza kujua nilivyopiga kura au kiasi ninachomiliki?">

Hapana. Kura husimbwa kwa fiche na jumla ya jumla pekee ndiyo hufumbuliwa. Kura yako haiwezi kuhusishwa na utambulisho wako, na salio lako hugawanywa katika sehemu 16 zinazowasilishwa kwa nyakati tofauti ili kulilinda hata dhidi ya kamati inayoshirikiana.

</FaqItem>

<FaqItem q="Ni nini kinachozuia mtu kupiga kura mara mbili au kupiga kura kwa kutumia sarafu ambazo hana?">

Kila kura ina mathibitisho ya maarifa sifuri yanayoonyesha kuwa inaungwa mkono na salio halisi la snapshot ambalo halikutumika, na thibitisho la kutokuwepo kwenye orodha linalotumia PIR huonyesha kuwa dokezo husika halikuwa limetumika tayari, bila kufichua ni dokezo lipi.

</FaqItem>

<FaqItem q="Nani anayehesabu kura?">

Kikundi kilichosambazwa cha wathibitishaji 10 au zaidi, ambao hakuna hata mmoja wao anayeweza kufumbua chochote peke yake. Theluthi mbili lazima washirikiane ili kufichua jumla, na kila ufumbuaji huambatana na thibitisho la umma la usahihi.

</FaqItem>

<FaqItem q="Je, matokeo ni ya lazima?">

Ni ishara ya maoni ya wamiliki wa sarafu inayopimwa kulingana na kiasi cha sarafu wanazomiliki. Husaidia katika utawala wa kawaida wa Zcash badala ya kutekeleza mabadiliko moja kwa moja.

</FaqItem>

<FaqItem q="Je, ninaweza kuendesha au kukagua mfumo huu mwenyewe?">

Ndiyo. Programu ya mnyororo wa upigaji kura, saketi, mfumo wa PIR na kikagua hesabu vyote vimechapishwa na Valar Group ili mtu yeyote aweze kuvikagua na kuviendesha.

</FaqItem>

## Hakiki Uelewa Wako

**Ikiwa kila kura imesimbwa kwa fiche na kila mpiga kura hajulikani, mtu yeyote anawezaje kuwa na uhakika kuwa jumla zilizochapishwa ni sahihi na kwamba hakuna aliyepiga kura mara mbili?**

Mathibitisho matatu ndiyo yanayohakikisha hilo. Kila kura ina thibitisho la maarifa sifuri linaloonyesha kuwa inaungwa mkono na salio halisi la snapshot, kwa hivyo kura zisizo na msingi hazihesabiwi. Thibitisho la kutokuwepo kwenye orodha linalotumia PIR huonyesha kuwa dokezo linaloiunga mkono halikuwa limetumika, hivyo kuzuia upigaji kura mara mbili bila kufichua dokezo hilo. Na wathibitishaji wanapofumbua jumla, kila mmoja huchapisha thibitisho la usahihi, ili full node yoyote iweze kuthibitisha kuwa nambari za mwisho zilifumbuliwa kwa uaminifu kutoka kwenye kura zilizosimbwa kwa fiche.

## Nyenzo

- [NU7 Tangazo la Kura ya Wamiliki wa Sarafu (Valar Group na Project Tachyon)](https://forum.zcashcommunity.com/t/nu7-coinholder-vote/56912) - chapisho la jukwaani linaloeleza upeo wa kura ya maoni, urefu wa snapshot na ratiba
- [Mnyororo wa Upigaji Kura wa Wamiliki wa Sarafu: muundo wa kiufundi](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925) - maelezo ya itifaki ambayo ukurasa huu umejengwa juu yake
- [Valar Group nyaraka za upigaji kura wa faragha](https://valargroup.gitbook.io/shielded-vote-docs) - rejeleo linalodumishwa la mnyororo wa upigaji kura
- [Valar Group msimbo wa upigaji kura na ukaguzi (GitHub)](https://github.com/valargroup/vote-sdk) - utekelezaji wa programu huria na ukaguzi wake

## Kurasa Zinazohusiana

- [Upatikanaji wa Taarifa za Faragha](/zcash-tech/private-information-retrieval) - mbinu ya thibitisho la kutokuwepo kwenye orodha inayowezesha kuzuia upigaji kura wa faragha mara mbili
- [Ironwood](/zcash-tech/ironwood) - bwawa la faragha ambalo salio lake huamua uzito wa kura
- [zk-SNARKs](/zcash-tech/zk-snarks) - mfumo wa mathibitisho unaotumika kwa mathibitisho ya salio na ustahiki
- [Mabwawa ya Faragha](/using-zcash/shielded-pools) - salio la faragha ni nini na kwa nini hufichwa
- [Zcash muhtasari wa Ufadhili na Utawala](/zcash-community/zcash-governance) - jinsi ishara hii ya maoni inavyochangia katika mchakato mpana wa maamuzi wa Zcash
- [Shielded Labs](/zcash-organizations/shielded-labs) - mmoja wa wanachama watano wa multisig ya mratibu
