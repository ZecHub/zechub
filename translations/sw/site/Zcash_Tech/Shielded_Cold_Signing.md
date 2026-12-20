# Kusaini Mi​amala ya Faragha Bila Mtandao

> **Wazo kuu:** pochi saidizi huona kile inachohitaji ili kuunda na kufuatilia muamala wa faragha. Ni hardware wallet pekee iliyo na mamlaka ya kuidhinisha matumizi ya pesa. Mgawanyo huo ndio kusudi lote la kusaini miamala ya faragha bila mtandao.

## Kwa kifupi

- Kusaini bila mtandao huweka ufunguo wa kutumia pesa kwenye hardware wallet na kuiacha pochi saidizi ya mtandaoni ifanye kila kitu kingine.
- Pochi saidizi ina ufunguo wa kutazama (UFVK). Inaweza kuona shughuli zako za faragha na kuandaa miamala, lakini haiwezi kusaini matumizi ya pesa.
- Miamala husafirishwa kati ya vifaa hivyo viwili kama PCZT (Muamala wa Zcash Ulioundwa kwa Sehemu). Kifaa huikagua, huisaini na kuirudisha.
- Kwa sasa, kusaini miamala ya faragha bila mtandao hufanya kazi na Ledger, Keystone na Hito, na vyote vitatu vinabadilishwa kulingana na Ironwood.

## Hali kwa kila kifaa

| Kifaa | Pochi saidizi | Muunganisho wa pochi saidizi | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; programu ya zamani ya Zondax inaondolewa | USB au Bluetooth | Ironwood pekee |
| Keystone 3 Pro | Zodl, Vizor, Noir | Misimbo ya QR (bila muunganisho wa mtandao) | Firmware 3.0.2 au mpya zaidi |
| Hito | Pochi ya Hito yenyewe ya Android | Misimbo ya QR na Bluetooth | Inaendelezwa |

## Kwa nini kazi imegawanywa

Muamala wa faragha ni mzito zaidi kuliko muamala wa uwazi. Unahusisha madokezo, nullifier, mathibitisho ya maarifa sifuri na sahihi. Hardware wallet ina kumbukumbu na uwezo mdogo wa kompyuta, kwa hiyo haipaswi kufanya kazi yote. Kusaini bila mtandao hugawanya kazi kulingana na kile kinachohitaji kuaminiwa:

| Hatua | Kazi yake | Inatekelezwa wapi |
|---|---|---|
| Uundaji | Huchagua madokezo ya kutumia, huweka pembejeo, matokeo na ada, na kutoa nullifier | Pochi saidizi |
| Uthibitishaji | Hutengeneza thibitisho la maarifa sifuri (Halo 2 kwa Orchard na Ironwood, Groth16 kwa Sapling) | Pochi saidizi |
| Kusaini | Hutoa sahihi inayoidhinisha matumizi ya pesa | Hardware wallet |

Uthibitishaji na kusaini ni mambo tofauti. Thibitisho huonyesha kwamba muamala unafuata kanuni za itifaki. Sahihi huonyesha kwamba mmiliki ameidhinisha uhamisho huu mahususi. Uthibitishaji ni ghali na hauhitaji mamlaka ya siri. Kusaini ni rahisi na kunahitaji ufunguo wa kutumia pesa, ndiyo sababu kunafaa kufanyika kwenye kifaa.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Funguo: pochi saidizi inaweza na haiwezi kuwa na nini

Kila bwawa la faragha hutoa funguo zake kama mti unaotokana na mzizi mmoja. Mamlaka ya kutumia pesa na uwezo wa kutazama ni matawi mawili tofauti, na utoaji wa funguo hufuata mwelekeo mmoja tu: ufunguo wa kutazama hauwezi kubadilishwa kuwa ufunguo wa kutumia pesa.

