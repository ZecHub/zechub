# Maswali Yanayoulizwa Mara kwa Mara

Orodha ya maswali yanayoulizwa mara nyingi zaidi kuhusu Zcash. Kwa utatuzi wa matatizo ya mteja wa Zcash, tafadhali tazama [mwongozo rasmi wa utatuzi wa matatizo](https://zcash.readthedocs.io/en/latest/rtd_pages/troubleshooting_guide.html).

## Majibu ya haraka

<FaqGlance items='[{"label":"Buy ZEC","text":"On exchanges, DEXs or swap platforms.","href":"#how-can-i-acquire-zcash"},{"label":"Privacy","text":"Shielded transactions hide sender, amount and recipient.","href":"#is-zcash-really-private"},{"label":"zcashd","text":"Retired. Run Zebra, Zaino and Zallet instead.","href":"#zcashd-stopped-working-what-do-i-run-now"},{"label":"Ironwood","text":"Live since 28 July 2026. Shielded funds may need to move.","href":"#what-is-ironwood-and-do-i-need-to-do-anything"}]' />

## Mambo ya msingi

<FaqItem q="What is Zcash?">

Zcash ni sarafu ya kidijitali yenye miamala ya haraka, ya siri na ada [fees] ndogo. Faragha [privacy] ndiyo sifa kuu ya Zcash. Ilianzisha matumizi ya mathibitisho ya maarifa sifuri [zero-knowledge proofs] kwa ajili ya kusimba fiche miamala yote.

Kuna pochi [wallet] kadhaa zinazopatikana kwa malipo ya papo hapo, ya simu, salama na ya faragha: [Pochi](/using-zcash/wallets) [wallets]

</FaqItem>

<FaqItem q="How can I acquire Zcash?">

Unaweza kununua ZEC kwenye [masoko ya kubadilishana sarafu yanayohifadhiwa na mtu mwingine](/using-zcash/custodial-exchanges), [DEX](/using-zcash/dex) au [majukwaa ya kati ya kubadilisha sarafu](/using-zcash/centralized-swaps).

Pia unaweza kununua Zcash moja kwa moja kutoka kwa mtu mwingine au kuipata kupitia uchimbaji.

</FaqItem>

<FaqItem q="What is the difference between Zcash and other cryptocurrencies?">

Zcash ina faragha zaidi kwa kiwango cha msingi kuliko Bitcoin au Ethereum. Inatoa muda mfupi wa block (sekunde 25 tangu NU7 ianze kutumika mnamo Novemba 2026, chini kutoka sekunde 75), ada ndogo na maboresho ya mara kwa mara.

Watumiaji wanaweza kuchagua kati ya miamala **ya uwazi** au **ya faragha**. Kwa maelezo zaidi tazama [Mfumo Ekolojia wa Faragha](https://electriccoin.co/blog/shielded-ecosystem).

</FaqItem>

<FaqItem q="Is Zcash really Private?">

**Ndiyo.** Zcash husimba fiche data ya mtumaji, kiasi na mpokeaji kwa miamala ya faragha [shielded].

Zcash **haifanyi** yafuatayo:

- Kusimba fiche miamala ya saini nyingi (muunganisho wa FROST unasubiri)
- Kulinda dhidi ya ulinganishaji na miamala ya uwazi
- Kuficha anwani za IP

Soma zaidi: [Mfumo Ekolojia wa Faragha](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)

</FaqItem>

<FaqItem q="How is the Zcash protocol governed?">

Itifaki inasimamiwa kupitia mchakato wa **Zcash Pendekezo la Uboreshaji (ZIP)**. Mtu yeyote anaweza kuwasilisha rasimu ya ZIP. Rasimu hujadiliwa na jumuiya, kisha hukubaliwa au kukataliwa na wahariri wa ZIP:

- [Daira Hopwood](https://twitter.com/feministPLT) (Electric Coin Company)
- [Deirdre Connolly](https://twitter.com/durumcrustulum) (Zcash Foundation)

Maamuzi huandikwa katika vipimo na kuridhiwa on-chain mtandao unapoyakubali.

</FaqItem>

## Kutuma na kupokea

<FaqItem q="Where is my Transaction?">

Kwanza soma [mwongozo wetu wa vivinjari vya block](/guides/blockchain-explorers). Kisha angalia [Zcash Kivinjari cha Block](https://mainnet.zcashexplorer.app).

Hakuna muda maalum wa kuisha wa dakika 25 wala kipima muda cha kurejesha fedha kiotomatiki. Angalia urefu wa kuisha uliorekodiwa na pochi yako na kama malipo ya awali yalichimbwa. Ikiisha muda wake bila kuchimbwa, haikukamilika on-chain; kuisha kwa muda hakuanzishi muamala wa kurejesha fedha. Ruhusu pochi isawazishe data kabla ya kufuata mwongozo wake wa kujaribu tena. Tazama [utatuzi wa matatizo ya miamala](/using-zcash/transactions#troubleshooting-stuck-transactions) na [ZIP 203](https://zips.z.cash/zip-0203).

**Sababu za kawaida zinazoweza kufanya muamala usionekane:**

- Kukatika kwa muunganisho
- Ada ya muamala kuwa ndogo mno
- Msongamano wa mtandao
- Ingizo nyingi mno za uwazi (ukubwa mkubwa mno)

**Vidokezo vya kufanikiwa:**

- Tumia muunganisho thabiti
- Lipa ada ya kawaida (au zaidi ili muamala upewe kipaumbele)
- Subiri kisha ujaribu tena baadaye
- Tumia maingizo machache ili kupunguza ukubwa wa muamala

</FaqItem>

## Programu na maboresho

<FaqItem q="zcashd stopped working, what do I run now?">

zcashd imeacha kutumika. Toleo la 6.20.0 lilijizima lenyewe kwenye block 3417100 tarehe 18 Julai 2026, na halikuwahi kuauni Ironwood (NU6.3), kwa hiyo hakuna toleo jipya zaidi la kuboresha hadi kwake.

Badala yake, tumia mkusanyiko wa Z3. Programu tatu zinagawana kazi ambayo zcashd ilikuwa ikifanya peke yake:

- **[Zebra](/zcash-tech/zebra-full-node)** huthibitisha mnyororo
- **[Zaino](/zcash-tech/zaino)** huuwekea faharasa na kutoa data ya pochi
- **[Zallet](/zcash-tech/zallet)** huhifadhi fedha zako

[Zakura](/zcash-tech/zakura-node) ni full node mbadala. Pia huendesha zcashd juu yake yenyewe, jambo linalosaidia ikiwa programu nyingine bado zinatarajia kiolesura cha zamani.

Anza na [mwongozo wa uhamishaji](/guides/migration-guide-zcashd-to-zebrad-zallet).

</FaqItem>

<FaqItem q="How do I move my zcashd wallet to Zallet?">

Zallet huhamisha pochi ya `wallet.dat` iliyopo, kwa hiyo unaendelea kuwa na fedha na anwani zako.

Hifadhi nakala ya `wallet.dat` kwanza, kisha ufuate [mwongozo wa uhamishaji](/guides/migration-guide-zcashd-to-zebrad-zallet). Hifadhi nakala hiyo hadi uthibitishe salio lako katika Zallet.

[Zalletrejeleo la haraka](/using-zcash/zallet-quick-reference-guide) linajumuisha amri za matumizi ya kila siku baada ya kuhamia.

</FaqItem>

<FaqItem q="What is Ironwood, and do I need to do anything?">

Ironwood ni uboreshaji wa mtandao NU6.3, ambao umekuwa ukitumika kwenye mainnet tangu block 3,428,143 ya tarehe 28 Julai 2026. Unaongeza bwawa la faragha lililojengwa kwa kutumia mzunguko uliosahihishwa na kufunga bwawa la zamani la [Orchard](/using-zcash/shielded-pools), ili mtu yeyote aweze kuthibitisha kuwa hakuna ZEC iliyoghushiwa.

**Ikiwa una fedha za faragha, huenda zikahitaji kuhamishwa.** Thamani hutoka kwenye Orchard kupitia [turnstile](/zcash-tech/the-turnstile) pekee, na pochi hushughulikia uhamishaji huo kwa nyakati na njia tofauti. Wasiliana na mtoa huduma wa pochi yako kabla ya kuhamisha chochote wewe mwenyewe.

Soma [Ironwood](/zcash-tech/ironwood) ili ujue kilichobadilika na sababu zake.

</FaqItem>

<FaqItem q="Which full node should I run?">

**[Zebra](/zcash-tech/zebra-full-node)** ndiyo mbadala wa moja kwa moja wa zcashd na ndiyo node ambayo mwongozo wa uhamishaji unadhania utatumia. Ichague isipokuwa uwe na sababu ya kufanya vinginevyo.

**[Zakura](/zcash-tech/zakura-node)** ni utekelezaji mwingine unaolenga kuongeza uwezo, wenye usawazishaji wa haraka zaidi na upogoaji asilia wa block. Ichague ikiwa unahitaji vipengele hivyo, au ikiwa unategemea programu ambayo bado huwasiliana na zcashd.

Zote mbili huthibitisha mnyororo uleule, kwa hiyo hili ni chaguo la kiutendaji, si la makubaliano.

</FaqItem>

<FaqItem q="Where do I look up a term from a release note?">

Tazama [Zcash Maktaba](/glossary-and-faqs/zcash-library). Inajumuisha programu za node na pochi, mabwawa ya faragha na nambari za ZIP zinazotumika mara nyingi.

</FaqItem>

## Baadhi ya dhana potofu za kawaida

| Dhana potofu | Jibu sahihi |
| --- | --- |
| Je, Zcash ni sarafu ya kati? | Hapana. Mkataba wa chapa ya biashara huzuia Zcash Foundation au ECC kuchukua hatua kinyume na makubaliano ya jumuiya. Ugatuzi wa utawala umethibitishwa (tazama [Messari ripoti](https://messari.io/report/decentralizing-zcash)). Kura za maoni za jumuiya, ZecHub na Zcash Foundation A/V Club zote huwezesha ushiriki mpana. |
| Je, Zcash ina mlango wa nyuma? | Hapana. Si Zcash wala programu yoyote ya kriptografia tuliyounda iliyo na mlango wa nyuma, na haitakuwa nao kamwe. |
| Je, Zcash inadhibitiwa na shirika la kibiashara? | Si kweli. Ingawa tunashirikiana na makampuni katika utafiti, Zcash imeendelea kujitolea kwa ugatuzi. Mashirika kadhaa huru hushirikiana ili kuendeleza kujihifadhi fedha mwenyewe na haki za faragha. |
| Zcash ina faragha ndogo ikilinganishwa na sarafu nyingine za faragha | Hapana. Faragha ya mtindo wa Monero/Grin hutegemea vishawishi (vinavyoweza kushindwa). Zcash husimba fiche data yote ya miamala ya faragha, kwa hiyo kila muamala kwenye bwawa hauwezi kutofautishwa na mingine. Tazama [Faragha Haitoshi?](https://electriccoin.co/blog/not-private-enough-mixers-and-decoys-wont-protect-you-for-long/). |

**Ilisasishwa mara ya mwisho:** Oktoba 2026  
**Ungependa kuchangia?** [Hariri ukurasa huu kwenye GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/FAQ.md)
