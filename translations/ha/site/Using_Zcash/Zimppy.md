<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zimppy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zimppy.xyz

## Taƙaitaccen Bayani

- **Zimppy** tsarin biyan kuɗi ne da aka gina da fifita sirrin kuɗi, don wakilan AI masu amfani da Zcash Machine Payment Protocol (MPP)
- **Ajiya sau ɗaya** a kan blockchain (kimanin daƙiƙa 25 ga kowane tubalin bayanai tun daga NU7), sannan a yi **buƙatu marasa iyaka nan take** ba tare da hulɗa da blockchain ga kowace buƙata ba
- Yana tallafa wa biyan kuɗi na **Zcash mai cikakken kariya ta sirri (Orchard)** — ana ɓoye mai aikawa, mai karɓa, adadin kuɗi da sakon sirri
- Yana aiki da **TypeScript da Rust SDKs** don sauƙaƙa haɗa shi cikin hanyoyin AI da sabar API
- Ya dace da **LLM APIs, kasuwannin bayanai, sabar kayan aikin MCP**, da duk wani yanayin biyan kuɗi na M2M

---

> **Zimppy** ita ce hanyar biyan kuɗi ta Machine Payment Protocol (MPP) don Zcash wadda ke tallafa wa biyan kuɗi masu kariya ta sirri da bayyane ga jama'a. Ajiya sau ɗaya a kan blockchain, sannan a yi buƙatun mai ɗauke da izini marasa iyaka nan take ba tare da hulɗa da chain ga kowace buƙata ba.

---

## Abubuwan da ke Ciki