- **Ufunguo wa kutumia pesa.** Huidhinisha matumizi ya pesa. Katika kusaini bila mtandao, hubaki ndani ya hardware wallet na hautolewi kamwe.
- **Ufunguo kamili wa kutazama (FVK), unaoshirikiwa kama Full Viewing Key (UFVK).** Hutolewa kutoka kwa ufunguo wa kutumia pesa. Huwezesha programu kutambua na kusimbua shughuli za faragha za pochi, zikiwemo malipo yanayotoka, na kukokotoa salio. Hauwezi kuidhinisha matumizi ya pesa.
- **Anwani zilizotofautishwa.** Anwani nyingi zisizoweza kuhusishwa hushiriki ufunguo mmoja wa kutazama, kwa hiyo kuzalisha anwani zaidi hakuongezi kazi ya kuchanganua.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Utoaji wa funguo katika Sapling na Orchard: ufunguo wa kutumia pesa hugawanyika na kuwa ufunguo unaoidhinisha matumizi na ufunguo kamili wa kutazama" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash tayari hutenganisha hivi vitu viwili katika kiwango cha itifaki, kwa hiyo watengenezaji wa hardware wallet hujenga juu ya muundo uliopo badala ya kubuni wao wenyewe.

> **Tahadhari kuhusu faragha.** Pochi saidizi yenye UFVK haiwezi kuiba fedha zako, lakini inaweza kuona shughuli zako zote za faragha. Ina mamlaka ya kutazama, si “taarifa za umma” tu. Sakinisha programu saidizi unayoamini.

## Kutenga funguo

Kutenga funguo kunamaanisha kwamba funguo zinazoweza kuidhinisha matumizi ya pesa haziondoki kamwe kwenye hardware wallet. Ikiwa kompyuta au simu inayoendesha pochi saidizi imeingiliwa, mshambuliaji anaweza kuona unachofanya au kubadilisha muamala ambao haujasainiwa kabla haujasainiwa, lakini hawezi kutoa ufunguo wa kutumia pesa kutoka kwenye kifaa. Ndiyo sababu kifaa lazima kikuonyeshe kinachotaka kusaini na kukithibitisha chenyewe, badala ya kusaini chochote kinachotumwa na pochi saidizi.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Kutenga funguo: pochi saidizi huandaa muamala, na hardware wallet pekee ndiyo inaweza kuusaini" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: muundo wa kuhamishia muamala

PCZT ni kifupi cha Muamala wa Zcash Ulioundwa kwa Sehemu. Ni kontena sanifu linalobeba muamala kati ya washiriki wanaouunda, ili kompyuta yenye uwezo mkubwa iweze kuunganisha na kuthibitisha muamala huku kifaa chenye uwezo mdogo kikikagua na kusaini tu.

| # | Jukumu | Kazi yake |
|---|---|---|
| 1 | Muundaji | Huanzisha PCZT kwa data ya jumla kama vile toleo la muamala, kitambulisho cha tawi la makubaliano na alama za bwawa |
| 2 | Mjenzi | Huongeza pembejeo na matokeo yaliyokusudiwa kwenye mabwawa ya uwazi, Sapling, Orchard au Ironwood |
| 3 | Mhitimishaji wa Pembejeo na Matokeo | Hutangaza kwamba pembejeo na matokeo yamekamilika, hukokotoa data ya sahihi ya kuunganisha na kusaini matumizi ya majaribio panapohitajika |
| 4 | Kisasishaji | Huambatisha muktadha kwa ajili ya majukumu ya baadaye, kama vile funguo za kutazama, anchors na mashahidi wa Merkle |
| 5 | Mthibitishaji na Msainiaji | Hutoa thibitisho na sahihi. Katika matoleo ya sasa ya PCZT, majukumu haya mawili yanajitegemea na yanaweza kutekelezwa kwa mfuatano au kwa wakati mmoja |
| 6 | Kiunganishi | Huunganisha PCZT wakati vifaa tofauti vinaposhughulikia muamala mmoja |
| 7 | Mhitimishaji wa Matumizi na Mtoaji | Hukagua kama kila kitu kinachohitajika kipo, huondoa data ya kati na kutoa muamala wa mwisho ulio tayari kutangazwa |

Msainiaji hawezi kupokea data holela na kuisaini. Anahitaji data ya kutosha kuthibitisha kwamba anachosaini kinalingana na kile unachokusudia kuidhinisha, kama vile kiasi na anwani za wapokeaji, huku akizingatia mipaka mikali ya kumbukumbu na ukubwa wa firmware. Kukabidhi uthibitishaji pia kunamaanisha kwamba mthibitishaji huona thamani za madokezo, wapokeaji na commitment, ingawa hapati kamwe mamlaka ya kutumia pesa.

