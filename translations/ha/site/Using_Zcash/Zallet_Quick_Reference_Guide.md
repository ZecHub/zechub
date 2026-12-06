<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zallet_Quick_Reference_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zallet Jagorar Bayani Mai Sauri

## A Taƙaice

- Zallet wallet ne na full node Zcash da aka rubuta da Rust. Ya maye gurbin wallet ɗin da a da yake cikin zcashd.
- zcashd ya kai ƙarshen tallafinsa a ranar 18 ga Yuli, 2026, kuma yanzu ba ya aiki. Zebra ne ke kula da ɓangaren node; Zallet kuma ke kula da ɓangaren wallet.
- Kuna sarrafa Zallet daga layin umarni ta amfani da `zallet rpc <command>`, kamar yadda kuka saba amfani da `zcash-cli` a da.
- Kowace hujja bayan sunan umarni dole ta zama ingantaccen JSON, wato ƙimomin rubutu suna riƙe da alamomin zance biyu.
- Zallet yana cikin matakin beta. Umarnai na iya canzawa tsakanin sakin sigogi, kuma ba a riga an shigar da kowace zcashd RPC ba.

## Babban Bayani

Zallet yana samar da ayyukansa ta hanyar JSON-RPC, irin tsarin mu'amala da wallet ɗin zcashd ya yi amfani da shi. Duk abin da kuke son wallet ɗin ya yi — duba ma'auni, ƙirƙirar asusu, aika biyan kuɗi Mai kariya ta sirri — umarni ne da kuke aika wa `zallet rpc`.

Akwai bambance-bambuwa biyu da tsohuwar `zcash-cli` ɗabi'a kuma su ne ke haddasa mafi yawan kurakuran farko. Na farko, hujjoji dole su zama ingantaccen JSON maimakon rubutu marar tsari, don haka hujjar rubutu tana ɗauke da alamomin zance nata a cikin alamomin zance na shell. Na biyu, jerin umarnan da ake da su ya danganta da sigar beta da kuke aiki da ita, saboda haka jerin da ke cikin binary ɗinku ya fi kowace rubutacciyar shafi inganci, har da wannan shafin.

Don jera dukkan RPCs da ake da su:

```bash
zallet rpc help
```

Don samun cikakken taimako kan takamaiman RPC:

```bash
zallet rpc help '"<command>"'
```

> **Muhimmi:** Kowace hujja bayan sunan hanyar **dole ta zama ingantaccen JSON**.  
> Dole a rubuta ƙimomin rubutu kamar `"value"` (har da alamomin zance biyu).

## Kurakurai da Aka Fi Yi

- **Cire alamomin zance na ciki daga hujjojin rubutu.** `zallet rpc validateaddress u1abc...` ba zai yi aiki ba, domin adireshin dole ya zo a matsayin JSON. Dole a rubuta shi kamar `'"u1abc..."'`.
- **Zaton cewa kowace RPC tana nan.** Har yanzu ana ci gaba da shigar da su. Wasu hanyoyi suna aiki iri ɗaya, wasu na buƙatar amfani dabam, wasu kuma ba za a shigar da su ko kaɗan ba.
- **Ɗaukar wannan shafi a matsayin mafi inganci fiye da binary ɗinku.** Zallet yana cikin matakin beta kuma yana saurin canzawa. Idan umarni a nan bai yi aiki ba, duba `zallet rpc help` kafin ku ɗauka cewa akwai matsala.
- **Tunanin cewa Zallet node ne.** Shi ne rabin wallet na biyun. Zebra ne ke gudanar da node, kuma Zallet ke sadarwa da shi.

## Umarnin RPC

### decoderawtransaction

```bash
zallet rpc decoderawtransaction '"<hexstring>"'
```

| Siga        | Nau'i  | Ana buƙata | Bayani                       |
|-------------|--------|------------|------------------------------|
| hexstring   | string | eh         | Rubutun hex na mu'amalar kudi |

---

### decodescript

```bash
zallet rpc decodescript '"<hexstring>"'
```

| Siga        | Nau'i  | Ana buƙata | Bayani        |
|-------------|--------|------------|---------------|
| hexstring   | string | eh         | Hex na script |

---

### getrawtransaction

```bash
zallet rpc getrawtransaction '"<txid>"' [verbose] ['"<blockhash>"']
```

