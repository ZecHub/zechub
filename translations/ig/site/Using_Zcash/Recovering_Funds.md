# Zcash Mweghachi Ego E-Akpa Ego

> **NU7 malitere ịrụ ọrụ na Mainnet na November 6, 2026 (UTC), na block 3,543,405.** Ọ naghị ekwe ka e jiri ụdị Azụmahia 4 mee ihe ([ZIP 2003](https://zips.z.cash/zip-2003)), ego Sprout nwekwara ike imefu naanị na Azụmahia ụdị 4, ya mere ụzọ mbufe si na pool Sprout ochie apụtaghị na ọ ka na-arụ ọrụ.
>
> **Sprout aghọọla ihe a kpọchiri akpọchi.** Ngwá ọrụ ndị dị adị enweghịzi ike ịkwaga ego Sprout na Sapling, adreesị ndị a na-ahụ anya, ma ọ bụ ebe ọzọ ọ bụla. ZIP 2003 anaghị erepịa ego Sprout ma na-ahapụ ohere ka e nwee ụzọ mweghachi n’ọdịnihu, mana ugbu a e nwebeghị atụmatụ maka ya. Ọ bụrụ na ị nwere igodo Sprout, debe ha n’ebe nchekwa.

Ụzọ mweghachi ga-arụ ọrụ dabere n’ihe ị ka nwere na ebe ego ahụ dị. Mkpụrụ mgbake, igodo ego, viewing key, na faịlụ e-akpa ego abụghị otu ihe a pụrụ iji dochie ibe ya. Mkpụrụ mgbake nwere ike iwepụta igodo e-akpa ego maka ọtụtụ e-akpa ego, mana ọ naghị edochi igodo ochie ọ bụla ma ọ bụ faịlụ e-akpa ego niile. Viewing key nwere ike igosi ọrụ nke nke e chebere echebe, mana ọ nweghị ikike inye iwu ka e mefu ego.

## Nchekwa na ibu ọrụ

Ọ dị ezigbo mkpa ka ndị ọrụ ghọta ihe egwu dị n’iji igodo nzuzo eme ihe ma chebe igodo ndị a ka ndị na-enweghị ikike ghara ịnweta ha. Nchekwa ego dabere n’ibu ọrụ onye ọrụ ichekwa igodo ego nke ya. Mweghachi chọrọ ikike imefu ego ziri ezi na ụzọ a ka na-akwado maka pool ahụ ji ego ahụ. Debe ihe eji eweghachi ya na nzuzo, ekekọrịtala Mkpuru mgbake, igodo ego, ma ọ bụ faịlụ e-akpa ego na onye ọ bụla ị na-atụkwasịghị obi.

## Malite n’ihe ị nwere

> **Tupu ịmalite:** buru ụzọ chọpụta **ihe ị na-eweghachi na ihe eji eweghachi ya ka dị n’aka gị**. Mkpụrụ mgbake e-akpa ego nke oge a ma ọ bụ igodo ego na-abụghị nke Sprout nke a ka na-akwado nwere ike ịchọ naanị iweghachi ya dịka ọ na-adịkarị. Ihe ochie — dịka mkpụrụ mgbake Zecwallet Lite, `wallet.dat` ochie, ma ọ bụ igodo ego Sapling ma ọ bụ Sprout naanị ya — nwere ike ịchọ ụzọ mweghachi pụrụ iche.
>
> Ọ bụrụ na ị chere na ego ahụ dị na **Sprout**, kwenye na ị ka nwere ikike imefu ya tupu i tinye oge n’ọrụ mweghachi. Adreesị `zc...` ma ọ bụ naanị ihe e ji ele ya anaghị ezuru ịkwaga ego ahụ.
>
> **YWallet anaghịzi akwado Zcash kemgbe Ironwood.** Jiri **Zkool** maka iweghachi ihe nkịtị na-abụghị nke Sprout site na Mkpuru mgbake na igodo ndị a na-akwado. Jiri **Argos** 2.0.0 ma ọ bụ nke ọhụrụ karịa maka mweghachi Zecwallet Lite, faịlụ e-akpa ego ochie, na igodo ego Sapling naanị ha. Enweghị ike ịkwaga ego Sprout kemgbe NU7 (lee ndetu dị n’elu); Argos ka na-achọpụta ndekọ Sprout dị na faịlụ e-akpa ego, mana ọ naghị enyocha ma ọ bụ emefu ha ọzọ.
>
> Jiri tebụl dị n’okpuru dabere na **ihe i nwere n’ezie**, ọ bụghị ngwá ọrụ mweghachi i chetara na ị jiribu.

| Ihe ị nwere | Malite ebe a |
| --- | --- |
| Mkpụrụ mgbake ma ọ bụ **igodo ego na-abụghị nke Sprout** sitere na e-akpa ego nke oge a ma ọ bụ nke e lekọtara nso nso a, tinyere ihe ochie YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Viewing key naanị ya** | Zkool nwere ike ibubata viewing key ndị a na-akwado maka ịgụ naanị, mana viewing key enweghị ikike inye iwu maka imefu ego mweghachi. Chọta Mkpụrụ mgbake ma ọ bụ igodo ego kwekọrọ na ya. |
| Mkpụrụ **Zecwallet Lite** nwere okwu 24 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite ma ọ bụ zcashd `wallet.dat`, ma ọ bụ igodo ego Sapling naanị ya | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Jiri [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (November 13, 2026) ma ọ bụ nke ọhụrụ karịa: ọ bụ mbipụta NU7, ndị otu Argos na-arịọ ndị ji 1.6.1 na ndị nke ochie karịa ka ha kwalite tupu ha amalite sweep ọhụrụ ọ bụla. |
| Ihe Sprout (ego `zc...` dị na `wallet.dat`, ma ọ bụ igodo ego Sprout) | Ọ dịghị ngwá ọrụ nwere ike ịkwaga ya kemgbe NU7; lee ndetu dị n’elu ibe a. Debe ya n’ebe nchekwa. Ụzọ sidecar ochie dị na [ntuziaka zuru ezu](/research/zec-pool-migration/view) anaghịzi arụ ọrụ na Mainnet. |
| Enweghị Mkpụrụ mgbake ma ọ bụ igodo ego na-arụ ọrụ, mana e-akpa ego akpọchiri akpọchi, paswọọdụ echefuru, ma ọ bụ diski mebiri emebi | [Mweghachi ọkachamara](#professional-recovery-when-you-do-not-have-the-seed). Ezigala Mkpụrụ mgbake ma ọ bụ igodo ego na-arụ ọrụ n’aka onye kpọtụrụ gị n’enweghị i bu ụzọ rịọ ya. |

## Ego nke e chebere echebe ochie: Sprout, Sapling na Orchard

Ego ZEC ochie nke e chebere echebe nwere ike ịchọ ka e nyefee ya dịka akụkụ nke mweghachi. Ụzọ a ga-eso dabere na pool nke e chebere echebe ji ego ahụ ugbu a.

### Ụzọ a ga-eso maka pool nke ọ bụla

| Ego gị dị na | Ụzọ mbufe | Ihe ị ga-eme |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (enweghịzi ike ime ya) | Kemgbe NU7 malitere ịrụ ọrụ (block 3,543,405), enweghị ike ịkwaga ego Sprout na Mainnet; lee ndetu dị n’elu. Debe igodo ego `wallet.dat` ma ọ bụ Sprout gị n’ebe nchekwa. Argos 2.0.0 wepụrụ nyocha na imefu Sprout, ụzọ sidecar ochie ahụ na-adaberekwa na Azụmahia ụdị 4 nke NU7 anaghị ekwe. |
| **Sapling** | **Sapling → Ironwood** | Achọghị gburugburu mweghachi Sprout. Jiri e-akpa ego nke oge a nke nwere ike iweghachi ma ọ bụ mefu ego na akaụntụ Sapling gị kpọmkwem, ma wuo Azụmahia Ironwood. Nkwado Ironwood naanị ya apụtaghị na ọ na-akwado mweghachi Sapling ochie. |
| **Orchard** | **Orchard → Ironwood** | Orchard bụ naanị ụzọ isi pụọ. Jiri usoro mbufe Orchard-gaa-na-Ironwood dị n’ime e-akpa ego nke oge a dakọtara. Lee [Ego e nwetaghachiri na pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Usoro mkpebi nwere ajụjụ ise

1. **Ọ bụ Sprout?** Mkpụrụ mgbake naanị ya na-egosi ụzọ mweghachi Sapling/Orchard nke e ji eme ihe n’oge na-adịbeghị anya, ọ bụghị Sprout. Adreesị `zc...`, ma ọ bụ e-akpa ego e weghachiri nke na-egosi nguzozi Sprout, na-egosi Sprout.
2. **Kedu ihe eji eweghachi ya ka ị nwere?** Chọọ `wallet.dat`, kọmputa ochie ma ọ bụ datadir, ndabere `z_exportwallet`, ma ọ bụ igodo ego Sprout e wepụtara. Adreesị `zc...` naanị ya ezughị.
3. **Argos ka ọ bụ sidecar ochie?** Maka Sprout, ha abụọ anaghị arụ ọrụ kemgbe NU7: debe igodo ndị ahụ ma kwụsị ebe a. Maka ego Oha, Sapling ma ọ bụ Orchard dị na `wallet.dat`, Mkpụrụ mgbake ma ọ bụ faịlụ Zecwallet Lite, ma ọ bụ igodo ego Sapling naanị ya, jiri [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 ma ọ bụ nke ọhụrụ karịa.
4. **Ị nwere datadir zcashd nke mekọrịtara nke ọma, nke a na-ebipụbeghị?** Nke a dị mkpa naanị maka ụzọ sidecar ochie. Detuo data node dị adị naanị mgbe ị mechiri ya nke ọma; ma ọ bụghị ya, ntuziaka zuru ezu na-akọwa nhọrọ snapshot ma ọ bụ ịmalite site na efu.
5. **Ego ahụ ga-ejedebe ebee?** **Ironwood.** Sprout na-agafe na Sapling na mbụ n’ihi na e nweghị otu Azụmahia kpọmkwem nke si na Sprout gaa na Ironwood. Akwụsịla na Sapling.

### Ntuziaka Zuru Ezu Maka Mbufe Pool ZEC

Maka ntụaka mbufe zuru ezu, tinyere ụzọ mweghachi zuru ezu, iwu, ugwo, ihe achọrọ maka ngwaike, ihe gbasara Nzuzo, idozi nsogbu, na ndetu isi mmalite, gụọ ntuziaka zuru ezu.

**Mbipụta 1.1 · Emelitere na September 18, 2026**

[Gụọ Ntuziaka Zuru Ezu Maka Mbufe Pool ZEC na ZecHub](/research/zec-pool-migration/view)

## Mweghachi Ego site na Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) bụ Zcash nọchiri YWallet, onye mmepụta ya bụkwa otu onye. Ọ na-akwado ụzọ mweghachi Oha na nke oge a nke e chebere echebe, tinyere igodo Sapling ochie, mana **ọ naghị akwado Sprout**.

A kọwara ọnọdụ abụọ ebe a:

1. **Iweghachi akaụntụ** site na Mkpụrụ mgbake, igodo nzuzo, ma ọ bụ viewing key
2. **Ime sweep ego** site na e-akpa ego nke na-akwado naanị adreesị Oha

### 1) Iweghachi Akaụntụ

1. Wụnye Zkool site na [ibe mbipụta](https://github.com/hhanh00/zkool2/releases) ma mepee ya
2. Na **Account Manager** (ibe mbụ), pịa bọtịnụ **+** ka i ruo na ihuenyo **New Account**
3. Tinye **Account Name** iji mata akaụntụ a
4. Gbanye **Restore Account?**. Nke a ga-egosi oghere igodo na elu mmalite
5. Tapawa igodo gị n’ime **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool na-anabata Mkpụrụ mgbake, igodo nzuzo Sapling, igodo Oha gbatịrị agbatị, na viewing key ndị a na-akwado. Viewing key bụ naanị maka ịgụ ihe, ọ nweghịkwa ikike inye iwu ka e mefu ego.
6. Tinye **Birth Height** maka akaụntụ ochie. Zkool anaghị enyocha block tupu elu a, ya mere họrọ elu dị tupu ọrụ mbụ e-akpa ego ahụ ma ọ bụrụ na ị maghị. Ọ bụrụ na e debe birth height ka oge gafere, ọ nwere ike ime ka Azụmahia dị adị yie ka ọ na-efu.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Chekwaa akaụntụ ahụ, mesịa mekọrịta ya

### Iweghachi Mkpụrụ Mgbake sitere na E-Akpa Ego Ọzọ

Ọ bụrụ na mkpụrụ ahụ si n’e-akpa ego na-agbaso ZIP 316 — tinyere ZODL (nke a na-akpọbu Zashi), Zingo, ma ọ bụ zcashd — gbanye **Advanced Options** ma mee ka **Use Internal Change** rụọ ọrụ tupu ịchekwa.

ZIP 316 na-eji adreesị ime/change dị iche. Iweghachi otu n’ime akaụntụ ndị a n’enweghị **Use Internal Change** nwere ike ime ka ego mgbanwe yie ka ọ na-efu, n’agbanyeghị na ego ahụ ka dị.

E nwekwara oghere abụọ ọzọ n’okpuru **Advanced Options**:

- **Extra Passphrase (optional)**, naanị ma ọ bụrụ na e-akpa ego mbụ ji otu
- **Account Index**, ma ọ bụrụ na e-akpa ego mbụ nwere ọtụtụ akaụntụ n’otu mkpụrụ mgbake. Ego ahụ nwere ike ịdị n’okpuru index ọzọ

> **Ihe abụọ a na-apụta naanị mgbe e tinyere Mkpụrụ mgbake ziri ezi n’oghere Key.** Ọ bụrụ na oghere ahụ tọgbọ chakoo, ma ọ bụ nwee igodo nzuzo ma ọ bụ viewing key, Zkool na-egosi naanị **Use Internal Change** na **H/W Ledger**. Buru ụzọ tapawa Mkpụrụ mgbake, mesịa mepee Advanced Options.

### 2) Ime Sweep Ego Site na E-Akpa Ego Oha Naanị Ya

Ọ bụrụ na e-akpa ego ma ọ bụ akaụntụ ochie ahụ nwere naanị **ZEC Oha**, buru ụzọ weghachi akaụntụ ahụ, chọta adreesị Oha ọ bụla e jirila, mesịa bugharịa ego ahụ gaa n’ebe e chebere echebe nke oge a ị na-achịkwa. Echela na akara ngosi e-akpa ego ochie na-akwado naanị Oha mgbe niile; ụfọdụ ngwaahịa gbakwunyere nkwado e chebere echebe n’ụdị ndị e wepụtara ma emechaa.

1. Weghachi akaụntụ ahụ site n’iji usoro ndị dị n’elu
2. Mepee akaụntụ ahụ gaa na ibe **Receive Funds**
3. Pịa iko nchọta dị n’elu (**Find other transparent addresses**). E-akpa ego na-agbanwe adreesị, dịka Ledger na Exodus, na-emepụta ọtụtụ adreesị Oha site n’otu Mkpụrụ mgbake, nke a na-achọtakwa ndị ji ego
4. **Tọgharịa akaụntụ ahụ ma mekọrịta ya ọzọ.** Adreesị ndị a chọtara ọhụrụ na-enweta nguzozi ha naanị na nyocha na-esote, ya mere ma ị gafee nzọụkwụ a, ọ ga-adị ka sweep ahụ ahụghị ihe ọ bụla
5. Gaa na ibe **Send**. N’akụkụ nguzozi, ị ga-ahụ bọtịnụ akara ngosi atọ. Ha enweghị aha e dere, ya mere tinye ntụaka n’elu ha ma ọ bụ pịa ma jide ha ka ị hụ aha ha:
   - **Shield One** (ọta e sere naanị ahịrị ya) na-ebufe otu adreesị Oha n’otu oge
   - **Shield All** (ọta jupụtara) na-ebufe ihe niile sitere na adreesị Oha niile otu mgbe
   - **Unshield All** (mkpọchi mepere emepe) na-eme nke ọzọ, na-ebuga ego n’adreesị Oha

> **Shield One bụ nhọrọ Nzuzo ka mma.** Ijikọta ọtụtụ adreesị n’otu Azụmahia na-eme ka ọha mara na ha bụ nke otu onye. Zkool n’onwe ya na-adọ aka ná ntị banyere nke a tupu ọ malite Shield All.

6. Nyochaa Azụmahia ahụ ma zipụ ya

Unshield All bara uru mgbe a na-ewepụ ego gaa na exchange nke na-anabata naanị adreesị Oha. Bọtịnụ shielding na-apụta naanị ma akaụntụ ahụ nwere adreesị nke e chebere echebe; Unshield All na-apụta naanị ma o nwere adreesị Oha.

## Zecwallet Lite na mweghachi e-akpa ego ochie site na Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) anaghịzi enweta mmezi, echekwakwara ebe nchekwa koodu ya dị ka ihe ochie. Ụzọ o si ewepụta mkpụrụ mgbake dị iche na nhazi e-akpa ego nke oge a na-eji, ya mere ibubata otu mkpụrụ mgbake ahụ n’e-akpa ego nke oge a nwere ike ime ka a ghara ịhụ ego dị na adreesị ndị ọzọ Zecwallet Lite wepụtara. [Argos](https://argos.sovright.com), nke sitere na Sovright, bụ ebe ọrụ mweghachi na kọmputa nke e wuru maka nke a na ọnọdụ mweghachi ochie ndị ọzọ.

Argos na-agụ Mkpụrụ mgbake na faịlụ e-akpa ego Zecwallet Lite, zcashd `wallet.dat`, na igodo ego gbatịrị agbatị Sapling naanị ha, ma weghachite ego Oha, Sapling na Orchard sitere na ha. Kemgbe 2.0.0, ọ naghịzi enyocha ma ọ bụ emefu Sprout: mgbe faịlụ e-akpa ego nwere ndekọ Sprout, Argos na-achọpụta ha, kọwaa mmachi NU7, ma weghachite igodo ndị ọzọ. Argos bụ ngwá ọrụ mweghachi, ọ bụghị e-akpa ego a na-eji kwa ụbọchị: nyochaa ihe ndị e si nweta ya na kọmputa gị, mee nyocha, mesịa bufee ego ahụ n’e-akpa ego a ka na-elekọta nke ị na-achịkwa.

Least Authority [nyochara](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) ngwá ọrụ ahụ. Mweghachi n’onwe ya anaghị akwụ ụgwọ. Onyinye afọ ofufo nye Sovright nwere ike ịpụta mgbe a na-eme sweep.

> **Edetinyela Mkpụrụ mgbake na weebụsaịtị.** Saịtị Argos bụ naanị ebe a na-ebudata ngwá ọrụ na [ntuziaka onye ọrụ](https://argos.sovright.com/guide.html). Igodo na-anọ n’ime ngwa kọmputa nke e binyere aka na ya. A na-enyocha ya na kọmputa gị site na checksum BIP-39. Oghere Mkpụrụ mgbake na-ekpochapụ onwe ya ozugbo nyocha malitere. Onye ọ bụla zitere gị ozi na-arịọ Mkpụrụ mgbake ahụ “iji nyere gị aka iweghachi ego gị” na-anwa ịghọgbu gị.

### Tupu imepe Argos

1. Budata ngwa kọmputa ahụ site na saịtị [Argossaịtị](https://argos.sovright.com) ma ọ bụ ibe mbipụta [GitHub](https://github.com/sovright/argos/releases). Nyochaa checksum ma ọ bụ signature mgbe e bipụtara ha.
2. Jiri **Argos 2.0.0 ma ọ bụ nke ọhụrụ karịa**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (November 13, 2026) na-emelite nhazi consensus maka NU7, tinyere ịhọrọ alaka Azụmahia, oge ọ ga-agwụ na oke omume e chebere echebe, ma kewaa sweep buru ibu gaa n’otu dị iche iche. Ndị ji 1.6.1 na ndị nke ochie karịa kwesịrị ịkwalite tupu ha amalite sweep ọhụrụ ọ bụla. Ọ bụrụ na mweghachi kwụsịrị n’ụdị ochie, debe e-akpa ego mbụ na data mweghachi ochie: imelite ya anaghị eme ka Azụmahia e binyere aka na mbụ dị irè. Lelee ọnọdụ Azụmahia e chekwara, mesịa mee nyocha ọhụrụ ma nyochaa atụmatụ ahụ tupu i megharịa sweep.
3. Rụọ ọrụ na kọmputa ị tụkwasịrị obi. Ọ ka mma iji nzobe diski dum. Ekerela ihuenyo mgbe Mkpụrụ mgbake, passphrase, ma ọ bụ igodo ego pụtara.
4. Kwadebe Unified Address ebe ego ga-aga, site na e-akpa ego a ka na-elekọta nke ị na-achịkwa, dịka [ZODL](https://zodl.com/). Kwenye na adreesị ahụ ziri ezi n’e-akpa ego ahụ tupu ịtapawa ya na Argos.

### Mweghachi Mkpụrụ Mgbake

1. Mepee Argos ma họrọ **I have my 24-word seed phrase**. Mweghachi mkpụrụ mgbake achọghị faịlụ e-akpa ego.
2. Tapawa Mkpụrụ mgbake ahụ ma pịa **Validate seed**. Ọ bụrụ na o kwuo na mkpụrụ mgbake ahụ ziri ezi, gaa n’ihu.
3. Tinye **birth block height**, ma ọ bụ oge kacha nso i chere e kere e-akpa ego ahụ. Ịhọrọ elu nke dịbu tupu oge ahụ na-ewe ogologo oge karịa, mana ọ ka mma karịa ịkọ elu gafere oge ahụ.
4. N’okpuru njikwa sava, jiri nhọrọ sava dị ugbu a, ma ọ bụ tinye URL lightwalletd. A na-anwale URL ndị e ji rịkọm kewaa n’usoro ha si bịa. Ihe atụ ọha:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Tapawa Unified Address ebe ego ga-aga.
6. Pịa **start scan**. Nke a nwere ike iwe nkeji ole na ole ma ọ bụ ụbọchị ole na ole dabere na elu ụbọchị ọmụmụ. Ị nwere ike mechie ma mepee otu ebe ọrụ ahụ ọzọ; nyocha ahụ ga-aga n’ihu.
7. Mgbe nyocha ahụ gwụchara, nyochaa nguzozi, atụmatụ ugwo, na ebe ego ga-aga, mesịa pịa **sweep**.

Izipụ sweep na blockchain enweghị ike ịgbanwe ya. Debe faịlụ e-akpa ego mbụ ruo mgbe e bubatara ego sitere na pool niile dị mkpa ma e-akpa ego ebe ego na-aga gosi ego a tụrụ anya ya. Mgbe mweghachi gwụchara, hapụ iji nzuzo ochie eme ihe kama ịnọgide na-eji ha maka ọrụ ọhụrụ.

### Faịlụ E-Akpa Ego na Igodo Naanị Ha

Na ihuenyo nnabata, **I have a wallet file** na-agụnye faịlụ Zecwallet Lite, zcashd `wallet.dat`, ma ọ bụ igodo ego gbatịrị agbatị Sapling naanị ha. Enweghị ike ime sweep igodo ego Sprout naanị ha ọzọ (lee ndetu [Sprout](#sprout-notes)).

Argos na-agụ faịlụ e-akpa ego n’agbanweghị ha. Ọ bụrụ na e zoro faịlụ e-akpa ego ahụ ezo, tinye passphrase mgbe a jụrụ gị; a na-eji ya n’ime ebe nchekwa kọmputa, anaghị edekwa ya na diski. Nyochaa ọnụọgụ igodo Oha, Sapling, na Sprout tupu ịmalite nyocha.

Anaghị anabata viewing key maka sweep n’ihi na ha enweghị ikike inye iwu ka e mefu ego.

### Ndetu Sprout

Argos 1.x nwere ike ịchọ note Sprout ma mee sweep ha gaa na Sapling. NU7 anaghị ekwe Azụmahia ụdị 4, nke bụ naanị usoro nwere ike imefu ego Sprout, ya mere [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) wepụrụ nyocha na imefu Sprout. Ibugata e-akpa ego ka na-achọpụta ndekọ Sprout ma kọwaa mmachi ahụ ka ọ na-eweghachi igodo ndị a na-akwado.

Ọ bụrụ na ị nwere ego Sprout, debe `wallet.dat`, igodo ego Sprout na ebe nlele ọ bụla nwere ikike imefu nke Argos ochie dere. ZIP 2003 anaghị erepịa ego Sprout ma na-ahapụ ohere ka e nwee ụzọ mweghachi n’ọdịnihu, n’agbanyeghị na e nweghị atụmatụ maka ya.

## Ego enwetaghachiri na ọdọ mmiri Ironwood

Kemgbe nkwalite Ironwood (NU6.3) malitere ịrụ ọrụ na 28 Julaị 2026, ọdọ mmiri Orchard bụ naanị maka imefu ego. Enweghị uru ọhụrụ nwere ike ịbanye na ya, uru dịkwa na ya na-apụ site na turnstile banye na Ironwood.

Ọ bụrụ na ego enwetaghachiri dị na Orchard, jiri **usoro mbugharị arụnyere n’ime e-akpa ego dị ugbu a** bugharịa ya gaa na Ironwood. Orchard bụ naanị maka ịpụ apụ mgbe NU6.3 gasịrị.

Zkool 6.37.0 bụ nke dị ugbu a dịka na 12 Nọvemba 2026 ma na-akwado Ironwood. Jiri 6.35.0 ma ọ bụ nke ka ọhụrụ: ụdị ndị bu ya ụzọ amaghị ịdị elu block nke mmalite Mainnet nke NU7 (3,543,405), ya mere ha na-arụpụta Azụmahia maka iwu ndị dị tupu NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Nhazi mbugharị ya lekwasịrị anya na Nzuzo, mana ọ bụghị otu ihe na ịzọrọ na ọ dabara na ZIP 318. E-akpa ego ndị ọzọ dị ugbu a nwere ike iji mbugharị nke e haziri n’usoro dịka ZIP 318. Soro ihuenyo mbugharị dị ugbu a na ndetu mwepụta nke e-akpa ego awụnyere, kama imepụta ego ma ọ bụ usoro oge n’onwe gị.

Mbugharị e mere n’usoro nwere ike iji ọtụtụ Azụmahia, ya mere ngụkọta ugwo nwere ike ịkarị nke mbufe e mere otu ugboro.

> **A na-ahụ ego mbugharị n’ihu ọha.** Mgbe uru gafere turnstile, a na-ahụ ego ahụ na elu block n’agbanyeghị na adreesị onye zitere na onye natara ka bụ nke e chebere echebe. Mgbe Nzuzo dị mkpa, jiri iwu mbugharị nzuzo/nke e mere n’usoro arụnyere n’ime e-akpa ego, ma jiri Nzuzo n’ogo netwọk dịka Tor ma ọ bụ usoro Nzuzo ọzọ a tụkwasịrị obi mgbe o kwesịrị. Nzuzo netwọk nwere ike izochi njikọ adreesị IP gị; ọ naghị ezochi ego ọha gafere.

## Mgbake miri emi site na ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) bụ ọrụ mgbake Zingo Labs **nke a ka na-arụ ọrụ na ya**, nke lekwasịrị anya ugbu a na faịlụ e-akpa ego Zecwallet Lite na mbugharị n’etiti ụdị e-akpa ego. README ya na-atụzi ndị ọrụ chọrọ iweghachite ego ka ha jiri nhọrọ mbupụ **Zingolib**, ebe a ka na-arụ ọrụ iji gbasaa nkwado ZeWIF.

Were ya dịka ngwá ọrụ dị elu/maka ọnọdụ pụrụ iche, kama ụzọ mgbake ndabara. Maka mkpụrụ Zecwallet Lite nkịtị, faịlụ e-akpa ego, zcashd `wallet.dat`, na igodo imefu ego kwụụrụ onwe ya ndị ọ na-akwado, buru ụzọ nwaa Argos. Nyochaa ihe ọ bụla ZExCavator weghachitere n’ime e-akpa ego a na-elekọta tupu ịdabere na ya.

## Mgbake ọkachamara mgbe mkpụrụ adịghị gị

Ọ bụrụ na mkpụrụ ma ọ bụ igodo efuola, iweghachi onwe gị na sava nke gị enweghị ike ịmalite. Ụfọdụ ndị nọ n’ọnọdụ a na-eji ụlọ ọrụ mgbake ọkachamara maka okwuntughe e chefuru echefu, mmebi ngwaike, ma ọ bụ diski a na-apụghị ịgụ.

Ụzọ ahụ abụghị otu na iweghachi mkpụrụ ị ka nwere. Enyela onye ọ bụla mkpụrụ na-arụ ọrụ ma ọ bụrụ na ọ na-enye …iweghachiri gị ya…. Ụdị aghụghọ nke ọrụ a juru ebe niile.

[Unciphered](https://unciphered.com) bụ otu ụlọ ọrụ na-arụ ọrụ a n’ime ụlọ ọrụ ha, e kwukwara maka ha n’ebe dịka Wired. Ha bụ ọrụ mgbake crypto n’ozuzu, ọ bụghị ngwá ọrụ e mere kpọmkwem maka Zcash, ha na-akwụ ụgwọ maka ọrụ ahụ. ZecHub anaghị akwado ụlọ ọrụ mgbake ọ bụla. Ọ bụrụ na ị họrọ ụzọ a, nyochaa ngalaba weebụ gọọmentị ha n’onwe gị ma were onye ọ bụla zitere gị ozi nzuzo mbụ dịka onye aghụghọ.

Ọ bụrụ na mkpụrụ ma ọ bụ igodo imefu ego ka na-arụ ọrụ, jiri ụzọ mgbake nke onwe gị dịka Zkool ma ọ bụ Argos n’ime kọmputa nke gị malite.

## A naghị elekọta YWalletzi

YWallet bụ ngwá ọrụ mgbake a tụrụ aro na ibe a ogologo oge, ọtụtụ ntuziaka ochie ka na-atụ aka na ya.

Onye mmepụta ya kwuru ugbu a na YWallet anaghịzi akwado Zcash kemgbe mmelite Ironwood, ma na-atụzi ndị ọrụ Zcash gaa na **Zkool**, onye ga-anọchi ya a na-elekọta. Chekwaa mkpụrụ/igodo YWallet ochie, mana amalitela mbugharị Zcash ọhụrụ na YWallet.

Ọ bụrụ na ị nwere ihe mgbake Zcash sitere na YWallet, jiri ụzọ mkpụrụ/igodo a kwadoro n’elu weghachi ya na Zkool.

## Ibe ndị metụtara ya

- [e-akpa ego](/using-zcash/wallets) - ụdị e-akpa ego ndị a na-elekọta na njikere Ironwood ha, tinyere Argos
- [Ironwood](/zcash-tech/ironwood) - ihe mgbanwe ahụ gbanwere na ihe kpatara ego ji agafe
- [memo](/using-zcash/memos) - otu memo e zoro ezo si arụ ọrụ
- [Viewing Keys](/zcash-tech/viewing-keys) - ohere ịgụ naanị na-enweghị ikike imefu ego
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - ebe njedebe ọha lightwalletd Argos nwere ike iji
- [Argos akwụkwọ nduzi onye ọrụ](https://argos.sovright.com/guide.html) - nkuzi nzọụkwụ n'ọkwa gọọmentị sitere na Sovright
- [Naomi Brockwell na ngwá ọrụ mgbake](https://x.com/naomibrockwell/status/2079146521405333526) - nkuzi nzọụkwụ n'ọkwa Argos na ndetu gbasara mgbake ndị ọkachamara
