# Zcash Nweghachi ego dị na e-akpa ego

> **NU7 malitere ịrụ ọrụ na Mainnet na November 6, 2026 (UTC), na block 3,543,405.** Ọ machibidoro Azụmahia nke ụdị 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), a pụkwara imefu ego Sprout naanị na Azụmahia nke ụdị 4, ya mere ụzọ mbugharị iji pụọ na pool Sprout ochie anaghịzi arụ ọrụ.
>
> **Sprout ajụla oyi n'ime ice ugbu a.** Ngwá ọrụ ndị dị adị enweghịzi ike ibuga ego Sprout n'ime Sapling, Adreesị akpa ego oha, ma ọ bụ ebe ọzọ ọ bụla. ZIP 2003 anaghị erepịa ego Sprout ma na-ahapụ ohere maka usoro mgbake n'ọdịnihu, mana e nwebeghị nke a na-eme atụmatụ ugbu a. Ọ bụrụ na i nwere igodo Sprout, debe ha nke ọma.

Ụzọ mgbake ga-arụ ọrụ dabere n'ihe ka dị n'aka gị na ebe ego ahụ dị. Mkpụrụ mgbake, igodo ego, viewing key na faịlụ e-akpa ego abụghị otu ihe. Mkpụrụ mgbake nwere ike iwepụta igodo e-akpa ego maka ọtụtụ e-akpa ego, mana ọ naghị anọchi anya igodo ochie ọ bụla ma ọ bụ faịlụ e-akpa ego niile. Viewing key nwere ike igosi ihe omume nke ego nke e chebere echebe, mana ọ naghị enye ikike imefu ego.

## Nchekwa na ibu ọrụ

Ọ dị ezigbo mkpa ka ndị ọrụ ghọta ihe egwu dị n'iji igodo nzuzo eme ihe nakwa ka ha chebe igodo ndị a pụọ na ndị na-enweghị ikike ịnweta ha. Nchekwa ego dabere n'ibu ọrụ onye ọrụ nwere n'ichekwa igodo nzuzo ya. Mgbake chọrọ ka i nwee ikike imefu ego ziri ezi na ụzọ a ka na-akwado maka pool ahụ ji ego ahụ. Debe ihe mgbake na nzuzo ma ekekọrịtala Mkpuru mgbake, igodo ego, ma ọ bụ faịlụ e-akpa ego gị na onye ọ bụla ị na-atụkwasịghị obi.

## Bido n'ihe i nwere