| Siga      | Nau'i  | Ana buƙata | Tsoho | Bayani                                      |
|-----------|--------|------------|-------|---------------------------------------------|
| txid      | string | eh         |       | ID na mu'amalar kudi                        |
| verbose   | number | a'a        | 0     | `0` = hex, marar sifili = abu na JSON      |
| blockhash | string | a'a        |       | Takaita bincike ga wannan tubalin bayanai    |

---

### getwalletinfo

```bash
zallet rpc getwalletinfo
```

Babu sigogi.

---

### getwalletstatus

```bash
zallet rpc getwalletstatus
```

Babu sigogi.

---

### listaddresses

```bash
zallet rpc listaddresses
```

Babu sigogi.

---

### rpc.discover

```bash
zallet rpc rpc.discover
```

Babu sigogi. Yana dawo da tsarin OpenRPC.

---

### stop

```bash
zallet rpc stop
```

Babu sigogi. (Regtest kawai)

---

### validateaddress

```bash
zallet rpc validateaddress '"<address>"'
```

| Siga    | Nau'i  | Ana buƙata | Bayani                         |
|---------|--------|------------|--------------------------------|
| address | string | eh         | Adireshin kuɗi na bayyane ga jama'a |

---

### verifymessage

```bash
zallet rpc verifymessage '"<address>"' '"<signature>"' '"<message>"'
```

| Siga      | Nau'i  | Ana buƙata | Bayani                 |
|-----------|--------|------------|------------------------|
| address   | string | eh         | Adireshin kuɗi na bayyane ga jama'a |
| signature | string | eh         | Tabbacin dijital na Base64 |
| message   | string | eh         | Saƙon asali            |

---

### walletlock

```bash
zallet rpc walletlock
```

Babu sigogi.

---

### walletpassphrase

```bash
zallet rpc walletpassphrase '"<passphrase>"' <timeout>
```

| Siga       | Nau'i  | Ana buƙata | Bayani                               |
|------------|--------|------------|--------------------------------------|
| passphrase | string | eh         | Kalmar sirrin wallet                 |
| timeout    | number | eh         | Daƙiƙun da wallet zai ci gaba da buɗe |

---

### z_converttex

```bash
zallet rpc z_converttex '"<transparent_address>"'
```

| Siga                | Nau'i  | Ana buƙata | Bayani                       |
|---------------------|--------|------------|------------------------------|
| transparent_address | string | eh         | Adireshin P2PKH da za a sauya |

---

### z_exportkey

```bash
zallet rpc z_exportkey '"<sapling_address>"'
```

| Siga    | Nau'i  | Ana buƙata | Bayani                                           |
|---------|--------|------------|--------------------------------------------------|
| address | string | eh         | Adireshin Sapling wanda za a fitar da maballin kashe kudi |

> Dole ne a buɗe wallet. Ana fitar da maballin kashe kudi na Sapling kawai.

---

### z_getaccount

```bash
zallet rpc z_getaccount '"<account_uuid>"'
```

| Siga         | Nau'i  | Ana buƙata | Bayani      |
|--------------|--------|------------|-------------|
| account_uuid | string | eh         | UUID na asusu |

---

### z_getaddressforaccount

```bash
zallet rpc z_getaddressforaccount <account> ['["p2pkh","sapling","orchard"]'] [<diversifier_index>]
```

| Siga              | Nau'i           | Ana buƙata | Bayani                                      |
|-------------------|-----------------|------------|---------------------------------------------|
| account           | string / number | eh         | UUID na asusu ko fihirisar asusu ZIP-32   |
| receiver_types    | array of string | a'a        | Nau'o'in masu karɓa da za a haɗa             |
| diversifier_index | number          | a'a        | Takamaiman fihirisar diversifier              |

---

### z_getbalanceforaccount

```bash
zallet rpc z_getbalanceforaccount <account> [<minconf>]
```

| Siga    | Nau'i           | Ana buƙata | Tsoho | Bayani                       |
|---------|-----------------|------------|-------|------------------------------|
| account | string / number | eh         |       | UUID na asusu ko fihirisar ZIP-32 |
| minconf | number          | a'a        | 1     | Mafi ƙarancin tabbaci         |

---

### z_getbalances

```bash
zallet rpc z_getbalances [<minconf>]
```

| Siga   | Nau'i  | Ana buƙata | Tsoho | Bayani                |
|--------|--------|------------|-------|-----------------------|
| minconf | number | a'a       | 1     | Mafi ƙarancin tabbaci |

---

### z_getnewaccount

```bash
zallet rpc z_getnewaccount '"<account_name>"' ['"<seedfp>"']
```

