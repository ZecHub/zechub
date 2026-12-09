# Zcash Iweghachite Ego dị na e-akpa ego [wallet]

> **NU7 malitere ịrụ ọrụ na Mainnet na November 6, 2026 (UTC), na block 3,543,405.** Ọ naghịzi ekwe ka e mee Azụmahia [transaction] ụdị 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), a pụkwara imefu ego Sprout naanị na Azụmahia ụdị 4, ya mere ụzọ mbugharị ego si na pool Sprout ochie apụ anaghịzi arụ ọrụ.
>
> **Sprout dị ka ihe kpụkọrọ akpụkọ n’ime ice ugbu a.** Ngwá ọrụ ndị dị adị enweghịzi ike ịkwaga ego Sprout gaa na Sapling, Adreesị akpa ego Oha [transparent], ma ọ bụ ebe ọzọ ọ bụla. ZIP 2003 anaghị erechapụ ego Sprout, ọ na-ahapụkwa ohere ka e nwee ụzọ iweghachite ya n’ọdịnihu, mana e nweghị nke a na-eme atụmatụ ugbu a. Ọ bụrụ na i nwere igodo Sprout, chekwaa ha nke ọma.

Ụzọ iweghachite ego ga-arụ ọrụ na-adabere n’ihe ndị ka dị gị na ebe ego ahụ dị. Mkpụrụ mgbake [seed phrase], igodo ego [spending key], viewing key na faịlụ e-akpa ego abụghị otu ihe, ha anaghị anọchi ibe ha. Mkpụrụ mgbake nwere ike isi na ya nweta igodo e-akpa ego dị iche iche, mana ọ naghị anọchi igodo ochie ma ọ bụ faịlụ e-akpa ego niile. Viewing key nwere ike igosi ọrụ nke ego nke e chebere echebe [shielded], mana ọ nweghị ike inye ikike imefu ego.

## Nchekwa na ibu ọrụ

Ọ dị ezigbo mkpa ka ndị ọrụ ghọta ihe ize ndụ dị n’iji igodo nzuzo eme ihe, nakwa ka ha chebe igodo ndị a ka ndị na-enweghị ikike ghara inweta ha. Nchekwa ego na-adabere n’ibu ọrụ onye ọrụ nwere n’ichekwa igodo nzuzo ya. Iweghachite ego chọrọ ikike imefu ego kwesịrị ekwesị na ụzọ a ka na-akwado maka pool ahụ ji ego ahụ. Debe ihe ndị e ji eweghachite ego na nzuzo, ekekọrịtakwala mkpụrụ mgbake, igodo ego, ma ọ bụ faịlụ e-akpa ego gị na onye ọ bụla ị na-atụkwasịghị obi.

## Malite n’ihe ị nwere

> **Tupu ịmalite:** buru ụzọ chọpụta **ihe ị na-achọ iweghachite na ihe ndị e ji eweghachite ego ka dị gị**. Mkpụrụ mgbake e-akpa ego dị ugbu a ma ọ bụ igodo ego na-abụghị Sprout nke a ka na-akwado nwere ike ịchọ naanị iweghachi ya dịka o kwesịrị. Ihe ochie — dịka mkpụrụ Zecwallet Lite, `wallet.dat` ochie, ma ọ bụ igodo ego Sapling ma ọ bụ Sprout nke dịpụrụ adịpụ — nwere ike ịchọ ụzọ iweghachite pụrụ iche.
>
> Ọ bụrụ na i chere na ego ahụ dị na **Sprout**, kwenye na ikike imefu ego ka dị gị tupu i etinye oge n’ịweghachite ya. Adreesị akpa ego `zc...` ma ọ bụ naanị ihe e ji elele ego ezughị iji kwaga ego ahụ.
>
> **YWallet anaghịzi akwado Zcash ka e mesịrị Ironwood.** Jiri **Zkool** maka iweghachi mkpụrụ mgbake na igodo ndị a na-akwado, ndị na-abụghị Sprout. Jiri **Argos** maka iweghachite Zecwallet Lite, faịlụ e-akpa ego ochie, na igodo ego Sapling/Sprout ndị dịpụrụ adịpụ. Maka Sprout, Argos bụ ụzọ mbụ ị ga-anwale; ntuziaka zuru ezu maka ndị ọkachamara na-akọwa ụzọ mgbakwunye sidecar ochie.
>
> Jiri tebụl dị n’okpuru dabere na **ihe i nwere n’ezie**, ọ bụghị ngwá ọrụ iweghachite ego ị chetara na i jibu.