Mapendekezo mawili yanalenga kizuizi hicho hicho kwa njia tofauti: ruzuku ya utafiti kuhusu mchakato wa uthibitishaji wa muda usiobadilika kwa hardware wallet za programu huria ([Ruzuku #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) na pendekezo la [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), msainiaji wa programu huria asiye na muunganisho wa mtandao anayepitisha PCZT kupitia pengo la muunganisho. Yote ni mapendekezo, si bidhaa zilizotolewa sokoni.

Pendekezo la Juni 2026 la kuunda mkusanyiko wa majaribio ya pamoja ya ushirikiano wa PCZT halikufadhiliwa na Zcash Community Grants, kwa hiyo kwa sasa hakuna mkusanyiko wa majaribio unaotumiwa na utekelezaji wote ([mazungumzo kwenye jukwaa](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Vifaa vya Ledger vina Secure Element inayotenga nyenzo za funguo na kifaa mwenyeji. Kifaa cha Ledger kinahitaji programu kwa kila sarafu, na Zcash imekuwa na programu mbili.

**Programu ya zamani: Zondax “Zcash Shielded”.** Iliundwa na Zondax, msanidi programu mwingine, na ilitumiwa pamoja na pochi saidizi kama vile Zkool. Ledger ilitangaza kwamba ingeacha kuitoa tarehe 5 Novemba 2026 na kuwaambia watumiaji wahamishe fedha kabla ya hapo. Angalia kurasa za usaidizi za Ledger ili kujua hali yake ya sasa.

**Usaidizi wa moja kwa moja: Ledger Wallet Desktop.** Tangu Septemba 2026, Ledger Wallet Desktop inaunga mkono Zcash za faragha moja kwa moja, huku kila uhamisho ukiidhinishwa kwenye kifaa cha Ledger. Inashughulikia tu ZEC zilizohifadhiwa kwenye Ironwood. Haionyeshi wala kusimamia fedha za Orchard au Sapling. Kulingana na ukurasa wa awali, inahitaji Ledger Wallet Desktop 4.21 au mpya zaidi na programu ya kifaa cha Zcash 3.9.4 au mpya zaidi, na inaunga mkono uhamisho kutoka faragha kwenda faragha, kuweka fedha kwenye bwawa la faragha, kuzitoa kwenye bwawa hilo na jumbe. ZEC za faragha bado hazipatikani kwenye programu ya simu ya Ledger.

**Kinachoondoka kwenye kifaa.** Programu ya Ledger Zcash inaweza kutoa ufunguo wa kutazama, ama UFVK au FVK ya Orchard. Haina kazi ya kurudisha ufunguo wa kutumia pesa. Kompyuta huhifadhi UFVK ili kusawazisha pochi na kufuatilia salio. Kifaa hutoa sahihi ya kuidhinisha matumizi ya pesa, na kifaa mwenyeji hupokea sahihi hiyo pekee. Kifaa mwenyeji hushughulikia uthibitishaji, sahihi ya kuunganisha na mkusanyiko wa mwisho.

**Upatanifu wa akaunti.** Programu ya zamani ilitumia mpango tofauti wa utoaji funguo kwa akaunti za faragha, kwa hiyo akaunti zake za Sapling haziwezi kutengenezwa upya moja kwa moja na programu mpya. Ndiyo maana kusitishwa kwa programu ya zamani ni muhimu kwa yeyote aliyeitumia.

**Zkool.** Zkool ndiyo mrithi wa Ywallet, ambayo iliacha kupokea masasisho, na ilitegemea programu ya Zondax ili kuwasiliana na vifaa vya Ledger. Vyanzo nilivyoweza kufungua havielezi jinsi Zkool itakavyounganishwa na vifaa vya Ledger baada ya kuondolewa kwa programu ya zamani.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone na Hito: kile pochi saidizi inapokea na kile kinachobaki kwenye kifaa" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone ni hardware wallet isiyo na muunganisho wa mtandao: hubadilishana data na pochi saidizi kupitia misimbo ya QR pekee, kamwe kwa kebo au kiungo kisichotumia waya wakati wa kusaini.

Unapounganisha Keystone na pochi saidizi kama vile Zodl (zamani ikiitwa Zashi), UFVK huhamishwa kutoka Keystone kwenda kwenye programu. Programu huitumia kutafuta miamala ya faragha inayoingia, kukokotoa salio na kusoma shughuli za faragha. Maneno ya siri na funguo za kutumia pesa hubaki kwenye Keystone, na hakuna kinachoondoka kwenye kifaa kinachotosha kuhamisha fedha. Ndiyo maana uoanishaji huo huhesabiwa kuwa hifadhi ya faragha bila mtandao.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone hutuma ufunguo wake wa kutazama kwa programu saidizi kama msimbo wa QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Ili kutumia pesa, pochi saidizi huunda muamala na kuonyesha msimbo wa QR ambao haujasainiwa. Keystone huuchanganua, kuutafsiri na kuonyesha maelezo yake kwenye skrini ili uyathibitishe, kisha husaini na kurudisha matokeo yaliyosainiwa kama msimbo wa QR ili programu iyatangaze.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Mchakato wa kutumia pesa kwa Keystone: msimbo wa QR ambao haujasainiwa hupelekwa kwenye kifaa, kisha msimbo wa QR uliosainiwa hurudishwa kwenye programu" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Kwa Ironwood, mwongozo wa uhamishaji wa Keystone unahitaji firmware 3.0.2 au mpya zaidi kwenye Keystone 3 Pro, ambayo ndiyo firmware ya Cypherpunk. Huwezi kurudi kwenye firmware ya Multi-Coin au Bitcoin-Only baada ya kuhamia kwake. Firmware 3.0.2 huongeza kusaini kwa kundi kwa PCZT kwa ajili ya Zcash. Mwongozo unataja Zodl 3.9.0 au mpya zaidi, Vizor 0.0.39 au mpya zaidi, na Noir kama pochi saidizi, na unasema fedha za Orchard hazitaisha muda wake na hakuna tarehe ya mwisho ya uhamishaji. Tazama mwongozo wa uhamishaji wa Keystone[Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito hufuata mtindo unaofanana, lakini huja na pochi yake ya Android. Wakati wa kusanidi akaunti ya kifaa, programu hupokea UFVK, Anwani ya Pamoja, alama ya kidole ya seed ya ZIP-32 na mtandao. Alama ya kidole ya seed hutambua tu akaunti ipi ni ipi na haitoi uwezo wa kutumia pesa. Programu haipokei kamwe seed au funguo za kutumia pesa.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Usanidi wa Hito: programu ya Android hupokea ufunguo wa kutazama, anwani, alama ya kidole ya seed na mtandao" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Kulingana na hatua za maendeleo zilizochapishwa na Hito, mchakato wa kuunda PCZT ambayo haijasainiwa, kuitoa, kuisaini bila mtandao na kuingiza tena PCZT iliyosainiwa unafanya kazi, pamoja na usafirishaji wa Bluetooth na utoaji wa PCZT iliyosainiwa kupitia msimbo wa QR wa BBQr. Firmware thabiti na toleo pana zaidi bado vilikuwa vinaandaliwa wakati ukurasa huu ulipokaguliwa mara ya mwisho.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Mchakato wa kusaini kwa Hito: programu huunda PCZT, Hito husaini bila mtandao, kisha programu huingiza PCZT iliyosainiwa" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Mabadiliko ya Ironwood kwa wasainiaji

Ironwood (NU6.3) iliwashwa tarehe 28 Julai 2026 kwenye block 3,428,143. Ni bwawa jipya la faragha lililojengwa kwa itifaki ya Orchard, lenye mti wake wa commitment, seti ya nullifier na bwawa la thamani. Orchard ikawa ya kutumia pesa pekee, kwa hiyo fedha mpya za faragha huwekwa kwenye Ironwood. Tazama [Ironwood](/zcash-tech/ironwood) ili kujua sababu.

Kwa hardware wallet, hii inamaanisha:

- **Funguo za kutazama zinaendelea kufanya kazi.** [ZIP 326](https://zips.z.cash/zip-0326) huweka mpokeaji na ufunguo wake wa kutazama unaoingia kwenye itifaki ya Orchard badala ya bwawa moja, kwa hivyo ufunguo huo huo husimbua madokezo ya Orchard na Ironwood. Pochi na vifaa bado vilihitaji kusasishwa ili kushughulikia bwawa jipya.
- **Toleo jipya la PCZT.** Kulingana na ukurasa asilia, Ironwood iliongeza PCZT v2 pamoja na kifurushi tofauti cha Ironwood, miamala ya toleo la 6 na sighash mpya. Katika sighash hiyo, anchors za Orchard na Ironwood hazijumuishwi, kwa hivyo kifaa lazima kihesabu upya sighash chenyewe badala ya kuamini kile ambacho kifaa shirikishi kinasema kinaidhinisha. Muundo wa utenganishaji haujabadilika: kifaa bado hurudisha sahihi ya uidhinishaji wa matumizi pekee.
- **Uhamishaji unahitaji sahihi nyingi.** Kiasi kinachovuka kati ya mabwawa huwa hadharani, kwa hivyo pochi zinaweza kugawanya uhamishaji katika miamala kadhaa kwa muda. Ndiyo maana utiaji sahihi wa kundi la PCZT ni muhimu kwa hardware wallet. Mwongozo wa Keystone unaeleza chaguo la “Hamisha kwa Faragha” la Zodl, linalogawanya salio katika kiasi cha kawaida na kutawanya matangazo kwa nyakati tofauti, na kubainisha kwamba kuhamisha salio lote katika muamala mmoja hufichua kiasi chote.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Jinsi usaidizi wa hardware wallet ulivyohama kutoka Sapling kwenda Orchard hadi Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Maswali ya kawaida

<FaqItem q="Je, pochi saidizi inaweza kutumia fedha zangu?">

Hapana. Ina ufunguo wa kutazama, unaoweza kuona shughuli lakini hauwezi kuunda sahihi ya kuidhinisha matumizi ya pesa. Hardware wallet pekee ndiyo inayoweza kufanya hivyo.

</FaqItem>

<FaqItem q="Je, pochi saidizi inaweza kuona salio na miamala yangu?">

Ndiyo. UFVK hufichua shughuli zote za faragha katika mabwawa inayohusika nayo, zikiwemo malipo yanayotoka. Kusaini bila mtandao hulinda fedha zako, lakini hakulindi faragha yako dhidi ya programu saidizi.

</FaqItem>

<FaqItem q="Itakuwaje ikiwa kompyuta yangu ina programu hasidi?">

Mshambuliaji anaweza kuona unachofanya au kubadilisha muamala ambao haujasainiwa. Ulinzi ni skrini ya kifaa: kagua kiasi na mpokeaji hapo, kwa sababu kifaa huthibitisha na kusaini chenyewe.

</FaqItem>

<FaqItem q="Kwa nini hardware wallet haiwezi kufanya kila kitu?">

Mathibitisho ya faragha yanahitaji kumbukumbu na uwezo wa kompyuta zaidi ya ulionao kifaa cha kusaini. Uthibitishaji hauhitaji mamlaka ya siri, kwa hiyo pochi saidizi huufanya na kifaa husaini tu.

</FaqItem>

<FaqItem q="Je, nahitaji kufanya jambo lolote kuhusu mabadiliko ya programu ya Ledger?">

Ikiwa ulitumia programu ya zamani ya Zondax “Zcash Shielded”, Ledger ilisema kwamba ingeacha kuitoa tarehe 5 Novemba 2026 na ikashauri kuhamisha fedha kabla ya hapo. Ledger Wallet Desktop inaunga mkono Ironwood ZEC pekee, kwa hiyo angalia kurasa za usaidizi za Ledger kabla ya kuhamisha fedha za Sapling au Orchard.

</FaqItem>

## Nyenzo za marejeleo

- [Keystone: mwongozo wa uhamishaji wa Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: jinsi ya kutumia salio lako la ZEC katika Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Njia ya kusonga mbele kwa Ledger na Zcash (jukwaa la majadiliano)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: pochi na maktaba zilizosasishwa (jukwaa la majadiliano)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito ombi la ruzuku ya hardware wallet (jukwaa la majadiliano)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Kurasa zinazohusiana

- [Funguo za kutazama](/zcash-tech/viewing-keys) - kile ufunguo wa kutazama unaweza na usichoweza kufanya
- [Ironwood](/zcash-tech/ironwood) - bwawa ambalo kupitishwa kwake kulibadilisha usaidizi wa hardware wallet
- [Halo](/zcash-tech/halo) - mfumo wa thibitisho ulio nyuma ya Orchard na Ironwood
- [Zcash Kusawazisha Pochi](/zcash-tech/zcash-wallet-syncing) - jinsi pochi saidizi hupata madokezo yako
