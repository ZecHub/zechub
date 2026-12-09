<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Who_Can_See_Your_Zcash_Payment.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Nani Anaweza Kuona Zcash Payment Yako?

## Jambo moja la kuelewa kwanza

Kwenye blockchains nyingi, hakuna chaguo la kufanya. Kila kitu unachotuma huwa hadharani milele, kwa mtu yeyote anayetazama.

Zcash hukupa chaguo badala yake. Chaguo hilo hufanywa mara mbili: **mara moja unapochagua anwani ya kutuma pesa, na mara moja unapoamua nani atapewa ufunguo wa kusoma historia yako.**

Mchoro ulio hapa chini unaonyesha mambo yote mawili.

![Zcash key types and what a block explorer can see for each of the four transaction paths](/content-images/who-can-see-your-zcash-payment-04d41ac960.webp)

---

## Chaguo la kwanza: anwani ipi

Kila Zcash payment huhamishwa kati ya anwani mbili, na kila anwani inaweza kuwa ya uwazi au ya faragha. Hilo hutoa njia nne, ambazo kila moja hufichua kiwango tofauti cha taarifa.

<div className="hidden md:block">

| Kutoka | Kwenda | Mtumaji | Mpokeaji | Kiasi |
| --- | --- | --- | --- | --- |
| Ya uwazi | Ya uwazi | Hadharani | Hadharani | Hadharani |
| Ya uwazi | Ya faragha | Hadharani | Imefichwa | Hadharani |
| Ya faragha | Ya uwazi | Imefichwa | Hadharani | Hadharani |
| Ya faragha | Ya faragha | Imefichwa | Imefichwa | Imefichwa |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Ya uwazi kwenda ya uwazi**

Mtumaji: Hadharani

Mpokeaji: Hadharani

Kiasi: Hadharani

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Ya uwazi kwenda ya faragha**

Mtumaji: Hadharani

Mpokeaji: Imefichwa

Kiasi: Hadharani

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Ya faragha kwenda ya uwazi**

Mtumaji: Imefichwa

Mpokeaji: Hadharani

Kiasi: Hadharani

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Ya faragha kwenda ya faragha**

Mtumaji: Imefichwa

Mpokeaji: Imefichwa

Kiasi: Imefichwa

</div>

</div>

Ada [fee] huwa hadharani katika hali zote.

Mwelekeo wake ni rahisi kuliko unavyoonekana: **chochote kinachogusa anwani ya uwazi huwa hadharani.** Malipo yanayobaki ndani ya bwawa la faragha [pool] muda wote hufichua ada pekee.

Jambo hili ni muhimu zaidi unapotoa pesa kutoka kwenye soko la kubadilishana sarafu [exchange]. Masoko mengi ya kubadilishana sarafu hutuma pesa kwenye anwani za uwazi pekee, kwa hiyo utoaji wa pesa huwa hadharani. Fanya pesa hizo ziwe za faragha mara tu zinapowasili, kabla hujazitumia.

Ili kupata maelezo zaidi kuhusu kile hasa ambacho kichunguzi cha block [block explorer] kinaweza kusoma, tazama [Kile ambacho kichunguzi cha block kinaweza kuona](/zcash-tech/what-a-block-explorer-can-see).

---

## Chaguo la pili: nani anapata ufunguo

Faragha [privacy] ambayo huwezi kuiondoa kamwe haina manufaa. Wakati mwingine unahitaji kuthibitisha jambo kwa mhasibu, mkaguzi wa hesabu au ofisi ya ushuru. Zcash hushughulikia hili bila kukuomba uachie udhibiti.

<div className="hidden md:block">

| Ufunguo | Unachoweza kufanya | Nani anapewa |
| --- | --- | --- |
| **Ufunguo wa kutumia pesa [spending key]** | Huona kila kitu na huhamisha pesa. Huu ndio ufunguo wa pesa. | Hakuna mtu. Hubaki kwako na hushirikiwi kamwe, kwa sababu yoyote ile. |
| **Full Viewing Key** | Wa kusoma pekee. Huonyesha shughuli zinazoingia na zinazotoka pamoja na salio, lakini hauwezi kutumia hata zatoshi moja. | Mkaguzi wa hesabu au mhasibu. |
| **Incoming Viewing Key** | Ni finyu zaidi: huonyesha malipo yanayoingia pekee. | Soko la kubadilishana sarafu au mfanyabiashara anayehitaji kuthibitisha kuwa amana imewasili, huku ufunguo wa kutumia pesa ukibaki kwenye kifaa ambacho hakigusi kamwe intaneti. |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Ufunguo wa kutumia pesa**

