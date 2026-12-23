<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/What_a_Block_Explorer_Can_See.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Kichunguzi cha block [block explorer] kinaweza kuona nini kwenye Zcash

> Kichunguzi cha block huonyesha sehemu ya umma ya mnyororo [chain]. Kwenye Zcash, sehemu hiyo ni shughuli za uwazi [transparent] na mipaka ya mabwawa ya faragha [shielded pools], si kile kinachotokea ndani yake.

## Kwa kifupi

- Kwenye Bitcoin, kichunguzi cha block huonyesha kila kitu: mtumaji, mpokeaji na kiasi.
- Kwenye Zcash, hilo ni kweli kwa shughuli za uwazi pekee.
- Kichunguzi kinaweza kuona thamani ikiingia na kutoka kwenye bwawa la faragha [pool], lakini si kile kinachotokea ndani yake.
- Miamala [transaction] ya faragha kabisa haionyeshi mtumaji, mpokeaji wala kiasi.
- Kielelezo chochote cha umma cha “sehemu ya shughuli za faragha” kinaonyesha kiwango cha chini tu, kwa sababu shughuli za faragha kabisa hazionekani kutoka nje.

## Aina za anwani [address]

Zcash ina anwani za uwazi na anwani za faragha, na pochi [wallet] nyingi sasa hutoa anwani moja inayotumika kwa zote mbili.

