<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Miamala [Transactions]

ZEC ni mali ya kidijitali inayotumika sana kwa malipo [payments], yenye vipengele madhubuti vya faragha [privacy] vinavyoifanya ifae kwa miamala mbalimbali, kama vile kuwatumia marafiki pesa, kufanya ununuzi au kutoa michango. Ili kuongeza faragha na usalama, ni muhimu kuelewa jinsi aina mbalimbali za miamala zinavyofanya kazi ndani ya Zcash.

## Kwa Ufupi

- Zcash hutumia aina 2 za muamala: **ya faragha [shielded]**, inayoficha maelezo, na **ya uwazi [transparent]**, inayoyaweka hadharani.
- Anwani [address] za faragha huanza na `u` au `z`. Anwani za uwazi huanza na `t` na hufanya kazi kwa namna inayofanana sana na anwani ya Bitcoin.
- Chaguo ni lako kwa kila malipo. Faragha ni chaguo ambalo Zcash inakupa, si mpangilio unaoamuliwa na mtu mwingine kwa niaba yako.
- Kutoa pesa kutoka kwenye soko la kubadilishana sarafu [exchange] ndiko kunakosababisha watu wengi kupoteza faragha. Ikiwa soko hilo linakubali tu kutoa pesa kupitia anwani za uwazi, weka pesa hizo kwenye bwawa la faragha mwenyewe zinapowasili.
- Ada [fee] hufuata [ZIP 317](https://zips.z.cash/zip-0317) na huongezeka kadiri ukubwa wa muamala unavyoongezeka. Miamala inayotumwa na pochi [wallet] ambazo bado zinatumia ada ya zamani isiyobadilika inaweza kuchelewa.
- Miamala mingi ya Zcash ina urefu wa mwisho wa matumizi ulio chini ya [ZIP 203](https://zips.z.cash/zip-0203). Muamala ukiisha muda wake kabla ya kuchimbwa, hauwezi kuthibitishwa baada ya kufikia urefu huo na huenda ukahitaji kutumwa tena.

## Aina Nne za Malipo

Kila Zcash payment huwa ya aina moja kati ya 4. Kile ambacho mtu yeyote anayeangalia mnyororo [chain] anaweza kuona hutegemea aina unayotuma.

| Aina | Njia | Kinachoonekana kwenye on-chain |
| --- | --- | --- |
| Ya faragha | Kutoka faragha kwenda faragha | Hakuna maelezo kuhusu mtumaji, mpokeaji au kiasi |
| Kuweka kwenye faragha | Kutoka uwazi kwenda faragha | Mtumaji na kiasi |
| Kutoa kutoka faragha | Kutoka faragha kwenda uwazi | Mpokeaji na kiasi |
| Ya uwazi | Kutoka uwazi kwenda uwazi | Mtumaji, mpokeaji na kiasi |

Kiasi huonekana kila mara pesa zinapohamishwa kati ya upande wa uwazi na ule wa faragha, kwa sababu mtandao lazima uhesabu thamani inayoingia au kutoka kwenye bwawa la faragha. Jumbe zinaweza kujumuishwa tu katika malipo yanayofika kwenye anwani ya faragha, na husimbwa fiche.

## Miamala ya Faragha

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash Explained: Zcash Shielded Transactions"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Muamala wa faragha huhamisha ZEC kati ya anwani za faragha. Anwani za faragha huanza na `u` (zilizounganishwa) au `z` (Sapling). Unapotuma miamala ya faragha, wewe na watu unaofanya nao miamala mnaweza kudumisha kiwango cha faragha kisichowezekana kwenye mitandao ya malipo ambayo kwa chaguo-msingi huweka kila kitu hadharani.

Kutuma muamala wa faragha ni rahisi zaidi unapotumia pochi inayotumia mabwawa ya faragha unayopanga kutumia. Kabla ya kutegemea pochi kwa ajili ya faragha, hakikisha kama inasaidia kutuma na kupokea pesa kwa faragha, na kama inatumia bwawa unalopanga kutumia. Unapotoa ZEC kutoka kwenye soko la kubadilishana sarafu, hakikisha kama soko hilo linaunga mkono utoaji wa pesa kupitia anwani za faragha au za uwazi. Ikiwa linaunga mkono tu utoaji wa pesa kupitia anwani za uwazi, hamishia pesa hizo kwenye pochi inayotumia anwani za faragha zinapowasili.

Kutumia miamala ya faragha kutuma na kupokea pesa ndiyo njia bora ya kudumisha faragha na kupunguza hatari ya kufichua data ya malipo.

## Miamala ya Uwazi

Miamala ya uwazi hufanya kazi kwa namna inayofanana na miamala ya Bitcoin. Maelezo ya miamala yanaonekana hadharani kwenye blockchain, ikiwemo anwani na thamani za uwazi. Miamala ya uwazi inapaswa kuepukwa pale faragha inapopewa kipaumbele.

Anwani za uwazi bado zina manufaa katika baadhi ya hali, hasa pale ambapo soko la kubadilishana sarafu au huduma haitumii anwani za faragha. Ukipokea ZEC kwenye anwani ya uwazi, fikiria kuihamishia kwenye bwawa la faragha kabla ya kufanya malipo mengine.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Learn Zcash shielded wallets!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Njia Rahisi ya Kufananisha

Muamala wa uwazi ni kama kadi ya posta. Mfanyakazi wa posta huipeleka, lakini yeyote anayeishika njiani anaweza kusoma ujumbe, kuona aliyeituma na kuona aliyeipokea.

Muamala wa faragha ni kama barua iliyofungwa kwenye bahasha. Huduma ya posta bado huthibitisha kuwa barua halisi yenye stempu halisi imepitia kwenye mfumo, na hakuna anayeweza kughushi barua hiyo au kuituma mara 2. Yaliyomo ndani ya bahasha hubaki kuwa siri kati ya mtumaji na mpokeaji.

Jambo muhimu ni kwamba Zcash inakuwezesha kuamua ni aina ipi ya kutuma, kwa kila malipo.

## Kutuma Malipo ya Faragha

Skrini hutofautiana kulingana na pochi, lakini hatua ni zilezile:

1. **Hakikisha pochi yako imesawazishwa** na imesasishwa.
2. **Bandika au changanua anwani ya mpokeaji.** Anwani iliyounganishwa au ya faragha huficha maelezo ya malipo. Anwani ya uwazi hufanya malipo hayo yawe ya kutoa kutoka faragha.
3. **Weka kiasi** na, ukitaka, ujumbe uliosimbwa fiche.
4. **Kagua ada.** Pochi itakuchagulia ada.
5. **Tuma**, kisha fuatilia hali hadi muamala uthibitishwe.

Kwa malipo yako ya kwanza, tuma kiasi kidogo na uthibitishe kuwa kimefika kabla ya kutuma kiasi kingine.

## Ada za Zcash

Acha pochi yako ihesabu ada ya mtandao, kisha uikague kabla ya kutuma. Ada hulipwa kwa ZEC: **1 ZEC = satoshi 100,000,000**. Ada ikionyeshwa kwa dola za Marekani pia hutegemea kiwango cha ubadilishaji cha ZEC.

### Kwa Nini Malipo Mawili Yanaweza Kuwa na Ada Tofauti

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) huhesabu ada ya kawaida kwa kutumia **vitendo vya kimantiki**, badala ya kutumia asilimia ya kiasi kinachotumwa:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Vitendo vya kimantiki hupima vipengele vya muamala. Kwa mfano, muamala unaotumia Orchard pekee hutumia idadi yake ya vitendo vya Orchard; muamala unaotumia Sapling pekee hutumia idadi kubwa zaidi kati ya matumizi na matokeo yake. Michango kutoka kwenye mabwawa tofauti hujumlishwa. Vipengele vya uwazi huhesabiwa kulingana na ukubwa. Tazama ZIP 317 kwa fomula kamili, ikiwemo Ironwood na Sprout za zamani.

Kwa hiyo, kutumia madokezo mengi madogo yaliyopokelewa au mabwawa kadhaa kunaweza kugharimu zaidi ya malipo rahisi zaidi yenye thamani ileile. Idadi ya wapokeaji peke yake haitoshi kukokotoa ada: chenji na uongezaji wa data ya kujazia pia ni muhimu.

Mifano hii inaanza na idadi ya vitendo vya kimantiki ambayo tayari imekokotolewa:

| Vitendo vya kimantiki | Kwa satoshi 5,000 kwa kila kitendo | Kwa satoshi 1,000 kwa kila kitendo |
| --- | --- | --- |
| 2 | Satoshi 10,000 / 0.0001 ZEC | Satoshi 2,000 / 0.00002 ZEC |
| 3 | Satoshi 15,000 / 0.00015 ZEC | Satoshi 3,000 / 0.00003 ZEC |
| 10 | Satoshi 50,000 / 0.0005 ZEC | Satoshi 10,000 / 0.0001 ZEC |

### Ada Ndogo ya Pembeni Inayotumika

**Imekaguliwa tarehe 11 Novemba 2026:** ZIP 317 inaorodhesha toleo la 2 na [ZIP 2009](https://zips.z.cash/zip-2009) kama mapendekezo. Kabla ya toleo la 2, ada ndogo ya pembeni ni satoshi 5,000. Toleo la 2 linabainisha satoshi 1,000, na hivyo ada ya chini ni satoshi 2,000 badala ya 10,000.

Pendekezo linabainisha urefu wa Mainnet **3,590,000**, unaotarajiwa kufikiwa karibu na tarehe 19 Novemba 2026, na urefu wa Testnet **4,465,026**. Makadirio ya tarehe hayamaanishi kuwa maboresho yataanza kutumika. Kwa pochi, urefu unaohusika ni wa block ambayo muamala unatarajiwa kuchimbwa ndani yake; node hutumia urefu wa block inayofuata. Kagua tena vipimo vilivyounganishwa na maelekezo ya toleo la pochi yako kadiri utekelezaji unavyobadilika.

Usilazimishe mwenyewe ada ya chini kwa sababu tu pendekezo au toleo la programu limeitaja. ZIP 2009 inahitaji node zianze kutumia sera mpya ya usambazaji kabla ya pochi kutumia ada hiyo; node zinazotumia vigezo vya zamani zinaweza kukataa kusambaza muamala wenye ada ya chini. Testnet na Mainnet pia zina urefu tofauti wa kuanza kutumia maboresho.

### Ikiwa Makadirio Yanaonekana Si Sahihi

Hakikisha pochi yako imesasishwa na imesawazishwa. Linganisha ada yake ya mtandao na ada ya kutoa pesa inayotozwa na huduma ya kutuma, kila moja kivyake: makadirio ya huduma si fomula ya ZIP 317. Kwa malipo yanayosubiri, fuata [hatua za utatuzi hapa chini](#troubleshooting-stuck-transactions) kabla ya kutuma tena.

ZIP 317 ni sera ya pochi na node, si kanuni ya makubaliano [consensus] inayohitaji ada hii mahususi. Kulipa ada ya kawaida huboresha uwezekano wa muamala kusambazwa; hakuhakikishi muda wa uthibitishaji.

## Kutatua Miamala Iliyokwama

Muamala wa Zcash si wa mwisho kwa sababu tu unaonekana kwenye pochi yako. Kwa matumizi ya kawaida, huwa wa mwisho baada ya kuchimbwa ndani ya block na kupokea idadi ya kutosha ya uthibitisho kulingana na hali yako. Masoko ya kubadilishana sarafu na huduma zinaweza kuhitaji uthibitisho mwingi zaidi kuliko ule unaoonyeshwa na pochi kwa chaguo-msingi.

Muda wa mwisho wa matumizi ni **urefu wa block**, si kipima muda cha kuhesabu kurudi nyuma. Kwa malipo ya kawaida yenye urefu wa mwisho wa matumizi usio sifuri, urefu huo ni block ya mwisho ambayo muamala unaweza kuchimbwa ndani yake. Kwa mfano, malipo yanayoisha muda wake kwenye urefu wa 3539 yanaweza kujumuishwa kwenye block ya 3539; block ya 3540 itakuwa imechelewa. Urefu wa mwisho wa matumizi wa 0 unamaanisha kuwa malipo ya kawaida hayana muda wa mwisho wa matumizi. Tazama [ZIP 203](https://zips.z.cash/zip-0203).

Muda wa mwisho uliowekwa kama chaguo-msingi si wa jumla. ZIP 203 ilibainisha block 40 baada ya Blossom, takribani dakika 50 kwa muda lengwa wa sekunde 75 kati ya block. Tangu NU7 ilipoanza kutumika tarehe 6 Novemba 2026 (block 3,543,405), muda lengwa kati ya block ni sekunde 25, na ZIP 218 inapendekeza chaguo-msingi la block 120, ambalo bado ni takribani dakika 50 ([ZIP 218](https://zips.z.cash/zip-0218)). Mipangilio na utekelezaji wa pochi unaweza kutofautiana, na muda halisi kati ya block hubadilika. Kagua urefu wa mwisho wa matumizi wa muamala husika badala ya kupima muda kabla ya kuutuma tena.

Kuisha kwa muda wa matumizi hakubatilishi malipo ambayo tayari yamechimbwa wala kuunda muamala wa kurejesha pesa. Ikiwa muamala wa awali uliisha muda wake bila kuchimbwa, haukukamilishwa kwenye on-chain. Huenda pochi yako ikahitaji kusawazishwa kabla ya kuonyesha tena pesa husika kuwa zinaweza kutumika.

Tumia mwongozo huu wa maamuzi kabla ya kutuma tena:

1. **Je, pochi yako inaonyesha kitambulisho cha muamala?**
   - Ikiwa hapana, huenda pochi haijaunda au kusambaza muamala bado. Kagua hali ya usawazishaji, muunganisho wa intaneti, toleo la pochi na ujumbe wowote wa hitilafu.
   - Ikiwa ndiyo, nakili kitambulisho cha muamala na uendelee.
2. **Je, muamala umethibitishwa ndani ya block?**
   - Ikiwa ndiyo, subiri idadi ya uthibitisho inayohitajika na pochi yako, soko la kubadilishana sarafu, mfanyabiashara au huduma.
   - Ikiwa hapana, endelea.
3. **Je, muamala ambao haujachimbwa umepita urefu wake wa mwisho wa matumizi usio sifuri?**
   - Ikiwa hapana, usitume tena malipo yaleyale mwenyewe bado. Muamala wa awali bado unaweza kuthibitishwa.
   - Ikiwa ndiyo, acha pochi isawazishwe na uhakikishe kuwa muamala wa awali haukuchimbwa kwenye urefu huo au kabla yake. Kisha fuata maelekezo ya pochi ya kuunda muamala mbadala ikihitajika.
4. **Je, muamala unaonekana kwenye seva au kichunguzi kimoja lakini si kingine?**
   - Chukulia hili kama tatizo la mwonekano kwenye mtandao, si uthibitisho kuwa muamala umeshindwa. Node tofauti zinaweza kuwa na mitazamo tofauti ya mempool.
   - Subiri, sawazisha pochi yako tena, au badili hadi seva nyingine unayoamini ikiwa pochi yako inaunga mkono hilo.
5. **Je, muamala ulipotea baada ya kuonekana kuwa umethibitishwa?**
   - Mabadiliko mafupi ya mpangilio wa mnyororo yanaweza kuondoa muamala kwa muda kutoka kwenye mnyororo bora zaidi.
   - Subiri block zaidi. Muamala ukirudi, endelea kusubiri uthibitisho. Usiporudi na muda wake wa matumizi ukiisha baadaye, unda muamala mpya.
6. **Je, pochi inakuomba utume tena?**
   - Fuata maelekezo ya sasa ya pochi baada tu ya kuhakikisha kuwa muamala uliotangulia umeisha muda wake, umeshindwa au si halali tena.
   - Ikiwa huna uhakika, wasiliana na usaidizi kabla ya kutuma tena.

## Inayosubiri, Iliyoisha Muda Wake, Iliyoondolewa na Iliyotolewa Kwenye Mnyororo

- **Inasubiri** humaanisha kuwa muamala umeundwa au kusambazwa lakini bado haujachimbwa ndani ya block.
- **Umeisha muda wake** humaanisha kuwa urefu wa mwisho wa matumizi ya muamala umepita. Chini ya ZIP 203, muamala wenye urefu wa mwisho wa matumizi hauwezi kuchimbwa baada ya urefu huo.
- **Umeondolewa** humaanisha kuwa node moja au zaidi hazihifadhi tena muamala kwenye mempool yake. Hili linaweza kusababishwa na kuisha kwa muda wa matumizi, ada ndogo, sera ya mempool, tabia baada ya kuwasha upya au tofauti za usambazaji.
- **Umetolewa kwenye mnyororo** humaanisha kuwa block iliyokuwa na muamala si sehemu tena ya mnyororo bora zaidi. Muamala unaweza kuchimbwa tena baadaye, au kurudi kwenye hali ya kusubiri ikiwa bado ni halali.

## Wakati Ambapo Hupaswi Kutuma Tena

Usitume tena mara moja kwa sababu tu muamala unasubiri, unachelewa au hauonekani kwenye kichunguzi kimoja. Kutuma tena mapema mno kunaweza kusababisha mkanganyiko na, kutegemea jinsi pochi inavyounda malipo mapya, kunaweza kuhatarisha kulipa mara 2.

Subiri au utafute usaidizi kwanza katika hali hizi:

- Muamala una kitambulisho na muda wake haujaisha.
- Seva moja inauonyesha lakini nyingine haiuonyeshi.
- Ulichimbwa hivi karibuni lakini ukapoteza uthibitisho baada ya uwezekano wa mabadiliko ya mpangilio wa mnyororo.
- Huduma inayopokea malipo bado haijamaliza kuhesabu uthibitisho.
- Pochi yako bado inasawazishwa.

Kwa kawaida, ni salama zaidi kutuma tena baada tu ya pochi kuonyesha wazi kuwa muamala umeisha muda wake au umeshindwa, au baada ya usaidizi kuthibitisha kuwa muamala wa awali hauwezi kuthibitishwa.

## Ukaguzi Unaolinda Faragha

Unaweza kukagua hali ya msingi ya muamala bila kufichua maelezo zaidi ya yanayohitajika:

- Kagua kama pochi yako imesawazishwa kikamilifu.
- Kagua kama programu ya pochi imesasishwa.
- Kagua kama muamala una kitambulisho.
- Kagua kama muamala umethibitishwa, unasubiri, umeisha muda wake au umeshindwa.
- Kagua urefu wa sasa wa block na uulinganishe na urefu wa mwisho wa matumizi ya muamala ikiwa pochi yako inauonyesha.
- Kwa miamala ya uwazi, kichunguzi cha block kinaweza kuonyesha muamala wa hadharani, anwani, thamani na uthibitisho.
- Kwa miamala ya faragha, kichunguzi cha block kinaweza kuonyesha kuwa muamala upo, lakini hakiwezi kuonyesha maelezo ya mtumaji, mpokeaji, kiasi au ujumbe yaliyofichwa.

## Mambo Ambayo Hupaswi Kushiriki Hadharani

Usiwahi kuchapisha mambo haya kwenye gumzo la hadharani, mitandao ya kijamii au mfumo wa kufuatilia hitilafu:

- Maneno ya kurejesha pochi au maneno ya kurejesha akaunti
- Ufunguo wa kutumia pesa, ufunguo wa faragha au nakala rudufu ya pochi
- Full Viewing Key
- Picha za skrini zinazoonyesha salio, anwani kamili, jumbe, misimbo ya QR au maelezo ya akaunti ya soko la kubadilishana sarafu
- Hati za utambulisho binafsi au kumbukumbu za kurejesha akaunti

Kitambulisho cha muamala kiko hadharani kwenye mnyororo, lakini bado kinaweza kuunganisha swali lako la usaidizi na utambulisho wako. Ikiwa faragha ni muhimu kwako, kishiriki tu kupitia njia ya usaidizi unayoamini.

## Taarifa Zinazohitajika na Timu za Usaidizi

Unapoomba msaada kutoka kwa usaidizi wa pochi, soko la kubadilishana sarafu au huduma, shiriki tu taarifa muhimu kwa kiwango cha chini:

- Jina la pochi au huduma
- Toleo la programu na mfumo endeshi
- Kama muamala ni wa faragha, wa uwazi, au kati ya anwani za faragha na za uwazi
- Kitambulisho cha muamala, ikiwa uko tayari kukishiriki
- Takribani muda uliotuma
- Kama pochi imesawazishwa kikamilifu
- Hali ya sasa inayoonyeshwa na pochi
- Ujumbe kamili wa hitilafu, baada ya kuondoa data ya faragha
- Picha ya skrini ambayo salio, anwani, jumbe na maelezo ya akaunti yamefichwa

Timu za usaidizi hazihitaji maneno ya kurejesha pochi, ufunguo wa kutumia pesa, ufunguo wa faragha au Full Viewing Key.

## Makosa ya Kawaida

- **Kudhani kuwa pochi yoyote inayoorodhesha ZEC inaweza kuitumia kutuma pesa kwa faragha.** Pochi nyingi zinazotumia sarafu nyingi huunga mkono upande wa uwazi wa Zcash pekee. Kagua mabwawa yanayotumiwa na pochi kabla ya kuitegemea kwa ajili ya faragha. Ukurasa wa [Pochi](https://zechub.wiki/using-zcash/wallets) unaorodhesha taarifa hii kwa kila chaguo.
- **Kutoa pesa kwenda kwenye anwani ya uwazi na kuziacha hapo.** Utoaji wenyewe uko hadharani, na kila uhamisho wa baadaye kutoka kwenye anwani hiyo pia hubaki hadharani. Hamishia pesa hizo kwenye bwawa la faragha zinapowasili.
- **Kuchukulia faragha kama kitu unachowasha mara moja tu.** Kila muamala ni chaguo tofauti. Kutuma pesa kwa faragha leo hakubatilishi malipo ya uwazi uliyofanya wiki iliyopita.
- **Kutumia tena anwani ya uwazi kwa kila kitu.** Kwa kuwa shughuli za uwazi huonekana daima, kutumia tena anwani moja huunganisha hatua kwa hatua malipo ambayo hayakuwa na sababu ya kuhusishwa.
- **Kutuma kwa kutumia ada-msingi iliyopitwa na wakati.** Pochi ambazo hazijatumia ZIP 317 bado zinaweza kutuma ada ile ya zamani isiyobadilika, na hivyo kuacha muamala bila uthibitisho.
- **Kutuma tena kabla muda haujaisha.** Muamala unaosubiri bado unaweza kuthibitishwa hadi muda wake uishe. Kagua hali ya muda wa mwisho wa matumizi kabla ya kuunda malipo mengine.

## Dokezo

Tafadhali kumbuka kuwa njia salama zaidi ya kutumia ZEC ni kutumia miamala ya faragha kila wakati mtumaji, mpokeaji, pochi na huduma zote zinaunga mkono matumizi hayo. Baadhi ya pochi na masoko ya kubadilishana sarafu hutumia [anwani zilizounganishwa](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), zinazoweza kuunganisha aina mbalimbali za wapokeaji wa Zcash kwenye anwani moja.

## Nyenzo

- [ZIP 203: Kuisha kwa Muda wa Matumizi ya Muamala](https://zips.z.cash/zip-0203)
- [ZIP 317: Mfumo wa Ada ya Uhamisho wa Uwiano](https://zips.z.cash/zip-0317)
- [Zcash ZIP](https://zips.z.cash/)

## Kurasa Zinazohusiana

- [Pochi](/using-zcash/wallets) - ni pochi zipi zinazotumia utumaji wa faragha, na zipi zinatumia anwani za uwazi pekee
- [Ufichuzi wa malipo](/zcash-tech/payment-disclosures) - jinsi mtumaji anavyoweza kuthibitisha maelezo aliyochagua kuhusu malipo moja ya faragha
- [Mabwawa ya Faragha](/using-zcash/shielded-pools) - Sapling na Orchard, mabwawa ambamo pesa zako za faragha huhifadhiwa
- [Jumbe](/using-zcash/memos) - jumbe zilizosimbwa fiche zinazoweza kuambatana na muamala wa faragha
- [Anwani za Masoko ya Uwazi](/using-zcash/transparent-exchange-addresses) - anwani za TEX na sababu zinazofanya masoko ya kubadilishana sarafu kuzitumia
- [Masoko ya Kubadilishana Sarafu Yanayohifadhi Pesa](/using-zcash/custodial-exchanges) - ni masoko yapi ya kubadilishana sarafu yanayotumia utoaji wa pesa kupitia anwani za faragha

## Kigeuzi cha ZEC kwenda ZAT
