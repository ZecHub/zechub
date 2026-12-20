# Gano biyan kuɗi masu kariya ta sirri: nawa bincike yake ci

Kasuwanci da ke karɓar ZEC mai kariya ta sirri dole ne ya gano kuɗaɗen da ke shigowa. A kan pool na bayyane ga jama'a, ana yin hakan ta hanyar neman bayanai a cikin ma'aunin fihirisa. A kan pools masu kariya ta sirri, babu wanda zai iya yin fihirisa ga biyan kuɗi ta adireshoshin karɓar kuɗi, don haka wallet ko tsarin baya dole ne ya gwada kowane sakamakon da aka ɓoye a kan chain da makullansa. Wannan shafi yana bayanin yadda hakan ke aiki, kuɗin da yake ci, da yadda za ku zaɓi tsarin asusu da zai sa kuɗin ya kasance ƙarƙashin iko.

## A taƙaice

* Kuɗin gano bayanan da aka ɓoye yana ƙaruwa da yawan **viewing keys** da kuke sa ido a kansu, ba yawan adireshoshin karɓar kuɗi da kuke bayarwa ba
* Asusu ɗaya na iya samar da sabon **adireshin karɓar kuɗi mai bambancewa** ga kowane abokin ciniki ko daftarin biyan kuɗi ba tare da ƙarin kuɗin bincike ba
* Viewing key yana nuna **asusun gaba ɗaya**. Idan mai binciken kuɗi dole ne ya ga abokin ciniki ɗaya kawai, wannan abokin ciniki yana buƙatar nasa asusu, kuma kowane asusu yana ƙara aikin bincike a kowane tubalin bayanai
* Ku tsara na'urar bincike bisa **cikakkun tubalan bayanai**, ba bisa matsakaici ba. Mainnet ya riga ya samar da jerin tubalan bayanai da suka kusan cika
* Ku auna kuɗin kowane gwaji a kan na'urarku kafin ku tsara komai

## Dalilin da ya sa ba za a iya yin fihirisa ga biyan kuɗi masu kariya ta sirri ba

Tare da adireshoshin karɓar kuɗi na bayyane ga jama'a, node na iya karanta adireshin karɓar kuɗi a kowane sakamako kuma ya gina ma'aunin fihirisa daga adireshin karɓar kuɗi zuwa sakamako. Zebra yana samar da wannan ta hanyar `getaddressutxos` da `getaddresstxids`.

Aikin da aka ɓoye ba ya nuna adireshin karɓar kuɗi da za a iya karantawa. Yana ɗauke da commitment na bayanin sirri, maɓallin jama'a na wucin gadi da bayanin sirri da aka ɓoye. Babu abin da ke cikin waɗannan bayanan da ke nuna wanda aka yi wa biyan kuɗin, don haka node ko [indexer](Lightwallet_Nodes.md) ba zai iya gina ma'aunin fihirisa na adireshoshin karɓar kuɗi ba.

Saboda haka, gano bayanan yana faruwa ta wata hanya dabam. Wallet yana ɗaukar kowane sakamako da aka ɓoye ya tambayi… nawa ne wannan?… ta hanyar ƙoƙarin warware ɓoyensa. Ana kiran wannan **gwajin warware ɓoyayyen bayani**. [Viewing keys](Viewing_Keys.md) yana bayyana abin da makullan ke nunawa, kuma [Zcash daidaita aikin wallet](Zcash_Wallet_Syncing.md) yana bayanin yadda wallets ke tsara aikin.

## Yadda gwaji ɗaya yake aiki

Don tsarin aikin Orchard, wanda duka pools na Orchard da Ironwood ke amfani da shi:

1. **Yarjejeniyar maɓalli:** ninka maɓallin jama'a na wucin gadi na aikin da maɓallin kallon kuɗaɗen shigowa. Wannan ninkawa ce ta scalar a kan lanƙwan Pallas, kuma ita ce mafi yawan kuɗin aikin
2. **Samar da maɓalli:** yi amfani da hash don mayar da sirrin da aka raba zuwa maɓalli mai ɓoyewa
3. **Warware ɓoyayyen bayanin bytes 52 na farko** na bayanin sirri: diversifier, ƙimar kuɗi da `rseed`
4. **Sake gina commitment na bayanin sirri** daga abin da kuka warware
5. **Kwatanta** shi da `cmx` na aikin. Idan sun yi daidai, bayanin sirrin naku ne

Sai a mataki na 5 ne za ku gano ko bayanin sirrin naku ne, don haka **gwajin da bai yi nasara ba yana cin kusan kuɗi iri ɗaya da wanda ya yi nasara**. Kusan kowane aiki a kan chain na wani ne, don haka kusan duk aikin gwaje-gwaje ne da ba su yi nasara ba.

## Tsarin lissafin kuɗi

