<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Peeji"/>
</a>


# Azụmahịa

ZEC bụ akụ dijitalụ a na-ejikarị eme ihe maka ịkwụ ụgwọ, ma nwee atụmatụ Nzuzo (privacy) siri ike nke na-eme ka o kwesị ekwesị maka Azụmahia (transaction) dị iche iche, dị ka ịkwụ ndị enyi ụgwọ, ịzụta ihe, ma ọ bụ inye onyinye. Iji mee ka Nzuzo na nchekwa kacha sie ike, ọ dị mkpa ịghọta otú ụdị Azụmahia dị iche iche si arụ ọrụ n'ime Zcash.

## Na nkenke

- Zcash na-akwado ụdị Azụmahia abụọ: **nke e chebere echebe (shielded)**, nke na-eme ka nkọwa ya bụrụ nke nzuzo, na **Oha (transparent)**, nke na-edekọ ha n'ihu ọha.
- Adreesị akpa ego nke e chebere echebe na-amalite na `u` ma ọ bụ `z`. Adreesị akpa ego Oha na-amalite na `t` ma na-arụ ọrụ dịka Adreesị akpa ego Bitcoin.
- Nhọrọ ahụ dịịrị gị n'ịkwụ ụgwọ ọ bụla. Nzuzo bụ nhọrọ Zcash na-enye gị, ọ bụghị ntọala onye ọzọ na-ekpebiri gị.
- Ịwepụ ego na exchange bụ ebe ndị mmadụ na-efukarị Nzuzo. Ọ bụrụ na exchange ahụ na-akwado naanị iwepụ ego Oha, chebe ego ahụ n'onwe gị ozugbo ọ rutere.
- Ugwo na-agbaso [ZIP 317](https://zips.z.cash/zip-0317), ọ na-abawanye ka nha Azụmahia na-abawanye. Azụmahia e-akpa ego ndị ka na-eziga ugwo dị larịị ochie nwere ike igbu oge.
- Ọtụtụ Azụmahia Zcash nwere elu ngafe n'okpuru [ZIP 203](https://zips.z.cash/zip-0203). Ọ bụrụ na Azụmahia agwụ tupu e nwee ịgwụputa ya, ọ gaghị enwe ike ịkwado ya mgbe elu ngafe ahụ gafere, o nwekwara ike ịdị mkpa iziga ya ọzọ.

## Ụdị Ịkwụ Ụgwọ Anọ

Azụmahia Zcash payment ọ bụla dabara n'otu n'ime ụdị anọ. Ihe onye ọ bụla na-ele chain nwere ike ịhụ na-adabere n'ụdị nke i zitere.

| Ụdị | Ụzọ | Ihe a na-ahụ na on-chain |
| --- | --- | --- |
| Nke e chebere echebe | Nke e chebere echebe gaa na nke e chebere echebe | Ọ dịghị ihe gbasara onye zitere, onye natara ma ọ bụ ego ole |
| Ichebe | Oha gaa na nke e chebere echebe | Onye zitere na ego ole |
| Iwepụ na nchebe | Nke e chebere echebe gaa na Oha | Onye natara na ego ole |
| Oha | Oha gaa na Oha | Onye zitere, onye natara na ego ole |

A na-ahụ ego ole mgbe ọ bụla ego na-agafe n'etiti akụkụ Oha na akụkụ nke e chebere echebe, n'ihi na netwọk ga-agụ uru na-abanye ma ọ bụ na-apụ na pool nke e chebere echebe. memo na-adị naanị na ịkwụ ụgwọ ndị na-erute Adreesị akpa ego nke e chebere echebe, a na-ezobekwa ha.

## Azụmahia nke e chebere echebe

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash A kọwara: Azụmahia Zcash nke e chebere echebe"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Azụmahia nke e chebere echebe na-ebufe ZEC n'etiti Adreesị akpa ego nke e chebere echebe. Adreesị akpa ego nke e chebere echebe na-amalite na `u` (nke jikọtara ọnụ) ma ọ bụ `z` (Sapling). Mgbe ị na-eziga Azụmahia nke e chebere echebe, gị na ndị gị na ha na-eme Azụmahia nwere ike idobe Nzuzo nke netwọk ịkwụ ụgwọ ndị na-eme ihe n'ihu ọha na ndabara na-enweghị ike inye.

Iziga Azụmahia nke e chebere echebe na-adị mfe ma ị jiri e-akpa ego na-akwado pool nke e chebere echebe ị chọrọ iji. Tupu ị dabere na e-akpa ego maka Nzuzo, lelee ma ọ na-akwado izipu nke e chebere echebe, ịnata nke e chebere echebe, na pool ị chọrọ iji. Mgbe ị na-ewepụ ZEC na exchange, lelee ma exchange ahụ na-akwado iwepụ ego nke e chebere echebe ma ọ bụ nke Oha. Ọ bụrụ na ọ na-akwado naanị iwepụ ego Oha, bugharịa ego ahụ na e-akpa ego nwere ike ichekwa ya mgbe ọ rutere.

Iji Azụmahia nke e chebere echebe zipu na nata ego bụ ụzọ kacha mma isi chekwaa Nzuzo ma belata ihe ize ndụ nke ikpughe data ịkwụ ụgwọ.

## Azụmahia Oha

Azụmahia Oha na-arụ ọrụ n'otu aka ahụ na Azụmahia Bitcoin. A na-ahụ nkọwa Azụmahia n'ihu ọha na blockchain, gụnyere Adreesị akpa ego Oha na uru Oha. E kwesịrị izere Azụmahia Oha mgbe Nzuzo bụ ihe kacha mkpa.

Adreesị akpa ego Oha ka bara uru n'ọnọdụ ụfọdụ, karịchaa mgbe exchange ma ọ bụ ọrụ anaghị akwado Adreesị akpa ego nke e chebere echebe. Ọ bụrụ na ị nata ZEC na Adreesị akpa ego Oha, tụlee ichekwa ya tupu ịkwụ ụgwọ ndị ọzọ.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Mụta maka e-akpa ego Zcash nke e chebere echebe!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Ụzọ Dị Mfe Isi Were Were Ya n'Ụche

Azụmahia Oha dị ka kaadị ozi. Onye na-ebuga akwụkwọ ozi na-ebuga ya, ma onye ọ bụla metụrụ ya aka n'ụzọ nwere ike ịgụ ozi ahụ, hụ onye zitere ya ma hụ onye natara ya.

Azụmahia nke e chebere echebe dị ka envelopu mechiri emechi. Ọrụ nzipu ozi ka na-akwado na ezigbo akwụkwọ ozi nwere stampụ ziri ezi gafere n'ime usoro ahụ, ọ nweghịkwa onye nwere ike imepụta nke adịgboroja ma ọ bụ zipu otu akwụkwọ ozi ahụ ugboro abụọ. Ihe dị n'ime envelopu ahụ na-adị naanị n'etiti onye zitere na onye natara.

Ihe dị mkpa bụ na Zcash na-ahapụ gị ikpebi nke ị ga-eziga, n'ịkwụ ụgwọ ọ bụla.

## Iziga Ịkwụ Ụgwọ nke e chebere echebe

Ihuenyo ndị ahụ dị iche dabere n'e-akpa ego, ma usoro ndị a bụ otu:

1. **Lelee na e-akpa ego gị emekọrịtala** ma dị ọhụrụ.
2. **Tapawa ma ọ bụ nyochaa Adreesị akpa ego onye natara.** Adreesị akpa ego jikọtara ọnụ ma ọ bụ nke e chebere echebe na-eme ka ịkwụ ụgwọ ahụ bụrụ nke nzuzo. Adreesị akpa ego Oha na-eme ka ọ bụrụ ịkwụ ụgwọ iwepụ na nchebe.
3. **Tinye ego ole a ga-akwụ** na, ma ọ bụrụ na ịchọrọ, memo e zoro ezo.
4. **Lelee ugwo ahụ.** E-akpa ego ga-ahọrọ ya maka gị.
5. **Zipu**, ma lelee ọnọdụ ya ruo mgbe a kwadoro Azụmahia ahụ.

Maka ịkwụ ụgwọ mbụ, zipu obere ego ma chọpụta na ọ rutere tupu iziga nke ọzọ.

## Ugwo Zcash

Hapụ e-akpa ego gị ka ọ gbakọọ ugwo netwọk, ma lelee ya tupu izipu. A na-akwụ ugwo na ZEC: **1 ZEC = 100,000,000 zatoshi**. Ugwo e gosiri na dollar US na-adaberekwa na ọnụego exchange ZEC.

### Ihe mere ugwo ịkwụ ụgwọ abụọ ji dị iche

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) na-agbakọ ugwo a na-emekarị site na **ọrụ ezi uche dị na ya**, kama iji pasent nke ego e zitere:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Ọrụ ezi uche dị na ya na-atụ ihe mejupụtara Azụmahia. Dịka ọmụmaatụ, Azụmahia Orchard naanị na-eji ọnụọgụ ọrụ Orchard ya; Azụmahia Sapling naanị na-eji nke ka ukwuu n'ime ọnụọgụ ihe e mefuru na nke e wepụtara. A na-agbakọta onyinye sitere na pool dị iche iche ọnụ. A na-agbakọ akụkụ Oha dabere na nha. Lee ZIP 317 maka usoro mgbakọ zuru ezu, gụnyere Ironwood na Sprout ochie.

