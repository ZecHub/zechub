# Saƙonnin jarida masu kariya ta sirri (Shielded Newsletters)


## Saita

 * node Zebrad yana gudana kuma ya daidaita gaba ɗaya tare da kunna RPC's kuma an saita shi ya yi amfani da cookies
 * zainod ya daidaita gaba ɗaya
 * Zallet an saita shi don gudanar da RPC's


### Fara Zallet

`./target/release/zallet -c /home/zktails/.zallet/zallet.toml start`

tare da fayil ɗin zallet.toml da aka saita

misalin toml:

```markdown
[builder]

trusted_confirmations = 1

untrusted_confirmations = 1

[builder.limits]

[consensus]

network = "main"

[database]

[external]

[features]

as_of_version = "0.0.0"

[features.deprecated]

[features.experimental]

#
[indexer]


validator_address = "127.0.0.1:8232"

# Enable validator RPC cookie authentication.
validator_cookie_auth = true

# Path to the validator cookie file.
validator_cookie_path = "/home/zktails/.cache/zebra/.cookie"


db_path = "/home/zktails/.cache/zaino"

[keystore]

require_backup = false

[note_management]

[rpc]

bind = ["127.0.0.1:8237"]
```


### toCurl.sh

`chmod +x toCurl.sh`

gyara madaidaicin tashar RPC (8232) ta zebrad sannan a saka sunan mai amfani da kalmar sirri daga cookie na zebrad


`__cookie__:yourpasswordhere`


### Gwada RPC

`./target/release/zallet -c /home/zktails/.zallet/zallet.toml rpc help`

Ya kamata ya fitar da

```bash
getrawtransaction
getwalletinfo
help
listaddresses
rpc.discover
stop
walletlock
walletpassphrase
z_getaddressforaccount
z_getnewaccount
z_getnotescount
z_getoperationresult
z_getoperationstatus
z_gettotalbalance
z_listaccounts
z_listoperationids
z_listunifiedreceivers
z_listunspent
z_recoveraccounts
z_sendmany
z_viewtransaction
```
Lura: ku tabbata kuna da kwafin fayil ɗin aiwatarwa na zallet a babban fayil ɗin da kuke gudanar da rubutun

### Gudanar da rubutun

`chmod +x ascii2hex hex2ascii shieldNewsletter.sh txBuilderFromFile.sh toCurl.sh`

Sabunta daoAddress.md da UA's ɗin da kuke son amfani da su

Buɗe txBuilderFromFile.sh sannan ku sabunta canjin “from” zuwa UA mai kuɗi da ke cikin wallet ɗinku na zallet

Sannan,

`./shieldNewsletter.sh yourNewsletterHere.md`
