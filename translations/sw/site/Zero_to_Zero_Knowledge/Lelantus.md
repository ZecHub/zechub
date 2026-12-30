# Zero to Zero Knowledge: Itifaki ya Lelantus

**Mfululizo:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Lelantus ni itifaki ya faragha (privacy) iliyoanzishwa mwaka 2019. Inajengwa juu ya Zerocoin na ilitumiwa na Firo (zamani Zcoin) kwa miamala ya on-chain ya faragha. Tangu wakati huo, Firo imeacha kutumia Lelantus V1.0 na kupendelea mrithi wake, Spark. Ukurasa huu unaeleza mawazo yaliyo nyuma ya Lelantus, kwa nini Firo iliibadilisha, na jinsi itifaki zote mbili zinavyolinganishwa na Zcash.

## Hali

| Itifaki | Hali, kulingana na Firo |
|---|---|
| Lelantus V1.0 | Imeachishwa. Haiwezekani tena kutengeneza sarafu mpya. Kipindi cha kukomboa sarafu zilizomilikiwa kabla ya 18 Januari 2024 kilifungwa kwenye block ya 1,223,500, karibu na 20 Desemba 2025. |
| Spark | Inatumika kwenye mainnet tangu 18 Januari 2024. Leo ndiyo itifaki ya miamala ya faragha ya Firo. |

Maelezo na tarehe zinapatikana katika matangazo ya Firo: [Spark inatumika](https://firo.org/2024/01/18/spark-is-live.html) na [Kipindi cha ukombozi wa Lelantus V1.0 kinafungwa](https://firo.org/2025/11/28/lelantus-v1-closing.html).

## Ilikotoka

Zcash na Firo zilianzia kwenye misingi tofauti. Zcash inajengwa juu ya itifaki ya **Zerocash** na zk-SNARKs. Firo inajengwa juu ya **Zerocoin**, na itifaki zake za faragha zimeendelea kwa hatua:

1. **Zerocoin**: Muundo wa awali; uthabiti wake ulivunjwa baadaye.
2. **Sigma**: Iliondoa usanidi unaoaminika, lakini iliruhusu tu kutengeneza sarafu za madhehebu maalum.
3. **Lelantus**: Iliondoa madhehebu maalum.
4. **Spark**: Mrithi wa Lelantus, wenye anwani zake na muundo wa mathibitisho wa moduli.

## Tatizo la Sigma

Watumiaji wa Sigma wangeweza tu kutengeneza sarafu za madhehebu maalum. Hilo liligawa seti ya kutokujulikana kwa kila dhehebu, na hivyo kufanya kila seti kuwa ndogo. Pia lilifungua uwezekano wa uchanganuzi wa muda kati ya kutengeneza sarafu na kuzikomboa baadaye, pamoja na tatizo la “chenji iliyochafuliwa,” ambapo chenji kutoka kwenye matumizi inaweza kuhusishwa na ingizo lake.

## Jinsi Lelantus ilivyoboresha faragha

Lelantus inawawezesha watumiaji kutengeneza sarafu zenye thamani yoyote katika seti moja kubwa zaidi, jambo ambalo:

- huondoa seti za kutokujulikana za kila dhehebu,
- hupunguza mashambulizi ya uchanganuzi wa muda kati ya kutengeneza sarafu na kuzikomboa,
- huondoa tatizo la chenji iliyochafuliwa, kwa kuwa ukombozi wa sehemu huacha salio na kiasi vikiwa vimefichwa.

## Mawazo muhimu

- **Commitment za sarafu.** Commitment ya sarafu ni commitment iliyofichwa mara mbili kuhusu nambari tambulishi na thamani ya sarafu. Ina jukumu linalofanana na dokezo katika Zcash. Huchapishwa kwenye leja sarafu inapoundwa.
- **Kutoka basecoin hadi zerocoin.** Watumiaji hubadilishana kati ya “basecoin” ya uwazi na sarafu za faragha. Kama ilivyo katika Zcash, miamala ya uwazi ni chaguo la wazi.
- **Mathibitisho ya moja kati ya mengi.** Haya humwezesha mtumiaji anayetoa fedha kuthibitisha kuwa commitment moja katika seti kubwa ni yake, na kupata thamani zinazohitajika kukagua salio, bila kufichua ni commitment ipi na bila usanidi unaoaminika. Mbinu inayohusiana nayo inapatikana katika utafiti wa Monero (tazama [CryptoNote](/zero-to-zero-knowledge/cryptonote)).
- **Dandelion++.** Firo huficha anwani ya IP ya node inayotangaza muamala. Katika awamu ya shina, muamala hutumwa kwa mshirika mmoja wa nasibu; katika awamu ya manyoya, hubadilika na kutumia usambazaji wa kawaida wa gossip, hivyo inakuwa vigumu kufuatilia chanzo chake.

## Spark: mrithi

Spark imeundwa kuficha mtumaji, mpokeaji na kiasi. Kulingana na Firo, hutumia seti ya moduli za mathibitisho za maarifa sifuri, kila moja ikishughulikia sifa mahususi, badala ya mzunguko mmoja changamano, na haihitaji usanidi unaoaminika. Spark ina muundo wake wa anwani, tofauti na anwani za uwazi za Firo.

Mnamo Agosti 2026, Firo ilifichua udhaifu ulioathiri matumizi ya Spark yenye ingizo nyingi na kuchapisha hatua ya kukabiliana nao. Soma [Firoripoti ya](https://firo.org/2026/08/13/spark-vulnerability-mitigated.html) kwa maelezo na hali ya ufuatiliaji, kwani suala hilo lilikuwa bado linashughulikiwa wakati ripoti ilipochapishwa.

## Ulinganisho na Zcash

| | Firo (Lelantus, sasa Spark) | Mabwawa ya faragha ya Zcash |
|---|---|---|
| Msingi | Mfuatano wa Zerocoin | Mfuatano wa Zerocash |
| Mfumo wa mathibitisho | Mathibitisho ya moja kati ya mengi na mathibitisho mengine ya maarifa sifuri; hakuna usanidi unaoaminika | zk-SNARKs (Orchard hutumia Halo 2, bila usanidi unaoaminika) |
| Seti inayofichwa | Seti kubwa ya sarafu | Kila dokezo katika bwawa la faragha |
| Miamala ya uwazi | Ni ya hiari na huchaguliwa waziwazi | Ni ya hiari na huchaguliwa waziwazi |

## Usomaji zaidi

- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): Mfululizo mzima
- [Mabwawa ya faragha](/using-zcash/shielded-pools): Jinsi mabwawa ya Zcash yanavyofanya kazi
- [Teknolojia ya Firo](https://firo.org/about/tech/): Maelezo ya Firo kuhusu itifaki zake mwenyewe
