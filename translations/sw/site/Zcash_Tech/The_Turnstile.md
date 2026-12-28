# Turnstile

## Kwa ufupi

- Turnstile ni kanuni ya uhasibu ya umma inayofuatilia kiasi cha thamani kinachoingia na kutoka katika kila bwawa la faragha
- Inamwezesha mtu yeyote kuthibitisha kwamba bwawa halitoi kamwe thamani iliyo nyingi kuliko ile iliyoingizwa ndani yake, ingawa miamala ya ndani ni ya faragha
- Hii hulinda ugavi wa ZEC dhidi ya hitilafu iliyofichika, kwa sababu sarafu ghushi haziwezi kutoka kwenye bwawa bila kuhesabu vibaya
- Malipo ndani ya bwawa hubaki kuwa ya faragha. Muamala unaohamisha ZEC kati ya mabwawa huonyesha kiasi kinachohamishwa
- Uhamishaji kutoka Orchard kwenda Ironwood huvuka turnstile, kwa hiyo salio la mabwawa ya umma huonyesha kiasi cha thamani kilichohamishwa

## Changamoto

Zcash ya faragha huficha kiasi, watumaji na wapokeaji. Faragha hiyo ndiyo lengo. Lakini inaleta swali gumu: ikiwa hakuna anayeweza kuona ndani ya bwawa la faragha, mtu yeyote anawezaje kujua kwamba jumla ya kiasi cha ZEC ni sahihi? Unawezaje kukagua fedha usizoweza kuziona?

Ikiwa hitilafu ingewahi kumwezesha mtu kutengeneza sarafu bandia ndani ya bwawa la faragha, sarafu hizo bandia zingefichwa na faragha ileile inayowalinda watumiaji waaminifu. Bila kinga, hali hiyo ya kutokuwa na uhakika ingedhoofisha imani katika ugavi wote. Turnstile ndiyo kinga inayotatua tatizo hili.

## Turnstile ni nini

Fikiria kila bwawa la faragha kama chumba chenye mlango mmoja unaohesabiwa. Kila thamani inapoingia kwenye bwawa kutoka nje, au inapotoka ili kwenda mahali pengine, hupitia mlangoni na kuhesabiwa hadharani. Miamala ya ndani ya chumba hubaki kuwa ya faragha, lakini jumla inayokusanywa mlangoni huonekana kwa kila mtu.

Kanuni ni rahisi: bwawa haliwezi kamwe kutoa thamani iliyo nyingi kuliko ile iliyoingia. Node hukataa block yoyote ambayo ingefanya salio la bwawa kuwa chini ya sifuri. Kiasi kinachoaminika kuwa ndani ya bwawa kinajulikana kila wakati, kwa sababu ni jumla ya thamani iliyoingia ukiondoa jumla ya thamani iliyotoka. Hesabu hii ya umma ndiyo turnstile.

## Jinsi inavyofanya kazi

Zcash imekuwa na mabwawa kadhaa ya faragha katika historia yake, kama vile Sprout, Sapling na Orchard. Thamani huhamishwa kati ya mnyororo ulio wazi na mabwawa haya, na wakati mwingine kati ya mabwawa yenyewe. Turnstile hufuatilia uhamishaji huo:

1. ZEC inapohamishwa ndani ya bwawa la faragha, kiasi hicho huongezwa kwenye salio la umma la bwawa hilo
2. ZEC inapotoka kwenye bwawa, kiasi hicho huondolewa kwenye salio
3. Mtandao hukataa block yoyote ambayo ingefanya salio la bwawa kuwa hasi, yaani, thamani iliyotoka ni nyingi kuliko ile iliyowahi kuingia
4. Kila muamala huonyesha tu mtiririko wake wa jumla wa thamani kuingia au kutoka kwenye bwawa, yaani salio lake la thamani. Kwa malipo ndani ya bwawa moja, hiyo ni ada tu

Mtandao hufuatilia salio la kila bwawa la thamani kwa njia hii, ikijumuisha Sprout, Sapling, Orchard, bwawa jipya la Ironwood, pamoja na salio la uwazi na la sanduku la kufuli. Kwa sababu hiyo, hata kama maudhui kamili ya bwawa yamefichwa, kiwango cha juu kinachoweza kutoka huwekewa kikomo na kile kilichoingia. Mfumuko wa thamani uliofichika hauwezi kutoroka na kuingia kwenye mzunguko.

## Jinsi salio la thamani linavyokaguliwa

