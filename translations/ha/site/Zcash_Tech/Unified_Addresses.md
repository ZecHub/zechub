[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Unified_Addresses.md)

# Tabbatar da Adireshin karbar kudi na bai ɗaya (Unified Address) (ZIP 316)

## A taƙaice

- Adireshin karbar kudi na bai ɗaya (UA) shi ne jeren rubutu guda ɗaya da ke ɗauke da mai karɓa guda ko fiye: bayyane ga jama'a, Sapling, ko Orchard.
- Buɗe lambar yana da matakai huɗu: Bech32m, juyar da F4Jumble, binciken padding, da fassara masu karɓar kuɗi.
- Jeren rubutu da aka iya buɗe lambar sa har yanzu yana iya zama mara inganci. ZIP 316 ya jera ƙa'idojin da duk manhajar da ke karɓar adireshi dole ta aiwatar.
- Adireshoshin da suka fara da `u1` suna bin Revision 0 na ZIP 316, wanda yake Aiki. Revision 2 ya ƙara prefixes na `zu` da `tu`, kuma har yanzu daftarin aiki ne a watan Disamba na 2026.
- Babu nau'in mai karɓa na Ironwood. Tun daga NU6.3, wallet suna aika biyan kuɗi zuwa pool na Ironwood don mai karɓar Orchard.

## Bayani na Asali

Wannan jagora ne na koyo. Ba ya ƙunshe da manhajar buɗe lambar ko ɗakin karatu na biyan kuɗi. Don duk wani abu da ke mu'amala da kuɗi na gaske, ku bi [ZIP 316](https://zips.z.cash/zip-0316) kuma ku yi amfani da aiwatarwar da ake kulawa da su da aka danganta a ƙasa.

### Me ya sa buɗe lambar Bech32m bai isa ba

Ana rubuta UA da Bech32m, amma an gauraya bytes ɗin da ke ciki. Kafin a yi encoding, ZIP 316 yana aiwatar da sauyi mai juyawa da ake kira **F4Jumble** ga dukkan payload ɗin. Duk wani canji ga payload ɗin yana shafar duka.

Wannan yana karewa daga hare-hare biyu. A ɗaya, maharin kan ƙirƙiri adireshi mai haruffa iri ɗaya da naku a farkonsa da ƙarshensa. A ɗayan, maharin kan sauya adireshinku ta yadda har yanzu za a iya buɗe lambar sa amma ya rasa mai karɓarsa mai kariya ta sirri. F4Jumble yana sa waɗannan duka su yi tsada sosai.

Kariyar tana aiki ne kawai idan manhajarku ta aiwatar da dukkan matakai da binciken buɗe lambar.

### Mataki na 1: Buɗe lambar Bech32m kuma bincika network

- Karanta ɓangaren da mutum zai iya karantawa (HRP), wato rubutun kafin `1` na ƙarshe. Ga Revision 0, shi ne `u` a Mainnet da `utest` a Testnet. Adireshoshin Mainnet suna farawa da `u1`.
- Tabbatar da checksum na Bech32m. Ƙi karɓar jeren rubutu waɗanda checksum ɗinsu yake ingantacce a matsayin Bech32 kawai.
- Ƙi karɓar jeren rubutu masu haɗa manyan da ƙananan haruffa.
- Kashe iyakar haruffa 90 ta tsohuwar ƙa'idar Bech32, domin yawanci UA sun fi tsayi.
- Mayar da ƙimomin 5-bit zuwa bytes na 8-bit. Duk ragowar bits dole su zama sifili, kuma kada su wuce huɗu.

### Mataki na 2: Juya F4Jumble

F4Jumble wani tsarin Feistel ne mai zagaye 4, wanda aka gina bisa aikin hash na BLAKE2b.

- **Tsawon shigarwa:** ZIP 316 yana karɓar bytes 38 zuwa 4,194,368. Da farko, Revision 0 ya sanya mafi ƙarancin tsawon a bytes 48; kowace daga cikin waɗannan iyakoki tana halatta ga adireshin Revision 0.
- **Raba:** ɓangaren hagu yana da bytes `min(64, floor(length / 2))`; sauran su ne ɓangaren dama.
- **Ayyukan hash:** G da H suna amfani da prefixes na keɓancewa `UA_F4Jumble_G` da `UA_F4Jumble_H`, sai lambar zagaye, sannan ga G, lambar toshe.
- **Jeri:** Encoding yana gudanar da G(0), H(0), G(1), H(1). Buɗe lambar yana gudanar da H(1), G(1), H(0), G(0).

