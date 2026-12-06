<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zimppy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-ewé"/>
</a>

# Zimppy.xyz

## Ní ṣókí

- **Zimppy** jẹ́ ètò ìsanwó tí Àṣírí jẹ́ ohun àkọ́kọ́ fún àwọn aṣojú AI tó ń lo Machine Payment Protocol (MPP) ti Zcash
- **Fi owó sílẹ̀ lẹ́ẹ̀kan** lórí blockchain (~25 ìṣẹ́jú-àáyá fún búlọ́ọ̀kù kọ̀ọ̀kan láti ìgbà NU7), lẹ́yìn náà ṣe **àwọn ìbéèrè lẹ́sẹ̀kẹsẹ̀ láìní ààlà** láìsí ìbáṣepọ̀ blockchain fún ìbéèrè kọ̀ọ̀kan
- Ó ṣe àtìlẹ́yìn fún àwọn ìsanwó **Zcash tí a dáàbò bò ní kíkún (Orchard)** — a ti fi ìsọfúnni olùránṣẹ́, olùgbà, iye owó àti ọ̀rọ̀ ìfiránṣẹ́ pamọ́
- Ó ń ṣiṣẹ́ pẹ̀lú àwọn SDK **TypeScript àti Rust** fún ìṣọ̀kan rọrùn sínú àwọn pipeline AI àti àwọn server API
- Ó dára fún **àwọn API LLM, àwọn ọjà dátà, àwọn server irinṣẹ́ MCP**, àti gbogbo àpẹẹrẹ lílò ìsanwó M2M

---

> **Zimppy** ni ọ̀nà ìsanwó Machine Payment Protocol (MPP) fún Zcash tó ń ṣe àtìlẹ́yìn fún àwọn ìsanwó tí a dáàbò bò àti àwọn ìsanwó gbangba. Fi owó sílẹ̀ lórí blockchain lẹ́ẹ̀kan, lẹ́yìn náà ṣe àwọn ìbéèrè bearer lẹ́sẹ̀kẹsẹ̀ láìní ààlà, láìsí ìbáṣepọ̀ chain fún ìbéèrè kọ̀ọ̀kan.

---

## Àkójọ Àwọn Ẹ̀ka

