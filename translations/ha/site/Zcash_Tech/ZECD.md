<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/ZECD.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# zecd — Uwar garken wallet mai fifita kariyar sirri

zecd uwar garken wallet ce ta Zcash mai fifita kariyar sirri [shielded-first], an gina ta bisa [librustzcash](https://github.com/zcash/librustzcash) kuma ana samun damar amfani da ita ta hanyar salon JSON-RPC na Bitcoin Core. Tana ba masu habbaka manhaja [developers] da masu haɗa tsarin biyan kuɗi API da suka saba amfani da shi, wanda ya dace da Bitcoin, don yin hulɗa da Zcash — yayin da take sanya Orchard (pool mafi kare sirri) a matsayin tsohon zaɓi. zecd, wadda [zec.rocks](https://zec.rocks) suka haɓaka, an tsara ta don maye gurbin ayyukan wallet na `zcashd` a tsarin aiki na zamani, na girgije.

**Sigar yanzu:** 0.5.0-rc3 (13 ga Yuli, 2026) — tare da tallafin Ironwood (NU6.3). Shigar ta hanyar `cargo install zecd` ko amfani da hoton Docker na hukuma.

---

## Takaitaccen bayani

- zecd **daemon na wallet (uwar garke)** ce — ba full node ba. Tana sarrafa makullai, bincike, tabbatar da mu'amala, da RPC ba tare da magana da tsarin P2P na Zcash ba.
- Tana amfani da **salon JSON-RPC na Bitcoin Core**: sunayen hanyoyi, tsarin filaye, tantancewa, da lambobin kuskure iri ɗaya ne — yawancin abokan hulɗar Bitcoin RPC suna aiki da Zcash kai tsaye.
- **Adireshoshin Orchard (masu kariya ta sirri) su ne tsohon zaɓi**; amfani da adireshoshin bayyane ga jama'a (t-address) da Sapling yana buƙatar kunna su a sarari ga kowane wallet.
- Tana haɗuwa da **full node na [Zebra](Zebra_Full_Node.md) da aka shirya da kansa** ta JSON-RPC na cikin gida — ba a buƙatar lightwalletd.
- **An tsara ta ba tare da riƙe yanayi ba**: Ana iya dawo da wallet gaba ɗaya daga jumlolin dawowa da wallet kaɗai, don haka ana iya watsar da kundin bayanai.
- **Ba madadin kai tsaye na zcashd ba**: Tana aiwatar da wasu daga cikin hanyoyin RPC na Zcash ne kawai, tare da bambance-bambancen ƙira da aka yi da gangan don kare sirri da tsaro.
- Ana ƙididdige kudin sarrafa mu'amalar bisa **ZIP-317** (ƙididdigar kuɗi tabbatacciya); ana ƙin kuɗin da mai amfani ya ƙayyade.
- Tana tallafa wa **saƙonnin sirri na mu'amalar kudi (ZIP-302)** ta fuskar Bitcoin RPC da aka saba.

---

## Wace matsala zecd ke warwarewa?

`zcashd` ta kasance haɗin node da wallet na asali na Zcash — an samo ta daga tushen lambar C++ na Bitcoin a 2016. Da shigewar lokaci, wannan ya haifar da matsaloli: lambar tana da wahalar kulawa, wallet ɗin yana da alaƙa ta kut-da-kut da node, kuma ana gabatar da adireshoshin bayyane ga jama'a a matsayin zaɓuɓɓuka masu muhimmanci kamar masu kariya ta sirri.

zecd ta raba alhakin wallet da yarjejeniyar nodes. **Matakin wallet na musamman** ne da ke tsakanin manhajoji da full node na Zebra, yana samar da:

- Tsabtataccen aiwatarwar Rust ta zamani da aka gina bisa librustzcash (labilin da ke tafiyar da Zodl da Zingo ma)
- Ƙira mai kare sirri tun daga tushe (adireshoshin Orchard sai dai idan an saita wani zaɓi)
- Fuskar RPC da ta dace da Bitcoin, wadda ke kawar da buƙatar koyon kayan aikin da suka keɓanta ga Zcash
- Tsarin da ba ya riƙe yanayi, kuma ake iya dawo da shi daga jumlolin dawowa da wallet, wanda ya dace da kwantena da tsarin girgije

---

## Tsarin gine-gine

zecd tana aiki da tsarin matakai uku:

```
Your app / Bitcoin RPC client
        ↓  JSON-RPC
       zecd
   (keys, scanning, proving, RPC)
        ↓  JSON-RPC (local only)
       Zebra
   (full node — consensus, mempool, chain data)
```

zecd tana sadarwa da Zebra **ta JSON-RPC na cikin gida kawai** — babu sadarwar tsakanin nodes, babu masu tsara bayanai na ɓangare na uku, babu lightwalletd. An tsara haɗin Zebra domin ya kasance na cikin gida kawai: zecd za ta ƙi aika bayanan shiga zuwa na'urar da kowa zai iya kaiwa ta intanet, sai an saita ta a sarari don rami mai tsaro da aka tabbatar ta wata hanya (misali WireGuard ko SSH).

---

## Muhimman fasaloli

### Mai fifita kariyar sirri, Orchard a tsohuwa

zecd tana amfani da Unified Addresses na Orchard a matsayin nau'in adireshin da aka zaɓa a tsohuwa. Ana buƙatar saitin bayyane ga kowane wallet don amfani da Sapling da pool na bayyane ga jama'a (t-address). Wannan ƙira tana rage haɗarin aika kuɗi ta hanyar bayyane ga jama'a bisa kuskure — matsalar kare sirri da aka saba gani a tsofaffin kayan aikin Zcash.

Ana iya saita tsarin kare sirri ga kowace kira ko a duniya baki ɗaya a cikin `[spend] privacy_policy`:

| Tsari | Yadda yake aiki |
|--------|----------|
| `AllowRevealedRecipients` (tsoho) | Yana ba da izinin aikawa ga waɗanda ke karɓa ta hanyar bayyane ga jama'a; yana bayyana adadin kuɗi da wanda ya karɓa a kan blockchain |
| `AllowRevealedAmounts` | Yana ba da izinin aikawa tsakanin pools (Sapling↔Orchard), amma yana ƙin waɗanda ke karɓa ta hanyar bayyane ga jama'a |
| `FullPrivacy` | Aikawa mai cikakken kariya ta sirri a pool guda kawai; yana ƙin waɗanda ke karɓa ta hanyar bayyane ga jama'a da aikawa tsakanin pools |
| `AllowFullyTransparent` | Yana kuma ba da izinin aikawa daga t zuwa t da aka biya daga UTXO na bayyane ga jama'a |

### Dacewa da RPC na Bitcoin Core

zecd tana aiwatar da salon JSON-RPC na Bitcoin Core tare da dacewa a waɗannan fannoni:

- Sunayen hanyoyi (misali `getblockchaininfo`, `getbalance`, `getnewaddress`, `listtransactions`, `sendtoaddress`, `sendmany`)
- Sunayen filaye da nau'ukansu a cikin amsoshi
- Tsarin kunshin JSON-RPC 1.0
- Tabbatarwa ta asali, shigarwar `rpcauth`, da tabbatarwa ta fayil ɗin cookie
- Lambobin kuskure da daidaita lambobin matsayin HTTP (HTTP 500 tare da jikin kuskure, ma'anar 401)

Wannan yana nufin yawancin ɗakunan biyan kuɗi na Bitcoin da ake da su, haɗin dandalan musayar kuɗi, da kayan aikin sa ido za su iya hulɗa da Zcash ta zecd ba tare da canjin lamba ba ko da kaɗan.

Ana gudanar da jerin gwajin dacewa (fiye da gwaje-gwaje 140) a kowane PR kan daemon na regtest mai aiki, kuma an kuma tabbatar da shi a kan testnet na jama'a.

### Saƙonnin sirri (ZIP-302)

zecd tana samar da damar amfani da fasalin saƙonnin sirri na Zcash ta fuskar Bitcoin RPC da aka saba — abin da babu shi a kayan aikin Bitcoin na yau da kullum:

- `sendtoaddress` tana karɓar saƙon sirri na hex na zaɓi a matsayin ƙarin siga a ƙarshe (har zuwa bytes 512; ana ƙinsa idan wanda zai karɓa yana amfani da adireshin bayyane ga jama'a)
- Abubuwan tarihin mu'amalar kudi daga `listtransactions` da `gettransaction` sun haɗa da filayen `memo` (hex) da `memoStr` (rubutun da aka fassara) idan wani fitarwar kuɗi ta ƙunshi saƙo
- Ana tallafa wa aika sifili na adadin kuɗi ga wanda ke karɓa ta adireshin mai kariya ta sirri, don amfani da saƙo kawai (tsarin `z_sendmany` “aika-saƙo-kawai”)

Wannan yana sa zecd ta dace da manhajojin da ke buƙatar saƙonni masu zaman kansu a kan blockchain tare da biyan kuɗi.

### An tsara ta ba tare da riƙe yanayi ba

zecd ba ta adana **wani yanayi a wajen blockchain da ba za a iya sake gina shi daga jumlolin dawowa da wallet kaɗai ba**. Ana iya samo dukkan bayanan wallet (`data.sqlite`) daga jumlolin dawowa da wallet — ana dawo da kuɗaɗen da ke da kariya ta sirri ba tare da sharaɗi ba; ana dawo da kuɗaɗen bayyane ga jama'a har zuwa iyakar rata da aka saita.

Don dawo da wallet daga jumlolin dawowa da wallet:

```sh
zecd init --restore --birthday <block-height>
```

Wannan yana sa kundin bayanai ya zama **abin watsarwa**: kwantena marar ma'ajiyar dindindin, wanda aka sake gina shi daga jumlolin dawowa da wallet a kowace farawa, ba ya rasa wani abu mai muhimmanci. Masu gudanarwa su ne ke da alhakin bin diddigin adireshoshin da suka bayar — zecd tana tunawa da adireshoshi ne kawai bayan sun karɓi kuɗi a kan blockchain.

Da gangan ba a saka lakabi ba. Domin lakabi ba su da tushe a kan blockchain kuma ba za a iya sake gina su daga jumlolin dawowa da wallet ba, zecd ba ta tallafa musu. Kiran hanyoyin lakabi yana dawo da kuskuren `method-not-found` (`-32601`).

### Ba ta buƙatar lightwalletd

zecd tana samo tubalan bayanai masu ƙanƙanta, yanayin bishiya, da ganin mempool kai tsaye daga JSON-RPC na Zebra. Babu wani lightwalletd da ake buƙatar gudanarwa ko kulawa da shi — hakan yana rage wahalar gudanarwa ga tsarin da mutum ya shirya da kansa.

### Tsarin girgije da kwantena

An tsara tsarin zecd da ba ya riƙe yanayi don yanayin Docker da Kubernetes:

- Ana samun cikakken tsarin Compose na Docker (`zebra → zecd`) a ma'ajiyar lambar
- Endpoint ɗin lafiya a tashar jiragen ruwa `9233` tare da gwaje-gwajen shirye-shirye da za a iya saitawa (`synced` ko `connected`)
- Zaɓin rajistar JSON mai tsari don bututun tattara rajista
- Kudin sarrafa mu'amalar tabbatattu na ZIP-317 — babu buƙatar oracle na kuɗi ko saitin kuɗi da hannu
- `bootstrap_from_keys` (a kunne a tsohuwa): idan kundin bayanai marar komai yana kusa da `keys.toml`, za a sake gina wallet kai tsaye a lokacin farawa — a tura ta ta hanyar hawa Secret guda ɗaya tare da farawa da PVC marar komai

---

## Tsarin kula da makullai

zecd tana tallafa wa tsarin kula da makullai guda uku, waɗanda suka dace da buƙatun turawa da tsaro daban-daban:

### 1. Ba a ɓoye ba (Tsoho — Buɗewa kai tsaye)

An naɗe jumlolin dawowa da wallet [seed phrase] a cikin fayil ɗin **age identity** (`keys.toml``identity.txt`). Da tsohon saitin `auto_unlock = true`, ana warware ɓoyewar jumlolin dawowa da wallet a cikin ƙwaƙwalwa yayin farawa, don a iya aika kuɗi ba tare da kulawar mutum ba, kuma ba a buƙatar kiran `walletpassphrase`.

Ya fi dacewa da: na'urorin sarrafa biyan kuɗi ta atomatik, wallet masu zafi na dandalan musayar kuɗi, da yanayin masu habbaka manhaja.

```sh
zecd init --datadir ./data --wallet default --account-name primary
```

> Ajiye `identity.txt` **a wajen** kundin bayanai a mainnet — duk wanda ya karanta fayilolin biyu yana da ikon kashe kuɗi.

### 2. An ɓoye (An kare da kalmar sirri)

Ana kunshe mnemonic da kalmar sirri (age scrypt) maimakon fayil ɗin identity. Wallet yana farawa a kulle; `walletpassphrase "<pass>" <timeout>` yana buɗe shi na tsawon lokacin da aka bayar, sannan ya sake kulle kansa idan lokacin ya ƙare — kamar yadda wallet ɗin Bitcoin Core da aka ɓoye yake aiki.

Ya fi dacewa da: wallet masu zafi waɗanda ba sa buƙatar ikon kashe kuɗi ba tare da mai aiki ba; ayyukan mai gudanarwa na hulɗa.

```sh
zecd init --datadir ./data --encrypt
# later: walletpassphrase "my-passphrase" 300
```

### 3. Mai sa ido kawai (UFVK — Babu makullin kashe kuɗi)

An fara shi da Unified Full Viewing Key (UFVK) da aka fitar daga wani wallet. Zai iya karɓar kuɗi, bincika, da bayar da rahoton ma'auni — amma ba zai iya sa hannu kan mu'amalar kudi ba. Ya dace da sa ido, daftarin kuɗi, ko nodes na bincike daban da wallet mai sa hannu.

```sh
# On the signing wallet's host:
zecd export-ufvk

# On the watch-only host:
zecd init --datadir ./data-watch --ufvk "uview1..." --birthday <height>
```

---

## Ajiyar madadin da dawo da bayanai

Ana iya dawo da kuɗaɗe daga **mnemonic kaɗai**. Duk sauran abubuwa ma'ajiyar wucin gadi ce.

| Abin ajiyewa | Wuri | Abin da yake karewa | Ajiye madadinsa? |
|----------|----------|-----------------|----------|
| **Mnemonic mai kalmomi 24** | Ana nuna shi sau ɗaya a `zecd init` | Kuɗaɗen — rasa shi na nufin asara ta dindindin | **Eh — a wajen intanet (takarda/HSM)** |
| `keys.toml` | `<wallet dir>/keys.toml` | Seed da aka ɓoye + ranar farawa + network | **Eh — a matsayin Secret** |
| `identity.txt` | `[keys] age_identity` | Yana warware `keys.toml` (ikon kashe kuɗi) | **Eh — daban da `keys.toml`** |
| Tsayin ranar farawa | Cikin `keys.toml` | Yana sa dawo da bayanai ya yi sauri (duk wani tsayi kafin mu'amalar farko) | Yi rikodi tare da mnemonic |
| `data.sqlite` | `<wallet dir>/data.sqlite` | Ma'ajiyar wucin gadi ta wallet — ana sake gina ta daga seed lokacin dawowa | A'a — abin watsarwa ne |
| `blocks/` | `<wallet dir>/blocks/` | Ma'ajiyar tubalan bayanai masu ƙanƙanta | A'a — kar a tura; tana iya girma sosai |
| `.cookie` | `<datadir>/.cookie` | Cookie na RPC na wucin gadi | A'a — ana sake ƙirƙirarsa a lokacin farawa |

> **Dole ne kundin bayanai ya kasance a kan na'urar gida.** Makullin zecd na hana gudanar da kwafi fiye da ɗaya a lokaci guda (`<datadir>/.lock`) makulli ne na shawarar OS — ba ya aiki a tsakanin na'urori. Kada a taɓa raba kundin bayanai da ake iya karantawa da rubutawa a tsakanin na'urori (NFS, Kubernetes `ReadWriteMany`) — kwafuffukan zecd guda biyu za su lalata DB na wallet. Yi amfani da kundin ajiya na `ReadWriteOnce` a cikin Kubernetes.

---

## Jerin hanyoyin RPC da aka amince da su

Ga tsarin da zubewar bayanan shiga za ta iya haifar da babban bala'i, zecd tana tallafa wa takaita fuskar RPC zuwa jerin hanyoyin da aka zaɓa:

```toml
[rpc]
allowed_methods = ["getblockchaininfo", "getbalance", "getnewaddress", "listtransactions"]
```

Duk hanyar da ba ta cikin jerin tana dawo da `-32601` (HTTP 404) — ba za a iya bambance ta da hanyar da babu ita ba, don haka uwar garken da aka tsaurara saitinta ba ta bayyana abin da ta kashe ba. Mai ƙirƙirar daftarin karɓar kuɗi kawai zai iya kashe `sendtoaddress`, `sendmany`, da `stop` don rage girman illa daga abokin hulɗa da aka kutsa masa.

---

## Muhimman bambance-bambance daga RPC na Bitcoin Core

Masu habbaka manhaja da ke ƙaura daga Bitcoin ko kayan aikin zcashd ya kamata su san waɗannan bambance-bambancen da aka yi da gangan:

| Hali | Bitcoin Core | zecd |
|----------|-------------|------|
| Tsarin adireshi | `1...` / `bc1...` | `u1...` (Unified Address na Orchard) — abokan hulɗar da ke fassara adireshi daga rubutu ba za su iya karanta shi a matsayin adireshin Bitcoin ba |
| Lakabi | Cikakken ma'ajiyar lakabi | Ba a aiwatar ba — `setlabel`, `listlabels`, da sauransu suna dawo da `-32601` |
| Kudin sarrafa mu'amalar | Mai amfani na iya saitawa; kasuwar kuɗi | Kudin tabbatattu na ZIP-317 kawai; ana ƙin `settxfee`, `fee_rate`, `subtractfeefromamount` da `-8` |
| Saƙonnin sirri | Ba a tallafa musu ba | `sendtoaddress` tana karɓar saƙon sirri na hex; tarihin mu'amala yana da filayen `memo` + `memoStr` |
| Tabbatarwar da ake buƙata don kashe kuɗi | 1 | 3 (canjin kuɗin kansa) / 10 (na wani) — ana iya saitawa ta `trusted_confirmations` / `untrusted_confirmations` |
| `listsinceblock` bayan sake tsara chain | Yana komawa zuwa cokali mai yatsu | Yana dawo da `-5` (Ba a sami tubalin bayanai ba) idan cursor ya ɓace saboda sake tsara chain — sake saita tushe da kira marar siga |
| Masu karɓa iri ɗaya a `sendmany` | Kuskure | Mai fassara JSON yana tattara kwafuffuka (na ƙarshe ne ke aiki) kafin zecd ya gan su — kada a jera adireshi iri ɗaya sau biyu |
| Ma'auni yayin daidaitawar farko | Yana dakatawa ko jiran shiri | Yana bayar da ma'auni na wucin gadi — a kafa sharadin sarrafa kai tsaye bisa `GET /readyz` (yana dawo da 503 har sai an gama daidaita bayanai kuma an share tarin ayyukan ƙarin bayanai) |
| `minconf 0` a cikin `getbalance` | Ma'aunin tabbatarwa sifili | Ana nuna shi a matsayin 1 — ba za a taɓa iya kashe kuɗin da ke cikin note mai kariya ta sirri ba kafin a haƙa shi |

---

## Farawa da sauri

**Abubuwan da ake buƙata:** Zebra yana aiki a gida tare da `rpc.listen_addr = 127.0.0.1:18234` (testnet).

Shigarwa daga crates.io (0.4.3+):

```sh
cargo install zecd
```

Ko gina ta daga lambar tushe:

```sh
git clone https://github.com/zecrocks/zecd && cd zecd
cargo build --release
```

```sh
# 1. Initialize a testnet wallet (generates a 24-word mnemonic and an account)
zecd --datadir ./data --testnet init --wallet default --account-name primary

# 2. Start the daemon (syncs in background, serves JSON-RPC on port 18232)
zecd --datadir ./data --testnet \
    --rpcuser zec --rpcpassword secret --rpcbind 127.0.0.1 --rpcport 18232
```

**Yin hulɗa ta curl:**

```sh
curl -s --user zec:secret --data-binary \
  '{"jsonrpc":"1.0","id":"1","method":"getblockchaininfo","params":[]}' \
  -H 'content-type: text/plain;' http://127.0.0.1:18232/
```

**Yin hulɗa ta Python (ta amfani da labilin RPC na Bitcoin):**

```python
from bitcoinrpc.authproxy import AuthServiceProxy
rpc = AuthServiceProxy("http://zec:secret@127.0.0.1:18232")
print(rpc.getblockchaininfo())
addr = rpc.getnewaddress()          # returns a u1... Orchard Unified Address
print(rpc.getbalance())
print(rpc.listtransactions("*", 20))

# Send with a shielded memo
rpc.sendtoaddress(addr, 0.001, "", "", False, "48656c6c6f205a6563617368")  # hex memo
```

**Dawo da wallet daga seed:**

```sh
zecd --datadir ./data init --restore --birthday 2500000
# paste your 24-word mnemonic when prompted
```

---

## Tashoshin jiragen ruwa na tsoho

| Network | RPC na zecd | RPC na Zebra (na baya) | Lafiya |
|---------|----------|---------------------|--------|
| Mainnet | 8232 | 8234 | 9233 |
| Testnet | 18232 | 18234 | 9233 |

---

## zecd da zcashd da Zaino

| | zcashd | Zaino | zecd |
|--|--------|-------|------|
| Matsayi | Full node + wallet | Mai tsara bayanai (yana maye gurbin lightwalletd) | Uwar garken wallet kawai |
| Harshe | C++ | Rust | Rust |
| Matsayi | An daina amfani da shi | Yana aiki | Yana aiki (v0.5.0-rc3, Yuli 2026) |
| Pool na tsoho | Bayyane ga jama'a | Bai shafi ba | Orchard (mai kariya ta sirri) |
| Salon RPC | Na musamman ga zcashd | gRPC (lightwalletd) | JSON-RPC na Bitcoin Core |
| Yana buƙatar full node | Eh (shi kansa) | Zebra ko zcashd | Zebra |
| Dawo da bayanai ba tare da yanayi ba | A'a | Bai shafi ba | Eh (seed kaɗai) |
| Saƙonnin sirri masu kariya ta sirri | Eh (`z_sendmany`) | Bai shafi ba | Eh (ta fuskar Bitcoin RPC) |
| Mai sa ido kawai (UFVK) | Eh | Eh | Eh |
| Ya dace da tsarin girgije | A'a | Kaɗan | Eh |
| Shigarwa | Gina/binary | Gina | `cargo install zecd` |

---

## Shafuka masu alaƙa

- [Zebra Full Node](Zebra_Full_Node.md) — full node ɗin da zecd ke haɗawa da shi
- [Zaino Indexer](Zaino.md) — wata hanyar tsara bayanai (tana maye gurbin lightwalletd)
- [Zakura Node](Zakura_Node.md) — wani aiwatarwar full node (an samo shi daga Zebra)
- [Viewing Keys](Viewing_Keys.md) — yadda zecd ke binciken chain ta amfani da makullan duba asusu
- [Wallets](/using-zcash/wallets) — bayyani kan tsarin wallet

## Albarkatu

- [zecd GitHub (zecrocks/zecd)](https://github.com/zecrocks/zecd)
- [zecd Littafin jagorar ayyuka](https://github.com/zecrocks/zecd/blob/main/docs/OPERATIONS.md)
- [zec.rocks](https://zec.rocks)
- [librustzcash — babban labilin cryptography na Zcash](https://github.com/zcash/librustzcash)
- [ZIP-317: Tsarin kuɗin canja wuri gwargwadon ƙima](https://zips.z.cash/zip-0317)
- [ZIP-302: Saƙonnin sirri masu kariya ta sirri](https://zips.z.cash/zip-0302)
- [Zodl wallet (mai dacewa da librustzcash)](https://github.com/zodl-inc/zodl-ios)
