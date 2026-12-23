# Zcash Nlaghachi ego e-akpa ego

> **NU7 malitere ọrụ na Mainnet na November 6, 2026 (UTC), na block 3,543,405.** Ọ na-egbochi azụmahịa ụdị 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), ego Sprout nwekwara ike imefu naanị na azụmahịa ụdị 4, ya mere ụzọ mbugharị si na pool Sprout ochie anaghịzi arụ ọrụ.
>
> **Sprout adịla ka oyi kpọnwụrụ.** Ngwá ọrụ ndị dị ugbu a enweghịzi ike ibufe ego Sprout n'ime Sapling, Adreesị akpa ego Oha, ma ọ bụ ebe ọzọ a ga-eziga ya. ZIP 2003 anaghị ere ego Sprout ọkụ, ọ na-ahapụkwa ohere maka ụzọ mgbake n'ọdịnihu, mana e nweghị nke a na-eme atụmatụ ugbu a. Ọ bụrụ na i nwere igodo Sprout, debe ha n'ebe nchekwa.

Ụzọ mgbake ga-arụ ọrụ dabere n'ihe ị ka nwere na ebe ego ahụ dị. Mkpụrụ mgbake, Igodo ego, viewing key, na faịlụ e-akpa ego abụghị otu ihe, ha anaghị anọchi ibe ha. Mkpụrụ mgbake nwere ike imepụta igodo e-akpa ego maka ọtụtụ e-akpa ego, mana ọ naghị anọchi igodo ochie ma ọ bụ faịlụ e-akpa ego niile. Viewing key nwere ike igosi ọrụ nke e chebere echebe, mana ọ nweghị ikike inye aka imefu ego.

## Nchekwa na ibu ọrụ

Ọ dị ezigbo mkpa ka ndị ọrụ ghọta ihe egwu dị n'iji igodo nzuzo emekọrịta ihe, ma chekwaa igodo ndị a ka ndị na-enweghị ikike ghara iru ha. Nchekwa ego dabere n'ibu ọrụ onye ọrụ ịchekwa igodo nzuzo ya nke ọma. Mgbake chọrọ ikike imefu ego ziri ezi na ụzọ a ka na-akwado maka pool nke ji ego ahụ. Debe ihe mgbake na nzuzo, ekekọrịtala Mkpụrụ mgbake, Igodo ego, ma ọ bụ faịlụ e-akpa ego na onye ọ bụla ị na-atụkwasịghị obi.

## Malite n'ihe i nwere