Huona kila kitu na huhamisha pesa. Huu ndio ufunguo wa pesa.

*Nani anapewa:* Hakuna mtu. Hubaki kwako na hushirikiwi kamwe, kwa sababu yoyote ile.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Full Viewing Key**

Wa kusoma pekee. Huonyesha shughuli zinazoingia na zinazotoka pamoja na salio, lakini hauwezi kutumia hata zatoshi moja.

*Nani anapewa:* Mkaguzi wa hesabu au mhasibu.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Incoming Viewing Key**

Ni finyu zaidi: huonyesha malipo yanayoingia pekee.

*Nani anapewa:* Soko la kubadilishana sarafu au mfanyabiashara anayehitaji kuthibitisha kuwa amana imewasili, huku ufunguo wa kutumia pesa ukibaki kwenye kifaa ambacho hakigusi kamwe intaneti.

</div>

</div>

Mpangilio huu ni muhimu. Toa ufunguo mwembamba zaidi unaotimiza lengo, wala si ule mpana zaidi ulio nao.

---

## Jambo ambalo wanaoanza hulikosa

**Ufunguo wa kutazama [viewing key] hauwezi kubatilishwa.** Hakuna kitufe cha “batilisha kushiriki”. Mtu akiupata, anaweza kusoma anwani hiyo kwa muda wote itakaokuwepo. Iwapo unahitaji kukomesha ufikiaji, hamisha pesa zako kwenye anwani mpya.

**Ada huwa hadharani hata katika malipo ambayo ni ya faragha kabisa.** Kiasi hufichwa; ada haifichwi.

**Taarifa za hadharani huwa za kudumu.** Chochote ambacho mnyororo [chain] unaonyesha leo, utaendelea kukionyesha hata baada ya miaka 20. Kuamua kufanya malipo yawe ya faragha *baada* ya kuyatuma si jambo unaloweza kufanya.

---

## Tekeleza kwa vitendo

- Tumia pochi [wallet] inayofanya miamala iwe ya faragha kwa chaguomsingi, kama vile [ZODL](https://zodl.com) au [Zingo!](https://www.zingolabs.org/).
- Fanya pesa ziwe za faragha mara tu zinapowasili kutoka kwenye soko la kubadilishana sarafu, kabla ya kuzitumia.
- Tuma malipo kwenye anwani za faragha kila mpokeaji anapoweza kupokea malipo kwenye anwani hiyo.
- Kabla ya kushiriki ufunguo wa kutazama, uliza ni ufunguo gani mwembamba zaidi unaojibu swali linaloulizwa.

---

## Rasilimali

- [Maelezo kuhusu funguo za kutazama (Electric Coin Company)](https://electriccoin.co/blog/explaining-viewing-keys/)
- [Kufichua taarifa kwa kuchagua na funguo za kutazama (Electric Coin Company)](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ZIP 310: Funguo za kutazama](https://zips.z.cash/zip-0310)
- [Jinsi teknolojia ya Zcash inavyofanya kazi](https://z.cash/technology/)

## Kurasa zinazohusiana

- [Zcash misingi](/start-here/what-is-zec-and-zcash)
- [Mwongozo kwa watumiaji wapyaZcash](/start-here/new-user-guide)
- [Kile ambacho kichunguzi cha block kinaweza kuona](/zcash-tech/what-a-block-explorer-can-see)
- [Funguo za kutazama](/zcash-tech/viewing-keys)
- [Miamala](/using-zcash/transactions)

---

*Iwapo ungependa kuongeza au kupendekeza mabadiliko kwenye ukurasa huu wa wiki, tafadhali nenda kwenye repo ya [ZecHub GitHub](https://github.com/ZecHub/zechub) na uwasilishe ombi la mabadiliko.*
