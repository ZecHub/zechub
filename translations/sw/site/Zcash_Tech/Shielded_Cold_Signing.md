# Kutia Saini kwa Faragha Ukiwa Nje ya Mtandao

> **Wazo kuu:** Pochi saidizi huona inachohitaji ili kuunda na kufuatilia muamala wa faragha. Ni hardware wallet pekee iliyo na mamlaka ya kuidhinisha matumizi ya pesa. Mgawanyo huo ndio lengo lote la kutia saini kwa faragha ukiwa nje ya mtandao.

## Kwa ufupi

- Kutia saini ukiwa nje ya mtandao huweka ufunguo wa kutumia pesa kwenye hardware wallet na kuiwezesha pochi saidizi iliyo mtandaoni kufanya kila kitu kingine.
- Pochi saidizi huwa na ufunguo wa kutazama (UFVK). Inaweza kuona shughuli zako za faragha na kuandaa miamala, lakini haiwezi kutia saini ili kutumia pesa.
- Miamala husafirishwa kati ya hizo mbili kama PCZT (Muamala Zcash Ulioundwa kwa Sehemu). Kifaa huukagua, huutia saini na kuurudisha.
- Kwa sasa, kutia saini kwa faragha ukiwa nje ya mtandao hufanya kazi na Ledger, Keystone na Hito, na zote tatu zinaendana na Ironwood.

## Hali kulingana na kifaa

| Kifaa | Pochi saidizi | Kiungo cha pochi saidizi | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; programu ya zamani ya Zondax inasitishwa | USB au Bluetooth | Ironwood pekee |
| Keystone 3 Pro | Zodl, Vizor, Noir | Misimbo ya QR (bila muunganisho wa mtandao) | Firmware 3.0.2 au mpya zaidi |
| Hito | Pochi Android yenyewe ya Hito | Misimbo ya QR na Bluetooth | Inatengenezwa |

## Kwa nini kazi imegawanywa

Muamala wa faragha ni mzito zaidi kuliko muamala wa uwazi. Unahusisha madokezo, nullifier, mathibitisho ya maarifa sifuri na sahihi. Hardware wallet ina kumbukumbu na uwezo mdogo wa kompyuta, kwa hiyo haipaswi kufanya kazi yote. Kutia saini ukiwa nje ya mtandao hugawanya kazi kulingana na kile kinachohitaji kuaminika:

| Hatua | Kazi yake | Inatekelezwa wapi |
|---|---|---|
| Uundaji | Huchagua madokezo ya kutumia, huweka pembejeo, matokeo na ada, na hukokotoa nullifier | Pochi saidizi |
| Uthibitishaji | Huzalisha thibitisho la maarifa sifuri (Halo 2 kwa ajili ya Orchard na Ironwood, Groth16 kwa ajili ya Sapling) | Pochi saidizi |
| Kutia saini | Hutoa sahihi inayoidhinisha matumizi ya pesa | Hardware wallet |

Uthibitishaji na kutia saini ni mambo tofauti. Thibitisho huonyesha kuwa muamala unafuata kanuni za itifaki. Sahihi huonyesha kuwa mmiliki ameidhinisha uhamisho huu mahususi. Uthibitishaji unahitaji rasilimali nyingi na hauhitaji mamlaka ya siri. Kutia saini hakuhitaji rasilimali nyingi na kunahitaji ufunguo wa kutumia pesa, ndiyo maana kunapaswa kufanywa kwenye kifaa.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Funguo: pochi saidizi inaweza kuwa na nini na haiwezi kuwa na nini

Kila bwawa la faragha hupata funguo zake kutoka kwenye mzizi mmoja kwa mpangilio wa matawi. Mamlaka ya kutumia pesa na uwezo wa kutazama ni matawi mawili tofauti, na ufuatiliaji wa ufunguo huelekea upande mmoja tu: ufunguo wa kutazama hauwezi kubadilishwa kuwa ufunguo wa kutumia pesa.

