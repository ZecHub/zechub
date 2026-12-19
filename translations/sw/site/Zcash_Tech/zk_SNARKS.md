<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/zk_SNARKS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# zk-SNARKs

zk-SNARK ni thibitisho fupi linalothibitisha kwamba taarifa fulani ni ya kweli. Mtu yeyote anaweza kulikagua haraka, na halidhihirishi chochote isipokuwa kwamba taarifa hiyo ni ya kweli. Zcash hutumia mathibitisho haya ili mtandao uweze kuthibitisha muamala wa faragha bila kuona nani aliyetuma, nani aliyepokea au kiasi kilichohamishwa.

## Kwa ufupi

- **zk-SNARK** ni kifupi cha Hoja Fupi Isiyoingiliana ya Maarifa yenye Maarifa Sifuri.
- Hukuruhusu kuthibitisha kwamba unajua kitu bila kukidhihirisha. “Succinct” maana yake ni kwamba thibitisho ni dogo na la kukagua haraka.
- Katika Zcash, thibitisho linaonyesha kwamba muamala wa faragha ni halali (sarafu zipo, unaruhusiwa kuzitumia, kiasi kinaoana) bila kuonyesha maelezo.
- Kila bwawa la Zcash lina mfumo wake wa mathibitisho. Sprout ilianza na BCTV14 na Sapling hutumia Groth16, na yote mawili yanahitaji usanidi unaoaminika. Orchard hutumia Halo 2, ambayo haihitaji usanidi wowote.
- Mfumo wa thibitisho unaweza bado kuwa na hitilafu. Mwaka 2026 sharti lililokosekana lilipatikana katika mzunguko wa Orchard na likarekebishwa; Orchard imekuwa ya kutumia tu tangu Ironwood (NU6.3).

---

## Mwonekano / Ulinganisho

### Sudoku iliyotatuliwa

Tuseme unadai kuwa umetatua Sudoku ngumu sana. Unaweza kuonyesha gridi iliyojazwa, lakini wakati huo mkaguzi atajifunza suluhisho lako na anaweza kulinakili. Thibitisho la maarifa sifuri ni kama kumpa mkaguzi risiti fupi inayomshawishi kwamba suluhisho halali lipo, huku gridi yenyewe ikibaki kufichwa.

Mathibitisho ya kweli ni hisabati, si karatasi, lakini wazo ni lile lile. Mtandao wa Zcash ni mkaguzi, na “suluhisho” ni data ya faragha ya muamala wako.

## Kile ambacho thibitisho linaonyesha katika muamala wa Zcash

Unapotuma ZEC za faragha, pochi yako huunda thibitisho kwenye kifaa chako na kuliambatanisha na muamala. Kila node hukagua thibitisho, na linawashawishi kwamba:

- sarafu unazotumia zipo katika bwawa,
- unaruhusiwa kuzitumia,
- sarafu zilezile hazitumiki mara mbili,
- kiasi kinachoingia na kutoka kinaoana.

Node hazijifunzi maelezo yoyote ya msingi. Thibitisho si usimbaji fiche: maudhui ya malipo, ikiwemo ujumbe wake, husimbwa fiche kivyake kwa mpokeaji.

## Mifumo ya mathibitisho kwa kila bwawa

