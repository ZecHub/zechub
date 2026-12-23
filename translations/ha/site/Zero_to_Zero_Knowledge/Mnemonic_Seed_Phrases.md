# Zero to Zero Knowledge: Jumlolin dawowa da wallet na tunawa

**Jeri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Jumlolin dawowa da wallet na tunawa, waɗanda ake kira jumlolin dawo da wallet, jerin kalmomi ne da ke ɓoye sirrin da wallet ke amfani da shi wajen ƙirƙirar duk maballansa. Duk wanda yake da waɗannan jimloli yana iko da kuɗin, shi ya sa su ne tushen kula da kuɗi da kanku. Wannan shafi yana bayanin yadda ake ƙirƙirar jimloli, yadda suke zama maballai da adireshoshin karɓar kuɗi, da yadda za ku kula da su cikin aminci.

## Menene jumlolin dawowa da wallet

Yawancin wallet suna bin ƙa'idar **BIP-39**. Ana fara ƙirƙirar jumloli ne daga bayanan bazuwar da ake kira entropy. Yawan entropy yana ƙara ƙarfin jumlolin:

| Entropy | Lambar tabbatarwa | Kalmomi |
|---|---|---|
| Biti 128 | Biti 4 | 12 |
| Biti 256 | Biti 8 | 24 |

BIP-39 kuma ya ƙayyade tsawon da ke tsakanin waɗannan. Yawancin wallet na Zcash suna amfani da kalmomi 24; ku duba wallet ɗinku don ganin tsawon da ya ƙirƙira.

## Yadda ake ƙirƙirar jumlolin kalmomi 12

1. **Ƙirƙiri entropy.** Wallet yana samar da biti 128 daga amintaccen tushen bazuwar bayanai.
2. **Ƙara lambar tabbatarwa.** Yana yin hash na entropy da SHA-256, sannan ya haɗa biti 4 na farko na hash ɗin. Lambar tabbatarwa tana ba wallet damar gano yawancin kurakuran rubutu idan kun dawo da wallet.
3. **Raba zuwa rukuni-rukuni na biti 11.** Bitin 132 (128 + 4) sun kasu zuwa rukuni 12, kowanne mai biti 11.
4. **Mayar da su kalmomi.** Kowanne rukuni lamba ce daga 0 zuwa 2047, wadda ke zaɓar kalma daga jerin kalmomin BIP-39 masu kalmomi 2,048 daidai. Akwai jerin kalmomi a harsuna da dama.

Sakamakon shi ne jimloli masu sauƙin karantawa waɗanda za a iya rubutawa a takarda sannan a sake shigarwa.

## Daga jimloli zuwa seed zuwa adireshoshin karɓar kuɗi

1. **Daga jimloli zuwa seed.** BIP-39 yana faɗaɗa jimlolin ya mayar da su seed mai girman byte 64 (biti 512) ta amfani da PBKDF2 (HMAC-SHA512, zagaye 2,048). Ana iya haɗa wata kalmar sirri ta zaɓi; kalmar sirri dabam tana samar da wallet dabam ƙwarai.
2. **Daga seed zuwa maballin farko.** Ga Zcash, ZIP 32 yana ƙirƙirar maballin farko da lambar chain daga seed ta amfani da BLAKE2b. Lambar chain tana ba wallet damar ƙirƙirar maballan yara bisa tsari na rassan maballai.
3. **Daga maballai zuwa adireshoshin karɓar kuɗi.** Daga kowane maballin kashe kudi, wallet yana ƙirƙirar viewing keys masu dacewa da adireshoshin karɓar kuɗi da yawa yadda yake buƙata.

Ƙirƙirar maballai tana bin ƙa'ida tabbatacciya: jimloli iri ɗaya koyaushe suna samar da maballai iri ɗaya, cikin tsari iri ɗaya. Wannan ne ke sa a iya dawo da wallet a kowane wallet mai jituwa.

## Abubuwan musamman na Zcash

ZIP 32 yana ƙayyade yadda ake ƙirƙirar maballan rassan bisa tsari na Zcash a cikin rukunin ZEC masu kariya ta sirri. Saboda ana ƙirƙirar maballai a cikin bishiya, ana iya wakilta ikon **duba** da **kashe kuɗi** ga wasu daban-daban a wani ɓangaren bishiyar ba tare da bayyana seed na farko ba. Daga maballin kashe kudi, wallet yana ƙirƙirar:

- **cikakken viewing key**, wanda ke ganin mu'amalar kudi masu shigowa da masu fita,
- **incoming viewing key**, wanda ke ganin mu'amalar kudi masu shigowa kawai,
- saitin **adireshoshin karɓar kuɗi** na pool na Sapling da Orchard.

Wallet kuma suna ƙirƙirar *adireshoshin ciki* don ayyukansu, kamar karɓar ragowar kuɗi ko sanya kuɗin bayyane ga jama'a cikin kariya ta atomatik, dabam da adireshoshin da kuke ba masu aikawa.

## Lokacin ƙirƙirar wallet

Wallet na Zcash dole ne ya binciki sarkar tubalan don nemo Kimar kudi ta sirri ɗinku. **Tsayin ranar haihuwa** shi ne tubalin bayanai da aka ƙirƙiri wallet a kansa. Ku adana shi tare da jumlolin dawowa: dawo da wallet da ranar haihuwa da ta dace yana hana bincika dukkan chain, yayin da ranar haihuwa da ta yi baya za ta iya sa a rasa kuɗi.

## Yadda za ku kula da jumlolin dawowa da wallet cikin aminci

- **Ku rubuta su a takarda ko ƙarfe** sannan ku adana su a wajen intanet, a wurare masu aminci fiye da ɗaya.
- **Kada ku taɓa raba su**, shigar da su a gidan yanar gizo, ko aika su cikin saƙo. Babu ƙungiyar wallet ko jami'in tallafi da ke buƙatar su.
- **Kada ku taɓa adana su** a hoto, manhajar rubutu ko ma'ajiyar girgije.
- **Ku gwada ajiyar** ta hanyar dawo da wallet a sabon wallet da ƙaramin kuɗi kafin ku dogara da ita.
- **Ku kare kalmar sirri ta musamman** dabam idan kuna amfani da ita; rasa ta yana nufin rasa kuɗin.

## Ƙarin karatu

- [ZIP 32: Wallet masu kariya ta sirri masu maballan rassan bisa tsari](https://zips.z.cash/zip-0032)
- [Zcash Ƙayyadaddun tsarin aiki](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Lambar tunawa don ƙirƙirar maballai masu bin ƙa'ida tabbatacciya](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Dawo da kuɗi](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): cikakkiyar jerin
