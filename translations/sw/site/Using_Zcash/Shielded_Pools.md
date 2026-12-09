<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Mabwawa ya Thamani [Value Pools]

## Kwa kifupi

- Zcash ina **mabwawa matano ya thamani**: Uwazi, Sprout, Sapling, Orchard na Ironwood.
- **Ironwood** ndilo bwawa jipya zaidi la faragha [shielded]. Liliwezeshwa pamoja na NU6.3 tarehe 28 Julai 2026 kwenye block 3,428,143, na thamani mpya ya faragha huwekwa humo.
- **Orchard** ni **kwa matumizi pekee**: hakuna thamani mpya inayoweza kuingia humo, na fedha ambazo tayari zimo humo zinaweza kutumika na kuhamishwa hadi Ironwood.
- **Sapling** (anwani zinazoanza na `zs`) bado inakubaliwa na kuungwa mkono kwa upana.
- **Sprout** ndilo bwawa asilia la faragha kutoka mwaka 2016. Pochi mpya zaidi hulenga Sapling na Ironwood.
- Anwani za **Uwazi** (`t...`) hufanya kazi kama Bitcoin: kila kitu kiko wazi kwa umma.
- Kuhamisha thamani kati ya mabwawa ni jambo la umma na huhesabiwa na turnstile. Malipo ya faragha zaidi hubaki ndani ya bwawa la faragha.

## Bwawa la thamani ni nini?

Zcash huhifadhi fedha katika mifumo tofauti ya uhasibu inayoitwa **mabwawa ya thamani**. Kila bwawa lina kanuni zake za kriptografia na sifa zake za faragha. Itifaki hufuatilia kiasi cha thamani kilicho katika kila bwawa na hukagua kila uhamisho kati yake, ili hitilafu katika bwawa moja isiweze kuunda sarafu katika bwawa jingine.

| Bwawa | Faragha | Maelezo |
| --- | --- | --- |
| Uwazi | Hakuna | Ni ya umma, kama Bitcoin. Anwani huanza na `t`. |
| Sprout | Ya faragha | Bwawa asilia, lililozinduliwa tarehe 28 Oktoba 2016. |
| Sapling | Ya faragha | Lilianzishwa tarehe 28 Oktoba 2018. Anwani huanza na `zs`. |
| Orchard | Ya faragha | Liliwezeshwa tarehe 31 Mei 2022 pamoja na NU5. Baada ya Ironwood, lilitumika kwa matumizi pekee. |
| Ironwood | Ya faragha | Liliwezeshwa tarehe 28 Julai 2026 pamoja na NU6.3. Humo ndimo thamani mpya ya faragha huwekwa. |

Ni nadra sana kuchagua bwawa mwenyewe. **Anwani iliyounganishwa [unified address]** (`u1...`) hujumuisha wapokeaji kadhaa, na pochi yako huchagua bwawa linalofaa kwa kila malipo.

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Mchoro wa 1: Mabwawa matatu ya faragha (Sprout, Sapling na Orchard) hadi tarehe 29 Oktoba 2025, kabla ya kuwezeshwa kwa Ironwood

## Mabwawa

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood liliwezeshwa tarehe 28 Julai 2026 kwenye block 3,428,143 kama sehemu ya uboreshaji wa mtandao wa NU6.3.

Lipo kwa sababu udhaifu ulipatikana katika mfumo wa kuthibitisha wa Orchard mwezi Mei 2026. Hakuna ushahidi kwamba udhaifu huo uliwahi kutumiwa vibaya, lakini dosari hiyo ilimaanisha kwamba mathibitisho pekee hayangeweza kuonyesha kuwa kiasi cha fedha za faragha kilikuwa sahihi. Badala ya kurekebisha mfumo uliopo, mtandao uliunda bwawa jipya lenye mzunguko uliorekebishwa na kuhamisha thamani kupitia turnstile inayohesabu kila sarafu hadharani. Uhasibu huo hurejesha uhakikisho kwamba kiasi cha fedha za faragha kinaungwa mkono kikamilifu.

Ironwood hutumia tena modeli ya Action ya Orchard na mathibitisho ya Halo 2, hivyo hufanya kazi kwa njia ileile katika matumizi ya kila siku. Kuna mambo mawili mapya:

