<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zcash Mabwawa ya Thamani 

## Kwa Ufupi

- Zcash ina **mabwawa matano ya thamani**: Uwazi, Sprout, Sapling, Orchard na Ironwood.
- **Ironwood** ndilo bwawa jipya zaidi la faragha. Liliwashwa pamoja na NU6.3 tarehe 28 Julai 2026 katika block 3,428,143, na thamani mpya ya faragha huwekwa humo.
- **Orchard** ni **la matumizi pekee**: hakuna thamani mpya inayoweza kuingia humo, na fedha zilizopo humo zinaweza kutumika na kuhamishiwa kwenye Ironwood.
- **Sapling** (anwani zinazoanza na `zs`) bado inakubaliwa na inaungwa mkono na huduma nyingi.
- **Sprout** ndilo bwawa la awali la faragha kutoka mwaka 2016. Pochi mpya zaidi hulenga Sapling na Ironwood.
- Anwani za **Uwazi** (`t...`) hufanya kazi kama Bitcoin: kila kitu huonekana hadharani.
- Kuhamisha thamani kati ya mabwawa huonekana hadharani na huhesabiwa na turnstile. Malipo yenye faragha zaidi hubaki ndani ya bwawa la faragha.

## Bwawa la thamani ni nini?

Zcash huhifadhi fedha katika mifumo tofauti ya uhasibu inayoitwa **mabwawa ya thamani**. Kila bwawa lina kanuni zake za kriptografia na sifa zake za faragha. Itifaki hufuatilia kiasi cha thamani kilicho katika kila bwawa na hukagua kila uhamisho kati yake, kwa hivyo hitilafu katika bwawa moja haiwezi kuunda sarafu katika bwawa jingine.

| Bwawa | Faragha | Maelezo |
| --- | --- | --- |
| Uwazi | Hakuna | Huonekana hadharani, kama Bitcoin. Anwani huanza na `t`. |
| Sprout | Ya faragha | Bwawa la awali, lililozinduliwa tarehe 28 Oktoba 2016. |
| Sapling | Ya faragha | Lilianzishwa tarehe 28 Oktoba 2018. Anwani huanza na `zs`. |
| Orchard | Ya faragha | Liliwashwa tarehe 31 Mei 2022 pamoja na NU5. Ni la matumizi pekee tangu Ironwood. |
| Ironwood | Ya faragha | Liliwashwa tarehe 28 Julai 2026 pamoja na NU6.3. Humo ndimo thamani mpya ya faragha huwekwa. |

Si mara nyingi unapochagua mwenyewe bwawa. **Anwani iliyounganishwa** (`u1...`) huunganisha wapokeaji kadhaa, na pochi yako huchagua bwawa linalofaa kwa kila malipo.

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Mchoro 1: Mabwawa matatu ya faragha (Sprout, Sapling na Orchard) hadi tarehe 29 Oktoba 2025, kabla ya Ironwood kuwashwa

## Mabwawa

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood liliwashwa tarehe 28 Julai 2026 katika block 3,428,143 kama sehemu ya uboreshaji wa mtandao wa NU6.3.

Lipo kwa sababu udhaifu ulipatikana katika mfumo wa uthibitishaji wa Orchard mwezi Mei 2026. Hakuna ushahidi kwamba udhaifu huo uliwahi kutumiwa, lakini dosari hiyo ilimaanisha kuwa mathibitisho pekee hayangeweza kuonyesha kwamba usambazaji wa faragha ulikuwa sahihi. Badala ya kurekebisha bwawa lililopo, mtandao uliunda bwawa jipya lenye mzunguko uliorekebishwa na kuhamisha thamani kupitia turnstile inayohesabu kila sarafu hadharani. Uhasibu huo unarejesha hakikisho kwamba usambazaji wa faragha unaungwa mkono kikamilifu.

Ironwood hutumia tena muundo wa Action wa Orchard na mathibitisho ya Halo 2, kwa hivyo hufanya kazi vivyo hivyo katika matumizi ya kila siku. Mambo mawili ni mapya:

