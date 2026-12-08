# Utiaji sahihi wa baridi

> **Wazo kuu:** Pochi saidizi huona kinachohitajika ili kuunda na kufuatilia muamala wa faragha. Ni hardware wallet pekee inayoshikilia mamlaka ya kuidhinisha matumizi ya pesa. Mgawanyo huo ndio lengo kuu la utiaji sahihi wa baridi.

## Kwa kifupi

- Utiaji sahihi wa baridi huweka ufunguo wa kutumia pesa kwenye hardware wallet na kuruhusu pochi saidizi iliyo mtandaoni kufanya kila kitu kingine.
- Pochi saidizi hushikilia ufunguo wa kutazama (viewing key) (UFVK). Inaweza kuona shughuli zako za faragha na kuandaa miamala, lakini haiwezi kutia sahihi idhini ya kutumia pesa.
- Miamala husafirishwa kati ya hizo mbili kama PCZT (Muamala wa Zcash Ulioundwa kwa Sehemu). Kifaa huukagua, hutia sahihi, kisha huurudisha.
- Kwa sasa, utiaji sahihi wa baridi wa miamala ya faragha hufanya kazi na Ledger, Keystone na Hito, na zote tatu zinajipatanisha na Ironwood.

## Hali kulingana na kifaa

| Kifaa | Pochi saidizi | Muunganisho na pochi saidizi | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; programu ya zamani ya Zondax inaondolewa | USB au Bluetooth | Ironwood pekee |
| Keystone 3 Pro | Zodl, Vizor, Noir | Misimbo ya QR (bila muunganisho wa mtandao) | Firmware 3.0.2 au mpya zaidi |
| Hito | Pochi ya Hito yenyewe ya Android | Misimbo ya QR na Bluetooth | Inaendelezwa |

## Kwa nini kazi imegawanywa

Muamala wa faragha una uzito zaidi kuliko muamala wa uwazi. Unahusisha madokezo, nullifier, mathibitisho ya maarifa sifuri na sahihi. Hardware wallet ina kumbukumbu na uwezo mdogo wa kompyuta, kwa hiyo haipaswi kufanya kazi hiyo yote. Utiaji sahihi wa baridi hugawa kazi kulingana na kile kinachohitaji kuaminika:

| Hatua | Kazi yake | Mahali inapotekelezwa |
|---|---|---|
| Uundaji | Huchagua madokezo ya kutumia, huweka pembejeo, matokeo na ada, na kukokotoa nullifier | Pochi saidizi |
| Uthibitishaji | Hutoa thibitisho la maarifa sifuri (Halo 2 kwa Orchard na Ironwood, Groth16 kwa Sapling) | Pochi saidizi |
| Utiaji sahihi | Hutoa sahihi inayoidhinisha matumizi ya pesa | Hardware wallet |

Uthibitishaji na utiaji sahihi ni vitu tofauti. Thibitisho huonyesha kwamba muamala unafuata kanuni za itifaki. Sahihi huonyesha kwamba mmiliki ameidhinisha uhamisho huu mahususi. Uthibitishaji unahitaji rasilimali nyingi na hauhitaji mamlaka yoyote ya siri. Utiaji sahihi ni mwepesi na unahitaji ufunguo wa kutumia pesa, ndiyo maana unapaswa kufanyika kwenye kifaa.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Funguo: pochi saidizi inaweza na haiwezi kuwa na nini

Kila bwawa la faragha huzalisha funguo zake kama mti kutoka kwenye mzizi mmoja. Mamlaka ya kutumia pesa na uwezo wa kutazama ni matawi mawili tofauti, na utokaji wa funguo huelekea upande mmoja tu: ufunguo wa kutazama hauwezi kubadilishwa kuwa ufunguo wa kutumia pesa.