- Miamala hutumia umbizo la v6.
- Madokezo ya Ironwood yanaweza **kurejeshwa kwa kutumia kompyuta za quantum** chini ya [ZIP 2005](https://zips.z.cash/zip-2005): rekodi ya sarafu iliyo kwenye blockchain hubaki kurejesheka iwapo kompyuta ya quantum ya siku zijazo itavunja kriptografia ya sasa. Hii ni njia ya kurejesha, si upinzani dhidi ya quantum, na haitumiki kwa mabwawa ya zamani.

Huhitaji anwani mpya. Tazama [Ironwood](/zcash-tech/ironwood) ili kupata maelezo kuhusu uboreshaji wenyewe.

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Mchoro wa 2: Bwawa la Orchard hadi tarehe 29 Oktoba 2025, kabla ya kuwezeshwa kwa Ironwood

Orchard liliwezeshwa tarehe 31 Mei 2022 pamoja na uboreshaji wa mtandao wa NU5. Lilianzisha itifaki ya faragha isiyokuwa na usanidi unaoaminika, iliyotumia **Actions** badala ya pembejeo na matokeo tofauti ya faragha, na likawa bwawa kuu linalotumiwa na anwani zilizounganishwa.

Tangu Ironwood kuwezeshwa, **Orchard hutumika kwa matumizi pekee**. Hakuna thamani mpya inayoweza kuingia humo. Fedha ambazo tayari zimo humo bado zinaweza kutumika, na huhamishwa hadi Ironwood kupitia turnstile. Pochi hushughulikia uhamisho huo, na nyingi hukuruhusu kudhibiti kasi yake. Kila uhamisho wa thamani kutoka Orchard huonyesha kiasi chake kwenye blockchain, kwa hiyo jinsi pochi inavyogawa na kupanga muda wa uhamisho ni muhimu kwa faragha.

Ikiwa una fedha katika Orchard, tazama [Ironwood](/zcash-tech/ironwood) ili kujua maana ya uhamishaji huo katika matumizi halisi.

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Mchoro wa 3: Bwawa la Sapling hadi tarehe 29 Oktoba 2025, kabla ya kuwezeshwa kwa Ironwood

[Sapling](https://z.cash/upgrade/sapling) ilianzishwa tarehe 28 Oktoba 2018. Ilifanya miamala ya faragha iweze kufanyika kwa kasi inayofaa kwa matumizi ya kawaida, ilhali miamala ya Sprout ilikuwa ya polepole na ilihitaji kazi nyingi kuundwa.

Mambo yaliyoongezwa na Sapling:

- Uundaji wa miamala ya faragha ulio wa haraka zaidi.
- Funguo za kutazama [viewing keys], ili uweze kuonyesha shughuli zinazoingia na kutoka bila kufichua ufunguo wako wa kutumia pesa.
- Funguo tofauti zinazowezesha hardware wallet kusaini miamala ya faragha.

Anwani za Sapling huanza na `zs`. Sapling haiathiriwi na Orchard kutumika kwa matumizi pekee: bado inakubali fedha, na pochi za faragha huiunga mkono.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Mchoro wa 4: Bwawa la Sprout hadi tarehe 29 Oktoba 2025, kabla ya kuwezeshwa kwa Ironwood

Sprout ilikuwa itifaki ya kwanza ya faragha ya maarifa sifuri [zero-knowledge] iliyo wazi na isiyohitaji ruhusa. Ilizinduliwa tarehe 28 Oktoba 2016, na anwani zake huanza na `zc`. Jina hilo lilisisitiza kwamba programu hiyo ilikuwa changa na bado inakua.

Sprout pia lilikuwa bwawa lililotumiwa wakati wa [kipindi cha uchimbaji chenye mwanzo wa polepole](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/), kilichochangia kuamua jinsi ZEC ilivyosambazwa mwanzoni.

Matumizi ya faragha yalipoongezeka, Sprout ilionekana kuwa ya polepole na yenye uwezo mdogo wa faragha na kupanua uwezo, jambo lililopelekea uboreshaji wa Sapling. Ikiwa bado una fedha katika Sprout, zihamishe hadi bwawa jipya zaidi ukitumia pochi inayoliunga mkono.

<h3 id="transparent" class="text-3xl font-bold my-4">Uwazi</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Mchoro wa 5: Bwawa la Uwazi hadi tarehe 29 Oktoba 2025, kabla ya kuwezeshwa kwa Ironwood

Bwawa la uwazi si la faragha. Anwani zake huanza na `t`, na miamala yake hufanya kazi kama ya Bitcoin: usaidizi wa saini nyingi, anwani za umma, na mtumaji, mpokeaji na kiasi vyote huonekana kwenye blockchain.

Masoko mengi ya kubadilishana sarafu ya kati hutumia anwani za uwazi kwa amana na utoaji wa ZEC, kwa hiyo malipo yanayopitia mojawapo ya anwani hizo huwa wazi kwa umma upande huo. Kuunda miamala ya faragha kunahitaji ukokotoaji zaidi kuliko kuunda miamala ya uwazi, ndiyo sababu baadhi ya huduma bado huchagua anwani za uwazi.

## Kuhamisha thamani kati ya mabwawa

| Uhamisho | Jina | Faragha |
| --- | --- | --- |
| Kutoka faragha hadi faragha | z hadi z | Faragha zaidi. Mtumaji, mpokeaji na kiasi hubaki vimefichwa. |
| Kutoka faragha hadi uwazi | Kuondoa faragha | Kiasi na mpokeaji wa uwazi huonekana kwenye on-chain. |
| Kutoka uwazi hadi faragha | Kuweka faragha | Upande wa uwazi huonekana, na kiasi kilichohamishwa pia huonekana. |
| Kutoka uwazi hadi uwazi | t hadi t | Wazi kabisa kwa umma. |

Ili kupata faragha imara, hifadhi fedha zako katika bwawa la faragha na utume kutoka bwawa la faragha hadi jingine kila inapowezekana.

## Orchard hadi Ironwood

Orchard limefungwa kwa amana mpya, na thamani iliyokuwamo humo tayari huhamishwa hadi Ironwood kupitia turnstile. Unaweza kufuatilia jumla katika [ironwood.live](https://ironwood.live/).

Hii ina maana gani kwako:

1. **Shughuli mpya za faragha** huingia Ironwood moja kwa moja. Huhitaji kufanya chochote.
2. **Fedha zilizopo za Orchard** zinahitaji kuhamishwa. Pochi zinazotumia Ironwood hukufanyia hivyo, kwa kawaida katika hatua kadhaa.
3. **Sapling haiathiriwi.** Ni Orchard pekee iliyofungwa.
4. **Turnstile huhesabu kila uvukaji**, na hilo huonyesha kwamba hakuna sarafu iliyobuniwa njiani.

> **Jambo moja la kuzingatia kuhusu faragha.** Turnstile huchapisha *kiasi* kinachohamishwa kati ya mabwawa, pamoja na urefu wa block. Mtumaji na mpokeaji hubaki wamefichwa, lakini kiasi cha kipekee kinaweza kuhusishwa nawe. Ndiyo maana pochi huhamisha fedha kwa hatua na kutumia madhehebu ya kawaida badala ya kuhamisha salio lote kwa mara moja kwa kiasi kinachotambulika. Acha pochi yako iamue kasi, na ufikirie kutumia Tor au VPN ili anwani yako ya IP isihusishwe na kiasi unachohamisha.

Tazama [Turnstile](/zcash-tech/the-turnstile) ili kujua jinsi uhasibu unavyofanya kazi.

## Makosa ya kawaida

- **Kutuma kutoka anwani ya t kwenda anwani nyingine ya t.** Muamala huo uko wazi kabisa kwa umma. Weka fedha kwenye bwawa la faragha kwanza.
- **Kudhani kwamba Orchard bado inakubali fedha.** Limekuwa la matumizi pekee tangu tarehe 28 Julai 2026. Thamani inaweza kutoka, lakini hakuna mpya inayoingia.
- **Kuchanganya Sapling na anwani zilizounganishwa.** Anwani za Sapling huanza na `zs`. Anwani zilizounganishwa huanza na `u1` na hujumuisha wapokeaji kadhaa, kwa hiyo bwawa litakalopokea malipo yako hutegemea wapokeaji waliomo kwenye anwani hiyo.
- **Kuacha fedha katika Sprout.** Zihamishe hadi bwawa jipya zaidi.
- **Kutarajia kwamba uhamishaji hautaonekana.** Kiasi kinachopita kwenye turnstile kiko wazi kwa umma, ingawa mtumaji na mpokeaji hawaonekani.
- **Kudhani kwamba kuweka fedha kwenye bwawa la faragha kunazifanya ziwe za faragha kikamilifu.** Kitendo cha kuweka fedha humo huonekana kwenye on-chain. Kinachotokea baadaye ndani ya bwawa la faragha hakionekani.

## Kurasa zinazohusiana

- [Ironwood](/zcash-tech/ironwood): uboreshaji uliounda bwawa jipya zaidi
- [Turnstile](/zcash-tech/the-turnstile): jinsi uhamishaji wa thamani kati ya mabwawa unavyokaguliwa
- [Pochi](/using-zcash/wallets): pochi zinazotumia mabwawa mbalimbali
- [Miamala](/using-zcash/transactions): jinsi ya kutuma miamala ya faragha
- [Kununua ZEC](/using-zcash/buying-zec): jinsi ya kupata ZEC kabla ya kuitumia katika mabwawa
- [zk-SNARKs](/zcash-tech/zk-snarks): kriptografia inayotumika katika mabwawa ya faragha
- [Zcash Misingi](/start-here/what-is-zec-and-zcash): maelezo ya msingi kuhusu faragha ya Zcash