1. [Kí ni Zimppy.xyz?](#what-is-zimppyxyz)
2. [Kí Nìdí Tí Àwọn Aṣojú AI Fi Nílò Ìsanwó Tí A Dáàbò Bò?](#why-shielded-payments-for-ai-agents)
3. [Machine Payment Protocol (MPP)](#machine-payment-protocol-mpp)
4. [Bí Zimppy Ṣe Ń Ṣiṣẹ́](#how-zimppy-works)
   - [Àwọn ìpàdé (A ṣe ìmọ̀ràn)](#sessions-recommended)
   - [Ìṣàn dátà](#streaming)
   - [Ìsanwó](#charge)
5. [Àwọn Àpẹẹrẹ Ìlò àti Àpẹẹrẹ](#use-cases--examples)
6. [Fífi Sórí Ẹ̀rọ](#installation)
7. [Ṣíṣètò Àpò Owó Zimppy](#setting-up-the-zimppy-wallet)
8. [Ṣíṣọ̀kan Zimppy](#integrating-zimppy--typescript-sdk)
   - [Server (Tí a dáàbò bò)](#typescript-server--shielded)
   - [Server (Gbangba)](#typescript-server--transparent)
   - [Oníbàárà](#typescript-client)
9. [Ṣíṣọ̀kan Zimppy - SDK Rust](#integrating-zimppy--rust-sdk)
   - [Server (Axum)](#rust-server-axum)
   - [Oníbàárà](#rust-client)
10. [Ìtọ́kasí CLI](#cli-reference)
11. [Àwọn Ẹ̀yà Pàtàkì](#key-features)
12. [Ìṣètò Ẹ̀rọ](#architecture)
13. [Àwọn Àpẹẹrẹ àti Àfihàn](#examples--demos)

---

## Kí ni Zimppy.xyz?

**Zimppy.xyz** jẹ́ ètò ìsanwó tí a ṣe ní pàtó fún àwọn aṣojú AI àti àwọn iṣẹ́ aládàáṣe láàárín ẹ̀rọ sí ẹ̀rọ (M2M), tí Àṣírí jẹ́ ohun àkọ́kọ́ fún. Ó ń lo **Machine Payment Protocol (MPP)** pẹ̀lú **Zcash** gẹ́gẹ́ bí owó ìpìlẹ̀ rẹ̀, èyí tó ń jẹ́ kí a lè ṣe ìsanwó tí a dáàbò bò (tí ó ní Àṣírí ní kíkún) àti ìsanwó gbangba.

Yàtọ̀ sí àwọn ètò ìsanwó blockchain àtijọ́, níbi tí gbogbo Ìṣípò Owó ti máa ń hàn gbangba lórí blockchain, a ṣe Zimppy yíká ìṣètò tó dá lórí ìpàdé, èyí tó mú kí ìdádúró ìbéèrè kọ̀ọ̀kan kúrò nígbà tí ó ń pa Àṣírí ìkọ́kọ́ mọ́. Èyí mú kí ó bá àwọn aṣojú AI tó nílò láti sanwó fún API, dátà, agbára ìṣirò tàbí àwọn irinṣẹ́ AI nípasẹ̀ ètò kọ̀ǹpútà mu dáadáa, láìsí jíjáde ìsọfúnni nípa ìṣe wọn.

### Àwọn Ànímọ́ Pàtàkì

- **Fi owó sílẹ̀ lẹ́ẹ̀kan** lórí blockchain (~25 ìṣẹ́jú-àáyá fún búlọ́ọ̀kù Zcash kan láti ìgbà NU7; 75 ìṣẹ́jú-àáyá ṣáájú)
- **Àwọn ìbéèrè lẹ́sẹ̀kẹsẹ̀ láìní ààlà** lẹ́yìn ṣíṣí ìpàdé, kò sí ìbáṣepọ̀ chain fún ìbéèrè kọ̀ọ̀kan
- **Àwọn ìsanwó tí a dáàbò bò** máa ń fi ìsọfúnni olùránṣẹ́, olùgbà, iye owó àti ọ̀rọ̀ ìfiránṣẹ́ pamọ́ nípa lílo protocol Orchard ti Zcash
- **Àwọn ìsanwó gbangba** máa ń lo àwọn àdírẹ́sì T fún ìpèníjà kọ̀ọ̀kan láti dènà ìṣeré-àtúnsẹ̀ láìní Àṣírí ní kíkún
- **Ó tẹ̀lé ìlànà**, àwọn ìpèníjà HMAC-SHA256, àwọn àṣìṣe RFC 9457, àti ìṣàwárí `/.well-known/payment`

---

## Kí Nìdí Tí Àwọn Aṣojú AI Fi Nílò Ìsanwó Tí A Dáàbò Bò?

Fún àwọn aṣojú AI tó ń bójú tó àwọn iṣẹ́ tó ní ìsọfúnni àṣírí, ìwádìí òfin, àwọn ìbéèrè ìṣègùn, ìṣàyẹ̀wò ìnáwó àti ìmọ̀ nípa ìdíje, **gbogbo ìsanwó gbangba ń tú ìsọfúnni àṣírí ìṣe ẹni síta**. Zimppy ni ọ̀nà ìsanwó MPP kan ṣoṣo tí **Àṣírí wà nípìlẹ̀**.

### Tábìlì Ìfiwéra Àṣírí

| Ànímọ́ | Àwọn chain gbogbogbo (USDC, ETH) | Zimppy tí a dáàbò bò | Zimppy gbangba |
|---|---|---|---|
| **Olùránṣẹ́** | Ó hàn gbangba | A fi pamọ́ | Ó hàn gbangba |
| **Olùgbà** | Ó hàn gbangba | A fi pamọ́ | Fún ìpèníjà kọ̀ọ̀kan (Àìṣeé-so-pọ̀) |
| **Iye owó** | Ó hàn gbangba | A fi pamọ́ | Ó hàn gbangba |
| **Ọ̀rọ̀ Ìfiránṣẹ́** | Ó hàn gbangba | A fi pamọ́ | Kò sí |
| **Ìdènà Ìṣeré-àtúnsẹ̀** | Kò sí | Ìsopọ̀ ọ̀rọ̀ ìfiránṣẹ́ | Àdírẹ́sì T fún ìpèníjà kọ̀ọ̀kan |
| **Àpẹẹrẹ Lílò Iṣẹ́** | A lè so mọ́ ara wọn | Àṣírí | A kò lè so mọ́ ara wọn (àdírẹ́sì tuntun) |

### Ìṣòro Ìdádúró, Tí A Yanjú Pẹ̀lú Àwọn Ìpàdé

> *“Ṣùgbọ́n àwọn búlọ́ọ̀kù Zcash ṣì máa ń gba 25 ìṣẹ́jú-àáyá (75 ìṣẹ́jú-àáyá ṣáájú NU7).”*

**Àwọn ìpàdé ló ń yanjú èyí.** Ìdúró lórí blockchain máa ń ṣẹlẹ̀ **lẹ́ẹ̀kan ṣoṣo** nígbà fífi owó sílẹ̀. Gbogbo ìbéèrè tó tẹ̀lé e máa ń ṣẹlẹ̀ lẹ́sẹ̀kẹsẹ̀.

```
Agent  ->  deposit 100,000 zat           (one on-chain tx, ~25s)
Agent  ->  open session                  (bearer token issued)
Agent  ->  request -> response           (0ms - no chain interaction)
Agent  ->  request -> response           (0ms - no chain interaction)
Agent  ->  request -> response           (0ms - no chain interaction)
           ... hundreds of requests ...
Agent  ->  close session                 (refund unused balance)
```

**Sanwó lẹ́ẹ̀kan, pè lẹ́sẹ̀kẹsẹ̀, gba ìyípadà owó padà.** Kò sí ìdádúró fún ìbéèrè kọ̀ọ̀kan.

---

## Machine Payment Protocol (MPP)

**Machine Payment Protocol (MPP)** jẹ́ protocol tí a ṣe déédéé, tó ń jẹ́ kí àwọn aṣojú sọ́fitiwia aládàáṣe (àwọn aṣojú AI, bot àti àwọn script) lè ṣàwárí, dúnàádúrà àti mú àwọn ohun tí a béèrè fún ìsanwó API ṣẹ láìsí ìrànlọ́wọ́ ènìyàn.

### Bí MPP Ṣe Ń Ṣọ̀kan Pẹ̀lú Àwọn API

MPP ń tẹ̀lé ìṣàn HTTP **402 Payment Required**:

1. **Aṣojú ṣe ìbéèrè** fún ohun èlò kan láti ọ̀dọ̀ ojú-ọ̀nà API tí a ń sanwó fún.
2. **Server dáhùn** pẹ̀lú `402 Payment Required` àti ìpèníjà tí a ti fọwọ́ sí (iye owó, olùgbà, ọ̀rọ̀ ìfiránṣẹ́).
3. **Aṣojú sanwó** nípa lílo ọ̀nà ìsanwó tó bá a mu (fún àpẹẹrẹ, Zimppy Zcash tí a dáàbò bò).
4. **Aṣojú tún gbìyànjú** ìbéèrè náà pẹ̀lú `Authorization: Payment {txid}`.
5. **Server ṣàyẹ̀wò** ìsanwó náà nípa ìkọ́kọ́ ìṣirò (ìtúmọ̀ IVK Orchard, àti àyẹ̀wò iye owó àti ọ̀rọ̀ ìfiránṣẹ́).
6. **Server dáhùn** pẹ̀lú `200 OK` àti àkọlé `Payment-Receipt` kan.

### Ìbámu Pẹ̀lú Ìlànà

- Ìfọwọ́sí ìpèníjà **HMAC-SHA256**
- Àwọn ìdáhùn àṣìṣe tó ní ìṣètò **RFC 9457**
- Ojú-ọ̀nà **`/.well-known/payment`** fún ìṣàwárí ọ̀nà ìsanwó láìfọwọ́sí
- **IVK Orchard** (Incoming Viewing Key) fún àyẹ̀wò ìsanwó ní ẹ̀gbẹ́ server láìsí ṣíṣí spending key payá

---

## Bí Zimppy Ṣe Ń Ṣiṣẹ́

### Àwọn Ìpàdé (A Ṣe Ìmọ̀ràn)

Àwọn ìpàdé ni ọ̀nà ìbáṣepọ̀ pàtàkì. Aṣojú náà fi ìwọ̀ntúnwọ̀nsì owó sílẹ̀ lórí blockchain lẹ́ẹ̀kan, ó gba àmì bearer, ó sì lò ó fún gbogbo àwọn ìbéèrè tó tẹ̀lé e láìsí ìdádúró.

```
Agent  ->  deposit 100,000 zat           (on-chain, ~75s one-time)
Agent  ->  open session                  (bearer token issued)
Agent  ->  GET /api/query + bearer       (instant, balance deducted)
Agent  ->  GET /api/query + bearer       (instant, balance deducted)
Agent  ->  close session                 (refund unused balance on-chain)
```

**Ó dára jù fún:** Àwọn ìpè API lọ́pọ̀ ìgbà, ìṣiṣẹ́ LLM àti àwọn ìbéèrè dátà tó ń tún ara wọn ṣe.

---

### Ìṣàn Dátà

Àkóónú tí a ń wọn ìsanwó rẹ̀ fún token kọ̀ọ̀kan ni a ń gbé jáde nípasẹ̀ **Server-Sent Events (SSE)**. Server náà máa ń yọ owó kúrò nínú ìwọ̀ntúnwọ̀nsì ìpàdé fún ọ̀rọ̀ tàbí token kọ̀ọ̀kan tó ṣàn.

```
Agent  ->  open session with deposit
Agent  ->  GET /api/stream (SSE)
Server ->  stream word by word, deducting per token
Agent  ->  close session, refund remaining
```

**Ó dára jù fún:** Àwọn ìdáhùn LLM tó ń ṣàn, àwọn ìṣàn dátà ní àkókò gidi àti àwọn irinṣẹ́ AI tí a ń sanwó fún token kọ̀ọ̀kan.

---

### Ìsanwó

Ìsanwó ẹyọ kan tí a dáàbò bò fún ìbéèrè kọ̀ọ̀kan. A ń mú gbogbo ìṣàn HTTP 402 ṣẹ fún ìpè kọ̀ọ̀kan. Ó yẹ nígbà tí àwọn ìbéèrè kò bá wọ́pọ̀ tàbí tí iye wọn bá ga.

```
Agent  ->  GET /api/resource
Server ->  402 + challenge (amount, recipient, memo)
Agent  ->  shielded ZEC with memo "zimppy:{challenge_id}"
Agent  ->  GET /api/resource + Authorization: Payment {txid}
Server ->  decrypt with Orchard IVK, verify amount + memo
Server ->  200 OK + Payment-Receipt
```

**Ó dára jù fún:** Àwọn ìbéèrè ẹyọ tó ní iye gíga, àwọn ìpè API tí kò wọ́pọ̀ àti àwọn ojú-ọ̀nà dátà tó jẹ́ ti pàtàkì.

---

## Àwọn Àpẹẹrẹ Ìlò àti Àpẹẹrẹ

### 1. Aṣojú AI

Aṣojú AI òfin kan ń béèrè ìsọfúnni lọ́wọ́ ibi ìpamọ́ àwọn ẹjọ́ òfin tí a ń sanwó fún. Nípa lílo àwọn ìpàdé tí a dáàbò bò ti Zimppy, a kò lè rí ìdánimọ̀ ilé-iṣẹ́ amòfin tàbí àwọn ìbéèrè pàtó lórí blockchain — èyí ń dáàbò bo àṣírí àjọṣe amòfin àti oníbàárà ní ìpele ètò ìpìlẹ̀.

```
Agent opens session (100,000 zat deposit)
-> GET /api/cases?q=patent+infringement+2024     (instant)
-> GET /api/cases?q=prior+art+semiconductor      (instant)
-> GET /api/document/US11234567B2                (instant)
Session closed, unused balance refunded
```

### 2. Aṣojú AI Fún Pipeline Ìbéèrè Ìṣègùn

Aṣojú ìwádìí àrùn kan ń béèrè ìsọfúnni lọ́wọ́ ọ̀pọ̀ ibi ìpamọ́ dátà ìṣègùn. Àwọn ìsanwó tí a dáàbò bò ń rí i dájú pé a kò lè so àwọn àpẹẹrẹ ìbéèrè aláìsàn mọ́ ara wọn láàárín àwọn olùpèsè iṣẹ́.

### 3. Aṣojú Ìṣàyẹ̀wò Ìnáwó

Aṣojú ìṣòwò pẹ̀lú algoridimu ń sanwó fún àwọn API dátà ọjà ní àkókò gidi. Àwọn ìsanwó gbangba máa ń lo àwọn àdírẹ́sì T tuntun fún ìpèníjà kọ̀ọ̀kan, èyí tó ń dènà kí a má bàa so àpẹẹrẹ lílò mọ́ ara wọn láàárín àwọn olùtajà dátà.

### 4. Server Irinṣẹ́ MCP, Àwọn Irinṣẹ́ AI Tí A Ń Sanwó Fún

Server MCP (Model Context Protocol) kan ń pèsè àwọn irinṣẹ́ AI tí a ń sanwó fún. Ìpè irinṣẹ́ kọ̀ọ̀kan máa ń fa ìsanwó Zimppy kan, èyí tó ń jẹ́ kí ọjà fún àwọn agbára AI tí a ń rí owó wọlé láti inú wọn lè ṣiṣẹ́.

### 5. Aṣàkópọ̀ LLM, Ìsanwó Fún Token Kọ̀ọ̀kan

Iṣẹ́ àkópọ̀ LLM kan ń gba owó lọ́wọ́ àwọn aṣojú fún token àbájáde kọ̀ọ̀kan nípasẹ̀ ìṣàn SSE, pẹ̀lú yíyọ owó kúrò ní ìwọ̀ntúnwọ̀nsì láìfọwọ́sí àti ìsanpadà ìwọ̀ntúnwọ̀nsì owó tí a sanwó sílẹ̀ tẹ́lẹ̀ tí a kò lò.

---

## Fífi Sórí Ẹ̀rọ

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

## Ṣíṣètò Àpò Owó Zimppy

CLI Zimppy ń pèsè gbogbo ohun tó yẹ fún ṣíṣàkóso Àpò Owó. O lè lo gbogbo àṣẹ nípasẹ̀ `npx zimppy`.

### Ìgbésẹ̀ 1 : Ṣẹ̀dá Àpò Owó Kan

```bash
npx zimppy wallet create
```

Ó ń ṣẹ̀dá àwọn kọ́kọ́rọ́ ìkọ́kọ́ ìṣirò, ó sì ń fi **Ọ̀rọ̀ Ìmúpadàbọ̀** rẹ hàn. Pa á mọ́ sí ibi ààbò — o kò ní lè rí i gbà padà tí o bá pàdánù rẹ̀.

### Ìgbésẹ̀ 2 : Ṣàyẹ̀wò Àdírẹ́sì àti Ìwọ̀ntúnwọ̀nsì Rẹ

```bash
npx zimppy wallet whoami
```

Ó ń fi **Àdírẹ́sì Àpapọ̀ (UA)** rẹ, **àdírẹ́sì T**, ìwọ̀ntúnwọ̀nsì lọ́wọ́lọ́wọ́ àti nẹ́tíwọ́ọ̀kì tó ń ṣiṣẹ́ hàn.

```bash
npx zimppy wallet balance --all
```

Ó ń fi ìsọ̀rí ìwọ̀ntúnwọ̀nsì fún àkọọ́lẹ̀ kọ̀ọ̀kan hàn káàkiri gbogbo àwọn àkọọ́lẹ̀ ZIP-32.

### Ìgbésẹ̀ 3 : Fi Owó Sínú Àpò Owó Rẹ

Fi ZEC ránṣẹ́ sí Àdírẹ́sì Àpapọ̀ rẹ láti inú Àpò Owó tàbí ilé paṣípààrọ̀ èyíkéyìí tó bá Zcash mu. Àwọn owó tí a fi sílẹ̀ ní ọ̀nà tí a dáàbò bò máa ń lọ tààrà sínú àkọọ́lẹ̀ Orchard rẹ.

### Ìgbésẹ̀ 4 : Fi Owó Ránṣẹ́, Kí O Sì Dáàbò Bò Ó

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

### Ìgbésẹ̀ 5 : Ṣe Ìbéèrè Auto-Pay

```bash
npx zimppy request <url>
```

Ó ń bójú tó gbogbo ìṣàn 402 -> sanwó -> tún gbìyànjú láìfọwọ́sí. A máa ń ṣí àwọn ìpàdé, a sì ń ṣàkóso wọn láìsí ìfarahàn sí olùlò.

---

## Ṣíṣọ̀kan Zimppy - SDK TypeScript

### Server TypeScript - Tí A Dáàbò Bò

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

**Àwọn kókó pàtàkì:**
- `zcash({ wallet: 'server' })` ń ṣí Àpò Owó tí a dáàbò bò ti server
- `mppx.charge()` ń bójú tó gbogbo ìlànà ìpèníjà/ìjẹ́rìí 402
- `result.withReceipt()` ń so ìwé-ẹ̀rí ìsanwó ìkọ́kọ́ ìṣirò mọ́ ìdáhùn náà

---

### Server TypeScript - Gbangba

```typescript
import { Mppx } from 'mppx/server'
import { zcashTransparent } from 'zimppy-ts/server'

const mppx = Mppx.create({
  methods: [await zcashTransparent({ wallet: 'server' })],
  // per-challenge T-address generated automatically (replay-safe)
})
```

Ìpèníjà kọ̀ọ̀kan máa ń ṣẹ̀dá **àdírẹ́sì T tuntun**, èyí tó ń mú kí a má lè so àwọn ìbéèrè ìsanwó mọ́ ara wọn láàárín àwọn ìpàdé.

---

### Oníbàárà TypeScript

```typescript
import { Mppx } from 'mppx/client'
import { zcash } from 'zimppy-ts/client'

const mppx = Mppx.create({ methods: [zcash({ wallet: 'default' })] })

// Session opened automatically; 402 is handled transparently
const res = await mppx.fetch('https://api.example.com/resource')
```

Oníbàárà náà ń gba àwọn ìdáhùn `402` láàárín, ó ń ṣí ìpàdé láìfọwọ́sí, ó sì tún ń gbìyànjú ìbéèrè náà — kò nílò kí kóòdù ìpè náà ní èròjà pàtó fún ìsanwó.

---

## Ṣíṣọ̀kan Zimppy - SDK Rust

### Server Rust (Axum)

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

**Àwọn kókó pàtàkì:**
- `MppCharge<Price>` jẹ́ Axum extractor tó ń ṣàyẹ̀wò ìsanwó kí handler tó ṣiṣẹ́
- `WithReceipt` ń fi ìwé-ẹ̀rí ìsanwó ìkọ́kọ́ ìṣirò kún ìdáhùn náà
- `ChargeConfig` ń ṣètò ọgbọ́n ìṣirò iye owó — ó lè yí padà gẹ́gẹ́ bí àwọn àlàyé ìbéèrè

---

### Oníbàárà Rust

```rust
use mpp::client::Fetch;
use zimppy_rs::ZcashPaymentProvider;

let provider = ZcashPaymentProvider::new(wallet_config, &rpc);

let resp = client
    .get("https://api.example.com/resource")
    .send_with_payment(&provider)
    .await?;
```

`send_with_payment` ń fi ìtọ́jú 402 aládàáṣe, ìṣàkóso ìpàdé àti ìmúṣẹ Zcash payment kún gbogbo oníbàárà HTTP.

---

## Ìtọ́kasí CLI

| Àṣẹ | Àpèjúwe |
|---|---|
| `npx zimppy wallet create` | Ṣẹ̀dá àwọn kọ́kọ́rọ́ kí o sì fi Ọ̀rọ̀ Ìmúpadàbọ̀ hàn |
| `npx zimppy wallet whoami` | Fi àdírẹ́sì (UA + àdírẹ́sì T), ìwọ̀ntúnwọ̀nsì àti nẹ́tíwọ́ọ̀kì hàn |
| `npx zimppy wallet balance --all` | Ìsọ̀rí ìwọ̀ntúnwọ̀nsì fún àkọọ́lẹ̀ kọ̀ọ̀kan |
| `npx zimppy wallet send <addr> <zat>` | Ránṣẹ́ ZEC tí a dáàbò bò tàbí tí ó hàn gbangba |
| `npx zimppy wallet transfer <from> <to> <zat>` | Ìgbéṣípò inú fún àwọn àkọọ́lẹ̀ ọ̀tọ̀ọ̀tọ̀ |
| `npx zimppy wallet shield` | Gbé owó gbangba lọ sí Orchard (tí a dáàbò bò) |
| `npx zimppy wallet use <name>` | Yí ìdánimọ̀ Àpò Owó tó ń ṣiṣẹ́ padà |
| `npx zimppy request <url>` | Tún ìbéèrè 402 -> sanwó -> tún gbìyànjú ṣe láìfọwọ́sí |

---

## Àwọn Ẹ̀yà Pàtàkì

### Àwọn Àpò Owó Tí A Ṣe Fún Aṣojú

A ṣe àwọn Àpò Owó Zimppy fún lílò nípasẹ̀ ètò kọ̀ǹpútà láti ọwọ́ àwọn aṣojú AI — kì í ṣe àwọn ohun èlò ìfikún browser tí ènìyàn ń ṣàkóso. A ń ṣàkóso àwọn kọ́kọ́rọ́ nípasẹ̀ CLI tàbí SDK, a lè yí àwọn àkọọ́lẹ̀ padà nípasẹ̀ **ZIP-32 ìṣẹ̀dá àkọọ́lẹ̀**, Àpò Owó náà sì ń ṣe àtìlẹ́yìn fún àwọn ìṣàn ìsanwó aládàáṣe ní kíkún láìbéèrè ìfọwọ́sí ènìyàn fún Ìṣípò Owó kọ̀ọ̀kan.

### Àtìlẹ́yìn Fún Ọ̀pọ̀ Aṣojú

Ọ̀pọ̀ aṣojú lè ṣiṣẹ́ láti inú Àpò Owó kan náà nípa lílo **ZIP-32 yíyí àkọọ́lẹ̀ padà** — aṣojú kọ̀ọ̀kan máa ń gba àkọọ́lẹ̀ tirẹ̀ pẹ̀lú ìtọ́pinpin ìwọ̀ntúnwọ̀nsì tó yà sọ́tọ̀, agbára ìgbéṣípò láàárín àkọọ́lẹ̀ àti ìròyìn ìwọ̀ntúnwọ̀nsì fún àkọọ́lẹ̀ kọ̀ọ̀kan. Èyí ń jẹ́ kí a lè ṣàkóso ọ̀pọ̀ aṣojú láti inú ètò ìpìlẹ̀ Àpò Owó kan ṣoṣo.

### Àwọn Ìṣípò Owó Zcash Tí A Dáàbò Bò Ní Kíkún (Orchard)

Àwọn ìsanwó tí a dáàbò bò máa ń lo **protocol Orchard** ti Zcash, ìyẹn púùlù tí a dáàbò bò tí NU5 gbé kalẹ̀. Server náà ń ṣàyẹ̀wò àwọn ìsanwó nípa lílo **Incoming Viewing Key (IVK)**, èyí tó lè tú àwọn ẹyọ-owó tí a gbà ká láìsí ṣíṣí spending key payá. A ń dènà ìkọlù ìṣeré-àtúnsẹ̀ nípasẹ̀ **ìsopọ̀ ọ̀rọ̀ ìfiránṣẹ́** — ìpèníjà kọ̀ọ̀kan ní ọ̀rọ̀ ìfiránṣẹ́ `zimppy:{challenge_id}` aláìlẹ́gbẹ́ nínú rẹ̀, tí a sì ń ṣàyẹ̀wò rẹ̀ nípa ìkọ́kọ́ ìṣirò.

### Àwọn Ìpàdé, Kò Sí Ìdádúró Fún Ìbéèrè Kọ̀ọ̀kan

Ìṣètò ìpàdé ya ìdúró ìjẹ́rìí lórí blockchain sọ́tọ̀ kúrò nínú ìdádúró ìbéèrè kọ̀ọ̀kan. Lẹ́yìn fífi owó sílẹ̀ ẹyọ kan (~25 ìṣẹ́jú-àáyá láti ìgbà NU7), gbogbo àwọn ìbéèrè àmì bearer tó tẹ̀lé e máa ń ṣe lẹ́sẹ̀kẹsẹ̀ láìsí ìbáṣepọ̀ blockchain títí tí a ó fi ti ìpàdé náà.

### Ìṣàn Dátà, Ìsanwó Fún Token Kọ̀ọ̀kan

Àtìlẹ́yìn **SSE (Server-Sent Events)** ìbílẹ̀ ń jẹ́ kí a lè wọn àkóónú tí a ń sanwó fún token kọ̀ọ̀kan. Ó dára fún àwọn API ìṣiṣẹ́ LLM níbi tí gígùn àbájáde ti ń yí padà, tí ó sì yẹ kí ìṣírò owó bá lílò gidi mu.

### Ìbámu Pẹ̀lú Ìlànà

- Àwọn ìpèníjà tí a fọwọ́ sí **HMAC-SHA256** ń dènà ìdíwọ́
- Ìṣètò àṣìṣe **RFC 9457** fún ìtọ́jú àṣìṣe tó bá àwọn ètò mìíràn mu
- **`/.well-known/payment`** fún kí aṣojú èyíkéyìí tó bá MPP mu lè ṣàwárí ọ̀nà ìsanwó láìfọwọ́sí

---

## Ìṣètò Ẹ̀rọ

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

### Ojuse Ẹ̀yà Kọ̀ọ̀kan

**`zimppy-core`** - Kókó ìkọ́kọ́ ìṣirò. Ó ń bójú tó ìtúmọ̀ ẹyọ-owó Orchard nípa lílo IVK server, ìtúpalẹ̀ ọ̀rọ̀ ìfiránṣẹ́, ọgbọ́n ìdènà ìṣeré-àtúnsẹ̀ àti ìjẹ́rìí ìpèníjà. A kọ ọ́ ní Rust fún iṣẹ́ kíákíá àti ìpéye.

**`zimppy-wallet`** - Àpò Owó Zcash ìbílẹ̀ tí `zingolib` ń fún ní agbára. Ó ń ṣàkóso àwọn kọ́kọ́rọ́, àkọọ́lẹ̀, ìwọ̀ntúnwọ̀nsì tí a dáàbò bò/tí ó hàn gbangba àti fífi Ìṣípò Owó ránṣẹ́.

**`zimppy-rs`** - SDK Rust. Ó ń pèsè àwọn trait `ChargeMethod`, `SessionMethod` àti `PaymentProvider`, pẹ̀lú àwọn Axum extractor (`MppCharge`, `WithReceipt`) fún ìṣọ̀kan rọrùn ní ẹ̀gbẹ́ server.

**`zimppy-napi`** - Àwọn ìsopọ̀ NAPI-RS tó ń ṣí kókó Rust payá fún Node.js, èyí tó ń jẹ́ kí SDK TypeScript lo ẹ̀rọ ìkọ́kọ́ ìṣirò kan náà láìtún àwọn ìpilẹ̀ Zcash ṣe ní JavaScript.

**`zimppy-ts`** - SDK TypeScript. Ó ń fi àwọn ìsopọ̀ NAPI we àwọn API async/await tó bá àṣà èdè mu fún àwọn ìṣàn ìsanwó ẹyọ kan, ìpàdé àti ìṣàn dátà SSE.

**`zimppy-cli`** - Àpò Owó laini àṣẹ àti irinṣẹ́ ìbéèrè. Ó ń ṣe àtìlẹ́yìn fún auto-pay (402 -> sanwó -> tún gbìyànjú), ìṣàkóso ìpàdé àti gbogbo iṣẹ́ Àpò Owó.

---

## Àwọn Àpẹẹrẹ àti Àfihàn

| Àpẹẹrẹ | Àpèjúwe |
|---|---|
| `examples/fortune-teller/` | Àwọn àfihàn ìsanwó ẹyọ kan, ìpàdé àti ìṣàn dátà - server Rust + oníbàárà |
| `examples/llm-summarizer/` | Àfihàn ìṣàn LLM tí a ń sanwó fún token kọ̀ọ̀kan |
| `examples/mcp-server/` | Server irinṣẹ́ MCP tó ní àwọn irinṣẹ́ AI tí a ń sanwó fún |
| `examples/ts-server/` | Ìmúṣẹ àpẹẹrẹ server MPP TypeScript |

---

## Ohun Tí Ó Wà Nínú Rẹ̀ - Àkótán Àwọn Ẹ̀yà

| Ẹ̀yà | Àpèjúwe |
|---|---|
| **Àwọn Ìpàdé** | Fi owó sílẹ̀ lẹ́ẹ̀kan, ṣe àwọn ìbéèrè bearer lẹ́sẹ̀kẹsẹ̀, gba ìsanpadà nígbà tí a bá ti ìpàdé |
| **Ìṣàn Dátà** | Àkóónú tí a ń wọn ìsanwó rẹ̀ fún token kọ̀ọ̀kan nípasẹ̀ SSE |
| **Ìsanwó** | Ìsanwó tí a dáàbò bò tàbí tí ó hàn gbangba fún ìbéèrè HTTP kọ̀ọ̀kan (ìṣàn 402) |
| **Àwọn Ìsanwó Gbangba** | Àwọn àdírẹ́sì T pẹ̀lú ìdènà ìṣeré-àtúnsẹ̀ fún ìpèníjà kọ̀ọ̀kan + àṣẹ shield |
| **Ọ̀pọ̀ Àkọọ́lẹ̀** | Yíyí àkọọ́lẹ̀ ZIP-32 padà, ìgbéṣípò láàárín àkọọ́lẹ̀ àti ìwọ̀ntúnwọ̀nsì fún àkọọ́lẹ̀ kọ̀ọ̀kan |
| **Àpò Owó CLI** | Ránṣẹ́, dáàbò bò, gbé owó, balance --all, whoami, auto-pay |
| **SDK Méjì** | TypeScript àti Rust |
| **Ó Tẹ̀lé Ìlànà** | Àwọn ìpèníjà HMAC-SHA256, àwọn àṣìṣe RFC 9457 àti ìṣàwárí `/.well-known/payment` |

---

*Fún àlàyé sí i, ṣèbẹ̀wò sí [zimppy.xyz](https://zimppy.xyz)*

---

## Àwọn Ojú-ewé Tó Jọmọ́

- [Àwọn Àpò Owó](/using-zcash/wallets) — Zcash àwọn Àpò Owó tó ń ṣe àtìlẹ́yìn fún àwọn Ìṣípò Owó tí a dáàbò bò
- [Àwọn Púùlù Tí A Dáàbò Bò](/using-zcash/shielded-pools) — Bí àwọn Ìṣípò Owó Orchard tí a dáàbò bò ṣe ń dáàbò bo dátà ìsanwó
- [Àwọn Olùṣètò Ìsanwó](/using-zcash/payment-processors) — Àwọn ọ̀nà mìíràn láti gba Zcash payments
- [Zcash Àwọn Ohun-ìní Tí A Dáàbò Bò](/zcash-tech/zcash-shielded-assets) — Àwọn ZSA àti ọjọ́ iwájú agbára ètò Zcash
- [Àwọn Iṣẹ́ Àgbègbè](/zcash-community/community-projects) — Àwọn iṣẹ́ ètò àyíká Zcash sí i
