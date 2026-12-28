<a href="https://github.com/zechub/zechub/edit/main/site/guides/Shielded_Payment_Processing_Developer_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# Nhazi nke e chebere echebe [shielded] a pụrụ ịtụkwasị obi Zcash payment: ntuziaka mmejuputa nke onye mmepụta

## TL;DR

- Nye invoice ọ bụla Adreesị akpa ego [address] nke Orchard naanị nke si n'otu akaụntụ, ma jikọta Kwụọ ụhwọ [payment] na Adreesị ahụ. Ejikọtala ha site na memo.
- Debe ego ka ọ bụrụ ọnụọgụ zatoshi zuru ezu. N'ime sync ọ bụla, chọpụta ọnọdụ invoice site na Kwụọ ụhwọ ya kama iji aka debe ọnọdụ ya.
- Lelee Zallet's `z_listtransactions`, ọ bụghị `z_listunspent`, ma mee ihe naanị dịka ọ na-egosi mgbe e-akpa ego [wallet] na-akọ na ya emekọla sync.
- Chere ihe dịka nkwenye 30 (nkeji 12.5) maka iwu ndị nkịtị, otu oge nchere ahụ e-akpa ego na-eji tupu block amalite ịpụta ngwa ngwa. Lelee hash block nke Kwụọ ụhwọ ọhụrụ megide node nke onwe unu ka reorg ghara ime ka a gụọ Kwụọ ụhwọ na-anọghịzi na chain.
- Tụọ anya Kwụọ ụhwọ ezughị ezu, nke ugboro abụọ, nke bịara n'oge, na nke dara. Kwụọ ụhwọ nke e chebere echebe anaghị ebu Adreesị onye zitere ya, ya mere nkwụghachi ego chọrọ Adreesị sitere n'aka onye ahịa.
- Zallet enweghị ike ibubata viewing key Orchard. [Hazie akaụntụ nnata](#set-up-a-receiving-account) na-akọwa ihe a ga-eme kama.

Ntuziaka a na-ekwu maka akụkụ ụlọ ahịa ma ọ bụ ngwa nke na-atụgharị …onye ahịa zitere ZEC… ka ọ bụrụ …akwụla ụgwọ iwu a…: invoice, ịchọpụta Kwụọ ụhwọ, nkwenye, reorg na ọnọdụ ndị siri ike nke ndị ahịa na-akpata. E dere ya maka ndị mmepụta na-arụ ọrụ nke onwe ha [Zebra](/zcash-tech/zebra-full-node) node na [Zallet](/zcash-tech/zallet) e-akpa ego. Ọ bụrụ na unu achọghị ịrụ nke ọ bụla n'ime ihe ndị ahụ, [BTCPay Server's Zcash plugin](/guides/btcpayserver-zcash-plugin) ma ọ bụ otu n'ime [ndị na-ahazi Kwụọ ụhwọ](/using-zcash/payment-processors) ga-arụ ọrụ ahụ maka unu.

Iwu ọ bụla dị n'okpuru nwere koodu na-arụ ọrụ sitere na obere injin Kwụọ ụhwọ Node.js. Ọ nweghị ihe ndị ọzọ ọ dabere na ha, ọ na-abịa na nnwale ndị na-egosi ọnọdụ niile dị na ibe a: [koodu na nnwale ndị so ya](https://github.com/pearl-max468/zec-shielded-payments-example).

[Ịchọpụta Kwụọ ụhwọ nke e chebere echebe](/zcash-tech/detecting-shielded-payments) na-akọwa otú e-akpa ego si achọta Kwụọ ụhwọ na chain ebe enweghị ike idepụta ihe ọ bụla site na Adreesị, nakwa ihe nke ahụ na-efu. Ibe a na-amalite n'ebe ibe ahụ kwụsịrị.

## Ihe unu na-arụ

```text
customer wallet ──pays──▶ Zcash network
                               │
                        zebrad (node)   ◀── tip and block hashes, for reorg checks
                               │
                        zallet (wallet) ◀── invoice addresses, received payments
                               │  JSON-RPC over localhost
                        payment service ──  database: invoices, payments, events
                               │  signed webhooks
                           your shop
```

Iwu atọ na-ejikọta atụmatụ a:

1. **Otu Adreesị maka invoice ọ bụla.** Kwụọ ụhwọ e zigara na Adreesị invoice bụ nke invoice ahụ. Ejikọtala ya site n'ịtụgharị memo, ejikọtala ya site n'ịtụle ego.
2. **A na-agbakọ ọnọdụ, ọ bụghị iji aka ekenye ya.** N'ime sync ọ bụla, a na-agbakọkwa invoice niile na-emeghe site na Kwụọ ụhwọ e dekọrọ maka ha. Mee otu sync ahụ ugboro abụọ, ma ọ bụ kpọghachi ya ọzọ mgbe sistemụ kwụsịrị, ihe ga-apụta ga-abụ otu azịza ahụ.
3. **Node unu na-ekpebi ihe dị na chain.** E-akpa ego na-agwa unu Kwụọ ụhwọ ndị ọ chọtara. Node Zebra unu na-ekpebi ma block ndị ha dị na ya ka so na chain.

## Tupu unu amalite

