<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Equihash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Equihash

> Equihash ni fumbo la uthibitisho wa kazi Zcash ambalo wachimbaji hutatua ili kuzalisha blocks. Zcash imeitumia ikiwa na vigezo n = 200 na k = 9 tangu mnyororo ulipozinduliwa Oktoba 2016.

Mambo utakayojifunza: fumbo ambalo mchimbaji wa Equihash hutatua hasa, kwa nini kulitatua kunahitaji kumbukumbu nyingi ilhali kulikagua kunahitaji kiasi kidogo sana, suluhisho linapowekwa kwenye block, jinsi ugumu unavyofanya blocks zitokee kila baada ya sekunde 25, na jinsi mjadala wa 2018 kuhusu vifaa vya uchimbaji ulivyomalizika.

Equihash ni uthibitisho wa kazi unaohitaji kumbukumbu nyingi ulioundwa na Alex Biryukov na Dmitry Khovratovich wa Chuo Kikuu cha Luxembourg na kuwasilishwa katika kongamano la NDSS mnamo Februari 2016. Unategemea tatizo la jumla la siku ya kuzaliwa: kutoka kwenye orodha ndefu ya mifuatano ya nambari bandia za nasibu, tafuta kikundi kidogo ambayo XOR yake ni sifuri. Wasanidi wa Zcash waliiongeza kwenye alpha ya testnet mnamo Aprili 2016, na kuchukua nafasi ya uthibitisho wa kazi wa SHA-256d uliotumiwa na Bitcoin. [vipimo vya itifaki](https://zips.z.cash/protocol/protocol.pdf) vinaeleza nia hiyo kwa muhtasari: Zcash “vilijaribu kushughulikia tatizo la uchimbaji kuwa chini ya udhibiti wa wachache kwa kutumia algoriti ya uthibitisho wa kazi Equihash inayohitaji kumbukumbu nyingi.”

Kwa nini hili ni muhimu. Uthibitisho wa kazi ndio unaofanya iwe ghali kubadilisha historia ya Zcash. Kila block lazima iwe na suluhisho halali la Equihash, na nodes hufuata mnyororo halali wenye jumla kubwa zaidi ya kazi iliyofanywa. Chaguo la fumbo pia huamua ni vifaa gani vinavyoweza kuchimba, na ndiyo sababu Equihash ilikuwa kiini cha mojawapo ya mijadala mikubwa zaidi ya jamii.

## Kwa Muhtasari

- **Ni nini:** uthibitisho wa kazi unaohitaji kumbukumbu nyingi na unaotegemea tatizo la jumla la siku ya kuzaliwa ([Biryukov na Khovratovich, 2016](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf)).
- **Toleo la Zcash:** n = 200 na k = 9 kwenye Mainnet na Testnet. Suluhisho ni nafasi 512 katika orodha ya mifuatano 2,097,152, kila mmoja ukiwa na biti 200, iliyozalishwa kwa kutumia BLAKE2b kutoka kwenye kichwa cha block.
- **Limeundwa kwa kutokuwa na uwiano:** programu za kutafuta suluhisho za shindano la wachimbaji la Zcash la 2016 zilihitaji angalau MiB 144 za RAM ili kupata karibu suluhisho zote, na kila jaribio hupata wastani wa takriban suluhisho 1.88. Node hukagua suluhisho kwa kuhesabu upya mifuatano 512 pekee.
- **Ukaguzi wa block:** suluhisho la baiti 1,344 huwekwa kwenye kichwa cha block, na heshi ya SHA-256d ya kichwa kizima lazima iwe sawa na au chini ya lengo lililosimbwa katika `nBits`.
- **Ugumu:** huhesabiwa upya baada ya kila block. Tangu [NU7](./NU7.md), unalenga block moja kila sekunde 25 na hutumia wastani wa blocks 102 zilizopita.
- **ASICs:** vifaa vya uchimbaji vya Equihash vilianza kutumika mwaka 2018. Kisha jopo la jamii lililoendeshwa na Zcash Foundation lilipiga kura dhidi ya kuipa kipaumbele upinzani dhidi ya ASIC, na Zcash haikuwahi kubadilisha uthibitisho wake wa kazi.
- **Mwelekeo wa baadaye:** [Crosslink](./Crosslink_Protocol.md), pendekezo kutoka kwa Shielded Labs, lingeongeza ukamilishaji wa uthibitisho wa hisa huku likiendelea na uchimbaji wa uthibitisho wa kazi. Halijaanzishwa kwenye Mainnet.

## Mfano wa Kielelezo

Fikiria unapewa takriban kadi milioni mbili, kila moja ikiwa na muundo wa nasibu wa alama 200 unaotegemea block unayotaka kuchimba. Kazi yako ni kupata kadi 512 ambazo miundo yake hufutana kabisa unapozipanga juu ya nyingine. Njia ya vitendo ni kufanya kazi kwa raundi: oanisha kadi ambazo alama 20 za kwanza zinafanana, kisha oanisha jozi hizo kwa kuangalia alama 20 zinazofuata, na kuendelea hivyo kwa jumla ya raundi tisa. Unahitaji meza kubwa sana ya kueneza kadi, na meza hiyo ndiyo kumbukumbu. Mtu anayekagua jibu lako hahitaji meza yoyote: unampa nambari za kadi 512, anachapisha tena kadi hizo pekee na kukagua kwamba miundo imefutana na kwamba jozi ziliundwa kwa mpangilio unaofaa.

## Jinsi Mchimbaji Anavyopata Suluhisho

Kanuni zimeelezwa katika sehemu za 7.7.1 na 5.4.1.11 za [vipimo vya itifaki](https://zips.z.cash/protocol/protocol.pdf).

1. **Chukua kichwa bila suluhisho.** Ingizo ni toleo la block, heshi ya block iliyotangulia, mzizi wa Merkle, heshi ya commitments za block, muda, `nBits` na nonce ya baiti 32.
2. **Tengeneza orodha.** BLAKE2b, iliyobinafsishwa kwa kutumia `ZcashPoW` na thamani za n na k, hutumika kwa ingizo hilo pamoja na kaunta. Kila mwito hutoa baiti 50, ambazo ni mifuatano miwili ya biti 200, kwa hiyo miito 1,048,576 huzalisha orodha nzima ya mifuatano 2,097,152.
3. **Itafute.** Tafuta nafasi 512 tofauti katika orodha ambazo mifuatano yake XOR ni sifuri. Equihash huongeza kanuni zinazoitwa uunganishaji wa algoriti: ndani ya suluhisho, kila kikundi kilichopangwa cha mifuatano 2, 4, 8 na kuendelea hadi 256 lazima tayari kiwe na XOR inayoanza na biti sifuri 20, 40, 60 na kuendelea hadi 160, na nusu mbili za kila kikundi lazima ziwe katika mpangilio maalumu. Wabunifu waliongeza kanuni hizi ili kuzuia mbinu nyingine kuzalisha suluhisho nyingi za ziada kwa gharama ndogo kutoka kwenye orodha ileile, na kuhakikisha kwamba seti moja ya nafasi haiwezi kuwasilishwa tena kwa mpangilio tofauti.
4. **Panga kwa mfumo maalumu.** Kila nafasi huandikwa kama nambari ya biti 21. Biti 512 mara 21 ni baiti 1,344.
5. **Jaribu dhidi ya ugumu.** Weka suluhisho kwenye kichwa na uhesabu heshi ya kichwa kizima kwa kutumia SHA-256d. Ikiwa matokeo ni sawa na au chini ya lengo, block hupita ukaguzi wa uthibitisho wa kazi. Ikiwa sivyo, badilisha nonce na uanze tena. Kila jaribio hupata wastani wa suluhisho halali takriban 1.88 ([Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis)), na kila suluhisho hujaribiwa kivyake dhidi ya lengo.

## Suluhisho Linawekwa Wapi Katika Block

Kichwa cha block cha Zcash kinafuata muundo wa Bitcoin, kikiwa na sehemu ya ziada ya commitment, nonce kubwa zaidi na suluhisho la Equihash lililoongezwa (vipimo vya itifaki, sehemu ya 7.6).

| Sehemu | Baiti | Kilichomo |
|---|---|---|
| `nVersion` | 4 | Toleo la block, kwa sasa ni 4 |
| `hashPrevBlock` | 32 | Heshi ya SHA-256d ya kichwa cha block iliyotangulia |
| `hashMerkleRoot` | 32 | Mzizi wa Merkle wa miamala ya block |
| `hashBlockCommitments` | 32 | Tangu NU5, heshi ya mzizi wa historia ya mnyororo na mzizi wa data inayoidhinisha miamala ([ZIP 244](https://zips.z.cash/zip-0244)); maboresho ya awali yalitumia sehemu hii kwa mizizi mingine |
| `nTime` | 4 | Muhuri wa muda, kwa saa ya Unix |
| `nBits` | 4 | Lengo katika umbo fupi, muundo uleule kama Bitcoin |
| `nNonce` | 32 | Sehemu huru ambayo mchimbaji hubadilisha kati ya majaribio (baiti 4 katika Bitcoin) |
| `solutionSize` | 3 | Daima ni 1,344 |
| `solution` | 1,344 | Suluhisho la Equihash |

Hiyo ni baiti 1,487 kwa kila kichwa. Sehemu ya ukubwa lazima itumie usimbaji mfupi zaidi unaowezekana. Vipimo vinaeleza sababu: la sivyo mchimbaji angeweza kujaribu usimbaji kadhaa wa suluhisho lilelile dhidi ya lengo badala ya mmoja tu.

## Kwa Nini Kutafuta Suluhisho Kunahitaji Kumbukumbu Lakini Kulikagua Hakuhitaji

- **Kutafuta suluhisho.** Mbinu ya raundi kwa raundi (algoriti ya Wagner) huhifadhi orodha nzima na michanganyiko inayoundwa kwenye kumbukumbu, na kuipanga katika kila raundi. [uchambuzi uliochapishwa na Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) mnamo Novemba 2016, na kufadhiliwa na kampuni ya Zcash, uligundua kuwa programu za kutafuta suluhisho zilizowasilishwa kwenye Zcash[shindano la programu huria ya uchimbaji](https://zodl.com/open-source-miner-winners/) zilihitaji angalau MiB 144 ili kupata karibu suluhisho zote kwa ufanisi, na kwamba toleo lenye kikomo cha MiB 128 bado lingeweza kupata 97% yake.
- **Ukaguzi.** Node huhesabu upya mifuatano 512 tu iliyotajwa kwenye suluhisho na kukagua kanuni za XOR na mpangilio. Makala ya Equihash inaita uthibitishaji “wa papo hapo”, kwa kuwa unahitaji heshi moja tu kwa kila mfuatano katika suluhisho: 512 kwa Zcash.
- **Kumbukumbu zaidi haimaanishi kasi zaidi.** Zaidi ya kiwango cha chini, kumbukumbu ya ziada husaidia kwa kiasi kidogo tu, hasa kwa kuruhusu mashine kuendesha nakala kadhaa za programu ya kutafuta suluhisho kwa wakati mmoja (Openwall).
- **Kanuni ya makadirio, si thibitisho.** Wabunifu wa Equihash walieleza kuwa kutumia kumbukumbu kidogo kunahitaji hesabu nyingi zaidi. [dokezo la 2017](https://doi.org/10.1145/3140649.3140652) la Leo Alcock na Ling Ren lilieleza kuwa hakuna kikomo kinachojulikana cha uwiano huu wa kubadilishana, likasema matokeo yake hayaonyeshi tishio la mara moja, na kuhitimisha kuwa Equihash inapaswa kuchukuliwa kama mpango wa makadirio usio na hakikisho za usalama zilizothibitishwa rasmi.

## Ugumu na Muda wa Blocks

Tofauti na Bitcoin, Zcash huhesabu upya lengo na, kwa hiyo, ugumu baada ya kila block. Kanuni hiyo inategemea DigiShield v3/v4, pamoja na urahisishaji (vipimo vya itifaki, sehemu ya 7.7.3):

1. Chukua wastani wa lengo la blocks 102 zilizopita (17 kabla ya NU7).
2. Pima muda uliochukuliwa na blocks hizo, kwa kutumia wastani wa mihuri ya muda ya blocks 11 katika kila mwisho wa kipindi badala ya mihuri ya muda ya block moja moja.
3. Punguza tofauti na muda unaotarajiwa: robo tu ya tofauti ndiyo huhesabiwa.
4. Weka matokeo kati ya 84% na 132% ya muda unaotarajiwa. Kwa hiyo, lengo jipya linaweza kuwa chini ya wastani wa lengo kwa kiwango cha juu cha 16% au juu yake kwa 32%.
5. Rekebisha wastani wa lengo kulingana na uwiano wa muda uliopimwa na muda unaotarajiwa, bila kamwe kuzidi lengo rahisi zaidi linaloruhusiwa na kanuni.

Muda unaotarajiwa kati ya blocks umebadilika mara mbili:

| Kuanzia | Muda unaolengwa | Kipindi cha wastani |
|---|---|---|
| Uzinduzi, Oktoba 2016 | Sekunde 150 | blocks 17 (sekunde 2,550) |
| [Blossom](./Blossom.md), block 653,600, Desemba 2019 ([ZIP 208](https://zips.z.cash/zip-0208)) | Sekunde 75 | blocks 17 (sekunde 1,275) |
| [NU7](./NU7.md), block 3,543,405, Novemba 2026 ([ZIP 218](https://zips.z.cash/zip-0218)) | Sekunde 25 | blocks 102 (sekunde 2,550) |

[ZIP 218](https://zips.z.cash/zip-0218) iliongeza kipindi hadi blocks 102 ili ugumu ulainishwe kwa muda halisi wa sekunde 2,550 tena, kama ulivyokuwa wakati wa uzinduzi. Inatoa sababu mbili: kutorahisisha mashambulizi ya kuchezea ugumu, na kupunguza mabadiliko ya muda mfupi katika nyakati za blocks.

Kanuni nyingine muhimu kwa wachimbaji:

- **Mihuri ya muda:** muda wa block lazima uwe baada ya muda wa wastani wa blocks 11 zilizotangulia na usiwe zaidi ya dakika 90 baada yake. Nodes pia hukataa blocks zenye tarehe iliyo zaidi ya saa mbili mbele ya saa zao.
- **Testnet pekee:** Block ya Testnet ambayo muda wake ni zaidi ya sekunde 450 baada ya block iliyotangulia inaweza kuchimbwa kwa ugumu wa chini kabisa. Mainnet haina kanuni hiyo.
- **Mnyororo bora zaidi:** kila block huhesabiwa kama kazi kwa uwiano wa kinyume na lengo lake, na nodes hufuata mnyororo halali wenye jumla kubwa zaidi ya kazi.

## Uchimbaji kwa Vitendo

- **Mabwawa** huwasiliana na wachimbaji kwa kutumia toleo la Zcash la itifaki ya Stratum, [ZIP 301](https://zips.z.cash/zip-0301). Bwawa huweka sehemu ya kwanza ya nonce ya baiti 32 kwa kila muunganisho, ili wachimbaji wasirudie kazi ya wenzao, na mchimbaji hubadilisha sehemu iliyobaki. Bwawa hutuma lengo lenye `mining.set_target`, na mchimbaji huwasilisha kila suluhisho linalokidhi lengo hilo kwa kutumia `mining.submit`. Mawasilisho haya ndiyo hisa ambazo bwawa huhesabu linapowalipa wachimbaji.
- **Kiwango cha heshi** huhesabiwa kwa suluhisho kwa sekunde (Sol/s) na vizidishi vyake, kama vile kSol/s. Hakiwezi kulinganishwa na heshi kwa sekunde zinazotumiwa na sarafu za SHA-256.
- **Vifaa:** GPU na CPU bado zinaweza kuendesha programu za kutafuta suluhisho za Equihash, lakini zinashindana na ASIC za Equihash kwenye mtandao huohuo. [ZcashMwongozo wa Uchimbaji](/using-zcash/zcash-mining-guide) unaeleza kuhusu vifaa, mabwawa na faida.

## ASIC na Mjadala wa 2018

- **Aprili 2016:** chapisho la Zcash Company [Kwa nini Equihash?](https://zodl.com/why-equihash/) lilisema kuwa lilifikiri ASIC za gharama nafuu hazingewezekana “katika siku za usoni zinazoonekana”, na kwamba lingeweza kubadilisha tena uthibitisho wa kazi iwapo lingegundua dosari katika Equihash.
- **Novemba 2016:** uchambuzi wa [Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) ulibainisha kuwa Equihash huhitaji kumbukumbu nyingi lakini hauhitaji kumbukumbu nyingi kwa mfululizo, na ulitarajia vifaa maalumu vya uchimbaji vingeibuka “iwapo/kukiwa na motisha inayotambulika kuwa ya kutosha”.
- **Mei 2018:** Bitmain [ilitangaza](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash) Antminer Z9 mini, ASIC ya Equihash, ambayo ilitarajiwa kusafirishwa Juni. [Zcash Foundation](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/) ilisema ingefanya utafiti kuhusu upinzani dhidi ya ASIC na kuandaa ZIP iwapo ingeona hilo linafaa. Zcash Company [ilisema](https://zodl.com/zcash-company-statement-on-asics/) haikuwa ikichukua msimamo wa kiufundi ilipokuwa ikisafirisha Overwinter na Sapling, lakini ingezingatia uboreshaji unaopitia mchakato wa ZIP.
- **Juni 2018:** katika Zcon0 mjini Montreal, jopo la utawala wa jamii lililoendeshwa na Zcash Foundation lilipiga kura 45 kwa 19 dhidi ya kuupa kipaumbele upinzani dhidi ya ASIC, na kura 38 kwa 26 kuunga mkono utafiti wa machaguo ya muda mrefu ([CoinDesk](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)).
- **Matokeo:** hakuna mabadiliko. Vipimo vya sasa vya itifaki bado vinaweka n = 200 na k = 9. Sarafu nyingine zilizotumia tena vigezo vya Zcash zilifanya maamuzi yao wenyewe: kwa mfano, Bitcoin Gold [ilitangaza Juni 2018](https://www.bitcoingold.org/equihash-btg-our-new-pow-algorithm/) kuwa ingebadilisha kwenda Equihash yenye n = 144 na k = 5.

## Equihash na Mustakabali wa Zcash

- **NU7 iliiacha fomula ya fumbo bila mabadiliko.** Kwa wachimbaji, ilibadilisha muda kati ya blocks, kipindi cha wastani, ruzuku ya block na jinsi ada zinavyogawanywa. Vigezo vya Equihash vilibaki vilevile.
- **Crosslink inaendeleza uchimbaji.** FAQ ya Shielded Labs [Crosslink](https://shieldedlabs.net/crosslink-faq/) inasema kwamba Zcash “inasalia kuwa blockchain ya uthibitisho wa kazi” chini ya muundo wake: wachimbaji bado huzalisha blocks, na vithibitishaji vya mwisho vinavyoungwa mkono na ZEC zilizowekwa sarafu huongeza tabaka la ukamilishaji kando yake. Crosslink bado ni pendekezo. Litahitaji ZIP na uungwaji mkono mkubwa kutoka kwa jamii na wenye sarafu kabla halijaweza kuwa sehemu ya uboreshaji wa mtandao.

## Makosa ya Kawaida

- **“Equihash ni chaguo la kukokotoa la heshi.”** Ni fumbo la uthibitisho wa kazi. Linatumia BLAKE2b kujenga orodha yake, na ukaguzi wa mwisho wa ugumu hutumia SHA-256d.
- **“Equihash haiwezi kuchimbwa kwa ASIC.”** Inaweza. ASIC za Equihash zimekuwa zikiuzwa tangu 2018.
- **“RAM zaidi inamaanisha kiwango kikubwa zaidi cha heshi.”** Ni hadi kufikia kiasi kinachohitajika na programu ya kutafuta suluhisho pekee. Baada ya hapo, kumbukumbu ya ziada hukuwezesha hasa kuendesha nakala nyingi zaidi za programu hiyo.
- **“Sol/s ni sawa na H/s.”** Hapana. Sol/s huhesabu suluhisho za Equihash, na kila jaribio la programu moja ya kutafuta suluhisho hupata takriban mawili.
- **“NU7 ilibadilisha algoriti ya uchimbaji.”** Hapana. Marekebisho ya ugumu yalipunguza kazi kwa kila block ili kufikia blocks za sekunde 25, lakini wachimbaji hutatua fumbo lilelile.
- **“Crosslink itachukua nafasi ya wachimbaji.”** Si kwa mujibu wa wabunifu wake. Inaongeza ukamilishaji juu ya uthibitisho wa kazi.

## Kamusi

| Neno | Maana kwa lugha rahisi |
|---|---|
| Proof of work (PoW) | Fumbo ambalo ni ghali kulitatua na rahisi kulikagua, linalotumiwa kuamua ni nani anayeongeza block inayofuata |
| Equihash | Uthibitisho wa kazi unaohitaji kumbukumbu nyingi unaotumiwa na Zcash, wenye n = 200 na k = 9 |
| Generalized birthday problem | Kutafuta mifuatano kadhaa katika orodha ambayo XOR yake ni sifuri; tatizo la hisabati ambalo Equihash imejengwa juu yake |
| Wagner's algorithm | Mbinu ya raundi kwa raundi ya kutatua tatizo la jumla la siku ya kuzaliwa |
| Algorithm binding | Kanuni za ziada za Equihash zinazokubali tu suluhisho zilizoundwa kama matokeo ya mbinu ya raundi kwa raundi |
| Nonce | Sehemu ya baiti 32 ya kichwa ambayo mchimbaji hubadilisha kati ya majaribio |
| Target | Nambari ambayo heshi ya kichwa haipaswi kuzidi; lengo la chini zaidi humaanisha ugumu mkubwa zaidi |
| `nBits` | Usimbaji mfupi wa lengo unaohifadhiwa katika kila kichwa cha block |
| Block target spacing | Muda wa wastani kati ya blocks ambao ugumu hulenga: sekunde 25 tangu NU7 |
| Sol/s | Suluhisho kwa sekunde, kipimo cha kiwango cha heshi cha Equihash |
| Stratum | Itifaki ambayo mabwawa na wachimbaji hutumia kugawana kazi ([ZIP 301](https://zips.z.cash/zip-0301)) |
| ASIC | Chipu iliyoundwa kwa kazi moja, hapa ni kwa ajili ya kutatua Equihash |

## Maswali Yanayoulizwa Mara kwa Mara

**Je, Zcash imewahi kubadilisha uthibitisho wake wa kazi?** Hapana. Vigezo vimekuwa n = 200 na k = 9 tangu uzinduzi. Blossom na NU7 zilibadilisha mara ambazo blocks hutokea, wala si fumbo.

**Kwa nini kichwa cha block cha Zcash ni kikubwa zaidi kuliko cha Bitcoin?** Hasa kwa sababu ya suluhisho la Equihash la baiti 1,344, pamoja na nonce ya baiti 32 badala ya baiti 4.

**Kwa nini wakati mwingine blocks za Testnet hupatikana kwa kazi kidogo sana?** Testnet hukubali block yenye ugumu wa chini kabisa wakati muda wake ni zaidi ya sekunde 450 baada ya block iliyotangulia. Mainnet haifanyi hivyo.

**Je, ninaweza kuchimba Zcash kwa kutumia kadi ya michoro?** Unaweza kuendesha programu ya GPU ya kutafuta suluhisho, lakini unashindana na ASIC kwenye mtandao huohuo. Soma [ZcashMwongozo wa Uchimbaji](/using-zcash/zcash-mining-guide) na uchunguze faida kwanza.

**Je, Equihash huathiri faragha yangu?** Hapana. Uthibitisho wa kazi hulinda uzalishaji wa blocks. Kile ambacho muamala hufichua hutegemea mabwawa ya faragha na aina za anwani unazotumia; tazama [Nani anayeweza kuona malipo yako ya Zcash](/start-here/who-can-see-your-zcash-payment). (Zcash payment)

## Jipime

1. Kuna nafasi ngapi za orodha katika suluhisho la Zcash Equihash, na kwa nini zinachukua baiti 1,344?
2. Ni ukaguzi gani miwili ambayo uthibitisho wa kazi wa block lazima upite?
3. Kwa nini NU7 iliongeza kipindi cha wastani kutoka blocks 17 hadi 102?
4. Jopo la jamii liliamua nini kuhusu upinzani dhidi ya ASIC mnamo Juni 2018?

Majibu: (1) nafasi 512 zenye biti 21 kila moja, na biti 512 × 21 = baiti 1,344; (2) suluhisho lazima liwe suluhisho halali la Equihash, na heshi ya SHA-256d ya kichwa kizima lazima iwe sawa na au chini ya lengo; (3) ili kulainisha ugumu katika muda halisi wa sekunde 2,550 kwa muda wa sekunde 25 kati ya blocks, ili kuchezea ugumu kusiwe rahisi zaidi na mabadiliko ya muda wa blocks yapungue; (4) lilipiga kura 45 kwa 19 dhidi ya kuupa kipaumbele upinzani dhidi ya ASIC, na Zcash iliendelea na Equihash.

### Nyenzo za Marejeo

[Equihash: Uthibitisho wa Kazi Usio na Uwiano Unaotegemea Tatizo la Jumla la Siku ya Kuzaliwa (NDSS 2016)](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf), toleo kamili katika [Hifadhi ya Kielektroniki ya Uchapishaji wa Awali wa Kriptolojia](https://eprint.iacr.org/2015/946)

Vipimo vya Itifaki vya [Zcash, sehemu za 7.6 na 7.7](https://zips.z.cash/protocol/protocol.pdf)

[ZIP 301: Itifaki ya Stratum ya Zcash](https://zips.z.cash/zip-0301)

[ZIP 208: Muda Mfupi Zaidi Unaolengwa Kati ya Blocks](https://zips.z.cash/zip-0208)

[ZIP 218: Muda Unaolengwa wa Sekunde 25 Kati ya Blocks](https://zips.z.cash/zip-0218)

[Toleo Jipya la Alpha: Equihash na Zawadi ya Waanzilishi (Aprili 2016)](https://zodl.com/new-alpha-release-equihash-and-founders-reward/)

[Kwa Nini Equihash? (Aprili 2016)](https://zodl.com/why-equihash/)

[Uchambuzi wa matumizi ya Zcash ya mpango wa uthibitisho wa kazi wa Equihash (Openwall, Novemba 2016)](https://www.openwall.com/articles/Zcash-Equihash-Analysis)

[Kutangazwa kwa Washindi wa Shindano la Programu Huria ya Uchimbaji (Desemba 2016)](https://zodl.com/open-source-miner-winners/)

[Dokezo kuhusu Usalama wa Equihash (2017)](https://doi.org/10.1145/3140649.3140652)

[ASIC Mpya Zaidi ya Sarafu Dijitali ya Bitmain Inaweza Kuchimba Zcash (CoinDesk, Mei 2018)](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash)

[Jukumu la Zcash Foundation katika Mjadala wa Upinzani dhidi ya ASIC wa Zcash (Mei 2018, limehifadhiwa kwenye kumbukumbu)](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/)

[Taarifa ya Kampuni ya Zcash kuhusu ASIC (Mei 2018)](https://zodl.com/zcash-company-statement-on-asics/)

[Zcash Yapiga Kura Dhidi ya Upinzani dhidi ya ASIC, Jambo Linalowanufaisha Wachimbaji Wakubwa (CoinDesk, Juni 2018)](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)

[Maswali Yanayoulizwa Mara kwa Mara ya Crosslink (Shielded Labs)](https://shieldedlabs.net/crosslink-faq/)

## Kurasa Zinazohusiana

| Ukurasa | Sababu ya kuhusiana |
|---|---|
| [ZcashMwongozo wa Uchimbaji](/using-zcash/zcash-mining-guide) | jinsi ya kuelekeza vifaa vya uchimbaji kwenye bwawa |
| [ZcashMabwawa ya Uchimbaji](/using-zcash/zcash-mining-pools) | mabwawa yanayokubali wachimbaji wa Equihash |
| [NU7](./NU7.md) | uboreshaji uliofupisha muda wa blocks hadi sekunde 25 |
| [Blossom](./Blossom.md) | uboreshaji uliobadilisha muda wa blocks kutoka sekunde 150 hadi 75 |
| [Mabadiliko Halisi Yanayoletwa na Blocks za Sekunde 25](/research/what-25-second-blocks-actually-change) | kipindi cha ugumu na blocks zilizopitwa na wakati baada ya NU7 |
| [CrosslinkItifaki](./Crosslink_Protocol.md) | tabaka la ukamilishaji linalopendekezwa ambalo lingewekwa kando ya uthibitisho wa kazi |
| [Chaguo za Kukokotoa za Heshi](/zero-to-zero-knowledge/hash-functions) | BLAKE2b, SHA-256 na chaguo nyingine za kukokotoa heshi zilizo nyuma ya Zcash |

---