- **Ufunguo wa kutumia pesa.** Huidhinisha matumizi ya pesa. Katika utiaji sahihi wa baridi, hubaki ndani ya hardware wallet na hautolewi kamwe.
- **Ufunguo kamili wa kutazama (FVK), unaoshirikiwa kama Full Viewing Key (UFVK) ya Pamoja.** Hutokana na ufunguo wa kutumia pesa. Huisaidia programu kutambua na kusimbua shughuli za faragha za pochi, ikiwemo malipo yanayotumwa, na kukokotoa salio. Hauwezi kuidhinisha matumizi ya pesa.
- **Anwani zilizotofautishwa.** Anwani nyingi zisizoweza kuhusishwa hushiriki ufunguo mmoja wa kutazama, kwa hiyo kuzalisha anwani zaidi hakuongezi kazi ya kuchanganua.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Key derivation in Sapling and Orchard: a spending key branches into a spend-authorizing key and a full viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash tayari hutenganisha hivi viwili katika kiwango cha itifaki, kwa hiyo watengenezaji wa hardware wallet hujenga juu ya muundo uliopo badala ya kubuni muundo wao wenyewe.

> **Tahadhari kuhusu faragha.** Pochi saidizi yenye UFVK haiwezi kuiba fedha zako, lakini inaweza kuona shughuli zako zote za faragha. Ina mamlaka ya kutazama, si “taarifa za umma” tu. Sakinisha programu saidizi unayoamini.

## Utengano wa funguo

Utengano wa funguo unamaanisha kwamba funguo zinazoweza kuidhinisha matumizi ya pesa haziondoki kamwe kwenye hardware wallet. Ikiwa kompyuta au simu inayoendesha pochi saidizi imeingiliwa, mshambuliaji anaweza kuona unachofanya au kubadilisha muamala ambao bado haujatiwa sahihi kabla haujatiwa sahihi, lakini hawezi kutoa ufunguo wa kutumia pesa kutoka kwenye kifaa. Ndiyo maana kifaa lazima kikuonyeshe kinachotaka kutia sahihi na kukithibitisha chenyewe, badala ya kutia sahihi chochote kinachotumwa na pochi saidizi.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Key isolation: the companion wallet prepares the transaction, and only the hardware wallet can sign it" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: muundo wa kukabidhiana

PCZT ni kifupi cha Muamala wa Zcash Ulioundwa kwa Sehemu. Ni kontena sanifu linalosafirisha muamala kati ya washiriki wanaouunda, ili kompyuta yenye uwezo mkubwa iweze kuunda na kuthibitisha muamala huku kifaa chenye uwezo mdogo kikikagua na kutia sahihi pekee.

| # | Jukumu | Kazi yake |
|---|---|---|
| 1 | Muundaji | Huanzisha PCZT kwa data ya jumla kama vile toleo la muamala, kitambulisho cha tawi la makubaliano na alama za mabwawa |
| 2 | Mjenzi | Huongeza pembejeo na matokeo yaliyokusudiwa katika mabwawa ya uwazi, Sapling, Orchard au Ironwood |
| 3 | Mhitimishaji wa IO | Hutangaza kwamba pembejeo na matokeo vimekamilika, hukokotoa data ya sahihi inayofunga, na hutia sahihi matumizi ya pesa ya majaribio inapohitajika |
| 4 | Kisasishaji | Huambatisha muktadha kwa majukumu yatakayofuata, kama vile funguo za kutazama, anchors na mashahidi wa Merkle |
| 5 | Mthibitishaji na Mtia sahihi | Hutoa thibitisho na sahihi. Katika matoleo ya sasa ya PCZT, majukumu haya mawili hayategemeani na yanaweza kutekelezwa kwa mfuatano au sambamba |
| 6 | Mchanganyaji | Huunganisha PCZT wakati vifaa tofauti vinafanya kazi kwenye muamala mmoja |
| 7 | Mhitimishaji wa Matumizi ya Pesa na Mtoaji | Hukagua kwamba kila kitu kinachohitajika kipo, huondoa data ya kati na kutoa muamala wa mwisho ulio tayari kutangazwa |

Mtiaji sahihi hawezi kupokea data yoyote tu na kuitia sahihi. Anahitaji data ya kutosha kuthibitisha kwamba anachotia sahihi kinalingana na unachokusudia kuidhinisha, kama vile kiasi na anwani za wapokeaji, huku akizingatia mipaka mikali ya kumbukumbu na ukubwa wa firmware. Kukabidhi uthibitishaji pia kunamaanisha kwamba mthibitishaji huona thamani za madokezo, wapokeaji na commitment, ingawa hapati kamwe mamlaka ya kutumia pesa.