Hesabu ya mlangoni inaweza kuaminika tu kwa sababu kila muamala hulazimika kuthibitisha kwamba umehamisha kiasi sahihi, ingawa kiasi chenyewe hubaki kimefichwa. Kila muamala wa faragha huchapisha nambari moja ya kweli: jumla ya thamani inayoingia au kutoka kwenye bwawa, inayoitwa salio lake la thamani (value balance). Salio chanya la thamani linamaanisha kuwa fedha zilitoka kwenye bwawa kwenda upande wa uwazi; salio hasi linamaanisha kuwa fedha ziliingia. Maelezo ya faragha hubaki yamefichwa, lakini nambari hii moja ya jumla huwekwa wazi, na ndiyo inayojumlishwa na turnstile.

Sehemu ya ujanja ni jinsi muamala unavyothibitisha kwamba nambari hiyo ya umma ni sahihi bila kufichua kiasi cha faragha kilicho nyuma yake. Utaratibu hutofautiana kulingana na bwawa, na huo ndio mfumo halisi wa turnstile.

Katika bwawa la awali la Sprout, kila muamala hutumia JoinSplit. JoinSplit hutumia madokezo mawili yaliyofichwa na kuunda mapya mawili, na hubeba sehemu mbili za umma: vpub_old, thamani inayoingia kwenye bwawa la faragha kutoka upande wa uwazi, na vpub_new, thamani inayotoka kwenye bwawa na kurudi upande wa uwazi. Kila JoinSplit lazima iwe na salio lake lenyewe, na thibitisho lake la maarifa sifuri (zero-knowledge proof) huhakikisha kwamba jumla ya pembejeo zilizofichwa na matokeo yaliyofichwa ni sahihi. Salio la bwawa la Sprout ni jumla inayoendelea ya vpub_old zote ukiondoa vpub_new zote katika mnyororo. Ndiyo maana Sprout ni mfano muhimu baadaye: kwa kuwa vpub_old ndiyo njia pekee ya kuingiza thamani kwenye bwawa, kanuni moja tu ya kuizima inaweza kulifunga bwawa kabisa.

Katika Sapling, Orchard na Ironwood, salio huthibitishwa kwa njia ya busara zaidi, kwa kutumia sahihi inayofunga (binding signature). Badala ya kila uhamishaji kuwa na salio lake peke yake, muamala mzima hujifunga kwa kila kiasi kilichofichwa kwa kutumia commitment ya thamani. Commitment ya thamani ni bahasha iliyofungwa yenye nambari ndani, iliyoundwa kwa commitment ya Pedersen inayohomomofiki, ambayo ina sifa maalumu: bahasha zinaweza kujumlishwa na kutoa tofauti yake bila kuzifungua. Mtandao hujumlisha commitment zote za pembejeo, huondoa commitment zote za matokeo, kisha hulinganisha matokeo na nambari moja ya jumla iliyotangazwa na muamala, yaani sehemu yake ya valueBalance. Ni muamala tu ambao kiasi chake kilichofichwa kinalingana kweli na valueBalance hiyo ya umma unaoweza kutoa sahihi halali inayofunga commitment zilizounganishwa. Mtu akijaribu kuhamisha thamani nyingi kuliko aliyotangaza, commitment hazitaendana, sahihi inayofunga haitathibitishwa, na muamala utakataliwa. Ironwood hutumia itifaki ileile ya Orchard, kwa hiyo hufanya kazi kwa njia hiyo hiyo.

Hivi ndivyo pia uhamishaji kati ya mabwawa unavyoweza kukaguliwa kwa usalama. Fedha zinapohamishwa kutoka bwawa moja la faragha kwenda jingine, kwa mfano kutoka Orchard kwenda Ironwood, muamala hauwezi kuficha kiasi hicho katika hesabu. Kila bwawa lina salio lake la thamani ambalo lazima lithibitishwe kwa mathibitisho yake yenyewe: upande wa Orchard lazima uonyeshe mtiririko wa kutoka unaolingana kupitia sahihi yake inayofunga, na upande wa Ironwood lazima uonyeshe mtiririko unaolingana wa kuingia kupitia sahihi yake yenyewe. Thamani inayotoka kwenye bwawa moja na ile inayoingia kwenye jingine huthibitishwa kila moja kivyake. Kwa hiyo, uhamishaji kati ya mabwawa kwa kweli ni vivuko viwili vya turnstile vinavyofanyika katika muamala mmoja: kimoja cha kutoka na kimoja cha kuingia. Vyote viwili huhesabiwa hadharani ingawa kiasi halisi kinabaki kuwa cha faragha.

Kwa hiyo turnstile si kuaminiana. Kila muamala huthibitisha kihisabati athari yake ya jumla, mtandao hujumlisha athari hizo zilizothibitishwa kwa kila bwawa, na kanuni ya makubaliano (consensus rule) (ZIP 209) hukataa block yoyote ambayo ingefanya salio la bwawa kuwa hasi. Thibitisho katika kiwango cha muamala, utekelezaji katika kiwango cha mnyororo.

