<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Viewing_Keys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Igodo nlele

Adreesị nke e chebere echebe na-enye gị ohere ịme Azụmahia [transaction] ma kpughee naanị ntakịrị ihe o kwere mee na Zcash blockchain. Gịnị na-eme mgbe *ịchọrọ* igosi otu onye ihe ị nwere, ma ọ bụ ihe i zitere? Igodo nlele na-enye ohere ịgụ ihe n’ejighị ikike imefu ya. Igodo nlele dịlarị maka Sprout; Sapling gbakwunyere ikike dịka ịchọpụta mgbe e mefuru note natara. [ZIP 310](https://zips.z.cash/zip-0310) bụ akwụkwọ nkọwa nke na-edekọ àgwà nchekwa nke igodo nlele Sapling, ọ bụghị nkwalite ahụ webatara igodo nlele.

Igodo nlele bụ ngwá ọrụ maka Mpughe ahọpụtara: ị na-ahọrọ onye ga-ahụ ihe, ị naghị enyefekwa onye ahụ ikike imefu ego.

## Na nkenke

- Igodo nlele na-enye ohere **ịgụ naanị** akaụntụ nke e chebere echebe. Onye ji ya nwere ike ịhụ ihe ndị na-eme, ma ọ gaghị enwe ike imefu ego.
- Igodo zuru ezu (UFVK) na-egosi Azụmahia ndị na-abata na ndị na-apụ. Igodo na-abata (UIVK) na-egosi naanị ndị na-abata.
- A pụghị iweghachite igodo i nyefere mmadụ. Kekọrịta naanị igodo kacha nta nke ga-aza ajụjụ ahụ.
- Ị nwere ike mbupụ na ibubata igodo site na [Zallet](https://github.com/zcash/zallet) (v0.1.0-beta.2 ma ọ bụ nke ọhụrụ) na akaụntụ a na-ele naanị na e-akpa ego dịka Zkool. Lee [e-akpa ego](/using-zcash/wallets) maka nkwado dị ugbu a.

---

## Gịnị mere eji eji igodo nlele?

Ihe Electric Coin Company dere banyere isiokwu a depụtara ọnọdụ ndị a na-ahụkarị, ha ka bụkwa ndị a na-ahụkarị taa:

- **Exchange na-enyocha ego a na-etinye.** Exchange na-etinye igodo nlele na-abata n’ime node nchọpụta nke jikọtara na ịntanetị ka o wee chọpụta ego ndị ahịa tinyere na Adreesị akpa ego nke e chebere echebe, ebe igodo imefu ego na-anọ n’ime ngwaike na-adịghị emetụ netwọk aka.
- **Onye na-elekọta ego na-egosi ihe onwunwe ya.** Onye na-elekọta ego na-enye onye nyocha igodo nlele zuru ezu maka Adreesị akpa ego nke e chebere echebe nke ọ bụla. Onye nyocha nwere ike ịlele nguzozi ndị ahụ ma nyochaa ihe ndị gara aga banye na Adreesị ndị ahụ ma pụọ na ha, ọ dịghịkwa ihe ọzọ ọ ga-eme.
- **Nyocha kwesịrị ekwesị gbasara onye gị na ya na-emekọ ihe.** Mgbe exchange chọrọ inyocha akụkọ ihe mere eme nke onye ahịa gbasara ego e chebere echebe dịka akụkụ nke nyocha kwesịrị ekwesị ka ukwuu, ọ nwere ike ịrịọ maka igodo nlele kama ịrịọ maka ego ahụ.

## Ihe igodo nlele na-egosi na ihe ọ naghị egosi

E nwere ihe karịrị otu ụdị igodo, ihe dị iche n’etiti ha na-ekpebi ole ka ị ga-ekpughe.

| Igodo | Mmalite | Ihe ọ na-enye ohere |
|---|---|---|
| Igodo nlele zuru ezu jikọtara ọnụ (UFVK) | `uview…` | Na-egosi Azụmahia ndị na-abata **na** ndị na-apụ maka pool niile dị na akaụntụ ahụ |
| Igodo nlele na-abata jikọtara ọnụ (UIVK) | `uivk…` | Na-egosi naanị Azụmahia ndị na-abata, maka pool niile dị na akaụntụ ahụ |
| Igodo nlele zuru ezu agbatịkwuru Sapling | `zxviews…` | Na-egosi ihe omume Sapling na-abata na ndị na-apụ maka Adreesị igodo ahụ |

Ọ dịghị nke ọ bụla n’ime ndị a nwere ike imefu ego. Ha niile na-adịgide adịgide n’ụzọ dị mkpa: a pụghị iweghachite igodo i nyefere mmadụ; naanị ihe ị nwere ike ime bụ ịhapụ ya n’azụ site n’ibugharị ego gaa na akaụntụ nke onye nke ọzọ enweghị igodo ya.

Otu ihe egwu gbasara ikpughe ihe kwesịrị ịma tupu gị ekekọrịta ihe ọ bụla.

**Ihe na-abata apụtaghị na ọ dị warara.** Igodo nlele na-abata jikọtara ọnụ metụtara akaụntụ ahụ dum, ọ bụghị naanị otu Adreesị a jụrụ gị maka ya. Mbupụ UIVK maka otu Adreesị Sapling ka na-enye ohere ịhụ ihe ndị na-abata n’ofe pool niile dị na akaụntụ ahụ, ya mere ọ na-ekpughe ihe karịrị Adreesị o kwuru aha ya. [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) kwuru nke a n’ụzọ doro anya.

## Igodo nlele mgbe Ironwood gasịrị

NU6.3 webatara pool nke e chebere echebe Ironwood ma mee ka pool Orchard bụrụ naanị maka imefu ego, ya mere ego na-esi n’otu gaa na nke ọzọ ka oge na-aga. Lee [Ironwood](/zcash-tech/ironwood) na [Usoro turnstile](/zcash-tech/the-turnstile) maka nkọwa gbasara nkwalite ahụ.

**Igodo nlele e nyere tupu Ironwood ka na-arụ ọrụ mgbe ego gafesịrị.** ZIP 326 kwuru na onye nnata, na igodo nlele na-abata ya kwekọrọ, metụtara *protocol* Orchard, ọ bụghị pool: otu igodo nlele na-abata ahụ na-anwale imeghe ederede nzuzo nke note dị na pool Orchard na Ironwood. Zallet na-eme ya n’ụzọ ahụ, na-akọwa note Ironwood dị ka nke Orchard ma na-anwale imeghe ha site na igodo nlele Orchard nke akaụntụ ahụ, n’okpuru mpaghara izo ederede note Ironwood.

Ihe atọ ga-esi na nke a pụta maka onye ọ bụla ji ma ọ bụ nye igodo:

1. **Ego fọdụrụ na-agafe n’etiti pool, onye na-ekiri ya ahụkwa ka nke a si eme.** [ZIP 318](https://zips.z.cash/zip-0318) kọwara mbugharị dịka usoro Azụmahia nta, nke e mere ka ha yie ibe ha n’ụma, site na Orchard-gaa-Ironwood, nke a na-agbasa n’usoro oge ahaziri n’amaghị ama; nke ọ bụla na-emefu otu note Orchard ma wepụta otu mmepụta Ironwood nke nwere nha ọkọlọtọ. Onye nyocha na-eji viewing key ele ihe na-ahụ ka ihe ndị e jidere na-agbanwe site n’otu pool gaa na nke ọzọ n’usoro, ka oge na-aga, ọ bụghị n’otu mbugharị. E-akpa ego nwere ike iji data chain wughachi ọganihu mbugharị nke ya site na viewing key ya.
2. **Nzọụkwụ ọ bụla nke mbugharị na-ekpughe uru ọ na-ebufe.** Nke a bụ ihe dị n’ime ịgafe turnstile, ọ bụkwa ya na-eme ka e nwee ike inyocha mbugharị ahụ. Ịkewa ego fọdụrụ n’ime nha ọkọlọtọ pụtara na ọ dịghị otu Azụmahia ga-ekpughe ego fọdụrụ n’ime pool Orchard niile.
3. **Akaụntụ e mepụtara mgbe Ironwood gasịrị nwere ike nweta igodo ha n’ụzọ dị iche.** [ZIP 2005](https://zips.z.cash/zip-2005) (Ironwood Iweghachite n’Ọnọdụ Kọmpụta Kwọntọm) na-agbakwunye ọkọlọtọ `use_qsk` nke na-agbanwe otu e si enweta igodo ndị na-abata, ndị na-apụ na ndị na-ahọrọ ụzọ dị iche iche; ya mere, igodo `use_qsk = true` bụ n’ezie igodo dị iche. Ọkọlọtọ a anaghị ekpebi ma note nwere ike iweghachite ya site n’ọnọdụ kọmpụta kwọntọm: note niile dị na pool Ironwood nwere ike, ebe note ndị dị na pool Orchard enweghị ike. E-akpa ego nke na-eweghachi data site na mkpụrụokwu nzuzo amaghị uru ahụ, ọ ga-anwale ha abụọ. ZIP 326 chọrọ ka ọkọlọtọ ahụ bụrụ otu n’akaụntụ niile ma machibido imepụta igodo `use_qsk = true` tupu NU6.3 arụ ọrụ na Mainnet. Ya mere, igodo e si na akaụntụ dị adị tupu Ironwood bupụ bụ igodo `use_qsk = false`, ọ na-anọgidekwa na-arụ ọrụ nke ọma maka akaụntụ ahụ. Echela na igodo e si n’otu akaụntụ bupụ na-akọwa akaụntụ ọzọ.

## Igodo nlele na hardware wallet

Ịbanye aka n’ụzọ oyi dabere n’otu nkewa a. Hardware wallet na-ebupụ igodo nlele (UFVK, ma ọ bụ FVK Orchard na Ledger) gaa na ngwa enyemaka, nke ji ya nyochaa akaụntụ ahụ ma kwadebe Azụmahia. Igodo imefu ego na-anọ n’ime ngwaọrụ ahụ. Ngwa enyemaka ahụ nwere ike ịhụ ihe niile ị na-eme na akaụntụ nke e chebere echebe, ya mere were ya dịka onye ọ bụla ọzọ ji igodo. Lee [Ịbanye aka n’ụzọ oyi maka ego e chebere echebe](/zcash-tech/shielded-cold-signing).

## Mbupụ igodo nlele

### Zallet

[Zallet](https://github.com/zcash/zallet) bụ e-akpa ego full node nọchiri nke dị n’ime zcashd. Ikike ibupụ na ibubata igodo nlele bịara na **v0.1.0-beta.2 (28 Julaị 2026)**, ya mere buru ụzọ lelee ụdị ị na-eji; ụdị ndị gara aga enweghị usoro ndị a. Arụmụka ọ bụla na-esochi aha usoro ahụ ga-abụ JSON ziri ezi, nke pụtara na ụkpụrụ ederede ga-edobe akara nhota abụọ nke ha. [Zallet Ntuziaka ntụaka ngwa ngwa](/using-zcash/zallet-quick-reference-guide) na-akọwa ụdị iwu izugbe.

Depụta ihe e-akpa ego ahụ nwere:

```bash
zallet rpc listaddresses
```

Bupụ igodo nlele zuru ezu jikọtara ọnụ nke akaụntụ ahụ site n’itinye Adreesị jikọtara ọnụ:

```bash
zallet rpc z_exportviewingkey '"<unified address>"'
```

Kama nke ahụ, bupụ igodo nlele na-abata jikọtara ọnụ nke akaụntụ ahụ, jiri arụmụka nhọrọ `ivk`:

```bash
zallet rpc z_exportviewingkey '"<unified address>"' true
```

Itinye Adreesị Sapling ga-ewepụta igodo nlele zuru ezu agbatịkwuru Sapling nke akaụntụ ahụ (`zxviews…`), dịka omume ochie zcashd. E nwere ihe abụọ amachibidoro dịka e dekọrọ: a na-ajụ Adreesị Sprout, a pụghịkwa ibupụ igodo nlele zuru ezu agbatịkwuru Sapling n’akaụntụ e bubatara n’onwe ya dịka nke a na-ele naanị, n’ihi na e-akpa ego ahụ enweghị ike iwughachi ya. Ụdị `ivk` na-arụ ọrụ maka akaụntụ e bubatara nke a na-ele naanị.

### E-akpa ego na-ebupụ igodo nlele site na ihu nke ha

Ibe [E-akpa ego](/using-zcash/wallets) na-edekọ nkwado igodo nlele na njikere Ironwood nke e-akpa ego ọ bụla. N’oge a na-ede ihe a, e-akpa ego ndị depụtara ma nkwado igodo nlele ma **Ironwood: Dị Njikere** gụnyere ZODL, Zingo!, Zkool, Cake, Zallet, zecd na Nozy. Lelee ibe ahụ kama nke a tupu ịdabere n’otu e-akpa ego, n’ihi na njikere na-agbanwe.

## Ibubata igodo nlele dịka akaụntụ a na-ele naanị

### Zkool

[Zkool](https://github.com/hhanh00/zkool2) bụ nhọrọ kacha mgbanwe ebe a, n’ihi na ọ na-anabata igodo jikọtara ọnụ yana nke ochie. README ya na-akọwa akaụntụ a na-ele naanị nke e mepụtara site na **igodo nlele jikọtara ọnụ** ma ọ bụ **igodo nlele agbatịkwuru Sapling**, tinyere igodo agbatịkwuru ochie nke e chebere echebe nke e si na zcashd bupụ. Tinye akaụntụ ọhụrụ, họrọ nhọrọ nke a na-ele naanị, tinye igodo `uview…` ma ọ bụ `zxviews…`; akaụntụ ahụ ga-emekọrịta ma gosipụta nguzozi na akụkọ ihe mere eme n’enweghị ikike imefu ego.

Nkwado protocol Ironwood na ịkwaga ego site na Orchard gaa na Ironwood bịara na Zkool 6.24.0 (20 Julaị 2026), ụdị 6.26.1 (2 Ọgọst 2026) mezikwara nchọpụta Azụmahia Ironwood na mempool. Ebe ọ bụ na NU7 arụ ọrụ na Mainnet (block 3,543,405), jiri [6.35.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.35.0) (25 Ọktoba 2026) ma ọ bụ nke ọhụrụ: ọ bụ ụdị Zkool mbụ e wuru na ogo mmalite Mainnet NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)).

6.35.0 na-anabatakwa **igodo nlele na-abata jikọtara ọnụ**. Tinye igodo `uivk…` n’ebe a na-etinyekarị igodo ọ bụla, Zkool ga-emepụta akaụntụ nke na-abata naanị: ọ na-egosi ihe akaụntụ mbụ natara, tinyere memo, ma ọ dịghị ihe o zipụrụ ([zkool2#1348](https://github.com/hhanh00/zkool2/pull/1348)). Igodo na-abata enweghị ike ịhụ ihe e mefuru, ya mere nguzozi akaụntụ ahụ bụ mkpokọta ihe a natara, ọ bụghị ihe fọdụrụ, akaụntụ ahụ enweghịkwa ike imefu ego. Zkool nwekwara ike ibupụ UIVK nke akaụntụ ([zkool2#1347](https://github.com/hhanh00/zkool2/pull/1347)).

### Zallet

```bash
zallet rpc z_importviewingkey '"<zxviews… key>"' '"whenkeyisnew"' 0
```

Arụmụka nke abụọ bụ iwu nyocha ọzọ: `"whenkeyisnew"` (nke a na-eji na mbụ), `"yes"` ma ọ bụ `"no"`. Nke atọ bụ ogo block a ga-amalite nyocha ọzọ na ya. Zallet na-ebubata igodo ahụ dịka akaụntụ a na-ele naanị ma na-edekọ Azụmahia ndị na-abata na ndị na-apụ maka Adreesị ya n’enweghị ikike imefu ego.

**Zallet na-ebubata naanị igodo nlele zuru ezu agbatịkwuru Sapling.** Ọ gaghị ebubata igodo nlele zuru ezu jikọtara ọnụ `uview…`, n’agbanyeghị na ọ nwere ike ibupụ otu. Iji nye mmadụ ohere ịgụ akaụntụ jikọtara ọnụ dum, bupụ UFVK ahụ site na Zallet ma bubata ya n’ime e-akpa ego na-anabata igodo jikọtara ọnụ, dịka Zkool.

Iji mee ka igodo e bubatara bụrụ faịlụ akụkọ Azụmahia zuru ezu, nke nwere txid, ugwo na memo, lee [Mbupụ akụkọ ihe mere eme nke Azụmahia site na Viewing Key](/guides/viewing-key-transaction-export).

## Ihe gbanwere, na ihe ị ga-akwụsị ịchọ

Ọ bụrụ na i sooro ụdị ibe a gara aga, ma ọ bụ ntụgharị ya, ụzọ atọ anaghịzi arụ ọrụ.

- **`zcash-cli z_exportviewingkey` na `z_importviewingkey`.** zcashd kwụsịrị ọrụ mgbe nkwado ya gwụrụ na 18 Julaị 2026, ọ naghịkwa arụ ọrụ ọzọ. Usoro ndị Zallet nwere otu aha ahụ bụ ndị nọchiri ya; lee [ntuziaka ịkwaga](/guides/migration-guide-zcashd-to-zebrad-zallet).
- **Ntuziaka Ywallet.** Ywallet akwụsịla ịnata mmelite, Zkool nọchirikwa ya; ọ na-anabata ụdị igodo ndị ahụ. Ibe E-akpa ego na-egosi na Ywallet **Ironwood: Adịghị Njikere**, ya mere tụọ ndị mmadụ aka na Zkool kama.
- **zcashblockexplorer.com/vk.** Ọrụ ahụ na-eweghachi HTTP 503 yana asambodo na-ezighi ezi, e wepụla ya kama ịchọta onye ga-anọchi ya. Idozi igodo nlele n’ime weebụsaịtị na-enyefe akụkọ Azụmahia gị dum n’aka onye ọ bụla na-arụ weebụsaịtị ahụ, nke bụ nhọrọ kacha adịghị nchebe n’ime atọ ndị dị n’ibe ochie ahụ. Kama nke ahụ, bubata igodo ahụ n’ime e-akpa ego ị na-arụ.

## Nlereanya / Ntụnyere

### Windo onye nyocha

Were akaụntụ nke e chebere echebe dịka ime ụlọ nchekwa dị n’ụlọ akụ:

- **Igodo imefu ego** bụ igodo ime ụlọ ahụ. Onye ọ bụla ji ya nwere ike imepe igbe ma wepụ ihe dị n’ime ha.
- **Igodo nlele** bụ windo onye nyocha si na ya eleba anya n’ime ụlọ ahụ. Onye nyocha nwere ike ịhụ igbe ọ bụla a na-ebuba na nke a na-ebupụ, gụọ ihe e dere na ha, ma debe ndekọ — ma windo ahụ enweghị aka imeghe. Onye na-ele anya na ya enweghị ike ịkwaga ihe ọ bụla dị n’ime ụlọ ahụ.

### Ihe windo ahụ na-apụghị igosi

Windo ahụ chere ihu n’ime ụlọ ahụ, ọ bụghị n’ụwa dị n’èzí. Ọ na-egosi ihe ndị akaụntụ a na-enyocha na-eme n’ebe e chebere echebe; ọ naghị eme ka onye na-ekiri ya bụrụ onye na-ahụ blockchain niile, ọ naghịkwa ekwe ka onye ahụ jikọta ihe akaụntụ ahụ na-eme na akụkọ ihe mere eme onye ọzọ nke na-echeghị nchebe. Ebe a na-etinye windo ahụ n’ogo akaụntụ, inye mmadụ oghere ile anya maka otu igbe ego (otu Adreesị) ka na-enye ya ohere ịhụ ihe niile na-abata n’ime ụlọ ahụ — nke a bụkwa kpọmkwem ihe mere e ji nwee iwu gbasara iji igodo kacha warara.

## Nkọwa miri emi

### Nnwale imeghe: otu nlele si arụ ọrụ

Azụmahia nke e chebere echebe ọ bụla na-ezo ederede plaintext nke note ya maka onye nnata e zubere. E-akpa ego ji igodo nlele na-eme **nnwale imeghe**: maka Azụmahia ọ bụla ọ hụrụ na chain, ọ na-anwa iji igodo ahụ mepee ederede nzuzo nke note. Ihe mepere na-ekpughe ọnụ ahịa note ahụ, diversifier onye nnata na memo. Mgbalị na-emezughị na-efu ihe dịka nke mezuru, n’ihi na usoro dị ọnụ ahịa, nkwekọrịta igodo, na-eme tupu e-akpa ego amata ma note ahụ ọ bụ nke ya; ya mere ọnụ ahịa nyocha na-arị elu maka igodo ọ bụla e-akpa ego na-enyocha (lee [Ịchọpụta ego e kwụrụ n’ụzọ e chebere echebe](Detecting_Shielded_Payments.md)). Nke a bụ ihe mere otu igodo nlele na-abata ji na-arụ ọrụ n’ofe pool Orchard na Ironwood — [ZIP 326](https://zips.z.cash/zip-0326) ji metụta onye nnata na *protocol* Orchard, ya mere ederede nzuzo note Ironwood bụ nke Orchard ma a na-anwale imeghe ha site na igodo nlele Orchard nke akaụntụ ahụ, n’okpuru mpaghara izo ederede note Ironwood.

### Zuru ezu na na-abata: ihe usoro inweta igodo na-ekpebi

Igodo nlele **zuru ezu** nwere ike inweta ikike ịhụ ihe na-apụ, nke na-eme ka onye nyocha nwee ike iwughachi akụkụ *onye zitere* nke nnyefe ozugbo e mepere Azụmahia ahụ. Igodo **na-abata** na-akwụsị tupu ebe ahụ kpachapụrụ anya: ọ na-achọpụta ma mepee note ndị na-abata, ma ọ pụghị iwughachi njikọ nke ndị na-apụ. Usoro inweta otu ikike site na nke ọzọ na-aga naanị otu ụzọ — a na-enweta igodo na-abata *site na* igodo zuru ezu, ọ bụghịkwa n’ụzọ ọzọ — nke a na-eme ka “na-abata naanị” bụrụ mmachi n’ezie, ọ bụghị naanị nkwa. Ọkọlọtọ `use_qsk` sitere na [ZIP 2005](https://zips.z.cash/zip-2005) na-agbanwe usoro inweta igodo ahụ n’onwe ya, ya mere igodo `use_qsk = true` bụ ezinụlọ igodo dị iche, ọ bụghị ụdị mgbanwe nke nke ochie.

## Ihe ọ pụtara n’omume

- **Maka exchange na ndị na-ahazi ịkwụ ụgwọ:** tinye igodo nlele na-abata nke akaụntụ ahụ (ma ọ bụ UFVK maka ịhụ ihe niile) n’ime node nchọpụta ma jikọta ego ndị ahịa tinyere na-akpaghị aka, dịka ị ga-eme na Adreesị Oha — ma igodo imefu ego onye ahịa anaghị ahapụ ebe nchekwa oyi.
- **Maka ndị nyocha na ihe akaebe nke ihe onwunwe:** igodo nlele zuru ezu na-eme ka “tụkwasị anyị obi” ghọọ “nyochaa nke a”: nguzozi na akụkọ Azụmahia zuru ezu maka akaụntụ a na-enyocha, n’enweghị ike imetụ ha aka. Jikọta ya na [Nkọwa gbasara ịkwụ ụgwọ](/zcash-tech/payment-disclosures) maka ihe akaebe otu oge gbasara otu ịkwụ ụgwọ.
- **Maka nyocha kwesịrị ekwesị:** nye onye gị na ya na-emekọ ihe igodo maka akaụntụ metụtara ọrụ ahụ, ọ bụghị e-akpa ego gị dum. Ọ bụrụ na mmekọrịta ahụ akwụsị, gbanwee akaụntụ ahụ.
- **Maka ịhọrọ ngwá ọrụ:** Zallet na-ebupụ UFVK ma na-ebubata igodo nlele zuru ezu agbatịkwuru Sapling; Zkool na-anabata igodo jikọtara ọnụ na nke ochie dịka akaụntụ a na-ele naanị. Lelee ibe [E-akpa ego](/using-zcash/wallets) maka tebụl njikere Ironwood dị ugbu a tupu ịhọrọ otu e-akpa ego dịka ọkọlọtọ.
- **Ọnụ ahịa ikpughe ihe na-adịgide adịgide:** onye ọ bụla ọzọ ji igodo bụ akara kredit Nzuzo na-adịgide adịgide nke ị na-apụghị imechi. Nye igodo maka mmekọrịta ọ bụla, machie ha n’otu akaụntụ, ma debe ndekọ onye ji ihe.

## Mmejọ ndị a na-emekarị

| Ihe ndị mmadụ na-echekarị | Ihe bụ eziokwu |
| --- | --- |
| “Igodo nlele nwere ike imefu ego ahụ ma ọ bụrụ na ọ daa n’aka onye ọzọ.” | Ọ gaghị eme ya. Igodo nlele enweghị ikike imefu ego; ihe kacha njọ nwere ike ime ma ọ daa n’aka onye ọzọ bụ ikpughe akụkọ ihe mere eme. |
| “Enwere m ike kagbuo igodo nlele ma emechaa.” | Ị pụghị. Igodo i nyefere mmadụ na-arụ ọrụ ruo mgbe ego ahụ kwagara na akaụntụ onye nke ọzọ enweghị igodo ya. |
| “Ịbupụ UIVK maka otu Adreesị na-egosi naanị Adreesị ahụ.” | Igodo nlele metụtara akaụntụ. UIVK na-egosi ihe na-abata maka pool niile dị na akaụntụ ahụ. |
| “`zcash-cli z_exportviewingkey` ka na-arụ ọrụ.” | Mba. zcashd kwụsịrị ọrụ mgbe nkwado ya gwụrụ na 18 Julaị 2026; jiri Zallet `z_exportviewingkey` / `z_importviewingkey` kama. |
| “Idozi igodo nlele n’ime ngwá ọrụ weebụ adịghị ize ndụ n’ihi na ọ bụ naanị maka ịgụ.” | Ịgụ naanị ka pụtara na ị na-enyefe akụkọ Azụmahia gị dum maka akaụntụ ahụ n’aka onye ọ bụla na-arụ saịtị ahụ. Bubata igodo ahụ n’ime e-akpa ego ị na-arụ. |
| “Zallet nwere ike ibubata igodo nlele ọ bụla Zallet nwere ike ibupụ.” | Mba. Zallet na-ebubata naanị igodo nlele zuru ezu agbatịkwuru Sapling; igodo `uview…` jikọtara ọnụ ga-abanye n’e-akpa ego na-anabata igodo jikọtara ọnụ, dịka Zkool. |

## Ibe ndị metụtara ya

- [Nkọwa gbasara ịkwụ ụgwọ](/zcash-tech/payment-disclosures) — igosi nkọwa ahọpụtara nke otu ịkwụ ụgwọ n’enyeghị ohere na-aga n’ihu n’akaụntụ
- [Adreesị jikọtara ọnụ](/zcash-tech/unified-addresses) — ọkwa Adreesị nke na-ebu ndị nnata igodo nlele
- [Ironwood](/zcash-tech/ironwood) — pool nke e chebere echebe NU6.3 nke Orchard na-akwaga ego n’ime ya
- [Turnstile](/zcash-tech/the-turnstile) — usoro ịkwaga ego site na Orchard gaa na Ironwood nke ndị na-ekiri nwere ike ịhụ
- [Ịbanye aka n’ụzọ oyi maka ego e chebere echebe](/zcash-tech/shielded-cold-signing) — etu hardware wallet si ekekọrịta igodo nlele ma debe igodo imefu ego
- [E-akpa ego](/using-zcash/wallets) — ndekọ e-akpa ego niile, nkwado igodo nlele na njikere Ironwood
- [Mbupụ akụkọ ihe mere eme nke Azụmahia site na Viewing Key](/guides/viewing-key-transaction-export) — ime ka igodo e bubatara bụrụ faịlụ akụkọ txid/ugwo/memo zuru ezu

## Ihe enyemaka

Jiri igodo nlele naanị mgbe ọ dị mkpa, họrọkwa igodo kacha warara nke ga-aza ajụjụ a jụrụ.

- [Nkọwa gbasara ịkwụ ụgwọ](/zcash-tech/payment-disclosures) - igosi nkọwa ahọpụtara nke otu ịkwụ ụgwọ n’enyeghị ohere na-aga n’ihu n’akaụntụ
- [ZIP 326: NU6.3 Ihe ọ pụtara nye e-akpa ego](https://zips.z.cash/zip-0326) — etu igodo nlele si arụ ọrụ n’ofe pool Orchard na Ironwood
- [ZIP 318: Ịkwaga ego site na Orchard gaa na Ironwood](https://zips.z.cash/zip-0318) — etu e-akpa ego si akwaga ego Orchard nke ya, na ihe igodo nlele nwere ike ịmata
- [ZIP 310](https://zips.z.cash/zip-0310) — nkọwapụta igodo nlele
- [Zallet ndekọ mgbanwe](https://github.com/zcash/zallet/blob/main/CHANGELOG.md) — ụdị wepụtara usoro RPC ọ bụla
- [Zkool README](https://github.com/hhanh00/zkool2/blob/main/README.md) — ụdị akaụntụ na igodo akwadoro
- [ECC, Nkọwa gbasara igodo nlele](https://electriccoin.co/blog/explaining-viewing-keys/)
- [ECC, Mpughe ahọpụtara na igodo nlele](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ECC, Zcash Viewing Key Ihe ngosi vidio](https://www.youtube.com/watch?v=NXjK_Ms7D5U&t=199s)