- Miamala hutumia umbizo la v6.
- Madokezo ya Ironwood yanaweza **kurejeshwa kwa kompyuta za quantum** chini ya [ZIP 2005](https://zips.z.cash/zip-2005): rekodi ya sarafu iliyo kwenye on-chain hubaki kurejesheka ikiwa kompyuta ya quantum ya baadaye itavunja kriptografia ya leo. Hii ni njia ya kurejesha, si upinzani dhidi ya quantum, na haitumiki kwa mabwawa ya zamani.

Huhitaji anwani mpya. Tazama [Ironwood](/zcash-tech/ironwood) kuhusu uboreshaji wenyewe.

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Mchoro 2: Bwawa la Orchard hadi tarehe 29 Oktoba 2025, kabla ya Ironwood kuwashwa

Orchard liliwashwa tarehe 31 Mei 2022 pamoja na uboreshaji wa mtandao wa NU5. Lilianzisha itifaki ya faragha[](/zcash-tech/orchard) isiyohitaji usanidi unaoaminika, inayotegemea **Actions** badala ya pembejeo na matokeo tofauti ya faragha, na likawa bwawa kuu linalotumiwa na anwani zilizounganishwa.

Tangu Ironwood ilipowashwa, **Orchard ni la matumizi pekee**. Hakuna thamani mpya inayoweza kuingia humo. Fedha zilizopo humo bado zinaweza kutumika, na huhamishiwa kwenye Ironwood kupitia turnstile. Pochi hushughulikia uhamisho huo, na nyingi hukuwezesha kudhibiti kasi yake. Kila uhamisho kutoka Orchard huonyesha kiasi chake kwenye blockchain, kwa hiyo jinsi pochi inavyogawa na kupanga muda wa uhamisho ni muhimu kwa faragha.

Ikiwa una fedha za Orchard, tazama [Ironwood](/zcash-tech/ironwood) ili kuelewa maana ya uhamishaji huo kwa vitendo.

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Mchoro 3: Bwawa la Sapling hadi tarehe 29 Oktoba 2025, kabla ya Ironwood kuwashwa

[Sapling](https://z.cash/upgrade/sapling) ilianzishwa tarehe 28 Oktoba 2018. Ilifanya miamala ya faragha iwe ya haraka vya kutosha kwa matumizi ya kawaida, ilhali miamala ya Sprout ilikuwa ya polepole na ilihitaji rasilimali nyingi kuunda.

Mambo ambayo Sapling iliongeza:

- Uundaji wa miamala ya faragha kwa kasi zaidi.
- Funguo za kutazama, ili uweze kuonyesha shughuli zinazoingia na kutoka bila kufichua ufunguo wako wa kutumia pesa.
- Funguo tofauti zinazowezesha hardware wallet kusaini miamala ya faragha.

Anwani za Sapling huanza na `zs`. Sapling haiathiriwi na Orchard kuwa la matumizi pekee: bado linapokea fedha, na pochi za faragha zinaiunga mkono.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Mchoro 4: Bwawa la Sprout hadi tarehe 29 Oktoba 2025, kabla ya Ironwood kuwashwa

Sprout ulikuwa itifaki ya kwanza ya faragha ya maarifa sifuri iliyo wazi na isiyohitaji ruhusa. Ulizinduliwa tarehe 28 Oktoba 2016, na anwani zake huanza na `zc`. Jina hilo lilisisitiza kwamba programu ilikuwa changa na bado inakua.

Sprout pia lilikuwa bwawa lililotumiwa wakati wa [kipindi cha mwanzo cha uchimbaji kilichoanza polepole](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/), ambacho kiliathiri jinsi ZEC ya awali ilivyosambazwa.

Matumizi ya faragha yalipoongezeka, Sprout ilionekana kuwa ya polepole na yenye vikwazo katika faragha na uwezo wa kupanuka, jambo lililopelekea uboreshaji wa Sapling. Ikiwa bado una fedha za Sprout, zihamishe kwenye bwawa jipya zaidi kwa kutumia pochi inayoiunga mkono.

<h3 id="transparent" class="text-3xl font-bold my-4">Uwazi</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Mchoro 5: Bwawa la Uwazi hadi tarehe 29 Oktoba 2025, kabla ya Ironwood kuwashwa

Bwawa la uwazi halina faragha. Anwani zake huanza na `t`, na miamala hufanya kazi kama ya Bitcoin: usaidizi wa sahihi nyingi, anwani za umma, na mtumaji, mpokeaji na kiasi huonekana kwenye blockchain.

Masoko mengi ya kubadilishana sarafu yaliyowekwa katikati hutumia anwani za uwazi kwa amana na utoaji wa ZEC, kwa hiyo malipo yanayogusa mojawapo ya anwani hizo huonekana hadharani upande huo. Miamala ya faragha inahitaji ukokotoaji zaidi kuundwa kuliko miamala ya uwazi, ndiyo maana baadhi ya huduma bado huchagua anwani za uwazi.

## Kuhamisha thamani kati ya mabwawa

| Uhamisho | Jina | Faragha |
| --- | --- | --- |
| Faragha kwenda faragha | z kwenda z | Ya faragha zaidi. Mtumaji, mpokeaji na kiasi hubaki vimefichwa. |
| Faragha kwenda uwazi | Kuondoa faragha | Kiasi na mpokeaji wa uwazi huonekana kwenye on-chain. |
| Uwazi kwenda faragha | Kuweka faragha | Upande wa uwazi huonekana, pamoja na kiasi kilichohamishwa. |
| Uwazi kwenda uwazi | t kwenda t | Huonekana hadharani kikamilifu. |

Kwa faragha imara, hifadhi fedha katika bwawa la faragha na utume kutoka bwawa la faragha kwenda jingine kila unapoweza.

## Orchard kwenda Ironwood

Orchard limefungwa kwa amana mpya, na thamani iliyokuwa tayari humo huhamishiwa kwenye Ironwood kupitia turnstile. Unaweza kufuatilia jumla kwenye [ironwood.live](https://ironwood.live/).

Hii ina maana gani kwako:

1. **Shughuli mpya za faragha** huenda moja kwa moja kwenye Ironwood. Huhitaji kufanya chochote.
2. **Fedha zilizopo za Orchard** zinahitaji kuhamishwa. Pochi zinazounga mkono Ironwood hukuhamishia fedha hizo, kwa kawaida kwa hatua kadhaa.
3. **Sapling haiathiriwi.** Ni Orchard pekee lililofungwa.
4. **Turnstile huhesabu kila uhamisho**, jambo linaloonyesha kwamba hakuna sarafu iliyobuniwa njiani.

> **Tahadhari moja kuhusu faragha.** Turnstile huchapisha *kiasi* kinachohamishwa kati ya mabwawa, pamoja na urefu wa block. Mtumaji na mpokeaji hubaki wamefichwa, lakini kiasi cha kipekee kinaweza kuhusishwa nawe. Ndiyo maana pochi huhamisha fedha kwa hatua, zikitumia viwango vya kawaida vya madhehebu badala ya kuhamisha salio lote kwa mkupuo unaotambulika. Acha pochi yako ipange kasi, na fikiria kutumia Tor au VPN ili anwani yako ya IP isihusishwe na kiasi unachohamisha.

Tazama [Turnstile](/zcash-tech/the-turnstile) ili kuelewa jinsi uhasibu unavyofanya kazi.

## Makosa ya kawaida

- **Kutuma kutoka anwani ya t kwenda anwani nyingine ya t.** Kila kitu huonekana hadharani. Weka fedha kwenye bwawa la faragha kwanza.
- **Kudhani Orchard bado linapokea fedha.** Ni la matumizi pekee tangu tarehe 28 Julai 2026. Thamani inaweza kutoka, lakini hakuna mpya inayoingia.
- **Kuchanganya Sapling na anwani zilizounganishwa.** Anwani za Sapling huanza na `zs`. Anwani zilizounganishwa huanza na `u1` na huunganisha wapokeaji kadhaa, kwa hiyo bwawa litakalopokea malipo yako hutegemea wapokeaji waliojumuishwa kwenye anwani hiyo.
- **Kuacha fedha katika Sprout.** Zihamishe kwenye bwawa jipya zaidi.
- **Kutegemea kwamba uhamishaji hautaonekana.** Kiasi kinachopita kwenye turnstile huonekana hadharani, ingawa mtumaji na mpokeaji hawaonekani.
- **Kudhani kuweka fedha kwenye bwawa la faragha kunatoa faragha kamili.** Kitendo cha kuweka fedha kwenye bwawa la faragha huonekana kwenye on-chain. Kinachotokea baadaye ndani ya bwawa la faragha hakionekani.

## Kurasa zinazohusiana

- [Ironwood](/zcash-tech/ironwood): uboreshaji uliounda bwawa jipya zaidi
- [Turnstile](/zcash-tech/the-turnstile): jinsi uhamishaji wa thamani kati ya mabwawa unavyokaguliwa
- [Pochi](/using-zcash/wallets): ni pochi zipi zinazounga mkono mabwawa gani
- [Miamala](/using-zcash/transactions): jinsi ya kutuma miamala ya faragha
- [Kununua ZEC](/using-zcash/buying-zec): kupata ZEC kabla ya kuitumia katika mabwawa
- [zk-SNARKs](/zcash-tech/zk-snarks): kriptografia iliyo nyuma ya mabwawa ya faragha
- [Zcash Misingi](/start-here/what-is-zec-and-zcash): maelezo ya msingi kuhusu faragha ya Zcash
