<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Ironwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Ironwood

Ironwood iliwashwa kwenye mainnet ya Zcash katika block 3,428,143 tarehe 28 Julai 2026 UTC, na imekuwa ikifanya kazi tangu wakati huo.

> **Uboreshaji wa sasa.** Vifaa vya kuhamisha pochi bado vinabadilika, kwa hiyo fuata mwongozo wa pochi yako.

Ironwood ni Zcash [uboreshaji wa mtandao (network upgrade)](../start-here/network-upgrades), unaoitwa rasmi NU6.3, unaoanzisha bwawa jipya la faragha lenye jina hilohilo. [Bwawa la faragha](../using-zcash/shielded-pools) ni mkusanyiko wa fedha ambao kiasi na wamiliki wake hufichwa kwa [kriptografia ya maarifa sifuri (zero-knowledge cryptography)](../zcash-tech/zk-snarks). Ironwood ipo ili kudhibiti na kukagua hitilafu ya uthabiti (soundness bug) iliyopatikana kwenye bwawa la faragha la Orchard, na kuipa jamii njia imara zaidi ya kuthibitisha kwamba jumla ya usambazaji wa ZEC ni halali. Kanuni zake za makubaliano zimeainishwa katika [ZIP 258](https://zips.z.cash/zip-0258).

## Kwa muhtasari

| | |
|---|---|
| **Iliwashwa** | Block 3,428,143 ya mainnet, 28 Julai 2026 (UTC) |
| **Jina rasmi** | NU6.3, lililoainishwa katika [ZIP 258](https://zips.z.cash/zip-0258) |
| **Bwawa jipya** | Ironwood, lenye muundo sawa wa wapokeaji na Orchard, kwa hiyo anwani zilizopo zinaweza kuelekeza fedha humo |
| **Orchard** | Kwa matumizi ya kutoa pekee: thamani inaweza kutoka humo, lakini thamani mpya haiwezi kuingia |
| **Madokezo** | Madokezo ya Ironwood hutumia muundo unaoweza kurejeshwa kwa kutumia kompyuta za quantum ([ZIP 2005](https://zips.z.cash/zip-2005)) |
| **Sababu** | Hitilafu ya uthabiti katika saketi ya Orchard, iliyopatikana mwishoni mwa Mei 2026 (CVE-2026-54496) na kurekebishwa katika NU6.2 |
| **Kutumiwa vibaya** | Hakuna ushahidi kwamba iliwahi kutumiwa vibaya, na hakuna mabadiliko katika jumla ya usambazaji |
| **Kuhamisha thamani** | Hatua kwa hatua. Kiasi kinachovuka kutoka Orchard hadi Ironwood huwekwa wazi |

## Kwa nini ni muhimu

Kwa pesa zinazoonekana kama Bitcoin, mtu yeyote anaweza kuangalia daftari la umma ili kuthibitisha kwamba hakuna sarafu zilizoghushiwa. Pesa za faragha huficha kiasi, kwa hiyo huwezi kuangalia tu. Badala yake, ni lazima kriptografia yenyewe ihakikishe kwamba hakuna mtu anayeweza kuunda pesa kwa siri. Ironwood ni muhimu kwa sababu hitilafu ilipatikana katika hakikisho hilo kwenye bwawa la Orchard. Uboreshaji huu huziba pengo hilo na kumpa mtu yeyote njia ya kuthibitisha kwamba jumla ya usambazaji wa ZEC bado ni halali.

Je, wewe ni mgeni katika Zcash? Anza kwa kusoma [Zcash ni niniZEC na Zcash](../start-here/what-is-zec-and-zcash) na [Mabwawa ya Faragha](../using-zcash/shielded-pools), kisha urudi hapa.

![Ironwood value migration flow: value leaves the Orchard pool, passes through the turnstile checkpoint, and enters the new Ironwood pool](/content-images/ironwood-flow-8af7a58b99.webp)

## Kwa nini Ironwood ilihitajika

Mwishoni mwa Mei 2026, mtafiti huru wa usalama Taylor Hornby alifichua kwa uwajibikaji hitilafu ya uthabiti katika bwawa la faragha la Orchard, wakati wa ukaguzi wa itifaki kwa ajili ya [Shielded Labs](../zcash-organizations/shielded-labs). Orchard lilikuwa bwawa jipya zaidi la faragha la Zcash wakati huo, na dosari hiyo ilikuwa katika sehemu ya mkunjo duaradufu ya saketi yake ya maarifa sifuri, inayotumia mfumo wa uthibitishaji wa [Halo](../zcash-tech/halo) 2.

1. Hitilafu ya uthabiti inamaanisha kwamba hisabati inayothibitisha uhalali wa muamala haihakikishi kikamilifu uhalali wake.
2. Kinadharia, mshambulizi angeweza kutumia dosari hiyo kughushi thamani batili ndani ya bwawa la Orchard na kutumia fedha ambazo hazikuwa zake, bila kuacha alama ambayo node ya kawaida ingeweza kugundua.
3. Turnstile ya Zcash bado iliweka kikomo cha thamani ambayo ingeweza kutoka Orchard, kwa hiyo jumla ya usambazaji isingeweza kuongezeka; hata hivyo, kriptografia ya bwawa lenyewe haikuhakikisha tena kwamba kila sarafu iliyofichwa ndani yake ilikuwa halisi.

![The bug explained: a transaction puts in 5 ZEC, but the flawed proof still passes when 7 ZEC come out, creating 2 ZEC from nothing](/content-images/ironwood-bug-8f689d6f61.webp)

Nambari zilizo hapo juu ni mfano uliorahisishwa. Dosari halisi ilikuwa katika sehemu mahususi ya hisabati ya saketi, wala si idadi halisi ya sarafu zilizoingia na kutoka. Jambo la kukumbuka ni kwamba hitilafu ya uthabiti inaweza kuruhusu thamani kuundwa ndani ya bwawa bila kugunduliwa.

Muhimu zaidi, hakuna ushahidi kwamba hitilafu hiyo iliwahi kutumiwa vibaya, kwamba fedha za watumiaji ziliathiriwa, au kwamba jumla ya usambazaji wa ZEC ilibadilika. Ilipatikana kupitia utafiti wa usalama na kurekebishwa kabla ya madhara yoyote yanayojulikana kutokea.

## Hatua zilizochukuliwa

Jamii ya Zcash ilitoa marekebisho kwa hatua badala ya kuyatoa yote kwa wakati mmoja.

![Ironwood response timeline: the Orchard bug is found in May 2026, the pool is paused in June 2026, the circuit is fixed in NU6.2, and Ironwood activated at block 3,428,143 on July 28, 2026](/content-images/ironwood-timeline-36243f0cd7.webp)

1. Tarehe 2 Juni 2026, soft fork ya dharura ilizima kwa muda miamala ya Orchard wakati marekebisho kamili yalipokuwa yakiandaliwa.
2. Tarehe 3 Juni, hard fork ya NU6.2 ilirekebisha saketi ya Orchard yenyewe, na hivyo kufunga mwanya wa msingi uliosababisha hitilafu ya uthabiti.
3. Uboreshaji wa NU6.3, Ironwood, unaanzisha bwawa jipya la faragha na kituo cha ukaguzi cha umma ili thamani iweze kutoka kwenye bwawa la zamani la Orchard huku ikikaguliwa kikamilifu.

![The fix in NU6.2: the corrected proof requires inputs to equal outputs, so a valid 5 ZEC output passes while an attempt to output 7 ZEC is rejected](/content-images/ironwood-fix-bb4f70ddc9.webp)

## Kazi ya bwawa la Ironwood

NU6.2 ililinda saketi ya Orchard kwa miamala yote mipya, lakini thamani iliyoundwa chini ya kanuni za zamani bado iko kwenye bwawa la Orchard. Ironwood huipa thamani hiyo mahali safi pa kuhamia na njia ya kuikagua inaposogezwa.

Bwawa la Ironwood ni bwawa la thamani ya faragha lililoundwa na NU6.3 kwenye block 3,428,143. Limejengwa kwa kutumia saketi iliyorekebishwa na hutumia muundo wa dokezo linaloweza kurejeshwa kwa kutumia kompyuta za quantum (hatua ya kujiandaa kwa uoanifu wa baadaye: iwapo [kompyuta za quantum](../zcash-tech/post-quantum-security) zitavunja kriptografia ya mkunjo duaradufu inayotumika leo, muundo huu utawezesha mtandao kuangalia kwamba dokezo lililorejeshwa linalingana na dokezo halisi badala ya lililoghushiwa. Haufanyi matumizi ya fedha kuwa salama dhidi ya mashambulizi ya kompyuta za quantum, na mchakato wa kurejesha wenyewe bado haujaainishwa), lililoainishwa katika [ZIP 2005](https://zips.z.cash/zip-2005).

1. Baada ya kuwashwa, bwawa la zamani la Orchard litakuwa la matumizi ya kutoa pekee, kwa hiyo thamani mpya haiwezi kuingia humo.
2. Badala yake, thamani mpya inayofichwa huhamishiwa kwenye Ironwood.
3. Ndani ya Ironwood, miamala ya faragha ya ZEC huhifadhi faragha inayoficha mtumaji, mpokeaji na kiasi. Kuhamisha ZEC kutoka Orchard hadi Ironwood huonyesha kiasi kilichohamishwa.

## Turnstile

Wazo kuu katika Ironwood ni turnstile, kituo cha ukaguzi wa hesabu ambacho kila sarafu lazima kipitie inapohamishwa kutoka kwenye bwawa la zamani la Orchard hadi Ironwood.

> Turnstile hufanya kazi kwa pesa zilizofichwa kama mlango wa kioo unavyofanya kazi kwenye ghala la benki. Bado huwezi kuona kilicho ndani, lakini unaweza kuhesabu kwa usahihi kinachoingia na kinachotoka.

1. Fedha zinazotoka Orchard huhesabiwa katika kituo cha umma cha uthibitishaji kabla ya kuingia Ironwood.
2. Hii humwezesha mtu yeyote kukagua kiasi cha ZEC kinachohamishwa, na hivyo kuongeza imani katika kiasi halisi cha fedha zinazozunguka.
3. Ikiwa sarafu yoyote bandia ya ZEC iliundwa kupitia hitilafu ya awali, hesabu hii ya uhamishaji ndiyo ingeionyesha.

Turnstile si jambo geni katika Zcash. Mtandao umeitumia hapo awali kwenye mipaka kati ya mabwawa ya Sprout, Sapling na Orchard, ili thamani inayohamishwa kati ya mabwawa iweze kukaguliwa na hakuna bwawa linaloweza kutoa zaidi ya thamani iliyoingia kihalali.

Kanuni za makubaliano pia zinahitaji kwamba salio la thamani la Orchard lisiwe hasi kamwe, jambo linalozuia thamani mpya kuingia humo.

## Watumiaji wanapaswa kufanya nini

Pochi na programu za node hushughulikia sehemu kubwa ya mchakato huu kiotomatiki, lakini hatua ya vitendo ni rahisi: baada ya muda, hamisheni mali zenu za faragha kutoka kwenye bwawa la zamani la Orchard, kupitia turnstile, hadi kwenye bwawa la Ironwood. Kila uhamisho huonyesha kiasi chake kwenye blockchain. Baadhi ya pochi, kama vile Cake Wallet, hugawanya salio katika kiasi cha duara na kusambaza uhamisho kwa muda ili iwe vigumu zaidi kuihusisha na mtumiaji. Fuata mwongozo kutoka kwa mtoa huduma wa pochi yako, na hakikisha programu zako zinatumia toleo linalotumika.

## Kamusi ya istilahi

| Istilahi | Maana kwa lugha rahisi |
|---|---|
| Bwawa la faragha | Mkusanyiko wa fedha ambao kiasi na wamiliki wake hufichwa kwa kriptografia ya maarifa sifuri |
| Hitilafu ya uthabiti | Dosari inayoruhusu muamala batili kupita ukaguzi wa thibitisho kana kwamba ni halali |
| Turnstile | Kituo cha ukaguzi cha umma kinachohesabu thamani inayohamishwa kati ya mabwawa ili usambazaji uweze kukaguliwa |
| Kwa matumizi ya kutoa pekee | Bwawa ambalo unaweza kutoa fedha kutoka humo, lakini huwezi kuongeza thamani mpya ndani yake |
| Uboreshaji wa mtandao (NU) | Mabadiliko yaliyoratibiwa ya kanuni za makubaliano za Zcash, yanayoanzishwa kwenye urefu maalumu wa block |
| Dokezo linaloweza kurejeshwa kwa kutumia kompyuta za quantum | Muundo wa dokezo unaowezesha mtandao kukagua baadaye madokezo yaliyorejeshwa dhidi ya madokezo halisi iwapo kompyuta za quantum zitavunja kriptografia inayotumika leo. Mchakato wa kurejesha bado haujaainishwa |

## Maswali ya kawaida

<FaqItem q="Je, pochi yangu ya ZEC imeathiriwa?">

Hapana. Hakuna ushahidi kwamba hitilafu hiyo iliwahi kutumiwa, kwamba fedha za watumiaji ziliathiriwa, au kwamba jumla ya usambazaji ilibadilika.

</FaqItem>

<FaqItem q="Je, ninahitaji kufanya jambo lolote?">

Hakikisha pochi na programu ya node yako zinatumia toleo linalotumika. Kutumia fedha za Orchard huzihamisha hadi Ironwood, na kiasi kinachovuka huwekwa wazi. Baadhi ya pochi hutoa huduma ya uhamishaji inayotuma kiasi cha kawaida baada ya muda, ili iwe vigumu zaidi kuhusisha salio lako na wewe. Fuata mwongozo wa mtoa huduma wa pochi yako.

</FaqItem>

<FaqItem q="Je, ninaweza kuacha ZEC zangu katika Orchard?">

Fedha zilizo katika Orchard zinaendelea kuwa zako na unaweza kuzitoa kwa kuzitumia, lakini thamani mpya haiwezi kuingia humo. Vyanzo vilivyoangaliwa kwa ajili ya ukurasa huu havitaji tarehe ya mwisho ya uhamishaji, kwa hiyo angalia mwongozo wa pochi yako.

</FaqItem>

<FaqItem q="Je, Zcash bado ni ya faragha?">

Ndiyo. Malipo ndani ya Ironwood huficha mtumaji, mpokeaji na kiasi, kama vile malipo ya Orchard yalivyofanya. Kiasi kinachohamishwa kati ya mabwawa, kwa mfano kutoka Orchard hadi Ironwood, huwekwa wazi. Uboreshaji huu unahusu uadilifu wa usambazaji.

</FaqItem>

<FaqItem q="Je, hitilafu hiyo iliwahi kutumiwa vibaya?">

Hakuna ushahidi kwamba ilitumiwa vibaya. Ilipatikana kupitia utafiti wa usalama, ikafichuliwa kwa uwajibikaji, na kurekebishwa kabla ya madhara yoyote yanayojulikana kutokea.

</FaqItem>

<FaqItem q="Nini kitatokea kwa bwawa la zamani la Orchard?">

Litakuwa la matumizi ya kutoa pekee. Thamani mpya haiwezi kuingia humo, na thamani iliyopo itahamishiwa kwenye Ironwood kupitia turnstile, ambapo uhamishaji huo utakaguliwa hadharani.

</FaqItem>

## Hakiki uelewa wako

**Ikiwa ZEC ndani ya mabwawa ya faragha imefichwa, mtu yeyote anawezaje kuthibitisha kwamba hitilafu ya Orchard haikuongeza jumla ya usambazaji kisiri?**

Kupitia turnstile. Kila sarafu inayotoka kwenye bwawa la zamani la Orchard huhesabiwa katika kituo cha ukaguzi cha umma inapoingia Ironwood. Ikiwa thamani zaidi ingejaribu kutoka kuliko ile iliyoingia kihalali, hesabu zisingelingana, kwa hiyo sarafu yoyote bandia ambayo hitilafu ingeweza kuunda ingegunduliwa kwenye kituo hicho.

## Nyenzo

- [ZIP 258: Utekelezaji wa Uboreshaji wa Mtandao wa NU6.3](https://zips.z.cash/zip-0258)
- [ZIP 257: Utekelezaji wa Hatua ya Muda ya Kupunguza Athari za Udhaifu ya Orchard na Uboreshaji wa Mtandao wa NU6.2](https://zips.z.cash/zip-0257)
- [ZIP 2005: Ironwood Uwezo wa Kurejesha kwa Kutumia Kompyuta za Quantum](https://zips.z.cash/zip-2005)
- [Ironwood nyaraka](https://zcash.github.io/ironwood/)
- [ZIP 229: Muundo wa Muamala wa Toleo la 6](https://zips.z.cash/zip-0229)
- [Ironwood: Bwawa Jipya la Faragha la Zcash](https://zodl.com/ironwood-a-new-shielded-pool-for-zcash/)

## Tazama pia

- [Zcash Maboresho ya Mtandao](../start-here/network-upgrades)
- [Mabwawa ya Faragha](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Usalama Baada ya Enzi ya Quantum](../zcash-tech/post-quantum-security)
- [Shielded Labs](../zcash-organizations/shielded-labs)
- [Zcash ni niniZEC na Zcash](../start-here/what-is-zec-and-zcash)

---

Mfululizo: [Faharasa ya Maboresho ya Mtandao](../start-here/network-upgrades) · Iliyotangulia: [NU6.2](../zcash-tech/nu6-2) · Inayofuata: [NU7](../zcash-tech/nu7)
