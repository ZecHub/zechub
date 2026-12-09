<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Threshold_Custody.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# FROST na Uhifadhi wa Kizingiti kwa ZEC za Faragha

FROST Uhifadhi wa kizingiti (threshold custody) hujitokeza mara nyingi katika mazungumzo ya Zcash, lakini dhana hii haielezwi kila mara kwa lugha rahisi. Ukurasa huu unaeleza maana yake, wakati unapouhitaji, faida na hasara zake, na vifaa vinavyouunga mkono kwa sasa. Kwa maelezo kuhusu kriptografia inayouwezesha, angalia [FROST ukurasa wa kiufundi](/zcash-tech/frost).

## Unapaswa kutumia uhifadhi wa kizingiti lini?

Uhifadhi wa kizingiti unafaa wakati **kupoteza ufunguo mmoja au mtu mmoja hakupaswi kumaanisha kupoteza fedha**.

| Hali | Kwa nini uhifadhi wa kizingiti husaidia |
|-----------|----------------------------|
| **Hazina ya DAO au timu** | Hakuna msimamizi mmoja anayeweza kutoa fedha bila wengine; makubaliano yanahitajika |
| **Soko la kubadilishana sarafu au mhifadhi** | Husambaza hatari ya ufunguo katika maeneo ya usalama au miongoni mwa wafanyakazi |
| **Hifadhi binafsi ya nje ya mtandao (pamoja na familia inayoaminika)** | 2 kati ya 3 kati yako na wanafamilia wawili — ukifariki au ukipoteza ufikiaji, fedha hazipotei |
| **Escrow** | Mnunuzi, muuzaji na msuluhishi kila mmoja hushikilia sehemu; fedha hutolewa wakati wawili wanapokubaliana |
| **Utoaji wa ruzuku yenye thamani kubwa** | Mtindo wa ZCG: unahitaji watia sahihi wengi huru kabla ya kufanya malipo |
| **Usimamizi wa funguo za wasanidi programu** | Huzuia tishio la mtu wa ndani — mhandisi mmoja hawezi kutoa fedha za itifaki |

Huenda **usihitaji** uhifadhi wa kizingiti kwa pochi binafsi unayoidhibiti peke yako, kiasi kidogo cha fedha, au hali ambazo mzigo wa uratibu unaoongezeka unazidi faida ya kupunguza hatari.

## FROST ni nini kwa lugha rahisi?

Wazia washirika watatu wa biashara, kila mmoja akiwa na sehemu ya ufunguo. Ili kutumia fedha kutoka kwenye pochi yao ya pamoja, wawili kati ya watatu lazima wakubaliane na kuweka sahihi zao pamoja. Muamala unaotokana na hilo hufanana kabisa na utumaji wa kawaida wa mtu mmoja — hakuna mtazamaji anayeweza kujua kutokana na blockchain kwamba watu wengi walihusika.

FROST (**Sahihi za Kizingiti Zilizoboreshwa kwa Mizunguko Inayonyumbulika** (Flexible Round-Optimized Schnorr Threshold Signatures)) ni itifaki ya kriptografia inayowezesha hili kwa Zcash za faragha. Iliundwa na Chelsea Komlo (Chuo Kikuu cha Waterloo / Zcash Foundation) na Ian Goldberg.

Sifa kuu:

- **Kizingiti**: Watia sahihi t kati ya n pekee ndio wanaohitaji kushiriki (kwa mfano, 2 kati ya 3, 3 kati ya 5)
- **Ya faragha**: Hufanya kazi ndani ya bwawa la faragha la Orchard — kiasi, mtumaji na mpokeaji hubaki kuwa siri
- **Isiyotofautishika**: Sahihi ya mwisho huonekana kama muamala mwingine wowote wa faragha wa Zcash
- **Isiyohitaji mhifadhi wa mtu mwingine**: Hakuna mhusika mmoja anayewahi kushikilia ufunguo mzima — hata mratibu