Ya mere, imefu ọtụtụ note nta a natara ma ọ bụ iji pool dị iche iche nwere ike ịkwụ ụgwọ karịa ịkwụ ụgwọ dị mfe nke nwere otu uru ahụ. Ọnụọgụ ndị natara naanị ya anaghị agbakọ ugwo: mgbanwe ego na padding dịkwa mkpa.

Ihe atụ ndị a na-amalite site n'ọnụọgụ ọrụ ezi uche dị na ya e gbakọlarị:

| Ọrụ ezi uche dị na ya | Na 5,000 zatoshi kwa ọrụ | Na 1,000 zatoshi kwa ọrụ |
| --- | --- | --- |
| 2 | 10,000 zatoshi / 0.0001 ZEC | 2,000 zatoshi / 0.00002 ZEC |
| 3 | 15,000 zatoshi / 0.00015 ZEC | 3,000 zatoshi / 0.00003 ZEC |
| 10 | 50,000 zatoshi / 0.0005 ZEC | 10,000 zatoshi / 0.0001 ZEC |

### Ugwo mgbakwunye nke na-arụ ọrụ

**E nyochara na 19 Nọvemba 2026:** na Mainnet, mbipụta 2 nke ZIP 317 ([ZIP 2009](https://zips.z.cash/zip-2009)) na-arụ ọrụ site na block **3,590,000**, nke e gwupụtara na 19 Nọvemba 2026. Ugwo mgbakwunye bụzi **1,000 zatoshi** kwa ọrụ ezi uche dị na ya, ya mere Azụmahia kacha nta na-akwụ 2,000 zatoshi (0.00002 ZEC) kama 10,000 (0.0001 ZEC). Na Testnet ọ na-arụ ọrụ kemgbe block 4,465,026, elu NU7 nke Testnet.

Maka e-akpa ego, elu dị mkpa bụ elu block a na-atụ anya ịgwụputa Azụmahia ahụ na ya; node na-eji elu block na-esote. E bu ụzọ zipu iwu ọhụrụ maka iziga site na node, dịka ZIP 2009 chọrọ: mempool nke Zebra na-anabata 1,000 zatoshi kwa ọrụ site na [v6.4.0](https://github.com/ZcashFoundation/zebra/releases/tag/v6.4.0), sitekwa na [v7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0), RPC `getstandardfee` ya na-akọ 1,000 ozugbo elu block na-esote ruru 3,590,000. [v7.2.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.2.0) (1 Disemba 2026) na-agbadata oke kacha nta nke mempool Zebra, ruo 400 zatoshi kwa ọrụ ezi uche dị na ya, ma ọ dịkarịa ala 800 kwa Azụmahia, mana `getstandardfee` ya ka na-atụ aro 1,000, ya mere e-akpa ego kwesịrị ịnọgide na-akwụ 1,000. Zakura's `getstandardfee` na-atụ aro opekata mpe 1,000 site na [v1.8.4](https://github.com/zakura-core/zakura/releases/tag/v1.8.4). lightwalletd [v0.6.1](https://github.com/zcash/lightwalletd/releases/tag/v0.6.1) na-ebufe uru backend gaa n'e-akpa ego dị mfe site na oku `GetStandardFee` ọhụrụ.

E-akpa ego na-agbanwe n'oge mbipụta nke ha. [Zkool 6.37.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.37.0) na-agbaso ZIP 2009, ma enwere nhọrọ ịgbanwe ya na ntọala. E-akpa ego ka na-akwụ 5,000 zatoshi kwa ọrụ na-akwụ karịa, mana Azụmahia ya ka na-agafe. Ruo mgbe e-akpa ego niile gbanwere, ugwo nwere ike igosi ụdị sọftụwia e-akpa ego mere Azụmahia; ya mere melite e-akpa ego gị kama iji aka hazie ugwo ahụ.

### Ọ bụrụ na atụmatụ ahụ yiri ka o ezighị ezi

Lelee na e-akpa ego gị dị ọhụrụ ma mekọrịtara. Tụlee ugwo netwọk ya iche na ụgwọ ọrụ izipu ego nke ọrụ zitere ego: ọnụahịa ọrụ ahụ nyere abụghị usoro ZIP 317. Maka ịkwụ ụgwọ na-echere, jiri [usoro idozi nsogbu ndị dị n'okpuru](#troubleshooting-stuck-transactions) tupu izipu ọzọ.

ZIP 317 bụ iwu maka e-akpa ego na node, ọ bụghị iwu consensus nke chọrọ kpọmkwem ugwo a. Ịkwụ ugwo a na-emekarị na-eme ka ndakọrịta iziga ka mma; ọ naghị ekwe nkwa oge nkwenye.

## Idozi Nsogbu Azụmahia Ndị Kọrọ

Azụmahia Zcash abụghị nke ikpeazụ naanị n'ihi na ọ pụtara na e-akpa ego gị. Ọ na-adị nke ikpeazụ maka ojiji nkịtị mgbe e gwupụtara ya n'ime block ma nata nkwenye zuru ezu maka ọnọdụ gị. Exchange na ọrụ nwere ike ịchọ nkwenye karịa nke e-akpa ego na-egosi na ndabara.

Ngafe bụ **elu block**, ọ bụghị ngụkọta oge kwụ ọtọ. Maka ịkwụ ụgwọ nkịtị nwere elu ngafe na-abụghị efu, elu ahụ bụ block ikpeazụ a pụrụ ịgụnye ya n'ime. Dịka ọmụmaatụ, ịkwụ ụgwọ na-agwụ na elu 3539 nwere ike ịbanye na block 3539; block 3540 abịala oge. Elu ngafe nke 0 pụtara na ịkwụ ụgwọ nkịtị enweghị ngafe. Lee [ZIP 203](https://zips.z.cash/zip-0203).

Oge ndabara abụghị oge ngafe zuru ụwa ọnụ. ZIP 203 kwuru ka e jiri block 40 mgbe Blossom gasịrị, ihe dị ka nkeji 50 ma e jiri oge ebumnuche nke sekọnd 75 n'etiti block. Kemgbe NU7 malitere ọrụ na 6 Nọvemba 2026 (block 3,543,405), oge ebumnuche n'etiti block bụ sekọnd 25, ZIP 218 na-atụ aro ndabara nke block 120, nke ka bụ ihe dị ka nkeji 50 ([ZIP 218](https://zips.z.cash/zip-0218)). Ntọala na mmejuputa e-akpa ego nwere ike ịdị iche, oge dị n'etiti block n'ezie na-adịkwa iche. Lelee elu ngafe nke Azụmahia ahụ kpọmkwem kama ilekọta oge iji zipu ọzọ.

Ngafe anaghị kagbuo ịkwụ ụgwọ e gwupụtarala, ọ naghịkwa emepụta Azụmahia nkwụghachi ego. Ọ bụrụ na Azụmahia mbụ agwụla n'enweghị ịgwụputa ya, ọ dịghị mgbe e mechiri ya na on-chain. E-akpa ego gị nwere ike ịdị mkpa imekọrịta tupu o gosi ego metụtara ya dị ka nke a pụrụ imefu ọzọ.

Jiri usoro mkpebi a tupu izipu ọzọ:

1. **E-akpa ego gị ọ na-egosi NJ Azụmahia?**
   - Ọ bụrụ na mba, e-akpa ego nwere ike ọ bụbeghị mepụta ma ọ bụ gbasaa Azụmahia ahụ. Lelee ọnọdụ mmekọrịta, njikọ ịntanetị, ụdị e-akpa ego, na ozi njehie e-akpa ego ọ bụla.
   - Ọ bụrụ na ee, detuo NJ Azụmahia ma gaa n'ihu.
2. **E kwadoro Azụmahia ahụ n'ime block?**
   - Ọ bụrụ na ee, chere ọnụọgụ nkwenye e-akpa ego gị, exchange, onye ahịa, ma ọ bụ ọrụ chọrọ.
   - Ọ bụrụ na mba, gaa n'ihu.
3. **Azụmahia a na-egwupụtabeghị agafeela elu ngafe ya na-abụghị efu?**
   - Ọ bụrụ na mba, ezipụla otu ịkwụ ụgwọ ahụ ọzọ n'aka gị ugbu a. Azụmahia mbụ ka nwere ike ịkwado.
   - Ọ bụrụ na ee, hapụ e-akpa ego ka ọ mekọrịta ma chọpụta na e gwupụtaghị Azụmahia mbụ n'elu ahụ ma ọ bụ tupu ya. Soro ntụziaka e-akpa ego maka imepụta nke ga-anọchi ya ma ọ bụrụ na ọ dị mkpa.
4. **Azụmahia ahụ ọ na-apụta na otu sava ma ọ bụ explorer ma ọ bụghị na nke ọzọ?**
   - Were nke a dịka nsogbu ịhụ netwọk, ọ bụghị ihe akaebe na Azụmahia ahụ dara. Node dị iche iche nwere ike inwe echiche mempool dị iche iche.
   - Chere, mekọrịta e-akpa ego gị ọzọ, ma ọ bụ gbanwee gaa sava ọzọ a tụkwasịrị obi ma ọ bụrụ na e-akpa ego gị na-akwado nke ahụ.
5. **Azụmahia ahụ ọ kwụsịrị ịpụta mgbe o pụtachara na akwadoro ya?**
   - Mgbanwe chain dị mkpirikpi nwere ike iwepụ Azụmahia n'agbụ kacha mma nwa oge.
   - Chere ka block ndị ọzọ pụta. Ọ bụrụ na Azụmahia ahụ alọghachi, nọgide na-eche nkwenye. Ọ bụrụ na ọ lọghachighị ma emechaa agwụ, mepụta Azụmahia ọhụrụ.
6. **E-akpa ego ọ na-arịọ gị izipu ọzọ?**
   - Soro ntụziaka e-akpa ego dị ugbu a naanị mgbe i nyochachara na Azụmahia gara aga agwụla, dara, ma ọ bụ gharazie ịdị irè.
   - Ọ bụrụ na i jighị n'aka, jụọ ndị nkwado tupu izipu ọzọ.

## Na-echere, Agwụla, A Wepụrụ, ma Ọ Gbanwere n'Agbụ

- **Na-echere** pụtara na e mepụtala ma ọ bụ gbasaa Azụmahia ahụ, mana a gụpụtabeghị ya n'ime block.
- **Agwụla** pụtara na elu ngafe Azụmahia agafeela. N'okpuru ZIP 203, a pụghị ịgụnye Azụmahia nwere elu ngafe n'ime block mgbe elu ahụ gafere.
- **A Wepụrụ** pụtara na otu node ma ọ bụ karịa anaghịzi edobe Azụmahia ahụ na mempool ha. Nke a nwere ike ime n'ihi ngafe, ugwo dị ala, iwu mempool, omume mgbe e malitegharịrị ya, ma ọ bụ ọdịiche iziga.
- **Gbanwere n'Agbụ** pụtara na block nke nwere Azụmahia ahụ na mbụ abụghịzi akụkụ nke chain kacha mma. A pụrụ ịgụnye Azụmahia ahụ ọzọ n'ọdịnihu, ma ọ bụ ọ nwere ike ịlaghachi n'ọnọdụ ichere ma ọ bụrụ na ọ ka dị irè.

## Mgbe Ị Na-ekwesịghị Izipu Ọzọ

Ezipụla ọzọ ozugbo naanị n'ihi na Azụmahia na-echere, na-egbu oge, ma ọ bụ na-efu na otu explorer. Izipu ọzọ ngwa ngwa nwere ike ịkpata mgbagwoju anya ma, dabere n'otú e-akpa ego si arụ ịkwụ ụgwọ ọhụrụ ahụ, nwee ihe ize ndụ nke ịkwụ ụgwọ ugboro abụọ.

Chere ma ọ bụ buru ụzọ nweta nkwado mgbe:

- Azụmahia ahụ nwere NJ Azụmahia ma agwụbeghị.
- Otu sava na-egosi ya ebe nke ọzọ anaghị egosi.
- E gwupụtara ya n'oge na-adịbeghị anya mana nkwenye ya furu efu mgbe mgbanwe agbụ nwere ike ime.
- Ọrụ na-anata ego emechabeghị ịgụ nkwenye.
- E-akpa ego gị ka na-emekọrịta.

Ọ na-adịkarị nchebe karịa izipu ọzọ naanị mgbe e-akpa ego gosipụtara nke ọma na Azụmahia agwụla ma ọ bụ daa, ma ọ bụ mgbe ndị nkwado kwadoro na Azụmahia mbụ enweghị ike ịkwado.

## Nlele Na-echekwa Nzuzo

Ị nwere ike nyochaa ọnọdụ Azụmahia ndị bụ isi n'ekpugheghị ozi karịa ihe dị mkpa:

- Lelee ma e-akpa ego gị emekọrịtala kpamkpam.
- Lelee ma ngwa e-akpa ego gị dị ọhụrụ.
- Lelee ma Azụmahia ahụ nwere NJ Azụmahia.
- Lelee ma akwadoro Azụmahia ahụ, ọ na-echere, agwụla, ma ọ bụ daa.
- Lelee elu block ugbu a ma tụnyere ya na elu ngafe Azụmahia ma ọ bụrụ na e-akpa ego gị na-egosi ya.
- Maka Azụmahia Oha, block explorer nwere ike igosi Azụmahia ọha, Adreesị, uru, na nkwenye.
- Maka Azụmahia nke e chebere echebe, block explorer nwere ike igosi na Azụmahia dị, mana ọ nweghị ike igosi onye zitere, onye natara, ego ole, ma ọ bụ nkọwa memo nke e chebere echebe.

## Ihe A Na-ekwesịghị Ikerịta n'Ihu Ọha

Etinyela ihe ndị a na nkata ọha, mgbasa ozi mmekọrịta, ma ọ bụ ebe a na-edobe nsogbu:

- Mkpuru mgbake ma ọ bụ ahịrịokwu mgbake
- Igodo ego, igodo nzuzo, ma ọ bụ nkwado e-akpa ego
- Full Viewing Key
- Nseta ihuenyo na-egosi nguzozi, Adreesị zuru ezu, memo, koodu QR, ma ọ bụ nkọwa akaụntụ exchange
- Akwụkwọ njirimara onwe onye ma ọ bụ ndekọ mgbake akaụntụ

NJ Azụmahia bụ nke ọha na chain, mana ọ ka nwere ike ijikọ ajụjụ nkwado gị na njirimara gị. Ọ bụrụ na Nzuzo dị mkpa, kesaa ya naanị na ụzọ nkwado a tụkwasịrị obi.

## Ihe Ndị Otu Nkwado Chọrọ

Mgbe ị na-arịọ ndị nkwado e-akpa ego, exchange, ma ọ bụ ọrụ maka enyemaka, kesaa naanị ozi kacha nta bara uru:

- Aha e-akpa ego ma ọ bụ ọrụ
- Ụdị ngwa na sistemụ arụmọrụ
- Ma Azụmahia ahụ bụ nke e chebere echebe, Oha, ma ọ bụ n'etiti Adreesị akpa ego nke e chebere echebe na Oha
- NJ Azụmahia, ma ọ bụrụ na obi dị gị ụtọ ịkekọrịta ya
- Oge dị nso e zitere ya
- Ma e-akpa ego emekọrịtala kpamkpam
- Ọnọdụ e-akpa ego na-egosi ugbu a
- Ozi njehie kpọmkwem, wepụtala data nzuzo na ya
- Nseta ihuenyo zoro nguzozi, Adreesị, memo, na nkọwa akaụntụ

Otu nkwado achọghị Mkpuru mgbake gị, Igodo ego, igodo nzuzo, ma ọ bụ viewing key zuru ezu.

## Mmejọ A Na-emekarị

- **Iche na e-akpa ego ọ bụla depụtara ZEC nwere ike izipu ya na Nzuzo.** Ọtụtụ e-akpa ego nwere ọtụtụ mkpụrụ ego na-akwado naanị akụkụ Oha nke Zcash. Lelee pool e-akpa ego na-akwado tupu ị dabere na ya maka Nzuzo. Peeji [E-akpa ego](https://zechub.wiki/using-zcash/wallets) depụtara nke a maka nhọrọ ọ bụla.
- **Iwepụ ego gaa na Adreesị akpa ego Oha ma hapụ ego ahụ ebe ahụ.** Iwepụ ego ahụ n'onwe ya bụ nke ọha, mmegharị ego ọ bụla e mesịrị si na Adreesị ahụ na-anọkwa n'ihu ọha. Chebe ego ahụ ozugbo ọ rutere.
- **Iwere Nzuzo dịka ihe ị na-agbanye naanị otu ugboro.** Azụmahia ọ bụla bụ nhọrọ dị iche. Izipu nke e chebere echebe taa anaghị ewepụ ịkwụ ụgwọ Oha i mere n'izu gara aga.
- **Iji Adreesị akpa ego Oha ahụ ugboro ugboro maka ihe niile.** Ebe ọ bụ na a na-ahụ ọrụ Oha ruo mgbe ebighị ebi, otu Adreesị e jiri ugboro ugboro ji nwayọọ nwayọọ ejikọ ịkwụ ụgwọ ndị na-enweghị ihe mere ha ga-eji jikọta.
- **Izipu na ugwo ndabara ochie.** E-akpa ego ndị na-anabatabeghị ZIP 317 ka nwere ike iziga ugwo dị larịị ochie, nke nwere ike ime ka Azụmahia nọrọ na-echere n'enweghị nkwenye.
- **Izipu ọzọ tupu ngafe.** Azụmahia na-echere ka nwere ike ịkwado ruo mgbe ọ ga-agwụ. Lelee ọnọdụ ngafe tupu ịmepụta ịkwụ ụgwọ ọzọ.

## Ihe edeturu

Biko mara na ụzọ kacha nchebe isi jiri ZEC bụ iji Azụmahia nke e chebere echebe mgbe onye zitere, onye natara, e-akpa ego na ọrụ niile na-akwado ha. Ụfọdụ e-akpa ego na exchange na-akwado [Adreesị jikọtara ọnụ](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), nke nwere ike ijikọ ụdị nnata Zcash dị iche iche n'ime otu Adreesị.

## Ihe Ndị E Ji Eme Nnyocha

- [ZIP 203: Ngafe Azụmahia](https://zips.z.cash/zip-0203)
- [ZIP 317: Usoro Ugwo Nyefe Dabere n'Ogo](https://zips.z.cash/zip-0317)
- [Zcash ZIPs](https://zips.z.cash/)

## Peeji Ndị Metụtara Ya

- [E-akpa ego](/using-zcash/wallets) - ụdị e-akpa ego ndị na-akwado izipu nke e chebere echebe, na ndị na-akwado Oha naanị
- [Nkọwa ịkwụ ụgwọ](/zcash-tech/payment-disclosures) - otú onye zitere nwere ike isi gosi nkọwa ụfọdụ nke otu ịkwụ ụgwọ nke e chebere echebe
- [Pool ndị e chebere echebe](/using-zcash/shielded-pools) - Sapling na Orchard, pool ebe ego gị nke e chebere echebe bi
- [Memos](/using-zcash/memos) - ozi e zoro ezo nke nwere ike iso Azụmahia nke e chebere echebe
- [Adreesị Exchange Oha](/using-zcash/transparent-exchange-addresses) - Adreesị TEX na ihe mere exchange ji eji ha
- [Exchange Onye Nlekota](/using-zcash/custodial-exchanges) - ụdị exchange ndị na-akwado iwepụ ego nke e chebere echebe

## ZEC gaa na Ihe Ntụgharị ZAT
