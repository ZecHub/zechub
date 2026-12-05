<a href="https://github.com/zechub/zechub/edit/main/site/guides/Viewing_Key_Transaction_Export.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Fitar da Tarihin Mu'amalar Kudi daga Viewing Key

Yawancin fayilolin da wallet ke fitarwa ba su da cikakken bayani. Misali, fayil ɗin haraji na ZODL yana ba ku ranaku, adadi da kuɗin sarrafa mu'amalar na shekarar kalanda da ta gabata, amma babu ID na mu'amalar kudi, babu sakon sirri, babu adireshoshin karbar kudi. Wannan bai isa don adana bayanan lissafi, bincika ƙaura daga wani wallet zuwa wani, ko gano abin da ya faru da biyan kudi ba.

Ba kwa buƙatar jumlolin dawowa da wallet don ganin cikakken bayani. Unified full viewing key (UFVK, wanda yake farawa da `uview1`) na iya ganin duk mu'amalar kudi masu shigowa da masu fita a cikin asusu, kuma kayan aikin software guda biyu na iya mayar da wannan bayanin zuwa fayil da za ku adana: uwar garken Zkool GraphQL da zingo-cli. Wannan jagorar ta tattara hanyoyin da ke cikin [wannan tattaunawar dandalin](https://forum.zcashcommunity.com/t/exporting-transaction-history-to-json-csv-from-ufvk-seed/54662) kuma ta sabunta su don sabbin nau'ikan manhaja.

