<a href="https://github.com/zechub/zechub/edit/main/site/guides/Shielded_Payment_Processing_Developer_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Mɔfiame si dzi woate ŋu aka ɖo le ɣaɣla [shielded] Zcash payment ƒe fefewo ŋu: Mɔ̃ ƒe ɖoɖoŋlɔla [developer] ƒe mɔfiame si ŋu woate ŋu awɔ dɔ le

## Nya veviwo le kpui me

- Na fexexe-biaɖeɖe ɖesiaɖe nana eya ŋutɔ ƒe gaɖoƒe ƒe dzesi [address] si nye Orchard ko tso akɔnta ɖeka me, eye nàdze fexexe [payment] siwo va ɖe gaɖoƒe ƒe dzesi ma dzi ŋu. Mègadzra wo ɖe nya kpuiwo [memos] ŋu o.
- Dzra ga homewo abe zatoshi blibowo ene. Le ƒuƒoƒo ɖesiaɖe me, bu fexexe-biaɖeɖe ƒe nɔnɔme tso fexexe siwo va ɖe eŋu me, menye be nàɖo eɖe asi o.
- Kpɔ Zallet ƒe `z_listtransactions` ŋu zi geɖe, menye `z_listunspent` o, eye nàwɔ dɔ ɖe nu si wògblɔ dzi ne gakotoku [wallet] gblɔ be eƒe nyawo katã sɔ ɖe ŋu ko.
- Lala va se ɖe kpeɖodzi 30 (aɖabaɖe 12.5) ŋu le ɖeɖe siwo le gɔmeɖeɖe me ŋu, le mɔ ma ke si gakotokuwɔlawo zã hafi gaɖoɖowo ƒuƒoƒewo [blocks] ƒe dɔwɔwɔ dze ŋgɔ wu la nu. Kpɔ gaɖoɖowo ƒuƒoƒe ƒe hash siwo le fexexe yeyeawo ŋu la ɖe wò ŋutɔ wò ɣaɣla dzesi ŋɔŋlɔ [node] ŋu, ale be ɖoɖonu [chain] ƒe tɔtrɔ megana fexexe si megale ɖoɖonu dzi [on-chain] o la nɔ xexlẽ me o.
- Dɔ fexexe ƒe akpa aɖe ko, zi eve, ɣeyiɣi megbe kple fexexe siwo bu la dzi. Gaɖoƒe ƒe dzesi si tso gaɖola gbɔ mele ɣaɣla fexexe me o; eya ta ga ƒe trɔnaɖeɖe hiã gaɖoƒe ƒe dzesi tso asixɔla gbɔ.
- Zallet mate ŋu aha nukpɔsafui [viewing key] Orchard ava eme fifia haɖe o. [Ɖo akɔnta si axɔ ga ɖo](#set-up-a-receiving-account) ɖea nu si nàwɔ le eteƒe fia.

Mɔfiame sia ƒo nu tso dɔ si dzraƒe alo dɔwɔɖoɖo aɖe wɔna be "asixɔla ɖo ZEC ɖa" nagbɔ va zu "woxe asi le nudidi sia ŋu": fexexe-biaɖeɖewo, fexexe ƒe dzedze, kpeɖodziwo, ɖoɖonu ƒe tɔtrɔwo kple nɔnɔme sesẽ siwo asixɔla ŋutɔŋutɔwo he vɛ. Woŋlɔe na mɔ̃ ƒe ɖoɖoŋlɔlawo siwo ŋutɔwo ŋutɔ ƒu [Zebra](/zcash-tech/zebra-full-node) ɣaɣla dzesi ŋɔŋlɔ kple [Zallet](/zcash-tech/zallet) gakotoku. Ne mèdi be ye ŋutɔ yeƒu ɖeko la, [BTCPay Server ƒe Zcash plugin](/guides/btcpayserver-zcash-plugin) alo [fexexe ɖoɖowɔlawo](/using-zcash/payment-processors) ƒe ɖeka awɔe na wò.

Se ɖesiaɖe si le eteƒe la kple kɔda si wɔa dɔ tso Node.js fexexe ƒe dɔwɔɖoɖo sue aɖe me. Dɔwɔɖoɖo sia mehiã nu bubu aɖeke o, eye eya kple dodokpɔwo ƒe ƒuƒoƒo si fia nɔnɔme ɖesiaɖe le axa sia dzi la va: [kɔda kple dodokpɔ siwo kpe ɖe eŋu](https://github.com/pearl-max468/zec-shielded-payments-example).

[Ɣaɣla fexexewo ƒe dzedze](/zcash-tech/detecting-shielded-payments) ɖea ale si gakotoku kpɔa fexexewo le ɖoɖonu si dzi womate ŋu adze nuwo ƒoƒo ɖe gaɖoƒe ƒe dzesi dzi o la dzi, kple nu si wòbia, me. Axa sia dzea egɔme le afi si axa ma nu tso.

## Nu si nèle tu ge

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

Se etɔ̃ siawo nye ɖoɖo sia ƒe gɔmeɖokpe:

1. **Gaɖoƒe ƒe dzesi ɖeka na fexexe-biaɖeɖe ɖesiaɖe.** Fexexe si va ɖe fexexe-biaɖeɖe ƒe gaɖoƒe ƒe dzesi dzi la nye fexexe-biaɖeɖe ma tɔ. Mègakpɔ nya kpuiwo me o, eye mègadzra fexexewo ɖe ga homewo ŋu o.
2. **Woɖea nɔnɔme tso nyatakakawo me; womɛɖoa eɖe asi o.** Ƒuƒoƒo ɖesiaɖe bu fexexe-biaɖeɖe ɖesiaɖe si le ʋuʋu me la ƒe nɔnɔme ake tso fexexe siwo woŋlɔ ɖe eŋu me. Ƒuƒoƒo ma zi eve alo gbugbɔe wɔ le dɔ ƒe tɔtrɔ megbe, eye nàkpɔ ŋuɖoɖo ɖeka ma ke.
3. **Wò ɣaɣla dzesi ŋɔŋlɔe ɖoa nu si le ɖoɖonu dzi.** Gakotoku gblɔa fexexe siwo wòkpɔ la na wò. Wò ŋutɔ wò Zebra ɣaɣla dzesi ŋɔŋlɔ gblɔa ne gaɖoɖowo ƒuƒoƒe siwo me fexexeawo le la gale ɖoɖonu ƒe akpa me.

## Hafi nàdze egɔme

- **Tatawo.** Wokpɔ nu siawo katã ɖe Zallet v0.1.0-beta.5 (17 December 2026) kple Zebra v8.0.1 ŋu. Zallet beta.5 hiã `zebrad` 8.0.0 alo esi le ŋgɔ wu, menye 8.0.0 ƒe tata siwo woɖe da ɖe ŋgɔ o, elabena womɛwɔa NU8 ŋu dɔ le Mainnet dzi o. Tu `zebrad` kple `indexer` dɔwɔwɔ, ɖo `indexer_listen_addr`, eye nàwɔe dɔ le kɔmpiuta ɖeka ma ke dzi kple Zallet, abe ale si [Zallet ƒe agbalẽ](https://zcash.github.io/zallet/) ɖe egɔme ene. Zallet ɖoɖonu ƒe megbedɔwɔnu wɔa dɔ le Linux dzi ko.
- **Zallet le beta nɔnɔme me.** RPC ƒe ŋkɔwo kple nyatakaka ƒe akpawo trɔna le tata ɖeka kple bubu dome. Hafi nàka ɖe nyatakaka ƒe akpa ƒe ŋkɔ si le axa sia dzi la ŋu, wɔ `zallet rpc help` dɔ ɖe wò ŋutɔ wò dɔwɔnu ŋu, abe ale si [Zallet ƒe kpɔɖeŋu kpui](/using-zcash/zallet-quick-reference-guide) ɖo ɖa ene.
- **Na Zebra ƒe tata nɔ yeye me.** Zebra ƒe tatawo tɔa wo ɖokuiwo ɖe teƒe le gaɖoɖowo ƒuƒoƒe ƒe xexlẽme aɖe dzi, ale be ame aɖeke megawɔ dɔ kple gbegbɔgblɔ ɖi [consensus] ƒe se xoxo o. V8.0.1 ƒe tata yeye ƒe ŋɔŋlɔwo gblɔ be 8.0.x dea gbe le gaɖoɖowo ƒuƒoƒe 3,752,931 megbe, eye wòtɔa dɔ le gaɖoɖowo ƒuƒoƒe 3,777,123 megbe, si anɔ abe 12 January 2027 ene. Fexexe ƒe server si le ɣaɣla dzesi ŋɔŋlɔ si tɔ dɔ dzi la megakpɔa fexexewo o; eya ta ɖo nyagbɔgblɔɖeɖe ɖe ɣaɣla dzesi ŋɔŋlɔ ƒe gaɖoɖowo ƒuƒoƒe ƒe xexlẽme ŋu.
- **Na port ɖesiaɖe nɔ ɣaɣla me.** Zallet kple Zebra ƒe JSON-RPC nye HTTP tututu si zãa Basic auth. Zebra ƒe indexer port (`indexer_listen_addr`), si dzi Zallet to xɔa ɖoɖonu ƒe nɔnɔme ƒe nyatakakawo dzi la, meda dzesi ame aɖeke o. Bla wo katã ɖe `127.0.0.1` ŋu. Zallet gbea `bind` si menye loopback o la ne mèɖo `allow_insecure_remote_bind` o. Wɔ Zallet ƒe ŋkɔ kple nyaɣaɣla kple `zallet add-rpc-user <name>`.
- **Na Zebra ƒe JSON-RPC wɔ dɔ.** Mele dɔ wɔm o va se ɖe esime nàɖo `listen_addr`; asixɔxɔ si woɖo ɖa nye `127.0.0.1:8232` le Mainnet dzi. Ɖe wo meɖo nu bubu o la, Zebra ŋlɔa cookie ƒe faɛl si woatsɔ ada dzesi ame, alo nàte ŋu aɖo `rpc_user` kple `rpc_password`. Zallet zãnɛ na mempool kple gaɖoɖo [transaction] ɖoɖo ɖa, eye wò dɔwɔƒe zãnɛ na gaɖoɖowo ƒuƒoƒe ƒe hashwo.

## Ɖo akɔnta si axɔ ga ɖo

Fexexe ƒe server hiã be wòakpɔ fexexe siwo gbɔna, eye wòana gaɖoƒe ƒe dzesiwo. Mele be wòate ŋu azã ga o. Ale si nàɖo esia ɖo la do ɖe nu si Zallet megate ŋu awɔ egbe o ŋu.

**Zallet mate ŋu aha Orchard nukpɔsafui ava eme fifia haɖe o.** Le v0.1.0-beta.5 me, `z_importviewingkey` xɔa Sapling ƒe nukpɔsafui blibo si woɖo kekeake (`zxviews…`) ko. Nukpɔsafui blibo si ƒo nuwo ƒu alo nukpɔsafui si kpɔa ga si gbɔna la da vo kple "Invalid viewing key". Sapling ƒe nukpɔsafui ko le akɔnta si me, eye mate ŋu akpɔ Orchard alo Ironwood fexexewo o. Tso NU8 me la, ga yeye aɖeke mate ŋu age ɖe Sapling gaƒuƒoƒo [pool] me o; eya ta asixɔla siwo si Sapling ga gale ko ate ŋu axe fe ɖe Sapling gaɖoƒe ƒe dzesi dzi. Akɔnta si kpɔa Sapling ko la makpɔ fexexe geɖe aɖeke o. [Zallet ƒe axa](/zcash-tech/zallet) gblɔ be woate ŋu aha nukpɔsafui si ƒo nuwo ƒu ava eme, gake beta.5 ƒe dzɔtsoƒe kɔda mekpe ɖe esia ŋu o.

Mɔ eve ko susɔ siwo wɔa dɔ.

### Tiatia 1: Zallet si wokpo kple eya ŋutɔ ƒe akɔnta si xɔa ga

Zallet zãa ɣaɣlaŋlɔŋlɔ [encryption] ɣe ɖesiaɖe na mnemonic kple gazazãsafui [spending key] ɖe [`age`](https://age-encryption.org) ƒe dzesi me, eye woate ŋu atsɔ nyaɣaɣla aɖe axɔ dzesi ma ta. Zallet si ƒe dzesi womeʋuna gbeɖe o la gɔ̃ hã dzea dɔwɔwɔ gɔme, kpɔa gaɖoɖowo ƒuƒoƒe kple mempool me, eye wòɖoa yɔyɔ ɖesiaɖe si mɔfiame sia zã la ŋu: `z_getaddressforaccount`, `z_listtransactions`, `z_listunifiedreceivers` kple `getwalletstatus`. Nukpɔsafuiwo ko hiã na kpɔkpɔ, eye Zallet dzraa wo ɖe `wallet.db` me ɖe wo meɣe ɖe ɣaɣlaŋlɔŋlɔ me o. Yɔyɔ ɖesiaɖe si awɔ ga zazã, abe `z_sendmany` alo `z_sendfromaccount` ene, da vo kple vodada -13, "Wallet is locked".

Ɖo nuwo ɖo hafi server la axɔ dɔ aɖeke:

1. Ne Zallet tɔ dɔ la, wɔ dzesi si nyaɣaɣla xɔ ta kple mnemonic. Tia nyaɣaɣla didi aɖe, eye mègadzrae ɖe server la dzi o.

   ```bash
   zallet generate-encryption-identity -p
   zallet init-wallet-encryption
   zallet generate-mnemonic
   ```

2. Wɔ mnemonic ƒe kɔpi ɖe teƒe bubu. Zallet meɖea fiae gbeɖe o; eya ta ɖee da, eye nàtsɔ `age` dɔwɔnu aɖee tso ɣaɣlaŋlɔŋlɔ me, nàŋlɔ nyawo ɖe agbalẽ dzi le Internet megbe, eye mègadzra kɔpi si womeɣla o la ɖe teƒe aɖeke o. Emegbe, kpɔ eƒe kɔpi ɖe teƒe bubu la ƒe nyateƒenyenye, esime Zallet gatɔ dɔ ko. Hafi nàwɔ esia la, `z_getnewaccount` kple `z_getaddressforaccount` siaa gbea nu kple vodada -18.

   ```bash
   zallet export-mnemonic --armor --seedfp <seed fingerprint> > mnemonic.age
   age -d -i ~/.zallet/encryption-identity.txt mnemonic.age
   zallet confirm-backup
   ```

3. Dze Zallet egɔme, eye nàna eƒe nyawo nasɔ ɖe ŋu. Ʋu eƒe kɔkpɔ na aɖabaɖe 1, wɔ akɔnta si axɔ asixɔlawo ƒe fexexewo ko, eye nàgakpoe. `@-` nana `zallet rpc` biaa nyaɣaɣla la ɖe wo meɖe fia le ekran dzi o, ale be mege ɖe wò shell ƒe ŋɔŋlɔwo me o.

   ```bash
   zallet rpc walletpassphrase @- 60
   zallet rpc z_getnewaccount '"shop-payments"'
   zallet rpc walletlock
   ```

Tso esime ma dzi la, mègagɑʋu gakotoku sia le fexexe ƒe server dzi gbeɖe o. Ne woɖe dɔ la gɔme ake la, eƒe kɔkpɔ gale, elabena Zallet mebia nyaɣaɣla le dɔ ƒe gɔmedzedze me gbeɖe o.

Ne nàdi be yeana ga la nayi teƒe bubu la, de asi gaɖoɖo la ŋu le teƒe bubu:

- Gbugbɔ wɔ mnemonic ŋu dɔ le gakotoku si le kɔmpiuta bubu dzi me, eye nàɖo gaawo katã ɖe dzraɖoƒe si le Internet megbe, alo
- Tu gaɖoɖo la le server la dzi kple `pczt_create` kple `pczt_prove`, siwo mehiã safui aɖeke o. De asi eŋu kple `pczt_sign` le gakotoku si me seed le la me. Wɔ `pczt_extract` dɔ ake le server la dzi, ale be eƒe gakotoku naŋlɔ ga zazã la, eye nàɖo gaɖoɖo la ɖa na ame sia ame kple Zebra ƒe `sendrawtransaction`.

ɖo gaawo ɖa zi geɖe, ale be ga sue aɖe ko nanɔ akɔnta si xɔa ga la me. Gaawo ɖoɖo ɖa meɖea nu siwo dzi nèka ɖo la ɖa o: `z_listtransactions` gagblɔa fexexe siwo ga me woza xoxo la.

Nya nu si server la ƒe fifia na ame si fiie le ɖoɖo sia me:

- Fexexe ɖesiaɖe si akɔnta la xɔ xoxo kple esiwo wòaxɔ le ŋgɔ me, elabena nukpɔsafuiwo kple ŋutinya le `wallet.db` me ɖe wo meɣe ɖe ɣaɣlaŋlɔŋlɔ me o.
- Mnemonic si le ɣaɣlaŋlɔŋlɔ me. Gaawo nɔa dedie ne nyaɣaɣla la nɔ dedie ko.

### Tiatia 2: Nudzrokpɔla si xɔa nukpɔsafui si ƒo nuwo ƒu

Ne womate ŋu ana ga zazã ƒe nyatakaka aɖeke, ne ele ɣaɣlaŋlɔŋlɔ me hã, naɖo server la dzi o la, zã nudzrokpɔla si xɔa nukpɔsafui si ƒo nuwo ƒu. [BTCPay Server ƒe Zcash plugin](/guides/btcpayserver-zcash-plugin) wɔa esia kple Zkool megbedɔwɔnu kple UFVK. Dɔwɔɖoɖo si le mɔfiame sia me la hiã gakotoku ƒe yɔyɔ 3 ko, `addressForIndex`, `status` kple `listReceived`; eya ta nàte ŋu atsɔ nudzrokpɔla bubu aɖe aɖo Zallet ƒe adapter teƒe, eye nàɖe nu siwo susɔ la katã ɖi. Ne Zallet ate ŋu aha nukpɔsafui si ƒo nuwo ƒu ava eme la, akɔnta si woɖo kple nukpɔsafui si kpɔa ga si gbɔna la azu mɔ bɔbɔe wu.

Nusi aɖeke si kpɔa nuwo na wò la ele be wòase Ironwood gɔme. Ironwood ƒe didienu [note] zãa akpa gbãtɔ ƒe byte bubu le nya si woƒo ɖe ʋuʋu me la me, si to vovo tso Orchard ƒe didienu tɔ me ([ZIP 2005](https://zips.z.cash/zip-2005)); eya ta ele be nudzrokpɔla la nanya Ironwood ŋu hafi wòate ŋu axlẽe. Kpɔ esia ɖa hafi nàka ɖe nudzrokpɔla aɖe ŋu. [Nukpɔsafuiwo](/zcash-tech/viewing-keys) gblɔ be Zkool kpe ɖe Ironwood ŋu le tata 6.24.0 me. Safui la ŋutɔ le nyuie: nukpɔsafui si wowɔ hafi NU6.3 hã gale Ironwood fexexewo kpɔm ([ZIP 326](https://zips.z.cash/zip-0326)).

## Wɔ fexexe-biaɖeɖe

### Ɖo ga home la ɖe zatoshi me

Trɔ home la ɖe ZEC me zi ɖeka, ne wowɔ fexexe-biaɖeɖe la, eye nàdzrae abe zatoshi blibo ƒe xexlẽme ene (ZEC 1 = zatoshi 100,000,000). Mègatsɔ ZEC ƒo ƒu alo atsɔ wo sɔ kple wo nɔewo abe xexlẽme si me dzesiwo trɔna ene gbeɖe o: Le JavaScript me, `0.1 + 0.2 !== 0.3`.

Na fexexe-biaɖeɖe la ƒe ŋusẽ neɖo kpui, aɖabaɖe 15 le gɔmedzedze me, ale be gatrɔƒe [exchange] ƒe ga home si nègblɔ la meʋãna ŋutɔ o. Gakotoku si xea ZIP 321 ƒe biabia la tsɔa ɖoɖonu dzi adzɔ [fee] kpe ɖe home la ŋu, eya ta home blibo la vaa ɖo. Gatrɔƒe si ɖea eƒe gaɖeɖe adzɔ tso ga home la me la axe fe sue wu, eye fexexe-biaɖeɖe la afia `underpaid`.

```js
function zecToZats(input) {
  const m = /^(\d+)(?:\.(\d{1,8}))?$/.exec(String(input).trim());
  if (!m) throw new Error(`invalid ZEC amount: ${input}`);
  return BigInt(m[1]) * 100_000_000n + BigInt((m[2] || "").padEnd(8, "0"));
}
```

### Na gaɖoƒe ƒe dzesi yeye

Akɔnta ɖeka ate ŋu awɔ gaɖoƒe ƒe dzesi vovovowo siwo ƒe xexlẽme ƒe nuwuwu buɖi. Ne ame aɖe meka nukpɔsafui la ɖe asi o la, mate ŋu anya be wo katã nye gakotoku ɖeka tɔ o; eye wo katã ƒe kpɔkpɔ hã hiã dɔ ɖeka ma ke si gaɖoƒe ƒe dzesi ɖeka ƒe kpɔkpɔ hiã. Zã fexexe-biaɖeɖe ƒe xexlẽme ƒe teƒe, si nye diversifier ƒe dzesi, atsɔ awɔ gaɖoƒe ƒe dzesi yeye na fexexe-biaɖeɖe ɖesiaɖe:

```bash
zallet rpc z_getaddressforaccount '"<account_uuid>"' '["orchard"]' 1042
```

Bia `["orchard"]` ko, eye mègabia nu bubu o:

- **Ironwood fexexewo vaa ɖe Orchard xɔlawo ŋu.** Xɔla ƒe ƒomevi tɔxɛ aɖeke mele Ironwood na o. Xɔla la nye Orchard ɖoɖo tɔ, menye gaƒuƒoƒo tɔ o; eye tso NU6.3 me la, ele be gakotoku si ɖoa ga la naɖo ga ɖe Ironwood gaƒuƒoƒo me ([ZIP 326](https://zips.z.cash/zip-0326)).
- **Woxe mɔ na ga yeye ɖe Sapling me.** Tso esime [NU8](/zcash-tech/nu8) dze dɔwɔwɔ gɔme le December 2026 me la, Sapling gaƒuƒoƒo megaxɔa ga yeye o, eye mele be gakotokuwɔlawo nawɔ gaɖoƒe ƒe dzesi si ƒo nuwo ƒu kple Sapling xɔla o ([ZIP 219](https://zips.z.cash/zip-0219)).
- **Xɔla si nye nuwo ƒe ʋuʋuɖi [transparent] tɔ ana fexexe la nava ɖe ʋuʋu me.** Ne nègblẽ `receiver_types` ƒuƒlu hã la, wòkpea xɔla ma ɖe eŋu, eye esia hea Zallet ɖe gaɖoƒe ƒe dzesi siwo nye nuwo ƒe ʋuʋuɖi tɔ ƒe xexlẽme ƒe se me, si agbe gaɖoƒe ƒe dzesi yeyewo emegbe.

Ne nèbia dzesi ɖeka ma ke zi eve kple xɔla ƒe ƒomevi ɖeka mawo la, nàxɔ gaɖoƒe ƒe dzesi ɖeka ma ke. Eya ta le dedie be nàgbugbɔ ayɔe. Dzra dzesi la ɖe fexexe-biaɖeɖe la ŋu, eye mègana dzesi ɖeka ma ke fexexe-biaɖeɖe eve gbeɖe o.

Mègadzra fexexewo ɖe nya ŋutɔ si nèfia la ŋu o. `z_listtransactions` gblɔa gaɖoƒe ƒe dzesi si gakotoku dzra ɖe didienu ɖesiaɖe ŋu la, eye nu aɖeke meɖo kpe edzi be eyae nye nya ɖeka ma ke o. Le eteƒe la, dzra fexexewo ɖe `orchard` ƒe asixɔxɔ si `z_listunifiedreceivers` na le gaɖoƒe ƒe dzesi la ta la ŋu; gaɖoƒe ƒe dzesi si ƒo nuwo ƒu si xɔla ɖeka ma ko le eme:

```js
async addressForIndex(index) {
  const res = await this.rpc.call("z_getaddressforaccount", [this.accountUuid, ["orchard"], index]);
  const { orchard } = await this.rpc.call("z_listunifiedreceivers", [res.address]);
  return { address: res.address, receiver: orchard }; // show `address`, match on `receiver`
}
```

Mele be "Pay" ƒe dzesi si wowɔ ŋu zi eve la nawɔ fexexe-biaɖeɖe eve o. Na nudidi ƒe ID ɖesiaɖe nato vovo le nyatakakadzraɖoƒe me, eye nàgbugbɔ fexexe-biaɖeɖe si le afi ma xoxo la na asixɔla.

### Ɖo ɣeyiɣi kple gaɖoɖowo ƒuƒoƒewo si dzi eƒe ŋusẽ nu atso

Ŋlɔ ŋusẽ ƒe nuwuwu ƒe asixɔxɔ eve:

- `expires_at`: ŋutinya ƒe gaƒoƒo ƒe ɣeyiɣi, na wò fexexe ƒe axa.
- `expiry_height`: gaɖoɖowo ƒuƒoƒe ƒe xexlẽme si li fifia la kple ŋusẽ ƒe ɣeyiɣi si nèma ɖe aɖabaɖe 25 dzi. Esia naa ɖoɖonu dzi ɣeyiɣi ƒe nuwuwu ne wò megbedɔwɔnu tɔ dɔ esime asixɔla xe fe.

Fexexe aɖe xea fe le fexexe-biaɖeɖe la ŋu ne nèkpɔe hafi `expires_at`, alo ne wokue ɖe gaɖoɖowo ƒuƒoƒe si ƒe xexlẽme mesɔ gbɔ `expiry_height` o la me. [Nɔnɔme siwo le se la ƒe akpa](#edge-cases) ɖea nu si ta wo evea hiã la fia.

### Fia fexexe ƒe biabia

Tsɔ gaɖoƒe ƒe dzesi kple ga home la de [ZIP 321](https://zips.z.cash/zip-0321) URI me, eye nàfiae abe QR kɔda kple kadodo ene, ale be asixɔla ƒe gakotoku naŋlɔ nu sia nu ɖe eme, eye asixɔla naɖo kpe edzi ko. [Fexexe ƒe biabia ƒe URIwo](/using-zcash/payment-request-uris) ɖea eƒe nɔnɔme me na zazãlawo.

```text
zcash:u1…?amount=0.25&message=Order%2042
```

Ŋlɔ ga home la abe ZEC ƒe desimal si ƒo nu ɖe ŋgɔ, si me desimal ƒe teƒe megalɔna 8 o ene. Ne nètsɔ nya kpui aɖe kpe ɖe eŋu la, ele be wòanye base64url si me padding mele o, eye ƒe lolome mele byte 512 dzi o. Nya kpui si le gaɖoƒe ƒe dzesi si nye nuwo ƒe ʋuʋuɖi tɔ dzi la nana URI blibo la vaa zu vodada. Kɔda si kpe ɖe eŋu la tua URIwo le mɔ sia nu, eye wòkpɔa wo ɖe kpɔɖeŋu siwo le ZIP 321 ŋutɔ me la ŋu.

Mèhiã nya kpui o. Gaɖoƒe ƒe dzesi la ɖea fexexe-biaɖeɖe la fia xoxo, eye asixɔla ƒe gakotokue ɖoa nya kpui la; eya ta mègate ŋu aka ɖe eŋu o. Ne nèdi be yeatsɔ ɖeka akpe ɖe eŋu na asixɔla ƒe ŋutɔ eƒe ŋɔŋlɔwo la, na wòanye nudidi ƒe dzesi ko, eye mègatsɔ ame ŋutɔ ƒe nyatakaka aɖeke de eme gbeɖe o.

## De fexexe [payment] siwo va la

### Dzro nya la kpɔ le ɣeyiɣi kpuiwo me

Zallet le `external.notify` ɖoɖoɖi aɖe si sɔ kple `walletnotify` la, gake womede dɔwɔwɔ me na eya haɖe o: Zallet ŋlɔa nuxlɔ̃ame ɖi be womazã ɖoɖoɖi sia o. API aɖe si ŋu wòate ŋu aŋlɔ ŋkɔ ɖo hã mele eme o, eya ta dzro nya la kpɔ zi geɖe. Zallet ŋutɔ dzroa ɣaɣla dzesi ŋɔŋlɔ [node] la ƒe mempool, afi si gaɖoɖowo siwo woɖe mɔ na haɖe o le, kpɔa zi 1 le sekɔnde sia sekɔnde me; eya ta edze be nàdzro nya la kpɔ le sekɔnde 5 va se ɖe 10 me. Kpɔ egbɔ be dzodzro kpɔkpɔ eve mekpɔa ɖe wo nɔewo dzi le dɔdasi ɖeka me gbeɖe o.

### Xlẽ `z_listtransactions`, menye `z_listunspent` o

`z_listunspent` dze abe eƒe yɔyɔ nye esi dze la ene, gake le beta.5 me la, menye esi dze be woazã atsɔ ade nuwo o:

- Mefiaa mempool ƒe fexexewo gbeɖe o, ne woɖo `minconf` ɖe 0 gɔ̃ hã.
- Ɖea didienu [note] siwo ƒe home nye zatoshi 1,000 alo suetɔ ɖe ɣaɣla me, si nye ZIP 317 ƒe adzɔ [fee] kpoɖeŋu si le gaɖoɖo [transaction] ŋu, esi ZIP 2009 ɖe eɖe anyi tso 5,000 me.
- Fexexe aɖe bu le eƒe ŋkɔɖoɖo me enumake nèwɔ gaɖoɖo si zãa ga la; eya ta ne nèƒo wò ga ƒu la, wòfexexe ƒe ŋutinya bua.
- Eƒe `addresses` dzodzroŋuŋu mele nu aɖeke ŋu o ne nètsɔ gaɖoƒe ƒe dzesi [address] wu 1 na e.

`z_listtransactions` (si wode dzesi na le dɔwɔɖoɖo ƒe ŋɔŋlɔ me be wole edzro kpɔm) fiaa gaɖoɖowo siwo wokuku ga la kple esiwo womakuku haɖe o, kple nu si do go le wo dometɔ ɖesiaɖe me ƒe gaɖoƒe ƒe dzesi kple eƒe home le zatoshi me. Mètsɔ `end_height` de eme o, elabena Zallet tsɔa gaɖoɖowo siwo womakuku haɖe o de eme ne wogblẽe ɖi ko. Emegbe la, lé nu siwo do go siwo nye asisiŋutɔwo ƒe fexexe vavãwo ko ɖe asi:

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

`from_account` kple `is_change` ƒe dodokpɔwo hã ɖea wò ŋutɔ wò dɔwɔwɔ ƒe gaɖoɖowo le akɔntabubu la me. Ne gaɖoƒe aɖe le Orchard ga si tso ɣeyiɣi si me NU6.3 meva haɖe o la, ga la tsɔtsɔ to [gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe](/zcash-tech/the-turnstile) [turnstile] me ate ŋu awɔ gaɖoɖowo siwo dze abe asisiŋutɔ aɖe le ga xem tso Orchard ga me ene ([ZIP 318](https://zips.z.cash/zip-0318)). Vovototo la le afi si ga la yi: Ga siwo wotsɔ ɖo teƒe bubu do go yia wò ŋutɔ wò gaɖoƒe ƒe dzesi siwo xɔa ga si nètsɔna trɔna, siwo mènana ame aɖeke o. Eya ta ɖe fexexewo me le gaɖoƒe ƒe dzesi si xɔ wo la nu, menye le gaɖoɖo la ƒe nɔnɔme nu o. Gaɖoƒe si xɔa ga si wowɔ le NU6.3 megbe la mele Orchard ga gbeɖe o, eya ta mekpea gaɖoɖo siawo ŋu gbeɖe o.

Dzra fexexe ɖesiaɖe ɖo le safui `(txid, pool, output_index)` te. Safui ma mee wɔna be akɔnta ƒe nuwo sɔsɔ meɖea fexexe ɖeka ƒe home dzi zi 2 gbeɖe o: Dzodzro kpɔkpɔ yeye, fli siwo wogbugbɔ ŋlɔ kple sync siwo wogbugbɔ wɔ mate ŋu abui nu si do go ɖeka zi 2 gbeɖe o. Gaɖoɖo ɖeka si xe invoice ɖeka le nu si do go 2 me la nye fli 2, eye woatsɔ wo dometɔ ɖesiaɖe de akɔnta me.

### Tsɔ gakotoku [wallet] si wowɔ sync na ko sɔ akɔnta

Esi Zallet le nuwo ƒom ɖe eme, alo le edzɔdzɔm tso reorg me la, elénuwo ƒe sync ɖe asi. `getwalletstatus` fiaa esia:

```json
{
  "node_tip":   { "blockhash": "…", "height": 3700120 },
  "wallet_tip": { "blockhash": "…", "height": 3700120 },
  "fully_synced_height": 3700120,
  "locked": false
}
```

`locked` le afisia fia be "womawɔ sync na e o", menye gakotoku ƒe ɣaɣlaŋlɔŋlɔ [encryption] o. Gblẽ sync bliboa ɖi ne:

- `locked` nye nyateƒe, alo `wallet_tip` alo `fully_synced_height` mele afi ma o.
- `fully_synced_height` le gaɖoɖowo ƒuƒoƒe [block] eve vie wu wò ɣaɣla dzesi ŋɔŋlɔ la megbe.
- Wò ɣaɣla dzesi ŋɔŋlɔ la mele `wallet_tip.blockhash` le kɔkɔme ma o; esia fia be gakotoku la le ɖoɖonu ƒe akpa si ɣaɣla dzesi ŋɔŋlɔ la gblẽ ɖi la dzi.

Mèɖo invoice aɖe ƒe nuwuwu le sync si nègblẽ ɖi la me gbeɖe o. Ɖewohĩ fexexe si mènadzro kpɔ haɖe o le gaɖoɖowo ƒuƒoƒe si gakotoku la meɖo haɖe o me.

## Tia kpeɖeŋuɖoɖo ƒe xexlẽme

[ZIP 218](https://zips.z.cash/zip-0218) ɖe gaɖoɖowo ƒuƒoƒe ɖeka kple evelia ƒe ɣeyiɣi ɖe sekɔnde 25 dzi esi NU7 dze dɔ wɔwɔ gɔme le November 2026 me. Gaɖoɖowo ƒuƒoƒe siwo va kabakaba la wɔa be wo dometɔ geɖe tsia megbe. ZIP 218 ɖo gaɖoɖowo ƒuƒoƒe siwo tsia megbe ƒe xexlẽme si xexlẽmeɖoɖo fia la ɖe 3.3% ene, si to vovo na 0.4% si wokpɔ hafi NU7 va; dodokpɔ aɖe le devnet si me ɣaɣla dzesi ŋɔŋlɔ 99 le la dzi kpɔ 4.9%. Eya ta fexexe si xɔ kpeɖeŋuɖoɖo 1 ko la ate ŋu atrɔ megbe wu ale si wònɔ tsã.

Kpeɖeŋuɖoɖo ƒe xexlẽme si woɖo na asitsalawo le se nu mele afi aɖeke o. Mɔfiame si te ɖe eŋu wu lae nye:

- [ZIP 315](https://zips.z.cash/zip-0315) ɖo aɖaŋu be gakotoku nanɔ te kpeɖeŋuɖoɖo 10 va hafi wòabu ga si tso ame bubu gbɔ be wòate ŋu azãe. Xexlẽme ma va hafi gaɖoɖowo ƒuƒoƒe siwo xɔa sekɔnde 25 va, esi gaɖoɖowo ƒuƒoƒe 10 xɔa miniti 12.5.
- ZIP 218 ɖea ale si woatrɔe ɖe egbeŋu ƒe nɔnɔme me la me. Le mɔɖoɖo siwo wotu ɖe hash ƒe ŋusẽ dzi la, ɣeyiɣi si hiã azɔ hafi woakpɔ xɔxɔme ɖeka ma ɖe gaɖoɖo ƒe megbitrɔ ŋu la wu ɣeyiɣi xoxo la ƒe akpa 3 me akpa 1 vie. Le mɔɖoɖo siwo wotu ɖe gaŋutinu dzi la, ɣeyiɣi ma mede vovo tututu o. Ne wònɔ te miniti 12.5 xoxo la, esia sɔ kple gaɖoɖowo ƒuƒoƒe 30 ene.
- [ZIP 203](https://zips.z.cash/zip-0203): "UIwo kple subɔsubɔdɔwo mele be woade asi gaɖoɖowo si me kpeɖeŋuɖoɖo aɖeke mele o ŋu le Zcash me gbeɖe o."

| Kpeɖeŋuɖoɖowo | Ɣeyiɣi ne gaɖoɖowo ƒuƒoƒe ɖesiaɖe xɔ sekɔnde 25 | Dɔwɔwɔ si dze |
|:--|:--|:--|
| 0 (wokpɔe, gake womakuku o) | sekɔnde aɖewo | Fia be "Woxɔ fexexe la, wole ekpeɖeŋuɖom." Mèɖo nudzraɖoɖo la le esia dzi gbeɖe o |
| 10 | miniti 4 ene | Ga home suewo, ne megbitrɔ si gbɔna zi guti la nye buɖeɖe si woate ŋu axɔ |
| 30 | miniti 12.5 | Nudzraɖoɖo gbagbeawo: Ɣeyiɣi ma kee wonɔa te na gaɖoɖowo ƒuƒoƒe 10 hafi NU7 va |
| 60 alo wu nenema | miniti 25 alo wu nenema | Nudzraɖoɖo siwo xɔ asi ŋutɔ alo siwo womate ŋu atrɔ megbe o |

[NU7 ƒe axa](/zcash-tech/nu7) gblɔa nya ma ke: Tia xexlẽme la le ɣeyiɣi kple dedienɔnɔ si nèhiã la nu, menye le subɔsubɔ nu o. Xexlẽme kae nètia o, xlẽ kpeɖeŋuɖoɖowo va se ɖe `fully_synced_height` dzi, menye va se ɖe wò ɣaɣla dzesi ŋɔŋlɔ ƒe tatɔ dzi o, ale be mènatsɔ gaɖoɖowo ƒuƒoƒe siwo gakotoku la menadzro kpɔ haɖe o ade akɔnta me gbeɖe o.

## Wɔ dɔ kple reorgwo

Reorg ɖea gaɖoɖowo ƒuƒoƒe siwo va mlɔeba la ɖa eye wòtsɔ ƒuƒoƒe bubuwo ɖoa wo teƒe. Fexexe si le gaɖoɖowo ƒuƒoƒe si woɖe ɖa me la gbugbɔa dzea gaɖoɖowo ƒuƒoƒe yeye aɖe me, si dzɔna edziedzi, alo wòbua elabena gaɖoɖo bubu si tsi tsitre ɖe eŋu la ɖu dzi, si medzɔna zi geɖe o.

Zallet kpɔa gakotoku la ƒe akpa gbɔ. Ne ɖoɖonu la ƒe tatɔ trɔ ɖesiaɖe la, edea teƒe si afɔa ɖoɖonu la le, trɔa megbe eye wògbugbɔa dzroa nuwo kpɔ. Wodea dzesi gaɖoɖowo siwo le teƒe si wotrɔ va la dzi be womakuku o, ke wometsrɔ̃a wo o; wonɔa `mined_height: null` ƒe ŋkɔɖoɖo me va se ɖe esime wogbugbɔ kuku wo alo woƒe ɣeyiɣi wu.

Ale si reorg ate ŋu ayi gogloe la le vevie ne wòle ekpɔm le ɣeyiɣi didi me. Zebra léna ɖe gaɖoɖowo ƒuƒoƒe 1,000 siwo wòate ŋu atrɔ megbe, si sɔ kple gaƒoƒo 7 ene, abe ɣaɣla dzesi ŋɔŋlɔ la ƒe ɖoɖoɖi si le afi ma ene. Ne dɔwo sɔ gbɔ ŋutɔ la, ɖewohĩ 100 ko ate ŋu anɔ esi. ZIP 218 gblɔ be ele be dɔwɔɖoɖowo nakpe ɖe gaɖoɖowo ƒuƒoƒe 600 ƒe megbitrɔ ŋu le suetɔ kekeake. Nu aɖeke mele Mainnet dzi si naa kakaɖedzi be womate ŋu atrɔ gaɖoɖowo megbe haɖe o: Crosslink le dɔ wɔm le Shielded Labs ƒe Feature Net dzi ko.

Ele be wò subɔsubɔdɔ la ŋutɔ hã nadzro ekpɔ, elabena edzraa nya si gakotoku la gblɔ nɛ ɖo. Dɔwɔmɔ la ŋlɔa gaɖoɖowo ƒuƒoƒe ɖesiaɖe si me wokuku fexexe la ƒe hash, eye wòwɔa dodokpɔ eve siwo mexɔa nu geɖe o le sync ɖesiaɖe me:

1. Ɖe tatɔ si nɔ sync mamlɛtɔ dzi la gale ɖoɖonu la dzi le kɔkɔme ma ke? Ne nenemae la, nu aɖeke metrɔ le ete o eye womate ŋu aɖe fexexe si wodzra ɖo aɖeke le reorg me o. RPC 1 ko esia xɔna.
2. Ne menye nenema o la, sɔ fexexe siwo va kpui la dometɔ ɖesiaɖe ƒe gaɖoɖowo ƒuƒoƒe ƒe hash si wodzra ɖo la kple wò ɣaɣla dzesi ŋɔŋlɔ ƒe hash le kɔkɔme ma. Fexexe ɖesiaɖe si ƒe gaɖoɖowo ƒuƒoƒe bu la gbugbɔ trɔna zu esi womakuku o, eye woƒe kpeɖeŋuɖoɖowo gbugbɔna dzea egɔme.

```js
// Simplified from src/engine.js
const ancestryIntact = lastTipHash && (await chain.getBlockHash(lastTipHeight)) === lastTipHash;
if (!ancestryIntact) {
  for (const b of minedPaymentBlocksWithin(reorgWindow)) {
    if ((await chain.getBlockHash(b.mined_height)) !== b.block_hash) orphaned.push(b);
  }
}
```

`z_listtransactions` mena gaɖoɖowo ƒuƒoƒe ƒe hashwo o, eya ta xɔ wo tso Zebra me kple `getblockhash <height>`.

Ne reorg aɖe ɖe fexexe aɖe le invoice si nède dzesi na xoxo be woxe la me la, ɖe nuxlɔ̃ame ɖe go, eye mètrɔ eƒe nɔnɔme le adzoge o. Le kpeɖeŋuɖoɖo 30 ŋu la, ele be esia nagbe nu tututu, gake ne woɖo nudzraɖoɖo la xoxo la, ele be ame aɖe nanyae.

## Edge ƒe nɔnɔmewo

| Nu si dzɔna | Nu si dɔwɔmɔ la wɔna | Nu si nèwɔna |
|:--|:--|:--|
| Asisiŋutɔ la xe home si dze | `confirming`, emegbe `paid` ne kpeɖeŋuɖoɖo siwo hiã la va | Ɖo nudzraɖoɖo la |
| Asisiŋutɔ la xe home la ƒe akpa aɖe | `underpaid`, le home susɔe la lalam va se ɖe nuwuwuɣi | Fia home si susɔ eye nàzã gaɖoƒe ƒe dzesi ma ke |
| Woxe akpa aɖe, emegbe invoice la ƒe ɣeyiɣi wu | `expired`, kple home si woxe le akpa aɖe me la abe `refund_due` ene | Trɔ ga la na wo, alo bia wo be woaxe invoice yeye aɖe |
| Asisiŋutɔ la xe zi 2, alo xe home si wu esi hiã | `paid`, kple home si te ɖe eŋu la abe `refund_due` ene | Trɔ home si te ɖe eŋu la na wo |
| Fexexe va le nuwuwuɣi megbe | Wometsɔe de akɔnta me o. Woŋlɔe ɖi abe `refund_due` ene | Trɔ ga la na wo, alo xɔ fexexe la le asi me |
| Wokpɔ fexexe la hafi nuwuwuɣi va, gake wokukue le emegbe | Wobui: Wokpɔe le ɣeyiɣi me | Nu aɖeke o |
| Wò backend menɔ dɔ wɔm o esi woxe ga la | Wobui ne wokukue hafi `expiry_height` | Nu aɖeke o |
| Womakuku gaɖoɖo la gbeɖe o (eƒe ɣeyiɣi wu, alo esi tsi tsitre ɖe eŋu la ɖu dzi) | Woɖea eƒe home le akɔnta me ne Zallet fia `expired_unmined`, alo ne wogblẽe si womakuku o le gaɖoɖowo ƒuƒoƒe 240 me, kple `payment.stuck` ƒe nu si dzɔ | Dzro nya la me. Ne wokukue emegbe la, wobui ake |
| Nu siwo do go geɖe yi invoice ɖeka me le gaɖoɖo ɖeka me | Woƒoe ƒu | Nu aɖeke o |
| Ga si wotrɔ na ɖokuiwo alo gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe me ga tsɔtsɔ ƒe nu siwo do go | Wometsɔ wo de akɔnta me o | Nu aɖeke o |
| Reorg trɔ fexexe si wowu nu le eŋu xoxo la megbe | Etrɔ zu `confirming` alo `awaiting_payment`, eye `payment_reversed` ƒe nu si dzɔ hã kpe ɖe eŋu | Dzro nya la me hafi nàɖo nu bubu aɖeke |

Nya bubu aɖewo tso fli siwo ƒe gɔme mese bɔbɔe o la ŋu:

- **Gaɖoɖowo siwo womakukua gbeɖe o.** Gaɖoɖo si womakuku o la wua ne eƒe nuwuwu ƒe kɔkɔme va. Le NU7 me la, ZIP 218 ɖo aɖaŋu be gakotokuwo natsɔ nuwuwu ƒe gaɖoɖowo ƒuƒoƒe ƒe xexlẽme siwo wotsɔna le gɔmedzedze me la tso 40 yi 120, si gale miniti 50 ene ([ZIP 203](https://zips.z.cash/zip-0203)). Zallet gale gaɖoɖo si womakuku o la fiam va se ɖe esime eƒe kɔkɔme ma va yi, emegbe wòɖoa `expired_unmined`. Nuwuwu ƒe kɔkɔme 0 fia be gaɖoɖo la ƒe ɣeyiɣi mewua gbeɖe o, eya ta Zallet medea dzesi na e gbeɖe o. Ɖo nuwuwuɣi tɔxɛ na fexexe siwo womakuku o: Dɔwɔmɔ la ɖea wo dometɔ ɖeka ƒe home le akɔnta me le gaɖoɖowo ƒuƒoƒe 240 megbe eye wòɖea `payment.stuck` ɖe go be ame aɖe nadzro ekpɔ.
- **Fli siwo bu.** Zallet metsɔa gaɖoɖowo siwo womakuku o tsrɔ̃a o, eya ta ne fexexe aɖe mele ŋkɔɖoɖo ɖeka me o la, zi geɖe la, vodada aɖee nye: Fli aɖe ɖi le axawo dome esi gaɖoɖo yeyewo le vavam. Dɔwɔmɔ la lalaa esi ƒe bubume evelia hafi wòɖea fexexe la ƒe home le akɔnta me; esia hã dze na nuwo dzrodzro ƒe mɔ̃ siwo ɖea fliwo ɖa.
- **Nuwuwuɣi si wotu ɖe ɣeyiɣi dzi.** Wò ɣeyiɣibla kple ɖoɖonu la ƒe nuwo katã nue woɖoa afii be fexexe va le ɣeyiɣi me alo megbe; wometsɔa wò ɣeyiɣibla ɖeɖe ko wɔa esia gbeɖe o. Ele be kɔmpiuta si menɔ dɔ wɔm o la nagbe asisiŋutɔ si xe le ɣeyiɣi me o.

### Ga trɔna nana

Fexexe si le ɣaɣla [shielded] me la mefiaa afi si wòtso o, eya ta màte ŋu aɖo ga la atrɔ yi afi si wòtso o. Bia gaɖoƒe ƒe dzesi si nàtsɔ atrɔ ga na wo ne ga trɔtrɔ ƒe nya va, alo xɔ esi woate ŋu atsɔ na le nudzraɖoɖo ƒe ɣeyiɣi me. Gakotoku aɖewo tsɔa gaɖoƒe ƒe dzesi si woate ŋu atsɔ aɖo ŋuɖoɖo yi la dea nya kpui [memo] me, gake ɖoɖo si ame sia ame lɔ̃ ɖe edzi aɖeke mele afi ma si naa kakaɖedzi be ele eme o, eye ame si ɖo ga lae ɖoa eŋu. Ka ɖe edzi kple asisiŋutɔ la to wò ŋutɔ wò akɔnta ƒe ɖoɖo me be gaɖoƒe ƒe dzesi si woatsɔ atrɔ ga la nye esi dze hafi nàɖo ga yi afi ma.

## Ɖo nya na wò asitsadɔwɔƒe

Mèyɔ wò asitsadɔwɔƒe ƒe API tso sync la me o. Ŋlɔ nu siwo dzɔ la ɖe outbox ƒe kplɔ̃ me le gaɖoɖo ma ke si me nɔnɔme la trɔ la me, emegbe nàɖo wo ɖeɖe:

- **Ɖoɖo si dzɔna zi 1 alo wu nenema.** Ne wò dɔdasi la tsi le ɖoɖo si dzɔ dzi kple dzesi ɖoɖo na e be woɖoe la dome la, woagbugbɔ aɖo nu si dzɔ la. Ele be ame siwo xɔe la naɖe nu si dzɔ ƒe ID si wowɔ dɔ kplii xoxo la ƒe asi le eŋu.
- **Gbugbɔ te kpɔ le ɣeyiɣi siwo dzi ɖe edzi me.** Asitsadɔwɔƒe si menɔ dɔ wɔm le gaƒoƒo 1 me la mele be wòabu fexexeawo o.
- **De asi dzesi na biabia ɖesiaɖe.** Bu HMAC le ɣeyiɣi ƒe dzesi kple ŋutilã si le eme tututu la dzi, eye na ame si xɔe la nagbe ɣeyiɣi ƒe dzesi xoxoawo. Esia ɖea webhooks si woɖo le alakpa me kple esiwo wogbugbɔ ɖo la ƒe mɔ.

```js
function signWebhook(secret, timestamp, body) {
  return crypto.createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}
```

Dɔwɔmɔ la ɖea `invoice.created`, `payment.detected`, `invoice.underpaid`, `invoice.confirming`, `invoice.paid`, `invoice.expired`, `invoice.refund_due`, `invoice.payment_reversed` kple `payment.stuck` ɖe go. Wo dometɔ ɖesiaɖe tsɔa invoice la ƒe ga homewo abe nuŋɔŋlɔ siwo le zatoshi me ene.

## Kpɔ nukpɔsafuiwo kple gakotoku ƒe faɛliwo gbɔ

Nukpɔsafui [viewing key] mate ŋu aʋu ga le teƒe aɖe ayi bubu o, gake efiaa nu sia nu si va gaɖoƒe aɖe me, tso egɔme yi edzi. Kpɔ egbɔ abe asisiŋutɔwo ŋu nyatakakawo ene.

- **Zã safui si ƒe kpɔkpɔ ƒe mɔ le sue wu.** Nukpɔsafui si kpɔa ga si va (UIVK) kpɔa fexexe siwo va wò gaɖoƒe ƒe dzesiwo me. Nukpɔsafui blibo (UFVK) hã fiaa ga si nètrɔ na ɖokuiwò kple nu sia nu si nèɖoa ɖa ([ZIP 316](https://zips.z.cash/zip-0316)). Ga si va ƒe fexexewo ko hiã na nuwo deden. [Nukpɔsafuiwo](/zcash-tech/viewing-keys) ɖea nu si safui ɖesiaɖe fiaa la me.
- **Kpɔ `wallet.db` gbɔ nyuie.** Zallet dzraa nukpɔsafuiwo, gaɖoƒe ƒe dzesiwo kple gaɖoɖowo ƒe ŋutinya ɖo le eme, gake womeɣlaŋlɔ̃ wo o. Ɖo mɔɖeɖe le eƒe faɛl la ŋu, ɣlaŋlɔ̃ disk la, eye nàwɔ eƒe mɔkpɔkpɔ kple `zallet backup`, menye be nàtɔ kɔpi faɛl la esi Zallet le dɔ wɔm o. Ɣlaŋlɔ̃ mɔkpɔkpɔwo hã.
- **Mèna safuiwo nade nu bubuwo me o.** Mèɖo nukpɔsafui ɖe browser me gbeɖe o, eye nàna wo naɖi le logs, vodadawo ƒe nyakpɔmɔwo, dodokpɔ ƒe nyatakakawo kple kpekpeɖeŋu ƒe biabiawo me. Ele be nàkpɔ fexexe ƒe ŋkɔɖoɖowo gbɔ nenema ke: Gaɖoƒe ƒe dzesi si le nudzraɖoɖo ƒe ID gbɔ la gblɔa ame si xe ga home aɖe la tututu.
- **Ɖo gaɖoƒewo ƒe liƒowo kple tameɖoɖo.** Ame ɖesiaɖe si lé gaɖoƒe aɖe ƒe nukpɔsafui la kpɔa fexexe ɖesiaɖe si va gaɖoƒe ƒe dzesi ɖesiaɖe si le eme. Ne akɔntadzrɔla alo dɔwɔhamea aɖe le be wòakpɔ asitsadɔwɔƒe ɖeka ko la, na asitsadɔwɔƒe ma nana eƒe gaɖoƒe tɔxɛ. [Fexexe siwo le ɣaɣla me deden](/zcash-tech/detecting-shielded-payments) ɖea nu si ɖoɖo ɖesiaɖe xɔna la me.
- **Ɖo ɖoɖo na safui ƒe bubume.** Womate ŋu aɖe nukpɔsafui aɖe ƒe ŋusẽ le eŋu o. Ne aɖe bu la, wɔ gaɖoƒe yeye aɖe, ɖe invoice yeyewo tso eme, eye nàƒo ga si le gaɖoƒe xoxo la me ƒu. Nu sia nu si gaɖoƒe xoxo la xɔ la ganɔa eme be ame ɖesiaɖe si lé safui la nakpɔe.
- **Nya ame bubu siwo hã lé safui la.** Ame si wɔa fexexe ƒe dɔ le wò teƒe si lé wò nukpɔsafui la kpɔa wò fexexewo hã. Esiae nye nu si nètsɔ le ŋutɔ wò ɣaɣla dzesi ŋɔŋlɔ la ƒe duwɔwɔ megbe.

## Dɔwɔwɔ ƒe dzadzraɖoƒe ŋuti nu siwo wòle be nàkpɔ

- [ ] Zebra kple Zallet le tɔtrɔ siwo ŋu wokpe ɖo dzi, eye nuxɔɖeamedziwo nàna nya wò hafi Zebra ƒe kpekpeɖeŋu ƒe nudzɔdzɔ nuwuwu ƒe kɔkɔme naɖo
- [ ] RPC si wotsɔ bla ɖe localhost alo ɣaɣla ƒe kadodoƒe ŋu, eye woatsɔ mɔɖeɖe ƒe dzesiwo tso `zallet add-rpc-user`
- [ ] Gaɖoƒe ƒe dzesi [address] ɖeka si nye Orchard-ko na fexexe ƒe akɔntabubu ɖesiaɖe, eye woatsɔ eƒe index adzra ɖo, eye ɖeɖe ɖesiaɖe ƒe ID nàto vovo
- [ ] Woatsɔ ga homewo adzra ɖo abe zatoshi bliboawo ene le teƒe ɖesiaɖe, hekpe ɖe webhookwo ŋu
- [ ] Woakpɔ gaɖoɖowo ɖa to `z_listtransactions` dzi, eye woagbã `getwalletstatus` ŋu hafi
- [ ] Woatia kpeɖodziwo ƒe xexlẽme ɖe ɖeɖe ɖesiaɖe ƒe home nu. Womana nu aɖeke nadzo ne kpeɖodziwo ƒe xexlẽme nye 0 o
- [ ] Woatsɔ gaɖoɖowo ƒuƒoƒe [block] ƒe hashwo adzra ɖo eye woakpɔ wo ɖa to wò ŋutɔ wò ƒe ɣaɣla dzesi ŋɔŋlɔ [node] dzi
- [ ] Gaɖoɖo ƒe mɔ na gaɖoɖo siwo menye blibo o, siwo va zi 2, siwo va megbe, kple siwo ƒe ɣeyiɣi wu
- [ ] Woade asi webhookwo te, woagbugbɔ aɖo wo le dzodzro me, eye womana nudzɔdzɔ ɖeka ƒe ID nada wo ɖe akɔnta me zi 2 o
- [ ] Woalé gazazãsafui [spending key] ɖe adzɔƒe ƒe seva ŋu o, eye woakpɔ gakotoku [wallet] ƒe nyatakakadzraɖoƒe kple eƒe babiawo ta
- [ ] Woatsɔ ɣeyiɣi ƒe mlɔeba aɖo fexexewo [payment] siwo mewokuku haɖe o ŋu
- [ ] Nuxɔɖeamedziwo naɖe gbe ɖa na: ne nyatakakawo ƒe ɖoɖo ɖekae kpɔtɔ miniti ʋɛ aɖewo, ɣaɣla dzesi ŋɔŋlɔ la tɔ alo tsi megbe, `payment_reversed`, `payment.stuck`, kple ga siwo wòle be woatrɔ na ameawo
- [ ] Woawɔ fexexe ƒe dodokpɔ ɖeka le testnet dzi, kple fexexe sue ɖeka le Mainnet dzi, hafi woaxɔ ɖeɖe ŋutɔŋutɔwo

## Do e kpɔ

Kɔpi si kplɔe la wɔa dɔ le Node.js 24 dzi, eye ehiã dɔwɔnu bubu aɖeke o: `npm test`. Eƒe dodokpɔwo zãa ɖoɖonu [chain] si wosrɔ̃, si ate ŋu akuku gaɖoɖowo ƒuƒoƒewo eye wòatrɔ wo ƒe ɖoɖo, kple gakotoku si wosrɔ̃, si xlẽa nyatakakawo tso eme abe ale si Zallet awɔe ene. Egbugbɔa nudzɔdzɔ vovovoawo ƒe kplɔ̃ la ƒe fli ɖesiaɖe, hekpe ɖe gaɖoɖowo ƒuƒoƒewo ƒe ɖoɖo ƒe tɔtrɔ si mekpɔ ŋutɔ o kple esi meɖo to o, gakotoku si tsi megbe alo nɔ alɔ bubu dzi, nu siwo ƒe xexlẽ mekpɔ ŋutɔ o, fexexewo siwo mewokuku o, RPC ƒe fli siwo va zi 2, ɖeɖe siwo le edzi yiyi le ɣeyiɣi ɖeka me, kple webhookwo ƒe agbagbadzedze bubuwo ŋu. Be woakpɔ dodokpɔwo ŋutɔ hã ɖa la, wotu nutata ɖesiaɖe le mɔ̃ la me zi ɖekaɖeka, eye tɔtrɔ mawo ƒe ɖesiaɖe na be dodokpɔ ɖeka alo geɖe mekpɔ ŋutɔ o.

Wodo Zallet ƒe adapter kpɔ ɖe HTTP seva si le teƒea ŋu, si ɖoa ŋu kple ŋuɖoɖo ƒe nɔnɔmewo si le Zallet v0.1.0-beta.5 ƒe mɔ̃ me. Esia kpɔa nyatakakawo ƒe xexlẽ kple wo ƒe tɔtrɔ ɖa, ke menye gakotoku si le dɔ wɔm ŋutɔ o. Hafi nàdze dɔ la, wɔ dɔ kple sevasia le Zallet dzi le testnet ŋu, eye nàdɔ fexexe ŋutɔŋutɔwo ɖe eŋu: blibo ɖeka, si menye blibo o ɖeka, si va zi 2 ɖeka, kple si va megbe ɖeka.

## Axa siwo ƒo ƒome kplii

- [Ɣaɣla fexexewo ƒe dzedzesi kpɔkpɔ](/zcash-tech/detecting-shielded-payments): ale si dodokpɔ ɣaɣlaŋlɔŋlɔ ƒe ʋuʋu wɔa dɔ, nu home si nyatakakawo ƒe xexlẽ bia, kple ale si wòatia akɔnta ƒe ɖoɖo
- [Zallet](/zcash-tech/zallet) kple [Zallet ƒe nyatakaka kpui si ŋu wòate ŋu akpɔ enumake](/using-zcash/zallet-quick-reference-guide)
- [Mɔfiame le tɔtrɔ ŋu: tso zcashd yi Zebrad kple Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Nukpɔsafuiwo](/zcash-tech/viewing-keys)
- [Fexexe ƒe biabia URIwo](/using-zcash/payment-request-uris)
- [Ironwood](/zcash-tech/ironwood), [gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe](/zcash-tech/the-turnstile) kple [NU8](/zcash-tech/nu8)
- [BTCPay Server ƒe Zcash plugin](/guides/btcpayserver-zcash-plugin) kple [fexexe ƒe dɔwɔlawo](/using-zcash/payment-processors), ne mèdi be ye ŋutɔ yeatu esia o

## Nyatakaka ƒe dzɔtsoƒewo

- [ZIP 203: gaɖoɖo ƒe ɣeyiɣi nuwuwu](https://zips.z.cash/zip-0203)
- [ZIP 218: sekend 25 ƒe mɔfiame na gaɖoɖowo ƒuƒoƒewo dome ɣeyiɣi](https://zips.z.cash/zip-0218)
- [ZIP 219: ga yeye ƒe home tsɔtsɔ kpee ɖe Sapling ƒe ɖoɖonu dzi gaƒuƒoƒo ŋu ƒe tutu](https://zips.z.cash/zip-0219)
- [ZIP 315: mɔnu nyuitɔwo na gakotokuwo ƒe tutu](https://zips.z.cash/zip-0315)
- [ZIP 302: nya kpui ƒe akpa ƒe nɔnɔme si woɖo ɖe se nu](https://zips.z.cash/zip-0302)
- [ZIP 316: gaɖoƒe ƒe dzesi siwo ƒu ɖekae kple nukpɔsafui siwo ƒu ɖekae](https://zips.z.cash/zip-0316)
- [ZIP 317: gaɖoɖo ƒe adzɔ ɖoɖo ɖe ga home ƒe sɔsɔme nu ƒe mɔnu](https://zips.z.cash/zip-0317)
- [ZIP 318: tɔtrɔ tso Orchard yi Ironwood](https://zips.z.cash/zip-0318)
- [ZIP 321: fexexe ƒe biabia URIwo](https://zips.z.cash/zip-0321)
- [ZIP 326: NU6.3 ƒe ŋuɖoɖowo na gakotokuwo](https://zips.z.cash/zip-0326)
- [ZIP 2005: Ironwood ƒe gbugbɔxɔxɔ ƒe ŋutete le quantum mɔ dzi](https://zips.z.cash/zip-2005)
- [Zallet ƒe mɔ̃](https://github.com/zcash/zallet) kple [Zallet ƒe agbalẽ](https://zcash.github.io/zallet/)
- [Zebra v8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)
