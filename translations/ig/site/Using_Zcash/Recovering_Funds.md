# Zcash Naghachi Ego dị na E-akpa ego

> **NU7 malitere ịrụ ọrụ na Mainnet na November 6, 2026 (UTC), na block 3,543,405.** Ọ naghị ekwe ka e jiri transaction nke ụdị 4 ([ZIP 2003](https://zips.z.cash/zip-2003)) mee ihe, a pụkwara iji ego Sprout naanị na transaction nke ụdị 4, ya mere ụzọ ịkwaga ego si na pool Sprout ochie apụtaghịzi.
>
> **Sprout ajụla oyi ugbu a.** Ngwá ọrụ dị adị enweghịzi ike ịkwaga ego Sprout n'ime Sapling, Adreesị akpa ego Oha, ma ọ bụ ebe ọzọ. ZIP 2003 anaghị ere ego Sprout ọkụ, ọ na-ahapụkwa ohere maka ụzọ mgbake n'ọdịnihu, mana e nwebeghị nke a na-eme atụmatụ ugbu a. Ọ bụrụ na i nwere igodo Sprout, debe ha n'ebe nchekwa.

Ụzọ mgbake ga-arụ ọrụ dabere n'ihe ka dị n'aka gị na ebe ego dị. Mkpụrụ mgbake, Igodo ego, viewing key, na faịlụ e-akpa ego abụghị otu ihe a pụrụ iji dochie ibe ha. Mkpụrụ mgbake nwere ike iwepụta igodo e-akpa ego maka ọtụtụ e-akpa ego, mana ọ naghị edochi igodo ochie ma ọ bụ faịlụ e-akpa ego niile. Viewing key nwere ike igosi ọrụ nke nke e chebere echebe mana ọ pụghị inye ikike imefu ego.

## Nchekwa na ibu ọrụ

Ọ dị ezigbo mkpa ka ndị ọrụ ghọta ihe ize ndụ dị n'iji igodo nzuzo eme ihe, ma debe igodo ndị a ka ndị na-enweghị ikike ghara ịnweta ha. Nchekwa ego dabere n'ibu ọrụ onye ọrụ ichekwa Igodo ego ya. Mgbake dabere n'inwe ikike imefu ego ziri ezi na ụzọ a ka na-akwado maka pool ahụ ji ego ahụ. Debe ihe mgbake gị na nzuzo, ekekọrịtala Mkpuru mgbake, Igodo ego, ma ọ bụ faịlụ e-akpa ego gị na onye ọ bụla ị na-atụkwasịghị obi.

## Malite n'ihe dị n'aka gị

> **Tupu ịmalite:** buru ụzọ chọpụta **ihe ị na-agbake na ihe mgbake ka dị n'aka gị**. Mkpụrụ mgbake e-akpa ego dị ugbu a ma ọ bụ Igodo ego na-abụghị Sprout nke a na-akwado nwere ike ịchọ naanị iweghachi ya dịka ọ na-adị. Ihe ochie — dịka Mkpuru mgbake Zecwallet Lite, `wallet.dat` ochie, ma ọ bụ Igodo ego Sapling ma ọ bụ Sprout dị iche — nwere ike ịchọ ụzọ mgbake pụrụ iche.
>
> Ọ bụrụ na i chere na ego ahụ dị na **Sprout**, gosi na ikike imefu ego ka dị n'aka gị tupu i etinye oge n'ịgbake ya. Adreesị akpa ego `zc...` ma ọ bụ ihe nlele naanị ezughị iji kwaga ego ahụ.
>
> **YWallet anaghịzi akwado Zcash kemgbe Ironwood.** Jiri **Zkool** maka iweghachi ego nkịtị na-abụghị Sprout site na Mkpuru mgbake na igodo a na-akwado. Jiri **Argos** maka mgbake Zecwallet Lite, faịlụ e-akpa ego ochie, na Igodo ego Sapling/Sprout dị iche. Maka Sprout, Argos bụ ụzọ mbụ a ga-anwale; akwụkwọ nduzi zuru ezu na-akọwa ụzọ ọzọ e si eji sidecar ochie.
>
> Jiri tebụl dị n'okpuru dabere na **ihe dị gị n'aka n'ezie**, ọ bụghị ngwa mgbake ị chetara na ị jirila.

| Ihe dị gị n'aka | Malite ebe a |
| --- | --- |
| Mkpụrụ mgbake ma ọ bụ **Igodo ego na-abụghị Sprout** nke e-akpa ego dị ugbu a ma ọ bụ nke a ka na-elekọta nso nso a, tinyere ihe YWallet Zcash ochie | [Zkool](#fund-recovery-with-zkool) |
| **Viewing key naanị** | Zkool nwere ike ibubata viewing key ndị a na-akwado maka ịgụ naanị, mana viewing key enweghị ike inye ikike imefu ego mgbake. Chọta Mkpụrụ mgbake ma ọ bụ Igodo ego kwekọrọ. |
| Mkpụrụ Zecwallet Lite nwere okwu 24 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite ma ọ bụ zcashd `wallet.dat`, ma ọ bụ Igodo ego Sapling / Sprout dị iche | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Dịka na September 18, 2026, v1.3.0 bụ nke dị ugbu a ma akwadoro; jiri v1.2.0 ma ọ bụ nke ọhụrụ maka mgbake `wallet.dat` na Sprout. |
| Ihe Sprout nke Argos enweghị ike ijikwa, ma ọ bụ mgbake ịchọrọ ka akụkụ ochie dị n'okpuru njikwa gị | Jiri ụzọ sidecar ochie dị n'ime [akwụkwọ nduzi zuru ezu](/research/zec-pool-migration/view). |
| Enweghị Mkpụrụ mgbake ma ọ bụ Igodo ego na-arụ ọrụ, mana ị nwere ngwaọrụ akpọchiri akpọchi, paswọọdụ echefuru, ma ọ bụ diski dara ada | [Mgbake ọkachamara](#professional-recovery-when-you-do-not-have-the-seed). Ezitela Mkpụrụ mgbake ma ọ bụ Igodo ego na-arụ ọrụ nye onye kpọtụrụ gị n'enweghị arịrịọ gị. |

## Ego ochie nke e chebere echebe: Sprout, Sapling na Orchard

Ọ pụrụ ịdị mkpa ịkwaga ZEC ochie nke e chebere echebe dịka akụkụ nke mgbake. Ụzọ a ga-eso dabere na pool nke e chebere echebe ji ego ahụ ugbu a.

### Kedu ụzọ maka pool nke ọ bụla

| Ego gị dị na | Ụzọ ịkwaga | Ihe ị ga-eme |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Ọ bụrụ na ị nwere `wallet.dat` ma ọ bụ Igodo ego Sprout dị iche, buru ụzọ nwaa ụzọ mgbake Argos dị ugbu a. Ọ bụrụ na Argos adabaghị, jiri ụzọ sidecar ochie dị n'akwụkwọ nduzi zuru ezu. Sprout ga-ebu ụzọ banye na Sapling, ma emesịa kwaga na Ironwood. Kemgbe NU7 malitere ịrụ ọrụ (block 3,543,405), enweghị ike ịkwaga ego Sprout na Mainnet; lee ihe e kwuru n'elu. |
| **Sapling** | **Sapling → Ironwood** | Achọghị gburugburu mgbake Sprout. Jiri e-akpa ego dị ugbu a nke nwere ike iweghachi ma ọ bụ imefu ego n'ime akaụntụ Sapling gị kpọmkwem ma wuo transaction Ironwood. Nkwado Ironwood naanị egosighị na a na-akwado mgbake Sapling ochie. |
| **Orchard** | **Orchard → Ironwood** | Orchard bụ naanị maka ịpụ na ya. Jiri usoro e-akpa ego dị ugbu a nke dakọtara iji kwaga ego site na Orchard gaa na Ironwood. Lee [Ego a gbakere na pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Usoro mkpebi ajụjụ ise

1. **Ọ bụ Sprout?** Mkpụrụ mgbake naanị na-egosi ụzọ mgbake nke oge Sapling/Orchard gasịrị, ọ bụghị Sprout. Adreesị `zc...`, ma ọ bụ e-akpa ego eweghachiri nke na-egosi nguzozi Sprout, na-egosi Sprout.
2. **Kedu ihe mgbake dị gị n'aka?** Chọọ `wallet.dat`, kọmputa ochie ma ọ bụ datadir, nkwado ndabere `z_exportwallet`, ma ọ bụ Igodo ego Sprout e bupụtara. Adreesị `zc...` naanị ezughị.
3. **Argos ka ọ bụ sidecar ochie?** Ọ bụrụ na ị nwere `wallet.dat` ma ọ bụ Igodo ego Sprout dị iche ma ịchọrọ naanị iwepụta ego ahụ, buru ụzọ nwaa [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Jiri ụzọ sidecar ochie dị n'akwụkwọ nduzi zuru ezu ma ọ bụrụ na Argos enweghị ike ijikwa ihe ndị ahụ ma ọ bụ ọ bụrụ na ịchọrọ ka usoro mgbake dum dị n'okpuru njikwa gị.
4. **Ị nweela datadir zcashd nke emekọrịtala ma a na-edebe block niile na ya?** Nke a dị mkpa naanị maka ụzọ sidecar ochie. Detuo data node dị adị naanị mgbe emechiri ya nke ọma; ma ọ bụghị ya, akwụkwọ nduzi na-akọwa nhọrọ snapshot/ibido site na ọkọ.
5. **Ebee ka ego ahụ ga-aga?** **Ironwood.** Sprout na-agafe na Sapling na mbụ n'ihi na e nweghị otu transaction kpọmkwem nke Sprout-gaa-na-Ironwood. Akwụsịla na Sapling.

### Akwụkwọ Nduzi Zuru Ezu Maka Ịkwaga Pool ZEC

Maka akwụkwọ ntụaka zuru ezu gbasara ịkwaga ego, tinyere ụzọ mgbake zuru ezu, iwu, ugwo, ihe achọrọ n'akụrụngwa, ihe gbasara Nzuzo, idozi nsogbu, na isi mmalite, gụọ akwụkwọ nduzi zuru ezu.

**Ụdị 1.1 · Emelitere na September 18, 2026**

[Gụọ akwụkwọ Nduzi Zuru Ezu Maka Ịkwaga Pool ZEC na ZecHub](/research/zec-pool-migration/view)

## Iweghachi Ego site na Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) bụ onye nọchiri YWallet nke otu onye mmepụta ahụ, a ka na-elekọtakwa ya Zcash. Ọ na-akwado ụzọ mgbake Oha na nke oge a nke e chebere echebe, gụnyere igodo Sapling ochie, mana **ọ bụghị Sprout**.

A kọwara ọnọdụ abụọ ebe a:

1. **Iweghachi akaụntụ** site na Mkpụrụ mgbake, Igodo ego nzuzo, ma ọ bụ viewing key
2. **Iwepụ ego** n'ime e-akpa ego nke naanị Adreesị akpa ego Oha ka ọ na-akwado

### 1) Iweghachi Akaụntụ

1. Wụnye Zkool site na [ibe wepụta](https://github.com/hhanh00/zkool2/releases) ma mepee ya
2. Na **Account Manager** (ibe mbụ), pịa bọtịnụ **+** iji gaa na ibe **New Account**
3. Tinye **Account Name** iji mata akaụntụ a
4. Gbanye **Restore Account?**. Nke a ga-eme ka oghere igodo na ịdị elu mmalite pụta
5. Tapawa igodo gị n'ime **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool na-anabata Mkpụrụ mgbake, igodo nzuzo Sapling, igodo Oha agbatịkwuru, na viewing key a na-akwado. Viewing key na-enye ohere ịgụ naanị, ọ pụghịkwa inye ikike imefu ego.
6. Tinye **Birth Height** maka akaụntụ ochie. Zkool anaghị enyocha block tupu ịdị elu a, ya mere họrọ ịdị elu dị ala karịa ọrụ mbụ e-akpa ego ahụ ma ọ bụrụ na ị maghị. Ọ bụrụ na etinyere ịdị elu mmalite dị elu gabiga ókè, transaction n'ezie nwere ike ịdị ka à ga-asị na ha efuola.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Chekwaa akaụntụ ahụ, mekọrịta ya

### Iweghachi Mkpụrụ mgbake si na e-akpa ego ọzọ

Ọ bụrụ na Mkpụrụ mgbake ahụ sitere na e-akpa ego na-agbaso ZIP 316 — gụnyere ZODL (nke bụbu Zashi), Zingo, ma ọ bụ zcashd — gbanye **Advanced Options** ma gbanye **Use Internal Change** tupu i chekwaa ya.

ZIP 316 na-eji Adreesị akpa ego dị iche maka mgbanwe ime. Iweghachi otu n'ime akaụntụ ndị a n'enweghị **Use Internal Change** nwere ike ime ka ọ dị ka a ga-asị na ego mgbanwe efuola, n'agbanyeghị na ego ahụ ka dị.

E nwekwara oghere abụọ ọzọ n'okpuru **Advanced Options**:

- **Extra Passphrase (optional)**, naanị ma ọ bụrụ na e-akpa ego mbụ jiri ya
- **Account Index**, ma ọ bụrụ na e-akpa ego mbụ nwere ọtụtụ akaụntụ n'otu Mkpụrụ mgbake. Ego ahụ nwere ike ịdị n'okpuru ndeksi ọzọ

> **Oghere abụọ a na-apụta naanị mgbe Mkpụrụ mgbake ziri ezi dị n'ọhịa Key.** Ọ bụrụ na oghere ahụ tọgbọ chakoo, ma ọ bụ nwee igodo nzuzo ma ọ bụ viewing key, Zkool na-egosi naanị **Use Internal Change** na **H/W Ledger**. Buru ụzọ tapawa Mkpụrụ mgbake ahụ, emesịa mepee Advanced Options.

### 2) Iwepụ Ego na E-akpa Ego Oha Naanị

Ọ bụrụ na e-akpa ego ochie ma ọ bụ akaụntụ ahụ nwere naanị **ZEC Oha**, buru ụzọ weghachi akaụntụ ahụ, chọta Adreesị akpa ego Oha niile e jiworo, ma kwaga ego ahụ na ebe nnata nke ugbu a nke e chebere echebe nke ị na-achịkwa. Echela na Akara ngosi e-akpa ego ochie na-akwado Oha naanị mgbe niile; ụfọdụ ngwaahịa gbakwunyere nkwado nke e chebere echebe n'ụdị ha mechara.

1. Weghachi akaụntụ ahụ site n'iji usoro ndị dị n'elu
2. Mepee akaụntụ ahụ gaa na ibe **Receive Funds**
3. Pịa akara enyo na ogwe elu (**Find other transparent addresses**). E-akpa ego na-agbanwe Adreesị akpa ego, dịka Ledger na Exodus, na-emepụta ọtụtụ Adreesị akpa ego Oha site n'otu Mkpụrụ mgbake, nke a na-achọkwa ndị nwere ego
4. **Tọgharịa ma mekọrịta akaụntụ ahụ emesịa.** Adreesị ọhụrụ achọtara ga-egosipụta nguzozi ha naanị na nyocha ọzọ, ya mere ịwụpụ nke a ga-eme ka ọ dị ka a chọtaghị ihe ọ bụla mgbe ewepụchara ego
5. Gaa na ibe **Send**. N'akụkụ nguzozi, ị ga-ahụ bọtịnụ akara ngosi atọ. Ha enweghị aha ederede, ya mere debe òké n'elu ha ma ọ bụ pịa ma jide ha ka ị hụ aha ha:
   - **Shield One** (ọta akara ahịrị) na-ebufe ego n'otu Adreesị akpa ego Oha n'otu oge
   - **Shield All** (ọta juru eju) na-ebufe ihe niile sitere na Adreesị akpa ego Oha niile n'otu oge
   - **Unshield All** (mkpọchi ghe oghe) na-eme nke ọzọ, banye na Adreesị akpa ego Oha

> **Shield One bụ nhọrọ na-enye Nzuzo karịa.** Ichekwa ọtụtụ Adreesị akpa ego n'otu transaction na-egosi n'ihu ọha na ha bụ nke otu onye. Zkool na-adọ aka ná ntị banyere nke a tupu ọ malite Shield All.

6. Nyochaa transaction ahụ, zipụ ya

Unshield All bara uru mgbe a na-ewepụ ego gaa na exchange nke na-anabata naanị Adreesị akpa ego Oha. Bọtịnụ ichekwa na-apụta naanị ma akaụntụ ahụ nwere Adreesị akpa ego nke e chebere echebe, ebe Unshield All na-apụta naanị ma o nwere Adreesị akpa ego Oha.

## Zecwallet Lite na mgbake e-akpa ego ochie site na Argos

Akwụsịla ilekọta [Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) ma debe ebe nchekwa koodu ya. Ụzọ o si ewepụta mkpụrụ mgbake dị iche na nhazi e-akpa ego nke oge a, ya mere ibubata otu Mkpụrụ mgbake ahụ n'ime e-akpa ego ọgbara ọhụrụ nwere ike ghara ịchọta ego dị na Adreesị akpa ego ọzọ nke Zecwallet Lite wepụtara. [Argos](https://argos.sovright.com), nke sitere na Sovright, bụ ebe mgbake maka kọmputa nke e wuru maka nke a na ọnọdụ mgbake ochie ndị ọzọ.

Argos na-agụ Mkpụrụ mgbake na faịlụ e-akpa ego Zecwallet Lite, zcashd `wallet.dat`, igodo imefu ego agbatịkwuru Sapling dị iche, na ihe Sprout e ji emefu ego. Maka Sprout, Mkpụrụ mgbake Zecwallet Lite naanị ezughị n'ihi na e mepụtara igodo ndị ahụ iche. Argos bụ ngwa mgbake, ọ bụghị e-akpa ego a na-eji kwa ụbọchị: nyochaa ihe mbụ n'ime kọmputa gị, nyochaa ya, ma bufee ego ahụ n'ime e-akpa ego a ka na-elekọta nke ị na-achịkwa.

Least Authority nyochara [ngwa ọrụ](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) a. Mgbake n'onwe ya bụ n'efu. Enwere ike igosi nhọrọ onyinye nye Sovright mgbe a na-ebufe ego.

> **Etinyela Mkpụrụ mgbake na weebụsaịtị.** Saịtị Argos bụ naanị ebe a na-ebudata ngwa na [ntuziaka onye ọrụ](https://argos.sovright.com/guide.html). Igodo na-anọ n'ime ngwa kọmputa nke e binyere aka. A na-enyocha eziokwu ya n'ime kọmputa site na checksum BIP-39. A na-ekpochapụ oghere Mkpụrụ mgbake mgbe nyocha malitere. Onye ọ bụla zitere gị ozi rịọ Mkpụrụ mgbake ahụ …ka o nyere gị aka iweghachi ego… na-anwa ịghọgbu gị.

### Tupu imepe Argos

1. Budata ngwa kọmputa site na [saịtị Argos](https://argos.sovright.com) gọọmentị ma ọ bụ ibe wepụta [GitHub](https://github.com/sovright/argos/releases). Nyochaa checksum ma ọ bụ signature mgbe e bipụtara ha.
2. Jiri wepụta Argos nke ugbu a. Dịka na September 18, 2026, **v1.3.0** bụ nke dị ugbu a ma akwadoro. Jiri **v1.2.0 ma ọ bụ nke ọhụrụ maka mgbake `wallet.dat` na Sprout**. Ụdị ndị merela agadi karịa 1.1.0 ka nwere ike inyocha, mana ha na-ewu transaction tupu iwu Ironwood nke netwọk na-ajụ; melite ya, gbalịa ọzọ.
3. Jiri kọmputa ị tụkwasịrị obi rụọ ọrụ. Jiri nzobe diski zuru ezu ma ọ bụrụ na o kwere omume. Ekekọrịtala ihuenyo mgbe Mkpụrụ mgbake, passphrase, ma ọ bụ Igodo ego pụtara.
4. Kwadebe Unified Address ebe ego ga-aga site n'e-akpa ego a ka na-elekọta nke ị na-achịkwa, dịka [ZODL](https://zodl.com/). Gosi Adreesị akpa ego ahụ n'ime e-akpa ego ahụ tupu i tapawa ya n'ime Argos.

### Mgbake Mkpụrụ mgbake

1. Mepee Argos wee họrọ **I have my 24-word seed phrase**. Mgbake Mkpụrụ mgbake anaghị achọ faịlụ e-akpa ego.
2. Tapawa mkpụrụ ahụ, pịa **Validate seed**. Ọ bụrụ na ọ sị na mkpụrụ ahụ ziri ezi, gaa n'ihu.
3. Tinye **birthday block height**, ma ọ bụ atụmatụ kacha nso gbasara mgbe e mepụtara e-akpa ego ahụ. Ịhọrọ ịdị elu dị ala na-ewe ogologo oge karịa, mana ọ ka mma karịa ịkọ oge dị elu gabiga ókè.
4. N'okpuru njikwa sava, jiri ntọala sava dị ugbu a, ma ọ bụ tinye URL lightwalletd. A ga-anwale URL ndị e ji rikoma kewaa n'usoro ha. Ihe atụ ọha:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Tapawa Unified Address ebe ego ga-aga.
6. Pịa **start scan**. Nke a nwere ike iwe ọtụtụ nkeji ma ọ bụ ụbọchị dabere na birthday height. Ị nwere ike mechie ma mepee otu ebe ọrụ ahụ ọzọ; nyocha ahụ ga-amalitekwa.
7. Mgbe nyocha ahụ gwụchara, lelee nguzozi, atụmatụ ugwo, na ebe ego ga-aga, wee pịa **sweep**.

Izipụ sweep na-enweghị ike ịgbanwe ya. Debe faịlụ e-akpa ego mbụ ruo mgbe e bufere ego si na pool niile dị mkpa ma e-akpa ego ebe ego gara gosiri ego a tụrụ anya ya. Mgbe mgbake gwụchara, kwụsị iji nzuzo ochie eme ihe kama ịga n'ihu jiri ha maka ọrụ ọhụrụ.

### Faịlụ e-akpa ego na igodo dị iche

Na ibe nnabata, **I have a wallet file** gụnyere faịlụ Zecwallet Lite, zcashd `wallet.dat`, ma ọ bụ igodo imefu ego agbatịkwuru Sapling dị iche. Mgbake Igodo ego Sprout dị iche na-aga site n'ụzọ mgbake Sprout nke Argos/CLI.

Argos na-agụ faịlụ e-akpa ego n'agbanweghị ha. Ọ bụrụ na ezoro faịlụ e-akpa ego ahụ, tinye passphrase mgbe a jụrụ gị; a na-eji ya na ebe nchekwa kọmputa ma edeghị ya na diski. Lelee ọnụ ọgụgụ igodo Oha, Sapling, na Sprout tupu ịmalite nyocha.

A naghị anabata viewing key maka sweep n'ihi na ha enweghị ike inye ikike imefu ego.

### Ihe gbasara Sprout

Mkpụrụ mgbake Zecwallet Lite anaghị ewepụta igodo Sprout. E mepụtara igodo ndị ahụ iche. Naghachi Sprout site na zcashd `wallet.dat`, ma ọ bụ site na Igodo ego dị iche na CLI.

Ọ bụrụ na faịlụ ahụ enweelarị data note a pụrụ imefu na witness echekwara, Argos nwere ike inye nhọrọ **Sweep ego Sprout** n'enweghị nyocha chain. Ma ọ bụghị ya, ọ nwere ike ịme nyocha block niile nke a pụrụ ịga n'ihu na ya site na netwọk P2P. Nyocha a buru ibu ma na-ewe oge. Ebe nchekwa ọ na-ede nwere ike imefu ego, ya mere chekwaa ya dịka e-akpa ego mbụ.

Ego Sprout nwere ike ịga naanị na Sapling. Mgbe enyochachara ego Sapling na a pụrụ imefu ya, kwaga ya na **Ironwood** site na e-akpa ego dị ugbu a nke na-akwado akaụntụ Sapling e nwetaghachiri. Akwụsịla na Sapling.

## Ego a gbakere na pool Ironwood

Kemgbe nkwalite Ironwood (NU6.3) malitere ịrụ ọrụ na July 28, 2026, pool Orchard bụ naanị maka imefu ego. Enweghị ego ọhụrụ nwere ike ịbanye na ya, ego dịkwa n'ime ya na-apụ site na turnstile gaa na Ironwood.

Ọ bụrụ na ego ị gbakere dị na Orchard, kwaga ya na Ironwood site n'iji **usoro e-akpa ego dị ugbu a maka ịkwaga ego**. Orchard bụ naanị maka ịpụ na ya kemgbe NU6.3.

Zkool 6.37.0 bụ nke dị ugbu a dịka na November 12, 2026, ọ na-akwado Ironwood. Jiri 6.35.0 ma ọ bụ nke ọhụrụ: ụdị ndị merela agadi amaghị ịdị elu mmalite NU7 na Mainnet (block 3,543,405), ya mere ha na-ewu transaction maka iwu tupu NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Nhazi ịkwaga ego ya na-elekwasị anya na Nzuzo, mana ọ bụghị otu ihe na ikwu na ọ dabara n'iwu ZIP 318. E-akpa ego ndị ọzọ dị ugbu a nwere ike iji usoro ịkwaga ego n'ọkwa nke ụdị ZIP 318. Soro ibe ịkwaga ego dị ugbu a na ndetu wepụta nke e-akpa ego awụnyere, emepụtala ego ma ọ bụ usoro nke aka gị.

Ịkwaga ego n'ọkwa nwere ike iji ọtụtụ transaction, ya mere ngụkọta ugwo nwere ike ịdị elu karịa nke otu mbufe.

> **A na-ahụ ego a na-akwaga n'ihu ọha.** Mgbe ego gafere turnstile, a na-ahụ ego ole e bufere na block height ya na chain n'agbanyeghị na onye zitere ya na onye natara ya ka bụ nke e chebere echebe. Jiri iwu nzuzo/ịkwaga ego n'ọkwa nke e-akpa ego wuru n'ime ya mgbe Nzuzo dị mkpa, ma jiri Nzuzo n'ọkwa netwọk dịka Tor ma ọ bụ oyi akwa Nzuzo ọzọ a tụkwasịrị obi mgbe o kwesịrị ekwesị. Nzuzo netwọk nwere ike izochi njikọ IP gị; ọ naghị ezochi ego gafere n'ihu ọha.

## Mgbake miri emi site na ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) bụ ọrụ mgbake Zingo Labs **a ka na-arụ ọrụ na ya**, nke na-elekwasị anya ugbu a na faịlụ e-akpa ego Zecwallet Lite na ịkwaga usoro faịlụ e-akpa ego. README ya na-agwa ndị chọrọ iweghachi ego ugbu a ka ha jiri nhọrọ mbupụ **Zingolib**, ebe a ka na-arụ ọrụ n'ịgbasawanye nkwado ZeWIF.

Were ya dị ka ngwa maka ndị maara nke ọma ma ọ bụ ọnọdụ pụrụ iche, ọ bụghị ụzọ mgbake ndabara. Maka Mkpụrụ mgbake Zecwallet Lite nkịtị, faịlụ e-akpa ego, zcashd `wallet.dat`, na Igodo ego dị iche a na-akwado, buru ụzọ nwaa Argos. Nyochaa ihe ọ bụla e nwetara site na ZExCavator n'ime e-akpa ego a ka na-elekọta tupu ịdabere na ya.

## Mgbake ọkachamara mgbe Mkpụrụ mgbake adịghị gị n'aka

Ọ bụrụ na Mkpụrụ mgbake ma ọ bụ igodo efuola, iweghachi ya n'onwe gị agaghị amalite. Ụfọdụ ndị nọ n'ọnọdụ ahụ na-eji ụlọ ọrụ mgbake ọkachamara nyere ha aka na paswọọdụ echefuru, mmebi akụrụngwa, ma ọ bụ diski a na-agụghị agụ.

Ụzọ a abụghị otu ihe na iweghachi Mkpụrụ mgbake ka dị n'aka gị. Enyela onye ọ bụla Mkpụrụ mgbake na-arụ ọrụ nke na-enye gị ikwa …weghachi… ya. Ụdị ojoro nke ọrụ a juru ebe niile.

[Unciphered](https://unciphered.com) bụ otu ụlọ ọrụ na-arụ ọrụ a n'onwe ya, e dekwara banyere ya n'ebe dịka Wired. Ọ bụ ọrụ mgbake crypto n'ozuzu, ọ bụghị ngwa e mere kpọmkwem maka Zcash, ha na-akwụ ụgwọ maka ọrụ ahụ. ZecHub akwadoghị ụlọ ọrụ mgbake ọ bụla. Ọ bụrụ na ị họrọ ụzọ a, nyochaa ngalaba saịtị gọọmentị n'onwe gị, werekwa onye ọ bụla zitere gị ozi mbụ na DM dị ka onye ojoro.

Ọ bụrụ na Mkpụrụ mgbake ma ọ bụ Igodo ego ka na-arụ ọrụ dị n'aka gị, jiri ụzọ mgbake nke gị dịka Zkool ma ọ bụ Argos n'ime kọmputa nke gị.

## A naghị elekọta YWalletzi

YWallet bụ ngwa mgbake akwadoro na ibe a ogologo oge, ọtụtụ akwụkwọ nduzi ochie ka na-ezo aka na ya.

Onye mmepụta ya na-ekwu ugbu a na YWallet anaghịzi akwado Zcash kemgbe mmelite Ironwood, ọ na-agwakwa ndị ọrụ Zcash ka ha jiri **Zkool**, onye nọchiri ya a ka na-elekọta. Debe ihe Mkpụrụ mgbake/igodo YWallet ochie, mana amalitela ịkwaga Zcash ọhụrụ na YWallet.

Ọ bụrụ na i nwelarị ihe mgbake Zcash sitere na YWallet, weghachi ya n'ime Zkool site n'iji ụzọ Mkpụrụ mgbake/igodo a na-akwado nke dị n'elu.

## Ibe ndị metụtara ya

- [e-akpa ego](/using-zcash/wallets) - ụdị e-akpa ego ndị a na-elekọta na ịdị njikere Ironwood ha, gụnyere Argos
- [Ironwood](/zcash-tech/ironwood) - ihe mmelite ahụ gbanwere na ihe mere ego ji akwaga
- [memo](/using-zcash/memos) - otu memo ndị e zoro ezo si arụ ọrụ
- [Viewing Keys](/zcash-tech/viewing-keys) - ohere ịgụ naanị ya na-enweghị ikike imefu ego
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - ebe njikọ lightwalletd ọha Argos nwere ike iji
- [Argos ntuziaka onye ọrụ](https://argos.sovright.com/guide.html) - ntuziaka nzọụkwụ site na nzọụkwụ gọọmentị sitere na Sovright
- [Naomi Brockwell banyere ngwaọrụ mgbake](https://x.com/naomibrockwell/status/2079146521405333526) - Argos ntuziaka nzọụkwụ site na nzọụkwụ na ndetu gbasara mgbake ọkachamara
