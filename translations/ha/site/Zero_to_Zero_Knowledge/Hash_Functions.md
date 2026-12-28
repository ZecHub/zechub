# Zero to Zero Knowledge: Ayyukan Hash

**Jeri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Wannan jerin ya ƙunshi muhimman tubalan ginin da ke bayan ƙa’idojin kare sirri. Kashi na 1 shi ne aikin hash, wani muhimmin kayan aiki a fannin sirrin bayanai da sarkokin tubalan ke amfani da shi wajen haɗa tubalan, tabbatar da bayanai da samar da maɓallai. Shafukan baya a jerin suna dogara ne da siffofin da aka bayyana a nan.

## Abin da aikin hash ke yi

Aikin hash yana karɓar bayanan shigarwa masu kowane tsawo, sannan ya samar da bayanan fitarwa masu tsayayyen tsawo.

| Kalma | Ma'ana |
|---|---|
| Saƙo | Bayanan shigarwa da za a yi wa hash |
| Aikin hash | Algoritim ɗin da ke sarrafa bayanan shigarwa |
| Ƙimar hash (digest) | Bayanan fitarwa masu tsayayyen tsawo |

Idan aka canza harafi guda a bayanan shigarwa, bayanan fitarwa suna sauyawa gaba ɗaya. Kuna iya gwada wannan da [kayan aikin hash na kan layi](https://cryptii.com/pipes/hash-function): Shigar da kowane rubutu sannan ku kwatanta bayanan fitarwa na algoritim daban-daban.

## Siffofin aikin hash na sirrin bayanai

| Sifa | Ma'ana |
|---|---|
| Mai bayar da sakamako iri ɗaya | Bayanai iri ɗaya koyaushe suna bayar da sakamako iri ɗaya |
| Mai jure gano asali (hanya ɗaya) | Idan aka ba ku ƙimar hash, ba zai yiwu a aikace a gano bayanan shigarwa da suka samar da ita ba |
| Mai jure gano wani bayanan asali na biyu | Idan aka ba ku bayanan shigarwa guda, ba zai yiwu a aikace a gano wasu bayanan shigarwa daban masu hash iri ɗaya ba |
| Mai jure karo | Ba zai yiwu a aikace a gano wasu bayanan shigarwa guda biyu daban masu hash iri ɗaya ba |

Ana tantance ainihin ayyukan hash bisa ga waɗannan siffofi. Idan aiki ya rasa ɗaya daga cikinsu a aikace, bai kamata a yi amfani da shi don tsaro ba.

## Ayyukan hash da aka saba amfani da su

| Aiki | Bayani |
|---|---|
| SHA-256 (iyalin SHA-2) | Bitcoin na amfani da shi; ana amfani da shi sosai |
| SHA-3 (Keccak) | Sabon ma'aunin NIST, an gina shi dabam da SHA-2 |
| BLAKE2b | Mai sauri kuma amintacce. Zcash na amfani da shi, misali wajen samar da maɓallan [ZIP 32](https://zips.z.cash/zip-0032) da gano mu'amalar kudi ta [ZIP 244](https://zips.z.cash/zip-0244). Duba [blake2.net](https://www.blake2.net) |
| MD5 | **Ya lalace.** Akwai karo da za a iya samarwa a aikace, saboda haka bai kamata a yi amfani da shi don tsaro ba. Ana amfani da shi ne kawai a matsayin gwajin checksum mai sauri, wanda ba na tsaro ba |

## Inda ake amfani da ayyukan hash

### Binciken inganci

Checksum yana ba ku damar tabbatar da cewa ba a canza ko gurɓata fayil ba. Idan kuka sauke manhajar wallet, kwatanta hash ɗin da aka wallafa da hash ɗin fayil ɗinku zai nuna ko sun yi daidai.

### Merkle bishiyoyi

Merkle (hash) bishiya tana yi wa kowace ganye lakabi da hash na tubalin bayanai, sannan ta yi wa kowane reshe lakabi da hash na rassansa. Tushen taƙaitaccen commitment ne ga duk bayanan: ana iya tabbatar da cewa kowace ganye tana cikinta ta hanyar gajeriyar hanya mai hash. Bishiyoyin Merkle suna ba wa abokan hulɗa a kan hanyar sadarwa damar bincika cewa ba a canza bayanan da suka karɓa ba.

### Bishiyar commitment ta Kimar kudi ta sirri ta Zcash

Rukunin ZEC masu kariya ta sirri suna adana commitments na Kimar kudi ta sirri a cikin bishiyar Merkle. Mai kashewa yana tabbatar, ta amfani da proof na zero-knowledge, cewa Kimar kudi ta sirrinsa ganye ce a bishiyar ba tare da bayyana wace ba. An gina bishiyar da hash da aka tsara don a iya bincika su cikin sauƙi a cikin proofs: hash na Pedersen a cikin Sapling da Sinsemilla a cikin Orchard. Sirrin kudi yana samuwa ne daga commitments da proof; bishiyar ita ce abin da ake amfani da ita wajen tantance proof.

### Hash na tubalan bayanai

A cikin chain irin na Bitcoin, taken kowane tubali yana ɗauke da hash na tubalin da ya gabata, tushen Merkle na mu'amalolin kudin tubalin, tambarin lokaci, iyakar wahala da nonce. Ana yi wa taken hash sau biyu da SHA-256. Canza kowane tubalin da ya gabata zai canza dukkan hash ɗin da ke bayansa, kuma hakan ne ke sa chain ba ya sauyawa a aikace.

### Tabbacin aiki: Equihash

Hakar kudaden dijital ta Zcash tana amfani da Equihash, algoritim na tabbacin aiki mai wahala ga ƙwaƙwalwa wanda aka gina bisa matsalar ranar haihuwa ta gama-gari. Duba [Equihash](/zcash-tech/equihash) don ganin yadda ƙalubalen ke aiki da kuma yadda Zcash ke amfani da shi. Duba [Equihash: Tabbacin Aiki Mai Daidaituwa Bisa Matsalar Ranar Haihuwa Ta Gama-gari](https://eprint.iacr.org/2015/946).

## Ƙarin karatu

- [Aikin hash (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): cikakken jerin