```text
work per block = K × I × A × t

K  accounts you watch
I  incoming viewing keys per account (2: external and internal)
A  shielded actions in the block
t  time for one trial on one core
```

Babu wani ɓangare na lissafin da ya shafi adireshoshin karɓar kuɗi. Wallets suna gwada maɓallin waje (adireshoshin karɓar kuɗi da kuke bayarwa) da maɓallin ciki (canjin kuɗi), shi ya sa `I = 2`. Za ku iya ganin wannan a cikin madaukai na `for scope in [Scope::External, Scope::Internal]` a cikin librustzcash na `zcash_client_backend/src/scanning.rs`.

[ZIP 218](https://zips.z.cash/zip-0218) yana kayyade ayyukan da aka ɓoye zuwa **330 a kowane tubalin bayanai**, don haka `A` ba ya wuce 330.

## Adireshoshin karɓar kuɗi masu bambancewa: adireshoshin da yawa, maɓalli ɗaya

Adireshin karɓar kuɗi na tsarin Orchard ya ƙunshi diversifier `d` (bytes 11) da maɓallin aikawa da aka samo daga maɓallin kallon kuɗaɗen shigowa iri ɗaya. [ZIP 32](https://zips.z.cash/zip-0032) yana samar da kowane diversifier daga fihirisar 88-bit tare da rufaffen bayanai na FF1, don haka asusu ɗaya yana da **adireshoshin karɓar kuɗi 2^88**, kuma kowannensu yana aiki da tsarin Orchard.

Wannan yana ba tsarin baya na biyan kuɗi abubuwa biyu masu amfani:

* **Ba za a iya danganta adireshoshin karɓar kuɗin da juna ba.** Ba tare da viewing key ba, adireshoshin karɓar kuɗi biyu masu bambancewa daga asusu ɗaya suna kama da na wallets biyu daban
* **Ana iya danganta biyan kuɗi da daftarin biyan kuɗi ba tare da teburin bincike ba.** Idan gwajin warware ɓoyayyen bayani ya yi nasara, bayanin sirrin da aka warware yana ɗauke da `d`. Maɓallin diversifier na asusun yana warware `d` ya mayar da shi zuwa fihirisa, don haka idan fihirisar ita ce lambar daftarin biyan kuɗin ku, za ku san wane daftari aka biya

Ku saka kowane adireshin karɓar kuɗi a cikin [adireshin haɗe-haɗe](../Using_Zcash/Unified_Addresses.md) ([ZIP 316](https://zips.z.cash/zip-0316)) kafin ku nuna shi ga abokin ciniki.

## Abin lura: viewing key yana nuna asusun gaba ɗaya

Ba za ku iya takaita viewing key zuwa adireshin karɓar kuɗi mai bambancewa ɗaya ba, domin kowane adireshin karɓar kuɗi a cikin asusun yana amfani da maɓalli iri ɗaya. Saboda haka, asusun shi ne kuma matakin bayyana bayanai. Duk wanda ya sami viewing key na asusu zai ga kowane biyan kuɗi zuwa kowane adireshin karɓar kuɗi da ke cikinsa.

Wannan yana sa abubuwa uku su zama shawara guda ɗaya:

| Tsari | Kuɗin bincike | Abin da za a iya nuna wa mai binciken kuɗi |
|:--|:--|:--|
| Asusu ɗaya, adireshin karɓar kuɗi mai bambancewa ga kowane abokin ciniki | Maɓalli ɗaya, ko da yawan abokan ciniki nawa ne | Komai ko babu komai |
| Asusu ɗaya ga kowane abokin ciniki | Maɓalli ɗaya ga kowane abokin ciniki, a kowane tubalin bayanai | Abokin ciniki ɗaya a lokaci guda |
| Asusu ɗaya ga kowane abokin ciniki da lokaci | Maɓalli ɗaya ga kowane abokin ciniki da lokaci | Abokin ciniki ɗaya na lokaci ɗaya |

Ku zaɓi tsarin asusu tun farko. Raba asusu daga baya yana nufin matsar da kuɗinsa zuwa sababbin asusu, wanda ke cin kuɗin sarrafa mu'amalar kuma yana haifar da tsarin da za a iya gani.

## Kuɗin da yake ci a aikace

Waɗannan alkaluma sun fito ne daga core ɗaya na kwamfutar tafi-da-gidanka (Apple M3 Pro, ginin release), ta amfani da `try_compact_note_decryption` daga `zcash_note_encryption` 0.5.1 kan ayyukan Ironwood na gaske daga testnet:

| Ma'auni | Ƙima |
|:--|:--|
| Gwaji ɗaya, maɓalli ɗaya a lokaci guda | kusan 82 µs |
| Gwaji ɗaya, ana sarrafa maɓallai 10 ko 100 a rukuni | kusan 42 µs |

Sarrafa abubuwa a rukuni yana rage kuɗin kusan rabi, kuma na'urar binciken librustzcash tana sarrafa su a rukuni saboda wannan dalili.

Tare da `t = 42 µs` da cikakkun tubalan bayanai masu ayyuka 330:

| Asusun da ake sa ido a kansa | Lokacin core ga kowane cikakken tubalin bayanai | Core da ake buƙata don ci gaba da cikakkun tubalan bayanai |
|:--|:--|:--|
| 1 | 28 ms | 0.001 |
| 1,000,000 (ɗaya ga kowane abokin ciniki) | Awanni 7.7 | kusan 1,109 |

Abokan ciniki miliyan ɗaya iri ɗaya idan adireshoshin karɓar kuɗinsu masu bambancewa suna kan asusu ɗaya, kuɗinsu 28 ms ne ga kowane cikakken tubalin bayanai. Bambancin kawai shi ne inda iyakar asusun take.

## Ku tsara don lokutan ƙaruwa, ba matsakaici ba

A cikin tubalan bayanai 5,000 na mainnet har zuwa tsawo na 3,582,677 (an ɗauki samfurin a ranar 17 ga Nuwamba, 2026):

* 62% na tubalan bayanai ba su da sakamako da aka ɓoye, kuma tsakiyar ƙimar ita ce sifili
* Matsakaicin sakamako da aka ɓoye a kowane tubalin bayanai ya kasance 12.3
* Tubalan bayanai 153 tsakanin tsawo na 3,579,935 da 3,580,346, kimanin awanni uku na chain, kowannensu yana da sakamako sama da 250, galibi a jere. Sun ƙunshi 75% na duk sakamakon da ke cikin samfurin

Na'urar bincike da aka tsara bisa matsakaici za ta koma baya yayin jerin irin wannan. Ku bar ɗan ƙarin sarari (misali, ku yi shirin amfani da rabin tazarar daƙiƙa 25 na kowane tubalin bayanai) kuma ku tsara bisa iyakar.

## Tubalan bayanai ƙanƙane suna taimakawa wajen rage yawan bayanan da ake saukewa, ba yawan gwaje-gwajen ba

Wallets masu sauƙi suna bincika ƙananan tubalan bayanai daga uwar garken lightwallet. Aikin compact yana da bytes 148 idan aka kwatanta da 820 na cikakken aiki. Yana riƙe abubuwan da gwaji ke buƙata kawai: maɓallin wucin gadi, bytes 52 na farko na ciphertext, alamar hana sake kuɗi da `cmx`. Ana aika bayanan bayyane ga jama'a ne kawai idan abokin ciniki ya nema.

Ƙananan tubalan bayanai suna rage girman abin da ake saukewa. Ba sa rage yawan gwaje-gwaje, domin har yanzu dole ne a gwada kowane aiki da kowane maɓalli.

## Jerin dubawa don tsarin baya na biyan kuɗi

* Ku yanke shawarar wanda zai buƙaci ganin wane bayani kafin ku ƙirƙiri asusu
* Ku samar da adireshin karɓar kuɗi mai bambancewa ga kowane daftarin biyan kuɗi daga asusu ɗaya duk inda bayyana bayanai ya yarda
* Ku auna `t` a kan na'urarku tare da kunna sarrafawa a rukuni
* Ku tsara binciken tubalin bayanai na baya-bayan nan bisa ayyuka 330 ga kowane tubalin bayanai, tare da ƙarin sarari
* Ku raba sake bincike bisa tazarar tsawo tsakanin ma'aikata. Tarihi ba ya canzawa, don haka rarraba aikin nan yana tafiya cikin sauƙi
* Ku tuna cewa dole ne a sake bincika kowane sabon asusu tun daga tsawon ranar da aka fara amfani da shi

## Ƙarin bayani

* [ZIP 218: tazarar da aka saita ta daƙiƙa 25 tsakanin tubalan bayanai](https://zips.z.cash/zip-0218), har da iyakokin ayyuka ga kowane tubalin bayanai
* [ZIP 32: wallets masu kariya ta sirri masu tsarin ƙayyade maɓallai daga asali](https://zips.z.cash/zip-0032)
* [ZIP 316: adireshoshin karɓar kuɗi na haɗe-haɗe da makullan kallon kuɗaɗen shigowa na haɗe-haɗe](https://zips.z.cash/zip-0316)
* [Ka'idar Lightwallet: compact_formats.proto](https://github.com/zcash/lightwallet-protocol/tree/main/walletrpc)
* [librustzcash](https://github.com/zcash/librustzcash): `zcash_client_backend` bincike da `zcash_note_encryption`
* [Maɓallin kallon kuɗaɗen shigowa ɗaya, abokan ciniki miliyan ɗaya](https://udokaam.dev/writing/one-viewing-key-a-million-customers/): cikakkun ma'aunai, tare da lambar gwaji don sake samar da su