## Kwa nini ni muhimu

Turnstile huipa Zcash mambo matatu kwa pamoja.

Kwanza, hutenga hatari. Hitilafu ya kriptografia katika bwawa moja hubaki ndani ya bwawa hilo, kwa sababu turnstile huzuia thamani ghushi kuingia kwenye ugavi mpana zaidi.

Pili, huiwezesha jumuiya kuthibitisha ugavi kwa kurejea nyuma. Hitilafu ikigunduliwa baadaye, rekodi ya turnstile huonyesha kama thamani nyingi zaidi ziliwahi kutoka kwenye bwawa kuliko zile zilizoingia. Rekodi isiyo na dosari ni ushahidi thabiti kwamba hakuna mtu aliyetumia hitilafu kutengeneza fedha bandia.

Tatu, huweka malipo ndani ya bwawa kuwa ya faragha huku ikifanya mambo hayo yote. Kila muamala huchapisha tu mtiririko wake wa jumla wa thamani kuingia au kutoka kwenye bwawa, ambao kwa malipo ndani ya bwawa moja ni ada tu. Uhamishaji kati ya mabwawa, kama ule kutoka Orchard kwenda Ironwood, huonyesha kiasi kinachovuka. Uwezo wa kukagua na faragha huenda pamoja. Hili si jambo la kawaida, na ni mojawapo ya nguvu tulivu za Zcash.

## Turnstile ikifanya kazi

Turnstile si jambo jipya, na imetumika katika nyakati muhimu za historia ya Zcash.

Zcash ilipohamishwa kutoka bwawa la awali la Sprout kuelekea bwawa jipya zaidi la Sapling, turnstile ililinda mabadiliko hayo. Baadaye, bwawa la Sprout lilizuiwa kupokea fedha mpya, jambo lililowahimiza watumiaji kuhamia huku turnstile ikiendelea kuhakikisha uhasibu ni sahihi. NU7, iliyoanza kutumika Novemba 6, 2026, ilienda mbali zaidi: ZEC ambazo bado ziko kwenye Sprout haziwezi tena kutumika. Tazama [Sprout](/zcash-tech/sprout).

Sasa muundo huohuo unalinda uhamishaji kutoka Orchard kwenda Ironwood. Mwaka 2026, hitilafu ya uthabiti iligunduliwa na kurekebishwa katika mfumo wa kuthibitisha wa Orchard. Hakuna ushahidi kwamba iliwahi kutumiwa vibaya, lakini kwa kuwa shughuli za faragha zimefichwa, haikuwezekana kuwa na uhakika. Hatua iliyochukuliwa ni kufunga bwawa la zamani la Orchard lisipokee amana mpya na kuruhusu kila mtu kuhamisha fedha zake kupitia turnstile kwenda Ironwood, bwawa jipya linalotumia itifaki iliyorekebishwa. Fedha zinazobaki kwenye Orchard bado zinaweza kutumika, na hakuna tarehe ya mwisho ya kuzihamisha. Kila kitu kinachovuka turnstile huhesabiwa, kwa hiyo sarafu zozote za kufikirika zilizobaki haziwezi kufuata bila kuhesabu vibaya.

## Kustaafisha bwawa kwa mwelekeo mmoja

Turnstile huwezesha kustaafisha bwawa la zamani kwa usalama, kwa mwelekeo mmoja tu, bila kamwe kuvunja dhamana ya ugavi. Ujanja ni kufunga mlango wa kuingilia huku mlango wa kutoka ukiwa wazi.

Sprout ndiyo mfano ulio wazi zaidi. Ili kuistaafisha, ZIP 211 iliongeza kanuni moja ya makubaliano: kuanzia urefu wa block ilipoanza kutumika, sehemu ya vpub_old ya kila JoinSplit lazima iwe sifuri. Kwa kuwa vpub_old ndiyo njia pekee ya kuingiza thamani kwenye Sprout, kuilazimisha iwe sifuri kunamaanisha kwamba hakuna thamani mpya inayoweza kuingia tena, huku thamani ikiendelea kutoka kwenda upande wa uwazi au kuendelea hadi Sapling. Bwawa likawa la mwelekeo mmoja. Linaweza tu kupungua kwa kutoa fedha, wala haliwezi kujazwa. Turnstile huendelea kuhesabu muda wote, kwa hiyo salio linaweza kupungua fedha zinapotoka lakini haliwezi kuongezeka, na haliwezi kamwe kuwa hasi.