### Mataki na 3: Bincika kuma cire padding

Kafin a gauraya bayanan, encoder yana ƙara bytes 16 a ƙarshensu: HRP a ƙananan haruffan ASCII, tare da cike gurabe da bytes na sifili.

- Kwatanta bytes 16 na ƙarshe da padding ɗin da kuke tsammani ga HRP daga mataki na 1.
- Idan sun bambanta, ƙi adireshin; idan sun yi daidai, cire su.

### Mataki na 4: Fassara abubuwan

Sauran bytes ɗin jerin abubuwa ne na `(typecode, length, content)`. Typecode da tsawo lambobin compactSize ne da ke amfani da byte ɗaya ga ƙimomi ƙanana. Dole duka su kasance ba su wuce `0x2000000` ba. Ƙi ƙimomi mafi girma.

| Typecode | Mai karɓa | Tsawon abun ciki |
|---|---|---|
| `0x00` | Bayyane ga jama'a (P2PKH) | bytes 20 |
| `0x01` | Bayyane ga jama'a (P2SH) | bytes 20 |
| `0x02` | Sapling | bytes 43 |
| `0x03` | Orchard | bytes 43 |

Bincika cewa tsawon kowane sanannen mai karɓa ya yi daidai da na teburin. Ƙi abubuwan da ba su cika ba da ƙarin bytes a ƙarshen.

### Wane mai karɓa za a biya

Dole mai aikawa ya yi amfani da nau'in mai karɓa mafi fifiko da yake tallafawa: Orchard, sai Sapling, sannan bayyane ga jama'a. ZIP 316 ba ya barin masu amfani su canza wannan jeri, sai dai a gwaje-gwajen da suka amince su shiga.

Sabunta dokokin Zcash guda biyu suna shafar abin da zai biyo baya:

