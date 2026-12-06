<a href="https://github.com/zechub/zechub/edit/main/site/guides/Crosslink_Feature_Net.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ku shiga Crosslink Feature Net

## A taƙaice

- Feature Net ita ce cibiyar gwaji ta jama'a ta Shielded Labs don [Crosslink](/zcash-tech/crosslink-protocol), ƙa'idar ƙarshe da aka tsara wadda ke ƙara kulle kuɗin crypto domin samun lada kusa da Zcash's proof-of-work.
- Tana aiki da kuɗin gwaji, cTAZ. Babu abin da kuka yi a cikinta da zai motsa ko jefa ZEC na mainnet cikin haɗari.
- Manhajar kwamfuta guda ɗaya ce node, Mai hakar ma'adinan crypto, wallet da mai tabbatar da karshe. Tana haƙar cTAZ ta tsohuwa kuma tana da maballin gidan rabon kudin gwaji.
- Kullewa, cire kullewa da cire kuɗi suna aiki ne kawai a lokacin “Ranar Kulle Kuɗi”, wato rana 1 cikin kowane 3. Idan kun rasa ta, sai ku jira ta gaba.
- Don kulle kuɗi, ku liƙa asalin mai tabbatar da karshe kuma ku danna adadi. Wannan jagorar ta yi amfani da mai tabbatar da karshe na ZecHub a matsayin misali.
- Kiran RPC guda 2 suna nuna matsayin ku: `wallet_staking_positions` da `get_tfl_recency_status`.

*An gwada da Feature Net siga ta 14 a kan Windows 11 (siga ta 10.0.26200.9550), daga 8 zuwa 10 Oktoba 2026. Manhajar samfurin gwaji ce kuma tana canzawa da kowane sabon saki. Idan abin da kuka gani ya bambanta da wannan shafi, ku amince da abin da kuka gani a gwajin ku kuma ku buɗe PR.*