## Jinsi inavyotofautiana na sahihi nyingi za uwazi

Zcash kwa muda mrefu imeunga mkono sahihi nyingi za uwazi — funguo nyingi zinahitajika ili kutumia fedha kutoka kwenye anwani ya t. Lakini sahihi nyingi za uwazi zina gharama kubwa ya faragha: **muundo wa sahihi nyingi, funguo zote za umma na watia sahihi wote huonekana kwenye blockchain**.

FROST hutatua hili kwa kufanya kazi ndani ya bwawa la faragha:

<div className="hidden md:block">

| | Sahihi nyingi za uwazi | Kizingiti cha FROST (cha faragha) |
|--|---------------------|--------------------------|
| Bwawa | La uwazi (la umma) | Orchard (la faragha) |
| Watia sahihi wanaoonekana kwenye mnyororo | Ndiyo — funguo zote za umma hufichuliwa | Hapana — halitofautishwi na matumizi ya mtu mmoja mwenye sahihi |
| Kiasi kinachoonekana | Ndiyo | Hapana |
| Uratibu unaohitajika | Hati ya on-chain | Mzunguko wa mawasiliano wa off-chain |
| Faragha | Hakuna | Faragha kamili ya miamala ya faragha |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Bwawa**

Sahihi nyingi za uwazi: La uwazi (la umma)

Kizingiti cha FROST (cha faragha): Orchard (cha faragha)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Watia sahihi wanaoonekana kwenye mnyororo**

Sahihi nyingi za uwazi: Ndiyo — funguo zote za umma hufichuliwa

Kizingiti cha FROST (cha faragha): Hapana — hakitofautishwi na matumizi ya mtu mmoja mwenye sahihi

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Kiasi kinachoonekana**

Sahihi nyingi za uwazi: Ndiyo

Kizingiti cha FROST (cha faragha): Hapana

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Uratibu unaohitajika**

Sahihi nyingi za uwazi: Hati ya on-chain

Kizingiti cha FROST (cha faragha): Mzunguko wa mawasiliano wa off-chain

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Faragha**

Sahihi nyingi za uwazi: Hakuna

Kizingiti cha FROST (cha faragha): Faragha kamili ya miamala ya faragha

</div>

</div>

## Jinsi kikao cha kuweka sahihi kinavyofanya kazi

1. **Usanidi (mara moja):** Washiriki wote n huendesha sherehe ya kuzalisha funguo kwa usambazaji (DKG). Kila mmoja hupata kipande cha siri; ufunguo wa umma wa pamoja hutokana na mchakato huo. Hakuna mhusika anayejua ufunguo kamili wa siri.

2. **Kuratibu watia sahihi:** Matumizi ya fedha yanapohitajika, mratibu (ambaye anaweza kuwa mmoja wa watia sahihi) hukusanya commitments kutoka kwa washiriki t walio tayari kuweka sahihi.

3. **Mzunguko wa 1:** Kila mtia sahihi anayeshiriki hutengeneza thamani ya mara moja (nonce) na kutangaza commitment (ya umma, isiyo nyeti).

4. **Mzunguko wa 2:** Kila mtia sahihi anayeshiriki hukokotoa sahihi yake ya sehemu kwa kutumia kipande chake cha siri na kuitangaza.

5. **Ujumlishaji:** Mratibu huunganisha sahihi za sehemu t na kuzifanya sahihi moja ya mwisho ya Schnorr — ambayo haiwezi kutofautishwa kwenye mnyororo na sahihi ya mtu mmoja.

6. **Kutangaza:** Muamala hutangazwa kwenye mtandao wa Zcash kama kawaida.

Iwapo mtia sahihi yeyote atatuma sahihi ya sehemu isiyo sahihi, itifaki humtambua na kusitisha mchakato (hatashiriki katika vikao vijavyo). Uratibu hufanyika off-chain — blockchain huona muamala wa mwisho pekee.

## Kuchagua kizingiti chako

