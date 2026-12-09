<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Azụmahia

ZEC bụ akụ dijitalụ a na-ejikarị eme Kwụọ ụhwọ, nke na-enye atụmatụ Nzuzo (privacy) siri ike, na-eme ka o daba adaba maka Azụmahia (transaction) dị iche iche, dịka ịkwụ ndị enyi ụgwọ, ịzụta ihe, ma ọ bụ inye onyinye. Iji mee ka Nzuzo na nchekwa rute n'ọkwa kachasị elu, ọ dị mkpa ịghọta otú ụdị Azụmahia dị iche iche si arụ ọrụ n'ime Zcash.

## Na nkenke

- Zcash na-akwado ụdị Azụmahia abụọ: nke e chebere echebe (shielded), nke na-eme ka nkọwa ya bụrụ ihe nzuzo, na Oha (transparent), nke na-edekọ ha n'ihu ọha.
- Adreesị akpa ego (address) echebere echebe na-amalite na `u` ma ọ bụ `z`. Adreesị Oha na-amalite na `t` ma na-arụ ọrụ dịka Adreesị Bitcoin.
- Nhọrọ ahụ dịịrị gị n'ịkwụ ụgwọ ọ bụla. Nzuzo bụ nhọrọ Zcash na-enye gị, ọ bụghị ntọala onye ọzọ na-ekpebi maka gị.
- Ịwepụ ego na exchange bụ ebe ndị mmadụ na-atụfukarị Nzuzo. Ọ bụrụ na exchange ahụ na-akwado naanị iwepụ ego Oha, chebe ego ahụ n'onwe gị ozugbo ọ bịarutere.
- Ugwo (fee) na-agbaso [ZIP 317](https://zips.z.cash/zip-0317) ma na-abawanye ka Azụmahia na-ebuwanye ibu. Azụmahia nke e-akpa ego ka na-eziga ugwo ochie nwere ike igbu oge.
- Ọtụtụ Azụmahia Zcash nwere ogo ngafe n'okpuru [ZIP 203](https://zips.z.cash/zip-0203). Ọ bụrụ na Azụmahia agafe oge tupu e gwuputa ya, a pụghị ikwenye ya mgbe ogo ngafe ahụ gafere, ọ pụkwara ịdị mkpa iziga ya ọzọ.

## Ụdị Kwụọ ụhwọ anọ

Zcash payment ọ bụla so n'otu n'ime ụdị anọ. Ihe onye ọ bụla na-ele chain nwere ike ịhụ na-adabere n'ụdị ị zitere.

| Ụdị | Ụzọ | Ihe a na-ahụ na on-chain |
| --- | --- | --- |
| Nke e chebere echebe | Nke e chebere echebe gaa na nke e chebere echebe | Ọ dịghị ihe gbasara onye zitere, onye natara ma ọ bụ ego ole |
| Ichebe | Oha gaa na nke e chebere echebe | Onye zitere na ego ole |
| Iwepụ nchebe | Nke e chebere echebe gaa na Oha | Onye natara na ego ole |
| Oha | Oha gaa na Oha | Onye zitere, onye natara na ego ole |

A na-ahụ ego ole mgbe ọ bụla ego gafere n'etiti akụkụ Oha na nke e chebere echebe, n'ihi na netwọk ahụ ga-edekọ uru na-abanye ma ọ bụ na-apụ na pool e chebere echebe. Memo na-adị naanị na Kwụọ ụhwọ ruru Adreesị akpa ego e chebere echebe, a na-ezobekwa ha.

## Azụmahia Echebere Echebe

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash Explained: Zcash Shielded Transactions"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Azụmahia e chebere echebe na-ebufe ZEC n'etiti Adreesị akpa ego e chebere echebe. Adreesị akpa ego e chebere echebe na-amalite na `u` (nke jikọtara ọnụ) ma ọ bụ `z` (Sapling). Mgbe ị na-eziga Azụmahia e chebere echebe, gị na ndị gị na ha na-eme Azụmahia nwere ike ịnụ ụtọ ọkwa Nzuzo na-adịghị ekwe omume na netwọk Kwụọ ụhwọ nke na-eme ka ihe niile bụrụ Oha na ndabara.

Izipu Azụmahia e chebere echebe na-akacha dị mfe mgbe ị ji e-akpa ego na-akwado pool e chebere echebe ndị ị na-ezube iji. Tupu ịdabere na e-akpa ego maka Nzuzo, lelee ma ọ na-akwado izipu ego e chebere echebe, ịnata ego e chebere echebe, na pool ị na-ezube iji. Mgbe ị na-ewepụ ZEC na exchange, lelee ma exchange ahụ na-akwado iwepụ ego e chebere echebe ma ọ bụ Oha. Ọ bụrụ na ọ na-akwado naanị iwepụ ego Oha, tinye ego ahụ n'ime e-akpa ego nwere ike ichekwa ego ozugbo ọ bịarutere.

Iji Azụmahia e chebere echebe zipu ma nata ego bụ ụzọ kacha mma isi chekwaa Nzuzo ma belata ihe ize ndụ nke ikpughe data Kwụọ ụhwọ.

## Azụmahia Oha

Azụmahia Oha na-arụ ọrụ dịka Azụmahia Bitcoin. A na-ahụ nkọwa Azụmahia n'ihu ọha na blockchain, gụnyere Adreesị Oha na ego ole dị na ha. E kwesịrị izere Azụmahia Oha mgbe Nzuzo bụ ihe kacha mkpa.

Adreesị Oha ka bara uru n'ọnọdụ ụfọdụ, karịchaa mgbe exchange ma ọ bụ ọrụ anaghị akwado Adreesị akpa ego e chebere echebe. Ọ bụrụ na ịnata ZEC na Adreesị Oha, tụlee ichekwa ya tupu ịme Kwụọ ụhwọ ndị ọzọ.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Learn Zcash shielded wallets!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Ụzọ Dị Mfe Iji Were Ya n'Anya

Azụmahia Oha dị ka akwụkwọ ozi e dere n'akwụkwọ ozi-postcard. Onye na-ebuga akwụkwọ ozi na-ebuga ya, ma onye ọ bụla metụrụ ya aka n'ụzọ nwere ike ịgụ ozi ahụ, hụ onye zitere ya na onye natara ya.

Azụmahia e chebere echebe dị ka envelopu e mechiri emechi. Ụlọ ọrụ nzipu ozi ka na-akwado na akwụkwọ ozi n'ezie nke e tinyere stampụ kwesịrị ekwesị agafeela n'ime usoro ahụ, ọ dịghịkwa onye nwere ike imepụta nke adịgboroja ma ọ bụ zipu otu akwụkwọ ozi ahụ ugboro abụọ. Ihe dị n'ime envelopu ahụ na-adị naanị n'etiti onye zitere na onye natara.

Ihe dị mkpa bụ na Zcash na-enye gị ohere ikpebi nke ị ga-eziga, n'otu n'otu n'ime Kwụọ ụhwọ ọ bụla.

## Izipu Kwụọ ụhwọ Echebere Echebe

Ihuenyo ndị ahụ dị iche dabere na e-akpa ego, ma usoro ndị a bụ otu:

1. **Lelee na e-akpa ego gị emekọrịtala** ma dị ọhụrụ.
2. **Tapawa ma ọ bụ nyochaa Adreesị onye nnata.** Adreesị akpa ego jikọtara ọnụ ma ọ bụ nke e chebere echebe na-eme ka Kwụọ ụhwọ bụrụ ihe nzuzo. Adreesị Oha na-eme ka ọ bụrụ Kwụọ ụhwọ iwepụ nchebe.
3. **Tinye ego ole** na, ọ bụrụ na ịchọrọ, memo e zoro ezo.
4. **Lelee ugwo.** E-akpa ego na-ahọrọ ya maka gị.
5. **Ziga**, ma lelee ọnọdụ ya ruo mgbe e kwenyere Azụmahia ahụ.

Maka Kwụọ ụhwọ mbụ, ziga ego dị nta ma kwenye na ọ bịarutela tupu izipu ego ọzọ.

## Ugwo Zcash

Kwe ka e-akpa ego gị gbakọọ ugwo netwọk, ma lelee ya tupu izipu. A na-akwụ ugwo na ZEC: **1 ZEC = 100,000,000 zatoshis**. Ugwo n'ime dollar US na-adaberekwa n'ọnụego mgbanwe ZEC.

### Ihe mere ugwo Kwụọ ụhwọ abụọ ji nwee ike ịdị iche

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) na-agbakọ ugwo a na-emebu site n'iji **omume ezi uche dị na ya**, kama iji pasentị nke ego e zigara:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Omume ezi uche dị na ya na-atụ ihe ndị mejupụtara Azụmahia. Dịka ọmụmaatụ, Azụmahia nke Orchard naanị na-eji ọnụọgụ omume Orchard ya; Azụmahia nke Sapling naanị na-eji nke ka ukwuu n'etiti ọnụọgụ mmefu ya na nke nsonaazụ ya. A na-agbakọta onyinye sitere na pool dị iche iche ọnụ. A na-agbakọ akụkụ Oha dabere n'ogo ya. Lee ZIP 317 maka usoro mgbakọ zuru ezu, gụnyere Ironwood na Sprout ochie.