- **Ufunguo wa kutumia pesa.** Huidhinisha matumizi ya pesa. Katika kutia saini ukiwa nje ya mtandao, hubaki ndani ya hardware wallet na hautolewi kamwe.
- **Ufunguo kamili wa kutazama (FVK), unaoshirikiwa kama Full Viewing Key Iliyounganishwa (UFVK).** Hutokana na ufunguo wa kutumia pesa. Huziwezesha programu kutambua na kusimbua shughuli za faragha za pochi, ikiwemo malipo yanayotoka, na kukokotoa salio. Hauwezi kuidhinisha matumizi ya pesa.
- **Anwani zilizobadilishwa anuwai.** Anwani nyingi zisizoweza kuhusishwa hushiriki ufunguo mmoja wa kutazama, kwa hiyo kuzalisha anwani zaidi hakuzidishi kazi ya kuchanganua.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Ufuatiliaji wa funguo katika Sapling na Orchard: ufunguo wa kutumia pesa hugawanyika kuwa ufunguo unaoidhinisha matumizi ya pesa na ufunguo kamili wa kutazama" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash tayari hutenganisha hivyo viwili katika kiwango cha itifaki, kwa hiyo watengenezaji wa hardware wallet hujenga juu ya muundo uliopo badala ya kubuni muundo wao.

> **Tahadhari kuhusu faragha.** Pochi saidizi yenye UFVK haiwezi kuiba pesa zako, lakini inaweza kuona shughuli zako zote za faragha. Ina mamlaka ya kutazama, si “taarifa za umma” pekee. Sakinisha programu saidizi unayoamini.

## Kutenga funguo

Kutenga funguo kunamaanisha kuwa funguo zinazoweza kuidhinisha matumizi ya pesa hazitoki kamwe kwenye hardware wallet. Ikiwa kompyuta au simu inayoendesha pochi saidizi imeingiliwa, mshambuliaji anaweza kufuatilia unachofanya au kubadilisha muamala ambao bado haujatiwa saini kabla ya kutiwa saini, lakini hawezi kutoa ufunguo wa kutumia pesa kutoka kwenye kifaa. Ndiyo maana kifaa lazima kikuonyeshe kinachokaribia kutia saini na kukithibitisha chenyewe, badala ya kutia saini chochote kinachotumwa na pochi saidizi.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Kutenga funguo: pochi saidizi huandaa muamala, na hardware wallet pekee ndiyo inayoweza kuutia saini" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: muundo wa kuhamishia muamala

PCZT ni kifupi cha Muamala Zcash Ulioundwa kwa Sehemu. Ni kontena sanifu linalobeba muamala kati ya washiriki wanaouunda, ili kompyuta yenye uwezo mkubwa iweze kuunda na kutoa thibitisho la muamala huku kifaa chenye uwezo mdogo kikikagua na kutia saini pekee.

| # | Jukumu | Kazi yake |
|---|---|---|
| 1 | Muundaji | Huanza PCZT kwa data za jumla kama vile toleo la muamala, kitambulisho cha tawi la makubaliano na alama za bwawa |
| 2 | Mjenzi | Huongeza pembejeo na matokeo yaliyokusudiwa katika mabwawa ya uwazi, Sapling, Orchard au Ironwood |
| 3 | Mhitimishaji wa Pembejeo na Matokeo | Hutangaza kuwa pembejeo na matokeo yamekamilika, hukokotoa data za sahihi inayofunga na kutia saini miamala ya majaribio pale inapohitajika |
| 4 | Kisasishaji | Huambatisha muktadha kwa ajili ya majukumu ya baadaye, kama vile funguo za kutazama, anchors na mashahidi wa Merkle |
| 5 | Mtoa Thibitisho na Mtia Saini | Huzalisha thibitisho na sahihi. Katika matoleo ya sasa ya PCZT, majukumu haya mawili hayategemeani na yanaweza kutekelezwa kwa mfuatano au kwa wakati mmoja |
| 6 | Kiunganishi | Huunganisha PCZT wakati vifaa tofauti vinapofanyia kazi muamala mmoja |
| 7 | Mhitimishaji wa Matumizi ya Pesa na Mtoa Muamala | Hukagua kuwa kila kitu kinachohitajika kipo, huondoa data za mpito na kutoa muamala wa mwisho ulio tayari kutangazwa kwenye mtandao |

Mtia saini hawezi kupokea data yoyote tu na kuitia saini. Anahitaji data za kutosha kuthibitisha kuwa anachotia saini kinalingana na unachokusudia kuidhinisha, kama vile kiasi na anwani za wapokeaji, huku akizingatia mipaka mikali ya kumbukumbu na ukubwa wa firmware. Kukabidhi uthibitishaji pia kunamaanisha kuwa mtoa thibitisho huona thamani za madokezo, wapokeaji na commitment, ingawa hapati kamwe mamlaka ya kutumia pesa.

