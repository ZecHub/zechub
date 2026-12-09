# Zero to Zero Knowledge: Miamala ya Uwazi dhidi ya Miamala ya Faragha na Anwani Zilizounganishwa

**Mfululizo:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash ina aina mbili za miamala: ya uwazi na ya faragha, na njia ya kuunganisha anwani zake, inayoitwa Anwani Iliyounganishwa (Unified Address). Ukurasa huu unaeleza tofauti zake, jinsi Anwani Iliyounganishwa inavyoundwa, na mambo ya kuzingatia unapochagua pochi.

## Miamala ya uwazi na ya faragha

| | Ya uwazi | Ya faragha |
|---|---|---|
| Anwani | Anwani za t (Base58Check) | Anwani za bwawa la faragha (Sapling, Orchard na mabwawa yaliyofuata) |
| Kinachoonekana hadharani | Mtumaji, mpokeaji na kiasi, kama ilivyo kwa Bitcoin | Hakuna zaidi ya thibitisho kwamba muamala ni halali |
| Jinsi faragha inavyofanya kazi | Hakuna | Mathibitisho ya maarifa sifuri |

“Muamala wa faragha” ni muamala wowote ambao anwani zake ni za bwawa la faragha. Kuhamisha thamani kati ya mabwawa kunaweza kufichua kiasi kwa mtu wa nje anayetazama, ndiyo sababu salio la mabwawa hufuatiliwa (tazama [Turnstile](/zcash-tech/the-turnstile)).

## Aina za anwani

| Aina | Usimbaji | Maelezo |
|---|---|---|
| Ya uwazi | Base58Check | Ya hadharani, kama Bitcoin |
| Sapling | Bech32 | Ya faragha |
| Anwani Iliyounganishwa (UA) | Bech32m | Hujumuisha wapokeaji kadhaa katika anwani moja |

Kila aina inayofuata huwa ndefu zaidi, kwa hiyo misimbo ya QR nayo hupanuka.

## Jinsi Anwani Iliyounganishwa inavyofanya kazi

UA ni anwani moja inayojumuisha mpokeaji mmoja kwa kila bwawa analotumia mmiliki. Pochi ya mtumaji huchagua mpokeaji bora inayoweza kutumia, kwa hiyo mtumaji hahitaji kuchagua bwawa.

Kwa ndani (ZIP 316):

- Kila mpokeaji husimbwa kwa kutumia **msimbo wa aina** (typecode), **urefu** na **data ya anwani**.
- Misimbo ya aina ni: `0x00` ya uwazi (P2PKH), `0x01` ya uwazi (P2SH), `0x02` Sapling, `0x03` Orchard.
- Wapokeaji huunganishwa, kisha husimbwa kwa Bech32m.
- UA lazima iwe na angalau mpokeaji mmoja wa faragha, ili faragha iweze kutumika wakati wote. Anwani za Sprout haziwezi kuwa sehemu ya UA.

Vipimo kamili: [ZIP 316: Anwani Zilizounganishwa](https://zips.z.cash/zip-0316). Tazama pia [Anwani zilizounganishwa](/zcash-tech/unified-addresses).

## Kwa nini Anwani Zilizounganishwa ni muhimu

- **Rahisi zaidi kwa masoko ya kubadilishana sarafu na wafanyabiashara.** Anwani moja inaweza kupokea amana za faragha kwa usalama bila kuhitaji taratibu tofauti kwa kila bwawa.
- **Zimeandaliwa kwa siku zijazo.** Mabwawa mapya yanaweza kuongezwa kama wapokeaji wapya bila kuathiri pochi zilizopo au kubatilisha anwani ambazo watu tayari wanatumia.
- **Faragha kwa chaguo-msingi.** Kwa kuwa kila UA ina mpokeaji wa faragha, kuitumia huhamisha thamani kuelekea kwenye mabwawa ya faragha.

## Orchard na Vitendo

Bwawa la Orchard lilianzisha **Vitendo** (Actions). Kitendo huunganisha kile ambacho Sapling ilishughulikia kama Matumizi na Matokeo tofauti na kukiweka katika commitment moja ya thamani. Hili lina manufaa mawili:

- Vitendo vyote katika muamala hushiriki **nanga moja**, jambo linalopunguza kuvuja kwa metadata.
- Muundo uliounganishwa huwezesha mfumo wa uthibitisho wa Halo 2 kuboreshwa.

Daira-Emma Hopwood anaeleza nafasi za Nanga katika [Kueleza Usalama wa Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Tangu uboreshaji wa NU6.3, bwawa la Orchard limefungwa kwa mapokezi mapya ya fedha, na pochi zinaweza kuhamisha fedha kwenye bwawa la Ironwood. Kwa hali ya kila bwawa, tazama [Mabwawa ya Faragha](/using-zcash/shielded-pools).

## Salio la thamani na faragha

Katika baadhi ya hali, kama muamala kati ya mabwawa, kiasi kinaweza kuonekana kwa mtu wa nje anayetazama. Kila bwawa lina salio la thamani linaloundwa kwa commitments za kihomomofia, ambalo huthibitisha jumla ya thamani katika bwawa na kuzuia fedha bandia. Tazama [ZIP 209: Kuzuia Salio la Thamani la Bwawa la Mnyororo Lisilo katika Masafa](https://zips.z.cash/zip-0209).

## Kuchagua pochi

Pendelea pochi inayodumishwa na inayoonyesha taarifa zitakazofichuliwa na muamala kabla ya kuutuma. Ulinganisho wa pochi kwenye ukurasa wa [Pochi](/wallets) unaorodhesha pochi zinazodumishwa na zile zinazotumia mabwawa mapya zaidi. Pochi ambazo hazidumishwi tena haziwezi kufuata maboresho ya mtandao, na hazipaswi kutumiwa kuhifadhi fedha mpya.

## Usomaji zaidi

- [Anwani zilizounganishwa](/zcash-tech/unified-addresses)
- [Mabwawa ya Faragha](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): mfululizo mzima
