# Zero to Zero Knowledge: Jumlolin Dawowa da Wallet na Mnemonic

**Jeri:** Zero to Zero Knowledge

Jumlolin dawowa da wallet na mnemonic su ne ginshiƙin ɗaya daga cikin muhimman fannoni na kuɗin intanet - **riƙe kuɗi da kanka**.  
A yau za mu koyi yadda ake ƙirƙirar jumlolin dawowa da wallet da kuma yadda ake amfani da su a cikin wallets.

---

## Mene Ne Jumlolin Dawowa da Wallet na Mnemonic?

Ƙa’idar **BIP-39** ce ta bayyana jumlolin dawowa, waɗanda su ne nau’in jumlolin dawowa da aka fi amfani da su a yau.

Ƙirƙirar jumlolin dawowa tana farawa ne da samar da **bazuwar bayanai**. Yawan entropy yana ƙara tsaro. Ana ɗaukar **bits 128** na entropy a matsayin isasshe ga mafi yawan masu amfani.

![Seed phrase concept](/content-images/FooM3qWWACgrwzn-f222c4081f.webp)

Dangane da tsawon entropy na farko, jumlolin dawowa za su ƙunshi **kalmomi 12 zuwa 24**.

---

## Mataki-mataki: Yadda Ake Ƙirƙirar Jumlolin Dawowa da Wallet na Kalmomi 12

### 1. Samar da Entropy
Za mu fara da samar da **bits 128** na entropy.

### 2. Ƙara Checksum
Za mu yi hash na entropy ta amfani da **SHA256**. Bits na farko na wannan hash su ne checksum.  
Wannan yana ba mu wata alama ta musamman ta entropy ɗinmu.

![Entropy + Checksum diagram](/content-images/FooNoOEXgAAu-g6-613238fa7e.webp)

### 3. Raba zuwa gungu na bits 11
Ana raba jimillar bits 132 (bits 128 na entropy + bits 4 na checksum) zuwa gungu na bits 11.

### 4. Daidaita da Jerin Kalmomi
Ana mayar da kowace jerin bits 11 zuwa lamba ta goma (0-2047).  
Jerin kalmomin BIP-39 yana ƙunshe da **kalmomi 2048** daidai (na Turanci, Sifaniyanci, Sinanci, da sauransu).

Ana amfani da waɗannan lambobi don nemo kalmar da ta dace a cikin jerin kalmomin.

![Word mapping example](/content-images/FooN9rfXEBoQuU2-d11331fc0a.webp)

**Sakamako:** Yanzu muna da amintattun jumlolin dawowa masu kalmomi 12 waɗanda mutum zai iya karantawa!

---

## Daga Jumlolin Dawowa -> Seed -> Adireshoshin Biyan Kuɗi

Ta amfani da jumlolin dawowa, wallet na iya ƙirƙirar maballai don samar da adireshoshin biyan kuɗi da asusun wallet daban-daban.

Maballan da aka ƙirƙira **na ƙayyadadden tsari ne** - shigarwa iri ɗaya koyaushe tana samar da fitarwa iri ɗaya.

### Ƙirƙirar Seed
Ana samo seed ɗin wallet daga jumlolin mnemonic ta amfani da **Aikin Samar da Maballi (KDF)**:

- A cikin **Bitcoin**: PBKDF2  
- A cikin **Zcash**: Blake2b-256/512

Wannan yana samar da seed mai **bytes 64 (bits 512)**.

![Seed to master keys](/content-images/FooOuumXEAgcBm1-dc7c66b84a.webp)

### Manyan Maballai
Ana raba seed ɗin zuwa jerin bytes 32 guda biyu:
- **Babban Maballin Kashe Kuɗi**
- **Babban Lambar Chain**

Ana amfani da waɗannan a cikin **Wallets na Hierarchical Deterministic (HD)** don ƙirƙirar maballan reshe.

---

## Siffofi na Musamman na Zcash (ZIP-32)

A cikin Zcash, ana iya wakilta **ikon duba kuɗi** ko **ikon kashe kuɗi** daban-daban ga ƙananan rassan bishiyar maballi ba tare da lalata babban seed ba.

**ZIP-32** yana bayyana ƙa’idar samar da maballi na hierarchical deterministic da aka daidaita da siffofin sirrin kudi na Zcash.

Daga **Expanded Spending Key** muna samar da:
- Full Viewing Key
- Incoming Viewing Key
- Jerin adireshoshin biyan kuɗi

Hanyoyin samarwa daban-daban suna samar da adireshoshin waje da suka dace a bai wa masu aikawa a duk rukunin kuɗi masu kariya ta sirri (Sapling & Orchard).

![Zcash key derivation hierarchy](/content-images/FooPKd4XEBUQhJ6-af133c01bf.webp)

Zcash yana kuma tallafa wa **adireshoshin ciki** don ayyukan wallet kamar Karewa ta atomatik.

---

## Albarkatu

- [ZIP-32: Wallets na Hierarchical Deterministic masu kariya ta sirri](https://zips.z.cash/zip-0032)  
- [Zcash Ƙa’idar Yarjejeniya (NU5)](https://zips.z.cash/protocol/protocol.pdf)  
- [Bayani kan wallets masu kariya ta sirri a tsoho](https://zechub.wiki)

---

**Zaren asali na ZecHub (@ZecHub)**  
https://x.com/ZecHub/status/1624125037945946145

---

*An tattara wannan shafi daga zaren asali na Zero to Zero Knowledge don wiki na ZecHub.*