Mapendekezo mawili yanalenga kikwazo kilekile kutoka pande tofauti: ruzuku ya utafiti kuhusu mchakato wa uthibitishaji wa muda usiobadilika kwa hardware wallet za chanzo huria ([Ruzuku #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) na pendekezo la [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), kifaa cha kutia sahihi cha chanzo huria kisichounganishwa na mtandao kinachopitisha PCZT kupitia pengo la mtandao. Yote ni mapendekezo, si bidhaa zilizotolewa.

Pendekezo la Juni 2026 la kuunda mfumo wa pamoja wa majaribio ya ushirikiano wa PCZT halikufadhiliwa na Zcash Community Grants, kwa hiyo kwa sasa hakuna mfumo wa pamoja wa majaribio kwa utekelezaji mbalimbali ([Mazungumzo ya jukwaani](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Vifaa vya Ledger vina Secure Element inayotenga nyenzo za funguo na mfumo mwenyeji. Kifaa cha Ledger kinahitaji programu kwa kila sarafu, na Zcash imekuwa na programu mbili.

**Programu ya zamani: Zondax “Zcash Shielded”.** Iliundwa na Zondax, msanidi programu mwingine, na ilitumika pamoja na pochi saidizi kama vile Zkool. Ledger ilitangaza kwamba ingeacha kuitoa tarehe 5 Novemba 2026, na kuwaambia watumiaji wahamishe fedha kabla ya hapo. Angalia kurasa za usaidizi za Ledger ili kupata hali yake ya sasa.

**Usaidizi asilia: Ledger Wallet Desktop.** Tangu Septemba 2026, Ledger Wallet Desktop hutumia Zcash za faragha moja kwa moja, huku kila uhamisho ukiidhinishwa kwenye kifaa cha Ledger. Hushughulikia ZEC zilizohifadhiwa kwenye Ironwood pekee. Haionyeshi wala kusimamia fedha za Orchard au Sapling. Kulingana na ukurasa wa awali, inahitaji Ledger Wallet Desktop 4.21 au mpya zaidi na programu ya kifaa cha Zcash 3.9.4 au mpya zaidi, na hutumia uhamisho kutoka faragha hadi faragha, kuficha fedha, kuondoa faragha na jumbe. ZEC za faragha bado hazipatikani kwenye programu ya simu ya Ledger.

**Kinachoondoka kwenye kifaa.** Programu ya Ledger Zcash inaweza kutoa ufunguo wa kutazama, ama UFVK au FVK ya Orchard. Haina utendaji wa kurejesha ufunguo wa kutumia pesa. Kompyuta huhifadhi UFVK ili kusawazisha na kufuatilia salio. Kifaa hutoa sahihi ya idhini ya kutumia pesa, na mfumo mwenyeji hupokea sahihi hiyo pekee. Mfumo mwenyeji hushughulikia uthibitishaji, sahihi inayofunga na uundaji wa mwisho.

**Upatanifu wa akaunti.** Programu ya zamani ilitumia mpango tofauti wa utoaji wa funguo kwa akaunti za faragha, kwa hiyo akaunti zake za Sapling haziwezi kuundwa upya moja kwa moja kwa kutumia programu mpya. Ndiyo maana kusitishwa kwa programu ya zamani ni muhimu kwa yeyote aliyeitumia.

**Zkool.** Zkool ndiyo mrithi wa Ywallet, ambayo haipokei tena masasisho, na ilitegemea programu ya Zondax kuwasiliana na vifaa vya Ledger. Vyanzo nilivyoweza kufungua havielezi jinsi Zkool itakavyounganishwa na vifaa vya Ledger baada ya programu ya zamani kuondolewa.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone and Hito: what the companion receives and what stays on the device" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone ni hardware wallet isiyounganishwa na mtandao: hubadilishana data na pochi saidizi kupitia misimbo ya QR pekee, na kamwe si kupitia kebo au muunganisho wa pasiwaya wakati wa kutia sahihi.

Unapounganisha Keystone na pochi saidizi kama vile Zodl (zamani Zashi), UFVK huhamishwa kutoka Keystone hadi kwenye programu. Programu huitumia kupata miamala ya faragha inayoingia, kukokotoa salio na kusoma shughuli za faragha. Seed na funguo za kutumia pesa hubaki ndani ya Keystone, na hakuna kinachoondoka kwenye kifaa kinachotosha kuhamisha fedha. Ndiyo maana muunganiko huu huhesabika kama hifadhi baridi ya faragha.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone sends its viewing key to the companion app as a QR code" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Ili kutumia pesa, pochi saidizi huunda muamala na kuonyesha msimbo wa QR ambao haujatiwa sahihi. Keystone huusoma, kuuchanganua, kuonyesha maelezo kwenye skrini yake ili uyathibitishe, kutia sahihi, kisha kurudisha matokeo yaliyotiwa sahihi kama msimbo wa QR ili programu iyatangaze.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystone spending flow: unsigned QR to the device, signed QR back to the app" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Kwa Ironwood, mwongozo wa uhamishaji wa Keystone unahitaji firmware 3.0.2 au mpya zaidi kwenye Keystone 3 Pro, ambayo ni firmware ya Cypherpunk. Huwezi kurejea kwenye firmware ya Multi-Coin au Bitcoin-Only baada ya kuhamia humo. Firmware 3.0.2 huongeza utiaji sahihi wa PCZT kwa mafungu kwa ajili ya Zcash. Mwongozo unataja Zodl 3.9.0 au mpya zaidi, Vizor 0.0.39 au mpya zaidi, na Noir kuwa pochi saidizi, na unasema kwamba fedha za Orchard hazitaisha muda wake na hakuna tarehe ya mwisho ya kuzihamisha. Tazama mwongozo wa uhamishaji wa Keystone[Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito hutumia mfumo unaofanana, lakini huja na pochi yake ya Android. Wakati wa kuanzisha akaunti ya kifaa, programu hupokea UFVK, Anwani ya Pamoja, alama ya kidole ya seed ya ZIP-32 na mtandao. Alama ya kidole ya seed hutambua tu akaunti ipi ni ipi na haitoi uwezo wa kutumia pesa. Programu haipokei kamwe seed wala funguo za kutumia pesa.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hito onboarding: the Android app receives the viewing key, address, seed fingerprint and network" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Kulingana na hatua za maendeleo zilizochapishwa na Hito, mchakato wa kuunda PCZT ambayo haijatiwa sahihi, kuitoa, kuitia sahihi bila muunganisho wa mtandao na kuingiza tena PCZT iliyotiwa sahihi unafanya kazi, pamoja na usafirishaji wa Bluetooth na utoaji wa PCZT iliyotiwa sahihi kwa msimbo wa QR wa BBQr. Firmware thabiti na kutolewa kwa upana zaidi vilikuwa bado vinaendelea wakati ukurasa huu ulipokaguliwa mara ya mwisho.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hito signing flow: the app creates the PCZT, Hito signs offline, the app imports the signed PCZT" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Mabadiliko ya Ironwood kwa wanaotia sahihi

Ironwood (NU6.3) ilianzishwa tarehe 28 Julai 2026 kwenye block ya 3,428,143. Ni bwawa jipya la faragha lililojengwa kwa kutumia itifaki ya Orchard, lenye mti wake wa commitment, seti yake ya nullifier na bwawa lake la thamani. Orchard ikawa ya matumizi ya pesa pekee, kwa hiyo fedha mpya za faragha huenda kwenye Ironwood. Tazama [Ironwood](/zcash-tech/ironwood) ili kujua sababu.

Kwa hardware wallet, hii inamaanisha:

- **Funguo za kutazama zinaendelea kufanya kazi.** [ZIP 326](https://zips.z.cash/zip-0326) hufunga mpokeaji na ufunguo wake wa kutazama unaoingia kwenye itifaki ya Orchard badala ya bwawa moja, kwa hiyo ufunguo huohuo husimbua madokezo ya Orchard na Ironwood. Pochi na vifaa bado vilihitaji kusasishwa ili kushughulikia bwawa jipya.
- **Toleo jipya la PCZT.** Kulingana na ukurasa wa awali, Ironwood iliongeza PCZT v2 yenye kifurushi tofauti cha Ironwood, miamala ya toleo la 6 na sighash mpya. Katika sighash hiyo, anchors za Orchard na Ironwood hazijumuishwi, kwa hiyo kifaa lazima kikokotoe upya sighash chenyewe badala ya kuamini madai ya pochi saidizi kuhusu kinachoidhinishwa. Mfumo wa utengano haujabadilika: kifaa bado hurejesha sahihi ya idhini ya kutumia pesa pekee.
- **Uhamishaji unahitaji sahihi nyingi.** Kiasi kinachohamishwa kati ya mabwawa huwa hadharani, kwa hiyo pochi zinaweza kugawa uhamishaji katika miamala kadhaa kwa muda. Ndiyo maana utiaji sahihi wa PCZT kwa mafungu ni muhimu kwa hardware wallet. Mwongozo wa Keystone unaeleza chaguo la “Hamisha kwa Faragha” la Zodl, linalogawa salio katika kiasi sanifu na kusambaza matangazo kwa nyakati tofauti, na unataja kwamba kuhamisha salio lote katika muamala mmoja hufichua kiasi chote.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="How hardware wallet support moved from Sapling to Orchard to Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Maswali ya kawaida

<FaqItem q="Can the companion wallet spend my funds?">

Hapana. Pochi saidizi hushikilia ufunguo wa kutazama, unaoweza kuona shughuli lakini hauwezi kutoa sahihi ya idhini ya kutumia pesa. Hardware wallet pekee ndiyo inayoweza kufanya hivyo.

</FaqItem>

<FaqItem q="Can the companion wallet see my balance and transactions?">

Ndiyo. UFVK hufichua shughuli zote za faragha za mabwawa inayohusika nayo, ikiwemo malipo yanayotumwa. Utiaji sahihi wa baridi hulinda fedha zako, lakini haukufichi faragha yako dhidi ya programu saidizi.

</FaqItem>

<FaqItem q="What if my computer has malware?">

Mshambuliaji anaweza kuona unachofanya au kubadilisha muamala ambao haujatiwa sahihi. Skrini ya kifaa ndiyo kinga: Kagua kiasi na mpokeaji hapo, kwa sababu kifaa huthibitisha na kutia sahihi chenyewe.

</FaqItem>

<FaqItem q="Why can't the hardware wallet do everything?">

Mathibitisho ya faragha yanahitaji kumbukumbu na uwezo mkubwa zaidi wa kompyuta kuliko kifaa cha kutia sahihi kilivyo navyo. Uthibitishaji hauhitaji mamlaka ya siri, kwa hiyo pochi saidizi huufanya, na kifaa hutia sahihi pekee.

</FaqItem>

<FaqItem q="Do I need to do anything about the Ledger app change?">

Ikiwa ulitumia programu ya zamani ya Zondax “Zcash Shielded”, Ledger ilisema kwamba ingeacha kuitoa tarehe 5 Novemba 2026 na kushauri fedha zihamishwe kabla ya hapo. Ledger Wallet Desktop hutumia Ironwood ZEC pekee, kwa hiyo angalia kurasa za usaidizi za Ledger kabla ya kuhamisha fedha za Sapling au Orchard.

</FaqItem>

## Nyenzo za marejeo

- [Keystone: Mwongozo wa uhamishaji wa Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: Jinsi ya kutumia salio lako la faragha la ZEC katika Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Njia ya kusonga mbele kwa Ledger na Zcash (jukwaa la majadiliano)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: Pochi na maktaba zilizosasishwa (jukwaa la majadiliano)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito maombi ya ruzuku ya hardware wallet (jukwaa la majadiliano)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Kurasa zinazohusiana

- [Funguo za kutazama](/zcash-tech/viewing-keys) - Ufunguo wa kutazama unaweza na hauwezi kufanya nini
- [Ironwood](/zcash-tech/ironwood) - Bwawa ambalo kupitishwa kwake kulibadilisha usaidizi wa hardware wallet
- [Halo](/zcash-tech/halo) - Mfumo wa thibitisho ulio nyuma ya Orchard na Ironwood
- [Zcash Usawazishaji wa pochi](/zcash-tech/zcash-wallet-syncing) - Jinsi pochi saidizi hupata madokezo yako