**Sabuntawa, 17 Nuwamba 2026: siga ta 14 ba za ta iya shiga Feature Net ba.** [Siga ta 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) (13 Oktoba) ta kawo sabunta dokokin Zcash a tsayin PoW na 55,296. Tun daga [siga ta 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), “kowace siga tana daina aiki bayan makonni 2 da fitowarta”, kuma Shielded Labs na shirin sakin sabuwar siga kowane mako. [Siga ta 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 Nuwamba) ta kawo wani sabunta dokokin Zcash a tsayin PoW na 165,000. Sabuwar sigar da aka fitar a lokacin rubuta wannan sanarwa ita ce [siga ta 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 Nuwamba 2026): ba za ta iya sadarwa da nodes na siga ta 17 ba, tana ɗauke da sabunta dokokin Zcash a tubalin bayanai na 189,000, kuma za ta daina aiki a tubalin bayanai na 212,568, kusan 30 Nuwamba. Ku sauke [sabuwar sigar](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest), ba siga ta 14 ba. Ba a sake gwada matakan da ke ƙasa a kanta ba. An san bambance-bambance 2: sunayen fayiloli sun canza, kuma RPC na kulle kuɗi yanzu shi ne `wallet_staking_action` (duba [Sunan RPC guda ɗaya da ya kamata a lura da shi](#one-rpc-name-to-watch)).

## Mene ne Feature Net

Crosslink shawara ce, ba wani ɓangare na Zcash a yau ba. FAQ na Shielded Labs' [Crosslink](https://shieldedlabs.net/crosslink-faq/) ya ce “dole ne ta bi tsarin tsarin tafiyar da mulki na yau da kullum na Zcash” kafin ta isa mainnet. Shafin [Crosslink Protocol](/zcash-tech/crosslink-protocol) ya yi bayanin ƙirar.

Don gwada ƙirar tare da masu amfani na gaske, Shielded Labs yana gudanar da abin da yake kira [cibiyoyin fasali masu ƙarfafa gwiwa](https://shieldedlabs.net/crosslink-incentivized-feature-nets/): “jerin cibiyoyin gwaji masu ƙarfafa gwiwa”. Akwai matsayi 3 a cibiyar, kuma manhajar kwamfuta za ta iya yin dukkan su:

| Matsayi | Abin da yake yi |
|---|---|
| Mai hakar ma'adinan crypto | Yana samar da tubalan bayanai na proof-of-work, kamar yadda yake a Zcash a yau |
| Mai kulle kuɗi | Yana kulle cTAZ a cikin kaddarar crypto da aka kulle don wakilci, sannan ya danganta ta da mai tabbatar da karshe |
| Mai tabbatar da karshe | Yana kaɗa ƙuri'ar tabbatar da tubalan bayanai. Ƙarfin ƙuri'arsa ya dogara da kuɗin da aka wakilta masa |

Ma'ajiyar lambar da ke bayan wannan tana farawa da sanarwar da ya dace a karanta kafin a girka komai: “an ƙirƙire ta ne don tabbatar da ra'ayoyi, ba don nuna ingancin aikin samarwa ba” kuma “ba lambar da aka shirya don amfani a samarwa ba” ([README](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/README.md)). Ku gudanar da ita a kwamfutar da wannan zai yiwu.

### Abin da siga ta 14 ta canza

[Siga ta 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14) ta fito a 1 Oktoba 2026. Cibiyar ta fara da proof-of-work kawai, sannan ta kunna Crosslink a matakai 3 ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/librustzcash/zcash_primitives/src/bft.rs#L546-L555), an kuma nuna su a [ctaz.cash](https://ctaz.cash/v14)):

| Tubalin bayanai | Abin da ke faruwa |
|---|---|
| 20,736 | An buɗe kulle kuɗi |
| 34,560 | An zaɓi jerin farko na masu tabbatar da karshe daga kuɗin da aka kulle a kan chain |
| 36,288 | An fara tabbatarwa ta ƙarshe ta BFT, tare da ladan kulle kuɗi |

Ana fara bayar da ladan kulle kuɗi a tubalin bayanai na ƙarshe cikin waɗannan. Kuɗin da aka kulle kafin wannan lokacin ba ya samun lada har sai lokacin ya yi ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-chain/src/parameters/network/subsidy.rs#L487-L508)).

A wannan sakin sigar an kuma rage jerin masu aiki zuwa masu tabbatar da karshe 12 da suka fi kowa kuɗin da aka kulle ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/librustzcash/zcash_primitives/src/bft.rs#L884)), kuma a cewar bayanan sakin sigar, an ba su kwamishan: “Kashi 10% na duk ladan PoS da ke cikin tubalin bayanai yana zuwa ga waɗannan kwamishan, yayin da ake raba kashi 90% ga duk kaddarorin crypto da aka kulle domin samun lada”.

### cTAZ da ZEC na gaske

cTAZ (“Crosslink TAZ”) kuɗin gwaji ne na Feature Net. Kuna kulle cTAZ, ba ZEC ba.

Ana samun ZEC na gaske ne kawai a ƙarshe. Shielded Labs ya ware [500 ZEC](https://shieldedlabs.net/crosslink-incentivized-feature-nets/) don cibiyoyin fasali, kuma bayanan sakin siga na [](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14) sun ce za a biya su “gwargwadon rabon da ya dace bisa adadin cTAZ da kowane mai shiga ya samu ta hanyar hakar kudaden dijital ko kulle kuɗi domin samun lada”. Abubuwa 2 da za a lura da su:

- **Kuɗin gidan rabon gwaji ba ya ƙirguwa.** cTAZ da aka ba ku, daga gidan rabon kudin gwaji ko wani, ba ya samun komai idan yana zaune a wallet ɗinku. Ladan tubalin bayanai daga hakar kudaden dijital da kuma kulle kuɗi domin samun lada ne kawai ake ƙirgawa.
- **Sai an nemi biyan kuɗi, ba a biya kai tsaye ba.** Shielded Labs yana sanar da kowane zagaye a cikin [zaren tattaunawar dandalin](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210). Don Zagaye na 2, ya nemi mahalarta su aika da viewing key na wallet ɗinsu da adireshin karbar kudi na mainnet kafin 4 Oktoba 2026 ([saƙo na 94](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210/94)). An sanar da cibiyar da siga ta 14 ke gudanarwa, wadda wannan jagorar ta shiga, a matsayin Zagaye na 3 ([saƙo na 101](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210/101)).

## Kafin ku fara

- **Kwamfuta da za ku iya barin tana aiki.** Siga ta 14 tana da ginin manhaja na Windows, macOS, Ubuntu da Arch Linux. Siga ta 17 da ta 18 suna da ginin manhaja na Windows, macOS da Ubuntu. An gudanar da wannan jagorar a kan Windows, a kwamfuta mai na'urar sarrafa bayanai ta Intel Core i5-8350U.
- **Ranar Kulle Kuɗi.** Ku duba lokacin buɗewar rana ta gaba kafin ku shirya komai. [Shafin takaitaccen bayanai na Staker Space](https://crosslink.staker.space/) yana ƙirga lokacin da ya rage.
- **Babu wani abu.** Babu ZEC, babu asusu, kuma babu rajista.

## Mataki na 1: Sauke manhajar kuma ku duba fayil ɗin

1. Ku buɗe [sabuwar sigar](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest) sannan ku gangara zuwa **Assets**. An gudanar da wannan jagorar da [sakin siga ta 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), wadda ba za ta iya shiga cibiyar ba yanzu.
2. Ku sauke fayil ɗin da ya dace da tsarinku. A kan Windows ƙarshensa yana da `_win32.exe`: `zebrad_v14_win32.exe` a gwajin da ke ƙasa, `zebra-crosslink_v18_win32.exe` don siga ta 18. Ku yi amfani da sunan fayil ɗinku da digest ɗinsa a umarnin da ke gaba.
3. Ku kwatanta SHA-256 na fayil ɗin da digest ɗin da GitHub ya nuna kusa da wannan kadara.

A kan Windows, a cikin PowerShell:

```powershell
Get-FileHash .\zebrad_v14_win32.exe -Algorithm SHA256 | Format-List
```

```text
Algorithm : SHA256
Hash      : 1D464E31CCC110E175D45E3EDC0B7FB0B9583ACC996E99F4398F390EC111297E
Path      : C:\crosslink\zebrad_v14_win32.exe
```

Digest ɗin da GitHub ya nuna wa wannan fayil shi ne `1d464e31ccc110e175d45e3edc0b7fb0b9583acc996e99f4398f390ec111297e`. Ba a bambanta haruffan manya da ƙanana a lambar hex, don haka manyan haruffan da ke sama sun dace. Don ku bar harsashin umarni ya kwatanta maimakon idanunku:

```powershell
$expected = "1d464e31ccc110e175d45e3edc0b7fb0b9583acc996e99f4398f390ec111297e"
$actual = (Get-FileHash .\zebrad_v14_win32.exe -Algorithm SHA256).Hash.ToLower()
if ($actual -eq $expected) { "OK" } else { "MISMATCH" }
```

```text
OK
```

Ku san abin da wannan dubawa ke tabbatarwa. Sakin sigar ba shi da tabbaci na sa hannu, don haka hash ɗin da ya dace yana nuna cewa saukarwar ta cika kuma ita ce fayil ɗin da GitHub ke bayarwa. Ba ya nuna wanda ya gina ta. [Tabbatar da Sakin Siga na Zcash](/guides/verifying-zcash-releases) ya bayyana bambancin.

## Mataki na 2: Fara node ɗin kuma ku bar shi ya daidaita

Ku fara manhajar daga tashar umarni domin saƙonnin farawarta su ci gaba da bayyana a kan allo. Ku yi amfani da taga ta PowerShell ta yau da kullum, ba wadda kuka buɗe da “Run as administrator” ba: wannan manhajar samfurin gwaji ce marar sa hannu, kuma ba ta buƙatar haƙƙin mai gudanarwa.

```powershell
.\zebrad_v14_win32.exe
```

Wani taga mai taken “Zcash Crosslink Mai zana hotan bayanai” zai buɗe. Wallet yana hagu, tare da shafukan **Your Wallet** da **Faucet Wallet**; ana zana chain a tsakiya, sannan an jera masu tabbatar da karshe a dama. Tashar umarni tana ci gaba da nuna log ɗin node. Ku bar tagogin biyu a buɗe yayin da kuke amfani da cibiyar.

Bayanan sakin sigar suna da hanyar haɗin [bidiyon girka Windows](https://www.youtube.com/watch?v=cO-5Oa4B1Tk).

Manhajar tana adana bayananta a babban fayil ɗin cache: `%LOCALAPPDATA%\zebra` a kan Windows, `~/.cache/zebra` a kan Linux, da `~/Library/Caches/zebra` a kan macOS, bisa ga bayanan sakin sigar.

**Ku ɓoye sirrin ku.** Wannan babban fayil yana ɗauke da fayil mai suna `secret.seed`. Manhajar tana ƙirƙirar sa a farkon farawa ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebrad/src/commands/start.rs#L280-L305)), kuma tana ƙirƙirar wallet ɗinku da asalin mai tabbatar da karshe daga gare shi ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebrad/src/commands/start.rs#L625-L626)). Manhajar tana da maballin **Copy Seed** wanda ke saka wannan sirri a allon kwafi ma. Duk wanda yake da ɗayansu zai iya sarrafa wallet ɗinku. Kada ku taɓa liƙa su a hira, saƙon dandalin tattaunawa ko hoton allo.

### Yadda za ku san cewa daidaitawa ta kammala

Bayanan sakin sigar sun ce “babu ginannen sa ido da ke nuna kusancin ku da saman cibiyar yayin da kuke daidaitawa”. Siga ta 14 tana da wasu alamomi: menu na saukewa na **Network Info** a saman taga yana da layukan PoW Height, Wallet Sync da Blocks Behind Known PoW ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-gui/src/ui.rs#L4362-L4373)). Ku kwatanta tsayin ku da wanda ke kan [Staker Space](https://crosslink.staker.space/) ko [ctaz.cash](https://ctaz.cash/).

Node ɗin yana amsa ta RPC ma:

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:8232 -Method Post -ContentType 'application/json' -Body '{"jsonrpc":"2.0","method":"getblockcount","params":[],"id":1}' | ConvertTo-Json -Depth 20
```

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "result":  36490
}
```

Tashar RPC `127.0.0.1:8232` a buɗe take ta tsohuwa a wannan gini kuma ba ta buƙatar kalmar sirri ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebrad/src/config.rs#L333-L337)). Tana sauraro ne a kwamfutarku kawai, kuma duk wani shiri da ke gudana a wannan kwamfutar zai iya kiranta.

A wannan gwajin, daidaitawar farko daga tubalin bayanai na 0 zuwa saman cibiyar a kusan tubalin bayanai na 28,400 ta ɗauki kusan mintuna 50.

**Bayan sake farawa, ma'aunin kuɗinku yana nuna sifili na ɗan lokaci.** A duk lokacin da manhajar ta fara, tana sake gina wallet daga `secret.seed` kuma ta sake bincika chain tun daga tubalin bayanai na 0 ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L3609-L3623)). Har sai binciken ya kai ga mu'amalar kudi ɗinku, kuɗin wallet da kuɗin da kuka kulle suna bayyana a matsayin 0. A wannan gwajin sun dawo bayan kusan mintuna 15 da sake farawa. Ana sake bincika wallet na gidan rabon kudin gwaji haka nan ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L3588)), kuma yayin binciken, shafin Faucet Wallet ya nuna kuɗi da yawa sosai. Ku yi watsi da dukansu har sai Wallet Sync ya kammala.

## Mataki na 3: Samun cTAZ

### Ku haƙa shi

Bisa ga bayanan sakin sigar, manhajar tana fara hakar kuɗi ta CPU zuwa wallet ɗinku da zarar daidaitawa ta kammala. Ba sai kun kunna komai ba. Kuɗin da aka haƙa suna zuwa adireshin karbar kudi na bayyane na wallet ɗinku ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebrad/src/commands/start.rs#L349-L355)).

Ko za ta nemo tubalin bayanai kuwa, wani batu ne dabam. Bayanan sun yi gargaɗin cewa “wasu da ke haƙa da sauri na iya fin ku, don haka babu tabbacin nasara”. Mai hakar ma'adinan da aka gina a ciki yana amfani da zaren CPU guda 1 ta tsohuwa ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-rpc/src/config/mining.rs#L97-L100)).

Don amfani da ƙarin zare, ku saita canjin muhalli a taga ɗin PowerShell ɗaya kafin ku fara manhajar ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebrad/src/config.rs#L109-L128)). Wannan gwajin ya yi amfani da zare 4:

```powershell
$env:ZEBRA_MINING__INTERNAL_MINER_THREADS = "4"
.\zebrad_v14_win32.exe
```

Canjin yana aiki ne muddin wannan taga tana buɗe. Da zarar an saita shi, ma'aunin na'urar sarrafa bayanai na Windows ya nuna node ɗin yana amfani da ƙarfin na'urori 4 zuwa 5, bisa kaso na na'urar sarrafa bayanai ɗaya mai ma'ana:

```powershell
(Get-Counter '\Process(zebrad_v14_win32)\% Processor Time' -SampleInterval 2 -MaxSamples 3).CounterSamples.CookedValue
```

```text
506.362346582771
509.688760671639
505.957457577538
```

Sakamakon: kwamfuta mai Intel Core i5-8350U, tana haƙa da zare 4 daga farkon 8 Oktoba zuwa yammacin 9 Oktoba, ba ta sami tubalin bayanai ko ɗaya ba.

### Ko ku yi amfani da gidan rabon kudin gwaji

Manhajar tana da maballin **Receive cTAZ** a ƙasan dama. A lambar siga ta 14, danna sau ɗaya yana aika cTAZ 0.5 daga wallet na gidan rabon kudin gwaji zuwa naku ([adadi](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L3073), [aika](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L5018-L5021)). Gidan rabon kudin gwaji wallet guda ɗaya ne da kowane kwafin manhajar ya ƙunsa ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L3579-L3583)), kuma shafin **Faucet Wallet** yana nuna ma'aunin kuɗinsa.

Maballin yana kashewa sai idan gidan rabon kudin gwaji yana da fiye da cTAZ 5.01 a cikin kuɗin sirri ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-gui/src/ui.rs#L3975-L3989)). Shafin yana ƙirga kuɗin da aka haƙa na gidan rabon kudin gwaji ma, waɗanda ake mayar da su kuɗin sirri ne kawai idan sun kai daidai cTAZ 10 tare da kudin sarrafa mu'amalar ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L4880-L4884)). Saboda haka, shafin na iya nuna kuɗi da yawa yayin da maballin yake a kashe. A wannan gwajin, maballin ya ci gaba da zama a kashe a 8 da 9 Oktoba. Idan aka ɗora siginan linzamin a kansa, an nuna “The faucet is mining more funds.”, yayin da shafin ya nuna cTAZ 14.74695.

**Idan maballin ya yi launin toka, ku tambayi node ɗinku.** Node ɗin yana da hanyar neman kuɗin gidan rabon kudin gwaji, `requestfaucetdonation` ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-rpc/src/methods.rs#L314-L315)), wadda ba ta amfani da ƙa'idar cTAZ 5.01 ta maballin. Ku saka adireshinku a madadin `YOUR_ADDRESS` (shi ne filin `address` na `wallet_spendable_funds`, a ƙasa):

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:8232 -Method Post -ContentType 'application/json' -Body '{"jsonrpc":"2.0","method":"requestfaucetdonation","params":[{"address":"YOUR_ADDRESS"}],"id":1}' | ConvertTo-Json -Depth 20
```

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "result":  {
                   "amount":  50000000
               }
}
```

Wannan amsa tana nufin an saka buƙatar cikin jerin jira, ba an aika kuɗin ba. A wannan gwajin an haƙa cTAZ 0.5 na gidan rabon kudin gwaji a tubalin bayanai na 33,306, kuma ana iya kashe shi a tubalin bayanai na 33,322. Ku nema sau ɗaya: an raba gidan rabon kudin gwaji, kuma an ƙi buƙata ta biyu don adireshi ɗaya muddin ta farko tana jiran aiwatarwa ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L3553)).

