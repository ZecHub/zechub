# Zero to Zero Knowledge: Miamala ya Uwazi dhidi ya Miamala ya Faragha na Anwani Zilizounganishwa

**Mfululizo:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash ina aina mbili za miamala: ya uwazi na ya faragha, na njia ya kuunganisha anwani zake inayoitwa Anwani Iliyounganishwa. Ukurasa huu unaeleza tofauti zake, jinsi Anwani Iliyounganishwa inavyoundwa, na mambo ya kuzingatia unapochagua pochi.

## Miamala ya uwazi na ya faragha

| | Ya uwazi | Ya faragha |
|---|---|---|
| Anwani | Anwani za t (Base58Check) | Anwani za bwawa la faragha (Sapling, Orchard na mabwawa ya baadaye) |
| Kinachoonekana kwa umma | Mtumaji, mpokeaji na kiasi, kama ilivyo kwa Bitcoin | Hakuna kinachoonekana isipokuwa thibitisho kwamba muamala ni halali |
| Jinsi faragha inavyofanya kazi | Hakuna | Mathibitisho ya maarifa sifuri |

“Muamala wa faragha” ni muamala wowote ambao anwani zake zinahusiana na bwawa la faragha. Kuhamisha thamani kati ya mabwawa kunaweza kufichua kiasi kwa mtazamaji wa nje; ndiyo sababu salio la mabwawa hufuatiliwa (tazama [turnstile](/zcash-tech/the-turnstile)).

## Aina za anwani

| Aina | Usimbaji | Maelezo |
|---|---|---|
| Ya uwazi | Base58Check | Ya umma, kama Bitcoin |
| Sapling | Bech32 | Ya faragha |
| Anwani Iliyounganishwa (UA) | Bech32m | Huunganisha vipokezi kadhaa katika anwani moja |

Kila aina ni ndefu kuliko iliyotangulia, kwa hiyo misimbo ya QR nayo huwa mikubwa zaidi.

## Jinsi Anwani Iliyounganishwa inavyofanya kazi

UA ni anwani moja inayobeba kipokezi kimoja kwa kila bwawa ambalo mmiliki wake anaunga mkono. Pochi ya mtumaji huchagua kipokezi bora zaidi kinachoweza kutumiwa, kwa hiyo mtumaji hahitaji kuchagua bwawa.

Kwa undani wa kiufundi (ZIP 316):

- Kila kipokezi husimbwa kama **msimbo wa aina**, **urefu** na **data ya anwani**.
- Misimbo ya aina ni: `0x00` ya uwazi (P2PKH), `0x01` ya uwazi (P2SH), `0x02` Sapling, `0x03` Orchard.
- Vipokezi huunganishwa, kisha husimbwa kwa Bech32m.
- UA lazima iwe na angalau kipokezi kimoja cha faragha, ili faragha ipatikane daima. Anwani za Sprout haziwezi kuwa sehemu ya UA.

Vipimo kamili: [ZIP 316: Anwani Zilizounganishwa](https://zips.z.cash/zip-0316). Tazama pia [Anwani zilizounganishwa](/zcash-tech/unified-addresses).

## Umuhimu wa Anwani Zilizounganishwa

- **Rahisi zaidi kwa masoko ya kubadilishana sarafu na wafanyabiashara.** Anwani moja inaweza kupokea amana za faragha kwa usalama bila kuhitaji utaratibu tofauti kwa kila bwawa.
- **Zinazojiandaa kwa siku zijazo.** Mabwawa mapya yanaweza kuongezwa kama vipokezi vipya bila kuvuruga pochi zilizopo au kubatilisha anwani ambazo watu tayari wanatumia.
- **Faragha kwa chaguomsingi.** Kwa kuwa kila UA ina kipokezi cha faragha, kuitumia huelekeza thamani kwenye mabwawa ya faragha.

## Orchard na Vitendo

Bwawa la Orchard lilianzisha **Vitendo**. Kitendo huunganisha kile ambacho Sapling kilishughulikia kama Matumizi na Matokeo tofauti na kukifanya commitment moja ya thamani. Hii ina faida mbili:

- Vitendo vyote katika muamala hushiriki **nanga moja**, jambo linalopunguza uvujaji wa metadata.
- Muundo uliounganishwa huruhusu mfumo wa thibitisho wa Halo 2 kuboreshwa.

Daira-Emma Hopwood anaeleza nafasi za Nanga katika [Kueleza Usalama wa Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Tangu uboreshaji wa NU6.3, bwawa la Orchard limefungwa kwa mapato mapya, na pochi zinaweza kuhamisha fedha kwenye bwawa la Ironwood. Kwa hali ya kila bwawa, tazama [Mabwawa ya Faragha](/using-zcash/shielded-pools).

## Salio la thamani na faragha

Katika baadhi ya hali, kama muamala kati ya mabwawa, kiasi kinaweza kuonekana kwa mtazamaji wa nje. Kila bwawa lina salio la thamani linaloundwa kutokana na commitments zenye sifa ya kihomomofia. Salio hilo huthibitisha thamani yote ndani ya bwawa na kuzuia ughushi. Tazama [ZIP 209: Kuzuia Salio la Thamani ya Mnyororo wa Bwawa Lisilo Katika Masafa](https://zips.z.cash/zip-0209).

## Kuchagua pochi

Pendelea pochi inayotunzwa na inayoonyesha taarifa zitakazofichuliwa na muamala kabla hujautuma. Ulinganisho wa pochi kwenye ukurasa wa [Pochi](/wallets) unaorodhesha pochi zinazotunzwa na zile zinazounga mkono mabwawa mapya zaidi. Pochi zisizotunzwa tena haziwezi kufuata maboresho ya mtandao, kwa hiyo hazipaswi kutumiwa kuhifadhi fedha mpya.

## Usomaji zaidi

- [Anwani zilizounganishwa](/zcash-tech/unified-addresses)
- [Mabwawa ya Faragha](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): mfululizo mzima