- **Ụdị ngwanrọ.** E jiri Zallet v0.1.0-beta.5 (17 Disemba 2026) na Zebra v8.0.1 nwalee ihe niile dị ebe a. Zallet beta.5 chọrọ `zebrad` 8.0.0 ma ọ bụ nke ọhụrụ, ọ bụghị ụdị ndị a tọhapụrụ tupu nke ikpeazụ nke 8.0.0, ndị na-adịghị arụ ọrụ NU8 na Mainnet. Wuo `zebrad` na njirimara `indexer`, tọọ `indexer_listen_addr`, ma mee ya n'otu igwe ahụ dị na Zallet, dịka akwụkwọ [Zallet](https://zcash.github.io/zallet/) si kọwaa. Backend chain nke Zallet na-arụ ọrụ naanị na Linux.
- **Zallet ka bụ beta.** Aha RPC na mpaghara ya na-agbanwe n'etiti ụdị ngwanrọ dị iche iche. Tupu unu atụkwasị aha mpaghara dị n'ibe a obi, mee `zallet rpc help` megide binary nke unu, dịka ntụaka ngwa ngwa [Zallet](/using-zcash/zallet-quick-reference-guide) si atụ aro.
- **Na-emelite Zebra mgbe niile.** Ụdị Zebra na-akwụsị onwe ha n'ogo a kapịrị ọnụ ka onye ọ bụla ghara iji iwu consensus ochie. Ihe e dere na v8.0.1 na-ekwu na 8.0.x ga-enye ịdọ aka ná ntị mgbe block 3,752,931 gasịrị, ma kwụsị mgbe block 3,777,123 gasịrị, ihe dị ka 12 Jenụwarị 2027. Sava Kwụọ ụhwọ na node kwụsịrị agaghịzi ahụ Kwụọ ụhwọ, ya mere dọọ aka ná ntị mgbe ogo node gbanwere.
- **Debe ọdụ ụgbọ mmiri niile ka ha bụrụ nke nzuzo.** JSON-RPC nke Zallet na Zebra bụ HTTP nkịtị nwere Basic auth. Ọdụ ụgbọ mmiri indexer nke Zebra (`indexer_listen_addr`), nke Zallet si na ya agụ ọnọdụ chain, enweghị nchekwa nbanye ma ọlị. Kee ha niile na `127.0.0.1`. Zallet na-ajụ `bind` na-abụghị loopback ma ọ bụrụ na unu edoghị `allow_insecure_remote_bind`. Jiri `zallet add-rpc-user <name>` mepụta nzere Zallet.
- **Gbanwee JSON-RPC nke Zebra ka ọ rụọ ọrụ.** Ọ naghị arụ ọrụ ruo mgbe unu setịpụrụ `listen_addr`; uru a tụrụ aro bụ `127.0.0.1:8232` na Mainnet. Na ndabara, Zebra na-ede faịlụ cookie maka nyocha onye ọrụ, ma ọ bụ unu nwere ike ịtọ `rpc_user` na `rpc_password`. Zallet na-eji ya maka mempool na izipu Azụmahia [transaction], ọrụ unu na-ejikwa ya maka hash block.

## Hazie akaụntụ nnata

Sava Kwụọ ụhwọ kwesịrị ịhụ Kwụọ ụhwọ na-abata ma nye Adreesị. O kwesịghị inwe ike imefu ego. Otu unu ga-esi mee nke a dabere n'otu oghere dị na Zallet ugbu a.

**Zallet enweghị ike ibubata viewing key Orchard.** Na v0.1.0-beta.5, `z_importviewingkey` na-anabata naanị extended full viewing keys Sapling nke `zxviews…`. Igodo nlele jikọtara ọnụ zuru ezu ma ọ bụ nke na-abata na-akụ afọ n'ala site na …Invalid viewing key…. Akaụntụ nlele Sapling naanị enweghị ike ịhụ Kwụọ ụhwọ Orchard ma ọ bụ Ironwood. Ebe ọ bụ na NU8, enweghị uru ọhụrụ nwere ike ịbanye na pool Sapling, ya mere naanị ndị ahịa ka ji ego Sapling nwere ike ịkwụ ụgwọ na Adreesị Sapling. Akaụntụ Sapling naanị ga-atụ uche ihe fọrọ nke nta ka ọ bụrụ Kwụọ ụhwọ niile. Ibe [Zallet](/zcash-tech/zallet) na-ekwu na enwere ike ibubata viewing keys jikọtara ọnụ, mana koodu isi beta.5 anaghị akwado nke ahụ.

Ya mere, e nwere nhazi abụọ na-arụ ọrụ.

### Nhọrọ 1: Zallet akpọchiri akpọchi nke nwere akaụntụ nnata nke ya

Zallet na-ezobe mnemonic na Igodo ego mgbe niile n'ime njirimara [`age`](https://age-encryption.org), a pụkwara ichekwa njirimara ahụ site na passphrase. Zallet nke a na-emegheghị njirimara ya ka na-amalite, na-enyocha block na mempool, ma na-aza oku niile ntuziaka a ji eme ihe: `z_getaddressforaccount`, `z_listtransactions`, `z_listunifiedreceivers` na `getwalletstatus`. Nyocha chọrọ viewing keys naanị, nke Zallet na-edebeghị na nzobe n'ime `wallet.db`. Oku ọ bụla ga-emefu ego, dị ka `z_sendmany` ma ọ bụ `z_sendfromaccount`, ga-adaba na njehie -13, …Wallet is locked….

Hazie ihe ndị a tupu sava amalite ịnata okporo ụzọ:

1. Mgbe Zallet kwụsịrị, mepụta njirimara e ji passphrase chekwaa na mnemonic. Họrọ passphrase dị ogologo, echekwala ya na sava.

   ```bash
   zallet generate-encryption-identity -p
   zallet init-wallet-encryption
   zallet generate-mnemonic
   ```

2. Debe nkwado ndabere nke mnemonic. Zallet anaghị egosi ya ma ọlị, ya mere bupụ ya ma jiri ngwá ọrụ `age` tọpụ nzobe nke faịlụ ahụ e bubatara, dee mkpụrụokwu ndị ahụ na mpempe akwụkwọ mgbe unu na-anọghị n'ịntanetị, echekwala otu nke e tọpụworo nzobe ya. Mgbe ahụ gosi na nkwado ndabere ahụ dị mma, mgbe Zallet ka kwụsịrị. Ruo mgbe unu mere nke a, ma `z_getnewaccount` ma `z_getaddressforaccount` ga-ajụ site na njehie -18.

   ```bash
   zallet export-mnemonic --armor --seedfp <seed fingerprint> > mnemonic.age
   age -d -i ~/.zallet/encryption-identity.txt mnemonic.age
   zallet confirm-backup
   ```

3. Malite Zallet ma hapụ ya ka ọ mee sync. Mepee ya otu nkeji, mepụta akaụntụ nnata maka Kwụọ ụhwọ ndị ahịa naanị, ma kpọchie ya ọzọ. `@-` na-eme ka `zallet rpc` rịọ passphrase n'ebughị ụzọ gosipụta ya, nke na-eme ka ọ ghara ịbanye n'akụkọ ihe shei unu.

   ```bash
   zallet rpc walletpassphrase @- 60
   zallet rpc z_getnewaccount '"shop-payments"'
   zallet rpc walletlock
   ```

Site n'oge ahụ gaa n'ihu, emeghela e-akpa ego a na sava Kwụọ ụhwọ. Ọ ga-alaghachi n'ọnọdụ akpọchiri mgbe amalitegharịrị ya, n'ihi na Zallet anaghị arịọ passphrase mgbe ọ na-amalite.

Iji bugharịa ego ahụ, binye aka n'ebe ọzọ:

- Weghachite mnemonic ahụ n'ime e-akpa ego dị n'igwe ọzọ ma ziga ego niile n'ebe nchekwa oyi, ma ọ bụ
- Wuo Azụmahia ahụ na sava site na `pczt_create` na `pczt_prove`, ndị na-achọghị igodo. Jiri `pczt_sign` binye aka na ya n'ime e-akpa ego nwere mkpụrụokwu mmalite. Mee `pczt_extract` ọzọ na sava, ka e-akpa ego ya dekọọ ego e mefuru, ma jiri `sendrawtransaction` nke Zebra kesaa Azụmahia ahụ.

