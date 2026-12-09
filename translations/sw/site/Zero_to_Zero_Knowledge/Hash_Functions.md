# Zero to Zero Knowledge: Vitendakazi vya heshi (hash functions)

**Mfululizo:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Mfululizo huu unaeleza vipengele vya msingi vinavyowezesha itifaki zinazolinda faragha. Sehemu ya 1 inahusu kitendakazi cha heshi (hash function), kifaa cha msingi cha kriptografia ambacho blockchain hutumia kuunganisha block, kuweka commitment kwenye data na kupata funguo. Kurasa zinazofuata katika mfululizo huu zinategemea sifa zilizoelezwa hapa.

## Kitendakazi cha heshi hufanya nini

Kitendakazi cha heshi huchukua ingizo la urefu wowote na kutoa tokeo lenye urefu maalum.

| Neno | Maana |
|---|---|
| Ujumbe | Ingizo linalowekewa heshi |
| Kitendakazi cha heshi | Algoriti inayochakata ingizo |
| Thamani ya heshi (digest) | Tokeo lenye urefu maalum |

Ukibadilisha herufi moja ya ingizo, tokeo hubadilika kabisa. Unaweza kujaribu hili kwa kutumia [kifaa cha mtandaoni cha heshi](https://cryptii.com/pipes/hash-function): Ingiza maandishi yoyote na ulinganishe matokeo ya algoriti tofauti.

## Sifa za kitendakazi cha heshi cha kriptografia

| Sifa | Maana |
|---|---|
| Cha kubainisha | Ingizo lilelile hutoa tokeo lilelile kila wakati |
| Kinachostahimili kupatikana kwa ingizo la awali (cha upande mmoja) | Kwa kupewa thamani ya heshi, haiwezekani kiutendaji kupata ingizo linaloitoa |
| Kinachostahimili kupatikana kwa ingizo la pili la awali | Kwa kupewa ingizo moja, haiwezekani kiutendaji kupata ingizo tofauti lenye heshi ileile |
| Kinachostahimili migongano | Haiwezekani kiutendaji kupata ingizo mbili tofauti zenye heshi ileile |

Vitendakazi halisi vya heshi hutathminiwa kulingana na sifa hizi. Kitendakazi kinapopoteza mojawapo ya sifa hizi katika matumizi halisi, hakipaswi kutumiwa kwa usalama.

## Vitendakazi vya kawaida vya heshi

| Kitendakazi | Maelezo |
|---|---|
| SHA-256 (familia ya SHA-2) | Hutumiwa na Bitcoin; hutumika kwa upana |
| SHA-3 (Keccak) | Kiwango kipya zaidi cha NIST, kilichoundwa tofauti na SHA-2 |
| BLAKE2b | Ni ya haraka na salama. Zcash huitumia, kwa mfano katika upataji wa funguo za [ZIP 32](https://zips.z.cash/zip-0032) na vitambulishi vya miamala vya [ZIP 244](https://zips.z.cash/zip-0244). Tazama [blake2.net](https://www.blake2.net) |
| MD5 | **Imevunjwa.** Migongano ya kiutendaji ipo, kwa hiyo haipaswi kutumiwa kwa usalama. Bado hutumika tu kama checksum ya haraka isiyolenga usalama |

## Vitendakazi vya heshi hutumika wapi

### Ukaguzi wa uadilifu

Checksum hukuwezesha kuthibitisha kuwa faili haijabadilishwa au kuharibika. Unapopakua programu ya pochi, kulinganisha heshi iliyochapishwa na heshi ya faili yako huonyesha kama zinafanana.

### Miti ya Merkle

Mti wa heshi wa Merkle huweka heshi ya block ya data kwenye kila jani, na heshi ya watoto wake kwenye kila tawi. Mzizi ni commitment fupi ya data yote: Jani lolote linaweza kuthibitishwa kuwa sehemu yake kwa kutumia njia fupi ya heshi. Miti ya Merkle huwawezesha rika kwenye mtandao kukagua kuwa data wanayopokea haijabadilishwa.

### Mti wa commitment za madokezo wa Zcash

Mabwawa ya faragha huhifadhi commitment za madokezo yake katika mti wa Merkle. Mtumiaji anayetumia dokezo huthibitisha, kwa kutumia thibitisho la maarifa sifuri (zero-knowledge proof), kwamba dokezo lake ni jani la mti bila kufichua ni jani lipi. Mti hujengwa kwa kutumia heshi zilizoundwa ili zikaguliwe kwa gharama ndogo ndani ya mathibitisho: heshi za Pedersen katika Sapling na Sinsemilla katika Orchard. Faragha hutokana na commitment na thibitisho; mti ndio msingi ambao thibitisho hukaguliwa dhidi yake.

### Heshi za block

Katika minyororo ya mtindo wa Bitcoin, kichwa cha kila block kina heshi ya block iliyotangulia, mzizi wa Merkle wa miamala ya block hiyo, muhuri wa muda, lengo la ugumu na nonce. Kichwa huwekewa heshi kwa kutumia SHA-256 mara mbili. Kubadilisha block yoyote ya awali kungebadilisha heshi zote zinazofuata, jambo linalofanya mnyororo usibadilike kiutendaji.

### Thibitisho la kazi: Equihash

Uchimbaji wa Zcash hutumia Equihash, algoriti ya thibitisho la kazi inayohitaji kumbukumbu nyingi na iliyojengwa kwa msingi wa tatizo la jumla la siku ya kuzaliwa. Tazama [Equihash: Thibitisho la Kazi Lisilo Linganifu Linalotegemea Tatizo la Jumla la Siku ya Kuzaliwa](https://eprint.iacr.org/2015/946).

## Usomaji zaidi

- [Kitendakazi cha heshi (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): mfululizo mzima