- **Anwani za uwazi** huanza na `t` na hufanya kazi kama anwani za Bitcoin. Salio na malipo ni ya umma.
- **Anwani zilizounganishwa** huanza na `u1` ([ZIP 316](https://zips.z.cash/zip-0316)). Anwani moja iliyounganishwa inaweza kuwa na vipokezi kadhaa, vikiwemo vya faragha, na pochi huchagua iliyo bora zaidi. Marekebisho ya rasimu ya ZIP 316 yangebadili viambishi awali, kwa hiyo angalia ZIP ikiwa unavitegemea.
- **Anwani za zamani za faragha** huanza na `zs` (Sapling) au `zc` (Sprout). Mtandao unaweza kuthibitisha kuwa malipo ya faragha ni halali bila kufichua mtumaji, mpokeaji au kiasi.

## Kile ambacho kichunguzi huona, kulingana na aina ya muamala

| Muamala | Mtumaji | Mpokeaji | Kiasi |
|---|---|---|---|
| Uwazi kwenda uwazi | Huonekana | Huonekana | Huonekana |
| Uwazi kwenda faragha (kuhamishia kwenye faragha) | Huonekana | Hufichwa | Huonekana |
| Faragha kwenda uwazi (kuhamisha kutoka faragha) | Hufichwa | Huonekana | Huonekana |
| Faragha kwenda faragha | Hufichwa | Hufichwa | Hufichwa |
| Kati ya mabwawa mawili ya faragha | Hufichwa | Hufichwa | Huonekana |

Katika kila safu, maelezo mengine hubaki ya umma: muamala ulipochimbwa, ukubwa wake, ada [fee] yake na idadi ya vipengele vya kuingiza, kutoa au vitendo vya faragha ulivyo navyo.

Jumla ya ZEC zilizomo katika kila bwawa la faragha pia ni ya umma, ili mtandao uweze kuthibitisha kuwa hakuna sarafu zilizoundwa kutoka pasipo kitu.

## Mabwawa kadhaa, mpaka mmoja

Zcash ina mabwawa manne ya faragha: Sprout, Sapling, Orchard na Ironwood. Ironwood ilianza kutumika tarehe 28 Julai 2026, na Orchard imekuwa ya matumizi ya kutoa pekee tangu wakati huo, kwa hiyo fedha mpya za faragha huingia Ironwood. Orchard haipokei tena malipo, na fedha zilizopo hubaki humo hadi uzihamishe; hakuna tarehe ya mwisho. Tazama [Ironwood](/zcash-tech/ironwood).

Kuhamisha thamani kutoka bwawa moja kwenda jingine huvuka turnstile, na kiasi kinachovuka huwa cha umma. Mtumaji, mpokeaji na anwani hubaki zimefichwa. Ndiyo maana kichunguzi kinaweza kuonyesha fedha zikiondoka Orchard kwenda Ironwood wakati wa uhamishaji. Tazama [Turnstile](/zcash-tech/the-turnstile).

## Kile ambacho kichunguzi hakiwezi kuona

- Mtumaji, mpokeaji na kiasi cha muamala wa faragha kabisa.
- Salio la anwani ya faragha ya mtu binafsi.
- Kinachotokea kwa fedha zinapokuwa ndani ya bwawa.

Ukiuliza data ghafi, sehemu za mtumaji na mpokeaji wa faragha hurudishwa zikiwa tupu. Kichunguzi hakizifichi kwa hiari yake: hazikuwahi kuwa kwenye mnyororo katika umbo linalosomeka. Data imesimbwa fiche, na ni mtu mwenye [ufunguo wa kutazama](/zcash-tech/viewing-keys) unaofaa pekee anayeweza kuisoma.

Kuna jambo moja la kipekee linalofaa kujulikana. Wachimbaji [miners] wanaweza kupokea zawadi yao ya block kwenye anwani ya faragha, lakini matokeo hayo ya coinbase ni ya umma ([ZIP 213](https://zips.z.cash/zip-0213)): yanatumia ufunguo maalumu unaofichua anwani na kiasi. Anwani ya faragha haifanyi zawadi ya uchimbaji [mining] kuwa ya faragha.

## Kwa nini ni muhimu

**Faragha yako hutokana na kriptografia, si kuamini kampuni.** Mtoa huduma wa data hawezi kuchunguza muamala wa faragha hata akitaka kufanya hivyo.

**Takwimu za umma za sehemu ya shughuli za faragha hukadiria chini ya kiwango halisi.** Watafiti wanaweza kupima tu kile kinachovuka mpaka wa umma, kwa hiyo hawawezi kuhesabu shughuli za faragha kabisa kutoka nje.

**Bwawa kubwa zaidi la faragha humlinda kila mtu.** Kadiri watu wengi wanavyotumia anwani za faragha, ndivyo kundi ambalo malipo yoyote ya faragha hujificha ndani yake linavyokuwa kubwa.

## Tumia kwa vitendo

- Tumia pochi inayoweka anwani za faragha kama chaguo-msingi, kama vile [ZODL](https://zodl.com) au [Zingo!](https://www.zingolabs.org/). Tazama [Pochi](/using-zcash/wallets) ili kuona usaidizi wa sasa.
- Unapopokea ZEC kwenye anwani ya uwazi, ihamishe kwenye anwani ya faragha kabla ya kuitumia.
- Lipa kupitia anwani za faragha pale inapowezekana. Kila malipo ya uwazi huwa ya umma kabisa, ilhali malipo ya faragha si ya umma.
- Kumbuka kwamba kuhamishia kwenye faragha na kuhamisha kutoka faragha huonyesha kiasi.

## Maswali ya kawaida

<FaqItem q="Can a block explorer see my balance?">

Kwa anwani za uwazi pekee. Kwa fedha za faragha, kichunguzi huona jumla za mabwawa, si salio la anwani yoyote.

</FaqItem>

<FaqItem q="If I shield ZEC, can anyone tell I did?">

Ndiyo. Upande wa uwazi wa muamala wa kuhamishia kwenye faragha pamoja na kiasi chake ni vya umma. Kinachotokea baadaye ndani ya bwawa si cha umma.

</FaqItem>

<FaqItem q="Can someone read my shielded transactions with my address?">

Hapana. Anwani huruhusu watu kukutumia fedha pekee. Ili kusoma historia yako, mtu anahitaji ufunguo wa kutazama; wewe ndiye unayeamua kama utamshirikisha.

</FaqItem>

<FaqItem q="Why do shielded stats look small?">

Vichunguzi vinaweza kuhesabu tu kile kinachovuka mpaka wa umma, kwa hiyo hukadiria chini ya kiwango halisi shughuli za faragha kabisa.

</FaqItem>

## Nyenzo

- [Zcash: mapendekezo ya faragha na usalama](https://z.cash/support/security/privacy-security-recommendations/)
- [Mfumo ikolojia wa faragha (Electric Coin Company)](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Jinsi teknolojia ya Zcash inavyofanya kazi](https://z.cash/technology/)
- [ZecBlock](https://zecblock.com/)

## Kurasa zinazohusiana

- [Zcash misingi](/start-here/what-is-zec-and-zcash)
- [Mabwawa ya faragha](/using-zcash/shielded-pools)
- [Viewing Keys](/zcash-tech/viewing-keys)
- [Turnstile](/zcash-tech/the-turnstile)
- [zk-SNARKs](/zcash-tech/zk-snarks)