1. [Menene Zimppy.xyz?](#what-is-zimppyxyz)
2. [Me Ya Sa Biyan Kuɗi Masu Kariya Ta Sirri Suke Da Muhimmanci Ga Wakilan AI?](#why-shielded-payments-for-ai-agents)
3. [Machine Payment Protocol (MPP)](#machine-payment-protocol-mpp)
4. [Yadda Zimppy Ke Aiki](#how-zimppy-works)
   - [Zaman Amfani (An Shawarta)](#sessions-recommended)
   - [Yawo](#streaming)
   - [Caji](#charge)
5. [Amfanin Aikace-aikace da Misalai](#use-cases--examples)
6. [Shigarwa](#installation)
7. [Saita Wallet ɗin Zimppy](#setting-up-the-zimppy-wallet)
8. [Haɗa Zimppy](#integrating-zimppy--typescript-sdk)
   - [Server (Mai Kariya Ta Sirri)](#typescript-server--shielded)
   - [Server (Bayyane Ga Jama'a)](#typescript-server--transparent)
   - [Abokin Ciniki](#typescript-client)
9. [Haɗa Zimppy - SDK na Rust](#integrating-zimppy--rust-sdk)
   - [Server (Axum)](#rust-server-axum)
   - [Abokin Ciniki](#rust-client)
10. [Jagorar CLI](#cli-reference)
11. [Muhimman Fasali](#key-features)
12. [Tsarin Gine-gine](#architecture)
13. [Misalai da Gwaje-gwaje](#examples--demos)

---

## Menene Zimppy.xyz?

**Zimppy.xyz** tsarin biyan kuɗi ne da aka gina da fifita sirrin kuɗi, wanda aka ƙera musamman don wakilan AI da ayyukan inji-zuwa-inji (M2M) masu sarrafa kansu. Yana aiwatar da **Machine Payment Protocol (MPP)** ta amfani da **Zcash** a matsayin kuɗin da yake dogaro da shi, kuma yana ba da damar biyan kuɗi masu kariya ta sirri gaba ɗaya da kuma waɗanda suke bayyane ga jama'a.

Ba kamar tsarin biyan kuɗi na blockchain na gargajiya ba, inda kowa zai iya ganin kowace mu'amalar kudi a fili a kan blockchain, an tsara Zimppy bisa tsarin zaman amfani wanda ke kawar da jinkirin kowace buƙata tare da kiyaye sirrin rubutun ƙididdiga. Wannan ya sa ya dace musamman ga wakilan AI da suke buƙatar biyan kuɗin API, bayanai, ƙarfin lissafi ko kayan aikin AI ta atomatik, ba tare da tona bayanan halayen amfani ba.

### Muhimman Siffofi

- **Ajiya sau ɗaya** a kan blockchain (kimanin daƙiƙa 25 ga kowane tubalin bayanai na Zcash tun daga NU7; a da daƙiƙa 75)
- **Buƙatu marasa iyaka nan take** bayan buɗe zama, ba tare da hulɗa da chain ga kowace buƙata ba
- **Biyan kuɗi masu kariya ta sirri** suna ɓoye mai aikawa, mai karɓa, adadin kuɗi da sakon sirri ta amfani da tsarin Orchard na Zcash
- **Biyan kuɗi bayyane ga jama'a** suna amfani da adireshoshin T na musamman ga kowace ƙalubale don hana sake amfani, ba tare da cikakken sirri ba
- **Ya dace da ƙa'idoji**, ƙalubalen HMAC-SHA256, kurakuran RFC 9457, gano `/.well-known/payment`

---

## Me Ya Sa Biyan Kuɗi Masu Kariya Ta Sirri Suke Da Muhimmanci Ga Wakilan AI?

Ga wakilan AI da ke gudanar da ayyuka masu muhimmanci, kamar binciken shari'a, tambayoyin lafiya, nazarin kuɗi da leƙen asirin gasa, **kowane biyan kuɗi na jama'a yana tona bayanan ayyuka**. Zimppy ita ce kaɗai hanyar biyan kuɗi ta MPP da **ke ba da sirri tun daga farko**.

### Teburin Kwatanta Sirri

| Siffa | Sarkokin Jama'a (USDC, ETH) | Zimppy Mai Kariya Ta Sirri | Zimppy Bayyane Ga Jama'a |
|---|---|---|---|
| **Mai aikawa** | Ana gani | A ɓoye | Ana gani |
| **Mai karɓa** | Ana gani | A ɓoye | Ga kowace ƙalubale (ba za a iya danganta su da juna ba) |
| **Adadin kuɗi** | Ana gani | A ɓoye | Ana gani |
| **Sakon sirri** | Ana gani | A ɓoye | Babu |
| **Kariya Daga Sake Amfani** | Babu | Haɗa sakon sirri | Adireshin T na kowace ƙalubale |
| **Tsarin Amfani da Sabis** | Ana iya dangantawa | Mai zaman kansa | Ba za a iya danganta su ba (sabon adireshi) |

### An Warware Matsalar Jinkiri Ta Hanyar Zaman Amfani

> *"Amma tubalan bayanai na Zcash har yanzu suna ɗaukar daƙiƙa 25 (daƙiƙa 75 kafin NU7)."*

**Zaman amfani suna warware wannan.** Jira tabbaci a kan blockchain yana faruwa **sau ɗaya kawai** lokacin ajiya. Kowace buƙata da za ta biyo baya tana faruwa nan take.

```
Agent  ->  deposit 100,000 zat           (one on-chain tx, ~25s)
Agent  ->  open session                  (bearer token issued)
Agent  ->  request -> response           (0ms - no chain interaction)
Agent  ->  request -> response           (0ms - no chain interaction)
Agent  ->  request -> response           (0ms - no chain interaction)
           ... hundreds of requests ...
Agent  ->  close session                 (refund unused balance)
```

**Biya sau ɗaya, yi kira nan take, a dawo maka da ragowar kuɗi.** Babu jinkiri ga kowace buƙata.

---

## Machine Payment Protocol (MPP)

**Machine Payment Protocol (MPP)** ƙa'ida ce ta gama-gari da ke ba wa wakilan manhaja masu sarrafa kansu (wakilan AI, bot da rubutun umarni) damar ganowa, tattaunawa da biyan buƙatun kuɗi don samun damar API, duk ba tare da sa hannun mutum ba.

### Yadda MPP Ke Haɗuwa Da APIs

MPP yana bin tsarin HTTP **402 Ana Buƙatar Biyan Kuɗi**:

1. **Wakili ya nemi** wani abu daga hanyar API mai kuɗi.
2. **Server ya amsa** da `402 Payment Required` da sa hannun ƙalubale (adadin kuɗi, mai karɓa, sakon sirri).
3. **Wakili ya biya** ta amfani da hanyar biyan kuɗi mai jituwa (misali, Zimppy Zcash mai kariya ta sirri).
4. **Wakili ya sake gwada** buƙatar tare da `Authorization: Payment {txid}`.
5. **Server ya tantance** biyan kuɗin ta hanyar rubutun ƙididdiga (buɗe bayanan Orchard IVK, duba adadin kuɗi da sakon sirri).
6. **Server ya amsa** da `200 OK` da kanun `Payment-Receipt`.

### Bin Ƙa'idoji

- **Sa hannu kan ƙalubalen HMAC-SHA256**
- Tsarin amsa kurakurai na RFC 9457
- Hanyar `/.well-known/payment` don gano hanyar biyan kuɗi ta atomatik
- **Incoming Viewing Key IVK na Orchard** don tantance biyan kuɗi a gefen server ba tare da fallasa maballan kashe kuɗi ba

---

## Yadda Zimppy Ke Aiki

### Zaman Amfani (An Shawarta)

Zaman amfani su ne babban tsarin hulɗa. Wakilin yana saka ma'auni a kan blockchain sau ɗaya, ya karɓi alamar izini, sannan ya yi amfani da ita ga duk buƙatun da za su biyo baya ba tare da jinkiri ba.

```
Agent  ->  deposit 100,000 zat           (on-chain, ~75s one-time)
Agent  ->  open session                  (bearer token issued)
Agent  ->  GET /api/query + bearer       (instant, balance deducted)
Agent  ->  GET /api/query + bearer       (instant, balance deducted)
Agent  ->  close session                 (refund unused balance on-chain)
```

**Ya fi dacewa da:** Yawan kiran API, aiwatar da LLM, maimaita neman bayanai.

---

### Yawo

Biyan kuɗi gwargwadon kowane kaddarar dijital ga abun ciki da ake aika ta **Server-Sent Events (SSE)**. Server yana cire kuɗi daga ma'aunin zaman amfani bisa kowace kalma ko kaddarar dijital da aka aika.

```
Agent  ->  open session with deposit
Agent  ->  GET /api/stream (SSE)
Server ->  stream word by word, deducting per token
Agent  ->  close session, refund remaining
```

**Ya fi dacewa da:** Amsoshin yawo na LLM, rafukan bayanai na ainihin lokaci, kayan aikin AI masu cajin kowane kaddarar dijital.

---

### Caji

Biyan kuɗi guda mai kariya ta sirri ga kowace buƙata. Ana aiwatar da cikakken tsarin HTTP 402 ga kowace kira. Ya dace idan buƙatu ba su da yawa ko kuma suna da babban ƙima.

```
Agent  ->  GET /api/resource
Server ->  402 + challenge (amount, recipient, memo)
Agent  ->  shielded ZEC with memo "zimppy:{challenge_id}"
Agent  ->  GET /api/resource + Authorization: Payment {txid}
Server ->  decrypt with Orchard IVK, verify amount + memo
Server ->  200 OK + Payment-Receipt
```

**Ya fi dacewa da:** Buƙatu guda masu babban ƙima, kiran API da ba a yawan yi, hanyoyin bayanai na musamman.

---

## Amfanin Aikace-aikace da Misalai

### 1. Wakilin AI

Wani wakilin AI na shari'a yana bincika rumbun bayanan shari'o'in kotu mai kuɗi. Ta amfani da zaman amfani masu kariya ta sirri na Zimppy, ba za a ga asalin kamfanin lauyoyi ko takamaiman tambayoyin a kan blockchain ba — hakan yana kare sirrin lauya da abokin ciniki a matakin tsarin fasaha.

```
Agent opens session (100,000 zat deposit)
-> GET /api/cases?q=patent+infringement+2024     (instant)
-> GET /api/cases?q=prior+art+semiconductor      (instant)
-> GET /api/document/US11234567B2                (instant)
Session closed, unused balance refunded
```

### 2. Wakilin AI Don Hanyar Aikin Tambayoyin Lafiya

Wani wakilin tantance cututtuka na likita yana bincika rumbunan bayanan asibiti da dama. Biyan kuɗi masu kariya ta sirri suna tabbatar da cewa ba za a iya danganta tsarin tambayoyin marasa lafiya tsakanin masu samar da sabis ba.

### 3. Wakilin Nazarin Kuɗi

Wani wakilin cinikin kadarori ta algorithm yana biyan API na bayanan kasuwa na ainihin lokaci. Biyan kuɗi bayyane ga jama'a suna amfani da sababbin adireshoshin T ga kowace ƙalubale, don hana danganta tsarin amfani tsakanin masu sayar da bayanai.

### 4. MCP Tool Server, Kayan Aikin AI Masu Kuɗi

Wani server na MCP (Model Context Protocol) yana samar da kayan aikin AI masu kuɗi. Kowane amfani da kayan aiki yana jawo caji na Zimppy, yana ba da damar gina kasuwa ta damar AI da ake samun kuɗi daga gare su.

### 5. Taƙaita LLM, Biya Ga Kowace Kaddarar Dijital

Wani sabis na taƙaita LLM yana cajin wakilai ga kowace kaddarar dijital ta amsa ta hanyar yawo na SSE, tare da cire kuɗi daga ma'auni ta atomatik da mayar da kuɗin da ba a yi amfani da shi ba daga ma'aunin da aka biya tun da farko.

---

## Shigarwa

### Node.js / TypeScript

```bash
npm install zimppy          # CLI + wallet
npm install zimppy-ts       # TypeScript SDK
```

### Rust

```toml
[dependencies]
zimppy-core = "0.5"         # Rust verification engine
zimppy-rs = "0.5"           # Rust SDK (charge, session, axum)
```

---

## Saita Wallet ɗin Zimppy

CLI na Zimppy yana samar da cikakkiyar hanyar sarrafa wallet. Ana samun duk umarni ta hanyar `npx zimppy`.

### Mataki na 1 : Ƙirƙiri Wallet

```bash
npx zimppy wallet create
```

Yana samar da maballan rubutun ƙididdiga sannan ya nuna **jumlolin dawowa da wallet**. Ajiye su amintacce — ba za a iya dawo da su idan sun ɓace ba.

### Mataki na 2 : Duba Adireshinka Da Ma'auninka

```bash
npx zimppy wallet whoami
```

Yana nuna **Unified Address (UA)** ɗinka, **adireshin T**, ma'auni na yanzu da hanyar sadarwa mai aiki.

```bash
npx zimppy wallet balance --all
```

Yana nuna cikakken bayanin ma'aunin kowane account a cikin duk account ɗin ZIP-32.

### Mataki na 3 : Saka Kuɗi A Wallet Ɗinka

Aika ZEC zuwa adireshin karbar kudi ɗinka daga kowane wallet ko dandali na cinikin kudaden dijital mai jituwa da Zcash. Ana aika ajiyar kuɗi masu kariya ta sirri kai tsaye zuwa account ɗin Orchard ɗinka.

### Mataki na 4 : Aika Kuɗi Kuma Ka Sa Su Kariya Ta Sirri

```bash
# Send ZEC to any address (shielded or transparent)
npx zimppy wallet send <addr> 42000

# Move transparent funds into Orchard (shielded)
npx zimppy wallet shield

# Transfer between your own accounts
npx zimppy wallet transfer 0 1 50000

# Switch active wallet identity
npx zimppy wallet use work
```

### Mataki na 5 : Yi Buƙata Ta Biyan Kuɗi Ta Atomatik

```bash
npx zimppy request <url>
```

Yana gudanar da cikakken tsarin 402 -> biya -> sake gwadawa ta atomatik. Ana buɗe zaman amfani da sarrafa su a bayyane.

---

## Haɗa Zimppy - SDK na TypeScript

### TypeScript Server - Mai Kariya Ta Sirri

```typescript
import { Mppx } from 'mppx/server'
import { zcash } from 'zimppy-ts/server'

const mppx = Mppx.create({
  methods: [await zcash({ wallet: 'server' })],
  realm: 'my-api',
  secretKey: process.env.MPP_SECRET_KEY,
})

const result = await mppx.charge({
  amount: '42000',
  currency: 'zec',
})(request)

if (result.status === 402) return result.challenge

return result.withReceipt(Response.json({ data }))
```

**Muhimman bayanai:**
- `zcash({ wallet: 'server' })` yana loda wallet mai kariya ta sirri na server
- `mppx.charge()` yana gudanar da cikakken tsarin ƙalubale da tantancewa na 402
- `result.withReceipt()` yana haɗa rasitin biyan kuɗi na rubutun ƙididdiga da amsar

---

### TypeScript Server - Bayyane Ga Jama'a

```typescript
import { Mppx } from 'mppx/server'
import { zcashTransparent } from 'zimppy-ts/server'

const mppx = Mppx.create({
  methods: [await zcashTransparent({ wallet: 'server' })],
  // per-challenge T-address generated automatically (replay-safe)
})
```

Kowace ƙalubale tana samar da **sabon adireshin T**, yana sa ba za a iya danganta buƙatun biyan kuɗi tsakanin zaman amfani ba.

---

### TypeScript Abokin Ciniki

```typescript
import { Mppx } from 'mppx/client'
import { zcash } from 'zimppy-ts/client'

const mppx = Mppx.create({ methods: [zcash({ wallet: 'default' })] })

// Session opened automatically; 402 is handled transparently
const res = await mppx.fetch('https://api.example.com/resource')
```

Abokin ciniki yana kama amsoshin `402`, yana buɗe zama ta atomatik, sannan ya sake gwada buƙatar — lambar kira ba ta buƙatar wata dabarar biyan kuɗi ta musamman.

---

## Haɗa Zimppy - SDK na Rust

### Rust Server (Axum)

```rust
use mpp::server::axum::*;
use zimppy_rs::ZcashChallenger;

struct Price;

impl ChargeConfig for Price {
    fn amount() -> &'static str { "42000" }
}

async fn handler(charge: MppCharge<Price>) -> WithReceipt<Json<Value>> {
    WithReceipt {
        receipt: charge.receipt,
        body: Json(data),
    }
}
```

**Muhimman bayanai:**
- `MppCharge<Price>` mai cire bayanai ne na Axum wanda ke tantance biyan kuɗi kafin a gudanar da mai kula da buƙatar
- `WithReceipt` yana naɗe amsar da rasitin biyan kuɗi na rubutun ƙididdiga
- `ChargeConfig` yana bayyana dabarar farashi — ana iya canza ta bisa sigogin buƙata

---

### Rust Abokin Ciniki

```rust
use mpp::client::Fetch;
use zimppy_rs::ZcashPaymentProvider;

let provider = ZcashPaymentProvider::new(wallet_config, &rpc);

let resp = client
    .get("https://api.example.com/resource")
    .send_with_payment(&provider)
    .await?;
```

`send_with_payment` yana faɗaɗa kowane abokin ciniki na HTTP da sarrafa 402 ta atomatik, gudanar da zaman amfani da cika Zcash payment.

---

## Jagorar CLI

| Umarni | Bayani |
|---|---|
| `npx zimppy wallet create` | Samar da maballan sirri da nuna jumlolin dawowa da wallet |
| `npx zimppy wallet whoami` | Nuna adireshi (UA + adireshin T), ma'auni da hanyar sadarwa |
| `npx zimppy wallet balance --all` | Cikakken bayanin ma'aunin kowane account |
| `npx zimppy wallet send <addr> <zat>` | Aika biyan kuɗi mai kariya ta sirri ko bayyane ga jama'a na ZEC |
| `npx zimppy wallet transfer <from> <to> <zat>` | Canja wurin kuɗi tsakanin account ɗin cikin gida |
| `npx zimppy wallet shield` | Matsar da kuɗi bayyane ga jama'a zuwa Orchard (mai kariya ta sirri) |
| `npx zimppy wallet use <name>` | Sauya asalin wallet mai aiki |
| `npx zimppy request <url>` | Yi buƙata ta atomatik: 402 -> biya -> sake gwadawa |

---

## Muhimman Fasali

### Wallets Na Musamman Ga Wakilai

An tsara wallets na Zimppy don amfani da wakilan AI ta manhaja — ba ƙarin manhajar burauza da mutum ke sarrafawa ba. Ana sarrafa maballan ta CLI ko SDKs, ana iya sauya accounts ta hanyar **samar da account na ZIP-32**, kuma wallet ɗin yana tallafa wa tsarin biyan kuɗi ta atomatik ba tare da neman amincewar mutum ga kowace mu'amalar kudi ba.

### Tallafin Wakilai Da Dama

Wakilai da yawa za su iya amfani da wallet ɗaya ta hanyar **juyawa tsakanin account ɗin ZIP-32** — kowane wakili yana samun nasa account tare da ma'auni da ake sa ido a kansa daban, damar canja kuɗi tsakanin accounts da rahoton ma'aunin kowane account. Wannan yana ba da damar sarrafa wakilai da yawa daga tsarin wallet guda ɗaya.

### Mu'amalar kudi masu kariya ta sirri gaba ɗaya na Zcash (Orchard)

Biyan kuɗi masu kariya ta sirri suna amfani da **tsarin Orchard** na Zcash, pool mai kariya ta sirri da NU5 ya gabatar. Server yana tantance biyan kuɗi ta amfani da **Incoming Viewing Key (IVK)**, wanda zai iya buɗe Kimar kudi ta sirri da aka karɓa ba tare da fallasa maballin kashe kuɗi ba. Ana hana hare-haren sake amfani ta hanyar **haɗa sakon sirri** — kowace ƙalubale tana ƙunshe da sakon sirri na musamman na `zimppy:{challenge_id}` wanda ake tantancewa ta hanyar rubutun ƙididdiga.

### Zaman Amfani , Babu Jinkiri Ga Kowace Buƙata

Tsarin zaman amfani yana ware lokacin jiran tabbaci a kan blockchain daga jinkirin kowace buƙata. Bayan ajiya guda ɗaya (kimanin daƙiƙa 25 tun daga NU7), ana aiwatar da duk buƙatun da ke amfani da alamar izini nan take ba tare da hulɗa da blockchain ba har sai an rufe zaman amfani.

### Yawo , Biyan Kuɗi Ga Kowace Kaddarar Dijital

Tallafin **SSE (Server-Sent Events)** na asali yana ba da damar cajin abun ciki gwargwadon kowane kaddarar dijital. Ya dace da API na aiwatar da LLM inda tsawon amsa ke canzawa kuma ya kamata kuɗin ya yi daidai da ainihin amfani.

### Bin Ƙa'idoji

- Ƙalubalen **HMAC-SHA256** masu sa hannu suna hana ƙirƙirar jabu
- Tsarin kurakurai na RFC 9457 don sarrafa kurakurai tsakanin tsarin da ke jituwa
- **`/.well-known/payment`** don kowane wakilin da ya dace da MPP ya gano hanyar biyan kuɗi ta atomatik

---

## Tsarin Gine-gine

```
crates/
  zimppy-core/       Zcash verification engine (Orchard decryption, replay protection)
  zimppy-wallet/     Native Zcash wallet (zingolib)
  zimppy-rs/         Rust SDK (ChargeMethod, SessionMethod, PaymentProvider, axum extractors)
  zimppy-napi/       Node.js native bindings (NAPI-RS)

packages/
  zimppy-ts/         TypeScript SDK (charge, session, SSE)
  zimppy-cli/        CLI with auto-pay and session management
```

### Ayyukan Sassan Tsarin

**`zimppy-core`** - Babban ɓangaren rubutun ƙididdiga. Yana gudanar da buɗe bayanan Kimar kudi ta sirri na Orchard ta amfani da IVK na server, fassara sakon sirri, dabarar kariya daga sake amfani da tantance ƙalubale. An rubuta shi da Rust don sauri da daidaito.

**`zimppy-wallet`** - Wallet na Zcash na asali da `zingolib` ke ƙarfafawa. Yana sarrafa maballan, accounts, ma'aunai masu kariya ta sirri da bayyane ga jama'a, da aika mu'amalar kudi.

**`zimppy-rs`** - SDK na Rust. Yana samar da siffofin `ChargeMethod`, `SessionMethod` da `PaymentProvider`, da masu cire bayanai na Axum (`MppCharge`, `WithReceipt`) don sauƙaƙa haɗawa da server.

**`zimppy-napi`** - Haɗin NAPI-RS da ke buɗe ainihin ɓangaren Rust ga Node.js, yana ba SDK na TypeScript damar amfani da injin rubutun ƙididdiga iri ɗaya ba tare da sake aiwatar da abubuwan asali na Zcash a cikin JavaScript ba.

**`zimppy-ts`** - SDK na TypeScript. Yana naɗe haɗin NAPI da APIs na async/await masu dacewa da harshen, don sarrafa caji, zaman amfani da yawo na SSE.

**`zimppy-cli`** - Wallet da kayan aikin buƙatu na layin umarni. Yana tallafa wa biyan kuɗi ta atomatik (402 -> biya -> sake gwadawa), sarrafa zaman amfani da duk ayyukan wallet.

---

## Misalai da Gwaje-gwaje

| Misali | Bayani |
|---|---|
| `examples/fortune-teller/` | Gwaje-gwajen caji, zaman amfani da yawo - server da abokin ciniki na Rust |
| `examples/llm-summarizer/` | Gwajin yawo na LLM mai biyan kuɗi ga kowace kaddarar dijital |
| `examples/mcp-server/` | Server na kayan aikin MCP mai kayan aikin AI masu kuɗi |
| `examples/ts-server/` | Aiwatarwa ta misali ga server na MPP mai kariya ta sirri na TypeScript |

---

## Abubuwan Da Aka Haɗa - Taƙaitaccen Fasali

| Siffa | Bayani |
|---|---|
| **Zaman Amfani** | Ajiya sau ɗaya, buƙatun mai ɗauke da izini nan take, mayar da kuɗi lokacin rufewa |
| **Yawo** | Abun ciki mai kuɗi ga kowace kaddarar dijital ta SSE |
| **Caji** | Biyan kuɗi mai kariya ta sirri ko bayyane ga jama'a ga kowace buƙatar HTTP (tsarin 402) |
| **Biyan Kuɗi Bayyane Ga Jama'a** | Adireshoshin T masu kariya daga sake amfani ga kowace ƙalubale + umarnin kariya ta sirri |
| **Accounts Da Dama** | Juyawa tsakanin account ɗin ZIP-32, canja kuɗi tsakanin accounts, ma'aunan kowane account |
| **Wallet Na CLI** | Aika kuɗi, saka kariya ta sirri, canja wuri, balance --all, whoami, biyan kuɗi ta atomatik |
| **SDK Biyu** | TypeScript da Rust |
| **Ya Dace Da Ƙa'idoji** | Ƙalubalen HMAC-SHA256, kurakuran RFC 9457, gano `/.well-known/payment` |

---

*Don ƙarin bayani, ziyarci [zimppy.xyz](https://zimppy.xyz)*

---

## Shafuka Masu Alaƙa

- [Wallets](/using-zcash/wallets) — Wallets na Zcash da ke tallafa wa mu'amalolin kuɗi masu kariya ta sirri
- [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools) — Yadda mu'amalolin kuɗi masu kariya ta sirri na Orchard ke kare bayanan biyan kuɗi
- [Masu Sarrafa Biyan Kuɗi](/using-zcash/payment-processors) — Wasu hanyoyin karɓar Zcash payments
- [Zcash Kadarorin Masu Kariya Ta Sirri](/zcash-tech/zcash-shielded-assets) — ZSAs da makomar tsara shirye-shiryen Zcash
- [Ayyukan Al'umma](/zcash-community/community-projects) — Ƙarin ayyukan tsarin Zcash
