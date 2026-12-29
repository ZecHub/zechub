<a href="https://github.com/zechub/zechub/edit/main/site/guides/Shielded_Payment_Processing_Developer_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-iwe"/>
</a>

# Ìṣiṣẹ́ Tí a dáàbò bò Zcash payment tó ṣeé gbẹ́kẹ̀ lé: ìtọ́sọ́nà ìmúṣẹ́ fún Olùdàgbàsókè Sọ́fítíwè (developer)

## Ní ṣókí

- Fún gbogbo risiti ní Àdírẹ́sì Kírípítò (address) tirẹ̀ tó jẹ́ ti Orchard nìkan láti inú àkọọ́lẹ̀ kan, kí o sì bá àwọn ìsanwó mu nípasẹ̀ àdírẹ́sì náà. Má ṣe bá wọn mu nípasẹ̀ Ọ̀rọ̀ Ìfiránṣẹ́ (memo).
- Pa iye mọ́ gẹ́gẹ́ bí odidi nọ́ńbà zatoshi. Ṣe ìpinnu ipò risiti kan láti inú àwọn ìsanwó rẹ̀ ní gbogbo ìmúṣiṣẹ́pọ̀, dípò kí o fi ọwọ́ yàn án.
- Máa béèrè lọ́wọ́ Zallet nípa `z_listtransactions` rẹ̀, kì í ṣe `z_listunspent`, kí o sì ṣe ohun tí ó sọ nìkan nígbà tí Àpò Owó (wallet) bá sọ pé ó ti múṣiṣẹ́pọ̀.
- Dúró de ìmúdájú tó tó 30 (ìṣẹ́jú 12.5) fún àwọn àṣẹ déédéé, ìdádúró kan náà tí àwọn Àpò Owó máa ń lò kí àwọn Búlọ́ọ̀kù tó yára sí i. Ṣàyẹ̀wò àwọn hash Búlọ́ọ̀kù ti àwọn ìsanwó tuntun sí nódù tirẹ̀, kí ìyípadà-pada má bàa mú kí ìsanwó kan jẹ́ èyí tí a kà sí pé a ti gba, nígbà tí kò sí lórí chain mọ́.
- Retí àwọn ìsanwó apá kan, ìsanwó ìlọ́po méjì, àwọn tó pẹ́ àti àwọn tó sọnù. Ìsanwó Tí a dáàbò bò kì í ní Àdírẹ́sì Kírípítò olùránṣẹ́, nítorí náà àdírẹ́sì láti ọ̀dọ̀ oníbàárà ni a nílò fún ìsanpadà.
- Zallet kò tíì lè kó Orchard viewing key wọlé. [Ṣètò àkọọ́lẹ̀ ìgbàwọlé](#set-up-a-receiving-account) ṣàlàyé ohun tí o lè ṣe dípò rẹ̀.

Ìtọ́sọ́nà yìí bo apá ilé ìtajà tàbí app tó sọ “oníbàárà kan fi ZEC ránṣẹ́” di “a ti san owó fún àṣẹ yìí”: àwọn risiti, ìṣàwárí, ìmúdájú, ìyípadà-pada àti àwọn ọ̀ràn àìrọ̀rùn tí àwọn oníbàárà gidi ń dá sílẹ̀. A kọ ọ́ fún àwọn Olùdàgbàsókè Sọ́fítíwè tí wọ́n ń ṣiṣẹ́ nódù [Zebra](/zcash-tech/zebra-full-node) tiwọn àti Àpò Owó [Zallet](/zcash-tech/zallet) tiwọn. Tí o bá fẹ́ má ṣe ṣiṣẹ́ èyíkéyìí nínú àwọn wọ̀nyẹn, ohun èlò amúṣiṣẹ́ [BTCPay Server's Zcash plugin](/guides/btcpayserver-zcash-plugin) tàbí ọ̀kan lára àwọn [olùdarí ìsanwó](/using-zcash/payment-processors) ló máa ṣe é fún ọ.

Gbogbo òfin tó wà ní ìsàlẹ̀ yìí ní kóòdù tó ń ṣiṣẹ́ láti inú ẹ̀rọ ìsanwó Node.js kékeré kan. Kò ní àwọn ìgbẹ́kẹ̀lé, ó sì wá pẹ̀lú àkójọpọ̀ ìdánwò tó ń ṣe àwòkọ́ṣe gbogbo ipò tó wà lójú-ewé yìí: [kóòdù alábàápín àti àwọn ìdánwò](https://github.com/pearl-max468/zec-shielded-payments-example).

[Ṣíṣàwárí àwọn ìsanwó Tí a dáàbò bò](/zcash-tech/detecting-shielded-payments) ṣàlàyé bí Àpò Owó ṣe ń rí àwọn ìsanwó lórí chain kan tí a kò ti lè ṣe àtòjọ ohunkóhun nípasẹ̀ Àdírẹ́sì Kírípítò, àti iye owó tí èyí ń ná. Ojú-ewé yìí bẹ̀rẹ̀ ní ibi tí èkejì yẹn ti parí.

## Ohun tí o ń kọ́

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

Àwọn òfin mẹ́ta ló ń mú àgbékalẹ̀ náà dúró ṣinṣin:

1. **Àdírẹ́sì kan fún risiti kọ̀ọ̀kan.** Ìsanwó sí Àdírẹ́sì Kírípítò risiti kan jẹ́ ti risiti yẹn. Má ṣe túmọ̀ Ọ̀rọ̀ Ìfiránṣẹ́, má sì bá wọn mu nípasẹ̀ iye owó.
2. **A máa rí ipò gbà láti inú ìṣirò, a kì í fi ọwọ́ yàn án.** Gbogbo ìmúṣiṣẹ́pọ̀ tún máa ṣe ìṣirò risiti kọ̀ọ̀kan tó ṣì ṣí, láti inú àwọn ìsanwó tí a ti kọ sílẹ̀ fún un. Ṣe ìmúṣiṣẹ́pọ̀ kan náà lẹ́ẹ̀mejì, tàbí tún un ṣe lẹ́yìn ìjàmbá kan, ìdáhùn kan náà ni ìwọ yóò rí.
3. **Nódù rẹ ló pinnu ohun tó wà lórí chain.** Àpò Owó sọ fún ọ àwọn ìsanwó tó rí. Nódù Zebra tìrẹ ló sọ bóyá àwọn Búlọ́ọ̀kù tí wọ́n wà nínú wọn ṣì jẹ́ apá kan ti chain náà.

## Ṣáájú kí o tó bẹ̀rẹ̀

- **Àwọn ẹ̀yà.** A ṣàyẹ̀wò gbogbo ohun tó wà níbí lòdì sí Zallet v0.1.0-beta.5 (ọjọ́ 17 Oṣù Kejìlá 2026) àti Zebra v8.0.1. Zallet beta.5 nílò `zebrad` 8.0.0 tàbí ẹ̀yà tó tẹ̀ lé e, kì í ṣe àwọn ẹ̀yà ìdánwò ìtújáde 8.0.0, tí wọn kì í mú NU8 ṣiṣẹ́ lórí Mainnet. Kọ `zebrad` pẹ̀lú ẹ̀yà-ara `indexer`, ṣètò `indexer_listen_addr`, kí o sì ṣiṣẹ́ rẹ̀ lórí ẹ̀rọ kan náà pẹ̀lú Zallet, gẹ́gẹ́ bí ìwé [Zallet](https://zcash.github.io/zallet/) ṣe ṣàlàyé. Ẹ̀rọ ẹ̀yìn chain Zallet ń ṣiṣẹ́ lórí Linux nìkan.
- **Zallet ṣì jẹ́ beta.** Àwọn orúkọ RPC àti àwọn pápá máa ń yí padà láàárín àwọn ẹ̀yà ìtújáde. Kí o tó gbẹ́kẹ̀ lé orúkọ pápá kan lójú-ewé yìí, ṣiṣẹ́ `zallet rpc help` lòdì sí ètò aláìṣe tirẹ̀, gẹ́gẹ́ bí ìtọ́kasí kíákíá [Zallet](/using-zcash/zallet-quick-reference-guide) ṣe dámọ̀ràn.
- **Máa ṣe àgbéga Zebra sí ẹ̀yà tuntun.** Àwọn ìtújáde Zebra máa ń dá ara wọn dúró ní gíga tí a ti ṣètò tẹ́lẹ̀, kí ẹnikẹ́ni má bàa lo àwọn òfin Ìfohùnṣọ̀kan tó ti gbó. Àkọsílẹ̀ ìtújáde v8.0.1 sọ pé 8.0.x máa ń kìlọ̀ lẹ́yìn Búlọ́ọ̀kù 3,752,931, yóò sì dá iṣẹ́ dúró lẹ́yìn Búlọ́ọ̀kù 3,777,123, ní nǹkan bí ọjọ́ 12 Oṣù Kìíní 2027. Tí ẹ̀rọ nódù olupin ìsanwó bá dúró, kò ní rí àwọn ìsanwó mọ́, nítorí náà ṣètò ìkìlọ̀ fún gíga nódù.
- **Pa gbogbo àwọn pọ́ọ̀tì mọ́ ní ìkọ̀kọ̀.** JSON-RPC ti Zallet àti Zebra jẹ́ HTTP lásán pẹ̀lú ìfàṣẹsí Basic. Pọ́ọ̀tì atọ́ka Zebra (`indexer_listen_addr`), èyí tí Zallet fi ń ka ipò chain, kò ní ìfàṣẹsí rárá. So gbogbo wọn mọ́ `127.0.0.1`. Zallet kọ̀ láti lò `bind` tí kì í ṣe loopback àyàfi tí o bá ṣètò `allow_insecure_remote_bind`. Ṣẹ̀dá àwọn ìwé-ẹ̀rí Zallet pẹ̀lú `zallet add-rpc-user <name>`.
- **Tan JSON-RPC ti Zebra.** Ó máa ń wà ní pípá títí o fi ṣètò `listen_addr`; iye tí a dámọ̀ràn ni `127.0.0.1:8232` lórí Mainnet. Nípa ìlànà àtẹ̀jáde, Zebra máa ń kọ fáìlì kúkì fún ìfàṣẹsí, tàbí o lè ṣètò `rpc_user` àti `rpc_password`. Zallet lò ó fún mempool àti fífi àwọn Ìṣípò Owó ránṣẹ́, iṣẹ́ rẹ sì lò ó fún àwọn hash Búlọ́ọ̀kù.

## Ṣètò àkọọ́lẹ̀ ìgbàwọlé

Olupin ìsanwó nílò láti rí àwọn ìsanwó tó ń wọlé àti láti pín àwọn Àdírẹ́sì Kírípítò. Kò yẹ kó lè ná owó. Ọ̀nà tí o máa gbà ṣe èyí sinmi lórí àlàfo kan nínú Zallet lónìí.

**Zallet kò tíì lè kó viewing key Orchard wọlé.** Nínú v0.1.0-beta.5, `z_importviewingkey` gba àwọn viewing key tó gbooro fún Sapling nìkan (`zxviews…`). Tí o bá lo unified full tàbí incoming viewing key, yóò kùnà pẹ̀lú “Invalid viewing key”. Àkọọ́lẹ̀ ìwòye Sapling nìkan kò lè rí àwọn ìsanwó Orchard tàbí Ironwood. Láti ìgbà NU8, kò sí iye tuntun tó lè wọ inú Púùlù Sapling, nítorí náà àwọn oníbàárà tó ṣì ní owó Sapling nìkan ló lè sanwó sí Àdírẹ́sì Sapling. Àkọọ́lẹ̀ Sapling nìkan yóò pàdánù gbogbo ìsanwó bí kò ṣe díẹ̀. Ojú-ewé [Zallet](/zcash-tech/zallet) sọ pé a lè kó unified viewing key wọlé, ṣùgbọ́n kóòdù orísun beta.5 kò ṣe àtìlẹ́yìn fún èyí.

Èyí fi àwọn àgbékalẹ̀ méjì tó ń ṣiṣẹ́ sílẹ̀.

### Àṣàyàn 1: Zallet tí a ti ti pa mọ́ pẹ̀lú àkọọ́lẹ̀ ìgbàwọlé tirẹ̀

Zallet máa ń fi ìrántí-ọrọ àti spending key pamọ́ nípa lílo ìṣàmìpamọ́ sí ìdámọ̀ [`age`](https://age-encryption.org), a sì lè fi ọ̀rọ̀ aṣínà dáàbò bo ìdámọ̀ náà. Zallet tí a kò ṣí ìdámọ̀ rẹ̀ láéláé ṣì máa ń bẹ̀rẹ̀, ṣàyẹ̀wò àwọn Búlọ́ọ̀kù àti mempool, ó sì máa ń dáhùn gbogbo ìbéèrè tí ìtọ́sọ́nà yìí lò: `z_getaddressforaccount`, `z_listtransactions`, `z_listunifiedreceivers` àti `getwalletstatus`. Ìṣàyẹ̀wò nílò àwọn viewing key nìkan, èyí tí Zallet ń tọ́jú láìsí ìṣàmìpamọ́ nínú `wallet.db`. Gbogbo ìbéèrè tó lè ná owó, bíi `z_sendmany` tàbí `z_sendfromaccount`, máa ń kùnà pẹ̀lú àṣìṣe -13, “Wallet is locked”.

Ṣe àgbékalẹ̀ náà kí olupin tó bẹ̀rẹ̀ sí í gba ìbéèrè kankan:

1. Nígbà tí Zallet bá wà ní dídúró, ṣẹ̀dá ìdámọ̀ tí ọ̀rọ̀ aṣínà dáàbò bò àti ìrántí-ọrọ kan. Yan ọ̀rọ̀ aṣínà gígùn, má sì tọ́jú rẹ̀ lórí olupin náà.

   ```bash
   zallet generate-encryption-identity -p
   zallet init-wallet-encryption
   zallet generate-mnemonic
   ```

2. Ṣe àfikún ìrántí-ọrọ náà. Zallet kì í fi í hàn láéláé, nítorí náà kó o jáde, kí o sì tú àfikún náà nípa lílo irinṣẹ́ `age`, kọ àwọn ọ̀rọ̀ náà sílẹ̀ ní ibi tí kò sí lórí ayélujára, má sì tọ́jú ẹ̀dà tí a tú. Lẹ́yìn náà, fìdí àfikún náà múlẹ̀, nígbà tí Zallet ṣì dúró. Títí o fi ṣe èyí, `z_getnewaccount` àti `z_getaddressforaccount` yóò kọ̀ pẹ̀lú àṣìṣe -18.

   ```bash
   zallet export-mnemonic --armor --seedfp <seed fingerprint> > mnemonic.age
   age -d -i ~/.zallet/encryption-identity.txt mnemonic.age
   zallet confirm-backup
   ```

3. Bẹ̀rẹ̀ Zallet, kí o sì jẹ́ kí ó múṣiṣẹ́pọ̀. Ṣí i fún ìṣẹ́jú kan, ṣẹ̀dá àkọọ́lẹ̀ ìgbàwọlé fún ìsanwó oníbàárà nìkan, lẹ́yìn náà tún tì í pa. `@-` mú kí `zallet rpc` béèrè fún ọ̀rọ̀ aṣínà láì fi hàn, èyí tó ń jẹ́ kí ó má wọ inú ìtàn àṣẹ shell rẹ.

   ```bash
   zallet rpc walletpassphrase @- 60
   zallet rpc z_getnewaccount '"shop-payments"'
   zallet rpc walletlock
   ```

Láti ìgbà yẹn lọ, má ṣe ṣí Àpò Owó yìí láéláé lórí olupin ìsanwó. Yóò tún padà sí ipò títìpa lẹ́yìn tí a bá tún bẹ̀rẹ̀ ẹ̀rọ, nítorí Zallet kì í béèrè fún ọ̀rọ̀ aṣínà nígbà ìbẹ̀rẹ̀.

Láti gbé owó náà, fọwọ́ sí i ní ibòmíràn:

- Dá ìrántí-ọrọ náà padà sínú Àpò Owó kan lórí ẹ̀rọ mìíràn, kí o sì kó gbogbo owó náà lọ sí ibi ìpamọ́ tútù, tàbí
- Kọ Ìṣípò Owó náà sórí olupin pẹ̀lú `pczt_create` àti `pczt_prove`, tí kò nílò kọ́kọ́rọ́ kankan. Fọwọ́ sí i pẹ̀lú `pczt_sign` nínú Àpò Owó tó ní irúgbìn náà. Ṣiṣẹ́ `pczt_extract` padà sórí olupin náà, kí Àpò Owó rẹ̀ lè kọ ìnáwó náà sílẹ̀, kí o sì fi Ìṣípò Owó náà ránṣẹ́ pẹ̀lú Zebra's `sendrawtransaction`.

Máa kó owó náà lọ sí ibòmíràn déédéé kí owó díẹ̀ nìkan lè wà nínú àkọọ́lẹ̀ ìgbàwọlé. Kíkó owó lọ kò pa ohunkóhun tí o gbẹ́kẹ̀ lé rẹ́: `z_listtransactions` ṣì ń ṣe àkójọ àwọn ìsanwó tí a ná.

Mọ ohun tí olupin tí a jí gbé lè tú jáde pẹ̀lú àgbékalẹ̀ yìí:

- Gbogbo ìsanwó tí àkọọ́lẹ̀ náà ti gbà àti èyí tó máa gbà lọ́jọ́ iwájú, nítorí àwọn viewing key àti ìtàn wà ní àìṣàmìpamọ́ nínú `wallet.db`.
- Ìrántí-ọrọ tí a fi ìṣàmìpamọ́ pamọ́. Owó náà yóò wà láìléwu bí ọ̀rọ̀ aṣínà náà bá wà ní ààbò nìkan.

### Àṣàyàn 2: Ẹ̀rọ ìṣàyẹ̀wò tó gba unified viewing key

Tí kò bá yẹ kí ohun èlò ìnáwó kan kan olupin náà rárá, kódà tí a bá fi ìṣàmìpamọ́ pamọ́, lo ẹ̀rọ ìṣàyẹ̀wò tó gba unified viewing key. Ohun èlò amúṣiṣẹ́ [BTCPay Server Zcash plugin](/guides/btcpayserver-zcash-plugin) ń ṣe èyí pẹ̀lú ẹ̀rọ ẹ̀yìn Zkool àti UFVK. Ẹ̀rọ tó wà nínú ìtọ́sọ́nà yìí nílò ìbéèrè Àpò Owó mẹ́ta péré, `addressForIndex`, `status` àti `listReceived`, nítorí náà o lè fi ẹ̀rọ ìbáṣepọ̀ Zallet rọ́pò pẹ̀lú ẹ̀rọ ìṣàyẹ̀wò mìíràn, kí o sì pa gbogbo ohun yòókù mọ́ bí ó ti rí. Nígbà tí Zallet bá lè kó unified viewing key wọlé, àkọọ́lẹ̀ tí a dá láti inú incoming viewing key yóò di àgbékalẹ̀ tó rọrùn jù lọ.

Ohunkóhun tó bá ń ṣe ìṣàyẹ̀wò fún ọ gbọ́dọ̀ lóye Ironwood. Àwọn Ẹyọ-owó Ironwood ní byte ìbẹ̀rẹ̀ plaintext tó yàtọ̀ sí ti àwọn Ẹyọ-owó Orchard ([ZIP 2005](https://zips.z.cash/zip-2005)), nítorí náà ẹ̀rọ ìṣàyẹ̀wò náà gbọ́dọ̀ mọ̀ nípa Ironwood kí ó lè kà wọ́n. Ṣàyẹ̀wò èyí kí o tó gbẹ́kẹ̀ lé ẹ̀rọ ìṣàyẹ̀wò kan. Àwọn àkọsílẹ̀ [Viewing keys](/zcash-tech/viewing-keys) sọ pé Zkool fi àtìlẹ́yìn Ironwood kún un nínú ẹ̀yà 6.24.0. Kọ́kọ́rọ́ náà fúnra rẹ̀ dára: viewing key tí a ṣẹ̀dá ṣáájú NU6.3 ṣì ń rí àwọn ìsanwó Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).

## Ṣẹ̀dá risiti

### Tì iye owó mọ́ ní zatoshi

Yí iye owó padà sí ZEC lẹ́ẹ̀kan ṣoṣo, nígbà tí a bá ṣẹ̀dá risiti náà, kí o sì tọ́jú rẹ̀ gẹ́gẹ́ bí odidi nọ́ńbà zatoshi (1 ZEC = 100,000,000 zatoshi). Má ṣe kó àwọn ZEC pọ̀ tàbí fi wọ́n wé ara wọn gẹ́gẹ́ bí nọ́ńbà floating-point: nínú JavaScript `0.1 + 0.2 !== 0.3`.

Fún risiti náà ní àkókò ìwàláàyè kúkúrú, ìṣẹ́jú 15 gẹ́gẹ́ bí àṣà, kí owó paṣípààrọ̀ tí o sọ fún oníbàárà má bàa yí púpọ̀. Àpò Owó tó ń san ìbéèrè ZIP 321 máa ń fi Owó Nẹ́tíwọ́ọ̀kì kún un lókè iye náà, nítorí náà gbogbo iye náà á dé. Ilé paṣípààrọ̀ tó bá yọ owó ìyọkúrò rẹ̀ kúrò nínú iye náà yóò san díẹ̀ ju bó ṣe yẹ lọ, risiti náà á sì fi hàn pé `underpaid`.

```js
function zecToZats(input) {
  const m = /^(\d+)(?:\.(\d{1,8}))?$/.exec(String(input).trim());
  if (!m) throw new Error(`invalid ZEC amount: ${input}`);
  return BigInt(m[1]) * 100_000_000n + BigInt((m[2] || "").padEnd(8, "0"));
}
```

### Pín Àdírẹ́sì tuntun

Àkọọ́lẹ̀ kan lè ṣe àgbékalẹ̀ iye Àdírẹ́sì Kírípítò tó fẹ́rẹ̀ẹ́ jẹ́ àìlópin. Láìsí viewing key, kò sí ẹni tó lè mọ̀ pé wọ́n jẹ́ ti Àpò Owó kan náà, iye iṣẹ́ ṣíṣàyẹ̀wò gbogbo wọn sì dọ́gba pẹ̀lú ṣíṣàyẹ̀wò ọ̀kan. Lo àyè nọ́ńbà risiti náà, ìtọ́kasí diversifier, láti ṣe Àdírẹ́sì Kírípítò tuntun fún risiti kọ̀ọ̀kan:

```bash
zallet rpc z_getaddressforaccount '"<account_uuid>"' '["orchard"]' 1042
```

Béèrè fún `["orchard"]` nìkan, má sì béèrè fún ohun mìíràn:

- **Àwọn ìsanwó Ironwood máa ń dé sí àwọn olùgbà Orchard.** Kò sí irú olùgbà Ironwood mìíràn. Olùgbà kan jẹ́ ti ìlànà Orchard, kì í ṣe ti Púùlù kan, àti pé láti ìgbà NU6.3, Àpò Owó tó ń fi ìsanwó ránṣẹ́ gbọ́dọ̀ fi í ránṣẹ́ sí Púùlù Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).
- **Sapling kò gba owó tuntun mọ́.** Láti ìgbà tí [NU8](/zcash-tech/nu8) ti ṣiṣẹ́ ní Oṣù Kejìlá 2026, Púùlù Sapling kò gba iye tuntun mọ́, Àpò Owó kò sì yẹ kí ó ṣẹ̀dá unified address pẹ̀lú olùgbà Sapling ([ZIP 219](https://zips.z.cash/zip-0219)).
- **Olùgbà Gbangba yóò mú kí ìsanwó náà hàn sí gbogbo ènìyàn.** Títẹ̀síwájú láìsí `receiver_types` tún máa ń fi ọ̀kan kún un, èyí sì máa ń fa Zallet sínú ààlà àlàfo Gbangba tó máa kọ̀ láti ṣe àwọn Àdírẹ́sì tuntun níkẹyìn.

Bí o bá béèrè fún ìtọ́kasí kan náà lẹ́ẹ̀mejì pẹ̀lú irú olùgbà kan náà, yóò dá Àdírẹ́sì Kírípítò kan náà padà. Èyí mú kí ó ṣeé ṣe láti tún ìbéèrè náà ṣe láìléwu. Tọ́jú ìtọ́kasí náà pẹ̀lú risiti, má sì pín ìtọ́kasí kan náà fún risiti méjì.

Má ṣe bá àwọn ìsanwó mu lórí ọ̀rọ̀ Àdírẹ́sì Kírípítò gangan tí o fihàn. `z_listtransactions` máa ń ròyìn Àdírẹ́sì Kírípítò tí Àpò Owó tọ́jú fún Ẹyọ-owó kọ̀ọ̀kan, kò sì sí ìdánilójú pé ọ̀rọ̀ náà yóò jẹ́ ọ̀kan náà. Bá wọn mu lórí iye `orchard` tí `z_listunifiedreceivers` bá dá padà fún Àdírẹ́sì Kírípítò náà dípò bẹ́ẹ̀; ó jẹ́ unified address tó ní olùgbà kan ṣoṣo yẹn:

```js
async addressForIndex(index) {
  const res = await this.rpc.call("z_getaddressforaccount", [this.accountUuid, ["orchard"], index]);
  const { orchard } = await this.rpc.call("z_listunifiedreceivers", [res.address]);
  return { address: res.address, receiver: orchard }; // show `address`, match on `receiver`
}
```

Títẹ bọ́tìnì “Sanwó” lẹ́ẹ̀mejì ní àṣìṣe kò gbọdọ̀ ṣẹ̀dá risiti méjì. Jẹ́ kí ID àṣẹ jẹ́ aláìlẹ́ẹ̀mejì nínú ibi ìpamọ́ dátà, kí o sì dá risiti tó ti wà tẹ́lẹ̀ padà bí ó bá ti wà níbẹ̀.

### Ṣètò àkókò ìparí àti gíga Búlọ́ọ̀kù

Kọ iye ìparí méjì sílẹ̀:

- `expires_at`: àkókò aago ojoojúmọ́, fún ojú-ewé ìsanwó rẹ.
- `expiry_height`: gíga tó wà lọ́wọ́lọ́wọ́ àti àkókò ìwàláàyè tí a pín sí ìṣẹ́jú-àáyá 25. Èyí fún ọ ní àkókò ìparí tó dá lórí chain fún ọ̀ràn tí ẹ̀rọ ẹ̀yìn rẹ bá wà ní dídúró nígbà tí oníbàárà sanwó.

Ìsanwó kan kà sí ti risiti náà bí o bá rí i ṣáájú `expires_at`, tàbí bí a bá ṣe mining rẹ̀ ní gíga tó dọ́gba tàbí kéré sí `expiry_height`. Apá [àwọn ọ̀ràn ààlà](#edge-cases) ṣàlàyé ìdí tí a fi nílò àwọn méjèèjì.

### Fi ìbéèrè ìsanwó hàn

Fi Àdírẹ́sì Kírípítò àti iye owó sínú URI [ZIP 321](https://zips.z.cash/zip-0321), kí o sì fihàn gẹ́gẹ́ bí kóòdù QR àti ìjápọ̀, kí Àpò Owó oníbàárà lè kún ohun gbogbo fún un, kí ó sì jẹ́ pé ìjẹ́rìísí nìkan ni yóò kù. [Àwọn URI ìbéèrè ìsanwó](/using-zcash/payment-request-uris) ṣàlàyé ọ̀nà tí àwọn olùlò lè gbà lò ó.

```text
zcash:u1…?amount=0.25&message=Order%2042
```

Kọ iye náà gẹ́gẹ́ bí nọ́ńbà ZEC lásán, pẹ̀lú ibi mẹ́wàá tó tẹ̀ lé àmì kómà tó pọ̀ jù 8. Tí o bá fi Ọ̀rọ̀ Ìfiránṣẹ́ kún un, kọ ọ́ sí base64url láìsí padding, kí ó má sì ju baiti 512 lọ. Ọ̀rọ̀ Ìfiránṣẹ́ lórí Àdírẹ́sì Kírípítò Gbangba máa ń sọ URI náà di èyí tí kò tọ́. Kóòdù alábàápín náà ń kọ URI lọ́nà yìí, ó sì ń ṣàyẹ̀wò wọn lòdì sí àwọn àpẹẹrẹ tó wà nínú ZIP 321 fúnra rẹ̀.

O kò nílò Ọ̀rọ̀ Ìfiránṣẹ́. Àdírẹ́sì Kírípítò náà ti mọ̀ risiti náà tẹ́lẹ̀, Àpò Owó oníbàárà sì ló ń ṣàkóso Ọ̀rọ̀ Ìfiránṣẹ́ náà, nítorí náà a kò lè gbẹ́kẹ̀ lé e. Tí o bá fẹ́ fi Ọ̀rọ̀ Ìfiránṣẹ́ sí i fún àkọsílẹ̀ oníbàárà fúnra rẹ̀, fi ìtọ́kasí àṣẹ nìkan sí i, má sì fi dátà àdáni sínú rẹ̀ láéláé.

## Ṣàwárí àwọn Ìsanwó

### Ṣàyẹ̀wò ní àkókò kúkúrú

Zallet ní ètò `external.notify`, tó jẹ́ ìbáramu ti `walletnotify`, ṣùgbọ́n a kò tíì ṣe é: Zallet ń kọ ìkìlọ̀ pé a kò lo àṣàyàn náà. Kò sí API ìforúkọsílẹ̀ ìkójọpọ̀, nítorí náà, máa ṣàyẹ̀wò rẹ̀. Zallet fúnra rẹ̀ máa ń ṣàyẹ̀wò mempool nódù (node) ní gbogbo ìṣẹ́jú-àáyá kan, nítorí náà ṣíṣàyẹ̀wò ní gbogbo ìṣẹ́jú-àáyá 5 sí 10 ti tó. Rí i dájú pé àwọn ìṣàyẹ̀wò méjì kò ṣẹlẹ̀ pọ̀ ní ìlànà kan.

### Ka `z_listtransactions`, kì í ṣe `z_listunspent`

`z_listunspent` dà bí ìpè tó hàn gbangba, ṣùgbọ́n nínú beta.5, kì í ṣe èyí tó yẹ fún ṣíṣàwárí:

- Kò ṣàfihàn àwọn Ìsanwó (payment) mempool rárá, kódà bí a bá ṣètò `minconf` sí 0.
- Ó fi àwọn Ẹyọ-owó (note) tó jẹ́ zatoshis 1,000 tàbí kéré sí i pamọ́, èyí tó jẹ́ Owó Nẹ́tíwọ́ọ̀kì (fee) ààlà ZIP 317 láti ìgbà tí ZIP 2009 ti dín in kù láti 5,000.
- Ìsanwó kan máa ń pòórá kúrò níbẹ̀ ní kété tí o bá ṣẹ̀dá Ìṣípò Owó (transaction) tó ná a, nítorí náà fífọ gbogbo owó rẹ kúrò máa ń pa ìtàn Ìsanwó rẹ rẹ́.
- Àlẹ̀mọ́ `addresses` rẹ̀ kò bá nǹkan mu nígbà tí o bá fi Àdírẹ́sì tó ju ẹyọ kan lọ kọjá.

`z_listtransactions` (èyí tí a pè ní ìdánwò nínú orísun kóòdù) máa ń ṣàfihàn àwọn Ìṣípò Owó tí a ti ṣe mining àti èyí tí a kò tíì ṣe mining, pẹ̀lú Àdírẹ́sì àti iye zatoshis ti àbájáde kọ̀ọ̀kan. Má ṣe fi `end_height` kún un, nítorí Zallet máa ń fi àwọn Ìṣípò Owó tí a kò tíì ṣe mining kún un nígbà tí a bá fi í sílẹ̀. Lẹ́yìn náà, pa àwọn àbájáde tó jẹ́ Ìsanwó oníbàárà gidi mọ́ nìkan:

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

Àwọn àyẹ̀wò `from_account` àti `is_change` tún ń pa àwọn iṣẹ́ ìtọ́jú inú ilé rẹ mọ́ kúrò nínú ìwé àkọsílẹ̀. Bí àkọọ́lẹ̀ kan bá ṣì ní àwọn owó Orchard láti ṣáájú NU6.3, gbígbé wọn kọjá nípasẹ̀ [the turnstile](/zcash-tech/the-turnstile) lè mú àwọn Ìṣípò Owó jáde tó dà bí ẹni pé oníbàárà ń san owó láti inú àwọn owó Orchard ([ZIP 318](https://zips.z.cash/zip-0318)). Ibi tí owó náà lọ ló yàtọ̀: àwọn àbájáde ìṣípò owó máa ń lọ sí àwọn olùgbà owó ìyípadà inú rẹ, èyí tí o kì í fún ẹlòmíràn rí. Nítorí náà, tò àwọn Ìsanwó sí olùgbà owó tí wọ́n dé ọ̀dọ̀ rẹ̀, má ṣe tò wọ́n sí bí Ìṣípò Owó náà ṣe rí. Àkọọ́lẹ̀ ìgbàgbọ́ owó tí a dá lẹ́yìn NU6.3 kì í ní àwọn owó Orchard rí, nítorí náà kò ní rí àwọn wọ̀nyí.

Fi Ìsanwó kọ̀ọ̀kan pamọ́ lábẹ́ kọ́kọ́rọ́ `(txid, pool, output_index)`. Kọ́kọ́rọ́ yẹn ló mú kí ìbáramu ìṣúná lè ṣe é lẹ́ẹ̀kansi láìsí àbájáde àtúnṣe: àtúnṣàyẹ̀wò, àwọn ìlà tó tún wáyé àti àwọn ìmúṣiṣẹ́ ìmúṣiṣẹpọ̀ tí a tún ṣe kò lè ka àbájáde kan lẹ́ẹ̀mejì. Ìṣípò Owó kan tó san owó ìwé-òwò kan náà ní àbájáde méjì jẹ́ ìlà méjì, àwọn méjèèjì sì kà.

### Ṣe ìbáramu ìṣúná pẹ̀lú Àpò Owó tí a ti múṣiṣẹpọ̀ nìkan

Nígbà tí Zallet bá ń mú ara rẹ̀ bá àwọn ìyípadà tuntun mu, tàbí tí ó ń bọ̀ sípò lẹ́yìn reorg, ó máa ń di ìmúṣiṣẹpọ̀ mọ́. `getwalletstatus` máa ń fi hàn pé ó rí bẹ́ẹ̀:

```json
{
  "node_tip":   { "blockhash": "…", "height": 3700120 },
  "wallet_tip": { "blockhash": "…", "height": 3700120 },
  "fully_synced_height": 3700120,
  "locked": false
}
```

`locked` níbí túmọ̀ sí “a kò tíì múṣiṣẹpọ̀”, kì í ṣe ìṣàmìpamọ́ Àpò Owó. Fo gbogbo ìmúṣiṣẹpọ̀ sílẹ̀ nígbà tí:

- `locked` bá jẹ́ òótọ́, tàbí tí `wallet_tip` tàbí `fully_synced_height` kò bá sí.
- `fully_synced_height` bá lé àwọn Búlọ́ọ̀kù (block) díẹ̀ sí ẹ̀yìn nódù rẹ.
- Nódù rẹ kò bá ní `wallet_tip.blockhash` ní gíga yẹn, èyí tó túmọ̀ sí pé Àpò Owó wà lórí ẹ̀ka tí nódù ti kọ̀ sílẹ̀.

Má ṣe jẹ́ kí ìwé-òwò kankan dópin nínú ìmúṣiṣẹpọ̀ tí o fo kọjá. Ìsanwó tí o kò tíì ṣàyẹ̀wò lè wà nínú Búlọ́ọ̀kù tí Àpò Owó kò tíì dé.

## Yan iye ìmúdájú

[ZIP 218](https://zips.z.cash/zip-0218) dín àárín àkókò Búlọ́ọ̀kù kù sí ìṣẹ́jú-àáyá 25 nígbà tí NU7 bẹ̀rẹ̀ iṣẹ́ ní Oṣù Kọkànlá ọdún 2026. Bí àwọn Búlọ́ọ̀kù bá yára sí i, ọ̀pọ̀ sí i ni yóò di àtijọ́. ZIP 218 sọ pé ìwọ̀n àtijọ́ tó ṣeé retí jẹ́ nǹkan bí 3.3%, ní ìfiwéra pẹ̀lú 0.4% tí a ṣàkíyèsí ṣáájú NU7, àti pé ìdánwò kan lórí devnet tó ní nódù 99 wọ̀n ọ́n sí 4.9%. Nítorí náà, ó ṣeé ṣe kí Ìsanwó tó ní ìmúdájú kan di asán ju ti ìgbà àtijọ́ lọ.

Kò sí iye ìmúdájú òṣìṣẹ́ fún àwọn oníṣòwò. Ìtọ́sọ́nà tó sún mọ́ ọn jù ni:

- [ZIP 315](https://zips.z.cash/zip-0315) dábàá ìmúdájú 10 kí Àpò Owó tó ka àwọn owó tí ẹlòmíràn fi ránṣẹ́ sí i sí èyí tó ṣeé ná. Ìṣírò yẹn ti pẹ́ ju ìgbà tí Búlọ́ọ̀kù fi máa ń wá ní ìṣẹ́jú-àáyá 25 lọ; nígbà náà, Búlọ́ọ̀kù 10 gba ìṣẹ́jú 12.5.
- ZIP 218 ṣàlàyé bí a ṣe lè yí i padà. Nínú àwọn àwòṣe tó dá lórí agbára hash, ààbò kan náà lòdì sí yíyí padà gba díẹ̀ ju ìdámẹ́ta àkókò tẹ́lẹ̀ lọ báyìí. Nínú àwọn àwòṣe ètò ọrọ̀ ajé, ó gba àkókò tó fẹ́rẹ̀ẹ́ dọ́gba. Dídúró ìṣẹ́jú 12.5 bí ti tẹ́lẹ̀ túmọ̀ sí nǹkan bí Búlọ́ọ̀kù 30.
- [ZIP 203](https://zips.z.cash/zip-0203): “Àwọn UI àti iṣẹ́ kò gbọdọ̀ gbẹ́kẹ̀ lé àwọn Ìṣípò Owó tí kò ní ìmúdájú nínú Zcash.”

| Àwọn Ìmúdájú | Àkókò ní ìṣẹ́jú-àáyá 25 | Ìlò tó bójú mu |
|:--|:--|:--|
| 0 (a rí i, a kò tíì ṣe mining) | ìṣẹ́jú-àáyá díẹ̀ | Ṣàfihàn “a ti gba Ìsanwó, ó ń dúró de ìmúdájú”. Má ṣe fi ọjà ránṣẹ́ lórí rẹ̀ |
| 10 | nǹkan bí ìṣẹ́jú 4 | Àwọn iye kékeré, níbi tí pípadánù tó ṣọ̀wọ́n bá jẹ́ àdánù tí a lè fara dà |
| 30 | ìṣẹ́jú 12.5 | Àwọn àṣẹ déédéé: àkókò ìdúró kan náà pẹ̀lú Búlọ́ọ̀kù 10 ṣáájú NU7 |
| 60 tàbí jù bẹ́ẹ̀ lọ | ìṣẹ́jú 25 tàbí jù bẹ́ẹ̀ lọ | Àwọn ẹrù olówó gíga tàbí èyí tí kò ṣeé dá padà |

Ojú-ìwé [NU7 page](/zcash-tech/nu7) náà sọ ohun kan náà: yan iye náà ní ìbámu pẹ̀lú àkókò àti ààbò tó o nílò, má ṣe yan án lórí àṣà. Ohunkóhun tí o bá yàn, ka àwọn ìmúdájú títí dé `fully_synced_height`, kì í ṣe dé orí nódù rẹ, kí o má bàa ka àwọn Búlọ́ọ̀kù tí Àpò Owó kò tíì ṣàyẹ̀wò sí owó rẹ.

## Bójútó àwọn reorg

Reorg máa ń fi àwọn Búlọ́ọ̀kù tuntun dí àwọn Búlọ́ọ̀kù tó ṣẹ̀ṣẹ̀ wáyé jù lọ. Ìsanwó tó wà nínú Búlọ́ọ̀kù tí a rọ́pò yóò tún fara hàn nínú Búlọ́ọ̀kù tuntun, èyí tó wọ́pọ̀, tàbí yóò pòórá nítorí pé Ìṣípò Owó tó tako rẹ̀ ló borí, èyí tó ṣọ̀wọ́n.

Zallet ló ń bójú tó apá Àpò Owó. Ní gbogbo ìgbà tí orí chain bá yí padà, ó máa ń rí ibi tí ẹ̀ka ti pín sí méjì, ó máa ń padà sẹ́yìn, ó sì tún máa ń ṣàyẹ̀wò. A máa ń sàmì sí àwọn Ìṣípò Owó tó wà lókè ibi ìpadà-sẹ́yìn pé a kò tíì ṣe mining, dípò pípa wọ́n rẹ́, wọ́n sì máa ń bá a lọ láti hàn pẹ̀lú `mined_height: null` títí tí a ó fi tún ṣe mining wọn tàbí kí wọ́n dópin.

Ijinlẹ̀ reorg tó ṣeé ṣe ṣe pàtàkì fún àkókò tí o fi ń tẹ̀síwájú láti ṣàyẹ̀wò. Zebra máa ń pa Búlọ́ọ̀kù tó tó 1,000 mọ́ tí ó lè padà sẹ́yìn, èyí tó tó nǹkan bí wákàtí 7, gẹ́gẹ́ bí ìlànà nódù agbègbè. Nígbà tí ẹrù bá pọ̀, ó lè pa 100 péré mọ́. ZIP 218 sọ pé àwọn ìmúṣẹ yẹ kí wọ́n lè padà sẹ́yìn ó kéré tán Búlọ́ọ̀kù 600. Kò sí ohun tó ń mú ìparí tó dúró ṣinṣin wá lórí Mainnet síbẹ̀: Crosslink ń ṣiṣẹ́ lórí Shielded Labs' Feature Net nìkan.

Iṣẹ́ rẹ ṣì yẹ kí ó ṣàyẹ̀wò fúnra rẹ̀, nítorí pé ó ń tọ́jú ohun tí Àpò Owó sọ fún un. Ẹ̀rọ náà máa ń gba hash Búlọ́ọ̀kù ti gbogbo Ìsanwó tí a ti ṣe mining sílẹ̀, ó sì máa ń ṣe àyẹ̀wò rọrùn méjì ní gbogbo ìmúṣiṣẹpọ̀:

1. Ṣé orí chain láti ìmúṣiṣẹpọ̀ tó kọjá ṣì wà lórí chain ní gíga kan náà? Bí ó bá rí bẹ́ẹ̀, kò sí ohun tó yí padà ní ìsàlẹ̀ rẹ̀, kò sì sí Ìsanwó tí a tọ́jú tó lè ti jáde nítorí reorg. RPC kan péré ni èyí ń ná.
2. Bí kò bá rí bẹ́ẹ̀, fi hash Búlọ́ọ̀kù tí a tọ́jú ti Ìsanwó ọ̀dọ́ kọ̀ọ̀kan wé hash nódù rẹ ní gíga yẹn. Gbogbo Ìsanwó tí Búlọ́ọ̀kù rẹ̀ ti pòórá yóò padà sí ipò tí a kò tíì ṣe mining, ìmúdájú rẹ̀ yóò sì bẹ̀rẹ̀ lẹ́ẹ̀kansi.

```js
// Simplified from src/engine.js
const ancestryIntact = lastTipHash && (await chain.getBlockHash(lastTipHeight)) === lastTipHash;
if (!ancestryIntact) {
  for (const b of minedPaymentBlocksWithin(reorgWindow)) {
    if ((await chain.getBlockHash(b.mined_height)) !== b.block_hash) orphaned.push(b);
  }
}
```

`z_listtransactions` kò fúnni ní hash Búlọ́ọ̀kù, nítorí náà gba wọ́n láti Zebra pẹ̀lú `getblockhash <height>`.

Bí reorg bá mú Ìsanwó kan kúrò nínú ìwé-òwò tí o ti sàmì sí pé a ti sanwó rẹ̀, gbé ìkìlọ̀ sókè dípò yíyí ipò rẹ̀ padà ní ìkọ̀kọ̀. Pẹ̀lú ìmúdájú 30, èyí kò yẹ kí ó ṣẹlẹ̀ rárá, ṣùgbọ́n bí a bá ti fi ọjà ránṣẹ́, ẹnì kan ní láti mọ̀.

## Àwọn ọ̀ràn Edge

| Ohun tó ṣẹlẹ̀ | Ohun tí ẹ̀rọ náà ṣe | Ohun tí o ṣe |
|:--|:--|:--|
| Oníbàárà san iye tó tọ́ | `confirming`, lẹ́yìn náà `paid` nígbà tí àwọn ìmúdájú tí a béèrè bá pé | Fi ọjà ránṣẹ́ |
| Oníbàárà san apá kan ṣoṣo | `underpaid`, ó dúró de ìyókù títí ìwé-òwò yóò fi dópin | Ṣàfihàn iye tó kù kí o sì pa Àdírẹ́sì kan náà mọ́ |
| Ìsanwó apá kan, lẹ́yìn náà ìwé-òwò dópin | `expired`, pẹ̀lú iye apá kan náà gẹ́gẹ́ bí `refund_due` | Dá owó padà, tàbí ní kí wọ́n san ìwé-òwò tuntun |
| Oníbàárà san lẹ́ẹ̀mejì, tàbí san jù | `paid`, pẹ̀lú àfikún náà gẹ́gẹ́ bí `refund_due` | Dá ìyàtọ̀ náà padà |
| Ìsanwó dé lẹ́yìn tí ìwé-òwò dópin | A kò kà á sí owó tí a san. A kọ ọ sílẹ̀ gẹ́gẹ́ bí `refund_due` | Dá owó padà, tàbí bu ọlá fún un fúnra rẹ |
| A rí Ìsanwó ṣáájú ìparí, ṣùgbọ́n a ṣe mining rẹ̀ lẹ́yìn náà | A kà á: a rí i ní àkókò | Kò sí ohun tí o ṣe |
| Ẹ̀rọ ẹ̀yìn rẹ kò ṣiṣẹ́ nígbà tí wọ́n sanwó | A kà á bí a bá ti ṣe mining rẹ̀ dé `expiry_height` | Kò sí ohun tí o ṣe |
| A kò ṣe mining Ìṣípò Owó náà rí (ó dópin, tàbí Ìṣípò Owó tó tako rẹ̀ ló borí) | Ó dáwọ́ kà á dúró nígbà tí Zallet bá ròyìn `expired_unmined`, tàbí lẹ́yìn Búlọ́ọ̀kù 240 tí kò tíì ṣe mining, pẹ̀lú ìṣẹ̀lẹ̀ `payment.stuck` | Ṣàyẹ̀wò rẹ̀. Bí a bá ṣe mining rẹ̀ lẹ́yìn náà, a tún máa kà á |
| Àwọn àbájáde púpọ̀ sí ìwé-òwò kan nínú Ìṣípò Owó kan | A kó wọn jọ | Kò sí ohun tí o ṣe |
| Àwọn àbájáde owó ìyípadà tàbí ìṣípò turnstile | A kọ̀ wọ́n sílẹ̀ | Kò sí ohun tí o ṣe |
| Reorg mú Ìsanwó tí a ti parí ìbáramu rẹ̀ padà | Padà sí `confirming` tàbí `awaiting_payment`, pẹ̀lú ìṣẹ̀lẹ̀ `payment_reversed` | Ṣèwádìí kí o tó fi ohunkóhun mìíràn ránṣẹ́ |

Àlàyé díẹ̀ nípa àwọn ìlà tí kò rọrùn láti lóye:

- **Àwọn Ìṣípò Owó tí a kò ṣe mining wọn rí.** Ìṣípò Owó tí a kò tíì ṣe mining rẹ̀ máa ń kú ní gíga ìparí rẹ̀. Pẹ̀lú NU7, ZIP 218 dábàá pé kí Àpò Owó gbé ààlà ìparí àiyipada láti 40 sí 120 Búlọ́ọ̀kù, èyí tó ṣì jẹ́ nǹkan bí ìṣẹ́jú 50 ([ZIP 203](https://zips.z.cash/zip-0203)). Zallet ń bá a lọ láti ṣàfihàn Ìṣípò Owó tí a kò tíì ṣe mining rẹ̀ títí gíga yẹn yóò fi kọjá, lẹ́yìn náà ó ṣètò `expired_unmined`. Gíga ìparí tó jẹ́ 0 túmọ̀ sí pé Ìṣípò Owó náà kò ní dópin láéláé, nítorí náà Zallet kò ní sàmì sí i rí. Ṣètò àkókò òpin tirẹ fún àwọn Ìsanwó tí a kò tíì ṣe mining: ẹ̀rọ náà máa ń dáwọ́ kà wọ́n dúró lẹ́yìn Búlọ́ọ̀kù 240, ó sì máa ń ṣe ìṣẹ̀lẹ̀ `payment.stuck` kí ẹnì kan lè ṣàyẹ̀wò rẹ̀.
- **Àwọn ìlà tó sọnù.** Zallet kì í pa àwọn Ìṣípò Owó tí a kò tíì ṣe mining rẹ́, nítorí náà Ìsanwó tí kò sí nínú àkójọ kan jẹ́ àṣìṣe, ó sábà máa ń jẹ́ ìlà tó yí ipò padà láàárín ojú-ìwé bí àwọn Ìṣípò Owó tuntun ṣe ń dé. Ẹ̀rọ náà máa ń dúró de àìrí i lẹ́ẹ̀kejì kí ó tó dáwọ́ kà Ìsanwó náà dúró, èyí sì tún bá àwọn ẹ̀rọ ìṣàyẹ̀wò tó máa ń pàdánù àwọn ìlà mu.
- **Àwọn àkókò òpin tó dá lórí àkókò.** A máa ń pinnu bóyá ohun kan pẹ́ tàbí ó tètè dé nípa lílo aago rẹ àti chain papọ̀, kì í ṣe aago rẹ nìkan. Ẹ̀rọ ìpèsè tó wà nílẹ̀ kò gbọdọ̀ kọ oníbàárà tí ó sanwó ní àkókò.

### Ìsanwó padà

Ìsanwó tí a dáàbò bò kò fi ibi tí ó ti wá hàn, nítorí náà o kò lè dá owó náà padà sí orísun rẹ̀. Béèrè Àdírẹ́sì ìsanwó padà nígbà tí ìsanwó padà bá yẹ, tàbí kó ọ̀kan tó jẹ́ àṣàyàn nígbà tí a bá ń sanwó. Àwọn Àpò Owó kan máa ń fi Àdírẹ́sì ìdáhùn sínú Ọ̀rọ̀ Ìfiránṣẹ́ (memo), ṣùgbọ́n kò sí ìlànà déédéé tó ṣe ìdánilójú rẹ̀, olùránṣẹ́ náà sì ló ń ṣàkóso rẹ̀. Jẹ́rìí sí Àdírẹ́sì ìsanwó padà pẹ̀lú oníbàárà nípasẹ̀ ètò àkọọ́lẹ̀ tìrẹ kí o tó fi owó ránṣẹ́ sí i.

## Sọ fún ilé ìtajà rẹ

Má ṣe pe API ilé ìtajà rẹ láti inú ìmúṣiṣẹpọ̀. Kọ àwọn ìṣẹ̀lẹ̀ sínú tábìlì outbox nínú Ìṣípò Owó kan náà pẹ̀lú ìyípadà ipò, lẹ́yìn náà fi wọ́n ránṣẹ́ lọ́tọ̀:

- **Ìfijiṣẹ́ ó kéré tán lẹ́ẹ̀kan.** Bí ìlànà rẹ bá bàjẹ́ láàárín fífi ohun kan ránṣẹ́ ní àṣeyọrí àti sísàmì sí ìṣẹ̀lẹ̀ náà pé a ti fi ránṣẹ́, a ó tún fi ìṣẹ̀lẹ̀ náà ránṣẹ́. Àwọn olùgbà gbọ́dọ̀ kọ ID ìṣẹ̀lẹ̀ tí wọ́n ti bójú tó tẹ́lẹ̀ sílẹ̀.
- **Gbìyànjú lẹ́ẹ̀kansi pẹ̀lú àárín àkókò tó ń pọ̀ sí i.** Ilé ìtajà tí kò ṣiṣẹ́ fún wákàtí kan kò gbọdọ̀ pàdánù àwọn Ìsanwó.
- **Fi ìbéèrè kọ̀ọ̀kan sílẹ̀ pẹ̀lú ìbuwọ́lù.** Ṣe ìṣírò HMAC lórí timestamp àti ara ìbéèrè gan-an, kí o sì ní kí olùgbà kọ àwọn timestamp àtijọ́. Èyí máa ń dí àwọn webhook èké àti èyí tí a tún lò.

```js
function signWebhook(secret, timestamp, body) {
  return crypto.createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}
```

Ẹ̀rọ náà máa ń ṣe `invoice.created`, `payment.detected`, `invoice.underpaid`, `invoice.confirming`, `invoice.paid`, `invoice.expired`, `invoice.refund_due`, `invoice.payment_reversed` àti `payment.stuck`. Ọ̀kọ̀ọ̀kan wọn ní iye owó ìwé-òwò gẹ́gẹ́ bí àwọn ọ̀rọ̀ zatoshis.

## Bójútó àwọn viewing key àti fáìlì Àpò Owó

Viewing key kò lè gbé owó, ṣùgbọ́n ó ń fi gbogbo ohun tó dé sí àkọọ́lẹ̀ hàn, títí láé. Bójútó rẹ̀ bíi dátà oníbàárà.

- **Lo kọ́kọ́rọ́ tó ní àṣẹ tó kéré jù.** Incoming viewing key (UIVK) máa ń rí àwọn Ìsanwó tó dé sí àwọn Àdírẹ́sì rẹ. Full viewing key (UFVK) tún máa ń ṣàfihàn owó ìyípadà rẹ àti gbogbo ohun tí o fi ránṣẹ́ ([ZIP 316](https://zips.z.cash/zip-0316)). Ṣíṣàwárí nílò àwọn Ìsanwó tó wọlé nìkan. [Àwọn viewing key](/zcash-tech/viewing-keys) ṣàlàyé ohun tí kọ́kọ́rọ́ kọ̀ọ̀kan ń ṣí payá.
- **Dáàbò bo `wallet.db`.** Zallet ń tọ́jú viewing key, Àdírẹ́sì àti ìtàn Ìṣípò Owó láìsí ìṣàmìpamọ́ nínú rẹ̀. Dín àṣẹ fáìlì rẹ̀ kù, fi ìṣàmìpamọ́ sí disk, kí o sì ṣe àfikún rẹ̀ pẹ̀lú `zallet backup` dípò ṣíṣe ẹ̀dà fáìlì náà nígbà tí Zallet ń ṣiṣẹ́. Ṣe ìṣàmìpamọ́ sí àwọn àfikún náà pẹ̀lú.
- **Pa àwọn kọ́kọ́rọ́ mọ́ kúrò nínú ohun gbogbo mìíràn.** Má ṣe fi viewing key ránṣẹ́ sí browser láéláé, kí o sì pa á mọ́ kúrò nínú àkọọ́lẹ̀, àwọn irinṣẹ́ ìṣàkóso àṣìṣe, analytics àti àwọn ìbéèrè ìrànlọ́wọ́. Àwọn àkọsílẹ̀ Ìsanwó náà yẹ fún ààbò kan náà: Àdírẹ́sì kan lẹ́gbẹ̀ẹ́ ID àṣẹ kan sọ gan-an ẹni tó san ohun tó sì san án.
- **Ṣètò ààlà àkọọ́lẹ̀ pẹ̀lú èrò.** Ẹnikẹ́ni tó bá ní viewing key àkọọ́lẹ̀ kan máa ń rí gbogbo Ìsanwó sí gbogbo Àdírẹ́sì inú rẹ̀. Bí olùṣàyẹ̀wò tàbí alábàáṣiṣẹ́pọ̀ bá yẹ kí ó rí ilé ìtajà kan ṣoṣo, fún ilé ìtajà náà ní àkọọ́lẹ̀ tirẹ̀. [Ṣíṣàwárí àwọn Ìsanwó tí a dáàbò bò](/zcash-tech/detecting-shielded-payments) ṣàlàyé iye owó tí àṣàyàn kọ̀ọ̀kan ń ná.
- **Múra sílẹ̀ bí ó bá tú jáde.** A kò lè fagilé viewing key. Bí ọ̀kan bá tú jáde, dá àkọọ́lẹ̀ tuntun sílẹ̀, fúnni ní àwọn ìwé-òwò tuntun láti inú rẹ̀, kí o sì gbé gbogbo owó kúrò nínú èyí àtijọ́. Gbogbo ohun tí àkọọ́lẹ̀ àtijọ́ gba yóò ṣì hàn sí ẹnikẹ́ni tó bá ní kọ́kọ́rọ́ náà.
- **Mọ ẹni mìíràn tó ní i.** Olùpèsè iṣẹ́ tí a gbàlejò tó ní viewing key rẹ̀ tún máa ń rí àwọn Ìsanwó rẹ. Èyí ni iye tí o ń san fún àìṣiṣẹ́ nódù tìrẹ.

## Àkójọ àyẹ̀wò fún ìmújáde

- [ ] Zebra àti Zallet lórí àwọn ẹ̀dà tí a ṣe àtìlẹ́yìn fún, pẹ̀lú ìkìlọ̀ kí Zebra tó dé ibi gíga tí àtìlẹ́yìn yóò ti dópin
- [ ] RPC tí a so mọ́ localhost tàbí Nẹ́tíwọ́ọ̀kì àdáni, pẹ̀lú àwọn ẹ̀rí ìwọlé láti ọ̀dọ̀ `zallet add-rpc-user`
- [ ] Àdírẹ́sì (address) kan ṣoṣo tí Orchard nìkan ni a lò fún invoice kọ̀ọ̀kan, a sì tọ́ka sí nọ́mbà atọ́ka rẹ̀, tí àwọn ID àṣẹ sì yàtọ̀ síra
- [ ] A tọ́jú iye owó gẹ́gẹ́ bí zatoshi odidi ní gbogbo ibi, títí kan àwọn webhook
- [ ] Ìṣàwárí nípasẹ̀ `z_listtransactions`, tí a sì ń ṣe kìkì nígbà tí `getwalletstatus`
- [ ] A yan iye ìjẹ́rìí fún ìṣípò owó kọ̀ọ̀kan. Kò sí ohun tí a ó fi ránṣẹ́ bí ìjẹ́rìí bá jẹ́ 0
- [ ] A tọ́jú àwọn hash Búlọ́ọ̀kù (block), a sì ń ṣàyẹ̀wò wọn lòdì sí nódù (node) tìrẹ
- [ ] Ìlànà ìsanpadà owó fún àwọn ìsanwó (payment) tí kò pé, tí a san lẹ́ẹ̀mejì, tí ó pẹ́ àti tí àkókò wọn ti kọjá
- [ ] A fọwọ́ sí àwọn webhook, a tún gbìyànjú láti fi ránṣẹ́, a sì ń dènà àtúnṣe nípasẹ̀ ID ìṣẹ̀lẹ̀
- [ ] A pa spending key mọ́ kúrò lórí olupin ìsanwó, a sì dáàbò bo ibi ìpamọ́ dátà Àpò Owó (wallet) àti àwọn àdàkọ ìpamọ́ rẹ̀
- [ ] Àkókò ìparí fún àwọn ìsanwó tí kò tíì ṣe mining
- [ ] Àwọn ìkìlọ̀ fún: ìmúṣiṣẹ́ ìmúdójúìwọ̀n tí ó dúró fún ju ìṣẹ́jú díẹ̀ lọ, nódù tí ó dúró tàbí tí ó sẹ́yìn, `payment_reversed`, `payment.stuck`, àti àwọn ìsanpadà owó tí ó yẹ
- [ ] Ṣe ìsanwó ìdánwò kan lórí testnet, àti èyí kékeré kan lórí Mainnet, kí o tó bẹ̀rẹ̀ sí í gba àwọn àṣẹ gidi

## Dán an wò

Kóòdù alábàáṣiṣẹ́ náà ń ṣiṣẹ́ lórí Node.js 24 láìsí ìgbẹ́kẹ̀lé lórí àwọn ohun mìíràn: `npm test`. Àkójọpọ̀ ìdánwò rẹ̀ ń lo chain èké kan tí ó lè ṣe mining àwọn Búlọ́ọ̀kù, tí ó sì lè tún ṣètò chain náà, àti Àpò Owó èké kan tí ó ń ka dátà láti ibẹ̀ gẹ́gẹ́ bí Zallet ṣe máa ṣe. Ó tún ṣe gbogbo ìlà inú tábìlì àwọn ọ̀ràn ààlà, pẹ̀lú àwọn ìyípadà chain kékeré àti ńlá, Àpò Owó tí ó lọ́ra tàbí tí ó wà lórí ẹ̀ka mìíràn, àwọn àkójọ tí kò dúró ṣinṣin, àwọn ìsanwó tí kò tíì ṣe mining, àwọn ìlà RPC àdáwòkọ, àwọn ìsanwó àpapọ̀, àti àwọn ìgbìyànjú àtúnfìránṣẹ́ webhook. Láti ṣàyẹ̀wò àwọn ìdánwò náà fúnra wọn, a pa ọ̀kọ̀ọ̀kan àwọn ìdáàbòbò inú ẹ́ńjìnnì náà rẹ́ lẹ́ẹ̀kọ̀ọ̀kan, gbogbo ìyípadà wọ̀nyí sì mú kí ó kéré tán ìdánwò kan kùnà.

A dán ohun amúlò Zallet wò pẹ̀lú olupin HTTP agbègbè kan tí ó ń dáhùn pẹ̀lú àwọn àwòrán ìdáhùn inú orísun Zallet v0.1.0-beta.5. Èyí ń ṣàyẹ̀wò ṣíṣe àtúpalẹ̀ àti ṣíṣàlẹ̀, kì í ṣe Àpò Owó tí ń ṣiṣẹ́ lórí ayé gidi. Kí o tó bẹ̀rẹ̀ iṣẹ́ gidi, ṣiṣẹ́ iṣẹ́ náà lòdì sí Zallet lórí testnet, kí o sì fi àwọn ìsanwó gidi ránṣẹ́ sí i: èyí tí ó pé, èyí tí kò pé, èyí tí a san lẹ́ẹ̀mejì àti èyí tí ó pẹ́.

## Àwọn ojú-ewé tó jọ mọ́ ọn

- [Ṣíṣàwárí àwọn ìsanwó tí a dáàbò bò (shielded)](/zcash-tech/detecting-shielded-payments): bí ìṣípayí ìdánwò ṣe ń ṣiṣẹ́, iye owó ṣíṣàyẹ̀wò, àti bí a ṣe lè yan àwòrán àkáǹtì
- [Zallet](/zcash-tech/zallet) àti ìtọ́kasí kíákíá [Zallet](/using-zcash/zallet-quick-reference-guide)
- [Ìtọ́sọ́nà ìṣípadà: láti zcashd sí Zebrad àti Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Àwọn viewing key](/zcash-tech/viewing-keys)
- [Àwọn URI ìbéèrè ìsanwó](/using-zcash/payment-request-uris)
- [Ironwood](/zcash-tech/ironwood), [turnstile](/zcash-tech/the-turnstile) àti [NU8](/zcash-tech/nu8)
- [BTCPay Server Zcash plugin](/guides/btcpayserver-zcash-plugin) àti [àwọn olùṣiṣẹ́ ìsanwó](/using-zcash/payment-processors), bí o bá fẹ́ má ṣe kọ èyí fúnra rẹ

## Àwọn ìtọ́kasí

- [ZIP 203: àkókò ìparí Ìṣípò Owó (transaction)](https://zips.z.cash/zip-0203)
- [ZIP 218: àyè àfojúsùn ìṣẹ̀dá Búlọ́ọ̀kù gbogbo ìṣẹ́jú-àáyá 25](https://zips.z.cash/zip-0218)
- [ZIP 219: dídènà fífi iye tuntun kún Púùlù (pool) iye owó inú chain Sapling](https://zips.z.cash/zip-0219)
- [ZIP 315: àwọn ìṣe tó dára jù fún ìmúṣẹ Àpò Owó](https://zips.z.cash/zip-0315)
- [ZIP 302: ọ̀nà àtẹ̀jáde tó wọ́pọ̀ fún pápá Ọ̀rọ̀ Ìfiránṣẹ́ (memo)](https://zips.z.cash/zip-0302)
- [ZIP 316: àwọn àdírẹ́sì àpapọ̀ àti àwọn viewing key àpapọ̀](https://zips.z.cash/zip-0316)
- [ZIP 317: ètò Owó Nẹ́tíwọ́ọ̀kì (fee) ìgbàgbóyà fún ìgbásílẹ̀ owó](https://zips.z.cash/zip-0317)
- [ZIP 318: ìṣípadà láti Orchard sí Ironwood](https://zips.z.cash/zip-0318)
- [ZIP 321: àwọn URI ìbéèrè ìsanwó](https://zips.z.cash/zip-0321)
- [ZIP 326: àwọn àbájáde NU6.3 fún àwọn Àpò Owó](https://zips.z.cash/zip-0326)
- [ZIP 2005: agbára ìmúpadàbọ̀ sípò ní àkókò quantum ti Ironwood](https://zips.z.cash/zip-2005)
- [Zallet orísun](https://github.com/zcash/zallet) àti ìwé [Zallet](https://zcash.github.io/zallet/)
- [Zebra v8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)
