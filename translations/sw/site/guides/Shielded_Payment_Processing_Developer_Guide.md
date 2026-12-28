<a href="https://github.com/zechub/zechub/edit/main/site/guides/Shielded_Payment_Processing_Developer_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Uchakataji unaotegemeka wa Zcash payment za faragha (shielded): mwongozo wa utekelezaji wa msanidi programu (developer)

## Kwa Ufupi

- Ipe kila ankara (invoice) anwani (address) yake ya Orchard pekee kutoka kwenye akaunti moja, kisha linganisha malipo (payment) kupitia anwani hiyo. Usilinganishe kwa kutumia jumbe.
- Hifadhi kiasi kama namba kamili za zatoshi. Kokotoa hali ya ankara kutokana na malipo yake katika kila usawazishaji badala ya kuiweka mwenyewe.
- Ulizia Zallet's `z_listtransactions` mara kwa mara, si `z_listunspent`, na chukua hatua tu kulingana na taarifa zake wakati pochi (wallet) inaripoti kuwa imesawazishwa.
- Subiri uthibitisho 30 hivi (dakika 12.5) kwa oda za kawaida, muda uleule ambao pochi zilitumia kusubiri kabla blocks hazijawa za haraka zaidi. Linganisha heshi za block za malipo mapya na zile za node yako ili upangaji upya wa mnyororo (chain reorganization) usifanye malipo yahesabiwe ilhali hayapo tena kwenye mnyororo.
- Tarajia malipo ya sehemu, ya kurudiwa, ya kuchelewa na yaliyokatika. Malipo ya faragha hayana anwani ya mtumaji, kwa hivyo ili kurejesha fedha unahitaji anwani kutoka kwa mteja.
- Zallet bado haiwezi kuingiza ufunguo wa kutazama (viewing key) wa Orchard. [Sanidi akaunti ya kupokea](#set-up-a-receiving-account) inaeleza cha kufanya badala yake.

Mwongozo huu unashughulikia sehemu ya duka au programu inayobadilisha “mteja ametuma ZEC” kuwa “oda hii imelipwa”: ankara, ugunduzi, uthibitisho, upangaji upya wa mnyororo na hali ngumu zinazosababishwa na wateja halisi. Umeandikwa kwa wasanidi programu wanaoendesha node [Zebra](/zcash-tech/zebra-full-node) na pochi ya [Zallet](/zcash-tech/zallet) zao wenyewe. Ikiwa hungependa kuendesha vitu hivyo, programu-jalizi ya [BTCPay Server's Zcash](/guides/btcpayserver-zcash-plugin) au mojawapo ya [wasindikaji wa malipo](/using-zcash/payment-processors) inaweza kukushughulikia.

Kila kanuni hapa chini inaambatana na msimbo unaofanya kazi kutoka kwenye injini ndogo ya malipo ya Node.js. Haina vitegemezi na inajumuisha mkusanyiko wa majaribio unaoonyesha kila hali kwenye ukurasa huu: [msimbo na majaribio saidizi](https://github.com/pearl-max468/zec-shielded-payments-example).

[Kugundua malipo ya faragha](/zcash-tech/detecting-shielded-payments) inaeleza jinsi pochi inavyopata malipo kwenye mnyororo ambako hakuna kinachoweza kuorodheshwa kwa kutumia anwani, na gharama ya kufanya hivyo. Ukurasa huu unaanzia pale ukurasa huo unapoishia.

## Unachojenga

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

Kanuni tatu ndizo msingi wa muundo huu:

1. **Anwani moja kwa kila ankara.** Malipo yanayotumwa kwenye anwani ya ankara ni ya ankara hiyo. Hakuna kuchanganua ujumbe wala kulinganisha kiasi.
2. **Hali hukokotolewa, haiwekwi kwa mkono.** Kila usawazishaji hukokotoa upya kila ankara iliyo wazi kutokana na malipo yaliyorekodiwa kwa ankara hiyo. Ukifanya usawazishaji uleule mara mbili, au kuurudia baada ya mfumo kuharibika, utapata jibu lilelile.
3. **Node yako ndiyo huamua kilicho kwenye mnyororo.** Pochi hukuambia ni malipo gani iliyopata. Node Zebra yako mwenyewe hukuambia ikiwa blocks zilipo ni sehemu ya mnyororo bado.

## Kabla ya kuanza

- **Matoleo.** Kila kitu hapa kilikaguliwa kwa kutumia Zallet v0.1.0-beta.5 (17 Desemba 2026) na Zebra v8.0.1. Zallet beta.5 inahitaji `zebrad` 8.0.0 au toleo la baadaye, si matoleo ya awali ya 8.0.0 ambayo hayawashi NU8 kwenye Mainnet. Jenga `zebrad` kwa kipengele cha `indexer`, weka `indexer_listen_addr`, kisha uiendeshe kwenye mashine moja na Zallet, kama ilivyoelezwa kwenye kitabu cha [Zallet](https://zcash.github.io/zallet/). Mfumo wa nyuma wa mnyororo wa Zallet hutumika kwenye Linux pekee.
- **Zallet iko katika toleo la beta.** Majina na sehemu za RPC hubadilika kati ya matoleo. Kabla ya kutegemea jina la sehemu kwenye ukurasa huu, endesha `zallet rpc help` kwenye programu yako mwenyewe, kama mwongozo wa marejeo ya haraka wa [Zallet](/using-zcash/zallet-quick-reference-guide) unavyopendekeza.
- **Endelea kusasisha Zebra.** Matoleo ya Zebra hujisimamisha katika urefu maalum ili hakuna anayeendesha kanuni za makubaliano zilizopitwa na wakati. Maelezo ya toleo la v8.0.1 yanasema kuwa 8.0.x hutoa onyo baada ya block ya 3,752,931 na husimama baada ya block ya 3,777,123, takribani tarehe 12 Januari 2027. Seva ya malipo inayotumia node iliyosimama huacha kuona malipo, kwa hivyo weka arifa kuhusu urefu wa node.
- **Weka kila porti kuwa ya faragha.** JSON-RPC za Zallet na Zebra ni HTTP ya kawaida yenye uthibitishaji wa Basic. Porti ya kiorodheshaji ya Zebra (`indexer_listen_addr`), ambayo Zallet husoma hali ya mnyororo kupitia hiyo, haina uthibitishaji kabisa. Zifunge zote kwenye `127.0.0.1`. Zallet hukataa `bind` isiyo ya loopback isipokuwa uweke `allow_insecure_remote_bind`. Unda vitambulisho vya kuingia vya Zallet kwa kutumia `zallet add-rpc-user <name>`.
- **Washa JSON-RPC ya Zebra.** Imezimwa hadi uweke `listen_addr`; thamani inayopendekezwa ni `127.0.0.1:8232` kwenye Mainnet. Kwa chaguo-msingi, Zebra huandika faili ya kidakuzi kwa ajili ya uthibitishaji, au unaweza kuweka `rpc_user` na `rpc_password`. Zallet huitumia kwa mempool na kutuma miamala, na huduma yako huitumia kupata heshi za block.

## Sanidi akaunti ya kupokea

Seva ya malipo inahitaji kuona malipo yanayoingia na kutoa anwani. Haipaswi kuwa na uwezo wa kutumia fedha. Jinsi ya kufanya hivyo inategemea pengo moja lililopo kwenye Zallet kwa sasa.

**Zallet bado haiwezi kuingiza ufunguo wa kutazama (viewing key) wa Orchard.** Katika v0.1.0-beta.5, `z_importviewingkey` hupokea tu funguo kamili za kutazama zilizopanuliwa za Sapling (`zxviews…`). Ufunguo kamili wa kutazama au ufunguo wa kutazama unaoingia uliojumuishwa hukataliwa kwa ujumbe “Invalid viewing key”. Akaunti ya kutazama ya Sapling pekee haiwezi kuona malipo ya Orchard au Ironwood. Tangu NU8, hakuna thamani mpya inayoweza kuingia kwenye bwawa la Sapling, kwa hivyo wateja ambao bado wana fedha za Sapling pekee ndio wanaoweza kulipa anwani ya Sapling. Akaunti ya Sapling pekee ingekosa karibu malipo yote. Ukurasa wa [Zallet](/zcash-tech/zallet) unasema kuwa funguo za kutazama zilizojumuishwa zinaweza kuingizwa, lakini msimbo chanzo wa beta.5 hauungi mkono hilo.

Hivyo, kuna usanidi mbili zinazofanya kazi.

### Chaguo la 1: Zallet iliyofungwa yenye akaunti yake ya kupokea

Zallet husimba fiche maneno ya kumbukumbu na funguo za kutumia pesa kwa utambulisho wa [`age`](https://age-encryption.org) kila wakati, na utambulisho huo unaweza kulindwa kwa kaulisiri. Zallet ambayo utambulisho wake haujawahi kufunguliwa bado huanza, huchanganua blocks na mempool, na hujibu kila ombi ambalo mwongozo huu unatumia: `z_getaddressforaccount`, `z_listtransactions`, `z_listunifiedreceivers` na `getwalletstatus`. Uchanganuzaji huhitaji tu funguo za kutazama, ambazo Zallet huhifadhi bila usimbaji fiche ndani ya `wallet.db`. Ombi lolote ambalo lingeweza kutumia fedha, kama `z_sendmany` au `z_sendfromaccount`, hushindwa kwa hitilafu -13, “Wallet is locked”.

Fanya usanidi huu kabla seva haijaanza kupokea maombi yoyote:

1. Zallet ikiwa imesimamishwa, unda utambulisho unaolindwa kwa kaulisiri na maneno ya kumbukumbu. Chagua kaulisiri ndefu na usiihifadhi kwenye seva.

   ```bash
   zallet generate-encryption-identity -p
   zallet init-wallet-encryption
   zallet generate-mnemonic
   ```

2. Hifadhi nakala rudufu ya maneno ya kumbukumbu. Zallet haionyeshi maneno hayo kamwe, kwa hivyo yahamishe nje na usimbue fiche faili iliyohamishwa kwa kutumia kifaa cha `age`, yaandike kwenye karatasi bila kuunganisha kifaa, na usihifadhi nakala ambayo imesimbuliwa. Kisha thibitisha nakala rudufu, huku Zallet ikiwa imesimamishwa. Hadi ufanye hivyo, `z_getnewaccount` na `z_getaddressforaccount` zote hukataa kwa hitilafu -18.

   ```bash
   zallet export-mnemonic --armor --seedfp <seed fingerprint> > mnemonic.age
   age -d -i ~/.zallet/encryption-identity.txt mnemonic.age
   zallet confirm-backup
   ```

3. Anzisha Zallet na uiruhusu isawazishe. Ifungue kwa dakika moja, unda akaunti ya kupokea malipo ya wateja pekee, kisha uifunge tena. `@-` hufanya `zallet rpc` ikuombe kaulisiri bila kuionyesha, hivyo kaulisiri haihifadhiwi kwenye historia ya ganda la amri.

   ```bash
   zallet rpc walletpassphrase @- 60
   zallet rpc z_getnewaccount '"shop-payments"'
   zallet rpc walletlock
   ```

Kuanzia hapo na kuendelea, usiwahi kufungua pochi hii kwenye seva ya malipo. Hufunguka ikiwa imefungwa baada ya kuwasha upya, kwa kuwa Zallet haiombi kamwe kaulisiri wakati wa kuanza.

Ili kuhamisha fedha, tia saini mahali pengine:

- Rejesha maneno ya kumbukumbu kwenye pochi iliyo kwenye mashine nyingine na uhamishe fedha zote kwenda kwenye hifadhi baridi, au
- Jenga muamala kwenye seva kwa kutumia `pczt_create` na `pczt_prove`, ambavyo havihitaji funguo. Tia saini kwa `pczt_sign` kwenye pochi iliyo na seed. Endesha `pczt_extract` tena kwenye seva ili pochi yake irekodi matumizi ya fedha, kisha tangaza muamala kwa kutumia Zebra`sendrawtransaction`.

Hamisha fedha mara kwa mara ili kiasi kidogo tu kibaki kwenye akaunti ya kupokea. Kuhamisha fedha hakufuti chochote unachotegemea: `z_listtransactions` bado huorodhesha malipo yaliyotumika.

Fahamu yatakayofichuka seva ikiibiwa katika usanidi huu:

- Kila malipo ambayo akaunti imepokea na itakayopokea, kwa sababu funguo za kutazama na historia zimehifadhiwa bila usimbaji fiche ndani ya `wallet.db`.
- Maneno ya kumbukumbu yaliyosimbwa fiche. Fedha hubaki salama tu mradi kaulisiri iwe salama.

### Chaguo la 2: kichanganuzi kinachopokea ufunguo wa kutazama uliojumuishwa

Ikiwa hakuna taarifa za kutumia fedha zinazopaswa kugusa seva, hata zikiwa zimesimbwa fiche, tumia kichanganuzi kinachopokea ufunguo wa kutazama uliojumuishwa. Programu-jalizi ya [BTCPay Server Zcash](/guides/btcpayserver-zcash-plugin) hufanya hivyo kwa kutumia mfumo wa nyuma wa Zkool na UFVK. Injini ya mwongozo huu inahitaji maombi matatu tu ya pochi, `addressForIndex`, `status` na `listReceived`, kwa hivyo unaweza kubadilisha adapta ya Zallet na kutumia kichanganuzi kingine huku ukiacha kila kitu kingine kama kilivyo. Mara tu Zallet itakapoweza kuingiza funguo za kutazama zilizojumuishwa, akaunti iliyoundwa kutoka kwenye ufunguo wa kutazama unaoingia itakuwa usanidi rahisi zaidi.

Chochote kinachokuchanganulia lazima kiweze kushughulikia Ironwood. Madokezo ya Ironwood hutumia baiti ya mwanzo ya maandishi wazi tofauti na madokezo ya Orchard ([ZIP 2005](https://zips.z.cash/zip-2005)), kwa hivyo kichanganuzi lazima kifahamu Ironwood ili kuyasoma. Hakikisha hili kabla ya kukitegemea kichanganuzi. [Funguo za kutazama](/zcash-tech/viewing-keys) inabainisha kuwa Zkool iliongeza uwezo wa kutumia Ironwood katika toleo la 6.24.0. Ufunguo wenyewe haufanywi kuwa batili: ufunguo wa kutazama ulioundwa kabla ya NU6.3 bado hupata malipo ya Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).

## Unda ankara

### Weka kiasi katika zatoshi

Badilisha bei kuwa ZEC mara moja, wakati ankara inaundwa, na uihifadhi kama namba kamili ya zatoshi (1 ZEC = zatoshi 100,000,000). Usiwahi kujumlisha au kulinganisha ZEC kama namba za nukta inayoelea: katika JavaScript `0.1 + 0.2 !== 0.3`.

Ipe ankara muda mfupi wa uhai, dakika 15 kwa chaguo-msingi, ili kiwango cha ubadilishaji ulichonukuu kisibadilike sana. Pochi inayolipa ombi la ZIP 321 huongeza ada ya mtandao juu ya kiasi hicho, kwa hivyo kiasi kamili hufika. Soko la kubadilishana sarafu linalotoa ada yake ya kutoa fedha kutoka kwenye kiasi hicho litalipa pungufu, na ankara itaonekana kuwa `underpaid`.

```js
function zecToZats(input) {
  const m = /^(\d+)(?:\.(\d{1,8}))?$/.exec(String(input).trim());
  if (!m) throw new Error(`invalid ZEC amount: ${input}`);
  return BigInt(m[1]) * 100_000_000n + BigInt((m[2] || "").padEnd(8, "0"));
}
```

### Toa anwani mpya kila mara

Akaunti moja inaweza kutoa idadi isiyo na kikomo kwa vitendo ya anwani zenye diversifier tofauti. Bila ufunguo wa kutazama, hakuna mtu anayeweza kujua kuwa ni za pochi moja, na kuchanganua zote kunagharimu sawa na kuchanganua moja. Tumia nafasi ya nambari ya ankara, yaani faharasa ya diversifier, ili kupata anwani mpya kwa kila ankara:

```bash
zallet rpc z_getaddressforaccount '"<account_uuid>"' '["orchard"]' 1042
```

Omba `["orchard"]` pekee:

- **Malipo ya Ironwood hufika kwenye wapokeaji wa Orchard.** Hakuna aina tofauti ya mpokeaji wa Ironwood. Mpokeaji ni sehemu ya itifaki ya Orchard, si ya bwawa, na tangu NU6.3 pochi inayotuma lazima ipeleke kwenye bwawa la Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).
- **Sapling imefungwa kwa fedha mpya.** Tangu [NU8](/zcash-tech/nu8) ilipoanza kutumika Desemba 2026, bwawa la Sapling halikubali tena thamani mpya, na pochi hazipaswi kuunda anwani zilizounganishwa zenye mpokeaji wa Sapling ([ZIP 219](https://zips.z.cash/zip-0219)).
- **Mpokeaji wa uwazi (transparent) ungefanya malipo yawe ya umma.** Kuacha `receiver_types` tupu pia huongeza mmoja, na hilo huweka Zallet chini ya kikomo cha anwani za uwazi ambacho hatimaye hukataa anwani mpya.

Kuomba faharasa ileile mara mbili kwa kutumia aina zilezile za wapokeaji hurudisha anwani ileile. Hivyo, ni salama kurudia ombi hilo. Hifadhi faharasa pamoja na ankara, na usiwahi kutumia faharasa ileile kwa ankara mbili.

Usilinganishe malipo kwa kutumia mfuatano halisi wa herufi ulioonyesha. `z_listtransactions` huripoti anwani ambayo pochi ilihifadhi kwa kila dokezo (note), na hakuna hakikisho kwamba ndiyo mfuatano uleule wa herufi. Linganisha kwa kutumia thamani ya `orchard` ambayo `z_listunifiedreceivers` hurudisha kwa anwani badala yake; ni anwani iliyounganishwa iliyo na mpokeaji huyo mmoja tu:

```js
async addressForIndex(index) {
  const res = await this.rpc.call("z_getaddressforaccount", [this.accountUuid, ["orchard"], index]);
  const { orchard } = await this.rpc.call("z_listunifiedreceivers", [res.address]);
  return { address: res.address, receiver: orchard }; // show `address`, match on `receiver`
}
```

Kubofya kitufe cha “Lipa” mara mbili hakupaswi kuunda ankara mbili. Hakikisha kitambulisho cha oda ni cha kipekee kwenye hifadhidata, na urudishe ankara iliyopo ikiwa tayari ipo.

### Weka muda wa mwisho kwa wakati na kwa blocks

Rekodi thamani mbili za muda wa mwisho:

- `expires_at`: muda wa saa ya kawaida, kwa ukurasa wako wa kulipia.
- `expiry_height`: urefu wa sasa pamoja na muda wa uhai uliogawanywa kwa sekunde 25. Hii hutoa tarehe ya mwisho inayotegemea mnyororo kwa hali ambayo mfumo wako wa nyuma ulikuwa chini wakati mteja alipolipa.

Malipo huhesabiwa kwa ankara ikiwa uliyapata kabla ya `expires_at`, au ikiwa yalichimbwa kwenye urefu wa `expiry_height` au chini yake. Sehemu ya [hali za kipekee](#edge-cases) inaonyesha kwa nini zote mbili zinahitajika.

### Onyesha ombi la malipo

Weka anwani na kiasi kwenye URI ya [ZIP 321](https://zips.z.cash/zip-0321) na uionyeshe kama msimbo wa QR na kiungo ili pochi ya mteja ijaze kila kitu na mteja athibitishe tu. [URI za ombi la malipo](/using-zcash/payment-request-uris) inaeleza muundo kwa watumiaji.

```text
zcash:u1…?amount=0.25&message=Order%2042
```

Andika kiasi kama thamani ya desimali ya kawaida ya ZEC yenye hadi sehemu 8 za desimali. Ujumbe, ukiuongeza, uwe base64url bila padding na usizidi baiti 512. Ujumbe kwenye anwani ya uwazi hufanya URI nzima isiwe halali. Msimbo saidizi huunda URI kwa njia hii na hukagua kama zinaendana na mifano iliyo kwenye ZIP 321 yenyewe.

Huhitaji ujumbe. Anwani tayari hutambulisha ankara, na mteja ndiye anayedhibiti ujumbe kwenye pochi yake, kwa hivyo hauwezi kuaminiwa. Ikiwa unataka ujumbe kwa ajili ya kumbukumbu za mteja mwenyewe, uweke kuwa rejeleo la oda pekee na usiweke kamwe taarifa binafsi ndani yake.

## Kugundua malipo

### Ulizia kwa vipindi vifupi

Zallet ina mpangilio wa `external.notify`, sawa na `walletnotify`, lakini bado haujatekelezwa: Zallet huandika onyo kwamba chaguo hilo halitumiki. Hakuna API ya usajili pia, kwa hiyo ulizia mara kwa mara. Zallet yenyewe hukagua mempool ya node kila sekunde, kwa hiyo kuulizia kila baada ya sekunde 5 hadi 10 kunatosha kabisa. Hakikisha kuwa kuulizia mara mbili hakuingiliani kamwe ndani ya mchakato mmoja.

### Soma `z_listtransactions`, si `z_listunspent`

`z_listunspent` inaonekana kuwa ombi lililo dhahiri, lakini katika beta.5 si ombi sahihi la kugundua malipo:

- Haionyeshi kamwe malipo ya mempool, hata wakati `minconf` imewekwa kuwa 0.
- Huficha madokezo [note] yenye zatoshi 1,000 au pungufu, ada [fee] ya pembeni ya ZIP 317 tangu ZIP 2009 ilipoipunguza kutoka 5,000.
- Malipo hutoweka humo mara tu unapounda muamala [transaction] unaoyatumia, kwa hiyo kuhamisha fedha zako zote hufuta historia ya malipo yako.
- Kichujio cha `addresses` hakilingani na chochote pindi unapopitisha anwani [address] zaidi ya moja.

`z_listtransactions` (iliyoainishwa kuwa ya majaribio kwenye msimbo wa chanzo) huorodhesha miamala iliyochimbwa na ambayo haijachimbwa, pamoja na anwani na thamani ya kila matokeo kwa zatoshi. Acha `end_height` nje, kwa sababu Zallet hujumuisha miamala ambayo haijachimbwa tu inapokosekana. Kisha baki na matokeo ambayo ni malipo halisi ya wateja:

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

Ukaguzi wa `from_account` na `is_change` pia huzuia shughuli zako za ndani zisionekane kwenye hesabu. Ikiwa akaunti bado ina fedha za Orchard kutoka kabla ya NU6.3, kuzipitisha kupitia [turnstile](/zcash-tech/the-turnstile) kunaweza kutoa miamala inayoonekana kama mteja analipa kwa kutumia fedha za Orchard ([ZIP 318](https://zips.z.cash/zip-0318)). Tofauti ni mahali fedha zinapoenda: matokeo ya uhamishaji huenda kwa wapokeaji wako wa ndani wa chenji, ambao huwa huwapi watu wengine. Kwa hiyo, panga malipo kulingana na mpokeaji yalipofikia, kamwe si kulingana na mwonekano wa muamala. Akaunti ya kupokea iliyoundwa baada ya NU6.3 huwa haina kamwe fedha za Orchard, kwa hiyo haitaona miamala hii.

Hifadhi kila malipo chini ya ufunguo `(txid, pool, output_index)`. Ufunguo huo ndio unaofanya ulinganishaji wa rekodi uwe wa idempotent: uchanganuzi upya, safu zinazorudiwa na usawazishaji unaochezwa tena haviwezi kamwe kuhesabu matokeo yale yale mara mbili. Muamala mmoja unaolipa ankara ileile kupitia matokeo mawili ni safu mbili, na yote mawili huhesabiwa.

### Linganisha rekodi dhidi ya pochi iliyosawazishwa tu

Wakati Zallet inapokamilisha kusawazishwa au kupona kutokana na mabadiliko ya mnyororo, huwa na kufuli ya usawazishaji. `getwalletstatus` huripoti hali hiyo:

```json
{
  "node_tip":   { "blockhash": "…", "height": 3700120 },
  "wallet_tip": { "blockhash": "…", "height": 3700120 },
  "fully_synced_height": 3700120,
  "locked": false
}
```

`locked` hapa humaanisha “haijasawazishwa”, si usimbaji fiche wa pochi. Ruka usawazishaji wote wakati:

- `locked` ni kweli, au `wallet_tip` au `fully_synced_height` haipo.
- `fully_synced_height` iko nyuma ya node yako kwa zaidi ya block chache.
- Node yako haina `wallet_tip.blockhash` katika urefu huo, ikimaanisha kuwa pochi iko kwenye tawi ambalo node imeacha.

Usiweke kamwe ankara kuwa zimepitwa na wakati katika usawazishaji uliouruka. Huenda malipo ambayo bado hujayachanganua yako kwenye block ambayo pochi haijafikia.

## Chagua idadi ya uthibitisho

[ZIP 218](https://zips.z.cash/zip-0218) ilipunguza muda kati ya block hadi sekunde 25 wakati NU7 ilipoanza kutumika mnamo Novemba 2026. Block za haraka zaidi humaanisha kuwa nyingi zaidi huwa stale. ZIP 218 inakadiria kiwango cha kinadharia cha block stale kuwa takriban 3.3%, ikilinganishwa na 0.4% iliyozingatiwa kabla ya NU7, na jaribio kwenye devnet ya node 99 lilipima 4.9%. Kwa hiyo, malipo yenye uthibitisho mmoja yana uwezekano mkubwa zaidi wa kutenguliwa kuliko hapo awali.

Hakuna idadi rasmi ya uthibitisho kwa wauzaji. Mwongozo ulio karibu zaidi ni huu:

- [ZIP 315](https://zips.z.cash/zip-0315) inapendekeza uthibitisho 10 kabla ya pochi kuchukulia fedha kutoka kwa mtu mwingine kuwa zinaweza kutumika. Idadi hiyo ilipendekezwa kabla ya block za sekunde 25, wakati block 10 zilichukua dakika 12.5.
- ZIP 218 inaeleza jinsi ya kubadilisha idadi hiyo. Katika modeli zinazotegemea nguvu ya hash, ulinzi uleule dhidi ya kurejeshwa sasa huchukua zaidi kidogo ya theluthi moja ya muda. Katika modeli za kiuchumi huchukua muda unaokaribiana na uleule. Kusubiri dakika 12.5 za zamani kunamaanisha takriban block 30.
- [ZIP 203](https://zips.z.cash/zip-0203): “Kiolesura cha mtumiaji na huduma hazipaswi kamwe kutegemea miamala isiyo na uthibitisho katika Zcash.”

| Uthibitisho | Muda kwa sekunde 25 | Matumizi yanayofaa |
|:--|:--|:--|
| 0 (imeonekana, haijachimbwa) | sekunde | Onyesha “Malipo yamepokelewa, yanathibitishwa”. Usitume bidhaa kwa kutegemea hali hii kamwe |
| 10 | takriban dakika 4 | Kiasi kidogo, ambapo hasara ya nadra ya malipo kutenguliwa inakubalika |
| 30 | dakika 12.5 | Oda za kawaida: muda sawa wa kusubiri kama block 10 kabla ya NU7 |
| 60 au zaidi | dakika 25 au zaidi | Uwasilishaji wa thamani kubwa au usioweza kutenguliwa |

Ukurasa wa [NU7](/zcash-tech/nu7) unatoa hoja hiyo hiyo: chagua idadi kulingana na muda na usalama unaohitaji, si mazoea. Chochote utakachochagua, hesabu uthibitisho hadi `fully_synced_height`, si hadi block ya mwisho ya node yako, ili usihesabu kamwe block ambazo pochi haijachanganua.

## Shughulikia mabadiliko ya mnyororo

Mabadiliko ya mnyororo hubadilisha block za hivi karibuni zaidi kwa seti tofauti. Malipo katika block iliyobadilishwa yanaweza kutokea tena kwenye block mpya, jambo ambalo hutokea mara nyingi, au kutoweka kwa sababu muamala unaokinzana umeshinda, jambo ambalo hutokea mara chache.

Zallet hushughulikia upande wa pochi. Kila mara ncha ya mnyororo inapobadilika, hutafuta sehemu ya mgawanyiko, hurudisha nyuma na kuchanganua tena. Miamala iliyo juu ya sehemu ya kurudisha nyuma huwekewa alama ya kuwa haijachimbwa badala ya kufutwa, na hubaki kuorodheshwa pamoja na `mined_height: null` hadi ichimbwe tena au muda wake uishe.

Kina ambacho mabadiliko ya mnyororo yanaweza kufikia ni muhimu kwa muda ambao utaendelea kukagua. Zebra huhifadhi hadi block 1,000 zinazoweza kurejeshwa nyuma, takriban saa 7, kama sera ya node ya ndani. Wakati wa mzigo mkubwa, inaweza kuhifadhi block 100 tu. ZIP 218 inasema kuwa utekelezaji unapaswa kuunga mkono kurejesha nyuma angalau block 600. Bado hakuna kitu kwenye Mainnet kinachotoa ukamilifu wa mwisho: Crosslink huendeshwa tu kwenye Shielded Labs' Feature Net.

Huduma yako bado inapaswa kujikagua yenyewe, kwa sababu huhifadhi kile ambacho pochi iliiripoti. Mfumo huhifadhi hash ya block ya kila malipo yaliyochimbwa na kufanya ukaguzi mbili rahisi katika kila usawazishaji:

1. Je, ncha ya mnyororo ya usawazishaji uliopita bado iko kwenye mnyororo katika urefu uleule? Ikiwa ndiyo, hakuna kilichobadilika chini yake na hakuna malipo yaliyohifadhiwa yanayoweza kuwa yameondolewa na mabadiliko ya mnyororo. Hilo hugharimu ombi moja la RPC.
2. Ikiwa sivyo, linganisha hash ya block iliyohifadhiwa ya kila malipo ya karibuni na hash ya node yako katika urefu huo. Malipo yoyote ambayo block yake haipo hurudi kwenye hali ya kutokuchimbwa, na uthibitisho wake huanza upya.

```js
// Simplified from src/engine.js
const ancestryIntact = lastTipHash && (await chain.getBlockHash(lastTipHeight)) === lastTipHash;
if (!ancestryIntact) {
  for (const b of minedPaymentBlocksWithin(reorgWindow)) {
    if ((await chain.getBlockHash(b.mined_height)) !== b.block_hash) orphaned.push(b);
  }
}
```

`z_listtransactions` haitoi hash za block, kwa hiyo zipate kutoka Zebra kwa kutumia `getblockhash <height>`.

Ikiwa mabadiliko ya mnyororo yataondoa malipo ya ankara ambayo tayari uliweka kuwa imelipwa, toa tahadhari badala ya kubadilisha hali kimyakimya. Kwa uthibitisho 30, hali hii kwa hakika haitapaswa kutokea kamwe, lakini ikiwa bidhaa zimeshatumwa, mtu anahitaji kujua.

## Hali za Edge

| Kinachotokea | Mfumo hufanya nini | Unachopaswa kufanya |
|:--|:--|:--|
| Mteja analipa kiasi sahihi | `confirming`, kisha `paid` baada ya uthibitisho unaohitajika | Tuma bidhaa |
| Mteja analipa sehemu ya kiasi | `underpaid`, huku ukisubiri salio lililobaki hadi muda wake uishe | Onyesha salio lililobaki na uendelee kutumia anwani ileile |
| Malipo ya sehemu, kisha muda wa ankara unaisha | `expired`, huku kiasi cha sehemu kikiwa `refund_due` | Rejesha fedha, au mwombe alipe ankara mpya |
| Mteja analipa mara mbili, au analipa zaidi | `paid`, huku kiasi cha ziada kikiwa `refund_due` | Rejesha tofauti |
| Malipo yanafika baada ya muda wa ankara kuisha | Hayahesabiwi. Hurekodiwa kama `refund_due` | Rejesha fedha, au ukubali malipo hayo wewe mwenyewe |
| Malipo yalionekana kabla ya muda wa ankara kuisha lakini yakachimbwa baadaye | Huhesabiwa: yalionekana kwa wakati | Hakuna cha kufanya |
| Mfumo wako wa nyuma haukuwa unafanya kazi wakati mteja alipolipa | Huhesabiwa ikiwa yalichimbwa kufikia `expiry_height` | Hakuna cha kufanya |
| Muamala hauchimbwi kamwe (muda wake uliisha, au muamala unaokinzana ulishinda) | Huacha kuhesabiwa wakati Zallet inaporipoti `expired_unmined`, au baada ya block 240 bila kuchimbwa, pamoja na tukio la `payment.stuck` | Chunguza. Ukichimbwa baadaye, huhesabiwa tena |
| Matokeo kadhaa yanaelekezwa kwa ankara moja katika muamala mmoja | Hujumlishwa | Hakuna cha kufanya |
| Matokeo ya chenji au ya uhamishaji wa turnstile | Hupuuzwa | Hakuna cha kufanya |
| Mabadiliko ya mnyororo yanatengua malipo yaliyokamilishwa | Hurudi kwenye hali ya `confirming` au `awaiting_payment`, pamoja na tukio la `payment_reversed` | Chunguza kabla ya kutuma bidhaa nyingine |

Baadhi ya maelezo kuhusu mistari isiyo dhahiri sana:

- **Miamala ambayo haichimbwi kamwe.** Muamala ambao haujachimbwa hufa katika urefu wake wa kuisha. Kwa NU7, ZIP 218 inapendekeza pochi ziongeze delta chaguomsingi ya muda wa kuisha kutoka block 40 hadi 120, ambazo bado ni takriban dakika 50 ([ZIP 203](https://zips.z.cash/zip-0203)). Zallet huendelea kuorodhesha muamala ambao haujachimbwa hadi urefu huo upite, kisha huweka `expired_unmined`. Urefu wa kuisha wa 0 humaanisha kuwa muamala hauishi kamwe, kwa hiyo Zallet hauuwekei alama kamwe. Weka muda wako wa mwisho kwa malipo ambayo hayajachimbwa: mfumo huacha kuhesabu malipo baada ya block 240 na kutoa `payment.stuck` ili mtu ayakague.
- **Safu zinazokosekana.** Zallet haifuti miamala ambayo haijachimbwa, kwa hiyo malipo yanayokosekana kwenye orodha moja ni hitilafu, kwa kawaida safu iliyohama kati ya kurasa huku miamala mipya ikiwasili. Mfumo husubiri kukosekana mara ya pili kabla ya kuacha kuhesabu malipo, jambo linalofaa pia kwa vichanganuzi vinavyoacha safu.
- **Muda wa mwisho unaotegemea saa.** Kuchelewa na kuwahi hupimwa kwa pamoja kwa kutumia saa yako na mnyororo, kamwe kwa saa yako pekee. Seva iliyokuwa haifanyi kazi haipaswi kumkatalia mteja aliyelipa kwa wakati.

### Marejesho ya fedha

Malipo ya faragha [shielded] hayaonyeshi yalipotoka, kwa hiyo huwezi kurudisha fedha kwenye chanzo chake. Omba anwani ya kurejeshea fedha inapohitajika kurejesha fedha, au kusanya anwani hiyo kwa hiari wakati wa malipo. Baadhi ya pochi huweka anwani ya kujibu kwenye ujumbe, lakini hakuna kiwango cha kawaida kinachohakikisha hilo, na mtumaji ndiye anayeidhibiti. Thibitisha anwani ya kurejeshea fedha na mteja kupitia mfumo wako wa akaunti kabla ya kutuma fedha humo.

## Ijulishe duka lako

Usiite API ya duka lako kutoka ndani ya usawazishaji. Andika matukio kwenye jedwali la outbox katika muamala uleule wa kubadilisha hali, kisha uyatume kando:

- **Uwasilishaji wa angalau mara moja.** Mchakato wako ukivurugika kati ya kutuma kwa mafanikio na kuweka tukio kuwa limewasilishwa, tukio hilo litatumwa tena. Wapokeaji lazima wapuuze kitambulisho cha tukio ambalo tayari wamelishughulikia.
- **Jaribu tena kwa vipindi vinavyoongezeka.** Duka lisilofanya kazi kwa saa moja halipaswi kupoteza malipo.
- **Saini kila ombi.** Kokotoa HMAC juu ya muhuri wa muda na mwili halisi wa ombi, kisha mpokeaji akatae mihuri ya muda ya zamani. Hilo huzuia webhooks ghushi na zilizochezwa tena.

```js
function signWebhook(secret, timestamp, body) {
  return crypto.createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}
```

Mfumo hutoa `invoice.created`, `payment.detected`, `invoice.underpaid`, `invoice.confirming`, `invoice.paid`, `invoice.expired`, `invoice.refund_due`, `invoice.payment_reversed` na `payment.stuck`. Kila moja huwa na kiasi cha ankara kilichoandikwa kama mfuatano wa zatoshi.

## Shughulikia funguo za kutazama na faili za pochi

Ufunguo wa kutazama hauwezi kuhamisha fedha, lakini huonyesha kila kitu kinachofika kwenye akaunti, milele. Uishughulikie kama data ya wateja.

- **Tumia ufunguo wenye upeo finyu zaidi.** Ufunguo wa kutazama unaoingia (UIVK) huona malipo yanayofika kwenye anwani zako. Ufunguo kamili wa kutazama (UFVK) huonyesha pia chenji yako na kila kitu unachotuma ([ZIP 316](https://zips.z.cash/zip-0316)). Kugundua malipo kunahitaji malipo yanayoingia pekee. [Funguo za kutazama](/zcash-tech/viewing-keys) inaeleza kile ambacho kila ufunguo hufichua.
- **Linda `wallet.db`.** Zallet huhifadhi funguo za kutazama, anwani na historia ya miamala bila usimbaji fiche ndani yake. Zuia ruhusa za faili, simba diski kwa njia fiche, na uihifadhi nakala kwa kutumia `zallet backup` badala ya kunakili faili wakati Zallet inaendeshwa. Simba nakala hizo pia kwa njia fiche.
- **Usiweke funguo kwenye kitu kingine chochote.** Usitume kamwe ufunguo wa kutazama kwenye kivinjari, na usiuweke kwenye kumbukumbu za mfumo, vifuatiliaji vya hitilafu, takwimu za uchanganuzi au tiketi za usaidizi. Rekodi za malipo zinahitaji uangalifu huohuo: anwani iliyo kando ya kitambulisho cha oda hueleza wazi kabisa nani alilipa nini.
- **Panga mipaka ya akaunti kwa makusudi.** Mtu yeyote mwenye ufunguo wa kutazama wa akaunti huona kila malipo yanayofika kwenye kila anwani iliyo ndani yake. Ikiwa mkaguzi au mshirika anapaswa kuona duka moja tu, lipe duka hilo akaunti yake yenyewe. [Kugundua malipo ya faragha](/zcash-tech/detecting-shielded-payments) inaeleza gharama ya kila muundo.
- **Panga hatua za kuchukua iwapo ufunguo utavuja.** Ufunguo wa kutazama hauwezi kubatilishwa. Ukitoka nje, fungua akaunti mpya, toa ankara mpya kutoka humo na uhamishe fedha zote kutoka akaunti ya zamani. Kila kitu kilichopokelewa na akaunti ya zamani kitaendelea kuonekana kwa yeyote aliye na ufunguo huo.
- **Jua ni nani mwingine aliye nao.** Mtoa huduma wa malipo mwenyeji aliye na ufunguo wako wa kutazama huona malipo yako pia. Hiyo ndiyo gharama ya kutotumia node yako mwenyewe.

## Orodha ya ukaguzi wa uzalishaji

- [ ] Zebra na Zallet kwenye matoleo yanayotumika, kukiwa na arifa kabla ya kufikia urefu wa kusitisha huduma wa Zebra
- [ ] RPC imewekewa localhost au mtandao binafsi, ikiwa na vitambulisho kutoka `zallet add-rpc-user`
- [ ] Anwani moja ya Orchard pekee kwa kila ankara, faharasa ikihifadhiwa na vitambulisho vya oda vikiwa vya kipekee
- [ ] Kiasi kihifadhiwe kama nambari kamili za zatoshis kila mahali, ikiwemo kwenye webhooks
- [ ] Utambuzi ufanywe kupitia `z_listtransactions`, na uruhusiwe tu iwapo `getwalletstatus`
- [ ] Idadi ya uthibitisho ichaguliwe kulingana na thamani ya oda. Hakuna bidhaa inayosafirishwa bila uthibitisho wowote
- [ ] Hashi za block zihifadhiwe na kukaguliwa dhidi ya node yako mwenyewe
- [ ] Mchakato wa kurejesha fedha kwa malipo ya sehemu, ya mara mbili, yaliyochelewa na yaliyoisha muda wake
- [ ] Webhooks zisainiwe, zijaribiwe tena na matukio yanayojirudia yaondolewe kwa kutumia kitambulisho cha tukio
- [ ] Funguo za kutumia pesa zihifadhiwe nje ya seva ya malipo, na hifadhidata ya pochi pamoja na nakala rudufu zilindwe
- [ ] Muda wa mwisho wa kupokea malipo yanayobaki bila kuchimbwa
- [ ] Arifa za: usawazishaji kurukwa kwa zaidi ya dakika chache, node kusimama au kuwa nyuma, `payment_reversed`, `payment.stuck`, na marejesho ya fedha yanayodaiwa
- [ ] Malipo ya majaribio kwenye mtandao wa majaribio, na malipo madogo kwenye mtandao mkuu, kabla ya kupokea oda halisi

## Ijaribu

Msimbo unaoandamana nao hutumika kwenye Node.js 24 bila vitegemezi: `npm test`. Seti yake ya majaribio hutumia mnyororo bandia unaoweza kuchimba block na kupanga upya mnyororo, pamoja na pochi bandia inayosoma taarifa kutoka humo jinsi Zallet ambavyo ingefanya. Hujaribu tena kila safu ya jedwali la hali za pembeni, pamoja na upangaji upya wa mnyororo wa kiwango kidogo na kikubwa, pochi inayochelewa au iliyo kwenye tawi jingine, orodha zisizo thabiti, malipo yanayobaki bila kuchimbwa, safu rudufu za RPC, michakato ya malipo inayotokea kwa wakati mmoja na majaribio tena ya webhook. Ili kukagua majaribio yenyewe, kila kinga kwenye injini ilizimwa kwa zamu, na kila mabadiliko hayo yalisababisha angalau jaribio moja kushindwa.

Adapta ya Zallet imejaribiwa dhidi ya seva ya HTTP ya ndani inayojibu kwa miundo ya majibu iliyo kwenye msimbo chanzo wa Zallet v0.1.0-beta.5. Hilo hukagua uchanganuzi na uchujaji, si pochi inayotumika moja kwa moja. Kabla ya kuanza kuitumia, endesha huduma dhidi ya Zallet kwenye mtandao wa majaribio na uitumie kupokea malipo halisi: malipo kamili, malipo ya sehemu, malipo ya mara mbili na malipo ya kuchelewa.

## Kurasa zinazohusiana

- [Kutambua malipo ya faragha](/zcash-tech/detecting-shielded-payments): jinsi usimbuaji wa majaribio unavyofanya kazi, gharama za kuchanganua na jinsi ya kuchagua muundo wa akaunti
- [Zallet](/zcash-tech/zallet) na marejeo ya haraka ya [Zallet](/using-zcash/zallet-quick-reference-guide)
- [Mwongozo wa uhamishaji: kutoka zcashd kwenda Zebrad na Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Funguo za kutazama](/zcash-tech/viewing-keys)
- [URI za maombi ya malipo](/using-zcash/payment-request-uris)
- [Ironwood](/zcash-tech/ironwood), [turnstile](/zcash-tech/the-turnstile) na [NU8](/zcash-tech/nu8)
- [BTCPay Server programu jalizi ya Zcash](/guides/btcpayserver-zcash-plugin) na [wachakataji wa malipo](/using-zcash/payment-processors), ikiwa ungependa kutotengeneza hili mwenyewe

## Marejeo

- [ZIP 203: Muda wa kuisha kwa muamala](https://zips.z.cash/zip-0203) [transaction]
- [ZIP 218: Muda lengwa wa sekunde 25 kati ya block](https://zips.z.cash/zip-0218)
- [ZIP 219: Kuzima uongezaji wa thamani mpya kwenye bwawa [pool] la thamani la mnyororo [chain] wa Sapling](https://zips.z.cash/zip-0219)
- [ZIP 315: Mbinu bora za utekelezaji wa pochi](https://zips.z.cash/zip-0315) [wallet]
- [ZIP 302: Muundo sanifu wa sehemu ya ujumbe](https://zips.z.cash/zip-0302) [memo]
- [ZIP 316: Anwani [address] za pamoja na funguo za kutazama [viewing keys] za pamoja](https://zips.z.cash/zip-0316)
- [ZIP 317: Utaratibu wa ada [fee] ya uhamisho inayolingana na uwiano](https://zips.z.cash/zip-0317)
- [ZIP 318: Uhamishaji kutoka Orchard kwenda Ironwood](https://zips.z.cash/zip-0318)
- [ZIP 321: URI za maombi ya malipo](https://zips.z.cash/zip-0321) [payment]
- [ZIP 326: NU6.3 Matokeo kwa pochi](https://zips.z.cash/zip-0326)
- [ZIP 2005: Uwezo wa kurejeshwa kwa kompyuta za quantum wa Ironwood](https://zips.z.cash/zip-2005)
- [Zallet Chanzo](https://github.com/zcash/zallet) na kitabu cha [Zallet](https://zcash.github.io/zallet/)
- [Zebra v8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)