| Siga        | Nau'i  | Ana buƙata | Bayani                                  |
|-------------|--------|------------|-----------------------------------------|
| account_name | string | eh        | Sunan da mutum zai iya karantawa         |
| seedfp      | string | a'a        | Ana buƙata idan wallet yana da seed fiye da ɗaya |

---

### z_getnotescount

```bash
zallet rpc z_getnotescount [<minconf>] [<as_of_height>]
```

| Siga         | Nau'i  | Ana buƙata | Tsoho | Bayani                                  |
|--------------|--------|------------|-------|-----------------------------------------|
| minconf      | number | a'a        | 1     | Mafi ƙarancin tabbaci                   |
| as_of_height | number | a'a        |       | Yi tambaya bisa wannan tsayi (`-1` = ƙarshen sarkar) |

---

### z_getoperationresult

```bash
zallet rpc z_getoperationresult ['["opid1","opid2"]']
```

| Siga        | Nau'i            | Ana buƙata | Bayani                                  |
|-------------|------------------|------------|-----------------------------------------|
| operationid | array of string  | a'a        | ID ɗin ayyuka (a bar shi don duk waɗanda suka ƙare) |

---

### z_getoperationstatus

```bash
zallet rpc z_getoperationstatus ['["opid1","opid2"]']
```

| Siga        | Nau'i           | Ana buƙata | Bayani                       |
|-------------|-----------------|------------|------------------------------|
| operationid | array of string | a'a        | ID ɗin ayyuka (a bar shi don duka) |

---

### z_gettotalbalance

```bash
zallet rpc z_gettotalbalance [<minconf>] [<include_watchonly>]
```

| Siga              | Nau'i   | Ana buƙata | Tsoho | Bayani                    |
|-------------------|---------|------------|-------|---------------------------|
| minconf           | number  | a'a        | 1     | Mafi ƙarancin tabbaci      |
| include_watchonly | boolean | a'a        | false | Haɗa ma'aunan kallo-kawai  |

---

### z_importaddress

```bash
zallet rpc z_importaddress '"<account_uuid>"' '"<hex_data>"' [<rescan>]
```

| Siga      | Nau'i   | Ana buƙata | Tsoho | Bayani                          |
|-----------|---------|------------|-------|---------------------------------|
| account   | string  | eh         |       | UUID na asusu                   |
| hex_data  | string  | eh         |       | Maballin jama'a na hex ko redeem script |
| rescan    | boolean | a'a        | true  | Sake bincike bayan shigarwa     |

---

### z_importkey

```bash
zallet rpc z_importkey '"<key>"' ['"<rescan>"'] [<start_height>]
```

| Siga        | Nau'i  | Ana buƙata | Tsoho          | Bayani                         |
|-------------|--------|------------|----------------|--------------------------------|
| key         | string | eh         |                | Maballin kashe kudi mai faɗaɗɗe na Sapling |
| rescan      | string | a'a        | `"whenkeyisnew"` | `"yes"`, `"no"`, ko `"whenkeyisnew"` |
| start_height | number | a'a       | 0              | Tsayin fara sake bincike        |

---

### z_listaccounts

```bash
zallet rpc z_listaccounts [<include_addresses>]
```

| Siga             | Nau'i   | Ana buƙata | Tsoho | Bayani                                 |
|------------------|---------|------------|-------|----------------------------------------|
| include_addresses | boolean | a'a       | true  | Haka kuma dawo da adireshoshin kowane asusu |

---

### z_listoperationids

```bash
zallet rpc z_listoperationids ['"<status>"']
```

| Siga   | Nau'i  | Ana buƙata | Bayani                          |
|--------|--------|------------|---------------------------------|
| status | string | a'a        | Tace bisa matsayi (misali `"success"`) |

---

### z_listtransactions

```bash
zallet rpc z_listtransactions ['"<account_uuid>"'] [<start_height>] [<end_height>] [<offset>] [<limit>]
```

| Siga        | Nau'i  | Ana buƙata | Bayani                   |
|-------------|--------|------------|--------------------------|
| account_uuid | string | a'a       | Taƙaita ga asusu ɗaya     |
| start_height | number | a'a       | Iyakar ƙasa mai haɗawa    |
| end_height  | number | a'a        | Iyakar sama marar haɗawa |
| offset      | number | a'a        | Tsallake sakamako masu yawa haka |
| limit       | number | a'a        | Matsakaicin sakamakon da za a dawo da shi |

---

### z_listunifiedreceivers

