<a href="https://github.com/zechub/zechub/edit/main/site/guides/Viewing_Key_Transaction_Export.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Exporting Transaction History from a Viewing Key

Ọpọlọpọ awọn okeere apamọwọ jẹ tinrin. ZODL's tax export, fun apẹẹrẹ, nfun ọ ni ọjọ-ori, iye ati owo sisan fun ọdun kalẹnda ti tẹlẹ, ṣugbọn ko si ID idunadura, ko si memo tabi adirẹsi. Iyẹn ko to fun iṣiro iwe iroyin, lati ṣayẹwo gbigbe apoti kan, tabi lati ṣiṣẹ ohun ti o ṣẹlẹ si isanwo kan.

O ko nilo rẹ irugbin gbolohun lati gba awọn kikun aworan. A unified pipe wiwo bọtini (UFVK, bẹrẹ ni aarin ti o baamu) le ṣe iranlọwọ fun ọ lati ri gbogbo ohun elo lori ayelujara ati ki o wo bi wọn yoo ṣiṣẹ daradara pẹlu ara wọn. `uview1`) le ri gbogbo ti nwá ati jade idunadura ni kan iroyin, ki o si meji irinṣẹ le yi pada wipe sinu a faili ti o tọju: awọn Zkool GraphQL olupin ati zingo-cli. guide yii gba awọn ọna lati [ìjíròrò yìí](https://forum.zcashcommunity.com/t/exporting-transaction-history-to-json-csv-from-ufvk-seed/54662) ó sì máa ń mú wọn bá àwọn àtúnṣe tó ṣẹ̀ṣẹ̀ dé mu.

A ṣe idanwo ni Oṣu Kẹsan 2026 pẹlu Zkool 6.30.0 ati zingo-cli láti zingolib 6.0.0. Àwọn méjèèjì ti ṣáájú NU7, nítorí náà ní Oṣu kọkànlá 2026 a gbé àwọn ìgbésẹ̀ náà lọ sí Zkool 6.37.0 àti zingolib 8.0.0. [Zkool 6.35.0](https://github.com/hhanh00/zkool2/pull/1388) ni ìtújáde Zkool àkọ́kọ́ tí a kọ́ pẹ̀lú gíga ìmúṣiṣẹ́ Mainnet ti NU7, àti zingolib 8.0.0 ni ìtújáde tó fi àtìlẹ́yìn Mainnet fún NU7 kún un.

## Kó o tó bẹ̀rẹ̀.

Ohun méjì lo nílò:

1. ** UFVK** fún ìkànnì náà. [Àwọn Kókó Ìwòran](/zcash-tech/viewing-keys) ó ṣàlàyé ohun tó ń fi hàn àti bó ṣe yẹ ká máa gbé e jáde.
2. **A birth height**, the block to start scanning from. Lo a ga lati ṣaaju ki o to rẹ akọkọ idunadura. Ṣeto ti o ju giga ati awọn agbalagba itan ni silently nsọnu. ṣeto ti o kere ju ati awọn ọlọjẹ nikan gba gun. Sapling ifọwọsi (419200) jẹ nigbagbogbo ailewu sugbon le ya wakati lati lọ kiri.

## Má ṣe sọ fún ẹnikẹ́ni.

Kò sí bí ẹ ṣe lè ná owó lórí kókó ìsọfúnni, àmọ́ ó máa ń fi gbogbo ìtàn ìgbésí ayé rẹ han ẹnikẹ́ni tó bá ní í.

- Má ṣe lẹ̀ẹ́ mọ́ ìkànnì wẹ́ẹ̀bù tàbí ẹ̀rọ ìwádìí Búlọ́ọ̀kù. Gbé wọlé sínú sọ́fútíwè tí ìwọ fúnra rẹ ń ṣiṣẹ́.
- Olùpèsè sáfà tí o ń bá ṣíṣiṣẹ́pọ̀ rí Àdírẹ́sì IP rẹ àti àwọn Ìṣípò Owó tí o gba sílẹ̀ ní kíkún. Àwọn irinṣẹ́ méjèèjì tó wà ní ìsàlẹ̀ máa ń gba ọ̀kọ̀ọ̀kan àwọn Ìṣípò Owó rẹ nípasẹ̀ ID láti ka Ọ̀rọ̀ Ìfiránṣẹ́ àti Owó Nẹ́tíwọ́ọ̀kì, àti [ZIP 307](https://zips.z.cash/zip-0307) sọ pé èyí máa ń jẹ́ kí sáfà mọ àwọn Ìṣípò Owó tó jẹ́ tìrẹ. Ṣíṣiṣẹ́pọ̀ láti inú nódù Zebra tìrẹ pẹ̀lú Zaino tàbí lightwalletd máa ń yẹra fún èyí. [Zingolib àti Zaino Ìtọ́ni](/guides/zingolib-and-zaino-tutorial) náà ṣàlàyé bí a ṣe lè ṣètò rẹ̀.
- zingo-cli máa ń fi Ìsanwó ránṣẹ́ lórí Nym mixnet, ṣùgbọ́n ṣíṣiṣẹ́pọ̀ rẹ̀ ṣì ń sopọ̀ mọ́ sáfà tààrà, nítorí náà ohun tó wà lókè kan náà ní í ṣe pẹ̀lú rẹ̀.
- Fún àwọn irinṣẹ́ wọ̀nyí ní viewing key, má ṣe fún wọn ní Ọ̀rọ̀ Ìmúpadàbọ̀ láé. Àṣẹ Docker tó wà ní ìsàlẹ̀ máa ń bẹ̀rẹ̀ sáfà Zkool GraphQL pẹ̀lú `--allow-unauthenticated`, nítorí náà kò ní ìwọlé oníforúkọsílẹ̀, API rẹ̀ yóò sì dá Ọ̀rọ̀ Ìmúpadàbọ̀ àkáǹtì èyíkéyìí tí a dá láti inú ọ̀kan padà, ó sì lè fi owó ránṣẹ́.
- Pa sáfà náà mọ́ lórí kọ̀ǹpútà tìrẹ. Àṣẹ Docker tó wà ní ìsàlẹ̀ máa ń tẹ́tí sí `127.0.0.1` kọ̀ǹpútà rẹ. Nínú àpótí, sáfà náà gbọ́dọ̀ tẹ́tí sí gbogbo àwọn ojú-ọ̀nà (`--bind-address 0.0.0.0`), bí bẹ́ẹ̀ kọ́ Docker kò lè dé ọ̀dọ̀ rẹ̀; ìṣètò `-p 127.0.0.1:8000:8000` ló ń jẹ́ kí ó wà ní agbègbè tìrẹ.
- Àwọn irinṣẹ́ méjèèjì ń tọ́jú kọ́kọ́rọ́ àti ìtàn rẹ láì ṣe Ìṣàmìpamọ́. Zkool lè ṣe Ìṣàmìpamọ́ ibi ìpamọ́ dátà rẹ̀ (`--db-password-file`), ṣùgbọ́n àṣẹ tó wà ní ìsàlẹ̀ mú un rọrùn pẹ̀lú `--allow-unencrypted-database`. Pa dátà iṣẹ́ rẹ rẹ́ nígbà tí o bá ti parí, kí o sì tọ́jú ìtújáde náà sí ibìkan tí a ti ṣe Ìṣàmìpamọ́.

## Aṣayan 1: Zkool GraphQL

`zkool_graphql` ni Zkool ká apamọwọ engine bi a standalone olupin. o jẹ ẹya lọtọ eto lati awọn Zkoul app. awọn simplest ona to ṣiṣe ti o wa ni osise Docker image (amd64 ati arm64). nibẹ ni tun kan Linux x86-64 oniru lori awọn ohun elo, sugbon ko si ọkan ninu wọn funrararẹ. [Zkool ṣe àtúnṣe sí ojúewé rẹ̀.](https://github.com/hhanh00/zkool2/releases); o nilo glibc 2.38 tabi tuntun, nitorina Ubuntu 24.04 ṣiṣẹ ati Debian 12 ko ṣe.

### 1. Ṣiṣẹ́ ààrò náà.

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

Láti ìgbà 6.32.0, olupin náà kò ní bẹ̀rẹ̀ títí o fi sọ àwọn yíyàn méjì di kedere: bí àwọn oníbàárà ṣe ń wọlé (bọ́tìnì JWT, tàbí `--allow-unauthenticated`) àti bóyá a ti fi ọ̀rọ̀ aṣínà pa dátàbàsì náà mọ́ (ọ̀rọ̀ aṣínà, tàbí `--allow-unencrypted-database`). Bákan náà, ó ń gbọ́ `127.0.0.1` nìkan nípa àìyípadà báyìí; nínú àpótí oníbàárà, èyí túmọ̀ sí pé kò sí ohun tó wà lóde tó lè dé ọ̀dọ̀ rẹ̀, èyí ló fà á tí `--bind-address 0.0.0.0`. Bí àpótí oníbàárà náà bá dá dúró lẹ́sẹ̀kẹsẹ̀, `docker logs zkool-export` yóò fi hàn ọ yíyàn tí kò sí.

Ó máa ń mú ìbámu láti `https://zec.rocks` àyàfi tí o bá fi `--lwd-url` kún un pẹ̀lú sẹ́fà tirẹ. Àwòrán náà ní àwọn pàrámítà Sapling tí a ti fi sínú rẹ̀, nítorí náà kò sí ohun mìíràn tí o nílò láti gbàsílẹ̀.

Ṣíṣí sílẹ̀. `http://127.0.0.1:8000/graphiql` O le lẹẹmọ kọọkan ti awọn igbesẹ to wa nibẹ ki o si ṣiṣe rẹ.

### 2. Gbé kọ́kọ́rọ́ náà wọlé.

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

Ó dá ID àkọọ́lẹ̀ tuntun padà, èyí tí ó jẹ 1 lórí séràfẹẹsì titun.

- A ti ṣètò rẹ̀ nígbà gbogbo. `birth`Láìsí i, Zkool á bẹ̀rẹ̀ láti ìsọ̀rí tó wà nísinsìnyí kò sì rí nǹkan kan.
- `useInternal: true` jẹ ki Zkool ṣayẹwo adirẹsi iyipada ṣiṣan pẹlu. Pa o lori fun awọn bọtini lati ZODL, iṣeto kanna [Gbígba Owó Túnra Wá](/using-zcash/recovering-funds) àwọn ohun tí wọ́n ń lò fún irúgbìn ZODL.

### 3. Àtúnṣe síi.

```graphql
mutation { synchronizeAccount(idAccount: 1) }
```

Èyí yóò máa ṣiṣẹ títí tí àfiwé náà fi parí. Ẹ má ṣe ṣafikun `fast: true`. O skip downloading awọn kikun idunadura, eyi ti o jẹ ibi ti memos, owo ati esi wá lati.

Nọmba ti o pada ni giga ti o n wa, kii ṣe ẹri pe o de ibẹ. Aṣiṣe nẹtiwọki le pari isopọmọ ṣaaju laisi ijabọ ohunkohun, nitorinaa ṣayẹwo:

```graphql
{ currentHeight accounts { id name height } }
```

Bí àkáǹtì náà bá ti di èyí tí a kò lè rí. `height` ti wà ní ẹ̀yìn. `currentHeight`, tún ṣe àtúnṣe síi. Ó ń bá a lọ láti ibi tí ó ti dúró.

### 4. Àtúnlò àkànṣe

Fi èyí pamọ́ gẹ́gẹ́ bíi: `history.graphql`:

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

Fi àwọn tó wà nínú ìwé náà sílẹ̀. `height` O fi idiwọn kan mulẹ, nitorinaa apẹẹrẹ apejọ naa jẹ `height: 3000000` ó máa ń fi gbogbo nǹkan tó wà ṣáájú kókó náà sílẹ̀.

Gba o bi JSON:

```bash
jq -n --rawfile q history.graphql '{query: $q}' |
  curl -s http://127.0.0.1:8000/graphql \
    -H 'content-type: application/json' --data-binary @- > history.json
```

Gbogbo idunadura yẹ ki o han a owo loke 0, iwakusa èrè sile. ti ọkan ba fihan `"fee": "0"` Zkool gba gbogbo ìsòwò náà ní ẹ̀kan lẹ́yìn àyẹ̀wò, àti pé àìṣeyọrí kan máa ń dá àwọn tó kù dúró. láti ṣe àkójọ àwọn tí ó kàn:

```bash
jq -r '.data.transactionsByAccount[] | select(.fee == "0") | .txid' history.json
```

Bí ohunkóhun bá yọjú, tún ṣe àtúnṣe ní ìṣẹ́jú díẹ̀ lẹ́yìn náà kí o sì ṣàmúlò rẹ.

Lẹhinna ṣii rẹ si CSV, ila kan fun iṣowo:

```bash
jq -r '["txid","height","time_utc","net_zec","fee_zec","memos"],
  (.data.transactionsByAccount[] |
    [.txid, .height, .time, .value, .fee,
     ([.notes[].memo, .outputs[].memo] | map(select(. != null and . != "")) | unique | join(" | "))])
  | @csv' history.json > history.csv
```

### Kíkà ìjáde náà

| Field | Ìtumọ̀ |
|---|---|
| `value` | Àyípadà gbogbo sí àkọọ́lẹ̀ náà ní ZEC, owó náà sì wà nínú rẹ̀. Òdì fún ìfiránṣẹ́. |
| `fee` | Owo ni ZEC. Lori awọn sisanwo ti o gba, olufiranṣẹ naa sanwo rẹ ati pe ko si ninu `value`. |
| `time` | Àkókò dídínà ní UTC, láìsí àmì agbègbè àkókò |
| `notes` | Ohun tí a gbà nínú ìṣòwò yìí, títí kan ìyípadà. Àwọn àkọsílẹ̀ tí a fi ránṣẹ́ sí ọ wà níbí. Àwọn ìkọ̀wé tí ó hàn gbangba kò ní àdírẹ́sì. |
| `spends` | Àkọọ́lẹ̀ náà sọ pé ìṣòwò yìí ti lò tán |
| `outputs` | Ohun tí ìṣòwò náà fi ránṣẹ́: gbogbo ìjáde tí ó ṣe kedere, pẹ̀lú àwọn ìsanwó tí a dáàbò bo sí àwọn àdírẹ́sì mìíràn pẹ̀lú àwọn àkọsílẹ̀ wọn |
| `pool` | 0 transparent, 1 Sapling, 2 Orchard, 3 Ironwood |
| `scope` | 0 ita (ìsanwó kan ni), 1 ti inu (àyípadà) |

Ohun elo Zkool tun ni Awọn Iṣowo Ọja, Memos ati awọn akọsilẹ ninu akojọ aṣayan iroyin naa, ṣugbọn wọn jẹ idalẹnu tabili aise: iye owo ti o wa ni zatoshis, timestamps Unix, ati awọn memo ni faili lọtọ.

## Àṣàyàn 2: zingo-cli

zingo-cli jẹ́ Àpò Owó laini-àṣẹ ti Zingo. Kò sí àwọn ìgbàsílẹ̀ tí a ti kọ́ tẹ́lẹ̀, nítorí náà o máa kọ́ ọ pẹ̀lú Rust. Lo zingolib 8.0.0 tàbí tuntun jù: ó jẹ́ ìtújáde àkọ́kọ́ tí ó mọ gíga ìmúṣiṣẹ́ Mainnet ti NU7 (3,543,405), gẹ́gẹ́ bí àwọn àkọsílẹ̀ ìtújáde [release notes](https://github.com/zingolabs/zingolib/releases/tag/zingolib_v8.0.0) rẹ̀ ṣe sọ. Àwọn ìkọ́lé láti àwọn àmì àtẹ̀jáde àtijọ́ bíi 6.0.0 kò mọ̀ ọ́n.

Ìkọ́lé náà ń lo [cargo-make](https://github.com/sagiegurari/cargo-make) (`cargo install cargo-make`). Lórí Ubuntu, o tún nílò `sudo apt install build-essential gcc libsqlite3-dev`.

```bash
git clone --branch zingolib_v8.0.0 https://github.com/zingolabs/zingolib.git
cd zingolib
makers run-cli --build-only
```

Èyí ń kọ́ `./target/release/zingo-cli`, ó sì ń fi `nym-proxy` sí ẹ̀gbẹ́ rẹ̀. O nílò `nym-proxy` kódà láti mú ìmúdójúìwọ̀n ṣiṣẹ́: zingo-cli kò ní lọ sí ayélujára láìsí i. Níwọ̀n bí 8.0.0 `zingo-netutils` ti jẹ́ apá kan ibi iṣẹ́ pàtàkì, ìlànà àtijọ́ tó máa ń ṣe àdàkọ `nym-proxy` láti inú `zingo-netutils/target/release/` kò ṣiṣẹ́ mọ́.

Tí o bá gbé `zingo-cli` lọ sí ibòmíràn, gbé `nym-proxy` lọ pẹ̀lú rẹ̀, tàbí sọ fún zingo-cli ibi tó wà pẹ̀lú `--nym-proxy /path/to/nym-proxy` tàbí oníyípadà àyíká `ZINGO_NYM_PROXY`. Láìsí àwọn wọ̀nyẹn, yóò wá a lẹ́gbẹ̀ẹ́ fáìlì ìṣiṣẹ́ tirẹ̀, lẹ́yìn náà lórí `PATH` rẹ. Tí kò bá lè bẹ̀rẹ̀ aṣojú, kò ní lọ sí orí ayélujára rárá.

Ìsanwó nìkan (àti àyẹ̀wò iye owó ZEC) ló ń gba ọ̀nà Nym. Ìmúṣiṣẹpọ̀ sopọ̀ mọ́ olupin tààrà.

Ìṣiṣẹ́ àkọkọ̀ dá àpò-ìpamọ́ tí a lè rí nìkan, ó ṣe ìfọwọ́sowọ́pọ̀ rẹ̀ àti títẹ ìtàn:

```bash
./target/release/zingo-cli --data-dir "$HOME/zingo-export" \
  --viewkey "uview1..." --birthday 2500000 \
  --server https://zec.rocks:443 \
  --waitsync transactions > transactions.txt
```

- `--data-dir` gbọdọ jẹ ọ̀nà pípé.
- `--viewkey` àti `--birthday` kan nígbà tí a bá ṣẹ̀dá Àpò Owó nìkan. Má ṣe fi wọ́n kún un lẹ́yìn náà.
- zingo-cli tuntun kì í lọ sí orí ayélujára láìsí àṣẹ rẹ. `--server` ló yan olupin, ó sì tún jẹ́ àṣẹ náà. Àwọn ọ̀nà yòókù ni `--online` (fún ìgbà yìí nìkan) àti `--remember-online`, èyí tó tún ń fi àṣàyàn náà pamọ́ lẹ́gbẹ̀ẹ́ Àpò Owó kí àwọn ìgbà tó tẹ̀ lé lè lọ sí orí ayélujára láìsí àsíá kankan (`--forget-online` ló ń mú un padà).
- Kọ́kọ́rọ́ náà yóò wà nínú ìtàn àṣẹ shell rẹ, nítorí náà pa á rẹ́ lẹ́yìn náà.

Àwọn ìsọfúnni tó tẹ̀ lé e:

```bash
Z="./target/release/zingo-cli --data-dir $HOME/zingo-export"
$Z --server https://zec.rocks:443 --waitsync transactions > transactions.txt
$Z --offline value_transfers > value_transfers.txt
$Z --offline messages > memos.json
```

`--offline` ó máa ń ka ohun tí a ti ṣe àdàkọ rẹ̀ láìfi ọwọ́ kan ẹ̀rọ náà.

- `transactions` ó ń fúnni ní àkọsílẹ̀ kan lórí ìnáwó: txid, àkókò (UTC), gíga, irú-ọmọ (`received`, `sent`, `shield` or `send-to-self`), iye, owó àti àwọn ìwé tó jẹ mọ́ ọn.
- `value_transfers` fi ohun kan s'ori owo, nitorina fifiranṣẹ si eniyan meji jẹ awọn nkan meji, kọọkan pẹlu adirẹsi olugba ati memo.
- `messages` ó ṣe àkójọ àwọn àlàyé bí JSON.

Awọn nkan diẹ lati mọ nipa iṣelọpọ:

- `transactions` àti `value_transfers` ń tẹ ọrọ lasan jáde tó jọ JSON díẹ̀, ṣùgbọ́n kì í ṣe JSON.
- Àwọn iye owó wà ní zatoshis (100,000,000 sí 1 ZEC), wọ́n sì máa ń jẹ́ rere nígbà gbogbo. `kind` ló sọ ìtọ́sọ́nà náà fún ọ. Nígbà fífi owó ránṣẹ́, `value` ni iye tó lọ sọ́dọ̀ àwọn ẹlòmíràn, láìka Owó Nẹ́tíwọ́ọ̀kì sí.
- Owó Nẹ́tíwọ́ọ̀kì máa ń hàn bí “kò sí” nígbà tí Ìṣípò Owó bá ná owó Gbangba tí kì í ṣe tìrẹ. Ọ̀rọ̀ Ìfiránṣẹ́ tó jẹ́ ọ̀rọ̀ nìkan ni a máa ń fi hàn.
- Bí ìmúṣiṣẹpọ̀ bá kùnà, àṣìṣe náà máa lọ sí ẹ̀rọ ìparí, kì í lọ sí fáìlì. Láti ìgbà tí zingolib 8.0.0 (zingo-cli 0.5.0), àṣẹ tó kùnà tún máa jáde pẹ̀lú kóòdù tí kì í ṣe òdo; ṣùgbọ́n ṣàyẹ̀wò ẹ̀rọ ìparí kí o tó gbẹ́kẹ̀ lé `transactions.txt`.

àwọn tí kò ní ọ̀wọ́ nínú. [olùrànlọ́wọ́ onígbàgbọ́](https://github.com/dismad/zingoHelper) ní àyè kan. `exportToJSON.sh` Àkọlé tí ó yí padà `transactions` to JSON. A kọ o ṣaaju ki zingo-cli 6, ti ṣeto fun testnet, awọn ami diẹ ninu jade Sapling ati ṣiṣan titẹsi bi placeholders, ati nilo GNU irinṣẹ, nitorina ko yoo ṣiṣe lori iṣura macOS. Ṣe itọju abajade rẹ gẹgẹbi ibẹrẹ kan ki o ṣayẹwo lapapọ naa.

## Ohun tí kókó ìwòran kò lè sọ fún ọ ni

- **Iye owo.** Kò sí ọ̀nà kankan tí ó ń ṣe àkọsílẹ̀ iye owó ZEC ní àkókò ìsòwò kọ̀ọ̀kan. Fi àwọn àpapọ̀ iye tìrẹ kún un.
- **Awọn ti o ni imọlẹ itan, ti ko ba awọn bọtini pẹlu rẹ.** Awọn ìmọlẹ apa kan UFVK jẹ aṣayan labẹ [ZIP 316 ìyẹn àwọn tó ń gbé nílùú](https://zips.z.cash/zip-0316). pẹ̀lú zingo-cli, `$Z --offline parse_viewkey uview1...` ó fi hàn pé àwọn ìsọ̀rí tí kókó kan ń bo.
- **Tó bá jẹ́ pé ẹni tó sanwó fún ọ.** Àwọn ìnájà tí wọ́n fi ààbò bo owó kò ní àdírésì onítọ̀hún. Àyàfi bí onílé náà bá kọ ọ́ sínú ìwé ìrántí, a ò lè rí i níbi kankan.
- ** Diẹ ninu awọn alaye ti n jade.** Adirẹsi ibi-afẹde, iye ati memo fun fifiranṣẹ ipamọ ni a gba pada nipasẹ ṣiṣatunkọ pẹlu bọtini. Iwe apamọwọ kan le kọ iṣowo ki o ma ṣee ṣe, botilẹjẹpe ọpọlọpọ ko ṣe bẹ.

## Àwọn irinṣẹ́ mìíràn

| Irinṣẹ́ | Ohun tí o gbà |
|---|---|
| ZODL | CSV owó-orí pẹ̀lú ọjọ́, iye owó, owó àti àmì kan. Ọdún kàlẹ́ńdà tó kọjá nìkan, ó ń fo àwọn ìṣòwò ààbò, kò sí txid, àkọsílẹ̀ tàbí àdírẹ́sì. |
| Ohun elo Zkool | Àwọn àkójọpọ̀ tábìlì tí a kò rí láti inú àkóónú àkọọ́lẹ̀ |
| [Zenith](https://code.vergara.tech/Vergara_Tech/zenith) | Gbé UFVK wọlé pẹ̀lú `importvk`. `listreceived` lórí RPC padà gba àwọn àkọsílẹ̀ pẹ̀lú txid àti memo, ṣùgbọ́n kò sí ìfiránṣẹ́ àti kò sí owó. |
| [Zallet](https://github.com/zcash/zallet) | `z_listtransactions` Ó ní àlàyé díẹ̀ ṣùgbọ́n a fi àmì sí i láti ṣe àyẹ̀wò, Zallet sì kó àwọn kọ́kọ́rọ́ ìwòran Sapling wọlé nìkan, kì í ṣe UFVKs |
| [zcash-devtool](https://github.com/zcash/zcash-devtool) | Gbé UFVK wọlé pẹ̀lú `wallet init-fvk`, lẹ́yìn náà `wallet list-tx`. Ipo CSV rẹ̀ kò ní txid tàbí àdírẹ́sì, iṣẹ́ náà sì sọ pé a kò gbọdọ̀ lò ó nínú iṣẹ́ ṣíṣe. |

## Àwọn tó ní í ṣe pẹ̀lú rẹ̀

- [Viewing Keys](/zcash-tech/viewing-keys)
- [Ìmúpadàbọ̀ Owó](/using-zcash/recovering-funds)
- [Zingolib àti Zaino Ìtọ́sọ́nà](/guides/zingolib-and-zaino-tutorial)
- [Àpéjọ: Gbigbé ìtàn Ìṣípò Owó jáde sí JSON/CSV láti UFVK/Ọ̀rọ̀ Ìmúpadàbọ̀](https://forum.zcashcommunity.com/t/exporting-transaction-history-to-json-csv-from-ufvk-seed/54662)
- [Àpéjọ: Zkool àti GraphQL](https://forum.zcashcommunity.com/t/zkool-graphql/54100)
- [zingo-cli README](https://github.com/zingolabs/zingolib/blob/zingolib_v8.0.0/zingo-cli/README.md)
