<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Peeji"/>
</a>


# Azụmahia

ZEC bụ akụ dijitalụ a na-ejikarị eme ihe maka ịkwụ ụgwọ, ma nwee atụmatụ Nzuzo siri ike nke na-eme ka o kwesị ekwesị maka Azụmahia dị iche iche, dị ka ịkwụ ndị enyi ụgwọ, ịzụta ihe, ma ọ bụ inye onyinye. Iji mee ka Nzuzo na nchekwa sie ike, ọ dị mkpa ịghọta otu ụdị Azụmahia dị iche iche si arụ ọrụ n'ime Zcash.

## TL;DR

- Zcash na-akwado ụdị Azụmahia abụọ: **nke e chebere echebe**, nke na-eme ka nkọwa ya bụrụ nke nzuzo, na **Oha**, nke na-edekọ ha n'ihu ọha.
- Adreesị akpa ego nke e chebere echebe na-amalite na `u` ma ọ bụ `z`. Adreesị akpa ego Oha na-amalite na `t` ma na-arụ ọrụ dịka Adreesị Bitcoin.
- Nhọrọ ahụ dịịrị gị n'oge ịkwụ ụgwọ ọ bụla. Nzuzo bụ nhọrọ Zcash na-enye gị, ọ bụghị ntọala onye ọzọ na-ekpebi maka gị.
- Ịdọrọ ego na exchange bụ ebe ndị mmadụ na-atụfukarị Nzuzo. Ọ bụrụ na exchange ahụ na-akwado naanị iwepụ ego Oha, chebe ego ahụ n'onwe gị ozugbo ọ bịarutere.
- Ugwo na-agbaso [ZIP 317](https://zips.z.cash/zip-0317) ma na-abawanye ka Azụmahia na-ebuwanye ibu. E-akpa ego ndị ka na-eziga ugwo ochie nke anaghị agbanwe nwere ike ime ka Azụmahia ha gbuo oge.
- Ọtụtụ Azụmahia Zcash nwere ịdị elu njedebe n'okpuru [ZIP 203](https://zips.z.cash/zip-0203). Ọ bụrụ na Azụmahia agwụ tupu e igwepụta ya, ọ gaghị enwe ike ịkwado ya mgbe ịdị elu njedebe ahụ gafere, ma ọ nwere ike ịdị mkpa iziga ya ọzọ.

## Ụdị Kwụọ ụhwọ Anọ

Zcash payment ọ bụla dabara n'otu n'ime ụdị anọ. Ihe onye ọ bụla na-ekiri chain nwere ike ịhụ dabere n'ụdị nke izigara ya.

| Ụdị | Ụzọ | Ihe a na-ahụ na on-chain |
| --- | --- | --- |
| Nke e chebere echebe | Nke e chebere echebe gaa na nke e chebere echebe | Ọ dịghị ihe gbasara onye zitere, onye natara, ma ọ bụ ego ole |
| Ichekwa | Oha gaa na nke e chebere echebe | Onye zitere na ego ole |
| Imeghe | Nke e chebere echebe gaa na Oha | Onye natara na ego ole |
| Oha | Oha gaa na Oha | Onye zitere, onye natara na ego ole |

A na-ahụ ego ole mgbe ọ bụla ego gafere n'etiti akụkụ Oha na nke e chebere echebe, n'ihi na netwọk ahụ ga-agụ uru na-abanye ma ọ bụ na-apụ na pool nke e chebere echebe. Memo na-adị naanị na Kwụọ ụhwọ ruru Adreesị akpa ego nke e chebere echebe, a na-ezobekwa ha.

## Azụmahia E Chebere Echebe

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="A kọwara Zcash: Azụmahia Zcash nke e chebere echebe"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Azụmahia nke e chebere echebe na-ebugharị ZEC n'etiti Adreesị akpa ego nke e chebere echebe. Adreesị akpa ego nke e chebere echebe na-amalite na `u` (jikọtara ọnụ) ma ọ bụ `z` (Sapling). Mgbe ị na-eziga Azụmahia nke e chebere echebe, gị na ndị gị na ha na-eme Azụmahia nwere ike idobe ụfọdụ Nzuzo nke na-agaghị ekwe omume n'ime netwọk ịkwụ ụgwọ ndị a na-ahụ ihe niile na ndabara.

Iji zipu Azụmahia nke e chebere echebe dị mfe ma ọ bụrụ na i jiri e-akpa ego na-akwado pool ndị e chebere echebe ị na-ezube iji. Tupu ịdabere na e-akpa ego maka Nzuzo, lelee ma ọ na-akwado izipu ego nke e chebere echebe, ịnata ego nke e chebere echebe, na pool ị na-ezube iji. Mgbe ị na-ewepụ ZEC na exchange, lelee ma exchange ahụ na-akwado iwepụ ego nke e chebere echebe ka ọ bụ nke Oha. Ọ bụrụ na ọ na-akwado naanị iwepụ ego Oha, bufee ego ahụ n'ime e-akpa ego na-akwado ichekwa ego ozugbo ọ bịarutere.

Iji Azụmahia nke e chebere echebe zipu ma nata ego bụ ụzọ kacha mma isi chekwaa Nzuzo ma belata ihe ize ndụ nke ikpughe data ịkwụ ụgwọ.

## Azụmahia Oha

Azụmahia Oha na-arụ ọrụ n'otu aka ahụ na Azụmahia Bitcoin. A na-ahụ nkọwa Azụmahia n'ihu ọha na blockchain, gụnyere Adreesị Oha na ego ole Oha. E kwesịrị izere Azụmahia Oha mgbe Nzuzo bụ ihe kacha mkpa.

Adreesị Oha ka bara uru n'ọnọdụ ụfọdụ, karịsịa mgbe exchange ma ọ bụ ọrụ anaghị akwado Adreesị akpa ego nke e chebere echebe. Ọ bụrụ na ịnata ZEC na Adreesị Oha, tụlee ichekwa ya tupu ịkwụ ụgwọ ọzọ.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Mụta gbasara e-akpa ego Zcash nke e chebere echebe!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Ụzọ Dị Mfe Iji Were Ya n'Anya

Azụmahia Oha dị ka kaadị ozi. Onye na-ebuga akwụkwọ ozi na-ebuga ya, ma onye ọ bụla metụrụ ya aka n'ụzọ ahụ nwere ike ịgụ ozi ahụ, hụ onye zitere ya ma hụ onye natara ya.

Azụmahia nke e chebere echebe dị ka envelopu e mechiri emechi. Ọrụ nzi ozi ka na-akwado na ezigbo akwụkwọ ozi nwere stampụ nzi ozi kwesịrị ekwesị gafere n'ime usoro ahụ, ọ dịghịkwa onye nwere ike imepụta nke adịgboroja ma ọ bụ zipu otu akwụkwọ ozi ugboro abụọ. Ihe dị n'ime envelopu ahụ na-adị n'etiti onye zitere na onye natara.

Ihe dị mkpa bụ na Zcash na-ahapụ gị ikpebi nke ị ga-eziga, n'otu n'otu n'oge ịkwụ ụgwọ ọ bụla.

## Izipu Kwụọ ụhwọ E Chebere Echebe

Ihuenyo ndị ahụ dịgasị iche site n'otu e-akpa ego gaa na nke ọzọ, mana usoro ndị ahụ bụ otu:

1. **Lelee na e-akpa ego gị emekọrịtala** ma dị ọhụrụ.
2. **Tapawa ma ọ bụ nyochaa Adreesị onye natara.** Adreesị jikọtara ọnụ ma ọ bụ nke e chebere echebe na-eme ka Kwụọ ụhwọ bụrụ nke nzuzo. Adreesị Oha na-eme ka ọ bụrụ Kwụọ ụhwọ imeghe.
3. **Tinye ego ole** na, ọ bụrụ na ịchọrọ, memo e zoro ezo.
4. **Nyochaa ugwo ahụ.** E-akpa ego na-ahọrọ ya maka gị.
5. **Zipu**, wee lelee ọnọdụ ya ruo mgbe a kwadoro Azụmahia ahụ.

Maka Kwụọ ụhwọ mbụ gị, zipu obere ego ma kwenye na ọ rutere tupu izipu karịa.

## Ugwo Zcash

Mee ka e-akpa ego gị gbakọọ ugwo netwọk ahụ, ma nyochaa ya tupu izipu. A na-akwụ ugwo na ZEC: **1 ZEC = 100,000,000 zatoshi**. Ugwo e kwuru na dollar US na-adaberekwa na ọnụego exchange ZEC.

### Ihe mere ugwo Kwụọ ụhwọ abụọ ji dị iche

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) na-agbakọ ugwo a na-ejikarị eme ihe site na **omume ezi uche dị na ya**, kama iji pasentị nke ego ezitere:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Omume ezi uche dị na ya na-atụ akụkụ ndị mejupụtara Azụmahia. Dịka ọmụmaatụ, Azụmahia Orchard naanị na-eji ọnụ ọgụgụ omume Orchard ya; Azụmahia Sapling naanị na-eji nke ka ukwuu n'etiti ọnụ ọgụgụ mmefu ya na nke mmepụta ya. A na-agbakwunye onyinye sitere na pool dị iche iche. A na-agbakọ akụkụ Oha dabere n'ogo. Lee ZIP 317 maka usoro mgbakọ zuru ezu, gụnyere Ironwood na Sprout ochie.

