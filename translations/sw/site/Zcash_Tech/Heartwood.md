<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Heartwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Heartwood

Heartwood ilianza kufanya kazi kwenye mainnet ya Zcash katika block 903,000 (Julai 16, 2020 UTC).

> **Rekodi ya kihistoria.** Ukurasa huu unaeleza Heartwood jinsi ulivyokuwa ulipoanza kutumika Julai 16, 2020. Maboresho ya baadaye ya mtandao huenda yalibadilisha sheria hizi. Ili kuona hali ya sasa, tazama [Maboresho ya Mtandao](/start-here/network-upgrades).

Heartwood ni Zcash [uboreshaji wa mtandao](../start-here/network-upgrades) [network upgrade], yaani uma wa hard fork wa sheria za makubaliano ambao utekelezaji wake umefafanuliwa katika [ZIP 250](https://zips.z.cash/zip-0250). Ulijumuisha mabadiliko mawili ya vipengele: [ZIP 213](https://zips.z.cash/zip-0213) (Coinbase wa faragha [shielded]) na [ZIP 221](https://zips.z.cash/zip-0221) (FlyClient). Heartwood ulikuwa uboreshaji mkuu wa nne wa mtandao wa Zcash, na uliungwa mkono kwa pamoja na [Electric Coin Company](../zcash-organizations/electric-coin-company) na [Zcash Foundation](../zcash-organizations/zcash-foundation). Kama kila uboreshaji wa Zcash, uliweka kitambulisho kipya cha tawi la makubaliano, alama inayotoa ulinzi wa marudio wa pande mbili ili muamala uliojengwa chini ya sheria mpya usiweze kurudiwa kwenye mnyororo wa zamani, na kinyume chake.

Heartwood ulianza kutumika katika urefu maalum wa block (903,000), wala si wakati maalum wa saa.

## Muhtasari

| | |
|---|---|
| **Ulianza kutumika** | Block 903,000 ya mainnet, Julai 16, 2020 (UTC) |
| **Uliotekelezwa na** | [ZIP 250](https://zips.z.cash/zip-0250) |
| **Kitambulisho cha tawi la makubaliano** | f5b9230b |
| **Coinbase ya faragha** | [ZIP 213](https://zips.z.cash/zip-0213): Wachimbaji wanaweza kulipwa kupitia matokeo ya Sapling. Anwani na thamani huonekana hadharani. |
| **FlyClient** | [ZIP 221](https://zips.z.cash/zip-0221): Vichwa vya block huweka commitment kwa Mountain Range ya Merkle ili kupunguza ukubwa wa mathibitisho ya light client |
| **Ulioungwa mkono na** | Electric Coin Company na Zcash Foundation |
| **Coinbase ya uwazi** | Bado inaruhusiwa, kwa hiyo malipo ya faragha ni ya hiari |

## Kwa nini ni muhimu

Wachimbaji hupata ZEC mpya zinazotengenezwa kila wanapochimba block. Kabla ya Heartwood, mapato hayo yalipaswa kwenda kwenye anwani ya uwazi, ambayo huonekana hadharani. Mtu yeyote angeweza kufuatilia kiasi ambacho mchimbaji alipata na sarafu zilipelekwa wapi baadaye. Heartwood iliruhusu zawadi hiyo kwenda kwenye anwani ya Sapling ya faragha badala yake. Zawadi yenyewe haifichwi: ZIP 213 inahitaji anwani na thamani yake viwe hadharani. Mabadiliko yanayotokana na faragha ni kwamba matumizi ya zawadi hiyo baadaye hayaonyeshi ilipohamishwa. Heartwood pia ilibadilisha vichwa vya block ili viunge mkono FlyClient, inayowapa light clients njia ya kuthibitisha thibitisho la kazi kwa kutumia mathibitisho madogo zaidi.

## Coinbase ya faragha

Muamala wa coinbase ni muamala maalum unaolipa zawadi ya block. Kabla ya Heartwood, matokeo yake yalipaswa kuwa ya uwazi, kwa hiyo ZEC mpya iliyotengenezwa na mchimbaji ilianza maisha yake kila mara katika anwani ya umma. Heartwood ilibadilisha sheria za makubaliano ili, kwa maneno ya ZIP 213, miamala ya coinbase iweze kuwa na matokeo ya Sapling. Kwa lugha rahisi, wachimbaji sasa wanaweza kupokea zawadi moja kwa moja kwenye anwani za Sapling za faragha. Matokeo ya coinbase ya uwazi bado yanaungwa mkono, kwa hiyo hili ni chaguo jipya, si mabadiliko ya lazima. Hata hivyo, matokeo mapya hayafichwi: ZIP 213 yanahitaji yaweze kurejeshwa kwa kutumia ufunguo maalum wa kutazama wa kutoka, kwa hiyo anwani lengwa na thamani zake huwa hadharani, na wachimbaji wanaweza kuweka maandishi yanayowatambulisha kwenye sehemu ya ujumbe. Ni matumizi ya baadaye tu ya zawadi hiyo ambayo hubaki bila kuunganishwa na ilikotoka. Baada ya NU5, anwani za Orchard ziliweza pia kutumiwa kwa coinbase.

![Before Heartwood a miner's block reward had to go to a transparent public address. After Heartwood coinbase transactions may contain Sapling outputs, so the reward can go straight to a shielded address](/content-images/heartwood-shielded-coinbase-3bf38ae60d.webp)

## Kwa nini Sapling kwanza

Coinbase ya faragha inalenga mahsusi matokeo ya Sapling, na kuna sababu ya kufanya hivyo. ZIP 213 inaeleza kwamba uboreshaji wa Sapling ulileta mabadiliko ya usanifu na uboreshaji wa utendaji uliofanya iwezekane kuweka fedha kwenye faragha moja kwa moja katika muamala wa coinbase. Uwekaji wa coinbase kwenye faragha ulikuwa umezuiwa kwa sehemu ili kurahisisha utekelezaji na kwa sababu miamala ya faragha ilihitaji rasilimali nyingi. Uboreshaji wa utendaji wa Sapling ulifanya hilo liwezekane. Sapling yenyewe ilikuwa imepanua sheria ya zamani iliyokataza matokeo ya coinbase ya faragha ili sheria hiyo ihusishe pia matokeo ya Sapling, na Heartwood ililegeza sheria hiyo ili kuyaruhusu. Huu ni mfano mzuri wa jinsi maboresho ya Zcash yanavyojengwa juu ya kila moja: miundombinu ya uboreshaji mmoja huwa msingi wa uboreshaji unaofuata.

## FlyClient

Heartwood pia ilibadilisha kile ambacho kichwa cha block huweka commitment kwacho. Sehemu ya kichwa iliyokuwa ikiitwa hashFinalSaplingRoot ilibadilishwa matumizi na kuitwa hashLightClientRoot. Sasa huweka commitment kwenye mzizi wa Mountain Range ya Merkle (MMR), muundo unaosasishwa kila mara na kujengwa juu ya data na metadata za vichwa vya block tangu uboreshaji wa mtandao uliotangulia ulipoanza kutumika, kama vile mihuri ya muda, malengo ya ugumu, mizizi ya Sapling, kazi iliyokusanywa na idadi ya miamala. ZIP 221 inasema kuwa hili hupunguza idadi ya vichwa ambavyo light client inahitaji kutoka idadi inayoongezeka sawia na urefu wa mnyororo hadi idadi inayoongezeka kwa kiwango cha logarithm, huku uthibitishaji ukiwa sahihi kwa uwezekano mkubwa. Pia inabainisha kuwa mathibitisho madogo zaidi yanaweza kuwezesha mathibitisho ya SPV ya Zcash kwenye minyororo mingine. Baadaye, NU5 ilibadilisha tena jina la sehemu hiyo na kuiita hashBlockCommitments (ZIP 244).

![FlyClient flow: each block's header data is committed into a Merkle Mountain Range root (hashLightClientRoot), which lets a light client verify proof-of-work with a small logarithmic-size proof](/content-images/heartwood-flyclient-0c6b5bda0d.webp)

## Mahali pa Heartwood katika mfululizo

Heartwood ni hatua moja katika mfululizo wa maboresho ya Zcash, ambapo kila mmoja huongeza kipengele ambacho unaofuata unategemea. Overwinter na Sapling vilianza kutumika mwaka 2018, Blossom mwaka 2019, na Heartwood mwaka 2020 katika block 903,000. Canopy ilifuata baadaye mwaka 2020 katika block 1,046,400. Sapling ni kiungo muhimu katika mnyororo huu kwa ajili ya Heartwood: uboreshaji wake wa utendaji ndio unaotajwa na ZIP 213 kuwa uliowezesha coinbase ya faragha.

![Timeline of Zcash upgrades: Overwinter and Sapling in 2018, Blossom in 2019, and Heartwood in 2020](/content-images/heartwood-timeline-99bc79b6e9.webp)

## Maelezo ya Msingi

Kabla ya Heartwood, ZEC mpya iliyotengenezwa na mchimbaji ilipaswa kuanza maisha yake katika anwani ya uwazi, kwa hiyo mtu yeyote angeweza kufuatilia mapato ya mchimbaji na kuona yalikopelekwa. ZIP 213 ililegeza sheria ya makubaliano ili muamala wa coinbase uweze kulipa matokeo ya Sapling, na hivyo kuweka malipo ya mchimbaji kuwa ya faragha tangu wakati wa kwanza kabisa yalipoanza kuwepo. Inalenga mahsusi Sapling kwa sababu uthibitishaji wake wenye ufanisi katika Sapling ulifanya uwekaji wa coinbase kwenye faragha uwezekane; mathibitisho mazito ya Sprout hayakufaa kwa matumizi hayo.

ZIP 221 ilibadilisha matumizi ya sehemu ya kichwa ya hashFinalSaplingRoot na kuifanya hashLightClientRoot. Sasa huweka commitment kwenye Mountain Range ya Merkle iliyojengwa juu ya data za vichwa vya block zilizotangulia — mihuri ya muda, malengo ya ugumu, mizizi ya Sapling, kazi iliyokusanywa na idadi ya miamala. Kisha light client au mnyororo mwingine unaweza kuthibitisha thibitisho la kazi la Zcash kwa thibitisho dogo badala ya kupakua kila block.

## Mfano wa kuona

Kabla: Siku ya malipo ya kila mchimbaji iliwekwa kwenye ubao wa matangazo wa umma — mtu yeyote angeweza kusoma kiasi na kufuatilia mfuatano wa malipo. Baada ya hapo: malipo yanaweza kuwasilishwa katika bahasha iliyofungwa. Na kila block mpya sasa hubeba muhuri mdogo wa nta unaofupisha kila block iliyotangulia, ili mtu asiyefahamika aweze kuthibitisha mnyororo mzima wa kazi kwa kutazama tu badala ya kusoma kila ukurasa.

## Uchambuzi wa Kina

Mabadiliko ya sheria yalikuwa na historia: Sapling ilikuwa imepanua katazo la awali la coinbase ya faragha na kulihusisha pia matokeo ya Sapling, na Heartwood iliondoa kizuizi hicho na kuyaruhusu — mfano mzuri wa jinsi miundombinu ya uboreshaji mmoja inavyokuwa msingi wa uboreshaji unaofuata. Commitment ya MMR hutoa manufaa kwa pochi nyepesi na muunganisho wa cross-chain, ambapo kuthibitisha kazi ya Zcash hapo awali kulihitaji kupakua mnyororo mzima. Kitambulisho cha tawi la makubaliano kilichoongezwa wakati wa kuanza kutumika hutoa ulinzi wa marudio wa pande mbili: muamala uliojengwa chini ya sheria mpya hauwezi kurudiwa kwenye mnyororo wa zamani, na kinyume chake.

## Makosa ya Kawaida

- **Kudhani kuwa coinbase ya faragha ikawa ya lazima.** Matokeo ya coinbase ya uwazi bado ni halali; wachimbaji huchagua.
- **Kudhani kuwa Sprout inaweza kupokea coinbase ya faragha.** Matokeo ya Sapling pekee ndiyo yanaruhusiwa — uthibitishaji wa Sprout ulihitaji rasilimali nyingi mno.
- **Kuamini kuwa FlyClient huondoa hitaji la full nodes.** Inahudumia light clients na wathibitishaji wa cross-chain; full nodes bado ndizo zinazotia nanga mtandao.
- **Kutafuta wakati maalum wa saa wa kuanza kutumika.** Kuanza kutumika kulifafanuliwa kwa block 903,000, kwa hiyo dakika halisi ya saa hutofautiana.
- **Kuchanganya hashLightClientRoot na hashFinalSaplingRoot ya zamani.** Sehemu ileile ilibadilishwa matumizi na kupewa jina jipya.


## Kamusi

| Neno | Maana kwa lugha rahisi |
|---|---|
| Uboreshaji wa mtandao (NU) | Mabadiliko yaliyoratibiwa ya sheria za makubaliano za Zcash, yanayoanza kutumika katika urefu maalum wa block |
| Muamala wa Coinbase | Muamala maalum katika kila block unaolipa zawadi ya block |
| Anwani ya Sapling ya faragha | Aina ya anwani ya faragha ya Zcash iliyoanzishwa na uboreshaji wa Sapling |
| Coinbase ya faragha | Mabadiliko ya Heartwood yanayoruhusu zawadi za block kulipwa kwenye anwani za Sapling za faragha |
| FlyClient | Mbinu inayowezesha light clients kuthibitisha thibitisho la kazi kwa kutumia mathibitisho madogo |
| Mountain Range ya Merkle (MMR) | Muhtasari unaosasishwa wa block zilizopita, ambao kichwa cha block huweka commitment kwake |
| Kitambulisho cha tawi la makubaliano | Alama inayotambulisha sheria za uboreshaji ambazo muamala unafuata, inayotumiwa kwa ulinzi dhidi ya marudio |

## Maswali ya kawaida

<FaqItem q="Je, Heartwood hubadilisha ZEC yangu au faragha yangu?">

Hapana. Heartwood haikugusa fedha ulizokuwa nazo tayari. Iliongeza chaguo la wachimbaji kupokea zawadi kwenye anwani za faragha na kuboresha usaidizi kwa light clients. Salio lako na miamala yako ya faragha haviathiriwi.

</FaqItem>

<FaqItem q="Coinbase ya faragha ni nini?">

Coinbase ni muamala unaolipa zawadi ya block. Heartwood huruhusu zawadi hiyo kwenda kwenye anwani ya Sapling ya faragha badala ya anwani ya uwazi. Anwani na thamani ya matokeo huonekana hadharani.

</FaqItem>

<FaqItem q="Je, wachimbaji sasa lazima wapokee zawadi kwa njia ya faragha?">

Hapana. Coinbase ya faragha ni ya hiari. Matokeo ya coinbase ya uwazi bado yanaungwa mkono, kwa hiyo wachimbaji wanaweza kuchagua mojawapo.

</FaqItem>

<FaqItem q="Kwa nini coinbase ya faragha hutumia Sapling badala ya bwawa la zamani la Sprout?">

Kwa sababu uboreshaji wa utendaji wa Sapling ulifanya hilo liwezekane. Katazo la awali la coinbase ya faragha pia lilikuwa limepanuliwa na kuhusisha matokeo ya Sapling, ili kurahisisha uboreshaji uliotangulia, na Heartwood ukaliondoa.

</FaqItem>

<FaqItem q="Ni nini kilichobadilika kwa light clients?">

Kichwa cha block sasa huweka commitment kwenye Mountain Range ya Merkle ya block zilizopita kupitia sehemu ya hashLightClientRoot. Hilo huruhusu light clients na minyororo mingine kuthibitisha thibitisho la kazi la Zcash kwa mathibitisho yenye ukubwa wa logarithm badala ya kuhitaji kila kichwa cha block.

</FaqItem>

## Jipime

**Kabla ya Heartwood, kwa nini zawadi ya block iliyolipwa kwa mchimbaji ilionekana hadharani, na Heartwood ilibadilisha nini?**

Matokeo ya Coinbase yalipaswa kuwa ya uwazi, kwa hiyo zawadi mpya iliyotengenezwa na mchimbaji iliishia kila mara kwenye anwani ya uwazi ya umma ambayo mtu yeyote angeweza kuikagua. Heartwood ilibadilisha sheria za makubaliano (ZIP 213) ili miamala ya coinbase iweze kuwa na matokeo ya Sapling, na kuwawezesha wachimbaji kupokea zawadi zao moja kwa moja kwenye anwani za faragha.

## Nyenzo

- [ZIP 250: Utekelezaji wa Uboreshaji wa Mtandao wa Heartwood](https://zips.z.cash/zip-0250)
- [ZIP 213: Coinbase ya Coinbase](https://zips.z.cash/zip-0213)
- [ZIP 221: FlyClient - Mabadiliko ya Tabaka la Makubaliano](https://zips.z.cash/zip-0221)
- [Heartwood uboreshaji wa mtandao](https://z.cash/upgrade/heartwood/)

## Tazama pia

- [Zcash Maboresho ya Mtandao](../start-here/network-upgrades)
- [Mabwawa ya Faragha](../using-zcash/shielded-pools)
- [Pochi](../using-zcash/wallets)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Electric Coin Company](../zcash-organizations/electric-coin-company)
- [Zcash Foundation](../zcash-organizations/zcash-foundation)

## Kurasa Zinazohusiana

- [Sapling](./Sapling.md) — mfumo bora uliofanya coinbase ya faragha iwezekane
- [Canopy](./Canopy.md) — uboreshaji unaofuata katika mfululizo
- [Full Nodes](./Full_Nodes.md) — mambo ambayo uthibitishaji kamili bado hutoa
- [Kile Ambacho Kichunguzi cha Block Kinaweza Kuona](./What_a_Block_Explorer_Can_See.md) — kile ambacho coinbase ya uwazi dhidi ya coinbase ya faragha hufichua

---

Mfululizo: [Faharasa ya Maboresho ya Mtandao](../start-here/network-upgrades) · Iliyotangulia: [Blossom](../zcash-tech/blossom) · Inayofuata: [Canopy](../zcash-tech/canopy)