### Ko ku roƙi wani mahalarci

Duk wanda ke cikin cibiyar zai iya aiko muku da cTAZ ta maballin **Send** na manhajar. A wannan gwajin wani mahalarci ya aiko da cTAZ 31. Sun bayyana a matsayin “Received” tare da bayanin “send from user wallet”, wanda shi ne bayanin da maballin Send na manhajar ke liƙawa ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L5036)). Ku nema a cikin [zaren tattaunawar dandalin](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210), kuma ku bayar da adireshin karbar kudi ɗinku kawai.

Kuɗin gidan rabon kudin gwaji da kyaututtuka sun isa don koyon yadda ake kulle kuɗi. Ba sa ƙirguwa cikin ladar ZEC.

### Duba abin da za ku iya kashewa

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:8232 -Method Post -ContentType 'application/json' -Body '{"jsonrpc":"2.0","method":"wallet_spendable_funds","params":[],"id":1}' | ConvertTo-Json -Depth 20
```

Wannan ita ce amsar bayan cTAZ 0.5 na gidan rabon kudin gwaji ya iso, tare da rage tsawon adireshin:

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "result":  {
                   "address":  "utest1vqszm53j...mqmdj",
                   "committed_zats":  0,
                   "pending_zats":  0,
                   "spendable_zats":  50000000,
                   "tip_height":  33322,
                   "unshielded_zats":  0
               }
}
```