Na-ebugharị ego mgbe niile ka obere ego nọrọ na akaụntụ nnata. Ịbugharị ego anaghị ehichapụ ihe unu dabere na ha: `z_listtransactions` ka na-edepụta Kwụọ ụhwọ e mefuru.

Mara ihe onye zuru sava ga-enweta na nhazi a:

- Kwụọ ụhwọ niile akaụntụ ahụ natara na nke ọ ga-anata, n'ihi na viewing keys na akụkọ ihe mere eme adịghị na nzobe n'ime `wallet.db`.
- Mnemonic e zoro ezo. Ego ahụ na-adị nchebe naanị ma ọ bụrụ na passphrase ahụ ka dị nchebe.

### Nhọrọ 2: ihe nyocha nke na-anabata viewing key jikọtara ọnụ

Ọ bụrụ na enweghị ihe metụtara imefu ego kwesịrị imetụ sava aka, ọbụna ma e zoro ya ezo, jiri ihe nyocha na-anabata viewing key jikọtara ọnụ. [BTCPay Server Zcash plugin](/guides/btcpayserver-zcash-plugin) na-eme nke a site na backend Zkool na UFVK. Injin dị na ntuziaka a chọrọ naanị oku e-akpa ego atọ, `addressForIndex`, `status` na `listReceived`, ya mere unu nwere ike iji ihe nyocha ọzọ dochie adapter Zallet ma hapụ ihe ndị ọzọ niile otu ha dị. Ozugbo Zallet nwere ike ibubata viewing keys jikọtara ọnụ, akaụntụ e si na viewing key na-abata mepụta ga-abụ nhazi kacha mfe.

Ihe ọ bụla na-enyocha n'ọnọdụ unu ga-aghọta Ironwood. Notes Ironwood nwere plaintext lead byte dị iche na nke notes Orchard ([ZIP 2005](https://zips.z.cash/zip-2005)), ya mere ihe nyocha ga-amata Ironwood iji gụọ ha. Lelee nke a tupu unu atụkwasị ihe nyocha obi. [Viewing keys](/zcash-tech/viewing-keys) na-ekwu na Zkool gbakwunyere nkwado Ironwood na ụdị 6.24.0. Igodo ahụ n'onwe ya dị mma: viewing key e kere tupu NU6.3 ka na-achọta Kwụọ ụhwọ Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).

## Mepụta invoice

### Debe ego ahụ ka ọ bụrụ zatoshi

Tụgharịa ọnụ ahịa ahụ gaa na ZEC otu ugboro, mgbe a na-emepụta invoice, ma chekwaa ya dịka ọnụọgụ zatoshi zuru ezu (1 ZEC = 100,000,000 zatoshi). Ejikọtala ma ọ bụ tụnyere ZEC dịka ọnụọgụ floating-point: na JavaScript `0.1 + 0.2 !== 0.3`.

Nye invoice ahụ obere oge ọ ga-adị irè, nkeji 15 na ndabara, ka ọnụego mgbanwe unu kwupụtara ghara ịgbanwe nke ukwuu. E-akpa ego na-akwụ ụgwọ arịrịọ ZIP 321 na-agbakwunye ugwo netwọk n'elu ego ahụ, ya mere ego zuru ezu na-abata. Exchange nke na-ewepụ ugwo iwepụ ego ya n'ime ego ahụ ga-akwụ obere, invoice ahụ ga-egosikwa na ọ bụ `underpaid`.

```js
function zecToZats(input) {
  const m = /^(\d+)(?:\.(\d{1,8}))?$/.exec(String(input).trim());
  if (!m) throw new Error(`invalid ZEC amount: ${input}`);
  return BigInt(m[1]) * 100_000_000n + BigInt((m[2] || "").padEnd(8, "0"));
}
```

### Nye Adreesị ọhụrụ mgbe ọ bụla

Otu akaụntụ nwere ike imepụta Adreesị dị iche iche fọrọ nke nta ka ọ bụrụ na ha enweghị njedebe. Ọ bụrụ na mmadụ enweghị viewing key, ọ nweghị onye nwere ike ịmata na ha niile bụ nke otu e-akpa ego, ma nyochaa ha niile anaghị efu ihe karịrị ịnyocha otu. Jiri oghere nọmba invoice, diversifier index, nweta Adreesị ọhụrụ maka invoice ọ bụla:

```bash
zallet rpc z_getaddressforaccount '"<account_uuid>"' '["orchard"]' 1042
```

Rịọ naanị maka `["orchard"]`:

- **Kwụọ ụhwọ Ironwood na-abata na ndị nnata Orchard.** Enweghị ụdị nnata Ironwood dị iche. Onye nnata bụ nke protocol Orchard, ọ bụghị nke pool, ma kemgbe NU6.3, e-akpa ego na-eziga ego ga-ebuga ya na pool Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).
- **Emechiela Sapling ịnata ego ọhụrụ.** Kemgbe [NU8](/zcash-tech/nu8) rụrụ ọrụ na Disemba 2026, pool Sapling anaghị anabata uru ọhụrụ, e-akpa ego ekwesịghịkwa imepụta Adreesị jikọtara ọnụ nwere onye nnata Sapling ([ZIP 219](https://zips.z.cash/zip-0219)).
- **Onye nnata Oha ga-eme ka Kwụọ ụhwọ bụrụ nke ọha.** Ịhapụ `receiver_types` ka ọ tọgbọ chakoo na-agbakwụnyekwa otu, nke ahụ na-adọta Zallet n'ime oke Oha nke gap, nke ga-emecha jụ Adreesị ọhụrụ.

Ịrịọ otu index ugboro abụọ na ụdị ndị nnata ahụ bụ otu na-eweghachite otu Adreesị ahụ. Nke a na-eme ka oku ahụ dị nchebe ịnwale ọzọ. Chekwaa index ahụ na invoice, enyela invoice abụọ otu index.

Ejikọtala Kwụọ ụhwọ site n'eriri ederede kpọmkwem unu gosiri. `z_listtransactions` na-akọ Adreesị e-akpa ego chekwara maka note ọ bụla, ọ dịghịkwa ihe na-ekwe nkwa na ọ bụ otu eriri ederede ahụ. Jikọta ya site na uru `orchard` nke `z_listunifiedreceivers` weghachitere maka Adreesị ahụ kama, Adreesị jikọtara ọnụ nke nwere naanị otu onye nnata ahụ:

```js
async addressForIndex(index) {
  const res = await this.rpc.call("z_getaddressforaccount", [this.accountUuid, ["orchard"], index]);
  const { orchard } = await this.rpc.call("z_listunifiedreceivers", [res.address]);
  return { address: res.address, receiver: orchard }; // show `address`, match on `receiver`
}
```

Ịpị bọtịnụ …Kwụọ ụgwọ… ugboro abụọ ekwesịghị imepụta invoice abụọ. Mee ka ID iwu bụrụ nke pụrụ iche na nchekwa data, ma weghachite invoice dị adị ma ọ bụrụ na ọ dịlarị.

### Tọọ oge ngafe na n'ogo block

Dekọọ uru oge ngafe abụọ:

- `expires_at`: oge elekere, maka ibe ịkwụ ụgwọ unu.
- `expiry_height`: ogo dị ugbu a tinyere oge ndụ ekewara na sekọnd 25. Nke a na-enye oge ngafe dabere na chain maka ọnọdụ backend unu kwụsịrị mgbe onye ahịa kwụrụ ụgwọ.

A na-agụta Kwụọ ụhwọ dịka nke invoice ma ọ bụrụ na unu hụrụ ya tupu `expires_at`, ma ọ bụ ọ bụrụ na e gwupụtara ya na ogo `expiry_height` ma ọ bụ n'okpuru ya. Akụkụ [ọnọdụ pụrụ iche](#edge-cases) na-akọwa ihe mere ha abụọ ji dị mkpa.

### Gosi arịrịọ ịkwụ ụgwọ

Tinye Adreesị na ego ahụ n'ime URI [ZIP 321](https://zips.z.cash/zip-0321), gosi ya dịka koodu QR na njikọ, ka e-akpa ego onye ahịa tinye ihe niile ma ha naanị ekwenye. [URI arịrịọ ịkwụ ụgwọ](/using-zcash/payment-request-uris) na-akọwa usoro maka ndị ọrụ.

```text
zcash:u1…?amount=0.25&message=Order%2042
```

Dee ego ahụ dịka ọnụọgụ ZEC nkịtị nwere ebe iri na-adịghị karịa 8. Ọ bụrụ na unu tinye memo, ọ ga-abụ base64url na-enweghị padding, ọ gaghịkwa agafe byte 512. Memo dị na Adreesị Oha na-eme ka URI ahụ dum ghara ịdị irè. Koodu so ya na-ewu URI n'ụzọ a ma na-enyocha ha megide ihe atụ dị na ZIP 321 n'onwe ya.

Unu achọghị memo. Adreesị ahụ amatala invoice ahụ, e-akpa ego onye ahịa na-achịkwa memo, ya mere a pụghị ịtụkwasị ya obi. Ọ bụrụ na unu chọrọ ya maka ndekọ nke onye ahịa n'onwe ya, debe ya ka ọ bụrụ naanị ntụaka iwu, etinyekwala ozi nkeonwe na ya.

## Chọpụta Kwụọ ụhwọ

### Na-enyocha ugboro ugboro n’oge dị mkpirikpi

Zallet nwere ntọala `external.notify`, nke ya na `walletnotify` hà, mana etinyebeghị ya n’ọrụ: Zallet na-edekọ ịdọ aka ná ntị na a naghị eji nhọrọ ahụ eme ihe. Enweghịkwa API ndebanye aha, ya mere na-enyocha ugboro ugboro. Zallet n’onwe ya na-enyocha mempool nke node kwa sekọnd, ya mere ịlele ya kwa sekọnd 5 ruo 10 ezuru. Gbaa mbọ hụ na nyocha abụọ anaghị agbakọta n’otu usoro.

### Gụọ `z_listtransactions`, ọ bụghị `z_listunspent`

`z_listunspent` yiri oku doro anya a ga-eji, mana na beta.5, ọ bụghị nke a ga-eji chọpụta ịkwụ ụgwọ:

- Ọ naghị edepụta ịkwụ ụgwọ mempool ma ọlị, ọbụna mgbe e debere `minconf` na 0.
- Ọ na-ezo note nke zatoshis 1,000 ma ọ bụ ihe na-erughị ya, bụ ZIP 317 marginal fee kemgbe ZIP 2009 belatara ya site na 5,000.
- Ịkwụ ụgwọ na-apụ n’ime ya ozugbo i mepụtara Azụmahia nke na-emefu ya, ya mere ịchikọta ego gị ọnụ na-ehichapụ akụkọ ihe mere eme ịkwụ ụgwọ gị.
- Ihe nzacha `addresses` ya anaghị achọta ihe ọ bụla ma ọ bụrụ na i nyefee ihe karịrị otu Adreesị akpa ego.

`z_listtransactions` (nke akara ya bụ nke nnwale na koodu isi mmalite) na-edepụta Azụmahia ndị e gwupụtara na ndị a na-egwupụtabeghị, yana Adreesị akpa ego na uru zatoshis nke mmepụta ọ bụla. Ewepụla `end_height`, n’ihi na Zallet na-etinye naanị Azụmahia ndị a na-egwupụtabeghị ma ọ bụrụ na ewepụrụ ya. Mgbe ahụ, debe naanị mmepụta ndị bụ n’ezie ịkwụ ụgwọ ndị ahịa:

```js
for (const tx of page) {
  for (const o of tx.outputs) {
    if (o.to_account !== accountUuid) continue;    // outputs are listed per transaction, not per account
    if (o.is_change || !o.to_address) continue;     // change and internal outputs
    if (o.from_account === accountUuid) continue;   // your own transfers
    rows.push({
      txid: tx.txid, pool: o.pool, outputIndex: o.output_index,
      receiver: await orchardReceiver(o.to_address),
      valueZats: BigInt(o.value),                   // zatoshis (z_listunspent's `value` is ZEC)
      minedHeight: tx.mined_height,                 // null while unmined
      expired: tx.expired_unmined,
    });
  }
}
```

Nlele `from_account` na `is_change` na-emekwa ka ihe omume nlekọta akaụntụ nke gị ghara ịbanye n’akwụkwọ ndekọ. Ọ bụrụ na akaụntụ ka nwere ego Orchard site n’oge tupu NU6.3, ibugharị ya gafee [the turnstile](/zcash-tech/the-turnstile) nwere ike imepụta Azụmahia ndị yiri ka onye ahịa na-eji ego Orchard akwụ ụgwọ ([ZIP 318](https://zips.z.cash/zip-0318)). Ihe dị iche bụ ebe ego ahụ na-aga: mmepụta mbufe na-aga n’ebe ndị nnata ego mgbanwe nke ime gị nọ, nke ị naghị enye ndị ọzọ. Ya mere, hazie ịkwụ ụgwọ dịka onye nnata ha ruru si dị, ọ bụghị dịka ọdịdị Azụmahia si dị. Akaụntụ nnata e mepụtara mgbe NU6.3 gasịrị anaghị enwe ego Orchard, ya mere ọ dịghị mgbe ọ na-ahụ ihe ndị a.

Debe ịkwụ ụgwọ ọ bụla n’okpuru igodo `(txid, pool, output_index)`. Igodo a bụ ihe na-eme ka ntụnyere ndekọ ghara ịgụ otu ihe ugboro ugboro: nyocha ọzọ, ahịrị ndị pụtaghachiri na mmekọrịta data e mere ọzọ enweghị ike ime ka a gụọ otu mmepụta ugboro abụọ. Ọ bụrụ na otu Azụmahia kwụọ otu akwụkwọ ọnụahịa n’ime mmepụta abụọ, nke ahụ bụ ahịrị abụọ, ha abụọ ga-agụkwa.

### Jiri naanị e-akpa ego emekọrịtara data nke ọma mee ntụnyere ndekọ

Mgbe Zallet ka na-enweta data fọdụrụ, ma ọ bụ na-agbake site na reorg, ọ na-ejide mkpọchi mmekọrịta data. `getwalletstatus` na-egosi ya:

```json
{
  "node_tip":   { "blockhash": "…", "height": 3700120 },
  "wallet_tip": { "blockhash": "…", "height": 3700120 },
  "fully_synced_height": 3700120,
  "locked": false
}
```

`locked` ebe a pụtara …emekọrịtaghị data…, ọ bụghị nzobe e-akpa ego. Mafere mmekọrịta data niile mgbe:

- `locked` bụ eziokwu, ma ọ bụ `wallet_tip` ma ọ bụ `fully_synced_height` adịghị.
- `fully_synced_height` dị n’azụ node gị karịa block ole na ole.
- Node gị enweghị `wallet_tip.blockhash` n’ogo ahụ, nke pụtara na e-akpa ego dị n’alaka nke node tụfuru.

Ekpochapụla akwụkwọ ọnụahịa n’oge mmekọrịta data ị mafere. Ịkwụ ụgwọ ị na-enyochabeghị nwere ike ịdị n’ime block nke e-akpa ego erubeghị.

## Họrọ ọnụọgụ nkwenye

[ZIP 218](https://zips.z.cash/zip-0218) belatara oge dị n’etiti block ruo sekọnd 25 mgbe NU7 malitere ọrụ na Nọvemba 2026. Block ndị na-abịa ngwa ngwa na-eme ka ọtụtụ n’ime ha ghara ịdị irè. ZIP 218 na-ekwu na ọnụego block ndị na-aghọ ihe ochie n’usoro echiche dị ihe dịka 3.3%, ma e jiri ya tụnyere 0.4% a hụrụ tupu NU7, ebe nnwale e mere na devnet nwere node 99 tụrụ 4.9%. Ya mere, o yikarịrị ka a ga-ewepụ ịkwụ ụgwọ nwere otu nkwenye karịa ka ọ dị na mbụ.

Enweghị ọnụọgụ nkwenye gọọmentị maka ndị ahịa. Ntuziaka kacha nso bụ:

- [ZIP 315](https://zips.z.cash/zip-0315) na-atụ aro nkwenye 10 tupu e-akpa ego ewere ego onye ọzọ zitere dịka ego a pụrụ imefu. Nọmba ahụ dị tupu block sekọnd 25, mgbe block 10 na-ewe nkeji 12.5.
- ZIP 218 na-akọwa otu esi atụgharị ya. N’okpuru ụdị mgbakọ dabere na ike hash, otu nchebe ahụ megide ịtụgharị Azụmahia azụ na-ewe ugbu a ihe karịrị otu ụzọ n’ụzọ atọ nke oge ahụ. N’okpuru ụdị mgbakọ akụ na ụba, ọ na-ewe ihe dịka otu oge ahụ. Ichere nkeji 12.5 ochie pụtara ichere ihe dịka block 30.
- [ZIP 203](https://zips.z.cash/zip-0203): …UI na ọrụ agaghị adabere ma ọlị na Azụmahia enweghị nkwenye na Zcash.…

| Nkwenye | Oge na sekọnd 25 | Ojiji kwesịrị ekwesị |
|:--|:--|:--|
| 0 (ahụrụ, ma e gwupụtabeghị) | sekọnd | Gosipụta …anabatala ịkwụ ụgwọ, a na-akwado ya…. Ezipụla ngwongwo dabere na ya |
| 10 | ihe dịka nkeji 4 | Ego pere mpe, ebe mfu na-adịkarịghị site na ịtụgharị azụ bụ ihe a ga-anabata |
| 30 | nkeji 12.5 | Iwu nkịtị: otu oge ichere ahụ dị ka block 10 tupu NU7 |
| 60 ma ọ bụ karịa | nkeji 25 ma ọ bụ karịa | Nnyefe dị oke ọnụ ahịa ma ọ bụ nke a na-apụghị ịtụgharị |

[NU7 page](/zcash-tech/nu7) na-ekwukwa otu ihe ahụ: họrọ ọnụọgụ dabere n’oge na nchebe ị chọrọ, ọ bụghị n’ihi àgwà. Ihe ọ bụla ị họọrọ, gụọ nkwenye ruo na `fully_synced_height`, ọ bụghị ruo n’elu chain nke node gị, ka ị ghara inye otuto maka block ndị e-akpa ego enyochabeghị.

## Jikwaa reorg

Reorg na-eji setịpụ block dị iche dochie block ndị kacha ọhụrụ. Ịkwụ ụgwọ dị na block e dochiri ga-apụta ọzọ n’ime block ọhụrụ, nke a na-emekarị, ma ọ bụ pụọ n’ihi na Azụmahia na-emegide ya meriri, nke na-adịkarịghị.

Zallet na-ejikwa akụkụ e-akpa ego. Mgbe ọ bụla ọnụ ngwụcha chain gbanwere, ọ na-achọta ebe alaka ahụ kewara, tụgharịa azụ ma nyochaa ọzọ. A na-akara Azụmahia ndị dị n’elu ebe a tụgharịrị azụ dịka ndị a na-egwupụtabeghị kama ihichapụ ha, ha na-anọkwa na ndepụta `mined_height: null` ruo mgbe e gwupụtara ha ọzọ ma ọ bụ ha kubie ume.

Omimi reorg nwere ike iru na-emetụta ogologo oge ị ga-eji na-enyocha. Zebra na-edobe ihe ruru block 1,000 ọ nwere ike ịtụgharị azụ, ihe dị ka awa 7, dịka iwu node nke mpaghara. N’oge ọrụ dị arọ, ọ nwere ike idowe ihe ruru block 100. ZIP 218 na-ekwu na mmejuputa kwesịrị ịkwado ịtụgharị azụ opekata mpe block 600. Enweghị ihe ọ bụla na Mainnet na-enye nkwụsi ike ikpeazụ ugbu a: Crosslink na-arụ ọrụ naanị na Shielded Labs' Feature Net.

Ọrụ gị ka kwesịrị inyocha n’onwe ya, n’ihi na ọ na-echekwa ihe e-akpa ego gwara ya. Ngwa nhazi ahụ na-edekọ hash block nke ịkwụ ụgwọ ọ bụla e gwupụtara, ma na-eme nyocha abụọ dị mfe n’oge mmekọrịta data ọ bụla:

1. Ọ̀ ka nọ n’otu chain ahụ n’otu ogo ahụ ọnụ ngwụcha chain sitere na mmekọrịta data gara aga? Ọ bụrụ na ọ dị, ọ dịghị ihe gbanwere n’okpuru ya, ọ nweghịkwa ịkwụ ụgwọ e chekwara nke reorg nwere ike iwepụ. Nke a na-efu otu RPC.
2. Ọ bụrụ na ọ bụghị, jiri hash block nke node gị nwere n’ogo ahụ tụnyere hash block e chekwara maka ịkwụ ụgwọ ọ bụla na-adịbeghị anya. Ịkwụ ụgwọ ọ bụla block ya furu efu ga-alaghachi n’ọnọdụ nke a na-egwupụtabeghị, nkwenye ya ga-amalitekwa ọzọ.

```js
// Simplified from src/engine.js
const ancestryIntact = lastTipHash && (await chain.getBlockHash(lastTipHeight)) === lastTipHash;
if (!ancestryIntact) {
  for (const b of minedPaymentBlocksWithin(reorgWindow)) {
    if ((await chain.getBlockHash(b.mined_height)) !== b.block_hash) orphaned.push(b);
  }
}
```

`z_listtransactions` anaghị enye hash block, ya mere were ha na Zebra site na `getblockhash <height>`.

Ọ bụrụ na reorg ewepụ ịkwụ ụgwọ n’akwụkwọ ọnụahịa i markịrị dịka a kwụọla ụgwọ, welite ịdọ aka ná ntị kama ịgbanwe ọnọdụ ya nwayọ. Nke a ekwesịghị ime ma ọlị ma ọ bụrụ na e nwere nkwenye 30, mana ọ bụrụ na e zipụla ngwongwo, mmadụ kwesịrị ịma.

## Okwu pụrụ iche nke Edge

| Ihe merenụ | Ihe ngwa nhazi ahụ na-eme | Ihe ị ga-eme |
|:--|:--|:--|
| Onye ahịa kwụrụ ego kwesịrị ekwesị | `confirming`, mesịa `paid` mgbe nkwenye achọrọ gasịrị | Zipụ ngwongwo |
| Onye ahịa kwụrụ naanị akụkụ ego ahụ | `underpaid`, na-eche nke fọdụrụ ruo mgbe akwụkwọ ọnụahịa kubiri ume | Gosi ego fọdụrụ ma debe otu Adreesị akpa ego ahụ |
| Ịkwụ ụgwọ nke akụkụ ụfọdụ, akwụkwọ ọnụahịa kubiekwa ume | `expired`, ebe ego ahụ bụ `refund_due` | Nyeghachi ego ahụ, ma ọ bụ rịọ ha ka ha kwụọ akwụkwọ ọnụahịa ọhụrụ |
| Onye ahịa kwụrụ ugboro abụọ, ma ọ bụ kwụọ karịa | `paid`, ebe ego gafere bụ `refund_due` | Nyeghachi ego dị iche |
| Ịkwụ ụgwọ bịara mgbe akwụkwọ ọnụahịa kubiri ume | Enyeghị ya otuto. Edekọrọ ya dịka `refund_due` | Nyeghachi ego ahụ, ma ọ bụ jiri aka kwenye ịnakwere ya |
| A hụrụ ịkwụ ụgwọ tupu akwụkwọ ọnụahịa kubie ume, mana e gwupụtara ya mgbe e mesịrị | Ọ na-agụ: a hụrụ ya n’oge | Ọ dịghị ihe |
| Sistemu azụ gị anaghị arụ ọrụ mgbe ha kwụrụ | Ọ na-agụ ma ọ bụrụ na e gwupụtara ya tupu `expiry_height` | Ọ dịghị ihe |
| E gwupụtabeghị Azụmahia ahụ ma ọlị (ọ kubiela ume, ma ọ bụ Azụmahia na-emegide ya meriri) | Ọ na-akwụsị ịgụ mgbe Zallet kọrọ `expired_unmined`, ma ọ bụ mgbe ọ nọrọ block 240 n’ọnọdụ a na-egwupụtabeghị, tinyere mmemme `payment.stuck` | Nyochaa ya. Ọ bụrụ na e gwupụta ya ma emechaa, ọ ga-agụ ọzọ |
| Ọtụtụ mmepụta e zigara n’otu akwụkwọ ọnụahịa n’ime otu Azụmahia | Agbakọtara ọnụ | Ọ dịghị ihe |
| Mmepụta ego mgbanwe ma ọ bụ nke mbufe turnstile | E leghaara ha anya | Ọ dịghị ihe |
| Reorg tụgharịrị ịkwụ ụgwọ e mechiela azụ | Laghachi na `confirming` ma ọ bụ `awaiting_payment`, tinyere mmemme `payment_reversed` | Nyochaa tupu izipu ihe ọzọ |

Nkọwa ụfọdụ banyere ahịrị ndị na-apụtachaghị ìhè:

- **Azụmahia a na-adịghị egwupụta ma ọlị.** Azụmahia a na-egwupụtabeghị na-akwụsị ịdị irè n’ogo ngwụcha oge ya. Na NU7, ZIP 218 na-atụ aro ka e bulie mgbanwe ngwụcha oge ndabara nke e-akpa ego site na block 40 ruo 120, nke ka bụ ihe dịka nkeji 50 ([ZIP 203](https://zips.z.cash/zip-0203)). Zallet na-aga n’ihu idepụta Azụmahia a na-egwupụtabeghị ruo mgbe oge ahụ gafere, ma mesịa tọọ `expired_unmined`. Ogo ngwụcha oge nke 0 pụtara na Azụmahia ahụ agaghị akwụsị ịdị irè, ya mere Zallet anaghị ama ya dịka nke kubiela ume. Nye ịkwụ ụgwọ a na-egwupụtabeghị oge ngwụcha nke gị: ngwa nhazi ahụ na-akwụsị ịgụ ya mgbe block 240 gasịrị ma wepụta `payment.stuck` ka mmadụ nyochaa.
- **Ahịrị na-efu.** Zallet anaghị ehichapụ Azụmahia ndị a na-egwupụtabeghị, ya mere ịkwụ ụgwọ na-efu n’otu ndepụta bụ nsogbu, na-abụkarị ahịrị nke gbanwere ọnọdụ n’etiti ibe ndepụta mgbe Azụmahia ọhụrụ bịara. Ngwa nhazi ahụ na-eche ka ọ ghara ịhụ ya ugboro abụọ tupu ọ kwụsị ịgụ ịkwụ ụgwọ, nke dabakwara ndị nyocha na-ahapụ ahịrị ụfọdụ.
- **Oge ngwụcha dabere n’oge.** A na-ekpebi ma ihe bịara n’oge ma ọ bụ n’oge na-adịghị anya site na elekere gị na chain ọnụ, ọ bụghị site n’elekere gị naanị. Ihe nkesa nke kwụsịrị ịrụ ọrụ ekwesịghị ịjụ onye ahịa kwụrụ n’oge.

### Nyeghachi ego

Ịkwụ ụgwọ nke e chebere echebe anaghị ekpughe ebe o si bịa, ya mere ị gaghị ezighachi ego ahụ n’ebe o si bịa. Rịọ maka Adreesị akpa ego a ga-eji nyeghachi ego mgbe mkpa ahụ bilitere, ma ọ bụ nakọta otu nhọrọ n’oge ịkwụ ụgwọ. Ụfọdụ e-akpa ego na-etinye Adreesị akpa ego a ga-aza na memo, mana ọ dịghị ọkọlọtọ na-ekwe nkwa na ọ ga-adị, onye zitere ya nwekwara ikike ịchịkwa ya. Jiri sistemu akaụntụ nke gị gosi na Adreesị akpa ego ahụ bụ nke onye ahịa tupu iziga ya ego.

## Gwa ụlọ ahịa gị

Akpọla API ụlọ ahịa gị site n’ime mmekọrịta data. Dee mmemme n’ime tebụl outbox n’otu Azụmahia ahụ e ji gbanwee ọnọdụ, ma nyefee ha iche:

- **Nnyefe opekata mpe otu ugboro.** Ọ bụrụ na usoro gị daa n’etiti izipu nke gara nke ọma na akara mmemme dịka e nyefere ya, a ga-eziga mmemme ahụ ọzọ. Ndị nnata aghaghị ileghara ID mmemme ha rụlarị anya.
- **Nwaa ọzọ jiri oge nchere na-abawanye.** Ụlọ ahịa kwụsịrị ịrụ ọrụ otu awa ekwesịghị ime ka ịkwụ ụgwọ funahụ.
- **Binye aka na arịrịọ ọ bụla.** Gbakọọ HMAC n’elu akara oge na ahụ arịrịọ ahụ kpọmkwem, ma mee ka onye nnata jụ akara oge ochie. Nke a na-egbochi webhook adịgboroja na nke e zigara ọzọ.

```js
function signWebhook(secret, timestamp, body) {
  return crypto.createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}
```

Ngwa nhazi ahụ na-ewepụta `invoice.created`, `payment.detected`, `invoice.underpaid`, `invoice.confirming`, `invoice.paid`, `invoice.expired`, `invoice.refund_due`, `invoice.payment_reversed` na `payment.stuck`. Nke ọ bụla na-ebu ego akwụkwọ ọnụahịa ahụ dịka eriri nke zatoshis.

## Jikwaa igodo nlele na faịlụ e-akpa ego

Igodo nlele enweghị ike ibugharị ego, mana ọ na-egosi ihe niile rutere na akaụntụ, ruo mgbe ebighị ebi. Jikwaa ya dịka data ndị ahịa.

- **Jiri igodo kacha dị warara.** Igodo nlele nnabata (UIVK) na-ahụ ịkwụ ụgwọ rutere n’Adreesị akpa ego gị. Igodo nlele zuru ezu (UFVK) na-egosikwa ego mgbanwe gị na ihe niile izigara ndị ọzọ ([ZIP 316](https://zips.z.cash/zip-0316)). Nchọpụta chọrọ naanị ịkwụ ụgwọ nnabata. [Viewing keys](/zcash-tech/viewing-keys) na-akọwa ihe igodo nke ọ bụla na-ekpughe.
- **Chebe `wallet.db`.** Zallet na-echekwa igodo nlele, Adreesị akpa ego na akụkọ ihe mere eme Azụmahia n’ime ya n’enweghị nzobe. Machibido ikike faịlụ ahụ, zobe diski ahụ, ma jiri `zallet backup` mee ndabere kama idetuo faịlụ ahụ mgbe Zallet ka na-arụ ọrụ. Zobekwa ndabere ndị ahụ.
- **Edobela igodo n’ihe ọ bụla ọzọ.** Ezigala igodo nlele na ihe nchọgharị, ma debe ya pụọ na ndekọ, ngwa nsuso njehie, nyocha na tiketi enyemaka. E kwesịkwara ilekọta ndekọ ịkwụ ụgwọ otu ahụ: Adreesị akpa ego dị n’akụkụ ID iwu na-egosi kpọmkwem onye kwụrụ ego ole.
- **Kpebie oke akaụntụ n’ebumnobi.** Onye ọ bụla nwere igodo nlele akaụntụ na-ahụ ịkwụ ụgwọ niile e zigara na Adreesị akpa ego niile dị n’ime ya. Ọ bụrụ na onye nyocha ma ọ bụ onye mmekọ kwesịrị ịhụ naanị otu ụlọ ahịa, nye ụlọ ahịa ahụ akaụntụ nke ya. [Detecting shielded payments](/zcash-tech/detecting-shielded-payments) na-akọwa ụgwọ dị na nhazi ọ bụla.
- **Kwado maka ntapu igodo.** Enweghị ike ịkagbu igodo nlele. Ọ bụrụ na ọ pụta n’aka ndị na-ekwesịghị inwe ya, mepụta akaụntụ ọhụrụ, nye akwụkwọ ọnụahịa ọhụrụ site na ya ma nyefee ego niile na akaụntụ ochie pụọ. Ihe niile akaụntụ ochie natara ka ga na-ahụ onye ọ bụla nwere igodo ahụ.
- **Mara ndị ọzọ nwekwara ya.** Ọrụ nhazi nke onye ọzọ nwere igodo nlele gị na-ahụkwa ịkwụ ụgwọ gị. Nke a bụ ụgwọ ị na-akwụ n’ihi na ị naghị arụ ọrụ node nke gị.

## Ndepụta nlele maka mmepụta

- [ ] Zebra na Zallet n'ụdị ndị a na-akwado, tinyekwa ịdọ aka ná ntị tupu elu block nkwụsị nkwado nke Zebra
- [ ] RPC ejikọtara na localhost ma ọ bụ netwọk nkeonwe, jiri nzere si na `zallet add-rpc-user`
- [ ] Otu Adreesị akpa ego nke Orchard naanị maka invoice ọ bụla, debe index ya, hụkwa na ID iwu ọ bụla pụrụ iche
- [ ] Debe ego niile dịka zatoshis integer n'ebe niile, gụnyere na webhooks
- [ ] Nchọpụta site na `z_listtransactions`, ma mee ya naanị mgbe `getwalletstatus`
- [ ] Họrọ ọnụọgụ nkwenye dabere na uru iwu ahụ. E kwesịghị izipu ihe ọ bụla tupu enwee nkwenye
- [ ] Debe hash block ma tụlee ha na node nke gị
- [ ] Usoro nkwụghachi ego maka ịkwụ ụgwọ ezughị ezu, ugboro abụọ, nke oge ya gafere na nke kubiri
- [ ] Binye aka na webhooks, nwaa iziga ha ọzọ ma wepụ ndị oyiri site na ID mmemme
- [ ] Debe Igodo ego n'ebe na-adịghị na sava Kwụọ ụhwọ, chebekwa nchekwa data na ndabere nke e-akpa ego [wallet]
- [ ] Debe oge ngwụcha maka Kwụọ ụhwọ ndị na-anọgide na-enweghị ịgwụputa
- [ ] Ịdọ aka ná ntị maka: mgbe mmekọrịta kwụsịrị ihe karịrị nkeji ole na ole, mgbe node kwụsịrị ma ọ bụ dị n'azụ, `payment_reversed`, `payment.stuck`, na nkwụghachi ego e ji ụgwọ
- [ ] Kwụọ ụhwọ nnwale na testnet, na nke nta na Mainnet, tupu ịnakwere iwu ndị bụ́ ezigbo

## Nwalee ya

Koodu so ya na-arụ ọrụ na Node.js 24 n'enweghị ihe ndabere: `npm test`. Nnwale ya na-eji chain adịgboroja nke nwere ike ịkpụpụta block ma megharịa chain, yana e-akpa ego adịgboroja nke na-agụ data na ya n'ụzọ Zallet ga-esi eme. Ọ na-emegharị ahịrị niile dị na tebụl ọnọdụ nsọtụ, tinyekwara mmegharị chain nke dị ntakịrị na nke miri emi, e-akpa ego nke na-egbu oge ma ọ bụ nọ na ngalaba ọzọ, ndepụta na-adịghị arụ ọrụ mgbe niile, Kwụọ ụhwọ ndị na-anọgide na-enweghị ịgwụputa, ahịrị RPC oyiri, ịkwụ ụgwọ ọtụtụ mmadụ na-eme n'otu oge na mbọ izighachi webhook. Iji lelee ule ndị ahụ n'onwe ha, e gbanyụrụ nchebe nke ọ bụla dị n'ime injin ahụ n'otu n'otu, mgbanwe nke ọ bụla n'ime ha mekwara ka opekata mpe otu ule daa.

A na-anwale ihe nkwụnye Zallet megide sava HTTP dị n'ime kọmputa nke na-aza site n'ụdị nzaghachi dị na koodu isi Zallet v0.1.0-beta.5. Nke a na-enyocha ịgụ na nzacha data, ọ bụghị e-akpa ego dị ndụ. Tupu ịmalite iji ya n'ezie, mee ka ọrụ ahụ rụọ ọrụ megide Zallet na testnet ma zipụ ya Kwụọ ụhwọ n'ezie: otu zuru ezu, otu ezughị ezu, otu nke ugboro abụọ na otu nke bịara n'oge gafere.

## Ibe ndị metụtara ya

- [Ịchọpụta Kwụọ ụhwọ nke e chebere echebe](/zcash-tech/detecting-shielded-payments): otu decryption nnwale si arụ ọrụ, ego nyocha na-efu na otu a ga-esi ahọrọ nhazi akaụntụ
- [Zallet](/zcash-tech/zallet) na ntụaka ngwa ngwa [Zallet](/using-zcash/zallet-quick-reference-guide)
- [Ntuziaka ịkwaga: site na zcashd gaa na Zebrad na Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Igodo nlele](/zcash-tech/viewing-keys)
- [URI arịrịọ Kwụọ ụhwọ](/using-zcash/payment-request-uris)
- [Ironwood](/zcash-tech/ironwood), [turnstile](/zcash-tech/the-turnstile) na [NU8](/zcash-tech/nu8)
- [BTCPay Server plugin Zcash](/guides/btcpayserver-zcash-plugin) na ndị na-ahazi Kwụọ ụhwọ [](/using-zcash/payment-processors), ma ọ bụrụ na ị chọghị iji aka gị wuo nke a

## Ntụaka

- [ZIP 203: njedebe oge Azụmahia](https://zips.z.cash/zip-0203)
- [ZIP 218: oge ebumnuche sekọnd 25 n'etiti block](https://zips.z.cash/zip-0218)
- [ZIP 219: iwepụ ohere itinye uru ọhụrụ na pool uru chain Sapling](https://zips.z.cash/zip-0219)
- [ZIP 315: omume kacha mma maka mmejuputa e-akpa ego](https://zips.z.cash/zip-0315)
- [ZIP 302: usoro ahaziri ahazi maka mpaghara memo](https://zips.z.cash/zip-0302)
- [ZIP 316: Adreesị jikọtara ọnụ na igodo nlele jikọtara ọnụ](https://zips.z.cash/zip-0316)
- [ZIP 317: usoro ugwo mbufe nke dabere na oke](https://zips.z.cash/zip-0317)
- [ZIP 318: ịkwaga site na Orchard gaa na Ironwood](https://zips.z.cash/zip-0318)
- [ZIP 321: URI arịrịọ Kwụọ ụhwọ](https://zips.z.cash/zip-0321)
- [ZIP 326: nsonaazụ NU6.3 maka e-akpa ego](https://zips.z.cash/zip-0326)
- [ZIP 2005: ike iweghachite site na kọmpụta quantum Ironwood](https://zips.z.cash/zip-2005)
- [Zallet isi mmalite](https://github.com/zcash/zallet) na akwụkwọ [Zallet](https://zcash.github.io/zallet/)
- [Zebra v8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)
