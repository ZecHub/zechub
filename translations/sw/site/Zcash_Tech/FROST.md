<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# FROST

FROST huruhusu kundi la watu kushiriki udhibiti wa ufunguo mmoja. Kila mtu hushikilia sehemu yake, na idadi maalum ya watu hao (kwa mfano, wowote 3 kati ya 5) lazima washirikiane ili kutia sahihi. Matokeo yake ni sahihi moja ya kawaida, kwa hiyo hakuna mtu anayefuatilia mtandao anayeweza kutambua kuwa zaidi ya mtu mmoja alihusika.

## Kwa muhtasari

| | |
|---|---|
| **Jina kamili** | Saini za Kizingiti za Schnorr Zilizoboreshwa kwa Raundi Zinazonyumbulika |
| **Iliundwa na** | Chelsea Komlo (Chuo Kikuu cha Waterloo, Zcash Foundation) na Ian Goldberg (Chuo Kikuu cha Waterloo) |
| **Ni nini** | Itifaki ya saini za kizingiti na uzalishaji wa funguo uliosambazwa (distributed key generation, DKG) |
| **Raundi** | Kutia sahihi kwa raundi mbili, au raundi moja yenye hatua ya maandalizi |
| **Matokeo** | Sahihi moja ya Schnorr, kwa hiyo muamala huonekana kama muamala wa kawaida |
| **Kiwango** | [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), Juni 2024 |
| **Katika Zcash** | Udhibiti wa pamoja wa mamlaka ya kutumia ZEC za faragha, kwa ajili ya uhifadhi, akaunti ya escrow, huduma zisizohifadhi mali za watumiaji na Zcash Mali za Faragha (ZSA) |

## Usuli: saini za Schnorr

Sahihi ya kidijitali ya Schnorr ni seti ya algoriti tatu: `KeyGen`, `Sign` na `Verify`. Faida yake kuu hapa ni kwamba funguo kadhaa zinapotia sahihi ujumbe uleule, sahihi hizo zinaweza kuunganishwa na kuwa sahihi moja. Hilo linaweza kupunguza sana ukubwa wa malipo ya multisig na miamala mingine ya wahusika wengi.

## FROST huongeza nini

FROST ni toleo la kizingiti la mpango wa Schnorr. Katika hali ya kizingiti, idadi maalum ya watia sahihi, kila mmoja akiwa na sehemu ya ufunguo binafsi wa pamoja, lazima washirikiane ili kutia sahihi. Ushirikiano huo huhitaji raundi za mawasiliano ya mtandao, jambo linalosababisha changamoto wakati sehemu za funguo ziko kwenye vifaa vyenye uwezo mdogo au mitandao si ya kutegemewa. FROST hupunguza gharama hiyo:

