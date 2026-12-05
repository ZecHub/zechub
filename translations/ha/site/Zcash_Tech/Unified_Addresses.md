# Tabbatar da Unified Address (ZIP-316)

*Wannan jagora ne na koyo, ba na’urar fassara da aka shirya ko ɗakin karatu na biyan kuɗi da za a kwafa a manna ba. Yana bayyana yadda aka tsara Unified Address domin ku fahimci abin da ɗakunan karatu da ake kula da su ke yi a ɓoye. Ga duk abin da ke sarrafa kuɗi na gaske, ku bi ƙa’idar [ZIP-316](https://zips.z.cash/zip-0316) da manhajojin hukuma da aka haɗa a ƙasa.*

---

## Babban hoto

Unified Address (UA) adireshi guda ne mai ɗauke da nau’o’in masu karɓa da yawa: **Masu bayyane ga jama'a**, **Sapling**, **Orchard**, ko haɗuwarsu. wallet ɗin mai biya yana zaɓar pool mafi dacewa da yake tallafawa kai tsaye.

Ku yi tunanin UA a matsayin ambulaf ɗin da aka rufe, mai ɗauke da katuna da dama masu lakabi. Kowace kati tana wakiltar wata hanya dabam ta isa gare ku. Domin duba adireshi, manhaja dole ne ta:

1. **Buɗe ambulaf ɗin:** Ƙaddamar da rubutaccen zaren.
2. **Warware gaurayen abin da ke ciki:** Soke ruɗanin kariya (**F4Jumble**).
3. **Karanta kowace kati:** Ciro masu karɓa ɗaya-ɗaya.
4. **Aiwatar da ƙa’idojin yarjejeniya:** Yin watsi da ko ƙin shigarwa bisa ga zangon typecode ɗinsa.

---

## Me ya sa “ƙaddamar da Bech32m kawai” bai isa ba

UA yana amfani da tsarin ɓoye rubutu na Bech32m, amma ƙaddamar da Bech32m kaɗai ba ya bayyana masu karɓar da za a iya amfani da su.

ZIP-316 da gangan yana gauraya bayanan payload ta amfani da **F4Jumble** kafin ɓoyewa. F4Jumble yana tabbatar da cewa ko da an canza harafi guda ɗaya a adireshin, abin da aka fitar bayan ƙaddamarwa zai sauya gaba ɗaya. Wannan yana hana hare-haren sauya adireshi, inda maharin ke musanya bytes a tsakiyar adireshi alhali farkonsa da ƙarshensa suna kama da ingantattu.

> **Muhimmin ƙa’ida:** Kariyar sauya adireshi tana aiki ne kawai idan manhajarku ta aiwatar da cikakken tsarin ƙaddamarwa da tabbatarwa. Ƙaddamarwa ta ɓangare tana cire kariya tare da barin dukkan haɗari.

---

## Tsarin ƙaddamarwa mataki-mataki

### Mataki na 1: Ƙaddamar da Bech32m da duba hanyar sadarwa
- **Sashen da mutum zai iya karantawa (HRP):** `u` yana nuna mainnet; `utest` yana nuna testnet. *(UAs na mainnet suna farawa da `u1`, inda `1` yake zama mai raba Bech32.)*
- **Iyakar tsawo:** Bech32m na yau da kullum yana ƙayyade iyakar haruffa 90. UAs yawanci sun fi wannan tsawo, saboda haka dole ne a kashe binciken tsawo na yau da kullum a cikin na’urar ƙaddamarwa.
- Mayar da kalmomin Bech32m masu bit 5 zuwa daidaitattun bytes masu bit 8.

### Mataki na 2: Soke F4Jumble
F4Jumble cibiyar sadarwa ce ta Feistel mai zagaye 4 da aka gina bisa BLAKE2b:
- **Tsawon ɓangaren hagu:** bytes `min(64, floor(length / 2))`. Iyaka ta bytes 64 ta yi daidai da mafi girman girman fitarwar BLAKE2b. Ɓangaren dama yana ɗauke da ragowar payload.
- **Ayyukan hash:** Ana musanya G da H ta amfani da tsayayyun alamun keɓancewa (`UA_F4Jumble_G` da `UA_F4Jumble_H`).
- **Jerin zagaye:** Ɓoye gaba yana gudana G(0) → H(0) → G(1) → H(1). Juyawa (warware gaurayen) yana gudana H(1) → G(1) → H(0) → G(0).
- **Duba iyaka:** Ƙi abubuwan shigarwa da ke wajen iyakokin girman bayanan payload na ZIP-316.

### Mataki na 3: Cire cikawa da tabbatar da HRP
Kafin gaurayawa, na’urar ɓoyewa tana ƙara bytes 16 masu ɗauke da HRP, tare da cike ragowar da sifili.
- Cire bytes 16 na ƙarshe bayan warware gaurayen.
- Tabbatar cewa HRP ɗin da ke ciki ya dace da hanyar sadarwar da ake sa ran (`u` ko `utest`). Wannan yana hana karɓar adireshoshin testnet bisa kuskure a mainnet.

### Mataki na 4: Ciro masu karɓa
Sauran payload ɗin ya ƙunshi shigarwar `(typecode, length, content)`, inda aka adana typecode da tsawo a matsayin cikakkun lambobin compact-size (byte guda don ƙananan ƙimomi). Sanannun typecode na masu karɓa:

| Typecode | Nau’in mai karɓa | Tsawon abin ciki |
| :------- | :------------------ | :------------- |
| `0x00`   | Mai bayyane ga jama'a (P2PKH) | bytes 20 |
| `0x01`   | Mai bayyane ga jama'a (P2SH)  | bytes 20 |
| `0x02`   | Sapling             | bytes 43 |
| `0x03`   | Orchard             | bytes 43 |

Bayan waɗannan, ZIP-316 ya tanadi wasu zanguna biyu domin dacewa da abubuwan da za a ƙara nan gaba:

- **`0xC0`–`0xDF` (bayanan ƙarin bayani da ba sai an fahimta ba):** dole ne masu karɓa su yi watsi da abubuwan bayanan ƙarin bayani da ba su gane ba a wannan zangon.
- **`0xE0` da `0xE1` (bayanan ƙarewar inganci da aka ware masu buƙatar fahimta):** rajistar ZIP-316 ta yanzu ta ware waɗannan don tsayin toshe da lokacin ƙarewar ingancin adireshi. Dole ne masu karɓa su fahimci waɗannan abubuwa ko kuma su ƙi adireshin.
- **`0xE2`–`0xFC` (bayanan ƙarin bayani marasa warewa masu buƙatar fahimta):** dole ne masu karɓa su ƙi adireshin idan sun ci karo da abin da ba su gane ba a wannan zangon.

Ga sanannun nau’o’in masu karɓa, ku tabbatar cewa tsawon da aka ɓoye ya dace da ƙayyadadden tsawon abin ciki na nau’in. Ga abubuwan bayanan ƙarin bayani, ku yi amfani da tsawon compact-size da aka ɓoye domin tantance tsawon abin ciki. Ku ƙi shigarwar da aka yanke ko duk wani byte da ya rage a ƙarshe.

**Tsarin fifikon mai karɓa.** Da zarar an tantance adireshi cikin nasara, wallet ko kayan aikin biyan kuɗi ya kamata ya zaɓi mafi kyawun mai karɓa bisa wannan jeri: Orchard, sai Sapling, sannan mai bayyane ga jama'a.

---

## Ƙa’idojin ƙin ZIP-316 na wajibi

**Nasarar ƙaddamarwa ba ta tabbatar da ingancin adireshi ba.** wallet na hukuma na Zcash yana ƙin adireshoshin da suka saɓa wa waɗannan ƙa’idoji sosai. Dole ne kayan aikin yanar gizo su ƙi su ma domin hana gazawar biyan kuɗi:

- **Rashin masu karɓa masu kariya ta sirri:** Dole ne adireshin ya ƙunshi aƙalla mai karɓa guda na Sapling ko Orchard. UA mai masu karɓa bayyane ga jama'a kawai ba ya inganta bisa ZIP-316.
- **Maimaita typecode:** Kowane nau’in mai karɓa zai iya bayyana sau ɗaya kawai.
- **Typecode marasa jere:** Dole ne masu karɓa su bayyana bisa jerin typecode masu ƙaruwa sosai.
- **Masu karɓa bayyane ga jama'a masu saɓani:** UA zai iya ɗauke da P2PKH ko P2SH, amma **ba duka biyun ba**.
- **Shigarwa ko cikawa marasa inganci:** Rashin daidaiton farkon hanyar sadarwa, yanke payload, ko rashin daidaiton tsawo dole ne ya jawo ƙin amincewa nan take.
- **Typecode da ba a gane ba:** Dole ne masu karɓa su yi watsi da abubuwan da ba su gane ba, ban da abubuwa a zangon bayanan ƙarin bayani da sai an fahimta (`0xE0`–`0xFC`), waɗanda dole ne su ƙi idan ba a gane su ba. A rajistar yanzu, an ware `0xE0` da `0xE1` a matsayin nau’o’in ƙarewar inganci, yayin da `0xE2`–`0xFC` ba a ware su ba. Ko da kuwa, ku ƙi duk wani adireshi da ya kasa ƙa’idojin inganci na wajibi da ke sama, har da buƙatar samun mai karɓa na Sapling ko Orchard.

---

## Kyawawan halaye ga masu habbaka manhaja

- **Kwatanta masu karɓa da aka tantance, ba zaren rubutu kai tsaye ba.** Ku fara ƙaddamar da adireshoshi kafin duba daidaitonsu.
- **Ku yi amfani da ɗakunan karatu da ake kula da su ga duk abin da ke sarrafa kuɗi.** Ku tattara crates na hukuma na Rust (kamar `zcash_address`) zuwa WebAssembly maimakon tura na’urorin ƙaddamarwa na musamman na JavaScript.
- **Ku yi taka-tsantsan da na’urorin tantancewa da aka rubuta da hannu.** Idan kun rubuta ɗaya domin koyo, ku ɗauke shi a matsayin aikin nazari kuma ku gwada shi da vectors na hukuma da ke ƙasa kafin ku amince da shi wajen sarrafa wani abu.

---

## Ƙa’idojin hukuma da manhajojin tunani

- **[ZIP-316: Unified Addresses da Viewing Keys](https://zips.z.cash/zip-0316)**
- **[zcash_address crate (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/zcash_address)**
- **[f4jumble crate (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/f4jumble)**
- **Vectors na gwaji na hukuma:**
  - [Vectors na gwajin F4Jumble](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
  - [Vectors na gwajin Unified Address](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)

---

## Ƙamus

| Kalma | Ma’ana |
| :----------------------- | :-------------------------------------------------------------------- |
| **Unified Address (UA)** | Zaren adireshi guda da ke tattara pools masu karɓa da yawa. |
| **Receiver** | Nau’in wurin da za a aika biyan kuɗi (bayyane ga jama'a, Sapling, ko Orchard). |
| **Bech32m** | Tsarin ɓoye rubutu da ake amfani da shi ga zaren UA. |
| **HRP** | Sashen da mutum zai iya karantawa ko farkon hanyar sadarwa (`u` ko `utest`). |
| **F4Jumble** | Tsarin ɓoyewa mai juyawa da ke tabbatar da ingancin adireshi. |
| **Typecode** | Lamba a kowace shigarwa da ke bayyana nau’in mai karɓa a cikin payload. |
| **Malleability** | Canza bytes na adireshi ba tare da izini ba kuma ba a gano ba. |

Duba kuma: [Viewing Keys](./Viewing_Keys.md)