- **NU6.3 (28 ga Yuli, 2026).** Dole a aika biyan kuɗi zuwa ga mai karɓar Orchard na waje zuwa pool na Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)). Tsarin adireshin bai canza ba.
- **NU8 (17 ga Disamba, 2026).** Ba za a iya shigar da sabon ƙima cikin pool na Sapling ba, saboda haka wallet na iya samar da fitowar Sapling ne kawai daga Kimar kudi ta sirri ta Sapling. Haka kuma, wallet ya kamata su daina saka masu karɓar Sapling cikin sabbin UA ([ZIP 219](https://zips.z.cash/zip-0219)).

### Ƙa'idojin ƙin karɓar adireshoshin `u1`

Ku ƙi dukkan adireshin idan ɗaya daga cikin waɗannan gaskiya ne:

- **Babu mai karɓa mai kariya ta sirri.** Adireshin Revision 0 yana buƙatar aƙalla mai karɓa ɗaya na Sapling ko Orchard. Abun da ba a gane ba ba ya ƙidayuwa.
- **Typecode mai maimaituwa.** Kowane typecode zai iya bayyana sau ɗaya kawai.
- **Jeri mara kyau.** Dole abubuwan su kasance cikin jerin typecode masu ƙaruwa.
- **Masu karɓa biyu bayyane ga jama'a.** Adireshi na iya ƙunsar P2PKH ko P2SH amma ba duka biyun ba.
- **Abun ciki mara inganci.** Dole kowane mai karɓa da aka gane ya bi ƙa'idojin encoding nasa.
- **Tsari mara kyau.** Wannan ya haɗa da padding mara daidai, tsawon da bai dace ba, abubuwan da ba su cika ba, da bytes da suka rage a ƙarshe.
- **Typecode da dole a fahimta.** Ba a yarda da abubuwan daga `0xE0` zuwa `0xFC` a cikin adireshin Revision 0 ba, ko da manhajarku ta san ma'anarsu.

Ku yi watsi da sauran abubuwan da ba ku gane ba. Wannan ƙa'ida tana ba tsofaffin wallet damar karanta adireshoshin da ke ɗauke da sabbin nau'ikan masu karɓa.

### Abubuwan metadata

An tanadi typecode daga `0xC0` zuwa `0xFC` don metadata, wato bayanan da ba mai karɓa ba ne. Dole mai aikawa kada ya zaɓi abun metadata a matsayin wurin aika kuɗi.

| Typecode | Ma'ana | Abin da za a yi a cikin adireshi |
|---|---|---|
| `0xC0` | Tsayin ranar haihuwa, don viewing key kawai | Yi watsi da shi |
| `0xC1`, `0xC2` | Bayanan samar da maɓalli, don cikakkun viewing key kawai | Yi watsi da su |
| `0xC3` zuwa `0xDF` | Ba a sanya su ba | Yi watsi da su |
| `0xE0` | Tsayin ƙarewar adireshi | Revision 2 kawai: aiwatar da shi, ko ƙi adireshin |
| `0xE1` | Lokacin ƙarewar adireshi | Revision 2 kawai: aiwatar da shi, ko ƙi adireshin |
| `0xE2` | Taswirar fihirisa ta post-quantum, don viewing key kawai | Ba a yarda da shi a cikin adireshi |
| `0xE3` zuwa `0xFC` | Ba a sanya su ba | Ƙi adireshin |

### Abin da Revision 2 ke sauyawa

Revision 2 na ZIP 316 daftarin aiki ne, saboda haka cikakkun bayanai na iya canzawa. An janye Revision 1.

| | Revision 0 | Revision 2 `zu` | Revision 2 `tu` |
|---|---|---|---|
| Prefix na Mainnet | `u1` | `zu1` | `tu1` |
| Masu karɓa bayyane ga jama'a | Na zaɓi | Ba a yarda da su ba | An yarda da su |
| Ana buƙatar mai karɓa mai kariya ta sirri | I | A aikace, i | A'a |
| Metadata na ƙarewa | Ba a yarda da shi ba | An yarda da shi | An yarda da shi |

Sabbin prefixes suna ba mutum damar ganin daga haruffan farko ko adireshi zai iya karɓar kuɗin da ake gani ga jama'a.

NU8 ya kuma gabatar da fitowar kuɗi bayyane ga jama'a da aka kare ta sa hannun post-quantum (PQ). [ZIP 273](https://zips.z.cash/zip-0273), wanda shi ma daftarin aiki ne, ya ba su typecode na mai karɓa na wucin gadi `0x04` mai bytes 33 na abun ciki. Masu ƙirƙirar adireshi za su iya saka shi ne kawai a cikin adireshin `tu`, shi kaɗai ko tare da mai karɓar Orchard. Ga adireshoshin ƙofa (sa hannu da yawa) na ZIP 48, dole mai karɓar PQ ya zama shi kaɗai.

### Shawarwari ga masu haɓaka manhaja

- **Ku yi amfani da ɗakunan karatu da ake kulawa da su wajen mu'amala da kuɗi na gaske.** Ga manhajar yanar gizo, ku yi la'akari da tattara crate na Rust `zcash_address` zuwa WebAssembly maimakon rubuta manhajar buɗe lambar da JavaScript.
- **Kwatanta masu karɓa da aka buɗe lambar.** Zaren UA biyu daban-daban na iya ƙunsar mai karɓa ɗaya, don haka kwatanta zaren rubutun kawai na iya kasa gano daidaito.
- **Ku nuna isasshen ɓangaren adireshin.** Idan kuka taƙaita UA a allo, ZIP 316 yana buƙatar a nuna aƙalla haruffa 20 na farko.
- **Ku gwada da vectors na hukuma.** Ku ɗauki parser ɗin da kuka rubuta da kanku a matsayin aikin karatu har sai ya ci waɗannan gwaje-gwajen.

### Ƙamus

| Kalma | Ma'ana |
|---|---|
| Unified address (UA) | Zaren adireshi guda ɗaya mai ɗauke da mai karɓa guda ko fiye |
| Receiver | Bayanan da ake buƙata don biyan wani ta amfani da takamaiman protocol |
| Item | Shigarwa guda ɗaya a cikin UA: mai karɓa ko wani ɓangare na metadata |
| Typecode | Lambar da ke gano nau'in abu |
| Consumer | Manhajar da ke karanta adireshi, kamar wallet mai aika kuɗi |
| Producer | Manhajar da ke ƙirƙirar adireshi |
| HRP | Ɓangaren da mutum zai iya karantawa, prefix ɗin da ke nuna nau'in adireshi da network |
| Bech32m | Tsarin encoding na rubutu da ake amfani da shi ga zaren UA |
| F4Jumble | Matakin gaurayawa mai juyawa da ke kare UA daga ɓatawa |
| Malleability | Iya sauya adireshi zuwa wani ingantaccen adireshi daban ba tare da maɓallan mai shi ba |

## Kwatanci / Misali

Ku yi tunanin UA a matsayin ambulaf da aka rufe, mai ɗauke da katuna masu lakabi da dama. Kowace kati wata hanya ce ta daban ta biyan mutum ɗaya.

Don amfani da shi, ku buɗe ambulaf ɗin (Bech32m), ku mayar da abubuwan da aka gauraya cikin tsari (F4Jumble), ku bincika hatimin (padding), sannan ku karanta katunan (masu karɓa). Idan hatimin ya lalace ko kati ya bayyana sau biyu, ku ƙi dukkan ambulaf ɗin.

## Kurakuran da Aka Saba Yi

- **Tsayawa bayan Bech32m.** Ingantaccen checksum ba ya nuna komai game da masu karɓa da ke ciki.
- **Daukar jerin typecode a matsayin jerin biyan kuɗi.** Ana adana abubuwa daga typecode mafi ƙanƙanta zuwa mafi girma. Fifikon biyan kuɗi jerin daban ne da ke farawa da Orchard.
- **Neman mai karɓar Ironwood.** Mai karɓar Orchard (`0x03`) ya shafi pool biyun, domin mai karɓa na protocol ne.
- **Aiwatar da ƙa'idojin Revision 2 ga adireshin `u1`.** Metadata na ƙarewa yana da inganci ne kawai tare da prefixes na `zu` da `tu`.

## Albarkatu

- [ZIP 316: Adireshoshin bai ɗaya da Maɓallan Duba na Bai ɗaya](https://zips.z.cash/zip-0316)
- Crate na [`zcash_address`](https://github.com/zcash/librustzcash/tree/main/components/zcash_address) da [vectors ɗin gwajin unified address](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs) nasa
- Crate na [`f4jumble`](https://github.com/zcash/librustzcash/tree/main/components/f4jumble) da [vectors ɗin gwaji](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs) nasa
- [ZIP 326: Sakamakon NU6.3 ga Wallet](https://zips.z.cash/zip-0326) (Daftarin aiki)
- [ZIP 219: Kashe Ƙara Sabon Ƙima zuwa Pool ɗin Ƙimar Chain na Sapling](https://zips.z.cash/zip-0219) (Matsayin daftarin aiki; yana aiki a Mainnet tun NU8)
- [ZIP 273: Protocol na Bayyane ga Jama'a na Post-Quantum](https://zips.z.cash/zip-0273) (Matsayin daftarin aiki; yana aiki a Mainnet tun NU8)

## Shafuka Masu Alaƙa

- [Adireshoshin bai ɗaya](/using-zcash/unified-addresses): jagorar mai amfani, ba tare da cikakkun bayanan encoding ba.
- [Zcash Adireshoshi](/zero-to-zero-knowledge/zcash-addresses): gabatarwar farko ga nau'ikan adireshi.
- [Kallon Adireshoshin Zcash](/guides/visualizing-zcash-addresses): misalan UA masu ɗauke da masu karɓa daban-daban.
- [Maɓallan Duba](/zcash-tech/viewing-keys): maɓallan da ke amfani da encoding na ZIP 316.
- [Orchard](/zcash-tech/orchard): protocol ɗin da ke bayan mai karɓar `0x03`.
- [Ironwood](/zcash-tech/ironwood): pool ɗin da yanzu yake karɓar waɗannan kuɗaɗen.
- [NU8](/zcash-tech/nu8): sabuntawar da ta hana Sapling shigar da sabon ƙima.