Ya mere, imefu ọtụtụ note nta ndị a natara ma ọ bụ iji pool dị iche iche nwere ike ịkpatara ugwo karịa Kwụọ ụhwọ dị mfe nke otu uru ahụ. Ọnụ ọgụgụ ndị natara naanị ezughị iji gbakọọ ugwo: ego fọdụrụ na mgbakwunye padding dịkwa mkpa.

Ihe atụ ndị a na-amalite site na ọnụ ọgụgụ omume ezi uche dị na ya e gbakọtalarị:

| Omume ezi uche dị na ya | Na 5,000 zatoshi kwa omume | Na 1,000 zatoshi kwa omume |
| --- | --- | --- |
| 2 | 10,000 zatoshi / 0.0001 ZEC | 2,000 zatoshi / 0.00002 ZEC |
| 3 | 15,000 zatoshi / 0.00015 ZEC | 3,000 zatoshi / 0.00003 ZEC |
| 10 | 50,000 zatoshi / 0.0005 ZEC | 10,000 zatoshi / 0.0001 ZEC |

### Ugwo mgbakwunye nke metụtara

**E nyochara na 11 Nọvemba 2026:** ZIP 317 depụtara revision 2 na [ZIP 2009](https://zips.z.cash/zip-2009) dị ka atụmatụ. Tupu revision 2, ugwo mgbakwunye bụ 5,000 zatoshi. Revision 2 kwuru 1,000, nke na-enye opekempe 2,000 zatoshi kama 10,000.

Atụmatụ ahụ kwuru Mainnet ịdị elu **3,590,000**, nke a na-atụ anya ya gburugburu 19 Nọvemba 2026, na Testnet ịdị elu **4,465,026**. Atụmatụ ụbọchị kalenda abụghị ọnọdụ mmeghe. Maka e-akpa ego, ịdị elu dị mkpa bụ block a na-atụ anya igwepụta Azụmahia n'ime ya; node na-eji ịdị elu block na-esote. Lelee nkọwa ndị e jikọtara na ntuziaka ntọhapụ nke e-akpa ego gị ọzọ ka mbugharị na-agbanwe.

Ejila aka manye ugwo dị ala naanị n'ihi na atụmatụ ma ọ bụ mwepụta sọftụwia kwuru ya. ZIP 2009 chọrọ ka node bupu iwu relay ọhụrụ tupu e-akpa ego anabata ugwo ahụ; node ndị ka na-eji paramita ochie nwere ike ịjụ izipu Azụmahia nwere ugwo dị ala. Testnet na Mainnet nwekwara ịdị elu mmeghe dị iche iche.

### Ọ bụrụ na atụmatụ ahụ eyighị ka ọ ziri ezi

Lelee na e-akpa ego gị dị ọhụrụ ma mekọrịtala. Tụnyere ugwo netwọk ya na ụgwọ iwepụ ego nke ọrụ izipu iche iche: ọnụahịa ọrụ abụghị usoro mgbakọ ZIP 317. Maka Kwụọ ụhwọ na-echere, jiri [usoro nchọpụta nsogbu dị n'okpuru](#troubleshooting-stuck-transactions) tupu izipu ọzọ.

ZIP 317 bụ iwu e-akpa ego na node, ọ bụghị iwu consensus na-achọ ugwo a kpọmkwem. Ịkwụ ugwo a na-ejikarị eme ihe na-eme ka relay dakọtara nke ọma; ọ naghị ekwe nkwa oge nkwenye.

## Ịchọpụta Nsogbu Azụmahia Kpọchiri

Azụmahia Zcash abụghị nke ikpeazụ naanị n'ihi na ọ pụtara na e-akpa ego gị. Ọ na-abụ nke ikpeazụ maka iji ya eme ihe kwa ụbọchị mgbe e igwepụtara ya n'ime block ma nata nkwenye zuru ezu maka ọnọdụ gị. Exchange na ọrụ nwere ike ịchọ nkwenye karịa nke e-akpa ego na-egosi na ndabara.

Njedebe bụ **ịdị elu block**, ọ bụghị ngụda oge a kapịrị ọnụ. Maka Kwụọ ụhwọ nkịtị nwere ịdị elu njedebe na-abụghị efu, ịdị elu ahụ bụ block ikpeazụ e nwere ike igwepụta ya n'ime. Dịka ọmụmaatụ, enwere ike itinye Kwụọ ụhwọ na-agwụ na ịdị elu 3539 n'ime block 3539; block 3540 agafeela oge. Ịdị elu njedebe 0 pụtara na Kwụọ ụhwọ nkịtị enweghị njedebe. Lee [ZIP 203](https://zips.z.cash/zip-0203).

Oge ndabara abụghị oge njedebe zuru ụwa ọnụ. ZIP 203 kwuru block 40 mgbe Blossom gasịrị, ihe dị ka nkeji 50 ma ọ bụrụ na e nwere sekọnd 75 n'etiti oge echere block ọ bụla. Ebe ọ bụ na NU7 malitere ọrụ na 6 Nọvemba 2026 (block 3,543,405), oge echere block ọ bụla bụ sekọnd 25, ZIP 218 na-atụkwa aro ndabara nke block 120, nke ka bụ ihe dị ka nkeji 50 ([ZIP 218](https://zips.z.cash/zip-0218)). Ntọala na mmejuputa e-akpa ego nwere ike ịdị iche, oge dị n'etiti block n'ezie na-agbanwekwa. Lelee ịdị elu njedebe nke Azụmahia ahụ kpọmkwem kama iji oge tụọ mgbe a ga-eziga ọzọ.

Njedebe anaghị kagbuo Kwụọ ụhwọ e igwepụtaralarị ma ọ bụ mepụta Azụmahia nkwụghachi. Ọ bụrụ na nke mbụ agwụla tupu e igwepụta ya, akwụghị ya na on-chain. E-akpa ego gị nwere ike ịchọ imekọrịta tupu o gosi na ego metụtara ya nwere ike imefu ọzọ.

Jiri usoro mkpebi a tupu izipu ọzọ:

1. **E-akpa ego gị ọ na-egosi ID Azụmahia?**
   - Ọ bụrụ na mba, o nwere ike ịbụ na e-akpa ego ahụ emepụtabeghị ma ọ bụ gbasaa Azụmahia ahụ. Lelee ọnọdụ mmekọrịta, njikọ ịntanetị, ụdị e-akpa ego, na ozi njehie ọ bụla sitere na e-akpa ego.
   - Ọ bụrụ na ee, detuo ID Azụmahia ahụ ma gaa n'ihu.
2. **A kwadoro Azụmahia ahụ n'ime block?**
   - Ọ bụrụ na ee, chere ọnụ ọgụgụ nkwenye e-akpa ego, exchange, onye ahịa, ma ọ bụ ọrụ gị chọrọ.
   - Ọ bụrụ na mba, gaa n'ihu.
3. **Azụmahia ahụ a na-egwebeghị agafeela ịdị elu njedebe ya na-abụghị efu?**
   - Ọ bụrụ na mba, ezipụla otu Kwụọ ụhwọ ahụ ọzọ n'onwe gị ugbu a. A ka nwere ike ịkwado Azụmahia mbụ ahụ.
   - Ọ bụrụ na ee, hapụ e-akpa ego ka o mekọrịta ma chọpụta na e igwepụtaghị nke mbụ n'oge ịdị elu ahụ ma ọ bụ tupu ya. Mgbe ahụ soro ntuziaka e-akpa ego maka ịmepụta nke nnọchi ma ọ bụrụ na ọ dị mkpa.
4. **Azụmahia ahụ ọ na-apụta na otu sava ma ọ bụ explorer mana ọ naghị apụta na nke ọzọ?**
   - Were nke a dịka nsogbu ọhụhụ netwọk, ọ bụghị ihe akaebe na Azụmahia ahụ dara. Node dị iche iche nwere ike inwe echiche mempool dị iche.
   - Chere, mekọrịta e-akpa ego gị ọzọ, ma ọ bụ gbanwee gaa sava ọzọ ị tụkwasịrị obi ma ọ bụrụ na e-akpa ego gị na-akwado ya.
5. **Azụmahia ahụ ọ kwụsịrị ịpụta mgbe o pụtasịrị na a kwadoro ya?**
   - Ndozi chain dị mkpirikpi nwere ike iwepụ Azụmahia n'agbụ kacha mma nwa oge.
   - Chere block ndị ọzọ. Ọ bụrụ na Azụmahia ahụ alọghachite, gaa n'ihu na-eche nkwenye. Ọ bụrụ na ọ lọtaghị ma mechaa kụọ njedebe, mepụta Azụmahia ọhụrụ.
6. **E-akpa ego ahụ ọ na-arịọ gị ka izipu ọzọ?**
   - Soro ntuziaka dị ugbu a nke e-akpa ego naanị mgbe i nyochachara na Azụmahia gara aga agwụla, dara, ma ọ bụ na ọ dịkwaghị irè.
   - Ọ bụrụ na ị maghị, jụọ ndị na-akwado ọrụ ahụ tupu izipu ọzọ.

## Nke Na-echere, Nke Gwụchara, Nke A Tụfuru, na Nke E Ndozigharịrị

- **Nke na-echere** pụtara na e mepụtala ma ọ bụ gbasaa Azụmahia ahụ, mana e nwebeghị igwepụta ya n'ime block.
- **Nke gwụchara** pụtara na ịdị elu njedebe Azụmahia ahụ agafeela. N'okpuru ZIP 203, enweghị ike igwepụta Azụmahia nwere ịdị elu njedebe mgbe ịdị elu ahụ gafere.
- **Nke a tụfuru** pụtara na otu node ma ọ bụ karịa anaghịzi edobe Azụmahia ahụ na mempool ha. Nke a nwere ike ime n'ihi njedebe, ugwo dị ala, iwu mempool, omume ịmalitegharị, ma ọ bụ ọdịiche relay.
- **Nke e ndozigharịrị** pụtara na block nke nwere Azụmahia ahụ na mbụ abụghịzi akụkụ nke chain kacha mma. Enwere ike igwepụta Azụmahia ahụ ọzọ ma emechaa, ma ọ bụ ọ nwere ike ịlaghachi n'ọnọdụ ichere ma ọ bụrụ na ọ ka dị irè.

## Mgbe A Na-ekwesịghị Izipu Ọzọ

Ezipụla ọzọ ozugbo naanị n'ihi na Azụmahia na-echere, na-egbu oge, ma ọ bụ na ọ naghị apụta na otu explorer. Izipu ọzọ n'oge na-adịghị anya nwere ike ibute mgbagwoju anya, dabere n'otú e-akpa ego si mepụta Kwụọ ụhwọ ọhụrụ, o nwekwara ike ime ka ị kwụọ ụgwọ ugboro abụọ n'ihe ize ndụ.

Chere ma ọ bụ buru ụzọ nweta enyemaka mgbe:

- Azụmahia ahụ nwere ID Azụmahia ma agwụbeghị.
- Otu sava na-egosi ya ebe nke ọzọ anaghị egosi ya.
- E igwepụtara ya n'oge na-adịbeghị anya mana nkwenye ya belatara mgbe enwere ike inwe ndozigharị.
- Ọrụ na-anata ego ahụ agụchabeghị nkwenye.
- E-akpa ego gị ka na-eme mmekọrịta.

Ọ na-adịkarị nchebe karịa izipu ọzọ naanị mgbe e-akpa ego gosipụtara n'ụzọ doro anya na Azụmahia ahụ agwụla ma ọ bụ dara, ma ọ bụ mgbe ndị na-akwado ọrụ ahụ kwadoro na nke mbụ agaghị enwe ike ịkwado ya.

## Nnyocha Na-echekwa Nzuzo

Ị nwere ike ịlele ọnọdụ Azụmahia bụ isi n'emeghị ka a kpughee ozi karịa nke dị mkpa:

- Lelee ma e-akpa ego gị emekọrịtala nke ọma.
- Lelee ma ngwa e-akpa ego ahụ dị ọhụrụ.
- Lelee ma Azụmahia ahụ nwere ID Azụmahia.
- Lelee ma akwadoro Azụmahia ahụ, ọ na-echere, agwụla, ka ọ dara.
- Lelee ịdị elu block ugbu a ma tụnyere ya na ịdị elu njedebe Azụmahia ahụ ma ọ bụrụ na e-akpa ego gị na-egosi ya.
- Maka Azụmahia Oha, block explorer nwere ike igosi Azụmahia ọha, Adreesị, ego ole na nkwenye.
- Maka Azụmahia nke e chebere echebe, block explorer nwere ike igosi na Azụmahia dị, mana ọ pụghị igosi nkọwa onye zitere, onye natara, ego ole, ma ọ bụ memo nke e chebere echebe.

## Ihe A Na-ekwesịghị Ịkekọrịta N'ihu Ọha

Ebipụtala ihe ndị a na nkata ọha, mgbasa ozi mmekọrịta, ma ọ bụ ebe a na-edebe nsogbu:

- Mkpụrụ mgbake ma ọ bụ ahịrịokwu mgbake
- Igodo ego, igodo nzuzo, ma ọ bụ ndabere e-akpa ego
- Full Viewing Key
- Nseta ihuenyo na-egosi ego fọdụrụ, Adreesị zuru ezu, memo, koodu QR, ma ọ bụ nkọwa akaụntụ exchange
- Akwụkwọ njirimara onwe onye ma ọ bụ ndekọ mgbake akaụntụ

ID Azụmahia bụ nke ọha na chain, mana ọ ka nwere ike jikọta ajụjụ nkwado gị na njirimara gị. Ọ bụrụ na Nzuzo dị mkpa, kesaa ya naanị na ọwa nkwado ị tụkwasịrị obi.

## Ihe Ndị Otu Nkwado Chọrọ

Mgbe ị na-arịọ ndị na-akwado e-akpa ego, exchange, ma ọ bụ ọrụ maka enyemaka, kesaa naanị obere ozi dị mkpa:

- Aha e-akpa ego ma ọ bụ ọrụ
- Ụdị ngwa na sistemụ arụmọrụ
- Ma Azụmahia ahụ ọ bụ nke e chebere echebe, nke Oha, ma ọ bụ n'etiti Adreesị akpa ego nke e chebere echebe na nke Oha
- ID Azụmahia, ma ọ bụrụ na ị dị njikere ịkekọrịta ya
- Oge e zigara ya n'ihe dị ka ya
- Ma e-akpa ego ahụ emekọrịtala nke ọma
- Ọnọdụ e-akpa ego na-egosi ugbu a
- Ozi njehie ahụ kpọmkwem, ewepụla data nzuzo
- Nseta ihuenyo zoro ego fọdụrụ, Adreesị, memo na nkọwa akaụntụ

Otu nkwado achọghị Mkpụrụ mgbake, Igodo ego, igodo nzuzo, ma ọ bụ viewing key zuru ezu gị.

## Mmejọ Ndị A Na-emekarị

- **Iche na e-akpa ego ọ bụla depụtara ZEC nwere ike izipu ya na Nzuzo.** Ọtụtụ e-akpa ego na-akwado ọtụtụ coin na-akwado naanị akụkụ Oha nke Zcash. Lelee pool e-akpa ego ahụ na-akwado tupu ịdabere na ya maka Nzuzo. Peeji [E-akpa ego](https://zechub.wiki/using-zcash/wallets) depụtara ozi a maka nhọrọ ọ bụla.
- **Iwepụ ego gaa na Adreesị Oha ma hapụ ego ahụ ebe ahụ.** Iwepụ ego ahụ n'onwe ya bụ nke ọha, mmegharị ọ bụla e mesịrị site na Adreesị ahụ na-adịkwa nke ọha. Chebe ego ahụ ozugbo ọ bịarutere.
- **Iwere Nzuzo dịka ihe ịgbanye otu ugboro.** Azụmahia ọ bụla bụ nhọrọ dị iche. Izipu nke e chebere echebe taa anaghị emezi Kwụọ ụhwọ Oha ị mere n'izu gara aga.
- **Iji otu Adreesị Oha eme ihe maka ihe niile.** N'ihi na a na-ahụ ọrụ Oha ruo mgbe ebighị ebi, iji otu Adreesị ahụ ugboro ugboro na-eji nwayọọ jikọta Kwụọ ụhwọ ndị na-enweghị ihe mere ha ga-eji jikọta.
- **Izipu na ugwo ndabara ochie.** E-akpa ego ndị na-anabatabeghị ZIP 317 ka nwere ike izipu ugwo ochie nke anaghị agbanwe, nke nwere ike ime ka Azụmahia nọrọ n'ọnọdụ enweghị nkwenye.
- **Izipu ọzọ tupu njedebe.** A ka nwere ike ịkwado Azụmahia na-echere ruo mgbe ọ ga-agwụ. Lelee ọnọdụ njedebe tupu ịmepụta Kwụọ ụhwọ ọzọ.

## Mara

Biko mara na ụzọ kacha nchebe isi jiri ZEC bụ iji Azụmahia nke e chebere echebe mgbe ọ bụla onye zitere, onye natara, e-akpa ego na ọrụ niile na-akwado ha. Ụfọdụ e-akpa ego na exchange na-akwado [Adreesị jikọtara ọnụ](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), nke nwere ike ijikọta ụdị nnata Zcash dị iche iche n'otu Adreesị.

## Ihe Ndị Bara Uru

- [ZIP 203: Njedebe Azụmahia](https://zips.z.cash/zip-0203)
- [ZIP 317: Usoro Ugwo Mbufe Dabere na Ogo](https://zips.z.cash/zip-0317)
- [Zcash ZIP](https://zips.z.cash/)

## Peeji Ndị Metụtara

- [E-akpa ego](/using-zcash/wallets) - e-akpa ego ndị na-akwado izipu ego nke e chebere echebe, na ndị na-akwado naanị Oha
- [Ngosipụta Kwụọ ụhwọ](/zcash-tech/payment-disclosures) - otu onye zitere nwere ike isi gosi nkọwa ahọpụtara nke otu Kwụọ ụhwọ nke e chebere echebe
- [Pool Ndị E Chebere Echebe](/using-zcash/shielded-pools) - Sapling na Orchard, pool ego gị nke e chebere echebe bi na ya
- [Memo](/using-zcash/memos) - ozi e zoro ezo nwere ike iso Azụmahia nke e chebere echebe
- [Adreesị Exchange Oha](/using-zcash/transparent-exchange-addresses) - Adreesị TEX na ihe mere exchange ji eji ha
- [Exchange Ndị Onye Nlekọta](/using-zcash/custodial-exchanges) - exchange ndị na-akwado iwepụ ego nke e chebere echebe

## ZEC gaa na Ntụgharị ZAT