- **Raundi chache.** Huendeshwa kama itifaki ya raundi 2, au kama raundi moja ya kutia sahihi baada ya hatua ya maandalizi.
- **Kutia sahihi kwa wakati mmoja.** Idadi isiyo na kikomo ya shughuli za kutia sahihi inaweza kufanyika kwa wakati mmoja kwa usalama, kutokana na mbinu inayolinda pia dhidi ya mashambulizi ya kughushi.
- **Kushughulikia tabia mbaya.** Itifaki inaweza kusitishwa mshiriki anapofanya kosa, na mshiriki huyo hutambuliwa na kutengwa katika shughuli zijazo.
- **Usalama uliothibitishwa.** [Makala](https://eprint.iacr.org/2020/852.pdf#page=16) inathibitisha usalama dhidi ya mashambulizi ya kuchagua ujumbe, kwa kudhani kuwa tatizo la logariti bainifu ni gumu na mshambuliaji anadhibiti washiriki wachache kuliko idadi ya kizingiti.

Video: [Saini za Kizingiti ni Nini? Chelsea Komlo katika Zcon3](https://youtu.be/cAfTTfblzoU?t=110).

## Jinsi inavyofanya kazi

1. **Uzalishaji wa funguo.** Washiriki *n* huendesha itifaki ya uzalishaji wa funguo uliosambazwa (DKG) ili kuunda ufunguo wa pamoja wa uthibitishaji. Kila mmoja hupata sehemu ya siri ya ufunguo binafsi na sehemu ya ufunguo wa umma wa uthibitishaji.
2. **Kutia sahihi.** Washiriki wowote *t* kati ya *n* kisha huendesha itifaki ya kutia sahihi kwa kizingiti na kwa pamoja kutoa sahihi halali ya Schnorr.

![FROST overview: key generation followed by threshold signing](/content-images/1634081807-frost-flexible-round-optimize-3697a713d9.webp)

## Mfano wa kuelewesha

FROST ni kama sanduku la amana linalofunguka tu wakati idadi ya kutosha ya wenye funguo walioidhinishwa wanapogeuza funguo zao kwa pamoja. Si lazima kila mwenye ufunguo ahitajike; kinachohitajika ni idadi maalum, kama vile wowote 3 kati ya 5. Linapofunguliwa, mtazamaji wa nje hawezi kujua ni wenye funguo gani waliofika, wala kwamba zaidi ya mtu mmoja alihusika. Vivyo hivyo, kundi linaweza kuidhinisha kwa pamoja muamala wa Zcash huku mtandao ukiona sahihi moja inayoonekana kuwa ya kawaida.

## Uchambuzi wa kina

### Uzalishaji wa funguo (DKG)

Hatua hii huunda sehemu za funguo za siri za muda mrefu na ufunguo wa pamoja wa uthibitishaji, na huendeshwa na washiriki *n*.

- FROST hujengwa juu ya DKG ya Pedersen (GJKR03), inayotumia ugawaji wa siri wa Shamir na ugawaji wa siri unaoweza kuthibitishwa wa Feldman kama taratibu ndogo.
- Kila mshiriki pia hutuma thibitisho la maarifa sifuri kuhusu siri yake mwenyewe, ambalo lenyewe ni sahihi ya Schnorr. Hili hulinda dhidi ya mashambulizi ya funguo danganyifu wakati *t* ≥ *n*/2.
- Mwishoni, ufunguo wa pamoja wa uthibitishaji `vk` huwa tayari. Kila mshiriki Pᵢ huwa na sehemu ya siri ya muda mrefu `(i, skᵢ)` na sehemu ya ufunguo wa uthibitishaji `vkᵢ = skᵢ·G`. Wengine hutumia `vkᵢ` kukagua sehemu za sahihi za Pᵢ, na wahusika wa nje hutumia `vk` kuthibitisha sahihi kutoka kwa kundi.

### Kutia sahihi kwa kizingiti

Hatua hii hutumia ugawaji wa siri wa jumlishi na ubadilishaji wa sehemu ili kutoa namba nasibu ya kila sahihi bila mwingiliano wa ziada. Pia hutumia mbinu za kufunga ili kuzuia mashambulizi ya kughushi yanayojulikana bila kuwekea kikomo shughuli zinazofanyika kwa wakati mmoja.

**Maandalizi (hufanywa mara moja na kutumiwa tena kwa sahihi nyingi).** Kila mshiriki huandaa idadi maalum ya jozi za nukta za mkunjo wa duaradufu (EC) kwa matumizi ya baadaye.

![FROST preprocessing stage: each participant prepares pairs of elliptic curve points](/content-images/preprocess-5cbb14f892.webp)

**Raundi ya kwanza ya kutia sahihi.** Kila mshiriki Pᵢ hutengeneza jozi ya namba nasibu za siri `(dᵢ, eᵢ)` na nukta za EC zinazolingana nazo `(Dᵢ, Eᵢ)`, kisha hutangaza nukta hizo kwa kila mtu na kuhifadhi jozi anazopokea.

**Raundi ya pili ya kutia sahihi.** Hii ndiyo shughuli ambayo washiriki *t* kati ya *n* hushirikiana ili kuunda sahihi. Mbinu yake kuu ni ugawaji wa siri wa jumlishi wa *t*-kati-ya-*t*, unaozuia kughushi kwa sababu washambuliaji hawawezi kuunganisha sehemu za sahihi kutoka kwenye shughuli tofauti za kutia sahihi, wala kupanga upya watia sahihi au nukta zilizochapishwa.

![FROST signing: participants combine signature shares into one Schnorr signature](/content-images/sign-402794d36a.webp)

Baada ya changamoto `c` kukokotolewa, kila mshiriki hukokotoa jibu `zᵢ` kutokana na namba zake nasibu za matumizi moja na sehemu yake ya muda mrefu (sehemu ya Shamir ya daraja *t*−1 ya ufunguo wa kundi), kisha hutangaza `zᵢ`.

Soma [makala kamili](https://eprint.iacr.org/2020/852.pdf).

## FROST katika mfumo mpana wa ikolojia

- **[Coinbase](https://github.com/coinbase/kryptology/tree/master/pkg/dkg/frost)** iliunda toleo lake kwa ajili ya mifumo yake ya kutia sahihi kwa kizingiti. Huondoa jukumu la kiunganishi cha sahihi, kwa hiyo kila mshiriki hukagua kazi ya wengine, na hubadilisha hatua ya maandalizi ya mara moja kwa raundi ya tatu ya kutia sahihi.
- **[ROAST](https://eprint.iacr.org/2022/550.pdf) (Blockstream)** ni kifungashio cha mipango ya kizingiti kama vile FROST, kilichopendekezwa kwa ajili ya [Liquid sidechain](https://blog.blockstream.com/roast-robust-asynchronous-schnorr-threshold-signatures/). Huhakikisha kuwa idadi ya kutosha ya watia sahihi waaminifu wanaweza kupata sahihi halali kila wakati, hata kukiwa na watia sahihi wanaovuruga shughuli na ucheleweshaji mkubwa sana wa mtandao.
- **IETF.** Toleo la raundi mbili lilichapishwa kama [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) mnamo Juni 2024, baada ya kukaguliwa na Kundi la Utafiti la Jukwaa la IRTF Crypto. Hilo linaifanya kuwa mpango sanifu ambao programu, vifaa na huduma zinaweza kutekeleza.

## Inamaanisha nini kwa Zcash

FROST huruhusu wahusika kadhaa walio maeneo tofauti kudhibiti kwa pamoja mamlaka ya kutumia ZEC za faragha. Hakuna mtu mmoja anayeshikilia ufunguo wote, na muamala huonekana kama muamala mwingine wowote wa faragha. Hilo hudumisha upinzani mkubwa dhidi ya ufuatiliaji wa malipo na hupunguza data ya blockchain inayopatikana kwa uchanganuzi.

Husaidia watoa huduma za escrow, hazina za DAO na timu, wahifadhi na huduma nyingine zisizohifadhi mali za watumiaji. Pia inafaa kwa kawaida kwa usimamizi wa mamlaka ya kutumia na kutoa Zcash Mali za Faragha (ZSA).

Kwa maelezo kuhusu wakati wa kuitumia, mambo ya kuzingatia na vifaa vinavyoiunga mkono, soma [FROST na Uhifadhi kwa Kizingiti](/zcash-tech/frost-threshold-custody). Kwa maelekezo ya vitendo, tazama miongozo ya [Zkool ya multisig](/guides/zkool-multisig) na [YWallet ya FROST majaribio](/guides/ywallet-frost-demo).

## Makosa ya kawaida

- **Kuchanganya FROST na multisig ya kawaida ya on-chain**. Multisig ya kawaida inaweza kufichua watia sahihi kadhaa au sahihi kadhaa on-chain. FROST hutoa sahihi moja iliyounganishwa ya Schnorr, kwa hiyo muamala hauwezi kutofautishwa na muamala unaotumia sahihi moja.
- **Kudhani kuwa watu wachache kuliko idadi ya kizingiti wanaweza kutia sahihi**. Ni idadi ya kizingiti tu ya washiriki (t-kati-ya-n) wanaotenda kwa pamoja inayoweza kutoa sahihi halali; kundi lolote dogo zaidi haliwezi kufanya hivyo.
- **Kudhani kuwa FROST huficha kila kitu nje ya mnyororo**. FROST hulinda sahihi ya on-chain, lakini uratibu kati ya watia sahihi bado hufanyika nje ya mnyororo (off-chain) na huhitaji vidhibiti vyake vya faragha na usalama.

## Kurasa zinazohusiana

- [FROST na Uhifadhi kwa Kizingiti](/zcash-tech/frost-threshold-custody): wakati wa kuitumia na vifaa vinavyoiunga mkono.
- [Halo](/zcash-tech/halo): mfumo wa mathibitisho wa kujirudia unaotumika bila kuhitaji kuaminiana katika bwawa la Zcash la Orchard.
- [Funguo za kutazama](/zcash-tech/viewing-keys): ufichuaji teule wa miamala ya faragha.
- [Zcash Mali za Faragha](/zcash-tech/zcash-shielded-assets): mahali ambapo FROST husaidia kusimamia mamlaka ya kutumia na kutoa.
- [Zcash Usawazishaji wa Pochi](/zcash-tech/zcash-wallet-syncing): sehemu nyingine muhimu ya miundombinu ya faragha ya Zcash.

## Kujifunza zaidi

- [Coinbase: Saini za Kizingiti](https://www.coinbase.com/blog/threshold-digital-signatures)
- [Shamir Ugawaji wa Siri: maelezo na mfano](https://www.geeksforgeeks.org/shamirs-secret-sharing-algorithm-cryptography/)
- [Video fupi kuhusu sahihi za kidijitali za Schnorr](https://youtu.be/r9hJiDrtukI?t=19)
