# Zero to Zero Knowledge: Kazi za Hash

**Msururu:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Msururu huu unaeleza vipengele vya msingi vya itifaki zinazolinda faragha. Sehemu ya 1 inahusu kazi ya hash, kifaa cha msingi cha kriptografia ambacho blockchain hutumia kuunganisha block, kuweka commitment kwenye data na kupata funguo. Kurasa zinazofuata katika msururu huu zinategemea sifa zilizoelezwa hapa.

## Kazi ya hash hufanya nini

Kazi ya hash huchukua ingizo la urefu wowote na kutoa matokeo yenye urefu maalum.

| Neno | Maana |
|---|---|
| Ujumbe | Ingizo linalopaswa kufanyiwa hash |
| Kazi ya hash | Algoriti inayochakata ingizo |
| Thamani ya hash (muhtasari) | Matokeo yenye urefu maalum |

Badilisha herufi moja ya ingizo, na matokeo hubadilika kabisa. Unaweza kujaribu hili kwa kutumia [kifaa cha hash cha mtandaoni](https://cryptii.com/pipes/hash-function): ingiza maandishi yoyote na ulinganishe matokeo ya algoriti tofauti.

## Sifa za kazi ya hash ya kriptografia

| Sifa | Maana |
|---|---|
| Inayotoa matokeo yanayobainika | Ingizo lilelile hutoa matokeo yaleyale kila mara |
| Inayostahimili kupata ingizo la awali (ya njia moja) | Ukipewa thamani ya hash, haiwezekani kwa vitendo kupata ingizo linaloizalisha |
| Inayostahimili kupata ingizo la pili la awali | Ukipewa ingizo moja, haiwezekani kwa vitendo kupata ingizo tofauti lenye hash ileile |
| Inayostahimili migongano | Haiwezekani kwa vitendo kupata ingizo mbili tofauti zenye hash ileile |

Kazi halisi za hash hupimwa kwa sifa hizi. Kazi inapopoteza mojawapo ya sifa hizi kwa vitendo, haipaswi kutumiwa kwa usalama.

## Kazi za hash zinazotumika sana

| Kazi | Maelezo |
|---|---|
| SHA-256 (familia ya SHA-2) | Hutumiwa na Bitcoin; imetumika sana |
| SHA-3 (Keccak) | Kiwango kipya zaidi cha NIST, kilichoundwa tofauti na SHA-2 |
| BLAKE2b | Ya kasi na salama. Zcash huitumia, kwa mfano katika utoaji wa funguo wa [ZIP 32](https://zips.z.cash/zip-0032) na vitambulishi vya miamala vya [ZIP 244](https://zips.z.cash/zip-0244). Tazama [blake2.net](https://www.blake2.net) |
| MD5 | **Imevunjwa.** Migongano ya kiutendaji ipo, kwa hiyo haipaswi kutumiwa kwa usalama. Imebaki tu kama checksum ya haraka isiyotumika kwa usalama |

## Mahali kazi za hash zinapotumika

### Ukaguzi wa uadilifu

Checksum hukuwezesha kuthibitisha kuwa faili haijabadilishwa wala kuharibika. Unapopakua programu ya pochi, kulinganisha hash iliyochapishwa na hash ya faili yako huonyesha kama zinalingana.

### Miti ya Merkle

Mti wa Merkle (hash) huweka lebo kwa kila jani kwa kutumia hash ya block ya data, na kwa kila tawi kwa kutumia hash ya matawi yake madogo. Mzizi ni commitment fupi inayowakilisha data yote: jani lolote linaweza kuthibitishwa kuwa sehemu yake kwa kutumia njia fupi ya hash. Miti ya Merkle huwezesha rika kwenye mtandao kukagua kuwa data wanayopokea haijabadilishwa.

### Mti wa commitment za madokezo ya Zcash

Mabwawa ya faragha huhifadhi commitment za madokezo yao katika mti wa Merkle. Mtumiaji anayetumia dokezo huthibitisha, kwa thibitisho la maarifa sifuri, kuwa dokezo lake ni jani la mti huo bila kufichua ni lipi. Mti huu hujengwa kwa kutumia hash zilizoundwa ili zikaguliwe kwa gharama ndogo ndani ya mathibitisho: hash za Pedersen katika Sapling na Sinsemilla katika Orchard. Faragha hutokana na commitment na thibitisho; mti ndio msingi ambao thibitisho hukaguliwa dhidi yake.

### Hash za block

Katika minyororo ya mtindo wa Bitcoin, kichwa cha kila block kina hash ya block iliyotangulia, mzizi wa Merkle wa miamala ya block, muhuri wa muda, lengo la ugumu na nonce. Kichwa hicho hufanyiwa hash kwa kutumia SHA-256 mara mbili. Kubadilisha block yoyote ya awali kungebadilisha kila hash inayofuata, jambo linalofanya mnyororo usiweze kubadilishwa kwa vitendo.

### Thibitisho la kazi: Equihash

Uchimbaji wa Zcash hutumia Equihash, algoriti ya thibitisho la kazi inayohitaji kumbukumbu nyingi na iliyojengwa juu ya tatizo la jumla la siku ya kuzaliwa. Tazama [Equihash](/zcash-tech/equihash) ili kuelewa fumbo hilo linavyofanya kazi na jinsi Zcash inavyolitumia. Tazama [Equihash: Thibitisho la Kazi Lisilo Linganifu Linalotegemea Tatizo la Jumla la Siku ya Kuzaliwa](https://eprint.iacr.org/2015/946).

## Usomaji zaidi

- [Kazi ya hash (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): msururu mzima