> **Tupu i malite:** buru ụzọ chọpụta **ihe ị na-agbake na ihe mgbake ka dị n'aka gị**. Mkpụrụ e-akpa ego nke ugbu a ma ọ bụ igodo ego nke na-abụghị nke Sprout a na-akwado nwere ike ịchọ naanị iweghachi ya dịka ọ na-adị. Ihe ochie — dịka Mkpuru mgbake Zecwallet Lite, `wallet.dat` ochie, ma ọ bụ igodo ego Sapling ma ọ bụ Sprout nọ naanị ya — nwere ike ịchọ ụzọ mgbake pụrụ iche.
>
> Ọ bụrụ na i chere na ego ahụ dị na **Sprout**, gosi na ikike imefu ya ka dị n'aka gị tupu i tinye oge n'ọrụ mgbake. Adreesị akpa ego `zc...` ma ọ bụ ihe nlele naanị ya ezughị iji bugharịa ego ahụ.
>
> **YWallet anaghịzi akwado Zcash kemgbe Ironwood.** Jiri **Zkool** maka iweghachi e-akpa ego nkịtị nke na-abụghị Sprout site na mkpụrụ na igodo a na-akwado. Jiri **Argos** 2.0.0 ma ọ bụ nke ọhụrụ karịa maka mgbake Zecwallet Lite, faịlụ e-akpa ego ochie, na igodo ego Sapling nọ naanị ha. Enweghị ike ibugharị ego Sprout kemgbe NU7 (lee ndetu dị n'elu); Argos ka na-achọpụta ndekọ Sprout n'ime faịlụ e-akpa ego mana ọ naghịzi enyocha ma ọ bụ emefu ha.
>
> Jiri tebụl dị n'okpuru dabere na **ihe i nwere n'ezie**, ọ bụghị ngwa mgbake i chetara na ị na-eji.

| Ihe i nwere | Bido ebe a |
| --- | --- |
| Mkpụrụ mgbake ma ọ bụ **igodo ego na-abụghị Sprout** nke e-akpa ego dị ugbu a ma ọ bụ nke a na-elekọta n'oge na-adịbeghị anya, gụnyere ihe YWallet Zcash ochie | [Zkool](#fund-recovery-with-zkool) |
| **Viewing key naanị ya** | Zkool nwere ike ibubata viewing key ndị a na-akwado maka ịgụ naanị, mana viewing key enweghị ike inye ikike imefu ego mgbake. Chọta mkpụrụ ma ọ bụ igodo ego kwekọrọ na ya. |
| Mkpụrụ **Zecwallet Lite** nwere mkpụrụokwu 24 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite ma ọ bụ zcashd `wallet.dat`, ma ọ bụ igodo ego Sapling nọ naanị ya | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Jiri [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (November 13, 2026) ma ọ bụ nke ọhụrụ karịa: ọ bụ ụdị mwepụta NU7, ndị otu Argos na-arịọ ndị ọrụ nke 1.6.1 na nke ochie karịa ka ha kwalite tupu ha emee sweep ọhụrụ ọ bụla. |
| Ihe Sprout (ego `zc...` dị na `wallet.dat`, ma ọ bụ igodo ego Sprout) | Ọ dịghị ngwa nwere ike ibugharị ya kemgbe NU7; lee ndetu dị n'elu ibe a. Debe ya nke ọma. Ụzọ sidecar ochie dị na [full field guide](/research/zec-pool-migration/view) anaghịzi arụ ọrụ na Mainnet. |
| Enweghị mkpụrụ ma ọ bụ igodo ego na-arụ ọrụ, mana e nwere ngwaọrụ akpọchiri akpọchi, okwuntughe echefuru echefu, ma ọ bụ diski dara ada | [Mgbake ọkachamara](#professional-recovery-when-you-do-not-have-the-seed). Ezitula Mkpụrụ mgbake ma ọ bụ igodo ego na-arụ ọrụ n'aka onye kpọtụrụ gị na mberede. |

## Ego ochie nke e chebere echebe: Sprout, Sapling na Orchard

Ọ nwere ike ịdị mkpa ịkwaga Azụmahia ZEC ochie nke e chebere echebe dịka akụkụ nke mgbake. Ụzọ a ga-esi mee ya dabere na pool nke e chebere echebe ji ego ahụ ugbu a.

### Ụzọ maka pool nke ọ bụla

| Ego gị dị na | Ụzọ mbugharị | Ihe ị ga-eme |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (agaghịzi ekwe omume) | Kemgbe NU7 malitere ịrụ ọrụ (block 3,543,405), enweghị ike ibugharị ego Sprout na Mainnet; lee ndetu dị n'elu. Debe igodo ego `wallet.dat` ma ọ bụ Sprout nke ọma. Argos 2.0.0 wepụrụ nyocha na imefu Sprout, ụzọ sidecar ochie ahụ na-adaberekwa na Azụmahia nke ụdị 4 nke NU7 machibidoro. |
| **Sapling** | **Sapling → Ironwood** | Achọghị ebe mgbake Sprout. Jiri e-akpa ego dị ugbu a nke nwere ike iweghachi ma ọ bụ imefu ego n'akaụntụ Sapling gị kpọmkwem ma wuo Azụmahia Ironwood. Nkwado Ironwood naanị ya anaghị egosi na a na-akwado mgbake Sapling ochie. |
| **Orchard** | **Orchard → Ironwood** | Orchard bụ nke e si na ya apụ naanị. Jiri usoro mbugharị Orchard-gaa-na-Ironwood nke e wuru n'ime e-akpa ego dị ugbu a nke dakọtara. Lee [Ego a gbakere na pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Usoro mkpebi ajụjụ ise

1. **Ọ bụ Sprout?** Mkpụrụ mgbake naanị ya na-egosi ụzọ mgbake nke oge Sapling/Orchard gasịrị, ọ bụghị Sprout. Adreesị `zc...`, ma ọ bụ e-akpa ego e weghachiri nke na-egosi itule Sprout, na-egosi Sprout.
2. **Kedu ihe mgbake i nwere?** Chọọ `wallet.dat`, kọmputa ochie ma ọ bụ datadir, nkwado ndabere `z_exportwallet`, ma ọ bụ igodo ego Sprout ebufere. Adreesị `zc...` naanị ya ezughị.
3. **Argos ka ọ bụ sidecar ochie?** Maka Sprout, ha abụọ anaghịzi arụ ọrụ kemgbe NU7: debe igodo ndị ahụ ma kwụsị ebe a. Maka ego oha, Sapling ma ọ bụ ego Orchard dị na `wallet.dat`, mkpụrụ ma ọ bụ faịlụ Zecwallet Lite, ma ọ bụ igodo ego Sapling nọ naanị ya, jiri [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 ma ọ bụ nke ọhụrụ karịa.
4. **Ị nweelarị datadir zcashd nke e mekọrịtara na netwọk nke ọma, nke a na-egbughị akụkụ data ya?** Nke a dị mkpa naanị maka ụzọ sidecar ochie. Detuo data node dị adị naanị mgbe i mechiri ya nke ọma; ma ọ bụghị ya, field guide na-akọwa nhọrọ snapshot ma ọ bụ ịmalite site na efu.
5. **Ebee ka ego ahụ ga-agwụ?** **Ironwood.** Sprout na-agafe na Sapling mbụ n'ihi na enweghị otu Azụmahia Sprout-gaa-na-Ironwood ozugbo. Akwụsịla na Sapling.

### Ntuziaka zuru ezu maka mbugharị Pool ZEC

Maka ntụaka mbugharị zuru ezu, tinyere ụzọ mgbake zuru ezu, iwu, ugwo, ihe achọrọ maka hardware, ihe nzuzo, idozi nsogbu, na ndetu isi mmalite, gụọ ntuziaka zuru ezu.

**Ụdị 1.1 · Emelitere na September 18, 2026**

[Gụọ ntuziaka zuru ezu maka mbugharị Pool ZEC na ZecHub](/research/zec-pool-migration/view)

## Mgbake ego site na Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) bụ onye nọchiri YWallet nke Zcash a ka na-elekọta, sitere n'otu onye mmepụta ahụ. Ọ na-akwado ụzọ mgbake oha na nke e chebere echebe nke oge a, gụnyere igodo Sapling ochie, mana **ọ naghị akwado Sprout**.

A na-akọwa ọnọdụ abụọ ebe a:

1. **Iweghachi akaụntụ** site na Mkpụrụ mgbake, igodo nzuzo, ma ọ bụ viewing key
2. **Ime sweep nke ego** site na e-akpa ego nke kwadoburu naanị Adreesị akpa ego oha

### 1) Iweghachi Akaụntụ

1. Wụnye Zkool site na [ibe mwepụta](https://github.com/hhanh00/zkool2/releases) ma mepee ya
2. Na **Account Manager** (ibe mbụ), pịa bọtịnụ **+** ka i ruo na ihuenyo **New Account**
3. Tinye **Account Name** iji mata akaụntụ a
4. Gbanwee **Restore Account?** ka ọ gbanye. Nke a ga-egosi ubi igodo na ịdị elu ebe ọmụmụ
5. Tapawa igodo gị n'ime **Key (Mkpụrụ Mgbake, Igodo Nzuzo, ma ọ bụ Viewing Key)**. Zkool na-anabata Mkpụrụ mgbake, igodo nzuzo Sapling, igodo gbatịrị agbatị oha, na viewing key ndị a na-akwado. Viewing key bụ nke ịgụ naanị, ọ naghị enye ikike imefu ego.
6. Tinye **Birth Height** maka akaụntụ ochie. Zkool anaghị enyocha block tupu ịdị elu a, ya mere họrọ ịdị elu dị tupu ihe mbụ e mere na e-akpa ego ahụ ma ọ bụrụ na ị maghị nke ọma. Ịtọ birth height n'oge dị anya n'ihu nwere ike ime ka ezigbo Azụmahia yie ka ha furu efu.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Chekwaa akaụntụ ahụ, wee mekọrịta ya na netwọk

### Iweghachi mkpụrụ sitere na e-akpa ego ọzọ

Ọ bụrụ na mkpụrụ ahụ sitere na e-akpa ego na-agbaso ZIP 316 — gụnyere ZODL (nke a na-akpọbu Zashi), Zingo, ma ọ bụ zcashd — gbanye **Advanced Options** ma mee ka **Use Internal Change** rụọ ọrụ tupu i chekwaa.

ZIP 316 na-eji Adreesị mgbanwe/n'ime dị iche. Iweghachi otu n'ime akaụntụ ndị a n'emeghị **Use Internal Change** ka ọ rụọ ọrụ nwere ike ime ka mgbanwe ego yie ka furu efu n'agbanyeghị na ego ahụ ka dị.

Ubi abụọ ọzọ dị n'okpuru **Advanced Options**:

- **Extra Passphrase (nhọrọ)**, naanị ma ọ bụrụ na e-akpa ego mbụ jiri ya
- **Account Index**, ma ọ bụrụ na e-akpa ego mbụ nwere ọtụtụ akaụntụ n'otu mkpụrụ. Ego ahụ nwere ike ịdị n'okpuru index ọzọ

> **Ubi abụọ a na-apụta naanị ma e nwere Mkpụrụ mgbake ziri ezi n'ime ubi Key.** Mgbe ubi ahụ tọgbọ chakoo, ma ọ bụ nwee igodo nzuzo ma ọ bụ viewing key, Zkool na-egosi naanị **Use Internal Change** na **H/W Ledger**. Tapawa mkpụrụ ahụ tupu i mepee Advanced Options.

### 2) Ime Sweep Ego site na E-akpa Ego Oha Naanị

Ọ bụrụ na e-akpa ego ma ọ bụ akaụntụ ochie ahụ nwere naanị **ZEC oha**, buru ụzọ weghachi akaụntụ ahụ, chọta Adreesị akpa ego oha niile e jirila, wee bugharịa ego ahụ gaa n'ebe nchekwa nke e chebere echebe dị ugbu a nke ị na-achịkwa. Echela na akara ngosi e-akpa ego ochie na-egosi na ọ bụ nke oha naanị mgbe niile; ụfọdụ ngwaahịa gbakwunyere nkwado nke e chebere echebe n'ụdị ọhụrụ ndị e wepụtara.

1. Weghachi akaụntụ ahụ site n'iji usoro ndị dị n'elu
2. Mepee akaụntụ ahụ gaa na ibe **Receive Funds**
3. Pịa iko nchọta dị n'elu (**Chọta Adreesị akpa ego oha ndị ọzọ**). E-akpa ego ndị na-agbanwe Adreesị, dịka Ledger na Exodus, na-emepụta ọtụtụ Adreesị akpa ego oha site n'otu mkpụrụ, nke a na-achọtakwara ndị ji ego
4. **Tọgharịa akaụntụ ahụ ma mekọrịta ya na netwọk ọzọ.** Adreesị ọhụrụ a chọtara ga-egosi itule ha naanị na nyocha na-esote, ya mere ịwụli nzọụkwụ a na-eme ka o yie ka sweep ahụ ahụghị ihe ọ bụla
5. Gaa na ibe **Send**. N'akụkụ itule ahụ, ị ga-ahụ bọtịnụ akara ngosi atọ. Ha enweghị aha e dere n'akụkụ ha, ya mere kpọgidere òké n'elu ha ma ọ bụ pịa ma jide ha iji hụ aha ha:
   - **Shield One** (ọta a depụtara n'ahịrị) na-ebuga ego n'otu Adreesị akpa ego oha n'otu oge
   - **Shield All** (ọta siri ike) na-ebuga ihe niile site na Adreesị akpa ego oha niile n'otu oge
   - **Unshield All** (mkpọchi emeghere) na-ebuga ego n'akụkụ nke ọzọ, gaa n'Adreesị akpa ego oha

> **Shield One bụ nhọrọ nzuzo karịa.** Ichebe ọtụtụ Adreesị n'otu Azụmahia na-ejikọta ha n'ihu ọha dịka nke otu onye. Zkool na-adọ aka na ntị banyere nke a n'onwe ya tupu ọ gbaa Shield All.

6. Nyochaa Azụmahia ahụ ma zipụ ya

Unshield All bara uru mgbe a na-ewepụ ego gaa na exchange nke na-anabata naanị Adreesị akpa ego oha. Bọtịnụ ichebe ego na-apụta naanị ma akaụntụ ahụ nwere Adreesị nke e chebere echebe, Unshield All apụta naanị ma o nwee nke oha.

## Zecwallet Lite na mgbake e-akpa ego ochie site na Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) anaghịzi enweta nlekọta, ebe e debere ebe nchekwa koodu ya ka ọ ghara ịgbanwe. Usoro o si ewepụta mkpụrụ dị iche na nhazi e-akpa ego dị ugbu a ji, ya mere ibubata otu Mkpụrụ mgbake ahụ n'ime e-akpa ego nke oge a nwere ike ime ka a ghara ịhụ ego dị na Adreesị ndị ọzọ Zecwallet Lite wepụtara. [Argos](https://argos.sovright.com), nke sitere na Sovright, bụ ebe ọrụ mgbake kọmputa e wuru maka nke a na ọnọdụ mgbake ochie ndị ọzọ.

Argos na-agụ mkpụrụ Zecwallet Lite na faịlụ e-akpa ego, zcashd `wallet.dat`, na igodo ego gbatịrị agbatị Sapling nọ naanị ha, ma na-agbake ego oha, Sapling na Orchard dị n'ime ha. Kemgbe 2.0.0, ọ naghịzi enyocha ma ọ bụ emefu Sprout: mgbe faịlụ e-akpa ego nwere ndekọ Sprout, Argos na-achọpụta ha, kọwaa mmachi NU7, ma gbakee igodo ndị ọzọ. Argos bụ ngwa mgbake, ọ bụghị e-akpa ego a na-eji kwa ụbọchị: nyochaa ihe mbụ na kọmputa gị, mee nyocha, wee mee sweep gaa na e-akpa ego a ka na-elekọta nke ị na-achịkwa.

Least Authority [nyochara](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) ngwa ahụ. Mgbake n'onwe ya bụ n'efu. Onyinye nhọrọ nye Sovright nwere ike ịpụta n'oge sweep.

> **Etinyela Mkpụrụ mgbake n'ime weebụsaịtị ma ọlị.** Saịtị Argos bụ naanị maka nbudata na [ntuziaka onye ọrụ](https://argos.sovright.com/guide.html). Igodo na-anọ n'ime ngwa kọmputa nke e bịanyere aka na ya. A na-enyocha ya na kọmputa gị megide checksum BIP-39. Ubi mkpụrụ na-ekpochapụ onwe ya ozugbo nyocha malitere. Onye ọ bụla zitere gị ozi na-arịọ Mkpụrụ mgbake ahụ …ka o nyere aka n'ịgbake ego gị… na-anwa izu ohi gị.

### Tupu i mepee Argos

1. Budata ngwa kọmputa ahụ site na [saịtị Argosgọọmentị](https://argos.sovright.com) ma ọ bụ [ibe mwepụta GitHub](https://github.com/sovright/argos/releases). Nyochaa checksum ma ọ bụ signature mgbe e bipụtara ha.
2. Jiri **Argos 2.0.0 ma ọ bụ nke ọhụrụ karịa**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (November 13, 2026) na-emelite usoro oge consensus maka NU7, gụnyere ịhọrọ alaka Azụmahia, oge ngafe na oke ihe omume nke e chebere echebe, ma kewaa sweep buru ibu n'ọtụtụ ogbe. Ndị ọrụ nke 1.6.1 na nke ochie karịa kwesịrị ịkwalite tupu sweep ọhụrụ ọ bụla. Ọ bụrụ na mgbake kwụsịrị n'ụdị ochie, debe e-akpa ego mbụ na data mgbake ochie: imelite ya anaghị eme ka Azụmahia ndị e bịanyere aka na ha n'oge ochie dị irè. Lelee ọnọdụ Azụmahia echekwara, wee mee nyocha ọhụrụ ma nyochaa atụmatụ ahụ tupu ịme sweep ọzọ.
3. Jiri kọmputa ị tụkwasịrị obi rụọ ọrụ. Ọ ka mma iji nzobe diski zuru ezu. Ekekọrịtala ihuenyo mgbe Mkpụrụ mgbake, passphrase, ma ọ bụ igodo ego pụtara.
4. Kwadebe Unified Address ebe ị ga-eziga ego, nke sitere na e-akpa ego a ka na-elekọta nke ị na-achịkwa, dịka [ZODL](https://zodl.com/). Gosi Adreesị ahụ n'ime e-akpa ego ahụ tupu i tapawa ya n'ime Argos.

### Mgbake mkpụrụ

1. Mepee Argos wee họrọ **Enwere m Mkpụrụ mgbake nwere mkpụrụokwu 24**. Mgbake mkpụrụ anaghị achọ faịlụ e-akpa ego.
2. Tapawa mkpụrụ ahụ wee pịa **Validate seed**. Ọ bụrụ na ọ kwuo na mkpụrụ ahụ ziri ezi, gaa n'ihu.
3. Tinye [**ịdị elu block ụbọchị ọmụmụ**](../using-zcash/wallet-birthday-height), ma ọ bụ atụmatụ kacha nso banyere mgbe e mepụtara e-akpa ego ahụ. Ịhọrọ ịdị elu dị ala na-ewe oge karịa mana ọ dị nchebe karịa ịkọ n'oge dị anya n'ihu.
4. N'okpuru njikwa server, jiri nhọrọ server dị ugbu a, ma ọ bụ tinye URL lightwalletd. A na-anwale URL ndị e kewara site na rikoma n'usoro. Ọmụmaatụ ọha:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Tapawa Unified Address ebe a ga-eziga ego.
6. Pịa **start scan**. Nke a nwere ike were nkeji ole na ole ma ọ bụ ụbọchị ole na ole dabere n'ịdị elu ụbọchị ọmụmụ. Ị nwere ike ịkwụsị ma mepee otu ebe ọrụ ahụ ọzọ; nyocha ahụ ga-amaliteghachi.
7. Mgbe nyocha ahụ gwụchara, nyochaa itule, atụmatụ ugwo, na ebe a ga-eziga ego, wee pịa **sweep**.

Ime mgbasa sweep anaghị agbanwe agbanwe. Debe faịlụ e-akpa ego mbụ ruo mgbe e mere sweep nke pool niile dị mkpa, e-akpa ego ebe a na-eziga ego egosiwokwa ego a tụrụ anya ya. Mgbe mgbake gwụchara, kwụsị iji ihe nzuzo ochie mee ihe kama ịnọgide na-eji ha maka ihe omume ọhụrụ.

### Faịlụ e-akpa ego na igodo nọ naanị ha

Na ihuenyo nnabata, **Enwere m faịlụ e-akpa ego** gụnyere faịlụ Zecwallet Lite, zcashd `wallet.dat`, ma ọ bụ igodo ego gbatịrị agbatị Sapling nọ naanị ha. Enweghị ike ịme sweep na igodo ego Sprout nọ naanị ha (lee ndetu [Sprout](#sprout-notes)).

Argos na-agụ faịlụ e-akpa ego n'emeghị mgbanwe na ha. Ọ bụrụ na e zoro faịlụ e-akpa ego ezo, tinye passphrase mgbe a rịọrọ gị; a na-eji ya n'ime ebe nchekwa nwa oge, edeghịkwa ya na diski. Nyochaa ọnụọgụ igodo oha, Sapling na Sprout tupu ịmalite nyocha.

A naghị anabata viewing key maka sweep n'ihi na ha enweghị ikike imefu ego.

### Ndetu Sprout

Argos 1.x nwere ike ịchọ note Sprout ma mee sweep ha banye na Sapling. NU7 machibidoro Azụmahia nke ụdị 4, naanị usoro nwere ike imefu ego Sprout, ya mere [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) wepụrụ nyocha na imefu Sprout. Ibufe e-akpa ego ka na-achọpụta ndekọ Sprout ma na-akọwa mmachi ahụ mgbe ọ na-agbake igodo ndị a na-akwado.

Ọ bụrụ na i nwere ego Sprout, debe `wallet.dat`, igodo ego Sprout na checkpoint ọ bụla nwere ike imefu ego nke Argos ochie dere. ZIP 2003 anaghị erepịa ego Sprout ma na-ahapụ ohere maka usoro mgbake n'ọdịnihu, n'agbanyeghị na e nweghị nke a na-eme atụmatụ.

## Ego enwetara azụ na pool Ironwood

Kemgbe mmelite Ironwood (NU6.3) malitere ịrụ ọrụ na 28 Julaị 2026, pool Orchard bụ naanị maka imefu ego. Ọ nweghị uru ọhụrụ nwere ike ịbanye na ya, uru dịkwa na ya na-apụ site na turnstile gaa na Ironwood.

Ọ bụrụ na ego enwetara azụ dị na Orchard, bugharịa ya gaa na Ironwood site na iji **usoro mbugharị arụnyere n'ime e-akpa ego dị ugbu a**. Orchard bụ naanị maka ịpụ mgbe NU6.3 gasịrị.

Zkool 6.37.0 bụ nke dị ugbu a dịka ọ dị na 12 Nọvemba 2026, ọ na-akwado Ironwood. Jiri 6.35.0 ma ọ bụ nke ka ọhụrụ: ụdị ndị bu ya ụzọ amaghị ịdị elu block mmalite Mainnet nke NU7 (block 3,543,405), ya mere ha na-ewu Azụmahia dịka iwu ndị bu NU7 ụzọ siri dị ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Nhazi mbugharị ya lekwasịrị anya na Nzuzo, mana ọ bụghị otu ihe na irube isi na ZIP 318. E-akpa ego ndị ọzọ dị ugbu a nwere ike iji mbugharị nkebi n'ụdị ZIP 318. Soro ihuenyo mbugharị na ndetu mwepụta dị ugbu a nke e-akpa ego arụnyere, kama ịmepụta ego ma ọ bụ usoro oge nke aka gị.

Mbugharị nkebi nwere ike iji ọtụtụ Azụmahia, ya mere ngụkọta ugwo nwere ike ịdị elu karịa nke mbufe otu ugboro.

> **A na-ahụ ego mbugharị n'ihu ọha.** Mgbe uru gafere turnstile, a na-ahụ ego ahụ na ịdị elu block na chain, n'agbanyeghị na onye zitere ya na onye natara ya ka bụ ndị nke e chebere echebe. Jiri iwu mbugharị nkeonwe/nkebi arụnyere n'ime e-akpa ego mgbe Nzuzo dị mkpa, jirikwa Nzuzo n'ọkwa netwọk dịka Tor ma ọ bụ oyi akwa Nzuzo ọzọ a pụrụ ịtụkwasị obi mgbe o kwesịrị. Nzuzo netwọk nwere ike izochi njikọ IP gị; ọ naghị ezochi ego ọha gafere.

## Mgbake miri emi na ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) bụ ọrụ mgbake Zingo Labs **a ka na-arụ ọrụ na ya**, nke na-elekwasị anya ugbu a na faịlụ e-akpa ego Zecwallet Lite na mbugharị ụdị e-akpa ego. README ya na-atụzi ndị ọrụ chọrọ iweghachite ego aka ugbu a ka ha jiri nhọrọ mbupụ **Zingolib**, ebe a ka na-emepụta nkwado ZeWIF zuru oke.

Were ya dịka ngwá ọrụ maka ndị ọkachamara/ọnọdụ pụrụ iche kama ịbụ ụzọ mgbake ndabere. Maka mkpụrụ Zecwallet Lite nkịtị, faịlụ e-akpa ego, zcashd `wallet.dat`, na igodo ego kwụụrụ onwe ya ndị a na-akwado, buru ụzọ nwaa Argos. Tupu ịdabere na ihe ọ bụla ZExCavator weghachitere, nyochaa ya n'ime e-akpa ego a ka na-elekọta.

## Mgbake ọkachamara mgbe mkpụrụ adịghị gị

Ọ bụrụ na mkpụrụ ma ọ bụ igodo efuola, iweghachi ya n'onwe gị na sava nke gị agaghị amalite. Ụfọdụ ndị nọ n'ọnọdụ ahụ na-eji ụlọ ọrụ mgbake ọkachamara maka okwuntughe echefuru, mmebi ngwaike, ma ọ bụ diski a na-apụghị ịgụ.

Ụzọ ahụ abụghị otu na iweghachi mkpụrụ ị ka nwere. Enyefela onye ọ bụla mkpụrụ ka na-arụ ọrụ nke na-ekwe nkwa …iweghachiri… gị ya. Ụdị wayo nke ọrụ a juru ebe niile.

[Unciphered](https://unciphered.com) bụ otu ụlọ ọrụ na-arụ ọrụ a n'ime ụlọ ọrụ nke ya, e kwukwara banyere ya n'ebe dịka Wired. Ha bụ ọrụ mgbake crypto n'ozuzu, ọ bụghị ngwá ọrụ kpọmkwem maka Zcash, ha na-akwụkwa ụgwọ maka ọrụ ahụ. ZecHub anaghị akwado ụlọ ọrụ mgbake ọ bụla. Ọ bụrụ na ị họrọ ụzọ a, jiri aka gị nyochaa ngalaba weebụsaịtị gọọmentị, werekwa onye ọ bụla buru ụzọ ziga gị ozi nkeonwe dịka onye wayo.

Ọ bụrụ na mkpụrụ ma ọ bụ igodo ego ka na-arụ ọrụ dị gị, buru ụzọ jiri ụzọ mgbake nkeonwe dịka Zkool ma ọ bụ Argos n'ime kọmputa nke gị.

## A naghịzi elekọta YWallet

YWallet bụ ngwá ọrụ mgbake a tụrụ aro na ibe a ruo ogologo oge, ọtụtụ ntuziaka ochie ka na-atụ aka na ya.

Onye mmepụta ya na-ekwu ugbu a na YWallet anaghịzi akwado Zcash kemgbe mmelite Ironwood, ma na-eduzi ndị ọrụ Zcash gaa na **Zkool**, onye nọchiri ya a ka na-elekọta. Chekwaa ihe mkpụrụ/igodo YWallet ochie, mana amalitela mbugharị Zcash ọhụrụ n'ime YWallet.

Ọ bụrụ na ị nweelarị ihe mgbake Zcash sitere na YWallet, weghachite ya na Zkool site n'iji ụzọ mkpụrụ/igodo a na-akwado nke dị n'elu.

## Ibe ndị metụtara ya

- [E-akpa ego](/using-zcash/wallets) - ụdị e-akpa ego ndị a ka na-elekọta na njikere Ironwood ha, gụnyere Argos
- [Ironwood](/zcash-tech/ironwood) - ihe mmelite ahụ gbanwere na ihe mere ego ji aga ebe ọzọ
- [Memo](/using-zcash/memos) - otu memo Nzobe ederede si arụ ọrụ
- [Igodo nlele](/zcash-tech/viewing-keys) - ịgụ naanị na-enweghị ikike imefu ego
- [Node e-akpa ego dị fechaa](/zcash-tech/lightwallet-nodes) - ebe njedebe lightwalletd ọha ndị Argos nwere ike iji
- [Argos ntuziaka onye ọrụ](https://argos.sovright.com/guide.html) - ntuziaka gọọmentị sitere na Sovright
- [Naomi Brockwell gbasara ngwá ọrụ mgbake](https://x.com/naomibrockwell/status/2079146521405333526) - ntuziaka Argos na ndetu gbasara mgbake ọkachamara
- [Where's My ZEC](https://cryppit.github.io/wheres-my-zec/) - soro Azụmahia ZEC gafere Mgbawe THORChain ma ọ bụ bridge Omni nke NEAR (n'efu, achọghị igodo, naanị ịgụ)
- [Zcash Refund Helper](https://cryppit.github.io/zec-refund-helper/) - usoro nkwụghachi nke bridge Omni NEAR n'onwe ya maka nkwụnye ZEC ọ na-edeghị na akaụntụ (n'efu, achọghị igodo, naanị ịgụ)
