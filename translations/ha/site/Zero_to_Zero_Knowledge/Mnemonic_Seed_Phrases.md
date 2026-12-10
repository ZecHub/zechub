# Zero to Zero Knowledge: Jumlolin dawowa da wallet (Mnemonic Seed Phrases)

**Jerin:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Jumlolin dawowa da wallet, waɗanda ake kira jumlolin dawo da asusu, jerin kalmomi ne da ke ɓoye sirrin da wallet ke amfani da shi wajen samar da dukkan maballan sa. Duk wanda ya mallaki jumlolin yana sarrafa kuɗin, shi ya sa suke zama tushen kula da kadarorinku da kanku. Wannan shafin ya bayyana yadda ake samar da jumloli, yadda suke zama maballai da adireshoshin karɓar kuɗi, da yadda za ku adana su cikin aminci.

## Menene jumlolin dawowa da wallet?

Yawancin wallet suna bin ƙa'idar **BIP-39**. Jumloli suna farawa ne da bayanai bazuwar, waɗanda ake kira entropy (bazuwar bayanai). Yawan entropy, ƙarfinsu ke ƙaruwa:

| Entropy | Lambobin tantancewa | Kalmomi |
|---|---|---|
| 128 bits | 4 bits | 12 |
| 256 bits | 8 bits | 24 |

BIP-39 yana kuma ƙayyade wasu tsawon jumloli a tsakanin waɗannan. Yawancin wallet na Zcash suna amfani da kalmomi 24; ku duba wallet ɗinku don ganin tsawon jumlolin da ya samar.

## Yadda ake samar da jumloli 12

1. **Samar da entropy.** Wallet yana samar da 128 bits ta amfani da ingantaccen tushen bayanai bazuwar.
2. **Ƙara lambobin tantancewa.** Yana amfani da SHA-256 wajen yin hash na entropy, sannan ya haɗa da bits 4 na farko na hash ɗin. Lambobin tantancewa suna bai wa wallet damar gano mafi yawan kurakuran rubutu lokacin da kuke maido da wallet.
3. **Raba zuwa rukunonin bits 11.** Bits 132 (128 + 4) ɗin suna rabuwa zuwa rukunoni 12, kowanne mai bits 11.
4. **Daidaita su da kalmomi.** Kowanne rukuni lamba ce daga 0 zuwa 2047, wadda ke zaɓar kalma daga jerin kalmomin BIP-39 mai kalmomi 2,048 daidai. Akwai jerin kalmomi a harsuna da dama.

Sakamakon shi ne jumloli masu sauƙin karantawa, waɗanda za a iya rubutawa sannan a sake shigar da su.

## Daga jumloli zuwa seed, sannan zuwa adireshoshin karɓar kuɗi

1. **Daga jumloli zuwa seed.** BIP-39 yana faɗaɗa jumlolin zuwa seed mai girman bytes 64 (bits 512) ta amfani da PBKDF2 (HMAC-SHA512, zagaye 2,048). Ana iya ƙara wata kalmar sirri ta zaɓi; kalmar sirri daban tana samar da wallet dabam kwata-kwata.
2. **Daga seed zuwa maballin tushe.** Ga Zcash, ZIP 32 yana samar da maballin tushe da lambar chain daga seed ta amfani da BLAKE2b. Lambar chain tana bai wa wallet damar samar da maballan reshe a jere-jere.
3. **Daga maballai zuwa adireshoshin karɓar kuɗi.** Daga kowane maballin kashe kudi, wallet yana samar da viewing keys masu dacewa da kuma yawan adireshoshin karɓar kuɗi da yake buƙata.

Samar da maballai yana bin ƙa'ida tabbatacciya: jumloli iri ɗaya koyaushe suna samar da maballai iri ɗaya, cikin tsari iri ɗaya. Wannan ne ke sa a iya maido da wallet a duk wani wallet mai jituwa.

## Abubuwan musamman na Zcash

ZIP 32 yana ƙayyade yadda ake samar da maballan matakai-matakai don Rukunin ZEC masu kariya ta sirri na Zcash. Saboda ana samar da maballai a cikin bishiya, ana iya wakilta ikon **dubawa** da **kashe kuɗi** dabam-dabam ga wani ɓangare na bishiyar ba tare da bayyana seed na tushe ba. Daga maballin kashe kudi, wallet yana samar da:

- **cikakken viewing key**, wanda ke ganin mu'amalar kudi masu shigowa da masu fita,
- **viewing key na masu shigowa**, wanda ke ganin mu'amalar kudi masu shigowa kawai,
- rukunin **adireshoshin karɓar kuɗi** na pool na Sapling da Orchard.

Wallet kuma suna samar da *adireshoshin cikin gida* don ayyukansu, kamar karɓar ragowar kuɗi ko sanya kuɗin bayyane ga jama'a cikin kariya ta atomatik, dabam da adireshoshin karɓar kuɗin da kuke ba masu aikawa.

## Ranar haihuwar wallet

Wallet na Zcash dole ne ya binciki sarkar tubalan domin gano bayanan sirrin ku. **Tsayin ranar haihuwa** shi ne tubalin bayanai da aka ƙirƙiri wallet a cikinsa. Ku ajiye shi tare da jumlolin dawowa: maido da wallet da ranar haihuwa da ta dace yana hana buƙatar bincika dukan chain, yayin da amfani da ranar haihuwa da ta yi nisa gaba zai iya sa a rasa wasu kuɗi.

## Adana jumlolin dawowa da wallet cikin aminci

- **Ku rubuta su a takarda ko ƙarfe** kuma ku ajiye su ba a kan intanet ba, a wurare masu aminci fiye da ɗaya.
- **Kada ku taɓa raba su**, shigar da su a gidan yanar gizo, ko aika su ta saƙo. Babu wani ma'aikacin wallet ko wakilin tallafi da ke buƙatar su.
- **Kada ku taɓa adana su** a hoto, manhajar rubutu ko ma'ajiyar girgije.
- **Ku gwada madadin** ta hanyar maido da wallet a wani sabon wallet da ƙaramin kuɗi kafin ku dogara da shi.
- **Ku kare kalmar sirri ta musamman** dabam idan kuna amfani da ita; rasa ta yana nufin rasa kuɗin.

## Ƙarin karatu

- [ZIP 32: Wallets Masu Kariyar Sirri Masu Maballan Matakai-matakai Masu Tabbatuwa](https://zips.z.cash/zip-0032)
- [Zcash Ƙayyadaddun Ka'idoji](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Lambar mnemonic don samar da maballan tabbatattu](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Maido da kuɗi](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): cikakken jerin