Ana nuna adadi da zatoshis: 100,000,000 suna yin cTAZ 1. Kuɗin sirri na buƙatar tabbaci 3 kafin a ƙirga su a matsayin kuɗin da za a iya kashewa ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-rpc/src/methods.rs#L621-L634)). Kuɗin gidan rabon kudin gwaji da na sauran mahalarta suna shiga `spendable_zats`. Kuɗin da aka haƙa na bayyane ne ga jama'a, don haka suna shiga `unshielded_zats` ([tushen](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L4659)).

Bayan tubalin bayanai 1 da aka samar bayan kulle kuɗi a karo na biyu a wannan gwajin, sauran ma'aunin kuɗin ya bayyana a ƙarƙashin `pending_zats`. Bayan wasu tubalan bayanai kaɗan, an sake iya kashe kuɗin.

## Mataki na 4: Kulle kuɗi ga mai tabbatarwa na ƙarshe

### Jira ranar kulle kuɗi

Ana karɓar kulle kuɗi, cire kulle, da cire kuɗi ne kawai a lokacin

```text
block height mod 10,368 < 3,456
```

wadda take da tubalan bayanai 3,456 a farkon kowane tubalan bayanai 10,368. Idan aka yi la’akari da burin samar da tubalin bayanai kowane daƙiƙa 25 a cibiyar sadarwar, wannan yana nufin kwana 1 cikin kowane 3 ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/librustzcash/zcash_primitives/src/transaction/mod.rs#L1540-L1547)). Tagogin farko na sigar 14 suna buɗewa a tubalan bayanai 20,736, 31,104, 41,472 da 51,840.