```bash
zallet rpc z_listunifiedreceivers '"<unified_address>"'
```

| Siga            | Nau'i  | Ana buƙata | Bayani                       |
|-----------------|--------|------------|------------------------------|
| unified_address | string | eh         | Unified Address da za a duba |

---

### z_listunspent

```bash
zallet rpc z_listunspent [<minconf>] [<maxconf>] [<include_watchonly>] ['["addr1","addr2"]'] [<as_of_height>]
```

| Siga             | Nau'i           | Ana buƙata | Tsoho | Bayani                          |
|------------------|-----------------|------------|-------|---------------------------------|
| minconf          | number          | a'a        | 1     | Mafi ƙarancin tabbaci            |
| maxconf          | number          | a'a        | ∞     | Mafi yawan tabbaci               |
| include_watchonly | boolean         | a'a        | false | Haɗa abubuwan kallo-kawai         |
| addresses        | array of string | a'a        |       | Tace ta amfani da waɗannan adireshoshin |
| as_of_height     | number          | a'a        |       | Yi tambaya bisa wannan tsayi     |

---

### z_recoveraccounts

```bash
zallet rpc z_recoveraccounts '[{"name":"...","seedfp":"...","zip32_account_index":0,"birthday_height":123456}]'
```

| Siga     | Nau'i | Ana buƙata | Bayani                                                                    |
|----------|-------|------------|---------------------------------------------------------------------------|
| accounts | array | eh         | Jerin abubuwa: `name`, `seedfp`, `zip32_account_index`, `birthday_height` |

---

### z_sendmany

```bash
zallet rpc z_sendmany '"<fromaddress>"' '[{"address":"...","amount":1.23,"memo":"..."}]' [<minconf>] [null] ['"<privacy_policy>"']
```

| Siga          | Nau'i            | Ana buƙata | Tsoho           | Bayani                                            |
|---------------|------------------|------------|-----------------|---------------------------------------------------|
| fromaddress   | string           | eh         |                 | Adireshin tushe ko `"ANY_TADDR"`                         |
| amounts       | array of object  | eh         |                 | Masu karɓa (`address`, `amount`, da `memo` na zaɓi) |
| minconf       | number           | a'a        |                 | Mafi ƙarancin tabbaci                             |
| fee           | null             | a'a        |                 | Dole ne ya zama `null` (ZIP-317 kawai)           |
| privacy_policy | string          | a'a        | `"FullPrivacy"` | Rubutun manufar sirrin kudi                        |

---

### z_shieldcoinbase

```bash
zallet rpc z_shieldcoinbase '"<fromaddress_or_account_uuid>"' '"<toaddress>"' [null] [<limit>] ['"<memo_hex>"'] ['"<privacy_policy>"']
```

| Siga          | Nau'i  | Ana buƙata | Bayani                                      |
|---------------|--------|------------|---------------------------------------------|
| fromaddress   | string | eh         | Adireshin kuɗi na bayyane ga jama'a ko UUID na asusu |
| toaddress     | string | eh         | Wurin zuwa Mai kariya ta sirri              |
| fee           | null   | a'a        | Dole ne ya zama `null`                       |
| limit         | number | a'a        | Matsakaicin adadin UTXO na coinbase da za a kare |
| memo          | string | a'a        | Sakon sirri da aka rubuta a matsayin hex   |
| privacy_policy | string | a'a       | `AllowRevealedSenders` ko `AllowLinkingAccountAddresses` |

---

### z_viewtransaction

```bash
zallet rpc z_viewtransaction '"<txid>"'
```

| Siga | Nau'i  | Ana buƙata | Bayani          |
|------|--------|------------|-----------------|
| txid | string | eh         | ID na mu'amalar kudi |

---

## Shafuka Masu Alaƙa

- [Jagorar Hijira: zcashd zuwa Zebrad da Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) — mataki-mataki na ƙaura daga tsarin zcashd da ake da shi
- [Zebra Full Node](/zcash-tech/zebra-full-node) — aiwatar da node da Zallet ke aiki tare da shi
- [Full Nodes](/zcash-tech/full-nodes) — abin da gudanar da full node ya ƙunsa da dalilin da zai sa ku so samun ɗaya
- [Wallets](/using-zcash/wallets) — zaɓuɓɓukan wallet marasa nauyi idan full node ya fi abin da kuke buƙata
- [Mu'amalar kudi](/using-zcash/transactions) — yadda mu'amalar kudi Mai kariya ta sirri da ta bayyane ga jama'a suka bambanta
