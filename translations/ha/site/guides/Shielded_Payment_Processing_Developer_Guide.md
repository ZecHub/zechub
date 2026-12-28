<a href="https://github.com/zechub/zechub/edit/main/site/guides/Shielded_Payment_Processing_Developer_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sarrafa Zcash payment mai kariya ta sirri [shielded] cikin aminci: jagorar aiwatarwa ga mai habbaka manhaja [developer]

## A taƙaice

- Ku ba kowace takardar neman biyan kuɗi adireshin karɓar kuɗi [address] na Orchard kaɗai daga asusu ɗaya, sannan ku danganta biyan kuɗi [payment] da wannan adireshin. Kada ku danganta su ta hanyar saƙonnin sirri [memos].
- Ku adana adadin kuɗi a matsayin zatoshis masu ƙimar lamba cikakkiya. A kowane aiki na daidaita bayanai, ku ƙayyade matsayin takardar neman biyan kuɗi daga biyan kuɗin da aka yi mata, maimakon saita matsayin da hannu.
- Ku riƙa tambayar `z_listtransactions` na Zallet lokaci-lokaci, ba `z_listunspent` ba, kuma ku ɗauki mataki bisa abin da ya nuna ne kawai yayin da wallet [wallet] ɗin ke nuna cewa ya gama daidaita bayanai.
- Ku jira kusan tabbatarwa 30 (minti 12.5) ga oda na yau da kullum, wato tsawon jiran da wallet ke yi kafin tubalan bayanai [block] su fara fitowa da sauri. Ku kwatanta hashes na tubalan bayanan da ke ɗauke da biyan kuɗi na baya-bayan nan da bayanan node [node] ɗinku, don sauyin tsarin chain [chain] kada ya sa a ci gaba da ƙirga biyan kuɗin da ba ya kan chain.
- Ku yi tsammanin biyan kuɗi na wani ɓangare, na biyu, na jinkiri, da waɗanda suka ɓace. Biyan kuɗi mai kariya ta sirri ba ya ɗauke da adireshin karɓar kuɗin mai aikawa, don haka mayar da kuɗi yana buƙatar adireshin karɓar kuɗi daga abokin ciniki.
- Zallet ba zai iya shigo da viewing key [viewing key] na Orchard ba tukuna. [Saita asusun karɓar kuɗi](#set-up-a-receiving-account) ya bayyana abin da za ku yi a madadinsa.

Wannan jagorar ta shafi ɓangaren shago ko manhaja da ke sauya “…abokin ciniki ya aika ZEC” zuwa “…an biya wannan oda”: takardun neman biyan kuɗi, gano biyan kuɗi, tabbatarwa, sauye-sauyen tsarin chain, da matsalolin da abokan ciniki ke haifarwa a zahiri. An rubuta ta ga masu habbaka manhaja waɗanda ke tafiyar da node na [Zebra](/zcash-tech/zebra-full-node) da wallet na [Zallet](/zcash-tech/zallet) da kansu. Idan ba ku son tafiyar da ɗaya daga cikinsu, plugin na Zcash na [BTCPay Server](/guides/btcpayserver-zcash-plugin) ko ɗaya daga cikin [masu sarrafa biyan kuɗi](/using-zcash/payment-processors) zai yi muku aikin.

Kowace ƙa'ida da ke ƙasa tana tare da lambar manhaja mai aiki daga ƙaramin injin biyan kuɗi na Node.js. Ba ya buƙatar wasu ƙarin manhajoji kuma yana zuwa da jerin gwaje-gwajen da ke kwaikwayon kowane yanayi a wannan shafin: [lambar manhaja da gwaje-gwajen da ke tare da jagorar](https://github.com/pearl-max468/zec-shielded-payments-example).

[Gano biyan kuɗi masu kariya ta sirri](/zcash-tech/detecting-shielded-payments) ya bayyana yadda wallet ke gano biyan kuɗi a kan chain da ba a iya tsara bayanansa ta adireshin karɓar kuɗi, da kuɗin sarrafa bayanai da hakan ke haifarwa. Wannan shafin yana farawa daga inda wancan ya tsaya.

## Abin da kuke ginawa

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

Ƙa'idodi 3 ne suka gina wannan tsarin:

1. **Adireshin karɓar kuɗi ɗaya ga kowace takardar neman biyan kuɗi.** Biyan kuɗin da aka aika zuwa adireshin karɓar kuɗin takarda yana da alaƙa da wannan takardar. Ba a bincika saƙonnin sirri, kuma ba a danganta biyan kuɗi ta adadinsu.
2. **Ana ƙididdige matsayi, ba a saita shi kai tsaye.** Kowane aiki na daidaita bayanai yana sake ƙididdige matsayin kowace takardar neman biyan kuɗi da ke buɗe bisa biyan kuɗin da aka rubuta mata. Ko kun gudanar da aikin sau 2, ko kun sake gudanar da shi bayan matsala, za ku sami amsa ɗaya.
3. **Node ɗinku ne ke tantance abin da ke kan chain.** Wallet yana gaya muku biyan kuɗin da ya gano. Node na Zebra da kuke tafiyarwa yana gaya muku ko tubalan bayanan da suke ciki har yanzu suna cikin chain.

## Kafin ku fara

- **Sigogin manhaja.** An tantance duk abin da ke nan da Zallet v0.1.0-beta.5 (17 Disamba 2026) da Zebra v8.0.1. Zallet beta.5 yana buƙatar `zebrad` 8.0.0 ko sabuwa, ba sigogin gwaji na 8.0.0 kafin fitarwa ba, waɗanda ba sa kunna NU8 a Mainnet. Ku gina `zebrad` tare da fasalin `indexer`, ku saita `indexer_listen_addr`, sannan ku gudanar da shi a kan na'ura ɗaya da Zallet, kamar yadda littafin [Zallet](https://zcash.github.io/zallet/) ya bayyana. Bangaren karɓar bayanan chain na Zallet yana aiki a kan Linux kaɗai.
- **Zallet sigar beta ce.** Sunaye da filayen RPC suna sauyawa tsakanin sigogin manhaja. Kafin ku amince da sunan wani fili a wannan shafin, ku gudanar da `zallet rpc help` a kan manhajar da kuke amfani da ita, kamar yadda [Zallettaƙaitacciyar jagorar tunani](/using-zcash/zallet-quick-reference-guide) ta ba da shawara.
- **Ku riƙa sabunta Zebra.** Sigogin Zebra suna tsayar da kansu a wani ƙayyadadden tsayin chain don kada kowa ya ci gaba da amfani da tsofaffin ƙa'idojin yarjejeniyar nodes [consensus]. Bayanan fitowar v8.0.1 sun ce 8.0.x zai ba da gargaɗi bayan tubalin bayanai na 3,752,931, kuma zai tsaya bayan tubalin bayanai na 3,777,123, kusan 12 Janairu 2027. Sabar biyan kuɗi da ke amfani da node da ya tsaya za ta daina ganin biyan kuɗi, don haka ku saita faɗakarwa kan tsayin chain na node.
- **Ku ɓoye kowace tashar sadarwa.** JSON-RPC na Zallet da na Zebra suna amfani da HTTP na fili tare da Basic auth. Tashar mai tsara bayanai ta Zebra (`indexer_listen_addr`), wadda Zallet ke amfani da ita don karanta yanayin chain, ba ta da hanyar tantance mai amfani kwata-kwata. Ku ɗaure dukkansu da `127.0.0.1`. Zallet yana ƙin `bind` da ba na loopback ba sai kun saita `allow_insecure_remote_bind`. Ku ƙirƙiri bayanan shiga na Zallet da `zallet add-rpc-user <name>`.
- **Ku kunna JSON-RPC na Zebra.** A kashe yake har sai kun saita `listen_addr`; ƙimar da aka ba da shawara ita ce `127.0.0.1:8232` a Mainnet. Bisa tsohon saitinsa, Zebra yana rubuta fayil ɗin cookie don tantance mai amfani, ko kuma za ku iya saita `rpc_user` da `rpc_password`. Zallet yana amfani da shi don mempool da aika mu'amalar kuɗi [transaction], yayin da sabis ɗinku ke amfani da shi don hashes na tubalan bayanai.

## Saita asusun karɓar kuɗi

Sabar biyan kuɗi tana buƙatar ganin biyan kuɗi masu shigowa da bayar da adireshoshin karɓar kuɗi. Bai kamata ta iya kashe kuɗi ba. Yadda za ku cim ma hakan ya dogara da wata damar da Zallet bai da ita a yanzu.

**Zallet ba zai iya shigo da viewing key na Orchard ba tukuna.** A v0.1.0-beta.5, `z_importviewingkey` yana karɓar extended full viewing keys (`zxviews…`) na Sapling kaɗai. Unified full viewing key ko incoming viewing key yana kasa aiki da saƙon “…Invalid viewing key”. Asusun kallo na Sapling kaɗai ba zai iya ganin biyan kuɗin Orchard ko na Ironwood ba. Tun daga NU8, ba a iya ƙara sabuwar ƙimar kuɗi cikin pool [pool] na Sapling, don haka abokan ciniki da har yanzu suke da kuɗin Sapling kaɗai za su iya biya zuwa adireshin karɓar kuɗi na Sapling. Asusun Sapling kaɗai ba zai ga kusan dukkan biyan kuɗi ba. Shafin [Zallet](/zcash-tech/zallet) ya ce ana iya shigo da unified viewing keys, amma lambar manhajar beta.5 ba ta goyi bayan hakan.

Hakan ya bar hanyoyin saitawa 2 da suke aiki.

### Zaɓi na 1: Zallet da aka kulle, mai asusun karɓar kuɗi na kansa

Zallet koyaushe yana rufe kalmomin mnemonic da maballan kashe kuɗi [spending keys] da rufaffen bayanai [encryption] ta hanyar shaidar [`age`](https://age-encryption.org), kuma ana iya kare wannan shaidar da passphrase. Zallet wanda ba a taɓa buɗe shaidarsa ba har yanzu yana farawa, yana bincikar tubalan bayanai da mempool, kuma yana amsa duk kiran da wannan jagora ke amfani da su: `z_getaddressforaccount`, `z_listtransactions`, `z_listunifiedreceivers` da `getwalletstatus`. Binciken yana buƙatar viewing keys kaɗai, waɗanda Zallet ke adanawa ba tare da rufaffen bayanai ba a `wallet.db`. Duk kiran da zai kashe kuɗi, kamar `z_sendmany` ko `z_sendfromaccount`, yana kasa aiki da kuskure -13, “…Wallet is locked”.

Ku yi saitin kafin sabar ta fara karɓar kowane buƙata:

1. Yayin da Zallet yake a tsaye, ku ƙirƙiri shaida mai kariyar passphrase da mnemonic. Ku zaɓi dogon passphrase kuma kada ku adana shi a sabar.

   ```bash
   zallet generate-encryption-identity -p
   zallet init-wallet-encryption
   zallet generate-mnemonic
   ```

2. Ku yi kwafin ajiya na mnemonic. Zallet ba ya taɓa nuna shi, don haka ku fitar da shi, ku warware rufaffen bayanan fayil ɗin da kayan aikin software [tools] na `age`, ku rubuta kalmomin a wajen intanet, kuma kada ku ajiye kwafin da aka warware rufaffen bayanansa. Sannan ku tabbatar da kwafin ajiyar, har yanzu Zallet yana a tsaye. Kafin ku yi hakan, `z_getnewaccount` da `z_getaddressforaccount` duka za su ƙi aiki da kuskure -18.

   ```bash
   zallet export-mnemonic --armor --seedfp <seed fingerprint> > mnemonic.age
   age -d -i ~/.zallet/encryption-identity.txt mnemonic.age
   zallet confirm-backup
   ```

3. Ku kunna Zallet ku bar shi ya daidaita bayanai. Ku buɗe shi na minti 1, ku ƙirƙiri asusun karɓar biyan kuɗin abokan ciniki kawai, sannan ku sake kulle shi. `@-` yana sa `zallet rpc` ya nemi passphrase ba tare da nuna abin da kuke rubutawa ba, wanda ke hana shigar da shi cikin tarihin umarnin shell ɗinku.

   ```bash
   zallet rpc walletpassphrase @- 60
   zallet rpc z_getnewaccount '"shop-payments"'
   zallet rpc walletlock
   ```

Daga nan, kada ku sake buɗe wannan wallet a sabar biyan kuɗi. Bayan sake kunnawa zai dawo a kulle, domin Zallet ba ya tambayar passphrase lokacin farawa.

Don motsa kuɗin, ku sa hannu a wani wuri:

- Ku maido da mnemonic a wallet da ke wata na'ura, sannan ku tura duk kuɗin zuwa ma'ajiyar kuɗi ta offline, ko
- Ku shirya mu'amalar kuɗin a sabar da `pczt_create` da `pczt_prove`, waɗanda ba sa buƙatar maballai. Ku sa mata hannu da `pczt_sign` a wallet da ke riƙe da seed. Ku gudanar da `pczt_extract` a sabar, don wallet ɗinta ya rubuta kashe kuɗin, sannan ku watsa mu'amalar kuɗin da `sendrawtransaction` na Zebra.

Ku riƙa tura kuɗin akai-akai don kaɗan ne kawai ya rage a asusun karɓar kuɗi. Tura kuɗin ba ya goge wani abin da kuke dogara da shi: `z_listtransactions` har yanzu yana lissafa biyan kuɗin da aka kashe.

Ku san abin da wanda ya sace sabar zai iya gani da wannan tsarin:

- Duk biyan kuɗin da asusun ya karɓa da waɗanda zai karɓa nan gaba, domin viewing keys da tarihi suna cikin `wallet.db` ba tare da rufaffen bayanai ba.
- Mnemonic da aka rufe da rufaffen bayanai. Kuɗin zai kasance cikin tsaro ne kawai muddin passphrase ɗin yana cikin tsaro.

### Zaɓi na 2: Manhajar bincike da ke karɓar unified viewing key

Idan ba za a iya barin wani bayanin kashe kuɗi a sabar ba, ko da an rufe shi da rufaffen bayanai, ku yi amfani da manhajar bincike da ke karɓar unified viewing key. Plugin na Zcash na [BTCPay Server](/guides/btcpayserver-zcash-plugin) yana yin hakan da bangaren sarrafa bayanai na Zkool da UFVK. Injin da ke wannan jagora yana buƙatar kiran wallet 3 kawai, `addressForIndex`, `status` da `listReceived`, don haka za ku iya maye gurbin adapter na Zallet da wata manhajar bincike, ku bar sauran abubuwan yadda suke. Da zarar Zallet ya iya shigo da unified viewing keys, asusun da aka ƙirƙira daga incoming viewing key zai zama hanya mafi sauƙi.

Duk abin da ke yi muku binciken dole ne ya fahimci Ironwood. Kimomin kuɗi na sirri [notes] na Ironwood suna amfani da wani byte na farkon rubutun da ba a rufe ba, daban da na kimomin kuɗi na sirri na Orchard ([ZIP 2005](https://zips.z.cash/zip-2005)), don haka dole ne manhajar binciken ta san Ironwood domin karanta su. Ku tabbatar da wannan kafin ku dogara da manhajar bincike. [Viewing keys](/zcash-tech/viewing-keys) ya nuna cewa Zkool ya ƙara goyon bayan Ironwood a sigar 6.24.0. Maballin kansa yana aiki: viewing key da aka ƙirƙira kafin NU6.3 har yanzu yana gano biyan kuɗin Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).

## Ƙirƙiri takardar neman biyan kuɗi

### Ƙayyade adadin kuɗi a zatoshis

Ku sauya farashin zuwa ZEC sau 1, lokacin da aka ƙirƙiri takardar neman biyan kuɗin, sannan ku adana shi a matsayin adadin zatoshis mai ƙimar lamba cikakkiya (1 ZEC = zatoshis 100,000,000). Kada ku taɓa tara ko kwatanta ZEC a matsayin lambobin floating-point: a JavaScript `0.1 + 0.2 !== 0.3`.

Ku ba takardar neman biyan kuɗin ɗan gajeren lokacin aiki, minti 15 bisa tsohon saiti, don farashin canjin kuɗin da kuka ambata kada ya sauya sosai. Wallet da ke biyan buƙatar ZIP 321 yana ƙara kuɗin sarrafa mu'amalar [fee] na hanyar sadarwa a kai, don haka cikakken adadin zai iso. Dandali na cinikin kuɗaɗen dijital [exchange] da ke cire kuɗin sarrafa fitar da kuɗi daga adadin da za a aika zai biya ƙasa da abin da ake buƙata, kuma takardar neman biyan kuɗin za ta nuna `underpaid`.

```js
function zecToZats(input) {
  const m = /^(\d+)(?:\.(\d{1,8}))?$/.exec(String(input).trim());
  if (!m) throw new Error(`invalid ZEC amount: ${input}`);
  return BigInt(m[1]) * 100_000_000n + BigInt((m[2] || "").padEnd(8, "0"));
}
```

### Bayar da sabon adireshin karɓar kuɗi

Asusu ɗaya zai iya samar da adireshoshin karɓar kuɗi daban-daban kusan ba iyaka. Ba tare da viewing key ba, babu wanda zai iya gane cewa dukansu na wallet ɗaya ne, kuma bincikar dukansu yana buƙatar aiki daidai da bincikar guda 1. Ku yi amfani da gurbin lambar takardar neman biyan kuɗi, wato diversifier index, don samar da sabon adireshin karɓar kuɗi ga kowace takarda:

```bash
zallet rpc z_getaddressforaccount '"<account_uuid>"' '["orchard"]' 1042
```

Ku nemi `["orchard"]` kawai:

- **Biyan kuɗin Ironwood yana isa ga wuraren karɓa na Orchard.** Babu wani nau'in wurin karɓa na Ironwood daban. Wurin karɓa yana ƙarƙashin ƙa'idar Orchard ne, ba wani pool ba, kuma tun daga NU6.3, dole ne wallet mai aikawa ya aika zuwa pool na Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).
- **An rufe Sapling ga sabbin kuɗi.** Tun lokacin da aka kunna [NU8](/zcash-tech/nu8) a Disamba 2026, pool na Sapling ba ya karɓar sabuwar ƙimar kuɗi, kuma bai kamata wallet su ƙirƙiri unified addresses masu wurin karɓa na Sapling ba ([ZIP 219](https://zips.z.cash/zip-0219)).
- **Wurin karɓa na bayyane ga jama'a [transparent] zai sa biyan kuɗin ya zama na jama'a.** Barin `receiver_types` babu komai ma yana ƙara irin wannan wurin karɓa, kuma hakan yana sa Zallet ya shiga iyakar adireshoshin bayyane ga jama'a da ba a yi amfani da su ba, wanda daga ƙarshe zai hana samar da sababbin adireshoshin.

Neman index ɗaya sau 2 da nau'ikan wuraren karɓa iri ɗaya yana dawo da adireshin karɓar kuɗi ɗaya. Hakan yana sa a iya maimaita kiran cikin aminci. Ku adana index tare da takardar neman biyan kuɗin, kuma kada ku taɓa ba takardu 2 index ɗaya.

Kada ku danganta biyan kuɗi ta daidai rubutun adireshin da kuka nuna. `z_listtransactions` yana bayar da adireshin da wallet ya adana ga kowace kimar kuɗi ta sirri, kuma babu tabbacin cewa rubutun zai zama ɗaya. A maimakon haka, ku danganta su ta ƙimar `orchard` da `z_listunifiedreceivers` ya dawo da ita ga adireshin, wato unified address mai ɗauke da wannan wurin karɓa ɗaya kawai:

```js
async addressForIndex(index) {
  const res = await this.rpc.call("z_getaddressforaccount", [this.accountUuid, ["orchard"], index]);
  const { orchard } = await this.rpc.call("z_listunifiedreceivers", [res.address]);
  return { address: res.address, receiver: orchard }; // show `address`, match on `receiver`
}
```

Danna maɓallin “…Biya” sau 2 bai kamata ya ƙirƙiri takardun neman biyan kuɗi 2 ba. Ku sa ID na oda ya zama na musamman a ma'ajiyar bayanai, kuma ku dawo da takardar neman biyan kuɗin da ke akwai idan an riga an ƙirƙire ta.

### Saita lokacin ƙarewa ta lokaci da ta tubalan bayanai

Ku rubuta ƙimomin lokacin ƙarewa 2:

- `expires_at`: lokaci bisa agogo, don shafin kammala sayayya.
- `expiry_height`: tsayin chain na yanzu tare da ƙarin adadin da aka samu ta raba tsawon lokacin aiki da daƙiƙa 25. Hakan yana ba da wa'adin ƙarewa bisa chain idan bangaren sarrafa bayanan sabarku baya aiki lokacin da abokin ciniki ya biya.

Ana ƙirga biyan kuɗi ga takardar neman biyan kuɗin idan kun gan shi kafin `expires_at`, ko idan an saka shi a tubalin bayanai a tsayin chain na `expiry_height` ko ƙasa da haka. Sashen [yanayi na musamman](#edge-cases) ya nuna dalilin da ya sa ake buƙatar duka biyun.

### Nuna buƙatar biyan kuɗi

Ku sanya adireshin karɓar kuɗi da adadin kuɗin cikin URI na [ZIP 321](https://zips.z.cash/zip-0321), sannan ku nuna shi a matsayin QR code da hanyar haɗi, don wallet na abokin ciniki ya cika komai, shi kuma ya tabbatar kawai. [URI na buƙatar biyan kuɗi](/using-zcash/payment-request-uris) ya bayyana tsarin ga masu amfani.

```text
zcash:u1…?amount=0.25&message=Order%2042
```

Ku rubuta adadin a matsayin ZEC na decimal kai tsaye, da lambobi ba su wuce 8 bayan alamar decimal ba. Idan kun ƙara saƙon sirri, ya zama base64url ba tare da padding ba, kuma kada ya wuce bytes 512. Saƙon sirri a adireshin karɓar kuɗi na bayyane ga jama'a yana sa duk URI ɗin ya zama marar inganci. Lambar manhajar da ke tare da jagorar tana gina URI ta wannan hanyar, kuma tana kwatanta su da misalan da ke cikin ZIP 321 kansa.

Ba ku buƙatar saƙon sirri. Adireshin karɓar kuɗin ya riga ya bayyana takardar neman biyan kuɗin, kuma wallet na abokin ciniki ne ke sarrafa saƙon sirrin, don haka ba za a iya amincewa da shi ba. Idan kuna son ƙara shi don bayanan abokin ciniki na kansa, ku taƙaita shi ga lambar tunatarwa ta oda, kuma kada ku taɓa saka bayanan sirri na mutum a ciki.

## Gano biyan kudi [payment]

### Yi bincike akai-akai a ɗan gajeren lokaci

Zallet yana da saitin `external.notify`, wanda ya yi daidai da `walletnotify`, amma ba a aiwatar da shi ba tukuna: Zallet yana rubuta gargaɗi cewa ba a amfani da wannan zaɓin. Babu kuma API na biyan rajistar sabbin bayanai, don haka ku riƙa yin bincike akai-akai. Zallet da kansa yana duba mempool na node [node] kowane daƙiƙa, don haka bincike kowane daƙiƙa 5 zuwa 10 ya isa. Ku tabbatar bincike 2 ba sa gudana a lokaci guda cikin tsari ɗaya.

### Karanta `z_listtransactions`, ba `z_listunspent` ba

`z_listunspent` yana kama da zaɓin da ya fi bayyana, amma a beta.5 ba shi ne daidai don gano biyan kudi ba:

- Ba ya taɓa lissafa biyan kudi da ke mempool, ko da an saita `minconf` zuwa 0.
- Yana ɓoye Kimomin kudi na sirri [note] masu zatoshi 1,000 ko ƙasa da haka, wato iyakar kudin sarrafa mu'amalar [fee] ta ZIP 317 tun da ZIP 2009 ya rage ta daga 5,000.
- Biyan kudi yana ɓacewa daga gare shi da zarar kun ƙirƙiri mu'amalar kudi [transaction] da ke kashe shi, don haka tattara kuɗaɗenku yana goge tarihin biyan kuɗinku.
- Tacewar `addresses` ba ta dace da komai da zarar kun ba ta adireshin karbar kudi [address] fiye da 1.

`z_listtransactions` (wanda aka yi wa alamar gwaji a cikin lambar tushe) yana lissafa mu'amalolin kudi da aka haɗa cikin tubalin bayanai [block] da waɗanda ba a haɗa ba, tare da adireshin kowane abin da aka fitar da darajarsa a zatoshi. Kada ku saka `end_height`, domin Zallet yana haɗa mu'amalolin kudi da ba a saka cikin tubalin bayanai ba ne kawai idan an bar shi a waje. Sannan ku bar kawai abubuwan da aka fitar waɗanda biyan kuɗin abokan ciniki ne na gaske:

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

Binciken `from_account` da `is_change` kuma suna hana ayyukan gyaran cikin gida shiga lissafin ku. Idan asusu har yanzu yana riƙe da kuɗaɗen Orchard tun kafin NU6.3, matsar da su ta hanyar [tsarin daidaita kudin shiga da fita](/zcash-tech/the-turnstile) [turnstile] na iya haifar da mu'amalolin kudi da ke kama da biyan da abokin ciniki ya yi daga kuɗaɗen Orchard ([ZIP 318](https://zips.z.cash/zip-0318)). Bambancin shi ne inda kuɗin ke zuwa: Abubuwan da ake fitarwa yayin matsar da kuɗi suna zuwa ga adireshoshin karɓar sauran kuɗinku na ciki, waɗanda ba ku taɓa ba wa kowa ba. Don haka ku rarraba biyan kudi bisa adireshin karɓar da ya karɓe su, ba bisa yadda mu'amalar kudi take kama ba. Asusun karɓa da aka ƙirƙira bayan NU6.3 ba ya taɓa riƙe kuɗaɗen Orchard, don haka ba ya taɓa ganin irin waɗannan.

Ku adana kowane biyan kudi a ƙarƙashin maɓallin `(txid, pool, output_index)`. Wannan maɓallin ne ke sa daidaita bayanai ya ba da sakamako iri ɗaya idan an maimaita shi: Sake dubawa, maimaitattun layuka da sake gudanar da daidaita bayanai ba za su taɓa sa a ƙirga abu ɗaya da aka fitar sau 2 ba. Mu'amalar kudi 1 da ta biya rasiti ɗaya ta abubuwa 2 da aka fitar tana zama layuka 2, kuma dukansu ana ƙirgawa.

### Ku daidaita bayanai ne kawai da wallet [wallet] da ya gama daidaita bayanansa

Yayin da Zallet ke ƙoƙarin kaiwa ga sabbin bayanai, ko ke murmurewa daga sake tsara chain, yana riƙe da makullin daidaita bayanai. `getwalletstatus` yana nuna hakan:

```json
{
  "node_tip":   { "blockhash": "…", "height": 3700120 },
  "wallet_tip": { "blockhash": "…", "height": 3700120 },
  "fully_synced_height": 3700120,
  "locked": false
}
```

`locked` a nan yana nufin “ba a gama daidaita bayanai ba”, ba rufaffen bayanai [encryption] na wallet ba. Ku tsallake duk aikin daidaita bayanan idan:

- `locked` gaskiya ne, ko `wallet_tip` ko `fully_synced_height` ya ɓace.
- `fully_synced_height` yana baya da node ɗinku da tubalan bayanai fiye da 2 ko 3.
- Node ɗinku ba shi da `wallet_tip.blockhash` a wannan tsayin, ma’ana wallet yana kan reshen chain [chain] da node ya watsar.

Kada ku taɓa saita rasiti ya ƙare a aikin daidaita bayanai da kuka tsallake. Wataƙila biyan kudi da ba ku duba ba tukuna yana cikin tubalin bayanai da wallet bai kai ba.

## Zaɓi adadin tabbatarwa [confirmation]

[ZIP 218](https://zips.z.cash/zip-0218) ya rage tazarar tubalan bayanai zuwa daƙiƙa 25 lokacin da NU7 ya fara aiki a Nuwamba 2026. Saurin samar da tubalan bayanai yana nufin ƙarin tubalan bayanai za su zama marasa amfani. ZIP 218 ya ƙiyasta yiwuwar hakan a ka’ida da kusan 3.3%, idan aka kwatanta da 0.4% da aka gani kafin NU7, kuma gwaji a kan devnet mai node 99 ya auna 4.9%. Don haka, yiwuwar soke biyan kudi mai tabbatarwa 1 yanzu ta fi da.

Babu adadin tabbatarwa na hukuma ga ’yan kasuwa. Shawarar da ta fi kusa ita ce:

- [ZIP 315](https://zips.z.cash/zip-0315) ya ba da shawarar tabbatarwa 10 kafin wallet ya ɗauki kuɗin da aka karɓa daga wani a matsayin kuɗin da za a iya kashewa. An bayar da wannan adadi kafin tubalan bayanai na daƙiƙa 25, lokacin da tubalan bayanai 10 ke ɗaukar minti 12.5.
- ZIP 218 ya bayyana yadda za a daidaita shi. A tsarin ƙididdiga da suka dogara da ƙarfin lissafin hash, samun irin wannan kariya daga juyawar mu'amala yanzu yana ɗaukar ɗan fiye da kashi 1 cikin 3 na lokacin da ake ɗauka a da. A tsarin ƙididdiga na tattalin arziki, yana ɗaukar kusan lokaci iri ɗaya. Jira minti 12.5 kamar da yana nufin kusan tubalan bayanai 30.
- [ZIP 203](https://zips.z.cash/zip-0203): “Bai kamata muhallin amfani da sabis su taɓa dogara da mu'amalolin kudi masu tabbatarwa 0 a cikin Zcash ba.”

| Tabbatarwa | Lokaci idan kowane tubalin bayanai yana ɗaukar daƙiƙa 25 | Amfani mai dacewa |
|:--|:--|:--|
| 0 (an gani, ba a saka cikin tubalin bayanai ba) | Daƙiƙu | Nuna “an karɓi biyan kudi, ana jiran tabbatarwa”. Kada ku taɓa aika kaya a kan wannan |
| 10 | Kusan minti 4 | Ƙananan kuɗaɗe, inda juyawar mu'amala da ba kasafai take faruwa ba asara ce da za a iya ɗauka |
| 30 | Minti 12.5 | Umarni na yau da kullum: Lokacin jira iri ɗaya da na tubalan bayanai 10 kafin NU7 |
| 60 ko fiye | Minti 25 ko fiye | Isar da kaya masu daraja sosai ko waɗanda ba za a iya karɓo su ba |

Shafin [NU7](/zcash-tech/nu7) yana jaddada abu ɗaya: Ku zaɓi adadin bisa lokacin da matakin tsaron da kuke buƙata, ba bisa al’ada ba. Duk adadin da kuka zaɓa, ku ƙirga tabbatarwa har zuwa `fully_synced_height`, ba zuwa sabon tubalin bayanai na node ɗinku ba, don kada ku taɓa amincewa da tubalan bayanai da wallet bai duba ba.

## Magance sake tsara chain

Sake tsara chain yana maye gurbin tubalan bayanai na baya-bayan nan da wasu dabam. Biyan kudi da ke cikin tubalin bayanai da aka maye gurbinsa ko dai ya sake bayyana a sabon tubalin bayanai, abin da aka saba gani, ko kuma ya ɓace saboda wata mu'amalar kudi mai karo da shi ta yi nasara, abin da ba kasafai yake faruwa ba.

Zallet yana kula da ɓangaren wallet. A duk lokacin da sabon tubalin bayanai na ƙarshe ya canza, yana nemo wurin da chain ya rabu, ya koma baya sannan ya sake dubawa. Ana yi wa mu'amalolin kudi da ke sama da wurin komawa baya alamar ba a saka su cikin tubalin bayanai ba maimakon a goge su, kuma suna ci gaba da bayyana a `mined_height: null` har sai an sake saka su cikin tubalin bayanai ko sun ƙare.

Zurfin da sake tsara chain zai iya kaiwa yana da muhimmanci wajen sanin tsawon lokacin da za ku ci gaba da sa ido. Zebra yana riƙe da har tubalan bayanai 1,000 da zai iya juyarwa, kusan sa’o’i 7, bisa dokar node na gida. Idan aiki ya yi yawa, zai iya riƙe da tubalan bayanai 100 kawai. ZIP 218 ya ce ya kamata aiwatarwa su goyi bayan juyar da aƙalla tubalan bayanai 600. Babu wani abu a Mainnet da ke tabbatar da cewa ba za a sake juyar da mu'amala ba tukuna: Crosslink yana aiki ne kawai a Shielded Labs na Feature Net.

Ya kamata sabis ɗinku ya ci gaba da dubawa da kansa, domin yana adana abin da wallet ya gaya masa. Injin yana adana hash na tubalin bayanai na kowane biyan kudi da aka saka cikin tubalin bayanai, sannan yana yin bincike 2 masu sauƙi a kowane daidaita bayanai:

1. Shin tubalin bayanai na ƙarshe daga daidaita bayanan da ya gabata har yanzu yana kan chain a tsayin nan ɗaya? Idan haka ne, babu abin da ya canza a ƙarƙashinsa, kuma babu biyan kudi da aka adana da sake tsara chain ya cire. Wannan yana buƙatar kiran RPC 1.
2. Idan ba haka ba, ku kwatanta hash na tubalin bayanai da aka adana na kowane biyan kudi na baya-bayan nan da hash ɗin node ɗinku a wannan tsayin. Duk biyan kudi da tubalin bayanansa ya ɓace yana komawa matsayin ba a saka shi cikin tubalin bayanai ba, kuma ana sake fara ƙirga tabbatarwarsa.

```js
// Simplified from src/engine.js
const ancestryIntact = lastTipHash && (await chain.getBlockHash(lastTipHeight)) === lastTipHash;
if (!ancestryIntact) {
  for (const b of minedPaymentBlocksWithin(reorgWindow)) {
    if ((await chain.getBlockHash(b.mined_height)) !== b.block_hash) orphaned.push(b);
  }
}
```

`z_listtransactions` ba ya bayar da hash na tubalan bayanai, don haka ku ɗauko su daga Zebra ta amfani da `getblockhash <height>`.

Idan sake tsara chain ya cire biyan kudi daga rasitin da kuka riga kuka sa wa alamar an biya, ku aika da faɗakarwa maimakon ku canza matsayinsa ba tare da sanarwa ba. Idan akwai tabbatarwa 30, bai kamata wannan ya faru ba kusan kwata-kwata, amma idan an riga an aika kaya, akwai buƙatar wani mutum ya sani.

## Lamuran Edge

| Abin da ya faru | Abin da injin yake yi | Abin da za ku yi |
|:--|:--|:--|
| Abokin ciniki ya biya adadin da ya dace | `confirming`, sannan `paid` bayan an samu adadin tabbatarwa da ake buƙata | Ku aika kaya |
| Abokin ciniki ya biya wani ɓangare na adadin | `underpaid`, yana jiran sauran har rasitin ya ƙare | Ku nuna ragowar kuɗin sannan ku ci gaba da amfani da adireshin karbar kudi ɗin nan |
| An biya wani ɓangare, sannan rasitin ya ƙare | `expired`, tare da adadin da aka biya a matsayin `refund_due` | Ku mayar da kuɗin, ko ku nemi su biya sabon rasiti |
| Abokin ciniki ya biya sau 2, ko ya biya fiye da kima | `paid`, tare da ƙarin a matsayin `refund_due` | Ku mayar da bambancin kuɗin |
| Biyan kudi ya zo bayan rasitin ya ƙare | Ba a ƙirga shi ba. An adana shi a matsayin `refund_due` | Ku mayar da kuɗin, ko ku amince da shi da kanku |
| An ga biyan kudi kafin rasitin ya ƙare amma an saka shi cikin tubalin bayanai daga baya | Ana ƙirga shi: An gan shi a kan lokaci | Ba komai |
| Sabar bayananku ba ta aiki lokacin da suka biya | Ana ƙirga shi idan an saka shi cikin tubalin bayanai kafin `expiry_height` | Ba komai |
| Ba a taɓa saka mu'amalar kudi cikin tubalin bayanai ba (ta ƙare, ko wata mai karo da ita ta yi nasara) | Ana daina ƙirga ta idan Zallet ya nuna `expired_unmined`, ko bayan tubalan bayanai 240 ba tare da an saka ta cikin tubalin bayanai ba, tare da aukuwar `payment.stuck` | Ku bincika lamarin. Idan an saka ta cikin tubalin bayanai daga baya, ana sake ƙirga ta |
| Abubuwa da yawa da aka fitar zuwa rasiti 1 a mu'amalar kudi 1 | Ana haɗa adadinsu | Ba komai |
| Sauran kuɗi ko abubuwan da aka fitar yayin matsar da kuɗi ta tsarin daidaita kudin shiga da fita | Ana watsi da su | Ba komai |
| Sake tsara chain ya soke biyan kudi da aka kammala | Komawa `confirming` ko `awaiting_payment`, tare da aukuwar `payment_reversed` | Ku bincika kafin ku aika wani abu |

Ga ƙarin bayani kan layukan da ba su fito fili ba:

- **Mu'amalolin kudi da ba a taɓa saka su cikin tubalin bayanai ba.** Mu'amalar kudi da ba a saka cikin tubalin bayanai ba tana ƙarewa a tsayin da aka sa ta ƙare. Tare da NU7, ZIP 218 ya ba da shawarar wallet su ƙara tsohuwar tazarar ƙarewa daga tubalan bayanai 40 zuwa 120, wanda har yanzu kusan minti 50 ne ([ZIP 203](https://zips.z.cash/zip-0203)). Zallet yana ci gaba da lissafa mu'amalar kudi da ba a saka cikin tubalin bayanai ba har sai an wuce wannan tsayin, sannan ya saita `expired_unmined`. Tsayin ƙarewa na 0 yana nufin mu'amalar kudi ba ta taɓa ƙarewa, don haka Zallet ba ya taɓa yi mata alama. Ku sa wa biyan kudi da ba a saka cikin tubalin bayanai ba wa’adin ku na kansa: Injin yana daina ƙirga shi bayan tubalan bayanai 240 sannan ya fitar da `payment.stuck` domin wani mutum ya duba.
- **Layukan da suka ɓace.** Zallet ba ya goge mu'amalolin kudi da ba a saka cikin tubalan bayanai ba, don haka idan biyan kudi ya ɓace daga jerin bayani sau 1, matsalar wucin gadi ce, yawanci layin da ya matsa tsakanin shafuka yayin da sabbin mu'amalolin kudi suka shigo. Injin yana jiran ya sake ɓacewa karo na 2 kafin ya daina ƙirga biyan kudi, wanda kuma ya dace da na’urorin binciken da ke cire layuka.
- **Wa’adin da ya dogara da lokaci.** Ana tantance makara da zuwa da wuri ta amfani da agogonku tare da chain, ba da agogonku kaɗai ba. Kada sabar da ba ta aiki ta ƙi karɓar biyan abokin ciniki da ya biya a kan lokaci.

### Mayar da kuɗi

Biyan kudi mai kariya ta sirri [shielded] ba ya bayyana inda ya fito, don haka ba za ku iya mayar da kuɗin zuwa tushensa ba. Ku nemi adireshin karbar kudi na mayar da kuɗi idan buƙatar mayar da kuɗi ta taso, ko ku karɓi adireshin da ba dole ba a lokacin kammala sayayya. Wasu wallet suna saka adireshin amsa a sakon sirri [memo], amma babu wata ƙa’ida da ke tabbatar da hakan, kuma mai aikawa ne ke sarrafa shi. Ku tabbatar da adireshin karbar kudi na mayar da kuɗi tare da abokin ciniki ta tsarin asusunku kafin ku aika masa kuɗi.

## Sanar da shagonku

Kada ku kira API na shagonku daga cikin aikin daidaita bayanai. Ku rubuta abubuwan da suka faru a teburin saƙonnin fita cikin mu'amalar kudi ɗaya da canjin matsayi, sannan ku isar da su daban:

- **Isarwa aƙalla sau 1.** Idan tsarin aikinku ya tsaya tsakanin nasarar aikawa da yi wa abin da ya faru alamar an isar da shi, za a sake aika shi. Masu karɓa dole su yi watsi da ID na abin da ya faru da suka riga suka sarrafa.
- **Sake gwadawa tare da ƙara tazarar jira.** Bai kamata shagon da bai yi aiki na sa’a 1 ba ya rasa biyan kudi ba.
- **Sa hannu kan kowace buƙata.** Ku lissafa HMAC bisa alamar lokaci da ainihin abin da ke jikin buƙatar, sannan ku sa mai karɓa ya ƙi tsofaffin alamomin lokaci. Wannan yana hana ƙirƙirarrun webhooks da waɗanda aka sake aikawa.

```js
function signWebhook(secret, timestamp, body) {
  return crypto.createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}
```

Injin yana fitar da `invoice.created`, `payment.detected`, `invoice.underpaid`, `invoice.confirming`, `invoice.paid`, `invoice.expired`, `invoice.refund_due`, `invoice.payment_reversed` da `payment.stuck`. Kowannensu yana ɗauke da adadin kuɗin rasitin a matsayin rubutattun zatoshi.

## Kula da viewing key [viewing key] da fayilolin wallet

Viewing key ba zai iya matsar da kuɗi ba, amma yana nuna duk abin da ya shiga asusu har abada. Ku kula da shi kamar bayanan abokin ciniki.

- **Yi amfani da maɓallin da ikonsa ya fi ƙanƙanta.** Incoming viewing key (UIVK) yana ganin biyan kudi da ke shigowa adireshoshinku. Full Viewing Key (UFVK) yana kuma nuna sauran kuɗinku da duk abin da kuka aika ([ZIP 316](https://zips.z.cash/zip-0316)). Gano biyan kudi yana buƙatar masu shigowa kawai. [Viewing keys](/zcash-tech/viewing-keys) yana bayanin abin da kowane maɓalli ke bayyana.
- **Kare `wallet.db`.** Zallet yana adana viewing key, adireshoshi da tarihin mu'amalolin kudi a cikinsa ba tare da ɓoye su ba. Ku taƙaita izinin samun damar fayil ɗin, ku ɓoye bayanan diski, sannan ku yi masa kwafin ajiya ta amfani da `zallet backup` maimakon kwafe fayil ɗin yayin da Zallet ke aiki. Ku ɓoye bayanan kwafin ajiyar ma.
- **Kada ku saka maɓallan a wani wuri dabam.** Kada ku taɓa aika viewing key zuwa burauza, kuma kada ku bar shi ya shiga bayanan log, masu bin diddigin kurakurai, bayanan nazari ko tikitin taimako. Bayanan biyan kudi ma suna buƙatar irin wannan kulawa: Adireshi kusa da ID na umarni yana nuna ainihin wanda ya biya da abin da ya biya.
- **Ku tsara iyakokin asusu da gangan.** Duk wanda ke riƙe da viewing key na asusu yana ganin kowane biyan kudi zuwa kowane adireshi a cikinsa. Idan mai duba lissafi ko abokin haɗin gwiwa ya kamata ya ga shago 1 kawai, ku ba wannan shagon asusunsa na kansa. [Gano biyan kudi masu kariya ta sirri](/zcash-tech/detecting-shielded-payments) yana bayyana abin da kowace irin tsari ke buƙata.
- **Ku shirya don ɓullar sirri.** Ba za a iya soke viewing key ba. Idan ya fallasa, ku ƙirƙiri sabon asusu, ku fitar da sababbin rasitoci daga gare shi sannan ku tattara kuɗin tsohon asusun. Duk abin da tsohon asusun ya karɓa zai ci gaba da bayyana ga duk wanda ke riƙe da maɓallin.
- **Ku san waɗansu da ke riƙe da shi.** Mai sarrafa biyan kudi na waje da ke riƙe da viewing key ɗinku shi ma yana ganin biyan kuɗinku. Wannan shi ne abin da ake rasa idan ba ku gudanar da node ɗinku da kanku ba.

## Jerin abubuwan dubawa kafin fara aiki

- [ ] Zebra da Zallet suna kan nau’ikan da ake tallafawa, tare da faɗakarwa kafin Zebra ya tsaya a tsayin tubalin bayanai [block] da tallafinsa zai ƙare
- [ ] An takaita haɗin RPC zuwa localhost ko cibiyar sadarwa mai zaman kanta, tare da bayanan shiga daga `zallet add-rpc-user`
- [ ] Adireshin karɓar kuɗi [address] guda ɗaya na Orchard kaɗai ga kowace daftarin biyan kuɗi [payment], tare da adana fihirisar da tabbatar da cewa kowace lambar oda ta bambanta
- [ ] An adana adadin kuɗi a matsayin cikakkun zatoshis a ko’ina, har da a webhooks
- [ ] Ana gano biyan kuɗi ta `z_listtransactions`, bisa sharaɗin `getwalletstatus`
- [ ] An zaɓi yawan tabbatarwa bisa darajar kowace oda. Ba a aika komai idan babu tabbatarwa ko ɗaya
- [ ] An adana hashes na tubalan bayanai kuma an duba su da node [node] ɗinku
- [ ] An tanadi hanyar mayar da kuɗi idan biyan kuɗi bai cika ba, ya ninka, ya makara ko wa’adinsa ya ƙare
- [ ] An sa wa webhooks sa hannu, ana sake gwada aika su, kuma ana cire kwafi ta ID na abin da ya faru
- [ ] Ana ajiye maballan kashe kuɗi [spending keys] a wajen sabar biyan kuɗi, kuma an kare rumbun bayanan wallet [wallet] da kwafin ajiyarsa
- [ ] An ƙayyade wa’adin biyan kuɗin da ba a haɗa su cikin tubalin bayanai ba
- [ ] An saita faɗakarwa ga: tsallake aikin daidaitawa na fiye da ’yan mintuna, tsayawar node ko jinkirinsa, `payment_reversed`, `payment.stuck`, da kuɗin da ya kamata a mayar
- [ ] An yi gwajin biyan kuɗi a testnet, da ƙaramin biyan kuɗi a Mainnet, kafin karɓar oda na gaske

## Ku gwada shi

Lambar da ke tare da wannan tana aiki a kan Node.js 24 ba tare da buƙatar wasu kayan haɗi ba: `npm test`. Jerin gwaje-gwajenta yana amfani da chain [chain] na kwaikwayo da zai iya ƙirƙirar tubalan bayanai kuma ya sake tsara su, da wallet na kwaikwayo da ke karanta bayanai daga gare shi kamar yadda Zallet zai yi. Yana sake gwada kowane layi na teburin yanayi na musamman, da sake tsara chain mai zurfi da marar zurfi, wallet da ke jinkiri ko yake kan wani reshe na daban, jerin bayanai da ba sa aiki yadda ya kamata, biyan kuɗin da ba a haɗa su cikin tubalin bayanai ba, layukan RPC masu maimaituwa, biyan ododi da ake yi a lokaci guda, da sake gwada webhooks. Don duba gwaje-gwajen da kansu, an kashe kowace kariya da ke cikin tsarin bi da bi, kuma kowane ɗayan waɗannan canje-canjen ya sa aƙalla gwaji ɗaya ya gaza.

An gwada adaftan Zallet da sabar HTTP ta cikin gida wadda ke amsawa da tsarin sakamakon da ke cikin lambar tushe ta Zallet v0.1.0-beta.5. Wannan yana gwada karantawa da tace bayanai, ba wallet mai aiki na gaske ba. Kafin ku fara amfani da shi na gaske, ku gudanar da sabis ɗin tare da Zallet a testnet, sannan ku aika masa da biyan kuɗi na gaske: wanda ya cika, wanda bai cika ba, wanda ya ninka da wanda ya makara.

## Shafuka masu alaƙa

- [Gano biyan kuɗi masu kariya ta sirri](/zcash-tech/detecting-shielded-payments) [shielded]: yadda gwajin warware rufaffen bayanai ke aiki, kuɗin da binciken ke ci da yadda za ku zaɓi tsarin asusu
- [Zallet](/zcash-tech/zallet) da taƙaitaccen jagorar [Zallet](/using-zcash/zallet-quick-reference-guide)
- [Jagorar ƙaura: daga zcashd zuwa Zebrad da Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Viewing keys](/zcash-tech/viewing-keys) [viewing keys]
- [URI na buƙatar biyan kuɗi](/using-zcash/payment-request-uris)
- [Ironwood](/zcash-tech/ironwood), [tsarin daidaita kuɗin shiga da fita](/zcash-tech/the-turnstile) [turnstile] da [NU8](/zcash-tech/nu8)
- [BTCPay Server plugin na Zcash](/guides/btcpayserver-zcash-plugin) da [masu sarrafa biyan kuɗi](/using-zcash/payment-processors), idan kun fi son kada ku gina wannan da kanku

## Manazarta

- [ZIP 203: ƙarewar wa’adin mu’amalar kuɗi](https://zips.z.cash/zip-0203) [transaction]
- [ZIP 218: tazarar da aka nufa ta sakan 25 tsakanin tubalan bayanai](https://zips.z.cash/zip-0218)
- [ZIP 219: dakatar da ƙara sabon adadin kuɗi cikin pool [pool] na darajar chain na Sapling](https://zips.z.cash/zip-0219)
- [ZIP 315: mafi kyawun hanyoyin aiwatar da wallet](https://zips.z.cash/zip-0315)
- [ZIP 302: daidaitaccen tsarin filin saƙon sirri](https://zips.z.cash/zip-0302) [memo]
- [ZIP 316: haɗaɗɗun adireshoshin karɓar kuɗi da haɗaɗɗun viewing keys](https://zips.z.cash/zip-0316)
- [ZIP 317: tsarin kuɗin sarrafa mu’amalar [fee] da ya yi daidai da adadin kuɗin da aka tura](https://zips.z.cash/zip-0317)
- [ZIP 318: ƙaura daga Orchard zuwa Ironwood](https://zips.z.cash/zip-0318)
- [ZIP 321: URI na buƙatar biyan kuɗi](https://zips.z.cash/zip-0321)
- [ZIP 326: tasirin NU6.3 ga wallet](https://zips.z.cash/zip-0326)
- [ZIP 2005: yiwuwar dawo da Ironwood ta hanyar kwamfutar quantum](https://zips.z.cash/zip-2005)
- [Zallet lambar tushe](https://github.com/zcash/zallet) da littafin [Zallet](https://zcash.github.io/zallet/)
- [Zebra v8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)