An gwada a watan Satumba 2026 da Zkool 6.30.0 da zingo-cli daga zingolib 6.0.0. Dukansu sun riga NU7, don haka a watan Nuwamba 2026 an sauya matakan zuwa Zkool 6.37.0 da zingolib 8.0.0. [Zkool 6.35.0](https://github.com/hhanh00/zkool2/pull/1388) ita ce nau'in Zkool na farko da aka gina da tsayin kunna NU7 Mainnet, kuma zingolib 8.0.0 ita ce nau'in da ya ƙara tallafin Mainnet na NU7.

## Kafin ku fara

Kuna buƙatar abubuwa biyu:

1. **UFVK** na asusun. [Maɓallan kallo](/zcash-tech/viewing-keys) ya bayyana abin da yake nunawa da yadda ake fitar da shi.
2. **Tsayin farkon bincike**, tubalin bayanai da za a fara bincike daga gare shi. Yi amfani da tsayin da ya gabaci mu'amalar kudi ta farko. Idan kun sa tsayi mai yawa, tsohon tarihin zai ɓace ba tare da sanarwa ba. Idan kun sa tsayi kaɗan, binciken zai ɗauki lokaci mai tsawo kawai. Kunna Sapling (419200) zaɓi ne mai aminci koyaushe, amma binciken na iya ɗaukar sa'o'i.

## Ku kiyaye sirrinsa

Viewing key ba zai iya kashe kuɗi ba, amma duk mai riƙe da shi zai iya ganin cikakken tarihin ku.

- Kada ku manna shi a shafin yanar gizo ko mai binciken block. Shigo da shi cikin manhajar da kuke sarrafawa da kanku.
- Uwar garken da kuke daidaitawa daga gare ta tana ganin adireshin IP ɗinku da mu'amalar kudi da kuke saukewa cikakke. Kayan aikin software guda biyu da ke ƙasa suna ɗauko kowace mu'amalar kudi ta ID domin karanta sakon sirri da kuɗin sarrafa mu'amalar, kuma [ZIP 307](https://zips.z.cash/zip-0307) ya lura cewa hakan yana sanar da uwar garken waɗanne mu'amalar kudi ne naku. Daidaitawa daga naku node na Zebra ta amfani da Zaino ko lightwalletd yana guje wa hakan. [Zingolib da Zaino Jagorar](/guides/zingolib-and-zaino-tutorial) sun nuna yadda ake saita shi.
- zingo-cli yana aika biyan kudi ta mixnet na Nym, amma daidaitawarsa har yanzu tana haɗuwa da uwar garken kai tsaye, don haka abin da ke sama ya shafe shi ma.
- Ba kayan aikin software nan viewing key, ba jumlolin dawowa da wallet. Umurnin Docker da ke ƙasa yana fara uwar garken Zkool GraphQL da `--allow-unauthenticated`, don haka ba ta da hanyar shiga, kuma API ɗinta zai iya dawo da jumlolin dawowa da wallet na kowane asusun da aka ƙirƙira da su, tare da aika kuɗi.
- Ku ajiye uwar garken a kwamfutarku. Umurnin Docker da ke ƙasa yana sauraro ne kawai a kan `127.0.0.1` na kwamfutarku. A cikin container ɗin, dole ne uwar garken ta saurara a dukkan hanyoyin sadarwa (`--bind-address 0.0.0.0`), in ba haka ba Docker ba zai iya haɗuwa da ita ba; tsarin taswirar `-p 127.0.0.1:8000:8000` ne ke kiyaye ta a na gida.
- Kayan aikin software guda biyu suna adana maɓalli da tarihin ku ba tare da rufaffen bayanai ba. Zkool na iya ɓoye bayanan ajiyarsa (`--db-password-file`), amma umurnin da ke ƙasa ya sauƙaƙa da `--allow-unencrypted-database`. Share bayanan aikin idan kun gama, sannan ku ajiye fayil ɗin da kuka fitar a wani wuri mai rufaffen bayanai.

## Zaɓi na 1: Zkool GraphQL

`zkool_graphql` ita ce injin wallet na Zkool a matsayin uwar garken mai zaman kanta. Wani shiri ne dabam da manhajar Zkool. Hanya mafi sauƙi ta tafiyar da ita ita ce hoton Docker na hukuma (amd64 da arm64). Akwai kuma binary na x86-64 Linux a shafin fitar da nau'ikan [Zkool](https://github.com/hhanh00/zkool2/releases); yana buƙatar glibc 2.38 ko sabo, saboda haka Ubuntu 24.04 yana aiki, amma Debian 12 ba ya aiki.

### 1. Fara uwar garken

```bash
docker run -d --name zkool-export \
  -p 127.0.0.1:8000:8000 \
  -v zkool-export:/data \
  hhanh00/zkool-graphql:6.37.0 \
  --db-path /data/zkool.db \
  --bind-address 0.0.0.0 \
  --allow-unauthenticated \
  --allow-unencrypted-database
```

Tun daga 6.32.0, uwar garken ba za ta fara ba sai kun bayyana zaɓuɓɓuka biyu: yadda abokan ciniki za su shiga (maɓallin JWT ko `--allow-unauthenticated`) da ko za a ɓoye bayanan ajiya (kalmar sirri ko `--allow-unencrypted-database`). Yanzu tana sauraro ne kawai a kan `127.0.0.1` ta tsohuwa, wanda a cikin container ke nufin babu abin da ke wajen da zai iya haɗuwa da ita; saboda haka ake buƙatar `--bind-address 0.0.0.0`. Idan container ɗin ya tsaya nan take, `docker logs zkool-export` zai nuna zaɓin da aka bari.

Tana daidaitawa daga `https://zec.rocks` sai dai idan kun ƙara `--lwd-url` tare da naku uwar garken. Hoton yana da saitunan Sapling a ciki, don haka babu wani abu da za a sauke.

Buɗe `http://127.0.0.1:8000/graphiql` a burauza. Za ku iya manna kowane mataki na gaba a can ku tafiyar da shi.

### 2. Shigo da maɓalli

```graphql
mutation {
  createAccount(newAccount: {
    name: "export"
    key: "uview1..."
    aindex: 0
    birth: 2500000
    useInternal: true
  })
}
```

Umurnin zai dawo da ID na sabon asusun, wanda yake 1 idan uwar garken sabuwa ce.

- Koyaushe saita `birth`. Idan ba ku saita shi ba, Zkool zai fara daga tubalin bayanai na yanzu kuma ba zai sami komai ba.
- `useInternal: true` yana sa Zkool duba adireshoshin karbar kudi na canjin da suke bayyane ga jama'a ma. Ku bar shi a kunne don maɓallan daga ZODL, kamar yadda saitin [Maido da Kuɗi](/using-zcash/recovering-funds) yake yi ga jumlolin dawowa da wallet na ZODL.

### 3. Daidaitawa

```graphql
mutation { synchronizeAccount(idAccount: 1) }
```

Wannan yana ci gaba har sai daidaitawar ta ƙare. Kada ku ƙara `fast: true`. Yana tsallake sauke mu'amalar kudi cikakke, waɗanda ke ɗauke da sakon sirri, kuɗin sarrafa mu'amalar da fitar da kuɗi.

Lambar da aka dawo da ita ita ce tsayin da shirin ya yi niyyar kaiwa, ba shaida ba ce cewa ya kai can. Kuskuren hanyar sadarwa na iya kawo ƙarshen daidaitawar da wuri ba tare da wani rahoto ba, saboda haka ku duba:

```graphql
{ currentHeight accounts { id name height } }
```

Idan `height` na asusun bai kai `currentHeight` ba, sake gudanar da daidaitawar. Za ta ci gaba daga inda ta tsaya.

### 4. Fitarwa

Ajiye wannan a matsayin `history.graphql`:

```graphql
{
  transactionsByAccount(idAccount: 1) {
    txid height time value fee
    notes { pool scope address value memo }
    spends { pool scope address value }
    outputs { pool vout address value memo }
  }
}
```

Kada ku saka hujjar `height` sai da gaske kuke nufi. Yana saita mafi ƙarancin tsayi, don haka `height: 3000000` na misalin dandalin yana cire duk abin da ya gabaci wannan tubalin bayanai.

Ɗauko shi a matsayin JSON:

```bash
jq -n --rawfile q history.graphql '{query: $q}' |
  curl -s http://127.0.0.1:8000/graphql \
    -H 'content-type: application/json' --data-binary @- > history.json
```

Ya kamata kowace mu'amalar kudi ta nuna kuɗin sarrafa mu'amalar sama da 0, ban da ladan hakar kudaden dijital. Idan wata ta nuna `"fee": "0"` kuma babu sakon sirri, ba a sauke bayananta ba. Zkool yana ɗauko mu'amalar kudi cikakke ɗaya bayan ɗaya bayan binciken, kuma gazawa ɗaya tana dakatar da sauran ba tare da sanarwa ba. Don jera waɗanda abin ya shafa:

```bash
jq -r '.data.transactionsByAccount[] | select(.fee == "0") | .txid' history.json
```

Idan wani abu ya bayyana, sake daidaitawa bayan 'yan mintoci, sannan ku sake fitar da bayanan.

Sannan ku mayar da shi zuwa CSV mai layi ɗaya ga kowace mu'amalar kudi:

```bash
jq -r '["txid","height","time_utc","net_zec","fee_zec","memos"],
  (.data.transactionsByAccount[] |
    [.txid, .height, .time, .value, .fee,
     ([.notes[].memo, .outputs[].memo] | map(select(. != null and . != "")) | unique | join(" | "))])
  | @csv' history.json > history.csv
```

### Karanta sakamakon

| Filin | Ma'ana |
|---|---|
| `value` | Canjin net na asusun a cikin ZEC, har da kuɗin sarrafa mu'amalar. Yana da ƙima mara kyau ga kuɗin da aka aika. |
| `fee` | Kuɗin sarrafa mu'amalar a cikin ZEC. A biyan kudi da kuka karɓa, mai aikawa ne ya biya shi, kuma ba ya cikin `value`. |
| `time` | Lokacin tubalin bayanai a UTC, ba tare da alamar yankin lokaci ba |
| `notes` | Abin da asusun ya karɓa a wannan mu'amalar kudi, har da canji. Sakon sirri da aka aiko muku yana nan. Abubuwan da suke bayyane ga jama'a ba su da adireshi. |
| `spends` | Kimar kudi ta sirri na asusun da wannan mu'amalar kudi ta kashe |
| `outputs` | Abin da mu'amalar kudi ta aika: duk fitarwar da take bayyane ga jama'a, tare da biyan kudi na sirri zuwa wasu adireshoshin karbar kudi da sakonnin sirrinsu |
| `pool` | 0 bayyane ga jama'a, 1 Sapling, 2 Orchard, 3 Ironwood |
| `scope` | 0 na waje (biyan kudi mai shigowa), 1 na ciki (canji) |

Manhajar Zkool tana da zaɓin Export Transactions, Memos and Notes a menu na asusu, amma waɗannan kwashe bayanan tebur ne kai tsaye: adadi a zatoshis, lokutan Unix, da sakonnin sirri a fayil dabam.

## Zaɓi na 2: zingo-cli

zingo-cli ita ce wallet ta layin umarni ta Zingo. Babu fayilolin saukewa da aka riga aka gina, saboda haka ku gina ta da Rust. Yi amfani da zingolib 8.0.0 ko sabo: ita ce nau'in farko da ya san tsayin kunna Mainnet na NU7 (3,543,405), bisa ga [bayanan sakin nau'in](https://github.com/zingolabs/zingolib/releases/tag/zingolib_v8.0.0). Gine-ginen tsofaffin alamomi kamar 6.0.0 ba su san shi ba.

Ginin yana amfani da [cargo-make](https://github.com/sagiegurari/cargo-make) (`cargo install cargo-make`). A kan Ubuntu kuna kuma buƙatar `sudo apt install build-essential gcc libsqlite3-dev`.

```bash
git clone --branch zingolib_v8.0.0 https://github.com/zingolabs/zingolib.git
cd zingolib
makers run-cli --build-only
```

Wannan yana gina `./target/release/zingo-cli` kuma ya ajiye `nym-proxy` kusa da shi. Kuna buƙatar `nym-proxy` ko don daidaitawa ma: zingo-cli ba zai shiga yanar gizo ba sai da shi. Tun daga 8.0.0, `zingo-netutils` yana cikin babban wurin aiki, saboda haka tsohuwar hanyar da ta kwafi `nym-proxy` daga `zingo-netutils/target/release/` ba ta aiki.

Idan kun matsar da `zingo-cli` zuwa wani wuri, ku matsar da `nym-proxy` tare da shi, ko ku sanar da zingo-cli wurin da yake ta amfani da `--nym-proxy /path/to/nym-proxy` ko canjin muhalli na `ZINGO_NYM_PROXY`. Idan ba ku yi haka ba, zai duba kusa da binary ɗinsa sannan ya duba kan `PATH` ɗinku. Idan ba zai iya fara wakili ba, ba zai shiga yanar gizo kwata-kwata ba.

Biyan kudi ne kawai (da duba farashi na ZEC) ke bi ta Nym. Daidaitawa tana haɗuwa da uwar garken kai tsaye.

Gudanarwa ta farko tana ƙirƙirar wallet na kallo kawai, ta daidaita shi sannan ta buga tarihin:

```bash
./target/release/zingo-cli --data-dir "$HOME/zingo-export" \
  --viewkey "uview1..." --birthday 2500000 \
  --server https://zec.rocks:443 \
  --waitsync transactions > transactions.txt
```

- `--data-dir` dole ne ya zama cikakken hanyar fayil.
- `--viewkey` da `--birthday` suna aiki ne kawai lokacin ƙirƙirar wallet. Kada ku saka su daga baya.
- Sabon zingo-cli ba ya haɗuwa da yanar gizo ta tsohuwa, kuma yana buƙatar amincewarku kafin ya shiga yanar gizo. `--server` yana zaɓar uwar garken kuma yana zama amincewar shiga yanar gizo. Sauran hanyoyin su ne `--online` (wannan zaman kawai) da `--remember-online`, wanda kuma yake adana zaɓin kusa da wallet don gudanarwa na gaba su shiga yanar gizo ba tare da alama ba (`--forget-online` yana soke wannan zaɓin).
- Maɓallin zai kasance a tarihin umarnin shell ɗinku, don haka ku share shi daga baya.

Gudanarwa na gaba:

```bash
Z="./target/release/zingo-cli --data-dir $HOME/zingo-export"
$Z --server https://zec.rocks:443 --waitsync transactions > transactions.txt
$Z --offline value_transfers > value_transfers.txt
$Z --offline messages > memos.json
```

`--offline` yana karanta abin da aka riga aka daidaita ba tare da haɗuwa da hanyar sadarwa ba.

- `transactions` yana ba da abu ɗaya ga kowace mu'amalar kudi: txid, lokaci (UTC), tsayi, nau'i (`received`, `sent`, `shield` ko `send-to-self`), ƙima, kuɗin sarrafa mu'amalar da kimar kudi ta sirri da abin ya shafa.
- `value_transfers` yana ba da abu ɗaya ga kowane biyan kudi, don haka aika wa mutane biyu yana zama abubuwa biyu, kowanne da adireshin mai karɓa da sakonnin sirri.
- `messages` yana jera sakonnin sirri a matsayin JSON.

Ga wasu abubuwa da ya kamata ku sani game da sakamakon:

- `transactions` da `value_transfers` suna buga rubutu bayyananne wanda yake kama da JSON kaɗan, amma ba JSON ba ne.
- Adadi suna cikin zatoshis (100,000,000 zuwa 1 ZEC) kuma kullum suna da ƙima mai kyau. `kind` yana nuna muku alkiblar kuɗin. Idan an aika kuɗi, `value` shi ne abin da ya je wa wasu mutane, ba tare da kuɗin sarrafa mu'amalar ba.
- Kuɗin sarrafa mu'amalar yana bayyana a matsayin “ba a samu ba” idan mu'amalar kudi ta kashe kuɗin da suke bayyane ga jama'a waɗanda ba naku ba. Ana nuna sakonnin sirri na rubutu kawai.
- Idan daidaitawar ta gaza, kuskuren yana bayyana a tashar umarni, ba a fayil ba. Tun daga zingolib 8.0.0 (zingo-cli 0.5.0), umurnin da ya gaza kuma yana fita da lambar da ba sifili ba, amma ku duba tashar umarni kafin ku dogara da `transactions.txt`.

[zingoHelper](https://github.com/dismad/zingoHelper) na dismad yana da rubutun `exportToJSON.sh` wanda ke mayar da `transactions` zuwa JSON. An rubuta shi kafin zingo-cli 6, an tsara shi don testnet, yana nuna wasu Sapling masu fita da abubuwan da suke bayyane ga jama'a a matsayin guraben cikawa, kuma yana buƙatar kayan aikin GNU, saboda haka ba zai yi aiki a macOS na asali ba. Ku ɗauki sakamakonsa a matsayin tushe, sannan ku duba jimillar adadin.

## Abin da viewing key ba zai iya gaya muku ba

- **Farashi.** Babu ɗaya daga cikin kayan aikin software da ke adana farashin ZEC a lokacin kowace mu'amalar kudi. Ku ƙara ƙimar kuɗin fiat da kanku.
- **Tarihin kuɗin da suke bayyane ga jama'a, idan maɓallin bai ƙunshi shi ba.** Ƙarƙashin [ZIP 316](https://zips.z.cash/zip-0316), ɓangaren bayyane ga jama'a na UFVK zaɓi ne. Da zingo-cli, `$Z --offline parse_viewkey uview1...` yana nuna waɗanne pools ne maɓalli ya ƙunsa.
- **Wanda ya biya ku.** Biyan kudi na sirri ba ya ɗauke da adireshin mai aikawa. Sai dai idan mai aikawa ya saka shi a cikin sakon sirri, ba ya nan ko'ina.
- **Wasu bayanan kuɗin da aka aika.** Ana dawo da adireshin da aka nufa, adadi da sakon sirri na kuɗin sirri da aka aika ta hanyar buɗe su da maɓalli. Wallet na iya gina mu'amalar kudi ta yadda hakan ba zai yiwu ba, duk da cewa yawancin wallet ba sa yin haka.

## Sauran kayan aikin software

| Kayan aiki | Abin da za ku samu |
|---|---|
| ZODL | Tax CSV mai ranaku, adadi, kuɗin sarrafa mu'amalar da alama. Na shekarar kalanda da ta gabata kawai; yana tsallake mu'amalar kudi na mayar da kuɗi cikin kariya, kuma ba ya da txid, sakon sirri ko adireshi. |
| Manhajar Zkool | Fitar da bayanan tebur kai tsaye daga menu na asusu |
| [Zenith](https://code.vergara.tech/Vergara_Tech/zenith) | Yana shigo da UFVK da `importvk`. `listreceived` ta RPC yana dawo da Kimar kudi ta sirri da aka karɓa tare da txid da sakon sirri, amma ba ya dawo da kuɗin da aka aika ko kuɗin sarrafa mu'amalar. |
| [Zallet](https://github.com/zcash/zallet) | `z_listtransactions` yana da cikakken bayani amma an yi masa alamar gwaji; kuma Zallet yana shigo da viewing key na Sapling kawai, ba UFVK ba |
| [zcash-devtool](https://github.com/zcash/zcash-devtool) | Yana shigo da UFVK da `wallet init-fvk`, sannan `wallet list-tx`. Yanayin CSV ɗinsa ba shi da txid ko adireshi, kuma aikin ya ce kada a yi amfani da shi a tsarin samarwa. |

## Masu alaƙa

- [Maɓallan kallo](/zcash-tech/viewing-keys)
- [Maido da Kuɗi](/using-zcash/recovering-funds)
- [Zingolib da Zaino Jagorar](/guides/zingolib-and-zaino-tutorial)
- [Dandalin: Fitar da tarihin mu'amalar kudi zuwa JSON/CSV daga UFVK/jumlolin dawowa da wallet](https://forum.zcashcommunity.com/t/exporting-transaction-history-to-json-csv-from-ufvk-seed/54662)
- [Dandalin: Zkool & GraphQL](https://forum.zcashcommunity.com/t/zkool-graphql/54100)
- [zingo-cli README](https://github.com/zingolabs/zingolib/blob/zingolib_v8.0.0/zingo-cli/README.md)