Mapendekezo mawili yanalenga kikwazo hicho hicho kwa njia tofauti: ruzuku ya utafiti kuhusu mchakato wa uthibitishaji wa muda usiobadilika kwa hardware wallet za programu huria ([Ruzuku #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) na pendekezo la [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), kifaa cha kutia saini cha programu huria kisichounganishwa na mtandao kinachopitisha PCZT kupitia pengo la mtandao. Yote mawili ni mapendekezo, si bidhaa zilizotolewa.

Pendekezo la Juni 2026 la kifurushi cha pamoja cha majaribio ya utangamano wa PCZT halikufadhiliwa na Zcash Community Grants, kwa hiyo kwa sasa hakuna kifurushi cha pamoja cha majaribio katika utekelezaji mbalimbali ([Mjadala wa jukwaani](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Vifaa vya Ledger vina Secure Element inayoweka nyenzo za funguo mbali na kifaa kikuu. Kifaa cha Ledger kinahitaji programu kwa kila sarafu, na Zcash imekuwa na programu mbili.

**Programu ya zamani: Zondax “Zcash Shielded”.** Iliundwa na Zondax, msanidi programu mwingine, na ilitumika pamoja na pochi saidizi kama vile Zkool. Ledger ilitangaza kuwa itaacha kuitoa tarehe 5 Novemba 2026, na kuwaambia watumiaji kuhamisha pesa kabla ya wakati huo. Angalia kurasa za usaidizi za Ledger ili kupata hali yake ya sasa.

**Usaidizi wa ndani: Ledger Wallet Desktop.** Tangu Septemba 2026, Ledger Wallet Desktop inasaidia Zcash za faragha moja kwa moja, huku kila uhamisho ukiidhinishwa kwenye kifaa cha Ledger. Inashughulikia ZEC zilizohifadhiwa kwenye Ironwood pekee. Haionyeshi wala kusimamia pesa za Orchard au Sapling. Kulingana na ukurasa wa awali, inahitaji Ledger Wallet Desktop 4.21 au mpya zaidi na programu ya kifaa cha Zcash 3.9.4 au mpya zaidi, na inasaidia uhamisho kutoka faragha hadi faragha, kuweka pesa kwenye bwawa la faragha, kutoa pesa kutoka bwawa la faragha na jumbe. ZEC ya faragha bado haipatikani kwenye programu ya simu ya Ledger.

**Kinachotoka kwenye kifaa.** Programu ya Ledger Zcash inaweza kutoa ufunguo wa kutazama, ama UFVK au FVK ya Orchard. Haina kazi ya kurudisha ufunguo wa kutumia pesa. Kompyuta huhifadhi UFVK ili kusawazisha na kufuatilia salio. Kifaa hutoa sahihi ya kuidhinisha matumizi ya pesa, na kifaa mwenyeji hupokea sahihi hiyo pekee. Kifaa mwenyeji hushughulikia uthibitishaji, sahihi inayofunga na uundaji wa mwisho.

**Utangamano wa akaunti.** Programu ya zamani ilitumia mpango tofauti wa ufuatiliaji wa funguo kwa akaunti za faragha, kwa hiyo akaunti zake za Sapling haziwezi kunakiliwa tu na programu mpya. Ndiyo maana kusitishwa kwa programu ya zamani ni muhimu kwa mtu yeyote aliyeitumia.

**Zkool.** Zkool ndiyo mrithi wa Ywallet, ambayo iliacha kupokea masasisho, na ilitegemea programu ya Zondax kuwasiliana na vifaa vya Ledger. Vyanzo nilivyoweza kufungua havielezi jinsi Zkool itakavyounganishwa na vifaa vya Ledger baada ya programu ya zamani kuondolewa.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone na Hito: kile kinachopokewa na pochi saidizi na kile kinachobaki kwenye kifaa" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone ni hardware wallet isiyounganishwa na mtandao: hubadilishana data na pochi saidizi kupitia misimbo ya QR pekee, kamwe si kwa kebo au kiungo kisichotumia waya wakati wa kutia saini.

Unapounganisha Keystone na pochi saidizi kama vile Zodl (zamani Zashi), UFVK huhamishwa kutoka Keystone hadi kwenye programu. Programu huitumia kutafuta miamala ya faragha inayoingia, kubaini salio na kusoma shughuli za faragha. Seed na funguo za kutumia pesa hubaki kwenye Keystone, na hakuna kinachotoka kwenye kifaa kinachotosha kuhamisha pesa. Ndiyo maana muunganiko huo huhesabika kuwa hifadhi baridi ya faragha.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone hutuma ufunguo wake wa kutazama kwa programu saidizi kama msimbo wa QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Ili kutumia pesa, pochi saidizi huunda muamala na kuonyesha msimbo wa QR ambao haujatiwa saini. Keystone huuchanganua, kuuchambua, hukuonyesha maelezo kwenye skrini yake ili uyathibitishe, hutia saini na kurudisha matokeo yaliyotiwa saini kama msimbo wa QR ili programu iyatangaze kwenye mtandao.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Mchakato wa kutumia pesa wa Keystone: msimbo wa QR ambao haujatiwa saini hutumwa kwenye kifaa, na msimbo wa QR uliotiwa saini hurudishwa kwenye programu" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Kwa Ironwood, mwongozo wa kuhamia wa Keystone unahitaji firmware 3.0.2 au mpya zaidi kwenye Keystone 3 Pro, ambayo ni firmware ya Cypherpunk. Huwezi kurejea kwenye firmware ya Multi-Coin au Bitcoin-Only baada ya kuhamia humo. Firmware 3.0.2 huongeza utiaji saini wa kundi wa PCZT kwa Zcash. Mwongozo unataja Zodl 3.9.0 au mpya zaidi, Vizor 0.0.39 au mpya zaidi, na Noir kuwa pochi saidizi, na unasema kuwa pesa za Orchard hazina muda wa kuisha na hakuna tarehe ya mwisho ya kuhamia. Tazama mwongozo wa kuhamia wa Keystone[Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito hutumia mfumo unaofanana, lakini huja na pochi yake ya Android. Wakati wa kusanidi akaunti ya hardware, programu hupokea UFVK, Anwani Iliyounganishwa, alama ya kidole ya seed ya ZIP-32 na mtandao. Alama ya kidole ya seed hutambua tu akaunti ipi ni ipi na haitoi uwezo wa kutumia pesa. Programu haipokei kamwe seed au funguo za kutumia pesa.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Usanidi wa awali wa Hito: programu ya Android hupokea ufunguo wa kutazama, anwani, alama ya kidole ya seed na mtandao" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Kulingana na hatua muhimu za maendeleo zilizochapishwa na Hito, mchakato wa kuunda PCZT ambayo haijatiwa saini, kuitoa, kuitia saini bila muunganisho wa mtandao na kuingiza tena PCZT iliyotiwa saini unafanya kazi, kwa kutumia usafirishaji wa Bluetooth na utoaji wa QR wa BBQr kwa PCZT iliyotiwa saini. Firmware thabiti na toleo pana zaidi bado vilikuwa vinaandaliwa wakati ukurasa huu ulipokaguliwa mara ya mwisho.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Mchakato wa kutia saini wa Hito: programu huunda PCZT, Hito huitia saini bila muunganisho wa mtandao, kisha programu huingiza PCZT iliyotiwa saini" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Mabadiliko ya Ironwood kwa watia saini

Ironwood (NU6.3) ilianza kutumika tarehe 28 Julai 2026 kwenye block 3,428,143. Ni bwawa jipya la faragha lililojengwa kwa itifaki ya Orchard, lenye mti wake wa commitment, seti ya nullifier na bwawa la thamani. Orchard ikawa ya matumizi ya pesa pekee, kwa hiyo pesa mpya za faragha huenda kwenye Ironwood. Tazama [Ironwood](/zcash-tech/ironwood) ili kujua sababu.

Kwa hardware wallet, hii inamaanisha:

- **Funguo za kutazama zinaendelea kufanya kazi.** [ZIP 326](https://zips.z.cash/zip-0326) huunganisha mpokeaji na ufunguo wake wa kutazama unaoingia na itifaki ya Orchard badala ya bwawa moja, kwa hiyo ufunguo huohuo hufungua madokezo ya Orchard na Ironwood. Pochi na vifaa bado vilihitaji kusasishwa ili viweze kushughulikia bwawa jipya.
- **Toleo jipya la PCZT.** Kulingana na ukurasa asilia, Ironwood iliongeza PCZT v2 pamoja na kifurushi tofauti cha Ironwood, miamala ya toleo la 6 na sighash mpya. Katika sighash hiyo, anchor za Orchard na Ironwood hazijumuishwi, kwa hiyo kifaa lazima kihesabu upya sighash chenyewe badala ya kuamini kile ambacho kifaa shirikishi kinasema kinaidhinisha. Muundo wa utengaji haujabadilika: kifaa bado hurejesha sahihi ya kuidhinisha matumizi ya pesa pekee.
- **Uhamishaji unahitaji sahihi nyingi.** Kiasi kinachohamishwa kati ya mabwawa huonekana hadharani, kwa hiyo pochi zinaweza kugawanya uhamishaji katika miamala kadhaa kwa muda. Ndiyo maana utiaji sahihi wa kundi la PCZT ni muhimu kwa hardware wallet. Mwongozo wa Keystone unaeleza chaguo la “Hamisha kwa Faragha” la Zodl, ambalo hugawanya salio katika viwango vya kawaida na kusambaza matangazo kwa nyakati tofauti, na unabainisha kuwa kuhamisha salio lote katika muamala mmoja hufichua kiasi chote.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Jinsi usaidizi wa hardware wallet ulivyohama kutoka Sapling hadi Orchard na kisha Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Maswali ya kawaida

<FaqItem q="Can the companion wallet spend my funds?">

Hapana. Ina ufunguo wa kutazama, ambao unaweza kuona shughuli lakini hauwezi kuunda sahihi ya kuidhinisha matumizi ya pesa. Hardware wallet pekee ndiyo inayoweza kufanya hivyo.

</FaqItem>

<FaqItem q="Can the companion wallet see my balance and transactions?">

Ndiyo. UFVK hufichua shughuli zote za faragha katika mabwawa inayoshughulikia, ikiwemo malipo yanayotoka. Kutia saini ukiwa nje ya mtandao hulinda pesa zako, si faragha yako dhidi ya programu saidizi.

</FaqItem>

<FaqItem q="What if my computer has malware?">

Mshambuliaji anaweza kufuatilia unachofanya au kubadilisha muamala ambao haujatiwa saini. Skrini ya kifaa ndiyo kinga: kagua kiasi na mpokeaji hapo, kwa sababu kifaa huthibitisha na kutia saini chenyewe.

</FaqItem>

<FaqItem q="Why can't the hardware wallet do everything?">

Mathibitisho ya faragha yanahitaji kumbukumbu na uwezo wa kompyuta zaidi ya ulio nao kifaa cha kutia saini. Uthibitishaji hauhitaji mamlaka ya siri, kwa hiyo pochi saidizi huufanya, na kifaa hutia saini pekee.

</FaqItem>

<FaqItem q="Do I need to do anything about the Ledger app change?">

Ikiwa ulitumia programu ya zamani ya Zondax “Zcash Shielded”, Ledger ilisema kuwa itaacha kuitoa tarehe 5 Novemba 2026 na kushauri kuhamisha pesa kabla ya wakati huo. Ledger Wallet Desktop inasaidia Ironwood ZEC pekee, kwa hiyo angalia kurasa za usaidizi za Ledger kabla ya kuhamisha pesa za Sapling au Orchard.

</FaqItem>

## Rasilimali

- [Keystone: mwongozo wa kuhamia wa Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: jinsi ya kutumia salio lako la faragha la ZEC katika Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Njia ya kusonga mbele kwa Ledger na Zcash (jukwaa)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: pochi na maktaba zilizosasishwa (jukwaa)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito maombi ya ruzuku ya hardware wallet (jukwaa)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Kurasa zinazohusiana

- [Funguo za kutazama](/zcash-tech/viewing-keys) - ufunguo wa kutazama unaweza na hauwezi kufanya nini
- [Ironwood](/zcash-tech/ironwood) - bwawa ambalo kupokelewa kwake kulibadilisha usaidizi wa hardware wallet
- [Halo](/zcash-tech/halo) - mfumo wa thibitisho ulio nyuma ya Orchard na Ironwood
- [Zcash Kusawazisha Pochi](/zcash-tech/zcash-wallet-syncing) - jinsi pochi saidizi hupata madokezo yako