| Bwawa | Mfumo wa thibitisho | Usanidi unaoaminika |
|--|--|--|
| Sprout | BCTV14 wakati wa kuzinduliwa, Groth16 baadaye | Ndiyo, kutoka sherehe ya 2016 |
| Sapling | Groth16 | Ndiyo, kutoka sherehe ya pande nyingi |
| Orchard | Halo 2 | Hapana |
| Ironwood | Inatumia itifaki ya Orchard ([ZIP 258](https://zips.z.cash/zip-0258)) | Tazama ukurasa wa [Ironwood](/zcash-tech/ironwood) |

Usanidi unaoaminika huzalisha data ya nasibu ya siri ambayo lazima iharibiwe. Iwapo mtu aliihifadhi, angeweza kughushi mathibitisho, ambayo inamaanisha kuunda sarafu kutoka utupu. Hailingedhihirisha data ya faragha ya mtu yeyote. Halo 2 iliondoa utegemezi huo, ambayo ndiyo sababu kuu iliyofanya Orchard ijengwe juu yake. Sprout ni bwawa la zamani; tazama [Sprout](/zcash-tech/sprout) na [Sapling](/zcash-tech/sapling) kwa miundo ya zamani.

### Kilichotokea mwaka 2026

Kutokuwa na usanidi unaoaminika hakumaanishi kutokuwa na hitilafu. Mwezi Mei 2026 watafiti walipata sharti lililokosekana katika mzunguko wa Orchard (CVE-2026-54496) ambalo kwa nadharia lingeweza kumruhusu mtoa thibitisho asiye mwaminifu kughushi thibitisho. [NU6.2](/zcash-tech/nu6-2) ilirekebisha, na hakuna ushahidi wa unyonyaji ulioripotiwa. [Ironwood (NU6.3)](/zcash-tech/ironwood) baadaye ilifanya Orchard kuwa ya kutumia tu. Mwezi Julai 2026 zkSecurity ilichapisha [ukaguzi wa msimbo uliorekebishwa wa Orchard](https://reports.zksecurity.xyz/reports/zcash-orchard/) (orchard 0.14.0 na halo2_gadgets 0.5.0), iliyoagizwa na Tachyon Foundation. Ripoti yake inasema kwamba matokeo yake hayaathiri usalama wa itifaki ya Orchard iliyotumika. Ukurasa wa [Halo](/zcash-tech/halo) una ratiba kamili.

## Makosa ya Kawaida

| Imani ya kawaida | Hali halisi ni ipi |
|--|--|
| “zk-SNARK hufanya kila muamala wa Zcash kuwa wa faragha.” | Thibitisho hulinda miamala ya faragha. Muamala unaogusia anwani ya uwazi bado hudhihirisha sehemu hizo. |
| “Mabwawa yote ya Zcash hutumia mathibitisho yale yale.” | Sprout ilianza na BCTV14, Sapling hutumia Groth16 na Orchard hutumia Halo 2. |
| “Kutokuwa na usanidi unaoaminika hakumaanishi mfumo hauwezi kuwa na hitilafu.” | Huondoa hatari moja tu. Hitilafu ya mzunguko wa Orchard ya 2026 inaonyesha mizunguko inaweza bado kuwa na dosari. |
| “Thibitisho ndilo linaloficha malipo yangu.” | Thibitisho linaonyesha uhalali. Maudhui ya malipo hufichwa na usimbaji fiche na na muundo wa dokezo. |
| “Thibitisho la maarifa sifuri linaweza kurudishwa ili kurejesha data.” | Limejengwa ili lisidhihirishe chochote zaidi ya ukweli wa taarifa hiyo. |

---

## Uchunguzi wa Kina: jinsi zk-SNARKs zinavyofanya kazi

Sehemu zifuatazo zinashughulikia nadharia iliyo nyuma ya mathibitisho. Hauzihitaji ili kutumia Zcash.

### Mathibitisho yanayoweza kukaguliwa haraka

Thibitisho ni dai pamoja na mfuatano wa hatua unaomruhusu mtu yeyote kuthibitisha kwamba dai hilo ni la kweli. Hisabati hufanya kazi hivi: ukweli kwamba pembe za pembetatu hujumlisha na kufikia digrii 180 unaweza kukaguliwa kwa kujitegemea na mtu yeyote, ambaye huchukua nafasi ya mkaguzi. Katika kriptografia, mtoa thibitisho na mkaguzi wote ni algoriti.

Sayansi ya kompyuta huita mathibitisho yanayoweza kukaguliwa kwa ufanisi **thibitisho za NP**. Wazo ni kwamba suluhisho lipo, na mtoa thibitisho hulikabidhi ili mkaguzi alikague kwa muda wa polinomia. Mfumo wa thibitisho wa aina hii una sifa mbili:

- **Utimilifu:** dai la kweli lina thibitisho, na mtoa thibitisho mwaminifu anaweza kulifanya likubaliwe.
- **Uimara:** dai la uongo halina thibitisho. Hakuna mtoa thibitisho mdanganyifu anayeweza kumshawishi mkaguzi kuhusu kitu cha uongo.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-np-proof.svg" alt="A prover sends a witness w for a claim x to a verifier, who runs a check and accepts or rejects" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

### Mwingiliano na unasibu

Badala ya kusoma thibitisho moja, mkaguzi anaweza kuzungumza na mtoa thibitisho kwa raundi kadhaa. Maswali ya mkaguzi ni ya nasibu, hivyo mtoa thibitisho anapaswa kuwa na uwezo wa kujibu kila swali linalowezekana kwa usahihi. Kwa mwingiliano na unasibu pamoja, mkaguzi anayefanya kazi kwa muda wa polinomia wenye uwezekano anaweza kushawishiwa kuhusu madai ambayo thibitisho moja la NP halingeweza kuthibitisha kwa ufanisi.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-interactive-proof.svg" alt="A prover and a verifier exchange several rounds of answers and questions, then the verifier accepts or rejects" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

| Aina ya taarifa | Maana | Thibitisho moja la NP | Thibitisho la mwingiliano |
|--|--|--|--|
| NP | Suluhisho lipo | Ndiyo | Ndiyo |
| co-NP | Hakuna suluhisho | Hayaaminiki kuwa yanawezekana | Ndiyo |
| #P | Kuhesabu ni suluhisho ngapi zipo | Hayaaminiki kuwa yanawezekana | Ndiyo |
| PSPACE | Taarifa zinazobadilishana | Hayaaminiki kuwa yanawezekana | Ndiyo |

### Maana ya maarifa sifuri

Itifaki ni ya maarifa sifuri ikiwa mkaguzi hajifunzi chochote kutoka kwenye mwingiliano zaidi ya ukweli kwamba dai ni la kweli. Kile ambacho mkaguzi angeweza kukihesabu baadaye, alikuwa tayari anaweza kukihesabu kabla: raundi za jumbe hazikuongeza uwezo wake.

Wataalamu wa kriptografia hurasimisha hili kwa kutumia **kiigaji**, algoriti ambayo haijui siri lakini bado inaweza kutoa nakala zinazofanana na mazungumzo ya kweli kati ya mtoa thibitisho na mkaguzi. Mitazamo miwili, ya kweli na iliyoigwa, ni **isiyoweza kutofautishwa kwa kimahesabu** ikiwa hakuna algoriti bora ambayo imepewa sampuli nyingi inayoweza kuzitofautisha vizuri kuliko kubahatisha. Kwa maneno mengine, nafasi yake ya kuchagua sahihi hubaki 1/2, pamoja na kiasi kidogo sana kuwa na maana.

Itifaki za mwingiliano zina manufaa zaidi pale kuna mkaguzi mmoja, kama vile mkaguzi wa kodi katika thibitisho la maarifa sifuri la kodi.

### SNARK ni nini?

**SNARK** ni Hoja Fupi Isiyoingiliana ya Maarifa: thibitisho fupi kwamba taarifa ni ya kweli, la kuthibitisha haraka, na hutumwa kwa ujumbe mmoja kutoka kwa mtoa thibitisho hadi kwa mkaguzi, ambaye kisha hukubali au hukataa. **zk-SNARK** huongeza maarifa sifuri, hivyo thibitisho halidhihirishi chochote kuhusu data ya siri.

Kwa mfano, taarifa “Najua ujumbe m ambao SHA256(m) ni sawa na thamani fulani iliyotolewa” inaweza kuthibitishwa bila kudhihirisha m.

### Kutoka kwenye hesabu hadi kwenye thibitisho

SNARK huanza kwa kubadilisha taarifa hiyo kuwa tatizo la **polinomia**. Polinomia ni jumla ya istilahi zilizoundwa na vidhibiti, viambajengo na vielelezo vya viambajengo, kama vile 3x² + 8x + 17. Hesabu yenyewe huandikwa kama **mzunguko wa hesabu**: grafu inayoelekezwa isiyo na mizunguko ambayo kila node hufanya jumlisho au zidishi, kama vile mzunguko wa buliana unavyobeba biti kwenye nyaya zake lakini kwa namba badala yake.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-arithmetic-circuit.svg" alt="An arithmetic circuit: inputs a and b feed an addition gate, whose output and input c feed a multiplication gate that outputs c times a plus b" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Katika mfano huu mtoa thibitisho anataka kumshawishi mkaguzi kwamba anajua thamani za a, b na c zinazokidhi mzunguko huo.

1. **Commitment.** Mtoa thibitisho huweka thamani zote za mzunguko, za faragha na za umma, katika commitment. Commitment huficha maingizo yake kwa kutumia kitendakazi ambacho matokeo yake hayawezi kurudishwa. Kitendakazi cha hashi kama SHA-256 ni mfano mmoja wa kile ambacho mpango wa commitment unaweza kutumia. Mtoa thibitisho hutuma commitment kwa mkaguzi, ambaye hawezi kurejesha thamani za awali kutoka kwao, kisha huonyesha kujua thamani ya kila node.
2. **Kutokuingiliana.** Mabadiliko ya Fiat-Shamir huondoa mawasiliano ya kurudi na kurudi. Mtoa thibitisho huzalisha changamoto za nasibu ambazo mkaguzi angezituma kwa kutumia kitendakazi cha hashi cha kriptografia, ambacho hufanya kazi kama orakeli ya nasibu. Kisha mtoa thibitisho anaweza kutuma ujumbe mmoja ambao mkaguzi hukagua.
3. **Vipengele vya msingi kwa mizunguko ya jumla.** SNARK kwa mzunguko wowote huhitaji viungo viwili. *Mpango wa commitment wa kitendakazi* humruhusu mtoa thibitisho kuweka commitment ya polinomia kwa mfuatano mfupi, ambao mkaguzi anaweza kutumia kuthibitisha makadirio yaliyodaiwa ya polinomia hiyo. *Orakeli ya mwingiliano ya polinomia* humruhusu mkaguzi kumwomba mtoa thibitisho kufungua commitment katika pointi anazochagua, na hukagua kwamba utambulisho hushikilia baina yao.

### Usanidi

Utaratibu wa usanidi humsaidia mkaguzi kwa kufupisha mzunguko na kuzalisha vigezo vya umma. Kuna aina tatu:

| Usanidi | Jinsi unavyofanya kazi | Mifano |
|--|--|--|
| Usanidi unaoaminika kwa kila mzunguko | Hufanywa mara moja kwa kila mzunguko. Data ya nasibu ya siri (mfuatano wa marejeleo wa kawaida) lazima ihifadhiwe kwa siri na iharibiwe. Iwapo mtu aihifadhi, mtoa thibitisho asiye mwaminifu anaweza kuthibitisha taarifa za uongo. | [Groth16](https://eprint.iacr.org/2016/260) |
| Usanidi unaoaminika lakini wa jumla | Usanidi unaoaminika hufanywa mara moja tu, na kisha unaweza kutumika kuchakata mizunguko mingi mapema. | [Sonic](https://www.youtube.com/watch?v=oTRAg6Km1os), [Marlin](https://www.youtube.com/watch?v=bJDLf8KLdL0), [PLONK](https://eprint.iacr.org/2019/953) |
| Usanidi wa uwazi (hakuna usanidi unaoaminika) | Uchakataji wa mapema hautumii data ya nasibu ya siri hata kidogo. | [DARK](https://eprint.iacr.org/2019/1229), [Halo](https://eprint.iacr.org/archive/2019/1021/20200218:011907), [STARK](https://www.youtube.com/watch?v=wFZ_YIetK1o) |

Groth16 ina mathibitisho mafupi sana yanayoweza kuthibitishwa haraka, lakini inahitaji usanidi unaoaminika. Mifumo ya uwazi huepuka usanidi unaoaminika kwa gharama ya mathibitisho marefu kidogo au mtoa thibitisho anayeweza kuchukua muda mrefu kufanya kazi.

SNARK ni muhimu pale wakaguzi wengi wanahitaji kukagua thibitisho lile lile, kama kwenye blockchain kama vile Zcash: node zinazothibitisha hazilazimiki kuingiliana na mtoa thibitisho kwa raundi kadhaa kwa kila thibitisho.

## zk-SNARKs hutumika vipi katika Zcash?

Mathibitisho ya maarifa sifuri hulazimisha tabia ya uaminifu katika itifaki bila kudhihirisha taarifa yoyote. Zcash ni blockchain ya umma, hivyo kila node lazima iwe na uwezo wa kukagua sheria. Mathibitisho huruhusu node kukagua kwamba muamala wa faragha unafuata sheria za makubaliano bila kujifunza kitu kingine chochote kuhusu huo.

[Ufafanuzi wa Video](https://www.youtube.com/watch?v=Kx4cIkCY2EA): katika mhadhara huu Ariel Gabizon anaelezea mti wa commitment wa madokezo wa Zcash, ukadiriaji wa polinomia wa upofu na changamoto zilizofichwa kwa njia ya homomofia, na jinsi zinavyotekelezwa kwenye mtandao.

Soma [kitabu cha Halo 2](https://zcash.github.io/halo2/index.html) kwa maelezo zaidi.

---

## Kujifunza Zaidi

- [Ukaguzi wa Zcash: Orchard (zkSecurity, Julai 2026)](https://reports.zksecurity.xyz/reports/zcash-orchard/)
- [Orodha ya Marejeleo ya Maarifa Sifuri - a16z Crypto](https://a16zcrypto.com/zero-knowledge-canon/)
- [zkSNARKs pamoja na Hanh Huynh Huu](https://www.youtube.com/watch?v=zXF-BDohZjk)
- [Zcash: Halo 2 na SNARK bila Usanidi Unaoaminika - Sean Bowe kwenye Dystopia labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [Mathibitisho ya Maarifa Sifuri pamoja na Avi Wigderson - Numberphile](https://youtu.be/5ovdoxnfFVc)
- [Mathibitisho ya Maarifa Sifuri ya Mwingiliano - makala ya Chainlink](https://blog.chain.link/interactive-zero-knowledge-proofs/)
- [Mhadhara 1: Utangulizi na Historia ya ZKP - zklearning.org](https://www.youtube.com/watch?v=uchjTIlPzFo)
- [Maelezo Rahisi ya Mizunguko ya Hesabu - Medium](https://medium.com/web3studio/simple-explanations-of-arithmetic-circuits-and-zero-knowledge-proofs-806e59a79785)
- [Kupanua Uwezo ni Kuchosha, Faragha Imekufa: Mathibitisho ya ZK, Yanafaa Nini?](https://www.youtube.com/watch?v=AX7eAzfSB6w)

---

## Kurasa Zinazohusiana

- [Halo](/zcash-tech/halo) - mfumo wa thibitisho ulio nyuma ya Orchard, bila usanidi unaoaminika
- [Mabwawa ya Faragha](/using-zcash/shielded-pools) - jinsi mabwawa yanavyotumia mathibitisho haya
- [Ironwood](/zcash-tech/ironwood) - kwa nini Orchard sasa ni ya kutumia tu
- [Sapling](/zcash-tech/sapling) - bwawa la Groth16 na sherehe yake ya usanidi
- [Usalama wa Baada ya Kwantumu katika Zcash](/zcash-tech/post-quantum-security) - jinsi hatari za kwantumu za baadaye zinavyohusiana na kriptografia ya Zcash
- [Zcash Mali za Faragha](/zcash-tech/zcash-shielded-assets) - mali zinazopendekezwa juu ya itifaki ya Orchard
- [Nani Anaweza Kuona Zcash Payment Yako?](/start-here/who-can-see-your-zcash-payment) - kile kinachobaki kuwa cha umma, na kile ambacho ufichaji huficha