| Usanidi | Ustahimilivu | Hatari |
|-------|-----------|------|
| 1 kati ya 1 | Hakuna ustahimilivu — sehemu moja tu ya kushindwa | Kupotea kwa ufunguo = kupotea kabisa |
| 2 kati ya 2 | Watia sahihi wote wawili lazima wawepo — hakuna ustahimilivu wa hitilafu | Mmoja asipopatikana = fedha zinasimama |
| 2 kati ya 3 | Kipande kimoja kinaweza kupotea au kutopatikana | Kiwango cha usalama ni cha chini kuliko 3 kati ya 5 |
| 3 kati ya 5 | Vipande viwili vinaweza kupotea; usalama thabiti | Mzigo mkubwa zaidi wa uratibu |
| 3 kati ya 7 | Kiwango cha taasisi; huvumilia hitilafu mbili | Gharama kubwa ya uratibu |

Mahali pazuri pa kuanzia kwa timu nyingi: **2 kati ya 3** (ustahimilivu mzuri, uratibu mdogo) au **3 kati ya 5** (kiwango cha taasisi, usalama wa juu zaidi).

## Faida na hasara pamoja na vikwazo

- **Mzigo wa uratibu.** Watia sahihi lazima wawe mtandaoni kwa wakati mmoja (au karibu na hapo) ili kukamilisha mzunguko wa kuweka sahihi. Ikiwa watia sahihi wako t wameenea katika maeneo tofauti ya saa au wana miunganisho isiyotegemewa, matumizi ya fedha huhitaji uratibu ambao pochi ya mtu mmoja haihitaji.
- **Hakuna uwekaji sahihi ikiwa idadi inayohitajika haipatikani.** Ikiwa wamiliki wa funguo wa kutosha hawapatikani (kwa sababu ya ugonjwa, safari au kutojibu), fedha haziwezi kutumika kwa muda. Chagua kizingiti na idadi ya vipande kwa makini — 2 kati ya 3 ina ustahimilivu zaidi kuliko 2 kati ya 2.
- **Sherehe ya kuzalisha funguo.** Kusanidi FROST kunahitaji sherehe ya kuzalisha funguo kwa usambazaji (DKG), ambapo washiriki wote n huwa mtandaoni pamoja. Hili hufanyika mara moja tu, lakini lazima lifanywe kwa uangalifu — ikiwa washiriki wataathiriwa wakati wa DKG, usalama hudhoofika.
- **Vifaa bado vinaendelea kukomaa.** FROST kwa Zcash za faragha ni mpya kiasi. FROST ni kiwango kilichochapishwa ([RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), Juni 2024), lakini pochi chache tu ndizo zimeunganishwa nayo. Tarajia baadhi ya changamoto ikilinganishwa na pochi ya kawaida ya ufunguo mmoja.
- **Utata wa urejeshaji.** Kupoteza kipande si mwisho wa kila kitu (hiyo ndiyo sababu ya kutumia kizingiti), lakini mipango ya urejeshaji lazima iandikwe mapema. Nani atahifadhi nakala rudufu? Nini kitatokea ikiwa vipande viwili vitapotea kwa wakati mmoja?

## Nani anatumia FROST

<div className="hidden md:block">