A cewar bayanan sakin sigar, manhajar tana sanar da farkon da ƙarshen kowace ranar kulle kuɗi. A wannan gwajin, jerin tubalan bayanai ya nuna layi ja mai cewa "* STAKING DAY END *" tsakanin tubalan bayanai 34,559 da 34,560.

**Bayanan sakin sigar sun faɗi abubuwa biyu.** Jerin canje-canjen ya ce “~kwana 1 ga ranar kulle kuɗi da ~kwana 3 ga zagayowar kulle kuɗi”, wanda ya yi daidai da lambar shirin. A ƙasa da haka, wani sashe da aka ɗauko daga kakar wasa ta 1 har yanzu yana cewa ranar kulle kuɗi tana farawa duk bayan tubalan bayanai 150 kuma tana ɗaukar 70. Bi na farko. Layin ƙarshen da ke sama yana nan a inda ƙa’idar farko ta rufe tagar (34,560 mod 10,368 = 3,456); a ƙarƙashin ƙa’ida ta biyu, tubalin bayanai 34,560 zai kasance cikin taga.

### Zaɓi mai tabbatarwa na ƙarshe

Ana gane mai tabbatarwa na ƙarshe da sunansa na musamman, wata jumla da take farawa da `zfinv1`. ZecHub tana wallafa sunan musamman na mai tabbatarwa na ƙarshe da take gudanarwa a cikin [`zechub_validator_crosslink.json`](https://github.com/ZecHub/zechub/blob/main/zechub_validator_crosslink.json):

```text
zfinv1j65qJgeSId7ssZk6a71NvQG2KjD5hfJCYxWkCSPvQSmwibffVw52UYU72wKbrEL0-cw-C4PQoO5IlLgbsgA3q_Gf1mzYIKcnixNP9XXVgphIDuLI6RBMhjFfYWyzp4YN
```

Kwafi suna na musamman daga tushen da kuka amince da shi. A cewar bayanan sakin sigar, manhajar tana kuma jera masu tabbatarwa na ƙarshe a ɓangaren dama, tare da alamar kwafi a gefen hagu na kowannensu.

Bayan kun kulle kuɗi, tarihin wallet da RPC suna nuna mai tabbatarwa na ƙarshe ta amfani da maɓallin hex maimakon sunanta na musamman. Ga mai tabbatarwa na ƙarshe na ZecHub, wannan maɓalli shi ne `2941ef23...266aae8f`.

Ku zaɓi mai tabbatarwa na ƙarshe da kuka amince da shi. Tsarin ba shi da hukuncin ƙona kuɗi ta atomatik, amma yana ba da damar “rarrabuwar sarka mai tsauri da masu amfani suka tsara, wadda ke ƙona duk kuɗin kulle da aka wakilta ga wani takamaiman mai tabbatarwa na ƙarshe” ([Crosslink littafin ƙira](https://shieldedlabs.github.io/crosslink_book/branches/main/crosslink-design-overview-20260914.html)).

Zaɓin yana kuma yanke shawarar wanda zai kaɗa ƙuri’a. Kowace kaddarar crypto da ke aiki tana samun rabonta na ladan kulle kuɗi. Idan mai tabbatarwa na ƙarshe da aka zaɓa yana cikin 12 ɗin da ke jerin, kashi ɗaya cikin goma na wannan rabon yana zuwa ga mai tabbatarwa a matsayin kwamishan. Kaddarar crypto da aka nufa ga mai tabbatarwa na ƙarshe da ba ya cikin 12 ɗin tana riƙe da cikakken rabonta, amma mai tabbatarwar ba zai kaɗa ƙuri’a ba ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-state/src/service.rs#L2063-L2079)).

### Kulle kuɗi

1. Kwafi sunan musamman na mai tabbatarwa na ƙarshe.
2. A shafin **Your Wallet**, danna **Stake**.
3. Danna **Paste Identity**. Layin da ke sama da maballin zai canza ya nuna haruffan farko da na ƙarshe na sunan musamman, `[zfinv1j6..YWyzp4YN]` ga na ZecHub. Ku duba kafin ku ci gaba.
4. Danna adadi. Ana ba da adadin kuɗi a matakai ƙayyadaddu; mafi ƙanƙanta shi ne 0.01 cTAZ, kuma adadin da ma’aunin kuɗinku ya isa kawai ake haskakawa. Da 0.5 cTAZ, +0.01 cTAZ da +0.1 cTAZ sun kasance.

**Babu abin da ke tambayar ku ku tabbatar, kuma kamar babu abin da ya faru.** A wannan gwajin, ga yadda mai gwajin ya faɗa: “Na danna sau ɗaya, babu abin da ya faru, kawai sai ya koma launin toka sannan ya sake haskakawa.” An riga an kulle kuɗin. Tarihin wallet ya nuna “Staked @ 33334 to 2941ef23..266aae8f”, kuɗin sarrafa mu’amalar ya kasance 0.00015 cTAZ, kuma wallet ya nuna 0.010 cTAZ an kulle. Wani kulle kuɗi na biyu bayan ƴan mintuna ya ƙirƙiri wata kaddarar crypto ta biyu, a tubalin bayanai 33,348.

Kowace kulle kuɗi tana ƙirƙirar nata kaddarar wakilci. An tsara ƙayyadaddun adadin kuɗi da ranar kulle kuɗi ne domin kare sirri: suna sa ya fi wahala a gane kuɗin kulle na mutum ɗaya daga na wani.

## Mataki na 5: Duba matsayin ku

### Kaddarorin crypto ɗinku

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:8232 -Method Post -ContentType 'application/json' -Body '{"jsonrpc":"2.0","method":"wallet_staking_positions","params":[],"id":1}' | ConvertTo-Json -Depth 20
```

Wannan ita ce amsar da aka samu a tubalin bayanai 36,490, kwana biyu bayan kulle kuɗi:

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "result":  {
                   "active":  {
                                  "2941ef2309a4156342f285f9302ab601bd4dbd6b3a99b1ecde219207266aae8f":  [
                                                                                                           {
                                                                                                               "create_height":  33334,
                                                                                                               "create_txid":  "6824b24834eb8ca13befb3a817765e512fd25132166f0b38ad096503c4fc5a35",
                                                                                                               "initial_val":  1000000,
                                                                                                               "latest_val":  1003451,
                                                                                                               "pk":  "128a0ae7fef05e338d6b613939a45cb7773d8e9c98915cadef6fffa898f4e28d"
                                                                                                           },
                                                                                                           {
                                                                                                               "create_height":  33348,
                                                                                                               "create_txid":  "f4d932738ef4104b8663f21e5666e60a0236b117a7883391e9870a0029d25ba2",
                                                                                                               "initial_val":  1000000,
                                                                                                               "latest_val":  1003451,
                                                                                                               "pk":  "f113e0c15eaf6e89621314d88ed15d9fb035a5afeee4606af7173f9d60c48c0c"
                                                                                                           }
                                                                                                       ]
                              },
                   "withdrawable":  [

                                    ]
               }
}
```

Kiran ba ya buƙatar sigogi. Yana dawo da kaddarorin crypto ɗinku masu aiki, waɗanda aka jera ƙarƙashin maɓallin mai tabbatarwa na ƙarshe da kowannensu ke tallafawa, da kuma kaddarorin da aka gama cire kulle kuma za a iya cire su. Kowace kaddara tana nuna adadin da aka kulle (`initial_val`), darajarta ta yanzu (`latest_val`), da mu’amalar kuɗi da tsayin tubalin bayanai da suka ƙirƙire ta. Ana ƙara lada a cikin kaddarar kanta: a tubalin bayanai 36,490 kowace kaddara mai zatoshi 1,000,000 ta ƙaru zuwa 1,003,451.

**Tagar Edit Stake tana nuna kowace kaddara girma sau goma fiye da kima.** A wannan gwajin, kowace kaddara ta 0.01 cTAZ ta nuna 0.100 cTAZ a layinta, sannan ta nuna 0.1003536 cTAZ bayan an fara samun lada; amma jimillar da ke sama da layukan (0.020 cTAZ, daga baya 0.02007 cTAZ) ta yi daidai da RPC. Ku bi jimillar da RPC.

Tagar ɗaya ta sanya alamar gargaɗi mai siffar alwatika kusa da mai tabbatarwa na ƙarshe, kafin da bayan fara kammala tubalan bayanai. A lambar shirin, wannan alama tana nufin manhajarku ba ta ƙirga mai tabbatarwa na ƙarshe a matsayin mai aiki a kan layi ba; mai aiki a kan layi yana samun alamar Wi-Fi maimakon haka ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-gui/src/ui.rs#L2646-L2648)). Kaddarorin crypto sun ci gaba da samun lada duk da haka.

### Masu tabbatarwa na ƙarshe

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:8232 -Method Post -ContentType 'application/json' -Body '{"jsonrpc":"2.0","method":"get_tfl_recency_status","params":[],"id":1}' | ConvertTo-Json -Depth 20
```

A cewar bayanan sakin sigar, wannan yana bayar da rahoton matsayin node ɗinku a tsarin kaɗa ƙuri’a, da lokacin da node ɗinku ya ji labari daga kowane mai tabbatarwa na ƙarshe a ƙarshe, da yadda yake kaɗa ƙuri’a.

Kafin tubalin bayanai 36,288, duk filayen suna da sifili kuma jerin babu komai. Wannan ita ce amsar da aka samu a tubalin bayanai 33,354:

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "result":  {
                   "now_utc":  0,
                   "my_height":  0,
                   "my_round":  0,
                   "my_step":  0,
                   "my_locked_round":  0,
                   "my_valid_round":  0,
                   "finalizer_statuses":  [

                                          ]
               }
}
```

Bayan an fara kammala tubalan bayanai, jerin yana ƙunshe da masu tabbatarwa na ƙarshe da ke cikin jerin. A tubalin bayanai 36,490, akwai 12, ciki har da na ZecHub `2941ef23...`, wanda ya yi daidai da iyakar jerin masu tabbatarwa 12. Wannan shi ne farkon amsar, an yanke bayan shigarwa ta farko:

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "result":  {
                   "now_utc":  1791628531,
                   "my_height":  8,
                   "my_round":  0,
                   "my_step":  0,
                   "my_locked_round":  -1,
                   "my_valid_round":  -1,
                   "finalizer_statuses":  [
                                              [
                                                  "8239a79bc2f224f9f2a276a1050ec9945866253be7da4bdf27c4186c8e588dee",
                                                  {
                                                      "no_yes_votes_in_my_height":  [
                                                                                        [
                                                                                            0,
                                                                                            0
                                                                                        ],
                                                                                        [
                                                                                            0,
                                                                                            0
                                                                                        ]
                                                                                    ],
                                                      "highest_round_vote":  0,
                                                      "last_seen_new_info_utc":  0,
                                                      "last_direct_connection_utc":  null
                                                  }
                                              ],
```

Bayan ƴan mintuna, ɓangaren dama na manhajar ya nuna “Finalizers (23)”.

### A kan Linux da macOS

[source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-rpc/src/methods.rs#L602-L610) yana bayar da kiran a sigar `curl`. Ku canza sunan hanyar kiran don sauran kiran. Ba a gudanar da wannan sigar don wannan jagorar ba:

```bash
curl -X POST -H "Content-Type: application/json" -d \
'{ "jsonrpc": "2.0", "method": "get_tfl_recency_status", "params": [], "id": 1 }' \
http://127.0.0.1:8232
```

A kan Linux, bayanan sakin sigar sun ce mai yiwuwa sai kun shigar da `xclip` kafin kwafi da liƙawa su yi aiki a manhajar.

### Sunan RPC guda ɗaya da ya kamata a kula da shi

Bayanan sakin sigar 14 sun bayyana kiran kulle kuɗi mai suna `wallet_staking_action` wanda ke karɓar wani abu. Lambar shirin ta sigar 14 ba ta da wata hanya mai wannan suna, kuma a wannan gwajin node ɗin ya amsa:

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "error":  {
                  "code":  -32601,
                  "message":  "Method not found"
              }
}
```

Hanyar kulle kuɗin da ya yi rajista ita ce [`staking_command`](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-rpc/src/methods.rs#L418-L420), wadda take karɓar jumla guda mai riƙe da buƙatar a matsayin JSON, tare da ba da mai tabbatarwa na ƙarshe ta amfani da sunanta na musamman na `zfinv1` ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-crosslink/src/lib.rs#L750-L760)). Ba a gwada ta don wannan jagorar ba.

**An canza bayan sigar 14.** Daga sigar 15 zuwa gaba, node ɗin yana yin rajistar `wallet_staking_action` kuma ba ya da `staking_command` ([lambar shirin ta sigar 18](https://github.com/ShieldedLabs/crosslink_monolith/blob/v18/zebra-crosslink/zebra-rpc/src/methods.rs#L620-L622)). Yana karɓar abu guda mai ɗauke da ɗaya daga cikin tsare-tsare huɗu kacal, `CreateNewDelegationBond`, `RetargetDelegationBond`, `BeginDelegationUnbonding` ko `WithdrawDelegationBond`, kuma ana ba da mai tabbatarwa na ƙarshe ta amfani da maɓallin hex mai haruffa 64 ([bayanan sakin sigar 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15)). Daga tubalin bayanai 189,000, kowane aikin kulle kuɗi yana kuma bayyana sigar da kaddarar ke da ita a yanzu; saboda haka, ana ƙin aikin da aka gina bisa tsohuwar sigar kaddara, kuma wallet dole ne su gudanar da sigar 18 ([bayanan sakin sigar 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18)). Ba a gwada wannan hanyar don jagorar nan ma ba.

## Cire kulle da cire kuɗi

Ba za a iya soke kaddara a ranar da aka ƙirƙire ta ba. Daga farko zuwa ƙarshe tana ɗaukar kwanakin kulle kuɗi uku: a kulle kuɗi a rana ɗaya, a cire kulle a wata rana ta gaba, sannan a cire kuɗi a rana ta uku. Bayanan sakin sigar sun ƙara da cewa ba za a iya yin ayyukan kulle kuɗi biyu ga kaddara ɗaya a ranar kulle kuɗi ɗaya ba.

*Ba a gwada don wannan jagorar ba. Daga bayanan sakin sigar 14:* don cire kulle, danna **Edit Stake**, zaɓi kaddara daga jerin Staked Bonds sannan danna alamar haɗin sarka. Don cire kuɗi a wata ranar kulle kuɗi ta gaba, danna **Edit Stake**, zaɓi kaddara daga jerin Withdrawable Bonds sannan danna alamar kuɗi. An ba da izinin matsar da kaddara zuwa wani mai tabbatarwa na ƙarshe, abin da bayanan ke kira sake nufi, a kowane lokaci.

## Inda za a duba cibiyar sadarwar

Shafin [Crosslink a kan ZecHub kayan aikin software](https://zechub.wiki/tools?tool=crosslink) yana tattara kayan aikin software wuri guda, ƙarƙashin sanarwar da ke cewa “Kulle kuɗi a wannan cibiyar sadarwa ba ya motsa ZEC”:

- Mai masaukin baki, ba a buƙatar node: [Staker Space](https://crosslink.staker.space/), “shafin takaitaccen bayanai kai tsaye na cTAZ testnet na yanzu” mai nuna tsayi, masu hakar kuɗi, ƙimar warware matsaloli, lokacin da ya rage kafin ƙarshen ranar kulle kuɗi da kammala tubalan bayanai, da kuma [ctaz.cash](https://ctaz.cash/) mai nuna samar da kuɗin hakar, jerin masu tabbatarwa na ƙarshe, takwarorinsu da ikirarin sunayen adireshoshin kulle kuɗi.
- A kan kwamfutarku: `zcash-explorer`, wanda shafinsa na `/live/crosslink` ke nuna kunnawa, jinkirin kammala tubalan bayanai, jerin masu tabbatarwa da matsayin kulle kuɗi, da kuma `crosslink_indexer`, ma’ajiyar SQLite ta node na Crosslink.

## Kurakuran da aka saba yi

**Tsara lokuta bisa agogo maimakon tsayin tubalin bayanai.** Ana ƙirga kwanakin kulle kuɗi bisa tubalan bayanai. Ku kalli lokacin da ya rage a shafin takaitaccen bayanai, ba kalanda ba.

**Kulle kuɗi a ƴan mintuna na ƙarshe na taga.** Ana duba ƙa’idar bisa tubalin bayanai da ya ƙunshi mu’amalar kuɗinku ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-consensus/src/transaction.rs#L941-L953)), don haka dole ne a haƙo kuɗin kulle kafin rufe taga, ba kawai a aika shi ba.

**Zaton cewa za ku haƙo kuɗin kulle ku.** Mai haƙar kuɗi na CPU mai zaren aiki huɗu a kan Intel Core i5-8350U bai gano tubalin bayanai ba tsakanin 8 da 9 ga Oktoba. Ku samo cTAZ ɗinku na farko daga gidan rabon kuɗin gwaji ko daga wani mahalarta.

**Sake dannawa saboda kamar babu abin da ya faru.** Kowane dannawa kan adadi yana ƙirƙirar sabuwar kaddara. Ku fara duba tarihin wallet ko `wallet_staking_positions`.

**Firgita bayan sake kunnawa.** Ma’aunin kuɗi da kulle kuɗinku za su nuna sifili har sai wallet ya sake bincike. Jira Wallet Sync ya ƙare.

**Ɗaukar cTAZ a matsayin kuɗin wasa, ko ganin cewa sirrin ba shi da illa.** cTAZ kuɗin gwaji ne, amma cTAZ ɗin da kuka samu ne ke yanke rabonku na ainihin ZEC. Ku kiyaye `secret.seed` kamar yadda za ku kiyaye wallet.

**Karatun tsoffin umarni.** Bayanan sakin sigar sun haɗa rubutu daga kakar wasanni ta baya kusa da sababbin ƙa’idoji. Idan sun saɓa da abin da node ɗinku yake yi, node ɗinku ne daidai.

## Shafuka masu alaƙa

- [Crosslink yarjejeniyar nodes](/zcash-tech/crosslink-protocol) - ƙirar da wannan cibiyar sadarwa ke gwadawa
- [Shielded Labs](/zcash-organizations/shielded-labs) - ƙungiyar da ke bayan Crosslink
- [Tabbatar da Zcash Sakin sigogi](/guides/verifying-zcash-releases) - abin da checksum ke tabbatarwa da wanda ba ya tabbatarwa
- [Zebra Full Node](/zcash-tech/zebra-full-node) - node ɗin da aka gina manhajar Feature Net a kansa
- [Zcash Testnet](/using-zcash/testnet) - cibiyar sadarwar gwaji ta Zcash ta yau da kullum, wadda wata cibiyar sadarwa ce dabam

## Tushe

- [Bayanan sakin sigar 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), Shielded Labs, 1 ga Oktoba 2026
- [Crosslink: Cibiyoyin sadarwa na gwaji masu ƙarfafa fasali](https://shieldedlabs.net/crosslink-incentivized-feature-nets/), Shielded Labs, 2 ga Afrilu 2026
- [Crosslink: Feature Net](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210) masu ƙarfafawa, Zcash Dandalin Al’umma
- [Crosslink Tambayoyi da ake yawan yi](https://shieldedlabs.net/crosslink-faq/), Shielded Labs
- [Littafin Crosslink](https://shieldedlabs.github.io/crosslink_book/), Shielded Labs

---

*An gudanar da matakan da ke wannan shafi ta amfani da Feature Net sigar 14 a kan Windows 11 (siga 10.0.26200.9550), daga 8 zuwa 10 ga Oktoba 2026. An ɗauko bayanin da ya ambaci bayanan sakin sigar ko lambar shirin daga gare su. Ba a gwada duk abin da aka yi wa alamar “ba a gwada ba” ba.*