Ya mere, imefu ọtụtụ note nta ndị a natara ma ọ bụ iji ọtụtụ pool nwere ike ịba ọnụ karịa Kwụọ ụhwọ dị mfe nke otu uru ahụ. Ọnụọgụ ndị nnata naanị ezughị iji gbakọọ ugwo: ego mgbanwe na padding dịkwa mkpa.

Ihe atụ ndị a na-amalite site n'ọnụọgụ omume ezi uche dị na ya e gbakọlarị:

| Omume ezi uche dị na ya | N'ọ̀nụego zatoshis 5,000 maka omume ọ bụla | N'ọ̀nụego zatoshis 1,000 maka omume ọ bụla |
| --- | --- | --- |
| 2 | 10,000 zatoshis / 0.0001 ZEC | 2,000 zatoshis / 0.00002 ZEC |
| 3 | 15,000 zatoshis / 0.00015 ZEC | 3,000 zatoshis / 0.00003 ZEC |
| 10 | 50,000 zatoshis / 0.0005 ZEC | 10,000 zatoshis / 0.0001 ZEC |

### Ugwo mgbakwunye nke a ga-eji

**E lechara ya na 11 Nọvemba 2026:** ZIP 317 depụtara revision 2 na [ZIP 2009](https://zips.z.cash/zip-2009) dịka ihe a tụrụ aro. Tupu revision 2, ugwo mgbakwunye bụ zatoshis 5,000. Revision 2 na-akọwapụta zatoshis 1,000, nke na-eme ka opekempe bụrụ zatoshis 2,000 kama 10,000.

Atụmatụ ahụ na-akọwapụta ogo Mainnet **3,590,000**, nke a na-atụ anya na ọ ga-eru n'ihe dịka 19 Nọvemba 2026, na ogo Testnet **4,465,026**. Atụmatụ ụbọchị kalenda abụghị ihe na-akpalite ịrụ ọrụ ya. Maka e-akpa ego, ogo dị mkpa bụ block a na-atụ anya na a ga-egwuputa Azụmahia n'ime ya; nodes na-eji ogo block na-esote. Lelee nkọwa ndị e jikọtara na ntuziaka mwepụta e-akpa ego gị ọzọ ka mbugharị ahụ na-agbanwe.

Ejila aka amanye ugwo dị ala naanị n'ihi na atụmatụ ma ọ bụ mwepụta sọftụwia kwuru banyere ya. ZIP 2009 chọrọ ka nodes tinye amụma relay ọhụrụ tupu e-akpa ego amalite iji ugwo ahụ; nodes na-eji paramita ochie nwere ike ịjụ izipu Azụmahia nwere ugwo dị ala. Testnet na Mainnet nwekwara ogo mmalite dị iche iche.

### Ọ bụrụ na atụmatụ ugwo adịghị ka o ziri ezi

Lelee na e-akpa ego gị dị ọhụrụ ma mekọrịtala. Tụlee ugwo netwọk ya iche na ụgwọ iwepụ ego nke ọrụ izipu ahụ: ọnụego ọrụ ahụ nyere abụghị usoro ZIP 317. Maka Kwụọ ụhwọ na-echere, jiri [usoro idozi nsogbu ndị dị n'okpuru](#troubleshooting-stuck-transactions) tupu izipu ọzọ.

ZIP 317 bụ amụma e-akpa ego na node, ọ bụghị iwu consensus chọrọ ugwo a kpọmkwem. Ịkwụ ugwo a na-emebu na-eme ka o kwekọọ na relay nke ọma; ọ naghị ekwe nkwa oge nkwenye.

## Idozi Nsogbu Azụmahia Rapara

Azụmahia Zcash abụghị nke ikpeazụ naanị n'ihi na ọ pụtara na e-akpa ego gị. Ọ na-aghọ nke ikpeazụ maka iji ya eme ihe kwa ụbọchị mgbe e gwuputara ya n'ime block ma nata nkwenye zuru ezu dabere n'ọnọdụ gị. Exchange na ọrụ nwere ike ịchọ nkwenye karịa nke e-akpa ego na-egosi na ndabara.

Oge ngafe bụ **ogo block**, ọ bụghị ngụda oge a kapịrị ọnụ. Maka Kwụọ ụhwọ nkịtị nwere ogo ngafe na-abụghị efu, ogo ahụ bụ block ikpeazụ a pụrụ igwuputa ya n'ime. Dịka ọmụmaatụ, a pụrụ itinye Kwụọ ụhwọ ga-agafe n'ogo 3539 n'ime block 3539; block 3540 abịala n'oge. Ogo ngafe 0 pụtara na Kwụọ ụhwọ nkịtị enweghị oge ngafe. Lee [ZIP 203](https://zips.z.cash/zip-0203).

Oge ndabara abụghị oge ngafe zuru ụwa ọnụ. ZIP 203 kọwara blocks 40 ka Blossom gachara, ihe dịka nkeji 50 ma e were ogologo oge ebumnuche nke sekọnd 75. Kemgbe NU7 malitere ọrụ na 6 Nọvemba 2026 (block 3,543,405), ogologo oge ebumnuche bụ sekọnd 25, ZIP 218 na-atụkwa aro ka ndabara bụrụ blocks 120, nke ka bụ ihe dịka nkeji 50 ([ZIP 218](https://zips.z.cash/zip-0218)). Ntọala na mmejuputa e-akpa ego nwere ike ịdị iche, oge n'etiti blocks n'ezie na-adịkwa iche. Lelee ogo ngafe nke Azụmahia ahụ kpọmkwem kama ịgụ oge tupu iziga ọzọ.

Oge ngafe anaghị agbanwe Azụmahia e gwuputara mbụ ma ọ bụ mepụta Azụmahia nkwụghachi. Ọ bụrụ na nke mbụ ahụ agafeela tupu e gwuputa ya, ọ dịghị mgbe e mechara ya na on-chain. E-akpa ego gị nwere ike ịdị mkpa imekọrịta tupu o gosi na ego metụtara ya nwere ike imefu ọzọ.

Jiri osisi mkpebi a tupu iziga ọzọ:

1. **E-akpa ego gị na-egosi ID Azụmahia?**
   - Ọ bụrụ na ọ naghị egosi, o nwere ike ịbụ na e-akpa ego emepụtabeghị ma ọ bụ gbasaghị Azụmahia ahụ. Lelee ọnọdụ mmekọrịta, njikọ ịntanetị, ụdị e-akpa ego, na ozi njehie ọ bụla e-akpa ego gosiri.
   - Ọ bụrụ na ọ na-egosi, detuo ID Azụmahia ma gaa n'ihu.
2. **Ekwenyela Azụmahia ahụ n'ime block?**
   - Ọ bụrụ na e kwenyela ya, chere ọnụ ọgụgụ nkwenye e-akpa ego gị, exchange, onye ahịa, ma ọ bụ ọrụ chọrọ.
   - Ọ bụrụ na e kweghị ya, gaa n'ihu.
3. **Ogo ngafe Azụmahia a na-egwubeghị agafeela, ma ọ bụghị efu?**
   - Ọ bụrụ na o gafebeghị, ezighachila otu Kwụọ ụhwọ ahụ n'onwe gị ugbu a. A ka nwere ike ikwenye Azụmahia mbụ ahụ.
   - Ọ bụrụ na ọ gafela, kwe ka e-akpa ego mekọrịta ma nyochaa na e gwupụtaghị Azụmahia mbụ ahụ n'ogo ahụ ma ọ bụ tupu ya. Mgbe ahụ soro ntuziaka e-akpa ego maka imepụta nke ga-anọchi ya ma ọ bụrụ na ọ dị mkpa.
4. **Azụmahia ahụ ọ pụtara n'otu server ma ọ bụ explorer ma ọ bụghị na nke ọzọ?**
   - Were nke a dịka nsogbu ịhụ ya na netwọk, ọ bụghị proof na Azụmahia ahụ dara. Mempool nke nodes dị iche iche nwere ike ịdị iche.
   - Chere, mekọrịta e-akpa ego gị ọzọ, ma ọ bụ gbanwee gaa na server ọzọ tụkwasịrị obi ma ọ bụrụ na e-akpa ego gị na-akwado nke ahụ.
5. **Azụmahia ahụ apụla mgbe o pụtachara na e kwenyela ya?**
   - Ndozigharị chain dị mkpirikpi nwere ike iwepụ Azụmahia n'oge ụfọdụ na chain kacha mma.
   - Chere ka blocks ndị ọzọ pụta. Ọ bụrụ na Azụmahia ahụ alọghachite, nọgide na-eche nkwenye. Ọ bụrụ na ọ lọghachighị ma oge ngafe ya agafezie, mepụta Azụmahia ọhụrụ.
6. **E-akpa ego ọ na-arịọ gị ka iziga ọzọ?**
   - Soro naanị ntuziaka e-akpa ego dị ugbu a mgbe i lechara na Azụmahia gara aga agafeela, dara, ma ọ bụ na-abaghịzi uru.
   - Ọ bụrụ na ị maghị, jụọ ndị ọrụ nkwado tupu iziga ọzọ.

## Nke Na-echere, Nke Agafeela, Nke Adaala, na Nke Emegharịrị

- **Na-echere** pụtara na e mepụtala ma ọ bụ gbasaa Azụmahia ahụ, mana e gwupụtabeghị ya n'ime block.
- **Agafeela** pụtara na ogo ngafe Azụmahia agafeela. N'okpuru ZIP 203, a pụghị igwuputa Azụmahia nwere ogo ngafe mgbe ogo ahụ gafesịrị.
- **Adaala** pụtara na otu ma ọ bụ karịa nodes anaghị edobe Azụmahia ahụ ọzọ na mempool ha. Nke a nwere ike ime n'ihi oge ngafe, ugwo dị ala, amụma mempool, ihe na-eme mgbe a malitegharịrị, ma ọ bụ ọdịiche relay.
- **Emegharịrị** pụtara na block nwere Azụmahia ahụ na mbụ esoghịzi na chain kacha mma. A pụrụ igwuputa Azụmahia ahụ ọzọ ma emechaa, ma ọ bụ ọ nwere ike ịlaghachi n'ọnọdụ nchere ma ọ bụrụ na ọ ka dị irè.

## Mgbe E Kwesịghị Izipu Ọzọ

Ezighachila ozugbo naanị n'ihi na Azụmahia na-echere, dị nwayọ, ma ọ bụ na-adịghị ahụ ya na otu explorer. Izipu ọzọ ngwa ngwa nwere ike ịkpata mgbagwoju anya, dabere n'otú e-akpa ego si ewu Kwụọ ụhwọ ọhụrụ ahụ, o nwekwara ike ibute ihe ize ndụ nke ịkwụ ụgwọ ugboro abụọ.

Chere ma ọ bụ buru ụzọ rịọ enyemaka mgbe:

- Azụmahia ahụ nwere ID Azụmahia ma oge ngafe ya agafebeghị.
- Otu server na-egosi ya ma nke ọzọ egosighị.
- E gwupụtara ya nso nso a, ma nkwenye ya belatara mgbe e nwere ike ịbụ na e megharịrị chain.
- Ọrụ na-anata ego emechabeghị ịgụ nkwenye.
- E-akpa ego gị ka na-emekọrịta.

Ọ na-adịkarị mma iziga ọzọ naanị mgbe e-akpa ego gosipụtara nke ọma na Azụmahia agafeela ma ọ bụ daa, ma ọ bụ mgbe ndị ọrụ nkwado kwadoro na a pụghị ikwenye Azụmahia mbụ ahụ.

## Nnyocha Na-echekwa Nzuzo

Ị nwere ike ịlele ọnọdụ Azụmahia bụ́ isi n'emeghị ka a kpughee ozi karịa nke dị mkpa:

- Lelee ma e-akpa ego gị emekọrịtala kpamkpam.
- Lelee ma ngwa e-akpa ego dị ọhụrụ.
- Lelee ma Azụmahia ahụ nwere ID Azụmahia.
- Lelee ma Azụmahia ahụ enwetala nkwenye, na-echere, agafeela, ma ọ bụ dara.
- Lelee ogo block dị ugbu a ma jiri ya tụnyere ogo ngafe Azụmahia ma ọ bụrụ na e-akpa ego gị na-egosi ya.
- Maka Azụmahia Oha, block explorer nwere ike igosi Azụmahia ọha, Adreesị, ego ole na nkwenye.
- Maka Azụmahia e chebere echebe, block explorer nwere ike igosi na Azụmahia dị, ma ọ pụghị igosi onye zitere, onye natara, ego ole, ma ọ bụ memo e chebere echebe.

## Ihe A Na-ekwesịghị Ikesa N'ihu Ọha

E tinyela ihe ndị a na nkata ọha, soshal midịa, ma ọ bụ ebe a na-edebe nsogbu:

- Mkpuru mgbake ma ọ bụ ahịrịokwu mgbake
- Igodo ego, igodo nzuzo, ma ọ bụ ndabere e-akpa ego
- Full Viewing Key
- Nseta ihuenyo na-egosi ego dị na e-akpa ego, Adreesị zuru ezu, memo, koodu QR, ma ọ bụ nkọwa akaụntụ exchange
- Akwụkwọ njirimara onwe onye ma ọ bụ ndekọ mgbake akaụntụ

ID Azụmahia dị n'ihu ọha na chain, ma ọ ka nwere ike jikọta ajụjụ enyemaka gị na njirimara gị. Ọ bụrụ na Nzuzo dị gị mkpa, kesaa ya naanị na ọwa nkwado tụkwasịrị obi.

## Ozi Ndị Otu Nkwado Chọrọ

Mgbe ị na-arịọ enyemaka n'aka nkwado e-akpa ego, exchange, ma ọ bụ ọrụ, kesaa naanị ozi kacha nta bara uru:

- Aha e-akpa ego ma ọ bụ ọrụ
- Ụdị ngwa na sistemụ arụmọrụ
- Ma Azụmahia ahụ bụ nke e chebere echebe, Oha, ma ọ bụ nke dị n'etiti Adreesị e chebere echebe na Oha
- ID Azụmahia, ma ọ bụrụ na ọ dị gị mma ikesa ya
- Oge e zigara ya, n'ihe dịka
- Ma e-akpa ego emekọrịtala kpamkpam
- Ọnọdụ e-akpa ego na-egosi ugbu a
- Ozi njehie kpọmkwem, wepụ data nkeonwe
- Nseta ihuenyo e zoro ego dị na ya, Adreesị, memo na nkọwa akaụntụ

Ndị otu nkwado achọghị Mkpuru mgbake, Igodo ego, igodo nzuzo, ma ọ bụ Full Viewing Key gị.

## Mmejọ Ndị A Na-emekarị

- **Iche na e-akpa ego ọ bụla depụtara ZEC nwere ike izipu ya na nzuzo.** Ọtụtụ e-akpa ego nwere ọtụtụ mkpụrụ ego na-akwado naanị akụkụ Oha nke Zcash. Lelee pool e-akpa ego na-akwado tupu ịdabere na ya maka Nzuzo. Ibe [Wallets](https://zechub.wiki/using-zcash/wallets) depụtara nke a maka nhọrọ nke ọ bụla.
- **Iwepụ ego gaa na Adreesị Oha ma hapụ ego ahụ ebe ahụ.** Iwepụ ego ahụ n'onwe ya bụ ihe ọha, mmegharị ego ọ bụla sochirinụ site na Adreesị ahụ na-anọkwa n'ihu ọha. Chebe ego ahụ ozugbo ọ bịarutere.
- **Iwere Nzuzo dịka ihe a na-agbanye otu ugboro.** Azụmahia ọ bụla bụ nhọrọ dị iche. Izipu nke e chebere echebe taa anaghị ehichapụ Kwụọ ụhwọ Oha i mere n'izu gara aga.
- **Iji otu Adreesị Oha eme ihe niile ugboro ugboro.** Ebe ọ bụ na a na-ahụ ọrụ Oha ruo mgbe ebighị ebi, iji otu Adreesị ahụ eme ihe ugboro ugboro na-ejikọta Kwụọ ụhwọ ndị na-ekwesịghị ịdị na njikọ nwayọọ nwayọọ.
- **Izipu na ugwo ndabara ochie.** E-akpa ego ndị na-ejitabeghị ZIP 317 nwere ike ka na-eziga ugwo ochie a kapịrị ọnụ, nke nwere ike ime ka Azụmahia nọrọ n'enweghị nkwenye.
- **Izipu ọzọ tupu oge ngafe.** A ka nwere ike ikwenye Azụmahia na-echere ruo mgbe ọ ga-agafe. Lelee ọnọdụ ngafe tupu imepụta Kwụọ ụhwọ ọzọ.

## Ihe Ị Ga-ama

Biko mara na ụzọ kacha dị nchebe isi jiri ZEC bụ iji Azụmahia e chebere echebe mgbe ọ bụla onye zitere, onye natara, e-akpa ego na ọrụ niile na-akwado ha. Ụfọdụ e-akpa ego na exchange na-akwado [Adreesị akpa ego jikọtara ọnụ](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), nke nwere ike ijikọ ụdị nnata Zcash dị iche iche n'otu Adreesị.

## Akụrụngwa

- [ZIP 203: Oge Ngafe Azụmahia](https://zips.z.cash/zip-0203)
- [ZIP 317: Usoro Ugwo Nyefe Dabere na Ọnụọgụ](https://zips.z.cash/zip-0317)
- [Zcash ZIPs](https://zips.z.cash/)

## Ibe Ndị Njikọ

- [Wallets](/using-zcash/wallets) - ụdị e-akpa ego ndị na-akwado izipu ego e chebere echebe, na ndị na-akwado naanị Oha
- [Nkọwapụta Kwụọ ụhwọ](/zcash-tech/payment-disclosures) - otú onye zitere nwere ike isi gosipụta nkọwa ahọpụtara nke otu Kwụọ ụhwọ e chebere echebe
- [Pool Echebere Echebe](/using-zcash/shielded-pools) - Sapling na Orchard, pool ego gị e chebere echebe dị n'ime ha
- [Memo](/using-zcash/memos) - ozi ezoro ezo nke nwere ike iso Azụmahia e chebere echebe
- [Transparent Exchange Addresses](/using-zcash/transparent-exchange-addresses) - Adreesị TEX na ihe mere exchange ji eji ha
- [Exchange Ndị Nlekọta](/using-zcash/custodial-exchanges) - exchange ndị na-akwado iwepụ ego e chebere echebe

## Ihe Ntụgharị ZEC gaa na ZAT
