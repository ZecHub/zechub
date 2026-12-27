# Zero to Zero Knowledge: Ayyukan hash (hash functions)

**Jeri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Wannan jeri ya ƙunshi tubalan ginin da ke bayan ƙa’idojin da ke kiyaye sirrin kudi. Kashi na 1 shi ne aikin hash, wani muhimmin kayan aiki a fannin ilimin ɓoye-ɓoye da sarkokin tubalan ke amfani da shi don haɗa tubalan, tabbatar da bayanai da samar da maɓallai. Shafukan da ke gaba a jerin sun dogara da siffofin da aka bayyana a nan.

## Abin da aikin hash yake yi

Aikin hash yana ɗaukar bayanan shigarwa masu kowane tsawo, ya samar da bayanan fitarwa masu tsayayyen tsawo.

| Kalma | Ma’ana |
|---|---|
| Saƙo | Bayanan shigarwa da za a yi wa hash |
| Aikin hash | Ƙa’idar da ke sarrafa bayanan shigarwa |
| Darajar hash (taƙaitaccen sakamako) | Bayanan fitarwa masu tsayayyen tsawo |

Idan aka sauya harafi guda a cikin bayanan shigarwa, bayanan fitarwa suna sauyawa gaba ɗaya. Za ku iya gwada wannan da [kayan aikin hash na kan layi](https://cryptii.com/pipes/hash-function): Shigar da kowane rubutu, sannan ku kwatanta sakamakon ƙa’idoji daban-daban.

## Siffofin aikin hash na ɓoye-ɓoye

| Sifa | Ma’ana |
|---|---|
| Mai bayar da sakamako iri ɗaya | Bayanan shigarwa iri ɗaya koyaushe suna bayar da sakamako iri ɗaya |
| Mai jure wa gano asalin bayanai (mai tafiya ta hanya ɗaya) | Idan aka ba ku darajar hash, ba zai yiwu a aikace ku gano bayanan shigarwa da suka samar da ita ba |
| Mai jure wa gano bayanan shigarwa na biyu | Idan aka ba ku bayanan shigarwa guda ɗaya, ba zai yiwu a aikace ku gano wasu bayanan shigarwa daban masu hash iri ɗaya ba |
| Mai jure wa karo | Ba zai yiwu a aikace ku gano wasu bayanan shigarwa guda biyu daban masu hash iri ɗaya ba |

Ana tantance ainihin ayyukan hash bisa waɗannan siffofi. Idan aiki ya rasa ɗaya daga cikinsu a aikace, bai kamata a yi amfani da shi wajen tsaro ba.

## Ayyukan hash da aka fi sani

| Aiki | Bayanan kula |
|---|---|
| SHA-256 (iyalin SHA-2) | Bitcoin ne ke amfani da shi; ana amfani da shi sosai |
| SHA-3 (Keccak) | Sabon ma’aunin NIST ne, kuma an gina shi dabam da SHA-2 |
| BLAKE2b | Mai sauri ne kuma amintacce. Zcash na amfani da shi, misali wajen samar da maɓallai na [ZIP 32](https://zips.z.cash/zip-0032) da masu gano mu'amalar kudi na [ZIP 244](https://zips.z.cash/zip-0244). Duba [blake2.net](https://www.blake2.net) |
| MD5 | **Ya lalace.** Ana iya haifar da karo a aikace, don haka bai kamata a yi amfani da shi wajen tsaro ba. Ana ci gaba da amfani da shi ne kawai a matsayin saurin tantance bayanai marar alaƙa da tsaro |

## Inda ake amfani da ayyukan hash

### Duba cikakkun bayanai

Lambar tantancewa tana ba ku damar tabbatar da cewa ba a sauya ko lalata fayil ba. Idan kun sauke manhajar wallet, kwatanta hash ɗin da aka wallafa da hash ɗin fayil ɗinku zai nuna ko sun yi daidai.

### Merkle bishiyoyi

Merkle (hash) bishiya tana yi wa kowane ganye lakabi da hash ɗin tubalin bayanai, kuma tana yi wa kowane reshe lakabi da hash ɗin ’ya’yansa. Tushen yana tabbatar da dukkan bayanan a taƙaice: Ana iya tabbatar da cewa kowane ganye na cikinta ne ta amfani da gajeriyar hanya ta hashes. Merkle bishiyoyi suna ba takwarorinsu a cibiyar sadarwa damar duba cewa ba a sauya bayanan da suka karɓa ba.

### Bishiyar tabbatar da commitment na Kimar kudi ta sirri ta Zcash

Rukunin ZEC masu kariya ta sirri suna adana commitments na Kimar kudi ta sirri a cikin bishiyar Merkle. Mai kashewa yana tabbatar, ta amfani da proof na zero-knowledge, cewa Kimar kudi ta sirrinsa ganye ne a bishiyar, ba tare da bayyana wanne ba. An gina bishiyar daga hashes da aka tsara don a iya tantance su cikin sauƙi a cikin proofs: hashes na Pedersen a cikin Sapling da Sinsemilla a cikin Orchard. Sirrin kudi yana samuwa ne daga commitments da proof; bishiyar ce ake amfani da ita wajen tantance proof ɗin.

### Hashes na tubalan bayanai

A sarkokin irin na Bitcoin, kan kowane tubalin bayanai yana ƙunshe da hash ɗin tubalin bayanan da ya gabata, tushen Merkle na mu'amalar kudin tubalin bayanan, tambarin lokaci, maƙasudin wahala da nonce. Ana yi wa kan tubalin bayanan hash ta amfani da SHA-256 sau biyu. Sauya kowane tubalin bayanai na baya zai sauya dukkan hashes ɗin da ke bayansa, kuma wannan ne ke sa chain ba ya sauyawa a aikace.

### Proof of work: Equihash

Zcash hakar kudaden dijital tana amfani da Equihash, wani algorithm na proof-of-work mai buƙatar ƙwaƙwalwa sosai, wanda aka gina bisa matsalar ranar haihuwa ta gama-gari. Duba [Equihash: Proof-of-Work Mai Kusurwa Daban-daban Bisa Matsalar Ranar Haihuwa ta Gama-gari](https://eprint.iacr.org/2015/946).

## Ƙarin karatu

- [Aikin hash (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): cikakken jerin