| Mradi | Ni nini | Matumizi yake |
| --- | --- | --- |
| **Maktaba za [ZF FROST](https://frost.zfnd.org)** | Utekelezaji wa Rust wa [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) unaodumishwa na Zcash Foundation, na kuelezwa kwenye Kitabu cha ZF FROST. | Utekelezaji wa marejeo kwa ajili ya ujenzi na majaribio |
| **[Zkool](https://hhanh00.github.io/zkool2)** | Akaunti za sahihi nyingi za faragha zilizojengwa juu ya FROST, zenye uzalishaji wa funguo kwa usambazaji na bila mratibu mkuu. Mrithi unaodumishwa wa Ywallet. Angalia [Zkool mwongozo wa sahihi nyingi](/guides/zkool-multisig). | Kutumia sahihi nyingi moja kwa moja pamoja na pochi |
| **[Ywallet FROST onyesho](/guides/ywallet-frost-demo)** | Muunganisho wa awali wa FROST. Ywallet hautunzwe tena na hautasasishwa kwa ajili ya Ironwood. | Kwa usomaji wa maelezo ya msingi pekee |
| **Coinbase (nje ya Zcash)** | Utekelezaji wa FROST wa matumizi halisi kwa mifumo yao ya uwekaji sahihi wa kizingiti ya Bitcoin, huku hatua ya utayarishaji wa awali ikiondolewa na jukumu la kijumlishi likigawanywa miongoni mwa washiriki wote. | Ushahidi kwamba mfumo huu hufanya kazi katika kiwango cha uzalishaji |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Maktaba za [ZF FROST](https://frost.zfnd.org)**

Utekelezaji wa Rust wa [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) unaodumishwa na Zcash Foundation, na kuelezwa kwenye Kitabu cha ZF FROST.

*Utekelezaji wa marejeo kwa ajili ya ujenzi na majaribio.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[Zkool](https://hhanh00.github.io/zkool2)**

Akaunti za sahihi nyingi za faragha zilizojengwa juu ya FROST, zenye uzalishaji wa funguo kwa usambazaji na bila mratibu mkuu. Mrithi unaodumishwa wa Ywallet. Angalia [Zkool mwongozo wa sahihi nyingi](/guides/zkool-multisig).

*Kujaribu sahihi nyingi moja kwa moja pamoja na pochi.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[Ywallet FROST onyesho](/guides/ywallet-frost-demo)**

Muunganisho wa awali wa FROST. Ywallet hautunzwe tena na hautasasishwa kwa ajili ya Ironwood.

*Kwa usomaji wa maelezo ya msingi pekee.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Coinbase (nje ya Zcash)**

Utekelezaji wa FROST wa matumizi halisi kwa mifumo yao ya uwekaji sahihi wa kizingiti ya Bitcoin, huku hatua ya utayarishaji wa awali ikiondolewa na jukumu la kijumlishi likigawanywa miongoni mwa washiriki wote.

*Ushahidi kwamba mfumo huu hufanya kazi katika kiwango cha uzalishaji.*

</div>

</div>

## Kurasa zinazohusiana

- [FROST, uchambuzi wa kina wa kiufundi](/zcash-tech/frost): itifaki yenyewe (DKG, mizunguko ya uwekaji sahihi, mathibitisho ya usalama).
- [Ywallet mwongozo wa onyesho la FROST](/guides/ywallet-frost-demo): maelezo ya msingi pekee; Ywallet haitunzwe tena.
- [Funguo za kutazama](/zcash-tech/viewing-keys): ufikiaji wa kusoma tu kwa anwani za faragha, unaokamilishana na uhifadhi wa kizingiti.
- [Zcash Mali za Faragha](/zcash-tech/zcash-shielded-assets): FROST pia ni miundombinu muhimu ya utoaji wa ZSA.

## Rasilimali

- [FROST makala ya utafiti (Komlo na Goldberg, 2020)](https://eprint.iacr.org/2020/852.pdf)
- [RFC 9591: Itifaki ya FROST (IETF, Juni 2024)](https://www.rfc-editor.org/rfc/rfc9591.html)
- [Zcash Foundation utekelezaji wa FROST](https://frost.zfnd.org)
- [Chelsea Komlo — Sahihi za Kizingiti ni Nini? (Zcon3)](https://youtu.be/cAfTTfblzoU?t=110)
- [Coinbase — Sahihi za Kidijitali za Kizingiti](https://www.coinbase.com/blog/threshold-digital-signatures)
- [ROAST — Sahihi za Kizingiti za Schnorr Zisizotegemea Mzunguko (Blockstream)](https://eprint.iacr.org/2022/550.pdf)
