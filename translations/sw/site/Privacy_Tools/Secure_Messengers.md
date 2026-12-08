[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Programu za kutumiana ujumbe salama

Programu salama ya kutumiana ujumbe huhakikisha kwamba mazungumzo yanasomeka tu kwa watu wanaoshiriki. Ukurasa huu unaeleza mambo unayoweza kufanya kwa usimbaji fiche kutoka mwisho hadi mwisho (end-to-end encryption, E2EE), mipaka yake, na njia 4 za kutumiana ujumbe kwa faragha, zikiwemo kutuma jumbe zilizosimbwa fiche kwa kutumia Zcash yenyewe.

## Usimbaji fiche kutoka mwisho hadi mwisho hufanya nini

Kwa kutumia E2EE, jumbe husimbwa fiche kwenye kifaa cha mtumaji na kufumbuliwa tu kwenye kifaa cha mpokeaji. Mtoa huduma wa programu na mtu yeyote anayefuatilia mtandao wanaweza kusafirisha ujumbe, lakini hawawezi kuusoma.

- **Faragha (privacy).** Mpokeaji aliyekusudiwa pekee ndiye anayeweza kusoma ujumbe, hata kampuni inayoendesha huduma haiwezi.
- **Usalama.** Data iliyonaswa haiwezi kusomwa inapokuwa safarini au kwenye seva za mtoa huduma, isipokuwa mtu awe na funguo.
- **Udhibiti.** Unaamua nani atahifadhi jumbe, faili na funguo zako.

> **Fahamu mipaka.** E2EE hulinda maudhui, lakini si kila kitu kinachohusiana nayo. Mtoa huduma bado anaweza kuona nani anawasiliana na nani, lini na kutoka wapi, kutegemea programu. Pia hailindi simu ambayo tayari imeathiriwa, wala jumbe zilizohifadhiwa kwenye nakala rudufu isiyolindwa. Chagua programu kulingana na kile inachoficha, si kwa sababu tu inaitwa “iliyosimbwa fiche”.

## Ulinganisho wa chaguo

| Chaguo | Akaunti inahitajika | Linafaa kwa nini | Mambo muhimu ya kujua |
| --- | --- | --- | --- |
| Madokezo yaliyosimbwa fiche ya Zcash | Pochi (wallet) ya Zcash | Madokezo mafupi ya faragha yanayotumwa pamoja na malipo ya faragha (shielded payment) | Byte 512 kwa kila muamala (transaction), ada ndogo, na uwasilishaji huchukua angalau block moja |
| Signal | Nambari ya simu ya kujisajili | Gumzo na simu za faragha za kila siku | Bure; majina ya watumiaji hukuwezesha kuepuka kushiriki nambari yako na watu unaowasiliana nao |
| Bison Relay | Hakuna | Kutuma ujumbe bila akaunti, huku taarifa za metadata (metadata) zikiwa chache | Kila ujumbe unaotumwa na kupokelewa hulipiwa kivyake kupitia Mtandao wa Lightning wa Decred |
| Session | Hakuna (hakuna simu wala barua pepe) | Gumzo lenye taarifa chache za metadata na uelekezaji wa onion | Matatizo ya ufadhili mwaka 2026; tazama dokezo hapa chini |

## Madokezo yaliyosimbwa fiche ya Zcash

Pochi za kompyuta za mezani na simu za Zcash zinaweza kutuma ujumbe uliosimbwa fiche pamoja na muamala wa faragha. Ujumbe unaweza kuwa na ukubwa wa hadi byte 512, na ada ni chini ya senti 1 ya Marekani. Kwa sababu ya jinsi miamala ya faragha inavyotambuliwa na mara ambazo block hutengenezwa, ujumbe unaweza kuchukua dakika 1 au zaidi kufika.

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

Pata pochi kwenye [z.cash/wallets](https://z.cash/wallets).

## Signal

Signal ni programu ya kutumiana ujumbe ya bure na rahisi kutumia yenye usimbaji fiche kutoka mwisho hadi mwisho. Haihitaji uzoefu wa awali, na ni chaguo zuri la kawaida kwa watu wengi wanaotaka gumzo na simu za faragha.

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

[Pakua Signal](https://signal.org/download/)

## Bison Relay

Bison Relay ilizinduliwa mwaka 2022 na haihitaji akaunti. Kila ujumbe unaotumwa na kupokelewa hulipiwa kivyake kupitia Mtandao wa Lightning wa Decred. Lengo ni kuondoa akaunti, kupunguza taarifa za metadata na kufanya udhibiti wa mawasiliano kuwa mgumu zaidi.

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

[Pakua Bison Relay](https://bisonrelay.org/download)

## Session

Session ni programu ya kutumiana ujumbe iliyoundwa kwa usimbaji fiche kutoka mwisho hadi mwisho ili kupunguza taarifa nyeti za metadata. Unafungua akaunti bila nambari ya simu wala anwani ya barua pepe, na jumbe hupitia mtandao unaotumia uelekezaji wa onion, kwa hivyo hakuna seva kuu inayoweza kuona anwani yako ya IP pamoja na jumbe zako.

![Session App](/content-images/logo-black-9e799f2b06.webp)

> **Hali.** Mnamo Aprili 2026, Session Technology Foundation ilisema kwamba wafanyakazi wake waliolipwa walikuwa wameacha kufanya kazi na kwamba michango ingegharamia huduma muhimu tu hadi tarehe 8 Julai 2026, huku wajitoleaji wakibaki kuitunza programu ([It's FOSS](https://itsfoss.com/news/session-call-for-donations/)). Mnamo Oktoba 2026, ilichapisha vipimo vya Protocol v2, vinavyoongeza usiri wa mbele na usimbaji fiche unaostahimili kompyuta za quantum, lakini v2 ilikuwa bado haijatolewa kikamilifu ([CyberInsider](https://cyberinsider.com/session-implements-quantum-resistant-encryption-in-protocol-v2/)). Kagua hali ya sasa ya mradi kabla ya kuutegemea.

[Pata Session](https://getsession.org)