| Ihe i nwere | Malite ebe a |
| --- | --- |
| Mkpụrụ mgbake ma ọ bụ **igodo ego na-abụghị Sprout** nke e-akpa ego dị ugbu a ma ọ bụ nke a ka na-elekọta n’oge na-adịbeghị anya, gụnyere ihe ochie YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Viewing key naanị ya** | Zkool nwere ike ibubata viewing key ndị a na-akwado maka iji gụọ naanị, mana viewing key enweghị ike inye ikike imefu ego e weghachitere. Chọta mkpụrụ mgbake ma ọ bụ igodo ego kwekọrọ na ya. |
| Mkpụrụ **Zecwallet Lite** nke nwere mkpụrụokwu 24 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite ma ọ bụ zcashd `wallet.dat`, ma ọ bụ igodo ego Sapling / Sprout nke dịpụrụ adịpụ | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Dị ka ọ dị na September 18, 2026, v1.3.0 bụ nke kacha ọhụrụ ma bụrụ nke a họọrọ; jiri v1.2.0 ma ọ bụ nke ọhụrụ karịa ya maka iweghachite `wallet.dat` na Sprout. |
| Ihe Sprout nke Argos na-enweghị ike ijikwa, ma ọ bụ iweghachite ego ebe ịchọrọ ijikwa akụkụ ochie n’onwe gị | Jiri ụzọ sidecar ochie dị na [ntuziaka zuru ezu](/research/zec-pool-migration/view). |
| Enweghị mkpụrụ mgbake ma ọ bụ igodo ego na-arụ ọrụ, mana i nwere ngwaọrụ akpọchiri akpọchi, paswọọdụ i chefuru, ma ọ bụ diski mebiri emebi | [Iweghachite ego site n’aka ndị ọkachamara](#professional-recovery-when-you-do-not-have-the-seed). Ezitụla onye kpọtụrụ gị n’enweghị arịrịọ mkpụrụ mgbake ma ọ bụ igodo ego na-arụ ọrụ. |

## Ego ochie nke e chebere echebe: Sprout, Sapling na Orchard

Ọ pụrụ ịdị mkpa ịkwaga ego ZEC ochie e chebere echebe dịka akụkụ nke iweghachite ya. Ụzọ a ga-esi mee nke a na-adabere na pool e chebere echebe nke ji ego ahụ ugbu a.

### Ụzọ kwesịrị ekwesị maka pool ọ bụla

| Ego gị dị na | Ụzọ mbugharị | Ihe ị ga-eme |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Ọ bụrụ na i nwere `wallet.dat` ma ọ bụ igodo ego Sprout nke dịpụrụ adịpụ, buru ụzọ nwalee ụzọ iweghachite Argos dị ugbu a. Ọ bụrụ na Argos adịghị gị mma, jiri ụzọ sidecar ochie dị na ntuziaka zuru ezu. Ego Sprout ga-ebu ụzọ bata na Sapling, tupu ebuga ya n’ihu gaa na Ironwood. Ebe ọ bụ na NU7 malitere ịrụ ọrụ (block 3,543,405), enweghị ike ịkwaga ego Sprout na Mainnet; lee ihe edere n’elu. |
| **Sapling** | **Sapling → Ironwood** | Ọ dịghị mkpa inwe gburugburu iweghachite Sprout. Jiri e-akpa ego dị ugbu a nke nwere ike iweghachite ma ọ bụ imefu ego na akaụntụ Sapling gị kpọmkwem, ma mepụta Azụmahia Ironwood. Nkwado Ironwood naanị ya apụtaghị na ọ na-akwado iweghachite Sapling ochie. |
| **Orchard** | **Orchard → Ironwood** | Orchard bụ naanị maka ịwepụ ego. Jiri usoro mbugharị Orchard-gaa-na-Ironwood e tinyere n’ime e-akpa ego dị ugbu a nke dakọtara. Lee [Ego e weghachitere na pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Usoro mkpebi ajụjụ ise

1. **Ọ bụ Sprout?** Mkpụrụ mgbake naanị ya na-egosi ụzọ iweghachite ego nke oge Sapling/Orchard mechara, ọ bụghị Sprout. Adreesị `zc...`, ma ọ bụ e-akpa ego e weghachitere nke na-egosi ego Sprout, na-egosi Sprout.
2. **Kedu ihe ndị e ji eweghachite ego i nwere?** Chọọ `wallet.dat`, kọmputa ochie ma ọ bụ datadir, nkwado ndabere `z_exportwallet`, ma ọ bụ igodo ego Sprout e wepụrụ. Adreesị `zc...` naanị ya ezughị.
3. **Argos ka ọ bụ sidecar ochie?** Ọ bụrụ na i nwere `wallet.dat` ma ọ bụ igodo ego Sprout nke dịpụrụ adịpụ, ma naanị ihe ị chọrọ bụ iwepụ ego ahụ, buru ụzọ nwaa [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Jiri ụzọ sidecar ochie dị na ntuziaka zuru ezu ma ọ bụrụ na Argos enweghị ike ijikwa ihe ndị i nwere, ma ọ bụ ọ bụrụ na ịchọrọ ijikwa ngwá ọrụ iweghachite niile n’onwe gị.
4. **Ị nweela datadir zcashd nke emekọrịta nke ọma, nke a na-ebipụbeghị?** Nke a bara uru naanị maka ụzọ sidecar ochie. Detuo data node dị adị naanị mgbe e mechiri ya nke ọma; ma ọ bụghị ya, ntuziaka zuru ezu na-akọwa nhọrọ iji snapshot ma ọ bụ ịmalite site na mmalite.
5. **Ebee ka ego ahụ ga-ejedebe?** **Ironwood.** Sprout na-agafe na Sapling ụzọ ya, n’ihi na ọ dịghị otu Azụmahia kpọmkwem nke si na Sprout gaa na Ironwood. Akwụsịla na Sapling.

### Ntuziaka zuru ezu maka mbugharị pool ZEC

Maka ntụaka zuru ezu banyere mbugharị, gụnyere ụzọ iweghachite ego zuru ezu, iwu, ugwo [fee], ihe achọrọ maka hardware, ihe gbasara Nzuzo [privacy], idozi nsogbu na ndetu isi mmalite, gụọ ntuziaka zuru ezu.

**Ụdị 1.1 · Emelitere na September 18, 2026**

[Gụọ ntuziaka zuru ezu maka mbugharị pool ZEC na ZecHub](/research/zec-pool-migration/view)

## Iweghachite ego site na Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) bụ onye nọchiri YWallet maka Zcash nke otu onye mmepụta ahụ ka na-elekọta. Ọ na-akwado ụzọ mgbake Oha na ụzọ mgbake nke e chebere echebe nke oge a, gụnyere igodo Sapling ochie, mana **ọ bụghị Sprout**.

A kọwara ọnọdụ abụọ ebe a:

1. **Iweghachi akaụntụ** site na mkpụrụ mgbake, igodo nzuzo, ma ọ bụ viewing key
2. **Ịchịkọba ego** n’ime e-akpa ego nke na-akwado naanị Adreesị akpa ego Oha

### 1) Iweghachi Akaụntụ

1. Wụnye Zkool site na [ibe nbudata](https://github.com/hhanh00/zkool2/releases) ma mepee ya
2. Na **Account Manager** (ibe bụ́ isi), pịa bọtịnụ **+** ka i ruo na ihuenyo **New Account**
3. Tinye **Account Name** iji mata akaụntụ a
4. Gbanye **Restore Account?**. Nke a ga-egosi ebe a na-etinye igodo na ịdị elu block nke mmalite
5. Tapawa igodo gị n’ebe **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool na-anabata mkpụrụ mgbake, igodo nzuzo Sapling, igodo agbatịrị Oha, na viewing key ndị a na-akwado. Viewing key bụ naanị maka ịgụ, ọ nweghịkwa ike inye ikike imefu ego.
6. Tinye **Birth Height** maka akaụntụ ochie. Zkool anaghị elele block ndị dị tupu ịdị elu a, ya mere họrọ ịdị elu dị tupu ọrụ mbụ e mere na e-akpa ego ma ọ bụrụ na ị maghị. Ọ bụrụ na i tinye ịdị elu mmalite nke dị oke elu, ọ pụrụ ịdị ka Azụmahia dị adị efuola.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Chekwaa akaụntụ ahụ, ma mekọrịta ya

### Iweghachi mkpụrụ mgbake sitere na e-akpa ego ọzọ

Ọ bụrụ na mkpụrụ mgbake ahụ sitere na e-akpa ego na-agbaso ZIP 316 — gụnyere ZODL (nke a na-akpọbu Zashi), Zingo, ma ọ bụ zcashd — gbanye **Advanced Options** ma mee ka **Use Internal Change** rụọ ọrụ tupu i chekwaa.

ZIP 316 na-eji Adreesị akpa ego dị iche maka internal/change. Iweghachi otu n’ime akaụntụ ndị a n’ebughị ụzọ mee ka **Use Internal Change** rụọ ọrụ pụrụ ime ka ọ dị ka ego change efuola, n’agbanyeghị na ego ahụ ka dị.

E nwekwara ubi abụọ ọzọ n’okpuru **Advanced Options**:

- **Extra Passphrase (optional)**, naanị ma ọ bụrụ na e-akpa ego mbụ jiri otu
- **Account Index**, ma ọ bụrụ na mkpụrụ mgbake mbụ nwere ọtụtụ akaụntụ. Ego ahụ nwere ike ịdị n’okpuru index ọzọ

> **Ubi abụọ a na-apụta naanị ma e tinye mkpụrụ mgbake ziri ezi n’ubi Key.** Ọ bụrụ na ubi ahụ tọgbọ chakoo, ma ọ bụ tinye igodo nzuzo ma ọ bụ viewing key na ya, Zkool na-egosi naanị **Use Internal Change** na **H/W Ledger**. Buru ụzọ tapawa mkpụrụ mgbake ahụ, ma meghee Advanced Options.

### 2) Ịchịkọba Ego si n’E-akpa Ego Oha Naanị

Ọ bụrụ na e-akpa ego ma ọ bụ akaụntụ ochie nwere naanị **ZEC Oha**, buru ụzọ weghachi akaụntụ ahụ, chọta Adreesị Oha niile e jiworo, ma bugazie ego ahụ n’ebe nchekwa e chebere echebe dị ugbu a nke ị na-achịkwa. Ekwela ka i chee na akara ngosi e-akpa ego ochie bụ nke Oha naanị mgbe niile; ụfọdụ ngwaahịa mechara tinye nkwado maka ihe e chebere echebe n’ụdị ọhụrụ.

1. Weghachi akaụntụ ahụ site n’iji usoro ndị dị n’elu
2. Mepee akaụntụ ahụ gaa na ibe **Receive Funds**
3. Pịa iko na-ebuli ihe dị n’elu ihuenyo (**Find other transparent addresses**). E-akpa ego na-agbanwe Adreesị, dịka Ledger na Exodus, na-emepụta ọtụtụ Adreesị Oha site n’otu mkpụrụ mgbake, nke a na-achọpụtakwa ndị ji ego
4. **Tọgharịa ma mekọrịta akaụntụ ahụ ma emechaa.** Adreesị ndị a chọtara ọhụrụ ga-egosipụta ego ha nwere naanị na nyocha ọzọ, ya mere ịwụfe nzọụkwụ a ga-eme ka ọ dị ka ịchọghị ego ọ bụla
5. Gaa na ibe **Send**. N’akụkụ ego fọdụrụ, ị ga-ahụ bọtịnụ akara ngosi atọ. E nweghị aha e dere n’akụkụ ha, ya mere duru òké n’elu ha ma ọ bụ pịa ma jide iji hụ aha ha:
   - **Shield One** (ọta e depụtara n’ahịrị) na-ebugharị ego site n’otu Adreesị Oha n’otu oge
   - **Shield All** (ọta jupụtara) na-ebugharị ego niile si na Adreesị Oha niile n’otu oge
   - **Unshield All** (mkpọchi mepere emepe) na-eme nke ọzọ, na-ebuga ego n’Adreesị Oha

> **Shield One bụ nhọrọ nwere Nzuzo ka ukwuu.** Ijikọta ọtụtụ Adreesị n’otu Azụmahia na-egosi n’ihu ọha na ha bụ nke otu onye. Zkool na-adọ aka ná ntị banyere nke a tupu ọ malite Shield All.

6. Nyochaa Azụmahia ahụ ma zipụ ya

Unshield All bara uru ma a na-ewepụ ego gaa na exchange na-anabata naanị Adreesị Oha. Bọtịnụ shielding na-apụta naanị ma akaụntụ ahụ nwere Adreesị e chebere echebe, Unshield All apụtakwa naanị ma ọ nwere Adreesị Oha.

## Zecwallet Lite na iweghachite e-akpa ego ochie site na Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) anaghịzi elekọta ya, ebe e debanyela ebe nchekwa koodu ya n’ebe a na-adịghị emelite. Usoro o si emepụta igodo site na mkpụrụ mgbake ya dị iche na nhazi e-akpa ego ndị a na-eji ugbu a, ya mere ibubata otu mkpụrụ mgbake ahụ n’e-akpa ego ọgbara ọhụrụ nwere ike ime ka ego dị na Adreesị Zecwallet Lite ndị ọzọ o mepụtara ghara ịpụta. [Argos](https://argos.sovright.com), nke sitere na Sovright, bụ ebe ọrụ kọmputa maka iweghachite ego e wuru maka nke a na ọnọdụ iweghachite ego ochie ndị ọzọ.

Argos na-agụ mkpụrụ mgbake Zecwallet Lite na faịlụ e-akpa ego, zcashd `wallet.dat`, igodo ego agbatịrị Sapling ndị dịpụrụ adịpụ, na ihe e ji emefu ego Sprout. Maka Sprout, mkpụrụ mgbake Zecwallet Lite naanị ya ezughị n’ihi na e mepụtara igodo ndị ahụ iche iche. Argos bụ ngwá ọrụ iweghachite ego, ọ bụghị e-akpa ego a na-eji kwa ụbọchị: lelee ihe mbụ ahụ na kọmputa nke gị, mee nyocha, ma bugazie ego ahụ n’e-akpa ego a ka na-elekọta nke ị na-achịkwa.

Least Authority [nyochara](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) ngwá ọrụ ahụ. Iweghachite ego n’onwe ya bụ n’efu. Onyinye nhọrọ nye Sovright nwere ike ịpụta mgbe a na-ebufe ego.

> **Edekwala mkpụrụ mgbake na weebụsaịtị.** Saịtị Argos bụ naanị ebe a na-ebudata ngwá ọrụ ahụ na [ntuziaka onye ọrụ](https://argos.sovright.com/guide.html). Igodo na-anọ n’ime ngwa kọmputa nke e binyere aka na ya. A na-enyocha izi ezi ya na kọmputa gị site na checksum BIP-39. A na-ekpochapụ ubi mkpụrụ mgbake ozugbo nyocha malitere. Onye ọ bụla zitere gị ozi na-arịọ mkpụrụ mgbake ahụ ka o wee …nyere gị aka iweghachite ego gị… bụ onye aghụghọ.

### Tupu imepe Argos

1. Budata ngwa kọmputa site na [saịtị Argos](https://argos.sovright.com) ma ọ bụ ibe nbudata [GitHub](https://github.com/sovright/argos/releases). Nyochaa checksum ma ọ bụ signature mgbe e bipụtara ha.
2. Jiri ụdị Argos dị ugbu a. Dị ka ọ dị na September 18, 2026, **v1.3.0** bụ nke kacha ọhụrụ ma bụrụ nke a họọrọ. Jiri **v1.2.0 ma ọ bụ nke ọhụrụ karịa ya maka iweghachite `wallet.dat` na Sprout**. Ụdị ndị dị tupu 1.1.0 ka nwere ike ime nyocha, mana ha na-emepụta mbugharị ego tupu iwu Ironwood, nke network na-ajụ; melite ya ma nwaa ọzọ.
3. Jiri kọmputa ị tụkwasịrị obi. Ọ ka mma izo diski niile. Ekekọrịtakwala ihuenyo mgbe mkpụrụ mgbake, passphrase, ma ọ bụ igodo ego na-apụta.
4. Kwadebe Unified Address ebe ị ga-eziga ego, nke si n’e-akpa ego a ka na-elekọta nke ị na-achịkwa, dịka [ZODL](https://zodl.com/). Kwenye na Adreesị ahụ dị mma n’e-akpa ego ahụ tupu ị tapawa ya na Argos.

### Iweghachite mkpụrụ mgbake

1. Mepee Argos ma họrọ **I have my 24-word seed phrase**. Iweghachite mkpụrụ mgbake achọghị faịlụ e-akpa ego.
2. Tapawa mkpụrụokwu ndị ahụ ma pịa **Validate seed**. Ọ bụrụ na ọ sị na mkpụrụ mgbake ahụ ziri ezi, gaa n’ihu.
3. Tinye **ịdị elu block ụbọchị mmalite**, ma ọ bụ atụmatụ kacha nso banyere mgbe e mepụtara e-akpa ego ahụ. Ịhọrọ ịdị elu dị ala na-ewe ogologo oge, mana ọ ka mma karịa ịkọ ịdị elu dị elu nke gafere oge kwesịrị ekwesị.
4. N’okpuru njikwa sava, jiri nhọrọ sava dị ugbu a, ma ọ bụ tinye URL lightwalletd. A na-anwale URL ndị e ji rikoma kewaa n’usoro e depụtara ha. Ihe atụ ọha:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Tapawa Unified Address ebe ị ga-eziga ego.
6. Pịa **start scan**. Nke a nwere ike iwe nkeji ma ọ bụ ụbọchị, dabere n’ịdị elu block ụbọchị mmalite. Ị nwere ike mechie ma mepee otu ebe ọrụ ahụ ọzọ; nyocha ahụ ga-aga n’ihu.
7. Mgbe nyocha gwụchara, lelee ego ndị ahụ, atụmatụ ugwo, na Adreesị ebe a ga-eziga ya, ma pịa **sweep**.

Ịgbasa Azụmahia sweep enweghị ike ịgbanwe ya. Debe faịlụ e-akpa ego mbụ ruo mgbe ebufela ego niile dị na pool ndị metụtara ya, e-akpa ego ebe a na-enweta ya egosikwa ego a tụrụ anya ya. Mgbe iweghachite ego gwụchara, kwụsị iji ihe nzuzo ochie eme ihe kama ịnọgide na-eji ha maka ọrụ ọhụrụ.

### Faịlụ e-akpa ego na igodo ndị dịpụrụ adịpụ

Na ihuenyo nnabata, **I have a wallet file** na-arụ ọrụ maka faịlụ Zecwallet Lite, zcashd `wallet.dat`, ma ọ bụ igodo ego agbatịrị Sapling ndị dịpụrụ adịpụ. Iweghachite ego site na igodo ego Sprout ndị dịpụrụ adịpụ bụ ụzọ iweghachite/CLI Sprout nke Argos na-eji.

Argos na-agụ faịlụ e-akpa ego n’ebughị ụzọ gbanwee ha. Ọ bụrụ na ezoro faịlụ e-akpa ego ahụ, tinye passphrase mgbe a rịọrọ gị; a na-eji ya n’ebe nchekwa nwa oge, edeghịkwa ya na diski. Lelee ọnụọgụ igodo Oha, Sapling na Sprout tupu ịmalite nyocha.

Anaghị anabata viewing key maka sweep n’ihi na ha enweghị ike inye ikike imefu ego.

### Ndụmọdụ maka Sprout

Mkpụrụ mgbake Zecwallet Lite anaghị emepụta igodo Sprout. E mepụtara igodo ndị a iche iche. Weghachite Sprout site na zcashd `wallet.dat`, ma ọ bụ site na igodo ego dịpụrụ adịpụ n’ime CLI.

Ọ bụrụ na faịlụ ahụ enweela data note a pụrụ imefu na witness echekwara na cache, Argos nwere ike inye nhọrọ **Sweep ego Sprout** n’enweghị nyocha chain. Ma ọ bụghị ya, ọ nwere ike ime nyocha block niile nke nwere ike ịkwụsị ma malitekwa ọzọ, site na network P2P. Nyocha a buru ibu ma na-ewe ogologo oge. Checkpoint o dere nwere ike imefu ego, ya mere chebe ya dịka ị ga-esi chebe e-akpa ego mbụ.

Uru Sprout nwere ike ịbanye naanị na Sapling. Mgbe e kwenyesiri ike na ego Sapling dị ma nwee ike imefu ya, jiri e-akpa ego dị ugbu a nke na-akwado akaụntụ Sapling ahụ e weghachitere bugazie ya gaa na **Ironwood**. Akwụsịla na Sapling.

## Ego e weghachitere na pool Ironwood

Ebe mmelite Ironwood (NU6.3) malitere ịrụ ọrụ na July 28, 2026, a pụrụ imefu ego dị na pool Orchard naanị. Enweghị uru ọhụrụ nwere ike ịbanye na ya, ego dị na ya na-apụkwa site na turnstile gaa na Ironwood.

Ọ bụrụ na ego i weghachitere dị na Orchard, jiri **usoro mbugharị e tinyere n’ime e-akpa ego dị ugbu a** bugazie ya na Ironwood. Orchard bụ naanị maka iwepụ ego kemgbe NU6.3.

Zkool 6.37.0 bụ nke kacha ọhụrụ dịka ọ dị na November 12, 2026, ọ na-akwado Ironwood. Jiri 6.35.0 ma ọ bụ nke ọhụrụ karịa ya: ụdị ndị bu ya ụzọ amaghị ịdị elu block e ji malite NU7 na Mainnet (block 3,543,405), ya mere ha na-ewu Azụmahia kwekọrọ n’iwu ndị dị tupu NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)), nke network na-ajụ. E mere atụmatụ mbugharị ya ka o chebara Nzuzo echiche, mana ọ bụghị otu ihe na ikwu na ọ na-agbaso ZIP 318. E-akpa ego ndị ọzọ dị ugbu a nwere ike iji mbugharị usoro-nzọụkwụ n’ụdị ZIP 318. Soro ihuenyo mbugharị dị ugbu a na ndetu ụdị e-akpa ego ahụ e tinyere, kama imepụta ego ma ọ bụ usoro oge n’onwe gị.

Mbugharị usoro-nzọụkwụ nwere ike iji ọtụtụ Azụmahia, ya mere ngụkọta ugwo nwere ike ịdị elu karịa nke mbufe otu oge.

> **A na-ahụ ego a na-akwaga n’ihu ọha.** Mgbe uru gafere turnstile, ego ole na ịdị elu block ahụ na-apụta n’ihu ọha na chain, n’agbanyeghị na onye zitere ya na onye natara ya ka nọ n’ime ebe e chebere echebe. Jiri usoro mbugharị nzuzo/usoro-nzọụkwụ e tinyere n’ime e-akpa ego mgbe Nzuzo dị mkpa, ma jiri Nzuzo n’ogo network dịka Tor ma ọ bụ oyi akwa nzuzo ọzọ a tụkwasịrị obi ma ọ dị mkpa. Nzuzo network nwere ike izochi njikọ dị n’etiti gị na IP gị; ọ naghị ezochi ego a hụrụ ka ọ na-agafe.

## Iweghachite Ego Dị Omimi site na ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) bụ ọrụ iweghachite ego Zingo Labs nke ka na-arụ ọrụ, ma ugbu a ọ na-elekwasị anya na faịlụ e-akpa ego Zecwallet Lite na mbugharị usoro faịlụ e-akpa ego. README ya na-eduzi ndị ọrụ chọrọ iweghachite ego ugbu a ka ha jiri nhọrọ mbupụ **Zingolib**, ebe a ka na-arụ ọrụ iji tinye nkwado zuru ezu maka ZeWIF.

Were ya dịka ngwá ọrụ maka ndị ọkachamara ma ọ bụ ọnọdụ pụrụ iche, ọ bụghị ụzọ a na-eji na mbụ maka iweghachite ego. Maka mkpụrụ mgbake Zecwallet Lite nkịtị, faịlụ e-akpa ego, zcashd `wallet.dat`, na igodo ego ndị dịpụrụ adịpụ a na-akwado, buru ụzọ nwaa Argos. Nyochaa ihe ọ bụla e weghachitere site na ZExCavator n’e-akpa ego a ka na-elekọta tupu ịdabere na ya.

## Iweghachite ego site n’aka ndị ọkachamara ma ọ bụrụ na mkpụrụ mgbake adịghị gị

Ọ bụrụ na mkpụrụ mgbake ma ọ bụ igodo ahụ efuola, enweghị ike ịmalite iweghachi ya n’onwe gị. Ụfọdụ ndị nọ n’ọnọdụ a na-eji ụlọ ọrụ iweghachite ego ndị ọkachamara maka paswọọdụ e chefuru, nsogbu hardware, ma ọ bụ diski a na-apụghị ịgụ.

Ụzọ a abụghị otu ihe na iweghachi mkpụrụ mgbake ka dị gị. Enyefela onye ọ bụla mkpụrụ mgbake na-arụ ọrụ n’okpuru nkwa na ọ ga-…weghachi… ya maka gị. Ụdị aghụghọ e ji ọrụ a eme bụ ihe a na-ahụkarị.

[Unciphered](https://unciphered.com) bụ otu n’ime ụlọ ọrụ na-arụ ọrụ a n’onwe ya, e kwukwara banyere ya n’ebe dịka Wired. Ha bụ ọrụ iweghachite ego crypto n’ozuzu, ọ bụghị ngwá ọrụ e mere kpọmkwem maka Zcash, ha na-akwụkwa ụgwọ maka ọrụ ha. ZecHub anaghị akwado ụlọ ọrụ ọ bụla na-arụ ọrụ iweghachite ego. Ọ bụrụ na ị họrọ ụzọ a, chọpụta ngalaba weebụsaịtị gọọmentị n’onwe gị, werekwa onye ọ bụla buru ụzọ zitere gị ozi ozugbo dịka onye aghụghọ.

Ọ bụrụ na mkpụrụ mgbake ma ọ bụ igodo ego na-arụ ọrụ ka dị gị, buru ụzọ jiri ụzọ iweghachite ego nke gị dịka Zkool ma ọ bụ Argos na kọmputa nke gị.

## A naghị elekọta YWalletzi

YWallet bụ ngwá ọrụ iweghachite ego a tụrụ aro n’ibe a ruo ogologo oge, ọtụtụ ntuziaka ochie ka na-atụ aro ka e jiri ya.

Onye mepụtara ya kwuru ugbu a na YWallet anaghịzi akwado Zcash kemgbe mmelite Ironwood, ma na-agwa ndị ọrụ Zcash ka ha jiri **Zkool**, onye nọchiri ya a ka na-elekọta. Chekwaa mkpụrụ mgbake/igodo YWallet ochie, mana amalitela mbugharị Zcash ọhụrụ na YWallet.

Ọ bụrụ na i nweela ihe e ji eweghachite ego Zcash sitere na YWallet, weghachi ya na Zkool site n’iji ụzọ mkpụrụ mgbake/igodo a na-akwado nke dị n’elu.

## Ibe ndị metụtara ya

- [e-akpa ego](/using-zcash/wallets) - ụdị e-akpa ego ndị a na-elekọta na ịdị njikere ha maka Ironwood, tinyere Argos
- [Ironwood](/zcash-tech/ironwood) - ihe mmelite ahụ gbanwere na ihe mere ego ji akwaga
- [memo](/using-zcash/memos) - otu memo e zoro ezo si arụ ọrụ
- [viewing key](/zcash-tech/viewing-keys) - ohere ịgụ naanị ya, na-enweghị ikike imefu ego
- [node e-akpa ego dị mfe](/zcash-tech/lightwallet-nodes) - ebe njedebe ọha nke lightwalletd Argos nwere ike iji
- [Argos ntuziaka onye ọrụ](https://argos.sovright.com/guide.html) - ntuziaka usoro gọọmentị sitere na Sovright
- [Naomi Brockwell banyere ngwá ọrụ mgbake](https://x.com/naomibrockwell/status/2079146521405333526) - ntuziaka usoro nke Argos na nkọwa gbasara mgbake ndị ọkachamara
