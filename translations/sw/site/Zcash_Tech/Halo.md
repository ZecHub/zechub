<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Halo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Halo

Halo ni njia ya kuthibitisha kwamba ukokotoaji ulifanywa kwa usahihi bila kufichua data iliyo nyuma yake, na bila sherehe ya siri ya kusanidi mfumo. Sean Bowe aliigundua katika Electric Coin Company, na utekelezaji wake wa uzalishaji, Halo 2, ni mfumo wa thibitisho [proof] wa bwawa [pool] la Zcash la faragha la Orchard.

## Kwa ufupi

- Halo ni mfumo wa thibitisho wa maarifa sifuri [zero-knowledge] (zk-SNARK) usiohitaji usanidi unaoaminika [trusted setup] na unaotumia urudiaji [recursion].
- Sean Bowe aliigundua ([Halo makala](https://eprint.iacr.org/2019/1021.pdf)); Halo 2 ni utekelezaji wa Rust.
- Zcash hutumia Halo 2 katika bwawa la Orchard, lililoanzishwa kupitia NU5 mnamo Mei 31, 2022 (matumizi pekee tangu Ironwood, NU6.3).
- Msimbo wake uko wazi chini ya [MIT na Apache 2.0](https://github.com/zcash/halo2#readme).

## Yaliyotokea mwaka 2026

Halo 2 ilikumbwa na tukio lake la kwanza kubwa la usalama mwaka 2026. Mnamo Mei 29, watafiti waligundua hitilafu ya uthabiti katika saketi [circuit] ya Orchard: kizuizi kilikosekana katika kifaa kinachotekeleza uzidishaji wa skala wa msingi unaobadilika (CVE-2026-54496). Kinadharia, hitilafu hiyo ilimwezesha mthibitishaji mwovu kughushi thibitisho lililoonekana kuwa halali, jambo ambalo lingeweza kuunda au kuiba thamani ndani ya bwawa la Orchard. Hitilafu hiyo ilikuwepo tangu NU5 ilipoanzishwa mwaka 2022. Hakuna ushahidi kwamba iliwahi kutumiwa vibaya.

- **Juni 2:** mgawanyiko laini wa dharura ulisitisha miamala ya Orchard.
- **Juni 3:** [NU6.2](/zcash-tech/nu6-2) ilirekebisha saketi (`halo2_gadgets` 0.5.0 na `orchard` 0.14.0) na kuwezesha tena Orchard.
- **Julai 28:** [Ironwood (NU6.3)](/zcash-tech/ironwood) iliongeza bwawa jipya, na Orchard ikawa ya matumizi pekee.

Taarifa ya ushauri iliyochapishwa inaeleza kuhusu kizuizi kilichokosekana katika kifaa kimoja cha saketi. Pia inabainisha kuwa madhara yalizuiwa na turnstile, ambayo huweka kikomo cha kiasi cha thamani kinachoweza kutoka kwenye bwawa. Mnamo Julai 2026, zkSecurity ilichapisha [ukaguzi wa msimbo uliorekebishwa](https://reports.zksecurity.xyz/reports/zcash-orchard/) (orchard 0.14.0 na halo2_gadgets 0.5.0), ulioagizwa na Tachyon Foundation, na ripoti yake inasema kuwa matokeo yake hayaathiri usalama wa itifaki ya Orchard iliyotumika.

## Kwa nini Halo ni muhimu

### Hakuna usanidi unaoaminika

Mabwawa ya awali ya Zcash yalitumia mifumo ya thibitisho (BCTV14 kwa Sprout, Groth16 kwa Sapling) iliyohitaji sherehe ya mara moja ya kuunda vigezo vya umma. Ikiwa siri iliyokuwa nyuma ya vigezo hivyo, “taka yenye sumu”, ingehifadhiwa, mtu angeweza kughushi mathibitisho. Sherehe hizo ziliendeshwa kwa uangalifu, lakini bado kila mtu aliombwa kuamini kwamba siri hiyo iliharibiwa.

Halo huondoa hatua hiyo. Hakuna sherehe wala siri, kwa hiyo hakuna kitu cha kuharibu na hakuna hatari inayohitaji kurudiwa katika uboreshaji unaofuata.

### Urudiaji

Muundo wa mathibitisho ya urudiaji humaanisha kwamba thibitisho moja linaweza kuthibitisha mathibitisho mengine, kwa hiyo kiasi kikubwa cha kazi iliyothibitishwa hubanwa na kuwa thibitisho moja dogo linaloweza kukaguliwa haraka. Kabla ya Halo, hili lilihitaji usanidi unaoaminika au ukokotoaji mwingi.

Mbinu kuu ya Halo ni **upunguzaji wa gharama unaofuatana**: hurudia kubana matukio mengi ya matatizo magumu pamoja katika mizunguko ya mikunjo ya eliptiki, ili mathibitisho yaweze kujihusu yenyewe kwa ufanisi.

Fikiria hivi: kila muhuri mpya huthibitisha rundo la mihuri iliyo chini yake, kwa hiyo kukagua muhuri wa mwisho kunatosha kuamini rundo lote.

## Jinsi Halo 2 inavyofanya kazi

Halo 2 hugeuza wazo la Halo kuwa maktaba ya Rust inayoweza kutumika kwa vitendo, iliyoundwa kwa sehemu tatu:

1. **Mpango wa commitment ya polinomu** (hoja ya bidhaa ya ndani). Humwezesha mtoaji wa thibitisho kuweka commitment kwa polinomu kwa kutumia thamani fupi, kisha kuthibitisha baadaye thamani ambayo polinomu hukokotoa katika pointi zilizochaguliwa na mkaguzi wa thibitisho.
2. **Mfumo wa thibitisho wa mtindo wa PLONK.** Huwapa wabunifu unyumbufu mkubwa wa kujenga utekelezaji bora kwa mahitaji ya programu.
3. **Mpango wa ukusanyaji.** Kila thibitisho jipya huongezwa kwenye kitu kinachoitwa mkusanyiko, na kila nyongeza huchanganua hali iliyotangulia. Kukagua mkusanyiko wa sasa basi hukagua kila thibitisho la awali kwa kutumia kanuni ya uingizaji.

![Halo puzzle: how repeated proofs collapse into one](/content-images/Halo-puzzle-03-1024x517-e034023d10.webp)

![Accumulation: each new proof folds into the accumulator that carries all earlier checks](/content-images/l4HrYgE-1ea7bc32f7.webp)

## Mahali ambapo Halo hutumika

**Zcash.** Bwawa la Orchard la faragha hutumia Halo 2. [Project Tachyon](/zcash-tech/project-tachyon) hujengwa juu ya data inayoambatana na thibitisho, mbinu ambayo urudiaji wa Halo uliifanya iwezekane kutumika kwa vitendo, ili kupanua uwezo wa uthibitishaji.

**Miradi mingine.** Halo 2 ni programu huria chini ya MIT na Apache 2.0, kwa hiyo mtu yeyote anaweza kujenga juu yake. Mwaka 2021, Electric Coin Company ilitangaza makubaliano na Protocol Labs, Filecoin Foundation na Ethereum Foundation ya kuchunguza utafiti na maendeleo ya Halo ([tangazo](https://electriccoin.co/blog/ethereum-zcash-filecoin-collab/)). Ukurasa huu hauorodheshi miradi inayoutumia kwa sasa.

## Makosa ya kawaida

| Dhana inayojulikana | Hali halisi |
| --- | --- |
| “Halo ni uboreshaji wa baadaye ambao Zcash inausubiri.” | Orchard imekuwa ikifanya kazi kwenye Halo 2 tangu NU5 mwaka 2022. |
| “Hitilafu ya Orchard ya mwaka 2026 ilikuwa dosari katika Halo yenyewe.” | Taarifa ya ushauri inaeleza kuhusu kizuizi kilichokosekana katika kifaa kimoja cha saketi ya Orchard. Ilirekebishwa katika NU6.2, na hakuna ushahidi kwamba ilitumiwa vibaya. |
| “Halo 2 na makala ya Halo ni kitu kilekile.” | Makala inaeleza upunguzaji wa gharama unaofuatana. Halo 2 ni utekelezaji wa Rust, wenye mpango wa ukusanyaji na hesabu za mtindo wa PLONK. |

## Kurasa zinazohusiana

- [zk-SNARKs](/zcash-tech/zk-snarks): teknolojia ya jumla ambayo Halo ni sehemu yake
- [NU6.2](/zcash-tech/nu6-2) na [Ironwood](/zcash-tech/ironwood): marekebisho na bwawa jipya baada ya hitilafu ya Orchard
- [Turnstile](/zcash-tech/the-turnstile): jinsi thamani inavyosogea kati ya mabwawa wakati wa ukaguzi
- [Mradi wa Tachyon](/zcash-tech/project-tachyon): kazi ya kupanua uwezo inayojengwa juu ya data inayoambatana na thibitisho
- [Zcash Mali za Faragha](/zcash-tech/zcash-shielded-assets): upanuzi wa Orchard

## Kujifunza zaidi

- [Maelezo ya kiufundi: Halo kuhusu Zcash](https://electriccoin.co/blog/technical-explainer-halo-on-zcash/)
- [Maelezo ya Sean Bowe katika Dystopia Labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [Utangulizi wa ZKP na Halo 2, Hanh Huynh Huu](https://www.youtube.com/watch?v=jDHWJLjQ9oA)
- [Halo 2 pamoja na Daira na str4d, ZK Podcast](https://www.youtube.com/watch?v=-lZH8T5i-K4)
- [Muhtasari wa PLONK](https://www.youtube.com/watch?v=P1JeN30RdwQ)

**Nyaraka**

- [Kitabu cha Halo 2](https://zcash.github.io/halo2/)
- [Halo 2 kwenye GitHub](https://github.com/zcash/halo2)
- [Rasilimali za Halo 2](https://github.com/mhchia/awesome-halo2)
- [Taarifa ya ushauri wa usalama GHSA-2x4w-pxqw-58v9](https://github.com/zcash/orchard/releases/tag/0.14.0), katika maelezo ya toleo la orchard 0.14.0
- [Ukaguzi wa Zcash: Orchard](https://reports.zksecurity.xyz/reports/zcash-orchard/), zkSecurity, Julai 2026