Uhamishaji kutoka Orchard kwenda Ironwood hutumia wazo hilohilo. Katika uboreshaji wa NU6.3 (block 3,428,143, Julai 28, 2026), bwawa la Orchard lilifungwa lisipokee fedha mpya, na pochi zinaweza kutuma fedha za Orchard kupitia turnstile hadi kwenye bwawa jipya la Ironwood. Orchard linakuwa bwawa la mwelekeo mmoja linaloweza tu kumalizika. Kwa kuwa kila fedha inayotoka huvuka turnstile na lazima ithibitishwe, thamani bandia yoyote ya kufikirika iliyobaki katika Orchard haiwezi kufuata fedha halali kimyakimya. Inakwama kwenye bwawa linalopungua tu na linalofuatiliwa mlangoni. Baada ya muda, hali hii hupunguza salio la bwawa la zamani kuelekea sifuri na kumwezesha mtu yeyote kuthibitisha kwamba thamani iliyotoka haikuwahi kuwa nyingi kuliko thamani iliyoingia kihalali.

Hii ndiyo sababu ya kina inayofanya turnstile kuwa muhimu zaidi ya uhasibu rahisi. Ndiyo utaratibu unaoiwezesha Zcash kustaafisha bwawa la faragha, iwe ni kupunguza utata kama ilivyokuwa kwa Sprout, au kupona kutokana na hitilafu iliyogunduliwa kama ilivyokuwa kwa Orchard, huku ikidumisha dhamana inayoendelea, ya umma na inayoweza kuthibitishwa kuhusu ugavi.

## Dhana potofu za kawaida

- Turnstile haifichui ni nani aliyetuma nini kwa nani. Hata hivyo, huonyesha kiasi cha muamala wowote unaohamisha ZEC kati ya mabwawa
- Haiwezi kumtambua mtu anayetengeneza fedha bandia. Huweka kikomo cha kiasi kinachoweza kutoka kwenye bwawa, na hicho ndicho hulinda ugavi
- Si uvumbuzi mpya wa Ironwood. Tayari ilikuwa imelinda kufungwa kwa Sprout kabla ya Ironwood
- Jumla ya umma ya bwawa haidhoofishi faragha ya malipo ndani ya bwawa. Kuhamisha ZEC kati ya mabwawa huonyesha kiasi kilichohamishwa, ndiyo maana ZIP 318, rasimu, inapendekeza kwamba pochi zihamishe fedha kwa kiasi sanifu baada ya muda

## Rasilimali

1. [ZIP 209: Kuzuia Salio la Bwawa la Thamani la Mnyororo Lisilo Katika Masafa](https://zips.z.cash/zip-0209) - kanuni ya makubaliano inayowezesha turnstile
2. [ZIP 211: Kuzima Uongezaji wa Thamani Mpya kwenye Bwawa la Thamani la Mnyororo la Sprout](https://zips.z.cash/zip-0211) - jinsi bwawa la Sprout lilivyofungwa lisipokee amana mpya
3. [ZIP 258: NU6.3](https://zips.z.cash/zip-0258) - uboreshaji unaoanzisha bwawa la Ironwood na kuelekeza thamani kupitia turnstile
3. [ZIP 318: Uhamishaji kutoka Orchard kwenda Ironwood](https://zips.z.cash/zip-0318) - mwongozo wa rasimu kwa pochi kuhusu kuhamisha fedha kwa kiasi sanifu
4. [Utekelezaji wa Turnstile dhidi ya Utengenezaji wa Fedha Bandia](https://electriccoin.co/blog/turnstile-enforcement-against-counterfeiting/) - maelezo ya awali kutoka Electric Coin Company
5. [Zcash Maelezo ya Itifaki](https://zips.z.cash/protocol/protocol.pdf) - tazama sehemu zinazohusu salio na sahihi inayofunga kwa maelezo kamili
6. [Mabwawa ya Thamani, Kitabu cha Zebra](https://zebra.zfnd.org/dev/rfcs/0012-value-pools.html) - jinsi node inavyofuatilia salio la thamani la kila bwawa

## Kurasa zinazohusiana

- [Mabwawa ya Faragha](/using-zcash/shielded-pools) - jinsi miamala ya faragha ya Zcash inavyoweka maelezo kuwa ya faragha
- [Halo](/zcash-tech/halo) - mfumo wa mathibitisho ulio nyuma ya bwawa la Orchard
- [Ironwood](/zcash-tech/ironwood) - bwawa linalochukua nafasi ya Orchard
- [Kichunguzi cha block kinaweza kuona nini kwenye Zcash](/zcash-tech/what-a-block-explorer-can-see) - jinsi hesabu ya umma inavyoonekana kutoka nje
- [Maboresho ya Mtandao](/start-here/network-upgrades) - jinsi Zcash inavyoanzisha mabadiliko kama vile mabwawa mapya ya faragha