> **Tupu ịmalite:** buru ụzọ chọpụta **ihe ị na-agbalị iweghachi na ihe mgbake ị ka nwere**. Mkpụrụ e-akpa ego dị ugbu a ma ọ bụ Igodo ego na-abụghị nke Sprout a na-akwado nwere ike ịchọ naanị iweghachi e-akpa ego dịka ọ na-adị. Ihe ochie — dị ka Mkpụrụ mgbake Zecwallet Lite, `wallet.dat` ochie, ma ọ bụ Igodo ego Sapling ma ọ bụ Sprout nke kwụụrụ onwe ya — nwere ike ịchọ ụzọ mgbake pụrụ iche.
>
> Ọ bụrụ na i chere na ego ahụ dị na **Sprout**, gosi na i ka nwere ikike imefu ya tupu i tinye oge n'ọrụ mgbake. Adreesị akpa ego `zc...` ma ọ bụ ihe ngosi naanị ezughị iji bugharịa ego ahụ.
>
> **YWallet anaghịzi akwado Zcash kemgbe Ironwood.** Jiri **Zkool** maka iweghachi e-akpa ego nkịtị na-abụghị nke Sprout site na mkpụrụ mgbake na igodo ndị a na-akwado. Jiri Argos 2.0.0 ma ọ bụ nke ọhụrụ karịa maka mgbake Zecwallet Lite, faịlụ e-akpa ego ochie, na Igodo ego Sapling nke kwụụrụ onwe ya. Enweghị ike ibugharị ego Sprout kemgbe NU7 (lee ihe edeturu n'elu); Argos ka na-achọpụta ndekọ Sprout dị na faịlụ e-akpa ego, mana ọ naghịzi enyocha ma ọ bụ emefu ha.

> Jiri tebụl dị n'okpuru dabere n'ihe **ị nwere n'ezie**, ọ bụghị ngwa mgbake ị chetara na ị ji.

| Ihe i nwere | Malite ebe a |
| --- | --- |
| Mkpụrụ mgbake ma ọ bụ **Igodo ego na-abụghị nke Sprout** nke sitere na e-akpa ego dị ugbu a ma ọ bụ nke e lekọtara n'oge na-adịbeghị anya, gụnyere ihe ochie YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Viewing key naanị** | Zkool nwere ike ibubata viewing key ndị a na-akwado maka ịgụ naanị, mana viewing key enweghị ike inye ikike imefu ego mgbake. Chọta Mkpụrụ mgbake ma ọ bụ Igodo ego kwekọrọ. |
| Mkpụrụ mgbake **Zecwallet Lite** nwere mkpụrụokwu 24 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite ma ọ bụ zcashd `wallet.dat`, ma ọ bụ Igodo ego Sapling nke kwụụrụ onwe ya | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Jiri [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (November 13, 2026) ma ọ bụ nke ọhụrụ karịa: nke a bụ mwepụta NU7, ndị otu Argos na-arịọ ndị ọrụ nke 1.6.1 na nke ochie karịa ka ha kwalite tupu ha eme sweep ọhụrụ ọ bụla. |
| Ihe Sprout (nnweta `zc...` dị na `wallet.dat`, ma ọ bụ Igodo ego Sprout) | Ọ nweghị ngwa nwere ike ibugharị ya kemgbe NU7; lee ihe edeturu n'elu ibe a. Debe ya n'ebe nchekwa. Ụzọ sidecar ochie dị na [ntuziaka zuru ezu](/research/zec-pool-migration/view) anaghịzi arụ ọrụ na Mainnet. |
| Enweghị Mkpụrụ mgbake ma ọ bụ Igodo ego na-arụ ọrụ, mana i nwere ngwaọrụ akpọchiri akpọchi, paswọọdụ echefuru echefu, ma ọ bụ diski mebiri emebi | [Mgbake ọkachamara](#professional-recovery-when-you-do-not-have-the-seed). Ezipụla Mkpụrụ mgbake ma ọ bụ Igodo ego na-arụ ọrụ n'aka onye zitere gị ozi n'amaghị ama. |

## Ego ochie nke e chebere echebe: Sprout, Sapling na Orchard

Ego ZEC ochie nke e chebere echebe nwere ike ịchọ ịkwaga dịka akụkụ nke mgbake. Ụzọ a ga-esi aga dabere na pool e chebere echebe nke ji ego ahụ ugbu a.

### Ụzọ maka pool nke ọ bụla

| Ego gị dị na | Ụzọ mbugharị | Ihe ị ga-eme |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (enweghịzi ike ime) | Kemgbe NU7 malitere ọrụ (block 3,543,405), enweghị ike ibugharị ego Sprout na Mainnet; lee ihe edeturu n'elu. Debe Igodo ego `wallet.dat` ma ọ bụ Sprout gị n'ebe nchekwa. Argos 2.0.0 wepụrụ nyocha na imefu Sprout, ụzọ sidecar ochie na-adaberekwa n'azụmahịa ụdị 4 nke NU7 na-egbochi. |
| **Sapling** | **Sapling → Ironwood** | Achọghị gburugburu mgbake Sprout. Jiri e-akpa ego dị ugbu a nke nwere ike iweghachi ma ọ bụ imefu akaụntụ Sapling nke gị, ma mepụta azụmahịa Ironwood. Nkwado Ironwood naanị ya egosighị na ọ na-akwado mgbake nke Sapling ochie. |
| **Orchard** | **Orchard → Ironwood** | Orchard bụ maka isi na ya pụọ naanị. Jiri usoro mbugharị Orchard-gaa-na-Ironwood nke dị n'ime e-akpa ego dị ugbu a nke dakọtara. Lee [Ego e weghachiri na pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Usoro mkpebi ajụjụ ise

1. **Ọ bụ Sprout?** Mkpụrụ mgbake naanị ya na-egosi ụzọ mgbake nke oge Sapling/Orchard mechara, ọ bụghị Sprout. Adreesị `zc...`, ma ọ bụ e-akpa ego e weghachiri nke na-egosi nnweta Sprout, na-egosi Sprout.
2. **Kedu ihe mgbake i nwere?** Chọọ `wallet.dat`, kọmputa ochie ma ọ bụ datadir, ndabere `z_exportwallet`, ma ọ bụ Igodo ego Sprout e wepụrụ na ya. Adreesị `zc...` naanị ya ezughị.
3. **Argos ka ọ bụ sidecar ochie?** Maka Sprout, ha abụọ anaghị arụ ọrụ kemgbe NU7: debe igodo ndị ahụ ma kwụsị ebe a. Maka ego Oha, ma ọ bụ ego Sapling ma ọ bụ Orchard dị na `wallet.dat`, Mkpụrụ mgbake Zecwallet Lite ma ọ bụ faịlụ, ma ọ bụ Igodo ego Sapling nke kwụụrụ onwe ya, jiri [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 ma ọ bụ nke ọhụrụ karịa.
4. **Ị nwere datadir zcashd nke emekọrịtara, nke a na-ebipụghị?** Nke a dị mkpa naanị maka ụzọ sidecar ochie. Detuo data node dị ugbu a naanị mgbe ị mechiri ya nke ọma; ma ọ bụghị ya, ntuziaka zuru ezu na-akọwa nhọrọ snapshot na nke ịmalite site na mbụ.
5. **Ebee ka ego ahụ ga-ejedebe?** **Ironwood.** Sprout na-agafe na Sapling mbụ n'ihi na e nweghị otu azụmahịa kpọmkwem Sprout-gaa-na-Ironwood. Akwụsịla na Sapling.

### Ntuziaka zuru ezu maka mbugharị Pool ZEC

Maka ntụaka mbugharị zuru ezu, gụnyere ụzọ mgbake zuru ezu, iwu, ugwo, ihe achọrọ maka ngwaike, echiche gbasara Nzuzo, idozi nsogbu, na ndetu isi mmalite, gụọ ntuziaka zuru ezu.

**Ụdị 1.1 · Emelitere September 18, 2026**

[Gụọ ntuziaka zuru ezu maka mbugharị Pool ZEC na ZecHub](/research/zec-pool-migration/view)

## Mgbake ego site na Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) bụ onye nọchiri YWallet nke Zcash ma otu onye mmepụta ahụ na-elekọta ya. Ọ na-akwado ụzọ mgbake Oha na nke ọgbara ọhụrụ e chebere echebe, gụnyere igodo Sapling ochie, mana **ọ naghị akwado Sprout**.

A kọwara ọnọdụ abụọ ebe a:

1. **Iweghachi akaụntụ** site na Mkpụrụ mgbake, Igodo ego nzuzo, ma ọ bụ viewing key
2. **Ime sweep ego** site na e-akpa ego nke kwadoro naanị Adreesị akpa ego Oha

### 1) Iweghachi Akaụntụ

1. Wụnye Zkool site na [ibe mwepụta](https://github.com/hhanh00/zkool2/releases) ma mepee ya
2. Na **Account Manager** (ibe isi), pịa bọtịnụ **+** ka i ruo n'ibe **New Account**
3. Tinye **Account Name** iji mata akaụntụ a
4. Gbanye **Restore Account?**. Nke a ga-egosi mpaghara igodo na ịdị elu mmalite
5. Tapawa igodo gị na **Key (Seed Phrase, Private Key, ma ọ bụ Viewing Key)**. Zkool na-anabata Mkpụrụ mgbake, igodo nzuzo Sapling, igodo ogologo Oha, na viewing key ndị a na-akwado. Viewing key bụ maka ịgụ naanị, ọ nweghịkwa ikike inye aka imefu ego.
6. Tinye **Birth Height** maka akaụntụ ochie. Zkool anaghị enyocha block tupu ịdị elu a, ya mere họrọ ịdị elu dị tupu ọrụ mbụ e-akpa ego ahụ ma ọ bụrụ na i maghị. Ịtinye birth height nke gafere oge nwere ike ime ka azụmahịa dị adị yie ka ọ furu efu.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Chekwaa akaụntụ ahụ, mezie ya ka ọ mekọrịta

### Iweghachi Mkpụrụ mgbake sitere na e-akpa ego ọzọ

Ọ bụrụ na Mkpụrụ mgbake ahụ sitere na e-akpa ego na-agbaso ZIP 316 — gụnyere ZODL (nke a na-akpọbu Zashi), Zingo, ma ọ bụ zcashd — gbanye **Advanced Options** ma mee ka **Use Internal Change** rụọ ọrụ tupu ịchekwa.

ZIP 316 na-eji Adreesị akpa ego ime/mgbanwe dị iche. Iweghachi otu n'ime akaụntụ ndị a n'ejighị **Use Internal Change** nwere ike ime ka ego mgbanwe yie ka ọ furu efu n'agbanyeghị na ego ahụ ka dị.

Enwere mpaghara abụọ ọzọ n'okpuru **Advanced Options**:

- **Extra Passphrase (optional)**, ma ọ bụrụ naanị na e-akpa ego mbụ ji ya
- **Account Index**, ma ọ bụrụ na e-akpa ego mbụ nwere ọtụtụ akaụntụ n'otu Mkpụrụ mgbake. Ego ahụ nwere ike ịdị n'okpuru index ọzọ

> **Abụọ ndị a na-apụta naanị mgbe Mkpụrụ mgbake ziri ezi dị na mpaghara Key.** Mgbe mpaghara ahụ tọgbọ chakoo, ma ọ bụ nwee igodo nzuzo ma ọ bụ viewing key, Zkool na-egosi naanị **Use Internal Change** na **H/W Ledger**. Buru ụzọ tapawa Mkpụrụ mgbake, mezie mepee Advanced Options.

### 2) Ime Sweep Ego site na E-akpa Ego Oha Naanị

Ọ bụrụ na e-akpa ego ma ọ bụ akaụntụ ochie ahụ nwere naanị **ZEC Oha**, buru ụzọ weghachi akaụntụ ahụ, chọta Adreesị akpa ego Oha niile ejirila, mezie bugharịa ego ahụ gaa n'ebe e-akpa ego e chebere echebe dị ugbu a nke gị na-achịkwa. Echela na akara ngosi e-akpa ego ochie na-egosi na ọ na-akwado naanị Oha; ụfọdụ ngwaahịa malitere ịkwado nke e chebere echebe n'ụdị ọhụrụ ha.

1. Weghachi akaụntụ ahụ site na usoro ndị dị n'elu
2. Mepee akaụntụ ahụ ma gaa n'ibe **Receive Funds**
3. Pịa iko na-ebuli ihe dị n'elu (**Find other transparent addresses**). E-akpa ego na-agbanwe Adreesị akpa ego, dị ka Ledger na Exodus, na-emepụta ọtụtụ Adreesị akpa ego Oha site na otu Mkpụrụ mgbake, ihe a na-achọtakwa ndị nwere ego
4. **Tọgharịa ma mekọrịta akaụntụ ahụ ọzọ.** Adreesị ndị a chọtara ọhụrụ na-enweta nnweta ha naanị na nyocha na-esote, ya mere ịwụfe nzọụkwụ a na-eme ka o yie ka sweep ahụ ahụghị ihe ọ bụla
5. Gaa n'ibe **Send**. N'akụkụ nnweta ahụ, ị ga-ahụ bọtịnụ akara ngosi atọ. Ha enweghị aha ederede, ya mere jide òké n'elu ha ma ọ bụ pịa ma jide ka i hụ aha ha:
   - **Shield One** (ọta a tụrụ ahịrị gburugburu) na-ebufe otu Adreesị akpa ego Oha n'otu oge
   - **Shield All** (ọta jupụtara) na-ebufe ihe niile sitere na Adreesị akpa ego Oha niile n'otu oge
   - **Unshield All** (mkpọchi mepere emepe) na-eme nke ọzọ, banye n'Adreesị akpa ego Oha

> **Shield One bụ nhọrọ Nzuzo ka mma.** Ichekwa ọtụtụ Adreesị akpa ego n'otu azụmahịa na-ejikọta ha n'ihu ọha dị ka nke otu onye. Zkool na-adọ aka ná ntị banyere nke a tupu ọ rụọ Shield All.

6. Nyochaa azụmahịa ahụ ma ziga ya

Unshield All bara uru mgbe a na-ewepụ ego gaa na exchange nke na-anabata naanị Adreesị akpa ego Oha. Bọtịnụ ichekwa ego na-apụta naanị ma ọ bụrụ na akaụntụ ahụ nwere Adreesị akpa ego e chebere echebe, Unshield All apụta naanị ma ọ bụrụ na o nwere Adreesị akpa ego Oha.

## Zecwallet Lite na mgbake e-akpa ego ochie site na Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) anaghịzi elekọta ya, ebe nchekwa koodu ya echekwara ma mechie. Usoro o si emepụta igodo dị iche na nke e-akpa ego dị ugbu a ji, ya mere ibubata otu Mkpụrụ mgbake ahụ n'e-akpa ego ọgbara ọhụrụ nwere ike ime ka ego dị na Adreesị akpa ego ndị ọzọ Zecwallet Lite mepụtara ghara ịpụta. [Argos](https://argos.sovright.com), nke sitere na Sovright, bụ ebe ọrụ mgbake desktọpụ e wuru maka nke a na ọnọdụ mgbake ochie ndị ọzọ.

Argos na-agụ Mkpụrụ mgbake na faịlụ e-akpa ego Zecwallet Lite, zcashd `wallet.dat`, na igodo imefu ego Sapling nwere ogologo nke kwụụrụ onwe ha, ọ na-eweghachikwa ego Oha, Sapling na Orchard site na ha. Kemgbe 2.0.0, ọ naghịzi enyocha ma ọ bụ emefu Sprout: mgbe faịlụ e-akpa ego nwere ndekọ Sprout, Argos na-achọpụta ha, kọwaa mgbochi NU7, ma weghachite igodo ndị ọzọ. Argos bụ ngwa mgbake, ọ bụghị e-akpa ego a na-eji kwa ụbọchị: nyochaa ihe isi mmalite ahụ n'ime kọmputa gị, mee nyocha, mezie sweep ego ahụ n'ime e-akpa ego a na-elekọta nke gị na-achịkwa.

Least Authority [nyochara](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) ngwa ahụ. Mgbake n'onwe ya bụ n'efu. Enwere ike inye onyinye nhọrọ nye Sovright mgbe a na-eme sweep.

> **Edepụtala Mkpụrụ mgbake n'weebụsaịtị.** Saịtị Argos bụ naanị maka nbudata na [ntuziaka onye ọrụ](https://argos.sovright.com/guide.html). Igodo na-anọ n'ime ngwa desktọpụ e ji signature bịanye aka. A na-enyocha ya n'ime kọmputa megide checksum BIP-39. A na-ehichapụ mpaghara Mkpụrụ mgbake ozugbo nyocha malitere. Onye ọ bụla zitere gị ozi na-arịọ Mkpụrụ mgbake ahụ …ka o nyere gị aka iweghachi ego gị… na-achọ ịghọgbu gị.

### Tupu imepe Argos

1. Budata ngwa desktọpụ site na [saịtị Argos](https://argos.sovright.com) ma ọ bụ ibe mwepụta [GitHub](https://github.com/sovright/argos/releases). Nyochaa checksums ma ọ bụ signatures mgbe e bipụtara ha.
2. Jiri **Argos 2.0.0 ma ọ bụ nke ọhụrụ karịa**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (November 13, 2026) na-emelite usoro consensus maka NU7, gụnyere ịhọrọ ngalaba azụmahịa, oge ngafe na oke ihe e chebere echebe, ma na-ekewa sweep buru ibu n'ọtụtụ akụkụ. Ndị ọrụ nke 1.6.1 na nke ochie karịa kwesịrị ịkwalite tupu ha eme sweep ọhụrụ ọ bụla. Ọ bụrụ na mgbake kwụsịrị n'ụdị ochie, debe e-akpa ego mbụ na data mgbake ochie: imelite anaghị eme ka azụmahịa e binyere aka n'oge gara aga bụrụ nke ziri ezi. Lelee ọnọdụ azụmahịa echekwara, mezie mee nyocha ọhụrụ ma nyochaa atụmatụ ahụ tupu i mee sweep ọzọ.
3. Jiri kọmputa ị tụkwasịrị obi. Ọ ka mma iji Nzobe ederede diski niile. Ekekọrịtala ihuenyo mgbe Mkpụrụ mgbake, passphrase, ma ọ bụ Igodo ego pụtara.
4. Kwadebe Unified Address ebe aga, nke sitere na e-akpa ego a na-elekọta nke gị na-achịkwa, dịka [ZODL](https://zodl.com/). Gosi adreesị ahụ n'ime e-akpa ego ahụ tupu i tapawa ya na Argos.

### Mgbake mkpụrụ mgbake

1. Mepee Argos ma họrọ **I have my 24-word seed phrase**. Mgbake mkpụrụ mgbake achọghị faịlụ e-akpa ego.
2. Tapawa Mkpụrụ mgbake ahụ ma pịa **Validate seed**. Ọ bụrụ na ọ sị na Mkpụrụ mgbake ahụ ziri ezi, gaa n'ihu.
3. Tinye **birthday block height**, ma ọ bụ atụmatụ kacha nso nke mgbe e mepụtara e-akpa ego ahụ. Ịhọrọ ịdị elu dị tupu oge ahụ na-ewe oge karịa mana ọ dị nchebe karịa ịkọ ụbọchị gafere.
4. N'okpuru njikwa sava, jiri ntọala sava dị ugbu a, ma ọ bụ tinye URL lightwalletd. A na-anwale URL ndị e kewara na rikoma n'usoro ha. Ihe atụ ọha:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Tapawa Unified Address ebe aga.
6. Pịa **start scan**. Nke a nwere ike iwe nkeji ole na ole ma ọ bụ ụbọchị dabere na birthday height. Ị nwere ike ịkwụsị ma mepee otu ebe ọrụ ahụ ọzọ; nyocha ahụ ga-amalitekwa ebe ọ kwụsịrị.
7. Mgbe nyocha ahụ gwụchara, nyochaa nnweta, atụmatụ ugwo, na ebe aga, mezie pịa **sweep**.

Izipụ sweep bụ ihe a na-apụghị ịtụgharị azụ. Debe faịlụ e-akpa ego mbụ ruo mgbe e mere sweep pool niile dị mkpa, e-akpa ego ebe aga gosikwara ego a tụrụ anya ya. Mgbe mgbake zuru ezu, kwụsị iji ihe nzuzo ochie eme ihe ọhụrụ.

### Faịlụ e-akpa ego na igodo kwụụrụ onwe ha

N'ihuenyo nnabata, **I have a wallet file** na-ezo aka na faịlụ Zecwallet Lite, zcashd `wallet.dat`, ma ọ bụ Igodo ego Sapling nwere ogologo nke kwụụrụ onwe ha. Enweghịzi ike ime sweep site na Igodo ego Sprout kwụụrụ onwe ha (lee ihe edeturu [Sprout](#sprout-notes)).

Argos na-agụ faịlụ e-akpa ego n'agbanweghị ha. Ọ bụrụ na e tinyere nzuzo na e-akpa ego ahụ, tinye passphrase mgbe a jụrụ gị; a na-eji ya n'ime ebe nchekwa nwa oge, edeghịkwa ya na diski. Nyochaa ọnụ ọgụgụ igodo Oha, Sapling, na Sprout tupu ịmalite nyocha.

A naghị anabata viewing key maka sweep n'ihi na ha enweghị ikike imefu ego.

### Ihe edeturu Sprout

Argos 1.x nwere ike ịchọ note Sprout ma mee sweep ha n'ime Sapling. NU7 na-egbochi azụmahịa ụdị 4, naanị usoro nwere ike imefu ego Sprout, ya mere [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) wepụrụ nyocha na imefu Sprout. Ibugata e-akpa ego ka na-achọpụta ndekọ Sprout ma kọwaa mgbochi ahụ ka ọ na-eweghachite igodo ndị a na-akwado.

Ọ bụrụ na i nwere ego Sprout, debe `wallet.dat`, Igodo ego Sprout na checkpoint ọ bụla nwere ike imefu ego nke Argos ochie dere. ZIP 2003 anaghị ere ego Sprout ọkụ, ọ na-ahapụkwa ohere maka ụzọ mgbake n'ọdịnihu, ọ bụ ezie na e nweghị nke a na-eme atụmatụ.

## Ego ndị a chọtara na pool Ironwood

Kemgbe mmelite Ironwood (NU6.3) malitere ịrụ ọrụ na 28 Julaị 2026, pool Orchard na-enye ohere imefu ego naanị. Enweghị uru ọhụrụ nwere ike ịbanye na ya, uru dịkwa n'ime ya na-apụ site na turnstile gaa na Ironwood.

Ọ bụrụ na ego ndị a chọtara dị na Orchard, jiri **usoro mbugharị arụnyere n'ime e-akpa ego dị ugbu a** kwaga ha na Ironwood. Orchard na-enye ohere ịwepụ ego naanị kemgbe NU6.3.

Zkool 6.37.0 bụ ụdị dị ugbu a dị ka ọ dị na 12 Nọvemba 2026 ma na-akwado Ironwood. Jiri ụdị 6.35.0 ma ọ bụ nke ọhụrụ: ụdị ndị bu ya ụzọ amaghị ogo block nke NU7 ga-amalite ịrụ ọrụ na Mainnet (block 3,543,405), ya mere ha na-ewu Azụmahia dịka iwu ndị dị tupu NU7 si dị ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Nhazi mbugharị ya na-elekwasị anya na Nzuzo, mana ọ bụghị otu ihe na ịzọrọ na ọ na-agbaso ZIP 318. E-akpa ego ndị ọzọ dị ugbu a nwere ike iji mbugharị nke e mere n'ọkwa dịka ZIP 318 si dị. Soro ihuenyo mbugharị na ndetu mwepụta nke e-akpa ego arụnyere ugbu a, kama imepụta ego ma ọ bụ usoro oge n'onwe gị.

Mbugharị e mere n'ọkwa nwere ike iji ọtụtụ Azụmahia, ya mere ngụkọta ugwo nwere ike ịdị elu karịa nke mbufe otu oge.

> **A na-ahụ ego mbugharị n'ihu ọha.** Mgbe uru gafere turnstile, a na-ahụ ego ahụ na ogo block na chain, n'agbanyeghị na onye zitere na onye natara ka bụ ndị e chebere echebe. Mgbe Nzuzo dị mkpa, jiri usoro mbugharị nkeonwe/nke e mere n'ọkwa arụnyere n'ime e-akpa ego, jirikwa Nzuzo n'ọkwa netwọk dịka Tor ma ọ bụ oyi akwa Nzuzo ọzọ a tụkwasịrị obi mgbe o kwesịrị ekwesị. Nzuzo netwọk nwere ike izochi njikọ IP gị; ọ naghị ezochi ego a na-ahụ n'ihu ọha mgbe ọ gafere.

## Mweghachi miri emi site na ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) bụ ọrụ mweghachi Zingo Labs **ka na-arụ ọrụ na ya**, nke na-elekwasị anya ugbu a na faịlụ e-akpa ego Zecwallet Lite na mbugharị usoro faịlụ e-akpa ego. README ya na-atụzi ndị chọrọ iweghachite ego ka ha jiri nhọrọ mbupụ **Zingolib** ugbu a, ebe a ka na-arụ ọrụ imepụta nkwado ZeWIF zuru ezu.

Were ya dịka ngwá ọrụ maka ndị ọkachamara ma ọ bụ ọnọdụ ndị pụrụ iche, kama ụzọ mweghachi ndabara. Maka mkpụrụ Zecwallet Lite nkịtị, faịlụ e-akpa ego, zcashd `wallet.dat`, na igodo ego kwụụrụ onwe ya ndị a na-akwado, buru ụzọ nwaa Argos. Tupu ịdabere n'ihe ZExCavator weghachitere, nyochaa ya na e-akpa ego a ka na-elekọta.

## Mweghachi ọkachamara mgbe mkpụrụ mgbake adịghị gị

Ọ bụrụ na mkpụrụ mgbake ma ọ bụ igodo efunahụla, ị nweghị ike ịmalite mweghachi nke ị na-elekọta n'onwe gị. Ụfọdụ ndị nọ n'ọnọdụ ahụ na-eji ụlọ ọrụ mweghachi ọkachamara maka okwuntughe e chefuru, mmebi ngwaike, ma ọ bụ diski a na-agaghị agụ.

Ụzọ a abụghị otu ihe na iweghachi mkpụrụ mgbake ị ka nwere. Enyela onye ọ bụla mkpụrụ mgbake na-arụ ọrụ nke na-ekwu na ọ ga-…weghachi… ya nye gị. Ụdị aghụghọ ọrụ a juru ebe niile.

[Unciphered](https://unciphered.com) bụ otu ụlọ ọrụ na-arụ ọrụ a n'ime ụlọ ọrụ ya, e dekwara banyere ya n'ebe dịka Wired. Ha bụ ọrụ mweghachi crypto n'ozuzu, ọ bụghị ngwá ọrụ pụrụ iche maka Zcash, ha na-akwụkwa ụgwọ maka ọrụ ahụ. ZecHub anaghị akwado ụlọ ọrụ mweghachi ọ bụla. Ọ bụrụ na ị họrọ ụzọ a, nyochaa ngalaba weebụsaịtị gọọmentị n'onwe gị, ma were onye ọ bụla zitere gị ozi ozugbo dịka onye aghụghọ.

Ọ bụrụ na mkpụrụ mgbake ma ọ bụ Igodo ego ka na-arụ ọrụ dị gị, jiri ụzọ mweghachi nke ị na-elekọta n'onwe gị, dịka Zkool ma ọ bụ Argos, na kọmputa nke gị.

## A naghị elekọta YWalletzi

YWallet bụ ngwá ọrụ mweghachi a tụrụ aro na ibe a ogologo oge, ọtụtụ ntuziaka ochie ka na-atụ aka na ya.

Onye mmepụta ya kwuru ugbu a na YWallet anaghịzi akwado Zcash kemgbe mmelite Ironwood, ma na-atụzi ndị ọrụ Zcash ka ha jiri **Zkool**, onye nọchiri ya nke a ka na-elekọta. Chekwaa mkpụrụ/igodo ochie nke YWallet, mana amalitela mbugharị Zcash ọhụrụ na YWallet.

Ọ bụrụ na i nweela ihe mweghachi nke Zcash sitere na YWallet, weghachi ya na Zkool site n'iji ụzọ mkpụrụ/igodo a na-akwado nke e kwuru n'elu.

## Ibe ndị metụtara ya

- [E-akpa ego](/using-zcash/wallets) - e-akpa ego ndị a ka na-elekọta na ịdị njikere Ironwood ha, gụnyere Argos
- [Ironwood](/zcash-tech/ironwood) - ihe mmelite ahụ gbanwere na ihe kpatara e ji ebufe ego
- [Memos](/using-zcash/memos) - otú memo ndị e zoro ezo si arụ ọrụ
- [Igodo nlele](/zcash-tech/viewing-keys) - ohere ịgụ naanị n'enweghị ikike imefu ego
- [Nodes lightwallet](/zcash-tech/lightwallet-nodes) - njedebe lightwalletd ọha Argos nwere ike iji
- [Argos ntuziaka onye ọrụ](https://argos.sovright.com/guide.html) - ntụziaka gọọmentị sitere na Sovright
- [Naomi Brockwell gbasara ngwá ọrụ mweghachi](https://x.com/naomibrockwell/status/2079146521405333526) - ntụziaka Argos na ndetu gbasara mweghachi ọkachamara
